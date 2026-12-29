// ================= Episode 25: Fish buy the ocean =================
// ---------- 2D effects ----------
function fxShafts(lt, a = 0.16) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 5; i++) { const x = -60 + i * 250 + Math.sin(lt * 0.6 + i) * 40; const g = ctx.createLinearGradient(x, 0, x + 200, H * 0.85); g.addColorStop(0, `rgba(186,230,253,${a})`); g.addColorStop(1, 'rgba(186,230,253,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 90, 0); ctx.lineTo(x + 340, H * 0.85); ctx.lineTo(x + 150, H * 0.85); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
function fxBubbles(lt, n = 24, seed = 1, k = 1) {
  ctx.save(); ctx.lineWidth = 4;
  for (let i = 0; i < n; i++) { const sp = 160 + ((i * 53 + seed * 17) % 140); const y = H + 60 - ((lt * sp + i * 211 + seed * 97) % (H + 120)); const x = ((i * 197 + seed * 91) % W) + Math.sin(lt * 2 + i) * 24; const r = (8 + (i * 7) % 16) * k;
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.35, r * 0.28, 0, 7); ctx.fill(); }
  ctx.restore();
}
function fxBubblesAt(p, lt, n = 5, spread = 40) {
  const [x, y, z] = proj(...p); if (z > 1) return; ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < n; i++) { const ph = (lt * 0.9 + i / n) % 1; const r = 10 + i % 3 * 5; ctx.globalAlpha = 1 - ph * 0.7; ctx.beginPath(); ctx.arc(x + Math.sin(lt * 4 + i * 2) * spread * ph, y - ph * 420, r, 0, 7); ctx.stroke(); }
  ctx.restore();
}
function fxSplash(x, y, lt, t0, dur = 0.9, s = 1) {
  if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 4;
  ctx.globalAlpha = 1 - k; ctx.fillStyle = '#e0f2fe'; ctx.beginPath(); ctx.ellipse(x, y, 150 * s * (0.5 + k), 40 * s * (0.5 + k), 0, 0, 7); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 16; i++) { const a = -Math.PI * (0.08 + 0.84 * i / 15); const v = (240 + (i % 4) * 90) * s; const px = x + Math.cos(a) * v * k; const py = y + Math.sin(a) * v * k * 1.4 + 900 * k * k * s; ctx.fillStyle = i % 2 ? '#e0f2fe' : '#7dd3fc'; ctx.beginPath(); ctx.ellipse(px, py, 16 * s, 22 * s, 0, 0, 7); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
function fxDrips(pts, lt) {
  ctx.save(); ctx.fillStyle = '#7dd3fc'; ctx.strokeStyle = '#111'; ctx.lineWidth = 3;
  pts.forEach(([x, y, z], i) => { const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; for (let j = 0; j < 2; j++) { const ph = (lt * 1.5 + i * 0.37 + j * 0.5) % 1; ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.ellipse(sx + (j ? 14 : -10), sy + ph * 170, 9, 13, 0, 0, 7); ctx.fill(); ctx.stroke(); } });
  ctx.restore();
}
function fxCoins(x, y, lt, t0, dur = 0.8) { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 4; for (let i = 0; i < 8; i++) { const a = -Math.PI * (0.15 + 0.7 * i / 7); const r = 60 + k * 260; ctx.globalAlpha = 1 - k; ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * r, y + Math.sin(a) * r + k * k * 300, 22 * Math.abs(Math.cos(lt * 12 + i)) + 4, 22, 0, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
const gM = (c) => new THREE.MeshBasicMaterial({ color: c });
function putC(S, c, x, z, ry = 0, y = 0) { c.g.position.set(x, y, z); c.g.rotation.y = ry; S.scene.add(c.g); return c; }
const NG = { noGround: true };

// ---------- creatures ----------
const scaleCache = {};
function scaleTex(col, dark) {
  const k = col + dark; if (scaleCache[k]) return scaleCache[k];
  return scaleCache[k] = canvasTex(128, 128, (g) => { g.fillStyle = col; g.fillRect(0, 0, 128, 128); g.strokeStyle = dark; g.lineWidth = 6; for (let r = 0; r < 5; r++) for (let c = -1; c < 5; c++) { g.beginPath(); g.arc(c * 32 + (r % 2) * 16, r * 28, 16, 0.15, Math.PI - 0.15); g.stroke(); } });
}
function makeFish(o = {}) {
  const col = o.col || '#3b82f6', dark = o.dark || '#1d4ed8', finC = o.fin || '#93c5fd';
  const w = o.w || 1.6, h = o.h || 1.9, dp = o.d || 1.3;
  const g = new THREE.Group(); let expr = o.expr || 'flat', open = false;
  const sm = new THREE.MeshToonMaterial({ map: scaleTex(col, dark), gradientMap: grad });
  const fm = new THREE.MeshToonMaterial({ map: faceTex(col, expr), gradientMap: grad });
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, dp), [sm, sm, lam(dark), lam(o.belly || finC), fm, sm]); body.castShadow = true; addOutline(body, 0.06);
  body.position.y = 0.35 + h / 2; g.add(body);
  const finM = lam(finC);
  const dor = box(0.14, o.tall ? 1.3 : 0.6, o.tall ? 1.0 : 1.0, o.tall ? lam(col) : finM, true, 0.03); dor.position.set(0, h / 2 + (o.tall ? 0.5 : 0.22), -0.15); dor.rotation.x = o.tall ? -0.45 : -0.2; body.add(dor);
  [-1, 1].forEach(s => { const t = box(0.14, 0.8, 0.7, o.tall ? lam(col) : finM, true, 0.03); t.position.set(0, -h / 2 + 0.5 + s * 0.35, -dp / 2 - 0.35); t.rotation.x = s * 0.55; body.add(t); });
  [-1, 1].forEach(s => { const f = box(0.55, 0.3, 0.85, finM, true, 0.03); f.position.set(s * 0.42, 0.15, 0.12); g.add(f); });
  const armL = new THREE.Group(), armR = new THREE.Group();
  [armL, armR].forEach((A, i) => { A.position.set((i ? 1 : -1) * (w / 2 + 0.06), 0.35 + h * 0.48, 0.05); const m = box(0.14, 0.8, 0.5, finM, true, 0.03); m.position.y = -0.36; A.add(m); A.rotation.z = (i ? 1 : -1) * 0.35; g.add(A); });
  if (o.bow) { [-1, 1].forEach(s => { const b = box(0.34, 0.28, 0.1, lam(o.bow), false, 0.025); b.position.set(s * 0.2, -h / 2 + 0.25, dp / 2 + 0.06); b.rotation.z = s * 0.2; body.add(b); }); const kn = box(0.14, 0.16, 0.12, lam(o.bow), false, 0.02); kn.position.set(0, -h / 2 + 0.25, dp / 2 + 0.08); body.add(kn); }
  if (o.teeth) { for (let i = 0; i < 6; i++) { const t = box(0.13, 0.16, 0.05, lam('#ffffff'), false, 0.015); t.position.set(-0.36 + i * 0.145, -h / 2 + h * 0.3, dp / 2 + 0.03); body.add(t); } }
  let brief = null; if (o.brief) { brief = new THREE.Group(); const b = box(0.75, 0.55, 0.2, lam('#111827'), true, 0.03); brief.add(b); const hd = box(0.3, 0.1, 0.08, lam('#facc15'), false, 0.02); hd.position.y = 0.33; brief.add(hd); brief.position.set(0, -1.05, 0.15); armR.add(brief); }
  g.scale.setScalar(o.s || 1);
  const api = { g, head: body, body, armL, armR, brief, spk: o.spk || null,
    setExpr(e) { if (e === expr) return; expr = e; fm.map = faceTex(col, e, '', false, open); fm.needsUpdate = true; },
    setMouth(op) { if (op === open) return; open = op; fm.map = faceTex(col, expr, '', false, op); fm.needsUpdate = true; },
    hop(lt, a = 1) { body.position.y = 0.35 + h / 2 + Math.abs(Math.sin(lt * 8)) * 0.3 * a; body.rotation.x = Math.sin(lt * 8) * 0.06 * a; },
    flap(lt, a = 1) { armL.rotation.z = -0.35 - (Math.sin(lt * 9) * 0.5 + 0.5) * 0.5 * a; armR.rotation.z = 0.35 + (Math.sin(lt * 9 + 1) * 0.5 + 0.5) * 0.5 * a; } };
  CHARS.push(api); return api;
}
const ceoFish = (o = {}) => makeFish({ col: '#2563eb', dark: '#1e3a8a', fin: '#93c5fd', belly: '#bfdbfe', bow: '#111111', brief: true, expr: 'flat', spk: 'f', ...o });
const sharkC = (o = {}) => makeFish({ col: '#94a3b8', dark: '#475569', fin: '#cbd5e1', belly: '#f1f5f9', w: 2.0, h: 2.6, d: 1.6, tall: true, teeth: true, expr: 'angry', spk: 's', s: 1.15, ...o });
const BOARDC = [['#f97316', '#c2410c', '#fed7aa'], ['#facc15', '#a16207', '#fef08a'], ['#14b8a6', '#0f766e', '#99f6e4'], ['#ec4899', '#be185d', '#fbcfe8'], ['#a855f7', '#7e22ce', '#e9d5ff'], ['#22c55e', '#15803d', '#bbf7d0']];
const smallFish = (i, o = {}) => makeFish({ col: BOARDC[i % 6][0], dark: BOARDC[i % 6][1], fin: BOARDC[i % 6][2], expr: ['flat', 'smug'][i % 2], ...o });
function makeCrab(o = {}) {
  const col = '#ef4444'; const g = new THREE.Group(); let expr = o.expr || 'smug', open = false;
  const m = lam(col), fm = new THREE.MeshToonMaterial({ map: faceTex(col, expr), gradientMap: grad });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.1, 1.1), [m, m, m, m, fm, m]); body.castShadow = true; addOutline(body, 0.05); body.position.y = 0.9; g.add(body);
  [-1, 1].forEach(s => { const a = box(0.06, 0.5, 0.06, lam('#b91c1c'), false, 0.015); a.position.set(s * 0.3, 0.75, 0.3); a.rotation.z = -s * 0.3; body.add(a); });
  [-1, 1].forEach(s => { for (let k = 0; k < 3; k++) { const l = box(0.7, 0.12, 0.12, lam('#dc2626'), false, 0.02); l.position.set(s * 0.9, 0.45, -0.35 + k * 0.3); l.rotation.z = s * -0.5; g.add(l); } });
  const armL = new THREE.Group(), armR = new THREE.Group(), pins = [];
  [armL, armR].forEach((A, i) => { const s = i ? 1 : -1; A.position.set(s * 0.95, 0.5, 0.2); const ar = box(0.2, 0.2, 0.6, lam('#dc2626'), false, 0.02); ar.position.z = 0.3; A.add(ar); const top = box(0.5, 0.28, 0.5, m, true, 0.03); top.position.set(0, 0.12, 0.8); A.add(top); const pg = new THREE.Group(); pg.position.set(0, -0.02, 0.6); const pn = box(0.46, 0.16, 0.45, lam('#b91c1c'), true, 0.03); pn.position.set(0, -0.08, 0.22); pg.add(pn); A.add(pg); pins.push(pg); A.rotation.y = s * 0.45; g.add(A); });
  if (o.visor) { const v = box(1.2, 0.1, 0.55, lam('#16a34a'), false, 0.02); v.position.set(0, 0.6, 0.5); body.add(v); const bd = box(1.42, 0.16, 1.12, lam('#16a34a'), false, 0.02); bd.position.y = 0.52; body.add(bd); }
  g.scale.setScalar(o.s || 1);
  const api = { g, head: body, body, armL, armR, spk: o.spk === undefined ? 'k' : o.spk,
    setExpr(e) { if (e === expr) return; expr = e; fm.map = faceTex(col, e, '', false, open); fm.needsUpdate = true; },
    setMouth(op) { if (op === open) return; open = op; fm.map = faceTex(col, expr, '', false, op); fm.needsUpdate = true; },
    snip(lt, a = 1) { pins.forEach((p, i) => p.rotation.x = (Math.sin(lt * 14 + i * 2) * 0.5 + 0.5) * 0.6 * a); } };
  CHARS.push(api); return api;
}
function swimmer(i, o = {}) { return folk(i, { sleeves: 'short', shirt: ['#f472b6', '#38bdf8', '#facc15', '#a3e635', '#fb923c', '#c084fc'][i % 6], pants: ['#1e40af', '#be123c', '#0f766e'][i % 3], ...o }); }
function swimRing(c, col = '#f97316') { const r = mesh(new THREE.TorusGeometry(0.9, 0.26, 8, 18), lam(col), 0.04); r.rotation.x = Math.PI / 2; r.position.y = 1.55; c.g.add(r); return r; }
function diver(c) { const mk = box(1.14, 0.42, 0.14, lam('#67e8f9'), false, 0.04); mk.position.set(0, 0.62, 0.58); c.head.add(mk); const st = box(1.16, 0.12, 1.16, lam('#111'), false, 0.02); st.position.y = 0.62; c.head.add(st); const sn = box(0.12, 0.9, 0.12, lam('#f97316'), false, 0.02); sn.position.set(0.62, 1.0, 0.1); c.head.add(sn); [c.legL, c.legR].forEach(L => { const f = box(0.62, 0.1, 1.1, lam('#f97316'), false, 0.03); f.position.set(0, -1.18, 0.45); L.add(f); }); }

// ---------- props & sets ----------
function shell(col = '#fbcfe8') { const g = new THREE.Group(); const b = box(0.36, 0.3, 0.1, lam(col), false, 0.02); g.add(b); for (let i = 0; i < 3; i++) { const r = box(0.04, 0.26, 0.11, lam('#f472b6'), false, 0); r.position.x = -0.1 + i * 0.1; g.add(r); } return g; }
function envelope() { const g = new THREE.Group(); const b = box(0.8, 0.5, 0.06, lam('#f8fafc'), false, 0.025); g.add(b); const st = box(0.2, 0.2, 0.07, lam('#dc2626'), false, 0); st.position.set(0.22, 0.08, 0.01); g.add(st); return g; }
const priceTexC = {};
function priceTex() {
  if (priceTexC.t) return priceTexC.t;
  return priceTexC.t = canvasTex(512, 600, (g, w, h) => {
    g.fillStyle = '#0f172a'; g.fillRect(0, 0, w, h); g.lineWidth = 14; g.strokeStyle = '#facc15'; g.strokeRect(7, 7, w - 14, h - 14);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fde047'; g.font = '900 66px Cap'; g.fillText('PREMIUM', w / 2, 66); g.font = '900 54px Cap'; g.fillText('BEACH PACKAGE', w / 2, 128); g.fillRect(40, 168, w - 80, 6);
    const rows = [['BREATHING', 'FREE', '#4ade80'], ['SWIMMING', '$5', '#ffffff'], ['SAND', '$3', '#ffffff']];
    g.font = '900 44px Cap'; rows.forEach(([a, b, c], i) => { const y = 218 + i * 58; g.textAlign = 'left'; g.fillStyle = '#e2e8f0'; g.fillText(a, 40, y); g.textAlign = 'right'; g.fillStyle = c; g.fillText(b, w - 40, y); });
    g.textAlign = 'center'; g.fillStyle = '#f87171'; g.font = '900 46px Cap'; g.fillText('LOOKING AT WATER', w / 2, 400); g.font = '900 52px Cap'; g.fillText('EXTRA $$$', w / 2, 456);
    g.fillStyle = '#94a3b8'; g.font = '900 30px Cap'; g.fillText('NO REFUNDS', w / 2, 548);
  });
}
function priceBoard() { const m = lam('#0f172a'); const f = new THREE.MeshToonMaterial({ map: priceTex(), gradientMap: grad }); const b = new THREE.Mesh(new THREE.BoxGeometry(4.0, 4.7, 0.15), [m, m, m, m, f, m]); b.castShadow = true; addOutline(b, 0.06); return b; }
const receiptT = canvasTex(64, 256, (g) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 64, 256); g.fillStyle = '#94a3b8'; for (let y = 10; y < 256; y += 14) g.fillRect(8, y, 30 + (y * 7) % 18, 4); g.fillStyle = '#dc2626'; g.fillRect(40, 10, 16, 6); });
function swimBooth(S, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); S.scene.add(g);
  const base = box(3.0, 1.2, 1.4, lam('#2563eb')); base.position.set(0, 0.6, 0.5); g.add(base); const sp = box(3.04, 0.2, 1.44, lam('#ffffff'), false, 0.02); sp.position.set(0, 1.0, 0.5); g.add(sp);
  const bk = box(3.0, 3.3, 0.3, lam('#1d4ed8')); bk.position.set(0, 1.65, -0.9); g.add(bk);
  [-1.4, 1.4].forEach(px => { const p = box(0.2, 2.3, 0.2, lam('#f8fafc'), true, 0.03); p.position.set(px, 2.35, 1.0); g.add(p); });
  const rf = box(3.6, 0.35, 2.6, lam('#f8fafc')); rf.position.set(0, 3.5, 0.1); g.add(rf); for (let i = 0; i < 4; i++) { const s = box(0.9, 0.37, 2.62, lam('#ef4444'), false, 0); s.position.set(-1.35 + i * 0.9, 3.5, 0.1); if (i % 2 === 0) g.add(s); }
  const sg = labelBox(3.2, 0.9, 0.12, ['SWIM TICKETS'], '#facc15', '#1e3a8a', 76); sg.position.set(0, 4.15, 1.0); g.add(sg);
  const pr = labelBox(1.2, 1.0, 0.08, ['$5', 'PER DIP'], '#ffffff', '#b91c1c', 74); pr.position.set(-2.1, 1.6, 0.8); pr.rotation.y = 0.25; g.add(pr); const pp = box(0.14, 1.6, 0.14, lam('#78350f'), true, 0.02); pp.position.set(-2.1, 0.6, 0.75); g.add(pp);
  return g;
}
function tollBooth(S, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); S.scene.add(g);
  const raft = box(3.4, 0.5, 3.0, lam('#92400e')); raft.position.y = 0.15; g.add(raft);
  for (let i = 0; i < 5; i++) { const l = box(3.42, 0.04, 0.08, lam('#78350f'), false, 0); l.position.set(0, 0.41, -1.2 + i * 0.6); g.add(l); }
  [-1.3, 1.3].forEach(px => [-1.1, 1.1].forEach(pz => { const p = box(0.18, 2.6, 0.18, lam('#f8fafc'), true, 0.03); p.position.set(px, 1.7, pz); g.add(p); }));
  const roof = box(3.2, 0.3, 2.9, lam('#16a34a')); roof.position.y = 3.1; g.add(roof);
  const counter = box(2.6, 1.0, 0.3, lam('#facc15')); counter.position.set(0, 0.9, 1.1); g.add(counter);
  const back = box(2.6, 2.6, 0.15, lam('#fef08a'), false, 0.03); back.position.set(0, 1.7, -1.1); g.add(back);
  const sign = labelBox(3.0, 0.9, 0.12, ['TOLL: 2 SHELLS'], '#111827', '#fde047', 66); sign.position.set(0, 3.75, 1.1); g.add(sign);
  const post = box(0.3, 1.3, 0.3, lam('#374151')); post.position.set(1.75, 0.95, 1.3); g.add(post);
  const bar = new THREE.Group(); bar.position.set(1.75, 1.55, 1.3); g.add(bar);
  for (let i = 0; i < 5; i++) { const s = box(0.8, 0.22, 0.22, lam(i % 2 ? '#f8fafc' : '#ef4444'), false, 0.03); s.position.x = 0.4 + i * 0.8; bar.add(s); }
  const crab = makeCrab({ visor: true }); crab.g.position.set(0, 0.95, -0.1); g.add(crab.g);
  return { g, bar, crab, float(lt) { g.position.y = Math.sin(lt * 1.8) * 0.08; g.rotation.z = Math.sin(lt * 1.3) * 0.015; } };
}
function openSea(S) {
  S.scene.background.set('#7dd3fc'); S.scene.fog.color.set('#7dd3fc');
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), lam('#0ea5e9')); sea.rotation.x = -Math.PI / 2; sea.receiveShadow = true; S.scene.add(sea);
  const ridges = Array.from({ length: 16 }, (_, i) => { const w = box(4 + (i % 3) * 2, 0.12, 0.35, lam('#e0f2fe'), false, 0); w.position.set(-24 + (i * 13) % 48, 0.06, -34 + i * 2.8); w.x0 = w.position.x; S.scene.add(w); return w; });
  [[-14, -40, 1.6], [12, -46, 1.8], [0, -60, 2]].forEach(([x, z, s]) => cloud(S, x, 22, z, s));
  const strip = box(300, 0.6, 8, lam('#fde68a'), false, 0); strip.position.set(0, 0.2, -80); S.scene.add(strip);
  return { tick(lt) { ridges.forEach((w, i) => { w.position.x = w.x0 + Math.sin(lt * 0.9 + i) * 1.6; }); } };
}
function surfer(i, o = {}) {
  const c = swimmer(i, { expr: o.expr || 'smile', ...o }); const bd = new THREE.Group();
  const b = box(3.2, 0.16, 0.9, lam(o.board || '#f97316')); bd.add(b); const st = box(3.0, 0.02, 0.2, lam('#ffffff'), false, 0); st.position.y = 0.09; bd.add(st);
  bd.add(c.g); c.g.position.y = 0.08; c.legL.rotation.z = -0.3; c.legR.rotation.z = 0.3; c.armL.rotation.z = -1.2; c.armR.rotation.z = 1.2; return { c, g: bd };
}
function lgTower(S, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); S.scene.add(g); const wm = lam('#f8fafc');
  [[-1.1, -1.1], [1.1, -1.1], [-1.1, 1.1], [1.1, 1.1]].forEach(([a, b]) => { const l = box(0.25, 3.0, 0.25, wm); l.position.set(a, 1.5, b); g.add(l); });
  const pl = box(3.0, 0.25, 3.0, lam('#ef4444')); pl.position.y = 3.05; g.add(pl);
  const bw = box(3.0, 3.8, 0.15, lam('#fef2f2'), false, 0.03); bw.position.set(0, 5.05, -1.4); g.add(bw); const rf = box(3.4, 0.25, 3.4, lam('#ef4444')); rf.position.y = 7.05; g.add(rf);
  [-1.35, 1.35].forEach(a => { const p = box(0.15, 3.8, 0.15, wm, true, 0.02); p.position.set(a, 5.05, 1.3); g.add(p); });
  const sg = labelBox(2.6, 0.7, 0.1, ['LIFEGUARD'], '#ef4444', '#ffffff', 90); sg.position.set(0, 2.55, 1.2); g.add(sg);
  for (let i = 0; i < 6; i++) { const r = box(0.1, 0.1, 1.0, lam('#e5e7eb'), false, 0.02); r.position.set(1.6, 0.4 + i * 0.5, 0); g.add(r); }
  return g;
}
function pier(S, z0 = -6, z1 = -26) {
  const len = z0 - z1; const d = box(3.2, 0.3, len, lam('#a16207')); d.position.set(0, 1.4, (z0 + z1) / 2); S.scene.add(d);
  for (let z = z0 - 0.4; z > z1; z -= 0.8) { const l = box(3.22, 0.02, 0.06, lam('#78350f'), false, 0); l.position.set(0, 1.56, z); S.scene.add(l); }
  for (let z = z0 - 1; z > z1; z -= 3) { [-1.5, 1.5].forEach(x => { const p = box(0.3, 2.6, 0.3, lam('#78350f'), true, 0.03); p.position.set(x, 0.6, z); S.scene.add(p); }); }
}
function underSea(S) {
  S.scene.background.set('#0e7490'); S.scene.fog.color.set('#0e7490'); S.scene.fog.near = 10; S.scene.fog.far = 46;
  const bed = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), lam('#c8a96b')); bed.rotation.x = -Math.PI / 2; bed.receiveShadow = true; S.scene.add(bed);
  const pl = new THREE.PointLight(0xbaf2ff, 18, 40, 1.2); pl.position.set(0, 9, 2); S.scene.add(pl);
  const r = rng(5); const weeds = [];
  for (let i = 0; i < 22; i++) { const x = (r() - 0.5) * 30, z = 2 - r() * 22; if (Math.abs(x) < 4.2) continue; const g = new THREE.Group(); g.position.set(x, 0, z); const n = 3 + Math.floor(r() * 4); for (let k = 0; k < n; k++) { const b = box(0.4, 0.9, 0.4, lam(k % 2 ? '#16a34a' : '#22c55e'), true, 0.03); b.position.y = 0.45 + k * 0.85; g.add(b); } S.scene.add(g); weeds.push(g); }
  for (let i = 0; i < 7; i++) { const s = 0.6 + r() * 1.2; const b = box(s * 1.4, s, s, lam('#78716c')); b.position.set((r() - 0.5) * 24, s / 2, -2 - r() * 18); if (Math.abs(b.position.x) > 3) S.scene.add(b); }
  return { tick(lt) { weeds.forEach((w, i) => { w.children.forEach((b, k) => { b.position.x = Math.sin(lt * 1.4 + i + k * 0.6) * 0.1 * k; }); }); } };
}
function boardroom(S) {
  const U = underSea(S);
  const top = box(2.4, 0.25, 6.0, lam('#78350f')); top.position.set(0, 1.45, -3.8); S.scene.add(top);
  [[-0.9, -1.2], [0.9, -1.2], [-0.9, -6.4], [0.9, -6.4]].forEach(([x, z]) => { const l = box(0.25, 1.35, 0.25, lam('#57301a'), true, 0.03); l.position.set(x, 0.7, z); S.scene.add(l); });
  const ban = labelBox(5.5, 1.1, 0.12, ['BOARD OF DIRECTORS'], '#082f49', '#fde047', 66); ban.position.set(0, 6.2, -9.5); S.scene.add(ban);
  [-2.6, 2.6].forEach(x => { const p = box(0.2, 6.0, 0.2, lam('#57301a'), true, 0.02); p.position.set(x, 3.0, -9.6); S.scene.add(p); });
  const fish = BOARDC.map((c, i) => { const side = i % 2 ? 1 : -1; const f = smallFish(i); f.g.position.set(side * 1.85, 0, -1.9 - Math.floor(i / 2) * 1.85); f.g.rotation.y = side > 0 ? -Math.PI / 2 + 0.5 : Math.PI / 2 - 0.5; S.scene.add(f.g); return f; });
  const stool = box(1.3, 0.9, 1.1, lam('#78716c')); stool.position.set(0, 0.45, -7.6); S.scene.add(stool);
  const M = mayor({ expr: 'nervous' }); diver(M); seat(M, 0.5); M.g.position.set(0, 0.5, -7.5); S.scene.add(M.g);
  const papers = [0, 1, 2].map(i => { const p = box(0.7, 0.03, 0.9, lam('#f8fafc'), false, 0.015); p.position.set(i % 2 ? 0.5 : -0.5, 1.6, -2 - i * 1.6); p.rotation.y = i * 0.4; S.scene.add(p); return p; });
  return { U, fish, M, papers };
}
function stageSet(S, o = {}) {
  const B = beachSet(S); B.crab.position.set(-3.5, 0, 2.5);
  const st = box(10, 0.8, 4.6, lam('#1e3a8a')); st.position.set(0, 0.4, -6.4); S.scene.add(st);
  const trim = box(10.05, 0.16, 4.65, lam('#facc15'), false, 0.02); trim.position.set(0, 0.74, -6.4); S.scene.add(trim);
  const board = priceBoard(); board.position.set(1.0, 3.25, -8.1); S.scene.add(board);
  const curtain = box(4.4, 4.9, 0.2, lam('#dc2626')); curtain.position.set(1.0, 3.3, -7.9); S.scene.add(curtain);
  for (let i = 0; i < 5; i++) { const f = box(0.08, 4.9, 0.22, lam('#b91c1c'), false, 0); f.position.set(-0.9 + i * 0.95, 0, 0); curtain.add(f); }
  const ban = labelBox(8.4, 1.1, 0.12, ['PRESS CONFERENCE'], '#facc15', '#1e3a8a', 90); ban.position.set(0, 7.0, -8.4); S.scene.add(ban);
  [-4.4, 4.4].forEach(x => { const p = box(0.22, 6.6, 0.22, lam('#374151'), true, 0.02); p.position.set(x, 3.7, -8.5); S.scene.add(p); });
  const pod = box(1.3, 1.5, 0.9, lam('#0f172a')); pod.position.set(-2.6, 1.55, -5.4); S.scene.add(pod); const pl = labelBox(1.1, 0.5, 0.05, ['OCEAN'], '#38bdf8', '#0f172a', 100); pl.position.set(-2.6, 1.7, -4.93); S.scene.add(pl);
  [-0.25, 0.2].forEach((x, i) => { const m = box(0.06, 0.6, 0.06, lam('#111'), false, 0.02); m.position.set(-2.6 + x, 2.55, -5.1); m.rotation.x = 0.4; S.scene.add(m); const h = box(0.18, 0.2, 0.18, lam(['#ef4444', '#facc15'][i]), false, 0.02); h.position.set(-2.6 + x, 2.85, -4.98); S.scene.add(h); });
  let crowd = [];
  if (!o.noCrowd) crowd = [[-3.6, 0.6], [-1.2, 0.2], [1.3, 0.5], [3.7, 0.3], [-2.4, 2.4], [0.2, 2.6], [2.6, 2.3]].map(([x, z], i) => { const c = i % 3 === 1 ? camGuy(i) : swimmer(i); c.g.position.set(x, 0, z); c.g.rotation.y = Math.PI + (x * 0.03); S.scene.add(c.g); return c; });
  return { B, board, curtain, crowd };
}
function refundDesk(S, x, z) { const d = box(3.0, 1.2, 1.2, lam('#f8fafc')); d.position.set(x, 0.6, z); S.scene.add(d); const sg = labelBox(2.6, 0.7, 0.08, ['REFUNDS'], '#dc2626', '#ffffff', 96); sg.position.set(x, 0.65, z + 0.63); S.scene.add(sg); const tp = box(3.1, 0.12, 1.3, lam('#1e3a8a'), false, 0.03); tp.position.set(x, 1.26, z); S.scene.add(tp); const bell = box(0.3, 0.2, 0.3, lam('#facc15'), false, 0.02); bell.position.set(x + 1.0, 1.42, z + 0.2); S.scene.add(bell); }
function seaSigns(S, n = 4, z0 = -15) { return Array.from({ length: n }, (_, i) => { const f = smallFish(i + 1, { s: 0.9 }); const x = -6 + i * 4.2; f.g.position.set(x, -0.6, z0 - (i % 2) * 2.5); S.scene.add(f.g); const sg = labelBox(2.2, 1.3, 0.1, ['SWIM', '$5'], '#fde047', '#b91c1c', 110); sg.position.set(0.9, 3.9, 0.2); f.g.add(sg); const st = box(0.1, 1.6, 0.1, lam('#78350f'), false, 0.02); st.position.set(0.9, 2.6, 0.15); f.g.add(st); f.x0 = x; return f; }); }
function bobSigns(fs, lt) { fs.forEach((f, i) => { f.g.position.y = -0.6 + Math.sin(lt * 2 + i * 1.3) * 0.18; f.g.rotation.z = Math.sin(lt * 1.5 + i) * 0.06; f.armR.rotation.z = 0.9 + Math.sin(lt * 5 + i) * 0.2; }); }

// ---------- shots ----------
const SHOTS = {
  // 0-1.9 wide beach: fish in the water hold SWIM $5 signs; a runner skids to a stop at the shore
  beachWide(S) {
    const B = beachSet(S); B.crab.position.set(3, 0, 2); const fs = seaSigns(S, 4, -15);
    const run = putC(S, swimmer(2, { expr: 'smile' }), 1.5, 2, Math.PI);
    post = (lt) => { tag(0, 7.5, -13, 'SWIMMING: NOW PAID', lt, 0.9, { size: 46, bg: '#1e3a8a', border: '#fde047' }); };
    return (lt, d) => { B.tick(lt); bobSigns(fs, lt);
      const k = clamp(lt / 1.2); run.g.position.z = lerp(2, -9.5, easeOut(k)); if (k < 1) run.walk(lt * 1.5, 0.8); else { run.legL.rotation.x = run.legR.rotation.x = 0; run.armL.rotation.x = run.armR.rotation.x = -0.4; run.setExpr('shock'); }
      const p = ease(clamp(lt / d)); look(lerp(-2, 0, p), lerp(7, 6, p), lerp(14, 10, p), 0, 2.4, -12); };
  },
  // 1.9-3.6 push in on the swim ticket booth: a fish clerk stamps tickets for a queue of swimmers
  boothPush(S) {
    const B = beachSet(S); B.crab.position.set(-3, 0, -6); swimBooth(S, 0, -9.5); const fs = seaSigns(S, 3, -16);
    const clerk = makeFish({ col: '#f97316', dark: '#c2410c', fin: '#fed7aa', expr: 'flat' }); putC(S, clerk, 0, -9.9, 0, 0.25);
    const q = [[1.7, -7.6], [3.0, -6.4], [4.2, -5.2]].map(([x, z], i) => putC(S, swimmer(i + 3, { expr: ['flat', 'confused', 'worried'][i] }), x, z, Math.PI + 0.45));
    return (lt, d) => { B.tick(lt); bobSigns(fs, lt); clerk.armR.rotation.z = 0.35 + Math.max(0, Math.sin(lt * 9)) * 1.1; clerk.body.rotation.y = Math.sin(lt * 2) * 0.1;
      q[0].armR.rotation.x = -1.4 + Math.sin(lt * 6) * 0.1; q.forEach((c, i) => { c.head.rotation.y = Math.sin(lt * 1.5 + i) * 0.2; c.g.position.y = Math.abs(Math.sin(lt * 3 + i)) * 0.03; });
      const p = easeOut(clamp(lt / d)); look(lerp(-2.8, -1.6, p), lerp(4.2, 3.7, p), lerp(4.5, 0.5, p), 0, 2.4, -9.5); };
  },
  // 3.6-5.2 the witness, swim ring on, walks toward the sea and freezes
  witnessFreeze(S) {
    const B = beachSet(S); B.crab.position.set(2.5, 0, 1); const fs = seaSigns(S, 4, -16); const w = putC(S, WIT({ expr: 'smile' }), 0, 0, 0); swimRing(w);
    return (lt, d) => { B.tick(lt); bobSigns(fs, lt);
      if (lt < 0.55) { w.walk(lt, 0.5); w.g.position.z = lt * 1.2; } else { w.setExpr('shock'); w.legL.rotation.x = 0.35; w.legR.rotation.x = -0.35; w.armL.rotation.x = w.armR.rotation.x = 0; w.g.position.y = 0; w.g.position.x = Math.sin(lt * 60) * 0.015; w.head.rotation.x = -0.05; }
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.4, p), lerp(3.4, 3.2, p), lerp(7.6, 6.3, p), 0, 2.6, -1); };
  },
  // 5.2-7.4 close-up: "Goofy ahh emergency!" arms up, camera shake, splash from the sea
  witnessShout(S) {
    const B = beachSet(S); const fs = seaSigns(S, 4, -16); const w = putC(S, WIT({ expr: 'shock' }), 0, 0.66, 0); swimRing(w);
    post = (lt) => { if (lt > 0.3) shockLines(W / 2, 640, lt - 0.3); };
    return (lt, d) => { B.tick(lt); bobSigns(fs, lt); const k = back(clamp((lt - 0.25) / 0.3));
      w.armL.rotation.z = lerp(0, -2.5, k) + Math.sin(lt * 20) * 0.08 * k; w.armR.rotation.z = lerp(0, 2.5, k) - Math.sin(lt * 20) * 0.08 * k; w.g.position.y = Math.abs(Math.sin(lt * 9)) * 0.12 * k;
      const p = easeOut(clamp(lt / d)); look(0, lerp(3.3, 3.2, p), lerp(6.2, 5.4, p), 0, 2.85, 0, lt > 0.3 && lt < 1.3 ? 0.07 : 0.01, lt); };
  },
  // 7.4-9.4 low angle on the lifeguard tower; a fish hops up the sand with an envelope
  towerWide(S) {
    const B = beachSet(S); B.crab.position.set(-2.5, 0, 1.5); lgTower(S, 0, -3); const L = putC(S, lifeguard({ expr: 'neutral', spk: null }), 0, -3, 0, 3.18);
    const f = smallFish(2); putC(S, f, 4.5, -0.6, -1.2); const env = envelope(); env.position.set(0, -0.85, 0.3); f.armR.add(env);
    post = (lt) => { if (lt > 0.9) tag(f.g.position.x, 3.3, f.g.position.z, 'INVOICE', lt, 0.9, { size: 42, bg: '#dc2626', border: '#ffffff' }); };
    return (lt, d) => { B.tick(lt); const k = clamp(lt / 1.6); f.g.position.x = lerp(4.5, 1.6, ease(k)); f.g.position.z = lerp(-0.6, -1.2, k); if (k < 1) f.hop(lt); f.armR.rotation.z = 0.35 + clamp((lt - 1.2) / 0.4) * 2.0;
      L.head.rotation.y = lerp(0, -0.6, clamp((lt - 0.9) / 0.5)); L.head.rotation.x = 0.3 * clamp((lt - 0.9) / 0.5); L.armL.rotation.x = -0.2 + Math.sin(lt * 2) * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(5.0, 4.0, p), lerp(1.6, 2.0, p), lerp(13.5, 12.0, p), 0.9, 3.6, -2.5); };
  },
  // 9.4-10.4 the fish hands the envelope to the lifeguard (tracking medium)
  invoiceHand(S) {
    const B = beachSet(S); lgTower(S, -0.5, -5); const L = putC(S, lifeguard({ expr: 'confused', spk: null }), 1.05, -1.6, -1.0);
    const f = smallFish(2); putC(S, f, -0.9, -1.3, 1.0); const env = envelope(); S.scene.add(env);
    return (lt, d) => { B.tick(lt); const k = ease(clamp((lt - 0.15) / 0.6)); env.position.set(lerp(-0.1, 0.45, k), lerp(2.2, 2.5, k), lerp(-0.9, -0.95, k)); env.rotation.y = lerp(1.0, -0.6, k); env.rotation.z = Math.sin(lt * 6) * 0.1;
      f.armR.rotation.z = lerp(1.6, 0.6, k); f.armR.rotation.x = -0.6; f.body.rotation.z = Math.sin(lt * 4) * 0.04; L.armR.rotation.x = lerp(-0.2, -1.5, k); L.head.rotation.x = 0.15; f.setExpr('smug');
      const p = ease(clamp(lt / d)); look(lerp(-0.6, 0.5, p), 3.1, lerp(7.6, 7.0, p), 0.1, 2.6, -1.3); };
  },
  // 10.4-13.3 reaction close-up: the lifeguard reads it, "Twelve dollars... per splash?"
  lifeguardTalk(S) {
    const B = beachSet(S); lgTower(S, -2.5, -5); const L = putC(S, lifeguard({ expr: 'confused' }), 0, 0, 0);
    const inv = labelBox(1.15, 0.85, 0.04, ['SPLASH', '$12'], '#f8fafc', '#b91c1c', 100); inv.position.set(1.15, 3.3, 0.95); inv.rotation.y = -0.25; S.scene.add(inv);
    L.armR.rotation.z = 2.2; L.armR.rotation.x = -0.3;
    post = (lt) => { if (lt > 1.4) sweat(lt, -0.5, 3.5, 0.5, 1.4); if (lt > 1.2) tag(0.6, 4.25, 0.5, 'PER SPLASH?!', lt, 1.2, { size: 40, bg: '#111827', border: '#f87171' }); };
    return (lt, d) => { B.tick(lt); inv.position.y = 3.3 + Math.sin(lt * 7) * 0.02 * (lt > 1.2 ? 2 : 1); inv.rotation.z = Math.sin(lt * 1.8) * 0.04;
      L.head.rotation.y = lt < 1.2 ? 0.35 : lerp(0.35, 0, clamp((lt - 1.2) / 0.2)); L.head.rotation.x = lt < 1.2 ? -0.05 : 0; if (lt > 1.2) L.setExpr('shock'); L.armL.rotation.z = lt > 1.4 ? -0.4 - Math.sin(lt * 4) * 0.15 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.5, p), lerp(3.3, 3.2, p), lerp(6.6, 5.8, p), 0.5, 2.95, 0); };
  },
  // 13.3-15.9 the reporter on the beach: "This was supposed to be a normal day." (pop)
  reporterBeach(S) {
    const B = beachSet(S); B.crab.position.set(2.8, 0, 0.5); const fs = seaSigns(S, 4, -16); const r = putC(S, reporter(0, 0, 0.1), 0, 0, 0.1);
    const sw = putC(S, swimmer(4, { expr: 'worried' }), 3.6, -10.6, Math.PI); const cf = smallFish(3); putC(S, cf, 3.4, -12.6, 0, -0.5);
    post = (lt) => { if (lt > 0.3 && lt < 0.7) star(260, 520, 60 * Math.sin((lt - 0.3) / 0.4 * Math.PI) + 10, 1); };
    return (lt, d) => { B.tick(lt); bobSigns(fs, lt); r.head.rotation.y = Math.sin(lt * 1.2) * 0.08; r.armL.rotation.z = -0.15 - Math.sin(lt * 2) * 0.1; sw.armR.rotation.x = -1.6 + Math.sin(lt * 8) * 0.2; cf.flap(lt);
      const p = ease(clamp(lt / d)); look(lerp(-1.2, -0.4, p), lerp(3.5, 3.3, p), lerp(7.4, 6.2, p), 0.4, 2.7, -1); };
  },
  // 15.9-17.6 a man dips one toe in the sea; a fish pops up printing a very long receipt
  toeGag(S) {
    const B = beachSet(S); const man = putC(S, swimmer(5, { expr: 'smile', hair: '#111' }), 0, -11.0, Math.PI);
    const f = smallFish(0); putC(S, f, 0.9, -13.2, 0.4, -2.2); const rc = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1, 0.02), new THREE.MeshBasicMaterial({ map: receiptT })); S.scene.add(rc);
    post = (lt) => { fxSplash(...proj(0.9, 0.2, -13.2).slice(0, 2), lt, 0.45, 0.7, 0.6); if (lt > 0.9) tag(0.9, 4.6, -13.2, '$3 PER TOE', lt, 0.9, { size: 42, bg: '#dc2626', border: '#ffffff' }); };
    return (lt, d) => { B.tick(lt); const dip = ease(clamp((lt - 0.1) / 0.35)); man.legR.rotation.x = -0.9 * dip; man.armL.rotation.z = -0.6 * dip; man.armR.rotation.z = 0.6 * dip;
      if (lt > 0.5) { man.legR.rotation.x = lerp(-0.9, 0, clamp((lt - 0.5) / 0.2)); man.setExpr('flat'); } man.g.rotation.y = lt > 0.9 ? lerp(Math.PI, Math.PI * 2 - 0.3, ease(clamp((lt - 0.9) / 0.4))) : Math.PI;
      const up = back(clamp((lt - 0.45) / 0.35)); f.g.position.y = lerp(-2.2, -0.45, up) + Math.sin(lt * 3) * 0.05; f.armR.rotation.z = 2.0;
      const L = clamp((lt - 0.6) / 1.0) * 2.6 + 0.01; rc.scale.y = L; rc.position.set(0.9 + 1.05, f.g.position.y + 2.9 + L / 2, -13.0);
      const p = ease(clamp(lt / d)); look(lerp(3.4, 3.0, p), lerp(3.2, 3.0, p), lerp(-2.6, -3.6, p), 0.6, 2.5, -12.2); };
  },
  // 17.6-20.3 out on the waves: surfers line up at a floating crab toll booth
  wavesWide(S) {
    const O = openSea(S); const T = tollBooth(S, 0, -6); const s1 = surfer(0), s2 = surfer(1, { board: '#22c55e', expr: 'confused' }), s3 = surfer(2, { board: '#a855f7', expr: 'flat' });
    [s1, s2, s3].forEach(s => S.scene.add(s.g));
    return (lt, d) => { O.tick(lt); T.float(lt); T.crab.snip(lt, 0.5); T.bar.rotation.z = 0;
      s1.g.position.set(lerp(-11, -3.6, ease(clamp(lt / 2.2))), 0.1 + Math.sin(lt * 2) * 0.1, -4.6); s2.g.position.set(-7.5, 0.1 + Math.sin(lt * 2 + 1) * 0.1, -7.8); s3.g.position.set(-11 + lt * 0.6, 0.1 + Math.sin(lt * 2 + 2) * 0.1, -10.5);
      [s1, s2, s3].forEach((s, i) => { s.g.rotation.z = Math.sin(lt * 1.7 + i) * 0.05; s.c.armL.rotation.z = -1.2 + Math.sin(lt * 3 + i) * 0.15; s.c.armR.rotation.z = 1.2 - Math.sin(lt * 3 + i) * 0.15; });
      const p = ease(clamp(lt / d)); look(lerp(5.5, 3.0, p), lerp(5.5, 4.6, p), lerp(9, 7, p), -0.8, 2.2, -6.2); };
  },
  // 20.3-22.3 close on the crab in the booth: "Two shells, or no surfing, pal."
  crabTalk(S) {
    const O = openSea(S); const T = tollBooth(S, 0, 0); const c = T.crab;
    return (lt, d) => { O.tick(lt); T.float(lt); c.snip(lt, 0.6); c.armR.rotation.x = -0.7 + Math.sin(lt * 5) * 0.1; c.armR.rotation.y = 0.2; c.body.rotation.y = Math.sin(lt * 1.3) * 0.12; T.bar.rotation.z = 0;
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.5, p), lerp(2.45, 2.4, p), lerp(5.0, 4.2, p), 0, 2.0, 0); };
  },
  // 22.3-24.0 a surfer pays two shells, the barrier lifts, he glides through
  surferPays(S) {
    const O = openSea(S); const T = tollBooth(S, 0, -2); const s = surfer(0); S.scene.add(s.g); const sh = [shell(), shell('#fde68a')]; sh.forEach(x => S.scene.add(x));
    post = (lt) => { if (lt > 0.75) { const [x, y] = proj(0, 2.6, -1); fxCoins(x, y, lt, 0.75); } };
    return (lt, d) => { O.tick(lt); T.float(lt); T.crab.snip(lt, lt > 0.6 ? 1 : 0.3);
      const a = ease(clamp(lt / 0.5)), b = ease(clamp((lt - 1.0) / 0.7)); s.g.position.set(lerp(-4.5, -2.4, a) + b * 6.5, 0.1 + Math.sin(lt * 2) * 0.08, -0.1);
      s.c.armR.rotation.z = lt < 0.4 ? 1.2 : lerp(1.2, 0.2, clamp((lt - 0.4) / 0.2)); s.c.armR.rotation.x = lt > 0.4 && lt < 1.0 ? -1.4 : 0;
      sh.forEach((x, i) => { const k = ease(clamp((lt - 0.45 - i * 0.08) / 0.35)); const hx = s.g.position.x + 1.0; x.position.set(lerp(hx, -0.2 + i * 0.4, k), lerp(2.3, 1.7, k) + Math.sin(k * Math.PI) * 0.6, lerp(0.4, -0.85, k)); x.rotation.z = lt * 4 + i; x.visible = lt > 0.42; });
      T.bar.rotation.z = lerp(0, 1.35, back(clamp((lt - 0.85) / 0.35))); if (lt > 0.85) T.crab.setExpr('smile');
      const p = ease(clamp(lt / d)); look(lerp(0.2, 1.4, p), 2.9, lerp(7.6, 7.0, p), lerp(-0.5, 0.8, p), 1.9, -1.5); };
  },
  // 24.0-26.4 the witness on the beach: "Bro, this is getting out of hand!" (record scratch)
  witnessStare(S) {
    const B = beachSet(S); const fs = seaSigns(S, 4, -16); const w = putC(S, WIT({ expr: 'flat' }), 0, 0, 0.05); swimRing(w, '#a3e635');
    return (lt, d) => { B.tick(lt); bobSigns(fs, lt);
      if (lt > 0.3) { w.setExpr('angry'); const k = back(clamp((lt - 0.3) / 0.3)); w.armL.rotation.z = -0.9 * k; w.armR.rotation.z = 0.9 * k; w.armL.rotation.x = w.armR.rotation.x = -0.5 * k; w.head.rotation.z = Math.sin(lt * 5) * 0.05; }
      const jolt = lt > 0.3 ? 1.0 : 0; const p = easeOut(clamp(lt / d)); look(lerp(0.4, 0.15, p), 3.25, lerp(6.4, 5.0, p) - jolt * 0.6, 0, 2.95, 0, lt > 0.3 && lt < 0.45 ? 0.05 : 0, lt); };
  },
  // 26.4-28.6 the mayor in a snorkel mask runs down the pier and dives in
  mayorDive(S) {
    const B = beachSet(S); pier(S, -6, -26); const M = mayor({ expr: 'nervous' }); diver(M); putC(S, M, 0, -14, Math.PI, 1.55);
    let entry = null;
    post = (lt) => { tag(M.g.position.x, M.g.position.y + 4.3, M.g.position.z, 'THE MAYOR', lt, 0.1, { size: 40, bg: '#1e3a8a', border: '#fde047' }); if (lt > 1.35) { if (!entry) entry = proj(-3.4, 0.1, -20.5); fxSplash(entry[0], entry[1], lt, 1.35, 0.8, 1.0); } };
    return (lt, d) => { B.tick(lt); const run = clamp(lt / 0.8); if (lt < 0.8) { M.walk(lt * 1.3, 0.7); M.g.position.set(0, 1.55, lerp(-14, -19, run)); }
      else { const k = clamp((lt - 0.8) / 0.6); M.g.position.set(lerp(0, -3.4, k), 1.55 + Math.sin(k * Math.PI) * 2.2 - k * 1.6, lerp(-19, -20.5, k)); M.g.rotation.x = -k * 1.4; M.armL.rotation.z = -2.8; M.armR.rotation.z = 2.8; M.legL.rotation.x = M.legR.rotation.x = 0; M.g.visible = lt < 1.42; }
      const p = ease(clamp(lt / d)); look(lerp(12, 11, p), lerp(4.4, 4.0, p), lerp(-11, -13, p), M.g.position.x * 0.6, 2.6, Math.max(-20, M.g.position.z - 0.5)); };
  },
  // 28.6-31.2 underwater: the ocean's board of directors, the mayor at the head of the table
  boardWide(S) {
    const R = boardroom(S);
    post = (lt) => { fxShafts(lt); fxBubbles(lt, 16, 2, 0.8); fxBubblesAt([0.62, 3.9, -7.4], lt, 4); };
    return (lt, d) => { R.U.tick(lt); R.fish.forEach((f, i) => { f.flap(lt + i, 0.5); f.body.rotation.y = Math.sin(lt * 1.2 + i) * 0.1; f.g.position.y = Math.sin(lt * 1.6 + i) * 0.06; }); R.M.head.rotation.y = Math.sin(lt * 2) * 0.25; R.M.armL.rotation.x = -0.3;
      const p = ease(clamp(lt / d)); look(lerp(-1.8, -0.4, p), lerp(4.6, 4.0, p), lerp(7.5, 5.2, p), 0, 2.0, -5); };
  },
  // 31.2-33.4 the orange fish slides a contract to the sweating mayor
  mayorContract(S) {
    const R = boardroom(S); const ct = labelBox(1.0, 0.04, 1.3, [''], '#f8fafc', '#111', 10); S.scene.add(ct); const f = R.fish[4];
    post = (lt) => { fxShafts(lt, 0.12); fxBubbles(lt, 12, 4, 0.7); fxBubblesAt([0.62, 3.9, -7.4], lt, 6, 60); const [x, y] = proj(0, 1.7, -6.0); if (lt > 0.3) tag(0, 2.3, -6.2, 'SIGN HERE', lt, 0.3, { size: 40, bg: '#f8fafc', border: '#111', fg: '#b91c1c' }); if (lt > 1.1) sweat(lt, -0.55, 3.8, -7.0, 1.1); if (lt > 1.4) bigText('BLUB?', 260, 70, '#e0f2fe', back(clamp((lt - 1.4) / 0.25)), -0.1); };
    return (lt, d) => { R.U.tick(lt); const k = ease(clamp(lt / 0.8)); ct.position.set(lerp(1.0, 0, k), 1.6, lerp(-4.2, -6.0, k)); ct.rotation.y = lerp(0.6, 0, k);
      f.armL.rotation.z = -0.35 - (1 - k) * 0.8; f.setExpr('smug'); R.fish.forEach((g, i) => { if (g !== f) g.flap(lt + i, 0.3); }); R.M.head.rotation.x = lt > 1.0 ? Math.sin(lt * 9) * 0.12 : -0.1; R.M.armR.rotation.x = -0.6 - Math.sin(lt * 3) * 0.1;
      const p = ease(clamp(lt / d)); look(lerp(1.5, 1.0, p), lerp(3.6, 3.4, p), lerp(-0.8, -1.8, p), 0, 2.6, -7); };
  },
  // 33.4-34.8 the reporter on the pier follows the bubbles with his mic
  reporterFollow(S) {
    const B = beachSet(S); pier(S, -6, -26); const r = reporter(0, 0, 0); putC(S, r, 0.6, -15, Math.PI / 2 - 0.55, 1.55); micProp; r.armR.rotation.x = -1.0;
    post = (lt) => { fxBubblesAt([2.8, 0.1, -16.4 - lt * 0.9], lt, 7, 30); };
    return (lt, d) => { B.tick(lt); r.walk(lt * 0.8, 0.35); r.g.position.y = 1.55 + Math.abs(Math.cos(lt * 7.2)) * 0.05; r.g.position.z = -15 - lt * 0.9; r.armR.rotation.x = -1.0 + Math.sin(lt * 2) * 0.1; r.head.rotation.x = 0.3; r.head.rotation.y = 0.3;
      const p = ease(clamp(lt / d)); look(lerp(8.0, 7.4, p), lerp(4.6, 4.4, p), lerp(-10.5, -11.5, p), -0.6, 4.0, -16.8); };
  },
  // 34.8-39.4 reporter turns to camera: "Authorities are still searching for an explanation." slow zoom
  reporterCam(S) {
    const B = beachSet(S); S.scene.background.set('#93c5fd'); const fs = seaSigns(S, 4, -17); const r = putC(S, reporter(0, 0, 0), 0, 0, -0.9);
    post = (lt, d) => { vignette(0.25 + 0.3 * clamp(lt / d)); };
    return (lt, d) => { B.tick(lt); bobSigns(fs, lt); r.g.rotation.y = lerp(-0.9, 0, ease(clamp(lt / 0.6))); r.head.rotation.y = Math.sin(lt * 1.1) * 0.05; r.armL.rotation.z = -0.1 - Math.max(0, Math.sin(lt * 1.6)) * 0.2;
      const p = ease(clamp(lt / d)); look(lerp(0.3, 0.05, p), lerp(3.5, 3.2, p), lerp(8.0, 4.4, p), 0, lerp(2.6, 2.95, p), 0); };
  },
  // 39.4-41.2 the beach press conference: stage, curtain, crowd, camera flashes
  pressWide(S) {
    const P = stageSet(S);
    post = (lt) => { flashes(lt, [[-2.4, 3.2, 2.4], [0.2, 3.2, 2.6], [3.8, 3.4, -0.5], [-3.6, 3.0, 0.5]], 2.6); };
    return (lt, d) => { P.B.tick(lt); P.crowd.forEach((c, i) => { c.head.rotation.y = Math.sin(lt * 1.4 + i) * 0.2; c.g.position.y = Math.abs(Math.sin(lt * 3 + i)) * 0.04; }); P.curtain.position.x = 1.0 + Math.sin(lt * 2) * 0.02;
      const p = ease(clamp(lt / d)); look(lerp(2.0, 0.8, p), lerp(9.4, 8.8, p), lerp(15, 13, p), 0.3, 2.4, -6); };
  },
  // 41.2-42.7 low angle: the fish CEO hops onto the stage, bow tie and briefcase
  ceoEnter(S) {
    const P = stageSet(S, { noCrowd: true }); const C = ceoFish(); putC(S, C, 4.5, -5.8, -0.4, 0.8);
    post = (lt) => { camFlash(lt, 0.5); camFlash(lt, 1.05); sparkleAt([[C.g.position.x, 3.4, -5.8]], lt); tag(C.g.position.x, 3.9, -5.8, 'FISH CEO', lt, 0.6, { size: 42, bg: '#1e3a8a', border: '#fde047' }); };
    return (lt, d) => { P.B.tick(lt); const k = clamp(lt / 1.1); C.g.position.x = lerp(4.5, -1.2, ease(k)); if (k < 1) C.hop(lt, 0.8); C.g.rotation.y = lerp(-0.9, 0, k); C.armR.rotation.z = 0.35 + Math.sin(lt * 9) * 0.1;
      P.crowd.forEach((c, i) => { c.head.rotation.y = Math.sin(lt + i) * 0.15; });
      const p = ease(clamp(lt / d)); look(lerp(3.2, 2.2, p), lerp(1.8, 2.0, p), lerp(2.2, 1.2, p), lerp(1.8, -0.6, p), 2.6, -6.0); };
  },
  // 42.7-44.6 "Introducing... the premium beach package." the curtain drops on the price board
  ceoUnveil(S) {
    const P = stageSet(S, { noCrowd: true }); const C = ceoFish(); putC(S, C, -1.9, -5.6, 0.25, 0.8); const cord = box(0.06, 2.2, 0.06, lam('#facc15'), false, 0.01); cord.position.set(-1.1, 2.9, -7.7); S.scene.add(cord);
    post = (lt) => { if (lt > 1.0) { confettiFall(lt, 1.0, 34); sparkleAt([[1.0, 5.6, -8], [2.9, 3.6, -8], [-0.9, 2.2, -8]], lt); } };
    return (lt, d) => { P.B.tick(lt); const pull = clamp((lt - 0.5) / 0.3); C.armR.rotation.z = 0.35 + pull * 1.2 - (lt > 0.85 ? (lt - 0.85) * 0.4 : 0); cord.position.y = 2.9 - pull * 0.4;
      const fall = easeIn(clamp((lt - 0.8) / 0.4)); P.curtain.position.y = 3.3 - fall * 6.0; P.curtain.visible = fall < 1; C.armL.rotation.z = lt > 1.1 ? -1.6 - Math.sin(lt * 2) * 0.1 : -0.35;
      P.crowd.forEach((c, i) => { if (lt > 1.1) { c.armL.rotation.z = -0.4 - Math.abs(Math.sin(lt * 9 + i)) * 0.5; } });
      const p = ease(clamp(lt / d)); look(lerp(0.3, 0.2, p), lerp(4.6, 4.4, p), lerp(4.8, 3.6, p), 0.4, 2.8, -7); };
  },
  // 44.6-45.8 close on the price board, sparkles on LOOKING AT WATER
  boardClose(S) {
    const P = stageSet(S, { noCrowd: true });
    post = (lt) => { sparkleAt([[-0.6, 2.05, -7.9], [2.6, 2.1, -7.9], [1.0, 5.3, -7.9]], lt, 1.2); };
    return (lt, d) => { P.B.tick(lt); P.curtain.visible = false; const p = ease(clamp(lt / d)); look(lerp(1.3, 1.0, p), lerp(3.3, 3.2, p), lerp(0.8, -0.2, p), 1.0, 3.05, -8); };
  },
  // 45.8-49.6 the reveal close-up, total deadpan: "Breathing is free. Looking at water costs extra." then a silent hold
  reveal(S) {
    const P = stageSet(S, { noCrowd: true }); P.curtain.visible = false; const C = ceoFish(); putC(S, C, -1.0, -5.6, 0, 0.8);
    return (lt, d) => { P.B.tick(lt * 0.3); C.setExpr(lt > 2.0 ? 'smug' : 'flat'); C.armL.rotation.z = lt > 0.2 && lt < 1.6 ? -0.35 - Math.sin(clamp((lt - 0.2) / 1.4) * Math.PI) * 0.6 : -0.35; C.body.rotation.y = Math.sin(lt * 0.8) * 0.03;
      const p = ease(clamp(lt / d)); look(lerp(-0.85, -0.95, p), lerp(2.6, 2.55, p), lerp(-1.3, -1.75, p), -1.0, 1.95, -5.6); };
  },
  // 49.6-51.2 the crowd reacts: the witness stares, a man covers his eyes so he won't look at the water
  holdReact(S) {
    const P = stageSet(S, { noCrowd: true }); tree(S, -6, 9, 0.9); tree(S, 6, 10, 0.8);
    const w = putC(S, WIT({ expr: 'shock' }), 0, 1.0, Math.PI); swimRing(w); const g1 = putC(S, swimmer(1, { expr: 'worried' }), -2.0, 1.8, Math.PI - 0.2); const g2 = putC(S, swimmer(4, { expr: 'flat' }), 2.0, 1.7, Math.PI + 0.25); const r = putC(S, reporter(0, 0, 0), 3.8, 2.6, Math.PI + 0.4);
    return (lt, d) => { const k = ease(clamp(lt / 0.5)); g1.armL.rotation.x = g1.armR.rotation.x = -2.7 * k; g1.armL.rotation.z = 0.35 * k; g1.armR.rotation.z = -0.35 * k; g1.head.rotation.x = 0.1 * k;
      w.g.position.x = Math.sin(lt * 40) * 0.01; g2.head.rotation.y = lerp(0, -0.5, ease(clamp((lt - 0.4) / 0.4))); g2.setExpr(lt > 0.8 ? 'side' : 'flat'); r.head.rotation.y = -0.2;
      const p = ease(clamp(lt / d)); look(lerp(0.3, 0.1, p), 3.3, lerp(-5.5, -4.4, p), 0.3, 2.8, 1.4); };
  },
  // 51.2-53.2 a dripping shark walks out of the sea to the REFUNDS desk
  sharkArrive(S) {
    const B = beachSet(S); refundDesk(S, 2.6, -5.0); const C = ceoFish(); putC(S, C, 2.6, -6.0, 0);
    const sh = sharkC(); putC(S, sh, -0.8, -13, 0.4);
    post = (lt) => { fxDrips([[sh.g.position.x - 0.8, 2.4, sh.g.position.z + 0.4], [sh.g.position.x + 0.9, 2.0, sh.g.position.z + 0.4], [sh.g.position.x, 0.9, sh.g.position.z + 1.0]], lt); if (lt < 0.6) fxSplash(...proj(-0.8, 0.1, -12.8).slice(0, 2), lt, 0.0, 0.6, 0.7); };
    return (lt, d) => { B.tick(lt); const k = clamp(lt / 1.8); sh.g.position.set(lerp(-0.8, 1.2, k), 0, lerp(-13, -7.2, ease(k))); sh.g.rotation.y = lerp(0.4, 0.15, k); sh.armL.rotation.x = Math.sin(lt * 7) * 0.4; sh.armR.rotation.x = -Math.sin(lt * 7) * 0.4; sh.body.rotation.z = Math.sin(lt * 7) * 0.05;
      C.setExpr('flat'); C.body.rotation.y = -0.3;
      const p = ease(clamp(lt / d)); look(lerp(-3.4, -2.8, p), lerp(4.0, 3.8, p), lerp(4.0, 2.6, p), 0.8, 2.5, -8.5); };
  },
  // 53.2-55.8 over the CEO's shoulder: the shark, "I got wet. I want my money back."
  sharkTalk(S) {
    const B = beachSet(S); tree(S, -5, 6, 0.9); tree(S, 7, 8, 0.8); refundDesk(S, 0, -5.0); const C = ceoFish(); putC(S, C, -1.3, -6.0, 0.25);
    const sh = sharkC(); putC(S, sh, 0.5, -3.3, Math.PI - 0.15);
    const pud = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.7 })); pud.rotation.x = -Math.PI / 2; pud.position.set(0.5, 0.03, -3.1); S.scene.add(pud);
    post = (lt) => { fxDrips([[-0.5, 3.0, -2.6], [1.6, 2.6, -2.6], [0.6, 1.4, -2.2]], lt); };
    return (lt, d) => { B.tick(lt); pud.scale.setScalar(0.8 + lt * 0.35); sh.armR.rotation.x = lt > 1.2 ? -1.2 + Math.sin(lt * 6) * 0.15 : 0; sh.armL.rotation.z = -0.35 - Math.abs(Math.sin(lt * 3)) * 0.3; sh.body.rotation.y = Math.sin(lt * 1.5) * 0.06;
      C.body.rotation.y = Math.sin(lt * 0.8) * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(-1.9, -1.6, p), lerp(3.7, 3.6, p), lerp(-10.2, -9.4, p), 0.4, 2.55, -3.3); };
  },
  // 55.8-58.4 the reporter silently lowers his mic; the shark keeps arguing at the desk behind him
  reporterLower(S) {
    const B = beachSet(S); refundDesk(S, 3.0, -6.5); const C = ceoFish(); putC(S, C, 3.0, -7.5, -0.1); const sh = sharkC({ spk: null }); putC(S, sh, 1.9, -5.2, 2.6);
    const r = putC(S, reporter(0, 0, 0), 0, 0, 0.05); r.spk = null; const T = 0.5;
    return (lt, d) => { B.tick(lt); const k = easeOut(clamp((lt - T) / 1.3)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > T ? lerp(0, 0.12, ease(clamp((lt - T) / 0.6))) : 0; r.setExpr('flat');
      sh.armR.rotation.x = -1.0 - Math.abs(Math.sin(lt * 5)) * 0.6; sh.body.rotation.z = Math.sin(lt * 5) * 0.05; sh.setMouth(Math.sin(lt * 22) > 0);
      const p = ease(clamp(lt / d)); look(lerp(0.2, 0.0, p), 3.6, lerp(8.2, 7.2, p), 0.6, 3.1, -1.5); };
  },
  endCardShot,
};
const PLAN = [
  ['beachWide', 0, NG], ['boothPush', 1.9, NG], ['witnessFreeze', 3.6, NG], ['witnessShout', 5.2, NG],
  ['towerWide', 7.4, NG], ['invoiceHand', 9.4, NG], ['lifeguardTalk', 10.4, NG], ['reporterBeach', 13.3, NG], ['toeGag', 15.9, NG],
  ['wavesWide', 17.6, NG], ['crabTalk', 20.3, NG], ['surferPays', 22.3, NG], ['witnessStare', 24.0, NG],
  ['mayorDive', 26.4, NG], ['boardWide', 28.6, NG], ['mayorContract', 31.2, NG], ['reporterFollow', 33.4, NG], ['reporterCam', 34.8, NG],
  ['pressWide', 39.4, NG], ['ceoEnter', 41.2, NG], ['ceoUnveil', 42.7, NG], ['boardClose', 44.6, NG], ['reveal', 45.8, NG], ['holdReact', 49.6, NG],
  ['sharkArrive', 51.2, NG], ['sharkTalk', 53.2, NG], ['reporterLower', 55.8, NG],
  ['endCardShot', 58.4],
];
const BLACK_AT = 58.4;
const HL = new Set(['FISH', 'CHARGING', 'SWIM', 'WHY', 'GOOFY', 'AHH', 'EMERGENCY', 'LIFEGUARDS', 'BILL', 'TWELVE', 'DOLLARS', 'SPLASH', 'NORMAL', 'WAVES', 'CRABS', 'TOLL', 'BOOTHS', 'TWO', 'SHELLS', 'SURFING', 'HAND', 'MAYOR', 'BOARD', 'DIRECTORS', 'EXPLANATION', 'CEO', 'PRESS', 'PREMIUM', 'BEACH', 'PACKAGE', 'BREATHING', 'FREE', 'WATER', 'EXTRA', 'SHARK', 'REFUND', 'WET', 'MONEY']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], l: ['LIFEGUARD', '#fca5a5'], k: ['CRAB', '#fdba74'], f: ['FISH CEO', '#93c5fd'], s: ['SHARK', '#cbd5e1'] };
