export interface ProjectItem {
  id: string;
  title: string;
  kind: "BI & SQL Case Study" | "Live Website" | "Anonymized Client Case" | "Applied AI Prototype";
  metric: string;
  serviceTrack: string;
  tech: string[];
  link: string;
  liveUrl?: string;
  repoUrl?: string;
  caseStudyHref?: string;
  previewImage?: string;
  previewAlt?: string;
  description: string;
  caseStudy: string;
  problem: string;
  solution: string;
  impact: string;
  architectureDetails?: string;
}

export interface RecruiterFact {
  label: string;
  value: string;
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  achievements: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  year: string;
  details?: string;
}

export interface FocusArea {
  title: string;
  detail: string;
}

export interface UserData {
  name: string;
  role: string;
  location: string;
  availability: string;
  contact: {
    email: string;
    phone: string;
    linkedin: string;
  };
  summary: string;
  detailedBio: string[];
  stats: { label: string; value: string }[];
  recruiterSnapshot: RecruiterFact[];
  hiringSignals: string[];
  proofPoints: string[];
  focusAreas: FocusArea[];
  skills: {
    business: string[];
    technical: string[];
  };
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  certifications: string[];
}

export const USER_DATA: UserData = {
  name: "Razim Manzoor",
  role: "Business Analyst | Reporting, Operations & Automation",
  location: "Dubai, UAE",
  availability: "Visit Visa (Immediate Joiner) | Dubai, UAE",
  contact: {
    email: "manzoorrazim@gmail.com",
    phone: "+971 50 300 1697",
    linkedin: "https://www.linkedin.com/in/razim-manzoor",
  },
  summary:
    "MBA in Data Science & Analytics and B.Com graduate working across commercial cost reconciliation, stakeholder requirements, Power BI reporting, SQL/Python analysis, and workflow automation.",
  detailedBio: [
    "I bridge business operations and technical delivery: mapping workflows, reconciling commercial figures, and building reporting or automation systems that replace manual work.",
    "Based in Dubai on a Visit Visa (immediate joiner) and open to full-time Business Analyst, Business Intelligence, Commercial Analyst, and Operations Coordinator roles as well as scoped client work.",
  ],
  stats: [
    { label: "Data Modeling Scale", value: "99,441 Orders" },
    { label: "DAX-vs-SQL Checks", value: "102 Verified" },
    { label: "Location & Joining", value: "Dubai / Immediate" },
  ],
  recruiterSnapshot: [
    { label: "Location & availability", value: "Dubai, UAE · Visit Visa · Immediate Joiner" },
    { label: "Target roles", value: "Business Analysis, Business Intelligence (Power BI), Commercial & Operations Coordination" },
    { label: "Qualifications", value: "MBA in Data Science & Analytics · B.Com in Computer\u00A0Applications" },
    { label: "Working arrangements", value: "Full-time roles and contract projects; on-site or hybrid in UAE" },
  ],
  hiringSignals: [
    "Commercial cost reconciliation, invoice auditing, and stakeholder requirements backed by an MBA and B.Com.",
    "Hands-on BI modeling and validation across Power BI (DAX, Power Query), SQL (PostgreSQL, DuckDB), Python, and Advanced Excel.",
    "Enterprise process automation experience at Resemble Systems (Power Automate, IBM BAW, Azure) and data validation at Luminar Technolab.",
    "Independent delivery of analytics dashboards, client onboarding portals, CRM workflows, and private document search tools.",
  ],
  proofPoints: [
    "MBA in Data Science & Analytics",
    "Commercial & Invoice Reconciliation",
    "Power BI (DAX) & SQL Pipelines",
    "Process Mapping (BPMN) & BRDs",
    "Power Automate, UiPath & IBM BAW",
    "Dubai Visit Visa, Immediate Joiner",
  ],
  focusAreas: [
    {
      title: "Business Analysis & Operations Governance",
      detail:
        "Process mapping (BPMN), BRDs and user stories, stakeholder coordination, SOP documentation, and structured client onboarding and handover workflows.",
    },
    {
      title: "Business Intelligence & Data Validation",
      detail:
        "Star-schema data modeling in Power BI (DAX, Power Query), SQL pipelines in PostgreSQL and DuckDB, Python data validation, and decision-ready KPI reporting.",
    },
    {
      title: "Workflow Automation & Applied AI",
      detail:
        "Finance and operations automation in Power Automate, IBM BAW, and UiPath RPA, six-stage CRM workflows, and privacy-first local RAG search tools.",
    },
    {
      title: "Commercial Web & Intake Portals",
      detail:
        "Structured client intake flows, campaign attribution (GA4/UTM), and CMS-backed portals built cleanly around real operational handoffs.",
    },
  ],
  skills: {
    business: [
      "Process Mapping (BPMN)",
      "Requirements Gathering & BRDs",
      "Invoice & Cost Reconciliation",
      "KPI Reporting & Variance Tracking",
      "Client Onboarding & Handover SOPs",
      "Stakeholder Coordination",
    ],
    technical: [
      "Power BI (DAX, Power Query) & Tableau",
      "SQL (PostgreSQL, DuckDB) & Dimensional Modeling",
      "Python (Pandas, Plotly, Streamlit, FastAPI)",
      "Advanced Excel (XLOOKUP, Pivot Tables)",
      "Power Automate, UiPath RPA & IBM BAW",
      "CRM Pipelines, GA4 Attribution & SQLite",
      "Next.js, TypeScript & Sanity CMS",
      "Local RAG (Ollama, ChromaDB, BM25)",
      "Microsoft Azure, Cloudflare Workers & D1",
    ],
  },
  experience: [
    {
      id: 0,
      role: "Independent Business & Data Solutions Consultant",
      company: "Client Engagements (Dubai & International)",
      location: "Dubai, UAE",
      period: "2025 – Present",
      achievements: [
        "Audited campaign invoices and vendor cost allocations across 6 Dubai client accounts, resolving unbilled pass-through costs and variances.",
        "Analyzed 16,637 direct-mail records in Python with an interactive Plotly dashboard to surface response drivers for campaign planning.",
        "Delivered client portals and multi-step onboarding workflows for UAE and international firms, integrating GA4 attribution and CMS control.",
        "Built a UAE B2B prospect pipeline and six-stage CRM (SQLite, Google Sheets) automating deduplication and structured outreach.",
        "Designed billing reconciliation workflows in UiPath RPA and Python, pairing automated exception flags with human approval before sign-off.",
      ],
    },
    {
      id: 1,
      role: "Data Science Intern",
      company: "Luminar Technolab",
      location: "Kerala, India",
      period: "Jun 2024 – Mar 2025",
      achievements: [
        "Built interactive Power BI dashboards over multi-table business datasets, defining KPI measures and self-serve filters.",
        "Wrote SQL and Python validation checks across multi-source extracts to detect schema mismatches and data inconsistencies.",
        "Trained and evaluated supervised machine learning and deep learning models (Scikit-learn, TensorFlow) for forecasting and classification.",
        "Prepared clean feature datasets in Python and SQL to benchmark predictive model performance and customer cohorts.",
      ],
    },
    {
      id: 2,
      role: "Associate AI & Data Analytics Engineer",
      company: "Resemble Systems",
      location: "Kochi, India",
      period: "Nov 2023 – May 2024",
      achievements: [
        "Built HR analytics dashboards in Power BI tracking engagement and attrition to inform staffing and retention reviews.",
        "Automated recurring finance workflows in Power Automate, eliminating manual spreadsheet copy-paste across team handoffs.",
        "Configured multi-step case and approval workflows in IBM BAW, establishing clear task routing, ownership, and status visibility.",
        "Mapped operational processes to surface approval bottlenecks and document practical standard operating procedures (SOPs).",
        "Supported deployment, environment setup, and testing of business workflow automations on Microsoft Azure.",
      ],
    },
  ],
  education: [
    {
      degree: "Master of Business Administration (MBA)",
      field: "Data Science & Analytics",
      institution: "JAIN University",
      year: "2021 – 2023",
      details:
        "Coursework: Financial Analysis, Business Statistics, Marketing Analytics, Strategic Management.",
    },
    {
      degree: "Bachelor of Commerce (B.Com)",
      field: "Computer Applications",
      institution: "Kannur University",
      year: "2018 – 2021",
      details:
        "Focus: Computer Applications, Accounting Principles, Financial Management.",
    },
  ],
  projects: [
    {
      id: "olist-bi",
      title: "Olist Marketplace Delivery & Customer Experience BI",
      kind: "BI & SQL Case Study",
      metric: "99,441 Orders · 102 Parity Checks",
      serviceTrack: "Business Intelligence & Data Modeling",
      tech: ["Power BI", "DAX", "Power Query", "DuckDB", "SQL", "PBIP / TMDL"],
      link: "https://github.com/razim-manzoor/gcc-omnichannel-retail-control-tower",
      repoUrl: "https://github.com/razim-manzoor/gcc-omnichannel-retail-control-tower",
      caseStudyHref: "/work/olist-delivery-bi",
      description:
        "10-table Power BI star schema analyzing 99,441 marketplace orders (83,696 eligible delivered Jan 2017 to Jun 2018), backed by DuckDB/SQL prep and 102 DAX-vs-SQL validation checks.",
      caseStudy:
        "Modeled raw relational marketplace exports into a 10-table star schema (.pbip/TMDL) with 30 DAX measures and a 3-page drillthrough report isolating delivery SLA bottlenecks (19.9d Transit P90) and pre-delivery review timing.",
      problem:
        "Multi-table operational exports often produce inconsistent KPI totals across filter contexts when transformation logic differs between SQL pipelines and BI measures.",
      solution:
        "Prepared clean dimensional tables in DuckDB and SQL, authored reusable DAX measures in Power BI, and ran 102 automated DAX-vs-SQL parity checks across 13 filter contexts.",
      impact:
        "Delivered a verified, drillthrough-enabled Power BI decision report tracing late deliveries (7.1% missed SLA) and low review contrast (64.2% late vs 9.5% on time) with zero metric drift.",
    },
    {
      id: "campaign-ops",
      title: "Direct-Mail P/L Audit & Response Analytics",
      kind: "Anonymized Client Case",
      metric: "50/50 Audit Checks · 16,637 Rows",
      serviceTrack: "Commercial Audit & Python Analytics",
      tech: ["Python", "Pandas", "Plotly", "Financial Audit", "Cohort Analysis"],
      link: "/work/direct-mail-audit",
      caseStudyHref: "/work/direct-mail-audit",
      description:
        "Audited 16,637 × 166 direct-mail portfolio records across 8,297 active drops, isolating 528 scheduled future drops (-$128.3k committed) to reveal true 10.9% matured ROI and 50/50 reconciled checks.",
      caseStudy:
        "Built a deterministic Python audit suite with SHA-256 dataset provenance, isolating 13 sentinel dates and 528 unmatured future drops while verifying 50/50 financial identity checks and break-even response hurdles.",
      problem:
        "Blending scheduled Q4 drops with zero arrived orders into realized spend distorted campaign ROI (8.8% vs 10.9%) and risked halting profitable catalogs prematurely.",
      solution:
        "Segregated matured vs. future cohorts, ran 50 automated accounting/rollup checks across 6 dimensions, modeled Fixed (70.1%) vs. Variable (29.9%) cost anatomy, and benchmarked House File (66.4%) vs. Rental List (60.6%) hurdle beat rates.",
      impact:
        "Delivered an auditable financial scoreboard with zero rounding drift across $7.37M net sales, isolating channel handling economics, refund leakage, and lifetime reorder recovery across 6 accounts.",
    },
    {
      id: "wideworld8",
      title: "Wide World 8: Client Eligibility & Lead Intake Portal",
      kind: "Live Website",
      metric: "Live Portal · 5-Step Assessment",
      serviceTrack: "Commercial Web Delivery & Lead Ops",
      tech: ["Next.js 16", "React 19", "TypeScript", "Google Analytics 4", "Resend API"],
      link: "https://wideworld8.com",
      liveUrl: "https://wideworld8.com",
      previewImage: "/work/wideworld8.webp",
      previewAlt: "Wide World 8 global immigration and lead intake live website homepage",
      description:
        "Production commercial portal for a Dubai advisory firm featuring a 5-step eligibility assessment that assigns reference tracking codes, captures UTM attribution, and routes qualified leads.",
      caseStudy:
        "Built structured intake routing, conversion event tracking in GA4, Meta Pixel hooks, and zero-code config files so non-technical staff manage pathways without engineering help.",
      problem:
        "Service advisors lose time qualifying unvetted inquiries over chat when prospect eligibility criteria and campaign sources are not captured upfront.",
      solution:
        "Replaced free-form contact boxes with a guided 5-step eligibility workflow, structured lead dossiers via Resend, and automated GA4 conversion tracking.",
      impact:
        "Delivered a live production lead-qualification funnel with transparent UTM campaign attribution and consistent advisor routing from first click to consultation.",
    },
    {
      id: "deorganica",
      title: "De Organica: Bilingual Travel & Recruitment Platform",
      kind: "Live Website",
      metric: "Live Site · EN / HY Bilingual CMS",
      serviceTrack: "Full-Stack Platform & CMS Workflows",
      tech: ["Next.js 15", "TypeScript", "Sanity CMS", "Tailwind CSS", "Resend API"],
      link: "https://deorganica.am",
      liveUrl: "https://deorganica.am",
      repoUrl: "https://github.com/razim-manzoor/De-Organica",
      previewImage: "/work/deorganica.webp",
      previewAlt: "De Organica bilingual travel and recruitment live website homepage",
      description:
        "Production commercial platform for an Armenia travel and recruitment firm, pairing an English and Armenian bilingual storefront with Sanity CMS control and CV/inquiry routing.",
      caseStudy:
        "Delivered an embedded Sanity Studio managing 36 bilingual documents with typed fallback data, a tri-modal concierge drawer (Travel, Candidate, Employer), and multipart Resend email dispatch.",
      problem:
        "Operations teams running two distinct verticals (inbound tourism and international staffing) needed one maintainable bilingual portal without developer intervention for updates.",
      solution:
        "Separated copy into Sanity CMS schemas with safe fallback rendering and structured separate inquiry/CV attachment pipelines directly to the operations desk.",
      impact:
        "Live multilingual platform empowering non-technical staff to publish tour packages and job openings independently while routing verified client and candidate dossiers.",
    },
    {
      id: "liquidity-ai",
      title: "LiquidityAI: Accounts Receivable Triage Prototype",
      kind: "Applied AI Prototype",
      metric: "Human-in-the-Loop AR Queue",
      serviceTrack: "Financial Workflows & Python Automation",
      tech: ["Python", "Pandas", "Streamlit", "SQLite", "REST APIs"],
      link: "https://www.linkedin.com/posts/razim-manzoor_the-operational-efficiency-post-activity-7411345989959147520-ghxo",
      description:
        "Python overdue-invoice triage workflow segmenting VIP and high-risk accounts with a Streamlit review queue requiring human sign-off on high-value reminders.",
      caseStudy:
        "Built risk-tier classification rules and a Streamlit approval UI so finance operators review draft reminders before anything goes to key client accounts.",
      problem:
        "Automated collections tools risk damaging strategic client relationships if VIP accounts receive blanket overdue notices alongside high-risk balances.",
      solution:
        "Separated accounts by risk and relationship tier and enforced an explicit human-review gate inside Streamlit prior to sending high-value reminders.",
      impact:
        "Demonstrates practical human-in-the-loop financial workflow control balancing collections cadence with account sensitivity.",
    },
    {
      id: "local-rag",
      title: "Local RAG: Private Document Search Assistant",
      kind: "Applied AI Prototype",
      metric: "100% Local / Offline Q&A",
      serviceTrack: "Applied AI & Knowledge Retrieval",
      tech: ["Ollama", "DeepSeek", "ChromaDB", "BM25 Hybrid Search", "Python"],
      link: "https://www.linkedin.com/posts/razim-manzoor_rag-llm-ai-activity-7313875466493259776-90vf",
      description:
        "Privacy-first retrieval-augmented generation (RAG) assistant enabling natural-language search across internal PDFs with zero external cloud exposure.",
      caseStudy:
        "Paired dense vector embeddings in ChromaDB with BM25 lexical ranking and local Ollama inference to retrieve exact policy clauses and tables cleanly.",
      problem:
        "Organizations holding sensitive contracts and SOPs cannot send confidential internal PDFs to third-party public AI APIs.",
      solution:
        "Built an offline hybrid retrieval pipeline combining semantic similarity and exact keyword matching with grounded source citations.",
      impact:
        "Enables reliable Q&A over internal manuals and contracts completely on-premises with zero external data transmission.",
    },
  ],
  certifications: [
    "Google Advanced Data Analytics Professional Certificate (Coursera)",
    "Generative AI with Large Language Models (DeepLearning.AI / Coursera)",
    "Google Data Analytics Specialisation (Coursera)",
    "KPMG Data Analytics Consulting Virtual Internship (Forage)",
    "Accenture Data Analytics & Visualisation Virtual Experience (Forage)",
  ],
};
