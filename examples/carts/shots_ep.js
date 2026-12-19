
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
// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    street(S, 5); const cs = [0, 1, 2].map(i => { const c = makeCart({ num: [7, 3, 12][i], handle: ['#dc2626', '#2563eb', '#16a34a'][i], stripe: ['#dc2626', '#2563eb', '#16a34a'][i] }); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); return c; }); const ps = peds(S, 2, 1, -6);
    post = (lt) => { speedLines(lt, 0.4); };
    return (lt, d) => { cs.forEach((c, i) => { c.g.position.set(-11 + lt * (10 + i * 1.5) - i * 2.5, Math.abs(Math.sin(lt * 20 + i)) * 0.05, 5.5 + i * 1.3); c.roll(lt, 3); }); ps.forEach(({ c }, i) => { c.setExpr('shock'); c.g.position.y = Math.max(0, Math.sin(clamp(lt - 0.6 - i * 0.3) * Math.PI)) * 0.8; c.armL.rotation.z = -2.4; c.armR.rotation.z = 2.4; });
      const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6, 4.4, p), lerp(26, 17, p), 0, 2.2, 4); };
  },
  cartPush(S) {
    street(S, 5); const c = makeCart({ num: 7, face: true, expr: 'smug', wobble: true, stripe: '#dc2626' }); c.g.position.set(0, 0, 5.0); c.g.rotation.y = 0.3; S.scene.add(c.g);
    post = (lt) => exhaust([[0, 1.0, 3.6]], lt, 0.8);
    return (lt, d) => { c.roll(lt, 0.4); c.g.position.x = Math.sin(lt * 18) * 0.05; c.g.rotation.x = Math.sin(lt * 14) * 0.02; c.setExpr(lt > 1.2 ? 'angry' : 'smug');
      const p = easeOut(clamp(lt / 1.4)); look(lerp(3, 1.4, p), lerp(3.5, 2.2, p), lerp(18, 10, p), 0, 1.5, 5); };
  },
  peopleLook(S) {
    street(S, 5); const cs = [[-2.6, 'shock', 0], [0, 'confused', 2], [2.6, 'shock', 4]].map(([x, e, i]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 1.4); S.scene.add(c.g); return c; });
    return (lt, d) => { const a = -1.2 + (lt % 0.9) / 0.9 * 2.4; cs.forEach((c, i) => { c.head.rotation.y = a; c.armL.rotation.z = -0.4; }); const p = ease(clamp(lt / d)); look(lerp(0.6, -0.4, p), 3.4, lerp(10.5, 9.2, p), 0, 2.9, 1.4); };
  },
  witnessShout(S) {
    street(S, 5); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const c = makeCart({ num: 3, handle: '#2563eb', stripe: '#2563eb' }); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); const T = 0.4;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { c.g.position.set(-12 + lt * 14, 0, 5.4); c.roll(lt, 3); if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.4, 3.0, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  bikeRace(S) {
    street(S, 5); const B = bike(S); B.g.rotation.y = Math.PI / 2; const y = cyclist({ spk: null }); seat(y, 0.25); y.g.rotation.y = Math.PI / 2; S.scene.add(y.g); const c = makeCart({ num: 7, face: true, expr: 'smug', wobble: true, stripe: '#dc2626' }); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g);
    post = (lt) => speedLines(lt, 0.3);
    return (lt, d) => { const bx = lt * 7; B.g.position.set(bx, 0, 5.2); B.tick(lt); y.g.position.set(bx - 0.3, 0.25, 5.2); y.legL.rotation.x = -1.4 + Math.sin(lt * 14) * 0.5; y.legR.rotation.x = -1.4 - Math.sin(lt * 14) * 0.5; y.armL.rotation.x = y.armR.rotation.x = -1.4; y.setExpr(lt > 1.2 ? 'shock' : 'angry');
      c.g.position.set(bx - 4 + lt * 3.2, 0, 7.0); c.roll(lt, 3);
      look(bx + 1, 3.0, 15, bx + 1, 1.8, 6.0); };
  },
  cyclistCU(S) {
    street(S, 5); const B = bike(S); B.g.rotation.y = Math.PI / 2; B.g.position.set(0, 0, 4.2); const y = cyclist(); seat(y, 0.25); y.g.position.set(-0.3, 0.25, 4.2); y.g.rotation.y = Math.PI / 2 - 0.9; S.scene.add(y.g);
    return (lt, d) => { y.setExpr('angry'); y.armR.rotation.x = -2.6 + Math.sin(lt * 9) * 0.2; y.legL.rotation.x = y.legR.rotation.x = -1.4; const p = ease(clamp(lt / d)); look(lerp(1.6, 1.0, p), 3.4, lerp(8.4, 7.6, p), -0.2, 3.1, 4.2); };
  },
  cartPass(S) {
    street(S, 5); const c = makeCart({ num: 7, face: true, expr: 'smug', wobble: true, stripe: '#dc2626' }); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g);
    post = (lt) => { dust([[c.g.position.x - 1.5, 0.3, 5.4]], lt % 0.5, 0, 0.5); };
    return (lt, d) => { c.g.position.set(-4 + lt * 9, Math.abs(Math.sin(lt * 25)) * 0.06, 5.4); c.roll(lt, 3); c.setExpr('smile'); look(2, 2.0, 12, c.g.position.x * 0.5, 1.4, 5.4); };
  },
  reporterStreet(S) {
    street(S, 5); const r = reporter(0.4, 1.8, -0.05); S.scene.add(r.g); const c = makeCart({ num: 12, handle: '#16a34a', stripe: '#16a34a' }); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g);
    post = (lt) => { if (lt < 0.3) star(...proj(1.3, 3.1, 2.6).slice(0, 2), 70, 1); };
    return (lt, d) => { c.g.position.set(-14 + ((lt * 10) % 30), 0, 6.0); c.roll(lt, 3); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 3.6, lerp(10.0, 8.4, p), 0.3, 2.9, 1.8); };
  },
  marketWide(S) {
    market(S); const cs = [0, 1, 2].map(i => { const c = makeCart({ num: [7, 3, 12][i], handle: ['#dc2626', '#2563eb', '#16a34a'][i], stripe: ['#dc2626', '#2563eb', '#16a34a'][i], face: i === 0, wobble: i === 0 }); S.scene.add(c.g); return c; });
    post = (lt) => speedLines(lt, 0.25);
    return (lt, d) => { cs.forEach((c, i) => { const z = 6 - ((lt * (8 + i) + i * 4) % 16); c.g.position.set(-6 + i * 6, 0.1, z); c.g.rotation.y = Math.PI; c.roll(lt, 3); });
      const p = ease(clamp(lt / d)); look(lerp(-3, 3, p), 5.2, 13, 0, 1.6, -1); };
  },
  cashierCU(S) {
    market(S); const a = cashier(); a.g.position.set(0, 0.1, 2.0); S.scene.add(a.g); const mic = box(0.12, 0.5, 0.12, lam('#111'), false, 0.02); mic.position.set(0, -1.3, 0.3); a.armR.add(mic);
    return (lt, d) => { a.armR.rotation.x = -2.2; a.armL.rotation.z = -1.2 - Math.sin(lt * 8) * 0.4; a.setExpr('smile'); a.g.position.y = 0.1 + Math.abs(Math.sin(lt * 6)) * 0.08; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.3, lerp(6.0, 5.4, p), 0, 3.1, 2.0); };
  },
  chicane(S) {
    market(S); const c = makeCart({ num: 7, face: true, expr: 'angry', wobble: true, stripe: '#dc2626' }); S.scene.add(c.g); const boxes = Array.from({ length: 6 }, (_, i) => { const b = box(0.55, 0.8, 0.4, lam(PRODUCTS[i])); S.scene.add(b); return b; });
    post = (lt) => { dust([[c.g.position.x, 0.4, c.g.position.z]], lt % 0.6, 0, 0.6); };
    return (lt, d) => { const k = clamp(lt / d); const a = lerp(0, Math.PI, ease(k)); c.g.position.set(Math.cos(a) * 3 - 3, 0.1, 4 - Math.sin(a) * 3); c.g.rotation.y = Math.PI / 2 + a + 0.4; c.g.rotation.z = -0.15; c.roll(lt, 3);
      boxes.forEach((b, i) => { const t = Math.max(0, lt - 0.6); b.position.set(-3 + (i - 2.5) * 0.4 + t * (i - 2.5) * 2, 1.5 + t * 5 - t * t * 9, 1 + t * 2); b.rotation.set(t * 5 + i, t * 3, 0); b.visible = b.position.y > 0.2; });
      look(4, 4.6, 11, -3, 1.4, 2); };
  },
  witnessStare(S) {
    market(S); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0.1, 4.0); S.scene.add(w.g); const c = makeCart({ num: 3, handle: '#2563eb', stripe: '#2563eb' }); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g);
    return (lt, d) => { c.g.position.set(-10 + lt * 9, 0.1, 1.0); c.roll(lt, 3); w.setExpr(lt < 0.5 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(9.6, 8.4, p), -0.6, 3.1, 4.0); };
  },
  checkout(S) {
    checkoutSet(S); const a = cashier({ spk: null }); a.g.position.set(1.4, 0.1, 5.2); a.g.rotation.y = -0.6; S.scene.add(a.g); const cs = [0, 1].map(i => { const c = makeCart({ num: [7, 3][i], handle: ['#dc2626', '#2563eb'][i], stripe: ['#dc2626', '#2563eb'][i] }); S.scene.add(c.g); return c; });
    post = (lt) => { const [x, y] = proj(1.9, 4.2, 5.4); checkered(lt, x, y - 200, 1.1); };
    return (lt, d) => { a.armR.rotation.z = 2.6 + Math.sin(lt * 10) * 0.3; a.setExpr('smile'); cs.forEach((c, i) => { c.g.position.set(3 + i * 1.8, 0.1, -6 + ((lt * 10 + i * 5) % 18)); c.roll(lt, 3); });
      const p = ease(clamp(lt / d)); look(lerp(-2, 0, p), 4.4, 13, 1.5, 2.6, 4); };
  },
  mayorCU(S) {
    market(S); const m = mayor(); m.g.position.set(0, 0.1, 2.0); S.scene.add(m.g); const milk = box(0.5, 0.9, 0.5, lam('#f8fafc'), false, 0.03); milk.position.set(0, -1.3, 0.3); m.armR.add(milk); const lb = box(0.52, 0.3, 0.52, lam('#3b82f6'), false, 0); lb.position.set(0, -1.3, 0.3); m.armR.add(lb);
    return (lt, d) => { m.armR.rotation.x = -1.3; m.setExpr('flat'); m.head.rotation.z = Math.sin(lt * 1.5) * 0.05; const p = ease(clamp(lt / d)); look(lerp(0.7, 0.3, p), 3.6, lerp(6.8, 6.2, p), 0, 3.3, 2.0); };
  },
  milkSpin(S) {
    market(S); const m = mayor({ spk: null, expr: 'shock' }); m.g.position.set(0, 0.1, 2.0); S.scene.add(m.g); const milk = box(0.5, 0.9, 0.5, lam('#f8fafc'), false, 0.03); S.scene.add(milk); const c = makeCart({ num: 7, face: true, expr: 'smile', stripe: '#dc2626' }); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); const T = 0.35;
    post = (lt) => { if (lt > T) steam2([[milk.position.x, milk.position.y, milk.position.z]], lt, 0.4, '#ffffff'); };
    return (lt, d) => { c.g.position.set(-8 + lt * 14, 0.1, 3.6); c.roll(lt, 3); const k = Math.max(0, lt - T); milk.position.set(0.6 + k * 3, Math.max(0.3, 2.0 + k * 4 - k * k * 6), 2.6); milk.rotation.set(k * 9, k * 4, 0); m.g.rotation.y = lt > T ? Math.min(6.28, (lt - T) * 14) : 0; m.armL.rotation.z = -2.2; m.armR.rotation.z = 2.2;
      look(1.4, 3.6, 10.5, 0.4, 2.6, 2.4, lt > T && lt < T + 0.3 ? 0.06 : 0, lt); };
  },
  reporterFollow(S) {
    market(S); const r = reporter(3, 3.0, -0.5); S.scene.add(r.g);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(4.0, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat');
      const p = ease(k); look(lerp(6.0, 3.2, p), 3.8, lerp(11.5, 10.5, p), lerp(3.0, 1.0, p), 3.4, 1); };
  },
  reporterCam(S) {
    market(S); const r = reporter(0.4, 3.0, 0.0); S.scene.add(r.g); const c = makeCart({ num: 3, handle: '#2563eb', stripe: '#2563eb' }); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { c.g.position.set(-14 + ((lt * 8) % 28), 0.1, -1.0); c.roll(lt, 3); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat');
      const z = lerp(11.0, 7.8, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 3.0); };
  },
  interviewWide(S) {
    market(S); const c = makeCart({ num: 7, face: true, expr: 'flat', stripe: '#dc2626' }); c.g.position.set(0, 0.1, 0.5); S.scene.add(c.g); const mics = [-0.5, 0, 0.5].map((x, i) => { const m = box(0.1, 1.0, 0.1, lam('#111'), false, 0.02); m.position.set(x, 2.6, 2.0); m.rotation.x = 0.5; S.scene.add(m); return m; });
    const press = [0, 1, 2, 3].map(i => { const c2 = camGuy(i, { expr: 'neutral' }); c2.g.position.set(-4.5 + i * 3, 0.1, 6.0); c2.g.rotation.y = Math.PI + (i - 1.5) * 0.15; S.scene.add(c2.g); return c2; });
    post = (lt) => flashes(lt, [[-3, 3.4, 6.2], [0, 3.4, 6.2], [3, 3.4, 6.2]], 2.2);
    return (lt, d) => { const p = ease(clamp(lt / d)); look(lerp(-3, 2, p), 5.2, 14, 0, 2.0, 1); };
  },
  cartCU(S) {
    market(S); const c = makeCart({ num: 7, face: true, expr: 'flat', stripe: '#dc2626', spk: 'x' }); c.g.position.set(0, 0.1, 0.5); S.scene.add(c.g);
    post = (lt) => [0.4, 1.4].forEach(t => camFlash(lt, t));
    return (lt, d) => { c.setExpr(lt > 1.6 ? 'worried' : 'flat'); c.g.rotation.y = Math.sin(lt * 0.6) * 0.05; const p = ease(clamp(lt / d)); look(lerp(0.4, 0.1, p), 1.8, lerp(5.4, 4.8, p), 0, 1.5, 1.2); };
  },
  holdReact(S) {
    market(S); const r = reporter(-0.9, 3.0, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0.1, 3.0); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(9.2, 8.9, lt / d), 0.05, 2.9, 3.0); };
  },
  podium(S) {
    market(S); podiumBlocks(S); const cs = [[0, 1.6, 7, '#dc2626', true], [-2.6, 1.0, 3, '#2563eb', false], [2.6, 0.6, 12, '#16a34a', false]].map(([x, h, n, col, f]) => { const c = makeCart({ num: n, handle: col, stripe: col, face: f, expr: 'smile', scale: 0.8 }); c.g.position.set(x, h + 0.1, -2); S.scene.add(c.g); return c; });
    const T = trophy({ s: 0.8 }); T.g.position.set(0, 1.7, -0.5); S.scene.add(T.g);
    post = (lt) => { confettiFall(lt, 0, 50); glowRays(...proj(0, 3.2, -2).slice(0, 2), 0.4); };
    return (lt, d) => { cs.forEach((c, i) => c.g.position.y = [1.7, 1.1, 0.7][i] + Math.abs(Math.sin(lt * 5 + i)) * 0.1); const p = ease(clamp(lt / d)); look(lerp(-2, 2, p), 4.6, lerp(12, 10, p), 0, 2.6, -1.5); };
  },
  trophyOpen(S) {
    market(S); const T = trophy({ s: 1.4 }); T.g.position.set(0, 0.1, 0); S.scene.add(T.g); const T0 = 0.6;
    post = (lt) => { if (lt > T0 + 0.3) { const [x, y] = proj(0, 3.4, 0); glowRays(x, y, 0.6); star(x, y, 80 * Math.abs(Math.sin(lt * 4)) + 30, 1); } };
    return (lt, d) => { const k = ease(clamp((lt - T0) / 0.5)); T.lidG.rotation.x = -k * 1.9; T.coin.visible = lt > T0 + 0.2; T.coin.position.y = 2.2 + k * 0.6; T.coin.rotation.z = lt * 3; const p = ease(clamp(lt / d)); look(lerp(1.4, 0.6, p), lerp(4.6, 5.0, p), lerp(9, 7.8, p), 0, 2.8, 0); };
  },
  coinCU(S) {
    market(S); const c = makeCart({ num: 7, face: true, expr: 'love', stripe: '#dc2626', spk: 'x' }); c.g.position.set(0, 0.1, 0.5); S.scene.add(c.g); const coin = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.06, 16), lam('#fde047', { emissive: '#6b5300' }), 0.02); coin.rotation.x = Math.PI / 2; S.scene.add(coin);
    post = (lt) => { sparkleAt([[0, 2.6, 1.8]], lt, 1.0); heartsAt(...proj(0, 2.4, 1.2).slice(0, 2), lt); };
    return (lt, d) => { coin.position.set(0, 2.4 + Math.sin(lt * 3) * 0.1, 1.9); coin.rotation.y = lt * 4; c.setExpr('love'); const p = ease(clamp(lt / d)); look(lerp(0.4, 0.1, p), 2.2, lerp(5.6, 5.0, p), 0, 1.9, 1.0); };
  },
  cartReturn(S) {
    street(S, 5); const corral = new THREE.Group(); [[-1.2], [1.2]].forEach(([x]) => { const r = box(0.12, 1.2, 4.0, lam('#9ca3af'), true, 0.03); r.position.set(x, 0.9, 0); corral.add(r); }); const sg = labelBox(2.2, 0.8, 0.08, ['RETURN', 'CARTS'], '#1d4ed8', '#fff', 70); sg.position.set(0, 2.2, -2.0); corral.add(sg); corral.position.set(3, 0, 4.6); S.scene.add(corral);
    const c = makeCart({ num: 7, face: true, expr: 'smile', stripe: '#dc2626' }); S.scene.add(c.g); const coin = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 14), lam('#fde047', { emissive: '#6b5300' }), 0.02); coin.position.set(0, 2.1, 0); coin.rotation.x = Math.PI / 2; c.g.add(coin);
    post = (lt) => { if (lt > 1.4) heartsAt(...proj(3, 3.0, 4.6).slice(0, 2), lt); };
    return (lt, d) => { const k = clamp(lt / 1.4); c.g.position.set(lerp(-5, 3, k), 0, lerp(7, 4.8, k)); c.g.rotation.y = lerp(1.2, 0, k) + Math.PI; c.roll(lt, k < 1 ? 1 : 0); c.setExpr(k >= 1 ? 'love' : 'smile');
      const p = ease(clamp(lt / d)); look(lerp(-2, 0, p), 4.0, lerp(13, 11, p), 1.5, 1.6, 4.6); };
  },
  reporterLower(S) {
    street(S, 5); const r = reporter(0.2, 2.4, 0.05); S.scene.add(r.g); const c = makeCart({ num: 7, face: true, expr: 'love', stripe: '#dc2626' }); c.g.position.set(-2.6, 0, 1.0); c.g.rotation.y = 0.6; S.scene.add(c.g);
    post = (lt) => heartsAt(...proj(-2.6, 2.6, 1.6).slice(0, 2), lt);
    return (lt, d) => { const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.4, lerp(10.0, 9.0, p), -0.4, 2.6, 1.2); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['cartPush', 2.0], ['peopleLook', 4.2], ['witnessShout', 6.0],
  ['bikeRace', 8.1], ['cyclistCU', 11.5], ['cartPass', 13.9], ['reporterStreet', 14.5],
  ['marketWide', 17.2, { noGround: true }], ['cashierCU', 20.0, { noGround: true }], ['chicane', 23.0, { noGround: true }], ['witnessStare', 24.1, { noGround: true }],
  ['checkout', 26.9, { noGround: true }], ['mayorCU', 30.0, { noGround: true }], ['milkSpin', 31.8, { noGround: true }], ['reporterFollow', 33.4, { noGround: true }], ['reporterCam', 34.2, { noGround: true }],
  ['interviewWide', 38.4, { noGround: true }], ['cartCU', 41.4, { noGround: true }], ['holdReact', 45.8, { noGround: true }],
  ['podium', 47.3, { noGround: true }], ['trophyOpen', 49.9, { noGround: true }], ['coinCU', 51.5, { noGround: true }], ['cartReturn', 53.6], ['reporterLower', 55.5],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['SHOPPING', 'CARTS', 'ATHLETES', 'WHY', 'CERTIFIED', 'BRUH', 'CYCLIST', 'SPONSORED', 'WOBBLY', 'NORMAL', 'SUPERMARKET', 'RACETRACK', 'CEREAL', 'CHICANE', 'HAND', 'CHECKERED', 'FLAG', 'MILK', 'EXPLANATION', 'CHAMPION', 'RETURN', 'TROPHY', 'COIN', 'RICH']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], y: ['PRO CYCLIST', '#fde047'], a: ['CASHIER', '#86efac'], m: ['MAYOR', '#fca5a5'], x: ['CHAMPION CART #7', '#fca5a5'] };
