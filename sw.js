// Çevrimdışı çalışma: sayfa ve veri önce ağdan (güncel kalsın), yoksa önbellekten; modeller ve kütüphaneler önbellekten
const V='anatomi-v5';
const CORE=['./','index.html','manifest.webmanifest','hareket.json','egz.js','icon-192.png','lib/three.module.js','lib/addons/controls/OrbitControls.js','lib/addons/loaders/GLTFLoader.js','lib/addons/libs/meshopt_decoder.module.js','lib/addons/utils/BufferGeometryUtils.js','m/iskelet.glb','m/kas.glb','m/organ.glb','m/damar.glb'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
const put=(req,res)=>{if(res.ok&&new URL(req.url).origin===location.origin){const cp=res.clone();caches.open(V).then(c=>c.put(req,cp))}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const fresh=r.mode==='navigate'||/\.(html|json|webmanifest)$/.test(u.pathname)||u.pathname.endsWith('/');
 if(fresh){e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>put(r,res)).catch(()=>caches.match(r).then(x=>x||caches.match('index.html'))));return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r).then(res=>put(r,res))))});
