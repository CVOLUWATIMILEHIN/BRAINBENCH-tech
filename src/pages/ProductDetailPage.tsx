import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { ProductInteractiveDemo } from '../components/ProductInteractiveDemo';
import { FaqAccordion } from '../components/FaqAccordion';
import { EnquiryForm } from '../components/EnquiryForm';
import { NotFoundPage } from './NotFoundPage';
import { SolutionIndustryCategory } from '../types/content';

const INDUSTRY_THEMES: Record<
  SolutionIndustryCategory,
  {
    heroBg: string;
    heroText: string;
    heroSub: string;
    accentText: string;
    borderClass: string;
    isDark: boolean;
  }
> = {
  'Education Technology': {
    heroBg: 'bg-[#071120]',
    heroText: 'text-white',
    heroSub: 'text-slate-300',
    accentText: 'text-[#93C5FD]',
    borderClass: 'border-[#1C2E4A]',
    isDark: true,
  },
  'Healthcare Technology': {
    heroBg: 'bg-white',
    heroText: 'text-[#09111E]',
    heroSub: 'text-[#435066]',
    accentText: 'text-[#C81E2B]',
    borderClass: 'border-[#E2E6ED]',
    isDark: false,
  },
  'Hospitality Technology': {
    heroBg: 'bg-[#FAF9F6]',
    heroText: 'text-[#09111E]',
    heroSub: 'text-[#435066]',
    accentText: 'text-[#C81E2B]',
    borderClass: 'border-[#E2E6ED]',
    isDark: false,
  },
  'Enterprise & Business Management': {
    heroBg: 'bg-[#F7F8FA]',
    heroText: 'text-[#09111E]',
    heroSub: 'text-[#435066]',
    accentText: 'text-[#0B4FD8]',
    borderClass: 'border-[#E2E6ED]',
    isDark: false,
  },
  'Digital Platforms & Institutional Systems': {
    heroBg: 'bg-[#0A1528]',
    heroText: 'text-white',
    heroSub: 'text-slate-300',
    accentText: 'text-[#93C5FD]',
    borderClass: 'border-[#1C2E4A]',
    isDark: true,
  },
};

export function ProductDetailPage() {
  const { slug } = useParams();
  const { products } = useSiteData();
  const product = products.find((p) => p.slug === slug);

  usePageMeta({
    title: product ? `${product.name} – ${product.category}` : 'Product Not Found',
    description: product
      ? product.overview
      : 'Explore Brainbench Technology’s complete software portfolio.',
  });

  if (!product) {
    return <NotFoundPage />;
  }

  const theme = INDUSTRY_THEMES[product.industryCategory] ?? INDUSTRY_THEMES['Education Technology'];
  const isDarkHero = theme.isDark;
  const relatedProducts = products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) =>
      a.industryCategory === product.industryCategory
        ? -1
        : b.industryCategory === product.industryCategory
        ? 1
        : 0
    )
    .slice(0, 4);

  return (
    <div>
      {/* Bespoke Industry-Keyed Product Hero + Immediate Interactive Software Interface */}
      <section
        className={`${theme.heroBg} ${theme.heroText} border-b ${theme.borderClass} pt-12 pb-20 lg:pt-16 lg:pb-24`}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-4 mb-8 font-mono text-xs">
            <Link
              to="/products"
              className={`inline-flex items-center gap-1.5 ${
                isDarkHero ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-[#0B4FD8]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" /> PRODUCT CATALOGUE
            </Link>
            <span className={isDarkHero ? 'text-slate-600' : 'text-slate-300'}>/</span>
            <Link
              to="/solutions"
              className={
                isDarkHero ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-[#0B4FD8]'
              }
            >
              {product.industryCategory.toUpperCase()}
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-12">
            <div className="lg:col-span-7">
              <p className={`font-mono text-xs font-medium mb-3 ${theme.accentText}`}>
                {product.industryCategory.toUpperCase()} · {product.category.toUpperCase()}
              </p>
              <h1
                className="font-bold tracking-[-0.035em] leading-[1.03]"
                style={{ fontSize: 'clamp(2.4rem, 4.7vw, 4.15rem)' }}
              >
                {product.name}
              </h1>
              <p
                className={`mt-4 text-lg sm:text-xl font-medium leading-snug max-w-2xl ${theme.heroText}`}
              >
                {product.tagline}
              </p>
            </div>

            <div className="lg:col-span-5">
              <p className={`text-sm sm:text-base leading-relaxed ${theme.heroSub}`}>
                {product.overview}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="#request-demo"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] transition-colors whitespace-nowrap"
                >
                  Request a Demo <ArrowRight className="w-4 h-4" />
                </a>
                {product.externalUrl && (
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-[3px] border transition-colors whitespace-nowrap ${
                      isDarkHero
                        ? 'text-white border-white/30 hover:bg-white/10'
                        : 'text-[#09111E] border-[#CBD5E1] hover:border-[#09111E]'
                    }`}
                  >
                    Visit {product.name} <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <a
                  href="#live-workspace"
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap ${
                    isDarkHero
                      ? 'text-slate-200 hover:text-white'
                      : 'text-[#09111E] hover:text-[#0B4FD8]'
                  }`}
                >
                  Inspect interface below ↓
                </a>
              </div>
            </div>
          </div>

          {/* Primary Visual Anchor: Live Interactive Workspace or Official Screenshot */}
          <div id="live-workspace">
            <ProductInteractiveDemo
              productSlug={product.demoKey ?? product.slug}
              screenshotUrl={product.screenshotUrl}
              productName={product.name}
            />
          </div>

          {product.specificationNote && (
            <p
              className={`mt-5 text-xs font-mono ${
                isDarkHero ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              IMPLEMENTATION NOTE: {product.specificationNote}
            </p>
          )}
        </div>
      </section>

      {/* Core Capabilities — Border-Collapsed Hairline Grid */}
      <section className="bg-white py-20 border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#0B4FD8] mb-2">KEY CAPABILITIES</p>
              <h2 className="text-3xl font-bold text-[#09111E] tracking-tight">
                Structured workflows inside {product.name}.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-base text-[#435066] leading-relaxed">{product.positioning}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#E2E6ED] border border-[#E2E6ED]">
            {product.keyCapabilities.map((cap, idx) => (
              <div key={cap.title} className="bg-white p-7 sm:p-9">
                <p className="font-mono text-xs text-slate-400">MODULE 0{idx + 1}</p>
                <h3 className="mt-3 text-xl font-bold text-[#09111E]">{cap.title}</h3>
                <p className="mt-2.5 text-sm text-[#435066] leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features & Benefits + Target Users + Deployment Models */}
      <section className="bg-[#F7F8FA] py-20 border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#C81E2B] mb-2">BENEFITS &amp; OUTCOMES</p>
            <h2 className="text-3xl font-bold text-[#09111E] tracking-tight mb-8">
              How {product.name} removes daily operational friction.
            </h2>

            <div className="bg-white border border-[#E2E6ED] divide-y divide-[#E2E6ED]">
              {product.featuresAndBenefits.map((row) => (
                <div key={row.feature} className="p-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-5 text-sm font-bold text-[#09111E]">
                    {row.feature}
                  </div>
                  <div className="sm:col-span-7 text-sm text-[#435066] leading-relaxed">
                    {row.benefit}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-10">
            <div>
              <p className="font-mono text-xs text-[#0B4FD8] mb-3">DEPLOYMENT OPTIONS</p>
              <dl className="border-t border-[#E2E6ED] divide-y divide-[#E2E6ED]">
                {product.deploymentModels.map((dep) => (
                  <div key={dep.mode} className="py-4">
                    <dt className="text-sm font-bold text-[#09111E]">{dep.mode}</dt>
                    <dd className="text-sm text-[#435066] mt-1 leading-relaxed">{dep.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <p className="font-mono text-xs text-slate-500 mb-3">PURPOSE &amp; TARGET USERS</p>
              <ul className="border-t border-[#E2E6ED] divide-y divide-[#E2E6ED] text-sm text-[#09111E]">
                {product.targetUsers.map((u, i) => (
                  <li key={u} className="py-3.5 flex gap-3">
                    <span className="font-mono text-xs text-slate-400">0{i + 1}</span>
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Sequence */}
      <section className="bg-white py-20 border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs text-[#0B4FD8] mb-2">IMPLEMENTATION INFORMATION</p>
          <h2 className="text-3xl font-bold text-[#09111E] tracking-tight mb-10">
            From operational discovery to supervised live rollout.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#E2E6ED] divide-y md:divide-y-0 md:divide-x divide-[#E2E6ED]">
            {product.implementationSteps.map((step) => (
              <div key={step.step} className="py-7 md:px-6 first:md:pl-0 last:md:pr-0">
                <p className="font-mono text-xs font-semibold text-[#C81E2B]">PHASE {step.step}</p>
                <h3 className="mt-2.5 text-base font-bold text-[#09111E]">{step.title}</h3>
                <p className="mt-2 text-sm text-[#435066] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-[#F7F8FA] py-16 border-b border-[#E2E6ED]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs text-[#0B4FD8] mb-2">FREQUENTLY ASKED QUESTIONS</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#09111E] mb-8">
            Technical questions about {product.name}
          </h2>
          <FaqAccordion items={product.faqs} />
        </div>
      </section>

      {/* Request a Demo CTA Split */}
      <section id="request-demo" className="bg-white py-20 border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#C81E2B] mb-2">REQUEST A DEMO</p>
            <h2 className="text-3xl font-bold text-[#09111E] tracking-tight">
              Configure {product.name} around your organisation.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#435066] leading-relaxed">
              Share your expected user volume, departmental workflows, and preferred hosting model (local network LAN or cloud). Our Software Engineering team will schedule a tailored walkthrough.
            </p>
          </div>
          <div className="lg:col-span-7 border border-[#E2E6ED] bg-[#F7F8FA] p-6 sm:p-9">
            <EnquiryForm
              defaultType="Product Demo"
              defaultSubject={`Product: ${product.name}`}
              subjectLabel="Selected Software Product"
              submitLabel={`Request ${product.name} Demo`}
              compact
            />
          </div>
        </div>
      </section>

      {/* Related Solutions Strip */}
      <section className="bg-[#F7F8FA]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E2E6ED] border-x border-[#E2E6ED]">
          {relatedProducts.map((p) => (
            <Link
              key={p.slug}
              to={`/products/${p.slug}`}
              className="group p-6 bg-white hover:bg-[#F7F8FA] transition-colors"
            >
              <p className="font-mono text-[10px] text-[#0B4FD8]">{p.industryCategory}</p>
              <p className="mt-1.5 text-base font-bold text-[#09111E] group-hover:text-[#0B4FD8]">
                {p.name}
              </p>
              <p className="mt-1 text-xs text-slate-500 line-clamp-1">{p.category}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
