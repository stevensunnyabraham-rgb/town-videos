// ================= Episode 17: Clouds have receipts =================
// ---------- textures ----------
function receiptTex(lines, w = 256, h = 640) {
  return canvasTex(w, h, (g) => {
    g.fillStyle = '#fffdf5'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#15151c'; g.textAlign = 'center'; g.textBaseline = 'middle';
    lines.forEach((l, i) => { const big = l.startsWith('$'); g.font = `900 ${big ? 62 : 40}px Cap`; g.fillStyle = big ? '#b91c1c' : '#15151c'; g.fillText(l, w / 2, 70 + i * (h - 120) / Math.max(1, lines.length - 1)); });
    g.strokeStyle = '#9ca3af'; g.setLineDash([10, 10]); g.lineWidth = 4; [140, h - 150].forEach(y => { g.beginPath(); g.moveTo(20, y); g.lineTo(w - 20, y); g.stroke(); });
  });
}
const RECEIPT_MAIN = ['SKY SHADE', 'SHADE x 3 SEC', '$12.00', 'TIP: 20%', 'THANK YOU'];
function shadeTex() {
  return canvasTex(256, 256, (g) => { g.fillStyle = 'rgba(20,20,40,0.42)'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#fde047'; g.lineWidth = 12; g.setLineDash([28, 18]); g.strokeRect(8, 8, 240, 240); });
}
const SHADE_T = shadeTex();
// ---------- the cloud (shade clouds, the cashier, the thundercloud, the personal cloud) ----------
function makeSkyCloud(o = {}) {
  const g = new THREE.Group(); const col = o.col || '#e5e7eb';
  const bm = lam(col, { emissive: o.em ?? 0x2a2a2a });
  let expr = o.expr || 'flat', open = false;
  const fm = new THREE.MeshToonMaterial({ map: faceTex(col, expr), gradientMap: grad, emissive: o.em ?? 0x2a2a2a });
  const head = new THREE.Group(); g.add(head);
  const hm = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.0, 2.0), [bm, bm, bm, bm, fm, bm]); addOutline(hm, 0.08); head.add(hm);
  const puffs = [[-1.75, -0.25, -0.35, 1.6, 1.5, 1.7], [1.75, -0.15, -0.35, 1.7, 1.6, 1.7], [-0.6, 1.2, -0.45, 1.5, 1.0, 1.4], [0.75, 1.05, -0.5, 1.6, 1.1, 1.4], [2.75, -0.55, -0.55, 1.1, 1.0, 1.2], [-2.75, -0.45, -0.6, 1.0, 1.1, 1.2]].map(([x, y, z, w, h, d]) => { const b = box(w, h, d, bm, false, 0.08); b.position.set(x, y, z); b.x0 = x; b.y0 = y; g.add(b); return b; });
  if (o.visor) {
    const vm = lam('#16a34a'); const band = box(2.32, 0.32, 2.12, vm, false, 0.05); band.position.set(0, 0.86, 0); head.add(band);
    const brim = box(2.3, 0.12, 1.1, lam('#22c55e'), false, 0.05); brim.position.set(0, 0.8, 1.45); brim.rotation.x = 0.22; head.add(brim);
  }
  if (o.brows) { [-1, 1].forEach(s => { const b = box(0.6, 0.16, 0.1, lam('#374151'), false, 0.03); b.position.set(s * 0.5, 0.58, 1.03); b.rotation.z = s * (o.brows === 'angry' ? -0.35 : 0.12); head.add(b); }); }
  let paper = null, pg = null, pLen = o.paperLen || 2.0;
  if (o.printer) {
    const pr = box(1.3, 0.6, 0.95, lam('#374151'), false, 0.05); pr.position.set(0, -1.25, 0.35); g.add(pr);
    const sl = box(1.0, 0.08, 0.12, lam('#111'), false, 0); sl.position.set(0, -1.5, 0.8); g.add(sl);
    const led = box(0.16, 0.16, 0.06, lam('#22c55e', { emissive: 0x16a34a }), false, 0.02); led.position.set(0.45, -1.15, 0.84); g.add(led);
    pg = new THREE.Group(); pg.position.set(0, -1.2, 0.55); g.add(pg);
    const geo = new THREE.PlaneGeometry(0.85, pLen); geo.translate(0, -pLen / 2, 0);
    paper = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ map: receiptTex(o.lines || RECEIPT_MAIN), gradientMap: grad, side: THREE.DoubleSide })); pg.add(paper); paper.position.y = pLen;
  }
  if (o.s) g.scale.setScalar(o.s);
  const api = {
    g, head, fm, puffs, spk: o.spk || null,
    setExpr(e) { expr = e; fm.map = faceTex(col, e, '', false, open); fm.needsUpdate = true; },
    setMouth(op) { if (op === open) return; open = op; fm.map = faceTex(col, expr, '', false, op); fm.needsUpdate = true; },
    printOut(k) { if (paper) paper.position.y = pLen * (1 - clamp(k)); },
    puff(lt, a = 1) { puffs.forEach((p, i) => { p.position.y = p.y0 + Math.sin(lt * 1.7 + i * 1.3) * 0.08 * a; p.position.x = p.x0 + Math.sin(lt * 1.1 + i) * 0.05 * a; }); head.rotation.z = Math.sin(lt * 0.9) * 0.03 * a; },
    paperSway(lt) { if (pg) pg.rotation.x = Math.sin(lt * 3) * 0.12; },
  };
  api.printOut(o.printed ?? 0);
  if (api.spk) CHARS.push(api);
  return api;
}
function cashierCloud(o = {}) { return makeSkyCloud({ visor: true, printer: true, expr: 'flat', spk: 'c', ...o }); }
function thunderCloud(o = {}) { const c = makeSkyCloud({ col: '#4b5563', em: 0x000000, expr: 'angry', brows: 'angry', spk: 't', s: 2.0, ...o }); return c; }
function petCloud(o = {}) {
  const c = makeSkyCloud({ col: '#f8fafc', expr: 'smile', spk: 'p', s: 0.42, ...o });
  const geo = new THREE.ConeGeometry(2.6, 7, 16, 1, true); geo.translate(0, -3.5, 0);
  const beam = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide }));
  beam.position.y = -0.6; c.g.add(beam); c.beam = beam;
  const sn = box(0.9, 0.9, 0.9, new THREE.MeshBasicMaterial({ color: 0xfde047 }), false, 0.06); sn.position.set(1.9, 1.1, -0.2); sn.rotation.z = 0.785; c.g.add(sn); c.sunny = sn;
  return c;
}
function skyShadeClouds(S, n, seed = 2, o = {}) {
  const r = rng(seed);
  return Array.from({ length: n }, (_, i) => { const c = makeSkyCloud({ expr: ['flat', 'smug', 'neutral'][i % 3], printer: i % 2 === 0, printed: 0.3 + r() * 0.5, s: (o.s || 1) * (0.75 + r() * 0.35), lines: ['SHADE', '$4.99', 'NO REFUNDS'] });
    c.x0 = (o.x0 ?? -20) + i * (o.dx || 10) + (r() - 0.5) * 3; c.y0 = (o.y || 10) + r() * 3; c.z0 = (o.z ?? -2) - r() * (o.zr || 6); c.ph = r() * 6; S.scene.add(c.g); c.g.position.set(c.x0, c.y0, c.z0); return c; });
}
function driftClouds(cs, lt, sp = 0.5) { cs.forEach((c, i) => { c.g.position.set(c.x0 + lt * sp * (i % 2 ? 1 : -1), c.y0 + Math.sin(lt * 0.8 + c.ph) * 0.25, c.z0); c.puff(lt + c.ph); c.paperSway(lt + i); }); }
function shadeSpot(S, x, z, w = 3, d = 3, o = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: SHADE_T, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, o.y ?? 0.06, z); S.scene.add(m);
  if (o.tag) { const g = new THREE.Group(); const p = box(0.12, 1.9, 0.12, lam('#78350f'), true, 0.02); p.position.y = 0.95; g.add(p); const t = labelBox(1.3, 0.8, 0.06, o.tag, '#fde047', '#111', 74); t.position.y = 2.1; g.add(t); g.position.set(x + w / 2 + 0.3, 0, z + d / 2 - 0.2); g.rotation.y = o.tagRy || -0.3; S.scene.add(g); m.tagG = g; }
  return m;
}
function sunDisk(S, x, y, z, s = 1) { const b = box(3 * s, 3 * s, 0.5, new THREE.MeshBasicMaterial({ color: 0xfde047 }), false, 0.12); b.position.set(x, y, z); b.rotation.z = 0.785; S.scene.add(b); return b; }
function paperIn(c, lines, arm = 'armR', s = 1, rx = 0) { const geo = new THREE.PlaneGeometry(0.55 * s, 1.1 * s); const p = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ map: receiptTex(lines), gradientMap: grad, side: THREE.DoubleSide })); p.position.set(0, -1.25 - 0.45 * s, 0.3); p.rotation.x = rx; c[arm].add(p); return p; }
// ---------- 2D effects ----------
function coins(x, y, lt, t0, n = 8, txt = '$') { if (lt < t0) return; ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 84px Cap'; ctx.lineWidth = 12; ctx.strokeStyle = '#111';
  for (let i = 0; i < n; i++) { const ph = ((lt - t0) * 0.9 + i / n) % 1; const a = -Math.PI / 2 + (i - n / 2) * 0.32; const r = 40 + ph * 300; ctx.globalAlpha = 1 - ph; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r + ph * ph * 200; ctx.strokeText(txt, px, py); ctx.fillStyle = '#4ade80'; ctx.fillText(txt, px, py); }
  ctx.restore(); }
function bolt(x0, y0, x1, y1, lt, seed = 1) { ctx.save(); ctx.lineJoin = 'round'; const r = rng(seed + Math.floor(lt * 20)); const pts = [[x0, y0]]; for (let i = 1; i < 7; i++) { const k = i / 7; pts.push([lerp(x0, x1, k) + (r() - 0.5) * 110, lerp(y0, y1, k)]); } pts.push([x1, y1]);
  [[38, '#111'], [22, '#fde047'], [8, '#ffffff']].forEach(([lw, c]) => { ctx.lineWidth = lw; ctx.strokeStyle = c; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }); ctx.restore(); }
function rain(lt, n = 70, a = 0.6) { ctx.save(); ctx.strokeStyle = `rgba(147,197,253,${a})`; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = (i * 157) % W; const y = ((lt * 1600 + i * 263) % (H + 200)) - 100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14, y + 60); ctx.stroke(); } ctx.restore(); }
function heatWaves(lt, a = 0.25) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 8; for (let j = 0; j < 5; j++) { ctx.beginPath(); for (let x = 0; x <= W; x += 30) { const y = 1650 - j * 90 + Math.sin(x * 0.02 + lt * 6 + j) * 14; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } ctx.restore(); }
function stamp(text, x, y, lt, t0, col = '#dc2626', rot = -0.15, size = 120) { if (lt < t0) return; const s = lt - t0 < 0.2 ? lerp(2.2, 1, easeOut((lt - t0) / 0.2)) : 1; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.font = `900 ${size}px Cap`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(text).width + 60;
  ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); ctx.fillStyle = col; ctx.fillText(text, 0, 4); ctx.restore(); }
// ---------- cast ----------
function jogger(o = {}) { const c = makeChar({ shirt: '#f97316', pants: '#111827', sleeves: 'short', hair: '#111', skin: '#8d5a3b', expr: 'neutral', spk: 'j', shoes: '#22d3ee', collar: '#fdba74', ...o }); const hb = box(1.14, 0.18, 1.14, lam('#ef4444'), false, 0.03); hb.position.y = 0.95; c.head.add(hb); return c; }
function run(c, lt, amp = 1.0, sp = 14) { const s = Math.sin(lt * sp); c.legL.rotation.x = s * amp; c.legR.rotation.x = -s * amp; c.armL.rotation.x = -s * amp * 1.1; c.armR.rotation.x = s * amp * 1.1; c.g.position.y = Math.abs(Math.cos(lt * sp)) * 0.18; }
function family(S, x, z, o = {}) {
  const dad = makeChar({ shirt: '#0ea5e9', pants: '#1e3a8a', hair: '#78350f', skin: '#e0ac69', expr: 'nervous', spk: o.dadSpk === undefined ? 'd' : o.dadSpk, acc: 'glasses', sleeves: 'short' });
  const mom = makeChar({ shirt: '#ec4899', pants: '#334155', hair: '#111', long: true, lashes: true, skin: '#e0ac69', expr: 'nervous', sleeves: 'short' });
  const ks = [0, 1, 2].map(i => kid(i + 1, { expr: 'nervous', skin: '#e0ac69', sleeves: 'short' }));
  const all = [dad, mom, ...ks]; const off = [[-0.55, -0.45], [0.55, -0.45], [-0.7, 0.55], [0.05, 0.6], [0.75, 0.5]];
  all.forEach((c, i) => { c.g.position.set(x + off[i][0], 0, z + off[i][1]); S.scene.add(c.g); c.ox = off[i][0]; c.oz = off[i][1]; });
  return { dad, mom, ks, all, x, z };
}
// ---------- sets ----------
function cloudStreet(S, o = {}) {
  const hs = street(S, o.seed || 4); const cs = skyShadeClouds(S, o.n || 5, o.cseed || 3, { y: 10, z: -3, x0: -20, dx: 10 });
  if (!o.noSpots) [[-8, 1.6], [4, 1.6], [13, 1.6]].forEach(([x, z], i) => shadeSpot(S, x, z, 2.6, 2.4, i === 1 ? { tag: ['SHADE', '$4.99'] } : {}));
  return { hs, cs };
}
function parkSet(S, o = {}) {
  S.scene.background.set('#93c5fd'); S.scene.fog.color.set('#93c5fd');
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), lam('#65a30d')); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; S.scene.add(gr);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(3, 200), lam('#e7d3a8')); path.rotation.x = -Math.PI / 2; path.position.set(-6, 0.02, 0); path.receiveShadow = true; S.scene.add(path);
  [[-12, -8, 1.0], [10, -10, 1.1], [16, -2, 0.9], [-16, 2, 0.9], [4, -18, 1.2], [-6, -16, 1.0]].forEach(([x, z, s]) => tree(S, x, z, s));
  [[-9.5, -1], [8.5, 2]].forEach(([x, z]) => { const b = box(3, 0.25, 1, lam('#92400e')); b.position.set(x, 0.9, z); S.scene.add(b); const bb = box(3, 0.9, 0.2, lam('#92400e')); bb.position.set(x, 1.5, z - 0.45); S.scene.add(bb); [-1.2, 1.2].forEach(dx => { const l = box(0.2, 0.9, 0.8, lam('#374151'), false, 0.02); l.position.set(x + dx, 0.45, z); S.scene.add(l); }); });
  const bl = box(2.6, 0.06, 2.0, lam('#fca5a5'), false, 0.02); bl.position.set(6, 0.04, -4); S.scene.add(bl);
  const fnt = mesh(new THREE.CylinderGeometry(2.2, 2.4, 0.8, 10), lam('#a8a29e')); fnt.position.set(-4, 0.4, -9); S.scene.add(fnt); const wt = mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.1, 10), lam('#38bdf8'), 0); wt.position.set(-4, 0.82, -9); S.scene.add(wt);
  const sun = sunDisk(S, 9, 24, -30, 1.6);
  const spot = shadeSpot(S, 0, 0, 2.4, 2.2, { tag: ['SHADE', '$5 / MIN'], tagRy: -0.5 });
  const cc = cashierCloud({ spk: o.cloudSpk ?? null, printed: 0.35, lines: ['FAMILY', 'SHADE x 5', '$25 / MIN'] }); cc.g.position.set(0, 8.5, -0.5); S.scene.add(cc.g);
  const bg = [0, 1, 2].map(i => { const c = folk(i + 3, { expr: 'nervous', sleeves: 'short' }); c.g.position.set([-11, 12, -2][i], 0, [-4, -5, -12][i]); c.g.rotation.y = [0.6, -0.5, 0.2][i]; S.scene.add(c.g); return c; });
  return { sun, spot, cc, bg, tick(lt) { cc.puff(lt); cc.paperSway(lt); bg.forEach((c, i) => { c.armL.rotation.z = -1.4 + Math.sin(lt * 9 + i) * 0.5; c.head.rotation.y = Math.sin(lt * 2 + i) * 0.4; }); } };
}
function negoSet(S, o = {}) {
  const T = townHall(S); const tb = box(4.4, 0.2, 1.8, lam('#7c2d12')); tb.position.set(0, 1.5, 2.0); S.scene.add(tb);
  [[-2, 1.3], [2, 1.3], [-2, 2.7], [2, 2.7]].forEach(([x, z]) => { const l = box(0.2, 1.4, 0.2, lam('#451a03'), false, 0.02); l.position.set(x, 0.7, z); S.scene.add(l); });
  const pp = [-1.2, 0.0, 1.1].map((x, i) => { const p = box(0.8, 0.04, 1.0, lam('#f8fafc'), false, 0.02); p.position.set(x, 1.63 + i * 0.01, 2.0); p.rotation.y = (i - 1) * 0.3; S.scene.add(p); return p; });
  const fl = box(0.5, 0.8, 0.05, lam('#1e3a8a'), false, 0.02); fl.position.set(1.8, 2.1, 1.6); S.scene.add(fl); const fp = box(0.05, 1.0, 0.05, lam('#facc15'), false, 0.01); fp.position.set(1.55, 2.0, 1.6); S.scene.add(fp);
  const lot = labelBox(2.4, 1.0, 0.08, ['PARKING', 'LOT'], '#1d4ed8', '#fff', 90); lot.position.set(-6.5, 2.6, 3.2); lot.rotation.y = 0.4; S.scene.add(lot); const lp = box(0.12, 2.2, 0.12, lam('#374151'), false, 0.02); lp.position.set(-6.5, 1.1, 3.15); S.scene.add(lp);
  const carB = car('#ef4444'); carB.position.set(-9, 0, 5.5); S.scene.add(carB);
  return { ...T, table: tb, pp, carB };
}
// ---------- shots ----------
const SHOTS = {
  // 0-2.0 wide town with paid shade
  townWide(S) {
    const C = cloudStreet(S, { n: 5 }); const ps = peds(S, 4, 1, -12);
    post = (lt) => { [[-8, 1.6], [4, 1.6], [13, 1.6]].forEach(([x, z], i) => tag(x, 0.6, z, '$4.99', lt, 0.25 + i * 0.35, { size: 42, bg: '#15803d', border: '#fde047' })); };
    return (lt, d) => { driftClouds(C.cs, lt, 0.6); walkPeds(ps, lt, 1.3);
      const p = easeOut(clamp(lt / d)); look(lerp(-4, 0, p), lerp(9.0, 6.0, p), lerp(36, 27, p), 0, lerp(5.5, 4.0, p), -1); };
  },
  // 2.0-3.9 push in on a cloud printing a receipt over a man in its shade
  cloudPush(S) {
    street(S, 4); const cc = cashierCloud({ spk: null }); cc.g.position.set(0, 8.2, 0.6); S.scene.add(cc.g); shadeSpot(S, 0, 1.6, 2.8, 2.6);
    const m = folk(2, { expr: 'neutral' }); m.g.position.set(0, 0, 1.6); m.g.rotation.y = 0.2; S.scene.add(m.g); const ps = peds(S, 3, 4, -8);
    post = (lt) => { if (lt > 0.6) coins(...proj(0, 6.2, 1.2).slice(0, 2), lt, 0.6, 6); };
    return (lt, d) => { cc.puff(lt); cc.printOut(clamp((lt - 0.4) / 1.2)); cc.paperSway(lt); walkPeds(ps, lt, 1.2); m.head.rotation.x = -0.5; m.setExpr(lt > 1.0 ? 'confused' : 'neutral');
      const p = easeOut(clamp(lt / d)); look(lerp(1.5, 0.6, p), lerp(4.0, 5.6, p), lerp(20, 12.5, p), 0, lerp(4.5, 5.2, p), 0.8); };
  },
  // 3.9-5.7 a man steps out of the shade to avoid the fee
  shadeStep(S) {
    street(S, 6); const cc = makeSkyCloud({ expr: 'smug', printer: true, printed: 0.6, lines: ['SHADE', '$4.99', 'NO REFUNDS'] }); cc.g.position.set(-1, 7.8, 0.4); S.scene.add(cc.g);
    const sp = shadeSpot(S, -1, 1.6, 2.6, 2.4, { tag: ['SHADE', '$4.99'] }); const m = folk(5, { expr: 'shock', acc: 'glasses' }); m.g.position.set(-1, 0, 1.6); S.scene.add(m.g);
    const T = 0.5;
    post = (lt) => { if (lt > T && lt < T + 0.6) dust([[1.2, 0.3, 1.8]], lt, T + 0.2, 0.6); if (lt > T + 0.4) sweat(lt, 1.8, 3.6, 1.7, T + 0.4); };
    return (lt, d) => { cc.puff(lt); cc.paperSway(lt); const k = easeOut(clamp((lt - T) / 0.5)); m.g.position.x = lerp(-1, 1.8, k); m.g.position.y = Math.sin(k * Math.PI) * 0.9; m.g.rotation.y = lerp(0, 0.5, k); m.armL.rotation.z = -2.2 * Math.sin(k * Math.PI); m.armR.rotation.z = 2.2 * Math.sin(k * Math.PI); m.setExpr(lt > T + 0.6 ? 'smug' : 'shock');
      cc.head.rotation.y = lerp(0, 0.4, k); cc.setExpr(lt > T + 0.6 ? 'angry' : 'smug');
      const p = ease(clamp(lt / d)); look(lerp(-0.6, 1.4, p), 4.4, lerp(16.0, 14.5, p), 1.0, 4.4, 1.0); };
  },
  // 5.7-8.0 witness freezes, then shouts
  witnessShout(S) {
    const C = cloudStreet(S, { n: 4, cseed: 7 }); const w = WIT(); w.g.position.set(0.6, 0, 1.6); S.scene.add(w.g); const T = 0.25;
    const rc = paperIn(w, ['SHADE', '$4.99'], 'armL');
    post = (lt) => { if (lt > T && lt < T + 1.2) shockLines(...proj(0.6, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { driftClouds(C.cs, lt, 0.4);
      if (lt < T) { w.setExpr('flat'); w.armL.rotation.x = -1.2; } else { w.setExpr('shock'); w.armL.rotation.x = 0; w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.6, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 0.9))), 0.5, 3.1, 1.0, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  // 8.0-10.0 tracking a jogger, a cloud glides along above him
  joggerTrack(S) {
    street(S, 9); const j = jogger({ spk: null }); j.g.rotation.y = Math.PI / 2; S.scene.add(j.g);
    const cc = cashierCloud({ spk: null }); S.scene.add(cc.g); const sp = shadeSpot(S, 0, 1.6, 2.6, 2.4); const ps = peds(S, 3, 2, -6);
    post = (lt) => { speedLines(lt, 0.25 * (1 - clamp((lt - 1.3) / 0.4))); };
    return (lt, d) => { const stopT = 1.4; const x = lt < stopT ? lerp(-8, 0, lt / stopT) : 0; j.g.position.set(x, 0, 1.6);
      if (lt < stopT) run(j, lt); else { j.g.position.y = 0; j.legL.rotation.x = j.legR.rotation.x = 0; j.armL.rotation.x = j.armR.rotation.x = 0; j.g.rotation.x = 0.35 + Math.sin(lt * 10) * 0.04; j.armL.rotation.z = -0.3; j.armR.rotation.z = 0.3; j.setExpr('worried'); j.g.rotation.y = lerp(Math.PI / 2, 0.3, clamp((lt - stopT) / 0.3)); }
      cc.g.position.set(x + 0.4, 8.3 + Math.sin(lt * 2) * 0.15, 0.8); sp.position.x = x; cc.puff(lt); walkPeds(ps, lt, 1.0);
      const p = ease(clamp(lt / d)); look(x + lerp(-1.5, 0.5, p), 4.6, 16.5, x, 5.0, 1.0); };
  },
  // 10.0-11.8 low angle: the cloud cashier prints a tiny invoice down to him
  receiptPrint(S) {
    street(S, 9); const cc = cashierCloud({ spk: null, paperLen: 2.2, lines: RECEIPT_MAIN }); cc.g.position.set(0.4, 8.0, 0.8); S.scene.add(cc.g);
    const j = jogger({ spk: null, expr: 'shock' }); j.g.position.set(0, 0, 1.6); j.g.rotation.y = 0.2; S.scene.add(j.g); shadeSpot(S, 0, 1.6, 2.6, 2.4);
    post = (lt) => { if (lt > 0.2) { const [x, y] = proj(0.4, 6.6, 1.4); ctx.save(); ctx.font = '900 60px Cap'; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 10; ctx.textAlign = 'center'; const tx = Math.floor(lt * 8) % 2 ? 'BRRR' : 'BZZT'; ctx.strokeText(tx, x + 300, y - 40); ctx.fillText(tx, x + 300, y - 40); ctx.restore(); } };
    return (lt, d) => { cc.puff(lt); cc.printOut(clamp(lt / 1.3)); cc.paperSway(lt * 2); cc.g.position.x = 0.4 + Math.sin(lt * 40) * 0.03 * (lt < 1.3 ? 1 : 0); cc.setExpr('flat');
      j.head.rotation.x = -0.6; j.armR.rotation.x = -2.6 + Math.sin(lt * 4) * 0.1; j.setExpr('shock');
      const p = ease(clamp(lt / d)); look(lerp(2.6, 3.2, p), 1.3, lerp(8.5, 7.6, p), 0.4, lerp(5.6, 6.6, p), 0.8); };
  },
  // 11.8-14.4 jogger reaction close-up with the receipt
  joggerCU(S) {
    street(S, 9); const j = jogger(); j.g.position.set(0, 0, 1.6); j.g.rotation.y = 0.05; S.scene.add(j.g); shadeSpot(S, 0, 1.6, 2.6, 2.4);
    const rc = paperIn(j, RECEIPT_MAIN, 'armR', 1.3, 1.7); j.armR.rotation.x = -1.7;
    post = (lt) => { sweat(lt, 0.7, 3.9, 2.0, 0.3); if (lt > 0.4 && lt < 1.6) shockLines(...proj(0, 3.0, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { j.setExpr(lt < 0.4 ? 'confused' : 'shock'); j.armR.rotation.x = -1.7 + Math.sin(lt * 9) * 0.06; j.armL.rotation.z = lt > 1.0 ? -2.2 - Math.sin(lt * 10) * 0.25 : -0.2; j.head.rotation.y = Math.sin(lt * 1.5) * 0.08; j.g.position.y = lt > 0.4 ? Math.abs(Math.sin(lt * 7)) * 0.05 : 0;
      const p = ease(clamp(lt / d)); look(lerp(1.0, 0.5, p), 3.0, lerp(8.8, 7.8, p), 0.35, 2.6, 1.6); };
  },
  // 14.4-17.3 reporter on the street
  reporterStreet(S) {
    const C = cloudStreet(S, { n: 4, cseed: 11 }); const r = reporter(0.3, 1.8, -0.05); S.scene.add(r.g);
    const j = jogger({ spk: null, expr: 'angry' }); j.g.position.set(-4.5, 0, 0.8); j.g.rotation.y = 0.6; S.scene.add(j.g); paperIn(j, RECEIPT_MAIN, 'armR', 1, 1.5); j.armR.rotation.x = -1.5;
    post = (lt) => { if (lt > 0.2 && lt < 0.5) star(...proj(1.3, 3.2, 2.6).slice(0, 2), 70, 1); };
    return (lt, d) => { driftClouds(C.cs, lt, 0.5); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.armL.rotation.x = Math.sin(lt * 2) * 0.1; r.setExpr('flat');
      j.armL.rotation.z = -1.8 - Math.sin(lt * 7) * 0.4; j.head.rotation.x = -0.4;
      const p = ease(clamp(lt / d)); look(lerp(0.2, -0.6, p), 3.6, lerp(12.5, 11.0, p), -0.6, 3.2, 1.0); };
  },
  // 17.3-19.6 park wide: the family in one square of shade
  parkWide(S) {
    const P = parkSet(S); const F = family(S, 0, 0, { dadSpk: null });
    post = (lt) => { glowRays(...proj(9, 24, -30).slice(0, 2), 0.55); heatWaves(lt, 0.16); };
    return (lt, d) => { P.tick(lt); F.all.forEach((c, i) => { c.g.position.y = Math.abs(Math.sin(lt * 5 + i)) * 0.04; c.head.rotation.y = Math.sin(lt * 1.5 + i) * 0.3; });
      const p = easeOut(clamp(lt / d)); look(lerp(-6, -3, p), lerp(9, 7, p), lerp(22, 16, p), 0, lerp(4.5, 3.6, p), -1); };
  },
  // 19.6-21.4 high angle on the crowded square
  parkTop(S) {
    const P = parkSet(S); const F = family(S, 0, 0, { dadSpk: null });
    post = (lt) => { sweat(lt, 2.0, 2.4, 1.2, 0.2); sweat(lt, -1.6, 2.6, 0.8, 0.6); };
    return (lt, d) => { P.tick(lt); F.all.forEach((c, i) => { const sq = 0.15 * Math.sin(lt * 3 + i); c.g.position.x = F.x + c.ox * (1 + sq); c.armL.rotation.z = -0.2; c.armR.rotation.z = 0.2; c.head.rotation.y = Math.sin(lt * 2 + i) * 0.4; });
      F.ks[2].g.position.x = 0.75 + Math.max(0, Math.sin(lt * 2.4)) * 0.6; // the little one keeps sliding out of the shade
      const p = ease(clamp(lt / d)); look(lerp(1.5, 0.5, p), lerp(13, 11.5, p), lerp(7, 5.5, p), 0, 0.5, 0); };
  },
  // 21.4-23.8 dad: everybody suck in! (they all squash)
  dadCU(S) {
    const P = parkSet(S); const F = family(S, 0, 0);
    post = (lt) => { if (lt > 0.6) dust([[-1.2, 1.5, 0.3], [1.2, 1.5, 0.3]], lt, 0.6, 0.5); };
    return (lt, d) => { P.tick(lt); const k = back(clamp((lt - 0.55) / 0.35));
      F.all.forEach((c, i) => { if (c === F.dad) return; c.g.scale.set((i > 1 ? 0.68 : 1) * lerp(1, 0.72, k), (i > 1 ? 0.68 : 1) * lerp(1, 1.12, k), (i > 1 ? 0.68 : 1)); c.g.position.x = F.x + c.ox * lerp(1, 0.6, k); c.setExpr(lt > 0.6 ? 'shock' : 'nervous'); });
      F.dad.setExpr(lt > 0.4 ? 'angry' : 'nervous'); F.dad.armL.rotation.z = -1.2 - Math.sin(lt * 8) * 0.4; F.dad.armR.rotation.z = 1.2 + Math.sin(lt * 8) * 0.4; F.dad.g.rotation.y = 0.15;
      const p = ease(clamp(lt / d)); look(lerp(-0.2, -0.6, p), 3.3, lerp(7.8, 6.6, p), -0.3, 2.4, 0); };
  },
  // 23.8-26.8 witness in the park, staring in disbelief
  witnessStare(S) {
    const P = parkSet(S); const F = family(S, 0, 0, { dadSpk: null }); F.all.forEach(c => c.g.scale.multiply(V(0.75, 1.1, 1)));
    const w = WIT(); w.g.position.set(3.6, 0, 3.2); w.g.rotation.y = -0.3; S.scene.add(w.g); const T = 0.3;
    post = (lt) => { dust([[3.6, 3.2, 3.5]], lt, T, 0.9); };
    return (lt, d) => { P.tick(lt); w.setExpr(lt < T ? 'flat' : lt < 0.9 ? 'shock' : 'angry'); w.armL.rotation.x = lt > 0.9 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.armR.rotation.x = lt > 0.9 ? -1.0 - Math.sin(lt * 7) * 0.3 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : -0.4;
      F.all.forEach((c, i) => c.head.rotation.y = Math.sin(lt * 2 + i) * 0.3);
      const p = ease(clamp(lt / d)); look(lerp(6.0, 5.2, p), 3.6, lerp(13.0, 11.8, p), 2.2, 2.6, 1.6, lt > T && lt < T + 0.35 ? 0.08 : 0, lt); };
  },
  // 26.8-28.6 town hall, the thundercloud arrives
  thunderWide(S) {
    const N = negoSet(S); const tc = thunderCloud({ spk: null }); S.scene.add(tc.g); const m = mayor({ spk: null }); m.g.position.set(-1.2, 0, 3.0); m.g.rotation.y = Math.PI; S.scene.add(m.g);
    post = (lt) => { if (lt > 1.1 && lt < 1.3) impactFlash(lt, 1.1); vignette(0.2 + 0.2 * clamp(lt / 1.2)); };
    return (lt, d) => { const k = easeOut(clamp(lt / 1.2)); tc.g.position.set(lerp(-18, 0, k), 12.5, 0); tc.puff(lt, 2); tc.setExpr('angry');
      S.scene.background.lerpColors(new THREE.Color('#7cc6ff'), new THREE.Color('#64748b'), k); m.head.rotation.x = -0.6;
      const p = ease(clamp(lt / d)); look(lerp(3, 1, p), lerp(5, 4, p), lerp(26, 22, p), 0, lerp(6.5, 8, p), 0); };
  },
  // 28.6-30.3 mayor at the negotiating table under the thundercloud
  negoTable(S) {
    S.scene.background.set('#64748b'); const N = negoSet(S); const tc = thunderCloud({ spk: null }); tc.g.position.set(0.5, 9.6, -0.5); S.scene.add(tc.g);
    const m = mayor({ spk: null }); m.g.position.set(-0.4, 0, 3.4); m.g.rotation.y = Math.PI - 0.15; S.scene.add(m.g);
    const r = reporter(-4.2, 3.6, 2.6); S.scene.add(r.g);
    post = (lt) => { vignette(0.35); };
    return (lt, d) => { tc.puff(lt, 2); m.head.rotation.x = -0.55; m.armR.rotation.x = -1.6 + Math.sin(lt * 4) * 0.4; m.armL.rotation.x = -1.0; N.pp[1].position.z = 2.0 - clamp(lt / 1.2) * 0.4;
      r.armR.rotation.x = -1.9; r.armR.rotation.z = 0.4; r.head.rotation.x = -0.3;
      const p = ease(clamp(lt / d)); look(lerp(4.5, 3.0, p), lerp(3.0, 2.6, p), lerp(17, 15.5, p), -0.5, lerp(4.8, 5.4, p), 1.5); };
  },
  // 30.3-32.7 mayor close-up making his offer
  mayorCU(S) {
    S.scene.background.set('#64748b'); negoSet(S); const tc = thunderCloud({ spk: null }); tc.g.position.set(0, 11.5, -1); S.scene.add(tc.g);
    const m = mayor(); m.g.position.set(-0.4, 0, 3.0); m.g.rotation.y = 0.15; S.scene.add(m.g);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { tc.puff(lt, 2); m.setExpr(lt > 0.8 ? 'smile' : 'smug'); m.armR.rotation.z = lerp(0, 1.6, ease(clamp((lt - 0.6) / 0.5))); m.armR.rotation.x = -0.4; m.armL.rotation.x = -1.2 + Math.sin(lt * 3) * 0.1; m.head.rotation.y = Math.sin(lt * 1.2) * 0.1;
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.2, p), 3.2, lerp(8.8, 7.6, p), -0.3, 2.7, 3.0); };
  },
  // 32.7-34.6 low angle: the thundercloud's counteroffer, lightning hits the parked car
  thunderCU(S) {
    S.scene.background.set('#475569'); const N = negoSet(S); const tc = thunderCloud(); tc.g.position.set(0, 9.5, 0); S.scene.add(tc.g); const T = 1.25;
    post = (lt) => { rain(lt, 50, 0.45); if (lt > T && lt < T + 0.35) { const [x0, y0] = proj(0.5, 7.6, 1.2); const [x1, y1] = proj(-9, 1.2, 5.5); bolt(x0, y0, x1, y1, lt, 4); impactFlash(lt, T); } if (lt > T + 0.2) smoke([[-9, 2.2, 5.5]], lt, 0.8); };
    return (lt, d) => { tc.puff(lt, 2.5); tc.setExpr(lt > T ? 'smug' : 'angry'); tc.g.position.y = 9.5 + Math.sin(lt * 2) * 0.2; N.carB.position.y = lt > T && lt < T + 0.4 ? Math.abs(Math.sin((lt - T) * 25)) * 0.4 : 0;
      const p = ease(clamp(lt / d)); look(lerp(3.5, 2.8, p), 1.6, lerp(13, 11.5, p), lerp(0, -1.5, p), lerp(8.5, 7, p), 1, lt > T && lt < T + 0.4 ? 0.12 : 0, lt); };
  },
  // 34.6-36.6 reporter follows the action with the mic
  reporterFollow(S) {
    S.scene.background.set('#64748b'); const N = negoSet(S); const tc = thunderCloud({ spk: null }); tc.g.position.set(0, 11.5, -1); S.scene.add(tc.g);
    const m = mayor({ spk: null, expr: 'nervous' }); m.g.position.set(-1.0, 0, 3.0); m.g.rotation.y = Math.PI; S.scene.add(m.g);
    const r = reporter(2.6, 5.4, -0.8); S.scene.add(r.g);
    post = (lt) => { smoke([[-9, 2.2, 5.5]], lt, 0.8); };
    return (lt, d) => { tc.puff(lt, 2); const k = clamp(lt / d); r.g.position.x = lerp(3.4, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.armR.rotation.z = -0.3; r.g.rotation.y = lerp(-1.3, -0.5, k); r.setExpr('flat');
      m.armR.rotation.x = -2.4 + Math.sin(lt * 6) * 0.3; m.head.rotation.x = -0.5;
      const p = ease(k); look(lerp(4.0, 2.5, p), 4.0, lerp(17.5, 16.0, p), lerp(1.2, 0, p), 3.4, 3.5); };
  },
  // 36.6-39.4 reporter to camera, slow zoom
  reporterCam(S) {
    S.scene.background.set('#64748b'); negoSet(S); const tc = thunderCloud({ spk: null }); tc.g.position.set(-3, 12, -3); S.scene.add(tc.g);
    const r = reporter(0.4, 4.0, 0.0); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 2.8));
    return (lt, d) => { tc.puff(lt, 2); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat');
      const z = lerp(12.0, 8.6, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 4.0); };
  },
  // 39.4-41.5 the cloud cashier descends with a subscription board
  planReveal(S) {
    negoSet(S); const cc = cashierCloud({ spk: null, printed: 0.2 }); S.scene.add(cc.g);
    const brd = labelBox(3.4, 2.4, 0.1, ['SHADE PLUS', '$9.99/MONTH', 'RAIN INCLUDED'], '#fef9c3', '#15803d', 52); brd.position.set(0, -3.4, 1.0); cc.g.add(brd);
    [-1.2, 1.2].forEach(x => { const s = box(0.05, 1.2, 0.05, lam('#111'), false, 0); s.position.set(x, -1.95, 1.0); cc.g.add(s); });
    const m = mayor({ spk: null, expr: 'confused' }); m.g.position.set(-1.6, 0, 3.6); m.g.rotation.y = 2.7; S.scene.add(m.g);
    post = (lt) => { sparkleAt([[-1.6, 5.4, 1.2], [1.7, 5.0, 1.2], [0, 7.7, 1.2]], lt); glowRays(...proj(0, 6.6, 0.8).slice(0, 2), 0.35); };
    return (lt, d) => { const k = easeOut(clamp(lt / 1.3)); cc.g.position.set(0, lerp(14, 8.6, k), 0.6); cc.puff(lt); cc.setExpr('flat'); brd.rotation.z = Math.sin(lt * 2.4) * 0.06 * (1 - k * 0.6);
      m.head.rotation.x = -0.45; m.armL.rotation.z = -0.4; m.armR.rotation.x = -0.6 + Math.sin(lt * 3) * 0.1;
      const p = ease(clamp(lt / d)); look(lerp(2.5, 1.0, p), lerp(3.5, 4.4, p), lerp(15, 13, p), 0, lerp(6.5, 5.6, p), 1); };
  },
  // 41.5-42.9 closer on the plan; mayor squints
  planBoard(S) {
    negoSet(S); const cc = cashierCloud({ spk: null, printed: 0.2 }); cc.g.position.set(0, 8.6, 0.6); S.scene.add(cc.g);
    const brd = labelBox(3.4, 2.4, 0.1, ['SHADE PLUS', '$9.99/MONTH', 'RAIN INCLUDED'], '#fef9c3', '#15803d', 52); brd.position.set(0, -3.4, 1.0); cc.g.add(brd);
    [-1.2, 1.2].forEach(x => { const s = box(0.05, 1.2, 0.05, lam('#111'), false, 0); s.position.set(x, -1.95, 1.0); cc.g.add(s); });
    const m = mayor({ spk: null, expr: 'confused' }); m.g.position.set(-1.6, 0, 4.4); m.g.rotation.y = 2.9; S.scene.add(m.g);
    post = (lt) => { if (lt > 0.5) stamp('* FINE PRINT', ...proj(0, 4.2, 1.8).slice(0, 2), lt, 0.5, '#7c3aed', 0.05, 56); };
    return (lt, d) => { cc.puff(lt); brd.rotation.z = Math.sin(lt * 2) * 0.03; m.head.rotation.x = -0.35; m.setExpr(lt > 0.6 ? 'flat' : 'confused');
      const p = ease(clamp(lt / d)); look(lerp(-2.6, -2.2, p), 3.4, lerp(9.8, 8.8, p), 0, 5.4, 1); };
  },
  // 42.9-47.7 the reveal line, close-up on the cloud cashier
  cashierCU(S) {
    negoSet(S); const cc = cashierCloud({ printed: 0.5, lines: ['SHADE PLUS', 'RAIN: FREE', 'FEELINGS:', '$EXTRA'] }); cc.g.position.set(0, 7.0, 1.0); S.scene.add(cc.g);
    post = (lt) => { if (lt > 2.6) stamp('EXTRA', W * 0.72, H * 0.2, lt, 2.6, '#dc2626', 0.18, 110); vignette(0.2); };
    return (lt, d) => { cc.puff(lt, 0.6); cc.paperSway(lt); cc.setExpr(lt > 3.0 ? 'smug' : 'flat'); cc.head.rotation.y = Math.sin(lt * 0.6) * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(0.5, 0.15, p), lerp(6.6, 6.9, p), lerp(8.6, 7.2, p), 0, 6.8, 1.0); };
  },
  // 47.7-48.8 one-second hold: reporter and witness stare
  holdReact(S) {
    S.scene.background.set('#94a3b8'); negoSet(S); const r = reporter(-0.95, 5.0, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(0.95, 0, 5.0); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(11.2, 10.9, lt / d), 0.05, 2.9, 5.0); };
  },
  // 48.8-50.9 mayor rips the contract: I'm cancelling!
  mayorCancel(S) {
    negoSet(S); const cc = cashierCloud({ spk: null, printed: 0.4 }); cc.g.position.set(2.8, 9.0, -0.5); S.scene.add(cc.g);
    const m = mayor(); m.g.position.set(-0.5, 0, 3.6); m.g.rotation.y = 0.35; S.scene.add(m.g);
    const halves = [-1, 1].map(s => { const p = labelBox(0.6, 0.9, 0.03, ['PLAN'], '#fef9c3', '#15803d', 90); S.scene.add(p); return p; }); const T = 0.7;
    post = (lt) => { if (lt > T) tickets(...proj(-0.5, 3.4, 4.2).slice(0, 2), lt, T, 10); if (lt > T && lt < T + 0.15) impactFlash(lt, T); };
    return (lt, d) => { cc.puff(lt); cc.setExpr(lt > T + 0.3 ? 'shock' : 'flat'); const k = clamp((lt - T) / 0.4);
      m.setExpr('angry'); m.armL.rotation.x = -1.6 - k * 0.8; m.armR.rotation.x = -1.6 - k * 0.8; m.armL.rotation.z = -k * 0.9; m.armR.rotation.z = k * 0.9;
      halves.forEach((h, i) => { const s = i ? 1 : -1; h.position.set(-0.5 + Math.sin(0.35) * 1.4 + s * (0.3 + k * 1.2), 3.0 + k * 1.2 - Math.max(0, lt - T - 0.4) * 3, 3.6 + Math.cos(0.35) * 1.4); h.rotation.z = s * k * 1.2 + (lt - T > 0.4 ? lt * 3 * s : 0); });
      const p = ease(clamp(lt / d)); look(lerp(1.6, 1.0, p), 3.4, lerp(10.8, 9.4, p), -0.2, 3.3, 3.6, lt > T && lt < T + 0.35 ? 0.08 : 0, lt); };
  },
  // 50.9-53.6 a personal cloud pops in and beams sunshine on him
  petCloudPop(S) {
    negoSet(S); const pc = petCloud(); S.scene.add(pc.g); const m = mayor({ spk: null }); m.g.position.set(-0.3, 0, 3.6); m.g.rotation.y = 0.2; S.scene.add(m.g); const T = 0.25;
    post = (lt) => { if (lt > T) { glowRays(...proj(-0.3, 2.6, 3.6).slice(0, 2), 0.45 * clamp((lt - T) / 0.3)); heatWaves(lt, 0.2); sweat(lt, 0.3, 4.0, 3.9, T + 0.4); sweat(lt, -0.9, 3.8, 3.9, T + 0.9); } if (lt > T && lt < T + 0.4) sparks(...proj(-0.3, 6.6, 3.6).slice(0, 2), lt, T, 0.4); };
    return (lt, d) => { const s = 0.42 * back(clamp((lt - T) / 0.35)); pc.g.scale.setScalar(Math.max(0.001, s)); pc.g.visible = lt > T; pc.g.position.set(-0.3 + Math.sin(lt * 2) * 0.15, 6.6 + Math.sin(lt * 3) * 0.12, 3.6); pc.puff(lt); pc.sunny.rotation.z = 0.785 + lt * 2; pc.beam.material.opacity = 0.28 + 0.06 * Math.sin(lt * 8);
      m.setExpr(lt > T + 0.3 ? 'shock' : 'angry'); m.head.rotation.x = lt > T + 0.3 ? -0.5 : 0; m.armL.rotation.z = lt > T + 0.4 ? -0.8 - Math.sin(lt * 9) * 0.3 : 0; m.armL.rotation.x = lt > T + 0.4 ? -2.4 : 0;
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.8, p), lerp(4.2, 4.8, p), lerp(12.5, 11.2, p), -0.3, lerp(4.0, 4.6, p), 3.6); };
  },
  // 53.6-55.8 wide: the mayor runs down the street, the sunny cloud follows him
  sunChase(S) {
    street(S, 12); const pc = petCloud({ spk: null }); S.scene.add(pc.g); const m = mayor({ spk: null, expr: 'shock' }); m.g.rotation.y = -Math.PI / 2; S.scene.add(m.g);
    const cs = skyShadeClouds(S, 4, 5, { y: 10, z: -3 }); const ps = peds(S, 3, 3, -4); ps.forEach(({ c }, i) => c.g.position.z = -1.6 - i * 0.3);
    post = (lt) => { const x = lerp(6, -8, lt / 2.2); glowRays(...proj(x, 2.4, 1.6).slice(0, 2), 0.5); speedLines(lt, 0.2); sweat(lt, x - 0.2, 4.0, 1.9, 0.1); };
    return (lt, d) => { const x = lerp(6, -8, lt / 2.2); m.g.position.set(x, 0, 1.6); run(m, lt, 1.1, 15); m.armL.rotation.z = -0.4; m.armR.rotation.z = 0.4;
      pc.g.position.set(x + 0.3 + Math.sin(lt * 4) * 0.2, 6.6 + Math.sin(lt * 5) * 0.15, 1.6); pc.g.scale.setScalar(0.42); pc.puff(lt); pc.sunny.rotation.z = 0.785 + lt * 3; pc.setExpr('smile');
      driftClouds(cs, lt, 0.4); walkPeds(ps, lt, 0.6); ps.forEach(({ c }) => { c.head.rotation.y = 0.8; c.setExpr('shock'); });
      const p = ease(clamp(lt / d)); look(lerp(2.5, -4.0, p), 4.2, 13.0, lerp(3.5, -5.5, p), 4.0, 1.2); };
  },
  // 55.8-58.4 reporter silently lowers the mic as the mayor and his sunny cloud run past behind
  reporterLower(S) {
    street(S, 12); const r = reporter(0.0, 3.4, 0.05); S.scene.add(r.g); const pc = petCloud({ spk: null }); S.scene.add(pc.g);
    const m = mayor({ spk: null, expr: 'shock' }); m.g.rotation.y = Math.PI / 2; S.scene.add(m.g); const cs = skyShadeClouds(S, 3, 9, { y: 11, z: -4 });
    post = (lt) => { const x = lerp(-6, 6, lt / 2.6); glowRays(...proj(x, 2.2, -0.4).slice(0, 2), 0.35); };
    return (lt, d) => { const x = lerp(-6, 6, lt / 2.6); m.g.position.set(x, 0, -0.4); run(m, lt, 1.1, 15); pc.g.position.set(x - 0.3, 6.6 + Math.sin(lt * 5) * 0.15, -0.4); pc.g.scale.setScalar(0.42); pc.puff(lt); pc.sunny.rotation.z = 0.785 + lt * 3;
      driftClouds(cs, lt, 0.3);
      const k = easeOut(clamp((lt - 0.6) / 1.3)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.6 ? lerp(0, 0.2, ease(clamp((lt - 0.6) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(-0.3, 0.2, p), 3.6, lerp(13.0, 12.2, p), 0.0, 3.6, 1.0); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['cloudPush', 2.0], ['shadeStep', 3.9], ['witnessShout', 5.7],
  ['joggerTrack', 8.0], ['receiptPrint', 10.0], ['joggerCU', 11.8], ['reporterStreet', 14.4],
  ['parkWide', 17.3, { noGround: true }], ['parkTop', 19.6, { noGround: true }], ['dadCU', 21.4, { noGround: true }], ['witnessStare', 23.8, { noGround: true }],
  ['thunderWide', 26.8], ['negoTable', 28.6], ['mayorCU', 30.3], ['thunderCU', 32.7], ['reporterFollow', 34.6], ['reporterCam', 36.6],
  ['planReveal', 39.4], ['planBoard', 41.5], ['cashierCU', 42.9], ['holdReact', 47.7],
  ['mayorCancel', 48.8], ['petCloudPop', 50.9], ['sunChase', 53.6], ['reporterLower', 55.8],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['CLOUDS', 'CLOUD', 'SHADE', 'WHY', 'HUZZ', 'SHOT!', 'SHOT', 'JOGGER', 'THREE', 'TWELVE', 'DOLLARS', 'NORMAL', 'PARK', 'FIVE', 'SQUARE', 'SUCK', 'HAND', 'MAYOR', 'THUNDERCLOUD', 'PARKING', 'LIGHTNING', 'EXPLANATION', 'SUBSCRIPTION', 'PLAN', 'RAIN', 'INCLUDED', 'EMOTIONAL', 'DAMAGE', 'EXTRA', 'CANCELLING', 'SUN']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], j: ['JOGGER', '#fdba74'], d: ['DAD', '#7dd3fc'], m: ['MAYOR', '#93c5fd'], t: ['THUNDERCLOUD', '#cbd5e1'], c: ['CLOUD CASHIER', '#86efac'], p: ['PERSONAL CLOUD', '#fde047'] };
