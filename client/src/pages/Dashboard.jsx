import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Activity, ArrowRight, ShieldAlert, ShieldCheck, Target } from "lucide-react";
import api from "../services/api";
import ScoreCard from "../components/ScoreCard";

export default function Dashboard() {
  const [data,setData]=useState(null); const [error,setError]=useState("");
  useEffect(()=>{api.get("/analysis").then(r=>setData(r.data)).catch(e=>setError(e.response?.data?.message||"Could not load dashboard."))},[]);
  if(error)return <div className="content-page"><div className="form-error">{error}</div></div>;
  if(!data)return <div className="center-screen">Loading dashboard...</div>;
  const items=data.analyses||[];
  const avg=items.length?Math.round(items.reduce((a,b)=>a+b.score,0)/items.length):0;
  const strong=items.filter(x=>x.score>=61).length, weak=items.filter(x=>x.score<=40).length;
  return <div className="content-page"><div className="page-title"><div><div className="eyebrow">SECURITY DASHBOARD</div><h1>Your password security overview</h1><p>Only non-sensitive analysis metadata is shown here.</p></div><Link className="btn" to="/analyzer">New Analysis</Link></div>
    <div className="stats-grid"><ScoreCard title="Total analyses" value={items.length} subtitle="Saved metadata records"/><ScoreCard title="Average score" value={avg} subtitle="Across saved analyses"/><ScoreCard title="Strong" value={strong} subtitle="Score 61 or higher"/><ScoreCard title="Needs attention" value={weak} subtitle="Score 40 or lower"/></div>
    <section className="panel"><div className="panel-heading"><div><h2>Recent analysis</h2><p>Newest metadata records</p></div><Link className="text-link" to="/history">View history <ArrowRight size={15}/></Link></div>{items.length===0?<div className="empty-state"><Activity/><h3>No saved analyses yet</h3><p>Run the analyzer and choose Save Analysis.</p></div>:<div className="table-wrap"><table><thead><tr><th>Score</th><th>Strength</th><th>Length</th><th>Patterns</th><th>Date</th></tr></thead><tbody>{items.slice(0,6).map(x=><tr key={x._id}><td><b>{x.score}/100</b></td><td><span className="badge">{x.strengthLevel}</span></td><td>{x.passwordLength}</td><td>{x.detectedPatterns?.length||0}</td><td>{new Date(x.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></div>}</section>
  </div>
}
