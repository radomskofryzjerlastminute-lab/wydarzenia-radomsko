/* Service worker: aplikacja działa offline, a lista wydarzeń zawsze próbuje pobrać się świeża. */
const VERSION = 'v11-2026-12-24'; // zmień przy każdej zmianie plików aplikacji
const SHELL = ['./', 'dodaj.js', 'kotek.webp', 'index.html', 'styles.css?v=12', 'app.js?v=10', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'ikona.svg', 'favicon.svg', 'kawa-qr.png', 'qr-aplikacja.png', 'ikona-kafel.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('.mp4')) return;
  // events.json: najpierw sieć, w razie braku internetu – ostatnia zapisana kopia
  if (url.pathname.endsWith('events.json')) {
    e.respondWith(fetch(e.request).then(r => {
      const copy = r.clone(); caches.open(VERSION).then(c => c.put('events.json', copy)); return r;
    }).catch(() => caches.match('events.json')));
    return;
  }
  // reszta: z pamięci, w tle odświeżenie
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
