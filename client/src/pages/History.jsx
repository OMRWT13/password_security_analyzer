import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import api from "../services/api";
import Toast from "../components/Toast";

export default function History() {
  const [items,setItems]=useState([]);const [toast,setToast]=useState("");
  const load=()=>api.get("/analysis").then(r=>setItems(r.data.analyses||[]));
  useEffect(load,[]);
  const remove=async id=>{try{await api.delete(`/analysis/${id}`);setItems(items.filter(x=>x._id!==id));setToast("Analysis deleted.")}catch{setToast("Delete failed.")}};
  const clear=async()=>{if(!items.length)return;try{await api.delete("/analysis");setItems([]);setToast("History cleared.")}catch{setToast("Could not clear history.")}};
  return <div className="content-page"><div className="page-title"><div><div className="eyebrow">HISTORY</div><h1>Analysis history</h1><p>Safe metadata only — no analyzed passwords are stored.</p></div><button className="btn btn-danger" onClick={clear}><Trash2 size={16}/> Clear all</button></div>
    <section className="panel"><div className="table-wrap"><table><thead><tr><th>Score</th><th>Strength</th><th>Length</th><th>Character types</th><th>Patterns</th><th>Date</th><th></th></tr></thead><tbody>{items.length?items.map(x=><tr key={x._id}><td><b>{x.score}</b></td><td><span className="badge">{x.strengthLevel}</span></td><td>{x.passwordLength}</td><td>{[x.hasUppercase,x.hasLowercase,x.hasNumbers,x.hasSpecialCharacters].filter(Boolean).length}/4</td><td>{x.detectedPatterns?.length||0}</td><td>{new Date(x.createdAt).toLocaleString()}</td><td><button className="icon-btn danger" onClick={()=>remove(x._id)} title="Delete"><Trash2 size={16}/></button></td></tr>):<tr><td colSpan="7" className="empty-cell">No history yet.</td></tr>}</tbody></table></div></section><Toast message={toast} onClose={()=>setToast("")}/></div>
}
