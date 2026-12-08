// ---------- props ----------
function debris(S, origin, dir, n = 18, col = '#e5e7eb', spread = 1, size = 0.3) {
  const r = rng(n * 7 + Math.round(origin.x * 13)); const ps = [];
  for (let i = 0; i < n; i++) {
    const s = size * (0.5 + r()); const b = box(s, s, s, lam(Array.isArray(col) ? col[i % col.length] : col), false, 0.03); b.visible = false; S.scene.add(b);
    ps.push({ b, v: new THREE.Vector3(dir.x * (2 + r() * 4) + (r() - .5) * 5 * spread, dir.y * (2 + r() * 4) + 2 + r() * 4, dir.z * (2 + r() * 4) + (r() - .5) * 5 * spread), rx: r() * 10, ry: r() * 10 });
  }
  return (t) => ps.forEach(p => { if (t < 0) { p.b.visible = false; return; } p.b.visible = true; p.b.position.set(origin.x + p.v.x * t, Math.max(0.15, origin.y + p.v.y * t - 9.8 * t * t / 2), origin.z + p.v.z * t); p.b.rotation.set(p.rx * t, p.ry * t, 0); });
}
// ===== Episode 04: Chickens Become Billionaires =====
// ---------- helpers ----------
function proj(x, y, z) { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }
function star(x, y, s, a = 1, col = '#fff7c2') {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.fillStyle = col; ctx.shadowColor = '#fde047'; ctx.shadowBlur = 18;
  ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * 0.22 : s; const an = i * Math.PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.restore();
}
function sparkleAt(pts, lt, k = 1) { // pts: [[x,y,z],...] world points; twinkle
  pts.forEach(([x, y, z], i) => { const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; const tw = Math.max(0, Math.sin(lt * 7 + i * 2.1)); if (tw > 0.05) star(sx, sy, 34 * tw * k, Math.min(1, tw * 1.4)); });
}
const GOLD = () => lam('#fbbf24', { emissive: 0x6b4500 });
function goldEgg(s = 1) {
  const e = mesh(new THREE.SphereGeometry(0.35, 20, 14), GOLD(), 0.04); e.scale.set(s, s * 1.3, s);
  const hi = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); hi.position.set(-0.14, 0.14, 0.26); e.add(hi);
  return e;
}
function chickFace(expr, shades) {
  const k = 'chk|' + expr + shades; if (faceCache[k]) return faceCache[k];
  const t = canvasTex(256, 256, (g) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256); g.lineCap = 'round';
    const big = expr === 'shock' ? 1.3 : 1, lid = (expr === 'flat' || expr === 'smug') ? 0.45 : 0;
    [[78, 96], [178, 96]].forEach(([x, y]) => {
      g.save(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, y, 26 * big, 30 * big, 0, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = '#15151c'; g.stroke(); g.clip();
      g.fillStyle = '#111'; g.beginPath(); g.arc(x + 2, y + 5, 14 * big, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 8, y - 2, 5, 0, 7); g.fill();
      if (lid) { g.fillStyle = '#fff'; g.fillRect(x - 40, y - 45, 80, 45 * lid + 20); g.strokeStyle = '#15151c'; g.lineWidth = 7; g.beginPath(); g.moveTo(x - 27, y - 25 + 45 * lid); g.lineTo(x + 27, y - 25 + 45 * lid); g.stroke(); }
      g.restore();
    });
    g.strokeStyle = '#7c2d12'; g.lineWidth = 12; const brow = (a, b, c, d) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); };
    if (expr === 'shock') { brow(52, 40, 100, 32); brow(156, 32, 204, 40); }
    else if (expr === 'flat' || expr === 'angry') { brow(52, 52, 100, 64); brow(204, 52, 156, 64); }
    else if (expr === 'raised') { brow(52, 60, 100, 60); brow(156, 30, 204, 40); }
    else if (expr === 'smug') { brow(52, 58, 100, 54); brow(156, 50, 204, 58); }
    else { brow(54, 56, 100, 50); brow(156, 50, 202, 56); }
    if (shades) { g.fillStyle = '#111'; g.beginPath(); g.roundRect(40, 70, 80, 52, 12); g.roundRect(138, 70, 80, 52, 12); g.fill(); g.fillRect(118, 82, 22, 8); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(52, 78, 16, 10); g.fillRect(150, 78, 16, 10); }
  });
  faceCache[k] = t; return t;
}
function makeChicken(o = {}) {
  const wm = lam(o.color || '#fafafa'), om = lam('#f59e0b'), rm = lam('#dc2626');
  const g = new THREE.Group(); const inner = new THREE.Group(); g.add(inner);
  const legs = [];
  [-0.35, 0.35].forEach(x => { const L = new THREE.Group(); L.position.set(x, 0.7, 0); const l = box(0.14, 0.7, 0.14, om, true, 0.03); l.position.y = -0.35; L.add(l); const f = box(0.42, 0.08, 0.5, om, false, 0.03); f.position.set(0, -0.68, 0.12); L.add(f); inner.add(L); legs.push(L); });
  const body = box(1.6, 1.4, 1.8, wm); body.position.y = 1.35; inner.add(body);
  const tail = box(0.9, 0.9, 0.5, wm); tail.position.set(0, 2.0, -0.95); tail.rotation.x = -0.5; inner.add(tail);
  const wings = [-1, 1].map(s => { const W2 = new THREE.Group(); W2.position.set(0.85 * s, 1.85, 0); const w = box(0.2, 0.95, 1.2, lam(o.wing || o.color || '#f1f5f9')); w.position.y = -0.42; W2.add(w); inner.add(W2); return W2; });
  if (o.tie) { const t = box(0.22, 0.6, 0.06, lam(o.tie), false, 0.03); t.position.set(0, 1.45, 0.92); inner.add(t); const c = box(0.6, 0.12, 0.08, lam('#fff'), false, 0.03); c.position.set(0, 1.8, 0.9); inner.add(c); }
  if (o.bowtie) { const b = box(0.5, 0.2, 0.1, lam(o.bowtie), false, 0.03); b.position.set(0, 1.85, 0.92); inner.add(b); }
  const head = new THREE.Group(); head.position.set(0, 2.0, 0.45); inner.add(head);
  let expr = o.expr || 'neutral', shades = !!o.shades;
  const fm = new THREE.MeshToonMaterial({ map: chickFace(expr, shades), gradientMap: grad });
  const hm = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.0, 0.9), [wm, wm, wm, wm, fm, wm]); hm.castShadow = true; hm.position.y = 0.5; addOutline(hm, 0.05); head.add(hm);
  [[-0.25, 1.1, 0.3, 0.35], [0.05, 1.18, 0.32, 0.5], [0.33, 1.1, 0.28, 0.35]].forEach(([x, y, w, h]) => { const c = box(w, h, 0.3, rm, false, 0.035); c.position.set(x, y, 0.1); head.add(c); });
  const beak = box(0.42, 0.16, 0.4, om, false, 0.035); beak.position.set(0, 0.36, 0.62); head.add(beak);
  const jaw = new THREE.Group(); jaw.position.set(0, 0.28, 0.45); head.add(jaw); const lb = box(0.36, 0.1, 0.34, lam('#d97706'), false, 0.03); lb.position.set(0, -0.03, 0.17); jaw.add(lb);
  const wat = box(0.18, 0.3, 0.12, rm, false, 0.03); wat.position.set(0, 0.06, 0.5); head.add(wat);
  if (o.chain) {
    const ch = mesh(new THREE.TorusGeometry(0.62, 0.07, 6, 18), GOLD(), 0.025); ch.rotation.x = 1.25; ch.position.set(0, 1.95, 0.35); inner.add(ch);
    const med = box(0.42, 0.42, 0.1, GOLD(), false, 0.03); med.position.set(0, 1.42, 0.95); inner.add(med);
    const dl = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshBasicMaterial({ map: canvasTex(64, 64, c => { c.fillStyle = '#fbbf24'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#7c4a03'; c.font = '900 52px Cap'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', 32, 36); }), transparent: true })); dl.position.set(0, 1.42, 1.01); inner.add(dl);
  }
  if (o.hat) { const hb = box(1.2, 0.08, 1.1, lam('#111'), false, 0.03); hb.position.set(0, 1.05, 0); head.add(hb); const ht = box(0.75, 0.6, 0.7, lam('#111')); ht.position.set(0, 1.38, 0); head.add(ht); const band = box(0.78, 0.12, 0.73, lam('#7c3aed'), false, 0.02); band.position.set(0, 1.15, 0); head.add(band); }
  if (o.scale) g.scale.setScalar(o.scale);
  const api = {
    g, inner, head, wings, legs, spk: o.spk || null, armL: wings[0], armR: wings[1],
    setExpr(e) { if (e === expr) return; expr = e; fm.map = chickFace(expr, shades); fm.needsUpdate = true; },
    setShades(s) { shades = s; fm.map = chickFace(expr, shades); fm.needsUpdate = true; },
    setMouth(op) { jaw.rotation.x = op ? 0.55 : 0; },
    walk(t, amp = 0.6) { const s = Math.sin(t * 12); legs[0].rotation.x = s * amp; legs[1].rotation.x = -s * amp; inner.position.y = Math.abs(Math.cos(t * 12)) * 0.12; head.position.z = 0.45 + Math.sin(t * 12) * 0.12; },
    peck(t) { const p = Math.max(0, Math.sin(t * 6)); head.rotation.x = p * 0.9; head.position.z = 0.45 + p * 0.3; head.position.y = 2.0 - p * 0.5; },
    flap(t, a = 1) { wings[0].rotation.z = -(0.3 + Math.abs(Math.sin(t * 18)) * 1.0) * a; wings[1].rotation.z = (0.3 + Math.abs(Math.sin(t * 18)) * 1.0) * a; },
  };
  if (o.spk) CHARS.push(api); return api;
}
function tree(S, x, z, s = 1) {
  const g = new THREE.Group(); const tr = box(0.6, 2.4, 0.6, lam('#7c4a1e')); tr.position.y = 1.2; g.add(tr);
  const l1 = box(2.8, 2.0, 2.8, lam('#2f9e44')); l1.position.y = 3.2; g.add(l1); const l2 = box(1.8, 1.3, 1.8, lam('#40c057')); l2.position.y = 4.6; g.add(l2);
  g.position.set(x, 0, z); g.scale.setScalar(s); S.scene.add(g); return g;
}
function barn(S, x, z, ry = 0) {
  const g = new THREE.Group(); const b = box(7, 4.2, 5.5, lam('#c92a2a')); b.position.y = 2.1; g.add(b);
  const rf = box(7.6, 0.3, 3.4, lam('#5c2b1e')); rf.position.set(0, 4.95, -1.3); rf.rotation.x = -0.5; g.add(rf); const rb = box(7.6, 0.3, 3.4, lam('#5c2b1e')); rb.position.set(0, 4.95, 1.3); rb.rotation.x = 0.5; g.add(rb);
  const gab = mesh(new THREE.CylinderGeometry(0.01, 3.0, 1.6, 4, 1), lam('#c92a2a'), 0); gab.rotation.y = Math.PI / 4; gab.scale.set(1.6, 1, 1.25); gab.position.y = 5.0; g.add(gab);
  const door = box(2.6, 2.8, 0.15, lam('#f8f9fa'), false, 0.05); door.position.set(0, 1.4, 2.8); g.add(door);
  const dx = box(2.4, 0.18, 0.1, lam('#c92a2a'), false, 0.02); dx.position.set(0, 1.4, 2.9); dx.rotation.z = 0.85; g.add(dx); const dx2 = dx.clone(); dx2.rotation.z = -0.85; g.add(dx2);
  const lof = box(1.2, 1.0, 0.12, lam('#f8f9fa'), false, 0.04); lof.position.set(0, 3.6, 2.8); g.add(lof);
  g.position.set(x, 0, z); g.rotation.y = ry; S.scene.add(g); return g;
}
function fence(S, x0, x1, z) { const m = lam('#f1e3c8'); for (let x = x0; x <= x1; x += 1.4) { const p = box(0.2, 1.3, 0.2, m, true, 0.03); p.position.set(x, 0.65, z); S.scene.add(p); } [0.45, 1.0].forEach(y => { const r = box(x1 - x0 + 0.3, 0.14, 0.12, m, false, 0.03); r.position.set((x0 + x1) / 2, y, z); S.scene.add(r); }); }
function hay(S, x, z, r = 0) { const h = box(1.6, 1.0, 1.0, lam('#f2c94c')); h.position.set(x, 0.5, z); h.rotation.y = r; S.scene.add(h); return h; }
function farm(S) {
  barn(S, -3, -9); fence(S, -14, 14, -3.2); hay(S, 3.5, -5.2, 0.3); hay(S, 4.6, -5.4, -0.2); const h3 = hay(S, 4.0, -5.3); h3.position.y = 1.5;
  tree(S, -12, -12, 1.2); tree(S, 9, -13, 1.1); tree(S, 14, -8, 0.9);
  town(S, { rows: [[-30, 6]], minF: 1, maxF: 3, seed: 12 });
  cloud(S, -20, 30, -80, 1.6); cloud(S, 25, 36, -90, 1.3);
}
function sportsCar(col = '#facc15') {
  const g = new THREE.Group(); const m = lam(col);
  const body = box(5.0, 0.75, 2.3, m); body.position.y = 0.75; g.add(body);
  const nose = box(1.3, 0.45, 2.2, m); nose.position.set(2.9, 0.6, 0); g.add(nose);
  const ws = box(0.12, 0.7, 2.0, lam('#a5d8ff')); ws.position.set(1.15, 1.45, 0); ws.rotation.z = 0.5; g.add(ws);
  const sp = box(0.6, 0.12, 2.4, lam('#111')); sp.position.set(-2.45, 1.75, 0); g.add(sp); [-0.8, 0.8].forEach(z => { const p = box(0.12, 0.6, 0.12, lam('#111'), false, 0.02); p.position.set(-2.45, 1.4, z); g.add(p); });
  const stripe = box(5.02, 0.18, 0.5, lam('#111'), false, 0.0); stripe.position.set(0, 1.07, 0); g.add(stripe);
  const wheels = [];
  [[-1.6, 1.15], [-1.6, -1.15], [1.9, 1.15], [1.9, -1.15]].forEach(([x, z]) => { const w = new THREE.Group(); w.position.set(x, 0.5, z); const t = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.4, 14), lam('#1f1f24'), 0.04); t.rotation.x = Math.PI / 2; w.add(t); const hub = box(0.5, 0.14, 0.44, lam('#d1d5db'), false, 0); w.add(hub); g.add(w); wheels.push(w); });
  [-1, 1].forEach(s => { const l = box(0.1, 0.2, 0.5, lam('#fef08a', { emissive: 0x887700 }), false, 0.02); l.position.set(3.56, 0.7, 0.7 * s); g.add(l); });
  g.spin = (a) => wheels.forEach(w => w.rotation.z = -a);
  return g;
}
function seat(c, chicken) { if (chicken) { c.g.position.y = 0.0; } else { c.legL.rotation.x = c.legR.rotation.x = -1.4; c.g.position.y = -0.35; } }
const FARMER = { shirt: '#e03131', pants: '#1c7ed6', cap: '#f59f00', expr: 'smile', skin: '#e8b48a', belt: '#1c7ed6', collar: '#e03131', spk: 'f' };
const DEALER = { shirt: '#fde047', jacket: '#0ea5e9', tie: '#111', pants: '#0c4a6e', hair: '#111', quiff: true, expr: 'smile', skin: '#d9a77a' };
const ACCT = { shirt: '#f1f5f9', jacket: '#475569', tie: '#16a34a', pants: '#334155', hair: '#a16207', acc: 'glasses', expr: 'nervous' };
const COP = { shirt: '#1e3a8a', pants: '#1e3a8a', cap: '#1e3a8a', expr: 'confused', logo: '#facc15', collar: '#1e40af', skin: '#8d5a3b' };
const TYC = { chain: true, shades: true, expr: 'flat', scale: 1.15, spk: 'c' };
function reporter(x, z, ry = 0) { const r = makeChar(REPORTER); micProp(r.armR); r.armR.rotation.x = -1.3; r.g.position.set(x, 0, z); r.g.rotation.y = ry; return r; }
function streetBg(S, seed = 5) { town(S, { rows: [[-6, 7], [-16, 6]], minF: 1, maxF: 3, seed }); tree(S, -7, -1.5, 0.8); tree(S, 8, -1.5, 0.8); cloud(S, -15, 28, -70, 1.4); cloud(S, 22, 34, -90, 1.2); }
function eggPileAt(S, x, z, n = 30, seed = 3) { const r = rng(seed); const es = []; for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * 1.6; const lay = Math.floor(i / 12); const e = goldEgg(0.8 + r() * 0.3); e.position.set(x + Math.cos(a) * rr * (1 - lay * 0.3), 0.4 + lay * 0.55, z + Math.sin(a) * rr * (1 - lay * 0.3)); e.rotation.z = (r() - .5) * 1.2; S.scene.add(e); es.push(e); } return es; }
function moneyRain(S, n = 30, area = 8, y0 = 9, seed = 9) { // falling gold eggs
  const r = rng(seed); const es = []; for (let i = 0; i < n; i++) { const e = goldEgg(0.7); S.scene.add(e); es.push({ e, x: (r() - .5) * area, z: (r() - .5) * area * 0.6, t0: r() * 1.6, s: r() * 6 }); }
  return (lt, cx = 0, cz = 0) => es.forEach(o => { const t = lt - o.t0; const y = Math.max(0.45, y0 - 9.8 * t * t / 2); o.e.visible = t > 0; o.e.position.set(cx + o.x, y, cz + o.z); o.e.rotation.set(t * o.s, 0, t * 2); });
}
function office(S) {
  room(S, 14, 12, 6.5, '#e7f5ff', '#8b5a2b', { light: 22 });
  const win = labelBox(4.2, 2.6, 0.2, [''], '#74c0fc', '#fff', 40); win.position.set(-3, 3.8, -5.85); S.scene.add(win);
  const plaque = labelBox(4.2, 1.0, 0.15, ['CLUCK CAPITAL'], '#7c4a03', '#fde047', 66); plaque.position.set(2.8, 4.6, -5.85); S.scene.add(plaque);
  const desk = box(4.4, 1.5, 1.6, lam('#6b3e26')); desk.position.set(0, 0.75, -1.6); S.scene.add(desk);
  const top = box(4.6, 0.12, 1.8, lam('#3b2414'), false, 0.03); top.position.set(0, 1.56, -1.6); S.scene.add(top);
  const pile = []; [[-1.5, 0], [-1.1, 0.2], [-1.3, -0.3], [1.4, 0.1], [1.7, -0.2], [1.2, -0.3], [-1.3, 0, 0.55], [1.45, -0.1, 0.55]].forEach(([x, dz, dy = 0]) => { const e = goldEgg(0.8); e.position.set(x, 1.95 + dy, -1.6 + dz); S.scene.add(e); pile.push(e); });
  for (let i = 0; i < 4; i++) { const st = box(0.9, 0.4, 0.7, lam('#f8f9fa'), false, 0.03); st.position.set(5.6, 0.2 + i * 0.4, -4.5 + (i % 2) * 0.1); S.scene.add(st); }
  const plant = box(0.9, 2.2, 0.9, lam('#2f9e44')); plant.position.set(-6, 1.1, -4.6); S.scene.add(plant);
  return pile;
}
function restaurantIn(S) {
  room(S, 20, 16, 7, '#fff3bf', '#a0522d', { light: 24, ceil: '#fff9db' });
  const menu = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.0, 0.2), [lam('#3b2414'), lam('#3b2414'), lam('#3b2414'), lam('#3b2414'), new THREE.MeshBasicMaterial({ map: canvasTex(1024, 640, (g) => {
    g.fillStyle = '#1f2d1f'; g.fillRect(0, 0, 1024, 640); g.lineWidth = 18; g.strokeStyle = '#7c4a03'; g.strokeRect(9, 9, 1006, 622);
    g.fillStyle = '#fde047'; g.font = '900 78px Cap'; g.textAlign = 'center'; g.fillText('MENU', 512, 100);
    g.font = '900 50px Cap'; g.textAlign = 'left'; g.fillStyle = '#f8f9fa';
    [['BIRDSEED', '900 GOLD'], ['DELUXE BIRDSEED', '2,000 GOLD'], ['BIRDSEED SOUP', '5,000 GOLD'], ['A CUP OF WATER', '50 GOLD']].forEach(([a, b], i) => { g.fillStyle = '#f8f9fa'; g.fillText(a, 70, 210 + i * 110); g.textAlign = 'right'; g.fillStyle = '#ffd43b'; g.fillText(b, 954, 210 + i * 110); g.textAlign = 'left'; });
  }) }), lam('#3b2414')]); addOutline(menu); menu.position.set(0, 4.0, -7.8); S.scene.add(menu);
  for (let i = 0; i < 4; i++) { const lamp = box(0.7, 0.5, 0.7, lam('#ffd43b', { emissive: 0x997700 }), false, 0.03); lamp.position.set(-7.5 + i * 5, 6.5, -1); S.scene.add(lamp); }
  const ban = labelBox(5, 1.0, 0.15, ['THE GOLDEN NEST'], '#c92a2a', '#fff', 64); ban.position.set(-6.5, 5.6, -7.8); S.scene.add(ban);
  return menu;
}
function diner(S, x, z, ry = 0, o = {}) {
  const t = box(2.0, 1.3, 1.6, lam('#f8f9fa')); t.position.set(x, 0.65, z); S.scene.add(t);
  const bowl = mesh(new THREE.CylinderGeometry(0.4, 0.28, 0.3, 12), lam('#4dabf7'), 0.03); bowl.position.set(x, 1.45, z); S.scene.add(bowl);
  for (let i = 0; i < 6; i++) { const s = box(0.1, 0.1, 0.1, lam('#e8a33d'), false, 0); s.position.set(x + (i % 3 - 1) * 0.15, 1.62, z + (i > 2 ? 0.1 : -0.1)); S.scene.add(s); }
  const c = makeChicken({ scale: 0.55, bowtie: o.bow, hat: o.hat, expr: 'neutral', ...o }); c.g.position.set(x + Math.sin(ry) * -1.5, 0, z + Math.cos(ry) * -1.5); c.g.rotation.y = ry; S.scene.add(c.g); return c;
}

// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    farm(S); const r = rng(4); const cs = [];
    for (let i = 0; i < 7; i++) { const c = makeChicken({ scale: 0.5 }); c.g.position.set(-6 + i * 2 + r(), 0, -1 + r() * 2.5); c.g.rotation.y = r() * 6; S.scene.add(c.g); cs.push(c); }
    const eggs = eggPileAt(S, 1.5, 0.2, 5, 7);
    post = (lt) => sparkleAt(eggs.map(e => [e.position.x, e.position.y + 0.3, e.position.z]), lt, 0.8);
    return (lt, d) => { const p = easeIn(clamp(lt / d)); cs.forEach((c, i) => c.peck(lt + i)); look(lerp(-2, 1.2, p), lerp(12, 3.4, p), lerp(26, 6.5, p), lerp(-1, 1.2, p), lerp(2.5, 1.0, p), lerp(-6, 0, p)); };
  },
  eggPop(S) {
    farm(S); const nest = box(2.2, 0.4, 2.2, lam('#f2c94c')); nest.position.set(0, 0.2, 0); S.scene.add(nest);
    const c = makeChicken({ scale: 0.9, expr: 'neutral' }); c.g.position.set(0, 0.35, -0.2); c.g.rotation.y = 0.5; S.scene.add(c.g);
    const egg = goldEgg(1.1); S.scene.add(egg); egg.visible = false;
    const db = debris(S, new THREE.Vector3(0, 0.5, 0.6), new THREE.Vector3(0, 0.5, 1), 14, ['#f2c94c', '#ffe066'], 1, 0.18);
    post = (lt) => { if (lt > 0.62) sparkleAt([[0.4, 0.9, 1.6], [1.4, 0.7, 2.2], [0.9, 1.4, 1.8]], lt, 1.4); };
    return (lt) => {
      const T = 0.6; const k = lt < T ? Math.sin(lt * 30) * 0.04 * (lt / T) : 0;
      const sq = lt > T - 0.15 && lt < T + 0.25 ? Math.sin((lt - T + 0.15) / 0.4 * Math.PI) : 0;
      c.inner.scale.set(1 + sq * 0.2, 1 - sq * 0.25, 1 + sq * 0.2); c.inner.position.x = k;
      c.setExpr(lt < T ? 'neutral' : lt < T + 0.6 ? 'shock' : 'smug'); c.flap(lt, lt > T && lt < T + 0.5 ? 1 : 0);
      if (lt > T) { egg.visible = true; const t = lt - T; egg.position.set(0.3 + t * 0.9, 0.6 + Math.max(0, 1.2 * t - 3 * t * t), 0.8 + Math.min(1.6, t * 1.8)); egg.rotation.x = t * 5; }
      db(lt - T);
      look(1.8 + lt * 0.3, 1.6, 6.2 - lt * 0.6, 0.4, 1.6, 0.3, lt > T && lt < T + 0.25 ? 0.06 : 0, lt);
    };
  },
  eggPile(S) {
    farm(S); const eggs = eggPileAt(S, 0, 0, 34, 5); const rain = moneyRain(S, 16, 5, 10, 4);
    const cs = []; [[-2.6, 0.5, 0.7], [2.5, 0.8, -0.8], [-1.2, 2.4, 0.2]].forEach(([x, z, ry]) => { const c = makeChicken({ scale: 0.6, expr: 'smug' }); c.g.position.set(x, 0, z); c.g.rotation.y = ry; S.scene.add(c.g); cs.push(c); });
    post = (lt) => sparkleAt(eggs.filter((e, i) => i % 3 === 0).map(e => [e.position.x, e.position.y + 0.25, e.position.z]), lt, 1);
    return (lt, d) => { rain(lt, 0, 0); cs.forEach((c, i) => { c.head.rotation.y = Math.sin(lt * 2 + i) * 0.4; }); const a = lerp(-0.6, 0.5, ease(lt / d)); look(Math.sin(a) * 8, 3.4, Math.cos(a) * 8, 0, 1.2, 0); };
  },
  witnessShout(S) {
    farm(S); const w = makeChar(WITNESS); w.g.position.set(0, 0, 0.5); S.scene.add(w.g);
    const basket = box(1.1, 0.6, 0.8, lam('#a16207')); basket.position.set(0, -1.3, 0.35); w.armR.add(basket); w.armR.rotation.x = -0.5;
    [-0.25, 0.25].forEach(x => { const e = goldEgg(0.6); e.position.set(x, -0.95, 0.35); w.armR.add(e); });
    return (lt) => {
      const T = 0.45; if (lt < T) { w.setExpr('worried'); w.head.rotation.y = 0; } else { w.setExpr('shock'); w.armL.rotation.x = -2.8; w.armL.rotation.z = Math.sin(lt * 14) * 0.25; w.g.position.y = lt < T + 0.2 ? back((lt - T) / 0.2) * 0.15 : 0.15 - (lt - T - 0.2) * 0.1; }
      look(0.4, 3.1, lerp(6.5, 4.4, easeOut(clamp(lt / 1.2))), 0, 2.9, 0.5, lt > T && lt < T + 0.5 ? 0.07 : 0, lt);
    };
  },
  farmerEgg(S) {
    farm(S); const f = makeChar(FARMER); f.g.position.set(0, 0, 0.5); S.scene.add(f.g);
    const egg = goldEgg(1.0); egg.position.set(0, -1.6, 0.1); f.armR.add(egg);
    const cs = []; for (let i = 0; i < 3; i++) { const c = makeChicken({ scale: 0.45 }); c.g.position.set(-2.5 + i * 2.4, 0, -0.8 - (i % 2)); c.g.rotation.y = 0.4 * i; S.scene.add(c.g); cs.push(c); }
    post = (lt) => { const p = new THREE.Vector3(); egg.getWorldPosition(p); sparkleAt([[p.x + 0.4, p.y + 0.4, p.z + 0.2], [p.x - 0.4, p.y + 0.1, p.z + 0.3], [p.x, p.y + 0.6, p.z]], lt, 1.3); };
    return (lt, d) => {
      const up = easeOut(clamp(lt / 0.5)); f.armR.rotation.x = -lerp(0.3, 3.0, up); f.armR.rotation.z = 0.15; f.armL.rotation.z = -0.3 + Math.sin(lt * 8) * 0.1; f.head.rotation.x = -0.2 * up;
      cs.forEach((c, i) => c.peck(lt + i * 0.7));
      const a = lerp(0.5, -0.2, ease(lt / d)); look(Math.sin(a) * 6.5, 1.6, 0.5 + Math.cos(a) * 6.5, 0, 3.6, 0.5);
    };
  },
  trade(S) {
    const show = makeHouse({ wall: '#e9ecef', roof: '#0ea5e9', floors: 1 }); show.g.position.set(0, 0, -9); show.g.scale.set(2.6, 1.4, 1); S.scene.add(show.g);
    const sign = labelBox(8, 1.4, 0.3, ['FAST CARS LOT'], '#0ea5e9', '#fff', 70); sign.position.set(0, 4.8, -6.3); S.scene.add(sign);
    const car1 = sportsCar('#facc15'); car1.position.set(-1.5, 0, -3.2); car1.rotation.y = 0.35; S.scene.add(car1);
    const flags = []; for (let i = 0; i < 7; i++) { const fl = box(0.5, 0.4, 0.05, lam(['#ef4444', '#facc15', '#3b82f6'][i % 3]), false, 0.02); fl.position.set(-9 + i * 3, 6.6, -5.5); S.scene.add(fl); flags.push(fl); }
    const f = makeChar(FARMER); f.g.position.set(-1.3, 0, 1.6); f.g.rotation.y = 1.2; S.scene.add(f.g);
    const dl = makeChar(DEALER); dl.g.position.set(1.4, 0, 1.6); dl.g.rotation.y = -1.2; S.scene.add(dl.g);
    const egg = goldEgg(0.9); S.scene.add(egg);
    const key = box(0.3, 0.12, 0.6, lam('#adb5bd'), false, 0.02); S.scene.add(key);
    post = (lt) => sparkleAt([[egg.position.x, egg.position.y + 0.4, egg.position.z]], lt, 1);
    return (lt, d) => {
      const p = clamp((lt - 0.3) / 0.5); f.armR.rotation.x = -1.4 * Math.min(1, lt / 0.3); dl.armL.rotation.x = -1.4 * clamp((lt - 0.4) / 0.3);
      egg.position.set(lerp(-0.4, 0.5, ease(p)), 2.2 + Math.sin(p * Math.PI) * 0.6, 1.9);
      if (lt > 0.8) { dl.setExpr('shock'); dl.g.position.y = lt < 1.0 ? back((lt - 0.8) / 0.2) * 0.25 : 0.25; }
      const kt = clamp((lt - 1.0) / 0.45); key.visible = lt > 1.0; key.position.set(lerp(1.0, -0.8, kt), 2.4 + Math.sin(kt * Math.PI) * 1.4, 1.9); key.rotation.z = kt * 12;
      if (lt > 1.45) { f.setExpr('smile'); f.armL.rotation.x = -2.4; }
      flags.forEach((fl, i) => fl.rotation.y = Math.sin(lt * 6 + i) * 0.5);
      look(0.3, 3.6, 9.4 - lt * 0.6, 0, 2.6, 0.8, lt > 0.8 && lt < 1.0 ? 0.04 : 0, lt);
    };
  },
  carDrive(S) {
    streetBg(S, 8);
    const car = sportsCar('#facc15'); S.scene.add(car);
    const f = makeChar({ ...FARMER, acc: 'shades', expr: 'smile' }); seat(f); f.g.rotation.y = Math.PI / 2; f.g.position.x = -0.3; f.g.position.z = 0.5; car.add(f.g);
    const c = makeChicken({ scale: 0.55, shades: true, expr: 'smug' }); c.g.rotation.y = Math.PI / 2; c.g.position.set(-0.3, 0.6, -0.5); car.add(c.g);
    const dust = []; for (let i = 0; i < 14; i++) { const p = box(0.4, 0.4, 0.4, lam('#d6c7a1'), false, 0.02); S.scene.add(p); dust.push(p); }
    return (lt, d) => {
      const x = -14 + lt * 14; car.position.set(x, Math.sin(lt * 30) * 0.03, 6.5); car.spin(lt * 30);
      c.flap(lt, 0.6); c.head.rotation.y = -0.5; f.armL.rotation.x = f.armR.rotation.x = -1.0; f.head.rotation.y = -0.6;
      dust.forEach((p, i) => { const age = ((lt * 4 + i / 14 * 1.0) % 1); p.position.set(x - 3.2 - age * 3, 0.3 + age * 1.0, 6.5 + (i % 3 - 1) * 0.7); p.scale.setScalar(1 - age * 0.8); });
      look(x + 7.5, 2.2, 15, x, 1.8, 6.5, 0.02, lt);
    };
  },
  reporterNormal(S) {
    streetBg(S, 6); const r = reporter(0, 11.5); S.scene.add(r.g);
    const car = sportsCar('#facc15'); car.rotation.y = 0; S.scene.add(car);
    const fc = makeChar({ ...FARMER, acc: 'shades', spk: null }); seat(fc); fc.g.rotation.y = Math.PI / 2; fc.g.position.x = -0.3; fc.g.position.z = 0.5; car.add(fc.g);
    const papers = []; const rr = rng(2); for (let i = 0; i < 10; i++) { const p = box(0.45, 0.02, 0.6, lam('#f8f9fa'), false, 0.02); S.scene.add(p); papers.push({ p, vx: 2 + rr() * 4, vy: 1 + rr() * 3, s: rr() * 8, x0: (rr() - .5) * 2 }); }
    return (lt, d) => {
      const T = 0.3; const x = -30 + (lt - T) * 40; car.position.set(x, 0, 6.5); car.spin(lt * 40);
      papers.forEach(o => { const t = lt - 0.95; if (t < 0) { o.p.position.set(o.x0, 0.05, 8.5); return; } o.p.position.set(o.x0 + o.vx * t, Math.max(0.05, 0.05 + o.vy * t * 1.6 - 1.2 * t * t), 8.5 + Math.sin(t * 3 + o.s)); o.p.rotation.set(t * o.s, t * 3, t * 2); });
      r.head.rotation.y = lt > 0.75 && lt < 1.3 ? -0.5 : 0; r.g.rotation.y = lt > 0.9 && lt < 1.2 ? -0.1 : 0;
      look(0.6, 3.3, 18.5 - lt * 0.5, 0, 2.8, 9, lt > 0.9 && lt < 1.2 ? 0.05 : 0, lt);
    };
  },
  witnessReact(S) {
    streetBg(S, 9); const w = makeChar({ ...WITNESS, expr: 'nervous' }); w.g.position.set(0, 0, 9); S.scene.add(w.g);
    post = (lt) => { if (lt > 0.4) { const [x, y] = proj(0.7, 3.7, 9.6); ctx.save(); ctx.fillStyle = '#74c0fc'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; const dy = (lt - 0.4) * 120; ctx.beginPath(); ctx.ellipse(x, y + dy, 18, 28, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); } };
    return (lt) => { w.head.rotation.y = lerp(-0.7, 0.8, ease(clamp(lt / 1.0))); w.armL.rotation.x = -0.3; look(0, 3.1, 14.4 - lt * 0.4, 0, 3.0, 9); };
  },
  carHold(S) {
    streetBg(S, 4); const car = sportsCar('#facc15'); car.position.set(0, 0, 6.5); car.rotation.y = -0.55; S.scene.add(car);
    const f = makeChar({ ...FARMER, acc: 'shades', expr: 'smug' }); seat(f); f.g.rotation.y = Math.PI / 2; f.g.position.set(-0.3, -0.35, 0.5); car.add(f.g);
    const c = makeChicken({ scale: 0.55, shades: false, expr: 'flat' }); c.g.rotation.y = Math.PI / 2; c.g.position.set(-0.3, 0.6, -0.5); car.add(c.g);
    const trunkEggs = []; for (let i = 0; i < 8; i++) { const e = goldEgg(0.6); e.position.set(-2.0 + (i % 4) * 0.25, 1.3 + Math.floor(i / 4) * 0.3, -0.8 + (i % 4) * 0.5); car.add(e); trunkEggs.push(e); }
    post = (lt) => { sparkleAt(trunkEggs.slice(0, 4).map(e => { const p = new THREE.Vector3(); e.getWorldPosition(p); return [p.x, p.y + 0.3, p.z]; }), lt, 1); if (lt > 1.3) { const s = lt < 1.5 ? back((lt - 1.3) / 0.2) : 1; bigText('1 EGG', 520, 120, '#ffd23f', s, -0.05); bigText('= 1 CAR', 660, 90, '#fff', s, -0.05); } };
    return (lt, d) => {
      f.armL.rotation.x = -1.2; f.head.rotation.y = -0.3; c.head.rotation.y = -0.5;
      if (lt > 0.9) { c.setShades(true); c.setExpr('smug'); } c.head.position.y = 2.0 + (lt > 0.9 && lt < 1.1 ? (lt - 0.9) * 1.0 : 0);
      look(5.5 - lt * 0.4, 2.8, 14.5 - lt * 0.8, 0, 1.7, 6.5);
    };
  },
  office(S) {
    office(S);
    const t = makeChicken({ ...TYC }); t.g.position.set(0, 0, -3.3); S.scene.add(t.g);
    const a = makeChar(ACCT); a.g.position.set(2.8, 0, -0.6); a.g.rotation.y = -0.9; S.scene.add(a.g);
    const calc = box(0.6, 0.12, 0.8, lam('#495057'), false, 0.03); calc.position.set(0, -1.25, 0.35); a.armR.add(calc);
    const c2 = makeChicken({ scale: 0.5, tie: '#1c7ed6' }); c2.g.position.set(-3.6, 0, -0.6); c2.g.rotation.y = 0.8; S.scene.add(c2.g);
    return (lt, d) => { const p = ease(lt / d); t.wings[1].rotation.z = 0.4 + Math.sin(lt * 3) * 0.1; a.armR.rotation.x = -1.0 + Math.sin(lt * 20) * 0.05; a.armL.rotation.x = -0.9 + Math.abs(Math.sin(lt * 16)) * 0.3; a.head.rotation.x = 0.3; c2.walk(lt, 0.4); c2.g.position.x = -3.6 + lt * 0.6; look(lerp(-2, 1, p), 4.4, lerp(8.5, 6.5, p), 0, 2.3, -1.8); };
  },
  chickenCount(S) {
    office(S); const t = makeChicken({ ...TYC }); t.g.position.set(0, 0, -3.3); S.scene.add(t.g);
    return (lt) => { t.wings[0].rotation.z = -0.4; t.wings[1].rotation.x = lt > 0.5 ? -1.2 : 0; t.wings[1].rotation.z = 0.5; t.head.rotation.x = lt > 0.3 ? 0.08 : 0; look(0.3, 3.1, 1.6 - lt * 0.3, 0, 2.85, -3.3); };
  },
  accountantSweat(S) {
    office(S); const a = makeChar({ ...ACCT, expr: 'nervous' }); a.g.position.set(1.8, 0, 0); a.g.rotation.y = -0.2; S.scene.add(a.g);
    const calc = box(0.6, 0.12, 0.8, lam('#495057'), false, 0.03); calc.position.set(0, -1.25, 0.35); a.armR.add(calc);
    const papers = []; const r = rng(6); for (let i = 0; i < 14; i++) { const p = box(0.45, 0.02, 0.6, lam(i % 3 ? '#f8f9fa' : '#ffe066'), false, 0.02); S.scene.add(p); papers.push({ p, x: (r() - .5) * 6, z: (r() - .5) * 2, s: r() * 5, sp: 0.6 + r() }); }
    post = (lt) => { const [x, y] = proj(2.4, 3.6, 0.5); [0, 0.5].forEach((o, i) => { const k = ((lt + o) % 1); ctx.save(); ctx.fillStyle = '#74c0fc'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(x + i * 40, y + k * 160, 16, 24, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }); };
    return (lt) => {
      a.armR.rotation.x = -1.0; a.armL.rotation.x = -0.9 + Math.abs(Math.sin(lt * 22)) * 0.35; a.head.rotation.y = Math.sin(lt * 9) * 0.08;
      papers.forEach(o => { o.p.position.set(1.8 + o.x + Math.sin(lt * 2 + o.s) * 0.5, 6.4 - ((lt * o.sp * 2 + o.s) % 6.3), o.z); o.p.rotation.set(lt * o.s, lt, lt * 2); });
      look(2.3, 3.3, 5.4 - lt * 0.3, 1.8, 2.8, 0);
    };
  },
  witnessWindow(S) {
    const bld = makeHouse({ wall: '#dee2e6', roof: '#343a40', floors: 2 }); bld.g.position.set(0, 0, -4); bld.g.scale.set(2.2, 1, 1); S.scene.add(bld.g);
    const sg = labelBox(6.5, 1.1, 0.3, ['CLUCK CAPITAL'], '#7c4a03', '#fde047', 70); sg.position.set(0, 5.6, -1.3); S.scene.add(sg);
    town(S, { rows: [[-18, 6]], minF: 1, maxF: 3, seed: 21 });
    const w = makeChar({ ...WITNESS, expr: 'shock' }); w.g.position.set(0, 0, 4.0); S.scene.add(w.g);
    const cs = []; for (let i = 0; i < 4; i++) { const c = makeChicken({ scale: 0.5, tie: ['#1c7ed6', '#e03131', '#2f9e44', '#7048e8'][i], hat: i === 2 }); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); cs.push(c); }
    return (lt) => {
      cs.forEach((c, i) => { c.g.position.set(-9 + i * 2.2 + lt * 2.2, 0, 0.8); c.walk(lt + i * 0.3, 0.5); });
      w.armL.rotation.x = 0; w.armR.rotation.x = 0; w.armL.rotation.z = -2.3 + Math.sin(lt * 10) * 0.25; w.armR.rotation.z = 2.3 - Math.sin(lt * 10) * 0.25;
      w.setExpr(lt < 0.5 ? 'shock' : 'angry');
      look(0.6, 3.4, lerp(11.5, 9.6, easeOut(clamp(lt / 2))), 0, 2.9, 3.5, lt > 0.4 && lt < 0.7 ? 0.08 : 0, lt);
    };
  },
  officeWide(S) {
    room(S, 26, 18, 7.5, '#e7f5ff', '#8b5a2b', { light: 26 });
    const banner = labelBox(9, 1.4, 0.2, ['GOLD EGG DEPARTMENT'], '#7c4a03', '#fde047', 60); banner.position.set(0, 6.2, -8.8); S.scene.add(banner);
    const cs = []; const r = rng(11);
    for (let row = 0; row < 3; row++) for (let col = 0; col < 4; col++) {
      const x = -7.5 + col * 5, z = -6 + row * 4; const dk = box(2.4, 1.2, 1.2, lam('#a0522d')); dk.position.set(x, 0.6, z); S.scene.add(dk);
      for (let k = 0; k < 3; k++) { const e = goldEgg(0.55); e.position.set(x - 0.6 + k * 0.6, 1.45, z); S.scene.add(e); }
      const c = makeChicken({ scale: 0.5, tie: ['#1c7ed6', '#e03131', '#2f9e44', '#7048e8'][(row + col) % 4] }); c.g.position.set(x, 0, z - 1.2); S.scene.add(c.g); cs.push({ c, o: r() * 6 });
    }
    const a = makeChar({ ...ACCT, expr: 'worried' }); a.g.position.set(1.5, 0, 6.5); a.g.rotation.y = Math.PI; S.scene.add(a.g);
    const stack = box(1.0, 1.6, 0.8, lam('#f8f9fa')); stack.position.set(0, -1.6, 0.5); a.armL.add(stack); a.armL.rotation.x = -1.2; a.armR.rotation.x = -1.2;
    return (lt, d) => { cs.forEach(({ c, o }) => { c.head.rotation.x = Math.max(0, Math.sin(lt * 8 + o)) * 0.4; c.wings[1].rotation.x = -0.8 + Math.sin(lt * 14 + o) * 0.3; }); a.walk(lt, 0.4); a.g.position.z = 4.5 - lt * 1.2; a.armL.rotation.x = a.armR.rotation.x = -1.2; const p = ease(lt / d); look(lerp(-8, 6, p), 7.5, 12, 0, 1.5, -2); };
  },
  flockMarch(S) {
    town(S, { rows: [[-18, 6], [-28, 6]], minF: 1, maxF: 3, seed: 14 }); tree(S, -9, -10, 0.9); tree(S, 9, -11, 0.9); cloud(S, -15, 28, -70, 1.4); const cs = []; for (let i = 0; i < 18; i++) { const c = makeChicken({ scale: 0.5, tie: i % 3 === 0 ? '#e03131' : null, hat: i % 5 === 0 }); c.g.rotation.y = 0; S.scene.add(c.g); cs.push({ c, x: (i % 6 - 2.5) * 1.5, z: -Math.floor(i / 6) * 1.8 }); }
    const t = makeChicken({ ...TYC, spk: null }); S.scene.add(t.g);
    const flag = labelBox(2.2, 1.3, 0.1, ['CLUCK', 'CAPITAL'], '#7c4a03', '#fde047', 90); S.scene.add(flag); const pole = box(0.12, 3, 0.12, lam('#495057'), false, 0.03); S.scene.add(pole);
    return (lt, d) => {
      const z0 = -1 + lt * 2.5;
      cs.forEach(({ c, x, z }, i) => { c.g.position.set(x, 0, z0 + z - 2.5); c.walk(lt + i * 0.13, 0.6); });
      t.g.position.set(0, 0, z0 + 0.5); t.walk(lt, 0.4); t.wings[1].rotation.z = 2.4; t.head.rotation.y = Math.sin(lt * 2) * 0.2;
      pole.position.set(1.4, 3.1, z0 + 0.6); flag.position.set(2.5, 4.0, z0 + 0.6); flag.rotation.y = Math.sin(lt * 5) * 0.15;
      look(4.5, 3.4, z0 + 8.5, 0, 1.4, z0 - 2.5, 0.02, lt);
    };
  },
  soldSigns(S) {
    const hs = town(S, { rows: [[-3, 7]], minF: 1, maxF: 3, seed: 17 }); cloud(S, 0, 30, -60, 1.5);
    const signs = hs.map((h, i) => { const g = new THREE.Group(); const s = labelBox(2.6, 1.5, 0.2, ['SOLD'], '#e03131', '#fff', 150); s.position.y = 2.2; g.add(s); const p = box(0.2, 1.6, 0.2, lam('#7c4a1e'), false, 0.03); p.position.y = 0.8; g.add(p); g.position.set(h.g.position.x + 1.5, 0, 0.8); S.scene.add(g); return g; });
    const dbs = signs.map(g => debris(S, new THREE.Vector3(g.position.x, 0.2, 0.8), new THREE.Vector3(0, 0.3, 0.4), 8, ['#a8e6a3', '#8d6e63'], 1, 0.22));
    const c = makeChicken({ scale: 0.6, tie: '#e03131' }); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g);
    return (lt, d) => {
      let shake = 0; signs.forEach((g, i) => { const t0 = 0.15 + i * 0.22; const k = clamp((lt - t0) / 0.25); g.position.y = (1 - easeIn(k)) * 14; const sq = lt > t0 + 0.25 && lt < t0 + 0.45 ? Math.sin((lt - t0 - 0.25) / 0.2 * Math.PI) : 0; g.scale.set(1 + sq * 0.25, 1 - sq * 0.3, 1); dbs[i](lt - t0 - 0.25); if (sq > 0) shake = 0.06; });
      const camX = lerp(-12, 12, ease(lt / d)); c.g.position.set(camX - 1, 0, 4.0); c.walk(lt, 0.5);
      look(camX, 1.5, 12, camX, 3.0, -1, shake, lt);
    };
  },
  townHallSign(S) {
    streetBg(S, 19); const g = new THREE.Group();
    const board = labelBox(7, 2.4, 0.3, ['WELCOME TO', 'MAPLE TOWN'], '#2f9e44', '#fff', 80); board.position.y = 3.4; g.add(board);
    [-2.8, 2.8].forEach(x => { const p = box(0.35, 3.0, 0.35, lam('#7c4a1e')); p.position.set(x, 1.5, -0.2); g.add(p); });
    const nb = labelBox(7, 2.4, 0.3, ['WELCOME TO', 'CLUCK TOWN'], '#fab005', '#111', 80); nb.position.set(0, 3.4, 0.3); g.add(nb);
    g.position.set(0, 0, 3); g.rotation.y = 0.2; S.scene.add(g);
    const t = makeChicken({ ...TYC, spk: null }); t.g.position.set(0, 4.6, 3.2); t.g.rotation.y = 0.2; S.scene.add(t.g);
    const db = debris(S, new THREE.Vector3(0, 3.4, 3.6), new THREE.Vector3(0, 0.3, 1), 16, ['#fab005', '#ffffff', '#2f9e44'], 1.4, 0.25);
    return (lt) => {
      const T = 0.55; const k = clamp((lt - T + 0.3) / 0.3); nb.position.y = 3.4 + (1 - easeIn(k)) * 8; db(lt - T);
      t.g.position.y = 4.6 + (lt > T ? Math.max(0, Math.sin((lt - T) * 6) * 0.4 * Math.exp(-(lt - T) * 2)) : 0); t.flap(lt, lt > T ? 1 : 0.2);
      look(2.5, 1.2, 13.5 - lt * 1.0, 0, 4.2, 3, lt > T && lt < T + 0.3 ? 0.1 : 0, lt);
    };
  },
  reporterFollow(S) {
    streetBg(S, 23); const r = reporter(0, 9.5); S.scene.add(r.g);
    const cs = []; for (let i = 0; i < 10; i++) { const c = makeChicken({ scale: 0.5, tie: i % 2 ? '#e03131' : '#1c7ed6' }); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); cs.push({ c, x: -i * 1.6 - (i % 2) * 0.5, z: 6.6 + (i % 2) * 1.2 }); }
    return (lt, d) => {
      const T = 1.25; const rx = lt < T ? -3 + lt * 2.4 : -3 + T * 2.4;
      r.g.position.x = rx; if (lt < T) { r.walk(lt, 0.5); r.armR.rotation.x = -1.3; r.g.rotation.y = Math.PI / 2 - 0.3; } else { r.g.position.y = 0; r.legL.rotation.x = r.legR.rotation.x = 0; r.armL.rotation.x = 0; r.g.rotation.y = lerp(Math.PI / 2 - 0.3, 0, easeOut(clamp((lt - T) / 0.35))); }
      cs.forEach(({ c, x, z }, i) => { c.g.position.set(x + lt * 2.6 + 3, 0, z); c.walk(lt + i * 0.2, 0.5); });
      const zoom = lt < T ? 0 : ease(clamp((lt - T) / (d - T)));
      look(rx + 0.2, 3.2, 9.5 + lerp(8.5, 4.2, zoom), rx, 2.9, 9.5);
    };
  },
  policeConfused(S) {
    streetBg(S, 27); const p = makeChar(COP); p.g.position.set(0, 0, 8.5); p.g.rotation.y = -0.4; S.scene.add(p.g);
    const ped = box(1.0, 1.4, 1.0, lam('#ced4da')); ped.position.set(-1.8, 0.7, 8.5); S.scene.add(ped); const egg = goldEgg(1.0); egg.position.set(-1.8, 1.85, 8.5); S.scene.add(egg);
    const mg = new THREE.Group(); const ring = mesh(new THREE.TorusGeometry(0.35, 0.07, 6, 16), lam('#495057'), 0.02); mg.add(ring); const hd = box(0.12, 0.6, 0.12, lam('#7c4a1e'), false, 0.02); hd.position.y = -0.62; mg.add(hd); mg.position.set(0, -1.5, 0.4); mg.rotation.x = 0; p.armR.add(mg);
    const c = makeChicken({ scale: 0.45, tie: '#e03131' }); c.g.rotation.y = -Math.PI / 2; S.scene.add(c.g);
    post = (lt) => { if (lt > 1.0) bigText('?', 480, 200, '#ffd23f', lt < 1.15 ? back((lt - 1.0) / 0.15) : 1, 0.15); };
    return (lt) => {
      p.armR.rotation.x = -1.3; p.armR.rotation.z = 0.5; p.head.rotation.x = 0.25; p.head.rotation.y = lt < 0.9 ? -0.3 : lerp(-0.3, 0.6, clamp((lt - 0.9) / 0.3));
      if (lt > 1.1) { p.armL.rotation.x = -2.9; p.armL.rotation.z = Math.sin(lt * 18) * 0.15; }
      c.g.position.set(4 - lt * 2.4, 0, 10.0); c.walk(lt, 0.5);
      look(1.0, 3.4, 15.2 - lt * 0.5, -0.5, 2.4, 8.5);
    };
  },
  restaurantReveal(S) {
    streetBg(S, 31);
    const b = makeHouse({ wall: '#fff3bf', roof: '#c92a2a', floors: 2 }); b.g.position.set(0, 0, -3.5); b.g.scale.set(2.2, 1, 1); S.scene.add(b.g);
    const sign = labelBox(7.5, 1.6, 0.3, ['THE GOLDEN NEST'], '#c92a2a', '#fde047', 76); sign.position.set(0, 5.6, -0.7); S.scene.add(sign);
    const sub = labelBox(5, 0.8, 0.2, ['HUMANS WELCOME'], '#fff', '#c92a2a', 60); sub.position.set(0, 4.3, -0.75); S.scene.add(sub);
    const cloth = box(8.2, 3.2, 0.2, lam('#7048e8')); S.scene.add(cloth);
    const t = makeChicken({ ...TYC, spk: null }); t.g.position.set(0, 0, 1.5); S.scene.add(t.g);
    const ws = []; [-3, 3].forEach(x => { const c = makeChicken({ scale: 0.5, bowtie: '#111' }); c.g.position.set(x, 0, 1.2); S.scene.add(c.g); ws.push(c); });
    const conf = debris(S, new THREE.Vector3(0, 6.5, 0), new THREE.Vector3(0, 0.6, 0.5), 30, ['#ffd43b', '#e03131', '#4dabf7', '#69db7c'], 2.2, 0.22);
    post = (lt) => { if (lt > 0.7) sparkleAt([[-3.5, 6.4, -0.4], [3.6, 5.1, -0.4], [0, 6.6, -0.4], [-1.5, 4.6, -0.4]], lt, 1.5); };
    return (lt, d) => {
      const T = 0.6; const k = clamp((lt - T) / 0.35); cloth.position.set(0, 5.0 - easeIn(k) * 6, -0.45); cloth.scale.y = 1 - k * 0.6; cloth.visible = k < 1;
      t.wings[1].rotation.z = lt < T ? 0.3 : lerp(0.3, 2.5, easeOut(clamp((lt - T) / 0.3)));
      ws.forEach((c, i) => c.flap(lt + i, lt > T ? 0.8 : 0)); conf(lt - T);
      const p = ease(lt / d); look(0, lerp(2.0, 3.4, p), lerp(15, 11.5, p), 0, 4.0, 0, lt > T && lt < T + 0.25 ? 0.05 : 0, lt);
    };
  },
  revealClose(S) {
    restaurantIn(S); const t = makeChicken({ ...TYC }); t.g.position.set(0, 0, 0); S.scene.add(t.g);
    [-3.6, 3.6].forEach((x, i) => diner(S, x, -3.5, 0.2 * (i ? -1 : 1), { bow: '#111' }));
    post = (lt) => sparkleAt([[0.35, 1.65 * 1.15, 1.15], [-0.4, 2.3 * 1.15, 0.6]], lt, 1);
    return (lt, d) => { t.head.rotation.x = 0.04; t.wings[0].rotation.z = -0.2; t.wings[1].rotation.z = 0.2 + (lt > 1.0 ? 0.6 : 0); look(0.25, 3.05, 5.8 - lt * 0.3, 0, 2.8, 0); };
  },
  holdReact(S) {
    restaurantIn(S); const r = reporter(-1.0, 1.5, 0.15); r.setExpr('flat'); S.scene.add(r.g); const w = makeChar({ ...WITNESS, expr: 'flat' }); w.g.position.set(1.1, 0, 1.4); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => { if (lt > 0.35) { const [x, y] = proj(1.65, 3.85, 1.9); ctx.save(); ctx.fillStyle = '#74c0fc'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(x, y + (lt - 0.35) * 60, 16, 24, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); } };
    return (lt) => { r.head.rotation.y = lt > 0.7 ? 0.2 : 0; w.head.rotation.y = lt > 0.7 ? -0.2 : 0; look(0, 3.3, 8.2 - lt * 0.15, 0, 2.9, 1.4); };
  },
  menu(S) {
    restaurantIn(S); const c = makeChicken({ scale: 0.5, bowtie: '#111', expr: 'smug' }); c.g.position.set(3.6, 0, -6.6); c.g.rotation.y = -0.4; S.scene.add(c.g);
    post = (lt) => { if (lt > 0.9) { const [x, y] = proj(2.2, 2.6, -7.6); ctx.save(); ctx.strokeStyle = '#e03131'; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(x, y, 170 * clamp((lt - 0.9) / 0.25), 70 * clamp((lt - 0.9) / 0.25), -0.05, 0, 7); ctx.stroke(); ctx.restore(); } };
    return (lt, d) => { c.wings[0].rotation.z = -2.2; c.wings[0].rotation.x = Math.sin(lt * 4) * 0.3; const p = ease(lt / d); look(lerp(-0.5, 0.5, p), lerp(4.4, 3.6, p), lerp(4.6, 3.0, p), lerp(-0.2, 0.6, p), lerp(4.0, 3.3, p), -7.8); };
  },
  farmerTable(S) {
    restaurantIn(S); const f = makeChar(FARMER); seat(f); f.g.position.set(0, -0.15, 0.6); S.scene.add(f.g);
    const tb = box(2.6, 1.4, 1.6, lam('#f8f9fa')); tb.position.set(0, 0.7, -0.5); S.scene.add(tb);
    const bowl = mesh(new THREE.CylinderGeometry(0.45, 0.3, 0.35, 14), lam('#4dabf7'), 0.03); bowl.position.set(0, 1.58, -0.4); S.scene.add(bowl);
    for (let i = 0; i < 8; i++) { const s = box(0.1, 0.1, 0.1, lam('#e8a33d'), false, 0); s.position.set(-0.2 + (i % 4) * 0.13, 1.78, -0.5 + Math.floor(i / 4) * 0.18); S.scene.add(s); }
    const nap = box(0.9, 0.1, 0.5, lam('#e03131'), false, 0.02); nap.position.set(0, 2.3, 0.33); f.g.add(nap);
    [-4, 4].forEach((x, i) => diner(S, x, -2.5, 0.5 * (i ? -1 : 1), { hat: i === 0, bow: '#111' }));
    return (lt) => { f.g.rotation.y = Math.PI; f.armL.rotation.x = lt > 0.9 ? -2.7 : -0.9; f.armL.rotation.z = lt > 0.9 ? Math.sin(lt * 10) * 0.2 : 0; f.armR.rotation.x = -0.9; f.head.rotation.y = lt > 0.9 ? 0.25 : 0; look(0.7, 3.6, -5.0 + lt * 0.3, 0, 2.5, 0.6); };
  },
  chickensTurn(S) {
    restaurantIn(S); const cs = [];
    [[-6, -3.5], [-2, -4.5], [2, -4.5], [6, -3.5], [-4, 0.5], [4, 0.5]].forEach(([x, z], i) => cs.push(diner(S, x, z, Math.PI / 2 * (x < 0 ? 1 : -1), { hat: i === 1, bow: i % 2 ? '#111' : null })));
    const t = makeChicken({ ...TYC, spk: null }); t.g.position.set(0, 0, -6); S.scene.add(t.g);
    const f = makeChar({ ...FARMER, spk: null }); seat(f); f.g.position.set(0, -0.15, 3.0); f.g.rotation.y = Math.PI; S.scene.add(f.g);
    return (lt) => {
      const k = ease(clamp((lt - 0.2) / 0.5));
      cs.forEach((c) => { c.g.userData.b ??= c.g.rotation.y; c.g.rotation.y = lerp(c.g.userData.b, Math.atan2(0 - c.g.position.x, 3.0 - c.g.position.z), k); if (lt > 0.7) c.setExpr('flat'); });
      if (lt > 0.7) t.setExpr('flat'); t.head.rotation.x = lt > 0.7 ? 0.1 : 0;
      look(2.6, 5.4, 7.0 - lt * 0.4, 0, 1.6, -3.0);
    };
  },
  reporterLower(S) {
    restaurantIn(S); const r = reporter(0, 2.5); S.scene.add(r.g);
    [-4, 4].forEach((x, i) => { const c = diner(S, x, -2.5, i ? -0.4 : 0.4, { bow: '#111' }); c.setExpr('flat'); });
    return (lt, d) => {
      const T = 0.7; const k = easeOut(clamp((lt - T) / 1.0)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 1.8 ? 0.06 : 0;
      look(0.15, 3.1, 2.5 + lerp(6.2, 5.0, ease(lt / d)), 0, lerp(2.9, 2.75, k), 2.5);
    };
  },
  endCardShot,
};

const PLAN = [
  ['townWide', 0], ['eggPop', 2.0], ['eggPile', 3.7], ['witnessShout', 5.6], ['farmerEgg', 7.4], ['trade', 9.0], ['carDrive', 10.8], ['reporterNormal', 12.6], ['witnessReact', 15.3], ['carHold', 16.8],
  ['office', 19.6], ['chickenCount', 22.2], ['accountantSweat', 24.0], ['witnessWindow', 25.9], ['officeWide', 28.2],
  ['flockMarch', 30.0], ['soldSigns', 32.4], ['townHallSign', 34.4], ['reporterFollow', 36.4], ['policeConfused', 41.2],
  ['restaurantReveal', 43.0], ['revealClose', 45.2], ['holdReact', 48.3], ['menu', 49.4], ['farmerTable', 51.6], ['chickensTurn', 54.0], ['reporterLower', 55.6],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['GOLD', 'EGGS', 'NOBODY', 'WHY', 'SKIBIDI', 'PAPERWORK', 'SPORTS', 'CAR', 'NORMAL', 'ACCOUNTANTS', 'AGAIN', 'HAND', 'ENTIRE', 'TOWN', 'EXPLANATION', 'RESTAURANT', 'CHICKEN', 'KETCHUP']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], c: ['CHICKEN TYCOON', '#ffd43b'], f: ['FARMER DALE', '#fca5a5'] };
