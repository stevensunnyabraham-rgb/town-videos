
// ================= Episode 46: Street signs become influencers =================
const signTexCache = {};
function signTex(kind, expr = 'smile', open = false) {
  const key = kind + expr + open; if (signTexCache[key]) return signTexCache[key];
  const t = canvasTex(512, 512, (g, w, h) => {
    const C = { stop: ['#dc2626', '#ffffff'], speed: ['#ffffff', '#111111'], detour: ['#f97316', '#111111'] }[kind];
    g.fillStyle = C[0]; g.fillRect(0, 0, w, h);
    if (kind === 'stop') { g.strokeStyle = '#ffffff'; g.lineWidth = 22; g.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; g.lineTo(256 + Math.cos(a) * 225, 256 + Math.sin(a) * 225); } g.closePath(); g.stroke(); }
    else { g.strokeStyle = '#111'; g.lineWidth = 18; g.strokeRect(18, 18, w - 36, h - 36); }
    g.fillStyle = C[1]; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (kind === 'stop') { g.font = '900 150px Cap'; g.fillText('STOP', 256, 330); }
    if (kind === 'speed') { g.font = '900 56px Cap'; g.fillText('SPEED LIMIT', 256, 290); g.font = '900 150px Cap'; g.fillText('30', 256, 400); }
    if (kind === 'detour') { g.font = '900 96px Cap'; g.fillText('DETOUR', 256, 300); g.fillStyle = '#111'; g.beginPath(); g.moveTo(120, 400); g.lineTo(330, 400); g.lineTo(330, 360); g.lineTo(410, 420); g.lineTo(330, 480); g.lineTo(330, 440); g.lineTo(120, 440); g.closePath(); g.fill(); }
    const ex = (x, y) => { const big = expr === 'shock' ? 1.2 : 1; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, y, 34 * big, 38 * big, 0, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#15151c'; g.stroke(); g.fillStyle = '#111'; g.beginPath(); g.arc(x + 3, y + 5, 17 * big, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 10, y - 3, 6, 0, 7); g.fill();
      if (expr === 'smug' || expr === 'flat') { g.fillStyle = C[0]; g.fillRect(x - 40, y - 45, 80, 40); g.strokeStyle = '#15151c'; g.lineWidth = 8; g.beginPath(); g.moveTo(x - 34, y - 5); g.lineTo(x + 34, y - 5); g.stroke(); }
      if (expr === 'wink' && x > 256) { g.fillStyle = C[0]; g.fillRect(x - 42, y - 45, 84, 90); g.strokeStyle = '#15151c'; g.lineWidth = 10; g.beginPath(); g.moveTo(x - 30, y); g.quadraticCurveTo(x, y + 18, x + 30, y); g.stroke(); } };
    ex(190, 150); ex(322, 150);
    g.strokeStyle = '#15151c'; g.lineWidth = 9; g.beginPath();
    if (open) { g.fillStyle = '#4a0f18'; g.ellipse(256, 222, 30, 20, 0, 0, 7); g.fill(); g.stroke(); }
    else if (expr === 'smile' || expr === 'wink') { g.moveTo(216, 212); g.quadraticCurveTo(256, 246, 296, 212); g.stroke(); }
    else if (expr === 'shock') { g.fillStyle = '#4a0f18'; g.ellipse(256, 224, 18, 24, 0, 0, 7); g.fill(); g.stroke(); }
    else if (expr === 'smug') { g.moveTo(220, 220); g.quadraticCurveTo(262, 236, 296, 206); g.stroke(); }
    else { g.moveTo(226, 222); g.lineTo(286, 222); g.stroke(); }
  });
  signTexCache[key] = t; return t;
}
function makeSign(kind, o = {}) {
  const g = new THREE.Group(); const pole = box(0.22, 4.4, 0.22, lam('#9ca3af'), true, 0.04); pole.position.y = 2.2; g.add(pole);
  const head = new THREE.Group(); head.position.y = 5.0; g.add(head);
  const fm = new THREE.MeshToonMaterial({ map: signTex(kind, o.expr || 'smile'), gradientMap: grad });
  let plate;
  if (kind === 'stop') { const sh = new THREE.Shape(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; const x = Math.cos(a) * 1.73, y = Math.sin(a) * 1.73; i ? sh.lineTo(x, y) : sh.moveTo(x, y); } sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false }); geo.translate(0, 0, -0.08); const pa = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, pa.getX(i) / 3.2 + 0.5, pa.getY(i) / 3.2 + 0.5); uv.needsUpdate = true;
    plate = new THREE.Mesh(geo, [fm, lam('#b91c1c')]); }
  else { plate = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.8, 0.16), [lam('#d4d4d8'), lam('#d4d4d8'), lam('#d4d4d8'), lam('#d4d4d8'), fm, lam('#d4d4d8')]); }
  plate.castShadow = true; addOutline(plate, 0.06); head.add(plate);
  const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * 0.15, 3.2, 0.12); const ab = box(0.12, 1.1, 0.12, lam('#9ca3af'), false, 0.025); ab.position.y = -0.55; a.add(ab); const hd = box(0.24, 0.2, 0.24, lam('#e5e7eb'), false, 0.025); hd.position.y = -1.12; a.add(hd); a.rotation.z = s * 0.6; g.add(a); return a; });
  const stick = new THREE.Group(); const sb = box(0.08, 0.08, 1.4, lam('#111'), false, 0.02); sb.position.z = 0.7; stick.add(sb); const cam2 = box(0.36, 0.26, 0.26, lam('#1f2937'), false, 0.03); cam2.position.z = 1.45; stick.add(cam2); const rec = box(0.08, 0.08, 0.04, new THREE.MeshBasicMaterial({ color: '#ef4444' }), false, 0); rec.position.set(0.1, 0.08, 1.3); stick.add(rec); stick.position.set(0, -1.12, 0); arms[1].add(stick); stick.rotation.x = 0.6;
  if (o.scale) g.scale.setScalar(o.scale);
  const api = { g, head, arms, stick, rec, spk: o.spk || null, cur: o.expr || 'smile', open: false, kind,
    setExpr(e) { api.cur = e; fm.map = signTex(kind, e, api.open); fm.needsUpdate = true; },
    setMouth(op) { if (op === api.open) return; api.open = op; fm.map = signTex(kind, api.cur, op); fm.needsUpdate = true; },
    tick(lt) { rec.visible = Math.sin(lt * 6) > 0; } };
  CHARS.push(api); return api;
}
function likes(x, y, lt, t0, txt = '♥ 12K') { if (lt < t0) return; ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; for (let i = 0; i < 3; i++) { const ph = ((lt - t0) * 0.8 + i / 3) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI); const xx = x + (i - 1) * 140, yy = y - ph * 300; ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(xx - 110, yy - 40, 220, 80, 40); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ef4444'; ctx.font = '900 50px Cap'; ctx.fillText(txt, xx, yy + 3); } ctx.restore(); }
function liveBadge(lt, viewers = '2.3K') { ctx.save(); ctx.translate(60, 110); ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.roundRect(0, 0, 170, 70, 14); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '900 46px Cap'; ctx.textBaseline = 'middle'; ctx.fillText('LIVE', 26, 37); ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.beginPath(); ctx.roundRect(180, 0, 200, 70, 14); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText('👁 ' + viewers, 196, 37); ctx.restore(); }
function codeBanner(lt, t0) { if (lt < t0) return; const s = back(clamp((lt - t0) / 0.3)); ctx.save(); ctx.translate(W / 2, 520); ctx.rotate(-0.06); ctx.scale(s, s); ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#111'; ctx.lineWidth = 12; ctx.beginPath(); ctx.roundRect(-380, -80, 760, 160, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#111'; ctx.font = '900 84px Cap'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CODE: SLOW', 0, 0); ctx.restore(); }
function honks(lt, pts) { pts.forEach(([x, y, z], i) => { const ph = (lt * 1.2 + i * 0.41) % 1; if (ph > 0.35) return; const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; ctx.save(); ctx.translate(sx, sy - ph * 120); ctx.font = '900 64px Cap'; ctx.textAlign = 'center'; ctx.lineWidth = 12; ctx.strokeStyle = '#111'; ctx.strokeText('HONK!', 0, 0); ctx.fillStyle = '#fde047'; ctx.fillText('HONK!', 0, 0); ctx.restore(); }); }
// ---------- props ----------
function phoneIn(c) { const p = box(0.3, 0.5, 0.08, lam('#111'), false, 0.02); p.position.set(0, -1.3, 0.3); c.armR.add(p); c.armR.rotation.x = -2.0; return p; }
function car(col = '#2563eb', open = false) { const g = new THREE.Group(); const cb = box(4.4, 1.3, 2.2, lam(col)); cb.position.y = 1.05; g.add(cb); if (!open) { const ct = box(2.4, 1.0, 2.0, lam(col)); ct.position.y = 2.2; g.add(ct); } const ws = box(0.1, 0.8, 1.8, lam('#bae6fd'), false, 0.02); ws.position.set(1.22, 2.2, 0); g.add(ws); [-1.4, 1.4].forEach(x => [-1.05, 1.05].forEach(z => { const w = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 10), lam('#111'), 0.03); w.rotation.x = Math.PI / 2; w.position.set(x, 0.45, z); g.add(w); })); return g; }
function ringLight(S, x, z) { const g = new THREE.Group(); const p = box(0.08, 3.6, 0.08, lam('#111'), false, 0.02); p.position.y = 1.8; g.add(p); const r = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.12, 8, 24), new THREE.MeshBasicMaterial({ color: '#fef9c3' })); r.position.y = 4.2; g.add(r); g.position.set(x, 0, z); S.scene.add(g); return g; }
function junction(S, o = {}) { street(S, o.seed || 5); const signs = {}; (o.signs || [['stop', -3, 1.2], ['speed', 3.5, 1.2]]).forEach(([k, x, z, ry]) => { const s = makeSign(k, { spk: o.spk && o.spk[k] }); s.g.position.set(x, 0, z); s.g.rotation.y = ry || 0; S.scene.add(s.g); signs[k] = s; }); return signs; }
function merchShop(S) { const d = shopFront(S, 0, -1.5, '#fde68a', 'dark', { door: '#7c3aed' }); d.open(0.8); const sg = labelBox(4.5, 1.0, 0.1, ['SIGN MERCH'], '#7c3aed', '#fde047', 100); sg.position.set(0, 6.0, -1.4); S.scene.add(sg);
  [-2.0, 2.0].forEach((x, i) => { const sh = labelBox(1.2, 1.2, 0.1, [i ? '30' : 'STOP'], i ? '#ffffff' : '#dc2626', i ? '#111' : '#ffffff', 110); sh.position.set(x, 2.0, -1.38); S.scene.add(sh); }); return d; }
function shirt(c, txt, bg, fg) { const t = labelBox(0.9, 0.7, 0.04, [txt], bg, fg, 120); t.position.set(0, 1.9, 0.35); c.g.add(t); }
// ---------- shots ----------
const SHOTS = {
  townSigns(S) {
    const sg = junction(S, { signs: [['stop', -4, 1.2], ['speed', 0.5, 1.2], ['detour', 5, 1.2]] }); const ps = peds(S, 3, 1, -12);
    return (lt, d) => { walkPeds(ps, lt, 1.2); Object.values(sg).forEach((s, i) => { s.tick(lt + i); s.stick.rotation.x = 0.6 + Math.sin(lt * 2 + i) * 0.1; s.arms[1].rotation.x = -1.4; s.head.rotation.z = Math.sin(lt * 2 + i) * 0.06; });
      const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6, 4.6, p), lerp(28, 17, p), 0, 4.0, 1); };
  },
  signPush(S) {
    const sg = junction(S, { signs: [['stop', 0, 1.2]] }); const s = sg.stop; s.setExpr('neutral');
    post = (lt) => { if (lt > 1.0 && lt < 1.3) star(...proj(0.8, 5.6, 1.4).slice(0, 2), 80, 1); };
    return (lt, d) => { s.tick(lt); const k = ease(clamp((lt - 0.6) / 0.4)); s.head.rotation.y = lerp(-0.8, 0, k); s.setExpr(lt > 1.0 ? 'wink' : 'neutral'); s.arms[1].rotation.x = -1.4; s.arms[0].rotation.z = lt > 1.0 ? -2.4 : -0.6;
      const p = easeOut(clamp(lt / 1.4)); look(lerp(0.5, 0.2, p), lerp(5, 5.0, p), lerp(16, 8.6, p), 0, 4.6, 1.2); };
  },
  peopleLook(S) {
    junction(S, { signs: [['stop', 0, -0.6]] }); const cs = [[-2.6, 'shock', 0], [0.2, 'confused', 2], [2.8, 'shock', 4]].map(([x, e, i]) => { const c = folk(i, { expr: e }); c.g.position.set(x, 0, 2.2); S.scene.add(c.g); return c; });
    return (lt, d) => { cs.forEach((c, i) => { c.head.rotation.x = -0.25; c.armR.rotation.x = i === 1 ? -2.0 : 0; c.armL.rotation.z = -0.4 - Math.sin(lt * 9 + i) * 0.2; c.g.position.y = i === 0 ? Math.abs(Math.sin(lt * 7)) * 0.12 : 0; });
      const p = ease(clamp(lt / d)); look(lerp(0.6, -0.4, p), 3.4, lerp(11, 9.6, p), 0, 3.5, 1.0); };
  },
  witnessShout(S) {
    const sg = junction(S, { signs: [['stop', -2.6, -0.2]] }); const w = WIT(); w.g.position.set(0.6, 0, 1.6); S.scene.add(w.g); const T = 0.2;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.6, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { sg.stop.tick(lt); sg.stop.arms[1].rotation.x = -1.4; sg.stop.head.rotation.y = 0.5; if (lt < T) { w.setExpr('flat'); } else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.6, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.2, 3.3, 1.2, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  selfieWide(S) {
    const sg = junction(S, { signs: [['stop', 0, 0]] }); const s = sg.stop; ringLight(S, -2.4, 1.5);
    const fans = [0, 1, 2].map(i => { const c = folk(i + 1, { expr: 'smile' }); c.g.position.set(-3.5 + i * 3.5, 0, 3.6); c.g.rotation.y = Math.PI + (i - 1) * 0.3; phoneIn(c); S.scene.add(c.g); return c; });
    post = (lt) => { [0.3, 1.0, 1.6, 2.1].forEach(t => camFlash(lt, t)); likes(W / 2, 700, lt, 0.4); };
    return (lt, d) => { s.tick(lt); const ph = Math.floor(lt / 0.6) % 3; s.head.rotation.z = [0.25, -0.25, 0][ph]; s.arms[0].rotation.z = [-2.6, -1.0, -2.2][ph]; s.arms[1].rotation.x = -1.6; s.setExpr(['wink', 'smile', 'smug'][ph]);
      fans.forEach((c, i) => c.g.position.y = Math.abs(Math.sin(lt * 5 + i)) * 0.1);
      const p = ease(clamp(lt / d)); look(lerp(-3, 2, p), 4.6, lerp(12, 11, p), 0, 4.0, 0.5); };
  },
  selfieCU(S) {
    const sg = junction(S, { signs: [['stop', 0, 0]], spk: { stop: 's' } }); const s = sg.stop; ringLight(S, -2.4, 1.5);
    post = (lt) => { [0.5, 1.6].forEach(t => camFlash(lt, t)); likes(W / 2, 760, lt, 0.2, '♥ 48K'); };
    return (lt, d) => { s.tick(lt); s.head.rotation.z = Math.sin(lt * 2) * 0.12; s.arms[0].rotation.z = -2.4 + Math.sin(lt * 6) * 0.3; s.arms[1].rotation.x = -1.6; s.setExpr(lt > 1.8 ? 'wink' : 'smile');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 5.1, lerp(5.4, 4.8, p), 0, 5.0, 0); };
  },
  carStuck(S) {
    junction(S, { signs: [['stop', -3, 2.8]] }); const c = car('#16a34a', true); c.position.set(1.0, 0, 6.3); S.scene.add(c);
    const dr = folk(3, { expr: 'flat' }); dr.g.position.set(0.8, 0.3, 6.3); dr.g.rotation.y = Math.PI / 2; seat(dr, 0.3); S.scene.add(dr.g);
    post = (lt) => { sweat(lt, 1.0, 3.9, 6.6, 0.3); };
    return (lt, d) => { dr.head.rotation.y = lerp(0, -1.0, ease(clamp(lt / 0.5))); dr.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(4.0, 3.4, p), 4.2, lerp(12.5, 11.5, p), 0.6, 3.0, 6.3); };
  },
  reporterStreet(S) {
    const sg = junction(S, { signs: [['stop', -2.4, -0.2]] }); const r = reporter(0.6, 1.8, -0.05); S.scene.add(r.g);
    post = (lt) => { if (lt < 0.3) star(...proj(1.5, 3.1, 2.6).slice(0, 2), 70, 1); };
    return (lt, d) => { const s = sg.stop; s.tick(lt); s.head.rotation.z = Math.sin(lt * 3) * 0.15; s.arms[0].rotation.z = -2.4; s.arms[1].rotation.x = -1.6; r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 3.8, lerp(10.0, 8.6, p), 0, 3.3, 1.0); };
  },
  speedWide(S) {
    const sg = junction(S, { signs: [['speed', 0, 0.6]] }); const s = sg.speed; const pk = labelBox(1.4, 1.8, 0.6, ['NEW!'], '#facc15', '#dc2626', 120); pk.position.set(0, -1.4, 0.5); s.arms[0].add(pk);
    const cs = [0, 1, 2].map(i => { const c = car(['#2563eb', '#dc2626', '#a855f7'][i]); c.position.set(-12 + i * 9, 0, 6.5); S.scene.add(c); return c; });
    post = (lt) => { sparkleAt([[-1.2, 5.6, 0.8], [1.2, 4.6, 0.8]], lt); };
    return (lt, d) => { s.tick(lt); s.arms[0].rotation.x = -1.4; s.arms[0].rotation.z = -0.4; s.arms[1].rotation.x = -1.6; s.head.rotation.z = Math.sin(lt * 3) * 0.1; s.setExpr('smile'); cs.forEach((c, i) => c.position.x = -12 + i * 9 + lt * 1.2);
      const p = ease(clamp(lt / d)); look(lerp(-3, 2, p), 4.4, lerp(14, 12, p), 0, 4.0, 1); };
  },
  speedCU(S) {
    const sg = junction(S, { signs: [['speed', 0, 0.6]], spk: { speed: 'l' } }); const s = sg.speed; const pk = labelBox(1.4, 1.8, 0.6, ['NEW!'], '#facc15', '#dc2626', 120); pk.position.set(0, -1.4, 0.5); s.arms[0].add(pk);
    post = (lt) => { codeBanner(lt, 1.6); };
    return (lt, d) => { s.tick(lt); s.arms[0].rotation.x = -1.6 + Math.sin(lt * 5) * 0.15; s.arms[0].rotation.z = -0.4; s.arms[1].rotation.x = -1.6; s.head.rotation.z = Math.sin(lt * 4) * 0.1; s.setExpr(lt > 1.6 ? 'wink' : 'smile');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 4.9, lerp(5.8, 5.2, p), 0, 4.6, 0.6); };
  },
  driverCU(S) {
    junction(S, { signs: [['speed', -3, 2.8]] }); const c = car('#dc2626', true); c.position.set(1.0, 0, 6.3); S.scene.add(c);
    const dr = folk(2, { expr: 'confused' }); dr.g.position.set(0.8, 0.3, 6.3); dr.g.rotation.y = Math.PI / 2 - 0.4; seat(dr, 0.3); phoneIn(dr); S.scene.add(dr.g);
    return (lt, d) => { dr.head.rotation.x = 0.3; dr.armR.rotation.x = -1.6; const p = ease(clamp(lt / d)); look(lerp(3.8, 3.2, p), 4.2, lerp(12, 11.2, p), 0.6, 3.0, 6.3); };
  },
  witnessStare(S) {
    const sg = junction(S, { signs: [['speed', 2.2, -0.4]] }); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g);
    post = (lt) => { codeBanner(lt, 0); };
    return (lt, d) => { sg.speed.tick(lt); sg.speed.arms[1].rotation.x = -1.6; w.setExpr(lt < 0.5 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(7.6, 6.4, p), -0.4, 3.2, 2.0); };
  },
  trafficJam(S) {
    junction(S, { signs: [['stop', -2, 2.6], ['speed', 3, 2.6]] }); const cs = Array.from({ length: 6 }, (_, i) => { const c = car(['#2563eb', '#dc2626', '#16a34a', '#a855f7', '#f97316', '#0ea5e9'][i]); c.position.set(-14 + i * 5.2, 0, 5.4 + (i % 2) * 2.2); S.scene.add(c); return c; });
    post = (lt) => { honks(lt, cs.map(c => [c.position.x, 3.2, c.position.z])); };
    return (lt, d) => { cs.forEach((c, i) => c.position.y = Math.abs(Math.sin(lt * 20 + i)) * 0.03); const p = ease(clamp(lt / d)); look(lerp(-6, 4, p), 7.5, 20, lerp(-4, 2, p), 1.5, 4); };
  },
  mayorBeg(S) {
    const sg = junction(S, { signs: [['stop', 0.8, 0.4]] }); const m = mayor({ spk: 'm', expr: 'worried' }); m.g.position.set(-1.0, 0, 2.6); m.g.rotation.y = 2.3; S.scene.add(m.g);
    return (lt, d) => { sg.stop.tick(lt); sg.stop.arms[1].rotation.x = -1.6; sg.stop.head.rotation.y = -0.5; sg.stop.setExpr('smug'); m.legL.rotation.x = -1.4; m.legR.rotation.x = 0.1; m.g.position.y = -0.55; m.armL.rotation.x = m.armR.rotation.x = -2.0 + Math.sin(lt * 6) * 0.15; m.setExpr('worried'); m.head.rotation.x = -0.4;
      const p = ease(clamp(lt / d)); look(lerp(-6.5, -6.0, p), 3.4, lerp(5.0, 4.4, p), 0.0, 3.4, 1.4); };
  },
  signIgnore(S) {
    const sg = junction(S, { signs: [['stop', 0.6, 0.4]] }); const m = mayor({ spk: null, expr: 'shock' }); m.g.position.set(-1.6, 0, 2.6); m.g.rotation.y = 2.4; S.scene.add(m.g);
    post = (lt) => { liveBadge(lt, '9.1K'); likes(W * 0.6, 760, lt, 0, '♥ 2K'); };
    return (lt, d) => { const s = sg.stop; s.tick(lt); s.head.rotation.y = 1.0; s.head.rotation.z = Math.sin(lt * 6) * 0.3; s.arms[0].rotation.z = -2.6 + Math.sin(lt * 10) * 0.4; s.arms[1].rotation.x = -1.6; s.setExpr('smile'); m.armL.rotation.z = -2.2; m.armR.rotation.z = 2.2;
      const p = ease(clamp(lt / d)); look(lerp(2, 1, p), 4.6, 10, 0, 3.6, 1.2); };
  },
  reporterFollow(S) {
    junction(S, { signs: [['stop', -3, 0.2]] }); const r = reporter(3, 2.4, -0.5); S.scene.add(r.g);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(4.0, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat');
      const p = ease(k); look(lerp(6.0, 3.2, p), 3.8, lerp(11.5, 10.5, p), lerp(3.0, 1.0, p), 3.4, 1); };
  },
  reporterCam(S) {
    const sg = junction(S, { signs: [['stop', -2.2, -0.6]] }); const r = reporter(0.4, 1.8, 0.0); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { sg.stop.tick(lt); sg.stop.arms[1].rotation.x = -1.6; sg.stop.head.rotation.y = 0.4; r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat');
      const z = lerp(10, 6.8, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.2, 3.3, 1.8); };
  },
  signReveal(S) {
    const sg = junction(S, { signs: [['stop', 0, 0.4]] }); const s = sg.stop; const ban = labelBox(3.6, 1.4, 0.1, ['SPONSORED BY', 'PATIENCE'], '#fde047', '#7c3aed', 72); s.arms[0].add(ban); ban.position.set(-1.6, -1.2, 0.3);
    const cs = [0, 1, 2].map(i => { const c = car(['#2563eb', '#dc2626', '#16a34a'][i]); c.position.set(-9 + i * 6, 0, 6.4); S.scene.add(c); return c; });
    return (lt, d) => { s.tick(lt); const k = back(clamp((lt - 0.4) / 0.5)); s.arms[0].rotation.z = lerp(-0.6, -1.6, k); ban.rotation.z = -s.arms[0].rotation.z; ban.scale.setScalar(Math.max(0.01, k)); s.arms[1].rotation.x = -1.6; s.setExpr('smug');
      const p = ease(clamp(lt / d)); look(lerp(-1, 0, p), 4.4, lerp(13, 11, p), -0.6, 4.0, 1); };
  },
  sponsorCU(S) {
    const sg = junction(S, { signs: [['stop', 0, 0.4]] }); const s = sg.stop; const ban = labelBox(3.6, 1.4, 0.1, ['SPONSORED BY', 'PATIENCE'], '#fde047', '#7c3aed', 72); s.arms[0].add(ban); ban.position.set(-1.6, -1.2, 0.3); s.arms[0].rotation.z = -1.6; ban.rotation.z = 1.6;
    post = (lt) => { sparkleAt([[-2.8, 4.2, 0.9], [-0.6, 3.6, 0.9]], lt); };
    return (lt, d) => { s.tick(lt); s.arms[1].rotation.x = -1.6; s.setExpr('smug'); const p = ease(clamp(lt / d)); look(lerp(-2.6, -1.6, p), 4.4, lerp(8.4, 7.6, p), -1.6, 4.2, 0.4); };
  },
  stopCU(S) {
    const sg = junction(S, { signs: [['stop', 0, 0.4]], spk: { stop: 's' } }); const s = sg.stop; s.arms[0].rotation.z = -0.6;
    return (lt, d) => { s.tick(lt); s.arms[1].rotation.x = -1.6; s.setExpr('flat'); s.head.rotation.y = Math.sin(lt * 0.6) * 0.03;
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0.15, p), 5.1, lerp(7.2, 6.6, p), 0, 4.9, 0.4); };
  },
  holdReact(S) {
    junction(S, { signs: [] }); const r = reporter(-0.9, 1.6, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0, 1.6); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(7.8, 7.5, lt / d), 0.05, 2.9, 1.6); };
  },
  detourLive(S) {
    const sg = junction(S, { signs: [['detour', 0, 0.6]] }); const s = sg.detour; const T = 0.4;
    post = (lt) => { if (lt > T) liveBadge(lt, '88K'); if (lt > T && lt < T + 0.4) sparks(...proj(0, 5, 0.8).slice(0, 2), lt, T, 0.4); };
    return (lt, d) => { s.tick(lt); s.g.position.y = lt < T ? -6 + back(clamp(lt / T)) * 6 : 0; s.arms[1].rotation.x = -1.6; s.arms[0].rotation.z = -2.6 + Math.sin(lt * 8) * 0.3; s.setExpr('smile');
      const p = ease(clamp(lt / d)); look(lerp(2, 0.5, p), 4.2, lerp(12, 10, p), 0, 4.0, 0.6, lt > T - 0.1 && lt < T + 0.2 ? 0.08 : 0, lt); };
  },
  detourCU(S) {
    const sg = junction(S, { signs: [['detour', 0, 0.6]], spk: { detour: 'd' } }); const s = sg.detour;
    post = (lt) => { liveBadge(lt, '120K'); likes(W / 2, 780, lt, 0.3, '♥ 99K'); };
    return (lt, d) => { s.tick(lt); s.arms[1].rotation.x = -1.6; s.arms[0].rotation.z = -1.4 - Math.sin(lt * 6) * 0.5; s.head.rotation.z = Math.sin(lt * 3) * 0.15; s.setExpr(lt > 1.6 ? 'wink' : 'smile');
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0.15, p), 5.1, lerp(5.6, 5.0, p), 0, 5.0, 0.6); };
  },
  crowdFollow(S) {
    street(S, 9); const sg = makeSign('detour', {}); sg.g.position.set(5, 0, 1.0); S.scene.add(sg.g);
    const cs = Array.from({ length: 6 }, (_, i) => { const c = folk(i, { expr: 'smile' }); c.g.rotation.y = Math.PI / 2; c.z0 = 0.8 + (i % 3) * 0.9; c.x0 = -12 + i * 1.8; S.scene.add(c.g); return c; });
    return (lt, d) => { sg.tick(lt); sg.arms[0].rotation.z = -2.0 + Math.sin(lt * 6) * 0.4; sg.arms[1].rotation.x = -1.6; cs.forEach((c, i) => { c.g.position.set(c.x0 + lt * 2.8, 0, c.z0); c.walk(lt + i * 0.37, 0.45); });
      const p = ease(clamp(lt / d)); look(lerp(-6, 0, p), 4.4, 14, lerp(-6, 0, p), 2.8, 0); };
  },
  reporterLower(S) {
    merchShop(S); sidewalk(S); const r = reporter(0.2, 2.8, 0.05); S.scene.add(r.g);
    const cs = [0, 1].map(i => { const c = folk(i + 2, { expr: 'smile' }); c.g.position.set(i ? 2.6 : -2.6, 0, 0.6); c.g.rotation.y = i ? -0.4 : 0.4; shirt(c, 'STOP', '#dc2626', '#ffffff'); S.scene.add(c.g); return c; });
    const sh = box(0.5, 0.5, 0.3, lam('#dc2626'), false, 0.03); sh.position.set(0, -1.3, 0.3); r.armL.add(sh);
    return (lt, d) => { cs.forEach((c, i) => c.walk(lt + i, 0.3));
      const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.6, lerp(11, 9.8, p), 0.2, 3.4, 0); };
  },
  endCardShot,
};
const PLAN = [
  ['townSigns', 0], ['signPush', 2.0], ['peopleLook', 4.0], ['witnessShout', 5.8],
  ['selfieWide', 8.1], ['selfieCU', 10.6], ['carStuck', 13.6], ['reporterStreet', 14.4],
  ['speedWide', 17.1], ['speedCU', 19.7], ['driverCU', 23.1], ['witnessStare', 24.1],
  ['trafficJam', 26.9], ['mayorBeg', 29.5], ['signIgnore', 31.6], ['reporterFollow', 33.1], ['reporterCam', 34.0],
  ['signReveal', 38.4], ['sponsorCU', 40.8], ['stopCU', 42.8], ['holdReact', 45.7],
  ['detourLive', 47.4], ['detourCU', 50.4], ['crowdFollow', 53.3], ['reporterLower', 55.2],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['SIGNS', 'FILMING', 'WHY', 'WAFFLE', 'STOP', 'SELFIES', 'BESTIES', 'SUBSCRIBE', 'NORMAL', 'SPEED', 'SPONSOR', 'SLOW', 'HAND', 'MAYOR', 'TRAFFIC', 'ONCE', 'EXPLANATION', 'PATIENCE', 'DETOUR', 'LIVE', 'MERCH']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], s: ['STOP SIGN', '#fca5a5'], l: ['SPEED LIMIT SIGN', '#e5e7eb'], m: ['MAYOR', '#fca5a5'], d: ['DETOUR SIGN', '#fdba74'] };
