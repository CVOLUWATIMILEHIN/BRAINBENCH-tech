import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteData } from '../context/SiteDataContext';

const PROJECT_CATEGORIES = [
  'All Projects',
  'Software Systems',
  'Web Platforms',
  'Networking & Solar',
  'Education Infrastructure',
] as const;

export function ProjectsPage() {
  usePageMeta({
    title: 'Case Studies & Deployments',
    description:
      'Verified software deployments, CBT centres, hybrid solar and LAN installations, web platforms, and digital skills programmes delivered by Brainbench Technology.',
  });

  const { projects } = useSiteData();
  const [filter, setFilter] = useState<string>('All Projects');

  const leadProject = projects[0];
  const filtered =
    filter === 'All Projects'
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div>
      {/* Curatorial Lead Feature Split */}
      {leadProject && (
        <section className="bg-[#071120] text-white border-b border-[#1C2E4A]">
          <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 px-5 sm:px-8 py-14 lg:py-20 lg:pr-12 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs text-[#93C5FD] mb-4">
                  CASE STUDIES &amp; DEPLOYMENTS · VERIFIED ARCHIVE
                </p>
                <h1
                  className="font-bold text-white tracking-[-0.035em] leading-[1.04]"
                  style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)' }}
                >
                  Documented delivery across software, power, and institutional training.
                </h1>
                <p className="mt-5 text-base text-slate-300 leading-relaxed">
                  Each profile documents verified Brainbench engineering architecture without fabricated statistics. Named client references are provided directly during procurement consultations.
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-[#1C2E4A]">
                <p className="font-mono text-[11px] text-slate-400 mb-1.5">FEATURED PROFILE</p>
                <Link
                  to={`/projects/${leadProject.slug}`}
                  className="group inline-flex items-center gap-2 text-lg font-bold text-white hover:text-[#93C5FD]"
                >
                  {leadProject.title} <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-[#1C2E4A]">
              {leadProject.image && (
                <img
                  src={leadProject.image}
                  alt={leadProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full min-h-[280px] lg:min-h-[480px] object-cover"
                />
              )}
            </div>
          </div>
        </section>
      )}

      {/* Filterable Structured Portfolio Index Table */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
            <h2 className="text-2xl font-bold text-[#09111E]">Complete Deployment Ledger</h2>
            <div className="flex flex-wrap border border-[#E2E6ED] bg-[#F7F8FA]">
              {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    filter === cat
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
            {filtered.map((project, idx) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-[#F7F8FA] px-3 -mx-3 transition-colors"
              >
                <div className="lg:col-span-1 font-mono text-xs text-slate-400 pt-1">
                  0{idx + 1}
                </div>
                <div className="lg:col-span-5">
                  <p className="font-mono text-[11px] text-[#0B4FD8]">
                    {project.category} · {project.engagementType}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-[#09111E] group-hover:text-[#0B4FD8] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#435066] leading-relaxed">
                    {project.overview}
                  </p>
                </div>
                <div className="lg:col-span-4 space-y-2 text-xs">
                  <p className="font-mono text-slate-400">SECTOR &amp; STACK</p>
                  <p className="font-semibold text-[#09111E]">{project.sector}</p>
                  <p className="text-[#435066]">{project.technologies.join(' · ')}</p>
                </div>
                <div className="lg:col-span-2 lg:text-right pt-1">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4FD8]">
                    Examine <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
