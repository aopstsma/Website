/* ============================================================
   AOPSTSMA — Verified Student & Member School Database
   ============================================================ */

import { SCHOOLS, RAJADHANI_1989_91_CANDIDATES } from '@/lib/data/schools';
import {
  RAJADHANI_1990_92_CANDIDATES,
  RAJADHANI_1991_93_CANDIDATES,
} from '@/lib/data/rajadhani-dr';
import {
  ORISSA_NOBLE_1989_90_CANDIDATES,
  ORISSA_NOBLE_1990_91_CANDIDATES,
  ORISSA_NOBLE_1991_92_CANDIDATES,
} from '@/lib/data/orissa-noble-dr';

export interface StudentRecord {
  studentId: string;
  studentName: string;
  mobileNumber: string;
  zoneId: string;
  zoneName: string;
  schoolId: string;
  schoolName: string;
  district: string;
  feeAmount: number;
  paymentStatus: 'Pending' | 'Paid';
  transactionId?: string;
  paidAt?: string;
}

export interface SchoolAccount {
  schoolId: string;
  schoolName: string;
  zoneId: string;
  district: string;
  username: string;
  passwordHash: string;
  contactEmail?: string;
  contactPhone?: string;
}

// Verified Roster Data (Real DR Candidates — Pending until Student completes payment on Portal)
export const INITIAL_STUDENTS: StudentRecord[] = [
  // All 163 Verified Candidates from Rajadhani School Of Education (BSE Exam Form No. 29 — 1989–91)
  ...RAJADHANI_1989_91_CANDIDATES.map((c) => ({
    studentId: `RAJ-1989-${String(c.slNo).padStart(3, '0')}`,
    studentName: c.name,
    mobileNumber: '',
    zoneId: 'bhubaneswar',
    zoneName: 'Bhubaneswar Zone',
    schoolId: 'SCH-BBS-01',
    schoolName: 'Rajadhani School Of Education',
    district: 'Khordha',
    feeAmount: 2500,
    paymentStatus: 'Pending' as const,
  })),
  // All 165 Verified Candidates from Rajadhani School Of Education (BSE Exam Form No. 29 — 1990–92)
  ...RAJADHANI_1990_92_CANDIDATES.map((c) => ({
    studentId: `RAJ-1990-${String(c.slNo).padStart(3, '0')}`,
    studentName: c.name,
    mobileNumber: '',
    zoneId: 'bhubaneswar',
    zoneName: 'Bhubaneswar Zone',
    schoolId: 'SCH-BBS-01',
    schoolName: 'Rajadhani School Of Education',
    district: 'Khordha',
    feeAmount: 2500,
    paymentStatus: 'Pending' as const,
  })),
  // All 217 Verified Candidates from Rajadhani School Of Education (BSE Exam Form No. 29 — 1991–93)
  ...RAJADHANI_1991_93_CANDIDATES.map((c) => ({
    studentId: `RAJ-1991-${String(c.slNo).padStart(3, '0')}`,
    studentName: c.name,
    mobileNumber: '',
    zoneId: 'bhubaneswar',
    zoneName: 'Bhubaneswar Zone',
    schoolId: 'SCH-BBS-01',
    schoolName: 'Rajadhani School Of Education',
    district: 'Khordha',
    feeAmount: 2500,
    paymentStatus: 'Pending' as const,
  })),
  // All 115 Verified Candidates from Orissa Noble C.T. School (BSE Exam Form No. 29 — 1989–90)
  ...ORISSA_NOBLE_1989_90_CANDIDATES.map((c) => ({
    studentId: `NOBLE-1989-${String(c.slNo).padStart(3, '0')}`,
    studentName: c.name,
    mobileNumber: '',
    zoneId: 'bhubaneswar',
    zoneName: 'Bhubaneswar Zone',
    schoolId: 'SCH-BBS-02',
    schoolName: 'Orissa Noble C.T. School',
    district: 'Khurda',
    feeAmount: 2500,
    paymentStatus: 'Pending' as const,
  })),
  // All 120 Verified Candidates from Orissa Noble C.T. School (BSE Exam Form No. 29 — 1990–91)
  ...ORISSA_NOBLE_1990_91_CANDIDATES.map((c) => ({
    studentId: `NOBLE-1990-${String(c.slNo).padStart(3, '0')}`,
    studentName: c.name,
    mobileNumber: '',
    zoneId: 'bhubaneswar',
    zoneName: 'Bhubaneswar Zone',
    schoolId: 'SCH-BBS-02',
    schoolName: 'Orissa Noble C.T. School',
    district: 'Khurda',
    feeAmount: 2500,
    paymentStatus: 'Pending' as const,
  })),
  // All 120 Verified Candidates from Orissa Noble C.T. School (BSE Exam Form No. 29 — 1991–92)
  ...ORISSA_NOBLE_1991_92_CANDIDATES.map((c) => ({
    studentId: `NOBLE-1991-${String(c.slNo).padStart(3, '0')}`,
    studentName: c.name,
    mobileNumber: '',
    zoneId: 'bhubaneswar',
    zoneName: 'Bhubaneswar Zone',
    schoolId: 'SCH-BBS-02',
    schoolName: 'Orissa Noble C.T. School',
    district: 'Khurda',
    feeAmount: 2500,
    paymentStatus: 'Pending' as const,
  })),
];

const PAID_STUDENTS_STORAGE_KEY = 'aopstsma_paid_students';

export function recordStudentPayment(entry: {
  studentId: string;
  studentName: string;
  mobileNumber: string;
  zoneId: string;
  zoneName: string;
  schoolId?: string;
  schoolName: string;
  district?: string;
  feeAmount?: number;
  transactionId: string;
  paidAt: string;
}) {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(PAID_STUDENTS_STORAGE_KEY);
    const existing: StudentRecord[] = raw ? JSON.parse(raw) : [];
    const normName = entry.studentName.trim().toLowerCase();
    const normSchool = entry.schoolName.trim().toLowerCase();

    const updated: StudentRecord = {
      studentId: entry.studentId,
      studentName: entry.studentName.trim().toUpperCase(),
      mobileNumber: entry.mobileNumber,
      zoneId: entry.zoneId,
      zoneName: entry.zoneName,
      schoolId: entry.schoolId || 'SCH-PORTAL',
      schoolName: entry.schoolName,
      district: entry.district || 'Odisha',
      feeAmount: entry.feeAmount ?? 2500,
      paymentStatus: 'Paid',
      transactionId: entry.transactionId,
      paidAt: entry.paidAt,
    };

    const filtered = existing.filter(
      (s) =>
        !(
          s.studentName.trim().toLowerCase() === normName &&
          s.schoolName.trim().toLowerCase() === normSchool
        )
    );
    localStorage.setItem(PAID_STUDENTS_STORAGE_KEY, JSON.stringify([updated, ...filtered]));
  } catch {
    // ignore storage errors
  }
}

export function mergePaidStudents(baseList: StudentRecord[]): StudentRecord[] {
  if (typeof window === 'undefined') return baseList;
  try {
    const raw = localStorage.getItem(PAID_STUDENTS_STORAGE_KEY);
    if (!raw) return baseList;
    const paidList: StudentRecord[] = JSON.parse(raw);
    if (!Array.isArray(paidList) || paidList.length === 0) return baseList;

    const merged = baseList.map((base) => {
      const match = paidList.find(
        (p) =>
          p.studentId === base.studentId ||
          (p.studentName.trim().toLowerCase() === base.studentName.trim().toLowerCase() &&
            p.schoolName.trim().toLowerCase() === base.schoolName.trim().toLowerCase())
      );
      if (match) {
        return {
          ...base,
          studentId: match.studentId || base.studentId,
          mobileNumber: match.mobileNumber || base.mobileNumber,
          paymentStatus: 'Paid' as const,
          transactionId: match.transactionId,
          paidAt: match.paidAt,
        };
      }
      return base;
    });

    // Include newly registered paid students who were not in the preloaded DR list
    const extras = paidList.filter(
      (p) =>
        !baseList.some(
          (base) =>
            p.studentId === base.studentId ||
            (p.studentName.trim().toLowerCase() === base.studentName.trim().toLowerCase() &&
              p.schoolName.trim().toLowerCase() === base.schoolName.trim().toLowerCase())
        )
    );

    return [...extras, ...merged];
  } catch {
    return baseList;
  }
}

// In-memory runtime store for school uploaded records
declare global {
  // eslint-disable-next-line no-var
  var __AOPSTSMA_UPLOADED_STUDENTS__: StudentRecord[] | undefined;
}

export function getUploadedStudents(): StudentRecord[] {
  if (!globalThis.__AOPSTSMA_UPLOADED_STUDENTS__) {
    globalThis.__AOPSTSMA_UPLOADED_STUDENTS__ = [];
  }
  return globalThis.__AOPSTSMA_UPLOADED_STUDENTS__;
}

export function saveUploadedStudents(records: StudentRecord[]) {
  const current = getUploadedStudents();
  globalThis.__AOPSTSMA_UPLOADED_STUDENTS__ = [...records, ...current];
  return globalThis.__AOPSTSMA_UPLOADED_STUDENTS__;
}

export function getAllStudents(): StudentRecord[] {
  return [...getUploadedStudents(), ...INITIAL_STUDENTS];
}

const ZONE_LOGIN_PREFIX: Record<string, string> = {
  balasore: 'bzb',
  central: 'czc',
  bhubaneswar: 'bbs',
  sambalpur: 'szs',
  ganjam: 'bzg',
};

// Member School Accounts (All 90 Member Schools with Unique Login ID & Password)
export const SCHOOL_ACCOUNTS: SchoolAccount[] = SCHOOLS.map((s, idx) => {
  const prefix = ZONE_LOGIN_PREFIX[s.zone] || 'sch';
  const num = String(s.slNo || idx + 1).padStart(2, '0');
  const username = `${prefix}${num}`;
  const password = `aop@${prefix}${num}`;
  return {
    schoolId: s.code || `SCH-${prefix.toUpperCase()}-${num}`,
    schoolName: s.name,
    zoneId: s.zone,
    district: s.district,
    username,
    passwordHash: password,
    contactEmail: s.email || `${username}@aopstsma.in`,
    contactPhone: s.secretaryPhone || '+91 63709 87576',
  };
});
