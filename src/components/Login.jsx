import { useState } from "react";
import { GraduationCap } from "lucide-react";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");
  function submit(e) {
    e.preventDefault();
    if (username.trim() === "admin" && password === "admin123") onLogin({ username: "admin" });
    else setError("Invalid username or password.");
  }
  return <main className="login-page"><form className="login-card" onSubmit={submit}>
    <div className="login-logo"><GraduationCap size={30}/></div><h1>Welcome back</h1><p>Sign in to your student management portal.</p>
    <label>Username<input value={username} onChange={e=>setUsername(e.target.value)} required /></label>
    <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></label>
    {error && <div className="error">{error}</div>}
    <button className="primary full">Sign in</button>
    <div className="demo-hint">Demo account: <b>admin</b> / <b>admin123</b></div>
  </form></main>;
}