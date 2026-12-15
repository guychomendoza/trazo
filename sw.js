// Offline cache for Trazo a escala.
// Bump VERSION on every release so phones pick up the new files.
const VERSION = 'trazo-v3';
const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'vendor/jspdf.umd.min.js',
  'fonts/archivo-latin-400-normal.woff2',
  'fonts/archivo-latin-500-normal.woff2',
  'fonts/archivo-latin-600-normal.woff2',
  'fonts/archivo-latin-700-normal.woff2',
  'fonts/archivo-latin-800-normal.woff2',
  'fonts/arimo-latin-400-normal.woff2',
  'fonts/arimo-latin-400-italic.woff2',
  'fonts/arimo-latin-700-normal.woff2',
  'fonts/arimo-latin-700-italic.woff2',
  'fonts/tinos-latin-400-normal.woff2',
  'fonts/tinos-latin-400-italic.woff2',
  'fonts/tinos-latin-700-normal.woff2',
  'fonts/tinos-latin-700-italic.woff2',
  'fonts/cousine-latin-400-normal.woff2',
  'fonts/cousine-latin-400-italic.woff2',
  'fonts/cousine-latin-700-normal.woff2',
  'fonts/cousine-latin-700-italic.woff2',
  'fonts/archivo-black-latin-400-normal.woff2',
  'fonts/anton-latin-400-normal.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Serve from cache first (works with no signal), refresh the cache in the background.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true }) ||
      (req.mode === 'navigate' ? await cache.match('index.html') : undefined);
    const net = fetch(req).then(res => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
