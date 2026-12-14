// Copy for the Archive of Small Alibis showcase. Claims were checked against
// github.com/Devpaul-01/game. Keep the culprit's name out of this file: the
// spoiler screenshots stay hidden until the reader asks for them.
import caseFile from "../assets/alibis-case-file.webp";
import leads from "../assets/alibis-leads.webp";
import evidence from "../assets/alibis-evidence.webp";
import accusation from "../assets/alibis-accusation.webp";
import timeline from "../assets/alibis-timeline.webp";
import notebook from "../assets/alibis-notebook.webp";
import rejected from "../assets/alibis-rejected.webp";
import proved from "../assets/alibis-proved.webp";
import ambiguity from "../assets/alibis-ambiguity.webp";

const REPO = "https://github.com/Devpaul-01/game";
const blob = (path: string) => `${REPO}/blob/main/${path}`;
const CASE = "backend/archive_of_small_alibis/mystery/cases/empty_case";

export const links = {
  github: REPO,
  ciBadges: [
    { label: "CI", badge: `${REPO}/actions/workflows/ci.yml/badge.svg`, workflow: `${REPO}/actions/workflows/ci.yml` },
  ],
};

export const hero = {
  eyebrow: "CASE STUDY 08 · ARCHIVE OF SMALL ALIBIS",
  headline: "A detective game where naming the culprit is not enough. You have to prove it.",
  subhead:
    "A painted miniature is missing from its mount. You inspect a small museum, question three staff members and file an accusation made of typed claims, each citing evidence. A Z3 solver checks that every claim follows from what you cited and that no other history fits.",
  image: caseFile,
  imageAlt: "The case file cover for The Empty Case, with the incident summary and a Start Investigation button",
};

export const stats = [
  { value: "9", label: "evidence sources, each a constraint the solver can include or drop" },
  { value: "83", label: "backend tests, with PostgreSQL available" },
  { value: "16", label: "Playwright browser tests in CI, over HTTPS" },
];

export const tour = {
  heading: "Inside the investigation",
  shots: [
    { src: leads, alt: "Leads list beside an interview transcript", caption: "Leads open as you inspect scenes. Witnesses can be shown evidence." },
    { src: evidence, alt: "The public door log evidence card", caption: "Every record says what it establishes and what it does not." },
    { src: accusation, alt: "The structured accusation builder", caption: "An accusation is a set of typed claims with citations." },
    { src: timeline, alt: "Timeline with recorded and reported times", caption: "Recorded times stay apart from what people reported." },
    { src: notebook, alt: "Notebook with a note linked to a source", caption: "Notes link back to the sources they came from." },
  ],
};

export const stories = {
  heading: "Three decisions that carry the game",
  items: [
    {
      title: "The verdict comes from a solver",
      body: "The evening is modelled in Z3 as bit vectors: who was where at each half-minute, who opened which door. A claim passes only if its citations are consistent and no history makes it false. The whole argument must then admit one suspect and exclude everyone else. A timeout is reported as inconclusive, never as a verdict.",
      source: { label: "solver.py", href: blob("backend/archive_of_small_alibis/mystery/solver.py") },
    },
    {
      title: "The model never decides a fact",
      body: "Groq is optional. In interviews it only picks the ID of a line I wrote. In free-text accusations it drafts claims that are dropped unless the player’s own words support them, and the player reviews the draft before submitting. The game plays fully without it.",
      source: { label: "AI_INTEGRATION.md", href: blob("docs/AI_INTEGRATION.md") },
    },
    {
      title: "The answer stays on the server",
      body: "Responses are built only from what the current attempt has unlocked. Verdicts name a gap in the logic without saying whether the accused is right. In hosted mode, solver runs go to a bounded pool of processes that recovers from a crashed worker.",
      source: { label: "proof.py", href: blob(`${CASE}/proof.py`) },
    },
  ],
};

export const spoilers = {
  heading: "After the case is solved",
  intro:
    "Set evidence aside and the game shows which other stories become possible. These three screens give away the solution.",
  shots: [
    { src: rejected, alt: "An accusation rejected because its claims leave a gap in identification", caption: "A true claim that does not single out one person is rejected." },
    { src: proved, alt: "The accepted proof listing each claim with its sources", caption: "The accepted proof, claim by claim." },
    { src: ambiguity, alt: "Ambiguity editor comparing the true history with an alternative", caption: "With one source removed, a verified alternative history appears." },
  ],
};

export const limits = {
  heading: "What it does not do yet",
  items: [
    "There is one case so far.",
    "Only AI calls are rate limited. Session creation is not, and expired sessions are never cleaned up.",
    "The app sets no security response headers such as Content-Security-Policy.",
    "Long interview questions can exceed the request size cap and fall back without reaching the model.",
    "Firefox, Safari and load behaviour are untested, and the frontend has no unit tests.",
  ],
};

export const stack = ["Python", "FastAPI", "Z3", "PostgreSQL", "React", "TypeScript", "Docker"];
