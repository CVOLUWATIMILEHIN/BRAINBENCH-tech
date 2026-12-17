import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Clock,
  ExternalLink,
  Headphones,
  Layers,
  Rocket,
  Server,
  ShieldCheck,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteData } from '../context/SiteDataContext';
import { COMPANY_INFO, IMAGES } from '../data/brainbenchData';
import { HomeHeroCarousel } from '../components/HomeHeroCarousel';
import { BrandMark } from '../components/BrandMark';
import {
  SOLUTION_CARD_META,
  SolutionCardPreview,
} from '../components/SolutionCardPreview';
import { ProductInteractiveDemo } from '../components/ProductInteractiveDemo';
import { SystemTopologyDiagram } from '../components/SystemTopologyDiagram';

const FEATURE_STRIP_ITEMS = [
  {
    title: 'Enterprise Software',
    description: 'Powerful and scalable software solutions.',
    iconBg: 'bg-[#0A224E]',
    Icon: Rocket,
  },
  {
    title: 'Trusted & Secure',
    description: 'Enterprise-grade security and data protection.',
    iconBg: 'bg-[#D61F2C]',
    Icon: ShieldCheck,
  },
  {
    title: 'Reliable Support',
    description: 'Responsive support when you need it.',
    iconBg: 'bg-[#0A224E]',
    Icon: Headphones,
  },
  {
    title: 'Proven Impact',
    description: 'Delivering measurable results for clients.',
    iconBg: 'bg-[#D61F2C]',
    Icon: TrendingUp,
  },
] as const;

const SUITE_SETS = [
  {
    id: 'core',
    label: 'Flagship Products',
    slugs: [
      'ultra-cbt',
      'portal-pro',
      'lms-e-library',
      'election-ultra',
    ],
  },
  {
    id: 'verification',
    label: 'Verification & Academic',
    slugs: [
      'olevel-result-verification-system',
      'result-verification-system',
      'library-management-system',
      'e-timetable-system',
    ],
  },
  {
    id: 'enterprise',
    label: 'Enterprise & Business',
    slugs: [
      'hotel-management-system',
      'hospital-management-system',
      'payroll-system',
      'portal-pro',
    ],
  },
] as const;

export function HomePage() {
  usePageMeta({
    title: 'Brainbench Technology – Enterprise Software, Solutions, Infrastructure, Academy & Hub',
    description:
      'Brainbench Technology delivers reliable software platforms, institutional portals, enterprise systems, IT infrastructure, Brainbench Academy, and Brainbench Hub.',
  });

  const { products, services, clients, articles, testimonials } = useSiteData();
  const [activeSuiteId, setActiveSuiteId] = useState<'core' | 'verification' | 'enterprise'>('core');
  const [activeDemoSlug, setActiveDemoSlug] = useState<string>('ultra-cbt');

  const activeSuite = SUITE_SETS.find((s) => s.id === activeSuiteId) ?? SUITE_SETS[0];
  const featuredCards = activeSuite.slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const activeDemoProduct =
    products.find((p) => p.slug === activeDemoSlug) ?? products[0];

  const verifiedClients = clients
    .filter((c) => c.verificationStatus === 'verified')
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const leadArticle = articles.find((a) => a.featured) ?? articles[0];
  const secondaryArticles = articles
    .filter((a) => a.id !== leadArticle?.id)
    .slice(0, 3);

  const credibilityHighlights = [
    {
      value: String(products.length),
      label: 'Software Platforms',
      Icon: Layers,
    },
    {
      value: '05',
      label: 'Industry Sectors',
      Icon: Building2,
    },
    {
      value: `0${services.length}`,
      label: 'Service Practices',
      Icon: Wrench,
    },
    {
      value: 'LAN & Cloud',
      label: 'Deployment Modes',
      Icon: Server,
    },
    {
      value: 'Mon–Fri',
      label: 'Support · 9–6 WAT',
      Icon: Clock,
    },
  ];

  return (
    <div className="bg-white">
      {/* =====================================================================
       * 1. FULL-WIDTH 5-SLIDE ROTATING HERO CAROUSEL
       * ===================================================================== */}
      <HomeHeroCarousel />

      {/* =====================================================================
       * 2. WHITE FEATURE-HIGHLIGHT STRIP (Directly Below Hero)
       * ===================================================================== */}
      <section className="bg-[#FAFBFD] pt-7 pb-6">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="bg-white border border-[#E6ECF4] rounded-[12px] shadow-[0_4px_24px_rgba(9,26,59,0.04)] px-4 sm:px-6 py-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-[#EAEFF6]">
              {FEATURE_STRIP_ITEMS.map(({ title, description, iconBg, Icon }) => (
                <div
                  key={title}
                  className="flex items-center gap-4 lg:px-6 first:lg:pl-2 last:lg:pr-2"
                >
                  <div
                    className={`w-12 h-12 rounded-[10px] ${iconBg} text-white flex items-center justify-center shrink-0 shadow-[0_6px_16px_rgba(9,26,59,0.14)]`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-[14px] font-bold text-[#0A1E44] leading-snug">
                      {title}
                    </h2>
                    <p className="mt-0.5 text-[12.5px] text-[#56647B] leading-[1.45]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * 3. THE THREE SIDES OF BRAINBENCH: TECHNOLOGY · ACADEMY · HUB
       * ===================================================================== */}
      <section className="bg-white py-14 lg:py-18 border-b border-[#E6ECF4]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-[2px] bg-[#D61F2C]" aria-hidden="true" />
                <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#D61F2C]">
                  OUR THREE DIVISIONS
                </p>
              </div>
              <h2
                className="mt-2.5 font-extrabold text-[#0A1E44] tracking-[-0.025em] leading-[1.12] text-balance"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
              >
                Built around three interlocking pillars: Technology, Academy, and Hub.
              </h2>
            </div>
            <p className="text-[14.5px] text-[#526077] leading-relaxed max-w-md">
              We build enterprise systems, train practical technology talent, and run a solar-powered workspace at 54 Dalimore Street, Ado-Ekiti.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* 01. BRAINBENCH TECHNOLOGY (Primary Anchor Column) */}
            <article className="lg:col-span-6 bg-[#FAFBFD] border border-[#E2E8F2] rounded-[12px] overflow-hidden flex flex-col justify-between hover:border-[#C5D2E6] transition-colors">
              <div>
                <div className="p-6 sm:p-8 pb-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5A687E] font-medium">
                    <span className="font-mono font-bold text-[#0B4FD8]">01. BRAINBENCH TECHNOLOGY</span>
                    <span>Software · Infrastructure · Verification</span>
                  </div>
                  <h3 className="mt-3 text-[24px] sm:text-[28px] font-extrabold text-[#0A1E44] tracking-[-0.02em] leading-[1.18]">
                    Enterprise Software, Portals &amp; Campus Infrastructure
                  </h3>
                  <p className="mt-3 text-[14.5px] text-[#526077] leading-relaxed">
                    Proprietary suites—including ULTRA CBT, PORTAL PRO, LMS E-LIBRARY, O’Level Verification, Hospital, Hotel, and Payroll systems—backed by custom web engineering, structured campus LAN, CCTV, solar power, and verified hardware supply.
                  </p>
                </div>

                <div className="px-6 sm:px-8">
                  <div className="rounded-[8px] overflow-hidden border border-[#DCE4F0] bg-white">
                    <img
                      src={IMAGES.screenPortalPro}
                      alt="PORTAL PRO and Brainbench Technology software engineering suite"
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[16/10] object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[12.5px] font-medium text-[#5A687E]">
                  {products.length} Platforms · {services.length} Engineering Practices
                </p>
                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-white bg-[#09204A] hover:bg-[#0E2E68] rounded-[6px] transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Technology Aspect
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            {/* 02 & 03: ACADEMY & HUB STACKED RIGHT COLUMN */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              {/* 02. BRAINBENCH ACADEMY */}
              <article className="flex-1 bg-white border border-[#E2E8F2] rounded-[12px] overflow-hidden grid grid-cols-1 sm:grid-cols-12 hover:border-[#C5D2E6] transition-colors">
                <div className="sm:col-span-5 relative min-h-[200px] bg-[#061A3E]">
                  <img
                    src={IMAGES.academyTraining}
                    alt="Brainbench Academy cohorts training in Ado-Ekiti"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-left"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <p className="text-[12px] font-medium text-[#5A687E]">
                      <span className="font-mono font-bold text-[#D61F2C]">02. BRAINBENCH ACADEMY</span>
                      {' · '}
                      <span>Onsite &amp; Online</span>
                    </p>
                    <h3 className="mt-2 text-[21px] font-extrabold text-[#0A1E44] tracking-[-0.015em] leading-[1.2]">
                      Practical Tech Training &amp; Career Cohorts
                    </h3>
                    <p className="mt-2.5 text-[13.5px] text-[#526077] leading-relaxed">
                      Hands-on tracks in Front-End, Back-End, Mobile App Development, Data Analytics, Product Design, and Cyber Security—including World Bank-supported iDEAS Project cohorts.
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#EAEFF6] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[12px] text-[#5A687E]">
                      bbtechng.vercel.app
                    </span>
                    <a
                      href={COMPANY_INFO.academyDomain}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-[12.5px] font-semibold text-white bg-[#D61F2C] hover:bg-[#B81824] rounded-[6px] transition-colors whitespace-nowrap shrink-0"
                    >
                      Visit Academy
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>

              {/* 03. BRAINBENCH HUB */}
              <article className="flex-1 bg-[#061A3E] text-white border border-[#143060] rounded-[12px] overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-5 relative min-h-[200px] bg-[#04122B]">
                  <img
                    src={IMAGES.hubWorkspace}
                    alt="Brainbench Hub co-working desks and workspace at 54 Dalimore Street"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <p className="text-[12px] font-medium text-slate-300">
                      <span className="font-mono font-bold text-[#93C5FD]">03. BRAINBENCH HUB</span>
                      {' · '}
                      <span>54 Dalimore Street</span>
                    </p>
                    <h3 className="mt-2 text-[21px] font-extrabold text-white tracking-[-0.015em] leading-[1.2]">
                      Solar-Powered Co-Working &amp; Innovation Hub
                    </h3>
                    <p className="mt-2.5 text-[13.5px] text-slate-300 leading-relaxed">
                      Inverter-backed workspaces, high-speed connectivity, and training rooms where developers, founders, remote staff, and students work alongside active engineers.
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/12 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[12px] text-slate-300 tabular-nums">
                      Mon–Fri · 09:00–18:00 WAT
                    </span>
                    <Link
                      to="/hub"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-[12.5px] font-semibold text-[#061A3E] bg-white hover:bg-[#E2ECFA] rounded-[6px] transition-colors whitespace-nowrap shrink-0"
                    >
                      Explore &amp; Book Hub
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * 4. SPACIOUS OUR SOLUTIONS SHOWCASE + RIGHT DARK NAVY ECOSYSTEM PANEL
       *    + FULL-WIDTH VERIFIED CAPABILITIES STRIP
       * ===================================================================== */}
      <section className="bg-[#FAFBFD] pt-4 pb-16 lg:pb-20 border-b border-[#E6ECF4]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          {/* Clean Top Section Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-[2px] bg-[#D61F2C]" aria-hidden="true" />
                <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#D61F2C]">
                  OUR SOLUTIONS
                </p>
              </div>
              <h2 className="mt-2.5 text-[28px] sm:text-[36px] font-extrabold text-[#0A1E44] tracking-[-0.025em] leading-[1.12]">
                Software Solutions for Every Sector
              </h2>
              <p className="mt-2.5 text-[14.5px] sm:text-[15px] text-[#526077] leading-[1.6]">
                Explore real interfaces from Brainbench Technology’s flagship education, verification, hospitality, healthcare, and enterprise platforms.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Browse Brainbench software categories"
                className="inline-flex bg-white border border-[#DCE4F0] p-1 rounded-[8px] shadow-[0_2px_8px_rgba(9,26,59,0.03)]"
              >
                {SUITE_SETS.map((set) => {
                  const selected = set.id === activeSuiteId;
                  return (
                    <button
                      key={set.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveSuiteId(set.id)}
                      className={`px-3.5 py-2 text-[12px] font-bold rounded-[6px] transition-all cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-[#09204A] text-white shadow-xs'
                          : 'text-[#526077] hover:text-[#0A1E44]'
                      }`}
                    >
                      {set.label}
                    </button>
                  );
                })}
              </div>

              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-white bg-[#D61F2C] hover:bg-[#B81823] rounded-[8px] shadow-[0_6px_16px_rgba(214,31,44,0.22)] transition-colors whitespace-nowrap"
              >
                View All {products.length} Solutions
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Asymmetrical 9/3 Showcase: Spacious 2x2 Real Screenshot Cards + Right Dark Navy Ecosystem Panel */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
            {/* LEFT 9 COLUMNS: Spacious 2x2 Product Grid (Legible 16:10 Screenshots) */}
            <div className="xl:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-5">
              {featuredCards.map((product) => {
                const meta = SOLUTION_CARD_META[product.slug];
                const BadgeIcon = meta?.Icon ?? Layers;
                const badgeBg = meta?.badgeBg ?? 'bg-[#0B4FD8]';
                const title = meta?.shortTitle ?? product.name.toUpperCase();
                const sectorTag = meta?.sectorTag ?? product.category;
                const desc = meta?.shortDesc ?? product.tagline;

                return (
                  <article
                    key={product.slug}
                    className="group bg-white border border-[#E2E8F2] rounded-[12px] overflow-hidden shadow-[0_4px_20px_rgba(9,26,59,0.04)] hover:shadow-[0_14px_34px_rgba(9,26,59,0.1)] hover:border-[#C5D2E6] transition-all flex flex-col"
                  >
                    {/* Wide, Unclipped 16:10 Interface Preview */}
                    <Link
                      to={`/products/${product.slug}`}
                      className="block relative focus:outline-none"
                      aria-label={`Inspect ${product.name}`}
                    >
                      <SolutionCardPreview
                        slug={product.slug}
                        name={product.name}
                        screenshotUrl={product.screenshotUrl}
                      />
                    </Link>

                    {/* Card Details with Overlapping Accent Badge */}
                    <div className="px-5 pb-5 pt-0 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-end justify-between gap-3">
                          <div
                            className={`-mt-5 relative z-10 w-11 h-11 rounded-[9px] ${badgeBg} text-white flex items-center justify-center shadow-[0_6px_16px_rgba(9,26,59,0.2)] ring-2 ring-white shrink-0`}
                          >
                            <BadgeIcon className="w-5 h-5" />
                          </div>
                          <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5A687E] pt-2">
                            {sectorTag}
                          </span>
                        </div>

                        <h3 className="mt-3 text-[16px] font-extrabold tracking-[-0.01em] text-[#0A1E44] group-hover:text-[#0B4FD8] transition-colors">
                          <Link to={`/products/${product.slug}`}>{title}</Link>
                        </h3>
                        <p className="mt-1.5 text-[13.5px] text-[#526077] leading-[1.58]">
                          {desc}
                        </p>
                      </div>

                      <div className="mt-5 pt-3.5 border-t border-[#EDF1F7] flex items-center justify-between gap-3">
                        <Link
                          to={`/products/${product.slug}`}
                          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#0A1E44] group-hover:text-[#D61F2C] transition-colors"
                        >
                          Explore Solution
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                        <Link
                          to={`/contact?type=Product+Demo&product=${encodeURIComponent(product.name)}`}
                          className="text-[12px] font-semibold text-[#0B4FD8] hover:text-[#0738A1] transition-colors"
                        >
                          Request Demo
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* RIGHT 3 COLUMNS: Full-Height Dark Navy "Complete Solution Ecosystem" Panel */}
            <aside className="xl:col-span-3 relative rounded-[12px] overflow-hidden bg-gradient-to-b from-[#061A3E] via-[#092454] to-[#041230] text-white p-7 sm:p-8 flex flex-col justify-between shadow-[0_14px_38px_rgba(6,22,56,0.18)] min-h-[380px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-10 w-72 h-72 rounded-full bg-[#1D63D5]/25 blur-3xl"
              />

              <div className="relative z-10">
                <div className="mb-5">
                  <BrandMark inverted size="sm" />
                </div>
                <p className="text-[10.5px] font-bold tracking-[0.15em] uppercase text-[#93C5FD]">
                  UNIFIED ARCHITECTURE
                </p>
                <h3 className="mt-2 text-[24px] sm:text-[26px] font-extrabold tracking-[-0.02em] leading-[1.18] text-white">
                  Complete Solution Ecosystem
                </h3>
                <span className="block w-8 h-[3px] bg-[#E11D2E] mt-3.5 mb-5" />
                <p className="text-[13.5px] text-slate-200/90 leading-[1.68]">
                  Integrated software, structured campus networking, hybrid solar power, and hands-on technical training delivered under one engineering roof.
                </p>

                <ul className="mt-6 pt-5 border-t border-white/12 space-y-3 text-[13px]">
                  <li>
                    <Link
                      to="/products"
                      className="group flex items-center justify-between text-slate-200 hover:text-white transition-colors"
                    >
                      <span>All {products.length} Software Products</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#93C5FD] group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/products/election-ultra"
                      className="group flex items-center justify-between text-slate-200 hover:text-white transition-colors"
                    >
                      <span>Election Ultra E-Voting</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#93C5FD] group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/products/library-management-system"
                      className="group flex items-center justify-between text-slate-200 hover:text-white transition-colors"
                    >
                      <span>Library &amp; E-Timetable</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#93C5FD] group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/services"
                      className="group flex items-center justify-between text-slate-200 hover:text-white transition-colors"
                    >
                      <span>Networking, Solar &amp; Hardware</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#93C5FD] group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </li>
                  <li>
                    <a
                      href={COMPANY_INFO.academyDomain}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between text-slate-200 hover:text-white transition-colors"
                    >
                      <span>Brainbench Academy Portal</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#93C5FD] group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  </li>
                </ul>
              </div>

              <div
                aria-hidden="true"
                className="relative z-10 mt-6 -mx-7 -mb-7 sm:-mx-8 sm:-mb-8 h-[185px] overflow-hidden"
              >
                <svg
                  viewBox="0 0 320 190"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full opacity-80"
                >
                  <g stroke="#3B82F6" strokeOpacity="0.34" strokeWidth="1">
                    <line x1="18" y1="150" x2="78" y2="92" />
                    <line x1="78" y1="92" x2="148" y2="128" />
                    <line x1="148" y1="128" x2="226" y2="68" />
                    <line x1="226" y1="68" x2="302" y2="112" />
                    <line x1="78" y1="92" x2="132" y2="42" />
                    <line x1="132" y1="42" x2="226" y2="68" />
                    <line x1="132" y1="42" x2="262" y2="26" />
                    <line x1="262" y1="26" x2="226" y2="68" />
                    <line x1="262" y1="26" x2="302" y2="112" />
                    <line x1="18" y1="150" x2="104" y2="176" />
                    <line x1="104" y1="176" x2="148" y2="128" />
                    <line x1="148" y1="128" x2="208" y2="168" />
                    <line x1="208" y1="168" x2="302" y2="112" />
                    <line x1="208" y1="168" x2="226" y2="68" />
                    <line x1="78" y1="92" x2="24" y2="56" />
                    <line x1="24" y1="56" x2="132" y2="42" />
                  </g>
                  <g fill="#93C5FD">
                    <circle cx="18" cy="150" r="2.5" opacity="0.7" />
                    <circle cx="24" cy="56" r="2" opacity="0.55" />
                    <circle cx="78" cy="92" r="3" />
                    <circle cx="132" cy="42" r="2.5" opacity="0.8" />
                    <circle cx="148" cy="128" r="3.5" fill="#BFDBFE" />
                    <circle cx="104" cy="176" r="2.2" opacity="0.6" />
                    <circle cx="226" cy="68" r="3.5" fill="#E0F2FE" />
                    <circle cx="262" cy="26" r="2.5" opacity="0.75" />
                    <circle cx="208" cy="168" r="2.8" opacity="0.85" />
                    <circle cx="302" cy="112" r="3" opacity="0.8" />
                  </g>
                  <circle cx="226" cy="68" r="9" stroke="#60A5FA" strokeOpacity="0.35" strokeWidth="1" />
                  <circle cx="148" cy="128" r="8" stroke="#60A5FA" strokeOpacity="0.3" strokeWidth="1" />
                </svg>
              </div>
            </aside>
          </div>

          {/* Full-Width 5-Column Verified Capabilities Bar */}
          <div className="mt-6 bg-white border border-[#E6ECF4] rounded-[12px] shadow-[0_4px_24px_rgba(9,26,59,0.04)] px-4 sm:px-6 py-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-5 lg:gap-y-0 lg:divide-x divide-[#EAEFF6]">
              {credibilityHighlights.map(({ value, label, Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-3.5 lg:px-6 first:lg:pl-2 last:lg:pr-2"
                >
                  <div className="w-11 h-11 rounded-full bg-[#EEF3FB] text-[#0A224E] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[18px] sm:text-[20px] font-extrabold text-[#0A1E44] tracking-[-0.02em] leading-tight">
                      {value}
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-[#5A687E] leading-tight">
                      {label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * 4. VERIFIED CLIENT CREDIBILITY SECTION
       * ===================================================================== */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E6ECF4]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#D61F2C]">
                CLIENT SHOWCASE
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold text-[#0A1E44] tracking-[-0.025em] leading-[1.15]">
                Trusted by Institutions. Built for Real-World Impact.
              </h2>
              <p className="mt-3 text-[15px] text-[#526077] leading-relaxed">
                Every organisation listed here reflects verified Brainbench software, web, or training engagements with direct official website links.
              </p>
            </div>
            <Link
              to="/solutions#client-showcase"
              className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#0A1E44] hover:text-[#D61F2C] transition-colors whitespace-nowrap"
            >
              View Full Client Showcase
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {verifiedClients.map((client, idx) => (
              <article
                key={client.id}
                className={`bg-[#FAFBFD] border border-[#E6ECF4] rounded-[12px] p-6 sm:p-7 flex flex-col justify-between hover:border-[#CCD7E8] hover:shadow-[0_10px_24px_rgba(9,26,59,0.06)] transition-all ${
                  verifiedClients.length % 2 === 1 && idx === 0 ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      {client.logoUrl ? (
                        <img
                          src={client.logoUrl}
                          alt={`${client.name} logo`}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-[8px] object-contain bg-white border border-[#E6ECF4] p-1.5"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-[8px] bg-[#0A224E] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                          {client.name
                            .split(/\s+/)
                            .filter(Boolean)
                            .slice(0, 2)
                            .map((w) => w[0])
                            .join('')
                            .toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B4FD8]">
                          {client.industryCategory}
                        </p>
                        <h3 className="text-[18px] font-bold text-[#0A1E44] leading-snug">
                          {client.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-[12px] font-semibold text-[#D61F2C]">
                    Solution Deployed: {client.solutionDeployed}
                  </p>
                  <p className="mt-2 text-[14px] text-[#526077] leading-relaxed">
                    {client.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6ECF4] flex flex-wrap items-center justify-between gap-3">
                  {client.caseStudySlug ? (
                    <Link
                      to={`/projects/${client.caseStudySlug}`}
                      className="text-[12px] font-semibold text-[#0B4FD8] hover:text-[#0738A1] transition-colors"
                    >
                      Read Case Study →
                    </Link>
                  ) : (
                    <span className="text-[12px] font-medium text-[#64748B]">
                      Verified Deployment
                    </span>
                  )}
                  {client.officialUrl && (
                    <a
                      href={client.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-bold text-[#0A1E44] bg-white border border-[#D7E0EE] hover:border-[#0A224E] hover:text-[#0B4FD8] rounded-[6px] transition-colors"
                    >
                      Visit Website
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {testimonials.length > 0 && (
            <div className="mt-10 pt-10 border-t border-[#E6ECF4] grid grid-cols-1 lg:grid-cols-2 gap-6">
              {testimonials.slice(0, 2).map((item) => (
                <blockquote
                  key={item.id}
                  className="bg-white border border-[#E6ECF4] rounded-[12px] p-6"
                >
                  <p className="text-[15px] text-[#0A1E44] leading-relaxed font-medium">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-4 text-[12px] font-semibold text-[#5A687E]">
                    {item.authorName} — {item.role}, {item.organization}
                  </footer>
                </blockquote>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
       * 5. INTERACTIVE SOFTWARE EXPLORER (All 10 Brainbench Platforms)
       * ===================================================================== */}
      <section className="bg-[#06183A] text-white py-18 lg:py-22 border-b border-[#163060]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/12">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#93C5FD]">
                INTERACTIVE PRODUCT WALKTHROUGH · {products.length} PLATFORMS
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold text-white tracking-[-0.025em] leading-[1.15]">
                Explore Brainbench Software Interfaces Live
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/15 rounded-[6px] transition-colors"
              >
                Full Product Catalogue
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact?type=Product+Demo"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-white bg-[#D61F2C] hover:bg-[#B81824] rounded-[6px] transition-colors"
              >
                Request a Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* All Platforms Selector Tabs */}
          <div
            role="tablist"
            aria-label="Inspect Brainbench Software Platforms"
            className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2"
          >
            {products.slice(0, 12).map((prod) => {
              const selected = prod.slug === activeDemoProduct?.slug;
              return (
                <button
                  key={prod.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveDemoSlug(prod.slug)}
                  className={`px-3.5 py-2.5 rounded-[7px] text-left transition-all cursor-pointer border ${
                    selected
                      ? 'bg-[#0F2C63] border-[#3B82F6] text-white shadow-sm'
                      : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#93C5FD]/85 truncate">
                    {prod.industryCategory.split(' ')[0]}
                  </span>
                  <span className="block text-[12.5px] font-bold mt-0.5 truncate">
                    {prod.name}
                  </span>
                </button>
              );
            })}
          </div>

          {activeDemoProduct && (
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-5">
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.1em] text-[#FCA5A5]">
                    {activeDemoProduct.category}
                  </span>
                  <h3 className="mt-1.5 text-2xl font-extrabold text-white">
                    {activeDemoProduct.name}
                  </h3>
                  <p className="mt-3 text-[14px] text-slate-300 leading-relaxed">
                    {activeDemoProduct.overview}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/12">
                  {activeDemoProduct.deploymentModels.map((dep) => (
                    <div
                      key={dep.mode}
                      className="rounded-[8px] bg-white/[0.04] border border-white/10 p-3.5"
                    >
                      <p className="text-[12.5px] font-bold text-white">{dep.mode}</p>
                      <p className="mt-1 text-[12px] text-slate-300 leading-relaxed">
                        {dep.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/products/${activeDemoProduct.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold text-white bg-[#1D63D5] hover:bg-[#1552B8] rounded-[6px] transition-colors"
                  >
                    Open {activeDemoProduct.name} Page
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  {activeDemoProduct.externalUrl && (
                    <a
                      href={activeDemoProduct.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-3 text-[13px] font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-[6px] transition-colors"
                    >
                      Visit Live Site
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-8">
                <ProductInteractiveDemo
                  productSlug={activeDemoProduct.demoKey ?? activeDemoProduct.slug}
                  screenshotUrl={activeDemoProduct.screenshotUrl}
                  productName={activeDemoProduct.name}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
       * 6. INTEGRATED SERVICES & INFRASTRUCTURE ARCHITECTURE
       * ===================================================================== */}
      <section className="bg-white py-18 lg:py-22 border-b border-[#E6ECF4]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-14 border-b border-[#E6ECF4]">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#D61F2C]">
                END-TO-END TECHNOLOGY SERVICES
              </p>
              <h2 className="mt-2.5 text-[28px] sm:text-[34px] font-extrabold text-[#0A1E44] tracking-[-0.025em] leading-[1.15]">
                Software backed by dependable power, networking, and local engineering support.
              </h2>
              <p className="mt-4 text-[15px] text-[#526077] leading-relaxed">
                Beyond software licences, Brainbench plans and installs structured campus LANs, solar/inverter backup systems, genuine ICT hardware, and hands-on staff training under one accountable engineering team.
              </p>
              <div className="mt-6">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold text-white bg-[#09204A] hover:bg-[#0E2E68] rounded-[6px] transition-colors"
                >
                  Explore All {services.length} Service Practices
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7 bg-[#FAFBFD] border border-[#E6ECF4] rounded-[12px] p-5 sm:p-6">
              <SystemTopologyDiagram />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group bg-[#FAFBFD] border border-[#E6ECF4] rounded-[10px] p-6 hover:bg-white hover:border-[#CCD7E8] hover:shadow-[0_10px_24px_rgba(9,26,59,0.06)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.1em] text-[#0B4FD8]">
                    <span>PRACTICE {service.index}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#D61F2C] transition-colors" />
                  </div>
                  <h3 className="mt-3 text-[18px] font-bold text-[#0A1E44] group-hover:text-[#0B4FD8] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] text-[#526077] leading-relaxed">
                    {service.summary}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-[#E6ECF4] text-[12px] font-medium text-[#64748B]">
                  {service.offerings
                    .slice(0, 2)
                    .map((o) => o.title)
                    .join(' · ')}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
       * 8. LATEST INSIGHTS & TECHNICAL BRIEFINGS
       * ===================================================================== */}
      <section className="bg-white py-18 lg:py-22 border-b border-[#E6ECF4]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#D61F2C]">
                NEWS &amp; INSIGHTS
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[32px] font-extrabold text-[#0A1E44] tracking-[-0.025em]">
                Technical briefings from Brainbench teams
              </h2>
            </div>
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0A1E44] hover:text-[#D61F2C] transition-colors whitespace-nowrap"
            >
              Read All Insights
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {leadArticle && (
              <article className="lg:col-span-7 bg-[#FAFBFD] border border-[#E6ECF4] rounded-[12px] overflow-hidden hover:border-[#CCD7E8] transition-colors">
                <Link to={`/insights/${leadArticle.slug}`} className="group block">
                  <img
                    src={leadArticle.image}
                    alt={leadArticle.title}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[16/9] object-cover"
                  />
                  <div className="p-6 sm:p-7">
                    <p className="text-[11.5px] font-semibold text-[#5A687E]">
                      <span className="text-[#0B4FD8] font-bold">{leadArticle.category}</span>
                      {' · '}
                      {leadArticle.publishedDate}
                      {' · '}
                      {leadArticle.readTime}
                    </p>
                    <h3 className="mt-2 text-[22px] sm:text-[24px] font-bold text-[#0A1E44] group-hover:text-[#0B4FD8] transition-colors leading-snug">
                      {leadArticle.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] text-[#526077] leading-relaxed">
                      {leadArticle.excerpt}
                    </p>
                  </div>
                </Link>
              </article>
            )}

            <div className="lg:col-span-5 space-y-4">
              {secondaryArticles.map((art) => (
                <article
                  key={art.id}
                  className="bg-[#FAFBFD] border border-[#E6ECF4] rounded-[10px] p-5 hover:bg-white hover:border-[#CCD7E8] transition-all"
                >
                  <p className="text-[11px] font-semibold text-[#5A687E]">
                    <span className="text-[#0B4FD8] font-bold">{art.category}</span>
                    {' · '}
                    {art.publishedDate}
                    {' · '}
                    {art.readTime}
                  </p>
                  <h3 className="mt-1.5 text-[16px] font-bold text-[#0A1E44] leading-snug">
                    <Link
                      to={`/insights/${art.slug}`}
                      className="hover:text-[#0B4FD8] transition-colors"
                    >
                      {art.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[#526077] leading-relaxed line-clamp-2">
                    {art.excerpt}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * 9. CLOSING ENTERPRISE CONSULTATION BAND
       * ===================================================================== */}
      <section className="bg-gradient-to-r from-[#041434] via-[#092356] to-[#04163A] text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-[#E11D2E]" />
              <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#93C5FD]">
                READY TO DEPLOY WITH BRAINBENCH?
              </span>
            </div>
            <h2 className="text-[28px] sm:text-[38px] font-extrabold text-white tracking-[-0.025em] leading-[1.12]">
              Speak directly with the engineering team that builds and supports your platform.
            </h2>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3.5">
            <Link
              to="/contact?type=Product+Demo"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-[13.5px] font-semibold text-white bg-[#D61F2C] hover:bg-[#B81824] rounded-[6px] shadow-[0_8px_22px_rgba(214,31,44,0.3)] transition-colors whitespace-nowrap"
            >
              Request a Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-[13.5px] font-semibold text-white border border-white/40 hover:border-white hover:bg-white/10 rounded-[6px] transition-colors whitespace-nowrap"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
