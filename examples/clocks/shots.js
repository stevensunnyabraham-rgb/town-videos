// ================= Episode 21: Alarm clocks become police =================
// ---------- the living alarm clock ----------
const clockFaceCache = {};
function clockTex(expr, open, bg = '#fffbeb') {
  const k = [expr, open, bg].join('|'); if (clockFaceCache[k]) return clockFaceCache[k];
  const special = expr === 'yawn' || expr === 'sleep';
  const base = faceTex(bg, special ? 'neutral' : expr, '', false, special ? false : open);
  const t = canvasTex(256, 256, (g) => {
    g.drawImage(base.image, 0, 0);
    if (special) { g.fillStyle = bg; g.fillRect(40, 40, 176, 200); g.strokeStyle = '#15151c'; g.lineCap = 'round'; g.lineWidth = 9; [84, 172].forEach(x => { g.beginPath(); g.arc(x, 112, 24, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); }); g.lineWidth = 12; g.strokeStyle = '#2a1b12'; g.beginPath(); g.moveTo(58, 74); g.lineTo(104, 82); g.moveTo(198, 74); g.lineTo(152, 82); g.stroke();
      g.strokeStyle = '#15151c'; g.lineWidth = 9; g.fillStyle = '#4a0f18';
      if (expr === 'yawn') { g.beginPath(); g.ellipse(128, 186, 44, 46, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e25563'; g.beginPath(); g.ellipse(128, 212, 26, 12, 0, 0, 7); g.fill(); }
      else { g.beginPath(); g.ellipse(128, 196, open ? 18 : 12, open ? 16 : 8, 0, 0, 7); g.fill(); g.stroke(); } }
    g.strokeStyle = '#15151c'; g.lineWidth = 6; g.beginPath(); g.arc(128, 128, 121, 0, 7); g.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const r0 = i % 3 ? 108 : 100; g.lineWidth = i % 3 ? 5 : 9; g.beginPath(); g.moveTo(128 + Math.sin(a) * r0, 128 - Math.cos(a) * r0); g.lineTo(128 + Math.sin(a) * 117, 128 - Math.cos(a) * 117); g.stroke(); }
  });
  clockFaceCache[k] = t; return t;
}
function alarmClock(o = {}) {
  const col = o.col || '#dc2626'; let expr = o.expr || 'flat', open = false;
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const cm = lam(col), dk = lam('#1f2937'), sil = lam('#e5e7eb');
  const legL = new THREE.Group(), legR = new THREE.Group();
  [legL, legR].forEach((L, i) => { L.position.set(i ? 0.42 : -0.42, 0.75, 0); const l = box(0.3, 0.72, 0.34, dk, true, 0.035); l.position.y = -0.36; L.add(l); const f = box(0.42, 0.18, 0.58, lam('#111'), true, 0.03); f.position.set(0, -0.68, 0.1); L.add(f); body.add(L); });
  const head = new THREE.Group(); head.position.y = 0.75; body.add(head);
  const cs = box(1.9, 1.9, 1.0, cm); cs.position.y = 0.95; head.add(cs);
  const fm = new THREE.MeshToonMaterial({ map: clockTex(expr, false), gradientMap: grad });
  const rim = lam('#facc15');
  const fp = new THREE.Mesh(new THREE.BoxGeometry(1.58, 1.58, 0.08), [rim, rim, rim, rim, fm, rim]); fp.position.set(0, 0.95, 0.52); addOutline(fp, 0.03); head.add(fp);
  const hub = box(0.12, 0.12, 0.06, lam('#111'), false, 0.01); hub.position.set(0, 0.95, 0.6); head.add(hub);
  const hr = new THREE.Group(), mn = new THREE.Group(); [hr, mn].forEach(p => { p.position.set(0, 0.95, 0.6); head.add(p); });
  const h1 = box(0.07, 0.24, 0.03, lam('#111'), false, 0); h1.position.y = 0.12; hr.add(h1);
  const m1 = box(0.05, 0.36, 0.03, lam('#111'), false, 0); m1.position.y = 0.18; mn.add(m1);
  hr.rotation.z = -0.9; mn.rotation.z = 0.2;
  const bells = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s * 0.78, 1.88, 0); p.baseZ = -s * 0.55; p.rotation.z = p.baseZ; const b = mesh(new THREE.SphereGeometry(0.4, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), lam('#cbd5e1'), 0.04); b.position.y = 0.05; p.add(b); const k = box(0.12, 0.14, 0.12, lam('#94a3b8'), false, 0.02); k.position.y = 0.48; p.add(k); head.add(p); return p; });
  let cap = null;
  if (o.cap !== false) {
    cap = new THREE.Group(); cap.position.set(0, 1.9, 0); head.add(cap);
    const cb = box(0.95, 0.34, 0.95, lam('#1e3a8a')); cb.position.y = 0.17; cap.add(cb);
    const ct = box(1.05, 0.1, 1.05, lam('#172554'), false, 0.03); ct.position.y = 0.36; cap.add(ct);
    const br = box(0.95, 0.08, 0.42, lam('#0f172a'), false, 0.03); br.position.set(0, 0.03, 0.62); cap.add(br);
    const bd = box(0.26, 0.26, 0.05, o.chief ? lam('#facc15') : sil, false, 0.02); bd.position.set(0, 0.19, 0.5); cap.add(bd);
  }
  if (o.chief) { // silver star badge on the case and a grey moustache
    const bd = box(0.34, 0.34, 0.05, sil, false, 0.025); bd.position.set(0.72, 0.28, 0.53); bd.rotation.z = 0.785; head.add(bd);
    [-1, 1].forEach(s => { const mu = box(0.36, 0.13, 0.05, lam('#9ca3af'), false, 0.02); mu.position.set(s * 0.17, 0.62, 0.6); mu.rotation.z = s * 0.25; head.add(mu); });
  }
  const armL = new THREE.Group(), armR = new THREE.Group();
  [armL, armR].forEach((A, i) => { A.position.set(i ? 1.05 : -1.05, 1.25, 0); const a = box(0.24, 0.72, 0.28, dk, true, 0.03); a.position.y = -0.34; A.add(a); const h = box(0.36, 0.32, 0.38, lam('#f8fafc'), true, 0.03); h.position.y = -0.78; A.add(h); head.add(A); });
  if (o.s) g.scale.setScalar(o.s);
  const api = { g, body, head, legL, legR, armL, armR, bells, cap, hr, mn, spk: o.spk === undefined ? null : o.spk,
    setExpr(e) { if (e === expr) return; expr = e; fm.map = clockTex(e, open); fm.needsUpdate = true; },
    setMouth(op) { if (op === open) return; open = op; fm.map = clockTex(expr, op); fm.needsUpdate = true; },
    ring(lt, on = true) { bells.forEach((b, i) => { b.rotation.z = b.baseZ + (on ? Math.sin(lt * 70 + i * 2) * 0.22 : 0); }); if (on) { body.rotation.z = Math.sin(lt * 55) * 0.05; body.position.x = Math.sin(lt * 80) * 0.03; } },
    spin(lt, sp = 1) { mn.rotation.z = -lt * 6 * sp; hr.rotation.z = -0.9 - lt * 0.5 * sp; },
    walk(t, amp = 0.6, sp = 11) { const s = Math.sin(t * sp); legL.rotation.x = s * amp; legR.rotation.x = -s * amp; armL.rotation.x = -s * amp * 0.8; armR.rotation.x = s * amp * 0.8; body.position.y = Math.abs(Math.cos(t * sp)) * 0.12; },
    still() { legL.rotation.x = legR.rotation.x = 0; body.position.y = 0; },
  };
  if (api.spk || o.track) CHARS.push(api);
  return api;
}
const CLOCKC = ['#2563eb', '#0d9488', '#ea580c', '#7c3aed', '#ca8a04'];
const clockAt = (S, x, z, ry = 0, o = {}) => { const c = alarmClock(o); c.g.position.set(x, 0, z); c.g.rotation.y = ry; S.scene.add(c.g); return c; };
// ringing rings drawn at a clock's bells
function ringFx(c, lt, k = 1, col = 'rgba(253,224,71,') { const v = new THREE.Vector3(0, 2.3, 0); c.head.localToWorld(v); const [x, y, z] = proj(v.x, v.y, v.z); if (z > 1) return; ctx.save(); ctx.globalAlpha = k; rings(x, y, lt * 2.2, 3, col, 1.6); ctx.restore(); }
// ---------- props ----------
function cuffs() { const g = new THREE.Group(); [-0.17, 0.17].forEach(x => { const r = mesh(new THREE.TorusGeometry(0.14, 0.045, 6, 14), lam('#e5e7eb'), 0.025); r.position.x = x; g.add(r); }); const ch = box(0.16, 0.05, 0.05, lam('#9ca3af'), false, 0.01); g.add(ch); return g; }
function cuffPose(c) { c.armL.rotation.x = c.armR.rotation.x = -0.55; c.armL.rotation.z = 0.38; c.armR.rotation.z = -0.38; const k = cuffs(); k.position.set(0, 1.42, 0.78); c.g.add(k); return k; }
function ticket(s = 1) { const t = labelBox(1.0, 1.3, 0.04, ['TICKET', 'SNOOZING', '1ST DEGREE'], '#fef9c3', '#b91c1c', 62); t.scale.setScalar(s); return t; }
function pjs(o = {}) { return makeChar({ shirt: '#93c5fd', pants: '#60a5fa', hair: '#78350f', skin: '#e0ac69', expr: 'flat', spk: null, collar: '#dbeafe', belt: '#60a5fa', shoes: '#f1f5f9', ...o }); }
function student(o = {}) { return makeChar({ shirt: '#f97316', pants: '#1e3a8a', hair: '#111', skin: '#8d5a3b', expr: 'flat', spk: null, quiff: true, ...o }); }
function lie(c, x, y, z) { c.g.rotation.x = -Math.PI / 2; c.g.position.set(x, y, z); }
function blanket(S, x, y, z, w = 3.1, d = 2.6, col = '#f472b6') { const b = box(w, 0.36, d, lam(col)); b.position.set(x, y, z); S.scene.add(b); const st = box(w + 0.02, 0.37, 0.25, lam('#fdf2f8'), false, 0); st.position.set(x, y, z - d / 2 + 0.3); S.scene.add(st); return b; }
function van(S, x, z) { const g = new THREE.Group(); const b = box(6.4, 2.8, 2.8, lam('#f8fafc')); b.position.y = 1.9; g.add(b); const cab = box(1.8, 1.9, 2.7, lam('#f8fafc')); cab.position.set(3.9, 1.45, 0); g.add(cab); const ws = box(0.1, 1.0, 2.2, lam('#7dd3fc'), false, 0.03); ws.position.set(4.8, 1.85, 0); g.add(ws); const st = box(6.42, 0.5, 2.82, lam('#1e3a8a'), false, 0.02); st.position.set(0, 1.2, 0); g.add(st); const lb = labelBox(5.4, 0.9, 0.06, ['CLOCK POLICE'], '#f8fafc', '#1e3a8a', 110); lb.position.set(-0.2, 2.5, 1.43); g.add(lb); const bar = [box(0.6, 0.3, 0.5, new THREE.MeshBasicMaterial({ color: '#ef4444' }), false, 0.03), box(0.6, 0.3, 0.5, new THREE.MeshBasicMaterial({ color: '#3b82f6' }), false, 0.03)]; bar.forEach((m, i) => { m.position.set(3.6 + (i ? 0.35 : -0.35), 2.55, 0); g.add(m); }); [[-2.2, 1.4], [2.6, 1.4], [-2.2, -1.4], [2.6, -1.4]].forEach(([wx, wz]) => { const w = mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.35, 12), lam('#111'), 0.03); w.rotation.x = Math.PI / 2; w.position.set(wx, 0.55, wz); g.add(w); }); g.position.set(x, 0, z); S.scene.add(g); return { g, bar }; }
function sirenFlash(v, lt) { v.bar.forEach((m, i) => { m.material.color.set(((Math.floor(lt * 6) + i) % 2) ? '#7f1d1d' : (i ? '#60a5fa' : '#f87171')); }); }
// ---------- sets ----------
function bedroom2(S, o = {}) {
  room(S, 12, 11, 6.5, o.wall || '#c7d2fe', '#a16207', { light: 22 });
  const fr = box(3.4, 0.7, 5.0, lam('#7c2d12')); fr.position.set(-1.0, 0.45, -2.6); S.scene.add(fr);
  const mt = box(3.2, 0.4, 4.8, lam('#f8fafc')); mt.position.set(-1.0, 1.0, -2.6); S.scene.add(mt);
  const hb = box(3.6, 2.4, 0.3, lam('#7c2d12')); hb.position.set(-1.0, 1.4, -5.15); S.scene.add(hb);
  const pil = box(2.0, 0.35, 0.9, lam('#fef3c7')); pil.position.set(-1.0, 1.35, -4.4); S.scene.add(pil);
  const ns = box(1.1, 1.2, 1.1, lam('#a16207')); ns.position.set(1.45, 0.6, -4.2); S.scene.add(ns);
  const win = labelBox(2.4, 2.0, 0.1, [''], '#fde68a', '#fff', 10); win.position.set(3.4, 3.6, -5.35); S.scene.add(win);
  const sun = box(0.7, 0.7, 0.05, new THREE.MeshBasicMaterial({ color: '#fb923c' }), false, 0.02); sun.position.set(3.0, 3.3, -5.28); S.scene.add(sun);
  const ps = labelBox(1.6, 1.1, 0.08, [o.poster || 'SLEEP IS LIFE'], '#1e293b', '#fde047', 60); ps.position.set(-4.3, 3.6, -5.35); S.scene.add(ps);
  const rug = box(4, 0.04, 3, lam('#f472b6'), false, 0); rug.position.set(1.5, 0.12, 0.8); S.scene.add(rug);
}
function storeFront(S) {
  street(S, 8);
  const b = box(16, 7, 6, lam('#e0f2fe')); b.position.set(0, 3.5, -6); S.scene.add(b);
  const sg = labelBox(9, 1.3, 0.12, ['MATTRESS STORE'], '#1d4ed8', '#ffffff', 110); sg.position.set(0, 6.0, -2.9); S.scene.add(sg);
  [-5, 5].forEach(x => { const w = labelBox(4.2, 2.8, 0.1, ['NAP', 'SALE'], '#bae6fd', '#be185d', 120); w.position.set(x, 2.3, -2.95); S.scene.add(w); });
  const d = box(2.4, 3.6, 0.15, lam('#1e3a8a')); d.position.set(0, 1.8, -2.95); S.scene.add(d);
  const aw = box(16.4, 0.3, 1.8, lam('#ef4444')); aw.position.set(0, 4.6, -2.3); aw.rotation.x = 0.25; S.scene.add(aw);
}
function storeIn(S) {
  room(S, 18, 14, 7, '#fce7f3', '#94a3b8', { light: 24 });
  const sg = labelBox(7, 1.1, 0.1, ['TRY BEFORE YOU BUY'], '#be185d', '#ffffff', 80); sg.position.set(0, 5.6, -6.85); S.scene.add(sg);
  const beds = [-5.2, 0, 5.2].map((x, i) => { const base = box(3.2, 0.6, 4.6, lam(['#1d4ed8', '#7c3aed', '#0d9488'][i])); base.position.set(x, 0.4, -2.6); S.scene.add(base); const mt = box(3.1, 0.5, 4.5, lam('#f1f5f9')); mt.position.set(x, 0.95, -2.6); S.scene.add(mt); const p = box(1.8, 0.3, 0.8, lam('#fef3c7')); p.position.set(x, 1.35, -4.3); S.scene.add(p); const tg = labelBox(1.2, 0.7, 0.05, ['$' + (299 + i * 200)], '#fde047', '#111', 100); tg.position.set(x + 1.2, 1.6, -0.3); S.scene.add(tg); return { x }; });
  return beds;
}
function sleeperOn(S, x, i, z = -0.9) { const c = folk(i, { expr: 'flat' }); lie(c, x, 1.75, z); S.scene.add(c.g); return c; }
function mayorOffice(S) {
  room(S, 14, 11, 6.5, '#e0e7ff', '#78350f', { light: 22 });
  const desk = box(4.2, 1.3, 1.8, lam('#7c2d12')); desk.position.set(-2.4, 0.65, -2.6); S.scene.add(desk);
  const pl = labelBox(1.8, 0.5, 0.05, ['MAYOR'], '#fde047', '#1e3a8a', 120); pl.position.set(-2.4, 1.0, -1.66); S.scene.add(pl);
  const chair = box(1.6, 2.6, 0.5, lam('#991b1b')); chair.position.set(-2.4, 1.3, -4.4); S.scene.add(chair);
  const fl = box(0.1, 4.2, 0.1, lam('#facc15'), false, 0.02); fl.position.set(-5.6, 2.1, -4.6); S.scene.add(fl); const fg = box(1.4, 0.9, 0.05, lam('#2563eb'), false, 0.02); fg.position.set(-4.9, 3.7, -4.6); S.scene.add(fg);
  const pt = labelBox(1.6, 2.0, 0.08, ['VOTE', 'ME'], '#1e3a8a', '#ffffff', 110); pt.position.set(-2.4, 4.2, -5.35); S.scene.add(pt);
  const plant = box(0.8, 1.0, 0.8, lam('#a16207')); plant.position.set(5.6, 0.5, -4.6); S.scene.add(plant); const lv = box(1.2, 1.4, 1.2, lam('#16a34a')); lv.position.set(5.6, 1.7, -4.6); S.scene.add(lv);
  [0, 1, 2].forEach(i => { const p = box(0.8, 0.06, 1.0, lam('#f8fafc'), false, 0.02); p.position.set(-3.2 + i * 0.7, 1.33 + i * 0.07, -2.6); p.rotation.y = i * 0.4; S.scene.add(p); });
}
function blanketMayor(S, x, z, o = {}) {
  const m = mayor({ expr: 'nervous', spk: o.spk === undefined ? 'm' : o.spk }); m.g.position.set(x, 0, z); m.g.rotation.y = o.ry || 0; S.scene.add(m.g);
  const bm = lam('#f9a8d4'), dot = lam('#fdf2f8');
  const cv = box(2.4, 2.55, 1.3, bm); cv.position.y = 1.25; m.g.add(cv);
  for (let i = 0; i < 6; i++) { const d = box(0.3, 0.3, 0.03, dot, false, 0); d.position.set(-0.8 + (i % 3) * 0.8, 0.7 + Math.floor(i / 3) * 0.9, 0.66); m.g.add(d); }
  const top = box(1.5, 0.3, 1.5, bm); top.position.y = 1.22; m.head.add(top);
  [-1, 1].forEach(s => { const sd = box(0.18, 1.2, 1.45, bm); sd.position.set(s * 0.72, 0.55, -0.02); m.head.add(sd); });
  const bk = box(1.5, 1.2, 0.18, bm); bk.position.set(0, 0.55, -0.72); m.head.add(bk);
  const flap = new THREE.Group(); flap.position.set(0, 1.2, 0.72); m.head.add(flap); const fp = box(1.5, 1.25, 0.14, bm); fp.position.y = -0.62; flap.add(fp); const fd = box(0.3, 0.3, 0.03, dot, false, 0); fd.position.set(0.3, -0.5, 0.08); flap.add(fd);
  m.flap = flap; return m;
}
function pressConf(S, o = {}) {
  townHall(S);
  const rs = box(10, 0.5, 1.8, lam('#475569')); rs.position.set(0, 0.25, -0.5); S.scene.add(rs); const pod = box(1.7, 1.3, 1.0, lam('#1e3a8a')); pod.position.set(0, 0.65, 0.6); S.scene.add(pod);
  const pl = labelBox(1.4, 0.55, 0.05, ['POLICE'], '#fde047', '#1e3a8a', 110); pl.position.set(0, 0.85, 1.12); S.scene.add(pl);
  [-0.35, 0, 0.35].forEach((x, i) => { const m = box(0.06, 0.6, 0.06, lam('#111'), false, 0.02); m.position.set(x, 1.45, 0.75); m.rotation.x = 0.35; S.scene.add(m); const h = box(0.18, 0.2, 0.18, lam(['#ef4444', '#2563eb', '#facc15'][i]), false, 0.02); h.position.set(x, 1.72, 0.84); S.scene.add(h); });
  const bn = labelBox(6, 0.9, 0.08, ['PRESS CONFERENCE'], '#dc2626', '#ffffff', 80); bn.position.set(0, 7.3, -2.9); S.scene.add(bn);
  const crowd = [];
  if (!o.noCrowd) for (let i = 0; i < 7; i++) { const c = i % 2 ? camGuy(i) : folk(i + 2, { expr: 'neutral' }); c.g.position.set(-5.4 + i * 1.8, 0, 4.6 + (i % 2) * 1.0); c.g.rotation.y = Math.PI + (i - 3) * 0.08; S.scene.add(c.g); crowd.push(c); }
  return { crowd };
}
// ---------- shots ----------
const SHOTS = {
  // 0-1.9 a sunrise street; a squad of clock cops marches the sidewalk, bells ringing
  townWide(S) {
    street(S, 4); const sq = [0, 1, 2].map(i => clockAt(S, -6 + i * 2.6, 1.6, Math.PI / 2, { col: CLOCKC[i], s: 0.8 })); const ps = peds(S, 2, 3, 6);
    post = (lt) => { if (lt > 0.6) ringFx(sq[1], lt, 0.8); };
    return (lt, d) => { walkPeds(ps, lt, -0.6); sq.forEach((c, i) => { c.g.position.x = -6 + i * 2.6 + lt * 2.2; c.walk(lt + i * 0.2, 0.6); c.setExpr('angry'); if (lt > 0.6) c.ring(lt + i); }); ps.forEach(p => p.c.setExpr(lt > 0.8 ? 'shock' : 'neutral'));
      const p = ease(clamp(lt / d)); look(lerp(-4, 0.5, p), lerp(14, 4.5, p), lerp(30, 12, p), lerp(-2, -1.5, p), lerp(3, 2.0, p), 1.6); };
  },
  // 1.9-3.9 bedroom: a man oversleeps; a clock cop on the bed rings in his face, then cuffs appear
  bedArrest(S) {
    bedroom2(S); const m = pjs(); lie(m, -1.0, 1.75, -0.4); S.scene.add(m.g); blanket(S, -1.0, 2.15, -1.6); const c = clockAt(S, 0.3, -4.6, 1.2, { col: CLOCKC[0], s: 0.6 }); c.g.position.y = 1.2; const k = cuffs(); k.position.set(0.3, 2.0, 0.9); k.visible = false; c.armR.add(k); k.position.set(0, -0.95, 0.1); k.scale.setScalar(1.5);
    post = (lt) => { if (lt < 1.2) ringFx(c, lt, 0.9); if (lt < 1.0) zzz(...proj(-1.0, 2.5, -3.5).slice(0, 2), lt, 0); if (lt > 1.0) sparks(...proj(-1.0, 2.8, -3.6).slice(0, 2), lt, 1.0, 0.5); };
    return (lt, d) => { c.setExpr('angry'); if (lt < 1.2) c.ring(lt); else { c.ring(lt, false); c.body.rotation.z = 0; } c.armR.rotation.z = lt > 1.2 ? 2.3 : 0.4; k.visible = lt > 1.2; c.armL.rotation.x = -0.8;
      if (lt > 1.0) { m.setExpr('shock'); m.g.position.y = 1.75 + Math.abs(Math.sin((lt - 1.0) * 9)) * 0.35 * Math.exp(-(lt - 1) * 3); } else m.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(4.4, 3.8, p), lerp(6.6, 6.2, p), lerp(-0.6, -1.4, p), -0.3, 1.9, -3.4, lt > 1.0 && lt < 1.3 ? 0.06 : 0, lt); };
  },
  // 3.9-5.5 street: two clock cops march the pyjama man out of his house in cuffs, neighbours stare
  perpWalk(S) {
    street(S, 6); const m = pjs({ expr: 'worried' }); m.g.rotation.y = Math.PI / 2; S.scene.add(m.g); cuffPose(m); const cs = [0, 1].map(i => clockAt(S, 0, 1.0 + i * 1.3, Math.PI / 2, { col: CLOCKC[i + 1], s: 0.75 })); const nb = [0, 1].map(i => { const f = folk(i + 4, { expr: 'shock' }); f.g.position.set(-5 + i * 6.5, 0, -1.2); f.g.rotation.y = i ? -0.3 : 0.3; S.scene.add(f.g); return f; });
    return (lt, d) => { const x = -5 + lt * 2.4; m.g.position.set(x, 0, 1.6); m.walk(lt, 0.4); cuffPose; m.armL.rotation.x = m.armR.rotation.x = -0.55; m.head.rotation.x = 0.2; cs[0].g.position.x = x - 1.7; cs[1].g.position.x = x + 1.7; cs.forEach((c, i) => { c.walk(lt + i * 0.3, 0.6); c.setExpr('flat'); }); nb.forEach((f, i) => { f.armL.rotation.x = -1.2 - Math.sin(lt * 5 + i) * 0.3; f.head.rotation.y = (x - f.g.position.x) * 0.06; });
      const p = ease(clamp(lt / d)); look(lerp(-4.5, -1.0, p), 3.4, 11.5, lerp(-3.5, -1.5, p), 1.8, 1.6); };
  },
  // 5.5-7.9 the witness freezes, then shouts as the arrest marches past behind him
  witnessShout(S) {
    street(S, 5); const w = WIT(); w.g.position.set(0, 0, 3.4); w.g.rotation.y = 0.1; S.scene.add(w.g); const m = pjs({ expr: 'worried' }); m.g.rotation.y = Math.PI / 2; S.scene.add(m.g); cuffPose(m); const cs = [0, 1].map(i => clockAt(S, 0, 1.0, Math.PI / 2, { col: CLOCKC[i + 1], s: 0.75 })); const T = 0.2;
    post = (lt) => { if (lt > T && lt < T + 1.6) shockLines(...proj(0, 3.4, 3.4).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { const x = -6 + lt * 2.6; m.g.position.set(x, 0, 0.6); m.walk(lt, 0.4); m.armL.rotation.x = m.armR.rotation.x = -0.55; cs[0].g.position.set(x - 1.7, 0, 0.6); cs[1].g.position.set(x + 1.7, 0, 0.6); cs.forEach((c, i) => { c.walk(lt + i * 0.3, 0.6); c.setExpr('angry'); c.ring(lt + i); });
      if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armR.rotation.z = 2.4 + Math.sin(lt * 12) * 0.2; w.armL.rotation.z = -2.4 - Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 7)) * 0.35 * Math.exp(-(lt - T) * 1.4) : 0;
      look(lerp(0.6, 0.2, easeOut(clamp(lt / d))), 3.4, lerp(12, 8.8, easeOut(clamp(lt / 0.9))), 0, 2.8, 3.0, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  // 7.9-10.5 7:01 am: a student sits up half asleep and slaps the ringing clock on his nightstand
  snooze(S) {
    bedroom2(S, { poster: '5 MORE MIN', wall: '#bbf7d0' }); const s = student(); s.g.position.set(-1.0, 0.05, -4.1); seat(s, 0.05); S.scene.add(s.g); blanket(S, -1.0, 1.4, -2.4, 3.1, 2.8, '#60a5fa'); const c = clockAt(S, 1.45, -4.1, -0.3, { col: '#dc2626', s: 0.45, cap: true, track: true }); c.g.position.y = 1.2; const T = 1.5;
    post = (lt) => { if (lt < T) ringFx(c, lt, 0.9); if (lt > T && lt < T + 0.15) impactFlash(lt, T); if (lt > T) bubbleTxt(...proj(1.45, 3.2, -4.1).slice(0, 2), 'SNOOZE', lt, T, { size: 54, bg: '#ffffff' }); if (lt < T) tag(-1.0, 4.6, -4.1, '7:01 AM', lt, 0.1, { size: 54, bg: '#111827' }); };
    return (lt, d) => { s.setExpr(lt < T + 0.2 ? 'flat' : 'smug'); s.head.rotation.x = lt < T ? 0.3 + Math.sin(lt * 2) * 0.05 : 0.15; s.head.rotation.z = Math.sin(lt * 1.5) * 0.1;
      const a = lt < 0.7 ? 0.2 : lt < T - 0.25 ? lerp(0.2, 2.2, ease(clamp((lt - 0.7) / 0.5))) : lt < T ? lerp(2.2, 1.35, easeIn(clamp((lt - T + 0.25) / 0.25))) : 1.35; s.armR.rotation.z = a;
      if (lt < T) c.ring(lt); else { c.ring(lt, false); c.body.rotation.z = 0; c.body.scale.y = lt < T + 0.3 ? lerp(0.6, 1, back(clamp((lt - T) / 0.3))) : 1; }
      c.setExpr(lt < T ? 'neutral' : lt < T + 0.4 ? 'shock' : 'angry');
      const p = ease(clamp(lt / d)); look(lerp(3.2, 2.6, p), lerp(3.4, 3.2, p), lerp(4.6, 3.3, p), 0.2, 2.2, -4.0); };
  },
  // 10.5-12.6 the little clock climbs onto the bed and holds up a ticket, deadpan
  ticketWrite(S) {
    bedroom2(S, { poster: '5 MORE MIN', wall: '#bbf7d0' }); const s = student(); s.g.position.set(-1.0, 0.05, -4.1); seat(s, 0.05); S.scene.add(s.g); blanket(S, -1.0, 1.4, -2.4, 3.1, 2.8, '#60a5fa'); const c = clockAt(S, 0.0, -1.8, -0.5, { col: '#dc2626', s: 0.6, spk: 'k' }); const tk = ticket(0.8); S.scene.add(tk);
    return (lt, d) => { const j = clamp(lt / 0.4); c.g.position.set(lerp(1.4, 0.0, easeOut(j)), 1.58 + Math.sin(j * Math.PI) * 0.8, lerp(-3.4, -1.8, j)); c.setExpr('flat'); c.armR.rotation.z = lerp(0.2, 1.9, back(clamp((lt - 0.5) / 0.35))); c.armL.rotation.z = -0.3;
      c.g.updateMatrixWorld(true); const v = new THREE.Vector3(0, 0.35, 0.3); c.armR.children[1].localToWorld(v); tk.position.copy(v); tk.position.x += 0.55; tk.position.y += 0.35; tk.position.z += 0.2; tk.rotation.y = -0.5; tk.visible = lt > 0.5; tk.scale.setScalar(0.8 * back(clamp((lt - 0.5) / 0.3)));
      s.setExpr(lt < 0.5 ? 'smug' : 'shock'); s.head.rotation.x = lt < 0.5 ? 0.15 : -0.05; s.armL.rotation.z = lt > 0.6 ? -0.5 - Math.sin(lt * 8) * 0.1 : 0;
      const p = ease(clamp(lt / d)); look(lerp(3.6, 3.0, p), 3.4, lerp(4.2, 3.4, p), -0.4, 2.4, -2.8); };
  },
  // 12.6-14.0 reaction close-up: the student stares at his ticket, sweating
  studentCU(S) {
    bedroom2(S, { poster: '5 MORE MIN', wall: '#bbf7d0' }); const s = student({ expr: 'shock' }); s.g.position.set(-1.0, 0.05, -4.1); seat(s, 0.05); S.scene.add(s.g); blanket(S, -1.0, 1.4, -2.4, 3.1, 2.8, '#60a5fa'); const tk = ticket(0.75); tk.position.set(-0.45, 2.15, -2.9); tk.rotation.x = -0.35; S.scene.add(tk); s.armL.rotation.x = s.armR.rotation.x = -1.1;
    post = (lt) => sweat(lt, -0.55, 3.6, -3.6, 0.1);
    return (lt, d) => { s.setExpr(lt < 0.7 ? 'shock' : 'nervous'); s.head.rotation.x = 0.25; s.head.rotation.y = Math.sin(lt * 9) * 0.04; tk.rotation.z = Math.sin(lt * 20) * 0.03;
      const p = ease(clamp(lt / d)); look(lerp(-0.2, -0.5, p), lerp(3.6, 3.4, p), lerp(0.9, 0.2, p), -1.0, 2.7, -4.0); };
  },
  // 14.0-17.0 reporter on the street; clock cops ticket people at a bus stop behind him
  reporterDay(S) {
    street(S, 9); const r = reporter(0.2, 3.2, 0.1); S.scene.add(r.g); const cs = [0, 1].map(i => clockAt(S, -5 + i * 9, 0.6, 0.6 - i * 1.2, { col: CLOCKC[i + 2], s: 0.75 })); const ps = [0, 1].map(i => { const f = folk(i + 1, { expr: 'worried' }); f.g.position.set(-3.4 + i * 6.0, 0, -0.4); f.g.rotation.y = -0.7 + i * 1.4; S.scene.add(f.g); return f; }); const tks = cs.map(() => { const t = ticket(0.55); S.scene.add(t); return t; });
    post = (lt) => { if (lt > 0.05 && lt < 0.45) star(...proj(0.6, 4.5, 3.2).slice(0, 2), 80, 1); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.setExpr('flat'); r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; cs.forEach((c, i) => { c.setExpr('angry'); c.armR.rotation.z = (i ? -1 : 1) * (1.4 + Math.sin(lt * 4 + i) * 0.2); c.armL.rotation.z = -0.2; c.legL.rotation.x = Math.sin(lt * 3 + i) * 0.1; c.g.updateMatrixWorld(true); const v = new THREE.Vector3(0, 0, 0.3); (c.armR).children[1].localToWorld(v); tks[i].position.copy(v); tks[i].position.y += 0.3; tks[i].rotation.y = i ? -0.6 : 0.6; }); ps.forEach((f, i) => { f.armL.rotation.z = -0.4 - Math.sin(lt * 6 + i) * 0.3; f.head.rotation.x = Math.sin(lt * 2 + i) * 0.1; });
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.3, p), 3.6, lerp(11.5, 9.6, p), 0.0, 2.9, 1.8); };
  },
  // 17.0-19.0 the mattress store: a whole squad charges the doors
  storeExt(S) {
    storeFront(S); const sq = [0, 1, 2, 3, 4].map(i => clockAt(S, -16 + i * 2.2, 2.0 + (i % 2) * 1.6, Math.PI / 2, { col: CLOCKC[i], s: 0.75 }));
    post = (lt) => { ringFx(sq[2], lt, 0.7); if (lt > 1.2) speedLines(lt, 0.25); };
    return (lt, d) => { sq.forEach((c, i) => { const k = lt * 6.5; c.g.position.x = -15 + i * 2.2 + k; c.g.position.z = lerp(2.0 + (i % 2) * 1.6, 0.0, clamp((c.g.position.x + 1) / 6)); c.g.rotation.y = c.g.position.x > -1 ? lerp(Math.PI / 2, Math.PI, clamp((c.g.position.x + 1) / 4)) : Math.PI / 2; c.walk(lt + i * 0.25, 0.8, 15); c.setExpr('angry'); c.ring(lt + i); });
      const p = ease(clamp(lt / d)); look(lerp(-6, 3, p), lerp(7, 5.0, p), lerp(20, 16, p), lerp(-4, 0, p), 3.0, -1.5); };
  },
  // 19.0-20.4 inside: shoppers napping on display beds, the clocks burst in from the side
  storeRaid(S) {
    const beds = storeIn(S); const sl = beds.map((b, i) => sleeperOn(S, b.x, i + 1)); const sq = [0, 1, 2].map(i => clockAt(S, 10, 2.6 + i * 1.4, -Math.PI / 2, { col: CLOCKC[i], s: 0.75 }));
    post = (lt) => { sl.forEach((c, i) => { if (lt < 0.5) zzz(...proj(c.g.position.x, 2.6, -3.4).slice(0, 2), lt + i * 0.3, 0); }); if (lt > 0.5 && lt < 0.65) impactFlash(lt, 0.5); };
    return (lt, d) => { sq.forEach((c, i) => { const k = clamp((lt - 0.3) / 0.9); c.g.position.x = lerp(10.5 + i * 1.2, 4.5 - i * 2.6, easeOut(k)); if (k < 1) c.walk(lt + i, 0.8, 15); else c.still(); c.setExpr('angry'); c.ring(lt + i); });
      sl.forEach((c, i) => { c.setExpr(lt > 0.6 ? 'shock' : 'flat'); c.g.position.y = 1.75 + (lt > 0.6 ? Math.abs(Math.sin((lt - 0.6) * 9 + i)) * 0.3 * Math.exp(-(lt - 0.6) * 2) : 0); });
      const p = ease(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6.5, 6.0, p), lerp(13, 11, p), 1.0, 1.5, -1.5, lt > 0.5 && lt < 0.8 ? 0.08 : 0, lt); };
  },
  // 20.4-22.0 close on the lead clock officer: "Hands where we can see them!", its own clock hands spin
  handsCU(S) {
    storeIn(S); const c = clockAt(S, 0.5, 1.5, -0.25, { col: CLOCKC[0], s: 0.9, spk: 'k' }); const c2 = clockAt(S, 3.2, 0.2, -0.6, { col: CLOCKC[1], s: 0.75 });
    post = (lt) => { if (lt > 0.6) sparkleAt([[0.5, 1.9, 2.1]], lt, 0.7); };
    return (lt, d) => { c.setExpr('angry'); c.spin(lt, 2.5); c.armR.rotation.z = 0.8 + Math.sin(lt * 10) * 0.1; c.armR.rotation.x = -1.2; c2.setExpr('angry'); c2.armL.rotation.x = -1.4; c2.ring(lt);
      const p = ease(clamp(lt / d)); look(lerp(-0.6, -0.3, p), 2.6, lerp(6.8, 5.8, p), 0.5, 1.9, 1.5); };
  },
  // 22.0-23.4 the shoppers spring up with hands high; pillows burst into feathers
  handsUp(S) {
    const beds = storeIn(S); const ppl = beds.map((b, i) => { const f = folk(i + 1, { expr: 'shock' }); f.g.position.set(b.x, 1.2, -2.0); S.scene.add(f.g); return f; }); const sq = [0, 1].map(i => clockAt(S, -3 + i * 6, 2.6, Math.PI, { col: CLOCKC[i + 2], s: 0.75 }));
    post = (lt) => { ppl.forEach((f, i) => feathers(...proj(f.g.position.x, 1.6, -4.2).slice(0, 2), lt, 0.15 + i * 0.1, 1.2)); };
    return (lt, d) => { ppl.forEach((f, i) => { const k = back(clamp((lt - i * 0.08) / 0.35)); f.g.position.y = 1.2 + Math.sin(clamp((lt - i * 0.08) / 0.5) * Math.PI) * 0.6; f.armL.rotation.z = -2.8 * k; f.armR.rotation.z = 2.8 * k; f.setExpr(lt > 0.6 ? 'nervous' : 'shock'); });
      sq.forEach((c, i) => { c.setExpr('angry'); c.armR.rotation.x = -1.4; c.ring(lt + i); });
      const p = ease(clamp(lt / d)); look(lerp(1, -1, p), 5.4, lerp(19, 17, p), 0, 2.4, -2.0); };
  },
  // 23.4-25.2 the witness in the store stares in disbelief
  witnessStare(S) {
    storeIn(S); const w = WIT(); w.g.position.set(-1.0, 0, 1.8); w.g.rotation.y = 0.2; S.scene.add(w.g); const c = clockAt(S, 3.4, -1.0, -0.6, { col: CLOCKC[3], s: 0.75 }); const T = 0.1;
    post = (lt) => { dust([[-1.0, 3.5, 1.8]], lt, T, 0.8); };
    return (lt, d) => { c.setExpr('angry'); c.ring(lt); c.walk(lt * 0.5, 0.2);
      w.setExpr(lt < 0.5 ? 'shock' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.3 + Math.sin(lt * 7) * 0.4 : 0; w.armR.rotation.x = lt > 0.5 ? -1.0 - Math.sin(lt * 7) * 0.3 : 0; w.head.rotation.y = Math.sin(lt * 4) * 0.15;
      const p = ease(clamp(lt / d)); look(lerp(-2.0, -1.4, p), 3.6, lerp(8.6, 7.2, p), -0.4, 2.9, 0.5, lt > T && lt < T + 0.35 ? 0.08 : 0, lt); };
  },
  // 25.2-26.4 two clocks march a handcuffed mattress out as evidence
  mattressPerp(S) {
    storeFront(S); const mt = box(4.2, 0.55, 2.4, lam('#f9a8d4')); [-1.4, 0, 1.4].forEach(x => { const b = box(0.12, 0.56, 2.42, lam('#fdf2f8'), false, 0); b.position.x = x; mt.add(b); }); S.scene.add(mt); const k = cuffs(); k.scale.setScalar(2.2); S.scene.add(k); const cs = [0, 1].map(i => clockAt(S, 0, 1.6, Math.PI / 2, { col: CLOCKC[i], s: 0.75 }));
    post = (lt) => tag(mt.position.x, 4.2, 1.6, 'EVIDENCE', lt, 0.2, { size: 50, bg: '#b91c1c' });
    return (lt, d) => { const x = -4 + lt * 2.6; cs[0].g.position.x = x - 2.4; cs[1].g.position.x = x + 2.4; cs.forEach((c, i) => { c.walk(lt + i * 0.4, 0.6); c.setExpr('flat'); c.armL.rotation.z = -2.6; c.armR.rotation.z = 2.6; }); mt.position.set(x, 2.95 + Math.abs(Math.sin(lt * 11)) * 0.08, 1.6); mt.rotation.z = Math.sin(lt * 5) * 0.03; k.position.set(x, 3.3, 2.85);
      look(lerp(-2.5, 0.0, lt / d), 3.4, 10.5, lerp(-2.8, -0.6, lt / d), 2.4, 1.2); };
  },
  // 26.4-28.7 the mayor's office: a pink blanket lump trembling in the corner, clocks sneak in
  officeWide(S) {
    mayorOffice(S); const m = blanketMayor(S, 3.4, -3.0, { spk: null, ry: -0.3 }); const cs = [0, 1].map(i => clockAt(S, -1 + i * 2, 3.2, Math.PI, { col: CLOCKC[i + 3], s: 0.75 }));
    return (lt, d) => { m.g.rotation.z = Math.sin(lt * 34) * 0.025; m.g.position.x = 3.4 + Math.sin(lt * 41) * 0.03;
      cs.forEach((c, i) => { c.g.position.z = lerp(3.2, 1.4, lt / d); c.g.position.x = (-1 + i * 2) + Math.sin(lt * 2 + i) * 0.5; c.walk(lt * 0.6 + i, 0.4, 8); c.g.rotation.y = Math.PI + Math.sin(lt * 1.6 + i * 2) * 0.7; c.setExpr('angry'); });
      const p = ease(clamp(lt / d)); look(lerp(-1.5, 0.2, p), lerp(6.0, 5.4, p), lerp(12.5, 10.5, p), 0.8, 1.8, -1.5); };
  },
  // 28.7-30.8 close: the flap lifts, the mayor peeks out
  mayorPeek(S) {
    mayorOffice(S); const m = blanketMayor(S, 0.6, -2.0, { ry: 0 });
    post = (lt) => sweat(lt, 0.15, 3.6, -1.3, 0.5);
    return (lt, d) => { m.flap.rotation.x = -1.35 * back(clamp((lt - 0.2) / 0.4)); m.setExpr(lt < 1.2 ? 'nervous' : 'worried'); m.head.rotation.y = Math.sin(lt * 4) * 0.12; m.g.rotation.z = Math.sin(lt * 30) * 0.02;
      const p = ease(clamp(lt / d)); look(lerp(0.2, 0.5, p), 3.4, lerp(2.6, 1.9, p), 0.6, 2.9, -2.0); };
  },
  // 30.8-32.3 reverse: a clock cop stands right next to him, staring flatly; the mayor freezes
  copPeek(S) {
    mayorOffice(S); const m = blanketMayor(S, 1.6, -2.0, { spk: null, ry: -0.15 }); m.flap.rotation.x = -1.35; const c = clockAt(S, -0.8, -1.2, 0.7, { col: CLOCKC[4], s: 0.8 });
    post = (lt) => { if (lt > 0.6) bubbleTxt(...proj(-0.8, 3.6, -1.2).slice(0, 2), 'TICK. TOCK.', lt, 0.6, { size: 50, bg: '#ffffff' }); };
    return (lt, d) => { c.setExpr('flat'); c.head.rotation.y = 0; c.spin(lt, 0.3); m.setExpr(lt < 0.5 ? 'worried' : 'shock'); m.head.rotation.y = lt > 0.4 ? -0.6 : 0; m.g.rotation.z = Math.sin(lt * 30) * 0.02;
      const p = ease(clamp(lt / d)); look(lerp(2.6, 2.2, p), 3.4, lerp(6.4, 5.4, p), 0.4, 2.4, -1.6); };
  },
  // 32.3-33.7 the reporter follows the patrol down the street
  reporterFollow(S) {
    street(S, 11); const r = reporter(0, 1.6, -Math.PI / 2); S.scene.add(r.g); const cs = [0, 1].map(i => clockAt(S, 0, 1.0 + i * 1.2, -Math.PI / 2, { col: CLOCKC[i], s: 0.75 }));
    return (lt, d) => { const k = lt / d; r.g.position.x = lerp(3.0, 0.4, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.5; r.setExpr('flat'); cs.forEach((c, i) => { c.g.position.x = lerp(0.0, -3.0, k) - i * 1.8; c.walk(lt + i * 0.3, 0.6); c.setExpr('angry'); });
      look(lerp(4.2, 1.8, k), 3.6, 11.0, r.g.position.x - 1.2, 2.4, 1.2); };
  },
  // 33.7-36.0 reporter to camera, slow zoom, low drums
  reporterCam(S) {
    street(S, 11); const r = reporter(0.2, 2.2, 0); S.scene.add(r.g); const c = clockAt(S, -6, 5.6, Math.PI / 2, { col: CLOCKC[2], s: 0.8 });
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 2.3));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); c.g.position.x = -8 + lt * 5; c.walk(lt, 0.6);
      const z = lerp(10.4, 7.4, ease(clamp(lt / d))); look(0.3, 3.4, z, 0.2, 3.1, 2.2); };
  },
  // 36.0-38.3 press conference at the town hall: the chief clock marches to the podium, cameras flash
  pressWide(S) {
    const P = pressConf(S); const ch = clockAt(S, -4.5, -0.4, Math.PI / 2, { chief: true, col: '#dc2626', s: 1.2, expr: 'flat' }); ch.g.position.y = 0.5; const os = [-1, 1].map((s, i) => { const o = clockAt(S, s * 3.2, -0.6, -s * 0.3, { col: CLOCKC[i], s: 0.85, expr: 'flat' }); o.g.position.y = 0.5; return o; });
    post = (lt) => { flashes(lt, P.crowd.filter((c, i) => i % 2).map(c => [c.g.position.x, 3.4, c.g.position.z - 0.6]), 2.2); };
    return (lt, d) => { const k = clamp(lt / 1.6); ch.g.position.x = lerp(-4.5, 0, ease(k)); ch.g.rotation.y = k < 1 ? Math.PI / 2 : lerp(Math.PI / 2, 0, clamp((lt - 1.6) / 0.3)); if (k < 1) ch.walk(lt, 0.5, 8); else ch.still(); os.forEach((o, i) => { o.head.rotation.y = Math.sin(lt + i) * 0.1; }); P.crowd.forEach((c, i) => { c.head.rotation.y = Math.sin(lt * 2 + i) * 0.2; });
      const p = ease(clamp(lt / d)); look(lerp(-2, 0.6, p), lerp(8.6, 7.6, p), lerp(17, 14.5, p), 0, 2.6, -0.8); };
  },
  // 38.3-41.0 the chief at the podium... stretches and lets out an enormous yawn
  chiefYawn(S) {
    pressConf(S, { noCrowd: true }); const ch = clockAt(S, 0, -0.4, 0, { chief: true, col: '#dc2626', s: 1.2, expr: 'flat' }); ch.g.position.y = 0.5;
    post = (lt) => { if (lt > 1.6) zzz(...proj(1.2, 4.4, -0.4).slice(0, 2), lt, 1.6); camFlash(lt, 0.3); camFlash(lt, 1.1); };
    return (lt, d) => { const y = clamp((lt - 0.5) / 0.6); const yawn = lt > 0.5 && lt < 2.2; ch.setExpr(yawn ? 'yawn' : lt > 2.2 ? 'sleep' : 'flat'); ch.armL.rotation.z = -2.6 * (yawn ? ease(y) : 0); ch.armR.rotation.z = 2.6 * (yawn ? ease(y) : 0); ch.head.rotation.x = yawn ? -0.15 * ease(y) : 0; ch.bells.forEach(b => b.rotation.z = b.baseZ * (lt > 2.2 ? 1.6 : 1)); ch.body.scale.y = yawn ? 1 + 0.06 * ease(y) : 1;
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.3, p), 3.0, lerp(9.0, 7.2, p), 0, 2.6, -0.4); };
  },
  // 41.0-43.0 reveal: dead-serious close-up, "Five more minutes, please."
  reveal(S) {
    pressConf(S, { noCrowd: true }); const ch = clockAt(S, 0, -0.4, 0, { chief: true, col: '#dc2626', s: 1.2, expr: 'flat', spk: 'c' }); ch.g.position.y = 0.5;
    post = (lt) => vignette(0.35 + 0.1 * clamp(lt / 2));
    return (lt, d) => { ch.setExpr('flat'); ch.head.rotation.x = Math.sin(lt * 0.8) * 0.015; ch.hr.rotation.z = -0.9; ch.mn.rotation.z = 0.2 - lt * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(-0.2, 0.05, p), 2.2, lerp(4.8, 4.1, p), 0, 2.1, -0.4); };
  },
  // 43.0-44.6 hold: reporter and witness in the crowd stare; music stopped
  holdReact(S) {
    pressConf(S, { noCrowd: true }); const r = reporter(-1.6, 4.0, 0.3); r.spk = null; S.scene.add(r.g); const w = WIT({ expr: 'flat', spk: null }); w.g.position.set(1.6, 0, 4.0); w.g.rotation.y = -0.3; S.scene.add(w.g); const ch = clockAt(S, 0, -0.4, 0, { chief: true, col: '#dc2626', s: 1.2, expr: 'sleep' }); ch.g.position.y = 0.5;
    post = (lt) => { vignette(0.3); zzz(...proj(1.0, 4.8, -0.4).slice(0, 2), lt, 0.5); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); r.head.rotation.y = lt > 0.8 ? -0.5 : 0.3; w.head.rotation.y = lt > 0.9 ? 0.5 : -0.3;
      look(0, 3.6, lerp(12.2, 11.6, lt / d), 0, 2.6, 1.6); };
  },
  // 44.6-46.6 the two officers look at each other... their bells start to ring
  officersLook(S) {
    pressConf(S, { noCrowd: true }); const ch = clockAt(S, 0, -0.4, 0, { chief: true, col: '#dc2626', s: 1.2, expr: 'flat' }); ch.g.position.y = 0.5; const os = [-1, 1].map((s, i) => { const o = clockAt(S, s * 2.6, -0.6, 0, { col: CLOCKC[i], s: 0.85, expr: 'flat' }); o.g.position.y = 0.5; return o; }); const T = 1.0;
    post = (lt) => { if (lt > 1.4) zzz(...proj(1.0, 4.6, -0.4).slice(0, 2), lt, 1.4); if (lt > T) os.forEach(o => ringFx(o, lt, 0.8, 'rgba(248,113,113,')); };
    return (lt, d) => { os.forEach((o, i) => { const s = i ? 1 : -1; o.g.rotation.y = lt < 0.5 ? 0 : lt < T ? -s * 0.9 : -s * 0.5; o.setExpr(lt < T ? 'confused' : 'angry'); if (lt > T) o.ring(lt + i); o.armL.rotation.z = lt > T ? -0.6 : 0; o.armR.rotation.z = lt > T ? 0.6 : 0; }); ch.setExpr('sleep'); ch.head.rotation.z = Math.sin(lt * 1.2) * 0.04; ch.head.rotation.x = 0.08;
      const p = ease(clamp(lt / d)); look(lerp(0, 0.4, p), 3.0, lerp(10.2, 9.0, p), 0, 2.3, -0.5); };
  },
  // 46.6-49.6 the officers pounce: cuffs on the chief, flashes everywhere
  tackle(S) {
    const P = pressConf(S, { noCrowd: true }); const ch = clockAt(S, 0, -0.4, 0, { chief: true, col: '#dc2626', s: 1.2, expr: 'flat' }); ch.g.position.y = 0.5; const os = [-1, 1].map((s, i) => clockAt(S, s * 2.6, -0.6, 0, { col: CLOCKC[i], s: 0.85, expr: 'angry' })); const k = cuffs(); k.scale.setScalar(1.6); k.position.set(0, 2.3, 0.45); S.scene.add(k); const T = 0.45;
    post = (lt) => { dust([[0, 1.5, 0]], lt, T, 0.9); if (lt > T && lt < T + 0.15) impactFlash(lt, T); flashes(lt, [[-3.4, 3.0, 4.5], [3.2, 3.3, 4.5], [-1.5, 2.2, 5], [1.8, 2.4, 5]], 3.5); if (lt > 1.0) zzz(...proj(1.2, 4.6, -0.4).slice(0, 2), lt, 1.0); };
    return (lt, d) => { os.forEach((o, i) => { const s = i ? 1 : -1; const j = clamp(lt / T); o.g.position.set(lerp(s * 2.6, s * 1.45, easeOut(j)), 0.5 + Math.sin(j * Math.PI) * 1.3, -0.3); o.g.rotation.y = -s * 1.2; if (j < 1) o.walk(lt, 0.7, 14); else o.still(); o.armL.rotation.x = o.armR.rotation.x = j >= 1 ? -1.4 : -2.4; o.ring(lt + i); });
      k.visible = lt > T + 0.2; ch.setExpr('sleep'); ch.g.position.y = 0.5 + (lt > T ? Math.abs(Math.sin((lt - T) * 10)) * 0.1 * Math.exp(-(lt - T) * 4) : 0); ch.armL.rotation.z = 0.35; ch.armR.rotation.z = -0.35; ch.armL.rotation.x = ch.armR.rotation.x = -0.4;
      P.crowd.forEach((c, i) => { c.g.position.y = Math.abs(Math.sin(lt * 6 + i)) * 0.15; });
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.2, p), lerp(4.6, 4.2, p), lerp(11.0, 9.6, p), 0, 2.6, -0.4, lt > T && lt < T + 0.4 ? 0.1 : 0, lt); };
  },
  // 49.6-52.2 the officer, deadpan: "You have the right to remain awake."
  rightsCU(S) {
    pressConf(S, { noCrowd: true }); const ch = clockAt(S, 1.2, -0.4, -0.3, { chief: true, col: '#dc2626', s: 1.2, expr: 'flat' }); ch.g.position.y = 0.5; const o = clockAt(S, -1.1, 0.6, 0.3, { col: CLOCKC[0], s: 0.85, expr: 'flat', spk: 'k' }); const k = cuffs(); k.scale.setScalar(1.6); k.position.set(1.0, 2.3, 0.45); S.scene.add(k); ch.armL.rotation.z = 0.35; ch.armR.rotation.z = -0.35; ch.armL.rotation.x = ch.armR.rotation.x = -0.4;
    post = (lt) => zzz(...proj(2.3, 4.6, -0.4).slice(0, 2), lt, 0.2);
    return (lt, d) => { o.setExpr('flat'); o.armR.rotation.z = 0.6; o.armR.rotation.x = -0.6 + Math.sin(lt * 3) * 0.1; o.head.rotation.y = Math.sin(lt * 1.2) * 0.04; ch.setExpr('sleep'); ch.head.rotation.z = Math.sin(lt * 1.1) * 0.05; ch.head.rotation.x = 0.1;
      const p = ease(clamp(lt / d)); look(lerp(-0.6, -0.3, p), 3.3, lerp(9.6, 8.8, p), 0.1, 2.6, 0.0); };
  },
  // 52.2-55.2 two officers carry the snoring chief to the police van
  carryAway(S) {
    sidewalk(S); town(S, { rows: [[-14, 7]], minF: 1, maxF: 2, seed: 15, spacing: 9 }); const v = van(S, 5.5, 5.2); const ch = alarmClock({ chief: true, col: '#dc2626', s: 1.0, expr: 'flat' }); S.scene.add(ch.g); ch.g.rotation.z = Math.PI / 2; const os = [0, 1].map(i => clockAt(S, 0, 1.4, Math.PI / 2, { col: CLOCKC[i], s: 0.8, expr: 'flat' }));
    post = (lt) => { zzz(...proj(ch.g.position.x + 0.2, ch.g.position.y + 1.4, 1.4).slice(0, 2), lt, 0); };
    return (lt, d) => { sirenFlash(v, lt); const x = -6 + lt * 2.2; os[0].g.position.x = x - 1.4; os[1].g.position.x = x + 1.4; os.forEach((o, i) => { o.walk(lt + i * 0.4, 0.5); o.armL.rotation.z = -2.6; o.armR.rotation.z = 2.6; o.setExpr('flat'); }); ch.g.position.set(x + 1.0, 3.25 + Math.abs(Math.sin(lt * 11)) * 0.06, 1.4); ch.setExpr('sleep'); ch.ring(lt * 0.3, false);
      const p = ease(clamp(lt / d)); look(lerp(-4, -0.5, p), lerp(4.5, 4.2, p), 13.5, lerp(-3, -0.5, p), 2.6, 1.4); };
  },
  // 55.2-58.4 reporter, van pulling away behind him, silently lowers his mic
  reporterLower(S) {
    sidewalk(S); town(S, { rows: [[-14, 7]], minF: 1, maxF: 2, seed: 15, spacing: 9 }); const v = van(S, -3, -1.6); const r = reporter(0.3, 2.2, 0.05); S.scene.add(r.g); r.spk = null; const T = 0.7;
    return (lt, d) => { sirenFlash(v, lt); v.g.position.x = -2 + Math.pow(Math.max(0, lt - 0.3), 2) * 2.0;
      const k = easeOut(clamp((lt - T) / 1.3)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > T ? lerp(0, 0.12, ease(clamp((lt - T) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.4, p), 3.5, lerp(10.5, 9.0, p), 0.3, 3.0, 1.8); };
  },
  endCardShot,
};
function bubbleTxt(x, y, text, lt, t0, o = {}) { if (lt < t0) return; const s = back(clamp((lt - t0) / 0.25)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? -0.05); const fs = o.size || 56; ctx.font = `900 ${fs}px Cap`; const w = ctx.measureText(text).width + fs; const h = fs * 1.6; ctx.fillStyle = o.bg || '#fde047'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.fg || '#111'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); ctx.restore(); }
const PLAN = [
  ['townWide', 0, { sky: '#ffc89a' }], ['bedArrest', 1.9, { noGround: true }], ['perpWalk', 3.9, { sky: '#ffd6a5' }], ['witnessShout', 5.5, { sky: '#ffd6a5' }],
  ['snooze', 7.9, { noGround: true }], ['ticketWrite', 10.5, { noGround: true }], ['studentCU', 12.6, { noGround: true }], ['reporterDay', 14.0],
  ['storeExt', 17.0], ['storeRaid', 19.0, { noGround: true }], ['handsCU', 20.4, { noGround: true }], ['handsUp', 22.0, { noGround: true }], ['witnessStare', 23.4, { noGround: true }], ['mattressPerp', 25.2],
  ['officeWide', 26.4, { noGround: true }], ['mayorPeek', 28.7, { noGround: true }], ['copPeek', 30.8, { noGround: true }],
  ['reporterFollow', 32.3, { sky: '#ffcf9e' }], ['reporterCam', 33.7, { sky: '#ffcf9e' }],
  ['pressWide', 36.0], ['chiefYawn', 38.3], ['reveal', 41.0], ['holdReact', 43.0], ['officersLook', 44.6], ['tackle', 46.6], ['rightsCU', 49.6],
  ['carryAway', 52.2, { sky: '#ffb38a' }], ['reporterLower', 55.2, { sky: '#ffb38a' }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['ALARM', 'CLOCKS', 'ARREST', 'OVERSLEEPS.', 'WHY.', 'HUZZ', 'HUZZ!', 'SEVEN', 'SNOOZE.', 'TICKET.', 'SNOOZING', 'FIRST', 'DEGREE.', 'NORMAL', 'SQUAD', 'MATTRESS', 'STORE.', 'HANDS', 'SEE', 'THEM!', 'HAND!', 'MAYOR', 'BLANKET.', "I'M", 'AWAKE!', 'EXPLANATION.', 'CHIEF', 'CLOCK', 'PRESS', 'CONFERENCE.', 'FIVE', 'MORE', 'MINUTES,', 'PLEASE.', 'OWN', 'OFFICERS', 'ARRESTED', 'SPOT.', 'RIGHT', 'AWAKE.']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], k: ['CLOCK COP', '#93c5fd'], m: ['MAYOR', '#fcd34d'], c: ['CLOCK CHIEF', '#fca5a5'] };
