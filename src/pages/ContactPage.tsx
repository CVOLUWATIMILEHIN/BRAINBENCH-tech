import { ArrowUpRight, MessageSquare } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { COMPANY_INFO } from '../data/brainbenchData';
import { BrandMark } from '../components/BrandMark';
import { EnquiryForm } from '../components/EnquiryForm';

export function ContactPage() {
  usePageMeta({
    title: 'Contact Us',
    description:
      'Contact Brainbench Technology at 54 Dalimore Street, Ado-Ekiti, Nigeria. Request a product demo, project consultation, partnership, technical support, or WhatsApp assistance.',
  });

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-68px)] border-b border-[#E2E6ED]">
      {/* Left Half: Edge-to-Edge Dark Architectural Headquarters Coordinates */}
      <div className="lg:col-span-5 bg-[#071120] text-white px-5 sm:px-8 lg:px-14 py-14 lg:py-20 flex flex-col justify-between">
        <div>
          <div className="mb-7">
            <BrandMark inverted size="md" />
          </div>
          <p className="font-mono text-xs text-[#93C5FD] mb-4">
            CONTACT · BRAINBENCH TECHNOLOGY
          </p>
          <h1
            className="font-bold text-white tracking-[-0.035em] leading-[1.05]"
            style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.4rem)' }}
          >
            Start a direct technical conversation.
          </h1>
          <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
            Whether scoping a school portal rollout, CBT laboratory, solar and networking installation, corporate website, or Brainbench Academy cohort, reach our Ado-Ekiti team directly.
          </p>

          <dl className="mt-10 border-t border-[#1C2E4A] divide-y divide-[#1C2E4A] text-sm">
            <div className="py-5">
              <dt className="font-mono text-[11px] text-slate-400">HEADQUARTERS</dt>
              <dd className="text-white font-medium mt-1">{COMPANY_INFO.address}</dd>
            </div>
            <div className="py-5">
              <dt className="font-mono text-[11px] text-slate-400">TELEPHONE</dt>
              <dd className="mt-1">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono text-white hover:text-[#93C5FD] tabular-nums"
                >
                  {COMPANY_INFO.phone}
                </a>
              </dd>
            </div>
            <div className="py-5">
              <dt className="font-mono text-[11px] text-slate-400">EMAIL</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-mono text-white hover:text-[#93C5FD]"
                >
                  {COMPANY_INFO.email}
                </a>
              </dd>
            </div>
            <div className="py-5">
              <dt className="font-mono text-[11px] text-slate-400">OFFICE HOURS</dt>
              <dd className="text-slate-200 mt-1">{COMPANY_INFO.hours}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-10 pt-6 border-t border-[#1C2E4A] flex flex-wrap items-center gap-4">
          <a
            href={COMPANY_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Chat on WhatsApp
          </a>
          <a
            href={COMPANY_INFO.mapQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#93C5FD] hover:text-white whitespace-nowrap"
          >
            Directions on Google Maps <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Right Half: Crisp Architectural White Enquiry Workspace */}
      <div className="lg:col-span-7 bg-white px-5 sm:px-8 lg:px-14 py-14 lg:py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#C81E2B] mb-2">STRUCTURED ENQUIRY DESK</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#09111E] tracking-tight mb-2">
            Route your request to the right department.
          </h2>
          <p className="text-sm text-[#435066] mb-8">
            All enquiries receive a tracking reference and are logged directly in our team inbox.
          </p>
          <EnquiryForm
            defaultType="Business Enquiry"
            showTypeSelector
            showBudget
            submitLabel="Submit Enquiry"
          />
        </div>
      </div>
    </section>
  );
}
