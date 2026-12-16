// ---------- helpers ----------
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function proj(x, y, z) { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }
function star(x, y, s, a = 1, col = '#fff7c2') {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.fillStyle = col; ctx.shadowColor = '#fde047'; ctx.shadowBlur = 18;
  ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * 0.22 : s; const an = i * Math.PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.restore();
}
function sparkleAt(pts, lt, k = 1) { pts.forEach(([x, y, z], i) => { const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; const tw = Math.max(0, Math.sin(lt * 7 + i * 2.1)); if (tw > 0.05) star(sx, sy, 34 * tw * k, Math.min(1, tw * 1.4)); }); }
function sweat(lt, x, y, z, t0 = 0.3) { if (lt < t0) return; const [sx, sy] = proj(x, y, z); ctx.save(); ctx.fillStyle = '#74c0fc'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(sx, sy + ((lt - t0) * 90) % 160, 16, 24, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
function shockLines(x, y, lt, col = '#ffffff') { ctx.save(); ctx.strokeStyle = '#111'; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.3; const r0 = 120 + (lt * 200 % 40), r1 = r0 + 60; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke(); ctx.strokeStyle = '#111'; } ctx.restore(); }
function vignette(a = 0.45) { const g = ctx.createRadialGradient(W / 2, H * 0.45, W * 0.3, W / 2, H * 0.45, H * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(10,5,30,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function tree(S, x, z, s = 1) {
  const g = new THREE.Group(); const tr = box(0.6, 2.4, 0.6, lam('#7c4a1e')); tr.position.y = 1.2; g.add(tr);
  const l1 = box(2.8, 2.0, 2.8, lam('#2f9e44')); l1.position.y = 3.2; g.add(l1); const l2 = box(1.8, 1.3, 1.8, lam('#40c057')); l2.position.y = 4.6; g.add(l2);
  g.position.set(x, 0, z); g.scale.setScalar(s); S.scene.add(g); return g;
}
function lamp(S, x, z) { const p = box(0.18, 4.4, 0.18, lam('#374151'), true, 0.03); p.position.set(x, 2.2, z); S.scene.add(p); const h = box(0.9, 0.3, 0.5, lam('#374151'), false, 0.03); h.position.set(x + 0.3, 4.4, z); S.scene.add(h); }
function flowers(S, x, z, n = 5, seed = 2) { const r = rng(seed); for (let i = 0; i < n; i++) { const st = box(0.06, 0.4, 0.06, lam('#15803d'), false, 0); st.position.set(x + (r() - .5) * 1.4, 0.2, z + (r() - .5) * 0.6); S.scene.add(st); const f = box(0.22, 0.22, 0.22, lam(['#f472b6', '#facc15', '#f87171', '#c084fc'][i % 4]), false, 0.02); f.position.set(st.position.x, 0.45, st.position.z); S.scene.add(f); } }
function sidewalk(S) { const s = new THREE.Mesh(new THREE.PlaneGeometry(600, 2.8), lam('#cbd5e1')); s.rotation.x = -Math.PI / 2; s.position.set(0, 0.025, 1.6); s.receiveShadow = true; S.scene.add(s); for (let x = -120; x < 120; x += 2.5) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 2.8), lam('#94a3b8')); l.rotation.x = -Math.PI / 2; l.position.set(x, 0.03, 1.6); S.scene.add(l); } }
function reporter(x, z, ry = 0) { const r = makeChar(REPORTER); micProp(r.armR); r.armR.rotation.x = -1.3; r.g.position.set(x, 0, z); r.g.rotation.y = ry; return r; }
function steam(pts, lt, k = 1) { ctx.save(); pts.forEach(([x, y, z], i) => { for (let j = 0; j < 3; j++) { const ph = (lt * 0.7 + j / 3 + i * 0.37) % 1; const [sx, sy, sz] = proj(x, y + ph * 1.4 * k, z); if (sz > 1) return; ctx.globalAlpha = 0.55 * Math.sin(ph * Math.PI); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(sx + Math.sin(lt * 3 + j + i) * 14 * k, sy, (18 + ph * 34) * k, 0, 7); ctx.fill(); } }); ctx.restore(); }
function glowRays(x, y, a = 0.5) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; const g = ctx.createRadialGradient(x, y, 30, x, y, 520); g.addColorStop(0, 'rgba(255,214,120,0.8)'); g.addColorStop(1, 'rgba(255,190,80,0)'); ctx.fillStyle = g; ctx.fillRect(x - 520, y - 520, 1040, 1040); ctx.restore(); }
function crumbs(x, y, lt, t0) { if (lt < t0 || lt > t0 + 0.8) return; const k = (lt - t0) / 0.8; ctx.save(); ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#111'; ctx.lineWidth = 4; for (let i = 0; i < 12; i++) { const a = i * 0.52 + 0.2; const r = 60 + k * 320; ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.rect(x + Math.cos(a) * r, y - Math.abs(Math.sin(a)) * r * 0.8 + k * k * 300, 22, 16); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function speedLines(lt, a = 0.5) { ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = 6; for (let i = 0; i < 14; i++) { const y = 300 + ((i * 137) % 1100); const x = ((lt * 2600 + i * 400) % (W + 600)) - 300; ctx.beginPath(); ctx.moveTo(W - x, y); ctx.lineTo(W - x + 220, y); ctx.stroke(); } ctx.restore(); }
function heartsAt(x, y, lt) { ctx.save(); for (let i = 0; i < 3; i++) { const ph = (lt * 0.8 + i / 3) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.font = '900 70px Cap'; ctx.fillStyle = '#f472b6'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.textAlign = 'center'; const xx = x + (i - 1) * 90, yy = y - ph * 160; ctx.strokeText('♥', xx, yy); ctx.fillText('♥', xx, yy); } ctx.restore(); }

const WIT = (o = {}) => makeChar({ ...WITNESS, ...o });
function seat(c, y = -0.2) { c.legL.rotation.x = c.legR.rotation.x = -1.4; c.g.position.y = y; }
function street(S, seed = 4, o = {}) { sidewalk(S); const hs = town(S, { rows: [[-4, 7], [-16, 7]], minF: 1, maxF: 2, seed, spacing: 9 }); [-13.5, 4.5, 13.5].forEach((x, i) => tree(S, x, -0.8, 0.7)); lamp(S, -9, 3.1); lamp(S, 9, 3.1); [[-14, -10, 1.6], [12, -14, 1.8], [0, -22, 1.5]].forEach(([cx, cz, s]) => cloud(S, cx, 20, cz, s)); return hs; }

// ---------- episode helpers ----------
const bob = (lt, i = 0, a = 0.15) => Math.sin(lt * 1.6 + i * 1.3) * a;
function dust(pts, lt, t0, dur = 1.0) { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = '#111';
  pts.forEach(([x, y, z], i) => { const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; for (let j = 0; j < 7; j++) { const u = (j - 3) / 3; ctx.globalAlpha = 0.85 * (1 - k); ctx.fillStyle = '#e7e5e4'; ctx.beginPath(); ctx.arc(sx + u * (50 + k * 280), sy - Math.abs(Math.sin(j * 1.7)) * k * 90, 26 + k * 46, 0, 7); ctx.fill(); ctx.stroke(); } }); ctx.restore(); }
function impactFlash(lt, t0) { if (lt < t0 || lt > t0 + 0.15) return; ctx.save(); ctx.globalAlpha = 0.5 * (1 - (lt - t0) / 0.15); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function floaty(c, lt, i, base = 1, k = 1) { c.g.position.y = base + bob(lt, i, 0.25) * k; c.g.rotation.z = Math.sin(lt * 0.9 + i) * 0.25 * k; c.legL.rotation.x = Math.sin(lt * 4 + i) * 0.5 * k; c.legR.rotation.x = -Math.sin(lt * 4 + i) * 0.5 * k; c.armL.rotation.z = -1.2 - Math.sin(lt * 6 + i) * 0.4 * k; c.armR.rotation.z = 1.2 + Math.sin(lt * 6 + i + 1) * 0.4 * k; }
const FOLK = ['#f97316', '#22c55e', '#a855f7', '#ef4444', '#14b8a6', '#eab308'];
function folk(i, o = {}) { return makeChar({ shirt: FOLK[i % 6], pants: ['#334155', '#1f2937', '#3f3f46'][i % 3], hair: ['#111', '#d97706', '#78350f', '#fde68a'][i % 4], skin: ['#f1c27d', '#8d5a3b', '#e0ac69', '#c68642', '#f2c9a0', '#6b4226'][i % 6], long: i % 3 === 1, lashes: i % 3 === 1, expr: 'neutral', spk: null, ...o }); }
function customer(o = {}) { return makeChar({ shirt: '#ec4899', pants: '#1e3a8a', hair: '#3b2414', long: true, lashes: true, skin: '#c68642', expr: 'smile', spk: 'c', ...o }); }
function driver(o = {}) { return makeChar({ shirt: '#0ea5e9', pants: '#1e3a8a', cap: '#1e3a8a', skin: '#f1c27d', expr: 'smile', spk: 'd', collar: '#e0f2fe', ...o }); }
function kid(i, o = {}) { return folk(i + 2, { scale: 0.68, expr: 'smile', ...o }); }
function S_upd(c) { c.g.updateMatrixWorld(true); }
function peds(S, n, seed = 1, x0 = -9) { return Array.from({ length: n }, (_, i) => { const c = folk(i + seed); const dir = i % 2 ? -1 : 1; c.g.position.set(x0 + i * 6, 0, 0.9 + (i % 2) * 1.1); c.g.rotation.y = dir * Math.PI / 2; S.scene.add(c.g); return { c, dir, x: x0 + i * 6, i }; }); }
function walkPeds(ps, lt, sp = 1.4) { ps.forEach(({ c, dir, x, i }) => { c.g.position.x = x + dir * lt * sp; c.walk(lt + i * 0.3, 0.45); }); }
function popS(lt, t0) { return lt < t0 ? 0 : back(clamp((lt - t0) / 0.28)); }
function sparks(x, y, lt, t0, dur = 0.6) { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.3; const r = 40 + k * 260; star(x + Math.cos(a) * r, y - Math.abs(Math.sin(a)) * r + k * k * 200, 30 * (1 - k) + 6, 1 - k, '#fde047'); } }

// ================= Episode 15: The moon is cheese =================
const INK_NF = new THREE.MeshBasicMaterial({ color: 0x15151c, side: THREE.BackSide, fog: false });
const CHEESE = '#fcd34d', CHEESE_D = '#c98a0e', CHEESE_IN = '#e8930c';
// ---------- voxel cheese moon ----------
function makeMoon(o = {}) {
  const R = o.R || 7, r = rng(o.seed || 11);
  const vec = (a) => new THREE.Vector3(a[0], a[1], a[2]).normalize();
  const holes = Array.from({ length: o.holes ?? 16 }, () => ({ c: new THREE.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize().multiplyScalar(R), s: 0.9 + r() * 1.0 }));
  const bites = (o.bites || []).map(([x, y, z, s]) => ({ c: vec([x, y, z]).multiplyScalar(R * 1.02), s }));
  const chomps = (o.chomps || []).map(([x, y, z, s]) => ({ c: vec([x, y, z]).multiplyScalar(R * 1.02), s }));
  const cells = [];
  for (let x = -R; x <= R; x++) for (let y = -R; y <= R; y++) for (let z = -R; z <= R; z++) {
    const p = new THREE.Vector3(x, y, z); const L = p.length(); if (L > R + 0.35) continue;
    if (holes.some(h => p.distanceTo(h.c) < h.s)) continue;
    if (bites.some(b => p.distanceTo(b.c) < b.s)) continue;
    const ch = chomps.findIndex(b => p.distanceTo(b.c) < b.s);
    const dark = holes.some(h => p.distanceTo(h.c) < h.s + 0.9);
    const bitten = bites.some(b => p.distanceTo(b.c) < b.s + 1.0) || chomps.some(b => p.distanceTo(b.c) < b.s + 1.0);
    cells.push({ p, ch, col: dark ? CHEESE_D : bitten ? CHEESE_IN : (r() < 0.12 ? '#fde68a' : CHEESE) });
  }
  const geo = new THREE.BoxGeometry(1, 1, 1); const nrm = geo.attributes.normal, cols = [];
  const Ld = new THREE.Vector3(0.45, 0.8, 0.55).normalize();
  for (let i = 0; i < nrm.count; i++) { const sh = 0.62 + 0.38 * Math.max(0, nrm.getX(i) * Ld.x + nrm.getY(i) * Ld.y + nrm.getZ(i) * Ld.z); cols.push(sh, sh, sh); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  const im = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: '#ffffff', vertexColors: true, fog: false }), cells.length);
  const om = new THREE.InstancedMesh(geo, INK_NF, cells.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color();
  const setM = (i, s) => { const p = cells[i].p; m4.compose(p, q, new THREE.Vector3(s, s, s)); im.setMatrixAt(i, m4); m4.compose(p, q, new THREE.Vector3(s * 1.13, s * 1.13, s * 1.13)); om.setMatrixAt(i, m4); };
  cells.forEach((cl, i) => { setM(i, 1); im.setColorAt(i, c.set(cl.col)); });
  im.castShadow = false; im.receiveShadow = true;
  const g = new THREE.Group(); g.add(om, im);
  let lastK = -1;
  const api = {
    g, R, chompPos: chomps.map(b => b.c.clone()),
    chomp(k) { // k = number of chomps eaten (0..n)
      const kk = Math.floor(k); if (kk === lastK) return; lastK = kk;
      cells.forEach((cl, i) => { if (cl.ch >= 0) setM(i, cl.ch < kk ? 0 : 1); });
      im.instanceMatrix.needsUpdate = true; om.instanceMatrix.needsUpdate = true;
    },
  };
  return api;
}
function starfield(S, n = 500, seed = 4) {
  const r = rng(seed); const pos = [];
  for (let i = 0; i < n; i++) { const v = new THREE.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize().multiplyScalar(900); pos.push(v.x, v.y, v.z); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const p = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#ffffff', size: 3, sizeAttenuation: false, fog: false })); S.scene.add(p); return p;
}
function earth(S, x, y, z, s = 14) {
  const g = new THREE.Group(); const b = mesh(new THREE.IcosahedronGeometry(1, 1), lam('#3b82f6', { flatShading: true, fog: false }), 0.04); g.add(b);
  const r = rng(9); for (let i = 0; i < 9; i++) { const v = new THREE.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize().multiplyScalar(0.93); const l = box(0.45, 0.45, 0.45, lam('#22c55e', { fog: false }), false, 0); l.position.copy(v); l.lookAt(0, 0, 0); g.add(l); }
  g.position.set(x, y, z); g.scale.setScalar(s); S.scene.add(g); return g;
}
// ---------- cheese props ----------
function makeChunk(seed = 1, n = 9, s = 1) {
  const g = new THREE.Group(); const r = rng(seed); const cube = (x, y, z, col) => { const b = box(1, 1, 1, lam(col)); b.position.set(x, y, z); g.add(b); };
  cube(0, 0, 0, CHEESE);
  for (let i = 1; i < n; i++) cube(Math.round((r() - 0.5) * 2.4), Math.round((r() - 0.5) * 1.6), Math.round((r() - 0.5) * 2.4), r() < 0.25 ? CHEESE_D : CHEESE);
  g.scale.setScalar(s); return g;
}
function wheel(s = 1) {
  const g = new THREE.Group(); const w = mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.42, 10), lam(CHEESE), 0.04); g.add(w);
  const rind = mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.1, 10), lam('#f59e0b'), 0); rind.position.y = 0.17; g.add(rind);
  [[0.2, 0.1], [-0.25, -0.2], [0.05, -0.3]].forEach(([x, z]) => { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.02, 8), lam(CHEESE_D)); h.position.set(x, 0.22, z); g.add(h); });
  g.scale.setScalar(s); return g;
}
function cracker(s = 1) {
  const g = new THREE.Group(); const b = box(0.9, 0.12, 0.9, lam('#e9b86a'), true, 0.03); g.add(b);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const d = box(0.07, 0.02, 0.07, lam('#a16207'), false, 0); d.position.set(-0.27 + i * 0.27, 0.07, -0.27 + j * 0.27); g.add(d); }
  g.scale.setScalar(s); return g;
}
function makePot(o = {}) {
  const g = new THREE.Group(); const red = lam('#b91c1c'), dk = lam('#7f1d1d');
  [0, 1, 2].forEach(i => { const a = i * 2.09; const l = box(0.12, 0.6, 0.12, lam('#374151'), true, 0.03); l.position.set(Math.cos(a) * 0.75, 0.3, Math.sin(a) * 0.75); g.add(l); });
  const burner = mesh(new THREE.CylinderGeometry(0.35, 0.4, 0.2, 10), lam('#1f2937'), 0.03); burner.position.y = 0.12; g.add(burner);
  const flame = new THREE.Group(); flame.position.y = 0.25; g.add(flame);
  const f1 = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.5, 8), new THREE.MeshBasicMaterial({ color: '#f97316' })); f1.position.y = 0.2; flame.add(f1);
  const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.32, 8), new THREE.MeshBasicMaterial({ color: '#fde047' })); f2.position.y = 0.14; flame.add(f2);
  const body = mesh(new THREE.CylinderGeometry(1.1, 0.85, 1.1, 10), red, 0.05); body.position.y = 1.15; g.add(body);
  const rim = mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.16, 10), dk, 0.04); rim.position.y = 1.72; g.add(rim);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.05, 10), lam('#fde047', { emissive: '#5a4300' })); top.position.y = 1.74; g.add(top);
  [-1, 1].forEach(s => { const h = box(0.18, 0.18, 0.5, dk, true, 0.03); h.position.set(1.25 * s, 1.45, 0); h.rotation.y = Math.PI / 2; g.add(h); });
  const band = mesh(new THREE.CylinderGeometry(1.03, 1.0, 0.14, 10), lam('#fbbf24'), 0.02); band.position.y = 1.15; g.add(band);
  const bubbles = Array.from({ length: 5 }, (_, i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), lam('#fde047', { emissive: '#5a4300' })); b.position.set(Math.cos(i * 1.3) * 0.6, 1.76, Math.sin(i * 1.3) * 0.6); g.add(b); return b; });
  g.scale.setScalar(o.s || 1);
  return { g, top, tick(lt) { flame.scale.set(1 + Math.sin(lt * 23) * 0.12, 1 + Math.sin(lt * 31) * 0.25, 1 + Math.sin(lt * 19) * 0.12); bubbles.forEach((b, i) => { const ph = (lt * 0.9 + i * 0.37) % 1; b.scale.setScalar(Math.max(0.01, Math.sin(ph * Math.PI))); }); } };
}
function fork(len = 4) {
  const g = new THREE.Group(); const m = lam('#d1d5db');
  const h = box(0.1, 0.1, len, m, true, 0.025); h.position.z = len / 2; g.add(h);
  const grip = box(0.18, 0.18, 0.9, lam('#7c2d12'), true, 0.03); grip.position.z = 0.45; g.add(grip);
  const cb = box(0.5, 0.08, 0.1, m, false, 0.02); cb.position.z = len; g.add(cb);
  [-1, 0, 1].forEach(k => { const p = box(0.06, 0.06, 0.55, m, false, 0.015); p.position.set(k * 0.2, 0, len + 0.3); g.add(p); });
  const ch = makeChunk(5, 6, 0.32); ch.position.z = len + 0.55; g.add(ch); g.chunk = ch; return g;
}
// ---------- cast ----------
function helmetFrame(head, col = '#f8fafc') {
  const m = lam(col);
  const t = box(1.42, 0.26, 1.42, m); t.position.y = 1.22; head.add(t);
  const b = box(1.42, 1.3, 0.2, m); b.position.set(0, 0.6, -0.66); head.add(b);
  [-1, 1].forEach(s => { const sd = box(0.2, 1.3, 1.42, m); sd.position.set(0.68 * s, 0.6, 0); head.add(sd); });
  const v = box(1.2, 0.22, 0.12, lam('#fbbf24'), false, 0.03); v.position.set(0, 1.12, 0.68); head.add(v);
  const ant = box(0.06, 0.5, 0.06, lam('#9ca3af'), false, 0.02); ant.position.set(0.5, 1.6, -0.3); head.add(ant);
  const tip = box(0.14, 0.14, 0.14, lam('#ef4444'), false, 0.02); tip.position.set(0.5, 1.88, -0.3); head.add(tip);
}
function astronaut(o = {}) {
  const c = makeChar({ shirt: '#f8fafc', pants: '#e2e8f0', bald: true, skin: '#e0ac69', spk: null, collar: '#cbd5e1', belt: '#64748b', shoes: '#94a3b8', expr: 'neutral', ...o });
  helmetFrame(c.head); const bp = box(1.0, 1.2, 0.5, lam('#cbd5e1')); bp.position.set(0, 1.85, -0.58); c.g.add(bp);
  const pt = box(0.36, 0.26, 0.05, lam('#2563eb'), false, 0.02); pt.position.set(-0.28, 2.05, 0.35); c.g.add(pt);
  const pn = box(0.5, 0.36, 0.05, lam('#94a3b8'), false, 0.02); pn.position.set(0.2, 1.65, 0.35); c.g.add(pn);
  return c;
}
function spaceMouse(o = {}) {
  const fur = '#a1a1aa';
  const c = makeChar({ skin: fur, shirt: '#f8fafc', pants: '#e5e7eb', bald: true, spk: 'x', expr: 'flat', collar: '#ef4444', belt: '#64748b', shoes: '#71717a', ...o });
  helmetFrame(c.head);
  c.ears = [-1, 1].map(s => { const e = new THREE.Group(); e.position.set(0.62 * s, 1.5, -0.15); const ou = box(0.9, 0.9, 0.16, lam(fur)); e.add(ou); const inn = box(0.56, 0.56, 0.05, lam('#f9a8d4'), false, 0.02); inn.position.z = 0.1; e.add(inn); e.rotation.z = -0.25 * s; c.head.add(e); return e; });
  c.whisk = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(0.3 * s, 0.4, 0.56); for (let i = 0; i < 3; i++) { const w = box(0.55, 0.035, 0.035, lam('#27272a'), false, 0); w.position.set(0.27 * s, 0, 0); w.rotation.z = (i - 1) * 0.22 * s; const wg = new THREE.Group(); wg.add(w); wg.position.y = (i - 1) * 0.06; g.add(wg); } c.head.add(g); return g; });
  c.nose.children[0].material = lam('#f472b6'); c.nose.children[2].material = lam('#ec4899');
  [-1, 1].forEach(s => { const t = box(0.13, 0.16, 0.05, lam('#ffffff'), false, 0.015); t.position.set(0.075 * s, 0.13, 0.54); c.head.add(t); });
  const sc = box(1.3, 0.3, 0.86, lam('#ef4444')); sc.position.y = 2.42; c.g.add(sc);
  const st = box(0.3, 0.8, 0.08, lam('#dc2626'), false, 0.03); st.position.set(0.35, 1.98, 0.44); st.rotation.z = 0.15; c.g.add(st); c.scarf = st;
  const tail = new THREE.Group(); tail.position.set(0, 1.25, -0.35); c.g.add(tail); let par = tail; c.tail = [];
  for (let i = 0; i < 6; i++) { const seg = new THREE.Group(); seg.position.z = i ? -0.32 : 0; const b = box(0.12, 0.12, 0.34, lam('#f9a8d4'), false, 0.02); b.position.z = -0.17; seg.add(b); par.add(seg); par = seg; c.tail.push(seg); }
  const bp = box(1.0, 1.2, 0.5, lam('#cbd5e1')); bp.position.set(0, 1.85, -0.58); c.g.add(bp);
  c.twitch = (lt) => { c.ears.forEach((e, i) => e.rotation.z = (i ? 0.25 : -0.25) + Math.max(0, Math.sin(lt * 5 + i)) * 0.15 * (i ? 1 : -1)); c.whisk.forEach((w, i) => w.rotation.z = Math.sin(lt * 14 + i) * 0.06); c.tail.forEach((s, i) => { s.rotation.x = 0.25 + Math.sin(lt * 2 + i * 0.7) * 0.12; s.rotation.y = Math.sin(lt * 1.6 + i) * 0.2; }); c.scarf.rotation.z = 0.15 + Math.sin(lt * 3) * 0.08; };
  c.twitch(0); return c;
}
function seller(o = {}) {
  const c = makeChar({ shirt: '#f59e0b', pants: '#78350f', hair: '#111', skin: '#c68642', spk: 'c', expr: 'worried', cap: '#facc15', collar: '#fde68a', ...o });
  const ap = box(1.24, 1.5, 0.06, lam('#ffffff'), false, 0.03); ap.position.set(0, 1.45, 0.36); c.g.add(ap);
  const pk = wheel(0.35); pk.rotation.x = Math.PI / 2; pk.position.set(0, 1.5, 0.42); c.g.add(pk); return c;
}
function astronomer(o = {}) {
  return makeChar({ shirt: '#e0e7ff', jacket: '#f8fafc', pants: '#334155', hair: '#7c2d12', long: true, lashes: true, skin: '#f1c27d', acc: 'glasses', spk: 'e', expr: 'neutral', bun: true, collar: '#c7d2fe', ...o });
}
// ---------- sets ----------
function nightStreet(S, seed = 4) { sidewalk(S); town(S, { rows: [[-4, 7], [-16, 7]], minF: 1, maxF: 3, seed, spacing: 9 }); [-13.5, 4.5, 13.5].forEach(x => tree(S, x, -0.8, 0.7)); lamp(S, -9, 3.1); lamp(S, 9, 3.1); }
function stall(S, x, z, col, o = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = o.ry || 0;
  const t = box(3.6, 1.1, 1.5, lam('#a16207')); t.position.y = 0.55; g.add(t);
  const cl = box(3.62, 0.7, 0.06, lam(col), false, 0.02); cl.position.set(0, 0.6, 0.78); g.add(cl);
  [[-1.7, 0.65], [1.7, 0.65], [-1.7, -0.65], [1.7, -0.65]].forEach(([a, b]) => { const p = box(0.14, 3.2, 0.14, lam('#78350f'), true, 0.03); p.position.set(a, 1.6, b); g.add(p); });
  for (let i = 0; i < 6; i++) { const a = box(0.62, 0.12, 2.0, lam(i % 2 ? '#ffffff' : col), false, 0.02); a.position.set(-1.55 + i * 0.62, 3.25, 0.2); a.rotation.x = 0.25; g.add(a); }
  const ws = [-1.1, 0, 1.1].map((xx, i) => { const w = wheel(0.9); w.position.set(xx, 1.32, 0.1); g.add(w); return w; });
  const w2 = wheel(0.7); w2.position.set(-0.5, 1.72, 0); g.add(w2);
  let sign = null, sign2 = null;
  if (o.sign) { sign = labelBox(1.8, 0.9, 0.06, o.sign, '#fef9c3', '#b91c1c', 74); sign.position.set(0, 2.6, 0.75); g.add(sign); }
  if (o.sign2) { sign2 = labelBox(1.8, 0.9, 0.06, o.sign2, '#fef9c3', '#15803d', 74); sign2.position.set(0, 2.6, 0.75); sign2.visible = false; g.add(sign2); }
  S.scene.add(g); return { g, ws, sign, sign2 };
}
function market(S, o = {}) {
  sidewalk(S); town(S, { rows: [[-16, 7]], minF: 1, maxF: 3, seed: 7, spacing: 9 });
  const st = [[-9, '#ef4444'], [-4.5, '#2563eb'], [0, '#16a34a'], [4.5, '#f97316'], [9, '#7c3aed']].map(([x, c], i) => stall(S, x, -3.2, c, { sign: ['CHEESE', '$10'], sign2: ['CHEESE', '1 PENNY'] }));
  [-13.5, 13.5].forEach(x => tree(S, x, -1, 0.7)); lamp(S, -6.8, 3.1); lamp(S, 6.8, 3.1);
  const ban = labelBox(8, 1.3, 0.15, ['CHEESE MARKET'], '#fde047', '#7c2d12', 120); ban.position.set(0, 6.4, -5.2); S.scene.add(ban);
  [-4.2, 4.2].forEach(x => { const p = box(0.2, 6.6, 0.2, lam('#78350f')); p.position.set(x, 3.3, -5.2); S.scene.add(p); });
  [[-14, -10, 1.6], [12, -14, 1.8], [0, -22, 1.5]].forEach(([cx, cz, s]) => cloud(S, cx, 20, cz, s));
  return st;
}
function observatory(S, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const hill = box(26, 2, 22, lam('#2d5a3a'), false, 0); hill.position.y = -0.9; g.add(hill);
  const b = mesh(new THREE.CylinderGeometry(3.2, 3.2, 4.2, 12), lam('#e5e7eb'), 0.07); b.position.y = 2.1; g.add(b);
  const dr = box(1.2, 2.0, 0.2, lam('#475569'), false, 0.04); dr.position.set(0, 1.0, 3.2); g.add(dr);
  const win = box(0.8, 0.8, 0.1, lam('#fde68a', { emissive: '#8a6a10' }), false, 0.04); win.position.set(-1.8, 2.6, 2.65); win.rotation.y = -0.6; g.add(win);
  const dome = new THREE.Group(); dome.position.y = 4.2; g.add(dome);
  const dm = mesh(new THREE.SphereGeometry(3.3, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), lam('#cbd5e1'), 0.07); dome.add(dm);
  const sl = box(1.0, 0.2, 3.4, lam('#0f172a'), false, 0); sl.position.set(0, 2.6, 1.3); sl.rotation.x = -0.65; dome.add(sl);
  const tube = new THREE.Group(); tube.position.set(0, 1.4, 0.6); dome.add(tube);
  const tb = box(0.9, 0.9, 4.2, lam('#475569'), true, 0.05); tb.position.z = 1.8; tube.add(tb); tube.rotation.x = -0.75;
  const lens = box(1.0, 1.0, 0.15, lam('#93c5fd', { emissive: '#1e3a8a' }), false, 0.04); lens.position.z = 3.95; tube.add(lens);
  S.scene.add(g); return { g, dome, tube };
}
function skyMoon(S, o = {}) { // sky group: moon (+ optional pot and mouse)
  const g = new THREE.Group(); const moon = makeMoon({ bites: o.bites || [[0.7, 0.6, 0.35, 3.4], [-0.85, 0.3, 0.4, 3.0], [0.2, 0.95, 0.3, 2.8]], chomps: o.chomps || [], glow: '#8a6800', seed: 11 }); g.add(moon.g);
  let pot = null, mouse = null;
  if (o.pot) { pot = makePot(); pot.g.scale.setScalar(5.5); pot.g.position.set(15, -7, 0); g.add(pot.g); }
  if (o.mouse) { mouse = spaceMouse({ spk: o.mspk ?? null }); mouse.g.scale.setScalar(2.2); mouse.g.position.set(1.2, 5.6, 1.2); mouse.g.rotation.y = 0.5; g.add(mouse.g); }
  g.position.set(...(o.pos || [8, 46, -110])); g.scale.setScalar(o.s || 3.2); S.scene.add(g); return { g, moon, pot, mouse };
}
function lunar(S) {
  S.scene.background.set('#06041a'); S.scene.fog.near = 200; S.scene.fog.far = 900; S.scene.fog.color.set('#06041a'); starfield(S, 600, 3); earth(S, -60, 70, -260, 22);
  const P = 7, cm = lam(CHEESE);
  [[0, -2, -P - 75, 300, 4, 150], [0, -2, P + 75, 300, 4, 150], [-P - 75, -2, 0, 150, 4, 2 * P], [P + 75, -2, 0, 150, 4, 2 * P]].forEach(([x, y, z, w, h, d]) => { const b = box(w, h, d, cm, false, 0); b.position.set(x, y, z); S.scene.add(b); });
  const pm = lam('#a16207'); [[0, -P, 2 * P, 0.2], [0, P, 2 * P, 0.2], [-P, 0, 0.2, 2 * P], [P, 0, 0.2, 2 * P]].forEach(([x, z, w, d]) => { const b = box(w, 24, d, pm, false, 0); b.position.set(x, -12.1, z); S.scene.add(b); });
  const fl = box(2 * P, 0.2, 2 * P, lam('#78350f'), false, 0); fl.position.y = -24; S.scene.add(fl);
  const r = rng(6); for (let i = 0; i < 26; i++) { const x = (r() - 0.5) * 70, z = -r() * 60 + 20; if (Math.abs(x) < P + 2 && Math.abs(z) < P + 2) continue; const h = new THREE.Mesh(new THREE.CylinderGeometry(0.6 + r() * 1.6, 0.6 + r() * 1.6, 0.06, 10), lam(CHEESE_D)); h.position.set(x, 0.03, z); S.scene.add(h); }
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const c = makeChunk(i + 3, 5, 0.6); c.position.set(Math.cos(a) * (P + 1.8), 0.3, Math.sin(a) * (P + 1.8)); S.scene.add(c); }
}
function rocket() {
  const g = new THREE.Group(); const body = mesh(new THREE.CylinderGeometry(0.9, 0.9, 4.6, 10), lam('#f8fafc'), 0.06); body.position.y = 3.0; g.add(body);
  const stp = mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.4, 10), lam('#dc2626'), 0.02); stp.position.y = 2.0; g.add(stp);
  const nose = mesh(new THREE.ConeGeometry(0.9, 1.7, 10), lam('#dc2626'), 0.06); nose.position.y = 6.15; g.add(nose);
  const win = mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.14, 12), lam('#7dd3fc', { emissive: '#0c4a6e' }), 0.04); win.rotation.x = Math.PI / 2; win.position.set(0, 4.1, 0.88); g.add(win);
  [0, 1, 2].forEach(i => { const a = i * 2.09 + 0.5; const f = box(0.14, 1.4, 1.0, lam('#dc2626'), true, 0.04); f.position.set(Math.sin(a) * 1.05, 1.1, Math.cos(a) * 1.05); f.rotation.y = a; g.add(f); });
  const nz = mesh(new THREE.CylinderGeometry(0.55, 0.75, 0.5, 10), lam('#374151'), 0.04); nz.position.y = 0.5; g.add(nz);
  const fl = new THREE.Group(); fl.position.y = 0.2; g.add(fl);
  const f1 = new THREE.Mesh(new THREE.ConeGeometry(0.65, 2.4, 10), new THREE.MeshBasicMaterial({ color: '#f97316' })); f1.rotation.x = Math.PI; f1.position.y = -1.2; fl.add(f1);
  const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.38, 1.4, 10), new THREE.MeshBasicMaterial({ color: '#fde047' })); f2.rotation.x = Math.PI; f2.position.y = -0.7; fl.add(f2);
  return { g, fl, tick(lt, on = 1) { fl.visible = on > 0.01; fl.scale.set(on * (1 + Math.sin(lt * 37) * 0.1), on * (1 + Math.sin(lt * 29) * 0.3), on * (1 + Math.sin(lt * 41) * 0.1)); } };
}
function screenTex(live) {
  return canvasTex(512, 288, (g) => {
    g.fillStyle = '#020617'; g.fillRect(0, 0, 512, 288); g.fillStyle = '#fff'; for (let i = 0; i < 40; i++) g.fillRect((i * 97) % 512, (i * 53) % 288, 3, 3);
    g.fillStyle = CHEESE; g.beginPath(); g.arc(256, 170, 110, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#111'; g.stroke();
    g.fillStyle = '#020617'; [[330, 80, 50], [370, 120, 40], [290, 66, 36]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
    g.fillStyle = CHEESE_D; [[200, 160, 18], [240, 230, 14], [180, 220, 10], [290, 200, 16]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
    g.fillStyle = '#ef4444'; g.beginPath(); g.arc(30, 30, 10, 0, 7); g.fill(); g.font = '900 30px Cap'; g.fillStyle = '#fff'; g.fillText(live ? 'LIVE  CRATER CAM' : 'CRATER CAM', 48, 42);
  });
}
function missionControl(S) {
  room(S, 18, 14, 7, '#1e293b', '#334155', { light: 20, ceil: '#0f172a' });
  const sc = new THREE.Mesh(new THREE.BoxGeometry(10, 5.6, 0.2), [lam('#111'), lam('#111'), lam('#111'), lam('#111'), new THREE.MeshBasicMaterial({ map: screenTex(true) }), lam('#111')]); addOutline(sc, 0.12); sc.position.set(0, 3.9, -6.75); S.scene.add(sc);
  const blinks = [];
  [[-4, -2.2], [0, -2.2], [4, -2.2], [-4, 1.2], [4, 1.2]].forEach(([x, z]) => {
    const d = box(3.4, 1.0, 1.2, lam('#475569')); d.position.set(x, 0.6, z); S.scene.add(d);
    [-0.8, 0.8].forEach(dx => { const m = box(1.0, 0.65, 0.1, lam('#111'), true, 0.03); m.position.set(x + dx, 1.55, z - 0.3); S.scene.add(m); const s = box(0.86, 0.5, 0.02, new THREE.MeshBasicMaterial({ color: dx < 0 ? '#22d3ee' : '#4ade80' }), false, 0); s.position.set(x + dx, 1.55, z - 0.24); S.scene.add(s); });
    for (let i = 0; i < 4; i++) { const b = box(0.14, 0.06, 0.14, new THREE.MeshBasicMaterial({ color: ['#ef4444', '#facc15', '#22c55e', '#3b82f6'][i] }), false, 0); b.position.set(x - 1.2 + i * 0.3, 1.13, z + 0.35); S.scene.add(b); blinks.push(b); }
  });
  const ws = [[-4.8, -1.2], [-3.2, -1.2], [0.8, -1.2], [3.2, -1.2], [4.8, -1.2]].map(([x, z], i) => { const c = folk(i + 1, { expr: 'neutral' }); c.g.position.set(x, 0.1, z); c.g.rotation.y = Math.PI; seat(c, -0.1); S.scene.add(c.g); const hs = box(1.2, 0.12, 0.2, lam('#111'), false, 0.02); hs.position.set(0, 1.18, 0); c.head.add(hs); return c; });
  return { blinks, ws, tick(lt) { blinks.forEach((b, i) => b.visible = Math.sin(lt * 6 + i * 1.7) > -0.3); ws.forEach((c, i) => { c.head.rotation.y = Math.sin(lt * 1.2 + i) * 0.2; c.armR.rotation.x = -1.2 + Math.sin(lt * 8 + i) * 0.15; c.armL.rotation.x = -1.2 + Math.cos(lt * 7 + i) * 0.15; }); } };
}
function cockpit(S) {
  room(S, 9, 9, 5.2, '#94a3b8', '#475569', { light: 16, ceil: '#64748b' });
  const wt = canvasTex(256, 256, (g) => { g.fillStyle = '#06041a'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#fff'; for (let i = 0; i < 30; i++) g.fillRect((i * 67) % 256, (i * 41) % 256, 3, 3); g.fillStyle = CHEESE; g.beginPath(); g.arc(150, 150, 80, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = '#111'; g.stroke(); g.fillStyle = '#06041a'; [[200, 90, 34], [222, 120, 26]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); g.fillStyle = CHEESE_D; [[120, 150, 14], [160, 200, 10]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); });
  const w = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.1, 24), new THREE.MeshBasicMaterial({ map: wt })); w.rotation.x = Math.PI / 2; w.position.set(0, 3.1, -4.38); S.scene.add(w);
  const ring = mesh(new THREE.TorusGeometry(1.65, 0.16, 8, 24), lam('#cbd5e1'), 0.03); ring.position.set(0, 3.1, -4.3); S.scene.add(ring);
  const pn = box(6, 1.1, 1.2, lam('#334155')); pn.position.set(0, 0.65, -3.4); S.scene.add(pn);
  const blinks = []; for (let i = 0; i < 10; i++) { const b = box(0.2, 0.08, 0.2, new THREE.MeshBasicMaterial({ color: ['#ef4444', '#facc15', '#22c55e', '#22d3ee'][i % 4] }), false, 0); b.position.set(-2.4 + i * 0.52, 1.24, -3.2); S.scene.add(b); blinks.push(b); }
  return { tick(lt) { blinks.forEach((b, i) => b.visible = Math.sin(lt * 7 + i * 2.1) > -0.2); } };
}
function marketFall(S, pts, lt, t0) { // cubes falling from the sky in the night town
  pts.forEach((p, i) => { const ph = ((lt - t0) * 0.7 + i * 0.29) % 1; p.position.set(p.x0, 16 - ph * 17, p.z0); p.rotation.set(lt * 3 + i, lt * 2, 0); p.visible = lt > t0; });
}
function fallers(S, n, seed, xr = 10, zr = [-2, 4], s = 0.5) {
  const r = rng(seed); return Array.from({ length: n }, (_, i) => { const c = makeChunk(seed + i, 3, s); c.x0 = (r() - 0.5) * xr * 2; c.z0 = zr[0] + r() * (zr[1] - zr[0]); S.scene.add(c); return c; });
}
function trail(x, y, lt, len = 500, col = 'rgba(255,230,140,0.8)') { ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 5; i++) { const dx = (i - 2) * 40; ctx.strokeStyle = '#111'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(x + dx, y - 90); ctx.lineTo(x + dx * 1.4, y - 90 - len * (0.6 + 0.4 * Math.sin(lt * 20 + i))); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.stroke(); } ctx.restore(); }
function teleMask(rad = 470) { ctx.save(); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(W / 2, H * 0.42, rad, 0, Math.PI * 2, true); ctx.fill('evenodd'); ctx.strokeStyle = 'rgba(160,255,180,0.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(W / 2 - rad, H * 0.42); ctx.lineTo(W / 2 + rad, H * 0.42); ctx.moveTo(W / 2, H * 0.42 - rad); ctx.lineTo(W / 2, H * 0.42 + rad); ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = '#333'; ctx.beginPath(); ctx.arc(W / 2, H * 0.42, rad, 0, 7); ctx.stroke(); ctx.restore(); }
function steam2(pts, lt, k = 1, col = '#ffffff') { ctx.save(); pts.forEach(([x, y, z], i) => { for (let j = 0; j < 4; j++) { const ph = (lt * 0.6 + j / 4 + i * 0.37) % 1; const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; ctx.globalAlpha = 0.6 * Math.sin(ph * Math.PI); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(sx + Math.sin(lt * 2 + j + i) * 30 * k, sy - ph * 300 * k, (30 + ph * 60) * k, 0, 7); ctx.fill(); } }); ctx.restore(); }
function chew(c, lt, a = 1) { c.head.rotation.x = Math.sin(lt * 14) * 0.04 * a; c.setMouth(Math.sin(lt * 14) > 0.2); }
function lookUp(c, lt, i, k = 1) { c.head.rotation.x = -0.45 * k; c.head.rotation.y = Math.sin(lt * 1.3 + i) * 0.12; }

// ---------- shots ----------
const SHOTS = {
  townNight(S) {
    nightStreet(S, 4); const M = skyMoon(S, { pos: [6, 40, -100], s: 2.6, chomps: [[-0.55, -0.7, 0.45, 3.2]] });
    const ps = peds(S, 3, 1, -10);
    const T = 1.35;
    post = (lt) => { const p = M.g.localToWorld(M.moon.chompPos[0].clone()); const [x, y] = proj(p.x, p.y, p.z); crumbs(x, y, lt, T); };
    return (lt, d) => { walkPeds(ps, lt, 1.0); M.moon.chomp(lt > T ? 1 : 0); M.g.rotation.y = Math.sin(lt * 0.4) * 0.05;
      const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(4, 3.2, p), lerp(30, 20, p), lerp(0, 3, p), lerp(10, 16, p), -40, lt > T && lt < T + 0.35 ? 0.12 : 0, lt); };
  },
  moonBite(S) {
    S.scene.background.set('#0b1640'); starfield(S, 400, 7);
    const M = makeMoon({ bites: [[-0.85, 0.45, 0.2, 2.6], [-0.9, -0.3, 0.2, 2.3]], chomps: [[0.7, 0.6, 0.4, 3.4], [0.95, 0.05, 0.35, 3.4], [0.3, 0.92, 0.35, 3.4]], glow: '#8a6800' }); S.scene.add(M.g);
    const Ts = [0.3, 0.8, 1.3];
    post = (lt) => { Ts.forEach((t, i) => { const p = M.chompPos[i]; const [x, y] = proj(p.x, p.y, p.z); crumbs(x, y, lt, t); }); };
    return (lt, d) => { const k = Ts.filter(t => lt > t).length; M.chomp(k); M.g.rotation.y = -0.15 + lt * 0.05;
      const near = Ts.some(t => lt > t && lt < t + 0.2); const p = ease(clamp(lt / d)); look(lerp(5, 3, p), lerp(4, 3, p), lerp(42, 34, p), 0, 1.0, 0, near ? 0.35 : 0, lt); };
  },
  peopleLookUp(S) {
    nightStreet(S, 4);
    const cs = [[-2.6, 'shock', 0, 0.5], [0, 'worried', 2, 0], [2.6, 'shock', 4, -0.5]].map(([x, e, i, ry]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 1.4 + Math.abs(x) * -0.2); c.g.rotation.y = ry; S.scene.add(c.g); return c; });
    const fs = fallers(S, 9, 21, 6, [-1, 3], 0.35);
    return (lt, d) => { marketFall(S, fs, lt, 0); cs.forEach((c, i) => { lookUp(c, lt, i); c.armR.rotation.x = -2.6 + Math.sin(lt * 6 + i) * 0.2; c.armL.rotation.z = -0.4 - Math.sin(lt * 9 + i) * 0.2; c.g.position.y = i === 1 ? Math.abs(Math.sin(lt * 8)) * 0.15 : 0; });
      const p = ease(clamp(lt / d)); look(lerp(0.6, -0.4, p), lerp(1.6, 1.9, p), lerp(10.5, 9.2, p), 0, 3.6, 0); };
  },
  witnessShout(S) {
    nightStreet(S, 4); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const T = 0.12;
    const ps = peds(S, 2, 3, -6); const fs = fallers(S, 6, 31, 5, [-1, 0.5], 0.4);
    post = (lt) => { if (lt > T && lt < T + 0.9) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { walkPeds(ps, lt, 0.8); marketFall(S, fs, lt, 0);
      if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.6, lerp(11.5, 8.4, easeOut(clamp(lt / 1.0))), 0.4, 3.0, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  observatoryWide(S) {
    const O = observatory(S, 0, -6); const M = skyMoon(S, { pos: [-10, 50, -110], s: 2.4 }); town(S, { rows: [[-30, 8]], minF: 1, maxF: 2, seed: 9, spacing: 9 });
    return (lt, d) => { O.dome.rotation.y = -0.5 + lt * 0.35; O.tube.rotation.x = -0.75 - lt * 0.05;
      const p = ease(clamp(lt / d)); const a = lerp(0.5, 0.15, p); look(Math.sin(a) * 22, lerp(5, 7, p), -6 + Math.cos(a) * 22, -2, lerp(6, 9, p), -10); };
  },
  astronomerCU(S) {
    room(S, 12, 12, 7, '#334155', '#1e293b', { light: 18, ceil: '#0f172a' });
    const tb = new THREE.Group(); tb.position.set(-0.4, 3.2, -1.5); S.scene.add(tb); const tube = box(1.1, 1.1, 6, lam('#64748b')); tube.position.z = -2.4; tb.add(tube); tb.rotation.x = 0.55; tb.rotation.y = 0.3;
    const ep = box(0.3, 0.3, 0.6, lam('#111'), true, 0.03); ep.position.set(0, -0.4, 0.6); tb.add(ep);
    const stand = box(0.4, 3.0, 0.4, lam('#475569')); stand.position.set(-0.4, 1.5, -2.6); S.scene.add(stand);
    const e = astronomer(); e.g.position.set(0.6, 0.1, 0.3); e.g.rotation.y = -0.9; S.scene.add(e.g);
    const map = labelBox(2.2, 1.6, 0.06, ['STAR', 'MAP'], '#1e3a8a', '#fde68a', 110); map.position.set(3.4, 3.8, -5.85); S.scene.add(map);
    const T = 0.6;
    post = (lt) => { if (lt > T && lt < T + 0.7) shockLines(...proj(0.6, 3.1, 0.3).slice(0, 2), lt, '#93c5fd'); };
    return (lt, d) => { const k = ease(clamp((lt - T) / 0.35)); e.g.rotation.y = lerp(-0.9, -0.1, k); e.head.rotation.x = lerp(0.2, 0, k); e.setExpr(lt < T ? 'neutral' : 'shock');
      e.armL.rotation.x = lerp(-1.4, -0.3, k); e.armR.rotation.x = lt > T ? -0.6 + Math.sin(lt * 5) * 0.2 : -1.3; e.armR.rotation.z = lt > T ? 1.6 : 0;
      const p = ease(clamp(lt / d)); look(lerp(2.4, 1.6, p), 3.4, lerp(7.4, 6.2, p), 0.4, 2.9, 0); };
  },
  telescopeView(S) {
    S.scene.background.set('#020617'); starfield(S, 300, 8);
    const M = makeMoon({ bites: [[0.7, 0.6, 0.35, 3.4], [-0.85, 0.3, 0.4, 3.0], [0.2, 0.85, 0.5, 3.0]], glow: '#8a6800' }); S.scene.add(M.g);
    post = (lt) => { teleMask(); };
    return (lt, d) => { M.g.rotation.y = 0.1; const p = ease(clamp(lt / d)); look(lerp(0, 2, p), lerp(2.5, 3.5, p), lerp(30, 26, p), lerp(0.5, 1.5, p), lerp(2.5, 3.0, p), 0, 0.03, lt); };
  },
  reporterObs(S) {
    const O = observatory(S, -1, -9); const M = skyMoon(S, { pos: [9, 20, -80], s: 1.8 }); const r = reporter(0.2, 2.4, 0.05); S.scene.add(r.g);
    const fs = fallers(S, 6, 41, 6, [-3, 0], 0.35);
    const T = 0.3;
    post = (lt) => { if (lt > T && lt < T + 0.3) star(...proj(1.2, 4.2, 2.4).slice(0, 2), 70, 1); };
    return (lt, d) => { marketFall(S, fs, lt, 0); O.dome.rotation.y = lt * 0.2; r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.armL.rotation.x = Math.sin(lt * 2) * 0.1; r.setExpr('flat');
      const pp = popS(lt, T); r.g.scale.set(1 + (1 - pp) * 0.0, 1, 1);
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.4, p), 3.7, lerp(10.0, 8.6, p), 0.1, 2.5, 1.0); };
  },
  chunkFall(S) {
    const st = market(S); const ch = makeChunk(77, 14, 1.6); S.scene.add(ch);
    const cs = [[-6, 'shock', 0], [-1.5, 'shock', 2], [3.5, 'worried', 4], [7.5, 'shock', 1]].map(([x, e, i]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 1.6); c.g.rotation.y = 0.2; S.scene.add(c.g); return c; });
    const pos = (lt, d) => { const k = clamp(lt / d); return [lerp(14, 2, k), lerp(55, 4, easeIn(k)), lerp(-20, -6, k)]; };
    post = (lt) => { const [x, y, z] = pos(lt, 1.7); const [sx, sy] = proj(x, y, z); trail(sx, sy, lt, 520); };
    return (lt, d) => { const [x, y, z] = pos(lt, 1.7); ch.position.set(x, y, z); ch.rotation.set(lt * 2, lt * 3, 0);
      cs.forEach((c, i) => { lookUp(c, lt, i, 0.8); c.armL.rotation.z = -2.2 - Math.sin(lt * 10 + i) * 0.3; c.armR.rotation.z = 2.2 + Math.sin(lt * 10 + i) * 0.3; c.g.position.x += 0; });
      look(lerp(0, 1, lt / d), 4.2, 22, lerp(2, 1.5, lt / d), lerp(9, 5, ease(clamp(lt / d))), -4); };
  },
  marketCrash(S) {
    const st = market(S); const ch = makeChunk(77, 14, 1.6); ch.position.set(1.5, 1.2, -1); ch.rotation.set(0.6, 0.4, 0); S.scene.add(ch);
    const bits = Array.from({ length: 6 }, (_, i) => { const b = wheel(0.8); S.scene.add(b); b.v = [(i - 2.5) * 2.2, 6 + (i % 3) * 1.5, 2 + (i % 2)]; return b; });
    const cs = [[-5, 'shock', 0], [-2.2, 'shock', 2], [5.2, 'shock', 4]].map(([x, e, i]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 2.4); c.g.rotation.y = x < 0 ? 0.4 : -0.4; S.scene.add(c.g); return c; });
    post = (lt) => { impactFlash(lt, 0.02); dust([[1.5, 0.5, -1], [-1, 0.3, 0], [4, 0.3, 0]], lt, 0.0, 1.2); };
    return (lt, d) => { bits.forEach((b, i) => { const t = lt; b.position.set(1.5 + b.v[0] * t, Math.max(0.3, 1.5 + b.v[1] * t - 9 * t * t), -1 + b.v[2] * t); b.rotation.set(t * 5 + i, t * 3, 0); });
      cs.forEach((c, i) => { c.g.position.y = Math.max(0, Math.sin(clamp(lt * 3.5) * Math.PI)) * 0.9; c.armL.rotation.z = -2.6; c.armR.rotation.z = 2.6; c.legL.rotation.x = -0.5; c.legR.rotation.x = 0.4; c.setExpr('shock'); });
      const sh = Math.max(0, 0.35 - lt * 0.3); const p = ease(clamp(lt / d)); look(lerp(3, 1.2, p), lerp(5, 4.2, p), lerp(19, 15, p), 0.8, 2.6, -1.5, sh, lt); };
  },
  sellerCU(S) {
    const st = market(S); const c = seller(); c.g.position.set(0, 0, -1.6); S.scene.add(c.g); st[2].g.visible = false;
    const tb = box(3.6, 1.1, 1.3, lam('#a16207')); tb.position.set(0, 0.55, -0.4); S.scene.add(tb);
    const ws = [-1.1, 0.0, 1.1].map(x => { const w = wheel(0.9); w.position.set(x, 1.32, -0.4); S.scene.add(w); return w; });
    const s1 = labelBox(1.7, 0.85, 0.06, ['CHEESE', '$10'], '#fef9c3', '#b91c1c', 74), s2 = labelBox(1.7, 0.85, 0.06, ['CHEESE', '1 PENNY'], '#fef9c3', '#15803d', 74);
    [s1, s2].forEach(s => { s.position.set(-1.4, 2.0, 0.3); s.rotation.y = 0.25; S.scene.add(s); }); s2.visible = false;
    const hw = wheel(0.9); hw.position.set(0, -1.3, 0.2); hw.rotation.x = Math.PI / 2; c.armR.add(hw);
    const T = 0.75;
    post = (lt) => { sweat(lt, 0.4, 3.9, -1.2, 0.4); if (lt > T && lt < T + 0.35) star(...proj(-1.4, 2.4, 0.4).slice(0, 2), 80, 1); };
    return (lt, d) => { const f = lt > T; s1.visible = !f; s2.visible = f; const sp = f ? back(clamp((lt - T) / 0.3)) : 1; s2.scale.setScalar(Math.max(0.01, sp));
      c.armR.rotation.x = -2.8 + Math.sin(lt * 9) * 0.25; c.armL.rotation.x = -1.2 + Math.sin(lt * 7) * 0.4; c.armL.rotation.z = -0.3; c.g.position.y = Math.abs(Math.sin(lt * 9)) * 0.12; c.setExpr(lt < 1.2 ? 'worried' : 'nervous');
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.2, p), 3.0, lerp(7.2, 6.0, p), -0.2, 2.6, -1.0); };
  },
  cheeseChaos(S) {
    const st = market(S); st.forEach(s => { s.sign.visible = false; s.sign2.visible = true; });
    const piles = [[-11, 1.8], [-3.2, 1.0], [6.2, 1.4], [11, 1.2]].map(([x, z], i) => { const c = makeChunk(50 + i, 10, 0.9); c.position.set(x, 0.6, z); S.scene.add(c); return c; });
    const cs = [0, 1, 2, 3].map(i => { const c = folk(i + 1, { expr: i % 2 ? 'smile' : 'shock' }); c.g.rotation.y = Math.PI / 2; c.g.position.set(-12 + i * 4, 0, 2.6 + (i % 2) * 0.8); const w = wheel(1.1); w.position.set(0, -1.35, 0.35); w.rotation.x = Math.PI / 2; c.armR.add(w); S.scene.add(c.g); c.w = w; return c; });
    return (lt, d) => { cs.forEach((c, i) => { c.g.position.x = -12 + i * 4 + lt * 2.2; c.walk(lt + i * 0.4, 0.45); c.armR.rotation.x = -0.9; c.w.rotation.z = Math.sin(lt * 9 + i) * 0.08; });
      const p = ease(clamp(lt / d)); look(lerp(-4, 2, p), 4.0, 19, lerp(-3, 2, p), 3.2, -1); };
  },
  witnessStare(S) {
    market(S); const w = WIT(); w.g.position.set(0.8, 0, 2.2); S.scene.add(w.g); const hw = wheel(1.0); hw.position.set(0, -1.35, 0.3); hw.rotation.x = Math.PI / 2; w.armR.add(hw);
    const ch = makeChunk(9, 10, 1.1); S.scene.add(ch); const T = 0.15;
    post = (lt) => { dust([[-2.6, 0.4, -0.5]], lt, T + 0.25, 1.0); if (lt < 0.25) impactFlash(lt, 0); };
    return (lt, d) => { ch.position.set(-2.6, Math.max(0.9, 14 - (lt - T) * 50), -0.5); ch.rotation.set(0.3, 0.5, 0);
      w.setExpr(lt < T ? 'flat' : lt < 1.0 ? 'shock' : 'angry'); w.armR.rotation.x = -0.9; w.armL.rotation.x = lt > 1.0 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.armL.rotation.z = -0.3; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : -0.3;
      w.g.position.y = lt > T + 0.25 && lt < 0.9 ? Math.abs(Math.sin((lt - T) * 9)) * 0.2 : 0;
      const p = ease(clamp(lt / d)); look(lerp(2.4, 1.8, p), 3.8, lerp(11.5, 9.6, p), 0.2, 2.9, 1.4, lt > T + 0.25 && lt < T + 0.5 ? 0.08 : 0, lt); };
  },
  rocketLaunch(S) {
    const pad = box(8, 0.6, 8, lam('#9ca3af')); pad.position.y = 0.3; S.scene.add(pad);
    const tw = box(0.8, 9, 0.8, lam('#ef4444')); tw.position.set(-3, 4.5, -1); S.scene.add(tw); [2, 4.5, 7].forEach(y => { const a = box(2.2, 0.3, 0.3, lam('#ef4444'), true, 0.03); a.position.set(-2, y, -1); S.scene.add(a); });
    const R = rocket(); R.g.position.set(0, 0.6, 0); S.scene.add(R.g); const sign = labelBox(4.2, 1.2, 0.12, ['SPACE AGENCY'], '#1e3a8a', '#ffffff', 90); sign.position.set(6, 2.4, -3); sign.rotation.y = -0.4; S.scene.add(sign);
    const sp = [[-6, 'shock', 0], [-7.5, 'smile', 3]].map(([x, e, i]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 4); c.g.rotation.y = 0.8; S.scene.add(c.g); return c; });
    const T = 0.35;
    post = (lt) => { dust([[0, 0.8, 0], [-2, 0.6, 1], [2, 0.6, 1]], lt, T, 1.6); };
    return (lt, d) => { const k = Math.max(0, lt - T); R.g.position.y = 0.6 + k * k * 9; R.g.rotation.y = lt; R.tick(lt, clamp(lt / T)); sp.forEach((c, i) => { lookUp(c, lt, i, clamp(k)); c.armL.rotation.z = -2.4; c.armR.rotation.z = 2.4; });
      const ty = 4 + R.g.position.y * 0.85; look(6, 2.0, 18, 0, ty, 0, lt > T ? 0.1 : 0.03, lt); };
  },
  rocketSpace(S) {
    S.scene.background.set('#06041a'); starfield(S, 600, 5); earth(S, -70, 30, -260, 20);
    const M = makeMoon({ bites: [[0.7, 0.6, 0.35, 3.4], [0, 1, 0.35, 4.2], [-0.85, 0.3, 0.4, 3.0]], glow: '#2a1e00' }); M.g.scale.setScalar(2.2); M.g.position.set(0, -12, -40); S.scene.add(M.g);
    const R = rocket(); S.scene.add(R.g);
    return (lt, d) => { const k = lt / d; R.g.position.set(lerp(-4, 0, k), lerp(6, 4, k), lerp(14, -14, ease(k))); R.g.rotation.set(-1.9, 0, Math.sin(lt * 1.2) * 0.2 + lt * 0.5); R.tick(lt, 1);
      look(lerp(-6, -3, k), lerp(9, 7, k), lerp(26, 6, ease(k)), R.g.position.x * 0.5, lerp(4, 0, k), lerp(0, -30, k), 0.03, lt); };
  },
  astronautCU(S) {
    const C = cockpit(S); const a = astronaut({ spk: 'p', expr: 'neutral' }); a.g.position.set(-0.3, 0.1, -1.2); a.g.rotation.y = -0.35; seat(a, -0.1); S.scene.add(a.g);
    const b = astronaut({ skin: '#8d5a3b', expr: 'flat' }); b.g.position.set(1.9, 0.1, -2.0); b.g.rotation.y = -0.7; seat(b, -0.1); S.scene.add(b.g);
    return (lt, d) => { C.tick(lt); a.head.rotation.x = lt < 0.7 ? Math.sin(lt * 18) * 0.05 - 0.1 : 0; a.head.rotation.y = lt < 0.7 ? -0.4 : 0.15; a.setExpr(lt < 0.7 ? 'confused' : 'worried');
      a.armR.rotation.x = -0.9 + Math.sin(lt * 3) * 0.1; a.armL.rotation.x = -0.8; b.head.rotation.y = 0.5 + Math.sin(lt) * 0.1; b.setExpr(lt > 1.2 ? 'confused' : 'flat');
      const p = ease(clamp(lt / d)); look(lerp(1.0, 0.4, p), 2.9, lerp(5.6, 4.6, p), -0.2, 2.45, -1.2); };
  },
  reporterFollow(S) {
    const MC = missionControl(S); const r = reporter(3, 3.6, -0.5); S.scene.add(r.g);
    return (lt, d) => { MC.tick(lt); const k = clamp(lt / d); r.g.position.x = lerp(3.4, 0.6, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.armR.rotation.z = -0.3; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat');
      const p = ease(k); look(lerp(5.0, 2.6, p), 3.8, lerp(12.5, 11.5, p), lerp(2.4, 0.6, p), 3.3, 1.0); };
  },
  reporterCam(S) {
    const MC = missionControl(S); const r = reporter(0.4, 3.8, -0.04); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { MC.tick(lt); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat');
      const z = lerp(12.0, 8.8, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.1, 0); };
  },
  craterWide(S) {
    lunar(S); const as = [[-4.0, 0], [3.8, 1]].map(([x, i]) => { const a = astronaut({ skin: i ? '#8d5a3b' : '#e0ac69', expr: 'worried' }); a.g.position.set(x, 0, 9.0); a.g.rotation.y = Math.PI + (x < 0 ? 0.3 : -0.3); S.scene.add(a.g); return a; });
    const R = rocket(); R.g.position.set(-11, 0, 15); R.g.rotation.y = 0.4; S.scene.add(R.g);
    const fl = new THREE.Group(); const pole = box(0.08, 2.6, 0.08, lam('#d1d5db'), true, 0.02); pole.position.y = 1.3; fl.add(pole); const cloth = box(1.2, 0.7, 0.04, lam('#2563eb'), false, 0.02); cloth.position.set(0.6, 2.2, 0); fl.add(cloth); fl.position.set(5, 0, 10); S.scene.add(fl);
    const m = spaceMouse({ spk: null }); m.g.scale.setScalar(3.2); m.g.position.set(0, -16, -1); S.scene.add(m.g);
    post = (lt) => { if (lt > 1.2) crumbs(...proj(0, 0.5, 0).slice(0, 2), lt, 1.3); };
    return (lt, d) => { const pk = Math.sin(clamp((lt - 1.0) / 1.3) * Math.PI); m.g.position.y = -16 + pk * 9.2; m.twitch(lt);
      as.forEach((a, i) => { a.head.rotation.x = 0.35; a.armL.rotation.x = Math.sin(lt * 2 + i) * 0.1; a.g.position.y = lt > 1.4 && lt < 2.0 ? Math.abs(Math.sin(lt * 10)) * 0.1 : 0; }); cloth.rotation.y = Math.sin(lt * 2) * 0.1;
      const p = ease(clamp(lt / d)); look(lerp(4.5, 3.5, p), lerp(8.5, 7.5, p), lerp(22, 19, p), 0, lerp(0.5, 1.8, p), -1, lt > 1.2 && lt < 2.2 ? 0.05 : 0, lt); };
  },
  mouseRise(S) {
    lunar(S); const as = [[-4.2, 0], [4.0, 1]].map(([x, i]) => { const a = astronaut({ skin: i ? '#8d5a3b' : '#e0ac69', expr: 'shock' }); a.g.position.set(x, 0, 9.2); a.g.rotation.y = Math.PI + (x < 0 ? 0.6 : -0.6); S.scene.add(a.g); return a; });
    const m = spaceMouse({ spk: null }); m.g.scale.setScalar(3.2); m.g.position.set(0, -14, -1); S.scene.add(m.g);
    const cr = cracker(1.0); cr.position.set(0, -1.3, 0.4); cr.rotation.x = 1.2; m.armR.add(cr);
    post = (lt) => { dust([[-5, 0.3, 6], [5, 0.3, 6]], lt, 0.1, 1.2); sweat(lt, -3.8, 3.6, 9.6, 0.6); };
    return (lt, d) => { const k = easeOut(clamp(lt / 1.3)); m.g.position.y = lerp(-14, -4.6, k); m.twitch(lt); m.armR.rotation.x = -1.6 + Math.sin(lt * 3) * 0.05; m.armR.rotation.z = 0.2; m.setExpr('flat'); m.head.rotation.x = Math.sin(lt * 14) * 0.03;
      as.forEach((a, i) => { a.g.position.z = 9.2 + easeOut(clamp(lt / 0.5)) * 1.0; a.g.position.y = Math.max(0, Math.sin(clamp(lt / 0.5) * Math.PI)) * 0.5; a.armL.rotation.z = -2.5; a.armR.rotation.z = 2.5; });
      const p = ease(clamp(lt / d)); look(lerp(1.0, 0.4, p), 1.8, lerp(23, 21, p), 0, lerp(3.5, 4.6, p), -1, lt < 1.3 ? 0.08 : 0, lt); };
  },
  mouseCU(S) {
    lunar(S); const m = spaceMouse({ spk: 'x' }); m.g.scale.setScalar(3.2); m.g.position.set(0, -4.6, -1); S.scene.add(m.g);
    const cr = cracker(1.0); cr.position.set(0, -1.3, 0.4); cr.rotation.x = 1.2; m.armR.add(cr);
    return (lt, d) => { m.twitch(lt); m.armR.rotation.x = -1.9; m.armR.rotation.z = 0.35; m.setExpr('flat'); m.head.rotation.y = Math.sin(lt * 0.8) * 0.04;
      const p = ease(clamp(lt / d)); look(lerp(1.6, 0.6, p), 5.6, lerp(13.5, 11.5, p), 0, 5.2, -1); };
  },
  holdReact(S) {
    lunar(S); const as = [[-0.9, 0], [0.9, 1]].map(([x, i]) => { const a = astronaut({ skin: i ? '#8d5a3b' : '#e0ac69', expr: 'flat' }); a.g.position.set(x, 0, 9.8); a.g.rotation.y = i ? -0.15 : 0.15; S.scene.add(a.g); return a; });
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { look(0, 3.0, lerp(16.6, 16.4, lt / d), 0, 2.9, 9.8); };
  },
  potPull(S) {
    lunar(S); const m = spaceMouse({ spk: null }); m.g.scale.setScalar(3.2); m.g.position.set(-1.5, -4.6, -1); m.g.rotation.y = 0.3; S.scene.add(m.g);
    const P = makePot(); P.g.position.set(15, 0, -3); S.scene.add(P.g);
    const as = [[-3, 0], [-1, 1]].map(([x, i]) => { const a = astronaut({ skin: i ? '#8d5a3b' : '#e0ac69', expr: 'shock' }); a.g.position.set(x, 0, 11); a.g.rotation.y = Math.PI + 0.4; S.scene.add(a.g); return a; });
    const T = 0.5;
    post = (lt) => { const s = P.g.scale.x; if (lt > T + 0.4) steam2([[15, 1.8 * s, -3]], lt, s / 6); if (lt > T && lt < T + 0.4) sparks(...proj(15, 6, -3).slice(0, 2), lt, T, 0.4); };
    return (lt, d) => { const k = clamp((lt - T) / 0.7); P.g.scale.setScalar(Math.max(0.01, back(k) * 7)); P.g.position.y = 0; P.tick(lt); m.twitch(lt);
      m.armR.rotation.z = lerp(0.3, 1.4, ease(clamp(lt / 0.6))); m.armR.rotation.x = -0.4; m.head.rotation.y = lt > 1.0 ? 0.5 : 0; m.setExpr(lt > 1.0 ? 'smug' : 'flat');
      as.forEach((a, i) => { a.head.rotation.x = -0.3; a.head.rotation.y = 0.5; a.armL.rotation.z = -2.3; a.armR.rotation.z = 2.3; });
      const p = ease(clamp(lt / d)); look(lerp(1, 4, p), lerp(5, 9, p), lerp(26, 44, p), lerp(1, 6, p), lerp(4.5, 7, p), -2); };
  },
  potWide(S) {
    S.scene.background.set('#06041a'); starfield(S, 600, 9); earth(S, 90, -30, -320, 26);
    const G = skyMoon(S, { pos: [0, 0, 0], s: 1, pot: true, mouse: true }); const f = fork(9); f.position.set(0, -1.3, 0.3); f.rotation.x = 1.1; G.mouse.armR.add(f);
    const town2 = new THREE.Group(); G.g.add(town2);
    return (lt, d) => { G.pot.tick(lt); G.mouse.twitch(lt); G.mouse.armR.rotation.x = -1.2 + Math.sin(lt * 2) * 0.25; G.mouse.armR.rotation.z = 0.6; G.mouse.setExpr('smile'); G.g.rotation.y = -0.25 + lt * 0.04;
      const p = ease(clamp(lt / d)); look(lerp(6, 9, p), lerp(6, 8, p), lerp(66, 58, p), 7.5, 1, 0); };
  },
  mouseDip(S) {
    lunar(S); const P = makePot(); P.g.scale.setScalar(7); P.g.position.set(9, 0, -3); S.scene.add(P.g);
    const m = spaceMouse({ spk: 'x' }); m.g.scale.setScalar(3.2); m.g.position.set(-2.5, -4.6, -1); m.g.rotation.y = 0.45; S.scene.add(m.g);
    const f = fork(5); f.position.set(0, -1.3, 0.3); m.armR.add(f);
    post = (lt) => { steam2([[9, 12.5, -3], [7, 12.5, -1]], lt, 1.2); };
    return (lt, d) => { P.tick(lt); m.twitch(lt); const dip = Math.sin(lt * 2.2); m.armR.rotation.x = -1.3 + dip * 0.2; m.armR.rotation.z = 0.9; f.rotation.x = 0.2; m.setExpr('flat'); m.head.rotation.y = -0.2;
      const p = ease(clamp(lt / d)); look(lerp(-1.5, 0, p), lerp(6.5, 7, p), lerp(21, 19, p), 1.0, 5.4, -2); };
  },
  reporterLower(S) {
    nightStreet(S, 8); const G = skyMoon(S, { pos: [-6, 40, -110], s: 2.0, pot: true, mouse: true }); const f = fork(9); f.position.set(0, -1.3, 0.3); f.rotation.x = 1.1; G.mouse.armR.add(f);
    const r = reporter(0.2, 2.6, 0.05); S.scene.add(r.g);
    post = (lt) => { steam2([[G.g.position.x + 15 * 2, G.g.position.y + 4 * 2, -110]], lt, 0.5); };
    return (lt, d) => { G.pot.tick(lt); G.mouse.twitch(lt); G.mouse.armR.rotation.x = -1.2 + Math.sin(lt * 2) * 0.25; G.mouse.armR.rotation.z = 0.6;
      const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, -0.25, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 1.8, lerp(10.5, 9.2, p), 0.2, lerp(5.4, 5.0, p), -2); };
  },
  endCardShot,
};
const PLAN = [
  ['townNight', 0, { night: true }], ['moonBite', 2.0, { night: true, noGround: true }], ['peopleLookUp', 4.2, { night: true }], ['witnessShout', 5.9, { night: true }],
  ['observatoryWide', 8.1, { night: true, fogNear: 150, fogFar: 500 }], ['astronomerCU', 10.3, { noGround: true }], ['telescopeView', 12.1, { noGround: true }], ['reporterObs', 13.7, { night: true, fogNear: 150, fogFar: 500 }],
  ['chunkFall', 16.9], ['marketCrash', 18.6], ['sellerCU', 20.6], ['cheeseChaos', 22.6], ['witnessStare', 24.3],
  ['rocketLaunch', 27.1], ['rocketSpace', 29.0, { noGround: true }], ['astronautCU', 30.8, { noGround: true }], ['reporterFollow', 33.0, { noGround: true }], ['reporterCam', 34.2, { noGround: true }],
  ['craterWide', 38.4, { noGround: true }], ['mouseRise', 41.1, { noGround: true }], ['mouseCU', 43.3, { noGround: true }], ['holdReact', 45.6, { noGround: true }],
  ['potPull', 47.0, { noGround: true }], ['potWide', 49.6, { noGround: true }], ['mouseDip', 52.6, { noGround: true }], ['reporterLower', 55.0, { night: true, fogNear: 200, fogFar: 600 }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['MOON', 'CHUNKS', 'WHY', 'GOOFY', 'EMERGENCY', 'BITE', 'MARKS', 'NORMAL', 'CHEESE', 'MARKET', 'PENNY', 'HAND', 'ROCKET', 'CRATER', 'CRACKERS', 'EXPLANATION', 'MOVED', 'EATING', 'FONDUE', 'POT', 'CITY', 'HUGE']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], e: ['ASTRONOMER', '#93c5fd'], c: ['CHEESE SELLER', '#fde047'], p: ['ASTRONAUT', '#e2e8f0'], x: ['SPACE MOUSE', '#f9a8d4'] };
