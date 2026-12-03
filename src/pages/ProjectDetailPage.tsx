import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const { projects } = useSiteData();
  const project = projects.find((p) => p.slug === slug);

  usePageMeta({
    title: project ? project.title : 'Case Study Not Found',
    description: project ? project.overview : 'Brainbench Technology Case Studies.',
  });

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <div>
      {/* Top Monograph Banner */}
      <section className="bg-white border-b border-[#E2E6ED] py-14 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 hover:text-[#0B4FD8] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> ALL CASE STUDIES
          </Link>

          <p className="font-mono text-xs text-[#C81E2B]">
            {project.category} · {project.engagementType}
          </p>
          <h1
            className="mt-3 font-bold text-[#09111E] tracking-[-0.035em] leading-[1.06] max-w-4xl"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)' }}
          >
            {project.title}
          </h1>

          {project.image && (
            <div className="mt-10 border border-[#E2E6ED] bg-[#071120] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full aspect-[21/9] object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* 70/30 Accession Monograph Layout */}
      <section className="bg-white border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#E2E6ED]">
          {/* 70% Main Narrative */}
          <div className="lg:col-span-8 py-14 lg:pr-12 space-y-14">
            <div>
              <p className="font-mono text-xs text-[#0B4FD8] mb-2">01 · OVERVIEW</p>
              <p className="text-lg text-[#09111E] leading-relaxed">{project.overview}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-b border-[#E2E6ED] divide-y md:divide-y-0 md:divide-x divide-[#E2E6ED]">
              <div className="py-8 md:pr-8">
                <p className="font-mono text-xs text-[#C81E2B] mb-2">02 · THE CHALLENGE</p>
                <p className="text-sm sm:text-base text-[#435066] leading-relaxed">
                  {project.challenge}
                </p>
              </div>
              <div className="py-8 md:pl-8">
                <p className="font-mono text-xs text-[#0B4FD8] mb-2">03 · ENGINEERED SOLUTION</p>
                <p className="text-sm sm:text-base text-[#435066] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            <div>
              <p className="font-mono text-xs text-slate-500 mb-4">
                04 · IMPLEMENTATION DELIVERY SEQUENCE
              </p>
              <ol className="border-t border-[#E2E6ED] divide-y divide-[#E2E6ED]">
                {project.implementationPhases.map((phase, idx) => (
                  <li key={phase} className="py-4 flex items-start gap-4 text-sm sm:text-base text-[#09111E]">
                    <span className="font-mono text-xs text-[#0B4FD8] pt-1">0{idx + 1}</span>
                    <span>{phase}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-[#071120] text-white p-8">
              <p className="font-mono text-xs text-[#93C5FD] mb-4">05 · OPERATIONAL OUTCOMES</p>
              <ul className="space-y-3 text-sm sm:text-base text-slate-200">
                {project.outcomes.map((o, i) => (
                  <li key={o} className="flex gap-3">
                    <span className="font-mono text-xs text-[#93C5FD] pt-1">0{i + 1}</span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 30% Accession Metadata Rail */}
          <aside className="lg:col-span-4 py-14 lg:pl-10 border-t lg:border-t-0 border-[#E2E6ED]">
            <div className="lg:sticky lg:top-24 space-y-8">
              <dl className="divide-y divide-[#E2E6ED] border-t border-b border-[#E2E6ED] text-sm">
                <div className="py-4">
                  <dt className="font-mono text-[11px] text-slate-400">SECTOR</dt>
                  <dd className="font-semibold text-[#09111E] mt-1">{project.sector}</dd>
                </div>
                <div className="py-4">
                  <dt className="font-mono text-[11px] text-slate-400">ENGAGEMENT MODEL</dt>
                  <dd className="font-semibold text-[#09111E] mt-1">{project.engagementType}</dd>
                </div>
                <div className="py-4">
                  <dt className="font-mono text-[11px] text-slate-400">TECHNOLOGIES DEPLOYED</dt>
                  <dd className="mt-2 space-y-1.5 text-xs font-mono text-[#435066]">
                    {project.technologies.map((tech) => (
                      <div key={tech}>· {tech}</div>
                    ))}
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="font-mono text-[11px] text-slate-400">VERIFICATION NOTE</dt>
                  <dd className="text-xs text-[#435066] mt-1 leading-relaxed">
                    {project.verificationNote}
                  </dd>
                </div>
              </dl>

              <div>
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px]"
                >
                  Scope a Similar Deployment <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
