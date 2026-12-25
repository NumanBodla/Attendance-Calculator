# AttendancePulse — Project Architecture & Implementation Plan

## 1. Vision & Brand Identity
- **Brand Name**: AttendancePulse (`attendancepulse.org` placeholder domain configurable via `SITE_URL`)
- **Visual Direction**: Botanical Emerald (`#0B5D51`), Warm Coral (`#E85D3F`), Warm Alabaster (`#FAF9F5`), and Deep Forest Ink (`#132A26`) with architectural **coordinate graph-paper pattern backgrounds** across every Hero section and the global Footer.
- **Core Rule**: Every calculator page places its keyword-tailored interactive calculator inside `<section id="hero">` above the fold for zero-scroll, zero-reload (<5ms) interaction.

## 2. Tech Stack
- **Frontend**: React 19, TypeScript, React Router, Lucide Icons, custom CSS design system with pattern graph backgrounds, subtle animations, and lightweight inline SVG gauges.
- **Build & SSG**: Vite + Node.js static pre-rendering (`scripts/ssg.mjs`) generating full crawlable HTML per route with route-specific `<title>`, `<meta>`, canonical URL, and JSON-LD `@graph` (`WebApplication`, `BreadcrumbList`, `HowTo`, `FAQPage`, `BlogPosting`).
- **Node Preview/Production Server**: `server.mjs` serving pre-rendered static pages, XML sitemaps, `llms.txt`, and PWA assets with trailing-slash normalization.

## 3. Page Architecture (15-Section Blueprint + Hub-and-Spoke Silos)
Every calculator landing page implements the full 15-section layout:
1. Hero Section (Interactive Calculator + Pattern Graph BG + Transparent Illustration)
2. Overview (40–60 word Answer-First BLUF summary)
3. Benefits
4. Guide (Step-by-step `HowTo` guide)
5. Formula (Detailed mathematical equation + variable definitions)
6. Simple Formula (Quick mental-math shortcut)
7. Examples (Worked numerical scenarios + Semantic HTML Quick Reference Table)
8. Accuracy (Rounding logic: `Math.ceil`, `Math.floor`, edge-case rules)
9. Details (Institutional condonation, medical leave, and policy nuances)
10. Relationships (Links between attendance %, GPA/exams, payroll, shrinkage, and sibling tools)
11. Applications (All 6 primary personas: College, School, Teachers, HR/BPO, Excel, Devs)
12. More Calculators (Cross-silo internal link grid)
13. FAQ's (5–8 expandable native `<details>` Q&As with `FAQPage` schema)
14. Security (100% client-side computation & `localStorage` privacy guarantee)
15. Get in Touch (CTA linking to `/contact/` and `/write-for-us/`)

## 4. Site Map & Content Inventory
- **15 Calculator Silo Pages**: `/`, `/75-attendance-calculator/`, `/bunk-calculator/`, `/monthly-attendance-calculator/`, `/student-class-attendance-calculator/`, `/saveetha-attendance-calculator/`, `/srm-attendance-calculator/`, `/vit-attendance-calculator/`, `/kl-university-attendance-calculator/`, `/lpu-attendance-calculator/`, `/university-attendance-calculators/`, `/excel-attendance-calculator/`, `/employee-hr-attendance-calculator/`, `/attendance-percentage-formula/`, `/attendance-percentage-kaise-nikale/`
- **Blog Hub + 22 Blueprint Articles**: `/blog/` + 22 categorized posts covering Attendance Rules, University Guides, Excel & Code, School & Teachers, and HR & Payroll.
- **Trust, Contributor & Crawl Pages**: `/write-for-us/` (featuring `mnumanbodla786@gmail.com`), `/about/`, `/methodology/`, `/contact/`, `/privacy-policy/`, `/disclaimer/`, `/sitemap/` (HTML sitemap linking to XML sitemap index).
- **Machine-Readable Endpoints**: `/sitemap.xml`, `/sitemap-pages.xml`, `/sitemap-calculators.xml`, `/sitemap-blog.xml`, `/sitemap-images.xml`, `/llms.txt`, `/llms-full.txt`, `/robots.txt`, `/manifest.webmanifest`, `/sw.js`.

## 5. Verification Plan
- `npm run build` compiles Vite client + SSR bundle and runs `scripts/ssg.mjs` to generate all 45+ static routes, XML sitemaps, and `llms.txt`.
- Automated verification script checks 0 orphan pages, exact 1 `<h1>` per page, JSON-LD validity, pattern backgrounds, transparent SVG assets, and zero NaN/Infinity calculator edge cases.
