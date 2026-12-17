import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteData } from '../context/SiteDataContext';
import { COMPANY_INFO, IMAGES } from '../data/brainbenchData';
import { EnquiryForm } from '../components/EnquiryForm';

const CATEGORIES = [
  'All Programmes',
  'Software Development',
  'Data & Analytics',
  'Design',
  'Infrastructure & Security',
] as const;

export function AcademyPage() {
  usePageMeta({
    title: 'Brainbench Academy – Digital Skills & Technology Education',
    description:
      'Practical onsite and online technology training in Ado-Ekiti and across Nigeria: Front-End, Back-End, Mobile Apps, Data Analytics, Product Design, and Cyber Security.',
  });

  const { courses, team } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All Programmes');
  const [expandedCourseId, setExpandedCourseId] = useState<string>(courses[0]?.id ?? '');
  const [selectedTrackForForm, setSelectedTrackForForm] = useState<string>(
    'Front-End Development'
  );

  const filteredCourses =
    selectedCategory === 'All Programmes'
      ? courses
      : courses.filter((c) => c.category === selectedCategory);

  const academyLeads = team.filter(
    (m) =>
      m.id === 'team-salifu' ||
      m.id === 'team-omalle' ||
      m.id === 'team-kehinde'
  );

  return (
    <div>
      {/* 1. Warm Editorial Prospectus Hero (Distinct Academic Visual Tone) */}
      <section className="bg-[#FAF9F6] border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 px-5 sm:px-8 py-16 lg:py-22 lg:pr-12 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-[#0B4FD8] mb-4">
                BRAINBENCH ACADEMY · BBTECHNG.VERCEL.APP
              </p>
              <h1
                className="font-bold text-[#09111E] tracking-[-0.035em] leading-[1.04]"
                style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)' }}
              >
                Practical technology education built for hireable competence.
              </h1>
              <p className="mt-5 text-base text-[#435066] leading-relaxed">
                Structured onsite classrooms in Ado-Ekiti and live virtual cohorts taught by practising software engineers, data specialists, and network architects—welcoming beginners with no prior coding background.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={COMPANY_INFO.academyDomain}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] whitespace-nowrap"
              >
                Visit Academy Portal <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#enrolment-form"
                className="text-sm font-semibold text-[#09111E] hover:text-[#0B4FD8] whitespace-nowrap"
              >
                Apply Below ↓
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-[#E2E6ED] bg-[#071120]">
            <img
              src={IMAGES.academyTraining}
              alt="Brainbench Academy instructor mentoring learners at modern coding workstations"
              referrerPolicy="no-referrer"
              className="w-full h-full min-h-[300px] lg:min-h-[500px] object-cover object-left"
            />
          </div>
        </div>
      </section>

      {/* 2. High-Contrast World Bank iDEAS Operational Ribbon */}
      <section className="bg-[#071120] text-white border-b border-[#1C2E4A]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#1C2E4A]">
          <div className="lg:col-span-6 py-10 lg:pr-10">
            <p className="font-mono text-[11px] text-[#93C5FD] mb-2">
              VERIFIED PUBLIC SKILLS INITIATIVE
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              Participating delivery partner under the World Bank-supported iDEAS Project.
            </h2>
            <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
              Supporting Innovation Development and Effectiveness in the Acquisition of Skills across Front-End, Back-End, Mobile Development, and Data Analytics tracks.
            </p>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 divide-x divide-y divide-[#1C2E4A] border-t lg:border-t-0 border-[#1C2E4A]">
            <div className="p-6">
              <p className="font-mono text-[10px] text-slate-400">ATTENDANCE MODES</p>
              <p className="text-sm font-bold text-white mt-1">Onsite &amp; Virtual</p>
              <p className="text-xs text-slate-400 mt-1">54 Dalimore St or Live Online</p>
            </div>
            <div className="p-6">
              <p className="font-mono text-[10px] text-slate-400">COHORT TIMES</p>
              <p className="text-sm font-bold text-white mt-1">Morning &amp; Evening</p>
              <p className="text-xs text-slate-400 mt-1">Built for students &amp; workers</p>
            </div>
            <div className="p-6">
              <p className="font-mono text-[10px] text-slate-400">ENTRY LEVEL</p>
              <p className="text-sm font-bold text-white mt-1">Beginner Friendly</p>
              <p className="text-xs text-slate-400 mt-1">No prior coding required</p>
            </div>
            <div className="p-6">
              <p className="font-mono text-[10px] text-slate-400">CREDENTIAL</p>
              <p className="text-sm font-bold text-white mt-1">Recognised Certificate</p>
              <p className="text-xs text-slate-400 mt-1">Awarded on project completion</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Expandable Academic Syllabus Ledger (Zero 6-Box Grid) */}
      <section id="syllabus" className="bg-white py-20 border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-xs text-[#0B4FD8] mb-2">PROGRAMME SYLLABUS</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#09111E] tracking-tight">
                Six applied tracks structured around shipped portfolio work.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter Academy tracks"
              className="flex flex-wrap border border-[#E2E6ED] bg-[#F7F8FA]"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#09111E] text-white'
                      : 'text-[#435066] hover:text-[#09111E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-b border-[#E2E6ED] divide-y divide-[#E2E6ED]">
            {filteredCourses.map((course, idx) => {
              const isOpen = expandedCourseId === course.id;
              return (
                <div key={course.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCourseId(isOpen ? '' : course.id)
                    }
                    aria-expanded={isOpen}
                    className="w-full py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-left hover:bg-[#F7F8FA] px-2 -mx-2 transition-colors cursor-pointer"
                  >
                    <span className="lg:col-span-1 font-mono text-xs text-slate-400">
                      0{idx + 1}
                    </span>
                    <div className="lg:col-span-4">
                      <span className="text-lg font-bold text-[#09111E] block">
                        {course.title}
                      </span>
                      {course.ideasAligned && (
                        <span className="font-mono text-[10px] text-[#C81E2B]">
                          iDEAS-ALIGNED TRACK
                        </span>
                      )}
                    </div>
                    <span className="lg:col-span-3 text-xs font-mono text-[#0B4FD8]">
                      {course.category}
                    </span>
                    <span className="lg:col-span-3 text-xs text-[#435066]">
                      {course.format} · {course.schedule}
                    </span>
                    <span className="lg:col-span-1 flex lg:justify-end">
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform ${
                          isOpen ? 'rotate-180 text-[#0B4FD8]' : ''
                        }`}
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-8 pt-2 lg:pl-[8.333%] grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-7 space-y-4">
                        <p className="text-sm sm:text-base text-[#435066] leading-relaxed">
                          {course.summary}
                        </p>
                        <div>
                          <p className="font-mono text-[11px] text-slate-500 mb-2.5">
                            LEARNING OUTCOMES
                          </p>
                          <ul className="space-y-2 text-sm text-[#09111E]">
                            {course.outcomes.map((o, oIdx) => (
                              <li key={o} className="flex gap-3">
                                <span className="font-mono text-xs text-[#0B4FD8]">
                                  0{oIdx + 1}
                                </span>
                                <span>{o}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="lg:col-span-5 bg-[#F7F8FA] border border-[#E2E6ED] p-6 flex flex-col justify-between gap-5">
                        <dl className="space-y-3 text-xs">
                          <div>
                            <dt className="font-mono text-slate-400">DURATION</dt>
                            <dd className="font-semibold text-[#09111E] mt-0.5">
                              {course.duration}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-mono text-slate-400">CERTIFICATION</dt>
                            <dd className="font-semibold text-[#09111E] mt-0.5">
                              {course.certification}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-mono text-slate-400">TUITION SCHEDULE</dt>
                            <dd className="text-[#435066] mt-0.5">{course.tuitionNote}</dd>
                          </div>
                        </dl>
                        <a
                          href="#enrolment-form"
                          onClick={() => setSelectedTrackForForm(course.title)}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] whitespace-nowrap"
                        >
                          Apply for {course.title} <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Faculty Leadership + Enrolment Application Split */}
      <section id="enrolment-form" className="bg-[#F7F8FA] py-20">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="font-mono text-xs text-[#C81E2B] mb-2">ADMISSIONS &amp; FACULTY</p>
              <h2 className="text-3xl font-bold text-[#09111E] tracking-tight">
                Enrol directly with our Ado-Ekiti admissions desk.
              </h2>
              <p className="mt-3 text-sm text-[#435066] leading-relaxed">
                Submit your preferred track, attendance mode (Onsite or Online), and preferred session (Morning or Evening). We respond with the active cohort calendar and verified fee schedule.
              </p>
            </div>

            <div className="border-t border-[#E2E6ED] divide-y divide-[#E2E6ED]">
              {academyLeads.map((m) => (
                <div key={m.id} className="py-4 flex items-center gap-4">
                  <div className="w-11 h-11 bg-[#071120] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    {m.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#09111E]">{m.name}</p>
                    <p className="text-xs text-[#435066]">{m.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs font-mono text-slate-500">
              {COMPANY_INFO.address} · {COMPANY_INFO.phone}
            </p>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E2E6ED] p-6 sm:p-9">
            <EnquiryForm
              key={selectedTrackForForm}
              defaultType="Academy Enrolment"
              defaultSubject={selectedTrackForForm}
              subjectLabel="Selected Academy Track"
              subjectOptions={courses.map((c) => c.title)}
              submitLabel="Submit Enrolment Application"
              compact
            />
          </div>
        </div>
      </section>
    </div>
  );
}
