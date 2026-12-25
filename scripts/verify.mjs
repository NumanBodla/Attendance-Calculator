import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');

function walkHtml(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, acc);
    else if (entry.name.endsWith('.html')) acc.push(full);
  }
  return acc;
}

const files = walkHtml(DIST);
let errors = 0;

for (const file of files) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf-8');

  const h1Matches = html.match(/<h1\b[^>]*>/gi) || [];
  if (h1Matches.length !== 1) {
    console.error(`[FAIL] ${rel}: expected 1 <h1>, found ${h1Matches.length}`);
    errors++;
  }

  if (!html.includes('application/ld+json')) {
    console.error(`[FAIL] ${rel}: missing JSON-LD schema`);
    errors++;
  }

  if (!html.includes('rel="canonical"')) {
    console.error(`[FAIL] ${rel}: missing canonical tag`);
    errors++;
  }

  if (!html.includes('Made with ❤️ by Numan')) {
    console.error(`[FAIL] ${rel}: missing footer attribution`);
    errors++;
  }

  if (!html.includes('/write-for-us/') || !html.includes('/sitemap/')) {
    console.error(`[FAIL] ${rel}: missing footer Write For Us or HTML Sitemap link`);
    errors++;
  }

  const gtmCount = (html.match(/GTM-KKDN2Z54/g) || []).length;
  if (gtmCount !== 1) {
    console.error(`[FAIL] ${rel}: expected 1 GTM-KKDN2Z54 tag, found ${gtmCount}`);
    errors++;
  }

  if (html.includes('attendancepulse.org') || html.includes('example.com')) {
    console.error(`[FAIL] ${rel}: contains old placeholder domain`);
    errors++;
  }
}

const homeHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');
if (!homeHtml.includes('cT_cB1QjXjJpXgEf9fWTtWe1LuS_2SrmOM5jdPVs02I')) {
  console.error('[FAIL] Homepage index.html missing google-site-verification meta tag');
  errors++;
}

// Verify real production domain across sitemaps, robots.txt, llms.txt, and canonical HTML
const REAL_DOMAIN = 'https://www.attendancecalculators.online';
for (const xmlFile of ['sitemap.xml', 'sitemap-pages.xml', 'sitemap-calculators.xml', 'sitemap-blog.xml', 'sitemap-images.xml', 'llms.txt', 'llms-full.txt', 'robots.txt']) {
  const txt = fs.readFileSync(path.join(DIST, xmlFile), 'utf-8');
  if (!txt.includes(REAL_DOMAIN)) {
    console.error(`[FAIL] ${xmlFile} missing real domain ${REAL_DOMAIN}`);
    errors++;
  }
  if (txt.includes('attendancepulse.org') || txt.includes('example.com')) {
    console.error(`[FAIL] ${xmlFile} still contains old placeholder domain`);
    errors++;
  }
}

if (!homeHtml.includes(`href="${REAL_DOMAIN}/"`)) {
  console.error(`[FAIL] Homepage canonical does not use ${REAL_DOMAIN}/`);
  errors++;
}

const requiredFiles = [
  'sitemap.xml',
  'sitemap-pages.xml',
  'sitemap-calculators.xml',
  'sitemap-blog.xml',
  'sitemap-images.xml',
  'llms.txt',
  'llms-full.txt',
  'robots.txt',
  'manifest.webmanifest',
  'sw.js',
];

for (const rf of requiredFiles) {
  if (!fs.existsSync(path.join(DIST, rf))) {
    console.error(`[FAIL] Missing required crawl/PWA file: ${rf}`);
    errors++;
  }
}

// Verify HTML sitemap links to XML sitemap
const sitemapHtml = fs.readFileSync(path.join(DIST, 'sitemap', 'index.html'), 'utf-8');
if (!sitemapHtml.includes('/sitemap.xml')) {
  console.error('[FAIL] /sitemap/ does not link to /sitemap.xml');
  errors++;
}

// Verify Write For Us contains mnumanbodla786@gmail.com
const wfuHtml = fs.readFileSync(path.join(DIST, 'write-for-us', 'index.html'), 'utf-8');
if (!wfuHtml.includes('mnumanbodla786@gmail.com')) {
  console.error('[FAIL] /write-for-us/ does not contain mnumanbodla786@gmail.com');
  errors++;
}

console.log(`Verified ${files.length} pre-rendered HTML files and ${requiredFiles.length} technical assets.`);
if (errors > 0) {
  console.error(`Verification failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('ALL QA CHECKS PASSED!');
