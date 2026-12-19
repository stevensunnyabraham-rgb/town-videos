
// ================= Episode 50: The narrator gets fired =================
// ---------- 2D narration effects ----------
function tag(x, y, z, text, lt, t0, o = {}) {
  if (lt < t0) return; const [sx, sy, sz] = proj(x, y, z); if (sz > 1) return;
  const s = back(clamp((lt - t0) / 0.25)) * (o.k || 1); const fs = Math.max(60, (o.size || 54) * 1.3);
  ctx.save(); ctx.translate(sx, sy - Math.sin((lt - t0) * 3) * 6); ctx.scale(s, s); ctx.rotate(o.rot ?? -0.03);
  ctx.font = `900 ${fs}px Cap`; const w = ctx.measureText(text).width + fs * 0.9, h = fs * 1.5;
  ctx.fillStyle = o.bg || '#111827'; ctx.strokeStyle = o.border || '#fde047'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 14); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-14, h / 2); ctx.lineTo(0, h / 2 + 22); ctx.lineTo(14, h / 2); ctx.closePath(); ctx.fillStyle = o.border || '#fde047'; ctx.fill();
  ctx.fillStyle = o.fg || '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 2); ctx.restore();
}
function rings(x, y, lt, n = 4, col = 'rgba(253,224,71,', sp = 1) { ctx.save(); for (let i = 0; i < n; i++) { const ph = (lt * 0.8 * sp + i / n) % 1; ctx.strokeStyle = col + (0.75 * (1 - ph)) + ')'; ctx.lineWidth = 14 * (1 - ph) + 3; ctx.beginPath(); ctx.arc(x, y, 60 + ph * 520, 0, 7); ctx.stroke(); } ctx.restore(); }
function feathers(x, y, lt, t0, dur = 1.4) { if (lt < t0 || lt > t0 + dur) return; const k = (lt - t0) / dur; ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 4; for (let i = 0; i < 10; i++) { const a = i * 0.63; const r = 40 + k * 300; ctx.globalAlpha = 1 - k; ctx.fillStyle = '#ffffff'; ctx.save(); ctx.translate(x + Math.cos(a) * r + Math.sin(lt * 5 + i) * 20, y - Math.abs(Math.sin(a)) * r * 0.6 + k * k * 260); ctx.rotate(lt * 3 + i); ctx.beginPath(); ctx.ellipse(0, 0, 26, 10, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); } ctx.restore(); }
// ---------- props & cast ----------
function chicken(o = {}) {
  const g = new THREE.Group(); const wm = lam('#ffffff'), ym = lam('#f59e0b'), rm = lam('#dc2626');
  const body = box(1.3, 1.0, 1.5, wm); body.position.y = 1.05; g.add(body);
  const tail = box(0.9, 0.8, 0.4, wm); tail.position.set(0, 1.55, -0.75); tail.rotation.x = -0.4; g.add(tail);
  const head = new THREE.Group(); head.position.set(0, 1.75, 0.55); g.add(head);
  const hm = box(0.75, 0.8, 0.75, wm); hm.position.y = 0.3; head.add(hm);
  [-1, 1].forEach(s => { const e = box(0.16, 0.2, 0.06, lam('#111'), false, 0); e.position.set(s * 0.2, 0.42, 0.39); head.add(e); const hl = box(0.06, 0.06, 0.03, lam('#fff'), false, 0); hl.position.set(s * 0.2 + 0.04, 0.47, 0.42); head.add(hl); });
  const beakT = box(0.3, 0.12, 0.34, ym, false, 0.03); beakT.position.set(0, 0.24, 0.52); head.add(beakT);
  const beakB = box(0.26, 0.08, 0.26, lam('#d97706'), false, 0.03); beakB.position.set(0, 0.14, 0.48); head.add(beakB);
  const wat = box(0.14, 0.24, 0.1, rm, false, 0.02); wat.position.set(0, 0.0, 0.42); head.add(wat);
  [0, 1, 2].forEach(i => { const c = box(0.16, 0.24 + (i % 2) * 0.1, 0.18, rm, false, 0.02); c.position.set(0, 0.8 + (i % 2) * 0.05, -0.15 + i * 0.18); head.add(c); });
  const wings = [-1, 1].map(s => { const w = new THREE.Group(); w.position.set(s * 0.66, 1.35, 0); const wb = box(0.14, 0.7, 1.0, lam('#f1f5f9'), true, 0.03); wb.position.y = -0.3; w.add(wb); g.add(w); return w; });
  const legs = [-1, 1].map(s => { const l = box(0.1, 0.55, 0.1, ym, false, 0.02); l.position.set(s * 0.3, 0.3, 0.1); g.add(l); const f = box(0.32, 0.06, 0.36, ym, false, 0.02); f.position.set(s * 0.3, 0.03, 0.2); g.add(f); return l; });
  if (o.phones) { const hb = box(0.95, 0.12, 0.2, lam('#111'), false, 0.02); hb.position.y = 0.78; head.add(hb); [-1, 1].forEach(s => { const cup = box(0.14, 0.34, 0.34, lam('#facc15'), false, 0.02); cup.position.set(s * 0.45, 0.38, 0); head.add(cup); }); }
  g.scale.setScalar(o.s || 1);
  const api = { g, head, wings, beakB, spk: o.spk || null,
    cluck(lt, a = 1) { head.rotation.x = Math.sin(lt * 16) * 0.12 * a; head.position.z = 0.55 + Math.max(0, Math.sin(lt * 8)) * 0.12 * a; beakB.position.y = 0.14 - Math.max(0, Math.sin(lt * 24)) * 0.06 * a; },
    flap(lt, a = 1) { wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * (0.2 + Math.abs(Math.sin(lt * 18)) * 0.9 * a)); },
    setMouth(op) { beakB.position.y = op ? 0.06 : 0.14; }, setExpr() {}, };
  CHARS.push(api); api.head.rotation.z = 0; return api;
}
function headphones(c, col = '#111') { const hb = box(1.2, 0.12, 0.24, lam(col), false, 0.02); hb.position.y = 1.2; c.head.add(hb); [-1, 1].forEach(s => { const cup = box(0.18, 0.46, 0.46, lam('#facc15'), false, 0.02); cup.position.set(s * 0.62, 0.6, 0); c.head.add(cup); }); }
function narratorGuy(o = {}) { const c = makeChar({ shirt: '#f8fafc', jacket: '#6b7280', pants: '#374151', hair: '#9ca3af', skin: '#f2c9a0', acc: 'beard', expr: 'neutral', spk: 'n', ...o }); if (!o.noPhones) headphones(c); return c; }
function director(o = {}) {
  const c = makeChar({ shirt: '#111827', pants: '#1f2937', hair: '#3b2414', skin: '#c68642', expr: 'flat', spk: 'd', collar: '#111827', ...o });
  const b = box(1.3, 0.22, 1.25, lam('#111')); b.position.set(-0.08, 1.38, -0.02); b.rotation.z = 0.12; c.head.add(b); const nub = box(0.14, 0.14, 0.14, lam('#111'), false, 0.02); nub.position.set(-0.1, 1.55, 0); c.head.add(nub);
  const sc = box(1.3, 0.3, 0.82, lam('#7e22ce')); sc.position.y = 2.42; c.g.add(sc); const st = box(0.3, 0.9, 0.08, lam('#9333ea'), false, 0.03); st.position.set(0.32, 1.95, 0.42); c.g.add(st);
  const cb = labelBox(0.9, 1.2, 0.06, ['REVIEW', '---', '---'], '#fef9c3', '#111', 70); cb.position.set(0, -1.25, 0.35); cb.rotation.x = 1.3; c.armL.add(cb); const clip = box(0.4, 0.1, 0.1, lam('#9ca3af'), false, 0.02); clip.position.set(0, -0.68, 0.4); clip.rotation.x = 1.3; c.armL.add(clip); c.clip = cb; return c;
}
function gary(o = {}) { return makeChar({ shirt: '#60a5fa', pants: '#60a5fa', hair: '#d97706', skin: '#f1c27d', expr: 'neutral', spk: 'g', collar: '#bfdbfe', belt: '#3b82f6', shoes: '#93c5fd', quiff: true, ...o }); }
function mayor(o = {}) { const c = makeChar({ shirt: '#f8fafc', jacket: '#1e3a8a', tie: '#dc2626', pants: '#1e3a8a', hair: '#9ca3af', skin: '#e0ac69', expr: 'smug', spk: 'm', ...o }); const sash = box(0.22, 1.6, 0.06, lam('#dc2626'), false, 0.02); sash.position.set(0, 1.85, 0.38); sash.rotation.z = 0.7; c.g.add(sash); const ch = box(0.8, 0.1, 0.06, lam('#facc15'), false, 0.02); ch.position.set(0, 2.2, 0.4); c.g.add(ch); const md = box(0.26, 0.26, 0.06, lam('#facc15'), false, 0.02); md.position.set(0, 2.0, 0.42); c.g.add(md); return c; }
// ---------- sets ----------
function napStreet(S, seed = 6) { return street(S, seed); }
function bedroom(S) {
  room(S, 12, 11, 6.5, '#bfdbfe', '#a16207', { light: 22 });
  const fr = box(3.4, 0.7, 5.0, lam('#7c2d12')); fr.position.set(-1.0, 0.45, -2.6); S.scene.add(fr);
  const mat = box(3.2, 0.4, 4.8, lam('#f8fafc')); mat.position.set(-1.0, 1.0, -2.6); S.scene.add(mat);
  const hb = box(3.6, 2.2, 0.3, lam('#7c2d12')); hb.position.set(-1.0, 1.3, -5.15); S.scene.add(hb);
  const pil = box(2.0, 0.35, 0.9, lam('#fef3c7')); pil.position.set(-1.0, 1.35, -4.4); S.scene.add(pil);
  const bl = box(3.3, 0.3, 3.2, lam('#f472b6')); bl.position.set(-1.0, 1.3, -1.8); S.scene.add(bl);
  const ns = box(1.0, 1.2, 1.0, lam('#a16207')); ns.position.set(1.6, 0.6, -4.6); S.scene.add(ns);
  const clock = labelBox(0.8, 0.5, 0.4, ['7:00'], '#111', '#ef4444', 110); clock.position.set(1.6, 1.45, -4.5); S.scene.add(clock);
  const win = labelBox(2.2, 1.8, 0.1, [''], '#fde68a', '#fff', 10); win.position.set(3.2, 3.6, -5.35); S.scene.add(win);
  const pic = labelBox(1.4, 1.0, 0.08, ['GARY'], '#fef3c7', '#1d4ed8', 90); pic.position.set(-4.4, 3.6, -5.35); S.scene.add(pic);
  return { blanket: bl };
}
function townHall(S) {
  sidewalk(S); town(S, { rows: [[-18, 7]], minF: 2, maxF: 3, seed: 13, spacing: 9 });
  const b = box(16, 7, 6, lam('#e7e5e4')); b.position.set(0, 3.5, -6); S.scene.add(b);
  const ped = mesh(new THREE.ConeGeometry(9.5, 2.4, 4), lam('#a8a29e'), 0.08); ped.rotation.y = Math.PI / 4; ped.scale.set(1, 1, 0.45); ped.position.set(0, 8.2, -4.0); S.scene.add(ped);
  [-6, -3.6, 3.6, 6].forEach(x => { const c = box(0.9, 6.4, 0.9, lam('#f5f5f4')); c.position.set(x, 3.2, -2.4); S.scene.add(c); });
  const steps = box(10, 0.5, 2, lam('#d6d3d1')); steps.position.set(0, 0.25, -1.6); S.scene.add(steps);
  const sg = labelBox(6, 1.0, 0.12, ['TOWN HALL'], '#1e3a8a', '#fde68a', 110); sg.position.set(0, 6.3, -2.9); S.scene.add(sg);
  const d = makeDoor({ kind: 'dark', w: 2.4, h: 4.2, color: '#78350f' }); d.g.position.set(0, 0.5, -2.95); S.scene.add(d.g);
  lamp(S, -9.5, 3.1); lamp(S, 9.5, 3.1); tree(S, -12, -0.5, 0.7); tree(S, 12, -0.5, 0.7);
  [[-14, -10, 1.6], [12, -14, 1.8]].forEach(([cx, cz, s]) => cloud(S, cx, 22, cz, s));
  return { door: d };
}
function studioExt(S) {
  sidewalk(S); town(S, { rows: [[-18, 7]], minF: 1, maxF: 3, seed: 21, spacing: 9 });
  const b = box(14, 8, 6, lam('#4c1d95')); b.position.set(0, 4, -6); S.scene.add(b);
  const sg = labelBox(9, 1.3, 0.12, ['RECORDING STUDIO'], '#111827', '#fde047', 100); sg.position.set(0, 6.7, -2.9); S.scene.add(sg);
  const onair = labelBox(3, 1.0, 0.12, ['ON AIR'], '#dc2626', '#ffffff', 120); onair.position.set(0, 5.2, -2.9); onair.children[0].visible = true; S.scene.add(onair);
  const d = makeDoor({ kind: 'dark', w: 2.0, h: 3.8, color: '#111827', frame: '#a78bfa' }); d.g.position.set(0, 0, -2.95); S.scene.add(d.g);
  [-4.5, 4.5].forEach(x => { const w = box(2.4, 1.8, 0.1, lam('#c4b5fd'), false, 0.05); w.position.set(x, 2.6, -2.95); S.scene.add(w); });
  lamp(S, -8, 3.1); lamp(S, 8, 3.1);
  const tower = box(0.3, 4, 0.3, lam('#9ca3af')); tower.position.set(5, 10, -6); S.scene.add(tower); const dish = box(1.4, 1.4, 0.2, lam('#e5e7eb')); dish.position.set(5, 12.2, -5.8); S.scene.add(dish);
  return { onair, door: d };
}
function studioIn(S) {
  room(S, 14, 12, 7, '#312e81', '#1e1b4b', { light: 24, ceil: '#1e1b4b' });
  const panels = []; for (let i = 0; i < 6; i++) { const p = box(1.6, 1.6, 0.2, lam(i % 2 ? '#4338ca' : '#3730a3'), false, 0.03); p.position.set(-4.5 + (i % 3) * 4.5, 2.5 + Math.floor(i / 3) * 2.2, -5.85); S.scene.add(p); panels.push(p); }
  const onair = labelBox(2.4, 0.8, 0.1, ['ON AIR'], '#dc2626', '#ffffff', 120); onair.position.set(0, 5.9, -5.8); S.scene.add(onair);
  const stand = box(0.12, 2.8, 0.12, lam('#374151'), true, 0.03); stand.position.set(1.0, 1.4, 0.5); S.scene.add(stand);
  const base = box(1.0, 0.1, 1.0, lam('#374151'), false, 0.03); base.position.set(1.0, 0.15, 0.5); S.scene.add(base);
  const mic = mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.9, 12), lam('#9ca3af'), 0.04); mic.position.set(1.0, 3.0, 0.5); S.scene.add(mic);
  const grill = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.5, 12), lam('#d1d5db'), 0.02); grill.position.set(1.0, 3.15, 0.5); S.scene.add(grill);
  const pop = mesh(new THREE.TorusGeometry(0.45, 0.04, 6, 18), lam('#111'), 0.01); pop.position.set(0.75, 3.1, 0.3); pop.rotation.y = -0.9; S.scene.add(pop);
  const stool = box(1.0, 0.2, 1.0, lam('#7c3aed')); stool.position.set(0, 1.5, -0.6); S.scene.add(stool); const sl = box(0.15, 1.4, 0.15, lam('#374151'), false, 0.02); sl.position.set(0, 0.7, -0.6); S.scene.add(sl);
  const desk = box(4.5, 1.1, 1.6, lam('#111827')); desk.position.set(4.2, 0.55, -3.6); S.scene.add(desk);
  const knobs = []; for (let i = 0; i < 12; i++) { const k = box(0.18, 0.08, 0.18, new THREE.MeshBasicMaterial({ color: ['#22c55e', '#facc15', '#ef4444', '#38bdf8'][i % 4] }), false, 0); k.position.set(2.5 + (i % 6) * 0.65, 1.15, -3.9 + Math.floor(i / 6) * 0.6); S.scene.add(k); knobs.push(k); }
  const scr = box(2.6, 1.5, 0.12, new THREE.MeshBasicMaterial({ color: '#0f172a' }), false, 0.05); scr.position.set(4.2, 2.3, -4.3); S.scene.add(scr);
  const bars = Array.from({ length: 8 }, (_, i) => { const b = box(0.22, 1, 0.05, new THREE.MeshBasicMaterial({ color: '#4ade80' }), false, 0); b.position.set(3.2 + i * 0.29, 2.0, -4.22); S.scene.add(b); return b; });
  return { onair, knobs, tick(lt, lvl = 1) { knobs.forEach((k, i) => k.visible = Math.sin(lt * 6 + i * 1.9) > -0.3); bars.forEach((b, i) => { const h = Math.max(0.05, (0.3 + 0.7 * Math.abs(Math.sin(lt * 9 + i * 1.3))) * lvl); b.scale.y = h; b.position.y = 1.6 + h * 0.5; }); } };
}
// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    napStreet(S, 6); const ps = peds(S, 4, 1, -12);
    post = (lt) => { rings(...proj(0, 16, -10).slice(0, 2), lt, 5); };
    return (lt, d) => { const st = lt > 1.0; ps.forEach(({ c, dir, x, i }) => { if (!st) { c.g.position.x = x + dir * lt * 1.3; c.walk(lt + i * 0.3, 0.45); } else { c.legL.rotation.x = c.legR.rotation.x = 0; c.head.rotation.x = -0.4; c.setExpr('shock'); } });
      const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6.0, 4.2, p), lerp(28, 17, p), 0, lerp(3.6, 3.2, p), 0); };
  },
  tagPush(S) {
    napStreet(S, 6); const c = folk(2, { expr: 'neutral' }); c.g.position.set(0, 0, 1.6); c.g.rotation.y = Math.PI / 2; S.scene.add(c.g);
    const cup = box(0.3, 0.42, 0.3, lam('#f8fafc'), false, 0.03); cup.position.set(0, -1.3, 0.25); c.armR.add(cup);
    post = (lt) => { tag(0, 4.6, 1.6, 'HE WALKS.', lt, 0.25); tag(0, 4.6, 1.6, 'HE STOPS.', lt, 1.1, { border: '#f472b6' }); };
    return (lt, d) => { if (lt < 1.1) { c.g.position.x = -1.2 + lt * 1.2; c.walk(lt, 0.45); c.armR.rotation.x = -1.1; } else { c.legL.rotation.x = c.legR.rotation.x = 0; c.g.rotation.y = lerp(Math.PI / 2, 0.2, ease(clamp((lt - 1.1) / 0.3))); c.setExpr('shock'); c.armR.rotation.x = -1.1; c.head.rotation.x = -0.3; }
      const p = easeOut(clamp(lt / 1.3)); look(lerp(0.5, 0.3, p), lerp(4.0, 3.4, p), lerp(15, 8.0, p), 0.2, 3.2, 1.6); };
  },
  peopleTags(S) {
    napStreet(S, 6); const cs = [[-3.2, 0, 'HE TRIPS.'], [0, 3, 'SHE PANICS.'], [3.2, 4, 'HE SWEATS.']].map(([x, i]) => { const c = folk(i, { expr: 'neutral' }); c.g.position.set(x, 0, 1.6); S.scene.add(c.g); return c; });
    const L = ['HE TRIPS.', 'SHE PANICS.', 'HE SWEATS.'];
    post = (lt) => { cs.forEach((c, i) => tag(c.g.position.x, 4.6, 1.6, L[i], lt, 0.15 + i * 0.35, { size: 46 })); sweat(lt, 3.6, 3.7, 1.9, 1.0); };
    return (lt, d) => { const a = cs[0]; const k = clamp((lt - 0.4) / 0.5); a.g.rotation.x = k * 1.2; a.g.position.z = 1.6 + k * 1.0; a.setExpr(lt > 0.4 ? 'shock' : 'neutral'); a.armL.rotation.z = -2.2 * k; a.armR.rotation.z = 2.2 * k;
      const b = cs[1]; if (lt > 0.5) { b.setExpr('shock'); b.armL.rotation.z = -2.6 - Math.sin(lt * 14) * 0.2; b.armR.rotation.z = 2.6 + Math.sin(lt * 14) * 0.2; b.g.position.y = Math.abs(Math.sin(lt * 10)) * 0.2; }
      const c = cs[2]; if (lt > 0.85) c.setExpr('nervous'); c.head.rotation.y = Math.sin(lt * 3) * 0.3;
      const p = ease(clamp(lt / d)); look(lerp(-1.5, 1.5, p), 4.0, lerp(13, 11.5, p), 0, 3.0, 1.6); };
  },
  witnessShout(S) {
    napStreet(S, 6); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const T = 0.3;
    post = (lt) => { tag(0.3, 4.7, 1.6, 'HE YELLS.', lt, 0.05, { size: 46 }); if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { if (lt < T) { w.setExpr('flat'); w.head.rotation.y = -0.5; } else { w.setExpr('angry'); w.head.rotation.y = 0; w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.6, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.4, 3.1, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  garyBed(S) {
    const B = bedroom(S); const g = gary({ spk: null, expr: 'flat' }); g.g.rotation.x = -Math.PI / 2; g.g.position.set(-1.0, 1.35, -1.0); S.scene.add(g.g);
    post = (lt) => { tag(-1.0, 4.2, -3.2, 'GARY WAKES UP.', lt, 0.3, { size: 48 }); if (lt > 1.5) tag(-1.0, 5.4, -3.2, 'GARY REGRETS IT.', lt, 1.5, { size: 48, border: '#f472b6' }); };
    return (lt, d) => { const k = ease(clamp((lt - 0.4) / 0.6)); g.g.rotation.x = lerp(-Math.PI / 2, -0.2, k); g.g.position.set(-1.0, lerp(1.35, 1.0, k), lerp(-1.0, -3.2, k)); g.legL.rotation.x = g.legR.rotation.x = lerp(0, -1.4, k);
      g.setExpr(lt > 1.6 ? 'confused' : 'flat'); g.armL.rotation.z = -0.4 * k; g.armR.rotation.z = lt > 1.0 ? 1.0 + Math.sin(lt * 5) * 0.4 : 0; g.head.rotation.y = lt > 1.6 ? -0.4 : 0;
      const p = ease(clamp(lt / d)); look(lerp(2.6, 1.6, p), lerp(5.5, 4.4, p), lerp(6.5, 5.0, p), -1.0, 2.6, -3.0); };
  },
  garyArgue(S) {
    bedroom(S); const g = gary(); g.g.position.set(0.8, 0.1, -0.6); g.g.rotation.y = -0.2; S.scene.add(g.g);
    post = (lt) => { tag(0.8, 4.7, -0.6, 'GARY LIES.', lt, 1.0, { size: 46, border: '#f472b6' }); };
    return (lt, d) => { g.setExpr('angry'); g.head.rotation.x = -0.35; g.armR.rotation.x = -2.9 + Math.sin(lt * 9) * 0.15; g.armL.rotation.z = -0.6 - Math.sin(lt * 6) * 0.3; g.g.position.y = 0.1 + Math.abs(Math.sin(lt * 7)) * 0.1;
      const p = ease(clamp(lt / d)); look(lerp(-1.5, 0.5, p), lerp(2.4, 2.8, p), lerp(6.5, 5.6, p), 0.8, 3.4, -0.6); };
  },
  garyCU(S) {
    bedroom(S); const g = gary(); g.g.position.set(0, 0.1, -1.6); S.scene.add(g.g);
    post = (lt) => { tag(0, 4.5, -1.6, 'SURE, GARY.', lt, 0.5, { size: 46 }); };
    return (lt, d) => { g.setExpr(lt < 0.6 ? 'angry' : 'shock'); g.armL.rotation.x = lt < 0.6 ? -1.4 + Math.sin(lt * 9) * 0.3 : -0.2; g.head.rotation.x = lt > 0.6 ? -0.25 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.2, lerp(2.9, 2.4, p), 0, 3.0, -1.6); };
  },
  reporterStreet(S) {
    napStreet(S, 6); const r = reporter(0.4, 1.8, -0.05); S.scene.add(r.g); const ps = peds(S, 3, 2, -10);
    const T = 0.6;
    post = (lt) => { tag(0.4, 4.6, 1.8, 'HE REPORTS.', lt, 0.1, { size: 44 }); if (lt > T && lt < T + 0.3) star(...proj(1.3, 3.1, 2.6).slice(0, 2), 70, 1); };
    return (lt, d) => { walkPeds(ps, lt, 1.2); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.armL.rotation.x = Math.sin(lt * 2) * 0.1; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 3.6, lerp(10.0, 8.4, p), 0.3, 2.9, 1.8); };
  },
  mayorDoor(S) {
    const T = townHall(S); const m = mayor({ spk: null }); m.g.position.set(0, 0.5, -3.0); S.scene.add(m.g);
    const cr = [0, 1, 2].map(i => { const c = folk(i + 2); c.g.position.set([-4.6, 4.6, 6.4][i], 0, 2.4); c.g.rotation.y = Math.PI + (i ? 0.4 : -0.4); S.scene.add(c.g); return c; });
    post = (lt) => { if (lt > 1.6) tag(0, 5.0, -1.4, 'HE LOOKS... FINE.', lt, 1.6, { size: 48 }); };
    return (lt, d) => { T.door.open(swing(lt, 0.2, 0.5)); const k = clamp((lt - 0.5) / 0.9); m.g.position.z = lerp(-3.0, -1.4, k); if (k > 0 && k < 1) m.walk(lt, 0.4); else { m.legL.rotation.x = m.legR.rotation.x = 0; } m.armR.rotation.z = lt > 1.4 ? 2.6 : 0; m.armL.rotation.z = lt > 1.4 ? -0.4 : 0; m.setExpr(lt > 1.8 ? 'confused' : 'smug');
      cr.forEach((c, i) => c.head.rotation.y = Math.sin(lt + i) * 0.2);
      const p = ease(clamp(lt / d)); look(lerp(0, 1.5, p), lerp(3.0, 3.4, p), lerp(14, 11, p), 0, 3.4, -2); };
  },
  mayorPose(S) {
    townHall(S); const m = mayor(); m.g.position.set(0, 0.5, -1.4); S.scene.add(m.g);
    post = (lt) => { sparkleAt([[-1.2, 4.0, -1.0], [1.2, 3.6, -1.0], [0, 4.6, -1.0]], lt); };
    return (lt, d) => { const ph = Math.floor(lt / 0.6) % 2; m.armL.rotation.z = ph ? -2.6 : -1.5; m.armR.rotation.z = ph ? 2.6 : 1.5; m.armL.rotation.x = ph ? 0 : -1.0; m.armR.rotation.x = ph ? 0 : -1.0; m.g.rotation.y = ph ? 0.3 : -0.3; m.setExpr(lt > 1.2 ? 'angry' : 'smug'); m.head.rotation.x = -0.15;
      const p = ease(clamp(lt / d)); look(lerp(-2.5, 1.0, p), lerp(2.4, 2.8, p), lerp(8, 7, p), 0, 3.6, -1.4); };
  },
  mayorCU(S) {
    townHall(S); const m = mayor(); m.g.position.set(0, 0.5, -1.4); S.scene.add(m.g);
    return (lt, d) => { m.setExpr('angry'); m.armR.rotation.x = -1.7 + Math.sin(lt * 8) * 0.25; m.armR.rotation.z = -0.2; m.head.rotation.x = -0.2; m.g.position.y = 0.5 + Math.abs(Math.sin(lt * 6)) * 0.06;
      const p = ease(clamp(lt / d)); look(lerp(0.7, 0.3, p), 3.5, lerp(3.0, 2.5, p), 0, 3.5, -1.4); };
  },
  witnessStare(S) {
    townHall(S); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.8, 0, 2.2); S.scene.add(w.g); const m = mayor({ spk: null }); m.g.position.set(1.8, 0.5, -1.4); S.scene.add(m.g);
    post = (lt) => { tag(-0.8, 4.7, 2.2, 'HE STARES.', lt, 0.1, { size: 44 }); };
    return (lt, d) => { const ph = Math.floor(lt / 0.5) % 2; m.armL.rotation.z = ph ? -2.6 : -1.5; m.armR.rotation.z = ph ? 2.6 : 1.5; m.setExpr('smug');
      w.setExpr(lt < 0.8 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.8 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : -0.2;
      const p = ease(clamp(lt / d)); look(lerp(-2.2, -1.4, p), 3.7, lerp(9.6, 8.0, p), 0.0, 3.0, 1.0); };
  },
  crowdWalk(S) {
    napStreet(S, 9); const cs = Array.from({ length: 7 }, (_, i) => { const c = folk(i, { expr: 'confused' }); c.g.rotation.y = Math.PI / 2; c.z0 = 0.8 + (i % 3) * 1.0; c.x0 = -14 + i * 1.8; S.scene.add(c.g); return c; });
    post = (lt) => { rings(...proj(14, 6, 0).slice(0, 2), lt, 4); tag(-6, 4.8, 1.6, 'THEY FOLLOW.', lt, 0.4, { size: 46 }); };
    return (lt, d) => { cs.forEach((c, i) => { c.g.position.set(c.x0 + lt * 2.6, 0, c.z0); c.walk(lt + i * 0.37, 0.45); c.head.rotation.y = Math.sin(lt * 2 + i) * 0.2; });
      const p = ease(clamp(lt / d)); look(lerp(-8, 0, p), 4.6, 14, lerp(-8, -2, p), 2.8, 0); };
  },
  studioExt(S) {
    const E = studioExt(S); const cs = Array.from({ length: 6 }, (_, i) => { const c = folk(i + 1, { expr: i % 2 ? 'shock' : 'confused' }); c.g.position.set(-5 + i * 2, 0, 2.0 + (i % 2) * 1.0); c.g.rotation.y = Math.PI + (i - 2.5) * 0.1; S.scene.add(c.g); return c; });
    post = (lt) => { rings(...proj(0, 5.2, -2.8).slice(0, 2), lt, 4, 'rgba(248,113,113,', 1.4); };
    return (lt, d) => { E.onair.visible = Math.sin(lt * 8) > -0.4; cs.forEach((c, i) => { c.head.rotation.x = -0.25; c.g.position.y = Math.abs(Math.sin(lt * 5 + i)) * 0.05; });
      const p = ease(clamp(lt / d)); look(lerp(3, 0, p), lerp(3.5, 4.5, p), lerp(16, 13, p), 0, lerp(4.0, 5.0, p), -3); };
  },
  reporterFollow(S) {
    studioExt(S); const r = reporter(3, 2.6, -0.5); S.scene.add(r.g); const cs = [0, 1, 2].map(i => { const c = folk(i + 3); c.g.position.set(-3 + i * 2.2, 0, 1.0); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; });
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(4.0, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.armR.rotation.z = -0.3; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat'); cs.forEach((c, i) => c.head.rotation.y = Math.sin(lt + i) * 0.3);
      const p = ease(k); look(lerp(6.0, 3.2, p), 3.8, lerp(11.5, 10.5, p), lerp(3.0, 1.0, p), 3.4, 0); };
  },
  reporterCam(S) {
    const E = studioExt(S); const r = reporter(0.4, 1.6, 0.0); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { E.onair.visible = Math.sin(lt * 4) > -0.6; r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat');
      const z = lerp(9.8, 6.4, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 1.6); };
  },
  studioInside(S) {
    const I = studioIn(S); const n = narratorGuy(); n.g.position.set(0, 0.0, -0.6); n.g.rotation.y = 0; seat(n, 0.35); S.scene.add(n.g);
    const scr = labelBox(3.6, 1.2, 0.08, ['SCRIPT'], '#f8fafc', '#111', 90); scr.position.set(-3.5, 1.4, -1.0); scr.rotation.x = -1.2; S.scene.add(scr);
    post = (lt) => { rings(...proj(1.0, 3.1, 0.5).slice(0, 2), lt, 3, 'rgba(253,224,71,', 1.6); };
    return (lt, d) => { I.tick(lt); n.armL.rotation.x = -1.4 + Math.sin(lt * 3) * 0.2; n.armR.rotation.x = -1.2 + Math.sin(lt * 2.5) * 0.3; n.setExpr('neutral'); n.head.rotation.x = -0.05;
      const p = ease(clamp(lt / d)); look(lerp(-3.5, -1.5, p), lerp(4.4, 3.8, p), lerp(9.5, 7.2, p), 0, 3.0, -0.4); };
  },
  directorEnter(S) {
    const I = studioIn(S); const n = narratorGuy({ spk: null }); n.g.position.set(0, 0, -0.6); seat(n, 0.35); S.scene.add(n.g); const dd = director({ spk: null }); S.scene.add(dd.g);
    const door = makeDoor({ kind: 'dark', color: '#111827' }); door.g.position.set(-6.85, 0.1, -1.5); door.g.rotation.y = Math.PI / 2; S.scene.add(door.g);
    return (lt, d) => { I.tick(lt); door.open(swing(lt, 0.0, 0.4)); const k = clamp((lt - 0.2) / 1.4); dd.g.position.set(lerp(-6.2, -2.2, k), 0.1, lerp(-1.5, 0.6, k)); dd.g.rotation.y = lerp(Math.PI / 2, 0.7, clamp((k - 0.6) / 0.4)); if (k < 1) dd.walk(lt, 0.4); dd.armL.rotation.x = -1.2; dd.setExpr('flat');
      n.head.rotation.y = lerp(0, -0.8, ease(clamp((lt - 0.6) / 0.5))); n.setExpr(lt > 1.0 ? 'nervous' : 'neutral'); n.armL.rotation.x = -1.4; I.onair.visible = true;
      const p = ease(clamp(lt / d)); look(lerp(3.5, 2.5, p), 4.0, lerp(8.5, 7.5, p), -1.8, 2.9, -0.4); };
  },
  directorCU(S) {
    const I = studioIn(S); const dd = director(); dd.g.position.set(-1.0, 0.1, 0.0); dd.g.rotation.y = 0.15; S.scene.add(dd.g);
    return (lt, d) => { I.tick(lt, 0.4); const k = ease(clamp((lt - 0.2) / 0.5)); dd.armL.rotation.x = lerp(-0.8, -1.3, k); dd.armL.rotation.z = lerp(0, -0.5, k); dd.setExpr('flat'); dd.head.rotation.y = Math.sin(lt * 0.6) * 0.04; dd.armR.rotation.x = lt > 2.0 ? -0.6 + Math.sin(lt * 4) * 0.15 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.2, -0.3, p), 3.5, lerp(4.4, 3.8, p), -1.0, 3.25, 0); };
  },
  holdNarr(S) {
    const I = studioIn(S); const n = narratorGuy(); n.g.position.set(0, 0, -0.6); seat(n, 0.35); S.scene.add(n.g);
    const ph = new THREE.Group(); S.scene.add(ph);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { I.tick(lt, lt < 2.0 ? 0.05 : 0.5); n.setExpr(lt < 2.0 ? 'flat' : 'angry'); const k = ease(clamp((lt - 2.2) / 0.5)); n.armL.rotation.x = lerp(-0.2, -2.8, k); n.armR.rotation.x = lerp(-0.2, -2.8, k); n.armL.rotation.z = -0.3 * k; n.armR.rotation.z = 0.3 * k;
      look(0, 3.3, lerp(4.6, 4.3, clamp(lt / d)), 0, 3.0, -0.6); };
  },
  chickenHop(S) {
    const I = studioIn(S); const n = narratorGuy({ spk: null, noPhones: true }); S.scene.add(n.g); const ch = chicken({ s: 1.0, phones: true }); S.scene.add(ch.g);
    post = (lt) => { feathers(...proj(0, 2.6, -0.6).slice(0, 2), lt, 0.55, 0.8); };
    return (lt, d) => { I.tick(lt, 0.2); n.g.position.set(lerp(0.6, 5.5, clamp(lt / 1.2)), 0, lerp(0.6, 1.8, clamp(lt / 1.2))); n.g.rotation.y = Math.PI / 2; n.walk(lt, 0.45); n.setExpr('angry');
      const k = clamp((lt - 0.3) / 0.35); ch.g.position.set(lerp(-2.2, 0, k), lerp(0, 1.6, k) + Math.sin(k * Math.PI) * 1.4, -0.6); ch.flap(lt, lt < 0.8 ? 1 : 0.1); ch.g.rotation.y = lerp(0.8, 0, k);
      const p = ease(clamp(lt / d)); look(lerp(-1.5, -0.5, p), 3.6, lerp(7.5, 6.6, p), 0, 2.6, -0.6, lt > 0.6 && lt < 0.8 ? 0.06 : 0, lt); };
  },
  chickenMic(S) {
    const I = studioIn(S); const ch = chicken({ s: 1.0, phones: true, spk: 'x' }); ch.g.position.set(0, 1.6, -0.6); S.scene.add(ch.g);
    post = (lt) => { rings(...proj(1.0, 3.1, 0.5).slice(0, 2), lt, 3, 'rgba(255,255,255,', 1.8); };
    return (lt, d) => { I.tick(lt); I.onair.visible = Math.sin(lt * 8) > -0.3; ch.cluck(lt); ch.flap(lt, 0.3); ch.g.rotation.y = Math.sin(lt * 1.5) * 0.15;
      const p = ease(clamp(lt / d)); look(lerp(1.6, 0.6, p), 3.4, lerp(6.0, 4.8, p), 0, 2.8, -0.2); };
  },
  townChicken(S) {
    napStreet(S, 6); const cs = [[-3.2, 0, 'BOK.'], [0, 3, 'BOK BOK?'], [3.2, 4, 'BAGAWK.']].map(([x, i]) => { const c = folk(i, { expr: 'confused' }); c.g.position.set(x, 0, 1.6); S.scene.add(c.g); return c; });
    const L = ['BOK.', 'BOK BOK?', 'BAGAWK.'];
    post = (lt) => { cs.forEach((c, i) => tag(c.g.position.x, 4.6, 1.6, L[i], lt, 0.15 + i * 0.3, { size: 50, border: '#ffffff' })); };
    return (lt, d) => { cs.forEach((c, i) => { c.head.rotation.z = Math.sin(lt * 2 + i) * 0.2; c.armR.rotation.x = -0.8 + Math.sin(lt * 3 + i) * 0.2; c.setExpr(i === 1 ? 'shock' : 'confused'); });
      const p = ease(clamp(lt / d)); look(lerp(-1.0, 1.0, p), 4.0, lerp(12, 10.8, p), 0, 3.0, 1.6); };
  },
  chickenCU(S) {
    const I = studioIn(S); const ch = chicken({ s: 1.0, phones: true, spk: 'x' }); ch.g.position.set(0, 1.6, -0.6); ch.g.rotation.y = 0.25; S.scene.add(ch.g);
    post = (lt) => { sparkleAt([[-0.8, 4.0, -0.4], [0.9, 3.7, -0.4]], lt, 0.7); };
    return (lt, d) => { I.tick(lt); ch.cluck(lt, 1.2); ch.flap(lt, 0.15);
      const p = ease(clamp(lt / d)); look(lerp(-0.2, -0.5, p), lerp(3.6, 3.7, p), lerp(3.6, 3.2, p), 0, 3.5, -0.6); };
  },
  reporterLower(S) {
    const I = studioIn(S); const ch = chicken({ s: 1.0, phones: true, spk: 'x' }); ch.g.position.set(0, 1.6, -0.6); S.scene.add(ch.g);
    const r = reporter(-2.0, 2.6, 0.3); S.scene.add(r.g);
    post = (lt) => { tag(-2.0, 4.8, 2.6, 'HE GIVES UP.', lt, 0.9, { size: 44, border: '#ffffff' }); };
    return (lt, d) => { I.tick(lt); ch.cluck(lt, 0.5); ch.flap(lt, 0.2);
      const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(-1.2, -0.8, p), 3.6, lerp(9.2, 8.6, p), -0.6, 3.0, 0.4); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['tagPush', 2.1], ['peopleTags', 3.9], ['witnessShout', 5.8],
  ['garyBed', 8.0, { noGround: true }], ['garyArgue', 10.9, { noGround: true }], ['garyCU', 12.4, { noGround: true }], ['reporterStreet', 13.8],
  ['mayorDoor', 16.9], ['mayorPose', 19.5], ['mayorCU', 21.3], ['witnessStare', 23.7],
  ['crowdWalk', 26.9], ['studioExt', 29.0], ['reporterFollow', 31.2], ['reporterCam', 32.8],
  ['studioInside', 37.3, { noGround: true }], ['directorEnter', 39.3, { noGround: true }], ['directorCU', 41.3, { noGround: true }], ['holdNarr', 45.2, { noGround: true }],
  ['chickenHop', 48.5, { noGround: true }], ['chickenMic', 49.8, { noGround: true }], ['townChicken', 51.9], ['chickenCU', 53.2, { noGround: true }], ['reporterLower', 55.2, { noGround: true }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['VOICE', 'NARRATING', 'WHY', 'NEGATIVE', 'AURA', 'GARY', 'REGRETTED', 'MORNINGS', 'NORMAL', 'MAYOR', 'FINE', 'MAJESTIC', 'HANDSOME', 'HAND', 'RECORDING', 'STUDIO', 'EXPLANATION', 'DIRECTOR', 'CLIPBOARD', 'REVIEW', 'HUZZ', 'QUIT', 'BOK', 'BAGAWK']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], g: ['GARY', '#93c5fd'], m: ['MAYOR', '#fca5a5'], d: ['DIRECTOR', '#d8b4fe'], x: ['CHICKEN', '#fde047'] };
