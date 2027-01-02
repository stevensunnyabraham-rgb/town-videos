// ================= Episode 29: Bananas predict the future =================
const YEL = '#facc15', YEL2 = '#fde047', CREAM = '#fef3c7', PURP = '#7c3aed';
// ---------- the banana oracle (and plain talking bananas) ----------
function bananaOracle(o = {}) {
  const plain = !!o.plain; let expr = o.expr || 'flat', acc = plain ? '' : (o.acc || 'glasses'), open = false; const fcol = YEL2;
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const y1 = lam(YEL), y2 = lam(YEL2);
  const low = box(1.3, 1.5, 1.0, y1); low.position.set(0.12, 0.95, 0); low.rotation.z = 0.12; body.add(low);
  const tip = box(0.42, 0.32, 0.42, lam('#3f2a14'), false, 0.03); tip.position.set(0.24, 0.16, 0); body.add(tip);
  const fm = new THREE.MeshToonMaterial({ map: faceTex(fcol, expr, acc, false, false), gradientMap: grad });
  const mid = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.35, 1.05), [y2, y2, y2, y2, fm, y2]); mid.castShadow = true; addOutline(mid, 0.05); mid.position.set(0, 2.35, 0); body.add(mid);
  const top = new THREE.Group(); top.position.set(-0.06, 3.0, 0); top.rotation.z = -0.14; body.add(top);
  const tb = box(1.2, 1.0, 0.95, y1); tb.position.y = 0.5; top.add(tb);
  const flesh = box(0.8, 0.5, 0.7, lam(CREAM), false, 0.04); flesh.position.y = 1.2; top.add(flesh);
  const flaps = [[-1, 0], [1, 0], [0, -1]].map(([sx, sz]) => { const P = new THREE.Group(); P.position.set(sx * 0.42, 1.05, sz * 0.38); const f = box(sx ? 0.14 : 0.6, 0.9, sz ? 0.14 : 0.6, y2, false, 0.035); f.position.y = -0.38; P.add(f); P.rotation.z = -sx * 0.55; P.rotation.x = sz * -0.55; top.add(P); return P; });
  let band = null; if (!plain) { band = box(1.3, 0.26, 1.06, lam(PURP), false, 0.035); band.position.y = 0.42; top.add(band); const gem = box(0.22, 0.22, 0.06, lam('#fde047', { emissive: 0x554400 }), false, 0.02); gem.position.set(0, 0.42, 0.55); top.add(gem); }
  const brows = [-1, 1].map(s => { const b = box(0.42, 0.11, 0.08, lam('#111827'), false, 0.02); b.position.set(s * 0.34, 3.12, 0.56); body.add(b); return b; });
  const arms = [-1, 1].map(s => { const A = new THREE.Group(); A.position.set(s * 0.8, 2.25, 0); const a = box(0.22, 0.8, 0.22, y1, false, 0.03); a.position.y = -0.35; A.add(a); const h = box(0.32, 0.28, 0.32, lam('#ffffff'), false, 0.03); h.position.y = -0.82; A.add(h); A.rotation.z = s * 0.35; body.add(A); return A; });
  if (o.shades) { const sh = box(1.2, 0.32, 0.08, lam('#111'), false, 0.02); sh.position.set(0, 2.62, 0.56); body.add(sh); }
  if (o.s) g.scale.setScalar(o.s);
  const api = { g, body, head: body, arms, brows, flaps, band, spk: o.spk === undefined ? (plain ? null : 'o') : o.spk,
    setExpr(e, a = acc) { if (e === expr && a === acc) return; expr = e; acc = a; fm.map = faceTex(fcol, e, acc, false, open); fm.needsUpdate = true; },
    setMouth(op) { if (op === open) return; open = op; fm.map = faceTex(fcol, expr, acc, false, op); fm.needsUpdate = true; },
    brow(up = 0, tilt = 0) { brows.forEach((b, i) => { const s = i ? 1 : -1; b.position.y = 3.12 + up * 0.12; b.rotation.z = s * tilt; }); },
    hop(k) { body.scale.set(1 + k * 0.08, 1 - k * 0.1, 1 + k * 0.08); },
    flap(t, a = 0.15) { flaps.forEach((P, i) => { const base = i < 2 ? -[-1, 1][i] * 0.55 : 0; if (i < 2) P.rotation.z = base + Math.sin(t * 6 + i) * a * [-1, 1][i]; else P.rotation.x = 0.55 + Math.sin(t * 6 + 2) * a; }); },
  };
  if (api.spk || o.track) CHARS.push(api);
  return api;
}
const oracleAt = (S, x, y, z, s = 0.5, o = {}) => { const b = bananaOracle({ s, ...o }); b.g.position.set(x, y, z); b.g.rotation.y = o.ry || 0; S.scene.add(b.g); return b; };
function strawberry(s = 1) { const g = new THREE.Group(); const b = box(0.5, 0.55, 0.5, lam('#e11d48'), false, 0.03); b.position.y = 0.28; g.add(b); const l = box(0.56, 0.12, 0.56, lam('#16a34a'), false, 0.02); l.position.y = 0.6; g.add(l); const st = box(0.08, 0.2, 0.08, lam('#15803d'), false, 0.01); st.position.y = 0.75; g.add(st); [[-0.12, 0.35], [0.12, 0.2], [0, 0.42]].forEach(([x, y]) => { const sd = box(0.06, 0.06, 0.02, lam('#fde68a'), false, 0); sd.position.set(x, y, 0.26); g.add(sd); }); g.scale.setScalar(s); return g; }
function fruitBox(col, s = 0.4) { return box(s, s, s, lam(col), false, 0.025); }
// ---------- props & helpers ----------
function bubbleTxt(x, y, text, lt, t0, o = {}) { if (lt < t0) return; const s = back(clamp((lt - t0) / 0.25)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? -0.05); const fs = o.size || 56; ctx.font = `900 ${fs}px Cap`; const w = ctx.measureText(text).width + fs; const h = fs * 1.6; ctx.fillStyle = o.bg || '#fde047'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.fg || '#111'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); ctx.restore(); }
function bub3(x, y, z, text, lt, t0, o = {}) { if (lt < t0) return; const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; bubbleTxt(sx, sy, text, lt, t0, o); }
function rainFx(lt, a = 1) { ctx.save(); ctx.fillStyle = `rgba(30,41,80,${0.28 * a})`; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = `rgba(200,225,255,${0.8 * a})`; ctx.lineWidth = 5; for (let i = 0; i < 70; i++) { const x = (i * 173) % (W + 200) - 100 + lt * 120; const y = ((lt * 1900 + i * 263) % (H + 300)) - 150; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 22, y + 70); ctx.stroke(); } ctx.restore(); }
function juiceSplash(x, y, lt, t0, dur = 0.9) { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 5; for (let i = 0; i < 14; i++) { const a = 0.2 + i * (Math.PI - 0.4) / 13; const r = 40 + k * (260 + (i % 3) * 70); ctx.globalAlpha = 1 - k * 0.7; ctx.fillStyle = i % 2 ? '#fb923c' : '#f97316'; ctx.beginPath(); ctx.arc(x + Math.cos(a) * r, y - Math.sin(a) * r * 0.9 + k * k * 300, 20 - k * 8, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function papersFly(lt, n = 10, k = 1) { ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 4; for (let i = 0; i < n; i++) { const ph = (lt * 0.35 * k + i / n) % 1; const x = (i * 197) % W + Math.sin(lt * 2 + i) * 60; const y = H * 0.75 - ph * H * 0.7; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.save(); ctx.translate(x, y); ctx.rotate(lt * 2 + i); ctx.fillStyle = '#ffffff'; ctx.fillRect(-34, -44, 68, 88); ctx.strokeRect(-34, -44, 68, 88); ctx.fillStyle = '#94a3b8'; for (let j = 0; j < 4; j++) ctx.fillRect(-24, -30 + j * 18, 48, 6); ctx.restore(); } ctx.restore(); }
function umbrella(col = '#2563eb') { const g = new THREE.Group(); const h = box(0.08, 1.6, 0.08, lam('#111'), false, 0.02); h.position.y = -0.2; g.add(h); const c = mesh(new THREE.ConeGeometry(1.3, 0.6, 8), lam(col), 0.04); c.position.y = 0.85; g.add(c); g.canopy = c; return g; }
function clipboard() { const g = new THREE.Group(); const b = box(0.55, 0.75, 0.06, lam('#92400e'), false, 0.02); g.add(b); const p = box(0.45, 0.6, 0.02, lam('#ffffff'), false, 0); p.position.z = 0.04; g.add(p); const c = box(0.25, 0.1, 0.08, lam('#94a3b8'), false, 0.01); c.position.set(0, 0.36, 0.04); g.add(c); return g; }
function fruitBowl() { const g = new THREE.Group(); const b = mesh(new THREE.CylinderGeometry(0.75, 0.45, 0.45, 12), lam('#60a5fa'), 0.04); b.position.y = 0.22; g.add(b); [['#ef4444', -0.3, 0], ['#f97316', 0.25, 0.1], ['#22c55e', 0, -0.25], ['#a855f7', 0.1, 0.3]].forEach(([c, x, z]) => { const f = fruitBox(c, 0.34); f.position.set(x, 0.55, z); g.add(f); }); const pil = box(0.6, 0.18, 0.4, lam('#ffffff'), false, 0.02); pil.position.set(-0.05, 0.75, 0); g.add(pil); return g; }
function vendor(o = {}) { const c = makeChar({ shirt: '#f97316', pants: '#1f2937', hair: '#111', skin: '#c68642', expr: 'neutral', spk: null, collar: '#fed7aa', ...o }); mustache(c, '#111', 0.62, true); const ap = box(1.0, 1.4, 0.06, lam('#f8fafc'), false, 0.02); ap.position.set(0, 1.5, 0.36); c.g.add(ap); const cap = box(1.15, 0.3, 1.2, lam('#16a34a'), false, 0.03); cap.position.y = 1.2; c.head.add(cap); const br = box(1.0, 0.08, 0.5, lam('#16a34a'), false, 0.02); br.position.set(0, 1.08, 0.75); c.head.add(br); return c; }
function shopper(o = {}) { return customer({ spk: null, expr: 'neutral', ...o }); }
// ---------- sets ----------
function fruitStand(S, x, z, o = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); S.scene.add(g);
  const t = box(4.6, 1.2, 1.8, lam('#92400e')); t.position.y = 0.6; g.add(t);
  const cl = box(4.8, 0.1, 2.0, lam('#fef3c7'), false, 0.02); cl.position.y = 1.25; g.add(cl);
  [-2.1, 2.1].forEach(px => { const p = box(0.14, 3.4, 0.14, lam('#78350f'), false, 0.02); p.position.set(px, 2.9, -0.8); g.add(p); const p2 = p.clone(); p2.position.z = 0.8; g.add(p2); });
  const aw = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.16, 2.6), new THREE.MeshToonMaterial({ map: stripeTex('#dc2626', '#ffffff'), gradientMap: grad })); aw.position.set(0, 4.6, 0.1); aw.rotation.x = 0.18; addOutline(aw, 0.04); g.add(aw);
  const sg = labelBox(3.0, 0.7, 0.08, ['FRESH FRUIT'], '#16a34a', '#ffffff', 90); sg.position.set(0, 5.1, -0.9); g.add(sg);
  // crates
  const cr = [[-1.5, '#ef4444'], [0, '#f97316'], [1.5, '#22c55e']].map(([cx, col], i) => { const c = box(1.3, 0.35, 1.2, lam('#b45309'), false, 0.03); c.position.set(cx, 1.48, 0.0); g.add(c); if (i !== (o.bananaCrate ?? 1)) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { const f = fruitBox(col, 0.34); f.position.set(cx - 0.4 + a * 0.4, 1.8, -0.35 + b * 0.35); f.rotation.y = (a + b) * 0.3; g.add(f); } return c; });
  // talking bananas in the middle crate
  const bn = []; const n = o.n ?? 3; for (let i = 0; i < n; i++) { const b = bananaOracle({ plain: true, s: 0.28, expr: ['smug', 'side', 'smile'][i % 3], spk: null }); b.g.position.set(-0.4 + i * 0.4, 1.66, 0.15 - (i % 2) * 0.3); b.g.rotation.y = (i - 1) * 0.3; g.add(b.g); bn.push(b); }
  const price = labelBox(0.8, 0.5, 0.05, ['$1'], '#ffffff', '#dc2626', 120); price.position.set(0, 1.0, 0.92); g.add(price);
  return { g, bn };
}
function wiggleBananas(bn, lt) { bn.forEach((b, i) => { b.body.rotation.z = Math.sin(lt * 5 + i * 1.7) * 0.12; b.g.position.y = 1.66 + Math.abs(Math.sin(lt * 4 + i)) * 0.06; }); }
function superSet(S) {
  room(S, 20, 30, 7.5, '#fef9c3', '#e7e5e4', { light: 28, ceil: '#f8fafc' });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(20, 30), new THREE.MeshToonMaterial({ map: (() => { const t = canvasTex(256, 256, (g) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#e7e5e4' : '#fafaf9'; g.fillRect(i * 64, j * 64, 64, 64); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 8); return t; })(), gradientMap: grad })); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.11; fl.receiveShadow = true; S.scene.add(fl);
  shelf(S, -3.8, -3, 16, Math.PI / 2, 3); shelf(S, 3.8, -3, 16, Math.PI / 2, 5); shelf(S, -9.2, -3, 16, Math.PI / 2, 7); shelf(S, 9.2, -3, 16, Math.PI / 2, 9);
  const sg = labelBox(3.6, 0.9, 0.1, ['AISLE 7: JUICE'], '#1d4ed8', '#ffffff', 80); sg.position.set(0, 6.4, -5); S.scene.add(sg);
  const bk = labelBox(8, 1.4, 0.12, ['BIG SAVINGS'], '#dc2626', '#ffffff', 110); bk.position.set(0, 5.6, -14.8); S.scene.add(bk);
  // produce bins at the back
  [-2.5, 0, 2.5].forEach((x, i) => { const b = box(2.2, 1.0, 1.6, lam('#15803d')); b.position.set(x, 0.5, -12.6); S.scene.add(b); for (let k = 0; k < 8; k++) { const f = fruitBox(['#facc15', '#ef4444', '#f97316'][i], 0.42); f.position.set(x - 0.75 + (k % 4) * 0.5, 1.2, -13 + Math.floor(k / 4) * 0.6); S.scene.add(f); } });
}
function juiceJug() { const g = new THREE.Group(); const b = box(0.55, 0.85, 0.55, lam('#fb923c'), true, 0.035); b.position.y = 0.42; g.add(b); const l = box(0.57, 0.3, 0.57, lam('#ffffff'), false, 0); l.position.y = 0.45; g.add(l); const c = box(0.25, 0.15, 0.25, lam('#16a34a'), false, 0.02); c.position.y = 0.92; g.add(c); return g; }
function labSet(S, o = {}) {
  room(S, 16, 14, 7.5, '#e0e7ff', '#cbd5e1', { light: o.light ?? 22, ceil: '#f8fafc' });
  const ped = box(1.8, 1.3, 1.8, lam(PURP)); ped.position.set(0, 0.65, -2.5); S.scene.add(ped); const pt = box(2.0, 0.14, 2.0, lam('#facc15'), false, 0.03); pt.position.set(0, 1.35, -2.5); S.scene.add(pt);
  const sg = labelBox(4.4, 0.8, 0.08, ['ORACLE LAB'], '#4c1d95', '#fde047', 110); sg.position.set(0, 6.4, -6.85); S.scene.add(sg);
  const mons = [-4.8, 4.8].map((x, i) => { const m = box(2.6, 1.7, 0.2, lam('#111827')); m.position.set(x, 4.2, -6.8); S.scene.add(m); const sc = labelBox(2.3, 1.4, 0.04, i ? ['FUTURE', '99%'] : ['BANANA', 'FORECAST'], '#0f172a', i ? '#4ade80' : '#fde047', 80); sc.position.set(x, 4.2, -6.66); S.scene.add(sc); return sc; });
  [-5.2, 5.2].forEach(x => { const b = box(3.2, 1.4, 1.4, lam('#475569')); b.position.set(x, 0.7, -4.2); S.scene.add(b); [['#22c55e', -0.9], ['#ec4899', 0], ['#38bdf8', 0.9]].forEach(([c, dx]) => { const f = box(0.35, 0.6, 0.35, lam(c, { transparent: true, opacity: 0.85 }), false, 0.02); f.position.set(x + dx, 1.7, -4.2); S.scene.add(f); }); });
  const chart = labelBox(1.8, 2.2, 0.05, ['TOMORROW', '???'], '#ffffff', '#7c3aed', 70); chart.position.set(-7.85, 3.4, -1); chart.rotation.y = Math.PI / 2; S.scene.add(chart);
  const bc = [[-6.6, 2], [6.6, 1.5]].forEach(([x, z]) => { const p = box(0.9, 1.0, 0.9, lam('#b45309')); p.position.set(x, 0.5, z); S.scene.add(p); const l = box(1.3, 1.5, 1.3, lam('#16a34a')); l.position.set(x, 1.75, z); S.scene.add(l); });
  return { mons };
}
function blender() { const g = new THREE.Group(); const base = box(1.9, 1.1, 1.9, lam('#334155')); base.position.y = 0.55; g.add(base); const btn = box(0.3, 0.2, 0.08, lam('#ef4444', { emissive: 0x440000 }), false, 0.02); btn.position.set(0, 0.6, 0.98); g.add(btn);
  const jar = box(1.6, 2.6, 1.6, lam('#bae6fd', { transparent: true, opacity: 0.32 }), false, 0); jar.position.y = 2.4; g.add(jar);
  [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]].forEach(([x, z]) => { const e = box(0.08, 2.6, 0.08, lam('#e0f2fe'), false, 0.02); e.position.set(x, 2.4, z); g.add(e); });
  const rim = box(1.75, 0.12, 1.75, lam('#e0f2fe'), false, 0.02); rim.position.y = 3.72; g.add(rim);
  const lid = new THREE.Group(); lid.position.y = 3.8; const lb = box(1.75, 0.22, 1.75, lam('#111827'), false, 0.03); lb.position.y = 0.11; lid.add(lb); const kn = box(0.4, 0.25, 0.4, lam('#111827'), false, 0.02); kn.position.y = 0.34; lid.add(kn); g.add(lid);
  const sm = box(1.5, 0.5, 1.5, lam('#f472b6', { transparent: true, opacity: 0.7 }), false, 0); sm.position.y = 1.4; g.add(sm);
  return { g, lid, jar, sm };
}
function smoothieBar(S) {
  room(S, 16, 12, 7, '#fce7f3', '#a16207', { light: 22, ceil: '#fff1f2' });
  const ct = box(9, 1.8, 2.0, lam('#be185d')); ct.position.set(0, 0.9, -3.4); S.scene.add(ct); const top = box(9.2, 0.14, 2.2, lam('#f8fafc'), false, 0.03); top.position.set(0, 1.87, -3.4); S.scene.add(top);
  const sg = labelBox(5.6, 1.0, 0.1, ['SMOOTHIE BAR'], '#f472b6', '#ffffff', 110); sg.position.set(0, 5.9, -5.85); S.scene.add(sg);
  const menu = labelBox(3.2, 1.9, 0.06, ['STRAWBERRY', 'BANANA', 'TODAY ONLY'], '#fef3c7', '#be185d', 60); menu.position.set(-4.4, 3.8, -5.85); S.scene.add(menu);
  for (let i = 0; i < 6; i++) { const c = box(0.5, 0.7, 0.5, lam(['#f472b6', '#fde047', '#a3e635'][i % 3]), false, 0.03); c.position.set(2.8 + (i % 3) * 0.6, 2.3, -3.6 - Math.floor(i / 3) * 0.6); S.scene.add(c); }
  const bskt = box(1.4, 0.5, 1.0, lam('#b45309'), false, 0.03); bskt.position.set(-2.6, 2.2, -3.2); S.scene.add(bskt); for (let i = 0; i < 5; i++) { const s = strawberry(0.55); s.position.set(-3.1 + i * 0.25, 2.4, -3.2 + (i % 2) * 0.2); S.scene.add(s); }
  const b = blender(); b.g.position.set(0, 1.94, -3.4); S.scene.add(b.g); return b;
}
// ---------- shots ----------
const SHOTS = {
  // 0-1.8 wide main street: a fruit stand where bananas whisper to passersby
  streetOpen(S) {
    street(S, 3); const st = fruitStand(S, 1.5, 0.6); const ps = peds(S, 3, 2, -8);
    const m = folk(0, { expr: 'neutral' }); m.g.position.set(-3.4, 0, 2.6); m.g.rotation.y = 0.9; S.scene.add(m.g);
    post = (lt) => { bub3(1.1, 2.6, 0.8, 'psst...', lt, 0.5, { size: 46, bg: '#ffffff', rot: -0.08 }); bub3(2.3, 2.6, 0.8, 'psst!', lt, 0.9, { size: 46, bg: '#fde047', rot: 0.08 }); };
    return (lt, d) => { walkPeds(ps, lt, 1.2); wiggleBananas(st.bn, lt); m.walk(lt, 0.4); m.g.position.x = -3.8 + lt * 0.6; m.head.rotation.y = lt > 0.9 ? 0.6 : 0;
      const p = ease(clamp(lt / d)); look(lerp(-3, 0.2, p), lerp(8.5, 4.2, p), lerp(24, 11.5, p), lerp(-1, 1.0, p), lerp(3.0, 2.2, p), 0.8); };
  },
  // 1.8-3.3 a banana leans out of the crate and whispers into a man's ear
  whisperCU(S) {
    street(S, 3); const st = fruitStand(S, 1.5, 0.6, { n: 2 }); const m = folk(0, { expr: 'neutral' }); m.g.position.set(-1.6, 0, 2.0); m.g.rotation.y = 1.2; S.scene.add(m.g);
    const b = bananaOracle({ plain: true, s: 0.42, expr: 'smug', spk: null }); b.g.position.set(-0.3, 1.66, 1.6); b.g.rotation.y = -0.55; S.scene.add(b.g);
    post = (lt) => { bub3(0.2, 3.3, 1.6, 'psst... rain at 3:02', lt, 0.25, { size: 44, bg: '#ffffff', rot: -0.06 }); if (lt > 0.8 && lt < 1.3) shockLines(...proj(-1.6, 3.1, 2.0).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { wiggleBananas(st.bn, lt); b.body.rotation.z = 0.35 + Math.sin(lt * 8) * 0.05; b.body.rotation.x = 0.1; b.arms[1].rotation.z = 1.6 + Math.sin(lt * 10) * 0.1; b.setExpr(lt > 0.8 ? 'smile' : 'smug');
      m.setExpr(lt < 0.8 ? 'neutral' : 'shock'); m.g.rotation.z = lt < 0.8 ? -0.12 : lerp(-0.12, 0.05, clamp((lt - 0.8) / 0.2)); m.head.rotation.x = lt > 0.9 ? -0.4 : 0; m.g.position.y = lt > 0.8 ? Math.abs(Math.sin((lt - 0.8) * 9)) * 0.2 * Math.exp(-(lt - 0.8) * 3) : 0;
      const p = ease(clamp(lt / d)); look(lerp(1.2, 0.7, p), 3.1, lerp(8.6, 7.4, p), -0.8, 2.4, 1.6); };
  },
  // 3.3-4.6 he opens his umbrella under a clear sky; rain pours right on cue
  umbrellaRain(S) {
    street(S, 3); const st = fruitStand(S, 3.5, 0.6); const m = folk(0, { expr: 'flat' }); m.g.position.set(-0.6, 0, 2.2); m.g.rotation.y = 0.2; S.scene.add(m.g); const u = umbrella('#2563eb'); u.position.set(0, -1.2, 0.2); m.armR.add(u); const ps = peds(S, 2, 5, -6);
    post = (lt) => { if (lt > 0.55) rainFx(lt, clamp((lt - 0.55) / 0.2)); };
    return (lt, d) => { wiggleBananas(st.bn, lt); walkPeds(ps, lt, 2.2); const k = back(clamp((lt - 0.15) / 0.3)); u.canopy.scale.set(0.2 + k * 0.8, 1, 0.2 + k * 0.8); m.armR.rotation.x = lerp(-0.6, -2.9, ease(clamp(lt / 0.3))); u.rotation.x = 2.9 - 0.2; m.setExpr(lt > 0.7 ? 'smug' : 'flat'); m.head.rotation.y = lt > 0.7 ? 0.3 : Math.sin(lt * 3) * 0.1;
      ps.forEach(p => { if (lt > 0.6) { p.c.armL.rotation.x = p.c.armR.rotation.x = -2.9; p.c.setExpr('shock'); } });
      const p = ease(clamp(lt / d)); look(lerp(1.2, 0.6, p), lerp(3.6, 3.4, p), lerp(10.5, 9.0, p), -0.2, 2.8, 1.6); };
  },
  // 4.6-8.0 the witness freezes in the rain, then shouts; bananas cheer on the stand
  witnessShout(S) {
    street(S, 3); const st = fruitStand(S, -4.2, -0.4, { n: 3 }); const w = WIT(); w.g.position.set(0.3, 0, 2.0); w.g.rotation.y = 0.1; S.scene.add(w.g); const T = 0.95;
    post = (lt) => { rainFx(lt, 0.45); if (lt > T && lt < T + 1.6) shockLines(...proj(0.3, 3.2, 2.0).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { wiggleBananas(st.bn, lt * 1.5);
      if (lt < T) { w.setExpr('flat'); w.g.position.y = 0; w.head.rotation.y = Math.sin(lt * 1.5) * 0.05 - 0.4; w.armL.rotation.z = 0; w.armR.rotation.z = 0; } else { w.setExpr('shock'); w.head.rotation.y = 0; w.armR.rotation.z = 2.4 + Math.sin(lt * 12) * 0.2; w.armL.rotation.z = -2.4 - Math.sin(lt * 12) * 0.2; w.g.position.y = Math.abs(Math.sin((lt - T) * 7)) * 0.35 * Math.exp(-(lt - T) * 1.2); }
      look(lerp(0.9, 0.5, easeOut(clamp(lt / d))), 3.4, lerp(11.5, 7.0, easeOut(clamp(lt / 1.2))), 0.0, 2.9, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  // 8.0-10.0 supermarket aisle: a shopper pushes her cart, the banana oracle riding in the seat
  superWide(S) {
    superSet(S); const cart = makeCart(); S.scene.add(cart.g); const c = shopper(); S.scene.add(c.g); const o = bananaOracle({ s: 0.42, expr: 'flat' }); o.g.position.set(0, 1.05, -0.6); cart.g.add(o.g); const ps = [0, 1].map(i => { const f = folk(i + 3, { expr: 'neutral' }); f.g.position.set(-6.5 + i * 13, 0, -6 + i * 3); f.g.rotation.y = i ? -1.2 : 1.2; S.scene.add(f.g); return f; });
    return (lt, d) => { const z = lerp(-9, -5.2, lt / d); cart.g.position.set(0.2, 0, z); cart.roll(lt); c.g.position.set(0.2, 0, z - 2.4); c.walk(lt, 0.45); c.armL.rotation.x = c.armR.rotation.x = -1.3; c.setExpr('smile'); o.body.rotation.y = Math.sin(lt * 1.5) * 0.3; o.flap(lt); ps.forEach((f, i) => { f.walk(lt + i, 0.3); f.head.rotation.y = Math.sin(lt * 2 + i) * 0.3; });
      const p = ease(clamp(lt / d)); look(lerp(1.6, 1.0, p), lerp(4.6, 4.0, p), z + lerp(9, 7.2, p), 0.2, 1.9, z - 0.5); };
  },
  // 10.0-11.1 the oracle's eyes slide sideways; an eyebrow goes up
  oracleCart(S) {
    superSet(S); const cart = makeCart(); cart.g.position.set(0.2, 0, -5); S.scene.add(cart.g); const c = shopper(); c.g.position.set(0.2, 0, -7.4); S.scene.add(c.g); const o = bananaOracle({ s: 0.42, expr: 'flat' }); o.g.position.set(0, 1.05, -0.6); cart.g.add(o.g); const j = juiceJug(); j.position.set(2.75, 4.05, -3.6); S.scene.add(j);
    post = (lt) => { if (lt > 0.5) wink(...proj(0.5, 2.6, -5.4).slice(0, 2), lt, 0.5); };
    return (lt, d) => { cart.roll(lt * 0.2); c.setExpr('smile'); c.armL.rotation.x = c.armR.rotation.x = -1.3; o.setExpr(lt > 0.3 ? 'side' : 'flat'); o.brow(lt > 0.5 ? 0.6 : 0, lt > 0.5 ? 0.2 : 0); o.body.rotation.y = lerp(0, 0.35, ease(clamp((lt - 0.3) / 0.4))); o.flap(lt);
      const p = ease(clamp(lt / d)); look(lerp(-0.8, -0.4, p), 2.4, lerp(-2.0, -2.6, p), 0.2, 2.0, -5.6); };
  },
  // 11.1-13.0 "Step left. Juice incoming." the oracle points; the jug on the top shelf wobbles
  oracleCU(S) {
    superSet(S); const cart = makeCart(); cart.g.position.set(0.2, 0, -5); S.scene.add(cart.g); const c = shopper(); c.g.position.set(0.2, 0, -7.4); S.scene.add(c.g); const o = bananaOracle({ s: 0.42, expr: 'flat' }); o.g.position.set(0, 1.05, -0.6); cart.g.add(o.g);
    post = (lt) => { if (lt > 1.0) bub3(1.2, 3.2, -5.6, '← LEFT', lt, 1.0, { size: 52, bg: '#fde047', rot: 0.06 }); };
    return (lt, d) => { o.setExpr('flat'); o.brow(-0.2, -0.15); o.arms[0].rotation.z = lerp(-0.35, -1.7, ease(clamp((lt - 0.3) / 0.3))); o.body.rotation.y = Math.sin(lt * 1.2) * 0.08; o.flap(lt, 0.1);
      c.setExpr(lt > 1.2 ? 'confused' : 'neutral'); c.head.rotation.y = lt > 1.2 ? 0.4 : 0; c.armL.rotation.x = c.armR.rotation.x = -1.3;
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.6, p), lerp(2.7, 2.5, p), lerp(-2.6, -3.0, p), 0.1, 2.0, -5.6); };
  },
  // 13.0-15.0 she steps left; a jug of juice splats exactly where she stood. she stares.
  spillDodge(S) {
    superSet(S); const cart = makeCart(); cart.g.position.set(0.2, 0, -5); S.scene.add(cart.g); const c = shopper(); S.scene.add(c.g); const o = bananaOracle({ s: 0.42, expr: 'smug', spk: null, track: true }); o.g.position.set(0, 1.05, -0.6); cart.g.add(o.g);
    const j = juiceJug(); S.scene.add(j); const pud = mesh(new THREE.CylinderGeometry(1, 1, 0.04, 16), lam('#fb923c'), 0.02); pud.position.set(0.9, 0.13, -7.0); pud.visible = false; S.scene.add(pud); const TF = 0.55, TL = 0.95;
    post = (lt) => { if (lt > TL && lt < TL + 0.1) impactFlash(lt, TL); juiceSplash(...proj(0.9, 0.3, -7.0).slice(0, 2), lt, TL, 0.9); bub3(0.9, 2.0, -7.0, 'SPLAT', lt, TL + 0.05, { size: 64, bg: '#fb923c', rot: 0.1 }); };
    return (lt, d) => { const k = ease(clamp((lt - 0.1) / 0.35)); c.g.position.set(lerp(0.9, -1.2, k), 0, -7.4); c.g.rotation.y = 0; if (k > 0 && k < 1) c.walk(lt, 0.5); c.armL.rotation.x = -0.2; c.armR.rotation.x = -0.2;
      const f = clamp((lt - TF) / (TL - TF)); if (lt < TF) { j.position.set(2.7, 4.05 + Math.abs(Math.sin(lt * 30)) * 0.04, -7.0); j.rotation.z = Math.sin(lt * 25) * 0.1; } else if (lt < TL) { j.position.set(lerp(2.7, 0.9, f), 4.05 - 3.8 * f * f, -7.0); j.rotation.z = f * 2.4; } else { j.position.set(0.9, 0.2, -7.0); j.rotation.z = Math.PI / 2; pud.visible = true; const g = easeOut(clamp((lt - TL) / 0.5)); pud.scale.set(0.2 + g * 1.0, 1, 0.2 + g * 0.8); }
      c.setExpr(lt < TL ? 'neutral' : lt < TL + 0.5 ? 'shock' : 'flat'); c.head.rotation.x = lt > TL + 0.5 ? 0.35 : 0; c.head.rotation.y = lt > TL ? 0.5 : 0; o.setExpr(lt > TL + 0.4 ? 'smug' : 'flat'); o.body.rotation.y = lt > TL ? -0.5 : 0;
      const p = ease(clamp(lt / d)); look(lerp(2.6, 2.3, p), lerp(6.8, 6.4, p), lerp(3.4, 2.4, p), -0.3, 1.2, -7.0, lt > TL && lt < TL + 0.3 ? 0.07 : 0, lt); };
  },
  // 15.0-17.5 reporter in the juice aisle; the shopper pushes past with the oracle waving
  reporterSuper(S) {
    superSet(S); const r = reporter(0.2, 0.5, 0); S.scene.add(r.g); const cart = makeCart(); cart.g.rotation.y = Math.PI / 2; S.scene.add(cart.g); const c = shopper({ expr: 'smile' }); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); const o = bananaOracle({ s: 0.42, expr: 'smile', spk: null }); o.g.position.set(0, 1.05, -0.6); cart.g.add(o.g);
    const pud = mesh(new THREE.CylinderGeometry(1, 1, 0.04, 16), lam('#fb923c'), 0.02); pud.position.set(-1.0, 0.13, -2.6); pud.scale.set(1.1, 1, 0.9); S.scene.add(pud); const j = juiceJug(); j.position.set(-1.0, 0.2, -2.6); j.rotation.z = Math.PI / 2; S.scene.add(j);
    post = (lt) => { if (lt > 0.05 && lt < 0.4) star(...proj(0.3, 4.4, 0.5).slice(0, 2), 80, 1); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.setExpr('flat'); r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; const x = lerp(-5, 5, clamp((lt - 0.3) / 2.2)); cart.g.position.set(x + 1.2, 0, -6.5); cart.roll(lt); c.g.position.set(x - 1.2, 0, -6.5); c.walk(lt, 0.45); c.armL.rotation.x = c.armR.rotation.x = -1.3; o.arms[1].rotation.z = 2.4 + Math.sin(lt * 10) * 0.4; o.body.rotation.y = -1.2;
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.3, p), 3.5, lerp(9.0, 7.6, p), 0.0, 2.9, 0.0); };
  },
  // 17.5-19.6 street fruit stand: the vendor leans in to listen to the oracle
  standWide(S) {
    street(S, 6); const st = fruitStand(S, 1.5, 0.6, { n: 2 }); const v = vendor(); v.g.position.set(1.8, 0, -1.0); S.scene.add(v.g); const o = oracleAt(S, 0.5, 1.66, 0.3, 0.42, { expr: 'flat', spk: null }); const cars = [0, 1].map(i => { const cc = car(['#2563eb', '#16a34a'][i]); cc.position.set(-14 + i * 12, 0, 5.2 + i * 2.6); if (i) cc.rotation.y = Math.PI; S.scene.add(cc); return cc; }); const ps = peds(S, 2, 7, -7);
    return (lt, d) => { wiggleBananas(st.bn, lt); walkPeds(ps, lt, 1.1); cars[0].position.x = -14 + lt * 6; cars[1].position.x = 10 - lt * 6; const k = ease(clamp((lt - 0.4) / 0.6)); v.g.rotation.z = lerp(0, -0.22, k); v.g.position.x = lerp(1.8, 1.3, k); v.armR.rotation.x = lerp(0, -2.6, k); v.armR.rotation.z = lerp(0, 0.5, k); v.setExpr('neutral'); o.body.rotation.y = 0.5; o.body.rotation.z = Math.sin(lt * 6) * 0.05; o.flap(lt);
      const p = ease(clamp(lt / d)); look(lerp(-3.5, -1.5, p), lerp(5.2, 4.3, p), lerp(14, 10.5, p), 1.0, 2.2, 0.0); };
  },
  // 19.6-20.9 vendor close-up, hand at his ear, eyes going wide
  vendorCU(S) {
    street(S, 6); const st = fruitStand(S, 1.5, 0.6, { n: 2 }); const v = vendor(); v.g.position.set(1.3, 0, -1.0); v.g.rotation.z = -0.22; S.scene.add(v.g); const o = oracleAt(S, 0.5, 1.66, 0.3, 0.42, { expr: 'flat', spk: null });
    post = (lt) => { if (lt > 0.6) sweat(lt, 1.0, 3.4, -0.5, 0.6); };
    return (lt, d) => { wiggleBananas(st.bn, lt); v.armR.rotation.x = -2.6; v.armR.rotation.z = 0.5 + Math.sin(lt * 5) * 0.05; v.setExpr(lt > 0.55 ? 'shock' : 'neutral'); v.head.rotation.y = lt > 0.55 ? 0.3 : 0; o.body.rotation.y = 0.6; o.body.rotation.z = 0.2 + Math.sin(lt * 9) * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(3.6, 3.2, p), 3.4, lerp(4.6, 4.0, p), 1.2, 2.9, -0.8); };
  },
  // 20.9-23.3 the oracle on the crate: "Main Street. Four thirty. Honk city."
  oracleStand(S) {
    street(S, 6); const st = fruitStand(S, 1.5, 0.6, { n: 2 }); const v = vendor({ spk: null }); v.g.position.set(1.8, 0, -1.0); S.scene.add(v.g); const o = oracleAt(S, 0.5, 1.66, 0.3, 0.45, { expr: 'flat' });
    post = (lt) => { bub3(-0.9, 3.5, 0.3, 'MAIN ST.', lt, 0.15, { size: 48, bg: '#ffffff', rot: -0.08 }); bub3(0.6, 3.9, 0.3, '4:30', lt, 0.85, { size: 56, bg: '#fde047', rot: 0.06 }); bub3(1.8, 3.2, 0.3, 'HONK', lt, 1.55, { size: 52, bg: '#fca5a5', rot: -0.04 }); };
    return (lt, d) => { wiggleBananas(st.bn, lt); o.setExpr('flat'); o.brow(lt > 1.5 ? -0.3 : 0, lt > 1.5 ? -0.2 : 0); o.arms[1].rotation.z = 0.35 + (lt > 0.8 && lt < 1.6 ? 1.2 : 0) + Math.sin(lt * 4) * 0.05; o.body.rotation.y = Math.sin(lt * 0.8) * 0.06; o.flap(lt, 0.1); v.setExpr('shock'); v.armR.rotation.x = -2.6; v.g.rotation.z = -0.2;
      const p = ease(clamp(lt / d)); look(lerp(0.0, -0.2, p), lerp(3.0, 2.9, p), lerp(4.4, 3.8, p), 0.5, 2.6, 0.3); };
  },
  // 23.3-25.0 low angle: Main Street gridlock at 4:30, everyone honking
  jamWide(S) {
    street(S, 6); const cols = ['#2563eb', '#dc2626', '#16a34a', '#f59e0b', '#7c3aed', '#0ea5e9', '#e11d48', '#65a30d']; const cs = []; for (let i = 0; i < 8; i++) { const cc = car(cols[i]); cc.position.set(-16 + (i % 4) * 5.2 + (i > 3 ? 2.4 : 0), 0, i > 3 ? 8.2 : 4.8); cc.rotation.y = i > 3 ? Math.PI : 0; S.scene.add(cc); cs.push(cc); }
    const pole = box(0.3, 7, 0.3, lam('#334155'), false, 0.03); pole.position.set(3, 3.5, 1.4); S.scene.add(pole); const clk = labelBox(2.2, 1.3, 0.3, ['4:30'], '#111827', '#f87171', 160); clk.position.set(3, 7.4, 1.4); S.scene.add(clk); const sgn = labelBox(2.4, 0.6, 0.08, ['MAIN ST'], '#15803d', '#ffffff', 90); sgn.position.set(3, 5.6, 1.6); S.scene.add(sgn);
    post = (lt) => honks(lt, cs.map(c => [c.position.x, 3.2, c.position.z]));
    return (lt, d) => { cs.forEach((c, i) => { c.position.y = Math.abs(Math.sin(lt * 14 + i)) * 0.06; c.rotation.z = Math.sin(lt * 18 + i) * 0.015; });
      const p = ease(clamp(lt / d)); look(lerp(-4, -1, p), lerp(2.4, 2.6, p), lerp(23, 20.5, p), lerp(1, 3, p), 2.0, 5.5); };
  },
  // 25.0-27.5 the witness stuck between honking cars: "Bro, this is getting out of hand!"
  witnessStare(S) {
    street(S, 6); const w = WIT(); w.g.position.set(0, 0, 6.5); w.g.rotation.y = 0.1; S.scene.add(w.g); const cs = [['#2563eb', -3.6, 6.5, 0], ['#dc2626', 3.8, 6.5, 0], ['#f59e0b', -4, 3.6, Math.PI], ['#16a34a', 2, 3.6, Math.PI]].map(([c, x, z, r]) => { const cc = car(c); cc.position.set(x, 0, z); cc.rotation.y = r; S.scene.add(cc); return cc; }); const T = 0.1;
    post = (lt) => { honks(lt, cs.map(c => [c.position.x, 3.0, c.position.z])); if (lt > T && lt < T + 0.5) impactFlash(lt, T); };
    return (lt, d) => { cs.forEach((c, i) => { c.position.y = Math.abs(Math.sin(lt * 14 + i)) * 0.05; });
      w.setExpr(lt < 0.5 ? 'shock' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.3 + Math.sin(lt * 7) * 0.4 : 0; w.armR.rotation.x = lt > 0.5 ? -1.0 - Math.sin(lt * 7) * 0.3 : 0; w.head.rotation.y = Math.sin(lt * 4) * 0.15;
      const p = ease(clamp(lt / d)); look(lerp(1.5, 0.6, p), 3.5, lerp(14, 11.6, p), 0.0, 2.9, 6.5, lt > T && lt < T + 0.35 ? 0.08 : 0, lt); };
  },
  // 27.5-30.6 the oracle lab: scientist approaches the pedestal, reporter following with the mic
  labWide(S) {
    labSet(S); const o = oracleAt(S, 0, 1.42, -2.5, 0.6, { expr: 'flat', spk: null, track: true }); const s = scientist({ spk: null }); S.scene.add(s.g); const cb = clipboard(); cb.position.set(0, -1.3, 0.3); cb.rotation.x = -1.0; s.armL.add(cb); const r = reporter(0, 0, 0); r.spk = null; S.scene.add(r.g);
    post = (lt) => glowRays(...proj(0, 3.0, -2.5).slice(0, 2), 0.25 + 0.08 * Math.sin(lt * 3));
    return (lt, d) => { const k = ease(clamp(lt / 2.4)); s.g.position.set(lerp(-6, -1.6, k), 0, lerp(3, 0.4, k)); s.g.rotation.y = lerp(1.2, 2.5, k); if (k < 1) s.walk(lt, 0.45); s.armL.rotation.x = -1.2; s.setExpr('smile');
      const k2 = ease(clamp((lt - 0.4) / 2.4)); r.g.position.set(lerp(-7.5, -3.6, k2), 0, lerp(4, 1.6, k2)); r.g.rotation.y = lerp(1.2, 2.2, k2); if (k2 < 1) r.walk(lt, 0.35); r.armR.rotation.x = -1.5; o.flap(lt); o.body.position.y = Math.sin(lt * 2) * 0.08;
      const q = ease(clamp(lt / d)); look(lerp(4.0, 3.2, q), lerp(4.8, 4.4, q), lerp(11.0, 9.5, q), -2.0, 2.2, -0.5); };
  },
  // 30.6-33.0 scientist close-up: "Oracle, what happens tomorrow?"
  scientistCU(S) {
    labSet(S); const s = scientist(); s.g.position.set(-1.2, 0, 0.5); s.g.rotation.y = 0.75; S.scene.add(s.g); const cb = clipboard(); cb.position.set(0, -1.3, 0.3); cb.rotation.x = -1.0; s.armL.add(cb);
    return (lt, d) => { s.setExpr(lt > 1.4 ? 'nervous' : 'smile'); s.armL.rotation.x = -1.2; s.armR.rotation.x = -1.0 + Math.sin(lt * 5) * 0.2; s.armR.rotation.z = -0.3; s.head.rotation.x = lt > 1.4 ? -0.08 : 0; s.g.rotation.z = Math.sin(lt * 1.5) * 0.02;
      const q = ease(clamp(lt / d)); look(lerp(1.2, 0.8, q), 3.3, lerp(5.8, 5.0, q), -1.0, 2.9, 0.5); };
  },
  // 33.0-36.4 reporter to camera, slow zoom, the glowing oracle behind him
  reporterCam(S) {
    labSet(S, { light: 18 }); const r = reporter(0.5, 1.2, 0); S.scene.add(r.g); const o = oracleAt(S, 0, 1.42, -2.5, 0.6, { expr: 'flat', spk: null, track: true }); const s = scientist({ spk: null, expr: 'nervous' }); s.g.position.set(-2.8, 0, -0.6); s.g.rotation.y = 2.4; S.scene.add(s.g);
    post = (lt) => { glowRays(...proj(0, 3.0, -2.5).slice(0, 2), 0.3 + 0.1 * Math.sin(lt * 2)); vignette(0.25 + 0.3 * clamp(lt / 3.4)); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); o.body.position.y = Math.sin(lt * 1.6) * 0.1; o.flap(lt); s.armL.rotation.x = -1.2 - Math.sin(lt * 3) * 0.2;
      const z = lerp(6.8, 4.9, ease(clamp(lt / d))); look(0.6, 3.5, z + 1.2, 0.4, 3.0, 1.2); };
  },
  // 36.4-39.6 the oracle closes its eyes and levitates; papers whirl around the lab
  oracleGlow(S) {
    labSet(S, { light: 16 }); const lab = S; const o = oracleAt(S, 0, 1.42, -2.5, 0.6, { expr: 'smug' });
    post = (lt) => { glowRays(...proj(0, 3.2, -2.5).slice(0, 2), 0.45 + 0.2 * Math.sin(lt * 4)); if (lt > 0.6) papersFly(lt - 0.6, 10, 1.2); sparkleAt([[0, 3.6, -2.5]], lt, 1); };
    return (lt, d) => { o.setExpr('smug'); o.brow(0.3, 0); const k = ease(clamp(lt / 1.6)); o.g.position.y = 1.42 + k * 0.9 + Math.sin(lt * 2.5) * 0.08; o.body.rotation.y = Math.sin(lt * 1.2) * 0.25; o.arms[0].rotation.z = -0.35 - k * 1.1; o.arms[1].rotation.z = 0.35 + k * 1.1; o.flap(lt * 1.5, 0.25);
      const q = ease(clamp(lt / d)); look(lerp(0.6, 0.2, q), lerp(1.6, 2.2, q), lerp(5.4, 3.6, q), 0, 3.0, -2.5, 0.02, lt); };
  },
  // 39.6-41.5 over the shoulders: scientist and reporter lean in, sweating; silence
  leanIn(S) {
    labSet(S, { light: 16 }); const o = oracleAt(S, 0, 2.3, -2.5, 0.6, { expr: 'smug', spk: null, track: true }); const s = scientist({ spk: null, expr: 'nervous' }); s.g.position.set(-1.0, 0, 1.2); s.g.rotation.y = Math.PI - 0.15; S.scene.add(s.g); const r = reporter(1.1, 1.3, Math.PI + 0.15); r.spk = null; S.scene.add(r.g);
    post = (lt) => { glowRays(...proj(0, 3.6, -2.5).slice(0, 2), 0.4); vignette(0.35); };
    return (lt, d) => { const k = ease(clamp(lt / d)); s.g.rotation.x = -0.12 * k; r.g.rotation.x = -0.12 * k; r.armR.rotation.x = -1.5; o.g.position.y = 2.3 - ease(clamp((lt - 0.8) / 0.8)) * 0.88 + Math.sin(lt * 2) * 0.04; o.setExpr(lt > 1.5 ? 'flat' : 'smug'); o.arms[0].rotation.z = -0.35; o.arms[1].rotation.z = 0.35;
      look(lerp(0.2, 0.1, k), lerp(3.8, 3.6, k), lerp(5.6, 4.6, k), 0, 2.6, -2.5); };
  },
  // 41.5-43.5 REVEAL: dead-serious close-up. "Tomorrow I become a smoothie."
  reveal(S) {
    labSet(S, { light: 16 }); const o = oracleAt(S, 0, 1.42, -2.5, 0.6, { expr: 'flat' });
    post = (lt) => vignette(0.4 + 0.1 * clamp(lt / 2));
    return (lt, d) => { o.setExpr('flat'); o.brow(lt > 0.9 ? -0.35 : 0, lt > 0.9 ? -0.22 : 0); o.body.rotation.y = Math.sin(lt * 0.7) * 0.02; o.flap(lt, 0.05); o.arms[1].rotation.z = lt > 0.7 ? 1.5 : 0.35; o.arms[1].rotation.x = lt > 0.7 ? -0.6 : 0;
      const q = ease(clamp(lt / d)); look(lerp(0.15, 0.05, q), 3.0, lerp(2.4, 1.7, q), 0, 2.85, -2.5); };
  },
  // 43.5-45.5 silent hold: scientist and reporter stare; a cricket
  holdReact(S) {
    labSet(S, { light: 18 }); const s = scientist({ spk: null, expr: 'flat' }); s.g.position.set(-1.3, 0, 1.4); s.g.rotation.y = -0.2; S.scene.add(s.g); const r = reporter(1.3, 1.5, 0.2); r.spk = null; S.scene.add(r.g); const o = oracleAt(S, 0, 1.42, -2.5, 0.6, { expr: 'flat', spk: null });
    post = (lt) => vignette(0.3);
    return (lt, d) => { s.setExpr('flat'); r.setExpr('flat'); s.head.rotation.y = lt > 1.0 ? 0.5 : 0; r.head.rotation.y = lt > 1.1 ? -0.5 : 0; r.armR.rotation.x = -1.3; o.flap(lt, 0.04);
      look(0, 3.6, lerp(8.6, 8.2, lt / d), 0, 2.6, 0); };
  },
  // 45.5-47.8 the scientist whips out a cozy fruit bowl hideout
  rescueOffer(S) {
    labSet(S); const o = oracleAt(S, 0, 1.42, -2.5, 0.6, { expr: 'flat', spk: null, track: true }); const s = scientist({ spk: null, expr: 'worried' }); S.scene.add(s.g); const fb = fruitBowl(); fb.position.set(0, -1.35, 0.5); s.armR.add(fb); fb.visible = false;
    post = (lt) => { if (lt > 0.5 && lt < 1.0) sparkleAt([[-1.2, 2.4, 0]], lt, 0.8); if (lt > 0.6) bub3(-1.0, 4.3, 0.0, 'SAFE HOUSE', lt, 0.6, { size: 44, bg: '#a7f3d0', rot: -0.05 }); };
    return (lt, d) => { const k = ease(clamp(lt / 0.8)); s.g.position.set(lerp(-3.5, -1.5, k), 0, lerp(1.5, 0.3, k)); s.g.rotation.y = 2.2; if (k < 1) s.walk(lt, 0.4); fb.visible = lt > 0.45; fb.scale.setScalar(back(clamp((lt - 0.45) / 0.3))); s.armR.rotation.x = lt > 0.45 ? -1.5 : 0; s.armL.rotation.x = lt > 0.45 ? -1.4 : 0; s.setExpr(lt > 0.6 ? 'smile' : 'worried'); o.setExpr(lt > 1.2 ? 'confused' : 'flat'); o.body.rotation.y = 0.4; o.flap(lt);
      const q = ease(clamp(lt / d)); look(lerp(4.4, 3.8, q), lerp(4.2, 3.9, q), lerp(7.4, 6.6, q), -0.8, 2.4, -1.2); };
  },
  // 47.8-50.4 "We can hide you in the fruit bowl!" shaking it hopefully
  scientistBowl(S) {
    labSet(S); const s = scientist(); s.g.position.set(-1.5, 0, 0.3); s.g.rotation.y = 0.9; S.scene.add(s.g); const fb = fruitBowl(); fb.position.set(0, -1.35, 0.5); s.armR.add(fb);
    post = (lt) => { if (lt > 0.4) sparkleAt([[-0.6, 2.2, 1.6]], lt, 0.6); };
    return (lt, d) => { s.setExpr(lt > 1.5 ? 'worried' : 'smile'); s.armR.rotation.x = -1.5 + Math.sin(lt * 9) * 0.12; s.armL.rotation.x = -1.4 + Math.sin(lt * 9) * 0.12; s.g.position.y = Math.abs(Math.sin(lt * 5)) * 0.08; s.head.rotation.z = Math.sin(lt * 3) * 0.06;
      const q = ease(clamp(lt / d)); look(lerp(0.9, 0.4, q), 3.2, lerp(5.0, 4.3, q), -1.2, 2.8, 0.4); };
  },
  // 50.4-53.0 the oracle holds up a strawberry: "No thanks. Make it strawberry flavor."
  oracleStraw(S) {
    labSet(S); const o = oracleAt(S, 0, 1.42, -2.5, 0.6, { expr: 'flat' }); const sb = strawberry(0.9); sb.position.set(0, -1.0, 0.1); o.arms[1].add(sb); sb.visible = false;
    post = (lt) => { if (lt > 1.9) wink(...proj(0.25, 3.0, -2.0).slice(0, 2), lt, 1.9); if (lt > 0.9) sparkleAt([[0.9, 2.6, -2.2]], lt, 0.7); };
    return (lt, d) => { o.setExpr(lt > 1.9 ? 'smug' : 'flat'); o.brow(lt > 1.9 ? 0.5 : 0, lt > 1.9 ? 0.15 : 0); o.body.rotation.y = Math.sin(lt * 0.9) * 0.08; o.flap(lt); o.arms[0].rotation.z = lt < 0.9 ? -0.35 - Math.sin(clamp(lt / 0.9) * Math.PI * 3) * 0.5 : -0.35; const k = back(clamp((lt - 0.9) / 0.3)); sb.visible = lt > 0.9; sb.scale.setScalar(0.9 * k); o.arms[1].rotation.z = lt > 0.9 ? 1.9 : 0.35;
      const q = ease(clamp(lt / d)); look(lerp(0.5, 0.3, q), 3.0, lerp(2.4, 1.6, q), 0.2, 2.8, -2.5); };
  },
  // 53.0-55.6 smoothie bar: the oracle cannonballs into the blender, strawberries rain in, lid slams
  smoothie(S) {
    const b = smoothieBar(S); const o = oracleAt(S, 2.0, 1.94, -3.2, 0.42, { expr: 'smile', spk: null, shades: true, track: true }); const s = scientist({ spk: null, expr: 'shock' }); s.g.position.set(-3.2, 0, -0.6); s.g.rotation.y = 0.6; S.scene.add(s.g); const fb = fruitBowl(); fb.position.set(0, -1.35, 0.5); s.armR.add(fb); s.armR.rotation.x = -1.4;
    const sbs = [0, 1, 2].map(i => { const x = strawberry(0.7); x.position.set(-0.3 + i * 0.3, 8, -3.4); S.scene.add(x); return x; }); const TJ = 0.35, TL = 1.0;
    post = (lt) => { if (lt > TL + 0.9) sparkleAt([[0, 5.2, -3.2]], lt, 1); if (lt > TL + 0.9) bub3(0, 6.6, -3.2, 'STRAWBERRY BANANA', lt, TL + 0.9, { size: 44, bg: '#f9a8d4', rot: 0.04 }); if (lt > TL + 0.75 && lt < TL + 0.85) impactFlash(lt, TL + 0.75); };
    return (lt, d) => { const k = clamp((lt - TJ) / (TL - TJ)); if (lt < TJ) { o.g.position.set(2.0, 1.94, -3.2); o.hop(Math.sin(lt * 20) * 0.5); } else { o.hop(0); o.g.position.set(lerp(2.0, 0, k), 1.94 + Math.sin(k * Math.PI) * 3.2 + lerp(0, 0.75, k), -3.4); o.body.rotation.z = -k * Math.PI * 2; if (k >= 1) o.body.rotation.z = 0; }
      o.arms[1].rotation.z = lt > TL + 0.9 ? 2.6 + Math.sin(lt * 10) * 0.3 : 0.35; sbs.forEach((x, i) => { const f = clamp((lt - TL - i * 0.15) / 0.45); x.position.y = lerp(8, 3.0 + i * 0.15, easeIn(f)); x.rotation.z = f * 3; }); b.lid.position.y = lt < TL + 0.6 ? 3.8 + 3 : lerp(6.8, 3.8, easeIn(clamp((lt - TL - 0.6) / 0.15)));
      s.setExpr(lt > TL ? 'shock' : 'worried'); s.g.position.y = lt > TL + 0.75 ? Math.abs(Math.sin((lt - TL - 0.75) * 8)) * 0.2 * Math.exp(-(lt - TL - 0.75) * 2) : 0;
      const q = ease(clamp(lt / d)); look(lerp(1.4, 0.8, q), lerp(4.8, 4.4, q), lerp(9.6, 8.4, q), -0.6, 3.3, -3.2, lt > TL + 0.75 && lt < TL + 1.0 ? 0.06 : 0, lt); };
  },
  // 55.6-58.4 reporter at the smoothie bar silently lowers his mic; the oracle waves from the jar
  reporterLower(S) {
    const b = smoothieBar(S); const o = oracleAt(S, 0, 2.7, -3.4, 0.42, { expr: 'smile', spk: null, shades: true, track: true }); const sb = strawberry(0.7); sb.position.set(0.4, 3.0, -3.0); S.scene.add(sb); const r = reporter(-1.5, 1.6, 0.2); r.spk = null; S.scene.add(r.g); const T = 0.6;
    return (lt, d) => { o.arms[1].rotation.z = 2.5 + Math.sin(lt * 8) * 0.35; o.body.rotation.z = Math.sin(lt * 3) * 0.05; const k = easeOut(clamp((lt - T) / 1.3)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > T ? lerp(0, 0.12, ease(clamp((lt - T) / 0.6))) : 0; r.setExpr('flat');
      const q = ease(clamp(lt / d)); look(lerp(-0.2, -0.4, q), 3.7, lerp(10.0, 8.8, q), -0.6, 3.0, -0.6); };
  },
  endCardShot,
};
const PLAN = [
  ['streetOpen', 0], ['whisperCU', 1.8], ['umbrellaRain', 3.3], ['witnessShout', 4.6],
  ['superWide', 8.0, { noGround: true }], ['oracleCart', 10.0, { noGround: true }], ['oracleCU', 11.1, { noGround: true }], ['spillDodge', 13.0, { noGround: true }], ['reporterSuper', 15.0, { noGround: true }],
  ['standWide', 17.5], ['vendorCU', 19.6], ['oracleStand', 20.9], ['jamWide', 23.3], ['witnessStare', 25.0],
  ['labWide', 27.5, { noGround: true }], ['scientistCU', 30.6, { noGround: true }], ['reporterCam', 33.0, { noGround: true }], ['oracleGlow', 36.4, { noGround: true }], ['leanIn', 39.6, { noGround: true }],
  ['reveal', 41.5, { noGround: true }], ['holdReact', 43.5, { noGround: true }], ['rescueOffer', 45.5, { noGround: true }], ['scientistBowl', 47.8, { noGround: true }], ['oracleStraw', 50.4, { noGround: true }],
  ['smoothie', 53.0, { noGround: true }], ['reporterLower', 55.6, { noGround: true }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['BANANAS', 'WHISPER', "TOMORROW'S", 'NEWS.', 'WHY.', 'BINGUS', 'DELUXE!', 'SUPERMARKET,', 'BANANA', 'WARNED', 'LEFT.', 'JUICE', 'INCOMING.', 'NORMAL', 'FRUIT', 'STAND,', 'PREDICTED', 'TRAFFIC.', 'MAIN', 'THIRTY.', 'HONK', 'CITY.', 'HAND!', 'SCIENTIST', 'ORACLE', 'FUTURE.', 'ORACLE,', 'TOMORROW?', 'EXPLANATION.', 'FINAL', 'PREDICTION.', 'SMOOTHIE.', 'RESCUE.', 'HIDE', 'BOWL!', 'STRAWBERRY', 'FLAVOR.', 'TOMORROW']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], o: ['BANANA ORACLE', '#fde047'], s: ['SCIENTIST', '#93c5fd'] };
