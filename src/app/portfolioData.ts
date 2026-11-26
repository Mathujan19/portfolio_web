export type RoleKey = 'overview' | 'ai' | 'se' | 'de' | 'bi' | 'da';

export type PillarId = 'ai' | 'data' | 'software';

export type ProjectCategory = 'ai' | 'data' | 'software';

export interface RoleProfile {
  key: RoleKey;
  label: string;
  pageTitle: string;
  navSubtitle: string;
  heroEyebrow: string;
  heroSubtitle: string;
  availabilityText: string;
  heroQuoteLines: [string, string];
  torusTopLabel: string;
  torusTitle: string;
  torusSubtitle: string;
  aboutEyebrow: string;
  aboutBadge: string;
  aboutLeadHighlight: string;
  aboutDetail: string;
  stackTitle: string;
  stackItems: { label: string; text: string }[];
  pillarsEyebrow: string;
  pillarsLead: string;
  pillarOrder: [PillarId, PillarId, PillarId];
  primaryPillar: PillarId | null;
  projectOrder: string[];
  achievementOrder: string[];
  marqueeItems: [string, string, string, string];
  ctaHighlight: string;
  toastStatus: string;
  resumePath: string;
  resumeButtonLabel: string;
}

export interface PillarConfig {
  id: PillarId;
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  skills: string[];
}

export interface ProjectMetric {
  label: string;
  val: string;
}

export interface ProjectItem {
  id: string;
  categories: ProjectCategory[];
  tag: string;
  title: string;
  subtitle: string;
  status: string;
  date: string;
  tech: string[];
  summary: string;
  roleSummaries?: Partial<Record<RoleKey, string>>;
  metrics: ProjectMetric[];
  roleMetrics?: Partial<Record<RoleKey, ProjectMetric[]>>;
  github: string;
  badge: string;
}

export interface AchievementItem {
  id: string;
  kind: 'competition' | 'certification';
  status: string;
  title: string;
  badge: string;
  sub: string;
  link: string;
  linkText: string;
}

export const ROLE_ALIASES: Record<string, RoleKey> = {
  overview: 'overview',
  general: 'overview',
  ai: 'ai',
  ml: 'ai',
  'ai-ml': 'ai',
  aiml: 'ai',
  se: 'se',
  swe: 'se',
  software: 'se',
  'software-engineer': 'se',
  de: 'de',
  data: 'de',
  'data-engineer': 'de',
  bi: 'bi',
  'business-intelligence': 'bi',
  da: 'da',
  analyst: 'da',
  'data-analyst': 'da',
};

export function parseRoleFromParam(raw: string | null): RoleKey {
  if (!raw) return 'overview';
  const normalized = raw.trim().toLowerCase();
  return ROLE_ALIASES[normalized] ?? 'overview';
}

export const ROLE_PROFILES: Record<RoleKey, RoleProfile> = {
  overview: {
    key: 'overview',
    label: 'Overview',
    pageTitle: 'Vimalarajah Mathujan | Software, Data & AI Systems Engineer',
    navSubtitle: 'Software, Data & AI Systems',
    heroEyebrow: 'COMPUTING & INFORMATION SYSTEMS · SOFTWARE · DATA · AI',
    heroSubtitle: 'Software, Data & AI Systems Engineer · Sri Lanka',
    availabilityText:
      'BSc (Hons) Information Systems Undergraduate · Open to 2026 Internships in Engineering, Data & AI.',
    heroQuoteLines: [
      'From raw data ingestion and analytics to intelligent',
      'models and production software — built as one system.',
    ],
    torusTopLabel: 'SYSTEMS / DATA / AI',
    torusTitle: 'Intelligence, engineered.',
    torusSubtitle: 'FROM DATA TO PRODUCTION',
    aboutEyebrow: 'PROFILE & PHILOSOPHY · FULL-LIFECYCLE SYSTEMS',
    aboutBadge: 'BSc (HONS) COMPUTING & INFORMATION SYSTEMS',
    aboutLeadHighlight:
      'Software Architecture, Data Engineering, Analytics/BI, and Applied AI',
    aboutDetail:
      'Rather than working in silos, I build complete, measurable solutions: ingesting and cleaning multi-source operational data, extracting insights and dashboards for decision-making, training predictive ML and RAG workflows, and shipping resilient web and mobile applications.',
    stackTitle: 'CONNECTED SYSTEM ARCHITECTURE',
    stackItems: [
      {
        label: 'Software & Cloud',
        text: 'TypeScript, React, Next.js, React Native, NestJS, Node.js, Flask, REST APIs, Socket.io, Docker.',
      },
      {
        label: 'Data Engineering & Storage',
        text: 'PostgreSQL, MySQL, Firestore, AWS S3, Multi-Source API Ingestion, ETL & Document Parsing.',
      },
      {
        label: 'Analytics & BI',
        text: 'Power BI (DAX, Power Query), Python (Pandas, NumPy), SQL Querying, EDA, KPI & GIS Dashboards.',
      },
      {
        label: 'Applied AI & Agents',
        text: 'Scikit-Learn, joblib, LangGraph Multi-Agent, RAG Pipelines, Hugging Face Agents, Gemini & Gemma.',
      },
    ],
    pillarsEyebrow: 'FOCUSED ON DEPTH. CONNECTED BY ARCHITECTURE.',
    pillarsLead:
      'Three tightly integrated disciplines spanning applied AI, data & analytics pipelines, and production software engineering.',
    pillarOrder: ['ai', 'data', 'software'],
    primaryPillar: null,
    projectOrder: ['nexcareer', 'telcomfix', 'ridesync', 'diasaver', 'zellynx'],
    achievementOrder: [
      'insl',
      'moraxtreme',
      'hf-agents',
      'codearena',
      'leadspring',
      'bcg-genai',
      'forage-data',
    ],
    marqueeItems: [
      'FULL-LIFECYCLE SYSTEMS',
      'DATA PIPELINES & BI',
      'APPLIED AI & AGENTS',
      'PRODUCTION SOFTWARE',
    ],
    ctaHighlight: 'data-driven',
    toastStatus: 'Open for 2026 Internships',
    resumePath: '/Vimalarajah_Mathujan_CV.pdf',
    resumeButtonLabel: 'DOWNLOAD RESUME (PDF)',
  },
  ai: {
    key: 'ai',
    label: 'AI / ML',
    pageTitle: 'Vimalarajah Mathujan | AI & ML Engineer Intern',
    navSubtitle: 'AI & ML Engineer',
    heroEyebrow: 'AI & ML SYSTEMS · RAG · MULTI-AGENT ORCHESTRATION',
    heroSubtitle: 'AI & Machine Learning Engineer · Sri Lanka',
    availabilityText:
      'BSc (Hons) Information Systems Undergraduate · Seeking AI & Machine Learning Internships.',
    heroQuoteLines: [
      'Connecting predictive ML models, RAG pipelines, and',
      'multi-agent workflows to production scale.',
    ],
    torusTopLabel: 'NEURAL / AGENTIC',
    torusTitle: 'Intelligence, engineered.',
    torusSubtitle: 'FROM MODEL TO PRODUCTION',
    aboutEyebrow: 'PROFILE & PHILOSOPHY · APPLIED AI ENGINEERING',
    aboutBadge: 'AI / ML & AGENTIC SYSTEMS',
    aboutLeadHighlight:
      'Artificial Intelligence, Machine Learning, RAG, and Agentic System Design',
    aboutDetail:
      'Experienced in training and deploying supervised scikit-learn models via low-latency Flask APIs, building Retrieval-Augmented Generation (RAG) assistants with Google Gemini and Gemma, and orchestrating supervised LangGraph multi-agent workflows backed by full-stack production apps.',
    stackTitle: 'AI & ML ENGINEERING STACK',
    stackItems: [
      {
        label: 'Predictive ML',
        text: 'Scikit-Learn supervised classification, Pandas/NumPy preprocessing, joblib serialization, model evaluation.',
      },
      {
        label: 'Agentic & RAG',
        text: 'LangGraph multi-agent state machines, Hugging Face Agents fundamentals, human-in-the-loop validation.',
      },
      {
        label: 'LLM Integration',
        text: 'Google Gemini API, Gemma AI, automated document parsing, contextual troubleshooting & financial QA.',
      },
      {
        label: 'Production Delivery',
        text: 'Python, Flask REST APIs, TypeScript, NestJS, React, Next.js, PostgreSQL, Docker, AWS S3.',
      },
    ],
    pillarsEyebrow: 'FOCUSED ON INTELLIGENCE. BUILT FOR PRODUCTION.',
    pillarsLead:
      'Predictive modeling, autonomous agent orchestration, and the data & software infrastructure required to deploy AI reliably.',
    pillarOrder: ['ai', 'data', 'software'],
    primaryPillar: 'ai',
    projectOrder: ['nexcareer', 'telcomfix', 'diasaver', 'ridesync', 'zellynx'],
    achievementOrder: [
      'hf-agents',
      'insl',
      'bcg-genai',
      'forage-data',
      'moraxtreme',
      'codearena',
      'leadspring',
    ],
    marqueeItems: [
      'PREDICTIVE ML MODELS',
      'LANGGRAPH MULTI-AGENT',
      'RAG KNOWLEDGE SYSTEMS',
      'PRODUCTION DEPLOYMENT',
    ],
    ctaHighlight: 'intelligent',
    toastStatus: 'Seeking AI / ML Internships',
    resumePath: '/resumes/Mathujan_Vimalaraja_AI_ML.pdf',
    resumeButtonLabel: 'DOWNLOAD AI/ML CV (PDF)',
  },
  se: {
    key: 'se',
    label: 'Software Eng',
    pageTitle: 'Vimalarajah Mathujan | Software Engineer Intern',
    navSubtitle: 'Software Engineer',
    heroEyebrow: 'FULL-STACK ARCHITECTURE · APIS · REAL-TIME SYSTEMS',
    heroSubtitle: 'Software Engineer · Full-Stack & Cloud Systems · Sri Lanka',
    availabilityText:
      'BSc (Hons) Information Systems Undergraduate · Seeking Software Engineering Internships.',
    heroQuoteLines: [
      'Architecting resilient full-stack applications,',
      'real-time APIs, and containerized cloud services.',
    ],
    torusTopLabel: 'SYSTEMS / FULL-STACK',
    torusTitle: 'Software, architected.',
    torusSubtitle: 'FROM CODE TO PRODUCTION',
    aboutEyebrow: 'PROFILE & PHILOSOPHY · SOFTWARE ENGINEERING',
    aboutBadge: 'FULL-STACK & DISTRIBUTED SYSTEMS',
    aboutLeadHighlight:
      'Full-Stack Software Engineering, System Design, and Scalable Web & Mobile Apps',
    aboutDetail:
      'Experienced in architecting end-to-end applications using React, Next.js, TypeScript, React Native (Expo), Node.js, NestJS, Express, and Flask, backed by PostgreSQL, MySQL, and Firebase with RESTful APIs, Socket.io WebSockets, RBAC, and Docker deployments.',
    stackTitle: 'SOFTWARE ENGINEERING STACK',
    stackItems: [
      {
        label: 'Frontend & Mobile',
        text: 'TypeScript, JavaScript (ES6+), React, Next.js, React Native (Expo), Tailwind CSS, Leaflet GIS.',
      },
      {
        label: 'Backend & Real-Time',
        text: 'NestJS, Node.js, Express.js, Python, Flask, RESTful APIs, Socket.io (WebSockets), RBAC.',
      },
      {
        label: 'Databases & Cloud',
        text: 'PostgreSQL, MySQL, Cloud Firestore, Firebase Auth & Realtime DB, AWS S3, Docker, Vercel, Render.',
      },
      {
        label: 'Problem Solving & AI',
        text: 'MoraXtreme 11.0 algorithmic coding, CodeArena26 hackathon finalist, RAG & LangGraph integrations.',
      },
    ],
    pillarsEyebrow: 'FOCUSED ON RELIABILITY. ENGINEERED FOR SCALE.',
    pillarsLead:
      'Clean full-stack architecture, real-time backend engineering, and data/AI capabilities built for real production users.',
    pillarOrder: ['software', 'data', 'ai'],
    primaryPillar: 'software',
    projectOrder: ['nexcareer', 'ridesync', 'telcomfix', 'zellynx', 'diasaver'],
    achievementOrder: [
      'moraxtreme',
      'codearena',
      'insl',
      'leadspring',
      'hf-agents',
      'bcg-genai',
      'forage-data',
    ],
    marqueeItems: [
      'FULL-STACK ARCHITECTURE',
      'NESTJS & TYPESCRIPT',
      'REAL-TIME WEBSOCKETS',
      'DOCKER & CLOUD APIS',
    ],
    ctaHighlight: 'scalable',
    toastStatus: 'Seeking Software Eng Internships',
    resumePath: '/resumes/Mathujan_Vimalaraja_SE.pdf',
    resumeButtonLabel: 'DOWNLOAD SE CV (PDF)',
  },
  de: {
    key: 'de',
    label: 'Data Eng',
    pageTitle: 'Vimalarajah Mathujan | Data Engineer Intern',
    navSubtitle: 'Data Engineer',
    heroEyebrow: 'ETL PIPELINES · DATA INGESTION · CLOUD STORAGE',
    heroSubtitle: 'Data Engineer · Pipelines & Cloud Data Systems · Sri Lanka',
    availabilityText:
      'BSc (Hons) Information Systems Undergraduate · Seeking Data Engineering Internships.',
    heroQuoteLines: [
      'Engineering reliable ingestion pipelines, relational',
      'data stores, and reproducible ETL workflows.',
    ],
    torusTopLabel: 'PIPELINE / STORAGE',
    torusTitle: 'Pipelines, engineered.',
    torusSubtitle: 'FROM SOURCE TO WAREHOUSE',
    aboutEyebrow: 'PROFILE & PHILOSOPHY · DATA ENGINEERING',
    aboutBadge: 'ETL PIPELINES & DATA INFRASTRUCTURE',
    aboutLeadHighlight:
      'Data Engineering, Multi-Source Ingestion Pipelines, and Cloud Data Stores',
    aboutDetail:
      'Experienced in building multi-source API ingestion workflows (GitHub, Google Drive, Gmail APIs), automated document parsing pipelines, and relational/NoSQL data architectures across PostgreSQL, MySQL, Cloud Firestore, and AWS S3-compatible storage, containerized with Docker.',
    stackTitle: 'DATA ENGINEERING STACK',
    stackItems: [
      {
        label: 'Ingestion & ETL',
        text: 'Multi-source REST API ingestion, Python (Pandas, NumPy) cleaning & preprocessing, automated document parsing.',
      },
      {
        label: 'Storage & Schemas',
        text: 'PostgreSQL, MySQL, relational schema design, SQL querying, Cloud Firestore, AWS S3-compatible object storage.',
      },
      {
        label: 'Knowledge & Streaming',
        text: 'RAG indexing pipelines, real-time telemetry sync & Socket.io event streaming, dataset privacy & QA schemas.',
      },
      {
        label: 'Infrastructure & APIs',
        text: 'Docker containerization, NestJS, Flask REST endpoints, Node.js, Git/GitHub, Vercel, Render.',
      },
    ],
    pillarsEyebrow: 'FOCUSED ON DATA INTEGRITY. BUILT FOR THROUGHPUT.',
    pillarsLead:
      'Reproducible ETL pipelines, normalized relational & cloud data stores, and containerized services that keep downstream analytics & AI accurate.',
    pillarOrder: ['data', 'software', 'ai'],
    primaryPillar: 'data',
    projectOrder: ['nexcareer', 'telcomfix', 'ridesync', 'diasaver', 'zellynx'],
    achievementOrder: [
      'forage-data',
      'bcg-genai',
      'insl',
      'moraxtreme',
      'codearena',
      'hf-agents',
      'leadspring',
    ],
    marqueeItems: [
      'MULTI-SOURCE ETL',
      'POSTGRESQL & AWS S3',
      'DATA QUALITY & PRIVACY',
      'CONTAINERIZED PIPELINES',
    ],
    ctaHighlight: 'reliable',
    toastStatus: 'Seeking Data Eng Internships',
    resumePath: '/resumes/Mathujan_Vimalaraja_DE.pdf',
    resumeButtonLabel: 'DOWNLOAD DATA ENG CV (PDF)',
  },
  bi: {
    key: 'bi',
    label: 'BI',
    pageTitle: 'Vimalarajah Mathujan | Business Intelligence Intern',
    navSubtitle: 'Business Intelligence',
    heroEyebrow: 'POWER BI · KPI REPORTING · DECISION SUPPORT',
    heroSubtitle: 'Business Intelligence & Analytics Engineer · Sri Lanka',
    availabilityText:
      'BSc (Hons) Information Systems Undergraduate · Seeking Business Intelligence Internships.',
    heroQuoteLines: [
      'Transforming raw operational and financial data into',
      'interactive dashboards and executive insights.',
    ],
    torusTopLabel: 'ANALYTICS / KPI / GIS',
    torusTitle: 'Insights, visualized.',
    torusSubtitle: 'FROM DATA TO DECISIONS',
    aboutEyebrow: 'PROFILE & PHILOSOPHY · BUSINESS INTELLIGENCE',
    aboutBadge: 'BI & DECISION-SUPPORT SYSTEMS',
    aboutLeadHighlight:
      'Business Intelligence, Data Modeling, KPI Reporting, and Operational Dashboards',
    aboutDetail:
      'Skilled in Power BI (Data Modeling, Power Query, DAX, KPI Reporting), SQL (PostgreSQL, MySQL), and Python (Pandas, NumPy) to clean, transform, and visualize operational, healthcare, and financial datasets into real-time geospatial (Leaflet GIS), NOC, and executive reporting tools.',
    stackTitle: 'BUSINESS INTELLIGENCE STACK',
    stackItems: [
      {
        label: 'BI & Visualization',
        text: 'Power BI (Interactive Dashboards, Data Modeling, Power Query, DAX, KPI Reporting), Leaflet GIS, React operational UIs.',
      },
      {
        label: 'SQL & Data Warehousing',
        text: 'PostgreSQL, MySQL, relational schema design, SQL querying, Cloud Firestore, AWS S3-compatible storage.',
      },
      {
        label: 'Analysis & Domain',
        text: 'Data cleaning & transformation (Pandas, NumPy), EDA, SEC 10-K/10-Q financial statement analysis.',
      },
      {
        label: 'Predictive & RAG Support',
        text: 'Scikit-Learn classification scoring, Gemini RAG troubleshooting insights, dataset privacy & QA.',
      },
    ],
    pillarsEyebrow: 'FOCUSED ON CLARITY. DESIGNED FOR DECISIONS.',
    pillarsLead:
      'Interactive BI modeling, clean SQL/Python transformation layers, and operational dashboards connecting metrics directly to business action.',
    pillarOrder: ['data', 'ai', 'software'],
    primaryPillar: 'data',
    projectOrder: ['telcomfix', 'nexcareer', 'diasaver', 'ridesync', 'zellynx'],
    achievementOrder: [
      'bcg-genai',
      'forage-data',
      'insl',
      'leadspring',
      'codearena',
      'moraxtreme',
      'hf-agents',
    ],
    marqueeItems: [
      'POWER BI & DAX',
      'KPI & GIS DASHBOARDS',
      'SQL DATA MODELING',
      'FINANCIAL & OPS INSIGHTS',
    ],
    ctaHighlight: 'insightful',
    toastStatus: 'Seeking BI Internships',
    resumePath: '/resumes/Mathujan_Vimalaraja_BI.pdf',
    resumeButtonLabel: 'DOWNLOAD BI CV (PDF)',
  },
  da: {
    key: 'da',
    label: 'Data Analyst',
    pageTitle: 'Vimalarajah Mathujan | Data Analyst Intern',
    navSubtitle: 'Data Analyst',
    heroEyebrow: 'EXPLORATORY ANALYSIS · SQL · PREDICTIVE INSIGHTS',
    heroSubtitle: 'Data Analyst · Analytics & Predictive Insights · Sri Lanka',
    availabilityText:
      'BSc (Hons) Information Systems Undergraduate · Seeking Data Analyst Internships.',
    heroQuoteLines: [
      'Turning complex operational, healthcare, and financial',
      'datasets into clear, data-backed decisions.',
    ],
    torusTopLabel: 'EDA / METRICS / ML',
    torusTitle: 'Patterns, uncovered.',
    torusSubtitle: 'FROM RAW DATA TO INSIGHT',
    aboutEyebrow: 'PROFILE & PHILOSOPHY · DATA ANALYTICS',
    aboutBadge: 'EXPLORATORY & PREDICTIVE ANALYTICS',
    aboutLeadHighlight:
      'Exploratory Data Analysis (EDA), SQL Querying, Power BI, and Predictive Modeling',
    aboutDetail:
      'Analytical BSc (Hons) Information Systems undergraduate proficient in Python (Pandas, NumPy, Scikit-Learn), Power BI, and SQL (PostgreSQL, MySQL) to clean and analyze diagnostic healthcare datasets, SEC 10-K/10-Q financial statements, and live operational telemetry with strong dataset QA standards.',
    stackTitle: 'DATA ANALYTICS STACK',
    stackItems: [
      {
        label: 'EDA & Transformation',
        text: 'Python (Pandas, NumPy), data cleaning, feature extraction, statistical & diagnostic dataset exploration.',
      },
      {
        label: 'SQL & Reporting',
        text: 'PostgreSQL, MySQL, SQL querying, Power BI (Power Query, DAX), geospatial & operational dashboards (Leaflet GIS).',
      },
      {
        label: 'Modeling & Financial',
        text: 'Scikit-Learn supervised classification, model evaluation & tuning, SEC 10-K/10-Q financial statement analysis.',
      },
      {
        label: 'Data Quality & Privacy',
        text: 'Dataset privacy protocols, labeling schemas, rigorous QA workflows, and reproducible Flask/React reporting.',
      },
    ],
    pillarsEyebrow: 'FOCUSED ON EVIDENCE. DRIVEN BY METRICS.',
    pillarsLead:
      'Rigorous data cleaning, exploratory analysis, statistical modeling, and visual reporting built on solid data governance.',
    pillarOrder: ['data', 'ai', 'software'],
    primaryPillar: 'data',
    projectOrder: ['diasaver', 'telcomfix', 'nexcareer', 'ridesync', 'zellynx'],
    achievementOrder: [
      'forage-data',
      'bcg-genai',
      'insl',
      'moraxtreme',
      'codearena',
      'hf-agents',
      'leadspring',
    ],
    marqueeItems: [
      'EXPLORATORY DATA ANALYSIS',
      'SQL & PYTHON PANDAS',
      'POWER BI REPORTING',
      'PREDICTIVE INSIGHTS',
    ],
    ctaHighlight: 'insightful',
    toastStatus: 'Seeking Data Analyst Internships',
    resumePath: '/resumes/Mathujan_Vimalaraja_DA.pdf',
    resumeButtonLabel: 'DOWNLOAD ANALYST CV (PDF)',
  },
};

export const PILLARS: Record<PillarId, PillarConfig> = {
  ai: {
    id: 'ai',
    badge: 'LLM · RAG · LANGGRAPH · SCIKIT-LEARN',
    title: 'AI, ML & Agentic Systems',
    description:
      'Supervised predictive modeling, low-latency inference serialization, RAG pipelines, and human-in-the-loop multi-agent workflows.',
    bullets: [
      'Scikit-Learn supervised classification and joblib serialization serving real-time clinical risk predictions.',
      'Retrieval-Augmented Generation (RAG) systems powered by Google Gemini API and Gemma models for contextual resolution.',
      'LangGraph multi-agent orchestration and Hugging Face Agents foundations with verified human-in-the-loop approvals.',
    ],
    skills: [
      'Scikit-Learn',
      'LangGraph Multi-Agent',
      'RAG Architectures',
      'Hugging Face Agents',
      'Gemini API & Gemma AI',
      'joblib Serialization',
      'Model Tuning',
      'Human-in-the-Loop',
    ],
  },
  data: {
    id: 'data',
    badge: 'ETL · SQL · POWER BI · PANDAS',
    title: 'Data Engineering, BI & Analytics',
    description:
      'Multi-source API ingestion, relational data modeling, exploratory data analysis, and interactive Power BI & GIS dashboards.',
    bullets: [
      'Multi-source API ingestion (GitHub, Drive, Gmail) cleaning and persisting structured records into PostgreSQL and AWS S3.',
      'Power BI (Data Modeling, Power Query, DAX, KPI Reporting) alongside live Leaflet GIS operational dashboards.',
      'Exploratory Data Analysis (Pandas, NumPy), SQL querying, SEC 10-K/10-Q financial parsing, and dataset privacy & QA.',
    ],
    skills: [
      'Power BI & DAX',
      'SQL (PostgreSQL / MySQL)',
      'Python (Pandas / NumPy)',
      'ETL & API Ingestion',
      'Exploratory Data Analysis',
      'Power Query & KPIs',
      'Leaflet GIS Dashboards',
      'Data Privacy & QA',
    ],
  },
  software: {
    id: 'software',
    badge: 'TYPESCRIPT · REACT · NESTJS · DOCKER',
    title: 'Software & Cloud Engineering',
    description:
      'End-to-end web and mobile applications backed by typed APIs, real-time WebSockets, role-based access control, and containers.',
    bullets: [
      'Full-stack TypeScript applications with React, Next.js, and React Native (Expo) for unified web and mobile UX.',
      'Scalable NestJS, Node.js, Express, and Flask REST APIs with Socket.io real-time messaging and Firebase RBAC.',
      'Containerized Docker deployments across Vercel, Render, and AWS S3 paired with algorithmic coding discipline.',
    ],
    skills: [
      'TypeScript & JavaScript',
      'React & Next.js',
      'React Native (Expo)',
      'NestJS & Node.js',
      'Python & Flask',
      'REST APIs & Socket.io',
      'Docker & AWS S3',
      'Firebase & RBAC',
    ],
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nexcareer',
    categories: ['ai', 'data', 'software'],
    tag: 'FLAGSHIP · MULTI-AGENT & DATA PLATFORM',
    title: 'NexCareer AI',
    subtitle: 'AI-Powered Career Intelligence & Workflow Platform',
    status: 'IN PROGRESS',
    date: '2026',
    tech: [
      'LangGraph',
      'Gemma AI',
      'React',
      'TypeScript',
      'NestJS',
      'PostgreSQL',
      'Docker',
      'AWS S3',
    ],
    summary:
      'Engineered an end-to-end platform combining multi-source API ingestion (GitHub, Drive, Gmail) into PostgreSQL and AWS S3 with supervised LangGraph + Gemma workflows for skill-gap analysis and human-in-the-loop CV generation.',
    roleSummaries: {
      ai: 'Designed a supervised multi-agent AI pipeline using LangGraph and Gemma AI to orchestrate job searches, skill-gap analysis, document parsing, and ATS-friendly CV generation with human-in-the-loop validation.',
      se: 'Architected a full-stack career platform with React, TypeScript, NestJS, PostgreSQL, Docker, and AWS S3, integrating GitHub, Google Drive, and Gmail APIs into a unified backend architecture.',
      de: 'Engineered multi-source data ingestion pipelines integrating GitHub, Google Drive, and Gmail APIs to extract, normalize, and persist structured candidate records into PostgreSQL and AWS S3, containerized with Docker.',
      bi: 'Built a data-driven career intelligence platform backed by PostgreSQL and AWS S3 for structured profile modeling, competency scoring, skill-gap evaluation, and candidate-role alignment.',
      da: 'Extracted, cleaned, and consolidated multi-source candidate activity data from GitHub, Drive, and Gmail APIs into PostgreSQL schemas to evaluate competency metrics and skill gaps.',
    },
    metrics: [
      { label: 'AGENT ENGINE', val: 'LangGraph' },
      { label: 'DATA STORE', val: 'PostgreSQL + S3' },
      { label: 'BACKEND', val: 'NestJS + Docker' },
    ],
    roleMetrics: {
      se: [
        { label: 'FRONTEND', val: 'React + TS' },
        { label: 'BACKEND', val: 'NestJS API' },
        { label: 'DEVOPS', val: 'Docker + S3' },
      ],
      de: [
        { label: 'INGESTION', val: '3 External APIs' },
        { label: 'STORAGE', val: 'PostgreSQL + S3' },
        { label: 'RUNTIME', val: 'Dockerized' },
      ],
      bi: [
        { label: 'DATA MODEL', val: 'PostgreSQL' },
        { label: 'ANALYTICS', val: 'Skill-Gap KPI' },
        { label: 'PIPELINE', val: 'Multi-Source' },
      ],
      da: [
        { label: 'SOURCES', val: 'GitHub/Drive/Mail' },
        { label: 'OUTPUT', val: 'Skill-Gap Score' },
        { label: 'DATABASE', val: 'PostgreSQL' },
      ],
    },
    github: 'https://github.com/Mathujan19/NexCareer_AI',
    badge: 'MULTI-AGENT',
  },
  {
    id: 'telcomfix',
    categories: ['ai', 'data', 'software'],
    tag: 'ENTERPRISE · NOC TELEMETRY & RAG',
    title: 'TelcomFix',
    subtitle: 'AI-Powered Telecom Network Operations & Field Service Platform',
    status: 'COMPLETED',
    date: '09/2026',
    tech: [
      'Gemini AI',
      'RAG Pipeline',
      'Leaflet GIS',
      'React.js',
      'React Native (Expo)',
      'Firebase',
    ],
    summary:
      'Built cross-platform NOC operational dashboards featuring live Leaflet GIS cellular tower mapping, real-time alarm telemetry, Firebase RBAC dispatch controls, and a Gemini AI RAG troubleshooting assistant.',
    roleSummaries: {
      ai: 'Integrated Google Gemini AI with a Retrieval-Augmented Generation (RAG) knowledge pipeline to power an intelligent troubleshooting assistant alongside live NOC tower mapping and dispatch controls.',
      se: 'Developed a cross-platform fault management system (React.js web portal and React Native Expo mobile app) featuring live GIS tower mapping, automated ticket routing, and Firebase role-based access control.',
      de: 'Built a RAG knowledge indexing pipeline with Gemini AI alongside real-time telemetry synchronization, geospatial tower state tracking (Leaflet GIS), and automated issue routing backed by Firebase.',
      bi: 'Developed an operational fault-management and KPI dashboard featuring live geospatial tower visualization (Leaflet GIS), real-time alert tracking, dispatch metrics, and contextual RAG ticket insights.',
      da: 'Built a live geospatial fault-tracking dashboard with Leaflet GIS and Firebase to monitor telecom tower alerts, incident trends, and field-dispatch performance accelerated by historical RAG analysis.',
    },
    metrics: [
      { label: 'GEOSPATIAL', val: 'Leaflet GIS' },
      { label: 'AI RAG', val: 'Gemini API' },
      { label: 'CLIENTS', val: 'Web + Mobile' },
    ],
    roleMetrics: {
      se: [
        { label: 'WEB PORTAL', val: 'React.js' },
        { label: 'MOBILE APP', val: 'React Native' },
        { label: 'AUTH / DB', val: 'Firebase RBAC' },
      ],
      bi: [
        { label: 'DASHBOARD', val: 'Leaflet GIS' },
        { label: 'MONITORING', val: 'Live KPI Alerts' },
        { label: 'INSIGHTS', val: 'RAG Assistant' },
      ],
      da: [
        { label: 'TELEMETRY', val: 'Live Alerts' },
        { label: 'SPATIAL', val: 'Leaflet GIS' },
        { label: 'INCIDENTS', val: 'RAG Analysis' },
      ],
    },
    github: 'https://github.com/Mathujan19/Telcom-Fix-',
    badge: 'RAG + GIS',
  },
  {
    id: 'ridesync',
    categories: ['ai', 'software'],
    tag: 'CAPSTONE · REAL-TIME MOBILITY SYSTEM',
    title: 'RideSync',
    subtitle: 'AI-Enhanced Urban Ride Coordination & Commute Portal',
    status: 'CAPSTONE',
    date: '08/2026',
    tech: [
      'Next.js',
      'Node.js',
      'Express',
      'Socket.io',
      'Google Maps API',
      'Cloud Firestore',
      'Gemini Assistant',
    ],
    summary:
      'Engineered a scalable urban ride-coordination platform on Next.js, Node.js, and Express featuring route-matching algorithms, dynamic cost-splitting, real-time Socket.io transit chat, Firestore persistence, and a Gemini route assistant.',
    roleSummaries: {
      se: 'Built a full-stack urban ride-sharing portal with Next.js, Node.js, Express, and Cloud Firestore, featuring commuter matching logic, dynamic cost-splitting, real-time Socket.io chat, and Vercel/Render deployments.',
      de: 'Designed real-time event streaming and state persistence using Cloud Firestore and Socket.io to support live commuter matching, cost-splitting calculations, and route-safety filtering.',
      bi: 'Built commuter matching rules, dynamic cost-splitting calculations, and Google Maps route decision support paired with an automated Gemini conversational assistant.',
      da: 'Developed commuter matching rules, cost-splitting logic, safety filters, and Google Maps API routing backed by Cloud Firestore and real-time Socket.io transit telemetry.',
    },
    metrics: [
      { label: 'REAL-TIME', val: 'Socket.io' },
      { label: 'ASSISTANT', val: 'Gemini AI' },
      { label: 'DATABASE', val: 'Firestore' },
    ],
    github: 'https://github.com/Rishikesan05/RideSync-App-Development',
    badge: 'REAL-TIME',
  },
  {
    id: 'diasaver',
    categories: ['ai', 'data'],
    tag: 'HEALTHCARE · PREDICTIVE ML & EDA',
    title: 'DiaSaver',
    subtitle: 'AI-Powered Multi-Language Diabetes Risk Prediction App',
    status: 'COMPLETED',
    date: '04/2025',
    tech: [
      'Python',
      'Pandas & NumPy',
      'Scikit-Learn',
      'joblib',
      'Flask REST API',
      'React',
      'EN / SI / TA',
    ],
    summary:
      'Cleaned and analyzed clinical diagnostic datasets with Pandas and NumPy, trained supervised Scikit-Learn models serialized via joblib, and exposed a low-latency Flask REST API feeding a trilingual React risk-scoring interface.',
    roleSummaries: {
      ai: 'Preprocessed healthcare diagnostic datasets and trained supervised Scikit-Learn classification models serialized with joblib, served via a low-latency Flask REST API to a trilingual React frontend.',
      da: 'Cleaned, preprocessed, and analyzed clinical diagnostic datasets using Pandas and NumPy to identify key risk indicators, then trained and tuned Scikit-Learn models driving an accessible risk-reporting UI.',
      bi: 'Transformed healthcare diagnostic records with Pandas and NumPy to power predictive diabetes risk scoring and an accessible trilingual (English, Sinhala, Tamil) reporting interface.',
      de: 'Built a reproducible data cleaning, transformation, and feature preprocessing pipeline using Pandas and NumPy, serving serialized (joblib) inference through a Flask REST API.',
      se: 'Built a low-latency Flask REST API serving serialized Scikit-Learn models paired with a responsive React frontend supporting trilingual localization (English, Sinhala, Tamil).',
    },
    metrics: [
      { label: 'DATA PREP', val: 'Pandas + NumPy' },
      { label: 'MODELING', val: 'Scikit-Learn' },
      { label: 'INFERENCE', val: 'Flask REST' },
    ],
    github: 'https://github.com/MayooriEkanthan/DiaSaver',
    badge: 'CLINICAL ML',
  },
  {
    id: 'zellynx',
    categories: ['software'],
    tag: 'COMMERCE · REAL-TIME P2P PLATFORM',
    title: 'Zellynx',
    subtitle: 'Community Social Commerce Platform & Real-Time Trade Engine',
    status: 'AWARDED',
    date: '12/2025',
    tech: [
      'React',
      'Node.js',
      'Real-Time DB',
      'Firebase Auth',
      'REST API',
      'P2P Trading',
    ],
    summary:
      'Developed a peer-to-peer social commerce platform facilitating hyperlocal trade coordination, authenticated user workflows, and real-time listing updates. Selected as Finalist in the Lead Spring Pitching Competition.',
    metrics: [
      { label: 'ENGINE', val: 'Realtime DB' },
      { label: 'AWARD', val: 'Top Finalist' },
      { label: 'STACK', val: 'React + Node' },
    ],
    github:
      'https://www.linkedin.com/posts/vimalaraja-mathujan-8a32b026a_leadspring-zellynx-finalists-activity-7407657987630141440--qbu?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEHlN_sBjGZgcke_U1wwE_PRID5kjancpjo',
    badge: 'FINALIST',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'insl',
    kind: 'competition',
    status: 'TOP 25 QUARTERFINALIST',
    title: 'IEEE Innovation Nation Sri Lanka (INSL) 2026',
    badge: 'IN PROGRESS',
    sub: 'Selected among Top 25 teams across all 4 zones (Team CREONYX, Faculty of Computing, SUSL in collaboration with IEEE Student Branch) advancing from the National Idea Stage.',
    link: 'https://www.linkedin.com/posts/renujaan_ieeeinnovationnation-ieeeyp-innovationnationsrilanka2026-activity-7495456986046705664-ZRkb?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEHlN_sBjGZgcke_U1wwE_PRID5kjancpjo',
    linkText: 'VERIFY ANNOUNCEMENT →',
  },
  {
    id: 'moraxtreme',
    kind: 'competition',
    status: 'CERTIFICATE OF PARTICIPATION',
    title: 'MoraXtreme 11.0 — Algorithmic Coding Competition',
    badge: 'UNIV. OF MORATUWA',
    sub: 'Competed with Team Cyronix in MoraXtreme 11.0, an intensive algorithmic coding competition organized by the IEEE Student Branch and IEEE Computer Society Student Branch Chapter of the University of Moratuwa (11 Oct 2026).',
    link: '/certificates/MoraXtreme_11_Mathujan_Vimalaraja.pdf',
    linkText: 'VIEW CERTIFICATE PDF ↗',
  },
  {
    id: 'hf-agents',
    kind: 'certification',
    status: 'CERTIFIED CREDENTIAL',
    title: 'Hugging Face — Fundamentals of Agents',
    badge: 'AI AGENTS · HF',
    sub: 'Successfully completed Unit 1: Foundations of Agents in the Hugging Face Agents Course (05 Nov 2026), covering AI agent architectures, tool invocation, and core agentic fundamentals.',
    link: '/certificates/HuggingFace_AI_Agents_Fundamentals.png',
    linkText: 'VIEW CERTIFICATE ↗',
  },
  {
    id: 'codearena',
    kind: 'competition',
    status: 'FINALIST',
    title: 'CodeArena26 Hackathon (IET On Campus KDU)',
    badge: 'TOP 11 TEAMS',
    sub: 'Selected among the top 11 teams to compete in an intensive 36-hour hackathon, designing, building, and pitching an innovative software prototype at Dialog Axiata PLC HQ.',
    link: '#',
    linkText: 'DIALOG AXIATA PLC HQ',
  },
  {
    id: 'leadspring',
    kind: 'competition',
    status: 'FINALIST',
    title: 'Lead Spring Undergraduate Entrepreneurship Pitching',
    badge: 'TOP FINALIST',
    sub: 'Selected as a top undergraduate finalist pitching the Zellynx community social commerce platform before an executive judging panel.',
    link: 'https://www.linkedin.com/posts/vimalaraja-mathujan-8a32b026a_leadspring-zellynx-finalists-activity-7407657987630141440--qbu?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEHlN_sBjGZgcke_U1wwE_PRID5kjancpjo',
    linkText: 'VERIFY PITCH ON LINKEDIN →',
  },
  {
    id: 'bcg-genai',
    kind: 'certification',
    status: 'CERTIFIED CREDENTIAL',
    title: 'BCG GenAI Job Simulation on Forage',
    badge: 'FINANCIAL ANALYSIS',
    sub: 'Completed BCG GenAI Consulting simulation by developing an AI-powered financial chatbot using Python (Pandas), extracting and interpreting SEC 10-K/10-Q filings with rule-based logic.',
    link: 'https://www.theforage.com/completion-certificates/SKZxezskWgmFjRvj9/gabev3vXhuACr48eb_SKZxezskWgmFjRvj9_6a9f72441c45172ff2087c25_1789411428853_completion_certificate.pdf',
    linkText: 'VIEW CERTIFICATE PDF ↗',
  },
  {
    id: 'forage-data',
    kind: 'certification',
    status: 'CERTIFIED CREDENTIAL',
    title: 'Forage Academy — Data Labeling Job Simulation',
    badge: 'DATA PRIVACY & QA',
    sub: 'Completed practical industry modules in dataset privacy protocols, structured labeling schemas, rigorous documentation, and analytical quality assurance workflows.',
    link: 'https://www.theforage.com/completion-certificates/HgpPSsyQpzob6HEh9/Fnbjyox4Y4SciuEGF_HgpPSsyQpzob6HEh9_6a9f72441c45172ff2087c25_1788853734218_completion_certificate.pdf',
    linkText: 'VIEW CERTIFICATE PDF ↗',
  },
];
