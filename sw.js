// The Castle moved to /jeu/. This worker only cleans up after the old one and then removes itself.
const OLD=['castle2-v1','castle2-v2','castle2-v3','castle2-v4'];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(Promise.all(OLD.map(n=>caches.delete(n))).then(()=>self.registration.unregister())));
