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
