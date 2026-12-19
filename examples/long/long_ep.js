
// ================= LONG-FORM: The Week Everything Broke (16:9) =================
// ---- 16:9 fixes for portrait-designed overlays ----
{ const _gm = gameMenu; gameMenu = function (lt, sel, o = {}) { ctx.save(); ctx.fillStyle = 'rgba(10,8,30,0.35)'; ctx.fillRect(0, 0, W, H); ctx.translate(W / 2, 520); ctx.scale(0.72, 0.72); ctx.translate(-W / 2, -780); _gm(lt, sel, { ...o, y: 780 }); ctx.restore(); }; }
// ---- cast & props ----
function janitor(o = {}) { const c = makeChar({ shirt: '#64748b', pants: '#475569', cap: '#334155', skin: '#e0ac69', expr: 'flat', spk: 'j', collar: '#94a3b8', acc: 'beard', ...o }); const tag = box(0.4, 0.2, 0.05, lam('#f8fafc'), false, 0.02); tag.position.set(-0.3, 2.05, 0.35); c.g.add(tag); const kc = keyChain(); kc.position.set(0.66, 1.2, 0.3); c.g.add(kc); c.keys = kc;
  if (o.mop !== false) { const mop = new THREE.Group(); const st = box(0.12, 3.6, 0.12, lam('#a16207'), true, 0.03); st.position.y = 0.6; mop.add(st); const hd = box(0.8, 0.4, 0.5, lam('#e5e7eb'), true, 0.03); hd.position.y = -1.3; mop.add(hd); mop.position.set(0, -1.1, 0.2); c.armL.add(mop); c.armL.rotation.x = -0.3; c.mop = mop; } return c; }
const RULES = ['FLOOR IS LAVA', 'DOORS TELEPORT', 'CLOUDS ARE SHEEP', 'SIGNS GO VIRAL', 'ONE BRAIN', 'REPORTERS MUST DANCE', 'GRAVITY OFF', 'CATS IN CHARGE'];
const RCOL = ['#ea580c', '#7c3aed', '#38bdf8', '#dc2626', '#f472b6', '#facc15', '#22c55e', '#0ea5e9'];
let _wheelTex = null; const wheelTexF = () => _wheelTex || (_wheelTex = canvasTex(1024, 1024, (g) => { const c = 512; for (let i = 0; i < 8; i++) { const a0 = -Math.PI / 2 + (i - 0.5) * Math.PI / 4, a1 = a0 + Math.PI / 4; g.fillStyle = RCOL[i]; g.beginPath(); g.moveTo(c, c); g.arc(c, c, 500, a0, a1); g.closePath(); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 12; g.stroke();
  g.save(); g.translate(c, c); g.rotate(-Math.PI / 2 + i * Math.PI / 4 + Math.PI / 2); g.fillStyle = '#ffffff'; g.strokeStyle = '#111'; g.lineWidth = 10; g.font = '900 46px Cap'; g.textAlign = 'center'; g.textBaseline = 'middle'; const words = RULES[i].split(' '); words.forEach((w, k) => { g.strokeText(w, 0, -300 + k * 52); g.fillText(w, 0, -300 + k * 52); }); g.restore(); }
  g.fillStyle = '#111'; g.beginPath(); g.arc(c, c, 70, 0, 7); g.fill(); g.fillStyle = '#facc15'; g.beginPath(); g.arc(c, c, 50, 0, 7); g.fill(); g.lineWidth = 18; g.strokeStyle = '#111'; g.beginPath(); g.arc(c, c, 505, 0, 7); g.stroke(); }));
function makeWheel(S, x, y, z, R = 3.4) {
  const g = new THREE.Group(); g.position.set(x, y, z); S.scene.add(g);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.3, 48), lam('#facc15')); disc.rotation.x = Math.PI / 2; const face = new THREE.Mesh(new THREE.CircleGeometry(R * 0.995, 64), new THREE.MeshToonMaterial({ map: wheelTexF(), gradientMap: grad })); face.position.z = 0.16; const spin = new THREE.Group(); spin.add(disc, face); addOutline(disc, 0.08); g.add(spin);
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; const b = mesh(new THREE.SphereGeometry(0.14, 8, 6), new THREE.MeshBasicMaterial({ color: i % 2 ? '#fde68a' : '#ffffff' }), 0.02); b.position.set(Math.cos(a) * (R + 0.15), Math.sin(a) * (R + 0.15), 0.1); spin.add(b); }
  const ptr = mesh(new THREE.ConeGeometry(0.4, 0.9, 4), lam('#dc2626'), 0.05); ptr.rotation.z = Math.PI; ptr.position.set(0, R + 0.5, 0.3); g.add(ptr);
  const st = box(0.6, y, 0.6, lam('#475569')); st.position.set(0, -y / 2, -0.3); g.add(st); const base = box(3, 0.4, 2, lam('#334155')); base.position.set(0, -y + 0.2, -0.3); g.add(base);
  const lever = new THREE.Group(); lever.position.set(R + 0.9, -y + 1.5, 0); g.add(lever); const lv = box(0.18, 1.6, 0.18, lam('#9ca3af'), true, 0.03); lv.position.y = 0.8; lever.add(lv); const kn = mesh(new THREE.SphereGeometry(0.28, 10, 8), lam('#dc2626'), 0.04); kn.position.y = 1.7; lever.add(kn);
  // disc text faces +z: cylinder top cap (index 1) faces +y, rotated to +z; rotate so segment 0 is at the top
  return { g, spin, ptr, lever, setAngle(a) { spin.rotation.z = a; } };
}
function wheelAngleFor(i) { return i * Math.PI / 4; }
// ---- sets ----
function basement(S, o = {}) {
  room(S, 18, 14, 7, '#334155', '#1f2937', { light: o.light ?? 14, ceil: '#1e293b' });
  [[-6, 5.8], [-2, 6.2], [3, 5.6]].forEach(([x, y]) => { const p = box(12, 0.3, 0.3, lam('#78716c'), true, 0.03); p.position.set(x + 3, y, -6.6); S.scene.add(p); });
  [-7.5, 7.5].forEach(x => { const p = box(0.3, 7, 0.3, lam('#78716c'), true, 0.03); p.position.set(x, 3.5, -6.6); S.scene.add(p); });
  const boiler = box(2.4, 4, 2.4, lam('#7f1d1d')); boiler.position.set(-6, 2, -5); S.scene.add(boiler); const gl = box(0.8, 0.5, 0.1, new THREE.MeshBasicMaterial({ color: '#fb923c' }), false, 0.03); gl.position.set(-6, 1.2, -3.75); S.scene.add(gl);
  const bulb = new THREE.PointLight(0xffd08a, 10, 18, 1.5); bulb.position.set(4, 6, 1); S.scene.add(bulb); const bb = mesh(new THREE.SphereGeometry(0.25, 8, 6), new THREE.MeshBasicMaterial({ color: '#fde68a' }), 0.02); bb.position.set(4, 6.3, 1); S.scene.add(bb);
  const crates = [[5.5, -5.2], [6.6, -4.0], [5.8, -2.8]].forEach(([x, z], i) => { const c = box(1.4, 1.4, 1.4, lam('#a16207')); c.position.set(x, 0.8 + (i === 2 ? 0 : 0), z); S.scene.add(c); });
  return { bulb, bb, tick(lt) { bulb.intensity = (o.light ?? 14) * 0.5 + Math.sin(lt * 23) * 0.6 + Math.sin(lt * 7) * 0.4; } };
}
function hum(lt, x, y, a = 0.6) { ctx.save(); ctx.strokeStyle = `rgba(250,204,21,${a})`; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { const r = 60 + ((lt * 90 + i * 40) % 120); ctx.beginPath(); ctx.arc(x, y, r, -0.6, 0.6); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, r, Math.PI - 0.6, Math.PI + 0.6); ctx.stroke(); } ctx.restore(); }
function plantSet(S) { sidewalk(S); const b = box(14, 7, 8, lam('#9ca3af')); b.position.set(0, 3.5, -8); S.scene.add(b); [-4, 0, 4].forEach(x => { const c = mesh(new THREE.CylinderGeometry(1.0, 1.4, 9, 10), lam('#e5e7eb'), 0.06); c.position.set(x, 8, -9); S.scene.add(c); const st = box(2.2, 0.5, 2.2, lam('#dc2626')); st.position.set(x, 11.5, -9); S.scene.add(st); }); const sg = labelBox(6, 1.0, 0.1, ['POWER PLANT'], '#1f2937', '#fde047', 100); sg.position.set(0, 5.6, -3.9); S.scene.add(sg); town(S, { rows: [[-22, 7]], minF: 1, maxF: 2, seed: 22, spacing: 9 }); }
function towerSet(S) { sidewalk(S); town(S, { rows: [[-16, 7]], minF: 1, maxF: 2, seed: 23, spacing: 9 }); const t = mesh(new THREE.CylinderGeometry(3.2, 3.2, 4, 14), lam('#60a5fa'), 0.07); t.position.set(0, 12, -6); S.scene.add(t); const rf = mesh(new THREE.ConeGeometry(3.4, 1.6, 14), lam('#2563eb'), 0.07); rf.position.set(0, 14.8, -6); S.scene.add(rf); [[-2, -2], [2, -2], [-2, 2], [2, 2]].forEach(([x, z]) => { const l = box(0.3, 10, 0.3, lam('#475569'), true, 0.03); l.position.set(x, 5, -6 + z); S.scene.add(l); }); const sg = labelBox(4, 1.0, 0.1, ['WATER'], '#ffffff', '#1d4ed8', 120); sg.position.set(0, 12.2, -2.75); S.scene.add(sg); }
function boardSet(S) { room(S, 16, 13, 7, '#e2e8f0', '#475569', { light: 22 }); const b = labelBox(9, 5, 0.2, ['MON  8:41  LAVA', 'TUE  8:41  DOORS', 'WED  8:41  SHEEP', 'THU  8:41  SIGNS', 'FRI  8:41  ONE BRAIN'], '#fef9c3', '#7c2d12', 48); b.position.set(0, 3.6, -6.3); S.scene.add(b); const st = labelBox(3, 0.8, 0.1, ['EVIDENCE'], '#dc2626', '#ffffff', 100); st.position.set(0, 6.6, -6.3); S.scene.add(st); return b; }
const clockTex = (m) => canvasTex(512, 512, (g) => { g.fillStyle = '#fef9c3'; g.beginPath(); g.arc(256, 256, 240, 0, 7); g.fill(); g.lineWidth = 18; g.strokeStyle = '#111'; g.stroke(); g.fillStyle = '#111'; g.font = '900 56px Cap'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6 - Math.PI / 2; g.fillText(String(i), 256 + Math.cos(a) * 190, 256 + Math.sin(a) * 190); } const hr = (8 + 41 / 60) * Math.PI / 6 - Math.PI / 2, mn = 41 * Math.PI / 30 - Math.PI / 2; g.lineCap = 'round'; g.lineWidth = 22; g.beginPath(); g.moveTo(256, 256); g.lineTo(256 + Math.cos(hr) * 110, 256 + Math.sin(hr) * 110); g.stroke(); g.lineWidth = 14; g.beginPath(); g.moveTo(256, 256); g.lineTo(256 + Math.cos(mn) * 170, 256 + Math.sin(mn) * 170); g.stroke(); });
// ---- title cards ----
function card(lt, d, big, small, col) { const k = back(clamp(lt / 0.35)); const out = clamp((lt - d + 0.35) / 0.35); ctx.save(); const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#1e1b4b'); g.addColorStop(1, col); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 0.18; ctx.fillStyle = '#ffffff'; for (let i = 0; i < 14; i++) { ctx.font = '900 160px Cap'; ctx.fillText('?', (i * 211 + lt * 60) % (W + 200) - 100, (i * 137) % H + 80); } ctx.globalAlpha = 1;
  ctx.translate(W / 2, H / 2 - 40); ctx.scale(k * (1 - out * 0.3), k * (1 - out * 0.3)); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  { ctx.font = '900 170px Cap'; const mw = ctx.measureText(big).width; const fs = Math.min(170, Math.floor(170 * 1650 / mw)); ctx.font = `900 ${fs}px Cap`; } ctx.lineWidth = 30; ctx.strokeStyle = '#111'; ctx.strokeText(big, 0, -40); ctx.fillStyle = '#ffffff'; ctx.fillText(big, 0, -40);
  if (small) { ctx.font = '900 78px Cap'; ctx.lineWidth = 18; ctx.strokeText(small, 0, 110); ctx.fillStyle = '#fde047'; ctx.fillText(small, 0, 110); } ctx.restore(); if (out > 0) { ctx.save(); ctx.globalAlpha = out; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
function cardShot(big, small, col) { return (S) => { post = (lt) => card(lt, CARD_D, big, small, col); return (lt, d) => { CARD_D = d; look(0, 3, 10, 0, 3, 0); }; }; }
let CARD_D = 3;
// ---- new shots ----
const LSH = {
  witnessIntro(S) { street(S, 4); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const T = 0.15;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { w.setExpr(lt < T ? 'flat' : 'angry'); if (lt > T) { w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; } w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(2.0, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(10, 7.5, easeOut(clamp(lt / 1.0))), 0.3, 3.0, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); }; },
  reporterIntro(S) { street(S, 4); const r = reporter(0.4, 1.8, -0.05); S.scene.add(r.g); const ps = peds(S, 4, 2, -12); const ss = skySheep(S, 3, 77, { y: 16, yr: 4, z: -30, zr: 10, xr: 50 });
    return (lt, d) => { walkPeds(ps, lt, 1.2); driftSheep(ss, lt, 1.5); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.armL.rotation.x = Math.sin(lt * 2) * 0.1; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(3.0, 1.0, p), 3.6, lerp(12, 9.5, p), 0.4, 3.0, 1.8); }; },
  reporterIntro2(S) { doorStreet(S); const r = reporter(0.4, 2.2, 0.1); S.scene.add(r.g);
    return (lt, d) => { r.armR.rotation.x = -1.3; r.armL.rotation.z = lt > 1.0 ? -1.0 - Math.sin(lt * 2) * 0.2 : 0; r.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(-2, 1.5, p), 3.8, lerp(10, 8.5, p), 0.4, 3.2, 1.5); }; },
  titleCard: cardShot('NOBODY KNOWS WHY', 'THE WEEK EVERYTHING BROKE', '#7c3aed'),
  cardMon: cardShot('MONDAY', 'THE FLOOR IS LAVA', '#ea580c'), cardTue: cardShot('TUESDAY', 'EVERY DOOR TELEPORTS', '#7c3aed'), cardWed: cardShot('WEDNESDAY', 'THE CLOUDS ARE SHEEP', '#0284c7'),
  cardThu: cardShot('THURSDAY', 'THE SIGNS GO VIRAL', '#dc2626'), cardFri: cardShot('FRIDAY', 'ONE SHARED BRAIN', '#db2777'), cardSat: cardShot('SATURDAY', 'THE INVESTIGATION', '#334155'),
  reporterCamSat(S) { townHall(S); const r = reporter(0.4, 2.0, 0.0); S.scene.add(r.g); post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 4));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); const z = lerp(11, 7.0, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 2.0); }; },
  witnessSat(S) { townHall(S); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g);
    return (lt, d) => { w.setExpr(lt < 0.5 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0; const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(7.6, 6.4, p), -0.6, 3.1, 2.0); }; },
  duoWalk(S) { street(S, 11); const r = reporter(0, 1.6, Math.PI / 2); S.scene.add(r.g); const w = WIT(); w.g.rotation.y = Math.PI / 2; S.scene.add(w.g);
    return (lt, d) => { r.g.position.set(-4 + lt * 1.6, 0, 1.4); r.walk(lt, 0.4); r.armR.rotation.x = -1.6; w.g.position.set(-5.6 + lt * 1.6, 0, 2.4); w.walk(lt + 0.3, 0.45); w.setExpr('worried'); r.setExpr('flat');
      look(-4 + lt * 1.6 + 1, 3.6, 11, -4 + lt * 1.6 - 0.5, 2.6, 1.8); }; },
  plant(S) { plantSet(S); const r = reporter(-2, 2.6, 0.3); S.scene.add(r.g); const w = WIT({ expr: 'confused' }); w.g.position.set(1.6, 0, 2.4); w.g.rotation.y = -0.3; S.scene.add(w.g);
    post = (lt) => { steam([[-4, 12, -9], [0, 12, -9], [4, 12, -9]], lt, 2.0); };
    return (lt, d) => { r.armR.rotation.x = -1.6; w.head.rotation.y = Math.sin(lt * 2) * 0.5; w.setExpr('confused'); const p = ease(clamp(lt / d)); look(lerp(-4, 3, p), 4.4, 16, 0, 4.6, -4); }; },
  tower(S) { towerSet(S); const r = reporter(-1.6, 2.6, 0.2); S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.6, 0, 2.4); S.scene.add(w.g);
    return (lt, d) => { r.armR.rotation.x = -1.6; r.head.rotation.x = -0.4; w.head.rotation.x = -0.4; w.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(3, -2, p), 3.0, 15, 0, lerp(5, 8, p), -4); }; },
  mapBoard(S) { boardSet(S); const r = reporter(-3.6, -3.6, 0.6); S.scene.add(r.g); const w = WIT({ expr: 'shock' }); w.g.position.set(3.6, 0.1, -3.4); w.g.rotation.y = -0.6; S.scene.add(w.g);
    post = (lt) => { sparkleAt([[-3, 5.1, -6.1], [3, 4.0, -6.1]], lt); };
    return (lt, d) => { r.armR.rotation.x = -1.6; r.armL.rotation.x = -2.4; w.armL.rotation.z = -2.2; const p = ease(clamp(lt / d)); look(lerp(-2, 1, p), 3.8, lerp(7, 5.5, p), 0, 3.6, -6); }; },
  clockCU(S) { boardSet(S); const ck = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.2, 32), [lam('#111'), new THREE.MeshToonMaterial({ map: clockTex(41), gradientMap: grad }), lam('#111')]); ck.rotation.x = Math.PI / 2; ck.position.set(0, 3.8, -5.9); S.scene.add(ck);
    const sec = box(0.04, 1.3, 0.04, lam('#dc2626'), false, 0); sec.geometry.translate(0, 0.6, 0); sec.position.set(0, 3.8, -5.75); S.scene.add(sec);
    return (lt, d) => { sec.rotation.z = -Math.floor(lt * 2) * 0.1; const p = ease(clamp(lt / d)); look(lerp(0.6, 0, p), 3.8, lerp(-0.6, -1.6, p), 0, 3.8, -5.9); }; },
  hallExt(S) { const T = townHall(S); const j = janitor({ spk: null }); S.scene.add(j.g);
    return (lt, d) => { const k = clamp(lt / d); j.g.position.set(lerp(-8, -0.5, k), 0, lerp(3, 0, k)); j.g.rotation.y = lerp(Math.PI / 2, Math.PI, clamp((k - 0.7) / 0.3)); j.walk(lt, 0.4); j.keys.jingle(lt); T.door.open(k > 0.8 ? swing(lt, d * 0.8, 0.4) : 0);
      const p = ease(k); look(lerp(-6, 2, p), 5, 18, -1, 3, -1); }; },
  janitorWalk(S) { townHall(S); const j = janitor({ spk: null }); S.scene.add(j.g);
    return (lt, d) => { j.g.position.set(-0.5, 0.5, lerp(-1.0, -3.4, clamp(lt / d))); j.g.rotation.y = Math.PI; j.walk(lt, 0.4); j.keys.jingle(lt); const p = ease(clamp(lt / d)); look(lerp(2, 1, p), 3.4, lerp(4, 5, p), -0.5, 2.8, -2.5); }; },
  witnessPeek(S) { townHall(S); const w = WIT({ expr: 'shock' }); w.g.position.set(-7.0, 0, -0.6); w.g.rotation.y = 0.9; S.scene.add(w.g); const r = reporter(-8.2, -1.0, 0.9); S.scene.add(r.g);
    return (lt, d) => { w.setExpr(lt > 1.0 ? 'smug' : 'shock'); w.armR.rotation.x = lt > 1.0 ? -2.0 : 0; w.armR.rotation.z = lt > 1.0 ? -0.4 : 0; w.head.rotation.y = Math.sin(lt * 3) * 0.2; r.armR.rotation.x = -1.6; const p = ease(clamp(lt / d)); look(lerp(-3, -4, p), 3.4, lerp(5.5, 4.5, p), -7.4, 3.0, -0.8); }; },
  stairs(S) { basement(S, { light: 8 }); const r = reporter(0, 0, Math.PI); const w = WIT({ expr: 'worried' }); S.scene.add(r.g); S.scene.add(w.g); for (let i = 0; i < 8; i++) { const s = box(3, 0.4, 0.8, lam('#57534e')); s.position.set(-4, 0.2 + i * 0.45, 2 + i * 0.8); S.scene.add(s); }
    return (lt, d) => { const k = clamp(lt / d); r.g.position.set(-4.4, lerp(3.2, 0.6, k), lerp(7.6, 2.8, k)); r.g.rotation.y = Math.PI; r.walk(lt, 0.3); r.armR.rotation.x = -1.6; w.g.position.set(-3.4, lerp(3.6, 1.0, k), lerp(8.4, 3.6, k)); w.g.rotation.y = Math.PI; w.walk(lt + 0.3, 0.3);
      look(2.5, 4.5, 2, -4, 2.6, 4); }; },
  basementDoor(S) { const B = basement(S); const d = makeDoor({ kind: 'dark', sign: ['DO NOT', 'SPIN'], signSize: 70, color: '#7f1d1d', inset: '#991b1b', signBg: '#fde047' }); d.g.position.set(2, 0.1, -6.85); S.scene.add(d.g);
    post = (lt) => { hum(lt, ...proj(2, 2.4, -6.6).slice(0, 2), 0.5); };
    return (lt, d2) => { B.tick(lt); const p = ease(clamp(lt / d2)); look(lerp(-3, 0, p), 3.4, lerp(4, 1.5, p), 2, 2.6, -6.8, 0.01, lt); }; },
  basementWitness(S) { const B = basement(S); const w = WIT({ expr: 'worried' }); w.g.position.set(-0.6, 0.1, -1.0); w.g.rotation.y = 0.3; S.scene.add(w.g); const r = reporter(1.8, -1.6, -0.3); S.scene.add(r.g);
    post = (lt) => { hum(lt, W * 0.7, H * 0.35, 0.4); sweat(lt, -0.2, 3.9, -0.7, 0.4); };
    return (lt, d) => { B.tick(lt); w.head.rotation.y = Math.sin(lt * 2.5) * 0.5; w.armL.rotation.z = -0.8; r.armR.rotation.x = -1.6; const p = ease(clamp(lt / d)); look(lerp(0.4, 0, p), 3.4, lerp(4.4, 3.6, p), 0.2, 3.0, -1.2); }; },
  doorOpen(S) { const B = basement(S); const d = makeDoor({ kind: 'closet', sign: ['DO NOT', 'SPIN'], signSize: 70, color: '#7f1d1d', inset: '#991b1b', signBg: '#fde047' }); d.g.position.set(2, 0.1, -6.85); S.scene.add(d.g); const r = reporter(1.2, -4.2, Math.PI); S.scene.add(r.g); const w = WIT({ expr: 'shock' }); w.g.position.set(3.2, 0.1, -4.0); w.g.rotation.y = Math.PI; S.scene.add(w.g);
    post = (lt) => { if (lt > 0.8) glowRays(...proj(2, 2.2, -6.8).slice(0, 2), 0.6 * clamp((lt - 0.8) / 0.4)); };
    return (lt, d2) => { B.tick(lt); d.open(swing(lt, 0.8, 0.6)); r.armL.rotation.x = lt > 0.6 ? -1.4 : 0; const p = ease(clamp(lt / d2)); look(lerp(2, 2.2, p), 3.6, lerp(3, 1.5, p), 2, 2.4, -6.8); }; },
  wheelReveal(S) { const B = basement(S, { light: 18 }); const Wl = makeWheel(S, 0, 4.2, -4.5); const j = janitor({ spk: null }); j.g.position.set(4.6, 0.1, -3.4); j.g.rotation.y = -0.4; S.scene.add(j.g);
    post = (lt) => { glowRays(...proj(0, 4.2, -4.4).slice(0, 2), 0.55); sparkleAt([[-3, 7, -4], [3, 7, -4], [0, 8, -4]], lt); };
    return (lt, d) => { B.tick(lt); Wl.setAngle(Math.sin(lt * 0.4) * 0.05); j.setExpr('flat'); j.keys.jingle(lt, 0.3); const p = easeOut(clamp(lt / d)); look(lerp(0, 0.5, p), lerp(2.2, 3.6, p), lerp(6, 10, p), 0, lerp(5.5, 4.2, p), -4.5); }; },
  wheelPan(S) { const B = basement(S, { light: 18 }); const Wl = makeWheel(S, 0, 4.2, -4.5);
    return (lt, d) => { B.tick(lt); Wl.setAngle(0); const a = lerp(-1.4, 1.4, ease(clamp(lt / d))); look(Math.cos(a) * 2.6, 4.2 + Math.sin(a) * 2.6, -0.4, Math.cos(a) * 2.2, 4.2 + Math.sin(a) * 2.2, -4.5); }; },
  janitorCU(S) { const B = basement(S, { light: 18 }); const Wl = makeWheel(S, -3.5, 4.2, -5.5); const j = janitor(); j.g.position.set(0.6, 0.1, -2.0); j.g.rotation.y = -0.2; S.scene.add(j.g);
    return (lt, d) => { B.tick(lt); j.setExpr('flat'); j.armR.rotation.z = lt < 1.0 ? 2.6 + Math.sin(lt * 10) * 0.25 : 0.1; j.keys.jingle(lt, 0.2); const p = ease(clamp(lt / d)); look(lerp(1.6, 1.0, p), 3.3, lerp(3.4, 2.8, p), 0.3, 3.0, -2.0); }; },
  reporterAsk(S) { const B = basement(S, { light: 18 }); makeWheel(S, 3.5, 4.2, -5.5); const r = reporter(-0.6, -1.6, 0.4); S.scene.add(r.g);
    return (lt, d) => { B.tick(lt); r.armR.rotation.x = -1.6; r.armR.rotation.z = -0.3; r.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.3, lerp(2.6, 2.0, p), -0.4, 3.0, -1.6); }; },
  janitorCU2(S) { const B = basement(S, { light: 18 }); makeWheel(S, -3.5, 4.2, -5.5); const j = janitor(); j.g.position.set(0.6, 0.1, -2.0); j.g.rotation.y = -0.4; S.scene.add(j.g);
    return (lt, d) => { B.tick(lt); j.setExpr(lt > 2 ? 'smug' : 'flat'); j.armR.rotation.x = -1.0 + Math.sin(lt * 2) * 0.2; j.armR.rotation.z = -0.6; j.head.rotation.y = -0.3 + Math.sin(lt) * 0.1; const p = ease(clamp(lt / d)); look(lerp(2.2, 1.4, p), 3.4, lerp(4.0, 3.4, p), -0.2, 3.1, -2.4); }; },
  wheelSpinDemo(S) { const B = basement(S, { light: 18 }); const Wl = makeWheel(S, 0, 4.2, -4.5); const j = janitor({ spk: 'j', mop: false }); j.g.position.set(4.6, 0.1, -3.6); j.g.rotation.y = -0.8; S.scene.add(j.g);
    return (lt, d) => { B.tick(lt); const sp = Math.max(0, lt - 0.6); Wl.setAngle(sp * 6 * Math.exp(-sp * 0.5)); Wl.lever.rotation.z = lt > 0.4 && lt < 0.9 ? 0.9 : 0; j.armR.rotation.x = lt < 0.9 ? -1.4 : -0.3; j.armR.rotation.z = lt < 0.9 ? 0.6 : 0; j.setExpr('smug');
      const p = ease(clamp(lt / d)); look(lerp(1, 2, p), 4.6, lerp(10.5, 9.5, p), 1, 4.0, -4.5); }; },
  witnessAngry(S) { const B = basement(S, { light: 18 }); const w = WIT({ expr: 'angry' }); w.g.position.set(-0.4, 0.1, -1.4); S.scene.add(w.g);
    post = (lt) => { shockLines(...proj(-0.4, 3.1, -1.4).slice(0, 2), lt, '#fca5a5'); };
    return (lt, d) => { B.tick(lt); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.x = -2.0 + Math.sin(lt * 10) * 0.3; w.g.position.y = 0.1 + Math.abs(Math.sin(lt * 7)) * 0.15; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.3, lerp(2.8, 2.2, p), -0.4, 3.0, -1.4, 0.03, lt); }; },
  janitorShrug(S) { const B = basement(S, { light: 18 }); makeWheel(S, -3.5, 4.2, -5.5); const j = janitor(); j.g.position.set(0.6, 0.1, -2.0); S.scene.add(j.g);
    return (lt, d) => { B.tick(lt); const s = Math.abs(Math.sin(lt * 1.4)); j.armL.rotation.z = -0.6 - s * 0.8; j.armR.rotation.z = 0.6 + s * 0.8; j.armR.rotation.x = -0.5; j.head.rotation.z = Math.sin(lt * 1.4) * 0.12; j.setExpr('smug'); const p = ease(clamp(lt / d)); look(lerp(0.8, 0.3, p), 3.4, lerp(3.4, 2.9, p), 0.4, 3.0, -2.0); }; },
  holdBasement(S) { const B = basement(S, { light: 16 }); const r = reporter(-0.9, -1.0, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0.1, -1.0); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => vignette(0.35); return (lt, d) => { B.tick(lt); r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(5.2, 5.0, lt / d), 0.05, 2.9, -1.0); }; },
  reporterAsk2(S) { return LSH.reporterAsk(S); },
  janitorOffer(S) { const B = basement(S, { light: 18 }); const Wl = makeWheel(S, -2.6, 4.2, -5.0); const j = janitor({ mop: false }); j.g.position.set(1.4, 0.1, -3.0); j.g.rotation.y = -0.5; S.scene.add(j.g);
    return (lt, d) => { B.tick(lt); j.armL.rotation.x = -1.4; j.armL.rotation.z = -0.9; j.setExpr('smile'); j.armR.rotation.z = 0.2; const p = ease(clamp(lt / d)); look(lerp(3, 2.4, p), 3.8, lerp(6, 5, p), -0.4, 3.6, -3.6); }; },
  reporterSpin(S) { const B = basement(S, { light: 18 }); const Wl = makeWheel(S, 0, 4.2, -4.5); const r = reporter(4.4, -3.2, -0.6); S.scene.add(r.g);
    return (lt, d) => { B.tick(lt); const k = clamp((lt - 0.5) / 0.5); r.armL.rotation.x = -1.6 + k * 0.8; Wl.lever.rotation.z = k * 0.9; Wl.setAngle(Math.max(0, lt - 0.9) * 8); r.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(6, 5, p), 3.6, lerp(4, 3.2, p), 3.2, 2.6, -4); }; },
  wheelSpinBig(S) { const B = basement(S, { light: 18 }); const Wl = makeWheel(S, 0, 4.2, -4.5); post = (lt) => speedLines(lt, 0.35);
    return (lt, d) => { B.tick(lt); Wl.setAngle(0.5 + lt * 9); look(0, 4.2, lerp(6.5, 5.5, clamp(lt / d)), 0, 4.2, -4.5, 0.02, lt); }; },
  wheelSlow(S) { const B = basement(S, { light: 18 }); const Wl = makeWheel(S, 0, 4.2, -4.5); const target = 8 * Math.PI * 2 + wheelAngleFor(5);
    post = (lt) => vignette(0.35 * clamp(lt / 2));
    return (lt, d) => { B.tick(lt); const k = easeOut(clamp(lt / d)); Wl.setAngle(lerp(target - 9, target - 0.35, k)); look(0, 6.2, lerp(3.0, 2.4, clamp(lt / d)), 0, 6.6, -4.5); }; },
  wheelLand(S) { const B = basement(S, { light: 18 }); const Wl = makeWheel(S, 0, 4.2, -4.5); const target = 8 * Math.PI * 2 + wheelAngleFor(5);
    post = (lt) => { if (lt > 0.6) { sparks(W / 2, 260, lt, 0.6, 0.6); impactFlash(lt, 0.6); } };
    return (lt, d) => { B.tick(lt); const k = easeOut(clamp(lt / 0.6)); Wl.setAngle(lerp(target - 0.35, target, k)); look(0, 6.2, 2.4, 0, 6.6, -4.5, lt > 0.6 && lt < 0.9 ? 0.05 : 0, lt); }; },
  reporterDance(S) { const B = basement(S, { light: 20 }); makeWheel(S, -3.5, 4.2, -5.5); const r = reporter(0.6, -1.6, 0); S.scene.add(r.g);
    post = (lt) => { sparkleAt([[-0.6, 4.4, -1.4], [1.8, 3.8, -1.4]], lt); glowRays(...proj(0.6, 3, -1.6).slice(0, 2), 0.3); };
    return (lt, d) => { B.tick(lt); const b = Math.sin(lt * 8); r.g.position.y = Math.abs(b) * 0.25; r.g.rotation.y = Math.sin(lt * 4) * 0.5; r.armL.rotation.z = -1.8 - b * 0.7; r.armR.rotation.x = -1.3 + Math.cos(lt * 8) * 0.5; r.legL.rotation.x = b * 0.5; r.legR.rotation.x = -b * 0.5; r.head.rotation.z = b * 0.15; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(2, -1, p), 3.4, lerp(6.5, 5.5, p), 0.6, 2.4, -1.6); }; },
  townDance(S) { townHall(S); const cs = [-6, -3, 0, 3, 6].map((x, i) => { const c = i === 2 ? reporter(0, 0, 0) : (i === 4 ? mayor({ spk: null, expr: 'smile' }) : folk(i, { expr: 'smile' })); c.g.position.set(x, 0, 2.4); S.scene.add(c.g); return c; });
    post = (lt) => confettiFall(lt, 0, 50);
    return (lt, d) => { cs.forEach((c, i) => { const b = Math.sin(lt * 8 + i); c.g.position.y = Math.abs(b) * 0.3; c.armL.rotation.z = -1.8 - b * 0.7; c.armR.rotation.z = 1.8 + Math.cos(lt * 8 + i) * 0.7; c.legL.rotation.x = b * 0.4; c.legR.rotation.x = -b * 0.4; if (i === 2) c.setExpr('flat'); });
      const p = ease(clamp(lt / d)); look(lerp(-4, 4, p), 4.2, 14, 0, 2.8, 1); }; },
  janitorWave(S) { const B = basement(S, { light: 18 }); const Wl = makeWheel(S, -3.0, 4.2, -5.2); const j = janitor({ mop: false }); j.g.position.set(1.0, 0.1, -2.2); S.scene.add(j.g);
    return (lt, d) => { B.tick(lt); j.armR.rotation.z = 2.6 + Math.sin(lt * 10) * 0.3; j.setExpr('smile'); j.keys.jingle(lt); Wl.setAngle(wheelAngleFor(5)); const p = ease(clamp(lt / d)); look(lerp(1.6, 1.0, p), 3.4, lerp(4.6, 4.0, p), 0, 3.4, -3.0); }; },
  reporterLowerFinal(S) { const B = basement(S, { light: 18 }); const Wl = makeWheel(S, 2.6, 4.2, -5.2); const r = reporter(-0.8, -1.0, 0.1); S.scene.add(r.g); const j = janitor({ spk: null, mop: false }); j.g.position.set(-3.6, 0.1, -3.2); j.g.rotation.y = 0.5; S.scene.add(j.g);
    return (lt, d) => { B.tick(lt); Wl.setAngle(wheelAngleFor(5)); j.armR.rotation.z = 2.4 + Math.sin(lt * 9) * 0.3; j.setExpr('smile'); const k = easeOut(clamp((lt - 0.6) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.6 ? lerp(0, 0.2, ease(clamp((lt - 0.6) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(-0.4, -0.6, p), 3.6, lerp(7.6, 6.8, p), -0.6, 3.2, -1.6); }; },
};
// ---- assemble ----
const EPS = { lava: EP_lava, doors: EP_doors, sheep: EP_sheep, signs: EP_signs, brain: EP_brain };
const SHOTS = { endCardShot };
const OPTS = {};
Object.entries(EPS).forEach(([k, E]) => { Object.entries(E.SHOTS).forEach(([n, f]) => { SHOTS[k + '.' + n] = f; }); E.PLAN.forEach(([n, t, o]) => { OPTS[k + '.' + n] = o || {}; }); });
Object.entries(LSH).forEach(([n, f]) => { SHOTS['L.' + n] = f; });
['basementDoor', 'basementWitness', 'doorOpen', 'wheelReveal', 'wheelPan', 'janitorCU', 'reporterAsk', 'janitorCU2', 'wheelSpinDemo', 'witnessAngry', 'janitorShrug', 'holdBasement', 'reporterAsk2', 'janitorOffer', 'reporterSpin', 'wheelSpinBig', 'wheelSlow', 'wheelLand', 'reporterDance', 'janitorWave', 'reporterLowerFinal', 'stairs', 'mapBoard', 'clockCU', 'titleCard', 'cardMon', 'cardTue', 'cardWed', 'cardThu', 'cardFri', 'cardSat'].forEach(n => OPTS['L.' + n] = { noGround: true });
const PLAN = PLAN_RAW.map(([n, t]) => { if (!SHOTS[n]) console.log('MISSING SHOT ' + n); return [n, t, OPTS[n] || {}]; });
const BLACK_AT = PLAN_RAW[PLAN_RAW.length - 1][1];
const HL = new Set([].concat(...Object.values(EPS).map(E => [...E.HL]), ['RULES', 'REALITY', 'WEEK', 'CHAOS', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'EXPLANATION', 'JANITOR', 'BASEMENT', 'WHEEL', 'SPIN', 'DANCE', 'EIGHT', 'FORTY-ONE', 'HUM']));
const CH_T = ['L.cardMon', 'L.cardTue', 'L.cardWed', 'L.cardThu', 'L.cardFri', 'L.cardSat'].map(n => (PLAN_RAW.find(p => p[0] === n) || [0, 9999])[1]);
const BASE_SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], m: ['MAYOR', '#fca5a5'], j: ['JANITOR', '#cbd5e1'] };
const CH_SPK = [{}, EP_lava.SPK, EP_doors.SPK, EP_sheep.SPK, EP_signs.SPK, EP_brain.SPK, {}];
function SPKT(t) { let i = 0; while (i < CH_T.length && t >= CH_T[i] - 0.5) i++; return { ...CH_SPK[i], ...BASE_SPK }; }
