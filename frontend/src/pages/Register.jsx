import { useState } from "react";
import api from "../api/client";
import "./auth.css";

export default function Register() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const submit = async () => {
    await api.post("/auth/register", { name, email, password });
    alert("Registered. Login now.");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>
        <input placeholder="Name" onChange={e=>setName(e.target.value)} />
        <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
        <button onClick={submit}>Register</button>
      </div>
    </div>
  );
}
