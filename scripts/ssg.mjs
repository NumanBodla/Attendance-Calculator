import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SSR_ENTRY = path.join(ROOT, 'dist-ssr', 'entry-server.js');
const SITE_URL = (process.env.SITE_URL || 'https://www.attendancecalculators.online').replace(/\/+$/, '');
const TODAY = new Date().toISOString().slice(0, 10);

const CALCULATOR_SLUGS = [
  '/',
  '/75-attendance-calculator/',
  '/bunk-calculator/',
  '/monthly-attendance-calculator/',
  '/student-class-attendance-calculator/',
  '/saveetha-attendance-calculator/',
  '/srm-attendance-calculator/',
  '/vit-attendance-calculator/',
  '/kl-university-attendance-calculator/',
  '/lpu-attendance-calculator/',
  '/university-attendance-calculators/',
  '/excel-attendance-calculator/',
  '/employee-hr-attendance-calculator/',
  '/attendance-percentage-formula/',
  '/attendance-percentage-kaise-nikale/',
];

const BLOG_SLUGS = [
  '/blog/how-to-calculate-attendance-percentage/',
  '/blog/75-attendance-means-how-many-days/',
  '/blog/how-many-classes-can-i-bunk/',
  '/blog/below-75-attendance-consequences-condonation/',
  '/blog/cumulative-attendance-meaning-formula/',
  '/blog/attendance-percentage-kaise-nikale/',
  '/blog/saveetha-university-attendance-rules/',
  '/blog/srm-attendance-policy-calculation-guide/',
  '/blog/vit-ffcs-attendance-calculation-guide/',
  '/blog/kl-university-85-attendance-rule-guide/',
  '/blog/lpu-attendance-ums-duty-leave-guide/',
  '/blog/vtu-jntuh-anna-aktu-attendance-rules/',
  '/blog/how-to-calculate-attendance-in-excel/',
  '/blog/half-day-leave-attendance-formula-excel/',
  '/blog/google-sheets-attendance-percentage-formula/',
  '/blog/time-attendance-overtime-excel-formula/',
  '/blog/calculate-attendance-percentage-sql-php-java/',
  '/blog/cbse-icse-class-10-12-attendance-rules/',
  '/blog/teacher-guide-average-monthly-attendance-register/',
  '/blog/net-attendance-ratio-class-10-formula/',
  '/blog/why-attendance-calculated-21-to-20-payroll/',
  '/blog/bpo-attendance-shrinkage-biometric-guide/',
];

const PAGE_SLUGS = [
  '/blog/',
  '/write-for-us/',
  '/sitemap/',
  '/about/',
  '/methodology/',
  '/contact/',
  '/privacy-policy/',
  '/disclaimer/',
];

const ALL_ROUTES = [...CALCULATOR_SLUGS, ...PAGE_SLUGS, ...BLOG_SLUGS];

const ILLUSTRATIONS = [
  { file: 'hero-attendance-calculator-illustration.svg', title: 'Interactive attendance calculator gauge showing 75% safe zone' },
  { file: 'attendance-percentage-formula-diagram.svg', title: 'Visual diagram of attendance percentage calculation formula' },
  { file: '75-percent-attendance-safe-bunk-meter.svg', title: '75 percent attendance safe bunk and recovery meter illustration' },
  { file: 'attendance-calculator-use-cases-illustration.svg', title: 'Attendance calculator use cases for students, teachers, and HR' },
  { file: 'university-attendance-calculator-illustration.svg', title: 'University attendance rules and theory vs lab slot illustration' },
  { file: 'excel-attendance-formula-biometric-cycle.svg', title: 'Excel COUNTIF attendance sheet and 21-20 biometric payroll cycle' },
  { file: 'attendance-calculator-faq-illustration.svg', title: 'Frequently asked questions about calculating attendance percentage' },
  { file: 'security-privacy-illustration.svg', title: 'Client-side browser security and privacy shield illustration' },
  { file: 'blog-guide-illustration.svg', title: 'Attendance percentage guide featured vector illustration' },
];

function escapeXml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function buildUrlSetXml(urls, priority = '0.8') {
  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${escapeXml(`${SITE_URL}${u}`)}</loc>
    <lastmod>${TODAY}</lastmod>
    <priority>${u === '/' ? '1.0' : priority}</priority>
  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function buildImageSitemapXml() {
  const imageTags = ILLUSTRATIONS.map(
    (img) => `    <image:image>
      <image:loc>${escapeXml(`${SITE_URL}/illustrations/${img.file}`)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
    </image:image>`
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(`${SITE_URL}/`)}</loc>
${imageTags}
  </url>
</urlset>
`;
}

function buildSitemapIndexXml() {
  const maps = ['sitemap-pages.xml', 'sitemap-calculators.xml', 'sitemap-blog.xml', 'sitemap-images.xml'];
  const items = maps
    .map(
      (m) => `  <sitemap>
    <loc>${escapeXml(`${SITE_URL}/${m}`)}</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</sitemapindex>
`;
}

function buildLlmsTxt() {
  return `# AttendancePulse
> Free, fast, mobile-first online attendance calculators for school students, college 75%-85% attendance tracking, safe bunk planning, university rules (Saveetha, SRM, VIT, KL, LPU), school registers, Excel/Google Sheets formulas, and HR/BPO payroll attendance.

## Core Calculators
- [Attendance Calculator](${SITE_URL}/): Main interactive attendance percentage calculator with custom target thresholds.
- [75% Attendance Calculator](${SITE_URL}/75-attendance-calculator/): Calculates exact consecutive classes needed to reach 75% or safe classes you can miss.
- [Class Bunk Calculator](${SITE_URL}/bunk-calculator/): Interactive skip-class planner showing safe bunks remaining without dropping below target %.
- [Monthly Attendance Calculator](${SITE_URL}/monthly-attendance-calculator/): Calendar-based daily attendance, half-day, and holiday tracker.
- [Student & Class Register Calculator](${SITE_URL}/student-class-attendance-calculator/): Computes term percentage, Average No. on Roll, and Net Attendance Ratio (NAR).

## University-Specific Calculators
- [Saveetha Attendance Calculator](${SITE_URL}/saveetha-attendance-calculator/): Tailored to Saveetha University 80% attendance requirement and condonation rules.
- [SRM Attendance Calculator](${SITE_URL}/srm-attendance-calculator/): Subject-wise 75% attendance margin calculator for SRMIST.
- [VIT Attendance Calculator](${SITE_URL}/vit-attendance-calculator/): FFCS theory and lab attendance calculator for VIT Vellore & Chennai (75% rule).
- [KL University Attendance Calculator](${SITE_URL}/kl-university-attendance-calculator/): L-T-P-S and 85% threshold calculator for KL University.
- [LPU Attendance Calculator](${SITE_URL}/lpu-attendance-calculator/): UMS 75% attendance and Duty Leave impact calculator.
- [All University Rules Hub](${SITE_URL}/university-attendance-calculators/): Presets and policies for VTU, JNTUH, Anna University, AKTU, DU, Amity, and TS SBTET.

## Excel, HR & Formula Tools
- [Excel & Google Sheets Attendance Formula Generator](${SITE_URL}/excel-attendance-calculator/): Copyable COUNTIF, half-day (0.5), and overtime formulas plus downloadable .csv template.
- [HR, Payroll & BPO Shrinkage Calculator](${SITE_URL}/employee-hr-attendance-calculator/): 21st-to-20th payroll cycle, salary proration, biometric overtime, and BPO shrinkage % calculator.
- [Attendance Percentage Formula Guide](${SITE_URL}/attendance-percentage-formula/): Mathematical formulas, worked examples, and SQL/PHP/Java code snippets.
- [Attendance Percentage Kaise Nikale](${SITE_CONFIG_SAFE(SITE_URL)}/attendance-percentage-kaise-nikale/): Bilingual Hinglish/English attendance calculator and guide.

## Key Guides & Sitemaps
- [Blog Guides Hub](${SITE_URL}/blog/): 22+ in-depth attendance guides covering 75% rules, university policies, Excel, and HR.
- [Formula Methodology](${SITE_URL}/methodology/): Exact rounding logic (ceil for required classes, floor for safe bunks).
- [Write For Us](${SITE_URL}/write-for-us/): Guest contributor guidelines (editorial email: mnumanbodla786@gmail.com).
- [HTML Sitemap](${SITE_URL}/sitemap/) | [XML Sitemap](${SITE_URL}/sitemap.xml)
`;
}

function SITE_CONFIG_SAFE(u) {
  return u;
}

function buildLlmsFullTxt() {
  return `${buildLlmsTxt()}

## Core Mathematical Formulas
- Attendance Percentage: (Attended / Total) * 100
- Required Recovery Classes: Math.ceil((TargetRatio * Total - Attended) / (1 - TargetRatio))
- Safe Bunks Remaining: Math.floor((Attended / TargetRatio) - Total)
- Excel Half-Day Formula: =(COUNTIF(B2:AF2,"P")+0.5*COUNTIF(B2:AF2,"H"))/COUNTIF(B2:AF2,"<>WO")
- BPO Attendance Shrinkage %: (Total Lost Hours / Total Scheduled Hours) * 100
- Class Register Average %: (Total Student-Days Present / (Average No. on Roll * Working Days)) * 100
- Net Attendance Ratio (Class 10 NCERT): (Children Age 14-15 Attending School / Total Children Age 14-15) * 100
`;
}

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  const ssrModule = await import(pathToFileURL(SSR_ENTRY).href);

  // Strip the default <title> and <meta name="description"> from template before injecting route-specific head
  const cleanTemplate = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>/i, '');

  let renderedCount = 0;
  for (const route of ALL_ROUTES) {
    const { html, head } = ssrModule.render(route);
    // Extract any React 19 hoisted <link rel="preload"> tags from #root so hydrateRoot sees exact component DOM
    const preloads = [];
    const cleanHtml = html.replace(/<link\b[^>]*rel="preload"[^>]*\/?>/gi, (tag) => {
      preloads.push(tag);
      return '';
    });
    const finalHead = preloads.length > 0 ? `${head}\n${preloads.join('\n')}` : head;

    const routeTemplate =
      route === '/'
        ? cleanTemplate
        : cleanTemplate.replace(/<meta\s+name="google-site-verification"[\s\S]*?\/>\s*/i, '');

    const outHtml = routeTemplate
      .replace('<!--app-head-->', finalHead)
      .replace('<!--app-html-->', cleanHtml);

    const outPath =
      route === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.replace(/^\/|\/$/g, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, outHtml, 'utf-8');
    renderedCount++;
  }

  // Write XML Sitemaps & llms.txt
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), buildSitemapIndexXml(), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-pages.xml'), buildUrlSetXml(PAGE_SLUGS, '0.7'), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-calculators.xml'), buildUrlSetXml(CALCULATOR_SLUGS, '0.9'), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-blog.xml'), buildUrlSetXml(BLOG_SLUGS, '0.8'), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-images.xml'), buildImageSitemapXml(), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), buildLlmsTxt(), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'llms-full.txt'), buildLlmsFullTxt(), 'utf-8');

  console.log(`SSG complete: pre-rendered ${renderedCount} HTML pages + 5 XML sitemaps + llms.txt + llms-full.txt.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
