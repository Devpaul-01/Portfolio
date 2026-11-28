// All copy, stats, links and image references for the DryRun showcase live
// here. Section components stay presentational — same convention as
// kithContent.ts / agentBrokerContent.ts / llmGatewayContent.ts.
//
// Every factual claim below was checked against the repository at
// github.com/Devpaul-01/Dryrun (source, migrations, tests, docs and CI
// config). Where a claim rests on a test, the test file is linked next to
// it. Counts (queues, handlers, schedules, migrations, tests) were read from
// the code or from a test run, not copied from prose.
//
// Nothing here is an adoption figure, a learning-outcome claim or a
// performance benchmark: DryRun is not deployed as a hosted service, there is
// no live demo, and nothing in the repository measures real-world results.

import shotReplay from "../assets/dryrun-replay.webp";
import shotWizard from "../assets/dryrun-session-wizard.webp";
import shotNewBuyer from "../assets/dryrun-new-buyer.webp";
import shotProgress from "../assets/dryrun-progress.webp";
import shotPlaybook from "../assets/dryrun-playbook.webp";
import shotHero from "../assets/dryrun-hero.webp";
import diagramArchitecture from "../assets/dryrun-architecture.svg";

const REPO = "https://github.com/Devpaul-01/Dryrun";
const blob = (path: string) => `${REPO}/blob/main/${path}`;

// -- links --------------------------------------------------------------

export const links = {
  github: REPO,
  // Two workflows, so two badges (the card and the hero both use ciBadges).
  ciBadges: [
    {
      label: "Backend CI",
      badge: `${REPO}/actions/workflows/backend-ci.yml/badge.svg`,
      workflow: `${REPO}/actions/workflows/backend-ci.yml`,
    },
    {
      label: "Frontend CI",
      badge: `${REPO}/actions/workflows/frontend-ci.yml/badge.svg`,
      workflow: `${REPO}/actions/workflows/frontend-ci.yml`,
    },
  ],
  architectureDoc: blob("ARCHITECTURE.md"),
  productOverview: blob("PRODUCT_OVERVIEW.md"),
  backgroundJobs: blob("docs/BACKGROUND_JOBS.md"),
  screenshots: blob("docs/screenshots"),
  // AI layer
  outputValidator: blob("backend/src/modules/ai/outputValidator.ts"),
  aiService: blob("backend/src/modules/ai/ai.service.ts"),
  fallbackChain: blob("backend/src/modules/ai/fallbackChain.ts"),
  gatewayProvider: blob("backend/src/modules/ai/providers/gateway.provider.ts"),
  redis: blob("backend/src/config/redis.ts"),
  // data integrity
  seqMigration: blob("backend/src/db/migrations/0009_atomic_session_sequence.sql"),
  pendingRefMigration: blob("backend/src/db/migrations/0012_subscriptions_pending_tx_ref.sql"),
  reconcileMigration: blob(
    "backend/src/db/migrations/0013_payment_transactions_columns_and_reconciliation.sql",
  ),
  realtimeMigration: blob("backend/src/db/migrations/0011_realtime_broadcast_authorization.sql"),
  webhookWorker: blob("backend/src/jobs/workers/processWebhookEvent.worker.ts"),
  // jobs and smaller decisions
  queues: blob("backend/src/jobs/queues.ts"),
  jobsIndex: blob("backend/src/jobs/index.ts"),
  scheduler: blob("backend/src/jobs/scheduler.ts"),
  deadLetter: blob("backend/src/jobs/deadLetterPagination.ts"),
  idempotency: blob("backend/src/lib/idempotency.ts"),
  workspaceService: blob("backend/src/modules/workspace/workspace.service.ts"),
  // tests + CI
  outputValidatorTest: blob("backend/test/ai/outputValidator.test.ts"),
  retryTest: blob("backend/test/ai/aiService.retry.test.ts"),
  fallbackChainTest: blob("backend/test/ai/fallbackChain.test.ts"),
  gatewayProviderTest: blob("backend/test/ai/gatewayProvider.test.ts"),
  reconcileTest: blob("backend/test/billing/reconcileSuccessfulPayment.test.ts"),
  frontendTesting: blob("frontend/README.md#testing"),
  maestro: blob("frontend/.maestro/README.md"),
  backendCiYml: blob(".github/workflows/backend-ci.yml"),
  frontendCiYml: blob(".github/workflows/frontend-ci.yml"),
};

// -- hero -----------------------------------------------------------------

export const hero = {
  eyebrow: "CASE STUDY 06 · DRYRUN",
  headline:
    "A sales-practice simulator where a malformed model response never reaches the user.",
  subhead:
    "DryRun lets a founder or new sales hire rehearse a specific hard conversation against an AI buyer built from their own product, then get a six-axis score, a coaching debrief and an exact before-and-after on a retry. This page is about the engineering underneath: structured AI output that is validated instead of trusted, correctness enforced in the database, and every model call routed through a self-hosted gateway.",
  statusNote:
    "The API, the background worker and the Expo / React Native client are implemented, with a test suite and CI on both sides. DryRun is not deployed as a hosted service, so there is no live demo and no production-traffic claim: every figure on this page is read from the repository.",
  statusFootnote:
    "Gaps are named in the Honest Limits section, taken from the repo's own list.",
  apiHeading: "One structured response per turn (abridged)",
  apiSnippet: `{
  "reply": "in-character buyer message, max 2000 chars",
  "internal_monologue": "private thought, shown in the replay",
  "monologue_severity": "positive | neutral | negative",
  "state_delta": {
    "interest_delta":  -15 to 15,
    "trust_delta":     -15 to 15,
    "confusion_delta": -15 to 15,
    "reasoning": "required, non-empty"
  },
  "buying_intent_score": 0 to 100,
  "objection_likelihood_score": 0 to 100,
  "goal_achieved": { "achieved": true, "reasoning": "..." } | null
}`,
  apiFootnote:
    "Shape of liveTurnResponseSchema in outputValidator.ts; the optional natural_ending field is left out here.",
};

export const stats = [
  { value: "5", label: "BullMQ queues, each with its own concurrency and retry policy" },
  { value: "21", label: "job handlers, each documented with how it behaves on re-run" },
  { value: "7", label: "cron schedules, registered idempotently at worker startup" },
  { value: "17", label: "numbered SQL migrations, replayed from empty by the billing test" },
  { value: "82", label: "backend tests: 78 run anywhere, 4 more against real Postgres in CI" },
  { value: "2", label: "CI workflows: backend with a Postgres 16 service, and frontend" },
];

// -- the problem ----------------------------------------------------------

export const problem = {
  eyebrow: "THE PROBLEM",
  heading: "Rehearsal only works if the buyer is believable and the feedback is comparable.",
  intro:
    "Sales pitches fail in a nameable way, and you usually find out live, with a real prospect. Role-playing with a colleague helps until they tire of playing the skeptic, and a generic chatbot has no stake in what you sell. Three engineering problems sit under the product idea.",
  items: [
    {
      title: "A buyer specific to your product",
      body: "The buyer has to be built from what you actually sell and who you sell to, from pasted text, a URL or an uploaded document. That makes ingestion (extraction, then synthesis) a slow, failure-prone pipeline that can't live in a request.",
    },
    {
      title: "A live loop with no room for a broken reply",
      body: "Each turn returns a reply, a private monologue, a state change and a goal judgment in one model response. A malformed or out-of-range answer can't be allowed to reach the screen or move the buyer's state.",
    },
    {
      title: "Feedback you can compare",
      body: "The value is in what changed between attempts. Scores and debriefs have to be structured and stored so a retry is compared with the first run axis by axis, and so a team lead sees progress without seeing anyone's transcript.",
    },
  ],
  notNote:
    "This page covers the backend engineering and the visible product surface. It makes no learning-outcome claim: nothing here measures whether practising with DryRun improves real sales results.",
};

// -- the product tour -----------------------------------------------------

export interface TourImage {
  src: string;
  alt: string;
  caption: string;
}

export const tour = {
  eyebrow: "THE PRODUCT",
  heading: "The whole practice loop, on a phone",
  intro:
    "The Expo client covers the loop from setting up a session to measuring the retry, plus the surrounding product: auth, progress, playbooks, billing, team management and notifications.",
  hero: {
    src: shotHero,
    alt: "Three screens from the DryRun mobile app side by side: a live session with interest, trust and confusion meters above the conversation, a debrief with coaching cards and a six-axis skill score, and a before-and-after comparison of two attempts",
    caption:
      "The live session, the debrief and the before-and-after comparison: the core loop, as it appears in the app.",
  } as TourImage,
  callouts: [
    {
      label: "LIVE METERS",
      detail:
        "Interest, trust and confusion move on every turn, with a momentum chip beside them.",
    },
    {
      label: "THE DEBRIEF",
      detail:
        "What worked, what to improve, one coachable moment, and a six-axis skill score.",
    },
    {
      label: "RETRY COMPARISON",
      detail:
        "A retry of the same scenario is scored against the first attempt, axis by axis.",
    },
  ],
  gallery: [
    {
      src: shotWizard,
      alt: "The new session wizard with scenario, buyer, pressure modifiers, difficulty and goal options",
      caption:
        "Setting up a session: scenario, buyer, up to two pressure modifiers, difficulty and a goal.",
    },
    {
      src: shotNewBuyer,
      alt: "The new buyer screen with four input tabs: Describe, Paste text, From a URL and Upload",
      caption:
        "Creating a buyer: describe one, paste text, point at a URL, or upload a document.",
    },
    {
      src: shotReplay,
      alt: "The replay screen with a turn-by-turn chart of interest, trust and confusion above the conversation, with the buyer's private thoughts labelled",
      caption:
        "The replay: how the buyer felt turn by turn, with the thoughts they did not say aloud.",
    },
    {
      src: shotProgress,
      alt: "The progress screen with a skill trend line, a suggested practice plan, goal success rates and badges",
      caption:
        "Progress: skill trend, the suggested next drills, goal success rate and badges.",
    },
    {
      src: shotPlaybook,
      alt: "A playbook with a key insight, an opening message, discovery questions and objection responses, each with a copy button",
      caption:
        "A playbook: key insight, opening message, discovery questions and objection responses.",
    },
  ] as TourImage[],
  provenance:
    "Captured from the mobile client in light theme. The repository's docs/screenshots folder has every screen, including dark mode and tablet. Screens are images only: there is no live demo to open.",
};

// -- architecture ---------------------------------------------------------

export const architecture = {
  eyebrow: "ARCHITECTURE",
  heading: "One repository, two processes, and a gateway for every AI call",
  body: [
    "The repository holds an Express and TypeScript API, a separate worker process and an Expo client. Postgres on Supabase is the system of record. Redis holds the BullMQ queues and the small amount of state that has to be atomic across instances: the daily AI budget and request idempotency claims.",
    "Every model call (live turns, debriefs, scoring, persona synthesis and image OCR) goes through one client to a self-hosted LLM gateway, which owns provider selection, key rotation and failover. The app used to hold a key per provider and its own fallback chain; that code was removed once nothing called it.",
    "The client talks to the API over HTTPS. The one exception is a private Supabase Realtime channel that pushes persona-building status back, authorized by a database policy rather than by what the API chooses to publish.",
  ],
  diagram: diagramArchitecture,
  alt: "DryRun system architecture. An Expo React Native client calls an Express API process over HTTPS. The API enforces workspace scoping, claims idempotency keys in Redis, validates live-turn responses and uses atomic Postgres functions for message ordering and billing reconciliation. A worker process runs five BullMQ queues, twenty-one handlers and seven cron schedules. Both processes use PostgreSQL and Redis and send AI calls to a self-hosted LLM gateway that fans out to upstream providers. Flutterwave posts webhooks to the API and a private Realtime channel pushes persona status to the client.",
  caption:
    "Two Node.js processes share Postgres and Redis. The dashed boxes are things DryRun does not run itself: the gateway and its providers (a separate project) and the payment provider.",
};

// Verified against docs/BACKGROUND_JOBS.md and src/jobs/queues.ts + index.ts.
export const jobs = {
  eyebrow: "BACKGROUND JOBS",
  heading: "Five queues, sized for what each one does",
  intro:
    "Work that doesn't belong in a request runs in the worker process. Each queue has its own concurrency and retry policy, with exponential backoff, and failed jobs from all five surface in one cursor-paginated dead-letter feed.",
  queues: [
    {
      name: "ai-derivative",
      concurrency: 8,
      attempts: 3,
      backoff: "5 s",
      work: "Debriefs, skill scoring, skill trend, curriculum, consistency check, conversation summaries",
    },
    {
      name: "persona-ingestion",
      concurrency: 6,
      attempts: 3,
      backoff: "5 s",
      work: "Upload antivirus scan, source extraction, persona synthesis",
    },
    {
      name: "billing",
      concurrency: 3,
      attempts: 5,
      backoff: "10 s",
      work: "Webhook processing and renewal charges. Low concurrency and a longer retry budget, on its own queue so AI load can't starve it",
    },
    {
      name: "notifications",
      concurrency: 15,
      attempts: 3,
      backoff: "3 s",
      work: "Weekly summaries and payment-failed email. Cheap and high volume",
    },
    {
      name: "maintenance",
      concurrency: 2,
      attempts: 3,
      backoff: "5 s",
      work: "Purges, archival, sampling, data export, and both scheduled dispatchers",
    },
  ],
  note: "Concurrency, attempts and backoff are the values in queues.ts and jobs/index.ts; the work column follows the queue table in the project's jobs doc. That doc also records, per handler, what a re-run does and where it does not tolerate one, so the retry behaviour is documented instead of assumed.",
  sources: [
    { label: "queues.ts", href: links.queues },
    { label: "jobs/index.ts", href: links.jobsIndex },
    { label: "scheduler.ts", href: links.scheduler },
    { label: "BACKGROUND_JOBS.md", href: links.backgroundJobs },
  ],
};

// -- engineering decisions ------------------------------------------------

export interface SourceLink {
  label: string;
  href: string;
}

export interface Story {
  tag: string;
  title: string;
  invariant: string;
  naive: string;
  mechanism: string;
  evidence: string;
  sources: SourceLink[];
}

export const stories = {
  eyebrow: "ENGINEERING DECISIONS",
  heading: "Three decisions that carry the product",
  intro:
    "Each one is framed as an invariant the system has to hold, what the obvious version would have done instead, how it is built, and what checks it.",
  items: [
    {
      tag: "AI OUTPUT",
      title: "Treat the model's answer as untrusted input",
      invariant:
        "A malformed or out-of-range model response never reaches the user as a broken reply, and never moves the buyer's state by more than the schema allows.",
      naive:
        "Parse the JSON and apply it. A fenced code block, a missing field, an empty reasoning string or an interest change of +60 would crash the turn or quietly corrupt the session's state.",
      mechanism:
        "Every response goes through a Zod schema: fenced JSON is stripped, state deltas are bounded to plus or minus 15, scores to 0 to 100, the reply to 2,000 characters, and reasoning is mandatory. On failure the service retries once with a stricter reminder; if the retry fails too, a neutral response with a zero delta is returned instead of an error. Every attempt is logged with whether it was accepted, retried or replaced by the fallback.",
      evidence:
        "outputValidator.test.ts (32 tests) covers the accept and reject cases of every schema. aiService.retry.test.ts (10 tests) drives the first-attempt, retry and neutral-fallback paths, including non-JSON content and what gets logged. Persona synthesis deliberately has no fallback, and a test asserts the error propagates.",
      sources: [
        { label: "outputValidator.ts", href: links.outputValidator },
        { label: "ai.service.ts", href: links.aiService },
        { label: "aiService.retry.test.ts", href: links.retryTest },
      ],
    },
    {
      tag: "DATA INTEGRITY",
      title: "Put the invariant in the database, not in a read-then-write",
      invariant:
        "Two requests can't claim the same message slot, and a payment can never activate a subscription without also being recorded against the right workspace.",
      naive:
        "Derive the next sequence_index by counting a session's messages, and record a successful payment as three separate REST calls. Two concurrent requests read the same count and collide on the unique constraint; a crash between the payment writes leaves a subscription active with no payment record.",
      mechanism:
        "A single UPDATE ... RETURNING inside a SQL function allocates each session's next sequence_index in one indivisible statement. Successful-payment handling is one Postgres function that updates the subscription, inserts the payment and writes the audit entry together. It matches on the exact provider transaction reference, not on the most recent pending subscription, which could resolve to another workspace's row.",
      evidence:
        "reconcileSuccessfulPayment.test.ts runs the function against a real Postgres, created and migrated from empty on each run. Writing that test is what surfaced a missing migration: code referenced pending_tx_ref, but no migration had created it, so every payment path would have failed. Migration 0012 records the finding.",
      sources: [
        { label: "0009 sequence allocation", href: links.seqMigration },
        { label: "0013 reconciliation", href: links.reconcileMigration },
        { label: "0012 the missing column", href: links.pendingRefMigration },
        { label: "reconcileSuccessfulPayment.test.ts", href: links.reconcileTest },
      ],
    },
    {
      tag: "AI PLATFORM",
      title: "Let the gateway fail over; keep only the decisions it can't make",
      invariant:
        "An AI outage or a spent budget degrades one feature instead of the app, and a rejected credential is noticed once instead of being retried on every request.",
      naive:
        "Hold a key per provider in the app, walk a fallback chain in application code, retry every failure the same way, and count the daily budget with a read followed by a write.",
      mechanism:
        "callWithFallback sends one request carrying the ordered model chain for the call type (live turn, derivative or vision) and lets the gateway pick providers and rotate keys. What stays in the app: a per-workspace daily budget enforced by one atomic Redis Lua script, a single retry only on connection-level failures, and a Redis cooldown set only when the gateway rejects this app's own key (401 or 403). Gateway admission errors are classified separately and never cool the key; timeouts are never retried.",
      evidence:
        "fallbackChain.test.ts (19 tests) covers chain selection, the budget check before the call, failing fast when the gateway is unconfigured or cooling down, the cooldown on a 401, and one retry then give up. gatewayProvider.test.ts (17 tests) covers the request shape and the classification of each failure kind.",
      sources: [
        { label: "fallbackChain.ts", href: links.fallbackChain },
        { label: "gateway.provider.ts", href: links.gatewayProvider },
        { label: "redis.ts (budget script)", href: links.redis },
        { label: "fallbackChain.test.ts", href: links.fallbackChainTest },
      ],
    },
  ] as Story[],
  smallerHeading: "Smaller decisions, same habits",
  smaller: [
    {
      title: "Idempotency as a claim, not a check",
      body: "A retry after a dropped response must not double-submit a message. The primitive is a Redis SET with NX and an expiry, so the claim and the check are one step instead of a check-then-write with its own race. It has no automated test yet.",
      link: { label: "lib/idempotency.ts", href: links.idempotency },
    },
    {
      title: "A dead-letter feed that neither skips nor repeats",
      body: "Failed jobs from five queues merge into one feed using a per-queue timestamp watermark instead of a rank offset, because new failures arriving mid-walk shift every rank. The source notes the rank-offset version was shown to duplicate and skip jobs in simulation.",
      link: { label: "deadLetterPagination.ts", href: links.deadLetter },
    },
    {
      title: "A team view that can't leak transcripts",
      body: "Aggregate team progress comes from a separate query that only reads the skill-trend table (joined to users to skip deleted accounts), never session messages or debriefs. The privacy rule is structural: there is no code path in that function that could return a member's transcript.",
      link: { label: "workspace.service.ts", href: links.workspaceService },
    },
    {
      title: "Realtime authorized in the database",
      body: "Persona-status pushes use a private Realtime channel with a row-level security policy on realtime.messages, so who may subscribe doesn't depend on what the API chooses to publish.",
      link: { label: "0011 migration", href: links.realtimeMigration },
    },
  ],
};

// -- correctness ----------------------------------------------------------

export const tests = {
  eyebrow: "CORRECTNESS",
  heading: "How the claims are checked",
  intro:
    "The backend tests are deliberately aimed at the places a silent regression would cost the most: the AI pipeline and the payment path. Backend CI runs typecheck, lint, build and the suite with a Postgres 16 service container, so the billing tests run against a real database there. Counts below are from a test run.",
  rows: [
    {
      name: "outputValidator.test.ts",
      shows:
        "32 tests. Accept and reject cases for the live-turn, persona, debrief, scoring, playbook and comparison schemas: empty reasoning, out-of-range scores, bad enum values, over-length replies, fenced JSON, malformed JSON.",
      href: links.outputValidatorTest,
    },
    {
      name: "aiService.retry.test.ts",
      shows:
        "10 tests, provider and database mocked. First-attempt success, one retry then success, neutral fallback when both attempts fail or the content isn't JSON, what is logged for a real session, and the logging skipped for a demo session.",
      href: links.retryTest,
    },
    {
      name: "fallbackChain.test.ts",
      shows:
        "19 tests. Model-chain selection per call type, the budget check before the call, fail-fast when the gateway is unconfigured or cooling down, cooldown on a 401, one retry on a connection failure and no more.",
      href: links.fallbackChainTest,
    },
    {
      name: "gatewayProvider.test.ts",
      shows:
        "17 tests. The request shape (first model as model, the rest as fallback_models), image parts passed through, upstream provider reporting, and the classification of each failure: a client error, a gateway-formed 5xx, a bare 5xx from infrastructure in front of the gateway, a connection failure and a timeout.",
      href: links.gatewayProviderTest,
    },
    {
      name: "reconcileSuccessfulPayment.test.ts",
      shows:
        "4 tests against a real Postgres built from empty: the full atomic happy path, the renewal path that leaves pending_tx_ref alone, skipping the audit insert, and coalesce semantics for the billing period.",
      href: links.reconcileTest,
    },
    {
      name: "Frontend Jest suite",
      shows:
        "25 test files against MSW mocks: the HTTP client's 401 refresh and replay and its 402 upgrade-gate handling, query-error mapping, stores, hooks and utilities. Frontend CI runs typecheck, lint and Jest.",
      href: links.frontendTesting,
    },
    {
      name: "Maestro smoke flows",
      shows:
        "Four device flows (login, a practice session through to the debrief, the signed-out demo funnel, settings) against a seeded backend. Run manually, not in CI.",
      href: links.maestro,
    },
  ],
  caveat:
    "The AI suites mock the provider call, so they prove the control flow and validation, not model quality. There are no route-level or integration tests, and none of the 21 handlers, the webhook route, the idempotency primitive or the cache layer has automated coverage yet.",
};

// -- honest limits --------------------------------------------------------

export const limits = {
  eyebrow: "HONEST LIMITS",
  heading: "What this does not do, and where it is thin",
  intro:
    "Most of this list is the repository's own \"Current gaps\" section, restated here so the case study doesn't read better than the code.",
  items: [
    {
      title: "Backend coverage is narrow on purpose",
      body: "Two suites guard the costliest places for a silent regression. Everything else, including every job handler and the webhook route, relies on typecheck, lint and review.",
    },
    {
      title: "Webhook events are not re-driven",
      body: "The Flutterwave webhook route stores the event, answers 200, and only then enqueues processing. If that enqueue fails, the row stays unprocessed and nothing sweeps for it. A sweep is on the list of next work, and the jobs doc describes the gap.",
    },
    {
      title: "Not deployed, and no Dockerfile",
      body: "There is no hosted instance and no live demo. The API and worker run directly under Node, and a Dockerfile per entry point is listed as future work. The screenshots are the only way to see the app here.",
    },
    {
      title: "Row-level security is not the enforcement boundary",
      body: "RLS is enabled everywhere, but the API uses the service-role client, which bypasses it. Workspace scoping in application code is the real authorization check today, with RLS as a deliberate last line of defense.",
    },
    {
      title: "No license declared",
      body: "package.json says UNLICENSED, so all rights are reserved by default. Unlike the MIT-licensed LLM Gateway, the source is visible but carries no open-source license.",
    },
    {
      title: "No outcome or performance claims",
      body: "None of the figures on this page measures whether practising with DryRun improves real sales results, how fast a turn is, or how the system behaves under real traffic.",
    },
  ],
};

// -- closing --------------------------------------------------------------

export const closing = {
  eyebrow: "SOURCE",
  heading: "Read the code, not just the case study",
  body: "The API, the worker and the mobile client live in one repository. The architecture doc and the jobs doc are the best places to start.",
  readingList: [
    { label: "BACKGROUND_JOBS.md", href: links.backgroundJobs },
    { label: "outputValidator.ts", href: links.outputValidator },
    { label: "0013 payment reconciliation", href: links.reconcileMigration },
    { label: "fallbackChain.ts", href: links.fallbackChain },
  ],
};
