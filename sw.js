// App chạy được khi mất mạng; có mạng thì luôn lấy trang mới nhất
const C = 'duythanh-7';
const L = ['./', 'canh-3d.js', 'icons/app/app-192.png', 'icons/app/logo-3d.webp', 'quan-ly-nhan-su/anh-chia-se.jpg', 'icons/3d/tiem-o-cam.jpg','icons/3d/cua-hang.jpg','icons/3d/engmate.jpg','icons/3d/giang-sinh.jpg','icons/3d/gu-nha.webp','icons/3d/gu-no.webp','icons/3d/gu-sen.webp','icons/3d/gu-tim.webp','icons/3d/ha-tang-mang.jpg','icons/3d/instagram.jpg','icons/3d/kn-android.webp','icons/3d/kn-cs.webp','icons/3d/kn-css.webp','icons/3d/kn-dammay.webp','icons/3d/kn-devsec.webp','icons/3d/kn-hoc.webp','icons/3d/kn-html.webp','icons/3d/kn-java.webp','icons/3d/kn-js.webp','icons/3d/kn-key.webp','icons/3d/kn-linux.webp','icons/3d/kn-mang.webp','icons/3d/kn-nhom.webp','icons/3d/kn-pdf.webp','icons/3d/kn-phim.webp','icons/3d/kn-python.webp','icons/3d/kn-songsong.webp','icons/3d/kn-swing.webp','icons/3d/kn-ts.webp','icons/3d/lan-chat.jpg','icons/3d/ma-tran.jpg','icons/3d/muc-du-an.jpg','icons/3d/muc-gioi-thieu.jpg','icons/3d/muc-hanh-trinh.jpg','icons/3d/muc-kenh.jpg','icons/3d/muc-ky-nang.jpg','icons/3d/muc-so-thich.jpg','icons/3d/ne-di.jpg','icons/3d/nha-giao.jpg','icons/3d/nhan-su.jpg','icons/3d/nhom-baomat.webp','icons/3d/nhom-code.webp','icons/3d/nhom-mang.webp','icons/3d/nhom-phim.webp','icons/3d/pettalk.jpg','icons/3d/st-cay.webp','icons/3d/st-game.webp','icons/3d/st-nhac.webp','icons/3d/st-ta.webp','icons/3d/st-truyen.webp','icons/3d/tin-tuc.jpg','icons/3d/tu-vi.jpg'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(L.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('duythanh-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
    const q = e.request, u = new URL(q.url), goc = new URL('./', location).pathname;
    if (q.method !== 'GET') return;
    if (q.mode === 'navigate') {
        if (u.pathname !== goc && u.pathname !== goc + 'index.html') return;
        e.respondWith((async () => {
            const c = await caches.open(C);
            try { const r = await fetch(goc, { cache: 'no-store', signal: AbortSignal.timeout(6000) }); if (r.ok) { c.put('./', r.clone()); return r; } throw 0; }
            catch { return await c.match('./') || Response.error(); }
        })());
        return;
    }
    const nha = u.origin === location.origin && (/^(icons\/|canh-3d\.js$|quan-ly-nhan-su\/anh-chia-se\.jpg$)/.test(u.pathname.slice(goc.length)) && u.pathname.startsWith(goc));
    const chu = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
    if (!nha && !chu) return;
    e.respondWith((async () => {
        const c = await caches.open(C), co = await c.match(q);
        const moi = fetch(q).then(r => { if (r.ok || r.type === 'opaque') c.put(q, r.clone()); return r; });
        if (co) { e.waitUntil(moi.catch(() => { })); return co; }
        return moi;
    })());
});
