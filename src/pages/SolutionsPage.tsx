import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteData } from '../context/SiteDataContext';
import { IMAGES, SOLUTION_INDUSTRY_META } from '../data/brainbenchData';
import { ProductInteractiveDemo } from '../components/ProductInteractiveDemo';
import { SolutionIndustryCategory } from '../types/content';

function slugifySection(label: string) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function SolutionsPage() {
  usePageMeta({
    title: 'Enterprise Solutions & Client Showcase',
    description:
      'Explore Brainbench Technology’s complete multi-industry software portfolio across Education, Healthcare, Hospitality, Enterprise Management, and Digital Institutional Systems.',
  });

  const { products, clients } = useSiteData();

  const eduProducts = products.filter((p) => p.industryCategory === 'Education Technology');
  const healthProducts = products.filter((p) => p.industryCategory === 'Healthcare Technology');
  const hospitalityProducts = products.filter(
    (p) => p.industryCategory === 'Hospitality Technology'
  );
  const enterpriseProducts = products.filter(
    (p) => p.industryCategory === 'Enterprise & Business Management'
  );
  const institutionalProducts = products.filter(
    (p) => p.industryCategory === 'Digital Platforms & Institutional Systems'
  );

  const [activeEduSlug, setActiveEduSlug] = useState(eduProducts[0]?.slug ?? 'ultra-cbt');
  const [activeInstSlug, setActiveInstSlug] = useState(
    institutionalProducts[0]?.slug ?? 'result-verification-system'
  );

  const activeEdu = eduProducts.find((p) => p.slug === activeEduSlug) ?? eduProducts[0];
  const activeInst =
    institutionalProducts.find((p) => p.slug === activeInstSlug) ?? institutionalProducts[0];

  const verifiedClients = clients
    .filter((c) => c.verificationStatus === 'verified')
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const featuredVerified = verifiedClients.filter((c) => c.featured);
  const otherVerified = verifiedClients.filter((c) => !c.featured);
  const pendingSlots = clients
    .filter((c) => c.verificationStatus === 'slot-pending')
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const countByIndustry = (cat: SolutionIndustryCategory) =>
    products.filter((p) => p.industryCategory === cat).length;

  return (
    <div>
      {/* =====================================================================
       * 1. EXECUTIVE SOLUTIONS MASTHEAD + 5-SECTOR DIRECTORY INDEX
       * ===================================================================== */}
      <section className="bg-white border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#C81E2B] mb-4">
                INDUSTRY SOLUTIONS ARCHITECTURE · {products.length} SOFTWARE PLATFORMS
              </p>
              <h1
                className="font-bold text-[#09111E] tracking-[-0.035em] leading-[1.03]"
                style={{ fontSize: 'clamp(2.4rem, 4.6vw, 4.2rem)' }}
              >
                Enterprise software built for the real operating environments of five industries.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#435066] leading-relaxed max-w-2xl">
                Brainbench Technology develops and deploys sector-specific digital platforms—spanning universities and schools, hospitals, hotels, credential registries, and corporate finance teams—backed by local engineering, networking, and power expertise.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] transition-colors whitespace-nowrap"
                >
                  Open Complete Product Catalogue <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#client-showcase"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#09111E] hover:text-[#0B4FD8] whitespace-nowrap"
                >
                  Jump to Client Showcase ↓
                </a>
              </div>
            </div>

            {/* Exposed 5-Industry Specification Index */}
            <div className="lg:col-span-5 border border-[#E2E6ED] bg-[#F7F8FA] divide-y divide-[#E2E6ED]">
              {SOLUTION_INDUSTRY_META.map((sec) => (
                <a
                  key={sec.category}
                  href={`#${slugifySection(sec.category)}`}
                  className="group p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-white transition-colors"
                >
                  <div>
                    <p className="font-mono text-[11px] text-[#0B4FD8]">
                      SECTOR {sec.index} · {countByIndustry(sec.category)}{' '}
                      {countByIndustry(sec.category) === 1 ? 'PLATFORM' : 'PLATFORMS'}
                    </p>
                    <p className="text-sm font-bold text-[#09111E] group-hover:text-[#0B4FD8] mt-0.5">
                      {sec.category}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0B4FD8] shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * 2. SECTOR 01 — EDUCATION TECHNOLOGY (Dark Interactive Stage)
       * ===================================================================== */}
      <section
        id="education-technology"
        className="bg-[#071120] text-white py-20 lg:py-26 border-b border-[#1C2E4A]"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#1C2E4A]">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#93C5FD] mb-3">
                01 / EDUCATION TECHNOLOGY
              </p>
              <h2
                className="font-bold text-white tracking-[-0.03em] leading-[1.06]"
                style={{ fontSize: 'clamp(1.95rem, 3.4vw, 3.1rem)' }}
              >
                Examinations, institutional portals, e-learning, and library circulation.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-slate-300 leading-relaxed">
                Engineered for schools, colleges, polytechnics, and universities—supporting LAN-first local server operation inside computer labs alongside cloud portal access for students and parents.
              </p>
            </div>
          </div>

          {/* Sector Product Switcher */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#1C2E4A] divide-y sm:divide-y-0 sm:divide-x divide-[#1C2E4A]">
            {eduProducts.map((p) => {
              const selected = p.slug === activeEdu?.slug;
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setActiveEduSlug(p.slug)}
                  className={`p-5 text-left transition-colors cursor-pointer border-b-2 ${
                    selected
                      ? 'bg-[#0D1B30] border-[#0B4FD8] text-white'
                      : 'border-transparent text-slate-400 hover:bg-[#0B172B] hover:text-slate-200'
                  }`}
                >
                  <p className="text-sm font-bold">{p.name}</p>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{p.category}</p>
                </button>
              );
            })}
          </div>

          {activeEdu && (
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-5">
                <p className="font-mono text-xs text-[#93C5FD]">{activeEdu.category}</p>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">{activeEdu.name}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{activeEdu.overview}</p>
                <ul className="border-t border-[#1C2E4A] pt-4 space-y-2.5 text-xs text-slate-300">
                  {activeEdu.keyCapabilities.map((c) => (
                    <li key={c.title} className="pb-2.5 border-b border-[#1C2E4A]">
                      <span className="font-semibold text-white block">{c.title}</span>
                      <span className="text-slate-400 mt-0.5 block">{c.description}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/products/${activeEdu.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] transition-colors whitespace-nowrap"
                >
                  Open {activeEdu.name} Landing Page <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="lg:col-span-8">
                <ProductInteractiveDemo
                  productSlug={activeEdu.demoKey ?? activeEdu.slug}
                  screenshotUrl={activeEdu.screenshotUrl}
                  productName={activeEdu.name}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
       * 3. SECTOR 02 — HEALTHCARE TECHNOLOGY (Edge-to-Edge Split + Live Console)
       * ===================================================================== */}
      <section
        id="healthcare-technology"
        className="bg-white border-b border-[#E2E6ED]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#E2E6ED]">
          <div className="lg:col-span-5 bg-[#071120] min-h-[280px] lg:min-h-[400px]">
            <img
              src={IMAGES.enterpriseDesk}
              alt="Clean modern clinical and institutional reception workstation"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <p className="font-mono text-xs text-[#C81E2B] mb-3">
              02 / HEALTHCARE TECHNOLOGY
            </p>
            <h2
              className="font-bold text-[#09111E] tracking-[-0.03em] leading-[1.08]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)' }}
            >
              Hospital Management System engineered for departmental clarity.
            </h2>
            {healthProducts.map((product) => (
              <div key={product.id} className="mt-4">
                <p className="text-sm sm:text-base text-[#435066] leading-relaxed max-w-2xl">
                  {product.overview}
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 border border-[#E2E6ED] divide-y sm:divide-y-0 sm:divide-x divide-[#E2E6ED]">
                  {product.keyCapabilities.slice(0, 2).map((cap) => (
                    <div key={cap.title} className="p-4 bg-[#F7F8FA]">
                      <p className="text-xs font-bold text-[#09111E]">{cap.title}</p>
                      <p className="text-xs text-[#435066] mt-1 leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/products/${product.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#09111E] hover:bg-[#0B4FD8] rounded-[3px] transition-colors whitespace-nowrap"
                  >
                    Explore {product.name} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/contact"
                    className="text-xs font-semibold text-[#0B4FD8] hover:text-[#0738A1]"
                  >
                    Request hospital walkthrough →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {healthProducts[0] && (
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-14">
            <p className="font-mono text-[11px] text-slate-500 mb-3">
              INTERACTIVE WORKSPACE PREVIEW · HOSPITAL MANAGEMENT SYSTEM
            </p>
            <ProductInteractiveDemo
              productSlug={healthProducts[0].demoKey ?? healthProducts[0].slug}
              screenshotUrl={healthProducts[0].screenshotUrl}
              productName={healthProducts[0].name}
            />
          </div>
        )}
      </section>

      {/* =====================================================================
       * 4. SECTOR 03 — HOSPITALITY TECHNOLOGY (Warm Paper Editorial Chapter)
       * ===================================================================== */}
      <section
        id="hospitality-technology"
        className="bg-[#FAF9F6] py-20 lg:py-24 border-b border-[#E2E6ED]"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          {hospitalityProducts.map((product) => (
            <div key={product.id} className="space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
                <div className="lg:col-span-6">
                  <p className="font-mono text-xs text-[#C81E2B] mb-3">
                    03 / HOSPITALITY TECHNOLOGY
                  </p>
                  <h2
                    className="font-bold text-[#09111E] tracking-[-0.03em] leading-[1.08]"
                    style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.9rem)' }}
                  >
                    {product.name} for accountable front-desk and revenue control.
                  </h2>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-sm sm:text-base text-[#435066] leading-relaxed">
                    {product.overview}
                  </p>
                  <div className="mt-5">
                    <Link
                      to={`/products/${product.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] transition-colors whitespace-nowrap"
                    >
                      Open {product.name} Product Page <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              <ProductInteractiveDemo
                productSlug={product.demoKey ?? product.slug}
                screenshotUrl={product.screenshotUrl}
                productName={product.name}
              />
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
       * 5. SECTOR 04 — ENTERPRISE & BUSINESS MANAGEMENT
       * ===================================================================== */}
      <section
        id="enterprise-business-management"
        className="bg-white py-20 lg:py-24 border-b border-[#E2E6ED]"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          {enterpriseProducts.map((product) => (
            <div key={product.id} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 space-y-5">
                <p className="font-mono text-xs text-[#0B4FD8]">
                  04 / ENTERPRISE &amp; BUSINESS MANAGEMENT
                </p>
                <h2 className="text-3xl font-bold text-[#09111E] tracking-tight">
                  {product.name}
                </h2>
                <p className="text-sm text-[#435066] leading-relaxed">{product.overview}</p>
                <dl className="border-t border-[#E2E6ED] divide-y divide-[#E2E6ED] text-xs">
                  {product.featuresAndBenefits.slice(0, 3).map((item) => (
                    <div key={item.feature} className="py-3">
                      <dt className="font-bold text-[#09111E]">{item.feature}</dt>
                      <dd className="text-[#435066] mt-0.5">{item.benefit}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  to={`/products/${product.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#09111E] hover:bg-[#0B4FD8] rounded-[3px] transition-colors whitespace-nowrap"
                >
                  Open {product.name} Details <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="lg:col-span-8">
                <ProductInteractiveDemo
                  productSlug={product.demoKey ?? product.slug}
                  screenshotUrl={product.screenshotUrl}
                  productName={product.name}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
       * 6. SECTOR 05 — DIGITAL PLATFORMS & INSTITUTIONAL SYSTEMS
       * ===================================================================== */}
      <section
        id="digital-platforms-institutional-systems"
        className="bg-[#0A1528] text-white py-20 lg:py-24 border-b border-[#1C2E4A]"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#1C2E4A]">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#93C5FD] mb-3">
                05 / DIGITAL PLATFORMS &amp; INSTITUTIONAL SYSTEMS
              </p>
              <h2
                className="font-bold text-white tracking-[-0.03em] leading-[1.06]"
                style={{ fontSize: 'clamp(1.9rem, 3.2vw, 3rem)' }}
              >
                Credential verification, O’Level screening, and institutional scheduling.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-slate-300 leading-relaxed">
                Dedicated registry and admissions verification tools safeguarding institutional integrity across Nigeria’s universities, polytechnics, colleges, and examination offices.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-[#1C2E4A] divide-y md:divide-y-0 md:divide-x divide-[#1C2E4A]">
            {institutionalProducts.map((p) => {
              const selected = p.slug === activeInst?.slug;
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setActiveInstSlug(p.slug)}
                  className={`p-5 text-left transition-colors cursor-pointer border-b-2 ${
                    selected
                      ? 'bg-[#0F203D] border-[#0B4FD8] text-white'
                      : 'border-transparent text-slate-400 hover:bg-[#0D1A33] hover:text-slate-200'
                  }`}
                >
                  <p className="text-sm font-bold">{p.name}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{p.category}</p>
                </button>
              );
            })}
          </div>

          {activeInst && (
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-5">
                <p className="font-mono text-xs text-[#93C5FD]">{activeInst.category}</p>
                <h3 className="text-2xl font-bold text-white">{activeInst.name}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{activeInst.overview}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/products/${activeInst.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] transition-colors whitespace-nowrap"
                  >
                    Explore {activeInst.name} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  {activeInst.externalUrl && (
                    <a
                      href={activeInst.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-white border border-white/25 hover:bg-white/10 rounded-[3px] transition-colors whitespace-nowrap"
                    >
                      Visit Live Site <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
              <div className="lg:col-span-8">
                <ProductInteractiveDemo
                  productSlug={activeInst.demoKey ?? activeInst.slug}
                  screenshotUrl={activeInst.screenshotUrl}
                  productName={activeInst.name}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
       * 7. CLIENT SHOWCASE — CRITICAL REQUIREMENT
       *    "Trusted by Institutions. Built for Real-World Impact."
       * ===================================================================== */}
      <section
        id="client-showcase"
        className="bg-white py-20 lg:py-28 border-b border-[#E2E6ED]"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#E2E6ED]">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs text-[#C81E2B] mb-3">
                INSTITUTIONAL CLIENT PORTFOLIO
              </p>
              <h2
                className="font-bold text-[#09111E] tracking-[-0.035em] leading-[1.06]"
                style={{ fontSize: 'clamp(2.05rem, 3.8vw, 3.4rem)' }}
              >
                Trusted by Institutions. Built for Real-World Impact.
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm text-[#435066] leading-relaxed">
                Every entry below reflects verified institutional deployments with official external links—never fabricated logos or unverified client claims.
              </p>
            </div>
          </div>

          {/* Featured Verified Client Implementation Stories (Editorial Split Plates) */}
          {featuredVerified.length > 0 && (
            <div className="divide-y divide-[#E2E6ED] border-b border-[#E2E6ED]">
              {featuredVerified.map((client, idx) => (
                <article
                  key={client.id}
                  className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
                >
                  <div
                    className={`lg:col-span-5 ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    } border border-[#E2E6ED] bg-[#071120] overflow-hidden`}
                  >
                    {client.projectImage ? (
                      <img
                        src={client.projectImage}
                        alt={`${client.name} — ${client.solutionDeployed}`}
                        referrerPolicy="no-referrer"
                        className="w-full aspect-[16/10] object-cover object-top"
                      />
                    ) : (
                      <div className="aspect-[16/10] p-8 flex flex-col justify-between text-white">
                        <span className="font-mono text-xs text-[#93C5FD]">
                          VERIFIED DEPLOYMENT
                        </span>
                        <p className="text-2xl font-bold">{client.name}</p>
                      </div>
                    )}
                  </div>

                  <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      {client.logoUrl ? (
                        <img
                          src={client.logoUrl}
                          alt={`${client.name} official logo`}
                          referrerPolicy="no-referrer"
                          className="h-10 w-auto object-contain"
                        />
                      ) : (
                        <div className="px-3 py-1.5 bg-[#071120] text-white font-mono text-xs font-bold tracking-wider">
                          {client.name
                            .split(/\s+/)
                            .slice(0, 2)
                            .map((w) => w[0])
                            .join('')
                            .toUpperCase()}
                        </div>
                      )}
                      <div className="flex items-center gap-1.5 font-mono text-xs text-[#0B4FD8]">
                        <ShieldCheck className="w-4 h-4" />
                        <span>VERIFIED CLIENT · {client.industryCategory.toUpperCase()}</span>
                      </div>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-[#09111E] tracking-tight">
                      {client.name}
                    </h3>
                    <p className="mt-2 font-mono text-xs text-[#C81E2B]">
                      SOLUTION DEPLOYED: {client.solutionDeployed}
                    </p>
                    <p className="mt-4 text-sm sm:text-base text-[#435066] leading-relaxed max-w-2xl">
                      {client.description}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-5">
                      {client.officialUrl && (
                        <a
                          href={client.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#09111E] hover:bg-[#0B4FD8] rounded-[3px] transition-colors whitespace-nowrap"
                        >
                          Visit Website <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {client.caseStudySlug && (
                        <Link
                          to={`/projects/${client.caseStudySlug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4FD8] hover:text-[#0738A1] whitespace-nowrap"
                        >
                          View Case Study <ArrowRight className="w-4 h-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Additional Verified Client Records (Structured Horizontal Portfolio Index) */}
          {otherVerified.length > 0 && (
            <div className="mt-10 border border-[#E2E6ED] divide-y divide-[#E2E6ED]">
              {otherVerified.map((client) => (
                <div
                  key={client.id}
                  className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:bg-[#F7F8FA] transition-colors"
                >
                  <div className="lg:col-span-4 flex items-center gap-4">
                    {client.logoUrl ? (
                      <img
                        src={client.logoUrl}
                        alt={`${client.name} official logo`}
                        referrerPolicy="no-referrer"
                        className="h-9 w-auto object-contain shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-[#071120] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                        {client.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h4 className="text-base font-bold text-[#09111E]">{client.name}</h4>
                      <p className="font-mono text-[11px] text-[#0B4FD8]">
                        {client.solutionDeployed}
                      </p>
                    </div>
                  </div>
                  <p className="lg:col-span-5 text-xs sm:text-sm text-[#435066] leading-relaxed">
                    {client.description}
                  </p>
                  <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-4">
                    {client.officialUrl && (
                      <a
                        href={client.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#09111E] hover:text-[#0B4FD8]"
                      >
                        Visit Website <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {client.caseStudySlug && (
                      <Link
                        to={`/projects/${client.caseStudySlug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B4FD8] hover:text-[#0738A1]"
                      >
                        Case Study <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Additional Sector Deployment Categories */}
          {pendingSlots.length > 0 && (
            <div className="mt-14">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2E6ED]">
                <div>
                  <p className="font-mono text-xs text-slate-500">
                    SECTOR DEPLOYMENT DIRECTORY
                  </p>
                  <h3 className="text-xl font-bold text-[#09111E] mt-1">
                    Additional Institutional &amp; Sector Deployments
                  </h3>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B4FD8] hover:text-[#0738A1] whitespace-nowrap"
                >
                  Request an Institutional Reference <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#E2E6ED] border-x border-b border-[#E2E6ED]">
                {pendingSlots.map((slot) => (
                  <div
                    key={slot.id}
                    className="bg-[#FAF9F6] p-6 sm:p-8 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <p className="font-mono text-[10px] text-[#C81E2B]">
                        {slot.industryCategory.toUpperCase()}
                      </p>
                      <h4 className="text-base font-bold text-[#09111E] mt-2">
                        {slot.solutionDeployed}
                      </h4>
                      <p className="mt-3 text-xs sm:text-sm text-[#435066] leading-relaxed">
                        {slot.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#E2E6ED] flex items-center justify-between text-xs">
                      <span className="font-mono text-slate-500">
                        Verified references shared upon enquiry
                      </span>
                      <Link
                        to="/contact"
                        className="font-semibold text-[#0B4FD8] hover:text-[#0738A1] whitespace-nowrap"
                      >
                        Request Reference →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Closing CTA Band */}
      <section className="bg-[#0B4FD8] text-white py-18">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-blue-200 mb-3">DEPLOYMENT CONSULTATION</p>
            <h2
              className="font-bold text-white tracking-[-0.03em] leading-[1.08]"
              style={{ fontSize: 'clamp(1.85rem, 3.3vw, 2.9rem)' }}
            >
              Evaluating software for your school, hospital, hotel, or institution?
            </h2>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-4 text-sm font-semibold text-[#09111E] bg-white hover:bg-slate-100 rounded-[3px] transition-colors whitespace-nowrap"
            >
              Request Guided Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
