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
// The production-hardening work (idempotent handlers, sweepers, atomic RPCs,
// tenant scoping, real-Postgres and real-Redis suites) lives on the repo's
// audit/production-hardening branch, so source links point at that ref.
// When the branch is merged, change REF to "main" and every link follows.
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
const REF = "audit/production-hardening";
const blob = (path: string) => `${REPO}/blob/${REF}/${path}`;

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
  dispatch: blob("backend/src/jobs/dispatch.ts"),
  sweepers: blob("backend/test/billing/renewalAndSchedulers.test.ts"),
  jobsCoreTest: blob("backend/test/coaching/jobsCore.test.ts"),
  scopedDb: blob("backend/src/lib/scopedDb.ts"),
  tenantScopingTest: blob("backend/test/security/tenantScoping.test.ts"),
  crossTenantTest: blob("backend/test/security/crossTenant.test.ts"),
  idempotencyTest: blob("backend/test/idempotency.test.ts"),
  redisOutageTest: blob("backend/test/lib/redisOutage.test.ts"),
  rateLimitTest: blob("backend/test/lib/rateLimit.test.ts"),
  testReadme: blob("backend/test/README.md"),
  schemaCheck: blob("backend/scripts/schema.ts"),
  migrationsReadme: blob("backend/src/db/migrations/README.md"),
  curriculumMigration: blob("backend/src/db/migrations/0033_atomic_curriculum_replace.sql"),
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
    "The API, the background worker and the Expo / React Native client are implemented and finished, with a test suite and CI on both sides. The backend has been through a production-readiness pass: re-runnable job handlers, sweepers for lost work, atomic database functions, per-tenant scoping and real-Postgres and real-Redis tests. DryRun is not deployed as a hosted service, so there is no live demo and no production-traffic claim: every figure on this page is read from the repository.",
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
  { value: "30", label: "job handlers, each written to be safe to run twice and documented with how it behaves on re-run" },
  { value: "16", label: "cron schedules, including the sweepers that re-drive lost work, registered idempotently at worker startup" },
  { value: "33", label: "numbered SQL migrations, replayed from empty by the database suites; schema.sql is generated from them and checked for drift in CI" },
  { value: "428", label: "backend tests in 45 files: 56 against a real Postgres and 12 against a real Redis in CI" },
  { value: "2", label: "CI workflows: backend with Postgres 16 and Redis 7 services, and frontend" },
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
    "The repository holds an Express and TypeScript API, a separate worker process and an Expo client. Postgres on Supabase is the system of record. Redis holds the BullMQ queues and the small amount of state that has to be atomic across instances: the daily AI budget, request idempotency claims, rate limits and a few locks. It is used over two connections: one for BullMQ that waits out an outage, as a worker should, and a fail-fast one for the request path, so a slow Redis degrades or returns a clear 503 instead of hanging requests.",
    "Every model call (live turns, debriefs, scoring, persona synthesis and image OCR) goes through one client to a self-hosted LLM gateway, which owns provider selection, key rotation and failover. The app used to hold a key per provider and its own fallback chain; that code was removed once nothing called it.",
    "The client talks to the API over HTTPS. The one exception is a private Supabase Realtime channel that pushes persona-building status back, authorized by a database policy rather than by what the API chooses to publish.",
  ],
  diagram: diagramArchitecture,
  alt: "DryRun system architecture. An Expo React Native client calls an Express API process over HTTPS. The API enforces workspace scoping, claims idempotency keys in Redis, validates live-turn responses and uses atomic Postgres functions for message ordering and billing reconciliation. A worker process runs five BullMQ queues, thirty handlers and sixteen cron schedules. Both processes use PostgreSQL and Redis and send AI calls to a self-hosted LLM gateway that fans out to upstream providers. Flutterwave posts webhooks to the API and a private Realtime channel pushes persona status to the client.",
  caption:
    "Two Node.js processes share Postgres and Redis. The dashed boxes are things DryRun does not run itself: the gateway and its providers (a separate project) and the payment provider.",
};

// Verified against docs/BACKGROUND_JOBS.md and src/jobs/queues.ts + index.ts.
export const jobs = {
  eyebrow: "BACKGROUND JOBS",
  heading: "Five queues, sized for what each one does",
  intro:
    "Work that doesn't belong in a request runs in the worker process. Each queue has its own concurrency and retry policy, with exponential backoff, and failed jobs from all five surface in one cursor-paginated dead-letter feed. Handlers are dispatched through one function that fails an unknown job name permanently instead of completing it silently, and a set of scheduled sweepers re-drives work that was persisted but never finished.",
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
      work: "Webhook processing, renewal charges and the webhook and dunning sweepers. Low concurrency and a longer retry budget, on its own queue so AI load can't starve it",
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
      work: "Purges and retention, archival, sampling, data export, push-receipt checks, the stuck-persona and missing-debrief sweepers, and both scheduled dispatchers",
    },
  ],
  note: "Concurrency, attempts and backoff are the values in queues.ts and jobs/index.ts; the work column follows the queue table in the project's jobs doc. That doc also records, per handler, what a re-run does, how duplicates are prevented and how each kind of failure recovers, so the retry behaviour is documented instead of assumed.",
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
  heading: "Four decisions that carry the product",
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
        "outputValidator.test.ts (32 tests) covers the accept and reject cases of every schema. aiService.retry.test.ts (14 tests) drives the first-attempt, retry and neutral-fallback paths, including non-JSON content and what gets logged. Persona synthesis deliberately has no fallback, and a test asserts the error propagates.",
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
        "A single UPDATE ... RETURNING inside a SQL function allocates each session's next sequence_index in one indivisible statement. Successful-payment handling is one Postgres function that updates the subscription, inserts the payment and writes the audit entry together. It matches on the exact provider transaction reference, not on the most recent pending subscription, which could resolve to another workspace's row. The same rule was then applied to the rest of the multi-write paths: creating a turn, refunds, account purge, workspace flows, the active curriculum plan (an advisory lock plus a partial unique index) and the session quota are each one database function instead of several REST calls.",
      evidence:
        "reconcileSuccessfulPayment.test.ts runs the function against a real Postgres, created and migrated from empty on each run. Writing that test is what surfaced a missing migration: code referenced pending_tx_ref, but no migration had created it, so every payment path would have failed. Migration 0012 records the finding. Twelve suites now do the same for the other functions (56 tests), including concurrent callers racing one function.",
      sources: [
        { label: "0009 sequence allocation", href: links.seqMigration },
        { label: "0013 reconciliation", href: links.reconcileMigration },
        { label: "0012 the missing column", href: links.pendingRefMigration },
        { label: "0033 curriculum plan", href: links.curriculumMigration },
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
        "fallbackChain.test.ts (24 tests) covers chain selection, the budget check before the call, failing fast when the gateway is unconfigured or cooling down, the cooldown on a 401, and one retry then give up. gatewayProvider.test.ts (17 tests) covers the request shape and the classification of each failure kind.",
      sources: [
        { label: "fallbackChain.ts", href: links.fallbackChain },
        { label: "gateway.provider.ts", href: links.gatewayProvider },
        { label: "redis.ts (budget script)", href: links.redis },
        { label: "fallbackChain.test.ts", href: links.fallbackChainTest },
      ],
    },
    {
      tag: "BACKGROUND WORK",
      title: "Assume every job runs twice, and sweep for the ones that never ran",
      invariant:
        "A retry, a stalled-job reclaim or a re-drive never double-charges, double-notifies or double-generates, and work that was persisted but never finished is found and finished.",
      naive:
        "Enqueue after a write and hope the process survives, derive job IDs from the clock, ignore the result of a write inside a handler, and treat an unknown job name as a success.",
      mechanism:
        "Handlers check stored state first and skip work already done, and their writes are checked, so a failure throws and BullMQ retries instead of the job reporting success. Job IDs are deterministic idempotency keys, so a duplicate enqueue is a no-op at the queue. Payment is verified by a provider reference before a renewal is charged again, and notifications carry a dedupe key with delivery state. Scheduled sweepers re-drive what the request path could not guarantee: unprocessed webhooks, personas stuck generating, sessions that ended without a debrief, and dunning attempts that crashed between being recorded and enqueued. An unknown job name now fails permanently instead of completing silently.",
      evidence:
        "jobsCore.test.ts covers the debrief, scoring, trend and curriculum handlers (including re-running them), and renewalAndSchedulers.test.ts covers the renewal and dunning chain and the billing sweepers. The jobs doc lists, per handler, what a re-run does and how each kind of failure recovers.",
      sources: [
        { label: "dispatch.ts", href: links.dispatch },
        { label: "BACKGROUND_JOBS.md", href: links.backgroundJobs },
        { label: "jobsCore.test.ts", href: links.jobsCoreTest },
        { label: "renewalAndSchedulers.test.ts", href: links.sweepers },
      ],
    },
  ] as Story[],
  smallerHeading: "Smaller decisions, same habits",
  smaller: [
    {
      title: "Idempotency as a claim, not a check",
      body: "A retry after a dropped response must not double-submit a message. The primitive is a Redis SET with NX and an expiry, so the claim and the check are one step instead of a check-then-write with its own race. It is covered by idempotency.test.ts, and the lock and rate-limiter code that shares its Redis patterns is tested against a real Redis.",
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
      title: "Tenant isolation is checked, not assumed",
      body: "The API uses the service-role key, which bypasses row-level security, so every request-path query on a tenant-owned table goes through a scoped helper or carries a workspace or user filter. A static test scans the request-path source and fails if a new query does not, and each exception has to be listed with a reason. Cross-tenant tests then use the same user in a different workspace, and were verified to fail when the filter is removed, so they cannot pass by accident.",
      link: { label: "tenantScoping.test.ts", href: links.tenantScopingTest },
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
    "The suite is aimed at the places a silent regression would cost the most: the AI pipeline, the payment path, the multi-write database functions, the job handlers and tenant isolation. Backend CI runs typecheck, lint, build and all 428 tests with Postgres 16 and Redis 7 service containers, then fails if schema.sql no longer matches what the migrations produce. Counts below are from a test run.",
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
        "14 tests, provider and database mocked. First-attempt success, one retry then success, neutral fallback when both attempts fail or the content isn't JSON, what is logged for a real session, and the logging skipped for a demo session.",
      href: links.retryTest,
    },
    {
      name: "fallbackChain.test.ts",
      shows:
        "24 tests. Model-chain selection per call type, the budget check before the call, fail-fast when the gateway is unconfigured or cooling down, cooldown on a 401, one retry on a connection failure and no more.",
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
        "5 tests against a real Postgres built from empty: the full atomic happy path, the renewal path that leaves pending_tx_ref alone, skipping the audit insert, and coalesce semantics for the billing period. Alongside it, reconcileIdempotency and refundStateMachine cover replays and the refund state machine on the same real database.",
      href: links.reconcileTest,
    },
    {
      name: "Real-Postgres function suites",
      shows:
        "12 files, 56 tests, each against a database migrated from empty: session turns and quota, workspace flows, account purge, playbooks, retries, retention and trend, the demo funnel, the persona source pipeline, audited system config. They include concurrent callers racing one function and assert one winner.",
      href: links.testReadme,
    },
    {
      name: "Job handler suites",
      shows:
        "The debrief, scoring, trend and curriculum handlers, the renewal and dunning chain with its sweepers, notification dedupe and delivery state, retention purges, the export job and the upload and AV-scan pipeline, including re-running each handler.",
      href: links.jobsCoreTest,
    },
    {
      name: "Redis suites",
      shows:
        "12 tests against a real Redis for the sliding-window rate limiter and the lock and cache primitives, plus a suite that points the app at a port nothing listens on and asserts the request path fails fast with a 503 or degrades instead of hanging.",
      href: links.rateLimitTest,
    },
    {
      name: "Tenant isolation",
      shows:
        "A static scan that fails the build when a request-path query on a tenant table has no workspace or user filter, and 12 cross-tenant tests that read and mutate with the same user in a different workspace. Removing a filter was confirmed to make them fail.",
      href: links.tenantScopingTest,
    },
    {
      name: "Frontend Jest suite",
      shows:
        "27 test files, 99 tests against MSW mocks: the HTTP client's 401 refresh and replay and its 402 upgrade-gate handling, query-error mapping, stores, hooks and utilities. Frontend CI runs typecheck, lint and Jest.",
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
    "The AI suites mock the provider call, so they prove the control flow and validation, not model quality. There is no HTTP-level end-to-end suite across every route and no load test, and the device flows run by hand.",
};

// -- honest limits --------------------------------------------------------

export const limits = {
  eyebrow: "HONEST LIMITS",
  heading: "What this does not do, and where it is thin",
  intro:
    "Most of this list is the repository's own \"Current gaps\" section, restated here so the case study doesn't read better than the code.",
  items: [
    {
      title: "No end-to-end or load testing",
      body: "The backend is tested at the service, job and database level, including tenant isolation, but not through every HTTP route end to end. Nothing measures behaviour under load, and the device smoke flows are run by hand.",
    },
    {
      title: "Worker observability is thin",
      body: "Workers log failures but emit no metrics and don't report to Sentry, and nothing alerts when a scheduled job doesn't run. There is no per-job timeout or forced shutdown timeout. The jobs doc lists these under its own known limitations.",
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
