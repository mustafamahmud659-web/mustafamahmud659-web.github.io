// Cyber Base retired as a separate app on 2026-12-28: the full 62-lesson
// cybersecurity course now lives at /cyber/ in its place.
// This worker exists only to clean up after the old app: it deletes every
// old cache and unregisters itself, so no device keeps serving the old
// Cyber Base from cache. It never intercepts fetches.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try {
      var keys = await caches.keys();
      await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try {
      var cs = await self.clients.matchAll({ type: 'window' });
      cs.forEach(function (c) { if (c.url) c.navigate(c.url); });
    } catch (err) {}
  })());
});
