'use strict';
// RASUAH — vertical 9:16 motion graphic, timed word by word to the original voice-over.
// draw(t) is deterministic: the same t always gives the same frame (render.mjs relies on this).

const W = 1080, H = 1920, FPS = 30, DUR = 57.84;
const CX = 500;               // centre of the TikTok safe area (right 150 px hold the app buttons)
const MAXW = 840;             // widest a line may be inside the safe area
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');

const C = {
  ink: '#06060a', red: '#ff2a3d', dred: '#8b0a14', gold: '#ffc23d', white: '#f6f6f8',
  green: '#22e39a', cyan: '#3dd8ff', navy: '#0a1430', grey: '#aab0c4'
};

// ---------- maths ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (t, t0, d) => clamp((t - t0) / d);
const eOutCubic = p => 1 - Math.pow(1 - p, 3);
const eInCubic = p => p * p * p;
const eOutExpo = p => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));
const eInOut = p => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const eOutBack = p => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };
const spr = (d, k = 9, w = 20) => (d <= 0 ? 0 : 1 - Math.exp(-k * d) * Math.cos(w * d));
function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function hex(c) { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function mix(a, b, p) { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], p))).join(',')})`; }
function rgba(c, a) { const [r, g, b] = hex(c); return `rgba(${r},${g},${b},${a})`; }
function off(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
const frameNo = t => Math.floor(t * FPS + 1e-6);

// ---------- impacts: camera shake, zoom punch, flash ----------
// [time, strength, flash colour, flash alpha]
const HITS = [
  [1.6, 1.3, C.red, .55], [4.9, 1, C.red, .35], [5.45, .5], [6.75, .5],
  [10.46, .4], [11.94, .9, C.red, .3], [13.08, 1, C.red, .35], [14.7, .5], [16.1, .5],
  [18.27, .8], [18.62, 1, C.red, .3], [21.12, 1, C.red, .3], [23.58, 1.1, C.red, .4], [25.88, .9, C.red, .3],
  [28.36, 1, C.red, .35], [28.62, .6, '#ffffff', .9], [29.38, .5], [31.02, 1.3, C.gold, .45], [32.7, .9, C.red, .3],
  [33.92, .4, C.gold, .25], [44.58, 1.2, C.green, .4], [46.5, .4], [47.32, .5, C.gold, .3],
  [50.56, .8, '#ffffff', .25], [51.08, .9, C.red, .3], [51.76, .9, C.gold, .3], [52.68, 1.4, C.gold, .5]
].map(([t, s, c, fa]) => ({ t: t + .05, s, c, fa: fa || 0 }));

// ---------- scenes ----------
const SCENES = [];
const scene = (a, b, f, o = {}) => SCENES.push({ a, b, f, ...o });

function camera(t) {
  let sx = 0, sy = 0, zoom = 1 + .018 * Math.sin(t * .55), rot = 0;
  for (const h of HITS) {
    const d = t - h.t; if (d < 0 || d > .7) continue;
    const e = Math.exp(-d * 9) * h.s;
    sx += Math.sin(d * 95 + h.t * 7) * 30 * e;
    sy += Math.cos(d * 81 + h.t * 3) * 30 * e;
    zoom += .075 * Math.exp(-d * 7) * h.s;
    rot += Math.sin(d * 63 + h.t) * .012 * e;
  }
  for (const s of SCENES) { const d = t - s.a; if (d >= 0 && d < .35 && s.a > 0) { const e = Math.exp(-d * 12) * .35; sx += Math.sin(d * 90) * 22 * e; } }
  return { sx, sy, zoom, rot };
}

// ---------- text ----------
const A = (s, t, z, c, a, o = {}) => ({ s, t, f: 'A', z, c, a, ...o });  // Anton
const M = (s, t, z, c, a, o = {}) => ({ s, t, f: 'M', z, c, a, ...o });  // Montserrat
function fnt(it, z) { return it.f === 'M' ? `${it.w || 800} ${z}px Montserrat` : `400 ${z}px Anton`; }
function sizeOf(it) {
  const mw = it.maxW || MAXW; ctx.font = fnt(it, it.z);
  const w = ctx.measureText(it.s).width; return w > mw ? it.z * mw / w : it.z;
}
function widthOf(it) { ctx.font = fnt(it, sizeOf(it)); return ctx.measureText(it.s).width; }

function T(it, x, y, o) {
  const z = sizeOf(it);
  ctx.save();
  ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.scale, o.scale);
  ctx.globalAlpha *= o.alpha;
  ctx.font = fnt(it, z); ctx.textAlign = it.align || 'center'; ctx.textBaseline = 'middle';
  const split = o.split || 0;
  if (split > .5) {
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = 'rgba(255,0,60,.85)'; ctx.fillText(it.s, -split, 0);
    ctx.fillStyle = 'rgba(0,230,255,.85)'; ctx.fillText(it.s, split, 0);
    ctx.globalCompositeOperation = 'source-over';
  }
  if (it.glow) { ctx.shadowColor = it.glow; ctx.shadowBlur = it.glowR || 45; }
  if (it.stroke) { ctx.lineWidth = it.strokeW || 10; ctx.strokeStyle = it.stroke; ctx.lineJoin = 'round'; ctx.strokeText(it.s, 0, 0); }
  ctx.fillStyle = it.c || C.white; ctx.fillText(it.s, 0, 0);
  ctx.shadowBlur = 0;
  if (it.sweep != null) {           // light sweep across the word
    const p = it.sweep(o.d); if (p > 0 && p < 1) {
      const w = ctx.measureText(it.s).width;
      ctx.globalCompositeOperation = 'lighter';
      ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -z, w, 2 * z); ctx.clip();
      const sx = lerp(-w / 2 - 200, w / 2 + 200, p);
      const g = ctx.createLinearGradient(sx - 120, 0, sx + 120, 0);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillText(it.s, 0, 0); ctx.restore();
      ctx.globalCompositeOperation = 'source-over';
    }
  }
  ctx.restore();
}

const glitchOn = (t, seed = 1, p = .88) => rnd(frameNo(t) * 1.37 + seed) > p;

// one word with its entrance animation, centred at x,y
function word(t, it, x, y) {
  const d = t - it.t + .05; if (d < 0) return;
  let s = 1, a = 1, dx = 0, dy = 0, split = 0, rot = 0;
  switch (it.a || 'pop') {
    case 'pop': { const p = clamp(d / .32); s = .55 + .45 * eOutBack(p); a = clamp(d / .1); dy = (1 - eOutCubic(p)) * 26; break; }
    case 'slam': {
      const p = clamp(d / .14); s = lerp(2.7, 1, eOutExpo(p)); a = clamp(d / .06);
      if (d > .14) s = 1 + .05 * Math.exp(-(d - .14) * 9) * Math.sin((d - .14) * 32);
      split = Math.max(0, 1 - d / .45) * 18; break;
    }
    case 'up': { const p = eOutExpo(clamp(d / .4)); dy = (1 - p) * 70; a = clamp(d / .14); break; }
    case 'drop': { const p = clamp(d / .4); dy = -(1 - eOutBack(p)) * 160; a = clamp(d / .1); break; }
    case 'left': { const p = eOutExpo(clamp(d / .38)); dx = -(1 - p) * 700; a = clamp(d / .1); rot = -(1 - p) * .2; break; }
    case 'right': { const p = eOutExpo(clamp(d / .38)); dx = (1 - p) * 700; a = clamp(d / .1); rot = (1 - p) * .2; break; }
  }
  if (it.glitch && glitchOn(t, it.t * 10, .9)) split = Math.max(split, 9);
  T(it, x + dx, y + dy, { scale: s, alpha: a, split, rot, d });
}

// a row of words, centred on o.x (default CX), each with its own time and animation
function wline(t, y, items, o = {}) {
  const gap = o.gap ?? 22, ws = items.map(widthOf);
  const total = ws.reduce((a, b) => a + b, 0) + gap * (items.length - 1);
  let x = (o.x ?? CX) - total / 2;
  items.forEach((it, i) => { word(t, it, x + ws[i] / 2, y); x += ws[i] + gap; });
}

// ---------- drawing kit ----------
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

function glass(x, y, w, h, r, o = {}) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 18;
  rr(x - w / 2, y - h / 2, w, h, r); ctx.fillStyle = o.fill || 'rgba(14,16,28,.72)'; ctx.fill();
  ctx.shadowColor = 'transparent';
  const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2);
  g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(.45, 'rgba(255,255,255,.04)'); g.addColorStop(1, 'rgba(255,255,255,.01)');
  ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = o.lw || 2.5; ctx.strokeStyle = o.stroke || 'rgba(255,255,255,.26)'; ctx.stroke();
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = 34; ctx.strokeStyle = o.glow; ctx.lineWidth = 3.5; ctx.globalAlpha *= (o.glowA ?? 1); ctx.stroke(); }
  ctx.restore();
}

function person(x, y, s, col, glow) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
  if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 40; }
  ctx.beginPath(); ctx.arc(0, -58, 38, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-72, 72); ctx.quadraticCurveTo(-72, -6, 0, -6); ctx.quadraticCurveTo(72, -6, 72, 72); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function bill(x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 8;
  rr(-110, -55, 220, 110, 10); ctx.fillStyle = '#2f9a62'; ctx.fill(); ctx.shadowColor = 'transparent';
  rr(-98, -43, 196, 86, 6); ctx.strokeStyle = '#b8f0c8'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill();
  ctx.fillStyle = '#eafff0'; ctx.font = '900 30px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('RM', -62, 0); ctx.fillText('100', 60, 0);
  ctx.restore();
}

function envelope(x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  rr(-80, -52, 160, 104, 10); ctx.fillStyle = '#f3e6c8'; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#c4a874'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-78, -50); ctx.lineTo(0, 12); ctx.lineTo(78, -50); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 12, 14, 0, 7); ctx.fillStyle = C.red; ctx.fill();
  ctx.restore();
}

function moneyBag(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#c98a2b'; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 20;
  ctx.beginPath(); ctx.ellipse(0, 10, 70, 62, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-26, -44); ctx.lineTo(26, -44); ctx.lineTo(40, -78); ctx.lineTo(-40, -78); ctx.closePath(); ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.fillStyle = '#7a4f12'; ctx.fillRect(-30, -50, 60, 10);
  ctx.fillStyle = '#fff3d6'; ctx.font = '900 40px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('RM', 0, 16);
  ctx.restore();
}

function crack(x, y, ang, len, seed, p, o = {}) {
  if (p <= 0) return;
  const n = 9, pts = [[x, y]]; let a = ang, cx = x, cy = y;
  for (let i = 0; i < n; i++) {
    a += (rnd(seed + i) - .5) * .9;
    const L = len / n * (.6 + rnd(seed + i * 3.1) * .8);
    cx += Math.cos(a) * L; cy += Math.sin(a) * L; pts.push([cx, cy]);
  }
  const k = p * n;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = o.col || '#fff'; ctx.lineWidth = o.w || 4; ctx.shadowColor = o.glow || C.red; ctx.shadowBlur = 18;
  ctx.globalAlpha *= (o.a ?? 1);
  ctx.beginPath(); ctx.moveTo(x, y);
  for (let i = 1; i < pts.length && i - 1 < k; i++) {
    const f = Math.min(1, k - (i - 1)), [px, py] = pts[i - 1], [qx, qy] = pts[i];
    ctx.lineTo(px + (qx - px) * f, py + (qy - py) * f);
  }
  ctx.stroke(); ctx.restore();
  if (o.branch !== false && len > 120) for (const bi of [3, 6]) if (k > bi) {
    crack(pts[bi][0], pts[bi][1], ang + (rnd(seed + bi * 7) - .5) * 2.4, len * .38, seed + bi * 31, clamp((k - bi) / (n - bi)), { ...o, w: (o.w || 4) * .6, branch: false });
  }
}

function noSign(x, y, r, s, a, col = C.red) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.lineWidth = r * .16; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 30; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-r * .7, -r * .7); ctx.lineTo(r * .7, r * .7); ctx.stroke();
  ctx.restore();
}

function rays(x, y, n, len, rot, col, a) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, len);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g;
  for (let i = 0; i < n; i++) {
    const a0 = i * 2 * Math.PI / n; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, len, a0, a0 + Math.PI / n * .8); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function ring(x, y, r, w, col, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.shadowColor = col; ctx.shadowBlur = 25;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore();
}

function tick(x, y, s, p, col = '#fff', w = 10) {      // check mark that draws itself
  if (p <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = col; ctx.lineWidth = w / s; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.setLineDash([140 * p, 200]);
  ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-12, 28); ctx.lineTo(42, -32); ctx.stroke();
  ctx.restore();
}

function shieldPath(s) {
  const p = new Path2D();
  p.moveTo(0, -230 * s);
  p.bezierCurveTo(90 * s, -170 * s, 170 * s, -180 * s, 200 * s, -190 * s);
  p.lineTo(200 * s, -20 * s);
  p.bezierCurveTo(200 * s, 120 * s, 90 * s, 200 * s, 0, 250 * s);
  p.bezierCurveTo(-90 * s, 200 * s, -200 * s, 120 * s, -200 * s, -20 * s);
  p.lineTo(-200 * s, -190 * s);
  p.bezierCurveTo(-170 * s, -180 * s, -90 * s, -170 * s, 0, -230 * s);
  p.closePath(); return p;
}
function heartPath(s) {
  const p = new Path2D();
  p.moveTo(0, 30 * s);
  p.bezierCurveTo(-60 * s, -10 * s, -40 * s, -55 * s, 0, -28 * s);
  p.bezierCurveTo(40 * s, -55 * s, 60 * s, -10 * s, 0, 30 * s);
  return p;
}

function icon(kind, x, y, col) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (kind === 'no') {
    ctx.font = '900 26px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('RM', 0, 1);
    ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 32, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-22, -22); ctx.lineTo(22, 22); ctx.stroke();
  } else if (kind === 'heart') {
    ctx.fill(heartPath(1.05));
  } else if (kind === 'shield') {
    ctx.fill(shieldPath(.15)); ctx.strokeStyle = '#1a1405'; tick(0, -2, .45, 1, '#1a1405', 7);
  } else if (kind === 'mega') {
    ctx.beginPath(); ctx.moveTo(-30, -10); ctx.lineTo(8, -30); ctx.lineTo(8, 30); ctx.lineTo(-30, 10); ctx.closePath(); ctx.fill();
    ctx.fillRect(-38, -12, 12, 24);
    ctx.lineWidth = 5; for (const r of [18, 32]) { ctx.beginPath(); ctx.arc(10, 0, r, -.7, .7); ctx.stroke(); }
  }
  ctx.restore();
}

function pill(x, y, label, col, o = {}) {
  ctx.font = `${o.w || 800} ${o.z || 40}px Montserrat`;
  const w = ctx.measureText(label).width + (o.pad || 64), h = o.h || 82;
  glass(x, y, w, h, h / 2, { stroke: rgba(col, .6), fill: o.fill });
  ctx.fillStyle = o.tc || col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, x, y + 2);
  return w;
}

function popIn(t, t0, fn, d = .38) {        // spring scale-in around the current origin
  const dd = t - t0; if (dd < 0) return;
  const s = .3 + .7 * spr(dd, 8, 18);
  ctx.save(); ctx.globalAlpha *= clamp(dd / .1); ctx.scale(s, s); fn(); ctx.restore();
}

function glitchBands(fn, t, y0, y1, amt) {
  if (amt <= .01) { fn(); return; }
  const n = 7, fr = frameNo(t);
  for (let i = 0; i < n; i++) {
    const a = y0 + (y1 - y0) * i / n, b = y0 + (y1 - y0) * (i + 1) / n;
    const dx = (rnd(fr * 13 + i) - .5) * amt * 80 * (rnd(fr * 7 + i * 3) > .45 ? 1 : .1);
    ctx.save(); ctx.beginPath(); ctx.rect(-3000, a, 8000, b - a); ctx.clip(); ctx.translate(dx, 0); fn(); ctx.restore();
  }
}

function sliced(fn, cx, cy, ang, offs) {
  const nx = -Math.sin(ang), ny = Math.cos(ang), L = 3000, dx = Math.cos(ang) * L, dy = Math.sin(ang) * L;
  for (const side of [-1, 1]) {
    ctx.save(); ctx.beginPath();
    ctx.moveTo(cx - dx, cy - dy); ctx.lineTo(cx + dx, cy + dy);
    ctx.lineTo(cx + dx + nx * L * side, cy + dy + ny * L * side); ctx.lineTo(cx - dx + nx * L * side, cy - dy + ny * L * side);
    ctx.closePath(); ctx.clip();
    ctx.translate(Math.cos(ang) * offs * side * -.8 + nx * offs * side * .45, Math.sin(ang) * offs * side * -.8 + ny * offs * side * .45);
    fn(); ctx.restore();
  }
}

function hazardTape(y, rot, t, speed, col = C.red) {
  ctx.save(); ctx.translate(540, y); ctx.rotate(rot);
  ctx.fillStyle = '#0b0b0f'; ctx.fillRect(-900, -34, 1800, 68);
  ctx.beginPath(); ctx.rect(-900, -34, 1800, 68); ctx.clip();
  ctx.fillStyle = col; const sh = (t * speed) % 80;
  for (let x = -1000; x < 1000; x += 80) { ctx.beginPath(); ctx.moveTo(x + sh, 34); ctx.lineTo(x + sh + 40, 34); ctx.lineTo(x + sh + 80, -34); ctx.lineTo(x + sh + 40, -34); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}

// ---------- pre-built layers ----------
const grain = [], vignette = off(W, H), scan = off(W, H), flagC = off(760, 380), flagG = off(760, 380);
(function build() {
  for (let k = 0; k < 4; k++) {
    const g = off(360, 640), gx = g.getContext('2d'), im = gx.createImageData(360, 640);
    for (let i = 0; i < im.data.length; i += 4) { const v = rnd(i * .37 + k * 999) * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
    gx.putImageData(im, 0, 0); grain.push(g);
  }
  let x = vignette.getContext('2d'), g = x.createRadialGradient(540, 900, 380, 540, 960, 1250);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.78)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x = scan.getContext('2d'); x.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < H; y += 4) x.fillRect(0, y, W, 2);
  // Jalur Gemilang (flat), then a grey copy for the "weak" state
  x = flagC.getContext('2d'); const fw = 760, fh = 380, sh = fh / 14;
  for (let i = 0; i < 14; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#cc0001'; x.fillRect(0, i * sh, fw, sh + 1); }
  x.fillStyle = '#010066'; x.fillRect(0, 0, fw / 2, sh * 8);
  const cy = sh * 4, cxm = fw * .2;
  x.fillStyle = '#ffcc00'; x.beginPath(); x.arc(cxm, cy, sh * 3.2, 0, 7); x.fill();
  x.fillStyle = '#010066'; x.beginPath(); x.arc(cxm + sh * .9, cy, sh * 2.75, 0, 7); x.fill();
  x.fillStyle = '#ffcc00'; x.beginPath();
  const sx = fw * .33, R = sh * 2.6, r = R * .42;
  for (let i = 0; i < 28; i++) { const a = -Math.PI / 2 + i * Math.PI / 14, rr_ = i % 2 ? r : R; x.lineTo(sx + Math.cos(a) * rr_, cy + Math.sin(a) * rr_); }
  x.closePath(); x.fill();
  const xg = flagG.getContext('2d'); xg.filter = 'grayscale(1) brightness(.55)'; xg.drawImage(flagC, 0, 0);
})();

const CITY = []; (function () { let x = 30; let i = 0; while (x < 1050) { const w = 70 + rnd(i * 3.3) * 90; CITY.push({ x, w, h: 150 + rnd(i * 5.1) * 250, i }); x += w + 8; i++; } })();
const CROWD = [0, 1, 2].map(L => { const a = []; let x = -40 + L * 37, i = 0; while (x < 1120) { a.push({ x, s: (.95 + L * .3) * (.85 + rnd(L * 100 + i) * .3), dy: rnd(L * 50 + i * 2) * 50 }); x += (110 + L * 30) * (.8 + rnd(L * 70 + i) * .4); i++; } return a; });

// ---------- background ----------
function bg(t) {
  const k = clamp((t - 28.55) / .2);     // 0: danger act (dark red), 1: power act (navy + gold)
  ctx.fillStyle = C.ink; ctx.fillRect(0, 0, W, H);
  let pulse = 0; for (const h of HITS) { const d = t - h.t; if (d >= 0 && d < 1) pulse += Math.exp(-d * 4) * h.s * .35; }
  if (k < 1) {
    ctx.globalAlpha = 1 - k;
    let g = ctx.createRadialGradient(CX, 900 + Math.sin(t * .7) * 50, 0, CX, 900, 1200);
    g.addColorStop(0, `rgba(170,14,30,${.6 + .3 * Math.min(1, pulse)})`); g.addColorStop(.45, 'rgba(70,4,12,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    floor(t, 'rgba(255,42,61,', .22);
    ctx.globalAlpha = 1;
  }
  if (k > 0) {
    ctx.globalAlpha = k;
    let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0c1a42'); g.addColorStop(1, '#04060f');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    g = ctx.createRadialGradient(CX, 820, 0, CX, 820, 1100);
    g.addColorStop(0, `rgba(255,170,50,${.28 + .25 * Math.min(1, pulse)})`); g.addColorStop(.5, 'rgba(60,40,120,.18)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    rays(CX, 820, 18, 1500, t * .05, 'rgba(255,200,90,.10)', 1);
    floor(t, 'rgba(255,194,61,', .16);
    ctx.globalAlpha = 1;
  }
}

function floor(t, col, a) {
  const hy = 1300, vx = CX;
  ctx.save(); ctx.lineWidth = 2;
  for (let i = -12; i <= 12; i++) {
    ctx.strokeStyle = col + (a * (1 - Math.abs(i) / 14)) + ')';
    ctx.beginPath(); ctx.moveTo(vx, hy); ctx.lineTo(vx + i * 260, H + 40); ctx.stroke();
  }
  for (let j = 0; j < 10; j++) {
    const z = ((j + t * 1.2) % 10) / 10, y = hy + Math.pow(z, 2.2) * (H - hy + 60);
    ctx.strokeStyle = col + (a * z) + ')'; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  const g = ctx.createLinearGradient(0, hy - 40, 0, hy + 140);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.3, col + (a * 1.4) + ')'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, hy - 40, W, 180);
  ctx.restore();
}

function embers(t) {
  const k = clamp((t - 28.55) / .2), col = k < .5 ? '#ff5a4a' : '#ffd27a';
  ctx.save(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 12;
  for (let i = 0; i < 60; i++) {
    const sp = 50 + rnd(i * 3) * 140, y = H + 50 - ((t * sp + rnd(i) * (H + 100)) % (H + 100));
    const x = rnd(i * 7) * W + Math.sin(t * .8 + i) * 30, r = 1.5 + rnd(i * 11) * 4;
    ctx.globalAlpha = (.2 + .5 * rnd(i * 13)) * (.6 + .4 * Math.sin(t * 3 + i));
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  ctx.restore();
}

// ============================================================
// SCENES — times are the word starts from the voice-over
// ============================================================

// 1 · Hook: "Ini dipanggil RASUAH"
scene(0, 3.15, t => {
  let g = ctx.createRadialGradient(CX, 1180, 0, CX, 1180, 620);
  g.addColorStop(0, 'rgba(255,80,90,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const slam = 1.68;
  if (t < slam) {   // speed lines behind the cash
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 3;
    for (let i = 0; i < 12; i++) { const y = 1080 + rnd(i) * 200, x0 = lerp(CX - 420, CX, eOutCubic(clamp(t / 1.2))) - 150 - rnd(i * 3) * 300; ctx.beginPath(); ctx.moveTo(x0 - 260, y); ctx.lineTo(x0, y); ctx.stroke(); }
    ctx.restore();
  }
  for (let i = 0; i < 9; i++) {
    const fan = (i - 4) * .09;
    if (t < slam) {
      const p = eOutCubic(clamp(t / 1.2));
      bill(lerp(CX - 420, CX, p) + (i - 4) * 12, 1150 - (i - 4) * 4 + Math.sin(t * 2 + i) * 4, lerp(1.9, 1.45, p), fan * p - .3 * (1 - p));
    } else {
      const d = t - slam, ang = -Math.PI / 2 + (i - 4) * .34 + (rnd(i) - .5) * .3, v = 1400 + rnd(i * 5) * 900;
      bill(CX + (i - 4) * 12 + Math.cos(ang) * v * d, 1150 + Math.sin(ang) * v * d + 1300 * d * d, 1.45 + d * .5, fan + d * (rnd(i * 9) - .5) * 14);
    }
  }
  wline(t, 650, [M('INI', .7, 74, C.white, 'up', { w: 900 }), M('DIPANGGIL', 1.2, 74, C.white, 'up', { w: 900 })]);
  if (t > 1.55) {
    for (let k = 0; k < 8; k++) crack(CX, 900, k * Math.PI / 4 + .3, 560, 40 + k * 17, eOutExpo(clamp((t - 1.68) / .4)), { w: 5, a: .85 });
    const gl = t > 1.9 && glitchOn(t, 3, .86) ? .3 : 0;
    glitchBands(() => word(t, A('RASUAH', 1.6, 300, C.red, 'slam', { glow: C.red, glitch: true }), CX, 900), t, 760, 1040, gl);
    const hb = eOutExpo(prog(t, 1.75, .3));         // HUD brackets
    if (hb > 0) {
      ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.shadowColor = C.red; ctx.shadowBlur = 20; ctx.globalAlpha = hb;
      const bw = lerp(520, 440, hb), bh = lerp(240, 175, hb), L = 70;
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { ctx.beginPath(); ctx.moveTo(CX + sx * bw, 900 + sy * (bh - L)); ctx.lineTo(CX + sx * bw, 900 + sy * bh); ctx.lineTo(CX + sx * (bw - L), 900 + sy * bh); ctx.stroke(); }
      ctx.restore();
    }
    ctx.save(); ctx.translate(CX, 1150); popIn(t, 1.85, () => {
      const on = Math.floor(t * 4) % 2 === 0;
      const c = on ? C.red : '#ff8a95';
      glass(0, 0, 300, 82, 41, { stroke: rgba(C.red, .6) });
      ctx.fillStyle = c; ctx.font = '900 40px Montserrat'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('AMARAN', -62, 2);
      ctx.beginPath(); ctx.moveTo(-90, -20); ctx.lineTo(-66, 20); ctx.lineTo(-114, 20); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0b0b0f'; ctx.fillRect(-92, -7, 4, 15); ctx.fillRect(-92, 12, 4, 4);
    }); ctx.restore();
  }
});

// 2 · "Rasuah ialah pengkhianatan terhadap amanah"
scene(3.15, 6.95, t => {
  word(t, A('RASUAH', 3.22, 190, C.white, 'drop'), CX, 590);
  const pb = eOutExpo(prog(t, 3.5, .4)); ctx.fillStyle = C.red; ctx.shadowColor = C.red; ctx.shadowBlur = 20;
  ctx.fillRect(CX - 250 * pb, 690, 500 * pb, 12); ctx.shadowBlur = 0;
  word(t, M('IALAH', 4.06, 58, C.gold, 'pop', { w: 900 }), CX, 780);
  const it = A('PENGKHIANATAN', 4.9, 175, C.red, 'slam', { glow: C.red, glitch: true });
  const ds = t - 5.45;
  if (ds > 0) {
    const o = eOutExpo(clamp(ds / .25)) * 22;
    sliced(() => word(t, it, CX, 935), CX, 935, -.16, o);
    ctx.save(); ctx.translate(CX, 935); ctx.rotate(-.16); ctx.strokeStyle = '#fff'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 25;
    ctx.lineWidth = 6 * (1 - clamp(ds / .6)) + 1; ctx.globalAlpha = 1 - clamp(ds / 1.2) * .6;
    const L = 480 * eOutExpo(clamp(ds / .15)); ctx.beginPath(); ctx.moveTo(-L, 0); ctx.lineTo(L, 0); ctx.stroke(); ctx.restore();
  } else word(t, it, CX, 935);
  word(t, M('TERHADAP', 5.66, 56, C.white, 'up'), CX, 1090);
  if (t > 6.36) {
    ctx.save(); ctx.translate(CX, 1255);
    if (t > 6.75) ctx.translate(Math.sin(t * 90) * 6 * Math.exp(-(t - 6.75) * 8), 0);
    popIn(t, 6.36, () => {
      glass(0, 0, 580, 190, 40, { glow: C.gold, glowA: .8 });
      word(t, A('AMANAH', 6.48, 130, C.gold, 'pop', { glow: C.gold }), 0, 4);
      for (let k = 0; k < 3; k++) crack(-60 + k * 70, -95, 1.3 + k * .25, 230, 300 + k * 9, eOutExpo(prog(t, 6.75, .3)), { w: 4, col: '#fff' });
    });
    ctx.restore();
  }
});

// 3a · "perbuatan memberi atau menerima sesuatu"
scene(6.95, 9.8, t => {
  word(t, M('PERBUATAN', 7.02, 66, C.white, 'up', { w: 900 }), CX, 470);
  const bz = p => { const P0 = [270, 690], P1 = [CX, 470], P2 = [730, 690]; const q = 1 - p; return [q * q * P0[0] + 2 * q * p * P1[0] + p * p * P2[0], q * q * P0[1] + 2 * q * p * P1[1] + p * p * P2[1]]; };
  const pa = eOutCubic(prog(t, 7.45, .45));
  if (pa > 0) {
    ctx.save(); ctx.strokeStyle = 'rgba(255,194,61,.7)'; ctx.lineWidth = 5; ctx.setLineDash([16, 14]); ctx.lineDashOffset = -t * 60;
    ctx.beginPath(); for (let i = 0; i <= 40 * pa; i++) { const [x, y] = bz(i / 40); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
  }
  for (const [x, t0, lab, lt] of [[270, 7.1, 'MEMBERI', 7.92], [730, 7.3, 'MENERIMA', 8.74]]) {
    ctx.save(); ctx.translate(x, 830 + Math.sin(t * 2 + x) * 6);
    popIn(t, t0, () => {
      const act = t > lt;
      glass(0, 0, 250, 250, 125, { glow: act ? C.gold : null, stroke: act ? rgba(C.gold, .8) : null });
      person(0, 40, .95, act ? C.gold : '#e6e9f4', act ? C.gold : null);
    });
    ctx.restore();
    word(t, A(lab, lt, 96, C.gold, 'pop', { glow: C.gold, maxW: 400 }), x, 1030);
  }
  word(t, M('ATAU', 8.52, 48, C.white, 'pop', { w: 900 }), CX, 840);
  if (t > 7.6) {
    const p = eInOut(prog(t, 7.92, .9)), [x, y] = bz(p);
    const a = clamp((t - 7.6) / .15);
    ctx.save(); ctx.globalAlpha = a;
    for (let k = 1; k < 5 && p > 0 && p < 1; k++) { const [tx, ty] = bz(Math.max(0, p - k * .04)); ctx.globalAlpha = a * .18 * (5 - k) / 4; envelope(tx, ty, .8, 0); }
    ctx.globalAlpha = a; envelope(x, y - 20 + Math.sin(t * 5) * 4, .85 + .15 * Math.sin(Math.PI * p), Math.sin(p * Math.PI) * .25);
    ctx.restore();
  }
  word(t, A('SESUATU', 9.16, 100, C.white, 'pop'), CX, 1190);
  const chips = [['WANG', 9.3], ['HADIAH', 9.45], ['JAWATAN', 9.6]];
  let xs = [215, CX, 785];
  chips.forEach(([lab, t0], i) => { ctx.save(); ctx.translate(xs[i], 1330); popIn(t, t0, () => pill(0, 0, lab, C.gold, { z: 40 })); ctx.restore(); });
});

// 3b · "untuk kepentingan diri secara tidak jujur"
scene(9.8, 12.85, t => {
  word(t, M('UNTUK', 9.82, 62, C.white, 'up', { w: 900 }), CX, 640);
  word(t, A('KEPENTINGAN', 10.46, 180, C.gold, 'slam', { glow: C.gold }), CX, 800);
  word(t, A('DIRI', 11.12, 240, C.white, 'slam'), CX, 1000);
  word(t, M('SECARA', 11.46, 56, C.white, 'up'), CX, 1170);
  if (t > 11.9) {
    const d = t - 11.94, s = lerp(2.3, 1, eOutExpo(clamp((d + .04) / .14))), a = clamp((d + .05) / .06);
    const i1 = A('TIDAK', 11.94, 120, C.red, null), i2 = A('JUJUR', 12.38, 120, C.red, 'pop');
    const w1 = widthOf(i1), w2 = widthOf(i2), gap = 30, tot = w1 + w2 + gap;
    ctx.save(); ctx.translate(CX, 1340); ctx.rotate(-.07); ctx.scale(s, s); ctx.globalAlpha *= a;
    rr(-tot / 2 - 44, -88, tot + 88, 176, 18); ctx.lineWidth = 12; ctx.strokeStyle = C.red; ctx.shadowColor = C.red; ctx.shadowBlur = 30; ctx.stroke(); ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(255,42,61,.12)'; ctx.fill();
    T(i1, -tot / 2 + w1 / 2, 6, { scale: 1, alpha: 1 });
    word(t, i2, tot / 2 - w2 / 2, 6);
    ctx.globalCompositeOperation = 'destination-out';             // worn stamp ink
    for (let k = 0; k < 40; k++) { ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(-tot / 2 - 40 + rnd(k) * (tot + 80), -80 + rnd(k * 3) * 160, 4 + rnd(k * 5) * 14, 2 + rnd(k * 7) * 5); }
    ctx.restore();
  }
});

// 4 · "Rasuah bukan sekadar merosakkan kepercayaan rakyat"
scene(12.85, 16.6, t => {
  word(t, A('RASUAH', 13.08, 200, C.red, 'slam', { glow: C.red, glitch: true }), CX, 510);
  wline(t, 655, [M('BUKAN', 13.78, 58, C.white, 'up'), M('SEKADAR', 14.08, 58, C.white, 'up')]);
  word(t, A('MEROSAKKAN', 14.7, 145, C.white, 'slam', { glitch: true }), CX, 790);
  if (t > 14.85) {
    ctx.save(); ctx.translate(CX, 1100 + Math.sin(t * 2) * 6);
    popIn(t, 14.85, () => {
      glass(0, 0, 840, 360, 44);
      wline(t, -100, [A('KEPERCAYAAN', 15.38, 88, C.gold, 'pop', { maxW: 470 }), A('RAKYAT', 15.98, 88, C.white, 'pop')], { x: 0 });
      const lvl = lerp(1, .08, eInOut(prog(t, 15.2, 1.2)));
      rr(-370, -5, 740, 56, 28); ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fill();
      const col = lvl > .55 ? mix(C.red, C.green, (lvl - .55) / .45) : C.red;
      ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 25; rr(-370, -5, Math.max(56, 740 * lvl), 56, 28); ctx.fillStyle = col; ctx.fill(); ctx.restore();
      ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let k = 1; k < 10; k++) ctx.fillRect(-370 + k * 74, 58, 2, 14);
      if (t > 15.6) {
        const on = Math.floor(t * 5) % 2 === 0 ? 1 : .55; ctx.globalAlpha *= on * clamp((t - 15.6) / .1);
        ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(-370, 105); ctx.lineTo(-330, 105); ctx.lineTo(-350, 135); ctx.closePath(); ctx.fill();
        ctx.font = '900 40px Montserrat'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('MENURUN', -315, 120);
        ctx.globalAlpha = 1;
      }
      crack(-260, -180, 1.0, 380, 77, eOutExpo(prog(t, 16.1, .3)), { w: 4 });
      crack(240, -180, 2.0, 320, 91, eOutExpo(prog(t, 16.15, .3)), { w: 4 });
    });
    ctx.restore();
  }
});

// 5 · "tetapi ia juga menyebabkan ketidakadilan"
scene(16.6, 19.72, t => {
  wline(t, 420, [M('TETAPI', 16.8, 58, C.white, 'up'), M('IA', 17.4, 58, C.white, 'up'), M('JUGA', 17.66, 58, C.white, 'up')]);
  const app = eOutCubic(prog(t, 16.65, .45));
  let tilt = Math.sin(t * 2.2) * .04 * (1 - prog(t, 17.9, .3));
  if (t > 18.27) { const d = t - 18.27; tilt = -.36 * (1 - Math.exp(-6 * d) * Math.cos(15 * d)); }
  const px = CX, py = 640 + (1 - app) * 60;
  ctx.save(); ctx.globalAlpha = app; ctx.translate(px, py);
  ctx.fillStyle = '#d9dbe6'; ctx.shadowColor = 'rgba(255,255,255,.4)'; ctx.shadowBlur = 20;
  ctx.fillRect(-11, 0, 22, 420); rr(-130, 412, 260, 32, 14); ctx.fill();
  ctx.save(); ctx.rotate(tilt); rr(-300, -10, 600, 20, 10); ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, 26, 0, 7); ctx.fillStyle = C.gold; ctx.shadowColor = C.gold; ctx.fill(); ctx.shadowBlur = 0;
  for (const sd of [-1, 1]) {
    const hx = Math.cos(tilt) * 285 * sd, hy = Math.sin(tilt) * 285 * sd;
    ctx.strokeStyle = 'rgba(230,232,245,.85)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx - 95, hy + 210); ctx.moveTo(hx, hy); ctx.lineTo(hx + 95, hy + 210); ctx.stroke();
    if (sd < 0 && t > 17.95) {
      const d = t - 17.95, off = d < .32 ? lerp(-700, 0, eInCubic(d / .32)) : Math.sin((d - .32) * 25) * 10 * Math.exp(-(d - .32) * 8);
      moneyBag(hx, hy + 150 + off, 1);
    }
    ctx.beginPath(); ctx.ellipse(hx, hy + 210, 115, 30, 0, 0, Math.PI); ctx.fillStyle = sd < 0 && t > 18.27 ? C.red : '#c9ccd9'; ctx.fill();
    ctx.fillRect(hx - 115, hy + 206, 230, 6);
  }
  ctx.restore();
  word(t, M('MENYEBABKAN', 18.0, 58, C.white, 'up'), CX, 1260);
  word(t, A('KETIDAKADILAN', 18.62, 170, C.red, 'slam', { glow: C.red, glitch: true }), CX, 1410);
});

// 6 · "sekaligus ia dapat merosakkan masa depan negara"
scene(19.72, 23.02, t => {
  word(t, M('SEKALIGUS', 19.84, 66, C.gold, 'up', { w: 900 }), CX, 410);
  wline(t, 500, [M('IA', 20.4, 56, C.white, 'up'), M('DAPAT', 20.84, 56, C.white, 'up')]);
  word(t, A('MEROSAKKAN', 21.12, 150, C.red, 'slam', { glow: C.red, glitch: true }), CX, 640);
  const base = 1200, app = eOutCubic(prog(t, 19.75, .7)), sink = eOutCubic(prog(t, 21.17, .9));
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, base); ctx.clip();
  for (const b of CITY) {
    const h = b.h * app, dy = sink * (25 + rnd(b.i * 5) * 90), rot = sink * (rnd(b.i * 9) - .5) * .14;
    ctx.save(); ctx.translate(b.x + b.w / 2, base + dy); ctx.rotate(rot);
    const g = ctx.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, '#272c45'); g.addColorStop(1, '#10121f');
    ctx.fillStyle = g; ctx.fillRect(-b.w / 2, -h, b.w, h);
    ctx.fillStyle = sink > 0 ? mix('#272c45', C.red, sink * .5) : '#3a4166'; ctx.fillRect(-b.w / 2, -h, b.w, 4);
    const cols = Math.floor((b.w - 16) / 22), rows = Math.floor((h - 24) / 30);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const id = b.i * 1000 + r * 37 + c; if (rnd(id) < .35) continue;
      const dead = rnd(id * 3) < sink * 1.1; if (dead && !glitchOn(t, id, .97)) continue;
      ctx.fillStyle = sink > .1 ? 'rgba(255,80,80,.55)' : `rgba(255,214,120,${.55 + .35 * Math.sin(t * 2 + id)})`;
      ctx.fillRect(-b.w / 2 + 10 + c * 22, -h + 16 + r * 30, 12, 16);
    }
    ctx.restore();
  }
  ctx.restore();
  for (let k = 0; k < 6; k++) crack(110 + k * 160, base - 330 + rnd(k) * 80, Math.PI / 2 + (rnd(k * 2) - .5) * .6, 330, 500 + k * 13, eOutExpo(prog(t, 21.15 + k * .04, .35)), { w: 5 });
  ctx.save(); ctx.fillStyle = sink > 0 ? C.red : C.gold; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 25; ctx.fillRect(0, base, W, 5); ctx.restore();
  if (sink > 0) {                                     // debris
    ctx.save(); ctx.fillStyle = '#5a5f7a';
    for (let i = 0; i < 40; i++) { const d = t - 21.15, x = 60 + rnd(i * 4) * 900, y = base - 300 + rnd(i * 6) * 260 + d * d * 900 + d * (rnd(i) * 300 - 150), s = 4 + rnd(i * 8) * 12; ctx.globalAlpha = clamp(1 - d / 1.5); ctx.fillRect(x + d * (rnd(i * 9) - .5) * 300, y, s, s); }
    ctx.restore();
  }
  wline(t, 1320, [A('MASA', 21.84, 120, C.white, 'pop'), A('DEPAN', 22.14, 120, C.white, 'pop')]);
  word(t, A('NEGARA', 22.46, 140, C.gold, 'slam', { glow: C.gold }), CX, 1460);
});

// 7a · "Apabila rasuah berlaku"
scene(23.02, 24.97, t => {
  for (const [ph, x] of [[0, 120], [Math.PI, 960]]) {          // police beacons sweeping
    const a = t * 6 + ph; ctx.save(); ctx.translate(x, 300); ctx.rotate(a);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1500); g.addColorStop(0, 'rgba(255,42,61,.5)'); g.addColorStop(1, 'rgba(255,42,61,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1500, -.22, .22); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  const tp = eOutExpo(prog(t, 23.1, .4));
  ctx.save(); ctx.globalAlpha = tp;
  ctx.translate((1 - tp) * -1100, 0); hazardTape(590, -.08, t, 140); ctx.translate((1 - tp) * 2200, 0); hazardTape(1250, .07, t, -140);
  ctx.restore();
  word(t, M('APABILA', 23.18, 76, C.white, 'up', { w: 900 }), CX, 740);
  word(t, A('RASUAH', 23.58, 270, C.red, 'slam', { glow: C.red, glitch: true }), CX, 925);
  word(t, A('BERLAKU', 23.96, 140, C.white, 'right'), CX, 1110);
});

// 7b · "negara akan menjadi lemah"
scene(24.97, 26.57, t => {
  word(t, A('NEGARA', 25.02, 150, C.white, 'drop'), CX, 470);
  const weak = eOutCubic(prog(t, 25.9, .5)), app = eOutBack(prog(t, 25.0, .4));
  const fx = CX - 380, fy = 640, fw = 760, fh = 380;
  ctx.save(); ctx.globalAlpha = clamp(app);
  ctx.fillStyle = '#c8ccd8'; ctx.fillRect(fx - 16, fy - 20, 12, 470);
  const amp = lerp(16, 34, weak), sag = weak * 50;
  for (let x = 0; x < fw; x += 8) {
    const k = x / fw, y = Math.sin(x * .012 - t * 6) * amp * k + sag * k * k, sh = Math.cos(x * .012 - t * 6) * k;
    ctx.globalAlpha = clamp(app) * (1 - weak);
    ctx.drawImage(flagC, x, 0, 8, fh, fx + x, fy + y, 8.6, fh * (1 - .05 * weak * k));
    if (weak > 0) { ctx.globalAlpha = clamp(app) * weak; ctx.drawImage(flagG, x, 0, 8, fh, fx + x, fy + y, 8.6, fh * (1 - .05 * weak * k)); }
    ctx.globalAlpha = clamp(app) * Math.abs(sh) * .3; ctx.fillStyle = sh > 0 ? '#fff' : '#000'; ctx.fillRect(fx + x, fy + y, 8.6, fh);
  }
  ctx.restore();
  if (t > 25.92) {
    const p = eOutCubic(prog(t, 25.92, .4)), pts = [[120, 600], [320, 740], [420, 690], [620, 930], [880, 1030]];
    ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 16; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.shadowColor = C.red; ctx.shadowBlur = 30;
    let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); tot += l; }
    let rem = tot * p, last = pts[0], ang = 0; ctx.beginPath(); ctx.moveTo(...pts[0]);
    for (let i = 1; i < pts.length && rem > 0; i++) { const f = Math.min(1, rem / seg[i - 1]); last = [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; ang = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]); ctx.lineTo(...last); rem -= seg[i - 1]; }
    ctx.stroke(); ctx.translate(...last); ctx.rotate(ang); ctx.fillStyle = C.red;
    ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(-20, -32); ctx.lineTo(-20, 32); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  wline(t, 1120, [M('AKAN', 25.44, 56, C.white, 'up'), M('MENJADI', 25.64, 56, C.white, 'up')]);
  word(t, A('LEMAH', 25.88, 230, C.red, 'slam', { glow: C.red, glitch: true }), CX, 1300);
});

// 7c · "masa depan generasi akan turut terjejas"
scene(26.57, 28.62, t => {
  wline(t, 460, [A('MASA', 26.62, 120, C.white, 'pop'), A('DEPAN', 26.88, 120, C.white, 'pop')]);
  word(t, A('GENERASI', 27.18, 170, C.gold, 'slam', { glow: C.gold }), CX, 615);
  const cx = CX, cy = 945, R = 185;
  ctx.save(); ctx.translate(cx, cy); popIn(t, 26.6, () => {
    glass(0, 0, R * 2, R * 2, R, { glow: t > 28.38 ? C.red : C.gold, glowA: .8 });
    for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i * Math.PI / 6); ctx.fillStyle = i % 3 ? 'rgba(255,255,255,.5)' : C.gold; ctx.fillRect(-3, -R + 18, 6, i % 3 ? 18 : 30); ctx.restore(); }
    const sp = Math.pow(Math.max(0, t - 26.6), 2.2) * 5;
    ctx.lineCap = 'round';
    ctx.save(); ctx.rotate(sp * .25 + 1); ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -R * .5); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.rotate(sp * 2); ctx.strokeStyle = t > 28.38 ? C.red : C.gold; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, -R * .78); ctx.stroke(); ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, 12, 0, 7); ctx.fillStyle = '#fff'; ctx.fill();
    for (let k = 0; k < 4; k++) crack(0, 0, k * 1.6 + .4, R * 1.05, 700 + k * 11, eOutExpo(prog(t, 28.4, .25)), { w: 4 });
  }); ctx.restore();
  wline(t, 1215, [M('AKAN', 27.62, 56, C.white, 'up'), M('TURUT', 28.06, 56, C.white, 'up')]);
  word(t, A('TERJEJAS', 28.36, 180, C.red, 'slam', { glow: C.red, glitch: true }), CX, 1375);
  if (t > 28.5) { ctx.fillStyle = `rgba(0,0,0,${prog(t, 28.5, .1) * .6})`; ctx.fillRect(-100, -100, W + 200, H + 200); }
});

// 8 · "Sebagai rakyat, kita mempunyai kuasa untuk menghentikan rasuah"
function crowd(t, rise, glowCol) {
  CROWD.forEach((layer, L) => {
    const col = ['#1a2450', '#111836', '#080c1e'][L];
    for (const p of layer) {
      const y = 1920 + 260 - (rise * (330 + L * 80)) + p.dy + Math.sin(t * 2 + p.x) * 4;
      person(p.x, y - 60, p.s * 1.35, col, L === 2 ? null : null);
      if (L === 2 && glowCol) { ctx.save(); ctx.globalAlpha = .35; ctx.strokeStyle = glowCol; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(p.x, y - 60 - 58 * p.s * 1.35, 38 * p.s * 1.35, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.restore(); }
    }
  });
}
scene(28.62, 33.17, t => {
  rays(CX, 905, 24, 1300, t * .4, 'rgba(255,194,61,.35)', eOutExpo(prog(t, 31.05, .3)) * (1 - prog(t, 32.3, .5) * .6));
  crowd(t, eOutCubic(prog(t, 28.7, .9)), C.gold);
  word(t, M('SEBAGAI', 28.68, 60, C.gold, 'up', { w: 900 }), CX, 375);
  word(t, A('RAKYAT', 29.38, 210, C.white, 'slam'), CX, 560);
  wline(t, 720, [M('KITA', 30.22, 58, C.white, 'up'), M('MEMPUNYAI', 30.46, 58, C.white, 'up')]);
  for (let k = 0; k < 3; k++) ring(CX, 905, 120 + (t - 31.05 - k * .12) * 900, 8, C.gold, (1 - prog(t, 31.05 + k * .12, .6)) * (t > 31.05 + k * .12 ? 1 : 0));
  word(t, A('KUASA', 31.02, 260, C.gold, 'slam', { glow: C.gold, glowR: 60 }), CX, 900);
  wline(t, 1085, [M('UNTUK', 31.48, 54, C.white, 'up'), M('MENGHENTIKAN', 31.88, 54, C.white, 'up')]);
  word(t, A('RASUAH', 32.62, 110, C.white, 'pop'), CX, 1320);
  if (t > 32.66) { const d = t - 32.7; noSign(CX, 1320, 175, lerp(2.2, 1, eOutExpo(clamp((d + .05) / .14))), clamp((d + .05) / .06)); }
});

// 9 · "kerana perubahan bermula daripada diri kita sendiri"
scene(33.17, 36.88, t => {
  word(t, M('KERANA', 33.22, 62, C.white, 'up', { w: 900 }), CX, 420);
  word(t, A('PERUBAHAN', 33.92, 185, C.gold, 'slam', { glow: C.gold, sweep: d => (d - .3) / .7 }), CX, 570);
  word(t, A('BERMULA', 34.54, 120, C.white, 'up'), CX, 730);
  if (t > 34.54) for (let k = 0; k < 3; k++) { const ph = ((t - 34.54) * .8 + k / 3) % 1; ring(CX, 960, 150 + ph * 460, 6, C.gold, (1 - ph) * .7 * clamp((t - 34.54) * 3)); }
  ctx.save(); ctx.translate(CX, 960); popIn(t, 33.35, () => {
    glass(0, 0, 290, 290, 145, { glow: C.gold, glowA: .9 });
    person(0, 45, 1.1, C.gold, C.gold);
  }); ctx.restore();
  word(t, M('DARIPADA', 35.26, 56, C.white, 'up'), CX, 1200);
  wline(t, 1335, [A('DIRI', 35.68, 125, C.white, 'pop'), A('KITA', 36.08, 125, C.green, 'pop', { glow: C.green }), A('SENDIRI', 36.32, 125, C.white, 'pop')]);
});

// 10 · "dengan cara menolak rasuah, bersikap jujur, berintegriti dan melaporkan perbuatan rasuah"
const STEPS = [[37.6, 'TOLAK RASUAH', 'no', C.red], [38.84, 'BERSIKAP JUJUR', 'heart', C.green], [40.1, 'BERINTEGRITI', 'shield', C.gold], [41.52, 'LAPOR RASUAH', 'mega', C.cyan]];
scene(36.88, 43.14, t => {
  wline(t, 410, [M('DENGAN', 36.96, 62, C.gold, 'up', { w: 900 }), M('CARA', 37.36, 62, C.gold, 'up', { w: 900 })]);
  const done = STEPS.filter(s => t > s[0]).length;
  const pp = STEPS.reduce((a, s) => a + eOutExpo(prog(t, s[0], .4)), 0) / 4;
  const pa = eOutCubic(prog(t, 37.0, .3));
  ctx.save(); ctx.globalAlpha = pa;
  rr(CX - 380, 488, 760, 18, 9); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fill();
  ctx.shadowColor = C.green; ctx.shadowBlur = 20; rr(CX - 380, 488, Math.max(18, 760 * pp), 18, 9); ctx.fillStyle = C.green; ctx.fill(); ctx.shadowBlur = 0;
  ctx.font = '800 34px Montserrat'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.white; ctx.fillText(`${done}/4`, CX + 380, 450);
  ctx.restore();
  const allPulse = t > 42.54 ? Math.exp(-(t - 42.54) * 4) : 0;
  STEPS.forEach(([t0, lab, ic, col], i) => {
    const d = t - t0 + .05; if (d < 0) return;
    const y = 640 + i * 215 + Math.sin(t * 2 + i) * 5, x = CX + (1 - spr(d, 7, 16)) * 620;
    const active = i === done - 1 || allPulse > .05;
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha = clamp(d / .12); ctx.scale(1 + allPulse * .05, 1 + allPulse * .05);
    glass(0, 0, 820, 180, 40, { glow: active ? col : null, stroke: active ? rgba(col, .8) : null, glowA: .8 });
    ctx.beginPath(); ctx.arc(-320, 0, 60, 0, 7); ctx.fillStyle = rgba(col, .18); ctx.fill(); ctx.strokeStyle = rgba(col, .6); ctx.lineWidth = 3; ctx.stroke();
    icon(ic, -320, 0, col);
    T(A(lab, t0, 74, C.white, null, { align: 'left', maxW: 520 }), -235, 4, { scale: 1, alpha: 1 });
    const cp = eOutCubic(prog(t, t0 + .3, .25));
    ctx.beginPath(); ctx.arc(330, 0, 36, 0, 7); ctx.fillStyle = cp > 0 ? rgba(C.green, cp) : 'rgba(0,0,0,0)'; ctx.fill();
    ctx.strokeStyle = cp > 0 ? C.green : 'rgba(255,255,255,.35)'; ctx.lineWidth = 4; ctx.stroke();
    tick(330, 2, .5, cp, '#062016', 9);
    ctx.restore();
  });
});

// 11 · "Perubahan bermula dari kita"
scene(43.14, 45.45, t => {
  word(t, A('PERUBAHAN', 43.24, 175, C.white, 'left'), CX, 620);
  word(t, A('BERMULA', 43.76, 175, C.gold, 'right', { glow: C.gold }), CX, 800);
  word(t, M('DARI', 44.36, 72, C.white, 'up', { w: 900 }), CX, 955);
  rays(CX, 1190, 20, 1100, t * .6, 'rgba(34,227,154,.35)', eOutExpo(prog(t, 44.62, .3)));
  for (let k = 0; k < 4; k++) ring(CX, 1190, 140 + (t - 44.64 - k * .1) * 1000, 9, C.green, t > 44.64 + k * .1 ? 1 - prog(t, 44.64 + k * .1, .6) : 0);
  word(t, A('KITA', 44.58, 320, C.green, 'slam', { glow: C.green, glowR: 60 }), CX, 1190);
});

// 12 · "Bersama kita pertahankan integriti dan lindungi masa depan negara"
scene(45.45, 50.36, t => {
  crowd(t, .55 * eOutCubic(prog(t, 45.5, 1)), C.gold);
  wline(t, 400, [M('BERSAMA', 45.56, 62, C.white, 'up', { w: 900 }), M('KITA', 45.98, 62, C.green, 'up', { w: 900 })]);
  word(t, A('PERTAHANKAN', 46.5, 120, C.white, 'slam'), CX, 525);
  if (t > 48.45) for (let k = 0; k < 3; k++) { const ph = ((t - 48.45) * .9 + k / 3) % 1; ring(CX, 830, 220 + ph * 420, 6, C.green, (1 - ph) * .6); }
  const sp = shieldPath(.78), pd = eInOut(prog(t, 45.95, .65)), pf = eOutCubic(prog(t, 46.5, .4));
  ctx.save(); ctx.translate(CX, 830 + Math.sin(t * 2) * 6);
  if (pf > 0) { const g = ctx.createLinearGradient(0, -180, 0, 195); g.addColorStop(0, rgba(C.gold, pf)); g.addColorStop(1, rgba('#c7861a', pf)); ctx.fillStyle = g; ctx.shadowColor = C.gold; ctx.shadowBlur = 60 * pf; ctx.fill(sp); ctx.shadowBlur = 0; }
  ctx.strokeStyle = '#fff3c4'; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.setLineDash([1500 * pd, 1600]); if (pd > 0) ctx.stroke(sp); ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 4; if (pf > 0) { ctx.save(); ctx.scale(.85, .85); ctx.stroke(sp); ctx.restore(); }
  tick(0, 10, 2.2, eOutCubic(prog(t, 47.32, .35)), '#2a1a00', 26);
  ctx.restore();
  word(t, A('INTEGRITI', 47.32, 150, C.gold, 'slam', { glow: C.gold }), CX, 1120);
  wline(t, 1250, [M('DAN', 48.04, 58, C.white, 'up'), M('LINDUNGI', 48.4, 58, C.green, 'up', { w: 900 })]);
  wline(t, 1385, [A('MASA', 48.88, 105, C.white, 'pop'), A('DEPAN', 49.28, 105, C.white, 'pop'), A('NEGARA', 49.64, 105, C.gold, 'pop', { glow: C.gold })]);
});

// 13 · "Jauhi rasuah, tegakkan kebenaran"
scene(50.36, 53.62, t => {
  ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(-100, -100, W + 200, H + 200);
  const g = ctx.createRadialGradient(CX, 300, 0, CX, 900, 1000); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  rays(CX, 1290, 24, 1300, t * .5, 'rgba(255,194,61,.4)', eOutExpo(prog(t, 52.72, .3)));
  word(t, A('JAUHI', 50.56, 230, C.white, 'slam'), CX, 620);
  word(t, A('RASUAH', 51.08, 230, C.red, 'slam', { glow: C.red, glitch: true }), CX, 850);
  const sp = eOutExpo(prog(t, 51.38, .25));
  if (sp > 0) { ctx.save(); ctx.translate(CX, 855); ctx.rotate(-.07); ctx.fillStyle = '#fff'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 25; ctx.fillRect(-370, -11, 740 * sp, 22); ctx.restore(); }
  word(t, A('TEGAKKAN', 51.76, 190, C.gold, 'slam'), CX, 1070);
  word(t, A('KEBENARAN', 52.68, 220, C.gold, 'slam', { glow: C.gold, glowR: 60 }), CX, 1290);
  if (t > 52.75) { ctx.save(); ctx.fillStyle = C.gold; ctx.shadowColor = C.gold; ctx.shadowBlur = 14;
    for (let i = 0; i < 40; i++) { const d = t - 52.75, a = rnd(i) * 7, v = 400 + rnd(i * 3) * 900; ctx.globalAlpha = clamp(1 - d / 1); ctx.beginPath(); ctx.arc(CX + Math.cos(a) * v * d, 1290 + Math.sin(a) * v * d + 300 * d * d, 3 + rnd(i * 5) * 5, 0, 7); ctx.fill(); }
    ctx.restore(); }
});

// 14 · "Hah, sekarang korang dah tahu apa itu rasuah"
const CHAT = [[['Hah,', 54.3], ['sekarang', 55.04]], [['korang', 55.38], ['dah', 55.7], ['tahu', 55.88]], [['apa', 56.14], ['itu', 56.44], ['RASUAH.', 56.74]]];
scene(53.62, 99, t => {
  ctx.save(); ctx.translate(CX, 470); popIn(t, 53.7, () => {
    const w = pill(0, 0, '    1 MESEJ BAHARU', C.green, { z: 36, w: 900, tc: C.white });
    ctx.beginPath(); ctx.arc(-w / 2 + 50, 0, 12, 0, 7); ctx.fillStyle = C.green; ctx.shadowColor = C.green; ctx.shadowBlur = 15 + 10 * Math.sin(t * 8); ctx.fill();
  }); ctx.restore();
  ctx.save(); ctx.translate(CX, 800 + Math.sin(t * 2) * 6); popIn(t, 53.85, () => {
    glass(0, 0, 820, 400, 48, { glow: C.green, glowA: .5 });
    ctx.beginPath(); ctx.arc(-330, -120, 44, 0, 7); ctx.fillStyle = rgba(C.gold, .25); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(-330, -120, 44, 0, 7); ctx.clip(); person(-330, -98, .55, C.gold); ctx.restore();
    ctx.font = '800 30px Montserrat'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.grey; ctx.fillText('Kawan kau', -268, -120);
    if (t < 54.28) for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(-330 + k * 40, 10, 11, 0, 7); ctx.fillStyle = `rgba(255,255,255,${.35 + .6 * Math.max(0, Math.sin(t * 9 - k))})`; ctx.fill(); }
    CHAT.forEach((line, li) => {
      let x = -370; const y = -30 + li * 90;
      line.forEach(([w, t0]) => {
        const big = w === 'RASUAH.';
        const it = big ? A(w, t0, 92, C.red, 'pop', { align: 'left', glow: C.red }) : M(w, t0, 58, C.white, 'pop', { align: 'left' });
        const wd = widthOf(it); word(t, it, x, y + (big ? 4 : 0)); x += wd + 20;
      });
    });
  }); ctx.restore();
  ctx.save(); ctx.translate(CX, 1130); popIn(t, 56.95, () => pill(0, 0, '#TOLAKRASUAH', C.gold, { z: 64, w: 900, h: 120, pad: 90 })); ctx.restore();
  [['KONGSI', -180, 57.15, C.cyan], ['SIMPAN', 180, 57.3, C.green]].forEach(([lab, dx, t0, col]) => {
    ctx.save(); ctx.translate(CX + dx, 1290); popIn(t, t0, () => pill(0, 0, lab, col, { z: 40, w: 900 })); ctx.restore();
  });
});

// ---------- frame ----------
function draw(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
  bg(t);
  const cam = camera(t);
  ctx.save();
  ctx.translate(W / 2, H / 2); ctx.scale(cam.zoom, cam.zoom); ctx.rotate(cam.rot); ctx.translate(-W / 2 + cam.sx, -H / 2 + cam.sy);
  embers(t);
  for (const s of SCENES) {
    if (t < s.a || t >= s.b) continue;
    const din = t - s.a, dout = s.b - t;
    let sc = 1, al = 1;
    if (din < .2 && s.a > 0) { sc *= lerp(1.18, 1, eOutExpo(din / .2)); al *= clamp(din / .07); }
    if (dout < .1) { const p = 1 - dout / .1; sc *= lerp(1, .86, eInOut(p)); al *= 1 - p; }
    ctx.save(); ctx.globalAlpha = al; ctx.translate(CX, 960); ctx.scale(sc, sc); ctx.translate(-CX, -960);
    s.f(t);
    ctx.restore();
  }
  ctx.restore();
  // whip streaks on every cut
  for (const s of SCENES) {
    const d = t - s.a; if (s.a === 0 || d < -.07 || d > .12) continue;
    const a = 1 - Math.abs(d - .02) / .1; if (a <= 0) continue;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 16; i++) { const y = rnd(i + s.a * 10) * H, l = 300 + rnd(i * 3 + s.a) * 700, x = (d + .07) / .19 * (W + l) - l; ctx.fillStyle = `rgba(255,255,255,${.25 * a})`; ctx.fillRect(x, y, l, 2 + rnd(i * 5) * 6); }
    ctx.restore();
  }
  for (const h of HITS) {
    const d = t - h.t; if (!h.fa || d < 0 || d > .4) continue;
    ctx.fillStyle = rgba(h.c, h.fa * Math.exp(-d * 14)); ctx.fillRect(0, 0, W, H);
  }
  if (t < 28.6) { ctx.globalAlpha = .55; ctx.drawImage(scan, 0, 0); ctx.globalAlpha = 1; }
  ctx.drawImage(vignette, 0, 0);
  ctx.globalAlpha = .07; ctx.globalCompositeOperation = 'overlay'; ctx.drawImage(grain[frameNo(t) % 4], 0, 0, W, H);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
}

// ---------- boot ----------
window.FPS = FPS; window.DUR = DUR; window.draw = draw;
const faces = [
  new FontFace('Anton', 'url(fonts/anton.woff2)', { weight: '400' }),
  new FontFace('Montserrat', 'url(fonts/montserrat-800.woff2)', { weight: '800' }),
  new FontFace('Montserrat', 'url(fonts/montserrat-900.woff2)', { weight: '900' })
];
window.READY = Promise.all(faces.map(f => f.load().then(ff => document.fonts.add(ff)))).then(() => {
  const q = new URLSearchParams(location.search);
  if (q.has('t')) { draw(parseFloat(q.get('t'))); return; }
  if (q.has('render')) return;
  const audio = new Audio('audio/source.mp4'); let t0 = null;
  cv.addEventListener('click', () => { audio.currentTime = 0; audio.play(); t0 = performance.now(); });
  const loop = now => { const t = t0 == null ? 0 : (audio.currentTime || (now - t0) / 1000); draw(Math.min(t, DUR)); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
});
