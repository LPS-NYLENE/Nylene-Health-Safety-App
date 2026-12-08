import type { FirebaseClientConfig } from "./types";

/**
 * Public Firebase web app config for project nylene-health-and-saftey-app.
 * These client values are safe to ship in the browser (Firebase design).
 * Env vars / secrets still override when present.
 */
export const DEFAULT_FIREBASE_CONFIG: FirebaseClientConfig = {
  apiKey: "AIzaSyABFJF095gcVHcrFvvEE7ySmtuZqDiLM1k",
  authDomain: "nylene-health-and-saftey-app.firebaseapp.com",
  projectId: "nylene-health-and-saftey-app",
  storageBucket: "nylene-health-and-saftey-app.firebasestorage.app",
  messagingSenderId: "730419211670",
  appId: "1:730419211670:web:226ebce3c3196014fa81b7",
  adminEmail: "admin@nylene.com",
};
