
// ================= Episode 14: Shoes choose destinations =================
// ---------- living shoes ----------
function shoeEyes(parent, y, z, s = 1) {
  const g = new THREE.Group(); g.position.set(0, y, z); g.scale.setScalar(s); parent.add(g);
  const eyes = [-1, 1].map(k => {
    const e = new THREE.Group(); e.position.set(0.15 * k, 0.1, 0); g.add(e);
    const w = box(0.22, 0.22, 0.07, lam('#ffffff'), false, 0.025); e.add(w);
    const p = box(0.1, 0.12, 0.03, lam('#111111'), false, 0); p.position.set(0, -0.01, 0.05); e.add(p);
    return { e, p };
  });
  const brows = [-1, 1].map(k => { const b = box(0.24, 0.06, 0.05, lam('#111111'), false, 0); b.position.set(0.15 * k, 0.27, 0.02); g.add(b); return b; });
  const shades = box(0.6, 0.16, 0.06, lam('#111111'), false, 0.02); shades.position.set(0, 0.12, 0.07); shades.visible = false; g.add(shades);
  const api = {
    eyeG: g,
    mood(m) {
      const k = { determined: 0.4, happy: -0.15, sleepy: 0, shock: -0.35, angry: 0.55, look: 0.1 }[m] ?? 0;
      brows.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = k * s; b.position.y = m === 'shock' ? 0.33 : 0.27; });
      eyes.forEach(({ e, p }) => { e.scale.set(1, m === 'sleepy' || m === 'happy' ? 0.22 : m === 'shock' ? 1.25 : 1, 1); p.visible = !(m === 'sleepy' || m === 'happy'); });
    },
    pupils(dx, dy = 0) { eyes.forEach(({ p }) => p.position.set(dx * 0.05, -0.01 + dy * 0.05, 0.05)); },
    shades(on) { shades.visible = on; eyes.forEach(({ e }) => e.visible = !on); },
  };
  api.mood('determined'); return api;
}
function liveShoes(c, col) { // give a character's worn shoes eyes
  const eyes = [c.legL, c.legR].map(L => { const sh = L.children[1]; if (col) sh.material = lam(col); return shoeEyes(sh, 0.13, 0.2, 1.15); });
  c.shoeMood = (m) => eyes.forEach(e => e.mood(m)); c.shoePupils = (dx, dy) => eyes.forEach(e => e.pupils(dx, dy)); c.shoeEyes = eyes;
  c.socks = (col2 = '#f8fafc') => [c.legL, c.legR].forEach(L => { const sh = L.children[1]; sh.material = lam(col2); sh.scale.set(0.92, 0.85, 0.8); eyes.forEach(e => e.eyeG.visible = false); });
  return c;
}
function makeShoe(col = '#7c2d12', o = {}) {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body); const m = lam(col);
  const sole = box(0.66, 0.12, 0.98, lam(o.sole || '#f8fafc'), true, 0.03); sole.position.y = 0.06; body.add(sole);
  const up = box(0.6, 0.34, 0.9, m); up.position.y = 0.29; body.add(up);
  const ank = box(0.6, 0.34, 0.4, m); ank.position.set(0, 0.6, -0.24); body.add(ank);
  for (let i = 0; i < 3; i++) { const l = box(0.38, 0.04, 0.06, lam('#ffffff'), false, 0.015); l.position.set(0, 0.47, 0.0 + i * 0.12); body.add(l); }
  const ey = shoeEyes(body, 0.5, 0.3, 0.95); if (o.mood) ey.mood(o.mood); if (o.shades) ey.shades(true);
  if (o.bag) { const b = box(0.36, 0.3, 0.22, lam(o.bag), false, 0.025); b.position.set(0, 0.88, -0.3); body.add(b); const h = box(0.2, 0.05, 0.05, lam('#111'), false, 0); h.position.set(0, 1.06, -0.3); body.add(h); }
  g.scale.setScalar(o.s || 1);
  return { g, body, ...ey };
}
function shoePair(col, o = {}) {
  const g = new THREE.Group(); const L = makeShoe(col, o), R = makeShoe(col, o); L.g.position.x = -0.38; R.g.position.x = 0.38; g.add(L.g, R.g);
  if (o.s) { L.g.scale.setScalar(1); R.g.scale.setScalar(1); g.scale.setScalar(o.s); }
  return {
    g, L, R,
    hop(lt, sp = 9, a = 1) { [L, R].forEach((s, i) => { const v = Math.sin(lt * sp + i * Math.PI); s.body.position.y = Math.max(0, v) * 0.28 * a; s.body.rotation.x = -Math.max(0, v) * 0.3 * a; s.body.position.z = v * 0.18 * a; }); },
    mood(m) { L.mood(m); R.mood(m); }, pupils(dx, dy) { L.pupils(dx, dy); R.pupils(dx, dy); },
  };
}
// a character being dragged by its own shoes: leans back, arms flail, legs march fast
function dragged(c, lt, i = 0, k = 1, sp = 1.6) {
  c.g.rotation.order = 'YXZ'; c.walk(lt * sp + i, 0.75);
  c.g.rotation.x = -0.28 * k + Math.sin(lt * 9 + i) * 0.03;
  c.armL.rotation.x = -1.9 + Math.sin(lt * 13 + i) * 0.5; c.armR.rotation.x = -1.7 - Math.sin(lt * 13 + i) * 0.5; c.armL.rotation.z = -0.3; c.armR.rotation.z = 0.3;
  c.head.rotation.x = -0.15;
}
// ---------- people ----------
function office(i, o = {}) {
  const c = makeChar({ shirt: '#f8fafc', jacket: ['#475569', '#334155', '#57534e', '#1e3a8a'][i % 4], tie: ['#ef4444', '#2563eb', '#16a34a', '#f59e0b'][i % 4], pants: ['#475569', '#334155', '#57534e', '#1e3a8a'][i % 4], hair: ['#111', '#78350f', '#d97706', '#3b2414'][i % 4], skin: ['#f1c27d', '#8d5a3b', '#e0ac69', '#c68642'][i % 4], long: i === 2, lashes: i === 2, expr: 'worried', spk: null, ...o });
  const bc = new THREE.Group(); const b = box(0.75, 0.55, 0.2, lam('#78350f')); bc.add(b); const h = box(0.3, 0.12, 0.1, lam('#3f2a1a'), false, 0.02); h.position.y = 0.33; bc.add(h);
  bc.position.set(0, -1.5, 0); c.armL.add(bc); c.case = bc; liveShoes(c, '#111827'); return c;
}
function runner(o = {}) {
  const c = makeChar({ shirt: '#f43f5e', sleeves: 'short', pants: '#1f2937', hair: '#111', long: true, lashes: true, skin: '#8d5a3b', expr: 'smile', spk: 'u', collar: '#fb7185', ...o });
  const hb = box(1.16, 0.16, 1.16, lam('#facc15'), false, 0.03); hb.position.y = 0.92; c.head.add(hb);
  const num = labelBox(0.6, 0.45, 0.04, ['14'], '#ffffff', '#111', 150); num.position.set(0, 1.85, 0.36); c.g.add(num);
  liveShoes(c, o.sockOnly ? null : '#a3e635'); return c;
}
function cobbler(o = {}) {
  const c = makeChar({ shirt: '#e2e8f0', pants: '#57534e', bald: true, skin: '#e0ac69', acc: 'glasses', expr: 'flat', spk: 'c', collar: '#cbd5e1', shoes: '#3f2a1a', ...o });
  const ap = box(1.28, 1.6, 0.07, lam('#92400e'), false, 0.03); ap.position.set(0, 1.42, 0.37); c.g.add(ap);
  const pk = box(0.6, 0.32, 0.04, lam('#78350f'), false, 0.02); pk.position.set(0, 1.2, 0.42); c.g.add(pk);
  [-1, 1].forEach(s => { const t = box(0.14, 1.25, 0.04, lam('#facc15'), false, 0.02); t.position.set(0.3 * s, 1.78, 0.43); c.g.add(t); for (let i = 0; i < 5; i++) { const m = box(0.07, 0.025, 0.02, lam('#111'), false, 0); m.position.set(0.3 * s - 0.03, 1.3 + i * 0.22, 0.455); c.g.add(m); } });
  const tn = box(1.1, 0.14, 0.2, lam('#facc15'), false, 0.02); tn.position.set(0, 2.42, 0.25); c.g.add(tn);
  const gm = lam('#e5e7eb');
  [-1, 1].forEach(s => { const t = box(0.2, 0.45, 0.7, gm, false, 0.03); t.position.set(0.55 * s, 0.85, -0.1); c.head.add(t); });
  const ms = box(0.62, 0.14, 0.12, gm, false, 0.025); ms.position.set(0, 0.34, 0.56); c.head.add(ms);
  const brows = [-1, 1].map(s => { const b = box(0.4, 0.13, 0.1, gm, false, 0.025); b.position.set(0.22 * s, 0.86, 0.56); c.head.add(b); return b; });
  c.brows = (k) => brows.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = (-0.15 + k * 0.45) * s; b.position.y = 0.86 + Math.max(0, k) * 0.08; });
  c.brows(0); return c;
}
function mayor(o = {}) {
  const c = makeChar({ shirt: '#f8fafc', jacket: '#1e3a8a', tie: '#dc2626', pants: '#1e3a8a', hair: '#d1d5db', skin: '#f2c9a0', expr: 'worried', spk: 'm', ...o });
  const hat = new THREE.Group(); const t = box(0.85, 0.85, 0.85, lam('#111111')); t.position.y = 0.42; hat.add(t); const br = box(1.35, 0.1, 1.35, lam('#111111')); hat.add(br); const bd = box(0.88, 0.16, 0.88, lam('#dc2626'), false, 0.02); bd.position.y = 0.16; hat.add(bd); hat.position.y = 1.3; c.head.add(hat); c.hat = hat;
  const sash = box(0.24, 1.4, 0.05, lam('#facc15'), false, 0.02); sash.position.set(0.05, 1.85, 0.4); sash.rotation.z = 0.62; c.g.add(sash);
  liveShoes(c, '#111111'); return c;
}
function baker(o = {}) {
  const c = makeChar({ shirt: '#f8fafc', pants: '#e5e7eb', skin: '#c68642', expr: 'smile', spk: null, hair: '#111', ...o });
  const hat = box(0.95, 0.9, 0.95, lam('#ffffff')); hat.position.y = 1.55; c.head.add(hat); const pf = box(1.25, 0.45, 1.25, lam('#ffffff')); pf.position.y = 2.05; c.head.add(pf);
  return c;
}
function loaf(col = '#d97706') { const g = new THREE.Group(); const b = box(0.9, 0.42, 0.45, lam(col), true, 0.03); g.add(b); for (let i = 0; i < 3; i++) { const s = box(0.08, 0.05, 0.46, lam('#fde68a'), false, 0); s.position.set(-0.25 + i * 0.25, 0.21, 0); s.rotation.y = 0.4; g.add(s); } return g; }
// ---------- buildings ----------
function shop(S, x, z, o = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); const w = o.w || 8, h = o.h || 5.6, d = 5;
  const b = box(w, h, d, lam(o.wall || '#fde68a')); b.position.y = h / 2; g.add(b);
  const tr = box(w + 0.4, 0.45, d + 0.4, lam(o.trim || '#334155')); tr.position.y = h + 0.2; g.add(tr);
  const sg = labelBox(w * 0.78, 1.15, 0.2, [o.sign || 'SHOP'], o.signBg || '#fff7ed', o.signFg || '#7c2d12', o.signSize || 140); sg.position.set(0, h - 0.85, d / 2 + 0.12); g.add(sg);
  const n = 8; for (let i = 0; i < n; i++) { const a = box(w / n, 0.14, 1.5, lam(i % 2 ? '#ffffff' : (o.awning || '#ef4444')), false, 0.02); a.position.set(-w / 2 + w / n * (i + 0.5), h - 2.05, d / 2 + 0.65); a.rotation.x = 0.35; g.add(a); }
  const dr = box(1.5, 2.6, 0.1, lam('#1f2937'), false, 0.04); dr.position.set(0, 1.3, d / 2 + 0.05); g.add(dr);
  const fr = box(1.75, 0.18, 0.14, lam(o.trim || '#334155'), false, 0.03); fr.position.set(0, 2.68, d / 2 + 0.06); g.add(fr);
  [-1, 1].forEach(s => { const wi = box(w / 2 - 1.5, 1.9, 0.08, lam('#bae6fd', { emissive: 0x1a3344 }), false, 0.05); wi.position.set(s * (w / 4 + 0.38), 1.6, d / 2 + 0.05); g.add(wi); });
  if (o.items) o.items(g, d / 2 + 0.15);
  S.scene.add(g); return g;
}
const BAKERY = { sign: 'BAKERY', wall: '#fbcfe8', awning: '#ec4899', signFg: '#9d174d', items: (g, z) => [-2.6, -1.6, 1.6, 2.6].forEach((x, i) => { const l = loaf(i % 2 ? '#b45309' : '#d97706'); l.scale.setScalar(0.9); l.position.set(x, 1.0, z); g.add(l); }) };
const SOFAS = { sign: 'SOFAS', wall: '#bfdbfe', awning: '#2563eb', signFg: '#1e3a8a', items: (g, z) => [-2.2, 2.2].forEach(x => { const s = box(1.8, 0.5, 0.5, lam('#f97316'), false, 0.03); s.position.set(x, 0.85, z); g.add(s); const bk = box(1.8, 0.55, 0.2, lam('#ea580c'), false, 0.03); bk.position.set(x, 1.3, z - 0.15); g.add(bk); }) };
const COBBLER = { sign: 'COBBLER', wall: '#d6c7a1', awning: '#7c2d12', signFg: '#451a03', trim: '#451a03', items: (g, z) => [-2.4, 2.4].forEach(x => { const p = makeShoe('#92400e', { s: 0.7, mood: 'look' }); p.g.position.set(x, 0.75, z); g.add(p.g); }) };
const DANCE = { sign: 'DANCE CONTEST', wall: '#c4b5fd', awning: '#7c3aed', signFg: '#5b21b6', signBg: '#fef9c3', signSize: 84, w: 9 };
function shopStreet(S, shops, seed = 5) {
  sidewalk(S);
  town(S, { rows: [[-16, 7]], minF: 1, maxF: 3, seed, spacing: 9 });
  const xs = shops.map(s => s[0]);
  town(S, { rows: [[-4, 9]], minF: 1, maxF: 2, seed: seed + 3, spacing: 9, skip: (x) => xs.some(sx => Math.abs(sx - x) < 8.5) });
  shops.forEach(([x, o]) => shop(S, x, -3, o));
  [-14, 14].forEach(x => tree(S, x + 0.5, 0.1, 0.6)); lamp(S, -9, 3.1); lamp(S, 9, 3.1);
  [[-14, -10, 1.6], [12, -14, 1.8], [0, -22, 1.5]].forEach(([cx, cz, s]) => cloud(S, cx, 20, cz, s));
}
const MAIN = [[-10, BAKERY], [0, SOFAS], [10, COBBLER]];
// ---------- interiors ----------
function sofa(S, x, z, col = '#f97316', ry = 0) {
  const g = new THREE.Group(); const m = lam(col), d = lam('#ea580c');
  const b = box(3.0, 0.75, 1.4, m); b.position.y = 0.48; g.add(b); const bk = box(3.0, 1.3, 0.4, d); bk.position.set(0, 1.1, -0.6); g.add(bk);
  [-1, 1].forEach(s => { const a = box(0.4, 1.0, 1.4, d); a.position.set(1.5 * s, 0.7, 0); g.add(a); });
  [-0.7, 0.7].forEach(x2 => { const c = box(1.3, 0.2, 1.2, lam('#fdba74'), false, 0.03); c.position.set(x2, 0.95, 0.08); g.add(c); });
  g.position.set(x, 0.1, z); g.rotation.y = ry; S.scene.add(g); return g;
}
function sofaShop(S) {
  room(S, 14, 12, 6.5, '#dbeafe', '#a16207', { light: 22 });
  sofa(S, 0, -0.3, '#f97316'); sofa(S, -4.6, -3.2, '#22c55e', 0.3); sofa(S, 4.6, -3.2, '#a855f7', -0.3); sofa(S, -5.2, 1.5, '#3b82f6', 1.2);
  [[-4.6, -3.2], [4.6, -3.2]].forEach(([x, z]) => { const t = labelBox(1.0, 0.6, 0.05, ['SALE'], '#fde047', '#b91c1c', 120); t.position.set(x, 2.2, z - 0.4); S.scene.add(t); });
  const lb = labelBox(5, 1.0, 0.1, ['COMFY SOFAS'], '#1e3a8a', '#ffffff', 90); lb.position.set(0, 4.8, -5.85); S.scene.add(lb);
  const fs = box(1.5, 0.66, 1.0, lam('#fb923c')); fs.position.set(0, 0.43, 1.3); S.scene.add(fs);
  const lp = box(0.2, 3.2, 0.2, lam('#374151')); lp.position.set(3.2, 1.7, 0.4); S.scene.add(lp); const sh = box(1.0, 0.7, 1.0, lam('#fef3c7', { emissive: 0x554422 })); sh.position.set(3.2, 3.4, 0.4); S.scene.add(sh);
}
function bakeryRoom(S) {
  room(S, 14, 12, 6.5, '#fce7f3', '#92400e', { light: 22 });
  const ct = box(9, 1.6, 1.4, lam('#f472b6')); ct.position.set(0, 0.9, -3.2); S.scene.add(ct); const top = box(9.2, 0.15, 1.6, lam('#fdf2f8'), false, 0.03); top.position.set(0, 1.75, -3.2); S.scene.add(top);
  for (let r = 0; r < 3; r++) { const sh = box(11, 0.15, 0.9, lam('#9d174d'), false, 0.03); sh.position.set(0, 2.6 + r * 1.1, -5.5); S.scene.add(sh); for (let i = 0; i < 9; i++) { const l = loaf(['#d97706', '#b45309', '#f59e0b'][(i + r) % 3]); l.scale.setScalar(0.85); l.position.set(-4.8 + i * 1.2, 2.88 + r * 1.1, -5.4); S.scene.add(l); } }
  for (let i = 0; i < 5; i++) { const c = box(0.6, 0.45, 0.6, lam(['#fda4af', '#fde68a', '#a7f3d0'][i % 3]), false, 0.03); c.position.set(-2.4 + i * 1.2, 2.05, -3.1); S.scene.add(c); const ch = box(0.16, 0.16, 0.16, lam('#ef4444'), false, 0.02); ch.position.set(-2.4 + i * 1.2, 2.36, -3.1); S.scene.add(ch); }
  const lb = labelBox(4.4, 0.9, 0.1, ['FRESH BREAD'], '#fdf2f8', '#9d174d', 90); lb.position.set(0, 5.9, -5.85); S.scene.add(lb);
}
function danceHall(S) {
  room(S, 18, 20, 8, '#312e81', '#1e1b4b', { light: 18, ceil: '#1e1b4b' });
  const tiles = []; const cols = ['#f472b6', '#22d3ee', '#facc15', '#a3e635', '#c084fc'];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const m = new THREE.MeshBasicMaterial({ color: cols[(i + j) % 5] }); const t = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.06, 1.36), m); t.position.set(-4.2 + i * 1.4 + 0.7 - 0.7, 0.13, -6.2 + j * 1.4); S.scene.add(t); tiles.push({ m, i, j }); }
  const ball = mesh(new THREE.IcosahedronGeometry(0.9, 1), lam('#e5e7eb', { flatShading: true, emissive: 0x333344 }), 0.04); ball.position.set(0, 6.6, -2.8); S.scene.add(ball); const st = box(0.06, 1.2, 0.06, lam('#9ca3af'), false, 0); st.position.set(0, 7.5, -2.8); S.scene.add(st);
  const bn = labelBox(8, 1.4, 0.1, ['DANCE CONTEST'], '#fef9c3', '#7c3aed', 110); bn.position.set(0, 5.6, -9.85); S.scene.add(bn);
  const tb = box(5, 1.1, 1.2, lam('#7c3aed')); tb.position.set(5.6, 0.65, -6); tb.rotation.y = -0.5; S.scene.add(tb);
  const judges = [0, 1, 2].map(i => { const j = folk(i + 3, { expr: 'flat' }); j.g.position.set(4.6 + i * 0.9, 0, -7.6 + i * 0.5); j.g.rotation.y = -0.5; seat(j, -0.15); S.scene.add(j.g); const cd = labelBox(0.7, 0.55, 0.05, ['10'], '#ffffff', '#111', 160); cd.position.set(0, -1.45, 0.4); j.armR.add(cd); return j; });
  const crowd = [[-6.5, -4, 0.6], [-6.8, -1, 0.9], [-6, 2, 1.2], [6.8, -1.5, -1.1], [6.4, 1.8, -1.3]].map(([x, z, ry], i) => { const c = folk(i, { expr: i % 2 ? 'smile' : 'shock' }); c.g.position.set(x, 0, z); c.g.rotation.y = ry; S.scene.add(c.g); return c; });
  const spots = ['#f472b6', '#22d3ee', '#facc15'].map((c, i) => { const p = new THREE.PointLight(c, 9, 16, 1.4); p.position.set(-4 + i * 4, 6.5, -1); S.scene.add(p); return p; });
  return {
    tiles, ball, judges, crowd,
    tick(lt) { const b = Math.floor(lt * 4); tiles.forEach(t => t.m.color.set(cols[(t.i * 2 + t.j + b) % 5])); ball.rotation.y = lt * 1.5; spots.forEach((p, i) => { p.position.x = -4 + i * 4 + Math.sin(lt * 2 + i * 2) * 2.5; });
      crowd.forEach((c, i) => { c.g.position.y = Math.abs(Math.sin(lt * 6 + i)) * 0.15; c.armL.rotation.z = -1.6 - Math.sin(lt * 6 + i) * 0.5; c.armR.rotation.z = 1.6 + Math.sin(lt * 6 + i) * 0.5; });
      judges.forEach((j, i) => { j.armR.rotation.x = -2.6 + Math.sin(lt * 3 + i) * 0.1; }); },
  };
}
function danceMoves(c, lt, k = 1) {
  const s = Math.sin(lt * 11);
  c.legL.rotation.x = Math.max(0, s) * -1.1 * k; c.legR.rotation.x = Math.max(0, -s) * -1.1 * k;
  c.g.position.y = Math.abs(s) * 0.35 * k; c.g.rotation.y = (c.baseRy || 0) + Math.sin(lt * 5.5) * 0.45 * k;
  c.armL.rotation.z = -2.4 - Math.sin(lt * 11) * 0.4; c.armR.rotation.z = 2.4 + Math.cos(lt * 11) * 0.4; c.armL.rotation.x = 0; c.armR.rotation.x = 0;
  c.torso.rotation.z = Math.sin(lt * 11) * 0.12; c.head.rotation.z = Math.sin(lt * 11) * 0.1;
}
function cobblerRoom(S) {
  room(S, 14, 12, 6.5, '#e7d7b1', '#78350f', { light: 22, ceil: '#d6c7a1' });
  const shelves = [];
  for (let r = 0; r < 3; r++) { const sh = box(12, 0.15, 1.0, lam('#78350f'), false, 0.03); sh.position.set(0, 1.4 + r * 1.35, -5.4); S.scene.add(sh);
    for (let i = 0; i < 7; i++) { const p = shoePair(['#92400e', '#111827', '#be123c', '#1d4ed8', '#15803d', '#a16207', '#6d28d9'][(i + r * 3) % 7], { s: 0.55, mood: 'look' }); p.g.position.set(-5.1 + i * 1.7, 1.48 + r * 1.35, -5.3); S.scene.add(p.g); shelves.push(p); } }
  const wb = box(5.5, 1.5, 2.2, lam('#a16207')); wb.position.set(0, 0.85, -1.2); S.scene.add(wb); const wt = box(5.7, 0.15, 2.4, lam('#78350f'), false, 0.03); wt.position.set(0, 1.65, -1.2); S.scene.add(wt);
  const hm = new THREE.Group(); const hh = box(0.12, 0.7, 0.12, lam('#a16207'), false, 0.02); hm.add(hh); const hd = box(0.4, 0.18, 0.18, lam('#6b7280'), false, 0.02); hd.position.y = 0.35; hm.add(hd); hm.rotation.z = 1.4; hm.position.set(-2, 1.82, -0.8); S.scene.add(hm);
  const lb = labelBox(3.6, 0.8, 0.1, ['SHOE REPAIR'], '#451a03', '#fde68a', 90); lb.position.set(0, 5.6, -5.85); S.scene.add(lb);
  return { shelves };
}
function makeBoot(o = {}) {
  const g = new THREE.Group(); const B = lam('#92400e'), D = lam('#78350f');
  const sole = box(1.6, 0.25, 2.4, lam('#3f2a1a')); sole.position.y = 0.125; g.add(sole);
  const ft = box(1.45, 0.8, 2.2, B); ft.position.set(0, 0.65, 0.1); g.add(ft);
  for (let i = 0; i < 3; i++) { const l = box(0.9, 0.06, 0.08, lam('#fde68a'), false, 0.015); l.position.set(0, 1.07, 0.3 + i * 0.25); g.add(l); }
  const head = new THREE.Group(); head.position.set(0, 1.0, -0.4); g.add(head);
  const sh = box(1.45, 0.6, 1.35, B); sh.position.y = 0.3; head.add(sh);
  let expr = o.expr || 'flat', open = false;
  const faceMat = new THREE.MeshToonMaterial({ map: faceTex('#b45309', expr), gradientMap: grad });
  const fm = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.45, 1.35), [B, B, B, B, faceMat, B]); fm.castShadow = true; fm.position.y = 1.32; addOutline(fm, 0.06); head.add(fm);
  const cuff = box(1.6, 0.32, 1.5, D); cuff.position.y = 2.15; head.add(cuff);
  const api = { g, head, spk: o.spk || 's', setExpr(e) { expr = e; faceMat.map = faceTex('#b45309', e, '', false, open); faceMat.needsUpdate = true; }, setMouth(op) { if (op === open) return; open = op; faceMat.map = faceTex('#b45309', expr, '', false, op); faceMat.needsUpdate = true; } };
  CHARS.push(api); return api;
}
function picket(text, col = '#fde047', w = 1.6) { const g = new THREE.Group(); const st = box(0.1, 1.8, 0.1, lam('#a16207'), false, 0.02); st.position.y = 0.9; g.add(st); const s = labelBox(w, 0.9, 0.06, text, col, '#b91c1c', text.length > 1 ? 70 : 90); s.position.y = 1.9; g.add(s); return g; }
function puff(pts, lt, t0 = 0, rate = 0.5) { ctx.save(); pts.forEach(([x, y, z], i) => { for (let j = 0; j < 3; j++) { const ph = ((lt - t0) * 1.4 / rate + j / 3 + i * 0.29) % 1; if (lt < t0) return; const [sx, sy, sz] = proj(x, y + ph * 0.5, z); if (sz > 1) return; ctx.globalAlpha = 0.7 * (1 - ph); ctx.fillStyle = '#e7e5e4'; ctx.strokeStyle = '#111'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(sx - ph * 60, sy, 14 + ph * 30, 0, 7); ctx.fill(); ctx.stroke(); } }); ctx.restore(); }
function zzz(x, y, lt) { ctx.save(); ctx.textAlign = 'center'; for (let i = 0; i < 3; i++) { const ph = (lt * 0.6 + i / 3) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.font = `900 ${50 + ph * 40}px Cap`; ctx.lineWidth = 9; ctx.strokeStyle = '#111'; ctx.fillStyle = '#93c5fd'; const xx = x + ph * 120, yy = y - ph * 260; ctx.strokeText('Z', xx, yy); ctx.fillText('Z', xx, yy); } ctx.restore(); }
function notes(x, y, lt) { ctx.save(); ctx.textAlign = 'center'; for (let i = 0; i < 4; i++) { const ph = (lt * 0.7 + i / 4) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.font = '900 80px sans-serif'; ctx.lineWidth = 8; ctx.strokeStyle = '#111'; ctx.fillStyle = ['#f472b6', '#22d3ee', '#facc15', '#a3e635'][i]; const xx = x + Math.sin(ph * 6 + i) * 120 + (i - 1.5) * 140, yy = y - ph * 300; ctx.strokeText('♪', xx, yy); ctx.fillText('♪', xx, yy); } ctx.restore(); }
function peds(S, n, seed = 1, x0 = -9) { return Array.from({ length: n }, (_, i) => { const c = folk(i + seed); const dir = i % 2 ? -1 : 1; c.g.position.set(x0 + i * 6, 0, 0.9 + (i % 2) * 1.1); c.g.rotation.y = dir * Math.PI / 2; S.scene.add(c.g); return { c, dir, x: x0 + i * 6, i }; }); }
function walkPeds(ps, lt, sp = 1.4) { ps.forEach(({ c, dir, x, i }) => { c.g.position.x = x + dir * lt * sp; c.walk(lt + i * 0.3, 0.45); }); }
function reporterL(x, z, ry = 0) { const r = reporter(x, z, ry); return r; }

// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    shopStreet(S, MAIN, 5);
    const ps = peds(S, 3, 1, -12);
    const a = liveShoes(folk(4, { expr: 'shock' })); a.g.position.set(-3, 0, 1.6); a.g.rotation.y = Math.PI / 2; S.scene.add(a.g);
    const b = liveShoes(folk(1, { expr: 'worried' })); b.g.position.set(5, 0, 2.2); b.g.rotation.y = -Math.PI / 2; S.scene.add(b.g);
    return (lt, d) => { walkPeds(ps, lt, 1.0); a.g.position.x = -3 + lt * 2.0; dragged(a, lt, 0); b.g.position.x = 5 - lt * 1.8; dragged(b, lt, 2);
      const p = easeOut(clamp(lt / d)); look(lerp(-3, -0.5, p), lerp(13, 4.5, p), lerp(34, 13, p), lerp(-1, 0.6, p), lerp(4, 2.4, p), 1.5); };
  },
  shoeFeetCU(S) {
    shopStreet(S, MAIN, 5);
    const c = liveShoes(folk(4, { expr: 'shock' }), '#ef4444'); c.g.position.set(0, 0, 1.6); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); c.shoeMood('determined');
    post = (lt) => puff([[c.g.position.x - 0.4, 0.15, 1.3], [c.g.position.x - 0.4, 0.15, 1.9]], lt);
    return (lt, d) => { const x = -1 + lt * 1.4; c.g.position.x = x; dragged(c, lt, 0, 1, 1.2); c.shoePupils(Math.sin(lt * 3) * 0.6, 0.3);
      const p = ease(clamp(lt / d)); look(x + lerp(5.6, 4.8, p), lerp(1.1, 1.2, p), lerp(4.6, 4.0, p), x + 0.6, lerp(0.7, 0.9, p), 1.6); };
  },
  peopleDragged(S) {
    shopStreet(S, MAIN, 5);
    const cs = [[-3.6, 1.0, 1, 'shock', 0], [0.6, 2.4, -1, 'worried', 2], [4.0, 0.6, 1, 'nervous', 5]].map(([x, z, dir, e, i]) => { const c = liveShoes(folk(i, { expr: e })); c.g.position.set(x, 0, z); c.g.rotation.y = dir * Math.PI / 2; c.dir = dir; c.x0 = x; S.scene.add(c.g); return c; });
    post = (lt) => { sweat(lt, cs[0].g.position.x + 0.5, 3.6, 1.3, 0.2); sweat(lt, 0.2, 3.6, 2.2, 0.6); };
    return (lt, d) => { cs.forEach((c, i) => { c.g.position.x = c.x0 + c.dir * lt * 1.1; if (i === 2) { c.g.rotation.y = Math.PI / 2 + lt * 3.2; } dragged(c, lt, i * 2); });
      const p = ease(clamp(lt / d)); look(lerp(-0.6, 0.8, p), 3.6, lerp(17.5, 16.0, p), lerp(0, 0.8, p), 2.2, 1.5); };
  },
  witnessShout(S) {
    shopStreet(S, MAIN, 5); const w = liveShoes(WIT()); w.g.position.set(0.4, 0, 1.6); w.g.rotation.y = 0.1; S.scene.add(w.g); const T = 0.15;
    const ps = peds(S, 2, 3, -6); const dz = liveShoes(folk(2, { expr: 'shock' })); dz.g.position.set(-4, 0, 0.6); dz.g.rotation.y = Math.PI / 2; S.scene.add(dz.g);
    post = (lt) => { if (lt > T && lt < T + 0.9) shockLines(...proj(0.4, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { walkPeds(ps, lt, 0.8); dz.g.position.x = -4 + lt * 1.6; dragged(dz, lt, 1);
      if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      w.shoeMood(lt > 1.2 ? 'determined' : 'look'); w.shoePupils(Math.sin(lt * 4), 0.4); w.legL.rotation.x = lt > 1.2 ? Math.sin(lt * 14) * 0.15 : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.6, lerp(11.5, 8.6, easeOut(clamp(lt / 1.0))), 0.6, 3.0, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  officeMarch(S) {
    shopStreet(S, [[6, BAKERY], [-6, SOFAS]], 8);
    const ws = [0, 1, 2, 3].map(i => { const c = office(i, { expr: i % 2 ? 'shock' : 'worried' }); c.g.rotation.y = Math.PI / 2; c.g.position.z = 1.4 + (i % 2) * 0.5; S.scene.add(c.g); return c; });
    return (lt, d) => { ws.forEach((c, i) => { c.g.position.x = -5.5 - i * 1.9 + lt * 2.2; dragged(c, lt * 1.1, i); c.armL.rotation.x = -0.4 + Math.sin(lt * 9 + i) * 0.5; c.armL.rotation.z = -0.2; });
      const tx = -7.5 + lt * 2.2; look(tx + 3.0, 4.0, 13.5, tx + 1.2, 2.8, 0); };
  },
  officeWorkerCU(S) {
    shopStreet(S, [[6, BAKERY], [-6, SOFAS]], 8);
    const o = office(0, { expr: 'shock', spk: 'o' }); o.g.rotation.y = Math.PI / 2; o.g.position.z = 1.5; S.scene.add(o.g);
    const o2 = office(1, { expr: 'worried' }); o2.g.rotation.y = Math.PI / 2; o2.g.position.z = 1.0; S.scene.add(o2.g);
    post = (lt) => { sweat(lt, o.g.position.x + 0.3, 3.7, 2.0, 0.3); };
    return (lt, d) => { const x = 0.8 + lt * 1.0; o.g.position.x = x; dragged(o, lt, 0, 1.1); o.armL.rotation.x = -0.6 + Math.sin(lt * 10) * 0.6; o.setExpr(lt > 0.9 ? 'angry' : 'shock');
      o2.g.position.x = x - 2.4; dragged(o2, lt, 2); o2.armL.rotation.x = -0.4;
      const p = ease(clamp(lt / d)); look(x + lerp(3.4, 2.9, p), 3.4, lerp(6.6, 6.0, p), x + 0.2, 2.7, 1.4); };
  },
  bakeryInside(S) {
    bakeryRoom(S); const bk = baker(); bk.g.position.set(1.6, 0.1, -4.4); S.scene.add(bk.g);
    const ws = [[-2.4, 'o', 0], [0.2, null, 1], [2.6, null, 2]].map(([x, sp, i]) => { const c = office(i, { expr: 'flat', spk: sp }); c.g.position.set(x, 0.1, 0.4 - (i % 2) * 0.8); c.g.rotation.y = (i - 1) * -0.15; S.scene.add(c.g); c.shoeMood('happy'); const l = loaf(); l.position.set(0, -1.25, 0.3); l.rotation.y = Math.PI / 2; c.armR.add(l); l.scale.setScalar(0.001); c.loaf = l; return c; });
    const T = 0.95;
    post = (lt) => { if (lt > T && lt < T + 0.35) ws.forEach((c, i) => star(...proj(c.g.position.x + 0.8, 1.6, c.g.position.z + 0.5).slice(0, 2), 50, 1)); };
    return (lt, d) => { ws.forEach((c, i) => { const s = lt > T + i * 0.12 ? back(clamp((lt - T - i * 0.12) / 0.3)) : 0.001; c.loaf.scale.setScalar(Math.max(0.001, s)); c.armR.rotation.x = -0.6; c.armL.rotation.x = Math.sin(lt * 1.5 + i) * 0.05; c.head.rotation.y = lt > 1.4 ? Math.sin(lt * 1.2 + i) * 0.08 : 0; c.setExpr(lt < T ? (i ? 'confused' : 'angry') : 'flat'); c.shoePupils(0, 0); });
      bk.armR.rotation.z = 2.4 + Math.sin(lt * 8) * 0.3; bk.head.rotation.z = Math.sin(lt * 3) * 0.06;
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0, p), lerp(3.6, 3.3, p), lerp(11.2, 9.6, p), 0, 2.4, -1.2); };
  },
  reporterBakery(S) {
    shopStreet(S, [[0, BAKERY], [-10, SOFAS], [10, COBBLER]], 8); const r = reporter(-0.2, 2.6, 0.08); S.scene.add(r.g);
    const ws = [0, 1].map(i => { const c = office(i + 1, { expr: 'flat' }); c.g.rotation.y = Math.PI / 2; c.g.position.z = 1.1; c.shoeMood('happy'); const l = loaf(); l.position.set(0, -1.25, 0.3); l.rotation.y = Math.PI / 2; c.armR.add(l); S.scene.add(c.g); return c; });
    return (lt, d) => { ws.forEach((c, i) => { c.g.position.x = 0.2 + i * 1.5 + lt * 1.6 - 3; c.walk(lt + i, 0.45); c.armR.rotation.x = -0.6; });
      r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06 + (lt > 2.4 ? 0.35 : 0); r.armL.rotation.x = Math.sin(lt * 2) * 0.1; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.5, lerp(10.4, 9.0, p), 0, 3.0, 1.8); };
  },
  runnerJog(S) {
    shopStreet(S, [[-12, BAKERY], [6, SOFAS]], 11); const u = runner({ expr: 'smile', spk: null }); u.g.rotation.order = 'YXZ'; u.g.rotation.y = Math.PI / 2; u.g.position.z = 1.6; S.scene.add(u.g);
    const T = 1.05;
    post = (lt) => { if (lt > T && lt < T + 0.5) shockLines(...proj(u.g.position.x, 3.1, 1.6).slice(0, 2), lt, '#a3e635'); };
    return (lt, d) => { let x;
      if (lt < T) { x = -2.5 + lt * 3.2; u.walk(lt * 1.5, 0.9); u.armL.rotation.z = u.armR.rotation.z = 0; u.setExpr('smile'); u.shoeMood('look'); u.g.rotation.x = 0.1; }
      else { const k = clamp((lt - T) / 0.25); x = -2.5 + T * 3.2 + (lt - T) * 1.2; u.g.rotation.y = lerp(Math.PI / 2, Math.PI * 0.68, back(k)); dragged(u, lt, 0, 1.2, 1.8); u.setExpr('shock'); u.shoeMood('determined'); }
      u.g.position.x = x; if (lt > T) u.g.position.z = 1.6 - (lt - T) * 0.6;
      look(x - 0.4, 3.2, 9.5, x - 0.2, 2.2, 1.5); };
  },
  runnerDragged(S) {
    shopStreet(S, [[2, SOFAS], [-8, BAKERY]], 11); const u = runner({ expr: 'shock', spk: null }); u.g.position.set(-5, 0, 1.8); u.g.rotation.y = Math.PI * 0.62; S.scene.add(u.g);
    const ps = peds(S, 2, 4, -12);
    post = (lt) => { puff([[u.g.position.x - 0.5, 0.15, u.g.position.z]], lt, 0, 0.35); };
    return (lt, d) => { walkPeds(ps, lt, 1.0); const k = clamp(lt / d); u.g.position.x = lerp(-5, 1.6, easeIn(k)); u.g.position.z = lerp(1.8, 1.0, k); dragged(u, lt * 1.3, 0, 1.3); u.armL.rotation.x = -2.6 + Math.sin(lt * 15) * 0.3;
      const ux = u.g.position.x; look(ux - 1.0, 4.0, 13.0, ux - 0.7, 2.4, 0); };
  },
  runnerSofa(S) {
    sofaShop(S); const u = runner({ expr: 'angry' }); u.g.position.set(0, 0, -0.35); seat(u, 0.0); S.scene.add(u.g); u.shoeMood('happy');
    const sp = folk(5, { shirt: '#1e3a8a', expr: 'smile', spk: null }); sp.g.position.set(2.6, 0.1, -1.2); sp.g.rotation.y = -0.6; S.scene.add(sp.g);
    return (lt, d) => { u.armL.rotation.x = -1.5 + Math.sin(lt * 12) * 0.5; u.armR.rotation.x = -1.5 - Math.sin(lt * 12) * 0.5; u.armL.rotation.z = -0.4; u.armR.rotation.z = 0.4; u.head.rotation.y = Math.sin(lt * 5) * 0.15;
      u.legL.rotation.x = u.legR.rotation.x = -1.4; u.setExpr(lt < 1.7 ? 'angry' : 'worried'); u.shoeEyes.forEach(e => { e.eyeG.rotation.x = Math.PI / 2; e.eyeG.position.set(0, -0.2, 0.12); });
      sp.armR.rotation.x = -1.3; sp.armR.rotation.z = Math.sin(lt * 4) * 0.2; sp.head.rotation.y = 0.2;
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.6, p), lerp(3.2, 3.0, p), lerp(7.4, 6.6, p), 0, 2.0, -0.2); };
  },
  sofaShoesCU(S) {
    sofaShop(S); const u = runner({ expr: 'worried', spk: null }); u.g.position.set(0, 0, -0.35); seat(u, 0.0); S.scene.add(u.g); u.shoeMood('happy');
    post = (lt) => { const [x, y] = proj(0.3, 1.6, 1.1); zzz(x + 80, y - 60, lt); };
    return (lt, d) => { u.legL.rotation.x = u.legR.rotation.x = -1.4; u.legR.rotation.z = Math.sin(lt * 2) * 0.05; u.armL.rotation.x = -1.6; u.armR.rotation.x = -1.6 + Math.sin(lt * 6) * 0.2; u.head.rotation.x = 0.1;
      u.shoeEyes.forEach((e, i) => { e.eyeG.rotation.x = Math.PI / 2; e.eyeG.position.set(0, -0.2, 0.12); e.eyeG.rotation.z = Math.sin(lt * 2 + i) * 0.08; });
      const p = ease(clamp(lt / d)); look(lerp(1.3, 0.8, p), lerp(2.3, 2.1, p), lerp(4.9, 4.3, p), 0, lerp(1.3, 1.5, p), 0.8); };
  },
  witnessStare(S) {
    shopStreet(S, [[0, SOFAS], [-10, BAKERY], [10, COBBLER]], 11); const w = liveShoes(WIT()); w.g.position.set(1.4, 0, 1.6); w.g.rotation.y = -0.1; S.scene.add(w.g);
    const ps = [0, 1].map(i => { const c = liveShoes(folk(i + 2, { expr: 'shock' })); c.g.position.set(-6 + i * 3, 0, 0.6); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); return c; });
    post = (lt) => { if (lt < 0.25) impactFlash(lt, 0); };
    return (lt, d) => { const T = 0.1; ps.forEach((c, i) => { c.g.position.x = -6 + i * 3 + lt * 2; dragged(c, lt, i); });
      w.setExpr(lt < T ? 'flat' : 'angry'); if (lt > T) { w.armR.rotation.x = -1.4 + Math.sin(lt * 7) * 0.4; w.armR.rotation.z = 0.3; w.armL.rotation.z = -0.5 - Math.sin(lt * 7) * 0.3; w.head.rotation.y = Math.sin(lt * 5) * 0.2; }
      w.g.position.y = lt > T && lt < 0.6 ? Math.abs(Math.sin((lt - T) * 7)) * 0.15 : 0; w.shoeMood('look'); w.shoePupils(-0.8, 0);
      const p = ease(clamp(lt / d)); look(lerp(2.4, 2.0, p), 3.9, lerp(12.0, 10.4, p), 0.8, 3.1, 1.6, lt < 0.25 ? 0.05 : 0, lt); };
  },
  mayorDragged(S) {
    shopStreet(S, [[7, DANCE], [-6, BAKERY]], 14); const m = mayor({ expr: 'shock', spk: null }); m.g.rotation.y = Math.PI / 2; m.g.position.z = 1.6; S.scene.add(m.g);
    const ps = peds(S, 2, 2, -10);
    post = (lt) => { puff([[m.g.position.x - 0.5, 0.15, 1.6]], lt, 0, 0.35); };
    return (lt, d) => { walkPeds(ps, lt, 0.8); const x = -3.5 + lt * 2.4; m.g.position.x = x; dragged(m, lt * 1.2, 0, 1.2); m.hat.position.y = 1.3 + Math.abs(Math.sin(lt * 10)) * 0.35; m.hat.rotation.z = Math.sin(lt * 10) * 0.2;
      look(x + 0.4, 3.8, 11.5, x - 0.2, 2.8, 0.5); };
  },
  danceFloor(S) {
    const H = danceHall(S); const m = mayor({ expr: 'shock', spk: null }); m.g.position.set(-0.7, 0.1, -2.4); m.baseRy = 0; S.scene.add(m.g); m.shoeMood('happy');
    post = (lt) => { sparkleAt([[0, 6.6, -2.0], [-1, 6.2, -2.4], [1, 6.9, -2.4]], lt, 0.9); notes(540, 650, lt); };
    return (lt, d) => { H.tick(lt); danceMoves(m, lt); m.hat.position.y = 1.3 + Math.abs(Math.sin(lt * 11)) * 0.2;
      const p = ease(clamp(lt / d)); look(lerp(0.8, -0.4, p), lerp(5.6, 4.8, p), lerp(9.0, 7.0, p), -0.4, 2.6, -3.0); };
  },
  mayorDanceCU(S) {
    const H = danceHall(S); const m = mayor({ expr: 'shock' }); m.g.position.set(-0.7, 0.1, -2.4); m.baseRy = 0.1; S.scene.add(m.g); m.shoeMood('happy');
    post = (lt) => sweat(lt, -0.1, 3.9, -2.0, 0.2);
    return (lt, d) => { H.tick(lt); danceMoves(m, lt, 0.9); m.setExpr(lt < 0.9 ? 'shock' : 'worried');
      const p = ease(clamp(lt / d)); look(lerp(-0.2, -0.5, p), 3.6, lerp(3.6, 2.9, p) - 2.4 + 2.4, -0.7, 2.6, -2.4); };
  },
  reporterFollow(S) {
    const H = danceHall(S); const m = mayor({ expr: 'worried', spk: null }); m.g.position.set(-1.6, 0.1, -2.4); m.baseRy = 0.5; S.scene.add(m.g);
    const r = reporter(1.6, -1.6, -1.2); S.scene.add(r.g);
    return (lt, d) => { H.tick(lt); danceMoves(m, lt, 0.9); const k = clamp(lt / d); r.g.position.x = lerp(2.4, 1.2, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.55; r.armR.rotation.z = -0.2; r.setExpr('flat');
      if (lt > d - 0.5) r.g.rotation.y = lerp(-1.2, -0.3, ease(clamp((lt - d + 0.5) / 0.4)));
      const p = ease(k); look(lerp(3.0, 2.0, p), 3.6, lerp(5.0, 4.6, p), lerp(0.4, 0.0, p), 2.8, -2.0); };
  },
  reporterCam(S) {
    const H = danceHall(S); const m = mayor({ expr: 'worried', spk: null }); m.g.position.set(-2.4, 0.1, -4.6); m.baseRy = 0.3; S.scene.add(m.g);
    const r = reporter(0.6, 0.6, -0.05); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { H.tick(lt * 0.6); danceMoves(m, lt, 0.8); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); r.g.rotation.y = -0.05;
      const z = lerp(8.8, 5.2, ease(clamp(lt / d))); look(0.7, 3.3, z, 0.7, 3.0, 0.6); };
  },
  cobblerShop(S) {
    const R = cobblerRoom(S); const c = cobbler({ spk: null, expr: 'neutral' }); c.g.position.set(0.4, 0.1, 0.4); c.g.rotation.y = Math.PI; S.scene.add(c.g);
    const note = labelBox(0.9, 0.6, 0.03, ['NOTE'], '#fefce8', '#111', 120); note.rotation.x = -Math.PI / 2; note.position.set(0.4, 1.76, -0.8); S.scene.add(note);
    return (lt, d) => { R.shelves.forEach((p, i) => { p.pupils(Math.sin(lt * 1.3 + i) * 0.3 + 0.4, -0.5); p.g.position.y = p.g.position.y; p.hop(lt, 6, i % 4 === 0 ? 0.3 : 0); });
      const k = ease(clamp((lt - 0.8) / 0.6)); c.g.rotation.y = lerp(Math.PI, Math.PI * 0.15, ease(clamp((lt - 1.7) / 0.4)));
      c.armR.rotation.x = -k * 1.2; c.head.rotation.x = 0.3 - k * 0.3; if (lt > 1.4) { note.rotation.x = -Math.PI / 2 * (1 - k * 0.0); S_upd(c); const h = c.armR.localToWorld(V(0, -1.25, 0.3)); note.position.copy(h); note.rotation.set(0, c.g.rotation.y, 0); }
      c.setExpr(lt > 1.9 ? 'shock' : 'neutral'); c.brows(lt > 1.9 ? -0.5 : 0);
      const p = ease(clamp(lt / d)); look(lerp(-1.6, -0.6, p), lerp(4.6, 4.0, p), lerp(9.5, 7.8, p), 0, 2.6, -1.8); };
  },
  cobblerCU(S) {
    const R = cobblerRoom(S); const c = cobbler(); c.g.position.set(0, 0.1, 0.6); c.g.rotation.y = 0; S.scene.add(c.g);
    const note = labelBox(1.2, 0.85, 0.03, ['SHOE', 'UNION'], '#fefce8', '#b91c1c', 110); note.position.set(0, -1.25, 0.35); c.armR.add(note);
    return (lt, d) => { R.shelves.forEach((p, i) => { p.pupils(0, -0.3); }); c.armR.rotation.x = -0.9; c.armR.rotation.z = 0.35; note.rotation.x = 0.9; note.rotation.y = -0.2; c.brows(Math.sin(lt * 2.2) > 0.7 ? 0.5 : 0.1); c.head.rotation.y = Math.sin(lt * 0.7) * 0.05; c.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(1.4, 1.0, p), 3.3, lerp(6.6, 5.6, p), 0.2, 2.6, 0.6); };
  },
  bootReveal(S) {
    const R = cobblerRoom(S); const b = makeBoot({ expr: 'flat' }); b.g.position.set(0, 1.72, -1.4); b.g.scale.setScalar(0.85); S.scene.add(b.g);
    const pk = picket(['FRESH', 'SOCKS!'], '#fde047', 1.5); pk.position.set(1.2, 1.72, -1.0); pk.rotation.z = -0.15; S.scene.add(pk);
    const sm = [-1.8, 1.9].map((x, i) => { const p = shoePair(i ? '#be123c' : '#1d4ed8', { s: 0.55, mood: 'angry' }); p.g.position.set(x, 1.72, -1.6 - i * 0.2); S.scene.add(p.g); const sg = picket([i ? 'HOLIDAYS!' : 'PAID'], '#ffffff', 1.3); sg.scale.setScalar(0.55); sg.position.set(x + 0.4, 1.72, -1.9); S.scene.add(sg); return { p, sg }; });
    return (lt, d) => { b.head.rotation.z = 0; b.setExpr(lt > 2.8 ? 'angry' : 'flat'); pk.rotation.z = -0.15 + Math.sin(lt * 3) * 0.08; sm.forEach(({ p, sg }, i) => { p.hop(lt, 7, 0.4); sg.rotation.z = Math.sin(lt * 4 + i) * 0.12; });
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), lerp(3.6, 3.5, p), lerp(4.8, 3.9, p), 0.2, 2.9, -1.6); };
  },
  holdReact(S) {
    const R = cobblerRoom(S); const c = cobbler({ spk: null }); c.g.position.set(0, 0.1, 0.6); S.scene.add(c.g); c.brows(0.6);
    post = (lt) => { sweat(lt, 0.45, 3.5, 1.2, 0.3); vignette(0.3); };
    return (lt, d) => { c.armR.rotation.x = -0.2; c.setExpr('flat'); look(0.7, 3.3, lerp(5.9, 5.75, lt / d), 0.1, 2.75, 0.6); };
  },
  shoesMarchOut(S) {
    const R = cobblerRoom(S); const c = cobbler({ spk: null, expr: 'shock' }); c.g.position.set(2.6, 0.1, -1.6); c.g.rotation.y = -0.3; S.scene.add(c.g); c.brows(-0.6);
    const ps = [0, 1, 2, 3, 4].map(i => { const p = shoePair(['#92400e', '#111827', '#be123c', '#1d4ed8', '#15803d'][i], { s: 0.6, mood: 'determined' }); p.g.position.set(-1.6 + (i % 2) * 1.1, 0.1, -3.4 + i * 1.3); S.scene.add(p.g); return p; });
    return (lt, d) => { ps.forEach((p, i) => { p.g.position.z = -3.4 + i * 1.3 + lt * 1.5; p.hop(lt + i * 0.3, 10, 1); });
      c.armL.rotation.z = -2.2 + Math.sin(lt * 10) * 0.2; c.armR.rotation.z = 2.2 - Math.sin(lt * 10) * 0.2;
      const p = ease(clamp(lt / d)); look(lerp(-3.2, -3.6, p), lerp(1.2, 1.4, p), lerp(5.2, 5.6, p), -0.4, 1.0, 0.2); };
  },
  townSocks(S) {
    shopStreet(S, MAIN, 5);
    const ppl = [[-3.4, 'confused', 0], [-0.8, 'shock', 2], [1.8, 'worried', 3], [4.2, 'flat', 4]].map(([x, e, i]) => { const c = folk(i, { expr: e, shoes: '#f8fafc' }); c.g.position.set(x, 0, 0.4); S.scene.add(c.g); return c; });
    const sh = Array.from({ length: 6 }, (_, i) => { const p = shoePair(['#92400e', '#111827', '#a3e635', '#be123c', '#1d4ed8', '#f59e0b'][i], { s: 1.0, shades: true, bag: ['#ef4444', '#22d3ee', '#facc15'][i % 3] }); p.g.rotation.y = Math.PI / 2; p.g.position.set(-8 - i * 1.6, 0, 2.4); S.scene.add(p.g); return p; });
    return (lt, d) => { sh.forEach((p, i) => { p.g.position.x = -4 - i * 2.0 + lt * 3.0; p.hop(lt + i * 0.2, 10, 1); });
      ppl.forEach((c, i) => { c.head.rotation.x = 0.45; c.head.rotation.y = Math.sin(lt * 1.5 + i) * 0.3 - 0.2; c.armL.rotation.z = -0.4 - Math.sin(lt * 3 + i) * 0.1; c.armR.rotation.z = 0.4; c.legL.rotation.z = Math.sin(lt * 4 + i) * 0.06; });
      const p = ease(clamp(lt / d)); look(lerp(-1.4, 0.4, p), lerp(3.0, 2.8, p), lerp(14.5, 13.5, p), lerp(-0.8, 0.4, p), 2.0, 1.2); };
  },
  shoesLeave(S) {
    S.scene.background.set('#ffb38a'); S.scene.fog.color.set('#ffb38a');
    shopStreet(S, MAIN, 5);
    const sg = picket(['HOLIDAY  →'], '#fde047', 2.6); sg.position.set(3.5, 0, 0.2); sg.scale.setScalar(1.3); S.scene.add(sg);
    const sh = Array.from({ length: 8 }, (_, i) => { const p = shoePair(['#92400e', '#111827', '#a3e635', '#be123c', '#1d4ed8', '#f59e0b', '#6d28d9', '#111111'][i], { s: 0.9, shades: true, bag: ['#ef4444', '#22d3ee', '#facc15'][i % 3] }); p.g.rotation.y = Math.PI / 2; p.g.position.set(-i * 1.5, 0, 1.4 + (i % 2) * 0.9); S.scene.add(p.g); return p; });
    return (lt, d) => { sh.forEach((p, i) => { p.g.position.x = -i * 1.5 + lt * 2.6; p.hop(lt + i * 0.25, 10, 1); });
      const p = ease(clamp(lt / d)); look(lerp(-12.5, -11.5, p), 1.3, lerp(5.4, 5.0, p), lerp(-4, -1, p), 0.8, 1.8); };
  },
  runnerSocks(S) {
    shopStreet(S, [[0, SOFAS], [-10, BAKERY], [10, COBBLER]], 11); const u = runner({ expr: 'worried', shoes: '#f8fafc', sockOnly: true }); u.socks(); u.g.position.set(-0.4, 0, 1.6); u.g.rotation.y = 0.6; S.scene.add(u.g);
    const sh = [0, 1].map(i => { const p = shoePair(i ? '#a3e635' : '#be123c', { s: 0.6, shades: true, bag: '#22d3ee' }); p.g.rotation.y = Math.PI / 2; p.g.position.set(1.8 + i * 1.7, 0, 2.6); S.scene.add(p.g); return p; });
    return (lt, d) => { sh.forEach((p, i) => { p.g.position.x = 1.4 + i * 1.7 + lt * 1.8; p.hop(lt + i * 0.4, 10, 1); });
      u.armR.rotation.x = -1.5 - Math.sin(lt * 3) * 0.15; u.armR.rotation.z = 0.2; u.armL.rotation.x = -0.6; u.head.rotation.y = 0.15; u.setExpr(lt < 1.2 ? 'worried' : 'nervous');
      u.g.position.x = -0.4 + lt * 0.3; u.legL.rotation.x = Math.sin(lt * 6) * 0.2; u.legR.rotation.x = -Math.sin(lt * 6) * 0.2;
      const p = ease(clamp(lt / d)); look(lerp(2.6, 2.2, p), 3.0, lerp(8.6, 7.8, p), 0.6, 2.2, 1.6); };
  },
  reporterLower(S) {
    shopStreet(S, [[0, COBBLER], [-10, BAKERY], [10, SOFAS]], 8); const r = liveShoes(reporter(0.2, 2.6, 0.05)); S.scene.add(r.g); r.shoeMood('determined');
    const pr = shoePair('#111111', { s: 0.75, shades: true }); pr.g.rotation.y = -Math.PI / 2; pr.g.visible = false; S.scene.add(pr.g);
    const T = 0.6;
    post = (lt) => { if (lt > T && lt < T + 0.3) star(...proj(0.2, 0.4, 2.8).slice(0, 2), 60, 1); };
    return (lt, d) => { if (lt > T) { if (!r.sockd) { r.socks('#f8fafc'); r.sockd = true; } pr.g.visible = true; pr.g.position.set(0.2 - (lt - T) * 0.95, 0, 3.2); pr.hop(lt, 10, 1); }
      const k = easeOut(clamp((lt - 1.2) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 1.2 ? lerp(0, 0.4, ease(clamp((lt - 1.2) / 0.6))) : 0; r.head.rotation.y = lt > 1.2 ? -0.3 * ease(clamp((lt - 1.2) / 0.6)) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0.1, p), 2.8, lerp(12.5, 11.4, p), -0.6, 2.0, 2.2); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['shoeFeetCU', 2.2], ['peopleDragged', 4.3], ['witnessShout', 5.9],
  ['officeMarch', 8.1], ['officeWorkerCU', 10.2], ['bakeryInside', 11.9, { noGround: true }], ['reporterBakery', 13.9],
  ['runnerJog', 16.9], ['runnerDragged', 18.7], ['runnerSofa', 20.3, { noGround: true }], ['sofaShoesCU', 22.3, { noGround: true }], ['witnessStare', 24.3],
  ['mayorDragged', 27.1], ['danceFloor', 29.3, { noGround: true }], ['mayorDanceCU', 30.9, { noGround: true }], ['reporterFollow', 32.6, { noGround: true }], ['reporterCam', 33.95, { noGround: true }],
  ['cobblerShop', 38.3, { noGround: true }], ['cobblerCU', 40.9, { noGround: true }], ['bootReveal', 43.5, { noGround: true }], ['holdReact', 46.7, { noGround: true }],
  ['shoesMarchOut', 47.7, { noGround: true }], ['townSocks', 49.3], ['shoesLeave', 51.6], ['runnerSocks', 53.0], ['reporterLower', 55.0],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['SHOES', 'WHY', 'SKIBIDI', 'PAPERWORK', 'BAKERY', 'MEETING', 'NORMAL', 'SOFA', 'SHOP', 'RACE', 'HAND', 'MAYOR\'S', 'DANCE', 'CONTEST', 'SONG', 'EXPLANATION', 'COBBLER', 'UNION', 'HOLIDAYS', 'SOCKS', 'FRIDAY', 'HOLIDAY', 'WHEREVER']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], o: ['OFFICE WORKER', '#93c5fd'], u: ['RUNNER', '#a3e635'], m: ['MAYOR', '#fde047'], c: ['COBBLER', '#fdba74'], s: ['UNION BOOT', '#fca5a5'] };
