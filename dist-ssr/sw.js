const CACHE_NAME = 'attendance-pulse-v3';
const OFFLINE_URLS = ['/', '/75-attendance-calculator/', '/bunk-calculator/', '/favicon.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(OFFLINE_URLS)).catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  // Never intercept crawl/discovery/static metadata files or API endpoints
  const pathname = reqUrl.pathname.toLowerCase();
  if (
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    pathname.startsWith('/sitemap-') ||
    pathname.startsWith('/llms') ||
    pathname.startsWith('/api/') ||
    /\.(xml|txt|webmanifest|json|ico)$/i.test(pathname)
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => {
        if (event.request.mode === 'navigate' && !/\.[a-z0-9]+$/i.test(pathname)) {
          return caches.match(event.request).then((cached) => cached || caches.match('/'));
        }
        return caches.match(event.request);
      })
  );
});
