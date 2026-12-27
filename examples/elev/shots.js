// ================= Episode 23: Elevators become therapists =================
// ---------- 2D helpers ----------
function bubbleTxt(x, y, text, lt, t0, o = {}) { if (lt < t0) return; const s = back(clamp((lt - t0) / 0.25)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? -0.05); const fs = o.size || 56; ctx.font = `900 ${fs}px Cap`; const w = ctx.measureText(text).width + fs; const h = fs * 1.6; ctx.fillStyle = o.bg || '#fde047'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.fg || '#111'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); ctx.restore(); }
function tearDrops(x, y, lt, n = 2, spread = 90, k = 1) { ctx.save(); ctx.fillStyle = '#60a5fa'; ctx.strokeStyle = '#111'; ctx.lineWidth = 5; for (let i = 0; i < n; i++) { const ph = (lt * 1.3 + i / n) % 1; const xx = x + (i % 2 ? spread : -spread) + Math.sin(i * 3.1) * 12; const yy = y + ph * 260 * k; ctx.globalAlpha = 1 - ph * 0.6; ctx.beginPath(); ctx.ellipse(xx, yy, 13 * k, 19 * k, 0, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function tissues(lt, t0, n = 16) { if (lt < t0) return; const k = lt - t0; ctx.save(); for (let i = 0; i < n; i++) { const x = (i * 211) % W + Math.sin(k * 2 + i) * 50; const y = -80 + ((k * (260 + (i % 4) * 70)) + i * 113) % (H + 160); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(k * 3 + i) * 0.8); ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-34, -24); ctx.quadraticCurveTo(0, -40, 34, -24); ctx.lineTo(28, 26); ctx.quadraticCurveTo(0, 12, -28, 26); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } ctx.restore(); }
function ptOf(obj, dy = 0) { const v = new THREE.Vector3(); obj.getWorldPosition(v); return proj(v.x, v.y + dy, v.z); }
const glowM = (c) => new THREE.MeshBasicMaterial({ color: c });
// ---------- the elevator's face: an amber display ----------
const AMBER = '#fbbf24'; const efCache = {};
function elevFaceTex(expr = 'neutral', open = false) {
  const key = expr + '|' + open; if (efCache[key]) return efCache[key];
  const t = canvasTex(320, 180, (g, w, h) => {
    g.fillStyle = '#1c1410'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(251,191,36,0.07)'; for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2);
    g.fillStyle = AMBER; g.strokeStyle = AMBER; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 13; g.shadowColor = '#f59e0b'; g.shadowBlur = 16;
    const ey = 74; [100, 220].forEach((x, i) => {
      const inner = i ? -1 : 1; // direction toward the middle
      if (expr === 'smile' || expr === 'teary') { g.beginPath(); g.moveTo(x - 24, ey + 8); g.lineTo(x, ey - 14); g.lineTo(x + 24, ey + 8); g.stroke(); }
      else if (expr === 'flat') { g.fillRect(x - 25, ey - 2, 50, 15); }
      else if (expr === 'cry') { g.beginPath(); g.moveTo(x - 24, ey - 8); g.lineTo(x, ey + 10); g.lineTo(x + 24, ey - 8); g.stroke(); }
      else if (expr === 'shock') { g.fillRect(x - 19, ey - 30, 38, 52); }
      else { g.fillRect(x - 16, ey - 24, 32, 42); }
      if (expr === 'sad' || expr === 'cry' || expr === 'teary') { g.beginPath(); g.moveTo(x - 26 * inner, ey - 34); g.lineTo(x + 22 * inner, ey - 50); g.stroke(); }
      else if (expr === 'flat') { g.beginPath(); g.moveTo(x - 26 * inner, ey - 30); g.lineTo(x + 22 * inner, ey - 24); g.stroke(); }
      else if (expr === 'shock') { g.beginPath(); g.moveTo(x - 24, ey - 50); g.lineTo(x + 24, ey - 54); g.stroke(); }
      if (expr === 'sad' || expr === 'cry' || expr === 'teary') { g.save(); g.shadowBlur = 0; g.fillStyle = '#60a5fa'; g.fillRect(x - 6 + 14 * inner, ey + 22, 12, h - ey - 22); g.restore(); }
    });
    g.beginPath();
    if (open) { g.ellipse(160, 140, 30, expr === 'shock' ? 26 : 18, 0, 0, 7); g.fill(); }
    else if (expr === 'smile') { g.arc(160, 118, 34, 0.3, Math.PI - 0.3); g.stroke(); }
    else if (expr === 'teary') { g.arc(160, 122, 26, 0.35, Math.PI - 0.35); g.stroke(); }
    else if (expr === 'sad' || expr === 'cry') { g.arc(160, 170, 32, Math.PI + 0.45, -0.45); g.stroke(); }
    else if (expr === 'shock') { g.ellipse(160, 142, 18, 22, 0, 0, 7); g.stroke(); }
    else if (expr === 'flat') { g.moveTo(130, 145); g.lineTo(190, 145); g.stroke(); }
    else { g.moveTo(132, 142); g.quadraticCurveTo(160, 152, 188, 142); g.stroke(); }
  });
  efCache[key] = t; return t;
}
function faceScreen(o = {}) { // returns {head, mesh, setExpr, setMouth, spk}
  let expr = o.expr || 'neutral', open = false;
  const fm = new THREE.MeshBasicMaterial({ map: elevFaceTex(expr) }); const blk = lam('#1f2937');
  const m = new THREE.Mesh(new THREE.BoxGeometry(o.w || 1.9, o.h || 1.05, 0.12), [blk, blk, blk, blk, fm, blk]); addOutline(m, 0.04);
  const head = new THREE.Group(); head.add(m);
  const api = { g: head, head, mesh: m, spk: o.spk === undefined ? 'a' : o.spk,
    setExpr(e) { if (e === expr) return; expr = e; fm.map = elevFaceTex(e, open); fm.needsUpdate = true; },
    setMouth(op) { if (op === open) return; open = op; fm.map = elevFaceTex(expr, op); fm.needsUpdate = true; } };
  if (api.spk) CHARS.push(api); return api;
}
// lobby elevator: doors in a recessed car, pillars to hide the sliding doors, face display above
function elevator(S, x, z, o = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); S.scene.add(g);
  const steel = lam('#d1d5db'), trim = lam('#64748b'), wood = lam(o.inner || '#e9c98b');
  [-1, 1].forEach(s => { const p = box(1.6, 4.4, 0.4, lam(o.wall || '#efe6d8'), false, 0.04); p.position.set(s * 2.2, 2.2, 0.2); g.add(p); const t = box(0.14, 4.4, 0.46, trim, false, 0.03); t.position.set(s * 1.45, 2.2, 0.24); g.add(t); });
  const lint = box(3.04, 0.16, 0.46, trim, false, 0.03); lint.position.set(0, 4.38, 0.24); g.add(lint);
  // the car behind the doors
  const fl = box(2.8, 0.1, 3.0, lam('#78716c'), false, 0); fl.position.set(0, 0.05, -1.5); g.add(fl);
  const bw = box(2.8, 4.4, 0.1, wood, false, 0); bw.position.set(0, 2.2, -3.0); g.add(bw);
  [-1, 1].forEach(s => { const sw = box(0.1, 4.4, 3.0, wood, false, 0); sw.position.set(s * 1.4, 2.2, -1.5); g.add(sw); });
  const rail = box(2.4, 0.1, 0.12, lam('#d4d4d8'), false, 0.02); rail.position.set(0, 1.5, -2.85); g.add(rail);
  const cl = new THREE.PointLight(0xffe2a8, o.innerLight ?? 6, 6, 1.2); cl.position.set(0, 3.8, -1.5); g.add(cl);
  const dl = box(1.42, 4.2, 0.12, steel, true, 0.04), dr = box(1.42, 4.2, 0.12, steel, true, 0.04); dl.position.set(-0.71, 2.1, 0.1); dr.position.set(0.71, 2.1, 0.1); g.add(dl, dr);
  [dl, dr].forEach(d => { const ln = box(0.04, 3.8, 0.02, lam('#9ca3af'), false, 0); ln.position.set(0, 0, 0.07); d.add(ln); });
  const hdr = box(3.4, 1.4, 0.3, lam('#475569')); hdr.position.set(0, 5.2, 0.25); g.add(hdr);
  const face = faceScreen({ expr: o.expr || 'neutral', spk: o.spk === undefined ? 'a' : o.spk }); face.head.position.set(0, 5.2, 0.45); g.add(face.head);
  const spkGr = box(0.9, 0.12, 0.05, lam('#111827'), false, 0.01); spkGr.position.set(0, 4.58, 0.42); g.add(spkGr);
  const cp = box(0.42, 0.9, 0.1, lam('#94a3b8'), false, 0.03); cp.position.set(2.0, 1.9, 0.45); g.add(cp);
  const btn = [0.18, -0.18].map((y, i) => { const m = glowM(i ? '#78716c' : '#fde68a'); const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.05), m); b.position.set(2.0, 1.9 + y, 0.52); g.add(b); return m; });
  const api = { g, face, head: face.head, dl, dr, btn,
    doors(k) { dl.position.x = -0.71 - 1.42 * k; dr.position.x = 0.71 + 1.42 * k; },
    tremble(lt, a) { dl.position.z = dr.position.z = 0.1; face.head.position.x = Math.sin(lt * 47) * a; dl.rotation.z = Math.sin(lt * 53) * a * 0.15; dr.rotation.z = -Math.sin(lt * 49) * a * 0.15; } };
  return api;
}
function plant(S, x, z, s = 1) { const g = new THREE.Group(); const p = box(0.9, 0.9, 0.9, lam('#b45309')); p.position.y = 0.45; g.add(p); [[0, 1.5, 0, 0.9, 1.4], [0.35, 2.1, 0.1, 0.6, 0.9], [-0.3, 2.0, -0.1, 0.6, 0.8]].forEach(([a, b, c, w, h]) => { const l = box(w, h, w, lam('#22a447')); l.position.set(a, b, c); g.add(l); }); g.position.set(x, 0, z); g.scale.setScalar(s); S.scene.add(g); return g; }
function benchIn(S, x, z) { const g = new THREE.Group(); const st = box(3.0, 0.2, 0.9, lam('#7c4a1e')); st.position.y = 0.8; g.add(st); [-1.2, 1.2].forEach(xx => { const l = box(0.18, 0.8, 0.8, lam('#374151'), false, 0.02); l.position.set(xx, 0.4, 0); g.add(l); }); g.position.set(x, 0, z); S.scene.add(g); return g; }
function tileFloor(S, w, d, z0 = 0, c1 = '#ece6dc', c2 = '#d6cfc2') { const tx = canvasTex(256, 256, (g) => { g.fillStyle = c1; g.fillRect(0, 0, 256, 256); g.fillStyle = c2; g.fillRect(0, 0, 128, 128); g.fillRect(128, 128, 128, 128); g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 3; g.strokeRect(0, 0, 256, 256); g.strokeRect(0, 0, 128, 128); g.strokeRect(128, 128, 128, 128); }); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(w / 3, d / 3); const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshToonMaterial({ map: tx, gradientMap: grad })); f.rotation.x = -Math.PI / 2; f.position.set(0, 0.01, z0); f.receiveShadow = true; S.scene.add(f); return f; }
// lobby: back wall at z=-6 with three elevators at x=-6,0,6
function lobby(S, o = {}) {
  const wallC = '#efe6d8', wm = lam(wallC);
  tileFloor(S, 22, 20, 2);
  [-1, 1].forEach(s => { const sw = box(0.3, 7.5, 20, wm, false, 0); sw.position.set(s * 10.5, 3.75, 3.6); S.scene.add(sw); const ed = box(0.4, 7.5, 0.4, wm, false, 0); ed.position.set(s * 9.6, 3.75, -6.0); S.scene.add(ed); });
  const hd = box(21, 3.0, 0.4, wm, false, 0); hd.position.set(0, 6.0, -5.8); S.scene.add(hd);
  const ce = box(21, 0.2, 20, lam('#f8fafc'), false, 0); ce.position.set(0, 7.5, 3.6); S.scene.add(ce);
  const base = box(21, 0.35, 0.1, lam('#7c4a1e'), false, 0.02); base.position.set(0, 0.18, -5.55); S.scene.add(base);
  [-8.6, 8.6].forEach(x => { const p = box(0.9, 0.35, 0.9, lam('#7c4a1e'), false, 0.02); p.position.set(x, 7.2, -2); S.scene.add(p); });
  for (let x = -6; x <= 6; x += 6) { const lp = box(1.6, 0.12, 1.6, glowM('#fff7e0'), false, 0.02); lp.position.set(x, 7.38, 0); S.scene.add(lp); }
  const els = [-6, 0, 6].map((x, i) => elevator(S, x, -6, { expr: i === 1 ? (o.expr || 'neutral') : 'flat', spk: i === 1 ? (o.spk === undefined ? 'a' : o.spk) : null, wall: wallC }));
  if (o.plants !== false) { plant(S, -9.0, -4.6); plant(S, 9.0, -4.6); }
  if (o.bench) benchIn(S, -6.5, 2.5);
  const pl = new THREE.PointLight(0xfff0d0, o.light ?? 17, 40, 1.2); pl.position.set(0, 6.5, 2); S.scene.add(pl);
  const pl2 = new THREE.PointLight(0xfff0d0, 6, 30, 1.2); pl2.position.set(0, 5.5, -3); S.scene.add(pl2);
  return { els, el: els[1] };
}
// inside a car: back wall z=-2.5, side walls x=±w/2, face screen on the back wall, button panel on the right wall
function carIn(S, o = {}) {
  const w = o.w || 5, d = o.d || 4.6, h = o.h || 5.2, wood = lam(o.wall || '#e9c98b'), steel = lam('#cbd5e1');
  const g = new THREE.Group(); S.scene.add(g);
  const fl = box(w, 0.2, d, lam('#57534e'), false, 0); fl.position.set(0, -0.1, -2.5 + d / 2); g.add(fl);
  const bw = box(w, h, 0.2, wood, false, 0); bw.position.set(0, h / 2, -2.6); g.add(bw);
  [-1, 1].forEach(s => { const sw = box(0.2, h, d, wood, false, 0); sw.position.set(s * (w / 2 + 0.1), h / 2, -2.5 + d / 2); g.add(sw); for (let k = 0; k < 3; k++) { const pnl = box(0.04, 1.7, d / 3 - 0.3, lam('#d9b77a'), false, 0); pnl.position.set(s * (w / 2 - 0.02), 2.1, -2.5 + d / 6 + k * d / 3); g.add(pnl); } });
  const ce = box(w, 0.2, d, lam('#f5f5f4'), false, 0); ce.position.set(0, h, -2.5 + d / 2); g.add(ce);
  const lp = box(w * 0.6, 0.06, 1.2, glowM('#fff7e0'), false, 0); lp.position.set(0, h - 0.12, -0.6); g.add(lp);
  const rail = box(w - 0.6, 0.12, 0.14, steel, false, 0.02); rail.position.set(0, 1.55, -2.38); g.add(rail);
  [-1, 1].forEach(s => { const r2 = box(0.14, 0.12, d - 1.0, steel, false, 0.02); r2.position.set(s * (w / 2 - 0.14), 1.55, -2.5 + d / 2 - 0.3); g.add(r2); });
  // front frame (doors open toward camera side)
  const fz = -2.5 + d;
  const face = faceScreen({ expr: o.expr || 'neutral', spk: o.spk === undefined ? 'a' : o.spk, w: o.fw || 1.7, h: o.fh || 0.95 }); face.head.position.set(0, h - 1.0, -2.44); g.add(face.head);
  const px = w / 2 - 0.04, pz = o.pz ?? (fz - 1.0);
  const panel = box(0.08, 1.7, 0.8, lam('#a1a1aa'), false, 0.03); panel.position.set(px, 2.3, pz); g.add(panel);
  const btns = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) { const m = glowM('#fde68a'); const b = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.17, 0.17), m); b.position.set(px - 0.06, 2.95 - r * 0.24, pz - 0.17 + c * 0.34); g.add(b); btns.push(m); }
  const pl = new THREE.PointLight(0xfff0d0, o.light ?? 16, 18, 1.2); pl.position.set(0, h - 0.8, 0.6); g.add(pl);
  return { g, face, btns, panelPos: [px, 2.3, pz], fz, w, h,
    flash(lt, rate = 8) { btns.forEach((m, i) => m.color.set(Math.sin(lt * rate + i * 1.7) > 0.4 ? '#ef4444' : '#fde68a')); },
    glowAll(c) { btns.forEach(m => m.color.set(c)); } };
}
// cutaway building: floors every 7 units, shaft in the middle, a car that can sit at any height
function shaft(S, o = {}) {
  S.scene.background = new THREE.Color('#9cc9ef');
  const conc = lam('#a8a29e'), wallR = lam('#efe6d8');
  for (let f = 0; f < 4; f++) { const y = f * 7; [-1, 1].forEach(s => { const sl = box(4.4, 0.6, 6, conc, true, 0.05); sl.position.set(s * 4.6, y - 0.3, 0); S.scene.add(sl); const bw = box(4.4, 7, 0.2, wallR, false, 0); bw.position.set(s * 4.6, y + 3.5, -3); S.scene.add(bw); const nm = labelBox(1.1, 0.8, 0.1, [String(f + 1)], '#1f2937', AMBER, 140); nm.position.set(s * 4.6, y + 5.6, -2.85); S.scene.add(nm); }); }
  [-1, 1].forEach(s => { const sh = box(0.4, 28, 6, lam('#78716c'), false, 0.05); sh.position.set(s * 2.4, 14, 0); S.scene.add(sh); const ow = box(0.5, 28, 6.2, lam('#57534e'), false, 0.05); ow.position.set(s * 7.05, 14, 0); S.scene.add(ow); });
  const sb = box(4.4, 28, 0.2, lam('#44403c'), false, 0); sb.position.set(0, 14, -3); S.scene.add(sb);
  const gnd = box(30, 0.5, 30, lam('#6cc26a'), false, 0); gnd.position.set(0, -0.85, 0); S.scene.add(gnd);
  const car = new THREE.Group(); S.scene.add(car); const wood = lam('#e9c98b');
  const cf = box(3.9, 0.25, 4.4, lam('#57534e')); cf.position.y = 0; car.add(cf); const cc = box(3.9, 0.25, 4.4, lam('#475569')); cc.position.y = 4.8; car.add(cc);
  const cb = box(3.9, 4.8, 0.15, wood, false, 0.03); cb.position.set(0, 2.4, -2.1); car.add(cb); [-1, 1].forEach(s => { const cs = box(0.15, 4.8, 4.4, wood, false, 0.03); cs.position.set(s * 1.88, 2.4, 0); car.add(cs); });
  const cable = box(0.12, 24, 0.12, lam('#111827'), false, 0); cable.position.set(0, 4.9 + 12, 0); car.add(cable);
  const face = faceScreen({ expr: o.expr || 'flat', spk: o.spk === undefined ? null : o.spk, w: 1.4, h: 0.8 }); face.head.position.set(0, 4.0, -2.0); car.add(face.head);
  const cl = new THREE.PointLight(0xfff0d0, 8, 9, 1.2); cl.position.set(0, 4.2, 0.5); car.add(cl);
  const pl = new THREE.PointLight(0xffffff, 12, 40, 1.0); pl.position.set(0, 10, 14); S.scene.add(pl);
  return { car, face };
}
// ---------- cast ----------
function banker(o = {}) { const c = makeChar({ shirt: '#f8fafc', jacket: '#475569', tie: '#0f766e', pants: '#475569', hair: '#3b2414', skin: '#f1c27d', acc: 'glasses', expr: 'nervous', spk: 'b', shoes: '#111', ...o }); const bc = box(0.85, 0.62, 0.22, lam('#7c2d12'), true, 0.03); bc.position.set(0, -1.45, 0.05); c.armL.add(bc); return c; }
function lady(o = {}) { return makeChar({ shirt: '#f472b6', pants: '#7e22ce', hair: '#111', long: true, lashes: true, skin: '#8d5a3b', expr: 'worried', spk: 'l', ...o }); }
function tissue(c, arm = 'armR') { const t = box(0.34, 0.34, 0.06, lam('#ffffff'), false, 0.015); t.position.set(0, -1.3, 0.32); c[arm].add(t); return t; }
function tissueBox(S, x, y, z) { const b = box(0.7, 0.4, 0.45, lam('#38bdf8'), true, 0.03); b.position.set(x, y + 0.2, z); S.scene.add(b); const t = box(0.3, 0.3, 0.05, lam('#fff'), false, 0.01); t.position.set(x, y + 0.55, z); t.rotation.z = 0.2; S.scene.add(t); return b; }
function stool(S, x, z) { const s = box(0.9, 0.6, 0.9, lam('#a16207'), true, 0.03); s.position.set(x, 0.3, z); S.scene.add(s); return s; }
function tech(o = {}) { const c = makeChar({ shirt: '#f97316', pants: '#1e3a8a', cap: '#1e3a8a', skin: '#c68642', expr: 'confused', spk: null, collar: '#fed7aa', ...o }); const st = box(0.06, 0.7, 0.06, lam('#111'), false, 0.01); st.position.set(0, 2.1, 0.36); st.rotation.z = 0.2; c.g.add(st); const disc = box(0.22, 0.22, 0.08, lam('#9ca3af'), false, 0.015); disc.position.set(0, -1.3, 0.3); c.armR.add(disc); return c; }
function rider(i, o = {}) { return folk(i, { expr: 'flat', ...o }); }
function place(S, c, x, z, ry = 0) { c.g.position.set(x, 0, z); c.g.rotation.y = ry; S.scene.add(c.g); return c; }
function sitStool(S, c, x, z, ry) { stool(S, x, z); seat(c, -0.55); c.g.position.x = x; c.g.position.z = z; c.g.rotation.y = ry; c.g.position.y = -0.55 + 0.05; S.scene.add(c.g); return c; }
function hugPose(c, lt, i = 0) { c.armL.rotation.x = c.armR.rotation.x = -1.45; c.armL.rotation.z = -0.25; c.armR.rotation.z = 0.25; c.g.position.y = Math.abs(Math.sin(lt * 3 + i)) * 0.05; c.head.rotation.z = Math.sin(lt * 2 + i) * 0.08; }
// ---------- shots ----------
const SHOTS = {
  // 0-1.9 the lobby: three elevators, a crowd waits; push in on the middle one
  lobbyWide(S) {
    const L = lobby(S, { bench: true, spk: null }); const ws = [[-2.6, -3.0], [-0.6, -2.4], [1.4, -2.9], [3.4, -2.2], [-4.6, -1.8]].map(([x, z], i) => place(S, rider(i + 1), x, z, Math.PI + (i - 2) * 0.12));
    const sit = sitStool(S, rider(4), -6.5, 2.5, 0.4); S.scene.children.slice(-1);
    post = (lt) => { if (lt > 1.0) tag(0, 6.3, -5.6, 'FEELINGS FIRST', lt, 1.0, { size: 46, bg: '#1c1410', border: AMBER, fg: AMBER }); };
    return (lt, d) => { ws.forEach((c, i) => { c.head.rotation.x = -0.25; c.g.position.y = Math.abs(Math.sin(lt * 4 + i)) * 0.04; if (i === 1) { c.armR.rotation.x = -0.8 + Math.sin(lt * 10) * 0.15; } }); L.el.face.setExpr(lt > 1.0 ? 'flat' : 'neutral'); L.el.btn[0].color.set(Math.sin(lt * 9) > 0 ? '#fde68a' : '#78716c');
      const p = ease(clamp(lt / d)); look(lerp(-1.2, 0.3, p), lerp(4.4, 4.2, p), lerp(9.6, 6.4, p), 0, lerp(3.6, 4.0, p), -6); };
  },
  // 1.9-3.6 push in on the face display: it squints at the riders
  elevPush(S) {
    const L = lobby(S, { spk: null }); const c = place(S, rider(2), -1.1, -2.8, Math.PI + 0.2); const c2 = place(S, rider(3), 1.3, -3.0, Math.PI - 0.2);
    post = (lt) => { tag(0, 6.15, -5.6, 'HOW DO WE FEEL?', lt, 0.5, { size: 44, bg: '#1c1410', border: AMBER, fg: AMBER }); };
    return (lt, d) => { L.el.face.setExpr(lt < 0.4 ? 'neutral' : 'flat'); c.armR.rotation.x = -1.2 + Math.sin(lt * 14) * 0.25; c.head.rotation.x = -0.3; c2.head.rotation.x = -0.4; c2.head.rotation.y = Math.sin(lt * 2) * 0.2; L.el.btn[0].color.set(Math.sin(lt * 14) > 0 ? '#ef4444' : '#fde68a');
      const p = easeOut(clamp(lt / d)); look(lerp(1.8, 0.4, p), lerp(3.4, 4.6, p), lerp(3.2, -1.2, p), 0, lerp(4.4, 5.0, p), -5.6); };
  },
  // 3.6-5.4 inside: a rider hammers the button panel, nothing happens
  buttonMash(S) {
    const C = carIn(S, { spk: null, expr: 'flat' }); const c = place(S, rider(1, { expr: 'angry' }), 1.75, 0.1, 0.95);
    post = (lt) => { const [x, y] = proj(C.panelPos[0] - 0.1, 3.4, C.panelPos[2]); bubbleTxt(x - 120, y - 40, 'NOPE.', lt, 0.8, { size: 64, bg: AMBER }); };
    return (lt, d) => { C.flash(lt, 14); c.armR.rotation.x = -1.6 + Math.abs(Math.sin(lt * 11)) * 0.35; c.armR.rotation.z = -0.1; c.armL.rotation.x = -0.4; c.setExpr(lt > 0.9 ? 'shock' : 'angry'); c.g.position.y = Math.abs(Math.sin(lt * 11)) * 0.04;
      const p = ease(clamp(lt / d)); look(lerp(-1.0, -0.6, p), lerp(3.4, 3.2, p), lerp(5.4, 4.8, p), 2.0, 2.7, 0.7, 0.015, lt); };
  },
  // 5.4-7.1 riders stuck, the screen behind them asks the question
  ridersStuck(S) {
    const C = carIn(S, { spk: null, expr: 'neutral' }); const rs = [[-1.4, -0.8], [0.2, -1.2], [1.5, -0.6]].map(([x, z], i) => place(S, rider(i + 3), x, z, (i - 1) * -0.15));
    post = (lt) => { tag(0, 5.1, -2.4, 'HOW ARE YOU, REALLY?', lt, 0.3, { size: 40, bg: '#1c1410', border: AMBER, fg: AMBER }); };
    return (lt, d) => { rs.forEach((c, i) => { c.head.rotation.y = lt > 0.6 + i * 0.2 ? lerp(0, (i - 1) * 0.6 + 0.9, ease(clamp((lt - 0.6 - i * 0.2) / 0.3))) : 0; c.setExpr(lt > 0.9 ? 'flat' : 'worried'); c.g.position.y = Math.sin(lt * 2 + i) * 0.02; }); C.face.setExpr(lt > 1.0 ? 'smile' : 'neutral');
      const p = ease(clamp(lt / d)); look(lerp(0.3, 0, p), lerp(3.7, 3.8, p), lerp(7.6, 6.6, p), 0, 3.4, -1); };
  },
  // 7.1-8.6 the witness freezes in the lobby, then shouts
  witnessShout(S) {
    const L = lobby(S, { spk: null }); const w = WIT(); w.g.position.set(0.5, 0, 1.8); w.g.rotation.y = 0.05; S.scene.add(w.g); const T = 0.15;
    post = (lt) => { if (lt > T && lt < T + 1.3) shockLines(...proj(0.5, 3.2, 1.8).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.4 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.4 + Math.sin(lt * 12 + 1) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 7)) * 0.35 * Math.exp(-(lt - T) * 1.4) : 0; L.el.face.setExpr('flat');
      look(lerp(1.2, 0.8, easeOut(clamp(lt / d))), 3.3, lerp(10, 7.6, easeOut(clamp(lt / 0.8))), 0.4, 3.6, 0, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  // 8.6-11.1 tracking: a sweating banker between two riders who stare at him
  bankerTrack(S) {
    const C = carIn(S, { spk: null, expr: 'neutral' }); const b = place(S, banker({ spk: null }), 0, -0.6, 0); const r1 = place(S, rider(5), -1.6, -1.2, 0.5), r2 = place(S, rider(2), 1.6, -1.3, -0.5);
    post = (lt) => { sweat(lt, 0.55, 3.6, -1.0, 0.2); tag(0, 5.1, -2.4, '...', lt, 0.6, { size: 54, bg: '#1c1410', border: AMBER, fg: AMBER }); };
    return (lt, d) => { b.setExpr('nervous'); b.head.rotation.y = Math.sin(lt * 3) * 0.25; b.armR.rotation.x = -0.4 + Math.sin(lt * 2.4) * 0.15; [r1, r2].forEach((c, i) => { c.head.rotation.y = i ? 0.45 : -0.45; c.setExpr('flat'); }); C.face.setExpr(lt > 1.4 ? 'flat' : 'neutral');
      const k = ease(clamp(lt / d)); look(lerp(-1.8, 1.6, k), 3.8, lerp(6.6, 6.0, k), lerp(-0.4, 0.3, k), 3.1, -1); };
  },
  // 11.1-14.0 close on the banker: "I hate Mondays. And Tuesdays. Honestly, all of them."
  bankerTalk(S) {
    const C = carIn(S, { spk: null, expr: 'neutral' }); const b = place(S, banker(), 0, -1.0, 0);
    post = (lt) => { if (lt > 1.6) bubbleTxt(W / 2 + 230, 470, 'ALL OF THEM', lt, 1.7, { size: 48, bg: '#fecaca' }); };
    return (lt, d) => { b.setExpr(lt < 1.3 ? 'angry' : 'worried'); b.armR.rotation.x = -1.0 + Math.sin(lt * 5) * 0.35; b.armR.rotation.z = 0.3; b.head.rotation.y = Math.sin(lt * 1.6) * 0.12; b.g.position.y = lt > 1.3 ? Math.abs(Math.sin(lt * 6)) * 0.03 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.5, p), lerp(3.4, 3.2, p), lerp(3.9, 3.3, p), 0, 3.0, -1.0); };
  },
  // 14.0-16.0 the screen beams: "Thank you for sharing. Going up."
  elevNod(S) {
    const C = carIn(S, { spk: 'a', expr: 'smile' }); const b = place(S, banker({ spk: null, expr: 'shock' }), -1.2, -0.4, 0.4);
    post = (lt) => { const [x, y] = proj(0, 3.9, -2.4); heartsAt(x, y - 40, lt); sparkleAt([[-0.95, 4.5, -2.3], [0.95, 3.7, -2.3]], lt, 0.6); if (lt > 1.2) bubbleTxt(W / 2, 1180, 'GOING UP!', lt, 1.2, { size: 60, bg: '#86efac' }); };
    return (lt, d) => { C.face.setExpr('smile'); C.glowAll(lt > 1.2 ? '#86efac' : '#fde68a'); b.head.rotation.x = -0.4; b.setExpr(lt > 1.3 ? 'smile' : 'shock'); b.head.rotation.y = 0.5;
      const p = ease(clamp(lt / d)); const sh = lt > 1.4 ? 0.06 : 0; look(lerp(0.5, 0.2, p), lerp(3.0, 3.3, p), lerp(2.0, 1.4, p), 0, 4.0, -2.4, sh, lt); };
  },
  // 16.0-17.1 cutaway: the car rockets up the shaft, banker's hair blown back
  shootUp(S) {
    const SH = shaft(S, { expr: 'smile' }); const b = banker({ spk: null, expr: 'shock' }); b.g.position.set(0, 0.12, 0.4); SH.car.add(b.g);
    post = (lt) => { speedLines(lt, 0.6); bubbleTxt(W / 2, 360, 'WHEEE', lt, 0.25, { size: 70, bg: '#ffffff' }); };
    return (lt, d) => { const y = lerp(0.3, 16, easeIn(clamp(lt / d))); SH.car.position.y = y; b.armL.rotation.z = -2.6; b.armR.rotation.z = 2.6; b.setExpr(lt > 0.4 ? 'smile' : 'shock');
      look(0.6, y + 3.2, 13.5, 0, y + 2.6, 0, 0.05, lt); };
  },
  // 17.1-20.0 reporter in the lobby, deadpan
  reporterDay(S) {
    const L = lobby(S, { spk: null, expr: 'smile' }); const r = reporter(0.3, 1.4, 0.05); S.scene.add(r.g); const ws = [[-3.0, -2.6], [3.4, -2.4]].map(([x, z], i) => { const c = place(S, rider(i + 1, { expr: 'worried' }), x, z, i ? -0.4 : 0.4); tissue(c); c.armR.rotation.x = -2.4; return c; });
    post = (lt) => { if (lt > 0.05 && lt < 0.45) star(...proj(0.7, 4.6, 1.4).slice(0, 2), 80, 1); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.setExpr('flat'); r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; ws.forEach((c, i) => { c.armR.rotation.x = -2.4 + Math.sin(lt * 5 + i) * 0.2; c.head.rotation.x = 0.15; });
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.4, p), 3.7, lerp(8.0, 5.6, p), 0.1, 3.5, 0); };
  },
  // 20.0-23.5 a freight elevator turned support group: a circle on stools, tissues in the middle
  crowdWide(S) {
    const C = carIn(S, { spk: null, expr: 'smile', w: 10, d: 7, h: 6, fw: 2.2, fh: 1.2, light: 26 }); tissueBox(S, 0, 0, 0.4);
    const ring = Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (0.05 + i / 6 * 0.9); const x = Math.cos(a) * 3.0, z = 0.4 - Math.sin(a) * 1.8 + 0.6; return sitStool(S, folk(i + 1, { expr: i % 2 ? 'worried' : 'smile' }), x, z, Math.atan2(-x, 0.4 - z)); });
    post = (lt) => { ring.forEach((c, i) => { if (i % 2) { const [x, y] = proj(c.g.position.x, 2.6, c.g.position.z); tearDrops(x, y, lt + i, 2, 24, 0.6); } }); };
    return (lt, d) => { ring.forEach((c, i) => { c.head.rotation.z = Math.sin(lt * 2 + i) * 0.1; c.armR.rotation.x = -0.9 + Math.sin(lt * 3 + i) * 0.3; }); C.face.setExpr('teary');
      const p = ease(clamp(lt / d)); look(lerp(-2.5, 1.5, p), lerp(7.4, 6.8, p), lerp(11.0, 9.8, p), 0, 1.6, -0.6); };
  },
  // 23.5-26.5 a woman on a stool: "My goldfish ran away. I still don't know how."
  ladyTalk(S) {
    const C = carIn(S, { spk: null, expr: 'teary', w: 10, d: 7, h: 6, fw: 2.2, fh: 1.2, light: 26 }); const l = sitStool(S, lady(), 0, 0.6, 0); tissue(l); const n1 = sitStool(S, folk(2, { expr: 'worried' }), -2.4, 0.2, 0.7); const n2 = sitStool(S, folk(5, { expr: 'worried' }), 2.4, 0.2, -0.7);
    post = (lt) => { const [x, y] = proj(0, 2.55, 1.1); tearDrops(x, y, lt, 2, 46, 0.8); if (lt > 1.5) { const [bx, by] = proj(1.1, 3.9, 0.6); bubbleTxt(bx + 90, by, 'HOW?!', lt, 1.6, { size: 52, bg: '#bae6fd' }); } };
    return (lt, d) => { l.setExpr(lt > 1.4 ? 'confused' : 'worried'); l.armR.rotation.x = lt < 1.4 ? -2.3 + Math.sin(lt * 4) * 0.15 : -0.9; l.armL.rotation.z = lt > 1.4 ? -0.7 - Math.sin(lt * 4) * 0.2 : 0; l.head.rotation.z = Math.sin(lt * 2.2) * 0.08; [n1, n2].forEach((c, i) => { c.head.rotation.z = Math.sin(lt * 3 + i) * 0.1; c.armL.rotation.x = -1.6; });
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.5, p), lerp(3.0, 2.9, p), lerp(6.6, 5.8, p), 0, 2.4, 0.4); };
  },
  // 26.5-28.6 the witness stares, the lobby elevator behind him full of sobbing people
  witnessStare(S) {
    const L = lobby(S, { spk: null, expr: 'teary' }); L.el.doors(1); const cr = [[-0.8, -7.4], [0.3, -8.1], [0.9, -7.0]].map(([x, z], i) => { const c = place(S, folk(i + 2, { expr: 'worried' }), x, z, 0.1 * (i - 1)); tissue(c); c.armR.rotation.x = -2.4; return c; }); const w = WIT(); w.g.position.set(1.3, 0, 1.4); w.g.rotation.y = -0.25; S.scene.add(w.g); const T = 0.1;
    post = (lt) => { cr.forEach((c, i) => { const [x, y] = proj(c.g.position.x, 3.0, c.g.position.z + 0.6); tearDrops(x, y, lt + i, 2, 16, 0.45); }); dust([[1.3, 3.6, 1.4]], lt, T, 0.8); };
    return (lt, d) => { cr.forEach((c, i) => { c.armR.rotation.x = -2.4 + Math.sin(lt * 6 + i) * 0.2; c.head.rotation.z = Math.sin(lt * 3 + i) * 0.12; });
      w.setExpr(lt < 0.5 ? 'shock' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.3 + Math.sin(lt * 7) * 0.4 : 0; w.armR.rotation.x = lt > 0.5 ? -1.0 - Math.sin(lt * 7) * 0.3 : 0; w.head.rotation.y = Math.sin(lt * 4) * 0.15;
      const p = ease(clamp(lt / d)); look(lerp(3.2, 2.6, p), 3.6, lerp(8.2, 6.8, p), 0.2, 3.1, -1.5, lt > T && lt < T + 0.35 ? 0.08 : 0, lt); };
  },
  // 28.6-29.8 the support group stands for a sobbing group hug, tissues raining
  crowdSob(S) {
    const C = carIn(S, { spk: null, expr: 'cry', w: 10, d: 7, h: 6, fw: 2.2, fh: 1.2, light: 26 }); tissueBox(S, 3.6, 0, -1.6);
    const cs = Array.from({ length: 7 }, (_, i) => { const a = i / 7 * Math.PI * 2; const c = folk(i + 1, { expr: 'worried' }); place(S, c, Math.cos(a) * 1.7, -0.2 + Math.sin(a) * 1.2, -a - Math.PI / 2); return c; });
    post = (lt) => { tissues(lt, 0); };
    return (lt, d) => { cs.forEach((c, i) => { hugPose(c, lt, i); c.armL.rotation.z = -0.6; c.armR.rotation.z = 0.6; c.g.position.y = Math.abs(Math.sin(lt * 6 + i)) * 0.06; });
      const p = ease(clamp(lt / d)); look(lerp(-1.4, 1.4, p), 5.6, lerp(9.6, 8.8, p), 0, 2.2, -0.2, 0.02, lt); };
  },
  // 29.8-32.2 cutaway: the mayor is stuck between floors 1 and 2, people peer in
  shaftWide(S) {
    const SH = shaft(S, { expr: 'flat' }); SH.car.position.y = 3.6; const m = mayor({ spk: null, expr: 'nervous' }); m.g.position.set(0, 0.12, 0.4); SH.car.add(m.g);
    const ps = [[-4.2, 7.0, 1.0, 0.9], [-5.4, 7.0, 0.2, 0.7], [4.4, 0, 1.2, -0.9], [5.4, 0, 0.0, -0.7]].map(([x, y, z, ry], i) => { const c = folk(i + 2, { expr: 'confused' }); c.g.position.set(x, y, z); c.g.rotation.y = ry; S.scene.add(c.g); return c; });
    post = (lt) => { tag(0, 9.8, 2.0, 'FLOOR 1½', lt, 0.5, { size: 46, bg: '#1c1410', border: AMBER, fg: AMBER }); sweat(lt, 0.5, 7.2, 0.6, 0.6); };
    return (lt, d) => { SH.car.position.y = 3.6 + Math.sin(lt * 30) * 0.02 * (lt < 0.4 ? 1 : 0); m.armR.rotation.x = -2.4 + Math.abs(Math.sin(lt * 6)) * 0.4; m.setExpr('nervous'); ps.forEach((c, i) => { c.head.rotation.x = i < 2 ? 0.4 : -0.4; c.head.rotation.y = Math.sin(lt * 1.5 + i) * 0.2; });
      const p = ease(clamp(lt / d)); look(lerp(-1.0, 0.5, p), lerp(8.8, 7.0, p), lerp(21, 15.5, p), 0, lerp(7.0, 6.2, p), 0); };
  },
  // 32.2-35.0 close on the mayor, forced grin: "I'm fine! I feel great! Everything is fine!"
  mayorTalk(S) {
    const SH = shaft(S, { expr: 'flat' }); SH.car.position.y = 3.6; const m = mayor({ expr: 'smile' }); m.g.position.set(0, 0.12, 0.4); SH.car.add(m.g);
    post = (lt) => { sweat(lt, 0.55, 7.2, 1.0, 0.1); sweat(lt + 0.4, -0.55, 7.0, 1.0, 0.5); if (lt > 1.8) bubbleTxt(W / 2 - 220, 520, 'FINE!', lt, 1.9, { size: 64, bg: '#fde047', rot: 0.08 }); };
    return (lt, d) => { m.setExpr(lt > 1.9 ? 'nervous' : 'smile'); m.armR.rotation.z = 0.6 + Math.sin(lt * 9) * 0.3; m.armR.rotation.x = -1.2; m.armL.rotation.z = -0.6 - Math.sin(lt * 9 + 1) * 0.3; m.armL.rotation.x = -1.2; m.head.rotation.z = Math.sin(lt * 5) * 0.05; m.g.position.y = 0.12 + Math.abs(Math.sin(lt * 8)) * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.5, p), 6.9, lerp(5.8, 5.0, p), 0, 6.6, 0.4, 0.03, lt); };
  },
  // 35.0-37.2 the car's screen, unimpressed: "Ding. That sounded like denial."
  elevDenial(S) {
    const C = carIn(S, { spk: 'a', expr: 'flat' }); const m = place(S, mayor({ spk: null, expr: 'shock' }), 0.9, 0.3, Math.PI - 0.3);
    post = (lt) => { if (lt > 1.4) tag(0, 5.2, -2.4, 'DENIAL DETECTED', lt, 1.4, { size: 40, bg: '#7f1d1d', border: '#fca5a5' }); };
    return (lt, d) => { C.face.setExpr('flat'); C.glowAll(lt > 0.3 && Math.sin(lt * 6) > 0 ? '#ef4444' : '#fde68a'); m.head.rotation.x = -0.35; m.armL.rotation.x = -0.6; m.setExpr('shock');
      const p = ease(clamp(lt / d)); look(lerp(-0.6, -0.3, p), lerp(3.8, 3.9, p), lerp(3.4, 2.6, p), 0, 4.1, -2.4); };
  },
  // 37.2-38.6 the reporter strides across the lobby, mic held up to the elevator
  reporterFollow(S) {
    const L = lobby(S, { spk: null, expr: 'sad' }); const r = reporter(3, 0, -Math.PI / 2); S.scene.add(r.g); const m = place(S, mayor({ spk: null, expr: 'worried' }), -2.6, -1.6, 0.4); tissue(m); m.armR.rotation.x = -2.3;
    return (lt, d) => { const k = ease(clamp(lt / d)); r.g.position.x = lerp(4.6, 1.2, k); r.g.position.z = lerp(1.6, -2.0, k); r.g.rotation.y = lerp(-Math.PI / 2, -Math.PI * 0.85, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -2.0; r.setExpr('flat'); L.el.face.setExpr('sad'); m.armR.rotation.x = -2.3 + Math.sin(lt * 6) * 0.15;
      look(lerp(5.4, 3.0, k), 4.0, lerp(8.6, 7.0, k), r.g.position.x - 1.2, 3.3, -2.5); };
  },
  // 38.6-41.5 reporter to camera, slow zoom, low drums
  reporterCam(S) {
    const L = lobby(S, { spk: null, expr: 'sad' }); const r = reporter(0.2, 1.0, 0); S.scene.add(r.g);
    post = (lt) => { vignette(0.25 + 0.3 * clamp(lt / 3)); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); L.el.face.setExpr(lt > 1.8 ? 'teary' : 'sad');
      const z = lerp(8.6, 5.0, ease(clamp(lt / d))); look(0.3, 3.5, z, 0.2, 3.5, 1.0); };
  },
  // 41.5-43.6 a technician presses a stethoscope to the doors... and hears sobbing
  techListen(S) {
    const L = lobby(S, { spk: null, expr: 'sad' }); const t = place(S, tech(), 0.9, -4.7, Math.PI - 0.35);
    post = (lt) => { if (lt > 0.7) tag(0.4, 5.0, -4.2, 'SNIFF...', lt, 0.7, { size: 40, bg: '#1e3a8a', border: '#93c5fd' }); const [x, y] = proj(0, 4.6, -5.5); tearDrops(x, y, lt, 2, 70, 0.7); };
    return (lt, d) => { t.armR.rotation.x = -1.4; t.armR.rotation.z = 0.25; t.head.rotation.y = -0.4; t.setExpr(lt > 1.0 ? 'shock' : 'confused'); L.el.face.setExpr('sad'); L.el.tremble(lt, 0.02);
      const p = ease(clamp(lt / d)); look(lerp(-3.4, -2.6, p), lerp(3.6, 3.9, p), lerp(1.8, 0.6, p), 0.4, 3.6, -5.2); };
  },
  // 43.6-44.8 fast push into the display: the elevator starts crying, doors trembling
  cryPush(S) {
    const L = lobby(S, { spk: null, expr: 'cry' });
    post = (lt) => { const [x, y] = proj(0, 4.7, -5.5); tearDrops(x, y, lt, 4, 120, 1); };
    return (lt, d) => { L.el.face.setExpr('cry'); L.el.tremble(lt, 0.04);
      const p = easeOut(clamp(lt / d)); look(lerp(0, 0.2, p), lerp(3.8, 5.0, p), lerp(6.0, -0.4, p), 0, 4.9, -5.6, 0.02, lt); };
  },
  // 44.8-47.6 reveal close-up, total seriousness: "Everyone keeps pushing my buttons."
  reveal(S) {
    const L = lobby(S, { expr: 'sad' });
    post = (lt) => { const [x, y] = proj(0, 4.7, -5.5); tearDrops(x, y, lt, 4, 150, 1.2); vignette(0.4 + 0.1 * clamp(lt / 2.5)); };
    return (lt, d) => { L.el.face.setExpr('sad'); L.el.btn[0].color.set(lt > 1.4 && Math.sin(lt * 12) > 0 ? '#ef4444' : '#fde68a');
      const p = ease(clamp(lt / d)); look(lerp(0.3, 0.1, p), lerp(5.0, 5.15, p), lerp(-1.2, -1.6, p), 0, 5.15, -5.6); };
  },
  // 47.6-49.3 hold: reporter and witness stare, silent; music stopped
  holdReact(S) {
    const L = lobby(S, { spk: null, expr: 'sad' }); const r = reporter(-1.4, 0.4, 0.15); r.spk = null; S.scene.add(r.g); const w = WIT({ expr: 'flat', spk: null }); w.g.position.set(1.4, 0, 0.4); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); r.armR.rotation.x = -1.3; r.head.rotation.y = lt > 0.9 ? -0.5 : 0; w.head.rotation.y = lt > 1.0 ? 0.5 : 0;
      look(0, 3.2, lerp(7.6, 7.1, lt / d), 0, 3.3, 0); };
  },
  // 49.3-51.9 the passengers hug the control panel
  hugWide(S) {
    const C = carIn(S, { spk: null, expr: 'cry', w: 6 }); const bp = box(1.6, 1.9, 0.14, lam('#a1a1aa'), true, 0.03); bp.position.set(0, 2.2, -2.42); S.scene.add(bp);
    const bb = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const m = glowM('#fde68a'); const b = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.05), m); b.position.set(-0.4 + c * 0.4, 2.85 - r * 0.42, -2.33); S.scene.add(b); bb.push(m); }
    const hs = [place(S, banker({ spk: null, expr: 'worried' }), -1.15, -1.95, Math.PI / 2 + 0.25), place(S, mayor({ spk: null, expr: 'worried' }), 1.15, -1.95, -Math.PI / 2 - 0.25), place(S, lady({ spk: null }), -2.05, -1.4, Math.PI / 2 + 0.1)]; const hr = [-0.7, 0.7, -0.8];
    post = (lt) => { const [x, y] = proj(0, 4.6, -2.3); heartsAt(x, y, lt); if (lt > 1.4) sparkleAt([[0, 2.2, -2.2]], lt, 0.8); };
    return (lt, d) => { hs.forEach((c, i) => { hugPose(c, lt, i); c.head.rotation.y = hr[i]; c.setExpr(lt > 1.2 ? 'smile' : 'worried'); }); C.face.setExpr(lt > 1.4 ? 'teary' : 'cry'); bb.forEach((m, i) => m.color.set(lt > 1.4 ? '#f9a8d4' : '#fde68a'));
      const p = ease(clamp(lt / d)); look(lerp(0.7, 0.2, p), lerp(4.0, 3.8, p), lerp(5.6, 4.8, p), -0.2, 2.8, -1.8); };
  },
  // 51.9-54.2 lobby: teary smile, "Doors opening." the doors finally slide open
  doorsOpen(S) {
    const L = lobby(S, { expr: 'teary' }); const T = 1.0; const ins = [banker({ spk: null, expr: 'smile' }), lady({ spk: null, expr: 'smile' }), mayor({ spk: null, expr: 'smile' })].map((c, i) => place(S, c, (i - 1) * 0.85, -7.6, 0));
    post = (lt) => { if (lt > T) { const [x, y] = proj(0, 2.2, -6); glowRays(x, y, 0.5 * clamp((lt - T) / 0.4)); sparkleAt([[-1.3, 3.8, -5.6], [1.3, 1.6, -5.6], [0, 4.2, -5.6]], lt, 0.8); } };
    return (lt, d) => { L.el.face.setExpr('teary'); L.el.doors(ease(clamp((lt - T) / 0.7))); ins.forEach((c, i) => { c.armL.rotation.z = -0.5 - Math.sin(lt * 4 + i) * 0.2; c.armR.rotation.z = 0.5 + Math.sin(lt * 4 + i) * 0.2; c.head.rotation.z = Math.sin(lt * 2 + i) * 0.06; });
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0.2, p), lerp(4.2, 3.9, p), lerp(6.4, 3.4, p), 0, 3.4, -6); };
  },
  // 54.2-55.6 they walk out arm in arm, glowing; the next riders step in eagerly
  walkOut(S) {
    const L = lobby(S, { spk: null, expr: 'smile' }); L.el.doors(1); const ws = [banker({ spk: null, expr: 'smile' }), lady({ spk: null, expr: 'smile' }), mayor({ spk: null, expr: 'smile' })].map((c, i) => place(S, c, (i - 1) * 1.3, -5, 0)); const nx = [place(S, rider(4, { expr: 'smile' }), -3.2, 0.4, Math.PI * 0.8), place(S, rider(1, { expr: 'smile' }), 3.0, 0.8, -Math.PI * 0.8)];
    post = (lt) => { ws.forEach((c, i) => { const [x, y] = proj(c.g.position.x, 4.4, c.g.position.z); heartsAt(x, y, lt + i * 0.3); }); };
    return (lt, d) => { ws.forEach((c, i) => { c.g.position.z = lerp(-6.2, -1.4, lt / d); c.walk(lt + i * 0.3, 0.45); c.armL.rotation.z = -0.5; c.armR.rotation.z = 0.5; }); nx.forEach((c, i) => { c.walk(lt + i, 0.4); c.g.position.z = (i ? 0.8 : 0.4) - lt * 1.3; c.g.position.x = (i ? 3.0 : -3.2) * (1 - lt / d * 0.35); }); L.el.face.setExpr('smile');
      const p = ease(clamp(lt / d)); look(lerp(-0.8, 0.8, p), 3.6, lerp(7.6, 6.8, p), 0, 2.8, -3); };
  },
  // 55.6-58.4 reporter silently lowers his mic, the elevator beams behind him
  reporterLower(S) {
    const L = lobby(S, { spk: null, expr: 'smile' }); L.el.doors(1); const r = reporter(0.4, 1.6, 0.05); S.scene.add(r.g); r.spk = null; const T = 0.6; const hugger = place(S, rider(3, { expr: 'smile' }), -0.5, -7.4, 0);
    post = (lt) => { const [x, y] = proj(0, 5.2, -5.6); if (lt > 1.2) heartsAt(x, y - 60, lt); };
    return (lt, d) => { const k = easeOut(clamp((lt - T) / 1.3)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > T ? lerp(0, 0.12, ease(clamp((lt - T) / 0.6))) : 0; r.setExpr('flat'); L.el.face.setExpr('smile'); hugger.armL.rotation.z = -2.6; hugger.armR.rotation.z = 2.6 + Math.sin(lt * 6) * 0.2;
      const p = ease(clamp(lt / d)); look(lerp(0.7, 0.5, p), 4.0, lerp(10.4, 9.4, p), 0.3, 3.8, -1.5); };
  },
  endCardShot,
};
const PLAN = [
  ['lobbyWide', 0], ['elevPush', 1.9], ['buttonMash', 3.6], ['ridersStuck', 5.4], ['witnessShout', 7.1],
  ['bankerTrack', 8.6], ['bankerTalk', 11.1], ['elevNod', 14.0], ['shootUp', 16.0], ['reporterDay', 17.1],
  ['crowdWide', 20.0], ['ladyTalk', 23.5], ['witnessStare', 26.5], ['crowdSob', 28.6],
  ['shaftWide', 29.8], ['mayorTalk', 32.2], ['elevDenial', 35.0], ['reporterFollow', 37.2], ['reporterCam', 38.6],
  ['techListen', 41.5], ['cryPush', 43.6], ['reveal', 44.8], ['holdReact', 47.6],
  ['hugWide', 49.3], ['doorsOpen', 51.9], ['walkOut', 54.2], ['reporterLower', 55.6],
  ['endCardShot', 58.4],
].map(([n, t, w]) => [n, t, { noGround: true, sky: '#d6cfc2', ...(w || {}) }]);
const BLACK_AT = 58.4;
const HL = new Set(['ELEVATORS', 'REFUSE', 'FEELINGS.', 'WHY.', 'CERTIFIED', 'BRUH', 'MOMENT!', 'BANKER', 'MONDAYS.', 'TUESDAYS.', 'ALL', 'SHARING.', 'UP.', 'NORMAL', 'CROWDS', 'CHILDHOOD', 'MEMORIES.', 'GOLDFISH', 'RAN', 'AWAY.', 'HAND!', 'MAYOR', 'STUCK', 'FLOORS.', 'FINE!', 'GREAT!', 'DENIAL.', 'EXPLANATION.', 'CRYING.', 'PUSHING', 'BUTTONS.', 'HUGGED', 'CONTROL', 'PANEL.', 'DOORS', 'OPENING.']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], b: ['BANKER', '#99f6e4'], a: ['ELEVATOR', '#fcd34d'], l: ['SUPPORT GROUP', '#f9a8d4'], m: ['MAYOR', '#93c5fd'] };
