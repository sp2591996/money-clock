/* Money Quest service worker: lets the app open offline and be installed.
   The page is fetched fresh when online (so updates show up), and the cached copy is used offline. */
// The version here must match MQV in index.html (tools/check.js checks it). Bump both for every release:
// the page compares them to show its 'new version' bar, and a new name clears the old cache.
const CACHE = 'money-quest-v89';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Exchange rates: always live; the page keeps its own last good rate.
  if (url.hostname.endsWith('frankfurter.dev')) return;

  // Fonts: cache after the first load, so text looks right offline.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') c.put(req, res.clone());
      return res;
    }));
    return;
  }

  if (url.origin !== self.location.origin) return;

  // The page's version check reads sw.js straight from the network; never cache it.
  if (url.pathname.endsWith('/sw.js')) return;

  // The 3D view, its station list and the live map: the address carries the version, so a saved copy is always the right one.
  if (/\/((ride3d|stations|livemap|map)\.js|(vehicles|scenery)\/\w+\.glb)$/.test(url.pathname) && url.searchParams.has('v') && url.hostname !== 'localhost') {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }

  // The app itself: network first, cached copy when offline or when the network has not answered in 1.2 seconds.
  // cache: 'no-cache' makes the browser check the site for a newer copy instead of reusing its own HTTP cache.
  const saved = () => caches.match(req).then(hit => hit || caches.match(req, { ignoreSearch: true }));
  const live = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  });
  e.waitUntil(live.catch(() => {}));
  e.respondWith(Promise.race([live, new Promise(r => setTimeout(r, 1200)).then(saved).then(hit => hit || live)])
    .catch(() => saved().then(hit => hit || caches.match('index.html'))));
});

// Tapping a payment reminder opens (or focuses) the app.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
