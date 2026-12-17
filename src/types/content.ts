export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  positioning: string;
  problemsSolved: string[];
  offerings: { title: string; detail: string }[];
  targetAudience: string[];
  benefits: string[];
  process: ProcessStep[];
  relatedProjectSlugs: string[];
  faqs: ServiceFAQ[];
  image?: string;
}

export type SolutionIndustryCategory =
  | 'Education Technology'
  | 'Healthcare Technology'
  | 'Hospitality Technology'
  | 'Enterprise & Business Management'
  | 'Digital Platforms & Institutional Systems';

export type ProductDemoKey =
  | 'ultra-cbt'
  | 'portal-pro'
  | 'lms-e-library'
  | 'election-ultra'
  | 'hotel-management-system'
  | 'hospital-management-system'
  | 'result-verification-system'
  | 'olevel-result-verification-system'
  | 'payroll-system'
  | 'library-management-system'
  | 'e-timetable-system';

export interface ProductItem {
  id: string;
  slug: string;
  demoKey?: ProductDemoKey;
  name: string;
  category: string;
  industryCategory: SolutionIndustryCategory;
  tagline: string;
  overview: string;
  positioning: string;
  screenshotUrl?: string;
  externalUrl?: string;
  demoEnquiryDestination: string;
  featured?: boolean;
  specificationNote?: string;
  keyCapabilities: { title: string; description: string }[];
  featuresAndBenefits: { feature: string; benefit: string }[];
  targetUsers: string[];
  deploymentModels: { mode: string; detail: string }[];
  implementationSteps: ProcessStep[];
  faqs: ServiceFAQ[];
}

export interface ClientShowcaseRecord {
  id: string;
  name: string;
  logoUrl?: string;
  officialUrl: string;
  solutionDeployed: string;
  industryCategory: SolutionIndustryCategory;
  description: string;
  projectImage?: string;
  caseStudySlug?: string;
  displayOrder: number;
  featured: boolean;
  verificationStatus: 'verified' | 'slot-pending';
  slotLabel?: string;
}

export interface AcademyCourse {
  id: string;
  title: string;
  category: 'Software Development' | 'Data & Analytics' | 'Design' | 'Infrastructure & Security';
  level: string;
  duration: string;
  format: string;
  schedule: string;
  summary: string;
  outcomes: string[];
  certification: string;
  tuitionNote: string;
  ideasAligned?: boolean;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  category: 'Software Systems' | 'Web Platforms' | 'Networking & Solar' | 'Education Infrastructure';
  sector: string;
  engagementType: string;
  overview: string;
  challenge: string;
  solution: string;
  technologies: string[];
  implementationPhases: string[];
  outcomes: string[];
  image?: string;
  verificationNote: string;
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Software Engineering' | 'EdTech & Assessment' | 'Infrastructure & Power' | 'Digital Skills';
  publishedDate: string;
  readTime: string;
  authorName: string;
  authorRole: string;
  excerpt: string;
  featured?: boolean;
  image?: string;
  body: string[];
}

export type TeamTier =
  | 'Executive Leadership'
  | 'Departmental Heads'
  | 'Engineering & Operations Staff'
  | 'NYSC Corps Members';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  tier: TeamTier;
  bio: string;
  initials: string;
  photoStatus: 'verified' | 'pending-upload';
  isNamedProfile?: boolean;
}

export interface VerifiedTestimonial {
  id: string;
  quote: string;
  authorName: string;
  role: string;
  organization: string;
  verifiedDate: string;
}

export type EnquiryType =
  | 'Business Enquiry'
  | 'Project Consultation'
  | 'Product Demo'
  | 'Partnership'
  | 'Technical Support'
  | 'Academy Enrolment'
  | 'Hub Booking';

export interface EnquirySubmission {
  id: string;
  type: EnquiryType;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  serviceOrProduct: string;
  budgetRange?: string;
  message: string;
  submittedAt: string;
  status: 'New' | 'In Review' | 'Responded';
}

export interface AuditChecklistItem {
  id: string;
  area: string;
  item: string;
  status: 'Verified' | 'Pending Staff Input';
  notes: string;
}

export interface HelpArticle {
  id: string;
  category: 'Products & Demos' | 'Services & Delivery' | 'Brainbench Academy' | 'Brainbench Hub' | 'Technical Support';
  title: string;
  summary: string;
  steps: string[];
}
