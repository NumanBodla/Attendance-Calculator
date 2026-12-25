# AGENT.md — Engineering Guidelines & Conventions

This file guides AI coding agents and contributors working on the AttendancePulse codebase.

## 1. Architecture Rules
1. **Hero-First Rule**: Every calculator page must render its interactive calculator inside `<section id="hero">` above the fold. Never push the primary widget below promotional prose.
2. **15-Section Parity**: Every calculator page uses the unified 15-section flow (`Hero` -> `Overview` -> `Benefits` -> `Guide` -> `Formula` -> `Simple Formula` -> `Examples` -> `Accuracy` -> `Details` -> `Relationships` -> `Applications` -> `More Calculators` -> `FAQs` -> `Security` -> `Get in Touch`).
3. **Strict Heading Hierarchy**: Exactly one `<h1>` per page inside the Hero section. Never skip heading levels (`H1 -> H2 -> H3`). Do not use heading tags in navbar logos or footer titles.
4. **Zero-Reload Interactive Math**: All calculators compute synchronously in <5ms on every `onChange`/`onInput` event. Handle edge cases (`total === 0`, `attended > total`, `target === 100` when missed >= 1, negative values) cleanly without `NaN` or `Infinity`.

## 2. Visual & Styling Standards
- **Color Palette**: Botanical Emerald (`#0B5D51`), Coral Accent (`#E85D3F`), Warm Alabaster (`#FAF9F5`), Forest Ink (`#132A26`). Avoid generic default blue/dark-blue/black themes.
- **Graph Pattern Background**: All hero sections and the global footer must retain the `.pattern-graph-bg` architectural coordinate grid styling.
- **Transparent Illustrations**: All section and blog illustrations in `public/illustrations/` must remain transparent-background SVGs (`fill="none"` outer canvas) with explicit `width`, `height`, and descriptive `alt` text.

## 3. SEO, Internal Linking & Sitemaps
- **0 Orphan Pages**: Every calculator, blog post, trust page, `/write-for-us/`, and `/sitemap/` must be reachable within <= 3 clicks from `/`.
- **HTML -> XML Sitemap Chain**: The global footer links to `/sitemap/`, and `/sitemap/` prominently links to `/sitemap.xml` and all sub-sitemaps.
- **Pre-Rendering**: Whenever adding or modifying routes in `src/data/`, run `npm run build` so `scripts/ssg.mjs` regenerates all static HTML routes, XML sitemaps, and `llms.txt`.

## 4. Verification Commands
- `npm run build` — Runs TypeScript check, Vite client build, SSR bundle build, and SSG generation.
- `npm run verify` — Audits generated `dist/` HTML files for single `<h1>`, JSON-LD schemas, zero broken internal links, and valid XML sitemaps.
