const CACHE_NAME = 'carnetdebord-cache-v8';
const SHELL_URL = './carnetdebord.html';
const PRECACHE_URLS = [
  SHELL_URL,
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      // La page principale est mise en cache en priorité et de façon
      // bloquante : sans elle, impossible d'ouvrir l'appli hors connexion.
      // Les autres fichiers (manifest, icônes) sont mis en cache "au mieux" :
      // l'échec d'un seul d'entre eux ne doit plus annuler tout le cache
      // (c'était le bug : cache.addAll() annulait tout si une seule icône
      // échouait, laissant l'appli sans aucune copie hors-ligne).
      cache.add(SHELL_URL).then(() =>
        Promise.allSettled(PRECACHE_URLS.map((url) => cache.add(url)))
      )
    ).catch(() => {})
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
        }).catch(() => caches.match(SHELL_URL));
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
