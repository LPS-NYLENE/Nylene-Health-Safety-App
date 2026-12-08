"use client";

import { useState, type FormEvent } from "react";
import { useAuth } from "../lib/auth";

export function LoginScreen() {
  const { signIn, firebaseReady, firebaseProjectId } = useAuth();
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

  return (
    <div className="login-shell">
      <div className="login-panel">
        <p className="brand-mark">Nylene</p>
        <h1>Health &amp; Safety</h1>
        <p className="lede">
          Sign in with your Firebase email and password. Use the full email bitch
          from Authentication → Users (for example{" "}
          <code>operator@nylene.com</code>).
        </p>

        {firebaseReady && firebaseProjectId ? (
          <p className="firebase-status" role="status">
            Linked to Firebase project: <strong>{firebaseProjectId}</strong>
          </p>
        ) : (
          <p className="form-error" role="status">
            Firebase is not linked yet. Create a <code>.env.local</code> file in
            the project root with your <code>FIREBASE_*</code> values (not in{" "}
            <code>firebase.json</code>), then restart <code>npm run dev</code>.
          </p>
        )}

        <form className="stack-form" onSubmit={onSubmit}>
          <label htmlFor="login-email">
            <span>Email</span>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="operator@nylene.com"
              disabled={!firebaseReady || busy}
            />
          </label>
          <label htmlFor="login-password">
            <span>Password</span>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              disabled={!firebaseReady || busy}
            />
          </label>

          {error ? <p className="form-error">{error}</p> : null}

          <button
            type="submit"
            className="btn-primary"
            disabled={!firebaseReady || busy}
          >
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
