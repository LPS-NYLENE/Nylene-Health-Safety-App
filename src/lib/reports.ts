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
  type Firestore,
  type Timestamp,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { getFirebase } from "./firebase";
import {
  createDemoReport,
  getDemoReport,
  listDemoReports,
  resolveDemoReport,
} from "./mock-store";
import type { AppUser, ReportFormInput, SafetyReport } from "./types";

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

async function nextFirebaseReportNumber(db: Firestore): Promise<string> {
  const year = new Date().getFullYear();
  const prefix = `HSE-${year}-`;
  const snap = await getDocs(collection(db, "reports"));
  const seq = snap.docs
    .map((d) => String(d.data().reportNumber ?? ""))
    .filter((n) => n.startsWith(prefix))
    .map((n) => Number(n.slice(prefix.length)))
    .filter((n) => !Number.isNaN(n));
  const next = (seq.length ? Math.max(...seq) : 0) + 1;
  return `${prefix}${String(next).padStart(4, "0")}`;
}

export async function listReports(): Promise<SafetyReport[]> {
  const fb = await getFirebase();
  if (fb.demo) return listDemoReports();

  const q = query(collection(fb.db, "reports"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => mapDoc(d.id, d.data()));
}

export async function getReport(id: string): Promise<SafetyReport | null> {
  const fb = await getFirebase();
  if (fb.demo) return getDemoReport(id);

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

  const fb = await getFirebase();
  if (fb.demo) return createDemoReport(input, user);

  const reportNumber = await nextFirebaseReportNumber(fb.db);
  let photoUrl: string | null = null;
  let photoName: string | null = null;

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
}

export async function markReportResolved(
  id: string,
): Promise<SafetyReport | null> {
  const fb = await getFirebase();
  if (fb.demo) return resolveDemoReport(id);

  const reportRef = doc(fb.db, "reports", id);
  await updateDoc(reportRef, { resolved: true });
  const snap = await getDoc(reportRef);
  if (!snap.exists()) return null;
  return mapDoc(snap.id, snap.data());
}
