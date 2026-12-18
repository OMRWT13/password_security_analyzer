import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShieldCheck, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const nav = [
    ["/", "Home"], ["/analyzer", "Analyzer"], ["/generator", "Generator"]
  ];
  return (
    <header className="navbar">
      <Link className="brand" to="/"><ShieldCheck size={27}/> <span>SecurePass</span></Link>
      <nav>
        {nav.map(([to, label]) => <NavLink key={to} to={to} className={({isActive}) => isActive ? "active" : ""}>{label}</NavLink>)}
        {user && <NavLink to="/dashboard" className={({isActive}) => isActive ? "active" : ""}><LayoutDashboard size={16}/> Dashboard</NavLink>}
      </nav>
      <div className="nav-actions">
        {user ? (
          <>
            <Link className="user-pill" to="/profile">{user.name}</Link>
            <button className="icon-btn" title="Logout" onClick={() => { logout(); navigate("/"); }}><LogOut size={17}/></button>
          </>
        ) : (
          <Link className="btn btn-small" to="/login">Login</Link>
        )}
      </div>
    </header>
  );
}
