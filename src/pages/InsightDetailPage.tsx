import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Link2 } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { NotFoundPage } from './NotFoundPage';

export function InsightDetailPage() {
  const { slug } = useParams();
  const { articles } = useSiteData();
  const article = articles.find((a) => a.slug === slug);
  const [copied, setCopied] = useState(false);

  usePageMeta({
    title: article ? article.title : 'Article Not Found',
    description: article ? article.excerpt : 'Brainbench Technology Insights.',
  });

  if (!article) {
    return <NotFoundPage />;
  }

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Clipboard blocked in restricted frame
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const shareText = encodeURIComponent(article.title);
  const shareUrl = encodeURIComponent(window.location.href);

  return (
    <div>
      {/* 70/30 Editorial Essay Canvas */}
      <article className="bg-white border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#E2E6ED]">
          {/* 70% Reading Column */}
          <div className="lg:col-span-8 py-14 lg:py-20 lg:pr-14">
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 hover:text-[#0B4FD8] mb-8"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> NEWS &amp; INSIGHTS
            </Link>

            <p className="font-mono text-xs text-[#0B4FD8]">
              {article.category} · {article.publishedDate} · {article.readTime}
            </p>
            <h1
              className="mt-3 font-bold text-[#09111E] tracking-[-0.035em] leading-[1.08] max-w-3xl"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
            >
              {article.title}
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-[#435066] leading-relaxed max-w-2xl">
              {article.excerpt}
            </p>

            {article.image && (
              <div className="mt-10 border border-[#E2E6ED] overflow-hidden bg-[#071120]">
                <img
                  src={article.image}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
            )}

            <div className="mt-10 space-y-6 text-base sm:text-[17px] text-[#293548] leading-[1.85] max-w-[68ch]">
              {article.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* 30% Margin Metadata & Related Rail */}
          <aside className="lg:col-span-4 py-14 lg:py-20 lg:pl-10 border-t lg:border-t-0 border-[#E2E6ED]">
            <div className="lg:sticky lg:top-24 space-y-10">
              <div className="border-t border-b border-[#E2E6ED] py-5">
                <p className="font-mono text-[10px] text-slate-400">AUTHORED BY</p>
                <p className="text-base font-bold text-[#09111E] mt-1">{article.authorName}</p>
                <p className="text-xs text-[#435066] mt-0.5">{article.authorRole}</p>
              </div>

              <div>
                <p className="font-mono text-[10px] text-slate-400 mb-3">SHARE BRIEFING</p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 px-3 py-2 font-semibold text-[#09111E] border border-[#CBD5E1] hover:bg-[#F7F8FA] cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-[#0B4FD8]" />
                    ) : (
                      <Link2 className="w-3.5 h-3.5" />
                    )}
                    {copied ? 'Copied' : 'Copy Link'}
                  </button>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 font-semibold text-[#09111E] border border-[#CBD5E1] hover:bg-[#F7F8FA]"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 font-semibold text-[#09111E] border border-[#CBD5E1] hover:bg-[#F7F8FA]"
                  >
                    X / Twitter
                  </a>
                </div>
              </div>

              {related.length > 0 && (
                <div>
                  <p className="font-mono text-[10px] text-slate-400 mb-3">FURTHER READING</p>
                  <div className="border-t border-[#E2E6ED] divide-y divide-[#E2E6ED]">
                    {related.map((item) => (
                      <Link
                        key={item.slug}
                        to={`/insights/${item.slug}`}
                        className="block py-4 group"
                      >
                        <p className="font-mono text-[10px] text-[#0B4FD8]">{item.category}</p>
                        <p className="text-sm font-bold text-[#09111E] group-hover:text-[#0B4FD8] mt-1 leading-snug">
                          {item.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
