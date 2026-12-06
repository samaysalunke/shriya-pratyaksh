/* Service worker: keeps the site opening with no connection.
   Bump VERSION whenever index.html or an asset changes. */
const VERSION = 'sp-v4';
const SHELL = [
  './', 'index.html', 'manifest.webmanifest',
  'fonts/rozha-one.woff2', 'fonts/mukta-400.woff2', 'fonts/mukta-500.woff2', 'fonts/mukta-700.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  /* Only this site's own files. Replies and the schedule go straight to the
     network; the page keeps its own copy of the schedule. */
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    /* Page: newest copy when online, saved copy when not. */
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put('index.html', copy)); return res; })
        .catch(() => caches.match('index.html'))
    );
    return;
  }
  /* Fonts and icons: saved copy first. */
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});
