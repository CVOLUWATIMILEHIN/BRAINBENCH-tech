import { useState } from 'react';
import { CheckCircle2, Search, ShieldCheck } from 'lucide-react';

/* ============================================================================
 * 6. HOTEL MANAGEMENT SYSTEM — Front-Office Room Board & Guest Folio
 * ============================================================================ */
interface RoomRecord {
  roomNo: string;
  category: string;
  rate: number;
  status: 'Available' | 'Occupied' | 'Housekeeping' | 'Reserved';
  guest?: string;
  nights?: number;
}

const INITIAL_ROOMS: RoomRecord[] = [
  { roomNo: 'RM-101', category: 'Standard Deluxe', rate: 35000, status: 'Available' },
  { roomNo: 'RM-104', category: 'Executive Suite', rate: 65000, status: 'Occupied', guest: 'Corporate Account #18', nights: 3 },
  { roomNo: 'RM-202', category: 'Standard Deluxe', rate: 35000, status: 'Housekeeping' },
  { roomNo: 'RM-208', category: 'Diplomatic Wing', rate: 95000, status: 'Reserved', guest: 'Conference Delegation', nights: 2 },
  { roomNo: 'RM-305', category: 'Executive Suite', rate: 65000, status: 'Occupied', guest: 'Walk-In Folio #409', nights: 2 },
];

export function HotelMgtDemo() {
  const [rooms, setRooms] = useState<RoomRecord[]>(INITIAL_ROOMS);
  const [selectedRoomNo, setSelectedRoomNo] = useState<string>('RM-104');

  const selected = rooms.find((r) => r.roomNo === selectedRoomNo) ?? rooms[0];
  const cycleStatus = (roomNo: string) => {
    const order: RoomRecord['status'][] = ['Available', 'Occupied', 'Housekeeping', 'Reserved'];
    setRooms((prev) =>
      prev.map((r) => {
        if (r.roomNo !== roomNo) return r;
        const next = order[(order.indexOf(r.status) + 1) % order.length];
        return {
          ...r,
          status: next,
          guest: next === 'Occupied' ? r.guest || 'Front-Desk Check-In' : next === 'Reserved' ? 'Confirmed Booking' : undefined,
          nights: next === 'Occupied' || next === 'Reserved' ? r.nights || 2 : undefined,
        };
      })
    );
  };

  const occupiedCount = rooms.filter((r) => r.status === 'Occupied').length;
  const availableCount = rooms.filter((r) => r.status === 'Available').length;
  const fmt = (n: number) => `₦${n.toLocaleString('en-NG')}`;

  return (
    <div className="bg-white text-[#09111E] border border-[#CBD5E1] overflow-hidden">
      <div className="px-5 py-3 bg-[#09111E] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="font-semibold">HOTEL MANAGEMENT SYSTEM</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-300">Front-Desk Room Rack &amp; Folio Ledger</span>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] tabular-nums">
          <span className="text-emerald-400">AVAILABLE: {availableCount}</span>
          <span className="text-[#93C5FD]">OCCUPIED: {occupiedCount}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#E2E6ED]">
        <div className="lg:col-span-7 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#F7F8FA] text-[11px] font-mono text-slate-500 border-b border-[#E2E6ED]">
              <tr>
                <th className="py-3 px-4 font-medium">ROOM</th>
                <th className="py-3 px-4 font-medium">CATEGORY</th>
                <th className="py-3 px-4 font-medium">NIGHTLY RATE</th>
                <th className="py-3 px-4 font-medium">STATUS</th>
                <th className="py-3 px-4 text-right font-medium">DESK</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6ED]">
              {rooms.map((rm) => {
                const isSelected = rm.roomNo === selected.roomNo;
                return (
                  <tr
                    key={rm.roomNo}
                    onClick={() => setSelectedRoomNo(rm.roomNo)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#EEF4FF]' : 'hover:bg-[#F7F8FA]'
                    }`}
                  >
                    <td className="py-3 px-4 font-mono font-bold text-[#09111E]">{rm.roomNo}</td>
                    <td className="py-3 px-4 text-slate-700">{rm.category}</td>
                    <td className="py-3 px-4 font-mono tabular-nums text-slate-700">{fmt(rm.rate)}</td>
                    <td className="py-3 px-4 text-xs font-semibold">
                      <span
                        className={
                          rm.status === 'Available'
                            ? 'text-emerald-700'
                            : rm.status === 'Occupied'
                            ? 'text-[#0B4FD8]'
                            : rm.status === 'Housekeeping'
                            ? 'text-amber-700'
                            : 'text-[#C81E2B]'
                        }
                      >
                        {rm.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          cycleStatus(rm.roomNo);
                        }}
                        className="px-2.5 py-1 text-[11px] font-semibold border border-[#CBD5E1] bg-white hover:bg-[#09111E] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Update State
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <aside className="lg:col-span-5 bg-[#FAF9F6] p-6 flex flex-col justify-between border-t lg:border-t-0 border-[#E2E6ED]">
          <div>
            <p className="font-mono text-[11px] text-[#C81E2B]">ACTIVE ROOM FOLIO</p>
            <h4 className="text-xl font-bold text-[#09111E] mt-1">
              {selected.roomNo} · {selected.category}
            </h4>
            <dl className="mt-5 border-t border-[#E2E6ED] divide-y divide-[#E2E6ED] text-xs">
              <div className="py-2.5 flex justify-between">
                <dt className="text-slate-500">Current State</dt>
                <dd className="font-semibold text-[#09111E]">{selected.status}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-slate-500">Assigned Folio</dt>
                <dd className="font-medium text-[#09111E]">{selected.guest || 'No active guest'}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-slate-500">Nightly Tariff</dt>
                <dd className="font-mono font-semibold text-[#09111E] tabular-nums">{fmt(selected.rate)}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-slate-500">Projected Room Charge</dt>
                <dd className="font-mono font-bold text-[#0B4FD8] tabular-nums">
                  {selected.nights ? fmt(selected.rate * selected.nights) : '₦0'}
                </dd>
              </div>
            </dl>
          </div>
          <p className="mt-5 pt-4 border-t border-[#E2E6ED] text-[11px] text-slate-500">
            Click &ldquo;Update State&rdquo; on any room row to test real-time status handoff across reception and housekeeping.
          </p>
        </aside>
      </div>
    </div>
  );
}

/* ============================================================================
 * 7. HOSPITAL MANAGEMENT SYSTEM — Departmental Intake & Clinical Queue
 * ============================================================================ */
interface PatientQueueItem {
  hospitalNo: string;
  department: 'Outpatient' | 'Laboratory' | 'Pharmacy' | 'Billing';
  visitType: string;
  stage: 'Checked In' | 'In Consultation' | 'Lab Pending' | 'Cleared';
}

const INITIAL_QUEUE: PatientQueueItem[] = [
  { hospitalNo: 'HSP-2026-0814', department: 'Outpatient', visitType: 'General Consultation', stage: 'In Consultation' },
  { hospitalNo: 'HSP-2026-0819', department: 'Laboratory', visitType: 'Diagnostic Blood Panel', stage: 'Lab Pending' },
  { hospitalNo: 'HSP-2026-0822', department: 'Pharmacy', visitType: 'Prescription Dispensing', stage: 'Checked In' },
  { hospitalNo: 'HSP-2026-0827', department: 'Billing', visitType: 'Itemised Visit Settlement', stage: 'Cleared' },
];

export function HospitalMgtDemo() {
  const [deptFilter, setDeptFilter] = useState<'All' | PatientQueueItem['department']>('All');
  const [queue, setQueue] = useState<PatientQueueItem[]>(INITIAL_QUEUE);

  const visible =
    deptFilter === 'All' ? queue : queue.filter((q) => q.department === deptFilter);

  const advanceStage = (hospitalNo: string) => {
    const stages: PatientQueueItem['stage'][] = ['Checked In', 'In Consultation', 'Lab Pending', 'Cleared'];
    setQueue((prev) =>
      prev.map((item) =>
        item.hospitalNo === hospitalNo
          ? { ...item, stage: stages[(stages.indexOf(item.stage) + 1) % stages.length] }
          : item
      )
    );
  };

  return (
    <div className="bg-white text-[#09111E] border border-[#CBD5E1] overflow-hidden">
      <div className="px-5 py-3 bg-[#071120] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="font-semibold">HOSPITAL MANAGEMENT SYSTEM</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-300">Departmental Intake &amp; Clinical Routing</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {(['All', 'Outpatient', 'Laboratory', 'Pharmacy', 'Billing'] as const).map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setDeptFilter(dept)}
              className={`px-2.5 py-1 text-[11px] font-mono transition-colors cursor-pointer ${
                deptFilter === dept
                  ? 'bg-[#0B4FD8] text-white'
                  : 'text-slate-400 hover:text-white border border-[#1E2F4C]'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#E2E6ED]">
        <div className="lg:col-span-8 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#F7F8FA] text-[11px] font-mono text-slate-500 border-b border-[#E2E6ED]">
              <tr>
                <th className="py-3 px-4 font-medium">HOSPITAL NO.</th>
                <th className="py-3 px-4 font-medium">DEPARTMENT</th>
                <th className="py-3 px-4 font-medium">WORKFLOW</th>
                <th className="py-3 px-4 font-medium">STAGE</th>
                <th className="py-3 px-4 text-right font-medium">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6ED]">
              {visible.map((item) => (
                <tr key={item.hospitalNo} className="hover:bg-[#F7F8FA]">
                  <td className="py-3.5 px-4 font-mono text-xs font-bold text-[#09111E] tabular-nums">
                    {item.hospitalNo}
                  </td>
                  <td className="py-3.5 px-4 text-slate-700">{item.department}</td>
                  <td className="py-3.5 px-4 text-slate-700">{item.visitType}</td>
                  <td className="py-3.5 px-4 text-xs font-semibold">
                    <span
                      className={
                        item.stage === 'Cleared'
                          ? 'text-emerald-700'
                          : item.stage === 'Lab Pending'
                          ? 'text-[#C81E2B]'
                          : 'text-[#0B4FD8]'
                      }
                    >
                      {item.stage}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => advanceStage(item.hospitalNo)}
                      className="px-3 py-1 text-[11px] font-semibold border border-[#CBD5E1] hover:bg-[#09111E] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Advance Stage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="lg:col-span-4 bg-[#F7F8FA] p-6 border-t lg:border-t-0 border-[#E2E6ED] space-y-4">
          <p className="font-mono text-[11px] text-[#0B4FD8]">ROLE-SEGREGATED ACCESS</p>
          <p className="text-xs text-[#435066] leading-relaxed">
            Every departmental desk sees strictly its authorised scope—separating front-desk intake and billing from confidential physician clinical notes.
          </p>
          <dl className="border-t border-[#E2E6ED] pt-4 space-y-2.5 text-xs">
            <div className="flex justify-between">
              <dt className="text-slate-500">Active Records</dt>
              <dd className="font-mono font-bold text-[#09111E] tabular-nums">{queue.length}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Cleared Visits</dt>
              <dd className="font-mono font-bold text-emerald-700 tabular-nums">
                {queue.filter((q) => q.stage === 'Cleared').length}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Data Custody</dt>
              <dd className="font-semibold text-[#09111E]">On-Premise LAN Ready</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}

/* ============================================================================
 * 8. RESULT VERIFICATION SYSTEM — Institutional Credential Lookup
 * ============================================================================ */
const SAMPLE_CREDENTIALS = [
  {
    ref: 'REG-2025-8841',
    matric: 'CSC/2021/0142',
    programme: 'B.Sc. Computer Science',
    session: '2024/2025',
    standing: 'Second Class Honours (Upper Division)',
    status: 'Authentic Record Confirmed',
  },
  {
    ref: 'REG-2024-3190',
    matric: 'ACC/2020/0089',
    programme: 'B.Sc. Accounting',
    session: '2023/2024',
    standing: 'First Class Honours',
    status: 'Authentic Record Confirmed',
  },
];

export function ResultVerificationDemo() {
  const [code, setCode] = useState('REG-2025-8841');
  const match = SAMPLE_CREDENTIALS.find(
    (c) =>
      c.ref.toLowerCase() === code.trim().toLowerCase() ||
      c.matric.toLowerCase() === code.trim().toLowerCase()
  );

  return (
    <div className="bg-[#080F1C] text-white border border-[#1E2F4C] overflow-hidden">
      <div className="px-5 py-3 bg-[#0D182C] border-b border-[#1E2F4C] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="font-semibold text-white">RESULT VERIFICATION SYSTEM</span>
          <span className="text-slate-600">/</span>
          <span className="text-[#93C5FD]">Registry Credential Authentication</span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">READ-ONLY VERIFICATION PORTAL</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#1E2F4C]">
        <div className="lg:col-span-5 p-6 sm:p-8 space-y-5">
          <div>
            <p className="font-mono text-[11px] text-[#93C5FD] mb-2">ENTER REFERENCE OR MATRIC NO.</p>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. REG-2025-8841"
                className="w-full pl-10 pr-4 py-2.5 bg-[#0D182C] border border-[#243B5C] font-mono text-sm text-white"
              />
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] text-slate-400 mb-2">SAMPLE TEST REFERENCES</p>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_CREDENTIALS.map((c) => (
                <button
                  key={c.ref}
                  type="button"
                  onClick={() => setCode(c.ref)}
                  className="px-3 py-1.5 font-mono text-xs border border-[#243B5C] bg-[#0D182C] hover:border-[#0B4FD8] text-slate-200 cursor-pointer"
                >
                  {c.ref}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCode('REG-INVALID-000')}
                className="px-3 py-1.5 font-mono text-xs border border-[#3B1E28] bg-[#1D0F16] hover:border-[#C81E2B] text-[#FCA5A5] cursor-pointer"
              >
                Test Invalid Ref
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 bg-[#0A1426]">
          {match ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>{match.status.toUpperCase()}</span>
              </div>
              <dl className="border-t border-[#1E2F4C] divide-y divide-[#1E2F4C] text-xs sm:text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400">Verification Ref</dt>
                  <dd className="font-mono text-white tabular-nums">{match.ref}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400">Matriculation No.</dt>
                  <dd className="font-mono text-white tabular-nums">{match.matric}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400">Programme</dt>
                  <dd className="text-white font-semibold">{match.programme}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400">Award Standing</dt>
                  <dd className="text-[#93C5FD] font-semibold">{match.standing}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-400">Graduation Session</dt>
                  <dd className="font-mono text-slate-200 tabular-nums">{match.session}</dd>
                </div>
              </dl>
            </div>
          ) : (
            <div className="border border-[#47202B] bg-[#1A0D14] p-5">
              <p className="font-mono text-xs text-[#FCA5A5] font-semibold">
                NO MATCHING REGISTRY RECORD FOUND
              </p>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                This query has been logged for audit review. Try one of the sample references on the left to inspect a confirmed institutional verification response.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 9. O'LEVEL RESULT VERIFICATION SYSTEM — Admissions Eligibility Screening
 * ============================================================================ */
const SAMPLE_APPLICANTS = [
  {
    id: 'APP-2026-114',
    programme: 'B.Sc. Computer Science',
    sitting: 'Single Sitting (WAEC)',
    subjects: [
      { subject: 'English Language', declared: 'B3', verified: 'B3', ok: true },
      { subject: 'Mathematics', declared: 'A1', verified: 'A1', ok: true },
      { subject: 'Physics', declared: 'B2', verified: 'B2', ok: true },
      { subject: 'Chemistry', declared: 'C4', verified: 'C4', ok: true },
      { subject: 'Data Processing', declared: 'B3', verified: 'B3', ok: true },
    ],
  },
  {
    id: 'APP-2026-209',
    programme: 'B.Sc. Accounting',
    sitting: 'Combined Sitting (WAEC + NECO)',
    subjects: [
      { subject: 'English Language', declared: 'C4', verified: 'C4', ok: true },
      { subject: 'Mathematics', declared: 'B3', verified: 'D7', ok: false },
      { subject: 'Economics', declared: 'B2', verified: 'B2', ok: true },
      { subject: 'Financial Accounting', declared: 'C5', verified: 'C5', ok: true },
      { subject: 'Commerce', declared: 'C4', verified: 'C4', ok: true },
    ],
  },
];

export function OLevelVerificationDemo() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const applicant = SAMPLE_APPLICANTS[selectedIdx];
  const hasFlag = applicant.subjects.some((s) => !s.ok);

  return (
    <div className="bg-white text-[#09111E] border border-[#CBD5E1] overflow-hidden">
      <div className="px-5 py-3 bg-[#09111E] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="font-semibold">O&apos;LEVEL RESULT VERIFICATION</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-300">Admissions Eligibility Screening Desk</span>
        </div>
        <div className="flex gap-1.5">
          {SAMPLE_APPLICANTS.map((app, idx) => (
            <button
              key={app.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`px-3 py-1 text-[11px] font-mono cursor-pointer transition-colors ${
                idx === selectedIdx
                  ? 'bg-[#0B4FD8] text-white'
                  : 'border border-[#1E2F4C] text-slate-400 hover:text-white'
              }`}
            >
              {app.id}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#E2E6ED]">
        <div className="lg:col-span-8 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E2E6ED]">
            <div>
              <p className="font-mono text-[11px] text-[#0B4FD8]">{applicant.sitting}</p>
              <h4 className="text-base font-bold text-[#09111E] mt-0.5">
                Applicant {applicant.id} · {applicant.programme}
              </h4>
            </div>
            <span
              className={`font-mono text-xs font-bold ${
                hasFlag ? 'text-[#C81E2B]' : 'text-emerald-700'
              }`}
            >
              {hasFlag ? 'DISCREPANCY FLAGGED' : 'ELIGIBLE FOR CLEARANCE'}
            </span>
          </div>

          <div className="overflow-x-auto mt-3">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="text-[11px] font-mono text-slate-500 border-b border-[#E2E6ED]">
                <tr>
                  <th className="py-2.5 pr-4 font-medium">SUBJECT</th>
                  <th className="py-2.5 px-3 font-medium">DECLARED</th>
                  <th className="py-2.5 px-3 font-medium">VERIFIED</th>
                  <th className="py-2.5 pl-3 text-right font-medium">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6ED]">
                {applicant.subjects.map((row) => (
                  <tr key={row.subject} className={!row.ok ? 'bg-[#FEF2F2]' : ''}>
                    <td className="py-3 pr-4 font-medium text-[#09111E]">{row.subject}</td>
                    <td className="py-3 px-3 font-mono">{row.declared}</td>
                    <td className="py-3 px-3 font-mono font-bold">{row.verified}</td>
                    <td
                      className={`py-3 pl-3 text-right text-xs font-semibold ${
                        row.ok ? 'text-emerald-700' : 'text-[#C81E2B]'
                      }`}
                    >
                      {row.ok ? 'Matched' : 'Mismatch · Hold'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="lg:col-span-4 bg-[#FAF9F6] p-6 border-t lg:border-t-0 border-[#E2E6ED] flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] text-[#C81E2B]">ADMISSIONS RULE ENGINE</p>
            <div className="mt-4 flex items-center gap-2 text-sm font-bold text-[#09111E]">
              <CheckCircle2
                className={`w-4 h-4 ${hasFlag ? 'text-[#C81E2B]' : 'text-emerald-700'}`}
              />
              <span>{hasFlag ? 'Manual Officer Review Required' : '5 Core Credits Confirmed'}</span>
            </div>
            <p className="mt-3 text-xs text-[#435066] leading-relaxed">
              Automatically cross-checks applicant-submitted WAEC, NECO, or NABTEB grades against departmental prerequisites before matriculation numbers are issued.
            </p>
          </div>
          <p className="mt-5 pt-4 border-t border-[#E2E6ED] text-[11px] text-slate-500">
            Switch between Applicant IDs above to inspect cleared vs. flagged screening states.
          </p>
        </aside>
      </div>
    </div>
  );
}

/* ============================================================================
 * 10. E-TIMETABLE & SCHEDULING SYSTEM — Conflict-Checked Venue Grid
 * ============================================================================ */
const TIMETABLE_DATA: Record<
  'SS2 Science' | 'CSC 200L',
  { day: string; slot1: string; slot2: string; slot3: string }[]
> = {
  'SS2 Science': [
    { day: 'Monday', slot1: 'Mathematics · Hall B1', slot2: 'Physics Lab · Lab 02', slot3: 'English · Hall B1' },
    { day: 'Tuesday', slot1: 'Computer Studies · ICT Hall', slot2: 'Chemistry · Lab 01', slot3: 'Further Maths · Hall B1' },
    { day: 'Wednesday', slot1: 'English · Hall B1', slot2: 'Biology · Lab 03', slot3: 'Civic Ed · Hall B1' },
  ],
  'CSC 200L': [
    { day: 'Monday', slot1: 'CSC 201 Algorithms · LT 04', slot2: 'MTH 203 Linear Alg · LT 02', slot3: 'Lab Practical · ICT Wing' },
    { day: 'Tuesday', slot1: 'CSC 204 Databases · LT 04', slot2: 'STA 201 Probability · LT 01', slot3: 'GNS 202 · Auditorium' },
    { day: 'Wednesday', slot1: 'CSC 206 Systems · ICT Wing', slot2: 'MTH 203 Tutorial · Rm 14', slot3: 'Department Seminar · LT 04' },
  ],
};

export function ETimetableDemo() {
  const [cohort, setCohort] = useState<'SS2 Science' | 'CSC 200L'>('SS2 Science');

  return (
    <div className="bg-white text-[#09111E] border border-[#CBD5E1] overflow-hidden">
      <div className="px-5 py-3 bg-[#071120] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="font-semibold">E-TIMETABLE SYSTEM</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-300">Clash-Checked Academic Schedule</span>
        </div>
        <div className="flex gap-1.5">
          {(['SS2 Science', 'CSC 200L'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setCohort(key)}
              className={`px-3 py-1 text-[11px] font-mono cursor-pointer transition-colors ${
                cohort === key
                  ? 'bg-[#0B4FD8] text-white'
                  : 'border border-[#1E2F4C] text-slate-400 hover:text-white'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#F7F8FA] text-[11px] font-mono text-slate-500 border-b border-[#E2E6ED]">
            <tr>
              <th className="py-3 px-5 font-medium">DAY</th>
              <th className="py-3 px-4 font-medium">08:00 – 10:00</th>
              <th className="py-3 px-4 font-medium">10:30 – 12:30</th>
              <th className="py-3 px-4 font-medium">13:30 – 15:30</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E6ED]">
            {TIMETABLE_DATA[cohort].map((row) => (
              <tr key={row.day} className="hover:bg-[#F7F8FA]">
                <td className="py-3.5 px-5 font-mono font-bold text-[#09111E]">{row.day}</td>
                <td className="py-3.5 px-4 text-slate-700">{row.slot1}</td>
                <td className="py-3.5 px-4 text-slate-700">{row.slot2}</td>
                <td className="py-3.5 px-4 text-slate-700">{row.slot3}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-5 py-3 bg-[#FAF9F6] border-t border-[#E2E6ED] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-600">
        <span>CLASH VALIDATION: 0 VENUE CONFLICTS · 0 LECTURER OVERLAPS</span>
        <span className="text-[#0B4FD8]">EXPORTABLE TO PORTAL PRO &amp; PRINT</span>
      </div>
    </div>
  );
}

/* ============================================================================
 * 11. ELECTION ULTRA — Verified Ballot, Turnout Tracker & Audit Trail
 * ============================================================================ */
interface ElectionCandidate {
  id: string;
  initials: string;
  name: string;
  votes: number;
}

const INITIAL_ELECTION_CANDIDATES: ElectionCandidate[] = [
  { id: 'ao', initials: 'AO', name: 'Amaka Obi', votes: 693 },
  { id: 'tb', initials: 'TB', name: 'Tunde Bello', votes: 398 },
  { id: 'ce', initials: 'CE', name: 'Chidi Eze', votes: 193 },
];

export function ElectionUltraDemo() {
  const [candidates, setCandidates] = useState<ElectionCandidate[]>(INITIAL_ELECTION_CANDIDATES);
  const [voterId, setVoterId] = useState('SUG-2026-0842');
  const [selectedCandidateId, setSelectedCandidateId] = useState<string>('ao');
  const [hasVoted, setHasVoted] = useState(false);

  const totalVotes = candidates.reduce((acc, c) => acc + c.votes, 0);
  const eligibleVoters = 1950;
  const turnoutPct = Math.round((totalVotes / eligibleVoters) * 100);

  const castDemoBallot = () => {
    if (hasVoted || !voterId.trim()) return;
    setCandidates((prev) =>
      prev.map((c) => (c.id === selectedCandidateId ? { ...c, votes: c.votes + 1 } : c))
    );
    setHasVoted(true);
  };

  const resetElectionDemo = () => {
    setCandidates(INITIAL_ELECTION_CANDIDATES);
    setHasVoted(false);
  };

  return (
    <div className="bg-[#071535] text-white border border-[#1E3566] overflow-hidden">
      <div className="px-5 py-3 bg-[#051029] border-b border-[#1E3566] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="font-semibold text-white">ELECTION ULTRA</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-300">Students&apos; Union 2026 · President</span>
        </div>
        <span className="text-[11px] font-mono text-emerald-400">
          VOTING LIVE · ONE BALLOT PER VERIFIED VOTER
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#1E3566]">
        {/* Left: Voter Accreditation & Ballot Submission */}
        <div className="lg:col-span-6 p-5 sm:p-6 space-y-5">
          <div>
            <p className="font-mono text-[11px] text-[#93C5FD]">STEP 01 · ACCREDITED VOTER ID</p>
            <input
              type="text"
              value={voterId}
              disabled={hasVoted}
              onChange={(e) => setVoterId(e.target.value)}
              placeholder="Enter member or matric number"
              className="mt-2 w-full px-3.5 py-2.5 text-xs font-mono bg-[#0B1E4A] border border-[#284580] text-white rounded-[4px] disabled:opacity-60"
            />
          </div>

          <div>
            <p className="font-mono text-[11px] text-[#93C5FD] mb-2">
              STEP 02 · SELECT CANDIDATE (PRESIDENT)
            </p>
            <div className="space-y-2.5">
              {candidates.map((cand) => {
                const chosen = cand.id === selectedCandidateId;
                return (
                  <button
                    key={cand.id}
                    type="button"
                    disabled={hasVoted}
                    onClick={() => setSelectedCandidateId(cand.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-[6px] border text-left transition-colors cursor-pointer disabled:cursor-default ${
                      chosen
                        ? 'bg-[#1D4ED8]/30 border-[#60A5FA] text-white'
                        : 'bg-[#0B1E4A]/70 border-[#1E3566] text-slate-300 hover:border-[#3B82F6]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-[#1D4ED8] text-white text-xs font-bold flex items-center justify-center">
                        {cand.initials}
                      </span>
                      <span className="text-sm font-semibold">{cand.name}</span>
                    </div>
                    <span className="text-xs font-mono text-[#93C5FD]">
                      {chosen ? 'Selected' : 'Select'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {!hasVoted ? (
              <button
                type="button"
                onClick={castDemoBallot}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold bg-white text-[#071535] hover:bg-[#E2ECFA] rounded-[5px] cursor-pointer transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-[#1D4ED8]" />
                Submit Verified Ballot
              </button>
            ) : (
              <>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  Ballot recorded in audit trail · Duplicate vote blocked
                </span>
                <button
                  type="button"
                  onClick={resetElectionDemo}
                  className="text-xs font-mono text-[#93C5FD] underline cursor-pointer"
                >
                  Reset demo ballot
                </button>
              </>
            )}
          </div>
        </div>

        {/* Right: Live Results & Audit Turnout Sheet */}
        <div className="lg:col-span-6 p-5 sm:p-6 bg-white text-[#09111E] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">Students&apos; Union 2026</p>
                <h4 className="text-lg font-extrabold text-[#09111E]">Live Electoral Tally</h4>
              </div>
              <span className="text-xs font-mono font-semibold text-emerald-700">
                Voting Live
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {candidates.map((cand) => {
                const pct = Math.round((cand.votes / totalVotes) * 100);
                return (
                  <div key={cand.id}>
                    <div className="flex items-center justify-between text-sm font-semibold text-[#09111E]">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-full bg-blue-50 text-[#1D4ED8] text-xs font-bold flex items-center justify-center">
                          {cand.initials}
                        </span>
                        <span>{cand.name}</span>
                      </div>
                      <span className="font-mono tabular-nums text-[#09111E]">
                        {pct}% ({cand.votes.toLocaleString()})
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#1D4ED8] rounded-full transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-mono text-slate-600 tabular-nums">
            <span>
              <strong className="text-[#09111E]">{totalVotes.toLocaleString()}</strong> of{' '}
              {eligibleVoters.toLocaleString()} voted
            </span>
            <span>{turnoutPct}% turnout · Audit trail logged</span>
          </div>
        </div>
      </div>
    </div>
  );
}

