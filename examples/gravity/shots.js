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
function sandwich(S, s = 1) {
  const g = new THREE.Group(); const L = [];
  [[0.9, 0.2, 0.9, '#e9b872'], [1.04, 0.07, 1.04, '#4ade80'], [0.94, 0.08, 0.94, '#facc15'], [0.84, 0.1, 0.84, '#ef4444'], [0.92, 0.24, 0.92, '#f2c37e']].forEach(([w, h, d, c]) => { const b = box(w, h, d, lam(c), false, 0.03); g.add(b); L.push({ b, h }); });
  let y = 0; L.forEach(l => { l.y0 = y + l.h / 2; l.b.position.y = l.y0; y += l.h; });
  g.scale.setScalar(s); S.scene.add(g);
  return { g, L, spread(k) { L.forEach((l, i) => { l.b.position.y = l.y0 + i * k; l.b.rotation.y = (i - 2) * k * 0.5; }); }, squash(k) { const w = 1 + (1 - k) * 0.75; g.scale.set(s * w, s * Math.max(0.05, k), s * w); } };
}
function plate(S, x, y, z) { const p = box(1.3, 0.06, 1.3, lam('#f8fafc'), false, 0.03); p.position.set(x, y, z); S.scene.add(p); return p; }
function clockTower(S, x, z) { const t = box(3.4, 13, 3.4, lam('#cbd5e1')); t.position.set(x, 6.5, z); S.scene.add(t); const tp = box(3.9, 0.5, 3.9, lam('#94a3b8')); tp.position.set(x, 13.2, z); S.scene.add(tp); const rf = mesh(new THREE.ConeGeometry(2.9, 3, 4), lam('#7c3aed'), 0.08); rf.rotation.y = Math.PI / 4; rf.position.set(x, 14.9, z); S.scene.add(rf);
  const f = labelBox(2.6, 2.6, 0.14, ['12:00'], '#fffbeb', '#111', 130); f.position.set(x, 10.6, z + 1.75); S.scene.add(f); const lb = labelBox(3.0, 0.7, 0.1, ['LUNCH TIME'], '#facc15', '#111', 74); lb.position.set(x, 8.6, z + 1.75); S.scene.add(lb); return f; }
function tableSet(S, x, z, n = 1) { const t = box(2.4, 0.15, 1.8, lam('#ffffff')); t.position.set(x, 1.6, z); S.scene.add(t); const l = box(0.2, 1.55, 0.2, lam('#475569'), false, 0.03); l.position.set(x, 0.78, z); S.scene.add(l); const ft = box(1.0, 0.1, 1.0, lam('#475569'), false, 0.03); ft.position.set(x, 0.05, z); S.scene.add(ft);
  const sw = []; for (let i = 0; i < n; i++) { const px = x + (n > 1 ? (i - (n - 1) / 2) * 1.15 : 0); plate(S, px, 1.71, z); const s = sandwich(S, n > 1 ? 0.75 : 0.85); s.g.position.set(px, 1.74, z); s.home = [px, 1.74, z]; sw.push(s); } return sw; }
function cafe(S, o = {}) {
  sidewalk(S); town(S, { rows: [[-18, 7]], minF: 1, maxF: 2, seed: 21, spacing: 9 }); lamp(S, -9, 3.1); lamp(S, 9, 3.1); tree(S, -10, -1, 0.8); tree(S, 10, -1, 0.8);
  [[-14, -30, 1.6], [12, -34, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 28, cz, s));
  const b = box(14, 6, 7, lam('#fde68a')); b.position.set(0, 3, -6.5); S.scene.add(b); const rf = box(14.6, 0.6, 7.6, lam('#15803d')); rf.position.set(0, 6.3, -6.5); S.scene.add(rf);
  for (let i = 0; i < 7; i++) { const aw = box(2.0, 0.5, 1.2, lam(i % 2 ? '#ffffff' : '#16a34a'), false, 0.03); aw.position.set(-6 + i * 2.0, 4.2, -2.6); aw.rotation.x = 0.35; S.scene.add(aw); }
  const sg = labelBox(6.0, 1.4, 0.2, ['CAFE'], '#15803d', '#ffffff', 90); sg.position.set(0, 5.4, -2.85); S.scene.add(sg);
  [-4.2, 4.2].forEach(x => { const w = box(3.6, 2.2, 0.1, lam('#bae6fd'), false, 0.05); w.position.set(x, 2.1, -2.95); S.scene.add(w); });
  const dr = box(1.8, 3.0, 0.12, lam('#7c2d12'), false, 0.04); dr.position.set(0, 1.5, -2.95); S.scene.add(dr);
  const menu = labelBox(1.6, 2.0, 0.15, ['SOUP', 'SANDWICH', 'PIE'], '#1f2937', '#fde047', 54); menu.position.set(2.0, 1.4, -2.2); menu.rotation.x = -0.15; S.scene.add(menu);
  const tables = (o.tables || [[-4.2, 0.4], [4.2, 0.4]]).map(([x, z]) => tableSet(S, x, z, o.n || 1)); return { tables };
}
function bus(S) {
  const g = new THREE.Group(); const Y = lam('#facc15');
  const body = box(9, 3, 3.2, Y); body.position.y = 2.2; g.add(body); const roof = box(9.1, 0.3, 3.3, lam('#f59e0b')); roof.position.y = 3.8; g.add(roof);
  const st = box(9.06, 0.15, 3.26, lam('#111'), false, 0); st.position.y = 2.3; g.add(st);
  [1, -1].forEach(s => { for (let i = 0; i < 6; i++) { const w = box(1.1, 0.9, 0.06, lam('#bae6fd'), false, 0.03); w.position.set(-3.6 + i * 1.3, 3.0, 1.62 * s); g.add(w); } });
  const hood = box(1.4, 1.6, 3.0, Y); hood.position.set(5.2, 1.5, 0); g.add(hood); const ws = box(0.06, 1.1, 2.6, lam('#bae6fd'), false, 0.03); ws.position.set(4.52, 3.0, 0); g.add(ws);
  [-1, 1].forEach(s => { const hl = box(0.08, 0.35, 0.5, lam('#fff7cc', { emissive: 0x666633 }), false, 0.02); hl.position.set(5.92, 1.6, 1.0 * s); g.add(hl); });
  [[-3, 1.55], [-3, -1.55], [3.4, 1.55], [3.4, -1.55]].forEach(([x, z]) => { const w = box(1.3, 1.3, 0.5, lam('#1f2937')); w.position.set(x, 0.65, z); g.add(w); const hb = box(0.5, 0.5, 0.54, lam('#9ca3af'), false, 0.02); hb.position.set(x, 0.65, z); g.add(hb); });
  const lb = labelBox(3.6, 0.6, 0.08, ['SCHOOL BUS'], '#facc15', '#111', 74); lb.position.set(-0.6, 1.55, 1.64); g.add(lb);
  S.scene.add(g); return g;
}
function lot(S) {
  const p = new THREE.Mesh(new THREE.PlaneGeometry(44, 16), lam('#6b7280')); p.rotation.x = -Math.PI / 2; p.position.set(0, 0.035, -4); p.receiveShadow = true; S.scene.add(p);
  for (let x = -20; x <= 20; x += 5) { if (Math.abs(x) < 6) continue; const l = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 6), lam('#f8fafc')); l.rotation.x = -Math.PI / 2; l.position.set(x, 0.04, -4); S.scene.add(l); }
  const spot = new THREE.Mesh(new THREE.PlaneGeometry(12, 4.2), new THREE.MeshToonMaterial({ map: canvasTex(512, 180, (g, w, h) => { g.fillStyle = '#6b7280'; g.fillRect(0, 0, w, h); g.strokeStyle = '#facc15'; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = '#facc15'; g.font = '900 90px Cap'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BUS ONLY', w / 2, h / 2 + 4); }), gradientMap: grad, transparent: true }));
  spot.rotation.x = -Math.PI / 2; spot.position.set(0, 0.045, -4); spot.receiveShadow = true; S.scene.add(spot);
  const sc = box(26, 7, 6, lam('#fca5a5')); sc.position.set(0, 3.5, -16); S.scene.add(sc); const sr = box(26.6, 0.6, 6.6, lam('#7f1d1d')); sr.position.set(0, 7.2, -16); S.scene.add(sr);
  const sg = labelBox(7, 1.4, 0.2, ['SCHOOL'], '#1d4ed8', '#fff', 90); sg.position.set(0, 5.6, -12.9); S.scene.add(sg);
  for (let i = 0; i < 6; i++) { const w = box(2.2, 1.6, 0.1, lam('#bae6fd'), false, 0.04); w.position.set(-10 + i * 4 + (i > 2 ? 0 : 0), 2.6, -12.95); if (Math.abs(w.position.x) > 3) S.scene.add(w); }
  [-15, 15].forEach(x => tree(S, x, -8, 1)); [[-14, -40, 1.8], [14, -44, 1.6]].forEach(([cx, cz, s]) => cloud(S, cx, 26, cz, s));
}
function office(S) {
  room(S, 14, 10, 6.5, '#dbeafe', '#92400e', { light: 20 });
  const win = box(3.4, 2.6, 0.1, lam('#7dd3fc'), false, 0.05); win.position.set(-3.6, 3.7, -4.85); S.scene.add(win); const wf = box(0.15, 2.6, 0.14, lam('#f8fafc'), false, 0.02); wf.position.set(-3.6, 3.7, -4.8); S.scene.add(wf);
  const pf = box(2.2, 2.6, 0.12, lam('#a16207')); pf.position.set(2.6, 4.0, -4.85); S.scene.add(pf); const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshToonMaterial({ map: faceTex('#f2c9a0', 'smug'), gradientMap: grad })); pic.position.set(2.6, 4.1, -4.77); S.scene.add(pic); const ph = box(1.6, 0.4, 0.05, lam('#111'), false, 0); ph.position.set(2.6, 5.0, -4.75); S.scene.add(ph);
  const fp = box(0.12, 4.6, 0.12, lam('#a16207'), false, 0.03); fp.position.set(5.6, 2.3, -4.2); S.scene.add(fp); const fl = box(1.6, 1.0, 0.05, lam('#7c3aed'), false, 0.03); fl.position.set(6.4, 4.1, -4.2); S.scene.add(fl);
  const desk = new THREE.Group(); const top = box(4.4, 0.2, 2.0, lam('#7c2d12')); top.position.y = 1.6; desk.add(top); const fr = box(4.2, 1.4, 0.15, lam('#92400e'), false, 0.04); fr.position.set(0, 0.85, 0.9); desk.add(fr);
  [[-2, -0.85], [2, -0.85], [-2, 0.85], [2, 0.85]].forEach(([a, b]) => { const l = box(0.2, 1.5, 0.2, lam('#451a03'), false, 0.03); l.position.set(a, 0.75, b); desk.add(l); });
  const np = labelBox(1.6, 0.4, 0.3, ['MAYOR'], '#facc15', '#111', 110); np.position.set(0.8, 1.9, 0.6); desk.add(np);
  const bricks = []; [[-1.6, 0, 0], [-1.6, 0.42, 0.1], [-0.8, 0, -0.3], [1.7, 0, -0.4], [1.7, 0.42, -0.4]].forEach(([x, y, r]) => { const bk = box(0.8, 0.4, 0.42, lam('#b91c1c'), false, 0.03); bk.position.set(x, 1.9 + y, -0.3); bk.rotation.y = r; desk.add(bk); bricks.push(bk); });
  desk.position.set(0, 0.1, -1.0); S.scene.add(desk);
  const papers = []; for (let i = 0; i < 9; i++) { const p = box(0.7, 0.03, 0.9, lam('#ffffff'), false, 0.02); S.scene.add(p); papers.push(p); }
  const flyP = (lt) => papers.forEach((p, i) => { p.position.set(-5 + (i * 1.3) % 10 + Math.sin(lt * 0.6 + i) * 0.4, 2.6 + (i % 4) * 0.9 + bob(lt, i, 0.3), -3.6 + (i % 3) * 1.6); p.rotation.set(Math.sin(lt + i) * 0.8, lt * 0.4 + i, Math.cos(lt * 0.7 + i) * 0.6); });
  const chair = box(1.4, 1.8, 0.3, lam('#7f1d1d')); S.scene.add(chair);
  return { desk, bricks, papers, flyP, chair };
}
function hallway(S) {
  room(S, 8, 20, 5.2, '#94a3b8', '#4b5563', { light: 15, ceil: '#64748b' });
  [[4.5, '#b45309', 0.35], [3.9, '#9ca3af', 0.28]].forEach(([y, c, s]) => { const p = box(s, s, 20, lam(c), false, 0.03); p.position.set(-3.55, y, 0); S.scene.add(p); });
  for (let z = -8; z <= 6; z += 3.5) { const l = box(1.2, 0.12, 0.6, lam('#fefce8', { emissive: 0x99996a }), false, 0.02); l.position.set(0, 5.05, z); S.scene.add(l); }
  [[3.9, -4, 'BOILER'], [3.9, 2, 'STORAGE']].forEach(([x, z, t]) => { const d = box(0.12, 3.2, 1.8, lam('#475569')); d.position.set(x, 1.7, z); S.scene.add(d); const lb = labelBox(1.4, 0.4, 0.06, [t], '#fde047', '#111', 100); lb.position.set(x - 0.1, 3.7, z); lb.rotation.y = -Math.PI / 2; S.scene.add(lb); });
  const bk = box(0.9, 0.8, 0.9, lam('#facc15')); bk.position.set(-2.8, 0.5, -3); S.scene.add(bk); const mop = box(0.1, 2.8, 0.1, lam('#a16207'), false, 0.02); mop.position.set(-2.6, 1.8, -3.1); mop.rotation.z = -0.25; S.scene.add(mop);
  const glow = box(3.2, 3.4, 0.05, lam('#fde68a', { emissive: 0x665500, emissiveIntensity: 0.6 }), false, 0); glow.position.set(0, 2.8, -9.86); S.scene.add(glow);
  const pnl = gravityPanel(S, 0, 2.8, -9.75);
  const lbtn = new THREE.Group(); const lp = box(1.3, 1.5, 0.12, lam('#e5e7eb')); lbtn.add(lp); const bt = box(0.55, 0.55, 0.3, lam('#ef4444')); bt.position.set(0, -0.15, 0.15); lbtn.add(bt); const bl = labelBox(1.2, 0.42, 0.05, ['LUNCH', 'BREAK'], '#ffffff', '#111', 64); bl.position.set(0, 0.48, 0.08); lbtn.add(bl); lbtn.position.set(2.4, 2.6, -9.8); S.scene.add(lbtn);
  const sticky = labelBox(0.6, 0.6, 0.03, ['DO NOT', 'TOUCH'], '#fde047', '#b91c1c', 70); sticky.position.set(-1.55, 4.55, -9.6); sticky.rotation.z = 0.12; S.scene.add(sticky);
  return pnl;
}
function gravityPanel(S, x, y, z) {
  const g = new THREE.Group(); const pl = box(2.6, 2.9, 0.2, lam('#374151')); g.add(pl);
  const tt = labelBox(2.3, 0.55, 0.08, ['GRAVITY'], '#fde047', '#111', 120); tt.position.set(0, 1.1, 0.12); g.add(tt);
  [['OFF', -1.0, 0.0, '#e5e7eb'], ['ON', 0, 0.55, '#86efac'], ['x2', 1.0, 0.0, '#fca5a5']].forEach(([t, lx, ly, c]) => { const l = labelBox(0.56, 0.32, 0.05, [t], c, '#111', 160); l.position.set(lx, ly, 0.12); g.add(l); });
  const lever = new THREE.Group(); lever.position.set(0, -0.95, 0.16); const hd = box(0.14, 0.95, 0.14, lam('#d1d5db'), false, 0.03); hd.position.y = 0.48; lever.add(hd); const kn = box(0.3, 0.3, 0.3, lam('#ef4444'), false, 0.03); kn.position.y = 1.0; lever.add(kn); g.add(lever);
  const base = box(0.6, 0.3, 0.2, lam('#111'), false, 0.02); base.position.set(0, -0.95, 0.12); g.add(base);
  g.position.set(x, y, z); S.scene.add(g); lever.rotation.z = 0.85; return { g, lever, knob: () => { g.updateMatrixWorld(true); return lever.localToWorld(V(0, 1.0, 0)); } };
}
function townHall(S) {
  sidewalk(S); town(S, { rows: [[-4, 7], [-18, 7]], minF: 1, maxF: 2, seed: 31, spacing: 9, skip: (x, z) => z > -10 && Math.abs(x) < 11 });
  const b = box(16, 8, 7, lam('#e5e7eb')); b.position.set(0, 4, -7); S.scene.add(b); const pd = mesh(new THREE.ConeGeometry(9, 3, 4), lam('#94a3b8'), 0.08); pd.rotation.y = Math.PI / 4; pd.scale.z = 0.5; pd.position.set(0, 9.5, -3.6); S.scene.add(pd);
  const rf = box(16.6, 0.6, 7.6, lam('#94a3b8')); rf.position.set(0, 8.3, -7); S.scene.add(rf);
  for (let i = 0; i < 6; i++) { const c = box(0.8, 7, 0.8, lam('#f8fafc')); c.position.set(-6.5 + i * 2.6, 3.6, -2.9); S.scene.add(c); }
  for (let i = 0; i < 3; i++) { const s = box(14, 0.3, 1.0, lam('#cbd5e1'), false, 0.03); s.position.set(0, 0.15 + i * 0.3, -2.0 - i * 0.6); S.scene.add(s); }
  const sg = labelBox(7.2, 1.3, 0.2, ['TOWN HALL'], '#1e3a8a', '#fde047', 84); sg.position.set(0, 7.5, -3.0); S.scene.add(sg);
  const fp = box(0.2, 9, 0.2, lam('#9ca3af'), true, 0.03); fp.position.set(9.5, 4.5, -2); S.scene.add(fp); const fl = box(2.6, 1.6, 0.06, lam('#7c3aed'), false, 0.03); S.scene.add(fl);
  [[-14, -30, 1.6], [12, -34, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 28, cz, s)); lamp(S, -12, 3.1); lamp(S, 12, 3.1);
  return { fl };
}
function busInterior(S) {
  room(S, 5.2, 14, 4.2, '#fef3c7', '#475569', { light: 14 });
  [-1, 1].forEach(s => { for (let i = 0; i < 4; i++) { const z = -3.5 + i * 2.4; const st = box(1.6, 0.5, 1.0, lam('#1d4ed8')); st.position.set(1.55 * s, 0.85, z); S.scene.add(st); const bk = box(1.6, 1.3, 0.2, lam('#1e40af')); bk.position.set(1.55 * s, 1.45, z + 0.55); S.scene.add(bk); const w = box(0.08, 1.0, 1.6, lam('#7dd3fc'), false, 0.03); w.position.set(2.5 * s, 2.6, z); S.scene.add(w); } });
  const wsh = box(4.6, 1.6, 0.08, lam('#7dd3fc'), false, 0.03); wsh.position.set(0, 2.7, -6.85); S.scene.add(wsh);
}

// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    street(S, 4); clockTower(S, 0, -10);
    const ps = [[-7, 1.6], [-2.5, 1.2], [2.8, 1.8], [7, 1.3]].map(([x, z], i) => { const c = folk(i); c.g.position.set(x, 0, z); c.g.rotation.y = (i % 2 ? -0.4 : 0.4); S.scene.add(c.g); return c; });
    const hats = [[-5, 2, '#ef4444'], [0.5, 2.6, '#3b82f6'], [5, 2.2, '#22c55e']].map(([x, z, c]) => { const h = box(0.6, 0.35, 0.6, lam(c), false, 0.03); h.position.set(x, 0.2, z); S.scene.add(h); return h; });
    return (lt, d) => { const u = clamp((lt - 0.3) / 1.5);
      ps.forEach((c, i) => { floaty(c, lt, i, easeOut(u) * (0.5 + i % 2 * 0.5), u); c.setExpr(u > 0.3 ? 'shock' : 'neutral'); });
      hats.forEach((h, i) => { h.position.y = 0.2 + easeIn(u) * (3 + i); h.rotation.set(lt * (1 + i), lt * 2, 0); });
      const p = ease(clamp(lt / d)); look(lerp(-1.5, 0, p), lerp(3.5, 5.0, p), lerp(25, 17, p), 0, lerp(5.5, 7.0, p), -5); };
  },
  lunchLift(S) {
    street(S, 7); const sw = tableSet(S, 0, 1.0, 3); const cups = [-1.0, 1.0].map(x => { const c = box(0.3, 0.45, 0.3, lam('#38bdf8'), false, 0.025); c.position.set(x, 1.9, 1.6); S.scene.add(c); return c; });
    const ps = [[-1.6, -0.4, 0.3], [1.6, -0.4, -0.3]].map(([x, z, r], i) => { const c = folk(i + 3); c.g.position.set(x, 0, z); c.g.rotation.y = r; S.scene.add(c.g); return c; });
    post = (lt) => { if (lt > 0.3) sparkleAt(sw.map(s => [s.g.position.x, s.g.position.y + 0.6, s.g.position.z]), lt, 0.5); };
    return (lt, d) => { const u = easeOut(clamp((lt - 0.2) / 1.3));
      sw.forEach((s, i) => { s.g.position.y = s.home[1] + u * (2.2 + i * 0.5) + bob(lt, i, 0.08); s.g.rotation.set(u * Math.sin(i + lt) * 0.4, u * (lt + i), u * 0.3); s.spread(u * 0.12); });
      cups.forEach((c, i) => { c.position.y = 1.9 + u * (2 - i * 0.5); c.rotation.z = u * lt * (i ? 2 : -2); });
      ps.forEach((c, i) => { c.setExpr(lt > 0.6 ? 'shock' : 'smile'); c.head.rotation.x = lt > 0.6 ? -0.35 : 0; c.armL.rotation.x = c.armR.rotation.x = lt > 0.6 ? -2.4 + Math.sin(lt * 10 + i) * 0.2 : -0.4; c.g.position.y = lt > 0.9 ? (lt - 0.9) * 0.35 : 0; });
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.6, p), lerp(3.6, 3.9, p), lerp(11.0, 9.6, p), 0, lerp(2.8, 3.3, p), 0.4); };
  },
  floatPeople(S) {
    street(S, 9); const ps = [[-2.6, 1.6, 0.6], [0.4, 2.8, 1.4], [3.0, 1.2, 0.3]].map(([x, y, z], i) => { const c = folk(i + 1, { expr: i === 1 ? 'shock' : 'worried' }); c.g.position.set(x, y, z); c.g.rotation.y = (i - 1) * 0.4; S.scene.add(c.g); return { c, x, y, z }; });
    const bag = box(0.7, 0.6, 0.3, lam('#a16207'), false, 0.03); S.scene.add(bag); const dog = box(0.9, 0.6, 0.5, lam('#f5f5f4')); S.scene.add(dog);
    return (lt, d) => { ps.forEach(({ c, x, y, z }, i) => { floaty(c, lt, i, y + lt * 0.35); c.g.position.x = x; c.g.rotation.y = (i - 1) * 0.4 + Math.sin(lt * 0.8 + i) * 0.3; });
      bag.position.set(-1.0, 1.0 + lt * 0.6, 1.8); bag.rotation.set(lt, lt * 1.5, 0); dog.position.set(2.0, 4.2 + bob(lt, 3), -0.5); dog.rotation.z = lt * 0.8;
      const p = ease(clamp(lt / d)); look(lerp(-0.6, 0.6, p), lerp(1.2, 1.0, p), lerp(13, 11, p), 0, lerp(3.6, 4.2, p), 0); };
  },
  witnessShout(S) {
    street(S, 11); const w = WIT(); w.g.position.set(0, 0, 1.6); S.scene.add(w.g); const f = folk(4); f.g.position.set(-3.6, 2.2, -0.4); f.g.rotation.y = 0.5; S.scene.add(f.g);
    const sw = sandwich(S, 1.0); const T = 0.15;
    post = (lt) => { if (lt > T && lt < T + 0.8) shockLines(...proj(0, 3.0 + w.g.position.y, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { floaty(f, lt, 2, 2.2 + lt * 0.3); f.setExpr('worried'); sw.g.position.set(2.4, 2.4 + lt * 0.5, 0.4); sw.g.rotation.set(lt, lt * 1.4, 0.3);
      if (lt < T) w.setExpr('neutral'); else { w.setExpr('shock'); w.armL.rotation.z = -2.0 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.0 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt < T ? 0 : easeOut(clamp((lt - T) / 1.8)) * 0.6; w.legL.rotation.x = Math.sin(lt * 5) * 0.3 * clamp(lt - T); w.legR.rotation.x = -w.legL.rotation.x;
      look(0.4, 3.3 + w.g.position.y * 0.6, lerp(11.0, 7.6, easeOut(clamp(lt / 1.0))), -0.3, 2.9 + w.g.position.y * 0.8, 1.0, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  cafeWide(S) {
    const { tables } = cafe(S); const sws = []; for (let i = 0; i < 9; i++) { const s = sandwich(S, 1.5); sws.push(s); }
    const cs = [[-4.2, -0.9, 0], [4.2, -0.9, 0], [-1.6, 1.6, 2]].map(([x, z, i]) => { const c = folk(i, { expr: 'shock' }); c.g.position.set(x, 0, z); S.scene.add(c.g); return c; });
    tables.flat().forEach(s => s.g.visible = false);
    post = (lt) => sparkleAt(sws.slice(0, 4).map(s => [s.g.position.x, s.g.position.y + 0.5, s.g.position.z]), lt, 0.6);
    return (lt, d) => { sws.forEach((s, i) => { s.g.position.set(-6 + (i * 1.55) % 12 + Math.sin(lt + i) * 0.3, 6.8 + (i % 3) * 1.6 + lt * (0.5 + (i % 3) * 0.2), -3.5 + (i % 2) * 2); s.g.rotation.set(Math.sin(lt * 0.8 + i) * 0.6, lt * 0.7 + i, Math.cos(lt + i) * 0.4); s.spread(0.05 + 0.04 * Math.sin(lt * 2 + i)); });
      cs.forEach((c, i) => { c.head.rotation.x = -0.45; c.armR.rotation.x = -2.6 + Math.sin(lt * 7 + i) * 0.3; c.g.rotation.y = Math.sin(lt * 0.6 + i) * 0.3; });
      const p = ease(clamp(lt / d)); look(lerp(-5, 3, p), 4.6, 16.5, lerp(-3, 2, p), 6.0, -3); };
  },
  customerLine(S) {
    const { tables } = cafe(S); const c = customer(); c.g.position.set(-4.2, 0, -0.9); S.scene.add(c.g); const sw = tables[0][0];
    return (lt, d) => { const t = lt; sw.g.position.set(-3.7, 4.6 + t * 0.35, -0.5); sw.g.rotation.set(Math.sin(lt) * 0.3, lt * 0.8, 0.2); sw.spread(0.04);
      c.armR.rotation.x = -2.8 + Math.sin(lt * 9) * 0.15; c.armR.rotation.z = 0.2; c.armL.rotation.x = -0.3; c.g.position.y = Math.abs(Math.sin(lt * 6)) * 0.3; c.head.rotation.x = -0.25; c.setExpr(t < 0.5 ? 'shock' : 'worried');
      const p = ease(clamp(lt / d)); look(lerp(-2.8, -3.1, p), 3.0, lerp(5.4, 4.7, p), -4.0, 3.8, -0.9); };
  },
  sandwichFloat(S) {
    cafe(S); const s = sandwich(S, 1.2); const crumbsP = [];
    post = (lt) => { sparkleAt([[0.8, s.g.position.y + 0.9, 1.0], [-0.7, s.g.position.y + 0.2, 1.0]], lt, 0.7); };
    return (lt, d) => { const y = 4.0 + lt * 0.7; s.g.position.set(0, y, 1.0); s.g.rotation.set(0.25 + Math.sin(lt * 1.2) * 0.15, lt * 0.5, Math.sin(lt * 0.9) * 0.15); s.spread(0.08 + lt * 0.18);
      look(1.4 - lt * 0.3, y + 1.0, 6.4, 0, y + 0.2, 1.0); };
  },
  reporterCafe(S) {
    cafe(S); const r = reporter(1.6, 1.8, -0.3); S.scene.add(r.g); const sws = [0, 1, 2].map(i => sandwich(S, 1.0)); const T = 2.15;
    post = (lt) => { if (lt > T && lt < T + 0.25) star(...proj(1.6, 4.3, 1.8).slice(0, 2), 70, 1); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.armL.rotation.x = Math.sin(lt * 2) * 0.1;
      const s = sws[0]; if (lt < T) { const k = lt / T; s.g.position.set(lerp(-1.5, 1.6, k), lerp(2.6, 4.25, k), 1.8); } else { const k = lt - T; s.g.position.set(1.6 + k * 1.2, 4.25 + k * 2.2, 1.8); } s.g.rotation.set(0.2, lt * 0.9, 0.1);
      r.head.rotation.x = lt > T && lt < T + 0.3 ? 0.15 : 0; r.g.position.y = lt > T && lt < T + 0.2 ? -0.05 : 0;
      sws[1].g.position.set(-3, 5 + lt * 0.4, -1); sws[1].g.rotation.set(lt, lt, 0); sws[2].g.position.set(4.5, 4 + lt * 0.5, -1.5); sws[2].g.rotation.set(0, lt * 1.3, lt * 0.5);
      const p = ease(clamp(lt / d)); look(lerp(3.0, 2.6, p), 3.4, lerp(9.6, 8.4, p), 0.9, 3.1, 0.6, lt > T && lt < T + 0.2 ? 0.04 : 0, lt); };
  },
  reporterReact(S) {
    cafe(S); const r = reporter(0, 0, 0); S.scene.add(r.g); const s = sandwich(S, 0.7);
    return (lt, d) => { r.armR.rotation.x = -1.3; const k = clamp(lt / d); s.g.position.set(lerp(-1.6, 1.4, k), lerp(2.7, 3.6, k), 1.4); s.g.rotation.set(0.2, lt, 0.1); s.spread(0.05); r.head.rotation.y = lerp(-0.25, 0.25, ease(k)); r.setExpr('flat');
      look(lerp(0.35, 0.2, k), 3.05, lerp(3.9, 3.6, k), 0, 3.0, 0); };
  },
  busLot(S) {
    lot(S); const b = bus(S); b.position.set(0, 0, -4); const kids = [0, 1].map(i => { const k = kid(i, { expr: 'shock' }); k.g.position.set(-7 - i * 1.6, 0, 1.2); S.scene.add(k.g); return k; });
    post = (lt) => sparkleAt([[-2, 1.0, -2.2], [2, 1.2, -2.2]], lt, 0.5);
    return (lt, d) => { const u = easeIn(clamp(lt / d)) * 0.6 + clamp(lt / d) * 1.4; b.position.y = u * 1.6; b.rotation.z = Math.sin(lt * 1.3) * 0.06 * u; b.rotation.x = Math.sin(lt * 0.9) * 0.04 * u;
      kids.forEach((k, i) => { k.head.rotation.x = -0.3; k.armR.rotation.x = -2.5 + Math.sin(lt * 8 + i) * 0.3; });
      const p = ease(clamp(lt / d)); look(lerp(-11, -8, p), lerp(3.2, 3.6, p), lerp(15, 13, p), lerp(-1, 0, p), 2.6 + b.position.y * 0.5, -4); };
  },
  busLow(S) {
    lot(S); const b = bus(S); const g = folk(5, { shirt: '#f97316', expr: 'shock', cap: '#facc15' }); g.g.position.set(-3.4, 0, -1.6); g.g.rotation.y = 0.9; S.scene.add(g.g);
    const sign = new THREE.Group(); const pole = box(0.12, 1.4, 0.12, lam('#d1d5db'), false, 0.02); pole.position.y = 0.7; sign.add(pole); const sh = labelBox(1.0, 1.0, 0.08, ['STOP'], '#dc2626', '#fff', 150); sh.position.y = 1.7; sign.add(sh); S.scene.add(sign);
    return (lt, d) => { b.position.set(0, 4.6 + lt * 0.5, -4); b.rotation.z = Math.sin(lt * 1.2) * 0.05; b.rotation.x = 0.04;
      g.head.rotation.x = -0.6; g.armL.rotation.x = -1.4; g.setExpr('shock'); S.scene.updateMatrixWorld(true); const h = g.armL.localToWorld(V(0, -1.2, 0.2)); sign.position.set(h.x, h.y - 1.0, h.z); sign.rotation.z = Math.sin(lt * 3) * 0.08;
      const p = ease(clamp(lt / d)); look(lerp(-8.5, -7.8, p), 1.0, lerp(5.2, 4.6, p), -1, 4.6, -4); };
  },
  busInside(S) {
    busInterior(S); const D = driver(); D.g.position.set(0, 0.4, -5.2); S.scene.add(D.g); const wh = mesh(new THREE.TorusGeometry(0.42, 0.07, 6, 16), lam('#111'), 0.02); S.scene.add(wh);
    const ks = [[-1.5, -3.6], [1.5, -2.6], [-1.5, -1.0], [1.5, 0.2], [-1.5, 1.6]].map(([x, z], i) => { const k = kid(i, { expr: i % 2 ? 'smile' : 'shock', scale: 0.55 }); k.g.position.set(x, 4.1, z); k.g.rotation.z = Math.PI; S.scene.add(k.g); return k; });
    const bps = [0, 1, 2].map(i => { const b = box(0.6, 0.7, 0.3, lam(['#16a34a', '#ef4444', '#7c3aed'][i]), false, 0.03); S.scene.add(b); return b; });
    return (lt, d) => { D.g.position.y = 0.4 + bob(lt, 0, 0.12); D.armL.rotation.x = D.armR.rotation.x = -1.3; D.armL.rotation.z = 0.25; D.armR.rotation.z = -0.25; D.head.rotation.y = Math.sin(lt * 1.2) * 0.1; D.setExpr(lt > 1.3 ? 'smile' : 'neutral');
      S.scene.updateMatrixWorld(true); const h = D.armL.localToWorld(V(0.83, -1.2, 0.4)); wh.position.set(0, h.y, h.z); wh.rotation.set(0.3, 0, Math.sin(lt * 2) * 0.4);
      ks.forEach((k, i) => { k.armL.rotation.z = -1.6 - Math.sin(lt * 7 + i) * 0.4; k.armR.rotation.z = 1.6 + Math.sin(lt * 7 + i + 1) * 0.4; k.g.rotation.y = Math.sin(lt * 0.8 + i) * 0.3; });
      bps.forEach((b, i) => { b.position.set(-1.4 + i * 1.4, 1.6 + bob(lt, i, 0.4), -1 + i * 1.2); b.rotation.set(lt * 0.5 + i, lt * 0.3, i); });
      const p = ease(clamp(lt / d)); look(lerp(0.3, -0.1, p), lerp(1.7, 1.9, p), lerp(6.6, 5.6, p), 0, 2.6, -5); };
  },
  witnessBus(S) {
    street(S, 14); const b = bus(S); const w = WIT(); w.g.position.set(-0.4, 0, 1.6); w.g.rotation.y = 0.25; S.scene.add(w.g); const sw = sandwich(S, 0.6); const T = 0.1;
    post = (lt) => { if (lt > T && lt < T + 0.6) shockLines(...proj(-0.4, 3.0, 1.6).slice(0, 2), lt, '#86efac'); };
    return (lt, d) => { b.position.set(-9 + lt * 0.8, 9.5 + bob(lt, 0, 0.3), -9); b.rotation.set(0.05, 0.5, Math.sin(lt) * 0.08);
      w.setExpr(lt < T ? 'flat' : 'shock'); w.head.rotation.x = -0.2; w.head.rotation.y = 0.35; w.armR.rotation.x = -1.2; w.armL.rotation.x = lt < T ? -1.2 : -1.2 + Math.sin(lt * 14) * 0.2;
      S.scene.updateMatrixWorld(true); const h = w.armR.localToWorld(V(0, -1.3, 0.3)); const u = clamp((lt - 0.3) / 1.5); sw.g.position.set(h.x, h.y + 0.1 + easeIn(u) * 2.5, h.z); sw.g.rotation.set(u * 2, u * 3, 0);
      const p = ease(clamp(lt / d)); look(lerp(1.6, 1.2, p), 3.0, lerp(9.2, 7.0, p), -1.6, 4.2, 0, lt > T && lt < T + 0.35 ? 0.06 : 0, lt); };
  },
  townHallExt(S) {
    const { fl } = townHall(S); const ps = []; for (let i = 0; i < 10; i++) { const p = box(0.7, 0.03, 0.9, lam('#ffffff'), false, 0.02); S.scene.add(p); ps.push(p); }
    return (lt, d) => { fl.position.set(10.85, 8.0, -2); fl.rotation.y = Math.sin(lt * 3) * 0.2;
      ps.forEach((p, i) => { p.position.set(-6 + (i * 1.4) % 12 + Math.sin(lt + i) * 0.5, 4 + (i % 4) * 1.3 + lt * 0.8, -2 + (i % 3)); p.rotation.set(lt + i, lt * 0.5, i); });
      const p = ease(clamp(lt / d)); look(lerp(-2, 0, p), lerp(2.0, 3.0, p), lerp(22, 16, p), 0, lerp(6, 5.4, p), -4); };
  },
  mayorBricks(S) {
    const { desk, bricks, flyP, chair } = office(S); const M = mayor({ spk: null }); M.g.position.set(3.4, 0, -0.6); M.g.rotation.y = -1.1; S.scene.add(M.g); const nb = box(0.8, 0.4, 0.42, lam('#b91c1c'), false, 0.03); S.scene.add(nb); const T = 1.3;
    post = (lt) => dust([[1.9, 0.1, -0.1], [-1.9, 0.1, -0.1]], lt, T, 0.6);
    return (lt, d) => { flyP(lt); chair.position.set(-0.4, 2.8 + bob(lt, 1, 0.3), -3.0); chair.rotation.z = 0.3 + Math.sin(lt) * 0.2;
      desk.position.y = lt < T ? 0.1 + 0.5 + bob(lt, 0, 0.15) : 0.1 + Math.max(0, 0.5 - (lt - T) * 6) ; desk.rotation.z = lt < T ? Math.sin(lt * 2) * 0.05 : 0;
      M.armL.rotation.x = M.armR.rotation.x = lt < T ? lerp(-1.0, -1.6, clamp(lt / T)) : -0.6; M.setExpr(lt < T ? 'worried' : 'smug');
      S.scene.updateMatrixWorld(true); if (lt < T - 0.15) { const h = M.armR.localToWorld(V(-0.4, -1.3, 0.2)); nb.position.copy(h); nb.rotation.y = -1.1; } else { nb.position.set(1.7 + desk.position.x, desk.position.y + 2.72, -1.3); nb.rotation.y = 0.2; }
      const p = ease(clamp(lt / d)); look(lerp(3.4, 2.6, p), 3.8, lerp(10.0, 8.8, p), 1.4, 2.6, -1.2, lt > T && lt < T + 0.25 ? 0.06 : 0, lt); };
  },
  mayorLine(S) {
    const { flyP, chair } = office(S); const M = mayor(); M.g.position.set(0, 0, -2.6); S.scene.add(M.g);
    return (lt, d) => { flyP(lt); const y = 0.4 + lt * 0.18; M.g.position.y = y; M.legL.rotation.x = Math.sin(lt * 3) * 0.3; M.legR.rotation.x = -Math.sin(lt * 3) * 0.3; M.armL.rotation.x = -1.6; M.armL.rotation.z = 0.3; M.armR.rotation.x = -0.6 + Math.sin(lt * 4) * 0.15; M.hat.position.y = 1.3 + 0.15 + Math.sin(lt * 2) * 0.12; M.hat.rotation.z = Math.sin(lt * 1.5) * 0.15;
      chair.position.set(1.4, 1.4 + y, -3.4); chair.rotation.z = -0.3 + Math.sin(lt) * 0.1; M.setExpr(lt > 1.2 ? 'flat' : 'worried');
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.5, p), 3.6 + y * 0.9, lerp(3.1, 2.6, p), 0, 3.6 + y, -2.6); };
  },
  reporterFollow(S) {
    const { flyP, chair } = office(S); const r = reporter(0, 2.6, Math.PI / 2); S.scene.add(r.g); const pp = box(0.9, 0.03, 1.1, lam('#fff'), false, 0.02); S.scene.add(pp); const M = mayor({ spk: null }); M.g.position.set(-0.6, 1.4, -2.8); S.scene.add(M.g);
    return (lt, d) => { flyP(lt); chair.position.set(2.4, 3 + bob(lt, 2, 0.3), -3.4); const x = lerp(-4.5, -0.6, lt / d); r.g.position.x = x; r.walk(lt, 0.45); r.armR.rotation.x = -2.0; pp.position.set(x + 1.6, 3.6 + bob(lt, 0, 0.2), 2.6); pp.rotation.set(Math.sin(lt * 2) * 0.5, lt, 0.2);
      M.g.position.y = 1.4 + bob(lt, 1, 0.2); M.armL.rotation.x = M.armR.rotation.x = -1.5; M.setExpr('worried'); M.legL.rotation.x = Math.sin(lt * 4) * 0.5; M.legR.rotation.x = -M.legL.rotation.x;
      look(x + 1.2, 3.3, 10.6, x + 1.0, 2.9, 1.2); };
  },
  reporterCam(S) {
    const { flyP, chair } = office(S); const r = reporter(0.4, 2.4, Math.PI / 2); S.scene.add(r.g); const M = mayor({ spk: null }); M.g.position.set(-1.5, 1.2, -2.6); M.g.rotation.y = 0.3; S.scene.add(M.g);
    post = (lt) => vignette(0.25 + 0.2 * clamp(lt / 3.6));
    return (lt, d) => { flyP(lt); chair.position.set(2.6, 3 + bob(lt, 2, 0.3), -3.4); const k = easeOut(clamp(lt / 0.45)); r.g.rotation.y = lerp(Math.PI / 2, 0, k); r.armR.rotation.x = lerp(-2.0, -1.3, k); r.head.rotation.y = Math.sin(lt * 0.9) * 0.05;
      M.g.position.y = 1.2 + bob(lt, 1, 0.2) + lt * 0.08; M.g.rotation.z = Math.sin(lt * 0.7) * 0.2; M.armL.rotation.z = -2.6; M.armR.rotation.z = 2.6 + Math.sin(lt * 6) * 0.2; M.setExpr('worried');
      const z = lerp(10.8, 7.0, ease(clamp((lt - 0.3) / (d - 0.3)))); look(0.6, 3.2, z, 0.5, 3.0, 2.4); };
  },
  basement(S) {
    hallway(S); const J = janitor({ spk: null }); J.g.rotation.y = Math.PI; S.scene.add(J.g); const mop = box(0.1, 3.0, 0.1, lam('#a16207'), false, 0.02); S.scene.add(mop);
    post = (lt) => vignette(0.4);
    return (lt, d) => { const z = lerp(4.5, -3.5, lt / d); J.g.position.set(-0.6, 0, z); J.walk(lt, 0.45); J.jingle(lt); S.scene.updateMatrixWorld(true); const h = J.armR.localToWorld(V(0, -1.1, 0)); mop.position.set(h.x, h.y + 0.6, h.z); mop.rotation.x = 0.2;
      look(1.4, 3.5, z + 6.4, -0.4, 2.6, z - 5); };
  },
  switchReveal(S) {
    const pnl = hallway(S); const J = janitor({ spk: null }); J.g.position.set(-2.0, 0, -7.6); J.g.rotation.y = Math.PI * 0.85; S.scene.add(J.g);
    post = (lt) => { vignette(0.35); if (lt > 0.5) sparkleAt([[-1.1, 4.0, -9.6], [1.2, 3.95, -9.6], [0.0, 4.25, -9.6]], lt, 0.8); };
    return (lt, d) => { J.jingle(lt, 0.4); J.head.rotation.x = -0.15; J.armR.rotation.x = -0.3 - Math.sin(lt * 2) * 0.1; pnl.lever.rotation.z = 0.85 + Math.sin(lt * 9) * 0.02;
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), lerp(3.3, 3.1, p), lerp(-2.0, -3.4, p), 0.15, 3.1, -9.8); };
  },
  janitorTurn(S) {
    hallway(S); const J = janitor({ spk: null }); J.g.position.set(-0.9, 0, -7.6); S.scene.add(J.g);
    return (lt, d) => { const k = ease(clamp((lt - 0.2) / 0.9)); J.g.rotation.y = lerp(Math.PI * 0.95, 0.1, k); J.jingle(lt, 1 - k * 0.5); J.brows(k > 0.9 ? 0.2 : 0); J.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.2, -0.2, p), 3.2, lerp(-2.0, -2.8, p), -0.6, 2.9, -7.8); };
  },
  janitorLine(S) {
    hallway(S); const J = janitor(); J.g.position.set(-0.9, 0, -7.6); J.g.rotation.y = 0.1; S.scene.add(J.g);
    return (lt, d) => { J.setExpr('flat'); J.brows(lt > 1.2 && lt < 1.8 ? 0.45 : 0); J.armR.rotation.x = lt > 0.8 && lt < 1.6 ? -1.0 : -0.1; J.armR.rotation.z = lt > 0.8 && lt < 1.6 ? 0.5 : 0; J.head.rotation.y = Math.sin(lt * 0.8) * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(-0.1, -0.4, p), 3.2, lerp(-3.3, -3.7, p), -0.75, 3.05, -7.6); };
  },
  holdReact(S) {
    hallway(S); const J = janitor({ spk: null }); J.g.position.set(-0.9, 0, -7.6); J.g.rotation.y = 0.1; S.scene.add(J.g);
    post = (lt) => { vignette(0.35); sweat(lt, -0.4, 3.9, -7.0, 0.7); };
    return (lt, d) => { J.setExpr('flat'); J.brows(lt > 0.9 ? 0.25 : 0); look(-0.45, 3.2, lerp(-3.6, -3.8, lt / d), -0.75, 3.05, -7.6); };
  },
  witnessFlat(S) {
    street(S, 15); const w = WIT(); S.scene.add(w.g); const r = reporter(1.4, -1.4, -0.3); S.scene.add(r.g); const sw = sandwich(S, 0.6);
    return (lt, d) => { w.g.position.set(1.7, 3.6 + bob(lt, 0, 0.15), 1.4); w.g.rotation.set(0, 0.2, Math.PI / 2 - 0.1 + Math.sin(lt) * 0.05); w.setExpr('flat'); w.armL.rotation.z = -0.2; w.armR.rotation.z = 0.2; w.head.rotation.z = -0.5;
      r.g.position.y = 0.5 + bob(lt, 2, 0.15); r.g.rotation.z = -0.25; r.armR.rotation.x = -1.3; r.setExpr('flat');
      sw.g.position.set(-0.2 + Math.cos(lt * 2) * 2.0, 4.4, 1.4 + Math.sin(lt * 2) * 1.0); sw.g.rotation.y = lt * 2;
      const p = ease(clamp(lt / d)); look(lerp(0.2, 0.5, p), 3.3, lerp(11.0, 10.0, p), 0.0, 3.2, 0); };
  },
  leverDouble(S) {
    const pnl = hallway(S); const J = janitor({ spk: null }); J.g.position.set(-2.1, 0, -8.5); J.g.rotation.y = Math.PI * 0.75; S.scene.add(J.g); const T = 1.3;
    post = (lt) => { vignette(0.3); if (lt > T) { const [x, y] = proj(0, 2.8, -9.6); glowRays(x, y, 0.5 + Math.sin(lt * 30) * 0.1); sparkleAt([[0.9, 3.4, -9.5], [-0.8, 2.2, -9.5], [1.3, 2.0, -9.5], [0, 4.2, -9.5]], lt * 2, 1); } impactFlash(lt, T); };
    return (lt, d) => { const k = lt < 0.5 ? 0 : lt < 0.8 ? ease((lt - 0.5) / 0.3) : lt < 1.05 ? 1 : 1 + back(clamp((lt - 1.05) / 0.25)); pnl.lever.rotation.z = 0.85 - k * 0.85;
      J.armL.rotation.x = -1.8; J.armL.rotation.z = lerp(0.2, -0.3, clamp(k / 2)); J.jingle(lt, lt > T ? 1 : 0.3); J.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(2.2, 1.8, p), 3.2, lerp(-2.9, -3.5, p), -0.3, 3.0, -9.8, lt > T && lt < T + 0.5 ? 0.06 : 0, lt); };
  },
  thudTown(S) {
    street(S, 18); const b = bus(S); const ps = [[-5, 1.6], [-1.5, 1.2], [2.5, 1.8], [6, 1.4]].map(([x, z], i) => { const c = folk(i, { expr: 'shock' }); c.g.position.set(x, 0, z); S.scene.add(c.g); return c; });
    const sws = [0, 1, 2, 3].map(i => sandwich(S, 0.8)); const T = 0.2;
    post = (lt) => { dust([[-5, 0, 1.6], [-1.5, 0, 1.2], [2.5, 0, 1.8], [6, 0, 1.4], [8, 0, 6.5]], lt, T, 0.8); impactFlash(lt, T); };
    return (lt, d) => { const f = clamp(lt / T); const sq = lt < T ? 1 : 1 - 0.35 * Math.exp(-(lt - T) * 6) * Math.cos((lt - T) * 18);
      ps.forEach((c, i) => { c.g.position.y = (1 - f * f) * (2 + i % 2); c.g.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq)); c.g.rotation.z = (1 - f) * 0.3; c.setExpr(lt > T ? 'shock' : 'worried'); c.armL.rotation.z = -0.4; c.armR.rotation.z = 0.4; });
      b.position.set(8, (1 - f * f) * 6, 6.5); b.rotation.set(0, -0.2, 0); b.scale.set(1, lt < T ? 1 : 0.85 + 0.15 * (1 - Math.exp(-(lt - T) * 6)), 1);
      sws.forEach((s, i) => { s.g.position.set(-4 + i * 3, 0.06 + (1 - f * f) * 4, 2.4); s.squash(lt < T ? 1 : 0.18); });
      look(-1, 4.4, 18, 1.2, 2.2, 1, lt > T && lt < T + 0.6 ? 0.18 * (1 - (lt - T) / 0.6) : 0, lt); };
  },
  pancakeCafe(S) {
    const { tables } = cafe(S, { tables: [[0, 0.9]], n: 3 }); const sws = tables[0]; const c = customer({ spk: null }); c.g.position.set(0, 0, -0.6); S.scene.add(c.g); const T = 0.25;
    post = (lt) => { if (lt > T) sparkleAt([[0, 2.4, 1.3]], lt, 0.8); dust([[0, 1.75, 0.9]], lt, T, 0.6); };
    return (lt, d) => { sws.forEach((s, i) => { const f = clamp((lt - i * 0.08) / T); s.g.position.y = s.home[1] + (1 - f * f) * 3; const k = lt < T + i * 0.08 ? 1 : 0.16 + 0.12 * Math.exp(-(lt - T - i * 0.08) * 7) * Math.cos((lt - T) * 20); s.squash(k); s.g.rotation.y = i * 0.2; });
      c.setExpr(lt < T + 0.1 ? 'smile' : lt < 1.4 ? 'shock' : 'flat'); c.armL.rotation.x = c.armR.rotation.x = lt > T && lt < 1.4 ? -1.8 : -0.4; c.g.position.y = lt > T && lt < T + 0.25 ? back((lt - T) / 0.25) * 0.15 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.5, p), lerp(4.4, 4.1, p), lerp(7.6, 6.6, p), 0, 2.2, 0.4, lt > T && lt < T + 0.25 ? 0.05 : 0, lt); };
  },
  pancakeClose(S) {
    cafe(S, { tables: [[0, 0.9]], n: 1 }).tables[0].forEach(s => s.g.visible = false); const c = customer({ spk: null }); c.g.position.set(0, 0, -0.6); S.scene.add(c.g); const s = sandwich(S, 0.6); s.squash(0.16);
    post = (lt) => sparkleAt([[0.7, 3.4, 0.4], [-0.6, 2.6, 0.4]], lt, 0.6);
    return (lt, d) => { const u = back(clamp(lt / 0.5)); c.armL.rotation.x = c.armR.rotation.x = lerp(-0.4, -1.2, u); c.armL.rotation.z = 0.25; c.armR.rotation.z = -0.25; c.setExpr('flat');
      s.g.position.set(0, lerp(1.74, 2.2, u), lerp(0.9, 0.75, u)); s.g.rotation.set(lerp(0, 0.45, u), 0, Math.sin(lt * 3) * 0.06);
      const p = ease(clamp(lt / d)); look(lerp(0.7, 0.45, p), 3.1, lerp(5.6, 5.0, p), 0, 2.7, -0.6); };
  },
  reporterLower(S) {
    const { tables } = cafe(S, { n: 2 }); tables.flat().forEach(s => s.squash(0.16)); const r = reporter(1.0, 2.2, -0.3); S.scene.add(r.g); const c = customer({ spk: null }); c.g.position.set(-4.2, 0, -0.9); c.setExpr('flat'); S.scene.add(c.g); const w = WIT({ spk: null, expr: 'flat' }); w.g.position.set(4.4, 0, -0.8); w.g.rotation.y = -0.4; S.scene.add(w.g);
    return (lt, d) => { const T = 0.5; const k = easeOut(clamp((lt - T) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 2.0 ? 0.12 : 0; r.setExpr('flat');
      c.head.rotation.x = 0.2; w.head.rotation.x = 0.2; w.armR.rotation.x = -0.4;
      look(lerp(1.8, 1.5, ease(clamp(lt / d))), 3.4, lerp(9.2, 7.8, ease(clamp(lt / d))), 0.8, 2.8, 0.8); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['lunchLift', 1.8], ['floatPeople', 3.35], ['witnessShout', 4.85],
  ['cafeWide', 7.0], ['customerLine', 9.5], ['sandwichFloat', 11.2], ['reporterCafe', 12.45], ['reporterReact', 14.85],
  ['busLot', 16.0], ['busLow', 18.0], ['busInside', 19.45], ['witnessBus', 22.7],
  ['townHallExt', 24.6], ['mayorBricks', 26.3], ['mayorLine', 28.7], ['reporterFollow', 31.4], ['reporterCam', 33.0],
  ['basement', 36.6], ['switchReveal', 38.7], ['janitorTurn', 40.4], ['janitorLine', 41.9], ['holdReact', 44.6], ['witnessFlat', 46.0],
  ['leverDouble', 47.5], ['thudTown', 49.8], ['pancakeCafe', 51.0], ['pancakeClose', 53.5], ['reporterLower', 54.9],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['LUNCHTIME', 'WHY', 'NOON', 'CEILING', 'HAND', 'BRICKS', 'FLOATING', 'EXPLANATION', 'SWITCH', 'BUTTON', 'PANCAKE', 'SANDWICH', 'GRAVITY', 'GRAVITY.', 'LUNCHTIME.', 'WHY.', 'HUZZ', 'HUZZ!', 'NOON,', 'SANDWICH', 'SANDWICH!', 'FLOATS', 'NORMAL', 'SCHOOL', 'BUS', 'FLOATED', 'CEILING.', 'HAND!', 'MAYOR', 'BRICKS.', 'FLOATING.', 'EXPLANATION.', 'JANITOR', 'SWITCH.', 'LUNCH', 'BREAK', 'BUTTON.', 'DOUBLE', 'PANCAKE.']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], c: ['CUSTOMER', '#f9a8d4'], d: ['BUS DRIVER', '#7dd3fc'], m: ['MAYOR', '#fde047'], j: ['JANITOR', '#fdba74'] };
