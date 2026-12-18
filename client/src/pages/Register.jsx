import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import PasswordInput from "../components/PasswordInput";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth(); const navigate=useNavigate();
  const [form,setForm]=useState({name:"",email:"",password:"",confirm:""}); const [error,setError]=useState("");
  const submit=async e=>{e.preventDefault();setError("");if(form.password!==form.confirm)return setError("Passwords do not match.");try{await register(form.name,form.email,form.password);navigate("/dashboard")}catch(err){setError(err.response?.data?.message||"Registration failed")}};
  return <div className="auth-page"><div className="auth-card"><div className="auth-logo"><ShieldCheck/></div><div className="eyebrow">CREATE ACCOUNT</div><h1>Start securely</h1><p>Your account password is hashed; analyzed passwords are never stored.</p>{error&&<div className="form-error">{error}</div>}<form onSubmit={submit}><label>Name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Account password<PasswordInput value={form.password} onChange={e=>setForm({...form,password:e.target.value})} autoComplete="new-password"/></label><label>Confirm password<PasswordInput value={form.confirm} onChange={e=>setForm({...form,confirm:e.target.value})} autoComplete="new-password"/></label><button className="btn full">Create account</button></form><p className="auth-bottom">Already registered? <Link to="/login">Sign in</Link></p></div></div>
}
