// Service worker : le site reste utilisable hors connexion (réseau d'abord, cache en secours)
const V='sadiya-v3',PRE=["./", "index.html", "css/style.css", "css/v3.css", "js/v3.js", "js/menu.js", "js/app.js", "manifest.webmanifest", "assets/logo.png", "assets/icon-192.png", "assets/img/assiette-sadiya.jpg", "assets/img/mafe.jpg", "assets/img/poulet-yassa.jpg", "assets/img/riz-au-boeuf.jpg", "assets/img/soupe-kandia.jpg", "assets/img/thieb-fruits-de-mer.jpg", "assets/img/thieboudjenn.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok&&res.status===200){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp)).catch(()=>{})}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
