const V='dompetku-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['./','./index.html','./manifest.json']).catch(()=>{})).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
const own=r.url.startsWith(self.location.origin);
if(r.mode==='navigate'||(own&&/\/(index\.html|manifest\.json)?(\?.*)?$/.test(new URL(r.url).pathname+new URL(r.url).search))){
  // halaman utama: ambil versi terbaru dulu, pakai cache hanya jika offline
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('./index.html'))));return}
e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
const net=fetch(r).then(res=>{const u=r.url;if(res&&res.ok&&(own||u.includes('cdn.jsdelivr.net')||u.includes('cdnjs.cloudflare.com')||u.includes('tessdata'))){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>hit);
return hit||net}))});
