// ---------- timeline ----------
const timing = await (await fetch('timing.json')).json();
const END = 600;
const shots = PLAN.map(([name, start, w], i) => ({ name, start, end: i < PLAN.length - 1 ? PLAN[i + 1][1] : END, w: w || {} }));
shots.forEach(s => { s.f0 = Math.round(s.start * FPS); s.f1 = Math.round(s.end * FPS); });
const caps = [];
timing.forEach(L => {
  const words = L.text.toUpperCase().split(' '); const chunks = [];
  for (let i = 0; i < words.length;) { let n = Math.min(3, words.length - i); if (words.length - i - n === 1) n = Math.min(2, n); chunks.push(words.slice(i, i + n)); i += n; }
  const tot = chunks.reduce((a, c) => a + c.join(' ').length + 4, 0); let ct = L.start;
  chunks.forEach(c => { const d = L.dur * (c.join(' ').length + 4) / tot; caps.push({ words: c, start: ct - 0.05, end: ct + d, spk: L.spk }); ct += d; });
});
caps.forEach((c, i) => { if (caps[i + 1] && caps[i + 1].start - c.end < 0.4) c.end = caps[i + 1].start; else c.end += 0.25; });
function drawCaption(t) {
  if (t >= BLACK_AT) return;
  const c = caps.find(c => t >= c.start && t < c.end); if (!c) return;
  const age = t - c.start; const s = age < 0.14 ? back(age / 0.14) * 0.3 + 0.7 : 1;
  const parts = c.words.map((w, i) => [w + (i < c.words.length - 1 ? ' ' : ''), HL.has(w.replace(/[^A-Z'-]/g, ''))]);
  let size = 74; ctx.font = `900 ${size}px Cap`;
  let w = parts.reduce((a, [p]) => a + ctx.measureText(p).width, 0);
  if (w > 1500) { size = Math.floor(size * 1500 / w); ctx.font = `900 ${size}px Cap`; w = parts.reduce((a, [p]) => a + ctx.measureText(p).width, 0); }
  ctx.save(); ctx.translate(W / 2, 940); ctx.scale(s, s); ctx.rotate(-0.02);
  let x = -w / 2; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const L = (typeof SPKT === 'function' ? SPKT(t) : SPK)[c.spk];
  if (L) { ctx.font = `900 36px Cap`; const lw = ctx.measureText(L[0]).width; ctx.lineWidth = 11; ctx.strokeStyle = '#111'; ctx.strokeText(L[0], -lw / 2, -74); ctx.fillStyle = L[1]; ctx.fillText(L[0], -lw / 2, -104); ctx.font = `900 ${size}px Cap`; }
  parts.forEach(([p, hl]) => { ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#111'; ctx.strokeText(p, x, 0); ctx.fillStyle = hl ? '#ffd23f' : '#ffffff'; ctx.fillText(p, x, 0); x += ctx.measureText(p).width; });
  ctx.restore();
}
let cur = -1, upd = null, shotPost = null;
window.renderFrame = (f) => {
  const t = f / FPS;
  let idx = shots.findIndex(s => f >= s.f0 && f < s.f1); if (idx < 0) idx = shots.length - 1;
  const shot = shots[idx];
  if (idx !== cur) { CHARS = []; const S = world({ ...shot.w }); post = null; upd = SHOTS[shot.name](S); shotPost = post; window._S = S; cur = idx; }
  const lt = (f - shot.f0) / FPS, d = (shot.f1 - shot.f0) / FPS;
  upd(lt, d);
  CHARS.forEach(c => { if (!c.spk) return; const L = timing.find(l => l.spk === c.spk && t >= l.start && t < l.start + l.dur); c.setMouth(!!L && Math.sin(t * 30) > -0.2); if (L) c.head.rotation.z = (c.head.rotation.z || 0) * 0.5 + Math.sin(t * 7) * 0.03; });
  renderer.render(window._S.scene, cam);
  ctx.drawImage(renderer.domElement, 0, 0);
  if (shotPost) shotPost(lt, d);
  drawCaption(t);
  return comp.toDataURL('image/jpeg', 0.92);
};
window.SHOTS_INFO = shots.map(s => ({ name: s.name, f0: s.f0, f1: s.f1 }));
await document.fonts.load('900 100px Cap');
window.READY = true;
