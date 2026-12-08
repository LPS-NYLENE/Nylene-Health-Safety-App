"use client";

import { useState, type FormEvent } from "react";
import { useAuth } from "../lib/auth";
import { DEMO_ACCOUNTS } from "../lib/mock-store";

export function LoginScreen() {
  const { signIn, demoMode } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signIn(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  async function quickLogin(accountEmail: string, accountPassword: string) {
    setEmail(accountEmail);
    setPassword(accountPassword);
    setError("");
    setBusy(true);
    try {
      await signIn(accountEmail, accountPassword);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login-shell">
      <div className="login-panel">
        <p className="brand-mark">Nylene</p>
        <h1>Health &amp; Safety</h1>
        <p className="lede">
          Sign in to submit hazard reports
          {demoMode ? " or review recent entries as an admin." : "."}
        </p>

        <form className="stack-form" onSubmit={onSubmit}>
          <label>
            <span>Email</span>
            <input
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@nylene.com"
            />
          </label>
          <label>
            <span>Password</span>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
            />
          </label>

          {error ? <p className="form-error">{error}</p> : null}

          <button type="submit" className="btn-primary" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>

        {demoMode ? (
          <div className="demo-box">
            <p className="demo-title">Sample data mode</p>
            <p className="demo-copy">
              Firebase is not configured yet. Use a demo account to try the
              operator form and admin reports tabs.
            </p>
            <div className="demo-actions">
              {DEMO_ACCOUNTS.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  className="btn-ghost"
                  disabled={busy}
                  onClick={() => quickLogin(account.email, account.password)}
                >
                  Continue as {account.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
