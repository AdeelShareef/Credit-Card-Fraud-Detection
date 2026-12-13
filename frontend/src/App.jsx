import { useEffect, useRef, useState } from "react";
import {
  Activity, ArrowDownToLine, ArrowUpRight, CheckCircle2,
  ChevronRight, CircleAlert, CreditCard, Database,
  FileSpreadsheet, LayoutDashboard, RefreshCw, Shield,
  ShieldAlert, ShieldCheck, Upload, Cpu, Menu, X
} from "lucide-react";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip
} from "recharts";
import {
  getDemo, getHealth, getMetrics, uploadTransactions
} from "./api";

const COLORS = ["#B9A58D", "#8B513A"];

function money(value) {
  return Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function percent(value) {
  return value == null ? "—" : `${(Number(value) * 100).toFixed(2)}%`;
}

function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <button
          className="sidebar-overlay"
          onClick={onClose}
          aria-label="Close navigation"
        />
      )}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Shield size={21} strokeWidth={1.8} /></div>
          <div>
            <div className="brand-name">FraudGuard</div>
            <div className="brand-caption">RISK INTELLIGENCE</div>
          </div>
          <button className="mobile-close" onClick={onClose} aria-label="Close">
            <X size={19} />
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav className="nav-list">
          <a href="#overview" className="nav-item active" onClick={onClose}>
            <LayoutDashboard size={18} /> Overview
          </a>
          <a href="#transactions" className="nav-item" onClick={onClose}>
            <CreditCard size={18} /> Transactions
          </a>
          <a href="#analytics" className="nav-item" onClick={onClose}>
            <Activity size={18} /> Model analytics
          </a>
        </nav>

        <div className="nav-label system-label">SYSTEM</div>
        <div className="nav-item nav-static">
          <Database size={18} /> Local model
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-status">
            <span className="status-dot" />
            <div>
              <div className="status-title">Local environment</div>
              <div className="status-subtitle">Private processing</div>
            </div>
          </div>
          <div className="sidebar-version">FRAUDGUARD / VERSION 1.0</div>
        </div>
      </aside>
    </>
  );
}

function StatCard({ label, value, note, icon: Icon, accent }) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        <span className={`stat-icon ${accent}`}><Icon size={19} strokeWidth={1.8} /></span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-note">{note}</div>
    </article>
  );
}

function Metric({ label, value }) {
  return (
    <div className="metric-item">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
    </div>
  );
}

function FraudChart({ result }) {
  const data = result ? [
    { name: "Legitimate", value: Number(result.legitimate_count || 0) },
    { name: "Fraud", value: Number(result.fraud_count || 0) }
  ] : [];

  return (
    <section className="panel distribution-panel">
      <div className="panel-heading">
        <div>
          <div className="eyebrow">TRANSACTION BREAKDOWN</div>
          <h2>Detection distribution</h2>
        </div>
        <span className="panel-icon"><Activity size={18} /></span>
      </div>

      {data.length && data.some(item => item.value > 0) ? (
        <>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="68%"
                  outerRadius="91%"
                  paddingAngle={3}
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => Number(value).toLocaleString()}
                  contentStyle={{
                    border: "1px solid #E8E0D5",
                    borderRadius: "10px",
                    background: "#FFFEFC",
                    color: "#302820",
                    fontSize: "12px"
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-center">
              <strong>{Number(result.total_transactions || 0).toLocaleString()}</strong>
              <span>ANALYZED</span>
            </div>
          </div>
          <div className="chart-legend">
            {data.map((item, index) => (
              <div className="legend-row" key={item.name}>
                <span className="legend-name">
                  <i style={{ background: COLORS[index] }} />
                  {item.name}
                </span>
                <strong>{item.value.toLocaleString()}</strong>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="empty-chart">Waiting for transaction data</div>
      )}
    </section>
  );
}

function TransactionTable({ transactions }) {
  return (
    <section className="panel transactions-panel" id="transactions">
      <div className="panel-heading transaction-heading">
        <div>
          <div className="eyebrow">LATEST ANALYSIS</div>
          <h2>Transaction records</h2>
          <p className="panel-description">
            Individual predictions from the current dataset.
          </p>
        </div>
        <span className="record-count">{transactions.length} RECORDS</span>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>TRANSACTION</th>
              <th>TIME</th>
              <th>AMOUNT</th>
              <th>FRAUD PROBABILITY</th>
              <th>CLASSIFICATION</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length ? transactions.map((tx, index) => {
              const fraud = Number(tx.predicted_class) === 1;
              return (
                <tr key={`${tx.id ?? "tx"}-${index}`}>
                  <td className="transaction-id">#{tx.id ?? index + 1}</td>
                  <td>{tx.time ?? "—"}</td>
                  <td className="amount-cell">${money(tx.amount)}</td>
                  <td>
                    <div className="probability-cell">
                      <span>{percent(tx.fraud_probability)}</span>
                      <div className="probability-track">
                        <i
                          className={fraud ? "risk-high" : "risk-low"}
                          style={{
                            width: `${Math.max(0, Math.min(100, Number(tx.fraud_probability || 0) * 100))}%`
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`classification ${fraud ? "fraud" : "legitimate"}`}>
                      {fraud ? <ShieldAlert size={14} /> : <ShieldCheck size={14} />}
                      {tx.status || (fraud ? "Fraud" : "Legitimate")}
                    </span>
                  </td>
                </tr>
              );
            }) : (
              <tr>
                <td colSpan="5" className="empty-table">
                  No transactions available. Load demo data or upload a CSV file.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function App() {
  const [result, setResult] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filename, setFilename] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const fileInput = useRef(null);

  async function initialize() {
    setLoading(true);
    setError("");
    try {
      const [demo, report, status] = await Promise.all([
        getDemo(), getMetrics(), getHealth()
      ]);
      setResult(demo.data);
      setMetrics(report.data);
      setHealth(status.data);
      setFilename("Illustrative sample transactions");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Cannot connect to the backend. Start FastAPI on port 8000."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    initialize();
  }, []);

  async function handleUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError("");
    setFilename(file.name);

    try {
      const response = await uploadTransactions(file);
      setResult(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Could not process the uploaded CSV."
      );
    } finally {
      setLoading(false);
      event.target.value = "";
    }
  }

  function exportCSV() {
    if (!result?.transactions?.length) return;

    const headers = [
      "id", "time", "amount",
      "fraud_probability", "predicted_class", "status"
    ];

    const escapeCSV = value => {
      const text = String(value ?? "");
      return `"${text.replace(/"/g, '""')}"`;
    };

    const rows = result.transactions.map(tx =>
      headers.map(key => escapeCSV(tx[key])).join(",")
    );

    const blob = new Blob(
      [headers.join(",") + "\n" + rows.join("\n")],
      { type: "text/csv;charset=utf-8;" }
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "fraud_predictions.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  const transactions = result?.transactions || [];

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="main-content">
        <header className="topbar">
          <button
            className="menu-button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={21} />
          </button>
          <div className="breadcrumb">Workspace <ChevronRight size={14} /> Overview</div>
          <div className="topbar-right">
            <span className={`engine-pill ${health ? "online" : "offline"}`}>
              <i /> {health ? "Engine online" : "Engine offline"}
            </span>
            <span className="topbar-date">LOCAL ML SYSTEM</span>
          </div>
        </header>

        <div className="page-content">
          <section className="page-heading" id="overview">
            <div>
              <div className="eyebrow">FINANCIAL SECURITY / OVERVIEW</div>
              <h1>Good analysis starts<br className="mobile-break" /> with clear insight.</h1>
              <p className="page-subtitle">
                Monitor transaction activity and identify suspicious payment patterns.
              </p>
            </div>
            <div className="heading-actions">
              <button className="button button-secondary" onClick={initialize} disabled={loading}>
                <RefreshCw size={16} className={loading ? "spin" : ""} />
                Refresh
              </button>
              <button
                className="button button-primary"
                onClick={() => fileInput.current?.click()}
                disabled={loading}
              >
                <Upload size={16} />
                {loading ? "Analyzing..." : "Import transactions"}
              </button>
              <input
                ref={fileInput}
                type="file"
                accept=".csv"
                hidden
                onChange={handleUpload}
              />
            </div>
          </section>

          {error && (
            <div className="error-banner">
              <CircleAlert size={18} />
              <span>{error}</span>
            </div>
          )}

          {filename && (
            <div className="dataset-line">
              <FileSpreadsheet size={15} />
              <span>Active dataset:</span>
              <strong>{filename}</strong>
            </div>
          )}

          <section className="section-block">
            <div className="section-title-row">
              <div>
                <div className="eyebrow">AT A GLANCE</div>
                <h2>Transaction overview</h2>
              </div>
              <span className="section-caption">CURRENT SESSION</span>
            </div>

            <div className="stats-grid">
              <StatCard
                label="Transactions analyzed"
                value={result?.total_transactions?.toLocaleString() ?? "—"}
                note="Records processed"
                icon={CreditCard}
                accent="brown"
              />
              <StatCard
                label="Fraud detected"
                value={result?.fraud_count?.toLocaleString() ?? "—"}
                note="Flagged for review"
                icon={ShieldAlert}
                accent="red"
              />
              <StatCard
                label="Legitimate"
                value={result?.legitimate_count?.toLocaleString() ?? "—"}
                note="No fraud signal detected"
                icon={ShieldCheck}
                accent="green"
              />
              <StatCard
                label="Fraud rate"
                value={result ? `${result.fraud_rate}%` : "—"}
                note="Share of flagged records"
                icon={Activity}
                accent="sand"
              />
            </div>
          </section>

          <section className="analytics-grid" id="analytics">
            <div className="panel performance-panel">
              <div className="panel-heading">
                <div>
                  <div className="eyebrow">MODEL EVALUATION</div>
                  <h2>Performance snapshot</h2>
                  <p className="panel-description">
                    Results measured on the held-out test dataset.
                  </p>
                </div>
                <span className="model-tag"><Cpu size={14} /> Random Forest</span>
              </div>

              <div className="metrics-grid">
                <Metric label="Accuracy" value={percent(metrics?.test_accuracy)} />
                <Metric label="Precision" value={percent(metrics?.test_precision)} />
                <Metric label="Recall" value={percent(metrics?.test_recall)} />
                <Metric label="F1 score" value={percent(metrics?.test_f1)} />
              </div>

              <div className="performance-foot">
                <div>
                  <span>Average precision</span>
                  <strong>{percent(metrics?.test_average_precision)}</strong>
                </div>
                <div>
                  <span>Decision threshold</span>
                  <strong>{health?.threshold?.toFixed(4) ?? "—"}</strong>
                </div>
              </div>
            </div>

            <FraudChart result={result} />
          </section>

          <section className="panel engine-panel">
            <div className="engine-symbol"><Cpu size={20} /></div>
            <div className="engine-copy">
              <div className="eyebrow">PROCESSING ENVIRONMENT</div>
              <h3>Detection engine</h3>
              <p>
                {health?.model || "Model information unavailable"} ·
                {" "}Predictions run locally on your machine.
              </p>
            </div>
            <div className={`engine-state ${health ? "good" : "bad"}`}>
              <i /> {health ? "Operational" : "Offline"}
            </div>
          </section>

          <TransactionTable transactions={transactions} />

          <footer className="footer">
            <span>FRAUDGUARD</span>
            <span>Credit card fraud detection · Local machine learning</span>
            <button
              className="export-button"
              onClick={exportCSV}
              disabled={!transactions.length}
            >
              <ArrowDownToLine size={15} /> Export results
            </button>
          </footer>
        </div>
      </main>
    </div>
  );
}
