
// ================= Episode 36: Cars need compliments =================
function faceCar(o = {}) {
  const g = new THREE.Group(); const col = o.col || '#2563eb'; const cm = lam(col); const cur = { e: o.expr || 'flat', open: false };
  const body = box(4.4, 1.3, 2.2, cm); body.position.y = 1.05; g.add(body); const cab = box(2.4, 1.0, 2.0, cm); cab.position.set(-0.4, 2.2, 0); g.add(cab);
  const ws = box(0.1, 0.8, 1.8, lam('#bae6fd'), false, 0.02); ws.position.set(0.82, 2.2, 0); g.add(ws);
  const fm = new THREE.MeshToonMaterial({ map: faceTex(col, cur.e, ''), gradientMap: grad }); const face = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.1), fm); face.position.set(2.21, 1.1, 0); face.rotation.y = Math.PI / 2; g.add(face);
  [-0.7, 0.7].forEach(z => { const hl = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 12), lam('#fef9c3', { emissive: '#665c00' }), 0.03); hl.rotation.z = Math.PI / 2; hl.position.set(2.22, 0.6, z); g.add(hl); });
  const bump = box(0.2, 0.3, 2.3, lam(o.bumper || '#9ca3af'), false, 0.03); bump.position.set(2.3, 0.45, 0); if (o.dent) bump.rotation.y = 0.15; g.add(bump);
  [-1.4, 1.4].forEach(x => [-1.05, 1.05].forEach(z => { const w = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 10), lam('#111'), 0.03); w.rotation.x = Math.PI / 2; w.position.set(x, 0.45, z); g.add(w); }));
  if (o.taxi) { const sg = labelBox(1.0, 0.4, 0.4, ['TAXI'], '#facc15', '#111', 110); sg.position.set(-0.4, 2.9, 0); g.add(sg); }
  if (o.rust) { for (let i = 0; i < 6; i++) { const r = box(0.5, 0.3, 0.05, lam('#7c2d12'), false, 0); r.position.set(-1.6 + i * 0.6, 0.8 + (i % 2) * 0.4, 1.12); g.add(r); } }
  if (o.flower) { const st = box(0.06, 0.6, 0.06, lam('#16a34a'), false, 0); st.position.set(1.6, 2.0, 0.4); g.add(st); const fl = box(0.3, 0.3, 0.3, lam('#f472b6'), false, 0.02); fl.position.set(1.6, 2.35, 0.4); g.add(fl); }
  if (o.scale) g.scale.setScalar(o.scale);
  const api = { g, spk: o.spk || null, head: { rotation: {} },
    setExpr(e) { cur.e = e; fm.map = faceTex(col, e, '', false, cur.open); fm.needsUpdate = true; },
    setMouth(op) { if (op === cur.open) return; cur.open = op; fm.map = faceTex(col, cur.e, '', false, op); fm.needsUpdate = true; },
    rev(lt, a = 1) { g.position.y = Math.abs(Math.sin(lt * 30)) * 0.04 * a; g.rotation.x = Math.sin(lt * 25) * 0.01 * a; } };
  CHARS.push(api); return api;
}
function exhaustAt(c, lt, k = 0.8) { const p = new THREE.Vector3(-2.3, 0.6, 0.6); c.g.localToWorld(p); steam2([[p.x, p.y, p.z]], lt, k, '#d1d5db'); }
function driveway(S) { sidewalk(S); const h = makeHouse({ wall: '#f4a261', roof: '#264653', floors: 2 }); h.g.position.set(-5, 0, -6); S.scene.add(h.g); const dw = new THREE.Mesh(new THREE.PlaneGeometry(6, 8), lam('#9ca3af')); dw.rotation.x = -Math.PI / 2; dw.position.set(1.5, 0.03, -2); S.scene.add(dw); town(S, { rows: [[-18, 7]], minF: 1, maxF: 2, seed: 33, spacing: 9 }); tree(S, 7, -4, 0.8); }
function garage(S) { room(S, 18, 14, 7, '#e5e7eb', '#475569', { light: 22 }); const wb = labelBox(5, 2.6, 0.1, ['I AM', 'ENOUGH'], '#f8fafc', '#2563eb', 100); wb.position.set(0, 3.8, -6.8); S.scene.add(wb); const tools = box(3, 2, 0.4, lam('#dc2626')); tools.position.set(6, 1.0, -6.6); S.scene.add(tools); const sg = labelBox(4, 0.8, 0.08, ['GARAGE'], '#1f2937', '#facc15', 110); sg.position.set(0, 6.3, -6.85); S.scene.add(sg); }
function mechanic(o = {}) { const c = makeChar({ shirt: '#1d4ed8', pants: '#1d4ed8', hair: '#7c2d12', long: true, lashes: true, skin: '#c68642', expr: 'smile', spk: 'k', cap: '#dc2626', ...o }); const wr = box(0.16, 0.9, 0.16, lam('#9ca3af'), false, 0.02); wr.position.set(0, -1.4, 0.3); c.armR.add(wr); return c; }
function greg(o = {}) { return makeChar({ shirt: '#f97316', pants: '#334155', hair: '#111', skin: '#8d5a3b', expr: 'worried', spk: 'g', ...o }); }
function oldOwner(o = {}) { return makeChar({ shirt: '#a16207', jacket: '#78350f', pants: '#57534e', hair: '#e5e7eb', skin: '#f1c27d', acc: 'glasses', expr: 'worried', spk: null, ...o }); }
function bouquet() { const g = new THREE.Group(); const st = box(0.3, 0.8, 0.3, lam('#16a34a'), false, 0.02); g.add(st); [[-0.2, 0], [0.2, 0.05], [0, 0.2], [0, -0.15]].forEach(([x, z], i) => { const f = box(0.3, 0.3, 0.3, lam(['#f472b6', '#facc15', '#ef4444', '#c084fc'][i]), false, 0.02); f.position.set(x, 0.5, z); g.add(f); }); return g; }
function kneel(c) { c.legL.rotation.x = -1.4; c.legR.rotation.x = 0.1; c.g.position.y = -0.55; }
// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    street(S, 16); const cs = [0, 1, 2].map(i => { const c = faceCar({ col: ['#2563eb', '#dc2626', '#16a34a'][i], expr: 'flat' }); c.g.position.set(-8 + i * 8, 0, 5.2); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; }); const ps = [0, 1, 2].map(i => { const c = folk(i + 1, { expr: 'smile' }); c.g.position.set(-8 + i * 8 - 3, 0, 3.0); c.g.rotation.y = 1.0; S.scene.add(c.g); return c; });
    post = (lt) => ps.forEach(c => heartsAt(...proj(c.g.position.x, 4.2, 3.0).slice(0, 2), lt));
    return (lt, d) => { ps.forEach((c, i) => { c.armL.rotation.z = -1.2 - Math.sin(lt * 6 + i) * 0.3; c.armR.rotation.z = 1.2 + Math.sin(lt * 6 + i) * 0.3; }); const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6, 4.6, p), lerp(26, 18, p), 0, 2.4, 3); };
  },
  carPush(S) {
    street(S, 16); const c = faceCar({ col: '#a855f7', expr: 'flat' }); c.g.position.set(0, 0, 5.2); c.g.rotation.y = -Math.PI / 2; S.scene.add(c.g);
    return (lt, d) => { c.setExpr(lt < 1.0 ? 'flat' : 'smug'); const p = easeOut(clamp(lt / 1.4)); look(lerp(0.6, 0.3, p), lerp(2.6, 1.6, p), lerp(16, 10.6, p), 0, 1.2, 5.2); };
  },
  peopleLook(S) {
    street(S, 16); const cs = [[-2.6, 'shock', 0], [0, 'confused', 2], [2.6, 'shock', 4]].map(([x, e, i]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 1.4); S.scene.add(c.g); return c; }); cs.forEach(c => c.g.rotation.y = 0.5); const car2 = faceCar({ col: '#dc2626', expr: 'smug' }); car2.g.position.set(7, 0, 4.0); car2.g.rotation.y = Math.PI - 0.5; S.scene.add(car2.g);
    return (lt, d) => { cs.forEach((c, i) => { c.armL.rotation.z = -0.4 - Math.sin(lt * 9 + i) * 0.2; }); const p = ease(clamp(lt / d)); look(lerp(-1.0, -0.4, p), 3.4, lerp(12, 11, p), 2.0, 2.4, 2.2); };
  },
  witnessShout(S) {
    street(S, 16); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const T = 0.4;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.4, 3.0, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  gregDriveway(S) {
    driveway(S); const c = faceCar({ col: '#16a34a', expr: 'flat' }); c.g.position.set(1.5, 0, -2.6); c.g.rotation.y = -Math.PI / 2; S.scene.add(c.g); const g = greg({ spk: null }); g.g.position.set(-1.0, 0, 0.6); g.g.rotation.y = 0.7; kneel(g); S.scene.add(g.g);
    return (lt, d) => { g.armL.rotation.x = g.armR.rotation.x = -1.8 + Math.sin(lt * 4) * 0.2; g.setExpr('worried'); const p = ease(clamp(lt / d)); look(lerp(-4, -2, p), 3.4, lerp(7, 6, p), 0.4, 1.6, -1.4); };
  },
  gregCU(S) {
    driveway(S); const g = greg(); g.g.position.set(0, 0, 0.6); kneel(g); S.scene.add(g.g);
    post = (lt) => heartsAt(...proj(0, 3.6, 0.6).slice(0, 2), lt);
    return (lt, d) => { g.armL.rotation.x = g.armR.rotation.x = -1.9 + Math.sin(lt * 4) * 0.2; g.setExpr(lt > 2.0 ? 'nervous' : 'worried'); const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 2.6, lerp(4.6, 4.0, p), 0, 2.4, 0.6); };
  },
  carBlush(S) {
    driveway(S); const c = faceCar({ col: '#16a34a', expr: 'flat' }); c.g.position.set(0, 0, -1.0); c.g.rotation.y = -Math.PI / 2; S.scene.add(c.g); const T = 0.6;
    post = (lt) => { if (lt > T) { exhaustAt(c, lt); heartsAt(...proj(0, 3.2, 1.0).slice(0, 2), lt); } };
    return (lt, d) => { c.setExpr(lt > T ? 'love' : 'flat'); if (lt > T) c.rev(lt); const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 2.0, lerp(7.2, 6.6, p), 0, 1.2, 1.2); };
  },
  reporterStreet(S) {
    street(S, 16); const r = reporter(0.4, 1.8, -0.05); S.scene.add(r.g); const c = faceCar({ col: '#dc2626', expr: 'smug' }); c.g.position.set(-5, 0, 5.4); c.g.rotation.y = -0.4; S.scene.add(c.g);
    post = (lt) => { if (lt < 0.3) star(...proj(1.3, 3.1, 2.6).slice(0, 2), 70, 1); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 3.6, lerp(10.0, 8.4, p), 0.3, 2.9, 1.8); };
  },
  taxiRank(S) {
    street(S, 16); const ts = [0, 1, 2].map(i => { const c = faceCar({ col: '#facc15', expr: 'flat', taxi: true }); c.g.position.set(-7 + i * 5.2, 0, 5.4); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; }); const p0 = folk(2, { expr: 'worried' }); p0.g.position.set(-11, 0, 3.0); p0.g.rotation.y = Math.PI / 2; S.scene.add(p0.g);
    return (lt, d) => { p0.armR.rotation.z = 2.6 + Math.sin(lt * 9) * 0.2; ts.forEach((t, i) => t.setExpr('flat')); const p = ease(clamp(lt / d)); look(lerp(-10, -3, p), 3.4, 13, lerp(-9, -3, p), 1.8, 5); };
  },
  taxiCU(S) {
    street(S, 16); const t = faceCar({ col: '#facc15', expr: 'smug', taxi: true, spk: 't' }); t.g.position.set(0, 0, 5.4); t.g.rotation.y = -Math.PI / 2 + 0.2; S.scene.add(t.g);
    return (lt, d) => { t.setExpr('smug'); const p = ease(clamp(lt / d)); look(lerp(0.8, 0.4, p), 1.9, lerp(12.2, 11.6, p), 0, 1.4, 5.4); };
  },
  ovation(S) {
    street(S, 16); const t = faceCar({ col: '#facc15', expr: 'love', taxi: true }); t.g.position.set(5.5, 0, 4.6); t.g.rotation.y = Math.PI; S.scene.add(t.g); const cs = [-3.4, -1.4, 0.6].map((x, i) => { const c = folk(i, { expr: 'smile' }); c.g.position.set(x, 0, 2.6 + (i % 2) * 0.6); c.g.rotation.y = Math.PI / 2 - 0.4; S.scene.add(c.g); return c; });
    post = (lt) => confettiFall(lt, 0, 40);
    return (lt, d) => { cs.forEach((c, i) => { const s = Math.sin(lt * 18 + i); c.armL.rotation.x = c.armR.rotation.x = -1.3; c.armL.rotation.z = -0.5 + s * 0.4; c.armR.rotation.z = 0.5 - s * 0.4; c.g.position.y = Math.abs(Math.sin(lt * 5 + i)) * 0.1; }); t.rev(lt, 0.5); const p = ease(clamp(lt / d)); look(lerp(0, 2, p), 4.2, lerp(13, 12, p), 2.6, 2.2, 3.2); };
  },
  witnessStare(S) {
    street(S, 16); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g); const t = faceCar({ col: '#facc15', expr: 'smug', taxi: true }); t.g.position.set(3.4, 0, 5.4); t.g.rotation.y = -Math.PI / 2 - 0.4; S.scene.add(t.g);
    return (lt, d) => { w.setExpr(lt < 0.5 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0; const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(8.6, 7.4, p), -0.2, 3.0, 2.0); };
  },
  workshop(S) {
    garage(S); const cs = [[-5, -1.5, 0.6], [5, -1.5, -0.6], [-3, 2.6, 1.2], [3, 2.6, -1.2]].map(([x, z, ry], i) => { const c = faceCar({ col: ['#2563eb', '#dc2626', '#a855f7', '#16a34a'][i], expr: 'worried' }); c.g.position.set(x, 0.1, z); c.g.rotation.y = Math.atan2(-x, -z) - Math.PI / 2; S.scene.add(c.g); return c; }); const m = mechanic({ spk: null }); m.g.position.set(0, 0.1, -4.6); S.scene.add(m.g);
    return (lt, d) => { m.armR.rotation.z = 1.4 + Math.sin(lt * 3) * 0.2; const p = ease(clamp(lt / d)); look(lerp(-3, 3, p), 7.0, lerp(11, 10, p), 0, 1.6, -1.5); };
  },
  mechanicCU(S) {
    garage(S); const m = mechanic(); m.g.position.set(0, 0.1, -4.4); S.scene.add(m.g);
    return (lt, d) => { m.armL.rotation.z = -1.6 - Math.sin(lt * 3) * 0.2; m.armR.rotation.x = -1.2; m.setExpr('smile'); const p = ease(clamp(lt / d)); look(lerp(0.7, 0.3, p), 3.4, lerp(0.0, -0.5, p), 0, 3.1, -4.4); };
  },
  carsNod(S) {
    garage(S); const cs = [[-3.2, 0], [0, 1], [3.2, 2]].map(([x, i]) => { const c = faceCar({ col: ['#2563eb', '#dc2626', '#a855f7'][i], expr: 'smile' }); c.g.position.set(x, 0.1, -1.0); c.g.rotation.y = -Math.PI / 2; c.g.scale.setScalar(0.7); S.scene.add(c.g); return c; });
    post = (lt) => sparkleAt([[-3.2, 2.6, 0.6], [0, 2.6, 0.6], [3.2, 2.6, 0.6]], lt, 0.6);
    return (lt, d) => { cs.forEach((c, i) => { c.g.rotation.z = Math.sin(lt * 6 + i) * 0.06; c.g.position.y = 0.1 + Math.abs(Math.sin(lt * 6 + i)) * 0.1; }); const p = ease(clamp(lt / d)); look(lerp(-1, 1, p), 2.6, lerp(8, 7, p), 0, 1.0, -1.0); };
  },
  reporterFollow(S) {
    garage(S); const r = reporter(3, 1.8, -0.5); S.scene.add(r.g); const c = faceCar({ col: '#16a34a', expr: 'worried' }); c.g.position.set(-4, 0.1, -2.6); c.g.rotation.y = -0.3; S.scene.add(c.g);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(4.0, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat');
      const p = ease(k); look(lerp(6.0, 3.2, p), 3.8, lerp(10.5, 9.5, p), lerp(3.0, 1.0, p), 3.2, 0); };
  },
  reporterCam(S) {
    garage(S); const r = reporter(0.4, 1.6, 0.0); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); const z = lerp(9.6, 6.4, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 1.6); };
  },
  rustyReveal(S) {
    driveway(S); const c = faceCar({ col: '#ea580c', expr: 'flat', rust: true, dent: true, bumper: '#78350f' }); c.g.position.set(1.2, 0, -2.0); c.g.rotation.y = -Math.PI / 2 + 0.4; S.scene.add(c.g); const o = oldOwner(); o.g.position.set(-2.6, 0, 0.8); o.g.rotation.y = 0.8; S.scene.add(o.g);
    post = (lt) => { if (lt > 1.0) steam2([[1.6, 1.8, -0.6]], lt, 0.5, '#57534e'); };
    return (lt, d) => { o.setExpr(lt > 1.2 ? 'shock' : 'worried'); o.armL.rotation.z = lt > 1.2 ? -1.6 : 0; const p = ease(clamp(lt / d)); look(lerp(-1, 1, p), 3.0, lerp(9, 8, p), 0, 1.6, -1); };
  },
  rustyCU(S) {
    driveway(S); const c = faceCar({ col: '#ea580c', expr: 'flat', rust: true, dent: true, bumper: '#78350f', spk: 'x' }); c.g.position.set(0, 0, -1.6); c.g.rotation.y = -Math.PI / 2; S.scene.add(c.g);
    return (lt, d) => { c.setExpr(lt > 1.8 ? 'angry' : 'flat'); const p = ease(clamp(lt / d)); look(lerp(0.5, 0.2, p), 1.8, lerp(5.2, 4.6, p), 0, 1.2, -1.6); };
  },
  holdReact(S) {
    driveway(S); const r = reporter(-0.9, 1.6, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0, 1.6); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => vignette(0.3);
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(7.8, 7.5, lt / d), 0.05, 2.9, 1.6); };
  },
  apologize(S) {
    driveway(S); const c = faceCar({ col: '#ea580c', expr: 'angry', rust: true, dent: true, bumper: '#78350f' }); c.g.position.set(1.4, 0, -2.0); c.g.rotation.y = -Math.PI / 2 + 0.5; S.scene.add(c.g); const o = oldOwner({ expr: 'sad' }); o.g.position.set(-1.6, 0, 0.6); o.g.rotation.y = 0.9; kneel(o); S.scene.add(o.g);
    return (lt, d) => { o.armL.rotation.x = o.armR.rotation.x = -1.8 + Math.sin(lt * 4) * 0.1; o.head.rotation.x = 0.3; o.setExpr('sad'); c.setExpr(lt > 1.0 ? 'smug' : 'angry'); const p = ease(clamp(lt / d)); look(lerp(-3, -2, p), 3.0, lerp(7, 6, p), 0, 1.6, -0.6); };
  },
  flowersCU(S) {
    driveway(S); const c = faceCar({ col: '#ea580c', expr: 'smug', rust: true, dent: true, bumper: '#78350f', spk: 'x' }); c.g.position.set(0, 0, -1.6); c.g.rotation.y = -Math.PI / 2; S.scene.add(c.g);
    return (lt, d) => { c.setExpr('smug'); const p = ease(clamp(lt / d)); look(lerp(-0.4, -0.1, p), 1.8, lerp(4.8, 4.3, p), 0, 1.2, -1.6); };
  },
  giveFlowers(S) {
    driveway(S); const c = faceCar({ col: '#ea580c', expr: 'smug', rust: true, dent: true, bumper: '#78350f' }); c.g.position.set(1.4, 0, -2.0); c.g.rotation.y = -Math.PI / 2 + 0.5; S.scene.add(c.g); const o = oldOwner({ expr: 'smile' }); o.g.position.set(-1.2, 0, 0.4); o.g.rotation.y = 0.9; S.scene.add(o.g); const bq = bouquet(); bq.position.set(0, -1.3, 0.4); o.armR.add(bq); const T = 1.0;
    post = (lt) => { if (lt > T) { heartsAt(...proj(1.4, 3.2, -1.2).slice(0, 2), lt); exhaustAt(c, lt, 0.6); } };
    return (lt, d) => { o.armR.rotation.x = lerp(-0.6, -1.6, ease(clamp(lt / 0.6))); c.setExpr(lt > T ? 'love' : 'smug'); if (lt > T) c.rev(lt, 0.6); const p = ease(clamp(lt / d)); look(lerp(-2, -1, p), 3.2, lerp(7, 6.2, p), 0.2, 1.8, -0.8); };
  },
  driveAway(S) {
    street(S, 16); const c = faceCar({ col: '#ea580c', expr: 'smile', rust: true, dent: true, bumper: '#78350f', flower: true }); c.g.rotation.y = 0; S.scene.add(c.g); const o = oldOwner({ expr: 'smile' }); o.g.position.set(-0.6, 0.3, 5.5); seat(o, 0.3); o.g.rotation.y = Math.PI / 2; S.scene.add(o.g);
    post = (lt) => { exhaustAt(c, lt, 0.7); heartsAt(...proj(c.g.position.x, 3.4, 5.5).slice(0, 2), lt); };
    return (lt, d) => { c.g.position.set(-4 + lt * 3, 0, 5.5); c.rev(lt, 0.4); o.g.position.x = c.g.position.x - 0.4; o.armR.rotation.z = 2.6 + Math.sin(lt * 9) * 0.3; const p = ease(clamp(lt / d)); look(c.g.position.x + 1, 3.4, 13, c.g.position.x, 1.8, 5.5); };
  },
  reporterLower(S) {
    street(S, 16); const r = reporter(0.2, 2.4, 0.05); S.scene.add(r.g); const c = faceCar({ col: '#ea580c', expr: 'love', rust: true, dent: true, flower: true }); c.g.position.set(-8, 0, 5.8); S.scene.add(c.g);
    post = (lt) => exhaustAt(c, lt, 0.5);
    return (lt, d) => { c.g.position.x = -8 + lt * 2.5; const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.4, lerp(11.0, 10.0, p), 0.2, 2.6, 2.4); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['carPush', 2.1], ['peopleLook', 4.3], ['witnessShout', 6.1],
  ['gregDriveway', 8.2], ['gregCU', 11.2], ['carBlush', 14.0], ['reporterStreet', 15.2],
  ['taxiRank', 17.8], ['taxiCU', 20.2], ['ovation', 22.6], ['witnessStare', 24.1],
  ['workshop', 26.9, { noGround: true }], ['mechanicCU', 30.2, { noGround: true }], ['carsNod', 33.6, { noGround: true }], ['reporterFollow', 34.4, { noGround: true }], ['reporterCam', 35.0, { noGround: true }],
  ['rustyReveal', 38.6], ['rustyCU', 42.9], ['holdReact', 46.3],
  ['apologize', 47.8], ['flowersCU', 51.3], ['giveFlowers', 53.2], ['driveAway', 55.0], ['reporterLower', 56.4],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['CARS', 'START', 'COMPLIMENT', 'WHY', 'WAFFLE', 'GREG', 'FLATTER', 'HATCHBACK', 'BEAUTIFUL', 'STUNNING', 'NORMAL', 'TAXIS', 'STANDING', 'OVATION', 'HAND', 'MECHANIC', 'CONFIDENCE', 'WORKSHOP', 'STRONG', 'INDEPENDENT', 'SEDAN', 'EXPLANATION', 'RUSTY', 'JUNK', 'APOLOGIZED', 'FLOWERS']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], g: ['GREG', '#fdba74'], t: ['TAXI', '#fde047'], k: ['MECHANIC', '#93c5fd'], x: ['RUSTY CAR', '#fdba74'] };
