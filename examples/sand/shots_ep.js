
// ================= Episode 35: Sandwiches become lawyers =================
function faceSandwich(o = {}) {
  const g = new THREE.Group(); const bread = o.bread || '#e8b06a'; const crust = lam(o.crust || '#a0632b'); const bm = lam(bread); const cur = { e: o.expr || 'flat', open: false }; const acc = o.acc || '';
  [-0.35, 0.35].forEach(x => { const l = box(0.2, 0.75, 0.2, lam('#1f2937'), false, 0.02); l.position.set(x, 0.38, 0); g.add(l); const f = box(0.3, 0.14, 0.4, lam('#111'), false, 0.02); f.position.set(x, 0.07, 0.08); g.add(f); });
  const b0 = box(1.6, 0.45, 1.0, bm); b0.position.y = 0.98; g.add(b0);
  const ham = box(1.7, 0.12, 1.08, lam(o.fill || '#f9a8d4'), false, 0.02); ham.position.y = 1.27; g.add(ham);
  const ch = box(1.76, 0.08, 1.12, lam('#facc15'), false, 0.02); ch.position.y = 1.37; g.add(ch);
  const let_ = box(1.86, 0.1, 1.16, lam('#4ade80'), false, 0.02); let_.position.y = 1.46; g.add(let_);
  const b1 = box(1.6, 1.1, 1.0, bm); b1.position.y = 2.06; g.add(b1); const dome = box(1.2, 0.28, 1.0, bm); dome.position.y = 2.74; g.add(dome);
  [-0.86, 0.86].forEach(x => { const c = box(0.12, 1.1, 1.02, crust, false, 0); c.position.set(x, 2.06, 0); g.add(c); });
  const fm = new THREE.MeshToonMaterial({ map: faceTex(bread, cur.e, acc, false, false), gradientMap: grad }); const face = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.05), fm); face.position.set(0, 2.08, 0.51); g.add(face);
  const armL = new THREE.Group(), armR = new THREE.Group();
  [armL, armR].forEach((a, i) => { a.position.set(i ? 0.98 : -0.98, 1.45, 0); const m = box(0.2, 0.8, 0.2, lam('#1f2937'), false, 0.02); m.position.y = -0.38; a.add(m); const h = box(0.26, 0.24, 0.26, lam('#f8fafc'), false, 0.02); h.position.y = -0.82; a.add(h); g.add(a); });
  if (o.tie) { const k = box(0.3, 0.2, 0.08, lam('#16a34a'), false, 0.02); k.position.set(0, 1.18, 0.56); g.add(k); const t = box(0.34, 0.62, 0.06, lam('#22c55e'), false, 0.02); t.position.set(0, 0.84, 0.54); t.rotation.z = 0.06; g.add(t); }
  if (o.case) { const bc = box(0.8, 0.6, 0.22, lam('#78350f'), true, 0.03); bc.position.set(0, -1.1, 0); armR.add(bc); }
  if (o.net) { const n = box(1.3, 0.22, 1.06, lam('#f1f5f9'), false, 0.02); n.position.y = 2.95; g.add(n); }
  if (o.scale) g.scale.setScalar(o.scale);
  const api = { g, armL, armR, spk: o.spk || null, head: { rotation: {} },
    setExpr(e) { if (e === cur.e) return; cur.e = e; fm.map = faceTex(bread, e, acc, false, cur.open); fm.needsUpdate = true; },
    setMouth(op) { if (op === cur.open) return; cur.open = op; fm.map = faceTex(bread, cur.e, acc, false, op); fm.needsUpdate = true; } };
  CHARS.push(api); return api;
}
const LAWYER = (o = {}) => faceSandwich({ bread: '#d9984a', crust: '#8a4b1c', fill: '#fca5a5', acc: 'glasses', tie: true, case: true, expr: 'flat', spk: 'l', ...o });
const HAM = (o = {}) => faceSandwich({ bread: '#f2c98a', fill: '#f472b6', expr: 'angry', spk: 'h', ...o });
function lunchbox(col, expr = 'smile', o = {}) {
  const g = new THREE.Group(); const cm = lam(col); const cur = { e: expr, open: false };
  const b = box(1.0, 0.75, 0.55, cm); b.position.y = 0.38; g.add(b); const lid = box(1.04, 0.14, 0.6, lam(o.lid || '#f8fafc'), false, 0.02); lid.position.y = 0.8; g.add(lid);
  const h1 = box(0.08, 0.26, 0.08, lam('#111'), false, 0); h1.position.set(-0.25, 1.0, 0); g.add(h1); const h2 = h1.clone(); h2.position.x = 0.25; g.add(h2); const h3 = box(0.58, 0.08, 0.08, lam('#111'), false, 0); h3.position.y = 1.13; g.add(h3);
  const fm = new THREE.MeshToonMaterial({ map: faceTex(col, expr, '', false, false), gradientMap: grad }); const face = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.58), fm); face.position.set(0, 0.38, 0.28); g.add(face);
  const api = { g, spk: o.spk || null, head: { rotation: {} }, setExpr(e) { if (e === cur.e) return; cur.e = e; fm.map = faceTex(col, e, '', false, cur.open); fm.needsUpdate = true; }, setMouth(op) { if (op === cur.open) return; cur.open = op; fm.map = faceTex(col, cur.e, '', false, op); fm.needsUpdate = true; } };
  CHARS.push(api); return api;
}
const LB_COLS = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#ec4899', '#14b8a6', '#f97316'];
function gavel() { const g = new THREE.Group(); const h = box(0.1, 0.8, 0.1, lam('#92400e'), false, 0.02); g.add(h); const hd = box(0.28, 0.28, 0.6, lam('#78350f'), false, 0.03); hd.position.y = -0.42; g.add(hd); return g; }
function judge(o = {}) { const c = makeChar({ shirt: '#111827', jacket: '#111827', pants: '#111827', coat: '#111827', dress: '#111827', hair: '#6b7280', long: true, skin: '#c68642', acc: 'glasses', lashes: true, expr: 'flat', spk: 'j', ...o }); const gv = gavel(); gv.position.set(0, -1.3, 0.3); gv.rotation.x = Math.PI / 2; c.armR.add(gv); const col = box(0.9, 0.12, 0.2, lam('#f8fafc'), false, 0.02); col.position.set(0, 2.45, 0.32); c.g.add(col); return c; }
function courtroom(S, o = {}) {
  room(S, 18, 16, 8, '#c08552', '#6b3f1d', { light: 26, ceil: '#e7d3b5' });
  const pan = box(17.6, 2.2, 0.1, lam('#8a5a2b'), false, 0); pan.position.set(0, 1.1, -7.85); S.scene.add(pan);
  const plat = box(7, 0.9, 3, lam('#7c2d12')); plat.position.set(0, 0.45, -6.4); S.scene.add(plat);
  const bench = box(6.4, 2.7, 1.4, lam('#9a3412')); bench.position.set(0, 1.35, -5.2); S.scene.add(bench); const bt = box(6.7, 0.16, 1.6, lam('#7c2d12'), false, 0.03); bt.position.set(0, 2.78, -5.2); S.scene.add(bt);
  const seal = labelBox(4.8, 1.5, 0.1, ['COURT OF', 'LUNCH'], '#fde68a', '#7c2d12', 110); seal.position.set(0, 6.3, -7.8); S.scene.add(seal);
  const wstand = box(2.0, 1.4, 1.6, lam('#9a3412')); wstand.position.set(5.0, 0.7, -3.6); S.scene.add(wstand);
  [-4, 4].forEach(x => { const t = box(3.4, 0.16, 1.4, lam('#a16207')); t.position.set(x, 1.5, 0); S.scene.add(t); [[-1.5, -0.55], [1.5, -0.55], [-1.5, 0.55], [1.5, 0.55]].forEach(([dx, dz]) => { const l = box(0.14, 1.5, 0.14, lam('#78350f'), false, 0.02); l.position.set(x + dx, 0.75, dz); S.scene.add(l); }); });
  if (o.jury !== false) { const jb = box(2.6, 1.0, 5.0, lam('#9a3412')); jb.position.set(-7.4, 0.5, -3.4); S.scene.add(jb); const jt = box(2.6, 0.8, 5.0, lam('#7c2d12')); jt.position.set(-8.2, 1.4, -3.4); S.scene.add(jt); }
}
function juryBoxes(S, expr = 'shock') { const ls = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const b = lunchbox(LB_COLS[(i + r * 4) % 8], expr); b.g.position.set(-7.0 - r * 0.9, 1.0 + r * 0.8, -5.2 + i * 1.2); b.g.rotation.y = Math.PI / 2; S.scene.add(b.g); ls.push(b); } return ls; }
function galleryBoxes(S, n = 10, expr = 'smile') { const ls = []; for (let i = 0; i < n; i++) { const b = lunchbox(LB_COLS[i % 8], expr); const row = Math.floor(i / 5); b.g.position.set(-4.4 + (i % 5) * 2.2, 0, 2.8 + row * 1.8); b.g.rotation.y = Math.PI; S.scene.add(b.g); ls.push(b); } return ls; }
function evidencePlate(S, x, y, z) { const p = mesh(new THREE.CylinderGeometry(0.7, 0.6, 0.08, 20), lam('#f8fafc'), 0.02); p.position.set(x, y, z); S.scene.add(p); const ring = mesh(new THREE.TorusGeometry(0.34, 0.03, 6, 20), lam('#16a34a'), 0); ring.rotation.x = Math.PI / 2; ring.scale.set(1, 0.4, 1); ring.position.set(x, y + 0.06, z); S.scene.add(ring); const tg = labelBox(1.5, 0.5, 0.06, ['PICKLE:', 'MISSING'], '#fef08a', '#111', 90); tg.position.set(x + 1.3, y + 0.05, z + 0.3); tg.rotation.x = -1.2; tg.rotation.z = 0.2; S.scene.add(tg); }
function magnifier() { const g = new THREE.Group(); const h = box(0.1, 0.6, 0.1, lam('#111'), false, 0.02); g.add(h); const r = mesh(new THREE.TorusGeometry(0.3, 0.05, 6, 20), lam('#111'), 0); r.position.y = -0.6; g.add(r); const gl = new THREE.Mesh(new THREE.CircleGeometry(0.28, 20), new THREE.MeshBasicMaterial({ color: '#bae6fd', transparent: true, opacity: 0.4, side: THREE.DoubleSide })); gl.position.y = -0.6; g.add(gl); return g; }
function picFrame(w = 2.4, h = 3.4) { const g = new THREE.Group(); const m = lam('#d4a017'); [[0, h / 2, w + 0.3, 0.3], [0, -h / 2, w + 0.3, 0.3]].forEach(([x, y, ww, hh]) => { const b = box(ww, hh, 0.25, m, false, 0.03); b.position.set(x, y, 0); g.add(b); }); [-w / 2, w / 2].forEach(x => { const b = box(0.3, h, 0.25, m, false, 0.03); b.position.set(x, 0, 0); g.add(b); }); return g; }
function cafeteria(S) {
  room(S, 16, 12, 7, '#bfdbfe', '#e5e7eb', { light: 24 });
  const ct = box(10, 1.4, 1.4, lam('#94a3b8')); ct.position.set(0, 0.7, -1.6); S.scene.add(ct); const top = box(10.2, 0.12, 1.5, lam('#e2e8f0'), false, 0.03); top.position.set(0, 1.46, -1.6); S.scene.add(top);
  [-3, 0, 3].forEach((x, i) => { const tr = box(1.6, 0.25, 1.0, lam(['#fde68a', '#fecaca', '#bbf7d0'][i]), false, 0.02); tr.position.set(x, 1.65, -1.6); S.scene.add(tr); });
  const sg = labelBox(5.2, 1.8, 0.1, ['COMMUNITY', 'LUNCH SERVICE'], '#1e3a8a', '#fde047', 90); sg.position.set(0, 5.0, -5.85); S.scene.add(sg);
}
function ladle() { const g = new THREE.Group(); const h = box(0.08, 0.8, 0.08, lam('#9ca3af'), false, 0.02); g.add(h); const b = box(0.3, 0.16, 0.3, lam('#9ca3af'), false, 0.02); b.position.y = -0.45; g.add(b); return g; }
// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    street(S, 12); const L = LAWYER({ spk: null }); L.g.position.set(-3, 0, 1.6); S.scene.add(L.g); const ps = [0, 1].map(i => { const c = folk(i + 2, { expr: 'shock' }); c.g.position.set(1.5 + i * 2.6, 0, 1.2); c.g.rotation.y = -0.7; S.scene.add(c.g); return c; });
    return (lt, d) => { L.g.position.x = -3 + lt * 0.9; L.g.position.y = Math.abs(Math.sin(lt * 7)) * 0.08; L.g.rotation.y = 0.6; L.armL.rotation.x = Math.sin(lt * 7) * 0.4; const p = easeOut(clamp(lt / d)); look(lerp(-1, 0, p), lerp(6, 4.6, p), lerp(24, 16, p), 0, 2.2, 1.6); };
  },
  sandPush(S) {
    street(S, 12); const L = LAWYER({ spk: null }); L.g.position.set(0, 0, 1.6); S.scene.add(L.g);
    return (lt, d) => { L.setExpr(lt < 1.0 ? 'flat' : 'smug'); L.armL.rotation.z = -0.2; const p = easeOut(clamp(lt / 1.4)); look(lerp(0.8, 0.4, p), lerp(3.2, 2.4, p), lerp(14, 6.6, p), 0, 1.9, 1.6); };
  },
  peopleLook(S) {
    street(S, 12); const cs = [[-2.6, 'shock', 0], [0, 'confused', 2], [2.6, 'shock', 4]].map(([x, e, i]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 1.4); c.g.rotation.y = 0.5; S.scene.add(c.g); return c; }); const L = LAWYER({ spk: null, expr: 'smug' }); L.g.position.set(6, 0, 3.4); L.g.rotation.y = -0.9; S.scene.add(L.g);
    return (lt, d) => { cs.forEach((c, i) => { c.armL.rotation.z = -0.4 - Math.sin(lt * 9 + i) * 0.2; }); const p = ease(clamp(lt / d)); look(lerp(-1.0, -0.4, p), 3.4, lerp(12, 11, p), 2.0, 2.2, 2.2); };
  },
  witnessShout(S) {
    street(S, 12); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const T = 0.3;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.4, 3.0, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  kitchenToast(S) {
    kitchen(S); const h = HAM({ spk: null, expr: 'flat', scale: 0.42 }); h.g.position.set(0.3, 1.7, -1.4); h.g.rotation.y = 0.2; S.scene.add(h.g); const c = folk(1, { expr: 'smile' }); c.g.position.set(-1.6, 0, -0.2); c.g.rotation.y = 0.9; S.scene.add(c.g); const T = 1.6;
    post = (lt) => { if (lt > T && lt < T + 0.8) shockLines(...proj(0.3, 3.0, -1.4).slice(0, 2), lt, '#fca5a5'); };
    return (lt, d) => { c.armR.rotation.x = lt < T ? lerp(0, -1.4, clamp(lt / 1.0)) : -1.4; c.setExpr(lt > T ? 'shock' : 'smile'); h.setExpr(lt > T ? 'angry' : 'flat'); if (lt > T) { h.g.position.y = 1.7 + Math.abs(Math.sin((lt - T) * 8)) * 0.12; } const p = ease(clamp(lt / d)); look(lerp(-1.4, -0.6, p), 3.2, lerp(5.6, 5.0, p), -0.3, 2.0, -1.4); };
  },
  hamCU(S) {
    kitchen(S); const h = HAM({ scale: 0.42 }); h.g.position.set(0.3, 1.7, -1.4); S.scene.add(h.g);
    post = (lt) => { if (lt < 0.6) shockLines(...proj(0.3, 3.0, -1.4).slice(0, 2), lt, '#fca5a5'); };
    return (lt, d) => { h.armR.rotation.z = 2.6 + Math.sin(lt * 10) * 0.15; h.armL.rotation.z = -0.3; h.setExpr('angry'); const p = ease(clamp(lt / d)); look(lerp(0.5, 0.2, p), 2.75, lerp(1.6, 1.3, p), 0.3, 2.55, -1.4); };
  },
  reporterKitchen(S) {
    kitchen(S); const r = reporter(0.6, 1.4, -0.1); S.scene.add(r.g); const h = HAM({ spk: null, scale: 0.42, expr: 'angry' }); h.g.position.set(-1.6, 1.7, -1.4); h.g.rotation.y = 0.4; S.scene.add(h.g);
    post = (lt) => { if (lt < 0.3) star(...proj(1.5, 3.1, 2.2).slice(0, 2), 70, 1); };
    return (lt, d) => { h.armR.rotation.z = 2.4 + Math.sin(lt * 9) * 0.2; r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(1.0, 0.2, p), 3.4, lerp(8.6, 7.6, p), -0.2, 2.7, 0.4); };
  },
  courtWide(S) {
    courtroom(S); const j = judge({ spk: null }); j.g.position.set(0, 0.9, -6.4); S.scene.add(j.g); const gb = galleryBoxes(S, 10, 'smile'); const jb = juryBoxes(S, 'smile');
    return (lt, d) => { gb.forEach((b, i) => { b.g.position.y = Math.abs(Math.sin(lt * 5 + i)) * 0.12; }); const p = ease(clamp(lt / d)); look(lerp(-1, 1, p), lerp(7.5, 6.5, p), lerp(17, 15, p), 0, 2.2, -1.5); };
  },
  judgeOrder(S) {
    courtroom(S); const j = judge(); j.g.position.set(0, 0.9, -6.4); S.scene.add(j.g); const hits = [0.25, 0.9, 1.4];
    post = (lt) => hits.forEach(t => { if (lt > t && lt < t + 0.25) shockLines(...proj(0.6, 3.0, -5.2).slice(0, 2), lt, '#fde047'); });
    return (lt, d) => { let a = -1.9; hits.forEach(t => { const k = lt - t; if (k > -0.2 && k < 0.25) a = -1.9 - 0.6 * Math.cos(clamp((k + 0.2) / 0.45) * Math.PI * 2) * 0.5 - 0.3; }); j.armR.rotation.x = a; j.setExpr('angry'); const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 4.3, lerp(-0.6, -1.4, p), 0, 3.9, -6.4); };
  },
  jury(S) {
    courtroom(S); const jb = juryBoxes(S, 'shock');
    return (lt, d) => { jb.forEach((b, i) => { b.g.rotation.y = Math.PI / 2 + Math.sin(lt * 3 + i) * 0.25; b.setExpr(i % 3 ? 'shock' : 'worried'); }); const p = ease(clamp(lt / d)); look(lerp(-1.4, -2.0, p), 2.6, lerp(-1.2, -1.6, p), -7.4, 1.8, -3.4); };
  },
  witnessStare(S) {
    courtroom(S); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g); const gb = galleryBoxes(S, 5, 'smile'); gb.forEach(b => { b.g.position.z += 2.2; b.g.position.x += 1.2; b.g.rotation.y = Math.PI - 0.4; });
    return (lt, d) => { w.setExpr(lt < 0.5 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0; const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(8.6, 7.4, p), -0.2, 3.0, 2.0); };
  },
  evidence(S) {
    courtroom(S); const j = judge({ spk: null }); j.g.position.set(0, 0.9, -6.0); S.scene.add(j.g); const mg = magnifier(); mg.position.set(0, -1.2, 0.3); j.armL.add(mg); evidencePlate(S, 0, 2.9, -5.0);
    post = (lt) => vignette(0.25);
    return (lt, d) => { j.armL.rotation.x = -1.2 + Math.sin(lt * 1.5) * 0.08; j.armL.rotation.z = 0.25; j.head.rotation.x = 0.35; j.setExpr(lt > 1.6 ? 'shock' : 'flat'); const p = ease(clamp(lt / d)); look(lerp(1.6, 1.0, p), 6.0, lerp(1.2, 0.4, p), 0.4, 3.2, -5.2); };
  },
  judgeAsk(S) {
    courtroom(S); const j = judge(); j.g.position.set(1.0, 0.9, -6.4); j.g.rotation.y = 0.5; S.scene.add(j.g); const h = HAM({ spk: null, expr: 'nervous', scale: 0.7 }); h.g.position.set(5.0, 1.4, -3.6); h.g.rotation.y = -0.6; S.scene.add(h.g);
    post = (lt) => sweat(lt, ...[5.4, 3.2, -3.4], 0.6);
    return (lt, d) => { j.setExpr('angry'); j.armL.rotation.x = -1.5; j.armL.rotation.z = -0.6; const p = ease(clamp(lt / d)); look(lerp(2.4, 2.8, p), 4.4, lerp(6.0, 5.2, p), 3.0, 3.0, -4.8); };
  },
  reporterFollow(S) {
    courtroom(S); const r = reporter(3, 1.8, -0.5); S.scene.add(r.g); const h = HAM({ spk: null, expr: 'nervous', scale: 0.7 }); h.g.position.set(5.0, 1.4, -3.6); h.g.rotation.y = -0.6; S.scene.add(h.g);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(4.0, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat'); const p = ease(k); look(lerp(6.0, 3.2, p), 3.8, lerp(10.5, 9.5, p), lerp(3.0, 1.0, p), 3.0, -1); };
  },
  reporterCam(S) {
    courtroom(S); const r = reporter(0.4, 1.6, 0.0); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); const z = lerp(9.6, 6.4, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 1.6); };
  },
  lawyerEnter(S) {
    courtroom(S); const L = LAWYER({ spk: null }); S.scene.add(L.g); const gb = galleryBoxes(S, 10, 'shock'); const j = judge({ spk: null }); j.g.position.set(0, 0.9, -6.4); S.scene.add(j.g);
    post = (lt) => { if (lt > 1.4) sparkleAt([[L.g.position.x, 3.2, L.g.position.z]], lt, 0.6); };
    return (lt, d) => { const k = ease(clamp(lt / 2.6)); L.g.position.set(lerp(8, 1.2, k), Math.abs(Math.sin(lt * 7)) * 0.06 * (1 - k), lerp(1.2, -1.6, k)); L.g.rotation.y = lerp(-1.2, 0, k); L.armL.rotation.x = Math.sin(lt * 7) * 0.4 * (1 - k); L.setExpr('flat'); gb.forEach((b, i) => b.g.rotation.y = Math.PI + Math.sin(i) * 0.2 + 0.4 * k); const p = ease(clamp(lt / d)); look(lerp(5, 3, p), 4.2, lerp(10, 9, p), lerp(4, 1.2, p), 2.2, -1.4); };
  },
  lawyerCU(S) {
    courtroom(S); const L = LAWYER(); L.g.position.set(0, 0, -1.6); S.scene.add(L.g);
    return (lt, d) => { L.setExpr('flat'); L.armL.rotation.x = lt > 0.8 ? -0.9 : 0; L.armL.rotation.z = lt > 0.8 ? 0.3 : 0; const p = ease(clamp(lt / d)); look(lerp(0.5, 0.2, p), 2.2, lerp(3.6, 3.0, p), 0, 1.85, -1.6); };
  },
  framed(S) {
    courtroom(S); const h = HAM({ spk: null, expr: 'nervous', scale: 0.8 }); h.g.position.set(0, 1.62, -3.8); S.scene.add(h.g); const f = picFrame(2.0, 2.8); f.position.set(0, 3.0, -3.3); S.scene.add(f); const ped = box(1.6, 1.6, 1.2, lam('#7c2d12')); ped.position.set(0, 0.8, -3.8); S.scene.add(ped);
    post = (lt) => { if (lt < 0.4) camFlash(lt, 0); sparkleAt([[-1.1, 4.4, -3.3], [1.1, 1.7, -3.3]], lt, 0.5); };
    return (lt, d) => { h.setExpr(lt > 1.0 ? 'worried' : 'nervous'); const p = ease(clamp(lt / d)); look(lerp(0.4, 0.1, p), 3.1, lerp(5.2, 4.6, p), 0, 3.0, -3.6); };
  },
  holdReact(S) {
    courtroom(S); const r = reporter(-0.9, 1.6, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0, 1.6); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => vignette(0.3);
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(7.8, 7.5, lt / d), 0.05, 2.9, 1.6); };
  },
  judgeHeard(S) {
    courtroom(S); const j = judge({ spk: null }); j.g.position.set(0, 0.9, -6.4); S.scene.add(j.g);
    return (lt, d) => { j.setExpr(lt < 0.8 ? 'flat' : 'smug'); j.head.rotation.x = 0.1; j.armR.rotation.x = -1.9; const p = ease(clamp(lt / d)); look(0, 4.3, lerp(0.4, -0.2, p), 0, 3.8, -6.4); };
  },
  sentence(S) {
    courtroom(S); const j = judge(); j.g.position.set(0, 0.9, -6.4); S.scene.add(j.g); const T = 2.3;
    post = (lt) => { impactFlash(lt, T); if (lt > T && lt < T + 0.4) shockLines(...proj(0.6, 3.0, -5.2).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { j.setExpr('flat'); const up = lt < T - 0.3 ? -2.6 : lt < T ? lerp(-2.6, -1.6, (lt - (T - 0.3)) / 0.3) : -1.6; j.armR.rotation.x = lt < 0.4 ? lerp(-1.9, -2.6, lt / 0.4) : up; const p = ease(clamp(lt / d)); look(lerp(0.5, 0.2, p), 4.5, lerp(2.0, 1.0, p), 0, 3.6, -6.4, lt > T && lt < T + 0.3 ? 0.06 : 0, lt); };
  },
  lunchService(S) {
    cafeteria(S); const stp = box(10, 0.6, 2.4, lam('#64748b'), false, 0); stp.position.set(0, 0.3, -3.2); S.scene.add(stp); const L = LAWYER({ spk: null, net: true, case: false, expr: 'flat' }); L.g.position.set(-1.9, 0.6, -3.0); S.scene.add(L.g); const h = HAM({ spk: null, net: true, expr: 'worried', scale: 0.8 }); h.g.position.set(0, 0.6, -2.9); S.scene.add(h.g); const j = judge({ spk: null, expr: 'smile', cap: '#f1f5f9' }); j.g.position.set(1.9, 0.6, -3.0); S.scene.add(j.g); const ld = ladle(); ld.position.set(0, -0.5, 0); L.armR.add(ld);
    const bs = [0, 1, 2, 3].map(i => { const b = lunchbox(LB_COLS[i + 2], 'smile'); b.g.position.set(-4.5 + i * 3, 0, 0.6); b.g.rotation.y = Math.PI; S.scene.add(b.g); return b; });
    return (lt, d) => { L.armR.rotation.x = -1.2 + Math.sin(lt * 4) * 0.4; bs.forEach((b, i) => { b.g.position.x = -4.5 + i * 3 + lt * 0.5; b.g.position.y = Math.abs(Math.sin(lt * 6 + i)) * 0.1; }); const p = ease(clamp(lt / d)); look(lerp(-0.6, 0.6, p), 3.8, lerp(9.0, 8.4, p), 0, 2.9, -2.6); };
  },
  reporterLower(S) {
    cafeteria(S); const r = makeChar({ ...REPORTER, cap: '#f1f5f9' }); micProp(r.armR); r.g.position.set(0.2, 0, 0.6); S.scene.add(r.g); 
    return (lt, d) => { const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.4, lerp(9.0, 8.2, p), 0.2, 2.8, 0.6); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['sandPush', 2.1], ['peopleLook', 4.2], ['witnessShout', 5.8],
  ['kitchenToast', 8.2], ['hamCU', 11.4], ['reporterKitchen', 15.0],
  ['courtWide', 17.6, { noGround: true }], ['judgeOrder', 20.4, { noGround: true }], ['jury', 22.4, { noGround: true }], ['witnessStare', 24.1, { noGround: true }],
  ['evidence', 26.9, { noGround: true }], ['judgeAsk', 30.8, { noGround: true }], ['reporterFollow', 33.2, { noGround: true }], ['reporterCam', 34.4, { noGround: true }],
  ['lawyerEnter', 38.3, { noGround: true }], ['lawyerCU', 42.1, { noGround: true }], ['framed', 44.4, { noGround: true }], ['holdReact', 46.3, { noGround: true }],
  ['judgeHeard', 47.8, { noGround: true }], ['sentence', 50.1, { noGround: true }], ['lunchService', 53.4, { noGround: true }], ['reporterLower', 56.0, { noGround: true }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['SANDWICHES', 'LEGAL', 'REPRESENTATION', 'WHY', 'GOOFY', 'EMERGENCY', 'HAM', 'TOASTED', 'OBJECTION', 'TOASTER', 'NORMAL', 'COURTROOM', 'LUNCHBOXES', 'ORDER', 'HAND', 'EVIDENCE', 'PICKLE', 'PICNIC', 'EXPLANATION', 'LAWYER', 'FRAMED', 'SLICES', 'SENTENCED', 'COMMUNITY', 'LUNCH', 'SERVICE']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], h: ['HAM SANDWICH', '#f9a8d4'], j: ['JUDGE', '#fde68a'], l: ['SANDWICH LAWYER', '#86efac'] };
