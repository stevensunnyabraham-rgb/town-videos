
// ================= Episode 37: The town is upside down =================
function flipTown(S, o = {}) { // houses standing on their roofs, trees upside down
  sidewalk(S); const hs = town(S, { rows: [[-4, 7], [-16, 7]], minF: 1, maxF: 2, seed: o.seed || 14, spacing: 9 });
  hs.forEach(h => { const top = h.top + 2.4; h.g.rotation.z = Math.PI; h.g.position.y = top; });
  [-13.5, 4.5, 13.5].forEach(x => { const t = tree(S, x, -0.8, 0.7); t.rotation.z = Math.PI; t.position.y = 5.4 * 0.7; });
  const lp = box(0.18, 4.4, 0.18, lam('#374151'), true, 0.03); lp.position.set(-9, 2.2, 3.1); S.scene.add(lp); const lh = box(0.9, 0.3, 0.5, lam('#374151'), false, 0.03); lh.position.set(-8.7, 0.15, 3.1); S.scene.add(lh);
  if (!o.noClouds) [[-14, -10, 1.6], [12, -14, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 20, cz, s)); return hs;
}
function chairUp(S, x, z, col = '#a16207', h = 6.5) { const g = new THREE.Group(); const s = box(1.2, 0.2, 1.2, lam(col)); g.add(s); const b = box(1.2, 1.2, 0.2, lam(col)); b.position.set(0, 0.6, -0.5); g.add(b); [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].forEach(([a, c]) => { const l = box(0.12, 1.1, 0.12, lam(col), false, 0.02); l.position.set(a, -0.6, c); g.add(l); }); g.rotation.z = Math.PI; g.position.set(x, h - 1.2, z); S.scene.add(g); return g; }
function tableUp(S, x, z, h = 6.5) { const g = new THREE.Group(); const t = box(2.0, 0.15, 2.0, lam('#78350f')); g.add(t); const l = box(0.2, 1.4, 0.2, lam('#5b2a0e'), false, 0.02); l.position.y = -0.75; g.add(l); g.rotation.z = Math.PI; g.position.set(x, h - 1.6, z); S.scene.add(g); return g; }
function cupUp(S, x, y, z) { const g = new THREE.Group(); const c = mesh(new THREE.CylinderGeometry(0.22, 0.17, 0.4, 10), lam('#f8fafc'), 0.03); g.add(c); const h = box(0.06, 0.2, 0.12, lam('#f8fafc'), false, 0.02); h.position.set(0.25, 0, 0); g.add(h); g.rotation.z = Math.PI; g.position.set(x, y, z); S.scene.add(g); return g; }
function upStream(x0, y0, x1, y1, lt, col = '#7c2d12') { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + Math.sin(lt * 6) * 10, (y0 + y1) / 2, x1, y1); ctx.stroke(); ctx.strokeStyle = '#111'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); for (let i = 0; i < 4; i++) { const k = ((lt * 1.2 + i / 4) % 1); ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(lerp(x0, x1, k), lerp(y0, y1, k), 10, 0, 7); ctx.fill(); ctx.restore(); } }
function cafe(S) { room(S, 14, 12, 6.5, '#fde68a', '#7c2d12', { light: 22 }); const sg = labelBox(3, 0.8, 0.08, ['CAFE'], '#7c2d12', '#fde68a', 110); sg.position.set(0, 0.8, -5.85); sg.rotation.z = Math.PI; S.scene.add(sg); tableUp(S, -3, -2); tableUp(S, 3, -2); chairUp(S, -3, -0.4, '#dc2626'); chairUp(S, 3, -0.4, '#2563eb'); const ct = box(5, 1.3, 1.2, lam('#a16207')); ct.position.set(0, 6.5 - 0.65, -4.6); S.scene.add(ct); const mc = box(1.2, 1.0, 0.8, lam('#374151')); mc.position.set(-1.2, 6.5 - 1.8, -4.6); S.scene.add(mc); return { mc }; }
function lab2(S) { sidewalk(S); town(S, { rows: [[-18, 7]], minF: 1, maxF: 2, seed: 21, spacing: 9 }); const h = makeHouse({ wall: '#a3c4f3', roof: '#9d0208', floors: 2 }); h.g.rotation.z = Math.PI; h.g.position.set(0, h.top + 2.4, -4); S.scene.add(h.g); const tape = box(9, 0.1, 0.1, lam('#facc15'), false, 0); tape.position.set(0, 1.0, 0.4); S.scene.add(tape); [-4.5, 4.5].forEach(x => { const p = box(0.12, 1.2, 0.12, lam('#111'), false, 0.02); p.position.set(x, 0.6, 0.4); S.scene.add(p); }); const ch = box(0.8, 1.2, 0.8, lam('#b91c1c')); ch.position.set(1.4, 0.0, -4); ch.rotation.z = Math.PI; S.scene.add(ch); return h; }
function giant(o = {}) { const c = makeChar({ shirt: '#7c3aed', pants: '#1f2937', cap: '#16a34a', skin: '#f1c27d', expr: 'neutral', spk: 'g', collar: '#6d28d9', ...o }); const hood = box(1.2, 0.8, 0.4, lam('#6d28d9')); hood.position.set(0, 2.4, -0.45); c.g.add(hood); const ctl = new THREE.Group(); const cb = box(1.4, 0.4, 0.7, lam('#111')); ctl.add(cb); [-0.4, 0.4].forEach(x => { const gp = box(0.4, 0.5, 0.6, lam('#111'), false, 0.03); gp.position.set(x, -0.2, 0.15); ctl.add(gp); }); [['#ef4444', 0.35, 0.1], ['#22c55e', 0.5, -0.05], ['#3b82f6', 0.2, -0.05]].forEach(([col, x, z]) => { const b = box(0.12, 0.08, 0.12, lam(col), false, 0.01); b.position.set(x, 0.24, z); ctl.add(b); }); ctl.position.set(0, 1.4, 0.95); c.g.add(ctl); c.ctl = ctl; c.armL.rotation.x = -1.2; c.armR.rotation.x = -1.2; c.armL.rotation.z = 0.3; c.armR.rotation.z = -0.3; return c; }
function cupboard(S) { const g = new THREE.Group(); const b = box(30, 22, 4, lam('#7c2d12')); b.position.set(0, 11, -14); g.add(b); const inn = box(28, 20, 0.2, lam('#3f1d0e'), false, 0); inn.position.set(0, 11, -11.9); g.add(inn); const doors = [-1, 1].map(s => { const h = new THREE.Group(); h.position.set(s * 14, 0, -11.8); const d = box(14, 20, 0.4, lam('#92400e')); d.position.set(-s * 7, 11, 0); h.add(d); const kn = box(0.6, 0.6, 0.4, lam('#facc15'), false, 0.03); kn.position.set(-s * 13, 11, 0.4); h.add(kn); g.add(h); return h; }); S.scene.add(g); return { g, doors }; }
// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    flipTown(S); const ps = peds(S, 3, 1, -10);
    return (lt, d) => { walkPeds(ps, lt, 1.2); ps.forEach(({ c }) => { c.head.rotation.x = -0.3; c.setExpr('confused'); }); const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6, 4.4, p), lerp(28, 17, p), 0, 3.4, -2); };
  },
  flipMoment(S) {
    sidewalk(S); const hs = town(S, { rows: [[-4, 7], [-16, 7]], minF: 1, maxF: 2, seed: 14, spacing: 9 }); const T = 0.4;
    post = (lt) => { if (lt > T && lt < T + 0.15) impactFlash(lt, T); };
    return (lt, d) => { const k = back(clamp((lt - T) / 0.6)); hs.forEach((h, i) => { const top = h.top + 2.4; h.g.rotation.z = k * Math.PI; h.g.position.y = top * Math.min(1, k) * (1 - Math.cos(Math.min(1, k) * Math.PI)) / 2 * 1; }); const p = easeOut(clamp(lt / d)); look(0, 4.6, lerp(18, 14, p), 0, 4.0, -4, lt > T && lt < T + 0.5 ? 0.1 : 0, lt); };
  },
  peopleLook(S) {
    flipTown(S); const cs = [[-2.6, 'shock', 0], [0, 'confused', 2], [2.6, 'shock', 4]].map(([x, e, i]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 1.6); S.scene.add(c.g); return c; });
    return (lt, d) => { cs.forEach((c, i) => { c.head.rotation.z = Math.sin(lt * 2 + i) * 0.6; c.head.rotation.x = -0.2; }); const p = ease(clamp(lt / d)); look(lerp(0.6, -0.4, p), 3.4, lerp(10.5, 9.2, p), 0, 3.0, 1.6); };
  },
  witnessShout(S) {
    flipTown(S); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const T = 0.4;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.4, 3.0, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  chairsRoom(S) {
    room(S, 14, 12, 6.5, '#e0e7ff', '#64748b', { light: 22 }); [-4, -1.3, 1.3, 4].forEach((x, i) => chairUp(S, x, -2.4, ['#dc2626', '#2563eb', '#16a34a', '#a16207'][i])); tableUp(S, 0, -4); const pic = labelBox(1.6, 1.1, 0.08, ['HOME'], '#fef3c7', '#b45309', 90); pic.position.set(3.6, 2.6, -5.85); pic.rotation.z = Math.PI; S.scene.add(pic);
    const e = folk(3, { expr: 'confused', spk: null }); e.g.position.set(0.6, 0.1, 0.6); S.scene.add(e.g);
    return (lt, d) => { e.head.rotation.x = -0.6; e.armR.rotation.x = -2.6 + Math.sin(lt * 4) * 0.2; const p = ease(clamp(lt / d)); look(lerp(-2, 1, p), 2.6, lerp(7.5, 6.5, p), 0, 3.8, -2); };
  },
  chairCU(S) {
    room(S, 14, 12, 6.5, '#e0e7ff', '#64748b', { light: 22 }); const ch = chairUp(S, 0.6, -2.0, '#dc2626'); const e = folk(3, { expr: 'angry', spk: 'e' }); e.g.position.set(0, 0.1, -0.6); S.scene.add(e.g);
    return (lt, d) => { e.armR.rotation.x = -2.8 + Math.sin(lt * 6) * 0.2; e.g.position.y = 0.1 + Math.max(0, Math.sin(lt * 5)) * 0.4; e.head.rotation.x = -0.3; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.0, lerp(4.6, 4.0, p), 0, 3.4, -0.8); };
  },
  reporterStreet(S) {
    flipTown(S); const r = reporter(0.4, 1.8, -0.05); S.scene.add(r.g);
    post = (lt) => { if (lt < 0.3) star(...proj(1.3, 3.1, 2.6).slice(0, 2), 70, 1); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 3.6, lerp(10.0, 8.4, p), 0.3, 3.0, 1.8); };
  },
  cafeWide(S) {
    const C = cafe(S); const cs = [[-3, 0], [3, 1]].map(([x, i]) => { const c = folk(i + 1, { expr: 'confused' }); c.g.position.set(x, 0.1, -0.6); S.scene.add(c.g); return c; }); const b = makeChar({ shirt: '#ffffff', pants: '#111827', hair: '#111', long: true, lashes: true, skin: '#c68642', expr: 'smile', spk: null }); b.g.position.set(1.2, 0.1, -3.4); S.scene.add(b.g);
    return (lt, d) => { cs.forEach(c => c.head.rotation.x = -0.5); const p = ease(clamp(lt / d)); look(lerp(-3, 2, p), 3.4, lerp(8.5, 7.5, p), 0, 3.6, -3); };
  },
  baristaCU(S) {
    const C = cafe(S); const b = makeChar({ shirt: '#ffffff', pants: '#111827', hair: '#111', long: true, lashes: true, skin: '#c68642', expr: 'smile', spk: 'c' }); b.g.position.set(0, 0.1, -2.6); S.scene.add(b.g); const cup = cupUp(S, 0, 0, 0); b.armR.add(cup); cup.position.set(0, -1.4, 0.3); b.armR.rotation.x = -2.8;
    post = (lt) => { const [x0, y0] = proj(0.35, 4.4, -1.8); upStream(x0, y0, x0, 80, lt); };
    return (lt, d) => { b.setExpr('smile'); const p = ease(clamp(lt / d)); look(lerp(0.7, 0.3, p), 3.4, lerp(3.4, 2.8, p), 0, 3.3, -2.6); };
  },
  coffeeUp(S) {
    const C = cafe(S); const cs = [cupUp(S, -1, 1.4, -0.6), cupUp(S, 1, 1.4, -0.6)]; const c = folk(4, { expr: 'shock' }); c.g.position.set(2.6, 0.1, 0.0); c.g.rotation.y = -0.5; S.scene.add(c.g);
    post = (lt) => { cs.forEach((cu, i) => { const [x0, y0] = proj(cu.position.x, 1.6, -0.6); const [x1, y1] = proj(cu.position.x, 6.4, -0.6); upStream(x0, y0, x1, y1, lt + i); }); };
    return (lt, d) => { c.head.rotation.x = -0.5; c.armL.rotation.z = -2.0; const p = ease(clamp(lt / d)); look(lerp(-1, 1, p), 2.4, lerp(6, 5.4, p), 0, 3.2, -0.6); };
  },
  witnessStare(S) {
    flipTown(S); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g);
    return (lt, d) => { w.setExpr(lt < 0.5 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0; const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(7.6, 6.4, p), -0.6, 3.1, 2.0); };
  },
  labWide(S) {
    lab2(S); const sc = [[-2.6, 0], [2.6, 1]].map(([x, i]) => { const s = scientist({ spk: null, skin: i ? '#f1c27d' : '#8d5a3b' }); s.g.position.set(x, 0, 1.6); s.g.rotation.y = Math.PI + (x < 0 ? 0.4 : -0.4); S.scene.add(s.g); return s; });
    return (lt, d) => { sc.forEach((s, i) => { s.armR.rotation.x = -1.4 + Math.sin(lt * 3 + i) * 0.2; s.head.rotation.x = -0.2; }); const p = ease(clamp(lt / d)); look(lerp(-4, 3, p), 5.0, 16, 0, 3.2, -3); };
  },
  scientistCU(S) {
    lab2(S); const s = scientist(); s.g.position.set(0, 0, 1.6); s.g.rotation.y = 0.2; S.scene.add(s.g); const cb = labelBox(0.9, 1.2, 0.06, ['UP?', 'DOWN?'], '#fef9c3', '#111', 70); cb.position.set(0, -1.25, 0.35); cb.rotation.x = 1.3; s.armL.add(cb); s.armL.rotation.x = -0.7;
    return (lt, d) => { s.setExpr('smile'); const p = ease(clamp(lt / d)); look(lerp(0.7, 0.3, p), 3.4, lerp(6.4, 5.8, p), 0, 3.0, 1.6); };
  },
  chimneyCU(S) {
    lab2(S); post = (lt) => { const [x, y] = proj(1.4, 0.3, -4); steam2([[1.4, 0.0, -3.6]], lt, 0.7, '#9ca3af'); };
    return (lt, d) => { const p = ease(clamp(lt / d)); look(lerp(3, 2.4, p), 1.4, lerp(1.2, 0.4, p), 1.4, 0.4, -4); };
  },
  reporterFollow(S) {
    lab2(S); const r = reporter(3, 2.4, -0.5); S.scene.add(r.g);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(4.0, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat');
      const p = ease(k); look(lerp(6.0, 3.2, p), 3.8, lerp(11.5, 10.5, p), lerp(3.0, 1.0, p), 3.4, 1); };
  },
  reporterCam(S) {
    lab2(S); const r = reporter(0.4, 2.0, 0.0); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); const z = lerp(10.4, 7.2, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 2.0); };
  },
  lookUp(S) {
    flipTown(S, { noClouds: true }); const cs = [-2, 0, 2].map((x, i) => { const c = folk(i + 1, { expr: 'shock' }); c.g.position.set(x, 0, 2.0); S.scene.add(c.g); return c; }); const G = giant({ spk: null }); G.g.scale.setScalar(9); G.g.position.set(0, -2, -70); S.scene.add(G.g);
    return (lt, d) => { cs.forEach(c => c.head.rotation.x = -0.6); const k = ease(clamp(lt / d)); look(0, lerp(3.6, 2.0, k), 10, 0, lerp(3.6, 26, k), -30); };
  },
  giantReveal(S) {
    flipTown(S, { noClouds: true }); const G = giant({ spk: null }); G.g.scale.setScalar(9); G.g.position.set(0, -2, -70); S.scene.add(G.g);
    return (lt, d) => { G.ctl.rotation.z = Math.PI + Math.sin(lt * 2) * 0.05; G.head.rotation.x = 0.4; G.setExpr('confused'); const p = ease(clamp(lt / d)); look(lerp(0, 6, p), lerp(10, 14, p), lerp(30, 24, p), 0, 30, -70); };
  },
  giantCU(S) {
    S.scene.background.set('#7dd3fc'); const G = giant(); G.g.scale.setScalar(1); G.g.position.set(0, 0, 0); S.scene.add(G.g); cloud(S, -6, 2, -8, 0.6); cloud(S, 6, 4, -10, 0.7);
    return (lt, d) => { const k = ease(clamp((lt - 0.8) / 0.6)); G.ctl.rotation.z = lerp(Math.PI, 0, k); G.setExpr(lt > 1.4 ? 'nervous' : 'confused'); G.head.rotation.x = 0.3; const p = ease(clamp(lt / d)); look(lerp(0.5, 0.2, p), 2.8, lerp(5.0, 4.4, p), 0, 2.4, 0); };
  },
  holdReact(S) {
    flipTown(S); const r = reporter(-0.9, 1.6, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0, 1.6); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => vignette(0.3);
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(7.8, 7.5, lt / d), 0.05, 2.9, 1.6); };
  },
  unflip(S) {
    sidewalk(S); const hs = town(S, { rows: [[-4, 7], [-16, 7]], minF: 1, maxF: 2, seed: 14, spacing: 9 }); const cs = [-2, 2].map((x, i) => { const c = folk(i + 3, { expr: 'smile' }); c.g.position.set(x, 0, 1.6); S.scene.add(c.g); return c; });
    post = (lt) => { if (lt < 0.15) impactFlash(lt, 0); sparkleAt([[-4, 6, -1], [4, 6, -1]], lt); };
    return (lt, d) => { cs.forEach((c, i) => { c.armL.rotation.z = -2.4; c.armR.rotation.z = 2.4; c.g.position.y = Math.abs(Math.sin(lt * 6 + i)) * 0.2; }); const p = ease(clamp(lt / d)); look(lerp(-2, 1, p), 4.4, 15, 0, 3.0, -2); };
  },
  sideways(S) {
    const root = new THREE.Group(); S.scene.add(root); const S2 = { scene: root, night: false }; sidewalk(S2); const hs = town(S2, { rows: [[-4, 7], [-16, 7]], minF: 1, maxF: 2, seed: 14, spacing: 9 }); const cs = [-2, 2].map((x, i) => { const c = folk(i + 3, { expr: 'shock' }); c.g.position.set(x, 0, 1.6); root.add(c.g); return c; }); const gr = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), lam('#6cc26a')); gr.rotation.x = -Math.PI / 2; root.add(gr);
    return (lt, d) => { const k = ease(clamp(lt / d)); root.rotation.z = -k * Math.PI / 2; root.position.x = k * 6; cs.forEach(c => { c.armL.rotation.z = -2.4; c.armR.rotation.z = 2.4; }); look(0, 5, 26, 0, 3, -2, 0.08 * k, lt); };
  },
  cupboardSlide(S) {
    S.scene.background.set('#fef3c7'); const fl = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), lam('#d6d3d1')); fl.rotation.x = -Math.PI / 2; S.scene.add(fl); const C = cupboard(S); const mini = new THREE.Group(); S.scene.add(mini); for (let i = 0; i < 6; i++) { const h = makeHouse({ wall: WALLS[i], roof: ROOFS[i % 5], floors: 1 }); h.g.scale.setScalar(0.5); h.g.position.set(-6 + i * 2.6, 0, (i % 2) * 2); h.g.rotation.z = -Math.PI / 2; mini.add(h.g); }
    return (lt, d) => { const k = ease(clamp(lt / d)); mini.position.set(lerp(-6, 0, k), lerp(12, 2, k), lerp(0, -12, k)); mini.rotation.y = k * 0.6; C.doors.forEach((h, i) => h.rotation.y = (i ? -1 : 1) * lerp(1.6, k > 0.85 ? lerp(1.6, 0, (k - 0.85) / 0.15) : 1.6, 1)); look(0, 12, 22, 0, 9, -12); };
  },
  giantOops(S) {
    S.scene.background.set('#7dd3fc'); const G = giant(); G.g.position.set(0, 0, 0); S.scene.add(G.g); const cb = cupboard(S); cb.g.scale.setScalar(0.25); cb.g.position.set(3.5, 0, 1); cb.doors.forEach((h, i) => h.rotation.y = 0);
    return (lt, d) => { G.ctl.rotation.z = Math.PI / 2; G.setExpr('nervous'); G.head.rotation.y = 0.4; G.armL.rotation.z = lt > 0.6 ? -2.4 : 0.3; const p = ease(clamp(lt / d)); look(lerp(0.6, 1.0, p), 2.8, lerp(6.5, 6.0, p), 0.6, 2.4, 0); };
  },
  reporterLower(S) {
    room(S, 10, 8, 6, '#3f1d0e', '#2a120a', { light: 8, ceil: '#2a120a' }); const r = reporter(0.2, 0.0, 0.05); S.scene.add(r.g); const cup = cupUp(S, -2.4, 0.4, -1.4); cup.rotation.z = 0; const pl = box(4, 0.2, 1, lam('#78350f')); pl.position.set(-2.4, 0.1, -1.4); S.scene.add(pl);
    post = (lt) => { ctx.save(); ctx.fillStyle = 'rgba(253,230,138,0.15)'; ctx.fillRect(W * 0.46, 0, W * 0.08, H); ctx.restore(); };
    return (lt, d) => { const k = easeOut(clamp((lt - 0.6) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.6 ? lerp(0, 0.2, ease(clamp((lt - 0.6) / 0.6))) : 0; r.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.4, lerp(7.4, 6.6, p), 0, 2.9, 0); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['flipMoment', 2.1], ['peopleLook', 4.3], ['witnessShout', 6.0],
  ['chairsRoom', 8.2, { noGround: true }], ['chairCU', 11.8, { noGround: true }], ['reporterStreet', 15.2],
  ['cafeWide', 17.7, { noGround: true }], ['baristaCU', 20.7, { noGround: true }], ['coffeeUp', 23.0, { noGround: true }], ['witnessStare', 24.2],
  ['labWide', 26.9], ['scientistCU', 29.8], ['chimneyCU', 32.6], ['reporterFollow', 33.6], ['reporterCam', 34.3],
  ['lookUp', 38.4], ['giantReveal', 40.8, { fogFar: 400 }], ['giantCU', 43.0, { noGround: true }], ['holdReact', 45.8],
  ['unflip', 47.0], ['sideways', 48.6], ['cupboardSlide', 50.6, { noGround: true }], ['giantOops', 52.4, { noGround: true }], ['reporterLower', 55.0, { noGround: true }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['UPSIDE', 'DOWN', 'WHY', 'HUZZ', 'SHOT', 'CHAIR', 'CEILING', 'NORMAL', 'CAFE', 'COFFEE', 'UPWARD', 'LATTE', 'BELOW', 'HAND', 'HOUSE', 'ROOF', 'CHIMNEY', 'BASEMENT', 'EXPLANATION', 'LOOKED', 'UP', 'CONTROLLER', 'SIDEWAYS', 'OOPS', 'WRONG']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], e: ['RESIDENT', '#fca5a5'], c: ['BARISTA', '#fde68a'], s: ['SCIENTIST', '#93c5fd'], g: ['GIANT PLAYER', '#c4b5fd'] };
