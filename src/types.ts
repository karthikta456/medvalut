/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum UserRole {
  PATIENT = "patient",
  DOCTOR = "doctor",
}

export interface UserProfile {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  onboarded: boolean;
  // Patient specific
  age?: number;
  gender?: string;
  bloodGroup?: string;
  address?: string;
  sharingEnabled?: boolean;
  // Doctor specific
  degree?: string;
}

export enum RecordType {
  PRESCRIPTION = "prescription",
  REPORT = "report",
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  fileURL: string;
  fileName: string;
  type: RecordType;
  createdAt: any; // Firestore Timestamp
}
