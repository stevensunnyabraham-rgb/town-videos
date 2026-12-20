
// ================= Episode 33: Hats control weather =================
function ppu(x, y, z) { const a = proj(x, y, z), b = proj(x + 1, y, z); return Math.max(4, Math.hypot(b[0] - a[0], b[1] - a[1])); }
function wCloud(sx, sy, s, col = '#f8fafc') { ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = '#111'; ctx.lineWidth = Math.max(3, s * 0.06); ctx.beginPath(); ctx.arc(sx - s * 0.45, sy, s * 0.38, Math.PI * 0.5, Math.PI * 1.5); ctx.arc(sx - s * 0.1, sy - s * 0.3, s * 0.42, Math.PI, Math.PI * 1.9); ctx.arc(sx + s * 0.4, sy - s * 0.05, s * 0.4, Math.PI * 1.3, Math.PI * 0.5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function rainFrom(sx, sy, w, h, lt, col = '#60a5fa', n = 16, blob = false) { ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 3; ctx.fillStyle = col; for (let i = 0; i < n; i++) { const ph = (lt * 1.6 + i * 0.37) % 1; const x = sx + ((i * 0.618) % 1 - 0.5) * w; const y = sy + ph * h; ctx.globalAlpha = clamp(1.3 - ph); ctx.beginPath(); if (blob) ctx.arc(x, y, w * 0.035, 0, 7); else ctx.ellipse(x, y, w * 0.018, w * 0.05, 0, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function snowFrom(sx, sy, w, h, lt, n = 22) { ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 3; ctx.fillStyle = '#fff'; for (let i = 0; i < n; i++) { const ph = (lt * 0.5 + i * 0.29) % 1; const x = sx + ((i * 0.618) % 1 - 0.5) * w + Math.sin(lt * 2 + i) * w * 0.06; const y = sy + ph * h; ctx.globalAlpha = clamp(1.4 - ph); ctx.beginPath(); ctx.arc(x, y, w * (0.02 + (i % 3) * 0.008), 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function dustStorm(sx, sy, r, lt, k = 1) { ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 4; for (let i = 0; i < 14; i++) { const a = lt * 3 + i * 0.9; const rr = r * (0.4 + (i % 4) * 0.2); ctx.globalAlpha = 0.85 * k; ctx.fillStyle = ['#d6a46b', '#b8865a', '#e7c49a'][i % 3]; ctx.beginPath(); ctx.arc(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr * 0.45 - i * r * 0.03, r * (0.22 + (i % 3) * 0.06), 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function rainbow(sx, sy, r, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.lineWidth = r * 0.09; ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#a855f7'].forEach((c, i) => { ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(sx, sy, r - i * r * 0.09, Math.PI, 0); ctx.stroke(); }); ctx.restore(); }
function tornadoFx(sx, sy, h, lt, k = 1) { ctx.save(); const cols = ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#ec4899', '#a855f7', '#f97316']; for (let i = 0; i < 90; i++) { const v = (i / 90 + lt * 0.35) % 1; const y = sy - v * h * k; const rr = (20 + v * h * 0.45) * k; const a = lt * 9 + i * 2.1; const x = sx + Math.cos(a) * rr; const dz = Math.sin(a); ctx.globalAlpha = 0.6 + 0.4 * dz; ctx.fillStyle = cols[i % 7]; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } ctx.restore(); }
function hatTop(c, y0 = 0) { const p = new THREE.Vector3(0, 1.4, 0); c.head.localToWorld(p); return p; }
function cowboyHat(col = '#92400e') { const g = new THREE.Group(); const b = box(1.9, 0.1, 1.9, lam(col), false, 0.03); g.add(b); const cr = box(1.1, 0.55, 1.1, lam(col)); cr.position.y = 0.3; g.add(cr); const band = box(1.14, 0.12, 1.14, lam('#111'), false, 0); band.position.y = 0.1; g.add(band); g.position.y = 1.35; return g; }
function topHat() { const g = new THREE.Group(); const b = box(1.6, 0.1, 1.6, lam('#111'), false, 0.03); g.add(b); const cr = box(1.0, 1.1, 1.0, lam('#111')); cr.position.y = 0.6; g.add(cr); const band = box(1.04, 0.16, 1.04, lam('#dc2626'), false, 0); band.position.y = 0.16; g.add(band); g.position.y = 1.35; return g; }
function chefHat() { const g = new THREE.Group(); const b = box(1.0, 0.5, 1.0, lam('#ffffff')); b.position.y = 0.25; g.add(b); const t = box(1.3, 0.5, 1.3, lam('#ffffff')); t.position.y = 0.7; g.add(t); g.position.y = 1.3; return g; }
function partyHat() { const g = new THREE.Group(); const c = mesh(new THREE.ConeGeometry(0.42, 1.0, 4), lam('#ec4899'), 0.03); c.rotation.y = Math.PI / 4; c.position.y = 0.5; g.add(c); const s = box(0.3, 0.12, 0.3, lam('#facc15'), false, 0.02); s.position.y = 0.3; s.rotation.y = Math.PI / 4; g.add(s); const pm = box(0.2, 0.2, 0.2, lam('#facc15'), false, 0.02); pm.position.y = 1.02; g.add(pm); g.position.y = 1.32; return g; }
function cowboy(o = {}) { const c = makeChar({ shirt: '#dc2626', pants: '#1e40af', hair: '#78350f', skin: '#e0ac69', expr: 'smile', spk: 'c', ...o }); c.head.add(cowboyHat()); return c; }
function chefF(o = {}) { const c = makeChar({ shirt: '#ffffff', pants: '#111827', hair: '#111', skin: '#8d5a3b', expr: 'smile', spk: 'f', ...o }); c.head.add(chefHat()); return c; }
function mayorH(o = {}) { const c = mayor({ spk: 'm', ...o }); c.head.add(topHat()); return c; }
function hatSeller(o = {}) { const c = makeChar({ shirt: '#f8fafc', jacket: '#f97316', pants: '#7c2d12', hair: '#d97706', skin: '#f1c27d', acc: 'glasses', expr: 'flat', spk: 's', ...o }); const cols = ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#a855f7']; cols.forEach((col, i) => { const b = box(0.13, 0.26, 0.12, lam(col), false, 0.01); b.position.set(-0.3 + i * 0.15, 2.42, 0.4); c.g.add(b); }); return c; }
function diner(S) {
  room(S, 16, 12, 7, '#fecaca', '#f8fafc', { light: 24 });
  for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) if ((i + j) % 2) { const t = box(2, 0.02, 2, lam('#111'), false, 0); t.position.set(-7 + i * 2, 0.11, -5 + j * 2); S.scene.add(t); }
  const ct = box(9, 1.4, 1.4, lam('#ef4444')); ct.position.set(0, 0.7, -2.6); S.scene.add(ct); const top = box(9.2, 0.14, 1.6, lam('#e5e7eb'), false, 0.03); top.position.set(0, 1.47, -2.6); S.scene.add(top);
  [-3, -1, 1, 3].forEach(x => { const st = mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.2, 12), lam('#dc2626'), 0.03); st.position.set(x, 1.0, -1.2); S.scene.add(st); const p = box(0.12, 0.9, 0.12, lam('#9ca3af'), false, 0.02); p.position.set(x, 0.5, -1.2); S.scene.add(p); });
  const sg = labelBox(4, 1.0, 0.1, ['DINER'], '#1e3a8a', '#fde047', 110); sg.position.set(0, 5.4, -5.85); S.scene.add(sg);
  const mn = labelBox(2.4, 1.6, 0.06, ['SPECIAL:', 'SOUP', '(FALLING)'], '#111', '#f8fafc', 80); mn.position.set(4.4, 4.0, -5.85); S.scene.add(mn);
}
function bowl(x, y, z) { const g = new THREE.Group(); const b = mesh(new THREE.CylinderGeometry(0.4, 0.28, 0.3, 12), lam('#f8fafc'), 0.02); g.add(b); const s = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.04, 12), lam('#f97316'), 0); s.position.y = 0.13; g.add(s); g.position.set(x, y, z); return g; }
function hallIn(S) {
  room(S, 18, 14, 8, '#e0e7ff', '#78350f', { light: 26 });
  const pod = box(1.6, 1.8, 1.0, lam('#1e3a8a')); pod.position.set(0, 0.9, -3.6); S.scene.add(pod); const sl = labelBox(1.3, 0.6, 0.05, ['MAYOR'], '#fde047', '#1e3a8a', 100); sl.position.set(0, 1.1, -3.08); S.scene.add(sl);
  const sg = labelBox(6, 1.2, 0.1, ['TOWN MEETING'], '#1e3a8a', '#fde68a', 110); sg.position.set(0, 6.2, -6.85); S.scene.add(sg);
  const snow = box(17.6, 0.25, 13.6, lam('#f8fafc'), false, 0); snow.position.y = 0.2; S.scene.add(snow);
  [-6, -3, 3, 6].forEach(x => [1.2, 3.4].forEach(z => { const ch = chair('#1f2937'); ch.position.set(x, 0.2, z); ch.rotation.y = Math.PI; S.scene.add(ch); }));
}
function hatShop(S) {
  room(S, 16, 12, 7, '#fef3c7', '#a16207', { light: 24 });
  const rack = box(8, 0.2, 1.0, lam('#78350f')); rack.position.set(0, 2.2, -5.0); S.scene.add(rack); const rack2 = rack.clone(); rack2.position.y = 3.9; S.scene.add(rack2);
  const hs = []; const makers = [cowboyHat, topHat, chefHat, () => cowboyHat('#e5e7eb'), partyHat, topHat];
  for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const h = makers[(i + r * 2) % 6](); h.position.set(-3.2 + i * 1.6, (r ? 3.9 : 2.2) + 0.1, -5.0); h.scale.setScalar(0.62); S.scene.add(h); hs.push(h); }
  const sg = labelBox(5.4, 1.1, 0.1, ['CLEARANCE'], '#dc2626', '#fff', 120); sg.position.set(0, 5.8, -5.85); S.scene.add(sg);
  const tg = labelBox(2.6, 0.9, 0.06, ['BUY 1 GET 1', 'DISASTER'], '#fde047', '#111', 70); tg.position.set(4.8, 1.4, -4.4); S.scene.add(tg);
  return hs;
}
// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    street(S, 7); const cs = [cowboy({ spk: null }), chefF({ spk: null }), mayorH({ spk: null })]; cs.forEach((c, i) => { c.g.position.set(-6 + i * 6, 0, 2.6); S.scene.add(c.g); });
    post = (lt) => { const [ax, ay] = proj(-6, 5.0, 2.6); dustStorm(ax, ay, ppu(-6, 5, 2.6) * 1.1, lt); const [bx, by] = proj(0, 5.6, 2.6); const s = ppu(0, 5.6, 2.6); wCloud(bx, by, s * 1.0, '#e5e7eb'); rainFrom(bx, by + s * 0.2, s * 1.4, s * 1.6, lt, '#f97316', 12, true); const [cx, cy] = proj(6, 6.0, 2.6); const s2 = ppu(6, 6, 2.6); wCloud(cx, cy, s2, '#f8fafc'); snowFrom(cx, cy + s2 * 0.2, s2 * 1.6, s2 * 2.0, lt); };
    return (lt, d) => { const p = easeOut(clamp(lt / d)); look(lerp(-1, 0, p), lerp(6, 5, p), lerp(26, 19, p), 0, 3.0, 2.6); };
  },
  hatPush(S) {
    street(S, 7); const c = cowboy({ spk: null, expr: 'flat' }); c.g.position.set(0, 0, 2.0); S.scene.add(c.g);
    post = (lt) => { if (lt > 0.6) { const [x, y] = proj(0, 4.6, 2.0); dustStorm(x, y, ppu(0, 4.6, 2.0) * 1.2 * clamp((lt - 0.6) / 0.5), lt); } };
    return (lt, d) => { c.setExpr(lt > 0.8 ? 'shock' : 'flat'); const p = easeOut(clamp(lt / 1.4)); look(lerp(0.8, 0.4, p), lerp(4.2, 3.8, p), lerp(16, 8.6, p), 0, 3.4, 2.0); };
  },
  peopleLook(S) {
    street(S, 7); const cs = [[-2.6, 'shock', 0], [0, 'confused', 2], [2.6, 'shock', 4]].map(([x, e, i]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 1.4); c.g.rotation.y = 0.5; S.scene.add(c.g); return c; }); const m = mayorH({ spk: null }); m.g.position.set(6, 0, 3.4); m.g.rotation.y = -0.6; S.scene.add(m.g);
    post = (lt) => { const [x, y] = proj(6, 6.0, 3.4); const s = ppu(6, 6, 3.4); wCloud(x, y, s * 1.1); snowFrom(x, y + s * 0.2, s * 1.8, s * 2.4, lt); };
    return (lt, d) => { cs.forEach((c, i) => { c.armL.rotation.z = -0.4 - Math.sin(lt * 9 + i) * 0.2; }); const p = ease(clamp(lt / d)); look(lerp(-1.0, -0.4, p), 3.4, lerp(12, 11, p), 2.0, 2.6, 2.2); };
  },
  witnessShout(S) {
    street(S, 7); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const T = 0.3;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.4, 3.0, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  cowboyWalk(S) {
    street(S, 7); const c = cowboy({ spk: null }); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g); const ps = [folk(1, { expr: 'shock' }), folk(3, { expr: 'worried' })]; ps.forEach((p, i) => { p.g.position.set(1 + i * 2.4, 0, 0.4); p.g.rotation.y = 0.3; S.scene.add(p.g); });
    post = (lt) => { const x = c.g.position.x; const [sx, sy] = proj(x, 4.4, 2.2); dustStorm(sx, sy, ppu(x, 4.4, 2.2) * 1.5, lt); };
    return (lt, d) => { c.g.position.set(-5 + lt * 1.6, 0, 2.2); c.walk(lt, 0.4); ps.forEach((p, i) => { p.armL.rotation.x = -1.5; p.head.rotation.y = -0.4; }); const x = c.g.position.x; look(x + 1.6, 3.6, 11.5, x + 1.2, 2.8, 2.0); };
  },
  cowboyCU(S) {
    street(S, 7); const c = cowboy(); c.g.position.set(0, 0, 2.0); S.scene.add(c.g);
    post = (lt) => { const [sx, sy] = proj(0, 4.9, 2.0); dustStorm(sx, sy, ppu(0, 4.9, 2.0) * 0.8, lt, 0.8); };
    return (lt, d) => { c.setExpr('flat'); c.armL.rotation.x = -1.6 + Math.sin(lt * 4) * 0.4; c.armL.rotation.z = -0.4; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.8, lerp(8.4, 7.8, p), 0, 3.0, 2.0); };
  },
  reporterStreet(S) {
    street(S, 7); const r = reporter(0.4, 1.8, -0.05); S.scene.add(r.g); const c = cowboy({ spk: null }); c.g.position.set(-4.4, 0, 3.6); c.g.rotation.y = 0.6; S.scene.add(c.g);
    post = (lt) => { if (lt < 0.3) star(...proj(1.3, 3.1, 2.6).slice(0, 2), 70, 1); const [sx, sy] = proj(-4.4, 4.4, 3.6); dustStorm(sx, sy, ppu(-4.4, 4.4, 3.6) * 1.2, lt); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 3.6, lerp(10.0, 8.4, p), 0.3, 2.9, 1.8); };
  },
  dinerWide(S) {
    diner(S); const f = chefF({ spk: null }); f.g.position.set(0.4, 0, -4.2); S.scene.add(f.g); const cs = [-3, -1, 1, 3].map((x, i) => { const c = folk(i, { expr: i % 2 ? 'shock' : 'worried' }); c.g.position.set(x, 0.4, -1.0); c.g.rotation.y = Math.PI; seat(c, 0.35); S.scene.add(c.g); S.scene.add(bowl(x, 1.7, -2.4)); return c; });
    post = (lt) => { const [x, y] = proj(0.4, 5.6, -4.2); const s = ppu(0.4, 5.6, -4.2); wCloud(x, y, s * 1.3, '#9ca3af'); rainFrom(x, y + s * 0.3, s * 6, s * 4, lt, '#f97316', 26, true); };
    return (lt, d) => { cs.forEach((c, i) => { c.armL.rotation.z = -2.6 + Math.sin(lt * 8 + i) * 0.2; c.armR.rotation.z = 2.6 - Math.sin(lt * 8 + i) * 0.2; }); f.armR.rotation.x = -1.2; const p = ease(clamp(lt / d)); look(lerp(-2, 1, p), 4.6, lerp(9.5, 8.5, p), 0, 2.8, -2.6); };
  },
  chefCU(S) {
    diner(S); const f = chefF(); f.g.position.set(0, 0, -4.0); S.scene.add(f.g); const b = bowl(0, 0, 0); b.position.set(0, -1.25, 0.5); f.armR.add(b);
    post = (lt) => { const [x, y] = proj(0, 5.0, -4.0); const s = ppu(0, 5.0, -4.0); wCloud(x, y, s * 1.2, '#9ca3af'); rainFrom(x, y + s * 0.3, s * 2.2, s * 3.6, lt, '#f97316', 14, true); };
    return (lt, d) => { f.setExpr('smile'); f.armR.rotation.x = -1.0; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.8, lerp(2.6, 2.0, p), 0, 3.0, -4.0); };
  },
  witnessStare(S) {
    diner(S); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 1.6); S.scene.add(w.g);
    post = (lt) => { const [x, y] = proj(-0.6, 5.0, 1.6); rainFrom(x, y - 200, 500, 700, lt, '#f97316', 10, true); };
    return (lt, d) => { w.setExpr(lt < 0.5 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0; const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(8.2, 7.0, p), -0.2, 3.0, 1.6); };
  },
  hallSnow(S) {
    hallIn(S); const m = mayorH({ spk: null }); m.g.position.set(0, 0.25, -4.6); S.scene.add(m.g); const cs = [-6, -3, 3, 6].map((x, i) => { const c = folk(i + 1, { expr: 'shock' }); c.g.position.set(x, 0.25, 1.2); c.g.rotation.y = Math.PI; seat(c, 0.25); S.scene.add(c.g); return c; });
    post = (lt) => { const [x, y] = proj(0, 6.8, -4.6); const s = ppu(0, 6.8, -4.6); wCloud(x, y, s * 1.6); snowFrom(x, y + s * 0.3, W * 1.1, H * 0.8, lt, 40); };
    return (lt, d) => { m.armR.rotation.z = 1.4 + Math.sin(lt * 3) * 0.2; cs.forEach((c, i) => c.armL.rotation.z = -0.6 - Math.sin(lt * 6 + i) * 0.3); const p = ease(clamp(lt / d)); look(lerp(-2, 2, p), 5.4, lerp(10, 9, p), 0, 3.0, -2.0); };
  },
  mayorCU(S) {
    hallIn(S); const m = mayorH(); m.g.position.set(0, 0.25, -4.6); S.scene.add(m.g);
    post = (lt) => { const [x, y] = proj(0, 5.6, -4.6); const s = ppu(0, 5.6, -4.6); wCloud(x, y, s * 1.2); snowFrom(x, y + s * 0.3, s * 2.6, s * 4, lt); };
    return (lt, d) => { m.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 4.0, lerp(2.4, 1.8, p), 0, 3.1, -4.6); };
  },
  reporterFollow(S) {
    hallIn(S); const r = reporter(3, 1.8, -0.5); S.scene.add(r.g); const m = mayorH({ spk: null }); m.g.position.set(-1.2, 0.25, -4.6); S.scene.add(m.g);
    post = (lt) => { const [x, y] = proj(-1.2, 6.4, -4.6); const s = ppu(-1.2, 6.4, -4.6); wCloud(x, y, s * 1.2); snowFrom(x, y + s * 0.3, W, H * 0.7, lt, 30); };
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(4.0, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat'); const p = ease(k); look(lerp(6.0, 3.2, p), 3.8, lerp(10.5, 9.5, p), lerp(3.0, 1.0, p), 3.0, -1); };
  },
  reporterCam(S) {
    hallIn(S); const r = reporter(0.4, 1.6, 0.0); r.g.position.y = 0.25; S.scene.add(r.g);
    post = (lt) => { snowFrom(W / 2, -100, W * 1.2, H * 1.1, lt * 0.6, 24); vignette(0.25 + 0.3 * clamp(lt / 3.5)); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); const z = lerp(9.6, 6.4, ease(clamp(lt / d))); look(0.5, 3.6, z, 0.4, 3.4, 1.6); };
  },
  shopReveal(S) {
    const hs = hatShop(S); const s = hatSeller({ spk: null }); s.g.position.set(-3.6, 0.1, -2.6); s.g.rotation.y = 0.5; S.scene.add(s.g); const T = 1.2;
    post = (lt) => { if (lt > T) { hs.forEach((h, i) => { const p = h.position; const [x, y] = proj(p.x, p.y + 1.0, p.z); const q = ppu(p.x, p.y + 1, p.z); if (i % 3 === 0) { wCloud(x, y, q * 0.7, '#64748b'); rainFrom(x, y + q * 0.2, q, q * 1.3, lt, '#60a5fa', 6); } else if (i % 3 === 1) { wCloud(x, y, q * 0.6); snowFrom(x, y + q * 0.2, q, q * 1.2, lt, 8); } else dustStorm(x, y, q * 0.5, lt, 0.8); }); } };
    return (lt, d) => { s.armL.rotation.z = lt > T ? lerp(0, -1.8, ease(clamp((lt - T) / 0.5))) : 0; s.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(-2, 0, p), 4.0, lerp(8.5, 7.5, p), -0.6, 3.0, -4.0); };
  },
  sellerCU(S) {
    hatShop(S); const s = hatSeller(); s.g.position.set(0, 0.1, -2.2); S.scene.add(s.g);
    return (lt, d) => { s.setExpr('flat'); s.armR.rotation.x = lt > 0.9 ? -0.9 : 0; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.4, lerp(3.6, 3.0, p), 0, 2.6, -2.2); };
  },
  holdReact(S) {
    hatShop(S); const r = reporter(-0.9, 1.6, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0.1, 1.6); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => vignette(0.3);
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(7.8, 7.5, lt / d), 0.05, 2.9, 1.6); };
  },
  partyOn(S) {
    street(S, 7); const k = kid(2, { expr: 'smile' }); k.g.position.set(0, 0, 2.2); S.scene.add(k.g); const ph = partyHat(); k.head.add(ph);
    return (lt, d) => { const a = ease(clamp(lt / 0.8)); ph.position.y = lerp(2.6, 1.32, a); k.armL.rotation.z = -2.8 * (1 - a) - 0.2; k.armR.rotation.z = 2.8 * (1 - a) + 0.2; k.setExpr(lt > 0.9 ? 'love' : 'smile'); const p = ease(clamp(lt / d)); look(lerp(0.5, 0.2, p), 2.6, lerp(6.0, 5.2, p), 0, 2.2, 2.2); };
  },
  tornado(S) {
    street(S, 7); const k = kid(2, { expr: 'shock' }); k.g.position.set(0, 0, 2.2); k.head.add(partyHat()); S.scene.add(k.g); const ps = [cowboy({ spk: null, expr: 'shock' }), chefF({ spk: null, expr: 'shock' }), mayorH({ spk: null, expr: 'shock' })]; ps.forEach((c, i) => { c.g.position.set(-5 + i * 5, 0, 0.6 - (i % 2) * 0.5); c.g.rotation.y = -(i - 1) * 0.5; S.scene.add(c.g); });
    const hats = ps.map(c => c.head.children[c.head.children.length - 1]);
    post = (lt) => { const [x, y] = proj(0, 3.4, 2.2); const q = ppu(0, 3.4, 2.2); rainbow(x, y - q * 0.4, q * 4.0 * clamp(lt / 0.8), clamp(lt / 0.5)); tornadoFx(x, y, q * 5.5, lt, clamp(lt / 0.8)); confettiFall(lt, 0.4, 50); };
    return (lt, d) => { hats.forEach((h, i) => { const t = clamp((lt - 0.8 - i * 0.2) / 1.6); h.position.y = 1.35 + t * 5; h.rotation.y = t * 12; h.position.x = Math.sin(t * 6 + i) * t * 1.5; }); ps.forEach((c, i) => { c.armL.rotation.z = -2.5 - Math.sin(lt * 10 + i) * 0.2; c.armR.rotation.z = 2.5 + Math.sin(lt * 10 + i) * 0.2; }); k.g.position.y = Math.abs(Math.sin(lt * 5)) * 0.2; const p = ease(clamp(lt / d)); look(lerp(0, 0.6, p), 4.0, lerp(11, 12.5, p), 0, 3.4, 1.6, 0.04, lt); };
  },
  reporterLower(S) {
    street(S, 7); const r = reporter(0.2, 2.4, 0.05); S.scene.add(r.g);
    post = (lt) => { confettiFall(lt, 0, 34); const [x, y] = proj(-5, 9, -3); rainbow(x, y, 420, 0.8); };
    return (lt, d) => { const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.4, lerp(11.0, 10.0, p), 0.2, 2.6, 2.4); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['hatPush', 2.1], ['peopleLook', 4.2], ['witnessShout', 5.8],
  ['cowboyWalk', 8.2], ['cowboyCU', 11.4], ['reporterStreet', 15.0],
  ['dinerWide', 17.6, { noGround: true }], ['chefCU', 20.8, { noGround: true }], ['witnessStare', 23.6, { noGround: true }],
  ['hallSnow', 26.9, { noGround: true }], ['mayorCU', 31.0, { noGround: true }], ['reporterFollow', 33.5, { noGround: true }], ['reporterCam', 34.4, { noGround: true }],
  ['shopReveal', 38.4, { noGround: true }], ['sellerCU', 42.2, { noGround: true }], ['holdReact', 45.4, { noGround: true }],
  ['partyOn', 47.6], ['tornado', 50.4], ['reporterLower', 55.0],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['HAT', 'WEATHER', 'WHY', 'CERTIFIED', 'BRUH', 'COWBOY', 'DUST', 'STORM', 'HOWDY', 'NORMAL', 'CHEF', 'RAINING', 'SOUP', 'SPECIAL', 'HAND', 'MAYOR', 'TOP', 'SNOW', 'INDOORS', 'CANCELLED', 'EXPLANATION', 'SELLER', 'CLEARANCE', 'NATURAL', 'DISASTER', 'FREE', 'TINY', 'PARTY']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], c: ['COWBOY', '#fdba74'], f: ['CHEF', '#f8fafc'], m: ['MAYOR', '#93c5fd'], s: ['HAT SELLER', '#fdba74'] };
