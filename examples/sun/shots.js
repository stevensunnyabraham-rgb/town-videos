// ================= Episode 24: The sun hits snooze =================
// ---------- 2D helpers ----------
function bubbleTxt(x, y, text, lt, t0, o = {}) { if (lt < t0) return; const s = back(clamp((lt - t0) / 0.25)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? -0.05); const fs = o.size || 56; ctx.font = `900 ${fs}px Cap`; const w = ctx.measureText(text).width + fs; const h = fs * 1.6; ctx.fillStyle = o.bg || '#fde047'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.fg || '#111'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); ctx.restore(); }
function ptOf(obj, dx = 0, dy = 0, dz = 0) { const v = new THREE.Vector3(dx, dy, dz); obj.localToWorld(v); return [v.x, v.y, v.z]; }
// a soft light cone between two 3D points
function beam(p0, p1, w = 140, a = 0.4, col = '255,240,170') {
  const [x0, y0, z0] = proj(...p0), [x1, y1, z1] = proj(...p1); if (z0 > 1 || z1 > 1) return;
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(x0 + nx * 10, y0 + ny * 10); ctx.lineTo(x1 + nx * w, y1 + ny * w); ctx.lineTo(x1 - nx * w, y1 - ny * w); ctx.lineTo(x0 - nx * 10, y0 - ny * 10); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 0.8; ctx.fillStyle = `rgba(${col},1)`; ctx.beginPath(); ctx.arc(x0, y0, 12, 0, 7); ctx.fill(); ctx.restore();
}
function papers(x, y, lt, t0, dur = 1.8, n = 14) { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 4; for (let i = 0; i < n; i++) { const a = i * 0.45 + 0.3; const r = 50 + k * 560; ctx.save(); ctx.translate(x + Math.cos(a * 1.7) * r, y - Math.abs(Math.sin(a)) * r * 0.9 + k * k * 700); ctx.rotate(lt * (3 + i % 3) + i); ctx.globalAlpha = 1 - k * 0.7; ctx.fillStyle = '#ffffff'; ctx.fillRect(-30, -40, 60, 80); ctx.strokeRect(-30, -40, 60, 80); ctx.fillStyle = '#94a3b8'; for (let l = 0; l < 4; l++) ctx.fillRect(-20, -26 + l * 16, 40, 5); ctx.restore(); } ctx.restore(); }
function flame(x, y, lt, s = 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; [['rgba(239,68,68,0.8)', 1.0], ['rgba(251,146,60,0.85)', 0.75], ['rgba(253,224,71,0.95)', 0.45]].forEach(([c, k], j) => { ctx.fillStyle = c; ctx.beginPath(); const fl = 1 + Math.sin(lt * 40 + j) * 0.15; ctx.ellipse(x, y + 150 * s * k * fl, 70 * s * k, 190 * s * k * fl, 0, 0, 7); ctx.fill(); }); ctx.restore(); }
function ringTxt(x, y, lt, t0, txt = 'BRRRING!', size = 64) { if (lt < t0) return; ctx.save(); ctx.translate(x + Math.sin(lt * 50) * 6, y + Math.cos(lt * 47) * 6); ctx.rotate(-0.08 + Math.sin(lt * 9) * 0.05); bigText(txt, 0, size, '#fde047', back(clamp((lt - t0) / 0.2))); ctx.restore(); }
function setSky(S, c) { S.scene.background.set(c); S.scene.fog.color.set(c); }
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
function skyLerp(S, a, b, k) { _c1.set(a); _c2.set(b); _c1.lerp(_c2, clamp(k)); S.scene.background.copy(_c1); S.scene.fog.color.copy(_c1); }
const glowM = (c, fog = true) => new THREE.MeshBasicMaterial({ color: c, fog });
function addLight(S, x, y, z, i = 16, dist = 30, col = 0xffe2b0) { const l = new THREE.PointLight(col, i, dist, 1.2); l.position.set(x, y, z); S.scene.add(l); return l; }
// ---------- sets ----------
function skyMoon(S, x = 8, y = 15, z = -62, s = 5) { x *= 1.7; y *= 1.7; s *= 1.6; z = -105; const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, 0.6), glowM('#f1f5f9', false)); addOutline(m, 0.12); g.add(m); [[-0.2, 0.15, 0.22], [0.22, -0.18, 0.15], [0.05, 0.3, 0.1]].forEach(([a, b, c]) => { const cr = box(s * c, s * c, 0.1, glowM('#cbd5e1', false), false, 0); cr.position.set(a * s, b * s, 0.32); g.add(cr); }); g.position.set(x, y, z); S.scene.add(g); return g; }
function starField(S, n = 110, seed = 7) { const r = rng(seed); const m = glowM('#ffffff', false); for (let i = 0; i < n; i++) { const s = 0.3 + r() * 0.5; const b = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), m); b.position.set(-110 + r() * 220, 12 + r() * 90, -150 - r() * 20); S.scene.add(b); } }
function farHills(S, night = true) { const cols = night ? ['#1f4d36', '#24593f', '#1a4430'] : ['#4ade80', '#22c55e', '#16a34a']; [[-22, -52, 20, 11], [6, -58, 26, 14], [30, -50, 18, 10], [-46, -60, 22, 12]].forEach(([x, z, r, h], i) => { const m = mesh(new THREE.CylinderGeometry(r * 0.75, r, h, 10), lam(cols[i % 3]), 0.1); m.position.set(x, h / 2 - 1, z); S.scene.add(m); }); }
function lampGlow(S, night) { [-9, 9].forEach(x => { const h = box(0.6, 0.12, 0.4, glowM(night ? '#fde68a' : '#e5e7eb'), false, 0.02); h.position.set(x + 0.3, 4.22, 3.1); S.scene.add(h); if (night) addLight(S, x + 0.3, 4.0, 3.1, 8, 14); }); }
function townClock(S, x, z, txt = '9:00 AM') { const p = box(0.24, 4.6, 0.24, lam('#374151'), true, 0.03); p.position.set(x, 2.3, z); S.scene.add(p); const c = labelBox(2.4, 1.0, 0.35, [txt], '#111827', '#fde047', 120); c.position.set(x, 5.0, z); S.scene.add(c); return c; }
function noClouds(S) { S.scene.children.filter(c => c.isGroup && c.position.y === 20).forEach(c => S.scene.remove(c)); }
function nightStreet(S, o = {}) { const hs = street(S, o.seed || 4); noClouds(S); farHills(S, true); starField(S); if (o.moon !== false) skyMoon(S, ...(o.moonAt || [])); lampGlow(S, true); addLight(S, 0, 7, 9, o.light ?? 18, 40, 0xc7d2fe); return hs; }
function dayStreet(S, o = {}) { const hs = street(S, o.seed || 4); noClouds(S); farHills(S, false); lampGlow(S, false); return hs; }
// ---------- props ----------
function flashlight(s = 1) { const g = new THREE.Group(); const b = box(0.22 * s, 0.22 * s, 0.75 * s, lam('#1f2937'), false, 0.02); g.add(b); const h = box(0.32 * s, 0.32 * s, 0.2 * s, lam('#374151'), false, 0.02); h.position.z = 0.42 * s; g.add(h); const ln = box(0.26 * s, 0.26 * s, 0.04 * s, glowM('#fff7c2'), false, 0); ln.position.z = 0.54 * s; g.add(ln); g.tip = ln; return g; }
function briefcase(c, arm = 'armL', col = '#7c2d12') { const b = box(0.75, 0.55, 0.22, lam(col), true, 0.03); b.position.set(0, -1.45, 0.05); c[arm].add(b); return b; }
function mug(c, arm = 'armR', col = '#f8fafc') { const m = box(0.32, 0.38, 0.32, lam(col), false, 0.02); m.position.set(0, -1.3, 0.34); c[arm].add(m); return m; }
function headlamp(c) { const s = box(1.1, 0.14, 1.1, lam('#111827'), false, 0.02); s.position.y = 0.95; c.head.add(s); const l = box(0.26, 0.2, 0.08, glowM('#fff7c2'), false, 0.02); l.position.set(0, 0.95, 0.58); c.head.add(l); return l; }
function clockFaceTex(hh = 9, mm = 0) { return canvasTex(256, 256, (g) => { g.fillStyle = '#dc2626'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#fffbeb'; g.beginPath(); g.arc(128, 128, 108, 0, 7); g.fill(); g.lineWidth = 9; g.strokeStyle = '#111'; g.stroke(); g.fillStyle = '#111'; g.font = '900 40px Cap'; g.textAlign = 'center'; g.textBaseline = 'middle'; [[12, 0], [3, 1], [6, 2], [9, 3]].forEach(([n, i]) => { const a = i * Math.PI / 2 - Math.PI / 2; g.fillText(String(n), 128 + Math.cos(a) * 78, 128 + Math.sin(a) * 78); }); g.lineCap = 'round'; const ha = (hh % 12 + mm / 60) / 12 * Math.PI * 2 - Math.PI / 2, ma = mm / 60 * Math.PI * 2 - Math.PI / 2; g.lineWidth = 14; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(ha) * 48, 128 + Math.sin(ha) * 48); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(ma) * 74, 128 + Math.sin(ma) * 74); g.stroke(); g.beginPath(); g.arc(128, 128, 10, 0, 7); g.fill(); }); }
function giantClock(o = {}) {
  const g = new THREE.Group(); const red = lam('#dc2626'), gold = lam('#facc15'), fm = new THREE.MeshToonMaterial({ map: clockFaceTex(9, 0), gradientMap: grad });
  const body = new THREE.Mesh(new THREE.BoxGeometry(4, 4, 1.6), [red, red, red, red, fm, red]); body.castShadow = true; addOutline(body, 0.07); body.position.y = 2.6; g.add(body);
  const bells = [-1, 1].map(s => { const b = new THREE.Group(); b.position.set(s * 1.2, 4.6, 0); const m = box(1.4, 0.9, 1.3, gold, true, 0.06); m.position.y = 0.4; b.add(m); const k = box(0.3, 0.3, 0.3, gold, false, 0.04); k.position.y = 1.0; b.add(k); b.rotation.z = -s * 0.35; g.add(b); return b; });
  const ham = new THREE.Group(); ham.position.set(0, 4.6, 0); const hs = box(0.14, 0.9, 0.14, lam('#6b7280'), false, 0.02); hs.position.y = 0.45; ham.add(hs); const hh = box(0.36, 0.3, 0.3, lam('#6b7280'), false, 0.03); hh.position.y = 0.95; ham.add(hh); g.add(ham);
  [-1, 1].forEach(s => { const l = box(0.4, 0.8, 0.4, lam('#111827'), true, 0.04); l.position.set(s * 1.4, 0.4, 0); l.rotation.z = s * 0.25; g.add(l); });
  const key = box(0.2, 1.0, 1.0, gold, false, 0.04); key.position.set(2.15, 2.8, 0); g.add(key);
  if (o.rocket) { const rb = box(3.0, 2.2, 3.0, lam('#e5e7eb'), true, 0.06); rb.position.y = -1.1; g.add(rb); [[1.7, 0], [-1.7, 0], [0, 1.7], [0, -1.7]].forEach(([x, z]) => { const f = box(Math.abs(x) ? 0.5 : 0.18, 1.5, Math.abs(z) ? 0.5 : 0.18, red, true, 0.04); f.position.set(x, -1.6, z); g.add(f); }); const st = labelBox(2.0, 0.7, 0.05, ['WAKE UP'], '#1e3a8a', '#fde047', 100); st.position.set(0, -0.9, 1.53); g.add(st); g.children.forEach(ch => { if (!ch.isGroup) ch.position.y += 2.2; }); bells.forEach(b => b.position.y += 2.2); ham.position.y += 2.2; }
  g.scale.setScalar(o.s || 1);
  return { g, body, bells, ham, key, ring(lt, a = 1) { bells.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.35 + Math.sin(lt * 60 + i) * 0.12 * a; }); ham.rotation.z = Math.sin(lt * 60) * 0.5 * a; body.rotation.z = Math.sin(lt * 47) * 0.03 * a; } };
}
function console_(S, x, z, ry = 0) { const g = new THREE.Group(); const d = box(2.6, 1.3, 1.2, lam('#475569')); d.position.y = 0.65; g.add(d); const top = box(2.7, 0.15, 1.3, lam('#334155'), false, 0.03); top.position.y = 1.35; top.rotation.x = 0.2; g.add(top); const btn = box(0.5, 0.25, 0.5, glowM('#ef4444'), false, 0.04); btn.position.set(0.6, 1.5, 0.05); g.add(btn); for (let i = 0; i < 5; i++) { const l = box(0.18, 0.08, 0.18, glowM(['#22c55e', '#fde047', '#38bdf8'][i % 3]), false, 0.01); l.position.set(-1.0 + i * 0.28, 1.45, 0.2); g.add(l); } g.position.set(x, 0, z); g.rotation.y = ry; S.scene.add(g); return { g, btn }; }
function launchPad(S, o = {}) {
  town(S, { rows: [[-30, 6]], minF: 1, maxF: 2, seed: 9, spacing: 10 }); farHills(S, true); starField(S); skyMoon(S, -10, 16, -66, 5);
  const slab = box(16, 0.3, 11, lam('#9ca3af'), false, 0.04); slab.position.set(0, 0.15, -3); slab.receiveShadow = true; S.scene.add(slab);
  const ring = box(5, 0.08, 5, lam('#fde047'), false, 0); ring.position.set(0, 0.32, -4); S.scene.add(ring);
  for (let y = 0; y < 5; y++) { [-1, 1].forEach(s => { const p = box(0.3, 2.4, 0.3, lam('#b91c1c'), true, 0.03); p.position.set(-5.2 + s * 0.8, 1.2 + y * 2.4, -4); S.scene.add(p); }); const c = box(1.9, 0.2, 0.3, lam('#b91c1c'), false, 0.03); c.position.set(-5.2, 2.4 + y * 2.4, -4); S.scene.add(c); }
  const arm = box(2.6, 0.3, 0.3, lam('#b91c1c'), false, 0.03); arm.position.set(-3.6, 8.5, -4); S.scene.add(arm);
  [[-7.5, 1.5], [7.5, 1.5]].forEach(([x, z]) => { const p = box(0.24, 6, 0.24, lam('#374151'), true, 0.03); p.position.set(x, 3, z); S.scene.add(p); const h = box(1.2, 0.8, 0.5, glowM('#fffbeb'), false, 0.04); h.position.set(x, 6.1, z); S.scene.add(h); addLight(S, x * 0.6, 6, z, 14, 26, 0xfff1d6); });
  const banner = labelBox(5.5, 1.1, 0.1, ['OPERATION: WAKE UP'], '#1e3a8a', '#fde047', 90); banner.position.set(4.6, 4.8, -8.4); S.scene.add(banner); [2.1, 7.1].forEach(x => { const p = box(0.2, 4.8, 0.2, lam('#374151'), true, 0.02); p.position.set(x, 2.4, -8.5); S.scene.add(p); });
  addLight(S, 0, 8, 8, o.light ?? 18, 40, 0xc7d2fe);
  const C = giantClock({ rocket: true, s: o.cs || 1 }); C.g.position.set(0, 0.3, -4); S.scene.add(C.g);
  return { C };
}
function timeClock(S, x, z) { const g = new THREE.Group(); const p = box(0.3, 2.6, 0.3, lam('#374151'), true, 0.03); p.position.y = 1.3; g.add(p); const b = box(1.4, 1.6, 0.9, lam('#9ca3af'), true, 0.05); b.position.y = 3.2; g.add(b); const l = labelBox(1.2, 0.5, 0.05, ['TIME CLOCK'], '#111827', '#fde047', 70); l.position.set(0, 3.7, 0.47); g.add(l); const sl = box(0.6, 0.1, 0.05, lam('#111'), false, 0); sl.position.set(0, 3.0, 0.47); g.add(sl); const ld = box(0.2, 0.2, 0.05, glowM('#ef4444'), false, 0.01); ld.position.set(0.45, 2.6, 0.47); g.add(ld); g.position.set(x, 0, z); S.scene.add(g); return { g, ld }; }
function busStop(S, x, z) { const g = new THREE.Group(); const roof = box(5.4, 0.25, 2.2, lam('#1e3a8a'), true, 0.04); roof.position.y = 4.4; g.add(roof); const bk = box(5.2, 3.2, 0.12, lam('#93c5fd', { transparent: true, opacity: 0.55 }), false, 0.03); bk.position.set(0, 2.4, -0.95); g.add(bk); [-2.6, 2.6].forEach(xx => { const p = box(0.18, 4.4, 0.18, lam('#374151'), true, 0.02); p.position.set(xx, 2.2, -0.95); g.add(p); }); const bench = box(3.6, 0.22, 0.8, lam('#92400e')); bench.position.set(0, 1.0, -0.5); g.add(bench); const sg = labelBox(1.4, 0.8, 0.1, ['BUS'], '#16a34a', '#fff', 120); sg.position.set(2.2, 4.9, 0); g.add(sg); const lt = box(4, 0.08, 0.3, glowM('#fffbeb'), false, 0); lt.position.set(0, 4.25, 0); g.add(lt); g.position.set(x, 0, z); S.scene.add(g); addLight(S, x, 4, z + 0.5, 9, 10); return g; }
function umbrella(S, x, z) { const p = box(0.12, 3.6, 0.12, lam('#e5e7eb'), true, 0.02); p.position.set(x, 1.8, z); S.scene.add(p); const top = mesh(new THREE.ConeGeometry(2.2, 0.9, 8), lam('#ef4444'), 0.05); top.position.set(x, 3.8, z); S.scene.add(top); return top; }
function lounger(S, x, z, ry = 0) { const g = new THREE.Group(); const s = box(1.3, 0.2, 2.6, lam('#fde047'), true, 0.03); s.position.set(0, 0.7, 0.3); g.add(s); const b = box(1.3, 0.2, 1.6, lam('#fde047'), true, 0.03); b.position.set(0, 1.2, -1.2); b.rotation.x = 0.85; g.add(b); [[-0.55, 1.3], [0.55, 1.3], [-0.55, -0.7], [0.55, -0.7]].forEach(([a, c]) => { const l = box(0.1, 0.6, 0.1, lam('#e5e7eb'), false, 0.02); l.position.set(a, 0.3, c); g.add(l); }); g.position.set(x, 0, z); g.rotation.y = ry; S.scene.add(g); return g; }
function sunbather(o = {}) { const c = makeChar({ shirt: '#f97316', sleeves: 'short', pants: '#0ea5e9', skin: '#f2c9a0', hair: '#fde68a', acc: 'shades', expr: 'flat', spk: null, ...o }); const fl = flashlight(0.9); fl.position.set(0, -1.25, 0.4); fl.rotation.x = Math.PI - 0.0; c.armR.add(fl); c.fl = fl; return c; }
function reclined(S, c, x, z, ry = 0) { const g = new THREE.Group(); g.add(c.g); seat(c, 0); c.g.position.set(0, 0.0, 0); c.g.rotation.x = -0.55; g.position.set(x, 0.55, z + 0.1); g.rotation.y = ry; S.scene.add(g); return g; }
// ---------- cast ----------
function commuter(i, o = {}) { const c = officeWorker(i, { expr: 'flat', ...o }); briefcase(c); return c; }
function worker(o = {}) { const c = makeChar({ shirt: '#f8fafc', tie: '#2563eb', jacket: '#64748b', pants: '#475569', hair: '#78350f', skin: '#c68642', expr: 'confused', spk: 'f', ...o }); mug(c); briefcase(c); return c; }
function pajamaGuy(o = {}) { const c = makeChar({ shirt: '#93c5fd', pants: '#93c5fd', hair: '#111', skin: '#e0ac69', expr: 'flat', spk: null, collar: '#bfdbfe', ...o }); const cap = box(1.1, 0.5, 1.1, lam('#1d4ed8'), false, 0.03); cap.position.y = 1.25; cap.rotation.z = 0.3; c.head.add(cap); const pom = box(0.3, 0.3, 0.3, lam('#fff'), false, 0.02); pom.position.set(0.75, 1.35, 0); c.head.add(pom); const pil = box(1.2, 0.5, 0.7, lam('#fef3c7'), true, 0.03); pil.position.set(0, -1.3, 0.4); c.armL.add(pil); return c; }
function sci(i, o = {}) { const c = makeChar({ shirt: '#f8fafc', jacket: '#e5e7eb', tie: '#0ea5e9', pants: '#334155', hair: ['#111', '#9ca3af', '#d97706'][i % 3], skin: ['#f1c27d', '#8d5a3b', '#e0ac69'][i % 3], acc: 'glasses', long: i % 3 === 1, lashes: i % 3 === 1, expr: 'confused', spk: null, ...o }); const cb = box(0.6, 0.8, 0.06, lam('#a16207'), false, 0.02); cb.position.set(0, -1.25, 0.34); c.armL.add(cb); const pp = box(0.5, 0.6, 0.02, lam('#fff'), false, 0); pp.position.set(0, -1.22, 0.38); c.armL.add(pp); return c; }
function rooster(o = {}) {
  const c = chicken({ spk: o.spk || null, s: o.s || 1 }); const tm = [lam('#7f1d1d'), lam('#065f46'), lam('#1e3a8a')];
  [-0.3, 0, 0.3].forEach((x, i) => { const f = box(0.25, 1.3, 0.25, tm[i], true, 0.03); f.position.set(x, 2.0, -0.95); f.rotation.x = -0.6; f.rotation.z = x * 0.8; c.g.add(f); });
  const comb = box(0.2, 0.4, 0.5, lam('#dc2626'), false, 0.02); comb.position.set(0, 0.95, 0.05); c.head.add(comb);
  const fl = flashlight(0.8); fl.position.set(0.78, 1.25, 0.75); c.g.add(fl); c.fl = fl; c.wings[1].rotation.z = -1.1;
  c.aim = (up) => { fl.rotation.x = -up; }; return c;
}
function makeSun(o = {}) {
  const g = new THREE.Group(); const gold = lam('#fbbf24', { emissive: 0x6b4100 }), skin = '#fcd34d'; let expr = o.expr || 'flat', open = false;
  const fm = new THREE.MeshBasicMaterial({ map: faceTex(skin, expr) });
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 2.6), [gold, gold, gold, gold, fm, gold]); body.castShadow = true; addOutline(body, 0.07); body.position.y = 2.3; g.add(body);
  const rays = new THREE.Group(); rays.position.set(0, 2.3, -0.7); g.add(rays); const rm = lam('#fb923c', { emissive: 0x7c2d12 });
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const r = box(0.55, 1.1, 0.4, rm, false, 0.05); r.position.set(Math.cos(a) * 2.15, Math.sin(a) * 2.15, 0); r.rotation.z = a - Math.PI / 2; rays.add(r); }
  const mt = canvasTex(256, 64, (q, w, h) => { q.fillStyle = '#7c3aed'; q.fillRect(0, 0, w, h); q.strokeStyle = '#f5d0fe'; q.lineWidth = 7; q.lineCap = 'round'; [70, 186].forEach(x => { q.beginPath(); q.arc(x, 22, 26, 0.3, Math.PI - 0.3); q.stroke(); for (let k = -1; k <= 1; k++) { q.beginPath(); q.moveTo(x + k * 16, 44); q.lineTo(x + k * 20, 56); q.stroke(); } }); });
  const mm = lam('#7c3aed'); const mf = new THREE.MeshToonMaterial({ map: mt, gradientMap: grad });
  const mask = new THREE.Group(); body.add(mask); const band = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.72, 2.72), [mm, mm, mm, mm, mf, mm]); addOutline(band, 0.04); mask.add(band);
  const armL = new THREE.Group(), armR = new THREE.Group(); [armL, armR].forEach((A, i) => { A.position.set(i ? 1.45 : -1.45, 2.6, 0); const m = box(0.42, 1.1, 0.42, gold); m.position.y = -0.5; A.add(m); const h = box(0.52, 0.42, 0.52, lam('#ffffff')); h.position.y = -1.15; A.add(h); A.rotation.z = i ? 0.25 : -0.25; g.add(A); });
  const legL = new THREE.Group(), legR = new THREE.Group(); [legL, legR].forEach((L, i) => { L.position.set(i ? 0.6 : -0.6, 1.05, 0); const m = box(0.36, 0.7, 0.36, gold); m.position.y = -0.35; L.add(m); const sl = box(0.8, 0.42, 1.1, lam('#fdf2f8'), true, 0.05); sl.position.set(0, -0.82, 0.18); L.add(sl); const pm = box(0.34, 0.3, 0.3, lam('#f472b6'), false, 0.03); pm.position.set(0, -0.62, 0.68); L.add(pm); g.add(L); });
  g.scale.setScalar(o.s || 1);
  const api = { g, head: body, body, rays, mask, armL, armR, legL, legR, spk: o.spk === undefined ? 'u' : o.spk,
    setExpr(e) { if (e === expr) return; expr = e; fm.map = faceTex(skin, e, '', false, open); fm.needsUpdate = true; },
    setMouth(op) { if (op === open) return; open = op; fm.map = faceTex(skin, expr, '', false, op); fm.needsUpdate = true; },
    maskUp(k) { band.position.y = lerp(0.08, 0.98, clamp(k)); },
    spin(lt) { rays.rotation.z = lt * 0.4; rays.children.forEach((r, i) => r.scale.y = 1 + Math.sin(lt * 4 + i) * 0.12); },
    walk(t, amp = 0.5) { const s = Math.sin(t * 9); legL.rotation.x = s * amp; legR.rotation.x = -s * amp; armL.rotation.x = -s * amp; armR.rotation.x = s * amp; body.position.y = 2.3 + Math.abs(Math.cos(t * 9)) * 0.08; } };
  api.maskUp(o.mask ?? 0); CHARS.push(api); return api;
}
function place(S, c, x, z, ry = 0) { c.g.position.set(x, 0, z); c.g.rotation.y = ry; S.scene.add(c.g); return c; }
const NIGHT = '#0b1640', DAWN = '#f59e6b', DAY = '#7cc6ff';
// ---------- shots ----------
const SHOTS = {
  // 0-1.9 the town at 9 AM: pitch dark, moon up, stars out; a commuter walks by
  townNight(S) {
    nightStreet(S, { moonAt: [6, 22, -70, 7] }); townClock(S, 4.5, 0.4); const ps = [commuter(1), commuter(2), commuter(4)].map((c, i) => place(S, c, -6 + i * 4, 1.4 + (i % 2) * 0.6, Math.PI / 2));
    post = (lt) => { tag(0, 13, -20, 'SUNRISE: ???', lt, 0.6, { size: 46, bg: '#111827', border: '#fde047' }); };
    return (lt, d) => { ps.forEach((c, i) => { c.g.position.x = -6 + i * 4 + lt * 1.3; c.walk(lt + i * 0.3, 0.4); c.armL.rotation.x = 0; });
      const p = ease(clamp(lt / d)); look(lerp(-2, 0, p), lerp(5.5, 4.6, p), lerp(22, 15, p), 0, lerp(9, 8, p), -20); };
  },
  // 1.9-3.6 push in on a roadside sign: SUNRISE DELAYED; neighbours stare at it in pyjamas
  signPush(S) {
    nightStreet(S, { moonAt: [5, 14, -60, 5] }); const sg = labelBox(5.2, 2.2, 0.3, ['SUNRISE', 'DELAYED'], '#111827', '#fbbf24', 110); sg.position.set(0, 4.8, -0.4); S.scene.add(sg); [-2.2, 2.2].forEach(x => { const p = box(0.22, 3.8, 0.22, lam('#374151'), true, 0.02); p.position.set(x, 1.9, -0.4); S.scene.add(p); });
    const ns = [pajamaGuy(), folk(3, { expr: 'confused' }), folk(5, { expr: 'worried' })].map((c, i) => place(S, c, -2.4 + i * 2.4, 2.6 + (i % 2) * 0.3, Math.PI + (i - 1) * 0.2)); addLight(S, 0, 3.5, 2.5, 10, 10, 0xfbbf24);
    return (lt, d) => { sg.material && 0; ns.forEach((c, i) => { c.head.rotation.x = -0.25; c.head.rotation.y = Math.sin(lt * 1.6 + i) * 0.2; c.g.position.y = Math.abs(Math.sin(lt * 3 + i)) * 0.03; }); ns[1].armR.rotation.x = -2.6 + Math.sin(lt * 8) * 0.2; sg.visible = !(lt > 0.5 && lt < 0.6) && !(lt > 0.75 && lt < 0.85);
      const p = easeOut(clamp(lt / d)); look(lerp(0.4, 0.1, p), lerp(5.6, 5.0, p), lerp(16, 11, p), 0, 3.8, -0.4); };
  },
  // 3.6-5.3 bedroom: the 9:00 alarm rings, a man sits up and stares at the pitch-black window
  alarmBed(S) {
    bedroom(S); const win = labelBox(2.2, 1.8, 0.1, [''], NIGHT, '#fff', 10); win.position.set(3.2, 3.6, -5.25); S.scene.add(win); const mn = box(0.45, 0.45, 0.05, glowM('#f1f5f9'), false, 0.02); mn.position.set(3.6, 4.0, -5.18); S.scene.add(mn);
    const al = labelBox(1.2, 0.75, 0.5, ['9:00'], '#111', '#ef4444', 120); al.position.set(1.6, 1.62, -4.2); S.scene.add(al); const bl = [-0.4, 0.4].map(x => { const b = box(0.36, 0.26, 0.36, lam('#facc15'), false, 0.03); b.position.set(1.6 + x, 2.12, -4.2); S.scene.add(b); return b; });
    const m = makeChar({ shirt: '#a5b4fc', hair: '#78350f', skin: '#f1c27d', expr: 'flat', spk: null }); place(S, m, -1.0, -3.6, 0); seat(m, 0.25); const T = 0.5;
    post = (lt) => { ringTxt(...proj(1.6, 2.9, -4.2).slice(0, 2), lt, 0.1, 'RING!', 60); if (lt > T + 0.4) shockLines(...proj(-1.0, 3.3, -3.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { al.position.x = 1.6 + Math.sin(lt * 70) * 0.04; al.rotation.z = Math.sin(lt * 63) * 0.06; bl.forEach((b, i) => b.rotation.z = Math.sin(lt * 60 + i) * 0.3);
      const k = ease(clamp((lt - T) / 0.4)); m.head.rotation.y = lerp(0, 0.9, k); m.setExpr(lt > T + 0.3 ? 'shock' : 'flat'); m.armR.rotation.z = lt > T + 0.4 ? 2.2 + Math.sin(lt * 10) * 0.2 : 0.1; m.armL.rotation.x = -0.3;
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.5, p), lerp(3.6, 3.3, p), lerp(5.2, 4.4, p), 0.1, 2.5, -4.0); };
  },
  // 5.3-7.8 the witness freezes on the dark street, then shouts; paperwork everywhere
  witnessShout(S) {
    nightStreet(S); const w = WIT(); place(S, w, 0.4, 1.6, 0.05); const st = box(0.75, 0.5, 0.6, lam('#ffffff'), false, 0.03); st.position.set(0, -1.3, 0.35); w.armR.add(st); const T = 0.3; addLight(S, 0.5, 4, 5, 10, 12);
    post = (lt) => { if (lt > T && lt < T + 1.4) shockLines(...proj(0.4, 3.2, 1.6).slice(0, 2), lt, '#fde047'); const [x, y] = proj(0.4, 3.4, 1.6); papers(x, y, lt, T, 2.0); };
    return (lt, d) => { if (lt < T) { w.setExpr('flat'); w.armR.rotation.x = -0.6; } else { w.setExpr('shock'); st.visible = false; w.armL.rotation.z = -2.4 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.4 + Math.sin(lt * 12 + 1) * 0.2; w.armR.rotation.x = 0; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 7)) * 0.35 * Math.exp(-(lt - T) * 1.4) : 0;
      look(lerp(1.2, 0.8, easeOut(clamp(lt / d))), 3.4, lerp(10.5, 7.8, easeOut(clamp(lt / 0.8))), 0.4, 3.6, 0, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  // 7.8-10.0 tracking: commuters with headlamps march to work under the moon
  commuteTrack(S) {
    nightStreet(S, { moonAt: [14, 13, -58, 5] }); const cs = [0, 1, 2, 3, 4].map(i => { const c = commuter(i + 1, { expr: i % 2 ? 'flat' : 'worried' }); c.lampL = headlamp(c); place(S, c, -8 + i * 2.6, 1.3 + (i % 2) * 0.9, Math.PI / 2); return c; });
    post = (lt) => { cs.forEach(c => beam(ptOf(c.head, 0, 0.95, 0.6), ptOf(c.head, 0, -1.5, 5), 70, 0.3)); };
    return (lt, d) => { cs.forEach((c, i) => { c.g.position.x = -8 + i * 2.6 + lt * 1.6; c.walk(lt + i * 0.37, 0.42); c.armL.rotation.x = 0; c.head.rotation.x = 0.1; });
      const x = lerp(-3.5, 1.0, ease(clamp(lt / d))); look(x - 1.5, 4.2, 13.5, x + 1.5, 4.0, 0); };
  },
  // 10.0-11.4 the bus stop: a man in pyjamas sleeps standing up, another checks his watch
  busWait(S) {
    nightStreet(S, { moonAt: [-10, 14, -58, 5] }); busStop(S, 0, 1.0); const pj = place(S, pajamaGuy(), -1.4, 1.5, 0.15); const c2 = place(S, commuter(2, { expr: 'worried' }), 1.4, 1.4, -0.1); const c3 = place(S, commuter(5), 3.6, 2.6, -0.6);
    post = (lt) => { const [x, y] = proj(-1.0, 4.0, 1.5); zzz(x, y, lt, 0.1); };
    return (lt, d) => { pj.head.rotation.z = 0.25 + Math.sin(lt * 1.4) * 0.12; pj.head.rotation.x = 0.2; pj.g.rotation.z = Math.sin(lt * 1.4) * 0.04; c2.armR.rotation.x = -1.5; c2.armR.rotation.z = 0.5; c2.head.rotation.x = 0.35 + Math.sin(lt * 2) * 0.05; c2.head.rotation.y = -0.3; c3.head.rotation.y = Math.sin(lt * 1.3) * 0.4;
      const p = ease(clamp(lt / d)); look(lerp(-0.6, 0.6, p), 3.9, lerp(12.5, 11.2, p), 0.2, 3.1, 1.0); };
  },
  // 11.4-14.4 close on a commuter with coffee: "Good morning? Good night? I genuinely don't know."
  workerTalk(S) {
    nightStreet(S, { moonAt: [-6, 12, -55, 5] }); busStop(S, 0, -0.4); const f = place(S, worker(), 0.2, 1.6, 0.05); addLight(S, 0.6, 3.6, 4.6, 9, 8);
    post = (lt) => { steam([[0.75, 2.2, 2.5]], lt, 0.5); if (lt > 0.4 && lt < 1.3) bubbleTxt(W / 2 + 250, 520, '☀?', lt, 0.4, { size: 60, bg: '#fde68a' }); if (lt > 1.3) bubbleTxt(W / 2 - 250, 520, '☾?', lt, 1.3, { size: 60, bg: '#c7d2fe' }); };
    return (lt, d) => { f.setExpr(lt < 1.2 ? 'confused' : (lt < 2.0 ? 'worried' : 'nervous')); f.head.rotation.y = lt < 1.2 ? 0.25 : (lt < 2.0 ? -0.25 : Math.sin(lt * 3) * 0.1); f.armR.rotation.x = -1.1 + Math.sin(lt * 2) * 0.08; f.armL.rotation.z = lt > 2.0 ? -0.5 - Math.sin(lt * 6) * 0.2 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.5, p), 3.4, lerp(6.6, 6.0, p), 0.2, 2.9, 1.6); };
  },
  // 14.4-17.6 the reporter on the dark street; behind him a man sunbathes under a flashlight
  reporterDay(S) {
    nightStreet(S, { moonAt: [12, 12, -58, 5] }); const r = reporter(-0.9, 2.4, 0.1); S.scene.add(r.g); lounger(S, 1.3, -0.6, -0.3); umbrella(S, 2.7, -1.8); const sb = sunbather(); const rg = reclined(S, sb, 1.3, -0.6, -0.3); addLight(S, 0, 4, 6, 8, 12);
    post = (lt) => { if (lt > 0.8 && lt < 1.2) star(...proj(-0.6, 4.6, 2.4).slice(0, 2), 80, 1); beam(ptOf(sb.fl.tip), ptOf(sb.head, 0, 0.5, 0.6), 50, 0.5); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.setExpr('flat'); r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; sb.armR.rotation.x = -2.2 + Math.sin(lt * 1.5) * 0.05; sb.armR.rotation.z = 0.2; sb.armL.rotation.z = -0.4;
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0.2, p), 3.8, lerp(12, 10.6, p), 0.3, 2.8, 0); };
  },
  // 17.6-18.9 close on the sunbather: flashlight on his face, sunscreen on his nose, flat stare
  sunbatherClose(S) {
    nightStreet(S, { moonAt: [-8, 12, -55, 5] }); lounger(S, 0, 0, 0); umbrella(S, 3.0, -3.0); const sb = sunbather(); reclined(S, sb, 0, 0, 0); const dab = box(0.3, 0.12, 0.08, lam('#ffffff'), false, 0.01); dab.position.set(0, 0.5, 0.62); sb.head.add(dab);
    post = (lt) => { beam(ptOf(sb.fl.tip), ptOf(sb.head, 0, 0.5, 0.6), 70, 0.55); if (lt > 0.4) tag(-0.5, 3.9, 0.6, 'SPF 50', lt, 0.4, { size: 40, bg: '#f97316', border: '#fff7ed' }); };
    return (lt, d) => { sb.armR.rotation.x = -2.2; sb.armR.rotation.z = 0.2; sb.armL.rotation.x = -0.2 + Math.sin(lt * 2) * 0.1; sb.setExpr('flat', 'shades'); sb.head.rotation.y = lt > 0.6 ? 0.15 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.6, p), lerp(5.4, 5.0, p), lerp(6.4, 5.8, p), 0, 1.7, -0.2); };
  },
  // 18.9-20.8 the farm at night: a rooster on the fence shines a flashlight at the sky
  farmWide(S) {
    farm(S); farHills(S, true); starField(S); skyMoon(S, 8, 14, -58, 5); addLight(S, 0, 6, 8, 16, 30, 0xc7d2fe); const rs = rooster(); rs.g.position.set(0.3, 1.2, -3.5); S.scene.add(rs.g); const h2 = rooster(); h2.g.position.set(-4.0, 0, -1.4); h2.g.rotation.y = 0.5; S.scene.add(h2.g);
    post = (lt) => { beam(ptOf(rs.fl.tip), ptOf(rs.fl, 0, 0, 30), 180, 0.35); beam(ptOf(h2.fl.tip), ptOf(h2.fl, 0, 0, 14), 110, 0.3); };
    return (lt, d) => { rs.aim(1.3 + Math.sin(lt * 1.5) * 0.15); rs.fl.rotation.y = Math.sin(lt * 1.2) * 0.4; h2.aim(1.1); h2.fl.rotation.y = Math.sin(lt * 2 + 1) * 0.5; rs.cluck(lt, 0.4); h2.cluck(lt + 1, 0.5);
      const p = ease(clamp(lt / d)); look(lerp(-2, 1.2, p), lerp(5, 4.0, p), lerp(13, 10, p), 0, 2.6, -3.5); };
  },
  // 20.8-23.0 close on the rooster: "Cock-a-doodle... somebody hold the flashlight!"
  roosterTalk(S) {
    farm(S); farHills(S, true); starField(S); skyMoon(S, -6, 12, -55, 5); addLight(S, 0.5, 4, 4, 12, 12); const rs = rooster({ spk: 'c' }); rs.g.position.set(0, 1.2, -3.5); S.scene.add(rs.g); const T = 1.0;
    post = (lt) => { beam(ptOf(rs.fl.tip), ptOf(rs.fl, 0, 0, 25), 160, 0.4); if (lt > T) { const [x, y] = proj(0, 4.4, -3.5); sweat(lt, 0.5, 3.6, -3.0, T); } };
    return (lt, d) => { rs.g.rotation.y = lt < T ? 0 : Math.sin(lt * 2) * 0.15; rs.head.rotation.x = lt < T ? -0.5 : Math.sin(lt * 10) * 0.12; rs.flap(lt, lt > T ? 0.8 : 0.1); rs.wings[1].rotation.z = -1.1; rs.aim(lt < T ? 1.3 : 1.0 + Math.sin(lt * 9) * 0.35); rs.fl.rotation.y = lt > T ? Math.sin(lt * 7) * 0.4 : 0;
      const p = ease(clamp(lt / d)); look(lerp(1.3, 0.9, p), lerp(3.2, 3.4, p), lerp(2.4, 1.6, p), 0, 2.9, -3.5, lt > T && lt < T + 0.3 ? 0.03 : 0, lt); };
  },
  // 23.0-24.3 low angle: a whole row of roosters sweeping flashlights across the sky
  roosterSquad(S) {
    farm(S); farHills(S, true); starField(S); skyMoon(S, 4, 16, -58, 5); addLight(S, 0, 5, 5, 14, 20); const rs = [-4.2, -2.1, 0, 2.1, 4.2].map((x, i) => { const r = rooster(); r.g.position.set(x, 1.2, -3.5); r.g.rotation.y = (i - 2) * -0.12; S.scene.add(r.g); return r; });
    post = (lt) => { rs.forEach(r => beam(ptOf(r.fl.tip), ptOf(r.fl, 0, 0, 30), 140, 0.3)); };
    return (lt, d) => { rs.forEach((r, i) => { r.aim(1.2 + Math.sin(lt * 2 + i) * 0.2); r.fl.rotation.y = Math.sin(lt * 1.8 + i * 1.3) * 0.6; r.cluck(lt + i, 0.5); r.g.position.y = 1.2 + Math.abs(Math.sin(lt * 5 + i)) * 0.05; });
      const p = ease(clamp(lt / d)); look(lerp(-1.0, 1.0, p), 1.0, lerp(8.5, 7.6, p), 0, 4.2, -3.5); };
  },
  // 24.3-26.4 the witness at the farm, flashlights in his face: "Bro, this is getting out of hand!"
  witnessStare(S) {
    farm(S); farHills(S, true); starField(S); skyMoon(S, -7, 13, -55, 5); addLight(S, 0.5, 4, 5, 12, 12); const w = WIT(); place(S, w, 0.6, 0.6, -0.15); const rs = [rooster(), rooster()]; rs[0].g.position.set(-2.2, 1.2, -3.5); rs[1].g.position.set(2.6, 1.2, -3.5); rs[0].g.rotation.y = 0.5; rs[1].g.rotation.y = -0.5; rs.forEach(r => S.scene.add(r.g)); const T = 0.3;
    post = (lt) => { rs.forEach(r => beam(ptOf(r.fl.tip), ptOf(w.head, 0, 0.5, 0.6), 60, 0.35)); dust([[0.6, 3.6, 0.6]], lt, T, 0.8); };
    return (lt, d) => { rs.forEach((r, i) => { r.aim(0.15); r.fl.rotation.y = 0; r.cluck(lt + i, 0.4); }); w.setExpr(lt < 0.5 ? 'shock' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.3 + Math.sin(lt * 7) * 0.4 : 0; w.armR.rotation.x = lt > 0.5 ? -1.0 - Math.sin(lt * 7) * 0.3 : 0; w.head.rotation.y = Math.sin(lt * 4) * 0.15; w.armL.rotation.z = -0.2;
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.9, p), 3.6, lerp(8.4, 6.8, p), 0.4, 3.1, 0, lt > T && lt < T + 0.35 ? 0.08 : 0, lt); };
  },
  // 26.4-28.6 the launch pad: a giant alarm clock strapped to a rocket, scientists hurry about
  labWide(S) {
    const L = launchPad(S); const ss = [0, 1, 2].map(i => place(S, sci(i), -2.6 + i * 2.8, 2.2 - (i % 2), Math.PI / 2 * (i % 2 ? -1 : 1)));
    return (lt, d) => { L.C.ring(lt, 0); ss.forEach((c, i) => { c.walk(lt + i * 0.4, 0.4); c.g.position.x += (i % 2 ? -1 : 1) * 0.02; c.armL.rotation.x = -0.6; });
      const p = ease(clamp(lt / d)); look(lerp(-5, 2, p), lerp(6, 5.0, p), lerp(20, 17, p), 0, 4.6, -4); };
  },
  // 28.6-30.4 low angle on the clock: a scientist on a ladder winds the giant key
  clockWind(S) {
    const L = launchPad(S); const lad = box(0.12, 4.0, 0.9, lam('#a16207'), true, 0.03); lad.position.set(3.9, 2.0, -4.6); lad.rotation.z = -0.2; S.scene.add(lad); const s = sci(1, { expr: 'smug' }); s.g.position.set(3.5, 1.9, -4.0); s.g.rotation.y = -Math.PI / 2; S.scene.add(s.g); const s2 = place(S, sci(2, { expr: 'worried' }), 2.8, -1.2, -0.5);
    post = (lt) => { if (Math.sin(lt * 8) > 0.6) tag(0, 8.6, -4, 'TICK', lt, 0, { size: 40, bg: '#111827', border: '#fde047', k: 0.8 }); };
    return (lt, d) => { L.C.key.rotation.x = lt * 4; s.armR.rotation.x = -2.0 + Math.sin(lt * 4) * 0.6; s.armL.rotation.x = -2.2; s2.head.rotation.x = -0.4; s2.armL.rotation.x = -1.0;
      const p = ease(clamp(lt / d)); look(lerp(3.0, 2.0, p), 1.2, lerp(10.5, 9.2, p), 1.2, 5.0, -4); };
  },
  // 30.4-32.7 a scientist at the console: "Three, two, one... wake up!" and slams the red button
  sciTalk(S) {
    const L = launchPad(S); const cs = console_(S, 0.6, 3.4, 0); const s = place(S, sci(1, { spk: 's', expr: 'smug' }), 0.6, 2.2, 0.15); const T = 1.6;
    post = (lt) => { const nums = ['3', '2', '1']; const i = Math.floor(lt / 0.5); if (lt < 1.5 && i < 3) bubbleTxt(W / 2 + 260, 420, nums[i], lt, i * 0.5, { size: 90, bg: '#fde047' }); if (lt > T) { bubbleTxt(W / 2, 360, 'WAKE UP!', lt, T, { size: 80, bg: '#ef4444', fg: '#fff' }); impactFlash(lt, T); } };
    return (lt, d) => { s.setExpr(lt > T ? 'angry' : 'smug'); s.armR.rotation.x = lt < T - 0.2 ? -0.5 : (lt < T ? -2.6 : -1.2); s.armL.rotation.x = -0.9; cs.btn.position.y = lt > T && lt < T + 0.2 ? 1.4 : 1.5; s.head.rotation.x = lt > T ? 0.25 : 0;
      const p = ease(clamp(lt / d)); look(lerp(1.4, 1.0, p), lerp(4.0, 3.8, p), lerp(9.6, 8.8, p), 0.5, 3.2, 2.2, lt > T && lt < T + 0.4 ? 0.06 : 0, lt); };
  },
  // 32.7-34.2 liftoff: the clock rockets up in smoke and fire, ringing
  launch(S) {
    const L = launchPad(S);
    post = (lt) => { const y = L.C.g.position.y; const [x, sy] = proj(0, y + 0.3, -4); flame(x, sy, lt, 1.2 * clamp(lt / 0.3)); smoke([[-2, 0.6, -3], [2, 0.6, -3], [0, 0.6, -1.6], [-3.4, 0.6, -4], [3.4, 0.6, -4]], lt, 1.6); ringTxt(W / 2, 330, lt, 0.2); };
    return (lt, d) => { L.C.ring(lt, 1); const y = 0.3 + 14 * easeIn(clamp((lt - 0.3) / (d - 0.3))); L.C.g.position.y = y;
      look(0.4, 3, 17, 0, lerp(4.6, y + 4, clamp(lt / d)), -4, 0.08, lt); };
  },
  // 34.2-35.4 the reporter strides after it, mic held up to the sky
  reporterFollow(S) {
    launchPad(S).C.g.visible = false; const r = reporter(3, 3, -Math.PI / 2); S.scene.add(r.g);
    post = (lt) => { const [x, y] = proj(-3, 26 + lt * 4, -30); flame(x, y + 40, lt, 0.25); smoke([[0, 0.6, -4], [-2, 0.6, -3]], lt, 1.4); };
    return (lt, d) => { const k = ease(clamp(lt / d)); r.g.position.x = lerp(3.4, 0.6, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -2.6; r.head.rotation.x = -0.4; r.setExpr('flat');
      look(lerp(4.6, 2.6, k), 1.6, 11.0, r.g.position.x - 0.6, 5.2, 0); };
  },
  // 35.4-38.8 reporter to camera, slow zoom, low drums
  reporterCam(S) {
    launchPad(S).C.g.visible = false; const r = reporter(0.2, 2.6, 0); S.scene.add(r.g); addLight(S, 0.5, 4, 7, 8, 10);
    post = (lt) => { smoke([[-3, 0.6, -4], [2.5, 0.6, -3.5]], lt, 1.2); vignette(0.25 + 0.3 * clamp(lt / 3)); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat');
      const z = lerp(11.4, 8.6, ease(clamp(lt / d))); look(0.3, 3.5, z, 0.2, 3.4, 2.6); };
  },
  // 38.8-40.2 the clock rings high in the night sky above the hills
  clockSky(S) {
    nightStreet(S, { moonAt: [-9, 22, -66, 5] }); const C = giantClock({ rocket: true, s: 1.6 }); C.g.position.set(1, 18, -30); C.g.rotation.x = 0.15; S.scene.add(C.g); addLight(S, 1, 26, -20, 30, 30, 0xfff1d6);
    post = (lt) => { const [x, y] = proj(1, 24, -30); rings(x, y, lt, 4, 'rgba(253,224,71,', 1.5); ringTxt(x, y - 330, lt, 0.1); const [fx, fy] = proj(1, 18.3, -30); flame(fx, fy, lt, 0.5); };
    return (lt, d) => { C.ring(lt, 1.2); C.g.position.y = 18 + Math.sin(lt * 2) * 0.3;
      const p = ease(clamp(lt / d)); look(lerp(-1, 0.5, p), 2.2, lerp(14, 12, p), 1, lerp(19, 21, p), -30, 0.02, lt); };
  },
  // 40.2-42.6 behind the crowd: a glow grows behind the hills and the sky warms; the witness turns around
  hillsGlow(S) {
    nightStreet(S, { moon: false }); const cr = [WIT({ spk: null }), folk(2), folk(4), commuter(3)].map((c, i) => place(S, c, [-0.4, -2.4, 1.8, 3.6][i], [2.4, 1.6, 2.0, 1.2][i], Math.PI));
    post = (lt) => { const [x, y] = proj(4, 12, -100); glowRays(x, y, 0.25 + 0.7 * clamp(lt / 2.2)); };
    return (lt, d) => { skyLerp(S, NIGHT, '#8a4f7d', lt / d); cr.forEach((c, i) => { c.g.position.y = Math.abs(Math.sin(lt * 2 + i)) * 0.03; c.head.rotation.x = -0.1; }); const w = cr[0]; if (lt > 1.4) { w.head.rotation.y = Math.PI * 0.85 * ease(clamp((lt - 1.4) / 0.3)); w.setExpr('shock'); }
      const p = ease(clamp(lt / d)); look(lerp(0.2, 0.6, p), 6.0, lerp(13.5, 12.0, p), 1.5, 7.0, -40); };
  },
  // 42.6-44.4 low angle: the sun rises over the hills, still in its sleep mask and fluffy slippers
  sunRise(S) {
    dayStreet(S); setSky(S, '#c86a6a'); S.scene.fog.far = 500; const su = makeSun({ s: 8, mask: 0, expr: 'flat', spk: null }); su.g.position.set(4, -24, -100); S.scene.add(su.g);
    post = (lt) => { const [x, y] = proj(4, su.g.position.y + 18.4, -100); glowRays(x, y, 0.7); };
    return (lt, d) => { const k = easeOut(clamp(lt / (d * 0.8))); su.g.position.y = lerp(-24, 4, k); skyLerp(S, '#c86a6a', DAWN, lt / d); su.spin(lt); su.armL.rotation.z = -0.3 - Math.sin(lt * 2) * 0.1; su.armR.rotation.z = 0.3 + Math.sin(lt * 2) * 0.1; su.maskUp(lt > d - 0.5 ? 1 : 0); su.setExpr('flat');
      look(0, 12, 20, 2, lerp(10, 16, k), -100); };
  },
  // 44.4-47.0 reveal close-up, total seriousness: "I worked twelve hours yesterday, bro."
  reveal(S) {
    dayStreet(S); setSky(S, DAWN); const su = makeSun({ s: 1.3, mask: 1, expr: 'flat' }); place(S, su, 0, 1.8, 0);
    post = (lt) => { vignette(0.35 + 0.1 * clamp(lt / 2.5)); };
    return (lt, d) => { su.spin(lt * 0.3); su.setExpr('flat'); su.armR.rotation.z = 0.3; su.armL.rotation.z = -0.3;
      const p = ease(clamp(lt / d)); look(lerp(0.3, 0.1, p), lerp(3.2, 3.1, p), lerp(13.2, 12.4, p), 0, 3.0, 1.8); };
  },
  // 47.0-48.4 hold: reporter and witness stare at it, silent, in the first light
  holdReact(S) {
    dayStreet(S); setSky(S, DAWN); const r = reporter(-1.1, 1.8, 0.15); r.spk = null; S.scene.add(r.g); const w = WIT({ expr: 'flat', spk: null }); place(S, w, 1.1, 1.8, -0.15);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); r.armR.rotation.x = -1.3; r.head.rotation.y = lt > 0.8 ? -0.5 : 0; w.head.rotation.y = lt > 0.9 ? 0.5 : 0;
      look(0, 3.3, lerp(10.8, 10.3, lt / d), 0, 3.0, 1.8); };
  },
  // 48.4-51.3 morning at last: the sun walks up to a time clock and punches in
  clockIn(S) {
    dayStreet(S); const tc = timeClock(S, 1.8, 1.0); const su = makeSun({ s: 1.0, mask: 1, expr: 'flat', spk: null }); place(S, su, -3, 1.6, Math.PI / 2); const card = box(0.5, 0.7, 0.05, lam('#ffffff'), false, 0.02); card.position.set(0, -1.3, 0.35); su.armR.add(card); const T = 1.6;
    const cs = [folk(1, { expr: 'smile' }), folk(3, { expr: 'smile' })].map((c, i) => place(S, c, [-5.2, 4.6][i], 3.0, [0.4, -0.5][i]));
    post = (lt) => { if (lt > T) { tag(1.8, 5.3, 1.0, 'CLOCKED IN 9:47', lt, T, { size: 40, bg: '#166534', border: '#86efac' }); sparkleAt([[1.8, 3.4, 1.5]], lt, 0.8); } };
    return (lt, d) => { skyLerp(S, '#ffc58f', DAY, lt / 1.2); const k = clamp(lt / 1.2); su.g.position.x = lerp(-3.2, -0.5, ease(k)); su.g.rotation.y = lerp(Math.PI / 2, 0.75, ease(clamp((lt - 0.9) / 0.4))); if (k < 1) su.walk(lt, 0.4); else { su.legL.rotation.x = su.legR.rotation.x = 0; su.armR.rotation.x = lt < T ? -1.4 : -0.6; su.armR.rotation.z = 0.25; } su.spin(lt); tc.ld.material.color.set(lt > T ? '#22c55e' : '#ef4444'); cs.forEach((c, i) => { c.armR.rotation.z = 2.4 + Math.sin(lt * 8 + i) * 0.3; });
      const p = ease(clamp(lt / d)); look(lerp(-1.0, 0.4, p), 3.8, lerp(14, 12.6, p), 0.6, 3.0, 1.2); };
  },
  // 51.3-54.2 the sun holds up a leave form to the mayor: "Great. Now I'd like to request annual leave."
  leaveForm(S) {
    dayStreet(S); const su = makeSun({ s: 1.0, mask: 1, expr: 'smug' }); place(S, su, -1.3, 1.6, 0.25); const fm = labelBox(1.3, 1.6, 0.05, ['ANNUAL', 'LEAVE', 'FORM'], '#ffffff', '#111', 70); fm.position.set(0, -1.6, 0.35); su.armR.add(fm); const m = place(S, mayor({ spk: null, expr: 'shock' }), 1.9, 1.8, -0.5);
    post = (lt) => { if (lt > 1.6) bubbleTxt(W / 2 + 230, 520, 'UNTIL MARCH', lt, 1.6, { size: 46, bg: '#fde68a' }); sweat(lt, 2.3, 3.6, 2.2, 0.8); };
    return (lt, d) => { su.spin(lt); su.setExpr(lt < 0.6 ? 'smile' : 'smug'); su.armR.rotation.x = -1.3 + Math.sin(lt * 3) * 0.08; su.armR.rotation.z = 0.5; su.armL.rotation.z = -0.4; m.setExpr(lt < 1.5 ? 'shock' : 'nervous'); m.head.rotation.y = -0.2; m.armL.rotation.x = lt > 1.5 ? -0.8 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.5, 0.2, p), 3.6, lerp(14.4, 13.0, p), 0.2, 3.0, 1.7); };
  },
  // 54.2-55.6 APPROVED. The sun pulls its mask down and sinks back behind the hills; night again
  sunSets(S) {
    dayStreet(S); S.scene.fog.far = 500; const su = makeSun({ s: 8, mask: 1, expr: 'smile', spk: null }); su.g.position.set(4, 4, -100); S.scene.add(su.g);
    post = (lt) => { if (lt < 0.8) { ctx.save(); ctx.translate(W / 2, 520); ctx.rotate(-0.18); const s = lt < 0.15 ? 1.6 - lt * 4 : 1; ctx.scale(s, s); ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 12; ctx.strokeRect(-260, -70, 520, 140); bigText('APPROVED', 0, 86, '#dc2626'); ctx.restore(); } };
    return (lt, d) => { su.spin(lt); su.maskUp(lt < 0.4 ? 1 : 0); su.setExpr('smile'); su.armR.rotation.z = 2.2 + Math.sin(lt * 9) * 0.3; const k = easeIn(clamp((lt - 0.4) / 0.9)); su.g.position.y = lerp(4, -26, k); skyLerp(S, DAY, NIGHT, (lt - 0.3) / 1.0);
      look(0, 12, 20, 2, 16, -100); };
  },
  // 55.6-58.4 dark again: OUT OF OFFICE on the hill; the reporter silently lowers his mic
  reporterLower(S) {
    nightStreet(S, { moonAt: [9, 15, -60, 5] }); const oo = labelBox(2.8, 1.3, 0.2, ['OUT OF', 'OFFICE'], '#111827', '#fbbf24', 110); oo.position.set(-1.8, 4.6, 0.4); S.scene.add(oo); const op = box(0.2, 4.0, 0.2, lam('#374151'), true, 0.02); op.position.set(-1.8, 2.0, 0.3); S.scene.add(op); addLight(S, -2, 5, 3, 6, 8, 0xfbbf24); const r = reporter(0.7, 2.2, 0.05); S.scene.add(r.g); r.spk = null; const T = 0.6;
    return (lt, d) => { const k = easeOut(clamp((lt - T) / 1.3)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > T ? lerp(0, 0.12, ease(clamp((lt - T) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.3, 0.0, p), 3.8, lerp(10.8, 9.8, p), -0.2, 3.4, 0); };
  },
  endCardShot,
};
const PLAN = [
  ['townNight', 0, { night: true }], ['signPush', 1.9, { night: true }], ['alarmBed', 3.6, { night: true, noGround: true, sky: '#000' }], ['witnessShout', 5.3, { night: true }],
  ['commuteTrack', 7.8, { night: true }], ['busWait', 10.0, { night: true }], ['workerTalk', 11.4, { night: true }], ['reporterDay', 14.4, { night: true }], ['sunbatherClose', 17.6, { night: true }],
  ['farmWide', 18.9, { night: true }], ['roosterTalk', 20.8, { night: true }], ['roosterSquad', 23.0, { night: true }], ['witnessStare', 24.3, { night: true }],
  ['labWide', 26.4, { night: true }], ['clockWind', 28.6, { night: true }], ['sciTalk', 30.4, { night: true }], ['launch', 32.7, { night: true }], ['reporterFollow', 34.2, { night: true }], ['reporterCam', 35.4, { night: true }],
  ['clockSky', 38.8, { night: true }], ['hillsGlow', 40.2, { night: true }], ['sunRise', 42.6], ['reveal', 44.4], ['holdReact', 47.0],
  ['clockIn', 48.4], ['leaveForm', 51.3], ['sunSets', 54.2], ['reporterLower', 55.6, { night: true }],
  ['endCardShot', 58.4],
];
const BLACK_AT = 58.4;
const HL = new Set(['SUN', 'REFUSES', 'RISE.', 'WHY.', 'SKIBIDI', 'PAPERWORK!', 'NINE', 'MOONLIGHT.', 'MORNING?', 'NIGHT?', "DON'T", 'KNOW.', 'NORMAL', 'ROOSTERS', 'IMPROVISE.', 'COCK-A-DOODLE...', 'FLASHLIGHT!', 'HAND!', 'GIANT', 'ALARM', 'CLOCK', 'SKY.', 'WAKE', 'UP!', 'EXPLANATION.', 'HILLS.', 'TWELVE', 'HOURS', 'BRO.', 'CLOCKED', 'IN.', 'ANNUAL', 'LEAVE.']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], f: ['COMMUTER', '#93c5fd'], c: ['ROOSTER', '#fca5a5'], s: ['SCIENTIST', '#99f6e4'], u: ['THE SUN', '#fcd34d'] };
