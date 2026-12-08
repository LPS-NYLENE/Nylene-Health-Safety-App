import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getStorage, type FirebaseStorage } from "firebase/storage";
import type { FirebaseClientConfig } from "./types";

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;
let cachedConfig: FirebaseClientConfig | null = null;
let demoMode: boolean | null = null;

export function isFirebaseConfigured(config: FirebaseClientConfig | null) {
  if (!config) return false;
  return Boolean(
    config.apiKey &&
      config.authDomain &&
      config.projectId &&
      config.appId,
  );
}

export async function loadFirebaseConfig(): Promise<{
  demo: boolean;
  config: FirebaseClientConfig | null;
}> {
  if (demoMode !== null) {
    return { demo: demoMode, config: cachedConfig };
  }

  try {
    const res = await fetch("/api/firebase-config", { cache: "no-store" });
    if (!res.ok) {
      demoMode = true;
      cachedConfig = null;
      return { demo: true, config: null };
    }
    const data = (await res.json()) as {
      demo?: boolean;
      config?: FirebaseClientConfig | null;
    };
    if (data.demo || !isFirebaseConfigured(data.config ?? null)) {
      demoMode = true;
      cachedConfig = null;
      return { demo: true, config: null };
    }
    demoMode = false;
    cachedConfig = data.config ?? null;
    return { demo: false, config: cachedConfig };
  } catch {
    demoMode = true;
    cachedConfig = null;
    return { demo: true, config: null };
  }
}

export async function getFirebase() {
  const { demo, config } = await loadFirebaseConfig();
  if (demo || !config) {
    return { demo: true as const, app: null, auth: null, db: null, storage: null, config: null };
  }

  if (!app) {
    app = getApps().length ? getApps()[0]! : initializeApp(config);
    auth = getAuth(app);
    db = getFirestore(app);
    storage = getStorage(app);
  }

  return {
    demo: false as const,
    app,
    auth: auth!,
    db: db!,
    storage: storage!,
    config,
  };
}

export function getAdminEmail(config: FirebaseClientConfig | null) {
  return (config?.adminEmail || "").trim().toLowerCase();
}
