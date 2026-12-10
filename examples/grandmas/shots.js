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

// ---------- cast ----------
const GRANDMA = { shirt: '#9f1239', jacket: '#7f1d1d', coat: '#7f1d1d', pants: '#7f1d1d', hair: '#e5e7eb', bun: true, collar: '#fde68a', shoes: '#3f3f46', belt: '#7f1d1d', expr: 'flat', skin: '#f2c9a0', spk: 'g' };
const GANG = [
  { shirt: '#a78bfa', jacket: '#6d28d9', coat: '#6d28d9', pants: '#6d28d9', hair: '#d1d5db', bun: true, skin: '#e0ac69' },
  { shirt: '#5eead4', jacket: '#0f766e', coat: '#0f766e', pants: '#0f766e', hair: '#f3f4f6', bun: true, skin: '#8d5a3b' },
  { shirt: '#93c5fd', jacket: '#1e3a8a', coat: '#1e3a8a', pants: '#1e3a8a', hair: '#9ca3af', bun: true, skin: '#f1c27d' },
  { shirt: '#f9a8d4', jacket: '#be185d', coat: '#be185d', pants: '#be185d', hair: '#e5e7eb', bun: true, skin: '#c68642' },
];
function pearls(c) { [[-0.24, 2.3], [-0.14, 2.22], [0, 2.18], [0.14, 2.22], [0.24, 2.3]].forEach(([x, y]) => { const p = box(0.12, 0.12, 0.08, lam('#fffdf5', { emissive: 0x333333 }), false, 0.02); p.position.set(x, y, 0.4); c.g.add(p); }); }
function grandma(o = {}) { const c = makeChar({ ...GRANDMA, ...o }); pearls(c); return c; }
function gangGran(i, o = {}) { const c = makeChar({ ...GANG[i % 4], shoes: '#27272a', belt: '#111', collar: '#f8fafc', expr: 'flat', acc: 'shades', ...o }); pearls(c); return c; }
const AGENT = { shirt: '#f8fafc', jacket: '#1e3a8a', tie: '#38bdf8', pants: '#1e3a8a', cap: '#1e3a8a', shoes: '#111', expr: 'flat', skin: '#f1c27d', collar: '#f8fafc' };
const AG_SKIN = ['#f1c27d', '#8d5a3b', '#e0ac69', '#c68642', '#f2c9a0', '#6b4226'];
function agent(i = 0, o = {}) { const c = makeChar({ ...AGENT, skin: AG_SKIN[i % 6], ...o }); const b = labelBox(0.62, 0.3, 0.05, ['AGENT'], '#facc15', '#111', 120); b.position.set(-0.28, 2.05, 0.37); c.g.add(b); return c; }
const WIT = (o = {}) => makeChar({ ...WITNESS, ...o });
function seat(c, y = -0.2) { c.legL.rotation.x = c.legR.rotation.x = -1.4; c.g.position.y = y; }
let _nd=0;
function needles(c, yarn = true) { [c.armL, c.armR].forEach((a, i) => { const n = box(0.06, 0.06, 0.8, lam('#e5e7eb'), false, 0.015); n.position.set(0, -1.15, 0.4); n.rotation.y = i ? -0.5 : 0.5; a.add(n); }); if (!yarn) return; const y = box(0.5, 0.25, 0.2, lam(['#ef4444', '#a855f7', '#22c55e', '#f59e0b'][(_nd++) % 4]), false, 0.02); y.position.set(0.4, -1.25, 0.6); c.armL.add(y); }
function knit(c, lt, ph = 0) { c.armL.rotation.x = -1.1 + Math.sin(lt * 9 + ph) * 0.12; c.armR.rotation.x = -1.1 - Math.sin(lt * 9 + ph) * 0.12; c.armL.rotation.z = 0.35; c.armR.rotation.z = -0.35; }

// ---------- props ----------
function blackCar(o = {}) {
  const g = new THREE.Group(); const bm = lam('#16161d');
  const body = box(4.8, 0.85, 2.3, bm); body.position.y = 0.85; g.add(body);
  const hood = box(1.4, 0.2, 2.2, bm, false, 0.04); hood.position.set(1.65, 1.36, 0); g.add(hood);
  const trunk = box(1.1, 0.2, 2.2, bm, false, 0.04); trunk.position.set(-1.8, 1.36, 0); g.add(trunk);
  const st = box(4.84, 0.14, 2.34, lam('#7c3aed'), false, 0.02); st.position.y = 1.0; g.add(st);
  const ws = box(0.1, 0.75, 2.0, lam('#bfdbfe', { emissive: 0x223344 }), false, 0.03); ws.position.set(0.9, 1.75, 0); ws.rotation.z = -0.35; g.add(ws);
  const seatB = box(0.35, 0.8, 2.0, lam('#7f1d1d'), false, 0.03); seatB.position.set(-0.75, 1.55, 0); g.add(seatB);
  const grill = box(0.08, 0.4, 1.4, lam('#9ca3af'), false, 0.02); grill.position.set(2.42, 0.85, 0); g.add(grill);
  [-0.8, 0.8].forEach(z => { const h = box(0.08, 0.22, 0.42, lam('#fef08a', { emissive: 0x887700 }), false, 0.02); h.position.set(2.42, 1.05, z); g.add(h); const t = box(0.08, 0.2, 0.36, lam('#ef4444', { emissive: 0x550000 }), false, 0.02); t.position.set(-2.42, 1.05, z); g.add(t); });
  const wheels = [];
  [[-1.5, -1.1], [-1.5, 1.1], [1.5, -1.1], [1.5, 1.1]].forEach(([x, z]) => { const wg = new THREE.Group(); const w = mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.36, 14), lam('#111'), 0.04); w.rotation.x = Math.PI / 2; wg.add(w); const hc = box(0.42, 0.12, 0.05, lam('#d1d5db'), false, 0.01); hc.position.z = z > 0 ? 0.19 : -0.19; wg.add(hc); wg.position.set(x, 0.48, z); g.add(wg); wheels.push(wg); });
  const riders = [];
  (o.riders || []).forEach((c, i) => { seat(c, 0.0); c.g.rotation.y = Math.PI / 2; c.g.position.set(-0.05, 0, i ? 0.55 : -0.55); c.armL.rotation.x = c.armR.rotation.x = -1.3; g.add(c.g); riders.push(c); });
  if (o.wheelRim !== false) { const sw = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 12), lam('#111'), 0.02); sw.rotation.z = Math.PI / 2 - 0.5; sw.position.set(0.55, 1.75, -0.55); g.add(sw); }
  return { g, wheels, riders, roll(dist) { wheels.forEach(w => w.rotation.z = -dist / 0.48); } };
}
function soupCan(col = '#ef4444') { const g = new THREE.Group(); const c = mesh(new THREE.CylinderGeometry(0.3, 0.27, 0.5, 14), lam('#fff7ed'), 0.035); c.position.y = 0.25; g.add(c); const l = mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 14), lam(col), 0.03); l.position.y = 0.52; g.add(l); const b = mesh(new THREE.CylinderGeometry(0.305, 0.285, 0.14, 14), lam('#7c3aed'), 0); b.position.y = 0.25; g.add(b); return g; }
function soupStack(S, x, z, n = 4) { const r = rng(Math.round(x * 13 + z * 7)); const cs = []; let i = 0; for (let l = 0; i < n; l++) { const per = Math.max(1, 3 - l); for (let k = 0; k < per && i < n; k++, i++) { const c = soupCan(['#ef4444', '#f59e0b', '#22c55e'][Math.floor(r() * 3)]); c.position.set(x + (k - (per - 1) / 2) * 0.66, l * 0.6, z + (r() - .5) * 0.1); c.rotation.y = r() * 3; S.scene.add(c); cs.push(c); } } return cs; }
function sweater(col = '#a855f7') { const g = new THREE.Group(); const t = box(1.3, 1.1, 0.14, lam(col), false, 0.03); g.add(t); [-1, 1].forEach(s => { const sl = box(0.4, 0.9, 0.14, lam(col), false, 0.03); sl.position.set(s * 0.82, 0.02, 0); sl.rotation.z = s * 0.35; g.add(sl); }); const st = box(1.32, 0.16, 0.16, lam('#fde047'), false, 0.02); st.position.y = 0.1; g.add(st); const st2 = box(1.32, 0.16, 0.16, lam('#fde047'), false, 0.02); st2.position.y = -0.25; g.add(st2); const nk = box(0.5, 0.14, 0.16, lam('#fde047'), false, 0.02); nk.position.y = 0.52; g.add(nk); return g; }
function ladle() { const g = new THREE.Group(); const h = box(0.1, 0.1, 1.4, lam('#9ca3af'), false, 0.025); h.position.z = 0.6; g.add(h); const b = mesh(new THREE.SphereGeometry(0.28, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), lam('#d1d5db', { side: THREE.DoubleSide }), 0); b.position.set(0, 0.2, 1.35); g.add(b); return g; }
function megaphone() { const g = new THREE.Group(); const m = mesh(new THREE.CylinderGeometry(0.42, 0.14, 0.9, 14, 1, true), lam('#f8fafc', { side: THREE.DoubleSide }), 0.04); m.rotation.x = Math.PI / 2; m.position.z = 0.45; g.add(m); const r = mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.12, 14), lam('#ef4444'), 0.03); r.rotation.x = Math.PI / 2; r.position.z = 0.9; g.add(r); return g; }
function clipboard() { const g = labelBox(0.6, 0.8, 0.06, ['?'], '#fef3c7', '#111', 300); return g; }
function binoculars() { const g = new THREE.Group(); [-0.16, 0.16].forEach(x => { const t = box(0.22, 0.22, 0.45, lam('#111827'), false, 0.03); t.position.x = x; g.add(t); }); return g; }
function radio() { const g = new THREE.Group(); const b = box(0.3, 0.5, 0.16, lam('#111827'), false, 0.03); g.add(b); const a = box(0.05, 0.5, 0.05, lam('#111'), false, 0.015); a.position.set(0.08, 0.45, 0); g.add(a); const l = box(0.08, 0.08, 0.04, lam('#22c55e', { emissive: 0x115511 }), false, 0); l.position.set(-0.06, 0.15, 0.09); g.add(l); return g; }
function bread(s = 1) { const g = new THREE.Group(); const b = box(1.6 * s, 0.7 * s, 0.8 * s, lam('#d97706')); b.position.y = 0.35 * s; g.add(b); const t = box(1.4 * s, 0.25 * s, 0.7 * s, lam('#f59e0b'), false, 0.03); t.position.y = 0.75 * s; g.add(t); [-0.4, 0, 0.4].forEach(x => { const c = box(0.08 * s, 0.06 * s, 0.6 * s, lam('#92400e'), false, 0); c.position.set(x * s, 0.88 * s, 0); c.rotation.y = 0.5; g.add(c); }); return g; }
function bowl() { const g = new THREE.Group(); const b = mesh(new THREE.CylinderGeometry(0.4, 0.26, 0.28, 14), lam('#f8fafc'), 0.03); b.position.y = 0.14; g.add(b); const s = mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.02, 14), lam('#f97316'), 0); s.position.y = 0.26; g.add(s); return g; }
function scooter(rider) { const g = new THREE.Group(); const d = box(1.8, 0.16, 0.55, lam('#f97316')); d.position.y = 0.4; g.add(d); [-0.75, 0.75].forEach(x => { const w = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 12), lam('#111'), 0.03); w.rotation.x = Math.PI / 2; w.position.set(x, 0.3, 0); g.add(w); }); const p = box(0.12, 1.9, 0.12, lam('#374151'), false, 0.03); p.position.set(0.85, 1.35, 0); p.rotation.z = -0.15; g.add(p); const hb = box(0.12, 0.12, 1.0, lam('#111'), false, 0.03); hb.position.set(0.98, 2.28, 0); g.add(hb); const cr = labelBox(0.95, 0.75, 0.8, ['SOUP'], '#f97316', '#fff', 120); cr.position.set(-0.7, 0.95, 0); cr.rotation.y = -Math.PI / 2; g.add(cr); const cans = []; [-0.2, 0.2].forEach(z => { const c = soupCan(); c.position.set(-0.7, 1.33, z); g.add(c); cans.push(c); }); if (rider) { rider.g.position.set(0.15, 0.48, 0); rider.g.rotation.y = Math.PI / 2; rider.armL.rotation.x = rider.armR.rotation.x = -1.5; g.add(rider.g); } return { g, cans }; }

// ---------- sets ----------
function street(S, seed = 4, o = {}) { sidewalk(S); const hs = town(S, { rows: [[-4, 7], [-16, 7]], minF: 1, maxF: 2, seed, spacing: 9 }); [-13.5, 4.5, 13.5].forEach((x, i) => tree(S, x, -0.8, 0.7)); lamp(S, -9, 3.1); lamp(S, 9, 3.1); [[-14, -10, 1.6], [12, -14, 1.8], [0, -22, 1.5]].forEach(([cx, cz, s]) => cloud(S, cx, 20, cz, s)); return hs; }
function knitRoom(S) {
  room(S, 16, 12, 6.5, '#fde68a', '#92400e', { light: 16 });
  const rug = mesh(new THREE.CylinderGeometry(4.5, 4.5, 0.04, 24), lam('#7c3aed'), 0); rug.position.set(0, 0.12, -1.5); S.scene.add(rug);
  const tb = mesh(new THREE.CylinderGeometry(2.0, 2.0, 0.2, 20), lam('#78350f'), 0.05); tb.position.set(0, 1.45, -1.5); S.scene.add(tb); const leg = box(0.4, 1.35, 0.4, lam('#78350f')); leg.position.set(0, 0.7, -1.5); S.scene.add(leg);
  const balls = []; [[-0.6, -1.2, '#ef4444'], [0.5, -1.8, '#22c55e'], [0.1, -0.9, '#38bdf8'], [-0.3, -2.1, '#facc15']].forEach(([x, z, c]) => { const b = mesh(new THREE.SphereGeometry(0.24, 10, 8), lam(c), 0.03); b.position.set(x, 1.79, z); S.scene.add(b); balls.push(b); });
  const cord = box(0.04, 1.6, 0.04, lam('#111'), false, 0); cord.position.set(0, 5.6, -1.5); S.scene.add(cord); const shade = mesh(new THREE.CylinderGeometry(0.4, 1.1, 0.7, 12, 1, true), lam('#15803d', { side: THREE.DoubleSide }), 0.04); shade.position.set(0, 4.6, -1.5); S.scene.add(shade); const bulb = new THREE.PointLight(0xffe2a0, 3, 8, 1.6); bulb.position.set(0, 4.1, -1.5); S.scene.add(bulb);
  const sg = labelBox(5.2, 1.0, 0.1, ['KNITTING CLUB'], '#be185d', '#fff', 92); sg.position.set(-3.2, 5.0, -5.85); S.scene.add(sg);
  const bd = labelBox(3.6, 2.4, 0.1, ['SECRET PLAN:', 'SWEATERS', 'FOR ALL'], '#14532d', '#fef9c3', 76); bd.position.set(3.6, 3.4, -5.85); S.scene.add(bd);
  const win = box(3.0, 2.2, 0.1, lam('#1e293b'), false, 0.04); win.position.set(-3.6, 2.8, -5.85); S.scene.add(win); for (let i = 0; i < 6; i++) { const bl = box(3.0, 0.14, 0.14, lam('#e5e7eb'), false, 0.01); bl.position.set(-3.6, 1.85 + i * 0.36, -5.78); S.scene.add(bl); }
  const shelf = box(0.8, 3.4, 3.0, lam('#a16207')); shelf.position.set(-7.4, 1.7, -2.5); S.scene.add(shelf); for (let i = 0; i < 9; i++) { const b = mesh(new THREE.SphereGeometry(0.28, 10, 8), lam(['#ef4444', '#a855f7', '#22c55e', '#f59e0b', '#38bdf8'][i % 5]), 0.03); b.position.set(-6.9, 0.8 + Math.floor(i / 3) * 1.05, -3.6 + (i % 3) * 1.0); S.scene.add(b); }
  const cs = []; const seats = [[0, -4.0, 0], [-2.7, -2.6, 1.15], [2.7, -2.6, -1.15], [-2.5, 0.4, 2.2], [2.5, 0.4, -2.2]];
  seats.forEach(([x, z, ry], i) => { const ch = box(1.2, 0.2, 1.2, lam('#7f1d1d'), false, 0.04); ch.position.set(x, 0.95, z); S.scene.add(ch); const bk = box(1.2, 1.5, 0.2, lam('#7f1d1d'), false, 0.04); bk.position.set(x - Math.sin(ry) * 0.6, 1.75, z - Math.cos(ry) * 0.6); bk.rotation.y = ry; S.scene.add(bk); const c = i === 0 ? grandma() : gangGran(i - 1); seat(c, -0.15); c.g.position.x = x; c.g.position.z = z; c.g.rotation.y = ry; needles(c, i > 0); S.scene.add(c.g); cs.push(c); });
  return { cs, balls };
}
function home(S, o = {}) {
  const b = box(24, 7, 7, lam('#fed7aa')); b.position.set(0, 3.5, -6); S.scene.add(b);
  const rf = box(25, 0.6, 8, lam('#9a3412')); rf.position.set(0, 7.2, -6); S.scene.add(rf);
  const sg = labelBox(8, 1.3, 0.2, ['SUNNY ACRES'], '#ffffff', '#9a3412', 110); sg.position.set(0, 6.0, -2.35); S.scene.add(sg);
  for (const y of [2.2, 4.6]) for (let x = -10; x <= 10; x += 3.3) { if (Math.abs(x) < 2.5 && y < 3) continue; const w = box(1.6, 1.3, 0.1, lam('#bae6fd'), false, 0.05); w.position.set(x, y, -2.45); S.scene.add(w); const cu = box(0.4, 1.3, 0.12, lam('#f472b6'), false, 0.02); cu.position.set(x - 0.6, y, -2.4); S.scene.add(cu); }
  [-1.35, 1.35].forEach(x => { const p = box(0.4, 3.8, 1.3, lam('#ffffff')); p.position.set(x, 1.9, -1.85); S.scene.add(p); }); const li = box(3.1, 0.4, 1.3, lam('#ffffff')); li.position.set(0, 3.8, -1.85); S.scene.add(li);
  const glow = box(2.3, 3.6, 0.05, lam('#fbbf24', { emissive: 0xb07a10 }), false, 0); glow.position.set(0, 1.8, -2.45); S.scene.add(glow);
  const step = box(5, 0.3, 1.6, lam('#e5e7eb')); step.position.set(0, 0.15, -0.6); S.scene.add(step);
  const pivot = new THREE.Group(); pivot.position.set(-1.15, 0.3, -1.25); const dp = box(2.3, 3.45, 0.15, lam('#7c2d12')); dp.position.set(1.15, 1.72, 0); pivot.add(dp); const kn = box(0.16, 0.16, 0.2, lam('#facc15'), false, 0.02); kn.position.set(2.0, 1.6, 0.12); pivot.add(kn); const wr = mesh(new THREE.TorusGeometry(0.4, 0.1, 6, 14), lam('#15803d'), 0.03); wr.position.set(1.15, 2.6, 0.14); pivot.add(wr); S.scene.add(pivot);
  [[-5.5, -1.0], [5.5, -1.0]].forEach(([x, z]) => { const ch = box(1.1, 0.2, 1.1, lam('#a16207'), true, 0.04); ch.position.set(x, 1.0, z); S.scene.add(ch); });
  flowers(S, -8, -1.8, 7, 3); flowers(S, 8, -1.8, 7, 4); tree(S, -14.5, -1.5, 0.9); tree(S, 14.5, -1.5, 0.9); sidewalk(S);
  [[-16, -12, 1.6], [12, -16, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 20, cz, s));
  if (o.cars !== false) [-8, 0, 8].forEach((x, i) => { const c = blackCar({ wheelRim: true }); c.g.position.set(x, 0, 5.6); S.scene.add(c.g); });
  return { pivot };
}
function diningHall(S) {
  room(S, 20, 14, 7, '#fde68a', '#b45309', { light: 24 });
  const pl = new THREE.PointLight(0xffe2a0, 10, 20, 1.4); pl.position.set(0, 5, 0); S.scene.add(pl);
  const t = box(12, 0.25, 2.6, lam('#fff7ed')); t.position.set(0, 1.6, -1); S.scene.add(t); const run = box(12.02, 0.27, 0.6, lam('#7c3aed'), false, 0); run.position.set(0, 1.61, -1); S.scene.add(run);
  [[-5.6, -2.0], [5.6, -2.0], [-5.6, 0], [5.6, 0]].forEach(([x, z]) => { const l = box(0.3, 1.5, 0.3, lam('#78350f'), false, 0.04); l.position.set(x, 0.8, z); S.scene.add(l); });
  const pic = labelBox(4.5, 1.0, 0.1, ['SOUP NIGHT'], '#be185d', '#fff', 100); pic.position.set(0, 5.4, -6.85); S.scene.add(pic);
  [-5, 5].forEach(x => { const w = box(2.4, 2.4, 0.1, lam('#bae6fd'), false, 0.05); w.position.set(x, 3.6, -6.85); S.scene.add(w); });
  const ag = []; const xs = [-4.2, -1.4, 1.4, 4.2];
  xs.forEach((x, i) => { const a = agent(i); seat(a, 0.1); a.g.position.set(x, 0, -3.1); S.scene.add(a.g); a.armL.rotation.x = a.armR.rotation.x = -1.3; ag.push(a); const bw = bowl(); bw.position.set(x, 1.73, -1.6); S.scene.add(bw); });
  xs.forEach((x, i) => { const a = agent(i + 3); seat(a, 0.1); a.g.position.set(x + 0.3, 0, 1.1); a.g.rotation.y = Math.PI; S.scene.add(a.g); a.armL.rotation.x = a.armR.rotation.x = -1.3; ag.push(a); const bw = bowl(); bw.position.set(x + 0.3, 1.73, -0.4); S.scene.add(bw); });
  ag.forEach(a => { const ch = box(1.1, 1.5, 0.2, lam('#7f1d1d'), false, 0.04); ch.position.set(a.g.position.x, 1.9, a.g.position.z + (a.g.rotation.y ? 0.6 : -0.6)); S.scene.add(ch); });
  return { ag, bowls: [...xs.map(x => [x, 2.0, -1.6]), ...xs.map(x => [x + 0.3, 2.0, -0.4])] };
}
// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    const hs = street(S, 4); const cars = [0, 1, 2].map(i => { const c = blackCar({ riders: [gangGran(i), gangGran(i + 1)] }); c.g.position.z = 5.4; S.scene.add(c.g); return c; });
    const ps = [[-7, 1.4, 1], [3, 2.0, -1], [9, 1.2, -1]].map(([x, z, dir], i) => { const c = makeChar({ shirt: ['#f97316', '#22c55e', '#0ea5e9'][i], pants: '#334155', hair: ['#111', '#d97706', '#78350f'][i], expr: 'smile' }); c.g.rotation.y = dir * Math.PI / 2; S.scene.add(c.g); return { c, x, z, dir }; });
    return (lt, d) => { cars.forEach((c, i) => { const x = -13 + lt * 8 - i * 7.5; c.g.position.x = x; c.roll(x); c.g.position.y = Math.abs(Math.sin(lt * 14 + i)) * 0.03; c.riders.forEach(r => r.head.rotation.y = Math.sin(lt * 2 + i) * 0.2); });
      ps.forEach(({ c, x, z, dir }, i) => { if (lt < 0.9) { c.g.position.set(x + dir * lt * 2, 0, z); c.walk(lt + i, 0.6); } else { c.legL.rotation.x = c.legR.rotation.x = 0; c.setExpr('shock'); c.g.rotation.y = lerp(c.g.rotation.y, 0.2 * dir, 0.2); c.armL.rotation.z = -0.6; c.armR.rotation.z = 0.6; } });
      const p = ease(clamp(lt / d)); look(lerp(-6, -2, p), lerp(8, 5, p), lerp(26, 19, p), lerp(-6, -3, p), 2.2, 3); };
  },
  carTrack(S) {
    street(S, 7); const G = grandma({ acc: 'shades', expr: 'flat' }); const P = gangGran(0); const car = blackCar({ riders: [G, P] }); car.g.position.z = 5.4; S.scene.add(car.g);
    const car2 = blackCar({ riders: [gangGran(2), gangGran(3)] }); car2.g.position.z = 5.4; S.scene.add(car2.g);
    post = (lt) => speedLines(lt, 0.35);
    return (lt, d) => { const x = -3 + lt * 4; car.g.position.x = x; car.roll(x * 3); car2.g.position.x = x - 7; car2.roll(x * 3);
      G.head.rotation.y = lt > 0.5 ? lerp(0, -1.2, easeOut(clamp((lt - 0.5) / 0.35))) : 0; G.armR.rotation.x = -1.3; if (lt > 0.9) { G.armL.rotation.x = -2.5 + Math.sin(lt * 10) * 0.15; G.armL.rotation.z = -0.2; }
      P.head.rotation.y = -0.4; P.armL.rotation.x = -1.6 + Math.sin(lt * 9) * 0.12; P.armR.rotation.x = -1.6 - Math.sin(lt * 9) * 0.12;
      look(x + 1.0, 3.6, 14.2, x - 0.3, 2.2, 5.0); };
  },
  carsPark(S) {
    street(S, 9); const cars = [0, 1, 2].map(i => { const rs = i === 1 ? [grandma({ acc: 'shades', spk: null }), gangGran(0)] : [gangGran(i + 1), gangGran(i + 2)]; const c = blackCar({ riders: rs }); c.g.position.set((i - 1) * 6, 0, 5.2); S.scene.add(c.g); return c; });
    const pg = makeChar({ shirt: '#ef4444', pants: '#111827', hair: '#fde68a', bun: true, lashes: true, expr: 'smile' }); pg.g.position.set(-3, 0, 1.8); S.scene.add(pg.g);
    return (lt, d) => { cars.forEach((c, i) => { const k = easeOut(clamp((lt - i * 0.12) / 0.8)); const x = (i - 1) * 6 + (1 - k) * -10; c.g.position.x = x; c.roll(x); c.g.rotation.z = k < 1 ? 0 : Math.sin(clamp((lt - i * 0.12 - 0.8) / 0.3) * Math.PI) * -0.03;
        c.riders.forEach((r, j) => { const u = back(clamp((lt - 0.9 - i * 0.1 - j * 0.08) / 0.3)); r.g.position.y = u * 0.55; r.legL.rotation.x = r.legR.rotation.x = lerp(-1.4, 0, u); r.armL.rotation.x = r.armR.rotation.x = lerp(-1.3, -1.25, u); r.armL.rotation.z = u * 0.75; r.armR.rotation.z = -u * 0.75; r.g.rotation.y = lerp(Math.PI / 2, 0, ease(clamp((lt - 1.1 - i * 0.1) / 0.3))); }); });
      pg.setExpr(lt > 1.0 ? 'shock' : 'smile'); pg.g.rotation.y = lt > 1.0 ? lerp(0, Math.PI * 0.9, ease(clamp((lt - 1.0) / 0.3))) : 0; if (lt > 1.4) { pg.g.position.z = 1.8 - (lt - 1.4) * 3; pg.walk(lt * 1.6, 0.9); }
      const p = ease(clamp(lt / d)); look(0, lerp(1.8, 2.2, p), lerp(21, 18, p), 0, lerp(3.0, 2.6, p), 4.5); };
  },
  witnessShout(S) {
    street(S, 11); const w = WIT(); w.g.position.set(0, 0, 1.6); S.scene.add(w.g); const c = blackCar({ riders: [gangGran(1), gangGran(2)] }); c.g.position.set(-4.5, 0, -0.4); c.g.rotation.y = -0.15; S.scene.add(c.g); const T = 0.2;
    post = (lt) => { if (lt > T && lt < T + 0.8) shockLines(...proj(0, 3.0, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { c.riders.forEach((r, i) => { r.head.rotation.y = -1.2 + Math.sin(lt * 2 + i) * 0.1; });
      if (lt < T) w.setExpr('neutral'); else { w.setExpr('shock'); w.armL.rotation.z = -2.0 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.0 + Math.sin(lt * 12) * 0.2; w.g.position.y = lt < T + 0.2 ? back((lt - T) / 0.2) * 0.25 : Math.max(0, 0.25 - (lt - T - 0.2) * 0.5); }
      look(0.6, 3.25, lerp(10.0, 6.9, easeOut(clamp(lt / 1.0))), 0, 2.95, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  knitWide(S) {
    const { cs, balls } = knitRoom(S);
    return (lt, d) => { cs.forEach((c, i) => { knit(c, lt, i); c.head.rotation.y = i ? Math.sin(lt * 1.5 + i) * 0.25 : 0; }); cs[0].setExpr(lt > 1.6 ? 'smug' : 'flat');
      balls.forEach((b, i) => { b.rotation.y = lt * (1 + i); b.position.y = 1.79 + Math.abs(Math.sin(lt * 4 + i)) * 0.04; });
      const p = ease(clamp(lt / d)); look(lerp(-4.5, -1.5, p), lerp(5.4, 4.8, p), 5.6, 0, 2.2, -2.0); };
  },
  knitBoss(S) {
    const { cs } = knitRoom(S); const G = cs[0]; const sw = sweater('#a855f7'); sw.position.set(0, 2.3, -3.15); S.scene.add(sw);
    return (lt, d) => { cs.forEach((c, i) => i && knit(c, lt, i)); const t = lt + 9.9;
      if (t < 10.4) { knit(G, lt, 0); G.setExpr('flat'); } else if (t < 11.5) { G.armL.rotation.x = -1.1; G.armR.rotation.x = lerp(-1.1, -2.9, back(clamp((t - 10.4) / 0.3))); G.armR.rotation.z = -0.1; G.setExpr('flat'); } else { G.armR.rotation.x = lerp(-2.9, -1.0, ease(clamp((t - 11.5) / 0.3))); G.armL.rotation.x = -1.0; G.armL.rotation.z = 0.5; G.armR.rotation.z = -0.5; G.setExpr('smug'); }
      sw.visible = t > 11.6; sw.scale.setScalar(0.75 * back(clamp((t - 11.6) / 0.25)) + 0.001);
      G.head.rotation.x = Math.sin(lt * 1.3) * 0.03;
      const p = ease(clamp(lt / d)); look(lerp(1.2, 0.8, p), lerp(3.1, 3.0, p), lerp(1.6, 0.9, p), 0, 2.75, -4.0); };
  },
  sweaterGag(S) {
    const { cs } = knitRoom(S); const sw = cs.map((c, i) => { const s = sweater('#a855f7'); s.visible = false; S.scene.add(s); return s; }); const T = 0.15;
    post = (lt) => { if (lt > T + 0.1) sparkleAt(cs.map(c => { const v = c.g.position; return [v.x, 4.6, v.z]; }), lt, 0.9); };
    return (lt, d) => { S.scene.updateMatrixWorld(true); cs.forEach((c, i) => { const u = back(clamp((lt - T - i * 0.04) / 0.25)); c.armL.rotation.x = c.armR.rotation.x = lerp(-1.1, -2.9, u); c.armL.rotation.z = 0.3; c.armR.rotation.z = -0.3; c.setExpr('flat', i ? 'shades' : '');
        const a = c.armL.localToWorld(V(0, -1.2, 0)), b = c.armR.localToWorld(V(0, -1.2, 0)); sw[i].visible = lt > T; sw[i].position.copy(a).add(b).multiplyScalar(0.5); sw[i].position.y -= 0.3; sw[i].rotation.y = c.g.rotation.y; sw[i].scale.setScalar(0.8 + 0.2 * u); });
      const p = ease(clamp(lt / d)); look(lerp(-1.0, -0.4, p), lerp(4.6, 4.2, p), lerp(7.0, 6.0, p), 0, 2.8, -1.6, lt > T && lt < T + 0.2 ? 0.04 : 0, lt); };
  },
  reporterKnit(S) {
    const { cs } = knitRoom(S); const r = reporter(1.6, 2.6, -0.25); S.scene.add(r.g); const sw = sweater('#a855f7'); sw.scale.set(1.15, 1.2, 4.5); S.scene.add(sw); const T = 1.65;
    const sws = cs.map(c => { const s = sweater('#a855f7'); s.scale.setScalar(0.8); S.scene.add(s); return s; });
    post = (lt) => { if (lt > T + 0.2 && lt < T + 0.5) shockLines(...proj(1.6, 2.2, 2.6).slice(0, 2), lt, '#e9d5ff'); };
    return (lt, d) => { S.scene.updateMatrixWorld(true); cs.forEach((c, i) => { c.armL.rotation.x = c.armR.rotation.x = -2.9 + Math.sin(lt * 3 + i) * 0.08; c.armL.rotation.z = 0.3; c.armR.rotation.z = -0.3; const a = c.armL.localToWorld(V(0, -1.2, 0)), b = c.armR.localToWorld(V(0, -1.2, 0)); sws[i].position.copy(a).add(b).multiplyScalar(0.5); sws[i].position.y -= 0.3; sws[i].rotation.y = c.g.rotation.y; });
      r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.2) * 0.06; r.armL.rotation.x = Math.sin(lt * 2) * 0.1;
      const f = clamp((lt - T) / 0.25); sw.position.set(1.6 - 0.25 * 0, lerp(8, 1.95, easeIn(f)), 2.6); sw.rotation.y = -0.25; sw.scale.y = lt > T + 0.25 ? 1.2 * (1 - Math.sin(clamp((lt - T - 0.25) / 0.2) * Math.PI) * 0.15) : 1.2; sw.visible = lt > T - 0.05;
      const p = ease(clamp(lt / d)); look(lerp(2.6, 2.3, p), 3.2, lerp(9.0, 7.6, p), 1.2, 2.8, 1.0, lt > T + 0.2 && lt < T + 0.4 ? 0.05 : 0, lt); };
  },
  courierWide(S) {
    const hs = street(S, 6); const cu = makeChar({ shirt: '#f97316', cap: '#f97316', pants: '#1f2937', expr: 'flat', skin: '#c68642' }); const sc = scooter(cu); sc.g.position.z = 1.4; S.scene.add(sc.g);
    hs.forEach((h, i) => { if (h.g.position.z > -5 && i % 2 === 0) soupStack(S, h.g.position.x, -0.9, 1); });
    post = (lt) => { const p = sc.g.position; steam([[p.x - 0.7, 2.1, p.z]], lt, 1.0); };
    return (lt, d) => { const x = -6 + lt * 4.6; sc.g.position.x = x; sc.g.position.y = Math.abs(Math.sin(lt * 12)) * 0.04; cu.head.rotation.y = Math.sin(lt * 3) * 0.4;
      look(x + 3.2, 3.3, 10.5, x + 0.8, 2.0, 0.2); };
  },
  courierDoor(S) {
    const hs = street(S, 6); const h = hs.find(h => Math.abs(h.g.position.x) < 5 && h.g.position.z > -5) || hs[0]; const hx = h.g.position.x;
    const cu = makeChar({ shirt: '#f97316', cap: '#f97316', pants: '#1f2937', expr: 'smile', skin: '#c68642' }); cu.g.position.set(hx + 1.6, 0, 0.6); cu.g.rotation.y = -1.9; S.scene.add(cu.g);
    soupStack(S, hx, -1.0, 2); const can = soupCan(); S.scene.add(can); const T = 0.35;
    post = (lt) => { steam([[hx, 1.4, -1.0]], lt, 0.7); if (lt > T + 0.3 && lt < T + 0.6) shockLines(...proj(hx, 1.6, -1.0).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { const f = clamp((lt - T) / 0.35); cu.armR.rotation.x = lt < T ? lerp(-1.2, -2.6, lt / T) : lerp(-2.6, -0.8, clamp((lt - T) / 0.15)); S.scene.updateMatrixWorld(true);
      if (lt < T) { can.position.copy(cu.armR.localToWorld(V(0, -1.3, 0.2))); } else { can.position.set(lerp(hx + 1.2, hx, f), 1.2 + Math.sin(f * Math.PI) * 1.4 - (1 - f) * 0.2 * 0, lerp(0.2, -1.0, f)); can.rotation.z = f * 6.28; if (f >= 1) { can.position.y = 1.2; can.rotation.z = 0; } }
      if (lt > T + 0.4) { cu.g.rotation.y = Math.PI / 2; cu.g.position.x = hx + 1.6 + (lt - T - 0.4) * 9; cu.walk(lt * 1.5, 0.9); }
      const p = ease(clamp(lt / d)); look(hx + 3.6, 3.0, lerp(9.0, 8.0, p), hx + 0.6, 1.6, -1.0); };
  },
  soupStreet(S) {
    const hs = street(S, 6); const st = []; hs.forEach((h, i) => { if (h.g.position.z > -5) st.push(soupStack(S, h.g.position.x, -0.9, 6)); });
    const ns = [[-12, 1.6], [6, 1.9], [12, 1.3]].map(([x, z], i) => { const c = makeChar({ shirt: ['#ef4444', '#0ea5e9', '#a855f7'][i], pants: '#334155', hair: '#111', expr: 'shock' }); c.g.position.set(x, 0, z); S.scene.add(c.g); const cn = soupCan(); cn.position.set(0, -1.3, 0.3); c.armR.add(cn); c.armR.rotation.x = -1.4; return c; });
    post = (lt) => steam(hs.filter(h => h.g.position.z > -5).map(h => [h.g.position.x, 3.6, -0.9]), lt, 0.8);
    return (lt, d) => { st.forEach((cs, j) => cs.forEach((c, i) => { const u = back(clamp((lt - i * 0.12 - j * 0.05) / 0.25)); c.scale.setScalar(Math.max(0.001, u)); })); ns.forEach((c, i) => { c.head.rotation.y = Math.sin(lt * 4 + i) * 0.5; });
      const p = ease(clamp(lt / d)); look(lerp(-16, -10, p), lerp(6, 10, p), lerp(14, 17, p), lerp(-4, 2, p), 1.5, -1); };
  },
  witnessSoup(S) {
    const hs = street(S, 6); hs.forEach(h => { if (h.g.position.z > -5) soupStack(S, h.g.position.x, -0.9, 6); }); const w = WIT(); w.g.position.set(0.4, 0, 1.8); S.scene.add(w.g);
    const c1 = soupCan(), c2 = soupCan('#22c55e'); c1.position.set(0, -1.3, 0.3); c2.position.set(0, -1.3, 0.3); w.armL.add(c1); w.armR.add(c2); const T = 1.3;
    post = (lt) => { steam([[-0.4, 3.0, 2.3], [1.2, 3.0, 2.3]], lt, 0.6); if (lt > T && lt < T + 0.5) shockLines(...proj(0.4, 3.0, 1.8).slice(0, 2), lt, '#86efac'); };
    return (lt, d) => { w.setExpr(lt < 0.5 ? 'flat' : lt < T ? 'confused' : 'shock'); w.armL.rotation.x = w.armR.rotation.x = lt < T ? -1.3 : -1.3 - Math.sin(lt * 12) * 0.25; w.head.rotation.y = lt < T ? Math.sin(lt * 2) * 0.35 : 0; w.head.rotation.z = lt > 0.5 && lt < T ? 0.15 : 0;
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.8, p), 3.25, lerp(9.0, 6.9, p), 0.4, 2.9, 1.8, lt > 2.0 && lt < 2.3 ? 0.05 : 0, lt); };
  },
  agentsArrive(S) {
    home(S, { cars: false }); const as = [0, 1, 2, 3].map(i => { const a = agent(i); const cb = clipboard(); cb.position.set(0, -1.2, 0.35); a.armL.add(cb); S.scene.add(a.g); return a; });
    return (lt, d) => { as.forEach((a, i) => { const x = -6 + lt * 3.0 - i * 2.1; a.g.position.set(x, 0, 2.4 + (i % 2) * 0.6); a.g.rotation.y = Math.PI / 2; a.walk(lt * 1.2 + i * 0.4, 0.55); a.torso.rotation.x = 0; a.g.rotation.x = 0; a.armL.rotation.x = -1.2; a.head.rotation.y = Math.sin(lt * 3 + i) * 0.5; a.setExpr('angry'); });
      const p = ease(clamp(lt / d)); look(lerp(-8, -4, p), 2.4, 13.5, lerp(-7.5, -3.5, p), 2.4, 1.5); };
  },
  agentsSurround(S) {
    home(S); const pos = [[-3.6, 0.6], [-1.6, 1.6], [1.6, 1.6], [3.6, 0.6], [-5.6, -0.6], [5.6, -0.6]]; const as = pos.map(([x, z], i) => { const a = agent(i); a.g.position.set(x, 0, z); a.g.rotation.y = Math.PI + (x > 0 ? 0.25 : -0.25); const b = binoculars(); b.position.set(0, -1.15, 0.4); a.armR.add(b); S.scene.add(a.g); return a; });
    return (lt, d) => { as.forEach((a, i) => { const k = easeOut(clamp((lt - i * 0.1) / 0.5)); a.g.position.y = Math.sin(k * Math.PI) * 0.4; a.armR.rotation.x = lerp(0, -2.9, k); a.armL.rotation.x = lerp(0, -2.7, k); a.head.rotation.x = -0.1; });
      const p = ease(clamp(lt / d)); look(lerp(-3, 3, p), lerp(10, 8.5, p), lerp(17, 15.5, p), 0, 2.2, -0.5); };
  },
  agentMegaphone(S) {
    home(S); const a = agent(0, { spk: 'a' }); a.g.position.set(-1.0, 0, 2.2); a.g.rotation.y = Math.PI - 0.5; S.scene.add(a.g); const mg = megaphone(); mg.position.set(0, -1.15, 0.2); a.armR.add(mg);
    const bs = [[2.6, 1.2], [-4.2, 1.0], [4.8, 2.6]].map(([x, z], i) => { const b = agent(i + 1); b.g.position.set(x, 0, z); b.g.rotation.y = Math.PI; S.scene.add(b.g); return b; });
    return (lt, d) => { a.armR.rotation.x = -1.55 + Math.sin(lt * 8) * 0.04; a.armR.rotation.y = 0.0; a.setExpr(lt < 0.2 ? 'flat' : 'angry'); a.g.position.y = Math.abs(Math.sin(lt * 6)) * 0.03; bs.forEach((b, i) => { b.head.rotation.y = Math.sin(lt * 2 + i) * 0.3; b.armL.rotation.x = -0.4; });
      const p = ease(clamp(lt / d)); look(lerp(3.2, 2.7, p), 3.8, lerp(-1.4, -1.0, p), -1.2, 2.8, 2.2, 0.012, lt); };
  },
  porchGrans(S) {
    home(S); const gs = [[-5.5, -1.0], [5.5, -1.0]].map(([x, z], i) => { const c = gangGran(i + 1); seat(c, -0.15); c.g.position.set(x, 0, z); needles(c); S.scene.add(c.g); return c; });
    const cup = box(0.3, 0.35, 0.3, lam('#f8fafc'), false, 0.03); S.scene.add(cup);
    post = (lt) => steam([[cup.position.x, cup.position.y + 0.3, cup.position.z]], lt, 0.5);
    return (lt, d) => { gs.forEach((c, i) => { knit(c, lt, i * 2); c.g.rotation.x = Math.sin(lt * 2.4 + i) * 0.06; c.head.rotation.y = Math.sin(lt * 0.8 + i) * 0.2; }); S.scene.updateMatrixWorld(true); cup.position.set(-4.6, 1.3, -0.6);
      const p = ease(clamp(lt / d)); look(lerp(-4.4, -4.9, p), 3.6, lerp(5.6, 4.9, p), -5.5, 2.0, -1.0); };
  },
  reporterTrack(S) {
    home(S, { cars: false }); const r = reporter(0, 2.0, Math.PI / 2); S.scene.add(r.g); const as = [0, 1].map(i => { const a = agent(i + 2); a.g.position.set(2.5 + i * 2.2, 0, 1.6 + i * 0.6); a.g.rotation.y = Math.PI / 2; S.scene.add(a.g); return a; });
    return (lt, d) => { const x = lerp(-6, -2.2, lt / d); r.g.position.x = x; r.walk(lt, 0.5); r.armR.rotation.x = -2.0; as.forEach((a, i) => { a.g.position.x = x + 3.2 + i * 2.2; a.walk(lt + i, 0.5); a.armL.rotation.x = -0.3; });
      look(x + 0.5, 3.0, 11.5, x + 1.5, 2.6, 1.5); };
  },
  reporterCam(S) {
    home(S); const r = reporter(0, 4.0, Math.PI / 2); S.scene.add(r.g); const as = [[-5.0, 0.8], [5.0, 0.8], [8.5, 0.4]].map(([x, z], i) => { const a = agent(i + 1); a.g.position.set(x, 0, z); a.g.rotation.y = Math.PI; const cb = clipboard(); cb.position.set(0, -1.2, 0.35); a.armL.add(cb); S.scene.add(a.g); return a; });
    return (lt, d) => { const k = easeOut(clamp(lt / 0.45)); r.g.rotation.y = lerp(Math.PI / 2, 0, k); r.armR.rotation.x = lerp(-2.0, -1.3, k); r.head.rotation.y = Math.sin(lt * 0.9) * 0.05; as.forEach((a, i) => { a.armL.rotation.x = -1.3; a.head.rotation.x = Math.sin(lt * 2 + i) * 0.1; });
      const z = lerp(12.5, 8.6, ease(clamp((lt - 0.3) / (d - 0.3)))); look(0.3, 3.2, z, 0, 3.0, 3.5); };
  },
  agentsTense(S) {
    home(S); const as = [[-2.6, 0.6], [0, 0.9], [2.6, 0.6]].map(([x, z], i) => { const a = agent(i, { expr: 'nervous' }); a.g.position.set(x, 0, z); a.g.rotation.y = Math.PI; S.scene.add(a.g); return a; });
    post = (lt) => { vignette(0.4); };
    return (lt, d) => { as.forEach((a, i) => { a.legL.rotation.x = -0.5; a.legR.rotation.x = 0.4; a.g.position.y = -0.15; a.torso.rotation.x = 0; a.armL.rotation.x = a.armR.rotation.x = -0.9; a.g.position.z = [0.6, 0.9, 0.6][i] - lt * 0.35; a.head.rotation.y = Math.sin(lt * 3 + i * 2) * 0.35; a.setExpr(i === 1 ? 'nervous' : 'worried'); });
      const p = ease(clamp(lt / d)); look(lerp(7.5, 6.8, p), 3.2, lerp(7.0, 6.2, p), 0, 2.2, -0.5); };
  },
  doorOpens(S) {
    const { pivot } = home(S, { cars: false }); const G = grandma({ spk: null }); G.g.position.set(0, 0.3, -1.95); S.scene.add(G.g); const ld = ladle(); ld.position.set(0, -1.15, 0); ld.rotation.x = -1.4; G.armR.add(ld);
    const as = [[-1.6, 3.2], [1.6, 3.4]].map(([x, z], i) => { const a = agent(i, { expr: 'nervous' }); a.g.position.set(x, 0, z); a.g.rotation.y = Math.PI; S.scene.add(a.g); return a; });
    post = (lt) => { vignette(0.5); const k = clamp((lt - 0.5) / 1.4); if (k > 0) glowRays(...proj(0, 2.0, -2.2).slice(0, 2), 0.35 * k); };
    return (lt, d) => { const k = ease(clamp((lt - 0.4) / 1.6)); pivot.rotation.y = -1.5 * k; G.armR.rotation.x = -1.2; G.armR.rotation.z = 0; G.setExpr('flat'); as.forEach((a, i) => { a.g.position.z = [3.2, 3.4][i] + k * 0.6; a.legL.rotation.x = -0.3; a.legR.rotation.x = 0.3; });
      look(lerp(0.2, 0, lt / d), 3.0, lerp(8.6, 7.6, ease(clamp(lt / d))), 0, 2.3, -1.6); };
  },
  grandmaReveal(S) {
    const { pivot } = home(S, { cars: false }); pivot.rotation.y = -1.5; const G = grandma({ spk: null }); G.g.position.set(0, 0.3, -1.95); S.scene.add(G.g); const ld = ladle(); ld.position.set(0, -1.15, 0); G.armR.add(ld);
    post = (lt) => { glowRays(...proj(0, 2.4, -2.3).slice(0, 2), 0.4); const q = G.armR.localToWorld(V(0, -1.3, 1.4)); steam([[q.x, q.y + 0.2, q.z]], lt, 0.9); };
    return (lt, d) => { const u = back(clamp((lt - 0.3) / 0.35)); G.armR.rotation.x = lerp(-0.2, -2.0, u); G.armR.rotation.z = -0.1; ld.rotation.x = lerp(0, -1.0, u); G.setExpr(lt < 1.0 ? 'flat' : 'smug'); G.head.rotation.y = Math.sin(lt * 0.8) * 0.06; S.scene.updateMatrixWorld(true);
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), lerp(1.0, 1.4, p), lerp(7.0, 6.2, p), 0, 2.8, -1.95); };
  },
  agentsGulp(S) {
    const hm = home(S, { cars: false }); hm.pivot.rotation.y = -1.5; const a = agent(0, { expr: 'nervous' }); a.g.position.set(0, 0, 2.0); a.g.rotation.y = Math.PI; S.scene.add(a.g); const b = agent(1, { expr: 'worried' }); b.g.position.set(1.6, 0, 3.0); b.g.rotation.y = Math.PI; S.scene.add(b.g);
    post = (lt) => { sweat(lt, -0.45, 3.4, 2.55, 0.25); sweat(lt, 0.5, 3.3, 2.55, 0.6); };
    return (lt, d) => { a.head.rotation.x = lt > 0.7 && lt < 1.0 ? 0.15 : 0; a.setExpr(lt > 0.7 && lt < 1.0 ? 'shock' : 'nervous'); a.armL.rotation.x = -0.6; b.head.rotation.y = Math.sin(lt * 5) * 0.2;
      const p = ease(clamp(lt / d)); look(lerp(2.4, 2.1, p), 3.2, lerp(-1.4, -1.2, p), 0, 3.0, 2.0); };
  },
  grandmaLine(S) {
    const { pivot } = home(S, { cars: false }); pivot.rotation.y = -1.5; const G = grandma(); G.g.position.set(0, 0.3, -1.95); S.scene.add(G.g); const ld = ladle(); ld.position.set(0, -1.15, 0); ld.rotation.x = -0.8; G.armR.add(ld);
    post = (lt) => { glowRays(...proj(0, 3.6, -2.3).slice(0, 2), 0.25); };
    return (lt, d) => { G.armR.rotation.x = -1.6; G.armR.rotation.z = -0.15; G.setExpr(lt > 1.9 ? 'smile' : 'flat'); const tilt = lt > 1.0 && lt < 1.8 ? 0.12 : 0; G.head.rotation.z = lerp(G.head.rotation.z || 0, tilt, 0.2);
      const p = ease(clamp(lt / d)); look(0.2, 3.3, lerp(2.0, 1.7, p), 0, 3.1, -1.95); };
  },
  holdReact(S) {
    const hm = home(S, { cars: false }); hm.pivot.rotation.y = -1.5; const a = agent(0, { expr: 'flat' }); a.g.position.set(0, 0, 2.0); a.g.rotation.y = Math.PI; S.scene.add(a.g);
    post = (lt) => { if (lt > 1.2 && lt < 1.8) { ctx.save(); ctx.font = '900 90px Cap'; ctx.textAlign = 'center'; ctx.lineWidth = 16; ctx.strokeStyle = '#111'; ctx.fillStyle = '#fde047'; const s = 1 + Math.sin((lt - 1.2) * 30) * 0.05; ctx.translate(W / 2, 980); ctx.scale(s, s); ctx.strokeText('GRRRMBLE', 0, 0); ctx.fillText('GRRRMBLE', 0, 0); ctx.restore(); } if (lt > 1.9) heartsAt(W / 2, 520, lt); };
    return (lt, d) => { if (lt < 1.2) { a.setExpr('flat'); look(2.2, 3.2, -1.3, 0, 3.0, 2.0); return; } a.armL.rotation.x = -0.6; a.armL.rotation.z = 0.5; a.armR.rotation.x = -0.6; a.armR.rotation.z = -0.5; a.setExpr(lt < 1.9 ? 'worried' : 'smile'); a.head.rotation.x = lt < 1.9 ? 0.25 : 0;
      look(2.2, 3.2, lerp(-1.3, -1.5, ease(clamp((lt - 1.2) / 1.0))), 0, lerp(3.0, 2.7, ease(clamp((lt - 1.2) / 0.5))), 2.0, lt > 1.2 && lt < 1.8 ? 0.04 : 0, lt); };
  },
  dinnerWide(S) {
    const { ag, bowls } = diningHall(S); const gs = [-6.5, 6.5].map((x, i) => { const c = i ? gangGran(0) : grandma({ spk: null }); c.g.position.set(x, 0, -2.6); c.g.rotation.y = i ? -1.2 : 1.2; const ld = ladle(); ld.position.set(0, -1.15, 0); ld.rotation.x = -1.0; c.armR.add(ld); S.scene.add(c.g); return c; });
    post = (lt) => steam(bowls, lt, 0.6);
    return (lt, d) => { ag.forEach((a, i) => { a.armR.rotation.x = -1.3 - Math.abs(Math.sin(lt * 5 + i)) * 0.5; a.setExpr(i % 3 === 0 ? 'love' : 'smile'); a.head.rotation.x = 0.1 + Math.sin(lt * 5 + i) * 0.06; });
      gs.forEach((c, i) => { c.armR.rotation.x = -1.6 + Math.sin(lt * 3 + i) * 0.3; c.setExpr('smug'); });
      const p = ease(clamp(lt / d)); look(lerp(-7, -3, p), lerp(7.5, 6.0, p), lerp(9.5, 8.0, p), lerp(-2, 1, p), 1.8, -1.2); };
  },
  backupBread(S) {
    const { ag, bowls } = diningHall(S); const a = ag[1]; a.spk = 'a'; const rd = radio(); rd.position.set(0, -1.2, 0.25); a.armL.add(rd); const br = bread(1.7); S.scene.add(br); const T = 2.35;
    post = (lt) => { steam(bowls.slice(0, 3), lt, 0.6); const [bx, by] = proj(0.4, 1.8, -1.3); crumbs(bx, by, lt, T + 0.15); if (lt > T + 0.15 && lt < T + 0.45) shockLines(bx, by - 80, lt, '#fde68a'); };
    return (lt, d) => { a.armL.rotation.x = lt < T + 0.4 ? -2.4 : -1.3; a.armL.rotation.z = lt < T + 0.4 ? -0.35 : 0; a.armR.rotation.x = -1.3; a.setExpr(lt < T + 0.3 ? 'flat' : 'love'); a.head.rotation.y = lt < T ? 0.15 : 0;
      ag.forEach((b, i) => { if (b !== a) { b.armR.rotation.x = -1.3 - Math.abs(Math.sin(lt * 5 + i)) * 0.5; b.setExpr(lt > T + 0.2 ? 'shock' : 'smile'); } });
      const f = clamp((lt - T) / 0.25); br.position.set(0.4, lerp(9, 1.72, easeIn(f)), -1.3); const sq = lt > T + 0.25 ? Math.sin(clamp((lt - T - 0.25) / 0.25) * Math.PI) * 0.25 : 0; br.scale.set(1 + sq, 1 - sq, 1 + sq); br.rotation.y = 0.2;
      const p = ease(clamp(lt / d)); look(lerp(-3.8, -3.4, p), 4.5, lerp(2.8, 2.4, p), -1.4, 2.6, -2.6, lt > T + 0.25 && lt < T + 0.5 ? 0.06 : 0, lt); };
  },
  reporterLower(S) {
    const { ag, bowls } = diningHall(S); const r = reporter(7.6, 1.0, -0.35); S.scene.add(r.g); const G = grandma({ spk: null }); G.g.position.set(5.6, 0, 0.6); G.g.rotation.y = 1.2; const bw = bowl(); S.scene.add(bw); S.scene.add(G.g); const br = bread(1.7); br.position.set(0.4, 1.72, -1.3); br.rotation.y = 0.2; S.scene.add(br);
    post = (lt) => steam([...bowls, [bw.position.x, bw.position.y + 0.3, bw.position.z]], lt, 0.6);
    return (lt, d) => { const T = 0.5; const k = easeOut(clamp((lt - T) / 1.2)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 2.0 ? 0.12 : 0; r.head.rotation.y = lt > 2.0 ? 0.3 : 0;
      G.armR.rotation.x = -1.5; G.armL.rotation.x = -1.5; S.scene.updateMatrixWorld(true); bw.position.copy(G.armR.localToWorld(V(0.3, -1.25, 0))); G.setExpr('smug'); G.g.position.x = lerp(4.9, 5.6, ease(clamp(lt / 1.2)));
      ag.forEach((b, i) => { b.armR.rotation.x = -1.3 - Math.abs(Math.sin(lt * 5 + i)) * 0.5; b.setExpr('love'); });
      look(lerp(5.6, 6.1, ease(clamp(lt / d))), 3.6, lerp(9.0, 8.0, ease(clamp(lt / d))), 6.4, 2.5, -0.2); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['carTrack', 1.9], ['carsPark', 3.3], ['witnessShout', 5.3],
  ['knitWide', 7.1], ['knitBoss', 9.9], ['sweaterGag', 12.7], ['reporterKnit', 14.0],
  ['courierWide', 16.2], ['courierDoor', 18.4], ['soupStreet', 19.5], ['witnessSoup', 21.4],
  ['agentsArrive', 24.0], ['agentsSurround', 26.0], ['agentMegaphone', 28.0], ['porchGrans', 30.2], ['reporterTrack', 31.8], ['reporterCam', 33.3],
  ['agentsTense', 37.0], ['doorOpens', 38.4], ['grandmaReveal', 40.6], ['agentsGulp', 42.6], ['grandmaLine', 44.0], ['holdReact', 46.2],
  ['dinnerWide', 48.6], ['backupBread', 51.4], ['reporterLower', 54.6],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['GRANDMAS', 'BLACK', 'CARS', 'NOBODY', 'WHY', 'BINGUS', 'DELUXE!', 'DELUXE', 'KNITTING', 'SECRET', 'SWEATER', 'NORMAL', 'MYSTERIOUS', 'SOUP', 'EVERY', 'HAND', 'HAND!', 'AGENTS', 'RETIREMENT', 'GRANDMA', 'OUTSIDE', 'EXPLANATION', 'DOOR', 'HUNGRY', 'DINNER', 'BACKUP', 'BREAD']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], g: ['GRANDMA', '#fda4af'], a: ['AGENT', '#7dd3fc'] };
