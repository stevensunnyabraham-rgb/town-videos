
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
// ---------- shots ----------
const SHOTS = {
  townDoors(S) {
    const ds = doorStreet(S); const ps = peds(S, 4, 1, -12);
    const T = [0.15, 0.45, 0.75, 1.05, 1.35];
    post = (lt) => { ds.forEach((d, i) => { if (lt > T[i] && lt < T[i] + 0.3) star(...proj([-14, -7, 0, 7, 14][i], 2, -1.3).slice(0, 2), 70, 1); }); };
    return (lt, d) => { ds.forEach((dd, i) => dd.open(swing(lt, T[i]) * (0.85 + 0.1 * Math.sin(lt * 3 + i)))); walkPeds(ps, lt, 1.3);
      const p = easeOut(clamp(lt / d)); look(lerp(-3, 0, p), lerp(7.5, 5.0, p), lerp(36, 25, p), 0, lerp(4.5, 3.4, p), -1.5); };
  },
  doorPush(S) {
    const ds = doorStreet(S); ds.forEach((d, i) => d.open(i === 2 ? 0 : 0.9));
    const f = folk(3, { expr: 'neutral' }); f.g.position.set(2.0, 0, 0.3); f.g.rotation.y = -0.5; S.scene.add(f.g);
    const T = 0.35;
    post = (lt) => { flakes(lt, T, 60, '#ffffff', ...proj(0, 2.2, -1.4).slice(0, 2)); if (lt > T && lt < T + 0.15) impactFlash(lt, T); };
    return (lt, d) => { ds[2].open(swing(lt, T, 0.25)); const k = clamp((lt - T) / 0.4); f.setExpr(lt > T ? 'shock' : 'neutral'); f.g.rotation.x = -0.25 * k + Math.sin(lt * 20) * 0.03 * k; f.armL.rotation.z = -2.4 * k; f.armR.rotation.x = -2.2 * k; f.g.position.x = 2.0 + k * 0.6;
      const p = easeOut(clamp(lt / 1.2)); look(lerp(0.5, 0.2, p), lerp(3.8, 2.8, p), lerp(15, 6.8, p), 0.3, 2.3, -1.5, lt > T && lt < T + 0.4 ? 0.08 : 0, lt); };
  },
  walkThrough(S) {
    const ds = doorStreet(S, { kinds: ['beach', 'space', 'jungle', 'snow', 'lava'] }); ds[1].open(0.0); ds[3].open(0);
    const a = folk(0, { expr: 'smile' }); S.scene.add(a.g);
    const T1 = 0.75, T2 = 0.95;
    post = (lt) => { if (lt > T2 && lt < T2 + 0.5) sparks(...proj(7, 2.4, -0.6).slice(0, 2), lt, T2, 0.5); if (lt > T1 - 0.1 && lt < T1 + 0.3) star(...proj(-7, 2.5, -1.2).slice(0, 2), 80, 1); };
    return (lt, d) => {
      ds[1].open(lt < T1 + 0.25 ? swing(lt, 0.15, 0.3) : Math.max(0, 1 - (lt - T1 - 0.25) * 4)); ds[3].open(swing(lt, T2 - 0.05, 0.25));
      if (lt < T1) { const k = clamp(lt / T1); a.g.position.set(lerp(-11, -7, k), 0, lerp(1.2, -1.3, ease(clamp((k - 0.4) / 0.6)))); a.g.rotation.y = lerp(Math.PI / 2, Math.PI, clamp((k - 0.4) / 0.6)); a.walk(lt, 0.5); a.g.visible = true; }
      else if (lt < T2) a.g.visible = false;
      else { const k = clamp((lt - T2) / 0.5); a.g.visible = true; a.g.position.set(7 + k * 0.3, Math.max(0, Math.sin(k * Math.PI)) * 1.2, lerp(-1.2, 1.4, easeOut(k))); a.g.rotation.y = lt * 6 * (1 - k); a.setExpr('shock'); a.armL.rotation.z = -2.5; a.armR.rotation.z = 2.5; a.legL.rotation.x = 0.5; a.legR.rotation.x = -0.5; }
      const p = ease(clamp(lt / d)); look(0, lerp(5.0, 4.6, p), lerp(31, 29, p), lerp(-1, 1, p), 3.0, -1.5); };
  },
  witnessShout(S) {
    const ds = doorStreet(S); const w = WIT(); w.g.position.set(0.6, 0, 1.6); S.scene.add(w.g); const T = 0.3;
    const ks = ['beach', 'snow', 'lava', 'space', 'jungle'];
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.6, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { ds[2].open(0.9); ds[2].setKind(ks[Math.floor(lt * 4) % 5]); ds[1].open(0.6 + 0.3 * Math.sin(lt * 5)); ds[3].open(0.5 + 0.4 * Math.sin(lt * 4 + 1));
      if (lt < T) { w.setExpr('flat'); w.head.rotation.y = -0.6; } else { w.setExpr('shock'); w.head.rotation.y = 0; w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.6, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.5, 3.0, 1.0, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  bathroomHall(S) {
    room(S, 10, 10, 6.2, '#e0f2fe', '#94a3b8', { light: 22 });
    const dr = makeDoor({ kind: 'beach', sign: ['WC'], signBg: '#38bdf8', signFg: '#fff', color: '#f8fafc', inset: '#e2e8f0' }); dr.g.position.set(0, 0.1, -4.9); S.scene.add(dr.g);
    const sg = labelBox(3, 0.7, 0.06, ['BATHROOM'], '#0284c7', '#fff', 100); sg.position.set(0, 4.9, -4.85); S.scene.add(sg);
    const pic = labelBox(1.4, 1.0, 0.06, ['HOME'], '#fef3c7', '#b45309', 90); pic.position.set(-3.2, 3.6, -4.85); S.scene.add(pic);
    const pl = box(0.6, 0.7, 0.6, lam('#b45309')); pl.position.set(3.4, 0.45, -4.2); S.scene.add(pl); const lf = box(1.0, 1.4, 1.0, lam('#16a34a')); lf.position.set(3.4, 1.5, -4.2); S.scene.add(lf);
    const m = bathMan({ spk: null }); S.scene.add(m.g); const T = 1.25;
    post = (lt) => { if (lt > T) { beachLight(lt, ...proj(0, 2.2, -4.8).slice(0, 2), 0.55 * clamp((lt - T) / 0.3)); flakes(lt, T + 0.05, 22, '#fde68a', ...proj(0, 1.4, -4.8).slice(0, 2), 0.6); } };
    return (lt, d) => { dr.open(swing(lt, T, 0.4)); const k = clamp(lt / T);
      if (lt < T) { m.g.position.set(lerp(-3.0, -1.3, k), 0.1, lerp(-0.8, -3.0, k)); m.g.rotation.y = lerp(2.2, 2.7, k); m.walk(lt, 0.45); m.armR.rotation.x = -1.2; m.setExpr('neutral'); }
      else { m.g.position.y = 0.1; m.legL.rotation.x = m.legR.rotation.x = 0; m.g.rotation.y = 2.9; m.setExpr('shock'); m.armL.rotation.z = -2.2; m.armR.rotation.x = -2.2; m.g.rotation.y = 2.7; m.g.position.z = -3.0 + easeOut(clamp((lt - T) / 0.3)) * 0.4; }
      const p = ease(clamp(lt / d)); look(lerp(-1.5, 2.2, p), lerp(3.8, 3.8, p), lerp(6.5, 4.4, p), lerp(-1.5, -0.4, p), 2.5, lerp(-2.0, -4.4, p)); };
  },
  beachDoor(S) {
    const B = beachSet(S); const d = makeDoor({ kind: 'tiles', sign: ['WC'], signBg: '#38bdf8', signFg: '#fff', color: '#f8fafc', inset: '#e2e8f0' }); d.g.position.set(-1.0, 0, -2.4); d.open(1); S.scene.add(d.g);
    const m = bathMan(); m.g.position.set(0.6, 0, -0.4); m.g.rotation.y = 0.15; S.scene.add(m.g); B.crab.position.set(2.6, 0, 0.6);
    return (lt, d2) => { B.tick(lt); m.setExpr(lt < 0.5 ? 'shock' : 'angry'); m.armL.rotation.z = -1.6 - Math.sin(lt * 8) * 0.5; m.armR.rotation.x = -2.0 + Math.sin(lt * 8) * 0.4; m.g.position.y = Math.abs(Math.sin(lt * 8)) * 0.08; m.head.rotation.y = Math.sin(lt * 2) * 0.2;
      B.crab.position.x = 2.6 - lt * 0.6; B.crab.rotation.z = Math.sin(lt * 18) * 0.1;
      const p = ease(clamp(lt / d2)); look(lerp(-3.5, 2.5, p), lerp(3.4, 3.2, p), lerp(10, 8.5, p), 0.2, 2.5, -1.2); };
  },
  beachReact(S) {
    const B = beachSet(S); B.lyers.forEach(l => l.g.visible = false);
    const s = folk(4, { expr: 'neutral', sleeves: 'short', acc: 'glasses' }); s.g.position.set(0, 0, 0); seat(s, -0.6); s.g.rotation.y = 0.3; S.scene.add(s.g);
    const tw = box(1.6, 0.05, 2.8, lam('#f472b6'), false, 0.02); tw.position.set(0, 0.03, 0.4); S.scene.add(tw);
    const dr = box(0.3, 0.5, 0.3, lam('#fb923c'), false, 0.03); dr.position.set(0, -1.25, 0.25); s.armR.add(dr);
    const m = bathMan({ spk: null }); m.g.position.set(-2.6, 0, -4.2); m.g.rotation.y = 0.6; S.scene.add(m.g);
    const dd = makeDoor({ kind: 'tiles', color: '#f8fafc' }); dd.g.position.set(-5.2, 0, -6); dd.open(1); S.scene.add(dd.g);
    return (lt, d) => { B.tick(lt); const k = ease(clamp((lt - 0.2) / 0.5)); s.head.rotation.y = lerp(0.2, -0.9, k); s.setExpr(lt > 0.6 ? 'flat' : 'smile'); s.armR.rotation.x = -1.6; s.armR.rotation.z = 0.2;
      m.armL.rotation.z = -2.2 - Math.sin(lt * 8) * 0.3; m.armR.rotation.x = -2.2; m.setExpr('angry');
      const p = ease(clamp(lt / d)); look(lerp(2.8, 2.4, p), 2.7, lerp(5.6, 5.0, p), -1.4, 2.3, -1.6); };
  },
  reporterBeach(S) {
    const B = beachSet(S); const d = makeDoor({ kind: 'tiles', color: '#f8fafc' }); d.g.position.set(-2.4, 0, -2.6); S.scene.add(d.g);
    const r = reporter(0.4, 1.8, -0.05); S.scene.add(r.g); const ks = ['tiles', 'snow', 'space', 'lava', 'jungle'];
    const T = 0.3;
    post = (lt) => { if (lt > T && lt < T + 0.3) star(...proj(1.3, 3.1, 2.6).slice(0, 2), 70, 1); };
    return (lt, d2) => { B.tick(lt); d.open(0.5 + 0.5 * Math.sin(lt * 3)); d.setKind(ks[Math.floor(lt * 1.6) % 5]); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.armL.rotation.x = Math.sin(lt * 2) * 0.1; r.setExpr('flat');
      const p = ease(clamp(lt / d2)); look(lerp(1.4, 0.4, p), 3.6, lerp(10.0, 8.4, p), -0.3, 2.7, 0.5); };
  },
  schoolHall(S) {
    const d = hallSet(S); const t = teacher({ spk: null }); t.g.position.set(1.4, 0.1, -4.6); t.g.rotation.y = -0.6; S.scene.add(t.g);
    const ks = [0, 1, 2].map(i => { const k = kid(i, { expr: 'smile' }); const bp = box(0.9, 1.0, 0.4, lam(['#ef4444', '#3b82f6', '#22c55e'][i]), true, 0.04); bp.position.set(0, 1.8, -0.5); k.g.add(bp); k.g.position.set(-3 + i * 1.4, 0.1, -2.6 + (i % 2)); k.g.rotation.y = Math.PI; S.scene.add(k.g); return k; });
    const T = 0.8;
    post = (lt) => { if (lt > T) { glowRays(...proj(0, 2.2, -5.8).slice(0, 2), 0.55 * clamp((lt - T) / 0.4)); steam2([[0, 2.5, -5.6]], lt, 0.8, '#fef3c7'); } };
    return (lt, d2) => { d.open(swing(lt, T, 0.4)); t.armR.rotation.x = lt < T ? -1.4 : -1.4 + swing(lt, T) * 0.4; t.setExpr(lt > T + 0.3 ? 'shock' : 'smile');
      ks.forEach((k, i) => { k.g.position.z = -2.6 + (i % 2) - clamp(lt - T) * 0.0; k.walk(lt + i, lt < T ? 0.4 : 0); k.head.rotation.y = lt > T ? Math.sin(lt * 3 + i) * 0.2 : 0; if (lt > T + 0.3) k.g.position.y = 0.1 + Math.abs(Math.sin((lt + i) * 8)) * 0.15; });
      const p = ease(clamp(lt / d2)); look(lerp(-2.5, 0.5, p), lerp(4.2, 3.8, p), lerp(6.0, 4.0, p), 0, 2.6, -5.8); };
  },
  bakeryWide(S) {
    const B = bakerySet(S); const b = baker(); b.g.position.set(3.5, 0.1, -4.8); S.scene.add(b.g); const bg = baguette(); bg.position.set(0, -1.3, 0.4); b.armR.add(bg);
    const t = teacher({ spk: null }); t.g.position.set(-3, 0.1, -4.2); t.g.rotation.y = 0.2; S.scene.add(t.g);
    const dd = makeDoor({ kind: 'tiles', color: '#0f766e' }); dd.g.position.set(-7.85, 0.1, 1.0); dd.g.rotation.y = Math.PI / 2; dd.open(0.9); S.scene.add(dd.g);
    post = (lt) => { steam2([[-4.5, 4.6, -6.3], [0, 4.6, -6.3], [4.5, 4.6, -6.3]], lt, 0.5, '#fef3c7'); };
    return (lt, d) => { b.armR.rotation.x = -1.2 + Math.sin(lt * 6) * 0.3; b.armL.rotation.z = -2.2; b.setExpr('shock'); b.g.position.y = 0.1 + Math.abs(Math.sin(lt * 7)) * 0.1;
      B.desks.forEach((k, i) => { k.head.rotation.y = Math.sin(lt * 2 + i) * 0.4; k.armL.rotation.z = -1.5 - Math.sin(lt * 9 + i) * 0.4; });
      t.armL.rotation.z = -0.8 - Math.sin(lt * 4) * 0.3; t.setExpr('smile');
      const p = ease(clamp(lt / d)); look(lerp(-5, 2, p), lerp(5.5, 5.0, p), lerp(9.5, 8.5, p), lerp(-2, 1, p), 2.8, -3.5); };
  },
  teacherCU(S) {
    const B = bakerySet(S); const t = teacher(); t.g.position.set(-1.2, 0.1, -4.0); t.g.rotation.y = 0.1; S.scene.add(t.g);
    const c = croissant(1.1); c.position.set(0, -1.35, 0.3); t.armR.add(c);
    const ks = [0, 1].map(i => { const k = kid(i + 3, { expr: 'smile' }); k.g.position.set(-3.6 + i * 4.6, 0.1, -5.0); k.g.rotation.y = i ? -0.4 : 0.4; S.scene.add(k.g); return k; });
    const T = 1.6;
    post = (lt) => { if (lt > T) { heartsAt(...proj(-1.2, 3.8, -4).slice(0, 2), lt); sparkleAt([[-0.4, 2.3, -3.5], [-0.9, 2.8, -3.6]], lt); } };
    return (lt, d) => { const k = ease(clamp((lt - T) / 0.4)); t.armR.rotation.x = lerp(-1.2, -2.6, k); t.armR.rotation.z = lerp(0, 0.3, k); t.armL.rotation.z = -0.4; t.setExpr(lt > T ? 'smile' : 'neutral'); t.head.rotation.y = Math.sin(lt * 1.2) * 0.08;
      ks.forEach((kk, i) => { kk.g.position.y = lt > T ? 0.1 + Math.abs(Math.sin((lt + i) * 9)) * 0.25 : 0.1; kk.armL.rotation.z = lt > T ? -2.6 : 0; kk.armR.rotation.z = lt > T ? 2.6 : 0; });
      const p = ease(clamp(lt / d)); look(lerp(-0.2, -0.8, p), 3.2, lerp(0.6, -0.2, p), -1.2, 2.8, -4.0); };
  },
  witnessStare(S) {
    bakerySet(S); const w = WIT(); w.g.position.set(-1.0, 0.1, 0.0); w.g.rotation.y = 0.1; S.scene.add(w.g); const bg = baguette(); bg.position.set(0, -1.3, 0.5); w.armR.add(bg);
    const T = 0.35;
    post = (lt) => { dust([[-1.0, 3.2, 0.3]], lt, T, 0.9); };
    return (lt, d) => { w.setExpr(lt < T ? 'flat' : lt < 0.9 ? 'shock' : 'angry'); w.armR.rotation.x = -0.9 + (lt > 0.9 ? Math.sin(lt * 7) * 0.3 : 0); w.armL.rotation.x = lt > 0.9 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.armL.rotation.z = -0.3; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.0, -0.5, p), 3.5, lerp(5.6, 4.6, p), -1.0, 2.9, 0, lt > T && lt < T + 0.35 ? 0.08 : 0, lt); };
  },
  policeMap(S) {
    policeSet(S); const cs = [[-4, 0], [0.5, 1]].map(([x, i]) => { const c = cop({ spk: null, skin: i ? '#f1c27d' : '#8d5a3b' }); c.g.position.set(x, 0.1, -4.6); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; });
    const ch = cop({ spk: null, skin: '#c68642', expr: 'confused' }); ch.g.position.set(-1.6, 0.1, -2.6); ch.g.rotation.y = 2.6; S.scene.add(ch.g);
    return (lt, d) => { cs.forEach((c, i) => { c.armR.rotation.x = -2.6 + Math.sin(lt * 6 + i) * 0.4; c.armR.rotation.z = Math.sin(lt * 3 + i) * 0.3; c.head.rotation.y = Math.sin(lt * 2 + i) * 0.3; });
      ch.head.rotation.z = Math.sin(lt * 2) * 0.15; ch.armL.rotation.x = -1.2; ch.armL.rotation.z = -0.4 + Math.sin(lt * 5) * 0.2;
      const p = ease(clamp(lt / d)); look(lerp(3, 0.5, p), lerp(4.6, 4.0, p), lerp(9, 7.4, p), -1.4, 3.3, -6); };
  },
  policeDoor(S) {
    const P = policeSet(S); const c = cop({ spk: null }); c.g.position.set(7.0, 0.1, -4.9); c.g.rotation.y = -2.5; S.scene.add(c.g);
    const T = 0.25, T2 = 0.95;
    post = (lt) => { if (lt > T && lt < T2 + 0.2) { glowRays(...proj(5.6, 2, -6.2).slice(0, 2), 0.7); embers(...proj(5.6, 2.5, -6).slice(0, 2), lt, T, 1.0); } smoke([[5.6, 3.8, -5.2]], lt, 0.6); if (lt > T2 && lt < T2 + 0.15) impactFlash(lt, T2); };
    return (lt, d) => { P.door.open(lt < T2 ? swing(lt, T, 0.25) : Math.max(0, 1 - (lt - T2) * 8)); const k = clamp((lt - T) / 0.3);
      c.setExpr(lt > T ? 'shock' : 'neutral'); c.g.position.z = -4.9 + k * 0.8; c.g.position.x = 7.0 + k * 0.2; c.g.rotation.x = -0.2 * k * (lt < T2 ? 1 : 0.3); c.armL.rotation.z = -2.4 * k; c.armR.rotation.x = lt > T2 - 0.2 ? -1.6 : -1.0;
      const p = ease(clamp(lt / d)); look(lerp(1.6, 2.2, p), 3.4, lerp(3.6, 2.8, p), 5.9, 2.6, -5.6, lt > T && lt < T + 0.35 || (lt > T2 && lt < T2 + 0.25) ? 0.09 : 0, lt); };
  },
  copCU(S) {
    policeSet(S); const c = cop(); c.g.position.set(0, 0.1, -1.6); c.g.rotation.y = 0.05; S.scene.add(c.g);
    [[-0.3, 0.3], [0.35, 0.2], [0.1, 0.85]].forEach(([x, y]) => { const s = box(0.22, 0.12, 0.03, lam('#3f3f46'), false, 0); s.position.set(x, y, 0.54); c.head.add(s); });
    post = (lt) => { smoke([[0, 4.1, -1.6], [0.3, 4.0, -1.5]], lt, 0.7); };
    return (lt, d) => { c.setExpr(lt > 1.6 ? 'angry' : 'flat'); c.head.rotation.y = Math.sin(lt * 0.8) * 0.05; c.armR.rotation.x = lt > 1.7 ? -0.5 + Math.sin(lt * 6) * 0.15 : 0; c.armL.rotation.x = -0.3;
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.3, p), 3.2, lerp(2.6, 1.9, p), 0, 3.0, -1.6); };
  },
  reporterFollow(S) {
    policeSet(S); const r = reporter(3, -3.0, -0.5); S.scene.add(r.g);
    const c = cop({ spk: null }); c.g.position.set(-3.6, 0.1, -4.6); c.g.rotation.y = Math.PI; S.scene.add(c.g);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(3.0, 0.4, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.armR.rotation.z = -0.3; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat'); c.armR.rotation.x = -2.6 + Math.sin(lt * 6) * 0.4;
      const p = ease(k); look(lerp(4.5, 2.2, p), 3.8, lerp(6.0, 5.2, p), lerp(1.8, 0, p), 3.0, -4.0); };
  },
  reporterCam(S) {
    policeSet(S); const r = reporter(0.4, -2.4, 0.0); S.scene.add(r.g);
    const c = cop({ spk: null, skin: '#f1c27d' }); c.g.position.set(-4.2, 0.1, -5.0); c.g.rotation.y = Math.PI; S.scene.add(c.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); c.armR.rotation.x = -2.6 + Math.sin(lt * 5) * 0.4; c.head.rotation.y = Math.sin(lt) * 0.3;
      const z = lerp(4.6, 2.2, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.1, -2.4); };
  },
  pressWide(S) {
    const P = pressSet(S); const L = landlord({ spk: null }); S.scene.add(L.g);
    const crowd = [0, 1, 2, 3, 4, 5].map(i => { const c = camGuy(i, { expr: 'neutral' }); c.g.position.set(-5 + i * 2, 0, 3.2 + (i % 2) * 1.1); c.g.rotation.y = Math.PI + (i - 2.5) * 0.08; S.scene.add(c.g); return c; });
    post = (lt) => { flashes(lt, [[-4, 3.4, 3.4], [0, 3.4, 4.3], [4, 3.4, 3.4], [-2, 3.4, 4.3], [2, 3.4, 3.4]], 2.2); };
    return (lt, d) => { const k = clamp(lt / 1.6); L.g.position.set(lerp(-6, 0, k), 0.6, -2.6); L.g.rotation.y = lerp(Math.PI / 2, 0, clamp((k - 0.7) / 0.3)); if (k < 1) L.walk(lt, 0.4); L.keys.jingle(lt);
      P.doors.forEach((dd, i) => dd.open(0.5 + 0.4 * Math.sin(lt * 2 + i)));
      crowd.forEach((c, i) => { c.g.position.y = Math.abs(Math.sin(lt * 4 + i)) * 0.06; c.head.rotation.y = Math.sin(lt + i) * 0.15; });
      const p = ease(clamp(lt / d)); look(lerp(-3, 1, p), lerp(7.8, 7.0, p), lerp(16, 13.5, p), 0, 2.6, -3); };
  },
  landlordPodium(S) {
    const P = pressSet(S); const L = landlord({ spk: null }); L.g.position.set(0, 0.6, -2.6); S.scene.add(L.g);
    const T = [0.3, 0.7, 1.1, 1.5];
    post = (lt) => { [0.2, 0.9, 1.4, 2.0].forEach(t => camFlash(lt, t)); P.doors.forEach((d, i) => { if (lt > T[i] && lt < T[i] + 0.3) star(...proj([-5.4, -2, 2, 5.4][i], 2.6, -5.2).slice(0, 2), 70, 1); }); };
    return (lt, d) => { P.doors.forEach((dd, i) => dd.open(swing(lt, T[i]) * 0.95)); L.keys.jingle(lt); L.armL.rotation.x = -0.4; L.armL.rotation.z = lerp(0, -1.4, swing(lt, 0.4)); L.armR.rotation.z = lerp(0, 1.4, swing(lt, 0.4)); L.setExpr(lt > 1.6 ? 'smug' : 'flat');
      const p = ease(clamp(lt / d)); look(lerp(2.5, -1.0, p), lerp(3.2, 3.6, p), lerp(8.5, 7.5, p), 0, 3.4, -3.5); };
  },
  landlordCU(S) {
    const P = pressSet(S); P.doors.forEach(d => d.open(0.95)); const L = landlord(); L.g.position.set(0, 0.6, -2.6); S.scene.add(L.g);
    const kc = keyChain(); kc.position.set(0, -1.25, 0.3); L.armR.add(kc);
    post = (lt) => { [0.4, 1.3, 2.1].forEach(t => camFlash(lt, t)); };
    return (lt, d) => { L.keys.jingle(lt, 0.3); kc.jingle(lt); L.armR.rotation.x = -1.7 + Math.sin(lt * 2) * 0.05; L.setExpr(lt > 1.4 ? 'smug' : 'flat'); L.head.rotation.y = Math.sin(lt * 0.7) * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.7, lerp(1.4, 0.7, p), 0, 3.6, -2.6); };
  },
  holdReact(S) {
    pressSet(S); const r = reporter(-0.9, 3.0, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0, 3.0); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(9.2, 8.9, lt / d), 0.05, 2.9, 3.0); };
  },
  closetWalk(S) {
    const A = aptSet(S); const L = landlord({ spk: null }); S.scene.add(L.g);
    const cash = box(0.5, 0.25, 0.3, lam('#4ade80'), false, 0.03); cash.position.set(0, -1.25, 0.3); L.armL.add(cash);
    return (lt, d) => { const k = clamp(lt / 1.9); L.g.position.set(lerp(-3.2, 2.0, k), 0.1, lerp(-1.0, -4.4, k)); L.g.rotation.y = lerp(2.0, 3.0, k); if (k < 1) L.walk(lt, 0.4); else { L.armR.rotation.x = -1.5; } L.armL.rotation.x = -1.2; L.keys.jingle(lt); L.setExpr('smug');
      const p = ease(clamp(lt / d)); look(lerp(-2.0, 1.6, p), lerp(4.0, 3.8, p), lerp(6.5, 3.2, p), lerp(-1, 2.4, p), 2.8, -4.8); };
  },
  closetOpen(S) {
    const A = aptSet(S); const L = landlord({ spk: null }); L.g.position.set(1.8, 0.1, -3.2); L.g.rotation.y = 2.8; S.scene.add(L.g);
    const B = bigLandlord({ spk: null }); S.scene.add(B.g); const T = 0.2;
    post = (lt) => { if (lt > T) { glowRays(...proj(2.8, 2.8, -5.8).slice(0, 2), 0.6 * clamp((lt - T) / 0.3)); smoke([[2.0, 1.0, -5.2], [3.6, 1.0, -5.2]], lt, 0.7); } if (lt > T && lt < T + 0.15) impactFlash(lt, T); };
    return (lt, d) => { A.door.open(swing(lt, T, 0.4)); const k = clamp((lt - T - 0.2) / 0.6); B.g.position.set(2.8, 0.1, lerp(-6.4, -4.6, ease(k))); B.g.visible = lt > T; B.setExpr('flat'); B.walk(lt, k < 1 ? 0.3 : 0);
      const j = clamp((lt - T) / 0.3); L.setExpr(lt > T + 0.1 ? 'shock' : 'smug'); L.g.position.set(1.8 - j * 2.2, 0.1 + Math.max(0, Math.sin(j * Math.PI)) * 0.7, -3.2 + j * 0.8); L.armL.rotation.z = -2.4 * j; L.armR.rotation.z = 2.4 * j;
      const p = ease(clamp(lt / d)); look(lerp(4.6, 4.2, p), lerp(2.2, 2.4, p), lerp(5.6, 4.8, p), 1.8, lerp(3.4, 3.8, p), -4.6, lt > T && lt < T + 0.4 ? 0.07 : 0, lt); };
  },
  bigLandlordCU(S) {
    const A = aptSet(S); A.door.open(1); const B = bigLandlord(); B.g.position.set(2.8, 0.1, -4.4); B.g.rotation.y = -0.1; S.scene.add(B.g);
    const inv = invoice(['RENT DUE', 'PER', 'LOCATION']); inv.position.set(0, -1.15, 0.35); inv.rotation.x = 1.35; B.armR.add(inv);
    post = (lt) => { glowRays(...proj(2.8, 3.5, -6.0).slice(0, 2), 0.35); };
    return (lt, d) => { const k = back(clamp((lt - 0.15) / 0.45)); inv.scale.set(1, Math.max(0.05, k), 1); B.armR.rotation.x = -1.35; B.setExpr(lt > 1.7 ? 'smug' : 'flat'); B.head.rotation.y = Math.sin(lt * 0.6) * 0.04; B.armL.rotation.x = -0.4 + Math.sin(lt * 2) * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(2.4, 2.6, p), lerp(3.4, 3.7, p), lerp(4.0, 3.2, p), 2.8, 3.8, -4.4); };
  },
  landlordSweat(S) {
    const A = aptSet(S); A.door.open(1); const L = landlord(); L.g.position.set(1.0, 0.1, -2.0); L.g.rotation.y = -0.3; S.scene.add(L.g);
    const B = bigLandlord({ spk: null }); B.g.position.set(2.8, 0.1, -4.4); B.g.rotation.y = -0.4; S.scene.add(B.g);
    const kd = keyChain(); S.scene.add(kd); L.keys.visible = false; const T = 0.6;
    post = (lt) => { sweat(lt, 1.5, 3.9, -1.5, 0.2); sweat(lt, 0.4, 3.7, -1.5, 0.5); };
    return (lt, d) => { L.setExpr('nervous'); L.g.position.x = 1.0 + Math.sin(lt * 40) * 0.02; L.armL.rotation.x = -0.8; L.armR.rotation.x = -0.8;
      const f = clamp((lt - T) / 0.35); kd.position.set(1.66 - 0.3 * Math.sin(-0.3), lerp(1.2, 0.25, f * f), -1.7); kd.rotation.z = f * 2; kd.jingle(lt, 1 - f);
      B.armR.rotation.x = -1.3; B.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.0, 0.3, p), 3.1, lerp(2.4, 1.5, p), 1.0, 2.8, -2.0); };
  },
  reporterLower(S) {
    const A = aptSet(S); A.door.open(1); const B = bigLandlord({ spk: null }); B.g.position.set(2.8, 0.1, -4.4); B.g.rotation.y = -0.6; S.scene.add(B.g);
    const inv = invoice(['RENT DUE', 'PER', 'LOCATION']); inv.position.set(0, -1.15, 0.35); inv.rotation.x = 1.35; B.armR.add(inv); B.armR.rotation.x = -1.35;
    const L = landlord({ spk: null }); L.g.position.set(0.3, 0.1, -3.0); L.g.rotation.y = 0.7; S.scene.add(L.g); L.setExpr('nervous');
    const r = reporter(-0.8, 2.6, 0.2); S.scene.add(r.g);
    return (lt, d) => { L.armL.rotation.x = -1.6 + Math.sin(lt * 7) * 0.2; L.armR.rotation.x = -1.4; L.g.position.y = 0.1 + Math.abs(Math.sin(lt * 6)) * 0.05; B.setExpr('flat');
      const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(-0.2, 0.2, p), 3.6, lerp(9.4, 8.8, p), 0.6, 3.0, -1.5); };
  },
  endCardShot,
};
const PLAN = [
  ['townDoors', 0], ['doorPush', 2.0], ['walkThrough', 4.0], ['witnessShout', 5.7],
  ['bathroomHall', 7.9, { noGround: true }], ['beachDoor', 10.4, { noGround: true }], ['beachReact', 12.7, { noGround: true }], ['reporterBeach', 13.8, { noGround: true }],
  ['schoolHall', 16.8, { noGround: true }], ['bakeryWide', 19.0, { noGround: true }], ['teacherCU', 20.8, { noGround: true }], ['witnessStare', 23.8, { noGround: true }],
  ['policeMap', 26.9, { noGround: true }], ['policeDoor', 28.8, { noGround: true }], ['copCU', 30.3, { noGround: true }], ['reporterFollow', 33.2, { noGround: true }], ['reporterCam', 34.2, { noGround: true }],
  ['pressWide', 38.4], ['landlordPodium', 40.8], ['landlordCU', 43.2], ['holdReact', 45.9],
  ['closetWalk', 47.3, { noGround: true }], ['closetOpen', 49.9, { noGround: true }], ['bigLandlordCU', 51.3, { noGround: true }], ['landlordSweat', 53.9, { noGround: true }], ['reporterLower', 55.6, { noGround: true }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['DOOR', 'RANDOM', 'WHY', 'WAFFLE', 'BATHROOM', 'TEETH', 'NORMAL', 'SCHOOL', 'BAKERY', 'CROISSANTS', 'HAND', 'POLICE', 'MAP', 'VOLCANO', 'AGAIN', 'EXPLANATION', 'LANDLORD', 'APARTMENT', 'UNLIMITED', 'LOCATIONS', 'CLOSET', 'RENT', 'LOCATION', 'TWELVE']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], t: ['BATHROBE GUY', '#7dd3fc'], k: ['TEACHER', '#f9a8d4'], p: ['POLICE', '#93c5fd'], l: ['LANDLORD', '#d8b4fe'], b: ["LANDLORD'S LANDLORD", '#fde047'] };
