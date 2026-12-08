"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from "firebase/auth";
import { getAdminEmail, getFirebase, loadFirebaseConfig } from "./firebase";
import {
  demoSignIn,
  demoSignOut,
  getDemoSession,
} from "./mock-store";
import type { AppUser, UserRole } from "./types";

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  demoMode: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function resolveRole(email: string, adminEmail: string): UserRole {
  if (adminEmail && email.trim().toLowerCase() === adminEmail) {
    return "admin";
  }
  return "operator";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(true);

  useEffect(() => {
    let unsub: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const { demo, config } = await loadFirebaseConfig();
      if (cancelled) return;
      setDemoMode(demo);

      if (demo) {
        setUser(getDemoSession());
        setLoading(false);
        return;
      }

      const fb = await getFirebase();
      if (fb.demo || !fb.auth) {
        setDemoMode(true);
        setUser(getDemoSession());
        setLoading(false);
        return;
      }

      const adminEmail = getAdminEmail(config);
      unsub = onAuthStateChanged(fb.auth, (fbUser) => {
        if (!fbUser || !fbUser.email) {
          setUser(null);
        } else {
          setUser({
            uid: fbUser.uid,
            email: fbUser.email,
            role: resolveRole(fbUser.email, adminEmail),
            displayName: fbUser.displayName || undefined,
          });
        }
        setLoading(false);
      });
    })().catch(() => {
      if (!cancelled) {
        setDemoMode(true);
        setUser(getDemoSession());
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
      unsub?.();
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const fb = await getFirebase();
    if (fb.demo) {
      const next = await demoSignIn(email, password);
      setUser(next);
      return;
    }

    await signInWithEmailAndPassword(fb.auth, email.trim(), password);
  }, []);

  const signOut = useCallback(async () => {
    const fb = await getFirebase();
    if (fb.demo) {
      demoSignOut();
      setUser(null);
      return;
    }
    await firebaseSignOut(fb.auth);
  }, []);

  const value = useMemo(
    () => ({ user, loading, demoMode, signIn, signOut }),
    [user, loading, demoMode, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
