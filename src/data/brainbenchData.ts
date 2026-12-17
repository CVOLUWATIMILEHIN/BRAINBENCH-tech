import {
  AcademyCourse,
  AuditChecklistItem,
  HelpArticle,
  InsightArticle,
  ProjectCaseStudy,
  ServiceFAQ,
  ServiceItem,
  TeamMember,
  VerifiedTestimonial,
} from '../types/content';
export {
  EXPANDED_PRODUCTS as INITIAL_PRODUCTS,
  INITIAL_CLIENT_SHOWCASE,
  SOLUTION_INDUSTRY_META,
} from './solutionsCatalogueData';

export const IMAGES = {
  // Official Brainbench Technology corporate logo
  logo: '/images/brainbench-logo.png',

  // Real Brainbench hero event & training slides
  heroSlide1: '/images/hero-slide-1-seminar.jpg',
  heroSlide2: '/images/hero-slide-2-demo.jpg',
  heroSlide3: '/images/hero-slide-3-learners.jpg',
  heroSlide4: '/images/hero-slide-4-presentation.jpg',
  heroSlide5: '/images/hero-slide-5-edge.jpg',

  // Real Brainbench product screenshots
  screenUltraCbtExam: '/images/ultra-cbt-exam.png',
  screenUltraCbtDashboard: '/images/ultra-cbt-dashboard.png',
  screenPortalPro: '/images/portal-pro.png',
  screenLmsElibrary: '/images/lms-elibrary.png',
  screenOLevelVerify: '/images/olevel-verification.png',
  screenElectionUltra: '/assets/aistudio/image_34327ea6.png',

  // Real Brainbench building & facility photos mapped to existing keys
  heroEngineering: '/images/hero-slide-1-seminar.jpg',
  hubWorkspace: '/images/facility-hub-desks.jpg',
  academyTraining: '/images/facility-training-hall-front.jpg',
  infrastructureSolar: '/images/facility-training-hall-wide.jpg',
  aboutStudio: '/images/hero-slide-3-learners.jpg',
  insightsCover: '/images/hero-slide-2-demo.jpg',
  edtechCbtLab: '/images/facility-training-hall-wide.jpg',
  enterpriseDesk: '/images/facility-hub-desks.jpg',
} as const;

export const COMPANY_INFO = {
  name: 'Brainbench Technology',
  legalName: 'Brain Bench Technology Nig. Ltd.',
  domain: 'https://bbtechng.com',
  academyDomain: 'https://bbtechng.vercel.app/',
  email: 'info@bbtechng.com',
  phone: '+234 701 667 0172',
  phoneHref: 'tel:+2347016670172',
  whatsappHref: 'https://wa.me/2347016670172?text=Hello%20Brainbench%20Technology%2C%20I%20would%20like%20to%20discuss%20a%20project%20or%20solution.',
  address: '54, Dalimore Street, Ado-Ekiti, Ekiti State, Nigeria',
  city: 'Ado-Ekiti, Nigeria',
  hours: 'Monday – Friday, 9:00 AM – 6:00 PM WAT',
  mission:
    'To deliver reliable, innovative, and scalable technology solutions that help businesses operate efficiently and grow sustainably.',
  vision:
    'To be a trusted technology partner driving digital transformation across Africa and beyond.',
  mapQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=54+Dalimore+Street+Ado-Ekiti+Ekiti+State+Nigeria',
};

export const INITIAL_TEAM: TeamMember[] = [
  // 1. EXECUTIVE LEADERSHIP
  {
    id: 'team-akwu',
    name: 'Akwu David O.',
    role: 'Managing Director (MD)',
    department: 'Executive Office',
    tier: 'Executive Leadership',
    bio: 'Provides strategic direction, corporate governance, institutional partnerships, and long-term vision across Brainbench Technology, Brainbench Academy, and Brainbench Hub.',
    initials: 'AD',
    photoStatus: 'pending-upload',
    isNamedProfile: true,
  },
  {
    id: 'team-kehinde',
    name: 'Kehinde Olugbemide',
    role: 'Admin Manager',
    department: 'Administration & People',
    tier: 'Executive Leadership',
    bio: 'Oversees office administration, human resources, staff and NYSC corps coordination, compliance records, and daily facility operations at our Ado-Ekiti headquarters.',
    initials: 'KO',
    photoStatus: 'pending-upload',
    isNamedProfile: true,
  },
  {
    id: 'team-salifu',
    name: 'Salifu David',
    role: 'Head of Operations',
    department: 'Operations & Delivery',
    tier: 'Executive Leadership',
    bio: 'Coordinates cross-departmental execution, project timelines, service quality assurance, and institutional delivery across software, training, and infrastructure engagements.',
    initials: 'SD',
    photoStatus: 'pending-upload',
    isNamedProfile: true,
  },
  {
    id: 'team-omobolanle',
    name: 'Omobolanle Olarinmoye',
    role: 'Company Secretary / Front Desk Officer',
    department: 'Executive Office & Front Desk',
    tier: 'Executive Leadership',
    bio: 'Manages corporate secretarial records, executive correspondence, client reception at 54 Dalimore Street, meeting coordination, and front-desk enquiries across all divisions.',
    initials: 'OO',
    photoStatus: 'pending-upload',
    isNamedProfile: true,
  },

  // 2. DEPARTMENTAL HEADS
  {
    id: 'team-omalle',
    name: 'Omalle Anthony O.',
    role: 'HOD, Software Development',
    department: 'Software Development',
    tier: 'Departmental Heads',
    bio: 'Directs software architecture and product engineering across Brainbench’s proprietary platforms, including ULTRA CBT, PORTAL PRO, LMS E-LIBRARY, verification, and payroll systems.',
    initials: 'OA',
    photoStatus: 'pending-upload',
    isNamedProfile: true,
  },
  {
    id: 'team-favour',
    name: 'Favour Chukwu',
    role: 'Lead, Brand Lab (Content & Media)',
    department: 'Brand Lab — Content & Media',
    tier: 'Departmental Heads',
    bio: 'Heads Brainbench Brand Lab, directing corporate storytelling, digital content production, social media communications, visual branding, and product launch campaigns.',
    initials: 'FC',
    photoStatus: 'pending-upload',
    isNamedProfile: true,
  },
  {
    id: 'dept-infra',
    name: 'Infrastructure & Solar Lead',
    role: 'Departmental Head — Networking, CCTV & Solar',
    department: 'Infrastructure & Installations',
    tier: 'Departmental Heads',
    bio: 'Leads structured campus LAN/Wi-Fi installations, CCTV surveillance engineering, enterprise hardware procurement, and load-audited solar power deployments.',
    initials: 'IS',
    photoStatus: 'pending-upload',
    isNamedProfile: false,
  },
  {
    id: 'dept-academy',
    name: 'Academy Programmes Lead',
    role: 'Departmental Head — Brainbench Academy',
    department: 'Brainbench Academy',
    tier: 'Departmental Heads',
    bio: 'Guides curriculum standards, practical cohort schedules, instructor mentorship, and workforce development tracks onsite in Ado-Ekiti and online.',
    initials: 'BA',
    photoStatus: 'pending-upload',
    isNamedProfile: false,
  },

  // 3. CORE ENGINEERING, MEDIA, TRAINING & OPERATIONS STAFF
  {
    id: 'team-timilehin',
    name: 'Oluwatimilehin Vicent Olosunde',
    role: 'Creative Designer / Video Editor',
    department: 'Brand Lab — Content & Media',
    tier: 'Engineering & Operations Staff',
    bio: 'Produces visual designs, motion graphics, product walkthrough videos, event coverage edits, and digital campaign assets for Brainbench Technology, Academy, and Hub.',
    initials: 'OV',
    photoStatus: 'pending-upload',
    isNamedProfile: true,
  },
  {
    id: 'staff-backend-eng',
    name: 'Backend & API Engineer',
    role: 'Software Engineer (Backend Systems)',
    department: 'Software Development',
    tier: 'Engineering & Operations Staff',
    bio: 'Builds and maintains high-reliability server APIs, authentication, database schemas, and institutional portal integrations.',
    initials: 'BE',
    photoStatus: 'pending-upload',
    isNamedProfile: false,
  },
  {
    id: 'staff-frontend-eng',
    name: 'Frontend & Portal Engineer',
    role: 'Software Engineer (Web & Interfaces)',
    department: 'Software Development',
    tier: 'Engineering & Operations Staff',
    bio: 'Crafts responsive browser interfaces for ULTRA CBT, PORTAL PRO, LMS E-LIBRARY, and institutional web platforms.',
    initials: 'FE',
    photoStatus: 'pending-upload',
    isNamedProfile: false,
  },
  {
    id: 'staff-uiux',
    name: 'Product & UI/UX Designer',
    role: 'Product Designer',
    department: 'Software Development & Brand Lab',
    tier: 'Engineering & Operations Staff',
    bio: 'Designs user flows, dashboards, institutional design systems, and accessible digital experiences across Brainbench products.',
    initials: 'PD',
    photoStatus: 'pending-upload',
    isNamedProfile: false,
  },
  {
    id: 'staff-net-solar',
    name: 'Field Network & Solar Technician',
    role: 'Infrastructure Deployment Specialist',
    department: 'Infrastructure & Installations',
    tier: 'Engineering & Operations Staff',
    bio: 'Executes campus Cat6 cabling, inverter & solar array commissioning, CBT lab setups, and CCTV field maintenance.',
    initials: 'IT',
    photoStatus: 'pending-upload',
    isNamedProfile: false,
  },
  {
    id: 'staff-academy-instructor',
    name: 'Technical Training Instructor',
    role: 'Software & Data Instructor',
    department: 'Brainbench Academy',
    tier: 'Engineering & Operations Staff',
    bio: 'Mentors cohort learners across hands-on software development, data analytics, and career readiness workshops.',
    initials: 'TI',
    photoStatus: 'pending-upload',
    isNamedProfile: false,
  },

  // 4. NYSC CORPS MEMBERS (CORPERS) & ATTACHÉS
  {
    id: 'nysc-software',
    name: 'NYSC Software Engineering Corps',
    role: 'NYSC Corps Members — Software & QA',
    department: 'Software Development (NYSC Cohort)',
    tier: 'NYSC Corps Members',
    bio: 'National Youth Service Corps members contributing to application testing, UI refinement, documentation, and internal development sprints.',
    initials: 'NY',
    photoStatus: 'pending-upload',
    isNamedProfile: false,
  },
  {
    id: 'nysc-academy',
    name: 'NYSC Academy & Lab Assistants',
    role: 'NYSC Corps Members — Training Support',
    department: 'Brainbench Academy (NYSC Cohort)',
    tier: 'NYSC Corps Members',
    bio: 'Corps members assisting Academy instructors during live bootcamps, iDEAS cohorts, and hands-on lab troubleshooting.',
    initials: 'NY',
    photoStatus: 'pending-upload',
    isNamedProfile: false,
  },
  {
    id: 'nysc-brand-ops',
    name: 'NYSC Brand Lab & Operations Support',
    role: 'NYSC Corps Members — Media, Admin & Hub',
    department: 'Brand Lab & Administration (NYSC)',
    tier: 'NYSC Corps Members',
    bio: 'Corps members supporting Brand Lab content & media production, office administration, client onboarding, and Hub community hospitality.',
    initials: 'NY',
    photoStatus: 'pending-upload',
    isNamedProfile: false,
  },
];

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-software',
    slug: 'software-digital-systems',
    index: '01',
    title: 'Software & Digital Systems',
    shortTitle: 'Software Systems',
    summary:
      'Proprietary and custom-built operational software for schools, testing centres, libraries, and enterprises—engineered for dependable day-to-day administration.',
    positioning:
      'Operational systems built to replace error-prone spreadsheets and fragmented manual records with structured, auditable digital workflows.',
    problemsSolved: [
      'Manual result collation, transcript delays, and inconsistent institutional records',
      'Slow paper-based examinations prone to marking backlogs and logistical overhead',
      'Disconnected staff payroll calculations, deductions, and audit trails',
      'Unindexed physical and digital library inventories with difficult circulation tracking',
    ],
    offerings: [
      {
        title: 'Institutional Management Portals',
        detail: 'End-to-end academic, admissions, attendance, grading, and parent-student portal systems including PORTAL PRO.',
      },
      {
        title: 'Computer-Based Testing (CBT) Systems',
        detail: 'High-integrity local-network and cloud examination software through ULTRA CBT with automated grading.',
      },
      {
        title: 'Payroll & Financial Workflow Systems',
        detail: 'Structured salary computation, allowance/deduction rules, automated payment preparation, and payslip generation.',
      },
      {
        title: 'Library Automation & Custom Business Software',
        detail: 'Cataloguing, borrowing workflows, e-library distribution, and bespoke organisational software built around your operations.',
      },
    ],
    targetAudience: [
      'Primary, secondary, and tertiary educational institutions',
      'Examination bodies and accredited CBT assessment centres',
      'Private enterprises, cooperatives, and administrative offices',
      'Public-sector agencies modernising internal records',
    ],
    benefits: [
      'Faster administrative turnaround with significantly lower clerical error rates',
      'Role-based access controls protecting academic and financial data',
      'Deployable on local area networks (LAN) or secure cloud hosting to match local connectivity',
      'Direct technical support and onboarding from our Ado-Ekiti engineering team',
    ],
    process: [
      {
        step: '01',
        title: 'Operational Discovery',
        description: 'We audit your existing paper or spreadsheet workflows, user roles, reporting outputs, and hosting constraints.',
      },
      {
        step: '02',
        title: 'Architecture & Configuration',
        description: 'We configure the appropriate Brainbench product—or design custom modules—aligned with your institutional structure.',
      },
      {
        step: '03',
        title: 'Data Migration & Testing',
        description: 'Existing student, staff, or inventory records are structured, validated, and stress-tested prior to live cutover.',
      },
      {
        step: '04',
        title: 'Staff Training & Ongoing Support',
        description: 'Administrators receive hands-on operational training backed by continuous maintenance and technical support.',
      },
    ],
    relatedProjectSlugs: ['institutional-school-portal-deployment', 'automated-cbt-centre-modernisation'],
    faqs: [
      {
        question: 'Can Brainbench software operate reliably when internet connectivity is intermittent?',
        answer:
          'Yes. Systems such as ULTRA CBT and Library Management System can be deployed on local campus networks (LAN) with optional cloud synchronisation, ensuring uninterrupted operation during exams and daily workflows.',
      },
      {
        question: 'Do you customise existing products to match our institutional grading or payroll rules?',
        answer:
          'Yes. During onboarding, our engineering department configures report card formats, grading scales, pay grades, and administrative permissions to match your institutional policies.',
      },
    ],
    image: IMAGES.heroEngineering,
  },
  {
    id: 'srv-web',
    slug: 'web-online-platforms',
    index: '02',
    title: 'Web & Online Platforms',
    shortTitle: 'Web Platforms',
    summary:
      'High-credibility corporate websites, school web platforms, administrative dashboards, and custom web applications engineered for speed, security, and clear communication.',
    positioning:
      'Modern web platforms that present your organisation clearly on every device while connecting seamlessly to real operational workflows.',
    problemsSolved: [
      'Outdated, slow websites that undermine institutional trust on mobile devices',
      'Static brochure sites disconnected from admissions, enquiries, or internal dashboards',
      'Poor search visibility and broken navigation structures that frustrate prospective clients',
      'Hard-to-maintain CMS installations vulnerable to downtime or outdated plugins',
    ],
    offerings: [
      {
        title: 'Corporate & Business Websites',
        detail: 'Structured, responsive company sites built to communicate credibility and capture qualified enquiries.',
      },
      {
        title: 'School Websites & Online Admissions',
        detail: 'Public-facing institutional portals integrated with news updates, prospectuses, and student portal links.',
      },
      {
        title: 'Custom Admin Dashboards & Online Systems',
        detail: 'Browser-based operational portals for internal reporting, client management, and digital service delivery.',
      },
      {
        title: 'Portfolio & Campaign Landing Platforms',
        detail: 'Focused, fast-loading web experiences tailored for programme launches, initiatives, and institutional showcases.',
      },
    ],
    targetAudience: [
      'Growing companies and professional service firms',
      'Schools, colleges, and training institutions',
      'Non-profits, public programmes, and institutional initiatives',
      'Startups launching browser-based digital products',
    ],
    benefits: [
      'Clean mobile-first responsiveness across smartphones, tablets, and desktop screens',
      'Structured SEO metadata, semantic markup, and fast asset delivery',
      'Maintainable architecture that allows authorised staff to publish updates reliably',
      'Integrated enquiry routing and WhatsApp/email conversion pathways',
    ],
    process: [
      {
        step: '01',
        title: 'Information Architecture',
        description: 'We map user journeys, page hierarchy, and conversion goals before visual design begins.',
      },
      {
        step: '02',
        title: 'Interface Design & Content Structuring',
        description: 'We craft clean, brand-aligned layouts with disciplined typography and verified copy.',
      },
      {
        step: '03',
        title: 'Responsive Engineering & QA',
        description: 'We develop semantic, fast-loading pages tested across browsers, screen sizes, and form validations.',
      },
      {
        step: '04',
        title: 'Launch, Handover & Maintenance',
        description: 'We manage domain configuration, SSL security, analytics readiness, and staff content training.',
      },
    ],
    relatedProjectSlugs: ['corporate-web-and-dashboard-platform', 'institutional-school-portal-deployment'],
    faqs: [
      {
        question: 'Can you redesign our existing website without losing our domain or search indexing?',
        answer:
          'Yes. We audit existing URLs, preserve active domain and email records, and configure proper redirects so visitors and search engines transition smoothly.',
      },
      {
        question: 'Will our staff be able to update articles and pages after launch?',
        answer:
          'Yes. We provide straightforward content management interfaces and conduct hands-on handover sessions for your designated staff.',
      },
    ],
    image: IMAGES.aboutStudio,
  },
  {
    id: 'srv-networking',
    slug: 'networking-installations',
    index: '03',
    title: 'Networking & Installations',
    shortTitle: 'Networking & Solar',
    summary:
      'End-to-end physical IT infrastructure—covering structured LAN/Wi-Fi networks, CCTV security surveillance, access control, and dependable solar power systems.',
    positioning:
      'Software only performs as reliably as the network and power beneath it. We engineer the complete physical foundation for uninterrupted operations.',
    problemsSolved: [
      'Unreliable grid power causing server crashes, exam interruptions, and lost productivity',
      'Patchy office or campus Wi-Fi and unstructured cabling that slows down critical systems',
      'Security blind spots across institutional compounds, computer labs, and commercial offices',
      'Unsecured local networks exposed to unauthorised access and bandwidth misuse',
    ],
    offerings: [
      {
        title: 'Solar Power Installations',
        detail: 'Load assessment, solar panel arrays, hybrid inverters, lithium/tubular battery banks, and clean electrical integration.',
      },
      {
        title: 'Structured LAN & Enterprise Wi-Fi',
        detail: 'Cat6/fibre structured cabling, rack dressing, managed switching, campus-wide Wi-Fi coverage, and internet configuration.',
      },
      {
        title: 'CCTV & Physical Security Setups',
        detail: 'HD/IP camera installations, NVR/DVR storage, remote monitoring configuration, and access control setups.',
      },
      {
        title: 'Network Security & Maintenance',
        detail: 'Firewall segmentation, VLAN setup for CBT labs and guest networks, and preventive infrastructure servicing.',
      },
    ],
    targetAudience: [
      'Schools and CBT examination centres needing zero-downtime power and LAN',
      'Corporate offices, clinics, hotels, and retail facilities',
      'Residential estates and institutional campuses requiring CCTV and solar power',
      'Organisations upgrading legacy cabling and internet routing',
    ],
    benefits: [
      'Single accountable engineering partner for power, networking, and security',
      'Proper load calculations and cable management designed for long-term serviceability',
      'Isolated, reliable local networks purpose-built for CBT labs and enterprise apps',
      'Preventive support and rapid fault diagnostics from our technical field engineers',
    ],
    process: [
      {
        step: '01',
        title: 'Site Survey & Load Audit',
        description: 'Our engineers inspect your facility, map signal coverage, and measure exact electrical and bandwidth loads.',
      },
      {
        step: '02',
        title: 'Technical Specification & Bill of Quantities',
        description: 'We deliver a transparent hardware specification covering inverters, batteries, cabling, switches, or camera placements.',
      },
      {
        step: '03',
        title: 'Clean Installation & Labelling',
        description: 'Our field team installs, dresses racks, terminates cabling cleanly, and configures all network and security rules.',
      },
      {
        step: '04',
        title: 'Commissioning & Documentation',
        description: 'Every circuit, port, and camera feed is tested under load and handed over with full operational guidance.',
      },
    ],
    relatedProjectSlugs: ['hybrid-solar-and-campus-lan-infrastructure', 'automated-cbt-centre-modernisation'],
    faqs: [
      {
        question: 'How do you size a solar power installation for an office or CBT hall?',
        answer:
          'We perform a physical appliance and runtime audit on site, calculating peak surge loads, workstation wattage, and desired backup hours before recommending inverter capacity, battery bank size, and panel wattage.',
      },
      {
        question: 'Can CCTV cameras be viewed remotely on authorised mobile devices?',
        answer:
          'Yes. Where internet connectivity is available, we configure encrypted mobile and desktop viewing for authorised administrators alongside local NVR recording.',
      },
    ],
    image: IMAGES.infrastructureSolar,
  },
  {
    id: 'srv-procurement',
    slug: 'tech-sales-procurement',
    index: '04',
    title: 'Tech Sales & Procurement',
    shortTitle: 'Tech Procurement',
    summary:
      'Consultative hardware sourcing and supply of genuine laptops, desktops, networking gear, projectors, and institutional IT equipment for schools, offices, and individuals.',
    positioning:
      'Specification-led procurement that eliminates counterfeit risk, mismatched hardware, and costly downtime.',
    problemsSolved: [
      'Purchasing under-specified computers that struggle with modern software or CBT workloads',
      'Navigating fragmented vendor markets with unclear warranty or authenticity assurances',
      'Coordinating bulk computer lab deliveries, OS setup, and peripheral matching',
      'Budget waste from buying consumer-grade hardware for heavy institutional environments',
    ],
    offerings: [
      {
        title: 'Workstations, Laptops & Lab Systems',
        detail: 'Business-grade laptops, desktop workstations, and uniform computer-lab deployments pre-tested before handover.',
      },
      {
        title: 'Networking & Power Hardware',
        detail: 'Routers, managed switches, access points, UPS units, inverters, and structured cabling supplies.',
      },
      {
        title: 'Office & Classroom Electronics',
        detail: 'Printers, scanners, interactive displays, projectors, and essential institutional accessories.',
      },
      {
        title: 'Pre-Deployment Setup & Advisory',
        detail: 'Specification guidance, bulk procurement scheduling, operating system readiness, and basic hardware onboarding.',
      },
    ],
    targetAudience: [
      'Schools equipping ICT laboratories and CBT examination halls',
      'Businesses onboarding new staff or refreshing office workstations',
      'Government and NGO projects requiring documented hardware supply',
      'Students and professionals sourcing dependable personal computing devices',
    ],
    benefits: [
      'Hardware matched accurately to real workload requirements and budget ceilings',
      'Physical inspection and burn-in verification prior to client delivery',
      'Seamless handover into Brainbench’s installation and networking services',
      'Transparent quotations and dependable local after-sales guidance',
    ],
    process: [
      {
        step: '01',
        title: 'Needs & Budget Consultation',
        description: 'We clarify intended workloads—software development, CBT labs, office administration, or design—and target budgets.',
      },
      {
        step: '02',
        title: 'Specification & Quotation',
        description: 'You receive clear hardware options comparing performance, durability, and total cost of ownership.',
      },
      {
        step: '03',
        title: 'Sourcing & Quality Verification',
        description: 'All sourced units undergo physical and diagnostic verification before dispatch.',
      },
      {
        step: '04',
        title: 'Delivery & Commissioning',
        description: 'Equipment is delivered and, where requested, installed and networked directly into your workspace.',
      },
    ],
    relatedProjectSlugs: ['automated-cbt-centre-modernisation', 'hybrid-solar-and-campus-lan-infrastructure'],
    faqs: [
      {
        question: 'Do you handle bulk procurement for school ICT laboratories?',
        answer:
          'Yes. We supply uniform multi-seat lab hardware packages and can combine supply with LAN cabling, solar backup power, and ULTRA CBT deployment.',
      },
      {
        question: 'Can individuals also purchase laptops or gadgets through Brainbench?',
        answer:
          'Yes. Individuals, Academy learners, and professionals can consult our procurement desk at 54 Dalimore Street, Ado-Ekiti, or request recommendations via email and WhatsApp.',
      },
    ],
    image: IMAGES.insightsCover,
  },
  {
    id: 'srv-education',
    slug: 'education-training',
    index: '05',
    title: 'Education, Training & Capacity Building',
    shortTitle: 'Training & Academy',
    summary:
      'Structured, hands-on digital skills education delivered through Brainbench Academy—preparing students, youths, and institutional staff for modern technical roles.',
    positioning:
      'Practical, mentor-led technology training rooted in real software engineering and infrastructure practice, not outdated slide decks.',
    problemsSolved: [
      'Theoretical IT courses that leave graduates unable to build or maintain real systems',
      'Organisational staff struggling to adopt newly deployed digital portals and tools',
      'Limited access to structured, mentor-guided technical training outside major commercial capitals',
      'Fragmented self-study paths without accountability, code reviews, or recognised certification',
    ],
    offerings: [
      {
        title: 'Brainbench Academy Career Programmes',
        detail: 'Structured tracks in Front-End, Back-End, Mobile Development, Data Analytics, Product/Graphics Design, Cyber Security, and Networking.',
      },
      {
        title: 'Corporate & Institutional Upskilling',
        detail: 'Tailored workshops for school administrators, business teams, and public institutions adopting digital workflows.',
      },
      {
        title: 'Donor & Public Skills Initiatives',
        detail: 'Proven delivery capacity for structured skills programmes, including participation in the World Bank-supported iDEAS Project.',
      },
      {
        title: 'Flexible Onsite & Online Delivery',
        detail: 'Morning and evening sessions available at our Ado-Ekiti campus and remotely via structured virtual cohorts.',
      },
    ],
    targetAudience: [
      'Beginners and university students entering technology careers',
      'Working professionals transitioning into software, data, or security roles',
      'Schools and businesses upskilling administrative and technical staff',
      'Development agencies and institutions commissioning youth digital skills programmes',
    ],
    benefits: [
      'Hands-on project work supervised by practicing engineers and designers',
      'Beginner-friendly structured foundations requiring no prior coding experience',
      'Access to Brainbench Hub’s collaborative learning environment for onsite learners',
      'Recognised certificate of completion awarded upon meeting programme assessments',
    ],
    process: [
      {
        step: '01',
        title: 'Track Selection & Advisory',
        description: 'Learners or organisations choose the appropriate technical track and preferred schedule (onsite/online, morning/evening).',
      },
      {
        step: '02',
        title: 'Guided Practical Instruction',
        description: 'Instructors teach core concepts using modern industry tools, live exercises, and structured weekly assignments.',
      },
      {
        step: '03',
        title: 'Applied Capstone Projects',
        description: 'Participants build real portfolio deliverables reviewed by technical mentors.',
      },
      {
        step: '04',
        title: 'Assessment & Certification',
        description: 'Successful graduates earn their Brainbench Academy certificate and practical portfolio readiness.',
      },
    ],
    relatedProjectSlugs: ['ideas-digital-skills-capacity-delivery'],
    faqs: [
      {
        question: 'Do I need prior programming experience to enrol in Brainbench Academy?',
        answer:
          'No. Foundational tracks are explicitly structured to welcome beginners while steadily progressing into industry-standard workflows and real projects.',
      },
      {
        question: 'Can organisations commission custom staff training programmes?',
        answer:
          'Yes. Brainbench Academy designs dedicated training workshops for schools, private companies, and government offices on digital productivity, portal administration, and technical skills.',
      },
    ],
    image: IMAGES.academyTraining,
  },
  {
    id: 'srv-hub',
    slug: 'brainbench-hub-workspace',
    index: '06',
    title: 'Brainbench Hub — Innovation & Learning Space',
    shortTitle: 'Brainbench Hub',
    summary:
      'A dedicated professional workspace and innovation environment in Ado-Ekiti built for uninterrupted productivity, team collaboration, and technical community growth.',
    positioning:
      'An engineered work environment combining reliable power, structured workspace ergonomics, and proximity to an active technology community.',
    problemsSolved: [
      'Disruptive home or informal work environments hindered by unstable electricity and noise',
      'Remote professionals and freelancers lacking a credible setting for client calls and focused output',
      'Early-stage teams needing collaborative worktables without long-term commercial office overhead',
      'Tech learners seeking a structured space to practice alongside peers and mentors',
    ],
    offerings: [
      {
        title: 'Dedicated & Flexible Workstations',
        detail: 'Comfortable desks designed for deep focus, remote engineering, design, and research work.',
      },
      {
        title: 'Reliable Power & Connectivity',
        detail: 'Backed by Brainbench’s own solar/inverter infrastructure and dependable internet access.',
      },
      {
        title: 'Collaboration & Learning Environment',
        detail: 'Shared zones suited for team sprints, peer code sessions, study groups, and technical discussions.',
      },
      {
        title: 'Workshop & Training Hosting',
        detail: 'Adaptable learning rooms supporting bootcamps, technical seminars, and institutional sessions.',
      },
    ],
    targetAudience: [
      'Remote software engineers, designers, writers, and digital consultants',
      'Startup founders and small project teams collaborating in Ado-Ekiti',
      'Students and Brainbench Academy learners seeking disciplined study space',
      'Organisations hosting technical trainings, meetings, or community workshops',
    ],
    benefits: [
      'Consistent, quiet environment located centrally at 54 Dalimore Street, Ado-Ekiti',
      'Eliminates daily power and connectivity friction for remote professionals',
      'Organic proximity to Brainbench engineers, instructors, and fellow builders',
      'Flexible access inquiries tailored to individuals, teams, or short-term events',
    ],
    process: [
      {
        step: '01',
        title: 'Space Enquiry or Visit',
        description: 'Contact our Hub desk or schedule a walkthrough at 54 Dalimore Street, Ado-Ekiti.',
      },
      {
        step: '02',
        title: 'Plan Selection',
        description: 'Choose individual workspace access, team desk arrangement, or workshop room booking.',
      },
      {
        step: '03',
        title: 'Onboarding & Access',
        description: 'Get connected to workspace Wi-Fi, seating guidelines, and operating hours.',
      },
      {
        step: '04',
        title: 'Work, Learn & Connect',
        description: 'Focus on your work in a structured community of builders and learners.',
      },
    ],
    relatedProjectSlugs: ['ideas-digital-skills-capacity-delivery'],
    faqs: [
      {
        question: 'Where is Brainbench Hub located and what are its operating hours?',
        answer:
          'Brainbench Hub is located at 54, Dalimore Street, Ado-Ekiti, Ekiti State. Standard operating hours are Monday through Friday, 9:00 AM – 6:00 PM WAT.',
      },
      {
        question: 'Can we book space for a team meeting or workshop?',
        answer:
          'Yes. Use the booking enquiry form on the Brainbench Hub page or reach us directly on +234 701 667 0172 to confirm availability and room setup.',
      },
    ],
    image: IMAGES.hubWorkspace,
  },
];

/* INITIAL_PRODUCTS is re-exported from ./solutionsCatalogueData (complete 10-product enterprise portfolio) */

export const INITIAL_ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'course-frontend',
    title: 'Front-End Development',
    category: 'Software Development',
    level: 'Beginner-Friendly to Job-Ready',
    duration: 'Structured Multi-Week Cohort',
    format: 'Onsite (Ado-Ekiti) or Online',
    schedule: 'Morning or Evening Sessions',
    summary:
      'Build responsive, accessible web interfaces using semantic HTML, modern CSS, JavaScript, Visual Studio Code workflows, and contemporary front-end frameworks.',
    outcomes: [
      'Build responsive multi-page interfaces from scratch with clean HTML and CSS',
      'Write modular interactive JavaScript and consume real web APIs',
      'Use Git, GitHub, and modern component-based frameworks in real team workflows',
      'Deliver deployed portfolio projects reviewed by practicing engineers',
    ],
    certification: 'Brainbench Academy Certificate of Completion',
    tuitionNote: 'Confirmed during enrolment consultation (includes iDEAS-aligned tracks where open)',
    ideasAligned: true,
  },
  {
    id: 'course-backend',
    title: 'Back-End Development',
    category: 'Software Development',
    level: 'Beginner-Friendly to Job-Ready',
    duration: 'Structured Multi-Week Cohort',
    format: 'Onsite (Ado-Ekiti) or Online',
    schedule: 'Morning or Evening Sessions',
    summary:
      'Master server-side application engineering, relational and document databases, authentication, REST API architecture, and secure deployment workflows.',
    outcomes: [
      'Design structured databases and write reliable server-side business logic',
      'Build authenticated APIs with input validation and role-based access control',
      'Integrate payment, email, and institutional workflow backends cleanly',
      'Deploy and debug live web applications',
    ],
    certification: 'Brainbench Academy Certificate of Completion',
    tuitionNote: 'Confirmed during enrolment consultation',
    ideasAligned: true,
  },
  {
    id: 'course-mobile',
    title: 'Mobile App Development',
    category: 'Software Development',
    level: 'Beginner-Friendly to Intermediate',
    duration: 'Structured Multi-Week Cohort',
    format: 'Onsite (Ado-Ekiti) or Online',
    schedule: 'Morning or Evening Sessions',
    summary:
      'Design, engineer, and test cross-platform mobile applications tailored for everyday Android and iOS usage across commercial and institutional scenarios.',
    outcomes: [
      'Structure mobile navigation, local storage, and responsive touch layouts',
      'Connect mobile interfaces securely to remote backend APIs',
      'Test performance and usability on physical devices',
      'Package production-ready mobile builds',
    ],
    certification: 'Brainbench Academy Certificate of Completion',
    tuitionNote: 'Confirmed during enrolment consultation',
    ideasAligned: true,
  },
  {
    id: 'course-data',
    title: 'Data Science & Data Analytics',
    category: 'Data & Analytics',
    level: 'Beginner-Friendly to Analytical Practice',
    duration: 'Structured Multi-Week Cohort',
    format: 'Onsite (Ado-Ekiti) or Online',
    schedule: 'Morning or Evening Sessions',
    summary:
      'Learn practical data cleaning, statistical analysis, spreadsheet/SQL querying, visual reporting, and foundational data science workflows using modern industry tools.',
    outcomes: [
      'Clean, normalise, and audit real-world institutional and business datasets',
      'Build clear analytical dashboards and management reports',
      'Query structured datasets and interpret quantitative trends accurately',
      'Present evidence-based analytical findings to stakeholders',
    ],
    certification: 'Brainbench Academy Certificate of Completion',
    tuitionNote: 'Confirmed during enrolment consultation',
    ideasAligned: true,
  },
  {
    id: 'course-design',
    title: 'Graphics & Product Design',
    category: 'Design',
    level: 'Beginner-Friendly',
    duration: 'Structured Multi-Week Cohort',
    format: 'Onsite (Ado-Ekiti) or Online',
    schedule: 'Morning or Evening Sessions',
    summary:
      'Develop strong visual communication and digital interface design skills—covering typography, layout hierarchy, brand systems, and interactive UI prototyping.',
    outcomes: [
      'Apply disciplined layout grids, typography, and colour contrast principles',
      'Create cohesive brand identity collateral for organisations',
      'Design wireframes and interactive UI prototypes for web and mobile products',
      'Collaborate smoothly with software engineers during design handoff',
    ],
    certification: 'Brainbench Academy Certificate of Completion',
    tuitionNote: 'Confirmed during enrolment consultation',
  },
  {
    id: 'course-security-network',
    title: 'Cyber Security & Network Engineering',
    category: 'Infrastructure & Security',
    level: 'Foundational to Applied Practice',
    duration: 'Structured Multi-Week Cohort',
    format: 'Onsite (Ado-Ekiti) or Online',
    schedule: 'Morning or Evening Sessions',
    summary:
      'Hands-on training in computer networking fundamentals, LAN/Wi-Fi architecture, threat awareness, system hardening, and practical defensive security habits.',
    outcomes: [
      'Configure local area networks, IP addressing, routing, and wireless security',
      'Identify common web, endpoint, and organisational security vulnerabilities',
      'Implement practical backup, access control, and network hygiene procedures',
      'Troubleshoot real hardware and connectivity faults systematically',
    ],
    certification: 'Brainbench Academy Certificate of Completion',
    tuitionNote: 'Confirmed during enrolment consultation',
  },
];

export const INITIAL_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'proj-portal',
    slug: 'institutional-school-portal-deployment',
    title: 'Institutional School Management & Student Portal Architecture',
    category: 'Software Systems',
    sector: 'Education Sector (Primary, Secondary & Tertiary Institutions)',
    engagementType: 'Proprietary Software Deployment — PORTAL PRO',
    overview:
      'End-to-end digitisation of student enrolment, continuous assessment recording, automated terminal result compilation, and administrative oversight using Brainbench’s PORTAL PRO platform.',
    challenge:
      'Educational institutions frequently struggle with fragmented paper registers, slow manual end-of-term score collation, delayed parent access to terminal reports, and limited visibility into fee payment histories.',
    solution:
      'Brainbench configured and deployed PORTAL PRO with role-separated dashboards for school leadership, class teachers, bursary officers, and parents—standardising academic records across sessions and automating report sheet generation.',
    technologies: ['PORTAL PRO Platform', 'Role-Based Access Control', 'Automated Grading Engine', 'Responsive Web Portal', 'Secure Cloud Backup'],
    implementationPhases: [
      'Audit of existing class arms, grading bands, and institutional report templates',
      'Structured onboarding of student directories and staff permissions',
      'Hands-on training workshops for teachers and administrative officers',
      'Live term cutover with dedicated end-of-term compilation support',
    ],
    outcomes: [
      'Unified digital academic record keeping across multiple terms and academic sessions',
      'Streamlined score entry for teachers with automated grade and average calculations',
      'Direct, mobile-accessible portal viewing for verified students and parents',
    ],
    image: IMAGES.heroEngineering,
    verificationNote: 'Representative Brainbench PORTAL PRO delivery profile. Named institutional client references are provided directly during procurement consultations.',
  },
  {
    id: 'proj-cbt',
    slug: 'automated-cbt-centre-modernisation',
    title: 'Turnkey Computer-Based Testing (CBT) Centre Architecture',
    category: 'Education Infrastructure',
    sector: 'Schools & Examination Assessment Centres',
    engagementType: 'Integrated Software, LAN Networking & Power Delivery',
    overview:
      'Integrated deployment combining Brainbench’s ULTRA CBT examination platform, structured local area networking, workstation procurement, and inverter/solar power continuity for examination halls.',
    challenge:
      'Running reliable digital examinations requires more than software alone: unstable electricity, poorly cabled workstations, and internet dropouts can derail entire examination schedules.',
    solution:
      'Brainbench delivered an integrated stack: locally hosted ULTRA CBT server architecture, neatly terminated Cat6 Ethernet switching to candidate workstations, invigilator monitoring controls, and dedicated backup power.',
    technologies: ['ULTRA CBT', 'Local Campus Server (LAN)', 'Managed Ethernet Switching', 'Hybrid Inverter & Solar Backup', 'Workstation Procurement'],
    implementationPhases: [
      'Physical hall layout, power load measurement, and cabling topology design',
      'Workstation procurement verification and structured Cat6 rack termination',
      'ULTRA CBT server installation, subject bank setup, and proctor training',
      'Full-load mock sitting prior to live candidate examinations',
    ],
    outcomes: [
      'Zero external internet dependency during active local-network examinations',
      'Instant automated grading and exportable candidate score broadsheets',
      'Continuous examination operation protected against grid power fluctuations',
    ],
    image: IMAGES.infrastructureSolar,
    verificationNote: 'Verified Brainbench multi-disciplinary delivery capability combining Software, Procurement, and Networking divisions.',
  },
  {
    id: 'proj-solar-lan',
    slug: 'hybrid-solar-and-campus-lan-infrastructure',
    title: 'Hybrid Solar Power, Structured LAN & CCTV Security Installation',
    category: 'Networking & Solar',
    sector: 'Commercial Offices, Schools & Institutional Facilities',
    engagementType: 'Infrastructure Engineering & Commissioning',
    overview:
      'Combined electrical power resilience, enterprise network cabling, Wi-Fi coverage, and IP CCTV surveillance engineered by Brainbench’s Networking & Installations team.',
    challenge:
      'Organisations often hire separate uncoordinated technicians for solar power, internet networking, and CCTV cameras—resulting in overloaded inverters, messy cabling, and frequent fault disputes.',
    solution:
      'Led by Brainbench’s network and field engineering team, power load budgets, rack cabling, VLAN-segmented Wi-Fi access points, and security NVR storage are designed and commissioned as one cohesive infrastructure plan.',
    technologies: ['Solar PV & Hybrid Inverters', 'Battery Storage Banks', 'Structured Cat6 LAN', 'Managed Wi-Fi Access Points', 'IP CCTV & NVR Monitoring'],
    implementationPhases: [
      'Site wattage audit, camera sightline survey, and wireless coverage mapping',
      'Bill of quantities and authentic hardware sourcing',
      'Structured conduit routing, rack dressing, solar mounting, and NVR setup',
      'Load testing, remote access handover, and maintenance briefing',
    ],
    outcomes: [
      'Dependable daytime and backup electrical power for critical office and lab systems',
      'Clean, labelled network racks that simplify future expansion and troubleshooting',
      'Continuous facility monitoring with clear local storage and authorised remote viewing',
    ],
    image: IMAGES.infrastructureSolar,
    verificationNote: 'Verified service delivery architecture executed by Brainbench’s Infrastructure & Installations department.',
  },
  {
    id: 'proj-web-dashboard',
    slug: 'corporate-web-and-dashboard-platform',
    title: 'Corporate Web Platform & Administrative Dashboard Delivery',
    category: 'Web Platforms',
    sector: 'Corporate Organisations & Digital Service Providers',
    engagementType: 'Web Design, Engineering & CMS Implementation',
    overview:
      'Design and engineering of responsive institutional websites coupled with structured administrative dashboards for enquiries, content publishing, and operational reporting.',
    challenge:
      'Many growing Nigerian organisations rely on slow template websites with broken mobile layouts, outdated content, and unmonitored contact forms.',
    solution:
      'Brainbench builds clean, semantic web platforms featuring clear service positioning, structured enquiry capture, SEO-ready metadata, and intuitive administrative tools for internal teams.',
    technologies: ['Responsive Web Architecture', 'Admin Content Dashboards', 'SEO & Structured Metadata', 'Form Validation & Routing', 'SSL & Performance Hardening'],
    implementationPhases: [
      'Information architecture audit and brand visual alignment',
      'Responsive component design and verified content structuring',
      'Interactive form integration, cross-device QA, and performance checks',
      'Domain deployment and staff content management handover',
    ],
    outcomes: [
      'Consistent institutional presentation across desktop and mobile devices',
      'Direct enquiry routing via structured web forms, email, and WhatsApp',
      'Streamlined internal publishing without technical bottlenecks',
    ],
    image: IMAGES.aboutStudio,
    verificationNote: 'Verified capability of Brainbench Technology’s Web & Online Platforms team.',
  },
  {
    id: 'proj-ideas',
    slug: 'ideas-digital-skills-capacity-delivery',
    title: 'Applied Digital Skills Capacity Building & World Bank iDEAS Delivery',
    category: 'Education Infrastructure',
    sector: 'Youth Workforce Development & Technical Education',
    engagementType: 'Brainbench Academy & Brainbench Hub Delivery',
    overview:
      'Structured practical technology training delivered through Brainbench Academy and Brainbench Hub—equipping learners in Ado-Ekiti and online with job-ready software, mobile, and data analytics skills, including delivery aligned with the World Bank-supported iDEAS Project.',
    challenge:
      'Bridging the gap between theoretical academic study and practical, hireable software and digital engineering competence requires disciplined mentorship, reliable workstations, and steady power.',
    solution:
      'Leveraging Brainbench Academy’s structured curricula (Front-End, Back-End, Mobile App Development, Data Science/Analytics, Design, Cyber Security) alongside Brainbench Hub’s powered workspace, participants complete hands-on projects in morning and evening cohorts.',
    technologies: ['Modern Web & Mobile Stacks', 'Visual Studio Code & Git', 'Data Analytics Tooling', 'Onsite Lab Workstations', 'Virtual Cohort Platform'],
    implementationPhases: [
      'Candidate onboarding and track orientation (beginner-accessible entry)',
      'Instructor-led hands-on workshops and weekly practical exercises',
      'Guided real-world project builds and technical feedback reviews',
      'Final practical assessment and recognised certificate award',
    ],
    outcomes: [
      'Accessible pathways for beginners with no prior coding background to build real digital projects',
      'Flexible onsite (54 Dalimore Street, Ado-Ekiti) and virtual participation options',
      'Proven institutional capacity to deliver structured skills programmes such as the World Bank-supported iDEAS initiative',
    ],
    image: IMAGES.academyTraining,
    verificationNote: 'Verified Brainbench Academy (bbtechng.vercel.app) programme scope and World Bank-supported iDEAS Project affiliation.',
  },
];

export const INITIAL_INSIGHTS: InsightArticle[] = [
  {
    id: 'art-cbt-lan',
    slug: 'designing-resilient-cbt-halls-for-nigerian-schools',
    title: 'Designing Resilient Computer-Based Testing Halls: Software, LAN & Power Together',
    category: 'EdTech & Assessment',
    publishedDate: 'November 2026',
    readTime: '5 min read',
    authorName: 'Omalle Anthony O.',
    authorRole: 'HOD, Software Development',
    excerpt:
      'Why reliable computer-based examinations depend equally on LAN-first exam software, disciplined structured cabling, and correctly sized solar backup power.',
    featured: true,
    image: IMAGES.insightsCover,
    body: [
      'Across secondary schools, colleges, and examination centres in Nigeria, computer-based testing (CBT) has moved from an occasional experiment to a core academic expectation. Yet many institutions discover the hard way that installing testing software on an unprepared lab invites examination-day disruption.',
      'True assessment resilience comes from treating software, local networking, and electrical power as one integrated architecture. When an examination depends solely on external mobile broadband, a single telecom dip can halt a sitting of 100 candidates. Deploying a LAN-first system like ULTRA CBT on a local campus server ensures sub-second response times completely independent of external internet connectivity.',
      'Equally critical is physical network discipline. Unmanaged daisy-chained switches and unlabelled patch leads introduce packet drops under simultaneous exam submission loads. Structured Cat6 cabling terminated into a properly ventilated rack with managed switching keeps candidate traffic predictable and easy to diagnose.',
      'Finally, power sizing cannot be guesswork. Every workstation, monitor, switch, and local server should be audited for real wattage before selecting an inverter and battery bank. When software engineering and physical infrastructure are planned together from day one, examination officers can focus entirely on academic integrity rather than firefighting outages.',
    ],
  },
  {
    id: 'art-portal-adoption',
    slug: 'moving-school-administration-beyond-paper-registers',
    title: 'Moving School Administration Beyond Paper Registers Without Disrupting Term Operations',
    category: 'Software Engineering',
    publishedDate: 'October 2026',
    readTime: '4 min read',
    authorName: 'Akwu David O.',
    authorRole: 'Managing Director, Brainbench Technology',
    excerpt:
      'A practical four-step adoption playbook for school leaders transitioning student records, terminal grading, and fee tracking onto a unified digital portal.',
    image: IMAGES.heroEngineering,
    body: [
      'School proprietors and principals rarely doubt the value of digital portals; their hesitation almost always stems from implementation risk. Switching records mid-term without structured onboarding can overwhelm teachers and frustrate parents.',
      'Successful transitions start with clean taxonomy mapping before any user logs in. Confirming exact class arms, subject combinations, continuous assessment weights, and institutional report-card layouts prevents avoidable rework during exam week.',
      'Second, adopt phased departmental onboarding. Start by verifying student and staff rosters, then train teachers on score entry well ahead of terminal exams while training bursary staff independently on fee schedules and receipt tracking.',
      'With platforms such as PORTAL PRO, combining clear role-based interfaces with local, responsive technical support turns digital transformation into an immediate administrative relief rather than an extra burden on staff.',
    ],
  },
  {
    id: 'art-solar-networking',
    slug: 'load-auditing-commercial-solar-and-network-racks',
    title: 'Why Load Auditing Is the Most Overlooked Step in Office Solar & IT Installations',
    category: 'Infrastructure & Power',
    publishedDate: 'September 2026',
    readTime: '5 min read',
    authorName: 'Kehinde Olugbemide',
    authorRole: 'Admin Manager, Brainbench Technology',
    excerpt:
      'How accurate electrical load measurement prevents premature battery wear, protects sensitive network switches, and delivers dependable office uptime.',
    image: IMAGES.infrastructureSolar,
    body: [
      'Many offices and institutions invest significantly in solar and inverter setups only to experience premature battery degradation within months. In most cases, the root cause is not hardware quality—it is the absence of a disciplined pre-installation load audit.',
      'Before specifying inverter kVA ratings, solar panel arrays, or battery storage capacity, engineers must separate critical IT loads (servers, switches, workstations, CCTV NVRs, lighting) from high-surge non-essential appliances.',
      'Clean electrical isolation also protects network hardware. Powering structured network racks and CCTV recorders through properly earthed, surge-protected inverter circuits dramatically reduces router lockups and NVR hard-drive corruption.',
      'At Brainbench Technology, every networking and solar engagement starts with a documented site inspection and realistic runtime calculation—ensuring clients invest once in infrastructure engineered to last.',
    ],
  },
  {
    id: 'art-academy-skills',
    slug: 'bridging-theory-and-practice-in-nigerian-tech-education',
    title: 'Bridging Theory and Practice: What Actually Prepares Beginners for Software & Data Roles',
    category: 'Digital Skills',
    publishedDate: 'August 2026',
    readTime: '4 min read',
    authorName: 'Salifu David',
    authorRole: 'Head of Operations, Brainbench Technology',
    excerpt:
      'Lessons from mentoring onsite and virtual learners across software development, mobile engineering, and data analytics cohorts in Ado-Ekiti.',
    image: IMAGES.academyTraining,
    body: [
      'Enthusiasm for technology careers across Nigeria has never been higher, yet many aspiring developers struggle to translate self-paced video tutorials into hireable engineering competence.',
      'The missing ingredient is structured, feedback-driven practice. Writing real code inside a disciplined schedule, debugging unfamiliar errors with an experienced instructor, and shipping working capstone projects builds confidence that passive watching cannot replicate.',
      'At Brainbench Academy, both our regular cohorts and our delivery within initiatives such as the World Bank-supported iDEAS Project focus heavily on practical tooling—version control, modern code editors, real database design, and structured design critiques.',
      'Paired with flexible morning and evening tracks and access to Brainbench Hub’s collaborative workspace, learners with zero prior coding experience can progress steadily into capable, job-ready practitioners.',
    ],
  },
];

export const INITIAL_TESTIMONIALS: VerifiedTestimonial[] = [];

export const INITIAL_AUDIT_CHECKLIST: AuditChecklistItem[] = [
  {
    id: 'aud-1',
    area: 'Brand & Contact',
    item: 'Company Name, Ado-Ekiti Address, Email, Phone & Working Hours',
    status: 'Verified',
    notes: 'Verified from bbtechng.com: 54 Dalimore Street, Ado-Ekiti; info@bbtechng.com; +234 701 667 0172; Mon–Fri 9am–6pm.',
  },
  {
    id: 'aud-2',
    area: 'Mission & Vision',
    item: 'Official Mission & Vision Statements',
    status: 'Verified',
    notes: 'Exact verified mission and vision statements imported from bbtechng.com.',
  },
  {
    id: 'aud-3',
    area: 'Leadership & Team',
    item: 'Leadership, Department Heads & Core Staff (Akwu David O., Kehinde Olugbemide, Salifu David, Omalle Anthony O., Favour Chukwu, Omobolanle Olarinmoye, Oluwatimilehin Vicent Olosunde)',
    status: 'Verified',
    notes: 'Confirmed names and titles updated across Executive Leadership, Departmental Heads, Administration, and Brand Lab.',
  },
  {
    id: 'aud-4',
    area: 'Software Portfolio (11 Products)',
    item: 'ULTRA CBT, PORTAL PRO, LMS E-LIBRARY, Election Ultra, Hotel MGT, Hospital MGT, Result Verification, O’Level Verification, Payroll, Library MGT, E-Timetable',
    status: 'Verified',
    notes: 'All 11 dedicated product landing pages & interactive workspaces live, including Election Ultra (electionultra.com) and real product screenshots.',
  },
  {
    id: 'aud-5',
    area: 'Client Showcase',
    item: 'Verified Clients (Al-Hikmah University Ilorin, FABOTAS College, FAMSAS College of Health, EKSUTH College of Nursing Sciences, World Bank iDEAS Delivery)',
    status: 'Verified',
    notes: 'Al-Hikmah University, FABOTAS College (fabotascollege.edu.ng), FAMSAS College of Health (famsascollegeofhealth.edu.ng), EKSUTHCONS (ecampus.eksuthcons.edu.ng), and World Bank iDEAS Delivery verified with live links.',
  },
  {
    id: 'aud-6',
    area: 'Client Testimonials',
    item: 'Attributable Client Endorsements & Named Testimonials',
    status: 'Pending Staff Input',
    notes: 'No testimonials fabricated. Authorised staff can publish verified client quotes directly from the Testimonials tab here.',
  },
  {
    id: 'aud-7',
    area: 'Product Screenshots',
    item: 'Official Production UI Captures for Healthcare, Hospitality & Verification Platforms',
    status: 'Pending Staff Input',
    notes: 'Interactive functional UI workspaces are active across all 10 products; attach official production screenshot URLs in the Products CMS tab once cleared.',
  },
  {
    id: 'aud-8',
    area: 'Company Photography',
    item: 'Original Onsite Facility & Team Headshot Photographs',
    status: 'Pending Staff Input',
    notes: 'Editorial visual representations are active; replace with official Ado-Ekiti office and staff photographs when ready.',
  },
];

export const GENERAL_FAQS: { category: string; items: ServiceFAQ[] }[] = [
  {
    category: 'Software Products & Demos',
    items: [
      {
        question: 'How do we request a live demonstration of ULTRA CBT, PORTAL PRO, or Payroll System?',
        answer:
          'You can explore the interactive demonstrations directly on each product page and submit the Request a Demo form, or contact us via info@bbtechng.com or +234 701 667 0172 to schedule a guided walkthrough with our software engineering team.',
      },
      {
        question: 'Can your software run on a local network without continuous internet?',
        answer:
          'Yes. ULTRA CBT, Library Management System, and Payroll System support local-network (LAN) deployments so schools and offices remain productive regardless of external internet conditions.',
      },
      {
        question: 'Do you provide staff training after deploying a software platform?',
        answer:
          'Yes. Every deployment includes structured hands-on onboarding for administrators, teachers, bursars, or librarians, plus ongoing technical support.',
      },
    ],
  },
  {
    category: 'Infrastructure, Networking & Procurement',
    items: [
      {
        question: 'Do you carry out site surveys before quoting for solar or networking installations?',
        answer:
          'Yes. Our engineers conduct a physical load and coverage assessment before issuing a technical specification and Bill of Quantities.',
      },
      {
        question: 'Can Brainbench equip a complete computer laboratory from scratch?',
        answer:
          'Yes. We deliver turnkey ICT and CBT labs covering computer procurement, structured LAN cabling, managed switches, solar/inverter backup power, CCTV surveillance, and ULTRA CBT software.',
      },
    ],
  },
  {
    category: 'Brainbench Academy & Brainbench Hub',
    items: [
      {
        question: 'Are Brainbench Academy courses open to complete beginners?',
        answer:
          'Yes. Our core programmes in Front-End, Back-End, Mobile Development, Data Analytics, Design, and Cyber Security are structured to guide beginners step by step into practical competence.',
      },
      {
        question: 'Can I attend Brainbench Academy online if I am outside Ado-Ekiti?',
        answer:
          'Yes. Brainbench Academy runs both onsite classes at 54 Dalimore Street, Ado-Ekiti, and structured online cohorts with flexible morning and evening options.',
      },
      {
        question: 'How do I book a workspace or meeting space at Brainbench Hub?',
        answer:
          'Submit a booking enquiry on the Brainbench Hub page, call +234 701 667 0172, or visit us at 54 Dalimore Street, Ado-Ekiti during operating hours (Monday–Friday, 9:00 AM – 6:00 PM).',
      },
    ],
  },
];

export const HELP_ARTICLES: HelpArticle[] = [
  {
    id: 'help-demo',
    category: 'Products & Demos',
    title: 'Preparing for a PORTAL PRO or ULTRA CBT Deployment Consultation',
    summary: 'Checklist of institutional details that help our engineers tailor your live demo and deployment plan.',
    steps: [
      'Confirm approximate student, candidate, or staff headcount.',
      'Note whether you prefer local campus server (LAN), cloud hosting, or hybrid access.',
      'Gather sample report cards, grading scales, or exam subject lists if applicable.',
      'Submit your preferred consultation date via our Contact or Product Demo form.',
    ],
  },
  {
    id: 'help-solar',
    category: 'Services & Delivery',
    title: 'How Our Site Survey Works for Solar, LAN & CCTV Installations',
    summary: 'What to expect when scheduling our Infrastructure & Installations team for your office or campus.',
    steps: [
      'Share your facility location and target equipment count via email, phone, or WhatsApp.',
      'Our network engineer schedules an onsite electrical load and structural cabling walkthrough.',
      'You receive a clear Bill of Quantities separating hardware, installation, and commissioning.',
      'Upon approval, our field team installs, labels, tests under load, and hands over documentation.',
    ],
  },
  {
    id: 'help-academy',
    category: 'Brainbench Academy',
    title: 'Enrolling in a Brainbench Academy Cohort (Onsite or Online)',
    summary: 'Step-by-step registration guide for prospective learners and sponsoring organisations.',
    steps: [
      'Review available tracks on the Brainbench Academy page and select your preferred specialisation.',
      'Indicate whether you prefer Onsite (Ado-Ekiti) or Online study and Morning or Evening sessions.',
      'Submit the Enrolment Enquiry form to receive the current cohort calendar and confirmed fee schedule.',
      'Complete registration and attend cohort orientation with our Head of Academy.',
    ],
  },
  {
    id: 'help-hub',
    category: 'Brainbench Hub',
    title: 'Workspace Guidelines & Booking Brainbench Hub',
    summary: 'Everything remote professionals, startups, and workshop organisers need to know before visiting.',
    steps: [
      'Brainbench Hub operates Monday through Friday, 9:00 AM – 6:00 PM WAT at 54 Dalimore Street, Ado-Ekiti.',
      'Submit an individual workspace or group/workshop booking enquiry at least 24 hours in advance for team sessions.',
      'Connect seamlessly to workspace Wi-Fi and backed-up power stations upon check-in.',
    ],
  },
  {
    id: 'help-support',
    category: 'Technical Support',
    title: 'Reaching Technical Support for Deployed Systems',
    summary: 'Direct escalation channels for existing software, website, and infrastructure clients.',
    steps: [
      'Use the Support Enquiry option on the Contact page with your organisation name and system name.',
      'For urgent operational issues during business hours (Mon–Fri, 9:00 AM – 6:00 PM), call +234 701 667 0172.',
      'For non-urgent requests or screenshots, email info@bbtechng.com or message our official WhatsApp line.',
    ],
  },
];
