// Her yayında SURUM değişmeli. Önce internet, olmazsa kayıtlı kopya: bilgi eskimesin.
const SURUM='sn-4',D=['./','uygulama.css','uygulama.js','noktalar.js','manifest.webmanifest','kit/leaflet.js','kit/leaflet.css','yazi/rubik-latin.woff2','yazi/rubik-latin-ext.woff2','simge/pin.webp','simge/pin_buyuk.webp','simge/192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(SURUM).then(c=>c.addAll(D)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sn-')&&x!==SURUM).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(SURUM).then(c=>c.put(u.pathname,k))}return r}).catch(()=>caches.match(u.pathname).then(r=>r||caches.match('./'))))});
