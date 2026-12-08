import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const config = {
    apiKey: process.env.FIREBASE_API_KEY || "",
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || "",
    projectId: process.env.FIREBASE_PROJECT_ID || "",
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "",
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "",
    appId: process.env.FIREBASE_APP_ID || "",
    adminEmail: process.env.ADMIN_EMAIL || "",
  };

  const demo = !(
    config.apiKey &&
    config.authDomain &&
    config.projectId &&
    config.appId
  );

  return NextResponse.json(
    {
      demo,
      config: demo ? null : config,
    },
    {
      headers: {
        "cache-control": "no-store",
      },
    },
  );
}
