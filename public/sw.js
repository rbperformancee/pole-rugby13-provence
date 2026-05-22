// Service worker auto-destructeur.
// Ce projet n'utilise pas de service worker. Ce fichier existe uniquement
// pour neutraliser un ancien service worker resté enregistré sur
// localhost:3000 par un autre projet, qui servait du cache périmé.
// Au prochain contrôle de mise à jour, le navigateur installe ce script,
// qui se désinscrit, purge les caches et recharge les onglets ouverts.

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await self.registration.unregister();

      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));

      const clients = await self.clients.matchAll({ type: "window" });
      for (const client of clients) {
        client.navigate(client.url);
      }
    })(),
  );
});
