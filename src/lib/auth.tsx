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
import type { AppUser, UserRole } from "./types";

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  firebaseReady: boolean;
  firebaseProjectId: string | null;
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

function mapAuthError(err: unknown): Error {
  if (!(err instanceof Error)) {
    return new Error("Sign-in failed.");
  }
  const code = "code" in err ? String((err as { code?: string }).code) : "";
  if (
    code === "auth/invalid-credential" ||
    code === "auth/wrong-password" ||
    code === "auth/user-not-found" ||
    code === "auth/invalid-email"
  ) {
    return new Error("Invalid email or password.");
  }
  if (code === "auth/too-many-requests") {
    return new Error("Too many attempts. Try again later.");
  }
  return new Error(err.message || "Sign-in failed.");
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [firebaseReady, setFirebaseReady] = useState(false);
  const [firebaseProjectId, setFirebaseProjectId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    let unsub: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const { demo, config } = await loadFirebaseConfig();
      if (cancelled) return;

      if (demo) {
        setFirebaseReady(false);
        setFirebaseProjectId(null);
        setUser(null);
        setLoading(false);
        return;
      }

      const fb = await getFirebase();
      if (fb.demo || !fb.auth) {
        setFirebaseReady(false);
        setFirebaseProjectId(null);
        setUser(null);
        setLoading(false);
        return;
      }

      setFirebaseReady(true);
      setFirebaseProjectId(config?.projectId ?? null);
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
        setFirebaseReady(false);
        setFirebaseProjectId(null);
        setUser(null);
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
    if (fb.demo || !fb.auth) {
      throw new Error(
        "Firebase is not configured. Add the Firebase secrets and republish.",
      );
    }

    try {
      await signInWithEmailAndPassword(fb.auth, email.trim(), password);
    } catch (err) {
      throw mapAuthError(err);
    }
  }, []);

  const signOut = useCallback(async () => {
    const fb = await getFirebase();
    if (fb.demo || !fb.auth) {
      setUser(null);
      return;
    }
    await firebaseSignOut(fb.auth);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      firebaseReady,
      firebaseProjectId,
      signIn,
      signOut,
    }),
    [user, loading, firebaseReady, firebaseProjectId, signIn, signOut],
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
