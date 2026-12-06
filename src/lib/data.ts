// All page content, résumé-derived and static. Mirrors the prototype's renderVals().
// PRIVACY: the current employer's real name is intentionally withheld — shown as
// "A leading retail bank (current)". Keep it withheld unless Utham says otherwise.

export type NavItem = { id: string; label: string; idx: string; href: string };

export const nav: NavItem[] = [
  { id: "home", label: "Home", idx: "00", href: "/" },
  { id: "about", label: "About", idx: "01", href: "/about" },
  { id: "projects", label: "Projects", idx: "02", href: "/projects" },
  // Experience is hidden for now: the /experience page still builds but is unlinked and noindex.
  { id: "skills", label: "Skills", idx: "04", href: "/skills" },
  { id: "brainwaves", label: "Brainwaves", idx: "05", href: "/brainwaves" },
  { id: "contact", label: "Contact", idx: "06", href: "/contact" },
];

// ---- Home ----
export const stats = [
  { n: "14+", l: "Years engineering" },
  { n: "25+", l: "Engineers led" },
  { n: "40%", l: "Faster cycles" },
  { n: "70%", l: "Fewer deps" },
];

export const coreStack = [
  "LangGraph", "RAG", "OpenAI API", "Gemini", "Claude Code", "Python", "Java",
  "Playwright", "Selenium", "Appium", "Jenkins", "Docker", "AWS", "Grafana",
];

// ---- About ----
export const aboutParagraphs = [
  "Forward-deployed engineer with 14+ years embedded alongside business and product teams — at a leading retail bank and, before that, on programmes for American Airlines, JP Morgan Chase, ANZ and Wal-Mart. I find the workflow that actually hurts, build the system that fixes it, and stay until it runs in production.",
  "Today that system is usually agentic: stateful multi-agent platforms on LangGraph, context-aware RAG agents grounded in PRDs, docs and code schemas, and LLM integrations (OpenAI, Gemini, Claude) wired into CI/CD and observability. I stay hands-on in the code while leading a 25+ engineer organisation across regions.",
];

export const competencies = [
  "Agentic systems & orchestration (LangGraph)",
  "LLM integrations (OpenAI, Gemini, Claude)",
  "RAG architectures",
  "Prompt engineering for agents",
  "Embedding with business & product teams",
  "Evaluation of AI-generated output",
  "CI/CD & DevOps automation",
  "Scalable platform & framework design",
  "Observability & metrics",
  "API mocking & data virtualization",
  "Cloud (AWS, Docker)",
  "Technical mentorship & leadership",
];

export const achievements = [
  "Cut delivery cycle time 40% and mobile build verification 75% with AI-augmented pipelines, parallel execution and custom Jenkins CI — a 3x reduction in manual effort.",
  "Cut external service dependencies 70% with a reusable Java-based API mocking framework adopted across teams.",
  "Revamped risk identification and escalation, reducing incident resolution time 30%.",
  "SPOT Award (HPE) · METS Star Performer (Capgemini) · Best Individual Contributor (Wipro).",
];

export const education = [
  { title: "B.E. Electronics & Instrumentation", org: "Sathyabama University, Chennai", year: "2009" },
  { title: "AWS Certified Cloud Practitioner", org: "Amazon Web Services", year: "Cert" },
  { title: "CRISC — Risk & Information Systems Control", org: "ISACA", year: "Cert" },
  { title: "CA Accredited Service Virtualization Associate", org: "LISA / DevTest", year: "Cert" },
  { title: "Accelerating Change Readiness & Agility", org: "UC Berkeley Executive Education", year: "Exec Ed" },
];

// ---- Projects ----
export const projects = [
  {
    metric: "−40% CYCLE TIME",
    title: "LangGraph Multi-Agent SDLC Platform",
    body: "Stateful multi-agent system deployed inside enterprise retail banking — agents generate, execute and validate SDLC work, and surface edge cases before release.",
    stack: ["LangGraph", "Claude", "Playwright", "Appium"],
  },
  {
    metric: "SELF-HEALING",
    title: "Context-Aware RAG Agents",
    body: "RAG agents ingest PRDs, docs and code schemas and turn them into production-grade, self-healing automation, with evaluation on every AI-generated asset.",
    stack: ["RAG", "OpenAI", "Gemini", "Java"],
  },
  {
    metric: "−70% DEPENDENCIES",
    title: "Java API Mocking & Data Virtualization",
    body: "Reusable Java mocking and data-virtualization framework adopted across teams, cutting third-party dependencies and speeding up delivery turnaround.",
    stack: ["Java", "Virtualization", "REST", "IBM MQ"],
  },
  {
    metric: "−75% VERIFY TIME",
    title: "CI/CD Delivery Gates & Observability",
    body: "CI/CD gates flag regressions early, wired to Grafana / ReportPortal.io / Jira dashboards so business teams see measurable engineering impact.",
    stack: ["Jenkins", "Docker", "Grafana", "CI/CD"],
  },
];

// Public GitHub repositories, rendered as linked cards under // open_source.
// Source of truth is github.com/utham9 — refresh this list when repos are added.
export const repos = [
  {
    name: "self-healing",
    lang: "Python · FastAPI",
    body: "Self-healing locator API — returns one locator proven to resolve to exactly one node. The LLM never sees the page source and never writes a selector; it answers a single index question. Web, Android, iOS, React Native and shadow DOM.",
    stack: ["Python", "FastAPI", "LiteLLM", "Appium"],
    url: "https://github.com/utham9/self-healing",
  },
  {
    name: "uthamkumar.com",
    lang: "TypeScript · Next.js",
    body: "This site. Forward-deployed engineer portfolio and résumé — App Router, Tailwind v4, statically generated blog and an interactive contact terminal.",
    stack: ["Next.js 15", "Tailwind v4", "Vercel"],
    url: "https://github.com/utham9/uthamkumar.com",
  },
  {
    name: "openclaw-admin",
    lang: "Shell · Claude Skill",
    body: "Claude Code skill for administering a self-hosted OpenClaw agent — models and providers, cron jobs, Google Workspace, secrets, VPN split-tunnel egress and config backups.",
    stack: ["Claude Code", "Shell", "SSH"],
    url: "https://github.com/utham9/openclaw-admin",
  },
  {
    name: "ai-job-hunter",
    lang: "Python · Agents",
    body: "Agent plugin that searches job boards, tailors résumés and preps interviews — skills-driven, with a local store and pluggable board adapters.",
    stack: ["Python", "Agents", "Automation"],
    url: "https://github.com/utham9/ai-job-hunter",
  },
  {
    name: "ai-learning-path",
    lang: "React · HTML",
    body: "Interactive AI-generalist roadmap — six phases across prompt engineering, LLM APIs, RAG, agent orchestration, evals and production reliability. No build step.",
    stack: ["React", "GitHub Pages"],
    url: "https://github.com/utham9/ai-learning-path",
  },
  {
    name: "claude-skills",
    lang: "Claude Code Skills",
    body: "Custom Claude Code skills, including a release post-mortem that pulls Jira and Zephyr execution data into an executive-ready report.",
    stack: ["Claude Code", "Jira", "Zephyr"],
    url: "https://github.com/utham9/claude-skills",
  },
  {
    name: "manager-dashboard-spfx",
    lang: "TypeScript · SPFx",
    body: "SharePoint Framework React web part rendering a configurable manager dashboard from SharePoint lists and Excel via Microsoft Graph — pivot summaries plus bar, line and pie charts.",
    stack: ["TypeScript", "React", "Chart.js"],
    url: "https://github.com/utham9/manager-dashboard-spfx",
  },
  {
    name: "bddapi",
    lang: "Java · BDD",
    body: "BDD-driven API test framework — CSV-backed test data management, caching, environment property resolution and pluggable reporting adapters.",
    stack: ["Java", "Cucumber", "REST"],
    url: "https://github.com/utham9/bddapi",
  },
  {
    name: "testng-extent",
    lang: "Java · Reporting",
    body: "Drop-in TestNG listener that wires Extent Reports into any suite — thread-safe test manager, report service singleton and HTML configuration.",
    stack: ["Java", "TestNG", "Extent"],
    url: "https://github.com/utham9/testng-extent",
  },
  {
    name: "utham-blog",
    lang: "TypeScript · Next.js",
    body: "Statically generated Markdown blog on Next.js — remark and gray-matter pipeline over front-matter posts. Built from the Next.js blog-starter.",
    stack: ["Next.js", "Markdown", "remark"],
    url: "https://github.com/utham9/utham-blog",
  },
];

// ---- Experience ----
// The first role's employer name is intentionally withheld (see PRIVACY note above).
export const experience = [
  {
    role: "Vice President",
    org: "A leading retail bank (current)",
    place: "Retail banking platforms — Web, Android, iOS",
    dates: "Aug 2018 – Present",
    bullets: [
      "Architected and deployed a stateful multi-agent platform on LangGraph that agentifies core SDLC work — autonomous generation, execution validation and edge-case discovery.",
      "Engineered context-aware RAG agents that ingest PRDs, docs and code schemas to generate self-healing automation.",
      "Integrated LLMs (Gemini, Claude/Sonnet, OpenAI API) with Selenium, Playwright and Appium — cutting delivery cycle time by 40%.",
      "Drove adoption of AI-augmented workflows across a 25+ engineer org; set coding standards, patterns and reviews.",
      "Embedded automated gates into CI/CD; automated Android/iOS build verification, reducing verification time by 75%.",
      "Built observability — Grafana, ReportPortal.io, Jira/Zephyr — for metrics-based decisions with business stakeholders.",
    ],
  },
  {
    role: "Specialist",
    org: "DXC Technology (formerly HPE) — American Airlines",
    place: "Bangalore / Dallas",
    dates: "Sep 2016 – Jul 2018",
    bullets: [
      "Built a CA DevTest and Java automation framework for American Airlines covering web UI and web services.",
      "Automated the execution environment with Docker and GitHub on IBM Bluemix.",
      "Designed virtual services for REST, IBM MQ and RabbitMQ for stress and performance runs at scale.",
      "Implemented Node.js/SoapUI mocking, cutting external dependencies and wiring virtualization into CI/CD.",
    ],
  },
  {
    role: "Senior Analyst",
    org: "Accenture — JP Morgan & Chase",
    place: "Bangalore / Bournemouth, UK",
    dates: "Jan 2014 – Sep 2016",
    bullets: [
      "Developed a Selenium + TestNG page-object framework, improving maintainability and execution efficiency.",
      "Implemented BDD with Java/Cucumber integrated with IBM MQ Series.",
      "Built a CA LISA + MySQL data-virtualization solution across parallel workstreams; mentored juniors.",
    ],
  },
  {
    role: "Associate Consultant",
    org: "Capgemini India — ANZ",
    place: "Bangalore",
    dates: "Oct 2012 – Jan 2014",
    bullets: [
      "Built a SOA solution with LISA and service virtualization for complex orchestration.",
      "Scaled virtual services (REST, TCP/IP) for performance and volume runs under high load.",
    ],
  },
  {
    role: "Project Engineer",
    org: "Wipro Technologies — Wal-Mart E-Commerce",
    place: "Bangalore",
    dates: "Mar 2010 – Sep 2012",
    bullets: [
      "Developed a no-code SOA solution for TIBCO BW interfaces using iTKO LISA.",
      "Validated JMS/EDI messages for order fulfilment with full traceability.",
    ],
  },
];

// ---- Skills ----
export const skillGroups = [
  { name: "GenAI / Agentic AI", items: ["LangGraph", "RAG architectures", "OpenAI API", "Gemini", "Claude Code", "Prompt engineering", "Self-healing agents"] },
  { name: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript"] },
  { name: "Browser & Mobile Automation", items: ["Playwright", "Selenium", "Appium", "WebDriver.io", "RestAssured", "Karate", "Cucumber", "TestNG"] },
  { name: "DevOps / Cloud / SDLC", items: ["Jenkins", "Docker", "GitHub", "CI/CD", "AWS", "Selenium Grid"] },
  { name: "APIs & Messaging", items: ["REST", "IBM MQ", "RabbitMQ", "TIBCO BW", "JMS", "SOA"] },
  { name: "Mocking & Virtualization", items: ["CA LISA / DevTest", "SoapUI", "Node.js mocking", "Data virtualization"] },
  { name: "Observability & Reporting", items: ["Grafana", "ReportPortal.io", "Extent Reports", "Jira", "Zephyr"] },
  { name: "Certifications", items: ["AWS Cloud Practitioner", "CRISC (ISACA)", "CA LISA/DevTest", "UC Berkeley Exec Ed"] },
];

// ---- Brainwaves (blog) ----
// Post list + full essays live in src/lib/blog.ts (rendered at /brainwaves/<slug>).

export const codeSnippet = `graph = StateGraph(TestState)
graph.add_node("generate", rag_generate)
graph.add_node("validate", execute_and_heal)
graph.add_edge("generate", "validate")
agent = graph.compile()`;
