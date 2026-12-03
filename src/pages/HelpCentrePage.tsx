import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { COMPANY_INFO, HELP_ARTICLES } from '../data/brainbenchData';

const HELP_CATEGORIES = [
  'All Guides',
  'Products & Demos',
  'Services & Delivery',
  'Brainbench Academy',
  'Brainbench Hub',
  'Technical Support',
] as const;

export function HelpCentrePage() {
  usePageMeta({
    title: 'Help Centre & Documentation',
    description:
      'Operational guides, onboarding checklists, and technical support resources for Brainbench Technology products, services, Academy, and Hub.',
  });

  const [category, setCategory] = useState<string>('All Guides');
  const [query, setQuery] = useState('');

  const filtered = HELP_ARTICLES.filter((item) => {
    const matchesCat = category === 'All Guides' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.steps.some((s) => s.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <div>
      {/* Documentation Console Layout (Sidebar Rail + Indexed Guide List) */}
      <section className="bg-white border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#E2E6ED]">
          {/* Left Filter & Escalation Rail */}
          <aside className="lg:col-span-4 py-14 lg:pr-10 space-y-8">
            <div>
              <p className="font-mono text-xs text-[#0B4FD8] mb-3">HELP CENTRE &amp; DOCS</p>
              <h1 className="text-3xl font-bold text-[#09111E] tracking-[-0.03em] leading-tight">
                Operational guides &amp; client onboarding checklists.
              </h1>
              <p className="mt-3 text-sm text-[#435066] leading-relaxed">
                Structured preparation steps for software deployments, infrastructure site surveys, Academy cohorts, and direct technical support.
              </p>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search documentation..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#CBD5E1] focus:border-[#0B4FD8]"
              />
            </div>

            <div>
              <p className="font-mono text-[10px] text-slate-400 mb-2">SECTIONS</p>
              <nav className="border-t border-[#E2E6ED] divide-y divide-[#E2E6ED]">
                {HELP_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`w-full text-left py-3 px-2 text-sm font-medium transition-colors cursor-pointer ${
                      category === cat
                        ? 'text-[#0B4FD8] font-bold bg-[#F7F8FA]'
                        : 'text-[#435066] hover:text-[#09111E]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#E2E6ED] space-y-2 text-xs text-[#435066]">
              <p className="font-mono text-[#09111E] font-semibold">DIRECT SUPPORT DESK</p>
              <p className="font-mono tabular-nums">{COMPANY_INFO.phone}</p>
              <p>{COMPANY_INFO.hours}</p>
              <div className="pt-2 flex gap-4">
                <Link to="/faq" className="font-semibold text-[#0B4FD8] hover:underline">
                  FAQs →
                </Link>
                <Link to="/contact" className="font-semibold text-[#09111E] hover:underline">
                  Log Ticket →
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Documentation Stream */}
          <div className="lg:col-span-8 py-14 lg:pl-12 border-t lg:border-t-0 border-[#E2E6ED]">
            {filtered.length === 0 ? (
              <div className="py-16 text-center border border-[#E2E6ED]">
                <p className="text-base font-bold text-[#09111E]">No matching guides found</p>
                <p className="text-sm text-slate-500 mt-1">
                  Try another search keyword or contact our support desk directly.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#E2E6ED] border-t border-b border-[#E2E6ED]">
                {filtered.map((guide, gIdx) => (
                  <div key={guide.id} className="py-9">
                    <p className="font-mono text-[11px] text-[#0B4FD8]">
                      GUIDE 0{gIdx + 1} · {guide.category.toUpperCase()}
                    </p>
                    <h2 className="mt-2 text-xl sm:text-2xl font-bold text-[#09111E]">
                      {guide.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#435066] leading-relaxed">
                      {guide.summary}
                    </p>
                    <ol className="mt-5 space-y-2.5 text-sm text-[#09111E]">
                      {guide.steps.map((step, i) => (
                        <li key={step} className="flex items-start gap-3">
                          <span className="font-mono text-xs text-slate-400 pt-0.5 tabular-nums">
                            0{i + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#435066]">
                Need assistance with a live installation or software deployment?
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] whitespace-nowrap"
              >
                Reach Support Desk <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
