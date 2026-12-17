import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2, GraduationCap, ShieldCheck, Users } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteData } from '../context/SiteDataContext';
import { COMPANY_INFO, IMAGES } from '../data/brainbenchData';
import { BrandMark } from '../components/BrandMark';
import { TeamTier } from '../types/content';

const TIER_ORDER: TeamTier[] = [
  'Executive Leadership',
  'Departmental Heads',
  'Engineering & Operations Staff',
  'NYSC Corps Members',
];

const TIER_META: Record<
  TeamTier,
  {
    index: string;
    subtitle: string;
    accentColor: string;
    badgeBg: string;
  }
> = {
  'Executive Leadership': {
    index: '01',
    subtitle: 'Managing Director, Admin Manager, Head of Operations, and Company Secretary.',
    accentColor: 'text-[#D61F2C]',
    badgeBg: 'bg-[#041538] text-white',
  },
  'Departmental Heads': {
    index: '02',
    subtitle: 'Division leads overseeing Software Development, Operations, Infrastructure, and Brainbench Academy.',
    accentColor: 'text-[#0B4FD8]',
    badgeBg: 'bg-[#0B4FD8] text-white',
  },
  'Engineering & Operations Staff': {
    index: '03',
    subtitle: 'Full-stack engineers, product designers, field network & solar technicians, instructors, and support officers.',
    accentColor: 'text-[#0A1E44]',
    badgeBg: 'bg-[#1E2E4A] text-white',
  },
  'NYSC Corps Members': {
    index: '04',
    subtitle: 'National Youth Service Corps members embedded across software QA, Academy lab mentorship, and workplace operations.',
    accentColor: 'text-[#D61F2C]',
    badgeBg: 'bg-[#D61F2C] text-white',
  },
};

export function TeamPage() {
  usePageMeta({
    title: 'Our Team & Staff Directory',
    description:
      'Meet the leadership, departmental heads, engineering and operations staff, and NYSC corps members powering Brainbench Technology in Ado-Ekiti, Nigeria.',
  });

  const { team } = useSiteData();
  const [selectedTier, setSelectedTier] = useState<'All' | TeamTier>('All');

  const visibleTiers =
    selectedTier === 'All' ? TIER_ORDER : TIER_ORDER.filter((t) => t === selectedTier);

  const countByTier = (tier: TeamTier) =>
    team.filter((member) => member.tier === tier).length;

  return (
    <div className="bg-white">
      {/* =====================================================================
       * 1. EXECUTIVE MASTHEAD (Asymmetric Split with Real Brainbench Photo)
       * ===================================================================== */}
      <section className="bg-white border-b border-[#E5EAF2]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="mb-6">
                <BrandMark size="md" />
              </div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-6 h-[2px] bg-[#D61F2C]" aria-hidden="true" />
                <p className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[#D61F2C]">
                  OUR PEOPLE &amp; ORGANISATIONAL STRUCTURE
                </p>
              </div>
              <h1
                className="font-extrabold text-[#0A1E44] tracking-[-0.03em] leading-[1.06]"
                style={{ fontSize: 'clamp(2.2rem, 4.1vw, 3.6rem)' }}
              >
                The leadership, specialists, and NYSC corps behind every system we build.
              </h1>
              <p className="mt-5 text-[15px] sm:text-base text-[#526077] leading-relaxed max-w-xl">
                Headquartered at {COMPANY_INFO.address}, Brainbench Technology operates with a multidisciplinary team of roughly 15 core staff and NYSC corps members—structured from executive leadership and departmental heads through engineering, infrastructure, Academy instruction, and daily hub operations.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#directory"
                  className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold text-white bg-[#09204A] hover:bg-[#0E2E68] rounded-[6px] transition-colors whitespace-nowrap"
                >
                  Browse Full Team Roster
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold text-[#0A1E44] border border-[#CFD9E8] hover:border-[#0A1E44] rounded-[6px] transition-colors whitespace-nowrap"
                >
                  Work With Our Team
                </Link>
              </div>
            </div>

            {/* Right Column: Real Brainbench Team Photo + Organisational Overview Strip */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative rounded-[12px] overflow-hidden border border-[#E5EAF2] shadow-[0_14px_34px_rgba(9,26,59,0.08)]">
                <img
                  src={IMAGES.aboutStudio}
                  alt="Brainbench Technology team and learners working together inside the Ado-Ekiti hub"
                  className="w-full aspect-[16/10] object-cover object-[50%_28%]"
                />
                <div className="bg-[#041538] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold">Brainbench Technology — Ado-Ekiti Headquarters</span>
                  <span className="font-mono text-[#93C5FD]">~15+ Staff &amp; NYSC Corps</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Executive Roles', value: '04', Icon: Building2 },
                  { label: 'Dept. Heads', value: '04', Icon: ShieldCheck },
                  { label: 'Core Staff', value: '06+', Icon: Users },
                  { label: 'NYSC Corps', value: 'Active', Icon: GraduationCap },
                ].map(({ label, value, Icon }) => (
                  <div
                    key={label}
                    className="bg-[#FAFBFD] border border-[#E6ECF4] rounded-[8px] px-4 py-3.5"
                  >
                    <div className="flex items-center justify-between text-[#0B4FD8]">
                      <Icon className="w-4 h-4" />
                      <span className="font-mono text-lg font-extrabold text-[#0A1E44]">{value}</span>
                    </div>
                    <p className="mt-1.5 text-[11px] font-semibold text-[#5A687E]">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * 2. INTERACTIVE ORGANISATIONAL TIER FILTER BAR
       * ===================================================================== */}
      <section id="directory" className="bg-[#FAFBFD] border-b border-[#E5EAF2] sticky top-[74px] z-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter team by tier">
            <button
              type="button"
              role="tab"
              aria-selected={selectedTier === 'All'}
              onClick={() => setSelectedTier('All')}
              className={`px-3.5 py-2 text-[12px] font-bold rounded-[6px] transition-colors cursor-pointer whitespace-nowrap ${
                selectedTier === 'All'
                  ? 'bg-[#09204A] text-white'
                  : 'bg-white border border-[#DCE4F0] text-[#4B5B73] hover:text-[#0A1E44]'
              }`}
            >
              All Divisions ({team.length})
            </button>
            {TIER_ORDER.map((tier) => {
              const active = selectedTier === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTier(tier)}
                  className={`px-3.5 py-2 text-[12px] font-bold rounded-[6px] transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#D61F2C] text-white'
                      : 'bg-white border border-[#DCE4F0] text-[#4B5B73] hover:text-[#0A1E44]'
                  }`}
                >
                  {tier} ({countByTier(tier)})
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[11px] text-[#5A687E] hidden md:inline">
            ORGANOGRAM · MD → ADMIN &amp; OPS → DEPT HEADS → STAFF &amp; NYSC
          </span>
        </div>
      </section>

      {/* =====================================================================
       * 3. TIERED ORGANISATIONAL ROSTER
       * ===================================================================== */}
      <section className="bg-white py-14 lg:py-20 border-b border-[#E5EAF2]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-16">
          {visibleTiers.map((tier) => {
            const members = team.filter((m) => m.tier === tier);
            const meta = TIER_META[tier];

            return (
              <div key={tier} className="space-y-6">
                {/* Tier Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#E5EAF2]">
                  <div>
                    <p className={`font-mono text-xs font-bold ${meta.accentColor}`}>
                      TIER {meta.index} · {tier.toUpperCase()}
                    </p>
                    <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#0A1E44] tracking-tight">
                      {tier}
                    </h2>
                  </div>
                  <p className="text-sm text-[#526077] max-w-lg">{meta.subtitle}</p>
                </div>

                {/* Editorial Hairline Grid per Tier */}
                <div
                  className={`grid grid-cols-1 ${
                    members.length === 3
                      ? 'md:grid-cols-3'
                      : members.length === 4
                        ? 'md:grid-cols-2'
                        : members.length >= 5
                          ? 'md:grid-cols-2 lg:grid-cols-3'
                          : 'md:grid-cols-2'
                  } gap-5`}
                >
                  {members.map((member) => (
                    <article
                      key={member.id}
                      className="bg-[#FAFBFD] border border-[#E5EAF2] rounded-[10px] p-6 flex flex-col justify-between hover:bg-white hover:border-[#C7D4E8] hover:shadow-[0_10px_26px_rgba(9,26,59,0.06)] transition-all"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div
                            className={`w-12 h-12 rounded-[9px] ${meta.badgeBg} font-mono text-sm font-extrabold flex items-center justify-center shrink-0`}
                          >
                            {member.initials}
                          </div>

                          {member.isNamedProfile ? (
                            <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-[5px]">
                              <CheckCircle2 className="w-3 h-3" />
                              {member.tier === 'Executive Leadership'
                                ? 'Executive Lead'
                                : member.tier === 'Departmental Heads'
                                  ? 'Department Lead'
                                  : 'Verified Staff'}
                            </span>
                          ) : (
                            <span className="text-[10.5px] font-semibold text-[#5A687E] bg-white border border-[#DCE4F0] px-2.5 py-1 rounded-[5px]">
                              {member.tier === 'NYSC Corps Members'
                                ? 'NYSC PPA Unit'
                                : 'Active Desk'}
                            </span>
                          )}
                        </div>

                        <p className="mt-4 font-mono text-[11px] font-semibold text-[#0B4FD8]">
                          {member.department.toUpperCase()}
                        </p>
                        <h3 className="mt-1 text-[19px] font-extrabold text-[#0A1E44] leading-snug">
                          {member.name}
                        </h3>
                        <p className="text-[13px] font-semibold text-[#D61F2C] mt-0.5">
                          {member.role}
                        </p>
                        <p className="mt-3 text-[13.5px] text-[#526077] leading-relaxed">
                          {member.bio}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
       * 4. NYSC PLACEMENT, CAREERS & TEAM ENGAGEMENT CTA
       * ===================================================================== */}
      <section className="bg-[#041538] text-white py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-6 h-[2px] bg-[#E11D2E]" aria-hidden="true" />
              <p className="font-mono text-xs text-[#93C5FD]">
                CAREERS, NYSC PLACEMENT &amp; COLLABORATION
              </p>
            </div>
            <h2
              className="font-extrabold text-white tracking-[-0.025em] leading-[1.12]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.8rem)' }}
            >
              Software engineers, infrastructure technicians, and NYSC corps members welcome.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Need to connect with a specific department head, arrange a technical consultation, or apply for an engineering role or NYSC Primary Place of Assignment (PPA) at Brainbench Technology in Ado-Ekiti?
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-[13.5px] font-semibold text-white bg-[#D61F2C] hover:bg-[#B81823] rounded-[6px] transition-colors whitespace-nowrap"
            >
              Contact Leadership &amp; HR
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-[13.5px] font-semibold text-white border border-white/35 hover:border-white hover:bg-white/10 rounded-[6px] transition-colors whitespace-nowrap"
            >
              About Brainbench
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
