import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import PasswordInput from "../components/PasswordInput";
import Toast from "../components/Toast";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth(); const navigate = useNavigate();
  const [form,setForm]=useState({email:"",password:""}); const [error,setError]=useState("");
  const submit=async e=>{e.preventDefault();setError("");try{await login(form.email,form.password);navigate("/dashboard")}catch(err){setError(err.response?.data?.message||"Login failed")}};
  return <AuthCard title="Welcome back" subtitle="Sign in to access your security dashboard." error={error}><form onSubmit={submit}><label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Account password<PasswordInput value={form.password} onChange={e=>setForm({...form,password:e.target.value})} autoComplete="current-password"/></label><button className="btn full">Sign in</button></form><p className="auth-bottom">New here? <Link to="/register">Create an account</Link></p></AuthCard>
}
function AuthCard({title,subtitle,error,children}){return <div className="auth-page"><div className="auth-card"><div className="auth-logo"><ShieldCheck/></div><div className="eyebrow">SECURE ACCOUNT</div><h1>{title}</h1><p>{subtitle}</p>{error&&<Toast message={error} type="error" onClose={()=>{}}/>}{children}</div></div>}
