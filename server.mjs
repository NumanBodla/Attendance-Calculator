import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.join(process.cwd(), 'dist');
const PORT = Number(process.env.PORT || 4173);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https://www.googletagmanager.com https://www.google-analytics.com; connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com; frame-ancestors 'self';",
};

const REDIRECTS = new Map([
  ['/index.html', '/'],
  ['/privacy', '/privacy-policy/'],
  ['/privacy/', '/privacy-policy/'],
  ['/cookie-policy', '/privacy-policy/'],
  ['/cookie-policy/', '/privacy-policy/'],
  ['/terms-of-service', '/terms/'],
  ['/terms-of-service/', '/terms/'],
  ['/terms-and-conditions', '/terms/'],
  ['/terms-and-conditions/', '/terms/'],
]);

const server = http.createServer((req, res) => {
  const rawUrl = req.url || '/';
  const [urlPathRaw, queryPart] = rawUrl.split('?');
  const qs = queryPart ? `?${queryPart}` : '';

  if (REDIRECTS.has(urlPathRaw)) {
    res.writeHead(308, { ...SECURITY_HEADERS, Location: `${REDIRECTS.get(urlPathRaw)}${qs}` });
    res.end();
    return;
  }

  // Lowercase redirect for uppercase URLs (excluding asset hashes)
  if (!urlPathRaw.startsWith('/assets/') && urlPathRaw !== urlPathRaw.toLowerCase()) {
    res.writeHead(308, { ...SECURITY_HEADERS, Location: `${urlPathRaw.toLowerCase()}${qs}` });
    res.end();
    return;
  }

  // Redirect non-trailing-slash directory routes (e.g. /bunk-calculator -> /bunk-calculator/)
  if (urlPathRaw !== '/' && !urlPathRaw.endsWith('/') && !path.extname(urlPathRaw)) {
    const targetDirIndex = path.join(DIST_DIR, urlPathRaw.replace(/^\/+/, ''), 'index.html');
    if (fs.existsSync(targetDirIndex)) {
      res.writeHead(308, { ...SECURITY_HEADERS, Location: `${urlPathRaw}/${qs}` });
      res.end();
      return;
    }
  }

  let filePath = path.join(DIST_DIR, urlPathRaw);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    const notFoundPath = path.join(DIST_DIR, '404.html');
    if (fs.existsSync(notFoundPath)) {
      res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/html; charset=utf-8' });
      fs.createReadStream(notFoundPath).pipe(res);
    } else {
      res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
    }
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const isImmutable =
    urlPathRaw.startsWith('/assets/') ||
    urlPathRaw.startsWith('/illustrations/') ||
    urlPathRaw.startsWith('/og/');

  const cacheHeader = isImmutable
    ? 'public, max-age=31536000, immutable'
    : 'public, max-age=0, must-revalidate';

  res.writeHead(200, {
    ...SECURITY_HEADERS,
    'Cache-Control': cacheHeader,
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`AttendancePulse server running at http://127.0.0.1:${PORT}/`);
});
