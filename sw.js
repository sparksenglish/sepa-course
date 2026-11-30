/* SEPA Course: replacement service worker for the old address. It removes the old app files, unregisters itself and reloads the open
   pages (which then show the "moved" page). It does not touch localStorage or the recordings cache (sep-media-*). */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.filter(function (k) { return /^sep-(shell|static)-/.test(k); }).map(function (k) { return caches.delete(k); }));
    await self.registration.unregister();
    var cs = await self.clients.matchAll({ type: 'window' });
    cs.forEach(function (c) { try { c.navigate(c.url); } catch (err) {} });
  })());
});
self.addEventListener('fetch', function () { /* always the network */ });
