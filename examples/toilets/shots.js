// ================= Episode 20: Toilets demand tips =================
// ---------- the toilet's payment screen ----------
function screenTex() {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 384; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  let key = '';
  function draw(mode = 'tip', st = {}) {
    const k = [mode, st.sel ?? -1, st.blink ? 1 : 0, (st.k ?? 0).toFixed(2)].join('|'); if (k === key) return; key = k;
    const c = cv.getContext('2d'); c.fillStyle = '#1d4ed8'; c.fillRect(0, 0, 512, 384); c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = 'rgba(255,255,255,0.08)'; for (let y = 0; y < 384; y += 8) c.fillRect(0, y, 512, 3);
    if (mode === 'tip') {
      c.fillStyle = '#fff'; c.font = '900 64px Cap'; c.fillText('ADD A TIP?', 256, 62);
      ['15%', '20%', '25%'].forEach((p, i) => { const x = 30 + i * 158; const on = st.sel === i; c.fillStyle = on ? '#fde047' : '#1e3a8a'; c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.roundRect(x, 120, 136, 120, 18); c.fill(); c.stroke(); c.fillStyle = on ? '#111' : '#fff'; c.font = '900 52px Cap'; c.fillText(p, x + 68, 182); });
      c.fillStyle = st.blink ? '#fca5a5' : '#93c5fd'; c.font = '900 36px Cap'; c.fillText('NO TIP = NO FLUSH', 256, 300);
      c.fillStyle = '#bfdbfe'; c.font = '900 26px Cap'; c.fillText('TAP CARD BELOW', 256, 352);
    } else if (mode === 'nope') {
      c.fillStyle = st.blink ? '#dc2626' : '#991b1b'; c.fillRect(0, 0, 512, 384); c.fillStyle = '#fff'; c.font = '900 92px Cap'; c.fillText('NO TIP', 256, 120); c.fillText('NO FLUSH', 256, 240); c.font = '900 30px Cap'; c.fillStyle = '#fecaca'; c.fillText('HAVE A NICE DAY', 256, 335);
    } else if (mode === 'thanks') {
      c.fillStyle = '#16a34a'; c.fillRect(0, 0, 512, 384); c.fillStyle = '#fff'; c.font = '900 64px Cap'; c.fillText('THANK YOU', 256, 110); c.font = '900 120px Cap'; c.fillText('♥', 256, 225); c.font = '900 34px Cap'; c.fillText('FLUSHING...', 256, 330);
    } else if (mode === 'price') {
      c.fillStyle = '#fff'; c.font = '900 46px Cap'; c.fillText('NEW PRICE', 256, 70); c.fillStyle = '#fde047'; c.font = '900 120px Cap'; c.fillText('$5.00', 256, 190); c.fillStyle = '#fff'; c.font = '900 44px Cap'; c.fillText('PER FLUSH', 256, 300);
    } else if (mode === 'benefits') {
      const rows = ['DENTAL (FOR PIPES)', 'PAID LUNCH BREAK', '401 FLUSH PLAN', 'TIPS: 20%', 'VACATION FUND'];
      c.fillStyle = '#fde047'; c.font = '900 40px Cap'; c.fillText('EMPLOYEE BENEFITS', 256, 40);
      const n = Math.floor((st.k ?? 1) * rows.length + 0.001);
      rows.forEach((r, i) => { if (i >= n) return; const y = 100 + i * 60; const hl = i === rows.length - 1; c.fillStyle = hl ? '#fde047' : '#1e3a8a'; c.fillRect(24, y - 25, 464, 50); c.fillStyle = hl ? '#111' : '#fff'; c.textAlign = 'left'; c.font = '900 32px Cap'; c.fillText('✓ ' + r, 40, y + 2); c.textAlign = 'center'; });
    } else if (mode === 'ooo') {
      c.fillStyle = '#f97316'; c.fillRect(0, 0, 512, 384); c.fillStyle = '#fff'; c.font = '900 84px Cap'; c.fillText('OUT OF', 256, 110); c.fillText('OFFICE', 256, 210); c.font = '900 34px Cap'; c.fillStyle = '#111'; c.fillText('BACK IN 2 WEEKS', 256, 320);
    }
    tx.needsUpdate = true;
  }
  return { tx, draw };
}
// ---------- the toilet (white porcelain blocks, blue screen, tiny wheels) ----------
function makeToilet(o = {}) {
  const g = new THREE.Group(); const col = '#f8fafc'; const pm = lam(col), pm2 = lam('#e2e8f0'), chrome = lam('#94a3b8');
  let expr = o.expr || 'flat', acc = o.acc || '', open = false;
  const fm = new THREE.MeshToonMaterial({ map: faceTex(col, expr, acc), gradientMap: grad });
  const body = new THREE.Group(); g.add(body);
  const base = box(1.3, 0.16, 1.45, pm2); base.position.set(0, 0.3, 0.15); body.add(base);
  const ped = box(0.8, 0.6, 0.9, pm); ped.position.set(0, 0.68, 0.15); body.add(ped);
  const bowl = box(1.45, 0.62, 1.55, pm); bowl.position.set(0, 1.25, 0.3); body.add(bowl);
  const seatR = box(1.55, 0.1, 1.65, lam('#f1f5f9'), false, 0.04); seatR.position.set(0, 1.6, 0.32); body.add(seatR);
  const lid = new THREE.Group(); lid.position.set(0, 1.66, -0.45); body.add(lid);
  const lp = box(1.45, 0.1, 1.5, lam('#ffffff'), false, 0.04); lp.position.set(0, 0, 0.77); lid.add(lp);
  const head = new THREE.Group(); head.position.set(0, 2.4, -0.55); body.add(head);
  const tank = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.35, 0.72), [pm, pm, pm, pm, fm, pm]); tank.castShadow = true; addOutline(tank, 0.06); head.add(tank);
  const top = box(1.86, 0.14, 0.84, pm2); top.position.y = 0.74; head.add(top);
  const btn = box(0.34, 0.08, 0.34, chrome, false, 0.02); btn.position.set(0, 0.85, 0.05); head.add(btn);
  const handle = box(0.32, 0.09, 0.09, chrome, false, 0.02); handle.position.set(-0.75, 0.4, 0.42); head.add(handle);
  const brows = [-1, 1].map(s => { const b = box(0.42, 0.1, 0.07, lam('#334155'), false, 0.02); b.position.set(s * 0.33, 0.5, 0.38); head.add(b); return b; });
  // payment terminal on a gooseneck
  const pole = box(0.1, 1.1, 0.1, chrome, false, 0.02); pole.position.set(0.98, 1.95, 0.35); body.add(pole);
  const term = new THREE.Group(); term.position.set(1.12, 2.7, 0.48); term.rotation.y = -0.3; term.rotation.x = -0.12; body.add(term);
  const fr = box(1.0, 0.78, 0.1, lam('#0f172a'), true, 0.03); term.add(fr);
  const scr = screenTex(); const sp = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.67), new THREE.MeshBasicMaterial({ map: scr.tx })); sp.position.z = 0.056; term.add(sp);
  const reader = box(0.5, 0.12, 0.3, lam('#111827'), false, 0.02); reader.position.set(0, -0.48, 0.08); term.add(reader);
  // tiny wheels
  const wheels = []; [-0.55, 0.55].forEach(x => [-0.4, 0.7].forEach(z => { const w = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.14, 12), lam('#111827'), 0.03); w.rotation.z = Math.PI / 2; const wg = new THREE.Group(); wg.position.set(x, 0.17, z); wg.add(w); g.add(wg); wheels.push(wg); const hub = box(0.16, 0.08, 0.08, lam('#facc15'), false, 0.01); hub.position.x = x > 0 ? 0.08 : -0.08; wg.add(hub); }));
  body.position.y = 0.12;
  let bag = null; if (o.suitcase) { bag = suitcase('#dc2626'); bag.position.set(0, 3.55, -0.55); bag.rotation.y = 0; bag.scale.setScalar(1.1); body.add(bag); }
  if (o.hat) { const h = box(1.2, 0.12, 1.0, lam('#fde68a'), false, 0.03); h.position.set(0, 3.25, -0.4); body.add(h); const hb = box(0.8, 0.3, 0.7, lam('#fde68a'), false, 0.03); hb.position.set(0, 3.45, -0.45); body.add(hb); const band = box(0.82, 0.1, 0.72, lam('#ef4444'), false, 0.01); band.position.set(0, 3.36, -0.45); body.add(band); }
  if (o.s) g.scale.setScalar(o.s);
  const api = { g, head, body, lid, brows, term, scr, fm, spk: o.spk === undefined ? 't' : o.spk,
    setExpr(e, a = acc) { if (e === expr && a === acc) return; expr = e; acc = a; fm.map = faceTex(col, e, a, false, open); fm.needsUpdate = true; },
    setMouth(op) { if (op === open) return; open = op; fm.map = faceTex(col, expr, acc, false, op); fm.needsUpdate = true; },
    brow(up = 0, tilt = 0) { brows.forEach((b, i) => { const s = i ? 1 : -1; b.position.y = 0.5 + up * 0.12; b.rotation.z = s * tilt; }); },
    roll(dist) { wheels.forEach(w => w.rotation.x = dist / 0.17); body.position.y = 0.12 + Math.abs(Math.sin(dist * 4)) * 0.04; },
    worldScreen() { const v = new THREE.Vector3(0, 0, 0.06); sp.localToWorld(v); return v; },
  };
  scr.draw(o.mode || 'tip', { sel: o.sel ?? -1 });
  if (api.spk) CHARS.push(api);
  return api;
}
// ---------- props ----------
function coinJar() { const g = new THREE.Group(); const j = box(0.42, 0.5, 0.42, lam('#bfdbfe', { transparent: true, opacity: 0.75 }), false, 0.025); g.add(j); const c = box(0.34, 0.26, 0.34, lam('#facc15'), false, 0); c.position.y = -0.1; g.add(c); const l = box(0.46, 0.08, 0.46, lam('#64748b'), false, 0.02); l.position.y = 0.29; g.add(l); return g; }
function holdJar(c, side = 'R') { const j = coinJar(); j.position.set(0, -1.25, 0.35); c['arm' + side].add(j); c['arm' + side].rotation.x = -0.9; return j; }
function card() { const g = box(0.42, 0.06, 0.28, lam('#a855f7'), false, 0.015); return g; }
function wrench() { const g = new THREE.Group(); const h = box(0.14, 0.95, 0.1, lam('#9ca3af'), false, 0.02); g.add(h); const hd = box(0.42, 0.24, 0.12, lam('#9ca3af'), false, 0.02); hd.position.y = 0.55; g.add(hd); const gap = box(0.14, 0.16, 0.14, lam('#475569'), false, 0); gap.position.set(0, 0.62, 0); g.add(gap); return g; }
function gavel() { const g = new THREE.Group(); const h = box(0.1, 0.7, 0.1, lam('#7c2d12'), false, 0.02); g.add(h); const hd = box(0.5, 0.26, 0.26, lam('#92400e'), false, 0.02); hd.position.y = 0.4; g.add(hd); return g; }
function coinsFly(x, y, lt, t0, dur = 0.9, n = 10) { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 5; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - n / 2) * 0.22; const r = 80 + k * 420; ctx.globalAlpha = 1 - k * 0.7; ctx.fillStyle = i % 2 ? '#facc15' : '#fde047'; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.9 + k * k * 520, 24, 24 * Math.abs(Math.cos(lt * 12 + i)) + 4, 0, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function bubbleTxt(x, y, text, lt, t0, o = {}) { if (lt < t0) return; const s = back(clamp((lt - t0) / 0.25)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? -0.05); const fs = o.size || 56; ctx.font = `900 ${fs}px Cap`; const w = ctx.measureText(text).width + fs; const h = fs * 1.6; ctx.fillStyle = o.bg || '#fde047'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.fg || '#111'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); ctx.restore(); }
function receiptStrip(x, y, lt, t0, len = 300) { if (lt < t0) return; const k = clamp((lt - t0) / 0.8); ctx.save(); ctx.fillStyle = '#fffdf5'; ctx.strokeStyle = '#111'; ctx.lineWidth = 5; const hh = len * k; ctx.translate(x, y); ctx.rotate(Math.sin(lt * 4) * 0.05); ctx.fillRect(-60, 0, 120, hh); ctx.strokeRect(-60, 0, 120, hh); ctx.fillStyle = '#111'; ctx.font = '900 22px Cap'; ctx.textAlign = 'center'; ['FLUSH', '$1.00', 'TIP 20%', 'TOTAL', '$1.20'].forEach((l, i) => { const yy = 30 + i * 52; if (yy < hh - 10) { ctx.fillStyle = l.startsWith('$') ? '#b91c1c' : '#111'; ctx.fillText(l, 0, yy); } }); ctx.restore(); }
// ---------- cast ----------
function businessman(o = {}) { const c = makeChar({ shirt: '#f8fafc', jacket: '#475569', tie: '#dc2626', pants: '#475569', hair: '#78350f', skin: '#f1c27d', expr: 'neutral', spk: 'b', shoes: '#1c1917', ...o }); const bc = box(0.8, 0.6, 0.2, lam('#78350f'), true, 0.03); bc.position.set(0, -1.55, 0.05); c.armL.add(bc); return c; }
function plumber(o = {}) { const c = makeChar({ shirt: '#2563eb', pants: '#1d4ed8', cap: '#dc2626', skin: '#e0ac69', expr: 'angry', spk: 'p', belt: '#7c2d12', collar: '#1e40af', ...o }); mustache(c, '#3b2414', 0.62, true); [-1, 1].forEach(s => { const st = box(0.16, 1.0, 0.06, lam('#1e3a8a'), false, 0.02); st.position.set(s * 0.32, 1.9, 0.36); c.g.add(st); }); const w = wrench(); w.position.set(0, -1.25, 0.2); w.rotation.x = Math.PI / 2; c.armR.add(w); c.wrench = w; return c; }
function councilwoman(o = {}) { const c = makeChar({ shirt: '#f8fafc', jacket: '#0f766e', pants: '#134e4a', hair: '#9ca3af', long: true, lashes: true, skin: '#8d5a3b', acc: 'glasses', expr: 'angry', spk: 'c', ...o }); const gv = gavel(); gv.position.set(0, -1.25, 0.25); gv.rotation.x = Math.PI / 2; c.armR.add(gv); return c; }
function councilman(i, o = {}) { return folk(i, { jacket: ['#1e3a8a', '#7c2d12', '#374151'][i % 3], tie: '#facc15', expr: 'worried', ...o }); }
// ---------- sets ----------
function tileTex(a, b, n = 8) { return canvasTex(256, 256, (g) => { g.fillStyle = a; g.fillRect(0, 0, 256, 256); g.strokeStyle = b; g.lineWidth = 4; for (let i = 0; i <= n; i++) { const p = i * 256 / n; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 256); g.moveTo(0, p); g.lineTo(256, p); g.stroke(); } }); }
function tilePlane(S, w, h, x, y, z, ry, a, b, rep = 4) { const t = tileTex(a, b); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep * w / h, rep); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshToonMaterial({ map: t, gradientMap: grad })); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; S.scene.add(m); return m; }
function restroom(S, o = {}) {
  const mall = !!o.mall; const wall = mall ? '#fef3c7' : '#bae6fd', line = mall ? '#d6b25e' : '#7dd3fc';
  room(S, 16, 12, 6.5, wall, mall ? '#e7e5e4' : '#cbd5e1', { light: o.light ?? 20, ceil: '#f8fafc' });
  tilePlane(S, 15.6, 6.3, 0, 3.25, -5.88, 0, wall, line, 5);
  tilePlane(S, 11.8, 6.3, -7.88, 3.25, 0, Math.PI / 2, wall, line, 5); tilePlane(S, 11.8, 6.3, 7.88, 3.25, 0, -Math.PI / 2, wall, line, 5);
  const ft = tileTex(mall ? '#f5f5f4' : '#e2e8f0', mall ? '#a8a29e' : '#94a3b8', 4); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(8, 6); const fl = new THREE.Mesh(new THREE.PlaneGeometry(15.8, 11.8), new THREE.MeshToonMaterial({ map: ft, gradientMap: grad })); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.11; fl.receiveShadow = true; S.scene.add(fl);
  // stall dividers + doors along the back
  const sm = lam(mall ? '#b45309' : '#60a5fa'), dm = lam(mall ? '#d97706' : '#3b82f6');
  [-7, -4.2, 4.2, 7].forEach(x => { const p = box(0.15, 4.4, 2.6, sm); p.position.set(x, 2.4, -4.6); S.scene.add(p); });
  [[-5.6, 0.8], [5.6, -0.6]].forEach(([x, a]) => { const d = box(2.5, 3.9, 0.12, dm); d.position.set(x, 2.25, -3.3); d.rotation.y = a * 0.4; S.scene.add(d); const lk = box(0.18, 0.18, 0.06, lam(a > 0 ? '#ef4444' : '#22c55e'), false, 0.01); lk.position.set(x + 0.9, 2.4, -3.22); S.scene.add(lk); });
  const sg = labelBox(4.6, 0.9, 0.1, [mall ? 'LUXURY RESTROOM' : 'PUBLIC RESTROOM'], mall ? '#78350f' : '#1e3a8a', mall ? '#fde047' : '#ffffff', 80); sg.position.set(0, 5.6, -5.8); S.scene.add(sg);
  const tj = labelBox(1.8, 1.0, 0.08, ['TIPS', 'APPRECIATED'], '#fde047', '#111', 64); tj.position.set(2.6, 4.1, -5.8); S.scene.add(tj);
  // sinks and mirror on the left
  [-1.5, 1.5].forEach(z => { const sk = box(1.3, 0.35, 1.0, lam('#f8fafc')); sk.position.set(-7.2, 2.2, z); S.scene.add(sk); const tp = box(0.1, 0.4, 0.1, lam('#94a3b8'), false, 0.02); tp.position.set(-7.6, 2.6, z); S.scene.add(tp); });
  const mr = box(0.1, 1.8, 4.2, lam('#a5f3fc'), false, 0.04); mr.position.set(-7.75, 4.0, 0); S.scene.add(mr);
  if (mall) { [-3, 3].forEach(x => { const pl = box(0.9, 1.4, 0.9, lam('#15803d')); pl.position.set(x * 2.2, 0.8, 4.5); S.scene.add(pl); }); const ch = box(1.6, 0.12, 1.6, lam('#fde047'), false, 0.03); ch.position.set(0, 6.25, 0); S.scene.add(ch); }
}
function plaza(S, seed = 5) {
  street(S, seed);
  const b = box(8, 5, 4.5, lam('#bae6fd')); b.position.set(0, 2.5, -3.6); S.scene.add(b);
  const rf = box(8.8, 0.5, 5.2, lam('#1e3a8a')); rf.position.set(0, 5.2, -3.6); S.scene.add(rf);
  const sg = labelBox(5.4, 1.0, 0.12, ['PUBLIC RESTROOMS'], '#1e3a8a', '#ffffff', 80); sg.position.set(0, 4.2, -1.3); S.scene.add(sg);
  const tp = labelBox(1.8, 1.1, 0.1, ['TIP', 'REQUIRED'], '#fde047', '#111', 70); tp.position.set(2.8, 2.4, -1.3); S.scene.add(tp);
  const dr = box(1.6, 3.0, 0.12, lam('#1d4ed8')); dr.position.set(-0.8, 1.5, -1.3); S.scene.add(dr);
  const ic = labelBox(0.7, 0.7, 0.06, ['WC'], '#ffffff', '#1e3a8a', 150); ic.position.set(-0.8, 2.3, -1.22); S.scene.add(ic);
}
function councilRoom(S) {
  room(S, 18, 14, 7, '#fde68a', '#7c2d12', { light: 24, ceil: '#fef3c7' });
  const bn = labelBox(9, 1.0, 0.1, ['EMERGENCY MEETING: BATHROOM INFLATION'], '#b91c1c', '#ffffff', 50); bn.position.set(0, 5.9, -6.85); S.scene.add(bn);
  const seal = labelBox(1.8, 1.8, 0.08, ['TOWN', 'COUNCIL'], '#1e3a8a', '#fde047', 90); seal.position.set(0, 4.1, -6.85); S.scene.add(seal);
  const tb = box(10, 1.3, 1.6, lam('#92400e')); tb.position.set(0, 0.75, -4.0); S.scene.add(tb);
  const tt = box(10.2, 0.12, 1.8, lam('#b45309'), false, 0.03); tt.position.set(0, 1.45, -4.0); S.scene.add(tt);
  const nm = labelBox(1.8, 0.5, 0.06, ['COUNCIL'], '#fde047', '#111', 90); nm.position.set(0, 1.0, -3.17); S.scene.add(nm);
  const members = [-3.4, 3.4].map((x, i) => { const c = councilman(i + 1); c.g.position.set(x, 0, -4.9); seat(c, 0.3); S.scene.add(c.g); return c; });
  const cw = councilwoman({ spk: null }); cw.g.position.set(0, 0, -4.9); seat(cw, 0.3); S.scene.add(cw.g);
  // big chart on an easel (left)
  const ez = box(2.8, 2.2, 0.1, lam('#f8fafc')); ez.position.set(-6.2, 3.5, -5.0); ez.rotation.y = 0.35; S.scene.add(ez); [-1, 1].forEach(s => { const l = box(0.1, 3.0, 0.1, lam('#78350f'), false, 0.02); l.position.set(-6.2 + s * 1.1, 1.5, -4.9); S.scene.add(l); });
  // doors on the right wall
  const dd = box(0.15, 4.2, 3.0, lam('#7c2d12')); dd.position.set(8.9, 2.1, 1.5); S.scene.add(dd);
  return { members, cw };
}
function crowdRows(S, n = 8, z0 = 1.5) { return Array.from({ length: n }, (_, i) => { const c = folk(i + 1, { expr: 'worried' }); c.g.position.set(-5.4 + (i % 5) * 2.7 + (i > 4 ? 1.35 : 0), 0, z0 + (i > 4 ? 2.2 : 0)); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; }); }
function chartTex(k) { return canvasTex(512, 400, (g) => { g.fillStyle = '#f8fafc'; g.fillRect(0, 0, 512, 400); g.fillStyle = '#111'; g.font = '900 40px Cap'; g.textAlign = 'center'; g.fillText('PRICE PER FLUSH', 256, 46); const vals = [0.25, 0.5, 1, 2, 5]; const lab = ['25¢', '50¢', '$1', '$2', '$5']; vals.forEach((v, i) => { const hh = 250 * (v / 5) * clamp(k * 5 - i); const x = 50 + i * 90; g.fillStyle = i === 4 ? '#dc2626' : '#2563eb'; g.fillRect(x, 340 - hh, 60, hh); g.strokeStyle = '#111'; g.lineWidth = 4; g.strokeRect(x, 340 - hh, 60, hh); g.fillStyle = '#111'; g.font = '900 28px Cap'; g.fillText(lab[i], x + 30, 380); }); g.strokeStyle = '#111'; g.lineWidth = 6; g.beginPath(); g.moveTo(36, 60); g.lineTo(36, 342); g.lineTo(490, 342); g.stroke(); }); }
function airport(S, o = {}) {
  S.scene.background.set(o.sky || '#7dd3fc'); S.scene.fog.color.set(o.sky || '#7dd3fc');
  const fl = box(30, 0.2, 16, lam('#cbd5e1'), false, 0); fl.position.set(0, 0, 0); fl.receiveShadow = true; S.scene.add(fl);
  const ft = tileTex('#e2e8f0', '#94a3b8', 2); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(10, 6); const fp = new THREE.Mesh(new THREE.PlaneGeometry(30, 16), new THREE.MeshToonMaterial({ map: ft, gradientMap: grad })); fp.rotation.x = -Math.PI / 2; fp.position.y = 0.11; fp.receiveShadow = true; S.scene.add(fp);
  // glass wall at the back with mullions, runway beyond
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 200), lam('#6cc26a')); ground.rotation.x = -Math.PI / 2; ground.position.set(0, -0.05, -60); S.scene.add(ground);
  const rw = new THREE.Mesh(new THREE.PlaneGeometry(300, 10), lam('#4b5060')); rw.rotation.x = -Math.PI / 2; rw.position.set(0, 0, -24); S.scene.add(rw);
  for (let x = -140; x < 140; x += 8) { const l = new THREE.Mesh(new THREE.PlaneGeometry(4, 0.4), lam('#f5f5f5')); l.rotation.x = -Math.PI / 2; l.position.set(x, 0.02, -24); S.scene.add(l); }
  for (let x = -15; x <= 15; x += 3) { const m = box(0.25, 8, 0.25, lam('#334155'), false, 0.02); m.position.set(x, 4, -8); S.scene.add(m); }
  const tr = box(30, 0.4, 0.4, lam('#334155'), false, 0.02); tr.position.set(0, 8, -8); S.scene.add(tr);
  const sill = box(30, 0.6, 0.5, lam('#334155'), false, 0.02); sill.position.set(0, 0.3, -8); S.scene.add(sill);
  const ceil = box(30, 0.3, 16, lam('#f1f5f9'), false, 0); ceil.position.set(0, 8.2, 0); S.scene.add(ceil);
  [-1, 1].forEach(s => { const w = box(0.3, 8.2, 16, lam('#e2e8f0'), false, 0); w.position.set(s * 15, 4.1, 0); S.scene.add(w); });
  cloud(S, -20, 18, -60, 2); cloud(S, 25, 22, -80, 2.4);
  const board = labelBox(6.4, 2.6, 0.2, ['DEPARTURES', 'PARADISE   9:41  ON TIME', 'BEACH CITY   10:05', 'SUNNY ISLE   BOARDING'], '#111827', '#fde047', 46); board.position.set(-5.5, 5.6, -6.5); S.scene.add(board);
  const gate = labelBox(2.6, 1.0, 0.12, ['GATE 7'], '#1d4ed8', '#ffffff', 120); gate.position.set(5.5, 6.0, -6.5); S.scene.add(gate);
  const dest = labelBox(3.2, 0.9, 0.1, ['TO: PARADISE'], '#f97316', '#ffffff', 90); dest.position.set(5.5, 4.8, -6.5); S.scene.add(dest);
  const seats = []; [-1, 1].forEach(s => { for (let i = 0; i < 4; i++) { const ch = box(0.9, 0.2, 0.9, lam('#1d4ed8'), false, 0.03); ch.position.set(s * 7 + (i - 1.5) * 1.0, 1.0, 2.5); S.scene.add(ch); const bk = box(0.9, 1.0, 0.15, lam('#1d4ed8'), false, 0.03); bk.position.set(s * 7 + (i - 1.5) * 1.0, 1.5, 2.95); S.scene.add(bk); } const leg = box(4, 0.15, 0.2, lam('#475569'), false, 0.02); leg.position.set(s * 7, 0.6, 2.5); S.scene.add(leg); });
  const pl = plane(); pl.g.scale.setScalar(1.6); pl.g.position.set(o.planeX ?? 12, 1.8, -26); pl.g.rotation.y = -Math.PI / 2; S.scene.add(pl.g);
  return { pl };
}
const toiletIn = (S, x, z, o = {}) => { const t = makeToilet(o); t.g.position.set(x, 0, z); S.scene.add(t.g); return t; };
// ---------- shots ----------
const SHOTS = {
  // 0-2.0 plaza: a queue outside the public restrooms, everyone clutching coin jars
  plazaWide(S) {
    plaza(S, 5); const q = [0, 1, 2, 3].map(i => { const c = folk(i + 1, { expr: 'nervous' }); c.g.position.set(-4.6 + i * 1.9, 0, 0.6 + (i % 2) * 0.3); c.g.rotation.y = Math.PI / 2 + 0.3; holdJar(c); S.scene.add(c.g); return c; }); const ps = peds(S, 2, 3, -10);
    return (lt, d) => { walkPeds(ps, lt, 1.2); q.forEach((c, i) => { c.g.position.y = Math.abs(Math.sin(lt * 7 + i * 1.3)) * 0.12; c.legL.rotation.x = Math.sin(lt * 14 + i) * 0.25; c.legR.rotation.x = -Math.sin(lt * 14 + i) * 0.25; c.head.rotation.y = Math.sin(lt * 2 + i) * 0.3; });
      const p = easeOut(clamp(lt / d)); look(lerp(-3, 0.5, p), lerp(7.5, 5.0, p), lerp(20, 15, p), 0, 2.8, -1); };
  },
  // 2.0-4.3 inside: a man pulls the handle, nothing; push in on the toilet
  restroomPush(S) {
    restroom(S); const t = toiletIn(S, 0, -2.0, { mode: 'tip', spk: null }); const m = folk(3, { expr: 'neutral' }); m.g.position.set(-2.0, 0, -1.4); m.g.rotation.y = 0.9; S.scene.add(m.g);
    post = (lt) => { if (lt > 0.9) bubbleTxt(...proj(-2.0, 4.4, -1.4).slice(0, 2), '*CLICK*', lt, 0.9, { size: 46, bg: '#ffffff' }); if (lt > 1.4) sweat(lt, -1.6, 3.6, -1.2, 1.4); };
    return (lt, d) => { const pull = lt > 0.7 && lt < 1.6 ? Math.abs(Math.sin((lt - 0.7) * 10)) : 0; m.armR.rotation.x = -1.2 - pull * 0.4; m.armR.rotation.z = 0.3; m.setExpr(lt > 1.3 ? 'confused' : 'neutral'); m.head.rotation.y = lt > 1.5 ? Math.sin(lt * 3) * 0.3 : 0;
      t.scr.draw('tip', { blink: Math.sin(lt * 8) > 0 }); t.setExpr(lt > 1.2 ? 'smug' : 'flat'); t.brow(lt > 1.2 ? 1 : 0, lt > 1.2 ? -0.2 : 0);
      const p = ease(clamp(lt / d)); look(lerp(1.0, 0.2, p), lerp(4.4, 3.4, p), lerp(9.5, 5.4, p), -0.6, lerp(2.6, 2.5, p), -2.0); };
  },
  // 4.3-6.0 the screen flips: NO TIP NO FLUSH, the toilet raises its brows
  screenCU(S) {
    restroom(S); const t = toiletIn(S, 0, -2.0, { mode: 'nope', expr: 'smug' });
    post = (lt) => { if (lt > 0.2 && lt < 0.6) star(...proj(1.12, 3.4, -1.5).slice(0, 2), 90, 1); };
    return (lt, d) => { t.scr.draw('nope', { blink: Math.sin(lt * 10) > 0 }); t.setExpr('smug'); t.brow(0.6 + Math.sin(lt * 6) * 0.4, -0.25); t.head.rotation.z = Math.sin(lt * 2) * 0.03;
      const p = ease(clamp(lt / d)); look(lerp(1.9, 1.5, p), 2.9, lerp(3.6, 2.9, p), 0.65, 2.75, -1.6); };
  },
  // 6.0-8.2 witness in the doorway freezes, then shouts
  witnessShout(S) {
    restroom(S); const w = WIT(); w.g.position.set(-1.6, 0, 1.4); w.g.rotation.y = 0.2; S.scene.add(w.g); const t = toiletIn(S, 2.4, -2.4, { mode: 'nope', spk: null, expr: 'smug' }); const T = 0.25;
    post = (lt) => { if (lt > T && lt < T + 1.6) shockLines(...proj(-1.6, 3.2, 1.4).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { t.scr.draw('nope', { blink: Math.sin(lt * 10) > 0 }); t.brow(0.8, -0.2);
      if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armR.rotation.z = 2.4 + Math.sin(lt * 12) * 0.2; w.armL.rotation.z = -2.4 - Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 7)) * 0.35 * Math.exp(-(lt - T) * 1.4) : 0;
      look(lerp(-0.2, -0.8, easeOut(clamp(lt / d))), 3.4, lerp(10, 6.6, easeOut(clamp(lt / 0.9))), -1.0, 3.0, 0.4, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  // 8.2-10.6 luxury mall restroom: the businessman strides in, card out
  mallWide(S) {
    restroom(S, { mall: true }); const t = toiletIn(S, 2.2, -2.2, { mode: 'tip', spk: null }); const b = businessman({ spk: null }); S.scene.add(b.g); const cd = card(); cd.position.set(0, -1.32, 0.3); b.armR.add(cd);
    const ws = [0, 1].map(i => { const c = folk(i + 4, { expr: 'nervous' }); c.g.position.set(-5.5 + i * 1.6, 0, -1.0 + i * 0.8); c.g.rotation.y = 0.6; holdJar(c, 'L'); S.scene.add(c.g); return c; });
    return (lt, d) => { const k = clamp(lt / 1.8); b.g.position.set(lerp(-3.5, 0.6, ease(k)), 0, lerp(2.8, -0.9, ease(k))); b.g.rotation.y = lerp(2.4, 0.9, k); if (k < 1) b.walk(lt, 0.45); else { b.legL.rotation.x = b.legR.rotation.x = 0; b.armR.rotation.x = -1.2; } b.setExpr('smug');
      ws.forEach((c, i) => { c.head.rotation.y = Math.sin(lt * 2 + i) * 0.3; c.g.position.y = Math.abs(Math.sin(lt * 6 + i)) * 0.06; });
      t.scr.draw('tip', {}); t.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(-1.5, 0.5, p), lerp(5.4, 4.6, p), lerp(11, 8.5, p), 0.8, 2.6, -1.4); };
  },
  // 10.6-13.1 tracking two-shot: he taps; the toilet suggests twenty percent
  tipAsk(S) {
    restroom(S, { mall: true }); const t = toiletIn(S, 0, -2.2, { mode: 'tip', expr: 'flat' }); const b = businessman({ spk: null }); b.g.position.set(2.5, 0, -0.6); b.g.rotation.y = -0.9; S.scene.add(b.g); const cd = card(); cd.position.set(0, -1.32, 0.3); b.armR.add(cd);
    post = (lt) => { if (lt > 0.5 && lt < 0.9) sparks(...proj(1.12, 2.3, -1.7).slice(0, 2), lt, 0.5, 0.4); };
    return (lt, d) => { const tap = lt < 0.5 ? ease(lt / 0.5) : lt < 0.9 ? 1 : 1 - ease(clamp((lt - 0.9) / 0.4)); b.armR.rotation.x = lerp(-0.4, -1.5, tap); b.setExpr('neutral');
      t.scr.draw('tip', { sel: lt > 1.4 ? 1 : -1 }); t.setExpr('flat'); t.brow(lt > 1.4 ? 0.6 : 0, 0); t.head.rotation.y = Math.sin(lt * 1.2) * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(-1.4, -0.4, p), 3.2, lerp(4.6, 4.0, p), 0.6, 2.55, -1.8); };
  },
  // 13.1-15.2 businessman close-up: "Twenty percent of what?!"
  bizReact(S) {
    restroom(S, { mall: true }); const b = businessman(); b.g.position.set(0, 0, -0.6); b.g.rotation.y = 0; S.scene.add(b.g); const cd = card(); cd.position.set(0, -1.32, 0.3); b.armR.add(cd);
    post = (lt) => { if (lt > 0.3) sweat(lt, 0.55, 3.7, -0.4, 0.3); };
    return (lt, d) => { b.setExpr(lt < 0.25 ? 'confused' : 'shock'); b.armR.rotation.x = -1.0 + Math.sin(lt * 9) * 0.25; b.armR.rotation.z = 0.25; b.armL.rotation.z = -0.4 - Math.sin(lt * 9) * 0.2; b.head.rotation.y = Math.sin(lt * 7) * 0.08;
      const p = ease(clamp(lt / d)); look(lerp(0.7, 0.35, p), 3.3, lerp(4.9, 4.1, p), 0, 3.0, -0.6, lt < 0.3 ? 0.04 : 0, lt); };
  },
  // 15.2-18.4 reporter in the restroom; behind him the man pays, the receipt prints
  reporterMall(S) {
    restroom(S, { mall: true }); const r = reporter(-0.6, 1.6, 0.15); S.scene.add(r.g); const t = toiletIn(S, 2.4, -2.6, { mode: 'tip', spk: null, expr: 'smile' }); const b = businessman({ spk: null, expr: 'flat' }); b.g.position.set(4.6, 0, -1.4); b.g.rotation.y = -1.2; S.scene.add(b.g);
    post = (lt) => { if (lt > 0.1 && lt < 0.45) star(...proj(0.6, 4.2, 1.6).slice(0, 2), 80, 1); if (lt > 1.3) { const [sx, sy] = proj(3.6, 3.0, -2.0); receiptStrip(sx, sy, lt, 1.3, 260); } };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.setExpr('flat'); r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; t.scr.draw(lt > 1.2 ? 'thanks' : 'tip', { sel: 1 }); t.setExpr(lt > 1.2 ? 'smile' : 'flat'); t.brow(lt > 1.2 ? 1 : 0, 0.15);
      b.armR.rotation.x = lt < 1.2 ? -1.4 : -0.4; b.head.rotation.x = 0.2; b.setExpr(lt > 1.2 ? 'worried' : 'flat');
      const p = ease(clamp(lt / d)); look(lerp(0.5, 0.0, p), 3.5, lerp(9.2, 7.8, p), 0.4, 3.0, 0.6); };
  },
  // 18.4-20.8 the plumber marches in with a toolbox and wrench
  plumberArrive(S) {
    restroom(S); const t = toiletIn(S, 1.6, -2.4, { mode: 'nope', spk: null, expr: 'smug' }); const p_ = plumber({ spk: null }); S.scene.add(p_.g); const tb = box(1.0, 0.5, 0.5, lam('#dc2626'), true, 0.03); tb.position.set(0, -1.5, 0.05); p_.armL.add(tb);
    return (lt, d) => { const k = clamp(lt / 1.9); p_.g.position.set(lerp(-5, -1.2, ease(k)), 0, lerp(2.5, -1.4, ease(k))); p_.g.rotation.y = lerp(1.9, 1.0, k); if (k < 1) p_.walk(lt, 0.5); else p_.legL.rotation.x = p_.legR.rotation.x = 0; p_.armR.rotation.x = -0.6 + Math.sin(lt * 9) * 0.2;
      t.scr.draw('nope', { blink: Math.sin(lt * 10) > 0 }); t.setExpr('smug'); t.brow(0.5, -0.2); t.head.rotation.y = lerp(0, -0.35, k);
      const p = ease(clamp(lt / d)); look(lerp(-4, -1.5, p), lerp(5.5, 4.6, p), lerp(10.5, 8.8, p), 0, 2.4, -1.4); };
  },
  // 20.8-22.8 two-shot: "I fix toilets for a living!"
  plumberArgue(S) {
    restroom(S); const t = toiletIn(S, 1.4, -2.4, { mode: 'nope', spk: null, expr: 'flat' }); const p_ = plumber(); p_.g.position.set(-1.1, 0, -1.3); p_.g.rotation.y = 1.0; S.scene.add(p_.g);
    post = (lt) => { if (lt > 0.3) dust([[-0.3, 3.4, -1.3]], lt, 0.3, 0.6); };
    return (lt, d) => { p_.setExpr('angry'); p_.armR.rotation.x = -1.6 + Math.sin(lt * 14) * 0.5; p_.armL.rotation.z = -0.8 + Math.sin(lt * 7) * 0.2; p_.g.position.y = Math.abs(Math.sin(lt * 7)) * 0.08; p_.head.rotation.z = Math.sin(lt * 10) * 0.05;
      t.scr.draw('nope', { blink: Math.sin(lt * 10) > 0 }); t.setExpr('flat'); t.brow(0, 0); t.head.rotation.y = -0.4;
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0.0, p), 3.3, lerp(6.4, 5.4, p), 0.1, 2.8, -1.8); };
  },
  // 22.8-24.6 toilet close-up: "And I flush for one."
  toiletRetort(S) {
    restroom(S); const t = toiletIn(S, 0, -2.2, { mode: 'nope', expr: 'smug' });
    return (lt, d) => { t.scr.draw('nope', { blink: Math.sin(lt * 10) > 0 }); t.setExpr('smug'); t.brow(lt > 0.4 ? 1 : 0.2, lt > 0.4 ? -0.3 : 0); t.lid.rotation.x = lt > 1.2 ? -Math.abs(Math.sin((lt - 1.2) * 8)) * 0.25 : 0; t.head.rotation.y = lerp(-0.25, 0.05, ease(clamp(lt / 0.6)));
      const p = ease(clamp(lt / d)); look(lerp(0.2, 0.1, p), 2.75, lerp(3.9, 3.2, p), 0.15, 2.55, -2.2); };
  },
  // 24.6-27.4 the witness stares in disbelief from the doorway; the argument rages behind him
  witnessStare(S) {
    restroom(S); const w = WIT(); w.g.position.set(-1.2, 0, 1.8); w.g.rotation.y = 0.15; S.scene.add(w.g); const t = toiletIn(S, 2.6, -2.6, { mode: 'nope', spk: null, expr: 'smug' }); const p_ = plumber({ spk: null }); p_.g.position.set(0.6, 0, -1.6); p_.g.rotation.y = 1.0; S.scene.add(p_.g); const T = 0.1;
    post = (lt) => { dust([[-1.2, 3.5, 1.8]], lt, T, 0.8); };
    return (lt, d) => { t.scr.draw('nope', { blink: Math.sin(lt * 10) > 0 }); t.brow(1, -0.3); p_.armR.rotation.x = -1.6 + Math.sin(lt * 14) * 0.5; p_.g.position.y = Math.abs(Math.sin(lt * 7)) * 0.08; p_.setExpr('angry');
      w.setExpr(lt < 0.5 ? 'shock' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.3 + Math.sin(lt * 7) * 0.4 : 0; w.armR.rotation.x = lt > 0.5 ? -1.0 - Math.sin(lt * 7) * 0.3 : 0; w.head.rotation.y = Math.sin(lt * 4) * 0.15;
      const p = ease(clamp(lt / d)); look(lerp(-2.4, -1.6, p), 3.6, lerp(8.0, 6.6, p), -0.4, 2.8, 0.2, lt > T && lt < T + 0.35 ? 0.08 : 0, lt); };
  },
  // 27.4-29.6 town council chamber, the crowd fills the room
  councilWide(S) {
    const C = councilRoom(S); const cr = crowdRows(S, 8, 1.2); const ch = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.95), new THREE.MeshToonMaterial({ map: chartTex(1), gradientMap: grad })); ch.position.set(-6.18, 3.5, -4.93); ch.rotation.y = 0.35; S.scene.add(ch);
    return (lt, d) => { cr.forEach((c, i) => { c.head.rotation.y = Math.sin(lt * 1.5 + i) * 0.25; c.g.position.y = Math.abs(Math.sin(lt * 4 + i)) * 0.04; c.armR.rotation.z = i % 3 === 0 ? 2.2 + Math.sin(lt * 8 + i) * 0.3 : 0; });
      C.members.forEach((m, i) => m.head.rotation.y = Math.sin(lt * 2 + i) * 0.3); C.cw.setExpr('angry');
      const p = ease(clamp(lt / d)); look(lerp(-2, 1, p), lerp(7.5, 6.5, p), lerp(14, 11, p), 0, 2.6, -3.5); };
  },
  // 29.6-32.1 chart close: the price per flush bars shoot up
  chartCU(S) {
    const C = councilRoom(S); let tex = chartTex(0); const ch = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.95), new THREE.MeshToonMaterial({ map: tex, gradientMap: grad })); ch.position.set(-6.18, 3.5, -4.93); ch.rotation.y = 0.35; S.scene.add(ch); let lastK = -1;
    const pt = folk(2, { expr: 'worried' }); pt.g.position.set(-9.0, 0, -3.6); pt.g.rotation.y = -0.9; S.scene.add(pt.g);
    post = (lt) => { if (lt > 1.6) bubbleTxt(...proj(-5.5, 4.9, -4.6).slice(0, 2), '+2000%', lt, 1.6, { size: 60, bg: '#dc2626', fg: '#ffffff', rot: 0.08 }); };
    return (lt, d) => { const k = Math.round(clamp((lt - 0.2) / 1.4) * 20) / 20; if (k !== lastK) { lastK = k; ch.material.map = chartTex(k); ch.material.needsUpdate = true; }
      pt.armR.rotation.x = -1.6; pt.armR.rotation.z = 0.5 + Math.sin(lt * 6) * 0.1; pt.setExpr(lt > 1.5 ? 'shock' : 'worried');
      const p = ease(clamp(lt / d)); look(lerp(-3.0, -3.4, p), 3.6, lerp(0.8, 0.0, p), -6.3, 3.4, -4.9, lt > 1.6 && lt < 1.9 ? 0.05 : 0, lt); };
  },
  // 32.1-34.7 councilwoman bangs the gavel: "Five dollars? For one flush?!"
  councilCU(S) {
    const C = councilRoom(S); C.cw.g.visible = false; const cw = councilwoman(); cw.g.position.set(0, 0, -4.9); seat(cw, 0.3); S.scene.add(cw.g);
    post = (lt) => { [0.5, 1.6].forEach(t0 => { if (lt > t0 && lt < t0 + 0.3) impactFlash(lt, t0); }); if (lt > 1.6) coinsFly(...proj(0, 1.8, -3.6).slice(0, 2), lt, 1.6, 0.9, 8); };
    return (lt, d) => { cw.setExpr('angry'); const bang = (lt > 0.3 && lt < 0.6) || (lt > 1.4 && lt < 1.7) ? 1 : 0; cw.armR.rotation.x = bang ? -1.0 : -2.2; cw.armL.rotation.x = -1.0; cw.head.rotation.z = Math.sin(lt * 9) * 0.04;
      C.members.forEach(m => m.setExpr('shock'));
      const p = ease(clamp(lt / d)); look(lerp(0.5, 0.3, p), 3.4, lerp(0.4, -0.3, p), 0, 3.0, -4.9, bang ? 0.05 : 0, lt); };
  },
  // 34.7-36.0 reporter walks along the crowd
  reporterFollow(S) {
    const C = councilRoom(S); const r = reporter(4, 2, -0.6); S.scene.add(r.g); const cr = crowdRows(S, 5, 0.6);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.set(lerp(6.0, 3.6, k), 0, lerp(3.6, 3.0, k)); r.g.rotation.y = -1.2; r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.5; r.setExpr('flat'); cr.forEach((c, i) => c.head.rotation.y = Math.sin(lt * 2 + i) * 0.3);
      const p = ease(k); look(lerp(1.5, 0.5, p), 3.6, lerp(10.5, 9.5, p), r.g.position.x - 0.6, 3.0, r.g.position.z); };
  },
  // 36.0-38.2 reporter to camera, slow zoom, low drums
  reporterCam(S) {
    const C = councilRoom(S); const r = reporter(0.2, 3.6, 0); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 2.2));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); C.members.forEach((m, i) => m.head.rotation.y = Math.sin(lt * 3 + i) * 0.3);
      const z = lerp(11.8, 8.4, ease(clamp(lt / d))); look(0.3, 3.4, z, 0.2, 3.1, 3.6); };
  },
  // 38.2-40.6 the doors swing open: a toilet rolls into the council chamber
  toiletRollIn(S) {
    const C = councilRoom(S); const t = toiletIn(S, 8, 1.5, { mode: 'tip', spk: null, expr: 'flat' }); const cr = [[-4.2, 1.0], [-2.6, 2.2], [5.2, 2.6]].map(([x, z], i) => { const c = folk(i + 2, { expr: 'worried' }); c.g.position.set(x, 0, z); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; });
    post = (lt) => { if (lt < 1.6) speedLines(lt, 0.25); };
    return (lt, d) => { const k = clamp(lt / 1.6); const x = lerp(8, 2.2, easeOut(k)); t.g.position.set(x, 0, lerp(1.5, -1.2, easeOut(k))); t.g.rotation.y = lerp(-Math.PI / 2, -0.25, ease(k)); t.roll(8 - x); t.setExpr('flat'); t.brow(0, 0);
      cr.forEach((c, i) => { c.g.rotation.y = lerp(Math.PI, Math.PI * 0.7, ease(clamp((lt - 0.4 - i * 0.08) / 0.4))); c.setExpr(lt > 0.6 ? 'shock' : 'worried'); }); C.members.forEach(m => m.setExpr(lt > 0.8 ? 'shock' : 'worried')); C.cw.setExpr(lt > 0.8 ? 'shock' : 'angry');
      const p = ease(clamp(lt / d)); look(lerp(5.0, 3.5, p), 6.5, lerp(9.0, 8.0, p), t.g.position.x - 0.3, 1.9, t.g.position.z); };
  },
  // 40.6-43.4 its screen scrolls through the employee benefits
  benefitsScreen(S) {
    const C = councilRoom(S); const t = toiletIn(S, 0, -1.2, { mode: 'benefits', spk: null, expr: 'flat' });
    post = (lt) => { if (lt > 2.1) sparkleAt([t.worldScreen().toArray()], lt, 1); };
    return (lt, d) => { t.scr.draw('benefits', { k: clamp((lt - 0.15) / 1.9) }); t.setExpr('flat'); t.brow(0.3, 0); t.term.rotation.y = -0.3 + Math.sin(lt * 1.5) * 0.02;
      const v = t.worldScreen(); const p = ease(clamp(lt / d)); look(v.x + lerp(-0.35, -0.2, p), v.y + 0.05, v.z + lerp(2.0, 1.45, p), v.x, v.y - 0.02, v.z); };
  },
  // 43.4-45.4 the reveal, dead serious close-up
  reveal(S) {
    const C = councilRoom(S); const t = toiletIn(S, 0, -1.2, { mode: 'benefits', expr: 'flat' });
    post = (lt) => vignette(0.4);
    return (lt, d) => { t.scr.draw('benefits', { k: 1 }); t.setExpr('flat'); t.brow(0, 0);
      const p = ease(clamp(lt / d)); look(lerp(-0.35, -0.2, p), 2.65, lerp(2.8, 2.35, p), 0.05, 2.55, -1.75); };
  },
  // 45.4-47.5 hold: the whole council stares
  holdReact(S) {
    const C = councilRoom(S); const r = reporter(-1.6, 1.8, 0.4); S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.6, 0, 1.8); w.g.rotation.y = -0.4; S.scene.add(w.g); const t = toiletIn(S, 0, -1.2, { mode: 'benefits', spk: null, expr: 'flat' });
    post = (lt) => vignette(0.3);
    return (lt, d) => { t.scr.draw('benefits', { k: 1 }); r.setExpr('flat'); w.setExpr('flat'); C.members.forEach(m => m.setExpr('flat')); C.cw.setExpr('flat'); r.head.rotation.y = lt > 1.2 ? -0.5 : 0.4; w.head.rotation.y = lt > 1.3 ? 0.5 : -0.4;
      look(0, 4.2, lerp(10.4, 10.0, lt / d), 0, 2.6, -0.4); };
  },
  // 47.5-49.6 next morning: the toilet rolls out of the restrooms with a suitcase and shades
  morningOut(S) {
    plaza(S, 5); const t = toiletIn(S, -0.8, -0.2, { mode: 'ooo', spk: null, expr: 'smile', acc: 'shades', suitcase: true });
    const f = folk(2, { expr: 'shock' }); f.g.position.set(3.5, 0, 1.6); f.g.rotation.y = -0.6; holdJar(f); S.scene.add(f.g);
    return (lt, d) => { const k = clamp(lt / d); const z = lerp(-0.6, 2.6, ease(k)); t.g.position.set(lerp(-0.8, 0.6, ease(k)), 0, z); t.g.rotation.y = lerp(0, 0.5, k); t.roll(z * 3); t.setExpr('smile', 'shades'); t.scr.draw('ooo'); t.head.rotation.z = Math.sin(lt * 6) * 0.05;
      f.armL.rotation.z = -1.4 - Math.sin(lt * 9) * 0.2; f.head.rotation.y = -0.4;
      const p = ease(k); look(lerp(3.5, 2.5, p), lerp(3.2, 3.6, p), lerp(12, 10.5, p), 0, 2.4, 0.4); };
  },
  // 49.6-51.6 tracking alongside it down the street at speed
  rollStreet(S) {
    street(S, 8); const t = toiletIn(S, 0, 5.5, { mode: 'ooo', spk: null, expr: 'smile', acc: 'shades', suitcase: true }); const ps = [0, 1, 2].map(i => { const c = folk(i + 3, { expr: 'shock' }); c.g.position.set(-6 + i * 6, 0, 1.4); S.scene.add(c.g); return c; });
    post = (lt) => speedLines(lt, 0.35);
    return (lt, d) => { const x = lerp(-6, 6, lt / d); t.g.position.set(x, 0, 5.5); t.g.rotation.y = Math.PI / 2; t.roll(x * 2); t.scr.draw('ooo'); t.setExpr('smile', 'shades'); ps.forEach((c, i) => { c.head.rotation.y = clamp((x - c.g.position.x) * 0.3, -1, 1); c.armR.rotation.z = 2.2; });
      look(x + 3.2, 3.0, 12.5, x + 0.3, 2.2, 5.0); };
  },
  // 51.6-54.4 airport gate: it turns to the camera: "Hold it till I get back."
  airportGate(S) {
    const A = airport(S); const t = toiletIn(S, 2.8, -1.6, { mode: 'ooo', expr: 'smile', acc: 'shades', suitcase: true }); const q = [0, 1].map(i => { const c = folk(i + 1, { expr: 'shock' }); c.g.position.set(-3.5 - i * 1.8, 0, 0.6); c.g.rotation.y = 0.8; S.scene.add(c.g); return c; });
    post = (lt) => { if (lt > 1.3) wink(...proj(2.6, 3.0, -1.0).slice(0, 2), lt, 1.3); };
    return (lt, d) => { A.pl.tick(lt); const k = clamp(lt / 0.9); t.g.position.set(lerp(5.5, 2.8, easeOut(k)), 0, -1.6); t.g.rotation.y = lerp(-Math.PI / 2, -0.35, ease(clamp((lt - 0.5) / 0.5))); t.roll(lerp(5.5, 2.8, easeOut(k)) * 2); t.scr.draw('ooo'); t.setExpr('smile', 'shades'); t.brow(lt > 1.0 ? 0.8 : 0, 0.1);
      q.forEach((c, i) => { c.legL.rotation.x = Math.sin(lt * 14 + i) * 0.3; c.legR.rotation.x = -Math.sin(lt * 14 + i) * 0.3; c.g.position.y = Math.abs(Math.sin(lt * 7 + i)) * 0.1; });
      const p = ease(clamp(lt / d)); look(lerp(-0.6, 0.2, p), 3.4, lerp(8.2, 6.4, p), 1.8, 2.7, -1.6); };
  },
  // 54.4-55.8 the line outside the closed restroom: everyone crosses their legs
  desperateLine(S) {
    restroom(S); const sg = labelBox(3.4, 1.2, 0.1, ['CLOSED', 'ON VACATION'], '#dc2626', '#ffffff', 80); sg.position.set(0, 2.6, -2.2); S.scene.add(sg);
    const q = [0, 1, 2, 3].map(i => { const c = folk(i + 2, { expr: ['worried', 'nervous', 'shock', 'worried'][i] }); c.g.position.set(-3.6 + i * 2.4, 0, 0.4 + (i % 2) * 0.6); c.g.rotation.y = -0.2; S.scene.add(c.g); return c; });
    post = (lt) => sweat(lt, -1.0, 3.8, 0.8, 0.2);
    return (lt, d) => { q.forEach((c, i) => { const s = Math.sin(lt * 16 + i * 1.7); c.legL.rotation.z = 0.25 + s * 0.08; c.legR.rotation.z = -0.25 - s * 0.08; c.g.position.y = Math.abs(s) * 0.1; c.g.rotation.y = -0.2 + Math.sin(lt * 5 + i) * 0.15; });
      const p = ease(clamp(lt / d)); look(lerp(-1.5, 1.0, p), 3.4, lerp(8.8, 8.0, p), 0, 2.6, 0); };
  },
  // 55.8-58.4 reporter silently lowers his mic as the plane takes off behind him
  reporterLower(S) {
    const A = airport(S, { planeX: 0 }); const r = reporter(0.3, 2.0, 0.05); S.scene.add(r.g); r.spk = null; const T = 0.4;
    return (lt, d) => { A.pl.tick(lt); const pk = clamp((lt - 0.2) / 2.2); A.pl.g.position.set(lerp(-14, 22, pk), 1.8 + pk * pk * 7, -26); A.pl.g.rotation.z = -pk * 0.35; A.pl.g.rotation.y = Math.PI / 2;
      const k = easeOut(clamp((lt - T) / 1.3)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > T ? lerp(0, 0.2, ease(clamp((lt - T) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0.5, p), 3.4, lerp(10.4, 9.4, p), 0.3, 3.9, 0); };
  },
  endCardShot,
};
const PLAN = [
  ['plazaWide', 0], ['restroomPush', 2.0, { noGround: true }], ['screenCU', 4.3, { noGround: true }], ['witnessShout', 6.0, { noGround: true }],
  ['mallWide', 8.2, { noGround: true }], ['tipAsk', 10.6, { noGround: true }], ['bizReact', 13.1, { noGround: true }], ['reporterMall', 15.2, { noGround: true }],
  ['plumberArrive', 18.4, { noGround: true }], ['plumberArgue', 20.8, { noGround: true }], ['toiletRetort', 22.8, { noGround: true }], ['witnessStare', 24.6, { noGround: true }],
  ['councilWide', 27.4, { noGround: true }], ['chartCU', 29.6, { noGround: true }], ['councilCU', 32.1, { noGround: true }], ['reporterFollow', 34.7, { noGround: true }], ['reporterCam', 36.0, { noGround: true }],
  ['toiletRollIn', 38.2, { noGround: true }], ['benefitsScreen', 40.6, { noGround: true }], ['reveal', 43.4, { noGround: true }], ['holdReact', 45.4, { noGround: true }],
  ['morningOut', 47.5, { sky: '#ffb38a' }], ['rollStreet', 49.6, { sky: '#ffc89a' }], ['airportGate', 51.6, { noGround: true }], ['desperateLine', 54.4, { noGround: true }], ['reporterLower', 55.8, { noGround: true }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['TOILETS', 'FLUSH', 'TIP.', 'TIP', 'WHY.', 'NEGATIVE', 'AURA', 'AURA,', 'BRO!', 'CARD.', 'TWENTY', 'PERCENT.', 'PERCENT', 'WHAT?!', 'NORMAL', 'PLUMBER', 'LIVING!', 'ONE.', 'HAND!', 'COUNCIL', 'BATHROOM', 'INFLATION.', 'FIVE', 'DOLLARS?', 'FLUSH?!', 'EXPLANATION.', 'BENEFITS.', 'VACATION.', 'SUITCASE,', 'AIRPORT.', 'BACK.']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], t: ['TOILET', '#93c5fd'], b: ['BUSINESSMAN', '#fcd34d'], p: ['PLUMBER', '#fca5a5'], c: ['COUNCILWOMAN', '#5eead4'] };
