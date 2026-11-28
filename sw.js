// Çevrimdışı çalışma: ilk açılışta çekirdek dosyalar, sonra açılan her katman önbelleğe girer
const V='anatomi-v2';
const CORE=['./','index.html','manifest.webmanifest','hareket.json','icon-192.png','lib/three.module.js','lib/addons/controls/OrbitControls.js','lib/addons/loaders/GLTFLoader.js','lib/addons/libs/meshopt_decoder.module.js','lib/addons/utils/BufferGeometryUtils.js','m/iskelet.glb','m/kas.glb','m/organ.glb','m/damar.glb'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}return res})))});
