# Portfolio — Ogunsola Toluwase Paul (DevPaul)

Source for my portfolio site. Six engineering case studies, each written around the hard part rather than the feature list.

| # | Project | What is hard about it | Repo |
|---|---------|-----------------------|------|
| 1 | **Agent Broker** | Keeping a shared budget, delegation limit and circuit breaker correct across independent processes, in two languages, using atomic Redis Lua scripts. Published on npm. | [agent-broker](https://github.com/Devpaul-01/agent-broker) |
| 2 | **Kith** | A multi-tenant family ledger with append-only entries, idempotent writes and atomic disputes. | [Kith](https://github.com/Devpaul-01/Kith) |
| 3 | **StudyHub** | Multi-worker refactor and classified AI failover. | see site |
| 4 | **FounderSales** | Cost-gated AI pipeline, with every AI call routed through my own self-hosted gateway. | see site |
| 5 | **LLM Gateway** | An open-source Go reverse proxy: atomic rate, concurrency and token-budget gates in Redis, a cache that refuses to store degraded answers, and stream-safe failover across twelve providers. [Live demo](https://llm-gateway-studyhubplatform.vercel.app/demo) | [llm-gateway](https://github.com/Devpaul-01/llm-gateway) |
| 6 | **DryRun** | An AI sales-practice simulator where model output is schema-validated with one retry and a neutral fallback, ordering and payment integrity are atomic Postgres functions, and every AI call goes through my own gateway. Not hosted, so no live demo. | [Dryrun](https://github.com/Devpaul-01/Dryrun) |

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check is separate: npx tsc --noEmit -p tsconfig.app.json
```

## How it is organised

- `src/content/*Content.ts` holds all copy, numbers and links. Section components are presentational.
- `src/sections/<project>/` has one component per case-study section; `src/projects/` composes them.
- `src/content/sectionIds.ts` drives the scroll-tracking nav.
- Every figure shown for Agent Broker, LLM Gateway and DryRun is checked against the repo (tests, docs, CI, source constants) and links to its source. Where something is a local benchmark or demo data rather than a production number, the page says so.
- The LLM Gateway diagrams in `src/assets/llm-gateway-*.svg` are hand-authored SVG, and its console screenshots (`llmgw-*.webp`) are demo data, not production traffic.
- DryRun's architecture diagram (`dryrun-architecture.svg`) is hand-authored SVG. Its screenshots (`dryrun-*.png`) are downscaled captures of the mobile app from the DryRun repo's `docs/screenshots`; `dryrun-hero.png` is a composite of three of them.

Built with React, TypeScript, Vite and Tailwind. Deployed on Vercel.

## Development

```bash
npm install
npm run dev      # local dev server
npm run lint     # oxlint
npm run build    # type-check + production build
```

CI (`.github/workflows/ci.yml`) runs the type-check, lint and build on every push and pull request.

### Where things live

- `src/content/` — all copy and data (identity, About, Experience, Writing, case studies).
- `src/sections/` — homepage sections (Hero, About, Experience, Skills, Projects, Writing, Contact).
- `src/projects/` — one component per case study, lazy-loaded per route.
- `public/resume.pdf` — the resume served by the Resume button.
- `public/og.png`, `robots.txt`, `sitemap.xml` — link previews and SEO. The site URL in `index.html`, `robots.txt` and `sitemap.xml` should be updated if a custom domain is added.
- `src/assets/` — diagrams, stored as WebP at a maximum of 2400px.
