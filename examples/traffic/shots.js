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
function mayor(o = {}) {
  const c = makeChar({ shirt: '#f8fafc', jacket: '#1e3a8a', tie: '#dc2626', pants: '#1e3a8a', hair: '#d1d5db', skin: '#f2c9a0', expr: 'worried', spk: 'm', ...o });
  const hat = new THREE.Group(); const t = box(0.85, 0.85, 0.85, lam('#111111')); t.position.y = 0.42; hat.add(t); const br = box(1.35, 0.1, 1.35, lam('#111111')); hat.add(br); const bd = box(0.88, 0.16, 0.88, lam('#dc2626'), false, 0.02); bd.position.y = 0.16; hat.add(bd); hat.position.y = 1.3; c.head.add(hat); c.hat = hat;
  const sash = box(0.24, 1.4, 0.05, lam('#facc15'), false, 0.02); sash.position.set(0.05, 1.85, 0.4); sash.rotation.z = 0.62; c.g.add(sash); return c;
}
function janitor(o = {}) {
  const c = makeChar({ shirt: '#64748b', jacket: '#f97316', pants: '#475569', hair: '#9ca3af', skin: '#e0ac69', expr: 'flat', spk: 'j', collar: '#94a3b8', shoes: '#3f2a1a', ...o });
  [-1, 1].forEach(s => { const st = box(0.1, 1.2, 0.06, lam('#fde047'), false, 0.02); st.position.set(0.38 * s, 1.85, 0.41); c.g.add(st); });
  const gm = lam('#d1d5db'); const bd = box(0.96, 0.42, 0.2, gm, false, 0.04); bd.position.set(0, -0.06, 0.5); c.head.add(bd);
  [-1, 1].forEach(s => { const sb = box(0.2, 0.55, 0.2, gm, false, 0.03); sb.position.set(0.44 * s, 0.25, 0.45); c.head.add(sb); });
  const brows = [-1, 1].map(s => { const b = box(0.38, 0.14, 0.1, gm, false, 0.025); b.position.set(0.22 * s, 0.84, 0.56); b.rotation.z = -0.2 * s; c.head.add(b); return b; });
  c.brows = (k) => brows.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = (-0.2 + k * 0.45) * s; b.position.y = 0.84 + Math.max(0, k) * 0.07; });
  const ring = mesh(new THREE.TorusGeometry(0.17, 0.045, 6, 14), lam('#d1d5db'), 0.025); ring.position.set(0.55, 1.1, 0.4); c.g.add(ring);
  const keys = [0, 1, 2].map(i => { const k = box(0.08, 0.3, 0.04, lam(['#facc15', '#d1d5db', '#f59e0b'][i]), false, 0.015); k.position.set(0.48 + i * 0.07, 0.92, 0.42); k.rotation.z = (i - 1) * 0.3; c.g.add(k); return k; });
  c.jingle = (lt, a = 1) => keys.forEach((k, i) => { k.rotation.z = (i - 1) * 0.3 + Math.sin(lt * 14 + i) * 0.3 * a; });
  return c;
}
// ---------- props ----------
function S_upd(c) { c.g.updateMatrixWorld(true); }

// ================= Episode 13: Traffic lights gossip =================
const LAMPC = { red: ['#ff3b3b', '#4a1616'], yellow: ['#ffd23f', '#4a3a12'], green: ['#2ee66b', '#103d22'] };
const PIX = { red: '#ff7a7a', yellow: '#ffe066', green: '#8dffb4', off: '#bfe9ff' };
const tlCache = {};
function tlFace(expr, open, col) {
  const key = expr + '|' + open + '|' + col; if (tlCache[key]) return tlCache[key];
  const t = canvasTex(160, 100, (g) => {
    g.fillStyle = '#060912'; g.fillRect(0, 0, 160, 100);
    g.shadowColor = col; g.shadowBlur = 10; g.fillStyle = col;
    const px = (x, y, w = 1, h = 1) => g.fillRect(x * 10 + 1, y * 10 + 1, w * 10 - 2, h * 10 - 2);
    if (expr === 'shock') { px(3, 1, 3, 4); px(10, 1, 3, 4); }
    else if (expr === 'flat' || expr === 'smug' || expr === 'blink') { px(3, 4, 3, 1); px(10, 4, 3, 1); }
    else if (expr === 'side') { px(5, 2, 2, 3); px(12, 2, 2, 3); }
    else if (expr === 'sideL') { px(2, 2, 2, 3); px(9, 2, 2, 3); }
    else if (expr === 'happy') { px(3, 3); px(4, 2); px(5, 3); px(10, 3); px(11, 2); px(12, 3); }
    else if (expr === 'angry') { px(3, 3, 3, 2); px(10, 3, 3, 2); }
    else { px(4, 2, 2, 3); px(10, 2, 2, 3); }
    if (open) px(6, 7, 4, 2);
    else if (expr === 'smug') { px(6, 8, 3, 1); px(9, 7); }
    else if (expr === 'happy') { px(6, 7); px(7, 8, 2, 1); px(9, 7); }
    else if (expr === 'shock') px(7, 7, 2, 2);
    else px(6, 8, 4, 1);
  }, false);
  tlCache[key] = t; return t;
}
function makeLight(o = {}) {
  const g = new THREE.Group();
  const base = box(0.9, 0.35, 0.9, lam('#374151')); base.position.y = 0.17; g.add(base);
  const pole = box(0.34, 5.0, 0.34, lam('#4b5563')); pole.position.y = 2.5; g.add(pole);
  const band = box(0.4, 0.32, 0.4, lam('#7c3aed'), false, 0.025); band.position.y = 1.7; g.add(band);
  const head = new THREE.Group(); head.position.y = 5.0; g.add(head);
  const neck = box(0.55, 0.3, 0.55, lam('#374151'), false, 0.03); neck.position.y = 0.05; head.add(neck);
  const hs = box(1.5, 4.2, 1.0, lam('#1f2937')); hs.position.y = 2.2; head.add(hs);
  const bp = box(2.1, 4.8, 0.12, lam('#facc15')); bp.position.set(0, 2.2, -0.58); head.add(bp);
  const bz = box(1.38, 0.92, 0.06, lam('#05070d'), false, 0.03); bz.position.set(0, 3.6, 0.5); head.add(bz);
  let lamp = o.lamp || 'green', expr = o.expr || 'neutral', open = false;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 0.79), new THREE.MeshBasicMaterial({ map: tlFace(expr, false, PIX[lamp]) })); scr.position.set(0, 3.6, 0.54); head.add(scr);
  const brows = [-1, 1].map(s => { const b = box(0.5, 0.13, 0.14, lam('#facc15'), false, 0.03); b.position.set(0.33 * s, 4.17, 0.52); head.add(b); return b; });
  const lamps = {};
  [['red', 2.65], ['yellow', 1.65], ['green', 0.65]].forEach(([n, y]) => {
    const m = new THREE.MeshBasicMaterial({ color: LAMPC[n][1] });
    const disc = mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.1, 24), m, 0.04); disc.rotation.x = Math.PI / 2; disc.position.set(0, y, 0.52); disc.castShadow = false; head.add(disc);
    const shine = new THREE.Mesh(new THREE.CircleGeometry(0.1, 10), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.0 })); shine.position.set(-0.14, y + 0.14, 0.58); head.add(shine);
    const vz = box(0.95, 0.08, 0.45, lam('#111827'), false, 0.03); vz.position.set(0, y + 0.44, 0.74); vz.rotation.x = 0.25; head.add(vz);
    lamps[n] = { m, disc, shine };
  });
  const glow = new THREE.PointLight(0xff3b3b, 0, 10, 1.4); glow.position.set(0, 2.0, 1.6); head.add(glow);
  const refresh = () => { scr.material.map = tlFace(expr, open, PIX[lamp] || PIX.off); scr.material.needsUpdate = true; };
  const api = {
    g, head, spk: o.spk === undefined ? 'l' : o.spk, isLight: true,
    setLamp(n) { if (n === lamp && api._init) return; api._init = true; lamp = n; Object.keys(lamps).forEach(k => { const on = k === n; lamps[k].m.color.set(LAMPC[k][on ? 0 : 1]); lamps[k].shine.material.opacity = on ? 0.7 : 0; }); if (n) { glow.color.set(LAMPC[n][0]); glow.intensity = 7; } else glow.intensity = 0; refresh(); },
    setAll(on) { Object.keys(lamps).forEach(k => lamps[k].m.color.set(LAMPC[k][on ? 0 : 1])); },
    setExpr(e) { if (e === expr) return; expr = e; refresh(); },
    setMouth(op) { if (op === open) return; open = op; refresh(); if (lamp) lamps[lamp].disc.scale.setScalar(op ? 1.1 : 1); },
    brows(k, k2 = k) { brows[0].rotation.z = -k * 0.45; brows[1].rotation.z = k2 * 0.45; brows[0].position.y = 4.17 + Math.max(0, -k) * 0.08; brows[1].position.y = 4.17 + Math.max(0, -k2) * 0.08; },
    aim(x, z) { const p = g.position; return Math.atan2(x - p.x, z - p.z); },
    facePt(dz = 0.6, dy = 3.6, dx = 0) { g.updateMatrixWorld(true); return head.localToWorld(V(dx, dy, dz)); },
  };
  api.setLamp(lamp);
  CHARS.push(api); return api;
}
function faceCam(L, dist, dx = 0, dy = 0, ty = 3.15, shake = 0, lt = 0) { const c = L.facePt(0.6 + dist, 3.3 + dy, dx); const t = L.facePt(0.6, ty); look(c.x, c.y, c.z, t.x, t.y, t.z, shake, lt); }

// ---------- vehicles ----------
function makeCar(col = '#ef4444', o = {}) {
  const g = new THREE.Group(); const m = lam(col);
  const body = box(4.6, 1.0, 2.2, m); body.position.y = 0.95; g.add(body);
  [-1, 1].forEach(s => { const b = box(0.2, 0.3, 2.3, lam('#d1d5db'), false, 0.03); b.position.set(2.35 * s, 0.6, 0); g.add(b); });
  if (o.convertible) {
    [-1, 1].forEach(s => { const p = box(0.14, 1.0, 0.14, lam('#e5e7eb'), false, 0.03); p.position.set(0.9, 1.95, 0.95 * s); g.add(p); });
    const tb = box(0.14, 0.14, 2.04, lam('#e5e7eb'), false, 0.03); tb.position.set(0.9, 2.45, 0); g.add(tb);
    const seatB = box(0.3, 0.9, 2.0, lam('#7c2d12'), false, 0.03); seatB.position.set(-1.0, 1.75, 0); g.add(seatB);
  } else {
    [[0.9, 0.95], [0.9, -0.95], [-1.3, 0.95], [-1.3, -0.95]].forEach(([x, z]) => { const p = box(0.14, 1.65, 0.14, lam(col), false, 0.03); p.position.set(x, 2.27, z); g.add(p); });
    const roof = box(2.5, 0.16, 2.15, m); roof.position.set(-0.2, 3.12, 0); g.add(roof);
  }
  const dash = box(0.5, 0.25, 2.0, lam('#1f2937'), false, 0.03); dash.position.set(0.75, 1.55, 0); g.add(dash);
  const wheel = mesh(new THREE.TorusGeometry(0.24, 0.05, 6, 14), lam('#111827'), 0.02); wheel.position.set(0.45, 1.85, 0.45); wheel.rotation.y = Math.PI / 2; wheel.rotation.x = 0.5; g.add(wheel);
  const wheels = [];
  [[-1.5, 1.1], [-1.5, -1.1], [1.5, 1.1], [1.5, -1.1]].forEach(([x, z]) => { const w = new THREE.Group(); w.position.set(x, 0.5, z); const t = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.4, 16), lam('#1f1f24'), 0.04); t.rotation.x = Math.PI / 2; w.add(t); const hub = box(0.6, 0.14, 0.44, lam('#d1d5db'), false, 0); w.add(hub); g.add(w); wheels.push(w); });
  [-1, 1].forEach(s => { const l = box(0.1, 0.25, 0.5, lam('#fef08a', { emissive: 0x665500 }), false, 0.02); l.position.set(2.32, 1.15, 0.7 * s); g.add(l); const r = box(0.1, 0.25, 0.4, lam('#ef4444', { emissive: 0x440000 }), false, 0.02); r.position.set(-2.32, 1.15, 0.75 * s); g.add(r); });
  if (o.taxi) {
    const sg = labelBox(1.3, 0.45, 0.4, ['TAXI'], '#fde047', '#111', 120); sg.position.set(-0.2, 3.45, 0); g.add(sg);
    for (let i = 0; i < 10; i++) { const c = box(0.4, 0.2, 0.04, lam(i % 2 ? '#111' : '#fff'), false, 0); c.position.set(-2.0 + i * 0.44, 1.25, 1.12); g.add(c); }
    const nb = labelBox(0.7, 0.6, 0.05, ['9'], '#ffffff', '#111', 200); nb.position.set(-1.6, 0.8, 1.13); g.add(nb);
  }
  let drv = null; if (o.driver) { drv = o.driver; drv.g.rotation.y = Math.PI / 2; drv.g.position.set(-0.15, 0, 0.45); seat(drv, 0.25); g.add(drv.g); }
  return { g, wheels, drv, drive(dist) { wheels.forEach(w => w.rotation.z = -dist / 0.5); } };
}
function makeBus(S, col = '#22c55e') {
  const g = new THREE.Group(); const Y = lam(col);
  const body = box(9, 3, 3.2, Y); body.position.y = 2.2; g.add(body); const roof = box(9.1, 0.3, 3.3, lam('#15803d')); roof.position.y = 3.8; g.add(roof);
  const st = box(9.06, 0.3, 3.26, lam('#ffffff'), false, 0); st.position.y = 1.55; g.add(st);
  [1, -1].forEach(s => { for (let i = 0; i < 6; i++) { const w = box(1.1, 0.9, 0.06, lam('#bae6fd'), false, 0.03); w.position.set(-3.6 + i * 1.3, 3.0, 1.62 * s); g.add(w); } });
  const hood = box(1.4, 1.6, 3.0, Y); hood.position.set(5.2, 1.5, 0); g.add(hood); const ws = box(0.06, 1.1, 2.6, lam('#bae6fd'), false, 0.03); ws.position.set(4.52, 3.0, 0); g.add(ws);
  [-1, 1].forEach(s => { const hl = box(0.08, 0.35, 0.5, lam('#fff7cc', { emissive: 0x666633 }), false, 0.02); hl.position.set(5.92, 1.6, 1.0 * s); g.add(hl); });
  const wheels = [];
  [[-3, 1.55], [-3, -1.55], [3.4, 1.55], [3.4, -1.55]].forEach(([x, z]) => { const w = box(1.3, 1.3, 0.5, lam('#1f2937')); w.position.set(x, 0.65, z); g.add(w); const hb = box(0.5, 0.5, 0.54, lam('#9ca3af'), false, 0.02); hb.position.set(x, 0.65, z); g.add(hb); wheels.push(hb); });
  const lb = labelBox(3.6, 0.6, 0.08, ['CITY BUS'], '#ffffff', '#15803d', 74); lb.position.set(-0.6, 2.4, 1.64); g.add(lb);
  const dv = makeChar({ shirt: '#0ea5e9', pants: '#1e3a8a', cap: '#1e3a8a', skin: '#c68642', expr: 'worried', spk: null, scale: 0.8 }); dv.g.position.set(3.9, 0.9, 0.7); dv.g.rotation.y = Math.PI / 2; seat(dv, 0.9); g.add(dv.g);
  S.scene.add(g); return { g, wheels, drive(d) { wheels.forEach(w => w.rotation.z = -d / 0.65); } };
}
function duck(s = 1) {
  const g = new THREE.Group(); const Yl = lam('#fde047');
  const b = box(0.62, 0.38, 0.48, Yl, false, 0.035); b.position.y = 0.19; g.add(b);
  const tail = box(0.18, 0.2, 0.3, Yl, false, 0.03); tail.position.set(-0.36, 0.38, 0); tail.rotation.z = 0.5; g.add(tail);
  const hd = new THREE.Group(); hd.position.set(0.16, 0.5, 0); g.add(hd);
  const h = box(0.36, 0.34, 0.34, Yl, false, 0.035); h.position.y = 0.12; hd.add(h);
  const bk = box(0.2, 0.08, 0.22, lam('#f97316'), false, 0.02); bk.position.set(0.24, 0.08, 0); hd.add(bk);
  [-1, 1].forEach(z => { const e = box(0.06, 0.08, 0.04, lam('#111'), false, 0); e.position.set(0.12, 0.18, 0.15 * z); hd.add(e); });
  g.scale.setScalar(s); return { g, hd };
}
function teddy(s = 1) {
  const g = new THREE.Group(); const br = lam('#a16207'); const lt = lam('#fde68a');
  const b = box(0.5, 0.55, 0.4, br, false, 0.03); b.position.y = 0.28; g.add(b); const bl = box(0.3, 0.3, 0.05, lt, false, 0); bl.position.set(0, 0.25, 0.21); g.add(bl);
  const h = box(0.46, 0.42, 0.4, br, false, 0.03); h.position.y = 0.76; g.add(h);
  [-1, 1].forEach(s2 => { const e = box(0.15, 0.15, 0.1, br, false, 0.02); e.position.set(0.2 * s2, 1.0, 0); g.add(e); const ey = box(0.06, 0.06, 0.03, lam('#111'), false, 0); ey.position.set(0.1 * s2, 0.8, 0.21); g.add(ey); });
  const mz = box(0.18, 0.12, 0.06, lt, false, 0.015); mz.position.set(0, 0.68, 0.22); g.add(mz);
  const bw = box(0.3, 0.1, 0.06, lam('#ef4444'), false, 0.015); bw.position.set(0, 0.55, 0.22); g.add(bw);
  g.scale.setScalar(s); return g;
}

// ---------- sets ----------
function controlBox(S, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const cab = box(1.4, 2.2, 0.9, lam('#9ca3af')); cab.position.y = 1.1; g.add(cab);
  const tp = box(1.55, 0.14, 1.05, lam('#6b7280'), false, 0.03); tp.position.y = 2.27; g.add(tp);
  const lb = labelBox(1.25, 0.42, 0.05, ['JUNCTION'], '#7c3aed', '#ffffff', 64); lb.position.set(0, 1.8, 0.47); g.add(lb);
  const vents = [0, 1, 2].map(i => { const v = box(0.8, 0.06, 0.03, lam('#4b5563'), false, 0); v.position.set(0, 0.6 + i * 0.18, 0.46); g.add(v); return v; });
  const sock = box(0.1, 0.5, 0.5, lam('#1f2937'), false, 0.03); sock.position.set(-0.74, 1.3, 0.1); g.add(sock);
  const plug = new THREE.Group(); const pb = box(0.34, 0.36, 0.36, lam('#ef4444'), false, 0.03); plug.add(pb); [-1, 1].forEach(s => { const pr = box(0.16, 0.06, 0.06, lam('#e5e7eb'), false, 0); pr.position.set(0.24, 0.08 * s, 0); plug.add(pr); });
  S.scene.add(g); S.scene.add(plug);
  const cable = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), lam('#111827')); S.scene.add(cable);
  const sockW = V(x - 0.8, 1.3, z + 0.1);
  const api = { g, plug, sockW, setPlug(p) { plug.position.copy(p); const dx = p.x - sockW.x, dy = p.y - sockW.y, dz = p.z - sockW.z; const L = Math.max(0.05, Math.hypot(dx, dy, dz)); cable.scale.set(0.1, 0.1, L); cable.position.set((p.x + sockW.x) / 2, (p.y + sockW.y) / 2, (p.z + sockW.z) / 2); cable.lookAt(sockW); } };
  api.setPlug(V(sockW.x - 0.15, sockW.y, sockW.z)); plug.rotation.y = Math.PI; return api;
}
function junction(S, o = {}) {
  street(S, o.seed || 7);
  const sl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 3.3), lam('#ffffff')); sl.rotation.x = -Math.PI / 2; sl.position.set(0.9, 0.036, 4.75); S.scene.add(sl);
  for (let z = 3.5; z < 10; z += 0.95) { const s = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.5), lam('#f8fafc')); s.rotation.x = -Math.PI / 2; s.position.set(2.5, 0.035, z); S.scene.add(s); }
  const L = makeLight({ lamp: o.lamp || 'red', expr: o.expr || 'flat', spk: o.spk }); L.g.position.set(2.6, 0, 2.4); L.head.rotation.y = o.ry ?? -0.5; S.scene.add(L.g);
  const cb = controlBox(S, 5.8, 1.0);
  flowers(S, -3, 0.5, 6, 3); flowers(S, 9, 0.5, 5, 9);
  return { L, cb };
}
function busInside(S) {
  room(S, 7.6, 16, 4.8, '#e0f2fe', '#475569', { light: 20, ceil: '#cbd5e1' });
  [-1, 1].forEach(s => { for (let i = 0; i < 6; i++) { const w = box(0.08, 1.2, 1.9, lam('#7dd3fc', { emissive: 0x224455 }), false, 0.03); w.position.set(3.68 * s, 2.9, -6.6 + i * 2.6); S.scene.add(w); } });
  const rail = box(7.4, 0.1, 0.1, lam('#facc15'), false, 0.02); rail.position.set(0, 4.1, -1.5); S.scene.add(rail);
  const dash = box(7.4, 1.4, 0.7, lam('#1f2937')); dash.position.set(0, 0.7, 1.9); S.scene.add(dash);
  const sw = mesh(new THREE.TorusGeometry(0.45, 0.08, 6, 16), lam('#111827'), 0.025); sw.position.set(-1.5, 2.05, 0.95); sw.rotation.x = -1.0; S.scene.add(sw);
  const seats = [];
  [[1.8, -1.4], [-1.8, -4.0], [1.8, -4.0], [-1.8, -6.6], [1.8, -6.6]].forEach(([x, z]) => { const s = box(1.6, 0.9, 1.0, lam('#2563eb')); s.position.set(x, 0.45, z); S.scene.add(s); const bk = box(1.6, 1.4, 0.2, lam('#1d4ed8')); bk.position.set(x, 1.4, z - 0.6); S.scene.add(bk); seats.push([x, z]); });
  return { seats };
}
function peds(S, n, seed = 1, x0 = -9) { return Array.from({ length: n }, (_, i) => { const c = folk(i + seed); const dir = i % 2 ? -1 : 1; c.g.position.set(x0 + i * 6, 0, 0.9 + (i % 2) * 1.1); c.g.rotation.y = dir * Math.PI / 2; S.scene.add(c.g); return { c, dir, x: x0 + i * 6, i }; }); }
function walkPeds(ps, lt, sp = 1.4) { ps.forEach(({ c, dir, x, i }) => { c.g.position.x = x + dir * lt * sp; c.walk(lt + i * 0.3, 0.45); }); }
function bubble(x, y, kind, s) {
  if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.roundRect(-140, -120, 280, 230, 50); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-70, 100); ctx.lineTo(-120, 175); ctx.lineTo(-20, 108); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillRect(-72, 95, 56, 14);
  ctx.lineWidth = 7;
  if (kind === 'bear') {
    ctx.fillStyle = '#a16207'; [[-48, -52], [48, -52]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a, b, 26, 0, 7); ctx.fill(); ctx.stroke(); });
    ctx.beginPath(); ctx.arc(0, 0, 66, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.ellipse(0, 24, 32, 24, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; [-24, 24].forEach(a => { ctx.beginPath(); ctx.arc(a, -12, 8, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.ellipse(0, 14, 11, 8, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#f472b6'; ctx.beginPath(); ctx.moveTo(80, -70); ctx.arc(72, -78, 10, 0, Math.PI, true); ctx.arc(92, -78, 10, 0, Math.PI, true); ctx.lineTo(82, -52); ctx.closePath(); ctx.fill();
  } else if (kind === 'sock') {
    ctx.fillStyle = '#f472b6'; ctx.beginPath(); ctx.moveTo(-40, -80); ctx.lineTo(20, -80); ctx.lineTo(20, 10); ctx.lineTo(60, 30); ctx.quadraticCurveTo(80, 60, 50, 75); ctx.lineTo(-20, 75); ctx.quadraticCurveTo(-45, 70, -40, 40); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.fillRect(-36, -70, 52, 12); ctx.fillRect(-36, -46, 52, 12);
    ctx.fillStyle = '#60a5fa'; [[78, -40], [96, 0]].forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(a, b - 22); ctx.quadraticCurveTo(a + 14, b, a, b + 10); ctx.quadraticCurveTo(a - 14, b, a, b - 22); ctx.fill(); ctx.stroke(); });
  } else if (kind === 'duck') {
    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.ellipse(-10, 30, 72, 42, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(30, -30, 36, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.moveTo(60, -30); ctx.lineTo(95, -22); ctx.lineTo(60, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(38, -40, 7, 0, 7); ctx.fill();
    ctx.fillStyle = '#7c3aed'; [[-80, -70], [-45, -95]].forEach(([a, b]) => { ctx.beginPath(); ctx.ellipse(a, b, 13, 10, -0.4, 0, 7); ctx.fill(); ctx.fillRect(a + 9, b - 42, 6, 42); });
  }
  ctx.restore();
}
function popS(lt, t0) { return lt < t0 ? 0 : back(clamp((lt - t0) / 0.28)); }
function redTint(a) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(255,${Math.round(200 - a * 200)},${Math.round(200 - a * 200)},1)`; ctx.globalAlpha = a; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function sparks(x, y, lt, t0, dur = 0.6) { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.3; const r = 40 + k * 260; star(x + Math.cos(a) * r, y - Math.abs(Math.sin(a)) * r + k * k * 200, 30 * (1 - k) + 6, 1 - k, '#fde047'); } }
function taxiDriver(o = {}) { return makeChar({ shirt: '#f8fafc', pants: '#334155', hair: '#111', skin: '#8d5a3b', expr: 'neutral', spk: 't', collar: '#facc15', scale: 0.72, ...o }); }
function carDriver(i, o = {}) { return folk(i, { scale: 0.72, ...o }); }
function mayorCar(o = {}) { const m = mayor({ scale: 0.72, ...o }); const c = makeCar('#3b82f6', { convertible: true, driver: m }); const d = duck(1.0); d.g.position.set(0.8, 1.68, 0.45); c.g.add(d.g); c.duck = d; return c; }

// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    const { L } = junction(S, { lamp: 'green', expr: 'neutral' }); const c1 = makeCar('#ef4444', { driver: carDriver(0) }); c1.g.position.z = 4.8; S.scene.add(c1.g);
    const c2 = makeCar('#a855f7', { driver: carDriver(1) }); c2.g.position.z = 8.3; c2.g.rotation.y = Math.PI; S.scene.add(c2.g); const c3 = makeCar('#14b8a6', { driver: carDriver(2) }); c3.g.position.z = 4.8; S.scene.add(c3.g);
    const ps = peds(S, 4, 1, -10);
    return (lt, d) => { c1.g.position.x = -14 + lt * 9; c1.drive(lt * 9); c2.g.position.x = 16 - lt * 8; c2.drive(-lt * 8); c3.g.position.x = -26 + lt * 9; c3.drive(lt * 9); walkPeds(ps, lt);
      L.head.rotation.y = -0.5 + Math.sin(lt * 2.2) * 0.35; L.setExpr(lt % 1.5 < 0.12 ? 'blink' : (Math.sin(lt * 2.2) > 0 ? 'side' : 'sideL'));
      const p = ease(clamp(lt / d)); look(lerp(-7, -1.5, p), lerp(12, 7.5, p), lerp(30, 19, p), 1.2, lerp(3.4, 5.0, p), 1); };
  },
  lightWake(S) {
    const { L } = junction(S, { lamp: 'green', expr: 'neutral', ry: -0.3 }); const c1 = makeCar('#ef4444', { driver: carDriver(0, { expr: 'worried' }) }); c1.g.position.z = 4.8; S.scene.add(c1.g);
    post = (lt) => { if (lt > 0.8 && lt < 1.3) shockLines(...proj(2.6, 7.6, 2.6).slice(0, 2), lt, '#ff7a7a'); };
    return (lt, d) => { L.setLamp(lt < 0.35 ? 'green' : lt < 0.8 ? 'yellow' : 'red'); const k = ease(clamp((lt - 0.85) / 0.4)); L.head.rotation.y = lerp(-0.3, -0.85, k);
      const bump = lt > 0.8 ? Math.sin((lt - 0.8) * 18) * 0.05 * Math.exp(-(lt - 0.8) * 5) : 0; L.head.scale.set(1 - bump, 1 + bump, 1);
      L.setExpr(lt < 0.8 ? 'neutral' : lt < 1.4 ? 'side' : 'smug'); L.brows(lt > 1.4 ? 0.35 : 0, lt > 1.4 ? -0.2 : 0);
      const ck = clamp(lt / 1.6); c1.g.position.x = lerp(-11, -2.2, easeOut(ck)); c1.drive(lerp(-11, -2.2, easeOut(ck))); c1.g.rotation.z = ck >= 1 ? -0.03 * Math.sin((lt - 1.6) * 12) * Math.exp(-(lt - 1.6) * 4) : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.6, -0.8, p), lerp(6.6, 7.2, p), lerp(10.2, 7.4, p), 2.3, 7.0, 2.4, lt > 0.8 && lt < 1.0 ? 0.04 : 0, lt); };
  },
  driversWorry(S) {
    const { L } = junction(S, { lamp: 'red', expr: 'smug', ry: -1.0 }); L.brows(0.35, -0.2);
    const cs = [[-2.2, '#ef4444', 0], [-7.8, '#f97316', 3], [-13.4, '#14b8a6', 4]].map(([x, col, i]) => { const c = makeCar(col, { driver: carDriver(i, { expr: 'worried' }) }); c.g.position.set(x, 0, 4.8); S.scene.add(c.g); return c; });
    post = (lt) => { redTint(0.18 + Math.sin(lt * 4) * 0.04); sweat(lt, -7.95, 3.0, 5.7, 0.2); sweat(lt, -2.35, 3.0, 5.7, 0.5); };
    return (lt, d) => { cs.forEach((c, i) => { c.drv.head.rotation.y = -0.7 + Math.sin(lt * 3 + i * 2) * 0.3; c.drv.head.rotation.x = -0.2; c.drv.armL.rotation.x = -1.2; c.drv.armR.rotation.x = -1.2 + Math.sin(lt * 14 + i) * 0.08; c.g.rotation.x = Math.sin(lt * 20 + i) * 0.006; c.drv.setExpr(i === 1 && lt > 0.7 ? 'nervous' : 'worried'); });
      const p = ease(clamp(lt / d)); look(lerp(-5.4, -6.2, p), 3.3, lerp(10.6, 10.0, p), -7.4, 2.5, 5.2); };
  },
  witnessShout(S) {
    const { L } = junction(S, { lamp: 'red', expr: 'smug', ry: -0.9 }); L.brows(0.35, -0.2); const w = WIT(); w.g.position.set(1.0, 0, 1.4); w.g.rotation.y = 0.15; S.scene.add(w.g); const T = 0.15;
    const c1 = makeCar('#ef4444', { driver: carDriver(0, { expr: 'worried' }) }); c1.g.position.set(-2.2, 0, 4.8); S.scene.add(c1.g);
    const ps = peds(S, 3, 2, -8);
    post = (lt) => { if (lt > T && lt < T + 0.9) shockLines(...proj(1.0, 3.1, 1.4).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { walkPeds(ps, lt, 0.8);
      if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0; L.head.rotation.y = -0.9 + 0.5 * ease(clamp((lt - 0.6) / 0.5));
      look(lerp(2.2, 1.8, easeOut(clamp(lt / d))), 3.7, lerp(12.0, 9.4, easeOut(clamp(lt / 1.0))), 1.4, 3.3, 1.4, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  taxiStop(S) {
    const { L } = junction(S, { lamp: 'red', expr: 'flat', ry: -0.4 }); const tx = makeCar('#facc15', { taxi: true, driver: taxiDriver({ spk: null, expr: 'smile' }) }); tx.g.position.z = 4.8; S.scene.add(tx.g);
    const c2 = makeCar('#a855f7', { driver: carDriver(1) }); c2.g.position.z = 8.3; c2.g.rotation.y = Math.PI; S.scene.add(c2.g);
    return (lt, d) => { const k = clamp(lt / 1.0); const x = lerp(-15, -2.2, easeOut(k)); tx.g.position.x = x; tx.drive(x); tx.g.rotation.z = k >= 1 ? -0.04 * Math.sin((lt - 1.0) * 12) * Math.exp(-(lt - 1.0) * 4) : 0;
      c2.g.position.x = 16 - lt * 7; c2.drive(-lt * 7);
      L.head.rotation.y = lerp(-0.4, -1.15, ease(clamp((lt - 0.3) / 0.5))); L.head.rotation.x = 0.12 * ease(clamp((lt - 0.5) / 0.5)); L.brows(0.2);
      tx.drv.setExpr(lt > 0.9 ? 'shock' : 'smile'); tx.drv.head.rotation.y = lt > 0.9 ? -0.6 : 0; tx.drv.head.rotation.x = lt > 0.9 ? -0.3 : 0;
      const p = ease(clamp(lt / d)); look(lerp(-1.0, -0.3, p), lerp(5.4, 5.8, p), lerp(19, 16.5, p), 0.2, 4.4, 3.5); };
  },
  lightTaxi(S) {
    const { L } = junction(S, { lamp: 'red', expr: 'flat', ry: -1.15 }); const tx = makeCar('#facc15', { taxi: true, driver: taxiDriver({ spk: null, expr: 'shock' }) }); tx.g.position.set(-2.2, 0, 4.8); S.scene.add(tx.g);
    post = (lt) => bubble(800, 330, 'bear', popS(lt, 0.45) * 0.95);
    return (lt, d) => { L.head.rotation.x = 0.1; L.brows(0.15 + Math.sin(lt * 2) * 0.05); L.setExpr(lt > 1.4 && lt < 1.55 ? 'blink' : 'flat');
      const p = ease(clamp(lt / d)); faceCam(L, lerp(4.6, 3.9, p), lerp(0.4, 0.1, p), lerp(0.3, 0.1, p), 3.0); };
  },
  taxiReact(S) {
    junction(S, { lamp: 'red', ry: -1.1 }); const tx = makeCar('#facc15', { taxi: true, driver: taxiDriver({ expr: 'shock' }) }); tx.g.position.set(-2.2, 0, 4.8); S.scene.add(tx.g); const d = tx.drv;
    const td = teddy(0.9); td.position.set(0.75, 1.68, -0.4); td.rotation.y = Math.PI / 2; tx.g.add(td);
    post = (lt) => redTint(0.16 + Math.sin(lt * 5) * 0.04);
    return (lt, dd) => { d.setExpr(lt < 0.35 ? 'shock' : 'angry'); d.head.rotation.y = -0.9 + Math.sin(lt * 6) * 0.1; d.head.rotation.x = -0.15;
      d.armL.rotation.x = lt > 0.35 ? -0.3 : -1.2; d.armR.rotation.x = lt > 0.35 ? -0.3 : -1.2; d.armL.rotation.z = lt > 0.35 ? -2.3 + Math.sin(lt * 14) * 0.3 : -0.3; d.armR.rotation.z = lt > 0.35 ? 2.3 - Math.sin(lt * 14) * 0.3 : 0.3;
      d.g.position.y = 0.25 + (lt > 0.35 && lt < 0.6 ? 0.08 : 0); tx.g.rotation.x = Math.sin(lt * 18) * 0.01;
      const p = ease(clamp(lt / dd)); look(lerp(0.2, -0.3, p), 3.2, lerp(9.9, 9.3, p), -2.1, 2.4, 5.0, lt > 0.35 && lt < 0.55 ? 0.03 : 0, lt); };
  },
  reporterStreet(S) {
    const { L } = junction(S, { lamp: 'red', expr: 'smug', ry: -0.6 }); L.brows(0.3, -0.2); const tx = makeCar('#facc15', { taxi: true, driver: taxiDriver({ spk: null, expr: 'worried' }) }); tx.g.position.set(-2.2, 0, 4.8); S.scene.add(tx.g);
    const r = reporter(0.6, 7.8, 0.1); S.scene.add(r.g); const T = 2.2;
    post = (lt) => { if (lt > T && lt < T + 0.3) star(...proj(2.6, 8.7, 3.0).slice(0, 2), 70, 1); };
    return (lt, d) => { tx.drv.armL.rotation.x = tx.drv.armR.rotation.x = -2.7; tx.drv.armL.rotation.z = 0.25; tx.drv.armR.rotation.z = -0.25; tx.drv.head.rotation.x = 0.3;
      r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.armL.rotation.x = Math.sin(lt * 2) * 0.1; r.setExpr('flat'); L.setExpr(lt > T && lt < T + 0.25 ? 'blink' : 'smug'); L.head.rotation.y = -0.6 + Math.sin(lt * 0.8) * 0.08;
      const p = ease(clamp(lt / d)); look(lerp(1.0, 0.8, p), 3.4, lerp(18.0, 16.4, p), 0.9, 3.7, 5.0); };
  },
  tiptoeCars(S) {
    const { L } = junction(S, { lamp: 'red', expr: 'smug', ry: -1.45 }); L.brows(0.35, -0.2);
    const a = makeCar('#ef4444', { driver: carDriver(0, { expr: 'shock' }) }); a.g.position.z = 4.8; S.scene.add(a.g);
    const b = makeCar('#22c55e', { driver: carDriver(2, { expr: 'worried' }) }); S.scene.add(b.g);
    const c = makeCar('#a855f7', { driver: carDriver(4, { expr: 'worried' }) }); c.g.position.set(-25, 0, 4.8); S.scene.add(c.g);
    const np = labelBox(1.3, 1.0, 0.05, ['NEWS'], '#f8fafc', '#111', 110); np.position.set(0.55, 2.4, 0.45); np.rotation.y = Math.PI / 2; c.g.add(np);
    return (lt, d) => { const ax = lerp(-4.5, -13, easeIn(clamp(lt / 2.8))); a.g.position.x = ax; a.drive(ax); a.g.rotation.z = 0.02;
      const u = ease(clamp((lt - 0.2) / 2.4)); const ang = Math.PI * u; b.g.position.set(-17 + Math.sin(ang) * 1.75, 0, 6.55 - Math.cos(ang) * 1.75); b.g.rotation.y = -ang; b.drive(lt * 4);
      c.g.position.y = Math.abs(Math.sin(lt * 10)) * 0.03; np.position.y = 2.4 + Math.sin(lt * 9) * 0.04;
      L.head.rotation.y = -1.45 + Math.sin(lt * 1.5) * 0.12; L.setExpr(lt % 1.4 < 0.1 ? 'blink' : 'smug');
      const p = ease(clamp(lt / d)); look(lerp(6.8, 6.0, p), lerp(10.8, 10.0, p), lerp(3.4, 4.2, p), -12, 0.5, 5.6); };
  },
  busArrive(S) {
    const { L } = junction(S, { lamp: 'red', expr: 'flat', ry: -0.5 }); const bs = makeBus(S); bs.g.position.z = 4.8;
    return (lt, d) => { const k = clamp(lt / 1.0); const x = lerp(-20, -5.6, easeOut(k)); bs.g.position.x = x; bs.drive(x); bs.g.rotation.z = k >= 1 ? -0.03 * Math.sin((lt - 1.0) * 10) * Math.exp(-(lt - 1.0) * 3) : 0;
      L.head.rotation.y = lerp(-0.5, -1.2, ease(clamp((lt - 0.2) / 0.5))); L.head.rotation.x = 0.1; L.brows(0.2);
      const p = ease(clamp(lt / d)); look(lerp(-1.8, -1.4, p), lerp(4.6, 5.0, p), lerp(19.5, 18.5, p), -1.2, 3.6, 3.5); };
  },
  lightBus(S) {
    const { L } = junction(S, { lamp: 'red', expr: 'flat', ry: -1.2 }); const bs = makeBus(S); bs.g.position.set(-5.6, 0, 4.8);
    post = (lt) => bubble(810, 330, 'sock', popS(lt, 0.35) * 0.95);
    return (lt, d) => { L.head.rotation.x = 0.08; L.brows(0.1, 0.3); L.setExpr('flat');
      const p = ease(clamp(lt / d)); faceCam(L, lerp(4.4, 3.9, p), lerp(-0.4, -0.2, p), lerp(-1.3, -1.1, p), 3.0); };
  },
  busDriverHat(S) {
    busInside(S); const dv = makeChar({ shirt: '#0ea5e9', pants: '#1e3a8a', hair: '#111', skin: '#c68642', expr: 'worried', spk: null, collar: '#e0f2fe' }); dv.g.position.set(-1.5, 0, 0); seat(dv, -0.1); S.scene.add(dv.g);
    const hat = new THREE.Group(); const cr = box(1.18, 0.5, 1.18, lam('#1e3a8a')); cr.position.y = 0.25; hat.add(cr); const br = box(1.2, 0.1, 0.55, lam('#1e3a8a')); br.position.set(0, 0.02, 0.8); hat.add(br); const bd = box(0.3, 0.25, 0.05, lam('#facc15'), false, 0.02); bd.position.set(0, 0.28, 0.6); hat.add(bd); hat.position.y = 1.08; dv.head.add(hat);
    const ps = [[1.8, -1.4, 0], [-1.8, -4.0, 3], [1.8, -4.0, 4], [-1.8, -6.6, 5]].map(([x, z, i]) => { const c = folk(i, { expr: 'neutral' }); c.g.position.set(x, 0, z); seat(c, -0.15); S.scene.add(c.g); return c; });
    post = (lt) => { sweat(lt, -0.9, 3.7, 0.3, 1.0); };
    return (lt, d) => { const k = ease(clamp((lt - 0.15) / 0.55)); hat.position.y = lerp(1.08, 0.3, k); hat.scale.set(lerp(1, 1.08, k), lerp(1, 1.7, k), lerp(1, 1.08, k));
      const up = lt < 0.8 ? Math.sin(clamp(lt / 0.8) * Math.PI) : 0; dv.armL.rotation.x = dv.armR.rotation.x = -1.0 - up * 1.8; dv.armL.rotation.z = -0.3 * up; dv.armR.rotation.z = 0.3 * up;
      dv.g.rotation.z = lt > 0.8 ? Math.sin(lt * 22) * 0.015 : 0; dv.head.rotation.x = lt > 0.8 ? 0.15 : 0;
      ps.forEach((c, i) => { const t = clamp((lt - 0.4 - i * 0.12) / 0.3); c.head.rotation.y = lerp(0, i % 2 ? 0.6 : -0.6, ease(t)) * (c.g.position.x > 0 ? 1 : -1); c.setExpr(t > 0.5 ? 'flat' : 'neutral'); });
      const p = ease(clamp(lt / d)); look(lerp(-0.3, -0.6, p), 3.3, lerp(6.9, 6.5, p), -1.2, 2.6, -1.5); };
  },
  witnessStare(S) {
    const { L } = junction(S, { lamp: 'red', expr: 'smug', ry: -1.0 }); L.brows(0.3, -0.2); const bs = makeBus(S); bs.g.position.set(-5.6, 0, 4.8);
    const w = WIT(); w.g.position.set(1.6, 0, 11.2); w.g.rotation.y = 0.1; S.scene.add(w.g);
    post = (lt) => { if (lt < 0.25) impactFlash(lt, 0); };
    return (lt, d) => { const T = 0.15; w.setExpr(lt < T ? 'flat' : 'angry'); if (lt > T) { w.armR.rotation.x = -1.4 + Math.sin(lt * 7) * 0.4; w.armR.rotation.z = 0.3; w.armL.rotation.z = -0.5 - Math.sin(lt * 7) * 0.3; w.head.rotation.y = Math.sin(lt * 5) * 0.2; }
      w.g.position.y = lt > T && lt < 0.6 ? Math.abs(Math.sin((lt - T) * 7)) * 0.15 : 0;
      const p = ease(clamp(lt / d)); look(lerp(2.6, 2.2, p), 4.0, lerp(21.0, 19.4, p), 0.6, 3.6, 8.0, lt < 0.25 ? 0.05 : 0, lt); };
  },
  mayorWalk(S) {
    const { L } = junction(S, { lamp: 'red', expr: 'smug', ry: -0.6 }); L.brows(0.3, -0.2); const m = mayor({ expr: 'angry', spk: null }); m.g.position.z = 1.5; m.g.rotation.y = Math.PI / 2; S.scene.add(m.g);
    const ps = peds(S, 3, 3, -14); ps.forEach(p => p.c.g.position.z = 0.4);
    return (lt, d) => { const x = lerp(-5.0, 1.0, lt / d); m.g.position.x = x; m.walk(lt * 1.3, 0.7); m.armL.rotation.x *= 1.3; m.armR.rotation.x *= 1.3; m.head.rotation.y = -0.3; walkPeds(ps, lt, 0.9);
      L.head.rotation.y = L.aim(x, 1.5) * 0.5 - 0.3; L.setExpr('side');
      look(x + 1.4, 3.8, 10.5, x + 1.2, 3.4, 1.5); };
  },
  reporterFollow(S) {
    const { L, cb } = junction(S, { lamp: 'red', expr: 'smug', ry: 0.4 }); const m = mayor({ expr: 'angry', spk: null }); m.g.rotation.y = Math.PI / 2; S.scene.add(m.g);
    const r = reporter(0, 1.9, Math.PI / 2); S.scene.add(r.g);
    return (lt, d) => { const k = clamp(lt / d); const x = lerp(3.0, 4.1, k); m.g.position.set(x, 0, 3.0); m.walk(lt * 1.3, 0.6); r.g.position.set(x - 2.6, 0, 3.3); r.walk(lt * 1.3, 0.4); r.armR.rotation.x = -1.55; r.armR.rotation.z = -0.15;
      L.head.rotation.y = 0.4 + Math.sin(lt * 2) * 0.1;
      const p = ease(k); look(lerp(2.4, 3.0, p), 3.6, lerp(12.0, 11.4, p), lerp(1.9, 2.8, p), 3.0, 2.8); };
  },
  mayorUnplug(S) {
    const { L, cb } = junction(S, { lamp: 'red', expr: 'flat', ry: 0.5 }); const m = mayor({ expr: 'angry' }); m.g.position.set(3.7, 0, 1.95); m.g.rotation.y = 1.2; S.scene.add(m.g);
    const T = 0.55;
    post = (lt) => { const [sx, sy] = proj(cb.sockW.x, cb.sockW.y, cb.sockW.z); sparks(sx, sy, lt, T, 0.7); impactFlash(lt, T); if (lt > 1.9) sparkleAt([[2.6, 6.9, 3.2], [2.6, 7.9, 3.2], [2.6, 5.9, 3.2]], lt, 0.8); };
    return (lt, d) => { const pull = clamp((lt - 0.25) / (T - 0.25));
      m.armR.rotation.x = lt < T ? -1.45 : lerp(-1.45, -0.6, easeOut(clamp((lt - T) / 0.3))); m.armL.rotation.x = lt < T ? -1.2 : -0.9 + Math.sin(lt * 12) * 0.3; m.g.rotation.z = lt < T ? pull * 0.06 : 0.06 * Math.exp(-(lt - T) * 4);
      m.g.position.x = 3.7 - (lt > T ? 0.25 * easeOut(clamp((lt - T) / 0.3)) : 0);
      if (lt < 0.3) cb.setPlug(V(cb.sockW.x - 0.15, cb.sockW.y, cb.sockW.z)); else { S_upd(m); const h = m.armR.localToWorld(V(0, -1.2, 0.2)); const base = V(cb.sockW.x - 0.15, cb.sockW.y, cb.sockW.z); cb.setPlug(lt < T ? base.lerp(h, pull * 0.3) : h); }
      m.setExpr(lt > 2.2 ? 'shock' : 'angry'); m.head.rotation.x = lt > 2.2 ? -0.35 : 0; m.head.rotation.y = lt > 2.2 ? -0.4 : 0;
      if (lt > 1.9) { const ph = Math.floor((lt - 1.9) * 8) % 3; L.setLamp(['red', 'yellow', 'green'][ph]); L.setExpr('happy'); } else L.setExpr('flat');
      L.head.rotation.z = lt > 1.9 ? Math.sin(lt * 10) * 0.06 : 0;
      const p = ease(clamp(lt / d)); look(lerp(5.0, 4.7, p), 3.9, lerp(11.6, 10.8, p), 4.0, 3.6, 1.8, lt > T && lt < T + 0.3 ? 0.06 : 0, lt); };
  },
  reporterCam(S) {
    const { L, cb } = junction(S, { lamp: 'red', expr: 'smug', ry: 0.3 }); L.brows(0.3, -0.2); const m = mayor({ expr: 'worried', spk: null }); m.g.position.set(3.6, 0, 1.95); m.g.rotation.y = 0.4; S.scene.add(m.g);
    const r = reporter(0.8, 7.6, -2.0); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.25 * clamp(lt / 3));
    return (lt, d) => { S_upd(m); cb.setPlug(m.armR.localToWorld(V(0, -1.2, 0.2))); m.armR.rotation.x = -0.9; m.head.rotation.x = -0.3; m.head.rotation.y = -0.3 + Math.sin(lt) * 0.05;
      L.head.rotation.y = 0.3 + Math.sin(lt * 0.7) * 0.15; L.setExpr(lt % 2 < 0.1 ? 'blink' : 'smug');
      const k = easeOut(clamp(lt / 0.5)); r.g.rotation.y = lerp(-1.4, 0, k); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat');
      const z = lerp(16.0, 11.4, ease(clamp((lt - 0.3) / (d - 0.3)))); look(0.9, 3.4, z, 1.0, 2.9, 7.4); };
  },
  mayorDrive(S) {
    street(S, 12); const mc = mayorCar({ expr: 'smile', spk: null }); mc.g.position.z = 4.8; S.scene.add(mc.g); const ps = peds(S, 4, 4, -26);
    return (lt, d) => { const x = lerp(-22, -9, easeOut(clamp(lt / d))); mc.g.position.x = x; mc.drive(x); walkPeds(ps, lt, 1.0); mc.drv.head.rotation.z = Math.sin(lt * 6) * 0.08; mc.drv.armL.rotation.x = mc.drv.armR.rotation.x = -1.3;
      mc.duck.hd.rotation.z = Math.sin(lt * 9) * 0.25; mc.duck.g.position.y = 1.68 + Math.abs(Math.sin(lt * 9)) * 0.05;
      look(x + 2.2, 3.0, 11.0, x + 0.4, 2.2, 4.8); };
  },
  lightTurnsRed(S) {
    const { L } = junction(S, { lamp: 'green', expr: 'neutral', ry: -0.2 }); const mc = mayorCar({ expr: 'smile', spk: null }); mc.g.position.z = 4.8; S.scene.add(mc.g); const T = 0.7;
    post = (lt) => { if (lt > T && lt < T + 0.6) shockLines(...proj(2.6, 7.6, 2.6).slice(0, 2), lt, '#ff3b3b'); if (lt > T) redTint(0.12 * clamp((lt - T) / 0.3)); };
    return (lt, d) => { L.setLamp(lt < T ? 'green' : 'red'); L.head.rotation.y = lt < T ? -0.2 : lerp(-0.2, -1.3, back(clamp((lt - T) / 0.3))); L.setExpr(lt < T ? 'neutral' : 'flat'); L.brows(lt < T ? 0 : 0.4); L.head.rotation.x = lt > T ? 0.12 : 0;
      const k = clamp(lt / 1.6); const x = lerp(-10, -2.2, easeOut(k)); mc.g.position.x = x; mc.drive(x); mc.g.rotation.z = k >= 1 ? -0.04 * Math.sin((lt - 1.6) * 12) * Math.exp(-(lt - 1.6) * 4) : 0; mc.drv.setExpr(lt > 1.6 ? 'worried' : 'smile');
      const p = ease(clamp(lt / d)); look(lerp(-1.9, -1.4, p), 1.6, lerp(13.0, 12.0, p), 0.2, 4.3, 2.6, lt > T && lt < T + 0.25 ? 0.05 : 0, lt); };
  },
  revealCU(S) {
    const { L } = junction(S, { lamp: 'red', expr: 'flat', ry: -1.3 }); const mc = mayorCar({ spk: null }); mc.g.position.set(-2.2, 0, 4.8); S.scene.add(mc.g);
    post = (lt) => bubble(800, 330, 'duck', popS(lt, 1.8) * 0.95);
    return (lt, d) => { L.head.rotation.x = 0.1; L.brows(0.25); L.setExpr('flat');
      const p = ease(clamp(lt / d)); faceCam(L, lerp(4.2, 3.4, p), 0, 0.05, 3.05); };
  },
  holdReact(S) {
    junction(S, { lamp: 'red', ry: -1.3 }); const mc = mayorCar({ expr: 'flat', spk: null }); mc.g.position.set(-2.2, 0, 4.8); S.scene.add(mc.g);
    post = (lt) => { redTint(0.18); vignette(0.35); };
    mc.duck.hd.rotation.y = Math.PI; return (lt, d) => { mc.drv.armL.rotation.x = mc.drv.armR.rotation.x = -1.3; mc.drv.head.rotation.y = -0.35; mc.drv.setExpr(lt > 0.8 && lt < 0.92 ? 'flat' : 'flat');
      look(lerp(1.2, 1.0, lt / d), 3.5, lerp(7.9, 7.7, lt / d), -2.3, 2.5, 5.25); };
  },
  duckCU(S) {
    junction(S, { lamp: 'red', ry: -1.3 }); const mc = mayorCar({ expr: 'flat', spk: null }); mc.g.position.set(-2.2, 0, 4.8); S.scene.add(mc.g); mc.duck.g.scale.setScalar(1.25);
    post = (lt) => { redTint(0.18); };
    return (lt, d) => { mc.drv.armL.rotation.x = mc.drv.armR.rotation.x = -1.3; mc.drv.head.rotation.y = -0.35 + 0.4 * ease(clamp((lt - 0.7) / 0.4)); mc.drv.setExpr('flat');
      mc.duck.hd.rotation.y = lerp(Math.PI, 0.25, ease(clamp((lt - 0.3) / 0.6)));
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.7, p), 3.1, lerp(6.7, 6.5, p), -1.6, 2.15, 5.25); };
  },
  allRed(S) {
    street(S, 21); const Ls = [-24, -12, 0, 12].map((x, i) => { const l = makeLight({ lamp: 'green', expr: 'neutral', spk: null }); l.g.position.set(x, 0, 2.4); l.head.rotation.y = -1.25; S.scene.add(l.g); return l; });
    const mc = mayorCar({ expr: 'worried', spk: null }); mc.g.position.set(-29, 0, 4.8); S.scene.add(mc.g);
    const o1 = makeCar('#f97316', { driver: carDriver(3) }); o1.g.position.z = 8.3; o1.g.rotation.y = Math.PI; S.scene.add(o1.g);
    const o2 = makeCar('#14b8a6', { driver: carDriver(5) }); o2.g.position.z = 8.3; o2.g.rotation.y = Math.PI; S.scene.add(o2.g);
    const k1 = kid(1); k1.g.position.z = 1.4; k1.g.rotation.y = Math.PI / 2; S.scene.add(k1.g);
    post = (lt) => { Ls.forEach((l, i) => { const t0 = 0.3 + i * 0.4; if (lt > t0 && lt < t0 + 0.3) { const p = l.facePt(0.6, 2.65); star(...proj(p.x, p.y, p.z).slice(0, 2), 60, 1, '#ff8a8a'); } }); };
    return (lt, d) => { Ls.forEach((l, i) => { const t0 = 0.3 + i * 0.4; l.setLamp(lt > t0 ? 'red' : 'green'); l.setExpr(lt > t0 ? 'smug' : 'neutral'); l.head.rotation.y = -1.25 + (lt > t0 ? 0 : 0.3); });
      o1.g.position.x = 0 - lt * 8; o1.drive(-lt * 8); o2.g.position.x = 14 - lt * 8; o2.drive(-lt * 8);
      k1.g.position.x = -32 + lt * 5; k1.walk(lt, 0.7);
      mc.g.rotation.z = Math.sin(lt * 14) * 0.008; mc.drv.head.rotation.y = Math.sin(lt * 2) * 0.4;
      const p = ease(clamp(lt / d)); look(lerp(-41, -40, p), lerp(7.0, 8.4, p), lerp(6.4, 6.8, p), lerp(-14, -12, p), 1.4, 4.4); };
  },
  mayorStuck(S) {
    junction(S, { lamp: 'red', ry: -1.3 }); const mc = mayorCar({ expr: 'angry' }); mc.g.position.set(-2.2, 0, 4.8); S.scene.add(mc.g); const m = mc.drv;
    post = (lt) => { redTint(0.16 + Math.sin(lt * 4) * 0.03); };
    return (lt, d) => { const sh = lt < 1.8; m.setExpr(sh ? 'angry' : 'worried'); m.armL.rotation.x = sh ? -2.4 + Math.sin(lt * 12) * 0.3 : -1.3; m.armR.rotation.x = sh ? -2.4 - Math.sin(lt * 12) * 0.3 : -1.3; m.armL.rotation.z = sh ? -0.35 : 0; m.armR.rotation.z = sh ? 0.35 : 0;
      m.head.rotation.y = -0.5; m.head.rotation.x = lt > 1.9 ? lerp(0, 0.45, ease(clamp((lt - 1.9) / 0.3))) : -0.1; m.g.position.y = 0.25 + (sh ? Math.abs(Math.sin(lt * 8)) * 0.04 : 0);
      mc.g.rotation.x = Math.sin(lt * 16) * 0.008; mc.duck.hd.rotation.y = 0.25;
      const p = ease(clamp(lt / d)); look(lerp(1.2, 0.8, p), 3.6, lerp(8.6, 8.2, p), -2.3, 2.5, 5.2); };
  },
  reporterLower(S) {
    const { L } = junction(S, { lamp: 'red', expr: 'smug', ry: -0.6 }); L.brows(0.3, -0.2); const mc = mayorCar({ expr: 'worried', spk: null }); mc.g.position.set(-2.2, 0, 4.8); S.scene.add(mc.g); mc.drv.head.rotation.x = 0.45;
    const r = reporter(0.6, 7.8, 0.1); S.scene.add(r.g);
    return (lt, d) => { const T = 0.5; const k = easeOut(clamp((lt - T) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 2.0 ? 0.12 : 0; r.setExpr('flat');
      L.setExpr(lt % 1.8 < 0.1 ? 'blink' : 'smug'); L.head.rotation.y = -0.6 + Math.sin(lt * 0.8) * 0.06;
      const p = ease(clamp(lt / d)); look(lerp(1.0, 0.8, p), 3.4, lerp(17.6, 16.4, p), 0.9, 3.7, 5.0); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['lightWake', 2.0], ['driversWorry', 4.4], ['witnessShout', 5.9], ['taxiStop', 8.0], ['lightTaxi', 9.6], ['taxiReact', 11.5], ['reporterStreet', 13.6],
  ['tiptoeCars', 16.6], ['busArrive', 19.8], ['lightBus', 21.3], ['busDriverHat', 22.8], ['witnessStare', 24.5],
  ['mayorWalk', 27.4], ['reporterFollow', 29.3], ['mayorUnplug', 31.1], ['reporterCam', 34.0],
  ['mayorDrive', 38.5], ['lightTurnsRed', 40.8], ['revealCU', 43.5], ['holdReact', 46.6], ['duckCU', 47.9],
  ['allRed', 49.4], ['mayorStuck', 52.9], ['reporterLower', 55.4],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['TRAFFIC', 'LIGHTS', 'SECRETS', 'WHY', 'BRUH', 'TEDDY', 'BEAR', 'PRIVATE', 'NORMAL', 'RED', 'LIGHT', 'CRIED', 'SOCK', 'HAND', 'MAYOR', 'UNPLUG', 'EXPLANATION', 'RUBBER', 'DUCK', 'GERALD', 'LUNCH', 'NINE']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], l: ['TRAFFIC LIGHT', '#fca5a5'], t: ['TAXI DRIVER', '#fde047'], m: ['MAYOR', '#fde047'] };
