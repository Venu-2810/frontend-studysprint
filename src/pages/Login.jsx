import { useState } from "react";
import { useAuth } from "../auth/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
export default function Login() {
 const [email, setEmail] = useState("demo@studysprint.dev");
 const [password, setPassword] = useState("123456");
 const [err, setErr] = useState("");
 const { login } = useAuth();
 const nav = useNavigate();
 const onSubmit = async (e) => {
 e.preventDefault();
 try { await login(email, password); nav("/tasks"); }
 catch (e) { setErr(e.response?.data?.error || e.message); }
 };
 return (
 <form onSubmit={onSubmit} style={{ display: "grid", gap: 8 }}>
 <h2>Login</h2>
 <input value={email} onChange={e=>setEmail(e.target.value)}
placeholder="Email" />
 <input type="password" value={password}
onChange={e=>setPassword(e.target.value)} placeholder="Password" />
 {err && <div style={{ color: "crimson" }}>{err}</div>}
 <button>Sign in</button>
 </form>
 );
}
