// ================= Episode 26: Everyone swaps voices =================
const gM = (c) => new THREE.MeshBasicMaterial({ color: c });
function putC(S, c, x, z, ry = 0, y = 0) { c.g.position.set(x, y, z); c.g.rotation.y = ry; S.scene.add(c.g); return c; }
const NG = { noGround: true };

// ---------- 2D effects ----------
function waves2D(x, y, lt, col = '#fde047', n = 3, sp = 1) { ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const ph = (lt * 1.6 * sp + i / n) % 1; ctx.globalAlpha = 1 - ph; ctx.strokeStyle = '#111'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(x, y, 50 + ph * 170, -0.7, 0.7); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke(); } ctx.restore(); }
function glitch(lt, a = 1) { ctx.save(); for (let i = 0; i < 9; i++) { const y = ((i * 263 + Math.floor(lt * 20) * 131) % H); const h = 10 + (i * 37) % 40; ctx.globalAlpha = 0.35 * a; ctx.fillStyle = ['#22d3ee', '#f472b6', '#a3e635'][i % 3]; ctx.fillRect(0, y, W, h); } ctx.globalAlpha = 0.12 * a; for (let i = 0; i < 300; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#000'; ctx.fillRect((i * 97 + lt * 9000) % W, (i * 211 + lt * 7000) % H, 6, 6); } ctx.restore(); }
function frost(x, y, lt, k = 1) { ctx.save(); for (let i = 0; i < 10; i++) { const ph = (lt * 0.9 + i / 10) % 1; const a = i * 0.63; ctx.globalAlpha = 0.8 * (1 - ph); ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#111'; ctx.lineWidth = 3; const xx = x + Math.cos(a) * ph * 220 * k, yy = y + Math.sin(a) * ph * 160 * k - ph * 60; ctx.beginPath(); for (let j = 0; j < 6; j++) { const an = j * Math.PI / 3; ctx.moveTo(xx, yy); ctx.lineTo(xx + Math.cos(an) * 16 * k, yy + Math.sin(an) * 16 * k); } ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 5; ctx.stroke(); } ctx.restore(); }
function spotGlow(x, y, a = 0.5) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 40, x, y, 640); g.addColorStop(0, `rgba(255,244,200,${a})`); g.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }

// ---------- characters ----------
function engineer(o = {}) {
  const c = makeChar({ shirt: '#111827', pants: '#1f2937', hair: '#7c2d12', skin: '#c68642', expr: 'flat', spk: 'e', collar: '#111827', belt: '#111827', shoes: '#f97316', ...o });
  const hood = box(1.2, 0.55, 0.45, lam('#111827')); hood.position.set(0, 0.2, -0.62); c.head.add(hood);
  [-1, 1].forEach(s => { const st = box(0.06, 0.55, 0.05, lam('#f97316'), false, 0.015); st.position.set(s * 0.18, 2.0, 0.35); c.g.add(st); });
  const pk = box(0.8, 0.3, 0.05, lam('#1f2937'), false, 0.02); pk.position.set(0, 1.5, 0.35); c.g.add(pk);
  const hb = box(1.24, 0.14, 0.26, lam('#111'), false, 0.02); hb.position.y = 1.2; c.head.add(hb);
  [-1, 1].forEach(s => { const cup = box(0.24, 0.56, 0.56, lam('#f97316'), false, 0.03); cup.position.set(s * 0.66, 0.6, 0); c.head.add(cup); });
  // expressive square eyebrows sit on the face texture; add a thick unibrow block for silhouette
  return c;
}
const singer = (o = {}) => makeChar({ shirt: '#7e22ce', dress: '#7e22ce', pants: '#581c87', hair: '#111', long: true, bun: true, lashes: true, skin: '#8d5a3b', expr: 'smile', spk: 'g', collar: '#e9d5ff', shoes: '#581c87', ...o });
function juiceBox() { const g = new THREE.Group(); const b = box(0.3, 0.42, 0.22, lam('#f97316'), false, 0.02); g.add(b); const s = box(0.05, 0.3, 0.05, lam('#f8fafc'), false, 0.01); s.position.set(0.08, 0.32, 0); s.rotation.z = -0.3; g.add(s); return g; }
function sodaCan(col = '#ef4444') { const m = mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.42, 10), lam(col), 0.025); return m; }

// ---------- props & sets ----------
function playground(S) {
  sidewalk(S); town(S, { rows: [[-12, 7], [-24, 7]], minF: 1, maxF: 2, seed: 9, spacing: 9 }); tree(S, -11, -4, 0.8); tree(S, 12, -6, 0.8); lamp(S, -9, 3.1); [[-14, -10, 1.6], [12, -14, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 20, cz, s));
  const sand = box(9, 0.1, 6, lam('#fde68a'), false, 0); sand.position.set(1, 0.05, -1.8); S.scene.add(sand);
  // slide: platform + ladder + chute
  const plat = box(1.6, 0.2, 1.6, lam('#2563eb')); plat.position.set(-2.0, 2.6, -2.2); S.scene.add(plat);
  [[-2.7, -2.9], [-1.3, -2.9], [-2.7, -1.5], [-1.3, -1.5]].forEach(([x, z]) => { const p = box(0.16, 3.6, 0.16, lam('#facc15'), true, 0.03); p.position.set(x, 1.8, z); S.scene.add(p); });
  const roof = mesh(new THREE.ConeGeometry(1.3, 1.0, 4), lam('#ef4444'), 0.05); roof.rotation.y = Math.PI / 4; roof.position.set(-2.0, 4.1, -2.2); S.scene.add(roof);
  for (let i = 0; i < 5; i++) { const r = box(0.9, 0.08, 0.1, lam('#facc15'), false, 0.02); r.position.set(-2.0, 0.5 + i * 0.5, -3.05); S.scene.add(r); }
  const chute = box(4.6, 0.14, 1.2, lam('#f97316')); chute.position.set(0.9, 1.5, -2.2); chute.rotation.z = -0.5; S.scene.add(chute);
  [-0.62, 0.62].forEach(dz => { const rl = box(4.6, 0.28, 0.1, lam('#ea580c'), false, 0.02); rl.position.set(0.9, 1.65, -2.2 + dz); rl.rotation.z = -0.5; S.scene.add(rl); });
  // swings
  const top = box(5, 0.2, 0.2, lam('#16a34a')); top.position.set(6.5, 3.8, -3.2); S.scene.add(top);
  [4.0, 9.0].forEach(x => { [-0.6, 0.6].forEach(dz => { const l = box(0.18, 3.9, 0.18, lam('#16a34a'), true, 0.03); l.position.set(x, 1.9, -3.2 + dz); l.rotation.x = dz * 0.25; S.scene.add(l); }); });
  const swings = [5.5, 7.5].map(x => { const g = new THREE.Group(); g.position.set(x, 3.7, -3.2); [-0.35, 0.35].forEach(dx => { const ch = box(0.04, 2.7, 0.04, lam('#6b7280'), false, 0); ch.position.set(dx, -1.35, 0); g.add(ch); }); const st = box(0.9, 0.1, 0.5, lam('#111827'), false, 0.02); st.position.y = -2.7; g.add(st); S.scene.add(g); return g; });
  const bench = box(3, 0.25, 0.9, lam('#92400e')); bench.position.set(-6.5, 0.95, -0.6); S.scene.add(bench); [-7.7, -5.3].forEach(x => { const l = box(0.2, 0.9, 0.8, lam('#57301a'), false, 0.02); l.position.set(x, 0.45, -0.6); S.scene.add(l); });
  return { swings, tick(lt) { swings.forEach((s, i) => s.rotation.x = Math.sin(lt * 2.2 + i * 2) * 0.35); } };
}
// slide path: top (-1.0, 2.75) to bottom (3.0, 0.45)
const slideAt = (k) => [lerp(-1.1, 3.0, k), lerp(2.75, 0.55, k)];
function theater(S) {
  S.scene.background.set('#1c0a0a');
  room(S, 18, 18, 10, '#7f1d1d', '#3b0a0a', { light: 14, ceil: '#2a0a0a' });
  const stage = box(14, 1.2, 6, lam('#78350f')); stage.position.set(0, 0.6, -6); S.scene.add(stage);
  const trim = box(14.05, 0.16, 6.05, lam('#facc15'), false, 0.02); trim.position.set(0, 1.16, -6); S.scene.add(trim);
  [-1, 1].forEach(s => { const c = box(3.2, 9, 0.4, lam('#b91c1c')); c.position.set(s * 6.0, 5.4, -4.0); S.scene.add(c); for (let i = 0; i < 4; i++) { const f = box(0.1, 9, 0.45, lam('#991b1b'), false, 0); f.position.set(-1.2 + i * 0.8, 0, 0); c.add(f); } });
  const val = box(15, 1.4, 0.4, lam('#b91c1c')); val.position.set(0, 9.0, -4.0); S.scene.add(val);
  const back = box(9, 8.6, 0.2, lam('#1e1b4b'), false, 0); back.position.set(0, 5.2, -8.8); S.scene.add(back);
  for (let i = 0; i < 12; i++) { const st = box(0.12, 0.12, 0.05, gM('#fde68a'), false, 0); st.position.set(-4 + (i * 2.9) % 8, 3 + (i * 1.7) % 5.5, -8.65); S.scene.add(st); }
  const pool = new THREE.Mesh(new THREE.CircleGeometry(1.8, 24), new THREE.MeshBasicMaterial({ color: '#fef3c7', transparent: true, opacity: 0.45 })); pool.rotation.x = -Math.PI / 2; pool.position.set(0, 1.22, -5.6); S.scene.add(pool);
  const sp = new THREE.PointLight(0xfff1c2, 26, 14, 1.2); sp.position.set(0, 7, -2.5); S.scene.add(sp);
  const seats = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { if (c === 2 || c === 3) { if (r === 2) continue; } const x = -6.2 + c * 2.5 + (c > 2 ? 0.6 : -0.6); const z = 0.5 + r * 2.4; const s = box(1.5, 1.4, 0.5, lam('#991b1b')); s.position.set(x, 1.0, z + 0.55); S.scene.add(s); seats.push([x, z]); }
  return { pool, seats };
}
function audience(S, n = 8, seed = 1, skip = []) { const out = []; const pos = [[-6.8, 0.5], [-4.3, 0.5], [3.7, 0.5], [6.2, 0.5], [-6.8, 2.9], [-1.8, 2.9], [1.2, 2.9], [3.7, 2.9], [6.2, 2.9], [-4.3, 5.3]]; pos.slice(0, n).forEach(([x, z], i) => { if (skip.includes(i)) return; const c = folk(i + seed); seat(c, 0.1); c.g.position.set(x, 0.1, z); c.g.rotation.y = Math.PI; S.scene.add(c.g); out.push(c); }); return out; }
const FADERS = ['MAYOR', 'TIMMY', 'SINGER', 'DUCK', 'FRIDGE', 'MODEM'];
function voiceMixer(S, x = 0, z = -2) {
  const g = new THREE.Group(); g.position.set(x, 0, z); S.scene.add(g);
  const base = box(5.4, 1.2, 1.9, lam('#1f2937')); base.position.y = 0.6; g.add(base);
  const top = new THREE.Group(); top.position.set(0, 1.25, 0); top.rotation.x = 0.28; g.add(top);
  const panel = box(5.4, 0.16, 1.9, lam('#374151')); top.add(panel);
  const knobs = []; const tracks = [];
  FADERS.forEach((nm, i) => { const fx = -2.25 + i * 0.9;
    const tr = box(0.12, 0.04, 1.3, gM('#0f172a'), false, 0); tr.position.set(fx, 0.1, 0.15); top.add(tr);
    const k = box(0.42, 0.2, 0.26, lam(['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#e5e7eb', '#a855f7'][i]), false, 0.03); k.position.set(fx, 0.18, 0.15); top.add(k); knobs.push(k);
    const lb = labelBox(0.84, 0.34, 0.05, [nm], '#f8fafc', '#111', 120); lb.position.set(fx, 0.11, -0.72); lb.rotation.x = -Math.PI / 2; top.add(lb);
    for (let j = 0; j < 2; j++) { const d = box(0.14, 0.08, 0.14, gM(['#f97316', '#4ade80'][j]), false, 0); d.position.set(fx + (j ? 0.2 : -0.2), 0.12, 0.92); top.add(d); } });
  const sign = labelBox(5.6, 1.1, 0.12, ['VOICE MIXER'], '#f97316', '#111', 78); sign.position.set(0, 5.3, -3.7); g.add(sign);
  const vu = Array.from({ length: 10 }, (_, i) => { const b = box(0.24, 1, 0.05, gM(i < 7 ? '#4ade80' : '#f87171'), false, 0); b.position.set(-1.6 + i * 0.36, 3.9, -3.62); g.add(b); return b; });
  const set = (i, v) => { knobs[i].position.z = lerp(0.72, -0.42, v); };
  return { g, knobs, set, vu, tick(lt, lvl = 1) { vu.forEach((b, i) => { const h = Math.max(0.05, (0.2 + 0.6 * Math.abs(Math.sin(lt * 8 + i * 1.1))) * lvl); b.scale.y = h; b.position.y = 3.7 + h * 0.5; }); } };
}
function studio(S) {
  room(S, 14, 12, 7, '#312e81', '#1e1b4b', { light: 22, ceil: '#1e1b4b' });
  for (let i = 0; i < 6; i++) { const p = box(1.6, 1.6, 0.2, lam(i % 2 ? '#4338ca' : '#3730a3'), false, 0.03); p.position.set(-4.5 + (i % 3) * 4.5, 3.0 + Math.floor(i / 3) * 2.0, -5.85); S.scene.add(p); }
  const onair = labelBox(2.4, 0.8, 0.1, ['ON AIR'], '#dc2626', '#ffffff', 120); onair.position.set(4.4, 5.9, -5.8); S.scene.add(onair);
  const rk = box(1.4, 3.2, 1.0, lam('#111827')); rk.position.set(-5.6, 1.6, -4.6); S.scene.add(rk); for (let i = 0; i < 5; i++) { const l = box(0.9, 0.08, 0.05, gM(i % 2 ? '#4ade80' : '#f97316'), false, 0); l.position.set(-5.6, 0.6 + i * 0.55, -4.08); S.scene.add(l); }
  const spk = [-1, 1].map(s => { const b = box(1.0, 1.6, 0.9, lam('#111')); b.position.set(s * 4.2, 2.2, -4.8); S.scene.add(b); const c = mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.1, 14), lam('#4b5563'), 0.02); c.rotation.x = Math.PI / 2; c.position.set(s * 4.2, 2.0, -4.33); S.scene.add(c); return c; });
  const M = voiceMixer(S, 0, -2);
  return { M, onair, tick(lt, lvl = 1) { M.tick(lt, lvl); spk.forEach((c, i) => c.scale.setScalar(1 + Math.max(0, Math.sin(lt * 14 + i)) * 0.12 * lvl)); } };
}
function radioSign(S) { const sg = labelBox(9.2, 1.4, 0.14, ['RADIO STATION'], '#111827', '#f97316', 66); sg.position.set(0, 6.7, -2.8); S.scene.add(sg); }
const HCP = [[-5, 0], [-2.3, 0.8], [2.4, 0.2], [5, 1.0], [-3.8, 2.8], [3.8, 3.0]];
function hallCrowd(S, n = 6, facing = Math.PI, z0 = 3.4) { return Array.from({ length: n }, (_, i) => { const c = folk(i + 1); c.g.position.set(HCP[i][0], 0, z0 + HCP[i][1]); c.g.rotation.y = facing; S.scene.add(c.g); return c; }); }
function dialFolk(S, pts, seed = 0) { return pts.map(([x, z], i) => { const c = folk(i + seed, { expr: 'shock' }); c.g.position.set(x, 0, z); c.g.rotation.y = -x * 0.05; S.scene.add(c.g); return c; }); }
const DIAL = ['BEEEP', 'KSSHH', 'BWEEE', 'DOOO', 'KRRRR', 'BOOP'];

// ---------- shots ----------
const SHOTS = {
  // 0-1.9 wide street at sunrise: residents step out, odd sounds pop above their heads
  townWide(S) {
    street(S, 4); const ps = peds(S, 4, 1, -9);
    post = (lt) => { [['MOO?', 0, 0.3, '#f97316'], ['QUACK!', 1, 0.7, '#38bdf8'], ['BAAA', 2, 1.1, '#a3e635'], ['HONK', 3, 1.4, '#f472b6']].forEach(([t, i, t0, col]) => { const c = ps[i].c.g.position; tag(c.x, 4.4, c.z, t, lt, t0, { size: 36, bg: '#111827', border: col }); }); };
    return (lt, d) => { walkPeds(ps, lt, 1.2); ps.forEach(({ c }, i) => { if (lt > 0.3 + i * 0.4) { c.setExpr('shock'); c.setMouth(Math.sin(lt * 20 + i) > 0); } });
      const p = ease(clamp(lt / d)); look(lerp(-3, 0, p), lerp(6.5, 5.2, p), lerp(17, 13, p), 0, 2.6, -2); };
  },
  // 1.9-3.7 a man yawns on his doorstep and moos; his neighbor drops her watering can
  yawnMoo(S) {
    street(S, 4); flowers(S, 2.2, -1.2, 6);
    const man = putC(S, folk(5, { expr: 'flat', hair: '#111' }), -1.2, -1.0, 0.25); const wom = putC(S, folk(1, { expr: 'smile' }), 2.4, -0.4, -0.6);
    const can = box(0.5, 0.45, 0.35, lam('#16a34a'), false, 0.03); S.scene.add(can);
    post = (lt) => { if (lt > 0.45) { tag(-1.2, 4.5, -1.0, 'MOOOOO', lt, 0.45, { size: 46, bg: '#f8fafc', border: '#111', fg: '#111' }); waves2D(...proj(-0.9, 3.0, -0.4).slice(0, 2), lt, '#ffffff'); } if (lt > 1.1) sweat(lt, 2.0, 3.9, 0.0, 1.1); };
    return (lt, d) => { const y = ease(clamp(lt / 0.5)); man.armL.rotation.z = -2.6 * y; man.armR.rotation.z = 2.6 * y; man.head.rotation.x = -0.25 * y; if (lt > 0.45) { man.setExpr('shock'); man.setMouth(true); man.armL.rotation.z = man.armR.rotation.z = 0; man.armL.rotation.x = man.armR.rotation.x = lerp(0, -2.4, clamp((lt - 0.9) / 0.3)); }
      wom.head.rotation.y = lerp(0, 0.7, ease(clamp((lt - 0.6) / 0.3))); if (lt > 0.8) wom.setExpr('shock');
      const fall = easeIn(clamp((lt - 0.9) / 0.35)); can.position.set(2.8, lerp(1.5, 0.25, fall), 0.1); can.rotation.z = fall * 1.5; wom.armR.rotation.x = lt < 0.9 ? -0.9 : lerp(-0.9, 0, clamp((lt - 0.9) / 0.2));
      const p = ease(clamp(lt / d)); look(lerp(0.2, 0.6, p), lerp(3.6, 3.4, p), lerp(9.5, 8.0, p), 0.6, 2.6, -0.8); };
  },
  // 3.7-5.3 the witness walks out with his coffee and freezes
  witnessFreeze(S) {
    street(S, 6); const w = putC(S, WIT({ expr: 'smile' }), 0, 0.2, 0); const ps = peds(S, 2, 3, -6);
    post = (lt) => { if (lt > 0.4) tag(-6 + lt * 1.2, 4.4, 0.9, 'BAAAA', lt, 0.4, { size: 34, bg: '#111827', border: '#a3e635' }); };
    return (lt, d) => { walkPeds(ps, lt, 1.2);
      if (lt < 0.55) { w.walk(lt, 0.5); w.g.position.z = 0.2 + lt * 1.0; } else { w.setExpr('shock'); w.legL.rotation.x = 0.35; w.legR.rotation.x = -0.35; w.armL.rotation.x = w.armR.rotation.x = 0; w.g.position.y = 0; w.g.position.x = Math.sin(lt * 60) * 0.015; w.head.rotation.y = lerp(0, -0.5, ease(clamp((lt - 0.6) / 0.3))); }
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.4, p), lerp(3.4, 3.2, p), lerp(8.0, 6.6, p), 0, 2.6, -0.5); };
  },
  // 5.3-7.7 close-up: "What in the waffle?!" arms up, shake, shock lines
  witnessShout(S) {
    street(S, 6); const w = putC(S, WIT({ expr: 'shock' }), 0, 0.8, 0);
    post = (lt) => { if (lt > 0.2) shockLines(W / 2, 640, lt - 0.2); };
    return (lt, d) => { const k = back(clamp((lt - 0.15) / 0.3));
      w.armL.rotation.z = lerp(0, -2.5, k) + Math.sin(lt * 20) * 0.08 * k; w.armR.rotation.z = lerp(0, 2.5, k) - Math.sin(lt * 20) * 0.08 * k; w.g.position.y = Math.abs(Math.sin(lt * 9)) * 0.12 * k;
      const p = easeOut(clamp(lt / d)); look(0, lerp(3.3, 3.2, p), lerp(6.4, 5.6, p), 0, 2.85, 0.8, lt > 0.2 && lt < 1.2 ? 0.07 : 0.01, lt); };
  },
  // 7.7-9.4 wide playground: little Timmy climbs to the top of the slide
  playWide(S) {
    const P = playground(S); const t = kid(0, { spk: 'k' }); putC(S, t, -2.0, -2.2, 0.2, 2.7);
    const m1 = putC(S, folk(4), -7.2, -0.6, 0.4); seat(m1, 0.15); const m2 = putC(S, folk(1), -5.8, -0.6, -0.3); seat(m2, 0.15); const sw = kid(3); P.swings[1].add(sw.g); sw.g.position.set(0, -3.5, 0); seat(sw, -3.6); sw.spk = null;
    return (lt, d) => { P.tick(lt); t.armL.rotation.z = -2.6 + Math.sin(lt * 6) * 0.2; t.armR.rotation.z = 2.6 - Math.sin(lt * 6) * 0.2; t.g.position.y = 2.7 + Math.abs(Math.sin(lt * 6)) * 0.12; m1.head.rotation.y = Math.sin(lt * 1.2) * 0.2; m2.armR.rotation.x = -0.6 + Math.sin(lt * 4) * 0.2;
      const p = ease(clamp(lt / d)); look(lerp(6, 4, p), lerp(5.5, 4.6, p), lerp(13, 10.5, p), -0.5, 2.4, -2); };
  },
  // 9.4-10.9 two parents on the bench share a flat look
  parentsStare(S) {
    const P = playground(S); const m1 = putC(S, folk(4, { expr: 'flat' }), -7.2, -0.6, 0.35); seat(m1, 0.15); const m2 = putC(S, folk(1, { expr: 'neutral' }), -5.8, -0.6, 0.1); seat(m2, 0.15);
    post = (lt) => { if (lt > 0.7) sweat(lt, -5.5, 3.6, -0.2, 0.7); };
    return (lt, d) => { P.tick(lt); if (lt > 0.5) m2.setExpr('side'); m1.head.rotation.y = lerp(0, 0.4, ease(clamp((lt - 0.3) / 0.4))); m2.head.rotation.y = lerp(0, -0.35, ease(clamp((lt - 0.6) / 0.3)));
      const p = ease(clamp(lt / d)); look(lerp(-5.6, -6.0, p), lerp(3.2, 3.0, p), lerp(7.4, 6.4, p), -6.5, 2.3, -0.6); };
  },
  // 10.9-12.7 Timmy rockets down the slide, announcing his own play in a huge voice
  kidSlide(S) {
    const P = playground(S); const t = kid(0, { spk: 'k', expr: 'smile' }); S.scene.add(t.g); seat(t, 0);
    const m1 = putC(S, folk(4, { expr: 'shock' }), 6.0, 0.6, -0.6);
    post = (lt) => { if (lt > 0.4 && lt < 1.3) speedLines(lt, 0.4); if (lt > 1.2) { const [x, y] = proj(3.6, 1.6, -2.2); sparks(x, y, lt, 1.2); } tag(t.g.position.x, t.g.position.y + 3.2, -2.2, 'GOOOAL!', lt, 1.25, { size: 44, bg: '#16a34a', border: '#fde047' }); };
    return (lt, d) => { P.tick(lt); const k = easeIn(clamp((lt - 0.2) / 1.0)); const [x, y] = slideAt(k); t.g.position.set(x, y, -2.2); t.g.rotation.set(0, Math.PI / 2 - 0.3, k < 1 ? -0.5 : 0);
      if (k >= 1) { t.g.rotation.z = 0; const j = back(clamp((lt - 1.2) / 0.3)); t.legL.rotation.x = t.legR.rotation.x = lerp(-1.4, 0, j); t.g.position.set(3.3 + j * 0.4, 0.1 + Math.sin(clamp((lt - 1.2) / 0.4) * Math.PI) * 0.6, -2.2); t.g.rotation.y = lerp(Math.PI / 2, 0, j); t.armL.rotation.z = -2.6 * j; t.armR.rotation.z = 2.6 * j; }
      else { t.armL.rotation.z = -2.2; t.armR.rotation.z = 2.2; }
      m1.armL.rotation.x = -0.8; m1.head.rotation.y = 0.5;
      const p = ease(clamp(lt / d)); look(lerp(-0.5, 1.8, p), lerp(3.8, 3.0, p), lerp(8.0, 7.0, p), lerp(0.4, 2.8, p), lerp(2.2, 1.4, p), -2.2); };
  },
  // 12.7-14.3 Timmy at the bottom, juice box as a microphone, fist pumping
  kidMic(S) {
    const P = playground(S); const t = putC(S, kid(0, { spk: 'k', expr: 'smile' }), 3.6, -1.6, -0.15);
    const jb = juiceBox(); jb.position.set(0, -1.2, 0.25); jb.rotation.x = 1.4; t.armR.add(jb); t.armR.rotation.x = -2.5; t.armR.rotation.z = 0.25;
    post = (lt) => { const [x, y] = proj(3.6, 2.3, -1.2); waves2D(x + 60, y, lt, '#fde047'); };
    return (lt, d) => { P.tick(lt); t.armL.rotation.z = -1.2 - Math.abs(Math.sin(lt * 7)) * 1.3; t.g.position.y = Math.abs(Math.sin(lt * 7)) * 0.1; t.head.rotation.y = Math.sin(lt * 2) * 0.12;
      const p = ease(clamp(lt / d)); look(lerp(3.2, 3.0, p), lerp(2.5, 2.3, p), lerp(2.6, 2.0, p), 3.5, 1.9, -1.6); };
  },
  // 14.3-17.1 reporter at the playground: "This was supposed to be a normal day." (pop)
  reporterPlay(S) {
    const P = playground(S); const r = putC(S, reporter(0, 0, 0), 1.0, 1.6, 0);
    const t = putC(S, kid(0, { spk: null, expr: 'smile' }), 4.6, -1.4, -0.5); const jb = juiceBox(); jb.position.set(0, -1.2, 0.25); jb.rotation.x = 1.4; t.armR.add(jb); t.armR.rotation.x = -2.5;
    post = (lt) => { if (lt > 0.1 && lt < 0.5) star(250, 520, 60 * Math.sin((lt - 0.1) / 0.4 * Math.PI) + 10, 1); };
    return (lt, d) => { P.tick(lt); r.head.rotation.y = Math.sin(lt * 1.2) * 0.08; r.armL.rotation.z = -0.15 - Math.sin(lt * 2) * 0.1; t.armL.rotation.z = -1.4 - Math.abs(Math.sin(lt * 7)) * 1.0; t.g.position.y = Math.abs(Math.sin(lt * 7)) * 0.1;
      const p = ease(clamp(lt / d)); look(lerp(0, 0.6, p), lerp(3.5, 3.3, p), lerp(8.4, 7.0, p), 1.6, 2.7, 0); };
  },
  // 17.1-19.0 town hall: the mayor walks out to the podium, crowd waiting
  hallWide(S) {
    podiumSet(S); const M = mayor({ expr: 'smug' }); putC(S, M, 0, -2.6); const cr = hallCrowd(S, 6);
    post = (lt) => { flashes(lt, [[-3, 3.5, 3.4], [2.5, 3.6, 5.6]], 2.2); };
    return (lt, d) => { const k = clamp(lt / 1.4); M.g.position.z = lerp(-2.6, -0.7, ease(k)); if (k < 1) M.walk(lt, 0.4); else { M.legL.rotation.x = M.legR.rotation.x = 0; M.armR.rotation.z = 0.6 + Math.sin(lt * 6) * 0.3; M.armR.rotation.x = -2.4; }
      cr.forEach((c, i) => { c.head.rotation.y = Math.sin(lt * 1.3 + i) * 0.15; c.g.position.y = Math.abs(Math.sin(lt * 3 + i)) * 0.03; });
      const p = ease(clamp(lt / d)); look(lerp(2, 0.5, p), lerp(5.4, 4.8, p), lerp(15, 12, p), 0, 3.0, -1); };
  },
  // 19.0-20.5 over the crowd: the mayor taps the microphone
  podiumPush(S) {
    podiumSet(S); const M = mayor({ expr: 'smug', spk: null }); putC(S, M, 0, -0.7); const cr = hallCrowd(S, 6, Math.PI, 3.0);
    return (lt, d) => { M.armR.rotation.x = -1.6; M.armR.rotation.z = Math.sin(lt * 10) > 0.5 ? 0.25 : 0.05; M.head.rotation.x = 0.08; cr.forEach((c, i) => c.head.rotation.y = Math.sin(lt + i) * 0.1);
      const p = easeOut(clamp(lt / d)); look(lerp(-1.6, -0.8, p), lerp(4.4, 3.9, p), lerp(9.5, 6.5, p), 0, 2.9, -0.7); };
  },
  // 20.5-22.8 close-up: the mayor speaks in a rubber duck squeak
  mayorSpeak(S) {
    podiumSet(S); const M = mayor({ expr: 'smug' }); putC(S, M, 0, -0.7);
    post = (lt) => { ['SQUEAK!', 'SQUEAK!', 'QUACK?'].forEach((t, i) => { const t0 = 0.3 + i * 0.6; if (lt > t0 && lt < t0 + 0.7) tag([-1.1, 1.2, -0.2][i], 4.15 + i * 0.1, -0.4, t, lt, t0, { size: 38, bg: '#facc15', border: '#111', fg: '#111', rot: [-0.2, 0.15, -0.05][i] }); }); if (lt > 1.6) sweat(lt, 0.55, 3.9, 0.0, 1.6); };
    return (lt, d) => { M.armL.rotation.x = -0.5 - Math.max(0, Math.sin(lt * 3)) * 0.6; M.armL.rotation.z = -0.3; if (lt > 1.6) { M.setExpr('nervous'); M.armR.rotation.x = lerp(0, -2.6, ease(clamp((lt - 1.6) / 0.3))); M.armR.rotation.z = 0.4; }
      const p = ease(clamp(lt / d)); look(lerp(0.5, 0.3, p), lerp(3.3, 3.15, p), lerp(4.6, 3.9, p), 0, 2.95, -0.7); };
  },
  // 22.8-24.3 reverse angle: the crowd bursts out laughing; one holds up a rubber duck
  crowdLaugh(S) {
    podiumSet(S); town(S, { rows: [[18, 6]], minF: 1, maxF: 2, seed: 7, spacing: 9 }); const cr = [[-1.0, 3.4], [1.2, 3.8], [0.1, 5.6], [-2.3, 6.0], [2.5, 6.2], [-1.2, 8.0]].map(([x, z], i) => { const c = folk(i + 1); c.g.position.set(x, 0, z); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; }); const duck = new THREE.Group(); const db = box(0.6, 0.5, 0.7, lam('#facc15'), true, 0.03); duck.add(db); const dh = box(0.4, 0.4, 0.4, lam('#facc15'), true, 0.03); dh.position.set(0, 0.42, 0.2); duck.add(dh); const bk = box(0.24, 0.1, 0.2, lam('#f97316'), false, 0.02); bk.position.set(0, 0.4, 0.48); duck.add(bk); duck.position.set(0, -1.3, 0.2); cr[1].armR.add(duck);
    post = (lt) => { hahas(lt, 0.15, 1.4, 6); };
    return (lt, d) => { cr.forEach((c, i) => { c.setExpr('smile'); c.setMouth(Math.sin(lt * 18 + i) > 0); c.g.position.y = Math.abs(Math.sin(lt * 8 + i)) * 0.12; c.torso.rotation.x = Math.sin(lt * 8 + i) * 0.06; if (i !== 1) { c.armL.rotation.x = -0.6 - Math.abs(Math.sin(lt * 8 + i)) * 0.3; } });
      cr[1].armR.rotation.x = -2.8 + Math.sin(lt * 10) * 0.15; duck.rotation.x = 1.0 + Math.sin(lt * 10) * 0.2;
      const p = ease(clamp(lt / d)); look(lerp(-0.5, 0.3, p), lerp(4.4, 4.1, p), lerp(-2.0, -1.4, p), 0.1, 2.6, 5.0); };
  },
  // 24.3-26.8 witness at the town hall: "Bro, this is getting out of hand!" (record scratch)
  witnessStare(S) {
    townHall(S); const w = putC(S, WIT({ expr: 'flat' }), 0, 2.0, 0.05);
    return (lt, d) => {
      if (lt > 0.15) { w.setExpr('angry'); const k = back(clamp((lt - 0.15) / 0.3)); w.armL.rotation.z = -0.9 * k; w.armR.rotation.z = 0.9 * k; w.armL.rotation.x = w.armR.rotation.x = -0.5 * k; w.head.rotation.z = Math.sin(lt * 5) * 0.05; }
      const jolt = lt > 0.15 ? 1.0 : 0; const p = easeOut(clamp(lt / d)); look(lerp(0.4, 0.15, p), 3.25, lerp(8.4, 7.0, p) - jolt * 0.6, 0, 2.95, 2.0, lt > 0.15 && lt < 0.3 ? 0.05 : 0, lt); };
  },
  // 26.8-29.6 the opera house: the singer steps into the spotlight
  operaWide(S) {
    const T = theater(S); const g = putC(S, singer(), 3.5, -5.6, -0.6, 1.2); const au = audience(S, 9, 1);
    post = (lt) => { const [x, y] = proj(g.g.position.x, 3.2, -5.6); spotGlow(x, y, 0.35); };
    return (lt, d) => { const k = ease(clamp(lt / 1.6)); g.g.position.x = lerp(3.5, 0, k); if (k < 1) { g.walk(lt * 0.7, 0.2); g.g.position.y = 1.2; } g.g.rotation.y = lerp(-0.9, 0, k); T.pool.position.x = g.g.position.x;
      if (lt > 1.7) { const a = ease(clamp((lt - 1.7) / 0.4)); g.armL.rotation.z = -1.8 * a; g.armR.rotation.z = 1.8 * a; g.head.rotation.x = -0.15 * a; }
      au.forEach((c, i) => c.head.rotation.y = Math.sin(lt + i) * 0.12);
      const p = ease(clamp(lt / d)); look(lerp(-1.5, 0, p), lerp(5.6, 5.0, p), lerp(9, 6.5, p), 0, 3.2, -5.5); };
  },
  // 29.6-31.6 close on the singer: she opens her mouth and hums like a refrigerator
  singerNote(S) {
    const T = theater(S); const g = putC(S, singer({ expr: 'smile' }), 0, -5.6, 0, 1.2); g.armL.rotation.z = -1.8; g.armR.rotation.z = 1.8; g.head.rotation.x = -0.15;
    post = (lt) => { const [x, y] = proj(0, 4.0, -4.9); spotGlow(x, y - 200, 0.3); frost(x, y + 30, lt, 1.2); if (lt > 0.3) tag(-1.2, 5.6, -5.4, 'HMMMMMMM', lt, 0.3, { size: 38, bg: '#e0f2fe', border: '#0ea5e9', fg: '#0c4a6e', rot: 0.05 }); if (lt > 1.5) tag(1.2, 5.0, -5.4, 'CLUNK.', lt, 1.5, { size: 38, bg: '#f8fafc', border: '#111', fg: '#111', rot: -0.1 }); };
    return (lt, d) => { if (lt > 1.5) g.setExpr('shock'); g.armL.rotation.z = -1.8 + Math.sin(lt * 3) * 0.08; g.armR.rotation.z = 1.8 - Math.sin(lt * 3) * 0.08; g.g.position.x = Math.sin(lt * 40) * 0.01;
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), lerp(4.6, 4.4, p), lerp(-1.0, -1.6, p), 0, 4.0, -5.6, lt > 1.5 && lt < 1.7 ? 0.04 : 0, lt); };
  },
  // 31.6-33.4 a man in the audience holds up his soda to chill it, frost spreads
  canChill(S) {
    const T = theater(S); const au = audience(S, 9, 1, [6]); const g = putC(S, singer({ spk: null }), 0, -5.6, 0, 1.2); g.armL.rotation.z = -1.8; g.armR.rotation.z = 1.8;
    const man = putC(S, folk(2, { expr: 'smile' }), 1.2, 2.9, Math.PI - 0.3); const can = sodaCan(); can.position.set(0, -1.25, 0.2); man.armR.add(can);
    post = (lt) => { const [x, y] = proj(1.2 + 0.4, 4.6, 2.6); if (lt > 0.6) { frost(x, y, lt, 0.7); tag(1.6, 5.8, 2.9, 'ICE COLD', lt, 0.7, { size: 36, bg: '#0ea5e9', border: '#fff' }); } };
    return (lt, d) => { const k = back(clamp(lt / 0.5)); man.armR.rotation.x = lerp(0, -2.9, k); man.armL.rotation.z = -0.3 - Math.sin(lt * 3) * 0.1; au.forEach((c, i) => c.head.rotation.y = 0.5 * Math.sin(lt * 0.8 + i) * 0.3);
      const p = ease(clamp(lt / d)); look(lerp(-0.4, 0.0, p), lerp(4.5, 4.3, p), lerp(-1.4, -2.0, p), 1.3, 3.7, 2.9); };
  },
  // 33.4-35.0 the reporter strides down the aisle, mic out
  reporterFollow(S) {
    const T = theater(S); const au = audience(S, 9, 1); const g = putC(S, singer({ spk: null }), 0, -5.6, 0, 1.2); g.armL.rotation.z = -1.8; g.armR.rotation.z = 1.8;
    const r = putC(S, reporter(0, 0, 0), 0, 6.5, Math.PI); r.armR.rotation.x = -1.6;
    return (lt, d) => { r.walk(lt * 0.8, 0.35); r.g.position.z = 6.5 - lt * 1.4; r.armR.rotation.x = -1.6 + Math.sin(lt * 2) * 0.1; au.forEach((c, i) => { c.head.rotation.y = Math.sin(lt + i) * 0.2; });
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0.2, p), lerp(4.6, 4.4, p), r.g.position.z - 5.2, 0, 2.9, r.g.position.z); };
  },
  // 35.0-38.6 reporter turns to camera: "Authorities are still searching for an explanation." slow zoom
  reporterCam(S) {
    const T = theater(S); const g = putC(S, singer({ spk: null }), 0, -5.6, 0, 1.2); g.armL.rotation.z = -1.8; g.armR.rotation.z = 1.8; const r = putC(S, reporter(0, 0, 0), 0, 3.0, -0.9);
    post = (lt, d) => { const [x, y] = proj(0, 4.0, -5.6); spotGlow(x, y, 0.2); vignette(0.25 + 0.35 * clamp(lt / d)); };
    return (lt, d) => { r.g.rotation.y = lerp(-0.9, 0, ease(clamp(lt / 0.6))); r.head.rotation.y = Math.sin(lt * 1.1) * 0.05; r.armL.rotation.z = -0.1 - Math.max(0, Math.sin(lt * 1.6)) * 0.2; g.head.rotation.y = Math.sin(lt * 0.7) * 0.2;
      const p = ease(clamp(lt / d)); look(lerp(0.3, 0.05, p), lerp(3.5, 3.2, p), lerp(11.0, 7.4, p), 0, lerp(2.6, 2.95, p), 3.0); };
  },
  // 38.6-40.4 low angle on the radio station, antenna pulsing
  radioExt(S) {
    const E = studioExt(S); radioSign(S); const ps = peds(S, 3, 2, -8);
    post = (lt) => { const [x, y] = proj(5, 12.2, -5.8); rings(x, y, lt, 4, 'rgba(249,115,22,'); };
    return (lt, d) => { walkPeds(ps, lt, 1.0); E.onair.visible = Math.sin(lt * 8) > -0.4;
      const p = ease(clamp(lt / d)); look(lerp(-0.6, 0.2, p), lerp(2.2, 3.0, p), lerp(22, 20, p), 0.2, lerp(5.5, 7.0, p), -4); };
  },
  // 40.4-42.2 inside: the sound engineer pulls the dust sheet off a giant voice mixer
  engineerFind(S) {
    const St = studio(S); const e = putC(S, engineer({ spk: null }), 4.2, -0.4, -1.2);
    const sheet = box(5.8, 0.3, 2.4, lam('#9ca3af'), true, 0.04); sheet.position.set(0, 1.85, -2); S.scene.add(sheet);
    post = (lt) => { if (lt > 0.9) { dust([[0, 1.5, -1.0], [2, 1.5, -1.5], [-2, 1.5, -1.5]], lt, 0.9, 0.9); } if (lt > 1.2) sparkleAt([[-2, 2.6, -1.5], [2.2, 2.9, -1.5], [0, 3.4, -2.5]], lt); };
    return (lt, d) => { St.tick(lt, lt > 1.0 ? 1 : 0.2); const k = clamp(lt / 0.7); e.g.position.x = lerp(4.2, 3.2, ease(k)); if (k < 1) e.walk(lt, 0.4); else { e.legL.rotation.x = e.legR.rotation.x = 0; }
      const pull = ease(clamp((lt - 0.7) / 0.5)); e.armL.rotation.x = lt > 0.6 ? lerp(-1.4, -2.4, pull) : -0.2; e.armR.rotation.x = e.armL.rotation.x; sheet.position.set(lerp(0, 5.5, pull), 1.85 + Math.sin(pull * Math.PI) * 1.6, -2 + pull); sheet.rotation.z = -pull * 1.2; sheet.visible = pull < 0.98;
      if (lt > 1.2) { e.setExpr('shock'); e.g.rotation.y = lerp(-1.2, 0.2, ease(clamp((lt - 1.2) / 0.3))); }
      const p = ease(clamp(lt / d)); look(lerp(2.6, 2.2, p), lerp(4.6, 4.3, p), lerp(9.0, 8.0, p), 1.9, 2.4, -2); };
  },
  // 42.2-44.0 looking down on the faders: MAYOR, TIMMY, SINGER, DUCK, FRIDGE, MODEM, all scrambled
  mixerClose(S) {
    const St = studio(S); const M = St.M;
    post = (lt) => { sparkleAt([[-2.25, 1.6, -1.6], [1.35, 1.6, -1.7]], lt); };
    return (lt, d) => { St.tick(lt); FADERS.forEach((_, i) => M.set(i, 0.5 + 0.45 * Math.sin(lt * (3 + i) + i * 2))); M.knobs.forEach((k, i) => k.position.x = -2.25 + i * 0.9);
      const p = ease(clamp(lt / d)); look(lerp(-0.3, 0.3, p), lerp(6.4, 6.1, p), lerp(1.0, 0.6, p), lerp(-0.2, 0.2, p), 1.3, -2.4); };
  },
  // 44.0-47.6 the reveal: deadpan close-up "Sorry. I shuffled the entire town." then a silent hold
  reveal(S) {
    const St = studio(S); const e = putC(S, engineer(), -1.0, -0.3, 0.15);
    return (lt, d) => { St.tick(lt * 0.3, 0.4); e.setExpr(lt > 2.4 ? 'flat' : 'neutral'); e.armL.rotation.x = lt > 0.3 && lt < 2.0 ? -0.6 - Math.sin(clamp((lt - 0.3) / 1.7) * Math.PI) * 0.4 : -0.6; e.armR.rotation.x = -0.6; e.head.rotation.z = lt > 2.4 ? 0.04 : 0;
      const p = ease(clamp(lt / d)); look(lerp(-0.4, -0.6, p), lerp(3.3, 3.2, p), lerp(3.9, 3.4, p), -0.8, 3.0, -0.6); };
  },
  // 47.6-50.4 over the engineer's shoulder: he pushes the faders back into place
  fixSliders(S) {
    const St = studio(S); const e = putC(S, engineer({ expr: 'flat', spk: null }), 0.4, -3.4, 0); const M = St.M;
    return (lt, d) => { St.tick(lt); const k = ease(clamp(lt / 2.2)); FADERS.forEach((_, i) => M.set(i, lerp(0.5 + 0.4 * Math.sin(i * 2.3), 0.5, k)));
      e.armL.rotation.x = -1.3 + Math.sin(lt * 6) * 0.15; e.armR.rotation.x = -1.3 - Math.sin(lt * 6) * 0.15; e.g.position.x = 0.4 + Math.sin(lt * 1.5) * 0.4; e.head.rotation.x = 0.35;
      const p = ease(clamp(lt / d)); look(lerp(-1.4, -0.8, p), lerp(5.6, 5.3, p), lerp(3.6, 3.0, p), 0.2, 2.0, -2.6); };
  },
  // 50.4-52.9 close-up: his nose twitches, head tips back, "ah... ah..."
  sneezeBuild(S) {
    const St = studio(S); const e = putC(S, engineer({ expr: 'neutral' }), -1.0, -0.3, 0.15);
    return (lt, d) => { St.tick(lt, 0.5); const k = clamp((lt - 0.6) / 1.8); e.head.rotation.x = -0.45 * ease(k); e.nose.setLen(0.2 + Math.abs(Math.sin(lt * 9)) * 0.12 * k); e.setExpr(k > 0.5 ? 'worried' : 'neutral'); e.armL.rotation.x = -0.4 * k; e.armR.rotation.x = -0.4 * k; e.torso.rotation.x = -0.1 * k;
      const p = ease(clamp(lt / d)); look(lerp(-0.5, -0.7, p), lerp(3.3, 3.25, p), lerp(3.8, 3.3, p), -0.9, 3.05, -0.6, k > 0.7 ? 0.01 : 0, lt); };
  },
  // 52.9-54.0 ACHOO! he slams forward, every fader flies, sparks everywhere
  sneeze(S) {
    const St = studio(S); const e = putC(S, engineer({ expr: 'shock' }), -1.0, -0.3, 0.15); const M = St.M;
    post = (lt) => { impactFlash(lt, 0.12); if (lt > 0.12) { bigText('ACHOO!', 480, 150, '#fde047', back(clamp((lt - 0.12) / 0.25)), -0.08); const [x, y] = proj(0, 1.8, -1.6); sparks(x, y, lt, 0.15, 0.8); sparks(x + 200, y + 40, lt, 0.25, 0.7); sparks(x - 220, y, lt, 0.2, 0.7); } };
    return (lt, d) => { St.tick(lt, 2); const s = back(clamp((lt - 0.1) / 0.2)); e.head.rotation.x = lerp(-0.45, 0.4, s); e.torso.rotation.x = 0.25 * s; e.armL.rotation.x = e.armR.rotation.x = lerp(-0.4, -1.6, s);
      FADERS.forEach((_, i) => M.set(i, lt > 0.12 ? 0.5 + 0.5 * Math.sin(lt * 25 + i * 1.7) : 0.5)); M.knobs.forEach((k, i) => k.position.y = 0.18 + (lt > 0.12 ? Math.abs(Math.sin(lt * 20 + i)) * 0.3 : 0));
      const p = ease(clamp(lt / d)); look(lerp(1.6, 1.4, p), 4.0, lerp(7.0, 6.4, p), -0.2, 2.6, -1.6, lt > 0.12 && lt < 0.6 ? 0.09 : 0, lt); };
  },
  // 54.0-56.0 the whole street opens its mouth: dial-up modem noises
  dialupTown(S) {
    street(S, 5); const fs = dialFolk(S, [[-4.5, 0.6], [-1.5, 1.4], [1.5, 0.8], [4.5, 1.6]], 1); const w = putC(S, WIT({ expr: 'shock', spk: null }), 0, 3.0, 0);
    const all = [...fs, w];
    post = (lt) => { glitch(lt, 0.5 + 0.5 * Math.abs(Math.sin(lt * 7))); all.forEach((c, i) => { const p = c.g.position; tag(p.x, 4.4, p.z, DIAL[i % 6], lt, 0.1 + i * 0.15, { size: 32, bg: '#0f172a', border: ['#22d3ee', '#f472b6', '#a3e635', '#facc15', '#f97316'][i], fg: ['#22d3ee', '#f472b6', '#a3e635', '#facc15', '#f97316'][i], rot: Math.sin(lt * 9 + i) * 0.08 }); }); };
    return (lt, d) => { all.forEach((c, i) => { c.setMouth(Math.sin(lt * 26 + i) > -0.3); c.head.rotation.z = Math.sin(lt * 30 + i) * 0.05; c.armL.rotation.z = -0.4 - Math.abs(Math.sin(lt * 3 + i)) * 0.4; c.armR.rotation.x = -0.3 * Math.sin(lt * 4 + i); c.g.position.x += Math.sin(lt * 50 + i) * 0.004; });
      const p = ease(clamp(lt / d)); look(lerp(-2.5, 1.5, p), lerp(4.0, 3.8, p), lerp(11, 9.6, p), 0, 2.8, 1.2, 0.012, lt); };
  },
  // 56.0-58.4 the reporter silently lowers his mic while the town beeps behind him
  reporterLower(S) {
    street(S, 5); const fs = dialFolk(S, [[-4.2, -0.4], [-1.6, 0.4], [3.2, -0.2], [5.6, 0.6]], 1); const r = putC(S, reporter(0, 0, 0), 0.6, 3.0, 0.05); r.spk = null; const T = 0.4;
    post = (lt) => { glitch(lt, 0.25); fs.forEach((c, i) => { const p = c.g.position; if (Math.sin(lt * 6 + i * 1.7) > 0) tag(p.x, 4.4, p.z, DIAL[(i + 2) % 6], lt, 0, { size: 30, bg: '#0f172a', border: '#22d3ee', fg: '#22d3ee' }); }); };
    return (lt, d) => { fs.forEach((c, i) => { c.setMouth(Math.sin(lt * 26 + i) > -0.3); c.head.rotation.z = Math.sin(lt * 30 + i) * 0.05; });
      const k = easeOut(clamp((lt - T) / 1.3)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > T ? lerp(0, 0.12, ease(clamp((lt - T) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.6, p), 3.6, lerp(10.2, 9.0, p), 0.6, 3.1, 1.5); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['yawnMoo', 1.9], ['witnessFreeze', 3.7], ['witnessShout', 5.3],
  ['playWide', 7.7], ['parentsStare', 9.4], ['kidSlide', 10.9], ['kidMic', 12.7], ['reporterPlay', 14.3],
  ['hallWide', 17.1], ['podiumPush', 19.0], ['mayorSpeak', 20.5], ['crowdLaugh', 22.8], ['witnessStare', 24.3],
  ['operaWide', 26.8, NG], ['singerNote', 29.6, NG], ['canChill', 31.6, NG], ['reporterFollow', 33.4, NG], ['reporterCam', 35.0, NG],
  ['radioExt', 38.6], ['engineerFind', 40.4, NG], ['mixerClose', 42.2, NG], ['reveal', 44.0, NG], ['fixSliders', 47.6, NG], ['sneezeBuild', 50.4, NG], ['sneeze', 52.9, NG],
  ['dialupTown', 54.0], ['reporterLower', 56.0],
  ['endCardShot', 58.4],
];
const BLACK_AT = 58.4;
const HL = new Set(['RANDOM', 'VOICES', 'WHY', 'WAFFLE', 'TIMMY', 'SPORTS', 'ANNOUNCER', 'SLIDE', 'UNBELIEVABLE', 'PLAY', 'NORMAL', 'MAYOR', 'MICROPHONE', 'SERIOUS', 'HAND', 'OPERA', 'SINGER', 'NOTE', 'HMMMMMMMM', 'CLUNK', 'EXPLANATION', 'RADIO', 'SOUND', 'ENGINEER', 'VOICE', 'MIXER', 'SHUFFLED', 'ENTIRE', 'TOWN', 'BACK', 'ACHOO', 'BEEE-DOOO-KSSSHHH']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], k: ['TIMMY', '#fdba74'], m: ['MAYOR', '#93c5fd'], g: ['SINGER', '#d8b4fe'], e: ['SOUND ENGINEER', '#fb923c'], x: ['EVERYONE', '#67e8f9'] };
