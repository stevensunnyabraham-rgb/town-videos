import * as THREE from 'three';

const W = 1080, H = 1920, FPS = 30;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);
const comp = document.createElement('canvas');
comp.width = W; comp.height = H;
const ctx = comp.getContext('2d');

// ---------- utils ----------
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeIn = t => t * t * t;
const back = t => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };

// cel shading: 3 hard tones
const grad = new THREE.DataTexture(new Uint8Array([110, 185, 255]), 3, 1, THREE.RedFormat);
grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
const matCache = {};
function lam(c, extra = {}) {
  const simple = Object.keys(extra).length === 0;
  const k = typeof c === 'string' ? c : String(c);
  if (simple && matCache[k]) return matCache[k];
  const m = new THREE.MeshToonMaterial({ color: c, gradientMap: grad, ...extra });
  if (simple) matCache[k] = m; return m;
}
const INK = new THREE.MeshBasicMaterial({ color: 0x15151c, side: THREE.BackSide });
const OUT = 0.055;
function addOutline(mesh, t = OUT) {
  mesh.geometry.computeBoundingBox(); const b = mesh.geometry.boundingBox; const s = new THREE.Vector3(); b.getSize(s);
  const o = new THREE.Mesh(mesh.geometry, INK);
  o.scale.set((s.x + 2 * t) / Math.max(s.x, 1e-3), (s.y + 2 * t) / Math.max(s.y, 1e-3), (s.z + 2 * t) / Math.max(s.z, 1e-3));
  const c = new THREE.Vector3(); b.getCenter(c); o.position.copy(c).multiply(new THREE.Vector3(1 - o.scale.x, 1 - o.scale.y, 1 - o.scale.z));
  mesh.add(o); return mesh;
}
function box(w, h, d, mat, cast = true, t = OUT) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.castShadow = cast; m.receiveShadow = true;
  if (t > 0) addOutline(m, t); return m;
}
function mesh(geo, mat, t = OUT) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; if (t > 0) addOutline(m, t); return m; }
function canvasTex(w, h, draw, smooth = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (!smooth) t.magFilter = THREE.NearestFilter; return t; }
function labelTex(lines, bg, fg, w = 512, h = 256, size = 80, border = '#111') {
  return canvasTex(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineWidth = 12; g.strokeStyle = border; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = fg; g.font = `900 ${size}px Cap`; g.textAlign = 'center'; g.textBaseline = 'middle';
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.1));
  });
}
function labelBox(w, h, d, lines, bg, fg, size) {
  const m = lam(bg); const f = new THREE.MeshToonMaterial({ map: labelTex(lines, bg, fg, 512, Math.round(512 * h / w), size), gradientMap: grad });
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [m, m, m, m, f, m]); b.castShadow = true; addOutline(b); return b;
}

// ---------- faces ----------
const faceCache = {};
function faceTex(skin, expr, acc = '', lashes = false, open = false) {
  const key = [skin, expr, acc, lashes, open].join('|'); if (faceCache[key]) return faceCache[key];
  const t = canvasTex(256, 256, (g) => {
    g.fillStyle = skin; g.fillRect(0, 0, 256, 256);
    g.lineCap = 'round'; g.lineJoin = 'round';
    const big = expr === 'shock' ? 1.25 : 1;
    const lid = (expr === 'smug' || expr === 'flat') ? 0.45 : 0;
    const eye = (x, y) => {
      g.save(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, y, 25 * big, 30 * big, 0, 0, 7); g.fill();
      g.lineWidth = 7; g.strokeStyle = '#15151c'; g.stroke();
      g.clip();
      const px = expr === 'side' ? 8 : 2;
      g.fillStyle = '#2b1d14'; g.beginPath(); g.arc(x + px, y + 4, 15 * big, 0, 7); g.fill();
      g.fillStyle = '#0b0b0f'; g.beginPath(); g.arc(x + px, y + 4, 8 * big, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x + px + 6, y - 3, 5, 0, 7); g.fill();
      if (lid) { g.fillStyle = skin; g.fillRect(x - 40, y - 45, 80, 45 * lid + 20); g.strokeStyle = '#15151c'; g.lineWidth = 7; g.beginPath(); g.moveTo(x - 26, y - 25 + 45 * lid); g.lineTo(x + 26, y - 25 + 45 * lid); g.stroke(); }
      g.restore();
      if (lashes) { g.strokeStyle = '#15151c'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + 18, y - 24); g.lineTo(x + 30, y - 34); g.moveTo(x + 6, y - 30); g.lineTo(x + 12, y - 42); g.stroke(); }
    };
    eye(84, 120); eye(172, 120);
    g.strokeStyle = '#2a1b12'; g.lineWidth = 13;
    const brow = (x1, y1, x2, y2) => { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
    if (expr === 'worried' || expr === 'nervous') { brow(58, 80, 102, 66); brow(198, 80, 154, 66); }
    else if (expr === 'angry' || expr === 'flat') { brow(58, 70, 104, 84); brow(198, 70, 152, 84); }
    else if (expr === 'confused') { brow(58, 82, 104, 76); brow(152, 62, 198, 74); }
    else if (expr === 'shock') { brow(58, 58, 104, 50); brow(152, 50, 198, 58); }
    else { brow(60, 80, 104, 74); brow(152, 74, 196, 80); }
    if (lashes || expr === 'smile' || expr === 'love') { g.fillStyle = 'rgba(255,110,130,0.35)'; g.beginPath(); g.ellipse(52, 172, 20, 12, 0, 0, 7); g.ellipse(204, 172, 20, 12, 0, 0, 7); g.fill(); }
    g.strokeStyle = '#15151c'; g.lineWidth = 9;
    g.beginPath();
    if (open) { g.fillStyle = '#4a0f18'; g.beginPath(); g.ellipse(128, 198, 26, expr === 'shock' ? 30 : 20, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e25563'; g.beginPath(); g.ellipse(128, 210, 14, 7, 0, 0, 7); g.fill(); }
    else if (expr === 'smile' || expr === 'love') { g.fillStyle = '#7a1f2b'; g.moveTo(92, 182); g.quadraticCurveTo(128, 232, 164, 182); g.closePath(); g.fill(); g.stroke(); }
    else if (expr === 'worried') { g.arc(128, 222, 28, Math.PI + 0.5, -0.5); g.stroke(); }
    else if (expr === 'nervous') { g.moveTo(92, 200); for (let i = 0; i < 6; i++) g.lineTo(98 + i * 12, i % 2 ? 196 : 206); g.stroke(); g.fillStyle = '#7fd3ff'; g.beginPath(); g.ellipse(222, 64, 11, 18, 0, 0, 7); g.fill(); g.strokeStyle = '#15151c'; g.lineWidth = 4; g.stroke(); }
    else if (expr === 'shock') { g.fillStyle = '#4a0f18'; g.ellipse(128, 200, 20, 28, 0, 0, 7); g.fill(); g.stroke(); }
    else if (expr === 'confused') { g.moveTo(98, 200); g.quadraticCurveTo(128, 186, 162, 204); g.stroke(); }
    else if (expr === 'smug') { g.moveTo(96, 194); g.quadraticCurveTo(140, 210, 170, 180); g.stroke(); }
    else if (expr === 'angry' || expr === 'flat') { g.moveTo(100, 200); g.lineTo(156, 200); g.stroke(); }
    else { g.moveTo(102, 196); g.quadraticCurveTo(128, 206, 154, 196); g.stroke(); }
    if (acc === 'glasses') { g.strokeStyle = '#222'; g.lineWidth = 9; g.beginPath(); g.arc(84, 120, 38, 0, 7); g.moveTo(210, 120); g.arc(172, 120, 38, 0, 7); g.moveTo(122, 114); g.lineTo(134, 114); g.stroke(); }
    if (acc === 'shades') { g.fillStyle = '#111'; g.beginPath(); g.roundRect(44, 92, 80, 54, 12); g.roundRect(132, 92, 80, 54, 12); g.fill(); g.fillRect(120, 104, 16, 8); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(56, 100, 14, 10); g.fillRect(144, 100, 14, 10); }
    if (acc === 'beard') { g.fillStyle = '#3b2414'; g.beginPath(); g.moveTo(40, 160); g.quadraticCurveTo(128, 280, 216, 160); g.lineTo(216, 256); g.lineTo(40, 256); g.fill(); g.strokeStyle = '#15151c'; g.lineWidth = 8; g.beginPath(); g.moveTo(102, 196); g.quadraticCurveTo(128, 206, 154, 196); g.stroke(); }
  });
  faceCache[key] = t; return t;
}

// ---------- characters ----------
function makeNose(skinM, w = 0.2, h = 0.24) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), skinM); m.castShadow = true;
  const o = new THREE.Mesh(m.geometry, INK); g.add(m, o);
  const tip = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), lam('#e98a7a')); const tipO = new THREE.Object3D(); tipO.scale.set(1,1,1); g.add(tip, tipO);
  g.setLen = (L) => {
    L = Math.max(0.2, L);
    m.scale.set(w, h, L); m.position.z = L / 2; o.scale.set(w + 0.07, h + 0.07, L + 0.07); o.position.z = L / 2;
    const tl = Math.min(0.12, L * 0.3); tip.scale.set(w * 1.15, h * 1.1, tl); tip.position.z = L - tl / 2; 
    g.len = L;
  };
  g.setLen(0.2); return g;
}
function makeChar(o = {}) {
  const skin = o.skin || '#f2c9a0';
  const shirt = lam(o.shirt || '#3b82f6'), pants = lam(o.pants || '#334155'), skinM = lam(skin), hairM = lam(o.hair || '#3b2414');
  const shoeM = lam(o.shoes || '#1f1f24');
  const g = new THREE.Group();
  const legL = new THREE.Group(), legR = new THREE.Group();
  [legL, legR].forEach((L, i) => {
    L.position.set(i ? 0.29 : -0.29, 1.2, 0);
    const m = box(0.55, 1.05, 0.6, pants); m.position.y = -0.52; L.add(m);
    const sh = box(0.6, 0.26, 0.78, shoeM); sh.position.set(0, -1.08, 0.08); L.add(sh);
    g.add(L);
  });
  const torso = box(1.2, 1.25, 0.66, shirt); torso.position.y = 1.82; g.add(torso);
  const belt = box(1.24, 0.16, 0.7, lam(o.belt || '#2a1d14'), false, 0.03); belt.position.y = 1.25; g.add(belt);
  const collar = box(0.7, 0.14, 0.12, lam(o.collar || '#f8fafc'), false, 0.03); collar.position.set(0, 2.38, 0.33); g.add(collar);
  if (o.jacket) { [-1, 1].forEach(s => { const p = box(0.42, 1.22, 0.08, lam(o.jacket), false, 0.03); p.position.set(0.38 * s, 1.83, 0.36); g.add(p); }); }
  if (o.tie) { const t = box(0.2, 0.85, 0.06, lam(o.tie), false, 0.03); t.position.set(0, 1.9, 0.37); g.add(t); }
  if (o.logo) { const l = box(0.42, 0.42, 0.05, lam(o.logo), false, 0.03); l.position.set(0.25, 2.0, 0.35); g.add(l); }
  if (o.dress) { const d = box(1.5, 1.0, 0.95, lam(o.dress)); d.position.y = 0.95; g.add(d); }
  if (o.coat) { const c = box(1.28, 0.8, 0.74, lam(o.coat)); c.position.y = 0.92; g.add(c); }
  const armL = new THREE.Group(), armR = new THREE.Group();
  [armL, armR].forEach((A, i) => {
    A.position.set(i ? 0.83 : -0.83, 2.38, 0);
    const m = box(0.44, 1.0, 0.52, o.sleeves === 'short' ? shirt : (o.jacket ? lam(o.jacket) : shirt)); m.position.y = -0.42; A.add(m);
    if (o.sleeves === 'short') { const fa = box(0.4, 0.5, 0.46, skinM); fa.position.y = -1.0; A.add(fa); }
    const hnd = box(0.42, 0.3, 0.48, skinM); hnd.position.y = -1.08; A.add(hnd);
    g.add(A);
  });
  const head = new THREE.Group(); head.position.y = 2.45; g.add(head);
  let curExpr = o.expr || 'neutral', curAcc = o.acc || '', mouthOpen = false;
  const faceMat = new THREE.MeshToonMaterial({ map: faceTex(skin, curExpr, curAcc, !!o.lashes), gradientMap: grad });
  const hm = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.05, 1.05), [skinM, skinM, skinM, skinM, faceMat, skinM]);
  hm.castShadow = true; hm.position.y = 0.56; addOutline(hm, 0.06); head.add(hm);
  [-1, 1].forEach(s => { const e = box(0.12, 0.3, 0.22, skinM, false, 0.035); e.position.set(0.58 * s, 0.55, 0); head.add(e); });
  const nose = makeNose(skinM); nose.position.set(0, 0.48, 0.525); head.add(nose);
  if (o.cap) {
    const cm = lam(o.cap); const c = box(1.12, 0.32, 1.12, cm); c.position.y = 1.18; head.add(c);
    const brim = box(1.1, 0.1, 0.5, cm); brim.position.set(0, 1.06, 0.72); head.add(brim);
  } else if (o.helmet) {
    const hm2 = box(1.22, 0.62, 1.22, lam(o.helmet)); hm2.position.y = 1.15; head.add(hm2);
  } else if (!o.bald) {
    const h = box(1.13, 0.32, 1.13, hairM); h.position.y = 1.17; head.add(h);
    const fr = box(1.13, 0.2, 0.16, hairM, false, 0.035); fr.position.set(0, 0.98, 0.5); head.add(fr);
    const hb = box(1.13, o.long ? 1.3 : 0.62, 0.3, hairM); hb.position.set(0, o.long ? 0.55 : 0.82, -0.45); head.add(hb);
    [-1, 1].forEach(s => { const sd = box(0.14, o.long ? 1.2 : 0.42, o.long ? 0.95 : 0.6, hairM, false, 0.035); sd.position.set(0.58 * s, o.long ? 0.5 : 0.9, -0.15); head.add(sd); });
    if (o.bun) { const b = box(0.55, 0.45, 0.55, hairM); b.position.set(0, 1.5, -0.2); head.add(b); }
    if (o.quiff) { const q = box(0.8, 0.3, 0.5, hairM); q.position.set(0, 1.42, 0.22); q.rotation.x = -0.3; head.add(q); }
  }
  if (o.bow) { const b = box(0.5, 0.22, 0.14, lam(o.bow), false, 0.03); b.position.set(0, 2.42, 0.38); g.add(b); }
  if (o.scale) g.scale.setScalar(o.scale);
  const api = {
    g, head, armL, armR, legL, legR, faceMat, skin, nose, torso, spk: o.spk || null,
    setExpr(e, acc = o.acc || '') { curExpr = e; curAcc = acc; faceMat.map = faceTex(skin, e, acc, !!o.lashes, mouthOpen); faceMat.needsUpdate = true; },
    setMouth(op) { if (op === mouthOpen) return; mouthOpen = op; faceMat.map = faceTex(skin, curExpr, curAcc, !!o.lashes, op); faceMat.needsUpdate = true; },
    walk(t, amp = 0.6) { const s = Math.sin(t * 9); legL.rotation.x = s * amp; legR.rotation.x = -s * amp; armL.rotation.x = -s * amp; armR.rotation.x = s * amp; g.position.y = Math.abs(Math.cos(t * 9)) * 0.08; },
  };
  CHARS.push(api); return api;
}
let CHARS = []; // characters built for the current shot; tail.js flaps the mouth of any whose .spk is speaking

// ---------- houses ----------
const WALLS = ['#f4a261', '#e76f51', '#90be6d', '#f9c74f', '#a3c4f3', '#ffadad', '#cdb4db', '#f1faee'];
const ROOFS = ['#9d0208', '#264653', '#6a4c93', '#3d405b', '#bc4749'];
const texCache = {};
function floorTex(wall, night) {
  const k = wall + night; if (texCache[k]) return texCache[k];
  const mk = (emissive) => canvasTex(256, 128, (g) => {
    g.fillStyle = emissive ? '#000' : wall; g.fillRect(0, 0, 256, 128);
    if (!emissive) { g.fillStyle = 'rgba(0,0,0,0.10)'; for (let y = 8; y < 120; y += 16) g.fillRect(0, y, 256, 2); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, 120, 256, 8); }
    [[30, 30], [146, 30]].forEach(([x, y], i) => {
      if (emissive) { g.fillStyle = (i + wall.length) % 3 ? '#ffd166' : '#000'; g.fillRect(x + 8, y + 8, 64, 48); return; }
      g.fillStyle = '#15151c'; g.fillRect(x - 4, y - 4, 88, 72);
      g.fillStyle = '#fff'; g.fillRect(x, y, 80, 64);
      g.fillStyle = night ? '#3a4a6b' : '#8fd3f7'; g.fillRect(x + 7, y + 7, 66, 50);
      g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.moveTo(x + 12, y + 50); g.lineTo(x + 34, y + 12); g.lineTo(x + 44, y + 12); g.lineTo(x + 22, y + 50); g.fill();
      g.fillStyle = '#fff'; g.fillRect(x + 37, y + 7, 6, 50);
      g.fillStyle = '#15151c'; g.fillRect(x - 8, y + 66, 96, 8);
    });
  });
  texCache[k] = { map: mk(false), em: night ? mk(true) : null }; return texCache[k];
}
const FH = 2.6, FW = 5;
function makeHouse(o = {}) {
  const wall = o.wall || WALLS[0], night = !!o.night;
  const tx = floorTex(wall, night);
  const side = new THREE.MeshToonMaterial({ map: tx.map, gradientMap: grad, emissive: night ? 0xffffff : 0x000000, emissiveMap: tx.em, emissiveIntensity: night ? 1 : 0 });
  const plain = lam(wall);
  const mats = [side, side, plain, plain, side, side];
  const geo = new THREE.BoxGeometry(FW, FH, FW);
  const g = new THREE.Group(); const floors = [];
  const roof = mesh(new THREE.ConeGeometry(FW * 0.78, 2.4, 4), lam(o.roof || ROOFS[0]), 0.08);
  roof.rotation.y = Math.PI / 4; g.add(roof);
  const door = box(1.2, 1.9, 0.12, lam('#6b3e26'), false, 0.05); door.position.set(0, 0.95, FW / 2 + 0.05); g.add(door);
  const api = {
    g, floors,
    set(n) {
      const full = Math.floor(n), frac = n - full; const need = full + (frac > 0 ? 1 : 0);
      while (floors.length < need) { const m = new THREE.Mesh(geo, mats); m.castShadow = floors.length < 12; m.receiveShadow = true; addOutline(m, 0.07); g.add(m); floors.push(m); }
      let y = 0;
      floors.forEach((m, i) => {
        if (i < full) { m.visible = true; m.scale.set(1, 1, 1); m.position.y = y + FH / 2; y += FH; }
        else if (i === full && frac > 0) { const s = Math.max(0.001, back(frac)); m.visible = true; m.scale.set(1, s, 1); m.position.y = y + FH * s / 2; y += FH * s; }
        else m.visible = false;
      });
      roof.position.y = y + 1.2; api.top = y;
    }, top: 0,
  };
  api.set(o.floors || 1);
  return api;
}

// ---------- world ----------
function world(o = {}) {
  const scene = new THREE.Scene();
  const night = !!o.night;
  scene.background = new THREE.Color(o.sky || (night ? '#0b1640' : '#7cc6ff'));
  scene.fog = new THREE.Fog(scene.background, o.fogNear ?? 70, o.fogFar ?? 240);
  scene.add(new THREE.HemisphereLight(night ? 0x6677cc : 0xffffff, night ? 0x111133 : 0x99aa88, night ? 0.8 : 0.95));
  const sun = new THREE.DirectionalLight(night ? 0x9fb4ff : 0xfff4e0, night ? 0.9 : 1.6);
  sun.position.set(30, 60, 40); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera; sc.left = -50; sc.right = 50; sc.top = 50; sc.bottom = -50; sc.far = 200; sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.06;
  scene.add(sun);
  if (!o.noGround) {
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), lam(night ? '#2d5a3a' : '#6cc26a')); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
    const r = new THREE.Mesh(new THREE.PlaneGeometry(600, 7), lam(night ? '#2b2f3a' : '#4b5060')); r.rotation.x = -Math.PI / 2; r.position.set(0, 0.02, 6.5); r.receiveShadow = true; scene.add(r);
    [3.0, 10.0].forEach(z => { const c = new THREE.Mesh(new THREE.PlaneGeometry(600, 0.3), lam('#d6d3d1')); c.rotation.x = -Math.PI / 2; c.position.set(0, 0.03, z); scene.add(c); });
    for (let x = -280; x < 280; x += 6) { const l = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.35), lam('#f5f5f5')); l.rotation.x = -Math.PI / 2; l.position.set(x, 0.03, 6.5); scene.add(l); }
  }
  return { scene, sun, night };
}
function town(S, o = {}) {
  const r = rng(o.seed || 3); const hs = [];
  (o.rows || [[0, 4]]).forEach(([z, count], ri) => {
    for (let i = 0; i < count; i++) {
      const x = (i - (count - 1) / 2) * (o.spacing || 9) + (ri % 2) * 4.5;
      if (o.skip && o.skip(x, z)) continue;
      const h = makeHouse({ wall: WALLS[Math.floor(r() * WALLS.length)], roof: ROOFS[Math.floor(r() * ROOFS.length)], night: S.night, floors: 1 });
      h.base = (o.minF || 1) + Math.floor(r() * ((o.maxF || 3) - (o.minF || 1) + 1));
      h.off = r(); h.set(h.base); h.g.position.set(x, 0, z); S.scene.add(h.g); hs.push(h);
    }
  });
  return hs;
}
function cloud(S, x, y, z, s = 1) {
  const g = new THREE.Group(); const m = lam('#ffffff', { emissive: 0x777777 });
  [[0, 0, 0, 8, 3, 5], [4, 1, 0, 6, 4, 5], [-4, 0.5, 1, 5, 3, 4], [1, 2, 0, 5, 3, 4]].forEach(([a, b, c, w, h, d]) => { const bx = box(w, h, d, m, false, 0.12); bx.position.set(a, b, c); g.add(bx); });
  g.position.set(x, y, z); g.scale.setScalar(s); S.scene.add(g); return g;
}
function room(S, w = 10, d = 10, h = 6, wall = '#fde68a', floor = '#b45309', o = {}) {
  const g = new THREE.Group(); const wm = lam(wall);
  const f = box(w, 0.2, d, lam(floor), false, 0); f.receiveShadow = true; g.add(f);
  const b = box(w, h, 0.2, wm, false, 0); b.position.set(0, h / 2, -d / 2); g.add(b);
  [-1, 1].forEach(s => { const sd = box(0.2, h, d, wm, false, 0); sd.position.set(s * w / 2, h / 2, 0); g.add(sd); });
  if (!o.noCeil) { const c = box(w, 0.2, d, lam(o.ceil || '#f8fafc'), false, 0); c.position.y = h; g.add(c); }
  const skirt = lam('#ffffff');
  [[0, -d / 2 + 0.15, w, 0.1], [-w / 2 + 0.15, 0, 0.1, d], [w / 2 - 0.15, 0, 0.1, d]].forEach(([x, z, ww, dd]) => { const s = box(ww, 0.35, dd, skirt, false, 0.03); s.position.set(x, 0.27, z); g.add(s); });
  const pl = new THREE.PointLight(0xfff0d0, o.light ?? 22, 40, 1.3); pl.position.set(0, h - 1, 2); g.add(pl);
  S.scene.add(g); return g;
}
