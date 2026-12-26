// offline copy: the app opens without internet; the sound of a lesson stays after its first use
const V='castle2-v9',CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png','../audio/c1.json','../audio/c2.json','../audio/c3A.json','../audio/c3B.json','../sync/config.js','../sync/sync.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('castle2-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;const own=u.origin===location.origin&&(u.href.startsWith(self.registration.scope)||u.pathname.includes('/audio/')||u.pathname.includes('/sync/')),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!own&&!font)return;
 const net=()=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(V).then(k=>k.put(e.request,c))}return r});
 if(u.pathname.includes('/audio/')||font)e.respondWith(caches.match(e.request).then(r=>r||net()));else e.respondWith(net().catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(u.pathname.includes('/sync/')?Response.error():caches.open(V).then(c=>c.match('index.html'))))))});
