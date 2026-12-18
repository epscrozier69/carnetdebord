const CACHE_NAME = 'carnetdebord-cache-v37';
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
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('carnetdebord-') && k !== CACHE_NAME).map((k) => caches.delete(k))))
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
              if (!res || !res.ok) return;
              const forCache = res.clone();
              const forCompare = res.clone();
              // On compare l'ancien contenu en cache au nouveau : si une
              // vraie nouvelle version vient d'être mise en cache, on
              // prévient les pages ouvertes pour qu'elles puissent proposer
              // la mise à jour tout de suite, au lieu d'attendre que
              // l'appli soit fermée puis rouverte une deuxième fois.
              return Promise.all([
                caches.open(CACHE_NAME).then((cache) => cache.put(req, forCache)),
                cached.clone().text(),
                forCompare.text()
              ]).then(([, oldText, newText]) => {
                if (oldText !== newText) {
                  return self.clients.matchAll({ type: 'window' }).then((list) => {
                    list.forEach((c) => c.postMessage({ type: 'CDB_NEW_VERSION_READY' }));
                  });
                }
              });
            }).catch(() => {})
          );
          return cached;
        }
        return fetch(req, { cache: 'no-store' }).then((res) => {
          if (res && res.ok) caches.open(CACHE_NAME).then((cache) => cache.put(req, res.clone()));
          return res;
        }).catch(() =>
          // Repli ultime : si même la page elle-même n'est pas en cache (tout
          // premier lancement jamais ouvert en ligne, ou cache vidé par
          // Android), on renvoie toujours une vraie réponse — jamais "rien",
          // sinon Chrome affiche une erreur générique (ERR_FAILED, "Ce site
          // est inaccessible") au lieu d'un message compréhensible.
          caches.match(SHELL_URL).then((shell) => shell || new Response(
            '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>'
            + '<body style="font-family:sans-serif;padding:2rem;text-align:center;color:#1e293b;">'
            + '<h2>Hors connexion</h2>'
            + '<p>Cette application n\'a pas encore de copie hors-ligne enregistrée sur cet appareil.</p>'
            + '<p>Ouvrez-la une fois avec une connexion internet pour activer l\'utilisation hors-ligne.</p>'
            + '</body></html>',
            { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
          ))
        );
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
    }).catch(() => caches.match(req).then((cached) => cached || Response.error()))
  );
});
