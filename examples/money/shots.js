// ===== Episode 07: Money Rains =====
// ---------- helpers ----------
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function proj(x, y, z) { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }
function star(x, y, s, a = 1, col = '#fff7c2') {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.fillStyle = col; ctx.shadowColor = '#fde047'; ctx.shadowBlur = 18;
  ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * 0.22 : s; const an = i * Math.PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.restore();
}
function sparkleAt(pts, lt, k = 1) { pts.forEach(([x, y, z], i) => { const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; const tw = Math.max(0, Math.sin(lt * 7 + i * 2.1)); if (tw > 0.05) star(sx, sy, 34 * tw * k, Math.min(1, tw * 1.4)); }); }
function sweat(lt, x, y, z, t0 = 0.3) { if (lt < t0) return; const [sx, sy] = proj(x, y, z); ctx.save(); ctx.fillStyle = '#74c0fc'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(sx, sy + (lt - t0) * 90, 16, 24, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
function shockLines(x, y, lt, col = '#ffffff') { ctx.save(); ctx.strokeStyle = '#111'; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.3; const r0 = 120 + (lt * 200 % 40), r1 = r0 + 60; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke(); ctx.strokeStyle = '#111'; } ctx.restore(); }
function tree(S, x, z, s = 1) {
  const g = new THREE.Group(); const tr = box(0.6, 2.4, 0.6, lam('#7c4a1e')); tr.position.y = 1.2; g.add(tr);
  const l1 = box(2.8, 2.0, 2.8, lam('#2f9e44')); l1.position.y = 3.2; g.add(l1); const l2 = box(1.8, 1.3, 1.8, lam('#40c057')); l2.position.y = 4.6; g.add(l2);
  g.position.set(x, 0, z); g.scale.setScalar(s); S.scene.add(g); return g;
}
function lamp(S, x, z) { const p = box(0.18, 4.4, 0.18, lam('#374151'), true, 0.03); p.position.set(x, 2.2, z); S.scene.add(p); const h = box(0.9, 0.3, 0.5, lam('#374151'), false, 0.03); h.position.set(x + 0.3, 4.4, z); S.scene.add(h); }
function flowers(S, x, z, n = 5, seed = 2) { const r = rng(seed); for (let i = 0; i < n; i++) { const st = box(0.06, 0.4, 0.06, lam('#15803d'), false, 0); st.position.set(x + (r() - .5) * 1.4, 0.2, z + (r() - .5) * 0.6); S.scene.add(st); const f = box(0.22, 0.22, 0.22, lam(['#f472b6', '#facc15', '#f87171', '#c084fc'][i % 4]), false, 0.02); f.position.set(st.position.x, 0.45, st.position.z); S.scene.add(f); } }
function sidewalk(S) { const s = new THREE.Mesh(new THREE.PlaneGeometry(600, 2.8), lam('#cbd5e1')); s.rotation.x = -Math.PI / 2; s.position.set(0, 0.025, 1.6); s.receiveShadow = true; S.scene.add(s); for (let x = -120; x < 120; x += 2.5) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 2.8), lam('#94a3b8')); l.rotation.x = -Math.PI / 2; l.position.set(x, 0.03, 1.6); S.scene.add(l); } }
function moneyClouds(S, y = 21) { [[-18, -10, 1.7], [0, -14, 2.0], [16, -8, 1.8], [-8, 2, 1.5], [10, 4, 1.6], [-26, 0, 1.6], [26, -2, 1.6]].forEach(([x, z, s]) => { const c = cloud(S, x, y, z, s); c.traverse(o => { if (o.material && o.material !== INK) o.material = lam('#eef7ee', { emissive: 0x6a7a6a }); }); }); }
function streetBg(S, seed = 5, o = {}) { sidewalk(S); town(S, { rows: [[-6, 7], [-16, 6]], minF: 1, maxF: 3, seed }); tree(S, -7, -1.2, 0.8); tree(S, 8, -1.2, 0.8); lamp(S, -11, 3.1); lamp(S, 13, 3.1); flowers(S, -3, -0.4, 6, seed); if (!o.noClouds) moneyClouds(S, o.cy || 21); }
function reporter(x, z, ry = 0) { const r = makeChar(REPORTER); micProp(r.armR); r.armR.rotation.x = -1.3; r.g.position.set(x, 0, z); r.g.rotation.y = ry; return r; }

// ---------- money ----------
let _billM = null;
function billM() {
  if (_billM) return _billM;
  const t = canvasTex(256, 128, (g, w, h) => {
    g.fillStyle = '#86efac'; g.fillRect(0, 0, w, h); g.strokeStyle = '#14532d'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12);
    g.strokeStyle = '#166534'; g.lineWidth = 4; g.strokeRect(20, 20, w - 40, h - 40);
    g.fillStyle = '#dcfce7'; g.beginPath(); g.ellipse(128, 64, 34, 40, 0, 0, 7); g.fill(); g.strokeStyle = '#166534'; g.lineWidth = 5; g.stroke();
    g.fillStyle = '#166534'; g.font = '900 60px Cap'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', 128, 68);
    g.font = '900 30px Cap'; g.fillText('20', 46, 42); g.fillText('20', 210, 88);
  });
  _billM = new THREE.MeshToonMaterial({ map: t, gradientMap: grad, side: THREE.DoubleSide }); return _billM;
}
const BILL_GEO = new THREE.PlaneGeometry(0.8, 0.4);
function bill(s = 1) { const m = new THREE.Mesh(BILL_GEO, billM()); m.scale.setScalar(s); m.castShadow = true; return m; }
function moneyRain(S, o = {}) {
  const r = rng(o.seed || 11); const n = o.n ?? 180; const [x0, x1] = o.x || [-22, 22]; const [z0, z1] = o.z || [-14, 12]; const top = o.top || 20, bot = o.bot ?? 0.1; const ps = [];
  for (let i = 0; i < n; i++) { const b = bill(o.s || 1); S.scene.add(b); ps.push({ b, x: lerp(x0, x1, r()), z: lerp(z0, z1, r()), sp: (o.speed || 2.4) * (0.7 + r() * 0.6), ph: r(), w: r() * 6 }); }
  const gz = o.gz || [z0, z1];
  for (let i = 0; i < (o.ground || 0); i++) { const b = bill(o.s || 1); b.castShadow = false; S.scene.add(b); ps.push({ b, fixed: true, x: lerp(x0, x1, r()), z: lerp(gz[0], gz[1], r()), y: 0.05 + r() * 0.03, rz: r() * 6, ph: r(), w: r() * 6 }); }
  const api = {
    ps, suck: null,
    update(t) {
      ps.forEach(p => {
        let x, y, z, rx, ry, rz;
        if (p.fixed) { x = p.x; y = p.y; z = p.z; rx = -Math.PI / 2; ry = 0; rz = p.rz; }
        else { const Hh = top - bot; y = top - ((t * p.sp + p.ph * Hh) % Hh); x = p.x + Math.sin(t * 1.3 + p.w) * 0.6; z = p.z + Math.cos(t * 1.1 + p.w) * 0.4; rx = Math.sin(t * 3 + p.w) * 1.1; rz = Math.cos(t * 2.3 + p.w) * 0.9; ry = t * 1.5 + p.w; }
        if (api.suck) {
          const s = api.suck; const k = clamp((t - s.t0 - p.ph * (s.spread ?? 0.8)) / (s.dur || 1.2));
          if (k > 0) { const e = easeIn(k); const ang = k * 9 + p.w; const rad = (1 - e) * 2.5; x = lerp(x, s.x, e) + Math.cos(ang) * rad; z = lerp(z, s.z, e) + Math.sin(ang) * rad; y = lerp(y, s.y, e); rx += k * 14; ry += k * 9; }
          p.b.visible = k < 0.97;
        } else p.b.visible = true;
        p.b.position.set(x, y, z); p.b.rotation.set(rx, ry, rz);
      });
    }
  };
  return api;
}
function cashPile(w = 1.6, h = 0.6, d = 1.0, n = 14, seed = 3) {
  const g = new THREE.Group(); const m = box(w, h, d, lam('#4ade80'), false, 0.04); m.position.y = h / 2; g.add(m);
  const top = box(w * 0.7, h * 0.6, d * 0.7, lam('#22c55e'), false, 0.04); top.position.y = h + h * 0.3; g.add(top);
  const r = rng(seed); for (let i = 0; i < n; i++) { const b = bill(0.9); b.position.set((r() - .5) * w * 0.9, h * (0.9 + r() * 0.9), (r() - .5) * d * 0.9); b.rotation.set(-1.4 + r() * 0.8, r() * 6, r() - .5); g.add(b); }
  return g;
}
function bucket(fill = 0.5, col = '#3b82f6') {
  const g = new THREE.Group(); const b = mesh(new THREE.CylinderGeometry(0.45, 0.35, 0.75, 14), lam(col), 0.04); b.position.y = 0.375; g.add(b);
  const inner = mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.02, 14), lam('#1e293b'), 0); inner.position.y = 0.76; g.add(inner);
  const f = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.14, 14), lam('#4ade80'), 0.02); g.add(f);
  const tops = []; for (let i = 0; i < 5; i++) { const b2 = bill(0.65); b2.rotation.set(-1.0 + i * 0.35, i * 1.6, 0.4 - i * 0.2); g.add(b2); tops.push(b2); }
  const hd = box(0.95, 0.07, 0.07, lam('#374151'), false, 0.02); hd.position.y = 0.95; g.add(hd);
  g.setFill = (k) => { f.visible = k > 0.05; const y = 0.7 + k * 0.25; f.position.y = y; tops.forEach((t, i) => { t.visible = k > 0.25 + i * 0.12; t.position.set((i % 2 - 0.5) * 0.3, y + 0.12, ((i >> 1) % 2 - 0.5) * 0.26); }); };
  g.setFill(fill); return g;
}
function wheelbarrow() {
  const g = new THREE.Group(); const tray = box(2.0, 0.7, 1.3, lam('#dc2626')); tray.position.set(0, 1.0, 0); g.add(tray);
  const pile = cashPile(1.8, 0.7, 1.1, 18, 7); pile.position.set(0, 1.3, 0); g.add(pile);
  const pile2 = cashPile(1.1, 0.6, 0.8, 8, 9); pile2.position.set(0.1, 2.0, 0); g.add(pile2);
  const wh = new THREE.Group(); wh.position.set(1.15, 0.45, 0); const t = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 14), lam('#1f2937'), 0.04); t.rotation.x = Math.PI / 2; wh.add(t); const hub = box(0.4, 0.12, 0.34, lam('#d1d5db'), false, 0); wh.add(hub); g.add(wh);
  [-0.45, 0.45].forEach(z => { const h = box(2.0, 0.12, 0.12, lam('#7c4a1e'), false, 0.03); h.position.set(-1.4, 1.05, z); g.add(h); const lg = box(0.12, 0.7, 0.12, lam('#374151'), false, 0.03); lg.position.set(-0.6, 0.35, z); g.add(lg); });
  g.wheel = wh; g.pile = [pile, pile2]; return g;
}
function cookie(s = 1) { const g = new THREE.Group(); const c = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.1, 18), lam('#d4a24c'), 0.03); c.rotation.x = Math.PI / 2; g.add(c); [[0.12, 0.1], [-0.14, 0.05], [0.02, -0.15], [-0.05, 0.18], [0.18, -0.1]].forEach(([x, y]) => { const ch = box(0.08, 0.08, 0.04, lam('#4a2511'), false, 0); ch.position.set(x, y, 0.06); g.add(ch); }); g.scale.setScalar(s); return g; }
function mansion(S, x, z) {
  const g = new THREE.Group(); const main = box(16, 7, 7, lam('#fef3c7')); main.position.y = 3.5; g.add(main);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { if (i === 2 && j === 0) continue; const w = box(1.6, 1.8, 0.1, lam('#7dd3fc'), false, 0.05); w.position.set(-6 + i * 3, 2 + j * 3.2, 3.55); g.add(w); }
  const door = box(2.0, 3.0, 0.12, lam('#7c2d12'), false, 0.05); door.position.set(0, 1.5, 3.56); g.add(door);
  const roof = box(17, 1.0, 8, lam('#7c3aed')); roof.position.y = 7.5; g.add(roof); const roof2 = box(13, 1.2, 6, lam('#6d28d9')); roof2.position.y = 8.6; g.add(roof2);
  [-4.5, -1.6, 1.6, 4.5].forEach(cx => { const c = box(0.7, 6.6, 0.7, lam('#ffffff')); c.position.set(cx, 3.3, 4.6); g.add(c); }); const ped = box(11, 0.8, 1.4, lam('#ffffff')); ped.position.set(0, 6.9, 4.6); g.add(ped);
  const steps = box(6, 0.4, 1.8, lam('#e5e7eb')); steps.position.set(0, 0.2, 4.6); g.add(steps);
  [-7.5, 7.5].forEach(px => { const b = box(1.6, 2.2, 1.6, lam('#16a34a')); b.position.set(px, 1.1, 5.2); g.add(b); });
  g.position.set(x, 0, z); S.scene.add(g);
  // gate + fence at z = 0
  const gm = lam('#facc15'); for (let fx = -14; fx <= 14; fx += 1.0) { if (Math.abs(fx) < 2.2) continue; const p = box(0.14, 2.0, 0.14, gm, true, 0.03); p.position.set(fx, 1.0, 0); S.scene.add(p); }
  [0.5, 1.7].forEach(y => { [-1, 1].forEach(s => { const r = box(11.8, 0.12, 0.12, gm, false, 0.03); r.position.set(s * 8.1, y, 0); S.scene.add(r); }); });
  [-2.4, 2.4].forEach(px => { const p = box(0.7, 2.8, 0.7, lam('#ffffff')); p.position.set(px, 1.4, 0); S.scene.add(p); const cap = box(0.9, 0.3, 0.9, gm, false, 0.03); cap.position.set(px, 2.95, 0); S.scene.add(cap); });
  const drive = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 12), lam('#e7e5e4')); drive.rotation.x = -Math.PI / 2; drive.position.set(0, 0.03, -3); S.scene.add(drive);
  const sp = box(0.16, 2.2, 0.16, lam('#7c4a1e'), false, 0.03); sp.position.set(4.6, 1.1, 1.2); S.scene.add(sp);
  const sg = labelBox(2.2, 1.0, 0.12, ['FOR SALE'], '#ffffff', '#dc2626', 120); sg.position.set(4.6, 2.3, 1.25); S.scene.add(sg);
  const sg2 = labelBox(2.2, 0.55, 0.12, ['COOKIES ONLY'], '#facc15', '#7c2d12', 76); sg2.position.set(4.6, 1.5, 1.27); S.scene.add(sg2);
  return g;
}
function townHall(S, x = 0, z = -8) {
  const g = new THREE.Group(); const m = box(14, 7, 6, lam('#e2e8f0')); m.position.y = 3.5; g.add(m); const ped = box(15, 1, 7, lam('#cbd5e1')); ped.position.y = 7.5; g.add(ped);
  const dome = box(5, 2.5, 5, lam('#7c3aed')); dome.position.y = 9.25; g.add(dome); const fl = box(0.15, 3, 0.15, lam('#374151'), false, 0.03); fl.position.set(0, 12, 0); g.add(fl);
  const flag = box(1.6, 1, 0.08, lam('#facc15'), false, 0.03); flag.position.set(0.85, 13, 0); g.add(flag);
  [-5, -2.5, 2.5, 5].forEach(cx => { const c = box(0.8, 6.4, 0.8, lam('#ffffff')); c.position.set(cx, 3.2, 3.6); g.add(c); });
  const sg = labelBox(6, 0.9, 0.12, ['TOWN HALL'], '#1e293b', '#facc15', 100); sg.position.set(0, 7.5, 3.58); g.add(sg);
  const door = box(2.4, 3.6, 0.12, lam('#7c2d12'), false, 0.05); door.position.set(0, 1.8, 3.06); g.add(door);
  const st = box(10, 0.3, 1.6, lam('#e5e7eb')); st.position.set(0, 0.15, 4.4); g.add(st);
  g.position.set(x, 0, z); S.scene.add(g); g.flag = flag; return g;
}
function heliPad(S, x, z) { const p = mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.08, 24), lam('#475569'), 0.04); p.position.set(x, 0.04, z); S.scene.add(p); const hT = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(256, 256, g => { g.strokeStyle = '#fde047'; g.lineWidth = 16; g.beginPath(); g.arc(128, 128, 110, 0, 7); g.stroke(); g.fillStyle = '#fde047'; g.font = '900 170px Cap'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H', 128, 138); }) })); hT.rotation.x = -Math.PI / 2; hT.position.set(x, 0.1, z); S.scene.add(hT); }

// ---------- cast ----------
const HUMANS = [
  { shirt: '#f97316', pants: '#1e3a8a', hair: '#111', expr: 'smile', skin: '#c68642' },
  { shirt: '#a855f7', pants: '#334155', hair: '#d97706', expr: 'smile', long: true, lashes: true },
  { shirt: '#22c55e', pants: '#78350f', hair: '#4b5563', expr: 'smile', skin: '#8d5a3b' },
  { shirt: '#ef4444', pants: '#111827', hair: '#fde68a', expr: 'smile', bun: true, lashes: true, skin: '#f1c27d' },
  { shirt: '#f8fafc', jacket: '#374151', tie: '#ef4444', pants: '#374151', hair: '#111', expr: 'smile', skin: '#e0ac69' },
  { shirt: '#0ea5e9', pants: '#1f2937', hair: '#78350f', cap: '#ef4444', expr: 'smile' },
];
const BCOL = ['#3b82f6', '#ef4444', '#f59e0b', '#a855f7', '#14b8a6', '#ec4899'];
const LARRY = { shirt: '#f97316', pants: '#1e3a8a', hair: '#7c2d12', cap: '#16a34a', expr: 'smile', collar: '#ea580c' };
const AGENT = { shirt: '#f8fafc', jacket: '#be185d', pants: '#be185d', hair: '#111', long: true, lashes: true, skin: '#c68642', spk: 'e', expr: 'smile' };
const CASTER = { shirt: '#fef3c7', jacket: '#0ea5e9', pants: '#0c4a6e', hair: '#fde68a', bun: true, lashes: true, spk: 'f', expr: 'smile' };
const MAYOR = { shirt: '#f8fafc', jacket: '#1e293b', tie: '#dc2626', pants: '#1e293b', bald: true, expr: 'smile', skin: '#f1c27d' };
const PILOT = { shirt: '#65a30d', pants: '#365314', helmet: '#f8fafc', expr: 'worried' };
const TOD = { shirt: '#fde047', pants: '#fde047', shoes: '#3b82f6', belt: '#fde047', collar: '#facc15', hair: '#b45309', quiff: true, spk: 't', expr: 'neutral', skin: '#f8d1b0' };
function holdBucketUp(c, b) { c.g.add(b); b.position.set(0, 4.15, 0.1); c.armL.rotation.x = c.armR.rotation.x = -3.0; c.armL.rotation.z = -0.15; c.armR.rotation.z = 0.15; }
function mayor() { const m = makeChar(MAYOR); const hat = new THREE.Group(); const tb = box(0.85, 0.9, 0.85, lam('#111827')); tb.position.y = 0.45; hat.add(tb); const band = box(0.88, 0.16, 0.88, lam('#dc2626'), false, 0.02); band.position.y = 0.15; hat.add(band); const br = box(1.4, 0.1, 1.4, lam('#111827'), false, 0.04); br.position.y = 0.02; hat.add(br); hat.position.y = 1.1; m.head.add(hat);
  const mus = box(0.55, 0.12, 0.08, lam('#57534e'), false, 0.02); mus.position.set(0, 0.36, 0.56); m.head.add(mus);
  const sash = box(0.25, 1.5, 0.06, lam('#facc15'), false, 0.02); sash.position.set(0.1, 1.85, 0.38); sash.rotation.z = 0.6; m.g.add(sash); m.hat = hat; return m; }
function heli() {
  const g = new THREE.Group(); const body = box(4.2, 2.2, 2.4, lam('#f97316')); body.position.y = 2.2; g.add(body);
  const glass = box(1.4, 1.7, 2.2, lam('#bae6fd', { transparent: true, opacity: 0.25 }), false, 0.05); glass.position.set(2.75, 2.3, 0); g.add(glass);
  const stripe = box(4.24, 0.3, 2.44, lam('#ffffff'), false, 0); stripe.position.y = 1.6; g.add(stripe);
  const tail = box(4.5, 0.5, 0.5, lam('#f97316')); tail.position.set(-4.3, 2.6, 0); g.add(tail); const fin = box(0.7, 1.4, 0.2, lam('#ea580c')); fin.position.set(-6.3, 3.2, 0); g.add(fin);
  const tr = new THREE.Group(); tr.position.set(-6.3, 3.3, 0.25); [0, 1].forEach(i => { const b = box(0.14, 1.6, 0.06, lam('#1f2937'), false, 0.02); b.rotation.z = i * Math.PI / 2; tr.add(b); }); g.add(tr);
  const mast = box(0.3, 0.6, 0.3, lam('#374151'), false, 0.03); mast.position.y = 3.55; g.add(mast);
  const rot = new THREE.Group(); rot.position.y = 3.9; [0, 1].forEach(i => { const b = box(8.5, 0.08, 0.4, lam('#1f2937'), false, 0.03); b.rotation.y = i * Math.PI / 2; rot.add(b); }); g.add(rot);
  [-0.9, 0.9].forEach(z => { const sk = box(4.4, 0.15, 0.18, lam('#374151'), false, 0.03); sk.position.set(0.2, 0.15, z); g.add(sk); [-1, 1.3].forEach(x => { const st = box(0.12, 0.9, 0.12, lam('#374151'), false, 0.02); st.position.set(x, 0.6, z * 0.9); g.add(st); }); });
  const lbl = labelBox(2.2, 0.7, 0.05, ['TOWN'], '#ffffff', '#ea580c', 120); lbl.position.set(-0.4, 2.55, 1.23); g.add(lbl); const lbl2 = lbl.clone(); lbl2.position.z = -1.23; lbl2.rotation.y = Math.PI; g.add(lbl2);
  const pilot = makeChar(PILOT); pilot.legL.rotation.x = pilot.legR.rotation.x = -1.4; pilot.g.scale.setScalar(0.55); pilot.g.position.set(2.3, 0.95, 0); pilot.g.rotation.y = Math.PI / 2; g.add(pilot.g);
  g.pilot = pilot; g.spin = (t) => { rot.rotation.y = t * 13; tr.rotation.z = t * 20; }; return g;
}
function toddler(S, x = 0, z = -30) {
  const c = makeChar(TOD); c.head.scale.setScalar(1.4); c.torso.scale.set(1.12, 1, 1.15);
  [1.55, 1.85, 2.15].forEach(y => { const b = box(0.12, 0.12, 0.05, lam('#ffffff'), false, 0.02); b.position.set(0, y, 0.39); c.g.add(b); });
  c.legL.rotation.x = c.legR.rotation.x = -1.5; c.legL.rotation.z = 0.12; c.legR.rotation.z = -0.12;
  const gb = new THREE.Group(); const base = labelBox(1.9, 0.6, 1.1, ['GAME'], '#dc2626', '#fde047', 130); gb.add(base); const lid = box(1.96, 0.16, 1.16, lam('#b91c1c'), false, 0.03); lid.position.y = 0.36; gb.add(lid);
  gb.position.set(0, 2.05, 1.3); c.g.add(gb); c.armL.rotation.x = c.armR.rotation.x = -1.15; c.box = gb;
  c.g.scale.setScalar(10); c.g.position.set(x, -9.5, z); S.scene.add(c.g); return c;
}
function skyWorld(S, o = {}) {
  const base = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), lam('#f8fafc', { emissive: 0x5a6070 })); base.rotation.x = -Math.PI / 2; base.position.y = -1.2; base.receiveShadow = true; S.scene.add(base);
  const r = rng(o.seed || 5); for (let i = 0; i < 60; i++) cloud(S, (r() - .5) * 180, -1.8 + r() * 1.0, -120 + r() * 150, 1.3 + r() * 1.3);
  const sunD = mesh(new THREE.SphereGeometry(9, 20, 14), new THREE.MeshBasicMaterial({ color: 0xfff3b0 }), 0); sunD.position.set(-70, 70, -200); S.scene.add(sunD);
  [[40, 30, -150, 2.2], [-60, 45, -170, 2.4], [80, 55, -120, 1.8]].forEach(([a, b, c, s]) => cloud(S, a, b, c, s));
}
function vacuumTube(S, col = '#a855f7') { const g = new THREE.Group(); const tube = mesh(new THREE.CylinderGeometry(2.2, 2.2, 140, 16), lam(col), 0.12); tube.position.y = 70 + 1.5; g.add(tube);
  const ring = mesh(new THREE.CylinderGeometry(2.8, 2.8, 1.6, 16), lam('#facc15'), 0.08); ring.position.y = 2.2; g.add(ring);
  const head = box(12, 2.2, 5, lam('#7c3aed'), true, 0.12); head.position.y = 0.4; g.add(head);
  const slot = box(11, 0.1, 3.6, lam('#0f0f14'), false, 0); slot.position.y = -0.72; g.add(slot);
  [-5.2, 5.2].forEach(x => { const wl = mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.6, 12), lam('#1f2937'), 0.05); wl.rotation.x = Math.PI / 2; wl.position.set(x, -0.6, 2.6); g.add(wl); });
  S.scene.add(g); return g; }
function suckLines(lt, x, y, z, k = 1) { const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return; ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = i * 0.63 + 0.2; const ph = (lt * 2.2 + i * 0.13) % 1; const r0 = (1 - ph) * 520 * k + 40, r1 = r0 + 90 * k; ctx.lineWidth = 10; ctx.globalAlpha = ph; ctx.beginPath(); ctx.moveTo(sx + Math.cos(a) * r0, sy + Math.sin(a) * r0 * 0.6 + 60); ctx.lineTo(sx + Math.cos(a) * r1, sy + Math.sin(a) * r1 * 0.6 + 60); ctx.stroke(); } ctx.restore(); }

// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    streetBg(S, 6); const rain = moneyRain(S, { n: 260, x: [-26, 26], z: [-18, 12], top: 20, ground: 60, gz: [-2, 4] });
    const ps = [[-6, 1.5], [-1.5, 2.0], [3.5, 1.4], [8, 1.8]].map(([x, z], i) => { const c = makeChar(HUMANS[i]); c.g.position.set(x, 0, z); c.g.rotation.y = (i - 1.5) * 0.3; S.scene.add(c.g); return c; });
    return (lt, d) => { rain.update(lt + 3); ps.forEach((c, i) => { c.head.rotation.x = -0.55; c.armL.rotation.x = c.armR.rotation.x = -2.7 + Math.sin(lt * 8 + i) * 0.25; c.armL.rotation.z = -0.4; c.armR.rotation.z = 0.4; c.g.position.y = Math.abs(Math.sin(lt * 6 + i)) * 0.2; });
      const p = ease(clamp(lt / d)); look(lerp(-4, 0.5, p), lerp(13, 5.5, p), lerp(36, 16, p), lerp(-1, 0.5, p), lerp(9, 5, p), -2); };
  },
  cloudsUp(S) {
    streetBg(S, 8, { cy: 18 }); const rain = moneyRain(S, { n: 300, x: [-14, 14], z: [-12, 8], top: 17, speed: 2.8 });
    return (lt, d) => { rain.update(lt + 6); const p = ease(clamp(lt / d)); look(Math.sin(lt * 0.6) * 0.8, 1.4, lerp(15, 13, p), 0, lerp(15, 9, p), -6); };
  },
  billFace(S) {
    streetBg(S, 10); const rain = moneyRain(S, { n: 120, x: [-12, 12], z: [-10, 6], top: 18 }); const c = makeChar({ ...HUMANS[1], expr: 'neutral' }); c.g.position.set(0, 0, 1.6); S.scene.add(c.g);
    const b = bill(1.6); S.scene.add(b); const T = 0.75;
    post = (lt) => { if (lt > T + 0.05 && lt < T + 0.5) shockLines(...proj(0, 3.1, 2.2).slice(0, 2), lt); if (lt > T + 0.9) sparkleAt([[0.9, 3.8, 2.2], [-0.8, 3.4, 2.2], [0.3, 4.4, 2.0]], lt, 1); };
    return (lt, d) => { rain.update(lt + 9); c.head.rotation.x = lt < T ? -0.45 : lerp(-0.45, 0, clamp((lt - T) / 0.3));
      S.scene.updateMatrixWorld(true); const tgt = c.head.localToWorld(V(0, 0.6, 0.62));
      if (lt < T) { const k = lt / T; b.position.set(lerp(1.6, tgt.x, k) + Math.sin(lt * 7) * 0.4 * (1 - k), lerp(7.5, tgt.y, easeIn(k)), lerp(2.2, tgt.z, k)); b.rotation.set(Math.sin(lt * 9) * 1.2 * (1 - k), Math.sin(lt * 5) * 0.8 * (1 - k), 0); }
      else if (lt < T + 0.9) { b.position.copy(tgt); b.rotation.set(-c.head.rotation.x * -1, 0, 0.1); b.rotation.x = c.head.rotation.x; c.g.position.y = lt < T + 0.2 ? -back((lt - T) / 0.2) * 0.1 : 0; c.armL.rotation.x = c.armR.rotation.x = lerp(0, -1.0, clamp((lt - T) / 0.3)); c.setExpr('shock'); }
      else { const k = clamp((lt - T - 0.9) / 0.35); b.position.set(tgt.x + k * 1.2, tgt.y + k * 1.0, tgt.z + 0.3); b.rotation.set(0, -k * 1.5, k); c.armR.rotation.x = lerp(-1.0, -2.6, k); c.armL.rotation.x = -0.3; c.setExpr('smile'); }
      look(lerp(0.6, 0.2, ease(clamp(lt / d))), 3.2, lerp(8.2, 7.0, ease(clamp(lt / d))), 0, 2.95, 1.6); };
  },
  witnessShout(S) {
    streetBg(S, 9); const rain = moneyRain(S, { n: 160, x: [-14, 14], z: [-10, 7], top: 18, ground: 30, gz: [0, 4] });
    const w = makeChar(WITNESS); w.g.position.set(0, 0, 1.6); S.scene.add(w.g);
    const bg = makeChar(HUMANS[5]); bg.g.rotation.y = Math.PI / 2; S.scene.add(bg.g); const bb = bucket(0.8, BCOL[1]); holdBucketUp(bg, bb);
    post = (lt) => { if (lt > 0.4 && lt < 1.0) shockLines(W / 2, proj(0, 3.0, 1.6)[1], lt, '#fde047'); };
    return (lt) => { rain.update(lt + 12); const T = 0.4; bg.g.position.set(-8 + lt * 3.5, 0, -1.0); bg.walk(lt, 0.6); bg.armL.rotation.x = bg.armR.rotation.x = -3.0;
      if (lt < T) { w.setExpr('neutral'); w.head.rotation.x = -0.4; } else { w.setExpr('shock'); w.head.rotation.x = lerp(-0.4, 0, clamp((lt - T) / 0.1)); w.armL.rotation.z = -1.9 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 1.9 + Math.sin(lt * 12) * 0.2; w.g.position.y = lt < T + 0.2 ? back((lt - T) / 0.2) * 0.2 : Math.max(0, 0.2 - (lt - T - 0.2) * 0.3); }
      look(0.4, 3.1, lerp(9.0, 6.6, easeOut(clamp(lt / 1.2))), 0, 2.95, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  bucketStreet(S) {
    streetBg(S, 14); const rain = moneyRain(S, { n: 220, x: [-16, 16], z: [-8, 8], top: 18, ground: 40, gz: [0.5, 4] });
    const ps = [-7, -3.5, 0, 3.5, 7].map((x, i) => { const c = makeChar(HUMANS[i]); c.g.position.set(x, 0, 1.6 + (i % 2) * 0.5); S.scene.add(c.g); const b = bucket(0, BCOL[i]); holdBucketUp(c, b); return { c, b }; });
    return (lt, d) => { rain.update(lt + 15); ps.forEach(({ c, b }, i) => { b.setFill(clamp(0.15 + lt * 0.35 + i * 0.08)); c.g.position.y = Math.abs(Math.sin(lt * 5 + i * 1.3)) * 0.18; c.head.rotation.y = Math.sin(lt * 2 + i) * 0.25; c.head.rotation.x = -0.3; c.setExpr(i % 2 ? 'smile' : 'smug'); b.rotation.z = Math.sin(lt * 5 + i) * 0.08; });
      const x = lerp(-5, 3.5, ease(clamp(lt / d))); look(x, 4.2, 12.5, x + 0.5, 3.0, 1.6); };
  },
  bucketKid(S) {
    streetBg(S, 18); const rain = moneyRain(S, { n: 120, x: [-10, 10], z: [-8, 6], top: 16 });
    const k = makeChar({ shirt: '#facc15', pants: '#2563eb', hair: '#111', expr: 'smile', skin: '#8d5a3b', cap: '#dc2626', scale: 0.72 }); k.g.position.set(0, 0, 1.6); S.scene.add(k.g);
    const b = bucket(1.0, '#ec4899'); b.position.set(0, 1.15, 0.85); b.scale.setScalar(1.15); k.g.add(b); k.armL.rotation.x = k.armR.rotation.x = -1.1;
    const over = []; for (let i = 0; i < 10; i++) { const o = bill(0.7); S.scene.add(o); over.push(o); }
    post = (lt) => sparkleAt([[0.8, 2.9, 2.6], [-0.7, 2.5, 2.6], [0.1, 3.4, 2.4], [-1.1, 1.6, 2.4]], lt, 1.1);
    return (lt, d) => { rain.update(lt + 18); const j = Math.abs(Math.sin(lt * 6)); k.g.position.y = j * 0.45; const sq = j < 0.2 ? (0.2 - j) * 0.6 : 0; k.g.scale.set(0.72 * (1 + sq), 0.72 * (1 - sq), 0.72 * (1 + sq));
      over.forEach((o, i) => { const a = ((lt * 1.4 + i / 10) % 1); o.position.set((i % 2 ? 1 : -1) * (0.3 + a * 1.4), k.g.position.y + 2.05 + Math.sin(a * Math.PI) * 0.6 - a * a * 2.4, 2.3 + (i % 3) * 0.1); o.rotation.set(a * 6, i, a * 4); });
      look(lerp(0.8, 0.3, ease(clamp(lt / d))), 2.4, lerp(7.2, 6.2, ease(clamp(lt / d))), 0, 1.9, 1.6); };
  },
  weatherTV(S) {
    room(S, 16, 14, 7, '#1e3a8a', '#334155', { light: 24 });
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(8, 4.5), new THREE.MeshBasicMaterial({ map: canvasTex(1024, 576, g => {
      const gr = g.createLinearGradient(0, 0, 0, 576); gr.addColorStop(0, '#38bdf8'); gr.addColorStop(1, '#bae6fd'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 576);
      g.fillStyle = '#4ade80'; g.strokeStyle = '#14532d'; g.lineWidth = 10; g.beginPath(); g.moveTo(80, 520); g.bezierCurveTo(160, 330, 420, 360, 520, 300); g.bezierCurveTo(700, 240, 900, 330, 980, 520); g.closePath(); g.fill(); g.stroke();
      [[230, 170], [520, 130], [800, 180]].forEach(([x, y]) => { g.fillStyle = '#ffffff'; g.strokeStyle = '#0f172a'; g.lineWidth = 8; g.beginPath(); g.arc(x - 50, y + 10, 45, 0, 7); g.arc(x, y - 15, 60, 0, 7); g.arc(x + 55, y + 10, 45, 0, 7); g.fill(); g.fillStyle = '#16a34a'; g.font = '900 70px Cap'; g.textAlign = 'center'; g.textBaseline = 'middle'; [-50, 10, 60].forEach((dx, i) => g.fillText('$', x + dx, y + 110 + (i % 2) * 40)); });
      g.fillStyle = '#0f172a'; g.fillRect(0, 0, 1024, 80); g.fillStyle = '#fde047'; g.font = '900 56px Cap'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText("TODAY'S FORECAST", 512, 42);
    }) }));
    scr.position.set(2.4, 3.6, -6.85); S.scene.add(scr); const fr = box(8.4, 4.9, 0.1, lam('#0f172a'), false, 0.04); fr.position.set(2.4, 3.6, -6.95); S.scene.add(fr);
    const desk = box(3.4, 1.2, 1.2, lam('#0ea5e9')); desk.position.set(-5, 0.6, -3.5); S.scene.add(desk);
    const f = makeChar(CASTER); f.g.position.set(-1.0, 0, -2.6); f.g.rotation.y = 0.2; S.scene.add(f.g);
    const cam3 = new THREE.Group(); const cb = box(1.0, 0.8, 1.4, lam('#111827')); cb.position.y = 3; cam3.add(cb); const lg = box(0.15, 2.6, 0.15, lam('#374151'), false, 0.03); lg.position.y = 1.3; cam3.add(lg); cam3.position.set(6.2, 0, 2.5); cam3.rotation.y = 0.6; S.scene.add(cam3);
    post = (lt) => { for (let i = 0; i < 5; i++) { const ph = (lt * 0.7 + i * 0.21) % 1; const [x, y, z] = proj(-1.0 + i * 1.5, 5.4 - ph * 3.4, -6.8); if (z < 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(lt * 4 + i) * 0.6); ctx.fillStyle = '#86efac'; ctx.strokeStyle = '#14532d'; ctx.lineWidth = 5; ctx.fillRect(-26, -13, 52, 26); ctx.strokeRect(-26, -13, 52, 26); ctx.restore(); } } };
    return (lt, d) => { const k = clamp((lt - 0.3) / 0.4); f.armR.rotation.z = lerp(0, 1.45, back(k)); f.armR.rotation.x = -0.2; f.head.rotation.y = lt > 1.0 ? 0.25 : 0; f.armL.rotation.x = Math.sin(lt * 3) * 0.15;
      const p = ease(clamp(lt / d)); look(lerp(-0.4, 0.4, p), 3.5, lerp(8.2, 6.8, p), lerp(0.1, 0.6, p), 3.1, -3.5); };
  },
  mapClose(S) {
    const step = SHOTS.weatherTV(S);
    return (lt, d) => { step(lt + 1.6, d); const p = ease(clamp(lt / d)); look(lerp(0.6, 1.4, p), 3.5, lerp(4.0, 3.0, p), lerp(0.8, 1.8, p), 3.4, -6.8); };
  },
  reporterNormal(S) {
    streetBg(S, 6); const rain = moneyRain(S, { n: 180, x: [-14, 14], z: [-10, 8], top: 18, ground: 40, gz: [0, 4] }); const r = reporter(0, 2.0); S.scene.add(r.g);
    const run = makeChar(HUMANS[2]); run.g.rotation.y = -Math.PI / 2; S.scene.add(run.g); const rb = bucket(0.7, BCOL[3]); rb.position.set(0, -1.6, 0.3); run.armR.add(rb);
    const run2 = makeChar(HUMANS[3]); run2.g.rotation.y = Math.PI / 2; S.scene.add(run2.g); const rb2 = bucket(0.4, BCOL[0]); holdBucketUp(run2, rb2);
    return (lt, d) => { rain.update(lt + 21); run.g.position.set(9 - lt * 5, 0, -1.2); run.walk(lt * 1.4, 0.8); run.armR.rotation.x = -0.3; run2.g.position.set(-10 + lt * 4.5, 0, 5.5); run2.walk(lt * 1.3, 0.8); run2.armL.rotation.x = run2.armR.rotation.x = -3.0;
      r.armL.rotation.x = Math.sin(lt * 3) * 0.12; r.head.rotation.y = Math.sin(lt * 1.3) * 0.06;
      const p = ease(clamp(lt / d)); look(lerp(1.2, 0.3, p), 3.2, lerp(9.0, 7.4, p), 0, 2.9, 2.0); };
  },
  reporterBill(S) {
    streetBg(S, 6); const rain = moneyRain(S, { n: 120, x: [-12, 12], z: [-10, 4], top: 16 }); const r = reporter(0, 2.0); S.scene.add(r.g);
    const b = bill(1.25); S.scene.add(b); const b2 = bill(1.0); S.scene.add(b2); const T = 0.4, T2 = 1.15;
    post = (lt) => { if (lt > T && lt < T + 0.35) shockLines(W / 2, proj(0, 3.05, 2.5)[1], lt); };
    return (lt, d) => { rain.update(lt + 24); S.scene.updateMatrixWorld(true);
      const tgt = r.head.localToWorld(V(0, 0.62, 0.6)); if (lt < T) { const k = lt / T; b.position.set(lerp(-1.5, tgt.x, k), lerp(6, tgt.y, k), lerp(2.6, tgt.z, k)); b.rotation.set(Math.sin(lt * 12) * (1 - k), 0, Math.sin(lt * 7) * (1 - k)); } else { b.position.copy(tgt); b.rotation.set(0, 0, 0.08 + Math.sin((lt - T) * 30) * 0.06 * Math.max(0, 1 - (lt - T) * 4)); }
      const mt = r.armR.localToWorld(V(0, -1.35, 0.9)); if (lt < T2) { const k = (lt - 0.3) / (T2 - 0.3); b2.position.set(lerp(1.8, mt.x, clamp(k)), lerp(7, mt.y + 0.1, clamp(k)), mt.z); b2.rotation.set(Math.sin(lt * 10), 0, 0.3); } else { b2.position.set(mt.x, mt.y + 0.08, mt.z); b2.rotation.set(-1.3, 0.5, 0); }
      r.g.position.y = lt > T && lt < T + 0.15 ? -0.05 : 0;
      look(0.15, 3.05, lerp(6.4, 5.9, ease(clamp(lt / d))), 0, 2.95, 2.0); };
  },
  wheelbarrowPush(S) {
    streetBg(S, 22); const rain = moneyRain(S, { n: 140, x: [-14, 26], z: [-8, 6], top: 18, ground: 40, gz: [0.5, 4] });
    const L = makeChar(LARRY); L.g.rotation.y = Math.PI / 2; S.scene.add(L.g); const wb = wheelbarrow(); S.scene.add(wb);
    const drops = []; for (let i = 0; i < 8; i++) { const o = bill(0.9); S.scene.add(o); drops.push(o); }
    const watcher = makeChar({ ...HUMANS[4], expr: 'shock' }); watcher.g.position.set(9, 0, -0.6); watcher.g.rotation.y = -0.6; S.scene.add(watcher.g);
    return (lt, d) => { rain.update(lt + 27); const x = -3 + lt * 2.2; L.g.position.set(x, 0, 1.8); L.walk(lt * 1.2, 0.5); L.armL.rotation.x = L.armR.rotation.x = -0.75; L.g.rotation.z = -0.1; L.setExpr('smug'); wb.position.set(x + 2.5, Math.abs(Math.sin(lt * 9)) * 0.06, 1.8); wb.wheel.rotation.z = -lt * 5; wb.rotation.z = 0.08;
      drops.forEach((o, i) => { const a = (lt * 1.2 + i / 8) % 1; o.position.set(x + 2.0 - a * 2.5, 2.8 + a * 0.4 - a * a * 2.9, 1.8 + (i % 3 - 1) * 0.4); o.rotation.set(a * 7, i, a * 5); });
      watcher.head.rotation.y = lerp(-0.4, 0.3, clamp(lt / d)); watcher.armL.rotation.x = -0.4;
      look(x + 1.3, 3.4, 13.0, x + 1.3, 2.1, 1.6); };
  },
  mansionWide(S) {
    town(S, { rows: [[-30, 7]], minF: 2, maxF: 3, seed: 4 }); moneyClouds(S, 24); tree(S, -12, -4, 1.2); tree(S, 12, -5, 1.3); mansion(S, 0, -10);
    const rain = moneyRain(S, { n: 140, x: [-16, 16], z: [-14, 8], top: 22, ground: 30, gz: [2, 8] });
    const ag = makeChar({ ...AGENT, spk: null }); ag.g.position.set(1.6, 0, 1.6); ag.g.rotation.y = -0.4; S.scene.add(ag.g);
    const L = makeChar(LARRY); L.g.rotation.y = Math.PI / 2; S.scene.add(L.g); const wb = wheelbarrow(); S.scene.add(wb);
    return (lt, d) => { rain.update(lt + 30); const k = easeOut(clamp(lt / 1.4)); const x = lerp(-12, -4.5, k); L.g.position.set(x, 0, 3.0); if (k < 0.98) L.walk(lt * 1.2, 0.5); else { L.legL.rotation.x = L.legR.rotation.x = 0; L.g.position.y = 0; } L.armL.rotation.x = L.armR.rotation.x = -0.75; L.setExpr('smug'); wb.position.set(x + 2.5, 0, 3.0); wb.wheel.rotation.z = -x * 2.2;
      ag.armL.rotation.z = lt > 1.0 ? -0.3 : 0; ag.head.rotation.y = lerp(0, -0.5, clamp((lt - 0.4) / 0.5));
      const p = ease(clamp(lt / d)); look(lerp(-4, -1.5, p), lerp(1.4, 1.8, p), lerp(20, 15.5, p), lerp(-1.5, -0.5, p), lerp(5.5, 4.2, p), -4); };
  },
  agentLine(S) {
    town(S, { rows: [[-30, 7]], minF: 2, maxF: 3, seed: 4 }); moneyClouds(S, 24); mansion(S, 0, -10); const rain = moneyRain(S, { n: 90, x: [-10, 10], z: [-10, 3], top: 18, ground: 20, gz: [1, 6] });
    const ag = makeChar(AGENT); ag.g.position.set(1.0, 0, 1.0); ag.g.rotation.y = -0.45; S.scene.add(ag.g); const ck = cookie(1.1); ck.position.set(0, -1.3, 0.35); ag.armR.add(ck);
    const L = makeChar(LARRY); L.g.position.set(-2.0, 0, 4.4); L.g.rotation.y = Math.PI * 0.78; S.scene.add(L.g); const wb = wheelbarrow(); wb.position.set(-4.6, 0, 4.2); wb.rotation.y = -0.4; S.scene.add(wb);
    post = (lt) => { if (lt > 0.7) { const q = ag.armR.localToWorld(V(0, -1.3, 0.6)); sparkleAt([[q.x + 0.3, q.y + 0.4, q.z], [q.x - 0.4, q.y + 0.1, q.z]], lt, 0.9); } };
    return (lt, d) => { rain.update(lt + 33); const k = back(clamp((lt - 0.4) / 0.35)); ag.armR.rotation.x = lerp(0, -1.7, k); ag.armR.rotation.z = 0.25; ck.rotation.y = 0.35 - 0.35 * k; ag.head.rotation.z = Math.sin(lt * 2) * 0.04; ag.setExpr(lt > 1.6 ? 'smug' : 'smile');
      L.head.rotation.x = lt > 1.0 ? 0.15 : 0; L.armL.rotation.x = -0.5;
      const p = ease(clamp(lt / d)); look(lerp(-2.0, -1.4, p), 4.3, lerp(10.2, 9.2, p), 0.6, 2.9, 1.0); };
  },
  witnessHand(S) {
    streetBg(S, 9); const rain = moneyRain(S, { n: 220, x: [-14, 14], z: [-10, 8], top: 18, speed: 3.0, ground: 50, gz: [0, 4] }); const w = makeChar({ ...WITNESS, expr: 'shock' }); w.g.position.set(0, 0, 1.8); S.scene.add(w.g);
    const bb = bucket(1.0, BCOL[4]); bb.position.set(0, -1.6, 0.3); w.armR.add(bb);
    const t1 = makeChar(HUMANS[0]); t1.g.rotation.y = Math.PI / 2; S.scene.add(t1.g); const w1 = wheelbarrow(); S.scene.add(w1);
    post = (lt) => { if (lt > 0.4 && lt < 0.9) shockLines(W / 2, proj(0, 3.0, 1.8)[1], lt, '#fde047'); };
    return (lt) => { rain.update(lt + 36); const T = 0.4; w.armL.rotation.x = 0; w.armL.rotation.z = lt > T ? -1.8 + Math.sin(lt * 9) * 0.2 : -0.1; w.armR.rotation.x = lt > T ? -0.6 : 0; w.setExpr(lt < 1.0 ? 'shock' : 'angry'); w.head.rotation.y = Math.sin(lt * 4) * 0.12;
      const x = -12 + lt * 4.5; t1.g.position.set(x, 0, -1.5); t1.walk(lt * 1.3, 0.6); t1.armL.rotation.x = t1.armR.rotation.x = -0.75; w1.position.set(x + 2.5, 0, -1.5); w1.wheel.rotation.z = -lt * 6;
      look(0.3, 3.0, lerp(9.0, 6.4, easeOut(clamp(lt / 1.6))), 0, 2.8, 1.8, lt > T && lt < T + 0.35 ? 0.06 : 0, lt); };
  },
  larryDrop(S) {
    town(S, { rows: [[-30, 7]], minF: 2, maxF: 3, seed: 4 }); moneyClouds(S, 24); mansion(S, 0, -10); const rain = moneyRain(S, { n: 80, x: [-10, 10], z: [-10, 6], top: 18, ground: 20, gz: [1, 6] });
    const L = makeChar({ ...LARRY, expr: 'flat' }); L.g.position.set(-2.2, 0, 3.4); L.g.rotation.y = 0.5; S.scene.add(L.g); const wb = wheelbarrow(); wb.position.set(0.6, 0, 3.6); wb.rotation.y = 0.2; S.scene.add(wb);
    const spill = debrisBills(S, V(1.6, 1.8, 3.8), V(1, 0.6, 0.4), 26);
    post = (lt) => sweat(lt, -1.7, 4.0, 3.9, 0.3);
    return (lt, d) => { rain.update(lt + 39); const T = 0.6; const k = easeIn(clamp((lt - T) / 0.25)); wb.rotation.z = -k * 1.1; wb.position.y = k * 0.3; wb.pile.forEach(p => p.visible = lt < T + 0.2); spill(lt - T - 0.15);
      L.armL.rotation.x = lt < T ? -0.6 : lerp(-0.6, 0, clamp((lt - T) / 0.3)); L.armR.rotation.x = L.armL.rotation.x; L.head.rotation.y = lt > T + 0.4 ? 0.4 : 0; L.setExpr(lt > T + 0.4 ? 'worried' : 'flat');
      const p = ease(clamp(lt / d)); look(lerp(-2.0, -1.4, p), 3.4, lerp(12.0, 11.0, p), -0.9, 2.2, 3.4, lt > T + 0.15 && lt < T + 0.4 ? 0.05 : 0, lt); };
  },
  heliPadShot(S) {
    town(S, { rows: [[-24, 7]], minF: 1, maxF: 3, seed: 7 }); townHall(S, 0, -9); moneyClouds(S, 26); heliPad(S, 4, 2); tree(S, -10, -2, 1.1);
    const rain = moneyRain(S, { n: 120, x: [-16, 16], z: [-12, 10], top: 24, ground: 70, gz: [-1, 6] }); const h = heli(); h.position.set(4, 0, 2); h.rotation.y = 0.5; S.scene.add(h);
    const grd = rain.ps.filter(p => p.fixed);
    return (lt, d) => { rain.update(lt + 42); h.spin(lt * (0.6 + lt * 0.4)); const k = clamp((lt - 0.6) / 1.6); h.position.y = easeIn(k) * 4.5; h.rotation.z = Math.sin(lt * 3) * 0.04 * k; h.pilot.setExpr('worried');
      grd.forEach(p => { const dx = p.x - 4, dz = p.z - 2; const dist = Math.hypot(dx, dz) + 0.1; const push = clamp(lt - 0.3) * 6 / dist; p.b.position.x = p.x + dx / dist * push * 2; p.b.position.z = p.z + dz / dist * push * 2; p.b.position.y = 0.05 + Math.abs(Math.sin(lt * 9 + p.w)) * push * 0.4; p.b.rotation.z = p.rz + lt * 6; });
      const p = ease(clamp(lt / d)); look(lerp(-9, -6.5, p), lerp(2.2, 3.4, p), lerp(15, 13, p), 3.5, lerp(2.6, 4.4, p), 1.5, 0.02, lt); };
  },
  heliRise(S) {
    streetBg(S, 30, { cy: 24 }); const rain = moneyRain(S, { n: 220, x: [-14, 14], z: [-12, 8], top: 23, speed: 2.6 }); const h = heli(); h.rotation.y = Math.PI / 2 - 0.2; S.scene.add(h);
    return (lt, d) => { rain.update(lt + 45); h.spin(lt * 1.4); const y = 7 + lt * 4.2; h.position.set(-1 + lt * 0.5, y, -3); h.rotation.x = -0.12; h.rotation.z = Math.sin(lt * 2) * 0.05;
      look(2.2, 1.5, 9, h.position.x * 0.8, y * 0.85 + 1.5, -3); };
  },
  reporterTrack(S) {
    streetBg(S, 33, { cy: 26 }); const rain = moneyRain(S, { n: 150, x: [-14, 14], z: [-12, 8], top: 24, ground: 40, gz: [0, 4] }); const r = reporter(0, 2.2, Math.PI * 0.85); S.scene.add(r.g); const h = heli(); h.scale.setScalar(0.9); h.rotation.y = Math.PI / 2; S.scene.add(h);
    return (lt, d) => { rain.update(lt + 48); h.spin(lt * 1.4); h.position.set(-4 + lt * 0.6, 10 + lt * 2.4, -8); const k = ease(clamp(lt / 0.8)); r.armR.rotation.x = lerp(-1.3, -2.6, k); r.head.rotation.x = -0.5 * k; r.g.rotation.y = Math.PI * 0.85 + Math.sin(lt * 0.8) * 0.1;
      const p = ease(clamp(lt / d)); look(lerp(2.6, 2.1, p), 1.9, lerp(10.8, 10.0, p), lerp(-1.0, -1.8, p), lerp(6.5, 8.5, p), -4); };
  },
  reporterCam(S) {
    streetBg(S, 33, { cy: 26 }); const rain = moneyRain(S, { n: 140, x: [-14, 14], z: [-10, 6], top: 24, ground: 40, gz: [0, 4] }); const r = reporter(0, 2.2, Math.PI * 0.85); S.scene.add(r.g); const h = heli(); h.scale.setScalar(0.9); h.rotation.y = Math.PI / 2; S.scene.add(h);
    return (lt, d) => { rain.update(lt + 51); h.spin(lt * 1.4); h.position.set(-4.5 + lt * 0.5, 22 + lt * 2.6, -10); const k = easeOut(clamp(lt / 0.45)); r.g.rotation.y = lerp(Math.PI * 0.85, 0, k); r.armR.rotation.x = lerp(-2.2, -1.3, k); r.head.rotation.x = lerp(-0.4, 0, k);
      const z = lerp(9.5, 6.0, ease(clamp((lt - 0.3) / (d - 0.3)))); look(0.2, 3.1, z, 0, 2.95, 2.2); };
  },
  cockpit(S) {
    const h = heli(); S.scene.add(h); const r = rng(4); const puffs = []; for (let i = 0; i < 26; i++) { const c = box(3 + r() * 4, 2 + r() * 2, 3 + r() * 3, lam('#ffffff', { emissive: 0x777777 }), false, 0.1); S.scene.add(c); puffs.push({ c, x: (r() - .5) * 30, z: -6 - r() * 20, ph: r() }); }
    const bs = []; for (let i = 0; i < 20; i++) { const b = bill(1); S.scene.add(b); bs.push({ b, x: (r() - .5) * 14, z: (r() - .5) * 8, ph: r(), w: r() * 6 }); }
    post = (lt) => { sweat(lt, 2.75, 3.4, 0.6, 0.5); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(255,255,255,${0.15 + lt * 0.12})`); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
    return (lt, d) => { h.spin(lt * 1.4); h.position.y = Math.sin(lt * 3) * 0.1; h.rotation.z = Math.sin(lt * 2.3) * 0.05; h.pilot.setExpr('nervous'); h.pilot.head.rotation.y = Math.sin(lt * 3) * 0.4; h.pilot.head.rotation.x = -0.2;
      puffs.forEach(p => { p.c.position.set(p.x, 30 - ((lt * 14 + p.ph * 60) % 60), p.z); });
      bs.forEach(p => { p.b.position.set(p.x + Math.sin(lt * 2 + p.w), 12 - ((lt * 9 + p.ph * 20) % 20), p.z); p.b.rotation.set(lt * 4 + p.w, p.w, lt * 3); });
      look(lerp(8.5, 7.5, ease(clamp(lt / d))), 3.2, 6.5, 2.2, 2.6, 0); };
  },
  cloudBreak(S) {
    skyWorld(S); const h = heli(); h.rotation.y = 0.4; S.scene.add(h); const puff = []; const r = rng(2); for (let i = 0; i < 16; i++) { const c = box(1 + r() * 1.5, 1 + r(), 1 + r() * 1.5, lam('#ffffff', { emissive: 0x777777 }), false, 0.05); S.scene.add(c); puff.push({ c, v: V((r() - .5) * 8, 3 + r() * 5, (r() - .5) * 8) }); }
    const T = 0.5; post = (lt) => { const sh = clamp((lt - 1.2) / 0.8) * 0.45; if (sh > 0) { ctx.fillStyle = `rgba(20,20,60,${sh})`; ctx.fillRect(0, 0, W, H); } };
    return (lt, d) => { h.spin(lt * 1.4); const k = easeOut(clamp(lt / (T + 0.5))); h.position.set(0, lerp(-6, 5, k), 0); h.rotation.z = Math.sin(lt * 2) * 0.05; h.pilot.setExpr(lt > 1.3 ? 'shock' : 'neutral');
      puff.forEach(p => { const t = lt - T * 0.6; if (t < 0) { p.c.visible = false; return; } p.c.visible = true; p.c.position.set(p.v.x * t, -0.5 + p.v.y * t - 4 * t * t, p.v.z * t); p.c.scale.setScalar(Math.max(0.01, 1 - t * 0.5)); });
      const p = ease(clamp(lt / d)); look(lerp(9, 7, p), lerp(3, 5, p), lerp(15, 12, p), 0, lerp(2, 4.5, p), 0, lt > T && lt < T + 0.3 ? 0.06 : 0, lt); };
  },
  pilotShock(S) {
    skyWorld(S); const h = heli(); S.scene.add(h); h.position.y = 4;
    post = (lt) => { ctx.fillStyle = 'rgba(20,20,60,0.25)'; ctx.fillRect(0, 0, W, H); if (lt > 0.35) shockLines(...proj(2.3, 5.8, 0).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { h.spin(lt * 1.4); h.position.y = 4 + Math.sin(lt * 3) * 0.08; const P = h.pilot; P.setExpr(lt > 0.3 ? 'shock' : 'worried'); P.head.rotation.x = lerp(0, -0.35, clamp((lt - 0.3) / 0.3)); P.armL.rotation.x = P.armR.rotation.x = lt > 0.35 ? -2.6 : -1.0;
      const p = ease(clamp(lt / d)); look(lerp(6.6, 5.6, p), 5.9, lerp(1.4, 0.8, p), 2.3, 5.7, 0, lt > 0.35 && lt < 0.6 ? 0.05 : 0, lt); };
  },
  toddlerWide(S) {
    skyWorld(S); const t = toddler(S); const h = heli(); h.rotation.y = Math.PI / 2 + 0.5; h.position.set(-13, 7, 24); S.scene.add(h);
    const spill = []; const r = rng(8); for (let i = 0; i < 70; i++) { const b = bill(2.6); S.scene.add(b); spill.push({ b, dx: (r() - .5) * 2, dz: 0.3 + r() * 1.0, ph: r(), w: r() * 6 }); }
    return (lt, d) => { h.spin(lt * 1.4); h.position.y = 7 + Math.sin(lt * 2.5) * 0.2; const sh = Math.sin(lt * 14); t.box.position.y = 2.05 + sh * 0.12; t.box.rotation.z = sh * 0.18; t.box.rotation.x = -0.35 + Math.cos(lt * 14) * 0.1; t.armL.rotation.x = t.armR.rotation.x = -1.15 + sh * 0.1; t.head.rotation.z = sh * 0.03; t.setExpr('neutral');
      S.scene.updateMatrixWorld(true); const bp = t.box.localToWorld(V(0, -0.1, 0.5));
      spill.forEach(p => { const a = (lt * 0.7 + p.ph) % 1; p.b.position.set(bp.x + p.dx * a * 10 + Math.sin(lt * 3 + p.w) * 1.2, bp.y - a * a * 22 + a * 2, bp.z + p.dz * a * 10); p.b.rotation.set(lt * 3 + p.w, p.w, lt * 2); });
      const p = ease(clamp(lt / d)); look(lerp(-16, -12, p), lerp(10, 12, p), lerp(66, 58, p), lerp(-3, -1, p), lerp(14, 15, p), -24, 0.05, lt); };
  },
  toddlerClose(S) {
    skyWorld(S); const t = toddler(S); const spill = []; const r = rng(9); for (let i = 0; i < 40; i++) { const b = bill(2.6); S.scene.add(b); spill.push({ b, dx: (r() - .5) * 2, dz: 0.3 + r(), ph: r(), w: r() * 6 }); }
    return (lt, d) => { const sh = Math.sin(lt * 9) * (lt < 1.6 ? 1 : 0.3); t.box.position.y = 2.05 + sh * 0.08; t.box.rotation.z = sh * 0.12; t.box.rotation.x = -0.35; t.armL.rotation.x = t.armR.rotation.x = -1.15 + sh * 0.06; t.setExpr(lt > 2.2 ? 'flat' : 'neutral'); t.head.rotation.x = 0.08;
      S.scene.updateMatrixWorld(true); const bp = t.box.localToWorld(V(0, -0.1, 0.5)); spill.forEach(p => { const a = (lt * 0.5 + p.ph) % 1; p.b.position.set(bp.x + p.dx * a * 10, bp.y - a * a * 22 + a * 2, bp.z + p.dz * a * 10); p.b.rotation.set(lt * 3 + p.w, p.w, lt * 2); });
      const p = ease(clamp(lt / d)); look(lerp(5, 3, p), 21, lerp(32, 26, p), 0, 19, -26); };
  },
  holdReact(S) {
    skyWorld(S); const h = heli(); S.scene.add(h); h.position.y = 4; h.pilot.setExpr('flat'); h.pilot.head.rotation.x = -0.3;
    post = (lt) => { ctx.fillStyle = 'rgba(20,20,60,0.25)'; ctx.fillRect(0, 0, W, H); sweat(lt, 2.5, 6.2, 0.3, 0.3); };
    return (lt, d) => { h.spin(lt * 1.4); look(5.5 - lt * 0.1, 5.8, 0.6, 2.3, 5.7, 0); };
  },
  vacuumDescend(S) {
    skyWorld(S); const t = toddler(S); const v = vacuumTube(S); v.position.set(22, 90, -12);
    const T = 0.3;
    post = (lt) => { if (lt > 0.9) suckLines(lt, 22, v.position.y - 1, -12, 0.6); };
    return (lt, d) => { const k = easeOut(clamp((lt - T) / 1.4)); v.position.y = lerp(90, 0, k); v.rotation.z = Math.sin(lt * 3) * 0.02 * (1 - k);
      t.head.rotation.x = lerp(0, -0.25, clamp(lt / 0.6)); t.head.rotation.y = lerp(0, 0.45, clamp(lt / 0.6)); t.box.rotation.x = -0.35; t.armL.rotation.x = t.armR.rotation.x = -1.0; t.setExpr(lt > 1.3 ? 'smile' : 'neutral');
      const p = ease(clamp(lt / d)); look(lerp(-24, -20, p), 14, lerp(92, 84, p), 8, lerp(20, 17, p), -20, lt > T + 1.2 && lt < T + 1.5 ? 0.15 : 0, lt); };
  },
  vacuumTown(S) {
    streetBg(S, 6, { noClouds: true }); [[-14, -6, 1.8], [14, -4, 1.8], [-4, 4, 1.4], [6, -14, 2.0]].forEach(([x, z, s]) => cloud(S, x, 22, z, s));
    const v = vacuumTube(S); v.position.set(0, 26, -6); const rain = moneyRain(S, { n: 200, x: [-20, 20], z: [-12, 8], top: 20, ground: 90, gz: [-2, 6] });
    const ps = [-6, -2, 3, 7].map((x, i) => { const c = makeChar({ ...HUMANS[i], expr: 'shock' }); c.g.position.set(x, 0, 2.2); S.scene.add(c.g); const b = bucket(1, BCOL[i]); holdBucketUp(c, b); return { c, b }; });
    rain.suck = { x: 0, y: 14.5, z: -6, t0: 0.5, dur: 1.0, spread: 0.9 };
    post = (lt) => { if (lt > 0.3) suckLines(lt, 0, 15, -6, 1); };
    return (lt, d) => { const k = easeOut(clamp(lt / 0.5)); v.position.y = lerp(26, 15.5, k); rain.update(lt + 54); ps.forEach(({ c, b }, i) => { const kk = clamp((lt - 0.6 - i * 0.15) / 0.4); b.setFill(1 - kk); c.head.rotation.x = -0.5; c.g.position.y = Math.abs(Math.sin(lt * 7 + i)) * 0.1 * kk; c.g.rotation.z = Math.sin(lt * 9 + i) * 0.05 * kk; });
      const p = ease(clamp(lt / d)); look(lerp(-2, 0, p), 3.0, lerp(22, 19, p), 0, lerp(9, 10, p), -3, 0.08, lt); };
  },
  mayorHat(S) {
    town(S, { rows: [[-24, 7]], minF: 1, maxF: 3, seed: 7 }); townHall(S, 0, -9); [[-12, -6, 1.6], [10, -10, 1.8]].forEach(([x, z, s]) => cloud(S, x, 24, z, s));
    const rain = moneyRain(S, { n: 60, x: [-10, 10], z: [-6, 6], top: 14, ground: 50, gz: [-2, 5] }); rain.suck = { x: 1, y: 30, z: -8, t0: 0.0, dur: 1.4, spread: 1.2 };
    const m = mayor(); m.g.position.set(0, 0, 1.4); S.scene.add(m.g); const T = 0.55; let hatW = null;
    const aide = makeChar({ ...HUMANS[4], expr: 'shock' }); aide.g.position.set(-3.0, 0, 0.6); aide.g.rotation.y = 0.4; S.scene.add(aide.g);
    return (lt, d) => { rain.update(lt);
      if (lt < T) { m.armR.rotation.x = -2.6; m.armR.rotation.z = Math.sin(lt * 12) * 0.3; m.setExpr('smile'); m.hat.position.y = 1.1 + Math.abs(Math.sin(lt * 20)) * 0.08 * (lt / T); }
      else { if (!hatW) { S.scene.updateMatrixWorld(true); hatW = m.hat.getWorldPosition(V(0, 0, 0)); S.scene.attach(m.hat); } const t = lt - T; m.hat.position.set(hatW.x + t * 1.0, hatW.y + t * 3 + t * t * 7, hatW.z - t * 1.5); m.hat.rotation.set(t * 5, t * 9, t * 3); m.setExpr('shock'); m.armR.rotation.z = 0; m.armL.rotation.x = m.armR.rotation.x = lerp(-0.2, -3.0, clamp(t / 0.2)); m.g.position.y = t > 0.3 ? Math.abs(Math.sin(t * 9)) * 0.35 : 0; }
      aide.head.rotation.x = lt > T ? -0.4 : 0;
      look(0.3, lerp(3.3, 4.0, clamp((lt - T) / 1)), 8.2 - lt * 0.3, 0, lerp(3.1, 4.6, clamp((lt - T) / 1)), 1.4); };
  },
  reporterLower(S) {
    streetBg(S, 6, { noClouds: true }); [[-14, -6, 1.8], [14, -4, 1.8], [6, -14, 2.0]].forEach(([x, z, s]) => cloud(S, x, 22, z, s));
    const rain = moneyRain(S, { n: 30, x: [-8, 8], z: [-6, 4], top: 10, ground: 30, gz: [-2, 5] }); rain.suck = { x: 0, y: 30, z: -6, t0: 0, dur: 1.6, spread: 1.0 };
    const r = reporter(0, 2.2); S.scene.add(r.g); const w = makeChar({ ...WITNESS, expr: 'flat', spk: null }); w.g.position.set(-2.8, 0, -0.4); w.g.rotation.y = 0.3; S.scene.add(w.g);
    const bb = bucket(0, BCOL[4]); bb.position.set(0, -1.5, 0.35); bb.rotation.x = Math.PI; w.armR.add(bb); w.armR.rotation.x = -1.0;
    return (lt, d) => { rain.update(lt); const T = 0.5; const k = easeOut(clamp((lt - T) / 1.0)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 1.6 ? 0.08 : 0; w.armR.rotation.z = Math.sin(lt * 2) * 0.05;
      look(0.2, 3.2, lerp(9.2, 7.8, ease(clamp(lt / d))), 0, lerp(2.9, 2.75, k), 1.0); };
  },
  endCardShot,
};
function debrisBills(S, origin, dir, n = 20) {
  const r = rng(n * 7); const ps = [];
  for (let i = 0; i < n; i++) { const b = bill(1); b.visible = false; S.scene.add(b); ps.push({ b, v: V(dir.x * (2 + r() * 3) + (r() - .5) * 3, 2 + r() * 4, dir.z * (2 + r() * 3) + (r() - .5) * 3), rx: r() * 10, ry: r() * 10 }); }
  return (t) => ps.forEach(p => { if (t < 0) { p.b.visible = false; return; } p.b.visible = true; const y = origin.y + p.v.y * t - 6 * t * t; p.b.position.set(origin.x + p.v.x * t * 0.8, Math.max(0.06, y), origin.z + p.v.z * t * 0.8); if (y > 0.06) p.b.rotation.set(p.rx * t, p.ry * t, 0); else p.b.rotation.set(-Math.PI / 2, 0, p.rx); });
}

const PLAN = [
  ['townWide', 0], ['cloudsUp', 2.0], ['billFace', 3.4], ['witnessShout', 5.2], ['bucketStreet', 7.4], ['bucketKid', 9.4],
  ['weatherTV', 11.1], ['mapClose', 12.7], ['reporterNormal', 14.4], ['reporterBill', 16.9],
  ['wheelbarrowPush', 19.0], ['mansionWide', 21.2], ['agentLine', 23.4], ['witnessHand', 25.9], ['larryDrop', 28.0],
  ['heliPadShot', 29.6], ['heliRise', 31.6], ['reporterTrack', 33.6], ['reporterCam', 35.6],
  ['cockpit', 39.2, { sky: '#e5e7eb', fogNear: 4, fogFar: 40, noGround: true }], ['cloudBreak', 40.9, { noGround: true, sky: '#8ecbff', fogNear: 150, fogFar: 450 }], ['pilotShock', 43.0, { noGround: true, sky: '#8ecbff', fogNear: 150, fogFar: 450 }],
  ['toddlerWide', 44.4, { noGround: true, sky: '#8ecbff', fogNear: 150, fogFar: 450 }], ['toddlerClose', 46.2, { noGround: true, sky: '#8ecbff', fogNear: 150, fogFar: 450 }], ['holdReact', 48.7, { noGround: true, sky: '#8ecbff', fogNear: 150, fogFar: 450 }],
  ['vacuumDescend', 50.0, { noGround: true, sky: '#8ecbff', fogNear: 150, fogFar: 450 }], ['vacuumTown', 52.2], ['mayorHat', 54.2], ['reporterLower', 56.0],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['MONEY', 'CLOUDS', 'NOBODY', 'WHY', 'HUZZ', 'SHOT', 'BUCKET', 'TWENTIES', 'NORMAL', 'LARRY', 'MANSION', 'WHEELBARROW', 'COOKIES', 'HAND', 'HELICOPTER', 'EXPLANATION', 'SOMETHING', 'MOM', 'AGAIN', 'VACUUM']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], f: ['WEATHER', '#7dd3fc'], e: ['SELLER', '#f9a8d4'], t: ['GIANT TODDLER', '#fde047'], m: ['MOM', '#fca5a5'] };
