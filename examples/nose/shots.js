// ---------- props ----------
function debris(S, origin, dir, n = 18, col = '#e5e7eb', spread = 1, size = 0.3) {
  const r = rng(n * 7 + Math.round(origin.x * 13)); const ps = [];
  for (let i = 0; i < n; i++) {
    const s = size * (0.5 + r()); const b = box(s, s, s, lam(Array.isArray(col) ? col[i % col.length] : col), false, 0.03); b.visible = false; S.scene.add(b);
    ps.push({ b, v: new THREE.Vector3(dir.x * (2 + r() * 4) + (r() - .5) * 5 * spread, dir.y * (2 + r() * 4) + 2 + r() * 4, dir.z * (2 + r() * 4) + (r() - .5) * 5 * spread), rx: r() * 10, ry: r() * 10 });
  }
  return (t) => ps.forEach(p => { if (t < 0) { p.b.visible = false; return; } p.b.visible = true; p.b.position.set(origin.x + p.v.x * t, Math.max(0.15, origin.y + p.v.y * t - 9.8 * t * t / 2), origin.z + p.v.z * t); p.b.rotation.set(p.rx * t, p.ry * t, 0); });
}
function car(col = '#dc2626') {
  const g = new THREE.Group(); const m = lam(col);
  const body = box(4.6, 1.1, 2.2, m); body.position.y = 1.0; g.add(body);
  const cab = box(2.6, 1.0, 2.0, lam('#a5d8ff')); cab.position.set(-0.2, 2.0, 0); g.add(cab);
  const roof = box(2.7, 0.15, 2.1, m); roof.position.set(-0.2, 2.55, 0); g.add(roof);
  [[-1.5, 1.1], [-1.5, -1.1], [1.5, 1.1], [1.5, -1.1]].forEach(([x, z]) => { const w = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.4, 16), lam('#1f1f24'), 0.04); w.rotation.x = Math.PI / 2; w.position.set(x, 0.5, z); g.add(w); const hub = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.42, 12), lam('#d1d5db'), 0); hub.rotation.x = Math.PI / 2; hub.position.set(x, 0.5, z); g.add(hub); });
  [-1, 1].forEach(s => { const l = box(0.1, 0.25, 0.5, lam('#fef08a', { emissive: 0x665500 }), false, 0.02); l.position.set(2.32, 1.15, 0.7 * s); g.add(l); });
  return g;
}
function desk(x, z) {
  const g = new THREE.Group(); const top = box(2.2, 0.15, 1.4, lam('#c08a52')); top.position.y = 1.5; g.add(top);
  [[-1, -0.6], [1, -0.6], [-1, 0.6], [1, 0.6]].forEach(([a, b]) => { const l = box(0.12, 1.5, 0.12, lam('#6b7280'), false, 0.03); l.position.set(a, 0.75, b); g.add(l); });
  const bk = box(0.8, 0.6, 0.1, lam('#2563eb'), false, 0.03); bk.position.set(0.4, 1.62, 0); bk.rotation.x = -Math.PI / 2; g.add(bk);
  g.position.set(x, 0, z); return g;
}
function mirrorTex(cracked) {
  return canvasTex(256, 512, (g) => {
    const gr = g.createLinearGradient(0, 0, 256, 512); gr.addColorStop(0, '#dff4ff'); gr.addColorStop(1, '#9cc9e6'); g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
    g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.moveTo(30, 300); g.lineTo(150, 60); g.lineTo(190, 60); g.lineTo(70, 300); g.fill();
    if (cracked) { const r = rng(5); g.strokeStyle = '#1e293b'; g.lineWidth = 5; for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo(128, 200); let x = 128, y = 200; const a = r() * Math.PI * 2; for (let k = 0; k < 4; k++) { x += Math.cos(a + (r() - .5)) * 60; y += Math.sin(a + (r() - .5)) * 60; g.lineTo(x, y); } g.stroke(); } g.beginPath(); g.arc(128, 200, 30, 0, 7); g.stroke(); }
  });
}
function mirror(w = 3, h = 5) {
  const g = new THREE.Group(); const frame = box(w + 0.3, h + 0.3, 0.2, lam('#334155')); g.add(frame);
  const okM = new THREE.MeshBasicMaterial({ map: mirrorTex(false) }), crM = new THREE.MeshBasicMaterial({ map: mirrorTex(true) });
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(w, h), okM); glass.position.z = 0.12; g.add(glass);
  g.crack = (c) => { glass.material = c ? crM : okM; }; return g;
}
function dumbbell() { const g = new THREE.Group(); const bar = box(1.2, 0.12, 0.12, lam('#9ca3af'), true, 0.03); g.add(bar); [-1, 1].forEach(s => { const w = box(0.3, 0.6, 0.6, lam('#1f2937'), true, 0.04); w.position.x = 0.55 * s; g.add(w); }); return g; }
function table(x, z) {
  const g = new THREE.Group(); const cloth = box(3.2, 0.9, 2.2, lam('#b91c1c')); cloth.position.y = 1.35; g.add(cloth);
  const top = box(3.3, 0.1, 2.3, lam('#fef2f2'), false, 0.03); top.position.y = 1.85; g.add(top);
  const candle = box(0.18, 0.6, 0.18, lam('#fffbeb'), false, 0.03); candle.position.set(0, 2.2, 0); g.add(candle);
  const flame = box(0.14, 0.22, 0.14, new THREE.MeshBasicMaterial({ color: 0xffb020 }), false, 0); flame.position.set(0, 2.62, 0); g.add(flame);
  const fl = new THREE.PointLight(0xffaa55, 12, 8, 1.6); fl.position.set(0, 2.9, 0); g.add(fl);
  [-1, 1].forEach(s => { const p = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 20), lam('#ffffff'), 0.03); p.position.set(0, 1.93, 0.65 * s); g.add(p); const gl = box(0.15, 0.4, 0.15, lam('#e0f2fe'), false, 0.02); gl.position.set(0.9, 2.1, 0.55 * s); g.add(gl); });
  g.position.set(x, 0, z); g.flame = flame; return g;
}
function chair(x, z, ry) { const g = new THREE.Group(); const s = box(1.2, 0.15, 1.2, lam('#7c2d12')); s.position.y = 1.0; g.add(s); const b = box(1.2, 1.4, 0.15, lam('#7c2d12')); b.position.set(0, 1.7, -0.55); g.add(b); [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].forEach(([a, c]) => { const l = box(0.12, 1.0, 0.12, lam('#7c2d12'), false, 0.03); l.position.set(a, 0.5, c); g.add(l); }); g.position.set(x, 0, z); g.rotation.y = ry; return g; }
function dog() {
  const g = new THREE.Group(); const fur = lam('#c2803a'), dark = lam('#6b3e1e');
  const body = box(1.0, 0.8, 1.6, fur); body.position.y = 0.9; g.add(body);
  [[-0.32, 0.55], [0.32, 0.55], [-0.32, -0.55], [0.32, -0.55]].forEach(([x, z]) => { const l = box(0.25, 0.6, 0.25, fur, false, 0.03); l.position.set(x, 0.3, z); g.add(l); });
  const head = new THREE.Group(); head.position.set(0, 1.5, 0.85); g.add(head);
  const face = new THREE.MeshToonMaterial({ gradientMap: grad, map: canvasTex(256, 256, (c) => { c.fillStyle = '#c2803a'; c.fillRect(0, 0, 256, 256); [[80, 110], [176, 110]].forEach(([x, y]) => { c.fillStyle = '#111'; c.beginPath(); c.arc(x, y, 30, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 10, y - 10, 10, 0, 7); c.fill(); c.beginPath(); c.arc(x - 8, y + 10, 5, 0, 7); c.fill(); }); c.fillStyle = '#f0c28a'; c.fillRect(70, 160, 116, 90); c.fillStyle = '#111'; c.beginPath(); c.ellipse(128, 175, 26, 18, 0, 0, 7); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 7; c.beginPath(); c.arc(110, 210, 18, 0.2, Math.PI - 0.2); c.arc(146, 210, 18, 0.2, Math.PI - 0.2); c.stroke(); }) });
  const hm = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.85, 0.8), [fur, fur, fur, fur, face, fur]); addOutline(hm, 0.05); head.add(hm);
  [-1, 1].forEach(s => { const e = box(0.22, 0.6, 0.3, dark, false, 0.03); e.position.set(0.5 * s, 0.05, -0.05); e.rotation.z = 0.25 * s; head.add(e); });
  const tail = box(0.15, 0.6, 0.15, fur, false, 0.03); tail.position.set(0, 1.35, -0.85); tail.rotation.x = -0.6; g.add(tail);
  const paper = box(0.5, 0.06, 0.4, lam('#ffffff'), false, 0.02); paper.position.set(0.1, -0.38, 0.38); paper.rotation.z = 0.3; head.add(paper);
  g.head = head; g.tail = tail; return g;
}
function stars(S, n = 1200, R = 900) {
  const pts = []; const r = rng(3);
  for (let i = 0; i < n; i++) { const th = r() * Math.PI * 2, ph = Math.acos(2 * r() - 1); pts.push(Math.cos(th) * Math.sin(ph) * R, Math.cos(ph) * R, Math.sin(th) * Math.sin(ph) * R); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  S.scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2.4, sizeAttenuation: false, fog: false })));
}
function bigNose(skin, w = 0.2, h = 0.24) { const n = makeNose(lam(skin), w, h); return n; }
function crackOverlay(cx, cy, k) {
  const r = rng(11); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 6; ctx.shadowColor = '#000'; ctx.shadowBlur = 6;
  for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(cx, cy); let x = cx, y = cy; const a = r() * Math.PI * 2; for (let s = 0; s < 6 * k; s++) { x += Math.cos(a + (r() - .5) * 0.8) * 70; y += Math.sin(a + (r() - .5) * 0.8) * 70; ctx.lineTo(x, y); } ctx.stroke(); }
  for (let ring = 1; ring <= 3; ring++) { ctx.beginPath(); for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 2; const rr = ring * 70 * k * (0.8 + r() * 0.4); i ? ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : ctx.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } ctx.stroke(); }
  ctx.restore();
}

// ---------- cast ----------
const HUSB = { shirt: '#f8fafc', jacket: '#1e3a8a', tie: '#dc2626', pants: '#1e293b', hair: '#3b2414', expr: 'nervous' };
const WIFE = { shirt: '#14b8a6', dress: '#14b8a6', pants: '#e8b48a', hair: '#7c2d12', long: true, lashes: true, expr: 'flat', skin: '#e8b48a', collar: '#14b8a6' };
const SALES = { shirt: '#fde047', jacket: '#7c3aed', tie: '#16a34a', pants: '#7c3aed', hair: '#111', quiff: true, expr: 'smile', skin: '#d9a77a' };
const INFL = { shirt: '#f472b6', pants: '#f9a8d4', hair: '#fde68a', long: true, lashes: true, expr: 'smile', bow: '#ec4899', collar: '#f472b6' };
const STUD = { shirt: '#22c55e', pants: '#1e40af', hair: '#111', expr: 'smile', skin: '#8d5a3b', collar: '#16a34a' };
const PROF = { shirt: '#e5e7eb', jacket: '#78350f', tie: '#1e3a8a', pants: '#57534e', hair: '#d4d4d8', acc: 'glasses', expr: 'flat' };
const TRAIN = { shirt: '#ef4444', sleeves: 'short', pants: '#111827', bald: true, expr: 'smug', skin: '#c68a5a', collar: '#ef4444', logo: '#fde047' };
const SCI = { shirt: '#f8fafc', coat: '#f8fafc', pants: '#334155', acc: 'glasses', expr: 'neutral' };
const BF = { shirt: '#f8fafc', jacket: '#111827', tie: '#be123c', pants: '#111827', hair: '#a16207', quiff: true, expr: 'smile' };
const GF = { shirt: '#be123c', dress: '#be123c', pants: '#f2c9a0', hair: '#1c1917', long: true, lashes: true, expr: 'neutral', collar: '#be123c' };
const OTHER = { shirt: '#f59e0b', dress: '#f59e0b', pants: '#c68a5a', hair: '#fde68a', long: true, lashes: true, expr: 'smile', skin: '#c68a5a', collar: '#f59e0b' };
const ASTRO = { shirt: '#f1f5f9', pants: '#f1f5f9', hair: '#111', expr: 'shock', logo: '#2563eb', collar: '#cbd5e1', shoes: '#94a3b8' };
const growNose = (c, from, to, t0, dur, t) => c.nose.setLen(lerp(from, to, easeOut(clamp((t - t0) / dur))));

function kitchen(S) {
  room(S, 14, 12, 6.5, '#fde68a', '#b45309');
  const counter = box(6, 1.8, 1.6, lam('#f8fafc')); counter.position.set(-3, 0.9, -5); S.scene.add(counter);
  const top = box(6.1, 0.15, 1.7, lam('#475569'), false, 0.03); top.position.set(-3, 1.85, -5); S.scene.add(top);
  for (let i = 0; i < 3; i++) { const cab = box(1.8, 1.6, 0.9, lam('#60a5fa')); cab.position.set(-5 + i * 2, 4.4, -5.5); S.scene.add(cab); }
  const clock = mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.12, 24), lam('#ffffff'), 0.05); clock.rotation.x = Math.PI / 2; clock.position.set(3, 4.6, -5.85); S.scene.add(clock);
  const clockFace = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map: canvasTex(128, 128, g => { g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 8; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 22); g.moveTo(64, 64); g.lineTo(92, 80); g.stroke(); g.fillStyle = '#111'; g.font = '900 20px Cap'; g.textAlign = 'center'; g.fillText('3 AM', 64, 110); }), transparent: true }));
  clockFace.position.set(3, 4.6, -5.78); S.scene.add(clockFace);
}

const SHOTS = {
  kitchenWide(S) {
    kitchen(S);
    const h = makeChar({ ...HUSB, expr: 'nervous' }); h.g.position.set(-1.5, 0, 1.5); h.g.rotation.y = 0.9; S.scene.add(h.g);
    const w = makeChar(WIFE); w.g.position.set(2.2, 0, 0.5); w.g.rotation.y = -1.2; S.scene.add(w.g);
    w.armL.rotation.x = w.armR.rotation.x = -1.3; w.armL.rotation.z = 0.7; w.armR.rotation.z = -0.7;
    const bag = box(0.9, 0.7, 0.25, lam('#78350f')); bag.position.set(0, -1.35, 0.1); h.armL.add(bag);
    return (lt, d) => { const p = ease(lt / d); h.armR.rotation.x = -0.6 + Math.sin(lt * 6) * 0.2; h.head.rotation.y = Math.sin(lt * 3) * 0.1; look(0.2, 3.8, 11.5 - p * 1.2, 0.2, 2.8, 0.8); };
  },
  noseThroughWall(S) {
    S.scene.background = new THREE.Color('#fde68a');
    room(S, 14, 12, 6.5, '#fde68a', '#b45309');
    const wall = box(0.5, 6.5, 12, lam('#fcd34d'), true, 0.05); wall.position.set(3.2, 3.25, 0); S.scene.add(wall);
    const frame = box(0.6, 2.2, 1.6, lam('#ffffff')); frame.position.set(3.2, 4.2, -3); S.scene.add(frame);
    const h = makeChar({ ...HUSB }); h.g.position.set(1.4, 0, 0); h.g.rotation.y = Math.PI / 2; S.scene.add(h.g);
    const db = debris(S, new THREE.Vector3(3.0, 2.95, 0), new THREE.Vector3(-1, 0, 0), 22, ['#fcd34d', '#fde68a', '#d4d4d8']);
    return (lt) => {
      const g0 = 0.55; growNose(h, 0.2, 2.6, g0, 0.25, lt);
      if (lt > g0) h.setExpr('shock'); db(lt - g0 - 0.1);
      const sh = lt > g0 && lt < g0 + 0.4 ? 0.12 : 0;
      look(0.4, 3.2, 7.5, 1.9, 3.0, 0, sh, lt);
    };
  },
  outsideWall(S) {
    const hs = makeHouse({ wall: '#fcd34d', roof: '#264653', floors: 2 }); hs.g.position.set(0, 0, -3); S.scene.add(hs.g);
    town(S, { rows: [[-3, 3]], minF: 1, maxF: 2, seed: 4, skip: x => Math.abs(x) < 6 });
    const n = bigNose('#f2c9a0'); n.position.set(1.0, 2.95, -0.55); S.scene.add(n);
    const db = debris(S, new THREE.Vector3(1.0, 2.95, -0.4), new THREE.Vector3(0, 0, 1), 20, ['#fcd34d', '#f59e0b']);
    const nb = makeChar({ shirt: '#a3e635', pants: '#365314', cap: '#ea580c', expr: 'neutral' }); nb.g.position.set(-2.5, 0, 7); nb.g.rotation.y = 2.6; S.scene.add(nb.g);
    const hoseCan = box(0.6, 0.5, 0.9, lam('#16a34a')); hoseCan.position.set(0, -1.25, 0.3); nb.armR.add(hoseCan); nb.armR.rotation.x = -0.8;
    return (lt) => {
      const L = lerp(0.1, 1.15, easeOut(clamp((lt - 0.2) / 0.3))); n.setLen(L);
      db(lt - 0.2); if (lt > 0.6) { nb.setExpr('shock'); nb.g.rotation.y = lerp(2.6, Math.PI * 0.95, clamp((lt - 0.6) / 0.3)); }
      look(4.5, 3.4, 12 - lt * 0.6, 0, 2.8, -0.5, lt > 0.2 && lt < 0.5 ? 0.08 : 0, lt);
    };
  },
  wifeFlat(S) {
    kitchen(S);
    const w = makeChar(WIFE); w.g.position.set(0, 0, 0); S.scene.add(w.g);
    w.armL.rotation.x = w.armR.rotation.x = -1.3; w.armL.rotation.z = 0.7; w.armR.rotation.z = -0.7;
    return (lt) => { w.legR.rotation.x = Math.max(0, Math.sin(lt * 10)) * -0.2; w.head.rotation.z = 0.08; look(0.2, 3.3, 6.0 - lt * 0.2, 0, 2.9, 0); };
  },
  measure(S) {
    S.scene.background = new THREE.Color('#fef3c7');
    room(S, 14, 12, 6.5, '#fef3c7', '#b45309');
    const h = makeChar({ ...HUSB, expr: 'worried' }); h.g.rotation.y = Math.PI / 2; h.g.position.set(-1.5, 0, 0); S.scene.add(h.g); h.nose.setLen(1.0);
    const tape = box(1.0, 0.08, 0.3, lam('#facc15'), false, 0.03); tape.position.set(-0.45 + 0.5 - 0.48, 2.75, 0.4); S.scene.add(tape);
    post = (lt) => { const s = lt < 0.2 ? back(lt / 0.2) : 1; bigText('1.00 METRE', 560, 120, '#facc15', s, -0.03); bigText('EXACTLY.', 700, 70, '#fff', s); };
    return (lt) => look(-0.9, 3.1, 5.2 - lt * 0.2, -0.6, 3.0, 0);
  },
  carLot(S) {
    const show = makeHouse({ wall: '#e5e7eb', roof: '#dc2626', floors: 1 }); show.g.position.set(-3, 0, -8); show.g.scale.set(2.4, 1.3, 1); S.scene.add(show.g);
    const sign = labelBox(7, 1.4, 0.3, ['HONEST AL\'S CARS'], '#dc2626', '#fff', 72); sign.position.set(-3, 4.6, -5.3); S.scene.add(sign);
    const cars = [car('#dc2626'), car('#2563eb'), car('#16a34a')]; cars.forEach((c, i) => { c.position.set(-6 + i * 5.5, 0, 1); c.rotation.y = 0.5; S.scene.add(c); });
    const s = makeChar(SALES); s.g.position.set(3.0, 0, 4.5); s.g.rotation.y = -0.5; S.scene.add(s.g); s.nose.setLen(0.9);
    const flags = []; for (let i = 0; i < 6; i++) { const f = box(0.5, 0.4, 0.05, lam(['#ef4444', '#facc15', '#3b82f6'][i % 3]), false, 0.02); f.position.set(-8 + i * 3, 6.2, -2); S.scene.add(f); flags.push(f); }
    return (lt) => {
      s.armR.rotation.x = -2.2; s.armR.rotation.z = Math.sin(lt * 10) * 0.2 + 0.3; s.armL.rotation.x = -0.4;
      growNose(s, 0.9, 4.2, 1.25, 0.25, lt); if (lt > 1.25) s.setExpr('shock');
      flags.forEach((f, i) => f.rotation.y = Math.sin(lt * 6 + i) * 0.4);
      look(5.5, 3.6, 13, 0.5, 2.8, 2, lt > 1.25 && lt < 1.5 ? 0.06 : 0, lt);
    };
  },
  salesDoor(S) {
    const wall = box(16, 7, 0.5, lam('#e5e7eb')); wall.position.set(0, 3.5, -2); S.scene.add(wall);
    const door = box(2.4, 3.2, 0.3, lam('#a5d8ff')); door.position.set(0, 1.6, -1.7); S.scene.add(door);
    const sg = labelBox(3.4, 0.8, 0.2, ['ENTRANCE'], '#111827', '#facc15', 70); sg.position.set(0, 3.8, -1.6); S.scene.add(sg);
    const s = makeChar({ ...SALES, expr: 'worried' }); s.g.position.set(0.4, 0, 4.2); s.g.rotation.y = Math.PI; S.scene.add(s.g); s.nose.setLen(4.2);
    return (lt) => {
      const bump = lt < 0.5 ? lt / 0.5 : 1 - Math.min(1, (lt - 0.5) * 3) * 0.15; s.g.position.z = lerp(5.2, 4.0, bump);
      s.walk(lt, lt < 0.5 ? 0.5 : 0); s.g.rotation.y = Math.PI + (lt > 0.7 ? Math.sin(lt * 8) * 0.25 : 0);
      if (lt > 0.5) s.setExpr('angry');
      look(5, 4.2, 9.5, 0, 2.6, 0.5, lt > 0.5 && lt < 0.7 ? 0.06 : 0, lt);
    };
  },
  influencer(S) {
    room(S, 12, 10, 6, '#fbcfe8', '#f9a8d4');
    const ring = mesh(new THREE.TorusGeometry(1.2, 0.12, 8, 32), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0); ring.position.set(-2.5, 3.5, -3); S.scene.add(ring);
    const c = makeChar(INFL); S.scene.add(c.g);
    c.armR.rotation.x = -1.5; c.armR.rotation.z = 0.25;
    post = (lt) => {
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.font = '900 40px Cap'; ctx.textAlign = 'left'; ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.roundRect(40, 80, 150, 60, 12); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText('● LIVE', 58, 122); ctx.fillStyle = '#fff'; ctx.font = '900 34px Cap'; ctx.fillText('👁 2.4M', 220, 122); ctx.restore();
      if (lt > 1.42) { crackOverlay(540, 1010, clamp((lt - 1.42) / 0.15)); ctx.fillStyle = `rgba(0,0,0,${0.2 * clamp((lt - 1.42) / 0.3)})`; ctx.fillRect(0, 0, W, H); }
      ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 36; ctx.strokeRect(0, 0, W, H); ctx.restore();
    };
    return (lt) => {
      growNose(c, 0.2, 1.8, 1.3, 0.12, lt);
      if (lt > 1.3) c.setExpr('shock');
      c.head.rotation.z = lt < 1.3 ? Math.sin(lt * 4) * 0.08 : 0;
      look(0.05, 3.05, 2.75, 0, 2.95, 0, lt > 1.42 && lt < 1.8 ? 0.05 : 0, lt);
    };
  },
  billboard(S) {
    town(S, { rows: [[-18, 6]], minF: 3, maxF: 7, seed: 9 });
    const bbs = []; [['BEST BURGER', 'EVER!'], ['LOSE 30 KG', 'IN 3 DAYS'], ['9 OUT OF 10', 'DOCTORS AGREE']].forEach((t, i) => {
      const g = new THREE.Group(); const b = labelBox(7, 3.5, 0.3, t, ['#facc15', '#22d3ee', '#f472b6'][i], '#111', 84); b.position.y = 6.5; g.add(b);
      [-2.5, 2.5].forEach(x => { const p = box(0.35, 5, 0.35, lam('#57534e')); p.position.set(x, 2.5, -0.3); g.add(p); });
      g.position.set(-9 + i * 9, 0, -2 - i * 1.5); S.scene.add(g); bbs.push(g);
    });
    return (lt, d) => {
      bbs.forEach((g, i) => { const k = clamp((lt - 0.2 - i * 0.35) / 0.6); g.rotation.x = -Math.PI / 2 * easeIn(k); });
      look(0, 5, 22 - lt, 0, 4.5, -2, lt > 0.6 ? 0.04 : 0, lt);
    };
  },
  adAgency(S) {
    const b = makeHouse({ wall: '#cbd5e1', roof: '#334155', floors: 3 }); b.g.position.set(0, 0, -4); b.g.scale.set(2, 1, 1.2); S.scene.add(b.g);
    const sign = labelBox(7.5, 1.2, 0.3, ['TRUTHFUL ADS INC.'], '#1e3a8a', '#fff', 66); sign.position.set(0, 8.4, -0.85); S.scene.add(sign);
    const closed = labelBox(2.6, 1.1, 0.15, ['CLOSED'], '#dc2626', '#fff', 110); closed.position.set(0, 1.7, -0.7); closed.rotation.z = 0.15; S.scene.add(closed);
    const ws = [];
    [['#64748b', '#111'], ['#f97316', '#a16207'], ['#0ea5e9', '#3b2414']].forEach(([sh, hr], i) => {
      const w = makeChar({ shirt: sh, tie: '#111', pants: '#1e293b', hair: hr, expr: 'worried' }); w.nose.setLen(2.5 + i * 0.8);
      const bx = box(1.4, 0.9, 1.0, lam('#c08a52')); bx.position.set(0, 1.7, 0.85); w.g.add(bx); w.armL.rotation.x = w.armR.rotation.x = -1.2;
      w.g.rotation.y = 0.35; S.scene.add(w.g); ws.push(w);
    });
    return (lt) => { ws.forEach((w, i) => { const x = -4 + i * 3.2, z = 0.5 + lt * 1.4 + i * 0.4; w.g.position.set(x + lt * 0.5, 0, z); w.walk(lt + i, 0.3); w.armL.rotation.x = w.armR.rotation.x = -1.2; }); look(3, 3.8, 17, 0, 3.5, 0); };
  },
  classroom(S) {
    room(S, 18, 30, 7, '#e0f2fe', '#a16207');
    const board = labelBox(9, 3.4, 0.2, ['HOMEWORK', 'DUE TODAY'], '#14532d', '#f1f5f9', 90); board.position.set(0, 4, -14.8); S.scene.add(board);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) S.scene.add(desk(-5 + c * 5, -4 + r * 4));
    const st = makeChar(STUD); st.g.position.set(0, 0, 6.5); st.g.rotation.y = Math.PI; S.scene.add(st.g);
    const pr = makeChar(PROF); pr.g.position.set(0, 0, -11); S.scene.add(pr.g);
    const kids = []; [[-5, -4], [5, -4], [-5, 0], [5, 0], [0, 0]].forEach(([x, z], i) => { const k = makeChar({ shirt: ['#f97316', '#a855f7', '#eab308', '#14b8a6', '#f43f5e'][i], hair: ['#111', '#a16207', '#f5deb3', '#3b2414', '#7c2d12'][i], long: i % 2 === 1, lashes: i % 2 === 1, expr: 'neutral', scale: 0.92, skin: ['#f2c9a0', '#8d5a3b', '#e8b48a', '#c68a5a', '#f2c9a0'][i] }); k.g.position.set(x, 0, z + 1.4); k.g.rotation.y = Math.PI; S.scene.add(k.g); kids.push(k); });
    S.cls = { st, pr, kids }; return S.cls;
  },
  classWide(S) {
    const { st, pr } = SHOTS.classroom(S);
    return (lt, d) => { st.armR.rotation.x = -0.4 + Math.sin(lt * 5) * 0.15; st.head.rotation.y = Math.sin(lt * 3) * 0.12; pr.armR.rotation.x = -1.4; pr.armR.rotation.z = -0.3; look(-3.5, 5.2, 13.5 - lt * 0.6, 0, 3.0, -2); };
  },
  noseAcross(S) {
    const { st, pr, kids } = SHOTS.classroom(S);
    pr.armR.rotation.x = -1.4;
    return (lt, d) => {
      const L = lerp(0.2, 16.4, easeOut(clamp(lt / (d * 0.75)))); st.nose.setLen(L); st.setExpr('shock');
      kids.forEach(k => { k.g.rotation.y = Math.PI + 0.6; k.setExpr('shock'); });
      const tipZ = 6.5 - 0.525 - L; const tz = Math.max(tipZ, -9.5);
      look(5.0, 4.4, tz + 8.5, 0, 3.0, tz - 0.5, 0.02, lt);
      if (L > 16) pr.setExpr('angry');
    };
  },
  profPoked(S) {
    const { st, pr } = SHOTS.classroom(S); st.nose.setLen(16.4); pr.setExpr('flat');
    return (lt) => { pr.armL.rotation.x = -1.2; pr.armL.rotation.z = 0.4; pr.head.rotation.x = 0.35; look(3.8, 3.8, -5.8, 0, 3.0, -11); };
  },
  dogShot(S) {
    S.scene.background = new THREE.Color('#e0f2fe');
    room(S, 10, 10, 6, '#e0f2fe', '#a16207');
    S.scene.add(desk(0, -1.5));
    const dg = dog(); dg.position.set(0.3, 0, -1.2); S.scene.add(dg);
    post = (lt) => { if (lt > 0.4) bigText('?', 520, 220, '#facc15', lt < 0.55 ? back((lt - 0.4) / 0.15) : 1, 0.15); };
    return (lt) => { dg.head.rotation.z = Math.sin(lt * 3) * 0.25; dg.tail.rotation.z = Math.sin(lt * 18) * 0.5; look(0.8, 1.8, 3.6, 0.3, 1.4, -0.6); };
  },
  gym(S) {
    room(S, 22, 14, 7, '#334155', '#3f3f46', { ceil: '#1f2937', light: 35 });
    const ms = []; for (let i = 0; i < 6; i++) { const m = mirror(3, 5); m.position.set(-8.3 + i * 3.4, 3.2, -6.7); S.scene.add(m); ms.push(m); }
    const rack = box(8, 0.3, 1, lam('#111827')); rack.position.set(-5, 1.2, 3); S.scene.add(rack);
    for (let i = 0; i < 5; i++) { const d = dumbbell(); d.position.set(-8 + i * 1.6, 1.6, 3); S.scene.add(d); }
    const banner = labelBox(8, 1.2, 0.2, ['NO PAIN NO GAIN'], '#ef4444', '#fff', 80); banner.position.set(0, 6.2, -6.6); S.scene.add(banner);
    const t = makeChar(TRAIN); t.g.scale.set(1.25, 1.1, 1.2); t.g.position.set(0, 0, -2.2); S.scene.add(t.g);
    return { t, ms };
  },
  gymFlex(S) {
    const { t } = SHOTS.gym(S); t.g.rotation.y = 0.3;
    return (lt) => { const f = Math.sin(lt * 4) * 0.15; t.armL.rotation.z = -1.5; t.armR.rotation.z = 1.5; t.armL.rotation.x = t.armR.rotation.x = -0.3 + f; t.head.rotation.z = Math.sin(lt * 2) * 0.05; look(1.2, 3.6, 6.5 - lt * 0.5, 0, 3.2, -2.2); };
  },
  mirrorBreak(S) {
    const { t, ms } = SHOTS.gym(S); t.g.rotation.y = Math.PI; t.g.position.set(-1.6, 0, -4.2);
    const db = debris(S, new THREE.Vector3(-1.6, 3.4, -6.4), new THREE.Vector3(0, 0, 1), 26, ['#dff4ff', '#9cc9e6'], 1.2, 0.25);
    return (lt) => {
      growNose(t, 0.2, 2.1, 0.35, 0.12, lt); const hit = lt > 0.47; ms[2].crack(hit); ms[1].crack(hit && lt > 0.6);
      db(hit ? lt - 0.47 : -1);
      look(3.5, 4.2, 2.5, -1.6, 3.3, -5.6, hit && lt < 0.9 ? 0.1 : 0, lt);
    };
  },
  mirrorsRow(S) {
    const { t, ms } = SHOTS.gym(S); t.g.position.set(0, 0, -4.2); t.nose.setLen(2.1); t.setExpr('shock');
    const dbs = ms.map((m, i) => debris(S, new THREE.Vector3(m.position.x, 3.4, -6.4), new THREE.Vector3(0, 0, 1), 10, ['#dff4ff', '#9cc9e6'], 1, 0.22));
    return (lt, d) => {
      const a = lerp(Math.PI - 1.2, Math.PI + 1.2, clamp(lt / (d * 0.8))); t.g.rotation.y = a;
      ms.forEach((m, i) => { const ang = Math.atan2(m.position.x - t.g.position.x, m.position.z - t.g.position.z); const hitT = (ang < 0 ? ang + 2 * Math.PI : ang); const tt = ((hitT - (Math.PI - 1.2)) / 2.4) * d * 0.8; m.crack(lt > tt); dbs[i](lt > tt ? lt - tt : -1); });
      look(0, 5.5, 9.5, 0, 3.3, -4.5, 0.04, lt);
    };
  },
  trainerSheep(S) {
    const { t } = SHOTS.gym(S); t.g.rotation.y = 0.2; t.nose.setLen(2.1); t.setExpr('nervous');
    return (lt) => { t.armR.rotation.x = -2.6; t.armR.rotation.z = 0.4; look(1.4, 4.0, 5.2, 0, 3.6, -2.2); };
  },
  press(S) {
    S.scene.background = new THREE.Color('#1e3a8a');
    room(S, 18, 14, 8, '#1e3a8a', '#1e293b', { light: 30 });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(10, 5.6), new THREE.MeshBasicMaterial({ map: canvasTex(1024, 576, (g) => { g.fillStyle = '#f8fafc'; g.fillRect(0, 0, 1024, 576); g.fillStyle = '#111'; g.font = '900 56px Cap'; g.textAlign = 'center'; g.fillText('NOSE GROWTH LIMIT', 512, 80); g.strokeStyle = '#111'; g.lineWidth = 6; g.beginPath(); g.moveTo(90, 120); g.lineTo(90, 520); g.lineTo(960, 520); g.stroke(); g.strokeStyle = '#dc2626'; g.lineWidth = 14; g.beginPath(); g.moveTo(100, 510); g.bezierCurveTo(600, 500, 800, 300, 900, 110); g.stroke(); g.fillStyle = '#dc2626'; g.font = '900 150px Cap'; g.fillText('∞', 760, 260); }) }));
    screen.position.set(0, 4.6, -6.85); S.scene.add(screen);
    const pod = labelBox(2.6, 2.0, 1.2, ['SCIENCE'], '#334155', '#fff', 80); pod.position.set(0, 1.0, -2.5); S.scene.add(pod);
    const mic = box(0.08, 0.7, 0.08, lam('#111'), false, 0.02); mic.position.set(0, 2.3, -2.1); mic.rotation.x = 0.4; S.scene.add(mic);
    const sc = makeChar({ ...SCI, expr: 'neutral' }); sc.g.position.set(0, 0, -3.6); S.scene.add(sc.g); sc.nose.setLen(0.2);
    const sc2 = makeChar({ ...SCI, hair: '#a16207', skin: '#c68a5a', expr: 'worried' }); sc2.g.position.set(-3.5, 0, -4.4); sc2.g.rotation.y = 0.4; S.scene.add(sc2.g);
    const sc3 = makeChar({ ...SCI, hair: '#111', skin: '#8d5a3b', long: true, lashes: true, expr: 'worried' }); sc3.g.position.set(3.5, 0, -4.4); sc3.g.rotation.y = -0.4; S.scene.add(sc3.g);
    let flashes = []; const r = rng(4); for (let i = 0; i < 10; i++) flashes.push([r() * 3.2, r() * W, 1500 + r() * 400]);
    post = (lt) => flashes.forEach(([t0, x, y]) => { const k = 1 - Math.abs(lt - t0) * 12; if (k > 0) { const gr = ctx.createRadialGradient(x, y, 0, x, y, 260); gr.addColorStop(0, `rgba(255,255,255,${k})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); } });
    return (lt, d) => { const p = ease(lt / d); sc.armR.rotation.x = -0.8 + Math.sin(lt * 4) * 0.25; look(0, 4.2 + p * 0.5, 9.5 - p * 2.5, 0, 3.6, -4); };
  },
  restaurant(S) {
    S.scene.background = new THREE.Color('#2a0f12');
    room(S, 20, 18, 7, '#7f1d1d', '#3f2a1d', { ceil: '#2a0f12', light: 14 });
    const tb = table(0, 0); S.scene.add(tb); S.scene.add(chair(0, 1.9, Math.PI), chair(0, -1.9, 0));
    const t2 = table(-6.5, -4.5); S.scene.add(t2); S.scene.add(chair(-6.5, -6.4, 0));
    for (let i = 0; i < 4; i++) { const lamp = box(0.6, 0.5, 0.6, lam('#fbbf24', { emissive: 0x996600 }), false, 0.03); lamp.position.set(-7 + i * 5, 6.2, -2); S.scene.add(lamp); }
    const plant = box(0.9, 2.4, 0.9, lam('#166534')); plant.position.set(7.5, 1.2, -6); S.scene.add(plant);
    const bf = makeChar(BF); bf.g.position.set(0, 0.25, 2.0); bf.g.rotation.y = Math.PI; bf.legL.rotation.x = bf.legR.rotation.x = -1.4; bf.g.position.y = 0.0; S.scene.add(bf.g);
    const gf = makeChar(GF); gf.g.position.set(0, 0.0, -2.0); gf.legL.rotation.x = gf.legR.rotation.x = -1.4; S.scene.add(gf.g);
    [bf, gf].forEach(c => { c.g.position.y = -0.15; c.armL.rotation.x = c.armR.rotation.x = -0.9; });
    const ot = makeChar(OTHER); ot.g.position.set(-6.5, -0.15, -6.4); ot.g.rotation.y = 0; ot.legL.rotation.x = ot.legR.rotation.x = -1.4; S.scene.add(ot.g);
    return { bf, gf, ot, tb };
  },
  restWide(S) {
    const { bf, gf, tb } = SHOTS.restaurant(S);
    return (lt, d) => { const p = ease(lt / d); tb.flame.scale.y = 1 + Math.sin(lt * 20) * 0.15; gf.head.rotation.z = Math.sin(lt * 2) * 0.05; look(6.5 - p * 1.5, 5.2, 8.5 - p * 1, 0, 2.6, 0); };
  },
  bfSmile(S) {
    const { bf, gf } = SHOTS.restaurant(S); bf.setExpr('smile');
    return (lt) => { bf.head.rotation.y = Math.sin(lt * 2) * 0.05; look(1.1, 3.6, -1.5, 0, 3.0, 2.0); };
  },
  gfAsk(S) {
    const { gf } = SHOTS.restaurant(S); gf.setExpr('neutral');
    return (lt) => { gf.head.rotation.z = 0.1; if (lt > 1.3) gf.setExpr('flat'); look(-1.1, 3.6, 1.5 - lt * 0.15, 0, 3.0, -2.0); };
  },
  otherWoman(S) {
    const { ot } = SHOTS.restaurant(S); ot.setExpr('smile');
    post = (lt) => { const r = rng(2); for (let i = 0; i < 8; i++) { const x = 300 + r() * 480, y = 500 + r() * 600, k = 0.5 + 0.5 * Math.sin(lt * 8 + i * 2); bigText('✦', y, 60 + 40 * k, '#fde68a', 1, 0); ctx.translate(0, 0); } };
    return (lt) => { ot.armR.rotation.x = -2.6; ot.armR.rotation.z = Math.sin(lt * 12) * 0.3; ot.head.rotation.z = 0.1; look(-5.4, 3.8, -1.6 - lt * 0.2, -6.5, 3.0, -6.4); };
  },
  bfSweat(S) {
    const { bf } = SHOTS.restaurant(S); bf.setExpr('nervous');
    return (lt) => { bf.head.rotation.y = Math.sin(lt * 14) * 0.04; look(0.7, 3.4, -0.9 + lt * 0.25, 0, 3.0, 2.0); };
  },
  bfLie(S) {
    const { bf } = SHOTS.restaurant(S); bf.setExpr('smile');
    return (lt) => { if (lt > 1.15) bf.setExpr('shock'); growNose(bf, 0.2, 0.7, 1.3, 0.2, lt); look(1.1, 3.6, -1.5, 0, 3.0, 2.0); };
  },
  noseUp(S) {
    const { bf, gf } = SHOTS.restaurant(S); bf.setExpr('shock'); gf.setExpr('flat');
    const db = debris(S, new THREE.Vector3(0, 6.9, 2.3), new THREE.Vector3(0, 1, 0), 26, ['#2a0f12', '#7f1d1d', '#e7e5e4'], 1.5, 0.35);
    return (lt) => {
      bf.head.rotation.x = -lerp(0, 1.45, easeOut(clamp(lt / 0.2)));
      const L = lt < 0.2 ? 0.7 : lerp(0.7, 60, easeIn(clamp((lt - 0.2) / 1.2))); bf.nose.setLen(L);
      db(lt - 0.45);
      look(6, 3.4, 8, 0, 4.2, 1.5, lt > 0.4 && lt < 0.9 ? 0.12 : 0, lt);
    };
  },
  roofOut(S) {
    town(S, { rows: [[-14, 6]], minF: 3, maxF: 6, seed: 7 });
    const r = makeHouse({ wall: '#7f1d1d', roof: '#1f2937', floors: 2, night: true }); r.g.scale.set(1.8, 1, 1.5); S.scene.add(r.g);
    const sg = labelBox(6, 1.2, 0.3, ['LA ROMANCE'], '#1f2937', '#fda4af', 80); sg.position.set(0, 5.6, 3.9); S.scene.add(sg);
    const n = bigNose('#f2c9a0', 1.0, 1.2); n.rotation.x = -Math.PI / 2; n.position.set(0, 4.8, 0.5); S.scene.add(n);
    const db = debris(S, new THREE.Vector3(0, 6.5, 0.5), new THREE.Vector3(0, 1, 0), 24, ['#1f2937', '#7f1d1d'], 1.8, 0.45);
    return (lt) => { n.setLen(lerp(1, 160, easeIn(clamp(lt / 1.4)))); db(lt); look(7, 4.5, 16, 0, 7 + lt * 8, 0, lt < 0.6 ? 0.1 : 0.03, lt); };
  },
  clouds(S) {
    S.scene.background = new THREE.Color('#2b3f8f'); S.scene.fog = new THREE.Fog('#2b3f8f', 40, 400);
    const r = rng(3); const cs = []; for (let i = 0; i < 60; i++) cs.push(cloud(S, (r() - .5) * 90, 20 + r() * 150, (r() - .5) * 90, 1.2 + r() * 1.5));
    const n = bigNose('#f2c9a0', 1.2, 1.4); n.rotation.x = -Math.PI / 2; n.position.set(0, -100, 0); S.scene.add(n);
    return (lt) => { const top = lerp(10, 160, easeIn(clamp(lt / 1.3)) * 0.6 + lt / 1.3 * 0.4); n.setLen(top + 100); look(7, top - 9, 9, 0, top + 2, 0); };
  },
  earth(S) {
    S.scene.background = new THREE.Color('#02030a'); S.scene.fog = null; stars(S);
    const tex = canvasTex(1024, 512, (g) => { g.fillStyle = '#1d4ed8'; g.fillRect(0, 0, 1024, 512); const r = rng(8); g.fillStyle = '#16a34a'; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(r() * 1024, 80 + r() * 350, 40 + r() * 90, 30 + r() * 60, r() * 3, 0, 7); g.fill(); } g.fillStyle = '#f8fafc'; g.fillRect(0, 0, 1024, 30); g.fillRect(0, 482, 1024, 30); });
    const e = mesh(new THREE.SphereGeometry(60, 64, 48), new THREE.MeshToonMaterial({ map: tex, gradientMap: grad }), 0.6); S.scene.add(e);
    const atm = new THREE.Mesh(new THREE.SphereGeometry(62, 48, 32), new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.18 })); S.scene.add(atm);
    const n = bigNose('#f2c9a0', 3.0, 3.4); n.position.set(0, 0, 0); const dir = new THREE.Vector3(0.45, 0.55, 0.7).normalize(); n.lookAt(dir); S.scene.add(n);
    return (lt, d) => { e.rotation.y = lt * 0.05; n.setLen(lerp(60, 140, easeOut(clamp(lt / d)))); look(-40, 70, 190 - lt * 10, 18, 30, 30); };
  },
  station(S) {
    S.scene.background = new THREE.Color('#02030a'); S.scene.fog = null; stars(S);
    const g = new THREE.Group(); const pm = lam('#e2e8f0'), pm2 = lam('#94a3b8');
    const fl = box(10, 0.3, 10, pm2, false, 0.04); g.add(fl); const ce = box(10, 0.3, 10, pm2, false, 0.04); ce.position.y = 7; g.add(ce);
    [-1, 1].forEach(s => { const sd = box(0.3, 7, 10, pm, false, 0.04); sd.position.set(5 * s, 3.5, 0); g.add(sd); });
    [[-3.6, 3.5, 2.8, 7], [3.6, 3.5, 2.8, 7], [0, 0.7, 4.4, 1.4], [0, 6.3, 4.4, 1.4]].forEach(([x, y, w, h]) => { const p = box(w, h, 0.3, pm, false, 0.04); p.position.set(x, y, -5); g.add(p); });
    for (let i = 0; i < 4; i++) { const pan = box(1.2, 0.8, 0.1, lam(['#22c55e', '#ef4444', '#3b82f6', '#facc15'][i], { emissive: 0x222222 }), false, 0.02); pan.position.set(-4.8, 4.5 - i * 0.9, -2 + i * 0.4); pan.rotation.y = Math.PI / 2; g.add(pan); }
    const flag = labelBox(1.8, 1.0, 0.05, ['ISS'], '#1e40af', '#fff', 150); flag.position.set(4.8, 5, 0); flag.rotation.y = -Math.PI / 2; g.add(flag);
    S.scene.add(g); const pl = new THREE.PointLight(0xffffff, 20, 30, 1.3); pl.position.set(0, 6, 2); S.scene.add(pl);
    const n = bigNose('#f2c9a0', 2.0, 2.2); n.rotation.x = -Math.PI / 2; n.position.set(0.3, -60, -10); S.scene.add(n);
    const a1 = makeChar({ ...ASTRO }); a1.g.position.set(-2.7, 1.2, 1.2); a1.g.rotation.y = 0.5; S.scene.add(a1.g);
    const a2 = makeChar({ ...ASTRO, hair: '#a16207', long: true, lashes: true, skin: '#c68a5a' }); a2.g.position.set(2.9, 1.9, 0.6); a2.g.rotation.set(0.2, -0.4, 0.3); S.scene.add(a2.g);
    return (lt) => {
      n.setLen(lerp(80, 200, lt / 3));
      a1.g.position.y = 1.2 + Math.sin(lt * 1.5) * 0.2; a2.g.position.y = 1.9 + Math.sin(lt * 1.3 + 1) * 0.25; a2.g.rotation.z = 0.3 + Math.sin(lt) * 0.1;
      a1.armR.rotation.x = -1.5; a1.armR.rotation.z = 0.2; a1.head.rotation.y = lt < 0.6 ? 0.8 : -0.3;
      a1.legL.rotation.x = 0.3; a1.legR.rotation.x = -0.2; a2.armL.rotation.z = -1.0; a2.armR.rotation.z = 1.0;
      look(0.5, 3.8, 9.5 - lt * 0.4, 0, 3.6, -3);
    };
  },
  black() { post = () => { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); }; return () => look(0, 3, 10, 0, 3, 0); },
};

const PLAN = [
  ['kitchenWide', 0], ['noseThroughWall', 2.5], ['outsideWall', 4.6], ['wifeFlat', 7.0], ['measure', 8.8],
  ['carLot', 10.0], ['salesDoor', 11.7], ['influencer', 12.9], ['billboard', 15.6], ['adAgency', 17.4],
  ['classWide', 20.0], ['noseAcross', 22.2], ['profPoked', 24.8], ['dogShot', 25.7], ['gymFlex', 26.8], ['mirrorBreak', 28.6], ['mirrorsRow', 30.6], ['trainerSheep', 33.0],
  ['press', 35.0], ['restWide', 38.8], ['bfSmile', 41.0], ['gfAsk', 43.0], ['otherWoman', 45.2], ['bfSweat', 46.6],
  ['bfLie', 48.0], ['noseUp', 49.8], ['roofOut', 51.2, { night: true }], ['clouds', 52.6, { noGround: true }], ['earth', 53.9, { noGround: true }], ['station', 55.6, { noGround: true }], ['black', 58.6, { noGround: true }],
];
const BLACK_AT = 58.6;
const HL = new Set(['HONEY', 'LATE', 'LIE', 'NOSE', 'METRE', 'PRICE', 'THIS', 'ADVERTISING', 'COLLAPSED', 'DOG', 'HOMEWORK', 'NATURAL', 'NO', 'LIMITS', 'PRETTIER', 'BABY', 'BOYFRIEND', 'HOUSTON']);
const SPK = { h: ['HUSBAND', '#93c5fd'], s: ['CAR SALESMAN', '#c4b5fd'], i: ['INFLUENCER', '#f9a8d4'], st: ['STUDENT', '#86efac'], t: ['GYM TRAINER', '#fca5a5'], gf: ['GIRLFRIEND', '#fda4af'], bf: ['BOYFRIEND', '#93c5fd'], a: ['ASTRONAUT', '#e2e8f0'] };
