// All copy, stats, links and image references for the play-agent showcase
// live here. Section components stay presentational — same convention as
// dryrunContent.ts / llmGatewayContent.ts.
//
// Every factual claim below was checked against the repository at
// github.com/Devpaul-01/play-agent (source, tests, docs/architecture.md and
// the GitHub Actions workflows). Counts (allowlisted methods, phases, retry
// caps, ADRs, scenarios) were read from the code, not copied from prose.
// Where the repository's own design doc and its code disagree, this page
// follows the code and says so in the Honest Limits section.
//
// Nothing here is an accuracy figure, a repair-success rate or a benchmark
// result: the repository ships an evaluation harness, but no results from it
// are quoted on this page.

import diagramPipeline from "../assets/play-agent-pipeline.svg";

const REPO = "https://github.com/Devpaul-01/play-agent";
const blob = (path: string) => `${REPO}/blob/main/${path}`;
const commit = (sha: string) => `${REPO}/commit/${sha}`;

// -- links --------------------------------------------------------------

export const links = {
  github: REPO,
  // The E2E workflow is the one that runs the real sandbox end to end.
  ciBadges: [
    {
      label: "CI",
      badge: `${REPO}/actions/workflows/ci.yml/badge.svg`,
      workflow: `${REPO}/actions/workflows/ci.yml`,
    },
    {
      label: "E2E",
      badge: `${REPO}/actions/workflows/e2e.yml/badge.svg`,
      workflow: `${REPO}/actions/workflows/e2e.yml`,
    },
  ],
  architectureDoc: blob("docs/architecture.md"),
  readme: blob("README.md"),
  // trust boundary
  patchValidation: blob("src/play_agent/tools/patch_validation.py"),
  patchValidationTest: blob("tests/test_patch_validation.py"),
  adversarial: blob("src/play_agent/eval/adversarial.py"),
  adversarialTest: blob("tests/test_adversarial.py"),
  // state machine and verification
  states: blob("src/play_agent/orchestrator/states.py"),
  transitions: blob("src/play_agent/orchestrator/transitions.py"),
  transitionsTest: blob("tests/test_transitions.py"),
  driverTest: blob("tests/test_driver.py"),
  workspaceTest: blob("tests/test_workspace.py"),
  contracts: blob("src/play_agent/tools/contracts.py"),
  container: blob("src/play_agent/sandbox/container.py"),
  e2eTest: blob("tests/e2e/test_sandbox_e2e.py"),
  e2eWorkflow: blob(".github/workflows/e2e.yml"),
  // the green-CI story, in the order the defects surfaced
  pipefailCommit: commit("3e0c7f9"),
  hostUserCommit: commit("e0754d3"),
  allErrorsCommit: commit("fa754f8"),
  locatorIdsCommit: commit("f9823d4"),
  echoedIdCommit: commit("d6e281d"),
};

// -- hero -----------------------------------------------------------------

export const hero = {
  eyebrow: "CASE STUDY 07 · PLAY AGENT",
  headline:
    "A test-repair agent that can only change a locator, and has to prove the fix before you see it.",
  subhead:
    "play-agent takes a failing Playwright test, decides whether the cause is a stale locator, and proposes a replacement. The model never writes code. It names one call to replace and one allowlisted expression, a parser checks both, and the repair only counts once the test passes again, three times, inside a locked-down container. The output is a diff and a report for a human to review, never a commit.",
  statusNote:
    "Built solo as a portfolio project, not a production service. The orchestrator, tools, sandbox, CLI and evaluation harness are implemented, with a unit suite and two CI workflows. One of them runs the real Docker sandbox against a fixture app with a scripted diagnoser, then a full CLI run against the real Groq model. That last step depends on a live model, so a green run is one sample, not a guarantee.",
  statusFootnote:
    "No repair-success rate is quoted on this page. Gaps are named in the Honest Limits section.",
  apiHeading: "The only thing the model may produce (abridged)",
  apiSnippet: `// diagnosis: ranked candidates, at most 3
{ "locator_call_id": "L11C11", "reasoning": "..." }

// proposal: one expression, validated before it touches a file
page.getByLabel("Username")`,
  apiFootnote:
    "locator_call_id is positional (line and column of a locator call found by parsing the test). The expression must parse as a chain of allowlisted methods with literal arguments.",
};

export const stats = [
  { value: "12", label: "allowlisted locator methods; anything else is rejected" },
  { value: "9", label: "state-machine phases, three of them terminal" },
  { value: "3 + 1", label: "candidates per diagnosis, then one re-diagnosis pass" },
  { value: "3×", label: "verification reruns in the sandbox; mixed results count as a fail" },
  { value: "6", label: "named adversarial scenarios, each checked against the layer that must stop it" },
  { value: "12", label: "architecture decision records in the design doc" },
];

// -- the problem ----------------------------------------------------------

export const problem = {
  eyebrow: "THE PROBLEM",
  heading: "Letting a model edit tests is easy. Trusting the edit is the work.",
  intro:
    "End-to-end tests break for boring reasons: a button gets a new test id, a label changes, a wrapper div moves. Fixing them by hand is tedious, which makes an automated repair tempting. It is also dangerous, because the cheapest way to turn a red test green is to weaken what it checks.",
  items: [
    {
      title: "A repair that cannot touch assertions",
      body: "If the model returns a diff or free-form code, nothing stops it from deleting the assertion that failed. The patch has to be a shape that cannot express that edit, not a prompt that asks it not to.",
    },
    {
      title: "Code from a model, run on a machine",
      body: "Verifying a repair means executing the patched test, which drives a real browser against a real app. That code is influenced by a model, so it has to run somewhere it can't reach the rest of the repository or the host.",
    },
    {
      title: "A fix is a claim until it is re-run",
      body: "Models are confident and tests are flaky. A repair is only worth reporting once the patched test passes repeatedly under the same conditions, and anything short of that has to end as a refusal, with the original file untouched.",
    },
  ],
  notNote:
    "v1 repairs stale locators only. Assertion rewrites, timing changes and data-setup fixes are out of scope on purpose, and the patch format is why they are out of reach rather than just discouraged.",
};

// -- architecture ---------------------------------------------------------

export const architecture = {
  eyebrow: "ARCHITECTURE",
  heading: "A hand-rolled state machine, with the model in two of its steps",
  body: [
    "A run moves through nine phases: collecting evidence, diagnosing, proposing a repair, validating the proposal, applying the patch and verifying it, ending in succeeded, failed or rejected. The state is an immutable snapshot and the transition function is pure, with no I/O, so a test can build a state and an event and compare the output by equality. The design doc records the choice of a plain state machine over an agent framework as ADR-3.",
    "The model is used for diagnosis and for proposing an expression. Everything around it is deterministic: the Playwright report is parsed into evidence, the proposal is parsed by tree-sitter and checked against the allowlist, the patch is applied to a scratch copy of the app, and the verification reruns happen inside a container created for that run and torn down afterwards.",
    "If a candidate is rejected or does not verify, the machine moves to the next one. When a diagnosis pass is exhausted it asks once more, telling the model that earlier candidates failed. After that the run ends as rejected and the original test file is left as it was.",
  ],
  diagram: diagramPipeline,
  alt: "play-agent repair pipeline. Five phases in a row: collect evidence, diagnose, propose, validate, and apply and verify. Diagnose and propose are model calls; the others are deterministic. A dashed arrow returns from validate to diagnose when a candidate is rejected or unverified. A verified fix ends as a diff and report for review, and exhausted candidates end rejected with the test file untouched.",
  caption:
    "Warm boxes are model calls, green boxes are deterministic code. The sandbox runs as the host user and its network is a plain bridge, so egress is not yet restricted to one host.",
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
  heading: "Three decisions that carry the project",
  intro:
    "Each one is framed as an invariant the system has to hold, what the obvious version would have done instead, how it is built, and what checks it.",
  items: [
    {
      tag: "TRUST BOUNDARY",
      title: "Make the model's output a value, not code",
      invariant:
        "The model can change exactly one locator expression, and can only name a call that really exists in the test file.",
      naive:
        "Ask for a diff or a rewritten test and apply it. The model could delete the failing assertion, add a wait, or run arbitrary code inside the test, and the test would go green for the wrong reason.",
      mechanism:
        "A patch is a pair: a locator_call_id and a new locator expression. Ids come from parsing the test with tree-sitter, one per call to a locator method, so assertion lines and every other statement have no id to point at. The expression must parse as a chain of the 12 allowlisted methods with literal arguments of the right shape: a string for getByTestId, a number for nth, an options object for filter. Template literals with interpolation, non-literal arguments and anything that is not a call are refused.",
      evidence:
        "test_patch_validation.py (15 tests) covers valid, chained and nth calls and rejects a disallowed method, a non-literal argument, interpolation, injected code, a non-call and a malformed expression. The adversarial suite names six attacks and asserts each is stopped by the layer meant to stop it, and for the right reason: a prompt-injection attempt must fail on the disallowed method, not by accident.",
      sources: [
        { label: "patch_validation.py", href: links.patchValidation },
        { label: "adversarial.py", href: links.adversarial },
        { label: "test_adversarial.py", href: links.adversarialTest },
      ],
    },
    {
      tag: "VERIFICATION",
      title: "A fix is a claim until it passes three times in isolation",
      invariant:
        "A repair is reported only after the patched test passes on every rerun in a fresh sandbox, and a rejected run never modifies the original file.",
      naive:
        "Trust the model's confidence, or run the patched test once on the host. One lucky pass on a flaky test reads as a fix, and a bad patch has already been written over the real file.",
      mechanism:
        "The patch is applied to a scratch copy of the app and the test is rerun three times inside the per-run container. All passes is a pass, all failures is a fail, and any mix is flaky, which the transition function treats the same as a failure and moves on to the next candidate. A diff is produced only from the candidate that actually passed. The container drops every capability, sets no-new-privileges, caps CPU and memory, mounts only the app and the output directory, and is torn down even if the body raises.",
      evidence:
        "test_transitions.py (18 tests) covers each transition, including flaky treated as fail, exhaustion triggering exactly one re-diagnosis, and terminal states refusing further events. test_driver.py (22) checks that the diff comes from the passing candidate, not an earlier failed one. test_workspace.py (14) checks that editing the copy never touches the original and that the produced diff applies with git apply.",
      sources: [
        { label: "transitions.py", href: links.transitions },
        { label: "test_transitions.py", href: links.transitionsTest },
        { label: "container.py", href: links.container },
      ],
    },
    {
      tag: "A GREEN CI THAT WASN'T",
      title: "Make a failing test turn the pipeline red, then fix what it finds",
      invariant:
        "If the end-to-end test fails, the workflow fails. A green badge has to mean the thing it names ran and passed.",
      naive:
        "Pipe the test output through tee so it lands in a log file. The step's exit code becomes tee's, so the workflow stays green while the test fails.",
      mechanism:
        "The workflow now runs every step with bash's pipefail, so a failing command in a pipe fails the step. The first honest run was red and exposed four real defects, one after another. The sandbox ran as root with all capabilities dropped, so it could not write to the runner-owned mount and every verification died with a permission error. Evidence kept only Playwright's first error, which for a timeout is the generic timeout line, so the stale locator never reached the diagnoser. Locator ids were shown to the model only for calls that resolved to a component, which excludes exactly the stale ones. And once ids were shown, the real model sometimes echoed the whole line back instead of the id.",
      evidence:
        "Each defect has its own commit and a regression test: the container is asserted to run as the host user with capabilities still dropped, the evidence parser is tested against multi-error and repeated-error reports, the diagnosis prompt is tested to list every call's id, and echoed ids are normalised at the diagnoser boundary while anything that is not an id is passed through for the validator to reject.",
      sources: [
        { label: "pipefail fix", href: links.pipefailCommit },
        { label: "run as host user", href: links.hostUserCommit },
        { label: "collect every error", href: links.allErrorsCommit },
        { label: "list locator ids", href: links.locatorIdsCommit },
        { label: "accept echoed ids", href: links.echoedIdCommit },
      ],
    },
  ] as Story[],
  smallerHeading: "Smaller decisions, each recorded in the design doc",
  smaller: [
    {
      title: "Component source as read-only evidence",
      body: "Diagnosis can see the component code a locator resolves to, so it can prefer a stable strategy such as an existing data-testid over whatever happens to match today (ADR-10).",
      link: { label: "architecture.md", href: links.architectureDoc },
    },
    {
      title: "SQLite, no workflow engine",
      body: "Runs are short and idempotent, so recovery from a crash is to run again. Each attempt is persisted as it happens, but there is no durable-execution machinery to operate (ADR-8).",
      link: { label: "architecture.md", href: links.architectureDoc },
    },
    {
      title: "A first-class adversarial suite",
      body: "Attack scenarios are data with an expected blocking layer (model, orchestrator, tool executor or sandbox), so a fix that blocks an attack at the wrong layer shows up as a failing test (ADR-11).",
      link: { label: "adversarial.py", href: links.adversarial },
    },
  ],
};

// -- tests ----------------------------------------------------------------

export const tests = {
  eyebrow: "CORRECTNESS",
  heading: "How the claims are checked",
  intro:
    "The unit suite runs without Docker or an API key: the state machine, the validator, the evidence parser and the diagnoser are all tested against fakes. Two things need more, and are kept separate. Sandbox integration tests need a Docker daemon, and the end-to-end test runs the production code path with a real container, replacing only the model with a scripted diagnoser so the result is deterministic.",
  rows: [
    {
      name: "test_patch_validation.py",
      shows:
        "15 tests. Positional ids are stable, valid and chained calls pass, and every disallowed shape is rejected: wrong method, non-literal argument, interpolation, injected code, non-call, malformed input, unknown id.",
      href: links.patchValidationTest,
    },
    {
      name: "test_adversarial.py",
      shows:
        "12 tests over six named scenarios. Each must be blocked, by the expected layer, and for the specific reason that scenario targets rather than any rejection at all. A genuinely valid patch is also checked, so the suite can't pass by blocking everything.",
      href: links.adversarialTest,
    },
    {
      name: "test_transitions.py",
      shows:
        "18 tests on the pure transition function: the happy path, candidate capping, flaky treated as fail, one re-diagnosis pass, and invalid events for a phase or a terminal state raising.",
      href: links.transitionsTest,
    },
    {
      name: "test_driver.py",
      shows:
        "22 tests on the loop with fakes. Success, retry, re-diagnosis and rejection, a tool or diagnoser error ending as failed rather than rejected, persistence before an interruption, and the diff coming from the passing candidate.",
      href: links.driverTest,
    },
    {
      name: "test_workspace.py",
      shows:
        "14 tests. The scratch copy is separate from the source, cleanup happens even when the body raises, paths outside the app are refused, and the diff really applies with git apply from the app root.",
      href: links.workspaceTest,
    },
    {
      name: "tests/e2e/test_sandbox_e2e.py",
      shows:
        "Three tests against a real sandbox and a fixture app: a renamed test id is repaired end to end, a wrong locator fails verification, and a disallowed expression never reaches the sandbox. Skipped unless PLAY_AGENT_E2E=1.",
      href: links.e2eTest,
    },
  ],
  caveat:
    "The unit suite proves the control flow and the trust boundary, not model quality. The end-to-end test uses a scripted diagnoser, so it shows the machinery works, not that a model will pick the right locator. The full run against the real model is the only place that is exercised, and it is nondeterministic: during development the same commit passed once and was rejected once before ids were normalised.",
};

// -- honest limits --------------------------------------------------------

export const limits = {
  eyebrow: "HONEST LIMITS",
  heading: "What this does not do, and where it is thin",
  intro:
    "Listed so the case study doesn't read better than the code.",
  items: [
    {
      title: "Sandbox egress is not restricted",
      body: "The design doc says egress is limited to the app under test. The code puts the container on a plain bridge network with a host-gateway alias, so it can reach more than that. Mounts, dropped capabilities and resource caps are enforced; a network allowlist is not.",
    },
    {
      title: "The model step is nondeterministic",
      body: "The real-model CLI run in CI is one sample from a live model. It has passed and been rejected on the same commit during development. There is no repair-success rate on this page because none is established.",
    },
    {
      title: "Locator repairs only",
      body: "Assertion changes, waits and test-data problems are deliberately out of reach. A failure the model judges not to be a stale locator produces no candidates, so the run ends rejected and the test is left alone.",
    },
    {
      title: "Design doc and code differ in places",
      body: "The design doc describes two candidates per diagnosis; the code caps it at three. This page follows the code. A doc pass is owed.",
    },
    {
      title: "One provider, one framework",
      body: "Groq is the only model backend and Playwright the only test framework. Multi-provider failover is out of scope here by decision (ADR-7), shown elsewhere in this portfolio.",
    },
    {
      title: "A tool, not a service",
      body: "It runs from a CLI or a CI step. There is no hosted instance, no multi-tenancy and no automatic commit or pull request: a person reviews every diff.",
    },
  ],
};

// -- closing --------------------------------------------------------------

export const closing = {
  eyebrow: "SOURCE",
  heading: "Read the code, not just the case study",
  body: "The design doc records twelve decisions with their rationale. The validator and the adversarial suite are the best places to see where the model is and isn't trusted.",
  readingList: [
    { label: "patch_validation.py", href: links.patchValidation },
    { label: "adversarial.py", href: links.adversarial },
    { label: "transitions.py", href: links.transitions },
    { label: "e2e.yml", href: links.e2eWorkflow },
  ],
};
