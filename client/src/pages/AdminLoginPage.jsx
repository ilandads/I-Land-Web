import { useState } from "react";
import { api } from "../services/api.js";

export default function AdminLoginPage({ onLogin }) {
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const submit = async (event) => {
    event.preventDefault();
    setSending(true); setError("");
    try {
      const result = await api.login(Object.fromEntries(new FormData(event.currentTarget)));
      api.setAdminToken(result.token);
      onLogin();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSending(false);
    }
  };
  return <main className="admin-login"><form onSubmit={submit}><a className="brand" href="/"><img src="/brand-logo.webp" alt="I Land Advertising" /></a><p className="eyebrow">Content studio</p><h1>Sign in</h1><p>Use your administrator username and password to manage website content.</p><label>Username<input name="username" required autoComplete="username" /></label><label>Password<input name="password" type="password" autoComplete="current-password" required /></label>{error && <p className="form-message error" role="alert">{error}</p>}<button className="talk" type="submit" disabled={sending}>{sending ? "Signing in…" : "Sign in"} <span>↗</span></button></form></main>;
}
