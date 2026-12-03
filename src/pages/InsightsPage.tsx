import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteData } from '../context/SiteDataContext';

const INSIGHT_CATEGORIES = [
  'All Articles',
  'Software Engineering',
  'EdTech & Assessment',
  'Infrastructure & Power',
  'Digital Skills',
] as const;

export function InsightsPage() {
  usePageMeta({
    title: 'News & Insights',
    description:
      'Editorial briefings from Brainbench Technology’s engineering, infrastructure, and academy leaders on software architecture, CBT systems, solar power, and digital skills.',
  });

  const { articles, subscribeNewsletter } = useSiteData();
  const [category, setCategory] = useState<string>('All Articles');
  const [searchQuery, setSearchQuery] = useState('');
  const [email, setEmail] = useState('');
  const [newsletterMsg, setNewsletterMsg] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  const featured = articles.find((a) => a.featured) ?? articles[0];

  const filtered = articles.filter((a) => {
    const matchesCat = category === 'All Articles' || a.category === category;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.authorName.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const result = subscribeNewsletter(email);
    setNewsletterMsg({ ok: result.ok, text: result.message });
    if (result.ok) setEmail('');
  };

  return (
    <div>
      {/* 1. Editorial Broadsheet Masthead & Lead Feature */}
      <section className="bg-[#FAF9F6] border-b border-[#E2E6ED] py-14 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b-2 border-[#09111E]">
            <div>
              <p className="font-mono text-xs text-[#C81E2B] mb-2">
                BRAINBENCH PUBLICATIONS · TECHNICAL BRIEFINGS
              </p>
              <h1
                className="font-bold text-[#09111E] tracking-[-0.035em] leading-[1.02]"
                style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4.1rem)' }}
              >
                News &amp; Insights
              </h1>
            </div>
            <p className="text-sm text-[#435066] max-w-md">
              Field notes, architecture guides, and institutional technology essays authored by Brainbench department leads.
            </p>
          </div>

          {featured && (
            <Link
              to={`/insights/${featured.slug}`}
              className="mt-10 group grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-7 border border-[#E2E6ED] overflow-hidden bg-[#071120]">
                {featured.image && (
                  <img
                    src={featured.image}
                    alt={featured.title}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[16/10] object-cover"
                  />
                )}
              </div>
              <div className="lg:col-span-5">
                <p className="font-mono text-xs text-slate-500">
                  <span className="text-[#0B4FD8] font-semibold">LEAD ESSAY</span>
                  {' · '}
                  {featured.category}
                  {' · '}
                  {featured.publishedDate}
                </p>
                <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[#09111E] group-hover:text-[#0B4FD8] transition-colors leading-[1.12] tracking-tight">
                  {featured.title}
                </h2>
                <p className="mt-4 text-base text-[#435066] leading-relaxed">
                  {featured.excerpt}
                </p>
                <p className="mt-5 font-mono text-xs text-slate-500">
                  By {featured.authorName} · {featured.authorRole} · {featured.readTime}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4FD8]">
                  Read full essay <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* 2. Filter Bar & Compact Editorial Archive Ledger */}
      <section className="bg-white py-16 border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[#E2E6ED]">
            <div className="flex flex-wrap border border-[#E2E6ED] bg-[#F7F8FA]">
              {INSIGHT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    category === cat
                      ? 'bg-[#09111E] text-white'
                      : 'text-[#435066] hover:text-[#09111E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, topic, or author..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-[#CBD5E1] focus:border-[#0B4FD8]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-bold text-[#09111E]">No matching articles found</p>
              <p className="text-sm text-slate-500 mt-1">
                Try another category or clear your search query.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E2E6ED]">
              {filtered.map((article) => (
                <article
                  key={article.id}
                  className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-3 font-mono text-xs text-slate-500 space-y-1">
                    <p className="text-[#0B4FD8] font-semibold">{article.category}</p>
                    <p>
                      {article.publishedDate} · {article.readTime}
                    </p>
                    <p className="font-sans text-slate-600 pt-1">{article.authorName}</p>
                  </div>
                  <div className="lg:col-span-7">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#09111E] leading-snug">
                      <Link
                        to={`/insights/${article.slug}`}
                        className="hover:text-[#0B4FD8] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#435066] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="lg:col-span-2 lg:text-right">
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4FD8] hover:text-[#0738A1]"
                    >
                      Read <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Full-Width Horizontal Newsletter Bar */}
      <section className="bg-[#071120] text-white py-14">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#93C5FD] mb-2">BRAINBENCH BRIEFINGS</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Subscribe to engineering guides and verified cohort schedules.
            </h2>
          </div>
          <div className="lg:col-span-6">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@organisation.com"
                aria-label="Email address for Brainbench Briefings"
                className="flex-1 px-4 py-3 text-sm bg-[#0D1B30] border border-[#243B5C] text-white placeholder:text-slate-400 focus:border-[#0B4FD8]"
              />
              <button
                type="submit"
                className="px-6 py-3 text-sm font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] whitespace-nowrap cursor-pointer"
              >
                Subscribe
              </button>
            </form>
            {newsletterMsg && (
              <p
                className={`mt-2.5 text-xs font-medium ${
                  newsletterMsg.ok ? 'text-[#93C5FD]' : 'text-[#FCA5A5]'
                }`}
              >
                {newsletterMsg.text}
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
