
// ================= Episode 45: The town has one shared brain =================
function drawIcon(g, icon, s) {
  g.save(); g.lineWidth = 8 * s; g.strokeStyle = '#111'; g.lineJoin = 'round';
  if (icon === 'noodles') { g.fillStyle = '#ef4444'; g.beginPath(); g.moveTo(-70 * s, -5 * s); g.lineTo(70 * s, -5 * s); g.quadraticCurveTo(60 * s, 70 * s, 0, 70 * s); g.quadraticCurveTo(-60 * s, 70 * s, -70 * s, -5 * s); g.fill(); g.stroke(); g.strokeStyle = '#fde68a'; g.lineWidth = 10 * s; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 22 * s, -5 * s); g.bezierCurveTo((i * 22 - 15) * s, -40 * s, (i * 22 + 15) * s, -50 * s, i * 22 * s, -80 * s); g.stroke(); } g.strokeStyle = '#7c2d12'; g.lineWidth = 8 * s; g.beginPath(); g.moveTo(30 * s, -95 * s); g.lineTo(70 * s, 10 * s); g.moveTo(48 * s, -100 * s); g.lineTo(80 * s, 5 * s); g.stroke(); }
  else if (icon === 'seven' || icon === 'q') { g.font = `900 ${150 * s}px Cap`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = icon === 'q' ? '#a855f7' : '#2563eb'; g.strokeText(icon === 'q' ? '?' : '7', 0, 6 * s); g.fillText(icon === 'q' ? '?' : '7', 0, 6 * s); }
  else if (icon === 'bulb') { g.fillStyle = '#fde047'; g.beginPath(); g.arc(0, -15 * s, 50 * s, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#9ca3af'; g.fillRect(-25 * s, 30 * s, 50 * s, 30 * s); g.strokeRect(-25 * s, 30 * s, 50 * s, 30 * s); }
  else if (icon === 'garlic') { g.rotate(-0.25); g.fillStyle = '#f59e0b'; g.beginPath(); g.roundRect(-90 * s, -30 * s, 180 * s, 60 * s, 26 * s); g.fill(); g.stroke(); g.fillStyle = '#fde68a'; g.beginPath(); g.roundRect(-75 * s, -18 * s, 150 * s, 30 * s, 14 * s); g.fill(); g.fillStyle = '#16a34a'; for (let i = 0; i < 9; i++) g.fillRect((-65 + i * 16) * s, (-12 + (i % 3) * 7) * s, 6 * s, 6 * s); }
  g.restore();
}
function thought(x, y, r, icon, lt, t0 = 0, tail = null) {
  if (lt < t0) return; const s = back(clamp((lt - t0) / 0.3)); ctx.save(); ctx.translate(x, y + Math.sin(lt * 2) * 6); ctx.scale(s, s);
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 9;
  const P = [[0, 0, 1], [-0.75, 0.15, 0.6], [0.75, 0.15, 0.6], [-0.4, -0.45, 0.6], [0.4, -0.45, 0.62], [-0.45, 0.5, 0.55], [0.45, 0.5, 0.55]];
  ctx.beginPath(); P.forEach(([a, b, k]) => { ctx.moveTo(a * r + k * r * 0.7, b * r); ctx.arc(a * r, b * r, k * r * 0.7, 0, 7); }); ctx.stroke(); ctx.beginPath(); P.forEach(([a, b, k]) => { ctx.moveTo(a * r + k * r * 0.7, b * r); ctx.arc(a * r, b * r, k * r * 0.7, 0, 7); }); ctx.fill();
  drawIcon(ctx, icon, r / 150); ctx.restore();
  if (tail) { ctx.save(); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; const [tx, ty] = tail; for (let i = 1; i <= 3; i++) { const k = i / 4; ctx.beginPath(); ctx.arc(lerp(x, tx, 0.55 + k * 0.4), lerp(y + r * 0.6, ty, 0.55 + k * 0.4), 18 - i * 4, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
}
function links(heads, bx, by, lt, col = 'rgba(168,85,247,0.85)') { ctx.save(); ctx.setLineDash([14, 14]); ctx.lineDashOffset = -lt * 80; ctx.strokeStyle = col; ctx.lineWidth = 7; heads.forEach(([x, y, z]) => { const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + bx) / 2, Math.min(sy, by) - 80, bx, by); ctx.stroke(); }); ctx.restore(); }
function sleepyGuy(o = {}) { const c = makeChar({ shirt: '#f9a8d4', pants: '#f9a8d4', hair: '#a16207', skin: '#e0ac69', expr: 'flat', spk: 'z', shoes: '#60a5fa', collar: '#fbcfe8', belt: '#f472b6', ...o }); const cap = box(0.9, 0.5, 0.9, lam('#f472b6')); cap.position.set(0.1, 1.42, -0.1); cap.rotation.z = -0.3; c.head.add(cap); const pom = box(0.3, 0.3, 0.3, lam('#ffffff'), false, 0.03); pom.position.set(0.55, 1.55, -0.1); c.head.add(pom); const gb = garlicBread(); gb.position.set(0, -1.3, 0.3); c.armR.add(gb); c.bread = gb; return c; }
function garlicBread(s = 1) { const g = new THREE.Group(); const b = box(1.2, 0.34, 0.5, lam('#f59e0b'), true, 0.03); g.add(b); const t = box(1.05, 0.06, 0.38, lam('#fde68a'), false, 0); t.position.y = 0.19; g.add(t); for (let i = 0; i < 6; i++) { const p = box(0.06, 0.03, 0.06, lam('#16a34a'), false, 0); p.position.set(-0.4 + i * 0.16, 0.23, (i % 2) * 0.1 - 0.05); g.add(p); } g.scale.setScalar(s); return g; }
function noodleStand(S, x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); const ct = box(5, 1.3, 1.4, lam('#b91c1c')); ct.position.y = 0.65; g.add(ct); const rf = box(5.6, 0.3, 2.4, lam('#fde047')); rf.position.set(0, 3.6, 0.2); g.add(rf); [-2.5, 2.5].forEach(px => { const p = box(0.16, 3.4, 0.16, lam('#7c2d12'), true, 0.03); p.position.set(px, 1.8, -0.4); g.add(p); }); const sg = labelBox(3.4, 0.8, 0.1, ['NOODLES'], '#b91c1c', '#fde047', 110); sg.position.set(0, 4.2, 1.0); g.add(sg); const pots = [-1.4, 0, 1.4].map(px => { const p = mesh(new THREE.CylinderGeometry(0.4, 0.35, 0.5, 10), lam('#9ca3af'), 0.03); p.position.set(px, 1.55, 0); g.add(p); return p; }); S.scene.add(g); return g; }
function chef(o = {}) { const c = makeChar({ shirt: '#ffffff', pants: '#111827', bald: true, skin: '#c68642', expr: 'shock', spk: null, ...o }); const hat = box(0.95, 0.8, 0.95, lam('#ffffff')); hat.position.y = 1.4; c.head.add(hat); return c; }
function tickets(x, y, lt, t0, n = 12) { if (lt < t0) return; ctx.save(); for (let i = 0; i < n; i++) { const k = ((lt - t0) * 0.9 + i / n) % 1; const a = i * 0.8; ctx.save(); ctx.translate(x + Math.cos(a) * k * 420, y - Math.sin(a) * k * 260 - k * 120); ctx.rotate(lt * 2 + i); ctx.globalAlpha = 1 - k; ctx.fillStyle = '#fef9c3'; ctx.strokeStyle = '#111'; ctx.lineWidth = 5; ctx.fillRect(-36, -50, 72, 100); ctx.strokeRect(-36, -50, 72, 100); ctx.fillStyle = '#b91c1c'; ctx.fillRect(-24, -30, 48, 8); ctx.fillRect(-24, -10, 36, 8); ctx.restore(); } ctx.restore(); }
function aptBlock(S) { sidewalk(S); town(S, { rows: [[-18, 7]], minF: 2, maxF: 3, seed: 15, spacing: 9 }); const b = box(10, 9, 5, lam('#fbcfe8')); b.position.set(0, 4.5, -4); S.scene.add(b); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const w = box(1.4, 1.4, 0.1, lam(r === 1 && c === 1 ? '#fde68a' : '#8fd3f7'), false, 0.05); w.position.set(-3 + c * 3, 3 + r * 2.4, -1.45); S.scene.add(w); } const d = makeDoor({ kind: 'dark', w: 1.6, h: 3.4, color: '#be185d' }); d.g.position.set(0, 0, -1.45); S.scene.add(d.g); const mat = labelBox(2.0, 0.5, 0.1, ['ZZZ'], '#f9a8d4', '#111', 100); mat.rotation.x = -Math.PI / 2; mat.position.set(0, 0.06, -0.4); S.scene.add(mat); [[-14, -10, 1.6], [12, -14, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 22, cz, s)); return { door: d }; }
function garlicBakery(S, k = 1) { const d = shopFront(S, 0, -1.5, '#fde68a', 'bakery', { door: '#b45309' }); d.open(0.8); const sg = labelBox(6, 1.1, 0.12, ['GARLIC BREAD'], '#b45309', '#fef3c7', 110); sg.position.set(0, 7.6, -1.4); sg.scale.setScalar(Math.max(0.01, k)); S.scene.add(sg); [-2, 2].forEach(x => { const gb = garlicBread(1.3); gb.position.set(x, 2.0, -1.2); S.scene.add(gb); }); return { sign: sg, door: d }; }
// ---------- shots ----------
const HEADS = (cs) => cs.map(c => [c.g.position.x, c.g.position.y + 3.6 * (c.g.scale.y || 1), c.g.position.z]);
const SHOTS = {
  townWide(S) {
    street(S, 4); const cs = [-6, -2, 2, 6].map((x, i) => { const c = folk(i, { expr: 'neutral' }); c.g.position.set(x, 0, 1.4 + (i % 2)); c.g.rotation.y = i % 2 ? -Math.PI / 2 : Math.PI / 2; S.scene.add(c.g); return c; }); const T = 1.0;
    post = (lt) => { if (lt > T) { links(HEADS(cs), W / 2, 380, lt); thought(W / 2, 330, 120, 'q', lt, T); } };
    return (lt, d) => { cs.forEach((c, i) => { if (lt < T) { c.g.position.x += (i % 2 ? -1 : 1) * 0.02; c.walk(lt + i, 0.45); } else { c.legL.rotation.x = c.legR.rotation.x = 0; c.g.rotation.y = 0; c.head.rotation.x = -0.3; c.setExpr('confused'); } });
      const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6, 4.6, p), lerp(28, 18, p), 0, 3.4, 0); };
  },
  bubblePush(S) {
    street(S, 4); const cs = [-4, -1.3, 1.3, 4].map((x, i) => { const c = folk(i, { expr: 'confused' }); c.g.position.set(x, 0, 1.6); S.scene.add(c.g); return c; });
    post = (lt) => { links(HEADS(cs), W / 2, 420, lt); thought(W / 2, 360, 140 + lt * 30, 'q', lt, 0); };
    return (lt, d) => { cs.forEach((c, i) => { c.head.rotation.x = -0.35; c.head.rotation.y = Math.sin(lt * 2) * 0.2; });
      const p = easeOut(clamp(lt / d)); look(0, lerp(3.5, 4.5, p), lerp(13, 9, p), 0, lerp(3.4, 4.6, p), 1.6); };
  },
  syncTurn(S) {
    street(S, 4); const cs = [-2.8, 0, 2.8].map((x, i) => { const c = folk(i + 2, { expr: 'neutral' }); c.g.position.set(x, 0, 1.6); S.scene.add(c.g); return c; });
    return (lt, d) => { const k = Math.floor(lt / 0.45) % 3; cs.forEach(c => { c.head.rotation.y = [-0.7, 0.7, 0][k]; c.armR.rotation.z = k === 2 ? 2.6 : 0; c.setExpr(k === 2 ? 'shock' : 'neutral'); });
      const p = ease(clamp(lt / d)); look(lerp(0.6, -0.4, p), 3.4, lerp(10.5, 9.2, p), 0, 2.9, 1.6); };
  },
  witnessShout(S) {
    street(S, 4); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const T = 0.4;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); thought(W * 0.7, 380, 100, 'q', lt, 0, proj(0.3, 3.8, 1.6)); };
    return (lt, d) => { if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.4, 3.1, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  noodleStreet(S) {
    street(S, 4); noodleStand(S, 0, -1.0); const ch = chef(); ch.g.position.set(0, 0, -1.9); S.scene.add(ch.g);
    const cs = [-4, -2, 0, 2, 4].map((x, i) => { const c = folk(i, { expr: 'neutral' }); c.g.position.set(x, 0, 2.4 + (i % 2) * 0.8); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; }); const T = 1.6;
    post = (lt) => { if (lt > T) { links(HEADS(cs), W / 2, 330, lt); thought(W / 2, 300, 110, 'noodles', lt, T); } };
    return (lt, d) => { cs.forEach(c => { c.armR.rotation.z = lt > T ? 2.8 : 0; }); ch.setExpr(lt > T + 0.3 ? 'shock' : 'smile');
      const p = ease(clamp(lt / d)); look(lerp(-3, 2, p), 4.8, lerp(13, 12, p), 0, 2.6, 0.5); };
  },
  noodleChorus(S) {
    street(S, 4); noodleStand(S, 0, -1.0); const cs = [-2.6, 0, 2.6].map((x, i) => { const c = folk(i + 1, { expr: 'smile', spk: 'c' }); c.g.position.set(x, 0, 2.2); c.g.rotation.y = -(i - 1) * 0.3; S.scene.add(c.g); return c; });
    post = (lt) => { links(HEADS(cs), W / 2, 330, lt); thought(W / 2, 300, 110, 'noodles', lt, -1); };
    return (lt, d) => { cs.forEach(c => { c.armR.rotation.z = 2.8; c.head.rotation.y = 0; }); const p = ease(clamp(lt / d)); look(lerp(1, -1, p), 3.6, lerp(10, 9, p), 0, 3.2, 1.8); };
  },
  chefCU(S) {
    street(S, 4); noodleStand(S, 0, -1.0); const ch = chef(); ch.g.position.set(0, 0, -1.9); S.scene.add(ch.g);
    post = (lt) => { tickets(W / 2, 900, lt, 0.1); sweat(lt, 0.4, 3.9, -1.6, 0.2); };
    return (lt, d) => { ch.armL.rotation.z = -2.4 - Math.sin(lt * 10) * 0.3; ch.armR.rotation.z = 2.4 + Math.sin(lt * 10) * 0.3; ch.setExpr('shock'); const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.6, lerp(3.4, 2.9, p), 0, 3.2, -1.9); };
  },
  reporterStreet(S) {
    street(S, 4); noodleStand(S, -4, -1.5); const r = reporter(0.8, 1.8, -0.05); S.scene.add(r.g); const ps = peds(S, 3, 2, -10);
    post = (lt) => { if (lt < 0.3) star(...proj(1.7, 3.1, 2.6).slice(0, 2), 70, 1); };
    return (lt, d) => { walkPeds(ps, lt, 1.2); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(1.6, 0.8, p), 3.6, lerp(10.0, 8.4, p), 0.6, 2.9, 1.8); };
  },
  classWide(S) {
    const C = classroom(S); C.kids.forEach(k => k.spk = 'c'); const t = teacher({ spk: null }); t.g.position.set(-2.2, 0.1, -4.4); t.g.rotation.y = 0.3; S.scene.add(t.g);
    post = (lt) => { links(C.kids.map(k => [k.g.position.x, 2.7, k.g.position.z]), W / 2, 300, lt); thought(W / 2, 260, 90, 'q', lt, 0.4); };
    return (lt, d) => { t.armR.rotation.x = -2.4; t.setExpr('smile'); C.kids.forEach((k, i) => { k.head.rotation.y = 0; k.head.rotation.x = -0.1; k.armR.rotation.z = lt > 1.6 ? 2.6 : 0; });
      const p = ease(clamp(lt / d)); look(lerp(-3, 2, p), 5.2, lerp(9, 8, p), 0, 2.8, -3); };
  },
  kidsChorus(S) {
    const C = classroom(S); C.kids.forEach(k => { k.spk = 'c'; k.setExpr('smile'); });
    post = (lt) => { links(C.kids.map(k => [k.g.position.x, 2.7, k.g.position.z]), W / 2, 300, lt); thought(W / 2, 260, 110, 'seven', lt, 0); };
    return (lt, d) => { C.kids.forEach((k, i) => { k.g.rotation.y = 0; k.armR.rotation.z = 2.8; k.g.position.y = 0.05 + Math.abs(Math.sin(lt * 8)) * 0.1; });
      const p = ease(clamp(lt / d)); look(lerp(-0.5, 0.5, p), 4.0, lerp(5.6, 5.2, p), 0, 2.2, 0.6); };
  },
  teacherCU(S) {
    classroom(S); const t = teacher({ spk: 't', expr: 'confused' }); t.g.position.set(-0.8, 0.1, -3.8); t.g.rotation.y = 0.15; S.scene.add(t.g);
    return (lt, d) => { t.setExpr(lt < 1.0 ? 'shock' : 'flat'); t.armR.rotation.x = -1.4 + Math.sin(lt * 3) * 0.1; t.head.rotation.z = Math.sin(lt * 1.5) * 0.06;
      const p = ease(clamp(lt / d)); look(lerp(0.0, -0.4, p), 3.3, lerp(0.6, 0.1, p), -0.8, 3.0, -3.8); };
  },
  witnessStare(S) {
    street(S, 4); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g);
    post = (lt) => { thought(W * 0.72, 360, 90, 'seven', lt, 0, proj(-0.6, 3.9, 2.0)); };
    return (lt, d) => { w.setExpr(lt < 0.7 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.7 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(7.6, 6.4, p), -0.6, 3.1, 2.0); };
  },
  mayorOffice(S) {
    room(S, 12, 11, 6.5, '#dbeafe', '#7c2d12', { light: 22 }); const dk = box(4, 1.3, 1.8, lam('#7c2d12')); dk.position.set(0, 0.75, -2.4); S.scene.add(dk); const fl = labelBox(1.4, 1.0, 0.08, ['TOWN'], '#1e3a8a', '#fde047', 100); fl.position.set(-3.4, 3.8, -5.35); S.scene.add(fl);
    const m = mayor({ spk: null, expr: 'angry' }); m.g.position.set(0, 0.1, -3.6); seat(m, 0.1); S.scene.add(m.g);
    post = (lt) => { thought(W / 2, 420, 110, Math.sin(lt * 5) > 0 ? 'bulb' : 'noodles', lt, 0.2, proj(0, 4.1, -3.6)); };
    return (lt, d) => { m.armL.rotation.x = m.armR.rotation.x = -2.5; m.armL.rotation.z = -0.75; m.armR.rotation.z = 0.75; m.head.rotation.z = Math.sin(lt * 9) * 0.04; m.setExpr('angry');
      const p = ease(clamp(lt / d)); look(lerp(-2, 1, p), 4.0, lerp(6, 4.6, p), 0, 3.0, -3.6); };
  },
  mayorCU(S) {
    room(S, 12, 11, 6.5, '#dbeafe', '#7c2d12', { light: 22 }); const m = mayor({ expr: 'angry' }); m.g.position.set(0, 0.1, -3.6); seat(m, 0.1); S.scene.add(m.g);
    post = (lt) => { thought(W * 0.72, 380, 90, lt < 1.6 ? 'bulb' : 'noodles', lt, 0, proj(0.3, 3.8, -3.6)); };
    return (lt, d) => { m.armL.rotation.x = m.armR.rotation.x = -2.5; m.armL.rotation.z = -0.75; m.armR.rotation.z = 0.75; m.setExpr(lt < 1.6 ? 'angry' : 'flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.2, lerp(0.8, 0.3, p), 0, 2.8, -3.6); };
  },
  mayorFail(S) {
    room(S, 12, 11, 6.5, '#dbeafe', '#7c2d12', { light: 22 }); const m = mayor({ spk: null, expr: 'flat' }); m.g.position.set(0, 0.1, -3.6); seat(m, 0.1); S.scene.add(m.g); const bw = box(1.0, 0.5, 1.0, lam('#ef4444')); bw.position.set(0.6, 1.65, -2.4); S.scene.add(bw);
    post = (lt) => { steam([[0.6, 2.0, -2.4]], lt, 0.6); };
    return (lt, d) => { m.armR.rotation.x = -1.2 + Math.sin(lt * 8) * 0.15; m.head.rotation.x = 0.3; m.setExpr('smile'); const p = ease(clamp(lt / d)); look(lerp(1.5, 0.5, p), 3.8, lerp(4.2, 3.6, p), 0.3, 2.4, -3.0); };
  },
  reporterFollow(S) {
    aptBlock(S); const r = reporter(3, 2.6, -0.5); S.scene.add(r.g);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(4.0, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat');
      const p = ease(k); look(lerp(6.0, 3.2, p), 3.8, lerp(11.5, 10.5, p), lerp(3.0, 1.0, p), 3.4, 1); };
  },
  reporterCam(S) {
    aptBlock(S); const r = reporter(0.4, 2.2, 0.0); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat');
      const z = lerp(10.4, 7.2, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 2.2); };
  },
  thoughtTrail(S) {
    aptBlock(S); const cs = [-5, -2.5, 2.5, 5].map((x, i) => { const c = folk(i + 1, { expr: 'confused' }); c.g.position.set(x, 0, 2.6); c.g.rotation.y = Math.PI + (x > 0 ? 0.3 : -0.3); S.scene.add(c.g); return c; });
    post = (lt) => { const [wx, wy] = proj(0, 5.4, -1.4); links(HEADS(cs), wx, wy, lt, 'rgba(250,204,21,0.9)'); glowRays(wx, wy, 0.45); };
    return (lt, d) => { cs.forEach((c, i) => c.head.rotation.x = -0.3); const p = ease(clamp(lt / d)); look(lerp(-2, 1, p), lerp(4, 5, p), lerp(17, 14, p), 0, 4.6, -1.5); };
  },
  aptDoor(S) {
    const A = aptBlock(S); const z = sleepyGuy({ spk: null }); z.g.position.set(0, 0, -2.2); S.scene.add(z.g); const r = reporter(-1.6, 0.8, 0.5); S.scene.add(r.g); const w = WIT({ expr: 'shock', spk: null }); w.g.position.set(1.8, 0, 0.9); w.g.rotation.y = -0.5; S.scene.add(w.g);
    post = (lt) => { if (lt > 0.8) thought(W * 0.68, 420, 90, 'garlic', lt, 0.8, proj(0.2, 4.0, -1.8)); };
    return (lt, d) => { A.door.open(swing(lt, 0.2, 0.5)); z.g.position.z = lerp(-2.2, -1.0, ease(clamp((lt - 0.4) / 0.6))); z.armR.rotation.x = -1.0; z.setExpr('flat'); z.head.rotation.z = Math.sin(lt * 1.2) * 0.1; r.armR.rotation.x = -1.6;
      const p = ease(clamp(lt / d)); look(lerp(-0.5, 0.2, p), 3.6, lerp(9.5, 8.2, p), 0, 3.0, -0.8); };
  },
  sleepyCU(S) {
    aptBlock(S).door.open(1); const z = sleepyGuy(); z.g.position.set(0, 0, -1.0); S.scene.add(z.g);
    post = (lt) => { thought(W * 0.74, 380, 80, 'garlic', lt, 0, proj(0.3, 3.9, -1.0)); };
    return (lt, d) => { z.armR.rotation.x = -1.4; z.setExpr('flat'); z.head.rotation.z = Math.sin(lt * 1.2) * 0.08; z.head.rotation.x = Math.sin(lt * 0.8) * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.3, lerp(3.4, 2.9, p), 0, 3.0, -1.0); };
  },
  holdReact(S) {
    aptBlock(S); const r = reporter(-0.9, 1.6, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0, 1.6); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(7.8, 7.5, lt / d), 0.05, 2.9, 1.6); };
  },
  bubbleGarlic(S) {
    street(S, 4); const cs = [-5, -2, 2, 5].map((x, i) => { const c = folk(i, { expr: 'neutral' }); c.g.position.set(x, 0, 1.6 + (i % 2)); S.scene.add(c.g); return c; }); const T = 0.4;
    post = (lt) => { links(HEADS(cs), W / 2, 380, lt, 'rgba(245,158,11,0.9)'); thought(W / 2, 330, 150, 'garlic', lt, T); };
    return (lt, d) => { cs.forEach((c, i) => { c.setExpr(lt > T + 0.3 ? 'love' : 'neutral'); c.head.rotation.x = -0.35; }); const p = easeOut(clamp(lt / d)); look(0, 4.4, lerp(18, 15, p), 0, 4.2, 0); };
  },
  bakeryBuild(S) {
    street(S, 4); const B = garlicBakery(S, 0); const cs = [0, 1, 2, 3].map(i => { const c = folk(i + 1, { expr: 'smile' }); const gb = garlicBread(1.0); gb.position.set(0, -1.3, 0.4); c.armR.add(gb); c.armR.rotation.x = -1.4; S.scene.add(c.g); return c; });
    post = (lt) => { if (lt > 0.9 && lt < 1.3) sparks(...proj(0, 7.6, -1.3).slice(0, 2), lt, 0.9, 0.4); };
    return (lt, d) => { B.sign.scale.setScalar(Math.max(0.01, back(clamp((lt - 0.8) / 0.4)))); cs.forEach((c, i) => { const k = (lt * 0.5 + i * 0.25) % 1; c.g.position.set(lerp(i % 2 ? 9 : -9, i % 2 ? 1.4 : -1.4, k), 0, 1.4); c.g.rotation.y = i % 2 ? -Math.PI / 2 : Math.PI / 2; c.walk(lt + i, 0.45); });
      const p = ease(clamp(lt / d)); look(lerp(-3, 1, p), 5, lerp(16, 14, p), 0, 4.2, -1); };
  },
  bakeryCrowd(S) {
    street(S, 4); garlicBakery(S, 1); const cs = [-3.6, -1.2, 1.2, 3.6].map((x, i) => { const c = folk(i + 2, { expr: 'smile', spk: 'c' }); c.g.position.set(x, 0, 2.2); const gb = garlicBread(1.0); gb.position.set(0, -1.3, 0.4); c.armR.add(gb); S.scene.add(c.g); return c; });
    post = (lt) => { sparkleAt([[-3, 5.5, 1], [3, 5, 1]], lt); };
    return (lt, d) => { cs.forEach((c, i) => { c.armR.rotation.z = 2.8; c.g.position.y = Math.abs(Math.sin(lt * 6 + i)) * 0.25; }); const p = ease(clamp(lt / d)); look(lerp(-1, 1, p), 3.8, lerp(12, 11, p), 0, 3.4, 1); };
  },
  sleepyEat(S) {
    street(S, 4); garlicBakery(S, 1); const z = sleepyGuy({ spk: null }); z.g.position.set(0, 0, 0.6); S.scene.add(z.g);
    post = (lt) => { heartsAt(...proj(0, 4.2, 0.6).slice(0, 2), lt); };
    return (lt, d) => { const b = Math.sin(lt * 6); z.armR.rotation.x = -2.0 + Math.max(0, b) * 0.4; z.setExpr('love'); z.head.rotation.x = Math.sin(lt * 12) * 0.04; const p = ease(clamp(lt / d)); look(lerp(0.8, 0.3, p), 3.6, lerp(6.6, 6.0, p), 0, 3.1, 0.6); };
  },
  reporterLower(S) {
    street(S, 4); garlicBakery(S, 1); const r = reporter(0.2, 2.6, 0.05); S.scene.add(r.g); const gb = garlicBread(1.0); gb.position.set(0, -1.3, 0.4); r.armL.add(gb); r.armL.rotation.x = -0.6;
    const cs = [0, 1].map(i => { const c = folk(i + 3, { expr: 'smile' }); c.g.position.set(i ? 3 : -3, 0, 0.8); const g2 = garlicBread(1.0); g2.position.set(0, -1.3, 0.4); c.armR.add(g2); c.armR.rotation.x = -1.6; S.scene.add(c.g); return c; });
    return (lt, d) => { cs.forEach((c, i) => c.head.rotation.x = Math.sin(lt * 8 + i) * 0.05);
      const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.6, lerp(10.5, 9.4, p), 0.2, 3.4, 0.5); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['bubblePush', 2.2], ['syncTurn', 4.2], ['witnessShout', 6.1],
  ['noodleStreet', 8.2], ['noodleChorus', 11.6], ['chefCU', 13.3], ['reporterStreet', 14.4],
  ['classWide', 17.2, { noGround: true }], ['kidsChorus', 20.3, { noGround: true }], ['teacherCU', 21.4, { noGround: true }], ['witnessStare', 24.3],
  ['mayorOffice', 27.0, { noGround: true }], ['mayorCU', 30.1, { noGround: true }], ['mayorFail', 32.5, { noGround: true }], ['reporterFollow', 33.5], ['reporterCam', 34.3],
  ['thoughtTrail', 38.4], ['aptDoor', 41.3], ['sleepyCU', 43.0], ['holdReact', 45.9],
  ['bubbleGarlic', 47.4], ['bakeryBuild', 49.4], ['bakeryCrowd', 51.6], ['sleepyEat', 53.4], ['reporterLower', 55.3],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['SAME', 'THOUGHT', 'WHY', 'GOOFY', 'AHH', 'EMERGENCY', 'NOODLES', 'ONCE', 'NORMAL', 'TOGETHER', 'SEVEN', 'ASKED', 'HAND', 'MAYOR', 'THINK', 'DIFFERENT', 'EXPLANATION', 'APARTMENT', 'GARLIC', 'BREAD', 'BAKERY']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], c: ['EVERYONE', '#fde047'], t: ['TEACHER', '#f9a8d4'], m: ['MAYOR', '#fca5a5'], z: ['SLEEPY GUY', '#f9a8d4'] };
