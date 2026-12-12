// Face-to-face chess — offline support.
//
// RELEASE changes with every deploy: that makes phones notice a new version, install it
// and (from the page) reload at a quiet moment. VERSION names the cache of the big files;
// bump it only when the engine, font or icons change, so they are downloaded again.
const RELEASE = '2026-12-12.6';
const VERSION = 'v1';
const CACHE = 'ffchess-' + VERSION;
const PAGE = ['./', 'index.html', 'manifest.webmanifest'];   // re-fetched on every release
const ASSETS = [                                              // kept until VERSION changes
  'engine/stockfish-19-lite-single.js',
  'engine/stockfish-19-lite-single.wasm',
  'fonts/sora-latin.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png'
];
// 'no-cache' asks the server whether a file changed instead of trusting the browser's
// copy (GitHub Pages lets browsers keep one for 10 minutes).
const fresh = url => fetch(url, { cache: 'no-cache', credentials: 'same-origin' });

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(PAGE.map(async u => { const r = await fresh(u); if (r.ok) await c.put(u, r); }));
    for (const u of ASSETS) if (!(await c.match(u))) await c.add(u);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('ffchess-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // The page: network first (with a short timeout for weak signal), cache when offline.
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await Promise.race([
          fresh(req.url),
          new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 4000))
        ]);
        if (res.ok) cache.put('index.html', res.clone());
        return res;
      } catch (err) {
        return (await cache.match('index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
