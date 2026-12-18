import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardCheck, Info, Save, ShieldAlert, Sparkles } from "lucide-react";
import PasswordInput from "../components/PasswordInput";
import StrengthMeter from "../components/StrengthMeter";
import SecurityCheck from "../components/SecurityCheck";
import Toast from "../components/Toast";
import { analyzePassword } from "../utils/passwordAnalyzer";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Analyzer() {
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState("");
  const { user } = useAuth();
  const result = useMemo(() => analyzePassword(password), [password]);

  const save = async () => {
    if (!user) return setToast("Login to save analysis metadata.");
    try {
      await api.post("/analysis", {
        score: result.score,
        strengthLevel: result.strengthLevel,
        passwordLength: result.passwordLength,
        hasUppercase: result.hasUppercase,
        hasLowercase: result.hasLowercase,
        hasNumbers: result.hasNumbers,
        hasSpecialCharacters: result.hasSpecialCharacters,
        detectedPatterns: result.detectedPatterns
      });
      setToast("Analysis metadata saved. Password was not stored.");
    } catch (e) {
      setToast(e.response?.data?.message || "Could not save analysis.");
    }
  };

  return <div className="content-page">
    <div className="page-title"><div><div className="eyebrow">LIVE ANALYZER</div><h1>Password Security Analyzer</h1><p>Scoring runs locally in your browser.</p></div><Link className="btn btn-ghost" to="/generator"><Sparkles size={17}/> Generator</Link></div>
    <div className="privacy-banner"><Info size={18}/><div><b>Privacy-first analysis</b><span>The password is not sent to the backend, logged, or stored. Only safe metadata can be saved when you click Save Analysis.</span></div></div>
    <div className="analyzer-grid">
      <section className="panel analyzer-main">
        <label>Enter password</label>
        <PasswordInput value={password} onChange={e => setPassword(e.target.value)} />
        {!password ? <div className="empty-analyzer"><ShieldAlert size={35}/><h3>Start typing to analyze</h3><p>Use a fictional/test password for this demo.</p></div> : <>
          <div className="score-header"><div><small>PASSWORD STRENGTH</small><h2>{result.strengthLevel}</h2></div><div className="big-score">{result.score}<small>/100</small></div></div>
          <StrengthMeter score={result.score} label={result.strengthLevel}/>
          <div className="checks-grid">{result.checks.map(c => <SecurityCheck key={c.key} check={c}/>)}</div>
          <div className="recommendations"><h3><ClipboardCheck size={18}/> Recommendations</h3>{result.recommendations.map(r => <p key={r}>• {r}</p>)}</div>
          <button className="btn full" onClick={save}><Save size={17}/> {user ? "Save Analysis Metadata" : "Login to Save Analysis"}</button>
        </>}
      </section>
      <aside className="panel side-info"><h3>How scoring works</h3><div className="score-row"><span>Length</span><b>0–30</b></div><div className="score-row"><span>Character variety</span><b>0–25</b></div><div className="score-row"><span>Complexity</span><b>0–20</b></div><div className="score-row"><span>Patterns</span><b>0–15</b></div><div className="score-row"><span>Common password</span><b>0–10</b></div><hr/><p className="muted">This is a learning-oriented heuristic, not a guarantee that a password has never appeared in a breach.</p><Link to="/generator" className="text-link">Create a strong alternative →</Link></aside>
    </div>
    <Toast message={toast} onClose={() => setToast("")}/>
  </div>;
}
