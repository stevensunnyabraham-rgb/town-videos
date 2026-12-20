
// ================= Episode 40: The vending machine is a billionaire =================
const vScreenCache = {};
function vScreen(expr, open, text) {
  const k = expr + open + (text || ''); if (vScreenCache[k]) return vScreenCache[k];
  const t = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#0f172a'; g.fillRect(0, 0, w, h); g.fillStyle = text === 'DENIED' ? '#ef4444' : '#22d3ee'; const px = (x, y, s = 10) => g.fillRect(x, y, s, s);
    if (text) { g.font = '900 54px Cap'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 128, 66); return; }
    const eye = (cx) => { if (expr === 'flat' || expr === 'smug') { for (let i = -2; i <= 2; i++) px(cx + i * 10, 50); } else if (expr === 'shock') { for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (Math.abs(i) === 2 || Math.abs(j) === 2) px(cx + i * 10, 45 + j * 10); } else { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) px(cx + i * 10, 45 + j * 10); } };
    eye(80); eye(176);
    if (expr === 'smug') { px(60, 30); px(70, 34); px(176, 30); px(186, 34); }
    if (open) { for (let i = -3; i <= 3; i++) px(128 + i * 10 - 5, 92); for (let i = -2; i <= 2; i++) px(128 + i * 10 - 5, 102); }
    else if (expr === 'smile' || expr === 'smug') { px(98, 90); for (let i = -2; i <= 2; i++) px(123 + i * 10, 100); px(148, 90); }
    else { for (let i = -2; i <= 2; i++) px(123 + i * 10, 96); }
  }); t.magFilter = THREE.NearestFilter; vScreenCache[k] = t; return t;
}
function vendo(o = {}) {
  const g = new THREE.Group(); const red = lam('#dc2626'); const cur = { e: o.expr || 'smug', open: false, text: null };
  const b = box(2.4, 4.2, 1.6, red); b.position.y = 2.1; g.add(b);
  const glass = box(1.6, 2.0, 0.08, lam('#1e293b'), false, 0.03); glass.position.set(-0.3, 2.1, 0.82); g.add(glass);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const sn = box(0.28, 0.4, 0.3, lam(PRODUCTS[(r * 4 + c) % 8]), false, 0.015); sn.position.set(-0.85 + c * 0.37, 1.4 + r * 0.6, 0.95); g.add(sn); }
  const sm = new THREE.MeshBasicMaterial({ map: vScreen(cur.e, false) }); const scr = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.9), sm); scr.position.set(0, 3.6, 0.86); g.add(scr); const sf = box(2.15, 1.0, 0.05, lam('#111'), false, 0.02); sf.position.set(0, 3.6, 0.81); g.add(sf);
  const slot = box(0.3, 0.5, 0.08, lam('#facc15', { emissive: '#4a3500' }), false, 0.02); slot.position.set(0.85, 2.5, 0.83); g.add(slot); const kp = box(0.36, 0.5, 0.06, lam('#334155'), false, 0.02); kp.position.set(0.85, 2.0, 0.82); g.add(kp);
  const tray = box(1.6, 0.4, 0.2, lam('#111'), false, 0.02); tray.position.set(-0.3, 0.6, 0.82); g.add(tray);
  const top = box(2.5, 0.3, 1.7, lam('#b91c1c'), false, 0.03); top.position.y = 4.3; g.add(top); const lg = labelBox(2.0, 0.5, 0.05, ['$NACKS'], '#facc15', '#b91c1c', 110); lg.position.set(0, 4.3, 0.87); g.add(lg);
  const paper = box(0.9, 0.04, 1, lam('#f8fafc'), false, 0.01); paper.position.set(0.85, 1.5, 0.84); paper.visible = false; g.add(paper);
  if (o.tie) { const t = box(0.3, 1.2, 0.06, lam('#facc15'), false, 0.02); t.position.set(0, 1.0, 0.85); g.add(t); }
  if (o.scale) g.scale.setScalar(o.scale);
  const api = { g, paper, spk: o.spk || null, head: { rotation: {} },
    setExpr(e) { cur.e = e; cur.text = null; sm.map = vScreen(e, cur.open); sm.needsUpdate = true; }, setText(t) { cur.text = t; sm.map = vScreen(cur.e, false, t); sm.needsUpdate = true; },
    setMouth(op) { if (op === cur.open || cur.text) return; cur.open = op; sm.map = vScreen(cur.e, op); sm.needsUpdate = true; } };
  CHARS.push(api); return api;
}
function coinRain(lt, t0 = 0, n = 30) { if (lt < t0) return; ctx.save(); for (let i = 0; i < n; i++) { const x = (i * 173) % W; const y = ((lt - t0) * (500 + (i % 5) * 80) + i * 61) % (H + 100) - 60; ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#111'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(x, y, 26 * Math.abs(Math.cos(lt * 6 + i)) + 4, 26, 0, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function coinPile(S, x, z, n = 60, s = 1, y0 = 0) { const r = rng(n); const m = lam('#facc15', { emissive: '#4a3500' }); for (let i = 0; i < n; i++) { const c = mesh(new THREE.CylinderGeometry(0.3 * s, 0.3 * s, 0.08 * s, 10), m, 0.015); const a = r() * 6.28, d = r() * 2.4 * s; c.position.set(x + Math.cos(a) * d, y0 + (2.6 - d) * s * 0.6 * r() + 0.05, z + Math.sin(a) * d); c.rotation.set(r() * 3, r() * 3, 0); S.scene.add(c); } }
function student(o = {}) { const c = makeChar({ shirt: '#f97316', pants: '#1e3a8a', hair: '#111', skin: '#c68642', expr: 'neutral', spk: null, cap: '#2563eb', ...o }); const bp = box(0.9, 1.0, 0.4, lam('#16a34a'), true, 0.04); bp.position.set(0, 1.8, -0.5); c.g.add(bp); return c; }
function businessman(o = {}) { const c = makeChar({ shirt: '#f8fafc', jacket: '#334155', tie: '#dc2626', pants: '#334155', hair: '#a16207', skin: '#f1c27d', expr: 'worried', spk: 'x', ...o }); const br = box(0.9, 0.7, 0.25, lam('#78350f'), false, 0.03); br.position.set(0, -1.4, 0.2); c.armL.add(br); return c; }
function seminarSet(S) { room(S, 22, 18, 8, '#1e1b4b', '#4c1d95', { light: 22, ceil: '#1e1b4b' }); const st = box(10, 1.0, 4, lam('#7c3aed')); st.position.set(0, 0.5, -6); S.scene.add(st);
  const ch = canvasTex(1024, 576, (g, w, h) => { g.fillStyle = '#f8fafc'; g.fillRect(0, 0, w, h); g.strokeStyle = '#22c55e'; g.lineWidth = 22; g.beginPath(); g.moveTo(80, 480); g.lineTo(300, 400); g.lineTo(480, 430); g.lineTo(700, 220); g.lineTo(940, 80); g.stroke(); g.fillStyle = '#111'; g.font = '900 80px Cap'; g.fillText('MY CHANGE', 60, 110); g.fillStyle = '#16a34a'; g.font = '900 64px Cap'; g.fillText('+999%', 690, 380); });
  const scr = new THREE.Mesh(new THREE.BoxGeometry(10, 5.6, 0.2), [lam('#111'), lam('#111'), lam('#111'), lam('#111'), new THREE.MeshBasicMaterial({ map: ch }), lam('#111')]); addOutline(scr, 0.1); scr.position.set(0, 4.6, -8.8); S.scene.add(scr);
  const seats = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const p = folk(r * 6 + c, { expr: 'neutral' }); p.g.position.set(-6.5 + c * 2.6, 0.1, 1.5 + r * 2.4); p.g.rotation.y = Math.PI; seat(p, 0.0); S.scene.add(p.g); const sc = box(1.4, 0.2, 1.2, lam('#dc2626')); sc.position.set(p.g.position.x, 1.0, p.g.position.z + 0.2); S.scene.add(sc); seats.push(p); } return { seats }; }
function marina(S) { S.scene.background.set('#7dd3fc'); S.scene.fog.color.set('#7dd3fc'); const w = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), lam('#0ea5e9')); w.rotation.x = -Math.PI / 2; S.scene.add(w); const dock = box(30, 0.6, 4, lam('#a16207')); dock.position.set(0, 0.5, 8); S.scene.add(dock);
  [-3.2, 3.2].forEach(x => { const p = box(1.6, 7, 1.6, lam('#e5e7eb')); p.position.set(x, 3.5, -10); S.scene.add(p); }); const arch = box(8, 1.2, 1.6, lam('#e5e7eb')); arch.position.set(0, 7.5, -10); S.scene.add(arch); const sg = labelBox(5, 1.0, 0.1, ['MARINA'], '#1d4ed8', '#fff', 110); sg.position.set(0, 7.5, -9.1); S.scene.add(sg);
  for (let i = 0; i < 6; i++) { const b = box(1.5, 0.8, 4, lam(['#f8fafc', '#fde68a', '#bae6fd'][i % 3])); b.position.set(-12 + i * 5, 0.3, -2); S.scene.add(b); } town(S, { rows: [[-40, 8]], minF: 2, maxF: 3, seed: 30, spacing: 10 }); }
function yacht(S) { const g = new THREE.Group(); const hull = box(9, 2, 4, lam('#f8fafc')); hull.position.y = 1; g.add(hull); const bow = mesh(new THREE.ConeGeometry(2.0, 3, 4), lam('#f8fafc'), 0.06); bow.rotation.z = -Math.PI / 2; bow.rotation.x = Math.PI / 4; bow.position.set(5.8, 1, 0); bow.scale.set(1, 1, 1); g.add(bow); const cab = box(5, 1.8, 3.2, lam('#e5e7eb')); cab.position.set(-0.6, 2.9, 0); g.add(cab); for (let i = 0; i < 4; i++) { const wi = box(0.8, 0.6, 0.05, lam('#38bdf8'), false, 0.02); wi.position.set(-2.4 + i * 1.2, 3.0, 1.62); g.add(wi); } const st = box(1.6, 0.3, 4.05, lam('#dc2626'), false, 0); st.position.set(0, 1.4, 0); g.add(st); const nm = labelBox(3, 0.6, 0.05, ['CHANGE'], '#f8fafc', '#b91c1c', 110); nm.position.set(-1, 1.0, 2.04); g.add(nm); S.scene.add(g); return g; }
// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    street(S, 10); const v = vendo({ spk: null }); v.g.position.set(1, 0, 0.2); S.scene.add(v.g); const ps = peds(S, 3, 1, -10);
    post = (lt) => { sparkleAt([[1.9, 2.6, 1.1], [0, 4.3, 1.1]], lt, 0.6); };
    return (lt, d) => { walkPeds(ps, lt, 1.2); const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6, 4.4, p), lerp(28, 16, p), 0.5, 2.6, 1); };
  },
  machinePush(S) {
    street(S, 10); const v = vendo({ spk: null, expr: 'neutral' }); v.g.position.set(0, 0, 0.2); S.scene.add(v.g);
    return (lt, d) => { v.setExpr(lt < 0.9 ? 'neutral' : lt < 1.4 ? 'shock' : 'smug'); const p = easeOut(clamp(lt / 1.3)); look(lerp(0.6, 0.2, p), lerp(3, 3.8, p), lerp(14, 4.6, p), 0, 3.4, 0.2); };
  },
  peopleLook(S) {
    street(S, 10); const v = vendo({ spk: null }); v.g.position.set(0, 0, -1.2); S.scene.add(v.g); const cs = [[-2.8, 'shock', 0], [2.8, 'confused', 4]].map(([x, e, i]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 1.6); c.g.rotation.y = x < 0 ? 0.6 : -0.6; S.scene.add(c.g); return c; });
    return (lt, d) => { cs.forEach((c, i) => { c.armL.rotation.z = -0.4 - Math.sin(lt * 9 + i) * 0.2; }); v.setExpr(Math.floor(lt * 2) % 2 ? 'smug' : 'smile'); const p = ease(clamp(lt / d)); look(lerp(0.6, -0.4, p), 3.6, lerp(11, 9.6, p), 0, 2.8, 0.4); };
  },
  witnessShout(S) {
    street(S, 10); const v = vendo({ spk: null }); v.g.position.set(-2.4, 0, -0.6); v.g.rotation.y = 0.4; S.scene.add(v.g); const w = WIT(); w.g.position.set(0.8, 0, 1.6); S.scene.add(w.g); const T = 0.4;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.8, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { if (lt < T) w.setExpr('flat'); else { w.setExpr('angry'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.6, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.4, 3.1, 1.4, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  studentWide(S) {
    hallSet(S); const v = vendo({ spk: null }); v.g.position.set(4.4, 0.1, -4.4); v.g.rotation.y = -0.3; S.scene.add(v.g); const s = student(); s.g.position.set(2.8, 0.1, -2.6); s.g.rotation.y = 2.4; S.scene.add(s.g);
    return (lt, d) => { s.armR.rotation.x = lt > 0.8 && lt < 1.5 ? -1.6 : -0.2; s.setExpr(lt > 1.6 ? 'confused' : 'smile'); v.paper.visible = lt > 1.5; v.paper.scale.z = clamp((lt - 1.5) * 2) * 1.5 + 0.01; v.paper.position.z = 0.84 + v.paper.scale.z * 0.5;
      const p = ease(clamp(lt / d)); look(lerp(-1, 1.5, p), 4.4, lerp(7.5, 5.5, p), 3.4, 2.6, -4); };
  },
  machineCU(S) {
    hallSet(S); const v = vendo({ spk: 'v', expr: 'smug' }); v.g.position.set(0, 0.1, -4.0); S.scene.add(v.g);
    return (lt, d) => { v.paper.visible = true; v.paper.scale.z = 0.4 + clamp(lt / d) * 2; v.paper.position.z = 0.84 + v.paper.scale.z * 0.5; const p = ease(clamp(lt / d)); look(lerp(0.8, 0.3, p), 3.6, lerp(1.2, 0.6, p), 0, 3.2, -4.0); };
  },
  studentReceipt(S) {
    hallSet(S); const s = student(); s.g.position.set(0, 0.1, -2.6); S.scene.add(s.g); const rc = labelBox(0.9, 1.8, 0.03, ['BUDGET', 'RENT', 'FOOD', 'CHIPS: 0'], '#f8fafc', '#111', 44); rc.position.set(0, -1.6, 0.3); rc.rotation.x = 1.3; s.armR.add(rc);
    return (lt, d) => { s.armR.rotation.x = -1.4; s.setExpr(lt > 0.5 ? 'shock' : 'confused'); s.head.rotation.x = 0.25; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.4, lerp(2.8, 2.2, p), 0, 2.6, -2.6); };
  },
  reporterHall(S) {
    hallSet(S); const v = vendo({ spk: null }); v.g.position.set(-3.6, 0.1, -4.6); v.g.rotation.y = 0.3; S.scene.add(v.g); const r = reporter(0.6, -1.6, -0.05); S.scene.add(r.g);
    post = (lt) => { if (lt < 0.3) star(...proj(1.5, 3.1, -0.8).slice(0, 2), 70, 1); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 3.6, lerp(5.0, 3.8, p), 0, 3.0, -2.4); };
  },
  lobbyBiz(S) {
    room(S, 14, 12, 7, '#e2e8f0', '#64748b', { light: 22 }); const v = vendo({ spk: null, expr: 'flat' }); v.g.position.set(1.8, 0.1, -4.4); S.scene.add(v.g); const b = businessman({ spk: null }); b.g.position.set(-0.6, 0.1, -2.4); b.g.rotation.y = 0.9; S.scene.add(b.g); const pl = box(0.8, 1.2, 0.8, lam('#16a34a')); pl.position.set(-5, 0.7, -4.6); S.scene.add(pl);
    return (lt, d) => { b.armR.rotation.x = -1.6 + Math.sin(lt * 4) * 0.2; b.setExpr('worried'); const p = ease(clamp(lt / d)); look(lerp(-3, -1.5, p), 3.8, lerp(6, 5, p), 0.6, 2.6, -3.4); };
  },
  bizCU(S) {
    room(S, 14, 12, 7, '#e2e8f0', '#64748b', { light: 22 }); const b = businessman(); b.g.position.set(0, 0.1, -2.4); S.scene.add(b.g);
    post = (lt) => sweat(lt, 0.4, 3.9, -2.1, 0.3);
    return (lt, d) => { b.armR.rotation.x = -2.0 + Math.sin(lt * 7) * 0.2; b.armR.rotation.z = 0.4; b.setExpr('worried'); b.g.position.y = 0.1 + Math.abs(Math.sin(lt * 6)) * 0.05; const p = ease(clamp(lt / d)); look(lerp(0.5, 0.2, p), 3.3, lerp(1.2, 0.6, p), 0, 3.0, -2.4); };
  },
  deniedCU(S) {
    room(S, 14, 12, 7, '#e2e8f0', '#64748b', { light: 22 }); const v = vendo({ spk: null }); v.g.position.set(0, 0.1, -4.0); S.scene.add(v.g);
    post = (lt) => { if (lt > 0.3) bigX(W / 2, 560, lt, 0.3); };
    return (lt, d) => { v.setText(lt > 0.2 ? 'DENIED' : null); if (lt <= 0.2) v.setExpr('flat'); const p = ease(clamp(lt / d)); look(0, 3.8, lerp(1.6, 1.0, p), 0, 3.5, -4.0, lt > 0.3 && lt < 0.5 ? 0.04 : 0, lt); };
  },
  witnessStare(S) {
    street(S, 10); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g); const v = vendo({ spk: null }); v.g.position.set(2.6, 0, -1.0); v.g.rotation.y = -0.4; S.scene.add(v.g);
    return (lt, d) => { w.setExpr(lt < 0.5 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(8.6, 7.4, p), -0.2, 3.0, 1.6); };
  },
  seminarWide(S) {
    const Sm = seminarSet(S); const v = vendo({ spk: null, tie: true }); v.g.position.set(-2.5, 1.0, -6); S.scene.add(v.g);
    post = (lt) => flashes(lt, [[-4, 3, 4], [3, 3, 5]], 1.5);
    return (lt, d) => { Sm.seats.forEach((p, i) => p.head.rotation.y = Math.sin(lt + i) * 0.1); const p = ease(clamp(lt / d)); look(lerp(-4, 3, p), 6.0, 14, 0, 3.0, -4); };
  },
  machineStage(S) {
    seminarSet(S); const v = vendo({ spk: 'v', tie: true, expr: 'smug' }); v.g.position.set(-1.0, 1.0, -6); v.g.rotation.y = 0.2; S.scene.add(v.g);
    return (lt, d) => { const p = ease(clamp(lt / d)); look(lerp(1.4, 0.6, p), 4.6, lerp(-1.2, -1.8, p), -1.0, 4.4, -6); };
  },
  crowdNotes(S) {
    const Sm = seminarSet(S); Sm.seats.forEach(p => { const nb = box(0.5, 0.06, 0.4, lam('#f8fafc'), false, 0.02); nb.position.set(0, -1.25, 0.4); p.armR.add(nb); p.armR.rotation.x = -1.0; p.setExpr('smile'); });
    return (lt, d) => { Sm.seats.forEach((p, i) => { p.head.rotation.x = 0.3 + Math.sin(lt * 6 + i) * 0.08; p.armL.rotation.x = -1.0 + Math.sin(lt * 14 + i) * 0.15; }); const p = ease(clamp(lt / d)); look(lerp(-5, -2, p), 3.4, lerp(-2.8, -2.4, p), 0, 2.0, 4); };
  },
  reporterFollow(S) {
    seminarSet(S); const r = reporter(7.5, 2.0, -0.5); S.scene.add(r.g);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.set(lerp(9, 6.8, k), 0.1, 3.0); r.g.rotation.y = lerp(-1.4, -0.6, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.setExpr('flat');
      const p = ease(k); look(lerp(12, 9.5, p), 3.8, lerp(12.5, 11.5, p), lerp(9, 7, p), 3.2, 3.0); };
  },
  reporterCam(S) {
    seminarSet(S); const r = reporter(8.0, 2.4, -0.3); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); const z = lerp(8.6, 6.0, ease(clamp(lt / d))); look(7.0, 3.4, z, 7.8, 3.2, 2.4); };
  },
  vaultReveal(S) {
    seminarSet(S); const v = vendo({ spk: null, tie: true, expr: 'smug' }); v.g.position.set(-3.4, 1.0, -6); v.g.rotation.y = 0.3; S.scene.add(v.g); const pile = new THREE.Group(); S.scene.add(pile); coinPile(S, 1.8, -6, 120, 1.0, 1.0);
    post = (lt) => { glowRays(...proj(1.8, 2.2, -6).slice(0, 2), 0.7); sparkleAt([[1, 2.6, -5.6], [2.6, 2.2, -5.4], [1.8, 3.0, -5.8]], lt); };
    return (lt, d) => { const p = ease(clamp(lt / d)); look(lerp(-1, 0.5, p), lerp(5.5, 6.5, p), lerp(-0.6, -1.4, p), 0, 2.2, -6); };
  },
  machineCU2(S) {
    seminarSet(S); const v = vendo({ spk: 'v', tie: true, expr: 'flat' }); v.g.position.set(-1.0, 1.0, -6); S.scene.add(v.g); coinPile(S, 2.4, -6.2, 60, 0.8, 1.0);
    return (lt, d) => { const p = ease(clamp(lt / d)); look(lerp(0.0, -0.6, p), 4.6, lerp(-1.4, -2.0, p), -1.0, 4.4, -6); };
  },
  holdReact(S) {
    seminarSet(S); const r = reporter(7.1, 3.0, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(9.0, 0.1, 3.0); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => vignette(0.3);
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(8.05, 3.0, lerp(8.4, 8.1, lt / d), 8.05, 2.9, 3.0); };
  },
  yachtShot(S) {
    marina(S); const Y = yacht(S); const v = vendo({ spk: null, expr: 'smile', scale: 0.6 }); Y.add(v.g); v.g.position.set(1.0, 3.8, 0); v.g.rotation.y = -Math.PI / 2;
    post = (lt) => sparkleAt([[2.6, 6, 2], [0, 5, 2]], lt, 0.8);
    return (lt, d) => { Y.position.set(0, Math.sin(lt * 1.6) * 0.15, lerp(4, 0, clamp(lt / d))); Y.rotation.y = Math.PI / 2; Y.rotation.z = Math.sin(lt * 1.3) * 0.03; const p = ease(clamp(lt / d)); look(lerp(14, 10, p), 6, lerp(10, 12, p), 0, 2.4, 0); };
  },
  gateStuck(S) {
    marina(S); const Y = yacht(S); const v = vendo({ spk: null, expr: 'shock', scale: 0.6 }); Y.add(v.g); v.g.position.set(1.0, 3.8, 0); v.g.rotation.y = -Math.PI / 2; Y.rotation.y = Math.PI / 2;
    post = (lt) => { [0.5, 1.2, 1.9].forEach(t => { if (lt > t && lt < t + 0.3) star(...proj(0, 2, -8.4).slice(0, 2), 90, 1); }); };
    return (lt, d) => { const bump = [0.5, 1.2, 1.9].reduce((a, t) => a + (lt > t ? Math.exp(-(lt - t) * 6) * 0.6 : 0), 0); Y.position.set(0, Math.sin(lt * 1.6) * 0.15, -5.4 + bump); Y.rotation.z = Math.sin(lt * 9) * 0.03 * bump; look(9, 7, 6, 0, 2.6, -7, bump > 0.3 ? 0.05 : 0, lt); };
  },
  machineCU3(S) {
    marina(S); const Y = yacht(S); Y.rotation.y = Math.PI / 2; Y.position.set(0, 0, -5.4); const v = vendo({ spk: 'v', expr: 'flat', scale: 0.6 }); Y.add(v.g); v.g.position.set(1.0, 3.8, 0); v.g.rotation.y = -Math.PI / 2; v.g.rotation.y = -Math.PI / 2 + 0.3;
    return (lt, d) => { Y.position.y = Math.sin(lt * 1.6) * 0.1; const p = ease(clamp(lt / d)); look(lerp(1.6, 1.0, p), 5.8, lerp(-2.0, -2.6, p), 0, 5.4, -6.4); };
  },
  coinsSpill(S) {
    marina(S); const Y = yacht(S); Y.rotation.y = Math.PI / 2; Y.position.set(0, 0, -5.4); const cs = Array.from({ length: 24 }, (_, i) => { const c = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 10), lam('#facc15', { emissive: '#4a3500' }), 0.015); S.scene.add(c); c.v = [(i % 6 - 2.5) * 0.9, 4 + (i % 4), 2 + (i % 3)]; return c; });
    post = (lt) => coinRain(lt, 0.2, 20);
    return (lt, d) => { Y.rotation.x = Math.sin(lt * 4) * 0.05; cs.forEach((c, i) => { const t = lt; c.position.set(c.v[0] * t, Math.max(0.1, 3 + c.v[1] * t - 6 * t * t), -5.4 + c.v[2] * t); c.rotation.set(t * 6 + i, t * 3, 0); }); look(6, 4, 9, 0, 2.4, -4); };
  },
  reporterLower(S) {
    marina(S); const r = reporter(0.2, 7.6, 0.05); r.g.position.y = 0.8; S.scene.add(r.g); const Y = yacht(S); Y.rotation.y = Math.PI / 2; Y.position.set(0, 0, -6.0); const v = vendo({ spk: null, expr: 'flat', scale: 0.6 }); Y.add(v.g); v.g.position.set(1.0, 3.8, 0); v.g.rotation.y = -Math.PI / 2;
    return (lt, d) => { Y.position.y = Math.sin(lt * 1.6) * 0.1; const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 4.2, lerp(15.5, 14.5, p), 0.2, 3.4, 4); };
  },
  endCardShot,
};
function bigX(x, y, lt, t0) { if (lt < t0) return; const s = back(clamp((lt - t0) / 0.25)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.strokeStyle = '#111'; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(-90, -90); ctx.lineTo(90, 90); ctx.moveTo(90, -90); ctx.lineTo(-90, 90); ctx.stroke(); ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 28; ctx.stroke(); ctx.restore(); }
const PLAN = [
  ['townWide', 0], ['machinePush', 2.1], ['peopleLook', 4.3], ['witnessShout', 6.1],
  ['studentWide', 8.2, { noGround: true }], ['machineCU', 11.6, { noGround: true }], ['studentReceipt', 13.6, { noGround: true }], ['reporterHall', 14.8, { noGround: true }],
  ['lobbyBiz', 17.4, { noGround: true }], ['bizCU', 19.9, { noGround: true }], ['deniedCU', 22.6, { noGround: true }], ['witnessStare', 24.1],
  ['seminarWide', 26.9, { noGround: true }], ['machineStage', 30.7, { noGround: true }], ['crowdNotes', 33.4, { noGround: true }], ['reporterFollow', 34.2, { noGround: true }], ['reporterCam', 35.0, { noGround: true }],
  ['vaultReveal', 38.8, { noGround: true }], ['machineCU2', 42.9, { noGround: true }], ['holdReact', 46.4, { noGround: true }],
  ['yachtShot', 47.8, { noGround: true }], ['gateStuck', 49.7, { noGround: true }], ['machineCU3', 51.2, { noGround: true }], ['coinsSpill', 53.6, { noGround: true }], ['reporterLower', 55.4, { noGround: true }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['VENDING', 'MACHINE', 'FINANCIAL', 'LECTURES', 'WHY', 'NEGATIVE', 'AURA', 'CHIPS', 'BUDGET', 'WANT', 'NEED', 'NORMAL', 'SODA', 'LOAN', 'FRIDAY', 'HAND', 'INVESTMENT', 'SEMINAR', 'NEVER', 'EXPLANATION', 'FORTUNE', 'CHANGE', 'NINETY', 'YACHT', 'GATE', 'WIDER']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], v: ['VENDING MACHINE', '#fca5a5'], x: ['BUSINESSMAN', '#cbd5e1'] };
