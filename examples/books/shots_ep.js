
// ================= Episode 42: The library books talk back =================
const bookTexCache = {};
function bookTex(col, title, tcol, expr, open, glasses) {
  const k = [col, title, tcol, expr, open, glasses].join('|'); if (bookTexCache[k]) return bookTexCache[k];
  const t = canvasTex(320, 420, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28);
    if (title) { g.fillStyle = tcol; g.font = `900 ${title.length > 8 ? 38 : 52}px Cap`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(title, w / 2, 70); }
    const ex = (x, y) => { const big = expr === 'shock' ? 1.2 : 1; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, y, 30 * big, 34 * big, 0, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = '#15151c'; g.stroke(); g.fillStyle = '#111'; g.beginPath(); g.arc(x + 2, y + 4, 15 * big, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 8, y - 3, 5, 0, 7); g.fill(); if (expr === 'flat' || expr === 'smug') { g.fillStyle = col; g.fillRect(x - 36, y - 40, 72, 36); g.strokeStyle = '#15151c'; g.lineWidth = 7; g.beginPath(); g.moveTo(x - 30, y - 4); g.lineTo(x + 30, y - 4); g.stroke(); } };
    ex(110, 190); ex(210, 190);
    g.strokeStyle = '#2a1b12'; g.lineWidth = 10; g.beginPath(); if (expr === 'angry' || expr === 'flat') { g.moveTo(80, 140); g.lineTo(135, 155); g.moveTo(240, 140); g.lineTo(185, 155); } else if (expr === 'shock') { g.moveTo(80, 135); g.lineTo(135, 128); g.moveTo(240, 135); g.lineTo(185, 128); } else { g.moveTo(85, 150); g.lineTo(135, 145); g.moveTo(235, 150); g.lineTo(185, 145); } g.stroke();
    if (glasses) { g.strokeStyle = '#facc15'; g.lineWidth = 7; g.beginPath(); g.arc(110, 190, 40, 0, 7); g.moveTo(250, 190); g.arc(210, 190, 40, 0, 7); g.moveTo(150, 185); g.lineTo(170, 185); g.stroke(); }
    g.strokeStyle = '#15151c'; g.lineWidth = 9; g.beginPath();
    if (open) { g.fillStyle = '#4a0f18'; g.ellipse(160, 290, 34, 24, 0, 0, 7); g.fill(); g.stroke(); }
    else if (expr === 'smile') { g.moveTo(115, 280); g.quadraticCurveTo(160, 320, 205, 280); g.stroke(); }
    else if (expr === 'shock') { g.fillStyle = '#4a0f18'; g.ellipse(160, 295, 22, 28, 0, 0, 7); g.fill(); g.stroke(); }
    else if (expr === 'smug') { g.moveTo(120, 290); g.quadraticCurveTo(170, 305, 205, 275); g.stroke(); }
    else if (expr === 'sad') { g.moveTo(120, 305); g.quadraticCurveTo(160, 270, 200, 305); g.stroke(); }
    else { g.moveTo(125, 292); g.lineTo(195, 292); g.stroke(); }
  }); bookTexCache[k] = t; return t;
}
function makeBook(o = {}) {
  const g = new THREE.Group(); const col = o.col || '#dc2626'; const cm = lam(col); const pages = lam('#fef3c7');
  const cur = { e: o.expr || 'neutral', open: false };
  const fm = new THREE.MeshToonMaterial({ map: bookTex(col, o.title || '', o.tcol || '#facc15', cur.e, false, !!o.glasses), gradientMap: grad });
  const body = box(1.3, 1.7, 0.42, pages, true, 0.03); body.position.y = 0.85; g.add(body);
  const back = box(1.4, 1.8, 0.08, cm, true, 0.03); back.position.set(0, 0.9, -0.24); g.add(back);
  const spine = box(0.12, 1.8, 0.56, cm, true, 0.03); spine.position.set(-0.7, 0.9, 0); g.add(spine);
  const hinge = new THREE.Group(); hinge.position.set(-0.7, 0, 0.24); g.add(hinge);
  const cover = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.8, 0.08), [cm, cm, cm, cm, fm, cm]); cover.position.set(0.7, 0.9, 0); cover.castShadow = true; addOutline(cover, 0.03); hinge.add(cover);
  if (o.cap) { const cap = new THREE.Group(); const b = box(0.7, 0.3, 0.7, lam('#111'), false, 0.03); cap.add(b); const t = box(1.3, 0.08, 1.3, lam('#111'), false, 0.03); t.position.y = 0.2; cap.add(t); const ts = box(0.06, 0.5, 0.06, lam('#facc15'), false, 0); ts.position.set(0.55, -0.05, 0.55); cap.add(ts); cap.position.set(0, 2.0, 0); cap.rotation.z = -0.15; g.add(cap); }
  if (o.scale) g.scale.setScalar(o.scale);
  const api = { g, hinge, spk: o.spk || null, head: { rotation: {} },
    setExpr(e) { cur.e = e; fm.map = bookTex(col, o.title || '', o.tcol || '#facc15', e, cur.open, !!o.glasses); fm.needsUpdate = true; },
    setMouth(op) { if (op === cur.open) return; cur.open = op; fm.map = bookTex(col, o.title || '', o.tcol || '#facc15', cur.e, op, !!o.glasses); fm.needsUpdate = true; hinge.rotation.y = op ? -0.12 : 0; },
    flap(lt, a = 0.5) { hinge.rotation.y = -Math.abs(Math.sin(lt * 9)) * a; }, hop(lt, i = 0, h = 0.3) { g.position.y = (o.baseY || 0) + Math.abs(Math.sin(lt * 6 + i)) * h; } };
  CHARS.push(api); return api;
}
function calculator(o = {}) { const g = new THREE.Group(); const b = box(1.0, 1.5, 0.25, lam('#475569')); b.position.y = 0.75; g.add(b); const scrM = new THREE.MeshBasicMaterial({ map: canvasTex(200, 90, (c) => { c.fillStyle = '#a3e635'; c.fillRect(0, 0, 200, 90); c.fillStyle = '#14532d'; c.font = '900 56px Cap'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.sad ? ':(' : '8008', 100, 48); }) }); const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.36), scrM); sc.position.set(0, 1.22, 0.13); g.add(sc); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const k = box(0.2, 0.16, 0.06, lam(i === 3 && j === 2 ? '#f97316' : '#e5e7eb'), false, 0.015); k.position.set(-0.28 + j * 0.28, 0.25 + i * 0.22, 0.14); g.add(k); } return g; }
function libraryHall(S, o = {}) {
  room(S, 18, 14, 7.5, '#fde68a', '#7c2d12', { light: 24, ceil: '#fef3c7' }); const r = rng(5);
  [-6, -2, 2, 6].forEach(x => { const s = box(3.4, 6.4, 0.8, lam('#78350f')); s.position.set(x, 3.2, -6.4); S.scene.add(s); for (let k = 0; k < 5; k++) { const sh = box(3.3, 0.08, 0.9, lam('#5b2a0e'), false, 0); sh.position.set(x, 0.8 + k * 1.2, -6.0); S.scene.add(sh); for (let i = 0; i < 9; i++) { const h = 0.7 + r() * 0.3; const bk = box(0.3, h, 0.6, lam(PRODUCTS[Math.floor(r() * 8)]), false, 0.015); bk.position.set(x - 1.45 + i * 0.36, 0.85 + k * 1.2 + h / 2, -5.9); bk.rotation.z = r() < 0.1 ? 0.2 : 0; S.scene.add(bk); } } });
  const sg = labelBox(3.6, 0.9, 0.08, ['LIBRARY'], '#7c2d12', '#fde68a', 110); sg.position.set(0, 7.0, -6.8); S.scene.add(sg); const q = labelBox(2.4, 0.8, 0.08, ['QUIET'], '#dc2626', '#fff', 110); q.position.set(-7.5, 4.6, -1); q.rotation.y = Math.PI / 2; S.scene.add(q);
  if (!o.noTable) { const tb = box(6, 0.2, 3, lam('#a16207')); tb.position.set(0, 1.7, -0.5); S.scene.add(tb); [[-2.8, -1.8], [2.8, -1.8], [-2.8, 0.8], [2.8, 0.8]].forEach(([x, z]) => { const l = box(0.2, 1.6, 0.2, lam('#78350f'), false, 0.02); l.position.set(x, 0.85, z); S.scene.add(l); }); }
}
function librarian(o = {}) { return makeChar({ shirt: '#fef3c7', jacket: '#be185d', pants: '#831843', hair: '#9ca3af', long: true, lashes: true, skin: '#f1c27d', acc: 'glasses', expr: 'flat', spk: 'b', bun: true, ...o }); }
function dave(o = {}) { return makeChar({ shirt: '#f97316', pants: '#1e3a8a', hair: '#78350f', skin: '#e0ac69', expr: 'sad', spk: null, ...o }); }
function burntToast(s = 1) { const g = new THREE.Group(); const b = box(0.8, 0.12, 0.8, lam('#292524'), true, 0.03); g.add(b); g.scale.setScalar(s); return g; }
function smokeUp(pts, lt, k = 1) { steam2(pts, lt, k, '#57534e'); }
function flyingBooks(S, n, seed) { const r = rng(seed); return Array.from({ length: n }, (_, i) => { const b = makeBook({ col: PRODUCTS[i % 8], expr: ['smile', 'smug', 'neutral', 'angry'][i % 4], scale: 0.5 }); b.ph = r() * 6; b.R = 3 + r() * 3; b.y0 = 3 + r() * 2.5; S.scene.add(b.g); return b; }); }
function orbitBooks(bs, lt, cx = 0, cz = -1) { bs.forEach((b, i) => { const a = lt * 0.8 + b.ph; b.g.position.set(cx + Math.cos(a) * b.R, b.y0 + Math.sin(lt * 2 + i) * 0.3, cz + Math.sin(a) * b.R * 0.5); b.g.rotation.y = -a + Math.PI / 2; b.flap(lt + i, 0.6); }); }
function tdesk(S) { const d = box(3.2, 1.3, 1.4, lam('#7c2d12')); d.position.set(0, 0.75, -3.9); S.scene.add(d); }
// ---------- shots ----------
const SHOTS = {
  townWide(S) {
    street(S, 8); const cs = [-5, -1.6, 1.8, 5].map((x, i) => { const c = folk(i, { expr: 'neutral' }); c.g.position.set(x, 0, 1.6); const b = makeBook({ col: PRODUCTS[i * 2], scale: 0.4, expr: 'angry' }); b.g.position.set(0, -1.6, 0.5); b.g.rotation.x = -0.6; c.armR.add(b.g); c.armR.rotation.x = -1.2; c.bk = b; S.scene.add(c.g); return c; });
    return (lt, d) => { cs.forEach((c, i) => { c.bk.flap(lt + i, 0.4); c.setExpr(lt > 1.0 ? 'shock' : 'neutral'); c.head.rotation.x = 0.3; });
      const p = easeOut(clamp(lt / d)); look(lerp(-2, 0, p), lerp(6, 4.4, p), lerp(26, 15, p), 0, 2.8, 1); };
  },
  bookPush(S) {
    street(S, 8); const c = folk(2, { expr: 'neutral' }); c.g.position.set(0, 0, 1.6); S.scene.add(c.g); const b = makeBook({ col: '#2563eb', title: 'NOVEL', expr: 'neutral', scale: 0.55 }); b.g.position.set(0.2, 2.2, 2.4); b.g.rotation.y = Math.PI; S.scene.add(b.g);
    return (lt, d) => { const k = ease(clamp((lt - 0.8) / 0.3)); b.g.rotation.y = lerp(Math.PI, 0, k); b.setExpr(lt > 1.1 ? 'angry' : 'neutral'); c.setExpr(lt > 1.1 ? 'shock' : 'neutral'); c.armL.rotation.x = c.armR.rotation.x = -1.2;
      const p = easeOut(clamp(lt / 1.4)); look(lerp(1.5, 0.8, p), 3.2, lerp(12, 5.8, p), 0.1, 2.6, 2.0); };
  },
  readerShock(S) {
    street(S, 8); const c = folk(4, { expr: 'shock' }); c.g.position.set(0.4, 0, 1.6); S.scene.add(c.g); const b = makeBook({ col: '#16a34a', title: 'POEMS', expr: 'angry', scale: 0.55 }); S.scene.add(b.g);
    return (lt, d) => { b.g.position.set(-0.6 + Math.sin(lt * 3) * 0.3, 2.8 + Math.sin(lt * 5) * 0.2, 2.4); b.g.rotation.y = 0.4; b.flap(lt, 0.4); c.armL.rotation.z = -2.2; c.armR.rotation.z = 2.2; c.g.position.z = 1.6 - clamp(lt) * 0.6;
      const p = ease(clamp(lt / d)); look(lerp(1.0, 0.4, p), 3.3, lerp(8.5, 7.8, p), 0, 2.8, 1.6); };
  },
  witnessShout(S) {
    street(S, 8); const w = WIT(); w.g.position.set(0.3, 0, 1.6); S.scene.add(w.g); const b = makeBook({ col: '#a855f7', expr: 'smug', scale: 0.5 }); S.scene.add(b.g); const T = 0.3;
    post = (lt) => { if (lt > T && lt < T + 1.0) shockLines(...proj(0.3, 3.1, 1.6).slice(0, 2), lt, '#fde047'); };
    return (lt, d) => { b.g.position.set(1.8, 3.4 + Math.sin(lt * 4) * 0.2, 1.8); b.flap(lt, 0.5); if (lt < T) w.setExpr('flat'); else { w.setExpr('shock'); w.armL.rotation.z = -2.3 - Math.sin(lt * 12) * 0.2; w.armR.rotation.z = 2.3 + Math.sin(lt * 12) * 0.2; }
      w.g.position.y = lt > T ? Math.abs(Math.sin((lt - T) * 6)) * 0.3 * Math.exp(-(lt - T) * 1.5) : 0;
      look(lerp(1.4, 1.0, easeOut(clamp(lt / d))), 3.5, lerp(11.5, 8.0, easeOut(clamp(lt / 1.0))), 0.5, 3.1, 1.6, lt > T && lt < T + 0.5 ? 0.07 : 0, lt); };
  },
  kitchenToast(S) {
    kitchen(S); const dv = dave(); dv.g.position.set(0.6, 0.1, -2.6); dv.g.rotation.y = 0.4; S.scene.add(dv.g); const t = burntToast(); t.position.set(0.3, 1.75, -1.4); S.scene.add(t); const cb = makeBook({ col: '#f472b6', title: 'COOKBOOK', tcol: '#ffffff', expr: 'flat', scale: 0.6 }); cb.g.position.set(-1.0, 1.66, -1.2); cb.g.rotation.y = 0.3; S.scene.add(cb.g);
    post = (lt) => smokeUp([[0.3, 1.9, -1.4]], lt, 0.5);
    return (lt, d) => { dv.armR.rotation.x = -1.2; dv.setExpr('sad'); const p = ease(clamp(lt / d)); look(lerp(2.5, 1.0, p), 3.8, lerp(6.4, 5.0, p), -0.2, 2.2, -1.4); };
  },
  cookbookCU(S) {
    kitchen(S); const t = burntToast(); t.position.set(0.9, 1.75, -1.4); S.scene.add(t); const cb = makeBook({ col: '#f472b6', title: 'COOKBOOK', tcol: '#ffffff', expr: 'flat', spk: 'c', scale: 0.8 }); cb.g.position.set(-0.4, 1.66, -1.4); cb.g.rotation.y = 0.2; S.scene.add(cb.g);
    post = (lt) => smokeUp([[0.9, 1.9, -1.4]], lt, 0.4);
    return (lt, d) => { cb.setExpr(lt > 1.6 ? 'smug' : 'flat'); cb.g.rotation.z = Math.sin(lt * 1.4) * 0.04; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.2, p), 3.0, lerp(2.6, 2.1, p), 0, 2.4, -1.4); };
  },
  daveCU(S) {
    kitchen(S); const dv = dave(); dv.g.position.set(0, 0.1, -2.0); S.scene.add(dv.g);
    post = (lt) => sweat(lt, 0.4, 3.9, -1.7, 0.2);
    return (lt, d) => { dv.setExpr('sad'); dv.head.rotation.x = 0.2; const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.3, lerp(3.0, 2.6, p), 0, 3.0, -2.0); };
  },
  reporterStreet(S) {
    street(S, 8); const r = reporter(0.4, 1.8, -0.05); S.scene.add(r.g); const bs = flyingBooks(S, 3, 4);
    post = (lt) => { if (lt < 0.3) star(...proj(1.3, 3.1, 2.6).slice(0, 2), 70, 1); };
    return (lt, d) => { orbitBooks(bs, lt, 0, -1); r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 1.1) * 0.06; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(1.4, 0.4, p), 3.6, lerp(10.0, 8.4, p), 0.3, 2.9, 1.8); };
  },
  classMath(S) {
    const C = classroom(S); C.kids.forEach(k => k.setExpr('shock')); tdesk(S); const mb = makeBook({ col: '#1d4ed8', title: 'MATH', tcol: '#fde047', expr: 'smug', scale: 0.55 }); mb.g.position.set(-0.5, 1.45, -3.8); mb.g.rotation.y = 0.4; S.scene.add(mb.g); const cl = calculator(); cl.scale.setScalar(0.6); cl.position.set(0.5, 1.45, -3.9); cl.rotation.y = -0.4; S.scene.add(cl);
    return (lt, d) => { mb.flap(lt, 0.25); const p = ease(clamp(lt / d)); look(lerp(-2, 1, p), 3.8, lerp(-0.4, -1.0, p), 0, 2.0, -3.8); };
  },
  mathCU(S) {
    classroom(S); tdesk(S); const mb = makeBook({ col: '#1d4ed8', title: 'MATH', tcol: '#fde047', expr: 'smug', spk: 'h', scale: 0.8 }); mb.g.position.set(-0.6, 1.45, -3.8); mb.g.rotation.y = 0.35; S.scene.add(mb.g); const cl = calculator(); cl.scale.setScalar(0.7); cl.position.set(0.9, 1.45, -4.0); cl.rotation.y = -0.5; S.scene.add(cl);
    return (lt, d) => { mb.setExpr(lt > 1.4 ? 'smug' : 'flat'); const p = ease(clamp(lt / d)); look(lerp(0.5, 0.1, p), 2.8, lerp(0.4, -0.2, p), 0.1, 2.3, -3.9); };
  },
  calcCU(S) {
    classroom(S); tdesk(S); const cl = calculator({ sad: true }); cl.scale.setScalar(0.8); cl.position.set(0, 1.45, -3.8); S.scene.add(cl);
    post = (lt) => { const [x, y] = proj(0.2, 2.3, -3.7); ctx.save(); ctx.fillStyle = '#74c0fc'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(x, y + ((lt * 120) % 200), 14, 22, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); };
    return (lt, d) => { cl.rotation.z = Math.sin(lt * 2) * 0.05; const p = ease(clamp(lt / d)); look(lerp(0.3, 0.1, p), 2.5, lerp(-1.0, -1.4, p), 0, 2.2, -3.8); };
  },
  witnessStare(S) {
    street(S, 8); const w = WIT({ expr: 'flat' }); w.g.position.set(-0.6, 0, 2.0); S.scene.add(w.g); const bs = flyingBooks(S, 3, 9);
    return (lt, d) => { orbitBooks(bs, lt, -0.6, 1.0); w.setExpr(lt < 0.5 ? 'flat' : 'angry'); w.armL.rotation.x = lt > 0.5 ? -1.4 + Math.sin(lt * 7) * 0.4 : 0; w.head.rotation.y = lt > 1.0 ? Math.sin(lt * 5) * 0.2 : 0;
      const p = ease(clamp(lt / d)); look(lerp(0.4, -0.2, p), 3.5, lerp(8.6, 7.4, p), -0.6, 3.1, 2.0); };
  },
  libraryWide(S) {
    libraryHall(S); const lb = librarian({ spk: null }); lb.g.position.set(-4.6, 0.1, 1.6); lb.g.rotation.y = 0.8; S.scene.add(lb.g); const bs = flyingBooks(S, 6, 12);
    return (lt, d) => { orbitBooks(bs, lt, 0, -0.5); lb.armR.rotation.z = 2.4 + Math.sin(lt * 6) * 0.2; lb.setExpr('angry'); const p = ease(clamp(lt / d)); look(lerp(-3, 2, p), 5.0, lerp(12, 10.5, p), 0, 3.0, -2); };
  },
  librarianCU(S) {
    libraryHall(S, { noTable: true }); const lb = librarian(); lb.g.position.set(0, 0.1, -1.6); S.scene.add(lb.g);
    return (lt, d) => { lb.armR.rotation.x = -2.0; lb.armR.rotation.z = 0.5; lb.setExpr(lt > 2.4 ? 'angry' : 'flat'); const p = ease(clamp(lt / d)); look(lerp(0.6, 0.3, p), 3.3, lerp(3.0, 2.5, p), 0, 3.0, -1.6); };
  },
  meetingTable(S) {
    libraryHall(S); const bs = [[-2.2, -1.4], [-0.7, -1.6], [0.8, -1.6], [2.3, -1.4], [-2.2, 0.4], [2.3, 0.4]].map(([x, z], i) => { const b = makeBook({ col: PRODUCTS[i], expr: ['neutral', 'smug', 'angry', 'shock', 'neutral', 'flat'][i], scale: 0.5 }); b.g.position.set(x, 1.8, z); b.g.rotation.y = Math.atan2(-x, 1.5 - z) * 0.6; S.scene.add(b.g); return b; });
    const enc = [0, 1, 2].map(i => { const b = makeBook({ col: '#14532d', title: 'ENCYC', expr: 'flat', scale: 0.7 }); b.g.position.set(-1 + i * 1.0, 1.8, -2.4); S.scene.add(b.g); return b; });
    return (lt, d) => { bs.forEach((b, i) => { b.g.position.y = 1.8 + Math.abs(Math.sin(lt * 3 + i)) * 0.08; b.hinge.rotation.y = -Math.abs(Math.sin(lt * 2 + i)) * 0.15; }); const p = ease(clamp(lt / d)); look(lerp(-2, 1, p), 4.6, lerp(6.5, 5.8, p), 0, 2.2, -1); };
  },
  reporterFollow(S) {
    libraryHall(S, { noTable: true }); const r = reporter(3, 1.6, -0.5); S.scene.add(r.g); const bs = flyingBooks(S, 3, 14);
    return (lt, d) => { orbitBooks(bs, lt, 0, -2); const k = clamp(lt / d); r.g.position.x = lerp(4.0, 1.0, k); r.walk(lt * 0.8, 0.3); r.armR.rotation.x = -1.9; r.g.rotation.y = lerp(-1.4, -0.6, k); r.setExpr('flat');
      const p = ease(k); look(lerp(6.0, 3.2, p), 3.8, lerp(10.5, 9.5, p), lerp(3.0, 1.0, p), 3.4, -0.5); };
  },
  reporterCam(S) {
    libraryHall(S, { noTable: true }); const r = reporter(0.4, 1.0, 0.0); S.scene.add(r.g);
    post = (lt) => vignette(0.25 + 0.3 * clamp(lt / 3.5));
    return (lt, d) => { r.armR.rotation.x = -1.3; r.head.rotation.y = Math.sin(lt * 0.9) * 0.04; r.setExpr('flat'); const z = lerp(8.8, 5.6, ease(clamp(lt / d))); look(0.5, 3.4, z, 0.4, 3.2, 1.0); };
  },
  dictionaryAppear(S) {
    libraryHall(S); const dc = makeBook({ col: '#b91c1c', title: 'DICTIONARY', tcol: '#facc15', expr: 'flat', glasses: true, scale: 0.9 }); S.scene.add(dc.g); const bs = [[-2.2, -1.4], [2.3, -1.4], [-2.2, 0.4], [2.3, 0.4]].map(([x, z], i) => { const b = makeBook({ col: PRODUCTS[i + 2], expr: 'shock', scale: 0.5 }); b.g.position.set(x, 1.8, z); S.scene.add(b.g); return b; });
    post = (lt) => { glowRays(...proj(0, 3.2, -0.8).slice(0, 2), 0.5); sparkleAt([[-1, 4, -0.6], [1, 3.4, -0.6]], lt); };
    return (lt, d) => { const k = easeOut(clamp(lt / 1.4)); dc.g.position.set(0, lerp(6.5, 1.8, k), -0.8); dc.g.rotation.y = (1 - k) * 4; const p = ease(clamp(lt / d)); look(lerp(0, 0.5, p), lerp(2.6, 3.4, p), lerp(7, 6, p), 0, 2.8, -0.8); };
  },
  dictionaryCU(S) {
    libraryHall(S); const dc = makeBook({ col: '#b91c1c', title: 'DICTIONARY', tcol: '#facc15', expr: 'flat', glasses: true, spk: 'd', scale: 0.9 }); dc.g.position.set(0, 1.8, -0.8); S.scene.add(dc.g);
    post = (lt) => glowRays(...proj(0, 2.6, -0.8).slice(0, 2), 0.3);
    return (lt, d) => { dc.setExpr('flat'); dc.g.rotation.z = Math.sin(lt * 0.7) * 0.03; const p = ease(clamp(lt / d)); look(lerp(0.4, 0.1, p), 2.8, lerp(2.8, 2.3, p), 0, 2.6, -0.8); };
  },
  holdReact(S) {
    libraryHall(S, { noTable: true }); const r = reporter(-0.9, 1.0, 0.15); r.armR.rotation.x = -1.3; S.scene.add(r.g); const w = WIT({ expr: 'flat' }); w.g.position.set(1.0, 0.1, 1.0); w.g.rotation.y = -0.15; S.scene.add(w.g);
    post = (lt) => { vignette(0.3); };
    return (lt, d) => { r.setExpr('flat'); w.setExpr('flat'); look(0.05, 3.0, lerp(7.2, 6.9, lt / d), 0.05, 2.9, 1.0); };
  },
  notebookAppear(S) {
    libraryHall(S); const nb = makeBook({ col: '#f8fafc', title: '', expr: 'neutral', scale: 0.6 }); S.scene.add(nb.g); const dc = makeBook({ col: '#b91c1c', title: 'DICTIONARY', tcol: '#facc15', expr: 'flat', glasses: true, scale: 0.9 }); dc.g.position.set(-1.8, 1.8, -0.9); dc.g.rotation.y = 0.4; S.scene.add(dc.g);
    return (lt, d) => { const k = clamp(lt / 1.0); nb.g.position.set(lerp(3.6, 1.0, k), 1.8 + Math.abs(Math.sin(k * Math.PI * 3)) * 0.6, -0.6); nb.g.rotation.y = -0.3; dc.g.rotation.y = 0.4 + k * 0.4; const p = ease(clamp(lt / d)); look(lerp(1.5, 0.5, p), 3.2, lerp(6, 5.2, p), 0, 2.4, -0.7); };
  },
  notebookCU(S) {
    libraryHall(S); const nb = makeBook({ col: '#f8fafc', title: '', expr: 'smug', spk: 'k', scale: 0.7 }); nb.g.position.set(0, 1.8, -0.6); S.scene.add(nb.g);
    return (lt, d) => { nb.setExpr('smug'); nb.g.rotation.z = Math.sin(lt) * 0.04; const p = ease(clamp(lt / d)); look(lerp(0.3, 0.1, p), 2.7, lerp(2.6, 2.2, p), 0, 2.4, -0.6); };
  },
  booksGasp(S) {
    libraryHall(S); const bs = [[-2.2, -1.4], [-0.7, -1.6], [0.8, -1.6], [2.3, -1.4]].map(([x, z], i) => { const b = makeBook({ col: PRODUCTS[i], expr: 'shock', scale: 0.5 }); b.g.position.set(x, 1.8, z); S.scene.add(b.g); return b; }); const dc = makeBook({ col: '#b91c1c', title: 'DICTIONARY', tcol: '#facc15', expr: 'shock', glasses: true, scale: 0.9 }); dc.g.position.set(0, 1.8, -2.4); S.scene.add(dc.g);
    return (lt, d) => { bs.forEach((b, i) => { b.hinge.rotation.y = -0.9 * clamp(lt * 3); b.g.position.y = 1.8 + Math.abs(Math.sin(lt * 9 + i)) * 0.2 * clamp(1 - lt); }); dc.hinge.rotation.y = -0.5 * clamp(lt * 3); const p = ease(clamp(lt / d)); look(lerp(1, -1, p), 4.0, lerp(6.4, 5.6, p), 0, 2.2, -1.5, lt < 0.3 ? 0.05 : 0, lt); };
  },
  diploma(S) {
    libraryHall(S); const nb = makeBook({ col: '#f8fafc', title: 'DR.', tcol: '#1d4ed8', expr: 'smug', scale: 0.7, cap: true }); nb.g.position.set(0, 1.8, -0.6); S.scene.add(nb.g); const dp = new THREE.Group(); const sc = mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.2, 10), lam('#fef3c7'), 0.02); sc.rotation.z = Math.PI / 2; dp.add(sc); const rb = box(0.14, 0.26, 0.26, lam('#dc2626'), false, 0.02); dp.add(rb); dp.position.set(1.1, 2.2, -0.4); S.scene.add(dp);
    post = (lt) => { confettiFall(lt, 0, 40); sparkleAt([[-0.8, 3.6, -0.4], [0.9, 3.2, -0.4]], lt); };
    return (lt, d) => { nb.g.rotation.y = Math.sin(lt * 2) * 0.2; dp.rotation.z = Math.sin(lt * 3) * 0.1; const p = ease(clamp(lt / d)); look(lerp(0.8, 0.3, p), 3.0, lerp(4.4, 3.8, p), 0, 2.6, -0.6); };
  },
  reporterLower(S) {
    libraryHall(S); const r = reporter(-0.8, 2.0, 0.15); S.scene.add(r.g); const nb = makeBook({ col: '#f8fafc', title: 'DR.', tcol: '#1d4ed8', expr: 'smug', scale: 0.6, cap: true }); nb.g.position.set(1.4, 1.8, -0.6); S.scene.add(nb.g);
    return (lt, d) => { const k = easeOut(clamp((lt - 0.7) / 1.4)); r.armR.rotation.x = lerp(-1.3, -0.05, k); r.head.rotation.x = lt > 0.7 ? lerp(0, 0.2, ease(clamp((lt - 0.7) / 0.6))) : 0; r.setExpr('flat');
      const p = ease(clamp(lt / d)); look(lerp(-0.2, 0.1, p), 3.6, lerp(10.6, 9.8, p), 0.2, 2.8, 0.6); };
  },
  endCardShot,
};
const PLAN = [
  ['townWide', 0], ['bookPush', 2.0], ['readerShock', 4.1], ['witnessShout', 5.7],
  ['kitchenToast', 8.1, { noGround: true }], ['cookbookCU', 10.7, { noGround: true }], ['daveCU', 13.8, { noGround: true }], ['reporterStreet', 14.5],
  ['classMath', 17.2, { noGround: true }], ['mathCU', 20.2, { noGround: true }], ['calcCU', 22.9, { noGround: true }], ['witnessStare', 24.1],
  ['libraryWide', 26.9, { noGround: true }], ['librarianCU', 29.4, { noGround: true }], ['meetingTable', 32.2, { noGround: true }], ['reporterFollow', 33.5, { noGround: true }], ['reporterCam', 34.2, { noGround: true }],
  ['dictionaryAppear', 38.4, { noGround: true }], ['dictionaryCU', 41.6, { noGround: true }], ['holdReact', 46.2, { noGround: true }],
  ['notebookAppear', 47.6, { noGround: true }], ['notebookCU', 50.1, { noGround: true }], ['booksGasp', 53.4, { noGround: true }], ['diploma', 54.4, { noGround: true }], ['reporterLower', 56.0, { noGround: true }],
  ['endCardShot', 58.4, { noGround: true }],
];
const BLACK_AT = 58.4;
const HL = new Set(['BOOKS', 'CORRECTING', 'WHY', 'BING', 'BONG', 'COOKED', 'COOKBOOK', 'TOAST', 'BURNED', 'GOLDEN', 'NORMAL', 'MATH', 'CALCULATOR', 'BATTERIES', 'PERSONALITY', 'HAND', 'LIBRARIAN', 'EMERGENCY', 'SHH', 'ENCYCLOPEDIAS', 'EXPLANATION', 'DICTIONARY', 'HUZZOLOGY', 'NOTHING', 'NOTEBOOK', 'DOCTOR']);
const SPK = { r: ['REPORTER', '#c4b5fd'], w: ['WITNESS', '#86efac'], c: ['COOKBOOK', '#f9a8d4'], h: ['MATH BOOK', '#93c5fd'], b: ['LIBRARIAN', '#f9a8d4'], d: ['DICTIONARY', '#fca5a5'], k: ['BLANK NOTEBOOK', '#e5e7eb'] };
