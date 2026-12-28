import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');
const REAL_DOMAIN = 'https://www.attendancecalculators.online';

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

  if (!html.includes('"@type":"Organization"') || !html.includes('"@type":"WebSite"')) {
    console.error(`[FAIL] ${rel}: missing Organization or WebSite schema`);
    errors++;
  }

  if (!html.includes('rel="canonical"')) {
    console.error(`[FAIL] ${rel}: missing canonical tag`);
    errors++;
  }

  if (!html.includes('property="og:image"') || !html.includes('name="twitter:card"')) {
    console.error(`[FAIL] ${rel}: missing og:image or twitter:card`);
    errors++;
  }

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (!titleMatch) {
    console.error(`[FAIL] ${rel}: missing <title>`);
    errors++;
  } else {
    const decodedTitle = titleMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"');
    if (rel !== '404.html' && decodedTitle.length > 60) {
      console.error(`[FAIL] ${rel}: title length ${decodedTitle.length} > 60 (${decodedTitle})`);
      errors++;
    }
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descMatch) {
    console.error(`[FAIL] ${rel}: missing meta description`);
    errors++;
  } else if (rel !== '404.html') {
    const decodedDesc = descMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"');
    if (decodedDesc.length < 115 || decodedDesc.length > 160) {
      console.error(`[FAIL] ${rel}: description length ${decodedDesc.length} outside 115-160`);
      errors++;
    }
  }

  if (!html.includes('Made with ❤️ by Numan')) {
    console.error(`[FAIL] ${rel}: missing footer attribution`);
    errors++;
  }

  if (!html.includes('© 2026 AttendancePulse') && !html.includes('© 2027 AttendancePulse')) {
    console.error(`[FAIL] ${rel}: copyright spacing issue`);
    errors++;
  }

  if (!html.includes('/write-for-us/') || !html.includes('/sitemap/') || !html.includes('/terms/')) {
    console.error(`[FAIL] ${rel}: missing footer Write For Us, Terms, or HTML Sitemap link`);
    errors++;
  }

  const gtmCount = (html.match(/googletagmanager\.com\/gtm\.js\?id=GTM-KKDN2Z54/g) || []).length;
  if (gtmCount !== 1) {
    console.error(`[FAIL] ${rel}: expected 1 GTM-KKDN2Z54 script tag, found ${gtmCount}`);
    errors++;
  }

  if (html.includes('attendancepulse.org') || html.includes('example.com')) {
    console.error(`[FAIL] ${rel}: contains old placeholder domain`);
    errors++;
  }

  if (rel.startsWith('blog/') && rel !== 'blog/index.html') {
    if (!html.includes('"@type":"Person"') || !html.includes('Numan Shah')) {
      console.error(`[FAIL] ${rel}: missing named Person author in BlogPosting`);
      errors++;
    }
  }
}

const requiredFiles = [
  '404.html',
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
  'favicon.ico',
  'favicon.svg',
  'og/og-calculator.png',
  'og/og-75-rule.png',
  'og/og-university.png',
  'og/og-excel-hr.png',
  'og/og-blog.png',
  'og/og-trust.png',
];

for (const rf of requiredFiles) {
  if (!fs.existsSync(path.join(DIST, rf))) {
    console.error(`[FAIL] Missing required asset: ${rf}`);
    errors++;
  }
}

// Verify Homepage does NOT load or preload blog-data
const homeHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');
if (homeHtml.includes('blog-data')) {
  console.error('[FAIL] Homepage index.html still preloads or references blog-data');
  errors++;
}
if (!homeHtml.includes('cT_cB1QjXjJpXgEf9fWTtWe1LuS_2SrmOM5jdPVs02I')) {
  console.error('[FAIL] Homepage index.html missing google-site-verification meta tag');
  errors++;
}
if (!homeHtml.includes(`href="${REAL_DOMAIN}/"`)) {
  console.error(`[FAIL] Homepage canonical does not use ${REAL_DOMAIN}/`);
  errors++;
}

// Verify custom 404 has noindex
const html404 = fs.readFileSync(path.join(DIST, '404.html'), 'utf-8');
if (!html404.includes('noindex')) {
  console.error('[FAIL] 404.html missing noindex directive');
  errors++;
}

// Verify all SVG files in dist/illustrations parse cleanly (no raw < or > inside text)
for (const svgName of fs.readdirSync(path.join(DIST, 'illustrations'))) {
  const txt = fs.readFileSync(path.join(DIST, 'illustrations', svgName), 'utf-8');
  for (const m of txt.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)) {
    if (/[<>]/.test(m[1])) {
      console.error(`[FAIL] Invalid XML character inside <text> of ${svgName}`);
      errors++;
    }
  }
}

// Verify image sitemap covers >= 40 URLs
const imgSitemap = fs.readFileSync(path.join(DIST, 'sitemap-images.xml'), 'utf-8');
const imgUrlCount = (imgSitemap.match(/<url>/g) || []).length;
if (imgUrlCount < 40) {
  console.error(`[FAIL] sitemap-images.xml only has ${imgUrlCount} <url> entries`);
  errors++;
}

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
  if (/<!doctype\s+html|<html\b/i.test(txt)) {
    console.error(`[FAIL] ${xmlFile} unexpectedly contains HTML`);
    errors++;
  }
}

const mainSitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf-8');
const mainUrlCount = (mainSitemap.match(/<url>/g) || []).length;
if (!mainSitemap.includes('<urlset') || mainUrlCount < 45) {
  console.error(`[FAIL] dist/sitemap.xml must be a <urlset> with all public URLs (found ${mainUrlCount})`);
  errors++;
}

const robotsTxt = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf-8');
if (!/^User-agent:\s*\*/m.test(robotsTxt) || !robotsTxt.includes(`Sitemap: ${REAL_DOMAIN}/sitemap.xml`)) {
  console.error('[FAIL] dist/robots.txt missing expected User-agent or Sitemap directive');
  errors++;
}

console.log(`Verified ${files.length} HTML files (${imgUrlCount} image sitemap URLs) and ${requiredFiles.length} assets.`);
if (errors > 0) {
  console.error(`Verification failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('ALL QA CHECKS PASSED!');
