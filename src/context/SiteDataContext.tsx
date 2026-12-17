import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ACADEMY_COURSES,
  INITIAL_AUDIT_CHECKLIST,
  INITIAL_CLIENT_SHOWCASE,
  INITIAL_INSIGHTS,
  INITIAL_PRODUCTS,
  INITIAL_PROJECTS,
  INITIAL_SERVICES,
  INITIAL_TEAM,
  INITIAL_TESTIMONIALS,
} from '../data/brainbenchData';
import {
  AcademyCourse,
  AuditChecklistItem,
  ClientShowcaseRecord,
  EnquirySubmission,
  EnquiryType,
  InsightArticle,
  ProductItem,
  ProjectCaseStudy,
  ServiceItem,
  TeamMember,
  VerifiedTestimonial,
} from '../types/content';

interface SiteDataContextValue {
  services: ServiceItem[];
  products: ProductItem[];
  clients: ClientShowcaseRecord[];
  courses: AcademyCourse[];
  projects: ProjectCaseStudy[];
  articles: InsightArticle[];
  team: TeamMember[];
  testimonials: VerifiedTestimonial[];
  enquiries: EnquirySubmission[];
  newsletterEmails: string[];
  auditChecklist: AuditChecklistItem[];
  submitEnquiry: (
    payload: Omit<EnquirySubmission, 'id' | 'submittedAt' | 'status'>
  ) => EnquirySubmission;
  updateEnquiryStatus: (id: string, status: EnquirySubmission['status']) => void;
  addProduct: (product: Omit<ProductItem, 'id'>) => void;
  updateProduct: (id: string, updates: Partial<ProductItem>) => void;
  deleteProduct: (id: string) => void;
  addClient: (client: Omit<ClientShowcaseRecord, 'id'>) => void;
  updateClient: (id: string, updates: Partial<ClientShowcaseRecord>) => void;
  deleteClient: (id: string) => void;
  addArticle: (article: Omit<InsightArticle, 'id'>) => void;
  deleteArticle: (id: string) => void;
  addTestimonial: (testimonial: Omit<VerifiedTestimonial, 'id'>) => void;
  deleteTestimonial: (id: string) => void;
  updateTeamMember: (id: string, updates: Partial<TeamMember>) => void;
  toggleAuditStatus: (id: string) => void;
  subscribeNewsletter: (email: string) => { ok: boolean; message: string };
  resetDemoData: () => void;
}

const STORAGE_KEY = 'brainbench_cms_state_v10';

interface PersistedState {
  products: ProductItem[];
  clients: ClientShowcaseRecord[];
  articles: InsightArticle[];
  testimonials: VerifiedTestimonial[];
  enquiries: EnquirySubmission[];
  newsletterEmails: string[];
  team: TeamMember[];
  auditChecklist: AuditChecklistItem[];
}

const DEFAULT_PERSISTED: PersistedState = {
  products: INITIAL_PRODUCTS,
  clients: INITIAL_CLIENT_SHOWCASE,
  articles: INITIAL_INSIGHTS,
  testimonials: INITIAL_TESTIMONIALS,
  enquiries: [],
  newsletterEmails: [],
  team: INITIAL_TEAM,
  auditChecklist: INITIAL_AUDIT_CHECKLIST,
};

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

function loadPersisted(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      products:
        parsed.products && parsed.products.length > 0 ? parsed.products : INITIAL_PRODUCTS,
      clients:
        parsed.clients && parsed.clients.length > 0 ? parsed.clients : INITIAL_CLIENT_SHOWCASE,
      articles: parsed.articles && parsed.articles.length > 0 ? parsed.articles : INITIAL_INSIGHTS,
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : INITIAL_TESTIMONIALS,
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      newsletterEmails: Array.isArray(parsed.newsletterEmails) ? parsed.newsletterEmails : [],
      team: parsed.team && parsed.team.length > 0 ? parsed.team : INITIAL_TEAM,
      auditChecklist:
        parsed.auditChecklist && parsed.auditChecklist.length > 0
          ? parsed.auditChecklist
          : INITIAL_AUDIT_CHECKLIST,
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadPersisted);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [state]);

  const submitEnquiry = (
    payload: Omit<EnquirySubmission, 'id' | 'submittedAt' | 'status'>
  ): EnquirySubmission => {
    const entry: EnquirySubmission = {
      ...payload,
      id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
      submittedAt: new Date().toLocaleString('en-NG', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      status: 'New',
    };
    setState((prev) => ({
      ...prev,
      enquiries: [entry, ...prev.enquiries],
    }));
    return entry;
  };

  const updateEnquiryStatus = (id: string, status: EnquirySubmission['status']) => {
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((item) => (item.id === id ? { ...item, status } : item)),
    }));
  };

  const addProduct = (product: Omit<ProductItem, 'id'>) => {
    const created: ProductItem = {
      ...product,
      id: `prod-${Date.now().toString(36)}`,
    };
    setState((prev) => ({
      ...prev,
      products: [...prev.products, created],
    }));
  };

  const updateProduct = (id: string, updates: Partial<ProductItem>) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }));
  };

  const deleteProduct = (id: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
  };

  const addClient = (client: Omit<ClientShowcaseRecord, 'id'>) => {
    const created: ClientShowcaseRecord = {
      ...client,
      id: `client-${Date.now().toString(36)}`,
    };
    setState((prev) => ({
      ...prev,
      clients: [...prev.clients, created].sort((a, b) => a.displayOrder - b.displayOrder),
    }));
  };

  const updateClient = (id: string, updates: Partial<ClientShowcaseRecord>) => {
    setState((prev) => ({
      ...prev,
      clients: prev.clients
        .map((c) => (c.id === id ? { ...c, ...updates } : c))
        .sort((a, b) => a.displayOrder - b.displayOrder),
    }));
  };

  const deleteClient = (id: string) => {
    setState((prev) => ({
      ...prev,
      clients: prev.clients.filter((c) => c.id !== id),
    }));
  };

  const addArticle = (article: Omit<InsightArticle, 'id'>) => {
    const created: InsightArticle = {
      ...article,
      id: `art-${Date.now().toString(36)}`,
    };
    setState((prev) => ({
      ...prev,
      articles: [created, ...prev.articles],
    }));
  };

  const deleteArticle = (id: string) => {
    setState((prev) => ({
      ...prev,
      articles: prev.articles.filter((a) => a.id !== id),
    }));
  };

  const addTestimonial = (testimonial: Omit<VerifiedTestimonial, 'id'>) => {
    const created: VerifiedTestimonial = {
      ...testimonial,
      id: `test-${Date.now().toString(36)}`,
    };
    setState((prev) => ({
      ...prev,
      testimonials: [created, ...prev.testimonials],
    }));
  };

  const deleteTestimonial = (id: string) => {
    setState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((t) => t.id !== id),
    }));
  };

  const updateTeamMember = (id: string, updates: Partial<TeamMember>) => {
    setState((prev) => ({
      ...prev,
      team: prev.team.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    }));
  };

  const toggleAuditStatus = (id: string) => {
    setState((prev) => ({
      ...prev,
      auditChecklist: prev.auditChecklist.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === 'Verified' ? 'Pending Staff Input' : 'Verified',
            }
          : item
      ),
    }));
  };

  const subscribeNewsletter = (email: string): { ok: boolean; message: string } => {
    const trimmed = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return { ok: false, message: 'Please enter a valid email address.' };
    }
    if (state.newsletterEmails.includes(trimmed)) {
      return { ok: true, message: 'This email address is already subscribed to Brainbench Insights.' };
    }
    setState((prev) => ({
      ...prev,
      newsletterEmails: [trimmed, ...prev.newsletterEmails],
    }));
    return { ok: true, message: 'Subscribed. You will receive verified product updates and engineering briefings.' };
  };

  const resetDemoData = () => {
    setState(DEFAULT_PERSISTED);
  };

  return (
    <SiteDataContext.Provider
      value={{
        services: INITIAL_SERVICES,
        products: state.products,
        clients: state.clients,
        courses: INITIAL_ACADEMY_COURSES,
        projects: INITIAL_PROJECTS,
        articles: state.articles,
        team: state.team,
        testimonials: state.testimonials,
        enquiries: state.enquiries,
        newsletterEmails: state.newsletterEmails,
        auditChecklist: state.auditChecklist,
        submitEnquiry,
        updateEnquiryStatus,
        addProduct,
        updateProduct,
        deleteProduct,
        addClient,
        updateClient,
        deleteClient,
        addArticle,
        deleteArticle,
        addTestimonial,
        deleteTestimonial,
        updateTeamMember,
        toggleAuditStatus,
        subscribeNewsletter,
        resetDemoData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}

export type { EnquiryType };
