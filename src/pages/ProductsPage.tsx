import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ExternalLink, Search } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteData } from '../context/SiteDataContext';
import { ProductInteractiveDemo } from '../components/ProductInteractiveDemo';
import { SolutionIndustryCategory } from '../types/content';

const INDUSTRY_FILTERS: ('All' | SolutionIndustryCategory)[] = [
  'All',
  'Education Technology',
  'Healthcare Technology',
  'Hospitality Technology',
  'Enterprise & Business Management',
  'Digital Platforms & Institutional Systems',
];

export function ProductsPage() {
  usePageMeta({
    title: 'Software Product Catalogue',
    description:
      'Complete catalogue of Brainbench Technology’s 11 enterprise software platforms: ULTRA CBT, PORTAL PRO, LMS E-LIBRARY, Election Ultra, Hotel Management, Hospital Management, Result Verification, O’Level Verification, Payroll, Library Management, and E-Timetable.',
  });

  const { products } = useSiteData();
  const [selectedIndustry, setSelectedIndustry] = useState<'All' | SolutionIndustryCategory>('All');
  const [query, setQuery] = useState('');
  const [previewSlug, setPreviewSlug] = useState<string>(products[0]?.slug ?? 'ultra-cbt');

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesIndustry =
        selectedIndustry === 'All' || p.industryCategory === selectedIndustry;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.industryCategory.toLowerCase().includes(q) ||
        p.overview.toLowerCase().includes(q);
      return matchesIndustry && matchesQuery;
    });
  }, [products, selectedIndustry, query]);

  const activePreview =
    filteredProducts.find((p) => p.slug === previewSlug) ??
    filteredProducts[0] ??
    products[0];

  return (
    <div>
      {/* Dark Architectural Catalogue Manifesto + Filter Controls */}
      <section className="bg-[#071120] text-white border-b border-[#1C2E4A] py-16 lg:py-22">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-12 border-b border-[#1C2E4A]">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs text-[#93C5FD] mb-4">
                CENTRAL SOFTWARE CATALOGUE · {products.length} ENTERPRISE PLATFORMS
              </p>
              <h1
                className="font-bold text-white tracking-[-0.035em] leading-[1.04]"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 4rem)' }}
              >
                Complete software catalogue built for institutional reliability.
              </h1>
            </div>
            <div className="lg:col-span-4 space-y-4">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Filter across all five industry domains, inspect live interactive interfaces, and open dedicated landing pages for full implementation specifications.
              </p>
              <Link
                to="/solutions"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93C5FD] hover:text-white"
              >
                View Solutions &amp; Client Showcase <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Search & Industry Filter Rail */}
          <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {INDUSTRY_FILTERS.map((cat) => {
                const active = selectedIndustry === cat;
                const count =
                  cat === 'All'
                    ? products.length
                    : products.filter((p) => p.industryCategory === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedIndustry(cat)}
                    className={`px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0B4FD8] text-white'
                        : 'bg-[#0D1B30] text-slate-300 border border-[#1C2E4A] hover:text-white'
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products or sectors..."
                className="w-full pl-10 pr-4 py-2 text-xs bg-[#0D1B30] border border-[#1C2E4A] text-white placeholder:text-slate-500"
              />
            </div>
          </div>

          {/* Master Product Comparison Ledger */}
          <div className="mt-8 overflow-x-auto border border-[#1C2E4A]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#0D1B30] font-mono text-[11px] text-slate-400 border-b border-[#1C2E4A]">
                <tr>
                  <th className="py-3.5 px-5 font-medium">PRODUCT</th>
                  <th className="py-3.5 px-4 font-medium">INDUSTRY CATEGORY</th>
                  <th className="py-3.5 px-4 font-medium">DEPLOYMENT MODELS</th>
                  <th className="py-3.5 px-5 text-right font-medium">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C2E4A]">
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-10 px-5 text-center text-slate-400">
                      No software products match your current filter. Clear search or switch industry category.
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((p) => {
                    const isPreviewed = activePreview?.slug === p.slug;
                    return (
                      <tr
                        key={p.id}
                        className={`transition-colors ${
                          isPreviewed ? 'bg-[#0E203D]' : 'hover:bg-[#0D1B30]/70'
                        }`}
                      >
                        <td className="py-4 px-5">
                          <p className="font-bold text-white">{p.name}</p>
                          <p className="text-xs text-slate-400 mt-0.5">{p.category}</p>
                        </td>
                        <td className="py-4 px-4 font-mono text-xs text-[#93C5FD]">
                          {p.industryCategory}
                        </td>
                        <td className="py-4 px-4 font-mono text-xs text-slate-400">
                          {p.deploymentModels.map((d) => d.mode).join(' · ')}
                        </td>
                        <td className="py-4 px-5 text-right whitespace-nowrap space-x-4">
                          <button
                            type="button"
                            onClick={() => setPreviewSlug(p.slug)}
                            className="text-xs font-mono text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
                          >
                            {isPreviewed ? 'Inspecting ↓' : 'Preview UI'}
                          </button>
                          {p.externalUrl && (
                            <a
                              href={p.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:text-white"
                            >
                              Live App <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          <Link
                            to={`/products/${p.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#93C5FD] hover:text-white"
                          >
                            Landing Page <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Interactive Live Workbench for Currently Selected Catalogue Product */}
      {activePreview && (
        <section className="bg-[#FAF9F6] py-16 lg:py-20 border-b border-[#E2E6ED]">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <p className="font-mono text-xs text-[#C81E2B]">
                  INTERACTIVE WORKSPACE · {activePreview.industryCategory.toUpperCase()}
                </p>
                <h2 className="text-3xl font-bold text-[#09111E] tracking-tight mt-1.5">
                  {activePreview.name}
                </h2>
                <p className="text-sm text-[#435066] mt-2 max-w-2xl leading-relaxed">
                  {activePreview.tagline}
                </p>
              </div>
              <Link
                to={`/products/${activePreview.slug}`}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#09111E] hover:bg-[#0B4FD8] rounded-[3px] transition-colors whitespace-nowrap self-start lg:self-auto"
              >
                Full {activePreview.name} Specification &amp; Demo Form <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <ProductInteractiveDemo
              productSlug={activePreview.demoKey ?? activePreview.slug}
              screenshotUrl={activePreview.screenshotUrl}
              productName={activePreview.name}
            />
          </div>
        </section>
      )}

      {/* Detailed Editorial Index of Filtered Products (Alternating Hairline Rows, Zero Card Soup) */}
      <section className="bg-white divide-y divide-[#E2E6ED] border-b border-[#E2E6ED]">
        {filteredProducts.map((product, idx) => (
          <div key={product.id} className="max-w-[1380px] mx-auto px-5 sm:px-8 py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs text-[#0B4FD8]">
                  {String(idx + 1).padStart(2, '0')} · {product.industryCategory}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#09111E] tracking-tight mt-2">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#09111E]">{product.category}</p>
                <p className="mt-3 text-sm text-[#435066] leading-relaxed">{product.overview}</p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/products/${product.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] transition-colors whitespace-nowrap"
                  >
                    Open Product Page <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to={`/products/${product.slug}#request-demo`}
                    className="text-xs font-semibold text-[#09111E] hover:text-[#0B4FD8]"
                  >
                    Request a Demo →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#E2E6ED] border border-[#E2E6ED]">
                {product.keyCapabilities.slice(0, 4).map((cap, cIdx) => (
                  <div key={cap.title} className="bg-white p-5">
                    <p className="font-mono text-[10px] text-slate-400">
                      CAPABILITY 0{cIdx + 1}
                    </p>
                    <h4 className="text-sm font-bold text-[#09111E] mt-1">{cap.title}</h4>
                    <p className="text-xs text-[#435066] mt-1.5 leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
