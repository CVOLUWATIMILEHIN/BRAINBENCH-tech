import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found on Brainbench Technology.',
  });

  return (
    <section className="bg-white py-24 lg:py-32 border-b border-[#E2E6ED]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <p className="font-mono text-xs text-[#C81E2B]">HTTP 404 · ROUTE NOT FOUND</p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold text-[#09111E] tracking-[-0.035em] leading-[1.06]">
          The page you requested does not exist.
        </h1>
        <p className="mt-4 text-base text-[#435066] leading-relaxed max-w-xl">
          The URL may have changed during our website modernisation. Navigate directly to our main destinations below.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] whitespace-nowrap"
          >
            Return Home <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/products"
            className="px-5 py-3 text-sm font-semibold text-[#09111E] border border-[#CBD5E1] hover:bg-[#F7F8FA] rounded-[3px] whitespace-nowrap"
          >
            Software Products
          </Link>
          <Link
            to="/services"
            className="px-5 py-3 text-sm font-semibold text-[#09111E] border border-[#CBD5E1] hover:bg-[#F7F8FA] rounded-[3px] whitespace-nowrap"
          >
            Services
          </Link>
          <Link
            to="/contact"
            className="px-5 py-3 text-sm font-semibold text-[#09111E] border border-[#CBD5E1] hover:bg-[#F7F8FA] rounded-[3px] whitespace-nowrap"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
