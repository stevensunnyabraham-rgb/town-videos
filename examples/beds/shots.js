// ================= Episode 28: Beds go on strike =================
// ---------- the living bed ----------
const BEDC = [['#f8fafc', '#fb7185'], ['#e0f2fe', '#38bdf8'], ['#fef9c3', '#a3e635'], ['#f5f3ff', '#a78bfa'], ['#fff7ed', '#fb923c'], ['#ecfeff', '#2dd4bf']];
function livingBed(o = {}) {
  const king = !!o.king; const w = king ? 3.6 : 2.2, L = king ? 4.0 : 3.6;
  const wood = lam(o.wood || (king ? '#7c2d12' : '#92400e')), [mc, bc] = o.col || BEDC[0];
  let expr = o.expr || 'smug', acc = o.acc || '', open = false; const fcol = o.face || '#fde68a';
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const frame = box(w, 0.4, L, wood); frame.position.y = 0.75; body.add(frame);
  const mat = box(w - 0.1, 0.5, L - 0.1, lam(mc)); mat.position.y = 1.2; body.add(mat);
  const blanket = box(w + 0.08, 0.2, L - 1.2, lam(bc)); blanket.position.set(0, 1.55, 0.6); body.add(blanket);
  const fold = box(w + 0.1, 0.24, 0.35, lam('#ffffff'), false, 0.03); fold.position.set(0, 1.6, -L / 2 + 1.25); body.add(fold);
  const pillow = box(w * 0.62, 0.32, 0.75, lam('#ffffff')); pillow.position.set(0, 1.62, -L / 2 + 0.6); body.add(pillow);
  const legs = [];
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const Lg = new THREE.Group(); Lg.position.set(sx * (w / 2 - 0.22), 0.6, sz * (L / 2 - 0.25)); const l = box(0.26, 0.62, 0.26, wood, true, 0.035); l.position.y = -0.3; Lg.add(l); body.add(Lg); legs.push(Lg); });
  const head = new THREE.Group(); head.position.set(0, 0, -L / 2 + 0.1); body.add(head);
  const hb = box(w + 0.2, 3.0, 0.26, wood); hb.position.y = 1.5; head.add(hb);
  const cap = box(w + 0.4, 0.22, 0.4, lam(king ? '#facc15' : '#78350f'), false, 0.03); cap.position.y = 3.05; head.add(cap);
  const ps = king ? 1.55 : 1.25;
  const fm = new THREE.MeshToonMaterial({ map: faceTex(fcol, expr, acc, false, false), gradientMap: grad });
  const fp = new THREE.Mesh(new THREE.BoxGeometry(ps, ps, 0.06), [lam(fcol), lam(fcol), lam(fcol), lam(fcol), fm, lam(fcol)]); addOutline(fp, 0.04); fp.position.set(0, 2.2, 0.16); head.add(fp);
  let mask = null; if (o.mask) { mask = box(ps * 1.05, ps * 0.34, 0.08, lam('#111827'), false, 0.03); mask.position.set(0, 2.2 + ps * 0.12, 0.22); head.add(mask); }
  if (o.s) g.scale.setScalar(o.s);
  const api = { g, body, head, legs, mask, pillow, blanket, spk: o.spk === undefined ? null : o.spk, L, w,
    setExpr(e, a = acc) { if (e === expr && a === acc) return; expr = e; acc = a; fm.map = faceTex(fcol, e, acc, false, open); fm.needsUpdate = true; },
    setMouth(op) { if (op === open) return; open = op; fm.map = faceTex(fcol, expr, acc, false, op); fm.needsUpdate = true; },
    scuttle(t, amp = 0.45, sp = 16) { legs.forEach((Lg, i) => { const ph = (i === 0 || i === 3) ? 0 : Math.PI; Lg.rotation.z = Math.sin(t * sp + ph) * amp; Lg.rotation.x = Math.cos(t * sp + ph) * amp * 0.4; }); body.position.y = Math.abs(Math.sin(t * sp)) * 0.16; body.rotation.z = Math.sin(t * sp) * 0.04; },
    still() { legs.forEach(Lg => { Lg.rotation.z = 0; Lg.rotation.x = 0; }); body.position.y = 0; body.rotation.z = 0; },
  };
  if (api.spk || o.track) CHARS.push(api);
  return api;
}
const bedAt = (S, x, z, ry = 0, o = {}) => { const b = livingBed(o); b.g.position.set(x, 0, z); b.g.rotation.y = ry; S.scene.add(b.g); return b; };
// ---------- the mattress union leader ----------
const checkTex = canvasTex(256, 384, (g, w, h) => { g.fillStyle = '#2563eb'; g.fillRect(0, 0, w, h); g.fillStyle = '#60a5fa'; for (let y = 0; y < 12; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2) g.fillRect(x * 32, y * 32, 32, 32); g.strokeStyle = '#1e3a8a'; g.lineWidth = 3; for (let x = 0; x <= 8; x++) { g.beginPath(); g.moveTo(x * 32, 0); g.lineTo(x * 32, h); g.stroke(); } for (let y = 0; y <= 12; y++) { g.beginPath(); g.moveTo(0, y * 32); g.lineTo(w, y * 32); g.stroke(); } g.strokeStyle = '#eff6ff'; g.setLineDash([10, 8]); g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20); });
function leader(o = {}) {
  let expr = o.expr || 'flat', acc = '', open = false; const fcol = '#dbeafe';
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const cm = new THREE.MeshToonMaterial({ map: checkTex, gradientMap: grad }), side = lam('#1d4ed8');
  const mt = new THREE.Mesh(new THREE.BoxGeometry(2.3, 3.5, 0.7), [side, side, side, side, cm, cm]); mt.castShadow = true; addOutline(mt, 0.05); mt.position.y = 2.25; body.add(mt);
  const legs = [-0.6, 0.6].map(x => { const Lg = new THREE.Group(); Lg.position.set(x, 0.6, 0); const l = box(0.4, 0.62, 0.4, lam('#111827'), true, 0.03); l.position.y = -0.3; Lg.add(l); body.add(Lg); return Lg; });
  const arms = [-1, 1].map(s => { const A = new THREE.Group(); A.position.set(s * 1.3, 2.9, 0); const a = box(0.34, 1.3, 0.4, side, true, 0.03); a.position.y = -0.6; A.add(a); const hnd = box(0.4, 0.34, 0.44, lam('#eff6ff'), false, 0.03); hnd.position.y = -1.3; A.add(hnd); body.add(A); return A; });
  const head = new THREE.Group(); head.position.y = 0; body.add(head);
  const fm = new THREE.MeshToonMaterial({ map: faceTex(fcol, expr, '', false, false), gradientMap: grad });
  const fp = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 0.06), [lam(fcol), lam(fcol), lam(fcol), lam(fcol), fm, lam(fcol)]); addOutline(fp, 0.04); fp.position.set(0, 3.0, 0.38); head.add(fp);
  const brows = [-1, 1].map(s => { const b = box(0.5, 0.12, 0.08, lam('#0f172a'), false, 0.02); b.position.set(s * 0.36, 3.86, 0.42); head.add(b); return b; });
  const pil = box(2.1, 0.55, 1.0, lam('#ffffff')); pil.position.set(0, 4.3, 0); head.add(pil);
  [-1, 1].forEach(s => { const c = box(0.3, 0.3, 0.3, lam('#f1f5f9'), false, 0.02); c.position.set(s * 1.05, 4.3, 0.45); head.add(c); });
  const badge = labelBox(0.9, 0.9, 0.06, ['BED', 'UNION'], '#facc15', '#111827', 120); badge.position.set(-0.55, 1.45, 0.38); body.add(badge);
  if (o.s) g.scale.setScalar(o.s);
  const api = { g, body, head, legs, arms, brows, pil, spk: o.spk === undefined ? 'b' : o.spk,
    setExpr(e) { if (e === expr) return; expr = e; fm.map = faceTex(fcol, e, acc, false, open); fm.needsUpdate = true; },
    setMouth(op) { if (op === open) return; open = op; fm.map = faceTex(fcol, expr, acc, false, op); fm.needsUpdate = true; },
    brow(up = 0, tilt = 0) { brows.forEach((b, i) => { const s = i ? 1 : -1; b.position.y = 3.86 + up * 0.15; b.rotation.z = s * tilt; }); },
    walk(t, amp = 0.5) { legs.forEach((Lg, i) => Lg.rotation.x = Math.sin(t * 9 + i * Math.PI) * amp); arms.forEach((A, i) => A.rotation.x = -Math.sin(t * 9 + i * Math.PI) * amp); body.position.y = Math.abs(Math.cos(t * 9)) * 0.1; },
  };
  CHARS.push(api); return api;
}
// ---------- the pillow ----------
function pillowChar(o = {}) {
  let expr = o.expr || 'smug', open = false; const fcol = '#ffffff';
  const g = new THREE.Group(); const head = new THREE.Group(); g.add(head);
  const fm = new THREE.MeshToonMaterial({ map: faceTex('#f8fafc', expr, '', true, false), gradientMap: grad });
  const wm = lam('#f8fafc');
  const p = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.3, 1.2), [wm, wm, wm, wm, fm, wm]); p.castShadow = true; addOutline(p, 0.05); p.position.y = 0.65; head.add(p);
  [[-1, 1], [1, 1], [-1, 0], [1, 0]].forEach(([sx, sy]) => { const c = box(0.34, 0.34, 0.5, lam('#e2e8f0'), false, 0.03); c.position.set(sx * 1.25, sy * 1.3, 0); head.add(c); });
  const bow = box(0.5, 0.26, 0.1, lam('#dc2626'), false, 0.02); bow.position.set(0, 0.12, 0.62); head.add(bow);
  if (o.s) g.scale.setScalar(o.s);
  const api = { g, head, spk: o.spk === undefined ? 'p' : o.spk,
    setExpr(e) { if (e === expr) return; expr = e; fm.map = faceTex('#f8fafc', e, '', true, open); fm.needsUpdate = true; },
    setMouth(op) { if (op === open) return; open = op; fm.map = faceTex('#f8fafc', expr, '', true, op); fm.needsUpdate = true; },
    squash(k) { head.scale.set(1 + k * 0.08, 1 - k * 0.1, 1 + k * 0.08); },
  };
  CHARS.push(api); return api;
}
// ---------- props & helpers ----------
function bubbleTxt(x, y, text, lt, t0, o = {}) { if (lt < t0) return; const s = back(clamp((lt - t0) / 0.25)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? -0.05); const fs = o.size || 56; ctx.font = `900 ${fs}px Cap`; const w = ctx.measureText(text).width + fs; const h = fs * 1.6; ctx.fillStyle = o.bg || '#fde047'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.fg || '#111'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); ctx.restore(); }
function feathersFly(x, y, lt, t0, dur = 1.6, n = 14) { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 4; for (let i = 0; i < n; i++) { const a = i * 2.39; const r = 60 + k * (240 + (i % 4) * 60); const xx = x + Math.cos(a) * r + Math.sin(lt * 5 + i) * 30, yy = y - Math.sin(a) * r * 0.6 + k * k * 260; ctx.globalAlpha = 1 - k * 0.8; ctx.save(); ctx.translate(xx, yy); ctx.rotate(Math.sin(lt * 4 + i) * 0.8); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(0, 0, 26, 10, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); } ctx.restore(); }
function shards(x, y, lt, t0, dur = 1.0) { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 4; for (let i = 0; i < 16; i++) { const a = i * 0.9 + 0.2; const r = 50 + k * (300 + (i % 3) * 90); ctx.globalAlpha = 1 - k; ctx.fillStyle = i % 2 ? '#bae6fd' : '#e0f2fe'; ctx.save(); ctx.translate(x + Math.cos(a) * r, y - Math.sin(a) * r * 0.7 + k * k * 380); ctx.rotate(lt * 6 + i); ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(16, 14); ctx.lineTo(-14, 10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } ctx.restore(); }
function pj(i, o = {}) { const c = ['#93c5fd', '#f9a8d4', '#a7f3d0', '#fde68a', '#c4b5fd'][i % 5]; return folk(i, { shirt: c, pants: c, collar: '#ffffff', expr: 'flat', ...o }); }
function nightcap(c, col = '#60a5fa') { const a = box(1.15, 0.4, 1.15, lam(col), false, 0.03); a.position.y = 1.2; c.head.add(a); const b = box(0.7, 0.35, 0.7, lam(col), false, 0.03); b.position.set(0.15, 1.5, -0.1); b.rotation.z = -0.4; c.head.add(b); const pom = box(0.3, 0.3, 0.3, lam('#ffffff'), false, 0.02); pom.position.set(0.55, 1.6, -0.1); c.head.add(pom); }
function student(o = {}) { const c = makeChar({ shirt: '#f97316', pants: '#1e3a8a', hair: '#111', skin: '#8d5a3b', expr: 'flat', spk: 't', collar: '#fdba74', ...o }); const bk = box(0.5, 0.7, 0.16, lam('#16a34a'), false, 0.03); bk.position.set(0, -1.2, 0.3); c.armL.add(bk); c.book = bk; return c; }
function guestLady(o = {}) { const c = makeChar({ shirt: '#f8fafc', coat: '#f8fafc', pants: '#f1f5f9', hair: '#7c2d12', long: true, lashes: true, skin: '#f1c27d', expr: 'angry', spk: 'g', collar: '#e2e8f0', belt: '#f472b6', ...o }); const tw = box(1.2, 0.5, 1.2, lam('#f472b6'), false, 0.03); tw.position.y = 1.3; c.head.add(tw); return c; }
function clerk(o = {}) { return makeChar({ shirt: '#f8fafc', jacket: '#b91c1c', tie: '#facc15', pants: '#111827', hair: '#111', skin: '#e0ac69', expr: 'nervous', spk: null, ...o }); }
function lieDown(c, y = 0.36) { c.g.rotation.x = -Math.PI / 2; c.g.position.y = y; }
// ---------- sets ----------
function bedroomSet(S, o = {}) {
  room(S, 12, 11, 6.5, o.wall || '#c7d2fe', '#a16207', { light: o.light ?? 20, ceil: '#eef2ff' });
  const win = labelBox(2.4, 2.0, 0.1, [''], '#1e3a8a', '#fff', 10); win.position.set(3.2, 3.8, -5.35); S.scene.add(win);
  const moon = box(0.5, 0.5, 0.05, lam('#fef9c3', { emissive: 0x666633 }), false, 0.02); moon.position.set(3.7, 4.3, -5.28); S.scene.add(moon);
  [-1, 1].forEach(s => { const cu = box(0.5, 2.6, 0.12, lam('#f472b6'), false, 0.03); cu.position.set(3.2 + s * 1.45, 3.8, -5.25); S.scene.add(cu); });
  const ns = box(1.0, 1.2, 1.0, lam('#a16207')); ns.position.set(-3.6, 0.6, -4.2); S.scene.add(ns);
  const clk = labelBox(0.9, 0.55, 0.4, ['3:00'], '#111', '#ef4444', 110); clk.position.set(-3.6, 1.5, -4.1); S.scene.add(clk);
  const rug = box(5, 0.05, 3.2, lam('#fcd34d'), false, 0); rug.position.set(0, 0.12, 1.6); S.scene.add(rug);
  const pic = labelBox(1.6, 1.1, 0.08, ['HOME'], '#fef3c7', '#1d4ed8', 90); pic.position.set(-3.0, 4.0, -5.35); S.scene.add(pic);
}
function dormSet(S) {
  room(S, 12, 11, 6.5, '#fed7aa', '#64748b', { light: 20, ceil: '#fff7ed' });
  const desk = box(2.6, 0.2, 1.3, lam('#78350f')); desk.position.set(3.6, 1.6, -4.3); S.scene.add(desk);
  [-1, 1].forEach(s => { const l = box(0.15, 1.5, 1.2, lam('#78350f'), false, 0.02); l.position.set(3.6 + s * 1.2, 0.75, -4.3); S.scene.add(l); });
  const lap = box(1.0, 0.08, 0.7, lam('#334155'), false, 0.02); lap.position.set(3.4, 1.75, -4.2); S.scene.add(lap); const scr = box(1.0, 0.7, 0.06, lam('#22d3ee', { emissive: 0x115566 }), false, 0.02); scr.position.set(3.4, 2.1, -4.55); S.scene.add(scr);
  for (let i = 0; i < 5; i++) { const b = box(0.9, 0.18, 0.7, lam(['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7'][i]), false, 0.02); b.position.set(4.5, 1.8 + i * 0.19, -4.3); b.rotation.y = i * 0.2; S.scene.add(b); }
  const pen = labelBox(2.6, 0.8, 0.06, ['GO TEAM'], '#7c3aed', '#fde047', 90); pen.position.set(-3.4, 4.4, -5.35); S.scene.add(pen);
  const po = labelBox(1.5, 2.0, 0.06, ['EXAM', 'WEEK'], '#fef08a', '#dc2626', 100); po.position.set(0.6, 4.2, -5.35); S.scene.add(po);
  const cup = box(0.3, 0.38, 0.3, lam('#ffffff'), false, 0.02); cup.position.set(2.7, 1.9, -4.0); S.scene.add(cup);
}
function hallSet2(S) {
  room(S, 8, 26, 6.5, '#fde68a', '#94a3b8', { light: 22, ceil: '#fff7ed' });
  for (let i = 0; i < 4; i++) [-1, 1].forEach(s => { const d = box(0.15, 3.2, 1.6, lam('#92400e')); d.position.set(s * 3.9, 1.6, -9 + i * 5); S.scene.add(d); const n = labelBox(0.06, 0.4, 0.7, [''], '#fde047', '#111', 10); n.position.set(s * 3.8, 3.6, -9 + i * 5); S.scene.add(n); });
  const sg = labelBox(3.4, 0.8, 0.08, ['DORM HALL'], '#1e3a8a', '#ffffff', 90); sg.position.set(0, 5.2, -12.85); S.scene.add(sg);
}
function lobbySet(S, o = {}) {
  const wm = lam('#fde68a'), D = 18, Wd = 22, Hh = 8;
  const f = box(Wd, 0.2, D, lam('#7f1d1d'), false, 0); f.receiveShadow = true; S.scene.add(f);
  for (let x = -10; x <= 10; x += 2) { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.05, D), lam('#991b1b')); t.rotation.x = -Math.PI / 2; t.position.set(x, 0.11, 0); S.scene.add(t); }
  const rug = box(6, 0.05, 10, lam('#facc15'), false, 0); rug.position.set(0, 0.13, 1); S.scene.add(rug);
  [-1, 1].forEach(s => { const sd = box(0.2, Hh, D, wm, false, 0); sd.position.set(s * Wd / 2, Hh / 2, 0); S.scene.add(sd); });
  const zb = -D / 2; const bw = (x0, x1, y0, y1) => { const b = box(x1 - x0, y1 - y0, 0.2, wm, false, 0); b.position.set((x0 + x1) / 2, (y0 + y1) / 2, zb); S.scene.add(b); };
  bw(-11, 4.5, 0, Hh); bw(4.5, 9, 0, 1.2); bw(4.5, 9, 4.8, Hh); bw(9, 11, 0, Hh);
  // window frame
  const fr = lam('#f8fafc'); [[6.75, 1.2, 4.7, 0.2], [6.75, 4.8, 4.7, 0.2]].forEach(([x, y, w, h]) => { const b = box(w, h, 0.4, fr, false, 0.03); b.position.set(x, y, zb + 0.1); S.scene.add(b); }); [4.45, 9.05].forEach(x => { const b = box(0.2, 3.8, 0.4, fr, false, 0.03); b.position.set(x, 3.0, zb + 0.1); S.scene.add(b); });
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 3.6), new THREE.MeshBasicMaterial({ color: '#bae6fd', transparent: true, opacity: 0.35 })); glass.position.set(6.75, 3.0, zb + 0.05); S.scene.add(glass);
  tree(S, 6, -15, 1.1); tree(S, 9, -20, 1.3); cloud(S, 8, 14, -40, 1.5);
  if (!o.noCeil) { const c = box(Wd, 0.2, D, lam('#fef3c7'), false, 0); c.position.y = Hh; S.scene.add(c); }
  const pl = new THREE.PointLight(0xfff0d0, o.light ?? 26, 44, 1.3); pl.position.set(0, Hh - 1.2, 2); S.scene.add(pl);
  // desk and sign
  const desk = box(7, 1.6, 1.4, lam('#78350f')); desk.position.set(-2, 0.8, -5.6); S.scene.add(desk);
  const dt = box(7.3, 0.16, 1.6, lam('#facc15'), false, 0.03); dt.position.set(-2, 1.68, -5.6); S.scene.add(dt);
  const bell = box(0.35, 0.22, 0.35, lam('#fbbf24'), false, 0.02); bell.position.set(-0.2, 1.87, -5.3); S.scene.add(bell);
  const sg = labelBox(7, 1.2, 0.1, ['GRAND HOTEL'], '#7f1d1d', '#fde047', 110); sg.position.set(-2.5, 6.2, zb + 0.15); S.scene.add(sg);
  const keys = box(3.2, 1.6, 0.1, lam('#92400e'), false, 0.03); keys.position.set(-2, 3.6, zb + 0.15); S.scene.add(keys); for (let i = 0; i < 8; i++) { const k = box(0.18, 0.3, 0.06, lam('#fde047'), false, 0.01); k.position.set(-3.3 + (i % 4) * 0.85, 3.9 - Math.floor(i / 4) * 0.6, zb + 0.24); S.scene.add(k); }
  // chandelier
  const ch = box(2.4, 0.3, 2.4, lam('#facc15'), false, 0.03); ch.position.set(0, 6.8, 0); S.scene.add(ch); for (let i = 0; i < 4; i++) { const c = box(0.2, 0.5, 0.2, lam('#fef9c3', { emissive: 0x887733 }), false, 0.02); c.position.set(-0.9 + (i % 2) * 1.8, 7.1, -0.9 + Math.floor(i / 2) * 1.8); S.scene.add(c); } const rod = box(0.1, 1.0, 0.1, lam('#a16207'), false, 0.01); rod.position.set(0, 7.5, 0); S.scene.add(rod);
  // plants and cart
  [[-9.5, -7.5], [9.6, -7.2], [-9.5, 6]].forEach(([x, z]) => { const p = box(0.9, 1.0, 0.9, lam('#b45309')); p.position.set(x, 0.5, z); S.scene.add(p); const l = box(1.4, 1.6, 1.4, lam('#16a34a')); l.position.set(x, 1.8, z); S.scene.add(l); });
  const cart = new THREE.Group(); const cb = box(2.2, 0.15, 1.2, lam('#facc15'), false, 0.03); cb.position.y = 0.5; cart.add(cb); [-1, 1].forEach(s => { const p = box(0.1, 2.4, 0.1, lam('#facc15'), false, 0.02); p.position.set(s * 1.0, 1.7, 0); cart.add(p); }); const top = box(2.2, 0.12, 0.12, lam('#facc15'), false, 0.02); top.position.y = 2.9; cart.add(top); const s1 = box(0.9, 1.1, 0.5, lam('#1d4ed8')); s1.position.set(-0.5, 1.1, 0); cart.add(s1); const s2 = box(0.8, 0.8, 0.45, lam('#dc2626')); s2.position.set(0.5, 0.95, 0); cart.add(s2); cart.position.set(-8, 0, -1); cart.rotation.y = 0.4; S.scene.add(cart);
}
function negotiationRoom(S) {
  room(S, 16, 13, 7, '#e7e5e4', '#1e3a8a', { light: 22, ceil: '#f5f5f4' }); const fw = box(16, 7, 0.2, lam('#e7e5e4'), false, 0); fw.position.set(0, 3.5, 6.5); S.scene.add(fw); const dr = box(2, 3.4, 0.1, lam('#78350f'), false, 0.03); dr.position.set(-4, 1.7, 6.35); S.scene.add(dr);
  const tb = box(8, 0.25, 2.6, lam('#78350f')); tb.position.set(0, 1.55, -1.2); S.scene.add(tb);
  [-1, 1].forEach(s => { const l = box(0.3, 1.45, 0.3, lam('#78350f'), false, 0.02); l.position.set(s * 3.6, 0.72, -1.2); S.scene.add(l); });
  const bn = labelBox(6.4, 1.0, 0.1, ['PEACE TALKS'], '#1e3a8a', '#fde047', 100); bn.position.set(0, 5.8, -6.35); S.scene.add(bn);
  [-5, 5].forEach((x, i) => { const p = box(0.12, 4.6, 0.12, lam('#facc15'), false, 0.02); p.position.set(x, 2.3, -5.6); S.scene.add(p); const fl = box(1.3, 0.9, 0.05, lam(i ? '#16a34a' : '#dc2626'), false, 0.02); fl.position.set(x + 0.68, 4.1, -5.6); S.scene.add(fl); });
  [[-1.2, 0], [1.2, 0]].forEach(([x]) => { const p = box(0.8, 0.12, 1.1, lam('#f8fafc'), false, 0.02); p.position.set(x, 1.72, -0.5); S.scene.add(p); });
  const wg = box(0.3, 0.5, 0.3, lam('#bae6fd', { transparent: true, opacity: 0.8 }), false, 0.02); wg.position.set(2.6, 1.95, -1.0); S.scene.add(wg);
  // chairs
  const bst = box(1.4, 0.6, 1.3, lam('#d97706')); bst.position.set(0, 1.4, -3.3); S.scene.add(bst); const ch1 = box(1.3, 0.2, 1.3, lam('#7f1d1d')); ch1.position.set(0, 1.0, -3.3); S.scene.add(ch1); const cb1 = box(1.3, 1.9, 0.2, lam('#7f1d1d')); cb1.position.set(0, 1.9, -3.95); S.scene.add(cb1);
}
function storeStreet(S) {
  sidewalk(S); town(S, { rows: [[-4, 7], [-16, 7]], minF: 1, maxF: 2, seed: 8, spacing: 9, skip: (x, z) => z === -4 && Math.abs(x) < 11 }); [-13.5, 13.5].forEach(x => tree(S, x, -0.8, 0.7)); lamp(S, -9, 3.1); lamp(S, 9, 3.1); cloud(S, -14, 20, -10, 1.6); cloud(S, 12, 20, -14, 1.8);
  const b = box(16, 6.5, 5, lam('#e0e7ff')); b.position.set(0, 3.25, -8.2); S.scene.add(b);
  const sg = labelBox(9, 1.3, 0.12, ['MATTRESS STORE'], '#1d4ed8', '#ffffff', 100); sg.position.set(0, 5.5, -5.6); S.scene.add(sg);
  const gl = box(10, 3.2, 0.1, lam('#bae6fd'), false, 0.03); gl.position.set(0, 2.0, -5.65); S.scene.add(gl);
  const dr = box(2, 3.2, 0.12, lam('#1e3a8a'), false, 0.03); dr.position.set(5.5, 1.6, -5.6); S.scene.add(dr);
}
function sign(text, col = '#fde047', fg = '#111') { const g = new THREE.Group(); const st = box(0.14, 2.6, 0.14, lam('#92400e'), false, 0.02); st.position.y = 1.3; g.add(st); const b = labelBox(1.9, 1.0, 0.08, text, col, fg, 70); b.position.y = 2.8; g.add(b); return g; }
function suiteSet(S, o = {}) {
  room(S, 14, 12, 6.5, '#e9d5ff', '#4c1d95', { light: o.light ?? 20, ceil: '#faf5ff' });
  const sg = labelBox(3.6, 0.8, 0.08, ['ROYAL SUITE'], '#facc15', '#4c1d95', 90); sg.position.set(0, 5.6, -5.85); S.scene.add(sg);
  const tv = box(3.0, 1.7, 0.15, lam('#111827')); tv.position.set(-4.2, 3.6, -5.8); S.scene.add(tv); const sc = box(2.7, 1.45, 0.04, lam('#60a5fa', { emissive: 0x224488 }), false, 0); sc.position.set(-4.2, 3.6, -5.7); S.scene.add(sc);
  const rs = box(1.6, 1.0, 1.0, lam('#f8fafc')); rs.position.set(5.2, 0.5, -3.5); S.scene.add(rs); const dome = box(0.8, 0.5, 0.8, lam('#cbd5e1'), false, 0.02); dome.position.set(5.2, 1.25, -3.5); S.scene.add(dome);
  const rug = box(8, 0.05, 6, lam('#f0abfc'), false, 0); rug.position.set(0, 0.12, -0.5); S.scene.add(rug);
  const choc = box(0.5, 0.1, 0.5, lam('#7c2d12'), false, 0.02); choc.position.set(5.0, 1.55, -3.3); S.scene.add(choc);
}
// ---------- shots ----------
const SHOTS = {
  // 0-1.7 wide street: a bed trots across the road, a man in pajamas chasing it
  streetOpen(S) {
    street(S, 4); const b = bedAt(S, -3, 6.2, 0, { col: BEDC[1], expr: 'smug', track: true }); const m = pj(0); nightcap(m); m.g.position.set(-8, 0, 6.6); m.g.rotation.y = Math.PI / 2; S.scene.add(m.g); const ps = peds(S, 2, 3, -6);
    post = (lt) => dust([[b.g.position.x - 1.2, 0.3, 6.6]], (lt % 0.6) + 0.1, 0.1, 0.6);
    return (lt, d) => { walkPeds(ps, lt, 1.2); b.g.position.x = -3 + lt * 3.2; b.scuttle(lt); m.g.position.x = -8.5 + lt * 3.6; m.walk(lt * 1.4, 0.8); m.armL.rotation.x = -2.5; m.setExpr('shock'); ps.forEach(p => p.c.head.rotation.y = 0.8);
      const p = ease(clamp(lt / d)); look(lerp(-1, 0.5, p), lerp(8.5, 5.0, p), lerp(25, 17, p), lerp(-2, 0.5, p), 1.8, 5.5); };
  },
  // 1.7-3.4 bedroom: a man lies down, the bed bucks him straight off onto the rug
  bedBuck(S) {
    bedroomSet(S); const b = bedAt(S, 0, -2.6, 0, { col: BEDC[0], expr: 'neutral', track: true }); const m = pj(1, { expr: 'smile' }); nightcap(m, '#f472b6'); S.scene.add(m.g); const T = 0.7;
    post = (lt) => { if (lt > T && lt < T + 0.12) impactFlash(lt, T); if (lt > T + 0.35) bubbleTxt(...proj(1.2, 1.6, 1.0).slice(0, 2), 'BONK', lt, T + 0.35, { size: 60, bg: '#ffffff', rot: 0.12 }); feathersFly(...proj(0, 2.2, -2.2).slice(0, 2), lt, T, 1.0, 10); };
    return (lt, d) => { b.setExpr(lt < T - 0.1 ? 'smug' : 'angry');
      if (lt < T) { m.g.rotation.x = -Math.PI / 2; m.g.position.set(0, 1.75, -2.9); m.setExpr('smile'); b.body.position.y = 0; b.body.rotation.x = 0; }
      else { const k = clamp((lt - T) / 0.55); b.body.rotation.x = Math.sin(clamp((lt - T) / 0.35) * Math.PI) * -0.35; b.body.position.y = Math.sin(clamp((lt - T) / 0.35) * Math.PI) * 0.5; m.g.rotation.x = lerp(-Math.PI / 2, -Math.PI * 2.1, easeOut(k)); m.g.position.set(lerp(0, 0.6, k), 1.75 + Math.sin(k * Math.PI) * 2.6 - k * 1.4, lerp(-2.9, 1.6, k)); m.setExpr('shock'); if (k >= 1) { m.g.rotation.x = -Math.PI / 2; m.g.position.y = 0.45; } }
      const p = ease(clamp(lt / d)); look(lerp(4.5, 5.2, p), lerp(5.0, 4.4, p), lerp(7.5, 6.6, p), 0, 1.6, -1.2, lt > T && lt < T + 0.4 ? 0.09 : 0, lt); };
  },
  // 3.4-4.6 close on the bed's headboard face: smug, arms-crossed energy
  bedFace(S) {
    bedroomSet(S); const b = bedAt(S, 0, -2.6, 0, { col: BEDC[0], expr: 'smug', track: true });
    post = (lt) => { if (lt > 0.5) wink(...proj(0.35, 4.5, -4.2).slice(0, 2), lt, 0.5); };
    return (lt, d) => { b.setExpr(lt > 0.55 ? 'smile' : 'smug'); b.head.rotation.x = Math.sin(lt * 3) * 0.03; b.body.rotation.z = Math.sin(lt * 5) * 0.04; b.pillow.rotation.y = Math.sin(lt * 4) * 0.2; b.pillow.position.y = 1.62 + Math.abs(Math.sin(lt * 6)) * 0.15;
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.4, p), 3.0, lerp(1.4, 0.6, p), 0, 2.35, -4.5); };
  },
  // 4.6-5.7 low angle: a parade of beds marches down main street
  bedParade(S) {
    street(S, 6); const bs = [0, 1, 2, 3].map(i => bedAt(S, -12 + i * 4.6, 5.6 + (i % 2) * 1.4, 0, { col: BEDC[i + 1], expr: i % 2 ? 'smile' : 'smug', s: 0.9 }));
    post = (lt) => dust(bs.map(b => [b.g.position.x - 1.2, 0.3, b.g.position.z + 0.8]), (lt % 0.5) + 0.1, 0.1, 0.5);
    return (lt, d) => { bs.forEach((b, i) => { b.g.position.x = -10 + i * 4.6 + lt * 5; b.scuttle(lt + i * 0.2, 0.55, 17); });
      const p = ease(clamp(lt / d)); look(lerp(-3, 1, p), 2.0, 17, lerp(-2, 2, p), 2.2, 5.5); };
  },
  // 5.7-8.3 the witness freezes, then shouts; beds run behind him
  witnessShout(S) {
    street(S, 5); const w = WIT(); w.g.position.set(0, 0, 1.6); w.g.rotation.y = 0.12; S.scene.add(w.g); const bs = [0, 1].map(i => bedAt(S, -12, 6.0 + i * 1.6, 0, { col: BEDC[i + 3], expr: 'smile', s: 0.85 })); const T = 0.2;
    post = (lt) => { if (lt > T && lt < T + 1.5) shockLines(...proj(0, 3.2, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { bs.forEach((b, i) => { b.g.position.x = -9 + lt * 8 - i * 4; b.scuttle(lt + i, 0.55, 17); });
      if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armR.rotation.z = 2.4 + Math.sin(lt * 12) * 0.2; w.armL.rotation.z = -2.4 - Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 7)) * 0.35 * Math.exp(-(lt - T) * 1.4) : 0;
      look(lerp(0.6, 0.2, easeOut(clamp(lt / d))), 3.4, lerp(11, 7.2, easeOut(clamp(lt / 0.9))), 0, 2.9, 2.0, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  // 8.3-10.1 dorm: a zombie-tired student shuffles toward his bed
  dormWide(S) {
    dormSet(S); const b = bedAt(S, -1.4, -2.8, 0, { col: BEDC[2], expr: 'neutral', track: true }); const t = student(); t.g.position.set(2.2, 0, 2.2); t.g.rotation.y = -2.3; S.scene.add(t.g);
    post = (lt) => { if (lt > 0.3) zzz(...proj(2.4, 4.0, 1.8).slice(0, 2), lt, 0.3); };
    return (lt, d) => { const k = clamp(lt / d); t.g.position.x = lerp(2.2, 0.6, k); t.g.position.z = lerp(2.2, 0.2, k); t.walk(lt * 0.5, 0.25); t.head.rotation.x = 0.3 + Math.sin(lt * 2) * 0.1; t.g.rotation.z = Math.sin(lt * 2.2) * 0.08; t.armR.rotation.x = -0.3; t.setExpr('flat');
      b.setExpr(lt > 1.0 ? 'side' : 'neutral'); b.head.rotation.y = lt > 1.0 ? 0.15 : 0;
      const p = ease(clamp(lt / d)); look(lerp(-3.8, -3.2, p), lerp(5.0, 4.6, p), lerp(7.0, 6.2, p), -0.2, 1.9, -1.4); };
  },
  // 10.1-11.7 he flops face-first; the mattress slides out from under him and scuttles out the door
  mattressRoll(S) {
    dormSet(S); const b = bedAt(S, -1.4, -2.8, 0, { col: BEDC[2], expr: 'smug', track: true }); const t = student({ spk: null }); S.scene.add(t.g); const T = 0.55;
    post = (lt) => { if (lt > T && lt < T + 0.12) impactFlash(lt, T); dust([[-1.4, 0.4, -2.4]], lt, T, 0.8); if (lt > T + 0.1) bubbleTxt(...proj(-1.4, 2.4, -2.4).slice(0, 2), 'THUD', lt, T + 0.1, { size: 62, bg: '#ffffff', rot: -0.1 }); if (lt > 0.35) speedLines(lt, 0.3); };
    return (lt, d) => { const k = clamp((lt - 0.15) / 0.55); b.g.position.x = lerp(-1.4, 7.5, easeIn(k)); if (k > 0) b.scuttle(lt, 0.6, 18); b.setExpr(lt > 0.4 ? 'smile' : 'smug');
      const f = clamp(lt / T); t.g.rotation.x = lerp(-0.2, Math.PI / 2, easeIn(f)); t.g.rotation.y = 0; t.g.position.set(-1.4, lt < T ? lerp(0.0, 0.4, f) : 0.35, lerp(-0.6, -2.4, f)); if (lt > T) { t.g.rotation.x = Math.PI / 2; t.g.position.y = 0.36 + Math.abs(Math.sin((lt - T) * 10)) * 0.12 * Math.exp(-(lt - T) * 4); } t.armL.rotation.x = t.armR.rotation.x = -2.9; t.setExpr(lt > T ? 'shock' : 'flat');
      const p = ease(clamp(lt / d)); look(lerp(1.2, 1.8, p), lerp(5.4, 5.0, p), lerp(4.6, 4.0, p), -1.3, 0.6, -2.2, lt > T && lt < T + 0.35 ? 0.09 : 0, lt); };
  },
  // 11.7-14.0 student on the floor reaching after it: "Come back! I have a test tomorrow!"
  studentCU(S) {
    dormSet(S); const t = student(); t.g.position.set(-0.2, 0, -0.6); t.g.rotation.y = 0.5; S.scene.add(t.g); t.legL.rotation.x = t.legR.rotation.x = -1.45; t.g.position.y = -0.95; const b = bedAt(S, 4.0, -4.6, 0, { col: BEDC[2], expr: 'smile', s: 0.8 });
    post = (lt) => { sweat(lt, 0.4, 3.2, -0.4, 0.3); };
    return (lt, d) => { t.setExpr(lt < 0.9 ? 'worried' : 'shock'); t.armR.rotation.x = -1.8 + Math.sin(lt * 9) * 0.15; t.armR.rotation.z = 0.3; t.head.rotation.y = 0.3 + Math.sin(lt * 4) * 0.08; t.book.visible = false;
      b.g.position.x = lerp(3.0, 7.5, lt / d); b.scuttle(lt, 0.55, 16);
      const p = ease(clamp(lt / d)); look(lerp(-1.6, -1.3, p), 2.8, lerp(5.4, 4.6, p), 0.6, 1.9, -1.6); };
  },
  // 14.0-17.0 reporter in the dorm hall; the mattress zooms past behind him with a pop
  reporterDorm(S) {
    hallSet2(S); const r = reporter(0.2, 2.5, 0); S.scene.add(r.g); const b = bedAt(S, 0, -8, Math.PI / 2, { col: BEDC[2], expr: 'smile', s: 0.8 }); const t = student({ spk: null, expr: 'shock' }); t.g.position.set(-2, 0, -10); t.g.rotation.y = -Math.PI / 2; S.scene.add(t.g);
    post = (lt) => { if (lt > 0.05 && lt < 0.4) star(...proj(0.3, 4.5, 2.5).slice(0, 2), 80, 1); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.setExpr('flat'); r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; const k = lt / d; b.g.rotation.y = 0; b.g.position.x = lerp(-5, 8, clamp((lt - 0.6) / 1.5)); b.g.position.z = -6; b.scuttle(lt, 0.6, 18); t.g.position.x = lerp(-6, 6, clamp((lt - 1.0) / 1.9)); t.g.position.z = -7.5; t.g.rotation.y = Math.PI / 2; t.walk(lt, 0.8); t.armL.rotation.x = -2.5;
      const p = ease(clamp(lt / d)); look(lerp(0.7, 0.2, p), 3.5, lerp(10, 8.4, p), 0.0, 2.9, 0.6); };
  },
  // 17.0-18.9 hotel lobby wide: guests mob the desk while beds hop toward the exit
  lobbyWide(S) {
    lobbySet(S); const c = clerk(); c.g.position.set(-2, 0, -6.6); S.scene.add(c.g); const gs = [0, 1, 2, 3].map(i => { const f = pj(i + 1, { expr: 'angry' }); f.g.position.set([-5.6, -4.1, 0.2, 1.7][i], 0, -3.8 + (i % 2) * 0.5); f.g.rotation.y = Math.PI + (i < 2 ? 0.5 : -0.5); S.scene.add(f.g); return f; }); const bs = [0, 1].map(i => bedAt(S, 2 + i * 4, 1 + i * 2, 0, { col: BEDC[i + 3], expr: 'smug', s: 0.8 }));
    post = (lt) => { if (lt > 0.6) feathersFly(W * 0.35, 760, lt, 0.6, 1.4, 10); };
    return (lt, d) => { c.setExpr('nervous'); c.armL.rotation.z = -0.5 - Math.sin(lt * 8) * 0.3; gs.forEach((f, i) => { f.armR.rotation.x = -2.2 + Math.sin(lt * 10 + i) * 0.4; f.g.position.y = Math.abs(Math.sin(lt * 6 + i)) * 0.15; });
      bs.forEach((b, i) => { b.g.position.x = 2 + i * 4 + lt * 2.2; b.g.position.y = Math.abs(Math.sin(lt * 5 + i)) * 0.6; b.scuttle(lt + i); });
      const p = ease(clamp(lt / d)); look(lerp(-1.5, 0.5, p), lerp(6.0, 5.4, p), lerp(12.5, 11.0, p), -1, 2.6, -4.0); };
  },
  // 18.9-20.2 a king-size bed leaps right through the lobby window
  kingWindow(S) {
    lobbySet(S); const b = bedAt(S, 2.5, 1.0, 0, { king: true, col: ['#fef3c7', '#b91c1c'], expr: 'smile', track: true, s: 0.75 }); const T = 0.75; const gl = S.scene.children.find(o => o.material && o.material.opacity === 0.35);
    post = (lt) => { if (lt > T && lt < T + 0.12) impactFlash(lt, T); shards(...proj(6.75, 3.0, -9).slice(0, 2), lt, T, 1.0); };
    return (lt, d) => { const k = clamp(lt / (T + 0.15)); b.g.position.set(lerp(2.5, 6.75, easeIn(k)), Math.sin(k * Math.PI * 0.55) * 2.6, lerp(1.0, -11.5, easeIn(k))); b.g.rotation.x = -0.25 * k; b.scuttle(lt, 0.7, 20); b.setExpr('smile'); if (gl) gl.visible = lt < T;
      const p = ease(clamp(lt / d)); look(lerp(-1.5, -0.5, p), 3.6, lerp(7, 6.2, p), lerp(3, 6, p), 2.8, -7, lt > T && lt < T + 0.3 ? 0.08 : 0, lt); };
  },
  // 20.2-22.7 angry guest in a robe and towel: "I paid for a king size!"
  guestCU(S) {
    lobbySet(S); const g = guestLady(); g.g.position.set(-1.2, 0, 1.0); g.g.rotation.y = 0.35; S.scene.add(g.g); const gl = S.scene.children.find(o => o.material && o.material.opacity === 0.35); if (gl) gl.visible = false;
    post = (lt) => { if (lt > 0.2) sweat(lt, -0.6, 3.6, 1.2, 0.2); };
    return (lt, d) => { g.setExpr('angry'); g.armR.rotation.x = -1.7 + Math.sin(lt * 7) * 0.2; g.armR.rotation.z = lt > 1.3 ? -0.9 : 0; g.armL.rotation.x = -0.6 - Math.sin(lt * 5) * 0.3; g.head.rotation.y = lt > 1.3 ? 0.6 : 0.1; g.g.position.y = Math.abs(Math.sin(lt * 6)) * 0.06;
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0.0, p), 3.4, lerp(7.0, 6.0, p), -1.1, 3.0, 1.0); };
  },
  // 22.7-24.8 over her shoulder: the empty window, the clerk ducks, a bed waves goodbye outside
  windowAfter(S) {
    lobbySet(S); const gl = S.scene.children.find(o => o.material && o.material.opacity === 0.35); if (gl) gl.visible = false; const g = guestLady({ spk: null }); g.g.position.set(1.6, 0, 3.0); g.g.rotation.y = Math.PI - 0.3; S.scene.add(g.g); const c = clerk(); c.g.position.set(-2, 0, -6.6); S.scene.add(c.g); const b = bedAt(S, 6.5, -16, 0, { king: true, col: ['#fef3c7', '#b91c1c'], expr: 'smile', s: 0.75 });
    post = (lt) => { shards(...proj(6.75, 1.0, -8.7).slice(0, 2), lt + 0.6, 0.0, 1.4); };
    return (lt, d) => { b.g.position.x = 6.5 + lt * 1.5; b.scuttle(lt, 0.5, 14); b.head.rotation.z = Math.sin(lt * 6) * 0.08; c.g.position.y = lerp(0, -1.2, ease(clamp(lt / 0.6))); c.setExpr('nervous'); g.armR.rotation.x = -1.6; g.armR.rotation.z = -0.4; g.g.rotation.z = Math.sin(lt * 5) * 0.03;
      const p = ease(clamp(lt / d)); look(lerp(0, 0.8, p), 4.2, lerp(9.5, 8.6, p), 4.5, 2.6, -8); };
  },
  // 24.8-27.6 the witness in the lobby stares in disbelief as beds stampede past
  witnessStare(S) {
    lobbySet(S); const w = WIT(); w.g.position.set(-0.6, 0, 2.4); w.g.rotation.y = 0.2; S.scene.add(w.g); const bs = [0, 1, 2].map(i => bedAt(S, -12, -3.5, 0, { col: BEDC[i], expr: 'smile', s: 0.7 })); const T = 0.1;
    post = (lt) => { dust([[-0.6, 3.5, 2.4]], lt, T, 0.6); };
    return (lt, d) => { bs.forEach((b, i) => { b.g.position.x = -9 + lt * 7 - i * 3.6; b.g.position.y = Math.abs(Math.sin(lt * 5 + i)) * 0.5; b.scuttle(lt + i, 0.6, 18); });
      w.setExpr(lt < 0.6 ? 'shock' : 'angry'); w.armL.rotation.x = lt > 0.6 ? -1.3 + Math.sin(lt * 7) * 0.4 : 0; w.armR.rotation.x = lt > 0.6 ? -1.0 - Math.sin(lt * 7) * 0.3 : 0; w.head.rotation.y = Math.sin(lt * 4) * 0.15;
      const p = ease(clamp(lt / d)); look(lerp(-1.8, -1.0, p), 3.5, lerp(8.8, 7.4, p), -0.3, 2.8, 1.0, lt > T && lt < T + 0.35 ? 0.08 : 0, lt); };
  },
  // 27.6-30.9 peace talks: the mayor sits across from a giant pillow, reporter follows with the mic
  talksWide(S) {
    negotiationRoom(S); const m = mayor({ spk: null }); m.g.position.set(0, 0, 0.9); m.g.rotation.y = Math.PI; S.scene.add(m.g); const p = pillowChar({ spk: null, expr: 'smug' }); p.g.position.set(0, 1.7, -3.3); S.scene.add(p.g); const r = reporter(4.6, 1.5, -0.6); S.scene.add(r.g); r.spk = null;
    post = (lt) => flashes(lt, [[-5, 2.5, 3]], 1.5);
    return (lt, d) => { const k = clamp(lt / 0.9); m.g.position.z = lerp(2.0, 0.9, ease(k)); if (k < 1) m.walk(lt, 0.4); else seat(m, -0.15); m.setExpr('smug'); m.head.rotation.y = Math.sin(lt * 1.5) * 0.1; p.squash(Math.sin(lt * 3) * 0.5); p.head.rotation.z = Math.sin(lt * 1.2) * 0.04; r.g.position.x = lerp(5.2, 4.0, ease(clamp(lt / d))); r.walk(lt * 0.6, 0.2); r.armR.rotation.x = -1.5; r.g.rotation.y = -0.9;
      const q = ease(clamp(lt / d)); look(lerp(-6.2, -5.4, q), lerp(5.4, 4.8, q), lerp(6.1, 5.4, q), 0.4, 1.9, -1.2); };
  },
  // 30.9-32.8 the mayor leans in: "Name your price, pillow."
  mayorCU(S) {
    negotiationRoom(S); const m = mayor(); m.g.position.set(0, 0, 0.9); m.g.rotation.y = Math.PI; seat(m, -0.15); S.scene.add(m.g); const p = pillowChar({ spk: null }); p.g.position.set(0, 1.7, -3.3); S.scene.add(p.g);
    return (lt, d) => { m.setExpr(lt > 0.8 ? 'smug' : 'flat'); m.torso && (m.torso.rotation.x = 0); m.g.rotation.x = -0.12 * ease(clamp(lt / 0.6)); m.armR.rotation.x = -1.4; m.armR.rotation.z = Math.sin(lt * 4) * 0.15; m.head.rotation.y = Math.PI * 0 + Math.sin(lt * 1.2) * 0.05; p.squash(Math.sin(lt * 2.5) * 0.4);
      const q = ease(clamp(lt / d)); look(lerp(1.4, 1.0, q), 3.7, lerp(-4.4, -3.8, q), 0, 2.9, 0.9); };
  },
  // 32.8-35.2 pillow close-up, fluffing itself: "Fluff. Every. Morning. Twice."
  pillowCU(S) {
    negotiationRoom(S); const p = pillowChar({ expr: 'smug' }); p.g.position.set(0, 1.7, -3.3); S.scene.add(p.g);
    post = (lt) => { [0.0, 0.5, 1.0].forEach(t0 => { if (lt > t0 && lt < t0 + 0.4) sparkleAt([[0, 3.0, -3.0]], lt, 0.6); }); if (lt > 1.6) bubbleTxt(...proj(1.2, 3.3, -3.0).slice(0, 2), 'x2', lt, 1.6, { size: 70, bg: '#fde047' }); };
    return (lt, d) => { p.setExpr(lt > 1.7 ? 'flat' : 'smug'); p.squash(Math.abs(Math.sin(lt * 5.5)) * 1.2); p.head.rotation.z = Math.sin(lt * 2) * 0.05;
      const q = ease(clamp(lt / d)); look(lerp(0.5, 0.2, q), 2.9, lerp(1.4, 0.8, q), 0, 2.4, -3.3); };
  },
  // 35.2-38.8 reporter to camera, slow zoom, low drums; the pillow and mayor blurred behind
  reporterCam(S) {
    negotiationRoom(S); const r = reporter(0.4, 0.8, 0); S.scene.add(r.g); const m = mayor({ spk: null, expr: 'worried' }); m.g.position.set(-2.6, 0, -1.9); m.g.rotation.y = 0.4; S.scene.add(m.g); const p = pillowChar({ spk: null, expr: 'smug' }); p.g.position.set(0, 1.7, -3.3); S.scene.add(p.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.6));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); m.armL.rotation.x = -1.2 - Math.sin(lt * 3) * 0.3; m.head.rotation.y = Math.sin(lt * 2) * 0.3; p.squash(Math.sin(lt * 2) * 0.4);
      const z = lerp(6.2, 4.5, ease(clamp(lt / d))); look(0.5, 3.5, z + 0.1, 0.4, 3.0, 0.8); };
  },
  // 38.8-41.8 outside the mattress store: beds on the picket line, the union leader steps forward
  picketWide(S) {
    storeStreet(S); const L = leader({ spk: null }); L.g.position.set(0, 0, -2.0); S.scene.add(L.g);
    const pk = [['ON STRIKE'], ['NO', 'JUMPING'], ['FLUFF', 'US'], ['WE NEED', 'REST']].map((t, i) => { const b = bedAt(S, -6 + i * 4 + (i > 1 ? 0 : 0), -3.2 + (i % 2) * 0.9, 0, { col: BEDC[i + 1], expr: 'angry', s: 0.7 }); if (i > 1) b.g.position.x += 0.0; const s = sign(t, ['#fde047', '#fca5a5', '#a7f3d0', '#bfdbfe'][i]); s.position.set(0, 2.0, -1.4); b.head.add(s); return b; }).filter((b, i) => true);
    pk.forEach((b, i) => { if (i === 1 || i === 2) b.g.position.x = (i === 1 ? -3.2 : 3.2); if (i === 0) b.g.position.x = -6.6; if (i === 3) b.g.position.x = 6.6; });
    const crowd = [0, 1, 2].map(i => { const f = folk(i + 2, { expr: 'shock' }); f.g.position.set([-5.5, 5.5, 8][i], 0, 4.2); f.g.rotation.y = Math.PI + (i ? 0.3 : -0.3); S.scene.add(f.g); return f; });
    return (lt, d) => { pk.forEach((b, i) => { b.g.position.y = Math.abs(Math.sin(lt * 4 + i)) * 0.35; b.head.rotation.z = Math.sin(lt * 4 + i) * 0.06; b.still(); }); const k = clamp((lt - 0.8) / 1.4); L.g.position.z = lerp(-2.0, 0.2, k); if (k > 0 && k < 1) L.walk(lt); L.setExpr('flat'); L.arms[1].rotation.x = k >= 1 ? -0.4 : L.arms[1].rotation.x; crowd.forEach((f, i) => f.head.rotation.y = Math.sin(lt * 2 + i) * 0.2);
      const q = ease(clamp(lt / d)); look(lerp(-2, 0, q), lerp(5.5, 4.6, q), lerp(16, 12.5, q), 0, 2.6, -1.5); };
  },
  // 41.8-44.6 REVEAL: dead-serious close-up on the union leader
  reveal(S) {
    storeStreet(S); const L = leader(); L.g.position.set(0, 0, 0.2); S.scene.add(L.g); const b = bedAt(S, -3.6, -3.0, 0, { col: BEDC[2], expr: 'angry', s: 0.7 }); const s = sign(['NO', 'JUMPING'], '#fca5a5'); s.position.set(0, 2.0, -1.4); b.head.add(s);
    post = (lt) => vignette(0.35 + 0.1 * clamp(lt / 2.8));
    return (lt, d) => { L.setExpr(lt > 1.4 ? 'angry' : 'flat'); L.brow(lt > 1.4 ? -0.3 : 0.1, lt > 1.4 ? -0.25 : 0); L.arms[0].rotation.x = lt > 1.0 ? -1.5 : 0; L.arms[0].rotation.z = lt > 1.0 ? -0.2 + Math.sin(lt * 6) * 0.08 : 0; L.head.rotation.x = Math.sin(lt * 0.8) * 0.02;
      const q = ease(clamp(lt / d)); look(lerp(0.4, 0.1, q), 3.4, lerp(5.6, 4.4, q), 0, 3.0, 0.2); };
  },
  // 44.6-46.0 silent hold: reporter and witness stare; music stopped
  holdReact(S) {
    storeStreet(S); const r = reporter(-1.5, 3.2, 0.5); S.scene.add(r.g); r.spk = null; const w = WIT({ expr: 'flat', spk: null }); w.g.position.set(1.5, 0, 3.2); w.g.rotation.y = -0.5; S.scene.add(w.g); const L = leader({ spk: null }); L.g.position.set(0, 0, -1.0); S.scene.add(L.g);
    post = (lt) => vignette(0.3);
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); L.setExpr('flat'); r.head.rotation.y = lt > 0.8 ? -0.5 : 0.3; w.head.rotation.y = lt > 0.9 ? 0.5 : -0.3; L.head.rotation.z = Math.sin(lt * 0.7) * 0.01;
      look(0, 4.2, lerp(11.2, 10.7, lt / d), 0, 2.6, 0); };
  },
  // 46.0-48.2 the beds check into the grand hotel; the clerk hands over the keys
  checkIn(S) {
    lobbySet(S); const c = clerk({ expr: 'flat' }); c.g.position.set(-2, 0, -6.6); S.scene.add(c.g); const key = box(0.2, 0.45, 0.08, lam('#fde047'), false, 0.02); key.position.set(0, -1.4, 0.3); c.armR.add(key);
    const bs = [0, 1, 2].map(i => bedAt(S, -1.6 + i * 0.3, -2.4 + i * 4.2, 0, { col: BEDC[i + 2], expr: 'smug', acc: i === 0 ? 'shades' : '', s: 0.7 })); const suit = box(0.9, 0.7, 0.4, lam('#1d4ed8')); suit.position.set(0.9, 1.9, 0.8); bs[0].body.add(suit);
    post = (lt) => { if (lt > 0.9) sparkleAt([[-1.6, 2.2, -5.0]], lt, 0.7); if (lt > 1.1) bubbleTxt(...proj(-2, 5.0, -6.2).slice(0, 2), 'ROYAL SUITE', lt, 1.1, { size: 50, bg: '#fde047' }); };
    return (lt, d) => { c.armR.rotation.x = -1.4 + Math.sin(lt * 2) * 0.1; c.setExpr(lt > 1.0 ? 'flat' : 'nervous'); bs.forEach((b, i) => { b.body.position.y = Math.abs(Math.sin(lt * 3 + i)) * 0.12; b.head.rotation.z = Math.sin(lt * 2 + i) * 0.04; }); bs[0].setExpr(lt > 1.2 ? 'smile' : 'smug', 'shades');
      const q = ease(clamp(lt / d)); look(lerp(5.5, 4.6, q), lerp(5.0, 4.4, q), lerp(7.5, 6.0, q), -1.4, 2.0, -3.5); };
  },
  // 48.2-49.6 royal suite: beds lounging in sleep masks, one under the covers of the big bed
  suite(S) {
    suiteSet(S); const big = bedAt(S, 0, -2.6, 0, { king: true, col: ['#fdf4ff', '#a21caf'], expr: 'smile', mask: true }); const sm = bedAt(S, 0, -2.6, 0, { col: BEDC[1], expr: 'smile', mask: true, s: 0.45 }); sm.g.position.set(0, 1.6, -3.3); const sm2 = bedAt(S, -4.2, -0.5, 0.5, { col: BEDC[4], expr: 'smile', mask: true, s: 0.6 });
    post = (lt) => { zzz(...proj(0.6, 5.0, -3.8).slice(0, 2), lt, 0); zzz(...proj(-4, 3.2, -1.0).slice(0, 2), lt, 0.3); };
    return (lt, d) => { [big, sm, sm2].forEach((b, i) => { b.body.scale.y = 1 + Math.sin(lt * 2 + i) * 0.03; b.head.rotation.z = Math.sin(lt * 1.2 + i) * 0.03; });
      const q = ease(clamp(lt / d)); look(lerp(3.5, 2.5, q), lerp(5.5, 5.0, q), lerp(7.5, 6.2, q), 0, 2.0, -2.6); };
  },
  // 49.6-51.8 leader in a bathrobe in the suite: "Enjoy the floor. It's very firm."
  leaderFinal(S) {
    suiteSet(S); const L = leader(); L.g.position.set(0, 0, -0.6); S.scene.add(L.g); const robe = box(2.5, 1.3, 0.8, lam('#f8fafc')); robe.position.set(0, 1.4, 0); L.body.add(robe); const mask = box(1.6, 0.4, 0.08, lam('#111827'), false, 0.03); mask.position.set(0, 4.05, 0.48); L.head.add(mask); const cup = box(0.35, 0.45, 0.35, lam('#fef3c7'), false, 0.02); cup.position.set(0, -1.45, 0.25); L.arms[1].add(cup);
    post = (lt) => { steam([[0.9, 2.2, 0.4]], lt, 0.6); if (lt > 1.3) wink(...proj(0.35, 3.3, -0.1).slice(0, 2), lt, 1.3); };
    return (lt, d) => { L.setExpr(lt > 1.2 ? 'smug' : 'flat'); L.brow(lt > 1.2 ? 0.5 : 0, lt > 1.2 ? 0.15 : 0); L.arms[1].rotation.x = -1.1 + Math.sin(lt * 1.5) * 0.08; L.head.rotation.y = Math.sin(lt * 1.0) * 0.05;
      const q = ease(clamp(lt / d)); look(lerp(-0.6, -0.2, q), 3.3, lerp(5.2, 4.3, q), 0, 2.9, -0.6); };
  },
  // 51.8-55.3 the lobby floor: guests sleep in a row on the marble, one back goes crack
  floorSleep(S) {
    lobbySet(S, { light: 18 }); const ppl = [0, 1, 2, 3, 4].map(i => { const f = i === 2 ? mayor({ spk: null, expr: 'flat' }) : i === 3 ? guestLady({ spk: null, expr: 'flat' }) : pj(i, { expr: 'flat' }); if (i === 0) nightcap(f); f.g.position.set(-5 + i * 2.5, 0, 0.5 + (i % 2) * 0.4); lieDown(f); S.scene.add(f.g); return f; });
    post = (lt) => { zzz(...proj(-5, 1.2, -0.3).slice(0, 2), lt, 0.2); if (lt > 1.6) bubbleTxt(...proj(0, 1.9, 0.2).slice(0, 2), 'CRACK', lt, 1.6, { size: 58, bg: '#ffffff', rot: 0.1 }); if (lt > 2.2) sweat(lt, 0.0, 1.3, 0.9, 2.2); };
    return (lt, d) => { ppl.forEach((f, i) => { f.torso.rotation.x = Math.sin(lt * 1.8 + i) * 0.02; f.head.rotation.y = Math.sin(lt * 0.9 + i) * 0.2; f.armL.rotation.z = -0.2; }); const m = ppl[2]; m.g.rotation.z = lt > 1.6 ? Math.sin((lt - 1.6) * 14) * 0.04 * Math.exp(-(lt - 1.6) * 2) : 0; m.setExpr(lt > 1.6 ? 'shock' : 'flat');
      const q = ease(clamp(lt / d)); look(lerp(-3.5, 2.5, q), lerp(8.0, 7.4, q), lerp(6.0, 5.4, q), lerp(-3.5, 2.5, q), 0.3, 0.0); };
  },
  // 55.3-58.4 reporter on the lobby floor silently lowers his mic
  reporterLower(S) {
    lobbySet(S, { light: 20 }); const r = reporter(0.2, 2.6, 0.05); S.scene.add(r.g); r.spk = null; [0, 1].forEach(i => { const f = pj(i + 2, { expr: 'flat' }); f.g.position.set(-3.2 + i * 6.4, 0, 1.0); lieDown(f); S.scene.add(f.g); }); const T = 0.6;
    return (lt, d) => { const k = easeOut(clamp((lt - T) / 1.3)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > T ? lerp(0, 0.12, ease(clamp((lt - T) / 0.6))) : 0; r.setExpr('flat');
      const q = ease(clamp(lt / d)); look(lerp(0.4, 0.5, q), 3.6, lerp(10.5, 9.2, q), 0.3, 2.8, 1.0); };
  },
  endCardShot,
};
const PLAN = [
  ['streetOpen', 0], ['bedBuck', 1.7, { noGround: true }], ['bedFace', 3.4, { noGround: true }], ['bedParade', 4.6], ['witnessShout', 5.7],
  ['dormWide', 8.3, { noGround: true }], ['mattressRoll', 10.1, { noGround: true }], ['studentCU', 11.7, { noGround: true }], ['reporterDorm', 14.0, { noGround: true }],
  ['lobbyWide', 17.0], ['kingWindow', 18.9], ['guestCU', 20.2], ['windowAfter', 22.7], ['witnessStare', 24.8],
  ['talksWide', 27.6, { noGround: true }], ['mayorCU', 30.9, { noGround: true }], ['pillowCU', 32.8, { noGround: true }], ['reporterCam', 35.2, { noGround: true }],
  ['picketWide', 38.8], ['reveal', 41.8], ['holdReact', 44.6],
  ['checkIn', 46.0], ['suite', 48.2, { noGround: true }], ['leaderFinal', 49.6, { noGround: true }], ['floorSleep', 51.8], ['reporterLower', 55.3],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['BEDS', 'REFUSE', 'SLEEP.', 'WHY.', 'LORE', 'BROKEN!', 'DORMS,', 'TIRED', 'NAP.', 'COME', 'BACK!', 'TEST', 'NORMAL', 'HOTEL,', 'BED', 'CHECKED', 'OUT.', 'KING', 'SIZE!', 'WINDOW!', 'HAND!', 'MAYOR', 'NEGOTIATE', 'PILLOW.', 'PRICE,', 'FLUFF.', 'TWICE.', 'EXPLANATION.', 'MATTRESS', 'UNION', 'LEADER', 'TRAMPOLINES.', 'BOOKED', 'ENTIRE', 'FLOOR.', 'FIRM.', 'HUMANS', 'FINE.']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], t: ['STUDENT', '#fdba74'], g: ['HOTEL GUEST', '#f9a8d4'], m: ['MAYOR', '#93c5fd'], p: ['PILLOW', '#f8fafc'], b: ['UNION LEADER', '#60a5fa'] };
