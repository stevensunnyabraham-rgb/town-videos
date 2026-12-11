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

// ---------- cast ----------
function partyHat(c, col = '#ec4899') { const h = mesh(new THREE.ConeGeometry(0.36, 0.85, 4), lam(col), 0.04); h.rotation.y = Math.PI / 4; h.position.set(0.05, 1.75, 0); h.rotation.z = -0.12; c.head.add(h); const p = box(0.18, 0.18, 0.18, lam('#facc15'), false, 0.02); p.position.set(0.0, 2.2, 0); c.head.add(p); return h; }
function gary(o = {}) { const c = makeChar({ shirt: '#3b82f6', pants: '#1e3a8a', hair: '#7c2d12', quiff: true, expr: 'smile', spk: 'b', skin: '#f2c9a0', ...o }); partyHat(c); return c; }
function guest(i, o = {}) { const c = makeChar({ shirt: ['#f97316', '#22c55e', '#a855f7', '#ef4444', '#14b8a6', '#eab308'][i % 6], pants: ['#334155', '#1f2937', '#3f3f46'][i % 3], hair: ['#111', '#d97706', '#78350f', '#fde68a'][i % 4], skin: ['#f1c27d', '#8d5a3b', '#e0ac69', '#c68642', '#f2c9a0', '#6b4226'][i % 6], long: i % 3 === 1, lashes: i % 3 === 1, expr: 'smile', ...o }); partyHat(c, ['#22d3ee', '#facc15', '#f472b6', '#a3e635'][i % 4]); return c; }
function student(o = {}) { const c = makeChar({ shirt: '#f97316', pants: '#1e40af', hair: '#111', acc: 'glasses', spk: 's', skin: '#8d5a3b', expr: 'neutral', ...o }); const bp = box(0.9, 1.0, 0.4, lam('#16a34a')); bp.position.set(0, 1.85, -0.5); c.g.add(bp); return c; }
function librarian(o = {}) { return makeChar({ shirt: '#7c3aed', jacket: '#a78bfa', pants: '#4c1d95', hair: '#4b5563', bun: true, acc: 'glasses', lashes: true, expr: 'flat', skin: '#f1c27d', ...o }); }
function dave(o = {}) {
  const c = makeChar({ shirt: '#facc15', pants: '#374151', cap: '#ef4444', collar: '#fde68a', expr: 'smile', spk: 'd', skin: '#e0ac69', ...o });
  const ap = box(1.0, 1.0, 0.06, lam('#ffffff'), false, 0.03); ap.position.set(0, 1.45, 0.36); c.g.add(ap);
  const tag = labelBox(0.62, 0.28, 0.05, ['347 YRS'], '#ffffff', '#b91c1c', 88); tag.position.set(-0.3, 2.05, 0.37); c.g.add(tag); return c;
}
function manager(o = {}) {
  const c = makeChar({ shirt: '#dc2626', pants: '#111827', cap: '#111111', collar: '#991b1b', expr: 'flat', spk: 'm', skin: '#f2c9a0', belt: '#111', ...o });
  const mu = box(0.56, 0.11, 0.06, lam('#2a1b12'), false, 0.02); mu.position.set(0, 0.33, 0.55); c.head.add(mu);
  const brows = [-1, 1].map(s => { const b = box(0.34, 0.11, 0.06, lam('#1c120c'), false, 0.02); b.position.set(0.22 * s, 0.82, 0.55); b.rotation.z = -0.25 * s; c.head.add(b); return b; });
  const badge = labelBox(0.56, 0.26, 0.05, ['BOSS'], '#111', '#facc15', 120); badge.position.set(-0.28, 2.05, 0.37); c.g.add(badge);
  c.brows = (k) => brows.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = (-0.25 + k * 0.5) * s; b.position.y = 0.82 + Math.max(0, k) * 0.06; });
  return c;
}

// ---------- props ----------
function cake(S, x, y, z, s = 1) {
  const g = new THREE.Group(); const t1 = box(2.4, 0.8, 1.6, lam('#f9a8d4')); t1.position.y = 0.4; g.add(t1);
  const d1 = box(2.44, 0.14, 1.64, lam('#ffffff'), false, 0.02); d1.position.y = 0.72; g.add(d1);
  const t2 = box(1.6, 0.6, 1.1, lam('#fdf2f8')); t2.position.y = 1.1; g.add(t2);
  const d2 = box(1.64, 0.12, 1.14, lam('#ec4899'), false, 0.02); d2.position.y = 1.36; g.add(d2);
  const flames = []; const cm = [lam('#60a5fa'), lam('#facc15'), lam('#f472b6'), lam('#4ade80')]; const fm = lam('#fde047', { emissive: 0xffa500, emissiveIntensity: 0.9 });
  const add = (cx, cy, cz, i) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.34, 0.07), cm[i % 4]); c.position.set(cx, cy + 0.17, cz); g.add(c); const f = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.08), fm); f.position.set(cx, cy + 0.42, cz); g.add(f); flames.push(f); };
  let i = 0; for (let a = 0; a < 7; a++) for (let b = 0; b < 4; b++) add(-0.66 + a * 0.22, 1.42, -0.4 + b * 0.27, i++);
  for (let a = 0; a < 10; a++) { add(-1.08 + a * 0.24, 0.8, 0.68, i++); add(-1.08 + a * 0.24, 0.8, -0.68, i++); }
  g.position.set(x, y, z); g.scale.setScalar(s); S.scene.add(g);
  return { g, flames, flick(lt, k = 1) { flames.forEach((f, j) => { f.visible = k > 0.02; const q = 1 + Math.sin(lt * 23 + j * 1.7) * 0.3; f.scale.set(Math.min(k, 1.4), k * q * 1.4, Math.min(k, 1.4)); f.position.y = (j < 28 ? 1.84 : 1.22) + (k * q * 0.14 - 0.1) * 0.5; }); } };
}
function partyTable(S, x, z) { const t = box(5.2, 0.2, 2.2, lam('#fef3c7')); t.position.set(x, 1.3, z); S.scene.add(t); const cl = box(5.24, 0.5, 2.24, lam('#38bdf8'), false, 0.03); cl.position.set(x, 1.05, z); S.scene.add(cl); [[-2.3, -0.9], [2.3, -0.9], [-2.3, 0.9], [2.3, 0.9]].forEach(([a, b]) => { const l = box(0.2, 1.2, 0.2, lam('#a16207'), false, 0.03); l.position.set(x + a, 0.6, z + b); S.scene.add(l); }); }
function balloon(S, x, y, z, col) { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.5, 12, 10), lam(col), 0.04); b.scale.y = 1.2; g.add(b); const st = box(0.03, 2.2, 0.03, lam('#e5e7eb'), false, 0); st.position.y = -1.7; g.add(st); g.position.set(x, y, z); S.scene.add(g); return g; }
function park(S, o = {}) {
  sidewalk(S); town(S, { rows: [[-22, 6]], minF: 1, maxF: 2, seed: 9, spacing: 10 });
  [-12, -7, 8, 13].forEach((x, i) => tree(S, x, -9 - (i % 2) * 3, 1.0)); flowers(S, -6, -1.5, 8, 5); flowers(S, 7, -1.5, 8, 6);
  [[-14, -12, 1.6], [12, -16, 1.8], [0, -24, 1.5]].forEach(([cx, cz, s]) => cloud(S, cx, 20, cz, s));
  const banner = labelBox(7.5, 2.0, 0.12, ['HAPPY 200TH', 'GARY!'], '#7c3aed', '#fde047', 56); banner.position.set(0, 5.8, -4.5); S.scene.add(banner);
  [-3.9, 3.9].forEach(x => { const p = box(0.2, 6.4, 0.2, lam('#a16207'), true, 0.03); p.position.set(x, 3.2, -4.6); S.scene.add(p); });
  partyTable(S, 0, -1.5); const ck = cake(S, 0.9, 1.4, -1.5, 0.8);
  const bl = [[-4.5, 4.6, -4.0, '#ef4444'], [-5.2, 4.2, -3.2, '#facc15'], [4.6, 4.7, -4.0, '#22c55e'], [5.3, 4.1, -3.4, '#38bdf8'], [-4.0, 5.2, -4.8, '#a855f7'], [4.2, 5.3, -4.8, '#f472b6']].map(([x, y, z, c]) => balloon(S, x, y, z, c));
  return { ck, bl };
}
function bookshelf(S, x, z, w = 4, seed = 1, ry = 0) {
  const g = new THREE.Group(); const fr = box(w, 5.4, 1.0, lam('#78350f')); fr.position.y = 2.7; g.add(fr); const r = rng(seed); const cols = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#f97316', '#14b8a6', '#be185d'];
  for (let s = 0; s < 4; s++) { const sh = box(w - 0.2, 0.12, 0.9, lam('#92400e'), false, 0.02); sh.position.set(0, 0.5 + s * 1.3, 0.1); g.add(sh); let xx = -w / 2 + 0.25; while (xx < w / 2 - 0.4) { const bw = 0.18 + r() * 0.16, bh = 0.8 + r() * 0.35; const b = box(bw, bh, 0.7, lam(cols[Math.floor(r() * 8)]), false, 0.02); b.position.set(xx + bw / 2, 0.56 + s * 1.3 + bh / 2, 0.2); if (r() < 0.12) b.rotation.z = 0.25; g.add(b); xx += bw + 0.03; } }
  g.position.set(x, 0, z); g.rotation.y = ry; S.scene.add(g); return g;
}
function library(S) {
  room(S, 18, 14, 7, '#e9dcc0', '#7c4a1e', { light: 20 });
  [-6, -1.8, 2.4, 6.4].forEach((x, i) => bookshelf(S, x, -6.3, 3.8, i + 3));
  bookshelf(S, -8.3, -1, 3.6, 9, Math.PI / 2); bookshelf(S, 8.3, -1, 3.6, 11, -Math.PI / 2);
  const sg = labelBox(5.4, 1.0, 0.1, ['QUIET PLEASE'], '#14532d', '#fef9c3', 56); sg.position.set(0, 6.25, -5.6); S.scene.add(sg);
  const desk = box(4.2, 0.2, 2.0, lam('#a16207')); desk.position.set(0, 1.55, 0); S.scene.add(desk);
  [[-1.9, -0.8], [1.9, -0.8], [-1.9, 0.8], [1.9, 0.8]].forEach(([a, b]) => { const l = box(0.2, 1.45, 0.2, lam('#78350f'), false, 0.03); l.position.set(a, 0.75, b); S.scene.add(l); });
  const lampB = box(0.3, 0.8, 0.3, lam('#15803d'), false, 0.03); lampB.position.set(-1.5, 2.05, -0.4); S.scene.add(lampB); const sh = box(0.8, 0.4, 0.6, lam('#22c55e', { emissive: 0x114411 }), false, 0.03); sh.position.set(-1.4, 2.55, -0.25); S.scene.add(sh);
  const books = [[0.9, -0.2, '#ef4444'], [1.1, -0.2, '#3b82f6'], [1.0, -0.2, '#eab308']].map(([x, z, c], i) => { const b = box(0.9, 0.22, 0.65, lam(c), false, 0.02); b.position.set(x, 1.76 + i * 0.22, z); b.rotation.y = i * 0.2; S.scene.add(b); return b; });
  const st = student(); seat(st, 0.0); st.g.position.set(0, 0, -1.6); S.scene.add(st.g); st.armL.rotation.x = st.armR.rotation.x = -1.4;
  const ch = box(1.1, 1.5, 0.2, lam('#7f1d1d'), false, 0.04); ch.position.set(0, 1.85, -2.2); S.scene.add(ch);
  return { st, books };
}
function slipTex() { const t = canvasTex(256, 512, (g, w, h) => { g.fillStyle = '#fffdf2'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; g.font = '900 34px Cap'; g.textAlign = 'center'; g.fillText('LATE FEE', w / 2, 60); g.font = '900 26px Cap'; for (let i = 0; i < 9; i++) { g.fillStyle = i % 3 === 2 ? '#b91c1c' : '#475569'; g.fillText(i % 3 === 2 ? 'YEAR ' + (1726 + i * 33) : '. . . . . . . . . .', w / 2, 110 + i * 44); } g.strokeStyle = '#94a3b8'; g.lineWidth = 3; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(0, 2); g.lineTo(w, 2); g.stroke(); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
function fineSlip(S) { const tx = slipTex(); const m = new THREE.MeshToonMaterial({ map: tx, gradientMap: grad, side: THREE.DoubleSide }); const v = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1), m); const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1), m.clone()); fl.material.map = tx.clone(); fl.material.map.needsUpdate = true; fl.rotation.x = -Math.PI / 2; v.receiveShadow = fl.receiveShadow = true; S.scene.add(v, fl); return { v, fl, set(top, x, zHand, L) { const H = top - 0.02; v.scale.y = H; v.position.set(x, H / 2 + 0.01, zHand); tx.repeat.set(1, H / 2.2); fl.scale.y = Math.max(0.001, L); fl.position.set(x, 0.12, zHand + L / 2); fl.material.map.repeat.set(1, L / 2.2); fl.visible = L > 0.01; } }; }
function shackRoom(S, o = {}) {
  room(S, 16, 12, 6.5, '#fef3c7', '#cbd5e1', { light: 20 });
  for (let x = -7; x <= 7; x += 2) for (let z = -5; z <= 5; z += 2) { if ((x + z) % 4 === 0) continue; const t = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), lam('#e2e8f0')); t.rotation.x = -Math.PI / 2; t.position.set(x, 0.11, z); S.scene.add(t); }
  const stripe = box(15.6, 0.5, 0.06, lam('#ef4444'), false, 0); stripe.position.set(0, 2.2, -5.86); S.scene.add(stripe);
  const menu = labelBox(5.0, 2.2, 0.1, ['FRIES . . . 1', 'BURGER . . 3', 'SHAKE . . . 2'], '#111827', '#fde047', 50); menu.position.set(-2.4, 4.6, -5.8); S.scene.add(menu);
  const sign = labelBox(4.2, 0.9, 0.1, ['FRY SHACK'], '#ef4444', '#fff', 74); sign.position.set(-2.4, 6.0, -5.8); S.scene.add(sign);
  // employee of the month wall: all Dave
  const pics = []; const yrs = [1679, 1712, 1788, 1846, 1903, 1967, 1999, 2026];
  yrs.forEach((y, i) => { const px = 2.0 + (i % 4) * 1.4, py = 4.7 - Math.floor(i / 4) * 1.75; const fr = box(1.15, 1.15, 0.1, lam('#a16207'), false, 0.03); fr.position.set(px, py, -5.85); S.scene.add(fr); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshToonMaterial({ map: faceTex('#e0ac69', 'smile'), gradientMap: grad })); f.position.set(px, py, -5.79); S.scene.add(f); const cap = box(0.9, 0.2, 0.04, lam('#ef4444'), false, 0); cap.position.set(px, py + 0.4, -5.77); S.scene.add(cap); const lb = labelBox(1.0, 0.32, 0.05, [String(y)], '#ffffff', '#111', 130); lb.position.set(px, py - 0.78, -5.8); S.scene.add(lb); pics.push([px, py, -5.7]); });
  const eom = labelBox(5.4, 0.6, 0.1, ['EMPLOYEE OF THE MONTH'], '#1d4ed8', '#fff', 32); eom.position.set(4.1, 5.95, -5.8); S.scene.add(eom);
  // counter + fryer
  const ctr = box(9, 1.5, 1.2, lam('#ef4444')); ctr.position.set(0, 0.75, 1.6); S.scene.add(ctr); const top = box(9.1, 0.14, 1.3, lam('#f8fafc'), false, 0.03); top.position.set(0, 1.55, 1.6); S.scene.add(top);
  const fry = box(2.2, 1.6, 1.2, lam('#9ca3af')); fry.position.set(-3.6, 0.8, -2.6); S.scene.add(fry); const oil = box(1.9, 0.05, 0.95, lam('#fbbf24', { emissive: 0x553300 }), false, 0); oil.position.set(-3.6, 1.61, -2.6); S.scene.add(oil);
  const basket = new THREE.Group(); const bk = box(0.9, 0.4, 0.7, lam('#d1d5db'), false, 0.03); basket.add(bk); const fr2 = box(0.8, 0.1, 0.6, lam('#facc15'), false, 0.02); fr2.position.y = 0.2; basket.add(fr2); const hd = box(0.12, 0.12, 0.9, lam('#111'), false, 0.02); hd.position.set(0, 0.1, 0.75); basket.add(hd); basket.position.set(-3.6, 1.75, -2.6); S.scene.add(basket);
  const reg = box(0.9, 0.6, 0.7, lam('#374151')); reg.position.set(2.6, 1.95, 1.6); S.scene.add(reg); const scr = box(0.6, 0.4, 0.06, lam('#4ade80', { emissive: 0x115511 }), false, 0.02); scr.position.set(2.6, 2.4, 1.3); scr.rotation.x = -0.3; S.scene.add(scr);
  // back door (pivot) with glow
  const pivot = new THREE.Group(); pivot.position.set(-7.0, 0.1, -5.75); const dp = box(2.0, 3.6, 0.15, lam('#7c2d12')); dp.position.set(1.0, 1.8, 0); pivot.add(dp); const kn = box(0.16, 0.16, 0.2, lam('#facc15'), false, 0.02); kn.position.set(1.75, 1.7, 0.12); pivot.add(kn); const ex = labelBox(1.4, 0.4, 0.06, ['STAFF'], '#e5e7eb', '#111', 120); ex.position.set(1.0, 3.0, 0.1); pivot.add(ex); S.scene.add(pivot);
  const glow = box(1.95, 3.55, 0.05, lam('#fff7cc', { emissive: 0xfff0a0, emissiveIntensity: 1 }), false, 0); glow.position.set(-6.0, 1.9, -5.92); S.scene.add(glow);
  return { pivot, basket, pics, oil: [-3.6, 1.7, -2.6] };
}
function clipboardW(S) { const g = new THREE.Group(); const b = labelBox(1.1, 1.4, 0.06, ['NEW', 'POLICY:', 'RETIRE', 'AT 500'], '#fef3c7', '#111', 92); g.add(b); const c = box(0.5, 0.18, 0.12, lam('#9ca3af'), false, 0.02); c.position.set(0, 0.7, 0.05); g.add(c); S.scene.add(g); return g; }
function coupon(S) { const g = labelBox(1.3, 0.62, 0.04, ['COUPON', '1 MEDIUM FRY'], '#fde047', '#b91c1c', 54); S.scene.add(g); return g; }
function fryBox(S, s = 1) { const g = new THREE.Group(); const b = box(0.8, 0.9, 0.45, lam('#dc2626')); b.position.y = 0.45; g.add(b); const m = labelBox(0.42, 0.42, 0.04, ['FS'], '#fde047', '#dc2626', 150); m.position.set(0, 0.45, 0.24); g.add(m); const f = box(0.1, 0.9, 0.1, lam('#facc15'), false, 0.025); f.position.set(0.08, 1.15, 0); f.rotation.z = -0.12; g.add(f); g.scale.setScalar(s); S.scene.add(g); return { g, fry: f }; }
function handW(c, arm, off = V(0, -1.25, 0.15)) { c.g.updateMatrixWorld(true); return (arm === 'L' ? c.armL : c.armR).localToWorld(off.clone()); }
function exterior(S) {
  sidewalk(S); town(S, { rows: [[-4, 7], [-16, 7]], minF: 1, maxF: 2, seed: 12, spacing: 9, skip: (x, z) => z > -10 && Math.abs(x) < 9 }); lamp(S, -9, 3.1); lamp(S, 9, 3.1); [[-14, -30, 1.6], [12, -34, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 30, cz, s)); const b = box(12, 6, 7, lam('#fecaca')); b.position.set(0, 3, -6.2); S.scene.add(b); const rf = box(12.6, 0.6, 7.6, lam('#b91c1c')); rf.position.set(0, 6.3, -6.2); S.scene.add(rf);
  for (let i = 0; i < 6; i++) { const aw = box(2.1, 0.5, 1.2, lam(i % 2 ? '#ffffff' : '#ef4444'), false, 0.03); aw.position.set(-5.25 + i * 2.1, 4.2, -2.3); aw.rotation.x = 0.35; S.scene.add(aw); }
  const sg = labelBox(7.0, 1.5, 0.2, ['FRY SHACK'], '#fde047', '#b91c1c', 74); sg.position.set(0, 5.4, -2.55); S.scene.add(sg);
  const since = labelBox(3.4, 0.6, 0.1, ['SINCE 1679'], '#ffffff', '#111', 64); since.position.set(3.6, 3.3, -2.6); S.scene.add(since);
  [-3.6].forEach(x => { const w = box(3.6, 2.2, 0.1, lam('#bae6fd'), false, 0.05); w.position.set(x, 2.1, -2.65); S.scene.add(w); });
  const dr = box(1.8, 3.0, 0.12, lam('#7c2d12'), false, 0.04); dr.position.set(0.2, 1.5, -2.62); S.scene.add(dr);
  const fryG = fryBox(S, 2.2); fryG.g.position.set(5.2, 6.6, -4.5);
  return fryG;
}

// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    street(S, 4); const ps = [[-9, 1.4, 1], [-3, 2.0, -1], [3, 1.2, 1], [8, 1.8, -1], [0, 1.0, 1]].map(([x, z, dir], i) => { const c = guest(i, { spk: null }); c.head.children.filter(k => k.geometry && k.geometry.type === 'ConeGeometry').forEach(k => k.visible = false); c.head.children.forEach(k => { if (k.position.y > 2.1) k.visible = false; }); c.g.rotation.y = dir * Math.PI / 2; S.scene.add(c.g); return { c, x, z, dir }; });
    const sgn = labelBox(4.4, 1.4, 0.15, ['OLDEST RESIDENT:', 'AGE 412'], '#ffffff', '#1e3a8a', 42); sgn.position.set(-1, 3.2, -1.2); S.scene.add(sgn); const pole = box(0.2, 2.6, 0.2, lam('#374151'), true, 0.03); pole.position.set(-1, 1.3, -1.3); S.scene.add(pole);
    return (lt, d) => { ps.forEach(({ c, x, z, dir }, i) => { c.g.position.set(x + dir * lt * 1.8, 0, z); c.walk(lt + i * 0.3, 0.6); c.head.rotation.y = Math.sin(lt * 2 + i) * 0.3; });
      const p = ease(clamp(lt / d)); look(lerp(-4, -1.5, p), lerp(9, 4.2, p), lerp(24, 12, p), -1, lerp(2.4, 3.0, p), -1); };
  },
  benchPush(S) {
    street(S, 5); const bench = box(3.2, 0.2, 1.0, lam('#a16207')); bench.position.set(0, 1.0, -0.2); S.scene.add(bench); const bb = box(3.2, 0.9, 0.15, lam('#a16207'), false, 0.04); bb.position.set(0, 1.6, -0.7); S.scene.add(bb);
    const m = makeChar({ shirt: '#0ea5e9', pants: '#334155', hair: '#d97706', expr: 'smug', skin: '#f2c9a0' }); seat(m, -0.15); m.g.position.set(0, 0, -0.2); S.scene.add(m.g);
    const np = labelBox(1.7, 1.1, 0.04, ['TOWN TURNS', '400 TODAY'], '#f8fafc', '#111', 50); S.scene.add(np);
    const ca = box(0.14, 2.0, 0.14, lam('#78350f'), false, 0.03); ca.position.set(1.0, 1.0, 0.5); ca.rotation.z = -0.2; S.scene.add(ca);
    const lb = labelBox(1.1, 0.4, 0.05, ['AGE 388'], '#fde047', '#111', 88); lb.position.set(0, 2.9, -0.82); S.scene.add(lb);
    return (lt, d) => { m.armL.rotation.x = m.armR.rotation.x = -1.2; m.armL.rotation.z = 0.25; m.armR.rotation.z = -0.25; np.position.set(0, 1.95 + Math.sin(lt * 3) * 0.03, 0.85); np.rotation.x = -0.25; m.head.rotation.x = lt > 0.8 ? -0.1 : 0.15; m.head.rotation.y = lt > 0.8 ? Math.sin((lt - 0.8) * 3) * 0.2 : 0; m.setExpr(lt > 0.8 ? 'smug' : 'neutral');
      const p = easeOut(clamp(lt / d)); look(lerp(-1.0, 0.6, p), lerp(4.5, 3.2, p), lerp(14, 6.4, p), 0, 2.5, 0); };
  },
  portraitWall(S) {
    room(S, 14, 10, 6.5, '#d1fae5', '#92400e', { light: 18 }); const yrs = ['1826', '1926', '2026'];
    yrs.forEach((y, i) => { const x = (i - 1) * 3.2; const fr = box(2.4, 2.8, 0.15, lam('#a16207')); fr.position.set(x, 3.6, -4.85); S.scene.add(fr); const f = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshToonMaterial({ map: faceTex('#f2c9a0', 'smug'), gradientMap: grad })); f.position.set(x, 3.7, -4.76); S.scene.add(f); const hr = box(1.7, 0.4, 0.05, lam('#d97706'), false, 0); hr.position.set(x, 4.6, -4.74); S.scene.add(hr); const pl = labelBox(1.4, 0.45, 0.06, [y], '#fde047', '#111', 150); pl.position.set(x, 1.95, -4.8); S.scene.add(pl); });
    const m = makeChar({ shirt: '#0ea5e9', pants: '#334155', hair: '#d97706', expr: 'smug', skin: '#f2c9a0' }); m.g.position.set(4.4, 0, -2.0); m.g.rotation.y = -0.5; S.scene.add(m.g);
    return (lt, d) => { const p = ease(clamp(lt / d)); m.armR.rotation.x = lerp(0, -1.5, back(clamp((lt - 0.5) / 0.3))); m.armR.rotation.z = 0.5; m.head.rotation.y = lt > 0.9 ? 0.5 : -0.2; m.setExpr(lt > 0.9 ? 'smug' : 'neutral');
      look(lerp(-3.4, 2.0, p), 3.6, 6.8, lerp(-3.2, 1.6, p), 3.2, -3.6); };
  },
  witnessShout(S) {
    street(S, 11); const w = WIT(); w.g.position.set(0, 0, 1.6); S.scene.add(w.g); const old = makeChar({ shirt: '#a855f7', pants: '#334155', hair: '#111', expr: 'smug', spk: null }); old.g.position.set(-3.4, 0, -0.2); old.g.rotation.y = 0.5; S.scene.add(old.g);
    const lb = labelBox(1.5, 0.5, 0.05, ['AGE 251'], '#fde047', '#111', 88); lb.position.set(-3.4, 4.3, -0.2); lb.rotation.y = 0.5; S.scene.add(lb); const T = 0.15;
    post = (lt) => { if (lt > T && lt < T + 0.8) shockLines(...proj(0, 3.0, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { old.armR.rotation.x = -2.6 + Math.sin(lt * 10) * 0.25; old.armR.rotation.z = 0.2; lb.position.y = 4.3 + Math.sin(lt * 4) * 0.08;
      if (lt < T) w.setExpr('neutral'); else { w.setExpr('shock'); w.armL.rotation.z = -2.0 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.0 + Math.sin(lt * 12) * 0.2; w.g.position.y = lt < T + 0.2 ? back((lt - T) / 0.2) * 0.25 : Math.max(0, 0.25 - (lt - T - 0.2) * 0.5); }
      look(0.4, 3.25, lerp(11.0, 7.4, easeOut(clamp(lt / 1.0))), -0.4, 2.85, 1.0, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  partyWide(S) {
    const { ck, bl } = park(S); const G = gary({ spk: null }); G.g.position.set(-1.6, 0, -3.0); S.scene.add(G.g);
    const gs = [[-3.6, -2.4, 0.9], [-2.4, 0.4, 0.5], [3.6, -2.4, -0.9], [2.6, 0.5, -0.5], [-5.2, -0.6, 1.1], [5.0, -0.4, -1.0]].map(([x, z, r], i) => { const c = guest(i); c.g.position.set(x, 0, z); c.g.rotation.y = r + Math.PI * (z > 0 ? 1 : 0) * 0; S.scene.add(c.g); return c; });
    post = (lt) => sparkleAt([[-2, 5.5, -4], [2, 6.2, -4], [0, 4, -1.5]], lt, 0.8);
    return (lt, d) => { ck.flick(lt); bl.forEach((b, i) => { b.position.y += Math.sin(lt * 2 + i) * 0.004; b.rotation.z = Math.sin(lt * 1.5 + i) * 0.1; });
      gs.forEach((c, i) => { c.armL.rotation.z = -2.4 - Math.sin(lt * 9 + i) * 0.3; c.armR.rotation.z = 2.4 + Math.sin(lt * 9 + i) * 0.3; c.g.position.y = Math.abs(Math.sin(lt * 7 + i)) * 0.25; c.g.rotation.y = Math.atan2(-c.g.position.x, -3.3 - c.g.position.z) * 0.7; });
      G.armL.rotation.z = -2.6; G.armR.rotation.z = 2.6; G.g.position.y = Math.abs(Math.sin(lt * 5)) * 0.15;
      const p = ease(clamp(lt / d)); look(lerp(-6, -2, p), lerp(6.5, 5.2, p), lerp(17, 12.5, p), 0, 3.0, -2); };
  },
  garyLine(S) {
    const { ck, bl } = park(S); const G = gary(); G.g.position.set(-1.6, 0, -3.0); S.scene.add(G.g);
    post = (lt) => sparkleAt([[-1.2, 2.8, -1.0], [1.3, 2.6, -1.0], [0.4, 3.2, -1.6]], lt, 0.7);
    return (lt, d) => { ck.flick(lt); const t = lt; G.armR.rotation.x = 0; G.armR.rotation.z = t > 1.0 ? lerp(0, 2.5, back(clamp((t - 1.0) / 0.3))) + Math.sin(lt * 12) * 0.15 : 0; G.armL.rotation.z = -0.3 - Math.sin(lt * 4) * 0.1;
      G.setExpr(t > 1.1 ? 'smug' : 'smile'); G.head.rotation.y = Math.sin(lt * 1.6) * 0.1;
      const p = ease(clamp(lt / d)); look(lerp(-0.4, -0.8, p), lerp(3.6, 3.4, p), lerp(2.2, 1.5, p), -1.4, 2.9, -3.0); };
  },
  candleBlaze(S) {
    const { ck } = park(S); const gs = [[-1.4, -3.0], [3.2, -3.0], [-3.4, -2.2]].map(([x, z], i) => { const c = (i ? guest(i + 1, { spk: null }) : gary({ spk: null })); c.g.position.set(x, 0, z); c.g.rotation.y = i === 2 ? 0.8 : i ? -0.4 : 0.3; S.scene.add(c.g); return c; });
    post = (lt) => { glowRays(...proj(0, 2.4, -1.5).slice(0, 2), 0.45 + Math.sin(lt * 20) * 0.08); sparkleAt([[-1, 3, -1.5], [1, 3.2, -1.5], [0, 3.6, -1.2], [-0.5, 2.2, -0.8]], lt * 1.5, 0.8); };
    return (lt, d) => { ck.flick(lt, 1.0 + back(clamp(lt / 0.3)) * 2.2); gs.forEach((c, i) => { c.setExpr('shock'); c.g.position.z = [-3.0, -3.0, -2.2][i] - easeOut(clamp(lt / 0.4)) * 0.6; c.armL.rotation.x = c.armR.rotation.x = -1.8; });
      const p = ease(clamp(lt / d)); look(lerp(1.6, 1.2, p), lerp(3.6, 3.9, p), lerp(4.4, 4.9, p), 0.2, 2.8, -2.0, 0.02, lt); };
  },
  reporterParty(S) {
    const { ck, bl } = park(S); const r = reporter(2.2, 2.0, -0.3); S.scene.add(r.g); const G = gary({ spk: null }); G.g.position.set(-1.6, 0, -3.0); S.scene.add(G.g);
    const gs = [[-3.6, -2.4], [3.6, -2.4]].map(([x, z], i) => { const c = guest(i + 2, { spk: null }); c.g.position.set(x, 0, z); c.g.rotation.y = x > 0 ? -0.9 : 0.9; S.scene.add(c.g); return c; });
    return (lt, d) => { ck.flick(lt); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.armL.rotation.x = Math.sin(lt * 2) * 0.1; G.g.position.y = Math.abs(Math.sin(lt * 5)) * 0.12; G.armL.rotation.z = -2.6; G.armR.rotation.z = 2.6;
      gs.forEach((c, i) => { c.armR.rotation.x = -2.6 + Math.sin(lt * 8 + i) * 0.2; });
      bl.forEach((b, i) => { b.rotation.z = Math.sin(lt * 1.5 + i) * 0.12; });
      const p = ease(clamp(lt / d)); look(lerp(3.6, 3.0, p), 3.4, lerp(10.5, 8.6, p), 1.4, 2.9, 0.8); };
  },
  blowOut(S) {
    const { ck, bl } = park(S); const G = gary({ spk: null }); G.g.position.set(-1.6, 0, -3.0); S.scene.add(G.g);
    const gs = [[-3.6, -2.4, 0.9], [3.6, -2.4, -0.9], [-2.8, 0.2, 0.4], [2.8, 0.2, -0.4]].map(([x, z, r], i) => { const c = guest(i, { spk: null }); c.g.position.set(x, 0, z); c.g.rotation.y = r; S.scene.add(c.g); const hat = c.head.children.find(k => k.geometry && k.geometry.type === 'ConeGeometry'); return { c, hat }; });
    const T = 0.35; post = (lt) => { if (lt > T && lt < T + 0.6) { const [x, y] = proj(-1.6, 3.0, -2.6); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 10; for (let i = 0; i < 9; i++) { const yy = y - 200 + i * 55; const k = (lt - T) / 0.6; ctx.beginPath(); ctx.moveTo(x, yy * 0.2 + y * 0.8); ctx.lineTo(x + (i % 2 ? 1 : -1) * k * 900, yy); ctx.stroke(); } ctx.restore(); } };
    return (lt, d) => { const k = clamp((lt - T) / 0.3); ck.flick(lt, 1 - k); G.setExpr(lt < T ? 'neutral' : 'shock'); G.head.rotation.x = lt < T ? -0.2 : 0.15; G.torso.scale.set(1 + (lt < T ? lt / T * 0.15 : 0), 1, 1);
      gs.forEach(({ c, hat }, i) => { const u = clamp((lt - T - 0.05) / 0.7); c.setExpr(lt > T ? 'shock' : 'smile'); if (hat) { hat.position.set(0.05 + Math.sign(c.g.position.x) * u * 1.2, 1.75 + u * 3.5, -u * 1.5); hat.rotation.z = u * 6; } c.g.rotation.z = lt > T ? -Math.sign(c.g.position.x) * 0.15 * Math.sin(clamp((lt - T) / 0.5) * Math.PI) : 0; });
      bl.forEach((b, i) => { b.rotation.z = lt > T ? Math.sign(b.position.x) * -0.4 * Math.sin(clamp((lt - T) / 0.6) * Math.PI) : 0; });
      look(0, 4.6, lerp(9.5, 9.0, lt / d), 0, 2.8, -1.8, lt > T && lt < T + 0.4 ? 0.08 : 0, lt); };
  },
  libraryWide(S) {
    const { st } = library(S); const lb = librarian(); lb.g.position.set(-6, 0, 1.2); lb.g.rotation.y = Math.PI / 2; S.scene.add(lb.g); const sl = labelBox(0.7, 0.5, 0.04, ['FINE'], '#fffdf2', '#b91c1c', 120); S.scene.add(sl);
    return (lt, d) => { const x = lerp(-6, -2.4, clamp(lt / (d * 0.8))); lb.g.position.x = x; if (lt < d * 0.8) lb.walk(lt, 0.5); lb.armR.rotation.x = -1.4; S.scene.updateMatrixWorld(true); sl.position.copy(lb.armR.localToWorld(V(0, -1.3, 0.3))); sl.rotation.y = Math.PI / 2;
      st.armR.rotation.x = -1.4 + Math.sin(lt * 6) * 0.15; st.head.rotation.x = 0.2; st.head.rotation.y = lt > 1.2 ? -0.6 : 0; st.setExpr(lt > 1.2 ? 'confused' : 'neutral');
      const p = ease(clamp(lt / d)); look(lerp(-4, -1.5, p), lerp(5.2, 4.4, p), lerp(11, 8.5, p), -1, 2.2, -1); };
  },
  fineSlip(S) {
    const { st } = library(S); const lb = librarian(); lb.g.position.set(-2.4, 0, 0.9); lb.g.rotation.y = 0.9; S.scene.add(lb.g); const sl = fineSlip(S);
    return (lt, d) => { st.setExpr(lt < 0.6 ? 'confused' : 'shock'); st.armL.rotation.x = st.armR.rotation.x = -1.7; st.armL.rotation.z = 0.15; st.armR.rotation.z = -0.15; st.head.rotation.x = lt > 0.6 ? 0.35 : 0.1;
      lb.armR.rotation.x = lt < 0.4 ? -1.4 : lerp(-1.4, -0.2, clamp((lt - 0.4) / 0.4)); lb.setExpr('flat');
      const L = 7.5 * easeOut(clamp((lt - 0.3) / 1.6)); sl.set(1.66, 0, 1.06, L);
      const p = ease(clamp(lt / d)); look(lerp(1.6, 2.6, p), lerp(4.6, 5.8, p), lerp(5.0, 11.5, p), 0, lerp(2.4, 1.0, p), lerp(-0.6, 3.5, p)); };
  },
  studentShock(S) {
    const { st, books } = library(S); const sl = fineSlip(S); sl.set(1.66, 0, 1.06, 7.5); const T = 0.25;
    post = (lt) => { if (lt > T && lt < T + 0.7) shockLines(...proj(0, 3.0, -1.6).slice(0, 2), lt, '#fdba74'); sweat(lt, 0.6, 3.6, -1.1, 0.5); };
    return (lt, d) => { st.setExpr('shock'); st.armL.rotation.x = st.armR.rotation.x = lt < T ? -1.7 : -2.8 + Math.sin(lt * 12) * 0.2; st.armL.rotation.z = 0.4; st.armR.rotation.z = -0.4; st.g.position.y = lt > T && lt < T + 0.3 ? back((lt - T) / 0.3) * 0.2 : 0;
      books.forEach((b, i) => { b.position.y = 1.76 + i * 0.22 + (lt > T ? Math.abs(Math.sin((lt - T) * 14 + i)) * 0.15 * Math.max(0, 1 - (lt - T)) : 0); });
      const p = easeOut(clamp(lt / d)); look(lerp(0.9, 0.5, p), 3.3, lerp(2.9, 1.9, p) + 0.6, 0, 3.0, -1.6, lt > T && lt < T + 0.3 ? 0.05 : 0, lt); };
  },
  witnessLib(S) {
    const { st } = library(S); const sl = fineSlip(S); sl.set(1.66, 0, 1.06, 7.5); st.setExpr('worried'); const w = WIT(); w.g.position.set(2.8, 0, 2.6); w.g.rotation.y = -0.3; S.scene.add(w.g);
    const bk = [0, 1, 2].map(i => { const b = box(0.8, 0.22, 0.6, lam(['#ef4444', '#3b82f6', '#eab308'][i]), false, 0.02); S.scene.add(b); return b; }); const T = 0.3;
    post = (lt) => { if (lt > T && lt < T + 0.6) shockLines(...proj(2.8, 3.0, 2.6).slice(0, 2), lt, '#86efac'); };
    return (lt, d) => { w.setExpr(lt < T ? 'flat' : 'shock'); w.armL.rotation.x = w.armR.rotation.x = lt < T ? -1.3 : -1.3 + Math.sin(lt * 14) * 0.2; S.scene.updateMatrixWorld(true); const h = w.armL.localToWorld(V(0.83, -1.25, 0.3));
      bk.forEach((b, i) => { if (lt < T + 0.1) { b.position.set(h.x, h.y + 0.15 + i * 0.22, h.z); b.rotation.set(0, -0.3, 0); } else { const u = clamp((lt - T - 0.1) / 0.5); b.position.set(h.x + (i - 1) * u * 1.2, h.y + 0.15 + i * 0.22 + u * 1.2 - u * u * 3.2, h.z + u * 0.5); b.rotation.z = u * (i - 1) * 4; } });
      const p = ease(clamp(lt / d)); look(lerp(1.0, 1.6, p), 3.2, lerp(9.8, 7.6, p), 2.0, 2.7, 1.8, lt > T && lt < T + 0.35 ? 0.06 : 0, lt); };
  },
  shackOutside(S) {
    const fb = exterior(S); const ps = [[-8, 1.4, 1], [6, 1.9, -1]].map(([x, z, dir], i) => { const c = makeChar({ shirt: ['#22c55e', '#0ea5e9'][i], pants: '#334155', hair: '#111', expr: 'smile' }); c.g.rotation.y = dir * Math.PI / 2; S.scene.add(c.g); return { c, x, z, dir }; });
    return (lt, d) => { fb.g.rotation.y = Math.sin(lt * 2) * 0.3; fb.g.position.y = 6.6 + Math.sin(lt * 3) * 0.1; ps.forEach(({ c, x, z, dir }, i) => { c.g.position.set(x + dir * lt * 1.8, 0, z); c.walk(lt + i, 0.6); });
      const p = ease(clamp(lt / d)); look(lerp(-0.6, 0.4, p), 3.4, lerp(21, 18, p), 0, 4.8, -3); };
  },
  daveLine(S) {
    const { basket, oil } = shackRoom(S); const D = dave(); D.g.position.set(-1.2, 0, 0.0); D.g.rotation.y = 0.15; S.scene.add(D.g);
    post = (lt) => steam([oil, [oil[0] + 0.6, oil[1], oil[2]]], lt, 0.8);
    return (lt, d) => { const t = lt; basket.position.y = 1.75 + Math.abs(Math.sin(lt * 6)) * 0.12; D.armR.rotation.x = t < 1.6 ? -0.4 + Math.sin(lt * 4) * 0.1 : lerp(-0.4, -2.7, back(clamp((t - 1.6) / 0.3))); D.armR.rotation.z = t > 1.6 ? -0.15 : 0; D.armL.rotation.x = -0.2;
      D.setExpr(t < 2.6 ? 'smile' : 'worried'); D.head.rotation.y = Math.sin(lt * 1.3) * 0.08; D.head.rotation.z = t > 2.6 ? 0.12 : 0;
      const p = ease(clamp(lt / d)); look(lerp(-0.4, -0.8, p), lerp(3.6, 3.3, p), lerp(6.8, 4.4, p), -1.1, 2.8, 0.0); };
  },
  davePhotos(S) {
    const { pics } = shackRoom(S); const D = dave({ spk: null }); D.g.position.set(-1.2, 0, 0.0); S.scene.add(D.g);
    post = (lt) => sparkleAt(pics.map(([x, y, z]) => [x + 0.4, y + 0.4, z]), lt, 0.5);
    return (lt, d) => { const p = ease(clamp(lt / d)); D.armR.rotation.x = -0.3; D.setExpr('worried');
      look(lerp(2.6, 6.2, p), lerp(4.6, 4.0, p), -1.2, lerp(2.4, 6.2, p), lerp(4.5, 3.6, p), -5.8); };
  },
  reporterTrack(S) {
    const { basket } = shackRoom(S); const r = reporter(0, 3.6, Math.PI / 2); S.scene.add(r.g); const D = dave({ spk: null }); D.g.rotation.y = Math.PI / 2; S.scene.add(D.g); const tray = box(1.2, 0.1, 0.8, lam('#b91c1c'), false, 0.03); S.scene.add(tray); const fb = fryBox(S, 0.6);
    return (lt, d) => { const x = lerp(-5.5, -1.5, lt / d); r.g.position.x = x; r.walk(lt, 0.5); r.armR.rotation.x = -2.0; D.g.position.set(x + 2.6, 0, 0.0); D.walk(lt + 0.3, 0.5); D.armL.rotation.x = D.armR.rotation.x = -1.4; D.setExpr('worried');
      S.scene.updateMatrixWorld(true); const h = D.armL.localToWorld(V(0.83, -1.2, 0)); tray.position.set(h.x, h.y + 0.1, h.z); fb.g.position.set(h.x, h.y + 0.15, h.z);
      look(x + 1.4, 3.1, 11.0, x + 1.5, 2.6, 1.6); };
  },
  reporterCam(S) {
    shackRoom(S); const r = reporter(0, 3.4, Math.PI / 2); S.scene.add(r.g); const D = dave({ spk: null }); D.g.position.set(2.4, 0, -0.6); D.g.rotation.y = -0.3; S.scene.add(D.g);
    post = (lt) => vignette(0.25 + 0.2 * clamp(lt / 4));
    return (lt, d) => { const k = easeOut(clamp(lt / 0.45)); r.g.rotation.y = lerp(Math.PI / 2, 0, k); r.armR.rotation.x = lerp(-2.0, -1.3, k); r.head.rotation.y = Math.sin(lt * 0.9) * 0.05; D.armR.rotation.x = -0.3 - Math.sin(lt * 3) * 0.1; D.setExpr('worried'); D.head.rotation.y = Math.sin(lt * 0.7) * 0.3;
      const z = lerp(11.8, 7.6, ease(clamp((lt - 0.3) / (d - 0.3)))); look(0.3, 3.2, z, 0.2, 3.0, 2.6); };
  },
  doorOpens(S) {
    const { pivot } = shackRoom(S); const M = manager({ spk: null }); M.g.position.set(-6.0, 0.1, -6.3); S.scene.add(M.g); const D = dave({ spk: null }); D.g.position.set(1.4, 0, 0.4); D.g.rotation.y = -0.9; S.scene.add(D.g);
    post = (lt) => { vignette(0.45); const k = clamp((lt - 0.3) / 1.2); if (k > 0) glowRays(...proj(-6.0, 2.0, -5.9).slice(0, 2), 0.45 * k); };
    return (lt, d) => { const k = ease(clamp((lt - 0.3) / 1.2)); pivot.rotation.y = -1.6 * k; M.g.position.z = lerp(-6.3, -4.4, ease(clamp((lt - 1.0) / 1.0))); if (lt > 1.0 && lt < 2.0) M.walk(lt, 0.5); else { M.legL.rotation.x = M.legR.rotation.x = 0; }
      M.armL.rotation.x = -0.4; M.setExpr('flat'); M.brows(-0.1); D.setExpr(lt > 0.5 ? 'shock' : 'worried'); D.head.rotation.y = lt > 0.5 ? -0.5 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.5, -0.5, p), lerp(3.4, 3.0, p), lerp(7.0, 5.4, p), -3.6, 2.4, -3.4); };
  },
  clipboardReveal(S) {
    shackRoom(S); const M = manager({ spk: null }); M.g.position.set(-2.6, 0, -2.0); M.g.rotation.y = 0.3; S.scene.add(M.g); const cb = clipboardW(S);
    post = (lt) => { if (lt > 0.75) sparkleAt([[-2.1, 4.3, -1.0], [-1.2, 3.0, -1.0]], lt, 0.7); };
    return (lt, d) => { const u = back(clamp((lt - 0.4) / 0.35)); M.armL.rotation.x = lerp(-0.3, -1.6, u); M.armL.rotation.z = lerp(0, -0.25, u); M.brows(lt > 0.8 ? 0.5 * Math.sin(lt * 10) : 0); M.setExpr('flat'); M.head.rotation.y = Math.sin(lt * 1.2) * 0.05;
      S.scene.updateMatrixWorld(true); const h = M.armL.localToWorld(V(0, -1.2, 0.25)); cb.position.set(h.x + 0.2, h.y + 0.55, h.z + 0.35); cb.rotation.set(0, 0.3, 0);
      const p = ease(clamp(lt / d)); look(lerp(-1.6, -2.0, p), 3.2, lerp(6.6, 5.2, p), -2.3, 3.1, -1.6); };
  },
  daveHope(S) {
    shackRoom(S); const D = dave({ spk: null }); D.g.position.set(-1.0, 0, 0.2); D.g.rotation.y = -0.2; S.scene.add(D.g);
    post = (lt) => { if (lt > 0.4) heartsAt(...proj(-1.0, 4.4, 0.2).slice(0, 2), lt); sparkleAt([[-2.0, 3.2, 0.4], [0.0, 3.4, 0.4]], lt, 0.6); };
    return (lt, d) => { D.setExpr(lt > 0.4 ? 'love' : 'neutral'); D.armL.rotation.x = D.armR.rotation.x = lt > 0.4 ? lerp(0, -0.8, back(clamp((lt - 0.4) / 0.3))) : 0; D.armL.rotation.z = 0.2; D.armR.rotation.z = -0.2; D.g.position.y = lt > 0.4 ? Math.abs(Math.sin(lt * 8)) * 0.12 : 0;
      const p = ease(clamp(lt / d)); look(lerp(-0.5, -0.8, p), 3.3, lerp(5.6, 4.7, p), -1.0, 3.0, 0.2); };
  },
  managerLine(S) {
    shackRoom(S); const M = manager(); M.g.position.set(-2.6, 0, -2.0); M.g.rotation.y = 0.25; S.scene.add(M.g); const cb = clipboardW(S);
    return (lt, d) => { M.armL.rotation.x = -1.5; M.armL.rotation.z = -0.2; S.scene.updateMatrixWorld(true); const h = M.armL.localToWorld(V(0, -1.2, 0.25)); cb.position.set(h.x + 0.1, h.y + 0.45, h.z + 0.25); cb.rotation.set(-0.2, 0.25, 0);
      M.armR.rotation.x = lt > 0.6 && lt < 1.6 ? -1.2 + Math.abs(Math.sin(lt * 8)) * 0.15 : -0.2; M.setExpr(lt > 2.4 ? 'smile' : 'flat'); M.brows(lt > 2.4 ? 0.6 : lt > 0.8 ? 0.2 : 0); M.head.rotation.z = lt > 2.4 ? 0.08 : 0;
      const p = ease(clamp(lt / d)); look(lerp(-1.6, -1.9, p), 3.25, lerp(2.0, 1.5, p), -2.5, 3.0, -2.0); };
  },
  holdReact(S) {
    shackRoom(S); const D = dave({ spk: null }); D.g.position.set(-1.0, 0, 0.2); D.g.rotation.y = -0.2; S.scene.add(D.g); const fr = box(0.1, 0.6, 0.1, lam('#facc15'), false, 0.025); S.scene.add(fr);
    post = (lt) => { vignette(0.35); if (lt > 1.3) sweat(lt, -0.6, 3.6, 0.7, 1.3); };
    return (lt, d) => { D.setExpr('flat'); D.armL.rotation.x = D.armR.rotation.x = 0; S.scene.updateMatrixWorld(true); const h = D.armR.localToWorld(V(0, -1.25, 0.2)); const f = clamp((lt - 1.2) / 0.5); fr.position.set(h.x, h.y - f * f * 2.4, h.z + 0.1); fr.rotation.z = f * 3; fr.visible = h.y - f * f * 2.4 > 0.1;
      D.head.rotation.x = lt > 1.9 ? 0.08 : 0; look(-0.95, 3.2, lerp(4.1, 3.8, ease(clamp(lt / d))), -1.0, lerp(3.0, 2.8, ease(clamp(lt / d))), 0.2); };
  },
  couponGive(S) {
    shackRoom(S); const M = manager({ spk: null }); M.g.position.set(-3.4, 0, -0.4); M.g.rotation.y = 0.9; S.scene.add(M.g); const D = dave({ spk: null }); D.g.position.set(0.4, 0, 0.2); D.g.rotation.y = -0.9; S.scene.add(D.g); const cp = coupon(S);
    post = (lt) => { if (lt > 0.9) sparkleAt([[cp.position.x - 0.5, cp.position.y + 0.4, cp.position.z], [cp.position.x + 0.6, cp.position.y + 0.3, cp.position.z]], lt, 0.6); };
    return (lt, d) => { const u = ease(clamp((lt - 0.3) / 0.7)); M.armR.rotation.x = lerp(-0.2, -1.6, u); M.setExpr('smile'); M.brows(0.4); D.setExpr(lt > 1.0 ? 'confused' : 'neutral'); D.armL.rotation.x = lt > 1.1 ? lerp(0, -1.4, ease(clamp((lt - 1.1) / 0.4))) : 0;
      S.scene.updateMatrixWorld(true); const h = M.armR.localToWorld(V(0, -1.3, 0.3)); cp.position.set(h.x + 0.2, h.y + 0.2, h.z + 0.4); cp.rotation.set(0, 0.1, Math.sin(lt * 3) * 0.05);
      const p = ease(clamp(lt / d)); look(lerp(-0.8, -1.3, p), 3.4, lerp(8.2, 6.8, p), -1.4, 2.7, -0.1); };
  },
  couponClose(S) {
    shackRoom(S); const D = dave({ spk: null }); D.g.position.set(-1.0, 0, 0.2); D.g.rotation.y = 0; S.scene.add(D.g); const cp = coupon(S); const fb = fryBox(S, 0.85); const T = 1.0;
    post = (lt) => { if (lt > T) sparkleAt([[-1.0, 3.3, 1.2]], lt, 0.8); };
    return (lt, d) => { D.armL.rotation.x = D.armR.rotation.x = -1.3; D.armL.rotation.z = 0.25; D.armR.rotation.z = -0.25; D.setExpr(lt < T ? 'confused' : 'flat'); D.head.rotation.x = 0.15;
      cp.position.set(-1.75, 2.6 + Math.sin(lt * 2) * 0.03, 1.15); cp.rotation.set(-0.2, 0.2, 0.05); cp.scale.setScalar(0.7);
      const u = back(clamp((lt - T) / 0.3)); fb.g.visible = lt > T; fb.g.position.set(-0.3, 1.9, 1.25); fb.g.scale.setScalar(Math.max(0.001, 0.85 * u)); fb.fry.rotation.z = -0.12 + Math.sin(lt * 5) * 0.08;
      const p = ease(clamp(lt / d)); look(lerp(-0.9, -1.1, p), 3.3, lerp(6.0, 5.3, p), -1.0, 2.75, 0.6); };
  },
  reporterLower(S) {
    shackRoom(S); const r = reporter(1.8, 2.8, -0.4); S.scene.add(r.g); const D = dave({ spk: null }); D.g.position.set(-0.6, 0, 0.6); D.g.rotation.y = 0.3; S.scene.add(D.g); const fb = fryBox(S, 0.7); const M = manager({ spk: null }); M.g.position.set(-3.6, 0, -0.6); M.g.rotation.y = 0.6; S.scene.add(M.g);
    return (lt, d) => { const T = 0.5; const k = easeOut(clamp((lt - T) / 1.2)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 2.0 ? 0.12 : 0; r.head.rotation.y = lt > 2.0 ? 0.35 : 0;
      D.armL.rotation.x = -1.2; D.setExpr('flat'); D.head.rotation.x = 0.2; S.scene.updateMatrixWorld(true); const h = D.armL.localToWorld(V(0, -1.3, 0)); fb.g.position.set(h.x, h.y - 0.2, h.z + 0.1); fb.fry.rotation.z = -0.12 - clamp((lt - 1.5) / 1.0) * 1.2;
      M.armR.rotation.x = -2.7 + Math.sin(lt * 6) * 0.15; M.setExpr('smile'); M.brows(0.5);
      look(lerp(0.7, 1.0, ease(clamp(lt / d))), 3.5, lerp(10.2, 9.2, ease(clamp(lt / d))), 0.6, 2.6, 0.6); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['benchPush', 1.8], ['portraitWall', 3.3], ['witnessShout', 4.85],
  ['partyWide', 7.0], ['garyLine', 9.2], ['candleBlaze', 11.5], ['reporterParty', 12.45], ['blowOut', 14.85],
  ['libraryWide', 15.9], ['fineSlip', 17.9], ['studentShock', 20.15], ['witnessLib', 22.3],
  ['shackOutside', 24.3], ['daveLine', 25.85], ['davePhotos', 29.55], ['reporterTrack', 31.2], ['reporterCam', 33.0],
  ['doorOpens', 36.6], ['clipboardReveal', 38.9], ['daveHope', 41.0], ['managerLine', 43.4], ['holdReact', 47.0],
  ['couponGive', 49.6], ['couponClose', 52.1], ['reporterLower', 54.5],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['NOBODY', 'AGES', 'ADULTHOOD', 'WHY', 'NEGATIVE', 'AURA', 'AURA,', 'TWO', 'HUNDRED', 'HUNDRED.', 'CANDLES', 'ZERO', 'WRINKLES', 'WRINKLES!', 'NORMAL', 'LIBRARY', 'FINE', 'FINE.', 'OVERDUE', 'OVERDUE.', 'BORN', 'HAND', 'HAND!', 'RETIRE', 'RETIRE?', 'FORTY-SEVEN', 'EXPLANATION', 'EXPLANATION.', 'MANAGER', 'POLICY', 'POLICY.', 'FIFTY-THREE', 'SMILING', 'SMILING.', 'REWARD', 'COUPON', 'COUPON.', 'MEDIUM', 'FRY', 'FRY.']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], b: ['GARY', '#93c5fd'], s: ['STUDENT', '#fdba74'], d: ['WORKER', '#fde047'], m: ['MANAGER', '#fca5a5'] };
