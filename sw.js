/* Atlas — service worker.
   Copyright (c) 2026 henri421. Tous droits réservés. Voir LICENSE.

   Rôle unique : rendre l'application disponible hors ligne. Aucune donnée
   d'entraînement ne passe par ici : tout reste dans le stockage du navigateur. */

const CACHE = "atlas-v4";
const SHELL = ["./", "./index.html", "./manifest.webmanifest"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(SHELL))
      .catch(() => { /* un fichier manquant ne doit pas bloquer l'installation */ })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  /* Navigation : le réseau d'abord, pour qu'une nouvelle version déployée
     soit prise en compte dès la première ouverture en ligne. */
  if (req.mode === "navigate") {
    /* Seule l'application elle-même alimente la copie hors ligne, et seulement si la
       réponse est bonne : ouvrir l'archive v1, ou tomber sur une page d'erreur, écrasait
       sinon Atlas dans le cache. */
    const path = new URL(req.url).pathname, base = new URL("./", self.location).pathname;
    const isApp = path === base || path === base + "index.html";
    event.respondWith(
      fetch(req)
        .then(res => {
          if (isApp && res.ok && !res.redirected) {
            const copy = res.clone();
            event.waitUntil(caches.open(CACHE).then(c => c.put("./index.html", copy)));
          }
          return res;
        })
        .catch(() => caches.match("./index.html").then(hit => hit || caches.match("./")))
    );
    return;
  }

  /* Le reste : le cache d'abord, le réseau en secours. */
  event.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok && new URL(req.url).origin === self.location.origin) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }))
  );
});
