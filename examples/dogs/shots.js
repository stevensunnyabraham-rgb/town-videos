// ===== Episode 06: Dogs Own Humans =====
// ---------- helpers ----------
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function proj(x, y, z) { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }
function star(x, y, s, a = 1, col = '#fff7c2') {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.fillStyle = col; ctx.shadowColor = '#fde047'; ctx.shadowBlur = 18;
  ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * 0.22 : s; const an = i * Math.PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.restore();
}
function sparkleAt(pts, lt, k = 1) { pts.forEach(([x, y, z], i) => { const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; const tw = Math.max(0, Math.sin(lt * 7 + i * 2.1)); if (tw > 0.05) star(sx, sy, 34 * tw * k, Math.min(1, tw * 1.4)); }); }
function heart(x, y, s, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s / 30, s / 30); ctx.fillStyle = '#ff4d6d'; ctx.strokeStyle = '#111'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-30, -12, -14, -36, 0, -18); ctx.bezierCurveTo(14, -36, 30, -12, 0, 10); ctx.fill(); ctx.stroke(); ctx.restore(); }
function sweat(lt, x, y, z, t0 = 0.3) { if (lt < t0) return; const [sx, sy] = proj(x, y, z); ctx.save(); ctx.fillStyle = '#74c0fc'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(sx, sy + (lt - t0) * 90, 16, 24, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
function wifiIcon(x, y, s, bars = 3, col = '#ffffff', a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const r = s * (0.35 + i * 0.3); ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI * 0.75, -Math.PI * 0.25); ctx.lineWidth = s * 0.16; ctx.strokeStyle = '#111'; ctx.stroke(); ctx.lineWidth = s * 0.1; ctx.strokeStyle = i < bars ? col : 'rgba(150,150,150,0.5)'; ctx.stroke(); }
  ctx.beginPath(); ctx.arc(0, 0, s * 0.1, 0, 7); ctx.fillStyle = bars > 0 ? col : '#888'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#111'; ctx.stroke(); ctx.restore();
}
function debris(S, origin, dir, n = 18, col = '#e5e7eb', spread = 1, size = 0.3) {
  const r = rng(n * 7 + Math.round(origin.x * 13)); const ps = [];
  for (let i = 0; i < n; i++) { const s = size * (0.5 + r()); const b = box(s, s, s, lam(Array.isArray(col) ? col[i % col.length] : col), false, 0.03); b.visible = false; S.scene.add(b); ps.push({ b, v: V(dir.x * (2 + r() * 4) + (r() - .5) * 5 * spread, dir.y * (2 + r() * 4) + 2 + r() * 4, dir.z * (2 + r() * 4) + (r() - .5) * 5 * spread), rx: r() * 10, ry: r() * 10 }); }
  return (t) => ps.forEach(p => { if (t < 0) { p.b.visible = false; return; } p.b.visible = true; p.b.position.set(origin.x + p.v.x * t, Math.max(0.15, origin.y + p.v.y * t - 9.8 * t * t / 2), origin.z + p.v.z * t); p.b.rotation.set(p.rx * t, p.ry * t, 0); });
}

// ---------- dogs ----------
function dogFace(fur, expr, o = {}) {
  const k = ['dog', fur, expr, o.glasses, o.spots, o.brow].join('|'); if (faceCache[k]) return faceCache[k];
  const t = canvasTex(256, 256, (g) => {
    g.fillStyle = fur; g.fillRect(0, 0, 256, 256); g.lineCap = 'round';
    if (o.spots) { g.fillStyle = '#1f2937'; [[30, 40, 18], [220, 30, 14], [128, 30, 12], [24, 190, 16], [232, 200, 20], [200, 160, 9], [60, 230, 11]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y, r, r * 0.8, 0.4, 0, 7); g.fill(); }); }
    const big = expr === 'shock' ? 1.25 : 1, lid = (expr === 'flat' || expr === 'smug') ? 0.45 : 0;
    [[80, 112], [176, 112]].forEach(([x, y]) => {
      if (expr === 'happy') { g.strokeStyle = '#15151c'; g.lineWidth = 10; g.beginPath(); g.arc(x, y + 10, 20, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); return; }
      g.save(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, y, 25 * big, 28 * big, 0, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = '#15151c'; g.stroke(); g.clip();
      g.fillStyle = '#2b1606'; g.beginPath(); g.arc(x + 1, y + 4, 18 * big, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 8, y - 4, 6, 0, 7); g.fill();
      if (lid) { g.fillStyle = fur; g.fillRect(x - 40, y - 45, 80, 45 * lid + 18); g.strokeStyle = '#15151c'; g.lineWidth = 7; g.beginPath(); g.moveTo(x - 26, y - 26 + 45 * lid); g.lineTo(x + 26, y - 26 + 45 * lid); g.stroke(); }
      g.restore();
    });
    g.strokeStyle = o.brow || '#5b3410'; g.lineWidth = 14; const brow = (a, b, c, d) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); };
    if (expr === 'shock') { brow(54, 56, 102, 48); brow(154, 48, 202, 56); }
    else if (expr === 'flat' || expr === 'angry') { brow(54, 70, 102, 80); brow(202, 70, 154, 80); }
    else if (expr === 'worried') { brow(56, 78, 102, 64); brow(200, 78, 154, 64); }
    else if (expr === 'raised') { brow(54, 74, 102, 74); brow(154, 50, 202, 62); }
    else if (expr === 'happy') { brow(56, 62, 102, 56); brow(154, 56, 200, 62); }
    else { brow(56, 72, 102, 66); brow(154, 66, 200, 72); }
    if (o.glasses) { g.strokeStyle = '#111'; g.lineWidth = 10; g.strokeRect(46, 80, 68, 64); g.strokeRect(142, 80, 68, 64); g.beginPath(); g.moveTo(114, 104); g.lineTo(142, 104); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(54, 88, 14, 10); g.fillRect(150, 88, 14, 10); }
  });
  faceCache[k] = t; return t;
}
function makeDog(o = {}) {
  const fur = o.fur || '#e0a43a', ear = o.ear || '#b8741c', muz = o.muzzle || '#f3d39a';
  const c = makeChar({ skin: fur, shirt: o.shirt || fur, pants: o.pants || fur, shoes: o.paw || ear, belt: o.belt || o.shirt || fur, collar: o.shirt ? '#ffffff' : fur, bald: true, cap: o.cap, spk: o.spk || null, scale: o.scale, jacket: o.jacket, tie: o.tie, coat: o.coat });
  c.nose.visible = false;
  let expr = o.expr || 'neutral';
  const fo = { glasses: o.glasses, spots: o.spots, brow: o.brow };
  c.faceMat.map = dogFace(fur, expr, fo); c.faceMat.needsUpdate = true;
  const bull = o.breed === 'bulldog';
  const sn = box(bull ? 0.84 : 0.62, bull ? 0.4 : 0.34, bull ? 0.26 : 0.42, lam(muz), true, 0.04); sn.position.set(0, 0.36, bull ? 0.62 : 0.7); c.head.add(sn);
  const nz = box(bull ? 0.34 : 0.26, 0.16, 0.14, lam('#141414'), false, 0.03); nz.position.set(0, bull ? 0.5 : 0.48, bull ? 0.76 : 0.92); c.head.add(nz);
  const mouthIn = box(0.5, 0.2, 0.3, lam('#4a0f18'), false, 0); mouthIn.position.set(0, 0.14, bull ? 0.6 : 0.68); c.head.add(mouthIn);
  const jaw = new THREE.Group(); jaw.position.set(0, 0.17, 0.5); c.head.add(jaw);
  const lj = box(bull ? 0.78 : 0.56, 0.12, bull ? 0.32 : 0.4, lam(muz), false, 0.035); lj.position.set(0, -0.04, 0.2); jaw.add(lj);
  const tg = box(0.24, 0.05, 0.26, lam('#ff6b8b'), false, 0); tg.position.set(0, 0.04, 0.22); jaw.add(tg);
  if (bull) [-0.24, 0.24].forEach(x => { const th = box(0.1, 0.14, 0.08, lam('#ffffff'), false, 0.02); th.position.set(x, 0.07, 0.36); jaw.add(th); });
  const ears = [];
  [-1, 1].forEach(s => {
    const eg = new THREE.Group();
    if (bull) { eg.position.set(0.42 * s, 1.08, 0); const e = box(0.28, 0.26, 0.14, lam(ear), false, 0.035); e.position.y = 0.1; e.rotation.z = -0.4 * s; eg.add(e); }
    else if (o.ears === 'up') { eg.position.set(0.36 * s, 1.08, 0); const e = box(0.26, 0.42, 0.14, lam(ear), false, 0.035); e.position.y = 0.2; eg.add(e); }
    else { eg.position.set(0.6 * s, 1.0, -0.05); const e = box(0.18, 0.78, 0.5, lam(ear), false, 0.04); e.position.y = -0.36; eg.add(e); eg.rotation.z = 0.12 * s; }
    c.head.add(eg); ears.push(eg);
  });
  const tail = new THREE.Group(); tail.position.set(0, 1.4, -0.33); c.g.add(tail);
  const tb = box(0.2, 0.2, bull ? 0.35 : 0.85, lam(o.tailCol || ear), false, 0.035); tb.position.z = bull ? -0.15 : -0.4; tail.add(tb); tail.rotation.x = -0.6;
  if (!o.noCollar) { const cr = box(1.13, 0.16, 1.1, lam(o.collar || '#2563eb'), false, 0.035); cr.position.set(0, 2.55, 0); c.g.add(cr); const tag = box(0.2, 0.22, 0.06, lam('#facc15', { emissive: 0x554400 }), false, 0.02); tag.position.set(0, 2.38, 0.58); c.g.add(tag); }
  if (o.mirror) { const m = mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.06, 14), lam('#94a3b8'), 0.03); m.rotation.x = Math.PI / 2; m.position.set(0.28, 0.98, 0.56); c.head.add(m); const band = box(1.1, 0.1, 1.1, lam('#374151'), false, 0.02); band.position.y = 1.0; c.head.add(band); }
  if (o.steth) { const st = box(0.9, 0.08, 0.08, lam('#374151'), false, 0.02); st.position.set(0, 2.2, 0.36); c.g.add(st); const st2 = box(0.08, 0.6, 0.08, lam('#374151'), false, 0.02); st2.position.set(0.3, 1.9, 0.38); c.g.add(st2); const disc = box(0.2, 0.2, 0.1, lam('#9ca3af'), false, 0.02); disc.position.set(0.3, 1.55, 0.4); c.g.add(disc); }
  c.ears = ears; c.tail = tail; c.jaw = jaw; c.dog = true;
  c.setExpr = (e) => { if (e === expr) return; expr = e; c.faceMat.map = dogFace(fur, expr, fo); c.faceMat.needsUpdate = true; };
  c.setMouth = (op) => { jaw.rotation.x = op ? 0.5 : 0; };
  c.wag = (t, a = 0.7) => { tail.rotation.y = Math.sin(t * 16) * a; };
  c.flop = (t, a = 0.15) => { if (!bull && o.ears !== 'up') ears.forEach((e, i) => e.rotation.z = (i ? 1 : -1) * (0.12 + Math.abs(Math.sin(t * 9)) * a)); };
  return c;
}
const BISCUIT = { fur: '#e0a43a', ear: '#b8741c', muzzle: '#f3d39a', glasses: true, collar: '#2563eb', spk: 'b', expr: 'flat' };
const BULL = { fur: '#c8a17a', ear: '#7c5a3a', muzzle: '#efe3d0', breed: 'bulldog', cap: '#1d4ed8', collar: '#dc2626', expr: 'flat', brow: '#3b2a1a' };
const VET = { fur: '#e9edf2', ear: '#1f2937', muzzle: '#ffffff', spots: true, shirt: '#ffffff', pants: '#e2e8f0', coat: '#ffffff', mirror: true, steth: true, spk: 'v', expr: 'flat', brow: '#1f2937', collar: '#22c55e', noCollar: true, tailCol: '#f8fafc', glasses: false };
const DOGS = [
  { fur: '#8b5a2b', ear: '#5a3517', muzzle: '#c89b6d', collar: '#f43f5e' },
  { fur: '#2b2b2f', ear: '#111114', muzzle: '#6b6b72', collar: '#facc15', brow: '#c9a46b' },
  { fur: '#d1d5db', ear: '#6b7280', muzzle: '#f3f4f6', collar: '#a855f7', ears: 'up' },
  { fur: '#f5e6c8', ear: '#d6b98a', muzzle: '#fff8ea', collar: '#16a34a' },
  { fur: '#b45309', ear: '#7c2d12', muzzle: '#fdba74', collar: '#0ea5e9', ears: 'up' },
];
const GARY = { shirt: '#38bdf8', pants: '#475569', hair: '#7c4a1e', expr: 'smile', collar: '#0284c7', belt: '#334155', spk: 'g' };
const HUMANS = [
  { shirt: '#f97316', pants: '#1e3a8a', hair: '#111', expr: 'smile', skin: '#c68642' },
  { shirt: '#a855f7', pants: '#334155', hair: '#d97706', expr: 'smile', long: true, lashes: true },
  { shirt: '#22c55e', pants: '#78350f', hair: '#4b5563', expr: 'smile', skin: '#8d5a3b' },
  { shirt: '#ef4444', pants: '#111827', hair: '#fde68a', expr: 'smile', bun: true, lashes: true, skin: '#f1c27d' },
  { shirt: '#f8fafc', jacket: '#374151', tie: '#ef4444', pants: '#374151', hair: '#111', expr: 'smile', skin: '#e0ac69' },
];
function human(o, col = '#ef4444') { const c = makeChar(o); const cr = box(1.13, 0.16, 1.1, lam(col), false, 0.035); cr.position.set(0, 2.55, 0); c.g.add(cr); const tag = box(0.2, 0.22, 0.06, lam('#facc15', { emissive: 0x554400 }), false, 0.02); tag.position.set(0, 2.38, 0.58); c.g.add(tag); return c; }
function reporter(x, z, ry = 0) { const r = makeChar(REPORTER); micProp(r.armR); r.armR.rotation.x = -1.3; r.g.position.set(x, 0, z); r.g.rotation.y = ry; return r; }
function makeLeash(S, dog, hum, col = '#dc2626') {
  const m = lam(col); const segs = [];
  for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1, 6), m); s.castShadow = true; S.scene.add(s); segs.push(s); }
  return (sag = 0.5) => {
    S.scene.updateMatrixWorld(true);
    const a = dog.armR.localToWorld(V(0, -1.2, 0.12)), b = hum.g.localToWorld(V(0, 2.5, 0.6));
    const mid = a.clone().add(b).multiplyScalar(0.5); mid.y -= sag; const cp = mid.clone().multiplyScalar(2).sub(a.clone().add(b).multiplyScalar(0.5));
    const P = (t) => a.clone().multiplyScalar((1 - t) * (1 - t)).add(cp.clone().multiplyScalar(2 * (1 - t) * t)).add(b.clone().multiplyScalar(t * t));
    for (let i = 0; i < 5; i++) { const p0 = P(i / 5), p1 = P((i + 1) / 5); const d = p1.clone().sub(p0); const L = d.length(); segs[i].position.copy(p0).add(p1).multiplyScalar(0.5); segs[i].scale.set(1, L + 0.04, 1); segs[i].quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }
  };
}
function sitGround(c) { c.legL.rotation.x = c.legR.rotation.x = -1.5; c.g.position.y = -0.85; }
function seat(c) { c.legL.rotation.x = c.legR.rotation.x = -1.4; c.g.position.y = -0.35; }
function nugget() { const n = box(0.36, 0.26, 0.3, lam('#d4a24c'), false, 0.03); return n; }
function tree(S, x, z, s = 1) {
  const g = new THREE.Group(); const tr = box(0.6, 2.4, 0.6, lam('#7c4a1e')); tr.position.y = 1.2; g.add(tr);
  const l1 = box(2.8, 2.0, 2.8, lam('#2f9e44')); l1.position.y = 3.2; g.add(l1); const l2 = box(1.8, 1.3, 1.8, lam('#40c057')); l2.position.y = 4.6; g.add(l2);
  g.position.set(x, 0, z); g.scale.setScalar(s); S.scene.add(g); return g;
}
function hydrant(S, x, z) { const g = new THREE.Group(); const b = box(0.5, 0.9, 0.5, lam('#dc2626')); b.position.y = 0.45; g.add(b); const t = box(0.62, 0.18, 0.62, lam('#b91c1c'), false, 0.03); t.position.y = 0.95; g.add(t); const s = box(0.8, 0.16, 0.16, lam('#b91c1c'), false, 0.03); s.position.y = 0.6; g.add(s); g.position.set(x, 0, z); S.scene.add(g); return g; }
function lamp(S, x, z) { const p = box(0.18, 4.4, 0.18, lam('#374151'), true, 0.03); p.position.set(x, 2.2, z); S.scene.add(p); const h = box(0.9, 0.3, 0.5, lam('#374151'), false, 0.03); h.position.set(x + 0.3, 4.4, z); S.scene.add(h); }
function flowers(S, x, z, n = 5, seed = 2) { const r = rng(seed); for (let i = 0; i < n; i++) { const st = box(0.06, 0.4, 0.06, lam('#15803d'), false, 0); st.position.set(x + (r() - .5) * 1.4, 0.2, z + (r() - .5) * 0.6); S.scene.add(st); const f = box(0.22, 0.22, 0.22, lam(['#f472b6', '#facc15', '#f87171', '#c084fc'][i % 4]), false, 0.02); f.position.set(st.position.x, 0.45, st.position.z); S.scene.add(f); } }
function sidewalk(S) { const s = new THREE.Mesh(new THREE.PlaneGeometry(600, 2.8), lam('#cbd5e1')); s.rotation.x = -Math.PI / 2; s.position.set(0, 0.025, 1.6); s.receiveShadow = true; S.scene.add(s); for (let x = -120; x < 120; x += 2.5) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 2.8), lam('#94a3b8')); l.rotation.x = -Math.PI / 2; l.position.set(x, 0.03, 1.6); S.scene.add(l); } }
function streetBg(S, seed = 5) { sidewalk(S); town(S, { rows: [[-6, 7], [-16, 6]], minF: 1, maxF: 3, seed }); tree(S, -7, -1.2, 0.8); tree(S, 8, -1.2, 0.8); lamp(S, -11, 3.1); lamp(S, 13, 3.1); hydrant(S, 4.5, 2.7); flowers(S, -3, -0.4, 6, seed); cloud(S, -15, 28, -70, 1.4); cloud(S, 22, 34, -90, 1.2); }
function bench(S, x, z, ry = 0) { const g = new THREE.Group(); const st = box(3.2, 0.2, 1.0, lam('#a16207')); st.position.y = 1.0; g.add(st); const bk = box(3.2, 0.9, 0.18, lam('#a16207')); bk.position.set(0, 1.6, -0.45); g.add(bk); [-1.4, 1.4].forEach(xx => { const l = box(0.2, 1.0, 0.9, lam('#374151'), false, 0.03); l.position.set(xx, 0.5, 0); g.add(l); }); g.position.set(x, 0, z); g.rotation.y = ry; S.scene.add(g); return g; }
function fence(S, x0, x1, z) { const m = lam('#f1e3c8'); for (let x = x0; x <= x1; x += 1.4) { const p = box(0.2, 1.3, 0.2, m, true, 0.03); p.position.set(x, 0.65, z); S.scene.add(p); } [0.45, 1.0].forEach(y => { const r = box(x1 - x0 + 0.3, 0.14, 0.12, m, false, 0.03); r.position.set((x0 + x1) / 2, y, z); S.scene.add(r); }); }
function park(S, seed = 3) { tree(S, -9, -6, 1.1); tree(S, 10, -7, 1.2); tree(S, -2, -11, 1.0); tree(S, 15, -2, 0.9); fence(S, -16, 16, -13); town(S, { rows: [[-26, 7]], minF: 1, maxF: 3, seed }); cloud(S, -10, 30, -80, 1.4); cloud(S, 25, 34, -90, 1.2); flowers(S, 4, -4, 8, seed); }
function newspaper(c, arm = 'L') { const p = box(1.0, 0.7, 0.06, lam('#f1f5f9'), false, 0.03); const tx = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.5), new THREE.MeshBasicMaterial({ map: canvasTex(128, 80, g => { g.fillStyle = '#f1f5f9'; g.fillRect(0, 0, 128, 80); g.fillStyle = '#334155'; for (let i = 0; i < 6; i++) g.fillRect(8, 8 + i * 12, i ? 112 : 70, i ? 5 : 9); }) })); tx.position.z = 0.04; p.add(tx); return p; }
function ball() { return mesh(new THREE.SphereGeometry(0.28, 14, 10), lam('#facc15'), 0.03); }
function phoneObj() {
  const g = new THREE.Group(); const b = box(0.5, 0.86, 0.08, lam('#1f2937'), false, 0.03); g.add(b);
  const scr = { bars: 3 }; const cv = document.createElement('canvas'); cv.width = 128; cv.height = 220; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const draw = (bars) => { const c2 = cv.getContext('2d'); c2.fillStyle = bars > 0 ? '#1d4ed8' : '#111827'; c2.fillRect(0, 0, 128, 220); c2.lineCap = 'round'; for (let i = 0; i < 3; i++) { c2.beginPath(); c2.arc(64, 140, 22 + i * 22, -Math.PI * 0.75, -Math.PI * 0.25); c2.lineWidth = 11; c2.strokeStyle = i < bars ? '#ffffff' : 'rgba(255,255,255,0.18)'; c2.stroke(); } c2.beginPath(); c2.arc(64, 140, 9, 0, 7); c2.fillStyle = bars > 0 ? '#fff' : '#555'; c2.fill(); if (bars === 0) { c2.strokeStyle = '#ef4444'; c2.lineWidth = 10; c2.beginPath(); c2.moveTo(24, 70); c2.lineTo(104, 160); c2.stroke(); } tx.needsUpdate = true; };
  draw(3); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.76), new THREE.MeshBasicMaterial({ map: tx })); s.position.z = 0.045; g.add(s);
  g.setBars = (n) => { if (n !== scr.bars) { scr.bars = n; draw(n); } }; return g;
}
function router() {
  const g = new THREE.Group(); const b = box(1.5, 0.38, 0.95, lam('#111827')); b.position.y = 0.19; g.add(b);
  const ants = [-0.55, 0.55].map(x => { const a = box(0.1, 1.0, 0.1, lam('#111827'), false, 0.03); a.position.set(x, 0.85, -0.35); g.add(a); return a; });
  const lights = []; for (let i = 0; i < 5; i++) { const l = box(0.1, 0.08, 0.04, new THREE.MeshBasicMaterial({ color: 0x22ff66 }), false, 0); l.position.set(-0.5 + i * 0.2, 0.26, 0.49); g.add(l); lights.push(l); }
  const sw = new THREE.Group(); sw.position.set(0.58, 0.19, 0.48); const sb = box(0.18, 0.22, 0.08, lam('#ef4444'), false, 0.02); sw.add(sb); g.add(sw);
  g.lights = lights; g.sw = sw; g.setOn = (on, t = 0) => lights.forEach((l, i) => l.material.color.set(on ? ((Math.sin(t * 20 + i * 3) > -0.3) ? 0x22ff66 : 0x0b5520) : 0x222222)); return g;
}
function wifiWaves(lt, x, y, z, k = 1) { const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; for (let i = 0; i < 3; i++) { const ph = ((lt * 1.2 + i / 3) % 1); wifiIcon(sx, sy, 60 * k * (0.6 + ph * 1.2), 3, '#7dd3fc', 1 - ph); } }
function makeBus() {
  const g = new THREE.Group(); const bm = lam('#2563eb');
  const lower = box(13, 1.8, 3.2, bm); lower.position.y = 1.5; g.add(lower);
  const stripe = box(13.04, 0.3, 3.24, lam('#facc15'), false, 0); stripe.position.y = 2.0; g.add(stripe);
  const roof = box(13, 0.35, 3.2, lam('#1d4ed8')); roof.position.y = 4.55; g.add(roof);
  for (let x = -6.35; x <= 6.4; x += 2.1) [-1.52, 1.52].forEach(z => { const p = box(0.22, 2.0, 0.16, bm, false, 0.03); p.position.set(x, 3.4, z); g.add(p); });
  [-1.45, 1.45].forEach(z => { const p = box(0.24, 2.0, 0.24, bm, false, 0.03); p.position.set(6.4, 3.4, z); g.add(p); const q = p.clone(); q.position.x = -6.4; g.add(q); });
  const back = box(0.2, 2.0, 3.2, bm); back.position.set(-6.4, 3.4, 0); g.add(back);
  const sign = labelBox(2.6, 0.45, 0.1, ['LINE 9'], '#111827', '#fde047', 150); sign.position.set(6.52, 4.0, 0); sign.rotation.y = Math.PI / 2; g.add(sign);
  const floor = box(12.6, 0.1, 3.0, lam('#475569'), false, 0); floor.position.y = 0.9; g.add(floor);
  const wheels = []; [[-4.2, 1.5], [-4.2, -1.5], [4.2, 1.5], [4.2, -1.5]].forEach(([x, z]) => { const w = new THREE.Group(); w.position.set(x, 0.65, z); const t = mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.45, 14), lam('#1f1f24'), 0.04); t.rotation.x = Math.PI / 2; w.add(t); const hub = box(0.6, 0.16, 0.5, lam('#d1d5db'), false, 0); w.add(hub); g.add(w); wheels.push(w); });
  [-1, 1].forEach(s => { const l = box(0.1, 0.35, 0.6, lam('#fef08a', { emissive: 0x887700 }), false, 0.02); l.position.set(6.55, 1.2, 1.1 * s); g.add(l); });
  const wheel = box(0.7, 0.7, 0.1, lam('#111'), false, 0.03); wheel.position.set(5.6, 3.2, 0.8); wheel.rotation.y = Math.PI / 2; wheel.rotation.x = 0.0; g.add(wheel);
  g.spin = (a) => wheels.forEach(w => w.rotation.z = -a); g.wheel = wheel; return g;
}
function busLoad(S, bus, o = {}) { // driver + passengers (local coords)
  const d = makeDog({ ...BULL, spk: null }); seat(d); d.g.position.set(5.0, 0.3, 0.8); d.g.rotation.y = Math.PI / 2; bus.add(d.g);
  d.armL.rotation.x = d.armR.rotation.x = -1.2;
  const ps = []; const r = rng(7);
  for (let i = 0; i < 5; i++) { const h = human(HUMANS[i % 5], ['#ef4444', '#a855f7', '#16a34a', '#f59e0b', '#0ea5e9'][i]); seat(h); h.g.position.set(3.0 - i * 2.1, 0.55, 1.0); h.g.rotation.y = Math.PI / 2 - 0.9; bus.add(h.g); ps.push(h); }
  for (let i = 0; i < 4; i++) { const h = human(HUMANS[(i + 2) % 5], '#ef4444'); seat(h); h.g.position.set(2.0 - i * 2.1, 0.55, -0.8); h.g.rotation.y = Math.PI / 2; bus.add(h.g); ps.push(h); }
  return { d, ps };
}
function clinicRoom(S, o = {}) {
  room(S, 14, 12, 6.5, o.wall || '#d1fae5', '#94a3b8', { light: 22 });
  const poster = labelBox(2.6, 3.2, 0.1, ['GOOD', 'HUMAN', 'CHART'], '#ffffff', '#0f766e', 64); poster.position.set(-4.2, 3.6, -5.85); S.scene.add(poster);
  const sign = labelBox(4.6, 1.0, 0.12, ['DR. SPOTS'], '#0f766e', '#ffffff', 80); sign.position.set(2.2, 5.2, -5.85); S.scene.add(sign);
  const cab = box(2.6, 2.6, 1.0, lam('#e2e8f0')); cab.position.set(5.2, 1.3, -5.2); S.scene.add(cab);
  const shelf = box(2.4, 0.2, 1.0, lam('#a16207'), false, 0.03); shelf.position.set(2.5, 2.8, -5.4); S.scene.add(shelf);
  const rt = router(); rt.position.set(2.5, 2.9, -5.3); S.scene.add(rt);
  const jar = box(0.6, 0.8, 0.6, lam('#fde68a')); jar.position.set(4.6, 2.98, -5.2); S.scene.add(jar);
  const table = box(4.0, 1.4, 1.8, lam('#cbd5e1')); table.position.set(0, 0.7, -1.4); S.scene.add(table);
  const pad = box(4.0, 0.2, 1.8, lam('#5eead4'), false, 0.03); pad.position.set(0, 1.5, -1.4); S.scene.add(pad);
  const plant = box(0.9, 2.0, 0.9, lam('#2f9e44')); plant.position.set(-6, 1.0, -4.6); S.scene.add(plant);
  return { rt };
}

// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    streetBg(S, 6); const pairs = [];
    [[-8, 1.6, 0], [0.5, 1.0, 1], [-15, 1.9, 2]].forEach(([x, z, i]) => { const h = human(i === 1 ? GARY : HUMANS[i], '#ef4444'); const d = makeDog(i === 1 ? BISCUIT : DOGS[i]); [h, d].forEach(c => { c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); }); const L = makeLeash(S, d, h); pairs.push({ h, d, x, z, L }); });
    return (lt, d) => { pairs.forEach((p, i) => { const x = p.x + lt * 1.8; p.d.g.position.set(x, 0, p.z); p.h.g.position.set(x + 2.3, 0, p.z); p.d.walk(lt + i, 0.5); p.h.walk(lt + i + 0.3, 0.6); p.d.armR.rotation.x = -0.8; p.d.wag(lt); p.L(0.35); }); const pp = ease(clamp(lt / d)); look(lerp(-4, 0.6, pp), lerp(11, 3.6, pp), lerp(28, 10, pp), lerp(-2, 1.5, pp), lerp(3, 2.0, pp), 1.2); };
  },
  leashClose(S) {
    streetBg(S, 6); const h = human(GARY); const d = makeDog(BISCUIT); [h, d].forEach(c => { c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); }); const L = makeLeash(S, d, h);
    return (lt, dd) => { const x = -1 + lt * 1.8; d.g.position.set(x, 0, 1.4); h.g.position.set(x + 2.4, 0, 1.4); d.walk(lt, 0.5); h.walk(lt + 0.3, 0.6); d.armR.rotation.x = -0.8; d.wag(lt); d.flop(lt); h.head.rotation.y = lt > 0.6 ? -0.9 : 0; h.setExpr(lt > 0.6 ? 'smile' : 'neutral'); L(0.3); look(x + 1.2 + lt * 0.3, 3.0, 11.2 - lt * 0.9, x + 1.2, 2.0, 1.4); };
  },
  parkMany(S) {
    park(S, 8); const pairs = [];
    [[-6, 1.5, 0, 1], [4, -2.5, 3, -1], [-10, -5, 4, 1]].forEach(([x, z, i, dir]) => { const h = human(HUMANS[i], '#f43f5e'); const d = makeDog(DOGS[i]); [h, d].forEach(c => { c.g.rotation.y = dir * Math.PI / 2; S.scene.add(c.g); }); pairs.push({ h, d, x, z, dir, L: makeLeash(S, d, h) }); });
    const thrower = makeDog(DOGS[1]); thrower.g.position.set(5, 0, 2.5); thrower.g.rotation.y = -0.6; S.scene.add(thrower.g);
    const runner = makeChar(HUMANS[2]); runner.g.rotation.y = -Math.PI / 2 - 0.3; S.scene.add(runner.g);
    const b = ball(); S.scene.add(b);
    return (lt, d) => {
      pairs.forEach((p, i) => { const x = p.x + p.dir * lt * 1.8; p.d.g.position.set(x, 0, p.z); p.h.g.position.set(x + p.dir * 2.3, 0, p.z); p.d.walk(lt + i, 0.5); p.h.walk(lt + i, 0.6); p.d.armR.rotation.x = -0.8; p.d.wag(lt); p.L(0.35); });
      const tb = clamp(lt / 0.4); thrower.armR.rotation.x = lt < 0.4 ? -2.8 * tb : lerp(-2.8, -0.6, clamp((lt - 0.4) / 0.2)); thrower.wag(lt);
      const bt = Math.max(0, lt - 0.4); b.position.set(5 - bt * 6, 3.4 + bt * 4 - 4.9 * bt * bt, 2.5 - bt * 1.2); if (b.position.y < 0.3) b.position.y = 0.3;
      runner.g.position.set(1 - lt * 4.2, 0, 3.2 - lt * 0.9); runner.walk(lt * 1.6, 0.9); runner.setExpr('smile'); runner.armL.rotation.x = -2.5;
      const a = lerp(0.35, -0.2, ease(lt / d)); look(Math.sin(a) * 14, 4.2, Math.cos(a) * 14 + 1, 0, 2.0, 0);
    };
  },
  witnessShout(S) {
    streetBg(S, 9); const w = makeChar(WITNESS); w.g.position.set(0, 0, 1.6); S.scene.add(w.g);
    const np = newspaper(); np.position.set(0, -1.2, 0.4); w.armL.add(np); w.armL.rotation.x = -1.2;
    const h = human(HUMANS[1]); const d = makeDog(DOGS[3]); [h, d].forEach(c => { c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); }); const L = makeLeash(S, d, h);
    return (lt) => {
      const x = -7 + lt * 2.0; d.g.position.set(x, 0, -0.8); h.g.position.set(x + 2.3, 0, -0.8); d.walk(lt, 0.5); h.walk(lt, 0.6); d.armR.rotation.x = -0.8; L(0.35);
      const T = 0.25; if (lt < T) { w.setExpr('neutral'); w.head.rotation.y = -0.5; } else { w.setExpr('shock'); w.head.rotation.y = lerp(-0.5, 0, clamp((lt - T) / 0.1)); w.armR.rotation.x = -2.8; w.armR.rotation.z = Math.sin(lt * 14) * 0.25; w.armL.rotation.x = -0.4; np.position.y = -1.2 - Math.min(2, (lt - T) * 6); w.g.position.y = lt < T + 0.2 ? back((lt - T) / 0.2) * 0.15 : Math.max(0, 0.15 - (lt - T - 0.2) * 0.1); }
      look(0.4, 3.1, lerp(7.5, 5.2, easeOut(clamp(lt / 1.2))) + 1.6, 0, 2.9, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt);
    };
  },
  biscuitIntro(S) {
    streetBg(S, 12);
    const hs = makeHouse({ wall: '#fde68a', roof: '#9d0208', floors: 2 }); hs.g.position.set(0, 0, -2.6); S.scene.add(hs.g);
    const mb = labelBox(1.6, 0.6, 0.15, ['BISCUIT'], '#2563eb', '#ffffff', 90); mb.position.set(3.4, 1.4, 1.0); S.scene.add(mb); const mp = box(0.15, 1.1, 0.15, lam('#374151'), false, 0.03); mp.position.set(3.4, 0.55, 1.0); S.scene.add(mp);
    const d = makeDog(BISCUIT); d.g.position.set(-1.4, 0, 1.6); d.g.rotation.y = 0.5; S.scene.add(d.g);
    const h = human(GARY); h.g.position.set(1.0, 0, 1.0); h.g.rotation.y = -0.4; S.scene.add(h.g); const L = makeLeash(S, d, h);
    return (lt, dd) => {
      const j = Math.abs(Math.sin(lt * 7)); h.g.position.y = j * 0.7; const sq = 1 - (1 - j) * 0.25 * (j < 0.25 ? 1 : 0); h.g.scale.set(2 - sq, sq, 2 - sq); h.armL.rotation.x = -2.6 + j * 0.4; h.armR.rotation.x = -2.6 + j * 0.4; h.setExpr('smile');
      d.armR.rotation.x = -1.0; d.wag(lt, 0.2); d.head.rotation.y = Math.sin(lt * 1.5) * 0.1; L(0.25);
      const a = lerp(-0.35, 0.25, ease(lt / dd)); look(Math.sin(a) * 9.5, 3.0, 1.4 + Math.cos(a) * 9.5, 0, 2.4, 1.2);
    };
  },
  walkTrack(S) {
    streetBg(S, 14); const h = human(GARY); const d = makeDog(BISCUIT); [h, d].forEach(c => { c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); }); const L = makeLeash(S, d, h);
    return (lt) => { const x = -1 + lt * 1.8; d.g.position.set(x, 0, 1.4); h.g.position.set(x + 2.4, 0, 1.4); d.walk(lt, 0.5); d.armR.rotation.x = -0.8; d.wag(lt); d.flop(lt);
      if (lt > 0.5 && lt < 1.0) { h.g.position.x = 4.3; h.head.rotation.x = 0.6; h.g.rotation.y = Math.PI / 2 + 0.4; h.legL.rotation.x = h.legR.rotation.x = 0; d.g.position.x = 2; } else if (lt >= 1.0) { h.g.position.x = 4.3 + (lt - 1) * 1.8; h.walk(lt, 0.6); h.head.rotation.x = 0; h.g.rotation.y = Math.PI / 2; d.g.position.x = 2 + (lt - 1) * 1.8; } else { h.walk(lt, 0.6); }
      L(0.35); look(x + 2.4, 3.2, 10.5, x + 2.4, 1.8, 1.4); };
  },
  sitGag(S) {
    streetBg(S, 14); const d = makeDog(BISCUIT); d.g.position.set(-1.2, 0, 1.6); d.g.rotation.y = 1.1; S.scene.add(d.g);
    const h = human(GARY); h.g.position.set(1.4, 0, 1.6); h.g.rotation.y = -1.1; S.scene.add(h.g); const L = makeLeash(S, d, h);
    const n = nugget(); n.position.set(0, -1.25, 0.3); d.armL.add(n); n.visible = false;
    return (lt, dd) => {
      const T = 0.35; if (lt > T) { const k = clamp((lt - T) / 0.15); h.legL.rotation.x = h.legR.rotation.x = -1.5 * k; h.g.position.y = -0.85 * k; const sq = lt < T + 0.3 ? Math.sin((lt - T) / 0.3 * Math.PI) * 0.15 : 0; h.g.scale.set(1 + sq, 1 - sq, 1 + sq); h.setExpr('smile'); }
      d.armR.rotation.x = -0.6; const nk = clamp((lt - 0.9) / 0.3); n.visible = lt > 0.9; d.armL.rotation.x = lt < 0.9 ? lerp(0, -2.4, clamp(lt / 0.3)) * (lt < 0.6 ? 1 : 0) : -1.4 * easeOut(nk); d.armL.rotation.z = 0;
      d.wag(lt, 0.3); L(0.5);
      look(lerp(-0.5, 0.4, ease(lt / dd)), 3.6, 11.0 - lt * 0.5, 0, 1.9, 1.6, lt > T && lt < T + 0.15 ? 0.05 : 0, lt);
    };
  },
  garyEats(S) {
    streetBg(S, 14); const h = human(GARY); sitGround(h); h.g.position.set(0.6, -0.85, 1.6); h.g.rotation.y = -0.5; S.scene.add(h.g);
    const d = makeDog(BISCUIT); d.g.position.set(-1.8, 0, 1.9); d.g.rotation.y = 0.9; S.scene.add(d.g);
    const n = nugget(); S.scene.add(n);
    post = (lt) => { if (lt > 0.55) { sparkleAt([[0.9, 3.4, 2.3], [0.1, 3.9, 2.0], [1.3, 2.7, 2.1]], lt, 1.1); for (let i = 0; i < 3; i++) { const [x, y] = proj(0.6 + (i - 1) * 0.6, 3.6 + ((lt - 0.55) * 1.2 + i * 0.3) % 1.4, 1.6); heart(x, y, 34, 1); } } };
    return (lt, dd) => {
      const T = 0.5; const k = clamp(lt / T); n.position.set(lerp(-0.6, 0.75, k), 3.0 + Math.sin(k * Math.PI) * 0.8, lerp(2.4, 2.1, k)); n.rotation.set(lt * 8, lt * 5, 0); n.visible = lt < T;
      h.setMouth(lt > T - 0.15 && lt < T + 0.05 ? true : (lt > T + 0.3 && Math.sin(lt * 26) > 0)); h.setExpr(lt > T ? 'smile' : 'neutral'); h.head.rotation.x = lt < T ? -0.25 : -0.1;
      d.armL.rotation.x = lt > T + 0.2 ? -2.2 + Math.sin(lt * 14) * 0.25 : -1.2; d.armL.rotation.z = -0.4; d.wag(lt); d.setExpr(lt > T + 0.4 ? 'neutral' : 'flat');
      look(lerp(1.4, 0.6, ease(lt / dd)), 3.0, lerp(9.0, 8.0, ease(lt / dd)), -0.4, 2.0, 1.6);
    };
  },
  reporterNormal(S) {
    streetBg(S, 6); const r = reporter(0, 9.0); S.scene.add(r.g);
    const h = human(GARY); const d = makeDog(BISCUIT); [h, d].forEach(c => { c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); }); const L = makeLeash(S, d, h);
    const run = makeChar(HUMANS[0]); run.g.rotation.y = -Math.PI / 2; S.scene.add(run.g); const b = ball(); S.scene.add(b);
    return (lt, dd) => {
      const x = -8 + lt * 1.8; d.g.position.set(x, 0, 1.4); h.g.position.set(x + 2.3, 0, 1.4); d.walk(lt, 0.5); h.walk(lt, 0.6); d.armR.rotation.x = -0.8; d.wag(lt); L(0.35);
      run.g.position.set(9 - lt * 5.5, 0, -0.2); run.walk(lt * 1.6, 0.9); run.armL.rotation.x = -2.6; run.setExpr('smile');
      b.position.set(7 - lt * 6, 0.4 + Math.abs(Math.sin(lt * 4)) * 1.5, -0.4);
      r.head.rotation.y = lt > 2.3 ? -0.4 : 0; r.armL.rotation.x = Math.sin(lt * 3) * 0.15;
      look(0.5, 3.2, 9.0 + lerp(6.2, 4.8, ease(lt / dd)), 0, 2.8, 7.0, lt > 2.3 && lt < 2.5 ? 0.04 : 0, lt);
    };
  },
  witnessReact(S) {
    streetBg(S, 9); const w = makeChar({ ...WITNESS, expr: 'flat' }); w.g.position.set(0, 0, 1.6); S.scene.add(w.g);
    post = (lt) => sweat(lt, 0.7, 3.7, 2.2, 0.4);
    return (lt) => { w.head.rotation.y = lerp(-0.6, 0.1, ease(clamp(lt / 0.8))); w.setExpr(lt > 0.8 ? 'flat' : 'worried'); look(0.2, 3.1, 6.6 - lt * 0.4, 0, 2.9, 1.6); };
  },
  fetchGag(S) {
    park(S, 4); const bn = bench(S, -2.5, -1.5, 0.3);
    const d = makeDog(DOGS[0]); seat(d); d.g.position.set(-2.5, 0.65, -1.3); d.g.rotation.y = 0.3; S.scene.add(d.g);
    const d2 = makeDog({ ...DOGS[2] }); seat(d2); d2.g.position.set(-1.0, 0.65, -0.9); d2.g.rotation.y = 0.3; S.scene.add(d2.g); const np = newspaper(); np.position.set(0, -1.1, 0.5); d2.armL.add(np); d2.armL.rotation.x = -1.3; d2.armR.rotation.x = -1.3;
    const stick = box(1.2, 0.14, 0.14, lam('#7c4a1e'), false, 0.03); S.scene.add(stick);
    const h = makeChar(HUMANS[4]); S.scene.add(h.g);
    return (lt, dd) => {
      const T = 0.35; d.armR.rotation.x = lt < T ? -2.9 * (lt / T) : lerp(-2.9, -1.0, clamp((lt - T) / 0.2)); d.wag(lt, 0.4);
      const st = Math.max(0, lt - T); stick.position.set(-2.2 + st * 6.0, 3.6 + st * 5 - 4.9 * st * st, -1.0 + st * 2.0); stick.rotation.z = st * 10; stick.visible = lt < T + 1.1;
      const hx = -4 + lt * 6.2; h.g.position.set(hx, lt > 1.0 ? Math.max(0, Math.sin((lt - 1.0) * 5) * 0.9) : 0, 2.5); h.g.rotation.y = Math.PI / 2; h.walk(lt * 1.6, 1.0); h.armR.rotation.x = -2.8; h.setExpr('smile');
      d2.head.rotation.y = lerp(0, 0.5, clamp(lt / 1.2)); d2.setExpr('flat');
      look(lerp(-1, 3, ease(lt / dd)), 3.3, 12.5, lerp(-0.5, 2.5, ease(lt / dd)), 2.0, 0);
    };
  },
  busArrive(S) {
    streetBg(S, 21); const stop = labelBox(1.2, 1.2, 0.1, ['BUS'], '#16a34a', '#fff', 150); stop.position.set(6, 3.6, 2.9); S.scene.add(stop); const sp = box(0.15, 3.0, 0.15, lam('#374151'), false, 0.03); sp.position.set(6, 1.5, 2.9); S.scene.add(sp);
    const bus = makeBus(); S.scene.add(bus); busLoad(S, bus);
    const people = []; for (let i = 0; i < 2; i++) { const h = human(HUMANS[i + 2]); h.g.position.set(4.5 + i * 2.2, 0, 1.6); h.g.rotation.y = Math.PI; S.scene.add(h.g); people.push(h); }
    return (lt, dd) => {
      const T = 1.4; const k = easeOut(clamp(lt / T)); const x = lerp(-30, 1.5, k); bus.position.set(x, 0, 6.5); bus.spin(x * 1.5); bus.rotation.z = lt > T && lt < T + 0.3 ? -Math.sin((lt - T) / 0.3 * Math.PI) * 0.03 : 0;
      people.forEach((p, i) => { p.head.rotation.y = lerp(0.6, -0.2, clamp(lt / 1.3)); });
      look(lerp(12, 10, ease(lt / dd)), 1.3, 17, 1, 3.0, 5.5, lt > T && lt < T + 0.25 ? 0.05 : 0, lt);
    };
  },
  busDriverClose(S) {
    streetBg(S, 21); const bus = makeBus(); bus.position.set(0, 0, 6.5); S.scene.add(bus); const { d, ps } = busLoad(S, bus);
    return (lt, dd) => { bus.wheel.rotation.z = Math.sin(lt * 2.5) * 0.6; d.armL.rotation.x = -0.5 + Math.sin(lt * 2.5) * 0.15; d.armR.rotation.x = -1.2 - Math.sin(lt * 2.5) * 0.15; d.head.rotation.y = lt > 0.9 ? -lerp(0, 1.4, clamp((lt - 0.9) / 0.2)) : 0; d.setExpr(lt > 1.0 ? 'flat' : 'neutral'); ps.forEach((p, i) => p.head.rotation.y = Math.sin(lt * 3 + i) * 0.2);
      look(6.2 - lt * 0.4, 4.0, 13.6 - lt * 0.5, 4.6, 3.2, 7.2); };
  },
  busWindows(S) {
    streetBg(S, 25); const bus = makeBus(); S.scene.add(bus); const { d, ps } = busLoad(S, bus);
    ps.slice(0, 5).forEach(p => { p.g.position.z = 1.45; p.g.rotation.y = 0; });
    return (lt, dd) => { const x = -4 + lt * 9; bus.position.set(x, Math.sin(lt * 25) * 0.03, 6.5); bus.spin(lt * 14);
      ps.slice(0, 5).forEach((p, i) => { p.head.rotation.z = Math.sin(lt * 18 + i) * 0.12; p.head.rotation.x = -0.25; p.setExpr('smile'); p.setMouth(Math.sin(lt * 10 + i) > 0); p.armL.rotation.z = -1.6 - Math.sin(lt * 20 + i) * 0.3; });
      look(x - 1, 3.9, 19, x - 1, 3.2, 6.5, 0.02, lt); };
  },
  witnessBus(S) {
    streetBg(S, 9); const w = makeChar({ ...WITNESS, expr: 'shock' }); w.g.position.set(0, 0, 1.8); S.scene.add(w.g);
    const stop = labelBox(1.2, 1.2, 0.1, ['BUS'], '#16a34a', '#fff', 150); stop.position.set(-2.2, 3.6, 1.2); S.scene.add(stop); const sp = box(0.15, 3.0, 0.15, lam('#374151'), false, 0.03); sp.position.set(-2.2, 1.5, 1.2); S.scene.add(sp);
    return (lt) => { const T = 0.2; w.armL.rotation.x = 0; w.armR.rotation.x = 0; w.armL.rotation.z = lt > T ? -1.8 + Math.sin(lt * 9) * 0.2 : -0.1; w.armR.rotation.z = lt > T ? 1.8 - Math.sin(lt * 9) * 0.2 : 0.1; w.setExpr(lt < 0.9 ? 'shock' : 'angry'); w.head.rotation.y = Math.sin(lt * 4) * 0.12;
      look(0.3, 3.0, lerp(8.6, 6.4, easeOut(clamp(lt / 1.8))), 0, 2.8, 1.8, lt > T && lt < T + 0.35 ? 0.06 : 0, lt); };
  },
  busPass(S) {
    streetBg(S, 9); const w = makeChar({ ...WITNESS, expr: 'shock' }); w.g.position.set(0, 0, 1.8); S.scene.add(w.g);
    const bus = makeBus(); S.scene.add(bus); busLoad(S, bus);
    const papers = []; const r = rng(3); for (let i = 0; i < 12; i++) { const p = box(0.45, 0.02, 0.6, lam('#f8f9fa'), false, 0.02); S.scene.add(p); papers.push({ p, vx: 3 + r() * 5, vy: 1 + r() * 3, s: r() * 8, z: (r() - .5) * 2 }); }
    return (lt) => { const x = -26 + lt * 26; bus.position.set(x, 0, 6.5); bus.spin(lt * 30); const pass = clamp((lt - 0.8) / 0.4);
      w.g.rotation.y = lt > 1.0 ? (lt - 1.0) * 14 : 0; w.g.rotation.z = lt > 1.0 ? Math.sin(lt * 10) * 0.08 : 0;
      papers.forEach(o => { const t = lt - 0.95; if (t < 0) { o.p.position.set(-1, 0.05, 3.5 + o.z); return; } o.p.position.set(-1 + o.vx * t, Math.max(0.05, 0.05 + o.vy * t * 1.6 - 1.0 * t * t), 3.5 + o.z + Math.sin(t * 3 + o.s)); o.p.rotation.set(t * o.s, t * 3, t * 2); });
      look(2.5, 1.4, 16, 0, 2.6, 3, pass > 0 && pass < 1 ? 0.06 : 0, lt); };
  },
  humanPark(S) {
    park(S, 11); const sg = labelBox(4.6, 1.2, 0.2, ['HUMAN PARK'], '#16a34a', '#ffffff', 90); sg.position.set(-5.5, 3.2, -3); S.scene.add(sg); const p1 = box(0.2, 2.6, 0.2, lam('#7c4a1e'), false, 0.03); p1.position.set(-5.5, 1.3, -3.15); S.scene.add(p1);
    bench(S, 4.5, -2.5, -0.4);
    const ds = [0, 3].map((k, i) => { const d = makeDog(DOGS[k]); seat(d); d.g.position.set(3.8 + i * 1.4, 0.65, -2.4 + i * 0.5); d.g.rotation.y = -0.4; S.scene.add(d.g); return d; });
    const np = newspaper(); np.position.set(0, -1.1, 0.5); ds[1].armL.add(np); ds[1].armL.rotation.x = -1.3; ds[1].armR.rotation.x = -1.3;
    const hs = [0, 1, 2, 3].map(i => { const h = human(HUMANS[i], ['#ef4444', '#a855f7', '#16a34a', '#f59e0b'][i]); S.scene.add(h.g); return h; });
    const balls = [0, 1].map(() => { const b = ball(); S.scene.add(b); return b; });
    return (lt, dd) => {
      hs.forEach((h, i) => { const a = lt * 1.6 + i * 1.6; const rr = 3.2 + i * 0.4; h.g.position.set(-1 + Math.cos(a) * rr, Math.abs(Math.sin(lt * 9 + i)) * 0.25, Math.sin(a) * rr * 0.6); h.g.rotation.y = -a; h.walk(lt * 1.5 + i, 0.8); h.armL.rotation.x = -2.6; h.setExpr('smile'); });
      balls.forEach((b, i) => b.position.set(-1 + Math.cos(lt * 1.6 + i * 3.2 + 0.4) * 3.4, 0.4 + Math.abs(Math.sin(lt * 5 + i)) * 1.4, Math.sin(lt * 1.6 + i * 3.2 + 0.4) * 2.0));
      ds[0].wag(lt, 0.5); ds[0].head.rotation.y = Math.sin(lt * 2) * 0.3; ds[0].armR.rotation.x = -0.8; ds[1].setExpr('flat');
      look(lerp(-5, 3, ease(lt / dd)), 5.2, 13, 0, 1.5, -1);
    };
  },
  garyStrange(S) {
    room(S, 14, 12, 6.5, '#e0e7ff', '#a16207', { light: 20 });
    const sofa = box(4, 1.2, 1.4, lam('#7c3aed')); sofa.position.set(-3, 0.6, -4.4); S.scene.add(sofa); const sb = box(4, 1.2, 0.4, lam('#6d28d9')); sb.position.set(-3, 1.6, -5.0); S.scene.add(sb);
    const bowl = mesh(new THREE.CylinderGeometry(0.5, 0.4, 0.3, 12), lam('#ef4444'), 0.03); bowl.position.set(3.5, 0.3, -3); S.scene.add(bowl);
    const pic = labelBox(2.0, 1.6, 0.1, [''], '#fde68a', '#111', 40); pic.position.set(3, 4, -5.85); S.scene.add(pic);
    const h = human(GARY); S.scene.add(h.g); const ph = phoneObj(); ph.position.set(0, -1.25, 0.35); ph.rotation.x = -1.2; h.armR.add(ph); h.armR.rotation.x = -1.1; h.armL.rotation.x = -1.0;
    const d = makeDog({ ...BISCUIT, expr: 'worried' }); d.g.position.set(2.4, 0, 0.6); d.g.rotation.y = -0.7; S.scene.add(d.g);
    post = (lt) => sweat(lt, Math.cos(lt * 2.2) * 1.0 + 0.0, 4.0, Math.sin(lt * 2.2) * 0.7 + 0.0, 0.5);
    return (lt, dd) => { const a = lt * 2.2; h.g.position.set(Math.cos(a) * 1.0 - 0.6, 0, Math.sin(a) * 0.7 - 0.6); h.g.rotation.y = -a; h.walk(lt, 0.4); h.armR.rotation.x = -1.1; h.armL.rotation.x = -1.0; h.head.rotation.x = 0.35; h.setExpr('nervous'); ph.setBars(Math.floor(lt * 3) % 2 ? 1 : 2);
      d.head.rotation.y = Math.sin(lt * 2.2) * 0.4; d.head.rotation.z = 0.25;
      look(lerp(1.8, 0.8, ease(lt / dd)), 3.8, 9.0, 0.9, 2.2, -0.2); };
  },
  rushVet(S) {
    streetBg(S, 30);
    const cl = makeHouse({ wall: '#ccfbf1', roof: '#0f766e', floors: 2 }); cl.g.position.set(6, 0, -3.2); cl.g.scale.set(2.0, 1, 1); S.scene.add(cl.g);
    const sg = labelBox(6.6, 1.3, 0.3, ['VET CLINIC'], '#0f766e', '#ffffff', 96); sg.position.set(6, 5.7, -0.5); S.scene.add(sg);
    const sub = labelBox(5.0, 0.8, 0.2, ['HUMANS WELCOME'], '#ffffff', '#0f766e', 66); sub.position.set(6, 4.4, -0.55); S.scene.add(sub);
    const d = makeDog({ ...BISCUIT, expr: 'angry' }); const h = human(GARY); [h, d].forEach(c => { c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); }); const L = makeLeash(S, d, h);
    const ph = phoneObj(); ph.position.set(0, -1.25, 0.35); ph.rotation.x = -1.2; h.armR.add(ph);
    const dust = []; for (let i = 0; i < 10; i++) { const p = box(0.35, 0.35, 0.35, lam('#e2e8f0'), false, 0.02); S.scene.add(p); dust.push(p); }
    return (lt, dd) => { const x = -6 + lt * 5.0; d.g.position.set(x + 2.6, 0, 1.6); h.g.position.set(x, 0, 1.6); d.walk(lt * 1.5, 0.9); d.g.rotation.z = -0.15; d.armR.rotation.x = 0.6; d.flop(lt * 1.5, 0.3);
      h.g.rotation.z = 0.25; h.legL.rotation.x = -0.5 + Math.sin(lt * 20) * 0.15; h.legR.rotation.x = 0.4 - Math.sin(lt * 20) * 0.15; h.g.position.x = x - 0.3 + Math.sin(lt * 20) * 0.1; h.armR.rotation.x = -1.4; h.armL.rotation.x = -2.6; h.head.rotation.x = 0.5; h.setExpr('nervous'); L(0.1);
      dust.forEach((p, i) => { const age = ((lt * 3 + i / 10) % 1); p.position.set(x - 0.4 - age * 2, 0.2 + age * 0.6, 1.6 + (i % 3 - 1) * 0.4); p.scale.setScalar(1 - age * 0.8); });
      look(lerp(-1, 3, ease(lt / dd)), 3.8, 16.5, lerp(-1.5, 3.5, ease(lt / dd)), 3.6, 0); };
  },
  waitingRoom(S) {
    room(S, 18, 12, 6.5, '#ccfbf1', '#94a3b8', { light: 22 });
    const sg = labelBox(5.2, 1.0, 0.12, ['WAITING ROOM'], '#0f766e', '#ffffff', 80); sg.position.set(0, 5.2, -5.85); S.scene.add(sg);
    const pos = labelBox(2.4, 3.0, 0.1, ['IS YOUR', 'HUMAN', 'OK?'], '#fef3c7', '#b45309', 62); pos.position.set(-5.6, 3.3, -5.85); S.scene.add(pos);
    const chars = [];
    [-5.5, -3.2, -0.9, 1.4, 3.7, 6.0].forEach((x, i) => { const ch = box(1.6, 1.0, 1.4, lam('#0d9488')); ch.position.set(x, 0.5, -4.4); S.scene.add(ch); const cb = box(1.6, 1.2, 0.3, lam('#0f766e')); cb.position.set(x, 1.6, -5.0); S.scene.add(cb);
      const c = i % 2 === 0 ? human(i === 2 ? GARY : HUMANS[i % 5], ['#ef4444', '#a855f7', '#2563eb'][i % 3]) : makeDog(i === 3 ? BISCUIT : DOGS[i % 5]); seat(c); c.g.position.set(x, 0.65, -4.4); S.scene.add(c.g); chars.push(c); });
    const pn = newspaper(); pn.position.set(0, -1.1, 0.5); chars[1].armL.add(pn); chars[1].armL.rotation.x = chars[1].armR.rotation.x = -1.3;
    const pn2 = newspaper(); pn2.position.set(0, -1.1, 0.5); chars[5].armL.add(pn2); chars[5].armL.rotation.x = chars[5].armR.rotation.x = -1.3;
    return (lt, dd) => { chars.forEach((c, i) => { if (i % 2 === 0) { c.armR.rotation.x = -2.8; c.armR.rotation.z = Math.sin(lt * 12 + i) * 0.3; c.head.rotation.z = 0.2; c.setExpr(i === 2 ? 'nervous' : 'worried'); } else { c.head.rotation.y = Math.sin(lt + i) * 0.15; c.wag && c.wag(lt + i, 0.3); } });
      chars[3].setExpr('worried'); chars[3].head.rotation.y = lerp(0, -0.5, clamp(lt / 1.2));
      look(lerp(-3, 2.5, ease(lt / dd)), 3.8, 6.8, lerp(-2.5, 2, ease(lt / dd)), 2.4, -4.4); };
  },
  reporterFollow(S) {
    room(S, 18, 14, 6.5, '#ccfbf1', '#94a3b8', { light: 22 });
    const sg = labelBox(5.2, 1.0, 0.12, ['WAITING ROOM'], '#0f766e', '#ffffff', 80); sg.position.set(0, 5.2, -6.85); S.scene.add(sg);
    [-5, -2.5, 2.5, 5].forEach((x, i) => { const ch = box(1.6, 1.0, 1.4, lam('#0d9488')); ch.position.set(x, 0.5, -5.4); S.scene.add(ch); const c = i % 2 ? makeDog(DOGS[i]) : human(HUMANS[i]); seat(c); c.g.position.set(x, 0.65, -5.4); S.scene.add(c.g); });
    const r = reporter(-3, 1.0); S.scene.add(r.g);
    const d = makeDog({ ...BISCUIT, spk: null, expr: 'worried' }); const h = human({ ...GARY, expr: 'nervous' }); [h, d].forEach(c => { c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); }); const L = makeLeash(S, d, h);
    return (lt, dd) => {
      const T = 0.9; const rx = lt < T ? -3 + lt * 2.4 : -3 + T * 2.4;
      r.g.position.x = rx; if (lt < T) { r.walk(lt, 0.5); r.armR.rotation.x = -1.3; r.g.rotation.y = Math.PI / 2 - 0.3; } else { r.g.position.y = 0; r.legL.rotation.x = r.legR.rotation.x = 0; r.armL.rotation.x = 0; r.g.rotation.y = lerp(Math.PI / 2 - 0.3, 0, easeOut(clamp((lt - T) / 0.35))); }
      const dx = 0 + lt * 2.4; d.g.position.set(dx, 0, -2); h.g.position.set(dx + 2.3, 0, -2); d.walk(lt, 0.5); h.walk(lt, 0.5); d.armR.rotation.x = -0.8; L(0.35);
      const zoom = lt < T ? 0 : ease(clamp((lt - T) / (dd - T)));
      look(rx + 0.2, 3.2, 1.0 + lerp(7.5, 3.8, zoom), rx, 2.9, 1.0);
    };
  },
  examRoom(S) {
    const { rt } = clinicRoom(S); const v = makeDog(VET); v.g.position.set(1.6, 0, 0.4); v.g.rotation.y = -0.7; S.scene.add(v.g);
    const h = human({ ...GARY, expr: 'nervous' }); seat(h); h.g.position.set(-0.6, 1.25, -1.3); h.g.rotation.y = 0.3; S.scene.add(h.g);
    const d = makeDog({ ...BISCUIT, spk: null, expr: 'worried' }); d.g.position.set(-3.6, 0, 0.6); d.g.rotation.y = 0.6; S.scene.add(d.g);
    const ph = phoneObj(); S.scene.add(ph);
    post = (lt) => wifiWaves(lt, 2.5, 3.6, -5.3, 0.8);
    return (lt, dd) => { rt.setOn(true, lt); const T = 0.6; const k = ease(clamp((lt - 0.2) / 0.6));
      S.scene.updateMatrixWorld(true); const hp = h.armR.localToWorld(V(0, -1.25, 0.3)), vp = v.armR.localToWorld(V(0, -1.25, 0.3)); ph.position.copy(hp.lerp(vp, k)); ph.rotation.set(-0.2, -0.4, 0);
      h.armR.rotation.x = lerp(-1.2, -0.6, k); v.armR.rotation.x = lerp(-0.4, -1.5, k); h.setExpr(lt > 0.8 ? 'worried' : 'nervous'); v.head.rotation.x = lt > 0.8 ? 0.25 : 0; d.wag(lt, 0.15);
      look(lerp(-1, 1, ease(lt / dd)), 4.0, lerp(8.8, 7.6, ease(lt / dd)), 0, 2.6, -1.0); };
  },
  phoneClose(S) {
    const { rt } = clinicRoom(S); const v = makeDog(VET); v.g.position.set(-0.6, 0, 0.4); v.g.rotation.y = 0.25; S.scene.add(v.g);
    const ph = phoneObj(); ph.scale.setScalar(1.5); ph.position.set(0.75, 2.9, 1.4); S.scene.add(ph);
    post = (lt) => { if (lt > 0.9) { const [x, y] = proj(0.75, 3.75, 1.4); bigText('?', y, 120, '#ffd23f', lt < 1.05 ? back((lt - 0.9) / 0.15) : 1, 0.15); } };
    return (lt, dd) => { rt.setOn(true, lt); ph.setBars(lt < 0.5 ? 3 : lt < 0.9 ? 2 : 1); ph.rotation.y = -0.2 + Math.sin(lt * 2) * 0.05; v.armL.rotation.x = -1.5; v.armL.rotation.z = -0.5; v.head.rotation.y = 0.35; v.setExpr(lt > 0.9 ? 'raised' : 'flat');
      const p = ease(lt / dd); look(lerp(0.6, 0.3, p), 3.2, lerp(6.0, 5.0, p), 0.1, 2.95, 0.8); };
  },
  revealClose(S) {
    const { rt } = clinicRoom(S); const v = makeDog(VET); v.g.position.set(0, 0, 0.4); S.scene.add(v.g);
    return (lt, dd) => { rt.setOn(true, lt); v.armL.rotation.x = lt > 1.3 ? -0.8 : 0; v.head.rotation.x = 0.04; v.setExpr(lt > 1.4 ? 'raised' : 'flat'); look(0.2, 3.1, 0.4 + lerp(4.8, 4.1, lt / dd), 0, 2.75, 0.4); };
  },
  holdReact(S) {
    const { rt } = clinicRoom(S); const h = human({ ...GARY, expr: 'flat', spk: null }); seat(h); h.g.position.set(-0.8, 1.25, -1.3); S.scene.add(h.g);
    const d = makeDog({ ...BISCUIT, spk: null, expr: 'flat' }); d.g.position.set(1.5, 0, -0.2); d.g.rotation.y = -0.15; S.scene.add(d.g);
    post = (lt) => sweat(lt, -0.2, 4.6, -0.7, 0.4);
    return (lt) => { rt.setOn(true, lt); h.armR.rotation.x = -1.0; look(0.3, 3.6, 7.0 - lt * 0.12, 0.3, 3.0, -0.8); };
  },
  garyPhone(S) {
    const { rt } = clinicRoom(S); const h = human({ ...GARY, expr: 'smile' }); seat(h); h.g.position.set(-0.6, 1.25, -1.3); S.scene.add(h.g);
    const ph = phoneObj(); ph.position.set(0, -1.25, 0.4); ph.rotation.x = 0.4; h.armR.add(ph);
    post = (lt) => { for (let i = 0; i < 4; i++) { const [x, y] = proj(-0.6 + (i - 1.5) * 0.7, 4.3 + ((lt * 0.9 + i * 0.27) % 1.2), -0.8); heart(x, y, 40, 1); } const [wx, wy] = proj(0.9, 4.6, -1.0); wifiIcon(wx, wy, 70, 3, '#7dd3fc'); };
    return (lt, dd) => { rt.setOn(true, lt); h.armR.rotation.x = -0.9; h.armL.rotation.x = -0.9; h.armL.rotation.z = -0.5; h.g.rotation.y = Math.sin(lt * 4) * 0.2; h.head.rotation.z = Math.sin(lt * 4) * 0.12; look(0.2, 4.2, lerp(5.2, 4.5, ease(lt / dd)), -0.6, 3.6, -1.3); };
  },
  biscuitRouter(S) {
    const { rt } = clinicRoom(S); const d = makeDog({ ...BISCUIT, expr: 'flat' }); d.g.position.set(-0.5, 0, 0.8); S.scene.add(d.g);
    const h = human({ ...GARY, spk: null, expr: 'smile' }); seat(h); h.g.position.set(-1.8, 1.25, -1.3); S.scene.add(h.g); const ph = phoneObj(); ph.position.set(0, -1.25, 0.4); ph.rotation.x = -1.4; h.armR.add(ph); h.armR.rotation.x = -1.6;
    post = (lt) => wifiWaves(lt, 2.5, 3.6, -5.3, 0.9);
    return (lt, dd) => { rt.setOn(true, lt); const T = 0.5; d.g.rotation.y = lt < T ? lerp(0, Math.PI - 0.6, ease(lt / T)) : Math.PI - 0.6; if (lt > T) { const k = clamp((lt - T) / 1.2); d.g.position.set(lerp(-0.5, 1.6, k), 0, lerp(0.8, -3.4, k)); d.walk(lt, 0.4); }
      d.head.rotation.y = lt > 0.15 && lt < T ? -0.6 : 0;
      look(lerp(-3.5, -2.5, ease(lt / dd)), 3.4, 5.5, lerp(-0.4, 1.8, ease(lt / dd)), 2.9, lerp(0, -4, ease(lt / dd))); };
  },
  switchOff(S) {
    const { rt } = clinicRoom(S); const d = makeDog({ ...BISCUIT, spk: null, expr: 'flat' }); d.g.position.set(3.6, 0, -4.0); d.g.rotation.y = -2.6; S.scene.add(d.g);
    const T = 0.55; post = (lt) => { if (lt < T) wifiWaves(lt, 2.5, 3.5, -5.3, 1.0); if (lt > T && lt < T + 0.6) bigText('CLICK', 620, 110, '#ffd23f', back(clamp((lt - T) / 0.15)), -0.1); };
    return (lt, dd) => { rt.setOn(lt < T, lt); const k = clamp(lt / T); d.armR.rotation.x = -1.3 - k * 0.6; d.armR.rotation.z = 0.0; rt.sw.rotation.x = lt > T ? 0.7 : 0; d.head.rotation.x = 0.4;
      if (lt > T + 0.2) { d.head.rotation.y = lerp(0, 1.2, clamp((lt - T - 0.2) / 0.3)); d.setExpr('smug'); }
      look(lerp(-1.0, -0.5, ease(lt / dd)), 4.2, lerp(-0.6, -1.3, ease(lt / dd)), 2.5, 3.0, -5.0, lt > T && lt < T + 0.15 ? 0.04 : 0, lt); };
  },
  howl(S) {
    const { rt } = clinicRoom(S); rt.setOn(false);
    const h = human({ ...GARY, spk: null, expr: 'shock' }); seat(h); h.g.position.set(0, 1.25, -1.3); S.scene.add(h.g); const ph = phoneObj(); ph.setBars(0); ph.position.set(0, -1.25, 0.4); ph.rotation.x = -1.4; h.armR.add(ph);
    const v = makeDog({ ...VET, spk: null, expr: 'shock' }); v.g.position.set(3.2, 0, 0.3); v.g.rotation.y = -0.6; S.scene.add(v.g);
    post = (lt) => { if (lt > 0.2) { const [x, y] = proj(0, 5.0, -1.0); ctx.save(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 10; for (let i = 0; i < 3; i++) { const r = 60 + ((lt * 300 + i * 70) % 220); ctx.globalAlpha = 1 - r / 280; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI * 0.85, -Math.PI * 0.15); ctx.stroke(); } ctx.restore(); } };
    return (lt, dd) => { const k = easeOut(clamp(lt / 0.25)); h.head.rotation.x = -0.45 * k; h.setMouth(lt > 0.15 && lt < 1.8); h.armR.rotation.x = -0.6; h.armL.rotation.x = -0.4 - k * 0.3; h.g.position.y = 1.25 + (lt > 0.15 ? Math.sin(lt * 30) * 0.03 : 0); v.g.position.y = lt > 0.2 && lt < 0.45 ? back((lt - 0.2) / 0.25) * 0.3 : 0; v.flop(lt, 0.4);
      look(1.2, 3.8, 5.0 - lt * 0.3, 0, 4.1, -1.3, lt > 0.15 ? 0.05 : 0, lt); };
  },
  reporterLower(S) {
    const { rt } = clinicRoom(S); rt.setOn(false); const r = reporter(-0.9, 1.8, 0.1); S.scene.add(r.g);
    const h = human({ ...GARY, spk: null, expr: 'shock' }); seat(h); h.g.position.set(1.5, 1.25, -1.3); h.head.rotation.x = -0.45; h.setMouth(true); S.scene.add(h.g);
    const d = makeDog({ ...BISCUIT, spk: null, expr: 'flat' }); d.g.position.set(3.4, 0, -0.4); d.g.rotation.y = -0.4; S.scene.add(d.g);
    return (lt, dd) => { const T = 0.5; const k = easeOut(clamp((lt - T) / 1.0)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 1.5 ? 0.06 : 0; h.g.position.y = 1.25 + Math.sin(lt * 30) * 0.02; d.wag(lt, 0.25);
      look(0.0, 3.2, 1.8 + lerp(8.0, 6.8, ease(lt / dd)), 0.3, lerp(2.9, 2.75, k), 0); };
  },
  endCardShot,
};

const PLAN = [
  ['townWide', 0], ['leashClose', 2.0], ['parkMany', 3.7], ['witnessShout', 5.4], ['biscuitIntro', 7.4], ['walkTrack', 9.6], ['sitGag', 11.0], ['garyEats', 12.6],
  ['reporterNormal', 14.3], ['witnessReact', 17.2], ['fetchGag', 18.5],
  ['busArrive', 20.0], ['busDriverClose', 22.0], ['busWindows', 23.8], ['witnessBus', 25.7], ['busPass', 27.8], ['humanPark', 29.4],
  ['garyStrange', 31.0], ['rushVet', 33.0], ['waitingRoom', 35.2], ['reporterFollow', 37.3], ['examRoom', 41.6], ['phoneClose', 43.4],
  ['revealClose', 45.0], ['holdReact', 48.0], ['garyPhone', 49.3], ['biscuitRouter', 51.1], ['switchOff', 53.0], ['howl', 54.4], ['reporterLower', 56.3],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['DOGS', 'HUMANS', 'LEASHES', 'NOBODY', 'WHY', 'WAFFLE', 'BISCUIT', 'GARY', 'GOOD', 'BOY', 'NORMAL', 'BULLDOG', 'BUS', 'HAND', 'VET', 'EXPLANATION', 'SEPARATION', 'ANXIETY', 'WI-FI', 'ME', 'AWOOOOOOO']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], b: ['DOG', '#fcd34d'], v: ['VET', '#5eead4'], g: ['HUMAN', '#7dd3fc'] };
