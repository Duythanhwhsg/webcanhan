// Có mạng: luôn lấy bản mới nhất. Mất mạng: dùng bản đã lưu. Video không lưu.
const C='tiem-17';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','app.js','app.css','logo.svg','bia-hieu.svg'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tiem-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||/\.(mp4|apk)$/.test(u.pathname))return;
 e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(q,{cache:'no-cache'});if(r.ok)c.put(q,r.clone());return r}catch{return await c.match(q,{ignoreSearch:true})||Response.error()}})())});
