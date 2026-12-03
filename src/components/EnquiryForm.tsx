import React, { useState } from 'react';
import { CheckCircle2, MessageSquare } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { COMPANY_INFO } from '../data/brainbenchData';
import { EnquiryType } from '../types/content';

interface EnquiryFormProps {
  defaultType?: EnquiryType;
  defaultSubject?: string;
  showTypeSelector?: boolean;
  showBudget?: boolean;
  subjectOptions?: string[];
  subjectLabel?: string;
  submitLabel?: string;
  compact?: boolean;
}

const ENQUIRY_TYPES: EnquiryType[] = [
  'Business Enquiry',
  'Project Consultation',
  'Product Demo',
  'Partnership',
  'Technical Support',
  'Academy Enrolment',
  'Hub Booking',
];

const BUDGET_RANGES = [
  'Prefer to discuss during consultation',
  'Under ₦500,000',
  '₦500,000 – ₦2,000,000',
  '₦2,000,000 – ₦5,000,000',
  'Above ₦5,000,000',
];

export function EnquiryForm({
  defaultType = 'Business Enquiry',
  defaultSubject = '',
  showTypeSelector = false,
  showBudget = false,
  subjectOptions,
  subjectLabel = 'Service or Product of Interest',
  submitLabel = 'Submit Enquiry',
  compact = false,
}: EnquiryFormProps) {
  const { submitEnquiry, products, services } = useSiteData();

  const resolvedOptions =
    subjectOptions ?? [
      ...products.map((p) => `Product: ${p.name}`),
      ...services.map((s) => `Service: ${s.title}`),
      'Brainbench Academy Enrolment',
      'Brainbench Hub Workspace / Event Booking',
      'General Partnership / Support',
    ];

  const [type, setType] = useState<EnquiryType>(defaultType);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [serviceOrProduct, setServiceOrProduct] = useState(
    defaultSubject || resolvedOptions[0]
  );
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    if (phone.trim().length < 7) {
      setError('Please provide a valid telephone or WhatsApp number.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please include a brief summary of your requirements (at least 10 characters).');
      return;
    }

    const record = submitEnquiry({
      type,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      organization: organization.trim() || 'Individual',
      serviceOrProduct,
      budgetRange: showBudget ? budgetRange : undefined,
      message: message.trim(),
    });

    setSubmittedRef(record.id);
  };

  if (submittedRef) {
    return (
      <div className="border border-[#CBD5E1] bg-white p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#0B4FD8] shrink-0 mt-0.5" />
          <div>
            <p className="font-mono text-[11px] text-[#0B4FD8]">REFERENCE {submittedRef}</p>
            <h3 className="text-lg font-bold text-[#09111E] mt-1">Enquiry logged</h3>
            <p className="text-sm text-[#435066] mt-2 leading-relaxed">
              Thank you, {fullName}. Your {type.toLowerCase()} regarding{' '}
              <span className="font-semibold text-[#09111E]">{serviceOrProduct}</span> has been
              recorded for our Ado-Ekiti desk ({COMPANY_INFO.hours}).
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setMessage('');
                }}
                className="px-4 py-2 text-xs font-semibold text-[#09111E] border border-[#CBD5E1] hover:bg-[#F7F8FA] cursor-pointer"
              >
                Send Another Enquiry
              </button>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B4FD8] hover:text-[#0738A1]"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Follow up on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {showTypeSelector && (
        <div>
          <label className="block font-mono text-[11px] font-medium text-slate-500 mb-2">
            ENQUIRY CATEGORY
          </label>
          <div className="flex flex-wrap border border-[#CBD5E1] bg-[#F7F8FA]">
            {ENQUIRY_TYPES.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setType(option)}
                className={`px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  type === option
                    ? 'bg-[#09111E] text-white'
                    : 'text-[#435066] hover:text-[#09111E]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor="enq-name" className="block text-xs font-semibold text-[#09111E] mb-1.5">
            Full Name *
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm text-[#09111E] bg-white border border-[#CBD5E1] focus:border-[#0B4FD8]"
          />
        </div>
        <div>
          <label htmlFor="enq-email" className="block text-xs font-semibold text-[#09111E] mb-1.5">
            Work or Personal Email *
          </label>
          <input
            id="enq-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@organisation.com"
            className="w-full px-3.5 py-2.5 text-sm text-[#09111E] bg-white border border-[#CBD5E1] focus:border-[#0B4FD8]"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor="enq-phone" className="block text-xs font-semibold text-[#09111E] mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            id="enq-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+234 800 000 0000"
            className="w-full px-3.5 py-2.5 text-sm text-[#09111E] bg-white border border-[#CBD5E1] focus:border-[#0B4FD8]"
          />
        </div>
        <div>
          <label htmlFor="enq-org" className="block text-xs font-semibold text-[#09111E] mb-1.5">
            School, Company or Organisation
          </label>
          <input
            id="enq-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Organisation name (optional)"
            className="w-full px-3.5 py-2.5 text-sm text-[#09111E] bg-white border border-[#CBD5E1] focus:border-[#0B4FD8]"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${showBudget ? 'md:grid-cols-2' : ''} gap-4`}>
        <div>
          <label htmlFor="enq-subject" className="block text-xs font-semibold text-[#09111E] mb-1.5">
            {subjectLabel}
          </label>
          <select
            id="enq-subject"
            value={serviceOrProduct}
            onChange={(e) => setServiceOrProduct(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm text-[#09111E] bg-white border border-[#CBD5E1] focus:border-[#0B4FD8]"
          >
            {resolvedOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {showBudget && (
          <div>
            <label htmlFor="enq-budget" className="block text-xs font-semibold text-[#09111E] mb-1.5">
              Estimated Project Budget
            </label>
            <select
              id="enq-budget"
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm text-[#09111E] bg-white border border-[#CBD5E1] focus:border-[#0B4FD8]"
            >
              {BUDGET_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="enq-message" className="block text-xs font-semibold text-[#09111E] mb-1.5">
          Project Details or Questions *
        </label>
        <textarea
          id="enq-message"
          rows={compact ? 3 : 4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Outline your institution, scope, timeline, or preferred LAN/cloud setup."
          className="w-full px-3.5 py-2.5 text-sm text-[#09111E] bg-white border border-[#CBD5E1] focus:border-[#0B4FD8]"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-[#C81E2B]">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          className="px-6 py-3 text-sm font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] transition-colors whitespace-nowrap cursor-pointer"
        >
          {submitLabel}
        </button>
        <p className="font-mono text-[11px] text-slate-500 tabular-nums">
          {COMPANY_INFO.phone} · {COMPANY_INFO.email}
        </p>
      </div>
    </form>
  );
}
