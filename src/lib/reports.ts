import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { getFirebase } from "./firebase";
import type { AppUser, ReportFormInput, SafetyReport } from "./types";

function requireFirebase() {
  return getFirebase().then((fb) => {
    if (fb.demo || !fb.db || !fb.auth) {
      throw new Error(
        "Firebase is not configured. Add the Firebase secrets and republish.",
      );
    }
    return fb;
  });
}

function mapDoc(
  id: string,
  data: Record<string, unknown>,
): SafetyReport {
  const createdAt = data.createdAt as Timestamp | string | undefined;
  let createdAtIso = new Date().toISOString();
  if (typeof createdAt === "string") {
    createdAtIso = createdAt;
  } else if (createdAt && typeof createdAt.toDate === "function") {
    createdAtIso = createdAt.toDate().toISOString();
  }

  return {
    id,
    reportNumber: String(data.reportNumber ?? id),
    reportType: data.reportType as SafetyReport["reportType"],
    plantArea: data.plantArea as SafetyReport["plantArea"],
    specificLocation: String(data.specificLocation ?? ""),
    description: String(data.description ?? ""),
    immediateAction: String(data.immediateAction ?? ""),
    operatorName: String(data.operatorName ?? ""),
    photoUrl: (data.photoUrl as string | null) ?? null,
    photoName: (data.photoName as string | null) ?? null,
    createdAt: createdAtIso,
    createdByUid: String(data.createdByUid ?? ""),
    createdByEmail: String(data.createdByEmail ?? ""),
    resolved: Boolean(data.resolved),
  };
}

function nextFirebaseReportNumber(): string {
  // Do not list existing reports here — operators/admins may lack list permission
  // at create time. Use a time-based ID instead.
  const year = new Date().getFullYear();
  const stamp = Date.now().toString().slice(-8);
  return `HSE-${year}-${stamp}`;
}

export async function listReports(): Promise<SafetyReport[]> {
  const fb = await requireFirebase();

  const q = query(collection(fb.db, "reports"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => mapDoc(d.id, d.data()));
}

export async function getReport(id: string): Promise<SafetyReport | null> {
  const fb = await requireFirebase();

  const snap = await getDoc(doc(fb.db, "reports", id));
  if (!snap.exists()) return null;
  return mapDoc(snap.id, snap.data());
}

export async function submitReport(
  input: ReportFormInput,
  user: AppUser,
): Promise<SafetyReport> {
  if (!input.accuracyConfirmed) {
    throw new Error("Please confirm the accuracy checkbox before submitting.");
  }

  const fb = await requireFirebase();

  const reportNumber = nextFirebaseReportNumber();
  let photoUrl: string | null = null;
  let photoName: string | null = null;

  try {
    if (input.photoFile) {
      const path = `reports/${user.uid}/${Date.now()}-${input.photoFile.name}`;
      const storageRef = ref(fb.storage, path);
      await uploadBytes(storageRef, input.photoFile);
      photoUrl = await getDownloadURL(storageRef);
      photoName = input.photoFile.name;
    }

    const payload = {
      reportNumber,
      reportType: input.reportType,
      plantArea: input.plantArea,
      specificLocation: input.specificLocation.trim(),
      description: input.description.trim(),
      immediateAction: input.immediateAction.trim(),
      operatorName: input.operatorName.trim(),
      photoUrl,
      photoName,
      createdAt: serverTimestamp(),
      createdByUid: user.uid,
      createdByEmail: user.email,
      resolved: false,
    };

    const docRef = await addDoc(collection(fb.db, "reports"), payload);
    return {
      id: docRef.id,
      reportNumber,
      reportType: input.reportType,
      plantArea: input.plantArea,
      specificLocation: payload.specificLocation,
      description: payload.description,
      immediateAction: payload.immediateAction,
      operatorName: payload.operatorName,
      photoUrl,
      photoName,
      createdAt: new Date().toISOString(),
      createdByUid: user.uid,
      createdByEmail: user.email,
      resolved: false,
    };
  } catch (err) {
    const code =
      err && typeof err === "object" && "code" in err
        ? String((err as { code?: string }).code)
        : "";
    const message = err instanceof Error ? err.message : "";

    if (code.includes("permission-denied")) {
      throw new Error(
        "Insufficient permission. Deploy the updated firestore.rules in Firebase Console (Firestore → Rules).",
      );
    }

    if (
      code.includes("storage/") ||
      message.toLowerCase().includes("firebase storage")
    ) {
      throw new Error(
        "Photo upload failed because Firebase Storage is not set up yet. In Firebase Console open Storage → Get started, publish storage.rules, then try again — or clear the photo and submit without one.",
      );
    }

    throw err instanceof Error ? err : new Error("Could not submit report.");
  }
}

export async function markReportResolved(
  id: string,
): Promise<SafetyReport | null> {
  const fb = await requireFirebase();

  const reportRef = doc(fb.db, "reports", id);
  await updateDoc(reportRef, { resolved: true });
  const snap = await getDoc(reportRef);
  if (!snap.exists()) return null;
  return mapDoc(snap.id, snap.data());
}
