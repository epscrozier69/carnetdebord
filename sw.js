const CACHE_NAME = 'carnetdebord-cache-v7';
const PRECACHE_URLS = [
  './carnetdebord.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (req.url.includes('script.google.com')) return;

  const isAppShell = req.mode === 'navigate' || req.destination === 'document';

  if (isAppShell) {
    // Page principale : on l'ouvre instantanément depuis le cache (même
    // sans réseau du tout), et on la rafraîchit en arrière-plan si possible.
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) {
          event.waitUntil(
            fetch(req, { cache: 'no-store' }).then((res) => {
              if (res && res.ok) return caches.open(CACHE_NAME).then((cache) => cache.put(req, res.clone()));
            }).catch(() => {})
          );
          return cached;
        }
        return fetch(req, { cache: 'no-store' }).then((res) => {
          if (res && res.ok) caches.open(CACHE_NAME).then((cache) => cache.put(req, res.clone()));
          return res;
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(req, { cache: 'no-store' }).then((res) => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req))
  );
});
