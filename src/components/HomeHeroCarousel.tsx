import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { IMAGES } from '../data/brainbenchData';

const AUTO_ADVANCE_MS = 6000;

interface HeroSlideConfig {
  id: string;
  eyebrow: string;
  line1: string;
  line2Prefix: string;
  redEmphasis: string;
  description: string;
  primaryCta: { label: string; to: string; external?: boolean };
  secondaryCta: { label: string; to: string; external?: boolean };
  image: string;
  imageAlt: string;
  imagePosition: string;
}

const HERO_SLIDES: HeroSlideConfig[] = [
  {
    id: 'company-intro',
    eyebrow: 'ENTERPRISE TECHNOLOGY SOLUTIONS',
    line1: 'Innovative Technology.',
    line2Prefix: 'Powerful Solutions. ',
    redEmphasis: 'Real Impact.',
    description:
      'Brainbench Technology delivers reliable software, digital systems, and IT solutions that simplify operations, connect people, and drive sustainable growth across industries.',
    primaryCta: { label: 'Explore Solutions', to: '/solutions' },
    secondaryCta: { label: 'About Brainbench', to: '/about' },
    image: IMAGES.heroSlide1,
    imageAlt: 'Live Brainbench Technology seminar and digital presentation inside the Ado-Ekiti hub',
    imagePosition: 'object-[50%_62%]',
  },
  {
    id: 'enterprise-software',
    eyebrow: 'ENTERPRISE SOFTWARE PORTFOLIO',
    line1: 'Ten Purpose-Built Systems.',
    line2Prefix: 'Engineered for ',
    redEmphasis: 'Daily Scale.',
    description:
      'From academic portals and CBT examination platforms to hospital, hotel, payroll, and verification software—deploy locally on campus LAN servers or in the cloud.',
    primaryCta: { label: 'Browse All Products', to: '/products' },
    secondaryCta: { label: 'Request a Demo', to: '/contact?type=Product+Demo' },
    image: IMAGES.heroSlide2,
    imageAlt: 'Live web software demonstration on the interactive board at Brainbench Technology',
    imagePosition: 'object-[50%_40%]',
  },
  {
    id: 'education-tech',
    eyebrow: 'EDUCATION TECHNOLOGY',
    line1: 'Examinations, Portals &',
    line2Prefix: 'Digital ',
    redEmphasis: 'Learning.',
    description:
      'Empowering schools, colleges, and universities with LAN-first ULTRA CBT testing, PORTAL PRO academic records, LMS E-LIBRARY, and secure O’Level result verification.',
    primaryCta: { label: 'Education Solutions', to: '/solutions#education-technology' },
    secondaryCta: { label: 'Explore ULTRA CBT', to: '/products/ultra-cbt' },
    image: IMAGES.heroSlide3,
    imageAlt: 'Students collaborating on laptops during a live Brainbench Technology session',
    imagePosition: 'object-[50%_30%]',
  },
  {
    id: 'business-tech',
    eyebrow: 'BUSINESS & INSTITUTIONAL SYSTEMS',
    line1: 'Hospitality, Healthcare &',
    line2Prefix: 'Operational ',
    redEmphasis: 'Control.',
    description:
      'Modernise hotels, clinics, and enterprises with Hotel Management, Hospital Management, Payroll, and Result Verification backed by LAN networking, CCTV, and solar power.',
    primaryCta: { label: 'Business Solutions', to: '/solutions#hospitality-technology' },
    secondaryCta: { label: 'Infrastructure Services', to: '/services/networking-installations' },
    image: IMAGES.heroSlide4,
    imageAlt: 'Digital product workflow presentation at Brainbench Technology',
    imagePosition: 'object-[50%_32%]',
  },
  {
    id: 'tech-education',
    eyebrow: 'BRAINBENCH ACADEMY & BRAINBENCH HUB',
    line1: 'Practical Tech Skills.',
    line2Prefix: 'Beyond The ',
    redEmphasis: 'Classroom.',
    description:
      'Building job-ready engineers, data analysts, and designers at Brainbench Academy—including World Bank-supported iDEAS cohorts—alongside our solar-backed Hub in Ado-Ekiti.',
    primaryCta: { label: 'Explore Academy', to: 'https://bbtechng.vercel.app/', external: true },
    secondaryCta: { label: 'Book Brainbench Hub', to: '/hub' },
    image: IMAGES.heroSlide5,
    imageAlt: 'The Edge Beyond The Classroom technology session at Brainbench Technology',
    imagePosition: 'object-[50%_38%]',
  },
];

function HeroAmbientMatrix() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 560"
      fill="none"
      className="pointer-events-none absolute left-[22%] top-0 h-full w-[520px] opacity-25 hidden lg:block"
    >
      <defs>
        <pattern id="hero-dot-grid" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#3B82F6" />
        </pattern>
      </defs>
      <rect width="600" height="560" fill="url(#hero-dot-grid)" />
      <path
        d="M90 120 L210 180 L310 110 L420 220 L260 320 L150 280 Z M210 180 L260 320 M310 110 L260 320 M420 220 L380 410 L220 440"
        stroke="#60A5FA"
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      {[
        [90, 120],
        [210, 180],
        [310, 110],
        [420, 220],
        [260, 320],
        [150, 280],
        [380, 410],
        [220, 440],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" fill="#93C5FD" />
      ))}
    </svg>
  );
}

export function HomeHeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const isPaused = isHoverPaused || isManualPaused;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, goNext, activeIndex]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const slide = HERO_SLIDES[activeIndex];

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="Brainbench Technology Featured Highlights"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onFocus={() => setIsHoverPaused(true)}
      onBlur={() => setIsHoverPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative bg-[#041538] text-white overflow-hidden outline-none select-none"
    >
      {/* Ambient deep navy-to-royal-blue radial gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 32% 38%, rgba(16, 76, 184, 0.44) 0%, rgba(4, 21, 56, 0.96) 56%, #041538 100%)',
        }}
      />
      <HeroAmbientMatrix />

      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:min-h-[550px] xl:min-h-[580px] flex flex-col lg:block"
        >
          {/* Desktop right-side authentic Brainbench photo with smooth left navy feather */}
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[56%] xl:w-[58%]">
            <img
              src={slide.image}
              alt={slide.imageAlt}
              className={`w-full h-full object-cover ${slide.imagePosition}`}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #041538 0%, rgba(4,21,56,0.95) 14%, rgba(4,21,56,0.58) 34%, rgba(4,21,56,0.14) 64%, rgba(4,21,56,0.22) 100%)',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(4,21,56,0.28) 0%, rgba(4,21,56,0) 32%, rgba(4,21,56,0.52) 100%)',
              }}
            />
          </div>

          {/* Mobile deliberate top visual plate */}
          <div className="lg:hidden relative w-full aspect-[4/3] max-h-[340px] overflow-hidden">
            <img
              src={slide.image}
              alt={slide.imageAlt}
              className={`w-full h-full object-cover ${slide.imagePosition}`}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(4,21,56,0.1) 0%, rgba(4,21,56,0.45) 68%, #041538 100%)',
              }}
            />
          </div>

          {/* Left Typography & CTAs */}
          <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16 pt-6 pb-16 lg:py-20 xl:py-24 lg:min-h-[550px] xl:min-h-[580px] grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 xl:col-span-6">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-6 h-[2px] bg-[#E11D2E] shrink-0" aria-hidden="true" />
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-slate-200">
                  {slide.eyebrow}
                </p>
              </div>

              {activeIndex === 0 ? (
                <h1
                  className="font-bold text-white tracking-[-0.028em] leading-[1.09]"
                  style={{ fontSize: 'clamp(2.15rem, 4vw, 3.55rem)' }}
                >
                  <span className="block">{slide.line1}</span>
                  <span>
                    {slide.line2Prefix}
                    <span className="text-[#E11D2E]">{slide.redEmphasis}</span>
                  </span>
                </h1>
              ) : (
                <h2
                  className="font-bold text-white tracking-[-0.028em] leading-[1.09]"
                  style={{ fontSize: 'clamp(2.15rem, 4vw, 3.55rem)' }}
                >
                  <span className="block">{slide.line1}</span>
                  <span>
                    {slide.line2Prefix}
                    <span className="text-[#E11D2E]">{slide.redEmphasis}</span>
                  </span>
                </h2>
              )}

              <p className="mt-5 text-[15px] sm:text-base text-slate-200/90 leading-relaxed max-w-[490px]">
                {slide.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {slide.primaryCta.external ? (
                  <a
                    href={slide.primaryCta.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-[13.5px] font-semibold text-white bg-[#D61F2C] hover:bg-[#B81823] rounded-[6px] transition-colors whitespace-nowrap shadow-[0_6px_20px_rgba(214,31,44,0.3)]"
                  >
                    {slide.primaryCta.label}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    to={slide.primaryCta.to}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-[13.5px] font-semibold text-white bg-[#D61F2C] hover:bg-[#B81823] rounded-[6px] transition-colors whitespace-nowrap shadow-[0_6px_20px_rgba(214,31,44,0.3)]"
                  >
                    {slide.primaryCta.label}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
                <Link
                  to={slide.secondaryCta.to}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-[13.5px] font-semibold text-white border border-white/45 hover:border-white hover:bg-white/10 rounded-[6px] transition-colors whitespace-nowrap"
                >
                  {slide.secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Previous & Next Circular Edge Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#041538]/65 hover:bg-[#041538]/95 border border-white/25 text-white absolute left-4 xl:left-6 top-1/2 -translate-y-1/2 z-20 transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#041538]/65 hover:bg-[#041538]/95 border border-white/25 text-white absolute right-4 xl:right-6 top-1/2 -translate-y-1/2 z-20 transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Centered Pagination Bars + Pause Toggle */}
      <div className="absolute bottom-5 inset-x-0 z-20 flex items-center justify-center gap-2.5 px-5">
        <div
          role="tablist"
          aria-label="Hero slide pagination"
          className="flex items-center gap-2"
        >
          {HERO_SLIDES.map((s, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Go to slide ${idx + 1}: ${s.eyebrow}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-[4.5px] rounded-full transition-all duration-300 cursor-pointer ${
                  active ? 'w-8 bg-[#E11D2E]' : 'w-6 bg-white/75 hover:bg-white'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setIsManualPaused((p) => !p)}
          aria-label={isManualPaused ? 'Resume automatic rotation' : 'Pause automatic rotation'}
          className="ml-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#041538]/65 hover:bg-[#041538] border border-white/25 text-white/85 hover:text-white transition-colors cursor-pointer"
        >
          {isManualPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
        </button>
      </div>
    </section>
  );
}
