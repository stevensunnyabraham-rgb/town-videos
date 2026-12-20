// ================= Episode 18: Pizza grows legs =================
// ---------- the pizza (square crust, pepperoni, tiny red sneakers) ----------
const pizzaCache = {};
function pizzaFace(expr = 'flat', open = false) {
  const key = expr + '|' + open; if (pizzaCache[key]) return pizzaCache[key];
  const t = canvasTex(256, 256, (g) => {
    g.fillStyle = '#c9802f'; g.fillRect(0, 0, 256, 256);
    g.fillStyle = '#e8a650'; g.fillRect(8, 8, 240, 240);
    g.fillStyle = '#fcd34d'; g.fillRect(24, 24, 208, 208);
    g.fillStyle = '#fbbf24'; [[40, 120, 30, 50], [190, 140, 26, 60], [110, 30, 40, 18], [70, 200, 50, 16]].forEach(([x, y, w, h]) => g.fillRect(x, y, w, h));
    g.fillStyle = '#fde68a'; [[60, 150, 20, 10], [160, 205, 26, 10], [200, 95, 12, 22]].forEach(([x, y, w, h]) => g.fillRect(x, y, w, h));
    [[50, 48, 20], [206, 46, 19], [46, 208, 19], [210, 208, 20], [128, 222, 12], [30, 128, 11], [226, 130, 11]].forEach(([x, y, r]) => { g.fillStyle = '#b91c1c'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = '#7f1d1d'; g.lineWidth = 4; g.stroke(); g.fillStyle = '#7f1d1d'; [[-6, -5], [5, 4], [6, -7]].forEach(([dx, dy]) => g.fillRect(x + dx * r / 20 - 2, y + dy * r / 20 - 2, 5, 5)); });
    g.fillStyle = '#15803d'; [[92, 230, 14, 6], [168, 26, 14, 6], [24, 80, 6, 14]].forEach(([x, y, w, h]) => g.fillRect(x, y, w, h));
    // eyes
    const ex = [86, 170], ey = 108; const shock = expr === 'shock';
    ex.forEach((x) => { g.fillStyle = '#fff'; g.fillRect(x - 20, ey - 22, 40, 44); g.strokeStyle = '#111'; g.lineWidth = 5; g.strokeRect(x - 20, ey - 22, 40, 44);
      const pw = shock ? 10 : 16; const px = expr === 'side' ? x + 6 : x; g.fillStyle = '#111'; g.fillRect(px - pw / 2, ey - (shock ? 4 : 4), pw, shock ? 10 : 18); });
    if (expr === 'flat' || expr === 'smug') { g.fillStyle = '#e8a650'; ex.forEach((x, i) => { if (expr === 'smug' && i === 1) return; g.fillRect(x - 22, ey - 24, 44, 22); g.fillStyle = '#111'; g.fillRect(x - 22, ey - 4, 44, 5); g.fillStyle = '#e8a650'; }); }
    // brows
    g.fillStyle = '#5b2e0c';
    const brow = (x, y, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillRect(-26, -7, 52, 14); g.restore(); };
    const by = { shock: 64, flat: 80, smug: 76, angry: 76, worried: 70, smile: 72, side: 76 }[expr] ?? 74;
    const br = { angry: 0.38, worried: -0.32, smug: 0, shock: 0, flat: 0, smile: -0.1, side: 0.05 }[expr] ?? 0;
    brow(ex[0], by, br); brow(ex[1], expr === 'smug' ? by - 14 : by, expr === 'smug' ? -0.25 : -br);
    // mouth
    g.fillStyle = '#5b1a0c'; g.strokeStyle = '#111'; g.lineWidth = 5;
    if (open || shock) { const w = shock ? 40 : 52, h = shock ? 40 : 26; g.fillRect(128 - w / 2, 172 - h / 2, w, h); g.strokeRect(128 - w / 2, 172 - h / 2, w, h); g.fillStyle = '#ef4444'; g.fillRect(128 - w / 4, 172 + h / 2 - 10, w / 2, 8); }
    else if (expr === 'smile') { g.beginPath(); g.moveTo(92, 164); g.quadraticCurveTo(128, 200, 164, 164); g.lineWidth = 9; g.stroke(); }
    else if (expr === 'smug') { g.beginPath(); g.moveTo(98, 176); g.quadraticCurveTo(140, 182, 166, 160); g.lineWidth = 9; g.stroke(); }
    else if (expr === 'worried' || expr === 'angry') { g.beginPath(); g.moveTo(96, 182); g.quadraticCurveTo(128, 158, 160, 182); g.lineWidth = 9; g.stroke(); }
    else { g.fillStyle = '#111'; g.fillRect(100, 170, 56, 9); }
  });
  pizzaCache[key] = t; return t;
}
function makePizza(o = {}) {
  const g = new THREE.Group(); const s = o.s || 1; let expr = o.expr || 'flat', open = false;
  const crust = lam('#d58a3a'), dough = lam('#f5d0a9'), shoe = lam(o.shoe || '#ef4444');
  const legL = new THREE.Group(), legR = new THREE.Group();
  [legL, legR].forEach((L, i) => { L.position.set(i ? 0.38 : -0.38, 0.78, 0); const l = box(0.18, 0.62, 0.18, dough, true, 0.03); l.position.y = -0.3; L.add(l); const sh = box(0.36, 0.2, 0.52, shoe, true, 0.03); sh.position.set(0, -0.68, 0.08); L.add(sh); const so = box(0.38, 0.06, 0.54, lam('#ffffff'), false, 0.02); so.position.set(0, -0.78, 0.08); L.add(so); g.add(L); });
  const head = new THREE.Group(); head.position.y = 0.78; g.add(head);
  const fm = new THREE.MeshToonMaterial({ map: pizzaFace(expr), gradientMap: grad });
  const slab = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.9, 0.34), [crust, crust, crust, crust, fm, crust]); slab.castShadow = true; slab.position.y = 0.95; addOutline(slab, 0.05); head.add(slab);
  const armL = new THREE.Group(), armR = new THREE.Group();
  [armL, armR].forEach((A, i) => { A.position.set(i ? 1.0 : -1.0, 1.05, 0); const a = box(0.16, 0.6, 0.16, dough, true, 0.03); a.position.y = -0.28; A.add(a); const h = box(0.24, 0.2, 0.24, dough, true, 0.03); h.position.y = -0.62; A.add(h); A.rotation.z = i ? 0.35 : -0.35; head.add(A); });
  g.scale.setScalar(s);
  const api = { g, head, legL, legR, armL, armR, slab, spk: o.spk || null, s,
    setExpr(e) { if (e === expr) return; expr = e; fm.map = pizzaFace(expr, open); fm.needsUpdate = true; },
    setMouth(op) { if (op === open) return; open = op; fm.map = pizzaFace(expr, op); fm.needsUpdate = true; },
    run(lt, amp = 1.1, sp = 18) { const k = Math.sin(lt * sp); legL.rotation.x = k * amp; legR.rotation.x = -k * amp; armL.rotation.x = -k * amp; armR.rotation.x = k * amp; head.position.y = 0.78 + Math.abs(Math.cos(lt * sp)) * 0.18; head.rotation.x = 0.12; },
    walk(lt, amp = 0.5) { const k = Math.sin(lt * 9); legL.rotation.x = k * amp; legR.rotation.x = -k * amp; armL.rotation.x = -k * amp * 0.6; armR.rotation.x = k * amp * 0.6; head.position.y = 0.78 + Math.abs(Math.cos(lt * 9)) * 0.06; },
    stand() { legL.rotation.x = legR.rotation.x = 0; head.position.y = 0.78; head.rotation.x = 0; },
  };
  if (api.spk) CHARS.push(api);
  return api;
}
function leader(o = {}) { return makePizza({ s: 1.25, spk: 'p', expr: 'flat', ...o }); }
function tinyMic(arm) { const g = new THREE.Group(); const h = box(0.07, 0.3, 0.07, lam('#facc15'), false, 0.02); g.add(h); const b = box(0.16, 0.16, 0.16, lam('#1f2937'), false, 0.02); b.position.y = 0.2; g.add(b); g.position.set(0, -0.72, 0.1); arm.add(g); return g; }
// ---------- pepperoni runners ----------
function makePep(o = {}) {
  const g = new THREE.Group(); const m = lam('#b91c1c');
  const legs = [-1, 1].map(sd => { const L = new THREE.Group(); L.position.set(sd * 0.12, 0.3, 0); const l = box(0.06, 0.26, 0.06, lam('#f5d0a9'), false, 0.015); l.position.y = -0.13; L.add(l); const sh = box(0.12, 0.07, 0.17, lam('#ef4444'), false, 0.015); sh.position.set(0, -0.28, 0.03); L.add(sh); g.add(L); return L; });
  const d = mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.1, 14), m, 0.025); d.rotation.x = Math.PI / 2; d.position.y = 0.62; g.add(d);
  [-1, 1].forEach(sd => { const e = box(0.11, 0.13, 0.03, lam('#ffffff'), false, 0.012); e.position.set(sd * 0.1, 0.7, 0.06); g.add(e); const p = box(0.05, 0.07, 0.02, lam('#111'), false, 0); p.position.set(sd * 0.1 + 0.02, 0.69, 0.08); g.add(p); });
  [[-0.14, 0.5], [0.15, 0.52], [0.0, 0.85]].forEach(([x, y]) => { const sp = box(0.05, 0.05, 0.02, lam('#7f1d1d'), false, 0); sp.position.set(x, y, 0.06); g.add(sp); });
  g.scale.setScalar(o.s || 1);
  return { g, legs, run(lt, sp = 22) { const k = Math.sin(lt * sp); legs[0].rotation.x = k * 1.2; legs[1].rotation.x = -k * 1.2; d.position.y = 0.62 + Math.abs(Math.cos(lt * sp)) * 0.06; } };
}
// ---------- props ----------
function pizzaBox(o = {}) {
  const g = new THREE.Group(); const cm = lam('#f5f5f4');
  const base = box(2.2, 0.3, 2.2, cm, true, 0.04); base.position.y = 0.15; g.add(base);
  const lidG = new THREE.Group(); lidG.position.set(0, 0.3, -1.1); g.add(lidG);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 2.2), [cm, cm, new THREE.MeshToonMaterial({ map: labelTex(['PIZZA', 'HOT!'], '#f5f5f4', '#dc2626', 512, 512, 130), gradientMap: grad }), cm, cm, cm]); lid.position.set(0, 0.04, 1.1); addOutline(lid, 0.04); lidG.add(lid);
  g.scale.setScalar(o.s || 1); return { g, lidG };
}
function makeScooter(col = '#dc2626') {
  const g = new THREE.Group(); const bm = lam(col);
  const deck = box(2.4, 0.3, 0.8, lam('#374151')); deck.position.y = 0.6; g.add(deck);
  const body = box(1.5, 0.7, 0.9, bm); body.position.set(-0.4, 1.0, 0); g.add(body);
  const st = box(1.0, 0.22, 0.8, lam('#111827')); st.position.set(-0.45, 1.45, 0); g.add(st);
  const col1 = box(0.2, 1.7, 0.2, bm, true, 0.03); col1.position.set(1.05, 1.35, 0); col1.rotation.z = 0.25; g.add(col1);
  const hb = box(0.16, 0.16, 1.5, lam('#111827'), true, 0.03); hb.position.set(0.85, 2.2, 0); g.add(hb);
  const hl = box(0.12, 0.3, 0.4, lam('#fef9c3', { emissive: 0x887733 }), false, 0.02); hl.position.set(1.22, 1.85, 0); g.add(hl);
  const wheels = [[-0.95], [1.1]].map(([x]) => { const w = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.32, 14), lam('#111827'), 0.03); w.rotation.x = Math.PI / 2; w.position.set(x, 0.45, 0); g.add(w); const hub = box(0.22, 0.22, 0.36, lam('#9ca3af'), false, 0); hub.position.set(x, 0.45, 0); g.add(hub); return hub; });
  const bx = labelBox(1.0, 0.9, 0.95, ['PIZZA'], '#dc2626', '#ffffff', 120); bx.position.set(-1.55, 1.9, 0); bx.rotation.y = -Math.PI / 2; g.add(bx);
  
  return { g, wheels, spin(lt) { wheels.forEach(w => w.rotation.z = -lt * 20); } };
}
function rider(o = {}) { const c = driver({ shirt: '#dc2626', cap: '#dc2626', collar: '#fecaca', pants: '#1f2937', spk: 'd', expr: 'angry', ...o }); return c; }
function riderOn(sc, c) { c.g.position.set(-0.45, 0.32, 0); c.g.rotation.y = Math.PI / 2; seat(c, 0.32); c.armL.rotation.x = -1.35; c.armR.rotation.x = -1.35; sc.g.add(c.g); }
function megaphone(arm) { const g = new THREE.Group(); const c = mesh(new THREE.CylinderGeometry(0.34, 0.12, 0.8, 10, 1, true), lam('#f97316', { side: THREE.DoubleSide }), 0.03); c.rotation.x = Math.PI / 2; c.position.z = 0.4; g.add(c); const h = box(0.12, 0.3, 0.12, lam('#111'), false, 0.02); h.position.set(0, -0.2, 0.1); g.add(h); g.position.set(0, -1.2, 0.2); arm.add(g); return g; }
function makeGinger(o = {}) {
  const g = new THREE.Group(); const m = lam('#a0522d'); const ic = lam('#ffffff');
  const P = [['head', 0, 1.55, 0.8, 0.75], ['chest', 0, 0.98, 0.95, 0.38], ['belly', 0, 0.6, 0.95, 0.38], ['hips', 0, 0.26, 0.95, 0.3], ['armL', -0.78, 1.0, 0.6, 0.32], ['armR', 0.78, 1.0, 0.6, 0.32], ['legL', -0.27, -0.25, 0.4, 0.72], ['legR', 0.27, -0.25, 0.4, 0.72]];
  const pieces = P.map(([n, x, y, w, h]) => { const pg = new THREE.Group(); pg.position.set(x, y, 0); pg.x0 = x; pg.y0 = y; const b = box(w, h, 0.18, m, true, 0.03); pg.add(b); g.add(pg); pg.nm = n; return pg; });
  const hd = pieces[0]; [-0.17, 0.17].forEach(x => { const e = box(0.12, 0.12, 0.04, ic, false, 0.01); e.position.set(x, 0.08, 0.1); hd.add(e); });
  const mo = box(0.34, 0.06, 0.04, ic, false, 0.01); mo.position.set(0, -0.16, 0.1); hd.add(mo); hd.mouth = mo;
  [pieces[1], pieces[2]].forEach(p => { const b = box(0.12, 0.12, 0.04, lam('#22c55e'), false, 0.01); b.position.set(0, 0, 0.1); p.add(b); });
  [4, 5, 6, 7].forEach(i => { const z = box(0.3, 0.05, 0.04, ic, false, 0.01); z.position.set(0, i > 5 ? -0.25 : 0, 0.1); z.rotation.z = 0.3; pieces[i].add(z); });
  g.scale.setScalar(o.s || 1);
  return { g, pieces, cut(k) { pieces.forEach(p => { const dx = p.x0 * 0.6 + (p.x0 === 0 ? 0 : Math.sign(p.x0) * 0.15), dy = (p.y0 - 0.7) * 0.5; p.position.set(p.x0 + dx * k, p.y0 + dy * k, 0); p.rotation.z = (p.x0) * 0.4 * k; }); }, worry(on) { hd.mouth.rotation.z = on ? 0.5 : 0; } };
}
// ---------- 2D effects ----------
function motionDust(c, lt, back_ = -1) { const p = c.g.position; const [x, y, z] = proj(p.x + back_ * 0.8, 0.2, p.z); if (z > 1) return; ctx.save(); for (let i = 0; i < 4; i++) { const ph = (lt * 3 + i / 4) % 1; ctx.globalAlpha = 0.6 * (1 - ph); ctx.fillStyle = '#e5e7eb'; ctx.strokeStyle = '#111'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x + back_ * ph * 160 * (i % 2 ? 1 : 0.7), y - ph * 60 - i * 8, 18 + ph * 30, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function chopLines(x, y, lt, t0, n) { ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const ti = t0 + i * 0.16; if (lt < ti || lt > ti + 0.12) continue; const a = -0.6 + i * 0.4; ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * 220, y - Math.sin(a) * 220); ctx.lineTo(x + Math.cos(a) * 220, y + Math.sin(a) * 220); ctx.stroke(); } ctx.restore(); }
function counter8(x, y, lt, t0) { if (lt < t0) return; const n = Math.min(8, 1 + Math.floor((lt - t0) / 0.16)); ctx.save(); ctx.font = '900 120px Cap'; ctx.textAlign = 'center'; ctx.lineWidth = 16; ctx.strokeStyle = '#111'; ctx.fillStyle = '#fde047'; const s = 1 + 0.25 * Math.max(0, 1 - ((lt - t0) % 0.16) / 0.16); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeText(n + '/8', 0, 0); ctx.fillText(n + '/8', 0, 0); ctx.restore(); }
function run(c, lt, amp = 1.0, sp = 14) { const s = Math.sin(lt * sp); c.legL.rotation.x = s * amp; c.legR.rotation.x = -s * amp; c.armL.rotation.x = -s * amp * 1.1; c.armR.rotation.x = s * amp * 1.1; c.g.position.y = Math.abs(Math.cos(lt * sp)) * 0.18; }
function faceTo(c, x, z) { const p = c.g.position; c.g.rotation.y = Math.atan2(x - p.x, z - p.z); }
// ---------- sets ----------
function pizzeria(S, o = {}) {
  room(S, 16, 12, 7, '#fee2e2', '#7f1d1d', { light: 24, ceil: '#fff1f2' });
  const stripes = []; for (let i = 0; i < 8; i++) { const s = box(2.0, 1.2, 0.05, lam(i % 2 ? '#ffffff' : '#dc2626'), false, 0); s.position.set(-7 + i * 2, 0.8, -5.85); S.scene.add(s); stripes.push(s); }
  const ct = box(9, 1.6, 1.6, lam('#7c2d12')); ct.position.set(-1.0, 0.8, -2.2); S.scene.add(ct);
  const top = box(9.1, 0.12, 1.7, lam('#e7e5e4'), false, 0.03); top.position.set(-1.0, 1.66, -2.2); S.scene.add(top);
  const oven = box(3.6, 3.4, 2.0, lam('#9a3412')); oven.position.set(5.0, 1.7, -4.6); S.scene.add(oven);
  const mouth = box(1.8, 1.0, 0.1, lam('#f97316', { emissive: 0xc2410c }), false, 0.03); mouth.position.set(5.0, 1.6, -3.56); S.scene.add(mouth);
  const chim = box(1.0, 2.2, 1.0, lam('#7c2d12')); chim.position.set(5.0, 4.5, -4.8); S.scene.add(chim);
  const menu = labelBox(3.4, 1.8, 0.1, ['PIZZA', 'SLICE $3', 'NO REFUNDS'], '#111827', '#fde047', 70); menu.position.set(-3.2, 4.6, -5.85); S.scene.add(menu);
  const sign = labelBox(3.2, 0.9, 0.1, ['PIZZERIA'], '#dc2626', '#ffffff', 110); sign.position.set(1.4, 5.6, -5.85); S.scene.add(sign);
  const dough = mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.12, 16), lam('#fde68a'), 0.03); dough.position.set(-3.4, 1.78, -2.2); S.scene.add(dough);
  const sauce = mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.04, 16), lam('#dc2626'), 0); sauce.position.set(-3.4, 1.86, -2.2); S.scene.add(sauce);
  const jar = box(0.5, 0.7, 0.5, lam('#fef3c7'), true, 0.03); jar.position.set(2.6, 2.07, -2.4); S.scene.add(jar);
  const peel = box(0.25, 0.08, 2.6, lam('#d6a35c'), true, 0.02); peel.position.set(3.4, 1.76, -2.0); peel.rotation.y = 0.3; S.scene.add(peel);
  [[-5.5, 2.5], [-2.2, 3.2]].forEach(([x, z]) => { const t = box(1.8, 0.15, 1.8, lam('#f8fafc')); t.position.set(x, 1.5, z); S.scene.add(t); const cl = box(1.84, 0.02, 1.84, lam('#dc2626'), false, 0); cl.position.set(x, 1.59, z); S.scene.add(cl); const l = box(0.2, 1.5, 0.2, lam('#374151'), false, 0.02); l.position.set(x, 0.75, z); S.scene.add(l); });
  return { ct };
}
function stadium(S, o = {}) {
  S.scene.background.set('#7cc6ff'); S.scene.fog.color.set('#7cc6ff');
  const out = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), lam('#6b7280')); out.rotation.x = -Math.PI / 2; out.position.y = -0.02; S.scene.add(out);
  for (let i = 0; i < 12; i++) { const s = new THREE.Mesh(new THREE.PlaneGeometry(4, 30), lam(i % 2 ? '#4ade80' : '#22c55e')); s.rotation.x = -Math.PI / 2; s.position.set(-22 + i * 4, 0.0, 0); s.receiveShadow = true; S.scene.add(s); }
  const wl = lam('#ffffff'); [[0, 0.02, -15, 48, 0.25], [0, 0.02, 15, 48, 0.25], [0, 0.02, 0, 0.25, 30]].forEach(([x, y, z, w, d]) => { const l = new THREE.Mesh(new THREE.PlaneGeometry(w, d), wl); l.rotation.x = -Math.PI / 2; l.position.set(x, y + 0.01, z); S.scene.add(l); });
  [[-24, 0], [24, 0]].forEach(([x]) => { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 30), wl); l.rotation.x = -Math.PI / 2; l.position.set(x, 0.03, 0); S.scene.add(l); });
  const ring = new THREE.Mesh(new THREE.RingGeometry(4.6, 4.9, 40), wl); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; S.scene.add(ring);
  const r = rng(o.seed || 5); const CC = ['#ef4444', '#3b82f6', '#facc15', '#22c55e', '#a855f7', '#f97316', '#f8fafc', '#ec4899'];
  const crowd = [];
  const tier = (cx, cz, len, alongX, out_, i) => { const h = 1.3 * (i + 1); const b = box(alongX ? len : 2.2, h, alongX ? 2.2 : len, lam(i % 2 ? '#94a3b8' : '#cbd5e1'), false, 0); b.position.set(cx + (alongX ? 0 : out_ * i * 2.2), h / 2, cz + (alongX ? out_ * i * 2.2 : 0)); S.scene.add(b);
    const n = Math.floor(len / 2.2); for (let j = 0; j < n; j++) { if (r() < 0.25) continue; const p = box(0.8, 1.0, 0.6, lam(CC[Math.floor(r() * 8)]), false, 0); const hx = -len / 2 + 1.1 + j * 2.2 + (r() - 0.5) * 0.6; p.position.set(alongX ? cx + hx : b.position.x, h + 0.5, alongX ? b.position.z : cz + hx); S.scene.add(p); const hh = box(0.55, 0.55, 0.55, lam(['#f1c27d', '#8d5a3b', '#e0ac69', '#c68642'][Math.floor(r() * 4)]), false, 0); hh.position.set(p.position.x, h + 1.3, p.position.z); S.scene.add(hh); crowd.push([p, hh, r() * 6, h]); } };
  for (let i = 0; i < 4; i++) { tier(0, -17.5, 56 + i * 4, true, -1, i); tier(0, 17.5, 56 + i * 4, true, 1, i); tier(-27.5, 0, 34, false, -1, i); tier(27.5, 0, 34, false, 1, i); }
  [[-30, -20], [30, -20], [-30, 20], [30, 20]].forEach(([x, z]) => { const p = box(0.6, 18, 0.6, lam('#374151'), true, 0.04); p.position.set(x, 9, z); S.scene.add(p); const lb = box(4, 2, 0.6, lam('#f8fafc', { emissive: 0x999999 }), false, 0.05); lb.position.set(x, 18.5, z); lb.lookAt(0, 0, 0); S.scene.add(lb); });
  const sb = labelBox(10, 4, 0.4, ['PIZZA 1', 'TOWN 0'], '#111827', '#fde047', 90); sb.position.set(0, 13, -27); S.scene.add(sb); const sbp = box(0.6, 9, 0.6, lam('#374151'), true, 0.04); sbp.position.set(0, 6, -27.2); S.scene.add(sbp);
  return { crowd, tick(lt, a = 1) { crowd.forEach(([p, hh, ph, h]) => { const j = Math.max(0, Math.sin(lt * 6 * a + ph)) * 0.35 * a; p.position.y = h + 0.5 + j; hh.position.y = h + 1.3 + j; }); } };
}
function huntRing(S, n = 12, o = {}) { return Array.from({ length: n }, (_, i) => i).filter(i => !o.gap || Math.cos(i / n * Math.PI * 2) < 0.6).map(i => { const c = (i % 4 === 0 && o.cops !== false) ? cop({ spk: null, expr: 'angry' }) : folk(i + 1, { expr: ['angry', 'shock', 'nervous'][i % 3] }); c.a = i / n * Math.PI * 2; S.scene.add(c.g); return c; }); }
function placeRing(ring, cx, cz, rad, lt, k = 1) { ring.forEach((c, i) => { const x = cx + Math.sin(c.a) * rad, z = cz + Math.cos(c.a) * rad; c.g.position.set(x, 0, z); faceTo(c, cx, cz); if (k > 0) c.walk(lt + i * 0.3, 0.45 * k); else { c.legL.rotation.x = c.legR.rotation.x = 0; c.g.position.y = 0; } c.armL.rotation.z = -1.0; c.armR.rotation.z = 1.0; }); }
function bakeryRoom(S, o = {}) {
  room(S, 16, 12, 7, '#fde68a', '#92400e', { light: 24, ceil: '#fef3c7' });
  [-4.5, 0, 4.5].forEach(x => { const g = new THREE.Group(); g.position.set(x, 0, -5.5); for (let k = 0; k < 3; k++) { const s = box(4.0, 0.16, 0.9, lam('#7c2d12')); s.position.y = 2.0 + k * 1.3; g.add(s); for (let j = 0; j < 4; j++) { const l = loaf(['#d97706', '#b45309', '#f59e0b'][(j + k) % 3], 0.9); l.position.set(-1.45 + j * 0.95, 2.35 + k * 1.3, 0); g.add(l); } } S.scene.add(g); });
  const counter = box(8, 1.5, 1.4, lam('#b45309')); counter.position.set(0, 0.75, -2.4); S.scene.add(counter);
  if (!o.noGlass) { const glass = box(7.6, 0.6, 1.1, lam('#bae6fd'), false, 0.03); glass.position.set(0, 1.8, -2.4); S.scene.add(glass); }
  const gm = []; if (!o.noGlass) for (let j = 0; j < 5; j++) { const gg = makeGinger({ s: 0.32 }); gg.g.position.set(-3 + j * 1.5, 1.75, -2.1); gg.g.rotation.x = -0.4; S.scene.add(gg.g); gm.push(gg); }
  const sign = labelBox(4, 1.0, 0.08, ['BAKERY'], '#7c2d12', '#fde68a', 120); sign.position.set(0, 6.2, -5.85); S.scene.add(sign);
  const menu = labelBox(2.6, 1.4, 0.08, ['COOKIES', '$2 EACH'], '#fef9c3', '#7c2d12', 80); menu.position.set(-5.4, 4.6, -5.85); S.scene.add(menu);
  const b = baker({ spk: null, expr: 'smile' }); b.g.position.set(o.bx ?? 1.2, 0, -3.8); S.scene.add(b.g);
  return { baker: b, gm };
}
function bakeryFront(S) { // bakery shopfront on its own street (window with real glass)
  sidewalk(S); [[-9, 12.5], [9, 12.5], [-14, 13], [14, 12.8]].forEach(([x, z]) => tree(S, x, z, 0.8)); lamp(S, -6, 3.1); lamp(S, 7, 3.1); [[-14, -10, 1.6], [12, -14, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 20, cz, s));
  const c1 = car('#2563eb'); c1.position.set(-7, 0, 8.4); S.scene.add(c1);
  const g = new THREE.Group(); g.position.set(0, 0, -1.2); const wm = lam('#fde68a');
  [[-2.6, 3, 4.8, 6], [4.6, 3, 0.8, 6], [2.0, 5.1, 4.4, 1.8], [2.0, 0.35, 4.4, 0.7]].forEach(([x, y, w, h]) => { const b = box(w, h, 0.5, wm); b.position.set(x, y, 0); g.add(b); });
  const back_ = box(10, 6, 0.3, lam('#fef3c7'), false, 0); back_.position.set(0, 3, -6); g.add(back_);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.5, 0.06), new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.18, depthWrite: false })); glass.position.set(2.0, 2.45, 0.2); g.add(glass);
  const fr = lam('#7c2d12'); [[2.0, 4.2, 4.6, 0.15], [2.0, 0.7, 4.6, 0.15], [-0.2, 2.45, 0.15, 3.6], [4.2, 2.45, 0.15, 3.6]].forEach(([x, y, w, h]) => { const b = box(w, h, 0.3, fr, false, 0.03); b.position.set(x, y, 0.2); g.add(b); });
  const aw = box(10.4, 0.5, 1.6, lam('#dc2626')); aw.position.set(0, 4.8, 0.9); aw.rotation.x = 0.25; g.add(aw);
  const door = box(1.8, 3.2, 0.2, lam('#7c2d12')); door.position.set(-2.2, 1.6, 0.3); g.add(door);
  const sign = labelBox(4, 1.0, 0.1, ['BAKERY'], '#7c2d12', '#fde68a', 120); sign.position.set(0, 5.6, 0.4); g.add(sign);
  const fl = box(10, 0.1, 6, lam('#92400e'), false, 0); fl.position.set(0, 0.05, -3); g.add(fl);
  const pl = new THREE.PointLight(0xfff0d0, 20, 30, 1.3); pl.position.set(1.5, 4.5, -3.5); g.add(pl);
  S.scene.add(g); return g;
}
// ---------- shots ----------
const SHOTS = {
  // 0-2.0 wide street: pizzas sprint down the sidewalk, people dodge
  townWide(S) {
    street(S, 4); const ps = [0, 1, 2].map(i => { const p = makePizza({ s: 1.05, expr: ['shock', 'angry', 'flat'][i] }); p.g.rotation.y = 0.6; S.scene.add(p.g); return p; });
    const peds_ = peds(S, 3, 2, -6); const dv = driver({ spk: null, cap: '#dc2626', shirt: '#dc2626', expr: 'shock' }); dv.g.position.set(4, 0, 1.0); S.scene.add(dv.g); const pb = pizzaBox({ s: 0.5 }); pb.g.position.set(0.9, 0, 0.35); pb.g.rotation.x = -1.2; dv.armR.add(pb.g); pb.g.position.set(0, -1.2, 0.5); dv.armR.rotation.x = -1.4;
    post = (lt) => ps.forEach((p, i) => motionDust(p, lt + i * 0.2, -1));
    return (lt, d) => { ps.forEach((p, i) => { p.g.position.set(-9 + lt * (5 + i) + i * 2.6, 0, 1.6 + (i % 2) * 1.6); p.run(lt + i); });
      walkPeds(peds_, lt, 1.0); peds_.forEach(({ c }) => c.setExpr('shock')); dv.g.rotation.y = lerp(0, -1.2, ease(clamp(lt / 1.2))); dv.armL.rotation.z = -1.6 - Math.sin(lt * 10) * 0.3;
      const p = easeOut(clamp(lt / d)); look(lerp(-3, 0, p), lerp(7, 4.5, p), lerp(22, 14, p), 0, lerp(4.0, 2.4, p), 1.5); };
  },
  // 2.0-3.9 a delivery box on a doorstep: the lid pops and the pizza bolts
  boxPop(S) {
    street(S, 6); const pb = pizzaBox(); pb.g.position.set(0, 0.0, 1.4); S.scene.add(pb.g); const pz = makePizza({ s: 0.8, expr: 'flat' }); S.scene.add(pz.g);
    const mat = box(2.6, 0.06, 1.6, lam('#a16207'), false, 0.02); mat.position.set(0, 0.04, 1.4); S.scene.add(mat); const T = 0.55;
    post = (lt) => { if (lt > T && lt < T + 0.6) sparks(...proj(0, 1.2, 1.4).slice(0, 2), lt, T, 0.6); if (lt > T + 0.5) motionDust(pz, lt, -1); if (lt > T && lt < T + 0.12) impactFlash(lt, T); };
    return (lt, d) => { const k = clamp((lt - T) / 0.25); pb.lidG.rotation.x = lt < T ? -Math.abs(Math.sin(lt * 40)) * 0.08 * (lt / T) : -back(k) * 1.9; pb.g.position.y = lt < T ? Math.abs(Math.sin(lt * 30)) * 0.05 : 0;
      const j = clamp((lt - T) / 0.5); pz.g.visible = lt > T - 0.05; const runT = lt - T - 0.5;
      if (runT < 0) { pz.g.position.set(0, 0.3 + Math.sin(j * Math.PI) * 2.0, 1.4); pz.g.rotation.y = 0; pz.setExpr(j > 0.6 ? 'angry' : 'flat'); pz.legL.rotation.x = -0.8 * Math.sin(j * Math.PI); pz.legR.rotation.x = 0.8 * Math.sin(j * Math.PI); }
      else { pz.g.position.set(runT * 7, 0, 1.4 + runT * 2.0); pz.g.rotation.y = 0.6; pz.run(lt); }
      const p = easeOut(clamp(lt / d)); look(lerp(-1.8, 1.5, p), lerp(4.5, 3.0, p), lerp(13, 8.0, p), lerp(0, 1.2, p), 1.4, 1.4, lt > T && lt < T + 0.3 ? 0.06 : 0, lt); };
  },
  // 3.9-5.7 low angle: a pizza sprints straight at the camera and past
  pizzaRunLow(S) {
    street(S, 8); const pz = makePizza({ s: 0.9, expr: 'angry' }); S.scene.add(pz.g); const ps = peds(S, 3, 4, -8);
    const bg = [1, 2].map(i => { const p = makePizza({ s: 0.6, expr: 'shock' }); p.g.rotation.y = -Math.PI / 2; S.scene.add(p.g); return p; });
    post = (lt) => { speedLines(lt, 0.3); motionDust(pz, lt, 0); };
    return (lt, d) => { const z = lerp(-12, 4.6, clamp(lt / d)); pz.g.position.set(0.2, 0, z); pz.g.rotation.y = 0; pz.run(lt, 1.2, 20);
      bg.forEach((p, i) => { p.g.position.set(10 - lt * 8 - i * 4, 0, -1.0 - i); p.run(lt + i); }); walkPeds(ps, lt, 1.0); ps.forEach(({ c }) => { c.setExpr('shock'); c.head.rotation.y = 0.6; });
      look(1.6, 0.9, 9.5, 0.3, lerp(1.6, 2.4, clamp(lt / d)), lerp(-4, 2, clamp(lt / d))); };
  },
  // 5.7-8.2 witness with an empty pizza box freezes, then shouts
  witnessShout(S) {
    street(S, 5); const w = WIT(); w.g.position.set(0.4, 0, 1.6); S.scene.add(w.g); const pb = pizzaBox({ s: 0.45 }); w.armL.add(pb.g); pb.g.position.set(0.3, -1.2, 0.45); pb.lidG.rotation.x = -1.6; w.armL.rotation.x = -1.2; w.armR.rotation.x = -1.2;
    const pz = makePizza({ s: 0.7, expr: 'smug' }); pz.g.rotation.y = 0.6; S.scene.add(pz.g); const T = 0.2;
    post = (lt) => { if (lt > T && lt < T + 1.4) shockLines(...proj(0.4, 3.0, 1.6).slice(0, 2), lt, '#fde047'); motionDust(pz, lt, -1); };
    return (lt, d) => { pz.g.position.set(-6 + lt * 5, 0, -0.2); pz.run(lt);
      if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armR.rotation.x = 0; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; w.armL.rotation.x = -1.2 + Math.sin(lt * 10) * 0.15; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0; w.head.rotation.y = lt > 1.4 ? lerp(0, 0.6, clamp((lt - 1.4) / 0.4)) : 0;
      look(lerp(1.8, 1.0, easeOut(clamp(lt / d))), 3.4, lerp(11.5, 7.6, easeOut(clamp(lt / 0.9))), 0.4, 3.0, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  // 8.2-9.6 pizzeria wide: the chef turns as the pepperoni gets up
  pizzeriaWide(S) {
    const P = pizzeria(S); const c = chef({ spk: null, expr: 'neutral' }); c.g.position.set(-1.0, 0, -4.0); S.scene.add(c.g);
    const peps = [0, 1, 2, 3].map(i => { const p = makePep({ s: 0.9 }); p.g.position.set(-3.4 + (i - 1.5) * 0.35, 1.72, -2.2 + (i % 2) * 0.3); S.scene.add(p.g); return p; }); const T = 0.6;
    post = (lt) => { if (lt > T && lt < T + 0.7) sparks(...proj(-3.4, 2.4, -2.2).slice(0, 2), lt, T, 0.7); };
    return (lt, d) => { peps.forEach((p, i) => { const k = clamp((lt - T - i * 0.08) / 0.3); p.g.scale.setScalar(0.9 * lerp(0.3, 1, back(k))); if (lt > T + 0.35) { p.g.position.x = -3.4 + (i - 1.5) * 0.35 + (lt - T - 0.35) * 2.6; p.g.rotation.y = Math.PI / 2; p.run(lt + i); } });
      c.g.rotation.y = lerp(Math.PI, 0.3, ease(clamp((lt - 0.7) / 0.4))); c.setExpr(lt > 0.9 ? 'shock' : 'neutral');
      const p = ease(clamp(lt / d)); look(lerp(-3.2, -2.2, p), 3.6, lerp(5.5, 4.2, p), -2.0, 2.4, -2.6); };
  },
  // 9.6-10.9 tracking along the counter: the pepperoni sprints, the chef grabs and misses
  pepChase(S) {
    pizzeria(S); const c = chef({ spk: null, expr: 'angry' }); c.g.position.set(0, 0, -4.0); S.scene.add(c.g); c.g.rotation.y = 0.2;
    const peps = [0, 1, 2].map(i => { const p = makePep({ s: 1.0 }); p.g.rotation.y = Math.PI / 2; S.scene.add(p.g); return p; });
    post = (lt) => { const x = -3 + lt * 3.5; dust([[x - 0.5, 1.9, -2.0]], lt, 0.6, 0.5); };
    return (lt, d) => { peps.forEach((p, i) => { p.g.position.set(-3 + lt * 3.5 - i * 0.6, 1.72, -2.0 + (i % 2) * 0.35); p.run(lt + i * 0.2); p.g.position.y = 1.72 + (i === 0 && lt > 0.6 && lt < 0.95 ? Math.sin((lt - 0.6) / 0.35 * Math.PI) * 0.5 : 0); });
      const x = -3 + lt * 3.5; c.g.position.x = x - 0.4; c.walk(lt, 0.4); const sl = Math.max(0, Math.sin(lt * 5)); c.armR.rotation.x = -1.8 - sl * 0.6; c.armL.rotation.x = -1.6 + sl * 0.3; c.g.rotation.x = 0.25;
      look(x + 1.6, 3.2, 3.6, x - 0.6, 2.0, -2.2); };
  },
  // 10.9-12.8 chef close-up: come back! (a pepperoni hops over his hand)
  chefCU(S) {
    pizzeria(S); const c = chef({ spk: 'c', expr: 'angry' }); c.g.position.set(0, 0, -3.6); S.scene.add(c.g); const p = makePep({ s: 1.0 }); p.g.rotation.y = -Math.PI / 2; S.scene.add(p.g);
    post = (lt) => { sweat(lt, 0.6, 3.8, -3.2, 0.3); };
    return (lt, d) => { c.setExpr(lt < 1.0 ? 'angry' : 'worried'); c.armR.rotation.x = -1.6 + Math.sin(lt * 6) * 0.25; c.armR.rotation.z = 0.3; c.armL.rotation.z = -1.5 - Math.sin(lt * 9) * 0.4; c.head.rotation.y = Math.sin(lt * 2) * 0.15; c.g.rotation.x = 0.1;
      const k = (lt * 0.7) % 1; p.g.position.set(1.8 - k * 3.4, 1.72 + Math.max(0, Math.sin(k * Math.PI * 2)) * 0.5, -2.0); p.run(lt);
      const pp = ease(clamp(lt / d)); look(lerp(1.0, 0.6, pp), 3.2, lerp(3.6, 2.9, pp), 0.0, 2.9, -3.6); };
  },
  // 12.8-14.1 the pepperoni leaps off the counter and out of the door; the chef faceplants
  pepEscape(S) {
    pizzeria(S); const c = chef({ spk: null, expr: 'angry' }); c.g.position.set(-0.5, 0, -3.6); S.scene.add(c.g);
    const peps = [0, 1, 2, 3].map(i => { const p = makePep({ s: 1.0 }); S.scene.add(p.g); return p; }); const T = 0.55;
    post = (lt) => { if (lt > T && lt < T + 0.5) star(...proj(-0.5, 2.0, -2.2).slice(0, 2), 90 * (1 - (lt - T) / 0.5), 1); if (lt > T + 0.05 && lt < T + 0.12) impactFlash(lt, T + 0.05); };
    return (lt, d) => { peps.forEach((p, i) => { const k = clamp((lt - i * 0.12) / 0.8); p.g.position.set(lerp(0.2 + i * 0.25, 0.6 + i * 0.45, k), 1.72 * (1 - k) + Math.sin(k * Math.PI) * 1.1 + 0.1 * k, lerp(-2.0, 0.6 + i * 0.25, k)); p.g.rotation.y = 0.5; p.g.rotation.z = k < 1 ? k * 6.28 : 0; p.run(lt); if (k >= 1) { p.g.position.x = 0.6 + i * 0.45 + (lt - i * 0.12 - 0.8) * 3.5; } });
      const f = back(clamp((lt - 0.3) / 0.25)); c.g.rotation.x = f * 0.9; c.armL.rotation.x = c.armR.rotation.x = -2.6 * f; c.setExpr(lt > T ? 'shock' : 'angry');
      const pp = ease(clamp(lt / d)); look(lerp(2.0, 1.6, pp), 3.2, lerp(6.6, 5.8, pp), 0.7, 1.7, -1.0, lt > T && lt < T + 0.3 ? 0.07 : 0, lt); };
  },
  // 14.1-17.0 reporter in the pizzeria; behind him the chef still chases pepperoni in circles
  reporterPizzeria(S) {
    pizzeria(S); const r = reporter(-0.6, 2.4, 0.15); S.scene.add(r.g); const c = chef({ spk: null, expr: 'angry' }); S.scene.add(c.g);
    const peps = [0, 1].map(() => { const p = makePep({ s: 1.1 }); S.scene.add(p.g); return p; });
    post = (lt) => { if (lt > 0.1 && lt < 0.4) star(...proj(-0.4, 3.4, 2.0).slice(0, 2), 70, 1); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat');
      const a = lt * 2.4; peps.forEach((p, i) => { const aa = a + i * 0.5; p.g.position.set(1.2 + Math.cos(aa) * 1.2, 0.1, -0.8 + Math.sin(aa) * 0.9); p.g.rotation.y = -aa; p.run(lt + i); });
      const ca = a - 0.9; c.g.position.set(1.2 + Math.cos(ca) * 1.2, 0, -0.8 + Math.sin(ca) * 0.9); c.g.rotation.y = -ca; run(c, lt, 0.9, 13); c.armL.rotation.x = c.armR.rotation.x = -1.6;
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0.0, p), 3.5, lerp(11.5, 10.2, p), 0.1, 2.7, 0.0); };
  },
  // 17.0-19.4 wide street: a pizza runs ahead of a delivery scooter
  scooterWide(S) {
    street(S, 10); const pz = makePizza({ s: 1.0, expr: 'smug' }); pz.g.rotation.y = 0.6; S.scene.add(pz.g); const sc = makeScooter(); const dv = rider({ spk: null }); riderOn(sc, dv); S.scene.add(sc.g);
    const ps = peds(S, 3, 5, -10); const cars = [car('#2563eb'), car('#f59e0b')]; cars.forEach((c, i) => { c.position.set(-20 + i * 30, 0, 8.6); S.scene.add(c); });
    post = (lt) => { motionDust(pz, lt, -1); };
    return (lt, d) => { const x = -6 + lt * 7; pz.g.position.set(x + 4, 0, 5.2); pz.run(lt, 1.2, 20); sc.g.position.set(x, 0, 5.2); sc.spin(lt); sc.g.rotation.z = Math.sin(lt * 7) * 0.02; dv.armL.rotation.x = dv.armR.rotation.x = -1.35;
      cars.forEach((c, i) => c.position.x = -20 + i * 30 + lt * 2); walkPeds(ps, lt, 1.0); ps.forEach(({ c }) => c.head.rotation.y = 0.9);
      look(x + 2 + lerp(-3, 3, ease(clamp(lt / d))), 5.0, 22, x + 2.5, 2.0, 4.0); };
  },
  // 19.4-21.2 tracking the driver on the scooter: it's doing forty, on foot!
  driverCU(S) {
    street(S, 10); const sc = makeScooter(); const dv = rider(); riderOn(sc, dv); S.scene.add(sc.g); const pz = makePizza({ s: 1.0, expr: 'smug' }); pz.g.rotation.y = 0.6; S.scene.add(pz.g);
    post = (lt) => { speedLines(lt, 0.25); };
    return (lt, d) => { const x = lt * 7; sc.g.position.set(x, 0, 5.2); sc.spin(lt); sc.g.position.y = Math.abs(Math.sin(lt * 13)) * 0.04; pz.g.position.set(x + 5.5, 0, 5.4); pz.run(lt, 1.2, 20);
      dv.setExpr(lt > 0.3 ? 'angry' : 'shock'); dv.head.rotation.y = -0.9 + Math.sin(lt * 3) * 0.2; dv.armL.rotation.x = -1.35; dv.armR.rotation.x = lt > 0.4 ? -2.4 + Math.sin(lt * 9) * 0.3 : -1.35;
      look(x - 0.8, 3.6, 11.5, x + 1.0, 3.0, 5.2); };
  },
  // 21.2-22.3 low angle: the pizza laps the scooter, the scooter wobbles
  overtake(S) {
    street(S, 12); const sc = makeScooter(); const dv = rider({ spk: null, expr: 'shock' }); riderOn(sc, dv); S.scene.add(sc.g); const pz = makePizza({ s: 0.9, expr: 'smug' }); pz.g.rotation.y = -Math.PI / 2 + Math.PI; S.scene.add(pz.g);
    post = (lt) => { speedLines(lt, 0.45); motionDust(pz, lt, -1); };
    return (lt, d) => { sc.g.position.set(lt * 3, 0, 5.4); sc.spin(lt); sc.g.rotation.x = Math.sin(lt * 14) * 0.12; pz.g.position.set(-4 + lt * 10, 0, 7.0); pz.g.rotation.y = 0.6; pz.run(lt, 1.3, 24); pz.armR.rotation.z = 1.2; pz.armR.rotation.x = -0.4;
      look(lerp(5, 6, lt / d), 1.2, 14.5, lerp(1.5, 3.5, lt / d), 1.8, 4.8, 0.03, lt); };
  },
  // 22.3-24.2 witness on the sidewalk, staring in disbelief
  witnessStare(S) {
    street(S, 12); const w = WIT(); w.g.position.set(0.6, 0, 1.6); w.g.rotation.y = 0.4; S.scene.add(w.g); const sc = makeScooter(); const dv = rider({ spk: null, expr: 'shock' }); riderOn(sc, dv); S.scene.add(sc.g); const T = 0.1;
    post = (lt) => dust([[0.6, 3.2, 1.6]], lt, T, 0.8);
    return (lt, d) => { sc.g.position.set(-8 + lt * 5, 0, 5.6); sc.spin(lt); sc.g.rotation.z = -0.25; dv.g.rotation.z = 0.3;
      w.setExpr(lt < 0.3 ? 'shock' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.armR.rotation.x = lt > 0.5 ? -1.0 - Math.sin(lt * 7) * 0.3 : 0; w.head.rotation.y = lt > 0.6 ? Math.sin(lt * 5) * 0.2 : 0.3;
      const p = ease(clamp(lt / d)); look(lerp(3.4, 2.4, p), 3.4, lerp(10.5, 8.6, p), 0.4, 2.9, 1.6, lt > T && lt < T + 0.35 ? 0.08 : 0, lt); };
  },
  // 24.2-26.6 aerial stadium: the pizza runs across the pitch, the town pours in
  stadiumAerial(S) {
    const St = stadium(S); const pz = makePizza({ s: 1.8, expr: 'shock' }); S.scene.add(pz.g);
    const crowd = Array.from({ length: 14 }, (_, i) => { const c = i % 4 === 0 ? cop({ spk: null }) : folk(i, { expr: 'angry' }); c.x0 = -24 + (i % 7) * 0.8; c.z0 = -12 + i * 1.8; S.scene.add(c.g); return c; });
    return (lt, d) => { St.tick(lt); const a = lt * 0.8; pz.g.position.set(Math.cos(a) * 4 - 2, 0, Math.sin(a) * 3); pz.g.rotation.y = 0.3; pz.run(lt);
      crowd.forEach((c, i) => { c.g.position.set(c.x0 + lt * 6, 0, c.z0 * 0.8); c.g.rotation.y = Math.PI / 2; run(c, lt + i * 0.2, 0.9, 13); c.armL.rotation.z = -1.0; });
      const p = ease(clamp(lt / d)); look(lerp(-8, 4, p), lerp(34, 28, p), lerp(42, 36, p), 0, 0, 0); };
  },
  // 26.6-28.4 the ring closes in around the pizza
  ringClose(S) {
    const St = stadium(S); const pz = makePizza({ s: 1.1, expr: 'worried' }); S.scene.add(pz.g); const ring = huntRing(S, 12);
    return (lt, d) => { St.tick(lt, 1.3); const rad = lerp(9, 4.2, ease(clamp(lt / d))); placeRing(ring, 0, 0, rad, lt); pz.stand(); pz.g.rotation.y = Math.sin(lt * 4) * 0.9; pz.armL.rotation.z = -0.9; pz.armR.rotation.z = 0.9;
      const p = ease(clamp(lt / d)); look(lerp(-4, 4, p), lerp(9, 7, p), lerp(15, 13, p), 0, 1.6, 0); };
  },
  // 28.4-29.3 close-up: the trapped pizza sweats
  pizzaTrapped(S) {
    const St = stadium(S); const pz = makePizza({ s: 1.1, expr: 'worried' }); S.scene.add(pz.g); const ring = huntRing(S, 12, { gap: true }); placeRing(ring, 0, 0, 3.6, 0, 0);
    post = (lt) => { sweat(lt, 0.9, 2.9, 0.4, 0.1); sweat(lt, -0.8, 2.7, 0.4, 0.45); };
    return (lt, d) => { St.tick(lt); pz.stand(); pz.setExpr(Math.floor(lt * 3) % 2 ? 'side' : 'worried'); pz.head.rotation.y = Math.sin(lt * 7) * 0.25; pz.armL.rotation.z = -0.5; pz.armR.rotation.z = 0.5; pz.armL.rotation.x = pz.armR.rotation.x = -0.3;
      look(lerp(0.4, 0.2, lt / d), 2.4, lerp(5.6, 5.0, lt / d), 0, 2.1, 0); };
  },
  // 29.3-31.3 officer with a megaphone: surround the crust!
  copCU(S) {
    const St = stadium(S); const k = cop({ spk: 'k', expr: 'angry' }); k.g.position.set(0, 0, 4.5); k.g.rotation.y = 0.5; S.scene.add(k.g); megaphone(k.armR); k.armR.rotation.x = -1.6;
    const ring = huntRing(S, 10, { cops: false }); placeRing(ring, -1.5, -1.5, 3.8, 0, 0); const pz = makePizza({ s: 1.1, expr: 'worried' }); pz.g.position.set(-1.5, 0, -1.5); S.scene.add(pz.g);
    post = (lt) => { const [x, y] = proj(-0.4, 3.0, 3.2); ctx.save(); ctx.strokeStyle = '#fde047'; ctx.lineWidth = 10; for (let i = 0; i < 3; i++) { const r = 40 + ((lt * 300 + i * 60) % 180); ctx.globalAlpha = 1 - r / 220; ctx.beginPath(); ctx.arc(x, y, r, -2.4, -0.7); ctx.stroke(); } ctx.restore(); };
    return (lt, d) => { St.tick(lt); k.armR.rotation.x = -1.6 + Math.sin(lt * 4) * 0.08; k.armL.rotation.z = -1.0 - Math.max(0, Math.sin(lt * 6)) * 0.8; k.g.position.y = Math.abs(Math.sin(lt * 6)) * 0.05; ring.forEach((c, i) => c.armL.rotation.z = -1.2 - Math.sin(lt * 6 + i) * 0.3);
      const p = ease(clamp(lt / d)); look(lerp(2.5, 1.9, p), 3.4, lerp(10.8, 9.8, p), 0, 2.9, 4.0); };
  },
  // 31.3-32.6 reporter strides onto the pitch following the action
  reporterFollow(S) {
    const St = stadium(S); const r = reporter(4, 4, -1.2); S.scene.add(r.g); const ring = huntRing(S, 12); placeRing(ring, -1.5, -2, 3.8, 0, 0); const pz = makePizza({ s: 1.1, expr: 'worried' }); pz.g.position.set(-1.5, 0, -2); S.scene.add(pz.g);
    return (lt, d) => { St.tick(lt); const k = clamp(lt / d); r.g.position.set(lerp(6, 3, k), 0, lerp(5, 3.5, k)); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.armR.rotation.z = -0.3; r.g.rotation.y = -0.5; r.setExpr('flat'); pz.head.rotation.y = Math.sin(lt * 6) * 0.3;
      const p = ease(k); look(lerp(6.5, 4.6, p), 3.6, lerp(13, 11.5, p), lerp(4.5, 2.6, p), 2.8, 3.0); };
  },
  // 32.6-35.8 reporter to camera, slow zoom
  reporterCam(S) {
    const St = stadium(S); const r = reporter(0.3, 4.5, 0.0); S.scene.add(r.g); const ring = huntRing(S, 12); placeRing(ring, -2, -4, 3.8, 0, 0); const pz = makePizza({ s: 1.1, expr: 'worried' }); pz.g.position.set(-2, 0, -4); S.scene.add(pz.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.2));
    return (lt, d) => { St.tick(lt, 0.5); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat');
      const z = lerp(12.8, 9.4, ease(clamp(lt / d))); look(0.4, 3.4, z, 0.3, 3.1, 4.5); };
  },
  // 35.8-37.6 the pizza raises a tiny hand; a kid hands it a tiny microphone
  micAsk(S) {
    const St = stadium(S); const pz = makePizza({ s: 1.1, expr: 'flat' }); S.scene.add(pz.g); const ring = huntRing(S, 12, { gap: true }); placeRing(ring, 0, 0, 4.2, 0, 0); const kd = kid(2, { expr: 'nervous' }); S.scene.add(kd.g);
    const mic = new THREE.Group(); const mh = box(0.07, 0.3, 0.07, lam('#facc15'), false, 0.02); mic.add(mh); const mb = box(0.16, 0.16, 0.16, lam('#1f2937'), false, 0.02); mb.position.y = 0.2; mic.add(mb); S.scene.add(mic); const T = 0.9;
    post = (lt) => { if (lt > T + 0.3) sparkleAt([[-1.0, 2.2, 0.6], [-0.4, 3.2, 0.5]], lt); };
    return (lt, d) => { St.tick(lt, 0.3); pz.stand(); const up = ease(clamp((lt - 0.2) / 0.4)); pz.armR.rotation.z = lerp(0.35, 2.6, up); pz.armR.rotation.x = 0;
      const k = ease(clamp(lt / T)); kd.g.position.set(lerp(-3.4, -1.5, k), 0, lerp(-1.8, 0.6, k)); faceTo(kd, 0, 0); if (lt < T) kd.walk(lt, 0.4); else kd.legL.rotation.x = kd.legR.rotation.x = 0; kd.armR.rotation.x = -1.4;
      const g2 = clamp((lt - T) / 0.4); pz.armR.rotation.z = lt > T ? lerp(2.6, 0.2, ease(clamp((lt - T) / 0.4))) : pz.armR.rotation.z; pz.setExpr(lt > T + 0.5 ? 'smug' : 'flat'); if (lt < T) { kd.armR.updateMatrixWorld(true); const v = new THREE.Vector3(0, -1.2, 0.3); kd.armR.localToWorld(v); mic.position.copy(v); } else { const v = new THREE.Vector3(0, -0.72, 0.1); pz.armR.updateMatrixWorld(true); pz.armR.localToWorld(v); mic.position.lerp(v, g2 * 0.6 + 0.1); }
      const p = ease(clamp(lt / d)); look(lerp(-0.6, -0.3, p), 3.0, lerp(8.8, 7.8, p), -0.6, 2.2, 0); };
  },
  // 37.6-39.8 wide: the pizza on an equipment box, tiny mic, the stadium hushes, camera flashes
  pizzaPodium(S) {
    const St = stadium(S); const pd = box(1.8, 1.0, 1.4, lam('#1e3a8a')); pd.position.set(0, 0.5, 0); S.scene.add(pd); const pz = leader({ spk: null, s: 1.0 }); pz.g.position.set(0, 1.0, 0); S.scene.add(pz.g); tinyMic(pz.armR); pz.armR.rotation.x = -1.8;
    const ring = huntRing(S, 12, { gap: true }); placeRing(ring, 0, 0, 4.8, 0, 0); const cg = [0, 1].map(i => { const c = camGuy(i + 2); c.g.position.set(-1.9 + i * 3.8, 0, 3.6); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; });
    post = (lt) => { flashes(lt, [[-2.4, 3.3, 3.3], [0, 3.3, 3.3], [2.4, 3.3, 3.3], [-6, 6, -17], [5, 7, -18], [9, 5, -17]], 2.5); };
    return (lt, d) => { St.tick(lt, 0.15); pz.head.rotation.y = Math.sin(lt * 0.8) * 0.1; pz.armR.rotation.x = -1.8 + Math.sin(lt * 1.5) * 0.04;
      const p = ease(clamp(lt / d)); look(lerp(1.2, 0.6, p), lerp(5.4, 4.8, p), lerp(13, 11.5, p), 0, 2.4, 0); };
  },
  // 39.8-42.6 the reveal line, close-up on the pizza
  pizzaReveal(S) {
    const St = stadium(S); const pd = box(1.8, 1.0, 1.4, lam('#1e3a8a')); pd.position.set(0, 0.5, 0); S.scene.add(pd); const pz = leader({ s: 1.0 }); pz.g.position.set(0, 1.0, 0); S.scene.add(pz.g); tinyMic(pz.armR); pz.armR.rotation.x = -1.8; pz.armR.rotation.z = 0.15;
    post = (lt) => { vignette(0.35); if (lt > 1.6) { const [x, y] = proj(0, 3.4, 0.3); ctx.save(); ctx.font = '900 80px Cap'; ctx.textAlign = 'center'; ctx.lineWidth = 14; ctx.strokeStyle = '#111'; ctx.fillStyle = '#ef4444'; const s = back(clamp((lt - 1.6) / 0.25)); ctx.translate(x + 330, y - 140); ctx.scale(s, s); ctx.rotate(0.12); ctx.strokeText('8 PIECES?!', 0, 0); ctx.fillText('8 PIECES?!', 0, 0); ctx.restore(); } };
    return (lt, d) => { St.tick(lt, 0.05); pz.setExpr(lt > 1.4 ? 'angry' : 'flat'); pz.armL.rotation.z = -0.35 - (lt > 1.4 ? Math.max(0, Math.sin(lt * 5)) * 0.6 : 0);
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), lerp(2.9, 3.1, p), lerp(6.4, 5.2, p), 0, 2.85, 0); };
  },
  // 42.6-43.8 one-second hold: reporter and witness stare
  holdReact(S) {
    const St = stadium(S); const r = reporter(-0.95, 5.0, 0.15); S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(0.95, 0, 5.0); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => vignette(0.3);
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(11.2, 10.9, lt / d), 0.05, 2.9, 5.0); };
  },
  // 43.8-46.6 the pizza walks into the bakery
  bakeryEnter(S) {
    const B = bakeryRoom(S); const pz = leader({ spk: null, s: 1.0, expr: 'flat' }); pz.g.rotation.y = Math.PI; S.scene.add(pz.g);
    const cs = [0, 1].map(i => { const c = folk(i + 4, { expr: 'shock' }); c.g.position.set(-5 + i * 9.5, 0, 0.8); c.g.rotation.y = i ? -0.8 : 0.8; S.scene.add(c.g); return c; });
    return (lt, d) => { const k = clamp(lt / 2.2); pz.g.position.set(lerp(0.3, 0, k), 0, lerp(4.0, -0.6, k)); if (k < 1) pz.walk(lt, 0.5); else pz.stand(); B.baker.setExpr(lt > 0.8 ? 'shock' : 'smile'); B.baker.armL.rotation.z = lt > 0.8 ? -0.6 : 0; B.baker.head.rotation.x = -0.15;
      cs.forEach((c, i) => { c.g.position.x = (i ? 4.5 : -5) - (i ? 1 : -1) * ease(clamp(lt / 1.5)) * 0.8; c.head.rotation.y = i ? 0.5 : -0.5; });
      const p = ease(clamp(lt / d)); look(lerp(-2.6, -1.4, p), lerp(4.8, 4.2, p), lerp(9.5, 7.2, p), 0.4, 2.4, -1.8); };
  },
  // 46.6-50.6 order close-up at the counter (over the shoulder of the baker)
  orderCU(S) {
    const B = bakeryRoom(S, { bx: 0.0 }); B.baker.g.rotation.y = 0; const pz = leader({ s: 1.0, expr: 'flat' }); pz.g.position.set(-0.9, 0, -0.5); pz.g.rotation.y = 0.45; S.scene.add(pz.g);
    post = (lt) => { if (lt > 2.0) sweat(lt, 0.6, 3.9, -3.6, 2.0); };
    return (lt, d) => { B.baker.g.rotation.y = 0; B.baker.setExpr(lt < 1.5 ? 'smile' : 'nervous'); B.baker.head.rotation.y = Math.sin(lt * 1.3) * 0.06; pz.head.rotation.z = 0; pz.armR.rotation.z = lt > 2.0 ? -0.1 : 0.35; pz.armR.rotation.x = lt > 2.0 ? -1.7 : 0;
      const p = ease(clamp(lt / d)); look(lerp(1.6, 1.1, p), 2.9, lerp(5.6, 4.6, p), -0.3, 2.3, -1.6); };
  },
  // 50.6-52.8 the baker cuts the gingerbread man into eight pieces; the pizza nods
  gingerCut(S) {
    const B = bakeryRoom(S, { bx: 1.6, noGlass: true }); const bd = box(2.2, 0.12, 1.4, lam('#d6a35c'), true, 0.03); bd.position.set(0, 1.56, -2.2); S.scene.add(bd);
    const gm = makeGinger({ s: 0.7 }); gm.g.position.set(0, 1.68, -2.0); gm.g.rotation.x = -Math.PI / 2; S.scene.add(gm.g);
    const knife = new THREE.Group(); const bl = box(0.1, 0.06, 1.2, lam('#e5e7eb'), true, 0.02); bl.position.z = 0.6; knife.add(bl); const hd = box(0.14, 0.14, 0.45, lam('#111'), true, 0.02); hd.position.z = -0.2; knife.add(hd); S.scene.add(knife); const T = 0.3;
    const pz = leader({ spk: null, s: 1.0, expr: 'smug' }); pz.g.position.set(-1.5, 0, -0.5); pz.g.rotation.y = 0.5; S.scene.add(pz.g);
    post = (lt) => { const [x, y] = proj(0, 1.7, -2.4); chopLines(x, y, lt, T, 8); counter8(x, y - 420, lt, T); };
    return (lt, d) => { const n = clamp((lt - T) / (0.16 * 8)); gm.cut(n); gm.worry(lt > T);
      const ci = Math.floor((lt - T) / 0.16), ph = ((lt - T) % 0.16) / 0.16; knife.position.set(-0.6 + (ci % 4) * 0.4, 1.7 + (lt > T && ci < 8 ? (1 - Math.sin(ph * Math.PI)) * 0.5 : 0.8), -2.6); knife.rotation.y = ci % 2 ? 1.57 : 0;
      B.baker.armR.rotation.x = -1.2; B.baker.setExpr('nervous'); pz.head.rotation.x = Math.sin(lt * 8) * 0.06; pz.setExpr(lt > 1.4 ? 'smile' : 'smug');
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.5, p), lerp(4.6, 4.3, p), lerp(1.6, 1.1, p), -0.2, 1.7, -2.1, lt > T && lt < T + 1.3 ? 0.02 : 0, lt); };
  },
  // 52.8-54.8 the witness and the town press against the bakery window
  windowReact(S) {
    const F = bakeryFront(S); const w = WIT({ expr: 'shock' }); w.g.position.set(1.4, 0, 0.0); w.g.rotation.y = Math.PI; S.scene.add(w.g);
    const fs = [0, 1, 2].map(i => { const c = folk(i + 1, { expr: 'shock' }); c.g.position.set([3.0, -0.2, 4.4][i], 0, [0.3, 0.5, 0.6][i]); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; });
    post = (lt) => { sweat(lt, 1.6, 3.9, 0.3, 0.3); };
    return (lt, d) => { const k = back(clamp(lt / 0.35)); w.g.position.z = lerp(1.0, -0.5, k); fs.forEach((c, i) => { c.g.position.z = lerp(1.6, [0.3, 0.5, 0.6][i], back(clamp((lt - 0.15 * i) / 0.35))); c.armL.rotation.x = c.armR.rotation.x = -2.2; c.head.rotation.y = Math.sin(lt * 3 + i) * 0.15; });
      w.armL.rotation.x = w.armR.rotation.x = -2.4;
      const p = ease(clamp(lt / d)); look(lerp(1.0, 1.6, p), 3.0, lerp(-5.6, -5.0, p), 1.8, 2.8, 0.2); };
  },
  // 54.8-58.4 reporter silently lowers his mic as the pizza strolls out with a cookie box
  reporterLower(S) {
    bakeryFront(S); const r = reporter(1.1, 3.4, 0.05); S.scene.add(r.g); const pz = makePizza({ s: 1.0, expr: 'smile' }); pz.g.rotation.y = -Math.PI / 2; S.scene.add(pz.g);
    const cb = labelBox(0.9, 0.6, 0.9, ['COOKIE'], '#fef3c7', '#7c2d12', 90); pz.armR.add(cb); cb.position.set(0, -0.8, 0.3);
    return (lt, d) => { const k1 = clamp(lt / 2.0), k2 = clamp((lt - 2.4) / 1.2); pz.g.position.set(lerp(-2.2, -0.9, k1) - k2 * 3, 0, lerp(-0.6, 1.6, k1)); pz.g.rotation.y = lt < 2.4 ? 0.3 : -1.2; if (k1 < 1 || lt > 2.4) pz.walk(lt, 0.5); else pz.stand(); pz.armR.rotation.x = -0.6; pz.armR.rotation.z = 0.2; pz.armL.rotation.z = lt > 2.0 && lt < 2.6 ? -2.4 + Math.sin(lt * 14) * 0.3 : -0.35;
      const k = easeOut(clamp((lt - 0.8) / 1.3)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.8 ? lerp(0, 0.2, ease(clamp((lt - 0.8) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0.5, p), 3.4, lerp(12.6, 11.8, p), 0.2, 3.0, 1.8); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['boxPop', 2.0], ['pizzaRunLow', 3.9], ['witnessShout', 5.6],
  ['pizzeriaWide', 8.2], ['pepChase', 9.6], ['chefCU', 10.9], ['pepEscape', 12.8], ['reporterPizzeria', 14.1],
  ['scooterWide', 17.0], ['driverCU', 19.4], ['overtake', 21.2], ['witnessStare', 22.3],
  ['stadiumAerial', 24.2, { noGround: true }], ['ringClose', 26.6, { noGround: true }], ['pizzaTrapped', 28.4, { noGround: true }], ['copCU', 29.3, { noGround: true }],
  ['reporterFollow', 31.3, { noGround: true }], ['reporterCam', 32.6, { noGround: true }], ['micAsk', 35.8, { noGround: true }], ['pizzaPodium', 37.6, { noGround: true }],
  ['pizzaReveal', 39.8, { noGround: true }], ['holdReact', 42.6, { noGround: true }],
  ['bakeryEnter', 43.8], ['orderCU', 46.6], ['gingerCut', 50.6], ['windowReact', 52.8], ['reporterLower', 54.8],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['PIZZA', 'PIZZERIA', 'RUNS', 'RUN', 'AWAY', 'DELIVERY', 'WHY', 'LORE', 'BROKEN!', 'BROKEN', 'TOPPINGS', 'TOPPING', 'TOPPING!', 'NORMAL', 'DRIVER', 'FORTY', 'FORTY!', 'FOOT', 'FOOT!', 'HAND', 'HAND!', 'STADIUM', 'CRUST', 'CRUST!', 'EXPLANATION', 'MICROPHONE', 'TIRED', 'EIGHT', 'PIECES', 'ORDER', 'GINGERBREAD', 'MAN']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], c: ['CHEF', '#fecaca'], d: ['DELIVERY DRIVER', '#fca5a5'], k: ['OFFICER', '#93c5fd'], p: ['PIZZA', '#fde047'] };
