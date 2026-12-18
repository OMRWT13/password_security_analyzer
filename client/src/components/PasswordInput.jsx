import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
export default function PasswordInput({ value, onChange, placeholder="Enter password", autoComplete="off" }) {
  const [show, setShow] = useState(false);
  return <div className="password-field">
    <LockKeyhole size={18}/>
    <input type={show ? "text" : "password"} value={value} onChange={onChange} placeholder={placeholder} autoComplete={autoComplete}/>
    <button type="button" className="field-icon" onClick={() => setShow(v => !v)} aria-label={show ? "Hide password" : "Show password"}>{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
  </div>;
}
