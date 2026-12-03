import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { COMPANY_INFO, IMAGES } from '../data/brainbenchData';
import { EnquiryForm } from '../components/EnquiryForm';

const HUB_FACILITIES = [
  {
    index: '01',
    title: 'Focused Individual Workstations',
    description:
      'Ergonomic worktables and disciplined quiet acoustics designed for software engineers, designers, researchers, writers, and remote professionals.',
  },
  {
    index: '02',
    title: 'Solar-Backed Power & Fibre-Grade Connectivity',
    description:
      'Engineered by Brainbench’s own infrastructure team with inverter/solar continuity and stable internet so meetings and code pushes stay uninterrupted.',
  },
  {
    index: '03',
    title: 'Collaborative Project & Study Zones',
    description:
      'Shared sprint tables for early-stage startup founders, product teams, university researchers, and Brainbench Academy peer reviews.',
  },
  {
    index: '04',
    title: 'Technical Workshop & Training Hosting',
    description:
      'Adaptable space centrally located on Dalimore Street for developer meetups, corporate trainings, and institutional workshops.',
  },
];

const HUB_USE_CASES = [
  'Individual Daily & Monthly Workspace Access',
  'Startup & Project Team Desk Arrangements',
  'Technical Workshop & Seminar Hosting',
  'Focused Remote Work & Client Video Calls',
  'Brainbench Academy Student Practice & Peer Sessions',
];

export function HubPage() {
  usePageMeta({
    title: 'Brainbench Hub – Innovation & Co-Working Space in Ado-Ekiti',
    description:
      'Brainbench Hub at 54 Dalimore Street, Ado-Ekiti provides a calm, solar-backed collaborative workspace and learning environment for professionals, startups, and teams.',
  });

  return (
    <div>
      {/* 1. Full-Bleed Architectural Space Monograph Hero + Operational Utility Ribbon */}
      <section className="bg-[#071120] text-white border-b border-[#1C2E4A]">
        <div className="relative">
          <img
            src={IMAGES.hubWorkspace}
            alt="Brainbench Hub collaborative workspace and innovation studio interior"
            referrerPolicy="no-referrer"
            className="w-full h-[52vh] min-h-[360px] max-h-[600px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071120] via-[#071120]/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 max-w-[1380px] mx-auto px-5 sm:px-8 pb-10 sm:pb-14">
            <p className="font-mono text-xs text-[#93C5FD] mb-3">
              BRAINBENCH HUB · WORKSPACE SUBSIDIARY
            </p>
            <h1
              className="font-bold text-white tracking-[-0.035em] leading-[1.03] max-w-4xl"
              style={{ fontSize: 'clamp(2.35rem, 4.6vw, 4.2rem)' }}
            >
              A calm, powered innovation environment in the heart of Ado-Ekiti.
            </h1>
          </div>
        </div>

        {/* Institutional Operational Utility Ribbon */}
        <div className="border-t border-[#1C2E4A] bg-[#071120]">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#1C2E4A] text-xs">
            <div className="py-5 sm:pr-6">
              <p className="font-mono text-slate-400">LOCATION</p>
              <p className="text-sm font-semibold text-white mt-1">
                54 Dalimore Street, Ado-Ekiti
              </p>
            </div>
            <div className="py-5 sm:px-6">
              <p className="font-mono text-slate-400">OPERATING HOURS</p>
              <p className="text-sm font-semibold text-white mt-1">{COMPANY_INFO.hours}</p>
            </div>
            <div className="py-5 sm:px-6">
              <p className="font-mono text-slate-400">INFRASTRUCTURE</p>
              <p className="text-sm font-semibold text-white mt-1">
                Solar-Backed Power · Workspace Wi-Fi
              </p>
            </div>
            <div className="py-5 sm:pl-6 flex items-center justify-between gap-4">
              <a
                href="#hub-booking"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#93C5FD] hover:text-white"
              >
                Reserve Space <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white"
              >
                Map <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Asymmetric 5/7 Architectural Facilities Breakdown */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#E2E6ED]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#C81E2B] mb-2">THE ENVIRONMENT</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#09111E] tracking-tight leading-tight">
              Built for builders who cannot afford power or focus interruptions.
            </h2>
            <p className="mt-4 text-base text-[#435066] leading-relaxed">
              Brainbench Hub sits alongside Brainbench Technology&apos;s software engineers and Brainbench Academy cohorts—giving freelancers, remote workers, and founders both dependable physical infrastructure and proximity to an active technical community.
            </p>
            <div className="mt-8 pt-6 border-t border-[#E2E6ED]">
              <p className="font-mono text-[11px] text-slate-500 mb-3">ACCESS OPTIONS</p>
              <ul className="space-y-2.5 text-sm text-[#09111E]">
                {HUB_USE_CASES.map((u, i) => (
                  <li key={u} className="flex gap-3">
                    <span className="font-mono text-xs text-[#0B4FD8]">0{i + 1}</span>
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 border-t border-[#E2E6ED] divide-y divide-[#E2E6ED]">
            {HUB_FACILITIES.map((item) => (
              <div key={item.index} className="py-8 first:pt-2 grid grid-cols-1 sm:grid-cols-12 gap-4">
                <span className="sm:col-span-2 font-mono text-sm font-semibold text-slate-400">
                  {item.index}.
                </span>
                <div className="sm:col-span-10">
                  <h3 className="text-xl font-bold text-[#09111E]">{item.title}</h3>
                  <p className="mt-2 text-sm sm:text-base text-[#435066] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Edge-to-Edge Split Booking Sheet */}
      <section id="hub-booking" className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 bg-[#071120] text-white px-5 sm:px-8 lg:px-14 py-16 lg:py-20 flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs text-[#93C5FD] mb-3">SPACE RESERVATION</p>
            <h2 className="text-3xl font-bold text-white tracking-tight leading-tight">
              Book a workstation, team desk, or workshop tour.
            </h2>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              Daily, weekly, monthly, and workshop rates are confirmed directly by our Hub coordinator so arrangements fit your schedule and group size accurately.
            </p>
          </div>
          <dl className="mt-10 pt-6 border-t border-[#1C2E4A] space-y-3 text-xs">
            <div>
              <dt className="font-mono text-slate-400">ADDRESS</dt>
              <dd className="text-white mt-0.5">{COMPANY_INFO.address}</dd>
            </div>
            <div>
              <dt className="font-mono text-slate-400">HUB DESK</dt>
              <dd className="font-mono text-white mt-0.5 tabular-nums">
                {COMPANY_INFO.phone} · {COMPANY_INFO.email}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7 bg-[#F7F8FA] px-5 sm:px-8 lg:px-14 py-16 lg:py-20">
          <div className="max-w-2xl">
            <EnquiryForm
              defaultType="Hub Booking"
              defaultSubject={HUB_USE_CASES[0]}
              subjectLabel="Workspace or Event Option"
              subjectOptions={HUB_USE_CASES}
              submitLabel="Request Hub Reservation"
              compact
            />
          </div>
        </div>
      </section>
    </div>
  );
}
