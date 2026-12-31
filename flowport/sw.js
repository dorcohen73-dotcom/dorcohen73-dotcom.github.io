// newest first: the network when there is one, the last copy when there is not
const K="flowport";self.addEventListener("install",()=>self.skipWaiting());self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const c=r.clone();caches.open(K).then(q=>q.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
