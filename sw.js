const CACHE='beti-v2.1-1';
const SHELL=['./','./index.html','./mujer-afro.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('beti-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(async r=>{
      if(r.ok){try{const c=await caches.open(CACHE);await c.put('./index.html',r.clone())}catch{}}
      return r;
    }).catch(()=>caches.match('./index.html')));
  }else if(SHELL.some(p=>new URL(p,self.registration.scope).href===e.request.url)){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
  }
});
