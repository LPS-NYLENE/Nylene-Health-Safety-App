import { NextResponse } from "next/server";
import { DEFAULT_FIREBASE_CONFIG } from "../../../lib/firebase-defaults";
import { ensureFirebaseEnvFromLocalFile } from "../../../lib/load-local-env";

export const dynamic = "force-dynamic";

function present(value: string | undefined) {
  return Boolean(value && value.trim());
}

export async function GET() {
  const local = ensureFirebaseEnvFromLocalFile();

  const fromEnv = {
    apiKey: (process.env.FIREBASE_API_KEY || "").trim(),
    authDomain: (process.env.FIREBASE_AUTH_DOMAIN || "").trim(),
    projectId: (process.env.FIREBASE_PROJECT_ID || "").trim(),
    storageBucket: (process.env.FIREBASE_STORAGE_BUCKET || "").trim(),
    messagingSenderId: (process.env.FIREBASE_MESSAGING_SENDER_ID || "").trim(),
    appId: (process.env.FIREBASE_APP_ID || "").trim(),
    adminEmail: (process.env.ADMIN_EMAIL || "").trim(),
  };

  const envComplete = Boolean(
    fromEnv.apiKey &&
      fromEnv.authDomain &&
      fromEnv.projectId &&
      fromEnv.appId,
  );

  // Fall back to the known public web config so local Windows setups still link
  // when .env.local is missing or Next loads the wrong workspace root.
  const config = envComplete
    ? {
        ...fromEnv,
        adminEmail: fromEnv.adminEmail || DEFAULT_FIREBASE_CONFIG.adminEmail,
      }
    : DEFAULT_FIREBASE_CONFIG;

  return NextResponse.json(
    {
      demo: false,
      config,
      source: envComplete ? "env" : "defaults",
      envLoaded: {
        FIREBASE_API_KEY: present(process.env.FIREBASE_API_KEY),
        FIREBASE_AUTH_DOMAIN: present(process.env.FIREBASE_AUTH_DOMAIN),
        FIREBASE_PROJECT_ID: present(process.env.FIREBASE_PROJECT_ID),
        FIREBASE_STORAGE_BUCKET: present(process.env.FIREBASE_STORAGE_BUCKET),
        FIREBASE_MESSAGING_SENDER_ID: present(
          process.env.FIREBASE_MESSAGING_SENDER_ID,
        ),
        FIREBASE_APP_ID: present(process.env.FIREBASE_APP_ID),
        ADMIN_EMAIL: present(process.env.ADMIN_EMAIL),
      },
      diagnostics: {
        cwd: process.cwd(),
        appRoot: local.root,
        envFileFound: Boolean(local.envPath && local.loaded),
        envFilePath: local.envPath,
      },
    },
    {
      headers: {
        "cache-control": "no-store",
      },
    },
  );
}
