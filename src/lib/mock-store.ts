import type { AppUser, ReportFormInput, SafetyReport, UserRole } from "./types";

const REPORTS_KEY = "hse_demo_reports";
const SESSION_KEY = "hse_demo_session";

export const DEMO_ACCOUNTS: Array<{
  email: string;
  password: string;
  role: UserRole;
  label: string;
}> = [
  {
    email: "operator@nylene.demo",
    password: "operator123",
    role: "operator",
    label: "Operator",
  },
  {
    email: "admin@nylene.demo",
    password: "admin123",
    role: "admin",
    label: "Admin",
  },
];

const SAMPLE_REPORTS: SafetyReport[] = [
  {
    id: "demo-1",
    reportNumber: "HSE-2026-0001",
    reportType: "Safety Hazard",
    plantArea: "Production",
    specificLocation: "Line 3 – east walkway",
    description:
      "Oil spill near the conveyor makes the floor slippery during shift change.",
    immediateAction: "Cordoned area and notified maintenance for cleanup.",
    operatorName: "Jordan Blake",
    photoUrl: null,
    photoName: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    createdByUid: "demo-operator",
    createdByEmail: "operator@nylene.demo",
    resolved: false,
  },
  {
    id: "demo-2",
    reportNumber: "HSE-2026-0002",
    reportType: "Unsafe Conditions",
    plantArea: "Warehouse",
    specificLocation: "Rack aisle B12",
    description: "Damaged pallet racking upright with visible bend at base.",
    immediateAction: "Blocked aisle and tagged rack out of service.",
    operatorName: "Sam Rivera",
    photoUrl: null,
    photoName: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    createdByUid: "demo-operator",
    createdByEmail: "operator@nylene.demo",
    resolved: false,
  },
  {
    id: "demo-3",
    reportNumber: "HSE-2026-0003",
    reportType: "Unsafe Act",
    plantArea: "Maintenance",
    specificLocation: "Compressor room",
    description:
      "Observed coworker working on energized panel without lockout/tagout.",
    immediateAction: "Stopped work and reviewed LOTO procedure with team.",
    operatorName: "Alex Chen",
    photoUrl: null,
    photoName: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    createdByUid: "demo-operator",
    createdByEmail: "operator@nylene.demo",
    resolved: false,
  },
];

function canUseStorage() {
  return typeof window !== "undefined" && !!window.localStorage;
}

function readReports(): SafetyReport[] {
  if (!canUseStorage()) return [...SAMPLE_REPORTS];
  const raw = localStorage.getItem(REPORTS_KEY);
  if (!raw) {
    localStorage.setItem(REPORTS_KEY, JSON.stringify(SAMPLE_REPORTS));
    return [...SAMPLE_REPORTS];
  }
  try {
    const parsed = JSON.parse(raw) as SafetyReport[];
    return parsed.map((report) => ({
      ...report,
      resolved: Boolean(report.resolved),
    }));
  } catch {
    return [...SAMPLE_REPORTS];
  }
}

function writeReports(reports: SafetyReport[]) {
  if (!canUseStorage()) return;
  localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
}

function nextReportNumber(reports: SafetyReport[]) {
  const year = new Date().getFullYear();
  const prefix = `HSE-${year}-`;
  const seq = reports
    .map((r) => r.reportNumber)
    .filter((n) => n.startsWith(prefix))
    .map((n) => Number(n.slice(prefix.length)))
    .filter((n) => !Number.isNaN(n));
  const next = (seq.length ? Math.max(...seq) : 0) + 1;
  return `${prefix}${String(next).padStart(4, "0")}`;
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read photo"));
    reader.readAsDataURL(file);
  });
}

export function getDemoSession(): AppUser | null {
  if (!canUseStorage()) return null;
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AppUser;
  } catch {
    return null;
  }
}

export function setDemoSession(user: AppUser | null) {
  if (!canUseStorage()) return;
  if (!user) {
    localStorage.removeItem(SESSION_KEY);
    return;
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export async function demoSignIn(
  email: string,
  password: string,
): Promise<AppUser> {
  const match = DEMO_ACCOUNTS.find(
    (a) =>
      a.email.toLowerCase() === email.trim().toLowerCase() &&
      a.password === password,
  );
  if (!match) {
    throw new Error("Invalid email or password.");
  }
  const user: AppUser = {
    uid: `demo-${match.role}`,
    email: match.email,
    role: match.role,
    displayName: match.label,
  };
  setDemoSession(user);
  return user;
}

export function demoSignOut() {
  setDemoSession(null);
}

export async function listDemoReports(): Promise<SafetyReport[]> {
  return readReports().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export async function getDemoReport(id: string): Promise<SafetyReport | null> {
  return readReports().find((r) => r.id === id) ?? null;
}

export async function createDemoReport(
  input: ReportFormInput,
  user: AppUser,
): Promise<SafetyReport> {
  const reports = readReports();
  let photoUrl: string | null = null;
  let photoName: string | null = null;
  if (input.photoFile) {
    photoUrl = await fileToDataUrl(input.photoFile);
    photoName = input.photoFile.name;
  }
  const report: SafetyReport = {
    id: `demo-${crypto.randomUUID()}`,
    reportNumber: nextReportNumber(reports),
    reportType: input.reportType,
    plantArea: input.plantArea,
    specificLocation: input.specificLocation.trim(),
    description: input.description.trim(),
    immediateAction: input.immediateAction.trim(),
    operatorName: input.operatorName.trim(),
    photoUrl,
    photoName,
    createdAt: new Date().toISOString(),
    createdByUid: user.uid,
    createdByEmail: user.email,
    resolved: false,
  };
  writeReports([report, ...reports]);
  return report;
}

export async function resolveDemoReport(
  id: string,
): Promise<SafetyReport | null> {
  const reports = readReports();
  const index = reports.findIndex((report) => report.id === id);
  if (index < 0) return null;
  const updated: SafetyReport = { ...reports[index]!, resolved: true };
  const next = [...reports];
  next[index] = updated;
  writeReports(next);
  return updated;
}
