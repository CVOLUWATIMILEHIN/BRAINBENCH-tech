import { useState } from 'react';
import {
  BookOpen,
  Building2,
  CalendarClock,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  HeartPulse,
  LayoutGrid,
  ShieldCheck,
  Vote,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { IMAGES } from '../data/brainbenchData';

export interface SolutionCardVisualMeta {
  shortTitle: string;
  sectorTag: string;
  shortDesc: string;
  badgeBg: string;
  Icon: LucideIcon;
}

export const SOLUTION_CARD_META: Record<string, SolutionCardVisualMeta> = {
  'ultra-cbt': {
    shortTitle: 'ULTRA CBT',
    sectorTag: 'Computer-Based Testing',
    shortDesc:
      'Timed digital examinations, question flagging, candidate dashboards, and instant automated scoring on LAN or cloud.',
    badgeBg: 'bg-[#6D42C7]',
    Icon: ClipboardCheck,
  },
  'portal-pro': {
    shortTitle: 'PORTAL PRO',
    sectorTag: 'Institutional Portal',
    shortDesc:
      'Unified academic portal for student sign-in, course registration, results publication, and institutional records.',
    badgeBg: 'bg-[#14A76C]',
    Icon: LayoutGrid,
  },
  'lms-e-library': {
    shortTitle: 'LMS E-LIBRARY',
    sectorTag: 'Digital Learning & Library',
    shortDesc:
      'Course dashboards, live class links, announcements, assignments, quizzes, and organised digital learning resources.',
    badgeBg: 'bg-[#EA9A1C]',
    Icon: BookOpen,
  },
  'olevel-result-verification-system': {
    shortTitle: "O'LEVEL RESULT VERIFICATION",
    sectorTag: 'Admissions Verification',
    shortDesc:
      'Institutional workspace for authenticating O-Level certificates, cross-checking identities, and screening admissions.',
    badgeBg: 'bg-[#1D63D5]',
    Icon: FileCheck2,
  },
  'hotel-management-system': {
    shortTitle: 'HOTEL MANAGEMENT',
    sectorTag: 'Hospitality Operations',
    shortDesc:
      'Front-desk room inventory, reservations, guest check-in/check-out folios, housekeeping status, and billing control.',
    badgeBg: 'bg-[#1D63D5]',
    Icon: Building2,
  },
  'hospital-management-system': {
    shortTitle: 'HOSPITAL MANAGEMENT',
    sectorTag: 'Healthcare Operations',
    shortDesc:
      'Patient registration, clinical records, outpatient queues, pharmacy inventory, and departmental hospital billing.',
    badgeBg: 'bg-[#D61F2C]',
    Icon: HeartPulse,
  },
  'result-verification-system': {
    shortTitle: 'RESULT VERIFICATION',
    sectorTag: 'Credential Integrity',
    shortDesc:
      'Secure academic transcript and certificate authentication protecting institutions and employers against forgery.',
    badgeBg: 'bg-[#0B4FD8]',
    Icon: ShieldCheck,
  },
  'payroll-system': {
    shortTitle: 'PAYROLL SYSTEM',
    sectorTag: 'Enterprise Finance',
    shortDesc:
      'Structured monthly salary processing, statutory PAYE and pension deductions, approvals, and auditable payslips.',
    badgeBg: 'bg-[#0B224B]',
    Icon: Wallet,
  },
  'library-management-system': {
    shortTitle: 'LIBRARY MANAGEMENT',
    sectorTag: 'Campus Library',
    shortDesc:
      'Physical book cataloguing, member cards, borrowing circulation tracking, and overdue alerts.',
    badgeBg: 'bg-[#7C3AED]',
    Icon: GraduationCap,
  },
  'e-timetable-system': {
    shortTitle: 'E-TIMETABLE',
    sectorTag: 'Institutional Scheduling',
    shortDesc:
      'Conflict-free lecture, venue, and examination scheduling across faculties and departments.',
    badgeBg: 'bg-[#0369A1]',
    Icon: CalendarClock,
  },
  'election-ultra': {
    shortTitle: 'ELECTION ULTRA',
    sectorTag: 'Verified E-Voting',
    shortDesc:
      'Run student union, association, and cooperative elections online—verified voters, one ballot each, live results, and audit trail.',
    badgeBg: 'bg-[#1D4ED8]',
    Icon: Vote,
  },
};

interface SolutionCardPreviewProps {
  slug: string;
  name: string;
  screenshotUrl?: string;
}

export function SolutionCardPreview({
  slug,
  name,
  screenshotUrl,
}: SolutionCardPreviewProps) {
  const [cbtScreen, setCbtScreen] = useState<'exam' | 'dashboard'>('exam');

  // ULTRA CBT has TWO official uploaded screenshots — allow switching right on the card!
  if (slug === 'ultra-cbt') {
    const activeSrc =
      cbtScreen === 'exam'
        ? screenshotUrl || IMAGES.screenUltraCbtExam
        : IMAGES.screenUltraCbtDashboard;

    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF2F8] border-b border-[#E6ECF4]">
        <img
          src={activeSrc}
          alt={
            cbtScreen === 'exam'
              ? 'ULTRA CBT live examination question screen'
              : 'ULTRA CBT candidate exam dashboard'
          }
          className="w-full h-full object-contain bg-white p-1.5"
        />
        <div
          className="absolute top-2.5 right-2.5 z-10 inline-flex bg-[#0A1E44]/90 backdrop-blur-sm p-0.5 rounded-[6px] shadow-md"
          onClick={(e) => e.preventDefault()}
        >
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setCbtScreen('exam');
            }}
            className={`px-2 py-1 text-[10px] font-semibold rounded-[4px] transition-colors cursor-pointer ${
              cbtScreen === 'exam'
                ? 'bg-[#D61F2C] text-white'
                : 'text-slate-200 hover:text-white'
            }`}
          >
            Exam UI
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setCbtScreen('dashboard');
            }}
            className={`px-2 py-1 text-[10px] font-semibold rounded-[4px] transition-colors cursor-pointer ${
              cbtScreen === 'dashboard'
                ? 'bg-[#D61F2C] text-white'
                : 'text-slate-200 hover:text-white'
            }`}
          >
            Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Official uploaded screenshots (PORTAL PRO, LMS E-LIBRARY, O'LEVEL VERIFICATION, or CMS uploads)
  if (screenshotUrl) {
    const isDarkScreen =
      slug === 'olevel-result-verification-system' || slug === 'election-ultra';
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden border-b border-[#E6ECF4] ${
          isDarkScreen ? 'bg-[#081A3A]' : 'bg-[#F3F6FB]'
        }`}
      >
        <img
          src={screenshotUrl}
          alt={`${name} official software interface`}
          className="w-full h-full object-contain p-1.5"
        />
      </div>
    );
  }

  // Clean structured UI wireframe previews for non-screenshot enterprise modules (ZERO stock photos)
  if (slug === 'hotel-management-system') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#071A3C] via-[#0B2554] to-[#081C40] p-4 flex items-center justify-center border-b border-[#E6ECF4]">
        <div className="w-full h-full rounded-[8px] border border-white/15 bg-[#0A1F47] overflow-hidden flex flex-col shadow-xl">
          <div className="px-3.5 py-2 bg-[#061533] border-b border-white/10 flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-wider text-white">
              HOTEL MANAGEMENT · FRONT DESK
            </span>
            <span className="text-[9px] font-mono text-emerald-300">ROOM BOARD</span>
          </div>
          <div className="flex-1 p-3 grid grid-cols-4 gap-2">
            {[
              ['101', 'Available', 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'],
              ['102', 'Occupied', 'bg-blue-500/25 border-blue-400/50 text-blue-100'],
              ['104', 'Occupied', 'bg-blue-500/25 border-blue-400/50 text-blue-100'],
              ['201', 'Cleaning', 'bg-amber-500/20 border-amber-400/40 text-amber-200'],
              ['204', 'Reserved', 'bg-rose-500/20 border-rose-400/40 text-rose-200'],
              ['208', 'Occupied', 'bg-blue-500/25 border-blue-400/50 text-blue-100'],
              ['301', 'Available', 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'],
              ['305', 'Executive', 'bg-blue-500/25 border-blue-400/50 text-blue-100'],
            ].map(([room, state, cls]) => (
              <div
                key={room}
                className={`rounded-[5px] border px-2 py-1.5 flex flex-col justify-between ${cls}`}
              >
                <span className="text-[10px] font-mono font-bold">RM {room}</span>
                <span className="text-[8.5px] opacity-90 truncate">{state}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'hospital-management-system') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1F5FB] p-4 flex items-center justify-center border-b border-[#E6ECF4]">
        <div className="w-full h-full rounded-[8px] border border-[#D4DFEE] bg-white overflow-hidden flex flex-col shadow-sm">
          <div className="px-3.5 py-2 bg-[#D61F2C] text-white flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-wider">
              HOSPITAL MANAGEMENT · CLINICAL DESK
            </span>
            <span className="text-[9px] font-mono bg-white/20 px-1.5 py-0.5 rounded-[3px]">
              EMR &amp; BILLING
            </span>
          </div>
          <div className="flex-1 p-3 grid grid-cols-12 gap-2.5 bg-[#FAFBFD]">
            <div className="col-span-4 space-y-1.5">
              {['Patient Triage', 'Outpatient Queue', 'Pharmacy Stock', 'Lab Requests'].map(
                (mod, idx) => (
                  <div
                    key={mod}
                    className={`px-2 py-1.5 rounded-[4px] text-[9.5px] font-semibold ${
                      idx === 0
                        ? 'bg-[#0A224E] text-white'
                        : 'bg-white border border-slate-200 text-slate-600'
                    }`}
                  >
                    {mod}
                  </div>
                )
              )}
            </div>
            <div className="col-span-8 bg-white border border-slate-200 rounded-[5px] p-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                <span className="text-[10px] font-bold text-[#0A1E44]">Active Patient Queue</span>
                <span className="text-[9px] font-mono text-emerald-700">Synced</span>
              </div>
              <div className="space-y-1.5 my-1">
                {[
                  ['OPD-2041 · General Medicine', 'In Consultation'],
                  ['OPD-2042 · Laboratory', 'Sample Logged'],
                  ['OPD-2043 · Pharmacy', 'Dispense Ready'],
                ].map(([row, tag]) => (
                  <div
                    key={row}
                    className="flex items-center justify-between text-[9px] bg-[#F7F9FC] px-2 py-1 rounded-[3px]"
                  >
                    <span className="font-medium text-slate-700 truncate">{row}</span>
                    <span className="font-mono text-[#0B4FD8] shrink-0 ml-2">{tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'result-verification-system') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#06183A] via-[#0B295E] to-[#081F47] p-4 flex items-center justify-center border-b border-[#E6ECF4]">
        <div className="w-full h-full rounded-[8px] border border-white/15 bg-white overflow-hidden flex flex-col shadow-xl">
          <div className="px-3.5 py-2 bg-[#0B4FD8] text-white flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-wider">
              RESULT VERIFICATION REGISTRY
            </span>
            <span className="text-[9px] font-mono bg-white/20 px-1.5 py-0.5 rounded-[3px]">
              AUTHENTICATED
            </span>
          </div>
          <div className="flex-1 p-3 bg-[#F8FAFD] flex flex-col justify-between">
            <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-[5px] px-3 py-2">
              <div>
                <p className="text-[10px] font-bold text-emerald-900">Transcript Record Verified</p>
                <p className="text-[8.5px] text-emerald-700">Institutional seal &amp; registry match confirmed</p>
              </div>
              <span className="px-2 py-0.5 text-[9px] font-bold bg-emerald-600 text-white rounded-[4px]">
                VALID
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                ['Registry Code', 'BBT-VER-884'],
                ['Class Standing', 'Verified'],
                ['Audit Trail', 'Logged'],
              ].map(([k, v]) => (
                <div key={k} className="bg-white border border-slate-200 rounded-[4px] p-2">
                  <p className="text-[8px] uppercase text-slate-400">{k}</p>
                  <p className="text-[10px] font-bold text-[#0A1E44] mt-0.5">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Payroll / Library / E-Timetable structured UI preview
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF2F8] p-4 flex items-center justify-center border-b border-[#E6ECF4]">
      <div className="w-full h-full rounded-[8px] border border-[#CFD9E8] bg-white overflow-hidden flex flex-col shadow-sm">
        <div className="px-3.5 py-2 bg-[#0B224B] text-white flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-wider uppercase truncate">{name}</span>
          <span className="text-[9px] font-mono text-[#93C5FD]">ENTERPRISE MODULE</span>
        </div>
        <div className="flex-1 p-3 bg-[#FAFBFD] flex flex-col justify-between">
          <div className="grid grid-cols-3 gap-2">
            {[
              ['Gross Payroll', 'Computed'],
              ['PAYE & Pension', 'Auto-Rule'],
              ['Bank Schedule', 'Export Ready'],
            ].map(([label, val]) => (
              <div key={label} className="bg-white border border-slate-200 rounded-[4px] p-2">
                <p className="text-[8px] uppercase text-slate-400">{label}</p>
                <p className="text-[10px] font-bold text-[#0A1E44] mt-0.5">{val}</p>
              </div>
            ))}
          </div>
          <div className="bg-white border border-slate-200 rounded-[4px] p-2 space-y-1.5">
            <div className="flex items-center justify-between text-[9px] text-slate-600">
              <span>Department Approval Workflow</span>
              <span className="font-mono font-bold text-emerald-700">100% Reconciled</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full w-4/5 bg-[#0B4FD8] rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
