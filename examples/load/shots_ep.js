
// ================= Episode 34: The town has a loading screen =================
function spinner(x, y, r, lt, a = 1) { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 10; i++) { const an = i / 10 * Math.PI * 2 + lt * 6; const k = ((i / 10) + lt * 0.95) % 1; ctx.fillStyle = `rgba(255,255,255,${0.25 + 0.75 * k})`; ctx.strokeStyle = '#111'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x + Math.cos(an) * r, y + Math.sin(an) * r, r * 0.2, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function loadBar(x, y, w, prog, label) { ctx.save(); const h = 44; ctx.fillStyle = '#111'; ctx.beginPath(); ctx.roundRect(x - w / 2 - 8, y - h / 2 - 8, w + 16, h + 16, 18); ctx.fill(); ctx.fillStyle = '#374151'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 12); ctx.fill(); ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, Math.max(16, w * prog), h, 12); ctx.fill(); if (label) { ctx.font = '900 50px Cap'; ctx.textAlign = 'center'; ctx.lineWidth = 10; ctx.strokeStyle = '#111'; ctx.strokeText(label, x, y - h - 20); ctx.fillStyle = '#fff'; ctx.fillText(label, x, y - h - 20); } ctx.restore(); }
function freezeTint(a = 0.18) { ctx.save(); ctx.fillStyle = `rgba(148,163,184,${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function spinAt(x, y, z, lt, r = 46) { const [sx, sy] = proj(x, y, z); spinner(sx, sy, r, lt); }
function jogger(o = {}) { const c = makeChar({ shirt: '#ef4444', pants: '#111827', hair: '#3b2414', skin: '#e0ac69', expr: 'smile', spk: 'g', ...o }); const hb = box(1.08, 0.16, 1.08, lam('#facc15'), false, 0.02); hb.position.set(0, 1.02, 0); c.head.add(hb); return c; }
function runPose(c, t, amp = 0.9) { const s = Math.sin(t * 11); c.legL.rotation.x = s * amp; c.legR.rotation.x = -s * amp; c.armL.rotation.x = -s * amp; c.armR.rotation.x = s * amp; }
function techGuy(o = {}) { const c = makeChar({ shirt: '#2563eb', pants: '#334155', hair: '#111', skin: '#f1c27d', acc: 'glasses', expr: 'flat', spk: 't', ...o }); const hood = box(1.3, 1.0, 0.4, lam('#1d4ed8'), false, 0.02); hood.position.set(0, 2.55, -0.45); c.g.add(hood); const pk = box(0.8, 0.3, 0.06, lam('#1e40af'), false, 0.02); pk.position.set(0, 1.5, 0.36); c.g.add(pk); return c; }
function makeBus() {
  const g = new THREE.Group(); const b = box(9, 3.2, 2.8, lam('#facc15')); b.position.y = 2.0; g.add(b); const st = box(9.05, 0.3, 2.85, lam('#111'), false, 0); st.position.y = 1.1; g.add(st);
  for (let i = 0; i < 5; i++) { const w = box(1.3, 1.0, 0.06, lam('#bae6fd'), false, 0.02); w.position.set(-3.4 + i * 1.6, 2.6, 1.42); g.add(w); }
  const ws = box(0.08, 1.4, 2.4, lam('#bae6fd'), false, 0.02); ws.position.set(4.52, 2.5, 0); g.add(ws);
  const scr = labelBox(0.08, 0.6, 2.2, ['LOADING...'], '#111', '#f97316', 70); scr.position.set(4.54, 3.4, 0); g.add(scr);
  [-3, 3].forEach(x => [-1.4, 1.4].forEach(z => { const w = mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.4, 12), lam('#111'), 0.03); w.rotation.x = Math.PI / 2; w.position.set(x, 0.6, z); g.add(w); }));
  return g;
}
let LAPTEX = null;
function lapTex(closed = false, ram = 0.998) {
  return canvasTex(640, 400, (g, w, h) => {
    g.fillStyle = '#1e3a8a'; g.fillRect(0, 0, w, h); g.fillStyle = '#cbd5e1'; g.fillRect(0, 0, w, 70);
    const tabs = closed ? ['BAKERY', 'BUS', 'WEATHER'] : ['BAKERY', 'BUS', 'WEATHER', 'MAYOR'];
    tabs.forEach((t, i) => { g.fillStyle = t === 'MAYOR' ? '#fde68a' : '#f8fafc'; g.fillRect(8 + i * 158, 12, 150, 52); g.strokeStyle = '#111'; g.lineWidth = 4; g.strokeRect(8 + i * 158, 12, 150, 52); g.fillStyle = '#111'; g.font = '900 24px Cap'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(t, 18 + i * 158, 39); g.font = '900 26px Cap'; g.fillText('x', 134 + i * 158, 37); });
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 58px Cap'; g.fillText('TOWN.EXE', w / 2, 140);
    g.font = '900 40px Cap'; g.fillText('RAM: ' + (closed ? '3.2' : '3.99') + ' / 4 GB', w / 2, 225);
    g.fillStyle = '#111'; g.fillRect(70, 280, 500, 54); g.fillStyle = closed ? '#facc15' : '#ef4444'; g.fillRect(76, 286, 488 * (closed ? 0.8 : ram), 42);
  });
}
function laptop(closed = false) {
  const g = new THREE.Group(); const base = box(4.2, 0.3, 2.8, lam('#d6d3d1')); base.position.y = 0.15; g.add(base); const kb = box(3.6, 0.04, 1.6, lam('#57534e'), false, 0); kb.position.set(0, 0.32, 0.3); g.add(kb);
  const lid = new THREE.Group(); lid.position.set(0, 0.3, -1.35); lid.rotation.x = -0.2; g.add(lid); const lb = box(4.2, 2.8, 0.22, lam('#d6d3d1')); lb.position.y = 1.4; lid.add(lb);
  const sm = new THREE.MeshBasicMaterial({ map: lapTex(closed) }); const scr = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 2.375), sm); scr.position.set(0, 1.45, 0.12); lid.add(scr);
  const st = labelBox(1.2, 0.3, 0.05, ['TOWN PC'], '#a8a29e', '#111', 60); st.position.set(0, 0.15, 1.42); g.add(st);
  return { g, lid, scr, sm, setClosed(c) { sm.map = lapTex(c); sm.needsUpdate = true; } };
}
function basement(S) {
  room(S, 14, 12, 6, '#64748b', '#334155', { light: 10, ceil: '#475569' });
  const desk = box(6, 0.2, 3, lam('#78350f')); desk.position.set(0, 1.6, -3.6); S.scene.add(desk); [[-2.8, -4.9], [2.8, -4.9], [-2.8, -2.3], [2.8, -2.3]].forEach(([x, z]) => { const l = box(0.18, 1.6, 0.18, lam('#451a03'), false, 0.02); l.position.set(x, 0.8, z); S.scene.add(l); });
  const L = laptop(); L.g.position.set(0, 1.7, -3.7); S.scene.add(L.g);
  for (let i = 0; i < 7; i++) { const c = box(0.12, 0.12, 6, lam(['#ef4444', '#22c55e', '#3b82f6', '#facc15'][i % 4]), false, 0); c.position.set(-3 + i, 0.12, -1.0); c.rotation.y = (i - 3) * 0.12; S.scene.add(c); }
  const sg = labelBox(3.8, 0.9, 0.08, ['DO NOT UNPLUG'], '#fde047', '#b91c1c', 80); sg.position.set(0, 4.6, -5.85); S.scene.add(sg);
  const pl = new THREE.PointLight(0x93c5fd, 14, 12, 1.4); pl.position.set(0, 3.4, -2.4); S.scene.add(pl);
  return L;
}
function bakeryFront(S) { sidewalk(S); town(S, { rows: [[-18, 7]], minF: 2, maxF: 3, seed: 21, spacing: 9 }); const d = shopFront(S, 0, -1.5, '#fde68a', 'dark', { door: '#b45309' }); const sg = labelBox(5, 1.1, 0.12, ['BAKERY'], '#b45309', '#fef3c7', 110); sg.position.set(0, 7.6, -1.4); S.scene.add(sg); return d; }
function crowd(S, n, seed = 3, z0 = 1.2) { const r = rng(seed); return Array.from({ length: n }, (_, i) => { const c = folk(i + seed, { expr: i % 3 ? 'flat' : 'worried' }); c.g.position.set(-4.5 + (i % 5) * 2.2 + (r() - 0.5) * 0.5, 0, z0 + Math.floor(i / 5) * 1.6); c.g.rotation.y = Math.PI + (r() - 0.5) * 0.4; S.scene.add(c.g); return c; }); }
// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    street(S, 9); const ps = [0, 1, 2].map(i => { const c = folk(i + 1, { expr: 'flat' }); c.g.position.set(-5 + i * 5, 0, 2.6); S.scene.add(c.g); return c; });
    post = (lt) => { freezeTint(0.12); ps.forEach(c => spinAt(c.g.position.x, 4.4, 2.6, lt, 34)); };
    return (lt, d) => { ps.forEach((c, i) => { runPose(c, 0.4 + i * 0.5, 0.5); c.g.rotation.y = i - 1; }); const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6, 4.6, p), lerp(24, 17, p), 0, 2.4, 2.6); };
  },
  cornerPush(S) {
    street(S, 9); const c = folk(4, { expr: 'smile' }); c.g.position.set(0, 0.6, 2.4); c.g.rotation.y = 0.5; S.scene.add(c.g); lamp(S, 2.4, 2.8);
    post = (lt) => { if (lt > 0.8) { freezeTint(0.15); spinAt(0, 4.5, 2.4, lt, 52); } };
    return (lt, d) => { if (lt < 0.8) { c.g.position.y = 0.6 + Math.sin(lt * 4) * 0.4; runPose(c, lt, 0.6); } c.armL.rotation.z = -2.4; const p = easeOut(clamp(lt / 1.4)); look(lerp(0.8, 0.4, p), lerp(3.6, 3.0, p), lerp(16, 9, p), 0, 2.6, 2.4); };
  },
  peopleLook(S) {
    street(S, 9); const cs = [[-2.6, 'shock', 0], [0, 'confused', 2], [2.6, 'shock', 4]].map(([x, e, i]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 1.4); c.g.rotation.y = 0.5; S.scene.add(c.g); return c; }); const f = folk(5, { expr: 'smile' }); f.g.position.set(6, 0.6, 3.4); f.g.rotation.y = -0.6; f.armL.rotation.z = -2.4; S.scene.add(f.g);
    post = (lt) => spinAt(6, 4.7, 3.4, lt, 40);
    return (lt, d) => { cs.forEach((c, i) => { c.armL.rotation.z = -0.4 - Math.sin(lt * 9 + i) * 0.2; }); const p = ease(clamp(lt / d)); look(lerp(-1.0, -0.4, p), 3.4, lerp(12, 11, p), 2.0, 2.4, 2.2); };
  },
  witnessShout(S) {
    street(S, 9); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const T = 0.3;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.4, 3.0, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  joggerRun(S) {
    street(S, 9); const j = jogger({ spk: null }); j.g.rotation.y = Math.PI / 2; S.scene.add(j.g); const T = 1.3;
    post = (lt) => { if (lt > T) { freezeTint(0.15); spinAt(j.g.position.x, 4.6, 1.6, lt, 46); } };
    return (lt, d) => { const tt = Math.min(lt, T); j.g.position.set(-5 + tt * 4.2, lt < T ? 0.2 + Math.abs(Math.sin(lt * 11)) * 0.3 : 0.45, 1.6); runPose(j, lt < T ? lt : T, 1.0); j.setExpr(lt < T ? 'smile' : 'flat'); const x = j.g.position.x; look(x + 1.2, 3.4, 10.5, x, 2.4, 1.6); };
  },
  joggerHold(S) {
    street(S, 9); const j = jogger({ spk: null, expr: 'flat' }); j.g.rotation.y = Math.PI / 2; j.g.position.set(0.5, 0.45, 1.6); runPose(j, 1.3, 1.0); S.scene.add(j.g); const pg = folk(2, { expr: 'confused' }); pg.g.position.set(-2.4, 0, 0.6); pg.g.rotation.y = 0.8; S.scene.add(pg.g);
    post = (lt) => { freezeTint(0.15); spinAt(0.5, 4.6, 1.6, lt, 46); const [sx, sy] = proj(0.5, 5.6, 1.6); loadBar(sx, sy, 420, 0.12 + lt * 0.01, 'BUFFERING'); };
    return (lt, d) => { pg.armR.rotation.x = -1.2 + Math.sin(lt * 3) * 0.2; pg.head.rotation.y = Math.sin(lt * 2) * 0.3; const p = ease(clamp(lt / d)); look(lerp(-1, 0, p), 3.6, lerp(12, 10.6, p), -0.4, 2.8, 1.4); };
  },
  joggerCU(S) {
    street(S, 9); const j = jogger(); j.g.rotation.y = 0.2; j.g.position.set(0, 0, 1.6); S.scene.add(j.g);
    return (lt, d) => { const k = easeOut(clamp(lt / 0.5)); j.g.position.y = lerp(0.45, 0, k); runPose(j, 1.3, 1.0 * (1 - k)); j.setExpr('confused'); j.head.rotation.y = Math.sin(lt * 3) * 0.2; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.3, lerp(7.6, 7.0, p), 0, 2.9, 1.6); };
  },
  reporterStreet(S) {
    street(S, 9); const r = reporter(0.4, 1.8, -0.05); S.scene.add(r.g); const f = folk(3, { expr: 'smile' }); f.g.position.set(-4, 0.5, 3.6); f.armL.rotation.z = -2.4; runPose(f, 1.0, 0.8); S.scene.add(f.g);
    post = (lt) => { if (lt < 0.3) star(...proj(1.3, 3.1, 2.6).slice(0, 2), 70, 1); spinAt(-4, 4.9, 3.6, lt, 36); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 3.6, lerp(10.0, 8.4, p), 0.3, 2.9, 1.8); };
  },
  busWide(S) {
    street(S, 9); const b = makeBus(); b.position.set(0, 0, 5.4); S.scene.add(b); const ps = [0, 1, 2].map(i => { const c = folk(i + 2, { expr: 'worried' }); c.g.position.set(-3 + i * 2.4, 0, 2.2); c.g.rotation.y = Math.PI * 0.9; S.scene.add(c.g); return c; });
    post = (lt) => { const [sx, sy] = proj(0, 6.6, 5.4); spinner(sx, sy, 90, lt); };
    return (lt, d) => { ps.forEach((c, i) => c.armL.rotation.x = -0.6 + Math.sin(lt * 2 + i) * 0.1); const p = ease(clamp(lt / d)); look(lerp(-4, -2, p), 5.0, lerp(27, 25, p), 0, 3.4, 4.4); };
  },
  busCU(S) {
    street(S, 9); const b = makeBus(); b.position.set(0, 0, 5.4); b.rotation.y = -Math.PI / 2; S.scene.add(b); const dv = driver({ spk: 'd', expr: 'flat' }); dv.g.position.set(-2.2, 0, 10.8); dv.g.rotation.y = 0.3; S.scene.add(dv.g); const sg = labelBox(1.4, 0.9, 0.06, ['PLEASE', 'WAIT'], '#f8fafc', '#111', 90); sg.position.set(0, -1.3, 0.3); dv.armL.add(sg); dv.armL.rotation.x = -1.3;
    post = (lt) => spinAt(-2.2, 4.6, 10.8, lt, 50);
    return (lt, d) => { dv.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(-1.2, -1.6, p), 3.4, lerp(18.0, 17.2, p), -1.8, 3.0, 10.2); };
  },
  witnessStare(S) {
    street(S, 9); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g); const b = makeBus(); b.position.set(5.2, 0, -0.9); S.scene.add(b);
    post = (lt) => spinAt(5.2, 5.0, -0.9, lt, 50);
    return (lt, d) => { w.setExpr(lt < 0.5 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0; const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(8.6, 7.4, p), -0.2, 3.0, 2.0); };
  },
  bakeryCrowd(S) {
    bakeryFront(S); const cs = crowd(S, 10, 3, 1.4);
    post = (lt) => { const [sx, sy] = proj(0, 4.4, -1.4); loadBar(sx, sy, 480, 0.99, '99%'); spinner(sx, sy - 190, 50, lt); };
    return (lt, d) => { cs.forEach((c, i) => { c.g.position.y = 0; c.head.rotation.y = Math.sin(lt * 1.5 + i) * 0.1; }); const p = ease(clamp(lt / d)); look(lerp(-2, 2, p), 5.6, lerp(17, 15.5, p), 0, 3.4, -0.4); };
  },
  customerCU(S) {
    bakeryFront(S); const c = customer({ spk: 'c', expr: 'angry' }); c.g.position.set(0.4, 0, 2.6); c.g.rotation.y = 0.1; S.scene.add(c.g); const cs = crowd(S, 5, 7, 0.2);
    return (lt, d) => { c.setExpr('angry'); c.armR.rotation.x = -1.6 + Math.sin(lt * 6) * 0.3; c.armR.rotation.z = -0.3; const p = ease(clamp(lt / d)); look(lerp(0.8, 0.5, p), 3.3, lerp(7.6, 7.0, p), 0.4, 3.0, 2.6); };
  },
  reporterFollow(S) {
    bakeryFront(S); const r = reporter(3, 2.6, -0.5); S.scene.add(r.g); const cs = crowd(S, 5, 4, 1.2);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(6.0, 3.4, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat'); const p = ease(k); look(lerp(7.0, 4.6, p), 3.8, lerp(12, 11, p), lerp(4.0, 2.4, p), 3.0, 1.6); };
  },
  reporterCam(S) {
    bakeryFront(S); const r = reporter(0.4, 2.4, 0.0); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); const z = lerp(10.4, 7.2, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 2.4); };
  },
  basementReveal(S) {
    const L = basement(S); const t = techGuy({ spk: null }); S.scene.add(t.g);
    post = (lt) => { if (lt > 2.0) sparkleAt([[0, 4.2, -4.0]], lt, 0.6); };
    return (lt, d) => { const k = ease(clamp(lt / 2.4)); t.g.position.set(lerp(5.0, 2.6, k), 0.1, lerp(2.4, -1.4, k)); t.g.rotation.y = lerp(-0.8, -0.5, k); if (k < 1) t.walk(lt, 0.4); t.setExpr(lt > 2.0 ? 'shock' : 'flat'); const p = ease(clamp(lt / d)); look(lerp(-0.6, 0.0, p), 4.4, lerp(8.6, 7.8, p), 1.8, 2.4, -2.2); };
  },
  techCU(S) {
    const L = basement(S); const t = techGuy(); t.g.position.set(0.2, 0.1, -0.6); t.g.rotation.y = 0; S.scene.add(t.g);
    return (lt, d) => { t.setExpr('flat'); t.armL.rotation.x = lt > 1.0 ? -0.8 : 0; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.2, lerp(4.2, 3.6, p), 0.2, 3.1, -0.6); };
  },
  laptopCU(S) {
    const L = basement(S);
    post = (lt) => vignette(0.35);
    return (lt, d) => { const p = ease(clamp(lt / d)); look(lerp(0.3, 0, p), 4.0, lerp(1.2, 0.6, p), 0, 3.3, -5.0); };
  },
  holdReact(S) {
    basement(S); const r = reporter(-0.9, 1.6, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0.1, 1.6); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => vignette(0.3);
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(7.8, 7.5, lt / d), 0.05, 2.9, 1.6); };
  },
  tabClose(S) {
    const L = basement(S); const T = 1.9; let done = false;
    post = (lt) => { const tx = new THREE.Vector3(-1.9 + (134 + 3 * 158 + 6) / 640 * 3.8, 1.45 + 2.375 / 2 - 37 / 400 * 2.375, 0.13); L.lid.localToWorld(tx); const [ex, ey] = proj(tx.x, tx.y, tx.z); const k = ease(clamp(lt / 1.6)); const cx = lerp(W * 0.3, ex, k), cy = lerp(H * 0.75, ey, k);
      ctx.save(); ctx.translate(cx, cy); const s = lt > T && lt < T + 0.15 ? 0.85 : 1; ctx.scale(s, s); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 80); ctx.lineTo(20, 62); ctx.lineTo(36, 96); ctx.lineTo(50, 90); ctx.lineTo(34, 56); ctx.lineTo(60, 56); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); if (lt > T && lt < T + 0.25) rings(ex, ey, lt, 3, 'rgba(253,224,71,', 3); };
    return (lt, d) => { if (lt > T && !done) { done = true; L.setClosed(true); } const p = ease(clamp(lt / d)); look(lerp(0.6, 1.0, p), 4.1, lerp(0.8, 0.4, p), 0.6, 3.4, -5.0); };
  },
  mayorVanish(S) {
    podiumSet(S); const m = mayor({ spk: null, expr: 'smile' }); m.g.position.set(0, 0.5, -0.6); S.scene.add(m.g); const T = 0.7;
    post = (lt) => { if (lt > T) dust([[0, 2.6, -0.6], [0, 3.4, -0.6], [0, 1.6, -0.6]], lt, T, 1.0); if (lt > T && lt < T + 0.2) impactFlash(lt, T); };
    return (lt, d) => { m.g.visible = lt < T; m.armR.rotation.z = 1.6 + Math.sin(lt * 6) * 0.3; const p = ease(clamp(lt / d)); look(0, 3.8, lerp(9.5, 9.0, p), 0, 2.9, -0.6); };
  },
  techCU2(S) {
    const L = basement(S); L.setClosed(true); const t = techGuy(); t.g.position.set(0.2, 0.1, -0.6); t.g.rotation.y = 0.2; S.scene.add(t.g);
    return (lt, d) => { t.setExpr(lt > 0.6 ? 'nervous' : 'flat'); t.head.rotation.y = lt < 0.6 ? 0.6 * (1 - lt / 0.6) : 0; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.2, lerp(4.0, 3.5, p), 0.2, 3.1, -0.6); };
  },
  reporterLower(S) {
    podiumSet(S); const r = reporter(0.2, 3.6, 0.05); S.scene.add(r.g);
    return (lt, d) => { const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.4, lerp(12.0, 11.0, p), 0.2, 2.6, 2.0); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['cornerPush', 2.1], ['peopleLook', 4.2], ['witnessShout', 5.8],
  ['joggerRun', 8.2], ['joggerHold', 10.8], ['joggerCU', 12.7], ['reporterStreet', 15.0],
  ['busWide', 17.6], ['busCU', 20.8], ['witnessStare', 23.4],
  ['bakeryCrowd', 26.9], ['customerCU', 30.7], ['reporterFollow', 33.2], ['reporterCam', 34.4],
  ['basementReveal', 38.4, { noGround: true }], ['techCU', 42.2, { noGround: true }], ['laptopCU', 45.3, { noGround: true }], ['holdReact', 46.3, { noGround: true }],
  ['tabClose', 47.7, { noGround: true }], ['mayorVanish', 50.0], ['techCU2', 51.6, { noGround: true }], ['reporterLower', 54.4],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['CORNER', 'PAUSES', 'REALITY', 'WHY', 'SKIBIDI', 'PAPERWORK', 'JOGGER', 'FROZE', 'FORTY', 'TUESDAY', 'NORMAL', 'BUS', 'LOADING', 'ICON', 'UPDATING', 'HAND', 'BAKERY', 'CROWD', 'NINETY', 'NINE', 'EXPLANATION', 'TECHNICIAN', 'FOUR', 'GIGABYTES', 'RAM', 'MEMORY', 'TAB', 'MAYOR']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], g: ['JOGGER', '#fca5a5'], d: ['BUS DRIVER', '#7dd3fc'], c: ['CUSTOMER', '#f9a8d4'], t: ['TECHNICIAN', '#93c5fd'] };
