const SHELL='gaoshu-shell-v11', MEDIA='gaoshu-media-v3';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==SHELL&&k!==MEDIA).map(k=>caches.delete(k)));await self.clients.claim();})());});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return;
  const u=new URL(req.url); if(u.origin!==location.origin)return;
  const isMedia=/\/(media6|media_workbook|media_textbook|assets)\//.test(u.pathname);
  if(isMedia){
    e.respondWith((async()=>{const c=await caches.open(MEDIA);const hit=await c.match(req,{ignoreVary:true});if(hit)return hit;
      const r=await fetch(req);if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone()).catch(()=>{});return r;})().catch(()=>caches.match(req)));
    return;
  }
  if(req.mode==='navigate'){
    e.respondWith((async()=>{const c=await caches.open(SHELL);try{const r=await fetch(req);if(r.ok)c.put(req,r.clone()).catch(()=>{});return r;}catch(err){const hit=await c.match(req,{ignoreVary:true});if(hit)return hit;throw err;}})());
    return;
  }
  e.respondWith((async()=>{const c=await caches.open(SHELL);const hit=await c.match(req,{ignoreVary:true});if(hit)return hit;const r=await fetch(req);if(r&&r.ok)c.put(req,r.clone()).catch(()=>{});return r;})().catch(()=>caches.match(req)));
});
