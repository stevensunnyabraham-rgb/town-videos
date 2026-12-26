// ================= Episode 22: Trees grow Wi-Fi =================
// ---------- 2D signal effects ----------
function wifiIcon(x, y, sz, lit = 3, col = '#22d3ee', a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round';
  for (let i = 3; i >= 1; i--) { const r = sz * 0.34 * i; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI * 0.78, -Math.PI * 0.22); ctx.strokeStyle = '#111'; ctx.lineWidth = sz * 0.17 + 10; ctx.stroke(); ctx.strokeStyle = lit >= i ? col : '#94a3b8'; ctx.lineWidth = sz * 0.17; ctx.stroke(); }
  ctx.beginPath(); ctx.arc(x, y, sz * 0.11, 0, 7); ctx.fillStyle = lit >= 1 ? col : '#94a3b8'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#111'; ctx.stroke(); ctx.restore();
}
function wifiAt(x, y, z, lt, o = {}) {
  const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return;
  const t0 = o.t0 || 0; if (lt < t0) return; const s = back(clamp((lt - t0) / 0.3));
  const lit = o.lit ?? (1 + Math.floor(lt * 5 + (o.ph || 0)) % 3);
  if (o.rings !== false) { ctx.save(); ctx.globalAlpha = 0.55 * (o.a ?? 1); rings(sx, sy, lt + (o.ph || 0), 3, 'rgba(103,232,249,', 1.3); ctx.restore(); }
  wifiIcon(sx, sy + Math.sin(lt * 3 + (o.ph || 0)) * 8, (o.s || 110) * s, lit, o.col || '#22d3ee', o.a ?? 1);
  if (o.x) bigX(sx, sy - 20, lt, o.x);
}
function bubbleTxt(x, y, text, lt, t0, o = {}) { if (lt < t0) return; const s = back(clamp((lt - t0) / 0.25)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? -0.05); const fs = o.size || 56; ctx.font = `900 ${fs}px Cap`; const w = ctx.measureText(text).width + fs; const h = fs * 1.6; ctx.fillStyle = o.bg || '#fde047'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.fg || '#111'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); ctx.restore(); }
function bonkStars(x, y, lt, t0) { if (lt < t0) return; const k = lt - t0; for (let i = 0; i < 4; i++) { const a = k * 5 + i * Math.PI / 2; star(x + Math.cos(a) * 110, y + Math.sin(a) * 34, 34, 1, '#fde047'); } }
// ---------- props ----------
const glow = (c) => new THREE.MeshBasicMaterial({ color: c });
function phone(c, up = -2.0) { const blk = lam('#111'), sc = glow('#67e8f9'); const p = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.52, 0.08), [blk, blk, blk, blk, sc, sc]); addOutline(p, 0.02); p.position.set(0, -1.3, 0.3); c.armR.add(p); c.armR.rotation.x = up; c.phone = p; c.screen = sc; return p; }
function laptop(s = 1) { const g = new THREE.Group(); const b = box(0.95, 0.07, 0.62, lam('#9ca3af'), false, 0.02); g.add(b); const sm = glow('#a5f3fc'); const grey = lam('#9ca3af'); const sc = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.62, 0.05), [grey, grey, grey, grey, grey, sm]); addOutline(sc, 0.02); sc.position.set(0, 0.32, -0.3); sc.rotation.x = -0.25; g.add(sc); g.scale.setScalar(s); g.screen = sm; return g; }
function tent(col = '#f97316', s = 1) { const g = new THREE.Group(); const m = lam(col); [-1, 1].forEach(k => { const p = box(1.9, 0.1, 2.8, m, true, 0.03); p.rotation.z = k * 0.95; p.position.set(-k * 0.55, 0.78, 0); g.add(p); }); const fl = box(0.6, 0.9, 0.05, lam('#1f2937'), false, 0.02); fl.position.set(0, 0.45, 1.38); g.add(fl); const ft = box(0.08, 1.7, 0.08, lam('#e5e7eb'), false, 0.02); ft.position.set(0, 0.85, 1.42); g.add(ft); g.scale.setScalar(s); return g; }
function handheld() { const g = new THREE.Group(); const b = box(0.7, 0.36, 0.12, lam('#1f2937'), false, 0.025); g.add(b); const blk = lam('#1f2937'); const sc = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.02), [blk, blk, blk, blk, glow('#f0abfc'), blk]); sc.position.z = 0.07; g.add(sc); [-0.25, 0.25].forEach(x => { const k = box(0.1, 0.1, 0.04, lam(x < 0 ? '#ef4444' : '#22c55e'), false, 0.01); k.position.set(x, 0, 0.07); g.add(k); }); return g; }
function cash(s = 1) { const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const b = box(0.62, 0.1, 0.34, lam('#16a34a'), false, 0.015); b.position.y = i * 0.11; b.rotation.y = (i - 1) * 0.12; g.add(b); } const band = box(0.14, 0.36, 0.36, lam('#fde047'), false, 0.01); band.position.y = 0.11; g.add(band); g.scale.setScalar(s); return g; }
function walnut(s = 1) { const w = box(0.26, 0.24, 0.24, lam('#a16207'), false, 0.02); w.scale.setScalar(s); return w; }
function acorn(s = 1) { const g = new THREE.Group(); const n = box(0.28, 0.3, 0.28, lam('#b45309'), false, 0.02); g.add(n); const c = box(0.34, 0.14, 0.34, lam('#713f12'), false, 0.02); c.position.y = 0.19; g.add(c); const st = box(0.06, 0.12, 0.06, lam('#713f12'), false, 0); st.position.y = 0.31; g.add(st); g.scale.setScalar(s); return g; }
function router() {
  const g = new THREE.Group(); const b = box(1.1, 0.32, 0.7, lam('#1f2937'), true, 0.03); b.position.y = 0.16; g.add(b);
  const ants = [-0.4, 0, 0.4].map((x, i) => { const a = box(0.07, 0.75, 0.07, lam('#111827'), false, 0.015); a.position.set(x, 0.65, -0.25); a.rotation.z = (i - 1) * 0.25; g.add(a); return a; });
  const leds = [0, 1, 2, 3].map(i => { const m = glow('#4ade80'); const l = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.02), m); l.position.set(-0.33 + i * 0.22, 0.2, 0.36); g.add(l); return m; });
  return { g, leds, blink(lt, on = true) { leds.forEach((m, i) => m.color.set(!on ? '#3f3f46' : (Math.sin(lt * 14 + i * 1.7) > -0.3 ? '#4ade80' : '#14532d'))); }, red(lt) { leds.forEach((m, i) => m.color.set(Math.sin(lt * 10 + i) > 0 ? '#ef4444' : '#450a0a')); } };
}
function nest(S, x, y, z, s = 1) { const g = new THREE.Group(); const m = lam('#8b5a2b'), m2 = lam('#6b3f1d'); const base = box(2.4, 0.3, 2.4, m2, true, 0.04); base.position.y = 0.15; g.add(base); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const st = box(1.0, 0.5, 0.32, i % 2 ? m : m2, true, 0.03); st.position.set(Math.cos(a) * 1.12, 0.45, Math.sin(a) * 1.12); st.rotation.y = -a + Math.PI / 2; st.rotation.z = (i % 3 - 1) * 0.12; g.add(st); } g.position.set(x, y, z); g.scale.setScalar(s); S.scene.add(g); return g; }
// ---------- trees ----------
function oak(S, x, z, s = 1, o = {}) {
  const g = new THREE.Group(); const tr = box(1.5, 5.6, 1.5, lam('#7c4a1e')); tr.position.y = 2.8; g.add(tr);
  [[-1, 4.6, 0.3, 1.8], [1, 5.0, -0.2, 1.6]].forEach(([sx, y, zz, l]) => { const b = box(l, 0.45, 0.45, lam('#6b3f1d'), true, 0.04); b.position.set(sx * (0.75 + l / 2 - 0.3), y, zz); b.rotation.z = sx * 0.5; g.add(b); });
  const c1 = box(7.2, 3.2, 6.4, lam(o.leaf || '#2f9e44')); c1.position.y = 6.9; g.add(c1);
  const c2 = box(5.0, 2.2, 4.6, lam(o.leaf2 || '#40c057')); c2.position.y = 9.2; g.add(c2);
  [[-3.4, 6.4, 1.0], [3.3, 7.2, -0.6], [0.6, 6.6, 3.1]].forEach(([a, b, c]) => { const k = box(2.2, 2.0, 2.2, lam('#37b24d')); k.position.set(a, b, c); g.add(k); });
  g.position.set(x, 0, z); g.scale.setScalar(s); S.scene.add(g); g.top = 10.3 * s; return g;
}
function pine(S, x, z, s = 1, col = '#166534', lift = 0) {
  const g = new THREE.Group(); const tr = box(0.8, 2.4 + lift, 0.8, lam('#6b3f1d')); tr.position.y = (2.4 + lift) / 2; g.add(tr);
  [[4.2, 2.6], [3.4, 3.9], [2.5, 5.1], [1.5, 6.2], [0.7, 7.0]].forEach(([w, y], i) => { const t = box(w, 1.3, w, lam(i % 2 ? '#15803d' : col)); t.position.y = y + lift; g.add(t); });
  g.position.set(x, 0, z); g.scale.setScalar(s); S.scene.add(g); g.top = (7.6 + lift) * s; return g;
}
function bush(S, x, z, s = 1) { const b = box(1.6, 1.1, 1.4, lam('#22a447')); b.position.set(x, 0.55 * s, z); b.scale.setScalar(s); S.scene.add(b); const b2 = box(1.0, 0.8, 1.0, lam('#4ade80')); b2.position.set(x + 0.4 * s, 1.15 * s, z + 0.2); b2.scale.setScalar(s); S.scene.add(b2); return b; }
function bench(S, x, z, ry = 0) { const g = new THREE.Group(); const st = box(2.6, 0.18, 0.8, lam('#a16207')); st.position.y = 0.9; g.add(st); const bk = box(2.6, 0.7, 0.14, lam('#a16207')); bk.position.set(0, 1.45, -0.36); g.add(bk); [-1.1, 1.1].forEach(xx => { const l = box(0.14, 0.9, 0.7, lam('#374151'), false, 0.02); l.position.set(xx, 0.45, 0); g.add(l); }); g.position.set(x, 0, z); g.rotation.y = ry; S.scene.add(g); return g; }
// ---------- sets ----------
function park(S, o = {}) {
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), lam('#74c365')); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; S.scene.add(gr);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(600, 3.2), lam('#d9b98a')); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.02, 4.2); path.receiveShadow = true; S.scene.add(path);
  town(S, { rows: [[-42, 9]], minF: 1, maxF: 3, seed: o.seed || 7, spacing: 10 });
  const r = rng(o.seed || 7);
  for (let i = 0; i < 9; i++) { const x = -34 + i * 8.5 + r() * 2; if (Math.abs(x) < 6 && !o.fillMid) continue; tree(S, x, -14 - r() * 10, 0.9 + r() * 0.5); }
  [[-16, -30, 1.8], [14, -36, 2.0], [0, -45, 1.6]].forEach(([cx, cz, s]) => cloud(S, cx, 24, cz, s));
  if (o.bench !== false) bench(S, 8.5, 1.2, -0.3); lamp(S, -8, 2.6); lamp(S, 13, 2.6); flowers(S, -5, 1.8, 6, 3); flowers(S, 5.5, 2.2, 5, 5);
  const big = o.oak === false ? null : oak(S, o.ox ?? 0, o.oz ?? -4, o.os || 1);
  return { oak: big };
}
function forest(S, o = {}) {
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), lam('#5fae57')); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; S.scene.add(gr);
  const r = rng(o.seed || 11); const ps = [];
  for (let i = 0; i < 26; i++) { const x = -40 + (i % 13) * 6.5 + r() * 2.5, z = -8 - Math.floor(i / 13) * 9 - r() * 4; if (o.clear && Math.abs(x) < o.clear && z > -12) continue; ps.push(pine(S, x, z, 0.9 + r() * 0.6, i % 3 ? '#166534' : '#14532d')); }
  for (let i = 0; i < 7; i++) bush(S, -14 + i * 4.6 + r(), 2.5 + r() * 2.5, 0.8 + r() * 0.4);
  [[-16, -30, 1.8], [14, -36, 2.0]].forEach(([cx, cz, s]) => cloud(S, cx, 26, cz, s));
  const path = new THREE.Mesh(new THREE.PlaneGeometry(4, 600), lam('#c8a272')); path.rotation.x = -Math.PI / 2; path.position.set(o.px ?? 6, 0.02, 0); S.scene.add(path);
  return ps;
}
// ---------- cast ----------
function student(i, o = {}) { return folk(i, { expr: 'smile', ...o }); }
function sitAt(S, c, x, z, ry = 0) { seat(c, -0.55); c.g.position.x = x; c.g.position.z = z; c.g.rotation.y = ry; S.scene.add(c.g); const l = laptop(0.9); l.position.set(0, 0.62, 1.05); c.g.add(l); c.armL.rotation.x = c.armR.rotation.x = -1.0; c.lap = l; return c; }
function gamer(o = {}) { const c = makeChar({ shirt: '#7c3aed', pants: '#111827', hair: '#111', skin: '#8d5a3b', expr: 'flat', spk: 'g', collar: '#6d28d9', ...o }); const hood = box(1.0, 0.6, 0.3, lam('#6d28d9')); hood.position.set(0, 2.3, -0.45); c.g.add(hood); headphones(c, '#111'); return c; }
function exec(o = {}) { const c = makeChar({ shirt: '#f8fafc', jacket: '#374151', tie: '#facc15', pants: '#374151', hair: '#9ca3af', skin: '#f1c27d', expr: 'smug', spk: 'e', shoes: '#111', ...o }); const bc = box(0.85, 0.62, 0.22, lam('#7c2d12'), true, 0.03); bc.position.set(0, -1.45, 0.05); c.armL.add(bc); const hd = box(0.3, 0.1, 0.06, lam('#111'), false, 0.01); hd.position.set(0, -1.1, 0.05); c.armL.add(hd); c.case = bc; return c; }
function caller(i, S, x, z, ry = 0) { const c = folk(i, { expr: 'shock' }); c.g.position.set(x, 0, z); c.g.rotation.y = ry; phone(c, -2.6); S.scene.add(c.g); return c; }
const SQ = '#e8892c';
function squirrel(o = {}) {
  let expr = o.expr || 'flat', open = false;
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const fur = lam(SQ), cream = lam('#fde7c4'), dark = lam('#b45309');
  const torso = box(1.0, 1.1, 0.8, fur); torso.position.y = 0.75; body.add(torso);
  const belly = box(0.62, 0.8, 0.05, cream, false, 0.015); belly.position.set(0, 0.72, 0.41); body.add(belly);
  const pouch = box(0.56, 0.36, 0.3, lam('#7c4a1e'), true, 0.025); pouch.position.set(0, 0.42, 0.52); body.add(pouch);
  const nut = walnut(0.9); nut.position.set(0.1, 0.66, 0.52); body.add(nut);
  [-1, 1].forEach(s => { const f = box(0.34, 0.24, 0.5, fur, true, 0.025); f.position.set(s * 0.3, 0.12, 0.15); body.add(f); });
  const head = new THREE.Group(); head.position.y = 1.3; body.add(head);
  const fm = new THREE.MeshToonMaterial({ map: faceTex(SQ, expr), gradientMap: grad });
  const hm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.86, 0.86), [fur, fur, fur, fur, fm, fur]); hm.position.y = 0.43; hm.castShadow = true; addOutline(hm, 0.045); head.add(hm);
  const nose = box(0.14, 0.09, 0.06, lam('#3f1d0b'), false, 0.01); nose.position.set(0, 0.34, 0.45); head.add(nose);
  [-1, 1].forEach(s => { const e = box(0.22, 0.34, 0.12, fur, true, 0.025); e.position.set(s * 0.3, 1.0, -0.05); head.add(e); const tf = box(0.12, 0.16, 0.1, dark, false, 0.015); tf.position.set(s * 0.3, 1.24, -0.05); head.add(tf); });
  const band = box(1.12, 0.1, 0.22, lam('#15803d'), false, 0.02); band.position.y = 0.92; head.add(band);
  [-1, 1].forEach(s => { const cup = box(0.16, 0.42, 0.42, lam('#22c55e'), false, 0.02); cup.position.set(s * 0.54, 0.46, 0); head.add(cup); });
  const armL = new THREE.Group(), armR = new THREE.Group();
  [armL, armR].forEach((A, i) => { A.position.set(i ? 0.5 : -0.5, 1.15, 0.1); const a = box(0.22, 0.5, 0.24, fur, true, 0.02); a.position.y = -0.22; A.add(a); const p = box(0.24, 0.16, 0.26, cream, false, 0.015); p.position.y = -0.5; A.add(p); body.add(A); });
  const tail = new THREE.Group(); tail.position.set(0, 0.35, -0.42); body.add(tail);
  [[0.25, -0.25, 0.55], [0.8, -0.6, 0.7], [1.45, -0.75, 0.8], [2.05, -0.6, 0.75], [2.45, -0.25, 0.6]].forEach(([y, z, w], i) => { const t = box(w, 0.7, 0.62, i % 2 ? fur : lam('#d9771f'), true, 0.035); t.position.set(0, y, z); tail.add(t); });
  const tip = box(0.42, 0.32, 0.42, cream, false, 0.025); tip.position.set(0, 2.65, 0.05); tail.add(tip);
  if (o.s) g.scale.setScalar(o.s);
  const api = { g, body, head, armL, armR, tail, nut, spk: o.spk === undefined ? null : o.spk,
    setExpr(e) { if (e === expr) return; expr = e; fm.map = faceTex(SQ, e, '', false, open); fm.needsUpdate = true; },
    setMouth(op) { if (op === open) return; open = op; fm.map = faceTex(SQ, expr, '', false, op); fm.needsUpdate = true; },
    idle(lt) { tail.rotation.x = Math.sin(lt * 2.2) * 0.08; tail.rotation.z = Math.sin(lt * 1.7) * 0.05; body.scale.y = 1 + Math.sin(lt * 3) * 0.015; } };
  if (api.spk || o.track) CHARS.push(api);
  return api;
}
// the reveal set: squirrel, router and signs in the nest on top of the big oak
function nestTop(S, o = {}) {
  park(S, { oak: false, bench: false }); const t = oak(S, 0, -4, o.os || 1); const ny = t.top - 0.3 * (o.os || 1);
  nest(S, 0, ny, -4, 1); const q = squirrel({ spk: o.spk === undefined ? 'q' : o.spk, expr: o.expr || 'flat', s: 0.95 }); q.g.position.set(-0.35, ny + 0.32, -3.9); q.g.rotation.y = o.qry ?? 0.15; S.scene.add(q.g);
  const r = router(); r.g.position.set(0.75, ny + 0.32, -4.0); r.g.rotation.y = -0.35; S.scene.add(r.g);
  const pile = []; for (let i = 0; i < 4; i++) { const w = walnut(1); w.position.set(-1.05 + (i % 2) * 0.3, ny + 0.45 + Math.floor(i / 2) * 0.22, -3.35 + (i % 3) * 0.1); S.scene.add(w); pile.push(w); }
  return { tree: t, ny, q, r, pile };
}
// ---------- shots ----------
const SHOTS = {
  // 0-1.9 sunny park: Wi-Fi symbols pulse over every treetop, fast push toward the big oak
  townWide(S) {
    const P = park(S, { fillMid: false }); const ts = [[-13, -9, 0.8], [12, -10, 0.85]].map(([x, z, s]) => oak(S, x, z, s)); const ps = peds(S, 2, 3, -8); ps.forEach(p => { p.c.g.position.z = 4.0 + p.i * 0.8; });
    post = (lt) => { wifiAt(0, 11.6, -4, lt, { s: 130 }); wifiAt(-13, 9.4, -9, lt, { s: 95, ph: 1.3 }); wifiAt(12, 9.8, -10, lt, { s: 95, ph: 2.1 }); };
    return (lt, d) => { walkPeds(ps, lt, 1.2); ps.forEach(p => { p.c.setExpr(lt > 1.0 ? 'shock' : 'neutral'); if (lt > 1.0) p.c.head.rotation.x = -0.4; });
      const p = ease(clamp(lt / d)); look(lerp(-3, 0.5, p), lerp(9, 6.5, p), lerp(34, 19, p), lerp(-1, 0, p), lerp(6.5, 6.0, p), -4); };
  },
  // 1.9-4.0 push in on the oak's canopy: the signal symbol blinks, leaves rustle
  oakPush(S) {
    const P = park(S, {}); const lv = P.oak.children.slice(-5);
    post = (lt) => { wifiAt(0, 11.4, -4, lt, { s: 170 }); tag(0, 12.0, -4, 'FULL BARS', lt, 1.0, { size: 50, bg: '#0e7490' }); };
    return (lt, d) => { lv.forEach((m, i) => { m.rotation.z = Math.sin(lt * 4 + i) * 0.02; }); P.oak.rotation.z = Math.sin(lt * 2) * 0.008;
      const p = easeOut(clamp(lt / d)); look(lerp(3, 1.2, p), lerp(3.5, 5.0, p), lerp(14, 8.5, p), 0, lerp(7.5, 8.5, p), -4); };
  },
  // 2.0-5.5 townsfolk thrust phones toward the tree, screens glowing
  phonesUp(S) {
    const P = park(S, {}); const cs = [[-2.4, 2.2, 0.35], [0.2, 3.0, 0], [2.6, 2.3, -0.35], [-4.6, 3.4, 0.6]].map(([x, z, ry], i) => caller(i + 1, S, x, z, ry + Math.PI));
    post = (lt) => { wifiAt(0, 11.4, -4, lt, { s: 120 }); cs.forEach((c, i) => { if (lt > 0.3 + i * 0.12) { const v = new THREE.Vector3(); c.phone.getWorldPosition(v); const [sx, sy] = proj(v.x, v.y + 0.6, v.z); bubbleTxt(sx, sy, '5 BARS', lt, 0.3 + i * 0.12, { size: 34, bg: '#67e8f9' }); } }); };
    return (lt, d) => { cs.forEach((c, i) => { const k = back(clamp((lt - i * 0.12) / 0.4)); c.armR.rotation.x = lerp(-0.3, -2.7, k) + Math.sin(lt * 6 + i) * 0.06; c.head.rotation.x = -0.3; c.setExpr(lt > 0.8 ? 'smile' : 'shock'); c.g.position.y = Math.abs(Math.sin(lt * 5 + i)) * 0.12; });
      const p = ease(clamp(lt / d)); look(lerp(-6.0, -5.0, p), lerp(4.0, 3.7, p), lerp(-10.5, -9.0, p), -0.3, 3.2, 2.6); };
  },
  // 5.5-8.0 the witness freezes, then shouts
  witnessShout(S) {
    const P = park(S, {}); const w = WIT(); w.g.position.set(0.5, 0, 4.0); w.g.rotation.y = 0.1; S.scene.add(w.g); phone(w, -1.2); const T = 0.2;
    post = (lt) => { wifiAt(0, 11.4, -4, lt, { s: 110 }); if (lt > T && lt < T + 1.6) shockLines(...proj(0.5, 3.4, 4.0).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { if (lt < T) { w.setExpr('flat'); } else { w.setExpr('shock'); w.armL.rotation.z = -2.4 - Math.sin(lt * 12) * 0.2; w.armR.rotation.x = -1.2 - Math.sin(lt * 12) * 0.3; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 7)) * 0.35 * Math.exp(-(lt - T) * 1.4) : 0;
      look(lerp(1.2, 0.8, easeOut(clamp(lt / d))), 3.3, lerp(12, 9.4, easeOut(clamp(lt / 0.9))), 0.4, 3.4, 3.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  // 8.0-10.0 tracking past tents and students on laptops under the oak
  campTrack(S) {
    const P = park(S, {}); [[-4.2, -0.6, '#f97316', 0.3], [3.6, -1.2, '#3b82f6', -0.3], [-1.0, -6.8, '#eab308', 0], [5.6, -6.4, '#ec4899', -0.4]].forEach(([x, z, c, ry]) => { const t = tent(c); t.position.set(x, 0, z); t.rotation.y = ry; S.scene.add(t); });
    const st = [[-1.6, 1.0, 0.2], [1.2, 0.8, -0.2], [-5.6, 2.2, 0.4], [6.0, 1.6, -0.5]].map(([x, z, ry], i) => sitAt(S, student(i + 1), x, z, ry));
    post = (lt) => { wifiAt(0, 11.4, -4, lt, { s: 110 }); st.forEach((c, i) => sparkleAt([[c.g.position.x, 1.6, c.g.position.z + 1.2]], lt + i, 0.4)); };
    return (lt, d) => { st.forEach((c, i) => { c.armL.rotation.x = -1.0 + Math.sin(lt * 18 + i) * 0.08; c.armR.rotation.x = -1.0 - Math.sin(lt * 18 + i) * 0.08; c.head.rotation.x = 0.3; c.head.rotation.y = Math.sin(lt * 1.5 + i) * 0.1; });
      const k = ease(clamp(lt / d)); look(lerp(-7, 4, k), 4.2, 12.5, lerp(-4, 2, k), 2.6, -1); };
  },
  // 10.0-13.1 a student in a tent doorway on her laptop, blissful: "Class is online now. We live here."
  studentTalk(S) {
    const P = park(S, {}); const t = tent('#f97316', 1.25); t.position.set(-0.2, 0, -1.2); S.scene.add(t); const c = sitAt(S, student(1, { spk: 'u' }), 0, 0.9, 0); const f = sitAt(S, student(4), 2.6, 0.4, -0.5); const mug = box(0.3, 0.4, 0.3, lam('#f8fafc'), false, 0.02); mug.position.set(-1.4, 0.2, 1.4); S.scene.add(mug);
    post = (lt) => { steam2([[-1.4, 0.6, 1.4]], lt, 0.6); wifiAt(0.0, 6.0, -2, lt, { s: 80, rings: false }); };
    return (lt, d) => { c.setExpr('smile'); c.head.rotation.y = Math.sin(lt * 1.2) * 0.08; c.armR.rotation.x = -1.0 + Math.sin(lt * 16) * 0.08; c.armL.rotation.z = lt > 1.4 ? -0.6 - Math.sin(lt * 4) * 0.2 : 0; f.head.rotation.x = 0.35; f.armL.rotation.x = -1.0 + Math.sin(lt * 20) * 0.08;
      const p = ease(clamp(lt / d)); look(lerp(1.8, 1.1, p), lerp(3.6, 3.2, p), lerp(9.4, 8.0, p), 0.4, 2.3, 0.6); };
  },
  // 13.1-14.3 reaction: a park ranger stares at the tent city, a hammock strung from the oak
  campReact(S) {
    const P = park(S, {}); const rg = makeChar({ shirt: '#a16207', pants: '#3f6212', hair: '#78350f', skin: '#e0ac69', cap: '#365314', expr: 'flat' }); rg.g.position.set(1.6, 0, 3.2); rg.g.rotation.y = -0.4; S.scene.add(rg.g);
    const hm = box(3.4, 0.25, 1.1, lam('#f43f5e')); hm.position.set(-2.6, 1.6, -2.4); S.scene.add(hm); const sl = folk(5, { expr: 'smile' }); sl.g.rotation.x = -Math.PI / 2; sl.g.position.set(-2.6, 2.0, -0.9); S.scene.add(sl.g); const lp = laptop(0.8); lp.position.set(-2.6, 2.1, -1.7); S.scene.add(lp);
    post = (lt) => { sweat(lt, 2.1, 3.6, 3.3, 0.4); };
    return (lt, d) => { rg.setExpr(lt < 0.5 ? 'confused' : 'flat'); rg.head.rotation.y = lerp(-0.6, 0.1, ease(clamp(lt / 0.6))); hm.rotation.x = Math.sin(lt * 2) * 0.05; sl.g.position.y = 2.0 + Math.sin(lt * 2) * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(4.4, 3.6, p), 3.6, lerp(11.6, 10.4, p), -0.2, 2.6, 0); };
  },
  // 14.3-17.4 reporter in front of the tent city, deadpan
  reporterDay(S) {
    const P = park(S, {}); const r = reporter(0.3, 4.0, 0.1); S.scene.add(r.g); [[-4.0, -0.4, '#f97316'], [3.8, -1.0, '#3b82f6'], [-0.8, -7.2, '#eab308']].forEach(([x, z, c]) => { const t = tent(c); t.position.set(x, 0, z); S.scene.add(t); }); const st = [[-2.6, 1.2], [2.6, 1.0]].map(([x, z], i) => sitAt(S, student(i + 2), x, z, i ? -0.3 : 0.3));
    post = (lt) => { if (lt > 0.05 && lt < 0.45) star(...proj(0.7, 4.6, 4.0).slice(0, 2), 80, 1); wifiAt(0, 11.4, -4, lt, { s: 100 }); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.setExpr('flat'); r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; st.forEach((c, i) => { c.armL.rotation.x = -1.0 + Math.sin(lt * 18 + i) * 0.08; c.head.rotation.x = 0.3; });
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.4, p), 3.7, lerp(13.0, 10.8, p), 0.1, 3.6, 2.4); };
  },
  // 17.4-19.6 the pine forest: a gamer clings to a pine trunk
  pineWide(S) {
    const ps = forest(S, { clear: 4 }); const pt = pine(S, 0, -2, 1.2, '#166534', 2.4); const gm = gamer({ spk: null }); gm.g.position.set(0.95, 0, -2); gm.g.rotation.y = -Math.PI / 2; S.scene.add(gm.g); const hh = handheld(); S.scene.add(hh);
    post = (lt) => { wifiAt(0, 10.0, -2, lt, { s: 120 }); wifiAt(-13, 9.6, -12, lt, { s: 70, ph: 1, rings: false }); };
    return (lt, d) => { gm.armL.rotation.x = gm.armR.rotation.x = -1.45; gm.armL.rotation.z = -0.35; gm.armR.rotation.z = 0.35; gm.head.rotation.y = 1.0; gm.setExpr('flat'); gm.g.position.y = Math.sin(lt * 3) * 0.03;
      hh.position.set(1.1, 2.1, -0.75); hh.rotation.y = 0.6; hh.visible = false; pt.rotation.z = Math.sin(lt * 1.5) * 0.01;
      const p = ease(clamp(lt / d)); look(lerp(-6, 3.5, p), lerp(5.5, 4.0, p), lerp(15, 11, p), 0.6, 3.0, -2); };
  },
  // 19.6-22.5 close on the gamer: cheek pressed to the bark, handheld glowing: "Don't move. I'm in a ranked match."
  gamerCU(S) {
    const ps = forest(S, { clear: 4 }); const pt = pine(S, 0, -2, 1.2, '#166534', 2.4); const gm = gamer(); gm.g.position.set(0.95, 0, -2); gm.g.rotation.y = -Math.PI / 2 + 0.5; S.scene.add(gm.g); const hh = handheld(); hh.position.set(0, -1.25, 0.3); hh.rotation.x = 1.2; gm.armR.add(hh);
    post = (lt) => { tag(1.3, 4.4, -1.6, 'PING: 1 MS', lt, 0.5, { size: 44, bg: '#7e22ce' }); sparkleAt([[1.9, 2.6, -1.0]], lt, 0.5); };
    return (lt, d) => { gm.armL.rotation.x = -1.4; gm.armL.rotation.z = -0.5; gm.armR.rotation.x = -1.2 + Math.sin(lt * 20) * 0.04; gm.armR.rotation.z = 0.25; gm.head.rotation.y = 0.75; gm.setExpr(lt > 1.6 ? 'angry' : 'flat');
      const p = ease(clamp(lt / d)); look(lerp(4.2, 3.7, p), 3.3, lerp(3.6, 2.6, p), 0.7, 3.0, -1.9); };
  },
  // 22.5-23.7 wide: a whole line of gamers hugging pines, all with headsets
  pineLine(S) {
    forest(S, { clear: 12 }); const gs = [-6, -2, 2, 6].map((x, i) => { pine(S, x, -2, 1.1, '#166534', 2.4); const g = gamer({ spk: null, shirt: ['#7c3aed', '#0ea5e9', '#ef4444', '#22c55e'][i], skin: ['#8d5a3b', '#f1c27d', '#e0ac69', '#c68642'][i] }); g.g.position.set(x + 0.9, 0, -2); g.g.rotation.y = -Math.PI / 2; S.scene.add(g.g); return g; });
    post = (lt) => { gs.forEach((g, i) => wifiAt(g.g.position.x - 0.9, 9.0, -2, lt, { s: 70, ph: i, rings: false })); };
    return (lt, d) => { gs.forEach((g, i) => { g.armL.rotation.x = g.armR.rotation.x = -1.45; g.armL.rotation.z = -0.35; g.armR.rotation.z = 0.35; g.head.rotation.y = 0.9; g.setExpr('flat'); g.g.position.y = Math.abs(Math.sin(lt * 4 + i)) * 0.06; });
      const p = ease(clamp(lt / d)); look(lerp(-2, 2, p), 4.2, 15.5, 0, 3.2, -2); };
  },
  // 23.7-25.6 the witness stares in disbelief
  witnessStare(S) {
    forest(S, { clear: 6 }); pine(S, -3.5, -3, 1.1, '#166534', 2.4); const g = gamer({ spk: null }); g.g.position.set(-2.6, 0, -3); g.g.rotation.y = -Math.PI / 2; S.scene.add(g.g); const w = WIT(); w.g.position.set(1.2, 0, 1.6); w.g.rotation.y = -0.25; S.scene.add(w.g); const T = 0.1;
    post = (lt) => { dust([[1.2, 3.6, 1.6]], lt, T, 0.8); };
    return (lt, d) => { g.armL.rotation.x = g.armR.rotation.x = -1.45; g.armL.rotation.z = -0.35; g.armR.rotation.z = 0.35; g.head.rotation.y = 0.9;
      w.setExpr(lt < 0.5 ? 'shock' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.3 + Math.sin(lt * 7) * 0.4 : 0; w.armR.rotation.x = lt > 0.5 ? -1.0 - Math.sin(lt * 7) * 0.3 : 0; w.head.rotation.y = Math.sin(lt * 4) * 0.15;
      const p = ease(clamp(lt / d)); look(lerp(3.4, 2.8, p), 3.6, lerp(9.0, 7.6, p), 0.4, 2.9, 0.6, lt > T && lt < T + 0.35 ? 0.08 : 0, lt); };
  },
  // 25.6-27.0 the gamer wins: VICTORY, the pine's needles shake down
  gamerWin(S) {
    forest(S, { clear: 4 }); const pt = pine(S, 0, -2, 1.2, '#166534', 2.4); const gm = gamer({ spk: null }); gm.g.position.set(1.0, 0, -1.6); gm.g.rotation.y = -0.6; S.scene.add(gm.g); const hh = handheld(); hh.position.set(0, -1.25, 0.3); hh.rotation.x = 1.2; gm.armR.add(hh);
    post = (lt) => { bubbleTxt(W / 2, 520, 'VICTORY!', lt, 0.25, { size: 90, bg: '#fde047' }); confettiFall(lt, 0.25, 30); };
    return (lt, d) => { const k = back(clamp((lt - 0.2) / 0.35)); gm.armR.rotation.z = 2.8 * k; gm.armL.rotation.z = -2.8 * k; gm.armR.rotation.x = gm.armL.rotation.x = 0; gm.setExpr(lt > 0.2 ? 'smile' : 'flat'); gm.g.position.y = lt > 0.2 ? Math.abs(Math.sin((lt - 0.2) * 7)) * 0.5 : 0; pt.rotation.z = Math.sin(lt * 14) * 0.03 * Math.exp(-lt);
      const p = ease(clamp(lt / d)); look(lerp(3.2, 2.6, p), lerp(3.2, 2.8, p), lerp(9.0, 7.8, p), 0.8, 3.0, -1.6); };
  },
  // 27.0-29.6 a black car pulls up; the executive strides into the forest with a briefcase
  execArrive(S) {
    forest(S, { clear: 6, px: 0 }); const cr = car('#111827'); cr.position.set(-7, 0, 5.2); S.scene.add(cr); const e = exec({ spk: null }); e.g.rotation.y = 0; S.scene.add(e.g); const tl = makeChar({ shirt: '#111', pants: '#111', hair: '#111', skin: '#c68642', acc: 'shades', expr: 'flat', jacket: '#111' }); S.scene.add(tl.g);
    post = (lt) => { if (lt > 1.4) tag(e.g.position.x, 4.6, e.g.position.z, 'TELECOM CEO', lt, 1.4, { size: 44, bg: '#374151' }); };
    return (lt, d) => { cr.position.x = lerp(-14, -3.5, easeOut(clamp(lt / 1.0))); const k = clamp((lt - 0.9) / (d - 0.9)); e.g.position.set(lerp(-3.0, 0.6, k), 0, 3.4); e.g.rotation.y = Math.PI / 2 - 0.3; if (lt > 0.9) e.walk(lt, 0.45); e.setExpr('smug'); tl.g.position.set(e.g.position.x - 1.9, 0, e.g.position.z - 0.6); tl.g.rotation.y = Math.PI / 2 - 0.3; if (lt > 0.9) tl.walk(lt + 0.4, 0.4); else tl.g.position.y = 0;
      const p = ease(clamp(lt / d)); look(lerp(3, 2.0, p), lerp(4.2, 3.8, p), lerp(15, 12.5, p), lerp(-3, -0.5, p), 2.6, 3.4); };
  },
  // 29.6-32.3 he opens the briefcase full of cash at the trees: "I'll take every tree. And the bushes."
  execCash(S) {
    forest(S, { clear: 5 }); bush(S, -2.2, 0.4, 1.1); bush(S, 2.8, 0.2, 1.0); const e = exec(); e.g.position.set(0, 0, 2.2); e.g.rotation.y = 0.15; S.scene.add(e.g); const cs = cash(1.2); e.armR.add(cs); cs.position.set(0, -1.2, 0.35);
    post = (lt) => { if (lt > 1.6) bubbleTxt(...proj(-2.2, 3.0, 0.4).slice(0, 2), 'SOLD?', lt, 1.6, { size: 46, bg: '#bbf7d0' }); };
    return (lt, d) => { e.setExpr(lt > 1.4 ? 'smile' : 'smug'); e.armR.rotation.x = -1.5 + Math.sin(lt * 3) * 0.1; e.armR.rotation.z = Math.sin(lt * 2) * 0.1; e.armL.rotation.z = lt > 1.5 ? -0.9 : 0; e.head.rotation.y = lt > 1.5 ? -0.4 : 0.1;
      const p = ease(clamp(lt / d)); look(lerp(1.6, 1.0, p), 3.3, lerp(9.2, 7.6, p), 0, 2.8, 1.6); };
  },
  // 32.3-33.5 BONK: an acorn falls on his head; the trees decline
  acornBonk(S) {
    park(S, { oak: false, bench: false }); const t = oak(S, -1.5, -3.2, 1); const e = exec({ spk: null }); e.g.position.set(0.4, 0, 1.6); S.scene.add(e.g); const a = acorn(1.5); S.scene.add(a); const T = 0.45; const cs = cash(1.2); e.armR.add(cs); cs.position.set(0, -1.2, 0.35);
    post = (lt) => { bonkStars(...proj(0.4, 4.5, 1.6).slice(0, 2), lt, T); if (lt > T && lt < T + 0.12) impactFlash(lt, T); bubbleTxt(...proj(-2.2, 7.6, -2).slice(0, 2), 'NO.', lt, T + 0.25, { size: 70, bg: '#ffffff' }); };
    return (lt, d) => { a.position.set(0.4, lt < T ? lerp(9, 3.9, (lt / T) ** 2) : 3.9 + Math.sin(clamp((lt - T) / 0.4) * Math.PI) * 0.9, lt < T ? 1.6 : 1.6 + (lt - T) * 1.2); a.rotation.z = lt * 6; e.setExpr(lt < T ? 'smug' : 'shock'); e.g.scale.y = lt > T ? lerp(0.85, 1, back(clamp((lt - T) / 0.3))) : 1; e.armR.rotation.x = -1.5;
      look(2.2, 3.6, 8.6, 0.2, 3.4, 1.2, lt > T && lt < T + 0.3 ? 0.08 : 0, lt); };
  },
  // 33.5-35.0 the reporter follows the action with his mic: the exec stomps off rubbing his head
  reporterFollow(S) {
    const P = park(S, {}); const r = reporter(0, 4.6, -Math.PI / 2); S.scene.add(r.g); const e = exec({ spk: null, expr: 'angry' }); e.g.rotation.y = -Math.PI / 2; S.scene.add(e.g);
    post = (lt) => { wifiAt(0, 11.4, -4, lt, { s: 90 }); };
    return (lt, d) => { const k = lt / d; e.g.position.set(lerp(1.0, -3.0, k), 0, 4.0); e.walk(lt, 0.5); e.armR.rotation.x = -2.6; e.armR.rotation.z = 0.4; r.g.position.x = lerp(3.6, 0.8, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.5; r.setExpr('flat');
      look(lerp(4.2, 1.6, k), 3.8, 15.0, r.g.position.x - 1.4, 2.6, 3.2); };
  },
  // 35.0-38.4 reporter to camera, slow zoom, low drums
  reporterCam(S) {
    const P = park(S, {}); const r = reporter(0.2, 3.6, 0); S.scene.add(r.g);
    post = (lt) => { wifiAt(0, 11.4, -4, lt, { s: 80, a: 0.8 }); vignette(0.25 + 0.3 * clamp(lt / 3)); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat');
      const z = lerp(11.6, 8.2, ease(clamp(lt / d))); look(0.3, 3.5, z, 0.2, 3.5, 3.6); };
  },
  // 38.4-41.0 a scientist sweeps a beeping signal detector around the oaks, needle climbing
  traceScan(S) {
    const P = park(S, {}); const sc = scientist({ spk: null, expr: 'confused' }); sc.g.position.set(-2.6, 0, 2.0); sc.g.rotation.y = 0.6; S.scene.add(sc.g); const dt = new THREE.Group(); const db = box(0.5, 0.36, 0.3, lam('#facc15'), false, 0.02); dt.add(db); const an = box(0.05, 0.7, 0.05, lam('#111'), false, 0.01); an.position.set(0.15, 0.5, 0); dt.add(an); const lamp2 = glow('#ef4444'); const lb = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), lamp2); lb.position.set(0.15, 0.88, 0); dt.add(lb); dt.position.set(0, -1.25, 0.25); sc.armR.add(dt);
    post = (lt) => { const pct = Math.min(100, Math.floor(20 + lt * 40)); tag(sc.g.position.x + 0.6, 5.0, sc.g.position.z, 'SIGNAL ' + pct + '%', lt, 0.1, { size: 44, bg: pct >= 100 ? '#dc2626' : '#0e7490' }); };
    return (lt, d) => { const k = ease(clamp(lt / d)); sc.g.position.x = lerp(-3.4, -1.0, k); sc.g.position.z = lerp(2.4, 0.4, k); sc.walk(lt, 0.3); sc.armR.rotation.x = lerp(-1.2, -2.6, k) + Math.sin(lt * 8) * 0.05; sc.head.rotation.x = lerp(0, -0.5, k); sc.setExpr(lt > 1.8 ? 'shock' : 'confused'); lamp2.color.set(Math.sin(lt * (8 + lt * 14)) > 0 ? '#ef4444' : '#450a0a');
      look(lerp(3.0, 2.2, k), lerp(3.2, 2.4, k), lerp(10.5, 8.0, k), lerp(-1.5, -0.5, k), lerp(3.0, 4.6, k), 0); };
  },
  // 41.0-43.6 low angle up the tallest oak: a nest with glowing antennas; a bushy tail flicks
  nestPush(S) {
    const N = nestTop(S, { spk: null }); N.q.g.position.y = N.ny - 0.6;
    post = (lt) => { wifiAt(0.75, N.ny + 2.6, -4, lt, { s: 120 }); };
    return (lt, d) => { N.r.blink(lt); N.q.idle(lt); N.q.g.position.y = N.ny + lerp(-0.6, 0.32, back(clamp((lt - 1.4) / 0.4))); N.q.head.rotation.y = lt > 1.9 ? 0.3 : -0.5; N.q.setExpr(lt > 1.9 ? 'flat' : 'side');
      const p = easeOut(clamp(lt / d)); look(lerp(3.0, 1.8, p), lerp(1.8, N.ny + 1.8, p), lerp(9.0, 4.4, p), 0, lerp(6.5, N.ny + 1.0, p), -4); };
  },
  // 43.6-47.8 reveal close-up, total seriousness, with the password card
  reveal(S) {
    const N = nestTop(S, { spk: 'q' }); const card = labelBox(1.3, 0.9, 0.04, ['WI-FI', 'acorn123'], '#fef9c3', '#1f2937', 70); card.position.set(0.75, N.ny + 1.35, -3.85); card.rotation.y = -0.25; S.scene.add(card);
    post = (lt) => { vignette(0.35 + 0.1 * clamp(lt / 3)); if (lt > 2.1) bubbleTxt(W / 2, 330, 'PREMIUM = 2 WALNUTS', lt, 2.1, { size: 58, bg: '#fde68a' }); };
    return (lt, d) => { N.r.blink(lt); N.q.idle(lt); N.q.setExpr('flat'); N.q.armR.rotation.x = lt > 0.3 && lt < 2.0 ? -1.2 : -0.3; N.q.armR.rotation.z = lt > 0.3 && lt < 2.0 ? 0.6 : 0; N.q.armL.rotation.x = lt > 2.3 ? -1.4 : 0; N.q.armL.rotation.z = lt > 2.3 ? -0.3 : 0; N.q.nut.position.y = lt > 2.3 ? 0.66 + Math.abs(Math.sin(lt * 3)) * 0.08 : 0.66;
      const p = ease(clamp(lt / d)); look(lerp(1.0, 0.6, p), N.ny + 1.9, lerp(1.2, 0.5, p), 0.15, N.ny + 1.45, -4); };
  },
  // 47.8-49.3 hold: reporter and witness at the foot of the oak, staring up; music stopped
  holdReact(S) {
    const P = park(S, {}); const r = reporter(-1.4, 2.6, 0.2); r.spk = null; S.scene.add(r.g); const w = WIT({ expr: 'flat', spk: null }); w.g.position.set(1.4, 0, 2.6); w.g.rotation.y = -0.2; S.scene.add(w.g);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); r.head.rotation.x = -0.35; w.head.rotation.x = -0.35; r.armR.rotation.x = -1.3; r.head.rotation.y = lt > 0.9 ? -0.5 : 0; w.head.rotation.y = lt > 1.0 ? 0.5 : 0;
      look(0, 2.6, lerp(10.6, 10.0, lt / d), 0, 3.4, 2.0); };
  },
  // 49.3-51.5 the student finds a walnut stash at the roots marked DO NOT EAT, and crunches one
  snackEat(S) {
    const P = park(S, {}); const pile = []; for (let i = 0; i < 9; i++) { const w = walnut(1.2); w.position.set(-0.6 + (i % 3) * 0.32, 0.15 + Math.floor(i / 3) * 0.26, -2.4 + (i % 2) * 0.2); S.scene.add(w); pile.push(w); } const sg = labelBox(1.4, 0.8, 0.05, ['MY SNACKS', 'DO NOT EAT'], '#fef3c7', '#b91c1c', 60); sg.position.set(1.1, 1.2, -2.9); sg.rotation.x = -0.1; S.scene.add(sg); const pole = box(0.08, 1.0, 0.08, lam('#7c4a1e'), false, 0.01); pole.position.set(1.1, 0.5, -2.95); S.scene.add(pole);
    const c = student(1, { expr: 'smile' }); c.g.position.set(-0.2, 0, -0.9); c.g.rotation.y = Math.PI * 0.95; S.scene.add(c.g); const hw = walnut(1.1); c.armR.add(hw); hw.position.set(0, -1.25, 0.25); const T = 1.0;
    post = (lt) => { if (lt > T) crumbs(...proj(-0.2, 3.0, -1.2).slice(0, 2), lt, T); if (lt > T) bubbleTxt(...proj(0.9, 4.4, -1.2).slice(0, 2), 'CRUNCH', lt, T, { size: 50, bg: '#ffffff' }); };
    return (lt, d) => { const k = clamp(lt / 0.7); c.g.rotation.y = lerp(Math.PI * 0.95, 0.15, ease(clamp((lt - 0.5) / 0.4))); c.armR.rotation.x = lt < 0.5 ? lerp(0, -0.9, k) : lerp(-0.9, -2.5, ease(clamp((lt - 0.6) / 0.35))); c.armR.rotation.z = lt > 0.6 ? 0.35 : 0; hw.visible = lt < T + 0.1; c.setExpr(lt > T ? 'smile' : 'smug'); c.head.rotation.x = lt > T ? Math.sin(lt * 20) * 0.05 : 0;
      const p = ease(clamp(lt / d)); look(lerp(2.6, 2.0, p), lerp(3.2, 3.0, p), lerp(7.8, 6.4, p), 0.2, 2.4, -1.4); };
  },
  // 51.5-54.3 the squirrel glares, yanks the router plug: "That's it. Everyone is disconnected."
  squirrelUnplug(S) {
    const N = nestTop(S, { spk: 'q', expr: 'angry', qry: 0.35 }); const cable = box(0.06, 0.06, 1.2, lam('#111'), false, 0.01); S.scene.add(cable); const plug = box(0.18, 0.16, 0.24, lam('#e5e7eb'), false, 0.015); N.q.armR.add(plug); plug.position.set(0, -0.6, 0.1); const T = 0.6;
    post = (lt) => { if (lt > T) sparks(...proj(0.75, N.ny + 0.6, -3.6).slice(0, 2), lt, T, 0.7); vignette(0.3); };
    return (lt, d) => { N.q.idle(lt); N.q.setExpr('angry'); N.q.armR.rotation.x = lt < T ? -0.8 : lerp(-0.8, -2.4, back(clamp((lt - T) / 0.3))); N.q.armR.rotation.z = 0.5; if (lt < T) N.r.blink(lt); else N.r.red(lt); N.q.g.updateMatrixWorld(true); const v = new THREE.Vector3(); plug.getWorldPosition(v); cable.position.set((v.x + 0.75) / 2, (v.y + N.ny + 0.4) / 2, (v.z - 3.8) / 2); cable.lookAt(v); cable.visible = true;
      const p = ease(clamp(lt / d)); look(lerp(1.5, 1.0, p), N.ny + 1.9, lerp(1.5, 0.9, p), 0.1, N.ny + 1.4, -4, lt > T && lt < T + 0.3 ? 0.05 : 0, lt); };
  },
  // 54.3-55.7 the whole park goes dark: NO SIGNAL, students and the gamer collapse in despair
  disconnect(S) {
    const P = park(S, {}); const st = [[-3.2, 1.4, 0.3], [3.2, 1.0, -0.3]].map(([x, z, ry], i) => sitAt(S, student(i + 1), x, z, ry)); const gm = gamer({ spk: null }); gm.g.position.set(0.2, 0, 2.6); S.scene.add(gm.g); const e = exec({ spk: null, expr: 'shock' }); e.g.position.set(-6.0, 0, 3.0); e.g.rotation.y = 0.5; S.scene.add(e.g);
    post = (lt) => { wifiAt(0, 11.4, -4, lt, { s: 150, lit: 0, rings: false, col: '#94a3b8', x: 0.15 }); bubbleTxt(W / 2, 300, 'NO SIGNAL', lt, 0.35, { size: 80, bg: '#ef4444', fg: '#ffffff' }); };
    return (lt, d) => { st.forEach((c, i) => { c.lap.screen.color.set(lt > 0.15 ? '#1f2937' : '#a5f3fc'); c.setExpr(lt > 0.2 ? 'shock' : 'smile'); c.armL.rotation.z = lt > 0.3 ? -2.6 : 0; c.armR.rotation.z = lt > 0.3 ? 2.6 : 0; });
      gm.setExpr(lt > 0.2 ? 'shock' : 'flat'); const k = ease(clamp((lt - 0.2) / 0.4)); gm.legL.rotation.x = gm.legR.rotation.x = -1.4 * k; gm.g.position.y = -0.55 * k; gm.armL.rotation.z = -2.7 * k; gm.armR.rotation.z = 2.7 * k; gm.head.rotation.x = -0.4 * k; e.setExpr('shock'); e.armR.rotation.x = -2.4;
      const p = ease(clamp(lt / d)); look(lerp(0, 0.4, p), lerp(5.5, 5.0, p), lerp(15.5, 13.5, p), 0, 3.4, 0, lt > 0.15 && lt < 0.45 ? 0.07 : 0, lt); };
  },
  // 55.7-58.4 reporter silently lowers his mic; the squirrel up in the oak munches a walnut
  reporterLower(S) {
    const N = nestTop(S, { spk: null, expr: 'smug', os: 0.7 }); const r = reporter(0.4, 4.6, 0.05); S.scene.add(r.g); r.spk = null; const T = 0.6;
    post = (lt) => { wifiAt(0, N.ny + 2.4, -4, lt, { s: 90, lit: 0, rings: false, col: '#94a3b8' }); };
    return (lt, d) => { N.q.idle(lt); N.r.blink(lt, false); N.q.armL.rotation.x = -1.6 + Math.sin(lt * 8) * 0.15; N.q.nut.position.y = 0.66;
      const k = easeOut(clamp((lt - T) / 1.3)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > T ? lerp(0, 0.12, ease(clamp((lt - T) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.7, 0.5, p), 4.6, lerp(13.4, 12.4, p), 0.3, 5.0, 0); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['oakPush', 1.9], ['phonesUp', 4.0], ['witnessShout', 5.5],
  ['campTrack', 8.0], ['studentTalk', 10.0], ['campReact', 13.1], ['reporterDay', 14.3],
  ['pineWide', 17.4], ['gamerCU', 19.6], ['pineLine', 22.5], ['witnessStare', 23.7], ['gamerWin', 25.6],
  ['execArrive', 27.0], ['execCash', 29.6], ['acornBonk', 32.3], ['reporterFollow', 33.5], ['reporterCam', 35.0],
  ['traceScan', 38.4], ['nestPush', 41.0], ['reveal', 43.6], ['holdReact', 47.8],
  ['snackEat', 49.3], ['squirrelUnplug', 51.5], ['disconnect', 54.3], ['reporterLower', 55.7],
  ['endCardShot', 58.4, { noGround: true }],
].map(([n, t, w]) => [n, t, { noGround: true, ...(w || {}) }]);
const BLACK_AT = 58.4;
const HL = new Set(['TREES', 'BROADCASTING', 'INTERNET', 'SIGNALS.', 'WHY.', 'BING', 'BONG,', 'COOKED!', 'STUDENTS', 'OAK', 'FIVE', 'BARS.', 'ONLINE', 'LIVE', 'NORMAL', 'GAMER', 'PINE', 'PING.', 'RANKED', 'MATCH.', 'HAND!', 'TELECOM', 'EXECUTIVE', 'FOREST.', 'EVERY', 'TREE.', 'BUSHES.', 'EXPLANATION.', 'SIGNAL', 'NEST.', 'PASSWORD', 'ACORN', 'PREMIUM', 'WALNUTS.', 'SNACKS.', "THAT'S", 'DISCONNECTED.']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], u: ['STUDENT', '#fdba74'], g: ['GAMER', '#d8b4fe'], e: ['TELECOM CEO', '#cbd5e1'], q: ['SQUIRREL', '#fdba74'] };
