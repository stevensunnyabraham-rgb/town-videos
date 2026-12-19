
// ================= Episode 48: The town gets a laugh track =================
function hahas(lt, t0, dur = 1.6, n = 7) {
  if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const P = [[170, 330], [900, 300], [140, 900], [940, 820], [260, 560], [830, 560], [540, 220]];
  for (let i = 0; i < n; i++) { const tt = (lt - t0) - i * 0.12; if (tt < 0) continue; const s = back(clamp(tt / 0.2)) * (1 - Math.max(0, k - 0.8) * 5); if (s <= 0) continue; const [x, y] = P[i % P.length];
    ctx.save(); ctx.translate(x + Math.sin(lt * 9 + i) * 8, y - tt * 40); ctx.rotate((i % 2 ? 1 : -1) * 0.15); ctx.scale(s, s); ctx.font = '900 84px Cap'; ctx.lineWidth = 16; ctx.strokeStyle = '#111'; ctx.strokeText('HA HA', 0, 0); ctx.fillStyle = ['#fde047', '#f9a8d4', '#ffffff', '#86efac'][i % 4]; ctx.fillText('HA HA', 0, 0); ctx.restore(); }
  ctx.restore();
}
function signTop(text, lt, on, col = '#dc2626') {
  ctx.save(); ctx.translate(W / 2, 150); const w = 560, h = 120; ctx.fillStyle = '#111'; ctx.beginPath(); ctx.roundRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20, 22); ctx.fill();
  ctx.fillStyle = on ? col : '#3f1d1d'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 16); ctx.fill(); if (on) { ctx.shadowColor = col; ctx.shadowBlur = 40; }
  ctx.font = '900 78px Cap'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = on ? '#ffffff' : '#7f5555'; ctx.fillText(text, 0, 4); ctx.restore();
}
function confettiFall(lt, t0, n = 40) { if (lt < t0) return; const k = lt - t0; ctx.save(); for (let i = 0; i < n; i++) { const x = (i * 197) % W + Math.sin(k * 3 + i) * 30; const y = -40 + ((k * (380 + (i % 5) * 60)) + i * 37) % (H + 80); ctx.fillStyle = ['#f472b6', '#fde047', '#60a5fa', '#4ade80', '#c084fc'][i % 5]; ctx.save(); ctx.translate(x, y); ctx.rotate(k * 5 + i); ctx.fillRect(-12, -6, 24, 12); ctx.restore(); } ctx.restore(); }
// ---------- cast & props ----------
function kevin(o = {}) { return makeChar({ shirt: '#a855f7', pants: '#6b21a8', hair: '#111', skin: '#8d5a3b', expr: 'neutral', spk: 'k', coat: '#a855f7', ...o }); }
function operator(o = {}) { const c = makeChar({ shirt: '#111827', pants: '#1f2937', hair: '#78350f', skin: '#f1c27d', expr: 'flat', spk: 'o', collar: '#111827', ...o }); headphones(c); return c; }
function makeTrash(o = {}) {
  const g = new THREE.Group(); const gm = lam('#64748b'); const fm = new THREE.MeshToonMaterial({ map: faceTex('#94a3b8', o.expr || 'smile'), gradientMap: grad });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.0, 1.5), [gm, gm, gm, gm, fm, gm]); body.position.y = 1.0; body.castShadow = true; addOutline(body, 0.06);
  const pivot = new THREE.Group(); g.add(pivot); pivot.add(body);
  for (let i = 0; i < 3; i++) { const r = box(1.56, 0.08, 1.56, lam('#475569'), false, 0.02); r.position.y = 0.4 + i * 0.6; pivot.add(r); }
  const lidG = new THREE.Group(); lidG.position.set(0, 2.05, -0.75); pivot.add(lidG); const lid = box(1.7, 0.2, 1.7, lam('#475569')); lid.position.set(0, 0.05, 0.75); lidG.add(lid); const kn = box(0.4, 0.2, 0.2, lam('#334155'), false, 0.02); kn.position.set(0, 0.25, 0.75); lidG.add(kn);
  const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * 0.8, 1.3, 0); const ab = box(0.18, 0.8, 0.18, lam('#475569'), false, 0.03); ab.position.y = -0.4; a.add(ab); pivot.add(a); return a; });
  g.scale.setScalar(o.s || 1);
  const api = { g, pivot, lidG, arms, spk: o.spk || null, cur: o.expr || 'smile', open: false,
    setExpr(e) { api.cur = e; fm.map = faceTex('#94a3b8', e, '', false, api.open); fm.needsUpdate = true; },
    setMouth(op) { if (op === api.open) return; api.open = op; fm.map = faceTex('#94a3b8', api.cur, '', false, op); fm.needsUpdate = true; }, head: { rotation: {} } };
  CHARS.push(api); return api;
}
function toast(s = 1) { const g = new THREE.Group(); const b = box(0.8, 0.12, 0.8, lam('#d97706'), true, 0.03); g.add(b); const c = box(0.66, 0.02, 0.66, lam('#fbbf24'), false, 0); c.position.y = -0.07; g.add(c); const bt = box(0.3, 0.06, 0.25, lam('#fef08a'), false, 0.02); bt.position.set(0.05, -0.1, 0); g.add(bt); g.scale.setScalar(s); return g; }
// ---------- sets ----------
function kitchen(S) {
  room(S, 12, 11, 6.5, '#fef3c7', '#d6d3d1', { light: 22 });
  const ct = box(6, 1.6, 1.4, lam('#78350f')); ct.position.set(-1.5, 0.8, -4.6); S.scene.add(ct); const top = box(6.1, 0.12, 1.5, lam('#e7e5e4'), false, 0.03); top.position.set(-1.5, 1.66, -4.6); S.scene.add(top);
  const ts = box(1.0, 0.7, 0.6, lam('#ef4444')); ts.position.set(-2.8, 2.05, -4.6); S.scene.add(ts);
  const fr = box(1.8, 4.4, 1.4, lam('#e5e7eb')); fr.position.set(3.6, 2.2, -4.6); S.scene.add(fr); const hd = box(0.12, 1.2, 0.12, lam('#9ca3af'), false, 0.02); hd.position.set(2.9, 2.8, -3.85); S.scene.add(hd);
  const tb = box(2.4, 0.15, 1.6, lam('#a16207')); tb.position.set(0.5, 1.55, -1.4); S.scene.add(tb); [[-0.6, -0.8], [1.6, -0.8], [-0.6, -2.0], [1.6, -2.0]].forEach(([x, z]) => { const l = box(0.14, 1.5, 0.14, lam('#78350f'), false, 0.02); l.position.set(x, 0.75, z); S.scene.add(l); });
  const pl = box(0.9, 0.06, 0.9, lam('#f8fafc'), false, 0.02); pl.position.set(0.3, 1.66, -1.4); S.scene.add(pl);
  const pic = labelBox(1.4, 1.0, 0.08, ['HOME'], '#fde68a', '#b45309', 90); pic.position.set(-4.2, 3.8, -5.35); S.scene.add(pic);
}
function classroom(S) {
  room(S, 14, 12, 6.5, '#dcfce7', '#a16207', { light: 22 });
  const cb = labelBox(6, 2.6, 0.12, ['2 + 2 = 4'], '#14532d', '#ffffff', 120); cb.position.set(0, 3.4, -5.8); S.scene.add(cb);
  const kids = [[-3.5, 0.2], [0, 0.2], [3.5, 0.2], [-1.8, 2.6], [1.8, 2.6]].map(([x, z], i) => { const d = box(2.0, 0.12, 1.1, lam('#fbbf24')); d.position.set(x, 1.3, z); S.scene.add(d); [-0.8, 0.8].forEach(dx => { const l = box(0.12, 1.2, 0.12, lam('#475569'), false, 0.02); l.position.set(x + dx, 0.65, z); S.scene.add(l); }); const k = kid(i, { expr: 'confused', spk: null }); k.g.position.set(x, 0.05, z + 0.9); k.g.rotation.y = Math.PI; seat(k, 0.05); S.scene.add(k.g); return k; });
  const clk = labelBox(1.0, 1.0, 0.1, ['12'], '#ffffff', '#111', 120); clk.position.set(4.6, 5.2, -5.8); S.scene.add(clk);
  return { kids };
}
function podiumSet(S) { const T = townHall(S); const pod = box(1.6, 1.8, 1.0, lam('#1e3a8a')); pod.position.set(0, 1.4, 0.2); S.scene.add(pod); const sl = labelBox(1.3, 0.6, 0.05, ['MAYOR'], '#fde047', '#1e3a8a', 100); sl.position.set(0, 1.5, 0.72); S.scene.add(sl); [-0.3, 0.3].forEach(x => { const m = box(0.06, 0.6, 0.06, lam('#111'), false, 0.02); m.position.set(x, 2.55, 0.4); m.rotation.x = 0.4; S.scene.add(m); }); return T; }
function bridgeSet(S) {
  S.scene.background.set('#7cc6ff'); const water = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), lam('#0ea5e9')); water.rotation.x = -Math.PI / 2; water.position.y = -3; S.scene.add(water);
  const deck = box(40, 0.8, 6, lam('#9ca3af')); deck.position.set(0, 0, -6); S.scene.add(deck); [-12, 0, 12].forEach(x => { const p = box(1.6, 6, 1.6, lam('#6b7280')); p.position.set(x, -3, -6); S.scene.add(p); });
  for (let i = -19; i <= 19; i += 2) { const r = box(0.2, 1.0, 0.2, lam('#e5e7eb'), false, 0.02); r.position.set(i, 0.9, -3.2); S.scene.add(r); } const rl = box(40, 0.16, 0.2, lam('#e5e7eb'), false, 0.02); rl.position.set(0, 1.4, -3.2); S.scene.add(rl);
  const land = box(30, 1, 20, lam('#6cc26a')); land.position.set(0, -0.1, 8); S.scene.add(land);
  const bar = new THREE.Group(); bar.position.set(0, 0.4, 0.5); S.scene.add(bar); const sg = labelBox(4, 1.4, 0.15, ['BRIDGE', 'CLOSED'], '#f97316', '#111', 90); sg.position.y = 1.9; bar.add(sg); [-1.6, 1.6].forEach(x => { const l = box(0.2, 1.6, 0.2, lam('#f8fafc'), false, 0.03); l.position.set(x, 0.8, 0); bar.add(l); });
  return { bar };
}
function alley(S) {
  const wall = box(26, 9, 1, lam('#b45309')); wall.position.set(0, 4.5, -7); S.scene.add(wall);
  const bt = canvasTex(256, 256, (g) => { g.fillStyle = '#b45309'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#7c2d12'; g.lineWidth = 6; for (let y = 0; y < 256; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); for (let x = (y / 32) % 2 ? 0 : 32; x < 256; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } } });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(26, 9), new THREE.MeshToonMaterial({ map: bt, gradientMap: grad })); bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.repeat.set(6, 2); face.position.set(0, 4.5, -6.49); S.scene.add(face);
  const sg = labelBox(4, 0.9, 0.1, ['BAKERY - BACK'], '#7c2d12', '#fde68a', 80); sg.position.set(-6, 6.5, -6.4); S.scene.add(sg);
  const dump = box(4, 2.2, 2, lam('#15803d')); dump.position.set(-7, 1.1, -5); S.scene.add(dump);
  const bm = lam('#6d28d9'); [[4, 2.1, -6.0, 3.4, 4.2, 0.2], [2.4, 2.1, -4.6, 0.2, 4.2, 3.0], [5.6, 2.1, -4.6, 0.2, 4.2, 3.0], [4, 4.3, -4.6, 3.6, 0.2, 3.2], [4, 3.85, -3.1, 3.4, 0.7, 0.2]].forEach(([x, y, z, w, h, dd]) => { const b = box(w, h, dd, bm); b.position.set(x, y, z); S.scene.add(b); });
  const bl = new THREE.PointLight(0xffe0a0, 6, 8, 1.5); bl.position.set(4, 3.4, -3.8); S.scene.add(bl);
  const oa = labelBox(1.8, 0.6, 0.1, ['ON AIR'], '#dc2626', '#fff', 110); oa.position.set(4, 3.85, -2.95); S.scene.add(oa);
  const ant = box(0.1, 1.6, 0.1, lam('#9ca3af'), false, 0.02); ant.position.set(5, 5.0, -4.6); S.scene.add(ant);
  for (let i = 0; i < 5; i++) { const c = box(0.12, 0.08, 3 + i, lam('#111'), false, 0); c.position.set(2.5 - i * 0.3, 0.05, -2 + i * 0.2); c.rotation.y = 0.3 + i * 0.1; S.scene.add(c); }
  const g = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), lam('#6b7280')); g.rotation.x = -Math.PI / 2; g.position.z = 4; g.receiveShadow = true; S.scene.add(g);
  return { oa };
}
function soundboard(S, x, y, z) { const b = box(2.6, 0.3, 1.2, lam('#1f2937')); b.position.set(x, y, z); S.scene.add(b); const L = labelBox(0.9, 0.5, 0.25, ['LAUGH'], '#facc15', '#111', 100); L.position.set(x - 0.6, y + 0.25, z); L.rotation.x = -1.2; S.scene.add(L); const A = labelBox(0.9, 0.5, 0.25, ['CLAP'], '#dc2626', '#fff', 110); A.position.set(x + 0.6, y + 0.25, z); A.rotation.x = -1.2; S.scene.add(A); for (let i = 0; i < 6; i++) { const k = box(0.12, 0.2, 0.12, lam(['#22c55e', '#38bdf8', '#f472b6'][i % 3]), false, 0.02); k.position.set(x - 1.1 + i * 0.44, y + 0.25, z - 0.45); S.scene.add(k); } return { L, A }; }
// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    street(S, 3); const a = folk(1, { expr: 'smile' }); a.g.position.set(-1.6, 0, 1.4); a.g.rotation.y = 0.6; S.scene.add(a.g); const b = folk(4); b.g.rotation.y = -Math.PI / 2; S.scene.add(b.g); const ps = peds(S, 3, 2, -12);
    post = (lt) => { hahas(lt, 1.3, 0.8, 3); };
    return (lt, d) => { walkPeds(ps, lt, 1.2); b.g.position.set(3 - lt * 1.8, 0, 1.8); b.walk(lt, 0.45); a.armR.rotation.z = lt > 0.6 ? 2.6 + Math.sin(lt * 14) * 0.25 : 0; a.setExpr(lt > 1.3 ? 'nervous' : 'smile');
      const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6, 4.2, p), lerp(28, 15, p), 0, 2.8, 0); };
  },
  awkwardWave(S) {
    street(S, 3); const a = folk(1, { expr: 'nervous' }); a.g.position.set(-0.6, 0, 1.6); a.g.rotation.y = 0.4; S.scene.add(a.g);
    post = (lt) => { hahas(lt, 0.0, 1.9, 5); sweat(lt, -0.2, 3.7, 1.9, 0.2); };
    return (lt, d) => { a.armR.rotation.z = lerp(2.6, 0.2, ease(clamp(lt / 0.8))); a.armR.rotation.x = lt > 0.8 ? -0.6 : 0; a.head.rotation.y = Math.sin(lt * 4) * 0.4; a.setExpr('nervous');
      const p = ease(clamp(lt / d)); look(lerp(1.2, 0.6, p), 3.5, lerp(7.6, 6.8, p), -0.5, 3.0, 1.6); };
  },
  peopleLook(S) {
    street(S, 3); const cs = [[-2.6, 'confused', 0], [0, 'shock', 2], [2.6, 'confused', 5]].map(([x, e, i]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 1.4); S.scene.add(c.g); return c; });
    return (lt, d) => { cs.forEach((c, i) => { c.head.rotation.y = Math.sin(lt * 2.5 + i * 2) * 0.7; c.head.rotation.x = -0.2; c.armL.rotation.z = -0.5; c.armR.rotation.z = 0.5; });
      const p = ease(clamp(lt / d)); look(lerp(0.6, -0.4, p), 3.4, lerp(10.5, 9.2, p), 0, 2.9, 1.4); };
  },
  witnessShout(S) {
    street(S, 3); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const T = 0.2;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); hahas(lt, 1.3, 0.8, 3); };
    return (lt, d) => { if (lt < T) { w.setExpr('flat'); w.head.rotation.y = -0.5; } else { w.setExpr('shock'); w.head.rotation.y = 0; w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.4, 3.1, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  kitchenToast(S) {
    kitchen(S); const k = kevin({ spk: null }); k.g.position.set(0.2, 0.1, -0.2); k.g.rotation.y = 0.3; S.scene.add(k.g); const t = toast(); S.scene.add(t); const T = 1.0;
    post = (lt) => { signTop('APPLAUSE', lt, lt > T + 0.35 && Math.sin(lt * 10) > -0.5); if (lt > T + 0.35) confettiFall(lt, T + 0.35, 24); };
    return (lt, d) => { const f = clamp((lt - T) / 0.35); if (lt < T) { t.position.set(0.6, 2.4 + Math.sin(lt * 3) * 0.05, 0.6); t.rotation.set(0, 0, 0); } else { t.position.set(0.6 + f * 0.4, lerp(2.4, 0.15, f * f), 0.6 + f * 0.5); t.rotation.set(f * Math.PI, 0, f * 0.5); }
      k.armR.rotation.x = lt < T ? -1.3 : -0.6; k.setExpr(lt > T ? 'shock' : 'smile'); k.armL.rotation.z = lt > T ? -1.8 : 0;
      const p = ease(clamp(lt / d)); look(lerp(2.5, 1.5, p), 3.6, lerp(7.5, 6.2, p), 0.3, 2.3, -0.2); };
  },
  toastCU(S) {
    kitchen(S); const t = toast(1.6); t.position.set(0, 0.25, 0.6); t.rotation.x = Math.PI; S.scene.add(t);
    const k = kevin({ spk: null, expr: 'shock' }); k.g.position.set(-0.4, 0.1, -3.0); S.scene.add(k.g);
    post = (lt) => { signTop('APPLAUSE', lt, Math.sin(lt * 10) > -0.5); confettiFall(lt, 0, 30); };
    return (lt, d) => { k.head.rotation.x = 0.35; k.armL.rotation.z = -2.4; k.armR.rotation.z = 2.4; const p = ease(clamp(lt / d)); look(lerp(1.2, 0.6, p), lerp(2.4, 2.2, p), lerp(5.0, 4.4, p), 0, 1.3, -0.8); };
  },
  kevinCU(S) {
    kitchen(S); const k = kevin(); k.g.position.set(0, 0.1, -0.6); S.scene.add(k.g); const T = 2.6;
    post = (lt) => { hahas(lt, T, 0.9, 5); };
    return (lt, d) => { k.setExpr(lt < T ? 'angry' : 'shock'); k.armR.rotation.x = -2.7 + Math.sin(lt * 9) * 0.2; k.armL.rotation.x = -1.4 + Math.sin(lt * 7) * 0.4; k.head.rotation.x = -0.25; k.g.position.y = 0.1 + Math.abs(Math.sin(lt * 7)) * 0.08;
      const p = ease(clamp(lt / d)); look(lerp(0.7, 0.3, p), 3.0, lerp(3.4, 2.9, p), 0, 3.2, -0.6); };
  },
  reporterStreet(S) {
    street(S, 3); const r = reporter(0.4, 1.8, -0.05); S.scene.add(r.g); const ps = peds(S, 3, 2, -10); const T = 0.0;
    post = (lt) => { if (lt > T && lt < T + 0.3) star(...proj(1.3, 3.1, 2.6).slice(0, 2), 70, 1); };
    return (lt, d) => { walkPeds(ps, lt, 1.2); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.armL.rotation.x = Math.sin(lt * 2) * 0.1; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 3.6, lerp(10.0, 8.4, p), 0.3, 2.9, 1.8); };
  },
  classroomWide(S) {
    const C = classroom(S); const t = teacher({ spk: null }); t.g.position.set(-2.2, 0.1, -4.4); t.g.rotation.y = 0.3; S.scene.add(t.g);
    return (lt, d) => { t.armR.rotation.x = -2.4; t.armR.rotation.z = -0.6 + Math.sin(lt * 2) * 0.1; t.setExpr('smile'); C.kids.forEach((k, i) => { k.head.rotation.y = Math.sin(lt + i) * 0.2; });
      const p = ease(clamp(lt / d)); look(lerp(-3, 2, p), 5.2, lerp(9, 8, p), 0, 2.8, -3); };
  },
  teacherCU(S) {
    classroom(S); const t = teacher({ spk: 't' }); t.g.position.set(-0.8, 0.1, -3.8); t.g.rotation.y = 0.15; S.scene.add(t.g); const T = 1.95;
    post = (lt) => { hahas(lt, T, 0.8, 4); };
    return (lt, d) => { t.setExpr(lt < T ? 'smile' : 'shock'); t.armR.rotation.x = lt < T ? -1.6 + Math.sin(lt * 3) * 0.1 : -0.3; t.armL.rotation.z = lt > T ? -0.8 : 0; t.head.rotation.y = lt > T ? Math.sin(lt * 8) * 0.3 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.0, -0.4, p), 3.3, lerp(0.6, 0.1, p), -0.8, 3.0, -3.8); };
  },
  kidsLook(S) {
    const C = classroom(S); const t = teacher({ spk: 't', expr: 'angry' }); t.g.position.set(0, 0.1, -4.4); S.scene.add(t.g); const T = 1.95;
    post = (lt) => { hahas(lt, T, 0.6, 3); };
    return (lt, d) => { t.setExpr('angry'); t.armR.rotation.x = -2.9 + Math.sin(lt * 8) * 0.15; t.head.rotation.x = -0.3; t.armL.rotation.z = -0.6; C.kids.forEach((k, i) => { k.head.rotation.y = Math.sin(lt * 2.5 + i * 2) * 0.6; k.head.rotation.x = -0.3; });
      const p = ease(clamp(lt / d)); look(lerp(2, 0.5, p), 5.4, lerp(7.6, 6.6, p), 0, 2.9, -3.5); };
  },
  witnessStare(S) {
    street(S, 3); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g);
    post = (lt) => { hahas(lt, 1.6, 0.8, 3); };
    return (lt, d) => { w.setExpr(lt < 0.5 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.6 ? Math.sin(lt * 5) * 0.3 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(7.6, 6.4, p), -0.6, 3.1, 2.0); };
  },
  mayorPodium(S) {
    podiumSet(S); const m = mayor({ spk: null }); m.g.position.set(0, 0.5, -0.6); S.scene.add(m.g);
    const cr = [0, 1, 2, 3].map(i => { const c = folk(i + 1); c.g.position.set(-4.5 + i * 3, 0, 4.0 + (i % 2)); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; });
    return (lt, d) => { m.setExpr('flat'); m.armL.rotation.x = -0.8; m.armR.rotation.x = -0.8; m.head.rotation.y = Math.sin(lt) * 0.2; cr.forEach((c, i) => c.head.rotation.y = Math.sin(lt + i) * 0.15);
      const p = ease(clamp(lt / d)); look(lerp(-2.5, 1, p), 4.5, lerp(13, 11, p), 0, 3.0, -1); };
  },
  mayorCU(S) {
    podiumSet(S); const m = mayor(); m.g.position.set(0, 0.5, -0.6); S.scene.add(m.g); const T = 1.95;
    post = (lt) => { hahas(lt, T, 0.5, 6); sweat(lt, 0.5, 4.2, -0.2, T); };
    return (lt, d) => { m.setExpr(lt < T ? 'flat' : 'nervous'); m.armL.rotation.x = -0.8; m.armR.rotation.x = -0.8; m.head.rotation.y = lt > T ? Math.sin(lt * 9) * 0.3 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.6, lerp(2.8, 2.2, p), 0, 3.5, -0.6); };
  },
  bridgeSign(S) {
    const B = bridgeSet(S); const T = 0.25;
    post = (lt) => { hahas(lt, 0.3, 1.0, 7); dust([[0, 0.6, 0.8]], lt, 0.55, 0.8); };
    return (lt, d) => { const k = clamp((lt - T) / 0.35); B.bar.rotation.x = -easeIn(k) * Math.PI / 2;
      const p = ease(clamp(lt / d)); look(lerp(2, 1, p), 3.2, lerp(9, 8, p), 0, 1.6, -1, lt > 0.55 && lt < 0.8 ? 0.06 : 0, lt); };
  },
  reporterFollow(S) {
    podiumSet(S); const r = reporter(3, 3.0, -0.5); S.scene.add(r.g);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(4.0, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.armR.rotation.z = -0.3; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat');
      const p = ease(k); look(lerp(6.0, 3.2, p), 3.8, lerp(11.5, 10.5, p), lerp(3.0, 1.0, p), 3.4, 1); };
  },
  reporterCam(S) {
    podiumSet(S); const r = reporter(0.4, 3.0, 0.0); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat');
      const z = lerp(11.0, 7.8, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 3.0); };
  },
  alleyWide(S) {
    const A = alley(S); const t = makeTrash({ expr: 'neutral' }); t.g.position.set(-3.5, 0, -4.4); S.scene.add(t.g); const cs = [0, 1].map(i => { const c = folk(i + 2, { expr: 'confused' }); c.g.position.set(-1 + i * 2, 0, 1.5); c.g.rotation.y = Math.PI - 0.3; S.scene.add(c.g); return c; });
    return (lt, d) => { A.oa.visible = Math.sin(lt * 7) > -0.4; cs.forEach((c, i) => { c.walk(lt + i, 0.35); c.g.position.z = 1.5 - lt * 0.6; });
      const p = ease(clamp(lt / d)); look(lerp(-4, -1, p), 4.6, lerp(13, 11, p), 1, 2.6, -4); };
  },
  boothDoor(S) {
    const A = alley(S); const o = operator({ spk: null }); o.g.position.set(4.0, 0, -4.6); o.g.rotation.y = 0; S.scene.add(o.g); const sb = soundboard(S, 4.0, 1.6, -3.7);
    const w = WIT({ expr: 'shock', spk: null }); w.g.position.set(1.0, 0, -1.2); w.g.rotation.y = 2.4; S.scene.add(w.g);
    return (lt, d) => { o.setExpr(lt > 0.6 ? 'shock' : 'flat'); o.head.rotation.y = lt > 0.6 ? -0.6 : 0; o.armR.rotation.x = -1.2; o.armL.rotation.x = -1.2; w.armL.rotation.z = -2.2 * clamp((lt - 0.4) * 3);
      const p = ease(clamp(lt / d)); look(lerp(0.5, 1.2, p), 3.6, lerp(4.0, 3.2, p), 3.6, 2.6, -4.0); };
  },
  operatorCU(S) {
    alley(S); const o = operator(); o.g.position.set(4.0, 0, -4.4); o.g.rotation.y = 0; S.scene.add(o.g);
    return (lt, d) => { o.setExpr('flat'); o.head.rotation.y = Math.sin(lt * 0.6) * 0.04; o.armR.rotation.x = lt > 1.0 ? -0.6 + Math.sin(lt * 3) * 0.15 : 0;
      const p = ease(clamp(lt / d)); look(lerp(4.4, 4.1, p), 3.2, lerp(0.2, -0.4, p), 4.0, 3.0, -4.4); };
  },
  holdReact(S) {
    alley(S); const r = reporter(-0.9, 1.0, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0, 1.0); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(7.2, 6.9, lt / d), 0.05, 2.9, 1.0); };
  },
  buttonPress(S) {
    alley(S); const o = operator({ spk: null }); o.g.position.set(4.0, 0, -4.6); S.scene.add(o.g); const sb = soundboard(S, 4.0, 1.6, -3.7); const T = 1.6;
    post = (lt) => { if (lt > T) { star(...proj(4.6, 2.0, -3.6).slice(0, 2), 90 * (1 - clamp((lt - T) / 0.3)) + 10, 1); } };
    return (lt, d) => { const k = ease(clamp((lt - 0.6) / 1.0)); o.armR.rotation.x = lerp(-0.4, -1.3, k); o.armR.rotation.z = lerp(0, 0.3, k); sb.A.position.y = lt > T ? 1.78 : 1.85; o.setExpr(lt > T ? 'smug' : 'flat');
      const p = ease(clamp(lt / d)); look(lerp(4.9, 4.6, p), 3.5, lerp(-0.6, -1.2, p), 4.1, 2.1, -3.9); };
  },
  trashBow(S) {
    alley(S); const t = makeTrash({ expr: 'smile' }); t.g.position.set(-3.5, 0, -2.8); t.g.rotation.y = 0.3; S.scene.add(t.g);
    post = (lt) => { glowRays(...proj(-3.5, 1.5, -2.8).slice(0, 2), 0.6); signTop('APPLAUSE', lt, Math.sin(lt * 10) > -0.5); confettiFall(lt, 0.2, 40); };
    return (lt, d) => { const b = Math.max(0, Math.sin(clamp((lt - 0.3) / 1.0) * Math.PI)); t.pivot.rotation.x = b * 0.6; t.lidG.rotation.x = -b * 0.9; t.arms.forEach((a, i) => a.rotation.z = (i ? 1 : -1) * (0.4 + b * 0.8)); t.setExpr('smile');
      const p = ease(clamp(lt / d)); look(lerp(-1.5, -2.2, p), 2.6, lerp(5.2, 4.4, p), -3.5, 1.5, -2.8); };
  },
  trashCU(S) {
    alley(S); const t = makeTrash({ expr: 'smile', spk: 'x' }); t.g.position.set(-3.5, 0, -2.8); t.g.rotation.y = 0.2; S.scene.add(t.g);
    post = (lt) => { glowRays(...proj(-3.5, 1.5, -2.8).slice(0, 2), 0.5); sparkleAt([[-4.4, 2.6, -2.4], [-2.6, 2.2, -2.4]], lt, 0.7); };
    return (lt, d) => { t.lidG.rotation.x = -0.3 - Math.sin(lt * 4) * 0.15; t.arms.forEach((a, i) => a.rotation.z = (i ? 1 : -1) * (1.0 + Math.sin(lt * 5 + i) * 0.4)); t.setExpr(lt > 1.8 ? 'smug' : 'smile');
      const p = ease(clamp(lt / d)); look(lerp(-2.7, -3.1, p), 2.0, lerp(2.4, 1.6, p), -3.5, 1.5, -2.8); };
  },
  crowdClap(S) {
    alley(S); const cs = [0, 1, 2, 3].map(i => { const c = folk(i, { expr: i % 2 ? 'confused' : 'smile' }); c.g.position.set(-3.2 + i * 2.2, 0, 1.0 + (i % 2) * 0.8); S.scene.add(c.g); return c; });
    post = (lt) => { signTop('APPLAUSE', lt, Math.sin(lt * 10) > -0.5); confettiFall(lt, 0, 30); };
    return (lt, d) => { cs.forEach((c, i) => { const s = Math.sin(lt * 18 + i); c.armL.rotation.x = c.armR.rotation.x = -1.3; c.armL.rotation.z = -0.5 + s * 0.4; c.armR.rotation.z = 0.5 - s * 0.4; c.head.rotation.y = Math.sin(lt * 2 + i) * 0.3; });
      const p = ease(clamp(lt / d)); look(lerp(-1, 1, p), 3.6, lerp(10, 9, p), 0, 2.9, 1.2); };
  },
  reporterLower(S) {
    alley(S); const r = reporter(0.2, 1.6, 0.05); S.scene.add(r.g); const t = makeTrash({ expr: 'smug' }); t.g.position.set(-3.0, 0, -2.6); S.scene.add(t.g);
    post = (lt) => { hahas(lt, 1.15, 1.5, 7); };
    return (lt, d) => { const k = easeOut(clamp((lt - 0.4) / 1.0)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.4 ? lerp(0, 0.2, ease(clamp((lt - 0.4) / 0.6))) : 0; r.setExpr('flat'); t.lidG.rotation.x = -0.2 - Math.abs(Math.sin(lt * 5)) * 0.2;
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.4, lerp(9.0, 8.2, p), -0.6, 2.7, -0.5); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['awkwardWave', 2.0], ['peopleLook', 4.0], ['witnessShout', 6.0],
  ['kitchenToast', 8.2, { noGround: true }], ['toastCU', 10.0, { noGround: true }], ['kevinCU', 11.4, { noGround: true }], ['reporterStreet', 14.6],
  ['classroomWide', 17.6, { noGround: true }], ['teacherCU', 20.3, { noGround: true }], ['kidsLook', 23.0, { noGround: true }], ['witnessStare', 25.3],
  ['mayorPodium', 27.8], ['mayorCU', 30.0], ['bridgeSign', 32.3, { noGround: true }], ['reporterFollow', 33.6], ['reporterCam', 34.3],
  ['alleyWide', 38.5, { noGround: true }], ['boothDoor', 40.9, { noGround: true }], ['operatorCU', 43.1, { noGround: true }], ['holdReact', 45.6, { noGround: true }],
  ['buttonPress', 47.2, { noGround: true }], ['trashBow', 49.8, { noGround: true }], ['trashCU', 51.4, { noGround: true }], ['crowdClap', 53.8, { noGround: true }], ['reporterLower', 55.5, { noGround: true }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['AUDIENCE', 'LAUGHS', 'AWKWARD', 'WHY', 'LORE', 'BROKEN', 'TOAST', 'WILD', 'BUTTER', 'CLAPPING', 'NORMAL', 'HECKLED', 'NOBODY', 'FOUR', 'JOKE', 'HAND', 'MAYOR', 'SERIOUS', 'BRIDGE', 'CLOSED', 'EXPLANATION', 'BOOTH', 'BAKERY', 'SITCOM', 'BUTTON', 'KIND']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], k: ['KEVIN', '#d8b4fe'], t: ['TEACHER', '#f9a8d4'], m: ['MAYOR', '#fca5a5'], o: ['SOUND OPERATOR', '#fde047'], x: ['TRASH CAN', '#cbd5e1'] };
