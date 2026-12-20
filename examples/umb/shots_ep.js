
// ================= Episode 38: Umbrellas make it rain indoors =================
function umbrella(o = {}) { const g = new THREE.Group(); const pole = box(0.08, 2.0, 0.08, lam('#374151'), true, 0.02); pole.position.y = 1.0; g.add(pole); const hk = box(0.08, 0.08, 0.3, lam('#374151'), false, 0.02); hk.position.set(0, 0.05, 0.12); g.add(hk);
  const can = new THREE.Group(); can.position.y = 2.0; g.add(can); const cols = o.stripes || ['#dc2626', '#ffffff']; for (let i = 0; i < 8; i++) { const seg = mesh(new THREE.ConeGeometry(1.4, 0.7, 3, 1, true, i * Math.PI / 4, Math.PI / 4), lam(cols[i % cols.length], { side: THREE.DoubleSide }), 0); seg.position.y = 0; can.add(seg); } const tip = box(0.06, 0.3, 0.06, lam('#374151'), false, 0.02); tip.position.y = 0.45; can.add(tip);
  const api = { g, can, setOpen(k) { const s = Math.max(0.05, k); can.scale.set(s, 1 + (1 - k) * 1.2, s); } }; api.setOpen(o.open ?? 1); return api; }
function miniCloud(S, s = 1) { const g = new THREE.Group(); const m = lam('#94a3b8', { emissive: 0x222222 }); [[0, 0, 0, 1.6, 0.7, 1.2], [0.7, 0.25, 0, 1.0, 0.7, 1.0], [-0.7, 0.2, 0.1, 1.0, 0.6, 1.0]].forEach(([x, y, z, w, h, d]) => { const b = box(w, h, d, m, false, 0.04); b.position.set(x, y, z); g.add(b); }); g.scale.setScalar(s); S.scene.add(g); return g; }
function rainAt(x, y, w, h, lt, a = 0.8, n = 26) { ctx.save(); ctx.strokeStyle = `rgba(147,197,253,${a})`; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const xx = x - w / 2 + ((i * 53) % w); const yy = y + ((lt * 900 + i * 71) % h); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx - 6, yy + 34); ctx.stroke(); } ctx.restore(); }
function rainCloud(c, lt) { const p = new THREE.Vector3(); c.getWorldPosition(p); const [sx, sy, sz] = proj(p.x, p.y, p.z); if (sz > 1) return; const [bx, by] = proj(p.x, Math.max(0.1, p.y - 3.5), p.z); const w = Math.max(60, Math.abs(proj(p.x + 0.9 * c.scale.x, p.y, p.z)[0] - sx) * 2); rainAt(sx, sy, w, Math.max(40, by - sy), lt, 0.85); }
function water(S, y, col = '#38bdf8', sz = 40) { const m = new THREE.Mesh(new THREE.PlaneGeometry(sz, sz), lam(col, { transparent: true, opacity: 0.75 })); m.rotation.x = -Math.PI / 2; m.position.y = y; S.scene.add(m); return m; }
function rippleTick(m, lt, base) { m.position.y = base + Math.sin(lt * 2) * 0.03; }
function duck(s = 1) { const g = new THREE.Group(); const y = lam('#facc15'); const b = box(0.9, 0.6, 1.2, y); b.position.y = 0.3; g.add(b); const h = box(0.6, 0.6, 0.6, y); h.position.set(0, 0.85, 0.4); g.add(h); const bk = box(0.36, 0.14, 0.3, lam('#f97316'), false, 0.02); bk.position.set(0, 0.8, 0.82); g.add(bk); [-1, 1].forEach(s2 => { const e = box(0.1, 0.12, 0.04, lam('#111'), false, 0); e.position.set(s2 * 0.16, 0.95, 0.71); g.add(e); }); const tl = box(0.3, 0.3, 0.3, y, false, 0.03); tl.position.set(0, 0.6, -0.6); g.add(tl); g.scale.setScalar(s); return g; }
function phil(o = {}) { return makeChar({ shirt: '#bfdbfe', tie: '#1d4ed8', pants: '#334155', hair: '#78350f', skin: '#f1c27d', expr: 'shock', spk: 'o', acc: 'glasses', ...o }); }
function salesman(o = {}) { const c = makeChar({ shirt: '#facc15', pants: '#facc15', coat: '#facc15', cap: '#facc15', skin: '#e0ac69', expr: 'smug', spk: 's', shoes: '#2563eb', collar: '#fde047', ...o }); return c; }
function shopkeeper(o = {}) { return makeChar({ shirt: '#16a34a', pants: '#14532d', hair: '#111', long: true, lashes: true, skin: '#8d5a3b', expr: 'smile', spk: 'k', ...o }); }
function boot(h = 1, col = '#2563eb') { const g = new THREE.Group(); const f = box(0.8, 0.4, 1.3, lam(col)); f.position.set(0, 0.2, 0.2); g.add(f); const sh = box(0.8, h, 0.8, lam(col)); sh.position.y = 0.4 + h / 2; g.add(sh); const rim = box(0.85, 0.12, 0.85, lam('#facc15'), false, 0.02); rim.position.y = 0.4 + h; g.add(rim); return g; }
function officeRoom(S) { room(S, 14, 12, 6.5, '#e0e7ff', '#64748b', { light: 22 }); [[-4, -3], [0, -3], [4, -3]].forEach(([x, z]) => { const d = box(3, 0.15, 1.6, lam('#f8fafc')); d.position.set(x, 1.6, z); S.scene.add(d); [-1.3, 1.3].forEach(dx => { const l = box(0.12, 1.5, 1.4, lam('#94a3b8'), false, 0.02); l.position.set(x + dx, 0.8, z); S.scene.add(l); }); const mn = box(1.2, 0.8, 0.1, lam('#111'), true, 0.03); mn.position.set(x, 2.2, z - 0.5); S.scene.add(mn); const sc = box(1.05, 0.65, 0.02, new THREE.MeshBasicMaterial({ color: '#38bdf8' }), false, 0); sc.position.set(x, 2.2, z - 0.44); S.scene.add(sc); }); }
function summitRoom(S) { room(S, 16, 13, 7, '#dbeafe', '#7c2d12', { light: 22 }); const tb = box(8, 0.25, 3, lam('#78350f')); tb.position.set(0, 1.6, -1.5); S.scene.add(tb); [-3.6, 3.6].forEach(x => { const l = box(0.3, 1.5, 2.6, lam('#5b2a0e')); l.position.set(x, 0.8, -1.5); S.scene.add(l); }); const sg = labelBox(5, 0.9, 0.08, ['UMBRELLA SUMMIT'], '#1e3a8a', '#fde047', 90); sg.position.set(0, 5.8, -6.3); S.scene.add(sg); const fl = labelBox(1.2, 0.9, 0.08, ['NO', 'OPENING'], '#dc2626', '#fff', 70); fl.position.set(4.8, 3.6, -6.3); S.scene.add(fl); }
function mayorOffice2(S) { room(S, 12, 11, 6.5, '#dbeafe', '#7c2d12', { light: 22 }); const dk = box(4, 1.3, 1.8, lam('#7c2d12')); dk.position.set(0, 0.75, -2.4); S.scene.add(dk); const fl = labelBox(1.4, 1.0, 0.08, ['TOWN'], '#1e3a8a', '#fde047', 100); fl.position.set(-3.4, 3.8, -5.35); S.scene.add(fl); }
// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    street(S, 13); const cs = [-5, -1.6, 1.8, 5].map((x, i) => { const c = folk(i, { expr: 'worried' }); c.g.position.set(x, 0, 1.6); const u = umbrella({ stripes: [PRODUCTS[i * 2], '#ffffff'] }); u.g.position.set(0, -1.2, 0.1); u.g.rotation.x = Math.PI; c.armR.add(u.g); c.armR.rotation.x = -2.9; const cl = miniCloud(S, 0.7); cl.position.set(x + 0.8, 7.0, 1.6); c.cl = cl; S.scene.add(c.g); return c; });
    post = (lt) => cs.forEach(c => rainCloud(c.cl, lt));
    return (lt, d) => { cs.forEach((c, i) => { c.cl.position.y = 7.0 + Math.sin(lt * 2 + i) * 0.1; c.head.rotation.x = -0.3; }); const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6, 4.6, p), lerp(28, 16, p), 0, 3.4, 1); };
  },
  umbrellaPush(S) {
    street(S, 13); const c = folk(2, { expr: 'smile' }); c.g.position.set(0, 0, 1.6); S.scene.add(c.g); const u = umbrella({ open: 0 }); u.g.position.set(0, -1.2, 0.1); u.g.rotation.x = Math.PI; c.armR.add(u.g); c.armR.rotation.x = -2.9; const cl = miniCloud(S, 0.8); cl.position.set(0.7, 7.2, 1.6); const T = 0.7;
    post = (lt) => { if (lt > T + 0.3) rainCloud(cl, lt); };
    return (lt, d) => { u.setOpen(clamp((lt - T) / 0.25)); cl.visible = lt > T + 0.2; cl.scale.setScalar(0.8 * back(clamp((lt - T - 0.2) / 0.3))); c.setExpr(lt > T + 0.4 ? 'shock' : 'smile'); c.head.rotation.x = lt > T + 0.4 ? -0.4 : 0;
      const p = easeOut(clamp(lt / 1.4)); look(lerp(1, 0.5, p), lerp(3.5, 4.2, p), lerp(13, 8.0, p), 0, 4.2, 1.6); };
  },
  peopleLook(S) {
    street(S, 13); const cs = [[-2.6, 'shock', 0], [0, 'confused', 2], [2.6, 'shock', 4]].map(([x, e, i]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 1.4); S.scene.add(c.g); return c; }); const cl = miniCloud(S, 1.0); cl.position.set(0.6, 7.6, 1.2);
    post = (lt) => rainCloud(cl, lt);
    return (lt, d) => { cs.forEach((c, i) => { c.head.rotation.x = -0.4; c.armL.rotation.z = -2.0; c.armR.rotation.z = 2.0; }); const p = ease(clamp(lt / d)); look(lerp(0.6, -0.4, p), 3.4, lerp(10.5, 9.2, p), 0, 3.4, 1.4); };
  },
  witnessShout(S) {
    street(S, 13); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const cl = miniCloud(S, 0.9); cl.position.set(0.9, 7.0, 1.6); const T = 0.4;
    post = (lt) => { rainCloud(cl, lt); if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.6, lerp(11.5, 8.4, easeOut(clamp(lt / 1.0))), 0.4, 3.4, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  officeRain(S) {
    officeRoom(S); const wt = water(S, 0.12, '#38bdf8', 14); const p = phil({ spk: null }); p.g.position.set(0.6, 0.1, -1.2); S.scene.add(p.g); const u = umbrella({ open: 0 }); u.g.position.set(0, -1.2, 0.1); u.g.rotation.x = Math.PI; p.armR.add(u.g); p.armR.rotation.x = -2.9; const cl = miniCloud(S, 1.0); cl.position.set(1.3, 5.4, -1.2); const T = 0.6;
    const cs = [-3.6, 4.0].map((x, i) => { const c = officeWorker(i + 1, { expr: 'shock' }); c.g.position.set(x, 0.1, -1.6); c.g.rotation.y = x < 0 ? 0.6 : -0.6; S.scene.add(c.g); return c; });
    post = (lt) => { if (lt > T) rainCloud(cl, lt); };
    return (lt, d) => { u.setOpen(clamp((lt - T + 0.3) / 0.25)); cl.visible = lt > T; wt.position.y = 0.12 + clamp((lt - T) / d) * 0.5; cs.forEach(c => c.setExpr(lt > T + 0.3 ? 'shock' : 'neutral'));
      const q = ease(clamp(lt / d)); look(lerp(-2, 1, q), 4.6, lerp(8, 7, q), 0.4, 2.6, -2); };
  },
  philCU(S) {
    officeRoom(S); const wt = water(S, 0.55, '#38bdf8', 14); const p = phil(); p.g.position.set(0.4, 0.1, -1.2); S.scene.add(p.g); const u = umbrella(); u.g.position.set(0, -1.2, 0.1); u.g.rotation.x = Math.PI; p.armR.add(u.g); p.armR.rotation.x = -2.9; const cl = miniCloud(S, 1.0); cl.position.set(1.1, 5.4, -1.2);
    post = (lt) => rainCloud(cl, lt);
    return (lt, d) => { rippleTick(wt, lt, 0.55); p.setExpr('shock'); p.armL.rotation.z = -1.2 - Math.sin(lt * 8) * 0.3; const q = ease(clamp(lt / d)); look(lerp(0.7, 0.3, q), 3.6, lerp(3.8, 3.2, q), 0.3, 3.2, -1.2); };
  },
  coworkers(S) {
    officeRoom(S); const wt = water(S, 0.7, '#38bdf8', 14); const cs = [-1.6, 1.4].map((x, i) => { const c = officeWorker(i, { expr: 'flat' }); c.g.position.set(x, 0.1, -0.8); S.scene.add(c.g); return c; }); const dk = duck(0.4); S.scene.add(dk);
    return (lt, d) => { rippleTick(wt, lt, 0.7); dk.position.set(-3 + lt * 2.4, 0.7, 0.8); dk.rotation.z = Math.sin(lt * 3) * 0.1; cs.forEach(c => c.setExpr('flat')); const q = ease(clamp(lt / d)); look(lerp(0.4, 0, q), 3.4, lerp(7.2, 6.6, q), 0, 2.6, -0.4); };
  },
  reporterRain(S) {
    street(S, 13); const r = reporter(0.4, 1.8, -0.05); S.scene.add(r.g); const cs = [-3.6].map(x => { const c = folk(3, { expr: 'worried' }); c.g.position.set(x, 0, 0.4); const u = umbrella(); u.g.position.set(0, -1.2, 0.1); u.g.rotation.x = Math.PI; c.armR.add(u.g); c.armR.rotation.x = -2.9; S.scene.add(c.g); return c; }); const cl = miniCloud(S, 0.8); cl.position.set(-2.9, 7.0, 0.4);
    post = (lt) => { rainCloud(cl, lt); if (lt < 0.3) star(...proj(1.3, 3.1, 2.6).slice(0, 2), 70, 1); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat'); const q = ease(clamp(lt / d)); look(lerp(1.4, 0.4, q), 3.6, lerp(10.0, 8.4, q), -0.4, 3.0, 1.4); };
  },
  bootShop(S) {
    room(S, 14, 11, 6.5, '#fef3c7', '#78350f', { light: 22 }); const sg = labelBox(5, 0.9, 0.08, ['INDOOR RAIN BOOTS'], '#2563eb', '#fff', 80); sg.position.set(0, 5.4, -5.35); S.scene.add(sg); const sh = box(9, 0.2, 1.2, lam('#a16207')); sh.position.set(0, 1.5, -4.6); S.scene.add(sh); [0.6, 1.4, 2.6].forEach((h, i) => { const b = boot(h, ['#2563eb', '#16a34a', '#dc2626'][i]); b.position.set(-3 + i * 3, 1.6, -4.6); S.scene.add(b); }); const k = shopkeeper({ spk: null }); k.g.position.set(3.6, 0.1, -2.6); k.g.rotation.y = -0.5; S.scene.add(k.g); const c = folk(1, { expr: 'confused' }); c.g.position.set(-2, 0.1, -1.0); c.g.rotation.y = 2.6; S.scene.add(c.g);
    return (lt, d) => { k.armR.rotation.z = 1.6 + Math.sin(lt * 3) * 0.2; const q = ease(clamp(lt / d)); look(lerp(-2, 1.5, q), 4.4, lerp(8, 7, q), 0, 2.6, -3); };
  },
  shopkeeperCU(S) {
    room(S, 14, 11, 6.5, '#fef3c7', '#78350f', { light: 22 }); const k = shopkeeper(); k.g.position.set(0, 0.1, -2.0); S.scene.add(k.g); const b = boot(1.4, '#16a34a'); b.scale.setScalar(0.5); b.position.set(0, -1.4, 0.4); k.armR.add(b);
    return (lt, d) => { k.armR.rotation.x = -1.4; k.setExpr('smile'); const q = ease(clamp(lt / d)); look(lerp(0.6, 0.3, q), 3.3, lerp(2.6, 2.1, q), 0, 3.0, -2.0); };
  },
  bootsCU(S) {
    room(S, 14, 11, 6.5, '#fef3c7', '#78350f', { light: 22 }); const bs = [0.6, 1.4, 3.4].map((h, i) => { const b = boot(h, ['#2563eb', '#16a34a', '#dc2626'][i]); b.position.set(-2.4 + i * 2.4, 0.1, -2.4); S.scene.add(b); return b; }); [['ANKLE', -2.4], ['KNEE', 0], ['LIVING ROOM', 2.4]].forEach(([t, x]) => { const l = labelBox(1.8, 0.5, 0.05, [t], '#ffffff', '#111', t.length > 6 ? 54 : 90); l.position.set(x, 0.5, -1.6); S.scene.add(l); });
    return (lt, d) => { const q = ease(clamp(lt / d)); look(lerp(-2.4, 2.4, q), lerp(1.8, 3.4, q), 4.5, lerp(-2.4, 2.4, q), lerp(1.0, 2.6, q), -2.4); };
  },
  witnessStare(S) {
    street(S, 13); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g); const u = umbrella(); u.g.position.set(0, -1.2, 0.1); u.g.rotation.x = Math.PI; w.armR.add(u.g); w.armR.rotation.x = -2.9; const cl = miniCloud(S, 0.8); cl.position.set(0.1, 7.0, 2.0);
    post = (lt) => rainCloud(cl, lt);
    return (lt, d) => { w.setExpr(lt < 0.6 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.6 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; const q = ease(clamp(lt / d)); look(lerp(0.4, -0.2, q), 3.8, lerp(8.6, 7.4, q), -0.4, 3.6, 2.0); };
  },
  summitWide(S) {
    summitRoom(S); const os = [[-2.6, -2.8, 0], [0, -2.9, 1], [2.6, -2.8, 2], [-2.6, -0.1, 3], [2.6, -0.1, 4]].map(([x, z, i]) => { const c = folk(i, { expr: 'worried', tie: '#1d4ed8', shirt: '#f8fafc' }); c.g.position.set(x, 0.1, z); c.g.rotation.y = z < -1.5 ? 0 : Math.PI; seat(c, 0.1); const u = umbrella({ open: 0 }); u.g.position.set(0, -1.3, 0.1); c.armR.add(u.g); c.armR.rotation.x = -0.8; S.scene.add(c.g); return c; }); const m = mayor({ spk: null }); m.g.position.set(-5.0, 0.1, -1.5); m.g.rotation.y = Math.PI / 2; S.scene.add(m.g);
    return (lt, d) => { m.armR.rotation.x = -1.6 + Math.sin(lt * 4) * 0.3; const q = ease(clamp(lt / d)); look(lerp(-1, 2, q), 5.6, lerp(8, 7, q), 0, 1.8, -1.6); };
  },
  mayorCU(S) {
    summitRoom(S); const m = mayor({ expr: 'angry' }); m.g.position.set(0, 0.1, -3.6); S.scene.add(m.g);
    return (lt, d) => { m.armR.rotation.x = -1.8 + Math.sin(lt * 5) * 0.2; m.armR.rotation.z = 0.3; m.setExpr('angry'); const q = ease(clamp(lt / d)); look(lerp(0.6, 0.3, q), 3.6, lerp(0.6, 0.0, q), 0, 3.4, -3.6); };
  },
  oopsOpen(S) {
    summitRoom(S); const c = folk(2, { expr: 'nervous', tie: '#1d4ed8', shirt: '#f8fafc' }); c.g.position.set(0.6, 0.1, -2.9); seat(c, 0.1); S.scene.add(c.g); const u = umbrella({ open: 0 }); u.g.position.set(0, -1.2, 0.1); u.g.rotation.x = Math.PI; c.armR.add(u.g); c.armR.rotation.x = -2.6; const cl = miniCloud(S, 0.9); cl.position.set(1.0, 5.4, -2.6); const T = 0.3; const wt = water(S, 1.75, '#38bdf8', 7.6); wt.scale.set(1, 0.38, 1);
    post = (lt) => { if (lt > T + 0.2) rainCloud(cl, lt); };
    return (lt, d) => { u.setOpen(clamp((lt - T) / 0.2)); cl.visible = lt > T + 0.1; wt.visible = lt > T + 0.4; c.setExpr(lt > T + 0.3 ? 'shock' : 'nervous'); const q = ease(clamp(lt / d)); look(lerp(0.4, 0.8, q), 4.8, lerp(4.2, 3.6, q), 0.6, 3.0, -2.8, lt > T && lt < T + 0.3 ? 0.04 : 0, lt); };
  },
  reporterFollow(S) {
    summitRoom(S); const r = reporter(3, 2.6, -0.5); S.scene.add(r.g); const wt = water(S, 0.25, '#38bdf8', 16);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(4.0, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat');
      const q = ease(k); look(lerp(6.0, 3.2, q), 3.8, lerp(9.5, 8.5, q), lerp(3.0, 1.0, q), 3.4, 1); };
  },
  reporterCam(S) {
    summitRoom(S); const r = reporter(0.4, 2.6, 0.0); S.scene.add(r.g); const wt = water(S, 0.25, '#38bdf8', 16);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { rippleTick(wt, lt, 0.25); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); const z = lerp(9.2, 6.2, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 2.6); };
  },
  salesmanStage(S) {
    podiumSet(S); const s = salesman({ spk: null }); s.g.position.set(-2.4, 0.5, -1.4); s.g.rotation.y = 0.4; S.scene.add(s.g); const u = umbrella({ open: 0, stripes: ['#2563eb', '#facc15'] }); u.g.position.set(0, -1.3, 0.1); s.armR.add(u.g);
    const cr = [0, 1, 2].map(i => { const c = folk(i + 1, { expr: 'shock' }); c.g.position.set(-3 + i * 3, 0, 4.0); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; });
    post = (lt) => sparkleAt([[-2.4, 3.6, -1.0], [-1.6, 4.6, -1.0]], lt);
    return (lt, d) => { s.armR.rotation.x = -2.6 + Math.sin(lt * 3) * 0.1; s.setExpr('smug'); const q = ease(clamp(lt / d)); look(lerp(-3, 0, q), 4.4, lerp(12, 10.5, q), -1.4, 3.2, -1); };
  },
  salesmanCU(S) {
    podiumSet(S); const s = salesman(); s.g.position.set(0, 0.5, -0.6); S.scene.add(s.g); const u = umbrella({ open: 0, stripes: ['#2563eb', '#facc15'] }); u.g.position.set(0, -1.3, 0.1); s.armR.add(u.g); s.armR.rotation.x = -1.2;
    return (lt, d) => { s.setExpr('smug'); s.head.rotation.y = Math.sin(lt * 0.6) * 0.04; const q = ease(clamp(lt / d)); look(lerp(0.6, 0.2, q), 3.8, lerp(3.4, 2.9, q), 0, 3.6, -0.6); };
  },
  holdReact(S) {
    podiumSet(S); const r = reporter(-0.9, 3.0, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0, 3.0); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => vignette(0.3);
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(9.2, 8.9, lt / d), 0.05, 2.9, 3.0); };
  },
  openOcean(S) {
    podiumSet(S); const s = salesman({ spk: null }); s.g.position.set(0, 0.5, -0.6); S.scene.add(s.g); const u = umbrella({ open: 0, stripes: ['#2563eb', '#facc15'] }); u.g.position.set(0, -1.2, 0.1); u.g.rotation.x = Math.PI; s.armR.add(u.g); s.armR.rotation.x = -2.9; const wt = water(S, 0, '#0284c7', 80); const T = 0.3;
    post = (lt) => { if (lt > T) { ctx.save(); ctx.globalAlpha = 0.25 * clamp(lt - T); ctx.fillStyle = '#0ea5e9'; ctx.fillRect(0, 0, W, H); ctx.restore(); rainAt(W / 2, 0, W, H, lt, 0.7, 60); } };
    return (lt, d) => { u.setOpen(clamp((lt - T) / 0.2)); wt.position.y = clamp((lt - T) / d) * 3.0; s.setExpr(lt > T + 0.5 ? 'smile' : 'smug'); const q = ease(clamp(lt / d)); look(lerp(0, 1.5, q), 4.6, lerp(9, 12, q), 0, 3.0, -1, lt > T && lt < T + 0.6 ? 0.05 : 0, lt); };
  },
  mayorFlood(S) {
    mayorOffice2(S); const wt = water(S, 0.8, '#38bdf8', 12); const m = mayor({ spk: null, expr: 'flat' }); m.g.position.set(0, 0.1, -3.6); seat(m, 0.6); S.scene.add(m.g);
    return (lt, d) => { wt.position.y = 0.8 + clamp(lt / d) * 0.5 + Math.sin(lt * 2) * 0.03; m.setExpr('flat'); const q = ease(clamp(lt / d)); look(lerp(2, 1, q), 4.0, lerp(5.6, 4.8, q), 0, 2.4, -3.0); };
  },
  duckFloat(S) {
    mayorOffice2(S); const wt = water(S, 1.35, '#38bdf8', 12); const m = mayor({ spk: null, expr: 'flat' }); m.g.position.set(0, 0.1, -3.6); seat(m, 0.6); S.scene.add(m.g); const dk = duck(0.7); S.scene.add(dk);
    return (lt, d) => { rippleTick(wt, lt, 1.35); dk.position.set(lerp(-5, 5, clamp(lt / d)), 1.35, -1.0); dk.rotation.y = Math.PI / 2; dk.rotation.z = Math.sin(lt * 3) * 0.1; m.head.rotation.y = lerp(-0.8, 0.8, clamp(lt / d)); look(0.3, 2.6, 3.6, 0, 1.8, -1.6); };
  },
  mayorDuckCU(S) {
    mayorOffice2(S); const wt = water(S, 1.35, '#38bdf8', 12); const m = mayor({ expr: 'confused' }); m.g.position.set(0, 0.1, -3.6); seat(m, 0.6); S.scene.add(m.g); const dk = duck(0.6); dk.position.set(1.6, 1.35, -2.0); dk.rotation.y = -0.6; S.scene.add(dk);
    return (lt, d) => { rippleTick(wt, lt, 1.35); dk.position.y = 1.35 + Math.sin(lt * 2) * 0.05; m.head.rotation.y = 0.4; m.head.rotation.x = 0.2; const q = ease(clamp(lt / d)); look(lerp(0.7, 0.3, q), 3.4, lerp(1.4, 0.8, q), 0.3, 2.8, -3.0); };
  },
  reporterLower(S) {
    mayorOffice2(S); const wt = water(S, 1.6, '#38bdf8', 12); const r = reporter(0.0, -0.6, 0.05); S.scene.add(r.g); const dk = duck(0.5); S.scene.add(dk);
    return (lt, d) => { rippleTick(wt, lt, 1.6); dk.position.set(-2.4 + lt * 0.4, 1.6, 0.2); dk.rotation.y = Math.PI / 2; const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const q = ease(clamp(lt / d)); look(lerp(0.6, 0.3, q), 3.4, lerp(6.4, 5.8, q), 0, 2.8, -0.6); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['umbrellaPush', 2.0], ['peopleLook', 4.3], ['witnessShout', 6.1],
  ['officeRain', 8.2, { noGround: true }], ['philCU', 11.7, { noGround: true }], ['coworkers', 13.5, { noGround: true }], ['reporterRain', 14.6],
  ['bootShop', 17.3, { noGround: true }], ['shopkeeperCU', 19.9, { noGround: true }], ['bootsCU', 22.6, { noGround: true }], ['witnessStare', 24.1],
  ['summitWide', 26.9, { noGround: true }], ['mayorCU', 29.6, { noGround: true }], ['oopsOpen', 31.6, { noGround: true }], ['reporterFollow', 33.4, { noGround: true }], ['reporterCam', 34.1, { noGround: true }],
  ['salesmanStage', 38.4], ['salesmanCU', 42.9], ['holdReact', 45.6],
  ['openOcean', 47.4], ['mayorFlood', 49.4, { noGround: true }], ['duckFloat', 50.7, { noGround: true }], ['mayorDuckCU', 51.6, { noGround: true }], ['reporterLower', 54.6, { noGround: true }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['UMBRELLA', 'RAIN', 'WHY', 'LORE', 'BROKEN', 'OFFICE', 'MISTAKE', 'SPREADSHEET', 'DROWNING', 'NORMAL', 'INDOOR', 'BOOTS', 'ANKLE', 'KNEE', 'LIVING', 'HAND', 'MAYOR', 'SUMMIT', 'NOBODY', 'OPEN', 'EXPLANATION', 'SALESMAN', 'OCEAN', 'FREE', 'DUCK']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], o: ['PHIL', '#93c5fd'], k: ['SHOPKEEPER', '#86efac'], m: ['MAYOR', '#fca5a5'], s: ['UMBRELLA SALESMAN', '#fde047'] };
