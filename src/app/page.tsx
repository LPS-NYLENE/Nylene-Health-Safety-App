"use client";

import { AppShell } from "../components/AppShell";
import { LoginScreen } from "../components/LoginScreen";
import { AuthProvider, useAuth } from "../lib/auth";

function Gate() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-shell">
        <p>Loadinggg…</p>
      </div>
    );
  }

  return user ? <AppShell /> : <LoginScreen />;
}

export default function HomePage() {
  return (
    <AuthProvider>
      <Gate />
    </AuthProvider>
  );
}
