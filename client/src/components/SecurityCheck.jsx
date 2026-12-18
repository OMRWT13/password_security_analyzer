import { Check, AlertTriangle } from "lucide-react";
export default function SecurityCheck({ check }) {
  return <div className={`security-check ${check.ok ? "ok" : "bad"}`}>
    <span className="check-icon">{check.ok ? <Check size={16}/> : <AlertTriangle size={16}/>}</span>
    <div><b>{check.title}</b><small>{check.detail}</small></div>
  </div>;
}
