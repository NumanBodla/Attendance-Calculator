# AttendancePulse — Interactive Attendance Calculator Suite

A modern, mobile-first React + Node.js web platform for students, teachers, Excel users, and HR/BPO teams to calculate attendance percentages, plan safe bunks, generate Excel/Sheets formulas, and model payroll cycles.

## Features
- **Hero-First Interactive Calculators**: Zero-reload live math (<5ms) on all 15 dedicated calculator routes.
- **15-Section Structured Pages**: Every tool page includes Hero, Overview, Benefits, Guide, Formula, Simple Formula, Examples, Accuracy, Details, Relationships, Applications, More Calculators, FAQs, Security, and Get in Touch.
- **22+ SEO/GEO Blog Guides**: Categorized `/blog/` hub with embedded interactive mini-calculators and cross-silo internal links.
- **Architectural Graph-Paper Pattern Theme**: Warm alabaster, botanical emerald, and coral accents with transparent custom SVG illustrations.
- **Full Crawl & AI Readiness**: Pre-rendered static HTML via Node SSG, JSON-LD `@graph` schemas, HTML Sitemap (`/sitemap/`), XML Sitemaps (`/sitemap.xml` + sub-sitemaps), `/llms.txt`, `/llms-full.txt`, and offline-capable PWA.
- **Write For Us & Editorial Contact**: Dedicated `/write-for-us/` page (`mnumanbodla786@gmail.com`) linked from the global footer.

## Tech Stack
- **Frontend**: React 19, TypeScript, React Router, Lucide React
- **Bundler & SSG**: Vite 6 + Node.js pre-rendering (`scripts/ssg.mjs`)
- **Server**: Node.js HTTP static server (`server.mjs`)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build client + SSR bundle + static HTML + XML sitemaps + llms.txt
npm run build

# Serve production build locally
npm start
```

## Project Structure
- `src/components/` — Reusable UI, Hero Calculators, Pattern Backgrounds, Header, Footer, Schema Injector
- `src/data/` — Calculator specifications, 22 blog blueprints, FAQ banks, university rules, internal link matrix
- `src/pages/` — 15-section Calculator page template, Blog hub/post views, Write For Us, HTML Sitemap, Trust pages
- `public/illustrations/` — Transparent vector SVG illustrations for every section and article
- `scripts/ssg.mjs` — Node.js static pre-renderer, XML sitemap generator, and `llms.txt` builder
- `server.mjs` — Production Node.js static server with clean trailing-slash routing

---
Made with ❤️ by Numan
