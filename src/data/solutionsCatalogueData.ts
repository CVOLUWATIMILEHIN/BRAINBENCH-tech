import {
  ClientShowcaseRecord,
  ProductItem,
  SolutionIndustryCategory,
} from '../types/content';

export const SOLUTION_INDUSTRY_META: {
  category: SolutionIndustryCategory;
  index: string;
  headline: string;
  summary: string;
  image: string;
}[] = [
  {
    category: 'Education Technology',
    index: '01',
    headline: 'Assessment, institutional portals, libraries, and academic continuity.',
    summary:
      'Purpose-built software engineered for primary schools, secondary institutions, colleges, and universities—supporting both local campus servers (LAN) and secure cloud access.',
    image: '/images/ultra-cbt-exam.png',
  },
  {
    category: 'Healthcare Technology',
    index: '02',
    headline: 'Structured clinical records, patient reception, and hospital administration.',
    summary:
      'Organised healthcare information workflows designed to help clinics and hospitals coordinate patient registration, billing, pharmacy inventory, and departmental reporting.',
    image: '/images/facility-hub-desks.jpg',
  },
  {
    category: 'Hospitality Technology',
    index: '03',
    headline: 'Front-desk reservations, room inventory, and guest billing accountability.',
    summary:
      'Operational hospitality software connecting front-office check-ins, room availability, housekeeping readiness, and revenue summaries for hotels and guest houses.',
    image: '/images/facility-training-hall-front.jpg',
  },
  {
    category: 'Enterprise & Business Management',
    index: '04',
    headline: 'Repeatable payroll runs, financial schedules, and internal workflow control.',
    summary:
      'Reliable back-office enterprise platforms replacing fragile spreadsheets with structured salary computation, deductions, approvals, and auditable reporting.',
    image: '/images/hero-slide-2-demo.jpg',
  },
  {
    category: 'Digital Platforms & Institutional Systems',
    index: '05',
    headline: 'Credential verification, O’Level screening, and institutional scheduling.',
    summary:
      'High-integrity verification and administrative automation systems safeguarding admissions screening, academic credentials, and campus timetable coordination.',
    image: '/images/olevel-verification.png',
  },
];

export const EXPANDED_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-ultracbt',
    slug: 'ultra-cbt',
    demoKey: 'ultra-cbt',
    name: 'ULTRA CBT',
    category: 'Computer-Based Testing System',
    industryCategory: 'Education Technology',
    featured: true,
    screenshotUrl: '/images/ultra-cbt-exam.png',
    demoEnquiryDestination: '#request-demo',
    tagline:
      'Structured computer-based testing engineered for speed, integrity, and instant objective grading.',
    overview:
      'ULTRA CBT is Brainbench Technology’s dedicated computer-based examination management platform built for schools, colleges, universities, and testing centres. It streamlines question-bank authoring, timed candidate delivery, live invigilation visibility, and immediate objective grading—running reliably over local area networks (LAN) or cloud infrastructure.',
    positioning:
      'Designed to eliminate paper printing overhead, manual script collation, and examination delays while keeping invigilators in full control of every sitting.',
    keyCapabilities: [
      {
        title: 'Structured Question Bank',
        description:
          'Organise objective and multi-subject questions by class, subject, and term with randomisation to reduce seat-neighbour copying.',
      },
      {
        title: 'Resilient Candidate Exam Interface',
        description:
          'Clean, distraction-free exam timer, question navigation grid, answer persistence on accidental refresh, and automatic submission on timeout.',
      },
      {
        title: 'Real-Time Invigilator Console',
        description:
          'Track active candidates, remaining durations, submission counts, and session status from a centralised proctor view.',
      },
      {
        title: 'Automated Scoring & Result Export',
        description:
          'Instant script grading upon submission with exportable broadsheets ready for institutional record keeping or PORTAL PRO integration.',
      },
    ],
    featuresAndBenefits: [
      {
        feature: 'LAN-First & Cloud Deployment Support',
        benefit:
          'Conduct uninterrupted high-volume tests inside school ICT labs even without external internet access.',
      },
      {
        feature: 'Per-Candidate Question & Option Shuffling',
        benefit:
          'Strengthens assessment integrity across densely seated computer laboratories.',
      },
      {
        feature: 'Automatic Answer Checkpointing',
        benefit:
          'Protects candidate progress if a workstation restarts or experiences a brief network interruption.',
      },
      {
        feature: 'Instant Score Sheet Generation',
        benefit:
          'Cuts post-exam marking turnaround from days to minutes for teachers and examination officers.',
      },
    ],
    targetUsers: [
      'Secondary schools conducting continuous assessments, mock exams, and terminal CBT papers',
      'Tertiary institutions running general studies and high-enrolment departmental tests',
      'Accredited CBT centres and examination preparation academies',
      'Organisations administering recruitment aptitude screenings',
    ],
    deploymentModels: [
      {
        mode: 'Local Campus Server (LAN)',
        detail:
          'Installed on an onsite server inside your ICT hall for ultra-low latency and zero internet dependency during live exams.',
      },
      {
        mode: 'Cloud Hosted Instance',
        detail:
          'Accessible across campuses or remote candidate locations through secure browser authentication.',
      },
      {
        mode: 'Turnkey Lab Bundle',
        detail:
          'Combined with Brainbench’s hardware procurement, structured LAN cabling, and solar power installation.',
      },
    ],
    implementationSteps: [
      {
        step: '01',
        title: 'Lab Readiness Assessment',
        description:
          'We verify workstation readiness, local network routing, and backup power capacity.',
      },
      {
        step: '02',
        title: 'Platform Installation & Branding',
        description:
          'ULTRA CBT is configured with your institution’s identity, subjects, classes, and administrator accounts.',
      },
      {
        step: '03',
        title: 'Examiner & Invigilator Walkthrough',
        description:
          'Teachers learn how to upload question sets, schedule exam windows, and monitor live sittings.',
      },
      {
        step: '04',
        title: 'Dry-Run Sitting & Live Support',
        description:
          'A supervised practice test verifies full stability before official examination days.',
      },
    ],
    faqs: [
      {
        question: 'Does ULTRA CBT require active internet during an examination?',
        answer:
          'No. When deployed in Local Campus Server (LAN) mode, all candidate workstations communicate directly with your onsite server over Ethernet or local Wi-Fi.',
      },
      {
        question: 'Can results from ULTRA CBT feed into our school portal?',
        answer:
          'Yes. Scores can be exported in structured tabular formats and aligned with PORTAL PRO academic grading sheets.',
      },
    ],
  },
  {
    id: 'prod-portalpro',
    slug: 'portal-pro',
    demoKey: 'portal-pro',
    name: 'PORTAL PRO',
    category: 'Institutional Portal & School Management System',
    industryCategory: 'Education Technology',
    featured: true,
    screenshotUrl: '/images/portal-pro.png',
    demoEnquiryDestination: '#request-demo',
    tagline:
      'One unified digital backbone for academic records, student portals, fee tracking, and institutional leadership.',
    overview:
      'PORTAL PRO is Brainbench Technology’s flagship institutional portal designed to digitise school, college, and university administration. It connects management, bursars, faculty, students, and parents through structured role-based dashboards—covering admissions, class enrolment, continuous assessment, terminal report sheets, attendance, and fee visibility.',
    positioning:
      'Replaces scattered paper files and disconnected spreadsheets with a single verifiable source of institutional truth.',
    keyCapabilities: [
      {
        title: 'Centralised Student & Staff Directory',
        description:
          'Maintain complete student profiles, admission histories, class or level promotions, and staff role assignments across academic sessions.',
      },
      {
        title: 'Academic Grading & Result Compilation',
        description:
          'Educators enter continuous assessment and exam scores directly; PORTAL PRO computes totals, grades, averages, and printable report cards.',
      },
      {
        title: 'Bursary & Fee Visibility',
        description:
          'Track termly or sessional invoices, payment statuses, receipts, and outstanding balances transparently for administrators and families.',
      },
      {
        title: 'Dedicated Student & Parent Access',
        description:
          'Secure individual portal login enabling verified result checking, timetable updates, notices, and academic history review.',
      },
    ],
    featuresAndBenefits: [
      {
        feature: 'Role-Based Administrative Dashboards',
        benefit:
          'Principals, registrars, teachers, bursars, and students each see strictly the workflows and data authorised for their role.',
      },
      {
        feature: 'Automated Terminal Result Sheets',
        benefit:
          'Eliminates manual calculation errors and speeds up end-of-term reporting.',
      },
      {
        feature: 'Session & Term Archiving',
        benefit:
          'Retains multi-year academic records for instant transcript retrieval and alumni verification.',
      },
      {
        feature: 'Institutional Branding & Custom Domain',
        benefit:
          'Deploys seamlessly alongside your institutional website under your own identity.',
      },
    ],
    targetUsers: [
      'Private and public primary and secondary schools',
      'Universities, polytechnics, colleges of education, and continuing-education directorates',
      'Multi-campus school groups needing consolidated administrative oversight',
      'School proprietors seeking real-time visibility into enrolment and fee records',
    ],
    deploymentModels: [
      {
        mode: 'Managed Cloud Deployment',
        detail:
          'Always-available browser access for administrators, faculty, students, and parents from desktop or mobile devices.',
      },
      {
        mode: 'Institutional Website + Portal Suite',
        detail:
          'Paired with a modern institutional website built by Brainbench’s Web & Online Platforms team.',
      },
    ],
    implementationSteps: [
      {
        step: '01',
        title: 'Academic Structure Mapping',
        description:
          'We configure your departments, classes, subjects, grading bands, and institutional report sheet template.',
      },
      {
        step: '02',
        title: 'Student & Staff Onboarding',
        description:
          'Existing rosters are cleanly imported and verified with role-based login credentials.',
      },
      {
        step: '03',
        title: 'Faculty & Bursar Training',
        description:
          'Hands-on training ensures every department can record scores, attendance, and fees confidently.',
      },
      {
        step: '04',
        title: 'Sessional Support & Upgrades',
        description:
          'Continuous assistance across result compilation periods and new-session promotions.',
      },
    ],
    faqs: [
      {
        question: 'Can parents and students check results on a smartphone?',
        answer:
          'Yes. PORTAL PRO is fully responsive across smartphones, tablets, and desktop computers with printable report sheet views.',
      },
      {
        question: 'How long does it take to onboard an institution onto PORTAL PRO?',
        answer:
          'Typical onboarding depends on roster preparation and custom report sheet configuration. During your demo consultation, we provide a concrete deployment calendar matched to your academic calendar.',
      },
    ],
  },
  {
    id: 'prod-lms',
    slug: 'lms-e-library',
    demoKey: 'lms-e-library',
    name: 'LMS E-LIBRARY',
    category: 'Digital Library & Learning Solution',
    industryCategory: 'Education Technology',
    featured: true,
    screenshotUrl: '/images/lms-elibrary.png',
    demoEnquiryDestination: '#request-demo',
    tagline:
      'Structured online coursework and institutional e-library access built for continuous academic engagement.',
    overview:
      'LMS E-LIBRARY combines a structured Learning Management System with an organised digital repository. Institutions can publish lecture notes, syllabi, digital textbooks, study packs, and structured assignments while giving enrolled students clean, searchable access to verified learning materials from campus or home.',
    positioning:
      'Extends structured classroom instruction beyond physical walls while centralising institutional study resources.',
    keyCapabilities: [
      {
        title: 'Course & Module Organisation',
        description:
          'Structure learning materials cleanly by department, level, subject, and weekly curriculum topic.',
      },
      {
        title: 'Searchable Digital E-Library',
        description:
          'Host PDF textbooks, lecture handouts, research papers, and past questions with metadata tagging and controlled access.',
      },
      {
        title: 'Assignments & Learner Progress Tracking',
        description:
          'Publish coursework deadlines, receive digital submissions, and track student engagement across modules.',
      },
      {
        title: 'Low-Bandwidth Friendly Interface',
        description:
          'Optimised document delivery and clean typography designed to remain fast on everyday mobile connections.',
      },
    ],
    featuresAndBenefits: [
      {
        feature: 'Unified Courseware & E-Book Repository',
        benefit:
          'Students find lecture notes, assignments, and reference texts in one structured institutional platform.',
      },
      {
        feature: 'Controlled Access & Copyright Discipline',
        benefit:
          'Restricts institutional repositories strictly to verified enrolled students and faculty members.',
      },
      {
        feature: 'Faculty Upload Workflows',
        benefit:
          'Enables lecturers and teachers to publish updated reading lists and study guides in minutes.',
      },
      {
        feature: 'Complement to ULTRA CBT & PORTAL PRO',
        benefit:
          'Fits naturally inside a unified Brainbench digital education ecosystem.',
      },
    ],
    targetUsers: [
      'Universities, polytechnics, colleges of education, and distance learning institutes',
      'Secondary schools supporting blended learning and holiday study packs',
      'Professional training academies delivering structured online and hybrid cohorts',
    ],
    deploymentModels: [
      {
        mode: 'Cloud Learning Portal',
        detail:
          'Accessible 24/7 for remote learners, hybrid cohorts, and off-campus research.',
      },
      {
        mode: 'Intranet Campus E-Library',
        detail:
          'Hosted locally inside campus Wi-Fi networks for zero mobile data cost to students on site.',
      },
    ],
    implementationSteps: [
      {
        step: '01',
        title: 'Curriculum & Taxonomy Setup',
        description:
          'We structure departments, subjects, and e-library shelves to match your institution.',
      },
      {
        step: '02',
        title: 'Repository Seeding',
        description:
          'Assist your librarians and faculty in cataloguing initial study texts and course packs.',
      },
      {
        step: '03',
        title: 'Faculty & Student Orientation',
        description:
          'Guided sessions ensure rapid adoption by instructors and learners.',
      },
      {
        step: '04',
        title: 'Ongoing Storage & Technical Support',
        description:
          'Regular backups, performance monitoring, and storage scaling as your library grows.',
      },
    ],
    faqs: [
      {
        question: 'Can students access LMS E-LIBRARY on local campus Wi-Fi without using mobile data?',
        answer:
          'Yes. When installed on a local campus server paired with campus Wi-Fi, students can read and download approved materials directly over your local network.',
      },
      {
        question: 'What content formats are supported?',
        answer:
          'The platform supports structured text lessons, PDF documents, slide decks, reference documents, and linked multimedia modules.',
      },
    ],
  },
  {
    id: 'prod-hotel',
    slug: 'hotel-management-system',
    demoKey: 'hotel-management-system',
    name: 'Hotel Management System',
    category: 'Hospitality Operations & Front-Desk Platform',
    industryCategory: 'Hospitality Technology',
    featured: true,
    demoEnquiryDestination: '#request-demo',
    tagline:
      'Structured front-desk reservations, room status tracking, guest billing, and daily hospitality oversight.',
    overview:
      'Brainbench Technology’s Hotel Management System streamlines front-office and administrative operations for hotels, lodges, suites, and hospitality facilities. It coordinates guest reservations, check-in and check-out workflows, room availability boards, housekeeping status updates, and itemised guest folios from a unified management workspace.',
    positioning:
      'Replaces manual reception registers and disconnected receipt books with transparent occupancy visibility and auditable daily revenue reporting.',
    specificationNote:
      'Module configurations (such as restaurant/bar point-of-sale integration or multi-branch reporting) are scoped with Brainbench’s engineering desk during consultation.',
    keyCapabilities: [
      {
        title: 'Reservations & Room Availability Board',
        description:
          'Track room categories, real-time occupancy states (available, occupied, reserved, housekeeping), and booking dates without double-booking conflicts.',
      },
      {
        title: 'Guest Check-In, Check-Out & Profiles',
        description:
          'Maintain structured guest registration logs, stay extensions, corporate billing accounts, and returning-guest histories.',
      },
      {
        title: 'Folio Billing & Daily Revenue Ledgers',
        description:
          'Compile accommodation charges, incidental room charges, payment methods, and end-of-shift cashier reconciliation reports.',
      },
      {
        title: 'Housekeeping & Role-Based Oversight',
        description:
          'Coordinate room turnover status between reception and housekeeping while giving hotel managers clear daily occupancy and revenue summaries.',
      },
    ],
    featuresAndBenefits: [
      {
        feature: 'Centralised Front-Desk Visibility',
        benefit:
          'Reception staff immediately see exact room availability and expected departures during busy check-in windows.',
      },
      {
        feature: 'Auditable Shift & Cashier Accountability',
        benefit:
          'Separates receptionist entries from manager adjustments so every payment and discount carries a clear audit trail.',
      },
      {
        feature: 'LAN-Ready Front Office Operation',
        benefit:
          'Continues operating smoothly inside your property network even if external broadband fluctuates.',
      },
      {
        feature: 'Local Implementation & Staff Onboarding',
        benefit:
          'Delivered alongside Brainbench’s networking, CCTV, solar power, and hardware support where required.',
      },
    ],
    targetUsers: [
      'Hotels, boutique suites, and hospitality groups',
      'Executive guest houses and conference lodges',
      'Serviced apartments managing recurring short-stay occupancy',
    ],
    deploymentModels: [
      {
        mode: 'On-Premise Property Server (LAN)',
        detail:
          'Installed on your property’s local network for fast front-desk terminals with zero external internet dependency.',
      },
      {
        mode: 'Cloud & Owner Remote Dashboard',
        detail:
          'Enables hotel directors and multi-property managers to review live occupancy and daily revenue summaries remotely.',
      },
    ],
    implementationSteps: [
      {
        step: '01',
        title: 'Property Room & Tariff Mapping',
        description:
          'We configure your room inventory, room categories, seasonal or corporate rates, and departmental billing codes.',
      },
      {
        step: '02',
        title: 'System Deployment & Receipt Formatting',
        description:
          'Software is installed with your property branding, printed receipt layout, and staff role permissions.',
      },
      {
        step: '03',
        title: 'Reception, Housekeeping & Accounts Training',
        description:
          'Practical walkthroughs cover reservations, guest check-out, shift handovers, and manager reporting.',
      },
      {
        step: '04',
        title: 'Go-Live Monitoring & Support',
        description:
          'Dedicated technical assistance during initial live shifts and ongoing operational support.',
      },
    ],
    faqs: [
      {
        question: 'Can the Hotel Management System run reliably if property internet goes down?',
        answer:
          'Yes. When configured in On-Premise Property Server (LAN) mode, receptionists can continue check-ins, room updates, and billing uninterrupted over your local network.',
      },
      {
        question: 'Can hotel owners view occupancy and revenue summaries with role restrictions?',
        answer:
          'Yes. Administrative permissions separate front-desk clerks, housekeepers, auditors, and management so sensitive financial summaries remain protected.',
      },
    ],
  },
  {
    id: 'prod-hospital',
    slug: 'hospital-management-system',
    demoKey: 'hospital-management-system',
    name: 'Hospital Management System',
    category: 'Healthcare Records & Clinic Operations Platform',
    industryCategory: 'Healthcare Technology',
    featured: true,
    demoEnquiryDestination: '#request-demo',
    tagline:
      'Coordinated patient registration, clinical workflow tracking, pharmacy stock, and hospital billing administration.',
    overview:
      'Brainbench Technology’s Hospital Management System helps medical centres, private clinics, and hospitals transition away from paper folders to structured departmental coordination. It connects front-desk patient intake, outpatient/inpatient records, laboratory and pharmacy requests, and billing desks inside one role-controlled environment.',
    positioning:
      'Reduces patient waiting delays, prevents misplaced medical files, and gives medical directors structured departmental oversight.',
    specificationNote:
      'Specific clinical modules, HMO billing templates, and departmental workflows are aligned to each facility’s operational policies during onboarding.',
    keyCapabilities: [
      {
        title: 'Patient Registry & Visit Queues',
        description:
          'Assign unique hospital numbers, maintain structured patient demographics, and route incoming patients cleanly across triage and consulting rooms.',
      },
      {
        title: 'Departmental Clinical Workflow',
        description:
          'Coordinate consultation notes, laboratory test requests, diagnostic updates, and ward admissions under strict role-based confidentiality.',
      },
      {
        title: 'Pharmacy Inventory & Dispensing Control',
        description:
          'Track drug stock balances, batch expiry dates, prescription fulfilment, and reorder thresholds to reduce stock-outs.',
      },
      {
        title: 'Hospital Billing & Revenue Tracking',
        description:
          'Generate clear itemised bills covering consultation, lab tests, procedures, medications, and ward charges with full payment receipts.',
      },
    ],
    featuresAndBenefits: [
      {
        feature: 'Instant Patient File Retrieval',
        benefit:
          'Records officers retrieve historical patient visits in seconds instead of searching physical card rooms.',
      },
      {
        feature: 'Role-Segregated Medical Confidentiality',
        benefit:
          'Reception, nurses, physicians, lab scientists, pharmacists, and accounts staff access strictly the records needed for their duties.',
      },
      {
        feature: 'Structured Billing Accountability',
        benefit:
          'Links departmental services directly to cashier invoices to reduce unbilled procedures and revenue leakage.',
      },
      {
        feature: 'Local Facility Hosting & Power Readiness',
        benefit:
          'Deployable on an internal hospital server and pairable with Brainbench’s solar backup and structured LAN engineering.',
      },
    ],
    targetUsers: [
      'Private hospitals, specialist clinics, and diagnostic centres',
      'Maternity centres and multi-department outpatient facilities',
      'Institutional health centres attached to universities and campuses',
    ],
    deploymentModels: [
      {
        mode: 'On-Premise Hospital Server (LAN)',
        detail:
          'Keeps patient data hosted strictly inside the healthcare facility’s local network with fast multi-desk access.',
      },
      {
        mode: 'Private Cloud Deployment',
        detail:
          'Supports multi-branch clinics needing synchronised patient histories and centralised executive reporting.',
      },
    ],
    implementationSteps: [
      {
        step: '01',
        title: 'Clinical & Billing Workflow Discovery',
        description:
          'We map your departments, service tariff sheets, consultation queues, and pharmacy catalogue.',
      },
      {
        step: '02',
        title: 'Role & Access Configuration',
        description:
          'Set up distinct accounts and permissions for records, nursing, doctors, laboratory, pharmacy, and accounts.',
      },
      {
        step: '03',
        title: 'Department-by-Department Staff Training',
        description:
          'Targeted practical sessions ensure smooth adoption without disrupting active patient care.',
      },
      {
        step: '04',
        title: 'Supervised Cutover & Support',
        description:
          'Phased launch support with reliable backup procedures and direct technical assistance.',
      },
    ],
    faqs: [
      {
        question: 'How is patient record confidentiality protected inside the system?',
        answer:
          'Access is governed by strict role-based accounts so front-desk and billing staff cannot view private clinical consultation notes reserved for authorised medical personnel.',
      },
      {
        question: 'Can the Hospital Management System integrate with our facility’s existing local network?',
        answer:
          'Yes. Our software and networking teams can deploy directly onto your existing LAN or upgrade your facility’s cabling and backup power where needed.',
      },
    ],
  },
  {
    id: 'prod-result-verify',
    slug: 'result-verification-system',
    demoKey: 'result-verification-system',
    name: 'Result Verification System',
    category: 'Institutional Credential & Transcript Verification',
    industryCategory: 'Digital Platforms & Institutional Systems',
    featured: true,
    demoEnquiryDestination: '#request-demo',
    tagline:
      'Tamper-evident digital authentication for academic transcripts, statements of result, and institutional certificates.',
    overview:
      'Brainbench Technology’s Result Verification System enables institutions, registrars, employers, and third-party evaluators to verify the authenticity of academic results, certificates, and transcripts securely online. Every verification request is matched against authoritative institutional records with full audit logging.',
    positioning:
      'Protects institutional reputation against forged documents while replacing slow manual registry correspondence with rapid digital verification.',
    specificationNote:
      'Verification workflows (such as QR-code certificate signing, tokenised access, or external employer request portals) are tailored to each institution’s registry governance.',
    keyCapabilities: [
      {
        title: 'Authoritative Institutional Record Lookup',
        description:
          'Verify candidate names, matriculation or certificate numbers, graduation sessions, programmes, and degree or grade standings against locked registry data.',
      },
      {
        title: 'Verification Reference & QR Authentication',
        description:
          'Issue structured verification codes or document hashes that confirm a printed or digital statement matches the official institutional record.',
      },
      {
        title: 'Third-Party & Employer Request Workflow',
        description:
          'Manage incoming verification requests from employers, embassies, or partner institutions with documented status tracking.',
      },
      {
        title: 'Registry Audit Trail & Security Logs',
        description:
          'Record every verification query, approving officer, and timestamp to uphold strict institutional accountability.',
      },
    ],
    featuresAndBenefits: [
      {
        feature: 'Rapid Anti-Forgery Verification',
        benefit:
          'Immediate confirmation of document authenticity protects institutions and hiring organisations from altered certificates.',
      },
      {
        feature: 'Reduced Administrative Bottlenecks',
        benefit:
          'Frees registry officers from manually pulling physical archive files for routine employer or alumni verification letters.',
      },
      {
        feature: 'Read-Only Verification Isolation',
        benefit:
          'Separates public or partner verification lookups from core internal grading databases for stronger data integrity.',
      },
      {
        feature: 'Compatible with PORTAL PRO Archives',
        benefit:
          'Works alongside existing institutional student record repositories or standalone registry uploads.',
      },
    ],
    targetUsers: [
      'Universities, polytechnics, and colleges of education',
      'Secondary schools and accredited examination bodies',
      'Professional training institutes issuing formal completion certificates',
    ],
    deploymentModels: [
      {
        mode: 'Institutional Branded Web Portal',
        detail:
          'Hosted on your official institutional domain or subdomain for direct access by alumni, employers, and verifiers.',
      },
      {
        mode: 'Registry-Controlled Hybrid Workflow',
        detail:
          'Combines instant automated status checks with registrar approval queues for formal transcript dispatches.',
      },
    ],
    implementationSteps: [
      {
        step: '01',
        title: 'Registry Governance & Field Mapping',
        description:
          'Confirm required verification fields, privacy redaction rules, and institutional approval checkpoints.',
      },
      {
        step: '02',
        title: 'Verified Archive Preparation',
        description:
          'Structure and validate historical graduate or candidate records prior to secure ingestion.',
      },
      {
        step: '03',
        title: 'Portal Deployment & Security Hardening',
        description:
          'Deploy with SSL encryption, rate limiting, and role-based registry officer credentials.',
      },
      {
        step: '04',
        title: 'Registry Training & Support',
        description:
          'Train verification officers on ongoing batch uploads, request approvals, and audit log reviews.',
      },
    ],
    faqs: [
      {
        question: 'Can third-party employers verify a graduate’s record without accessing private personal data?',
        answer:
          'Yes. Output fields are strictly configured by your registry so only approved verification attributes (such as name, programme, class of award, and authenticity status) are displayed.',
      },
      {
        question: 'Can legacy graduate records stored in spreadsheets be imported?',
        answer:
          'Yes. Our engineering team provides structured import validation templates so historical records can be audited and loaded cleanly.',
      },
    ],
  },
  {
    id: 'prod-olevel-verify',
    slug: 'olevel-result-verification-system',
    demoKey: 'olevel-result-verification-system',
    name: "O'Level Result Verification System",
    category: 'Admissions & Secondary Credential Screening',
    industryCategory: 'Digital Platforms & Institutional Systems',
    featured: true,
    screenshotUrl: '/images/olevel-verification.png',
    demoEnquiryDestination: '#request-demo',
    tagline:
      'Streamlined O’Level result verification and admissions eligibility screening built for Nigerian tertiary institutions.',
    overview:
      'Brainbench Technology’s O’Level Result Verification System supports admissions offices in validating applicants’ secondary school examination results (such as WAEC, NECO, and NABTEB sittings) during post-UTME screening, matriculation clearance, and departmental admission reviews.',
    positioning:
      'Accelerates high-volume admissions clearance while helping registrars spot mismatched grades, incomplete subject combinations, or invalid result submissions early.',
    specificationNote:
      'External examination-body API or scratch-card verification connectors depend on institutional accreditation and approved verification gateway credentials configured during deployment.',
    keyCapabilities: [
      {
        title: 'Multi-Sitting Candidate Screening',
        description:
          'Review single or combined O’Level sittings per applicant with structured subject-by-subject grade records.',
      },
      {
        title: 'Departmental Requirement Checking',
        description:
          'Check submitted subjects and minimum credit grades against faculty and programme entry rules automatically.',
      },
      {
        title: 'Admissions Clearance Queues & Flags',
        description:
          'Flag discrepancies between applicant-declared grades and verified records for immediate admissions-officer review.',
      },
      {
        title: 'Batch Screening Reports & Audit Logs',
        description:
          'Export verified candidate clearance lists per department and retain timestamped verification records for accreditation audits.',
      },
    ],
    featuresAndBenefits: [
      {
        feature: 'Faster Matriculation & Admission Clearance',
        benefit:
          'Replaces weeks of manual desk-by-desk certificate inspection during peak admission windows.',
      },
      {
        feature: 'Standardised Programme Eligibility Rules',
        benefit:
          'Applies consistent departmental subject prerequisites across thousands of applicants.',
      },
      {
        feature: 'Early Discrepancy Detection',
        benefit:
          'Surfaces subject mismatches or altered grade claims before candidates are formally cleared for matriculation.',
      },
      {
        feature: 'Seamless Alignment with Admissions Portals',
        benefit:
          'Designed to complement institutional student portals such as PORTAL PRO.',
      },
    ],
    targetUsers: [
      'Universities conducting post-UTME and freshman clearance',
      'Polytechnics, colleges of education, and schools of nursing/health technology',
      'Institutional admissions directorates and screening committees',
    ],
    deploymentModels: [
      {
        mode: 'Admissions Screening Web Module',
        detail:
          'Deployed as a dedicated institutional screening portal during admission cycles or year-round clearance.',
      },
      {
        mode: 'Integrated Portal Module',
        detail:
          'Linked directly with your institutional admissions and student records workflow.',
      },
    ],
    implementationSteps: [
      {
        step: '01',
        title: 'Departmental Entry Criteria Configuration',
        description:
          'Load faculty and course subject requirements, credit thresholds, and maximum sitting policies.',
      },
      {
        step: '02',
        title: 'Verification Workflow & Gateway Alignment',
        description:
          'Configure institutional verification credentials, candidate upload rules, and officer review roles.',
      },
      {
        step: '03',
        title: 'Admissions Officer Training',
        description:
          'Train screening officers on batch verification queues, exception handling, and clearance sign-off.',
      },
      {
        step: '04',
        title: 'Peak-Cycle Technical Support',
        description:
          'Dedicated technical monitoring during high-traffic admission and registration windows.',
      },
    ],
    faqs: [
      {
        question: 'Does the system support combined O’Level sittings?',
        answer:
          'Yes. Institutions can configure whether specific departments permit one or two sittings and evaluate subject combinations accordingly.',
      },
      {
        question: 'Can it export cleared applicant lists for matriculation processing?',
        answer:
          'Yes. Admissions officers can filter cleared, pending, and flagged candidates by faculty or department and export structured clearance schedules.',
      },
    ],
  },
  {
    id: 'prod-payroll',
    slug: 'payroll-system',
    demoKey: 'payroll-system',
    name: 'Payroll System',
    category: 'Automated Payroll & Financial Processing',
    industryCategory: 'Enterprise & Business Management',
    featured: true,
    demoEnquiryDestination: '#request-demo',
    tagline:
      'Accurate staff salary computation, structured deductions, and auditable payslips built for organisational clarity.',
    overview:
      'Brainbench’s Payroll System automates monthly salary preparation and financial administration for schools, businesses, hospitals, hotels, and public institutions. By codifying salary grades, allowances, statutory deductions, loans, and approval checkpoints, it removes manual spreadsheet calculation errors and creates clear audit trails for every pay cycle.',
    positioning:
      'Turns repetitive month-end salary compilation into a repeatable, transparent, and error-checked workflow.',
    keyCapabilities: [
      {
        title: 'Staff Pay Structure & Grade Management',
        description:
          'Configure base salaries, housing/transport allowances, overtime entries, and departmental cost centres cleanly.',
      },
      {
        title: 'Automated Deduction & Statutory Rules',
        description:
          'Apply consistent rules for PAYE tax estimates, pension contributions, cooperative deductions, and staff loan repayments.',
      },
      {
        title: 'Batch Payroll Runs & Approval Workflow',
        description:
          'Preview total gross, deductions, and net disbursement schedules before locking a monthly cycle.',
      },
      {
        title: 'Payslip Generation & Bank Schedule Export',
        description:
          'Produce clean itemised employee payslips alongside structured bank transfer schedules for finance officers.',
      },
    ],
    featuresAndBenefits: [
      {
        feature: 'Consistent Formula-Driven Calculations',
        benefit:
          'Eliminates manual copy-paste errors across monthly staff spreadsheets.',
      },
      {
        feature: 'Complete Historical Pay Archives',
        benefit:
          'Instant access to prior pay runs for audits, staff enquiries, and institutional financial reviews.',
      },
      {
        feature: 'Role-Segregated Finance Access',
        benefit:
          'Separates payroll preparation from executive approval to reinforce internal financial controls.',
      },
      {
        feature: 'Adaptable to Nigerian Institutional Pay Scales',
        benefit:
          'Designed for local institutional pay grades, allowances, cooperatives, and statutory remittances.',
      },
    ],
    targetUsers: [
      'Private schools and tertiary institutions managing teaching and non-teaching payrolls',
      'Small and medium enterprises with structured monthly staff salaries',
      'Healthcare clinics, hospitality groups, and administrative organisations',
    ],
    deploymentModels: [
      {
        mode: 'Private Cloud Instance',
        detail:
          'Encrypted web access for HR, finance officers, and authorised executive approvers.',
      },
      {
        mode: 'On-Premise Office Deployment',
        detail:
          'Installed inside your organisation’s private local network for strict internal data custody.',
      },
    ],
    implementationSteps: [
      {
        step: '01',
        title: 'Pay Structure & Deduction Audit',
        description:
          'We review your salary scales, allowance components, and deduction policies.',
      },
      {
        step: '02',
        title: 'Staff Profile & Parallel Verification',
        description:
          'We run a parallel verification cycle against a previous month to confirm exact arithmetic accuracy.',
      },
      {
        step: '03',
        title: 'Finance & HR Onboarding',
        description:
          'Hands-on training covering monthly adjustments, approval locks, and payslip distribution.',
      },
      {
        step: '04',
        title: 'Ongoing Support',
        description:
          'Continuous support for policy updates, new pay grades, and annual reporting.',
      },
    ],
    faqs: [
      {
        question: 'Can we run a parallel test against our existing payroll sheet before going live?',
        answer:
          'Yes. Parallel verification against a prior pay period is a standard step in our implementation process to guarantee 100% arithmetic alignment.',
      },
      {
        question: 'Does the system generate individual payslips and summary bank schedules?',
        answer:
          'Yes. Every completed pay run outputs both individual itemised payslips and a consolidated net-pay bank schedule.',
      },
    ],
  },
  {
    id: 'prod-library',
    slug: 'library-management-system',
    demoKey: 'library-management-system',
    name: 'Library Management System',
    category: 'Library Automation & Inventory Software',
    industryCategory: 'Education Technology',
    featured: false,
    demoEnquiryDestination: '#request-demo',
    tagline:
      'Accurate cataloguing, circulation control, and inventory accountability for modern physical and hybrid libraries.',
    overview:
      'Brainbench’s Library Management System (Library MGT) digitises daily library operations—replacing handwritten ledgers with instant title search, ISBN/accession cataloguing, member borrowing records, automated due-date tracking, and real-time shelf availability visibility.',
    positioning:
      'Gives librarians complete accountability over every book, journal, and borrower record with rapid check-in and check-out workflows.',
    keyCapabilities: [
      {
        title: 'Structured Book & Resource Cataloguing',
        description:
          'Index books by ISBN, accession number, subject classification, author, edition, publisher, and shelf location.',
      },
      {
        title: 'Circulation Desk (Issue, Renew & Return)',
        description:
          'Process student and staff book loans in seconds with automated return date calculation and overdue tracking.',
      },
      {
        title: 'Member Registry & Borrowing Limits',
        description:
          'Configure distinct loan quotas and durations for students, faculty, and external members.',
      },
      {
        title: 'Inventory Audits & Loss Prevention',
        description:
          'Generate instant reports on available stock, checked-out titles, overdue items, and damaged or missing copies.',
      },
    ],
    featuresAndBenefits: [
      {
        feature: 'Instant Multi-Field Catalogue Search',
        benefit:
          'Librarians and readers locate exact shelf availability by title, author, subject, or ISBN immediately.',
      },
      {
        feature: 'Automated Overdue & Clearance Checks',
        benefit:
          'Simplifies end-of-term student library clearance and protects institutional book assets.',
      },
      {
        feature: 'Multi-Copy & Edition Tracking',
        benefit:
          'Tracks individual physical copies under the same title with distinct accession identifiers.',
      },
      {
        feature: 'Works Offline on Library Desk PCs or LAN',
        benefit:
          'Reliable daily circulation without depending on external internet uptime.',
      },
    ],
    targetUsers: [
      'Secondary school and college libraries',
      'University departmental and central libraries',
      'Public, law, medical, and corporate reference libraries',
    ],
    deploymentModels: [
      {
        mode: 'Desktop / Local Network (LAN)',
        detail:
          'Fast, dependable onsite library desk installation supporting barcode scanners and multiple terminals.',
      },
      {
        mode: 'Cloud OPAC & Web Catalogue',
        detail:
          'Allows readers to browse shelf availability online before visiting the physical library.',
      },
    ],
    implementationSteps: [
      {
        step: '01',
        title: 'Classification & Policy Setup',
        description:
          'Align cataloguing rules, borrowing durations, and clearance workflows with your library policy.',
      },
      {
        step: '02',
        title: 'Catalogue Import & Barcoding Guidance',
        description:
          'Structured templates help your library staff digitise existing holdings efficiently.',
      },
      {
        step: '03',
        title: 'Circulation Desk Training',
        description:
          'Practical training for library officers on issue/return flows and inventory reporting.',
      },
      {
        step: '04',
        title: 'Backup & Support',
        description:
          'Scheduled database backup practices and responsive technical assistance.',
      },
    ],
    faqs: [
      {
        question: 'Does Library Management System support barcode scanners?',
        answer:
          'Yes. Standard USB barcode scanners integrate seamlessly with accession and member ID lookup fields for rapid checkout.',
      },
      {
        question: 'How is it different from LMS E-LIBRARY?',
        answer:
          'Library Management System focuses on managing physical library holdings, shelf inventory, and book circulation, whereas LMS E-LIBRARY focuses on online courses and digital reading repositories. Institutions can deploy either independently or together.',
      },
    ],
  },
  {
    id: 'prod-etimetable',
    slug: 'e-timetable-system',
    demoKey: 'e-timetable-system',
    name: 'E-Timetable & Scheduling System',
    category: 'Automated Institutional Timetable & Venue Scheduling',
    industryCategory: 'Digital Platforms & Institutional Systems',
    featured: false,
    demoEnquiryDestination: '#request-demo',
    tagline:
      'Conflict-checked lecture, classroom, and examination scheduling built for schools, colleges, and universities.',
    overview:
      'Discovered directly within Brainbench Technology’s Software & Digital Systems portfolio on bbtechng.com, the E-Timetable & Scheduling System automates the allocation of subjects, lecturers or teachers, class arms, and lecture venues—preventing double-bookings and simplifying termly schedule revisions.',
    positioning:
      'Eliminates days of manual timetable wall-charts and last-minute room clashes across academic departments.',
    specificationNote:
      'Scheduling constraints (such as lecturer availability windows, laboratory capacities, and exam hall seating splits) are configured to match each institution.',
    keyCapabilities: [
      {
        title: 'Clash Detection Across Venues & Staff',
        description:
          'Flags overlapping teacher assignments, double-booked lecture halls, and simultaneous class conflicts automatically.',
      },
      {
        title: 'Class, Lecturer & Room Views',
        description:
          'Publish clean timetable views filtered by individual student arm, faculty member, or physical venue.',
      },
      {
        title: 'Examination & Continuous Assessment Schedules',
        description:
          'Generate structured exam timetables coordinated with hall capacities and CBT sitting batches.',
      },
      {
        title: 'Printable & Portal-Ready Publishing',
        description:
          'Export clean department noticeboard schedules or publish directly inside institutional student portals.',
      },
    ],
    featuresAndBenefits: [
      {
        feature: 'Zero Double-Booking Conflicts',
        benefit:
          'Automated validation prevents two classes or lecturers from being assigned to the same room and period.',
      },
      {
        feature: 'Rapid Mid-Term Adjustments',
        benefit:
          'Update room changes or substitute assignments cleanly without rebuilding spreadsheets from scratch.',
      },
      {
        feature: 'Clear Student & Staff Distribution',
        benefit:
          'Students and faculty always consult one authoritative schedule rather than conflicting paper handouts.',
      },
      {
        feature: 'Complements PORTAL PRO & ULTRA CBT',
        benefit:
          'Fits cleanly into Brainbench’s broader institutional software architecture.',
      },
    ],
    targetUsers: [
      'Secondary schools managing multi-arm weekly lesson timetables',
      'Universities and polytechnics coordinating shared lecture theatres and departmental courses',
      'Examination offices organising multi-batch CBT and written exam schedules',
    ],
    deploymentModels: [
      {
        mode: 'Institutional Web Module',
        detail:
          'Accessible to academic planners, heads of department, staff, and students via browser.',
      },
      {
        mode: 'Integrated Portal Deployment',
        detail:
          'Embedded alongside PORTAL PRO and ULTRA CBT workflows.',
      },
    ],
    implementationSteps: [
      {
        step: '01',
        title: 'Department, Venue & Period Mapping',
        description:
          'Register class arms, courses, lecture halls, laboratories, and weekly period structures.',
      },
      {
        step: '02',
        title: 'Constraint & Workload Rules',
        description:
          'Configure staff teaching loads, practical block sessions, and shared venue limits.',
      },
      {
        step: '03',
        title: 'Draft Generation & Academic Review',
        description:
          'Review conflict-free schedules with academic officers before institutional release.',
      },
      {
        step: '04',
        title: 'Publishing & Ongoing Revisions',
        description:
          'Distribute clean views across portal and print formats with quick adjustment support.',
      },
    ],
    faqs: [
      {
        question: 'Can the E-Timetable system handle both weekly classes and examination schedules?',
        answer:
          'Yes. Academic planners can maintain standard weekly teaching timetables alongside dedicated examination sitting schedules.',
      },
      {
        question: 'Can timetables be exported for physical noticeboards as well as online viewing?',
        answer:
          'Yes. Clean print layouts are supported alongside browser-based views for students and faculty.',
      },
    ],
  },
  {
    id: 'prod-election-ultra',
    slug: 'election-ultra',
    demoKey: 'election-ultra',
    name: 'Election Ultra',
    category: 'Digital Voting & Election Platform',
    industryCategory: 'Digital Platforms & Institutional Systems',
    tagline:
      'Elections your members can trust — online voting for student unions, associations, and cooperatives with verified voters, one ballot each, live results, and an audit trail.',
    overview:
      'Engineered by Brainbench Technology and live at electionultra.com, Election Ultra enables electoral committees across universities, colleges, professional associations, and cooperative societies to conduct transparent digital elections—from accredited voter registers and single-ballot enforcement through live turnout tracking and auditable result sheets.',
    positioning:
      'Built for trustworthy institutional elections where voter accreditation, one-member-one-vote integrity, and real-time verifiable results are non-negotiable.',
    screenshotUrl: '/assets/aistudio/image_34327ea6.png',
    externalUrl: 'https://electionultra.com/',
    demoEnquiryDestination: '/contact?type=Product+Demo&product=Election+Ultra',
    featured: true,
    specificationNote:
      'Available at electionultra.com for direct institutional onboarding (pay per election or subscription) as well as dedicated organisational deployments.',
    keyCapabilities: [
      {
        title: 'Accredited Voter Register Verification',
        description:
          'Import official member or student matriculation registers and verify eligibility before a ballot opens—ensuring strictly accredited participation.',
      },
      {
        title: 'One Member, One Ballot Enforcement',
        description:
          'Cryptographically tracked single-use voter sessions guarantee each accredited voter casts exactly one ballot per electoral position.',
      },
      {
        title: 'Live Results & Turnout Dashboard',
        description:
          'Electoral committees and accredited observers monitor real-time voter turnout percentages and transparent candidate vote tallies.',
      },
      {
        title: 'Tamper-Evident Electoral Audit Trail',
        description:
          'Every accreditation event, ballot submission timestamp, and final result sheet is recorded in a verifiable electoral committee audit log.',
      },
    ],
    featuresAndBenefits: [
      {
        feature: 'Verified Voter Accreditation',
        benefit:
          'Prevents ballot stuffing, impersonation, and unaccredited submissions across campus or member elections.',
      },
      {
        feature: 'Zero Queue, Remote Participation',
        benefit:
          'Students, association fellows, and cooperative members vote securely from their phone or laptop without physical polling queues.',
      },
      {
        feature: 'Instant Final Result Sheets',
        benefit:
          'Eliminates overnight manual ballot counting disputes with immediate, auditable candidate tallies as soon as polls close.',
      },
      {
        feature: 'Flexible Election Plans',
        benefit:
          'Start quickly online via electionultra.com—free to sign up, pay per election, or adopt an institutional subscription.',
      },
    ],
    targetUsers: [
      'Student Union Governments (SUG), Faculty, and Departmental Electoral Committees',
      'Alumni Associations, Clubs, and Professional Bodies conducting board elections',
      'Cooperative Societies and Staff Multipurpose Unions',
      'Churches, Faith Groups, and Community Organisations',
    ],
    deploymentModels: [
      {
        mode: 'Cloud SaaS (electionultra.com)',
        detail:
          'Launch self-service or guided online elections immediately with verified voter registers and live dashboards.',
      },
      {
        mode: 'Dedicated Institutional Deployment',
        detail:
          'Custom-branded institutional subdomain or campus portal integration connected to student/member records.',
      },
    ],
    implementationSteps: [
      {
        step: '01',
        title: 'Register Creation & Electoral Setup',
        description:
          'Configure offices, candidate profiles, voting schedule windows, and electoral committee permissions.',
      },
      {
        step: '02',
        title: 'Voter Register Upload & Accreditation',
        description:
          'Upload eligible student matric numbers or member IDs with email/OTP verification rules.',
      },
      {
        step: '03',
        title: 'Committee Dry Run & Live Poll Open',
        description:
          'Validate test ballots with electoral officers, open polls on schedule, and track live turnout safely.',
      },
      {
        step: '04',
        title: 'Poll Closure & Signed Result Sheet',
        description:
          'Lock voting automatically at closing time and export certified result sheets alongside the audit trail.',
      },
    ],
    faqs: [
      {
        question: 'How does Election Ultra stop someone from voting twice?',
        answer:
          'Every voter is verified against the electoral committee’s accredited register and issued a single-use ballot session per post, preventing duplicate votes.',
      },
      {
        question: 'Can we start using Election Ultra directly online?',
        answer:
          'Yes. Visit https://electionultra.com/ to create an account, configure your election, or contact Brainbench Technology for managed electoral support.',
      },
    ],
  },
];

export const INITIAL_CLIENT_SHOWCASE: ClientShowcaseRecord[] = [
  {
    id: 'client-alhikmah',
    name: 'Al-Hikmah University, Ilorin',
    officialUrl: 'https://alhikmahuniversity.edu.ng',
    solutionDeployed: 'eCampus Institutional Portal & Administrative Systems',
    industryCategory: 'Education Technology',
    description:
      'Powering university student eCampus portals across undergraduate, continuing education, distance learning, and certification directorates alongside administrative management and admissions workflows.',
    projectImage: '/images/portal-pro.png',
    caseStudySlug: 'institutional-school-portal-deployment',
    displayOrder: 1,
    featured: true,
    verificationStatus: 'verified',
  },
  {
    id: 'client-fabotas',
    name: 'FABOTAS College of Health Sciences & Technology, Ado-Ekiti',
    officialUrl: 'https://fabotascollege.edu.ng/',
    solutionDeployed: 'eCampus Student Portal, Admissions & O’Level Verification',
    industryCategory: 'Education Technology',
    description:
      'Operating digital student eCampus portals, prospective student admissions, course registration, and credential verification systems for health sciences programmes in Ado-Ekiti, Ekiti State.',
    projectImage: '/images/portal-pro.png',
    caseStudySlug: 'institutional-school-portal-deployment',
    displayOrder: 2,
    featured: true,
    verificationStatus: 'verified',
  },
  {
    id: 'client-famsas',
    name: 'FAMSAS College of Health Science & Technology, Keffi',
    officialUrl: 'https://famsascollegeofhealth.edu.ng/',
    solutionDeployed: 'eCampus Portal, Admissions & Academic Records System',
    industryCategory: 'Education Technology',
    description:
      'Powering online admissions, student record administration, semester result processing, and institutional eCampus workflows in Keffi, Nasarawa State.',
    projectImage: '/images/olevel-verification.png',
    caseStudySlug: 'institutional-school-portal-deployment',
    displayOrder: 3,
    featured: true,
    verificationStatus: 'verified',
  },
  {
    id: 'client-eksuthcons',
    name: 'EKSUTH College of Nursing Sciences (EKSUTHCONS), Ado-Ekiti',
    officialUrl: 'https://ecampus.eksuthcons.edu.ng/',
    solutionDeployed: 'eCampus Nursing Portal, Post-UTME Screening & Fee Systems',
    industryCategory: 'Education Technology',
    description:
      'Delivering eCampus student portals, Post-UTME admission screening, O’Level verification uploads, fee payment reconciliation, and semester result access for Ekiti State University Teaching Hospital College of Nursing Sciences.',
    projectImage: '/images/ultra-cbt-dashboard.png',
    caseStudySlug: 'institutional-school-portal-deployment',
    displayOrder: 4,
    featured: true,
    verificationStatus: 'verified',
  },
  {
    id: 'client-ideas-academy',
    name: 'World Bank-Supported iDEAS Project Delivery',
    officialUrl: 'https://bbtechng.vercel.app/',
    solutionDeployed: 'Digital Skills Training Portal & Technical Capacity Delivery',
    industryCategory: 'Digital Platforms & Institutional Systems',
    description:
      'Structured youth digital skills programme delivery and enrolment infrastructure operated through Brainbench Academy and Brainbench Hub in Ado-Ekiti and online.',
    projectImage: '/images/hero-slide-1-seminar.jpg',
    caseStudySlug: 'ideas-digital-skills-capacity-delivery',
    displayOrder: 5,
    featured: true,
    verificationStatus: 'verified',
  },
  {
    id: 'slot-healthcare-pending',
    name: '',
    officialUrl: '',
    solutionDeployed: 'Hospital Management System',
    industryCategory: 'Healthcare Technology',
    description:
      'Healthcare deployment references for clinics and medical centres operating Brainbench Hospital Management System are shared directly during institutional consultations.',
    displayOrder: 6,
    featured: false,
    verificationStatus: 'slot-pending',
    slotLabel: 'HEALTHCARE TECHNOLOGY DEPLOYMENTS',
  },
  {
    id: 'slot-hospitality-pending',
    name: '',
    officialUrl: '',
    solutionDeployed: 'Hotel Management System',
    industryCategory: 'Hospitality Technology',
    description:
      'Hospitality deployment references for hotels, lodges, and suites using Brainbench Hotel Management System are available upon request.',
    displayOrder: 7,
    featured: false,
    verificationStatus: 'slot-pending',
    slotLabel: 'HOSPITALITY TECHNOLOGY DEPLOYMENTS',
  },
  {
    id: 'slot-cbt-verify-pending',
    name: '',
    officialUrl: '',
    solutionDeployed: 'ULTRA CBT & Result Verification Systems',
    industryCategory: 'Education Technology',
    description:
      'Institutional deployment references for secondary schools, tertiary institutions, and CBT centres running ULTRA CBT, Result Verification, or O’Level Result Verification.',
    displayOrder: 8,
    featured: false,
    verificationStatus: 'slot-pending',
    slotLabel: 'ASSESSMENT & VERIFICATION DEPLOYMENTS',
  },
  {
    id: 'slot-enterprise-payroll-pending',
    name: '',
    officialUrl: '',
    solutionDeployed: 'Payroll System & Enterprise Infrastructure',
    industryCategory: 'Enterprise & Business Management',
    description:
      'Enterprise deployment references for organisations operating Brainbench Payroll System, LAN/solar infrastructure, or custom software systems.',
    displayOrder: 9,
    featured: false,
    verificationStatus: 'slot-pending',
    slotLabel: 'ENTERPRISE DEPLOYMENTS',
  },
];
