import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SSR_ENTRY = path.join(ROOT, 'dist-ssr', 'entry-server.js');
const SITE_URL = (process.env.SITE_URL || 'https://www.attendancecalculators.online').replace(/\/+$/, '');

const CALCULATOR_META = [
  { slug: '/', lastmod: '2026-12-25', heroImg: 'hero-attendance-calculator-illustration.svg', heroTitle: 'Interactive attendance calculator gauge showing 75% safe zone', og: 'og-calculator.png' },
  { slug: '/75-attendance-calculator/', lastmod: '2026-12-24', heroImg: '75-percent-attendance-safe-bunk-meter.svg', heroTitle: '75 percent attendance safe bunk and recovery meter illustration', og: 'og-75-rule.png' },
  { slug: '/bunk-calculator/', lastmod: '2026-12-24', heroImg: '75-percent-attendance-safe-bunk-meter.svg', heroTitle: 'Safe bunk meter showing green skip zone vs red recovery zone', og: 'og-75-rule.png' },
  { slug: '/monthly-attendance-calculator/', lastmod: '2026-12-23', heroImg: 'hero-attendance-calculator-illustration.svg', heroTitle: 'Monthly attendance calendar tracker illustration', og: 'og-calculator.png' },
  { slug: '/student-class-attendance-calculator/', lastmod: '2026-12-22', heroImg: 'hero-attendance-calculator-illustration.svg', heroTitle: 'School student and class register attendance calculator illustration', og: 'og-calculator.png' },
  { slug: '/saveetha-attendance-calculator/', lastmod: '2026-12-23', heroImg: 'university-attendance-calculator-illustration.svg', heroTitle: 'Saveetha University 80 percent attendance rules and slot calculator illustration', og: 'og-university.png' },
  { slug: '/srm-attendance-calculator/', lastmod: '2026-12-23', heroImg: 'university-attendance-calculator-illustration.svg', heroTitle: 'SRM subject-wise attendance margin calculator illustration', og: 'og-university.png' },
  { slug: '/vit-attendance-calculator/', lastmod: '2026-12-22', heroImg: 'university-attendance-calculator-illustration.svg', heroTitle: 'VIT FFCS theory and lab attendance calculator illustration', og: 'og-university.png' },
  { slug: '/kl-university-attendance-calculator/', lastmod: '2026-12-22', heroImg: 'university-attendance-calculator-illustration.svg', heroTitle: 'KL University 85 percent L-T-P-S attendance calculator illustration', og: 'og-university.png' },
  { slug: '/lpu-attendance-calculator/', lastmod: '2026-12-21', heroImg: 'university-attendance-calculator-illustration.svg', heroTitle: 'LPU UMS attendance and Duty Leave calculator illustration', og: 'og-university.png' },
  { slug: '/university-attendance-calculators/', lastmod: '2026-12-24', heroImg: 'university-attendance-calculator-illustration.svg', heroTitle: 'University attendance rules comparison illustration', og: 'og-university.png' },
  { slug: '/excel-attendance-calculator/', lastmod: '2026-12-23', heroImg: 'excel-attendance-formula-biometric-cycle.svg', heroTitle: 'Excel COUNTIF attendance formula and spreadsheet grid illustration', og: 'og-excel-hr.png' },
  { slug: '/employee-hr-attendance-calculator/', lastmod: '2026-12-22', heroImg: 'excel-attendance-formula-biometric-cycle.svg', heroTitle: 'Biometric payroll 21-to-20 cycle and BPO shrinkage calculator illustration', og: 'og-excel-hr.png' },
  { slug: '/attendance-percentage-formula/', lastmod: '2026-12-21', heroImg: 'attendance-percentage-formula-diagram.svg', heroTitle: 'Visual diagram of attendance percentage calculation formula', og: 'og-calculator.png' },
  { slug: '/attendance-percentage-kaise-nikale/', lastmod: '2026-12-24', heroImg: 'hero-attendance-calculator-illustration.svg', heroTitle: 'Bilingual attendance percentage kaise nikale calculator illustration', og: 'og-75-rule.png' },
];

const BLOG_META = [
  { slug: '/blog/how-to-calculate-attendance-percentage/', lastmod: '2026-12-25', img: 'blog-guide-illustration.svg', title: 'How to Calculate Attendance Percentage illustration' },
  { slug: '/blog/75-attendance-means-how-many-days/', lastmod: '2026-12-24', img: '75-percent-attendance-safe-bunk-meter.svg', title: '75 percent attendance means how many days chart illustration' },
  { slug: '/blog/how-many-classes-can-i-bunk/', lastmod: '2026-12-24', img: '75-percent-attendance-safe-bunk-meter.svg', title: 'Safe bunk schedule planner illustration' },
  { slug: '/blog/below-75-attendance-consequences-condonation/', lastmod: '2026-12-23', img: 'university-attendance-calculator-illustration.svg', title: 'Academic condonation shield and medical approval illustration' },
  { slug: '/blog/cumulative-attendance-meaning-formula/', lastmod: '2026-12-23', img: 'attendance-percentage-formula-diagram.svg', title: 'Cumulative multi-subject attendance percentage diagram' },
  { slug: '/blog/attendance-percentage-kaise-nikale/', lastmod: '2026-12-24', img: 'blog-guide-illustration.svg', title: 'Hindi and English attendance percentage guide illustration' },
  { slug: '/blog/saveetha-university-attendance-rules/', lastmod: '2026-12-23', img: 'university-attendance-calculator-illustration.svg', title: 'Saveetha University 80 percent target meter illustration' },
  { slug: '/blog/srm-attendance-policy-calculation-guide/', lastmod: '2026-12-23', img: 'university-attendance-calculator-illustration.svg', title: 'SRM subject checklist margin indicators illustration' },
  { slug: '/blog/vit-ffcs-attendance-calculation-guide/', lastmod: '2026-12-22', img: 'university-attendance-calculator-illustration.svg', title: 'VIT FFCS theory vs lab 75 percent gauge illustration' },
  { slug: '/blog/kl-university-85-attendance-rule-guide/', lastmod: '2026-12-22', img: 'university-attendance-calculator-illustration.svg', title: 'KL University 85 percent L-T-P-S biometric illustration' },
  { slug: '/blog/lpu-attendance-ums-duty-leave-guide/', lastmod: '2026-12-21', img: 'university-attendance-calculator-illustration.svg', title: 'LPU UMS Duty Leave attendance calculation illustration' },
  { slug: '/blog/vtu-jntuh-anna-aktu-attendance-rules/', lastmod: '2026-12-22', img: 'university-attendance-calculator-illustration.svg', title: 'VTU, JNTUH, Anna University and AKTU comparison illustration' },
  { slug: '/blog/how-to-calculate-attendance-in-excel/', lastmod: '2026-12-23', img: 'excel-attendance-formula-biometric-cycle.svg', title: 'Excel COUNTIF attendance spreadsheet formula illustration' },
  { slug: '/blog/half-day-leave-attendance-formula-excel/', lastmod: '2026-12-22', img: 'excel-attendance-formula-biometric-cycle.svg', title: 'Excel half-day 0.5 weight attendance sheet illustration' },
  { slug: '/blog/google-sheets-attendance-percentage-formula/', lastmod: '2026-12-21', img: 'excel-attendance-formula-biometric-cycle.svg', title: 'Google Sheets checkbox attendance tracker illustration' },
  { slug: '/blog/time-attendance-overtime-excel-formula/', lastmod: '2026-12-21', img: 'excel-attendance-formula-biometric-cycle.svg', title: 'Excel biometric time difference and overtime illustration' },
  { slug: '/blog/calculate-attendance-percentage-sql-php-java/', lastmod: '2026-12-20', img: 'blog-guide-illustration.svg', title: 'SQL, PHP and Java attendance calculation code illustration' },
  { slug: '/blog/cbse-icse-class-10-12-attendance-rules/', lastmod: '2026-12-22', img: 'attendance-calculator-use-cases-illustration.svg', title: 'CBSE and ICSE Class 10 and 12 board eligibility illustration' },
  { slug: '/blog/teacher-guide-average-monthly-attendance-register/', lastmod: '2026-12-21', img: 'attendance-calculator-use-cases-illustration.svg', title: 'Teacher monthly class register calculation illustration' },
  { slug: '/blog/net-attendance-ratio-class-10-formula/', lastmod: '2026-12-20', img: 'blog-guide-illustration.svg', title: 'Class 10 Economics Net Attendance Ratio 14-15 age group illustration' },
  { slug: '/blog/why-attendance-calculated-21-to-20-payroll/', lastmod: '2026-12-23', img: 'excel-attendance-formula-biometric-cycle.svg', title: '21st to 20th HR payroll attendance cycle illustration' },
  { slug: '/blog/bpo-attendance-shrinkage-biometric-guide/', lastmod: '2026-12-22', img: 'excel-attendance-formula-biometric-cycle.svg', title: 'BPO attendance shrinkage and biometric late mark illustration' },
];

const PAGE_META = [
  { slug: '/blog/', lastmod: '2026-12-25', img: 'blog-guide-illustration.svg', title: 'Attendance Guides and Policy Blog Hub' },
  { slug: '/write-for-us/', lastmod: '2026-12-24', img: 'attendance-calculator-use-cases-illustration.svg', title: 'Write For Us contributor guidelines illustration' },
  { slug: '/sitemap/', lastmod: '2026-12-25', img: 'hero-attendance-calculator-illustration.svg', title: 'AttendancePulse HTML Sitemap directory' },
  { slug: '/about/', lastmod: '2026-12-25', img: 'security-privacy-illustration.svg', title: 'About AttendancePulse and creator Numan Shah' },
  { slug: '/methodology/', lastmod: '2026-12-25', img: 'security-privacy-illustration.svg', title: 'Attendance calculation rounding methodology illustration' },
  { slug: '/contact/', lastmod: '2026-12-24', img: 'security-privacy-illustration.svg', title: 'Contact AttendancePulse support illustration' },
  { slug: '/privacy-policy/', lastmod: '2026-12-25', img: 'security-privacy-illustration.svg', title: 'Client-side privacy guarantee illustration' },
  { slug: '/terms/', lastmod: '2026-12-25', img: 'security-privacy-illustration.svg', title: 'AttendancePulse Terms of Service illustration' },
  { slug: '/disclaimer/', lastmod: '2026-12-23', img: 'security-privacy-illustration.svg', title: 'Academic and institutional policy disclaimer illustration' },
];

const ALL_INDEXED_ROUTES = [
  ...CALCULATOR_META.map((c) => c.slug),
  ...PAGE_META.map((p) => p.slug),
  ...BLOG_META.map((b) => b.slug),
];

function escapeXml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function buildUrlSetXml(items, priority = '0.8') {
  const entries = items
    .map(
      (item) => `  <url>
    <loc>${escapeXml(`${SITE_URL}${item.slug}`)}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <priority>${item.slug === '/' ? '1.0' : priority}</priority>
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
  const urlBlocks = [];

  for (const calc of CALCULATOR_META) {
    const imgs = [
      { loc: `${SITE_URL}/illustrations/${calc.heroImg}`, title: calc.heroTitle },
      { loc: `${SITE_URL}/illustrations/attendance-percentage-formula-diagram.svg`, title: 'Attendance percentage mathematical formula diagram' },
      { loc: `${SITE_URL}/illustrations/attendance-calculator-faq-illustration.svg`, title: 'Frequently asked questions about attendance percentage' },
      { loc: `${SITE_URL}/illustrations/security-privacy-illustration.svg`, title: 'Client-side browser security and privacy shield' },
      { loc: `${SITE_URL}/og/${calc.og}`, title: `Open Graph preview card for ${calc.slug}` },
    ];
    const tags = imgs
      .map(
        (im) => `    <image:image>
      <image:loc>${escapeXml(im.loc)}</image:loc>
      <image:title>${escapeXml(im.title)}</image:title>
    </image:image>`
      )
      .join('\n');
    urlBlocks.push(`  <url>\n    <loc>${escapeXml(`${SITE_URL}${calc.slug}`)}</loc>\n${tags}\n  </url>`);
  }

  for (const blog of BLOG_META) {
    const tags = [
      `    <image:image>\n      <image:loc>${escapeXml(`${SITE_URL}/illustrations/${blog.img}`)}</image:loc>\n      <image:title>${escapeXml(blog.title)}</image:title>\n    </image:image>`,
      `    <image:image>\n      <image:loc>${escapeXml(`${SITE_URL}/og/og-blog.png`)}</image:loc>\n      <image:title>${escapeXml(`${blog.title} social preview`)}</image:title>\n    </image:image>`,
    ].join('\n');
    urlBlocks.push(`  <url>\n    <loc>${escapeXml(`${SITE_URL}${blog.slug}`)}</loc>\n${tags}\n  </url>`);
  }

  for (const pg of PAGE_META) {
    const tags = `    <image:image>\n      <image:loc>${escapeXml(`${SITE_URL}/illustrations/${pg.img}`)}</image:loc>\n      <image:title>${escapeXml(pg.title)}</image:title>\n    </image:image>`;
    urlBlocks.push(`  <url>\n    <loc>${escapeXml(`${SITE_URL}${pg.slug}`)}</loc>\n${tags}\n  </url>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlBlocks.join('\n')}
</urlset>
`;
}

function buildSitemapIndexXml() {
  const maps = [
    { name: 'sitemap-pages.xml', lastmod: '2026-12-25' },
    { name: 'sitemap-calculators.xml', lastmod: '2026-12-25' },
    { name: 'sitemap-blog.xml', lastmod: '2026-12-25' },
    { name: 'sitemap-images.xml', lastmod: '2026-12-25' },
  ];
  const items = maps
    .map(
      (m) => `  <sitemap>
    <loc>${escapeXml(`${SITE_URL}/${m.name}`)}</loc>
    <lastmod>${m.lastmod}</lastmod>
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
  return `# AttendancePulse (${SITE_URL})
> Free, fast, mobile-first online attendance calculators operated by Numan Shah for school students, college 75%-85% attendance tracking, safe bunk planning, university rules (Saveetha, SRM, VIT, KL, LPU), school registers, Excel/Google Sheets formulas, and HR/BPO payroll attendance.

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
- [Attendance Percentage Kaise Nikale](${SITE_URL}/attendance-percentage-kaise-nikale/): Bilingual Hinglish/English attendance calculator and guide.

## Key Guides, Trust & Sitemaps
- [Blog Guides Hub](${SITE_URL}/blog/): 22+ in-depth attendance guides covering 75% rules, university policies, Excel, and HR.
- [About AttendancePulse](${SITE_URL}/about/): Created and maintained by Numan Shah.
- [Formula Methodology](${SITE_URL}/methodology/): Exact rounding logic (Math.ceil for required classes, Math.floor for safe bunks).
- [Privacy Policy](${SITE_URL}/privacy-policy/) | [Terms of Service](${SITE_URL}/terms/) | [Disclaimer](${SITE_URL}/disclaimer/)
- [Write For Us](${SITE_URL}/write-for-us/): Guest contributor guidelines (editorial email: mnumanbodla786@gmail.com).
- [HTML Sitemap](${SITE_URL}/sitemap/) | [XML Sitemap](${SITE_URL}/sitemap.xml)
`;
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

  const cleanTemplate = templateHtml
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>\s*/i, '');

  let renderedCount = 0;
  for (const route of ALL_INDEXED_ROUTES) {
    const { html, head } = ssrModule.render(route);
    const preloads = [];
    const cleanHtml = html.replace(/<link\b[^>]*rel="preload"[^>]*\/?>/gi, (tag) => {
      preloads.push(tag);
      return '';
    });
    const finalHead = preloads.length > 0 ? `${head}\n${preloads.join('\n')}` : head;

    let routeTemplate =
      route === '/'
        ? cleanTemplate
        : cleanTemplate.replace(/<meta\s+name="google-site-verification"[\s\S]*?\/>\s*/i, '');

    // Strip blog-data modulepreload from non-blog-post pages so homepage stays lean
    const isBlogArticle = route.startsWith('/blog/') && route !== '/blog/';
    if (!isBlogArticle) {
      routeTemplate = routeTemplate.replace(/<link\s+rel="modulepreload"[^>]*blog-data[^>]*>\s*/gi, '');
    }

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

  // Generate branded custom 404.html (excluded from sitemaps, marked noindex)
  {
    const { html, head } = ssrModule.render('/404/');
    const cleanHtml = html.replace(/<link\b[^>]*rel="preload"[^>]*\/?>/gi, '');
    const routeTemplate = cleanTemplate
      .replace(/<meta\s+name="google-site-verification"[\s\S]*?\/>\s*/i, '')
      .replace(/<link\s+rel="modulepreload"[^>]*blog-data[^>]*>\s*/gi, '');
    const out404 = routeTemplate.replace('<!--app-head-->', head).replace('<!--app-html-->', cleanHtml);
    fs.writeFileSync(path.join(DIST_DIR, '404.html'), out404, 'utf-8');
  }

  // Write XML Sitemaps & llms.txt
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), buildSitemapIndexXml(), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-pages.xml'), buildUrlSetXml(PAGE_META, '0.7'), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-calculators.xml'), buildUrlSetXml(CALCULATOR_META, '0.9'), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-blog.xml'), buildUrlSetXml(BLOG_META, '0.8'), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-images.xml'), buildImageSitemapXml(), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), buildLlmsTxt(), 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'llms-full.txt'), buildLlmsFullTxt(), 'utf-8');

  console.log(`SSG complete: pre-rendered ${renderedCount} indexed HTML pages + 404.html + 5 XML sitemaps + llms.txt + llms-full.txt.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
