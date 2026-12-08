// Caches the app so it opens offline. Always tries the network first (with a
// short timeout) so a new push shows up on the next online open.
const CACHE = 'tracker-cache-v1';
const FILES = ['./', './manifest.webmanifest', './icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  const key = req.mode === 'navigate' ? new URL('./', self.registration.scope).href : url.origin + url.pathname;

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const network = fetch(req.url, { cache: 'no-cache' }).then(async (res) => {
      if (res.ok) await cache.put(key, res.clone());
      return res;
    });
    e.waitUntil(network.catch(() => {}));
    try {
      const res = await Promise.race([network, new Promise((r) => setTimeout(r, 3000, null))]);
      if (res) return res;
    } catch (_) { /* offline */ }
    return (await cache.match(key)) || network;
  })());
});
