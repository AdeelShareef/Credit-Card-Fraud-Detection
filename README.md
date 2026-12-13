# Credit Card Fraud Detection

An end-to-end machine learning project that identifies potentially fraudulent credit card transactions using a Random Forest classifier.

The project combines a Python machine learning pipeline with a FastAPI backend and a React dashboard for transaction analysis, CSV uploads, prediction results, and model performance monitoring.

## Overview

Credit card fraud detection is a challenging classification problem because fraudulent transactions represent a very small proportion of all transactions.

This project addresses that imbalance through model comparison, class weighting, threshold optimization, and evaluation using metrics beyond accuracy.

## Features

- Credit card transaction fraud classification.
- Comparison of Logistic Regression and Random Forest.
- Handling of class imbalance.
- Validation-based model selection and threshold tuning.
- Batch prediction through a Python command-line interface.
- FastAPI backend for model inference.
- React dashboard with a clean interface.
- CSV upload and prediction export.
- Model performance and transaction distribution analytics.

## Technology Stack

| Area | Technologies |
|---|---|
| Programming | Python, JavaScript |
| Machine Learning | Scikit-learn, Random Forest, Logistic Regression |
| Data Processing | Pandas, NumPy |
| Backend | FastAPI |
| Frontend | React, Vite, Tailwind CSS |
| Visualization | Recharts |
| Model Storage | Joblib |

## Model Development

The machine learning workflow includes:

1. Loading and preprocessing transaction data.
2. Removing exact duplicate records.
3. Creating stratified training, validation, and test splits.
4. Training class-weighted Logistic Regression and Random Forest models.
5. Selecting the model using validation Average Precision.
6. Optimizing the decision threshold using validation F1 score.
7. Evaluating the selected model on held-out test data.
8. Saving the model, threshold, and feature order in a Joblib artifact.

## Evaluation Results

The recorded experiment reports the following held-out test results:

| Metric | Score |
|---|---:|
| Accuracy | 99.9383% |
| Precision | 88.4615% |
| Recall | 72.6316% |
| F1 Score | 79.7688% |
| Average Precision | 77.0114% |

### Confusion Matrix

| | Predicted Genuine | Predicted Fraud |
|---|---:|---:|
| Actual Genuine | 56,642 | 9 |
| Actual Fraud | 26 | 69 |

Accuracy alone is not sufficient for evaluating fraud detection because the dataset is highly imbalanced. Precision, recall, F1 score, Average Precision, and the confusion matrix provide additional insight into model performance.

The results describe an experiment on the supplied dataset and should not be interpreted as guaranteed real-world or production performance.

## Project Structure

```text
Credit-Card-Fraud-Detection/
├── backend/
│   ├── main.py
│   └── requirements.txt
├── data/
│   └── README.md
├── docs/
│   └── MODEL_CARD.md
├── examples/
│   ├── transactions.csv
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── models/
│   ├── creditcard_fraud_model.joblib
│   └── README.md
├── notebooks/
│   └── credit_card_fraud_detection.ipynb
├── reports/
│   └── metrics.json
├── src/
│   ├── train.py
│   └── predict.py
├── tests/
├── requirements.txt
├── requirements-dev.txt
└── README.md
```

## Dataset

This project uses the Credit Card Fraud Detection dataset published on Kaggle by the Machine Learning Group at Université Libre de Bruxelles.

The dataset contains anonymized transaction features, including:

- `Time`
- `Amount`
- `V1` through `V28`
- `Class` — target label (`0` = genuine, `1` = fraud)

Download the dataset from:

https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud

Place the downloaded CSV at:

```text
data/creditcard.csv
```

The original dataset is not included in this repository because of its large file size and GitHub's file-size restrictions.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/AdeelShareef/Credit-Card-Fraud-Detection.git
cd Credit-Card-Fraud-Detection
```

### 2. Set up the Python environment

```bash
python3 -m venv venv
source venv/bin/activate
python -m pip install -r requirements.txt
```

### 3. Train the model

After placing the dataset in `data/creditcard.csv`, run:

```bash
python src/train.py
```

### 4. Run batch predictions

```bash
python src/predict.py \
  --input examples/transactions.csv \
  --output predictions.csv
```

### 5. Start the backend

Open a terminal in the project root:

```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

### 6. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL displayed in your terminal, normally:

```text
http://localhost:5173
```

## Limitations and Responsible Use

- The evaluation is based on a public historical dataset.
- Random stratified splits do not guarantee performance on future transactions.
- Fraud probability scores should not automatically be interpreted as calibrated real-world risk.
- Threshold selection involves trade-offs between false positives and missed fraud.
- This project is an educational and experimental system, not a certified banking fraud prevention service.

## Model Documentation

For additional details about intended use, input features, evaluation methodology, and limitations, see [docs/MODEL_CARD.md](docs/MODEL_CARD.md).

## Author

**Adeel Shareef**

GitHub: [@AdeelShareef](https://github.com/AdeelShareef)

---

If you find this project useful, feel free to explore the repository and its implementation.
