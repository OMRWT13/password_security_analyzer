import { useState } from "react";
import { Check, Clipboard, RefreshCw, Sparkles } from "lucide-react";
import { generatePassword } from "../utils/passwordGenerator";
import { analyzePassword } from "../utils/passwordAnalyzer";
import StrengthMeter from "../components/StrengthMeter";
import Toast from "../components/Toast";

export default function Generator() {
  const [options, setOptions] = useState({ length: 16, upper: true, lower: true, numbers: true, symbols: true });
  const [generated, setGenerated] = useState("");
  const [toast, setToast] = useState("");

  const create = () => {
    try { setGenerated(generatePassword(options)); } catch (e) { setToast(e.message); }
  };
  const copy = async () => {
    if (!generated) return;
    await navigator.clipboard.writeText(generated);
    setToast("Generated password copied.");
  };
  const result = analyzePassword(generated);

  return <div className="content-page narrow">
    <div className="page-title"><div><div className="eyebrow">SECURE GENERATOR</div><h1>Generate a strong password</h1><p>Uses browser cryptographic randomness. Generated passwords are never stored.</p></div></div>
    <section className="panel generator-panel">
      <div className="range-line"><label>Length <b>{options.length}</b></label><input type="range" min="8" max="64" value={options.length} onChange={e => setOptions({...options, length: e.target.value})}/></div>
      <div className="toggle-grid">{[["upper","Uppercase"],["lower","Lowercase"],["numbers","Numbers"],["symbols","Symbols"]].map(([key,label]) => <label className="toggle" key={key}><input type="checkbox" checked={options[key]} onChange={e => setOptions({...options, [key]: e.target.checked})}/><span>{options[key] ? <Check size={15}/> : null}</span>{label}</label>)}</div>
      <button className="btn full" onClick={create}><Sparkles size={18}/> Generate Password</button>
      <div className="generated-box"><label>Generated password</label><div className="generated-value">{generated || "Click generate to create one"}{generated && <button className="icon-btn" onClick={copy} title="Copy"><Clipboard size={18}/></button>}</div></div>
      {generated && <StrengthMeter score={result.score} label={result.strengthLevel}/>}
      <button className="btn btn-ghost full" onClick={create}><RefreshCw size={17}/> Regenerate</button>
    </section>
    <Toast message={toast} onClose={() => setToast("")}/>
  </div>;
}
