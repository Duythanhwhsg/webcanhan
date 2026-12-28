// Giữ app chạy được khi mất mạng. Có mạng thì luôn lấy trang mới nhất
const C='qlns-e05b6498b0',L=["index.html", "qrcode.min.js", "jsQR.js", "canh-3d.js", "canh-3d.jpg", "canh-3d-rong.jpg", "app-192.png", "app-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./',...L.slice(1)].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('qlns-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);const goc=new URL('./',location).pathname;if(q.method!=='GET'||u.pathname.startsWith(goc+'tai-app/')||u.pathname.startsWith(goc+'huong-dan/')||u.pathname.endsWith('/phien-ban.json'))return;
  if(q.mode==='navigate'){if(u.pathname!==goc&&u.pathname!==goc+'index.html')return;e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(q.url,{cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(6000)});if(r.ok)c.put('./',r.clone());return r}catch{return await c.match('./')||Response.error()}})());return}
  const nha=u.origin===location.origin&&u.pathname.startsWith(goc),chu=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!nha&&!chu)return;
  e.respondWith((async()=>{const c=await caches.open(C),co=await c.match(q);const moi=fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone());return r});if(co){e.waitUntil(moi.catch(()=>{}));return co}return moi})())});
