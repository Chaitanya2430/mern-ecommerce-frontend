import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ email: "", password: "" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError("Enter a valid email address.");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    setError("");
    login(form.email);
    navigate("/catalogue");
  };

  return (
    <section className="auth">
      <div className="auth__hero" aria-hidden="true">
        <h2>Everyday things, delivered.</h2>
        <p>Log in to save your cart and check out faster.</p>
      </div>
      <form className="auth__form" onSubmit={submit} noValidate>
        <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>
        {error && <p className="error" role="alert">{error}</p>}
        <label>Email
          <input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" autoComplete="email" />
        </label>
        <label>Password
          <span className="pw">
            <input name="password" type={show ? "text" : "password"} value={form.password} onChange={change} autoComplete="current-password" />
            <button type="button" className="linklike" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
          </span>
        </label>
        <button className="btn btn--primary btn--block" type="submit">{mode === "login" ? "Log in" : "Sign up"}</button>
        <p className="muted center">
          {mode === "login" ? "New here? " : "Already have an account? "}
          <button type="button" className="linklike" onClick={() => setMode(mode === "login" ? "signup" : "login")}>
            {mode === "login" ? "Create an account" : "Log in"}
          </button>
        </p>
      </form>
    </section>
  );
}
