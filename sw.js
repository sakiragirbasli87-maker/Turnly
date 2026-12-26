const CACHE_PREFIX = 'turnly-';
const CACHE_NAME = CACHE_PREFIX + 'v2';
const NETWORK_TIMEOUT_MS = 4000;
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './logo.png',
  './fonts/inter-latin.woff2',
  './fonts/inter-latin-ext.woff2'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' })))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  // github.io alan adı diğer projelerle ortak: yalnızca Turnly önbelleklerini sil
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys
        .filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
        .map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Önce ağ (güncel sürüm), ağ yoksa veya yavaşsa önbellek (çevrimdışı)
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  const fromNetwork = (async () => {
    const response = await fetch(request.url, { cache: 'no-cache' });
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request.url, response.clone()).catch(() => {});
    }
    return response;
  })();
  event.waitUntil(fromNetwork.catch(() => {}));

  event.respondWith((async () => {
    const timeout = new Promise(resolve => setTimeout(resolve, NETWORK_TIMEOUT_MS));
    const fresh = await Promise.race([fromNetwork.catch(() => null), timeout]);
    if (fresh && fresh.ok) return fresh;

    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request.url, { ignoreSearch: request.mode === 'navigate' });
    return cached || fromNetwork;
  })());
});
