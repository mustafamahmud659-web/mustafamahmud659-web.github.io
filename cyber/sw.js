// offline copy of Cyber Base: newest version first, saved copy without internet
const V='cyberbase-v5',CORE=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','../sync/config.js','../sync/sync.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cyberbase-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;const own=u.href.startsWith(self.registration.scope)||(u.origin===location.origin&&u.pathname.includes('/sync/')),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!own&&!font)return;
 const net=()=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(V).then(k=>k.put(e.request,c))}return r}),old=()=>caches.match(e.request,{ignoreSearch:true});
 if(font)e.respondWith(old().then(r=>r||net()));else e.respondWith(Promise.race([net(),new Promise((_,j)=>setTimeout(j,4000))]).catch(()=>old().then(r=>r||(u.pathname.includes('/sync/')?Response.error():caches.open(V).then(c=>c.match('index.html'))))))});
