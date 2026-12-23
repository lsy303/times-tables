// يعمل دون إنترنت. الصفحة من الشبكة أولًا حتى يصل التحديث، والباقي من الذاكرة
const C='times-tables-6',F=['./','index.html','manifest.webmanifest','icon-192.png','fonts/fonts.css','fonts/baloo-arabic.woff2','fonts/baloo-latin.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('times-tables-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.registration.scope))return;
 if(r.mode=='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',y)))}return x}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
