import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Plus,
  RotateCcw,
  Star,
  Trash2,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteData } from '../context/SiteDataContext';
import { IMAGES } from '../data/brainbenchData';
import { BrandMark } from '../components/BrandMark';
import { InsightArticle, SolutionIndustryCategory } from '../types/content';

type AdminTab =
  | 'clients'
  | 'products'
  | 'enquiries'
  | 'insights'
  | 'testimonials'
  | 'audit'
  | 'subscribers';

const INDUSTRIES: SolutionIndustryCategory[] = [
  'Education Technology',
  'Healthcare Technology',
  'Hospitality Technology',
  'Enterprise & Business Management',
  'Digital Platforms & Institutional Systems',
];

export function AdminPortalPage() {
  usePageMeta({
    title: 'Staff Content & Enquiries Portal',
    description:
      'Authorised Brainbench Technology content management workspace for Client Showcase records, Software Product Catalogue, enquiries, insights, verified testimonials, and verification audits.',
  });

  const {
    clients,
    addClient,
    updateClient,
    deleteClient,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    projects,
    enquiries,
    updateEnquiryStatus,
    articles,
    addArticle,
    deleteArticle,
    testimonials,
    addTestimonial,
    deleteTestimonial,
    auditChecklist,
    toggleAuditStatus,
    newsletterEmails,
    team,
    resetDemoData,
  } = useSiteData();

  const [tab, setTab] = useState<AdminTab>('clients');

  // Client Showcase Form State
  const [clientName, setClientName] = useState('');
  const [clientLogoUrl, setClientLogoUrl] = useState('');
  const [clientUrl, setClientUrl] = useState('');
  const [clientSolution, setClientSolution] = useState('');
  const [clientIndustry, setClientIndustry] =
    useState<SolutionIndustryCategory>('Education Technology');
  const [clientDesc, setClientDesc] = useState('');
  const [clientCaseStudy, setClientCaseStudy] = useState('');
  const [clientOrder, setClientOrder] = useState(clients.length + 1);
  const [clientFeatured, setClientFeatured] = useState(false);

  // Product Catalogue Form State
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState('');
  const [prodIndustry, setProdIndustry] =
    useState<SolutionIndustryCategory>('Enterprise & Business Management');
  const [prodTagline, setProdTagline] = useState('');
  const [prodOverview, setProdOverview] = useState('');
  const [prodScreenshot, setProdScreenshot] = useState('');
  const [prodFeaturesText, setProdFeaturesText] = useState('');

  // Article Form State
  const [artTitle, setArtTitle] = useState('');
  const [artCategory, setArtCategory] =
    useState<InsightArticle['category']>('Software Engineering');
  const [artAuthor, setArtAuthor] = useState(team[0]?.name ?? 'Akwu David O.');
  const [artExcerpt, setArtExcerpt] = useState('');
  const [artBody, setArtBody] = useState('');

  // Testimonial Form State
  const [testAuthor, setTestAuthor] = useState('');
  const [testRole, setTestRole] = useState('');
  const [testOrg, setTestOrg] = useState('');
  const [testQuote, setTestQuote] = useState('');

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientUrl.trim() || !clientSolution.trim()) return;
    const normalizedUrl = /^https?:\/\//i.test(clientUrl.trim())
      ? clientUrl.trim()
      : `https://${clientUrl.trim()}`;
    addClient({
      name: clientName.trim(),
      logoUrl: clientLogoUrl.trim() || undefined,
      officialUrl: normalizedUrl,
      solutionDeployed: clientSolution.trim(),
      industryCategory: clientIndustry,
      description: clientDesc.trim(),
      caseStudySlug: clientCaseStudy || undefined,
      displayOrder: Number(clientOrder) || clients.length + 1,
      featured: clientFeatured,
      verificationStatus: 'verified',
    });
    setClientName('');
    setClientLogoUrl('');
    setClientUrl('');
    setClientSolution('');
    setClientDesc('');
    setClientCaseStudy('');
    setClientOrder(clients.length + 2);
    setClientFeatured(false);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim() || !prodOverview.trim()) return;
    const slug = prodName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const features = prodFeaturesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    addProduct({
      slug: `${slug}-${Date.now().toString(36).slice(-2)}`,
      name: prodName.trim(),
      category: prodCategory.trim() || 'Enterprise Software Solution',
      industryCategory: prodIndustry,
      tagline: prodTagline.trim() || prodOverview.trim().slice(0, 120),
      overview: prodOverview.trim(),
      positioning: prodTagline.trim() || prodOverview.trim(),
      screenshotUrl: prodScreenshot.trim() || undefined,
      demoEnquiryDestination: '#request-demo',
      featured: false,
      keyCapabilities:
        features.length > 0
          ? features.map((f) => ({ title: f, description: 'Configured to match institutional operational workflows.' }))
          : [
              { title: 'Role-Based Administration', description: 'Structured multi-user access tailored to departmental responsibilities.' },
              { title: 'Audit & Operational Reporting', description: 'Exportable summaries supporting institutional oversight.' },
            ],
      featuresAndBenefits: [
        { feature: 'Structured Digital Records', benefit: 'Replaces fragmented manual processes with consistent digital workflows.' },
        { feature: 'Local Onboarding & Support', benefit: 'Backed directly by Brainbench Technology’s engineering desk in Ado-Ekiti.' },
      ],
      targetUsers: ['Organisations and institutions within ' + prodIndustry],
      deploymentModels: [
        { mode: 'On-Premise LAN or Cloud', detail: 'Deployment topology aligned during technical consultation.' },
      ],
      implementationSteps: [
        { step: '01', title: 'Discovery', description: 'Confirm operational structure and institutional rules.' },
        { step: '02', title: 'Deployment', description: 'Configure software and migrate initial records.' },
        { step: '03', title: 'Training', description: 'Hands-on orientation for departmental operators.' },
        { step: '04', title: 'Support', description: 'Ongoing technical support and maintenance.' },
      ],
      faqs: [
        {
          question: `How can we schedule a live demonstration of ${prodName.trim()}?`,
          answer: 'Submit the Request a Demo form on this product page or contact info@bbtechng.com.',
        },
      ],
    });
    setProdName('');
    setProdCategory('');
    setProdTagline('');
    setProdOverview('');
    setProdScreenshot('');
    setProdFeaturesText('');
  };

  const handlePublishArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle.trim() || !artExcerpt.trim() || !artBody.trim()) return;
    const matchedMember = team.find((m) => m.name === artAuthor);
    const slug = artTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    addArticle({
      slug: `${slug}-${Date.now().toString(36).slice(-3)}`,
      title: artTitle.trim(),
      category: artCategory,
      publishedDate: new Date().toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      }),
      readTime: `${Math.max(2, Math.ceil(artBody.split(/\s+/).length / 180))} min read`,
      authorName: artAuthor,
      authorRole: matchedMember?.role ?? 'Brainbench Technology',
      excerpt: artExcerpt.trim(),
      image: IMAGES.insightsCover,
      body: artBody
        .split('\n')
        .map((p) => p.trim())
        .filter(Boolean),
    });
    setArtTitle('');
    setArtExcerpt('');
    setArtBody('');
  };

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testAuthor.trim() || !testOrg.trim() || !testQuote.trim()) return;
    addTestimonial({
      authorName: testAuthor.trim(),
      role: testRole.trim() || 'Client Representative',
      organization: testOrg.trim(),
      quote: testQuote.trim(),
      verifiedDate: new Date().toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      }),
    });
    setTestAuthor('');
    setTestRole('');
    setTestOrg('');
    setTestQuote('');
  };

  const verifiedClientCount = clients.filter((c) => c.verificationStatus === 'verified').length;
  const pendingAuditCount = auditChecklist.filter(
    (item) => item.status === 'Pending Staff Input'
  ).length;

  return (
    <div className="bg-white min-h-[75vh] border-b border-[#E2E6ED]">
      {/* Dark Console Top Bar */}
      <section className="bg-[#071120] text-white border-b border-[#1C2E4A]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="mb-4">
              <BrandMark inverted size="sm" />
            </div>
            <p className="font-mono text-xs text-[#93C5FD] mb-2">
              STAFF PORTAL · CONTENT, PRODUCTS &amp; CLIENT SHOWCASE CMS
            </p>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Brainbench Administration Workspace
            </h1>
          </div>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-300 border border-[#1C2E4A] hover:text-white hover:border-slate-500 cursor-pointer self-start md:self-auto whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Local State
          </button>
        </div>

        {/* Hairline Metric Bar */}
        <div className="border-t border-[#1C2E4A]">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-5 divide-x divide-[#1C2E4A]">
            <div className="py-5 pr-5">
              <p className="font-mono text-[10px] text-slate-400">VERIFIED CLIENTS</p>
              <p className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">
                {verifiedClientCount}
              </p>
            </div>
            <div className="py-5 px-5">
              <p className="font-mono text-[10px] text-slate-400">SOFTWARE PRODUCTS</p>
              <p className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">
                {products.length}
              </p>
            </div>
            <div className="py-5 px-5">
              <p className="font-mono text-[10px] text-slate-400">ENQUIRIES</p>
              <p className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">
                {enquiries.length}
              </p>
            </div>
            <div className="py-5 px-5">
              <p className="font-mono text-[10px] text-slate-400">ARTICLES</p>
              <p className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">
                {articles.length}
              </p>
            </div>
            <div className="py-5 pl-5">
              <p className="font-mono text-[10px] text-slate-400">AUDIT PENDING</p>
              <p className="text-2xl font-bold font-mono text-[#FCA5A5] mt-1 tabular-nums">
                {pendingAuditCount}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Console Tab Navigation */}
      <div className="border-b border-[#E2E6ED] bg-[#F7F8FA] overflow-x-auto">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex">
          {(
            [
              ['clients', `Client Showcase (${clients.length})`],
              ['products', `Products Catalogue (${products.length})`],
              ['enquiries', `Enquiries (${enquiries.length})`],
              ['insights', `Insights (${articles.length})`],
              ['testimonials', `Testimonials (${testimonials.length})`],
              ['audit', `Verification Audit (${pendingAuditCount})`],
              ['subscribers', `Subscribers (${newsletterEmails.length})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`px-4 sm:px-5 py-4 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                tab === key
                  ? 'border-[#0B4FD8] text-[#09111E] bg-white'
                  : 'border-transparent text-[#435066] hover:text-[#09111E]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Active Tab Content */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-12">
        {/* 1. CLIENT SHOWCASE CMS MANAGER */}
        {tab === 'clients' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 border border-[#E2E6ED] bg-[#F7F8FA] p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#09111E] mb-1">
                Add Verified Client Record
              </h2>
              <p className="text-xs text-[#435066] mb-5">
                Records published here appear live in the &ldquo;Trusted by Institutions. Built for Real-World Impact.&rdquo; showcase on the Solutions page.
              </p>
              <form onSubmit={handleAddClient} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#09111E] mb-1">
                    Client / Organisation Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Official institution or company name"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#CBD5E1]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#09111E] mb-1">
                      Official Website URL *
                    </label>
                    <input
                      type="url"
                      required
                      value={clientUrl}
                      onChange={(e) => setClientUrl(e.target.value)}
                      placeholder="https://institution.edu.ng"
                      className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#09111E] mb-1">
                      Logo Image URL (Optional)
                    </label>
                    <input
                      type="url"
                      value={clientLogoUrl}
                      onChange={(e) => setClientLogoUrl(e.target.value)}
                      placeholder="https://.../logo.png"
                      className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#09111E] mb-1">
                      Solution Deployed *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientSolution}
                      onChange={(e) => setClientSolution(e.target.value)}
                      placeholder="e.g. PORTAL PRO & ULTRA CBT"
                      className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#09111E] mb-1">
                      Industry Sector
                    </label>
                    <select
                      value={clientIndustry}
                      onChange={(e) =>
                        setClientIndustry(e.target.value as SolutionIndustryCategory)
                      }
                      className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1]"
                    >
                      {INDUSTRIES.map((ind) => (
                        <option key={ind} value={ind}>
                          {ind}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#09111E] mb-1">
                    Project / Implementation Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={clientDesc}
                    onChange={(e) => setClientDesc(e.target.value)}
                    placeholder="Concise summary of the system deployed and institutional outcome..."
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#CBD5E1]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#09111E] mb-1">
                      Linked Case Study (Optional)
                    </label>
                    <select
                      value={clientCaseStudy}
                      onChange={(e) => setClientCaseStudy(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1]"
                    >
                      <option value="">None</option>
                      {projects.map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#09111E] mb-1">
                      Display Order
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={clientOrder}
                      onChange={(e) => setClientOrder(parseInt(e.target.value, 10) || 1)}
                      className="w-full px-3 py-2 text-xs font-mono bg-white border border-[#CBD5E1]"
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-xs font-medium text-[#09111E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={clientFeatured}
                    onChange={(e) => setClientFeatured(e.target.checked)}
                  />
                  <span>Feature as full-width editorial implementation story</span>
                </label>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Publish Verified Client
                </button>
              </form>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-lg font-bold text-[#09111E] mb-4">
                Managed Client Showcase Entries &amp; Pending Slots
              </h2>
              <div className="border-t border-b border-[#E2E6ED] divide-y divide-[#E2E6ED]">
                {clients.map((c) => (
                  <div
                    key={c.id}
                    className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="font-mono text-[11px] text-slate-500">
                        ORDER #{c.displayOrder} ·{' '}
                        <span
                          className={
                            c.verificationStatus === 'verified'
                              ? 'text-[#0B4FD8] font-semibold'
                              : 'text-[#C81E2B] font-semibold'
                          }
                        >
                          {c.verificationStatus === 'verified' ? 'VERIFIED' : 'EMPTY SLOT'}
                        </span>
                        {' · '}
                        {c.industryCategory}
                      </p>
                      <h3 className="text-sm font-bold text-[#09111E]">
                        {c.name || c.slotLabel}
                      </h3>
                      <p className="text-xs font-medium text-slate-700">{c.solutionDeployed}</p>
                      <p className="text-xs text-[#435066] leading-relaxed">{c.description}</p>
                      {c.officialUrl && (
                        <a
                          href={c.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-[#0B4FD8] hover:underline pt-1"
                        >
                          {c.officialUrl} <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {c.verificationStatus === 'verified' && (
                        <button
                          type="button"
                          onClick={() => updateClient(c.id, { featured: !c.featured })}
                          title="Toggle featured status"
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold border cursor-pointer ${
                            c.featured
                              ? 'bg-[#071120] text-white border-[#071120]'
                              : 'bg-white text-slate-600 border-[#CBD5E1] hover:text-[#09111E]'
                          }`}
                        >
                          <Star className="w-3 h-3" />
                          {c.featured ? 'Featured' : 'Standard'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => deleteClient(c.id)}
                        aria-label={`Delete ${c.name || c.slotLabel}`}
                        className="p-2 text-slate-400 hover:text-[#C81E2B] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. PRODUCT CATALOGUE CMS MANAGER */}
        {tab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 border border-[#E2E6ED] bg-[#F7F8FA] p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#09111E] mb-1">Add Software Product</h2>
              <p className="text-xs text-[#435066] mb-5">
                Add new enterprise software solutions to the central Product Catalogue and Solutions page without editing website code.
              </p>
              <form onSubmit={handleAddProduct} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#09111E] mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    placeholder="e.g. Inventory & POS System"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#CBD5E1]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#09111E] mb-1">
                      Product Descriptor
                    </label>
                    <input
                      type="text"
                      value={prodCategory}
                      onChange={(e) => setProdCategory(e.target.value)}
                      placeholder="e.g. Retail & Stock Platform"
                      className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#09111E] mb-1">
                      Industry Category
                    </label>
                    <select
                      value={prodIndustry}
                      onChange={(e) =>
                        setProdIndustry(e.target.value as SolutionIndustryCategory)
                      }
                      className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1]"
                    >
                      {INDUSTRIES.map((ind) => (
                        <option key={ind} value={ind}>
                          {ind}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#09111E] mb-1">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={prodTagline}
                    onChange={(e) => setProdTagline(e.target.value)}
                    placeholder="One-line positioning summary"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#CBD5E1]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#09111E] mb-1">
                    Overview Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={prodOverview}
                    onChange={(e) => setProdOverview(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#CBD5E1]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#09111E] mb-1">
                    Official Screenshot URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={prodScreenshot}
                    onChange={(e) => setProdScreenshot(e.target.value)}
                    placeholder="https://.../product-dashboard.png"
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#CBD5E1]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#09111E] mb-1">
                    Key Features (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={prodFeaturesText}
                    onChange={(e) => setProdFeaturesText(e.target.value)}
                    placeholder="Role-based dashboards&#10;Automated PDF reports&#10;Local LAN & Cloud support"
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#CBD5E1]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Product to Catalogue
                </button>
              </form>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-lg font-bold text-[#09111E] mb-1">
                Active Software Catalogue ({products.length})
              </h2>
              <p className="text-xs text-[#435066] mb-4">
                Paste an official production screenshot URL on any product below to override its interactive preview with a live capture.
              </p>
              <div className="border-t border-b border-[#E2E6ED] divide-y divide-[#E2E6ED]">
                {products.map((p) => (
                  <div key={p.id} className="py-5 space-y-2.5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] text-[#0B4FD8]">
                          {p.industryCategory.toUpperCase()} · /products/{p.slug}
                        </p>
                        <h3 className="text-sm font-bold text-[#09111E] mt-0.5">{p.name}</h3>
                        <p className="text-xs text-[#435066]">{p.category}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteProduct(p.id)}
                        aria-label={`Remove ${p.name}`}
                        className="p-2 text-slate-400 hover:text-[#C81E2B] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="url"
                        value={p.screenshotUrl ?? ''}
                        onChange={(e) =>
                          updateProduct(p.id, {
                            screenshotUrl: e.target.value.trim() || undefined,
                          })
                        }
                        placeholder="Optional official screenshot URL (leave blank to show interactive workspace)"
                        className="flex-1 px-3 py-1.5 text-xs bg-[#F7F8FA] border border-[#CBD5E1]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. ENQUIRIES */}
        {tab === 'enquiries' && (
          <div>
            <h2 className="text-xl font-bold text-[#09111E] mb-1">Incoming Client Enquiries</h2>
            <p className="text-xs text-[#435066] mb-6">
              All forms across Contact Us, Product Demo pages, Services, Academy, and Brainbench Hub log directly here.
            </p>
            {enquiries.length === 0 ? (
              <div className="border border-dashed border-[#CBD5E1] p-12 text-center">
                <p className="text-sm font-bold text-[#09111E]">No enquiries recorded yet</p>
                <p className="text-xs text-[#435066] mt-1">
                  Submit any enquiry form on the website to test live routing and status updates here.
                </p>
              </div>
            ) : (
              <div className="border-t border-b border-[#E2E6ED] divide-y divide-[#E2E6ED]">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="py-6 flex flex-col lg:flex-row lg:items-start justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <p className="font-mono text-xs text-slate-500">
                        <span className="text-[#0B4FD8] font-semibold">{enq.id}</span>
                        {' · '}
                        <span className="text-[#09111E] font-semibold">{enq.type}</span>
                        {' · '}
                        {enq.submittedAt}
                      </p>
                      <h3 className="text-base font-bold text-[#09111E]">
                        {enq.fullName}{' '}
                        <span className="font-normal text-slate-500">({enq.organization})</span>
                      </h3>
                      <p className="text-xs text-[#435066]">
                        {enq.email} · {enq.phone} · Interest: <strong>{enq.serviceOrProduct}</strong>
                        {enq.budgetRange ? ` · Budget: ${enq.budgetRange}` : ''}
                      </p>
                      <p className="text-sm text-[#293548] pt-2 leading-relaxed">{enq.message}</p>
                    </div>
                    <div className="shrink-0">
                      <select
                        aria-label={`Status for ${enq.id}`}
                        value={enq.status}
                        onChange={(e) =>
                          updateEnquiryStatus(
                            enq.id,
                            e.target.value as 'New' | 'In Review' | 'Responded'
                          )
                        }
                        className="px-3 py-2 text-xs font-semibold border border-[#CBD5E1] bg-white text-[#09111E]"
                      >
                        <option value="New">New</option>
                        <option value="In Review">In Review</option>
                        <option value="Responded">Responded</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 4. INSIGHTS CMS */}
        {tab === 'insights' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 border border-[#E2E6ED] bg-[#F7F8FA] p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#09111E] mb-4">Publish New Briefing</h2>
              <form onSubmit={handlePublishArticle} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#09111E] mb-1">
                    Headline *
                  </label>
                  <input
                    type="text"
                    required
                    value={artTitle}
                    onChange={(e) => setArtTitle(e.target.value)}
                    placeholder="Article headline"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#CBD5E1]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#09111E] mb-1">
                      Category
                    </label>
                    <select
                      value={artCategory}
                      onChange={(e) =>
                        setArtCategory(e.target.value as InsightArticle['category'])
                      }
                      className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1]"
                    >
                      <option value="Software Engineering">Software Engineering</option>
                      <option value="EdTech & Assessment">EdTech &amp; Assessment</option>
                      <option value="Infrastructure & Power">Infrastructure &amp; Power</option>
                      <option value="Digital Skills">Digital Skills</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#09111E] mb-1">
                      Author
                    </label>
                    <select
                      value={artAuthor}
                      onChange={(e) => setArtAuthor(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1]"
                    >
                      {team.map((m) => (
                        <option key={m.id} value={m.name}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#09111E] mb-1">
                    Summary Excerpt *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={artExcerpt}
                    onChange={(e) => setArtExcerpt(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#CBD5E1]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#09111E] mb-1">
                    Body Paragraphs *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={artBody}
                    onChange={(e) => setArtBody(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#CBD5E1]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Publish Article
                </button>
              </form>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-lg font-bold text-[#09111E] mb-4">Live Published Briefings</h2>
              <div className="border-t border-b border-[#E2E6ED] divide-y divide-[#E2E6ED]">
                {articles.map((art) => (
                  <div key={art.id} className="py-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] text-slate-500">
                        {art.category} · {art.publishedDate} · {art.authorName}
                      </p>
                      <h3 className="text-sm font-bold text-[#09111E] mt-1">{art.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteArticle(art.id)}
                      aria-label={`Delete ${art.title}`}
                      className="p-2 text-slate-400 hover:text-[#C81E2B] cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5. TESTIMONIALS */}
        {tab === 'testimonials' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 border border-[#E2E6ED] bg-[#F7F8FA] p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#09111E] mb-1">Add Verified Testimonial</h2>
              <p className="text-xs text-[#435066] mb-5">
                Publish only attributable endorsements with confirmed client sign-off.
              </p>
              <form onSubmit={handleAddTestimonial} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#09111E] mb-1">
                    Client Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={testAuthor}
                    onChange={(e) => setTestAuthor(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#CBD5E1]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#09111E] mb-1">Role</label>
                    <input
                      type="text"
                      value={testRole}
                      onChange={(e) => setTestRole(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#CBD5E1]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#09111E] mb-1">
                      Organisation *
                    </label>
                    <input
                      type="text"
                      required
                      value={testOrg}
                      onChange={(e) => setTestOrg(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#CBD5E1]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#09111E] mb-1">
                    Verified Quote *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={testQuote}
                    onChange={(e) => setTestQuote(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#CBD5E1]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B4FD8] hover:bg-[#0738A1] rounded-[3px] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Publish Testimonial
                </button>
              </form>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-lg font-bold text-[#09111E] mb-4">Published Endorsements</h2>
              {testimonials.length === 0 ? (
                <p className="text-sm text-[#435066] leading-relaxed">
                  Zero unverified testimonials are displayed. Until signed-off endorsements are added here, the homepage highlights verified institutional client deployments from the Client Showcase.
                </p>
              ) : (
                <div className="border-t border-b border-[#E2E6ED] divide-y divide-[#E2E6ED]">
                  {testimonials.map((t) => (
                    <div key={t.id} className="py-5 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm text-[#09111E]">&ldquo;{t.quote}&rdquo;</p>
                        <p className="font-mono text-xs text-slate-500 mt-2">
                          {t.authorName} · {t.role}, {t.organization}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteTestimonial(t.id)}
                        aria-label={`Delete testimonial from ${t.authorName}`}
                        className="p-2 text-slate-400 hover:text-[#C81E2B] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 6. VERIFICATION AUDIT */}
        {tab === 'audit' && (
          <div>
            <h2 className="text-xl font-bold text-[#09111E] mb-1">
              Content Credibility &amp; Asset Verification Ledger
            </h2>
            <p className="text-xs text-[#435066] mb-6">
              Distinguishes verified facts imported from bbtechng.com, bba.com.ng, and official institutional portals from assets flagged for staff upload.
            </p>
            <div className="border-t border-b border-[#E2E6ED] divide-y divide-[#E2E6ED]">
              {auditChecklist.map((row) => (
                <div
                  key={row.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-mono text-[11px] text-slate-500">
                      <span className="font-semibold text-[#09111E]">{row.area}</span>
                      {' · '}
                      <span
                        className={
                          row.status === 'Verified'
                            ? 'text-[#0B4FD8] font-semibold'
                            : 'text-[#C81E2B] font-semibold'
                        }
                      >
                        {row.status}
                      </span>
                    </p>
                    <h3 className="text-sm font-bold text-[#09111E] mt-1">{row.item}</h3>
                    <p className="text-xs text-[#435066] mt-1">{row.notes}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleAuditStatus(row.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[#CBD5E1] hover:bg-[#F7F8FA] text-[#09111E] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {row.status === 'Verified' ? 'Mark Pending' : 'Mark Verified'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. SUBSCRIBERS */}
        {tab === 'subscribers' && (
          <div>
            <h2 className="text-xl font-bold text-[#09111E] mb-4">
              Brainbench Briefings Subscribers
            </h2>
            {newsletterEmails.length === 0 ? (
              <p className="text-sm text-[#435066]">
                No newsletter subscriptions recorded in this session yet.
              </p>
            ) : (
              <ul className="border-t border-b border-[#E2E6ED] divide-y divide-[#E2E6ED] font-mono text-sm text-[#09111E]">
                {newsletterEmails.map((em) => (
                  <li key={em} className="py-3.5">
                    {em}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
