// Duurve Bhavishya: always asks the network first, and uses the saved copy only when there is no internet.
const CACHE = 'duurve-bhavishya-v1', HOME = '/duurve-bhavishya/';
const SHELL = ['', 'look.css', 'astronomy.js', 'store.js', 'engine.js', 'bhavishya.js', 'jataka.js', 'i18n.js', 'why.js', 'solar.js', 'learn.js', 'duurve.png', 'duurve.gif', 'logo.webp', 'logo.png', 'fonts/anek.css',
  'fonts/anek-kannada-kannada-wght-normal.woff2', 'fonts/anek-kannada-latin-wght-normal.woff2', 'places/regions.csv', 'manifest.webmanifest', 'icons/icon-192.png'].map(f => HOME + f);
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('duurve-bhavishya-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(HOME)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && r.status === 200) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))) }
    return r;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? caches.match(HOME) : Response.error())));
});
