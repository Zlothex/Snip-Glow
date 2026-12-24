// Offline play: newest version from the network, saved copy without a connection
const C='snip-glow-4',LIB='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all([...F.map(u=>c.add(u).catch(()=>0)),fetch(LIB).then(r=>r.ok&&c.put(LIB,r)).catch(()=>0)])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&n.startsWith('snip-glow')).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.url===LIB){e.respondWith(caches.match(LIB).then(q=>q||fetch(r)));return}
 if(new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(q=>{if(q.ok){const b=q.clone();caches.open(C).then(c=>c.put(r,b))}return q}).catch(()=>caches.match(r,{ignoreSearch:true})))});
