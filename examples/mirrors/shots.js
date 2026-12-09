// ===== Episode 08: Mirrors Expose Secrets =====
// ---------- helpers ----------
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function proj(x, y, z) { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }
function star(x, y, s, a = 1, col = '#fff7c2') {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.fillStyle = col; ctx.shadowColor = '#fde047'; ctx.shadowBlur = 18;
  ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * 0.22 : s; const an = i * Math.PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.restore();
}
function sparkleAt(pts, lt, k = 1) { pts.forEach(([x, y, z], i) => { const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; const tw = Math.max(0, Math.sin(lt * 7 + i * 2.1)); if (tw > 0.05) star(sx, sy, 34 * tw * k, Math.min(1, tw * 1.4)); }); }
function sweat(lt, x, y, z, t0 = 0.3) { if (lt < t0) return; const [sx, sy] = proj(x, y, z); ctx.save(); ctx.fillStyle = '#74c0fc'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(sx, sy + ((lt - t0) * 90) % 160, 16, 24, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
function shockLines(x, y, lt, col = '#ffffff') { ctx.save(); ctx.strokeStyle = '#111'; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.3; const r0 = 120 + (lt * 200 % 40), r1 = r0 + 60; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke(); ctx.strokeStyle = '#111'; } ctx.restore(); }
function vignette(a = 0.45) { const g = ctx.createRadialGradient(W / 2, H * 0.45, W * 0.3, W / 2, H * 0.45, H * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(10,5,30,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function tree(S, x, z, s = 1) {
  const g = new THREE.Group(); const tr = box(0.6, 2.4, 0.6, lam('#7c4a1e')); tr.position.y = 1.2; g.add(tr);
  const l1 = box(2.8, 2.0, 2.8, lam('#2f9e44')); l1.position.y = 3.2; g.add(l1); const l2 = box(1.8, 1.3, 1.8, lam('#40c057')); l2.position.y = 4.6; g.add(l2);
  g.position.set(x, 0, z); g.scale.setScalar(s); S.scene.add(g); return g;
}
function lamp(S, x, z) { const p = box(0.18, 4.4, 0.18, lam('#374151'), true, 0.03); p.position.set(x, 2.2, z); S.scene.add(p); const h = box(0.9, 0.3, 0.5, lam('#374151'), false, 0.03); h.position.set(x + 0.3, 4.4, z); S.scene.add(h); }
function flowers(S, x, z, n = 5, seed = 2) { const r = rng(seed); for (let i = 0; i < n; i++) { const st = box(0.06, 0.4, 0.06, lam('#15803d'), false, 0); st.position.set(x + (r() - .5) * 1.4, 0.2, z + (r() - .5) * 0.6); S.scene.add(st); const f = box(0.22, 0.22, 0.22, lam(['#f472b6', '#facc15', '#f87171', '#c084fc'][i % 4]), false, 0.02); f.position.set(st.position.x, 0.45, st.position.z); S.scene.add(f); } }
function sidewalk(S) { const s = new THREE.Mesh(new THREE.PlaneGeometry(600, 2.8), lam('#cbd5e1')); s.rotation.x = -Math.PI / 2; s.position.set(0, 0.025, 1.6); s.receiveShadow = true; S.scene.add(s); for (let x = -120; x < 120; x += 2.5) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 2.8), lam('#94a3b8')); l.rotation.x = -Math.PI / 2; l.position.set(x, 0.03, 1.6); S.scene.add(l); } }
function reporter(x, z, ry = 0) { const r = makeChar(REPORTER); micProp(r.armR); r.armR.rotation.x = -1.3; r.g.position.set(x, 0, z); r.g.rotation.y = ry; return r; }

// ---------- mirrors ----------
let _shineM = null;
function shineM() {
  if (_shineM) return _shineM;
  const t = canvasTex(256, 256, (g) => { g.clearRect(0, 0, 256, 256); g.fillStyle = 'rgba(255,255,255,0.75)'; g.save(); g.translate(40, 40); g.rotate(-0.7); g.fillRect(-60, -8, 120, 14); g.fillRect(-40, 16, 80, 7); g.restore(); g.save(); g.translate(220, 222); g.rotate(-0.7); g.fillRect(-40, -6, 80, 10); g.restore(); });
  _shineM = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }); return _shineM;
}
function mirror(o = {}) {
  const w = o.w || 2.2, h = o.h || 3.4, fc = o.frame || '#7c4a1e', gc = o.glass || '#c7e9f7';
  const g = new THREE.Group();
  const fr = box(w + 0.44, h + 0.44, 0.3, lam(fc)); fr.position.y = h / 2; g.add(fr);
  const gl = box(w, h, 0.06, lam(gc), false, 0.025); gl.position.set(0, h / 2, 0.17); g.add(gl);
  if (o.ornate) {
    const cr = box(w * 0.6, 0.6, 0.36, lam('#facc15')); cr.position.set(0, h + 0.45, 0); g.add(cr);
    const cr2 = box(w * 0.3, 0.45, 0.36, lam('#fde047')); cr2.position.set(0, h + 0.9, 0); g.add(cr2);
    const gem = box(0.32, 0.32, 0.12, lam('#ef4444', { emissive: 0x551111 }), false, 0.03); gem.position.set(0, h + 0.5, 0.22); g.add(gem);
    [[-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(([sx, sy]) => { const k = box(0.4, 0.4, 0.4, lam('#facc15')); k.position.set(sx * (w / 2 + 0.22), sy * h, 0.02); g.add(k); const gm = box(0.18, 0.18, 0.1, lam(sy ? '#a855f7' : '#22d3ee'), false, 0.02); gm.position.set(sx * (w / 2 + 0.22), sy * h, 0.25); g.add(gm); });
  }
  if (o.stand) {
    [-1, 1].forEach(s => { const lg = box(0.18, 0.5, 0.18, lam(fc), true, 0.03); lg.position.set(s * w * 0.35, -0.25, 0); g.add(lg); const ft = box(0.3, 0.12, 1.0, lam(fc), true, 0.03); ft.position.set(s * w * 0.35, -0.45, 0); g.add(ft); });
    g.position.y = 0.5;
  }
  const head = new THREE.Group(); const fs = Math.min(w, h) * (o.fs || 0.9); head.position.set(0, o.faceY ?? (h - fs / 2 - 0.12), 0.215); g.add(head);
  let expr = o.expr || 'flat', mo = false;
  const fm = new THREE.MeshToonMaterial({ map: faceTex(gc, expr), gradientMap: grad });
  const fp = new THREE.Mesh(new THREE.PlaneGeometry(fs, fs), fm); head.add(fp); fp.visible = !o.noFace;
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), shineM()); sh.position.set(0, h / 2, 0.24); g.add(sh);
  const api = {
    g, head, spk: o.spk || null, w, h, faceY: head.position.y,
    setExpr(e) { if (e === expr) return; expr = e; fm.map = faceTex(gc, e, '', false, mo); fm.needsUpdate = true; },
    setMouth(op) { if (op === mo) return; mo = op; fm.map = faceTex(gc, expr, '', false, op); fm.needsUpdate = true; },
    world(dy = 0) { return g.localToWorld(V(0, head.position.y + dy, 0.3)); },
  };
  if (!o.noFace) CHARS.push(api); return api;
}

// ---------- town ----------
function mirrorShop(S, x = 0, z = -4.5) {
  const g = new THREE.Group(); const b = box(12, 5.5, 4, lam('#fbcfe8')); b.position.y = 2.75; g.add(b);
  const tr = box(12.4, 0.6, 4.4, lam('#be185d')); tr.position.y = 5.8; g.add(tr);
  const sg = labelBox(7, 1.3, 0.15, ['MIRROR SHOP'], '#ffffff', '#be185d', 110); sg.position.set(0, 4.5, 2.08); g.add(sg);
  [-3.8, 3.8].forEach(wx => { const w = box(2.6, 2.2, 0.1, lam('#bae6fd'), false, 0.05); w.position.set(wx, 2.0, 2.05); g.add(w); });
  const d = box(1.6, 2.6, 0.1, lam('#7c2d12'), false, 0.05); d.position.set(0, 1.3, 2.05); g.add(d);
  const aw = box(12.2, 0.25, 1.4, lam('#f472b6')); aw.position.set(0, 3.55, 2.6); aw.rotation.x = 0.25; g.add(aw);
  g.position.set(x, 0, z); S.scene.add(g); return g;
}
function streetBg(S, seed = 5, o = {}) {
  sidewalk(S); town(S, { rows: [[-14, 7], [-24, 6]], minF: 1, maxF: 3, seed, skip: (x, z) => z > -15 && Math.abs(x) < 9 });
  mirrorShop(S, 0, -4.5); tree(S, -9.5, -2, 0.8); tree(S, 9.5, -2, 0.8); lamp(S, -12, 3.1); lamp(S, 12, 3.1); flowers(S, -6.5, -0.3, 6, seed); flowers(S, 6.5, -0.3, 6, seed + 1);
  [[-14, -10, 1.6], [12, -14, 1.8], [0, -22, 1.5]].forEach(([cx, cz, s]) => cloud(S, cx, 20, cz, s));
}
function streetMirrors(S, exprs = ['flat', 'flat', 'flat'], o = {}) {
  const cols = ['#a855f7', '#f59e0b', '#14b8a6']; const xs = o.xs || [-3.2, 0, 3.2];
  return xs.map((x, i) => { const m = mirror({ w: 1.8, h: 3.0, frame: cols[i % 3], stand: true, expr: exprs[i], spk: o.spk && i === 1 ? o.spk : null }); m.g.position.x = x; m.g.position.z = o.z ?? 0.2; if (o.ry) m.g.rotation.y = o.ry[i] || 0; S.scene.add(m.g); return m; });
}
const HUMANS = [
  { shirt: '#f97316', pants: '#1e3a8a', hair: '#111', expr: 'smile', skin: '#c68642' },
  { shirt: '#a855f7', pants: '#334155', hair: '#d97706', expr: 'smile', long: true, lashes: true },
  { shirt: '#22c55e', pants: '#78350f', hair: '#4b5563', expr: 'smile', skin: '#8d5a3b' },
  { shirt: '#ef4444', pants: '#111827', hair: '#fde68a', expr: 'smile', bun: true, lashes: true, skin: '#f1c27d' },
  { shirt: '#f8fafc', jacket: '#374151', tie: '#ef4444', pants: '#374151', hair: '#111', expr: 'smile', skin: '#e0ac69' },
  { shirt: '#0ea5e9', pants: '#1f2937', hair: '#78350f', cap: '#ef4444', expr: 'smile' },
];

// ---------- gym ----------
function buffGuy(o = {}) {
  const c = makeChar({ shirt: '#ef4444', sleeves: 'short', pants: '#1f2937', hair: '#111', skin: '#c68642', expr: 'smug', collar: '#dc2626', ...o });
  c.armL.scale.set(1.7, 1.12, 1.6); c.armR.scale.set(1.7, 1.12, 1.6); c.armL.position.x = -1.0; c.armR.position.x = 1.0;
  c.torso.scale.set(1.3, 1, 1.1); c.legL.scale.set(0.42, 1, 0.5); c.legR.scale.set(0.42, 1, 0.5); c.legL.position.x = -0.22; c.legR.position.x = 0.22;
  const band = box(1.12, 0.16, 1.12, lam('#facc15'), false, 0.03); band.position.y = 0.95; c.head.add(band); return c;
}
function dumbbell(col = '#111827') { const g = new THREE.Group(); const bar = box(0.7, 0.1, 0.1, lam('#9ca3af'), false, 0.02); g.add(bar); [-1, 1].forEach(s => { const p = box(0.18, 0.46, 0.46, lam(col), false, 0.03); p.position.x = s * 0.36; g.add(p); }); return g; }
function frontWall(S, w, h, z, col, o = {}) {
  const f = box(w, h, 0.2, lam(col), false, 0); f.position.set(0, h / 2, z); S.scene.add(f);
  const win = box(4, 2.4, 0.1, lam('#bae6fd'), false, 0.05); win.position.set(o.wx ?? -2.5, 3.0, z - 0.12); S.scene.add(win);
  const wf = box(0.12, 2.4, 0.12, lam('#ffffff'), false, 0.02); wf.position.set(o.wx ?? -2.5, 3.0, z - 0.2); S.scene.add(wf);
  if (o.poster) { const p = labelBox(2.4, 1.6, 0.06, o.poster, o.pbg || '#facc15', '#111', 90); p.position.set(o.px ?? 3, 3.2, z - 0.14); p.rotation.y = Math.PI; S.scene.add(p); }
}
function gymRoom(S, o = {}) {
  room(S, 20, 14, 7, '#e0e7ff', '#475569', { light: 24 }); frontWall(S, 20, 7, 7, '#e0e7ff', { poster: ['NO', 'EXCUSES'], px: 3.5, wx: -3 });
  const mats = new THREE.Mesh(new THREE.PlaneGeometry(18, 6), lam('#1f2937')); mats.rotation.x = -Math.PI / 2; mats.position.set(0, 0.11, -3); S.scene.add(mats);
  const ms = [-6.6, 0, 6.6].map((x, i) => { const m = mirror({ w: 5.4, h: 4.3, frame: '#334155', glass: '#cfe8f3', expr: o.expr || 'flat', spk: i === 1 ? 'g' : null, noFace: i !== 1 && !o.allFaces, fs: 0.82 }); m.g.position.set(x, 0.55, -6.75); S.scene.add(m.g); return m; });
  const rack = box(4.2, 0.9, 0.9, lam('#111827')); rack.position.set(-6.5, 0.45, -5.2); S.scene.add(rack);
  for (let i = 0; i < 5; i++) { const d = dumbbell(['#dc2626', '#2563eb', '#16a34a', '#f59e0b', '#7c3aed'][i]); d.position.set(-8.1 + i * 0.8, 1.1, -5.2); d.rotation.y = Math.PI / 2; S.scene.add(d); }
  const bench = box(1.0, 0.7, 3.0, lam('#dc2626')); bench.position.set(6.0, 0.45, -3.8); S.scene.add(bench);
  const kb = mesh(new THREE.SphereGeometry(0.4, 12, 10), lam('#111827'), 0.04); kb.position.set(4.2, 0.45, -5.6); S.scene.add(kb);
  const sg = labelBox(3.2, 0.8, 0.1, ['LEG DAY'], '#facc15', '#111', 120); sg.position.set(-9.85, 5.2, -1); sg.rotation.y = Math.PI / 2; S.scene.add(sg);
  const sg2 = labelBox(3.2, 0.8, 0.1, ['GYM'], '#ef4444', '#fff', 130); sg2.position.set(9.85, 5.2, -1); sg2.rotation.y = -Math.PI / 2; S.scene.add(sg2);
  return ms;
}
function yogaBall() { return mesh(new THREE.SphereGeometry(0.55, 18, 14), lam('#ec4899'), 0.04); }

// ---------- barber ----------
function checkerFloor(S, w, d, y = 0.115) { const t = canvasTex(256, 256, (g) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#111827' : '#f8fafc'; g.fillRect(i * 32, j * 32, 32, 32); } }, false); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 4, d / 4); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshToonMaterial({ map: t, gradientMap: grad })); p.rotation.x = -Math.PI / 2; p.position.y = y; p.receiveShadow = true; S.scene.add(p); }
function barberPole(S, x, z) { const t = canvasTex(64, 256, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 256); for (let i = -4; i < 12; i++) { g.fillStyle = i % 2 ? '#dc2626' : '#2563eb'; g.save(); g.translate(0, i * 32); g.transform(1, -0.5, 0, 1, 0, 0); g.fillRect(0, 0, 64, 14); g.restore(); } }); t.wrapT = THREE.RepeatWrapping; const p = mesh(new THREE.CylinderGeometry(0.3, 0.3, 2.2, 16), new THREE.MeshToonMaterial({ map: t, gradientMap: grad }), 0.04); p.position.set(x, 3.0, z); S.scene.add(p); [1.85, 4.15].forEach(y => { const c = mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.25, 16), lam('#d1d5db'), 0.04); c.position.set(x, y, z); S.scene.add(c); }); return t; }
const CUST = { shirt: '#fde047', pants: '#1d4ed8', bald: true, skin: '#f1c27d', expr: 'neutral', collar: '#e0f2fe' };
const BARBER = { shirt: '#f8fafc', pants: '#111827', hair: '#9ca3af', skin: '#8d5a3b', expr: 'smile', acc: 'beard', collar: '#f8fafc' };
function customer() {
  const c = makeChar(CUST); c.legL.rotation.x = c.legR.rotation.x = -1.4; c.g.position.y = 0.25;
  const cape = box(1.7, 1.5, 1.05, lam('#e0f2fe')); cape.position.y = 1.72; c.g.add(cape); c.armL.visible = c.armR.visible = false;
  const hm = lam('#3b2414'); const sp = box(0.32, 1.0, 0.5, hm); sp.position.set(-0.42, 1.45, 0.05); sp.rotation.z = 0.15; c.head.add(sp);
  const p1 = box(0.5, 0.18, 0.7, hm, false, 0.03); p1.position.set(-0.2, 1.12, -0.15); c.head.add(p1);
  const p2 = box(0.3, 0.12, 0.3, hm, false, 0.03); p2.position.set(0.32, 1.1, 0.3); c.head.add(p2);
  const sd = box(0.14, 0.5, 0.7, hm, false, 0.03); sd.position.set(-0.58, 0.85, -0.1); c.head.add(sd);
  c.spike = sp; return c;
}
function barberChair() { const g = new THREE.Group(); const base = mesh(new THREE.CylinderGeometry(0.5, 0.7, 0.8, 12), lam('#9ca3af'), 0.04); base.position.y = 0.4; g.add(base); const seat = box(1.6, 0.35, 1.5, lam('#dc2626')); seat.position.y = 1.0; g.add(seat); const back = box(1.6, 1.8, 0.3, lam('#dc2626')); back.position.set(0, 1.9, -0.75); g.add(back); [-1, 1].forEach(s => { const a = box(0.25, 0.25, 1.3, lam('#b91c1c'), false, 0.03); a.position.set(s * 0.85, 1.45, 0); g.add(a); }); const fr = box(1.2, 0.15, 0.5, lam('#9ca3af'), false, 0.03); fr.position.set(0, 0.55, 1.0); g.add(fr); return g; }
function scissors() { const g = new THREE.Group(); const a = box(0.06, 0.06, 0.5, lam('#d1d5db'), false, 0.02); const b = a.clone(); a.position.z = 0.2; b.position.z = 0.2; const ga = new THREE.Group(), gb = new THREE.Group(); ga.add(a); gb.add(b); g.add(ga, gb); [-1, 1].forEach(s => { const r = box(0.16, 0.06, 0.16, lam('#f97316'), false, 0.02); r.position.set(s * 0.08, 0, -0.08); g.add(r); }); g.snip = (t) => { const k = Math.abs(Math.sin(t * 14)) * 0.45; ga.rotation.y = k; gb.rotation.y = -k; }; return g; }
function barberRoom(S, o = {}) {
  room(S, 14, 12, 6.5, '#99f6e4', '#e5e7eb', { light: 22 }); checkerFloor(S, 13.8, 11.8);
  frontWall(S, 14, 6.5, 6, '#99f6e4', { poster: ['STYLE', 'OF THE', 'MONTH'], pbg: '#fbcfe8', px: 3.2, wx: -3 });
  const m = mirror({ w: 3.4, h: 2.9, frame: '#ec4899', glass: '#d6f0fa', expr: o.expr || 'flat', spk: 'h' }); m.g.position.set(0, 2.05, -5.75); S.scene.add(m.g);
  const shelf = box(4.0, 0.2, 0.7, lam('#f8fafc')); shelf.position.set(0, 1.7, -5.55); S.scene.add(shelf);
  [['#3b82f6', -1.4], ['#22c55e', -0.9], ['#f59e0b', 1.1], ['#a855f7', 1.5]].forEach(([c, x]) => { const b = box(0.28, 0.55, 0.28, lam(c), false, 0.03); b.position.set(x, 2.08, -5.5); S.scene.add(b); });
  const sm = mirror({ w: 2.4, h: 2.4, frame: '#ec4899', glass: '#d6f0fa', noFace: true }); sm.g.position.set(-4.9, 2.2, -5.75); S.scene.add(sm.g);
  const sm2 = mirror({ w: 2.4, h: 2.4, frame: '#ec4899', glass: '#d6f0fa', noFace: true }); sm2.g.position.set(4.9, 2.2, -5.75); S.scene.add(sm2.g);
  const pole = barberPole(S, -6.4, -3.5);
  const ch = barberChair(); ch.position.set(0, 0.1, -1.8); ch.rotation.y = Math.PI; S.scene.add(ch);
  const c = customer(); c.g.position.set(0, 0.35, -1.8); c.g.rotation.y = Math.PI; S.scene.add(c.g);
  const wait = box(4, 0.5, 1.2, lam('#0f766e')); wait.position.set(4.5, 0.6, 2.5); S.scene.add(wait);
  const hair = []; const r = rng(4); for (let i = 0; i < 14; i++) { const b = box(0.12, 0.06, 0.2, lam('#3b2414'), false, 0); b.position.set((r() - .5) * 3, 0.13, -2.6 + (r() - .5) * 2.5); b.rotation.y = r() * 3; S.scene.add(b); }
  return { m, c, pole };
}

// ---------- grand hall ----------
const BILLI = { shirt: '#fde68a', jacket: '#ffffff', tie: '#eab308', pants: '#f8fafc', shoes: '#111', hair: '#0a0a0a', quiff: true, expr: 'smug', skin: '#f1c27d', spk: 'b', collar: '#ffffff', belt: '#eab308' };
const NANNY = { shirt: '#a5b4fc', dress: '#3730a3', pants: '#3730a3', hair: '#d1d5db', bun: true, lashes: true, acc: 'glasses', expr: 'flat', skin: '#e0ac69', spk: 'y', collar: '#ffffff', shoes: '#4b5563' };
function billionaire(o = {}) {
  const c = makeChar({ ...BILLI, ...o }); const wt = box(0.5, 0.18, 0.56, lam('#facc15', { emissive: 0x443300 }), false, 0.03); wt.position.set(0, -0.82, 0); c.armL.add(wt);
  const ch = box(0.5, 0.08, 0.05, lam('#facc15'), false, 0.02); ch.position.set(0, 2.25, 0.36); c.g.add(ch);
  const pk = box(0.22, 0.18, 0.06, lam('#ef4444'), false, 0.02); pk.position.set(-0.38, 2.12, 0.41); c.g.add(pk);
  if (o.bib) { const b = labelBox(0.95, 0.8, 0.05, ['★'], '#ffffff', '#38bdf8', 140); b.position.set(0, 1.95, 0.42); c.g.add(b); }
  return c;
}
function juiceBox() { const g = new THREE.Group(); const b = labelBox(0.4, 0.55, 0.28, ['JUICE'], '#22c55e', '#fff', 90); b.position.y = 0.27; g.add(b); const s = box(0.05, 0.4, 0.05, lam('#f472b6'), false, 0.015); s.position.set(0.1, 0.7, 0); s.rotation.z = -0.25; g.add(s); return g; }
function nanny(o = {}) { const c = makeChar({ ...NANNY, ...o }); const cd = box(1.3, 0.9, 0.72, lam('#7c3aed')); cd.position.y = 2.0; c.g.add(cd); return c; }
function invoiceTex() {
  return canvasTex(256, 1024, (g) => {
    g.fillStyle = '#fffbeb'; g.fillRect(0, 0, 256, 1024); g.strokeStyle = '#d6d3d1'; g.lineWidth = 3; for (let y = 230; y < 1000; y += 44) { g.beginPath(); g.moveTo(16, y); g.lineTo(240, y); g.stroke(); }
    g.fillStyle = '#111'; g.textAlign = 'center'; g.font = '900 46px Cap'; g.fillText('INVOICE', 128, 60); g.font = '900 30px Cap'; g.fillStyle = '#be185d'; g.fillText('BABYSITTING', 128, 112); g.fillStyle = '#111'; g.font = '900 40px Cap'; g.fillText('40 YEARS', 128, 166);
    g.textAlign = 'left'; g.font = '700 24px Cap'; ['NAPS', 'SNACKS', 'BEDTIME STORY', 'SHOE TYING', 'TANTRUMS', 'MORE SNACKS', 'NAPS AGAIN', 'BATH TIME', 'JUICE BOXES', 'HUGS', 'LULLABIES', 'PEP TALKS', 'MORE NAPS', 'SNACKS (BIG)', 'BEDTIME', 'LOST SOCKS', 'MORE JUICE'].forEach((s, i) => { g.fillText(s, 20, 222 + i * 44); g.textAlign = 'right'; g.fillText('$$$', 236, 222 + i * 44); g.textAlign = 'left'; });
    g.fillStyle = '#dc2626'; g.font = '900 34px Cap'; g.textAlign = 'center'; g.fillText('TOTAL: A LOT', 128, 1000);
  });
}
function invoice(wd = 0.9) { const t = invoiceTex(); const geo = new THREE.PlaneGeometry(1, 1); geo.translate(0, -0.5, 0); const m = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ map: t, gradientMap: grad, side: THREE.DoubleSide })); m.castShadow = true; const g = new THREE.Group(); g.add(m); const roll = mesh(new THREE.CylinderGeometry(0.09, 0.09, wd + 0.05, 10), lam('#fef3c7'), 0.02); roll.rotation.z = Math.PI / 2; g.add(roll); const roll2 = roll.clone(); g.add(roll2);
  g.setLen = (L) => { m.scale.set(wd, Math.max(0.01, L), 1); t.repeat.set(1, clamp(L / 4.5, 0.05, 1)); t.offset.set(0, 1 - clamp(L / 4.5, 0.05, 1)); roll2.position.y = -L; roll2.visible = L > 0.1; }; g.setLen(0.1); return g; }
function hall(S, o = {}) {
  room(S, 24, 20, 10, '#6d28d9', '#7f1d1d', { light: 26, ceil: '#4c1d95' });
  const pl = new THREE.PointLight(0xffe7b0, 16, 30, 1.3); pl.position.set(0, 6, -3); S.scene.add(pl);
  const carpet = new THREE.Mesh(new THREE.PlaneGeometry(4, 16), lam('#dc2626')); carpet.rotation.x = -Math.PI / 2; carpet.position.set(0, 0.12, 2); S.scene.add(carpet);
  [-2.05, 2.05].forEach(x => { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 16), lam('#facc15')); t.rotation.x = -Math.PI / 2; t.position.set(x, 0.125, 2); S.scene.add(t); });
  const stage = box(12, 0.6, 4.4, lam('#92400e')); stage.position.set(0, 0.4, -7.6); S.scene.add(stage);
  const st2 = box(12.2, 0.12, 4.6, lam('#facc15'), false, 0.03); st2.position.set(0, 0.72, -7.6); S.scene.add(st2);
  [-1, 1].forEach(s => { const c = box(3.2, 9.6, 0.6, lam('#b91c1c')); c.position.set(s * 8.6, 4.8, -9.4); S.scene.add(c); const tie = box(0.3, 0.3, 0.7, lam('#facc15'), false, 0.03); tie.position.set(s * 7.4, 3.5, -9.1); S.scene.add(tie); });
  [[-9, -3], [9, -3], [-9, 4], [9, 4]].forEach(([x, z]) => { const p = box(1.0, 9.8, 1.0, lam('#f8fafc')); p.position.set(x, 4.9, z); S.scene.add(p); const cp = box(1.4, 0.4, 1.4, lam('#facc15'), false, 0.04); cp.position.set(x, 9.5, z); S.scene.add(cp); const bs = box(1.4, 0.4, 1.4, lam('#facc15'), false, 0.04); bs.position.set(x, 0.3, z); S.scene.add(bs); });
  const ban = labelBox(7, 1.1, 0.1, ['GRAND UNVEILING'], '#facc15', '#4c1d95', 96); ban.position.set(0, 7.6, -9.75); S.scene.add(ban);
  const chand = new THREE.Group(); const cb = box(2.6, 0.5, 2.6, lam('#facc15', { emissive: 0x665500 })); chand.add(cb); const cb2 = box(1.4, 0.6, 1.4, lam('#fde047', { emissive: 0x665500 })); cb2.position.y = -0.55; chand.add(cb2); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const c = box(0.25, 0.4, 0.25, lam('#fffbeb', { emissive: 0xffffaa }), false, 0.02); c.position.set(a * 1.2, 0.45, b * 1.2); chand.add(c); }); const rod = box(0.1, 1.2, 0.1, lam('#facc15'), false, 0.02); rod.position.y = 0.85; chand.add(rod); chand.position.set(0, 8.4, -2); S.scene.add(chand);
  const gm = mirror({ w: 2.6, h: 3.6, frame: '#eab308', glass: '#fdf3d0', ornate: true, spk: 'x', expr: o.mexpr || 'flat', noFace: !!o.mNoFace }); gm.g.position.set(1.6, 0.78, -8.0); S.scene.add(gm.g);
  return { gm, chand };
}
function guests(S, z = 1.5, n = 4, o = {}) { return Array.from({ length: n }, (_, i) => { const c = makeChar({ ...HUMANS[(i + (o.off || 0)) % 6], expr: o.expr || 'smile' }); c.g.position.set((i - (n - 1) / 2) * (o.sp || 2.4) + (o.dx || 0), 0, z + (i % 2) * 0.8); c.g.rotation.y = Math.PI + (i - (n - 1) / 2) * 0.15; S.scene.add(c.g); return c; }); }
function onStage(c, x, z, ry = 0) { c.g.position.set(x, 0.78, z); c.g.rotation.y = ry; }

// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    streetBg(S, 6); const ms = streetMirrors(S, ['flat', 'flat', 'flat']);
    const ps = [[-8, 2.2, 1], [6, 1.4, -1], [10, 2.6, -1]].map(([x, z, dir], i) => { const c = makeChar(HUMANS[i]); c.g.rotation.y = dir * Math.PI / 2; S.scene.add(c.g); return { c, x, z, dir }; });
    return (lt, d) => { ps.forEach(({ c, x, z, dir }, i) => { c.g.position.x = x + dir * lt * 2.2; c.g.position.z = z; c.walk(lt + i, 0.6); });
      ms.forEach((m, i) => { m.head.position.x = Math.sin(lt * 2 + i) * 0.03; if (lt > 1.3) m.setExpr('side'); });
      const p = ease(clamp(lt / d)); look(lerp(-3, 0, p), lerp(7, 4.0, p), lerp(26, 15, p), 0, lerp(3.2, 2.6, p), -1); };
  },
  mirrorPushIn(S) {
    streetBg(S, 6); const ms = streetMirrors(S, ['side', 'flat', 'side']); const m = ms[1]; const T = 0.45;
    post = (lt) => { if (lt > T) { const q = m.world(0); sparkleAt([[q.x - 0.9, q.y + 0.9, q.z], [q.x + 1.0, q.y + 0.6, q.z], [q.x + 0.8, q.y - 1.0, q.z]], lt, 1.1); } if (lt > T && lt < T + 0.4) shockLines(...proj(m.world(0).x, m.world(0).y, m.world(0).z).slice(0, 2), lt, '#a5f3fc'); };
    return (lt, d) => { S.scene.updateMatrixWorld(true); const q = m.world(0); m.setExpr(lt < T ? 'flat' : 'shock'); const s = lt > T ? back(clamp((lt - T) / 0.25)) : 1; m.g.scale.set(1 + (s - 1) * 0.15, s > 1 ? 2 - s * 0.85 : 1, 1); m.g.scale.y = lt > T ? 1 + Math.sin(clamp((lt - T) / 0.3) * Math.PI) * 0.08 : 1;
      ms[0].setExpr(lt > T + 0.3 ? 'shock' : 'side'); ms[2].setExpr(lt > T + 0.35 ? 'shock' : 'side');
      const p = easeOut(clamp(lt / d)); look(lerp(0.4, 0, p), lerp(3.2, q.y, p), lerp(11, 4.4, p), 0, q.y, 0.2, lt > T && lt < T + 0.3 ? 0.04 : 0, lt); };
  },
  mirrorScare(S) {
    streetBg(S, 6); const ms = streetMirrors(S, ['flat', 'neutral', 'flat']); const m = ms[1];
    const c = makeChar({ ...HUMANS[1], expr: 'smile' }); c.g.position.set(1.3, 0, 2.4); c.g.rotation.y = Math.PI * 0.92; S.scene.add(c.g); const T = 0.55;
    post = (lt) => { if (lt > T + 0.1 && lt < T + 0.6) shockLines(...proj(1.3, 3.0, 2.4).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { m.setExpr(lt < T ? 'neutral' : 'smug'); m.head.rotation.z = lt > T ? Math.sin(lt * 10) * 0.05 : 0;
      if (lt < T) { c.armR.rotation.x = -2.8 + Math.sin(lt * 10) * 0.15; c.armR.rotation.z = 0.4; c.head.rotation.y = Math.sin(lt * 4) * 0.15; c.setExpr('smile'); }
      else { const k = clamp((lt - T) / 0.25); c.setExpr('shock'); c.g.position.y = Math.sin(k * Math.PI) * 0.9; c.armL.rotation.z = -lerp(0, 2.4, back(k)); c.armR.rotation.z = lerp(0.4, 2.4, back(k)); c.armR.rotation.x = 0; c.g.rotation.y = lerp(Math.PI * 0.92, Math.PI * 2 - 0.55, ease(clamp((lt - T - 0.15) / 0.35))); c.g.position.x = 1.3 + clamp(lt - T - 0.25) * 0.3; }
      const p = ease(clamp(lt / d)); look(lerp(-3.2, -2.6, p), 3.3, lerp(9.4, 8.6, p), 0.75, 2.7, 1.2, lt > T && lt < T + 0.25 ? 0.05 : 0, lt); };
  },
  witnessShout(S) {
    streetBg(S, 9); const ms = streetMirrors(S, ['side', 'flat', 'side'], { xs: [-2.6, 0, 2.6], z: -0.6 }); const w = makeChar(WITNESS); w.g.position.set(0, 0, 2.0); S.scene.add(w.g);
    const bg = makeChar(HUMANS[5]); bg.g.rotation.y = Math.PI / 2; S.scene.add(bg.g); const T = 0.15;
    post = (lt) => { if (lt > T && lt < T + 0.7) shockLines(W / 2, proj(0, 3.0, 2.0)[1], lt, '#fde047'); };
    return (lt) => { bg.g.position.set(-9 + lt * 3.2, 0, 3.8); bg.walk(lt, 0.6); ms.forEach((m, i) => { m.setExpr(lt > T + 0.3 ? 'shock' : (i === 1 ? 'flat' : 'side')); });
      if (lt < T) { w.setExpr('neutral'); } else { w.setExpr('shock'); w.armL.rotation.z = -1.9 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 1.9 + Math.sin(lt * 12) * 0.2; w.g.position.y = lt < T + 0.2 ? back((lt - T) / 0.2) * 0.2 : Math.max(0, 0.2 - (lt - T - 0.2) * 0.3); w.head.rotation.y = lt > 1.4 ? Math.sin(lt * 5) * 0.25 : 0; }
      look(0.4, 3.2, lerp(9.4, 6.8, easeOut(clamp(lt / 1.2))), 0, 2.95, 2.0, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  gymWide(S) {
    const ms = gymRoom(S, { expr: 'flat' }); const m = ms[1];
    const b = buffGuy(); b.g.position.set(-0.6, 0, -3.6); b.g.rotation.y = Math.PI * 0.85; S.scene.add(b.g); const d1 = dumbbell(), d2 = dumbbell(); d1.position.y = -1.15; d2.position.y = -1.15; b.armL.add(d1); b.armR.add(d2);
    const tr = makeChar({ ...HUMANS[3], sleeves: 'short' }); tr.g.position.set(5.6, 0, -2.2); tr.g.rotation.y = -0.4; S.scene.add(tr.g);
    const lf = buffGuy({ shirt: '#3b82f6', collar: '#2563eb', skin: '#f1c27d', hair: '#d97706' }); lf.g.position.set(-6.3, 0, -3.0); lf.g.rotation.y = 0.5; S.scene.add(lf.g); const bar = box(3.4, 0.12, 0.12, lam('#9ca3af'), false, 0.02); S.scene.add(bar); const pls = [-1, 1].map(s => { const p = box(0.25, 1.0, 1.0, lam('#111827')); S.scene.add(p); return p; });
    return (lt, d) => { const cr = Math.abs(Math.sin(lt * 3.2)); b.armL.rotation.x = -0.3 - cr * 1.7; b.armR.rotation.x = -0.3 - Math.abs(Math.sin(lt * 3.2 + 1.5)) * 1.7; b.head.rotation.y = 0.2; m.setExpr(lt > 1.5 ? 'side' : 'flat');
      tr.walk(lt * 1.6, 0.9); tr.g.position.y += Math.abs(Math.sin(lt * 14)) * 0.05; tr.setExpr('nervous');
      const up = Math.abs(Math.sin(lt * 2.4)); lf.armL.rotation.x = lf.armR.rotation.x = -3.1 + (1 - up) * 1.4; S.scene.updateMatrixWorld(true); const hp = lf.armR.localToWorld(V(0, -1.1, 0)), hp2 = lf.armL.localToWorld(V(0, -1.1, 0)); bar.position.copy(hp).add(hp2).multiplyScalar(0.5); bar.lookAt(hp); bar.rotateY(Math.PI / 2); pls[0].position.copy(hp2).add(hp2.clone().sub(hp).setLength(0.9)); pls[1].position.copy(hp).add(hp.clone().sub(hp2).setLength(0.9)); pls.forEach(p => p.rotation.copy(bar.rotation)); lf.setExpr('angry');
      const p = ease(clamp(lt / d)); const x = lerp(-2.6, 1.6, p); look(x, 4.4, 6.6, x * 0.3 - 0.5, 2.4, -4.0); };
  },
  gymMirror(S) {
    const ms = gymRoom(S, { expr: 'smug' }); const m = ms[1];
    const b = buffGuy(); b.g.position.set(-1.5, 0, -2.4); b.g.rotation.y = Math.PI; S.scene.add(b.g); const d1 = dumbbell(); d1.position.y = -1.15; b.armR.add(d1);
    return (lt, d) => { b.armR.rotation.x = lt < 0.8 ? -0.3 - Math.abs(Math.sin(lt * 3.5)) * 1.8 : lerp(b.armR.rotation.x, -0.2, 0.15); b.armL.rotation.z = -0.9; b.armL.rotation.x = -0.5; b.armL.rotation.y = 0.4;
      m.setExpr(lt < 1.0 ? 'smug' : 'confused'); m.head.position.y = m.faceY + (lt > 1.0 ? -0.15 * ease(clamp((lt - 1.0) / 0.4)) : 0);
      const p = ease(clamp(lt / d)); look(lerp(2.4, 1.9, p), lerp(4.0, 3.7, p), lerp(3.4, 2.0, p), 0.5, 3.1, -6.7); };
  },
  gymReact(S) {
    gymRoom(S, { expr: 'smug' }); const b = buffGuy({ expr: 'neutral' }); b.g.position.set(0, 0, -0.8); b.g.rotation.y = Math.PI; S.scene.add(b.g);
    post = (lt) => { sweat(lt, -0.55, 3.5, -1.35, 0.35); sweat(lt, 0.6, 3.3, -1.35, 0.6); };
    return (lt, d) => { const k = ease(clamp((lt - 0.2) / 0.4)); b.head.rotation.x = 0.55 * k; b.setExpr(lt > 0.3 ? 'shock' : 'neutral'); b.armL.rotation.z = -0.5 * k; b.armR.rotation.z = 0.5 * k;
      b.legL.rotation.z = Math.sin(lt * 26) * 0.08 * k; b.legR.rotation.z = -Math.sin(lt * 26 + 1) * 0.08 * k; b.g.position.y = -Math.abs(Math.sin(lt * 26)) * 0.04 * k;
      const p = ease(clamp(lt / d)); look(0.2, lerp(3.3, 2.6, p), -5.9, 0, lerp(2.9, 1.7, p), -0.8); };
  },
  reporterGym(S) {
    gymRoom(S, { expr: 'smug', allFaces: true }); const r = reporter(0.2, 1.2); S.scene.add(r.g); r.g.rotation.y = 0;
    const sq = buffGuy({ expr: 'nervous' }); sq.g.position.set(-3.0, 0, -3.6); sq.g.rotation.y = 0.3; S.scene.add(sq.g);
    const sq2 = makeChar({ ...HUMANS[0], sleeves: 'short', expr: 'nervous' }); sq2.g.position.set(3.4, 0, -4.0); sq2.g.rotation.y = -0.3; S.scene.add(sq2.g);
    const ball = yogaBall(); S.scene.add(ball); const T = 0.15;
    post = (lt) => { if (lt > T + 0.4 && lt < T + 0.7) shockLines(W / 2, proj(0.2, 3.6, 1.2)[1], lt); };
    return (lt, d) => { [sq, sq2].forEach((c, i) => { const s = Math.abs(Math.sin(lt * 4 + i)); c.legL.rotation.x = c.legR.rotation.x = -s * 1.2; c.g.position.y = -s * 0.55; c.armL.rotation.x = c.armR.rotation.x = -1.5; });
      const bt = lt - T; if (bt < 0.45) { const k = bt / 0.45; ball.position.set(lerp(-4, 0.2, k), 3.4 + Math.sin(k * Math.PI) * 1.2, lerp(0, 1.3, k)); } else { const k = bt - 0.45; ball.position.set(0.2 + k * 3.2, 4.05 + k * 2.5 - k * k * 6, 1.3 + k * 0.4); }
      ball.rotation.z = -lt * 8; r.head.rotation.x = bt > 0.45 && bt < 0.75 ? 0.12 : 0; r.g.position.y = bt > 0.45 && bt < 0.6 ? -0.06 : 0; r.armL.rotation.x = Math.sin(lt * 2) * 0.1;
      const p = ease(clamp(lt / d)); look(lerp(0.9, 0.4, p), 3.3, lerp(7.8, 6.6, p), 0.1, 2.9, 1.0, bt > 0.45 && bt < 0.7 ? 0.04 : 0, lt); };
  },
  squatLine(S) {
    const ms = gymRoom(S, { expr: 'smile', allFaces: true });
    const cs = [-5.4, -2.7, 0, 2.7, 5.4].map((x, i) => { const c = i === 2 ? buffGuy({ expr: 'angry' }) : makeChar({ ...HUMANS[i], sleeves: 'short', expr: 'angry' }); c.g.position.set(x, 0, -2.6); S.scene.add(c.g); return c; });
    post = (lt) => { ms.forEach((m, i) => { const q = m.world(0.6); sparkleAt([[q.x - 1.4, q.y + 0.4, q.z], [q.x + 1.6, q.y, q.z]], lt + i, 0.8); }); };
    return (lt, d) => { cs.forEach((c, i) => { const s = Math.abs(Math.sin(lt * 5)); c.legL.rotation.x = c.legR.rotation.x = -s * 1.3; c.g.position.y = -s * 0.62; c.armL.rotation.x = c.armR.rotation.x = -1.55; c.head.rotation.x = -0.1; });
      ms.forEach(m => m.setExpr('smile'));
      const p = ease(clamp(lt / d)); look(lerp(-3.0, 3.0, p), 3.6, 6.2, lerp(-1.8, 1.8, p), 2.4, -3); };
  },
  barberWide(S) {
    const { m, c, pole } = barberRoom(S, { expr: 'flat' }); const b = makeChar(BARBER); b.g.position.set(1.5, 0, -1.6); b.g.rotation.y = -Math.PI / 2 - 0.3; S.scene.add(b.g); const sc = scissors(); sc.position.set(0, -1.25, 0.2); b.armR.add(sc);
    const r = rng(3); const fl = []; for (let i = 0; i < 10; i++) { const h = box(0.1, 0.05, 0.16, lam('#3b2414'), false, 0); S.scene.add(h); fl.push({ h, ph: r(), x: (r() - .5) * 0.8 }); }
    return (lt, d) => { pole.offset.y = -lt * 0.6; sc.snip(lt); b.armR.rotation.x = -1.6 + Math.sin(lt * 5) * 0.25; b.armL.rotation.x = -1.2; b.head.rotation.x = 0.15; c.head.rotation.x = Math.sin(lt * 1.5) * 0.04;
      fl.forEach(({ h, ph, x }) => { const a = (lt * 0.8 + ph) % 1; h.position.set(x + 0.3, 3.9 - a * 3.6, -1.4); h.rotation.set(a * 6, ph * 5, a * 4); });
      m.setExpr(lt > 1.9 ? 'shock' : 'flat');
      const p = ease(clamp(lt / d)); look(lerp(-3.6, -2.8, p), lerp(4.2, 4.0, p), lerp(5.0, 3.6, p), lerp(0.4, 0.2, p), 3.0, -4.0); };
  },
  barberMirror(S) {
    const { m, c } = barberRoom(S, { expr: 'shock' }); c.g.position.x = -1.0; const b = makeChar(BARBER); b.g.position.set(1.8, 0, -1.5); b.g.rotation.y = Math.PI * 0.85; S.scene.add(b.g);
    return (lt, d) => { m.setExpr(lt < 0.9 ? 'shock' : 'worried'); m.head.rotation.z = Math.sin(lt * 3) * 0.03; c.head.rotation.y = 0.1; b.setExpr('nervous'); b.armR.rotation.x = -1.4;
      const p = ease(clamp(lt / d)); look(lerp(1.1, 0.7, p), lerp(3.9, 3.8, p), lerp(1.6, 0.6, p), 0.05, 3.55, -5.8); };
  },
  customerReact(S) {
    const { m, c } = barberRoom(S, { expr: 'worried' }); const b = makeChar({ ...BARBER, expr: 'nervous' }); b.g.position.set(1.7, 0, -0.6); b.g.rotation.y = Math.PI; S.scene.add(b.g); const sc = scissors(); S.scene.add(sc);
    post = (lt) => sweat(lt, 1.95, 4.0, -1.0, 0.2);
    return (lt, d) => { c.setExpr(lt < 0.25 ? 'neutral' : 'worried'); c.head.rotation.y = Math.sin(lt * 6) * 0.15 * clamp(lt / 0.3); c.spike.rotation.z = 0.15 + Math.sin(lt * 9) * 0.1;
      const k = clamp((lt - 0.35) / 0.5); sc.position.set(2.3, lerp(2.1, 0.2, easeIn(k)), -1.1); sc.rotation.set(k * 5, 0, k * 3); b.armR.rotation.x = k > 0 ? -0.2 : -1.4; b.setExpr(k > 0 ? 'shock' : 'nervous');
      const p = ease(clamp(lt / d)); look(lerp(-0.5, -0.3, p), 3.7, -5.3, 0.2, lerp(3.5, 3.3, p), -1.8); };
  },
  barberHat(S) {
    const { m, c } = barberRoom(S, { expr: 'worried' }); const b = makeChar({ ...BARBER, expr: 'nervous' }); b.g.position.set(-1.5, 0, -1.4); b.g.rotation.y = Math.PI / 2 + 0.5; S.scene.add(b.g);
    const cap = new THREE.Group(); const cb = box(1.16, 0.5, 1.16, lam('#2563eb')); cb.position.y = 0.25; cap.add(cb); const br = box(1.12, 0.1, 0.55, lam('#1d4ed8')); br.position.set(0, 0.05, 0.78); cap.add(br); const lg = box(0.3, 0.3, 0.05, lam('#facc15'), false, 0.02); lg.position.set(0, 0.28, 0.59); cap.add(lg); c.head.add(cap); const T = 0.75;
    post = (lt) => { if (lt > T + 0.2) { const q = m.world(0); sparkleAt([[q.x - 1.2, q.y + 0.8, q.z], [q.x + 1.3, q.y + 0.5, q.z], [q.x + 1.0, q.y - 0.9, q.z]], lt, 1); } };
    return (lt, d) => { const k = clamp((lt - 0.2) / (T - 0.2)); cap.position.y = lt < T ? lerp(2.6, 1.0, easeIn(k)) : 1.0 - Math.sin(clamp((lt - T) / 0.2) * Math.PI) * 0.12; cap.rotation.y = lt < T ? (1 - k) * 2 : 0; c.spike.visible = lt < T;
      b.armL.rotation.x = b.armR.rotation.x = lt < T ? lerp(-2.6, -2.0, k) : -0.3; m.setExpr(lt < T ? 'worried' : 'smile'); c.setExpr(lt < T ? 'worried' : 'smile'); b.setExpr(lt < T ? 'nervous' : 'smile');
      const p = ease(clamp(lt / d)); look(lerp(3.8, 3.2, p), 4.0, lerp(2.6, 1.8, p), -0.2, 3.3, -3.8); };
  },
  witnessHand(S) {
    streetBg(S, 12); const ms = streetMirrors(S, ['smug', 'smug', 'smug'], { xs: [-2.8, 2.8, 5.6], z: -0.4, ry: [0.3, -0.3, -0.4] }); const w = makeChar({ ...WITNESS, expr: 'shock' }); w.g.position.set(0, 0, 1.8); S.scene.add(w.g);
    const p1 = makeChar({ ...HUMANS[4], expr: 'shock' }); p1.g.position.set(-4.6, 0, 1.4); p1.g.rotation.y = 0.6; S.scene.add(p1.g);
    post = (lt) => { if (lt > 0.1 && lt < 0.6) shockLines(W / 2, proj(0, 3.0, 1.8)[1], lt, '#fde047'); };
    return (lt) => { const T = 0.1; w.armL.rotation.z = lt > T && lt < 1.6 ? -1.8 + Math.sin(lt * 9) * 0.2 : -0.2; w.armR.rotation.x = lt > T && lt < 1.6 ? -1.6 : 0; w.setExpr(lt < 1.6 ? 'shock' : 'angry'); w.head.rotation.y = lt > 1.6 ? lerp(0, 0.7, clamp((lt - 1.6) / 0.3)) : Math.sin(lt * 4) * 0.12;
      ms.forEach((m, i) => { m.setExpr(lt > 1.8 ? 'smile' : 'smug'); m.head.rotation.z = Math.sin(lt * 6 + i) * 0.05; }); p1.armL.rotation.x = -1.2; p1.armL.rotation.z = -0.4 + Math.sin(lt * 8) * 0.1; p1.head.rotation.y = 0.3;
      look(0.3, 3.0, lerp(9.4, 6.6, easeOut(clamp(lt / 1.6))), 0, 2.8, 1.8, lt > T && lt < T + 0.35 ? 0.06 : 0, lt); };
  },
  unveilWide(S) {
    const { gm } = hall(S, { mexpr: 'flat' }); const B = billionaire(); onStage(B, -1.2, -6.8, 0.2); S.scene.add(B.g); const N = nanny(); onStage(N, -4.0, -7.6, 0.3); S.scene.add(N.g); const jb = juiceBox(); jb.position.set(0, -1.3, 0.25); N.armR.add(jb); N.armR.rotation.x = -0.6;
    const gs = guests(S, 1.5, 4, { expr: 'smile' });
    const cloth = box(3.6, 4.6, 0.4, lam('#b91c1c')); S.scene.add(cloth); const T = 1.5;
    post = (lt) => { if (lt > T + 0.1) { const q = gm.world(0); sparkleAt([[q.x - 1.6, q.y + 1.6, q.z], [q.x + 1.6, q.y + 1.0, q.z], [q.x - 1.5, q.y - 1.2, q.z], [q.x + 1.4, q.y - 1.6, q.z], [q.x, q.y + 2.3, q.z]], lt, 1.3); } };
    return (lt, d) => { const k = clamp((lt - T) / 0.6); cloth.position.set(1.6 + k * 2.5, 2.6 + easeIn(k) * 8, -7.7 + k * 0.5); cloth.rotation.set(k * 0.8, 0, -k * 1.2);
      B.armR.rotation.x = lt < T ? lerp(0, -2.2, clamp(lt / T)) : lerp(-2.2, -3.0, clamp((lt - T) / 0.3)); B.armR.rotation.z = 0.3; B.armL.rotation.z = lt > T ? -1.2 : -0.1; B.head.rotation.y = 0.2; B.setExpr(lt > T ? 'smile' : 'smug');
      gs.forEach((g, i) => { g.setExpr(lt > T + 0.1 ? 'shock' : 'smile'); g.armL.rotation.x = g.armR.rotation.x = lt > T + 0.1 ? -2.4 + Math.sin(lt * 9 + i) * 0.2 : -0.1; g.g.position.y = lt > T + 0.1 ? Math.abs(Math.sin(lt * 7 + i)) * 0.15 : 0; });
      const p = ease(clamp(lt / d)); look(lerp(-1.0, 0.2, p), lerp(5.6, 4.6, p), lerp(13.5, 9.5, p), 0, lerp(3.5, 3.4, p), -6.0); };
  },
  billionaireLine(S) {
    const { gm } = hall(S, { mexpr: 'flat' }); const B = billionaire(); onStage(B, -0.9, -6.2, 0.55); S.scene.add(B.g); const N = nanny(); onStage(N, -3.4, -7.4, 0.35); S.scene.add(N.g);
    post = (lt) => { const q = gm.world(0); sparkleAt([[q.x - 1.6, q.y + 1.6, q.z], [q.x + 1.6, q.y + 1.0, q.z], [q.x + 1.4, q.y - 1.6, q.z]], lt, 1.0); };
    return (lt, d) => { B.armL.rotation.z = -lerp(0.2, 1.3, back(clamp(lt / 0.5))); B.armR.rotation.z = lerp(0.2, 1.3, back(clamp(lt / 0.5))); B.armL.rotation.x = B.armR.rotation.x = -0.6; B.head.rotation.x = -0.1; B.setExpr('smug'); B.g.rotation.y = 0.55 + Math.sin(lt * 1.5) * 0.08;
      gm.setExpr(lt > 1.4 ? 'side' : 'flat'); N.head.rotation.y = Math.sin(lt * 1.2) * 0.1;
      const p = ease(clamp(lt / d)); look(lerp(-2.4, -1.8, p), lerp(2.6, 3.0, p), lerp(0.2, -1.4, p), lerp(0.0, 0.3, p), 3.6, -7.2); };
  },
  reporterTrack(S) {
    const { gm } = hall(S, { mexpr: 'flat' }); const B = billionaire(); onStage(B, -1.0, -6.6, 0.3); S.scene.add(B.g); const r = reporter(0, 0, Math.PI); S.scene.add(r.g); const gs = guests(S, -1.5, 3, { sp: 2.6, dx: -5.5, off: 2 });
    return (lt, d) => { const x = lerp(-3.0, -0.6, ease(clamp(lt / d))); r.g.position.set(x, 0, 0.8); r.walk(lt, 0.5); r.armR.rotation.x = -2.0; r.armL.rotation.x = 0; r.g.rotation.y = Math.PI - 0.3;
      B.armR.rotation.x = -2.8 + Math.sin(lt * 4) * 0.2; B.armR.rotation.z = 0.2; B.setExpr('smile'); gm.setExpr('flat'); gs.forEach((g, i) => { g.armL.rotation.x = -1.8 + Math.sin(lt * 8 + i) * 0.2; g.armR.rotation.x = -1.8 + Math.cos(lt * 8 + i) * 0.2; });
      look(x + 3.0, 3.2, 5.6, x - 0.4, 3.0, -2.5); };
  },
  reporterCam(S) {
    const { gm } = hall(S, { mexpr: 'flat' }); const B = billionaire(); onStage(B, -1.0, -6.6, 0.3); S.scene.add(B.g); const N = nanny(); onStage(N, -3.6, -7.4, 0.35); S.scene.add(N.g); const r = reporter(0, 1.6, Math.PI * 0.85); S.scene.add(r.g);
    return (lt, d) => { const k = easeOut(clamp(lt / 0.45)); r.g.rotation.y = lerp(Math.PI * 0.85, 0, k); r.armR.rotation.x = lerp(-2.0, -1.3, k); r.armL.rotation.x = Math.sin(lt * 1.6) * 0.08; r.head.rotation.y = Math.sin(lt * 0.9) * 0.05;
      B.armL.rotation.z = -1.0 - Math.sin(lt * 2) * 0.2; B.armR.rotation.z = 1.0 + Math.sin(lt * 2) * 0.2; B.setExpr('smug'); gm.setExpr('flat');
      const z = lerp(10.0, 6.0, ease(clamp((lt - 0.3) / (d - 0.3)))); look(0.2, 3.2, z, 0, 3.0, 1.6); };
  },
  mirrorSide(S) {
    const { gm } = hall(S, { mexpr: 'flat' }); const B = billionaire(); onStage(B, -0.6, -5.4, Math.PI * 0.82); S.scene.add(B.g);
    post = () => vignette(0.35);
    return (lt, d) => { gm.setExpr(lt < 0.9 ? 'flat' : 'side'); gm.head.position.x = lt > 0.9 ? lerp(0, 0.18, ease(clamp((lt - 0.9) / 0.5))) : 0; B.armL.rotation.z = -1.2; B.armR.rotation.z = 1.2; B.armL.rotation.x = B.armR.rotation.x = -0.5; B.g.position.y = 0.78 + Math.sin(lt * 4) * 0.03;
      const p = ease(clamp(lt / d)); look(lerp(0.6, 1.2, p), lerp(3.9, 3.7, p), lerp(-1.8, -3.2, p), 1.6, 3.6, -8.0); };
  },
  nannyReveal(S) {
    hall(S, { mNoFace: true }); const N = nanny({ expr: 'flat' }); onStage(N, -3.6, -7.4, 0.25); S.scene.add(N.g); const jb = juiceBox(); jb.position.set(0, -1.3, 0.25); N.armR.add(jb); N.armR.rotation.x = -0.9;
    const bib = labelBox(0.8, 0.7, 0.05, ['★'], '#ffffff', '#38bdf8', 140); bib.position.set(0, -1.3, 0.3); N.armL.add(bib); N.armL.rotation.x = -0.9;
    const B = billionaire({ expr: 'confused' }); onStage(B, -1.2, -6.4, -0.7); S.scene.add(B.g);
    post = (lt) => { vignette(0.5); const q = proj(-3.6, 3.4, -7.4); ctx.save(); const g = ctx.createRadialGradient(q[0], q[1], 40, q[0], q[1], 520); g.addColorStop(0, 'rgba(255,240,180,0.28)'); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); };
    return (lt, d) => { N.head.rotation.y = lt > 1.4 ? lerp(0, 0.3, clamp((lt - 1.4) / 0.4)) : 0; N.armR.rotation.x = -0.9 + Math.sin(lt * 2) * 0.05; B.head.rotation.y = -0.3; B.head.rotation.z = Math.sin(lt * 2) * 0.05; B.armR.rotation.z = 0.5; B.armR.rotation.x = -1.0;
      const p = ease(clamp(lt / d)); look(lerp(-1.4, -2.4, p), 3.6, lerp(0.4, -2.2, p), lerp(-2.6, -3.1, p), 3.3, -7.4); };
  },
  goldLine(S) {
    const { gm } = hall(S, { mexpr: 'flat' });
    post = (lt) => { vignette(0.45); const q = gm.world(0); sparkleAt([[q.x - 1.6, q.y + 1.7, q.z], [q.x + 1.6, q.y - 1.7, q.z]], lt * 0.5, 0.8); };
    return (lt, d) => { gm.setExpr('flat'); gm.head.rotation.z = 0; const p = ease(clamp(lt / d)); look(lerp(1.7, 1.6, p), 3.65, lerp(-3.6, -4.4, p), 1.6, 3.62, -8.0); };
  },
  holdReact(S) {
    hall(S, { mexpr: 'flat' }); const B = billionaire({ expr: 'flat' }); onStage(B, -0.9, -6.0, 0.2); S.scene.add(B.g); const N = nanny({ expr: 'smug', spk: null }); onStage(N, -3.4, -7.2, 0.4); S.scene.add(N.g);
    post = (lt) => { vignette(0.35); sweat(lt, -0.4, 4.4, -5.4, 1.0); };
    return (lt, d) => { N.head.rotation.x = lt > 1.2 ? Math.abs(Math.sin((lt - 1.2) * 5)) * 0.12 : 0; const p = clamp(lt / d); look(lerp(-0.9, -1.0, p), 3.85, lerp(-2.0, -2.25, p), -0.9, 3.55, -6.0); };
  },
  nannyInvoice(S) {
    const { gm } = hall(S, { mexpr: 'flat' }); const N = nanny({ expr: 'smug' }); onStage(N, -0.7, -6.3, 0.85); S.scene.add(N.g); const inv = invoice(0.9); S.scene.add(inv);
    const B = billionaire({ expr: 'worried' }); onStage(B, -3.0, -6.6, 0.5); S.scene.add(B.g);
    return (lt, d) => { const k = clamp((lt - 0.6) / 1.2); N.armR.rotation.x = lerp(-0.3, -1.5, back(clamp(lt / 0.5))); N.armL.rotation.x = -1.3; N.setExpr(lt > 1.8 ? 'smile' : 'smug'); S.scene.updateMatrixWorld(true);
      const hp = N.armR.localToWorld(V(0, -1.1, 0.2)); inv.position.copy(hp); inv.position.y += 0.1; inv.rotation.y = 0.85; inv.setLen(lerp(0.15, Math.min(4.5, hp.y - 0.85), easeOut(k)) + Math.sin(lt * 6) * 0.03 * k);
      gm.setExpr(lt > 1.0 ? 'shock' : 'flat'); B.head.rotation.x = lt > 1.0 ? 0.3 : 0;
      const p = ease(clamp(lt / d)); look(lerp(3.2, 2.6, p), lerp(3.6, 3.3, p), lerp(0.4, -0.8, p), 0.2, 2.6, -6.8); };
  },
  mirrorRead(S) {
    const { gm } = hall(S, { mexpr: 'shock' }); const inv = invoice(1.0); S.scene.add(inv); inv.position.set(0.55, 6.0, -7.3); inv.rotation.z = 0.12;
    post = () => vignette(0.3);
    return (lt, d) => { inv.setLen(4.5); inv.position.y = 4.4 + lt * 1.6; gm.setExpr(lt < 0.5 ? 'shock' : 'nervous'); gm.head.rotation.x = Math.sin(lt * 5) * 0.04; gm.head.position.y = gm.faceY;
      const p = ease(clamp(lt / d)); look(lerp(2.6, 2.4, p), 3.4, lerp(-3.2, -3.6, p), 1.6, 3.4, -8.0); };
  },
  juiceBox(S) {
    hall(S, { mexpr: 'flat' }); const B = billionaire({ expr: 'worried', bib: true }); onStage(B, -0.8, -6.0, 0.15); S.scene.add(B.g); const jb = juiceBox(); jb.scale.setScalar(1.3); jb.position.set(0, -1.3, 0.3); B.armR.add(jb); B.armR.rotation.x = -1.4; B.armL.rotation.x = -1.4; B.armR.rotation.z = 0.3; B.armL.rotation.z = -0.3;
    post = (lt) => sparkleAt([[-0.2, 4.0, -5.3], [-1.5, 3.4, -5.3]], lt, 0.7);
    return (lt, d) => { B.head.rotation.z = Math.sin(lt * 2.5) * 0.08; B.head.rotation.x = 0.1; B.g.rotation.y = 0.15 + Math.sin(lt * 1.6) * 0.06; B.armR.rotation.x = -1.4 + Math.sin(lt * 3) * 0.05; B.setExpr(lt > 1.9 ? 'smile' : 'worried');
      const p = ease(clamp(lt / d)); look(lerp(-0.3, -0.6, p), lerp(3.4, 3.5, p), lerp(0.2, -1.4, p), -0.8, 3.0, -6.0); };
  },
  reporterLower(S) {
    const { gm } = hall(S, { mexpr: 'smug' }); const r = reporter(0, 1.4); S.scene.add(r.g);
    const B = billionaire({ expr: 'smile', bib: true, spk: null }); onStage(B, -2.0, -6.4, 0.3); S.scene.add(B.g); const jb = juiceBox(); jb.position.set(0, -1.3, 0.3); B.armR.add(jb); B.armR.rotation.x = -1.9;
    const N = nanny({ expr: 'smile', spk: null }); onStage(N, -4.4, -7.2, 0.4); S.scene.add(N.g);
    const inv = invoice(0.8); inv.position.set(3.0, 4.5, -7.9); inv.setLen(3.6); inv.rotation.z = 0.05; S.scene.add(inv);
    return (lt, d) => { const T = 0.6; const k = easeOut(clamp((lt - T) / 1.0)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 1.8 ? 0.08 : 0;
      B.head.rotation.z = Math.sin(lt * 3) * 0.05; N.armR.rotation.x = -0.3 - Math.abs(Math.sin(lt * 2)) * 0.2;
      look(0.2, 3.2, lerp(9.0, 7.4, ease(clamp(lt / d))), 0, lerp(2.95, 2.8, k), 0.6); };
  },
  endCardShot,
};

const PLAN = [
  ['townWide', 0], ['mirrorPushIn', 1.9], ['mirrorScare', 3.2], ['witnessShout', 5.0],
  ['gymWide', 7.3], ['gymMirror', 9.8], ['gymReact', 12.4], ['reporterGym', 13.8], ['squatLine', 16.2],
  ['barberWide', 17.6], ['barberMirror', 20.3], ['customerReact', 22.4], ['barberHat', 23.6], ['witnessHand', 25.5],
  ['unveilWide', 28.6], ['billionaireLine', 31.8], ['reporterTrack', 34.0], ['reporterCam', 35.4],
  ['mirrorSide', 39.4], ['nannyReveal', 41.4], ['goldLine', 43.8], ['holdReact', 47.2],
  ['nannyInvoice', 49.4], ['mirrorRead', 52.0], ['juiceBox', 53.1], ['reporterLower', 55.3],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['MIRRORS', 'TALKING', 'NOBODY', 'WHY', 'LORE', 'BROKEN', 'GYM', 'HONEST', 'LEGS', 'NORMAL', 'BARBER', 'NOTES', 'HAT', 'HAND', 'BILLIONAIRE', 'GOLD', 'RICHEST', 'EXPLANATION', 'NANNY', 'GROWN', 'MAN', 'BABYSITTING', 'BILL', 'JUICE', 'BOX']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], g: ['GYM MIRROR', '#7dd3fc'], h: ['BARBER MIRROR', '#f9a8d4'], b: ['BILLIONAIRE', '#fde047'], x: ['GOLD MIRROR', '#facc15'], y: ['NANNY', '#a5b4fc'] };
