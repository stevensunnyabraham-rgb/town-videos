// ---------- shared shot helpers ----------
const cam = new THREE.PerspectiveCamera(50, W / H, 0.1, 3000);
function look(px, py, pz, tx, ty, tz, shake = 0, t = 0) {
  cam.position.set(px + Math.sin(t * 91) * shake, py + Math.sin(t * 77 + 1) * shake, pz);
  cam.lookAt(tx, ty, tz);
}
let post = null;
function bigText(text, y, size, fill = '#fff', s = 1, rot = 0) {
  ctx.save(); ctx.translate(W / 2, y); ctx.scale(s, s); ctx.rotate(rot); ctx.font = `900 ${size}px Cap`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#111'; ctx.strokeText(text, 0, 0); ctx.fillStyle = fill; ctx.fillText(text, 0, 0); ctx.restore();
}

// ---------- "Nobody Knows Why" series cast & helpers ----------
const REPORTER = { shirt: '#f8fafc', jacket: '#111111', tie: '#7c3aed', pants: '#111111', hair: '#111111', acc: 'shades', expr: 'flat', shoes: '#111', spk: 'r' };
const WITNESS = { shirt: '#16a34a', pants: '#166534', belt: '#78350f', shoes: '#78350f', hair: '#5b3a1e', expr: 'worried', collar: '#15803d', spk: 'w' };
function micProp(arm) { // yellow microphone in a hand: micProp(c.armR); then c.armR.rotation.x = -1.3
  const g = new THREE.Group(); const h = box(0.16, 0.7, 0.16, lam('#facc15'), false, 0.03); g.add(h);
  const b = box(0.34, 0.34, 0.34, lam('#1f2937'), false, 0.04); b.position.y = 0.48; g.add(b);
  g.position.set(0, -1.35, 0.15); g.rotation.x = -0.5; arm.add(g); return g;
}
function endCardShot() { // last SHOTS entry: black screen with the series title
  post = (lt) => { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); const s = lt < 0.25 ? back(lt / 0.25) : 1; bigText('NOBODY KNOWS WHY', H / 2, 76, '#ffffff', s); bigText('?', H / 2 - 170, 140, '#a855f7', s, 0.12); };
  return () => look(0, 3, 10, 0, 3, 0);
}
