const V='os-b134ec2186',F=["./", "app.js", "atlas.js", "data.js", "film.js", "icon-180.png", "icon-512.png", "imgs.js", "index.html", "manifest.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('os-')&&x!==V&&x!=='os-polices').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const police=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!police)return;
 e.respondWith(caches.match(r,{ignoreSearch:!police}).then(m=>m||fetch(r).then(x=>{if(police){const y=x.clone();caches.open('os-polices').then(c=>c.put(r,y))}return x})))});
