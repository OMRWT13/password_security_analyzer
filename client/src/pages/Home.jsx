import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Fingerprint, Gauge, Lock, Shield, Zap } from "lucide-react";

const features = [
  ["Local analysis", "Your analyzed password stays in the browser.", Fingerprint],
  ["Transparent scoring", "See the checks that influence the 0–100 score.", Gauge],
  ["Secure generator", "Generate random passwords with Web Crypto.", Zap],
  ["Account protection", "Account passwords are hashed before storage.", Lock]
];

export default function Home() {
  return <div>
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><Shield size={16}/> CYBERSECURITY TOOL</div>
        <h1>Analyze your password <span>security.</span></h1>
        <p>Understand password strength, identify predictable patterns, and generate stronger alternatives — without sending the analyzed password to the server.</p>
        <div className="hero-actions"><Link className="btn" to="/analyzer">Analyze Password <ArrowRight size={18}/></Link><Link className="btn btn-ghost" to="/generator">Generate Secure Password</Link></div>
        <div className="trust"><CheckCircle2 size={17}/> Plaintext analyzed passwords are never stored</div>
      </div>
      <div className="hero-card">
        <div className="terminal-head"><span/> <span/> <span/> <b>security_scan.exe</b></div>
        <div className="scan-line"><span>STATUS</span><strong>ANALYSIS READY</strong></div>
        <div className="scan-score"><div className="ring">82</div><div><small>SECURITY SCORE</small><h3>Strong</h3><p>Good character variety</p></div></div>
        {["Length check", "Character variety", "Pattern detection", "Common-password check"].map(x => <div className="scan-check" key={x}><CheckCircle2 size={16}/>{x}<span>PASS</span></div>)}
      </div>
    </section>
    <section className="section"><div className="section-heading"><div className="eyebrow">FEATURES</div><h2>Security-focused by design.</h2><p>Built as a practical MERN cybersecurity project with a privacy-first analysis flow.</p></div>
      <div className="feature-grid">{features.map(([title, text, Icon]) => <div className="feature-card" key={title}><Icon/><h3>{title}</h3><p>{text}</p></div>)}</div>
    </section>
    <section className="how section"><div className="section-heading"><div className="eyebrow">HOW IT WORKS</div><h2>Simple, transparent workflow.</h2></div><div className="steps">{["Enter a password", "Analyze locally", "Review weaknesses", "Save safe metadata (optional)"].map((x,i) => <div className="step" key={x}><b>0{i+1}</b><h3>{x}</h3><p>{["Type into the analyzer; nothing is submitted for scoring.", "The browser calculates strength and patterns.", "Get actionable security recommendations.", "If logged in, only non-sensitive analysis metadata is saved."][i]}</p></div>)}</div></section>
    <section className="cta section"><Shield size={30}/><div><h2>Ready to check a password?</h2><p>Try the analyzer and inspect every security check.</p></div><Link className="btn" to="/analyzer">Open Analyzer</Link></section>
  </div>;
}
