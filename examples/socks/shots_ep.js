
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
// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    street(S, 6); const ps = peds(S, 3, 1, -12);
    post = (lt) => { swirl(...proj(4, 9, -8).slice(0, 2), 160, lt, 0.9); [0.2, 0.6, 1.0, 1.4].forEach((t, i) => { const [x0, y0] = proj(-6 + i * 3, 3, -3.5); const [x1, y1] = proj(4, 9, -8); sockFly(x0, y0, x1, y1, lt, t, 0.8, PRODUCTS[i * 2]); }); };
    return (lt, d) => { walkPeds(ps, lt, 1.2); const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6, 4.6, p), lerp(28, 18, p), 0, lerp(4, 5.5, p), -3); };
  },
  portalPush(S) {
    street(S, 6); const line = box(8, 0.05, 0.05, lam('#e5e7eb'), false, 0); line.position.set(0, 3.6, 1.0); S.scene.add(line); const sk = makeSock({ a: '#22c55e', scale: 0.5 }); S.scene.add(sk.g); const sk2 = makeSock({ a: '#22c55e', scale: 0.5 }); sk2.g.position.set(-1.0, 1.8, 1.0); S.scene.add(sk2.g); const T = 0.9;
    post = (lt) => { if (lt > T - 0.4) swirl(...proj(1.6, 3.0, 1.0).slice(0, 2), 120 * clamp((lt - T + 0.4) / 0.3), lt, 1); };
    return (lt, d) => { const k = clamp((lt - T) / 0.4); sk.g.position.set(lerp(0.4, 1.6, k), lerp(1.8, 3.0, k), 1.0); sk.g.scale.setScalar(0.5 * (1 - k)); sk.g.rotation.z = k * 6; sk.g.visible = k < 1; sk2.g.rotation.z = Math.sin(lt * 3) * 0.1;
      const p = easeOut(clamp(lt / 1.4)); look(lerp(1, 0.5, p), 3.0, lerp(13, 7.5, p), 0.3, 2.7, 1.0); };
  },
  peopleLook(S) {
    street(S, 6); const cs = [[-2.6, 'confused', 0], [0, 'shock', 2], [2.6, 'confused', 4]].map(([x, e, i]) => { const c = folk(i, { expr: e, shoes: i % 2 ? '#3b82f6' : '#f472b6' }); c.g.position.set(x, 0, 1.6); S.scene.add(c.g); return c; });
    return (lt, d) => { cs.forEach((c, i) => { c.head.rotation.x = 0.5; c.legL.rotation.x = Math.sin(lt * 3 + i) * 0.3; }); const p = ease(clamp(lt / d)); look(lerp(0.6, -0.4, p), 2.6, lerp(9.5, 8.4, p), 0, 1.6, 1.6); };
  },
  witnessShout(S) {
    street(S, 6); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const T = 0.2;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); swirl(...proj(3.5, 4.5, -1).slice(0, 2), 110, lt, 0.8); };
    return (lt, d) => { if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.4, 3.1, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  laundryWide(S) {
    const L = laundry(S); const ss = [0, 1, 2, 3].map(i => { const s = makeSock({ a: PRODUCTS[i * 2], scale: 0.3 }); S.scene.add(s.g); return s; });
    post = (lt) => { L.ws.forEach((w, i) => { if (i % 2 === 0) swirl(...proj(w.position.x, 1.3, -3.3).slice(0, 2), 60, lt + i, 0.7); }); };
    return (lt, d) => { L.tick(lt); ss.forEach((s, i) => { const a = lt * 2 + i * 1.6; s.g.position.set(Math.cos(a) * 3, 2.8 + Math.sin(a * 1.3) * 0.8, -2 + Math.sin(a) * 1.5); s.g.rotation.set(a, a * 0.7, 0); });
      const p = ease(clamp(lt / d)); look(lerp(-3, 2, p), 4.6, lerp(8.5, 7.5, p), 0, 2.2, -3); };
  },
  grannyCU(S) {
    const L = laundry(S); const g = granny(); g.g.position.set(0, 0.1, -1.4); S.scene.add(g.g);
    return (lt, d) => { L.tick(lt); g.setExpr(lt < 2.5 ? 'shock' : 'worried'); g.armL.rotation.z = -0.6 - Math.sin(lt * 4) * 0.3; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.3, lerp(3.2, 2.7, p), 0, 3.0, -1.4); };
  },
  lintWave(S) {
    const L = laundry(S); const lb = lintBall(0.8); S.scene.add(lb);
    return (lt, d) => { L.tick(lt); lb.position.set(-1.6, 1.25, -3.25); lb.arm.rotation.z = Math.sin(lt * 10) * 0.6; lb.position.y = 1.25 + Math.abs(Math.sin(lt * 5)) * 0.05; const p = ease(clamp(lt / d)); look(lerp(-1.2, -1.5, p), 1.8, lerp(0.4, -0.6, p), -1.6, 1.3, -3.4); };
  },
  reporterLaundry(S) {
    const L = laundry(S); const r = reporter(0.4, 0.4, -0.05); S.scene.add(r.g); const ss = [0, 1].map(i => { const s = makeSock({ a: PRODUCTS[i * 3], scale: 0.3 }); S.scene.add(s.g); return s; });
    post = (lt) => { if (lt < 0.3) star(...proj(1.3, 3.1, 1.2).slice(0, 2), 70, 1); };
    return (lt, d) => { L.tick(lt); ss.forEach((s, i) => { const a = lt * 2 + i * 3; s.g.position.set(Math.cos(a) * 3, 3.2 + Math.sin(a) * 0.5, -2.5); s.g.rotation.set(a, a, 0); }); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 3.6, lerp(8.0, 6.6, p), 0.3, 3.0, 0.4); };
  },
  lintTrailShot(S) {
    street(S, 6); lintTrail(S, Array.from({ length: 16 }, (_, i) => [-10 + i * 1.3, 1.4 + Math.sin(i * 0.8) * 0.4])); const dt = detective({ spk: null }); dt.g.rotation.y = Math.PI / 2; S.scene.add(dt.g);
    return (lt, d) => { const k = clamp(lt / d); dt.g.position.set(lerp(-6, 0, k), 0, 1.4); dt.walk(lt * 0.6, 0.25); dt.g.rotation.x = 0.25; dt.armR.rotation.x = -1.2; look(dt.g.position.x + 1.5, 3.4, 10, dt.g.position.x + 0.5, 1.6, 1.4); };
  },
  detectiveCU(S) {
    street(S, 6); lintTrail(S, Array.from({ length: 6 }, (_, i) => [-1 + i * 1.3, 2.2])); const dt = detective(); dt.g.position.set(0, 0, 1.4); dt.g.rotation.y = 0.2; S.scene.add(dt.g);
    return (lt, d) => { dt.armR.rotation.x = -1.1; dt.armR.rotation.z = 0.5; dt.setExpr('smug'); const p = ease(clamp(lt / d)); look(lerp(0.8, 0.4, p), 3.3, lerp(5.8, 5.2, p), 0, 3.0, 1.4); };
  },
  trailEnd(S) {
    const d0 = shopFront(S, 0, -1.5, '#c4b5fd', 'dark', { door: '#7c3aed' }); sidewalk(S); const sg = labelBox(4.5, 1.0, 0.1, ['LAUNDROMAT'], '#7c3aed', '#fff', 100); sg.position.set(0, 6.0, -1.4); S.scene.add(sg); lintTrail(S, Array.from({ length: 10 }, (_, i) => [-6 + i * 0.7, 2.0 - i * 0.3])); const dt = detective({ spk: null }); dt.g.position.set(-2.2, 0, 2.6); dt.g.rotation.y = 0.6; S.scene.add(dt.g); town(S, { rows: [[-16, 7]], minF: 1, maxF: 2, seed: 9, spacing: 9 });
    post = (lt) => { if (lt > 0.6) swirl(...proj(0, 2.0, -1.3).slice(0, 2), 90, lt, clamp(lt - 0.6)); };
    return (lt, d) => { d0.open(swing(lt, 0.5, 0.5) * 0.9); dt.setExpr(lt > 0.8 ? 'shock' : 'flat'); dt.armR.rotation.x = -1.6; const p = ease(clamp(lt / d)); look(lerp(-3, -1, p), 3.6, lerp(11, 9.5, p), -0.5, 2.6, 0); };
  },
  witnessStare(S) {
    street(S, 6); const w = WIT({ expr: 'flat', shoes: '#f472b6' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g);
    return (lt, d) => { w.setExpr(lt < 0.5 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(7.6, 6.4, p), -0.6, 3.1, 2.0); };
  },
  labWide(S) {
    const Lb = lab(S); const sc = [[-3, 0], [3.2, 1]].map(([x, i]) => { const s = scientist({ spk: null, skin: i ? '#f1c27d' : '#8d5a3b' }); s.g.position.set(x, 0.1, -1.4); s.g.rotation.y = x < 0 ? 0.6 : -0.6; S.scene.add(s.g); return s; });
    post = (lt) => { swirl(...proj(0, 2.7, -2.0).slice(0, 2), 70, lt, 0.5); };
    return (lt, d) => { sc.forEach((s, i) => { s.armR.rotation.x = -1.3 + Math.sin(lt * 3 + i) * 0.2; s.head.rotation.y = Math.sin(lt + i) * 0.2; }); const p = ease(clamp(lt / d)); look(lerp(-3, 2, p), 5.0, lerp(11, 9.5, p), 0, 3.0, -3); };
  },
  scientistCU(S) {
    lab(S); const s = scientist(); s.g.position.set(-1.8, 0.1, -1.0); s.g.rotation.y = 0.3; S.scene.add(s.g); const cb = labelBox(0.9, 1.2, 0.06, ['SPIN', 'MAX'], '#fef9c3', '#111', 80); cb.position.set(0, -1.25, 0.35); cb.rotation.x = 1.3; s.armL.add(cb); s.armL.rotation.x = -0.7;
    return (lt, d) => { s.setExpr('smile'); s.armR.rotation.x = -1.6 + Math.sin(lt * 3) * 0.2; const p = ease(clamp(lt / d)); look(lerp(-1.2, -1.5, p), 3.3, lerp(2.6, 2.1, p), -1.8, 3.0, -1.0); };
  },
  portalOpen(S) {
    const Lb = lab(S); const T = 0.4; const sc = scientist({ spk: null, expr: 'shock' }); sc.g.position.set(-3.6, 0.1, -0.6); sc.g.rotation.y = 0.7; S.scene.add(sc.g);
    post = (lt) => { if (lt > T) { swirl(...proj(0, 2.7, -1.9).slice(0, 2), 120 + clamp(lt - T) * 260, lt, 1); glowRays(...proj(0, 2.7, -1.9).slice(0, 2), 0.5); } if (lt > T && lt < T + 0.15) impactFlash(lt, T); };
    return (lt, d) => { sc.armL.rotation.z = -2.2; sc.armR.rotation.z = 2.2; sc.g.rotation.x = -0.2 * clamp(lt - T); const p = ease(clamp(lt / d)); look(lerp(0, 0.5, p), 3.4, lerp(8, 5, p), 0, 2.8, -3, lt > T && lt < T + 0.6 ? 0.06 : 0, lt); };
  },
  reporterFollow(S) {
    lab(S); const r = reporter(3, 1.6, -0.5); S.scene.add(r.g);
    post = (lt) => swirl(...proj(0, 2.7, -1.9).slice(0, 2), 150, lt, 0.7);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(4.0, 1.4, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat');
      const p = ease(k); look(lerp(6.0, 3.2, p), 3.8, lerp(10.5, 9.5, p), lerp(3.0, 1.0, p), 3.2, -0.5); };
  },
  reporterCam(S) {
    lab(S); const r = reporter(0.4, 1.4, 0.0); S.scene.add(r.g);
    post = (lt) => { swirl(...proj(0, 2.7, -1.9).slice(0, 2), 120, lt, 0.4); vignette(0.25 + 0.3 * clamp(lt / 3.5)); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); const z = lerp(9.4, 6.2, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 1.4); };
  },
  sockWorldWide(S) {
    sockWorld(S); const sp = [0, 1, 2, 3, 4].map(i => { const s = makeSock({ a: PRODUCTS[i + 1], face: true, expr: 'smile', scale: 0.6 }); s.g.position.set(-4 + i * 2, 0, -2 + (i % 2)); S.scene.add(s.g); return s; }); const r = reporter(-1, 4, Math.PI); S.scene.add(r.g); const w = WIT({ expr: 'shock' }); w.g.position.set(1, 0, 4); w.g.rotation.y = Math.PI; S.scene.add(w.g);
    return (lt, d) => { sp.forEach((s, i) => s.hop(lt, i, 0.4)); r.armR.rotation.x = -1.6; const p = easeOut(clamp(lt / d)); look(lerp(0, 1, p), lerp(4, 6, p), lerp(10, 14, p), 0, 3.2, -6); };
  },
  kingCU(S) {
    sockWorld(S); const k = makeSock({ a: '#2563eb', b: '#93c5fd', face: true, expr: 'smug', crown: true, cape: true, scepter: true, spk: 'k' }); k.g.position.set(0, 0, -2); S.scene.add(k.g);
    post = (lt) => sparkleAt([[-0.6, 4.1, -1.8], [0.7, 3.8, -1.8]], lt, 0.7);
    return (lt, d) => { k.arms[1].rotation.z = 0.9 + Math.sin(lt * 2) * 0.1; k.arms[0].rotation.z = -0.6; k.g.rotation.z = Math.sin(lt) * 0.03; k.setExpr(lt > 2 ? 'smile' : 'smug'); const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 2.9, lerp(3.4, 2.8, p), 0, 2.7, -2); };
  },
  holdReact(S) {
    sockWorld(S); const r = reporter(-0.9, 1.0, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0, 1.0); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(7.2, 6.9, lt / d), 0.05, 2.9, 1.0); };
  },
  decree(S) {
    sockWorld(S); const k = makeSock({ a: '#2563eb', b: '#93c5fd', face: true, expr: 'angry', crown: true, cape: true, scepter: true, spk: 'k' }); k.g.position.set(-1.6, 0, -2); k.g.rotation.y = 0.3; S.scene.add(k.g); const sh = shoe('#dc2626'); sh.position.set(2.0, 0, -1.2); sh.rotation.y = -0.4; S.scene.add(sh);
    post = (lt) => { bigX(...proj(2.0, 0.6, -1.2).slice(0, 2), lt, 0.6); };
    return (lt, d) => { k.arms[1].rotation.z = lerp(0.6, 2.6, ease(clamp(lt / 0.5))); k.setExpr('angry'); const p = ease(clamp(lt / d)); look(lerp(0, 0.8, p), 3.4, lerp(8, 7, p), 0.2, 2.2, -1.6); };
  },
  slipperCrown(S) {
    sockWorld(S); const sl = slipper({ scale: 1.4 }); sl.position.set(0, 0, -1); S.scene.add(sl); const k = makeSock({ a: '#2563eb', b: '#93c5fd', face: true, expr: 'smile', crown: true, cape: true, spk: 'k' }); k.g.position.set(-2.4, 0, -1.6); k.g.rotation.y = 0.6; S.scene.add(k.g);
    post = (lt) => { if (lt > 0.9) sparkleAt([[0, 2.0, -0.6], [-0.6, 1.6, -0.6], [0.6, 1.7, -0.6]], lt); };
    return (lt, d) => { const kk = ease(clamp(lt / 0.9)); sl.crown.position.y = lerp(3.0, 1.0, kk); sl.crown.rotation.y = (1 - kk) * 6; k.arms[1].rotation.z = 1.6; const p = ease(clamp(lt / d)); look(lerp(1.5, 0.6, p), 2.6, lerp(6.5, 5.5, p), -0.6, 1.4, -1.2); };
  },
  slipperCU(S) {
    sockWorld(S); const sl = slipper({ scale: 1.4, expr: 'love' }); sl.position.set(0, 0, -1); S.scene.add(sl);
    post = (lt) => { sparkleAt([[0, 2.2, -0.4], [-0.8, 1.6, -0.4], [0.8, 1.7, -0.4]], lt); heartsAt(...proj(0, 2.4, -0.6).slice(0, 2), lt); };
    return (lt, d) => { sl.rotation.y = Math.sin(lt * 1.5) * 0.3; const p = ease(clamp(lt / d)); look(lerp(0.4, 0.1, p), 1.9, lerp(4.2, 3.6, p), 0, 1.0, -1); };
  },
  sockCheer(S) {
    sockWorld(S); const sp = Array.from({ length: 7 }, (_, i) => { const s = makeSock({ a: PRODUCTS[i % 8], face: true, expr: 'smile', scale: 0.55 }); s.g.position.set(-6 + i * 2, 0, -1 + (i % 2)); S.scene.add(s.g); return s; });
    post = (lt) => confettiFall(lt, 0, 40);
    return (lt, d) => { sp.forEach((s, i) => { s.hop(lt, i, 0.6); s.arms.forEach((a, j) => a.rotation.z = (j ? 1 : -1) * (2.2 + Math.sin(lt * 9 + i) * 0.3)); }); const p = ease(clamp(lt / d)); look(lerp(-3, 3, p), 3.4, 10, 0, 1.6, -1); };
  },
  reporterLower(S) {
    sockWorld(S); const r = reporter(0.2, 2.4, 0.05); S.scene.add(r.g); const sl = slipper({ scale: 1.0 }); sl.position.set(-2.4, 0, 0.6); sl.rotation.y = 0.5; S.scene.add(sl); const k = makeSock({ a: '#2563eb', b: '#93c5fd', face: true, expr: 'smile', crown: true, cape: true, scale: 0.9 }); k.g.position.set(2.6, 0, -0.4); k.g.rotation.y = -0.4; S.scene.add(k.g);
    return (lt, d) => { k.hop(lt, 0, 0.1); const kk = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, kk); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.4, lerp(10.0, 9.0, p), 0.2, 2.6, 0.6); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['portalPush', 2.0], ['peopleLook', 4.2], ['witnessShout', 5.8],
  ['laundryWide', 8.1, { noGround: true }], ['grannyCU', 11.0, { noGround: true }], ['lintWave', 13.9, { noGround: true }], ['reporterLaundry', 15.0, { noGround: true }],
  ['lintTrailShot', 17.6], ['detectiveCU', 20.3], ['trailEnd', 22.2], ['witnessStare', 24.1],
  ['labWide', 26.9, { noGround: true }], ['scientistCU', 30.3, { noGround: true }], ['portalOpen', 33.0, { noGround: true }], ['reporterFollow', 33.8, { noGround: true }], ['reporterCam', 34.4, { noGround: true }],
  ['sockWorldWide', 38.4, { noGround: true }], ['kingCU', 41.4, { noGround: true }], ['holdReact', 46.2, { noGround: true }],
  ['decree', 47.6, { noGround: true }], ['slipperCrown', 50.6, { noGround: true }], ['slipperCU', 52.4, { noGround: true }], ['sockCheer', 54.0, { noGround: true }], ['reporterLower', 55.6, { noGround: true }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['SOCK', 'PORTAL', 'WHY', 'HUZZ', 'LAUNDRY', 'PURPLE', 'LINT', 'WAVED', 'NORMAL', 'DETECTIVE', 'LIES', 'HAND', 'SCIENTISTS', 'WASHING', 'MACHINE', 'DIMENSION', 'EXPLANATION', 'KING', 'MATCHING', 'EXPECTATIONS', 'DECREE', 'SHOES', 'ILLEGAL', 'SLIPPER']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], g: ['GRANDMA', '#f9a8d4'], e: ['DETECTIVE DOUG', '#fdba74'], s: ['SCIENTIST', '#93c5fd'], k: ['SOCK KING', '#93c5fd'] };
