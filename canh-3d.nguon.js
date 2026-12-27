import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const hero = document.querySelector('.hero'), stage = document.querySelector('.stage');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const dark = () => matchMedia('(prefers-color-scheme:dark)').matches;

function rrect(w, h, r) {
  const s = new T.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
function block(w, h, r, d, b) {
  const g = new T.ExtrudeGeometry(rrect(w - 2 * b, h - 2 * b, r - b), { depth: d - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 5, curveSegments: 14 });
  g.translate(0, 0, -(d - 2 * b) / 2); return g;
}
function face(w, h, r) {
  const g = new T.ShapeGeometry(rrect(w, h, r), 14), p = g.attributes.position, u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
  return g;
}

function screenTexture(photo) {
  const c = document.createElement('canvas'), W = c.width = 640, H = c.height = 1340, x = c.getContext('2d');
  const F = '"Be Vietnam Pro",system-ui,sans-serif';
  x.fillStyle = '#1E3A8A'; x.fillRect(0, 0, W, H);
  const s = 900; x.drawImage(photo, W / 2 - s * .5, 60, s, s);
  x.fillStyle = '#17223d'; x.globalAlpha = .55; x.fillRect(0, 0, W, 62); x.globalAlpha = 1;
  let g = x.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, '#17223dee'); g.addColorStop(1, '#17223d00'); x.fillStyle = g; x.fillRect(0, 0, W, 260);
  g = x.createLinearGradient(0, 620, 0, 960); g.addColorStop(0, '#1E3A8A00'); g.addColorStop(1, '#1E3A8A'); x.fillStyle = g; x.fillRect(0, 620, W, 341);
  x.fillStyle = '#1E3A8A'; x.fillRect(0, 959, W, H);
  x.fillStyle = '#fff'; x.textAlign = 'center';
  x.font = `800 92px ${F}`; x.fillText('Duy Thanh', W / 2, 1005);
  x.font = `500 38px ${F}`; x.fillStyle = '#CFE0FF'; x.fillText('Sinh viên CNTT', W / 2, 1070); x.fillText('Đại học Hồng Đức', W / 2, 1120);
  x.fillStyle = '#F5C451'; x.beginPath(); x.roundRect(W / 2 - 170, 1166, 340, 88, 44); x.fill();
  x.fillStyle = '#1F2A44'; x.font = `700 36px ${F}`; x.fillText('Xem dự án', W / 2, 1223);
  x.fillStyle = '#0b1226'; x.beginPath(); x.roundRect(W / 2 - 90, 30, 180, 48, 24); x.fill();
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
}

async function main() {
  const r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1;
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 60);
  const pm = new T.PMREMGenerator(r); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .4;
  const sun = new T.DirectionalLight('#fff3df', 2.3); sun.position.set(4, 8, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 7; sun.shadow.normalBias = .03;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 24 }); scene.add(sun);
  const rim = new T.DirectionalLight('#8fb4ff', 1.4); rim.position.set(-6, 3, -4); scene.add(rim);

  const mat = (color, o = {}) => new T.MeshPhysicalMaterial({ color, roughness: .32, clearcoat: .45, clearcoatRoughness: .25, ...o });
  const add = (p, g, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; p.add(q); return q; };
  const world = new T.Group(); scene.add(world);

  // Bệ tròn hai tầng
  const disc = (R, h, e) => { const p = [new T.Vector2(0, h)]; for (let i = 0; i <= 8; i++) { const a = Math.PI / 2 * (1 - i / 8); p.push(new T.Vector2(R - e + Math.cos(a) * e, h - e + Math.sin(a) * e)); } for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 * i / 8; p.push(new T.Vector2(R - e + Math.cos(a) * e, e + Math.sin(a) * e)); } p.push(new T.Vector2(0, 0)); return new T.LatheGeometry(p.reverse(), 72); };
  const mBase = mat('#9cc2ff'), mTop = mat('#F5C451');
  add(world, disc(2.1, .3, .12), mBase, 0, -2.3); add(world, disc(1.32, .24, .1), mTop, 0, -2.0);

  // Điện thoại
  const phone = new T.Group(); phone.scale.setScalar(1.08); world.add(phone);
  add(phone, block(1.78, 3.62, .32, .26, .07), mat('#2459e8', { metalness: .35, roughness: .22 }));
  add(phone, face(1.7, 3.54, .28), new T.MeshStandardMaterial({ color: '#0b1226', roughness: .3 }), 0, 0, .1315).castShadow = false;
  const photo = document.querySelector('.avatar img'); await photo.decode().catch(() => {});
  await Promise.race([Promise.all([800, 500].map(w => document.fonts.load(`${w} 40px "Be Vietnam Pro"`, 'Duy Thanh Đại học'))), new Promise(f => setTimeout(f, 2500))]).catch(() => {});
  const scr = add(phone, face(1.6, 3.44, .24), new T.MeshBasicMaterial({ map: screenTexture(photo), toneMapped: false }), 0, 0, .134); scr.castShadow = scr.receiveShadow = false; scr.userData.go = '#du-an';
  add(phone, block(.06, .42, .03, .1, .02), mat('#1d49c4', { metalness: .4 }), .9, .6); add(phone, block(.06, .24, .03, .1, .02), mat('#1d49c4', { metalness: .4 }), -.9, .95);
  const cam3 = add(phone, block(.72, .72, .2, .12, .04), mat('#1d49c4', { metalness: .4 }), .42, 1.3, -.17); cam3.rotation.y = Math.PI;
  for (const [x, y] of [[.27, 1.45], [.57, 1.45], [.42, 1.17]]) { const l = add(phone, new T.CylinderGeometry(.12, .12, .06, 28), mat('#0b1226', { roughness: .08 }), x, y, -.25); l.rotation.x = Math.PI / 2; }

  // App bay quanh
  const ring = new T.Group(); ring.rotation.set(0, 0, -.16); world.add(ring);
  const links = [...document.querySelectorAll('.shelf a')], edge = ['#1f7a69', '#1b4f8f', '#2fa6d8', '#24304f', '#d2521c', '#2a3f8f', '#b23a34', '#8a5a2b'];
  const tG = block(.86, .86, .22, .24, .06), fG = face(.8, .8, .185), L = new T.TextureLoader();
  const tiles = links.map((a, i) => {
    const g = new T.Group(); ring.add(g);
    const b = add(g, tG, mat(edge[i % edge.length]));
    const t = L.load(a.querySelector('img').src, () => draw()); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
    const f = add(g, fG, new T.MeshPhysicalMaterial({ map: t, roughness: .35, clearcoat: .7, clearcoatRoughness: .15, envMapIntensity: .7 }), 0, 0, .1215); f.castShadow = false;
    b.userData.tile = f.userData.tile = g; g.userData = { a, i, name: a.textContent.trim(), k: 1 }; return g;
  });

  // Khối tròn màu thương hiệu
  const orbs = [['#ff9cbc', .4, 1.75, 1.9, -1.5], ['#7fe0bf', .3, -1.85, 2.05, -.9], ['#F5C451', .2, 1.9, -1.35, 1.0], ['#5b8dff', .15, -1.7, -1.3, 1.4]].map(([c, R, x, y, z], i) => { const o = add(world, new T.SphereGeometry(R, 40, 28), mat(c), x, y, z); o.userData = { y, i }; return o; });

  const theme = () => { mBase.color.set(dark() ? '#35528f' : '#a9caff'); scene.environmentIntensity = dark() ? .32 : .4; draw(); };
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', theme);

  let rot = .35, vel = 0, drag = null, moved = 0, mx = 0, my = 0, sx = 0, sy = 0, hot = null, turn = 0, time = 0, last = 0, on = true, ready = false;
  const el = r.domElement, tip = document.createElement('span'); tip.className = 'tip'; tip.hidden = true;
  el.setAttribute('aria-hidden', 'true'); stage.append(el, tip);
  const ray = new T.Raycaster(), v = new T.Vector2(), q = new T.Vector3(), targets = [scr, ...tiles.flatMap(t => t.children), ...phone.children.slice(0, 1)];
  const at = e => { const b = el.getBoundingClientRect(); v.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2); ray.setFromCamera(v, cam); return ray.intersectObjects(targets, false)[0]?.object; };
  el.addEventListener('pointerdown', e => { drag = e.clientX; moved = 0; vel = 0; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => {
    if (drag !== null) { const d = e.clientX - drag; drag = e.clientX; moved += Math.abs(d); rot += d * .008; vel = d * .008; turn += d * .006; if (still) draw(); return; }
    if (e.pointerType !== 'mouse') return;
    const o = at(e); hot = o?.userData.tile || null; el.style.cursor = hot || o === scr ? 'pointer' : 'grab'; if (still) draw();
  });
  const end = e => { if (drag !== null && moved < 7 && e.type === 'pointerup') { const o = at(e); (o?.userData.tile?.userData.a || (o === scr && document.querySelector('.hero a[href="#du-an"]')))?.click?.(); } drag = null; };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('pointerleave', () => { hot = null; });
  hero.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; } });

  function draw() {
    if (!ready) return;
    const p = Math.min(1, Math.max(0, scrollY / 700));
    world.rotation.set(.02 + sy * .22 + p * .25, sx * .4 + p * .7, 0);
    phone.rotation.set(-.04, -.3 + turn + Math.sin(time * .5) * .1, .035); phone.position.y = .22 + Math.sin(time * 1.1) * .05;
    tiles.forEach((g, i) => {
      const a = rot + i / tiles.length * Math.PI * 2, u = g.userData;
      g.position.set(Math.sin(a) * 1.95, .12 - Math.cos(a) * 1.62 + Math.sin(time * 1.3 + i) * .05, Math.cos(a) * 1.75);
      u.k += ((hot === g ? 1.22 : 1) - u.k) * .2; g.scale.setScalar(u.k);
      g.rotation.set(-.05, Math.sin(a) * .5 - world.rotation.y * .6, Math.sin(time * .8 + i) * .06 + .1);
    });
    orbs.forEach(o => { o.position.y = o.userData.y + Math.sin(time * .9 + o.userData.i * 2) * .09; });
    r.render(scene, cam);
    if (hot) { q.setFromMatrixPosition(hot.matrixWorld); q.y += .66; q.project(cam); tip.textContent = hot.userData.name; tip.style.transform = `translate(-50%,-100%) translate(${(q.x + 1) / 2 * el.clientWidth}px,${(1 - q.y) / 2 * el.clientHeight}px)`; }
    tip.hidden = !hot;
  }
  function frame(t) {
    if (!on) return; requestAnimationFrame(frame);
    const d = Math.min(.05, (t - last) / 1000 || 0); last = t; time += d;
    if (drag === null) { rot += d * (hot ? 0 : .22) + vel; vel *= .94; turn *= .975; }
    sx += (mx - sx) * .06; sy += (my - sy) * .06; draw();
  }
  function size() {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    r.setSize(w, h, false); cam.aspect = w / h;
    const need = Math.max(5 / 2, 4.75 / 2 / cam.aspect); cam.position.set(0, .85, need / Math.tan(cam.fov * Math.PI / 360) + 1.1); cam.lookAt(0, -.02, 0); cam.updateProjectionMatrix(); draw();
  }
  new ResizeObserver(size).observe(stage);
  await r.compileAsync(scene, cam); ready = true; size(); theme(); stage.classList.add('live');
  const run = y => { if (still) return; if (y && !on) { on = true; last = performance.now(); requestAnimationFrame(frame); } else if (!y) on = false; };
  let seen = true; on = false; run(true);
  new IntersectionObserver(x => { seen = x[0].isIntersecting; run(seen && !document.hidden); }).observe(stage);
  document.addEventListener('visibilitychange', () => run(seen && !document.hidden));
  el.addEventListener('webglcontextlost', () => { on = false; stage.classList.remove('live'); });
}
main().catch(() => stage.classList.remove('live'));
