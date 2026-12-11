// Cada aplicativo mantém seu próprio cache, mesmo em um domínio compartilhado.
const PREFIX = 'pwa:' + encodeURIComponent(self.registration.scope) + ':';
const CACHE = PREFIX + 'atlas-imersivo-45-v3-ocr';
const CORE=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./assets/icons/icon-192.png','./assets/icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX) && k !== CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(url.origin!==self.location.origin){
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{})}return r}).catch(()=>caches.match(e.request, { cacheName: CACHE })));
  return;
 }
 e.respondWith(caches.match(e.request, { cacheName: CACHE }).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{})}return r}).catch(()=>e.request.mode==='navigate'?caches.match('./index.html', { cacheName: CACHE }):Response.error())));
});
