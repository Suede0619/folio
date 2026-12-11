# PRD — David Paul / Suede Portfolio Site ("folio")

**Owner:** David Paul ("Suede") · **Built by:** Claude (CEO / creative director / designer / production artist)
**Repo:** github.com/Suede0619/folio · **Deploy:** GitHub Pages (`https://suede0619.github.io/folio/`)
**Date:** July 2026

---

## 1. Purpose & audience

One sentence: a portfolio that makes a prospective client think *"this person can take my problem from first conversation to shipped product — and it will look extraordinary."*

- **Primary audience:** prospective clients (founders, small businesses, DAOs, nonprofits) and platforms vetting talent (Mercor recruiters).
- **Primary action:** email David (`stuart.paul@nrvana.com`) or visit a live property (nrvana.com, spirittree.dev).
- **Positioning:** *designer-developer hybrid, 25+ years deep, now operating at the front edge of applied AI* — the rare person who does brand, product UX, front-end code, **and** runs a production fleet of autonomous AI agents. Credibility comes from volume + range + recency: 60+ documented projects, 30+ live AI-shipped products.

## 2. What ships

A fast, static, single-page-app portfolio:

1. **Home** — hero (name, thesis, proof-stats), four discipline sections with featured work, about strip, contact.
2. **Discipline pages (4)** — AI & Agent Systems · Product & UX Design · Brand & Identity · Web Engineering. Each opens with a positioning statement, then featured case studies, then a grouped grid of every project in that discipline.
3. **Project pages (60+)** — one route per project: problem → solution copy, role/stack/links meta, image gallery.
4. **About / Contact** — career narrative distilled from the résumé, downloadable PDF résumé, contact links.

## 3. Information architecture

Content is data-driven from one typed file (`src/data/projects.ts`). Every project has: slug, title, discipline, group (sub-category), tier, one-line hook, **problem**, **solution**, role, stack, links, images.

### Disciplines & groups

- **AI & Agent Systems** (`/work/ai`) — the headline. Groups:
  - *The Fleet* (infrastructure & ops): SpiritTree, Agent Vitals, Spore, AgentOrchard, Agent Blueprint, Agentic Diagnostic, Agent Memory Sprint, Claude Remote, Agent Wallet
  - *Autonomous Pipelines*: CMPRSSN Signal, Telegram Knowledge Graph, Signal Intelligence Dashboard, Contact Enrichment Agent, Trading Research Agent
  - *AI Products & Research*: Displacement Index, Displacement Weather, CMPRSSN Diagnostic & Survey, Safety Net, SpiritTree Dashboards, NarrativeDB, Enough Gauge, Clean Slate, LexStack, Trad3wise
  - *Reference & Knowledge Platforms*: Rootwork, Sacred Compounds, MycoMaps, Natural, Psychedelic, Lost America, GeoLayers, Health Records, SafeSpace, Relational Layers, Rootbound
  - *AI Characters*: Regen Pioneers, Landon Ridge
- **Product & UX Design** (`/work/product`): The Rumi App ★, Hats Signer Gate ★, Collab.Land Token Gate, Threshr, Pocket Arbitrage Dashboard, Groundwork ★, FilmFunds, Design System Atlas ★
- **Brand & Identity** (`/work/brand`): RaidGuild ★, Logos & Brands, Delegate Match, Skungkwurks, 3D POAPs & Hype, POKT Network, MetaCamp, Crypto Mondays
- **Web Engineering** (`/work/web`): Tergar Retreats ★, LiteracyPro, Savoya, Vitreous Partners, Nrvana AI, Studio AI, cryptoLumenati, Nrvana Site, Nrvana Literature

★ = featured tier (large editorial cards + richest detail pages). Early-stage/minor items render as compact rows, honestly labeled — credibility requires not overselling scaffolds.

Cross-discipline items live in exactly one discipline (no duplicates), chosen by what the work *proves*.

## 4. Creative direction

Every project in the archive carries its own loud brand (RaidGuild's fantasy ochre, Rumi's midnight indigo, Tergar's lineage blue). The folio must therefore be a **quiet gallery frame** — confident, editorial, dark — that lets the work supply the color.

- **Name concept:** *Suede* — tactile, warm, understated luxury.
- **Palette:** deep navy ground (`#0A2540`), ivory text (`#f2ede4`), antique gold accent (`#c09664`) with a lighter gold highlight (`#dfba8e`), muted ash for secondary text. One accent, used sparingly.
- **Type:** Fraunces (display serif, high-contrast, warm) + Inter (UI/body). Fluid scale via `clamp()`.
- **Layout:** generous whitespace, 12-col fluid grid, oversized display headings, small-caps meta labels, hairline rules.
- **Motion (sparing, whimsical, `transform`/`transition`/`opacity` only):**
  - IntersectionObserver reveal — items rise 12px and fade in, staggered.
  - Card hover — slight lift + image scale (1.03), accent underline slides in.
  - Hero — one-time staggered line reveal.
  - Everything honors `prefers-reduced-motion`.
- **No** carousels, no autoplay, no scroll-jacking, no cursor gimmicks.

## 5. Tech & standards

- **Stack:** Vite 7 + React 19 + TypeScript + React Router 7 (library mode). Hand-written modern CSS (custom properties, grid, `clamp()`, container-friendly) — zero CSS framework, itself a craft statement.
- **Images:** all sources pre-processed to WebP (≤1600px long edge, q80) by `scripts/build-images.py`; `loading="lazy"` below the fold; explicit aspect ratios to prevent CLS.
- **A11y:** semantic landmarks, alt text on every image, visible focus rings, keyboard-navigable menu, WCAG-AA contrast.
- **SEO/meta:** title/description per route (lightweight helmet-free head manager), Open Graph tags, GitHub social card.
- **Perf budget:** < 150KB JS gzipped, no web-font layout shift (font-display: swap), Lighthouse ≥ 95 across the board.
- **Deploy:** GitHub Actions → GitHub Pages; `404.html` SPA fallback; Vite `base: '/folio/'`.

## 6. Copy standard

Each project: **Hook** (≤ 12 words) · **Problem** (1–2 sentences, the client's actual situation) · **Solution** (2–3 sentences, what David shipped and why it worked) · meta (role, stack, links). Factual, specific, zero fluff. Confidential client material (rates, cap tables, personal circumstances) never appears — per the source-archive rules.

## 7. Out of scope (v1)

CMS, blog, contact form backend, analytics, custom domain wiring (site works on Pages URL; domain can be pointed later), per-project OG images.

## 8. Success criteria

- All 60+ items present with problem/solution copy and at least one image (placeholder where source is missing — tracked in `MISSING.md`).
- Site builds clean, deploys on push, renders beautifully 360px → 4K.
- A stranger can answer "what does this person do, and are they good?" within 15 seconds of landing.
