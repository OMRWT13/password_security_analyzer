export default function StrengthMeter({ score, label }) {
  return <div className="strength-wrap">
    <div className="meter"><span style={{ width: `${score}%` }} /></div>
    <div className="meter-row"><span>Score: <b>{score}/100</b></span><strong>{label}</strong></div>
  </div>;
}
