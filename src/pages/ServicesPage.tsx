import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteData } from '../context/SiteDataContext';
import { SystemTopologyDiagram } from '../components/SystemTopologyDiagram';

export function ServicesPage() {
  usePageMeta({
    title: 'Services',
    description:
      'Explore Brainbench Technology’s six practice areas: Software & Digital Systems, Web & Online Platforms, Networking & Installations, Tech Sales & Procurement, Education & Training, and Brainbench Hub.',
  });

  const { services } = useSiteData();

  return (
    <div>
      {/* Dark Architectural Blueprint Hero with Live SVG System Topology */}
      <section className="bg-[#071120] text-white border-b border-[#1C2E4A] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#93C5FD] mb-4">
              SERVICES · SIX INTEGRATED PRACTICES
            </p>
            <h1
              className="font-bold text-white tracking-[-0.035em] leading-[1.04]"
              style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)' }}
            >
              One accountable partner across software, power, networks, and training.
            </h1>
            <p className="mt-5 text-base text-slate-300 leading-relaxed">
              Every Brainbench service practice operates to unified engineering specifications—eliminating handover gaps between software teams, hardware vendors, network technicians, and solar electricians.
            </p>
            <div className="mt-7">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] whitespace-nowrap"
              >
                Scope a Project <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#1C2E4A] bg-[#0B172B] p-5 sm:p-7">
            <SystemTopologyDiagram dark />
          </div>
        </div>
      </section>

      {/* Full-Width Architectural Practice Ledger (Zero Generic Card Grids) */}
      <section className="bg-white border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 divide-y divide-[#E2E6ED]">
          {services.map((service) => (
            <div
              key={service.slug}
              className="py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-[#C81E2B]">PRACTICE {service.index}</p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#09111E] tracking-tight">
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[#0B4FD8] transition-colors"
                  >
                    {service.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm text-[#435066] leading-relaxed">
                  {service.positioning}
                </p>
                <div className="mt-5">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4FD8] hover:text-[#0738A1]"
                  >
                    Read full service specification <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border border-[#E2E6ED] bg-[#F7F8FA]">
                {service.offerings.map((off, oIdx) => (
                  <div
                    key={off.title}
                    className={`p-6 bg-white ${
                      oIdx % 2 === 1 ? 'sm:border-l border-[#E2E6ED]' : ''
                    } ${
                      oIdx >= 2
                        ? 'border-t border-[#E2E6ED]'
                        : oIdx === 1
                        ? 'border-t sm:border-t-0 border-[#E2E6ED]'
                        : ''
                    }`}
                  >
                    <p className="font-mono text-[10px] text-slate-400">0{oIdx + 1}</p>
                    <h3 className="text-sm font-bold text-[#09111E] mt-1">{off.title}</h3>
                    <p className="text-xs text-[#435066] mt-1.5 leading-relaxed">{off.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
