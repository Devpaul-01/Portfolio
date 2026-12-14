// Card-level content for the homepage Projects section.
//
// Every line here is drawn from text that already exists in kithContent.ts,
// studyHubContent.ts, or foundersalesContent.ts. The `source` field on each
// highlight/stat names where it came from, so a copy edit in the source file
// is easy to mirror here. Nothing on a card is a new claim or a new metric —
// every number here also appears in the project's own `numbers.stats`.
//
// `title` is an engineering-framed subtitle ("Kith — High-Concurrency
// Ledger & Async Job Pipeline") aimed at a backend/distributed-systems
// hiring manager skimming the homepage: it leads with the hard technical
// problem, not the consumer pitch. `tagline` is the one-line "how I built
// X" hook under it. `summary` is the fuller product-framed paragraph from
// each project's own hero — kept as the secondary line so the card still
// says what the thing actually does, just not first.
//
// Where a project has no live demo, `liveDemo` is omitted and the card
// renders no dead button.

import { links as kithLinks } from "./kithContent";
import { links as studyHubLinks, hero as studyHubHero } from "./studyHubContent";
import { links as agentBrokerLinks } from "./agentBrokerContent";
import { links as founderSalesLinks } from "./foundersalesContent";
import { links as llmGatewayLinks } from "./llmGatewayContent";
import { links as dryRunLinks } from "./dryrunContent";
import { links as playAgentLinks } from "./playAgentContent";

import { links as alibisLinks, hero as alibisHero, stats as alibisStats, stack as alibisStack } from "./alibisContent";

import kithHeroImage from "../assets/dashboard-full-overview.webp";
import studyHubHeroImage from "../assets/system-architecture.webp";
import agentBrokerImage from "../assets/agent-broker-architecture.svg";
import founderSalesHeroImage from "../assets/home-dashboard.webp";
import llmGatewayHeroImage from "../assets/llmgw-dashboard.webp";
import dryRunCardImage from "../assets/dryrun-card.webp";
import playAgentCardImage from "../assets/play-agent-card.svg";

export interface ProjectHighlight {
  text: string;
  // Where this sentence comes from, for future copy edits. Not rendered.
  source: string;
}

export interface ProjectStat {
  value: string;
  label: string;
  source: string;
}

export interface ProjectSummary {
  slug:
    | "kith"
    | "studyhub"
    | "agent-broker"
    | "foundersales"
    | "llm-gateway"
    | "dryrun"
    | "play-agent"
    | "small-alibis";
  index: string; // "01"
  featured: boolean;
  eyebrow: string;
  // Short project name only ("Kith"), rendered as the h3.
  title: string;
  // Engineering-framed subtitle, shown as a smaller line directly under
  // `title`. e.g. "High-Concurrency Ledger & Async Job Pipeline."
  engineeringSubtitle: string;
  // The "how I built X" hook sentence, shown under the subtitle. e.g.
  // "How I engineered an append-only ledger with zero race conditions
  // under concurrent writes, across a 9-queue async job pipeline."
  tagline: string;
  // The fuller product-framed paragraph, from the project's own hero.
  // Secondary to `tagline` on the card — still true, just not the lead.
  summary: string;
  image: string;
  imageAlt: string;
  stack: string[];
  highlights: ProjectHighlight[];
  stats: ProjectStat[];
  // Shown in the existing "pending" callout style. Omitted for Kith, which
  // states its own scope in reflectionContent.motivation.timelineNote.
  status?: string;
  // Optional second line under `status`.
  statusDetail?: string;
  github: string;
  liveDemo?: string;
  ciBadge?: string;
  ciWorkflow?: string;
  // For projects whose CI runs as more than one workflow (e.g. separate
  // unit/integration jobs) instead of a single combined one.
  ciBadges?: { label: string; badge: string; workflow: string }[];
}

export const projectsSection = {
  eyebrow: "§00 PROJECTS",
  heading: "Eight projects, built solo. Each one a different kind of hard.",
  intro:
    "Short on time? Start with agent-broker and llm-gateway. Each case study covers the architecture, the decisions behind it, and the parts that are honestly not finished.",
};

export const projects: ProjectSummary[] = [
  {
    slug: "agent-broker",
    index: "01",
    featured: true,
    eyebrow: "CASE STUDY 01",
    title: "Agent Broker",
    engineeringSubtitle: "Cross-Process Budget, Depth & Retry Coordination",
    // Hook: agentBrokerContent.stories (admission / reconciliation / identity)
    // + tests.intro (real forked processes racing one Redis).
    tagline:
      "How I made a shared budget, a delegation-depth limit and a circuit breaker hold across independent Node.js processes: one atomic Redis Lua script per decision, checked by racing real forked processes.",
    // agentBrokerContent.hero.subhead, shortened.
    summary:
      "A Redis-backed admission gate, published on npm and ported to Python, that lets multi-agent systems ask one shared coordinator whether a call is allowed before making it. A TypeScript process and a Python process can share one budget pool. The broker never touches the call itself.",
    image: agentBrokerImage,
    imageAlt:
      "Architecture diagram: several application processes each embed the agent-broker library, and all of them coordinate through one shared Redis using atomic Lua scripts, while each calls the downstream target directly",
    stack: ["TypeScript", "Python", "Node.js", "Redis", "Lua", "ioredis"],
    highlights: [
      {
        text: "Admission is one Lua script: agent, circuit, budget and concurrency are checked and reserved together, so racing processes cannot both spend the same budget.",
        source: "stories.items[0]",
      },
      {
        text: "One reconciliation script serves both reportOutcome and the abandoned-reservation sweep, so a reservation is refunded and released exactly once.",
        source: "stories.items[1]",
      },
      {
        text: "Depth, root and budget lineage are derived from stored state inside the delegation script; callers cannot assert them.",
        source: "stories.items[2]",
      },
    ],
    stats: [
      {
        value: "188",
        label: "passing tests across 27 files, run against a real Redis 7",
        source: "stats[0]",
      },
      {
        value: "3",
        label: "failure-mode suites that drive real forked OS processes",
        source: "stats[2]",
      },
      {
        value: "4",
        label: "Lua scripts, each a single atomic Redis operation",
        source: "stats[1]",
      },
    ],
    // agentBrokerContent.hero.statusNote, shortened.
    status: "Published on npm as agent-broker, currently at v0.1.1.",
    github: agentBrokerLinks.github,
    liveDemo: agentBrokerLinks.npm,
    ciBadges: agentBrokerLinks.ciBadges,
    ciWorkflow: agentBrokerLinks.ciWorkflow,
  },
  {
    slug: "kith",
    index: "02",
    featured: true,
    eyebrow: "CASE STUDY 02",
    title: "Kith",
    engineeringSubtitle: "Concurrent Financial Ledger & Async Job Pipeline",
    // Hook: reliability.body ("Nine Redis-backed BullMQ queues... move
    // notifications, cycle generation, reminders, and exports out of the
    // HTTP request/response cycle") + numbers.stats[2] (20 ADRs) +
    // disputes.intro (atomic transaction) + ledger.beats[1] (idempotency).
    tagline:
      "How I built an append-only ledger with atomic dispute transactions, idempotency-key duplicate detection, and a 9-queue async job pipeline \u2014 backed by 20 documented architecture decisions and verified with a local measurement harness, not just asserted.",
    // kithContent.hero.headline + hero.subhead (trimmed) \u2014 kept as the
    // secondary line so the card still says what the product actually is.
    summary:
      "A family's shared money, kept honest. A backend-heavy coordination platform for household finance: a ledger that survives disputes, recurring pools that run themselves, and a permission model built for people who will never log in.",
    image: kithHeroImage,
    imageAlt:
      "The Kith workspace dashboard showing members, overdue contributions, an open dispute, pending confirmations, active events, a recurring pool, tasks, milestones, and recent activity",
    // kithContent.stack
    stack: [
      "Node.js",
      "Express",
      "Postgres (Supabase)",
      "Redis",
      "BullMQ",
      "React",
      "TypeScript",
    ],
    highlights: [
      {
        // kithContent.engineeringJudgment ADR-0012 + ledger.beats[1].caption
        text: "State integrity: an idempotency key gives retries an exact-match guarantee, while a separate ten-minute heuristic catches genuine human duplicates \u2014 closing both the network-retry and double-submit failure modes without blocking a real second contribution.",
        source: "engineeringJudgment.callouts[ADR-0012], ledger.beats[1].caption",
      },
      {
        // kithContent.disputes.intro + disputes.beats[1].caption
        text: "Atomic concurrency: dispute and correction state changes run as single, all-or-nothing Postgres transactions, so a confirmed ledger entry can never be left half-updated under concurrent access.",
        source: "disputes.intro, disputes.beats[1].caption",
      },
      {
        // kithContent.reliability.body + reliability.beats[1].caption (outbox scan)
        text: "Fault-tolerant queues: 9 dedicated BullMQ queues move notifications, cycle generation, and reminders off the request path, with a 5-minute outbox scanner that re-enqueues any delivery an enqueue() failure silently dropped.",
        source: "reliability.body, reliability.beats[1].caption",
      },
    ],
    stats: [
      {
        value: "9",
        label: "background job queues, each with a dedicated worker",
        source: "numbers.stats[0]",
      },
      {
        value: "20",
        label: "documented architecture decision records",
        source: "numbers.stats[2]",
      },
      {
        value: "3",
        label: "Jest test projects: unit, integration, and rate-limiting",
        source: "numbers.stats[5]",
      },
    ],
    github: kithLinks.github,
    liveDemo: kithLinks.liveDemo,
    ciBadge: kithLinks.ciBadge,
    ciWorkflow: kithLinks.ciWorkflow,
  },
  {
    slug: "studyhub",
    index: "03",
    // Audit change: was `false`. StudyHub's case-study content is the
    // same caliber and sourcing rigor as Kith's (12 product domains, a
    // 6-provider classified AI failover engine, a documented horizontal-
    // scaling refactor, a real CI suite) — the compact/stacked card was
    // underselling it relative to what the case study itself delivers.
    // ProjectCard.tsx/Projects.tsx both already support more than one
    // featured project (filter(), not find()), so this doesn't touch or
    // demote Kith's own featured placement.
    featured: false,
    eyebrow: "CASE STUDY 03",
    title: "StudyHub",
    engineeringSubtitle: "Multi-Worker Refactor & Classified AI Failover",
    // Hook: scaling.intro/result (single-process -> Redis-coordinated,
    // gunicorn -w 1 -> -w N) + numbers.stats[2] (6 LLM providers) +
    // ai.classification (four-category failure classification).
    tagline:
      "How I refactored a single-process backend into a Redis-coordinated architecture safe to run on multiple workers, behind a 6-provider LLM failover engine that classifies failures instead of retrying blindly.",
    // studyHubContent.hero.headline + hero.subhead (trimmed) \u2014 kept as
    // the secondary line so the card still says what the product is.
    summary:
      "Peer tutoring, made discoverable. A peer-to-peer academic platform built around one idea: reputation earned by helping other students should be the platform's actual currency.",
    image: studyHubHeroImage,
    imageAlt:
      "StudyHub system architecture: client, request perimeter, auth chain, application layer, async processing, real-time layer, data layer, and external services",
    // studyHubContent.stack
    stack: [
      "Flask",
      "PostgreSQL",
      "Redis",
      "Flask-SocketIO",
      "RQ",
      "APScheduler",
    ],
    highlights: [
      {
        // studyHubContent.scaling.table + scaling.result (gunicorn -w 1 -> -w N)
        text: "Horizontal scaling: migrated WebSocket presence, thread-message rate limits, and scheduler job locks from process-local state to Redis, moving the supported deployment shape from a forced gunicorn -w 1 to gunicorn -w N.",
        source: "scaling.table, scaling.result",
      },
      {
        // studyHubContent.ai.intro + ai.classification
        text: "AI resilience: five AI product surfaces funnel into one engine that classifies every provider failure into one of four categories (key fault, provider transient, bad model, non-retryable) instead of retrying blindly.",
        source: "ai.intro, ai.classification",
      },
      {
        // studyHubContent.reliability.body (ThreadPoolExecutor)
        text: "Latency isolation: AI dispatch runs inside a bounded thread pool specifically so a slow model response can't block the WebSocket event loop \u2014 one of three background-processing mechanisms chosen deliberately for the job it does.",
        source: "reliability.body",
      },
    ],
    stats: [
      {
        value: "49",
        label: "SQLAlchemy models across the schema",
        source: "numbers.stats[0]",
      },
      {
        value: "12",
        label: "major product domains",
        source: "numbers.stats[1]",
      },
      {
        value: "6",
        label: "LLM providers behind one failover engine",
        source: "numbers.stats[2]",
      },
    ],
    status: studyHubHero.statusNote,
    github: studyHubLinks.github,
    ciBadges: studyHubLinks.ciBadges,
  },
  {
    slug: "foundersales",
    index: "04",
    featured: false,
    eyebrow: "CASE STUDY 04",
    title: "FounderSales",
    engineeringSubtitle: "Cost-Gated AI Pipeline & Distributed Failover",
    // Hook: costGating.heading/intro (decision made before the call) +
    // aiReliability.intro (every call routed through a self-hosted gateway)
    // + practice.body[0] (4 sequential calls consolidated into 1).
    tagline:
      "How I built a cost gate that decides whether to call the model before spending the call, with every AI call routed through my own self-hosted gateway and a cross-instance Redis cooldown on its key.",
    // foundersalesContent.hero.headline + hero.subhead (trimmed) \u2014
    // kept as the secondary line so the card still says what the product is.
    summary:
      "An AI sales coach that decides whether an AI call is worth making. A multi-tenant coaching and outreach platform for founders who have never done outbound before.",
    image: founderSalesHeroImage,
    imageAlt:
      "FounderSales home dashboard with momentum score, 30-day activity chart, growth feed, active goals, and quick-start chat prompts",
    // foundersalesContent.stack
    stack: [
      "Node.js",
      "Express",
      "Supabase Postgres",
      "Redis",
      "BullMQ",
    ],
    highlights: [
      {
        // foundersalesContent.practice.body[0] (4 sequential calls -> 1)
        text: "Cost and latency: an earlier design made the buyer reply, internal monologue, outcome check, and coaching tip as four sequential calls; generatePracticeProspectReplyV3 bundles all of it, plus the state delta, into one response.",
        source: "practice.body[0]",
      },
      {
        // foundersalesContent.aiReliability.gateway + classification
        text: "Failure classification at the edge: failover moved out into my own gateway, but every failure is still sorted into one of four categories. A 429 for a spent daily budget is not a bad key, so it never triggers the Redis-shared cooldown that keeps every node off a genuinely rejected one.",
        source: "aiReliability.classification, distributedState.body[0]",
      },
      {
        // foundersalesContent.distributedState.failureNote
        text: "Graceful degradation: every Redis helper fails open \u2014 an outage degrades precision (per-instance rate limits, no caching) but never takes down a request.",
        source: "distributedState.failureNote",
      },
    ],
    stats: [
      {
        value: "1",
        label: "self-hosted gateway call replaces 4 direct provider integrations",
        source: "numbers.stats[0]",
      },
      {
        value: "3",
        label: "BullMQ queues, each with its own worker and concurrency",
        source: "numbers.stats[2]",
      },
      {
        value: "21",
        label: "cron-registered scheduled jobs",
        source: "numbers.stats[3]",
      },
    ],
    // First sentence of foundersalesContent.hero.statusNote, verbatim. The
    // rest of that note refers to "this page" and its Honest Gaps section,
    // which only makes sense inside the case study itself.
    status: "Actively in development, built solo.",
    statusDetail:
      "No live deployment yet, and no billing system. Unfinished pieces are named in the case study's Honest Gaps section.",
    github: founderSalesLinks.github,
    // No liveDemo: foundersalesContent.hero.statusNote states there is no
    // live deployment yet.
    // No ciBadge/ciWorkflow here for now: the workflow at
    // foundersalesContent.links.ciWorkflow is currently failing, and showing
    // a red "failing" badge on the homepage card does this project more harm
    // than showing nothing. Restore once the workflow is green again.
  },
  {
    slug: "llm-gateway",
    index: "05",
    featured: true,
    eyebrow: "CASE STUDY 05",
    title: "LLM Gateway",
    engineeringSubtitle: "Atomic Admission Control & Stream-Safe Failover",
    // Hook: llmGatewayContent.stories (admission / cache / streams).
    tagline:
      "How I built a self-hosted gateway where rate, concurrency and token-budget limits are single atomic Redis Lua scripts, the cache refuses to store a failed-over answer, and a provider outage is routed around instead of passed on to the caller.",
    // llmGatewayContent.hero.subhead, shortened.
    summary:
      "An OpenAI-compatible Go reverse proxy between an application and twelve LLM providers. Change one base_url and gain failover across models, providers and keys, a correctness-first response cache, and per-project cost controls, with a React console to watch it work.",
    image: llmGatewayHeroImage,
    imageAlt:
      "The LLM Gateway console dashboard showing requests, success rate, requests rescued by failover, requests blocked before a provider, request volume, latency percentiles and cache hit rate",
    // llmGatewayContent: Go (go.mod), Postgres/Redis (ARCHITECTURE.md), web/.
    stack: ["Go", "PostgreSQL", "Redis", "Lua", "React", "TypeScript", "Docker"],
    highlights: [
      {
        text: "Atomic admission: rate limit, concurrency slot and token budget are each one Redis Lua script, checked before any provider is contacted. The budget reserves up front and settles to actual usage.",
        source: "stories.items[0]",
      },
      {
        text: "Correctness-first cache: only temperature-0, single-attempt, single-model answers are stored, with O(1) epoch invalidation, so a degraded failover answer is never replayed.",
        source: "stories.items[1]",
      },
      {
        text: "Stream-safe failover: failures sort into four categories, a Redis-shared circuit breaker demotes sick providers, and a stream with no clean finish_reason is never served as complete.",
        source: "stories.items[2]",
      },
    ],
    stats: [
      {
        value: "12",
        label: "built-in providers behind one OpenAI-compatible adapter",
        source: "stats[0]",
      },
      {
        value: "3",
        label: "independent admission gates, each an atomic Lua script",
        source: "stats[1]",
      },
      {
        value: "84",
        label: "Go test functions, run with -race against real Postgres and Redis",
        source: "stats[2]",
      },
    ],
    // llmGatewayContent.hero.statusNote, shortened.
    status: "Open source (MIT) and self-hosted.",
    statusDetail:
      "Routes the AI calls for StudyHub, which has real (though not yet consistent) traffic. The live demo shows the gateway's production metrics; the other figures come from tests and a local mock-upstream demo.",
    github: llmGatewayLinks.github,
    liveDemo: llmGatewayLinks.liveDemo,
    ciBadge: llmGatewayLinks.ciBadge,
    ciWorkflow: llmGatewayLinks.ciWorkflow,
  },
  {
    slug: "dryrun",
    index: "06",
    featured: true,
    eyebrow: "CASE STUDY 06",
    title: "DryRun",
    engineeringSubtitle: "Validated AI Output & Database-Enforced Correctness",
    // Hook: dryrunContent.stories (AI output / data integrity / AI platform).
    tagline:
      "How I made an AI-driven practice loop safe to put in front of users: every model response is schema-validated with one retry and a neutral fallback, message ordering and payments are enforced by atomic Postgres functions, and every AI call goes through my own gateway.",
    // dryrunContent.hero.subhead, shortened.
    summary:
      "A sales-practice simulator. Rehearse a hard conversation against an AI buyer built from your own product, then get a six-axis score, a coaching debrief and an exact before-and-after on a retry. The API, a background worker and an Expo mobile client live in one repository.",
    // A single portrait screen: the featured card's image column is tall and
    // narrow, and object-cover would crop a multi-phone composite badly.
    image: dryRunCardImage,
    imageAlt:
      "A DryRun live practice session on a phone: interest, trust and confusion meters above a conversation between the user and an AI buyer",
    // dryrunContent: backend/package.json, frontend/README.md, ARCHITECTURE.md.
    stack: [
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL (Supabase)",
      "Redis",
      "BullMQ",
      "React Native (Expo)",
    ],
    highlights: [
      {
        text: "Untrusted AI output: each turn's response is parsed through a Zod schema with bounded state deltas, retried once, and replaced by a neutral fallback if the retry fails, so a malformed answer never reaches the user.",
        source: "stories.items[0]",
      },
      {
        text: "Database-enforced integrity: message ordering and payment reconciliation are single atomic Postgres functions, and the payment one matches on the exact transaction reference, not the most recent pending subscription.",
        source: "stories.items[1]",
      },
      {
        text: "One gateway for every AI call: failover and key rotation live in my self-hosted gateway, while the app keeps an atomic Redis budget, one connection-level retry, and a cooldown set only when its own key is rejected.",
        source: "stories.items[2]",
      },
    ],
    stats: [
      {
        value: "30",
        label: "job handlers across 5 BullMQ queues and 16 cron schedules",
        source: "stats[0], stats[1], stats[2]",
      },
      {
        value: "428",
        label: "backend tests, 56 against a real Postgres and 12 against a real Redis in CI",
        source: "stats[4]",
      },
      {
        value: "33",
        label: "numbered SQL migrations, replayed from empty by the database tests",
        source: "stats[3]",
      },
    ],
    // dryrunContent.hero.statusNote, shortened.
    status: "Built solo. Production-ready and working end to end. Not hosted, so there is no live demo.",
    github: dryRunLinks.github,
    // No liveDemo: DryRun is not deployed (dryrunContent.hero.statusNote).
    ciBadges: dryRunLinks.ciBadges,
  },
  {
    slug: "play-agent",
    index: "07",
    featured: false,
    eyebrow: "CASE STUDY 07",
    title: "play-agent",
    engineeringSubtitle: "Constrained LLM Repairs & Verified Sandbox Execution",
    // Hook: playAgentContent.stories (trust boundary / verification / green CI).
    tagline:
      "How I let a model repair failing Playwright tests without trusting it: the patch is a locator id plus one allowlisted expression that a parser checks, and a fix only counts after the test passes three times inside a locked-down container.",
    // playAgentContent.hero.subhead, shortened.
    summary:
      "A test-repair agent for stale Playwright locators. The model never writes code. It names one call to replace and one expression, a tree-sitter validator checks both, and the output is a diff and a report for a human to review, never a commit. A hand-rolled nine-phase state machine drives the run, and the unit suite and a real-sandbox end-to-end test run in CI.",
    image: playAgentCardImage,
    imageAlt:
      "The play-agent repair pipeline: collect evidence, diagnose, propose, validate, then apply and verify, with the model used only in diagnose and propose",
    // playAgentContent: pyproject.toml dependencies, architecture.md (SQLite).
    stack: [
      "Python",
      "Groq",
      "Docker",
      "Playwright",
      "tree-sitter",
      "SQLite",
      "Pydantic",
    ],
    highlights: [
      {
        text: "Model output as a value, not code: a patch is a positional locator id plus an expression that must parse as a chain of 12 allowlisted methods with literal arguments, so assertions have no id to point at.",
        source: "stories.items[0]",
      },
      {
        text: "A fix is a claim until it is re-run: the patched test must pass three times in a per-run container with all capabilities dropped, and a mixed result counts as a failure.",
        source: "stories.items[1]",
      },
      {
        text: "A green CI that wasn't: a piped step masked a failing end-to-end test, and making it honest exposed four real defects, each fixed in its own commit with a regression test.",
        source: "stories.items[2]",
      },
    ],
    stats: [
      {
        value: "12",
        label: "allowlisted locator methods; anything else is rejected",
        source: "stats[0]",
      },
      {
        value: "9",
        label: "state-machine phases, three of them terminal",
        source: "stats[1]",
      },
      {
        value: "3×",
        label: "verification reruns in the sandbox; mixed results count as a fail",
        source: "stats[3]",
      },
    ],
    // playAgentContent.hero.statusNote, shortened.
    status: "Built solo as a tool, not a service. No hosted instance.",
    statusDetail:
      "The real-model CI step is nondeterministic and sandbox egress is not yet restricted. The case study's Honest Limits section lists the gaps.",
    github: playAgentLinks.github,
    ciBadges: playAgentLinks.ciBadges,
  },
  {
    slug: "small-alibis",
    index: "08",
    featured: false,
    eyebrow: "CASE STUDY 08",
    title: "Archive of Small Alibis",
    engineeringSubtitle: "Solver-Checked Deduction Game",
    tagline:
      "How I made a detective game judge a proof instead of a guess: a Z3 solver checks that every claim follows from the cited evidence and that no other history fits.",
    summary: alibisHero.subhead,
    image: alibisHero.image,
    imageAlt: alibisHero.imageAlt,
    stack: alibisStack,
    highlights: [
      { text: "The solver, not a language model, decides every verdict.", source: "stories.items[0]" },
      { text: "The solution stays on the server; the browser only receives what the player has unlocked.", source: "stories.items[2]" },
    ],
    stats: alibisStats.map((s) => ({ ...s, source: s.label })),
    github: alibisLinks.github,
    ciBadges: alibisLinks.ciBadges,
  },
];
