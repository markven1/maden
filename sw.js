const CACHE="merkez-v4";
const FILES=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(
    ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))
  )).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const isPage=e.request.mode==="navigate"||e.request.destination==="document";
  if(isPage){
    /* önce ağ: güncelleme her zaman gelsin; çevrimdışıysa önbellek */
    e.respondWith(
      fetch(e.request).then(r=>{
        const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));
        return r;
      }).catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html")))
    );
  }else{
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
  }
});
