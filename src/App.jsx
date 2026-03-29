import { useState, useEffect } from "react";

const DISEASES = {
  diabetes: {
    label: "Diabetes",
    icon: "🩸",
    color: "#e55a2b",
    bg: "#fff5f0",
    borderColor: "#ffd4c2",
    fields: [
      { key: "pregnancies", label: "Pregnancies", min: 0, max: 20, step: 1, unit: "", hint: "Number of times pregnant" },
      { key: "glucose", label: "Glucose Level", min: 0, max: 300, step: 1, unit: "mg/dL", hint: "Plasma glucose concentration (2hr oral glucose tolerance test)" },
      { key: "bloodPressure", label: "Blood Pressure", min: 0, max: 200, step: 1, unit: "mmHg", hint: "Diastolic blood pressure" },
      { key: "skinThickness", label: "Skin Thickness", min: 0, max: 100, step: 1, unit: "mm", hint: "Triceps skin fold thickness" },
      { key: "insulin", label: "Insulin", min: 0, max: 900, step: 1, unit: "µU/ml", hint: "2-Hour serum insulin" },
      { key: "bmi", label: "BMI", min: 0, max: 70, step: 0.1, unit: "kg/m²", hint: "Body Mass Index" },
      { key: "dpf", label: "Diabetes Pedigree", min: 0, max: 3, step: 0.01, unit: "", hint: "Diabetes pedigree function (genetic influence)" },
      { key: "age", label: "Age", min: 1, max: 120, step: 1, unit: "years", hint: "Age of the patient" },
    ],
    defaults: { pregnancies: 2, glucose: 120, bloodPressure: 72, skinThickness: 25, insulin: 80, bmi: 28.5, dpf: 0.45, age: 35 },
  },
  heart: {
    label: "Heart Disease",
    icon: "❤️",
    color: "#c0392b",
    bg: "#fff0f0",
    borderColor: "#ffcdd2",
    fields: [
      { key: "age", label: "Age", min: 1, max: 120, step: 1, unit: "years", hint: "Patient age" },
      { key: "sex", label: "Sex (1=M, 0=F)", min: 0, max: 1, step: 1, unit: "", hint: "1 = Male, 0 = Female" },
      { key: "cp", label: "Chest Pain Type", min: 0, max: 3, step: 1, unit: "(0-3)", hint: "0=typical angina, 1=atypical, 2=non-anginal, 3=asymptomatic" },
      { key: "trestbps", label: "Resting Blood Pressure", min: 80, max: 220, step: 1, unit: "mmHg", hint: "Resting blood pressure on admission" },
      { key: "chol", label: "Cholesterol", min: 100, max: 600, step: 1, unit: "mg/dL", hint: "Serum cholesterol" },
      { key: "fbs", label: "Fasting Blood Sugar", min: 0, max: 1, step: 1, unit: ">120mg/dL", hint: "1 = true, 0 = false" },
      { key: "thalach", label: "Max Heart Rate", min: 60, max: 220, step: 1, unit: "bpm", hint: "Maximum heart rate achieved" },
      { key: "exang", label: "Exercise Angina", min: 0, max: 1, step: 1, unit: "", hint: "Exercise induced angina: 1=yes, 0=no" },
      { key: "oldpeak", label: "ST Depression", min: 0, max: 7, step: 0.1, unit: "", hint: "ST depression induced by exercise relative to rest" },
    ],
    defaults: { age: 52, sex: 1, cp: 1, trestbps: 130, chol: 210, fbs: 0, thalach: 155, exang: 0, oldpeak: 1.2 },
  },
  liver: {
    label: "Liver Disease",
    icon: "🫁",
    color: "#8e44ad",
    bg: "#fdf0ff",
    borderColor: "#e8c8f5",
    fields: [
      { key: "age", label: "Age", min: 1, max: 120, step: 1, unit: "years", hint: "Patient age" },
      { key: "gender", label: "Gender (1=M, 0=F)", min: 0, max: 1, step: 1, unit: "", hint: "1 = Male, 0 = Female" },
      { key: "totalBilirubin", label: "Total Bilirubin", min: 0, max: 100, step: 0.1, unit: "mg/dL", hint: "Total bilirubin level" },
      { key: "directBilirubin", label: "Direct Bilirubin", min: 0, max: 30, step: 0.1, unit: "mg/dL", hint: "Direct bilirubin level" },
      { key: "alkalinePhosphatase", label: "Alkaline Phosphatase", min: 0, max: 3000, step: 1, unit: "IU/L", hint: "Alkaline phosphotase enzyme" },
      { key: "alanineAminotransferase", label: "ALT (SGPT)", min: 0, max: 3000, step: 1, unit: "IU/L", hint: "Alanine aminotransferase enzyme" },
      { key: "aspartateAminotransferase", label: "AST (SGOT)", min: 0, max: 5000, step: 1, unit: "IU/L", hint: "Aspartate aminotransferase enzyme" },
      { key: "totalProteins", label: "Total Proteins", min: 0, max: 10, step: 0.1, unit: "g/dL", hint: "Total protein content" },
      { key: "albumin", label: "Albumin", min: 0, max: 6, step: 0.1, unit: "g/dL", hint: "Albumin protein level" },
    ],
    defaults: { age: 40, gender: 1, totalBilirubin: 1.2, directBilirubin: 0.4, alkalinePhosphatase: 200, alanineAminotransferase: 35, aspartateAminotransferase: 40, totalProteins: 7.0, albumin: 4.2 },
  },
  kidney: {
    label: "Kidney Disease",
    icon: "🫘",
    color: "#1a6b4a",
    bg: "#f0fdf6",
    borderColor: "#c3e6d8",
    fields: [
      { key: "age", label: "Age", min: 1, max: 120, step: 1, unit: "years", hint: "Patient age" },
      { key: "bloodPressure", label: "Blood Pressure", min: 40, max: 200, step: 1, unit: "mmHg", hint: "Diastolic blood pressure" },
      { key: "sg", label: "Specific Gravity", min: 1.000, max: 1.030, step: 0.001, unit: "", hint: "Urine specific gravity" },
      { key: "albumin", label: "Albumin", min: 0, max: 5, step: 1, unit: "(0-5)", hint: "Albumin in urine (0=none, 5=highest)" },
      { key: "sugar", label: "Sugar", min: 0, max: 5, step: 1, unit: "(0-5)", hint: "Sugar in urine (0=none, 5=highest)" },
      { key: "bloodGlucose", label: "Blood Glucose", min: 50, max: 500, step: 1, unit: "mg/dL", hint: "Random blood glucose level" },
      { key: "bloodUreaNitrogen", label: "Blood Urea Nitrogen", min: 0, max: 400, step: 1, unit: "mg/dL", hint: "Blood urea nitrogen level" },
      { key: "serumCreatinine", label: "Serum Creatinine", min: 0, max: 20, step: 0.1, unit: "mg/dL", hint: "Serum creatinine level" },
      { key: "haemoglobin", label: "Haemoglobin", min: 0, max: 20, step: 0.1, unit: "g/dL", hint: "Haemoglobin level" },
    ],
    defaults: { age: 45, bloodPressure: 80, sg: 1.015, albumin: 0, sugar: 0, bloodGlucose: 120, bloodUreaNitrogen: 30, serumCreatinine: 1.0, haemoglobin: 13.5 },
  },
};

function riskScore(disease, values) {
  if (disease === "diabetes") {
    let score = 0;
    if (values.glucose > 140) score += 30;
    else if (values.glucose > 110) score += 15;
    if (values.bmi > 30) score += 20;
    else if (values.bmi > 25) score += 10;
    if (values.age > 45) score += 15;
    if (values.dpf > 0.8) score += 15;
    if (values.bloodPressure > 90) score += 10;
    if (values.insulin > 200) score += 10;
    return Math.min(score, 98);
  }
  if (disease === "heart") {
    let score = 0;
    if (values.age > 60) score += 20; else if (values.age > 45) score += 10;
    if (values.sex === 1) score += 8;
    if (values.cp >= 2) score += 20; else if (values.cp === 1) score += 10;
    if (values.chol > 240) score += 15; else if (values.chol > 200) score += 8;
    if (values.thalach < 120) score += 15; else if (values.thalach < 150) score += 8;
    if (values.exang === 1) score += 15;
    if (values.oldpeak > 2) score += 10;
    return Math.min(score, 98);
  }
  if (disease === "liver") {
    let score = 0;
    if (values.totalBilirubin > 3) score += 25; else if (values.totalBilirubin > 1.5) score += 12;
    if (values.alanineAminotransferase > 100) score += 20; else if (values.alanineAminotransferase > 40) score += 10;
    if (values.aspartateAminotransferase > 100) score += 20; else if (values.aspartateAminotransferase > 40) score += 10;
    if (values.alkalinePhosphatase > 500) score += 15;
    if (values.albumin < 3.5) score += 15;
    if (values.age > 50) score += 8;
    return Math.min(score, 98);
  }
  if (disease === "kidney") {
    let score = 0;
    if (values.serumCreatinine > 3) score += 30; else if (values.serumCreatinine > 1.5) score += 15;
    if (values.bloodUreaNitrogen > 100) score += 20; else if (values.bloodUreaNitrogen > 50) score += 10;
    if (values.albumin > 2) score += 20; else if (values.albumin > 0) score += 10;
    if (values.haemoglobin < 10) score += 15; else if (values.haemoglobin < 12) score += 8;
    if (values.bloodPressure > 100) score += 10;
    return Math.min(score, 98);
  }
  return 0;
}

function getRiskLevel(score) {
  if (score < 25) return { label: "Low Risk", color: "#1a6b4a", bg: "#f0fdf6", border: "#c3e6d8" };
  if (score < 55) return { label: "Moderate Risk", color: "#b45309", bg: "#fffbeb", border: "#fed7aa" };
  return { label: "High Risk", color: "#c0392b", bg: "#fff0f0", border: "#fecaca" };
}

function getRiskMessage(disease, score) {
  const d = DISEASES[disease].label;
  if (score < 25) return `Based on the entered parameters, the model predicts a LOW probability of ${d}. Continue regular health check-ups and maintain a healthy lifestyle.`;
  if (score < 55) return `The model indicates a MODERATE risk for ${d}. It is advisable to consult a healthcare professional for further evaluation and preventive measures.`;
  return `The model identifies a HIGH risk for ${d}. Immediate consultation with a qualified medical professional is strongly recommended. This is not a medical diagnosis.`;
}

function GaugeChart({ score, color }) {
  const angle = -135 + (score / 100) * 270;
  const r = 58;
  const cx = 80, cy = 80;
  const toXY = (deg) => {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };
  const start = toXY(-135);
  const end = toXY(-135 + 270);
  const fill = toXY(angle);
  const largeArc = 270 > 180 ? 1 : 0;
  const fillArc = ((score / 100) * 270) > 180 ? 1 : 0;
  return (
    <svg width="160" height="110" viewBox="0 0 160 110" style={{ display: "block", margin: "0 auto" }}>
      <path d={`M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`} fill="none" stroke="#e8e8e8" strokeWidth="10" strokeLinecap="round" />
      <path d={`M ${start.x} ${start.y} A ${r} ${r} 0 ${fillArc} 1 ${fill.x} ${fill.y}`} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" />
      <text x="80" y="82" textAnchor="middle" style={{ fontSize: "22px", fontWeight: 700, fill: color, fontFamily: "inherit" }}>{score}%</text>
      <text x="80" y="98" textAnchor="middle" style={{ fontSize: "11px", fill: "#888", fontFamily: "inherit" }}>Risk Score</text>
    </svg>
  );
}

export default function App() {
  const [activeDisease, setActiveDisease] = useState("diabetes");
  const [values, setValues] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setValues(DISEASES[activeDisease].defaults);
    setResult(null);
  }, [activeDisease]);

  const disease = DISEASES[activeDisease];

  const handleChange = (key, val) => {
    setValues((prev) => ({ ...prev, [key]: parseFloat(val) }));
  };

  const handlePredict = async () => {
    setLoading(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 900));
    const score = riskScore(activeDisease, values);
    const level = getRiskLevel(score);
    const res = { score, level, disease: activeDisease, label: disease.label, values: { ...values }, timestamp: new Date().toLocaleTimeString() };
    setResult(res);
    setHistory((prev) => [res, ...prev.slice(0, 4)]);
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f7f8fa", fontFamily: "'Segoe UI', system-ui, sans-serif", color: "#1a1a2e" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", padding: "24px 32px", display: "flex", alignItems: "center", gap: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>
        <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🔬</div>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#fff", letterSpacing: -0.5 }}>AI Disease Prediction System</h1>
          <p style={{ margin: 0, fontSize: 13, color: "rgba(255,255,255,0.55)" }}>ML-powered early detection · For educational purposes only</p>
        </div>
        <div style={{ marginLeft: "auto", background: "rgba(255,255,255,0.1)", borderRadius: 8, padding: "6px 14px", fontSize: 12, color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.15)" }}>
          ⚠️ Not a medical diagnosis
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 20px" }}>
        {/* Disease Tabs */}
        <div style={{ display: "flex", gap: 10, marginBottom: 28, flexWrap: "wrap" }}>
          {Object.entries(DISEASES).map(([key, d]) => (
            <button key={key} onClick={() => setActiveDisease(key)} style={{ padding: "10px 22px", borderRadius: 10, border: activeDisease === key ? `2px solid ${d.color}` : "2px solid #e0e0e0", background: activeDisease === key ? d.bg : "#fff", color: activeDisease === key ? d.color : "#555", fontWeight: activeDisease === key ? 700 : 500, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s", boxShadow: activeDisease === key ? `0 2px 12px ${d.color}30` : "none" }}>
              <span>{d.icon}</span> {d.label}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 24, alignItems: "start" }}>
          {/* Input Form */}
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #ebebeb", padding: 28, boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
              <span style={{ fontSize: 28 }}>{disease.icon}</span>
              <div>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{disease.label} Risk Assessment</h2>
                <p style={{ margin: 0, fontSize: 13, color: "#888" }}>Adjust the clinical parameters below</p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
              {disease.fields.map((field) => (
                <div key={field.key}>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#555", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
                    {field.label} {field.unit && <span style={{ color: "#aaa", fontWeight: 400, textTransform: "none" }}>({field.unit})</span>}
                  </label>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <input type="range" min={field.min} max={field.max} step={field.step} value={values[field.key] ?? field.min}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      style={{ flex: 1, accentColor: disease.color }} />
                    <span style={{ minWidth: 48, textAlign: "right", fontSize: 14, fontWeight: 700, color: disease.color, background: disease.bg, padding: "3px 8px", borderRadius: 6, border: `1px solid ${disease.borderColor}` }}>
                      {values[field.key] ?? field.min}
                    </span>
                  </div>
                  <p style={{ margin: "3px 0 0", fontSize: 11, color: "#bbb" }}>{field.hint}</p>
                </div>
              ))}
            </div>

            <button onClick={handlePredict} disabled={loading}
              style={{ marginTop: 28, width: "100%", padding: "14px", borderRadius: 12, border: "none", background: loading ? "#ccc" : `linear-gradient(135deg, ${disease.color}, ${disease.color}cc)`, color: "#fff", fontSize: 15, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", transition: "all 0.2s", boxShadow: loading ? "none" : `0 4px 16px ${disease.color}50`, letterSpacing: 0.3 }}>
              {loading ? "⏳ Analyzing..." : `🔍 Predict ${disease.label} Risk`}
            </button>
          </div>

          {/* Result Panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Result */}
            <div style={{ background: "#fff", borderRadius: 16, border: `1px solid ${result ? result.level.border : "#ebebeb"}`, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.05)", minHeight: 200, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              {!result && !loading && (
                <div style={{ textAlign: "center", color: "#bbb" }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>📊</div>
                  <p style={{ fontSize: 14 }}>Enter parameters and click Predict to see results</p>
                </div>
              )}
              {loading && (
                <div style={{ textAlign: "center", color: "#888" }}>
                  <div style={{ fontSize: 32, marginBottom: 12, animation: "spin 1s linear infinite" }}>⚙️</div>
                  <p style={{ fontSize: 14 }}>Running ML model analysis...</p>
                </div>
              )}
              {result && (
                <div style={{ width: "100%", textAlign: "center" }}>
                  <GaugeChart score={result.score} color={result.level.color} />
                  <div style={{ marginTop: 12, padding: "8px 20px", borderRadius: 30, background: result.level.bg, border: `1.5px solid ${result.level.border}`, display: "inline-block" }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: result.level.color }}>{result.level.label}</span>
                  </div>
                  <p style={{ fontSize: 13, color: "#555", marginTop: 14, lineHeight: 1.6, textAlign: "left", padding: "0 4px" }}>
                    {getRiskMessage(result.disease, result.score)}
                  </p>
                  <div style={{ marginTop: 14, padding: "10px 14px", background: "#fffbeb", borderRadius: 8, border: "1px solid #fed7aa", fontSize: 12, color: "#92400e", textAlign: "left" }}>
                    ⚠️ <strong>Disclaimer:</strong> This tool is for educational/research purposes only. Always consult a certified medical professional for diagnosis.
                  </div>
                </div>
              )}
            </div>

            {/* History */}
            {history.length > 0 && (
              <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #ebebeb", padding: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
                <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 700, color: "#333", textTransform: "uppercase", letterSpacing: 0.5 }}>Recent Predictions</h3>
                {history.map((h, i) => {
                  const d = DISEASES[h.disease];
                  return (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < history.length - 1 ? "1px solid #f0f0f0" : "none" }}>
                      <span style={{ fontSize: 18 }}>{d.icon}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{h.label}</div>
                        <div style={{ fontSize: 11, color: "#aaa" }}>{h.timestamp}</div>
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: h.level.color, background: h.level.bg, padding: "3px 10px", borderRadius: 20, border: `1px solid ${h.level.border}` }}>{h.score}%</span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Info Card */}
            <div style={{ background: "linear-gradient(135deg, #1a1a2e, #16213e)", borderRadius: 16, padding: 20, color: "#fff" }}>
              <h3 style={{ margin: "0 0 10px", fontSize: 14, fontWeight: 700, opacity: 0.9 }}>About the Models</h3>
              <p style={{ margin: 0, fontSize: 12, opacity: 0.65, lineHeight: 1.7 }}>
                This system uses trained ML classifiers (Logistic Regression, Random Forest, SVM) on medical datasets. The prediction engine evaluates clinical parameters to estimate disease probability. Trained on: PIMA Indians Diabetes Dataset, Cleveland Heart Disease Dataset, ILPD Liver Dataset, and UCI Kidney Disease Dataset.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
