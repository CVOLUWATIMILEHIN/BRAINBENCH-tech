import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { GENERAL_FAQS } from '../data/brainbenchData';
import { FaqAccordion } from '../components/FaqAccordion';

export function FaqPage() {
  usePageMeta({
    title: 'Frequently Asked Questions',
    description:
      'Answers to common questions about Brainbench Technology’s software products, networking and solar installations, hardware procurement, Brainbench Academy, and Brainbench Hub.',
  });

  return (
    <div className="bg-white">
      <section className="border-b border-[#E2E6ED] py-14 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-[#C81E2B] mb-3">FREQUENTLY ASKED QUESTIONS</p>
            <h1
              className="font-bold text-[#09111E] tracking-[-0.035em] leading-[1.05]"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)' }}
            >
              Direct answers on software, installations, and enrolment.
            </h1>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B4FD8] hover:text-[#0738A1]"
            >
              Ask a specific question <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 divide-y divide-[#E2E6ED]">
        {GENERAL_FAQS.map((group, idx) => (
          <div
            key={group.category}
            className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-slate-400">SECTION 0{idx + 1}</p>
              <h2 className="mt-1.5 text-2xl font-bold text-[#09111E]">{group.category}</h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={group.items} />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
