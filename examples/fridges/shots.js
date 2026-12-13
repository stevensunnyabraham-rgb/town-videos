
// ================= Episode 12: Fridges judge people =================
const MINT = '#9be7c4';
const MAN = { shirt: '#38bdf8', pants: '#1e40af', hair: '#78350f', skin: '#e0ac69', expr: 'neutral', collar: '#e0f2fe' };
const man = (o = {}) => makeChar({ ...MAN, spk: 'k', ...o });
const owner = (o = {}) => makeChar({ ...MAN, spk: 'o', ...o });
const girl = (o = {}) => makeChar({ shirt: '#f472b6', pants: '#7c3aed', hair: '#3b2414', long: true, lashes: true, skin: '#8d5a3b', expr: 'smile', scale: 0.68, spk: 'g', bow: '#facc15', ...o });
const keeper = (o = {}) => { const c = makeChar({ shirt: '#fef3c7', pants: '#374151', hair: '#111', skin: '#c68642', expr: 'smile', spk: 's', ...o }); const ap = box(1.0, 1.5, 0.06, lam('#7c3aed'), false, 0.03); ap.position.set(0, 1.45, 0.38); c.g.add(ap); return c; };
const delivery = (o = {}) => makeChar({ shirt: '#dc2626', pants: '#1f2937', cap: '#dc2626', skin: '#f2c9a0', expr: 'neutral', spk: null, collar: '#fecaca', ...o });

// ---------- fridge face (LED screen) ----------
const fFaceCache = {};
function fridgeFace(expr, open) {
  const key = expr + '|' + open; if (fFaceCache[key]) return fFaceCache[key];
  const t = canvasTex(320, 180, (g, w, h) => {
    g.fillStyle = '#0b1220'; g.fillRect(0, 0, w, h);
    const red = expr === 'no' || expr === 'angry'; const c = red ? '#fb7185' : '#5eead4';
    g.shadowColor = c; g.shadowBlur = 22; g.fillStyle = c; g.strokeStyle = c; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 15;
    [[100, 70], [220, 70]].forEach(([x, y]) => {
      if (expr === 'no') { g.beginPath(); g.moveTo(x - 24, y - 24); g.lineTo(x + 24, y + 24); g.moveTo(x + 24, y - 24); g.lineTo(x - 24, y + 24); g.stroke(); }
      else if (expr === 'flat' || expr === 'smug' || expr === 'angry') g.fillRect(x - 28, y - 4, 56, 22);
      else if (expr === 'happy') { g.beginPath(); g.moveTo(x - 26, y + 14); g.lineTo(x, y - 14); g.lineTo(x + 26, y + 14); g.stroke(); }
      else if (expr === 'shock') g.fillRect(x - 30, y - 40, 60, 80);
      else g.fillRect(x - 24, y - 30, 48, 60);
    });
    if (open) g.fillRect(132, 122, 56, 36);
    else if (expr === 'smug') { g.beginPath(); g.moveTo(120, 144); g.quadraticCurveTo(170, 154, 202, 126); g.stroke(); }
    else if (expr === 'happy') { g.beginPath(); g.moveTo(124, 128); g.quadraticCurveTo(160, 166, 196, 128); g.stroke(); }
    else if (expr === 'shock') { g.beginPath(); g.ellipse(160, 142, 18, 20, 0, 0, 7); g.stroke(); }
    else if (red) { g.beginPath(); g.moveTo(124, 150); g.quadraticCurveTo(160, 126, 196, 150); g.stroke(); }
    else { g.beginPath(); g.moveTo(128, 140); g.lineTo(192, 140); g.stroke(); }
  });
  fFaceCache[key] = t; return t;
}
function makeFridge(o = {}) {
  const col = lam(o.color || MINT); const g = new THREE.Group();
  const body = box(2.2, 4.5, 1.6, col); body.position.set(0, 2.55, -0.1); g.add(body);
  [[-0.8, -0.6], [0.8, -0.6], [-0.8, 0.5], [0.8, 0.5]].forEach(([x, z]) => { const f = box(0.32, 0.32, 0.32, lam('#334155'), false, 0.03); f.position.set(x, 0.16, z); g.add(f); });
  const head = new THREE.Group(); head.position.set(0, 4.05, 0.72); g.add(head);
  const td = box(2.2, 1.5, 0.16, col); head.add(td);
  const bz = box(1.9, 1.08, 0.05, lam('#111827'), false, 0.02); bz.position.z = 0.09; head.add(bz);
  let curE = o.expr || 'neutral', mo = false;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.76, 0.99), new THREE.MeshBasicMaterial({ map: fridgeFace(curE, false) })); scr.position.z = 0.12; head.add(scr);
  const th = box(0.9, 0.1, 0.14, lam('#ef4444'), false, 0.03); th.position.set(0.35, -0.64, 0.14); head.add(th);
  const brows = [-1, 1].map(s => { const b = box(0.62, 0.14, 0.12, lam('#1f2937'), false, 0.025); b.position.set(0.45 * s, 0.67, 0.14); head.add(b); return b; });
  const door = new THREE.Group(); door.position.set(-1.1, 0.35, 0.72); g.add(door);
  const dp = box(2.2, 2.9, 0.16, col); dp.position.set(1.1, 1.45, 0); door.add(dp);
  const dh = box(0.16, 1.3, 0.18, lam('#ef4444'), false, 0.03); dh.position.set(1.95, 1.9, 0.14); door.add(dh);
  [['#f97316', 0.5, 2.3], ['#3b82f6', 0.85, 2.55], ['#facc15', 0.45, 0.9]].forEach(([c, x, y]) => { const m = box(0.22, 0.22, 0.06, lam(c), false, 0.02); m.position.set(x, y, 0.1); door.add(m); });
  const inside = box(1.9, 2.6, 0.04, lam('#fefce8', { emissive: 0xfff3b0, emissiveIntensity: 0.55 }), false, 0); inside.position.set(0, 1.8, 0.71); g.add(inside);
  [1.1, 2.1].forEach(y => { const sh = box(1.9, 0.05, 0.3, lam('#e2e8f0'), false, 0.01); sh.position.set(0, y, 0.6); g.add(sh); });
  const panels = {}; (o.panels || []).forEach(([k, txt, bg, fg]) => { const p = labelBox(1.3, 0.5, 0.05, [txt], bg || '#0b1220', fg || '#5eead4', 92); p.position.set(1.1, 2.25, 0.1); p.visible = false; door.add(p); panels[k] = p; });
  const arms = [-1, 1].map(s => { const A = new THREE.Group(); A.position.set(1.2 * s, 3.05, 0.1); const a = box(0.3, 0.9, 0.3, col, false, 0.04); a.position.y = -0.4; A.add(a); const m = box(0.4, 0.36, 0.4, lam('#f8fafc'), false, 0.04); m.position.y = -0.95; A.add(m); A.rotation.z = 0.25 * s; g.add(A); return A; });
  if (o.scale) g.scale.setScalar(o.scale);
  const api = { g, head, door, armL: arms[0], armR: arms[1], panels, spk: o.spk === undefined ? 'f' : o.spk, isFridge: true,
    setExpr(e) { if (e === curE) return; curE = e; scr.material.map = fridgeFace(e, mo); scr.material.needsUpdate = true; },
    setMouth(op) { if (op === mo) return; mo = op; scr.material.map = fridgeFace(curE, op); scr.material.needsUpdate = true; },
    brows(k, k2 = k) { brows[0].rotation.z = -k * 0.45; brows[1].rotation.z = k2 * 0.45; brows[0].position.y = 0.67 + Math.max(0, -k) * 0.08; brows[1].position.y = 0.67 + Math.max(0, -k2) * 0.08; },
    panel(k) { Object.keys(panels).forEach(n => panels[n].visible = n === k); },
  };
  CHARS.push(api); return api;
}

// ---------- props ----------
function donut(S, s = 1) { const g = new THREE.Group(); const d = mesh(new THREE.TorusGeometry(0.3, 0.15, 8, 18), lam('#d97706'), 0.03); g.add(d); const ic = mesh(new THREE.TorusGeometry(0.3, 0.12, 8, 18), lam('#f472b6'), 0); ic.position.z = 0.06; g.add(ic); for (let i = 0; i < 5; i++) { const sp = box(0.08, 0.03, 0.03, lam(['#facc15', '#60a5fa', '#fff'][i % 3]), false, 0); const a = i * 1.25; sp.position.set(Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0.18); sp.rotation.z = a; g.add(sp); } g.scale.setScalar(s); S.scene.add(g); return g; }
function cake(S, s = 1) { const g = new THREE.Group(); const p = box(1.1, 0.05, 1.1, lam('#f8fafc'), false, 0.02); g.add(p); [[0.12, '#fbcfe8'], [0.36, '#fff7ed'], [0.58, '#fbcfe8']].forEach(([y, c]) => { const b = box(0.8, 0.22, 0.7, lam(c), false, 0.03); b.position.y = y; g.add(b); }); const ch = box(0.18, 0.18, 0.18, lam('#dc2626'), false, 0.02); ch.position.y = 0.8; g.add(ch); g.scale.setScalar(s); S.scene.add(g); return g; }
function candy(S, s = 1) { const g = new THREE.Group(); const b = box(0.8, 0.28, 0.14, lam('#7c3aed'), false, 0.025); g.add(b); const l = box(0.4, 0.2, 0.15, lam('#facc15'), false, 0); g.add(l); g.scale.setScalar(s); S.scene.add(g); return g; }
function cookie(S, s = 1) { const g = new THREE.Group(); const c = mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 14), lam('#d6a35c'), 0.025); c.rotation.x = Math.PI / 2; g.add(c); [[-0.1, 0.1], [0.12, -0.05], [0, -0.15], [0.1, 0.15]].forEach(([x, y]) => { const ch = box(0.08, 0.08, 0.04, lam('#3f2a1a'), false, 0); ch.position.set(x, y, 0.05); g.add(ch); }); g.scale.setScalar(s); S.scene.add(g); return g; }
function lettuce(S, s = 1) { const g = new THREE.Group(); [[0, 0, 0.5], [0.15, 0.1, 0.4], [-0.15, 0.08, 0.42]].forEach(([x, y, w]) => { const l = box(w, w * 0.9, 0.06, lam(x ? '#86efac' : '#4ade80'), false, 0.02); l.position.set(x, y, 0); l.rotation.z = x * 2; g.add(l); }); g.scale.setScalar(s); S.scene.add(g); return g; }
function carrot(S, s = 1) { const g = new THREE.Group(); const c = mesh(new THREE.ConeGeometry(0.14, 0.7, 6), lam('#f97316'), 0.025); c.rotation.z = Math.PI; g.add(c); const t = box(0.14, 0.22, 0.06, lam('#22c55e'), false, 0.015); t.position.y = 0.44; g.add(t); g.scale.setScalar(s); S.scene.add(g); return g; }
function broccoli(S, x, y, z, s = 1) { const g = new THREE.Group(); const st = box(0.14, 0.3, 0.14, lam('#65a30d'), false, 0.02); st.position.y = 0.15; g.add(st); const h = box(0.42, 0.3, 0.36, lam('#15803d'), false, 0.025); h.position.y = 0.42; g.add(h); g.position.set(x, y, z); g.scale.setScalar(s); S.scene.add(g); return g; }
function pizzaBox(s = 1, n = 1, tag = false) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const b = box(1.4, 0.2, 1.4, lam(i % 2 ? '#fde68a' : '#fcd34d'), false, 0.03); b.position.y = 0.1 + i * 0.22; b.rotation.y = Math.sin(i * 2.3) * 0.08; g.add(b); const st = box(0.5, 0.02, 0.5, lam('#dc2626'), false, 0); st.position.set(0, 0.2 + i * 0.22 + 0.005, 0); if (i === n - 1) g.add(st); } if (tag) { const t = labelBox(1.2, 0.6, 0.04, ['12 PIZZAS'], '#ffffff', '#dc2626', 120); t.position.set(0, n * 0.22 * 0.5, 0.72); g.add(t); } g.scale.setScalar(s); return g; }
function padlock() { const g = new THREE.Group(); const b = box(0.55, 0.46, 0.24, lam('#facc15'), false, 0.035); g.add(b); const sh = mesh(new THREE.TorusGeometry(0.19, 0.055, 6, 14, Math.PI), lam('#9ca3af'), 0.025); sh.position.y = 0.22; g.add(sh); const k = box(0.08, 0.16, 0.26, lam('#111'), false, 0); k.position.y = -0.04; g.add(k); return g; }
function holdAt(c, arm, prop, off = [0, -1.15, 0.3]) { S_upd(c); const h = (arm || c.armR).localToWorld(V(...off)); prop.position.copy(h); }
function S_upd(c) { c.g.updateMatrixWorld(true); }
function scanBeam(from, to, lt, col = 'rgba(251,113,133,') { const [ax, ay, az] = proj(...from), [bx, by, bz] = proj(...to); if (az > 1 || bz > 1) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const sp = 90 + Math.sin(lt * 9) * 15; ctx.fillStyle = col + '0.28)'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx - sp, by + sp * 0.3); ctx.lineTo(bx + sp, by - sp * 0.3); ctx.closePath(); ctx.fill(); const k = (Math.sin(lt * 5) + 1) / 2; ctx.strokeStyle = col + '0.9)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(lerp(bx - sp, bx + sp, k), lerp(by + sp * 0.3, by - sp * 0.3, k)); ctx.stroke(); ctx.restore(); }
function stamp(text, lt, t0, col = '#ef4444', y = 560) { if (lt < t0) return; const k = clamp((lt - t0) / 0.18); bigText(text, y, 150, col, lerp(2.2, 1, back(k)), -0.12); }

// ---------- sets ----------
function kitchen(S, o = {}) {
  room(S, 13, 10, 6.5, '#fef3c7', '#cbd5e1', { light: o.light ?? 20 });
  for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2) { const t = box(2.16, 0.02, 2, lam('#94a3b8'), false, 0); t.position.set(-5.4 + i * 2.16, 0.11, -4 + j * 2); S.scene.add(t); }
  const ct = box(4.2, 1.8, 1.4, lam('#f8fafc')); ct.position.set(-4.3, 0.9, -4.2); S.scene.add(ct); const top = box(4.3, 0.15, 1.5, lam('#475569'), false, 0.03); top.position.set(-4.3, 1.88, -4.2); S.scene.add(top);
  const uc = box(4.2, 1.4, 0.8, lam('#7dd3fc')); uc.position.set(-4.3, 4.6, -4.5); S.scene.add(uc);
  [-5.3, -3.3].forEach(x => { const k = box(0.1, 0.4, 0.1, lam('#111'), false, 0.01); k.position.set(x, 1.4, -3.45); S.scene.add(k); });
  const ket = box(0.6, 0.6, 0.5, lam('#ef4444')); ket.position.set(-5.2, 2.25, -4.1); S.scene.add(ket); const bowl = box(0.9, 0.3, 0.9, lam('#facc15'), false, 0.03); bowl.position.set(-3.4, 2.1, -4.0); S.scene.add(bowl);
  [[-3.6, 0x22c55e], [-3.2, 0xf97316]].forEach(([x, c]) => { const f = box(0.3, 0.3, 0.3, lam('#' + c.toString(16).padStart(6, '0')), false, 0.02); f.position.set(x, 2.4, -4.0); S.scene.add(f); });
  const win = box(2.8, 2.0, 0.1, lam('#7dd3fc', { emissive: 0x335566 }), false, 0.05); win.position.set(4.2, 3.9, -4.9); S.scene.add(win); const wf1 = box(0.14, 2.0, 0.14, lam('#f8fafc'), false, 0.02); wf1.position.set(4.2, 3.9, -4.82); S.scene.add(wf1); const wf2 = box(2.8, 0.14, 0.14, lam('#f8fafc'), false, 0.02); wf2.position.set(4.2, 3.9, -4.82); S.scene.add(wf2);
  const sk = box(3.4, 1.8, 1.4, lam('#f8fafc')); sk.position.set(4.3, 0.9, -4.2); S.scene.add(sk); const st = box(3.5, 0.15, 1.5, lam('#475569'), false, 0.03); st.position.set(4.3, 1.88, -4.2); S.scene.add(st);
  const plant = box(0.5, 0.5, 0.5, lam('#b45309'), false, 0.03); plant.position.set(5.4, 2.2, -4.1); S.scene.add(plant); const pl = box(0.7, 0.7, 0.7, lam('#22c55e'), false, 0.03); pl.position.set(5.4, 2.8, -4.1); S.scene.add(pl);
  const clk = labelBox(1.0, 1.0, 0.1, ['12:05'], '#fff', '#111', 120); clk.position.set(-1.9, 5.3, -4.88); S.scene.add(clk);
  const tb = box(2.4, 0.15, 1.6, lam('#a16207')); tb.position.set(-4.2, 1.6, 0.6); S.scene.add(tb); const tl = box(0.2, 1.5, 0.2, lam('#78350f'), false, 0.03); tl.position.set(-4.2, 0.78, 0.6); S.scene.add(tl);
  const fr = makeFridge(o.fridge || {}); fr.g.position.set(0, 0, -3.9); S.scene.add(fr.g); return { fr };
}
function shopFront(S) {
  sidewalk(S); town(S, { rows: [[-18, 7]], minF: 1, maxF: 2, seed: 44, spacing: 9 }); lamp(S, -10, 3.1); lamp(S, 12, 3.1); tree(S, -13, -1, 0.8); tree(S, 16, -1, 0.8);
  [[-14, -32, 1.6], [12, -36, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 28, cz, s));
  const b = box(16, 7, 6, lam('#e0e7ff')); b.position.set(0, 3.5, -7); S.scene.add(b); const rf = box(16.6, 0.6, 6.6, lam('#7c3aed')); rf.position.set(0, 7.2, -7); S.scene.add(rf);
  const sg = labelBox(9.0, 1.3, 0.2, ['APPLIANCE SHOP'], '#7c3aed', '#ffffff', 80); sg.position.set(0, 5.7, -3.9); S.scene.add(sg);
  for (let i = 0; i < 8; i++) { const aw = box(2.0, 0.5, 1.2, lam(i % 2 ? '#ffffff' : '#a78bfa'), false, 0.03); aw.position.set(-7 + i * 2.0, 4.4, -3.5); aw.rotation.x = 0.35; S.scene.add(aw); }
  const dr = box(2.0, 3.2, 0.12, lam('#1e293b'), false, 0.04); dr.position.set(0, 1.6, -3.95); S.scene.add(dr);
  const disp = [-5.2, -3.2, 3.2, 5.2].map((x, i) => { const f = makeFridge({ color: ['#f8fafc', MINT, '#fbcfe8', '#cbd5e1'][i], scale: 0.62, spk: null, expr: 'no' }); f.g.position.set(x, 0, -3.3); S.scene.add(f.g); return f; });
  const sale = labelBox(2.6, 0.7, 0.1, ['NEW MODELS'], '#facc15', '#111', 80); sale.position.set(-4.2, 3.6, -3.9); S.scene.add(sale);
  return { disp };
}
const SNACKS = [donut, cake, cookie, candy];
function queueFolk(S, n = 7, x0 = 2.0) { return Array.from({ length: n }, (_, i) => { const c = folk(i, { expr: ['worried', 'neutral', 'flat'][i % 3] }); c.g.position.set(x0 + i * 1.9, 0, -1.6 + (i % 2) * 0.3); c.g.rotation.y = -Math.PI / 2 + 0.25; S.scene.add(c.g); const p = SNACKS[i % 4](S, 0.8); return { c, p, i }; }); }
function shopInside(S) {
  room(S, 15, 10, 6.5, '#ede9fe', '#a8a29e', { light: 22 });
  const fs = [-5.2, -1.75, 1.75, 5.2].map((x, i) => { const f = makeFridge({ color: ['#f8fafc', '#cbd5e1', MINT, '#fbcfe8'][i], scale: 0.85, spk: null }); f.g.position.set(x, 0, -3.6); S.scene.add(f.g); const tg = labelBox(1.2, 0.45, 0.06, [['$499', '$599', '$650', '$720'][i]], '#facc15', '#111', 110); tg.position.set(x, 0.35, -2.55); S.scene.add(tg); return f; });
  const sg = labelBox(5, 0.9, 0.1, ['FRIDGES'], '#7c3aed', '#fff', 90); sg.position.set(0, 5.6, -4.85); S.scene.add(sg);
  return { fs };
}
function houseNight(S) {
  const m = lam('#fca5a5'); [[-4.6, 3.2], [4.6, 3.2]].forEach(([x, w]) => { const p = box(6.4, 7, 0.4, m); p.position.set(x, 3.5, -3); S.scene.add(p); });
  const tp = box(2.8, 1.6, 0.4, m); tp.position.set(0, 6.2, -3); S.scene.add(tp); const rf = mesh(new THREE.ConeGeometry(9.5, 3.4, 4), lam('#7f1d1d'), 0.08); rf.rotation.y = Math.PI / 4; rf.scale.z = 0.35; rf.position.set(0, 8.7, -4.5); S.scene.add(rf);
  const inr = box(6, 6.6, 0.2, lam('#fde68a', { emissive: 0x554411 }), false, 0); inr.position.set(0, 3.3, -8); S.scene.add(inr); const fl = box(6, 0.2, 5, lam('#b45309'), false, 0); fl.position.set(0, 0.05, -5.5); S.scene.add(fl);
  [-1, 1].forEach(s => { const sw = box(0.2, 6.6, 5, lam('#fde68a'), false, 0); sw.position.set(3 * s, 3.3, -5.5); S.scene.add(sw); });
  const il = new THREE.PointLight(0xffe0a0, 16, 18, 1.3); il.position.set(0, 4.5, -5); S.scene.add(il);
  [[-4.5, 3.6], [4.5, 3.6]].forEach(([x, y]) => { const w = box(2.2, 1.8, 0.1, lam('#fde68a', { emissive: 0x886622 }), false, 0.04); w.position.set(x, y, -2.75); S.scene.add(w); });
  const door = new THREE.Group(); door.position.set(-1.4, 0, -2.75); const dp = box(2.8, 5.4, 0.18, lam('#7c2d12')); dp.position.set(1.4, 2.7, 0); door.add(dp); const kn = box(0.2, 0.2, 0.2, lam('#facc15'), false, 0.02); kn.position.set(2.4, 2.4, 0.15); door.add(kn); S.scene.add(door);
  const pl = box(0.5, 0.6, 0.4, lam('#fff7cc', { emissive: 0xffdd88 }), false, 0.03); pl.position.set(2.1, 5.2, -2.55); S.scene.add(pl);
  const porch = new THREE.PointLight(0xffd59a, 22, 22, 1.3); porch.position.set(1.5, 5, 0); S.scene.add(porch);
  const step = box(5, 0.3, 1.6, lam('#9ca3af')); step.position.set(0, 0.15, -1.8); S.scene.add(step); const mat = box(2, 0.05, 1, lam('#16a34a'), false, 0); mat.position.set(0, 0.32, -1.6); S.scene.add(mat);
  tree(S, -10, -2, 0.9); tree(S, 10, -2, 0.9); lamp(S, -7, 3.1);
  return { door };
}
function doorSet(S) {
  const k = room(S, 12, 10, 6.5, '#fef3c7', '#cbd5e1', { light: 22 }); k.position.z = -5;
  const ct = box(4.2, 1.8, 1.4, lam('#f8fafc')); ct.position.set(-3.6, 0.9, -9.2); S.scene.add(ct); const uc = box(4.2, 1.4, 0.8, lam('#7dd3fc')); uc.position.set(-3.6, 4.6, -9.5); S.scene.add(uc);
  const wm = lam('#c4b5fd'); [[-6, 10], [6, 10]].forEach(([x, w]) => { const p = box(w, 8, 0.3, wm, true, 0.04); p.position.set(x, 4, 0); S.scene.add(p); });
  const tp = box(2, 4.5, 0.3, wm, true, 0.04); tp.position.set(0, 5.75, 0); S.scene.add(tp);
  const hf = box(24, 0.2, 10, lam('#a8a29e'), false, 0); hf.position.set(0, 0, 5); S.scene.add(hf);
  const hl = new THREE.PointLight(0xfff0d0, 20, 30, 1.3); hl.position.set(0, 5.5, 5); S.scene.add(hl);
  const sg = labelBox(2.4, 0.6, 0.1, ['KITCHEN'], '#fde68a', '#111', 100); sg.position.set(0, 4.2, 0.2); S.scene.add(sg);
  const pic = box(1.8, 1.4, 0.1, lam('#93c5fd'), false, 0.04); pic.position.set(-4.0, 3.6, 0.2); S.scene.add(pic); const pic2 = box(1.4, 1.8, 0.1, lam('#fca5a5'), false, 0.04); pic2.position.set(4.0, 3.4, 0.2); S.scene.add(pic2);
  const door = new THREE.Group(); door.position.set(-1, 0, 0); const dm = lam('#92400e');
  [[1, 1.25, 2, 2.5], [1, 3.4, 2, 0.2], [0.275, 2.9, 0.55, 0.8], [1.725, 2.9, 0.55, 0.8]].forEach(([x, y, w, h]) => { const p = box(w, h, 0.15, dm, true, 0.035); p.position.set(x, y, 0); door.add(p); });
  const kn = box(0.18, 0.18, 0.36, lam('#facc15'), false, 0.02); kn.position.set(1.7, 1.75, 0); door.add(kn);
  S.scene.add(door);
  const lock = padlock(); lock.position.set(1.72, 1.45, 0.24); lock.visible = false; door.add(lock);
  return { door, lock };
}

// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    street(S, 6); const ps = [[-6, 1.4], [-2, 1.9], [3, 1.3], [7, 1.8]].map(([x, z], i) => { const c = folk(i); c.g.position.set(x, 0, z); c.g.rotation.y = i % 2 ? -Math.PI / 2 : Math.PI / 2; S.scene.add(c.g); const p = SNACKS[i](S, 0.7); return { c, p, x, i }; });
    return (lt, d) => { ps.forEach(({ c, p, x, i }) => { const dir = i % 2 ? -1 : 1; c.g.position.x = x + dir * lt * 1.6; c.walk(lt + i, 0.45); holdAt(c, c.armR, p); p.rotation.y = lt; });
      const p = ease(clamp(lt / d)); look(lerp(-1, 0, p), lerp(7, 4.4, p), lerp(26, 15, p), 0, lerp(4.5, 3.2, p), -4); };
  },
  kitchenPush(S) {
    const { fr } = kitchen(S, { fridge: { expr: 'flat' } }); const k = kid(0, { expr: 'worried', spk: null }); k.g.position.set(0.9, 0, -2.0); k.g.rotation.y = Math.PI + 0.25; S.scene.add(k.g); const cb = candy(S, 0.8);
    return (lt, d) => { const tug = Math.sin(lt * 10); k.armR.rotation.x = -1.8 + tug * 0.08; k.g.rotation.x = -0.08 + tug * 0.04; k.g.position.z = -2.0 + tug * 0.05; k.armL.rotation.x = -0.6; holdAt(k, k.armL, cb);
      fr.door.rotation.y = -Math.abs(tug) * 0.015; fr.brows(0.6 + Math.sin(lt * 3) * 0.1); fr.setExpr(lt > 0.9 ? 'angry' : 'flat'); fr.g.rotation.z = Math.sin(lt * 20) * 0.004;
      const p = ease(clamp(lt / d)); look(lerp(4.2, 2.6, p), lerp(3.6, 3.4, p), lerp(8.5, 5.0, p), 0, 2.8, -3); };
  },
  fridgeNo(S) {
    const { fr } = kitchen(S); fr.setExpr('no'); const T = 0.1;
    post = (lt) => { if (lt > T && lt < T + 0.5) shockLines(...proj(0, 4.05, -3.1).slice(0, 2), lt, '#fb7185'); };
    return (lt, d) => { const dk = Math.exp(-lt * 1.2); fr.g.rotation.y = Math.sin(lt * 16) * 0.16 * dk; fr.brows(0.8); fr.armR.rotation.z = lerp(0.25, 2.5, easeOut(clamp(lt / 0.35))); fr.armR.rotation.x = Math.sin(lt * 14) * 0.35; fr.armL.rotation.z = -0.25;
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.5, p), 4.0, lerp(1.6, 0.9, p), 0, 3.85, -3.1, lt < 0.4 ? 0.04 : 0, lt); };
  },
  kidSad(S) {
    const { fr } = kitchen(S, { fridge: { expr: 'smug' } }); const k = kid(0, { expr: 'worried', spk: null }); k.g.position.set(0.9, 0, -1.6); S.scene.add(k.g); const cb = candy(S, 0.8);
    post = (lt) => sweat(lt, 1.4, 2.5, -1.2, 0.4);
    return (lt, d) => { const u = ease(clamp(lt / 0.6)); k.g.rotation.y = lerp(Math.PI, 0.35, u); k.head.rotation.x = 0.25 * u; k.armL.rotation.x = lerp(-0.8, -0.1, u); k.armR.rotation.x = 0; k.setExpr(lt > 0.5 ? 'worried' : 'shock');
      const f = clamp((lt - 0.5) / 0.4); if (lt < 0.5) holdAt(k, k.armL, cb); else { cb.position.set(0.5, Math.max(0.12, 1.2 - f * f * 1.1) + (lt > 0.9 ? Math.abs(Math.sin((lt - 0.9) * 12)) * 0.15 * Math.exp(-(lt - 0.9) * 5) : 0), -1.2); cb.rotation.z = f * 1.5; }
      fr.brows(-0.3, 0.5); fr.g.rotation.y = Math.sin(lt * 1.5) * 0.04;
      const p = ease(clamp(lt / d)); look(lerp(1.5, 1.2, p), 2.6, lerp(3.8, 3.2, p), 0.9, 2.2, -1.6); };
  },
  witnessShout(S) {
    const { fr } = kitchen(S, { fridge: { expr: 'flat' } }); const w = WIT(); w.g.position.set(3.0, 0, 0.4); w.g.rotation.y = -0.35; S.scene.add(w.g); const T = 0.2;
    post = (lt) => { if (lt > T && lt < T + 0.9) shockLines(...proj(3.0, 3.1, 0.4).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { fr.brows(0.5); fr.g.rotation.y = 0.15;
      if (lt < T) w.setExpr('neutral'); else { w.setExpr('shock'); w.armL.rotation.z = -2.2 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.2 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.25 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(4.4, 3.8, easeOut(clamp(lt / d))), 3.4, lerp(9.4, 6.8, easeOut(clamp(lt / 1.0))), 2.7, 2.7, 0.2, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  scanBeam(S) {
    const { fr } = kitchen(S, { fridge: { expr: 'flat', panels: [['scan', 'SCANNING'], ['no', 'NOPE!', '#450a0a', '#fb7185']] } }); const m = man({ spk: null }); m.g.position.set(0.9, 0, -1.5); m.g.rotation.y = -2.63; S.scene.add(m.g); const dn = donut(S, 1.1);
    post = (lt) => { if (lt > 0.3 && lt < 1.6) scanBeam([0, 4.05, -3.05], dn.position.toArray(), lt); if (lt > 1.6) stamp('UNHEALTHY', lt, 1.6, '#ef4444', 520); };
    return (lt, d) => { m.armR.rotation.x = -2.0; m.armR.rotation.z = 0.15; holdAt(m, m.armR, dn, [0, -1.2, 0.35]); dn.rotation.y = Math.PI + Math.sin(lt * 2) * 0.2; fr.panel(lt < 1.6 ? 'scan' : 'no'); fr.setExpr(lt < 1.6 ? 'flat' : 'no'); fr.brows(lt < 1.6 ? 0.2 : 0.8);
      m.head.rotation.x = -0.2; m.setExpr(lt > 1.7 ? 'shock' : 'smile'); m.g.position.y = lt > 1.6 && lt < 1.8 ? 0.1 : 0;
      const p = ease(clamp(lt / d)); look(lerp(-4.6, -3.8, p), lerp(3.4, 3.6, p), lerp(4.2, 3.4, p), 0.3, 3.1, -2.2, lt > 1.6 && lt < 1.8 ? 0.04 : 0, lt); };
  },
  cakeBeg(S) {
    const { fr } = kitchen(S, { fridge: { expr: 'flat', panels: [['cake', 'LOCKED', '#0b1220', '#fbcfe8']] } }); fr.panel('cake'); const m = man(); m.g.position.set(-2.0, -0.8, -1.5); m.g.rotation.y = 1.75; S.scene.add(m.g);
    return (lt, d) => { m.legL.rotation.x = m.legR.rotation.x = 1.45; m.armL.rotation.x = m.armR.rotation.x = -1.5 + Math.sin(lt * 5) * 0.12; m.armL.rotation.z = 0.35; m.armR.rotation.z = -0.35; m.g.position.y = -0.8 + Math.abs(Math.sin(lt * 5)) * 0.06; m.setExpr('worried'); m.head.rotation.x = -0.3;
      fr.brows(0.4); fr.g.rotation.y = -0.45 + Math.sin(lt * 0.8) * 0.03; fr.armL.rotation.x = -0.5; fr.armR.rotation.x = -0.5; fr.armL.rotation.z = -0.9; fr.armR.rotation.z = 0.9;
      const x = lerp(1.6, 1.0, ease(clamp(lt / d))); look(x, 3.0, lerp(4.8, 4.0, ease(clamp(lt / d))), -1.3, 2.5, -2.2); };
  },
  fridgeDenied(S) {
    const { fr } = kitchen(S, { fridge: { expr: 'flat', panels: [['d', 'DENIED', '#450a0a', '#fb7185']] } }); 
    post = (lt) => stamp('DENIED', lt, 0.35, '#ef4444', 560);
    return (lt, d) => { fr.brows(0.7); fr.setExpr(lt > 0.6 ? 'no' : 'flat'); fr.g.rotation.y = -0.08 + Math.sin(lt * 1.5) * 0.03; fr.armR.rotation.z = lerp(0.25, 1.6, back(clamp((lt - 0.3) / 0.3))); fr.armR.rotation.x = -0.4;
      const p = ease(clamp(lt / d)); look(lerp(-0.8, -0.6, p), 3.9, lerp(1.4, 0.9, p), 0, 3.6, -3.1, lt > 0.35 && lt < 0.55 ? 0.04 : 0, lt); };
  },
  manReact(S) {
    const { fr } = kitchen(S, { fridge: { expr: 'smug' } }); const m = man({ spk: null }); m.g.position.set(-1.2, -0.8, -1.4); m.g.rotation.y = 0.35; S.scene.add(m.g);
    post = (lt) => sweat(lt, -0.7, 2.7, -1.0, 0.15);
    return (lt, d) => { m.legL.rotation.x = m.legR.rotation.x = 1.45; m.setExpr('worried'); m.head.rotation.x = 0.15 + Math.sin(lt * 2) * 0.03; m.armL.rotation.x = m.armR.rotation.x = -0.2; m.g.rotation.z = Math.sin(lt * 18) * 0.015;
      fr.brows(-0.2, 0.4);
      const p = ease(clamp(lt / d)); look(lerp(-0.5, -0.7, p), 2.5, lerp(3.9, 3.5, p), -1.2, 2.1, -1.4); };
  },
  reporterKitchen(S) {
    const { fr } = kitchen(S, { fridge: { expr: 'flat' } }); const r = reporter(2.4, 0.4, -0.35); S.scene.add(r.g); const m = man({ spk: null, expr: 'worried' }); m.g.position.set(-1.2, -0.8, -1.4); m.g.rotation.y = 2.6; S.scene.add(m.g); const cr = carrot(S, 1.1); const T = 2.05;
    post = (lt) => { if (lt > T && lt < T + 0.25) star(...proj(2.4, 4.3, 0.4).slice(0, 2), 80, 1); };
    return (lt, d) => { m.legL.rotation.x = m.legR.rotation.x = 1.45; m.armL.rotation.x = m.armR.rotation.x = -1.5; m.armL.rotation.z = 0.35; m.armR.rotation.z = -0.35;
      r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.armL.rotation.x = Math.sin(lt * 2) * 0.1;
      const t0 = T - 0.55; fr.door.rotation.y = lt > t0 - 0.2 && lt < T + 0.2 ? -0.45 * Math.sin(clamp((lt - t0 + 0.2) / 0.95) * Math.PI) : 0; fr.setExpr(lt > t0 - 0.2 ? 'smug' : 'flat');
      if (lt < t0) cr.visible = false; else { cr.visible = true; const k = clamp((lt - t0) / 0.55); if (lt < T) cr.position.set(lerp(1.0, 2.4, k), lerp(2.0, 4.25, k) + Math.sin(k * Math.PI) * 1.4, lerp(-2.6, 0.4, k)); else cr.position.set(2.4, 4.3, 0.4); cr.rotation.set(0, 0, lt < T ? lt * 12 : 0.2); }
      r.g.position.y = lt > T && lt < T + 0.15 ? -0.06 : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(3.8, 3.3, p), 3.5, lerp(8.0, 6.8, p), 1.2, 3.0, -1.0, lt > T && lt < T + 0.2 ? 0.04 : 0, lt); };
  },
  passwordWide(S) {
    const { fr } = kitchen(S, { fridge: { expr: 'neutral', panels: [['pw', 'PASSWORD?']] } }); fr.panel('pw'); const gl = girl({ spk: null }); S.scene.add(gl.g); const ck = cookie(S, 0.9);
    post = (lt) => sparkleAt([[0, 2.6, -3.0]], lt, 0.5);
    return (lt, d) => { const k = clamp(lt / 1.8); const x = lerp(3.4, 0.6, ease(k)); gl.g.position.set(x, 0, -1.2); gl.g.rotation.y = k < 1 ? -Math.PI / 2 - 0.3 : lerp(-Math.PI / 2 - 0.3, Math.PI, ease(clamp((lt - 1.8) / 0.5))); if (k < 1) gl.walk(lt, 0.5); else { gl.legL.rotation.x = gl.legR.rotation.x = 0; }
      gl.armR.rotation.x = -1.0; holdAt(gl, gl.armR, ck); fr.brows(-0.4); fr.g.rotation.y = lerp(0.3, 0, ease(k)); fr.head.rotation.x = -0.05;
      const p = ease(clamp(lt / d)); look(lerp(-3.8, -2.4, p), lerp(4.0, 3.5, p), lerp(7.5, 6.0, p), 0, 2.6, -2.4); };
  },
  fridgePassword(S) {
    const { fr } = kitchen(S, { fridge: { expr: 'smug' } });
    post = (lt) => sparkleAt([[0.9, 4.9, -3.0], [-0.9, 4.8, -3.0]], lt, 0.5);
    return (lt, d) => { fr.brows(-0.4, 0.35); fr.armL.rotation.x = fr.armR.rotation.x = -0.9; fr.armL.rotation.z = -0.8; fr.armR.rotation.z = 0.8; fr.g.rotation.y = 0.1 + Math.sin(lt * 1.2) * 0.04; fr.g.scale.y = 1 + Math.sin(lt * 3) * 0.01;
      const p = ease(clamp(lt / d)); look(lerp(1.1, 0.7, p), lerp(3.6, 3.9, p), lerp(1.5, 0.9, p), 0, 3.6, -3.1); };
  },
  girlAnswer(S) {
    const { fr } = kitchen(S, { fridge: { expr: 'smug' } }); const gl = girl({ expr: 'worried' }); gl.g.position.set(0.6, 0, -1.2); gl.g.rotation.y = 0.55; S.scene.add(gl.g); const ck = cookie(S, 0.9); const lt2 = lettuce(S, 1.2);
    return (lt, d) => { gl.head.rotation.y = -0.45; gl.head.rotation.x = -0.25; gl.armL.rotation.x = lerp(-0.4, -1.9, back(clamp((lt - 0.2) / 0.4))); gl.armL.rotation.z = -0.7; holdAt(gl, gl.armL, lt2, [0, -1.25, 0.2]); lt2.rotation.z = Math.sin(lt * 6) * 0.2; gl.armR.rotation.x = -0.6; holdAt(gl, gl.armR, ck); gl.setExpr(lt > 0.8 ? 'smile' : 'worried');
      fr.brows(0.2); fr.g.rotation.y = 0.2;
      const p = ease(clamp(lt / d)); look(lerp(2.0, 1.7, p), 2.4, lerp(2.7, 2.3, p), 0.3, 2.1, -1.2); };
  },
  doorOpen(S) {
    const { fr } = kitchen(S, { fridge: { expr: 'happy' } }); const gl = girl({ spk: null, expr: 'smile' }); gl.g.position.set(2.0, 0, -0.9); gl.g.rotation.y = Math.PI + 0.7; S.scene.add(gl.g); const ck = cookie(S, 0.9);
    const vs = [broccoli(S, -0.5, 1.15, -3.05, 0.9), broccoli(S, 0.45, 1.15, -3.05, 0.8), broccoli(S, -0.2, 2.15, -3.05, 0.8)]; const cr = carrot(S, 0.9); cr.position.set(0.5, 2.55, -3.05); cr.rotation.z = 1.3; const le = lettuce(S, 1.0); le.position.set(-0.6, 0.6, -3.0);
    post = (lt) => { const u = clamp((lt - 0.2) / 0.5); if (u > 0) { const [x, y] = proj(0, 2.2, -3.2); glowRays(x, y, 0.55 * u); sparkleAt([[-0.6, 2.6, -3.0], [0.6, 1.6, -3.0], [0, 3.0, -3.0]], lt, 0.8); } };
    return (lt, d) => { fr.door.rotation.y = -1.9 * back(clamp((lt - 0.2) / 0.55)); fr.brows(-0.3); fr.armL.rotation.z = -0.25 - Math.sin(lt * 6) * 0.3 * clamp(lt - 0.5); fr.armR.rotation.z = 0.25 + Math.sin(lt * 6) * 0.3 * clamp(lt - 0.5);
      gl.setExpr(lt > 0.9 ? 'flat' : 'shock'); gl.armR.rotation.x = lerp(-1.2, -0.1, clamp((lt - 0.9) / 0.4)); holdAt(gl, gl.armR, ck); gl.head.rotation.x = lt > 0.9 ? 0.2 : -0.2;
      const p = ease(clamp(lt / d)); look(lerp(3.4, 2.6, p), 3.3, lerp(4.4, 3.4, p), 0, 2.2, -3.0); };
  },
  witnessStare(S) {
    const { fr } = kitchen(S, { fridge: { expr: 'no' } }); const w = WIT(); w.g.position.set(-1.6, 0, 0.0); w.g.rotation.y = 0.3; S.scene.add(w.g); const cb = candy(S, 0.9); const T = 0.15;
    post = (lt) => { scanBeam([0, 4.05, -3.05], [-1.6, 3.0, 0.1], lt); if (lt > T && lt < T + 0.5) shockLines(...proj(-1.6, 3.0, 0).slice(0, 2), lt, '#86efac'); };
    return (lt, d) => { w.setExpr(lt < T ? 'flat' : 'angry'); w.armL.rotation.x = -1.2; holdAt(w, w.armL, cb); w.armR.rotation.z = 0.4 + Math.sin(lt * 8) * 0.3; w.armR.rotation.x = -1.0; w.head.rotation.y = lt < 0.6 ? -0.5 : 0.1; fr.brows(0.8);
      const p = ease(clamp(lt / d)); look(lerp(-0.2, -0.7, p), 3.3, lerp(5.6, 4.8, p), -1.3, 2.9, -0.4, lt > T && lt < T + 0.35 ? 0.06 : 0, lt); };
  },
  shopExt(S) {
    const { disp } = shopFront(S); const q = queueFolk(S, 8, 1.8);
    return (lt, d) => { q.forEach(({ c, p, i }) => { holdAt(c, c.armR, p); c.head.rotation.y = Math.sin(lt * 1.3 + i) * 0.3; c.g.position.y = Math.abs(Math.sin(lt * 4 + i)) * 0.06; });
      disp.forEach((f, i) => { f.g.rotation.y = Math.sin(lt * 6 + i) * 0.12; });
      const p = ease(clamp(lt / d)); look(lerp(-8, -4, p), lerp(9, 5, p), lerp(24, 16, p), 3, 3, -3); };
  },
  queueTrack(S) {
    shopFront(S); const q = queueFolk(S, 8, 1.8);
    return (lt, d) => { q.forEach(({ c, p, i }) => { holdAt(c, c.armR, p); c.legL.rotation.x = i % 2 ? Math.max(0, Math.sin(lt * 9 + i)) * 0.25 : 0; c.armL.rotation.x = i % 3 === 0 ? -1.4 : 0; c.head.rotation.y = Math.sin(lt * 1.6 + i) * 0.4; c.setExpr(i % 2 ? 'worried' : 'flat'); });
      const x = lerp(2.5, 8.5, ease(clamp(lt / d))); look(x + 1.4, 3.4, 8.6, x, 2.5, -1.5); };
  },
  shopInside(S) {
    const { fs } = shopInside(S); const c = customer(); c.g.position.set(-1.3, 0, 0.6); c.g.rotation.y = 0.7; S.scene.add(c.g); const k = keeper({ spk: null }); k.g.position.set(1.5, 0, 0.6); k.g.rotation.y = -0.7; S.scene.add(k.g); const dn = donut(S, 1.0);
    return (lt, d) => { c.armR.rotation.x = -2.0 + Math.sin(lt * 4) * 0.1; holdAt(c, c.armR, dn); dn.rotation.y = 0.7; c.armL.rotation.z = -0.6 - Math.sin(lt * 5) * 0.2; c.setExpr('smile'); k.setExpr('neutral'); k.head.rotation.y = Math.sin(lt) * 0.08;
      fs.forEach((f, i) => { f.setExpr(lt > 1.3 ? 'flat' : 'neutral'); f.head.rotation.x = 0; f.g.rotation.y = Math.sin(lt * 0.8 + i) * 0.05; });
      const p = ease(clamp(lt / d)); look(lerp(0.5, 0, p), 3.5, lerp(10.0, 8.8, p), 0.1, 3.0, -0.8); };
  },
  fridgesNo(S) {
    const { fs } = shopInside(S); const k = keeper(); k.g.position.set(0, 0, 0.8); S.scene.add(k.g); const c = customer({ spk: null }); c.g.position.set(-3.4, 0, 1.6); c.g.rotation.y = 0.9; S.scene.add(c.g); const dn = donut(S, 1.0);
    return (lt, d) => { fs.forEach((f, i) => { f.setExpr('no'); f.brows(0.8); f.g.rotation.y = Math.sin(lt * 12 + i * 0.4) * 0.18; f.armL.rotation.z = -1.0; f.armR.rotation.z = 1.0; f.armL.rotation.x = f.armR.rotation.x = -1.0; });
      const sh = back(clamp(lt / 0.4)); k.armL.rotation.z = -0.9 * sh; k.armR.rotation.z = 0.9 * sh; k.armL.rotation.x = k.armR.rotation.x = -0.6 * sh; k.setExpr('worried'); k.head.rotation.z = 0.12 * sh;
      c.armR.rotation.x = lerp(-1.8, -0.3, clamp(lt / 1.2)); holdAt(c, c.armR, dn); c.setExpr('shock');
      const p = ease(clamp(lt / d)); look(lerp(-2.4, 2.4, p), 3.0, 10.4, lerp(-1, 1, p), 2.7, -1.5); };
  },
  reporterFollow(S) {
    shopFront(S); const q = queueFolk(S, 8, 1.8); const r = reporter(0, 1.0, Math.PI / 2); S.scene.add(r.g);
    return (lt, d) => { q.forEach(({ c, p, i }) => { holdAt(c, c.armR, p); c.head.rotation.y = -0.5; }); const x = lerp(1.0, 4.0, lt / d); r.g.position.x = x; r.walk(lt, 0.45); r.armR.rotation.x = -2.0;
      look(x + 1.5, 3.3, 8.6, x + 1.2, 2.8, -0.5); };
  },
  reporterCam(S) {
    shopFront(S); const q = queueFolk(S, 8, 1.8); const r = reporter(4.2, 1.0, Math.PI / 2); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.25 * clamp(lt / 3));
    return (lt, d) => { q.forEach(({ c, p, i }) => { holdAt(c, c.armR, p); c.head.rotation.y = Math.sin(lt * 0.9 + i) * 0.3; c.setExpr('flat'); }); const k = easeOut(clamp(lt / 0.45)); r.g.rotation.y = lerp(Math.PI / 2, 0, k); r.armR.rotation.x = lerp(-2.0, -1.3, k); r.head.rotation.y = Math.sin(lt * 0.9) * 0.05;
      const z = lerp(10.0, 5.0, ease(clamp((lt - 0.3) / (d - 0.3)))); look(4.4, 3.2, z, 4.3, 3.0, 1.0); };
  },
  nightDoor(S) {
    houseNight(S); const dv = delivery(); dv.g.rotation.y = Math.PI * 0.85; S.scene.add(dv.g); const st = pizzaBox(1, 12); S.scene.add(st);
    return (lt, d) => { const k = clamp(lt / 1.7); dv.g.position.set(lerp(-3.2, -0.6, k), 0, lerp(5.5, 0.4, k)); if (k < 1) dv.walk(lt, 0.4); else { dv.legL.rotation.x = dv.legR.rotation.x = 0; dv.armR.rotation.x = -1.2 + Math.max(0, Math.sin((lt - 1.7) * 14)) * -0.6; }
      dv.armL.rotation.x = -1.5; if (k >= 1) dv.armR.rotation.x = -1.6 + Math.abs(Math.sin((lt - 1.7) * 12)) * 0.4; else dv.armR.rotation.x = -1.5;
      S_upd(dv); const h = dv.armL.localToWorld(V(0.8, -1.1, 0.5)); st.position.set(h.x, h.y - 0.6, h.z); st.rotation.set(0, dv.g.rotation.y, Math.sin(lt * 3) * 0.05);
      const p = ease(clamp(lt / d)); look(lerp(-7, -5, p), lerp(5.2, 4.6, p), lerp(17, 13.5, p), 0, 3.4, -2); };
  },
  pizzaStack(S) {
    houseNight(S); const dv = delivery({ expr: 'worried' }); dv.g.position.set(-0.6, 0, 0.6); dv.g.rotation.y = 0; S.scene.add(dv.g); const st = pizzaBox(1, 12, true); S.scene.add(st);
    return (lt, d) => { dv.armL.rotation.x = dv.armR.rotation.x = -1.5; S_upd(dv); st.position.set(-0.6, 1.2, 1.5); st.rotation.set(0, 0, Math.sin(lt * 2.4) * 0.06); st.rotation.x = Math.sin(lt * 1.7) * 0.03; dv.g.rotation.z = Math.sin(lt * 2.4) * 0.03;
      const p = ease(clamp(lt / d)); look(lerp(1.2, 0.8, p), 0.8, lerp(7.6, 6.8, p), -0.6, 3.0, 1.0); };
  },
  fridgeAtDoor(S) {
    const { door } = houseNight(S); const fr = makeFridge({ expr: 'smug', spk: null }); fr.g.position.set(0, 0.3, -4.6); S.scene.add(fr.g); const dv = delivery({ expr: 'shock' }); dv.g.position.set(-2.3, 0, 0.6); dv.g.rotation.y = 2.57; S.scene.add(dv.g); const st = pizzaBox(1, 12); S.scene.add(st);
    post = (lt) => { const u = clamp((lt - 0.1) / 0.4); if (u > 0) { const [x, y] = proj(0, 3, -4); glowRays(x, y, 0.45 * u); } };
    return (lt, d) => { door.rotation.y = 1.7 * back(clamp((lt - 0.1) / 0.5)); const g = clamp((lt - 0.7) / 0.5); fr.armL.rotation.x = fr.armR.rotation.x = lerp(0, -1.4, ease(g)); fr.g.position.z = lerp(-4.6, -3.9, ease(g)); fr.brows(-0.3, 0.4);
      dv.armL.rotation.x = dv.armR.rotation.x = -1.5; dv.g.position.y = lt > 0.3 && lt < 0.55 ? 0.15 : 0; S_upd(dv); const h = dv.armL.localToWorld(V(0.8, -1.1, 0.5)); const fp = V(0, 0.6, -2.9); st.position.set(lerp(h.x, fp.x, ease(g)), lerp(h.y - 0.6, fp.y, ease(g)), lerp(h.z, fp.z, ease(g))); st.rotation.y = lerp(dv.g.rotation.y, 0, g);
      const p = ease(clamp(lt / d)); look(lerp(2.8, 2.0, p), 3.6, lerp(7.6, 6.4, p), 0, 3.2, -2.5); };
  },
  fridgeReveal(S) {
    houseNight(S).door.rotation.y = 1.7; const fr = makeFridge({ expr: 'smug' }); fr.g.position.set(0, 0.3, -3.9); S.scene.add(fr.g); const st = pizzaBox(1, 12); st.position.set(0, 0.55, -2.75); S.scene.add(st);
    post = (lt) => steam([[0, 5.2, -2.9]], lt, 0.6);
    return (lt, d) => { fr.armL.rotation.x = fr.armR.rotation.x = -0.7; fr.armL.rotation.z = -0.1; fr.armR.rotation.z = 0.1; fr.brows(-0.35, 0.5); fr.head.rotation.x = lt > 1.3 ? -0.06 : 0; fr.setExpr(lt > 1.4 ? 'flat' : 'smug'); fr.g.rotation.y = Math.sin(lt * 0.9) * 0.03;
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.4, p), 4.45, lerp(1.6, 0.85, p), 0, 4.2, -3.1); };
  },
  holdReact(S) {
    houseNight(S); const dv = delivery({ expr: 'flat' }); dv.g.position.set(-0.4, 0, 0.9); dv.g.rotation.y = 0.15; S.scene.add(dv.g);
    post = (lt) => { vignette(0.35); sweat(lt, 0.1, 3.4, 1.3, 0.3); };
    return (lt, d) => { dv.setExpr('flat'); dv.armL.rotation.x = dv.armR.rotation.x = -1.5 + lt * 0.4; dv.head.rotation.y = 0.05; look(-0.2, 3.1, lerp(5.8, 5.4, lt / d), -0.4, 2.95, 0.9); };
  },
  lockOut(S) {
    const { door, lock } = doorSet(S); const fr = makeFridge({ expr: 'smug', spk: null }); fr.g.position.set(0.3, 0, -3.2); S.scene.add(fr.g); const st = pizzaBox(1, 5); S.scene.add(st);
    const o = owner({ spk: null, expr: 'neutral' }); o.g.position.set(-2.4, 0, 1.6); o.g.rotation.y = 0.6; S.scene.add(o.g); const pl = box(0.9, 0.05, 0.9, lam('#f8fafc'), false, 0.02); S.scene.add(pl); const T = 1.0, TL = 1.7;
    post = (lt) => { dust([[0, 0.2, 0.3], [0, 3.5, 0.3]], lt, T, 0.6); impactFlash(lt, T); if (lt > TL) sparkleAt([[0.95, 1.9, 0.5], [0.4, 1.3, 0.5]], lt, 0.7); };
    return (lt, d) => { const k = clamp(lt / T); door.rotation.y = lt < T ? lerp(1.55, 0, easeIn(k)) : Math.sin((lt - T) * 30) * 0.03 * Math.exp(-(lt - T) * 6); fr.armR.rotation.x = lerp(-1.6, -0.6, k); fr.armL.rotation.x = -1.4; fr.brows(-0.3, 0.4);
      S_upd(fr); st.position.set(0.3, 2.5, -2.2);
      lock.visible = lt > TL; lock.scale.setScalar(lt > TL ? back(clamp((lt - TL) / 0.25)) : 0.01);
      o.setExpr(lt > T ? 'shock' : 'smile'); o.armR.rotation.x = -1.2; holdAt(o, o.armR, pl, [0, -1.15, 0.3]); o.g.position.y = lt > T && lt < T + 0.2 ? 0.15 : 0; o.head.rotation.y = lt > T ? -0.5 : 0;
      const p = ease(clamp(lt / d)); look(lerp(2.8, 2.2, p), 3.3, lerp(8.6, 7.4, p), -0.3, 2.6, 0, lt > T && lt < T + 0.3 ? 0.08 : 0, lt); };
  },
  ownerKnock(S) {
    const { door } = doorSet(S); const o = owner({ expr: 'angry' }); o.g.position.set(0.05, 0, 0.75); o.g.rotation.y = Math.PI; S.scene.add(o.g); const fr = makeFridge({ expr: 'smug', spk: null }); fr.g.position.set(-3.2, 0, -2.6); fr.g.rotation.y = 2.3; S.scene.add(fr.g); const st = pizzaBox(1, 3); S.scene.add(st);
    return (lt, d) => { const kn = Math.abs(Math.sin(lt * 9)); o.armR.rotation.x = -1.8 + kn * 0.5; o.armL.rotation.x = -1.6; door.rotation.y = -kn * 0.01; o.head.rotation.z = Math.sin(lt * 7) * 0.05;
      fr.armL.rotation.x = fr.armR.rotation.x = -1.3; S_upd(fr); const h = fr.g.localToWorld(V(0, 2.5, 1.1)); st.position.copy(h); st.rotation.y = 2.3; fr.brows(-0.3, 0.4); fr.g.rotation.z = Math.sin(lt * 5) * 0.02;
      const p = ease(clamp(lt / d)); look(lerp(1.4, 1.1, p), 3.1, lerp(-4.2, -3.6, p), -0.2, 3.0, 0.5, 0.012, lt); };
  },
  reporterLower(S) {
    const { lock } = doorSet(S); lock.visible = true; const fr = makeFridge({ expr: 'smug', spk: null, scale: 0.9 }); fr.g.position.set(0, 0, -1.6); S.scene.add(fr.g);
    const o = owner({ spk: null, expr: 'worried' }); o.g.position.set(-1.9, 0, 0.7); o.g.rotation.y = 0.5; S.scene.add(o.g); const r = reporter(2.0, 1.6, -0.3); S.scene.add(r.g);
    return (lt, d) => { const T = 0.5; const k = easeOut(clamp((lt - T) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 2.0 ? 0.12 : 0; r.setExpr('flat');
      o.head.rotation.x = 0.3; o.armL.rotation.x = o.armR.rotation.x = 0; o.setExpr('worried'); fr.brows(-0.3, 0.4); fr.head.rotation.z = Math.sin(lt * 2) * 0.02;
      const p = ease(clamp(lt / d)); look(lerp(1.4, 1.1, p), 3.3, lerp(9.0, 7.6, p), 0.2, 2.8, 0.4); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['kitchenPush', 1.7], ['fridgeNo', 3.3], ['kidSad', 4.9], ['witnessShout', 6.2],
  ['scanBeam', 8.0], ['cakeBeg', 10.4], ['fridgeDenied', 13.1], ['manReact', 14.3], ['reporterKitchen', 15.1],
  ['passwordWide', 18.3], ['fridgePassword', 21.25], ['girlAnswer', 23.1], ['doorOpen', 24.7], ['witnessStare', 26.5],
  ['shopExt', 28.6], ['queueTrack', 30.6], ['shopInside', 32.3], ['fridgesNo', 34.5], ['reporterFollow', 36.4], ['reporterCam', 37.6],
  ['nightDoor', 40.7, { night: true }], ['pizzaStack', 43.0, { night: true }], ['fridgeAtDoor', 44.8, { night: true }], ['fridgeReveal', 46.3, { night: true }], ['holdReact', 49.0, { night: true }],
  ['lockOut', 50.4], ['ownerKnock', 53.2], ['reporterLower', 55.0],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(["REFRIGERATORS", "UNHEALTHY", "SNACKS", "WHY", "BING", "BONG", "COOKED", "FRIDGE", "SCANS", "CAKE", "DENIED", "NORMAL", "PASSWORDS", "SALAD", "PASSWORD", "LETTUCE", "GRANTED", "HAND", "APPLIANCE", "SHOP", "DONUTS", "NO", "EXPLANATION", "TWELVE", "PIZZAS", "TREAT", "BUSINESS", "LOCKED", "KITCHEN"]);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], f: ['FRIDGE', '#5eead4'], k: ['HUNGRY MAN', '#7dd3fc'], g: ['KID', '#f9a8d4'], c: ['CUSTOMER', '#f9a8d4'], s: ['SHOPKEEPER', '#fde047'], o: ['OWNER', '#7dd3fc'] };
