import { ShieldCheck } from "lucide-react";
export default function ScoreCard({ title, value, subtitle }) {
  return <div className="stat-card"><ShieldCheck size={19}/><span>{title}</span><strong>{value}</strong><small>{subtitle}</small></div>;
}
