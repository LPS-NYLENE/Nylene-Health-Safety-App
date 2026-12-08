export type UserRole = "operator" | "admin";

export type ReportType =
  | "Safety Hazard"
  | "Unsafe Conditions"
  | "Unsafe Act";

export type PlantArea = "Production" | "Warehouse" | "Maintenance";

export interface AppUser {
  uid: string;
  email: string;
  role: UserRole;
  displayName?: string;
}

export interface SafetyReport {
  id: string;
  reportNumber: string;
  reportType: ReportType;
  plantArea: PlantArea;
  specificLocation: string;
  description: string;
  immediateAction: string;
  operatorName: string;
  photoUrl: string | null;
  photoName: string | null;
  createdAt: string;
  createdByUid: string;
  createdByEmail: string;
  resolved: boolean;
}

export interface ReportFormInput {
  reportType: ReportType;
  plantArea: PlantArea;
  specificLocation: string;
  description: string;
  immediateAction: string;
  operatorName: string;
  photoFile: File | null;
  accuracyConfirmed: boolean;
}

export interface FirebaseClientConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  adminEmail: string;
}

export const REPORT_TYPES: ReportType[] = [
  "Safety Hazard",
  "Unsafe Conditions",
  "Unsafe Act",
];

export const PLANT_AREAS: PlantArea[] = [
  "Production",
  "Warehouse",
  "Maintenance",
];
