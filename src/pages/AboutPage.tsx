import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteData } from '../context/SiteDataContext';
import { COMPANY_INFO, IMAGES } from '../data/brainbenchData';
import { BrandMark } from '../components/BrandMark';

const VALUES = [
  {
    index: '01',
    title: 'Operational Reliability',
    description:
      'Every software release, network rack, and solar installation is built to hold up under daily institutional demand rather than short-lived demonstrations.',
  },
  {
    index: '02',
    title: 'Technical Clarity',
    description:
      'We communicate in plain language—providing transparent hardware specifications, honest implementation timelines, and practical training.',
  },
  {
    index: '03',
    title: 'Local Engineering Ownership',
    description:
      'Our products are engineered, deployed, and maintained by our own staff, giving schools and businesses direct access to accountable specialists.',
  },
  {
    index: '04',
    title: 'Capability Building',
    description:
      'Digital transformation endures only when people are trained alongside systems—which is why Brainbench Academy and Brainbench Hub sit at the heart of our company.',
  },
];

const INDUSTRIES = [
  {
    sector: 'Education & Examination Centres',
    detail:
      'School portals (PORTAL PRO), ULTRA CBT examination labs, LMS E-LIBRARY repositories, and structured campus ICT infrastructure.',
  },
  {
    sector: 'Corporate & Small-to-Medium Enterprises',
    detail:
      'Corporate web platforms, automated payroll systems, office LAN/Wi-Fi, CCTV security, and specification-led hardware procurement.',
  },
  {
    sector: 'Libraries & Academic Repositories',
    detail:
      'Physical library cataloguing and circulation automation (Library MGT) paired with digital LMS E-LIBRARY distribution.',
  },
  {
    sector: 'Public & Development Skills Programmes',
    detail:
      'Structured technical capacity-building cohorts including delivery within the World Bank-supported iDEAS Project.',
  },
  {
    sector: 'Startups & Independent Professionals',
    detail:
      'Solar-backed workspaces, peer technical community, and workshop hosting at Brainbench Hub in Ado-Ekiti.',
  },
];

export function AboutPage() {
  usePageMeta({
    title: 'About Us',
    description:
      'Learn about Brainbench Technology in Ado-Ekiti, Nigeria—our mission, vision, verified leadership team, engineering principles, Brainbench Academy, and Brainbench Hub.',
  });

  const { team } = useSiteData();

  return (
    <div>
      {/* 1. Editorial Monograph Split Opener */}
      <section className="bg-white border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 px-5 sm:px-8 py-16 lg:py-24 lg:pr-12 flex flex-col justify-between">
            <div>
              <div className="mb-6">
                <BrandMark size="lg" />
              </div>
              <p className="font-mono text-xs text-[#C81E2B] mb-4">
                COMPANY PROFILE · {COMPANY_INFO.legalName.toUpperCase()}
              </p>
              <h1
                className="font-bold text-[#09111E] tracking-[-0.035em] leading-[1.05]"
                style={{ fontSize: 'clamp(2.3rem, 4.2vw, 3.85rem)' }}
              >
                Built to deliver technology, physical infrastructure, and local capability as one system.
              </h1>
              <p className="mt-6 text-base text-[#435066] leading-relaxed">
                Headquartered at {COMPANY_INFO.address}, Brainbench Technology serves schools, enterprises, and public initiatives across Nigeria with proprietary software products, web engineering, solar and network installations, procurement, and practical digital skills education.
              </p>
            </div>

            <dl className="mt-10 pt-6 border-t border-[#E2E6ED] grid grid-cols-2 gap-6 text-xs">
              <div>
                <dt className="font-mono text-slate-400">HEADQUARTERS</dt>
                <dd className="font-semibold text-[#09111E] mt-1">54 Dalimore St, Ado-Ekiti</dd>
              </div>
              <div>
                <dt className="font-mono text-slate-400">ECOSYSTEM STRUCTURE</dt>
                <dd className="font-semibold text-[#09111E] mt-1">
                  Technology · Academy · Hub
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-[#E2E6ED] bg-[#071120]">
            <img
              src={IMAGES.aboutStudio}
              alt="Brainbench Technology headquarters studio and boardroom architecture"
              referrerPolicy="no-referrer"
              className="w-full h-full min-h-[320px] lg:min-h-[540px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. High-Contrast Mission & Vision Typographic Diptych */}
      <section className="bg-[#071120] text-white border-b border-[#1C2E4A]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#1C2E4A]">
          <div className="py-16 lg:py-24 md:pr-12">
            <p className="font-mono text-xs text-[#93C5FD] mb-4">OFFICIAL MISSION</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.18] tracking-tight text-white">
              {COMPANY_INFO.mission}
            </h2>
          </div>
          <div className="py-16 lg:py-24 md:pl-12">
            <p className="font-mono text-xs text-[#FCA5A5] mb-4">OFFICIAL VISION</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.18] tracking-tight text-white">
              {COMPANY_INFO.vision}
            </h2>
          </div>
        </div>
      </section>

      {/* 3. Editorial Story (70/30 Narrative + Margin Division Ledger) */}
      <section className="bg-[#FAF9F6] py-20 lg:py-24 border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6 text-base text-[#435066] leading-[1.75]">
            <p className="font-mono text-xs text-[#0B4FD8]">OUR STORY</p>
            <h2 className="text-3xl font-bold text-[#09111E] tracking-tight leading-tight">
              Why we structured Brainbench around three interlocking divisions.
            </h2>
            <p>
              Organisations across Nigeria rarely stall in digital adoption for lack of ambition; they stall because software, hardware, electrical power, and staff training are typically procured from uncoordinated vendors. When a school&apos;s examination portal fails on exam morning, no one wants three separate contractors blaming one another.
            </p>
            <p>
              <strong className="text-[#09111E]">Brainbench Technology</strong> solves this directly—developing proprietary enterprise software across education, healthcare, hospitality, credential verification, and finance (including ULTRA CBT, PORTAL PRO, LMS E-LIBRARY, Hotel Management System, Hospital Management System, Result Verification, O’Level Result Verification, Payroll System, Library Management, and E-Timetable) alongside custom web engineering, structured LAN/Wi-Fi, CCTV security, commercial solar power, and verified hardware procurement.
            </p>
            <p>
              To ensure long-term local mastery, <strong className="text-[#09111E]">Brainbench Academy</strong> cultivates software, mobile, data, design, and security practitioners through regular cohorts and initiatives such as the World Bank-supported iDEAS Project, while <strong className="text-[#09111E]">Brainbench Hub</strong> anchors Ado-Ekiti&apos;s builders in a calm, solar-powered collaborative environment.
            </p>
          </div>

          <aside className="lg:col-span-5 lg:border-l border-[#E2E6ED] lg:pl-10 space-y-6">
            <p className="font-mono text-xs text-slate-500">OPERATIONAL DIVISIONS</p>
            <div className="divide-y divide-[#E2E6ED] border-t border-b border-[#E2E6ED]">
              <div className="py-5">
                <p className="font-mono text-[11px] text-[#0B4FD8]">01 · ENGINEERING</p>
                <h3 className="text-base font-bold text-[#09111E] mt-1">Brainbench Technology</h3>
                <p className="text-sm text-[#435066] mt-1">
                  Proprietary software products, web platforms, structured networks, solar power, and procurement.
                </p>
              </div>
              <div className="py-5">
                <p className="font-mono text-[11px] text-[#0B4FD8]">02 · EDUCATION</p>
                <h3 className="text-base font-bold text-[#09111E] mt-1">Brainbench Academy</h3>
                <p className="text-sm text-[#435066] mt-1">
                  Onsite and online career cohorts, staff upskilling, and World Bank iDEAS training delivery.
                </p>
              </div>
              <div className="py-5">
                <p className="font-mono text-[11px] text-[#C81E2B]">03 · WORKSPACE</p>
                <h3 className="text-base font-bold text-[#09111E] mt-1">Brainbench Hub</h3>
                <p className="text-sm text-[#435066] mt-1">
                  Powered co-working, study space, and workshop hosting at 54 Dalimore Street, Ado-Ekiti.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 4. Verified Leadership Directory + Link to Full Team & NYSC Directory */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#C81E2B] mb-2">LEADERSHIP &amp; DEPARTMENT LEADS</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#09111E] tracking-tight">
                Executive leadership and division heads accountable for delivery.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right flex lg:justify-end">
              <Link
                to="/team"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#09204A] hover:bg-[#0B4FD8] rounded-[6px] transition-colors whitespace-nowrap"
              >
                View Full Team, Staff &amp; NYSC Roster <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="border-t border-[#E2E6ED] divide-y divide-[#E2E6ED]">
            {team
              .filter(
                (m) =>
                  m.tier === 'Executive Leadership' || m.tier === 'Departmental Heads'
              )
              .map((member, idx) => (
                <div
                  key={member.id}
                  className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
                >
                  <div className="md:col-span-1 flex items-center gap-4">
                    <div className="w-14 h-14 bg-[#071120] text-white flex items-center justify-center font-mono text-base font-bold shrink-0">
                      {member.initials}
                    </div>
                  </div>
                  <div className="md:col-span-4">
                    <p className="font-mono text-[11px] text-[#0B4FD8]">
                      0{idx + 1} · {member.department.toUpperCase()}
                    </p>
                    <h3 className="text-xl font-bold text-[#09111E] mt-1">{member.name}</h3>
                    <p className="text-sm font-medium text-slate-500 mt-0.5">{member.role}</p>
                  </div>
                  <div className="md:col-span-7">
                    <p className="text-sm sm:text-base text-[#435066] leading-relaxed max-w-2xl">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* 5. Operating Principles (Border-Collapsed 2x2 Matrix) + Industries Ledger */}
      <section className="bg-[#F7F8FA] py-20 border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 space-y-20">
          <div>
            <p className="font-mono text-xs text-[#0B4FD8] mb-2">OPERATING PRINCIPLES</p>
            <h2 className="text-3xl font-bold text-[#09111E] tracking-tight mb-10">
              How we engineer, commission, and mentor.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 bg-white border border-[#E2E6ED]">
              {VALUES.map((val, idx) => (
                <div
                  key={val.index}
                  className={`p-8 ${idx % 2 === 1 ? 'md:border-l border-[#E2E6ED]' : ''} ${
                    idx >= 2
                      ? 'border-t border-[#E2E6ED]'
                      : idx === 1
                      ? 'border-t md:border-t-0 border-[#E2E6ED]'
                      : ''
                  }`}
                >
                  <p className="font-mono text-xs text-slate-400">PRINCIPLE {val.index}</p>
                  <h3 className="mt-3 text-xl font-bold text-[#09111E]">{val.title}</h3>
                  <p className="mt-2.5 text-sm text-[#435066] leading-relaxed">{val.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#C81E2B] mb-2">INDUSTRIES SERVED</p>
              <h2 className="text-3xl font-bold text-[#09111E] tracking-tight">
                Organisations we support across Nigeria.
              </h2>
            </div>
            <div className="lg:col-span-8 bg-white border border-[#E2E6ED] divide-y divide-[#E2E6ED]">
              {INDUSTRIES.map((ind, i) => (
                <div key={ind.sector} className="p-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-5">
                    <span className="font-mono text-[11px] text-slate-400 mr-2">0{i + 1}</span>
                    <span className="text-sm font-bold text-[#09111E]">{ind.sector}</span>
                  </div>
                  <p className="sm:col-span-7 text-sm text-[#435066] leading-relaxed">
                    {ind.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Quiet Architectural Closing Strip */}
      <section className="bg-white py-16">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#09111E]">
              Work with Brainbench Technology
            </h2>
            <p className="mt-1.5 text-sm text-[#435066]">
              Visit {COMPANY_INFO.address} or speak directly with our management desk.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] whitespace-nowrap"
            >
              Contact Our Team <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#09111E] border border-[#CBD5E1] hover:bg-[#F7F8FA] rounded-[3px] whitespace-nowrap"
            >
              View Software Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
