
// ================= Episode 49: The clouds are sheep =================
// ---------- sheep cloud ----------
function sheepCloud(o = {}) {
  const g = new THREE.Group(); const wm = lam(o.shaved ? '#fbcfe8' : '#ffffff', { emissive: o.shaved ? 0x000000 : 0x555555 }); const dk = lam('#3f3f46');
  const r = rng(o.seed || 3);
  if (!o.shaved) { [[0, 0, 0, 4.2, 2.6, 2.8], [1.4, 0.9, 0.3, 2.2, 1.8, 2.4], [-1.4, 0.8, -0.2, 2.4, 1.9, 2.4], [0, 1.4, 0, 2.4, 1.6, 2.2], [1.8, -0.2, 0.2, 1.6, 1.6, 2.6], [-1.9, -0.1, 0, 1.6, 1.7, 2.6]].forEach(([x, y, z, w, h, d]) => { const b = box(w, h, d, wm, false, 0.08); b.position.set(x + (r() - 0.5) * 0.2, y, z); g.add(b); }); }
  else { const b = box(3.0, 1.6, 1.8, wm, false, 0.07); g.add(b); }
  const head = new THREE.Group(); head.position.set(0, 0.5, o.shaved ? 1.3 : 1.75); g.add(head);
  const fm = new THREE.MeshToonMaterial({ map: faceTex('#3f3f46', o.expr || 'smile'), gradientMap: grad });
  const hm = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.3, 1.2), [dk, dk, dk, dk, fm, dk]); addOutline(hm, 0.07); head.add(hm);
  [-1, 1].forEach(s => { const e = box(0.5, 0.2, 0.3, dk, false, 0.04); e.position.set(s * 0.78, 0.35, 0); e.rotation.z = s * 0.4; head.add(e); });
  if (!o.shaved) { const tuft = box(1.0, 0.45, 0.9, wm, false, 0.05); tuft.position.y = 0.85; head.add(tuft); }
  const legs = [[-1.2, -0.7], [1.2, -0.7], [-1.2, 0.7], [1.2, 0.7]].map(([x, z]) => { const l = box(0.4, 1.2, 0.4, dk, false, 0.04); l.position.set(x, -1.6, z); g.add(l); return l; });
  g.scale.setScalar(o.s || 1);
  return { g, head, fm, legs, setExpr(e) { fm.map = faceTex('#3f3f46', e); fm.needsUpdate = true; }, kick(lt) { legs.forEach((l, i) => l.rotation.x = Math.sin(lt * 5 + i * 1.6) * 0.35); head.rotation.z = Math.sin(lt * 1.3) * 0.1; } };
}
function skySheep(S, n, seed, o = {}) { const r = rng(seed); return Array.from({ length: n }, (_, i) => { const sh = sheepCloud({ seed: seed + i, s: (o.s || 1.1) * (0.8 + r() * 0.5), expr: ['smile', 'neutral', 'smug'][i % 3] }); sh.x0 = (r() - 0.5) * (o.xr || 60); sh.y0 = (o.y || 18) + r() * (o.yr || 8); sh.z0 = (o.z || -30) - 6 - r() * (o.zr || 30); sh.g.rotation.y = (r() - 0.5) * 0.5; sh.dir = r() < 0.5 ? -1 : 1; sh.ph = r() * 6; S.scene.add(sh.g); return sh; }); }
function driftSheep(ss, lt, sp = 1) { ss.forEach(s => { s.g.position.set(s.x0 + s.dir * lt * sp, s.y0 + Math.sin(lt * 0.8 + s.ph) * 0.6, s.z0); s.kick(lt + s.ph); }); }
// ---------- 2D bits ----------
function zzz(x, y, lt, t0) { if (lt < t0) return; ctx.save(); ctx.font = '900 80px Cap'; ctx.textAlign = 'center'; ctx.lineWidth = 12; ctx.strokeStyle = '#111'; for (let i = 0; i < 3; i++) { const ph = ((lt - t0) * 0.7 + i / 3) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.fillStyle = '#93c5fd'; const xx = x + ph * 120 + i * 10, yy = y - ph * 260; ctx.strokeText('Z', xx, yy); ctx.fillText('Z', xx, yy); } ctx.restore(); }
function countNum(x, y, txt, lt, t0, t1) { if (lt < t0 || lt > t1) return; const s = back(clamp((lt - t0) / 0.2)); ctx.save(); ctx.translate(x, y - (lt - t0) * 60); ctx.scale(s, s); ctx.font = '900 110px Cap'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 18; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = '#fde047'; ctx.fillText(txt, 0, 0); ctx.restore(); }
function notes(x, y, lt, t0) { if (lt < t0) return; ctx.save(); ctx.font = '900 90px Cap'; ctx.textAlign = 'center'; ctx.lineWidth = 12; ctx.strokeStyle = '#111'; for (let i = 0; i < 4; i++) { const ph = ((lt - t0) * 0.9 + i / 4) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.fillStyle = ['#fde047', '#f9a8d4', '#86efac', '#93c5fd'][i]; const xx = x + 40 + ph * 280, yy = y - ph * 300 + Math.sin(ph * 9) * 30; ctx.strokeText('♪', xx, yy); ctx.fillText('♪', xx, yy); } ctx.restore(); }
function woolFall(lt, n = 50, k = 1) { ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 4; for (let i = 0; i < n; i++) { const x = (i * 211) % W + Math.sin(lt * 1.5 + i) * 40; const y = ((lt * (120 + (i % 5) * 40) * k + i * 97) % (H + 200)) - 100; const s = 18 + (i % 4) * 8; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.arc(x + s * 0.8, y + 4, s * 0.8, 0, 7); ctx.arc(x - s * 0.7, y + 5, s * 0.7, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function wink(x, y, lt, t0) { if (lt < t0 || lt > t0 + 0.6) return; star(x, y, 60 * Math.sin((lt - t0) / 0.6 * Math.PI) + 10, 1); }
// ---------- props, cast & sets ----------
function farmer(o = {}) { const c = makeChar({ shirt: '#ef4444', pants: '#1d4ed8', hair: '#78350f', skin: '#e0ac69', expr: 'neutral', spk: 'f', cap: '#facc15', collar: '#fca5a5', ...o }); [-1, 1].forEach(s => { const st = box(0.16, 1.4, 0.06, lam('#1d4ed8'), false, 0.02); st.position.set(s * 0.35, 1.9, 0.36); c.g.add(st); }); return c; }
function pilot(o = {}) { const c = makeChar({ shirt: '#f8fafc', jacket: '#1e3a8a', tie: '#111', pants: '#1e3a8a', cap: '#1e3a8a', skin: '#8d5a3b', expr: 'neutral', spk: 'p', ...o }); const w = box(0.5, 0.1, 0.05, lam('#facc15'), false, 0.02); w.position.set(-0.32, 2.1, 0.36); c.g.add(w); return c; }
function weatherLady(o = {}) { return makeChar({ shirt: '#f8fafc', jacket: '#0891b2', pants: '#164e63', hair: '#111', long: true, lashes: true, skin: '#c68642', expr: 'smile', spk: 'q', ...o }); }
function shepherd(o = {}) { const c = makeChar({ shirt: '#a16207', pants: '#78350f', hair: '#e5e7eb', skin: '#f1c27d', acc: 'beard', expr: 'flat', spk: 's', coat: '#92400e', ...o }); const sc = box(1.3, 0.3, 0.82, lam('#15803d')); sc.position.y = 2.42; c.g.add(sc); const sct = box(0.3, 0.9, 0.08, lam('#16a34a'), false, 0.03); sct.position.set(-0.3, 1.95, 0.42); c.g.add(sct);
  const staff = new THREE.Group(); const sp = box(0.16, 4.2, 0.16, lam('#7c4a1e'), true, 0.03); sp.position.y = 0.6; staff.add(sp); const hk = box(0.16, 0.16, 0.6, lam('#7c4a1e'), true, 0.03); hk.position.set(0, 2.7, 0.22); staff.add(hk); const hk2 = box(0.16, 0.5, 0.16, lam('#7c4a1e'), true, 0.03); hk2.position.set(0, 2.5, 0.48); staff.add(hk2); staff.position.set(0, -1.2, 0.1); c.armL.add(staff); c.armL.rotation.x = -0.4; return c; }
function farm(S, o = {}) {
  const barn = box(7, 5, 6, lam('#b91c1c')); barn.position.set(-8, 2.5, -10); S.scene.add(barn);
  const rf = mesh(new THREE.ConeGeometry(5.4, 2.6, 4), lam('#7f1d1d'), 0.08); rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, 0.9); rf.position.set(-8, 6.3, -10); S.scene.add(rf);
  const bd = box(2.4, 3.2, 0.1, lam('#fef3c7'), false, 0.05); bd.position.set(-8, 1.6, -6.95); S.scene.add(bd); const x1 = box(0.15, 3.6, 0.05, lam('#b91c1c'), false, 0); x1.position.set(-8, 1.6, -6.88); x1.rotation.z = 0.6; S.scene.add(x1); const x2 = x1.clone(); x2.rotation.z = -0.6; S.scene.add(x2);
  [[4, -6], [6.5, -8], [9, -5]].forEach(([x, z]) => { const h = box(2.2, 1.6, 2.2, lam('#facc15')); h.position.set(x, 0.8, z); S.scene.add(h); });
  for (let i = 0; i < 12; i++) { const p = box(0.25, 1.4, 0.25, lam('#a16207'), true, 0.03); p.position.set(-14 + i * 2.6, 0.7, -3.5); S.scene.add(p); } [0.6, 1.1].forEach(y => { const r = box(29, 0.16, 0.1, lam('#ca8a04'), false, 0.03); r.position.set(0.3, y, -3.5); S.scene.add(r); });
  tree(S, 12, -12, 1.0); tree(S, -15, -14, 0.9);
  [[-14, -10, 1.6]].forEach(([cx, cz, s]) => cloud(S, cx, 24, cz, s));
}
function hill(S) {
  const h = mesh(new THREE.CylinderGeometry(14, 22, 5, 10), lam('#4ade80'), 0.08); h.position.set(0, 0, -16); S.scene.add(h);
  const posts = [[-6, 'up'], [-3.5, 'up'], [-1, 'down'], [1.5, 'down'], [4, 'up'], [6.5, 'up']]; posts.forEach(([x, st], i) => { const p = box(0.3, 1.8, 0.3, lam('#a16207'), true, 0.03); p.position.set(x, 3.4, -6.5 - Math.abs(x) * 0.15); if (st === 'down') { p.rotation.z = 1.3; p.position.y = 2.7; } S.scene.add(p); });
  [[-4.8, 3.9], [5.3, 3.9], [-4.8, 3.3], [5.3, 3.3]].forEach(([x, y]) => { const r = box(2.6, 0.16, 0.1, lam('#ca8a04'), false, 0.03); r.position.set(x, y, -6.8); S.scene.add(r); });
  const br = box(2.6, 0.16, 0.1, lam('#ca8a04'), false, 0.03); br.position.set(0.3, 2.62, -6.2); br.rotation.set(0.2, 0.4, 0.3); S.scene.add(br);
  const sg = labelBox(2.2, 0.9, 0.08, ['KEEP', 'CLOSED'], '#fef3c7', '#b91c1c', 72); sg.position.set(-3.5, 4.3, -6.3); sg.rotation.z = 0.15; S.scene.add(sg);
}
function plane() {
  const g = new THREE.Group(); const body = box(1.6, 1.6, 7, lam('#f8fafc')); g.add(body); const nose = box(1.2, 1.2, 1.0, lam('#ef4444')); nose.position.z = 4.0; g.add(nose);
  const wing = box(11, 0.2, 1.8, lam('#e2e8f0')); wing.position.set(0, -0.2, 0.6); g.add(wing); const tw = box(4, 0.15, 1.0, lam('#e2e8f0')); tw.position.set(0, 0.3, -3.2); g.add(tw); const fin = box(0.15, 1.8, 1.3, lam('#ef4444')); fin.position.set(0, 1.4, -3.2); g.add(fin);
  for (let i = 0; i < 4; i++) { const w = box(0.05, 0.4, 0.5, lam('#38bdf8'), false, 0.02); w.position.set(0.82, 0.3, 2 - i * 1.1); g.add(w); const w2 = w.clone(); w2.position.x = -0.82; g.add(w2); }
  const cw = box(1.0, 0.5, 0.1, lam('#38bdf8'), false, 0.03); cw.position.set(0, 0.55, 3.0); cw.rotation.x = -0.5; g.add(cw);
  const prop = new THREE.Group(); prop.position.z = 4.6; g.add(prop); [0, 1].forEach(i => { const b = box(0.2, 2.6, 0.1, lam('#374151'), false, 0.02); b.rotation.z = i * Math.PI / 2; prop.add(b); });
  return { g, tick(lt) { prop.rotation.z = lt * 30; } };
}
function weatherSet(S) {
  room(S, 14, 12, 7, '#0f172a', '#1e293b', { light: 26, ceil: '#0f172a' });
  const mt = canvasTex(1024, 576, (g, w, h) => { g.fillStyle = '#38bdf8'; g.fillRect(0, 0, w, h); g.fillStyle = '#4ade80'; g.beginPath(); g.moveTo(80, 520); g.quadraticCurveTo(200, 160, 520, 220); g.quadraticCurveTo(840, 120, 960, 520); g.fill(); g.lineWidth = 8; g.strokeStyle = '#111'; g.stroke();
    [[260, 220], [520, 160], [760, 240]].forEach(([x, y]) => { g.fillStyle = '#fff'; [[0, 0, 60], [50, 10, 46], [-50, 10, 46], [0, -30, 44]].forEach(([a, b, r]) => { g.beginPath(); g.arc(x + a, y + b, r, 0, 7); g.fill(); g.stroke(); }); g.fillStyle = '#3f3f46'; g.fillRect(x + 70, y - 20, 40, 44); g.strokeRect(x + 70, y - 20, 40, 44); });
    g.font = '900 64px Cap'; g.fillStyle = '#111'; g.fillText('FORECAST', 40, 80); g.fillStyle = '#fff'; g.font = '900 80px Cap'; g.fillText('100% WOOL', 560, 520); });
  const scr = new THREE.Mesh(new THREE.BoxGeometry(9, 5.1, 0.2), [lam('#111'), lam('#111'), lam('#111'), lam('#111'), new THREE.MeshBasicMaterial({ map: mt }), lam('#111')]); addOutline(scr, 0.1); scr.position.set(0, 3.5, -5.8); S.scene.add(scr);
  const cam2 = box(1.0, 0.9, 1.4, lam('#111')); cam2.position.set(4.5, 2.6, 3.5); S.scene.add(cam2); const tri = box(0.12, 2.4, 0.12, lam('#374151'), false, 0.02); tri.position.set(4.5, 1.1, 3.5); S.scene.add(tri);
  const tufts = Array.from({ length: 10 }, (_, i) => { const t = box(0.5 + (i % 3) * 0.2, 0.35, 0.45, lam('#ffffff', { emissive: 0x444444 }), false, 0.04); S.scene.add(t); t.x0 = -3 + (i * 1.37) % 6; t.ph = i * 0.31; return t; });
  return { tufts, tick(lt, k = 1) { tufts.forEach(t => { const ph = (lt * 0.35 * k + t.ph) % 1; t.position.set(t.x0 + Math.sin(lt + t.ph * 9) * 0.3, 7 - ph * 7, -1.5 + (t.ph * 3) % 2); t.rotation.set(lt + t.ph, lt * 0.7, 0); }); } };
}
function woolPile(S, n, x, z, s = 1) { const r = rng(n); for (let i = 0; i < n; i++) { const b = box(0.7 * s, 0.5 * s, 0.7 * s, lam('#ffffff', { emissive: 0x333333 }), false, 0.04); b.position.set(x + (r() - 0.5) * 3 * s, 0.25 * s + (r() * 0.4) * s, z + (r() - 0.5) * 2 * s); b.rotation.y = r() * 3; S.scene.add(b); } }
// ---------- shots ----------
const SHOTS = {
  skyWide(S) {
    street(S, 7); const ss = skySheep(S, 6, 11, { y: 16, yr: 10, z: -26, zr: 24, xr: 50 }); const ps = peds(S, 3, 1, -10);
    return (lt, d) => { driftSheep(ss, lt, 2.0); walkPeds(ps, lt, 1.2);
      const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(4.5, 3.4, p), lerp(28, 20, p), 0, lerp(9, 13, p), -20); };
  },
  sheepPush(S) {
    S.scene.background.set('#7dd3fc'); const sh = sheepCloud({ s: 2.0, expr: 'neutral' }); S.scene.add(sh.g); sh.g.rotation.y = 0.3; cloud(S, -14, -2, -20, 1.4); cloud(S, 16, 4, -30, 1.8);
    return (lt, d) => { sh.kick(lt); sh.setExpr(lt > 1.1 ? 'smile' : 'neutral'); sh.g.position.y = Math.sin(lt * 1.2) * 0.3; sh.head.rotation.x = lt > 1.1 ? Math.sin(lt * 6) * 0.1 : 0;
      const p = easeOut(clamp(lt / 1.4)); look(lerp(4, 2, p), lerp(2, 1.5, p), lerp(46, 26, p), 0, 0.8, 0); };
  },
  peopleLook(S) {
    street(S, 7); const ss = skySheep(S, 4, 21, { y: 13, yr: 5, z: -14, zr: 10, xr: 30 });
    const cs = [[-2.6, 'shock', 0], [0, 'smile', 2], [2.6, 'shock', 4]].map(([x, e, i]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 1.4); S.scene.add(c.g); return c; });
    return (lt, d) => { driftSheep(ss, lt, 1.5); cs.forEach((c, i) => { c.head.rotation.x = -0.45; c.armR.rotation.x = i === 1 ? -2.8 : -0.3; c.armL.rotation.z = i === 1 ? 0 : -0.5 - Math.sin(lt * 9 + i) * 0.2; c.g.position.y = i === 1 ? Math.abs(Math.sin(lt * 7)) * 0.15 : 0; });
      const p = ease(clamp(lt / d)); look(lerp(0.6, -0.4, p), lerp(1.6, 1.9, p), lerp(10.5, 9.2, p), 0, 3.8, 0); };
  },
  witnessShout(S) {
    street(S, 7); const ss = skySheep(S, 3, 31, { y: 12, yr: 4, z: -12, zr: 8, xr: 20 }); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const T = 0.3;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { driftSheep(ss, lt, 1.2); if (lt < T) { w.setExpr('flat'); w.head.rotation.x = -0.4; } else { w.setExpr('shock'); w.head.rotation.x = 0; w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.4, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.4, 3.2, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  farmerField(S) {
    farm(S); const ss = skySheep(S, 7, 41, { y: 14, yr: 8, z: -20, zr: 20, xr: 40 }); const f = farmer({ spk: null }); f.g.position.set(0, 0, 0); S.scene.add(f.g);
    return (lt, d) => { driftSheep(ss, lt, 1.2); f.head.rotation.x = -0.5; f.armR.rotation.x = -2.7; f.armR.rotation.z = Math.sin(lt * 4) * 0.5; f.setExpr('neutral');
      const p = ease(clamp(lt / d)); look(lerp(3, 1, p), lerp(2.2, 2.6, p), lerp(10, 8, p), 0, lerp(4, 6, p), -6); };
  },
  farmerCount(S) {
    farm(S); const ss = skySheep(S, 5, 51, { y: 12, yr: 5, z: -14, zr: 10, xr: 24 }); const f = farmer(); f.g.position.set(0, 0, 0); f.g.rotation.y = 0.2; S.scene.add(f.g);
    post = (lt) => { countNum(W * 0.7, 520, '410', lt, 0.0, 0.7); countNum(W * 0.3, 470, '411', lt, 0.7, 1.4); countNum(W * 0.65, 440, '412', lt, 1.4, 2.4); };
    return (lt, d) => { driftSheep(ss, lt, 1.0); f.head.rotation.x = -0.35 + clamp((lt - 1.4) / 1) * 0.3; f.armR.rotation.x = -2.6 + clamp((lt - 1.4) / 1) * 1.6; f.armR.rotation.z = Math.sin(lt * 5) * 0.4; f.setExpr(lt > 1.6 ? 'flat' : 'neutral'); f.g.rotation.z = Math.sin(lt * 1.5) * 0.04 * clamp(lt - 1);
      const p = ease(clamp(lt / d)); look(lerp(1.2, 0.5, p), 3.0, lerp(4.6, 3.8, p), 0, 3.3, 0); };
  },
  farmerSleep(S) {
    farm(S); const ss = skySheep(S, 5, 61, { y: 13, yr: 5, z: -16, zr: 10, xr: 24 }); const f = farmer(); f.g.position.set(4, 0, -3.8); S.scene.add(f.g);
    const hay = box(2.6, 1.4, 2.0, lam('#facc15')); hay.position.set(4, 0.7, -5.6); S.scene.add(hay);
    post = (lt) => { if (lt > 0.6) zzz(...proj(4, 2.4, -4.2).slice(0, 2), lt, 0.6); };
    return (lt, d) => { driftSheep(ss, lt, 0.8); const k = ease(clamp(lt / 0.6)); f.g.rotation.x = lerp(0, -1.2, k); f.g.position.set(4, lerp(0, 0.6, k), lerp(-3.8, -4.0, k)); f.setExpr('flat'); f.armL.rotation.z = -0.5 * k; f.armR.rotation.z = 0.5 * k;
      const p = ease(clamp(lt / d)); look(lerp(1.5, 2.5, p), lerp(4.8, 4.2, p), lerp(4.2, 3.2, p), 4, 1.6, -4.4); };
  },
  reporterFarm(S) {
    farm(S); const ss = skySheep(S, 5, 71, { y: 12, yr: 6, z: -16, zr: 10, xr: 26 }); const r = reporter(0.4, 1.6, -0.05); S.scene.add(r.g);
    const f = farmer({ spk: null }); f.g.position.set(-3.5, 0.6, -2.0); f.g.rotation.x = -1.2; S.scene.add(f.g); const hay = box(2.6, 1.4, 2.0, lam('#facc15')); hay.position.set(-3.5, 0.7, -3.6); S.scene.add(hay);
    const T = 0.2;
    post = (lt) => { if (lt > T && lt < T + 0.3) star(...proj(1.3, 3.1, 2.4).slice(0, 2), 70, 1); zzz(...proj(-3.5, 2.6, -2.4).slice(0, 2), lt, 0); };
    return (lt, d) => { driftSheep(ss, lt, 1.0); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.armL.rotation.x = Math.sin(lt * 2) * 0.1; r.setExpr('flat'); f.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 3.6, lerp(10.0, 8.4, p), -0.4, 3.0, 0); };
  },
  planeSky(S) {
    S.scene.background.set('#7dd3fc'); const P = plane(); S.scene.add(P.g); const ss = skySheep(S, 7, 81, { y: -4, yr: 10, z: -10, zr: 40, xr: 40, s: 1.8 });
    return (lt, d) => { P.tick(lt); ss.forEach((s, i) => { s.g.position.set((i % 2 ? 1 : -1) * (6 + Math.abs(s.x0) * 0.6), s.y0 * 0.6 + Math.sin(lt + s.ph), 12 + i * 7 - lt * 9); s.g.rotation.y = Math.PI; s.kick(lt + s.ph); }); P.g.rotation.z = Math.sin(lt * 2.2) * 0.45; P.g.position.x = Math.sin(lt * 1.4) * 2.5; P.g.rotation.y = Math.PI + Math.cos(lt * 1.4) * 0.2;
      const p = ease(clamp(lt / d)); look(lerp(8, 5, p), lerp(5, 3, p), lerp(-14, -16, p), P.g.position.x, 0, 0, 0.03, lt); };
  },
  cockpitPilot(S) {
    room(S, 8, 8, 5, '#94a3b8', '#475569', { light: 16, ceil: '#64748b' });
    const wt = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#7dd3fc'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.strokeStyle = '#111'; g.lineWidth = 8; [[150, 140, 90], [230, 110, 70], [70, 150, 60], [190, 70, 60]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); }); g.fillStyle = '#3f3f46'; g.fillRect(290, 80, 110, 120); g.strokeRect(290, 80, 110, 120); g.fillStyle = '#fff'; g.fillRect(310, 110, 26, 14); g.beginPath(); g.arc(370, 118, 14, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.moveTo(310, 165); g.quadraticCurveTo(345, 185, 380, 160); g.stroke(); });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshBasicMaterial({ map: wt })); win.position.set(0, 3.0, -3.85); S.scene.add(win);
    const fr = box(6.4, 0.3, 0.2, lam('#334155')); fr.position.set(0, 1.5, -3.8); S.scene.add(fr); const pn = box(6, 1.0, 1.2, lam('#334155')); pn.position.set(0, 1.0, -3.2); S.scene.add(pn);
    const blinks = []; for (let i = 0; i < 8; i++) { const b = box(0.2, 0.08, 0.2, new THREE.MeshBasicMaterial({ color: ['#ef4444', '#facc15', '#22c55e', '#22d3ee'][i % 4] }), false, 0); b.position.set(-2 + i * 0.55, 1.55, -2.8); S.scene.add(b); blinks.push(b); }
    const p = pilot(); p.g.position.set(-0.6, 0.1, -0.9); p.g.rotation.y = 0.3; seat(p, -0.1); S.scene.add(p.g);
    post = (lt) => { wink(...proj(1.6, 3.2, -3.8).slice(0, 2), lt, 1.2); };
    return (lt, d) => { blinks.forEach((b, i) => b.visible = Math.sin(lt * 7 + i * 2.1) > -0.2); p.armR.rotation.x = -1.0 + Math.sin(lt * 3) * 0.1; p.armL.rotation.x = -1.0; p.setExpr(lt > 1.3 ? 'shock' : 'flat'); p.head.rotation.y = lt > 1.3 ? -0.5 : 0.1;
      const q = ease(clamp(lt / d)); look(lerp(1.4, 0.8, q), 2.9, lerp(3.4, 2.8, q), -0.2, 2.6, -1.6); };
  },
  sheepWink(S) {
    S.scene.background.set('#7dd3fc'); const sh = sheepCloud({ s: 1.4, expr: 'smug' }); S.scene.add(sh.g); sh.g.rotation.y = 0.15; cloud(S, -10, 0, -16, 1.2);
    post = (lt) => { wink(...proj(-0.35, 1.0, 3.4).slice(0, 2), lt, 0.3); };
    return (lt, d) => { sh.kick(lt); sh.head.rotation.x = Math.sin(lt * 3) * 0.05; const p = ease(clamp(lt / d)); look(lerp(1.0, 0.4, p), 1.2, lerp(9.5, 8.6, p), 0, 0.9, 2.0); };
  },
  witnessStare(S) {
    street(S, 7); const ss = skySheep(S, 4, 91, { y: 11, yr: 4, z: -12, zr: 8, xr: 22 }); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g);
    return (lt, d) => { driftSheep(ss, lt, 1.4); w.setExpr(lt < 0.7 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.7 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0; w.head.rotation.x = lt < 0.7 ? -0.3 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(7.6, 6.4, p), -0.6, 3.1, 2.0); };
  },
  weatherStudio(S) {
    const Wt = weatherSet(S); const q = weatherLady({ spk: null }); q.g.position.set(-1.8, 0.1, -2.2); q.g.rotation.y = 0.4; S.scene.add(q.g);
    return (lt, d) => { Wt.tick(lt, 0.6); q.armR.rotation.x = -1.4; q.armR.rotation.z = -1.0 + Math.sin(lt * 2) * 0.2; q.setExpr('smile'); q.head.rotation.y = -0.3;
      const p = ease(clamp(lt / d)); look(lerp(3, 1, p), 3.8, lerp(9, 7.5, p), 0, 3.3, -3.5); };
  },
  weatherCU(S) {
    const Wt = weatherSet(S); const q = weatherLady(); q.g.position.set(0, 0.1, -1.6); S.scene.add(q.g);
    const hat = new THREE.Group(); q.head.add(hat); const tufts = Array.from({ length: 5 }, (_, i) => { const t = box(0.5, 0.3, 0.5, lam('#ffffff', { emissive: 0x444444 }), false, 0.03); t.position.set(-0.4 + (i % 3) * 0.4, 1.45 + Math.floor(i / 3) * 0.25, (i % 2) * 0.2); hat.add(t); return t; });
    return (lt, d) => { Wt.tick(lt, 1.0); tufts.forEach((t, i) => t.visible = lt > 0.4 + i * 0.4); q.setExpr(lt > 1.6 ? 'nervous' : 'smile'); q.armR.rotation.x = -1.2 + Math.sin(lt * 3) * 0.15;
      const p = ease(clamp(lt / d)); look(lerp(0.5, 0.2, p), 3.2, lerp(2.6, 2.1, p), 0, 3.1, -1.6); };
  },
  woolCovered(S) {
    const Wt = weatherSet(S); woolPile(S, 26, 0, -1.6, 1.0); const q = weatherLady({ spk: null, expr: 'flat' }); q.g.position.set(0, 0.1, -1.6); S.scene.add(q.g);
    const lump = box(2.0, 2.6, 1.6, lam('#ffffff', { emissive: 0x444444 })); lump.position.set(0, 1.3, -1.6); S.scene.add(lump);
    const cap = box(1.6, 0.9, 1.5, lam('#ffffff', { emissive: 0x444444 })); cap.position.y = 1.45; q.head.add(cap);
    post = (lt) => { woolFall(lt, 30, 0.6); };
    return (lt, d) => { Wt.tick(lt, 1.2); q.head.rotation.y = Math.sin(lt * 3) * 0.2; q.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(-1.0, 0.6, p), 3.6, lerp(6.4, 5.4, p), 0, 2.6, -1.6); };
  },
  reporterFollow(S) {
    const Wt = weatherSet(S); const r = reporter(3, 1.0, -0.5); S.scene.add(r.g); woolPile(S, 14, -2, -2, 0.9);
    return (lt, d) => { Wt.tick(lt, 0.8); const k = clamp(lt / d); r.g.position.x = lerp(3.4, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.armR.rotation.z = -0.3; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat');
      const p = ease(k); look(lerp(5.0, 3.0, p), 3.8, lerp(9.0, 8.0, p), lerp(2.4, 0.6, p), 3.2, -1.0); };
  },
  reporterCam(S) {
    const Wt = weatherSet(S); const r = reporter(0.4, 0.6, 0.0); S.scene.add(r.g); woolPile(S, 14, -3, -2.2, 0.9);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { Wt.tick(lt, 0.4); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat');
      const z = lerp(8.8, 5.6, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.1, 0.6); };
  },
  hillWide(S) {
    hill(S); const ss = skySheep(S, 6, 101, { y: 16, yr: 8, z: -24, zr: 20, xr: 40 }); const s = shepherd({ spk: null }); s.g.position.set(-2.5, 2.5, -4.0); S.scene.add(s.g);
    return (lt, d) => { driftSheep(ss, lt, 1.5); s.armR.rotation.x = -1.6; s.armR.rotation.z = 0.6 + Math.sin(lt * 2) * 0.1; s.head.rotation.y = 0.5; s.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(-4, 2, p), lerp(4.5, 5.5, p), lerp(14, 12, p), 0, 4.2, -6); };
  },
  fenceCU(S) {
    hill(S); const ss = skySheep(S, 3, 111, { y: 9, yr: 4, z: -18, zr: 6, xr: 20 });
    post = (lt) => { sparkleAt([[0.3, 2.8, -6.0], [-1, 2.8, -6.0]], lt, 0.6); };
    return (lt, d) => { driftSheep(ss, lt, 1.0); const p = ease(clamp(lt / d)); look(lerp(-2.5, 1.5, p), 3.6, lerp(-0.5, -1.5, p), 0.3, 3.0, -6.5); };
  },
  shepherdCU(S) {
    hill(S); const ss = skySheep(S, 4, 121, { y: 12, yr: 6, z: -24, zr: 10, xr: 30 }); const s = shepherd(); s.g.position.set(0, 2.5, -4.0); s.g.rotation.y = 0.1; S.scene.add(s.g);
    return (lt, d) => { driftSheep(ss, lt, 0.8); s.setExpr('flat'); s.head.rotation.y = Math.sin(lt * 0.6) * 0.04; s.armR.rotation.x = lt > 1.2 ? -0.5 + Math.sin(lt * 3) * 0.1 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.7, 0.3, p), 5.7, lerp(0.4, -0.1, p), 0, 5.5, -4.0); };
  },
  holdReact(S) {
    hill(S); const r = reporter(-0.9, 1.0, 0.15); r.g.position.y = 2.5; r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 2.5, 1.0); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 5.5, lerp(7.2, 6.9, lt / d), 0.05, 5.4, 1.0); };
  },
  whistle(S) {
    hill(S); const s = shepherd({ spk: null }); s.g.position.set(0, 2.5, -4.0); S.scene.add(s.g); const ss = skySheep(S, 5, 131, { y: 14, yr: 6, z: -24, zr: 12, xr: 30 });
    post = (lt) => { notes(...proj(0.2, 5.4, -3.5).slice(0, 2), lt, 0.5); };
    return (lt, d) => { driftSheep(ss, lt, 1.0); s.armR.rotation.x = lt > 0.3 ? -2.8 : 0; s.armR.rotation.z = lt > 0.3 ? 0.5 : 0; s.setExpr('smug'); ss.forEach(sh => sh.head.rotation.y = (lt > 1.0 ? 0.6 : 0));
      const p = ease(clamp(lt / d)); look(lerp(2.5, 1.5, p), 5.0, lerp(5.0, 3.6, p), 0, 5.6, -4.0); };
  },
  cloudsLine(S) {
    street(S, 7); const ss = Array.from({ length: 6 }, (_, i) => { const sh = sheepCloud({ seed: 140 + i, s: 1.4, expr: 'smile' }); sh.g.rotation.y = 0; S.scene.add(sh.g); sh.a = [(i - 2.5) * 13, 14 + (i % 3) * 5, -30 - (i % 2) * 12]; sh.b = [-14 + i * 5.6, 12, -22]; return sh; });
    return (lt, d) => { ss.forEach((sh, i) => { const k = ease(clamp((lt - i * 0.15) / 1.2)); sh.g.position.set(lerp(sh.a[0], sh.b[0], k), lerp(sh.a[1], sh.b[1], k) + Math.sin(lt * 4 + i) * 0.2, lerp(sh.a[2], sh.b[2], k)); sh.kick(lt * 2 + i); });
      const p = ease(clamp(lt / d)); look(lerp(-1, 1, p), 2.6, lerp(18, 16, p), 0, 10, -20); };
  },
  shearing(S) {
    hill(S); const s = shepherd(); s.g.position.set(-1.2, 2.5, -3.0); s.g.rotation.y = 0.5; S.scene.add(s.g);
    const shp = box(0.4, 0.3, 0.7, lam('#9ca3af'), false, 0.03); shp.position.set(0, -1.3, 0.3); s.armR.add(shp);
    const sh = sheepCloud({ s: 0.9, expr: 'smile' }); sh.g.rotation.y = -0.6; sh.g.position.set(2.2, 4.8, -3.6); S.scene.add(sh.g);
    const bald = sheepCloud({ s: 0.9, expr: 'shock', shaved: true }); bald.g.rotation.y = -0.6; bald.g.position.set(2.2, 4.3, -3.6); bald.g.visible = false; S.scene.add(bald.g);
    const T = 1.4;
    post = (lt) => { if (lt > T - 0.3) woolFall(lt, 26, 0.8); if (lt > T && lt < T + 0.15) impactFlash(lt, T); };
    return (lt, d) => { s.armR.rotation.x = -1.6 + Math.sin(lt * 16) * 0.25; s.setExpr('flat'); sh.g.visible = lt < T; bald.g.visible = lt >= T; sh.kick(lt); bald.kick(lt * 2); sh.g.position.y = 4.8 + Math.sin(lt * 2) * 0.1;
      const p = ease(clamp(lt / d)); look(lerp(0, 1.0, p), 5.4, lerp(7.5, 6.5, p), 0.6, 4.6, -3.4); };
  },
  woolSnow(S) {
    street(S, 7); const cs = [0, 1, 2].map(i => { const c = folk(i + 1, { expr: i === 1 ? 'smile' : 'shock' }); c.g.position.set(-3 + i * 3, 0, 1.6); S.scene.add(c.g); const t = box(1.3, 0.5, 1.3, lam('#ffffff', { emissive: 0x444444 })); t.position.y = 1.4; c.head.add(t); return c; });
    woolPile(S, 30, 0, 2.5, 1.3); const ss = Array.from({ length: 4 }, (_, i) => { const b = sheepCloud({ s: 1.2, shaved: true, expr: 'shock', seed: 150 + i }); b.g.position.set(-12 + i * 8, 13 + (i % 2) * 3, -18); b.g.rotation.y = 0; S.scene.add(b.g); return b; });
    post = (lt) => { woolFall(lt, 60, 1); };
    return (lt, d) => { ss.forEach((b, i) => { b.kick(lt + i); b.g.position.x = -12 + i * 8 + lt * 1.2; }); cs.forEach((c, i) => { c.head.rotation.x = -0.4; c.armL.rotation.z = -1.0 - Math.sin(lt * 4 + i) * 0.3; c.armR.rotation.z = 1.0 + Math.sin(lt * 4 + i) * 0.3; });
      const p = ease(clamp(lt / d)); look(lerp(-2, 1, p), 4.4, lerp(14, 12, p), 0, 4.0, 0); };
  },
  reporterLower(S) {
    street(S, 7); woolPile(S, 30, 0, 2.5, 1.3); const r = reporter(0.2, 2.6, 0.05); S.scene.add(r.g); const t = box(1.3, 0.5, 1.3, lam('#ffffff', { emissive: 0x444444 })); t.position.y = 1.4; r.head.add(t);
    const ss = Array.from({ length: 3 }, (_, i) => { const b = sheepCloud({ s: 1.2, shaved: true, expr: 'smile', seed: 160 + i }); b.g.position.set(-10 + i * 9, 12 + (i % 2) * 3, -18); b.g.rotation.y = 0; S.scene.add(b.g); return b; });
    post = (lt) => { woolFall(lt, 40, 0.6); };
    return (lt, d) => { ss.forEach((b, i) => { b.kick(lt + i); });
      const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, -0.25, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 2.2, lerp(10.5, 9.2, p), 0.2, lerp(4.6, 5.2, p), -2); };
  },
  endCardShot,
};
const PLAN = [
  ['skyWide', 0], ['sheepPush', 2.0, { noGround: true }], ['peopleLook', 4.0], ['witnessShout', 5.8],
  ['farmerField', 8.1], ['farmerCount', 10.2], ['farmerSleep', 12.7], ['reporterFarm', 14.2],
  ['planeSky', 17.3, { noGround: true }], ['cockpitPilot', 19.8, { noGround: true }], ['sheepWink', 22.3, { noGround: true }], ['witnessStare', 23.8],
  ['weatherStudio', 26.9, { noGround: true }], ['weatherCU', 29.6, { noGround: true }], ['woolCovered', 32.4, { noGround: true }], ['reporterFollow', 33.3, { noGround: true }], ['reporterCam', 34.1, { noGround: true }],
  ['hillWide', 38.4], ['fenceCU', 40.6], ['shepherdCU', 42.9], ['holdReact', 45.6],
  ['whistle', 47.0], ['cloudsLine', 49.6], ['shearing', 51.3], ['woolSnow', 53.6], ['reporterLower', 55.4],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['CLOUDS', 'SHEEP', 'WHY', 'BINGUS', 'DELUXE', 'COUNT', 'SKY', 'ZZZ', 'NORMAL', 'PILOTS', 'FLUFFY', 'TRAFFIC', 'WINKED', 'HAND', 'WEATHER', 'WOOL', 'EXPLANATION', 'SHEPHERD', 'FENCE', 'JUMP', 'HIGH', 'WHISTLE', 'HAIRCUT']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], f: ['FARMER', '#fca5a5'], p: ['PILOT', '#93c5fd'], q: ['WEATHER REPORTER', '#67e8f9'], s: ['SHEPHERD', '#bef264'] };
