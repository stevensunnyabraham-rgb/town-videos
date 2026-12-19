
// ================= Episode 47: The floor is lava on Mondays =================
const lavaTexs = {};
function lavaTex(kind) {
  if (lavaTexs[kind]) return lavaTexs[kind];
  const t = canvasTex(512, 512, (g, w, h) => {
    const jelly = kind === 'jelly';
    g.fillStyle = jelly ? '#84cc16' : '#ea580c'; g.fillRect(0, 0, w, h);
    const r = rng(jelly ? 9 : 4);
    for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h, s = 14 + r() * 40; g.fillStyle = jelly ? (i % 2 ? '#bef264' : '#65a30d') : (i % 3 ? '#fbbf24' : '#f97316'); g.beginPath(); g.ellipse(x, y, s, s * 0.6, r() * 3, 0, 7); g.fill(); }
    if (!jelly) { g.fillStyle = '#fef08a'; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(r() * w, r() * h, 4 + r() * 6, 0, 7); g.fill(); } }
    else { g.fillStyle = 'rgba(255,255,255,0.6)'; for (let i = 0; i < 20; i++) { g.beginPath(); g.ellipse(r() * w, r() * h, 18, 6, -0.5, 0, 7); g.fill(); } }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(30, 30); lavaTexs[kind] = t; return t;
}
function lavaFloor(S, o = {}) {
  const kind = o.jelly ? 'jelly' : 'lava'; const tx = lavaTex(kind);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(o.size || 300, o.size || 300), new THREE.MeshBasicMaterial({ map: tx }));
  m.rotation.x = -Math.PI / 2; m.position.y = o.y ?? 0.03; S.scene.add(m);
  if (!o.jelly && !o.noLight) { const pl = new THREE.PointLight(0xff7a1a, 14, 30, 1.4); pl.position.set(0, 1.0, 2); S.scene.add(pl); }
  return { m, tick(lt) { tx.offset.set(Math.sin(lt * 0.3) * 0.02, lt * 0.01); } };
}
function lavaBubbles(pts, lt) { ctx.save(); pts.forEach(([x, y, z], i) => { const ph = (lt * 0.9 + i * 0.37) % 1; const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; ctx.globalAlpha = 1 - ph; ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#111'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(sx, sy - ph * 90, 12 + ph * 26, 0, 7); ctx.fill(); ctx.stroke(); }); ctx.restore(); }
function heatHaze(lt, a = 0.18) { ctx.save(); ctx.globalAlpha = a; const g = ctx.createLinearGradient(0, H, 0, H * 0.4); g.addColorStop(0, 'rgba(255,120,30,1)'); g.addColorStop(1, 'rgba(255,120,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function gameMenu(lt, sel, o = {}) {
  const s = back(clamp((lt - (o.t0 || 0)) / 0.3)); if (s <= 0) return;
  ctx.save(); ctx.fillStyle = 'rgba(10,8,30,0.45)'; ctx.fillRect(0, 0, W, H); ctx.translate(W / 2, o.y || 780); ctx.scale(s, s);
  const w = 900, h = 820; ctx.fillStyle = '#1e1b4b'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 14; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.fill(); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 64px Cap'; ctx.fillStyle = '#fde047'; ctx.fillText('WEEKLY CHALLENGES', 0, -h / 2 + 80);
  ctx.font = '900 46px Cap'; ctx.fillStyle = '#e9d5ff'; ['MON: FLOOR IS LAVA', 'TUE: ???', 'WED: ???'].forEach((t, i) => { ctx.fillStyle = i ? '#6d6a9c' : '#ffffff'; ctx.fillText(t, 0, -h / 2 + 180 + i * 70); });
  ['EASY', 'NORMAL', 'HARD'].forEach((t, i) => { const y = 40 + i * 120; const on = i === sel; ctx.fillStyle = on ? ['#22c55e', '#3b82f6', '#dc2626'][i] : '#312e81'; ctx.beginPath(); ctx.roundRect(-300, y - 45, 600, 90, 20); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = on ? '#ffffff' : '#4c1d95'; ctx.stroke(); ctx.fillStyle = '#ffffff'; ctx.font = '900 58px Cap'; ctx.fillText((on ? '> ' : '') + t + (on ? ' <' : ''), 0, y + 3); });
  ctx.restore();
}
// ---------- cast & props ----------
function gamerKid(o = {}) { const c = makeChar({ shirt: '#dc2626', pants: '#2563eb', hair: '#3b2414', skin: '#c68642', expr: 'neutral', spk: 'c', scale: 0.72, collar: '#b91c1c', ...o }); const hood = box(1.0, 0.7, 0.3, lam('#b91c1c')); hood.position.set(0, 2.35, -0.45); c.g.add(hood); const con = new THREE.Group(); const cb = box(0.9, 0.5, 0.15, lam('#374151'), false, 0.03); con.add(cb); const sc = box(0.45, 0.32, 0.03, new THREE.MeshBasicMaterial({ color: '#22d3ee' }), false, 0); sc.position.z = 0.09; con.add(sc); con.position.set(0.83, 1.15, 0.7); c.g.add(con); c.console = con; return c; }
function officeWorker(i, o = {}) { return folk(i, { shirt: ['#f8fafc', '#bfdbfe', '#fde68a'][i % 3], tie: ['#1d4ed8', '#dc2626', '#16a34a'][i % 3], ...o }); }
function chair(col = '#111827') { const g = new THREE.Group(); const s = box(1.2, 0.2, 1.2, lam(col)); s.position.y = 1.0; g.add(s); const b = box(1.2, 1.2, 0.2, lam(col)); b.position.set(0, 1.6, -0.55); g.add(b); const p = box(0.15, 0.8, 0.15, lam('#6b7280'), false, 0.02); p.position.y = 0.5; g.add(p); [0, 1, 2, 3, 4].forEach(k => { const a = box(0.12, 0.08, 0.7, lam('#6b7280'), false, 0.02); a.position.set(Math.sin(k * 1.26) * 0.3, 0.12, Math.cos(k * 1.26) * 0.3); a.rotation.y = k * 1.26; g.add(a); }); return g; }
function stone(r = 1) { const m = mesh(new THREE.CylinderGeometry(r, r * 1.1, 0.5, 8), lam('#78716c'), 0.05); m.position.y = 0.25; return m; }
function streetProps(S) { const bench = box(3, 0.3, 1, lam('#92400e')); bench.position.set(-4, 1.0, 1.4); S.scene.add(bench); [-5.2, -2.8].forEach(x => { const l = box(0.2, 1.0, 0.8, lam('#374151'), false, 0.02); l.position.set(x, 0.5, 1.4); S.scene.add(l); });
  const car = new THREE.Group(); const cb = box(4.4, 1.3, 2.2, lam('#2563eb')); cb.position.y = 1.05; car.add(cb); const ct = box(2.4, 1.0, 2.0, lam('#1d4ed8')); ct.position.y = 2.2; car.add(ct); [-1.4, 1.4].forEach(x => [-1.05, 1.05].forEach(z => { const w = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 10), lam('#111'), 0.03); w.rotation.x = Math.PI / 2; w.position.set(x, 0.45, z); car.add(w); })); car.position.set(5, 0, 4.5); S.scene.add(car);
  const mb = box(0.9, 1.6, 0.9, lam('#1d4ed8')); mb.position.set(0.5, 0.8, 1.2); S.scene.add(mb); const crt = box(1.4, 1.2, 1.4, lam('#a16207')); crt.position.set(2.6, 0.6, 1.0); S.scene.add(crt); }
function lavaStreet(S, o = {}) { const L = lavaFloor(S, o); town(S, { rows: [[-4, 7], [-16, 7]], minF: 1, maxF: 2, seed: o.seed || 8, spacing: 9 }); [-13.5, 13.5].forEach(x => tree(S, x, -0.8, 0.7)); if (!o.noProps) streetProps(S); [[-14, -10, 1.6], [12, -14, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 20, cz, s)); return L; }
function office(S, o = {}) {
  room(S, 16, 13, 6.5, '#e0e7ff', '#64748b', { light: 22, noCeil: false }); const L = lavaFloor(S, { size: 20, y: 0.12, noLight: o.jelly, jelly: o.jelly });
  [[-4.5, -3.5], [0, -3.5], [4.5, -3.5], [-4.5, 1.5], [4.5, 1.5]].forEach(([x, z]) => { const d = box(3, 0.15, 1.6, lam('#f8fafc')); d.position.set(x, 1.6, z); S.scene.add(d); [-1.3, 1.3].forEach(dx => { const l = box(0.12, 1.5, 1.4, lam('#94a3b8'), false, 0.02); l.position.set(x + dx, 0.8, z); S.scene.add(l); }); const mn = box(1.2, 0.8, 0.1, lam('#111'), true, 0.03); mn.position.set(x, 2.2, z - 0.5); S.scene.add(mn); const sc = box(1.05, 0.65, 0.02, new THREE.MeshBasicMaterial({ color: '#38bdf8' }), false, 0); sc.position.set(x, 2.2, z - 0.44); S.scene.add(sc); });
  const sg = labelBox(3.6, 0.8, 0.08, ['MONDAY'], '#dc2626', '#fff', 110); sg.position.set(0, 5.0, -6.35); S.scene.add(sg); return L;
}
function floatLoaves(S, n, seed = 2, area = [-5, 5, -4, 2]) { const r = rng(seed); return Array.from({ length: n }, (_, i) => { const l = loaf(['#d97706', '#b45309', '#f59e0b'][i % 3], 2.4); l.x0 = lerp(area[0], area[1], r()); l.z0 = lerp(area[2], area[3], r()); l.ph = r() * 6; S.scene.add(l); return l; }); }
function bobLoaves(ls, lt) { ls.forEach(l => { l.position.set(l.x0, 0.6 + Math.sin(lt * 2 + l.ph) * 0.15, l.z0); l.rotation.z = Math.sin(lt * 1.5 + l.ph) * 0.05; }); }
function kidRoom(S, o = {}) { room(S, 12, 11, 6.5, '#fde68a', '#7c3aed', { light: 22 }); const L = lavaFloor(S, { size: 16, y: 0.12, noLight: o.jelly, jelly: o.jelly }); const sofa = box(4.2, 1.2, 1.6, lam('#2563eb')); sofa.position.set(0, 0.8, -3.6); S.scene.add(sofa); const sb = box(4.2, 1.6, 0.4, lam('#1d4ed8')); sb.position.set(0, 1.6, -4.4); S.scene.add(sb); const tv = box(3.0, 1.8, 0.2, lam('#111')); tv.position.set(-3.8, 3.0, -5.3); S.scene.add(tv); const ps = labelBox(1.4, 1.8, 0.08, ['LEVEL', 'UP'], '#7c3aed', '#fde047', 100); ps.position.set(3.4, 3.6, -5.35); S.scene.add(ps); return L; }
function bounce(c, lt, i, h = 1.2, base = 0) { const b = Math.abs(Math.sin(lt * 4 + i)); c.g.position.y = base + b * h; c.legL.rotation.x = c.legR.rotation.x = b < 0.2 ? 0.3 : -0.2; c.armL.rotation.z = -1.8 - b * 0.6; c.armR.rotation.z = 1.8 + b * 0.6; }
// ---------- shots ----------
const SHOTS = {
  townLava(S) {
    const L = lavaStreet(S); const cs = [[-4, 1.15, 0], [0.5, 1.6, 2], [2.6, 1.2, 4], [5, 2.7, 1]].map(([x, y, i]) => { const c = folk(i, { expr: 'nervous' }); c.g.position.set(x, y, [1.4, 1.2, 1.0, 4.5][i % 4]); S.scene.add(c.g); return c; });
    cs[0].g.position.z = 1.4; cs[1].g.position.z = 1.2; cs[2].g.position.z = 1.0; cs[3].g.position.z = 4.5;
    post = (lt) => { lavaBubbles([[-2, 0.1, 3], [1.5, 0.1, 3.5], [-6, 0.1, 2.6], [3.6, 0.1, 2.2]], lt); heatHaze(lt); };
    return (lt, d) => { L.tick(lt); cs.forEach((c, i) => { c.armL.rotation.z = -1.4 - Math.sin(lt * 5 + i) * 0.3; c.armR.rotation.z = 1.4 + Math.sin(lt * 5 + i + 1) * 0.3; c.g.rotation.z = Math.sin(lt * 3 + i) * 0.06; });
      const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(7, 5, p), lerp(28, 17, p), 0, 2.2, 1); };
  },
  lavaPush(S) {
    const L = lavaStreet(S); const c = folk(3, { expr: 'shock' }); c.g.position.set(0, 1.6, 1.2); S.scene.add(c.g); const T = 0.8;
    post = (lt) => { lavaBubbles([[-0.8, 0.1, 2.2], [0.9, 0.1, 2.6], [0.2, 0.1, 3.4]], lt * 1.3); heatHaze(lt, 0.25); if (lt > T && lt < T + 0.5) sparks(...proj(0.6, 0.2, 2.2).slice(0, 2), lt, T, 0.5); };
    return (lt, d) => { L.tick(lt); const k = clamp((lt - T) / 0.2); c.legR.rotation.x = lt < T ? -0.6 * clamp(lt / T) : lerp(-0.6, 0.2, k); c.g.position.y = 1.6 + (lt > T ? Math.max(0, Math.sin((lt - T) * 8)) * 0.4 : 0); c.armL.rotation.z = -2.4; c.armR.rotation.z = 2.4;
      const p = easeOut(clamp(lt / 1.4)); look(lerp(0.4, 0.6, p), lerp(3.2, 3.0, p), lerp(14, 9.0, p), 0.2, lerp(2.8, 2.6, p), 1.4, lt > T && lt < T + 0.3 ? 0.06 : 0, lt); };
  },
  peopleOnThings(S) {
    const L = lavaStreet(S); const cs = [[-4, 1.15, 1.4, 0], [0.5, 1.6, 1.2, 2], [2.6, 1.2, 1.0, 4]].map(([x, y, z, i]) => { const c = folk(i, { expr: ['nervous', 'shock', 'worried'][i % 3] }); c.g.position.set(x, y, z); S.scene.add(c.g); return c; });
    post = (lt) => { lavaBubbles([[-2, 0.1, 3], [1.5, 0.1, 3.5], [-1, 0.1, 2.2]], lt); };
    return (lt, d) => { L.tick(lt); cs.forEach((c, i) => { c.g.rotation.z = Math.sin(lt * 4 + i) * 0.12; c.armL.rotation.z = -1.6 - Math.sin(lt * 6 + i) * 0.4; c.armR.rotation.z = 1.6 + Math.sin(lt * 6 + i) * 0.4; c.legL.rotation.x = Math.sin(lt * 5 + i) * 0.2; });
      const p = ease(clamp(lt / d)); look(lerp(-2.5, 1.5, p), 3.8, lerp(11, 10, p), -0.5, 2.4, 1.2); };
  },
  witnessShout(S) {
    const L = lavaStreet(S); const w = WIT(); w.g.position.set(0.5, 1.6, 1.2); S.scene.add(w.g); const T = 0.8;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.5, 4.7, 1.2).slice(0, 2), lt, '#fde047'); lavaBubbles([[-1, 0.1, 2.6], [2, 0.1, 2.2]], lt); heatHaze(lt); };
    return (lt, d) => { L.tick(lt); if (lt < T) { w.setExpr('flat'); w.head.rotation.x = 0.4; } else { w.setExpr('shock'); w.head.rotation.x = 0; w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = 1.6 + (lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0);
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 4.8, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.5, 4.6, 1.2, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  officeWide(S) {
    const L = office(S); const ws = [0, 1, 2].map(i => { const ch = chair(); S.scene.add(ch); const c = officeWorker(i, { expr: 'nervous' }); seat(c, 0.4); ch.add(c.g); c.g.rotation.y = 0; return { ch, c, i }; });
    post = (lt) => { lavaBubbles([[-2, 0.2, 0], [2, 0.2, -1], [0, 0.2, 2.5]], lt); heatHaze(lt, 0.12); };
    return (lt, d) => { L.tick(lt); ws.forEach(({ ch, c, i }) => { const x = -6 + ((lt * 2.4 + i * 4) % 12); ch.position.set(x, 0.12, -1 + i * 1.1); ch.rotation.y = Math.PI / 2 + Math.sin(lt * 3 + i) * 0.3; c.legL.rotation.x = -1.4 + Math.sin(lt * 10 + i) * 0.3; c.legR.rotation.x = -1.4 - Math.sin(lt * 10 + i) * 0.3; c.armL.rotation.z = -0.8; });
      const p = ease(clamp(lt / d)); look(lerp(-3, 2, p), 5.6, lerp(9.5, 8.5, p), 0, 1.8, -1); };
  },
  chairHop(S) {
    const L = office(S); const chs = [-3, 0, 3].map((x, i) => { const ch = chair(['#111827', '#7c2d12', '#1e3a8a'][i]); ch.position.set(x, 0.12, 0); S.scene.add(ch); return ch; });
    const e = officeWorker(1, { spk: 'e', expr: 'angry' }); S.scene.add(e.g); const st = officeWorker(2, { expr: 'shock' }); S.scene.add(st.g);
    post = (lt) => { lavaBubbles([[-1.5, 0.2, 1.2], [1.5, 0.2, 1.0]], lt); };
    return (lt, d) => { L.tick(lt); const ph = clamp((lt - 0.2) / 0.8); e.g.position.set(-3, 1.3, 0); e.g.rotation.y = 0.3; e.armR.rotation.x = -2.0 + Math.sin(lt * 9) * 0.3; e.armL.rotation.z = -1.2;
      st.g.position.set(lerp(0, 3, ph), 1.3 + Math.sin(ph * Math.PI) * 1.2, 0); st.g.rotation.y = -0.4; st.armL.rotation.z = -2.4; st.armR.rotation.z = 2.4; st.legL.rotation.x = -0.6 * Math.sin(ph * Math.PI); chs[2].rotation.y = lt * 2;
      const p = ease(clamp(lt / d)); look(lerp(-1, 0.5, p), 4.4, lerp(9.5, 8.5, p), 0, 2.8, 0); };
  },
  workerCU(S) {
    const L = office(S); const ch = chair(); ch.position.set(0, 0.12, -1); S.scene.add(ch); const e = officeWorker(1, { spk: 'e', expr: 'angry' }); e.g.position.set(0, 1.3, -1); S.scene.add(e.g);
    post = (lt) => { sweat(lt, 0.4, 4.9, -0.7, 0.2); };
    return (lt, d) => { L.tick(lt); e.setExpr(lt < 0.6 ? 'angry' : 'shock'); e.armR.rotation.x = -2.6 + Math.sin(lt * 9) * 0.2; e.g.rotation.z = Math.sin(lt * 5) * 0.06;
      const p = ease(clamp(lt / d)); look(lerp(0.7, 0.3, p), 4.4, lerp(3.9, 3.4, p), 0, 4.2, -1); };
  },
  reporterLava(S) {
    const L = lavaStreet(S); const crate = box(1.6, 1.2, 1.6, lam('#a16207')); crate.position.set(0.4, 0.6, 1.8); S.scene.add(crate); const r = reporter(0.4, 1.8, -0.05); r.g.position.y = 1.2; S.scene.add(r.g);
    post = (lt) => { if (lt < 0.3) star(...proj(1.3, 4.3, 2.6).slice(0, 2), 70, 1); lavaBubbles([[-1.5, 0.1, 3.2], [2.4, 0.1, 3.0]], lt); heatHaze(lt, 0.14); };
    return (lt, d) => { L.tick(lt); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.armL.rotation.x = Math.sin(lt * 2) * 0.1; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 4.8, lerp(10.0, 8.4, p), 0.3, 4.1, 1.8); };
  },
  bakeryWide(S) {
    bakerySet(S).desks.forEach(k => k.g.visible = false); const L = lavaFloor(S, { size: 20, y: 0.12 }); const ls = floatLoaves(S, 6, 3, [-5, 2, -2, 3]);
    const b = baker({ expr: 'smile' }); b.g.position.set(3.5, 0.1, -4.8); S.scene.add(b.g);
    const c = folk(2, { expr: 'nervous' }); S.scene.add(c.g);
    post = (lt) => { lavaBubbles([[-3, 0.2, 0], [0, 0.2, 1.5]], lt); };
    return (lt, d) => { L.tick(lt); bobLoaves(ls, lt); const l = ls[1]; c.g.position.set(l.position.x, l.position.y + 0.55, l.position.z); c.armL.rotation.z = -1.6 - Math.sin(lt * 6) * 0.3; c.armR.rotation.z = 1.6;
      b.armR.rotation.z = 1.8 + Math.sin(lt * 4) * 0.3; const p = ease(clamp(lt / d)); look(lerp(-5, 2, p), 6.0, lerp(10, 9, p), lerp(-2, 1, p), 1.8, -2); };
  },
  bakerCU(S) {
    bakerySet(S).desks.forEach(k => k.g.visible = false); const L = lavaFloor(S, { size: 20, y: 0.12 }); const big = loaf('#b45309', 3.2); big.position.set(0, 0.6, -1.6); S.scene.add(big);
    const b = makeChar({ shirt: '#ffffff', pants: '#e5e7eb', hair: '#e5e7eb', long: true, lashes: true, skin: '#f2c9a0', expr: 'smile', spk: 'b', acc: 'glasses', bun: true }); const ap = box(1.24, 1.5, 0.06, lam('#fef3c7'), false, 0.03); ap.position.set(0, 1.45, 0.36); b.g.add(ap); b.g.position.set(0, 1.25, -1.6); S.scene.add(b.g);
    const rp = box(0.5, 0.5, 2.0, lam('#a16207'), false, 0.03); rp.position.set(0, -1.3, 0.6); rp.rotation.x = 0.2; b.armR.add(rp);
    return (lt, d) => { L.tick(lt); big.position.y = 0.6 + Math.sin(lt * 2) * 0.12; b.g.position.y = 1.25 + Math.sin(lt * 2) * 0.12; b.armR.rotation.x = -0.5 + Math.sin(lt * 3) * 0.15; b.armR.rotation.z = 0.5; b.armL.rotation.z = -1.0 - Math.sin(lt * 4) * 0.2; b.setExpr('smile');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 4.5, lerp(2.4, 1.8, p), 0, 4.4, -1.6); };
  },
  breadJump(S) {
    bakerySet(S).desks.forEach(k => k.g.visible = false); const L = lavaFloor(S, { size: 20, y: 0.12 }); const ls = [-4, -1.3, 1.4, 4].map((x, i) => { const l = loaf(['#d97706', '#b45309', '#f59e0b', '#d97706'][i], 2.4); l.x0 = x; l.z0 = 0.5; l.ph = i; S.scene.add(l); return l; }); const c = folk(5, { expr: 'shock' }); S.scene.add(c.g);
    post = (lt) => { lavaBubbles([[-2.6, 0.2, 1.2], [0, 0.2, 1.4], [2.8, 0.2, 1.2]], lt); };
    return (lt, d) => { L.tick(lt); bobLoaves(ls, lt); const seg = Math.min(2, Math.floor(lt / 0.5)), k = clamp((lt - seg * 0.5) / 0.5); const a = ls[seg], b = ls[seg + 1]; c.g.position.set(lerp(a.position.x, b.position.x, k), lerp(a.position.y, b.position.y, k) + 0.55 + Math.sin(k * Math.PI) * 1.4, 0.5); c.g.rotation.y = Math.PI / 2; c.legL.rotation.x = -0.7 * Math.sin(k * Math.PI); c.legR.rotation.x = 0.5 * Math.sin(k * Math.PI); c.armL.rotation.z = -2.4; c.armR.rotation.z = 2.4;
      const p = ease(clamp(lt / d)); look(lerp(-2, 2, p), 5.0, 11.5, lerp(-2, 2, p), 3.6, 0.5); };
  },
  witnessStare(S) {
    bakerySet(S).desks.forEach(k => k.g.visible = false); const L = lavaFloor(S, { size: 20, y: 0.12 }); const l = loaf('#b45309', 2.4); l.position.set(-0.6, 0.6, 0.6); S.scene.add(l); const w = WIT({ expr: 'flat' }); S.scene.add(w.g);
    return (lt, d) => { L.tick(lt); l.position.y = 0.6 + Math.sin(lt * 2) * 0.12; w.g.position.set(-0.6, l.position.y + 0.55, 0.6); w.setExpr(lt < 0.6 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.6 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 4.6, lerp(6.4, 5.2, p), -0.6, 4.1, 0.6); };
  },
  mayorStones(S) {
    const L = lavaStreet(S, { seed: 12, noProps: true }); const st = [[-6, 3], [-3.5, 2.4], [-1, 3.2], [1.5, 2.4], [4, 3.2], [6.5, 2.6]].map(([x, z]) => { const s = stone(0.9); s.position.x = x; s.position.z = z; S.scene.add(s); return s; }); const m = mayor({ spk: null, expr: 'nervous' }); S.scene.add(m.g);
    post = (lt) => { lavaBubbles([[-2.2, 0.1, 4.0], [0.3, 0.1, 4.2], [2.8, 0.1, 3.8]], lt); heatHaze(lt, 0.14); };
    return (lt, d) => { L.tick(lt); const seg = Math.min(4, Math.floor(lt / 0.55)), k = clamp((lt - seg * 0.55) / 0.55); const a = st[seg], b = st[seg + 1]; m.g.position.set(lerp(a.position.x, b.position.x, k), 0.5 + Math.sin(k * Math.PI) * 0.9, lerp(a.position.z, b.position.z, k)); m.g.rotation.y = Math.PI / 2; m.armL.rotation.z = -1.6; m.armR.rotation.z = 1.6; m.legL.rotation.x = -0.6 * Math.sin(k * Math.PI);
      const p = ease(clamp(lt / d)); look(lerp(-4, 3, p), 4.4, 13, lerp(-3, 3, p), 2.0, 2.8); };
  },
  mayorCU(S) {
    const L = lavaStreet(S, { seed: 12, noProps: true }); const s = stone(0.9); s.position.set(0, 0, 2.4); S.scene.add(s); const m = mayor({ expr: 'nervous' }); m.g.position.set(0, 0.5, 2.4); S.scene.add(m.g);
    post = (lt) => { sweat(lt, 0.5, 4.2, 2.8, 0.1); sweat(lt, -0.4, 4.0, 2.8, 0.9); heatHaze(lt, 0.16); };
    return (lt, d) => { L.tick(lt); m.setExpr(lt > 1.2 ? 'nervous' : 'smile'); m.g.rotation.z = Math.sin(lt * 3) * 0.08; m.armL.rotation.z = -1.4 - Math.sin(lt * 5) * 0.3; m.armR.rotation.z = 1.4 + Math.sin(lt * 5) * 0.3;
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.7, lerp(5.6, 5.1, p), 0, 3.5, 2.4); };
  },
  mayorWobble(S) {
    const L = lavaStreet(S, { seed: 12, noProps: true }); const s = stone(0.9); s.position.set(0, 0, 2.4); S.scene.add(s); const m = mayor({ spk: null, expr: 'shock' }); m.g.position.set(0, 0.5, 2.4); S.scene.add(m.g);
    post = (lt) => { lavaBubbles([[-1, 0.1, 3.4], [1.2, 0.1, 3.6]], lt * 1.5); };
    return (lt, d) => { L.tick(lt); m.g.rotation.z = Math.sin(lt * 7) * 0.35; m.legR.rotation.x = -1.0; m.armL.rotation.z = -2.2 - Math.sin(lt * 9) * 0.4; m.armR.rotation.z = 2.2 + Math.sin(lt * 9) * 0.4;
      const p = ease(clamp(lt / d)); look(lerp(-1.5, 1.5, p), 3.0, 9.0, 0, 2.6, 2.4); };
  },
  reporterFollow(S) {
    const L = lavaStreet(S, { seed: 12, noProps: true }); const st = [[4, 2.6], [2, 2.6], [0, 2.6]].map(([x, z]) => { const s = stone(0.9); s.position.set(x, 0, z); S.scene.add(s); return s; }); const r = reporter(3, 2.6, -0.5); S.scene.add(r.g);
    return (lt, d) => { L.tick(lt); const k = clamp(lt / d); r.g.position.set(lerp(4, 1.0, k), 0.5 + Math.abs(Math.sin(k * Math.PI * 1.5)) * 0.6, 2.6); r.armR.rotation.x = -1.9; r.g.rotation.y = -1.2; r.setExpr('flat');
      const p = ease(k); look(lerp(6.0, 3.2, p), 4.0, lerp(11.5, 10.5, p), lerp(3.0, 1.0, p), 3.2, 2.6); };
  },
  reporterCam(S) {
    const L = lavaStreet(S, { seed: 12, noProps: true }); const s = stone(1.0); s.position.set(0.4, 0, 2.6); S.scene.add(s); const r = reporter(0.4, 2.6, 0.0); r.g.position.y = 0.5; S.scene.add(r.g);
    post = (lt) => { vignette(0.25 + 0.3 * clamp(lt / 3.5)); lavaBubbles([[-1, 0.1, 3.8], [2, 0.1, 3.9]], lt); };
    return (lt, d) => { L.tick(lt); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat');
      const z = lerp(10.6, 7.4, ease(clamp(lt / d))); look(0.5, 3.8, z, 0.4, 3.6, 2.6); };
  },
  kidRoomShot(S) {
    const L = kidRoom(S); const k = gamerKid({ spk: null }); k.g.position.set(0, 1.4, -3.5); seat(k, 1.3); S.scene.add(k.g);
    post = (lt) => { if (lt > 1.2) { const [x, y] = proj(0.6, 1.9, -2.6); star(x, y, 60 * Math.abs(Math.sin(lt * 4)) + 20, 1, '#a5f3fc'); } };
    return (lt, d) => { L.tick(lt); k.head.rotation.x = 0.35; k.setExpr(lt > 1.4 ? 'shock' : 'neutral'); k.console.position.y = 1.15 + Math.sin(lt * 9) * 0.03;
      const p = ease(clamp(lt / d)); look(lerp(-2.5, -0.5, p), 4.6, lerp(6.5, 4.5, p), 0, 2.2, -3.4); };
  },
  menuUI(S) {
    const L = kidRoom(S); const k = gamerKid({ spk: null, expr: 'shock' }); k.g.position.set(0, 1.4, -3.5); seat(k, 1.3); S.scene.add(k.g);
    post = (lt) => { gameMenu(lt, Math.floor(lt * 3) % 3 === 0 ? 2 : 2, { t0: 0.1 }); };
    return (lt, d) => { L.tick(lt); const p = ease(clamp(lt / d)); look(0, 3.6, lerp(4.4, 4.0, p), 0, 2.6, -3.4); };
  },
  kidCU(S) {
    const L = kidRoom(S); const k = gamerKid(); k.g.position.set(0, 1.4, -3.5); seat(k, 1.3); S.scene.add(k.g);
    return (lt, d) => { L.tick(lt); k.head.rotation.x = lt < 0.4 ? 0.3 : 0; k.setExpr(lt < 0.6 ? 'shock' : 'nervous'); k.head.rotation.z = Math.sin(lt * 2) * 0.05; k.console.position.z = 0.7 + Math.sin(lt * 3) * 0.02;
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0.15, p), 3.4, lerp(0.0, -0.6, p), 0, 3.25, -3.5); };
  },
  holdReact(S) {
    const L = lavaStreet(S, { seed: 12, noProps: true }); const crate = box(4.0, 1.0, 1.6, lam('#a16207')); crate.position.set(0, 0.5, 1.0); S.scene.add(crate); const r = reporter(-0.9, 1.0, 0.15); r.g.position.y = 1.0; r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 1.0, 1.0); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { L.tick(lt * 0.2); r.setExpr('flat'); w.setExpr('flat'); look(0.05, 4.0, lerp(7.2, 6.9, lt / d), 0.05, 3.9, 1.0); };
  },
  selectEasy(S) {
    const L = kidRoom(S); const k = gamerKid({ spk: null, expr: 'smile' }); k.g.position.set(0, 1.4, -3.5); seat(k, 1.3); S.scene.add(k.g);
    post = (lt) => { const sel = lt < 0.7 ? 2 : lt < 1.2 ? 1 : 0; gameMenu(lt, sel, { t0: -1 }); if (lt > 1.3 && lt < 1.8) sparks(W / 2, 820, lt, 1.3, 0.5); if (lt > 1.6) impactFlash(lt, 1.6); };
    return (lt, d) => { L.tick(lt); look(0, 3.6, 4.0, 0, 2.6, -3.4); };
  },
  jellyTransform(S) {
    lavaStreet(S, { seed: 8, noLight: true }); const J = lavaFloor(S, { jelly: true, y: 0.05 }); J.m.visible = false; const cs = [[-4, 1.15, 1.4, 0], [0.5, 1.6, 1.2, 2], [2.6, 1.2, 1.0, 4]].map(([x, y, z, i]) => { const c = folk(i, { expr: 'shock' }); c.g.position.set(x, y, z); S.scene.add(c.g); return c; });
    const T = 0.5;
    post = (lt) => { if (lt > T - 0.05 && lt < T + 0.2) impactFlash(lt, T); if (lt > T) sparkleAt([[-3, 0.3, 3], [0, 0.3, 3.5], [3, 0.3, 3]], lt); };
    return (lt, d) => { J.m.visible = lt > T; J.m.scale.set(1, 1 + (lt > T ? Math.sin(lt * 14) * 0.02 * Math.exp(-(lt - T) * 2) : 0), 1); cs.forEach((c, i) => { c.setExpr(lt > T + 0.5 ? 'smile' : 'shock'); c.head.rotation.x = 0.4; c.g.position.y = [1.15, 1.6, 1.2][i] + (lt > T ? Math.abs(Math.sin((lt - T) * 6 + i)) * 0.2 : 0); });
      const p = ease(clamp(lt / d)); look(lerp(-1, 1, p), 6.0, lerp(12, 10.5, p), 0, 1.4, 1.4); };
  },
  bounceTown(S) {
    lavaStreet(S, { seed: 8, noLight: true }); lavaFloor(S, { jelly: true, y: 0.05 }); const cs = [0, 1, 2, 3].map(i => { const c = folk(i + 1, { expr: 'smile' }); c.g.position.set(-4.5 + i * 3, 0, 1.4 + (i % 2) * 1.2); S.scene.add(c.g); return c; }); const m = mayor({ spk: 'm', expr: 'smile' }); m.g.position.set(0, 0, 3.4); S.scene.add(m.g);
    post = (lt) => { sparkleAt([[-3, 0.3, 3], [3, 0.3, 3]], lt, 0.6); };
    return (lt, d) => { cs.forEach((c, i) => bounce(c, lt, i * 1.3, 1.4)); bounce(m, lt * 1.1, 0.5, 2.2); m.setExpr('smile');
      const p = ease(clamp(lt / d)); look(lerp(-2, 1, p), 4.0, lerp(13, 12, p), 0, 3.0, 1.8); };
  },
  bounceMayor(S) {
    lavaStreet(S, { seed: 8, noLight: true }); lavaFloor(S, { jelly: true, y: 0.05 }); const m = mayor({ spk: null, expr: 'smile' }); m.g.position.set(0, 0, 2.0); S.scene.add(m.g);
    post = (lt) => { sparkleAt([[-1, 4, 2], [1, 5, 2]], lt, 0.7); };
    return (lt, d) => { const b = Math.abs(Math.sin(lt * 2.6)); m.g.position.y = b * 5; m.g.rotation.x = Math.sin(lt * 2.6) * 0.3; m.armL.rotation.z = -2.6; m.armR.rotation.z = 2.6; m.legL.rotation.x = 0.4; m.legR.rotation.x = -0.4; m.setExpr('smile');
      look(0.5, 3.5 + m.g.position.y * 0.7, 10, 0, 3.0 + m.g.position.y * 0.9, 2.0); };
  },
  reporterLower(S) {
    lavaStreet(S, { seed: 8, noLight: true }); lavaFloor(S, { jelly: true, y: 0.05 }); const r = reporter(0.2, 2.6, 0.05); S.scene.add(r.g); const cs = [0, 1].map(i => { const c = folk(i + 3, { expr: 'smile' }); c.g.position.set(-3.5 + i * 7, 0, -0.5); S.scene.add(c.g); return c; });
    return (lt, d) => { r.g.position.y = Math.abs(Math.sin(lt * 3)) * 0.35; cs.forEach((c, i) => bounce(c, lt, i * 2, 1.6));
      const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.6, lerp(10.5, 9.2, p), 0.2, 3.2, 1); };
  },
  endCardShot,
};
const PLAN = [
  ['townLava', 0, { noGround: true }], ['lavaPush', 2.1, { noGround: true }], ['peopleOnThings', 4.0, { noGround: true }], ['witnessShout', 5.7, { noGround: true }],
  ['officeWide', 8.1, { noGround: true }], ['chairHop', 10.6, { noGround: true }], ['workerCU', 12.4, { noGround: true }], ['reporterLava', 14.1, { noGround: true }],
  ['bakeryWide', 17.1, { noGround: true }], ['bakerCU', 19.9, { noGround: true }], ['breadJump', 22.9, { noGround: true }], ['witnessStare', 24.4, { noGround: true }],
  ['mayorStones', 27.0, { noGround: true }], ['mayorCU', 29.7, { noGround: true }], ['mayorWobble', 32.0, { noGround: true }], ['reporterFollow', 33.3, { noGround: true }], ['reporterCam', 34.1, { noGround: true }],
  ['kidRoomShot', 38.4, { noGround: true }], ['menuUI', 40.8, { noGround: true }], ['kidCU', 42.9, { noGround: true }], ['holdReact', 45.6, { noGround: true }],
  ['selectEasy', 47.2, { noGround: true }], ['jellyTransform', 49.4, { noGround: true }], ['bounceTown', 51.6, { noGround: true }], ['bounceMayor', 53.5, { noGround: true }], ['reporterLower', 55.4, { noGround: true }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['FLOOR', 'LAVA', 'MONDAYS', 'WHY', 'HUZZ', 'SHOT', 'CHAIR', 'CARPET', 'STEVE', 'NORMAL', 'BAKERY', 'BREAD', 'LOAF', 'CROISSANT', 'HAND', 'MAYOR', 'STONES', 'FINE', 'EXPLANATION', 'KID', 'MENU', 'HARD', 'MODE', 'EASY', 'WHEEE']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], e: ['OFFICE WORKER', '#93c5fd'], b: ['BAKER', '#fde68a'], m: ['MAYOR', '#fca5a5'], c: ['KID GAMER', '#fca5a5'] };
