from pathlib import Path
import json

import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware

ROOT = Path(__file__).resolve().parent.parent
MODEL_PATH = ROOT / "models" / "creditcard_fraud_model.joblib"
METRICS_PATH = ROOT / "reports" / "metrics.json"
EXAMPLE_PATH = ROOT / "examples" / "transactions.csv"

if not MODEL_PATH.exists():
    raise RuntimeError(f"Model not found: {MODEL_PATH}")

bundle = joblib.load(MODEL_PATH)
model = bundle["model"]
threshold = float(bundle["threshold"])
features = bundle["features"]

app = FastAPI(
    title="Credit Card Fraud Detection API",
    description="Local fraud prediction using the trained Random Forest model.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def score_dataframe(df: pd.DataFrame):
    missing = [col for col in features if col not in df.columns]
    if missing:
        raise HTTPException(
            status_code=400,
            detail=f"Missing required columns: {', '.join(missing)}",
        )

    try:
        X = df[features].apply(pd.to_numeric, errors="raise")
    except (ValueError, TypeError):
        raise HTTPException(status_code=400, detail="All transaction features must be numeric.")

    if X.empty:
        raise HTTPException(status_code=400, detail="The CSV contains no transactions.")

    if not np.isfinite(X.to_numpy(dtype=float)).all():
        raise HTTPException(status_code=400, detail="Transaction data contains missing or invalid values.")

    probabilities = model.predict_proba(X)[:, 1]
    predictions = (probabilities >= threshold).astype(int)

    results = []
    for index, (_, row) in enumerate(df.iterrows()):
        score = float(probabilities[index])
        prediction = int(predictions[index])

        results.append({
            "id": index + 1,
            "time": float(row["Time"]),
            "amount": float(row["Amount"]),
            "fraud_probability": round(score * 100, 2),
            "predicted_class": prediction,
            "status": "Fraud" if prediction else "Legitimate",
            "risk": "High" if score >= threshold else "Low",
        })

    fraud_count = int(predictions.sum())
    total = len(results)

    return {
        "total_transactions": total,
        "fraud_count": fraud_count,
        "legitimate_count": total - fraud_count,
        "fraud_rate": round((fraud_count / total) * 100, 2),
        "threshold": threshold,
        "transactions": results,
    }


@app.get("/api/health")
def health():
    return {
        "status": "online",
        "model": bundle.get("metadata", {}).get("selected_model", "Loaded model"),
        "threshold": threshold,
    }


@app.get("/api/metrics")
def get_metrics():
    if not METRICS_PATH.exists():
        raise HTTPException(status_code=404, detail="Model metrics file not found.")

    return json.loads(METRICS_PATH.read_text())


@app.post("/api/predict")
async def predict(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(".csv"):
        raise HTTPException(status_code=400, detail="Please upload a CSV file.")

    content = await file.read()

    if len(content) > 20 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="Maximum upload size is 20 MB.")

    try:
        from io import BytesIO
        df = pd.read_csv(BytesIO(content))
    except Exception:
        raise HTTPException(status_code=400, detail="Could not read this CSV file.")

    return score_dataframe(df)


@app.get("/api/demo")
def demo():
    if not EXAMPLE_PATH.exists():
        raise HTTPException(status_code=404, detail="Example transactions file not found.")

    df = pd.read_csv(EXAMPLE_PATH)
    return score_dataframe(df)
