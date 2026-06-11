export const profile = {
  name: "Shubham Gupta",
  role: "Full-Stack Developer & AI Automation Engineer",
  tagline: "Building production systems that eliminate manual work.",
  email: "gshubham1108@gmail.com",
  github: "https://github.com/shubham-1706-g",
  linkedin: "https://www.linkedin.com/in/shubham-gupta-1896a2274/",
  about:
    "I identify operational bottlenecks through direct observation, design the technical architecture, and deliver systems that run in production across organizations. 3+ years of hands-on experience turning slow, manual, error-prone workflows into software that just runs.",
}

export const stats = [
  { value: 3, suffix: "+", label: "Years building production systems" },
  { value: 12, suffix: "+", label: "Systems shipped to production" },
  { value: 88, suffix: "%", label: "Latency cut in cloud migration" },
  { value: 100, suffix: "+", label: "Invoice templates parsed by AI" },
]

export type Project = {
  title: string
  subtitle: string
  description: string
  tech: string[]
  impact: string
}

export const babajiProjects: Project[] = [
  {
    title: "Invoice Parser",
    subtitle: "AI-Powered Multi-Template Extraction",
    description:
      "Extraction engine that reads invoices across wildly different layouts and writes clean structured data — no human in the loop.",
    tech: ["Python", "Gemini API", "OCR", "SQLite", "FastAPI"],
    impact: "1–2 hrs saved daily · 100+ templates · zero manual entry",
  },
  {
    title: "KPI Tracking System",
    subtitle: "Full-Stack Enterprise Platform",
    description:
      "Enterprise platform with a 3-step submission workflow and multi-level approval routing, built end to end.",
    tech: ["Angular", "Node.js", "Express", "JWT", "REST API"],
    impact: "Multi-level approval routing across the org",
  },
  {
    title: "Email Enquiry Tracker",
    subtitle: "Microsoft Graph API Integration",
    description:
      "Webhook-driven monitoring across multiple mailboxes so customer enquiries never slip through the cracks.",
    tech: ["Graph API", "Webhooks", "Python", "REST API"],
    impact: "Missed responses eliminated · multi-mailbox monitoring",
  },
  {
    title: "BOE Document Parser",
    subtitle: "Structured Multi-Section Extractor",
    description:
      "Parses government customs documents from 6 to 100+ pages with 5 dynamic sections into structured records.",
    tech: ["Python", "FastAPI", "Regex", "PostgreSQL"],
    impact: "6–100+ page documents · 5 dynamic sections",
  },
  {
    title: "Legacy ERP Migration",
    subtitle: "Angular + .NET Modernization",
    description:
      "Business-logic analysis and translation of a legacy ERP into a modern stack with full feature parity.",
    tech: ["Angular", ".NET", "REST API", "SQL Server", "Claude Code"],
    impact: "Full feature parity on a modern stack",
  },
  {
    title: "PDF Utilities Ecosystem",
    subtitle: "4-Tool Integrated System",
    description:
      "PDF merger, print automation and a digital signature server — one integrated toolchain for document operations.",
    tech: ["Python", "FastAPI", "Adobe Acrobat API", "REST API"],
    impact: "1–2 hrs saved daily per person · signature bottleneck gone",
  },
  {
    title: "Bill of Lading Parser",
    subtitle: "Multi-Format PDF Extraction",
    description:
      "AI-assisted extraction across heterogeneous bill-of-lading formats from shipping lines worldwide.",
    tech: ["Python", "Gemini API", "OCR", "REST API"],
    impact: "Multi-format extraction, one pipeline",
  },
  {
    title: "Port ETA Tracker",
    subtitle: "Automated Web Scraping System",
    description:
      "Headless scraping system that tracks vessel ETAs across ports and serves them through an API.",
    tech: ["Python", "Selenium", "FastAPI", "REST API"],
    impact: "Daily manual lookups eliminated",
  },
  {
    title: "IT & HR Helpdesk Automation",
    subtitle: "Full Ticket Lifecycle",
    description:
      "End-to-end helpdesk automation across two departments — intake, routing, resolution, the whole lifecycle.",
    tech: ["SharePoint", "Power Automate", "Microsoft Forms"],
    impact: "2 departments automated · full ticket lifecycle",
  },
]

export const freelance = {
  client: "Capa Pie Sports",
  role: "Independent Technical Consultant",
  scope: "Infrastructure & Database Optimization",
  timeline: "~11 weeks",
  context: "214 tables in production",
  phases: [
    {
      phase: "01",
      title: "VM Migration",
      description:
        "Moved compute from Azure East US to the India region, slashing round-trip latency for every user.",
      metric: "200ms → 24ms",
      detail: "88% latency reduction",
    },
    {
      phase: "02",
      title: "Database Migration",
      description:
        "Migrated MySQL off a self-managed VM onto Azure Database for MySQL with zero data loss.",
      metric: "214 tables",
      detail: "Managed, backed up, monitored",
    },
    {
      phase: "03",
      title: "Query Optimization",
      description:
        "Profiled and rewrote the heaviest queries in the product's hot paths.",
      metric: "30–60s → 2–5s",
      detail: "Up to 95% reduction",
    },
  ],
}

export const skillGroups = [
  { label: "Languages", items: ["Python", "JavaScript", "TypeScript", "SQL", "HTML/CSS"] },
  { label: "Backend & APIs", items: ["FastAPI", "Node.js / Express", "Uvicorn", ".NET", "REST API Design"] },
  { label: "Frontend", items: ["Angular", "React"] },
  { label: "Databases", items: ["MySQL", "PostgreSQL", "SQLite", "SQL Server", "Azure DB for MySQL"] },
  { label: "Cloud & Infra", items: ["Microsoft Azure", "VM & Database", "SSH Tunneling"] },
  { label: "AI & Automation", items: ["Google Gemini API", "Power Automate", "Selenium", "AI-Assisted Development"] },
  { label: "Microsoft Stack", items: ["SharePoint", "Microsoft Graph API", "Microsoft Forms", "Webhooks"] },
  { label: "Documents & Security", items: ["Tesseract OCR", "Regex Parsing", "Adobe Acrobat Automation", "JWT", "RBAC"] },
]

export const marqueeSkills = [
  "Python", "TypeScript", "FastAPI", "Angular", "Node.js", "PostgreSQL",
  "Gemini API", "Azure", "Selenium", "Graph API", ".NET", "SQL Server",
  "Power Automate", "OCR", "JWT", "React",
]

export const approach = [
  {
    step: "01",
    title: "Problem Identification",
    description:
      "Spotting operational bottlenecks through direct observation — sitting with the people doing the work, not reading tickets.",
  },
  {
    step: "02",
    title: "Architecture & Design",
    description:
      "Self-directed technical design: choosing the stack, the data model and the integration points before a line is written.",
  },
  {
    step: "03",
    title: "AI-Assisted Implementation",
    description:
      "Building fast with AI tooling while maintaining full ownership and understanding of every line shipped.",
  },
  {
    step: "04",
    title: "Production Delivery",
    description:
      "Testing, documentation and deployment. A system isn't done until it's quietly running without me.",
  },
]

export const currentFocus = [
  "Building AI-powered document processing pipelines",
  "Architecting enterprise full-stack platforms",
  "Optimizing database performance at scale",
  "Delivering cloud infrastructure migrations",
]
