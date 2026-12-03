import { usePageMeta } from '../hooks/usePageMeta';
import { COMPANY_INFO } from '../data/brainbenchData';

export function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Privacy Policy',
    description:
      'Privacy and personal data protection policy for Brainbench Technology (bbtechng.com), Brainbench Academy, and Brainbench Hub.',
  });

  return (
    <section className="bg-white border-b border-[#E2E6ED]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#E2E6ED]">
        <aside className="lg:col-span-4 py-14 lg:py-20 lg:pr-10">
          <p className="font-mono text-xs text-[#0B4FD8] mb-3">LEGAL &amp; GOVERNANCE</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#09111E] tracking-[-0.03em]">
            Privacy Policy
          </h1>
          <dl className="mt-8 border-t border-[#E2E6ED] divide-y divide-[#E2E6ED] text-xs">
            <div className="py-3.5">
              <dt className="font-mono text-slate-400">ENTITY</dt>
              <dd className="font-semibold text-[#09111E] mt-0.5">{COMPANY_INFO.legalName}</dd>
            </div>
            <div className="py-3.5">
              <dt className="font-mono text-slate-400">STATUTORY ALIGNMENT</dt>
              <dd className="text-[#435066] mt-0.5">Nigeria Data Protection Act (NDPA)</dd>
            </div>
            <div className="py-3.5">
              <dt className="font-mono text-slate-400">LAST REVIEWED</dt>
              <dd className="text-[#435066] mt-0.5">December 2026</dd>
            </div>
          </dl>
        </aside>

        <div className="lg:col-span-8 py-14 lg:py-20 lg:pl-14 space-y-10 text-base text-[#293548] leading-[1.8] max-w-3xl border-t lg:border-t-0 border-[#E2E6ED]">
          <div>
            <h2 className="text-lg font-bold text-[#09111E] mb-2">1. Information We Collect</h2>
            <p>
              When you submit a business enquiry, request a software demonstration, apply to Brainbench Academy, reserve Brainbench Hub, or subscribe to insights briefings, we collect only the contact details you voluntarily provide—such as your full name, email address, telephone number, organisation name, and project description.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#09111E] mb-2">2. How We Use Your Data</h2>
            <p>
              Submitted details are used strictly to respond to enquiries, prepare technical proposals or site surveys, process training registrations, coordinate Hub workspace bookings, and provide requested client support. We never sell, rent, or trade personal data to third-party marketers.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#09111E] mb-2">
              3. Institutional Software Data Custody
            </h2>
            <p>
              For schools and organisations deploying PORTAL PRO, ULTRA CBT, LMS E-LIBRARY, Library Management System, or Payroll System, the client institution remains the sole data controller of student, candidate, and staff records. Local-network (LAN) installations remain exclusively on client-owned onsite infrastructure.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#09111E] mb-2">4. Data Protection &amp; Rights</h2>
            <p>
              Brainbench Technology handles personal records in alignment with the Nigeria Data Protection Act (NDPA). You may request access to, correction of, or deletion of personal enquiry records held by us by writing to{' '}
              <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#0B4FD8] hover:underline">
                {COMPANY_INFO.email}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#09111E] mb-2">5. Contact Details</h2>
            <p>
              Data privacy enquiries may be directed to {COMPANY_INFO.legalName},{' '}
              {COMPANY_INFO.address}, Telephone: {COMPANY_INFO.phone}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TermsPage() {
  usePageMeta({
    title: 'Terms & Conditions',
    description:
      'Terms and conditions governing use of Brainbench Technology websites, software engagements, installations, Brainbench Academy, and Brainbench Hub.',
  });

  return (
    <section className="bg-white border-b border-[#E2E6ED]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#E2E6ED]">
        <aside className="lg:col-span-4 py-14 lg:py-20 lg:pr-10">
          <p className="font-mono text-xs text-[#0B4FD8] mb-3">LEGAL &amp; GOVERNANCE</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#09111E] tracking-[-0.03em]">
            Terms &amp; Conditions
          </h1>
          <dl className="mt-8 border-t border-[#E2E6ED] divide-y divide-[#E2E6ED] text-xs">
            <div className="py-3.5">
              <dt className="font-mono text-slate-400">JURISDICTION</dt>
              <dd className="text-[#435066] mt-0.5">Federal Republic of Nigeria</dd>
            </div>
            <div className="py-3.5">
              <dt className="font-mono text-slate-400">LAST REVIEWED</dt>
              <dd className="text-[#435066] mt-0.5">December 2026</dd>
            </div>
          </dl>
        </aside>

        <div className="lg:col-span-8 py-14 lg:py-20 lg:pl-14 space-y-10 text-base text-[#293548] leading-[1.8] max-w-3xl border-t lg:border-t-0 border-[#E2E6ED]">
          <div>
            <h2 className="text-lg font-bold text-[#09111E] mb-2">1. Scope of Website Information</h2>
            <p>
              Information published on {COMPANY_INFO.domain} describes Brainbench Technology&apos;s software products, engineering services, Brainbench Academy programmes, and Brainbench Hub facilities. Interactive product previews demonstrate representative workflows; final institutional configurations, pricing, and delivery timelines are governed by signed project proposals or service agreements.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#09111E] mb-2">
              2. Software Licensing &amp; Intellectual Property
            </h2>
            <p>
              ULTRA CBT, PORTAL PRO, LMS E-LIBRARY, Hotel Management System, Hospital Management System, Result Verification System, O’Level Result Verification System, Library Management System, Payroll System, E-Timetable System, and all associated brand assets remain the intellectual property of {COMPANY_INFO.legalName} unless expressly assigned in writing under a bespoke software contract.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#09111E] mb-2">
              3. Infrastructure &amp; Procurement Engagements
            </h2>
            <p>
              Networking, CCTV, solar power installations, and hardware procurement engagements are executed against documented site surveys and approved Bills of Quantities. Manufacturer hardware warranties and Brainbench workmanship terms are stated clearly on every client invoice.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#09111E] mb-2">
              4. Brainbench Academy &amp; Brainbench Hub
            </h2>
            <p>
              Enrolment in Brainbench Academy cohorts and bookings at Brainbench Hub are subject to confirmed cohort calendars, attendance requirements for certification, and facility conduct guidelines communicated during registration.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#09111E] mb-2">5. Governing Law</h2>
            <p>
              These terms are governed by the laws of the Federal Republic of Nigeria. Questions may be directed to{' '}
              <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#0B4FD8] hover:underline">
                {COMPANY_INFO.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
