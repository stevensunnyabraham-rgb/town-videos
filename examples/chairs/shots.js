// ================= Episode 51: Chairs refuse to be sat on =================
// ---------- the living chair ----------
function livingChair(o = {}) {
  const arm = !!o.arm; const col = o.col || (arm ? '#b91c1c' : '#c2410c'), dark = o.dark || (arm ? '#facc15' : '#7c2d12');
  let expr = o.expr || 'smug', acc = arm ? 'glasses' : '', open = false;
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const cm = lam(col), dm = lam(dark);
  const fm = new THREE.MeshToonMaterial({ map: faceTex(o.face || (arm ? '#fca5a5' : '#fdba74'), expr, acc), gradientMap: grad });
  const legs = [];
  const head = new THREE.Group(); body.add(head);
  const brows = [];
  if (!arm) {
    const seatB = box(1.3, 0.24, 1.3, cm); seatB.position.y = 1.0; body.add(seatB);
    [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].forEach(([x, z]) => { const L = new THREE.Group(); L.position.set(x, 0.9, z); const l = box(0.2, 0.92, 0.2, dm, true, 0.035); l.position.y = -0.46; L.add(l); body.add(L); legs.push(L); });
    head.position.set(0, 1.1, -0.55);
    [-0.5, 0.5].forEach(x => { const p = box(0.16, 0.5, 0.16, dm, false, 0.03); p.position.set(x, 0.25, 0); head.add(p); });
    const bk = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.2, 0.22), [cm, cm, cm, cm, fm, cm]); bk.castShadow = true; addOutline(bk, 0.05); bk.position.y = 1.05; head.add(bk);
    [-1, 1].forEach(s => { const b = box(0.36, 0.09, 0.06, lam('#3b1d0e'), false, 0.02); b.position.set(s * 0.3, 1.42, 0.13); head.add(b); brows.push(b); });
    head.baseY = 1.42;
  } else {
    const base = box(2.5, 0.85, 2.1, cm); base.position.y = 0.72; body.add(base);
    const cush = box(1.9, 0.32, 1.7, lam('#ef4444')); cush.position.set(0, 1.3, 0.15); body.add(cush);
    [-1, 1].forEach(s => { const a = box(0.5, 0.75, 2.15, cm); a.position.set(s * 1.25, 1.45, 0); body.add(a); const t = box(0.56, 0.12, 2.2, lam('#7f1d1d'), false, 0.03); t.position.set(s * 1.25, 1.86, 0); body.add(t); });
    [[-1.0, -0.8], [1.0, -0.8], [-1.0, 0.8], [1.0, 0.8]].forEach(([x, z]) => { const L = new THREE.Group(); L.position.set(x, 0.32, z); const l = box(0.28, 0.34, 0.28, dm, true, 0.03); l.position.y = -0.15; L.add(l); body.add(L); legs.push(L); });
    head.position.set(0, 1.15, -0.85);
    const bk = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.3, 0.5), [cm, cm, cm, cm, fm, cm]); bk.castShadow = true; addOutline(bk, 0.06); bk.position.y = 1.15; head.add(bk);
    const top = box(2.7, 0.3, 0.6, lam('#7f1d1d')); top.position.y = 2.4; head.add(top);
    [-1, 1].forEach(s => { const b = box(0.62, 0.14, 0.06, lam('#f8fafc'), false, 0.02); b.position.set(s * 0.55, 1.85, 0.27); head.add(b); brows.push(b); });
    const mu = box(1.0, 0.2, 0.06, lam('#f8fafc'), false, 0.02); mu.position.set(0, 0.62, 0.27); head.add(mu);
    [-1, 1].forEach(s => { const t = box(0.3, 0.16, 0.06, lam('#f8fafc'), false, 0.02); t.position.set(s * 0.6, 0.68, 0.27); t.rotation.z = s * 0.5; head.add(t); });
    // buttons on the back cushion
    [[-0.8, 1.9], [0.8, 1.9]].forEach(([x, y]) => { const b = box(0.12, 0.12, 0.05, lam('#facc15'), false, 0.01); b.position.set(x, y + 0.2, 0.27); head.add(b); });
    head.baseY = 1.85;
  }
  if (o.s) g.scale.setScalar(o.s);
  const api = { g, body, head, legs, brows, spk: o.spk === undefined ? null : o.spk,
    setExpr(e) { if (e === expr) return; expr = e; fm.map = faceTex(o.face || (arm ? '#fca5a5' : '#fdba74'), e, acc, false, open); fm.needsUpdate = true; },
    setMouth(op) { if (op === open) return; open = op; fm.map = faceTex(o.face || (arm ? '#fca5a5' : '#fdba74'), expr, acc, false, op); fm.needsUpdate = true; },
    brow(up = 0, tilt = 0) { brows.forEach((b, i) => { const s = i ? 1 : -1; b.position.y = head.baseY + up * 0.14; b.rotation.z = -s * tilt; }); },
    walk(t, amp = 0.55, sp = 14) { legs.forEach((L, i) => { const ph = (i === 0 || i === 3) ? 0 : Math.PI; L.rotation.x = Math.sin(t * sp + ph) * amp; }); body.position.y = Math.abs(Math.sin(t * sp)) * 0.14; body.rotation.z = Math.sin(t * sp) * 0.06; },
    still() { legs.forEach(L => L.rotation.x = 0); body.position.y = 0; body.rotation.z = 0; },
  };
  if (api.spk || o.track) CHARS.push(api);
  return api;
}
const chairAt = (S, x, z, ry = 0, o = {}) => { const c = livingChair(o); c.g.position.set(x, 0, z); c.g.rotation.y = ry; S.scene.add(c.g); return c; };
const CHAIRC = ['#c2410c', '#0f766e', '#7c3aed', '#1d4ed8', '#be185d', '#a16207'];
// ---------- props ----------
function gavel() { const g = new THREE.Group(); const h = box(0.1, 0.7, 0.1, lam('#7c2d12'), false, 0.02); g.add(h); const hd = box(0.5, 0.26, 0.26, lam('#92400e'), false, 0.02); hd.position.y = 0.4; g.add(hd); return g; }
function cake(s = 1) { const g = new THREE.Group(); [[1.1, 0.4, '#fdf2f8'], [0.8, 0.35, '#fbcfe8'], [0.5, 0.3, '#fdf2f8']].reduce((y, [w, h, c]) => { const b = box(w, h, w, lam(c), true, 0.03); b.position.y = y + h / 2; g.add(b); return y + h; }, 0); const tp = box(0.14, 0.3, 0.14, lam('#facc15'), false, 0.02); tp.position.y = 1.2; g.add(tp); g.scale.setScalar(s); return g; }
function cookieMesh(s = 1) { const c = mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.1, 14), lam('#d97706'), 0.03); [[0.12, 0.1], [-0.1, -0.05], [0.0, 0.18], [-0.15, 0.15]].forEach(([x, z]) => { const ch = box(0.08, 0.04, 0.08, lam('#3b1d0e'), false, 0); ch.position.set(x, 0.06, z); c.add(ch); }); c.scale.setScalar(s); return c; }
function lunchbox() { const g = new THREE.Group(); const b = box(0.8, 0.5, 0.45, lam('#38bdf8')); g.add(b); const h = box(0.35, 0.1, 0.1, lam('#111'), false, 0.02); h.position.y = 0.32; g.add(h); return g; }
function bubbleTxt(x, y, text, lt, t0, o = {}) { if (lt < t0) return; const s = back(clamp((lt - t0) / 0.25)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? -0.05); const fs = o.size || 56; ctx.font = `900 ${fs}px Cap`; const w = ctx.measureText(text).width + fs; const h = fs * 1.6; ctx.fillStyle = o.bg || '#fde047'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.fg || '#111'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); ctx.restore(); }
// ---------- cast ----------
function judge(o = {}) { const c = makeChar({ shirt: '#111827', pants: '#111827', coat: '#111827', hair: '#e5e7eb', skin: '#c68642', expr: 'worried', spk: 'j', collar: '#f8fafc', belt: '#111827', ...o }); const gv = gavel(); gv.position.set(0, -1.25, 0.25); gv.rotation.x = Math.PI / 2; c.armR.add(gv); c.gavel = gv; return c; }
function grandma(o = {}) { return makeChar({ shirt: '#c4b5fd', pants: '#6d28d9', dress: '#a78bfa', hair: '#e5e7eb', long: true, lashes: true, skin: '#f1c27d', acc: 'glasses', expr: 'angry', spk: 'g', bun: true, ...o }); }
function bride(o = {}) { const c = makeChar({ shirt: '#ffffff', pants: '#f8fafc', dress: '#ffffff', hair: '#78350f', long: true, lashes: true, skin: '#8d5a3b', expr: 'smile', spk: null, ...o }); const v = box(1.2, 1.4, 0.1, lam('#f1f5f9', { transparent: true, opacity: 0.8 }), false, 0.02); v.position.set(0, 0.7, -0.62); c.head.add(v); return c; }
function groom(o = {}) { return makeChar({ shirt: '#f8fafc', jacket: '#111827', tie: '#111', pants: '#111827', hair: '#111', skin: '#e0ac69', expr: 'smile', spk: null, ...o }); }
function guest(i, o = {}) { return folk(i, { jacket: ['#1e3a8a', '#9d174d', '#365314', '#7c2d12'][i % 4], expr: 'smile', ...o }); }
function crouch(c, k) { c.legL.rotation.x = c.legR.rotation.x = -1.0 * k; c.g.position.y = -0.55 * k; c.armL.rotation.x = c.armR.rotation.x = -1.1 * k; }
function onFloor(c) { c.legL.rotation.x = c.legR.rotation.x = -1.45; c.g.position.y = -0.95; }
// ---------- sets ----------
function cafeStreet(S, seed = 7) {
  street(S, seed);
  const aw = box(8, 0.3, 2.2, lam('#dc2626')); aw.position.set(-1, 3.9, -1.0); aw.rotation.x = 0.2; S.scene.add(aw);
  for (let i = 0; i < 8; i++) { const st = box(1.0, 0.31, 2.22, lam('#ffffff'), false, 0); st.position.set(-4.5 + i * 1.0, 3.9, -1.0); st.rotation.x = 0.2; if (i % 2) S.scene.add(st); }
  const sg = labelBox(4.2, 0.9, 0.1, ['CAFE'], '#7c2d12', '#fde68a', 120); sg.position.set(-1, 4.7, -1.4); S.scene.add(sg);
  [[-4, 1.4], [2.5, 1.6]].forEach(([x, z]) => { const t = box(1.4, 0.12, 1.4, lam('#f8fafc')); t.position.set(x, 1.5, z); S.scene.add(t); const p = box(0.15, 1.45, 0.15, lam('#374151'), false, 0.02); p.position.set(x, 0.75, z); S.scene.add(p); const cup = box(0.25, 0.3, 0.25, lam('#ffffff'), false, 0.02); cup.position.set(x + 0.3, 1.72, z); S.scene.add(cup); });
}
function garden(S) {
  S.scene.background.set('#9bd8ff'); S.scene.fog.color.set('#9bd8ff');
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), lam('#7bd36f')); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; S.scene.add(gr);
  const aisle = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 30), lam('#fef2f2')); aisle.rotation.x = -Math.PI / 2; aisle.position.set(0, 0.02, 0); S.scene.add(aisle);
  // flower arch
  [-1, 1].forEach(s => { const p = box(0.4, 5, 0.4, lam('#f8fafc')); p.position.set(s * 2.6, 2.5, -7); S.scene.add(p); });
  const top = box(5.6, 0.5, 0.5, lam('#f8fafc')); top.position.set(0, 5.1, -7); S.scene.add(top);
  for (let i = 0; i < 14; i++) { const f = box(0.45, 0.45, 0.45, lam(['#f472b6', '#fde047', '#fb7185', '#c084fc'][i % 4]), false, 0.03); const a = i / 13; f.position.set(lerp(-2.6, 2.6, a), 5.4 + Math.sin(a * Math.PI) * 0.3, -6.7); S.scene.add(f); }
  const bn = labelBox(4.6, 0.9, 0.1, ['JUST MARRIED'], '#f472b6', '#ffffff', 90); bn.position.set(0, 6.4, -7); S.scene.add(bn);
  // cake table on the right
  const tb = box(3.0, 1.3, 1.4, lam('#fdf2f8')); tb.position.set(5.2, 0.65, -3.5); S.scene.add(tb);
  tree(S, -9, -10, 1.2); tree(S, 10, -12, 1.3); tree(S, -14, -4, 1.0); tree(S, 14, -3, 1.1);
  flowers(S, -4, -6, 6, 3); flowers(S, 4, -6, 6, 5);
  cloud(S, -12, 20, -30, 1.6); cloud(S, 14, 24, -40, 1.8);
}
function courtroom(S) {
  room(S, 16, 13, 7, '#d6b78a', '#7c2d12', { light: 22, ceil: '#f5e6c8' });
  const bench = box(6, 2.6, 1.6, lam('#78350f')); bench.position.set(0, 1.3, -4.6); S.scene.add(bench);
  const bt = box(6.3, 0.18, 1.9, lam('#92400e'), false, 0.03); bt.position.set(0, 2.68, -4.6); S.scene.add(bt);
  const seal = labelBox(2.0, 2.0, 0.1, ['TOWN', 'COURT'], '#1e3a8a', '#fde047', 90); seal.position.set(0, 5.0, -6.35); S.scene.add(seal);
  [-3.8, 3.8].forEach((x, i) => { const p = box(0.12, 4.2, 0.12, lam('#facc15'), false, 0.02); p.position.set(x, 2.1, -5.6); S.scene.add(p); const fl = box(1.2, 0.8, 0.05, lam(i ? '#dc2626' : '#2563eb'), false, 0.02); fl.position.set(x + 0.6, 3.7, -5.6); S.scene.add(fl); });
  const clk = labelBox(1.4, 1.0, 0.1, ['HOUR 6'], '#111827', '#f87171', 70); clk.position.set(5.6, 5.0, -6.35); S.scene.add(clk);
  // gallery railing and benches
  const rail = box(14, 1.0, 0.2, lam('#92400e')); rail.position.set(0, 0.6, 0.6); S.scene.add(rail);
  [2.8, 5.0].forEach(z => { const b = box(5, 0.3, 1.0, lam('#a16207')); b.position.set(-4, 0.9, z); S.scene.add(b); const b2 = box(5, 0.3, 1.0, lam('#a16207')); b2.position.set(4, 0.9, z); S.scene.add(b2); });
}
function chairLab(S) {
  room(S, 16, 13, 7.5, '#e0f2fe', '#cbd5e1', { light: 22 });
  const sg = labelBox(5.6, 0.9, 0.08, ['CHAIR RESEARCH LAB'], '#1d4ed8', '#ffffff', 80); sg.position.set(0, 6.4, -6.35); S.scene.add(sg);
  [-5.5, 5.5].forEach(x => { const c = box(2.4, 1.2, 1.2, lam('#475569')); c.position.set(x, 0.7, -5.2); S.scene.add(c); for (let i = 0; i < 4; i++) { const k = box(0.2, 0.08, 0.2, new THREE.MeshBasicMaterial({ color: ['#22c55e', '#ef4444', '#facc15', '#38bdf8'][i] }), false, 0); k.position.set(x - 0.6 + i * 0.4, 1.35, -4.8); S.scene.add(k); } const mn = box(1.6, 1.0, 0.1, lam('#111'), true, 0.03); mn.position.set(x, 2.0, -5.5); S.scene.add(mn); const sc = box(1.4, 0.8, 0.02, new THREE.MeshBasicMaterial({ color: '#22d3ee' }), false, 0); sc.position.set(x, 2.0, -5.43); S.scene.add(sc); });
  const ch = labelBox(2.4, 1.6, 0.06, ['CHAIRS', 'CAUGHT: 0'], '#f8fafc', '#dc2626', 70); ch.position.set(-4.5, 4.2, -6.35); S.scene.add(ch);
}
function trapBox(S, x, z) { const g = new THREE.Group(); const bm = lam('#64748b'); for (let i = 0; i < 6; i++) { const t = -1.6 + i * 0.64; [[t, -1.6], [t, 1.6], [-1.6, t], [1.6, t]].forEach(([bx, bz]) => { const b = box(0.1, 3.2, 0.1, bm, true, 0.02); b.position.set(bx, 1.6, bz); g.add(b); }); } const tp = box(3.4, 0.16, 3.4, lam('#475569'), true, 0.03); tp.position.y = 3.25; g.add(tp); const rb = box(3.4, 0.16, 3.4, lam('#475569'), false, 0.03); rb.position.y = 0.08; rb.scale.set(1, 1, 1); g.add(rb); rb.visible = false; g.position.set(x, 3.4, z); S.scene.add(g); const st = box(0.08, 4, 0.08, lam('#a16207'), false, 0.01); st.position.set(x, 8.6, z); S.scene.add(st); return { g, st }; }
function meetingHall(S, o = {}) {
  room(S, 20, 18, 8, '#4c1d95', '#7c2d12', { light: o.light ?? 26, ceil: '#2e1065' });
  const stage = box(10, 1.0, 4, lam('#92400e')); stage.position.set(0, 0.5, -6.6); S.scene.add(stage);
  const cur = box(12, 6.5, 0.3, lam('#b91c1c')); cur.position.set(0, 4.25, -8.7); S.scene.add(cur);
  const bn = labelBox(9, 1.1, 0.1, ['ANNUAL CHAIR MEETING'], '#facc15', '#4c1d95', 80); bn.position.set(0, 6.8, -8.4); S.scene.add(bn);
  const spot = new THREE.PointLight(0xfff1c0, o.spot ?? 14, 14, 1.4); spot.position.set(0, 6, -4); S.scene.add(spot);
  const rows = [];
  if (!o.noRows) for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const c = chairAt(S, -6.25 + i * 2.5 + (r % 2) * 0.6, -2.4 + r * 2.4, Math.PI, { col: CHAIRC[(i + r) % 6], expr: 'neutral' }); rows.push(c); }
  return { rows };
}
// ---------- shots ----------
const SHOTS = {
  // 0-1.9 cafe street: a man goes to sit; the chair scoots away
  streetWide(S) {
    cafeStreet(S); const m = folk(3, { expr: 'smile' }); m.g.position.set(-0.6, 0, 1.6); m.g.rotation.y = 0; S.scene.add(m.g); const c = chairAt(S, -0.6, 0.6, 0, { expr: 'neutral', track: true }); const ps = peds(S, 2, 2, -10);
    return (lt, d) => { walkPeds(ps, lt, 1.3); const k = clamp((lt - 0.4) / 0.9); crouch(m, ease(clamp(lt / 0.7)) * 0.7); c.g.position.x = lerp(-0.6, 2.0, easeOut(k)); c.g.position.z = lerp(0.6, 1.2, k); c.g.rotation.y = lerp(0, -0.6, k); if (k > 0 && k < 1) c.walk(lt); else c.still(); c.setExpr(lt > 0.4 ? 'smug' : 'neutral'); m.setExpr(lt > 1.2 ? 'confused' : 'smile');
      const p = easeOut(clamp(lt / d)); look(lerp(-2, 0.8, p), lerp(7.0, 4.6, p), lerp(19, 13.5, p), 0.6, 2.0, 0.8); };
  },
  // 1.9-3.5 he sits on nothing and lands on the pavement
  sitFail(S) {
    cafeStreet(S); const m = folk(3, { expr: 'confused' }); m.g.position.set(0, 0, 1.6); S.scene.add(m.g); const c = chairAt(S, 3.0, 1.0, -0.5, { expr: 'smug', track: true });
    post = (lt) => { dust([[0, 0.4, 2.0]], lt, 0.55, 0.8); if (lt > 0.55 && lt < 0.7) impactFlash(lt, 0.55); if (lt > 0.7) bubbleTxt(...proj(0, 3.5, 1.6).slice(0, 2), 'THUD', lt, 0.6, { size: 60, bg: '#ffffff', rot: 0.1 }); };
    return (lt, d) => { const f = clamp(lt / 0.55); if (lt < 0.55) { crouch(m, 0.7 + f * 0.3); m.g.position.y = -0.55 - easeIn(f) * 0.4; } else { onFloor(m); m.g.position.y = -0.95 + Math.abs(Math.sin((lt - 0.55) * 10)) * 0.12 * Math.exp(-(lt - 0.55) * 4); m.armL.rotation.z = -0.8; m.armR.rotation.z = 0.8; } m.setExpr(lt > 0.55 ? 'shock' : 'confused');
      c.still(); c.body.rotation.z = Math.sin(lt * 6) * 0.08; c.setExpr('smug'); c.brow(0.6, -0.2);
      const p = ease(clamp(lt / d)); look(lerp(1.0, 1.6, p), lerp(3.4, 3.0, p), lerp(11.5, 10.2, p), 1.4, 1.3, 1.2, lt > 0.55 && lt < 0.85 ? 0.08 : 0, lt); };
  },
  // 3.5-4.8 close on the chair's face as it sprints off
  chairFace(S) {
    cafeStreet(S); const c = chairAt(S, 0, 1.8, Math.PI / 2 - 0.5, { expr: 'smug', track: true });
    post = (lt) => speedLines(lt, 0.3);
    return (lt, d) => { const x = lerp(-1.5, 2.5, lt / d); c.g.position.x = x; c.walk(lt, 0.7, 16); c.setExpr(lt < 0.6 ? 'smug' : 'smile'); c.brow(0.5 + Math.sin(lt * 9) * 0.3, -0.15);
      look(x + 1.9, 2.6, 4.6, x - 0.2, 2.2, 1.6); };
  },
  // 4.8-6.3 wide: chairs stampede down the road, people chase
  chairsFlee(S) {
    street(S, 3); const cs = [0, 1, 2, 3, 4].map(i => chairAt(S, -14 + i * 3.4, 5.0 + (i % 2) * 1.6, Math.PI / 2, { col: CHAIRC[i], expr: 'smile' })); const ch = [0, 1, 2].map(i => { const f = folk(i + 1, { expr: 'shock' }); f.g.position.set(-20 + i * 2.5, 0, 6.0); f.g.rotation.y = Math.PI / 2; S.scene.add(f.g); return f; });
    post = (lt) => { if (lt > 0.2) dust(cs.slice(0, 3).map(c => [c.g.position.x - 0.8, 0.3, c.g.position.z]), (lt - 0.2) % 0.7 + 0.2, 0.2, 0.7); };
    return (lt, d) => { cs.forEach((c, i) => { c.g.position.x = -12 + i * 3.4 + lt * 7; c.walk(lt + i * 0.3, 0.7, 16); }); ch.forEach((f, i) => { f.g.position.x = -16 + i * 2.5 + lt * 6; f.walk(lt + i, 0.7); f.armL.rotation.x = -2.6; });
      const p = ease(clamp(lt / d)); look(lerp(-2, 3, p), lerp(5, 4.4, p), 16, lerp(-3, 2, p), 1.6, 5.5); };
  },
  // 6.3-8.4 the witness freezes, then shouts as chairs zoom past
  witnessShout(S) {
    street(S, 5); const w = WIT(); w.g.position.set(0, 0, 1.4); w.g.rotation.y = 0.15; S.scene.add(w.g); const cs = [0, 1].map(i => chairAt(S, -12, 5.5 + i * 1.5, Math.PI / 2, { col: CHAIRC[i + 2], expr: 'smile' })); const T = 0.15;
    post = (lt) => { if (lt > T && lt < T + 1.6) shockLines(...proj(0, 3.2, 1.4).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { cs.forEach((c, i) => { c.g.position.x = -9 + lt * 9 - i * 3; c.walk(lt + i, 0.7, 16); });
      if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armR.rotation.z = 2.4 + Math.sin(lt * 12) * 0.2; w.armL.rotation.z = -2.4 - Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 7)) * 0.35 * Math.exp(-(lt - T) * 1.4) : 0;
      look(lerp(0.6, 0.2, easeOut(clamp(lt / d))), 3.4, lerp(10.5, 6.8, easeOut(clamp(lt / 0.9))), 0, 2.9, 2.0, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  // 8.4-10.1 wedding: the whole family lines up to sit
  weddingWide(S) {
    garden(S); const cs = [], fam = [];
    for (let i = 0; i < 6; i++) { const x = -6.25 + i * 2.5 + (i > 2 ? 0.6 : -0.6); const c = chairAt(S, x, -1.6, 0, { col: '#f8fafc', dark: '#d6d3d1', face: '#f5f5f4', expr: 'neutral' }); cs.push(c); const f = i === 2 ? bride() : i === 3 ? groom() : i === 1 ? grandma({ spk: null, expr: 'smile' }) : guest(i); f.g.position.set(x, 0, -0.6); S.scene.add(f.g); fam.push(f); }
    const ck = cake(1.0); ck.position.set(5.2, 1.3, -3.5); S.scene.add(ck);
    return (lt, d) => { const k = ease(clamp((lt - 0.5) / 1.0)); fam.forEach((f, i) => { crouch(f, k * 0.65); f.setExpr('smile'); f.head.rotation.y = Math.sin(lt * 2 + i) * 0.15; }); cs.forEach((c, i) => { c.setExpr(lt > 1.2 ? 'smug' : 'neutral'); c.head.rotation.z = lt > 1.2 ? Math.sin(lt * 8 + i) * 0.05 : 0; });
      const p = ease(clamp(lt / d)); look(lerp(7.5, 6.5, p), lerp(4.6, 4.0, p), lerp(9.5, 8.0, p), -1.2, 1.5, -1.2); };
  },
  // 10.1-11.6 every chair hops back at once; the family hits the grass
  weddingFall(S) {
    garden(S); const cs = [], fam = [];
    for (let i = 0; i < 6; i++) { const x = -6.25 + i * 2.5 + (i > 2 ? 0.6 : -0.6); const c = chairAt(S, x, -1.6, 0, { col: '#f8fafc', dark: '#d6d3d1', face: '#f5f5f4', expr: 'smug' }); cs.push(c); const f = i === 2 ? bride() : i === 3 ? groom() : i === 1 ? grandma({ spk: null }) : guest(i); f.g.position.set(x, 0, -0.6); S.scene.add(f.g); fam.push(f); }
    const T = 0.55;
    post = (lt) => { dust(fam.map(f => [f.g.position.x, 0.3, -0.2]), lt, T, 0.9); if (lt > T && lt < T + 0.12) impactFlash(lt, T); };
    return (lt, d) => { const hop = clamp(lt / 0.4); cs.forEach((c, i) => { c.g.position.z = lerp(-1.6, -3.4, easeOut(hop)); c.g.position.y = Math.sin(hop * Math.PI) * 0.8; c.setExpr('smile'); c.brow(0.8, 0); });
      fam.forEach((f, i) => { if (lt < T) { crouch(f, 0.65 + clamp(lt / T) * 0.35); f.g.position.y = -0.55 - easeIn(clamp(lt / T)) * 0.4; f.setExpr('smile'); } else { onFloor(f); f.g.position.y = -0.95 + Math.abs(Math.sin((lt - T) * 9 + i)) * 0.1 * Math.exp(-(lt - T) * 3); f.setExpr('shock'); f.armL.rotation.z = -1.0; f.armR.rotation.z = 1.0; } });
      const p = ease(clamp(lt / d)); look(lerp(6.5, 6.0, p), lerp(4.0, 3.6, p), lerp(8.0, 7.4, p), -1.4, 1.0, -1.8, lt > T && lt < T + 0.4 ? 0.1 : 0, lt); };
  },
  // 11.6-13.8 grandma on the grass, pointing; behind her a chair runs off with the cake
  grandmaCU(S) {
    garden(S); const gm = grandma(); gm.g.position.set(-0.6, 0, 0.8); gm.g.rotation.y = 0.35; S.scene.add(gm.g); onFloor(gm); const c = chairAt(S, 3, -4.5, Math.PI / 2, { col: '#f8fafc', dark: '#d6d3d1', face: '#f5f5f4', expr: 'smile' }); const ck = cake(0.8); ck.position.set(0, 1.12, 0); c.body.add(ck);
    post = (lt) => { if (lt > 0.2) sweat(lt, -1.0, 3.0, 1.0, 0.2); };
    return (lt, d) => { gm.setExpr('angry'); gm.armR.rotation.x = -1.6; gm.armR.rotation.z = -0.5 + Math.sin(lt * 10) * 0.12; gm.armL.rotation.z = -0.6 - Math.sin(lt * 8) * 0.2; gm.head.rotation.y = 0.2 + Math.sin(lt * 5) * 0.1;
      c.g.position.x = lerp(0.4, 3.2, lt / d); c.walk(lt, 0.7, 16);
      const p = ease(clamp(lt / d)); look(lerp(-0.4, 0.0, p), 2.8, lerp(9.0, 8.2, p), 0.0, 1.3, -1.4); };
  },
  // 13.8-16.8 reporter at the wedding; guests chase the cake chair behind him
  reporterWedding(S) {
    garden(S); const r = reporter(-0.8, 2.2, 0.15); S.scene.add(r.g); const c = chairAt(S, -9, -4.5, Math.PI / 2, { col: '#f8fafc', dark: '#d6d3d1', face: '#f5f5f4', expr: 'smile' }); const ck = cake(0.8); ck.position.set(0, 1.12, 0); c.body.add(ck); const ch = [0, 1, 2].map(i => { const f = i === 0 ? groom({ expr: 'shock' }) : guest(i + 3, { expr: 'shock' }); f.g.position.set(-12, 0, -4.2); f.g.rotation.y = Math.PI / 2; S.scene.add(f.g); return f; });
    post = (lt) => { if (lt > 0.05 && lt < 0.4) star(...proj(0.2, 4.4, 2.2).slice(0, 2), 80, 1); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.setExpr('flat'); r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; c.g.position.x = -8 + lt * 5.5; c.walk(lt, 0.7, 16); ch.forEach((f, i) => { f.g.position.x = -10.5 - i * 1.6 + lt * 5.3; f.walk(lt + i, 0.7); f.armL.rotation.x = -2.5; });
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.0, p), 3.5, lerp(9.6, 8.2, p), 0.0, 2.8, 0.6); };
  },
  // 16.8-18.5 courtroom wide: everyone standing, the judge's spot is empty of chairs
  courtWide(S) {
    courtroom(S); const j = judge({ spk: null }); j.g.position.set(0, 1.6, -5.2); S.scene.add(j.g); const gal = [0, 1, 2, 3, 4, 5].map(i => { const f = folk(i + 1, { expr: 'nervous' }); f.g.position.set(-6 + (i % 3) * 1.8 + (i > 2 ? 9 : 0), 0, 3.4); f.g.rotation.y = Math.PI; S.scene.add(f.g); return f; });
    return (lt, d) => { j.setExpr('worried'); j.g.rotation.z = Math.sin(lt * 1.6) * 0.05; j.head.rotation.x = Math.sin(lt * 1.3) * 0.1; gal.forEach((f, i) => { f.legL.rotation.x = Math.sin(lt * 3 + i) * 0.1; f.g.rotation.z = Math.sin(lt * 1.5 + i) * 0.04; });
      const p = ease(clamp(lt / d)); look(lerp(-1.5, 0.5, p), lerp(5.5, 5.0, p), lerp(12, 9.6, p), 0, 3.2, -3.5); };
  },
  // 18.5-20.0 close on the exhausted judge, wobbling knees
  judgeTired(S) {
    courtroom(S); const j = judge({ spk: null }); j.g.position.set(0, 1.6, -5.2); S.scene.add(j.g);
    post = (lt) => { sweat(lt, 0.45, 5.4, -4.7, 0.1); };
    return (lt, d) => { j.setExpr(lt < 0.8 ? 'worried' : 'nervous'); j.g.rotation.z = Math.sin(lt * 2.2) * 0.07; j.legL.rotation.z = Math.sin(lt * 18) * 0.05; j.head.rotation.x = 0.15 + Math.sin(lt * 1.8) * 0.08; j.armL.rotation.z = -0.3;
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), lerp(4.8, 4.6, p), lerp(-0.6, -1.6, p), 0, 4.3, -5.2); };
  },
  // 20.0-22.1 the judge bangs the gavel; his chair peeks up from behind the bench and bolts
  judgeOrder(S) {
    courtroom(S); const j = judge(); j.g.position.set(-0.8, 1.6, -5.2); S.scene.add(j.g); const c = chairAt(S, 1.6, -5.4, 0, { col: '#7f1d1d', dark: '#451a03', face: '#fca5a5', expr: 'smug' }); c.g.position.y = 0;
    post = (lt) => { [0.35, 0.9].forEach(t0 => { if (lt > t0 && lt < t0 + 0.15) impactFlash(lt, t0); }); if (lt > 1.2) speedLines(lt, 0.2); };
    return (lt, d) => { j.setExpr('angry'); const bang = (lt > 0.2 && lt < 0.45) || (lt > 0.75 && lt < 1.0); j.armR.rotation.x = bang ? -0.9 : -2.2; j.armL.rotation.x = lt > 1.2 ? -1.6 : 0; j.armL.rotation.z = lt > 1.2 ? 0.4 : 0; j.head.rotation.y = lt > 1.2 ? 0.5 : 0;
      const k = clamp((lt - 1.1) / 0.9); c.g.position.set(lerp(1.6, 7.0, easeIn(k)), lt < 1.1 ? lerp(0, 1.6, easeOut(clamp(lt / 0.6))) : 1.6 - k * 1.6, lerp(-5.4, -2.0, k)); c.g.rotation.y = lt > 1.1 ? Math.PI / 2 : 0; if (lt > 1.1) c.walk(lt, 0.7, 16); else c.still(); c.setExpr(lt > 1.1 ? 'smile' : 'smug');
      const p = ease(clamp(lt / d)); look(lerp(0.2, 1.2, p), 4.3, lerp(4.4, 5.4, p), lerp(0, 1.2, p), 3.6, -5.0, bang ? 0.06 : 0, lt); };
  },
  // 22.1-23.2 low angle: the judge's chair leaps over the railing toward the doors
  chairEscape(S) {
    courtroom(S); const c = chairAt(S, -4, 0, Math.PI / 2, { col: '#7f1d1d', dark: '#451a03', face: '#fca5a5', expr: 'smile' }); const b = folk(5, { cap: '#1e3a8a', shirt: '#3b82f6', expr: 'shock' }); b.g.position.set(3.2, 0, -3.2); b.g.rotation.y = -0.6; S.scene.add(b.g);
    return (lt, d) => { const k = lt / d; c.g.position.set(lerp(-4, 5, k), Math.sin(clamp((k - 0.2) / 0.5) * Math.PI) * 2.0, -1.2); c.walk(lt, 0.8, 18); c.body.rotation.x = -0.3; b.armL.rotation.x = -2.2; b.armR.rotation.x = -2.0; b.g.position.x = lerp(3.2, 3.8, k); b.g.rotation.z = -k * 0.5; b.g.position.y = k * 0.5;
      look(lerp(-0.5, 1.5, k), 2.8, 9.5, lerp(-0.5, 2.0, k), 2.0, -0.8); };
  },
  // 23.2-25.9 the witness in the gallery stares in disbelief
  witnessStare(S) {
    courtroom(S); const w = WIT(); w.g.position.set(-1.0, 0, 3.0); w.g.rotation.y = 0.2; S.scene.add(w.g); const j = judge({ spk: null }); j.g.position.set(0.5, 1.6, -5.2); S.scene.add(j.g); const T = 0.1;
    post = (lt) => { dust([[-1.0, 3.5, 3.0]], lt, T, 0.8); };
    return (lt, d) => { j.setExpr('worried'); j.armL.rotation.x = -1.6 - Math.sin(lt * 6) * 0.3; j.g.rotation.z = Math.sin(lt * 2) * 0.06;
      w.setExpr(lt < 0.5 ? 'shock' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.3 + Math.sin(lt * 7) * 0.4 : 0; w.armR.rotation.x = lt > 0.5 ? -1.0 - Math.sin(lt * 7) * 0.3 : 0; w.head.rotation.y = Math.sin(lt * 4) * 0.15;
      const p = ease(clamp(lt / d)); look(lerp(-2.0, -1.4, p), 3.6, lerp(8.8, 7.6, p), -0.4, 2.9, 1.5, lt > T && lt < T + 0.35 ? 0.08 : 0, lt); };
  },
  // 25.9-28.1 the lab: a comfy armchair under a propped box, cookie on the cushion, scientists hiding
  labWide(S) {
    chairLab(S); const t = trapBox(S, 0, -1.6); const ac = chairAt(S, 0, -1.6, 0, { col: '#16a34a', dark: '#14532d', face: '#86efac', expr: 'neutral' }); ac.g.scale.setScalar(1.05); const ck = cookieMesh(1.2); ck.position.set(0, 1.2, 0.1); ac.body.add(ck);
    const sc = [scientist({ spk: null, expr: 'smug' }), makeChar({ shirt: '#e0e7ff', jacket: '#f8fafc', pants: '#334155', hair: '#d97706', skin: '#f1c27d', acc: 'glasses', expr: 'smug' })]; sc.forEach((c, i) => { c.g.position.set(-5.2 + i * 10.4, 0, -3.8); c.g.rotation.y = i ? -0.9 : 0.9; S.scene.add(c.g); });
    post = (lt) => sparkleAt([[0, 1.6, -1.4]], lt, 0.9);
    return (lt, d) => { sc.forEach((c, i) => { c.g.position.y = -0.9 + Math.abs(Math.sin(lt * 1.5 + i)) * 0.25; c.head.rotation.y = Math.sin(lt * 1.2 + i) * 0.3; }); ac.head.rotation.z = Math.sin(lt * 2) * 0.03;
      const p = ease(clamp(lt / d)); look(lerp(-3, 0.5, p), lerp(5.5, 4.8, p), lerp(12, 9.5, p), 0, 2.2, -2.0); };
  },
  // 28.1-30.0 the box slams down... and the armchair darts out the side with the cookie in its mouth
  trapSnap(S) {
    chairLab(S); const t = trapBox(S, 0, -1.6); const ac = chairAt(S, 0, -1.6, 0, { col: '#16a34a', dark: '#14532d', face: '#86efac', expr: 'neutral' }); const ck = cookieMesh(1.2); ck.position.set(0, 1.2, 0.1); ac.body.add(ck); const T = 0.6;
    post = (lt) => { if (lt > T && lt < T + 0.15) impactFlash(lt, T); dust([[0, 0.4, 0.2]], lt, T, 0.8); if (lt > 1.2) bubbleTxt(...proj(3.6, 3.4, -0.6).slice(0, 2), 'NOM', lt, 1.2, { size: 64, bg: '#86efac' }); };
    return (lt, d) => { const drop = clamp((lt - T + 0.15) / 0.15); t.g.position.y = lerp(3.4, 0, easeIn(drop)) + (drop >= 1 ? Math.abs(Math.sin((lt - T) * 14)) * 0.15 * Math.exp(-(lt - T) * 5) : 0); t.st.position.y = 8.6 - (3.4 - t.g.position.y); 
      const k = clamp((lt - 0.15) / 0.5); ac.g.position.x = lerp(0, 3.8, easeOut(k)); ac.g.rotation.y = lerp(0, -0.6, k); if (k > 0 && k < 1) ac.walk(lt, 0.7, 18); else ac.still(); ac.setExpr(lt > 0.9 ? 'smile' : 'neutral'); ac.brow(lt > 0.9 ? 0.7 : 0, 0); ck.position.set(0, lt > 1.0 ? 2.05 : 1.2, lt > 1.0 ? -0.35 : 0.1); ck.rotation.x = lt > 1.0 ? Math.PI / 2 : 0; ck.scale.setScalar(lt > 1.3 ? 1.2 * clamp(1 - (lt - 1.3) / 0.5, 0.3, 1) : 1.2);
      const p = ease(clamp(lt / d)); look(lerp(1.0, 2.0, p), 3.6, lerp(9, 8, p), lerp(0.5, 1.8, p), 1.8, -1.2, lt > T && lt < T + 0.35 ? 0.1 : 0, lt); };
  },
  // 30.0-32.8 the scientist holds up her empty lunchbox; the chair chews in the background
  scientistCU(S) {
    chairLab(S); const s = scientist({ expr: 'flat' }); s.g.position.set(-0.4, 0, 0.6); s.g.rotation.y = 0.15; S.scene.add(s.g); const lb = lunchbox(); lb.position.set(0, -1.3, 0.35); s.armL.add(lb); const ac = chairAt(S, 3.4, -3.0, -0.4, { col: '#16a34a', dark: '#14532d', face: '#86efac', expr: 'smile' });
    post = (lt) => { if (lt > 1.4) bubbleTxt(...proj(3.4, 4.5, -3.0).slice(0, 2), 'BURP', lt, 1.4, { size: 54, bg: '#ffffff', rot: 0.1 }); };
    return (lt, d) => { s.setExpr(lt < 1.3 ? 'flat' : 'angry'); s.armL.rotation.x = -1.4 + Math.sin(lt * 3) * 0.08; lb.rotation.z = lt > 1.3 ? Math.PI : 0; s.head.rotation.y = lt > 1.3 ? 0.4 : 0;
      ac.walk(lt * 0.3, 0.1, 10); ac.head.rotation.z = Math.sin(lt * 10) * 0.06; ac.setExpr(lt > 1.4 ? 'smug' : 'smile');
      const p = ease(clamp(lt / d)); look(lerp(0.2, 0.6, p), 3.3, lerp(7.6, 6.8, p), 1.2, 2.5, -1.0); };
  },
  // 32.8-34.3 reporter walks a cafe street with no chairs left, only empty tables
  reporterFollow(S) {
    cafeStreet(S, 9); const r = reporter(0, 1.4, -Math.PI / 2); S.scene.add(r.g); const f = folk(4, { expr: 'flat' }); f.g.position.set(-4.0, 0, 2.2); S.scene.add(f.g); crouch(f, 0.0);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(3.0, 0.2, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.5; r.setExpr('flat'); f.head.rotation.y = Math.sin(lt * 2) * 0.3; f.g.rotation.z = Math.sin(lt * 1.5) * 0.04;
      look(lerp(4.0, 1.6, k), 3.6, 11.0, r.g.position.x - 0.8, 2.4, 1.2); };
  },
  // 34.3-36.2 reporter to camera, slow zoom, low drums
  reporterCam(S) {
    cafeStreet(S, 9); const r = reporter(0.2, 2.2, 0); S.scene.add(r.g); const cs = chairAt(S, -6, 5.5, Math.PI / 2, { col: CHAIRC[1], expr: 'smile' });
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 1.9));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); cs.g.position.x = -8 + lt * 7; cs.walk(lt, 0.7, 16);
      const z = lerp(10.4, 7.6, ease(clamp(lt / d))); look(0.3, 3.4, z, 0.2, 3.1, 2.2); };
  },
  // 36.2-38.9 the meeting hall: rows of chairs, humans peeking in from the side
  meetingWide(S) {
    const M = meetingHall(S); const pk = [0, 1].map(i => { const f = folk(i + 2, { expr: 'shock' }); f.g.position.set(8.4, 0, 3 + i * 1.6); f.g.rotation.y = -1.3; S.scene.add(f.g); return f; });
    return (lt, d) => { M.rows.forEach((c, i) => { c.head.rotation.z = Math.sin(lt * 2 + i) * 0.04; c.body.position.y = Math.abs(Math.sin(lt * 3 + i * 0.7)) * 0.05; }); pk.forEach((f, i) => { f.head.rotation.y = Math.sin(lt * 2 + i) * 0.2; });
      const p = ease(clamp(lt / d)); look(lerp(5, 3, p), lerp(6.5, 5.5, p), lerp(13.5, 11, p), 0, 1.8, -4); };
  },
  // 38.9-39.6 the old armchair hops onto the stage, the room gasps
  armchairArrive(S) {
    const M = meetingHall(S); const a = chairAt(S, -5, -6.6, 0.5, { arm: true, expr: 'flat', spk: null });
    post = (lt) => { if (lt > 0.45) dust([[a.g.position.x, 1.1, -6.2]], lt, 0.45, 0.5); };
    return (lt, d) => { const k = clamp(lt / 0.45); a.g.position.set(lerp(-5, -0.2, k), 1.0 + Math.sin(k * Math.PI) * 1.2, -6.6); a.g.rotation.y = lerp(0.5, 0, k); a.walk(lt, k < 1 ? 0.5 : 0, 12); M.rows.forEach((c, i) => { c.setExpr('shock'); c.body.position.y = lt > 0.45 ? Math.abs(Math.sin((lt - 0.45) * 12 + i)) * 0.12 : 0; });
      look(0.5, 5.6, lerp(6.5, 6.0, lt / d), 0, 2.4, -6.6, lt > 0.45 && lt < 0.6 ? 0.06 : 0, lt); };
  },
  // 39.6-43.9 reveal: dead serious close-up on the old armchair
  reveal(S) {
    const M = meetingHall(S, { noRows: true }); const a = chairAt(S, 0, -6.6, 0, { arm: true, expr: 'flat', spk: 'a' }); a.g.position.y = 1.0;
    post = (lt) => vignette(0.35 + 0.1 * clamp(lt / 4));
    return (lt, d) => { a.setExpr(lt > 3.2 ? 'angry' : 'flat'); a.brow(lt > 3.2 ? -0.2 : 0, lt > 3.2 ? 0.2 : 0); a.head.rotation.x = Math.sin(lt * 0.8) * 0.02;
      const p = ease(clamp(lt / d)); look(lerp(-0.3, 0.05, p), 3.6, lerp(-0.4, -1.4, p), 0, 3.3, -7.3); };
  },
  // 43.9-46.3 hold: reporter and witness stare; music stopped
  holdReact(S) {
    const M = meetingHall(S, { noRows: true }); const r = reporter(-1.6, 1.8, 0.4); S.scene.add(r.g); r.spk = null; const w = WIT({ expr: 'flat' }); w.g.position.set(1.6, 0, 1.8); w.g.rotation.y = -0.4; S.scene.add(w.g); const a = chairAt(S, 0, -6.6, 0, { arm: true, expr: 'flat' }); a.g.position.y = 1.0;
    post = (lt) => vignette(0.3);
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); r.head.rotation.y = lt > 1.3 ? -0.5 : 0.4; w.head.rotation.y = lt > 1.4 ? 0.5 : -0.4; a.head.rotation.z = Math.sin(lt * 0.7) * 0.01;
      look(0, 4.2, lerp(10.6, 10.0, lt / d), 0, 2.6, -1.8); };
  },
  // 46.3-48.8 the whole town bows and says thank you
  thanks(S) {
    const M = meetingHall(S, { noRows: true, light: 28 }); const a = chairAt(S, 0, -6.6, 0, { arm: true, expr: 'flat' }); a.g.position.y = 1.0; const crowd = [];
    for (let i = 0; i < 10; i++) { const f = i === 4 ? mayor({ spk: null }) : folk(i + 1, { expr: 'smile' }); f.g.position.set(-6 + (i % 5) * 3, 0, -1.5 + Math.floor(i / 5) * 2.4 + (i % 2) * 0.3); f.g.rotation.y = Math.PI; S.scene.add(f.g); crowd.push(f); }
    post = (lt) => { if (lt > 0.9) bubbleTxt(W / 2, 520, 'THANK YOU!', lt, 0.9, { size: 84, bg: '#fde047' }); };
    return (lt, d) => { crowd.forEach((f, i) => { const b = ease(clamp((lt - 0.5 - i * 0.04) / 0.5)); f.torso.rotation.x = 0; f.g.rotation.x = b * 0.45; f.armL.rotation.z = -0.1; }); a.setExpr(lt > 1.4 ? 'smug' : 'flat'); a.brow(lt > 1.4 ? 0.8 : 0, 0);
      const p = ease(clamp(lt / d)); look(lerp(-1, 1, p), lerp(6.5, 6.0, p), lerp(9.5, 8.5, p), 0, 2.0, -4.5); };
  },
  // 48.8-50.9 armchair close-up, smug: "You're welcome. Now it's our turn."
  ourTurn(S) {
    const M = meetingHall(S, { noRows: true }); const a = chairAt(S, 0, -6.6, 0, { arm: true, expr: 'smug', spk: 'a' }); a.g.position.y = 1.0;
    post = (lt) => { if (lt > 1.2) wink(...proj(0.5, 3.95, -6.4).slice(0, 2), lt, 1.2); };
    return (lt, d) => { a.setExpr(lt > 1.0 ? 'smug' : 'smile'); a.brow(0.6 + Math.sin(lt * 5) * 0.3, -0.2); a.head.rotation.y = Math.sin(lt * 1.5) * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.5, lerp(-0.6, -1.4, p), 0, 3.2, -7.2); };
  },
  // 50.9-53.2 the chairs pounce: every chair jumps onto a person's lap
  pounce(S) {
    const M = meetingHall(S, { noRows: true, light: 28 }); const ppl = [], cs = [];
    for (let i = 0; i < 6; i++) { const x = -2.7 + (i % 3) * 2.7 + Math.floor(i / 3) * 1.3, z = -2.6 + Math.floor(i / 3) * 3.4; const f = i === 1 ? mayor({ spk: null, expr: 'shock' }) : folk(i + 1, { expr: 'shock' }); f.g.position.set(x, 0, z); S.scene.add(f.g); ppl.push(f); const c = chairAt(S, x + (i % 2 ? 2 : -2), z - 2.5, 0, { col: CHAIRC[i], expr: 'smile' }); c.g.scale.setScalar(0.7); cs.push(c); }
    post = (lt) => { ppl.forEach((f, i) => { const t0 = 0.5 + i * 0.12; if (lt > t0) sparks(...proj(f.g.position.x, 3.6, f.g.position.z).slice(0, 2), lt, t0, 0.5); }); };
    return (lt, d) => { ppl.forEach((f, i) => { const t0 = 0.5 + i * 0.12; if (lt < t0) { crouch(f, 0); f.armL.rotation.z = -2.2; f.armR.rotation.z = 2.2; } else { const q = Math.exp(-(lt - t0) * 5); crouch(f, 0.3 * q + 0.05); f.armL.rotation.z = -0.3; f.armR.rotation.z = 0.3; f.armL.rotation.x = f.armR.rotation.x = 0; } f.setExpr(lt < t0 ? 'shock' : 'flat'); });
      cs.forEach((c, i) => { const t0 = 0.5 + i * 0.12; const f = ppl[i]; const k = clamp((lt - (t0 - 0.45)) / 0.45); const x0 = f.g.position.x + (i % 2 ? 2 : -2), z0 = f.g.position.z - 2.5; c.g.scale.setScalar(lerp(0.7, 0.5, k)); c.g.position.set(lerp(x0, f.g.position.x, easeOut(k)), Math.sin(k * Math.PI) * 2.5 + (3.55 + f.g.position.y) * easeOut(k), lerp(z0, f.g.position.z, easeOut(k))); c.g.rotation.y = 0; if (k < 1) c.walk(lt, 0.6, 16); else { c.still(); c.body.rotation.z = Math.sin(lt * 3 + i) * 0.05; } c.setExpr(k >= 1 ? 'smile' : 'smug'); });
      const p = ease(clamp(lt / d)); look(lerp(0, 0.6, p), lerp(6.0, 5.4, p), lerp(15, 13.5, p), 0.6, 2.6, -0.8, lt > 0.5 && lt < 1.3 ? 0.05 : 0, lt); };
  },
  // 53.2-55.2 two-shot: a chair relaxes on the mayor's lap, the mayor stares flat
  comfy(S) {
    const M = meetingHall(S, { noRows: true, light: 26 }); const m = mayor({ spk: null, expr: 'flat' }); m.g.position.set(-0.3, 0, 0); S.scene.add(m.g); const c = livingChair({ col: CHAIRC[0], expr: 'smile' }); c.g.scale.setScalar(0.48); c.g.position.set(0, 1.6, -0.05); m.head.add(c.g); const f2 = folk(3, { expr: 'flat' }); f2.g.position.set(2.6, 0, -1.6); f2.g.rotation.y = -0.3; S.scene.add(f2.g); const c2 = livingChair({ col: CHAIRC[3], expr: 'smile' }); c2.g.scale.setScalar(0.48); c2.g.position.set(0, 1.6, -0.05); f2.head.add(c2.g);
    post = (lt) => { heartsAt(...proj(-0.3, 5.2, 0).slice(0, 2), lt); };
    return (lt, d) => { m.setExpr('flat'); m.head.rotation.y = Math.sin(lt * 0.8) * 0.05; c.body.rotation.z = Math.sin(lt * 1.5) * 0.08; c.head.rotation.x = -0.15; c.setExpr('smile'); c2.body.rotation.z = Math.sin(lt * 1.5 + 1) * 0.08; c2.head.rotation.x = -0.15; f2.head.rotation.y = lt > 1.0 ? -0.6 : 0; f2.g.rotation.z = Math.sin(lt * 2) * 0.03;
      const p = ease(clamp(lt / d)); look(lerp(1.2, 0.8, p), 3.9, lerp(8.6, 7.6, p), 0.6, 3.6, -0.4); };
  },
  // 55.2-58.4 reporter, a tiny chair sitting on his head, silently lowers his mic
  reporterLower(S) {
    const M = meetingHall(S, { noRows: true }); const r = reporter(0.3, 2.0, 0.05); S.scene.add(r.g); r.spk = null; const c = livingChair({ col: CHAIRC[2], expr: 'smile' }); c.g.scale.setScalar(0.42); c.g.position.set(0, 1.6, -0.05); r.head.add(c.g); const T = 0.6;
    return (lt, d) => { const k = easeOut(clamp((lt - T) / 1.3)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > T ? lerp(0, 0.12, ease(clamp((lt - T) / 0.6))) : 0; r.setExpr('flat'); c.body.rotation.z = Math.sin(lt * 1.8) * 0.06; c.head.rotation.x = -0.15;
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0.5, p), 3.8, lerp(10.0, 9.0, p), 0.3, 4.1, 0); };
  },
  endCardShot,
};
const PLAN = [
  ['streetWide', 0], ['sitFail', 1.9], ['chairFace', 3.5], ['chairsFlee', 4.8], ['witnessShout', 6.3],
  ['weddingWide', 8.4, { noGround: true }], ['weddingFall', 10.1, { noGround: true }], ['grandmaCU', 11.6, { noGround: true }], ['reporterWedding', 13.8, { noGround: true }],
  ['courtWide', 16.8, { noGround: true }], ['judgeTired', 18.5, { noGround: true }], ['judgeOrder', 20.0, { noGround: true }], ['chairEscape', 22.1, { noGround: true }], ['witnessStare', 23.2, { noGround: true }],
  ['labWide', 25.9, { noGround: true }], ['trapSnap', 28.1, { noGround: true }], ['scientistCU', 30.0, { noGround: true }],
  ['reporterFollow', 32.8, { sky: '#ffcf9e' }], ['reporterCam', 34.3, { sky: '#ffcf9e' }],
  ['meetingWide', 36.2, { noGround: true }], ['armchairArrive', 38.9, { noGround: true }], ['reveal', 39.6, { noGround: true }], ['holdReact', 43.9, { noGround: true }],
  ['thanks', 46.3, { noGround: true }], ['ourTurn', 48.8, { noGround: true }], ['pounce', 50.9, { noGround: true }], ['comfy', 53.2, { noGround: true }], ['reporterLower', 55.2, { noGround: true }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['CHAIR', 'CHAIRS', 'RUNS', 'AWAY', 'SIT', 'DOWN.', 'WHY.', 'ZOOM,', 'BRO!', 'WEDDING,', 'CAKE!', 'NORMAL', 'COURT,', 'JUDGE', 'SIX', 'HOURS.', 'ORDER!', 'CHAIR!', 'HAND!', 'TRAP.', 'ARMCHAIR,', 'COOKIE.', 'LUNCH.', 'EXPLANATION.', 'OLDEST', 'ARMCHAIR', 'MEETING.', 'FORTY', 'YEARS', 'THANK', 'YOU.', "YOU'RE", 'WELCOME.', 'TURN.', 'COMFORTABLE.']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], g: ['GRANDMA', '#f9a8d4'], j: ['JUDGE', '#fcd34d'], s: ['SCIENTIST', '#7dd3fc'], a: ['ARMCHAIR', '#fca5a5'] };
