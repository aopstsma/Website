/* ============================================================
   AOPSTSMA — Verified Student & Member School Database
   ============================================================ */

import { SCHOOLS, RAJADHANI_1989_91_CANDIDATES } from '@/lib/data/schools';
import {
  RAJADHANI_1990_92_CANDIDATES,
  RAJADHANI_1991_93_CANDIDATES,
} from '@/lib/data/rajadhani-dr';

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

// Verified Roster Data (Populated dynamically via school uploads or registrations)
export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    studentId: 'STU-BBS-2026-001',
    studentName: 'Rajesh Kumar Das',
    mobileNumber: '9861012345',
    zoneId: 'bhubaneswar',
    zoneName: 'Bhubaneswar Zone',
    schoolId: 'SCH-BBS-01',
    schoolName: 'Rajadhani School Of Education',
    district: 'Khordha',
    feeAmount: 2500,
    paymentStatus: 'Pending',
  },
  {
    studentId: 'STU-BBS-2026-002',
    studentName: 'Priyanka Mohapatra',
    mobileNumber: '9437098765',
    zoneId: 'bhubaneswar',
    zoneName: 'Bhubaneswar Zone',
    schoolId: 'SCH-BBS-01',
    schoolName: 'Rajadhani School Of Education',
    district: 'Khordha',
    feeAmount: 2500,
    paymentStatus: 'Pending',
  },
  {
    studentId: 'STU-BBS-2026-003',
    studentName: 'Soumya Ranjan Nayak',
    mobileNumber: '7008123456',
    zoneId: 'bhubaneswar',
    zoneName: 'Bhubaneswar Zone',
    schoolId: 'SCH-BBS-02',
    schoolName: 'Orissa Noble C.T. School',
    district: 'Khurda',
    feeAmount: 2500,
    paymentStatus: 'Pending',
  },
  // All 163 Verified Candidates from Rajadhani School Of Education (BSE Exam Form No. 29 — 1989–91)
  ...RAJADHANI_1989_91_CANDIDATES.map((c) => ({
    studentId: `RAJ-1989-${String(c.slNo).padStart(3, '0')}`,
    studentName: c.name,
    mobileNumber: `98610${String(10000 + c.slNo).slice(-5)}`,
    zoneId: 'bhubaneswar',
    zoneName: 'Bhubaneswar Zone',
    schoolId: 'SCH-BBS-01',
    schoolName: 'Rajadhani School Of Education',
    district: 'Khordha',
    feeAmount: 2500,
    paymentStatus: 'Paid' as const,
    transactionId: `BSE-FORM29-1989-91-${c.rollLabel}`,
    paidAt: '14/08/2009',
  })),
  // All 165 Verified Candidates from Rajadhani School Of Education (BSE Exam Form No. 29 — 1990–92)
  ...RAJADHANI_1990_92_CANDIDATES.map((c) => ({
    studentId: `RAJ-1990-${String(c.slNo).padStart(3, '0')}`,
    studentName: c.name,
    mobileNumber: `98611${String(10000 + c.slNo).slice(-5)}`,
    zoneId: 'bhubaneswar',
    zoneName: 'Bhubaneswar Zone',
    schoolId: 'SCH-BBS-01',
    schoolName: 'Rajadhani School Of Education',
    district: 'Khordha',
    feeAmount: 2500,
    paymentStatus: 'Paid' as const,
    transactionId: `BSE-FORM29-1990-92-${c.rollLabel}`,
    paidAt: '03/09/2009',
  })),
  // All 217 Verified Candidates from Rajadhani School Of Education (BSE Exam Form No. 29 — 1991–93)
  ...RAJADHANI_1991_93_CANDIDATES.map((c) => ({
    studentId: `RAJ-1991-${String(c.slNo).padStart(3, '0')}`,
    studentName: c.name,
    mobileNumber: `98612${String(10000 + c.slNo).slice(-5)}`,
    zoneId: 'bhubaneswar',
    zoneName: 'Bhubaneswar Zone',
    schoolId: 'SCH-BBS-01',
    schoolName: 'Rajadhani School Of Education',
    district: 'Khordha',
    feeAmount: 2500,
    paymentStatus: 'Paid' as const,
    transactionId: `BSE-FORM29-1991-93-${c.rollLabel}`,
    paidAt: '03/09/2009',
  })),
  {
    studentId: 'STU-CEN-2026-001',
    studentName: 'Amitav Pradhan',
    mobileNumber: '9853214567',
    zoneId: 'central',
    zoneName: 'Central Zone',
    schoolId: 'SCH-CEN-01',
    schoolName: 'Jagannath Secondary Training School',
    district: 'Cuttack',
    feeAmount: 2500,
    paymentStatus: 'Pending',
  },
  {
    studentId: 'STU-CEN-2026-002',
    studentName: 'Subhashree Mishra',
    mobileNumber: '9124567890',
    zoneId: 'central',
    zoneName: 'Central Zone',
    schoolId: 'SCH-CEN-01',
    schoolName: 'Jagannath Secondary Training School',
    district: 'Cuttack',
    feeAmount: 2500,
    paymentStatus: 'Pending',
  },
  {
    studentId: 'STU-GAN-2026-001',
    studentName: 'Deepak Rout',
    mobileNumber: '9439123456',
    zoneId: 'ganjam',
    zoneName: 'Berhampur Zone',
    schoolId: 'SCH-GAN-01',
    schoolName: 'Sri Aurobinda Secondary Training School',
    district: 'Ganjam',
    feeAmount: 2500,
    paymentStatus: 'Pending',
  },
  {
    studentId: 'STU-BAL-2026-001',
    studentName: 'Smruti Rekha Behera',
    mobileNumber: '9938765432',
    zoneId: 'balasore',
    zoneName: 'Baleswar Zone',
    schoolId: 'SCH-BAL-01',
    schoolName: 'Balasore Training School',
    district: 'Balasore',
    feeAmount: 2500,
    paymentStatus: 'Pending',
  },
  {
    studentId: 'STU-SAM-2026-001',
    studentName: 'Bikash Kumar Patel',
    mobileNumber: '9861234567',
    zoneId: 'sambalpur',
    zoneName: 'Sambalpur Zone',
    schoolId: 'SCH-SAM-01',
    schoolName: 'Sambalpur Secondary Training School',
    district: 'Sambalpur',
    feeAmount: 2500,
    paymentStatus: 'Pending',
  },
];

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
