
// ================= Episode 44: Snowmen demand summer =================
const tropTex = canvasTex(128, 128, (g) => { g.fillStyle = '#0ea5e9'; g.fillRect(0, 0, 128, 128); [[30, 30, '#f472b6'], [90, 50, '#facc15'], [50, 95, '#f97316'], [110, 110, '#f472b6']].forEach(([x, y, c]) => { g.fillStyle = c; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(x + Math.cos(i * 1.26) * 10, y + Math.sin(i * 1.26) * 10, 8, 5, i * 1.26, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }); g.fillStyle = '#16a34a'; g.beginPath(); g.ellipse(75, 15, 18, 6, 0.5, 0, 7); g.fill(); });
function snowman(o = {}) {
  const g = new THREE.Group(); const wm = lam('#f8fafc'); const cur = { e: o.expr || 'smile', open: false, acc: o.shades ? 'shades' : '' };
  const b1 = box(1.7, 1.5, 1.7, wm); b1.position.y = 0.75; g.add(b1); const b2 = box(1.3, 1.2, 1.3, wm); b2.position.y = 2.1; g.add(b2);
  if (o.shirt !== false) { const sh = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.0, 1.36), new THREE.MeshToonMaterial({ map: tropTex, gradientMap: grad })); sh.position.y = 2.1; addOutline(sh, 0.04); g.add(sh); }
  else { [1.85, 2.25].forEach(y => { const bt = box(0.16, 0.16, 0.06, lam('#111'), false, 0); bt.position.set(0, y, 0.67); g.add(bt); }); }
  const head = new THREE.Group(); head.position.y = 2.7; g.add(head);
  const fm = new THREE.MeshToonMaterial({ map: faceTex('#f8fafc', cur.e, cur.acc), gradientMap: grad });
  const hm = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.0, 1.0), [wm, wm, wm, wm, fm, wm]); hm.position.y = 0.5; hm.castShadow = true; addOutline(hm, 0.06); head.add(hm);
  const nose = box(0.16, 0.16, 0.6, lam('#f97316'), false, 0.03); nose.position.set(0, 0.48, 0.8); head.add(nose);
  if (o.hat) { const hb = box(1.1, 0.1, 1.1, lam('#111'), false, 0.03); hb.position.y = 1.05; head.add(hb); const ht = box(0.7, 0.7, 0.7, lam('#111')); ht.position.y = 1.45; head.add(ht); }
  if (o.sunhat) { const hb = box(1.6, 0.1, 1.6, lam('#fde68a'), false, 0.03); hb.position.y = 1.05; head.add(hb); const ht = box(0.8, 0.4, 0.8, lam('#fde68a')); ht.position.y = 1.25; head.add(ht); const band = box(0.84, 0.12, 0.84, lam('#ef4444'), false, 0.02); band.position.y = 1.15; head.add(band); }
  const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * 0.65, 2.3, 0); const st = box(1.2, 0.1, 0.1, lam('#78350f'), false, 0.02); st.position.x = s * 0.6; a.add(st); const tw = box(0.3, 0.08, 0.08, lam('#78350f'), false, 0.02); tw.position.set(s * 1.1, 0.12, 0); tw.rotation.z = s * 0.8; a.add(tw); g.add(a); return a; });
  if (o.scale) g.scale.setScalar(o.scale);
  const api = { g, head, arms, spk: o.spk || null,
    setExpr(e) { cur.e = e; fm.map = faceTex('#f8fafc', e, cur.acc, false, cur.open); fm.needsUpdate = true; },
    setMouth(op) { if (op === cur.open) return; cur.open = op; fm.map = faceTex('#f8fafc', cur.e, cur.acc, false, op); fm.needsUpdate = true; },
    hop(lt, i = 0, h = 0.4) { const b = Math.abs(Math.sin(lt * 6 + i)); g.position.y = (o.baseY || 0) + b * h; g.scale.y = (o.scale || 1) * (b < 0.15 ? 0.9 : 1); },
    wave(lt, side = 1) { arms[side].rotation.z = (side ? 1 : -1) * (0.8 + Math.sin(lt * 10) * 0.4); } };
  CHARS.push(api); return api;
}
function iceCube(o = {}) { const g = new THREE.Group(); const cur = { e: 'smile', open: false }; const fm = new THREE.MeshToonMaterial({ map: faceTex('#bae6fd', 'smile', 'shades'), gradientMap: grad }); const im = lam('#bae6fd', { transparent: true, opacity: 0.9 }); const c = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), [im, im, im, im, fm, im]); c.position.y = 0.45; addOutline(c, 0.05); g.add(c); const hl = box(0.15, 0.4, 0.02, lam('#ffffff'), false, 0); hl.position.set(-0.3, 0.6, 0.46); g.add(hl);
  const api = { g, spk: o.spk || null, head: { rotation: {} }, setExpr(e) { cur.e = e; fm.map = faceTex('#bae6fd', e, 'shades', false, cur.open); fm.needsUpdate = true; }, setMouth(op) { if (op === cur.open) return; cur.open = op; fm.map = faceTex('#bae6fd', cur.e, 'shades', false, op); fm.needsUpdate = true; } }; CHARS.push(api); return api; }
function snowTown(S, o = {}) { S.scene.background.set('#cbd5e1'); S.scene.fog.color.set('#cbd5e1'); const gnd = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), lam('#f1f5f9')); gnd.rotation.x = -Math.PI / 2; gnd.receiveShadow = true; S.scene.add(gnd);
  const hs = town(S, { rows: [[-4, 7], [-16, 7]], minF: 1, maxF: 2, seed: o.seed || 6, spacing: 9 }); hs.forEach(h => { const c = box(5.4, 0.5, 5.4, lam('#ffffff'), false, 0.05); c.position.y = h.top + 0.3; h.g.add(c); });
  [-13.5, 4.5, 13.5].forEach(x => { const t = tree(S, x, -0.8, 0.7); const sc = box(3.0, 0.4, 3.0, lam('#ffffff'), false, 0.04); sc.position.y = 4.3; t.add(sc); }); return hs; }
function snowfall(lt, n = 60, k = 1) { ctx.save(); ctx.fillStyle = '#ffffff'; for (let i = 0; i < n; i++) { const x = (i * 197 + Math.sin(lt + i) * 40) % W; const y = ((lt * (90 + (i % 5) * 30) * k + i * 131) % (H + 100)) - 50; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(x, y, 5 + (i % 4) * 3, 0, 7); ctx.fill(); } ctx.restore(); }
function heatRays(lt) { ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.8, 200, 220 + Math.sin(lt * 3) * 10, 0, 7); ctx.fill(); ctx.restore(); }
function protestSign(txt, col = '#fde047') { const g = new THREE.Group(); const st = box(0.12, 2.2, 0.12, lam('#78350f'), false, 0.02); st.position.y = 1.1; g.add(st); const b = labelBox(1.8, 1.0, 0.08, txt, col, '#dc2626', 80); b.position.y = 2.6; g.add(b); return g; }
function suitcase(col = '#dc2626') { const g = new THREE.Group(); const b = box(1.2, 0.9, 0.5, lam(col)); g.add(b); const h = box(0.4, 0.12, 0.12, lam('#111'), false, 0.02); h.position.y = 0.52; g.add(h); const st = labelBox(0.5, 0.35, 0.02, ['SUN'], '#facc15', '#111', 100); st.position.set(0.2, 0, 0.27); g.add(st); return g; }
function fridge(s = 1, open = 0) { const g = new THREE.Group(); const b = box(1.4, 2.6, 1.2, lam('#e5e7eb')); b.position.y = 1.3; g.add(b); const dr = new THREE.Group(); dr.position.set(-0.7, 0, 0.62); g.add(dr); const dp = box(1.4, 2.6, 0.1, lam('#f8fafc')); dp.position.set(0.7, 1.3, 0); dr.add(dp); const hd = box(0.1, 0.8, 0.1, lam('#9ca3af'), false, 0.02); hd.position.set(1.25, 1.6, 0.08); dr.add(hd); dr.rotation.y = -open; g.scale.setScalar(s); g.door = dr; return g; }
function agency(S) { room(S, 14, 12, 6.5, '#fef9c3', '#0e7490', { light: 22 }); const p1 = labelBox(2.4, 3.0, 0.08, ['BEACH', 'TRIPS'], '#0ea5e9', '#fde047', 100); p1.position.set(-3.8, 3.6, -5.85); S.scene.add(p1); const p2 = labelBox(2.4, 3.0, 0.08, ['ICE', 'TRAY', 'CLASS'], '#e0f2fe', '#1d4ed8', 90); p2.position.set(3.8, 3.6, -5.85); S.scene.add(p2); const dk = box(4.2, 1.4, 1.6, lam('#0e7490')); dk.position.set(0, 0.8, -2.6); S.scene.add(dk); const sg = labelBox(4, 0.8, 0.08, ['TRAVEL AGENT'], '#0e7490', '#ffffff', 100); sg.position.set(0, 5.6, -5.85); S.scene.add(sg); }
function travelAgent(o = {}) { return makeChar({ shirt: '#fde68a', jacket: '#0e7490', pants: '#164e63', hair: '#7c2d12', long: true, lashes: true, skin: '#f1c27d', expr: 'smile', spk: 'a', ...o }); }
function lifeguard(o = {}) { const c = makeChar({ shirt: '#ef4444', pants: '#facc15', hair: '#fde68a', skin: '#c68642', expr: 'flat', spk: 'l', sleeves: 'short', acc: 'shades', ...o }); const wh = box(0.1, 0.1, 0.1, lam('#facc15'), false, 0.02); wh.position.set(0, 2.0, 0.36); c.g.add(wh); return c; }
function album(lt, page, t0 = 0) {
  const s = back(clamp((lt - t0) / 0.3)); if (s <= 0) return; ctx.save(); ctx.translate(W / 2, 800); ctx.scale(s, s); ctx.rotate(-0.03);
  ctx.fillStyle = '#7c2d12'; ctx.strokeStyle = '#111'; ctx.lineWidth = 12; ctx.beginPath(); ctx.roundRect(-470, -380, 940, 760, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fef3c7'; ctx.fillRect(-440, -350, 430, 700); ctx.fillRect(10, -350, 430, 700);
  const photo = (x, y, kind, cap) => { ctx.save(); ctx.translate(x, y); ctx.rotate((x > 0 ? 1 : -1) * 0.05); ctx.fillStyle = '#fff'; ctx.fillRect(-170, -150, 340, 300); ctx.strokeRect(-170, -150, 340, 300); ctx.fillStyle = '#38bdf8'; ctx.fillRect(-150, -130, 300, 200); ctx.fillStyle = '#fde68a'; ctx.fillRect(-150, 20, 300, 50);
    if (kind === 'arrive') { ctx.fillStyle = '#f8fafc'; ctx.fillRect(-30, -40, 60, 60); ctx.fillRect(-24, -86, 48, 48); ctx.fillStyle = '#f97316'; ctx.fillRect(18, -66, 26, 8); ctx.fillStyle = '#111'; ctx.fillRect(-18, -72, 36, 10); }
    if (kind === 'melt') { ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.ellipse(0, 30, 80, 18, 0, 0, 7); ctx.fill(); ctx.fillRect(-18, -10, 36, 30); ctx.fillStyle = '#f97316'; ctx.fillRect(14, 8, 24, 7); }
    if (kind === 'puddle') { ctx.fillStyle = '#7dd3fc'; ctx.beginPath(); ctx.ellipse(0, 40, 110, 22, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.stroke(); ctx.fillStyle = '#111'; ctx.fillRect(-40, 28, 30, 12); ctx.fillRect(10, 28, 30, 12); ctx.fillStyle = '#f97316'; ctx.fillRect(48, 34, 30, 8); }
    ctx.fillStyle = '#111'; ctx.font = '900 40px Cap'; ctx.textAlign = 'center'; ctx.fillText(cap, 0, 125); ctx.restore(); };
  if (page === 0) { photo(-225, -150, 'arrive', 'DAY 1, 9:00'); photo(225, -150, 'melt', '9:03'); }
  else { photo(-225, -150, 'melt', '9:04'); photo(225, -150, 'puddle', 'ME. 9:06'); }
  ctx.fillStyle = '#7c2d12'; ctx.font = '900 54px Cap'; ctx.textAlign = 'center'; ctx.fillText(page === 0 ? 'MY BEACH TRIP' : 'BEST DAY EVER', 0, 250); ctx.restore();
}
// ---------- shots ----------
const SHOTS = {
  winterTown(S) {
    snowTown(S); const sm = [-5, -1.7, 1.7, 5].map((x, i) => { const s = snowman({ expr: 'angry', shirt: false, hat: i % 2 === 0 }); s.g.position.set(x, 0, 1.6); const ps = protestSign([['BEACH', 'NOW!'], ['WE WANT', 'SUMMER'], ['SUN', 'PLEASE'], ['HOT', 'OR NOT']][i]); ps.position.set(0.9, 0, 0.2); s.g.add(ps); S.scene.add(s.g); s.ps = ps; return s; });
    post = (lt) => snowfall(lt);
    return (lt, d) => { sm.forEach((s, i) => { s.hop(lt, i, 0.3); s.ps.rotation.z = Math.sin(lt * 6 + i) * 0.15; s.arms[1].rotation.z = 1.2; });
      const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6, 4.4, p), lerp(28, 16, p), 0, 2.8, 1); };
  },
  snowmenMarch(S) {
    snowTown(S); const sm = Array.from({ length: 5 }, (_, i) => { const s = snowman({ expr: 'angry', shirt: false, hat: i % 2 === 1 }); const ps = protestSign([['BEACH', 'NOW!'], ['WE WANT', 'SUMMER'], ['SUN', 'PLEASE'], ['HOT', 'OR NOT'], ['MELT', 'ME']][i]); ps.position.set(0.9, 0, 0.2); s.g.add(ps); s.g.rotation.y = Math.PI / 2; s.x0 = -12 + i * 3.2; s.z0 = 1.4 + (i % 2) * 1.2; S.scene.add(s.g); s.ps = ps; return s; });
    post = (lt) => snowfall(lt);
    return (lt, d) => { sm.forEach((s, i) => { s.g.position.x = s.x0 + lt * 2.6; s.g.position.z = s.z0; s.hop(lt, i, 0.45); s.ps.rotation.z = Math.sin(lt * 6 + i) * 0.2; });
      const p = ease(clamp(lt / d)); look(lerp(-6, 0, p), 4.0, 13, lerp(-6, -1, p), 2.4, 1.5); };
  },
  signCU(S) {
    snowTown(S); const s = snowman({ expr: 'angry', shirt: false, hat: true }); s.g.position.set(0, 0, 1.6); const ps = protestSign(['WE WANT', 'SUMMER']); ps.position.set(1.0, 0, 0.4); s.g.add(ps); S.scene.add(s.g);
    post = (lt) => snowfall(lt);
    return (lt, d) => { s.hop(lt, 0, 0.25); ps.rotation.z = Math.sin(lt * 7) * 0.2; s.head.rotation.z = Math.sin(lt * 5) * 0.08; const p = ease(clamp(lt / d)); look(lerp(1.5, 0.8, p), 3.6, lerp(9.0, 8.0, p), 0.5, 2.9, 1.6); };
  },
  witnessShout(S) {
    snowTown(S); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const sc = box(1.3, 0.3, 0.82, lam('#dc2626')); sc.position.y = 2.42; w.g.add(sc); const T = 0.4;
    post = (lt) => { snowfall(lt); if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.4, 3.1, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  carlPack(S) {
    snowTown(S); const c = snowman({ expr: 'smile', sunhat: true, spk: null }); c.g.position.set(0, 0, 1.2); S.scene.add(c.g); const sc = suitcase(); sc.position.set(1.8, 0.45, 1.6); sc.rotation.y = -0.4; S.scene.add(sc);
    const bt = labelBox(0.4, 0.7, 0.3, ['900'], '#fde047', '#dc2626', 90); S.scene.add(bt);
    post = (lt) => snowfall(lt, 40);
    return (lt, d) => { const k = clamp((lt - 0.4) / 0.8); bt.position.set(lerp(0.8, 1.8, k), 2.2 - Math.sin(k * Math.PI) * -0.8 - k * 1.2, lerp(1.6, 1.6, k)); bt.rotation.z = k * 3; c.arms[1].rotation.z = lerp(0.2, -0.4, k); c.head.rotation.y = -0.3; c.hop(lt, 0, 0.1);
      const p = ease(clamp(lt / d)); look(lerp(-1.5, 0.5, p), 3.6, lerp(8.5, 7.2, p), 0.6, 2.2, 1.3); };
  },
  sunscreenCU(S) {
    snowTown(S); const c = snowman({ expr: 'smug', sunhat: true, spk: 'k' }); c.g.position.set(0, 0, 1.2); S.scene.add(c.g); const bt = labelBox(0.4, 0.7, 0.3, ['900'], '#fde047', '#dc2626', 90); bt.position.set(1.25, 0, 0); c.arms[1].add(bt);
    post = (lt) => { snowfall(lt, 30); sparkleAt([[-0.4, 3.6, 1.9], [0.5, 3.0, 1.9]], lt, 0.6); };
    return (lt, d) => { c.arms[1].rotation.z = 0.6 + Math.sin(lt * 5) * 0.3; c.arms[0].rotation.z = -0.4; c.head.rotation.z = Math.sin(lt * 1.5) * 0.06;
      const p = ease(clamp(lt / d)); look(lerp(0.7, 0.3, p), 3.5, lerp(6.0, 5.3, p), 0, 3.0, 1.2); };
  },
  carlWave(S) {
    snowTown(S); const c = snowman({ expr: 'smile', sunhat: true, spk: 'k' }); S.scene.add(c.g); const sc = suitcase(); sc.position.set(1.2, -0.1, 0); c.arms[1].add(sc);
    post = (lt) => snowfall(lt, 40);
    return (lt, d) => { c.g.position.set(lerp(0, 4, clamp(lt / d)), 0, 1.4); c.g.rotation.y = 0.8; c.hop(lt, 0, 0.3); c.wave(lt, 0); c.arms[1].rotation.z = 0.1;
      const p = ease(clamp(lt / d)); look(lerp(-1, 1, p), 3.6, 9, lerp(0, 2.5, p), 2.6, 1.4); };
  },
  reporterSnow(S) {
    snowTown(S); const r = reporter(0.4, 1.8, -0.05); S.scene.add(r.g); const sc = box(1.3, 0.3, 0.82, lam('#7c3aed')); sc.position.y = 2.42; r.g.add(sc);
    const sm = snowman({ expr: 'angry', shirt: false }); sm.g.position.set(-3, 0, -0.4); const ps = protestSign(['BEACH', 'NOW!']); ps.position.set(0.9, 0, 0.2); sm.g.add(ps); S.scene.add(sm.g);
    post = (lt) => { snowfall(lt); if (lt < 0.3) star(...proj(1.3, 3.1, 2.6).slice(0, 2), 70, 1); };
    return (lt, d) => { sm.hop(lt, 0, 0.25); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 3.6, lerp(10.0, 8.4, p), -0.3, 2.9, 1.0); };
  },
  agencyWide(S) {
    agency(S); const a = travelAgent({ spk: null }); a.g.position.set(0, 0.1, -3.8); S.scene.add(a.g); const sm = [-3.5, -1.2, 1.2].map((x, i) => { const s = snowman({ expr: 'smile', sunhat: i === 1 }); s.g.position.set(x, 0.1, -0.4 + i * 0.3); s.g.rotation.y = Math.PI + 0.2; S.scene.add(s.g); return s; });
    return (lt, d) => { sm.forEach((s, i) => s.hop(lt, i, 0.12)); a.armR.rotation.z = 1.2 + Math.sin(lt * 3) * 0.2; a.setExpr('smile');
      const p = ease(clamp(lt / d)); look(lerp(-3, 2, p), 5.6, lerp(9.5, 8.5, p), 0, 2.4, -2); };
  },
  agentCU(S) {
    agency(S); const a = travelAgent(); a.g.position.set(0, 0.1, -3.8); S.scene.add(a.g); const tk = labelBox(1.0, 0.5, 0.04, ['FREEZER', 'CLASS'], '#e0f2fe', '#1d4ed8', 64); tk.position.set(0, -1.25, 0.4); tk.rotation.x = 1.3; a.armR.add(tk);
    return (lt, d) => { a.armR.rotation.x = -1.5 + Math.sin(lt * 3) * 0.1; a.setExpr(lt > 1.5 ? 'smug' : 'smile'); a.head.rotation.z = Math.sin(lt) * 0.05; const p = ease(clamp(lt / d)); look(lerp(0.5, 0.2, p), 3.3, lerp(0.2, -0.3, p), 0, 3.0, -3.8); };
  },
  freezerBoard(S) {
    agency(S); const f = fridge(1.4, 0); f.position.set(2.4, 0.1, -3.5); S.scene.add(f); const s = snowman({ expr: 'smile', sunhat: true }); S.scene.add(s.g);
    post = (lt) => { if (lt > 0.9) sparkleAt([[2.4, 3.6, -2.6]], lt, 0.8); };
    return (lt, d) => { f.door.rotation.y = -Math.min(1.8, lt * 3); const k = clamp((lt - 0.3) / 0.9); s.g.position.set(lerp(-1, 2.4, k), 0.1, lerp(0, -3.4, k)); s.hop(lt, 0, 0.3); s.g.rotation.y = 2.4;
      const p = ease(clamp(lt / d)); look(lerp(-2, -1, p), 4.2, lerp(6.5, 5.5, p), 1.2, 2.4, -2.5); };
  },
  witnessStare(S) {
    snowTown(S); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g); const sc = box(1.3, 0.3, 0.82, lam('#dc2626')); sc.position.y = 2.42; w.g.add(sc);
    post = (lt) => snowfall(lt);
    return (lt, d) => { w.setExpr(lt < 0.6 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.6 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(7.6, 6.4, p), -0.6, 3.1, 2.0); };
  },
  beachFridges(S) {
    const B = beachSet(S); const fs = [[-6, -2], [-2.5, -5], [1, -2], [4.5, -4], [7.5, -1.5], [-4, 1.5]].map(([x, z], i) => { const f = fridge(1.0, 0.4 + (i % 3) * 0.3); f.position.set(x, 0, z); f.rotation.y = (i % 2 ? -0.3 : 0.3); S.scene.add(f); return f; });
    const sm = [[-6, -1.5], [1, -1.5]].map(([x, z]) => { const s = snowman({ expr: 'smile', sunhat: true, scale: 0.6 }); s.g.position.set(x + 0.4, 0, z + 1.2); S.scene.add(s.g); return s; });
    post = (lt) => heatRays(lt);
    return (lt, d) => { B.tick(lt); sm.forEach((s, i) => s.arms[i].rotation.z = (i ? 1 : -1) * (0.9 + Math.sin(lt * 6) * 0.3));
      const p = ease(clamp(lt / d)); look(lerp(-4, 3, p), 6.5, lerp(14, 12, p), 0, 1.5, -2); };
  },
  lifeguardCU(S) {
    const B = beachSet(S); const l = lifeguard(); l.g.position.set(0, 0, 0); l.g.rotation.y = 0.2; S.scene.add(l.g); const f = fridge(1.0, 0.6); f.position.set(-3.5, 0, -6); S.scene.add(f);
    return (lt, d) => { B.tick(lt); l.armR.rotation.x = -1.6 + Math.sin(lt * 4) * 0.2; l.armR.rotation.z = -0.6; l.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.3, lerp(4.4, 3.8, p), -0.3, 3.0, 0); };
  },
  fridgeOcean(S) {
    const B = beachSet(S); const f = fridge(1.4, 1.3); S.scene.add(f); const s = snowman({ expr: 'smug', sunhat: true, scale: 0.7, shades: true }); S.scene.add(s.g); const cord = box(0.06, 0.06, 14, lam('#111'), false, 0); cord.position.set(0.6, 0.15, 0); S.scene.add(cord);
    return (lt, d) => { B.tick(lt); f.position.set(0, -0.4 + Math.sin(lt * 2) * 0.15, -14); f.rotation.z = Math.sin(lt * 1.6) * 0.08; s.g.position.set(0.1, -0.1 + Math.sin(lt * 2) * 0.15, -13.6); cord.position.set(0.6, 0.12, -7);
      const p = ease(clamp(lt / d)); look(lerp(3, 2, p), 3.4, lerp(-4, -5, p), 0, 1.6, -14); };
  },
  reporterFollow(S) {
    const B = beachSet(S); const r = reporter(3, 1.0, -0.5); S.scene.add(r.g); const f = fridge(1.0, 0.5); f.position.set(-3, 0, -2.5); S.scene.add(f);
    return (lt, d) => { B.tick(lt); const k = clamp(lt / d); r.g.position.x = lerp(4.0, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat');
      const p = ease(k); look(lerp(6.0, 3.2, p), 3.8, lerp(10.5, 9.5, p), lerp(3.0, 1.0, p), 3.0, -0.5); };
  },
  reporterCam(S) {
    const B = beachSet(S); const r = reporter(0.4, 1.0, 0.0); S.scene.add(r.g); [-3.5, 3.0].forEach((x, i) => { const f = fridge(1.0, 0.4 + i * 0.5); f.position.set(x, 0, -2.5); S.scene.add(f); });
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { B.tick(lt); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat');
      const z = lerp(9.4, 6.2, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 1.0); };
  },
  carlReturn(S) {
    snowTown(S); const c = snowman({ expr: 'smile', sunhat: true, spk: null }); S.scene.add(c.g); const ab = labelBox(1.0, 1.2, 0.2, ['PHOTOS'], '#7c2d12', '#fde68a', 70); ab.position.set(1.2, -0.1, 0.2); c.arms[1].add(ab); const sc = suitcase(); sc.position.set(-1.2, -0.1, 0); c.arms[0].add(sc);
    post = (lt) => snowfall(lt, 40);
    return (lt, d) => { const k = clamp(lt / 1.6); c.g.position.set(lerp(-6, 0, k), 0, 1.4); c.g.rotation.y = lerp(Math.PI / 2, 0, clamp((k - 0.7) / 0.3)); c.hop(lt, 0, k < 1 ? 0.3 : 0.05); c.arms[1].rotation.z = 0.3;
      const p = ease(clamp(lt / d)); look(lerp(-3, 0.5, p), 3.6, lerp(10, 8.5, p), lerp(-3, 0, p), 2.6, 1.4); };
  },
  albumOpen(S) {
    snowTown(S); const c = snowman({ expr: 'smile', sunhat: true, spk: null }); c.g.position.set(0, 0, 1.4); S.scene.add(c.g);
    post = (lt) => { snowfall(lt, 30); album(lt, 0, 0.1); };
    return (lt, d) => { c.hop(lt, 0, 0.05); look(0, 3.4, lerp(7.2, 6.8, lt / d), 0, 2.8, 1.4); };
  },
  carlCU(S) {
    snowTown(S); const c = snowman({ expr: 'smile', sunhat: true, spk: 'k' }); c.g.position.set(0, 0, 1.4); S.scene.add(c.g); const ab = labelBox(1.0, 1.2, 0.2, ['PHOTOS'], '#7c2d12', '#fde68a', 70); ab.position.set(1.2, -0.1, 0.2); c.arms[1].add(ab);
    post = (lt) => snowfall(lt, 30);
    return (lt, d) => { c.setExpr(lt > 1.5 ? 'love' : 'smile'); c.head.rotation.z = Math.sin(lt * 1.2) * 0.06; c.arms[1].rotation.z = 0.5; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.5, lerp(5.8, 5.2, p), 0, 3.1, 1.4); };
  },
  holdReact(S) {
    snowTown(S); const r = reporter(-0.9, 1.6, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0, 1.6); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => { snowfall(lt, 30, 0.4); vignette(0.3); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(7.8, 7.5, lt / d), 0.05, 2.9, 1.6); };
  },
  puddlePhoto(S) {
    snowTown(S); post = (lt) => { snowfall(lt, 30); album(lt, 1, -1); }; return (lt, d) => { look(0, 3.4, lerp(7.0, 6.6, lt / d), 0, 2.8, 1.4); };
  },
  iceArrive(S) {
    snowTown(S); const sm = [-3, 3].map((x, i) => { const s = snowman({ expr: 'neutral', shirt: false, hat: !!i }); s.g.position.set(x, 0, 0.6); s.g.rotation.y = i ? -0.5 : 0.5; S.scene.add(s.g); return s; }); const cool = box(1.8, 1.2, 1.2, lam('#0ea5e9')); cool.position.set(0, 0.6, 1.2); S.scene.add(cool); const lid = box(1.9, 0.2, 1.3, lam('#ffffff')); S.scene.add(lid);
    const ic = iceCube(); S.scene.add(ic.g); const T = 0.6;
    post = (lt) => { snowfall(lt, 30); if (lt > T && lt < T + 0.5) sparks(...proj(0, 1.6, 1.4).slice(0, 2), lt, T, 0.5); };
    return (lt, d) => { const k = clamp((lt - T) / 0.5); lid.position.set(0, 1.3 + k * 1.2, 1.2 - k * 0.8); lid.rotation.x = -k * 1.2; ic.g.position.set(k * 0.8, 1.2 + Math.sin(k * Math.PI) * 1.4 - (k >= 1 ? 1.2 : 0), 1.4 + k * 1.0); if (k >= 1) ic.g.position.y = Math.abs(Math.sin(lt * 6)) * 0.3; sm.forEach(s => s.setExpr(lt > T + 0.4 ? 'shock' : 'neutral'));
      const p = ease(clamp(lt / d)); look(lerp(0.5, 0.3, p), 3.0, lerp(8.5, 7.5, p), 0.3, 1.4, 1.6); };
  },
  iceCU(S) {
    snowTown(S); const ic = iceCube({ spk: 'k' }); ic.g.position.set(0, 0, 2.0); S.scene.add(ic.g);
    post = (lt) => { snowfall(lt, 20); sparkleAt([[-0.6, 1.2, 2.2], [0.6, 0.9, 2.2]], lt, 0.6); };
    return (lt, d) => { ic.g.position.y = Math.abs(Math.sin(lt * 5)) * 0.12; ic.g.rotation.y = Math.sin(lt * 1.5) * 0.2; const p = ease(clamp(lt / d)); look(lerp(0.4, 0.15, p), 1.6, lerp(7.0, 6.3, p), 0, 0.8, 2.0); };
  },
  snowmenReact(S) {
    snowTown(S); const sm = [-3.4, 0, 3.4].map((x, i) => { const s = snowman({ expr: 'shock', shirt: false, hat: i === 1 }); s.g.position.set(x, 0, 0.4); S.scene.add(s.g); return s; }); const ic = iceCube(); ic.g.position.set(0, 0, 3.0); ic.g.rotation.y = Math.PI; S.scene.add(ic.g);
    post = (lt) => snowfall(lt, 40);
    return (lt, d) => { sm.forEach((s, i) => { s.setExpr(lt > 0.8 ? (i === 1 ? 'love' : 'shock') : 'shock'); s.head.rotation.x = 0.35; }); ic.g.position.y = Math.abs(Math.sin(lt * 5)) * 0.12; const p = ease(clamp(lt / d)); look(lerp(-1, 1, p), 4.2, lerp(11, 10, p), 0, 2.4, 1.2); };
  },
  reporterLower(S) {
    snowTown(S); const r = reporter(0.2, 1.8, 0.05); S.scene.add(r.g); const sc = box(1.3, 0.3, 0.82, lam('#7c3aed')); sc.position.y = 2.42; r.g.add(sc); const ic = iceCube(); ic.g.position.set(-1.8, 0, 2.6); ic.g.rotation.y = 0.4; S.scene.add(ic.g);
    const sm = [-3.6, 3.6].map((x, i) => { const s = snowman({ expr: 'smile', sunhat: true }); s.g.position.set(x, 0, -0.5); S.scene.add(s.g); const sc2 = suitcase(); sc2.position.set(1.2, -0.1, 0); s.arms[1].add(sc2); return s; });
    post = (lt) => snowfall(lt, 40);
    return (lt, d) => { ic.g.position.y = Math.abs(Math.sin(lt * 5)) * 0.12; sm.forEach((s, i) => s.hop(lt, i, 0.2));
      const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.25, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.6, lerp(10.5, 9.2, p), -0.2, 2.8, 1.2); };
  },
  endCardShot,
};
const PLAN = [
  ['winterTown', 0, { noGround: true }], ['snowmenMarch', 2.1, { noGround: true }], ['signCU', 4.6, { noGround: true }], ['witnessShout', 6.0, { noGround: true }],
  ['carlPack', 8.2, { noGround: true }], ['sunscreenCU', 10.6, { noGround: true }], ['carlWave', 13.0, { noGround: true }], ['reporterSnow', 14.6, { noGround: true }],
  ['agencyWide', 17.3, { noGround: true }], ['agentCU', 20.2, { noGround: true }], ['freezerBoard', 22.6, { noGround: true }], ['witnessStare', 24.0, { noGround: true }],
  ['beachFridges', 26.9, { noGround: true }], ['lifeguardCU', 29.8, { noGround: true }], ['fridgeOcean', 32.4, { noGround: true }], ['reporterFollow', 33.4, { noGround: true }], ['reporterCam', 34.2, { noGround: true }],
  ['carlReturn', 38.4, { noGround: true }], ['albumOpen', 40.6, { noGround: true }], ['carlCU', 42.9, { noGround: true }], ['holdReact', 45.8, { noGround: true }],
  ['puddlePhoto', 47.2, { noGround: true }], ['iceArrive', 49.3, { noGround: true }], ['iceCU', 51.5, { noGround: true }], ['snowmenReact', 53.2, { noGround: true }], ['reporterLower', 55.2, { noGround: true }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['SNOWMEN', 'BEACH', 'HOLIDAYS', 'WHY', 'SKIBIDI', 'PAPERWORK', 'SUNSCREEN', 'NINE', 'HUNDRED', 'HOT', 'NORMAL', 'FREEZER', 'TICKETS', 'ICE', 'TRAY', 'HAND', 'REFRIGERATORS', 'FRIDGE', 'OCEAN', 'EXPLANATION', 'ALBUM', 'WATER', 'SIX', 'MINUTES', 'BACK', 'WORTH']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], k: ['CARL THE SNOWMAN', '#e0f2fe'], a: ['TRAVEL AGENT', '#67e8f9'], l: ['LIFEGUARD', '#fca5a5'] };
