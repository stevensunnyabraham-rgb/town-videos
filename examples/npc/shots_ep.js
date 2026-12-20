
// ================= Episode 39: Everyone becomes a background character =================
function loopIcon(x, y, lt) { ctx.save(); ctx.translate(x, y); ctx.rotate(lt * 4); ctx.strokeStyle = '#111'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, 0, 40, 0.3, 5.6); ctx.stroke(); ctx.strokeStyle = '#facc15'; ctx.lineWidth = 9; ctx.stroke(); ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(40, -18); ctx.lineTo(58, 8); ctx.lineTo(24, 8); ctx.closePath(); ctx.fill(); ctx.restore(); }
function settingsMenu(lt, role, o = {}) { const s = back(clamp((lt - (o.t0 || 0)) / 0.3)); if (s <= 0) return; ctx.save(); ctx.translate(o.x || W / 2, o.y || 640); ctx.scale(s * (o.k || 1), s * (o.k || 1)); ctx.rotate(-0.02);
  const w = 820, h = 560; ctx.fillStyle = 'rgba(30,27,75,0.95)'; ctx.strokeStyle = '#a5f3fc'; ctx.lineWidth = 12; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 26); ctx.fill(); ctx.stroke();
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#a5f3fc'; ctx.font = '900 64px Cap'; ctx.fillText('⚙ SETTINGS', -w / 2 + 40, -h / 2 + 70);
  const row = (y, a, b, hl) => { ctx.fillStyle = hl ? 'rgba(250,204,21,0.25)' : 'rgba(255,255,255,0.06)'; ctx.fillRect(-w / 2 + 30, y - 45, w - 60, 90); ctx.fillStyle = '#e9d5ff'; ctx.font = '900 46px Cap'; ctx.fillText(a, -w / 2 + 50, y); ctx.textAlign = 'right'; ctx.fillStyle = hl ? '#fde047' : '#ffffff'; ctx.fillText(b, w / 2 - 50, y); ctx.textAlign = 'left'; };
  row(-60, 'ROLE', role === 'main' ? '< MAIN CHARACTER >' : '< NPC >', true); row(50, 'DIALOGUE', '3 LINES', false); row(160, 'ACTIONS', '3', false); ctx.restore(); }
function tutorialBox(lt, t0) { if (lt < t0) return; const s = back(clamp((lt - t0) / 0.3)); ctx.save(); ctx.translate(W / 2, 520); ctx.scale(s, s); ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-420, -110, 840, 220, 22); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fde047'; ctx.font = '900 44px Cap'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('TUTORIAL', 0, -55); ctx.fillStyle = '#fff'; ctx.font = '900 62px Cap'; ctx.fillText('PRESS  ↑  TO WALK', 0, 30); const b = Math.sin(lt * 8) > 0; if (b) { ctx.strokeStyle = '#fde047'; ctx.lineWidth = 6; ctx.strokeRect(-430, -120, 860, 240); } ctx.restore(); }
function npcTags(list, lt, t0 = 0) { list.forEach(([x, y, z, t], i) => tag(x, y, z, t, lt, t0 + i * 0.1, { size: 34, border: '#a5f3fc', bg: '#1e293b' })); }
const ping = (lt, period) => { const k = (lt / period) % 2; return k < 1 ? k : 2 - k; };
// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    street(S, 12); const cs = [0, 1, 2, 3].map(i => { const c = folk(i, { expr: 'neutral' }); c.g.position.z = 1.0 + (i % 2) * 1.2; S.scene.add(c.g); return c; });
    post = (lt) => npcTags(cs.map((c, i) => [c.g.position.x, 4.4, c.g.position.z, 'VILLAGER ' + (i + 7)]), lt, 0.6);
    return (lt, d) => { cs.forEach((c, i) => { const k = ping(lt + i * 0.2, 1.2); c.g.position.x = -8 + i * 5 + k * 3; c.g.rotation.y = Math.floor((lt + i * 0.2) / 1.2) % 2 ? -Math.PI / 2 : Math.PI / 2; c.walk(lt, 0.4); });
      const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6, 4.4, p), lerp(28, 16, p), 0, 2.8, 1); };
  },
  loopPush(S) {
    street(S, 12); const c = folk(2, { expr: 'neutral' }); c.g.position.z = 1.6; S.scene.add(c.g);
    post = (lt) => { if (lt > 0.9) loopIcon(...proj(c.g.position.x, 4.4, 1.6).slice(0, 2), lt); };
    return (lt, d) => { const k = ping(lt, 0.9); c.g.position.x = -1.2 + k * 2.4; c.g.rotation.y = Math.floor(lt / 0.9) % 2 ? -Math.PI / 2 : Math.PI / 2; c.walk(lt, 0.4); const p = easeOut(clamp(lt / 1.4)); look(lerp(1, 0.4, p), 3.2, lerp(14, 9.0, p), 0, 2.6, 1.6); };
  },
  peopleLoop(S) {
    street(S, 12); const cs = [-2.8, 0, 2.8].map((x, i) => { const c = folk(i + 3, { expr: 'smile' }); c.g.position.set(x, 0, 1.6); S.scene.add(c.g); return c; });
    post = (lt) => npcTags(cs.map((c, i) => [c.g.position.x, 4.4, 1.6, ['WAVE', 'JUMP', 'SPIN'][i]]), lt);
    return (lt, d) => { const ph = (lt % 0.6) / 0.6; cs[0].armR.rotation.z = 2.4 + Math.sin(ph * 6.28) * 0.4; cs[1].g.position.y = Math.sin(ph * Math.PI) * 0.8; cs[2].g.rotation.y = ph * 6.28; const p = ease(clamp(lt / d)); look(lerp(0.6, -0.4, p), 3.4, lerp(10.5, 9.2, p), 0, 2.9, 1.6); };
  },
  witnessShout(S) {
    street(S, 12); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const T = 0.4; const c = folk(1, { expr: 'neutral' }); c.g.position.z = -0.2; S.scene.add(c.g);
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { const k = ping(lt, 0.8); c.g.position.x = -3 + k * 2; c.g.rotation.y = Math.floor(lt / 0.8) % 2 ? -Math.PI / 2 : Math.PI / 2; c.walk(lt, 0.4); if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.4, 3.0, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  bakeryWave(S) {
    bakerySet(S).desks.forEach(k => k.g.visible = false); const b = baker({ expr: 'smile' }); b.g.position.set(3.5, 0.1, -4.8); b.g.rotation.y = -0.3; S.scene.add(b.g);
    post = (lt) => { loopIcon(...proj(3.5, 5.2, -4.8).slice(0, 2), lt); };
    return (lt, d) => { const ph = (lt % 0.7) / 0.7; b.armR.rotation.z = 2.2 + Math.sin(ph * 6.28) * 0.5; b.setExpr('smile'); b.head.rotation.y = -0.5; const p = ease(clamp(lt / d)); look(lerp(-2, 1, p), 4.4, lerp(7, 5.4, p), 2.4, 2.4, -4.4); };
  },
  bakerCU(S) {
    bakerySet(S).desks.forEach(k => k.g.visible = false); const b = baker({ expr: 'smile', spk: 'b' }); b.g.position.set(3.5, 0.1, -4.8); S.scene.add(b.g);
    return (lt, d) => { const ph = (lt % 0.7) / 0.7; b.armR.rotation.z = 2.2 + Math.sin(ph * 6.28) * 0.5; b.setExpr('smile'); b.head.rotation.z = Math.sin(ph * 6.28) * 0.05; const p = ease(clamp(lt / d)); look(lerp(4.0, 3.6, p), 3.5, lerp(-0.4, -0.9, p), 3.5, 3.1, -4.8); };
  },
  bakerLoop(S) {
    bakerySet(S).desks.forEach(k => k.g.visible = false); const b = baker({ expr: 'smile' }); b.g.position.set(3.5, 0.1, -4.8); S.scene.add(b.g); const c = folk(4, { expr: 'flat' }); c.g.position.set(1.2, 0.1, -1.4); c.g.rotation.y = 2.6; S.scene.add(c.g);
    post = (lt) => { tag(1.2, 4.5, -1.4, '...', lt, 0.2, { size: 40 }); };
    return (lt, d) => { const ph = (lt % 0.7) / 0.7; b.armR.rotation.z = 2.2 + Math.sin(ph * 6.28) * 0.5; c.setExpr('flat'); const p = ease(clamp(lt / d)); look(lerp(-1, 0, p), 3.8, 5.6, 2.2, 2.8, -3.0); };
  },
  reporterStreet(S) {
    street(S, 12); const r = reporter(0.4, 1.8, -0.05); S.scene.add(r.g); const c = folk(2, { expr: 'neutral' }); c.g.position.z = -0.3; S.scene.add(c.g);
    post = (lt) => { if (lt < 0.3) star(...proj(1.3, 3.1, 2.6).slice(0, 2), 70, 1); };
    return (lt, d) => { const k = ping(lt, 0.9); c.g.position.x = -3.6 + k * 2.2; c.g.rotation.y = Math.floor(lt / 0.9) % 2 ? -Math.PI / 2 : Math.PI / 2; c.walk(lt, 0.4); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 3.6, lerp(10.0, 8.4, p), 0.3, 2.9, 1.8); };
  },
  fenceWide(S) {
    street(S, 12); for (let i = 0; i < 6; i++) { const p = box(0.25, 1.6, 0.25, lam('#f8fafc'), true, 0.03); p.position.set(-2 + i * 0.9, 0.8, 0.4); S.scene.add(p); } [0.6, 1.2].forEach(y => { const r = box(5, 0.16, 0.12, lam('#f8fafc'), false, 0.02); r.position.set(0.25, y, 0.45); S.scene.add(r); }); const c = cop({ spk: null }); S.scene.add(c.g);
    post = (lt) => { const ph = (lt % 1.1) / 1.1; if (ph > 0.45 && ph < 0.6) star(...proj(0.3, 3.0, 0.9).slice(0, 2), 70, 1); };
    return (lt, d) => { const ph = (lt % 1.1) / 1.1; const z = ph < 0.5 ? lerp(4.0, 1.0, ph * 2) : lerp(1.0, 1.4, (ph - 0.5) * 2); c.g.position.set(0.3, 0, z); c.g.rotation.y = Math.PI; if (ph < 0.5) c.walk(lt, 0.4); c.g.rotation.x = ph > 0.5 && ph < 0.65 ? -0.2 : 0; c.setExpr(ph > 0.5 ? 'shock' : 'flat');
      const p = ease(clamp(lt / d)); look(lerp(6, 5, p), 3.4, lerp(7, 6, p), 0.3, 2.2, 1.4); };
  },
  copCU(S) {
    street(S, 12); for (let i = 0; i < 3; i++) { const p = box(0.25, 1.6, 0.25, lam('#f8fafc'), true, 0.03); p.position.set(-1 + i * 0.9, 0.8, 0.4); S.scene.add(p); } const c = cop(); c.g.position.set(0.3, 0, 1.2); c.g.rotation.y = 0.3; S.scene.add(c.g);
    return (lt, d) => { const ph = (lt % 0.6) / 0.6; c.g.rotation.x = ph < 0.2 ? -0.15 : 0; c.setExpr(ph < 0.5 ? 'shock' : 'flat'); c.head.rotation.y = ph < 0.5 ? 0 : -0.4; const p = ease(clamp(lt / d)); look(lerp(0.9, 0.5, p), 3.4, lerp(5.8, 5.2, p), 0.3, 3.0, 1.2); };
  },
  fenceBump(S) {
    street(S, 12); for (let i = 0; i < 4; i++) { const p = box(0.25, 1.6, 0.25, lam('#f8fafc'), true, 0.03); p.position.set(-1.2 + i * 0.9, 0.8, 0.4); S.scene.add(p); } const c = cop({ spk: null }); S.scene.add(c.g);
    post = (lt) => { [0.4, 1.0, 1.6].forEach(t => { if (lt > t && lt < t + 0.25) star(...proj(0.3, 3.0, 0.9).slice(0, 2), 80, 1); }); };
    return (lt, d) => { const ph = (lt % 0.6) / 0.6; c.g.position.set(0.3, 0, ph < 0.66 ? lerp(2.4, 1.0, ph / 0.66) : 1.0 + (ph - 0.66) * 1.5); c.g.rotation.y = Math.PI; c.walk(lt, 0.35); look(3.4, 3.0, 6.8, 0.3, 2.4, 1.2); };
  },
  witnessStare(S) {
    street(S, 12); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g); const c = folk(0, { expr: 'neutral' }); c.g.position.z = -0.4; S.scene.add(c.g);
    return (lt, d) => { const k = ping(lt, 0.8); c.g.position.x = 0.6 + k * 2.2; c.g.rotation.y = Math.floor(lt / 0.8) % 2 ? -Math.PI / 2 : Math.PI / 2; c.walk(lt, 0.4); w.setExpr(lt < 0.5 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(8.6, 7.4, p), -0.2, 3.0, 1.6); };
  },
  mayorSpeech(S) {
    podiumSet(S); const m = mayor({ spk: null }); m.g.position.set(0, 0.5, -0.6); S.scene.add(m.g); const cr = [0, 1, 2, 3].map(i => { const c = folk(i + 1, { expr: 'flat' }); c.g.position.set(-4.5 + i * 3, 0, 4.0 + (i % 2)); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; });
    post = (lt) => { tag(0, 5.4, -0.6, 'SPEECH 40 OF 40', lt, 0.3, { size: 38 }); };
    return (lt, d) => { const ph = (lt % 0.8) / 0.8; m.armR.rotation.z = 1.2 + Math.sin(ph * 6.28) * 0.6; m.setExpr('smile'); const p = ease(clamp(lt / d)); look(lerp(-2.5, 1, p), 4.5, lerp(13, 11, p), 0, 3.0, -1); };
  },
  mayorCU(S) {
    podiumSet(S); const m = mayor({ expr: 'smile' }); m.g.position.set(0, 0.5, -0.6); S.scene.add(m.g);
    return (lt, d) => { const ph = (lt % 0.8) / 0.8; m.armR.rotation.z = 1.2 + Math.sin(ph * 6.28) * 0.6; m.head.rotation.y = Math.sin(ph * 6.28) * 0.1; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.6, lerp(3.0, 2.5, p), 0, 3.5, -0.6); };
  },
  crowdBored(S) {
    podiumSet(S); const cr = [0, 1, 2].map(i => { const c = folk(i + 2, { expr: 'flat' }); c.g.position.set(-2.6 + i * 2.6, 0, 3.6); c.g.rotation.y = Math.PI; S.scene.add(c.g); return c; });
    post = (lt) => { cr.forEach((c, i) => zzz(...proj(c.g.position.x, 4.0, 3.6).slice(0, 2), lt, i * 0.3)); };
    return (lt, d) => { cr.forEach((c, i) => { c.head.rotation.x = 0.3 + Math.sin(lt * 2 + i) * 0.1; }); const p = ease(clamp(lt / d)); look(lerp(-1, 1, p), 3.4, lerp(-1.4, -0.8, p), 0, 2.8, 3.6); };
  },
  reporterFollow(S) {
    podiumSet(S); const r = reporter(3, 3.0, -0.5); S.scene.add(r.g);
    return (lt, d) => { const k = clamp(lt / d); r.g.position.x = lerp(4.0, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat');
      const p = ease(k); look(lerp(6.0, 3.2, p), 3.8, lerp(11.5, 10.5, p), lerp(3.0, 1.0, p), 3.4, 1); };
  },
  reporterCam(S) {
    podiumSet(S); const r = reporter(0.4, 3.0, 0.0); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); const z = lerp(11.0, 7.8, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 3.0); };
  },
  menuFloat(S) {
    street(S, 12); const w = WIT({ expr: 'shock' }); w.g.position.set(-1.6, 0, 1.6); w.g.rotation.y = 0.5; S.scene.add(w.g);
    post = (lt) => { settingsMenu(lt, 'npc', { t0: 0.6, x: W * 0.62, y: 560, k: 0.8 }); };
    return (lt, d) => { w.armR.rotation.x = lt > 1.2 ? -1.8 : 0; w.setExpr('shock'); const p = ease(clamp(lt / d)); look(lerp(-1, 0, p), 3.4, lerp(9, 8, p), -0.4, 3.2, 1.6); };
  },
  witnessCU(S) {
    street(S, 12); const w = WIT({ expr: 'flat' }); w.g.position.set(0, 0, 1.6); S.scene.add(w.g);
    post = (lt) => { settingsMenu(lt, 'npc', { t0: -1, x: W * 0.5, y: 330, k: 0.55 }); };
    return (lt, d) => { w.setExpr('flat'); w.head.rotation.x = 0.05; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.3, lerp(6.2, 5.6, p), 0, 3.0, 1.6); };
  },
  holdReact(S) {
    street(S, 12); const r = reporter(-0.9, 1.6, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const m = mayor({ spk: null, expr: 'flat' }); m.g.position.set(1.0, 0, 1.6); m.g.rotation.y = -0.15; S.scene.add(m.g);
    post = (lt) => vignette(0.3);
    return (lt, d) => { r.setExpr('flat'); look(0.05, 3.0, lerp(7.8, 7.5, lt / d), 0.05, 2.9, 1.6); };
  },
  roleSwitch(S) {
    street(S, 12); const w = WIT({ expr: 'smile' }); w.g.position.set(0, 0, 1.6); S.scene.add(w.g); const T = 1.0;
    post = (lt) => { settingsMenu(lt, lt < T ? 'npc' : 'main', { t0: -1, x: W * 0.5, y: 520, k: 0.8 }); if (lt > T) { sparks(W / 2, 470, lt, T, 0.6); glowRays(...proj(0, 2.6, 1.6).slice(0, 2), 0.5 * clamp(lt - T)); } };
    return (lt, d) => { w.setExpr(lt > T ? 'smug' : 'smile'); w.armR.rotation.x = lt < T ? -1.8 : -0.2; look(0, 3.4, 9, 0, 2.8, 1.6); };
  },
  tutorialShot(S) {
    street(S, 12); const w = WIT({ expr: 'confused' }); w.g.position.set(0, 0, 1.6); S.scene.add(w.g);
    post = (lt) => tutorialBox(lt, 0.2);
    return (lt, d) => { w.head.rotation.y = Math.sin(lt * 2) * 0.3; w.setExpr('confused'); const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.4, lerp(8.5, 7.5, p), 0, 2.8, 1.6); };
  },
  witnessWalk(S) {
    street(S, 12); const w = WIT({ expr: 'nervous' }); w.g.rotation.y = Math.PI / 2; S.scene.add(w.g);
    post = (lt) => { tag(w.g.position.x, 4.6, 1.6, 'STEP 1 OF 900', lt, 0.2, { size: 36, border: '#a5f3fc', bg: '#1e293b' }); };
    return (lt, d) => { const st = Math.floor(lt / 0.5); const ph = (lt % 0.5) / 0.5; w.g.position.set(-1 + st * 0.15 + ph * 0.15, 0, 1.6); w.legL.rotation.x = st % 2 ? -0.9 * Math.sin(ph * Math.PI) : 0; w.legR.rotation.x = st % 2 ? 0 : -0.9 * Math.sin(ph * Math.PI); w.armL.rotation.x = w.armR.rotation.x = 0; w.armL.rotation.z = -0.3; w.armR.rotation.z = 0.3;
      look(w.g.position.x + 2, 3.4, 8, w.g.position.x, 2.4, 1.6); };
  },
  npcsWatch(S) {
    street(S, 12); const cs = [-3.2, -1.0, 1.2, 3.4].map((x, i) => { const c = folk(i, { expr: 'flat' }); c.g.position.set(x, 0, 1.2 + (i % 2) * 0.8); S.scene.add(c.g); return c; });
    post = (lt) => npcTags(cs.map((c, i) => [c.g.position.x, 4.4, c.g.position.z, '...']), lt);
    return (lt, d) => { cs.forEach((c, i) => { c.head.rotation.y = -0.8; c.armR.rotation.z = ((lt * 1.6 + i * 0.3) % 1) < 0.5 ? 2.4 : 0.1; }); const p = ease(clamp(lt / d)); look(lerp(-1, 1, p), 3.6, lerp(11, 10, p), 0, 2.8, 1.4); };
  },
  reporterLower(S) {
    street(S, 12); const r = reporter(0.2, 2.4, 0.05); S.scene.add(r.g); const w = WIT({ expr: 'nervous' }); w.g.position.set(-2.8, 0, 0.8); w.g.rotation.y = Math.PI / 2; S.scene.add(w.g);
    return (lt, d) => { const ph = (lt % 0.5) / 0.5; w.g.position.x = -2.8 + Math.floor(lt / 0.5) * 0.12; w.legL.rotation.x = -0.6 * Math.sin(ph * Math.PI); const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.4, lerp(10.0, 9.0, p), -0.4, 2.6, 1.2); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['loopPush', 2.1], ['peopleLoop', 4.2], ['witnessShout', 6.0],
  ['bakeryWave', 8.2, { noGround: true }], ['bakerCU', 12.0, { noGround: true }], ['bakerLoop', 14.0, { noGround: true }], ['reporterStreet', 14.8],
  ['fenceWide', 17.4], ['copCU', 20.7], ['fenceBump', 22.4], ['witnessStare', 24.1],
  ['mayorSpeech', 26.9], ['mayorCU', 29.5], ['crowdBored', 32.6], ['reporterFollow', 33.4], ['reporterCam', 34.1],
  ['menuFloat', 38.4], ['witnessCU', 42.9], ['holdReact', 45.0],
  ['roleSwitch', 47.4], ['tutorialShot', 51.0], ['witnessWalk', 53.6], ['npcsWatch', 55.0], ['reporterLower', 56.4],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['SAME', 'THREE', 'ACTIONS', 'FOREVER', 'WHY', 'BINGUS', 'DELUXE', 'BAKER', 'WAVED', 'BREAD', 'NORMAL', 'FENCE', 'OW', 'HAND', 'MAYOR', 'SPEECH', 'FORTY', 'EXPLANATION', 'MENU', 'NPCS', 'MAIN', 'CHARACTER', 'TUTORIAL', 'WALK']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], b: ['BAKER', '#fde68a'], p: ['POLICE', '#93c5fd'], m: ['MAYOR', '#fca5a5'], t: ['TUTORIAL', '#a5f3fc'] };
