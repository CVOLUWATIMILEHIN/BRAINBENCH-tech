import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, RotateCcw, Search } from 'lucide-react';
import { ProductDemoKey } from '../types/content';
import {
  ETimetableDemo,
  ElectionUltraDemo,
  HospitalMgtDemo,
  HotelMgtDemo,
  OLevelVerificationDemo,
  ResultVerificationDemo,
} from './ExtendedProductDemos';

interface ProductInteractiveDemoProps {
  productSlug: ProductDemoKey | string;
  screenshotUrl?: string;
  productName?: string;
}

/* ============================================================================
 * 1. ULTRA CBT — Multi-Pane Enterprise Examination Engine
 * ============================================================================ */
const CBT_QUESTIONS = [
  {
    id: 1,
    subject: 'Computer Studies',
    prompt:
      'Which local network architecture connects every candidate workstation directly to a central managed switch inside an examination hall?',
    options: [
      'Unsegmented daisy-chain bus topology',
      'Structured star topology with Cat6 patch panel',
      'Open public wireless bridge',
      'Peer-to-peer ad-hoc workstation relay',
    ],
    correctIndex: 1,
  },
  {
    id: 2,
    subject: 'Computer Studies',
    prompt:
      'What is the primary operational benefit of deploying ULTRA CBT on a local campus server (LAN mode)?',
    options: [
      'Eliminates the need for electricity in the hall',
      'Guarantees sub-second response times independent of external internet outages',
      'Prevents automated scoring after submission',
      'Disables question randomisation for seated candidates',
    ],
    correctIndex: 1,
  },
  {
    id: 3,
    subject: 'Mathematics',
    prompt:
      'An ICT examination hall runs 60 workstations rated at 65 W each plus one 180 W local server. What is the combined active IT load?',
    options: ['3,620 W', '3,900 W', '4,080 W', '4,320 W'],
    correctIndex: 2,
  },
];

function UltraCbtDemo() {
  const [pane, setPane] = useState<'candidate' | 'proctor'>('candidate');
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const currentQ = CBT_QUESTIONS[qIndex];
  const answeredCount = Object.keys(answers).length;
  const score = CBT_QUESTIONS.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const resetDemo = () => {
    setAnswers({});
    setQIndex(0);
    setSubmitted(false);
  };

  return (
    <div className="bg-[#080F1C] text-white border border-[#1E2F4C] overflow-hidden">
      {/* Top Application Breadcrumb Chrome */}
      <div className="px-5 py-3 bg-[#0D182C] border-b border-[#1E2F4C] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="font-semibold text-white">ULTRA CBT</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-400">ICT Hall A · Sitting 04</span>
          <span className="text-slate-600 hidden sm:inline">/</span>
          <span className="text-[#93C5FD] hidden sm:inline">Local LAN Server</span>
        </div>
        <div className="flex items-center border border-[#1E2F4C] bg-[#080F1C]">
          <button
            type="button"
            onClick={() => setPane('candidate')}
            className={`px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              pane === 'candidate'
                ? 'bg-[#0B4FD8] text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Candidate Terminal
          </button>
          <button
            type="button"
            onClick={() => setPane('proctor')}
            className={`px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              pane === 'proctor'
                ? 'bg-[#0B4FD8] text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Invigilator Console
          </button>
        </div>
      </div>

      {/* Multi-Pane Enterprise Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#1E2F4C]">
        {/* Left Navigation Rail */}
        <aside className="lg:col-span-3 bg-[#0A1426] p-5 border-b lg:border-b-0 border-[#1E2F4C] flex flex-col justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] text-slate-500 tracking-wider mb-3">
              SESSION METADATA
            </p>
            <dl className="space-y-3 text-xs">
              <div className="flex justify-between gap-2 pb-2 border-b border-[#1A2942]">
                <dt className="text-slate-400">Candidate ID</dt>
                <dd className="font-mono text-white tabular-nums">CBT-2026-041</dd>
              </div>
              <div className="flex justify-between gap-2 pb-2 border-b border-[#1A2942]">
                <dt className="text-slate-400">Paper</dt>
                <dd className="text-white">Term 2 Mock</dd>
              </div>
              <div className="flex justify-between gap-2 pb-2 border-b border-[#1A2942]">
                <dt className="text-slate-400">Time Remaining</dt>
                <dd className="font-mono text-[#93C5FD] tabular-nums">44:18</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-400">Progress</dt>
                <dd className="font-mono text-white tabular-nums">
                  {answeredCount} / {CBT_QUESTIONS.length}
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <p className="font-mono text-[10px] text-slate-500 tracking-wider mb-2.5">
              QUESTION MATRIX
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {CBT_QUESTIONS.map((q, idx) => {
                const answered = answers[q.id] !== undefined;
                const active = pane === 'candidate' && !submitted && qIndex === idx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setPane('candidate');
                      setSubmitted(false);
                      setQIndex(idx);
                    }}
                    className={`py-2 font-mono text-xs font-semibold border transition-colors cursor-pointer tabular-nums ${
                      active
                        ? 'bg-[#0B4FD8] border-[#60A5FA] text-white'
                        : answered
                        ? 'bg-[#122442] border-[#2C4B7C] text-[#93C5FD]'
                        : 'bg-[#080F1C] border-[#1E2F4C] text-slate-400 hover:text-white'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Active Viewport */}
        <div className="lg:col-span-9 p-6 sm:p-8">
          {pane === 'candidate' ? (
            submitted ? (
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-xs font-mono text-[#93C5FD]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>AUTOMATED SCRIPT GRADING COMPLETE</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#1E2F4C] divide-y sm:divide-y-0 sm:divide-x divide-[#1E2F4C]">
                  <div className="p-5 bg-[#0D182C]">
                    <p className="text-xs text-slate-400">Verified Score</p>
                    <p className="text-3xl font-bold font-mono text-white mt-1 tabular-nums">
                      {score} / {CBT_QUESTIONS.length}
                    </p>
                  </div>
                  <div className="p-5 bg-[#0D182C]">
                    <p className="text-xs text-slate-400">Percentage</p>
                    <p className="text-3xl font-bold font-mono text-[#93C5FD] mt-1 tabular-nums">
                      {Math.round((score / CBT_QUESTIONS.length) * 100)}%
                    </p>
                  </div>
                  <div className="p-5 bg-[#0D182C]">
                    <p className="text-xs text-slate-400">Broadsheet Sync</p>
                    <p className="text-base font-semibold text-white mt-2">Export Ready</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                  Candidate answers are checkpointed on every click and compiled into an institution-ready score broadsheet the moment a sitting closes.
                </p>
                <button
                  type="button"
                  onClick={resetDemo}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset Sample Exam
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-4 border-b border-[#1E2F4C]">
                  <span>
                    ITEM 0{qIndex + 1} OF 0{CBT_QUESTIONS.length} · {currentQ.subject}
                  </span>
                  <span>SINGLE CHOICE</span>
                </div>

                <h4 className="mt-6 text-lg sm:text-xl font-semibold text-white leading-snug">
                  {currentQ.prompt}
                </h4>

                <div className="mt-6 border border-[#1E2F4C] divide-y divide-[#1E2F4C]">
                  {currentQ.options.map((opt, idx) => {
                    const selected = answers[currentQ.id] === idx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))
                        }
                        className={`w-full text-left px-5 py-4 text-sm transition-colors cursor-pointer flex items-start gap-4 ${
                          selected
                            ? 'bg-[#0B4FD8]/25 text-white'
                            : 'bg-[#0B1527] text-slate-300 hover:bg-[#10203A] hover:text-white'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs font-bold pt-0.5 ${
                            selected ? 'text-[#93C5FD]' : 'text-slate-500'
                          }`}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    disabled={qIndex === 0}
                    onClick={() => setQIndex((i) => Math.max(0, i - 1))}
                    className="px-4 py-2 text-xs font-semibold border border-[#1E2F4C] text-slate-300 hover:text-white hover:bg-[#11203B] disabled:opacity-35 cursor-pointer"
                  >
                    Previous Item
                  </button>

                  {qIndex < CBT_QUESTIONS.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setQIndex((i) => i + 1)}
                      className="px-5 py-2.5 text-xs font-semibold bg-[#0B4FD8] hover:bg-[#0738A1] text-white cursor-pointer"
                    >
                      Save &amp; Continue
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSubmitted(true)}
                      className="px-5 py-2.5 text-xs font-semibold bg-[#C81E2B] hover:bg-[#9F1420] text-white cursor-pointer"
                    >
                      Submit Examination
                    </button>
                  )}
                </div>
              </div>
            )
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#1E2F4C] divide-y sm:divide-y-0 sm:divide-x divide-[#1E2F4C]">
                <div className="p-4 bg-[#0D182C]">
                  <p className="text-[11px] font-mono text-slate-400">HALL CAPACITY</p>
                  <p className="text-xl font-bold font-mono text-white mt-1 tabular-nums">60 Seats</p>
                </div>
                <div className="p-4 bg-[#0D182C]">
                  <p className="text-[11px] font-mono text-slate-400">ACTIVE</p>
                  <p className="text-xl font-bold font-mono text-[#93C5FD] mt-1 tabular-nums">42</p>
                </div>
                <div className="p-4 bg-[#0D182C]">
                  <p className="text-[11px] font-mono text-slate-400">SUBMITTED</p>
                  <p className="text-xl font-bold font-mono text-emerald-400 mt-1 tabular-nums">18</p>
                </div>
                <div className="p-4 bg-[#0D182C]">
                  <p className="text-[11px] font-mono text-slate-400">LAN SYNC</p>
                  <p className="text-xl font-bold font-mono text-white mt-1">Nominal</p>
                </div>
              </div>

              <div className="overflow-x-auto border border-[#1E2F4C]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0D182C] text-slate-400 border-b border-[#1E2F4C] font-mono">
                    <tr>
                      <th className="py-3 px-4 font-medium">CANDIDATE</th>
                      <th className="py-3 px-4 font-medium">ARM</th>
                      <th className="py-3 px-4 font-medium">COMPLETION</th>
                      <th className="py-3 px-4 font-medium text-right">TIME LEFT</th>
                      <th className="py-3 px-4 font-medium text-right">STATE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E2F4C] font-mono tabular-nums">
                    {[
                      { id: 'CBT-2026-014', arm: 'SS3 Science', pct: 84, done: '42/50', time: '11:20', state: 'Active' },
                      { id: 'CBT-2026-019', arm: 'SS3 Science', pct: 100, done: '50/50', time: '00:00', state: 'Graded' },
                      { id: 'CBT-2026-027', arm: 'SS3 Commercial', pct: 70, done: '35/50', time: '14:05', state: 'Active' },
                      { id: 'CBT-2026-033', arm: 'SS3 Arts', pct: 92, done: '46/50', time: '06:40', state: 'Active' },
                    ].map((row) => (
                      <tr key={row.id} className="hover:bg-[#0D182C]">
                        <td className="py-3 px-4 text-white">{row.id}</td>
                        <td className="py-3 px-4 font-sans text-slate-300">{row.arm}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-24 h-1.5 bg-[#1C2E4A] overflow-hidden">
                              <div
                                className={`h-full ${row.pct === 100 ? 'bg-emerald-400' : 'bg-[#0B4FD8]'}`}
                                style={{ width: `${row.pct}%` }}
                              />
                            </div>
                            <span className="text-slate-300">{row.done}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right text-slate-300">{row.time}</td>
                        <td
                          className={`py-3 px-4 text-right font-sans font-medium ${
                            row.state === 'Graded' ? 'text-emerald-400' : 'text-[#93C5FD]'
                          }`}
                        >
                          {row.state}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. PORTAL PRO — Institutional Academic Ledger & Live Report Card
 * ============================================================================ */
interface SubjectScore {
  subject: string;
  ca: number;
  exam: number;
}

const INITIAL_SCORES: SubjectScore[] = [
  { subject: 'Mathematics', ca: 35, exam: 51 },
  { subject: 'English Language', ca: 32, exam: 49 },
  { subject: 'Physics', ca: 30, exam: 47 },
  { subject: 'Computer Studies', ca: 38, exam: 54 },
  { subject: 'Economics', ca: 33, exam: 45 },
];

function computeGrade(total: number) {
  if (total >= 75) return 'A1';
  if (total >= 70) return 'B2';
  if (total >= 65) return 'B3';
  if (total >= 60) return 'C4';
  if (total >= 50) return 'C6';
  return 'F9';
}

function PortalProDemo() {
  const [scores, setScores] = useState<SubjectScore[]>(INITIAL_SCORES);

  const updateScore = (index: number, field: 'ca' | 'exam', value: number) => {
    const max = field === 'ca' ? 40 : 60;
    const clamped = Math.max(0, Math.min(max, Number.isNaN(value) ? 0 : value));
    setScores((prev) =>
      prev.map((row, idx) => (idx === index ? { ...row, [field]: clamped } : row))
    );
  };

  const totalMarks = scores.reduce((sum, r) => sum + r.ca + r.exam, 0);
  const average = totalMarks / scores.length;

  return (
    <div className="bg-white text-[#09111E] border border-[#CBD5E1] overflow-hidden">
      {/* Top Enterprise Header Bar */}
      <div className="px-5 py-3 bg-[#071120] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="font-semibold text-white">PORTAL PRO</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-300">Academic Records · Term 2 Broadsheet</span>
        </div>
        <button
          type="button"
          onClick={() => setScores(INITIAL_SCORES)}
          className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-slate-300 border border-[#1E2F4C] hover:text-white cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" /> Reset Scores
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#E2E6ED]">
        {/* Interactive Score Entry Ledger */}
        <div className="lg:col-span-8 p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E2E6ED]">
            <div>
              <p className="font-mono text-[11px] text-[#0B4FD8]">TEACHER SCORE ENTRY LEDGER</p>
              <h4 className="text-base font-bold text-[#09111E] mt-0.5">
                Student SCH-2026-108 · Class SS2 Science
              </h4>
            </div>
            <p className="text-xs text-slate-500">Edit CA (0–40) or Exam (0–60) values live</p>
          </div>

          <div className="overflow-x-auto mt-4">
            <table className="w-full text-left text-sm">
              <thead className="text-[11px] font-mono text-slate-500 border-b border-[#E2E6ED]">
                <tr>
                  <th className="py-2.5 pr-4 font-medium">SUBJECT</th>
                  <th className="py-2.5 px-3 font-medium">CA / 40</th>
                  <th className="py-2.5 px-3 font-medium">EXAM / 60</th>
                  <th className="py-2.5 px-3 font-medium text-right">TOTAL</th>
                  <th className="py-2.5 pl-3 font-medium text-right">GRADE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6ED]">
                {scores.map((row, idx) => {
                  const total = row.ca + row.exam;
                  return (
                    <tr key={row.subject} className="hover:bg-[#F7F8FA]">
                      <td className="py-3 pr-4 font-medium text-[#09111E]">{row.subject}</td>
                      <td className="py-2.5 px-3">
                        <input
                          type="number"
                          min={0}
                          max={40}
                          aria-label={`${row.subject} CA`}
                          value={row.ca}
                          onChange={(e) =>
                            updateScore(idx, 'ca', parseInt(e.target.value, 10))
                          }
                          className="w-16 px-2 py-1 border border-[#CBD5E1] bg-white font-mono text-xs tabular-nums"
                        />
                      </td>
                      <td className="py-2.5 px-3">
                        <input
                          type="number"
                          min={0}
                          max={60}
                          aria-label={`${row.subject} Exam`}
                          value={row.exam}
                          onChange={(e) =>
                            updateScore(idx, 'exam', parseInt(e.target.value, 10))
                          }
                          className="w-16 px-2 py-1 border border-[#CBD5E1] bg-white font-mono text-xs tabular-nums"
                        />
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-semibold tabular-nums">
                        {total}
                      </td>
                      <td className="py-3 pl-3 text-right font-mono font-bold text-[#0B4FD8]">
                        {computeGrade(total)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Report Card Summary Sheet */}
        <aside className="lg:col-span-4 bg-[#FAF9F6] p-6 sm:p-8 border-t lg:border-t-0 border-[#E2E6ED] flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] text-[#C81E2B]">COMPILED REPORT SUMMARY</p>
            <div className="mt-4 pb-5 border-b border-[#E2E6ED]">
              <p className="text-xs text-slate-500">Term Aggregate Average</p>
              <p className="text-4xl font-bold font-mono text-[#09111E] mt-1 tabular-nums">
                {average.toFixed(1)}%
              </p>
              <div className="mt-3 w-full h-1.5 bg-[#E2E6ED]">
                <div
                  className="h-full bg-[#0B4FD8] transition-all duration-150"
                  style={{ width: `${Math.min(100, average)}%` }}
                />
              </div>
            </div>

            <dl className="mt-5 space-y-3 text-xs">
              <div className="flex justify-between">
                <dt className="text-slate-500">Cumulative Marks</dt>
                <dd className="font-mono font-semibold text-[#09111E] tabular-nums">
                  {totalMarks} / {scores.length * 100}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Overall Standing</dt>
                <dd className="font-semibold text-[#0B4FD8]">
                  {average >= 70 ? 'Distinction' : average >= 55 ? 'Credit' : 'Review Required'}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Parent Portal Visibility</dt>
                <dd className="font-medium text-[#09111E]">Ready to Publish</dd>
              </div>
            </dl>
          </div>

          <p className="mt-6 pt-4 border-t border-[#E2E6ED] text-[11px] text-slate-500 leading-relaxed">
            In production, PORTAL PRO pairs academic grading with bursary fee tracking, attendance logs, and custom branded report cards.
          </p>
        </aside>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. LMS E-LIBRARY — Editorial Scholar Repository & Course Reader
 * ============================================================================ */
const SAMPLE_RESOURCES = [
  {
    id: 'res-1',
    code: 'CSC-204',
    title: 'Relational Database Systems & Institutional Data Integrity',
    department: 'Computer Science',
    format: 'Digital Textbook · 142 pp.',
    excerpt:
      'Normalisation rules, foreign-key constraints, transaction isolation, and structured backup design for academic and enterprise applications.',
    chapters: ['01. Schema Design', '02. Normalisation Forms', '03. Indexing & Queries', '04. Backup Policies'],
  },
  {
    id: 'res-2',
    code: 'NET-112',
    title: 'Campus Local Area Networking & Managed Switching Lab Manual',
    department: 'Engineering',
    format: 'Practical Module · 6 Labs',
    excerpt:
      'Hands-on structured Cat6 cabling standards, VLAN isolation for CBT halls, and IPv4 subnet planning for institutional campuses.',
    chapters: ['01. Structured Cabling', '02. Switch VLANs', '03. Wireless Planning', '04. Fault Diagnostics'],
  },
  {
    id: 'res-3',
    code: 'GNS-101',
    title: 'General Mathematics & Quantitative Reasoning Study Archive',
    department: 'General Studies',
    format: 'Revision Pack · PDF',
    excerpt:
      'Curated department past questions with worked solutions optimised for fast loading on campus intranet Wi-Fi.',
    chapters: ['01. Linear Equations', '02. Probability Sets', '03. Applied Statistics', '04. Mock Solutions'],
  },
];

function LmsELibraryDemo() {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(SAMPLE_RESOURCES[0].id);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const filtered = SAMPLE_RESOURCES.filter(
    (r) =>
      r.title.toLowerCase().includes(query.toLowerCase()) ||
      r.department.toLowerCase().includes(query.toLowerCase()) ||
      r.code.toLowerCase().includes(query.toLowerCase())
  );
  const selected =
    SAMPLE_RESOURCES.find((r) => r.id === selectedId) ?? SAMPLE_RESOURCES[0];

  const toggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-[#FAF9F6] text-[#09111E] border border-[#CBD5E1] overflow-hidden">
      <div className="px-5 py-3 bg-[#0D1B30] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="font-semibold">LMS E-LIBRARY</span>
          <span className="text-slate-500">/</span>
          <span className="text-slate-300">Institutional Courseware &amp; E-Texts</span>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by course code or topic..."
            className="w-full pl-8 pr-3 py-1 text-xs bg-[#071120] border border-[#243B5C] text-white placeholder:text-slate-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#E2E6ED]">
        <div className="lg:col-span-5 bg-white divide-y divide-[#E2E6ED]">
          {filtered.length === 0 ? (
            <p className="p-6 text-xs text-slate-500">No sample texts match your search.</p>
          ) : (
            filtered.map((item) => {
              const active = item.id === selected.id;
              const done = completedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-5 transition-colors cursor-pointer ${
                    active ? 'bg-[#EEF4FF]' : 'hover:bg-[#F7F8FA]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#0B4FD8] font-semibold">
                      {item.code} · {item.department}
                    </span>
                    <span className={done ? 'text-emerald-700 font-semibold' : 'text-slate-400'}>
                      {done ? 'Completed' : 'Assigned'}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-[#09111E] mt-1.5 leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{item.format}</p>
                </button>
              );
            })
          )}
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#0B4FD8]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                {selected.code} · {selected.department} · {selected.format}
              </span>
            </div>
            <h4 className="mt-2.5 text-xl font-bold text-[#09111E] leading-snug">
              {selected.title}
            </h4>
            <p className="mt-3 text-sm text-[#435066] leading-relaxed">{selected.excerpt}</p>

            <div className="mt-6 border-t border-b border-[#E2E6ED] py-4">
              <p className="font-mono text-[10px] text-slate-500 mb-3">DOCUMENT STRUCTURE</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-[#09111E]">
                {selected.chapters.map((ch) => (
                  <div key={ch} className="py-1.5 px-3 bg-white border border-[#E2E6ED]">
                    {ch}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              LEARNER PROGRESS: {completedIds.length} / {SAMPLE_RESOURCES.length} MODULES
            </span>
            <button
              type="button"
              onClick={() => toggleComplete(selected.id)}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#09111E] hover:bg-[#0B4FD8] transition-colors cursor-pointer"
            >
              {completedIds.includes(selected.id) ? 'Mark In Progress' : 'Mark Module Complete'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. LIBRARY MANAGEMENT SYSTEM — Cataloguing & Circulation Ledger
 * ============================================================================ */
interface LibraryCopy {
  accession: string;
  isbn: string;
  title: string;
  shelf: string;
  checkedOutTo: string | null;
}

const INITIAL_LIBRARY: LibraryCopy[] = [
  { accession: 'LIB-0412', isbn: '978-0-13-468599-1', title: 'Software Systems Architecture', shelf: 'QA76 · B2', checkedOutTo: null },
  { accession: 'LIB-0418', isbn: '978-1-49-195035-7', title: 'Applied Data Engineering', shelf: 'QA76 · B4', checkedOutTo: 'STU-2026-044' },
  { accession: 'LIB-0503', isbn: '978-0-32-112521-7', title: 'Campus Networking Handbook', shelf: 'TK51 · C1', checkedOutTo: null },
  { accession: 'LIB-0519', isbn: '978-0-26-203384-8', title: 'Algorithms & Institutional Systems', shelf: 'QA76 · A1', checkedOutTo: null },
];

function LibraryMgtDemo() {
  const [books, setBooks] = useState<LibraryCopy[]>(INITIAL_LIBRARY);
  const [filterText, setFilterText] = useState('');

  const toggleLoan = (accession: string) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.accession === accession
          ? { ...book, checkedOutTo: book.checkedOutTo ? null : 'STU-2026-109' }
          : book
      )
    );
  };

  const visible = books.filter(
    (b) =>
      b.title.toLowerCase().includes(filterText.toLowerCase()) ||
      b.accession.toLowerCase().includes(filterText.toLowerCase()) ||
      b.isbn.includes(filterText)
  );
  const availableCount = books.filter((b) => !b.checkedOutTo).length;

  return (
    <div className="bg-white text-[#09111E] border border-[#CBD5E1] overflow-hidden">
      <div className="px-5 py-3 bg-[#09111E] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="font-semibold">LIBRARY MGT</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-300">Circulation &amp; Accession Desk</span>
        </div>
        <div className="flex items-center gap-4">
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Lookup ISBN or title..."
            className="px-3 py-1 text-xs bg-[#0D1B30] border border-[#243B5C] text-white placeholder:text-slate-500 w-44"
          />
          <span className="font-mono text-xs text-[#93C5FD] tabular-nums whitespace-nowrap">
            ON SHELF: {availableCount}/{books.length}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#F7F8FA] text-[11px] font-mono text-slate-500 border-b border-[#E2E6ED]">
            <tr>
              <th className="py-3 px-5 font-medium">ACCESSION</th>
              <th className="py-3 px-4 font-medium">CATALOGUE TITLE &amp; ISBN</th>
              <th className="py-3 px-4 font-medium">SHELF</th>
              <th className="py-3 px-4 font-medium">CIRCULATION</th>
              <th className="py-3 px-5 text-right font-medium">DESK ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E6ED]">
            {visible.map((book) => (
              <tr key={book.accession} className="hover:bg-[#F7F8FA]">
                <td className="py-3.5 px-5 font-mono text-xs text-slate-600 tabular-nums">
                  {book.accession}
                </td>
                <td className="py-3.5 px-4">
                  <p className="font-semibold text-[#09111E]">{book.title}</p>
                  <p className="font-mono text-[11px] text-slate-500 tabular-nums">{book.isbn}</p>
                </td>
                <td className="py-3.5 px-4 font-mono text-xs text-slate-600">{book.shelf}</td>
                <td className="py-3.5 px-4 text-xs font-medium">
                  {book.checkedOutTo ? (
                    <span className="text-[#C81E2B]">Issued · {book.checkedOutTo}</span>
                  ) : (
                    <span className="text-emerald-700">Available on Shelf</span>
                  )}
                </td>
                <td className="py-3.5 px-5 text-right">
                  <button
                    type="button"
                    onClick={() => toggleLoan(book.accession)}
                    className={`px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      book.checkedOutTo
                        ? 'border border-[#CBD5E1] text-[#09111E] hover:bg-slate-100'
                        : 'bg-[#0B4FD8] hover:bg-[#0738A1] text-white'
                    }`}
                  >
                    {book.checkedOutTo ? 'Check In Return' : 'Issue Copy'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. PAYROLL SYSTEM — Financial Register & Itemised Payslip
 * ============================================================================ */
function PayrollDemo() {
  const [basicSalary, setBasicSalary] = useState(280000);
  const [housingAllowance, setHousingAllowance] = useState(70000);
  const [transportAllowance, setTransportAllowance] = useState(40000);
  const [cooperativeDeduction, setCooperativeDeduction] = useState(20000);

  const gross = basicSalary + housingAllowance + transportAllowance;
  const pension = Math.round(gross * 0.08);
  const estimatedPaye = Math.round(Math.max(0, gross - pension) * 0.07);
  const totalDeductions = pension + estimatedPaye + cooperativeDeduction;
  const netPay = Math.max(0, gross - totalDeductions);
  const netPct = gross > 0 ? Math.round((netPay / gross) * 100) : 0;

  const fmt = (n: number) => `₦${n.toLocaleString('en-NG')}`;

  return (
    <div className="bg-white text-[#09111E] border border-[#CBD5E1] overflow-hidden">
      <div className="px-5 py-3 bg-[#071120] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="font-semibold">PAYROLL SYSTEM</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-300">Monthly Salary Engine &amp; Disbursement Sheet</span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">ILLUSTRATIVE SCHEDULE</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#E2E6ED]">
        <div className="lg:col-span-6 p-6 sm:p-8 space-y-4">
          <p className="font-mono text-[11px] text-[#0B4FD8]">PAY GRADE PARAMETERS</p>
          <div>
            <label htmlFor="pay-basic" className="block text-xs font-semibold text-slate-700 mb-1">
              Basic Monthly Salary (₦)
            </label>
            <input
              id="pay-basic"
              type="number"
              step={5000}
              min={0}
              value={basicSalary}
              onChange={(e) => setBasicSalary(Math.max(0, parseInt(e.target.value, 10) || 0))}
              className="w-full px-3.5 py-2 border border-[#CBD5E1] font-mono text-sm tabular-nums"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="pay-housing" className="block text-xs font-semibold text-slate-700 mb-1">
                Housing (₦)
              </label>
              <input
                id="pay-housing"
                type="number"
                step={5000}
                min={0}
                value={housingAllowance}
                onChange={(e) =>
                  setHousingAllowance(Math.max(0, parseInt(e.target.value, 10) || 0))
                }
                className="w-full px-3.5 py-2 border border-[#CBD5E1] font-mono text-sm tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="pay-transport" className="block text-xs font-semibold text-slate-700 mb-1">
                Transport (₦)
              </label>
              <input
                id="pay-transport"
                type="number"
                step={5000}
                min={0}
                value={transportAllowance}
                onChange={(e) =>
                  setTransportAllowance(Math.max(0, parseInt(e.target.value, 10) || 0))
                }
                className="w-full px-3.5 py-2 border border-[#CBD5E1] font-mono text-sm tabular-nums"
              />
            </div>
          </div>
          <div>
            <label htmlFor="pay-coop" className="block text-xs font-semibold text-slate-700 mb-1">
              Cooperative / Staff Loan Deduction (₦)
            </label>
            <input
              id="pay-coop"
              type="number"
              step={1000}
              min={0}
              value={cooperativeDeduction}
              onChange={(e) =>
                setCooperativeDeduction(Math.max(0, parseInt(e.target.value, 10) || 0))
              }
              className="w-full px-3.5 py-2 border border-[#CBD5E1] font-mono text-sm tabular-nums"
            />
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#F7F8FA] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E6ED]">
              <p className="font-mono text-[11px] text-[#C81E2B]">ITEMISED PAYSLIP STATEMENT</p>
              <span className="font-mono text-[11px] text-slate-500">NET RATIO: {netPct}%</span>
            </div>

            <div className="mt-4 w-full h-2 bg-[#E2E6ED] flex overflow-hidden">
              <div className="bg-[#0B4FD8] h-full" style={{ width: `${netPct}%` }} />
              <div className="bg-[#C81E2B] h-full" style={{ width: `${100 - netPct}%` }} />
            </div>

            <dl className="mt-5 space-y-2.5 text-sm font-mono tabular-nums">
              <div className="flex justify-between">
                <dt className="font-sans text-slate-600">Gross Earnings</dt>
                <dd className="font-semibold text-[#09111E]">{fmt(gross)}</dd>
              </div>
              <div className="flex justify-between text-xs">
                <dt className="font-sans text-slate-500">Employee Pension (8%)</dt>
                <dd className="text-slate-700">− {fmt(pension)}</dd>
              </div>
              <div className="flex justify-between text-xs">
                <dt className="font-sans text-slate-500">Estimated PAYE</dt>
                <dd className="text-slate-700">− {fmt(estimatedPaye)}</dd>
              </div>
              <div className="flex justify-between text-xs">
                <dt className="font-sans text-slate-500">Cooperative / Loan</dt>
                <dd className="text-slate-700">− {fmt(cooperativeDeduction)}</dd>
              </div>
              <div className="flex justify-between pt-3.5 border-t border-[#CBD5E1] text-base">
                <dt className="font-sans font-bold text-[#09111E]">Net Bank Disbursement</dt>
                <dd className="font-bold text-[#0B4FD8]">{fmt(netPay)}</dd>
              </div>
            </dl>
          </div>
          <p className="mt-5 text-[11px] text-slate-500">
            Supports bank transfer schedule export, multi-level finance approval, and multi-year payslip archiving.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ProductInteractiveDemo({
  productSlug,
  screenshotUrl,
  productName,
}: ProductInteractiveDemoProps) {
  const isUltraCbt = productSlug === 'ultra-cbt';
  const [viewMode, setViewMode] = useState<'screen1' | 'screen2' | 'interactive'>(
    screenshotUrl ? 'screen1' : 'interactive'
  );

  useEffect(() => {
    setViewMode(screenshotUrl ? 'screen1' : 'interactive');
  }, [productSlug, screenshotUrl]);

  const renderInteractive = () => {
    switch (productSlug) {
      case 'ultra-cbt':
        return <UltraCbtDemo />;
      case 'portal-pro':
        return <PortalProDemo />;
      case 'lms-e-library':
        return <LmsELibraryDemo />;
      case 'hotel-management-system':
        return <HotelMgtDemo />;
      case 'hospital-management-system':
        return <HospitalMgtDemo />;
      case 'result-verification-system':
        return <ResultVerificationDemo />;
      case 'olevel-result-verification-system':
        return <OLevelVerificationDemo />;
      case 'library-management-system':
        return <LibraryMgtDemo />;
      case 'payroll-system':
        return <PayrollDemo />;
      case 'e-timetable-system':
        return <ETimetableDemo />;
      case 'election-ultra':
        return <ElectionUltraDemo />;
      default:
        return (
          <div className="bg-[#080F1C] text-white border border-[#1E2F4C] p-8">
            <p className="font-mono text-xs text-[#93C5FD] mb-2">ENTERPRISE SOFTWARE WORKSPACE</p>
            <p className="text-lg font-bold text-white">{productName ?? 'Brainbench Software Module'}</p>
            <p className="text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
              Interactive live walkthroughs and custom module configurations for this platform are demonstrated directly by Brainbench Technology’s Software Engineering team during your consultation.
            </p>
          </div>
        );
    }
  };

  if (!screenshotUrl) {
    return renderInteractive();
  }

  return (
    <div className="bg-[#071120] border border-[#1E2F4C] rounded-[10px] overflow-hidden">
      <div className="px-4 sm:px-5 py-3 bg-[#0D182C] border-b border-[#1E2F4C] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-mono text-slate-200">
          <span className="font-bold text-white">{(productName ?? productSlug).toUpperCase()}</span>
          <span className="text-slate-600">·</span>
          <span className="text-[#93C5FD]">ACTUAL INTERFACE</span>
        </div>

        <div className="inline-flex bg-[#071120] border border-[#1E2F4C] rounded-[6px] p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setViewMode('screen1')}
            className={`px-3 py-1 rounded-[4px] transition-colors cursor-pointer ${
              viewMode === 'screen1'
                ? 'bg-[#0B4FD8] text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {isUltraCbt ? 'Live Exam UI' : 'Official Screen'}
          </button>
          {isUltraCbt && (
            <button
              type="button"
              onClick={() => setViewMode('screen2')}
              className={`px-3 py-1 rounded-[4px] transition-colors cursor-pointer ${
                viewMode === 'screen2'
                  ? 'bg-[#0B4FD8] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Candidate Dashboard
            </button>
          )}
          <button
            type="button"
            onClick={() => setViewMode('interactive')}
            className={`px-3 py-1 rounded-[4px] transition-colors cursor-pointer ${
              viewMode === 'interactive'
                ? 'bg-[#D61F2C] text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Interactive Demo
          </button>
        </div>
      </div>

      {viewMode === 'interactive' ? (
        <div>{renderInteractive()}</div>
      ) : (
        <div className="bg-[#0B162C] p-3 sm:p-5 flex items-center justify-center">
          <img
            src={
              viewMode === 'screen2' && isUltraCbt
                ? '/images/ultra-cbt-dashboard.png'
                : screenshotUrl
            }
            alt={`${productName ?? productSlug} official software interface`}
            className="w-full max-h-[540px] object-contain rounded-[6px] shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
          />
        </div>
      )}
    </div>
  );
}
