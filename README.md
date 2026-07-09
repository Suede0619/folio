# folio — Stuart Paul / Suede portfolio

Portfolio site for Stuart Paul ("Suede"): 25+ years of brand, UX/UI, and front-end work, plus a production fleet of autonomous AI agents. 63 projects across four disciplines.

**Live:** https://suede0619.github.io/folio/

## Stack

- Vite + React 19 + TypeScript + React Router 7
- Hand-written CSS design system (no framework) — Fraunces + Inter, warm-charcoal/ivory/amber
- All content data-driven from `src/data/projects.ts` (copy) + `src/data/images.json` (generated image manifest)
- Deployed to GitHub Pages via Actions on every push to `main` (SPA fallback via `404.html`)

## Develop

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
```

## Regenerating images

Source imagery lives in the private `mercor` archive (not in this repo). `scripts/build-images.py` selects, resizes (≤1600px), and exports WebP into `public/images/<slug>/`, then rewrites `src/data/images.json`. Run it from a checkout that sits next to the archive:

```sh
python3 scripts/build-images.py
```

For projects with a live deployment (see `liveUrls` in `src/data/projects.ts`), a headless-Chrome screenshot of the actual product replaces the GitHub social card. To refresh:

```sh
# 1. capture each liveUrls entry into /tmp/shots/<slug>.png (1440x900, headless Chrome)
# 2. layer them onto the manifest, cropping trailing blank space:
python3 scripts/apply-screenshots.py
```

Run `build-images.py` first if deck assets changed — it fully rewrites `images.json`, so `apply-screenshots.py` must run after it to re-layer the live captures.

## Docs

- [`docs/PRD.md`](docs/PRD.md) — product spec: goals, IA, creative direction, standards
- [`MISSING.md`](MISSING.md) — placeholder inventory and material that would strengthen the site
