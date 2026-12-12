// Portfolio-level content: identity, contact, skills, and the personal
// engineering-reflection layer that sits around the Kith project entry.
// Kept deliberately separate from kithContent.ts — this file describes
// the person; kithContent.ts describes the project. When a second project
// (StudyHub) is added later, it gets its own content file in this same
// shape; this file does not need to change to support that.

// -- identity ---------------------------------------------------------

export const identity = {
  fullName: "Ogunsola Toluwase Paul",
  handle: "DevPaul",
  title: "Software Engineer — Backend & Distributed Systems",
  location: "Oyo State, Nigeria",
  workPreference: "Open to full-time, part-time, contract & remote roles",
  level: "AI Engineer at Drytis · Backend Intern at BirthdayMessaging",
};

// -- links --------------------------------------------------------------

export const contact = {
  email: "oluwaseyiogunsola90@gmail.com",
  github: "https://github.com/Devpaul-01",
  linkedin: "https://www.linkedin.com/in/ogunsola-toluwase-697727376/",
  // Resume — drop the actual PDF at public/resume.pdf (not src/assets/ —
  // public/ files are served at a stable direct URL, which a resume link
  // needs). The button below activates automatically once the file exists.
  resumeHref: "/resume.pdf",
  devto: "https://dev.to/oluwaseyi_ogunsola_691294",
  resumeAvailable: true,
};

// -- about / intro --------------------------------------------------------

export const about = {
  eyebrow: "ABOUT",
  paragraphs: [
    "I'm a backend engineer based in Oyo State, Nigeria. I care about systems that stay correct when things go wrong: concurrent requests, retries, crashed processes and providers that fail halfway through a response. I work as an AI engineer at Drytis and as a backend engineering intern at BirthdayMessaging, where I built the backend for their new mobile app from scratch, working directly with the founder. I do this alongside a BSc in Computer Science at FUTA.",
    "Kith came from something real. My extended family tracks a rotating monthly contribution toward my grandmother's care in a WhatsApp group, with one person tallying who has paid by hand. I kept thinking about how easily that could quietly go wrong, so I built a multi-tenant ledger with append-only entries, idempotent writes and atomic disputes instead of trusting a group chat with something that matters.",
    "The same thinking runs through my other work. Agent Broker is a published npm library, with matching TypeScript and Python implementations, that keeps a shared budget and circuit breaker correct across independent processes. LLM Gateway is a self-hosted Go gateway that routes across twelve LLM providers with failure-aware recovery. I design, build, test and document each one myself, and I say plainly what isn't finished.",
    "I'm open to full-time, part-time, contract and remote roles. If your team deals with data integrity, background processing or LLM infrastructure, I'd like to hear about it.",
  ],
};

export type ExperienceRole = {
  company: string;
  title: string;
  period: string;
  summary?: string;
  bullets?: { label: string; text: string }[];
  stack?: string[];
};

export const experience: {
  eyebrow: string;
  heading: string;
  roles: ExperienceRole[];
} = {
  eyebrow: "EXPERIENCE",
  heading: "Where I'm working now.",
  roles: [
    {
      company: "Drytis",
      title: "AI Engineer",
      period: "Nov 2026 \u2013 Present",
      summary:
        "Joined an AI engineering team that delivers AI solutions to clients on a request-driven basis.",
    },
    {
      company: "BirthdayMessaging",
      title: "Backend Engineering Intern",
      period: "Oct 2026 \u2013 Present",
      summary:
        "Building the backend for a new mobile app based on the company's existing Facebook birthday-messaging Chrome extension, published on the Chrome Web Store. One of two engineers on the mobile product, working directly with the founder alongside a React Native frontend engineer.",
      bullets: [
        {
          label: "Backend architecture",
          text: "Built the mobile backend from scratch using asynchronous FastAPI, SQLAlchemy 2.0 and PostgreSQL, with JWT authentication and single-use refresh-token rotation that revokes the entire session when a token is reused or expires.",
        },
        {
          label: "Reliable scheduling",
          text: "Designed a dual-pass reminder scheduler protected by PostgreSQL advisory locks and per-reminder, per-year idempotency records to prevent duplicate execution across independent scheduling passes.",
        },
        {
          label: "Payments & infrastructure",
          text: "Implemented PayPal Orders API payment capture with webhook-confirmed activation, Cloudflare R2 presigned uploads, and Redis-backed rate limiting with an in-memory fallback.",
        },
        {
          label: "Technical ownership",
          text: "Challenged an infeasible initial mobile scope and helped shape the scheduler-plus-approval-queue design. Also drove the adoption of R2 over base64 photo uploads and Redis for rate limiting.",
        },
        {
          label: "Existing product reliability",
          text: "Audited the published Chrome extension and fixed a silent direct-message failure, three unimplemented PayPal functions, and 32 tests that passed without validating expected behavior.",
        },
      ],
      stack: ["FastAPI", "SQLAlchemy 2.0", "PostgreSQL", "Redis", "JWT", "PayPal", "Cloudflare R2"],
    },
  ],
};

export const openSource = [
  {
    project: "OpenTelemetry Go",
    description: "Go API and SDK for OpenTelemetry (6.6k GitHub stars)",
    role: "Contributor",
    prLabel: "Merged pull request #9632",
    prHref: "https://github.com/open-telemetry/opentelemetry-go/pull/9632",
    detail:
      "Fixed the shared OTLP exporter retry loop checking MaxElapsedTime against the server-provided throttle instead of the delay it actually waits (the larger of throttle and exponential backoff), which let exporters sleep past their retry budget and send another export. Corrected the shared template and all six generated trace, metric, and log exporters (HTTP and gRPC), with 3 regression tests including a throttle-dominated case requested in review; merged with 50 passing CI checks.",
  },
  {
    project: "pg-boss",
    description: "Postgres-backed job queue for Node.js (4.1k GitHub stars)",
    role: "Contributor",
    prLabel: "Merged pull request #1025",
    prHref: "https://github.com/timgit/pg-boss/pull/1025",
    detail:
      "Fixed dependents of a dead-lettered flow parent staying blocked forever after redrive() by moving dependency rows to the re-created job and flagging it as blocking in one SQL statement. Applied the same fix transactionally on the distributed path, with 4 regression tests (8 cases); merged with 15 passing CI checks.",
  },
  {
    project: "Graphile Worker",
    description: "High-performance Node.js/PostgreSQL job queue (2.5k GitHub stars)",
    role: "Contributor",
    prLabel: "Merged pull request #660",
    prHref: "https://github.com/graphile/worker/pull/660",
    detail:
      "Fixed an unbounded heap leak (#658) where a module-level Map cache kept every run()'s options object reachable for the life of the process, by switching it to a WeakMap so entries are released together with their options. Reproduced about 12 KB of heap growth per run and confirmed it falls under 1 KB after the fix; merged with 26 passing CI checks.",
  },
];

export const education = {
  degree: "BSc Computer Science",
  school: "Federal University of Technology, Akure (FUTA)",
  period: "Expected 2028",
  detail: "CGPA 4.0 / 5.0",
};

export const writing = {
  eyebrow: "TECHNICAL WRITING",
  heading: "Notes from building these.",
  items: [
    {
      title: "Designing agent-broker: Collision-Safe Redis Keys, Budget Integrity, and Broker-Derived Delegation Identities",
      blurb: "Atomic admission control, collision-safe Redis key design, and broker-enforced sub-agent delegation.",
      href: "https://dev.to/oluwaseyi_ogunsola_691294/designing-agent-broker-collision-safe-redis-keys-budget-integrity-and-zero-trust-delegation-npl",
    },
    {
      title: "Reengineering Family Finance: Building Financial Integrity Into Kith",
      blurb: "Database-enforced ledger integrity, atomic workflows, and idempotent writes under concurrency.",
      href: "https://dev.to/oluwaseyi_ogunsola_691294/reengineering-family-finance-building-financial-integrity-into-kith-1lf0",
    },
    {
      title: "Not All AI Provider Failures Are the Same: Building a Fault-Aware LLM Fallback System",
      blurb: "Failure classification and targeted recovery strategies for LLM providers.",
      href: "https://dev.to/oluwaseyi_ogunsola_691294/not-all-ai-provider-failures-are-the-same-building-a-fault-aware-llm-fallback-system-31a3",
    },
  ],
};

// -- skills ---------------------------------------------------------------
// Curated, not exhaustive — grouped to support the backend-oriented
// positioning and weighted toward what Kith itself actually demonstrates,
// per the instruction not to turn this into a technology wall.

export const skills = {
  eyebrow: "TECHNICAL SKILLS",
  heading: "What I build with.",
  groups: [
    {
      role: "Backend",
      items: [
        "Node.js",
        "Python",
        "Go",
        "Express",
        "Flask",
        "REST API Design",
        "WebSockets",
        "Server-Sent Events (streaming proxies)",
        "JWT / OAuth Integration",
        "Zod Schema Validation",
        "AES-256-GCM Credential Encryption",
      ],
    },
    {
      role: "Data & Async",
      items: [
        "PostgreSQL",
        "Redis Lua Scripting (atomic multi-key ops)",
        "Redis Distributed Locking",
        "Circuit Breakers & Multi-Provider Failover",
        "BullMQ Cluster Scheduling",
        "SQLAlchemy / Alembic",
        "Transactional Stored Procedures (RPCs)",
      ],
    },
    {
      role: "Frontend",
      items: [
        "React",
        "TypeScript",
        "React Native / Expo",
        "Tailwind CSS",
        "Vite",
        "TanStack Query",
        "React Hook Form",
        "Zustand",
      ],
    },
    {
      role: "Testing",
      items: [
        "Jest",
        "Vitest",
        "Playwright",
        "Pytest",
        "Cross-Process / Cross-Language Testing",
        "Multi-Actor Integration Testing",
        "Concurrent Race-Condition Simulation",
        "Go Race Detector (go test -race)",
        "mypy (strict mode)",
        "Latency Benchmarking & Measurement Harnesses",
      ],
    },
    {
      role: "Infrastructure & Services",
      items: [
        "Docker",
        "Distroless Multi-Stage Docker Builds",
        "Prometheus Metrics",
        "GitHub Actions CI/CD",
        "Path-Filtered Monorepo CI Pipelines",
        "npm Package Publishing",
        "PyPI Publishing (Trusted Publisher / OIDC)",
        "Sentry Error Telemetry",
        "Supabase",
        "Railway",
        "Vercel",
        "AWS Components",
        "Firebase Cloud Messaging",
        "Transactional Email (Resend)",
      ],
    },
  ],
};

// -- portfolio hero (distinct from the Kith project's own hero) ------------

export const portfolioHero = {
  eyebrow: "PORTFOLIO",
  greeting: "Ogunsola Toluwase Paul",
  handleNote: "GitHub: DevPaul",
  headline: "Backend software engineer building resilient, high-concurrency infrastructure.",
  subhead:
    "I design and deploy backend systems\u2014focusing on database atomicity, distributed safety, async processing and reliable LLM infrastructure. If you only have a few minutes, start with Agent Broker and LLM Gateway below.",
};

// -- closing / contact section -------------------------------------------

export const closingContact = {
  eyebrow: "GET IN TOUCH",
  heading:
    "Looking for an autonomous backend engineer to strengthen your distributed product team?",
  body: "If your engineering roadmap demands clean database architecture, transactional atomicity under concurrent requests, and background task pipelines that degrade safely instead of breaking quietly, let's connect.",
};
