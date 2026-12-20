// ---------- helpers ----------
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function proj(x, y, z) { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }
function star(x, y, s, a = 1, col = '#fff7c2') {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.fillStyle = col; ctx.shadowColor = '#fde047'; ctx.shadowBlur = 18;
  ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * 0.22 : s; const an = i * Math.PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.restore();
}
function sparkleAt(pts, lt, k = 1) { pts.forEach(([x, y, z], i) => { const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; const tw = Math.max(0, Math.sin(lt * 7 + i * 2.1)); if (tw > 0.05) star(sx, sy, 34 * tw * k, Math.min(1, tw * 1.4)); }); }
function sweat(lt, x, y, z, t0 = 0.3) { if (lt < t0) return; const [sx, sy] = proj(x, y, z); ctx.save(); ctx.fillStyle = '#74c0fc'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(sx, sy + ((lt - t0) * 90) % 160, 16, 24, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
function shockLines(x, y, lt, col = '#ffffff') { ctx.save(); ctx.strokeStyle = '#111'; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.3; const r0 = 120 + (lt * 200 % 40), r1 = r0 + 60; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke(); ctx.strokeStyle = '#111'; } ctx.restore(); }
function vignette(a = 0.45) { const g = ctx.createRadialGradient(W / 2, H * 0.45, W * 0.3, W / 2, H * 0.45, H * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(10,5,30,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function tree(S, x, z, s = 1) {
  const g = new THREE.Group(); const tr = box(0.6, 2.4, 0.6, lam('#7c4a1e')); tr.position.y = 1.2; g.add(tr);
  const l1 = box(2.8, 2.0, 2.8, lam('#2f9e44')); l1.position.y = 3.2; g.add(l1); const l2 = box(1.8, 1.3, 1.8, lam('#40c057')); l2.position.y = 4.6; g.add(l2);
  g.position.set(x, 0, z); g.scale.setScalar(s); S.scene.add(g); return g;
}
function lamp(S, x, z) { const p = box(0.18, 4.4, 0.18, lam('#374151'), true, 0.03); p.position.set(x, 2.2, z); S.scene.add(p); const h = box(0.9, 0.3, 0.5, lam('#374151'), false, 0.03); h.position.set(x + 0.3, 4.4, z); S.scene.add(h); }
function flowers(S, x, z, n = 5, seed = 2) { const r = rng(seed); for (let i = 0; i < n; i++) { const st = box(0.06, 0.4, 0.06, lam('#15803d'), false, 0); st.position.set(x + (r() - .5) * 1.4, 0.2, z + (r() - .5) * 0.6); S.scene.add(st); const f = box(0.22, 0.22, 0.22, lam(['#f472b6', '#facc15', '#f87171', '#c084fc'][i % 4]), false, 0.02); f.position.set(st.position.x, 0.45, st.position.z); S.scene.add(f); } }
function sidewalk(S) { const s = new THREE.Mesh(new THREE.PlaneGeometry(600, 2.8), lam('#cbd5e1')); s.rotation.x = -Math.PI / 2; s.position.set(0, 0.025, 1.6); s.receiveShadow = true; S.scene.add(s); for (let x = -120; x < 120; x += 2.5) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 2.8), lam('#94a3b8')); l.rotation.x = -Math.PI / 2; l.position.set(x, 0.03, 1.6); S.scene.add(l); } }
function reporter(x, z, ry = 0) { const r = makeChar(REPORTER); micProp(r.armR); r.armR.rotation.x = -1.3; r.g.position.set(x, 0, z); r.g.rotation.y = ry; return r; }
function steam(pts, lt, k = 1) { ctx.save(); pts.forEach(([x, y, z], i) => { for (let j = 0; j < 3; j++) { const ph = (lt * 0.7 + j / 3 + i * 0.37) % 1; const [sx, sy, sz] = proj(x, y + ph * 1.4 * k, z); if (sz > 1) return; ctx.globalAlpha = 0.55 * Math.sin(ph * Math.PI); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(sx + Math.sin(lt * 3 + j + i) * 14 * k, sy, (18 + ph * 34) * k, 0, 7); ctx.fill(); } }); ctx.restore(); }
function glowRays(x, y, a = 0.5) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; const g = ctx.createRadialGradient(x, y, 30, x, y, 520); g.addColorStop(0, 'rgba(255,214,120,0.8)'); g.addColorStop(1, 'rgba(255,190,80,0)'); ctx.fillStyle = g; ctx.fillRect(x - 520, y - 520, 1040, 1040); ctx.restore(); }
function crumbs(x, y, lt, t0) { if (lt < t0 || lt > t0 + 0.8) return; const k = (lt - t0) / 0.8; ctx.save(); ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#111'; ctx.lineWidth = 4; for (let i = 0; i < 12; i++) { const a = i * 0.52 + 0.2; const r = 60 + k * 320; ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.rect(x + Math.cos(a) * r, y - Math.abs(Math.sin(a)) * r * 0.8 + k * k * 300, 22, 16); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function speedLines(lt, a = 0.5) { ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = 6; for (let i = 0; i < 14; i++) { const y = 300 + ((i * 137) % 1100); const x = ((lt * 2600 + i * 400) % (W + 600)) - 300; ctx.beginPath(); ctx.moveTo(W - x, y); ctx.lineTo(W - x + 220, y); ctx.stroke(); } ctx.restore(); }
function heartsAt(x, y, lt) { ctx.save(); for (let i = 0; i < 3; i++) { const ph = (lt * 0.8 + i / 3) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.font = '900 70px Cap'; ctx.fillStyle = '#f472b6'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.textAlign = 'center'; const xx = x + (i - 1) * 90, yy = y - ph * 160; ctx.strokeText('♥', xx, yy); ctx.fillText('♥', xx, yy); } ctx.restore(); }

const WIT = (o = {}) => makeChar({ ...WITNESS, ...o });
function seat(c, y = -0.2) { c.legL.rotation.x = c.legR.rotation.x = -1.4; c.g.position.y = y; }
function street(S, seed = 4, o = {}) { sidewalk(S); const hs = town(S, { rows: [[-4, 7], [-16, 7]], minF: 1, maxF: 2, seed, spacing: 9 }); [-13.5, 4.5, 13.5].forEach((x, i) => tree(S, x, -0.8, 0.7)); lamp(S, -9, 3.1); lamp(S, 9, 3.1); [[-14, -10, 1.6], [12, -14, 1.8], [0, -22, 1.5]].forEach(([cx, cz, s]) => cloud(S, cx, 20, cz, s)); return hs; }

// ---------- episode helpers ----------
const bob = (lt, i = 0, a = 0.15) => Math.sin(lt * 1.6 + i * 1.3) * a;
function dust(pts, lt, t0, dur = 1.0) { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = '#111';
  pts.forEach(([x, y, z], i) => { const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; for (let j = 0; j < 7; j++) { const u = (j - 3) / 3; ctx.globalAlpha = 0.85 * (1 - k); ctx.fillStyle = '#e7e5e4'; ctx.beginPath(); ctx.arc(sx + u * (50 + k * 280), sy - Math.abs(Math.sin(j * 1.7)) * k * 90, 26 + k * 46, 0, 7); ctx.fill(); ctx.stroke(); } }); ctx.restore(); }
function impactFlash(lt, t0) { if (lt < t0 || lt > t0 + 0.15) return; ctx.save(); ctx.globalAlpha = 0.5 * (1 - (lt - t0) / 0.15); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function floaty(c, lt, i, base = 1, k = 1) { c.g.position.y = base + bob(lt, i, 0.25) * k; c.g.rotation.z = Math.sin(lt * 0.9 + i) * 0.25 * k; c.legL.rotation.x = Math.sin(lt * 4 + i) * 0.5 * k; c.legR.rotation.x = -Math.sin(lt * 4 + i) * 0.5 * k; c.armL.rotation.z = -1.2 - Math.sin(lt * 6 + i) * 0.4 * k; c.armR.rotation.z = 1.2 + Math.sin(lt * 6 + i + 1) * 0.4 * k; }
const FOLK = ['#f97316', '#22c55e', '#a855f7', '#ef4444', '#14b8a6', '#eab308'];
function folk(i, o = {}) { return makeChar({ shirt: FOLK[i % 6], pants: ['#334155', '#1f2937', '#3f3f46'][i % 3], hair: ['#111', '#d97706', '#78350f', '#fde68a'][i % 4], skin: ['#f1c27d', '#8d5a3b', '#e0ac69', '#c68642', '#f2c9a0', '#6b4226'][i % 6], long: i % 3 === 1, lashes: i % 3 === 1, expr: 'neutral', spk: null, ...o }); }
function customer(o = {}) { return makeChar({ shirt: '#ec4899', pants: '#1e3a8a', hair: '#3b2414', long: true, lashes: true, skin: '#c68642', expr: 'smile', spk: 'c', ...o }); }
function driver(o = {}) { return makeChar({ shirt: '#0ea5e9', pants: '#1e3a8a', cap: '#1e3a8a', skin: '#f1c27d', expr: 'smile', spk: 'd', collar: '#e0f2fe', ...o }); }
function kid(i, o = {}) { return folk(i + 2, { scale: 0.68, expr: 'smile', ...o }); }
function S_upd(c) { c.g.updateMatrixWorld(true); }
function peds(S, n, seed = 1, x0 = -9) { return Array.from({ length: n }, (_, i) => { const c = folk(i + seed); const dir = i % 2 ? -1 : 1; c.g.position.set(x0 + i * 6, 0, 0.9 + (i % 2) * 1.1); c.g.rotation.y = dir * Math.PI / 2; S.scene.add(c.g); return { c, dir, x: x0 + i * 6, i }; }); }
function walkPeds(ps, lt, sp = 1.4) { ps.forEach(({ c, dir, x, i }) => { c.g.position.x = x + dir * lt * sp; c.walk(lt + i * 0.3, 0.45); }); }
function popS(lt, t0) { return lt < t0 ? 0 : back(clamp((lt - t0) / 0.28)); }
function sparks(x, y, lt, t0, dur = 0.6) { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.3; const r = 40 + k * 260; star(x + Math.cos(a) * r, y - Math.abs(Math.sin(a)) * r + k * k * 200, 30 * (1 - k) + 6, 1 - k, '#fde047'); } }
function steam2(pts, lt, k = 1, col = '#ffffff') { ctx.save(); pts.forEach(([x, y, z], i) => { for (let j = 0; j < 4; j++) { const ph = (lt * 0.6 + j / 4 + i * 0.37) % 1; const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; ctx.globalAlpha = 0.6 * Math.sin(ph * Math.PI); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(sx + Math.sin(lt * 2 + j + i) * 30 * k, sy - ph * 300 * k, (30 + ph * 60) * k, 0, 7); ctx.fill(); } }); ctx.restore(); }

// ================= Episode 16: Doors teleport =================
// ---------- portal pictures ----------
const portalCache = {};
function portalTex(kind) {
  if (portalCache[kind]) return portalCache[kind];
  const t = canvasTex(256, 512, (g, w, h) => {
    const sky = (a, b) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, w, h); };
    g.lineWidth = 6; g.strokeStyle = '#15151c';
    if (kind === 'beach') {
      sky('#38bdf8', '#e0f2fe'); g.fillStyle = '#fde047'; g.beginPath(); g.arc(190, 90, 40, 0, 7); g.fill(); g.stroke();
      g.fillStyle = '#0284c7'; g.fillRect(0, 260, w, 90); g.fillStyle = '#fff'; for (let i = 0; i < 6; i++) g.fillRect((i * 53) % w, 280 + (i % 3) * 22, 40, 6);
      g.fillStyle = '#fde68a'; g.fillRect(0, 350, w, h - 350); g.strokeRect(-5, 350, w + 10, 200);
      g.fillStyle = '#ef4444'; g.beginPath(); g.moveTo(40, 330); g.lineTo(130, 300); g.lineTo(120, 340); g.closePath(); g.fill(); g.stroke(); g.fillRect(83, 320, 6, 90);
      g.fillStyle = '#7c4a1e'; g.fillRect(200, 220, 14, 140); g.fillStyle = '#16a34a'; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(207 + (i - 1.5) * 24, 215, 34, 12, (i - 1.5) * 0.5, 0, 7); g.fill(); g.stroke(); }
    } else if (kind === 'snow') {
      sky('#94a3b8', '#e2e8f0'); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, 330); g.quadraticCurveTo(90, 250, 180, 320); g.quadraticCurveTo(230, 290, 256, 300); g.lineTo(256, 512); g.lineTo(0, 512); g.fill(); g.stroke();
      [[60, 300], [190, 290], [120, 340]].forEach(([x, y]) => { g.fillStyle = '#166534'; g.beginPath(); g.moveTo(x, y - 90); g.lineTo(x - 34, y); g.lineTo(x + 34, y); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x, y - 90); g.lineTo(x - 14, y - 52); g.lineTo(x + 14, y - 52); g.fill(); });
      g.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { g.beginPath(); g.arc((i * 71) % w, (i * 113) % h, 3 + (i % 3) * 2, 0, 7); g.fill(); }
    } else if (kind === 'lava') {
      sky('#1c0606', '#9a3412'); g.fillStyle = '#292524'; g.beginPath(); g.moveTo(20, 400); g.lineTo(110, 150); g.lineTo(160, 150); g.lineTo(250, 400); g.fill(); g.stroke();
      g.fillStyle = '#f97316'; g.beginPath(); g.moveTo(110, 150); g.lineTo(160, 150); g.lineTo(150, 230); g.lineTo(135, 190); g.lineTo(120, 240); g.fill();
      g.fillStyle = '#fbbf24'; g.fillRect(0, 400, w, h); g.fillStyle = '#ea580c'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse((i * 61) % w, 430 + (i % 3) * 25, 30, 9, 0, 0, 7); g.fill(); }
      g.fillStyle = 'rgba(80,80,80,0.8)'; [[135, 110, 40], [150, 60, 50], [120, 20, 55]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
    } else if (kind === 'space') {
      g.fillStyle = '#05031a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; for (let i = 0; i < 60; i++) g.fillRect((i * 97) % w, (i * 157) % h, 3, 3);
      g.fillStyle = '#a855f7'; g.beginPath(); g.arc(128, 240, 70, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#fde047'; g.lineWidth = 10; g.beginPath(); g.ellipse(128, 240, 120, 26, -0.3, 0, 7); g.stroke();
      g.fillStyle = '#64748b'; g.fillRect(0, 440, w, 72);
    } else if (kind === 'jungle') {
      sky('#166534', '#4ade80'); for (let i = 0; i < 22; i++) { g.fillStyle = i % 2 ? '#15803d' : '#22c55e'; g.beginPath(); g.ellipse((i * 47) % w, (i * 89) % h, 50, 18, i, 0, 7); g.fill(); g.lineWidth = 4; g.stroke(); }
      g.fillStyle = '#f97316'; g.beginPath(); g.arc(160, 300, 14, 0, 7); g.fill(); g.fillStyle = '#facc15'; g.beginPath(); g.arc(80, 180, 12, 0, 7); g.fill();
    } else if (kind === 'bakery') {
      g.fillStyle = '#fde68a'; g.fillRect(0, 0, w, h); g.fillStyle = '#b45309'; [150, 260, 370].forEach(y => { g.fillRect(0, y, w, 14); for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#d97706' : '#f59e0b'; g.beginPath(); g.ellipse(32 + i * 64, y - 22, 26, 20, 0, 0, 7); g.fill(); g.lineWidth = 5; g.stroke(); } g.fillStyle = '#b45309'; });
      g.fillStyle = '#fef3c7'; g.globalAlpha = 0.6; g.beginPath(); g.arc(128, 80, 90, 0, 7); g.fill(); g.globalAlpha = 1;
    } else if (kind === 'tiles') {
      g.fillStyle = '#e0f2fe'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7dd3fc'; g.lineWidth = 3; for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      g.fillStyle = '#fff'; g.strokeStyle = '#15151c'; g.lineWidth = 6; g.beginPath(); g.roundRect(70, 300, 120, 140, 20); g.fill(); g.stroke(); g.fillStyle = '#94a3b8'; g.beginPath(); g.roundRect(60, 160, 140, 100, 10); g.fill(); g.stroke();
    } else if (kind === 'closet') {
      const gr = g.createRadialGradient(128, 260, 10, 128, 260, 300); gr.addColorStop(0, '#a78bfa'); gr.addColorStop(1, '#1e1b4b'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    } else { g.fillStyle = '#1f2937'; g.fillRect(0, 0, w, h); }
  });
  portalCache[kind] = t; return t;
}
// ---------- door ----------
function makeDoor(o = {}) {
  const g = new THREE.Group(); const w = o.w || 1.8, h = o.h || 3.9; const fm = lam(o.frame || '#f8fafc');
  const top = box(w + 0.5, 0.3, 0.35, fm); top.position.set(0, h + 0.15, 0.12); g.add(top);
  [-1, 1].forEach(s => { const sd = box(0.25, h, 0.35, fm); sd.position.set(s * (w / 2 + 0.12), h / 2, 0.12); g.add(sd); });
  const pm = new THREE.MeshBasicMaterial({ map: portalTex(o.kind || 'dark') });
  const portal = new THREE.Mesh(new THREE.PlaneGeometry(w, h), pm); portal.position.set(0, h / 2, 0.01); g.add(portal);
  const hinge = new THREE.Group(); hinge.position.set(-w / 2, 0, 0.1); g.add(hinge);
  const pc = lam(o.color || '#8b5a2b');
  const panel = box(w, h, 0.1, pc); panel.position.set(w / 2, h / 2, 0); hinge.add(panel);
  const dk = lam(o.inset || '#6b3e26');
  [[h * 0.72, h * 0.32], [h * 0.28, h * 0.32]].forEach(([y, hh]) => { const p = box(w * 0.62, hh, 0.04, dk, false, 0.02); p.position.set(w / 2, y, 0.07); hinge.add(p); });
  const knob = box(0.18, 0.18, 0.2, lam('#facc15'), false, 0.03); knob.position.set(w - 0.25, h * 0.47, 0.12); hinge.add(knob);
  if (o.sign) { const s = labelBox(w * 0.7, w * 0.35, 0.05, o.sign, o.signBg || '#f8fafc', o.signFg || '#111', o.signSize || 110); s.position.set(w / 2, h * 0.86, 0.12); hinge.add(s); }
  if (o.scale) g.scale.setScalar(o.scale);
  return { g, hinge, portal, open(k) { hinge.rotation.y = -k * 1.8; }, setKind(k) { pm.map = portalTex(k); pm.needsUpdate = true; } };
}
const swing = (lt, t0, dur = 0.35) => lt < t0 ? 0 : back(clamp((lt - t0) / dur));
// ---------- 2D effects ----------
function flakes(lt, t0, n = 40, col = '#ffffff', cx = W / 2, cy = H * 0.5, spd = 1) {
  if (lt < t0) return; const k = lt - t0; ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 4;
  for (let i = 0; i < n; i++) { const a = i * 2.39; const r = (k * (300 + (i % 7) * 120) * spd) % 1400; const s = 8 + (i % 4) * 5 + r * 0.02; ctx.globalAlpha = clamp(1.4 - r / 1100); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8 + k * 60, s, 0, 7); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
function embers(x, y, lt, t0, dur = 1.2) { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + (i - 7) * 0.2; const r = 60 + k * (300 + (i % 4) * 90); star(x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 0.4 + k * k * 260, 26 * (1 - k) + 6, 1 - k, i % 2 ? '#f97316' : '#fde047'); } }
function smoke(pts, lt, k = 1) { steam2(pts, lt, k, '#6b7280'); }
function flashes(lt, pts, rate = 3) { pts.forEach(([x, y, z], i) => { const ph = (lt * rate + i * 0.37) % 1; if (ph < 0.12) { const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; star(sx, sy, 90 * (1 - ph / 0.12) + 20, 1, '#ffffff'); } }); }
function camFlash(lt, t0) { if (lt < t0 || lt > t0 + 0.12) return; ctx.save(); ctx.globalAlpha = 0.35 * (1 - (lt - t0) / 0.12); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function beachLight(lt, x, y, a = 0.6) { glowRays(x, y, a * (0.85 + 0.15 * Math.sin(lt * 5))); }
// ---------- props ----------
function toothbrush() { const g = new THREE.Group(); const h = box(0.1, 0.8, 0.1, lam('#38bdf8'), false, 0.025); g.add(h); const b = box(0.14, 0.22, 0.14, lam('#f8fafc'), false, 0.025); b.position.set(0, 0.48, 0.06); g.add(b); const f = box(0.2, 0.14, 0.2, lam('#ffffff'), false, 0.02); f.position.set(0, 0.62, 0.06); g.add(f); return g; }
function croissant(s = 1) { const g = new THREE.Group(); const m = lam('#f59e0b'), d = lam('#d97706'); const c = box(0.6, 0.36, 0.4, m, true, 0.03); g.add(c); [-1, 1].forEach(k => { const e = box(0.45, 0.28, 0.32, d, true, 0.03); e.position.set(k * 0.42, -0.1, 0.06); e.rotation.z = k * 0.6; g.add(e); const t = box(0.25, 0.18, 0.22, m, true, 0.02); t.position.set(k * 0.68, -0.32, 0.1); t.rotation.z = k * 1.0; g.add(t); }); g.scale.setScalar(s); return g; }
function loaf(col = '#d97706', s = 1) { const b = box(0.9, 0.42, 0.45, lam(col), true, 0.03); const g = new THREE.Group(); g.add(b); for (let i = 0; i < 3; i++) { const c = box(0.08, 0.06, 0.36, lam('#fde68a'), false, 0); c.position.set(-0.25 + i * 0.25, 0.22, 0); c.rotation.y = 0.5; g.add(c); } g.scale.setScalar(s); return g; }
function baguette() { const g = new THREE.Group(); const b = box(0.24, 0.24, 1.8, lam('#d97706'), true, 0.03); g.add(b); for (let i = 0; i < 4; i++) { const c = box(0.2, 0.05, 0.12, lam('#fde68a'), false, 0); c.position.set(0, 0.13, -0.6 + i * 0.4); c.rotation.y = 0.6; g.add(c); } return g; }
function keyChain() { const g = new THREE.Group(); const ring = mesh(new THREE.TorusGeometry(0.16, 0.035, 6, 14), lam('#d4d4d8'), 0.015); g.add(ring); const ks = [-1, 0, 1].map(i => { const k = new THREE.Group(); k.position.set(i * 0.1, -0.16, 0); const kb = box(0.07, 0.36, 0.04, lam(['#facc15', '#d4d4d8', '#fb923c'][i + 1]), false, 0.015); kb.position.y = -0.18; k.add(kb); const kh = box(0.16, 0.12, 0.05, lam(['#facc15', '#d4d4d8', '#fb923c'][i + 1]), false, 0.015); kh.position.y = 0; k.add(kh); g.add(k); return k; }); g.jingle = (lt, a = 1) => ks.forEach((k, i) => { k.rotation.z = Math.sin(lt * 14 + i * 2) * 0.5 * a; k.rotation.x = Math.sin(lt * 11 + i) * 0.3 * a; }); return g; }
function invoice(lines) { const g = new THREE.Group(); const p = labelBox(1.6, 2.2, 0.04, lines, '#f8fafc', '#b91c1c', 64); p.position.y = -1.1; g.add(p); return g; }
// ---------- cast ----------
function mustache(c, col = '#111', w = 0.62, big = false) { const m = box(w, big ? 0.16 : 0.11, 0.08, lam(col), false, 0.02); m.position.set(0, 0.37, 0.55); c.head.add(m); [-1, 1].forEach(s => { const t = box(0.14, 0.1, 0.08, lam(col), false, 0.02); t.position.set(s * (w / 2 + 0.03), 0.4, 0.55); t.rotation.z = s * 0.5; c.head.add(t); }); }
function landlord(o = {}) { const c = makeChar({ shirt: '#f8fafc', jacket: '#7e22ce', tie: '#111111', pants: '#3b0764', hair: '#111', skin: '#e0ac69', expr: 'flat', spk: 'l', shoes: '#1c1917', ...o }); mustache(c); const k = keyChain(); k.position.set(0.66, 1.2, 0.3); c.g.add(k); c.keys = k; return c; }
function bigLandlord(o = {}) {
  const c = makeChar({ shirt: '#f8fafc', jacket: '#374151', tie: '#7f1d1d', pants: '#1f2937', bald: true, skin: '#f2c9a0', acc: 'glasses', expr: 'flat', spk: 'b', ...o });
  mustache(c, '#d1d5db', 0.78, true); const br = box(1.1, 0.1, 1.1, lam('#111'), true, 0.03); br.position.y = 1.12; c.head.add(br); const hat = box(0.78, 0.95, 0.78, lam('#111')); hat.position.y = 1.62; c.head.add(hat);
  const band = box(0.8, 0.16, 0.8, lam('#7e22ce'), false, 0.02); band.position.y = 1.25; c.head.add(band); c.g.scale.setScalar(o.s || 1.3); return c;
}
function bathMan(o = {}) { const c = makeChar({ shirt: '#bae6fd', pants: '#bae6fd', coat: '#bae6fd', collar: '#ffffff', belt: '#38bdf8', hair: '#78350f', skin: '#f1c27d', shoes: '#f472b6', expr: 'neutral', spk: 't', ...o }); const tw = box(0.5, 0.18, 0.75, lam('#fef08a'), false, 0.03); tw.position.set(-0.6, 2.45, 0); c.g.add(tw); const tb = toothbrush(); tb.position.set(0, -1.3, 0.2); tb.rotation.x = -0.4; c.armR.add(tb); return c; }
function teacher(o = {}) { return makeChar({ shirt: '#be185d', jacket: '#fbcfe8', pants: '#334155', hair: '#7c2d12', long: true, lashes: true, skin: '#c68642', acc: 'glasses', expr: 'smile', spk: 'k', bun: true, ...o }); }
function baker(o = {}) { const c = makeChar({ shirt: '#ffffff', pants: '#e5e7eb', bald: true, skin: '#f2c9a0', expr: 'shock', spk: null, belt: '#e5e7eb', ...o }); const hat = box(1.0, 0.9, 1.0, lam('#ffffff')); hat.position.y = 1.45; c.head.add(hat); const p = box(1.3, 0.35, 1.3, lam('#ffffff')); p.position.y = 2.0; c.head.add(p); const ap = box(1.24, 1.5, 0.06, lam('#fef3c7'), false, 0.03); ap.position.set(0, 1.45, 0.36); c.g.add(ap); return c; }
function cop(o = {}) { const c = makeChar({ shirt: '#1e3a8a', pants: '#172554', cap: '#172554', skin: '#8d5a3b', expr: 'flat', spk: 'p', collar: '#93c5fd', ...o }); const b = box(0.24, 0.28, 0.05, lam('#facc15'), false, 0.02); b.position.set(-0.3, 2.05, 0.35); c.g.add(b); return c; }
function camGuy(i, o = {}) { const c = folk(i, o); const cm = box(0.5, 0.4, 0.4, lam('#1f2937'), true, 0.03); cm.position.set(0, -1.25, 0.25); c.armR.add(cm); const l = box(0.2, 0.2, 0.2, lam('#60a5fa'), false, 0.02); l.position.set(0, -1.25, 0.5); c.armR.add(l); c.armR.rotation.x = -2.0; return c; }
// ---------- sets ----------
const SHOPC = ['#f4a261', '#90be6d', '#a3c4f3', '#ffadad', '#cdb4db'];
function shopFront(S, x, z, col, kind, o = {}) {
  const b = box(6, 6.5, 4, lam(col)); b.position.set(x, 3.25, z - 2); S.scene.add(b);
  const tr = box(6.4, 0.5, 4.4, lam(o.trim || '#3d405b')); tr.position.set(x, 6.75, z - 2); S.scene.add(tr);
  [-1, 1].forEach(s => { const w = box(1.3, 1.3, 0.1, lam('#8fd3f7'), false, 0.05); w.position.set(x + s * 2.0, 5.0, z + 0.05); S.scene.add(w); const w2 = box(1.3, 1.6, 0.1, lam('#8fd3f7'), false, 0.05); w2.position.set(x + s * 2.0, 2.0, z + 0.05); S.scene.add(w2); });
  const d = makeDoor({ kind, w: 1.7, h: 3.9, color: o.door || '#8b5a2b', frame: o.frame || '#f8fafc' }); d.g.position.set(x, 0, z); S.scene.add(d.g); return d;
}
const STREET_KINDS = ['beach', 'jungle', 'snow', 'lava', 'space'];
function doorStreet(S, o = {}) {
  sidewalk(S); town(S, { rows: [[-16, 7]], minF: 2, maxF: 3, seed: o.seed || 5, spacing: 9 });
  const ds = [-14, -7, 0, 7, 14].map((x, i) => shopFront(S, x, -1.5, SHOPC[i], (o.kinds || STREET_KINDS)[i], { door: ['#8b5a2b', '#7c3aed', '#b91c1c', '#0f766e', '#1d4ed8'][i] }));
  lamp(S, -10.5, 3.1); lamp(S, 10.5, 3.1); tree(S, -17.5, 0.2, 0.6); tree(S, 17.5, 0.2, 0.6);
  [[-14, -10, 1.6], [12, -14, 1.8], [0, -22, 1.5]].forEach(([cx, cz, s]) => cloud(S, cx, 20, cz, s));
  return ds;
}
function beachSet(S, o = {}) {
  S.scene.background.set('#7dd3fc'); S.scene.fog.color.set('#7dd3fc');
  const sand = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), lam('#fde68a')); sand.rotation.x = -Math.PI / 2; sand.receiveShadow = true; S.scene.add(sand);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(400, 200), lam('#0ea5e9')); sea.rotation.x = -Math.PI / 2; sea.position.set(0, 0.04, -112); S.scene.add(sea);
  const foam = box(400, 0.1, 0.6, lam('#ffffff'), false, 0); foam.position.set(0, 0.06, -12.2); S.scene.add(foam);
  const waves = Array.from({ length: 10 }, (_, i) => { const wv = box(3 + (i % 3), 0.08, 0.25, lam('#e0f2fe'), false, 0); wv.position.set(-30 + i * 7, 0.07, -16 - (i % 4) * 5); S.scene.add(wv); wv.x0 = wv.position.x; return wv; });
  const palm = (x, z, s) => { const g = new THREE.Group(); for (let i = 0; i < 6; i++) { const t = box(0.5, 1.0, 0.5, lam(i % 2 ? '#92400e' : '#a16207'), true, 0.04); t.position.set(i * 0.12, 0.5 + i * 0.95, 0); g.add(t); } [0, 1.2, 2.4, 3.6, 4.8].forEach(a => { const l = box(2.6, 0.12, 0.7, lam('#16a34a'), true, 0.04); l.position.set(0.7 + Math.cos(a) * 1.2, 5.9, Math.sin(a) * 1.2); l.rotation.y = -a; l.rotation.z = -0.35; g.add(l); }); g.position.set(x, 0, z); g.scale.setScalar(s); S.scene.add(g); return g; };
  palm(-9, -6, 1.1); palm(10, -8, 1.0); palm(16, -3, 0.9);
  const umb = (x, z, c) => { const g = new THREE.Group(); const p = box(0.12, 3.4, 0.12, lam('#f8fafc'), true, 0.03); p.position.y = 1.7; g.add(p); const t = mesh(new THREE.ConeGeometry(2.0, 0.9, 8), lam(c), 0.05); t.position.y = 3.5; g.add(t); g.position.set(x, 0, z); S.scene.add(g); return g; };
  umb(-5, -4, '#ef4444'); umb(6, -5, '#f97316');
  [[-5.6, -3.2, '#f472b6'], [6.3, -4.2, '#60a5fa']].forEach(([x, z, c]) => { const t = box(1.3, 0.05, 2.6, lam(c), false, 0.02); t.position.set(x, 0.03, z); S.scene.add(t); });
  const lyers = [[-5.6, -3.6, 1], [6.3, -4.6, 3]].map(([x, z, i]) => { const c = folk(i, { expr: 'smile', sleeves: 'short' }); c.g.rotation.x = -Math.PI / 2; c.g.position.set(x, 0.35, z + 1.3); S.scene.add(c.g); return c; });
  const birds = Array.from({ length: 3 }, (_, i) => { const g = new THREE.Group(); const b = box(0.4, 0.25, 0.3, lam('#ffffff'), false, 0.03); g.add(b); g.wings = [-1, 1].map(s => { const w = box(0.8, 0.06, 0.35, lam('#e5e7eb'), false, 0.02); w.position.x = s * 0.55; const wg = new THREE.Group(); wg.add(w); g.add(wg); return wg; }); g.position.set(-14 + i * 4, 9 + i, -8 - i * 3); S.scene.add(g); return g; });
  const crab = new THREE.Group(); const cb = box(0.6, 0.3, 0.45, lam('#ef4444'), true, 0.03); cb.position.y = 0.25; crab.add(cb); [-1, 1].forEach(s => { const cl = box(0.22, 0.18, 0.2, lam('#dc2626'), false, 0.02); cl.position.set(s * 0.45, 0.35, 0.2); crab.add(cl); }); S.scene.add(crab);
  return { lyers, crab, tick(lt) { waves.forEach((wv, i) => { wv.position.x = wv.x0 + Math.sin(lt * 0.8 + i) * 1.2; }); birds.forEach((b, i) => { b.position.x = -14 + i * 4 + lt * 3; b.wings.forEach((w, j) => w.rotation.z = (j ? 1 : -1) * Math.sin(lt * 10 + i) * 0.5); }); } };
}
function lockers(S, x0, z, n, rot = 0) { const cols = ['#2563eb', '#dc2626', '#16a34a', '#f59e0b']; for (let i = 0; i < n; i++) { const l = box(0.95, 3.2, 0.7, lam(cols[i % 4])); l.position.set(x0 + i * 1.0, 1.7, z); l.rotation.y = rot; S.scene.add(l); const v = box(0.5, 0.06, 0.04, lam('#111'), false, 0); v.position.set(x0 + i * 1.0, 2.9, z + 0.37); S.scene.add(v); } }
function hallSet(S) {
  room(S, 14, 12, 6.5, '#fef3c7', '#94a3b8', { light: 22 });
  lockers(S, -6.4, -5.4, 4); lockers(S, 3.0, -5.4, 4);
  const d = makeDoor({ kind: 'bakery', sign: ['CLASS', '3B'], signSize: 90, color: '#0f766e', inset: '#115e59' }); d.g.position.set(0, 0.1, -5.9); S.scene.add(d.g);
  const ban = labelBox(4.5, 0.9, 0.08, ['WELCOME BACK'], '#fde047', '#1d4ed8', 90); ban.position.set(0, 5.4, -5.85); S.scene.add(ban);
  return d;
}
function bakerySet(S, o = {}) {
  room(S, 16, 14, 7, '#fde68a', '#92400e', { light: 26, ceil: '#fef3c7' });
  const shelves = [-4.5, 0, 4.5].map(x => { const g = new THREE.Group(); g.position.set(x, 0, -6.6); for (let k = 0; k < 3; k++) { const s = box(4.0, 0.16, 0.9, lam('#7c2d12')); s.position.y = 1.6 + k * 1.4; g.add(s); for (let j = 0; j < 4; j++) { const l = loaf(['#d97706', '#b45309', '#f59e0b'][(j + k) % 3], 0.9); l.position.set(-1.45 + j * 0.95, 1.95 + k * 1.4, 0); g.add(l); } } S.scene.add(g); return g; });
  const counter = box(6, 1.3, 1.3, lam('#b45309')); counter.position.set(3.5, 0.65, -3.4); S.scene.add(counter);
  const glass = box(5.6, 0.7, 1.0, lam('#bae6fd'), false, 0.03); glass.position.set(3.5, 1.65, -3.4); S.scene.add(glass);
  for (let j = 0; j < 4; j++) { const c = croissant(0.8); c.position.set(1.4 + j * 1.3, 1.5, -3.2); S.scene.add(c); }
  const sign = labelBox(4, 1.0, 0.08, ['BAKERY'], '#7c2d12', '#fde68a', 120); sign.position.set(0, 6.0, -6.85); S.scene.add(sign);
  const desks = [[-4.5, -0.6], [-1.5, -0.6], [-4.5, 2.2], [-1.5, 2.2]].map(([x, z], i) => { const d = box(2.0, 0.12, 1.1, lam('#fbbf24')); d.position.set(x, 1.4, z); S.scene.add(d); [-0.8, 0.8].forEach(dx => { const l = box(0.12, 1.3, 0.12, lam('#475569'), false, 0.02); l.position.set(x + dx, 0.7, z); S.scene.add(l); }); const k = kid(i, { expr: 'shock' }); k.g.position.set(x, 0.05, z + 0.9); k.g.rotation.y = Math.PI; seat(k, 0.05); S.scene.add(k.g); return k; });
  return { desks, shelves };
}
function policeSet(S) {
  room(S, 16, 13, 7, '#cbd5e1', '#475569', { light: 22 });
  const mt = canvasTex(1024, 640, (g, w, h) => {
    g.fillStyle = '#d6b98c'; g.fillRect(0, 0, w, h); g.fillStyle = '#fef9c3'; g.fillRect(40, 40, w - 80, h - 80); g.strokeStyle = '#94a3b8'; g.lineWidth = 18; [[40, 220, w - 40, 260], [300, 40, 340, h - 40], [40, 470, w - 40, 420], [700, 40, 660, h - 40]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); });
    const pts = []; for (let i = 0; i < 26; i++) pts.push([90 + (i * 263) % (w - 180), 90 + (i * 151) % (h - 180)]);
    g.strokeStyle = '#dc2626'; g.lineWidth = 5; for (let i = 0; i < 40; i++) { const a = pts[i % 26], b = pts[(i * 7 + 3) % 26]; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    pts.forEach(([x, y], i) => { g.fillStyle = '#8b5a2b'; g.fillRect(x - 12, y - 18, 24, 34); g.strokeStyle = '#111'; g.lineWidth = 3; g.strokeRect(x - 12, y - 18, 24, 34); g.fillStyle = '#ef4444'; g.beginPath(); g.arc(x, y - 24, 8, 0, 7); g.fill(); g.font = '900 26px Cap'; g.fillStyle = '#111'; g.fillText(String(i + 1), x + 16, y + 10); });
    g.font = '900 60px Cap'; g.fillStyle = '#111'; g.fillText('DOOR MAP', 60, 110);
  });
  const board = new THREE.Mesh(new THREE.BoxGeometry(9, 5.6, 0.2), [lam('#7c2d12'), lam('#7c2d12'), lam('#7c2d12'), lam('#7c2d12'), new THREE.MeshToonMaterial({ map: mt, gradientMap: grad }), lam('#7c2d12')]); addOutline(board, 0.1); board.position.set(-1.5, 3.6, -6.3); S.scene.add(board);
  const d = makeDoor({ kind: 'lava', sign: ['12'], signBg: '#fef08a', color: '#475569', inset: '#334155', signSize: 160 }); d.g.position.set(5.6, 0.1, -6.35); S.scene.add(d.g);
  const desk = box(3.2, 1.2, 1.6, lam('#64748b')); desk.position.set(4.5, 0.6, 1.5); S.scene.add(desk);
  const files = Array.from({ length: 4 }, (_, i) => { const f = box(0.8, 0.12, 1.0, lam(['#fde68a', '#bfdbfe', '#fecaca', '#bbf7d0'][i]), false, 0.02); f.position.set(3.6 + i * 0.6, 1.26 + i * 0.13, 1.5); f.rotation.y = i * 0.3; S.scene.add(f); return f; });
  return { door: d };
}
function pressSet(S, o = {}) {
  sidewalk(S); town(S, { rows: [[-20, 7]], minF: 2, maxF: 3, seed: 12, spacing: 9 });
  const bld = box(18, 11, 5, lam('#c4b5fd')); bld.position.set(0, 5.5, -9); S.scene.add(bld);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const w = box(1.4, 1.4, 0.1, lam('#8fd3f7'), false, 0.05); w.position.set(-6.5 + c * 2.6, 4.5 + r * 2.3, -6.45); S.scene.add(w); }
  const sg = labelBox(8, 1.2, 0.12, ['APARTMENTS'], '#4c1d95', '#fde68a', 110); sg.position.set(0, 10.2, -6.4); S.scene.add(sg);
  const stage = box(14, 0.6, 5, lam('#6d28d9')); stage.position.set(0, 0.3, -3.6); S.scene.add(stage);
  const ds = [-5.4, -2.0, 2.0, 5.4].map((x, i) => { const d = makeDoor({ kind: ['beach', 'snow', 'space', 'jungle'][i], w: 1.5, h: 3.4, color: ['#b91c1c', '#0f766e', '#1d4ed8', '#a16207'][i] }); d.g.position.set(x, 0.6, -5.4); S.scene.add(d.g); return d; });
  const pod = box(1.6, 1.8, 1.0, lam('#4c1d95')); pod.position.set(0, 1.5, -1.8); S.scene.add(pod);
  const pl = labelBox(1.3, 0.6, 0.05, ['PRESS'], '#fde047', '#4c1d95', 110); pl.position.set(0, 1.6, -1.28); S.scene.add(pl);
  [-0.35, 0, 0.35].forEach((x, i) => { const m = box(0.06, 0.6, 0.06, lam('#111'), false, 0.02); m.position.set(x, 2.6, -1.4); m.rotation.x = 0.4; S.scene.add(m); const h = box(0.18, 0.2, 0.18, lam(['#ef4444', '#2563eb', '#facc15'][i]), false, 0.02); h.position.set(x, 2.9, -1.27); S.scene.add(h); });
  [[-14, -10, 1.6], [12, -14, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 22, cz, s));
  return { doors: ds };
}
function aptSet(S) {
  room(S, 14, 12, 7.5, '#e9d5ff', '#78350f', { light: 22 });
  const wp = canvasTex(256, 256, (g) => { g.fillStyle = '#e9d5ff'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#c4b5fd'; for (let x = 0; x < 256; x += 64) for (let y = 0; y < 256; y += 64) { g.beginPath(); g.moveTo(x + 32, y + 10); g.lineTo(x + 54, y + 32); g.lineTo(x + 32, y + 54); g.lineTo(x + 10, y + 32); g.fill(); } });
  const sofa = box(3.6, 1.0, 1.3, lam('#7e22ce')); sofa.position.set(-4, 0.6, -4.6); S.scene.add(sofa); const sb = box(3.6, 1.4, 0.4, lam('#6b21a8')); sb.position.set(-4, 1.3, -5.3); S.scene.add(sb);
  const pic = labelBox(1.8, 1.3, 0.08, ['$'], '#fde047', '#15803d', 180); pic.position.set(-4, 4.4, -5.85); S.scene.add(pic);
  const plant = box(0.7, 0.8, 0.7, lam('#b45309')); plant.position.set(-6.2, 0.5, -4.8); S.scene.add(plant); const lf = box(1.2, 1.4, 1.2, lam('#16a34a')); lf.position.set(-6.2, 1.6, -4.8); S.scene.add(lf);
  const d = makeDoor({ kind: 'closet', w: 2.2, h: 5.4, color: '#f5f5f4', inset: '#e7e5e4', frame: '#a8a29e' }); d.g.position.set(2.8, 0.1, -5.9); S.scene.add(d.g);
  const safe = box(1.2, 1.4, 1.0, lam('#4b5563')); safe.position.set(5.8, 0.8, -5.0); S.scene.add(safe); const dial = box(0.4, 0.4, 0.06, lam('#facc15'), false, 0.02); dial.position.set(5.8, 0.9, -4.47); S.scene.add(dial);
  return { door: d };
}

// ================= Episode 50: The narrator gets fired =================
// ---------- 2D narration effects ----------
function tag(x, y, z, text, lt, t0, o = {}) {
  if (lt < t0) return; const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return;
  const s = back(clamp((lt - t0) / 0.25)) * (o.k || 1); const fs = Math.max(60, (o.size || 54) * 1.3);
  ctx.save(); ctx.translate(sx, sy - Math.sin((lt - t0) * 3) * 6); ctx.scale(s, s); ctx.rotate(o.rot ?? -0.03);
  ctx.font = `900 ${fs}px Cap`; const w = ctx.measureText(text).width + fs * 0.9, h = fs * 1.5;
  ctx.fillStyle = o.bg || '#111827'; ctx.strokeStyle = o.border || '#fde047'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 14); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-14, h / 2); ctx.lineTo(0, h / 2 + 22); ctx.lineTo(14, h / 2); ctx.closePath(); ctx.fillStyle = o.border || '#fde047'; ctx.fill();
  ctx.fillStyle = o.fg || '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 2); ctx.restore();
}
function rings(x, y, lt, n = 4, col = 'rgba(253,224,71,', sp = 1) { ctx.save(); for (let i = 0; i < n; i++) { const ph = (lt * 0.8 * sp + i / n) % 1; ctx.strokeStyle = col + (0.75 * (1 - ph)) + ')'; ctx.lineWidth = 14 * (1 - ph) + 3; ctx.beginPath(); ctx.arc(x, y, 60 + ph * 520, 0, 7); ctx.stroke(); } ctx.restore(); }
function feathers(x, y, lt, t0, dur = 1.4) { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 4; for (let i = 0; i < 10; i++) { const a = i * 0.63; const r = 40 + k * 300; ctx.globalAlpha = 1 - k; ctx.fillStyle = '#ffffff'; ctx.save(); ctx.translate(x + Math.cos(a) * r + Math.sin(lt * 5 + i) * 20, y - Math.abs(Math.sin(a)) * r * 0.6 + k * k * 260); ctx.rotate(lt * 3 + i); ctx.beginPath(); ctx.ellipse(0, 0, 26, 10, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); } ctx.restore(); }
// ---------- props & cast ----------
function chicken(o = {}) {
  const g = new THREE.Group(); const wm = lam('#ffffff'), ym = lam('#f59e0b'), rm = lam('#dc2626');
  const body = box(1.3, 1.0, 1.5, wm); body.position.y = 1.05; g.add(body);
  const tail = box(0.9, 0.8, 0.4, wm); tail.position.set(0, 1.55, -0.75); tail.rotation.x = -0.4; g.add(tail);
  const head = new THREE.Group(); head.position.set(0, 1.75, 0.55); g.add(head);
  const hm = box(0.75, 0.8, 0.75, wm); hm.position.y = 0.3; head.add(hm);
  [-1, 1].forEach(s => { const e = box(0.16, 0.2, 0.06, lam('#111'), false, 0); e.position.set(s * 0.2, 0.42, 0.39); head.add(e); const hl = box(0.06, 0.06, 0.03, lam('#fff'), false, 0); hl.position.set(s * 0.2 + 0.04, 0.47, 0.42); head.add(hl); });
  const beakT = box(0.3, 0.12, 0.34, ym, false, 0.03); beakT.position.set(0, 0.24, 0.52); head.add(beakT);
  const beakB = box(0.26, 0.08, 0.26, lam('#d97706'), false, 0.03); beakB.position.set(0, 0.14, 0.48); head.add(beakB);
  const wat = box(0.14, 0.24, 0.1, rm, false, 0.02); wat.position.set(0, 0.0, 0.42); head.add(wat);
  [0, 1, 2].forEach(i => { const c = box(0.16, 0.24 + (i % 2) * 0.1, 0.18, rm, false, 0.02); c.position.set(0, 0.8 + (i % 2) * 0.05, -0.15 + i * 0.18); head.add(c); });
  const wings = [-1, 1].map(s => { const w = new THREE.Group(); w.position.set(s * 0.66, 1.35, 0); const wb = box(0.14, 0.7, 1.0, lam('#f1f5f9'), true, 0.03); wb.position.y = -0.3; w.add(wb); g.add(w); return w; });
  const legs = [-1, 1].map(s => { const l = box(0.1, 0.55, 0.1, ym, false, 0.02); l.position.set(s * 0.3, 0.3, 0.1); g.add(l); const f = box(0.32, 0.06, 0.36, ym, false, 0.02); f.position.set(s * 0.3, 0.03, 0.2); g.add(f); return l; });
  if (o.phones) { const hb = box(0.95, 0.12, 0.2, lam('#111'), false, 0.02); hb.position.y = 0.78; head.add(hb); [-1, 1].forEach(s => { const cup = box(0.14, 0.34, 0.34, lam('#facc15'), false, 0.02); cup.position.set(s * 0.45, 0.38, 0); head.add(cup); }); }
  g.scale.setScalar(o.s || 1);
  const api = { g, head, wings, beakB, spk: o.spk || null,
    cluck(lt, a = 1) { head.rotation.x = Math.sin(lt * 16) * 0.12 * a; head.position.z = 0.55 + Math.max(0, Math.sin(lt * 8)) * 0.12 * a; beakB.position.y = 0.14 - Math.max(0, Math.sin(lt * 24)) * 0.06 * a; },
    flap(lt, a = 1) { wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * (0.2 + Math.abs(Math.sin(lt * 18)) * 0.9 * a)); },
    setMouth(op) { beakB.position.y = op ? 0.06 : 0.14; }, setExpr() {}, };
  CHARS.push(api); api.head.rotation.z = 0; return api;
}
function headphones(c, col = '#111') { const hb = box(1.2, 0.12, 0.24, lam(col), false, 0.02); hb.position.y = 1.2; c.head.add(hb); [-1, 1].forEach(s => { const cup = box(0.18, 0.46, 0.46, lam('#facc15'), false, 0.02); cup.position.set(s * 0.62, 0.6, 0); c.head.add(cup); }); }
function narratorGuy(o = {}) { const c = makeChar({ shirt: '#f8fafc', jacket: '#6b7280', pants: '#374151', hair: '#9ca3af', skin: '#f2c9a0', acc: 'beard', expr: 'neutral', spk: 'n', ...o }); if (!o.noPhones) headphones(c); return c; }
function director(o = {}) {
  const c = makeChar({ shirt: '#111827', pants: '#1f2937', hair: '#3b2414', skin: '#c68642', expr: 'flat', spk: 'd', collar: '#111827', ...o });
  const b = box(1.3, 0.22, 1.25, lam('#111')); b.position.set(-0.08, 1.38, -0.02); b.rotation.z = 0.12; c.head.add(b); const nub = box(0.14, 0.14, 0.14, lam('#111'), false, 0.02); nub.position.set(-0.1, 1.55, 0); c.head.add(nub);
  const sc = box(1.3, 0.3, 0.82, lam('#7e22ce')); sc.position.y = 2.42; c.g.add(sc); const st = box(0.3, 0.9, 0.08, lam('#9333ea'), false, 0.03); st.position.set(0.32, 1.95, 0.42); c.g.add(st);
  const cb = labelBox(0.9, 1.2, 0.06, ['REVIEW', '---', '---'], '#fef9c3', '#111', 70); cb.position.set(0, -1.25, 0.35); cb.rotation.x = 1.3; c.armL.add(cb); const clip = box(0.4, 0.1, 0.1, lam('#9ca3af'), false, 0.02); clip.position.set(0, -0.68, 0.4); clip.rotation.x = 1.3; c.armL.add(clip); c.clip = cb; return c;
}
function gary(o = {}) { return makeChar({ shirt: '#60a5fa', pants: '#60a5fa', hair: '#d97706', skin: '#f1c27d', expr: 'neutral', spk: 'g', collar: '#bfdbfe', belt: '#3b82f6', shoes: '#93c5fd', quiff: true, ...o }); }
function mayor(o = {}) { const c = makeChar({ shirt: '#f8fafc', jacket: '#1e3a8a', tie: '#dc2626', pants: '#1e3a8a', hair: '#9ca3af', skin: '#e0ac69', expr: 'smug', spk: 'm', ...o }); const sash = box(0.22, 1.6, 0.06, lam('#dc2626'), false, 0.02); sash.position.set(0, 1.85, 0.38); sash.rotation.z = 0.7; c.g.add(sash); const ch = box(0.8, 0.1, 0.06, lam('#facc15'), false, 0.02); ch.position.set(0, 2.2, 0.4); c.g.add(ch); const md = box(0.26, 0.26, 0.06, lam('#facc15'), false, 0.02); md.position.set(0, 2.0, 0.42); c.g.add(md); return c; }
// ---------- sets ----------
function napStreet(S, seed = 6) { return street(S, seed); }
function bedroom(S) {
  room(S, 12, 11, 6.5, '#bfdbfe', '#a16207', { light: 22 });
  const fr = box(3.4, 0.7, 5.0, lam('#7c2d12')); fr.position.set(-1.0, 0.45, -2.6); S.scene.add(fr);
  const mat = box(3.2, 0.4, 4.8, lam('#f8fafc')); mat.position.set(-1.0, 1.0, -2.6); S.scene.add(mat);
  const hb = box(3.6, 2.2, 0.3, lam('#7c2d12')); hb.position.set(-1.0, 1.3, -5.15); S.scene.add(hb);
  const pil = box(2.0, 0.35, 0.9, lam('#fef3c7')); pil.position.set(-1.0, 1.35, -4.4); S.scene.add(pil);
  const bl = box(3.3, 0.3, 3.2, lam('#f472b6')); bl.position.set(-1.0, 1.3, -1.8); S.scene.add(bl);
  const ns = box(1.0, 1.2, 1.0, lam('#a16207')); ns.position.set(1.6, 0.6, -4.6); S.scene.add(ns);
  const clock = labelBox(0.8, 0.5, 0.4, ['7:00'], '#111', '#ef4444', 110); clock.position.set(1.6, 1.45, -4.5); S.scene.add(clock);
  const win = labelBox(2.2, 1.8, 0.1, [''], '#fde68a', '#fff', 10); win.position.set(3.2, 3.6, -5.35); S.scene.add(win);
  const pic = labelBox(1.4, 1.0, 0.08, ['GARY'], '#fef3c7', '#1d4ed8', 90); pic.position.set(-4.4, 3.6, -5.35); S.scene.add(pic);
  return { blanket: bl };
}
function townHall(S) {
  sidewalk(S); town(S, { rows: [[-18, 7]], minF: 2, maxF: 3, seed: 13, spacing: 9 });
  const b = box(16, 7, 6, lam('#e7e5e4')); b.position.set(0, 3.5, -6); S.scene.add(b);
  const ped = mesh(new THREE.ConeGeometry(9.5, 2.4, 4), lam('#a8a29e'), 0.08); ped.rotation.y = Math.PI / 4; ped.scale.set(1, 1, 0.45); ped.position.set(0, 8.2, -4.0); S.scene.add(ped);
  [-6, -3.6, 3.6, 6].forEach(x => { const c = box(0.9, 6.4, 0.9, lam('#f5f5f4')); c.position.set(x, 3.2, -2.4); S.scene.add(c); });
  const steps = box(10, 0.5, 2, lam('#d6d3d1')); steps.position.set(0, 0.25, -1.6); S.scene.add(steps);
  const sg = labelBox(6, 1.0, 0.12, ['TOWN HALL'], '#1e3a8a', '#fde68a', 110); sg.position.set(0, 6.3, -2.9); S.scene.add(sg);
  const d = makeDoor({ kind: 'dark', w: 2.4, h: 4.2, color: '#78350f' }); d.g.position.set(0, 0.5, -2.95); S.scene.add(d.g);
  lamp(S, -9.5, 3.1); lamp(S, 9.5, 3.1); tree(S, -12, -0.5, 0.7); tree(S, 12, -0.5, 0.7);
  [[-14, -10, 1.6], [12, -14, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 22, cz, s));
  return { door: d };
}
function studioExt(S) {
  sidewalk(S); town(S, { rows: [[-18, 7]], minF: 1, maxF: 3, seed: 21, spacing: 9 });
  const b = box(14, 8, 6, lam('#4c1d95')); b.position.set(0, 4, -6); S.scene.add(b);
  const sg = labelBox(9, 1.3, 0.12, ['RECORDING STUDIO'], '#111827', '#fde047', 100); sg.position.set(0, 6.7, -2.9); S.scene.add(sg);
  const onair = labelBox(3, 1.0, 0.12, ['ON AIR'], '#dc2626', '#ffffff', 120); onair.position.set(0, 5.2, -2.9); onair.children[0].visible = true; S.scene.add(onair);
  const d = makeDoor({ kind: 'dark', w: 2.0, h: 3.8, color: '#111827', frame: '#a78bfa' }); d.g.position.set(0, 0, -2.95); S.scene.add(d.g);
  [-4.5, 4.5].forEach(x => { const w = box(2.4, 1.8, 0.1, lam('#c4b5fd'), false, 0.05); w.position.set(x, 2.6, -2.95); S.scene.add(w); });
  lamp(S, -8, 3.1); lamp(S, 8, 3.1);
  const tower = box(0.3, 4, 0.3, lam('#9ca3af')); tower.position.set(5, 10, -6); S.scene.add(tower); const dish = box(1.4, 1.4, 0.2, lam('#e5e7eb')); dish.position.set(5, 12.2, -5.8); S.scene.add(dish);
  return { onair, door: d };
}
function studioIn(S) {
  room(S, 14, 12, 7, '#312e81', '#1e1b4b', { light: 24, ceil: '#1e1b4b' });
  const panels = []; for (let i = 0; i < 6; i++) { const p = box(1.6, 1.6, 0.2, lam(i % 2 ? '#4338ca' : '#3730a3'), false, 0.03); p.position.set(-4.5 + (i % 3) * 4.5, 2.5 + Math.floor(i / 3) * 2.2, -5.85); S.scene.add(p); panels.push(p); }
  const onair = labelBox(2.4, 0.8, 0.1, ['ON AIR'], '#dc2626', '#ffffff', 120); onair.position.set(0, 5.9, -5.8); S.scene.add(onair);
  const stand = box(0.12, 2.8, 0.12, lam('#374151'), true, 0.03); stand.position.set(1.0, 1.4, 0.5); S.scene.add(stand);
  const base = box(1.0, 0.1, 1.0, lam('#374151'), false, 0.03); base.position.set(1.0, 0.15, 0.5); S.scene.add(base);
  const mic = mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.9, 12), lam('#9ca3af'), 0.04); mic.position.set(1.0, 3.0, 0.5); S.scene.add(mic);
  const grill = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.5, 12), lam('#d1d5db'), 0.02); grill.position.set(1.0, 3.15, 0.5); S.scene.add(grill);
  const pop = mesh(new THREE.TorusGeometry(0.45, 0.04, 6, 18), lam('#111'), 0.01); pop.position.set(0.75, 3.1, 0.3); pop.rotation.y = -0.9; S.scene.add(pop);
  const stool = box(1.0, 0.2, 1.0, lam('#7c3aed')); stool.position.set(0, 1.5, -0.6); S.scene.add(stool); const sl = box(0.15, 1.4, 0.15, lam('#374151'), false, 0.02); sl.position.set(0, 0.7, -0.6); S.scene.add(sl);
  const desk = box(4.5, 1.1, 1.6, lam('#111827')); desk.position.set(4.2, 0.55, -3.6); S.scene.add(desk);
  const knobs = []; for (let i = 0; i < 12; i++) { const k = box(0.18, 0.08, 0.18, new THREE.MeshBasicMaterial({ color: ['#22c55e', '#facc15', '#ef4444', '#38bdf8'][i % 4] }), false, 0); k.position.set(2.5 + (i % 6) * 0.65, 1.15, -3.9 + Math.floor(i / 6) * 0.6); S.scene.add(k); knobs.push(k); }
  const scr = box(2.6, 1.5, 0.12, new THREE.MeshBasicMaterial({ color: '#0f172a' }), false, 0.05); scr.position.set(4.2, 2.3, -4.3); S.scene.add(scr);
  const bars = Array.from({ length: 8 }, (_, i) => { const b = box(0.22, 1, 0.05, new THREE.MeshBasicMaterial({ color: '#4ade80' }), false, 0); b.position.set(3.2 + i * 0.29, 2.0, -4.22); S.scene.add(b); return b; });
  return { onair, knobs, tick(lt, lvl = 1) { knobs.forEach((k, i) => k.visible = Math.sin(lt * 6 + i * 1.9) > -0.3); bars.forEach((b, i) => { const h = Math.max(0.05, (0.3 + 0.7 * Math.abs(Math.sin(lt * 9 + i * 1.3))) * lvl); b.scale.y = h; b.position.y = 1.6 + h * 0.5; }); } };
}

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

// ================= Episode 47: The floor is lava on Mondays =================
const lavaTexs = {};
function lavaTex(kind) {
  if (lavaTexs[kind]) return lavaTexs[kind];
  const t = canvasTex(512, 512, (g, w, h) => {
    const jelly = kind === 'jelly';
    g.fillStyle = jelly ? '#84cc16' : '#ea580c'; g.fillRect(0, 0, w, h);
    const r = rng(jelly ? 9 : 4);
    for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h, s = 14 + r() * 40; g.fillStyle = jelly ? (i % 2 ? '#bef264' : '#65a30d') : (i % 3 ? '#fbbf24' : '#f97316'); g.beginPath(); g.ellipse(x, y, s, s * 0.6, r() * 3, 0, 7); g.fill(); }
    if (!jelly) { g.fillStyle = '#fef08a'; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(r() * w, r() * h, 4 + r() * 6, 0, 7); g.fill(); } }
    else { g.fillStyle = 'rgba(255,255,255,0.6)'; for (let i = 0; i < 20; i++) { g.beginPath(); g.ellipse(r() * w, r() * h, 18, 6, -0.5, 0, 7); g.fill(); } }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(30, 30); lavaTexs[kind] = t; return t;
}
function lavaFloor(S, o = {}) {
  const kind = o.jelly ? 'jelly' : 'lava'; const tx = lavaTex(kind);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(o.size || 300, o.size || 300), new THREE.MeshBasicMaterial({ map: tx }));
  m.rotation.x = -Math.PI / 2; m.position.y = o.y ?? 0.03; S.scene.add(m);
  if (!o.jelly && !o.noLight) { const pl = new THREE.PointLight(0xff7a1a, 14, 30, 1.4); pl.position.set(0, 1.0, 2); S.scene.add(pl); }
  return { m, tick(lt) { tx.offset.set(Math.sin(lt * 0.3) * 0.02, lt * 0.01); } };
}
function lavaBubbles(pts, lt) { ctx.save(); pts.forEach(([x, y, z], i) => { const ph = (lt * 0.9 + i * 0.37) % 1; const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; ctx.globalAlpha = 1 - ph; ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#111'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(sx, sy - ph * 90, 12 + ph * 26, 0, 7); ctx.fill(); ctx.stroke(); }); ctx.restore(); }
function heatHaze(lt, a = 0.18) { ctx.save(); ctx.globalAlpha = a; const g = ctx.createLinearGradient(0, H, 0, H * 0.4); g.addColorStop(0, 'rgba(255,120,30,1)'); g.addColorStop(1, 'rgba(255,120,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function gameMenu(lt, sel, o = {}) {
  const s = back(clamp((lt - (o.t0 || 0)) / 0.3)); if (s <= 0) return;
  ctx.save(); ctx.fillStyle = 'rgba(10,8,30,0.45)'; ctx.fillRect(0, 0, W, H); ctx.translate(W / 2, o.y || 780); ctx.scale(s, s);
  const w = 900, h = 820; ctx.fillStyle = '#1e1b4b'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 14; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.fill(); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 64px Cap'; ctx.fillStyle = '#fde047'; ctx.fillText('WEEKLY CHALLENGES', 0, -h / 2 + 80);
  ctx.font = '900 46px Cap'; ctx.fillStyle = '#e9d5ff'; ['MON: FLOOR IS LAVA', 'TUE: ???', 'WED: ???'].forEach((t, i) => { ctx.fillStyle = i ? '#6d6a9c' : '#ffffff'; ctx.fillText(t, 0, -h / 2 + 180 + i * 70); });
  ['EASY', 'NORMAL', 'HARD'].forEach((t, i) => { const y = 40 + i * 120; const on = i === sel; ctx.fillStyle = on ? ['#22c55e', '#3b82f6', '#dc2626'][i] : '#312e81'; ctx.beginPath(); ctx.roundRect(-300, y - 45, 600, 90, 20); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = on ? '#ffffff' : '#4c1d95'; ctx.stroke(); ctx.fillStyle = '#ffffff'; ctx.font = '900 58px Cap'; ctx.fillText((on ? '> ' : '') + t + (on ? ' <' : ''), 0, y + 3); });
  ctx.restore();
}
// ---------- cast & props ----------
function gamerKid(o = {}) { const c = makeChar({ shirt: '#dc2626', pants: '#2563eb', hair: '#3b2414', skin: '#c68642', expr: 'neutral', spk: 'c', scale: 0.72, collar: '#b91c1c', ...o }); const hood = box(1.0, 0.7, 0.3, lam('#b91c1c')); hood.position.set(0, 2.35, -0.45); c.g.add(hood); const con = new THREE.Group(); const cb = box(0.9, 0.5, 0.15, lam('#374151'), false, 0.03); con.add(cb); const sc = box(0.45, 0.32, 0.03, new THREE.MeshBasicMaterial({ color: '#22d3ee' }), false, 0); sc.position.z = 0.09; con.add(sc); con.position.set(0.83, 1.15, 0.7); c.g.add(con); c.console = con; return c; }
function officeWorker(i, o = {}) { return folk(i, { shirt: ['#f8fafc', '#bfdbfe', '#fde68a'][i % 3], tie: ['#1d4ed8', '#dc2626', '#16a34a'][i % 3], ...o }); }
function chair(col = '#111827') { const g = new THREE.Group(); const s = box(1.2, 0.2, 1.2, lam(col)); s.position.y = 1.0; g.add(s); const b = box(1.2, 1.2, 0.2, lam(col)); b.position.set(0, 1.6, -0.55); g.add(b); const p = box(0.15, 0.8, 0.15, lam('#6b7280'), false, 0.02); p.position.y = 0.5; g.add(p); [0, 1, 2, 3, 4].forEach(k => { const a = box(0.12, 0.08, 0.7, lam('#6b7280'), false, 0.02); a.position.set(Math.sin(k * 1.26) * 0.3, 0.12, Math.cos(k * 1.26) * 0.3); a.rotation.y = k * 1.26; g.add(a); }); return g; }
function stone(r = 1) { const m = mesh(new THREE.CylinderGeometry(r, r * 1.1, 0.5, 8), lam('#78716c'), 0.05); m.position.y = 0.25; return m; }
function streetProps(S) { const bench = box(3, 0.3, 1, lam('#92400e')); bench.position.set(-4, 1.0, 1.4); S.scene.add(bench); [-5.2, -2.8].forEach(x => { const l = box(0.2, 1.0, 0.8, lam('#374151'), false, 0.02); l.position.set(x, 0.5, 1.4); S.scene.add(l); });
  const car = new THREE.Group(); const cb = box(4.4, 1.3, 2.2, lam('#2563eb')); cb.position.y = 1.05; car.add(cb); const ct = box(2.4, 1.0, 2.0, lam('#1d4ed8')); ct.position.y = 2.2; car.add(ct); [-1.4, 1.4].forEach(x => [-1.05, 1.05].forEach(z => { const w = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 10), lam('#111'), 0.03); w.rotation.x = Math.PI / 2; w.position.set(x, 0.45, z); car.add(w); })); car.position.set(5, 0, 4.5); S.scene.add(car);
  const mb = box(0.9, 1.6, 0.9, lam('#1d4ed8')); mb.position.set(0.5, 0.8, 1.2); S.scene.add(mb); const crt = box(1.4, 1.2, 1.4, lam('#a16207')); crt.position.set(2.6, 0.6, 1.0); S.scene.add(crt); }
function lavaStreet(S, o = {}) { const L = lavaFloor(S, o); town(S, { rows: [[-4, 7], [-16, 7]], minF: 1, maxF: 2, seed: o.seed || 8, spacing: 9 }); [-13.5, 13.5].forEach(x => tree(S, x, -0.8, 0.7)); if (!o.noProps) streetProps(S); [[-14, -10, 1.6], [12, -14, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 20, cz, s)); return L; }
function office(S, o = {}) {
  room(S, 16, 13, 6.5, '#e0e7ff', '#64748b', { light: 22, noCeil: false }); const L = lavaFloor(S, { size: 20, y: 0.12, noLight: o.jelly, jelly: o.jelly });
  [[-4.5, -3.5], [0, -3.5], [4.5, -3.5], [-4.5, 1.5], [4.5, 1.5]].forEach(([x, z]) => { const d = box(3, 0.15, 1.6, lam('#f8fafc')); d.position.set(x, 1.6, z); S.scene.add(d); [-1.3, 1.3].forEach(dx => { const l = box(0.12, 1.5, 1.4, lam('#94a3b8'), false, 0.02); l.position.set(x + dx, 0.8, z); S.scene.add(l); }); const mn = box(1.2, 0.8, 0.1, lam('#111'), true, 0.03); mn.position.set(x, 2.2, z - 0.5); S.scene.add(mn); const sc = box(1.05, 0.65, 0.02, new THREE.MeshBasicMaterial({ color: '#38bdf8' }), false, 0); sc.position.set(x, 2.2, z - 0.44); S.scene.add(sc); });
  const sg = labelBox(3.6, 0.8, 0.08, ['MONDAY'], '#dc2626', '#fff', 110); sg.position.set(0, 5.0, -6.35); S.scene.add(sg); return L;
}
function floatLoaves(S, n, seed = 2, area = [-5, 5, -4, 2]) { const r = rng(seed); return Array.from({ length: n }, (_, i) => { const l = loaf(['#d97706', '#b45309', '#f59e0b'][i % 3], 2.4); l.x0 = lerp(area[0], area[1], r()); l.z0 = lerp(area[2], area[3], r()); l.ph = r() * 6; S.scene.add(l); return l; }); }
function bobLoaves(ls, lt) { ls.forEach(l => { l.position.set(l.x0, 0.6 + Math.sin(lt * 2 + l.ph) * 0.15, l.z0); l.rotation.z = Math.sin(lt * 1.5 + l.ph) * 0.05; }); }
function kidRoom(S, o = {}) { room(S, 12, 11, 6.5, '#fde68a', '#7c3aed', { light: 22 }); const L = lavaFloor(S, { size: 16, y: 0.12, noLight: o.jelly, jelly: o.jelly }); const sofa = box(4.2, 1.2, 1.6, lam('#2563eb')); sofa.position.set(0, 0.8, -3.6); S.scene.add(sofa); const sb = box(4.2, 1.6, 0.4, lam('#1d4ed8')); sb.position.set(0, 1.6, -4.4); S.scene.add(sb); const tv = box(3.0, 1.8, 0.2, lam('#111')); tv.position.set(-3.8, 3.0, -5.3); S.scene.add(tv); const ps = labelBox(1.4, 1.8, 0.08, ['LEVEL', 'UP'], '#7c3aed', '#fde047', 100); ps.position.set(3.4, 3.6, -5.35); S.scene.add(ps); return L; }
function bounce(c, lt, i, h = 1.2, base = 0) { const b = Math.abs(Math.sin(lt * 4 + i)); c.g.position.y = base + b * h; c.legL.rotation.x = c.legR.rotation.x = b < 0.2 ? 0.3 : -0.2; c.armL.rotation.z = -1.8 - b * 0.6; c.armR.rotation.z = 1.8 + b * 0.6; }

// ================= Episode 46: Street signs become influencers =================
const signTexCache = {};
function signTex(kind, expr = 'smile', open = false) {
  const key = kind + expr + open; if (signTexCache[key]) return signTexCache[key];
  const t = canvasTex(512, 512, (g, w, h) => {
    const C = { stop: ['#dc2626', '#ffffff'], speed: ['#ffffff', '#111111'], detour: ['#f97316', '#111111'] }[kind];
    g.fillStyle = C[0]; g.fillRect(0, 0, w, h);
    if (kind === 'stop') { g.strokeStyle = '#ffffff'; g.lineWidth = 22; g.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; g.lineTo(256 + Math.cos(a) * 225, 256 + Math.sin(a) * 225); } g.closePath(); g.stroke(); }
    else { g.strokeStyle = '#111'; g.lineWidth = 18; g.strokeRect(18, 18, w - 36, h - 36); }
    g.fillStyle = C[1]; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (kind === 'stop') { g.font = '900 150px Cap'; g.fillText('STOP', 256, 330); }
    if (kind === 'speed') { g.font = '900 56px Cap'; g.fillText('SPEED LIMIT', 256, 290); g.font = '900 150px Cap'; g.fillText('30', 256, 400); }
    if (kind === 'detour') { g.font = '900 96px Cap'; g.fillText('DETOUR', 256, 300); g.fillStyle = '#111'; g.beginPath(); g.moveTo(120, 400); g.lineTo(330, 400); g.lineTo(330, 360); g.lineTo(410, 420); g.lineTo(330, 480); g.lineTo(330, 440); g.lineTo(120, 440); g.closePath(); g.fill(); }
    const ex = (x, y) => { const big = expr === 'shock' ? 1.2 : 1; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, y, 34 * big, 38 * big, 0, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#15151c'; g.stroke(); g.fillStyle = '#111'; g.beginPath(); g.arc(x + 3, y + 5, 17 * big, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 10, y - 3, 6, 0, 7); g.fill();
      if (expr === 'smug' || expr === 'flat') { g.fillStyle = C[0]; g.fillRect(x - 40, y - 45, 80, 40); g.strokeStyle = '#15151c'; g.lineWidth = 8; g.beginPath(); g.moveTo(x - 34, y - 5); g.lineTo(x + 34, y - 5); g.stroke(); }
      if (expr === 'wink' && x > 256) { g.fillStyle = C[0]; g.fillRect(x - 42, y - 45, 84, 90); g.strokeStyle = '#15151c'; g.lineWidth = 10; g.beginPath(); g.moveTo(x - 30, y); g.quadraticCurveTo(x, y + 18, x + 30, y); g.stroke(); } };
    ex(190, 150); ex(322, 150);
    g.strokeStyle = '#15151c'; g.lineWidth = 9; g.beginPath();
    if (open) { g.fillStyle = '#4a0f18'; g.ellipse(256, 222, 30, 20, 0, 0, 7); g.fill(); g.stroke(); }
    else if (expr === 'smile' || expr === 'wink') { g.moveTo(216, 212); g.quadraticCurveTo(256, 246, 296, 212); g.stroke(); }
    else if (expr === 'shock') { g.fillStyle = '#4a0f18'; g.ellipse(256, 224, 18, 24, 0, 0, 7); g.fill(); g.stroke(); }
    else if (expr === 'smug') { g.moveTo(220, 220); g.quadraticCurveTo(262, 236, 296, 206); g.stroke(); }
    else { g.moveTo(226, 222); g.lineTo(286, 222); g.stroke(); }
  });
  signTexCache[key] = t; return t;
}
function makeSign(kind, o = {}) {
  const g = new THREE.Group(); const pole = box(0.22, 4.4, 0.22, lam('#9ca3af'), true, 0.04); pole.position.y = 2.2; g.add(pole);
  const head = new THREE.Group(); head.position.y = 5.0; g.add(head);
  const fm = new THREE.MeshToonMaterial({ map: signTex(kind, o.expr || 'smile'), gradientMap: grad });
  let plate;
  if (kind === 'stop') { const sh = new THREE.Shape(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; const x = Math.cos(a) * 1.73, y = Math.sin(a) * 1.73; i ? sh.lineTo(x, y) : sh.moveTo(x, y); } sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false }); geo.translate(0, 0, -0.08); const pa = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, pa.getX(i) / 3.2 + 0.5, pa.getY(i) / 3.2 + 0.5); uv.needsUpdate = true;
    plate = new THREE.Mesh(geo, [fm, lam('#b91c1c')]); }
  else { plate = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.8, 0.16), [lam('#d4d4d8'), lam('#d4d4d8'), lam('#d4d4d8'), lam('#d4d4d8'), fm, lam('#d4d4d8')]); }
  plate.castShadow = true; addOutline(plate, 0.06); head.add(plate);
  const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * 0.15, 3.2, 0.12); const ab = box(0.12, 1.1, 0.12, lam('#9ca3af'), false, 0.025); ab.position.y = -0.55; a.add(ab); const hd = box(0.24, 0.2, 0.24, lam('#e5e7eb'), false, 0.025); hd.position.y = -1.12; a.add(hd); a.rotation.z = s * 0.6; g.add(a); return a; });
  const stick = new THREE.Group(); const sb = box(0.08, 0.08, 1.4, lam('#111'), false, 0.02); sb.position.z = 0.7; stick.add(sb); const cam2 = box(0.36, 0.26, 0.26, lam('#1f2937'), false, 0.03); cam2.position.z = 1.45; stick.add(cam2); const rec = box(0.08, 0.08, 0.04, new THREE.MeshBasicMaterial({ color: '#ef4444' }), false, 0); rec.position.set(0.1, 0.08, 1.3); stick.add(rec); stick.position.set(0, -1.12, 0); arms[1].add(stick); stick.rotation.x = 0.6;
  if (o.scale) g.scale.setScalar(o.scale);
  const api = { g, head, arms, stick, rec, spk: o.spk || null, cur: o.expr || 'smile', open: false, kind,
    setExpr(e) { api.cur = e; fm.map = signTex(kind, e, api.open); fm.needsUpdate = true; },
    setMouth(op) { if (op === api.open) return; api.open = op; fm.map = signTex(kind, api.cur, op); fm.needsUpdate = true; },
    tick(lt) { rec.visible = Math.sin(lt * 6) > 0; } };
  CHARS.push(api); return api;
}
function likes(x, y, lt, t0, txt = '♥ 12K') { if (lt < t0) return; ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; for (let i = 0; i < 3; i++) { const ph = ((lt - t0) * 0.8 + i / 3) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI); const xx = x + (i - 1) * 140, yy = y - ph * 300; ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(xx - 110, yy - 40, 220, 80, 40); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ef4444'; ctx.font = '900 50px Cap'; ctx.fillText(txt, xx, yy + 3); } ctx.restore(); }
function liveBadge(lt, viewers = '2.3K') { ctx.save(); ctx.translate(60, 110); ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.roundRect(0, 0, 170, 70, 14); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '900 46px Cap'; ctx.textBaseline = 'middle'; ctx.fillText('LIVE', 26, 37); ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.beginPath(); ctx.roundRect(180, 0, 200, 70, 14); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText('👁 ' + viewers, 196, 37); ctx.restore(); }
function codeBanner(lt, t0) { if (lt < t0) return; const s = back(clamp((lt - t0) / 0.3)); ctx.save(); ctx.translate(W / 2, 520); ctx.rotate(-0.06); ctx.scale(s, s); ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#111'; ctx.lineWidth = 12; ctx.beginPath(); ctx.roundRect(-380, -80, 760, 160, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#111'; ctx.font = '900 84px Cap'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CODE: SLOW', 0, 0); ctx.restore(); }
function honks(lt, pts) { pts.forEach(([x, y, z], i) => { const ph = (lt * 1.2 + i * 0.41) % 1; if (ph > 0.35) return; const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; ctx.save(); ctx.translate(sx, sy - ph * 120); ctx.font = '900 64px Cap'; ctx.textAlign = 'center'; ctx.lineWidth = 12; ctx.strokeStyle = '#111'; ctx.strokeText('HONK!', 0, 0); ctx.fillStyle = '#fde047'; ctx.fillText('HONK!', 0, 0); ctx.restore(); }); }
// ---------- props ----------
function phoneIn(c) { const p = box(0.3, 0.5, 0.08, lam('#111'), false, 0.02); p.position.set(0, -1.3, 0.3); c.armR.add(p); c.armR.rotation.x = -2.0; return p; }
function car(col = '#2563eb', open = false) { const g = new THREE.Group(); const cb = box(4.4, 1.3, 2.2, lam(col)); cb.position.y = 1.05; g.add(cb); if (!open) { const ct = box(2.4, 1.0, 2.0, lam(col)); ct.position.y = 2.2; g.add(ct); } const ws = box(0.1, 0.8, 1.8, lam('#bae6fd'), false, 0.02); ws.position.set(1.22, 2.2, 0); g.add(ws); [-1.4, 1.4].forEach(x => [-1.05, 1.05].forEach(z => { const w = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 10), lam('#111'), 0.03); w.rotation.x = Math.PI / 2; w.position.set(x, 0.45, z); g.add(w); })); return g; }
function ringLight(S, x, z) { const g = new THREE.Group(); const p = box(0.08, 3.6, 0.08, lam('#111'), false, 0.02); p.position.y = 1.8; g.add(p); const r = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.12, 8, 24), new THREE.MeshBasicMaterial({ color: '#fef9c3' })); r.position.y = 4.2; g.add(r); g.position.set(x, 0, z); S.scene.add(g); return g; }
function junction(S, o = {}) { street(S, o.seed || 5); const signs = {}; (o.signs || [['stop', -3, 1.2], ['speed', 3.5, 1.2]]).forEach(([k, x, z, ry]) => { const s = makeSign(k, { spk: o.spk && o.spk[k] }); s.g.position.set(x, 0, z); s.g.rotation.y = ry || 0; S.scene.add(s.g); signs[k] = s; }); return signs; }
function merchShop(S) { const d = shopFront(S, 0, -1.5, '#fde68a', 'dark', { door: '#7c3aed' }); d.open(0.8); const sg = labelBox(4.5, 1.0, 0.1, ['SIGN MERCH'], '#7c3aed', '#fde047', 100); sg.position.set(0, 6.0, -1.4); S.scene.add(sg);
  [-2.0, 2.0].forEach((x, i) => { const sh = labelBox(1.2, 1.2, 0.1, [i ? '30' : 'STOP'], i ? '#ffffff' : '#dc2626', i ? '#111' : '#ffffff', 110); sh.position.set(x, 2.0, -1.38); S.scene.add(sh); }); return d; }
function shirt(c, txt, bg, fg) { const t = labelBox(0.9, 0.7, 0.04, [txt], bg, fg, 120); t.position.set(0, 1.9, 0.35); c.g.add(t); }

// ================= Episode 45: The town has one shared brain =================
function drawIcon(g, icon, s) {
  g.save(); g.lineWidth = 8 * s; g.strokeStyle = '#111'; g.lineJoin = 'round';
  if (icon === 'noodles') { g.fillStyle = '#ef4444'; g.beginPath(); g.moveTo(-70 * s, -5 * s); g.lineTo(70 * s, -5 * s); g.quadraticCurveTo(60 * s, 70 * s, 0, 70 * s); g.quadraticCurveTo(-60 * s, 70 * s, -70 * s, -5 * s); g.fill(); g.stroke(); g.strokeStyle = '#fde68a'; g.lineWidth = 10 * s; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 22 * s, -5 * s); g.bezierCurveTo((i * 22 - 15) * s, -40 * s, (i * 22 + 15) * s, -50 * s, i * 22 * s, -80 * s); g.stroke(); } g.strokeStyle = '#7c2d12'; g.lineWidth = 8 * s; g.beginPath(); g.moveTo(30 * s, -95 * s); g.lineTo(70 * s, 10 * s); g.moveTo(48 * s, -100 * s); g.lineTo(80 * s, 5 * s); g.stroke(); }
  else if (icon === 'seven' || icon === 'q') { g.font = `900 ${150 * s}px Cap`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = icon === 'q' ? '#a855f7' : '#2563eb'; g.strokeText(icon === 'q' ? '?' : '7', 0, 6 * s); g.fillText(icon === 'q' ? '?' : '7', 0, 6 * s); }
  else if (icon === 'bulb') { g.fillStyle = '#fde047'; g.beginPath(); g.arc(0, -15 * s, 50 * s, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#9ca3af'; g.fillRect(-25 * s, 30 * s, 50 * s, 30 * s); g.strokeRect(-25 * s, 30 * s, 50 * s, 30 * s); }
  else if (icon === 'garlic') { g.rotate(-0.25); g.fillStyle = '#f59e0b'; g.beginPath(); g.roundRect(-90 * s, -30 * s, 180 * s, 60 * s, 26 * s); g.fill(); g.stroke(); g.fillStyle = '#fde68a'; g.beginPath(); g.roundRect(-75 * s, -18 * s, 150 * s, 30 * s, 14 * s); g.fill(); g.fillStyle = '#16a34a'; for (let i = 0; i < 9; i++) g.fillRect((-65 + i * 16) * s, (-12 + (i % 3) * 7) * s, 6 * s, 6 * s); }
  g.restore();
}
function thought(x, y, r, icon, lt, t0 = 0, tail = null) {
  if (lt < t0) return; const s = back(clamp((lt - t0) / 0.3)); ctx.save(); ctx.translate(x, y + Math.sin(lt * 2) * 6); ctx.scale(s, s);
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 9;
  const P = [[0, 0, 1], [-0.75, 0.15, 0.6], [0.75, 0.15, 0.6], [-0.4, -0.45, 0.6], [0.4, -0.45, 0.62], [-0.45, 0.5, 0.55], [0.45, 0.5, 0.55]];
  ctx.beginPath(); P.forEach(([a, b, k]) => { ctx.moveTo(a * r + k * r * 0.7, b * r); ctx.arc(a * r, b * r, k * r * 0.7, 0, 7); }); ctx.stroke(); ctx.beginPath(); P.forEach(([a, b, k]) => { ctx.moveTo(a * r + k * r * 0.7, b * r); ctx.arc(a * r, b * r, k * r * 0.7, 0, 7); }); ctx.fill();
  drawIcon(ctx, icon, r / 150); ctx.restore();
  if (tail) { ctx.save(); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; const [tx, ty] = tail; for (let i = 1; i <= 3; i++) { const k = i / 4; ctx.beginPath(); ctx.arc(lerp(x, tx, 0.55 + k * 0.4), lerp(y + r * 0.6, ty, 0.55 + k * 0.4), 18 - i * 4, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
}
function links(heads, bx, by, lt, col = 'rgba(168,85,247,0.85)') { ctx.save(); ctx.setLineDash([14, 14]); ctx.lineDashOffset = -lt * 80; ctx.strokeStyle = col; ctx.lineWidth = 7; heads.forEach(([x, y, z]) => { const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + bx) / 2, Math.min(sy, by) - 80, bx, by); ctx.stroke(); }); ctx.restore(); }
function sleepyGuy(o = {}) { const c = makeChar({ shirt: '#f9a8d4', pants: '#f9a8d4', hair: '#a16207', skin: '#e0ac69', expr: 'flat', spk: 'z', shoes: '#60a5fa', collar: '#fbcfe8', belt: '#f472b6', ...o }); const cap = box(0.9, 0.5, 0.9, lam('#f472b6')); cap.position.set(0.1, 1.42, -0.1); cap.rotation.z = -0.3; c.head.add(cap); const pom = box(0.3, 0.3, 0.3, lam('#ffffff'), false, 0.03); pom.position.set(0.55, 1.55, -0.1); c.head.add(pom); const gb = garlicBread(); gb.position.set(0, -1.3, 0.3); c.armR.add(gb); c.bread = gb; return c; }
function garlicBread(s = 1) { const g = new THREE.Group(); const b = box(1.2, 0.34, 0.5, lam('#f59e0b'), true, 0.03); g.add(b); const t = box(1.05, 0.06, 0.38, lam('#fde68a'), false, 0); t.position.y = 0.19; g.add(t); for (let i = 0; i < 6; i++) { const p = box(0.06, 0.03, 0.06, lam('#16a34a'), false, 0); p.position.set(-0.4 + i * 0.16, 0.23, (i % 2) * 0.1 - 0.05); g.add(p); } g.scale.setScalar(s); return g; }
function noodleStand(S, x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); const ct = box(5, 1.3, 1.4, lam('#b91c1c')); ct.position.y = 0.65; g.add(ct); const rf = box(5.6, 0.3, 2.4, lam('#fde047')); rf.position.set(0, 3.6, 0.2); g.add(rf); [-2.5, 2.5].forEach(px => { const p = box(0.16, 3.4, 0.16, lam('#7c2d12'), true, 0.03); p.position.set(px, 1.8, -0.4); g.add(p); }); const sg = labelBox(3.4, 0.8, 0.1, ['NOODLES'], '#b91c1c', '#fde047', 110); sg.position.set(0, 4.2, 1.0); g.add(sg); const pots = [-1.4, 0, 1.4].map(px => { const p = mesh(new THREE.CylinderGeometry(0.4, 0.35, 0.5, 10), lam('#9ca3af'), 0.03); p.position.set(px, 1.55, 0); g.add(p); return p; }); S.scene.add(g); return g; }
function chef(o = {}) { const c = makeChar({ shirt: '#ffffff', pants: '#111827', bald: true, skin: '#c68642', expr: 'shock', spk: null, ...o }); const hat = box(0.95, 0.8, 0.95, lam('#ffffff')); hat.position.y = 1.4; c.head.add(hat); return c; }
function tickets(x, y, lt, t0, n = 12) { if (lt < t0) return; ctx.save(); for (let i = 0; i < n; i++) { const k = ((lt - t0) * 0.9 + i / n) % 1; const a = i * 0.8; ctx.save(); ctx.translate(x + Math.cos(a) * k * 420, y - Math.sin(a) * k * 260 - k * 120); ctx.rotate(lt * 2 + i); ctx.globalAlpha = 1 - k; ctx.fillStyle = '#fef9c3'; ctx.strokeStyle = '#111'; ctx.lineWidth = 5; ctx.fillRect(-36, -50, 72, 100); ctx.strokeRect(-36, -50, 72, 100); ctx.fillStyle = '#b91c1c'; ctx.fillRect(-24, -30, 48, 8); ctx.fillRect(-24, -10, 36, 8); ctx.restore(); } ctx.restore(); }
function aptBlock(S) { sidewalk(S); town(S, { rows: [[-18, 7]], minF: 2, maxF: 3, seed: 15, spacing: 9 }); const b = box(10, 9, 5, lam('#fbcfe8')); b.position.set(0, 4.5, -4); S.scene.add(b); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const w = box(1.4, 1.4, 0.1, lam(r === 1 && c === 1 ? '#fde68a' : '#8fd3f7'), false, 0.05); w.position.set(-3 + c * 3, 3 + r * 2.4, -1.45); S.scene.add(w); } const d = makeDoor({ kind: 'dark', w: 1.6, h: 3.4, color: '#be185d' }); d.g.position.set(0, 0, -1.45); S.scene.add(d.g); const mat = labelBox(2.0, 0.5, 0.1, ['ZZZ'], '#f9a8d4', '#111', 100); mat.rotation.x = -Math.PI / 2; mat.position.set(0, 0.06, -0.4); S.scene.add(mat); [[-14, -10, 1.6], [12, -14, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 22, cz, s)); return { door: d }; }
function garlicBakery(S, k = 1) { const d = shopFront(S, 0, -1.5, '#fde68a', 'bakery', { door: '#b45309' }); d.open(0.8); const sg = labelBox(6, 1.1, 0.12, ['GARLIC BREAD'], '#b45309', '#fef3c7', 110); sg.position.set(0, 7.6, -1.4); sg.scale.setScalar(Math.max(0.01, k)); S.scene.add(sg); [-2, 2].forEach(x => { const gb = garlicBread(1.3); gb.position.set(x, 2.0, -1.2); S.scene.add(gb); }); return { sign: sg, door: d }; }

// ================= Episode 44: Snowmen demand summer =================
const tropTex = canvasTex(128, 128, (g) => { g.fillStyle = '#0ea5e9'; g.fillRect(0, 0, 128, 128); [[30, 30, '#f472b6'], [90, 50, '#facc15'], [50, 95, '#f97316'], [110, 110, '#f472b6']].forEach(([x, y, c]) => { g.fillStyle = c; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(x + Math.cos(i * 1.26) * 10, y + Math.sin(i * 1.26) * 10, 8, 5, i * 1.26, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }); g.fillStyle = '#16a34a'; g.beginPath(); g.ellipse(75, 15, 18, 6, 0.5, 0, 7); g.fill(); });
function snowman(o = {}) {
  const g = new THREE.Group(); const wm = lam('#f8fafc'); const cur = { e: o.expr || 'smile', open: false, acc: o.shades ? 'shades' : '' };
  const b1 = box(1.7, 1.5, 1.7, wm); b1.position.y = 0.75; g.add(b1); const b2 = box(1.3, 1.2, 1.3, wm); b2.position.y = 2.1; g.add(b2);
  if (o.shirt !== false) { const sh = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.0, 1.36), new THREE.MeshToonMaterial({ map: tropTex, gradientMap: grad })); sh.position.y = 2.1; addOutline(sh, 0.04); g.add(sh); }
  else { [1.85, 2.25].forEach(y => { const bt = box(0.16, 0.16, 0.06, lam('#111'), false, 0); bt.position.set(0, y, 0.67); g.add(bt); }); }
  const head = new THREE.Group(); head.position.y = 2.7; g.add(head);
  const fm = new THREE.MeshToonMaterial({ map: faceTex('#f8fafc', cur.e, cur.acc), gradientMap: grad });
  const hm = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.0, 1.0), [wm, wm, wm, wm, fm, wm]); hm.position.y = 0.5; hm.castShadow = true; addOutline(hm, 0.06); head.add(hm);
  const nose = box(0.16, 0.16, 0.6, lam('#f97316'), false, 0.03); nose.position.set(0, 0.48, 0.8); head.add(nose);
  if (o.hat) { const hb = box(1.1, 0.1, 1.1, lam('#111'), false, 0.03); hb.position.y = 1.05; head.add(hb); const ht = box(0.7, 0.7, 0.7, lam('#111')); ht.position.y = 1.45; head.add(ht); }
  if (o.sunhat) { const hb = box(1.6, 0.1, 1.6, lam('#fde68a'), false, 0.03); hb.position.y = 1.05; head.add(hb); const ht = box(0.8, 0.4, 0.8, lam('#fde68a')); ht.position.y = 1.25; head.add(ht); const band = box(0.84, 0.12, 0.84, lam('#ef4444'), false, 0.02); band.position.y = 1.15; head.add(band); }
  const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * 0.65, 2.3, 0); const st = box(1.2, 0.1, 0.1, lam('#78350f'), false, 0.02); st.position.x = s * 0.6; a.add(st); const tw = box(0.3, 0.08, 0.08, lam('#78350f'), false, 0.02); tw.position.set(s * 1.1, 0.12, 0); tw.rotation.z = s * 0.8; a.add(tw); g.add(a); return a; });
  if (o.scale) g.scale.setScalar(o.scale);
  const api = { g, head, arms, spk: o.spk || null,
    setExpr(e) { cur.e = e; fm.map = faceTex('#f8fafc', e, cur.acc, false, cur.open); fm.needsUpdate = true; },
    setMouth(op) { if (op === cur.open) return; cur.open = op; fm.map = faceTex('#f8fafc', cur.e, cur.acc, false, op); fm.needsUpdate = true; },
    hop(lt, i = 0, h = 0.4) { const b = Math.abs(Math.sin(lt * 6 + i)); g.position.y = (o.baseY || 0) + b * h; g.scale.y = (o.scale || 1) * (b < 0.15 ? 0.9 : 1); },
    wave(lt, side = 1) { arms[side].rotation.z = (side ? 1 : -1) * (0.8 + Math.sin(lt * 10) * 0.4); } };
  CHARS.push(api); return api;
}
function iceCube(o = {}) { const g = new THREE.Group(); const cur = { e: 'smile', open: false }; const fm = new THREE.MeshToonMaterial({ map: faceTex('#bae6fd', 'smile', 'shades'), gradientMap: grad }); const im = lam('#bae6fd', { transparent: true, opacity: 0.9 }); const c = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), [im, im, im, im, fm, im]); c.position.y = 0.45; addOutline(c, 0.05); g.add(c); const hl = box(0.15, 0.4, 0.02, lam('#ffffff'), false, 0); hl.position.set(-0.3, 0.6, 0.46); g.add(hl);
  const api = { g, spk: o.spk || null, head: { rotation: {} }, setExpr(e) { cur.e = e; fm.map = faceTex('#bae6fd', e, 'shades', false, cur.open); fm.needsUpdate = true; }, setMouth(op) { if (op === cur.open) return; cur.open = op; fm.map = faceTex('#bae6fd', cur.e, 'shades', false, op); fm.needsUpdate = true; } }; CHARS.push(api); return api; }
function snowTown(S, o = {}) { S.scene.background.set('#cbd5e1'); S.scene.fog.color.set('#cbd5e1'); const gnd = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), lam('#f1f5f9')); gnd.rotation.x = -Math.PI / 2; gnd.receiveShadow = true; S.scene.add(gnd);
  const hs = town(S, { rows: [[-4, 7], [-16, 7]], minF: 1, maxF: 2, seed: o.seed || 6, spacing: 9 }); hs.forEach(h => { const c = box(5.4, 0.5, 5.4, lam('#ffffff'), false, 0.05); c.position.y = h.top + 0.3; h.g.add(c); });
  [-13.5, 4.5, 13.5].forEach(x => { const t = tree(S, x, -0.8, 0.7); const sc = box(3.0, 0.4, 3.0, lam('#ffffff'), false, 0.04); sc.position.y = 4.3; t.add(sc); }); return hs; }
function snowfall(lt, n = 60, k = 1) { ctx.save(); ctx.fillStyle = '#ffffff'; for (let i = 0; i < n; i++) { const x = (i * 197 + Math.sin(lt + i) * 40) % W; const y = ((lt * (90 + (i % 5) * 30) * k + i * 131) % (H + 100)) - 50; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(x, y, 5 + (i % 4) * 3, 0, 7); ctx.fill(); } ctx.restore(); }
function heatRays(lt) { ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.8, 200, 220 + Math.sin(lt * 3) * 10, 0, 7); ctx.fill(); ctx.restore(); }
function protestSign(txt, col = '#fde047') { const g = new THREE.Group(); const st = box(0.12, 2.2, 0.12, lam('#78350f'), false, 0.02); st.position.y = 1.1; g.add(st); const b = labelBox(1.8, 1.0, 0.08, txt, col, '#dc2626', 80); b.position.y = 2.6; g.add(b); return g; }
function suitcase(col = '#dc2626') { const g = new THREE.Group(); const b = box(1.2, 0.9, 0.5, lam(col)); g.add(b); const h = box(0.4, 0.12, 0.12, lam('#111'), false, 0.02); h.position.y = 0.52; g.add(h); const st = labelBox(0.5, 0.35, 0.02, ['SUN'], '#facc15', '#111', 100); st.position.set(0.2, 0, 0.27); g.add(st); return g; }
function fridge(s = 1, open = 0) { const g = new THREE.Group(); const b = box(1.4, 2.6, 1.2, lam('#e5e7eb')); b.position.y = 1.3; g.add(b); const dr = new THREE.Group(); dr.position.set(-0.7, 0, 0.62); g.add(dr); const dp = box(1.4, 2.6, 0.1, lam('#f8fafc')); dp.position.set(0.7, 1.3, 0); dr.add(dp); const hd = box(0.1, 0.8, 0.1, lam('#9ca3af'), false, 0.02); hd.position.set(1.25, 1.6, 0.08); dr.add(hd); dr.rotation.y = -open; g.scale.setScalar(s); g.door = dr; return g; }
function agency(S) { room(S, 14, 12, 6.5, '#fef9c3', '#0e7490', { light: 22 }); const p1 = labelBox(2.4, 3.0, 0.08, ['BEACH', 'TRIPS'], '#0ea5e9', '#fde047', 100); p1.position.set(-3.8, 3.6, -5.85); S.scene.add(p1); const p2 = labelBox(2.4, 3.0, 0.08, ['ICE', 'TRAY', 'CLASS'], '#e0f2fe', '#1d4ed8', 90); p2.position.set(3.8, 3.6, -5.85); S.scene.add(p2); const dk = box(4.2, 1.4, 1.6, lam('#0e7490')); dk.position.set(0, 0.8, -2.6); S.scene.add(dk); const sg = labelBox(4, 0.8, 0.08, ['TRAVEL AGENT'], '#0e7490', '#ffffff', 100); sg.position.set(0, 5.6, -5.85); S.scene.add(sg); }
function travelAgent(o = {}) { return makeChar({ shirt: '#fde68a', jacket: '#0e7490', pants: '#164e63', hair: '#7c2d12', long: true, lashes: true, skin: '#f1c27d', expr: 'smile', spk: 'a', ...o }); }
function lifeguard(o = {}) { const c = makeChar({ shirt: '#ef4444', pants: '#facc15', hair: '#fde68a', skin: '#c68642', expr: 'flat', spk: 'l', sleeves: 'short', acc: 'shades', ...o }); const wh = box(0.1, 0.1, 0.1, lam('#facc15'), false, 0.02); wh.position.set(0, 2.0, 0.36); c.g.add(wh); return c; }
function album(lt, page, t0 = 0) {
  const s = back(clamp((lt - t0) / 0.3)); if (s <= 0) return; ctx.save(); ctx.translate(W / 2, 800); ctx.scale(s, s); ctx.rotate(-0.03);
  ctx.fillStyle = '#7c2d12'; ctx.strokeStyle = '#111'; ctx.lineWidth = 12; ctx.beginPath(); ctx.roundRect(-470, -380, 940, 760, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fef3c7'; ctx.fillRect(-440, -350, 430, 700); ctx.fillRect(10, -350, 430, 700);
  const photo = (x, y, kind, cap) => { ctx.save(); ctx.translate(x, y); ctx.rotate((x > 0 ? 1 : -1) * 0.05); ctx.fillStyle = '#fff'; ctx.fillRect(-170, -150, 340, 300); ctx.strokeRect(-170, -150, 340, 300); ctx.fillStyle = '#38bdf8'; ctx.fillRect(-150, -130, 300, 200); ctx.fillStyle = '#fde68a'; ctx.fillRect(-150, 20, 300, 50);
    if (kind === 'arrive') { ctx.fillStyle = '#f8fafc'; ctx.fillRect(-30, -40, 60, 60); ctx.fillRect(-24, -86, 48, 48); ctx.fillStyle = '#f97316'; ctx.fillRect(18, -66, 26, 8); ctx.fillStyle = '#111'; ctx.fillRect(-18, -72, 36, 10); }
    if (kind === 'melt') { ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.ellipse(0, 30, 80, 18, 0, 0, 7); ctx.fill(); ctx.fillRect(-18, -10, 36, 30); ctx.fillStyle = '#f97316'; ctx.fillRect(14, 8, 24, 7); }
    if (kind === 'puddle') { ctx.fillStyle = '#7dd3fc'; ctx.beginPath(); ctx.ellipse(0, 40, 110, 22, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.stroke(); ctx.fillStyle = '#111'; ctx.fillRect(-40, 28, 30, 12); ctx.fillRect(10, 28, 30, 12); ctx.fillStyle = '#f97316'; ctx.fillRect(48, 34, 30, 8); }
    ctx.fillStyle = '#111'; ctx.font = '900 40px Cap'; ctx.textAlign = 'center'; ctx.fillText(cap, 0, 125); ctx.restore(); };
  if (page === 0) { photo(-225, -150, 'arrive', 'DAY 1, 9:00'); photo(225, -150, 'melt', '9:03'); }
  else { photo(-225, -150, 'melt', '9:04'); photo(225, -150, 'puddle', 'ME. 9:06'); }
  ctx.fillStyle = '#7c2d12'; ctx.font = '900 54px Cap'; ctx.textAlign = 'center'; ctx.fillText(page === 0 ? 'MY BEACH TRIP' : 'BEST DAY EVER', 0, 250); ctx.restore();
}

// ================= Episode 43: Shopping carts race =================
function makeCart(o = {}) {
  const g = new THREE.Group(); const fr = lam('#cbd5e1'), dk = lam('#94a3b8');
  const base = box(1.6, 0.1, 2.4, fr, true, 0.03); base.position.y = 1.0; g.add(base);
  [[-0.78, 0], [0.78, 0]].forEach(([x]) => { const s = box(0.06, 1.0, 2.4, fr, false, 0.02); s.position.set(x, 1.5, 0); g.add(s); for (let k = 0; k < 4; k++) { const b = box(0.04, 1.0, 0.04, dk, false, 0); b.position.set(x, 1.5, -1.0 + k * 0.66); g.add(b); } });
  const back = box(1.6, 1.0, 0.06, fr, false, 0.02); back.position.set(0, 1.5, -1.18); g.add(back);
  const frontM = o.face ? new THREE.MeshToonMaterial({ map: faceTex('#e2e8f0', o.expr || 'smug'), gradientMap: grad }) : fr;
  const front = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.0, 0.08), [fr, fr, fr, fr, frontM, fr]); front.position.set(0, 1.5, 1.2); addOutline(front, 0.03); g.add(front);
  [0.0, 0.4].forEach(y => { const r = box(1.62, 0.05, 2.42, dk, false, 0); r.position.y = 1.2 + y; g.add(r); });
  const hd = box(1.8, 0.16, 0.16, lam(o.handle || '#dc2626'), true, 0.03); hd.position.set(0, 2.2, -1.5); g.add(hd); [-0.8, 0.8].forEach(x => { const a = box(0.06, 0.06, 0.4, fr, false, 0.02); a.position.set(x, 2.1, -1.32); a.rotation.x = 0.6; g.add(a); });
  const legs = [[-0.6, -0.9], [0.6, -0.9], [-0.6, 0.9], [0.6, 0.9]].map(([x, z]) => { const l = box(0.06, 0.8, 0.06, dk, false, 0.02); l.position.set(x, 0.55, z); g.add(l); const w = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.1, 10), lam('#111'), 0.02); w.rotation.z = Math.PI / 2; w.position.set(x, 0.16, z); g.add(w); return w; });
  if (o.num) { const n = labelBox(0.9, 0.7, 0.04, [String(o.num)], '#ffffff', '#dc2626', 160); n.position.set(0.83, 1.5, 0); n.rotation.y = Math.PI / 2; g.add(n); const n2 = n.clone(); n2.position.x = -0.83; n2.rotation.y = -Math.PI / 2; g.add(n2); }
  if (o.stripe) { const s = box(1.62, 0.12, 2.42, lam(o.stripe), false, 0); s.position.y = 1.9; g.add(s); }
  if (o.scale) g.scale.setScalar(o.scale);
  const cur = { e: o.expr || 'smug', open: false };
  const api = { g, wheels: legs, spk: o.spk || null, head: { rotation: {} },
    setExpr(e) { if (!o.face) return; cur.e = e; frontM.map = faceTex('#e2e8f0', e, '', false, cur.open); frontM.needsUpdate = true; },
    setMouth(op) { if (!o.face || op === cur.open) return; cur.open = op; frontM.map = faceTex('#e2e8f0', cur.e, '', false, op); frontM.needsUpdate = true; },
    roll(lt, sp = 1) { legs.forEach((w, i) => w.rotation.x = lt * 20 * sp); if (o.wobble) legs[3].rotation.y = Math.sin(lt * 30) * 0.4; } };
  if (o.face) CHARS.push(api); return api;
}
function exhaust(pts, lt, k = 1) { steam2(pts, lt, k, '#e5e7eb'); }
function checkered(lt, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(lt * 10) * 0.3); ctx.scale(s, s); ctx.fillStyle = '#7c2d12'; ctx.fillRect(-6, -10, 12, 260); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = (i + j) % 2 ? '#111' : '#fff'; const w = Math.sin(lt * 12 + i * 0.6) * 6; ctx.fillRect(6 + i * 30, -10 + j * 30 + w, 30, 30); } ctx.strokeStyle = '#111'; ctx.lineWidth = 5; ctx.strokeRect(6, -10, 180, 120); ctx.restore(); }
function bike(S) { const g = new THREE.Group(); const fm = lam('#16a34a'); const t1 = box(0.12, 0.12, 2.0, fm, true, 0.03); t1.position.set(0, 1.3, 0); g.add(t1); const t2 = box(0.12, 1.1, 0.12, fm, true, 0.03); t2.position.set(0, 0.9, -0.4); t2.rotation.x = 0.3; g.add(t2); const st = box(0.12, 0.9, 0.12, fm, true, 0.03); st.position.set(0, 1.4, 0.95); g.add(st); const hb = box(0.9, 0.1, 0.1, lam('#111'), false, 0.02); hb.position.set(0, 1.85, 0.95); g.add(hb); const seatB = box(0.3, 0.12, 0.5, lam('#111'), false, 0.02); seatB.position.set(0, 1.55, -0.6); g.add(seatB);
  const ws = [-1, 1].map(s => { const w = mesh(new THREE.TorusGeometry(0.6, 0.08, 6, 20), lam('#111'), 0.02); w.rotation.y = Math.PI / 2; w.position.set(0, 0.65, s * 1.0); g.add(w); const sp = box(0.04, 1.1, 0.04, lam('#9ca3af'), false, 0); w.add(sp); return w; }); S.scene.add(g); return { g, ws, tick(lt) { ws.forEach(w => w.rotation.x = lt * 14); } }; }
function cyclist(o = {}) { const c = makeChar({ shirt: '#facc15', pants: '#111827', helmet: '#dc2626', skin: '#f1c27d', expr: 'angry', spk: 'y', sleeves: 'short', ...o }); const lg = labelBox(0.6, 0.4, 0.04, ['PRO'], '#111', '#facc15', 120); lg.position.set(0, 1.95, 0.36); c.g.add(lg); return c; }
function cashier(o = {}) { const c = makeChar({ shirt: '#16a34a', pants: '#14532d', hair: '#111', long: true, lashes: true, skin: '#8d5a3b', expr: 'smile', spk: 'a', collar: '#bbf7d0', ...o }); const vest = box(1.24, 1.0, 0.06, lam('#dc2626'), false, 0.03); vest.position.set(0, 1.8, 0.35); c.g.add(vest); const nt = box(0.36, 0.2, 0.04, lam('#ffffff'), false, 0.02); nt.position.set(0.3, 2.1, 0.39); c.g.add(nt); return c; }
const PRODUCTS = ['#ef4444', '#f59e0b', '#3b82f6', '#22c55e', '#a855f7', '#ec4899', '#facc15', '#14b8a6'];
function shelf(S, x, z, len = 8, rot = 0, seed = 1) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; const r = rng(seed); const b = box(len, 4.2, 1.2, lam('#e5e7eb')); b.position.y = 2.1; g.add(b); for (let k = 0; k < 3; k++) { const s = box(len, 0.1, 1.5, lam('#94a3b8'), false, 0.02); s.position.set(0, 1.0 + k * 1.2, 0); g.add(s); for (let i = 0; i < len / 0.7; i++) { const p = box(0.55, 0.8, 0.4, lam(PRODUCTS[Math.floor(r() * 8)]), false, 0.02); p.position.set(-len / 2 + 0.4 + i * 0.7, 1.45 + k * 1.2, 0.6); g.add(p); const p2 = p.clone(); p2.position.z = -0.6; g.add(p2); } } S.scene.add(g); return g; }
function market(S) {
  room(S, 30, 26, 8, '#fef3c7', '#e7e5e4', { light: 30, ceil: '#f8fafc' }); const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 26), new THREE.MeshToonMaterial({ map: (() => { const t = canvasTex(256, 256, (g) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#e7e5e4' : '#f5f5f4'; g.fillRect(i * 64, j * 64, 64, 64); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(8, 7); return t; })(), gradientMap: grad })); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.11; fl.receiveShadow = true; S.scene.add(fl);
  [-9, -3, 3, 9].forEach((x, i) => shelf(S, x, -4, 12, Math.PI / 2, i + 2));
  [-6, 0, 6].forEach((x, i) => { const sg = labelBox(2.6, 0.9, 0.1, ['AISLE ' + (i + 4)], '#1d4ed8', '#ffffff', 90); sg.position.set(x, 6.6, -4); S.scene.add(sg); });
  const ban = labelBox(9, 1.4, 0.12, ['GRAND PRIX'], '#dc2626', '#ffffff', 110); ban.position.set(0, 6.8, -12.8); S.scene.add(ban);
  for (let i = 0; i < 6; i++) { const c = box(1.0, 0.5, 0.2, lam(i % 2 ? '#dc2626' : '#ffffff'), false, 0.02); c.position.set(-12 + i * 1.0, 0.36, 7.5); S.scene.add(c); }
}
function checkoutSet(S) { market(S); [-6, 0, 6].forEach((x, i) => { const c = box(1.4, 1.3, 4.0, lam('#334155')); c.position.set(x, 0.75, 5); S.scene.add(c); const bl = box(1.2, 0.1, 3.0, lam('#111'), false, 0); bl.position.set(x, 1.45, 5); S.scene.add(bl); const lt = box(0.2, 2, 0.2, lam('#9ca3af'), false, 0.02); lt.position.set(x - 0.5, 2.4, 6.8); S.scene.add(lt); const n = labelBox(0.7, 0.7, 0.1, [String(i + 1)], '#facc15', '#111', 140); n.position.set(x - 0.5, 3.6, 6.8); S.scene.add(n); }); }
function trophy(o = {}) { const g = new THREE.Group(); const gm = lam('#facc15', { emissive: '#4a3500' }); const base = box(1.2, 0.5, 1.2, lam('#7c2d12')); base.position.y = 0.25; g.add(base); const st = mesh(new THREE.CylinderGeometry(0.15, 0.25, 0.6, 10), gm, 0.03); st.position.y = 0.8; g.add(st); const cup = mesh(new THREE.CylinderGeometry(0.8, 0.45, 1.2, 14), gm, 0.05); cup.position.y = 1.7; g.add(cup); [-1, 1].forEach(s => { const h = mesh(new THREE.TorusGeometry(0.32, 0.08, 6, 12, Math.PI), gm, 0.02); h.position.set(s * 0.85, 1.8, 0); h.rotation.z = s * -Math.PI / 2; g.add(h); }); const lidG = new THREE.Group(); lidG.position.set(0, 2.3, -0.8); g.add(lidG); const lid = mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.12, 14), gm, 0.03); lid.position.set(0, 0, 0.8); lidG.add(lid); const kb = mesh(new THREE.SphereGeometry(0.15, 8, 6), gm, 0.02); kb.position.set(0, 0.15, 0.8); lidG.add(kb);
  const coin = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.06, 16), lam('#fde047', { emissive: '#6b5300' }), 0.02); coin.rotation.x = Math.PI / 2; coin.position.set(0, 2.2, 0); coin.visible = false; g.add(coin); g.scale.setScalar(o.s || 1); return { g, lidG, coin }; }
function podiumBlocks(S) { [[0, 1.6, '1', '#facc15'], [-2.6, 1.0, '2', '#d1d5db'], [2.6, 0.6, '3', '#d97706']].forEach(([x, h, n, c]) => { const b = box(2.4, h, 2.4, lam(c)); b.position.set(x, h / 2, -2); S.scene.add(b); const l = labelBox(0.8, 0.8, 0.05, [n], c, '#111', 150); l.position.set(x, h / 2, -0.78); S.scene.add(l); }); }

// ================= Episode 41: Socks disappear into another dimension =================
const stripeCache = {};
function stripeTex(a, b) { const k = a + b; if (stripeCache[k]) return stripeCache[k]; const t = canvasTex(64, 128, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(0, i * 16, 64, 16); } }); stripeCache[k] = t; return t; }
function makeSock(o = {}) {
  const g = new THREE.Group(); const sm = new THREE.MeshToonMaterial({ map: stripeTex(o.a || '#3b82f6', o.b || '#ffffff'), gradientMap: grad }); const cur = { e: o.expr || 'smile', open: false };
  const fm = o.face ? new THREE.MeshToonMaterial({ map: faceTex(o.a || '#3b82f6', cur.e), gradientMap: grad }) : sm;
  const leg = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.4, 1.0), [sm, sm, sm, sm, sm, sm]); leg.position.y = 2.0; leg.castShadow = true; addOutline(leg, 0.05); g.add(leg);
  const faceP = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), fm); faceP.position.set(0, 2.5, 0.51); if (o.face) g.add(faceP);
  const foot = box(1.1, 0.8, 1.9, sm); foot.position.set(0, 0.4, 0.45); g.add(foot); const toe = box(1.12, 0.82, 0.4, lam(o.b || '#ffffff'), false, 0.04); toe.position.set(0, 0.4, 1.25); g.add(toe); const heel = box(1.12, 0.6, 0.3, lam(o.b || '#ffffff'), false, 0.03); heel.position.set(0, 0.5, -0.4); g.add(heel);
  const cuff = box(1.2, 0.35, 1.1, lam(o.b || '#ffffff'), false, 0.04); cuff.position.y = 3.25; g.add(cuff);
  if (o.crown) { const cr = new THREE.Group(); const cb = box(1.0, 0.3, 0.9, lam('#facc15'), false, 0.04); cr.add(cb); [-0.35, 0, 0.35].forEach(x => { const p = box(0.18, 0.35, 0.18, lam('#facc15'), false, 0.03); p.position.set(x, 0.3, 0.3); cr.add(p); }); const gem = box(0.16, 0.16, 0.05, lam('#dc2626'), false, 0.02); gem.position.set(0, 0.05, 0.47); cr.add(gem); cr.position.y = 3.6; g.add(cr); }
  if (o.cape) { const cp = box(1.5, 2.2, 0.12, lam('#d1d5db')); cp.position.set(0, 2.0, -0.6); g.add(cp); for (let i = 0; i < 6; i++) { const f = box(0.25, 0.25, 0.15, lam('#e5e7eb'), false, 0.02); f.position.set(-0.6 + i * 0.24, 0.95, -0.62); g.add(f); } }
  const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * 0.6, 2.4, 0); const ab = box(0.2, 0.9, 0.2, lam(o.a || '#3b82f6'), false, 0.025); ab.position.y = -0.45; a.add(ab); a.rotation.z = s * 0.5; g.add(a); return a; });
  if (o.scepter) { const sc = new THREE.Group(); const st = box(0.1, 1.6, 0.1, lam('#facc15'), false, 0.02); st.position.y = 0.4; sc.add(st); const bl = mesh(new THREE.SphereGeometry(0.2, 8, 6), lam('#a855f7', { emissive: '#3b0764' }), 0.02); bl.position.y = 1.25; sc.add(bl); sc.position.y = -0.9; arms[1].add(sc); }
  if (o.scale) g.scale.setScalar(o.scale);
  const api = { g, arms, spk: o.spk || null, head: { rotation: {} },
    setExpr(e) { if (!o.face) return; cur.e = e; fm.map = faceTex(o.a || '#3b82f6', e, '', false, cur.open); fm.needsUpdate = true; },
    setMouth(op) { if (!o.face || op === cur.open) return; cur.open = op; fm.map = faceTex(o.a || '#3b82f6', cur.e, '', false, op); fm.needsUpdate = true; },
    hop(lt, i = 0, h = 0.3) { g.position.y = (o.baseY || 0) + Math.abs(Math.sin(lt * 6 + i)) * h; g.rotation.z = Math.sin(lt * 6 + i) * 0.08; } };
  if (o.face) CHARS.push(api); return api;
}
function swirl(x, y, r, lt, a = 1) { ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; for (let i = 0; i < 5; i++) { ctx.rotate(lt * 2 + i * 1.256); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, 'rgba(250,232,255,0.95)'); g.addColorStop(0.5, 'rgba(168,85,247,0.7)'); g.addColorStop(1, 'rgba(76,29,149,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.35, 0, 0, 7); ctx.fill(); } ctx.globalAlpha = a * 0.9; ctx.strokeStyle = '#f0abfc'; ctx.lineWidth = 8; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(0, 0, r * (0.3 + i * 0.25), lt * 3 + i, lt * 3 + i + 3.5); ctx.stroke(); } ctx.restore(); }
function sockFly(x0, y0, x1, y1, lt, t0, dur = 0.8, col = '#3b82f6') { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; const x = lerp(x0, x1, k), y = lerp(y0, y1, k) - Math.sin(k * Math.PI) * 120; ctx.save(); ctx.translate(x, y); ctx.rotate(k * 8); ctx.scale(1 - k * 0.8, 1 - k * 0.8); ctx.fillStyle = col; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-20, -50); ctx.lineTo(20, -50); ctx.lineTo(20, 20); ctx.lineTo(55, 20); ctx.lineTo(55, 50); ctx.lineTo(-20, 50); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function washer(s = 1, o = {}) { const g = new THREE.Group(); const b = box(2.2, 2.6, 2.0, lam('#f8fafc')); b.position.y = 1.3; g.add(b); const panel = box(2.2, 0.5, 0.1, lam('#cbd5e1'), false, 0.03); panel.position.set(0, 2.4, 1.02); g.add(panel); [-0.6, 0.6].forEach(x => { const k = box(0.2, 0.2, 0.1, lam('#475569'), false, 0.02); k.position.set(x, 2.4, 1.1); g.add(k); });
  const dr = mesh(new THREE.TorusGeometry(0.7, 0.12, 8, 24), lam('#94a3b8'), 0.03); dr.position.set(0, 1.2, 1.02); g.add(dr); const gl = new THREE.Mesh(new THREE.CircleGeometry(0.62, 24), new THREE.MeshBasicMaterial({ color: o.glow ? '#c084fc' : '#7dd3fc' })); gl.position.set(0, 1.2, 1.01); g.add(gl); g.scale.setScalar(s); g.glass = gl; return g; }
function laundry(S) { room(S, 14, 11, 6.5, '#e9d5ff', '#94a3b8', { light: 18 }); const pl = new THREE.PointLight(0xc084fc, 16, 18, 1.4); pl.position.set(0, 2, -2); S.scene.add(pl); const ws = [-4.4, -1.6, 1.2, 4.0].map(x => { const w = washer(1, { glow: true }); w.position.set(x, 0.1, -4.4); S.scene.add(w); return w; }); const bk = box(1.6, 1.0, 1.2, lam('#a16207')); bk.position.set(-5.8, 0.6, -1.0); S.scene.add(bk); const sg = labelBox(3.2, 0.8, 0.08, ['LAUNDRY'], '#7c3aed', '#ffffff', 110); sg.position.set(0, 5.2, -5.35); S.scene.add(sg); return { pl, ws, tick(lt) { pl.intensity = 12 + Math.sin(lt * 4) * 6; } }; }
function granny(o = {}) { const c = makeChar({ shirt: '#f9a8d4', pants: '#831843', hair: '#e5e7eb', long: true, lashes: true, skin: '#f1c27d', acc: 'glasses', expr: 'shock', spk: 'g', bun: true, ...o }); const bs = box(1.4, 0.8, 1.0, lam('#a16207'), false, 0.04); bs.position.set(0, -1.3, 0.5); c.armR.add(bs); c.armR.rotation.x = -1.2; return c; }
function detective(o = {}) { const c = makeChar({ shirt: '#f8fafc', jacket: '#a16207', pants: '#57534e', coat: '#a16207', cap: '#57534e', skin: '#c68642', expr: 'flat', spk: 'e', tie: '#111', ...o }); const mg = new THREE.Group(); const rim = mesh(new THREE.TorusGeometry(0.3, 0.05, 6, 16), lam('#111'), 0.01); mg.add(rim); const gl = new THREE.Mesh(new THREE.CircleGeometry(0.28, 16), new THREE.MeshBasicMaterial({ color: '#bae6fd', transparent: true, opacity: 0.6 })); mg.add(gl); const hd = box(0.08, 0.5, 0.08, lam('#78350f'), false, 0.02); hd.position.y = -0.5; mg.add(hd); mg.position.set(0, -1.6, 0.4); c.armR.add(mg); c.mag = mg; return c; }
function scientist(o = {}) { return makeChar({ shirt: '#e0e7ff', jacket: '#f8fafc', pants: '#334155', hair: '#111', long: true, lashes: true, skin: '#8d5a3b', acc: 'glasses', expr: 'smile', spk: 's', bun: true, ...o }); }
function lintBall(s = 1, face = true) { const g = new THREE.Group(); const fm = new THREE.MeshToonMaterial({ map: faceTex('#d1d5db', 'smile'), gradientMap: grad }); const gm = lam('#d1d5db'); const b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), [gm, gm, gm, gm, face ? fm : gm, gm]); addOutline(b, 0.04); g.add(b); const arm = box(0.12, 0.5, 0.12, gm, false, 0.02); arm.position.set(0.45, 0.2, 0); g.add(arm); g.arm = arm; g.scale.setScalar(s); return g; }
function lintTrail(S, pts) { pts.forEach(([x, z], i) => { const l = box(0.25, 0.08, 0.25, lam('#9ca3af'), false, 0); l.position.set(x, 0.05, z); l.rotation.y = i; S.scene.add(l); }); }
function lab(S) { room(S, 16, 13, 7.5, '#f1f5f9', '#cbd5e1', { light: 22 }); const big = washer(2.2, { glow: true }); big.position.set(0, 0.1, -4.2); S.scene.add(big); [-5.5, 5.5].forEach(x => { const c = box(2.4, 1.2, 1.2, lam('#475569')); c.position.set(x, 0.7, -4.6); S.scene.add(c); for (let i = 0; i < 4; i++) { const k = box(0.2, 0.08, 0.2, new THREE.MeshBasicMaterial({ color: ['#22c55e', '#ef4444', '#facc15', '#38bdf8'][i] }), false, 0); k.position.set(x - 0.6 + i * 0.4, 1.35, -4.2); S.scene.add(k); } }); const sg = labelBox(4, 0.8, 0.08, ['SOCK LAB'], '#1d4ed8', '#ffffff', 110); sg.position.set(0, 6.6, -6.35); S.scene.add(sg); return { big }; }
function sockWorld(S) { S.scene.background.set('#3b0764'); S.scene.fog.color.set('#3b0764'); S.scene.fog.near = 40; S.scene.fog.far = 140; const gnd = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), lam('#c084fc')); gnd.rotation.x = -Math.PI / 2; S.scene.add(gnd);
  const r = rng(8); for (let i = 0; i < 14; i++) { const s = makeSock({ a: PRODUCTS[i % 8], b: '#ffffff', scale: 1.6 + r() * 1.6 }); s.g.position.set((r() - 0.5) * 50, 0, -10 - r() * 30); s.g.rotation.y = r() * 6; S.scene.add(s.g); }
  for (let i = 0; i < 30; i++) { const st = box(0.2, 0.2, 0.2, new THREE.MeshBasicMaterial({ color: '#fde68a' }), false, 0); st.position.set((r() - 0.5) * 80, 10 + r() * 20, -30 - r() * 30); S.scene.add(st); }
  const pal = box(8, 6, 4, lam('#7c3aed')); pal.position.set(0, 3, -14); S.scene.add(pal); [-3.6, 3.6].forEach(x => { const t = box(1.6, 9, 1.6, lam('#6d28d9')); t.position.set(x, 4.5, -13); S.scene.add(t); const tp = mesh(new THREE.ConeGeometry(1.3, 2, 4), lam('#facc15'), 0.05); tp.position.set(x, 10, -13); tp.rotation.y = Math.PI / 4; S.scene.add(tp); }); const ban = labelBox(5, 1, 0.1, ['SOCK KINGDOM'], '#facc15', '#7c3aed', 100); ban.position.set(0, 6.6, -11.9); S.scene.add(ban); }
function slipper(o = {}) { const g = new THREE.Group(); const b = box(1.2, 0.5, 2.2, lam('#f9a8d4')); b.position.y = 0.25; g.add(b); const top = box(1.24, 0.4, 1.0, lam('#f472b6')); top.position.set(0, 0.6, 0.5); g.add(top); const pom = mesh(new THREE.SphereGeometry(0.3, 8, 6), lam('#ffffff'), 0.03); pom.position.set(0, 0.85, 0.7); g.add(pom); const fm = new THREE.MeshToonMaterial({ map: faceTex('#f472b6', o.expr || 'smile', '', true), gradientMap: grad }); const fp = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.36), fm); fp.position.set(0, 0.6, 1.01); g.add(fp);
  const cr = new THREE.Group(); const cb = box(0.7, 0.22, 0.6, lam('#facc15'), false, 0.03); cr.add(cb); [-0.25, 0, 0.25].forEach(x => { const p = box(0.12, 0.25, 0.12, lam('#facc15'), false, 0.02); p.position.set(x, 0.22, 0.2); cr.add(p); }); cr.position.set(0, 1.0, 0.3); g.add(cr); g.crown = cr; if (o.scale) g.scale.setScalar(o.scale); return g; }
function shoe(col) { const g = new THREE.Group(); const b = box(1.0, 0.6, 1.9, lam(col)); b.position.y = 0.3; g.add(b); const s = box(1.04, 0.15, 1.95, lam('#f8fafc'), false, 0.02); s.position.y = 0.06; g.add(s); return g; }
function bigX(x, y, lt, t0) { if (lt < t0) return; const s = back(clamp((lt - t0) / 0.25)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.strokeStyle = '#111'; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(-90, -90); ctx.lineTo(90, 90); ctx.moveTo(90, -90); ctx.lineTo(-90, 90); ctx.stroke(); ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 28; ctx.stroke(); ctx.restore(); }
