import React, { useState } from "react";
import { loginUser, registerUser } from "../api/api";
import "./AuthScreen.css";

export default function AuthScreen({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isRegister) {
        const res = await registerUser(email, password);
        alert(res.data);
        setIsRegister(false);
      } else {
        const res = await loginUser(email, password);
        alert(res.data);
        localStorage.setItem("token", "dummy-token");
        onLogin();
      }
    } catch {
      alert("Something went wrong!");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>{isRegister ? "Register" : "Login"}</h2>

        <form onSubmit={handleSubmit} className="auth-form">
          <input
            className="auth-input"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="auth-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="auth-btn">
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        <p className="auth-toggle">
          {isRegister ? "Already have an account? " : "New here? "}
          <span onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? "Login" : "Register"}
          </span>
        </p>
      </div>
    </div>
  );
}
