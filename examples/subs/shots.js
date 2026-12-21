// ================= Episode 19: Everyone speaks subtitles =================
// ---------- floating subtitles (closed-caption boxes above heads) ----------
function wrapText(text, maxW) { const words = text.split(' '); const out = []; let cur = ''; words.forEach(w => { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; }); if (cur) out.push(cur); return out; }
function subBox(sx, sy, text, lt, t0, o = {}) {
  if (lt < t0) return; if (o.t1 != null && lt > o.t1 + 0.12) return;
  const age = lt - t0; const fs = Math.max(40, o.size || 46); ctx.save(); ctx.font = `900 ${fs}px Cap`;
  const lines = wrapText(text, o.maxW || 560); const lw = Math.max(...lines.map(l => ctx.measureText(l).width));
  const pad = fs * 0.42, bw = lw + pad * 2, bh = lines.length * fs * 1.18 + pad * 1.6;
  let s = back(clamp(age / 0.22)); if (o.t1 != null && lt > o.t1) s *= 1 - clamp((lt - o.t1) / 0.12);
  const bx = clamp(sx, bw / 2 + 24, W - bw / 2 - 24); const by = clamp(sy - bh / 2 - 34, (o.minY ?? 110) + bh / 2, (o.maxY ?? 1200) - bh / 2);
  ctx.translate(bx, by + Math.sin(lt * 2.2 + sx * 0.01) * 5); ctx.scale(s, s); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = o.bg || 'rgba(12,12,18,0.86)'; ctx.strokeStyle = o.border || '#ffffff'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 12); ctx.fill(); ctx.stroke();
  // little pointer toward the speaker
  const px = clamp(sx - bx, -bw / 2 + 30, bw / 2 - 30); if (!o.noPtr) { ctx.beginPath(); ctx.moveTo(px - 16, bh / 2 - 2); ctx.lineTo(px, bh / 2 + 24); ctx.lineTo(px + 16, bh / 2 - 2); ctx.closePath(); ctx.fillStyle = o.border || '#ffffff'; ctx.fill(); }
  // CC tab
  ctx.font = '900 26px Cap'; const tw = ctx.measureText(o.tab || 'CC').width + 26; ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#111'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-bw / 2 - 10, -bh / 2 - 22, tw, 36, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#111'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.tab || 'CC', -bw / 2 - 10 + tw / 2, -bh / 2 - 3);
  // typed text
  ctx.font = `900 ${fs}px Cap`; ctx.textAlign = 'left'; let left = Math.floor(age * (o.cps || 45)) + 1;
  lines.forEach((l, i) => { const shown = l.slice(0, Math.max(0, left)); left -= l.length + 1; const y = -bh / 2 + pad * 0.8 + fs * 0.6 + i * fs * 1.18;
    ctx.fillStyle = (o.col || (l.startsWith('[') ? '#fde047' : '#ffffff')); ctx.fillText(shown, -lw / 2, y); });
  ctx.restore();
}
function headTop(c, up = 1.5) { const v = new THREE.Vector3(0, up, 0); c.head.localToWorld(v); return v; }
function subOn(c, text, lt, t0, o = {}) { const v = headTop(c, o.up || 1.5); const [sx, sy, sz] = proj(v.x, v.y, v.z); if (sz > 1) return; subBox(sx, sy, text, lt, t0, o); }
function poof(c, lt, t0) { if (lt < t0 || lt > t0 + 0.5) return; const v = headTop(c, 1.9); const [sx, sy] = proj(v.x, v.y, v.z); const k = (lt - t0) / 0.5; ctx.save(); ctx.globalAlpha = 1 - k; ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#111'; ctx.lineWidth = 5; for (let i = 0; i < 7; i++) { const a = i * 0.9; ctx.beginPath(); ctx.arc(sx + Math.cos(a) * (30 + k * 110), sy + Math.sin(a) * (20 + k * 70), 26 * (1 - k) + 6, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
// ---------- the technician (teal hoodie, black headset, tablet) ----------
function technician(o = {}) {
  const c = makeChar({ shirt: '#0d9488', pants: '#1f2937', hair: '#111', bun: true, lashes: true, skin: '#8d5a3b', acc: 'glasses', expr: 'flat', spk: 't', collar: '#115e59', belt: '#115e59', shoes: '#f8fafc', ...o });
  const hood = box(1.1, 0.75, 0.32, lam('#0f766e')); hood.position.set(0, 2.3, -0.46); c.g.add(hood);
  [-1, 1].forEach(s => { const d = box(0.06, 0.5, 0.05, lam('#f8fafc'), false, 0.015); d.position.set(0.18 * s, 2.05, 0.36); c.g.add(d); });
  const pk = box(0.8, 0.32, 0.06, lam('#115e59'), false, 0.02); pk.position.set(0, 1.5, 0.35); c.g.add(pk);
  const hb = box(1.22, 0.12, 0.24, lam('#111'), false, 0.02); hb.position.y = 1.22; c.head.add(hb);
  [-1, 1].forEach(s => { const cup = box(0.2, 0.48, 0.48, lam('#111'), false, 0.02); cup.position.set(s * 0.63, 0.6, 0); c.head.add(cup); });
  const boom = box(0.06, 0.06, 0.55, lam('#111'), false, 0.015); boom.position.set(0.6, 0.38, 0.3); boom.rotation.y = -0.35; c.head.add(boom);
  const tip = box(0.13, 0.13, 0.13, lam('#374151'), false, 0.015); tip.position.set(0.48, 0.36, 0.58); c.head.add(tip);
  return c;
}
const TAB_ROWS = [['GRAVITY', 'ON'], ['WEATHER', 'AUTO'], ['DAYLIGHT', 'ON'], ['LAUGH TRACK', 'OFF'], ['SUBTITLES', 'ON'], ['INNER MONOLOGUE', 'ON'], ['DRAMATIC MUSIC', 'ON']];
function makeTablet(o = {}) {
  const g = new THREE.Group(); const cv = document.createElement('canvas'); cv.width = 640; cv.height = 448; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const fr = box(1.5, 1.08, 0.08, lam('#111827'), true, 0.03); g.add(fr);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 0.95), new THREE.MeshBasicMaterial({ map: tx })); scr.position.z = 0.045; g.add(scr);
  let key = '';
  const api = { g, draw(st = {}) {
    const scroll = st.scroll || 0, hi = st.hi || 0, off = st.off || 0, cur = st.cursor ?? -1; const k = [scroll.toFixed(2), hi.toFixed(1), off.toFixed(2), cur].join('|'); if (k === key) return; key = k;
    const c = cv.getContext('2d'); c.fillStyle = '#0b1220'; c.fillRect(0, 0, 640, 448);
    c.save(); c.beginPath(); c.rect(0, 70, 640, 378); c.clip();
    TAB_ROWS.forEach(([n, v], i) => { const y = 90 + i * 86 - scroll * 190; const mono = n === 'INNER MONOLOGUE';
      c.fillStyle = i % 2 ? '#111a2e' : '#152038'; c.fillRect(16, y, 608, 76);
      if (mono && hi > 0) { c.strokeStyle = `rgba(239,68,68,${0.5 + 0.5 * hi})`; c.lineWidth = 8; c.strokeRect(20, y + 4, 600, 68); }
      c.fillStyle = mono && hi > 0 ? '#fecaca' : '#e2e8f0'; c.font = '900 34px Cap'; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(n, 40, y + 38);
      let on = v === 'ON'; let kn = on ? 1 : 0; if (mono) kn = 1 - off; const tg = mono ? (kn > 0.5 ? 'ON' : 'OFF') : v;
      if (v === 'AUTO') { c.fillStyle = '#38bdf8'; c.font = '900 30px Cap'; c.textAlign = 'right'; c.fillText('AUTO', 590, y + 38); }
      else { c.fillStyle = kn > 0.5 ? '#22c55e' : '#475569'; c.beginPath(); c.roundRect(500, y + 18, 96, 42, 21); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(521 + kn * 54, y + 39, 17, 0, 7); c.fill();
        c.fillStyle = '#94a3b8'; c.font = '900 22px Cap'; c.textAlign = 'right'; c.fillText(tg, 488, y + 39); }
      if (cur === i) { c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(16, y, 608, 76); } });
    c.restore();
    c.fillStyle = '#0d9488'; c.fillRect(0, 0, 640, 70); c.fillStyle = '#fff'; c.font = '900 36px Cap'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('TOWN SETTINGS', 26, 36);
    c.fillStyle = '#99f6e4'; c.font = '900 24px Cap'; c.textAlign = 'right'; c.fillText('ADMIN', 610, 36);
    tx.needsUpdate = true; } };
  api.draw(); g.scale.setScalar(o.s || 1); return api;
}
// ---------- sets ----------
function elevator(S, o = {}) {
  S.scene.background.set('#27272a'); S.scene.fog.color.set('#27272a');
  room(S, 8, 6, 6, '#a1a1aa', '#3f3f46', { light: 20, ceil: '#d4d4d8' });
  for (let i = 0; i < 4; i++) { const p = box(1.7, 4.6, 0.08, lam(i % 2 ? '#d4d4d8' : '#e4e4e7'), false, 0.02); p.position.set(-2.85 + i * 1.9, 2.9, -2.86); S.scene.add(p); }
  const rail = box(7.6, 0.14, 0.18, lam('#facc15'), false, 0.02); rail.position.set(0, 2.1, -2.7); S.scene.add(rail);
  const ind = labelBox(1.6, 0.7, 0.08, ['▲ 3'], '#111827', '#f87171', 110); ind.position.set(0, 5.4, -2.8); S.scene.add(ind);
  const panel = box(0.12, 2.2, 0.9, lam('#52525b'), false, 0.02); panel.position.set(3.85, 2.6, -1.2); S.scene.add(panel);
  const btns = []; for (let i = 0; i < 10; i++) { const m = new THREE.MeshBasicMaterial({ color: '#e5e7eb' }); const b = box(0.06, 0.22, 0.22, m, false, 0.015); b.position.set(3.78, 1.8 + Math.floor(i / 2) * 0.38, -1.42 + (i % 2) * 0.42); S.scene.add(b); btns.push(m); }
  // front wall with the open doorway
  const fm = lam('#71717a'); [[-3.4, 3, 1.4, 6], [3.4, 3, 1.4, 6], [0, 5.5, 8, 1.0]].forEach(([x, y, w, h]) => { const b = box(w, h, 0.4, fm, false, 0.04); b.position.set(x, y, 3.2); S.scene.add(b); });
  [-1, 1].forEach(s => { const d = box(0.9, 5, 0.12, lam('#a1a1aa'), false, 0.03); d.position.set(s * 3.1, 2.5, 3.5); S.scene.add(d); });
  const fl = box(14, 0.2, 8, lam('#78716c'), false, 0); fl.position.set(0, -0.02, 7.2); S.scene.add(fl);
  const lw = box(14, 7, 0.3, lam('#e7e5e4'), false, 0); lw.position.set(0, 3.5, 3.45); lw.scale.x = 1; // lobby wall around doors
  [-1, 1].forEach(s => { const b = box(3, 7, 0.3, lam('#e7e5e4'), false, 0.04); b.position.set(s * 5.6, 3.5, 3.45); S.scene.add(b); });
  return { btns, ind };
}
function controlRoom(S) {
  room(S, 16, 12, 7, '#1e293b', '#0f172a', { light: 26, ceil: '#0f172a' });
  const scrCols = ['#38bdf8', '#4ade80', '#f472b6', '#facc15', '#a78bfa', '#fb923c', '#22d3ee', '#f87171'];
  const scrs = []; for (let i = 0; i < 8; i++) { const fr = box(2.6, 1.6, 0.15, lam('#020617'), false, 0.04); const x = -5.4 + (i % 4) * 3.6, y = 2.8 + Math.floor(i / 4) * 2.0; fr.position.set(x, y, -5.8); S.scene.add(fr);
    const t = labelTex([['CAM ' + (i + 1)], ['CC: ON'], ['TOWN SQ'], ['SCHOOL'], ['LIFT 2'], ['HALL'], ['SUBS ON'], ['ERROR']][i], '#0b1220', scrCols[i], 512, 320, 80, '#0b1220');
    const s = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.4), new THREE.MeshBasicMaterial({ map: t })); s.position.set(x, y, -5.71); S.scene.add(s); scrs.push(s); }
  const sg = labelBox(6, 0.9, 0.1, ['TOWN CONTROL ROOM'], '#0d9488', '#ffffff', 80); sg.position.set(0, 6.4, -5.85); S.scene.add(sg);
  const desk = box(9, 1.2, 1.8, lam('#334155')); desk.position.set(0, 0.6, -3.6); S.scene.add(desk);
  const top = box(9.1, 0.1, 1.9, lam('#475569'), false, 0.02); top.position.set(0, 1.25, -3.6); S.scene.add(top);
  const leds = []; for (let i = 0; i < 16; i++) { const m = new THREE.MeshBasicMaterial({ color: ['#22c55e', '#ef4444', '#facc15', '#38bdf8'][i % 4] }); const k = box(0.18, 0.06, 0.18, m, false, 0); k.position.set(-4 + (i % 8) * 1.1, 1.33, -3.9 + Math.floor(i / 8) * 0.6); S.scene.add(k); leds.push(k); }
  [-7, 7].forEach(x => { const r = box(1.4, 5, 1.6, lam('#111827')); r.position.set(x, 2.5, -3.5); S.scene.add(r); for (let j = 0; j < 8; j++) { const l = box(0.06, 0.1, 0.1, new THREE.MeshBasicMaterial({ color: j % 3 ? '#22c55e' : '#38bdf8' }), false, 0); l.position.set(x - Math.sign(x) * 0.72, 1 + j * 0.5, -3.0); S.scene.add(l); leds.push(l); } });
  const ch = chair('#0f766e'); ch.position.set(-2.2, 0, -1.8); ch.rotation.y = 0.4; S.scene.add(ch);
  const mug = box(0.3, 0.4, 0.3, lam('#f8fafc'), true, 0.02); mug.position.set(2.8, 1.5, -3.2); S.scene.add(mug);
  return { scrs, leds, tick(lt) { leds.forEach((l, i) => l.visible = Math.sin(lt * 5 + i * 1.7) > -0.4); } };
}
function walkers(S, xs, seed = 1) { return xs.map(([x, z, dir], i) => { const c = folk(i + seed); c.g.position.set(x, 0, z); c.g.rotation.y = dir * Math.PI / 2; S.scene.add(c.g); return { c, dir, x, i }; }); }
function hallCrowd(S, n = 8, z0 = 4.5) { return Array.from({ length: n }, (_, i) => { const c = folk(i + 1, { expr: 'neutral' }); c.g.position.set(-5.6 + (i % 5) * 2.8 + (i > 4 ? 1.4 : 0), 0, z0 + (i > 4 ? 2.4 : 0)); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; }); }
// ---------- shots ----------
const SHOTS = {
  // 0-2.0 wide street: subtitles pop above every pedestrian
  townWide(S) {
    street(S, 4); const ps = walkers(S, [[-2.4, 1.0, -1], [0.0, 2.4, 1], [2.6, 1.2, 1]], 1);
    const T = [['[WALKING]', 0.15], ['DID I LOCK MY DOOR?', 0.55], ['I LOVE SOUP.', 0.95]];
    post = (lt) => ps.forEach(({ c }, i) => subOn(c, T[i][0], lt, T[i][1], { size: 40, maxW: 300, up: i === 1 ? 3.4 : 1.5 }));
    return (lt, d) => { walkPeds(ps, lt, 0.7); ps.forEach(({ c }, i) => c.setExpr(lt > T[i][1] + 0.3 ? 'confused' : 'neutral'));
      const p = easeOut(clamp(lt / d)); look(lerp(-1.5, 0.5, p), lerp(6.0, 4.6, p), lerp(18, 14, p), 0, lerp(4.4, 3.8, p), 1.5); };
  },
  // 2.0-3.6 push in: a man looks up at the text over his own head
  subPush(S) {
    street(S, 6); const m = folk(3, { expr: 'neutral' }); m.g.position.set(0, 0, 1.6); S.scene.add(m.g); const bg = peds(S, 2, 4, -8);
    post = (lt) => { subOn(m, 'WHY IS THERE TEXT ON MY HEAD?', lt, 0.25, { size: 48, maxW: 520 }); if (lt > 0.9) sweat(lt, 0.7, 3.9, 1.8, 0.9); };
    return (lt, d) => { walkPeds(bg, lt, 1.0); m.setExpr(lt > 0.7 ? 'shock' : 'confused'); m.head.rotation.x = -lerp(0, 0.45, ease(clamp((lt - 0.3) / 0.5))); m.head.rotation.y = Math.sin(lt * 3) * 0.12;
      m.armL.rotation.z = lt > 0.8 ? -lerp(0, 2.6, ease(clamp((lt - 0.8) / 0.3))) : 0; m.armL.rotation.x = lt > 0.8 ? Math.sin(lt * 14) * 0.2 : 0;
      const p = easeOut(clamp(lt / d)); look(lerp(1.4, 0.6, p), lerp(3.6, 3.4, p), lerp(11, 6.2, p), 0, lerp(3.3, 3.4, p), 1.6); };
  },
  // 3.6-5.5 low angle in the square: everyone points at their captions
  crowdLow(S) {
    street(S, 9); const cs = [0, 1, 2, 3, 4].map(i => { const c = folk(i + 2, { expr: ['shock', 'confused', 'worried', 'shock', 'nervous'][i] }); c.g.position.set(-4.4 + i * 2.2, 0, 1.2 + (i % 2) * 1.0); c.g.rotation.y = (i - 2) * -0.15; S.scene.add(c.g); return c; });
    const T = ['HELLO?', 'IS THIS ON?', 'I HAVE TO SNEEZE.', 'WHAT.', '[NERVOUS HUM]'];
    post = (lt) => cs.forEach((c, i) => subOn(c, T[i], lt, 0.1 + i * 0.22, { size: 38, maxW: 250, up: i % 2 ? 3.2 : 1.5 }));
    return (lt, d) => { cs.forEach((c, i) => { c.armR.rotation.z = 2.5 + Math.sin(lt * 6 + i) * 0.2; c.head.rotation.x = -0.3; c.g.position.y = Math.abs(Math.sin(lt * 5 + i)) * 0.06; });
      const p = ease(clamp(lt / d)); look(lerp(-2.5, 2.5, p), 1.8, 12.5, 0, 3.4, 1.5); };
  },
  // 5.5-8.3 witness freezes, then shouts; his caption shouts too
  witnessShout(S) {
    street(S, 5); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const bg = peds(S, 2, 3, -9); const T = 0.4;
    post = (lt) => { if (lt > T && lt < T + 1.6) shockLines(...proj(0.3, 3.0, 1.6).slice(0, 2), lt, '#fde047'); subOn(w, lt < T + 1.2 ? 'BINGUS DELUXE!' : '[SCREAMING]', lt, lt < T + 1.2 ? T : T + 1.2, { size: 60, maxW: 700, cps: 60, border: '#fde047' }); };
    return (lt, d) => { walkPeds(bg, lt, 1.2);
      if (lt < T) { w.setExpr('flat'); } else { w.setExpr('shock'); w.armR.rotation.z = 2.4 + Math.sin(lt * 12) * 0.2; w.armL.rotation.z = -2.4 - Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 7)) * 0.35 * Math.exp(-(lt - T) * 1.4) : 0;
      look(lerp(1.6, 0.8, easeOut(clamp(lt / d))), 3.3, lerp(11.5, 7.4, easeOut(clamp(lt / 1.0))), 0.3, 3.1, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  // 8.3-10.0 classroom wide: the teacher writes; a thought caption rises above her
  classWide(S) {
    const C = classroom(S); const t = teacher({ spk: null }); t.g.position.set(-1.6, 0, -4.4); S.scene.add(t.g);
    post = (lt) => subOn(t, 'I NEED A NAP.', lt, 0.5, { size: 50, maxW: 500, tab: 'THINKING' });
    return (lt, d) => { t.g.rotation.y = lerp(Math.PI * 0.85, 0.2, ease(clamp((lt - 0.2) / 0.5))); t.armR.rotation.x = lt < 0.5 ? -2.4 + Math.sin(lt * 20) * 0.15 : -0.3; t.setExpr(lt > 0.6 ? 'smile' : 'neutral');
      C.kids.forEach((k, i) => { k.head.rotation.x = lt > 0.8 + i * 0.1 ? -0.35 : 0; k.setExpr(lt > 0.9 + i * 0.1 ? 'shock' : 'confused'); });
      const p = ease(clamp(lt / d)); look(lerp(-3.5, -2.0, p), lerp(5.6, 5.0, p), lerp(5.9, 4.5, p), -0.6, 2.9, -3.2); };
  },
  // 10.0-11.7 track along the desks: every kid has a caption too
  classTrack(S) {
    const C = classroom(S); const t = teacher({ spk: null }); t.g.position.set(-1.6, 0, -4.4); S.scene.add(t.g);
    const T = ['IS IT LUNCH YET?', 'I DID NOT DO THE HOMEWORK.', 'MY PENCIL IS MY FRIEND.'];
    post = (lt) => [0, 1, 2].forEach(i => subOn(C.kids[i], T[i], lt, 0.1 + i * 0.35, { size: 36, maxW: 300 }));
    return (lt, d) => { C.kids.forEach((k, i) => { k.head.rotation.y = Math.sin(lt * 2 + i) * 0.2; k.armR.rotation.x = -1.2 + Math.sin(lt * 4 + i) * 0.1; k.setExpr(['smile', 'nervous', 'love'][i % 3]); }); t.g.rotation.y = 0.2;
      const x = lerp(-4.5, 3.5, ease(clamp(lt / d))); look(x, 3.6, -3.0, x + 0.5, 1.9, 1.6); };
  },
  // 11.7-13.9 teacher close-up: says one thing, the caption says another
  teacherCU(S) {
    const C = classroom(S); const t = teacher(); t.g.position.set(0, 0, -4.2); S.scene.add(t.g);
    post = (lt) => subOn(t, 'I HAVE NO FAVORITES.', lt, 0.7, { size: 52, maxW: 560, tab: 'THINKING' });
    return (lt, d) => { t.setExpr('smile'); t.armL.rotation.z = -0.5 - Math.sin(lt * 3) * 0.15; t.armR.rotation.x = -0.6 + Math.sin(lt * 2) * 0.1; t.head.rotation.y = Math.sin(lt * 1.4) * 0.08;
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.4, p), 3.3, lerp(0.4, -0.9, p), 0, 3.1, -4.2); };
  },
  // 13.9-14.8 kids react: flat stares
  kidsReact(S) {
    const C = classroom(S);
    post = (lt) => { subOn(C.kids[0], 'RUDE.', lt, 0.1, { size: 44 }); subOn(C.kids[1], 'WOW.', lt, 0.25, { size: 44 }); };
    return (lt, d) => { C.kids.forEach((k, i) => { k.setExpr('flat'); k.head.rotation.x = 0; k.head.rotation.y = Math.sin(lt * 2 + i) * 0.05; });
      const p = ease(clamp(lt / d)); look(lerp(-1.5, -1.9, p), 2.6, lerp(-3.0, -2.6, p), -1.8, 2.0, 1.5); };
  },
  // 14.8-18.1 reporter in the classroom doorway; his own caption betrays him
  reporterSchool(S) {
    const C = classroom(S); const r = reporter(-0.2, 3.6, 0.1); S.scene.add(r.g); r.spk = 'r'; const T = 0.15;
    post = (lt) => { if (lt > T && lt < T + 0.35) star(...proj(0.8, 3.8, 3.8).slice(0, 2), 80, 1); subOn(r, 'I SHOULD HAVE BEEN A DENTIST.', lt, 1.2, { size: 44, maxW: 480 }); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.setExpr('flat'); r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; C.kids.forEach((k, i) => { k.head.rotation.y = Math.sin(lt * 1.5 + i) * 0.4; });
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.4, lerp(10.2, 8.6, p), -0.1, 2.9, 3.0); };
  },
  // 18.1-20.6 elevator wide: total silence, the captions start popping
  elevatorWide(S) {
    const E = elevator(S, {}); const cs = [0, 1, 2, 3].map(i => { const c = folk(i + 1, { expr: 'flat' }); c.g.position.set(-2.55 + i * 1.7, 0, -1.4 + (i % 2) * 0.8); S.scene.add(c.g); return c; });
    const T = [['DON\'T MAKE EYE CONTACT.', 0.6], ['WHO BROUGHT TUNA?', 1.1], ['[HUMMING]', 1.5], ['HIS SHOES ARE UGLY.', 1.9]];
    post = (lt) => cs.forEach((c, i) => subOn(c, T[i][0], lt, T[i][1], { size: 34, maxW: 250 }));
    return (lt, d) => { cs.forEach((c, i) => { c.head.rotation.y = lt > T[i][1] ? Math.sin(lt * 2 + i) * 0.25 : 0; c.setExpr(lt > T[i][1] ? ['nervous', 'side', 'flat', 'smug'][i] : 'flat'); });
      const p = ease(clamp(lt / d)); look(0, lerp(3.6, 3.4, p), lerp(13, 9.6, p), 0, 3.3, -1.0); };
  },
  // 20.6-22.3 elevator close: the shoe guy reads his neighbour's caption
  elevatorCU(S) {
    elevator(S); const a = folk(4, { expr: 'flat' }); a.g.position.set(-0.8, 0, -0.9); S.scene.add(a.g); const b = folk(2, { expr: 'smug' }); b.g.position.set(0.9, 0, -0.9); S.scene.add(b.g);
    post = (lt) => { subOn(a, 'MY SHOES ARE NOT UGLY.', lt, 0.15, { size: 38, maxW: 300 }); subOn(b, 'THEY ARE.', lt, 0.9, { size: 42 }); };
    return (lt, d) => { a.head.rotation.y = lt > 0.5 ? 0.6 : 0; a.setExpr(lt > 0.5 ? 'angry' : 'flat'); b.head.rotation.y = lt > 1.0 ? -0.5 : 0;
      const p = ease(clamp(lt / d)); look(lerp(-0.4, 0.3, p), 3.3, lerp(4.6, 4.0, p), 0.05, 3.1, -0.9); };
  },
  // 22.3-23.4 a kid presses every button, the panel lights up
  elevatorButtons(S) {
    const E = elevator(S); const k = kid(1, { expr: 'smug' }); k.g.position.set(3.0, 0, -1.9); k.g.rotation.y = Math.PI / 2; S.scene.add(k.g);
    const g = folk(5, { expr: 'shock' }); g.g.position.set(1.0, 0, -1.6); g.g.rotation.y = 0.4; S.scene.add(g.g);
    post = (lt) => { subOn(k, 'HEHEHE.', lt, 0.1, { size: 40 }); subOn(g, 'NO.', lt, 0.55, { size: 44 }); };
    return (lt, d) => { const n = Math.floor(lt / 0.09); E.btns.forEach((m, i) => m.color.set(i < n ? '#fbbf24' : '#e5e7eb')); k.armL.rotation.x = -1.9 + Math.sin(lt * 30) * 0.3; k.armL.rotation.z = -0.2; k.head.rotation.y = 0.5; g.armL.rotation.z = -1.4 - Math.sin(lt * 10) * 0.3;
      const p = ease(clamp(lt / d)); look(lerp(0.3, 0.6, p), 3.0, lerp(2.0, 1.7, p), 3.4, 2.2, -1.5); };
  },
  // 23.4-26.4 the witness squeezed in the corner, staring in disbelief
  witnessStare(S) {
    const E = elevator(S); const w = WIT(); w.g.position.set(-2.6, 0, -1.6); w.g.rotation.y = 0.35; S.scene.add(w.g); const cs = [0, 1, 2].map(i => { const c = folk(i + 3, { expr: 'flat' }); c.g.position.set(-0.6 + i * 1.7, 0, -1.0 + (i % 2) * 0.6); S.scene.add(c.g); return c; });
    const T = 0.1; post = (lt) => { dust([[-2.6, 3.4, -1.6]], lt, T, 0.8); subOn(w, 'SEND HELP.', lt, 1.5, { size: 46 }); subOn(cs[1], 'HE IS LOUD.', lt, 0.9, { size: 34 }); };
    return (lt, d) => { E.btns.forEach(m => m.color.set('#fbbf24')); w.setExpr(lt < 0.4 ? 'shock' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.3 + Math.sin(lt * 7) * 0.4 : 0; w.armR.rotation.x = lt > 0.5 ? -1.0 - Math.sin(lt * 7) * 0.3 : 0; w.head.rotation.y = Math.sin(lt * 4) * 0.15;
      cs.forEach((c, i) => { c.head.rotation.y = -0.6; c.setExpr(i === 1 ? 'flat' : 'side'); });
      const p = ease(clamp(lt / d)); look(lerp(0.2, -0.6, p), 3.4, lerp(4.4, 3.4, p), -2.4, 3.0, -1.6, lt > T && lt < T + 0.35 ? 0.08 : 0, lt); };
  },
  // 26.4-28.4 town hall: a crowd gathers, the mayor walks to the podium
  townHallWide(S) {
    podiumSet(S); const m = mayor({ spk: null }); S.scene.add(m.g); const cr = hallCrowd(S, 9, 5.0);
    post = (lt) => { subOn(m, 'WHERE IS MY SPEECH?', lt, 0.8, { size: 40, maxW: 380 }); subOn(cr[2], 'FREE SNACKS?', lt, 0.3, { size: 34 }); };
    return (lt, d) => { const k = clamp(lt / 1.6); m.g.position.set(lerp(-4, 0, ease(k)), 0, -0.7); m.g.rotation.y = k < 1 ? Math.PI / 2 : lerp(Math.PI / 2, 0, clamp((lt - 1.6) / 0.3)); if (k < 1) m.walk(lt, 0.4); m.setExpr('smug');
      cr.forEach((c, i) => { c.head.rotation.y = Math.sin(lt * 1.5 + i) * 0.2; c.g.position.y = Math.abs(Math.sin(lt * 4 + i)) * 0.04; });
      const p = ease(clamp(lt / d)); look(lerp(-2, 1, p), lerp(7, 6, p), lerp(20, 16.5, p), 0, 3.0, 0); };
  },
  // 28.4-30.0 push in on the mayor: his caption panics
  mayorPush(S) {
    podiumSet(S); const m = mayor({ spk: null }); m.g.position.set(0, 0, -0.7); S.scene.add(m.g);
    post = (lt) => { subOn(m, 'DON\'T PANIC. DON\'T PANIC.', lt, 0.2, { size: 46, maxW: 420 }); if (lt > 0.8) sweat(lt, 0.7, 4.0, -0.3, 0.8); };
    return (lt, d) => { m.setExpr(lt > 0.6 ? 'nervous' : 'smug'); m.armL.rotation.x = m.armR.rotation.x = -0.9; m.head.rotation.y = Math.sin(lt * 5) * 0.08; m.armR.rotation.z = Math.sin(lt * 8) * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.4, p), lerp(3.4, 3.4, p), lerp(9.0, 5.2, p), 0, 3.2, -0.6); };
  },
  // 30.0-32.2 mayor close-up: "I have a plan" / caption: I DO NOT HAVE A PLAN.
  mayorCU(S) {
    podiumSet(S); const m = mayor(); m.g.position.set(0, 0, -0.7); S.scene.add(m.g);
    post = (lt) => { subOn(m, 'I DO NOT HAVE A PLAN.', lt, 1.2, { size: 56, maxW: 560, border: '#ef4444' }); flashes(lt, [[-3, 3, 4], [3, 3.4, 4], [0, 4, 6]], 1.4); };
    return (lt, d) => { m.setExpr(lt < 1.2 ? 'smug' : 'nervous'); m.armR.rotation.x = lt < 1.2 ? -1.4 + Math.sin(lt * 4) * 0.2 : -0.9; m.armR.rotation.z = lt < 1.2 ? 0.3 : 0; m.armL.rotation.x = -0.9; m.head.rotation.y = lt > 1.4 ? Math.sin(lt * 9) * 0.12 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.5, 0.2, p), 3.3, lerp(4.2, 3.4, p), 0, 3.15, -0.7); };
  },
  // 32.2-33.3 the crowd's captions answer
  crowdReact(S) {
    podiumSet(S); const m = mayor({ spk: null, expr: 'nervous' }); m.g.position.set(0, 0, -0.7); S.scene.add(m.g); const cr = hallCrowd(S, 5, 4.6); cr.forEach(c => c.g.rotation.y = Math.PI * 0.95);
    const cg = camGuy(4); cg.g.position.set(4.5, 0, 3.2); cg.g.rotation.y = Math.PI + 0.4; S.scene.add(cg.g);
    post = (lt) => { subOn(cr[1], 'HE HAS NO PLAN.', lt, 0.05, { size: 36 }); subOn(cr[3], 'CALLED IT.', lt, 0.35, { size: 36 }); flashes(lt, [[4.3, 3.4, 2.4], [-5, 3.2, 3]], 3); };
    return (lt, d) => { cr.forEach((c, i) => { c.setExpr(i % 2 ? 'flat' : 'angry'); c.g.position.y = Math.abs(Math.sin(lt * 6 + i)) * 0.05; });
      const p = ease(clamp(lt / d)); look(lerp(-1.5, -0.5, p), 8.5, lerp(13, 12, p), 0, 2.4, 0.5); };
  },
  // 33.3-34.6 reporter strides along the crowd
  reporterFollow(S) {
    podiumSet(S); const r = reporter(5, 4.5, -0.6); S.scene.add(r.g); const m = mayor({ spk: null, expr: 'nervous' }); m.g.position.set(0, 0, -0.7); S.scene.add(m.g); [[-3.5, 2.6], [-5.6, 3.4]].forEach(([x, z], i) => { const f = folk(i + 3, { expr: 'shock' }); f.g.position.set(x, 0, z); f.g.rotation.y = 0.5; S.scene.add(f.g); });
    post = (lt) => subOn(r, 'WHY AM I WALKING?', lt, 0.5, { size: 38 });
    return (lt, d) => { const k = clamp(lt / d); r.g.position.set(lerp(5.5, 2.6, k), 0, lerp(5.2, 3.6, k)); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.5; r.setExpr('flat');
      const p = ease(k); look(lerp(7, 5, p), 3.6, lerp(13, 11.2, p), lerp(4.5, 2.4, p), 3.0, 2.8); };
  },
  // 34.6-37.5 reporter to camera, slow zoom, low drums
  reporterCam(S) {
    podiumSet(S); const r = reporter(0.3, 4.5, 0); S.scene.add(r.g); const m = mayor({ spk: null, expr: 'nervous' }); m.g.position.set(0, 0, -0.7); S.scene.add(m.g);
    post = (lt) => { vignette(0.25 + 0.3 * clamp(lt / 2.9)); subOn(r, 'PLEASE LET ME GO HOME.', lt, 1.6, { size: 42, maxW: 420 }); };
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); m.head.rotation.y = Math.sin(lt * 3) * 0.3;
      const z = lerp(12.8, 9.2, ease(clamp(lt / d))); look(0.4, 3.4, z, 0.3, 3.1, 4.5); };
  },
  // 37.5-39.4 the technician walks into the control room, tablet in hand
  techArrive(S) {
    const R = controlRoom(S); const t = technician({ spk: null }); S.scene.add(t.g); const tb = makeTablet({ s: 0.55 }); t.armL.add(tb.g); tb.g.position.set(0, -1.2, 0.35); tb.g.rotation.x = -1.2;
    post = (lt) => subOn(t, '[CASUAL SIPPING]', lt, 0.9, { size: 36 });
    return (lt, d) => { R.tick(lt); const k = clamp(lt / 1.5); t.g.position.set(lerp(5.5, 1.0, ease(k)), 0, lerp(2.5, -1.4, ease(k))); t.g.rotation.y = lerp(-2.3, -0.4, ease(k)); if (k < 1) t.walk(lt, 0.4); else { t.legL.rotation.x = t.legR.rotation.x = 0; } t.armL.rotation.x = -0.8; t.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(-3.5, -2.5, p), 4.2, lerp(6.5, 5.2, p), 0.5, 2.4, -2.2); };
  },
  // 39.4-41.1 over the shoulder: scrolling the town settings
  tabletScroll(S) {
    const R = controlRoom(S); const tb = makeTablet({ s: 0.7 }); tb.g.position.set(0.0, 2.5, -0.25); tb.g.rotation.x = -0.4; S.scene.add(tb.g);
    const hands = [-1, 1].map(sd => { const h = new THREE.Group(); const hb = box(0.26, 0.3, 0.22, lam('#8d5a3b'), true, 0.02); h.add(hb); const sl = box(0.4, 0.42, 0.9, lam('#0d9488'), true, 0.03); sl.position.set(0, -0.08, 0.55); h.add(sl); h.position.set(sd * 0.55, 2.42, -0.05); h.rotation.x = -0.4; S.scene.add(h); return h; });
    return (lt, d) => { R.tick(lt); tb.draw({ scroll: ease(clamp((lt - 0.2) / 1.2)), cursor: lt > 0.2 && lt < 1.4 ? 4 : -1 }); hands.forEach((h, i) => h.position.y = 2.42 + Math.sin(lt * 2 + i) * 0.01);
      const p = ease(clamp(lt / d)); look(lerp(0.15, 0.05, p), lerp(3.3, 3.2, p), lerp(1.7, 1.45, p), 0, 2.5, -0.25); };
  },
  // 41.1-42.4 technician close-up: "Hmm. Found it."
  techFound(S) {
    const R = controlRoom(S); const t = technician(); t.g.position.set(0, 0, -1.2); S.scene.add(t.g); const tb = makeTablet({ s: 0.6 }); tb.g.position.set(0.1, 2.35, -0.55); tb.g.rotation.order = 'YXZ'; tb.g.rotation.y = Math.PI; tb.g.rotation.x = -0.7; S.scene.add(tb.g); t.armL.rotation.x = t.armR.rotation.x = -1.0;
    post = (lt) => subOn(t, 'UH OH.', lt, 0.55, { size: 48 });
    return (lt, d) => { R.tick(lt); t.setExpr(lt < 0.8 ? 'flat' : 'confused'); t.head.rotation.x = lt < 0.6 ? 0.35 : lerp(0.35, 0, clamp((lt - 0.6) / 0.3)); t.head.rotation.y = Math.sin(lt * 1.3) * 0.05;
      const p = ease(clamp(lt / d)); look(lerp(0.8, 0.5, p), 3.3, lerp(3.1, 2.6, p), 0, 2.95, -1.2); };
  },
  // 42.4-44.1 tablet close: INNER MONOLOGUE is ON, the row pulses red
  tabletFound(S) {
    const R = controlRoom(S); const tb = makeTablet(); tb.g.position.set(0, 2.5, 0); S.scene.add(tb.g); const t = technician({ spk: null }); t.g.position.set(0, 0, -1.2); S.scene.add(t.g);
    post = (lt) => vignette(0.3 + 0.2 * clamp(lt / d_)); let d_ = 1.7;
    return (lt, d) => { d_ = d; R.tick(lt); tb.draw({ scroll: 1, hi: Math.round((0.5 + 0.5 * Math.sin(lt * 9)) * 10) / 10 });
      tb.g.rotation.x = -0.05 + Math.sin(lt * 1.2) * 0.02; const p = ease(clamp(lt / d)); look(lerp(0, 0.05, p), lerp(2.5, 2.3, p), lerp(3.4, 2.6, p), lerp(0, 0.05, p), lerp(2.5, 2.22, p), 0); };
  },
  // 44.1-46.8 the reveal line, dead serious close-up
  techReveal(S) {
    const R = controlRoom(S); const t = technician(); t.g.position.set(0, 0, -1.2); S.scene.add(t.g); const tb = makeTablet({ s: 0.6 }); tb.g.position.set(0.1, 2.35, -0.55); tb.g.rotation.order = 'YXZ'; tb.g.rotation.y = Math.PI; tb.g.rotation.x = -0.7; S.scene.add(tb.g); t.armL.rotation.x = t.armR.rotation.x = -1.0;
    post = (lt) => { vignette(0.35); subOn(t, 'I AM GETTING FIRED.', lt, 1.4, { size: 48, maxW: 460 }); };
    return (lt, d) => { t.setExpr('flat'); t.head.rotation.y = 0; R.tick(lt);
      const p = ease(clamp(lt / d)); look(lerp(0.35, 0.2, p), 3.15, lerp(3.2, 2.7, p), 0, 2.95, -1.2); };
  },
  // 46.8-48.1 one-second hold: reporter and witness stare
  holdReact(S) {
    const R = controlRoom(S); const r = reporter(-0.95, 2.0, 0.15); S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(0.95, 0, 2.0); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => { vignette(0.3); subOn(r, '...', lt, 0.2, { size: 48 }); subOn(w, '...', lt, 0.35, { size: 48 }); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(8.6, 8.3, lt / d), 0.05, 2.9, 2.0); };
  },
  // 48.1-50.0 she taps the toggle: OFF
  toggleOff(S) {
    const R = controlRoom(S); const tb = makeTablet(); tb.g.position.set(0, 2.5, 0); S.scene.add(tb.g);
    const fin = new THREE.Group(); const f = box(0.16, 0.16, 0.9, lam('#8d5a3b'), true, 0.02); f.position.z = 0.45; fin.add(f); const sl = box(0.32, 0.3, 0.5, lam('#0d9488'), true, 0.02); sl.position.z = 1.05; fin.add(sl); S.scene.add(fin); const T = 0.7;
    post = (lt) => { if (lt > T && lt < T + 0.6) sparks(...proj(0.485, 2.2, 0.1).slice(0, 2), lt, T, 0.6); };
    return (lt, d) => { R.tick(lt); const k = clamp((lt - T) / 0.2); tb.draw({ scroll: 1, off: k, cursor: lt > T - 0.1 && lt < T + 0.3 ? 5 : -1 });
      const press = lt < T ? ease(clamp((lt - 0.1) / (T - 0.1))) : 1 - ease(clamp((lt - T - 0.1) / 0.4)); fin.position.set(lerp(1.2, 0.485, press), lerp(1.7, 2.2, press), lerp(1.4, 0.06, press)); fin.lookAt(0.485, 2.2, -1);
      const p = ease(clamp(lt / d)); look(lerp(0.0, 0.2, p), 2.5, lerp(2.7, 2.3, p), 0.15, 2.3, 0, lt > T && lt < T + 0.2 ? 0.02 : 0, lt); };
  },
  // 50.0-52.4 street: every caption pops away, the town relaxes
  townNormal(S) {
    street(S, 4); const ps = walkers(S, [[-3.0, 1.0, 1], [-0.9, 2.3, -1], [1.3, 1.1, 1], [3.4, 2.2, -1]], 2); const T = ['I LOVE SOUP.', 'DID I LOCK MY DOOR?', 'HELLO?', '[HUMMING]'];
    post = (lt) => ps.forEach(({ c }, i) => { subOn(c, T[i], lt, -1, { size: 34, maxW: 280, t1: 0.3 + i * 0.25 }); poof(c, lt, 0.3 + i * 0.25); });
    return (lt, d) => { walkPeds(ps, lt, 1.0); ps.forEach(({ c }, i) => c.setExpr(lt > 0.45 + i * 0.25 ? 'smile' : 'confused'));
      const p = ease(clamp(lt / d)); look(lerp(1, -1, p), lerp(4.6, 5.4, p), lerp(15, 17, p), 0, 3.0, 1.5); };
  },
  // 52.4-55.0 a giant caption appears in the sky; the whole town looks up
  skyCaption(S) {
    street(S, 7); const cs = [0, 1, 2, 3, 4].map(i => { const c = folk(i + 1, { expr: 'neutral' }); c.g.position.set(-4.4 + i * 2.2, 0, 1.4 + (i % 2) * 0.9); S.scene.add(c.g); return c; }); const w = WIT(); w.g.position.set(5.6, 0, 2.2); S.scene.add(w.g); const T = 0.35;
    post = (lt) => { if (lt > T) { subBox(W / 2, 640, 'I HAVE NO IDEA WHAT I\'M DOING.', lt, T, { size: 76, maxW: 820, tab: 'NARRATOR', cps: 26, minY: 260, noPtr: true, border: '#a855f7' }); } };
    return (lt, d) => { [...cs, w].forEach((c, i) => { const k = ease(clamp((lt - T - 0.2 - i * 0.08) / 0.4)); c.head.rotation.x = -0.55 * k; c.setExpr(k > 0.5 ? 'shock' : 'neutral'); c.armR.rotation.z = k > 0.9 && i % 2 ? 2.4 : 0; });
      const p = ease(clamp(lt / d)); look(lerp(0.5, 0, p), lerp(1.4, 1.0, p), lerp(13, 11.5, p), 0, lerp(3.4, 4.6, p), 1.5); };
  },
  // 55.0-58.4 reporter silently lowers his mic under the giant caption
  reporterLower(S) {
    street(S, 7); const r = reporter(0.4, 2.6, 0.05); S.scene.add(r.g); r.spk = null; const ps = walkers(S, [[-3.0, 0.2, 1], [3.4, -0.4, -1]], 3);
    post = (lt) => { subBox(W / 2, 470, 'I HAVE NO IDEA WHAT I\'M DOING.', lt, -5, { size: 66, maxW: 820, tab: 'NARRATOR', minY: 200, noPtr: true, border: '#a855f7' }); };
    return (lt, d) => { walkPeds(ps, lt, 0.25); ps.forEach(({ c }) => { c.head.rotation.x = -0.5; c.setExpr('shock'); });
      const k = easeOut(clamp((lt - 0.8) / 1.3)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.8 ? lerp(0, 0.2, ease(clamp((lt - 0.8) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.4, 0.5, p), 3.4, lerp(11.6, 10.8, p), 0.3, 3.4, 1.8); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['subPush', 2.0], ['crowdLow', 3.6], ['witnessShout', 5.5],
  ['classWide', 8.3], ['classTrack', 10.0], ['teacherCU', 11.7], ['kidsReact', 13.9], ['reporterSchool', 14.8],
  ['elevatorWide', 18.1, { noGround: true }], ['elevatorCU', 20.6, { noGround: true }], ['elevatorButtons', 22.3, { noGround: true }], ['witnessStare', 23.4, { noGround: true }],
  ['townHallWide', 26.4], ['mayorPush', 28.4], ['mayorCU', 30.0], ['crowdReact', 32.2], ['reporterFollow', 33.3], ['reporterCam', 34.6],
  ['techArrive', 37.5, { noGround: true }], ['tabletScroll', 39.4, { noGround: true }], ['techFound', 41.1, { noGround: true }], ['tabletFound', 42.4, { noGround: true }],
  ['techReveal', 44.1, { noGround: true }], ['holdReact', 46.8, { noGround: true }], ['toggleOff', 48.1, { noGround: true }],
  ['townNormal', 50.0], ['skyCaption', 52.4], ['reporterLower', 55.0],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['WORDS', 'HEADS', 'HEADS.', 'WHY', 'WHY.', 'BINGUS', 'DELUXE', 'DELUXE!', 'SCHOOL', 'THOUGHTS', 'FAVORITE', 'NORMAL', 'ELEVATOR', 'WORD', 'CAPTIONS', 'HAND', 'HAND!', 'MAYOR', 'SPEECH', 'THINKING', 'PLAN', 'PLAN.', 'EXPLANATION', 'EXPLANATION.', 'TECHNICIAN', 'SETTINGS', 'SETTINGS.', 'FOUND', 'IT.', 'OOPS', 'OOPS.', 'INNER', 'MONOLOGUE', 'MONOLOGUE.', 'OFF', 'OFF.']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], k: ['TEACHER', '#f9a8d4'], m: ['MAYOR', '#fca5a5'], t: ['TECHNICIAN', '#5eead4'] };
