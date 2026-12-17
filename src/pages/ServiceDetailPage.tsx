import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { FaqAccordion } from '../components/FaqAccordion';
import { EnquiryForm } from '../components/EnquiryForm';
import { COMPANY_INFO } from '../data/brainbenchData';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const { services, projects } = useSiteData();
  const service = services.find((s) => s.slug === slug);

  usePageMeta({
    title: service ? service.title : 'Service Not Found',
    description: service ? service.summary : 'Brainbench Technology Services.',
  });

  if (!service) {
    return <NotFoundPage />;
  }

  const relatedProjects = projects.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );
  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <div>
      {/* Edge-to-Edge Split Header */}
      <section className="bg-white border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 px-5 sm:px-8 py-14 lg:py-20 lg:pr-12 flex flex-col justify-between">
            <div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 hover:text-[#0B4FD8] mb-8"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> ALL SERVICES
              </Link>
              <p className="font-mono text-xs text-[#C81E2B] mb-2">
                PRACTICE {service.index}
              </p>
              <h1
                className="font-bold text-[#09111E] tracking-[-0.035em] leading-[1.05]"
                style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.5rem)' }}
              >
                {service.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg font-medium text-[#09111E] leading-snug">
                {service.positioning}
              </p>
              <p className="mt-3 text-sm sm:text-base text-[#435066] leading-relaxed">
                {service.summary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#service-enquiry"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] whitespace-nowrap"
              >
                Request Consultation <ArrowRight className="w-4 h-4" />
              </a>
              {service.slug === 'education-training' && (
                <a
                  href={COMPANY_INFO.academyDomain}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#09111E] hover:text-[#0B4FD8] whitespace-nowrap"
                >
                  Visit Brainbench Academy ↗
                </a>
              )}
              {service.slug === 'brainbench-hub-workspace' && (
                <Link
                  to="/hub"
                  className="text-sm font-semibold text-[#09111E] hover:text-[#0B4FD8] whitespace-nowrap"
                >
                  Open Brainbench Hub →
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-[#E2E6ED] bg-[#071120]">
            {service.image && (
              <img
                src={service.image}
                alt={service.title}
                referrerPolicy="no-referrer"
                className="w-full h-full min-h-[280px] lg:min-h-[480px] object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Main Technical Dossier: Sticky Left Rail (4 cols) + Architectural Body (8 cols) */}
      <section className="bg-white border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#E2E6ED]">
          {/* Sticky Specification Rail */}
          <aside className="lg:col-span-4 py-14 lg:pr-10">
            <div className="lg:sticky lg:top-24 space-y-8">
              <div>
                <p className="font-mono text-[11px] text-[#0B4FD8] mb-3">TARGET ORGANISATIONS</p>
                <ul className="border-t border-[#E2E6ED] divide-y divide-[#E2E6ED] text-sm text-[#09111E]">
                  {service.targetAudience.map((aud, idx) => (
                    <li key={aud} className="py-3 flex gap-3">
                      <span className="font-mono text-xs text-slate-400">0{idx + 1}</span>
                      <span>{aud}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] text-slate-500 mb-3">MEASURABLE BENEFITS</p>
                <ul className="space-y-2.5 text-sm text-[#435066]">
                  {service.benefits.map((b) => (
                    <li key={b} className="leading-relaxed">
                      — {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-[#E2E6ED] text-xs text-slate-500 space-y-1">
                <p className="font-mono text-[#09111E] font-semibold">DIRECT PRACTICE DESK</p>
                <p>{COMPANY_INFO.phone}</p>
                <p>{COMPANY_INFO.email}</p>
              </div>
            </div>
          </aside>

          {/* Architectural Content Column */}
          <div className="lg:col-span-8 py-14 lg:pl-12 space-y-16 border-t lg:border-t-0 border-[#E2E6ED]">
            {/* Problems Solved */}
            <div>
              <p className="font-mono text-xs text-[#C81E2B] mb-2">OPERATIONAL CHALLENGES</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#09111E] tracking-tight mb-6">
                Problems this practice eliminates.
              </h2>
              <div className="border-t border-[#E2E6ED] divide-y divide-[#E2E6ED]">
                {service.problemsSolved.map((problem, idx) => (
                  <div key={problem} className="py-4 flex items-start gap-4 text-sm sm:text-base text-[#435066]">
                    <span className="font-mono text-xs text-[#C81E2B] pt-1">0{idx + 1}</span>
                    <span>{problem}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Scope of Offerings */}
            <div>
              <p className="font-mono text-xs text-[#0B4FD8] mb-2">DELIVERABLES</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#09111E] tracking-tight mb-6">
                What we deliver under {service.title}.
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#E2E6ED]">
                {service.offerings.map((off, idx) => (
                  <div
                    key={off.title}
                    className={`p-6 ${idx % 2 === 1 ? 'sm:border-l border-[#E2E6ED]' : ''} ${
                      idx >= 2
                        ? 'border-t border-[#E2E6ED]'
                        : idx === 1
                        ? 'border-t sm:border-t-0 border-[#E2E6ED]'
                        : ''
                    }`}
                  >
                    <p className="font-mono text-[10px] text-slate-400">SCOPE 0{idx + 1}</p>
                    <h3 className="mt-2 text-base font-bold text-[#09111E]">{off.title}</h3>
                    <p className="mt-2 text-sm text-[#435066] leading-relaxed">{off.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Implementation Sequence */}
            <div>
              <p className="font-mono text-xs text-[#0B4FD8] mb-2">IMPLEMENTATION PROCESS</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#09111E] tracking-tight mb-6">
                Four-stage commissioning discipline.
              </h2>
              <div className="border-t border-[#E2E6ED] divide-y divide-[#E2E6ED]">
                {service.process.map((step) => (
                  <div
                    key={step.step}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3"
                  >
                    <div className="sm:col-span-4">
                      <span className="font-mono text-xs text-[#0B4FD8] mr-2">
                        STEP {step.step}
                      </span>
                      <p className="text-base font-bold text-[#09111E] mt-0.5">{step.title}</p>
                    </div>
                    <p className="sm:col-span-8 text-sm text-[#435066] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Case Studies */}
            {relatedProjects.length > 0 && (
              <div>
                <p className="font-mono text-xs text-slate-500 mb-2">RELEVANT DEPLOYMENTS</p>
                <div className="border border-[#E2E6ED] divide-y divide-[#E2E6ED]">
                  {relatedProjects.map((proj) => (
                    <Link
                      key={proj.slug}
                      to={`/projects/${proj.slug}`}
                      className="group block p-6 hover:bg-[#F7F8FA] transition-colors"
                    >
                      <p className="font-mono text-[11px] text-[#0B4FD8]">
                        {proj.category} · {proj.sector}
                      </p>
                      <h3 className="mt-1.5 text-lg font-bold text-[#09111E] group-hover:text-[#0B4FD8]">
                        {proj.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#435066] leading-relaxed">
                        {proj.overview}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            <div>
              <p className="font-mono text-xs text-[#0B4FD8] mb-2">FREQUENTLY ASKED QUESTIONS</p>
              <FaqAccordion items={service.faqs} />
            </div>

            {/* Embedded Consultation Form */}
            <div id="service-enquiry" className="pt-4">
              <p className="font-mono text-xs text-[#C81E2B] mb-2">PROJECT CONSULTATION</p>
              <h2 className="text-2xl font-bold text-[#09111E] mb-6">
                Discuss {service.shortTitle} with our engineering team
              </h2>
              <div className="border border-[#E2E6ED] bg-[#F7F8FA] p-6 sm:p-8">
                <EnquiryForm
                  defaultType="Project Consultation"
                  defaultSubject={`Service: ${service.title}`}
                  showBudget
                  submitLabel="Request Service Consultation"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Services Horizontal Strip */}
      <section className="bg-[#F7F8FA]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E6ED] border-x border-[#E2E6ED]">
          {otherServices.map((s) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className="group p-5 bg-white hover:bg-[#F7F8FA] transition-colors"
            >
              <p className="font-mono text-[10px] text-slate-400">PRACTICE {s.index}</p>
              <p className="mt-1 text-sm font-bold text-[#09111E] group-hover:text-[#0B4FD8]">
                {s.shortTitle}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
