(() => {
// الرحيل (al-Irshad 2:158; al-Kafi 1:472, Abu Basir from al-Sadiq). Dhu al-Hijja 114, Medina. His death is not drawn on
// him: he is never drawn in this scene (no figure, no body, no bier, no shroud). Symbols only: his house and its door,
// the lamp on its stand (the cover's lamp, siraj.js), his empty mat, his Friday burd folded with his turban wound on it
// (the will, al-Kafi 1:307: drawn, not quoted), and his son al-Sadiq (Holy.draw, who 'sadiq'), who keeps the lamp and
// takes up the burd and the turban. No vessel near the mat (poison is not drawn); no moon (no day of the month).
// Two sets, each a pinhole camera in metres (x across, y up, z away), the faceless figures from S.siraj.F:
//  A (outside): a lane of Medina at dusk, then at night; his house front, its door, its lit window; the town's roofs,
//    palms and a lamplit minaret of the Prophet's mosque under a painted sky, the dark ridge of the harrah beyond.
//  B (inside): a room lit by the one lamp: the reed mat, his empty place with the burd and turban, a niche of codices,
//    al-Sadiq seated by the lamp; a doorway on the left to the dark courtyard, a curtained door at the back.
//   -.05–.3 A: dusk over the town, the camera comes down into the lane to his door; three men go in     .285–.33 into B
//   .33–.46 B: the lamp, the empty mat, al-Sadiq by the lamp     .46–.56 the flame sinks low and rises again
//   .56–.6 al-Sadiq rises     .6–.68 he goes to the mat     .68–.72 he takes up the burd and the turban
//   .72–.82 he carries them through the curtained door     .8–.85 back to A, night     .85– men at the door, the camera rises
// Invented (art): the hour (dusk into night) and the season's clear sky, the house, the lane and every neighbour, the
// minaret's place, the three visitors and the eleven men at the door at night (four with hand lamps), the room, its
// mats, cushion, niche and codices, the colours and stripes of the burd, the flame's sinking and rising, the curtain,
// smoke, dust and every light in the town's windows.
const R = rng(1147);
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const mulc = (a, l) => [a[0] * l[0] / 255, a[1] * l[1] / 255, a[2] * l[2] / 255];
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
const keyAt = (K, p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; const A = K[i - 1], B = K[i], k = smooth(c01((p - A[0]) / (B[0] - A[0]))); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * k); };
const bell = (p, a, b) => Math.sin(Math.PI * c01((p - a) / (b - a)));

// ---------- shared with turba.js (S.wafat.H) ----------
// A pinhole camera: pj(x, y, z) sets X, Y (CSS px) and S (px per metre at that depth); poly(g, pts) makes the path of a
// 3D polygon clipped at the near plane.
function Cam() {
  const C = { CX: 0, CY: 0, F: 1, EX: 0, EY: 0, EZ: 0, X: 0, Y: 0, S: 0, NEAR: .15 };
  C.pj = (x, y, z) => { const zc = z - C.EZ; if (zc < C.NEAR) return false; C.S = C.F / zc; C.X = C.CX + (x - C.EX) * C.S; C.Y = C.CY + (C.EY - y) * C.S; return true; };
  C.poly = (g, P) => {
    const out = [];
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], za = a[2] - C.EZ - C.NEAR, zb = b[2] - C.EZ - C.NEAR;
      if (za >= 0) out.push(a);
      if ((za >= 0) !== (zb >= 0)) { const k = za / (za - zb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]); }
    }
    if (out.length < 3) return false;
    g.beginPath();
    out.forEach((v, i) => { const s = C.F / (v[2] - C.EZ), X = C.CX + (v[0] - C.EX) * s, Y = C.CY + (C.EY - v[1]) * s; i ? g.lineTo(X, Y) : g.moveTo(X, Y); });
    g.closePath(); return true;
  };
  // aim: the point (tx, tz) on the ground shows at screen x = xt * W
  C.aim = (tx, tz, xt, W) => { C.EX = tx - (xt * W - C.CX) * (tz - C.EZ) / C.F; };
  return C;
}
// A sky painted once per size into a canvas whose bottom row is the horizon: stops [[0 top .. 1 horizon, rgb]], a warm
// glow low at gx (0..1 of the width), streaks of cloud lit from below by the glow's colour.
function paintSky(W, Hh, d, o) {
  const SH = Math.ceil(Hh * 1.15), c = mk(Math.ceil(W * d), Math.ceil(SH * d)), q = c.getContext('2d'); q.scale(d, d);
  let gr = q.createLinearGradient(0, 0, 0, SH);
  o.stops.forEach(([k, col]) => gr.addColorStop(k, rgb(col)));
  q.fillStyle = gr; q.fillRect(0, 0, W, SH);
  if (o.glow) {
    const [gx, col, a, rr] = o.glow;
    q.save(); q.translate(gx * W, SH); q.scale(1, .42);
    gr = q.createRadialGradient(0, 0, 0, 0, 0, W * rr); gr.addColorStop(0, rgb(col, a)); gr.addColorStop(.35, rgb(col, a * .45)); gr.addColorStop(1, rgb(col, 0));
    q.fillStyle = gr; q.fillRect(-W * rr, -W * rr, W * rr * 2, W * rr * 2); q.restore();
  }
  const r2 = rng(o.seed || 7);
  for (let i = 0; i < (o.clouds || 0); i++) { // long thin streaks, darker above, lit along the underside
    const cx = r2() * W * 1.2 - W * .1, cy = SH * (.45 + r2() * .48), rx = W * (.1 + r2() * .22), ry = SH * (.006 + r2() * .012);
    const near = o.glow ? Math.exp(-Math.abs(cx / W - o.glow[0]) * 2.2) : 0;
    q.save(); q.translate(cx, cy); q.scale(rx, ry);
    gr = q.createRadialGradient(0, -.2, 0, 0, 0, 1); gr.addColorStop(0, rgb(o.cloud, .5 + r2() * .3)); gr.addColorStop(1, rgb(o.cloud, 0));
    q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.fill();
    if (o.lit) { gr = q.createRadialGradient(0, .55, 0, 0, .55, .8); gr.addColorStop(0, rgb(o.lit, (.35 + .5 * near) * (.6 + r2() * .4))); gr.addColorStop(1, rgb(o.lit, 0)); q.fillStyle = gr; q.beginPath(); q.arc(0, .4, .8, 0, TAU); q.fill(); }
    q.restore();
  }
  if (o.band) { // the faint band of the Milky Way
    q.save(); q.translate(W * .6, SH * .35); q.rotate(-.5);
    for (let i = 0; i < 1500; i++) { const u = (r2() - .5) * W * 1.4, v = (r2() + r2() + r2() - 1.5) * SH * .08; q.fillStyle = `rgba(214,220,250,${(.04 + r2() * o.band).toFixed(3)})`; q.fillRect(u, v, .8, .8); }
    gr = q.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, 'rgba(140,150,200,.08)'); gr.addColorStop(1, 'rgba(140,150,200,0)');
    q.scale(W * .7, SH * .1); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.fill(); q.restore();
  }
  return c;
}
// draw a cached sky with its horizon at CY; above its top, its top colour
function drawSky(g, c, W, CY, top, a = 1) {
  if (a <= 0) return;
  const sh = c.height / (c.width / W);
  g.globalAlpha = a;
  if (CY - sh > 0) { g.fillStyle = rgb(top); g.fillRect(0, 0, W, CY - sh + 1); }
  g.drawImage(c, 0, CY - sh, W, sh);
  g.globalAlpha = 1;
}
const STARS = Array.from({ length: 240 }, () => [R(), R() ** 1.6, .4 + R() * 1.1, .2 + R() * .65, R() * TAU, .5 + R() * 1.6]);
function stars(g, W, CY, t, a) {
  if (a <= 0) return;
  for (const [sx, sy, sr, sa, sp, sw] of STARS) { const y = CY * (1 - (1 - sy) * .96); if (y > CY - 4) continue; g.fillStyle = `rgba(232,234,250,${(a * sa * (.65 + .35 * Math.sin(t * sw + sp)) * (1 - .55 * sy)).toFixed(3)})`; g.fillRect(sx * W, CY * sy * .95, sr, sr); }
}
// an axis-aligned box (a house, a wall, a bench): only the faces turned to the eye. col(face) gives the fill;
// faces 'F' (z0, toward the viewer), 'B' (z1), 'W' (x0), 'E' (x1), 'T' (top)
function box(g, C, o, col) {
  const y0 = o.y0 || 0, { x0, x1, z0, z1, h } = o;
  if (C.EX < x0 && C.poly(g, [[x0, y0, z0], [x0, y0, z1], [x0, h, z1], [x0, h, z0]])) { g.fillStyle = col('W'); g.fill(); }
  if (C.EX > x1 && C.poly(g, [[x1, y0, z0], [x1, h, z0], [x1, h, z1], [x1, y0, z1]])) { g.fillStyle = col('E'); g.fill(); }
  if (C.EZ > z1 && C.poly(g, [[x0, y0, z1], [x1, y0, z1], [x1, h, z1], [x0, h, z1]])) { g.fillStyle = col('B'); g.fill(); }
  if (C.EY > h && C.poly(g, [[x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]])) { g.fillStyle = col('T'); g.fill(); }
  if (C.EY < y0 && C.poly(g, [[x0, y0, z0], [x0, y0, z1], [x1, y0, z1], [x1, y0, z0]])) { g.fillStyle = col('U'); g.fill(); }
  if (C.EZ < z0 && C.poly(g, [[x0, y0, z0], [x1, y0, z0], [x1, h, z0], [x0, h, z0]])) { g.fillStyle = col('F'); g.fill(); return true; }
  return false;
}
// the lamp on its stand, as on the cover (siraj.js), at ground point (x, y), s px per metre; lf 0..1 the flame
function lampStand(g, x, y, s, lf, t) {
  g.lineCap = 'round';
  g.strokeStyle = '#2a1e16'; g.lineWidth = Math.max(1, .035 * s);
  g.beginPath(); g.moveTo(x - .16 * s, y); g.lineTo(x, y - .58 * s); g.lineTo(x + .16 * s, y); g.moveTo(x, y + .02 * s); g.lineTo(x, y - .58 * s); g.stroke();
  g.lineWidth = Math.max(1, .045 * s); g.beginPath(); g.moveTo(x, y - .56 * s); g.lineTo(x, y - .66 * s); g.stroke();
  let q = g.createLinearGradient(x - .14 * s, 0, x + .14 * s, 0); q.addColorStop(0, '#4a3018'); q.addColorStop(.6, '#8a5a2c'); q.addColorStop(1, '#3a2614');
  g.fillStyle = q; g.beginPath(); g.ellipse(x, y - .69 * s, .14 * s, .045 * s, 0, 0, Math.PI); g.lineTo(x - .14 * s, y - .69 * s); g.fill(); // the clay lamp's bowl
  g.beginPath(); g.moveTo(x + .1 * s, y - .7 * s); g.quadraticCurveTo(x + .2 * s, y - .72 * s, x + .22 * s, y - .74 * s); g.lineTo(x + .17 * s, y - .69 * s); g.fill(); // its spout
  g.fillStyle = '#2c1c10'; g.beginPath(); g.ellipse(x, y - .7 * s, .12 * s, .025 * s, 0, 0, TAU); g.fill();
  if (lf <= 0) return [x + .21 * s, y - .76 * s];
  const fx = x + .21 * s, fy = y - .755 * s, fh = (.05 + .12 * lf) * s * (.92 + .08 * Math.sin(t * 9.1) * Math.sin(t * 5.3)), fw = (.018 + .026 * lf) * s, sway = Math.sin(t * 3.1) * fw * .3;
  q = g.createRadialGradient(fx, fy - fh * .3, 0, fx, fy - fh * .3, fh);
  q.addColorStop(0, `rgba(255,250,226,${lf})`); q.addColorStop(.35, `rgba(255,214,140,${lf})`); q.addColorStop(1, 'rgba(255,140,60,0)');
  g.fillStyle = q; g.beginPath(); g.moveTo(fx - fw, fy); g.quadraticCurveTo(fx - fw * 1.1, fy - fh * .5, fx + sway, fy - fh); g.quadraticCurveTo(fx + fw * 1.1, fy - fh * .5, fx + fw, fy); g.quadraticCurveTo(fx, fy + fw * .8, fx - fw, fy); g.fill();
  g.fillStyle = `rgba(120,160,255,${(.5 * (1 - lf * .6)).toFixed(3)})`; g.beginPath(); g.ellipse(fx, fy - fw * .2, fw * .55, fw * .4, 0, 0, TAU); g.fill(); // the blue root of the flame
  return [fx, fy - fh * .4];
}
// the burd folded, its stripes along the fold, and the turban wound on it; P(x, y, z) projects local metres to [X, Y]
// (x across, y up, z back; the stack's front-bottom centre at the origin). L: light 0..1; side: the lamp's side ±1
const BW = .46, BD = .34, BH = .1;
function burd(g, P, L, side) {
  const lit = (c, k = 1) => rgb(mixc(mulc(c, [40, 42, 70]), mulc(c, [255, 214, 170]), Math.min(1, L * k)));
  const pts = (a) => { g.beginPath(); a.forEach(([x, y, z], i) => { const [X, Y] = P(x, y, z); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); };
  const x0 = -BW / 2, x1 = BW / 2;
  pts([[x0, 0, 0], [x1, 0, 0], [x1, BH, 0], [x0, BH, 0]]); g.fillStyle = lit([196, 176, 140], .85); g.fill(); // the folded edge toward us
  pts([[side > 0 ? x1 : x0, 0, 0], [side > 0 ? x1 : x0, 0, BD], [side > 0 ? x1 : x0, BH, BD], [side > 0 ? x1 : x0, BH, 0]]); g.fillStyle = lit([200, 180, 146], 1.1); g.fill();
  g.strokeStyle = lit([120, 96, 70], .7); g.lineWidth = 1; // the folds, layer on layer
  for (let k = 1; k < 4; k++) { const y = BH * k / 4, [a, b] = P(x0, y, 0), [c, d] = P(x1, y, 0); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  pts([[x0, BH, 0], [x1, BH, 0], [x1, BH, BD], [x0, BH, BD]]); g.fillStyle = lit([214, 196, 160]); g.fill(); // the top
  const ST = [[.08, [128, 42, 36]], [.15, [44, 50, 96]], [.21, [128, 42, 36]], [.62, [128, 42, 36]], [.68, [44, 50, 96]], [.75, [70, 52, 40]], [.82, [128, 42, 36]]];
  for (const [u, c] of ST) { // the stripes of the Yemeni cloth, across the top and down the folded edge
    const xa = mix(x0, x1, u), xb = xa + BW * .035;
    pts([[xa, BH, 0], [xb, BH, 0], [xb, BH, BD], [xa, BH, BD]]); g.fillStyle = lit(c); g.fill();
    pts([[xa, 0, 0], [xb, 0, 0], [xb, BH, 0], [xa, BH, 0]]); g.fillStyle = lit(c, .85); g.fill();
  }
  // the turban, wound: a low coil of white cloth on the middle of the burd
  const [cx, cy] = P(0, BH, BD * .5), [ex] = P(.14, BH, BD * .5), [, ty] = P(0, BH + .085, BD * .5), [, by] = P(0, BH, BD * .2), rx = Math.abs(ex - cx), ry = Math.max(rx * .22, Math.abs(by - cy));
  for (let k = 0; k < 4; k++) {
    const y = cy - (cy - ty) * k / 4, s = 1 - k * .1;
    g.fillStyle = lit(k % 2 ? [226, 220, 204] : [238, 233, 220], 1.05); g.beginPath(); g.ellipse(cx, y, rx * s, ry * s, 0, 0, TAU); g.fill();
    g.strokeStyle = lit([150, 140, 120], .8); g.lineWidth = Math.max(.6, rx * .04); g.beginPath(); g.ellipse(cx, y, rx * s, ry * s, -.08 * side, .1, Math.PI - .1); g.stroke();
  }
  g.fillStyle = lit([200, 192, 174], .9); g.beginPath(); g.ellipse(cx, ty, rx * .45, ry * .45, 0, 0, TAU); g.fill();
}
const H = { Cam, paintSky, drawSky, stars, box, lampStand, rgb, mixc, mulc, mk, keyAt, bell };

// ---------- A: the lane ----------
const DOOR = [-1.75, -.6], DH = 2.2, HOME = { x0: -4.2, x1: 3.8, z0: 0, z1: 9, h: 5.6 };
const WIN = [1.15, 1.95, 3.45, 4.2];
const MUD = [192, 160, 124];
const BOXES = [];
const add = (x0, x1, z0, z1, h, o = {}) => BOXES.push({ x0, x1, z0, z1, h, col: o.col || mixc(MUD, [168, 136, 106], R()), door: o.door ?? (R() < .55 ? x0 + .6 + R() * Math.max(.1, x1 - x0 - 2) : null), lit: R(), wx: .2 + R() * .6, beams: R() < .7, merl: R() < .4 });
// the far side of the lane, his house among them
for (let x = -46; x < -4.2;) { const w = 3.5 + R() * 5, x1 = Math.min(-4.2, x + w); add(x, x1, 0, 7 + R() * 5, 4.2 + R() * 2.4); x = x1; }
for (let x = 3.8; x < 48;) { const w = 3.5 + R() * 5; add(x, x + w, 0, 7 + R() * 5, 4.2 + R() * 2.4); x += w; }
// the near side, framing the little square before his door
for (let x = -48; x < -8.5;) { const w = 4 + R() * 5, x1 = Math.min(-8.5, x + w); add(x, x1, -17, -7.2, 4.4 + R() * 1.6); x = x1; }
for (let x = 9.5; x < 48;) { const w = 4 + R() * 5; add(x, x + w, -17, -7.2, 4.4 + R() * 1.6); x += w; }
// the town beyond: blocks of houses back to the gardens
for (let i = 0; i < 240; i++) {
  const z = 13 + R() ** 1.15 * 230, x = (R() * 2 - 1) * (50 + z * .9), w = 5 + R() * 9, dd = 5 + R() * 8;
  if (BOXES.some((o) => x < o.x1 + .5 && x + w > o.x0 - .5 && z < o.z1 + .5 && z + dd > o.z0 - .5)) continue;
  add(x, x + w, z, z + dd, 3.6 + R() * 3.4);
}
for (let i = 0; i < 70; i++) { const z = -60 - R() * 80, x = (R() * 2 - 1) * 110, w = 6 + R() * 8; add(x, x + w, z, z + 6 + R() * 6, 3.6 + R() * 2.4); } // behind the near side, seen from above at first
const PALMS = [];
for (let i = 0; i < 120; i++) { const z = 30 + R() ** 1.25 * 520; PALMS.push([(R() * 2 - 1) * (40 + z * 1.1), z, 11 + R() * 8, (R() * 3) | 0]); }
for (let i = 0; i < 14; i++) PALMS.push([(R() < .5 ? -1 : 1) * (14 + R() * 40), 12 + R() * 30, 10 + R() * 5, (R() * 3) | 0]);
PALMS.sort((a, b) => b[1] - a[1]);
const MIN = [-58, 230]; // a minaret of the Prophet's mosque, far off
const SMOKE = Array.from({ length: 7 }, () => [(R() * 2 - 1) * 60, 18 + R() * 90, R() * TAU]);
const MARKS = Array.from({ length: 260 }, () => [-14 + R() * 26, -7 + R() * 6.8, R(), R()]);
const VIS = [[-15, -3.2, .02, .17, 0], [-17.5, -2.6, .05, .2, 1], [12, -2.8, .09, .245, 0]]; // three men come to the door: x0, z0, p0, p1, hand lamp
const MEN = [[-4.2, -2.4, 1, 1], [-3.4, -3.3, 1, 0], [-5.4, -3.6, 1, 0], [.6, -2.1, -1, 1], [1.5, -3.0, -1, 0], [2.6, -2.5, -1, 0], [-2.6, -4.4, 1, 0], [4.2, -4.0, -1, 1], [-6.6, -2.2, 1, 0], [3.4, -4.8, -1, 0], [-.4, -4.6, 1, 1]]; // at night: x, z, dir, hand lamp

function drawA(g, W, Hh, p, t, st, night, wide) {
  const C = st.CA, Fk = S.siraj.F, dk = night ? .82 + .18 * seg(p, .82, 1.02) : .12 + .3 * smooth(seg(p, -.05, .3));
  // ----- camera: from over the roofs down into the lane, to the door (dusk); out of the lane and up again (night) -----
  const K = night ? [[.8, 1.7, -3.6, .5], [.88, 2.4, -7.5, .47], [.96, 6.5, -17, .36], [1.06, 10.5, -28, .3]]
    : [[-.06, 19, -50, .26], [.08, 13.5, -33, .3], [.18, 6.2, -14, .4], [.25, 2.3, -6, .47], [.31, 1.65, -2.6, .5]];
  const [ey, ez, cyf] = keyAt(K, p);
  C.CX = W / 2; C.CY = Hh * (wide ? cyf : cyf + .14); C.F = wide ? Math.min(Hh * 1.12, W * .82) : Math.min(Hh * .95, W * 1.5);
  C.EY = ey; C.EZ = ez; C.aim(-1.2, 0, wide ? .36 : .5, W);
  const { pj, poly } = C;
  const CY = C.CY;
  // ----- light: the afterglow in the west (left), going; then night -----
  const amb = (n) => mixc({ F: [104, 100, 136], W: [226, 160, 124], E: [58, 56, 88], T: [146, 136, 168], B: [70, 66, 98], U: [40, 40, 60] }[n], { F: [34, 38, 64], W: [42, 44, 72], E: [24, 26, 46], T: [52, 56, 90], B: [28, 30, 52], U: [16, 16, 30] }[n], dk);
  const haze = mixc([156, 116, 124], [26, 28, 54], dk), fogOf = (z) => Math.min(.9, 1 - Math.exp(-Math.max(0, z - C.EZ) / mix(260, 170, dk)));
  // ----- the sky -----
  if (!st.skyD || st.skyKey !== `${W}x${Hh}`) {
    st.skyKey = `${W}x${Hh}`; const d = st.cv.width / W;
    st.skyD = paintSky(W, Hh, d, { stops: [[0, [16, 20, 48]], [.36, [36, 38, 82]], [.62, [96, 72, 112]], [.8, [182, 112, 100]], [.93, [228, 154, 106]], [1, [242, 190, 132]]], glow: [.22, [255, 196, 130], .7, .75], clouds: 9, cloud: [70, 56, 92], lit: [255, 168, 120], seed: 11 });
    st.skyN = paintSky(W, Hh, d, { stops: [[0, [3, 4, 12]], [.5, [8, 11, 30]], [.86, [16, 20, 46]], [1, [30, 30, 60]]], glow: [.2, [120, 70, 70], .25, .5], clouds: 4, cloud: [20, 22, 44], seed: 12, band: .16 });
  }
  drawSky(g, st.skyD, W, CY, [16, 20, 48], 1);
  drawSky(g, st.skyN, W, CY, [3, 4, 12], smooth(c01((dk - .1) / .8)));
  stars(g, W, CY, t, smooth(c01((dk - .2) / .7)));
  // ----- the harrah, a long dark ridge beyond the town -----
  for (const [z, amp, base, col, sd] of [[5200, 150, 60, [76, 62, 90], 1], [2600, 60, 10, [58, 48, 72], 2.3]]) {
    const c = mixc(mixc(col, [20, 20, 40], dk), haze, .45 - dk * .2);
    g.fillStyle = rgb(c); g.beginPath(); g.moveTo(0, CY + 2);
    for (let X = 0; X <= W + 8; X += 8) { const wx = C.EX + (X - C.CX) / C.F * z, h = base + amp * (.5 + .3 * Math.sin(wx * .0007 + sd) + .15 * Math.sin(wx * .0031 + sd * 2) + .05 * Math.sin(wx * .013)); g.lineTo(X, CY + C.F / z * (C.EY - h)); }
    g.lineTo(W, CY + 2); g.closePath(); g.fill();
  }
  st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
  // ----- the ground under everything, then the town far to near -----
  let q = g.createLinearGradient(0, CY, 0, Hh);
  q.addColorStop(0, rgb(mixc(haze, [60, 50, 60], .2))); q.addColorStop(.25, rgb(mixc(mulc([150, 120, 92], amb('T')), haze, .3))); q.addColorStop(1, rgb(mulc([150, 120, 92], amb('T'))));
  g.fillStyle = q; g.fillRect(0, CY, W, Hh - CY);
  // ----- the lane: beaten earth, marks, the warm light out of the door and the window -----
  if (pj(0, 0, 0)) {
    const y0 = C.Y; pj(0, 0, -17); const y1 = Math.min(Hh, C.Y);
    q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, rgb(mulc([170, 138, 104], amb('T')))); q.addColorStop(1, rgb(mulc([150, 116, 86], amb('T'))));
    g.fillStyle = q; g.fillRect(0, y0, W, y1 - y0 + 2);
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .12; g.fillStyle = st.pat; g.fillRect(0, y0, W, y1 - y0); g.restore();
    for (const [x, z, a, b] of MARKS) { if (!pj(x, 0, z) || C.S < 4) continue; const s = C.S; g.fillStyle = b < .5 ? 'rgba(255,240,220,.06)' : 'rgba(0,0,0,.14)'; g.beginPath(); g.ellipse(C.X, C.Y, (.08 + a * .2) * s, (.03 + a * .05) * s * Math.min(1, C.EY / (z - C.EZ)), 0, 0, TAU); g.fill(); }
  }
  const ajar = night ? .45 : mix(.12, .55, seg(p, .05, .12)) * (1 - seg(p, .2, .23)) + seg(p, .23, .3) * 1.0, dl = .8 + .2 * Math.sin(t * 2.3) * Math.sin(t * 3.9);
  if (pj(mix(DOOR[0], DOOR[1], .5), 0, -.1)) { // the pool of lamplight on the lane, out of the door
    g.save(); g.translate(C.X, C.Y); g.scale(1, Math.max(.06, C.EY / (2.5 - C.EZ) * .9)); g.globalCompositeOperation = 'lighter';
    Fk.glow(g, 0, 0, 4.2 * C.S * (.4 + ajar * .6), '255,170,96', (.25 + .45 * dk) * dl * (.4 + ajar * .6)); g.restore(); g.globalCompositeOperation = 'source-over';
  }
  if (!st.palmA || st.palmDk !== Math.round(dk * 10)) { st.palmDk = Math.round(dk * 10); st.palmA = [0, 1, 2].map((v) => Fk.palmSprite(v, rgb(mixc([38, 34, 52], [8, 9, 18], dk)))); }
  const items = [];
  BOXES.forEach((o) => {
    const cx = Math.max(o.x0, Math.min(C.EX, o.x1)), cz = Math.max(o.z0, Math.min(C.EZ, o.z1)), dist = Math.hypot(cx - C.EX, cz - C.EZ, Math.max(0, o.h - C.EY) * .3);
    if (o.z1 - C.EZ < C.NEAR) return;
    items.push([dist, () => {
      const f = fogOf((o.z0 + o.z1) / 2), col = (n) => rgb(mixc(mulc(o.col, amb(n)), haze, f));
      const front = box(g, C, o, col);
      if (C.EY > o.h && C.F / Math.max(1, o.z0 - C.EZ) > 3 && C.poly(g, [[o.x0 + .3, o.h, o.z0 + .3], [o.x1 - .3, o.h, o.z0 + .3], [o.x1 - .3, o.h, o.z1 - .3], [o.x0 + .3, o.h, o.z1 - .3]])) { g.fillStyle = rgb(mixc(mulc(mixc(o.col, [40, 30, 30], .22), amb('T')), haze, f)); g.fill(); } // the roof within its parapet
      if (!front || !pj(o.x0, 0, o.z0)) return;
      const s = C.S, X = (x) => C.X + (x - o.x0) * s, Y = (y) => C.Y - y * s;
      if (s > 7) { // the parapet's lit edge, beam ends, a door
        g.fillStyle = rgb(mixc(mulc(mixc(o.col, [255, 236, 210], .3), amb('T')), haze, f)); g.fillRect(X(o.x0), Y(o.h), (o.x1 - o.x0) * s, Math.max(1, .1 * s));
        if (o.beams && s > 12) { g.fillStyle = rgb(mixc([60, 42, 30], haze, f), .8); for (let x = o.x0 + .35; x < o.x1 - .2; x += .55) g.fillRect(X(x), Y(o.h - .35), .1 * s, .1 * s); }
        if (o.door != null && (o.z0 === 0 || s > 10)) { g.fillStyle = rgb(mixc([40, 28, 22], haze, f)); g.fillRect(X(o.door), Y(2.1), 1.05 * s, 2.1 * s); }
      }
      const lit = night ? o.lit < .4 : o.lit < .14; // a lamp in a window here and there
      if (lit && s > 1.2) {
        const wx = X(o.x0 + (o.x1 - o.x0) * o.wx), wy = Y(o.h - 1.5), ww = Math.max(1, .45 * s), wh = Math.max(1, .5 * s), fl = .8 + .2 * Math.sin(t * 2.1 + o.lit * 40);
        g.fillStyle = `rgba(255,196,120,${(.85 * fl * (1 - f * .7)).toFixed(3)})`; g.fillRect(wx, wy, ww, wh);
        g.globalCompositeOperation = 'lighter'; Fk.glow(g, wx + ww / 2, wy + wh / 2, Math.max(4, 2.2 * s), '255,170,96', .35 * fl * (1 - f * .6)); g.globalCompositeOperation = 'source-over';
      }
    }]);
  });
  PALMS.forEach(([x, z, hh, v]) => {
    if (z - C.EZ < 2) return;
    items.push([Math.hypot(x - C.EX, z - C.EZ), () => { if (!pj(x, 0, z)) return; const ph = hh * C.S; if (C.X < -ph || C.X > W + ph) return; g.globalAlpha = 1 - fogOf(z) * .85; g.drawImage(st.palmA[v], C.X - ph * .4, C.Y - ph, ph * .8, ph); g.globalAlpha = 1; }]);
  });
  items.push([Math.hypot(MIN[0] - C.EX, MIN[1] - C.EZ), () => { // the minaret, its lamp lit
    if (!pj(MIN[0], 0, MIN[1])) return; const s = C.S, x = C.X, y = C.Y, f = fogOf(MIN[1]), w0 = 3.4 * s, w1 = 2.7 * s, h1 = 21 * s, h2 = 26 * s;
    g.fillStyle = rgb(mixc(mulc([170, 140, 110], amb('F')), haze, f * .8));
    g.beginPath(); g.moveTo(x - w0 / 2, y); g.lineTo(x - w1 / 2, y - h1); g.lineTo(x + w1 / 2, y - h1); g.lineTo(x + w0 / 2, y); g.fill();
    g.fillRect(x - w1 * .7, y - h1 - .5 * s, w1 * 1.4, .6 * s); g.fillRect(x - w1 * .38, y - h2 + 2 * s, w1 * .76, h2 - h1 - 1.5 * s);
    g.beginPath(); g.moveTo(x - w1 * .42, y - h2 + 2 * s); g.quadraticCurveTo(x, y - h2 - .8 * s, x + w1 * .42, y - h2 + 2 * s); g.fill();
    const fl = .8 + .2 * Math.sin(t * 2.7); g.fillStyle = `rgba(255,206,140,${(.85 * fl).toFixed(3)})`; g.fillRect(x - w1 * .12, y - h2 + 3 * s, w1 * .24, 1.2 * s);
    g.globalCompositeOperation = 'lighter'; Fk.glow(g, x, y - h2 + 3.6 * s, Math.max(6, 5 * s), '255,190,120', (.4 + .4 * dk) * fl); g.globalCompositeOperation = 'source-over';
  }]);
  // ----- his house front, the bench, the door and the window -----
  items.push([Math.hypot(Math.max(HOME.x0, Math.min(C.EX, HOME.x1)) - C.EX, -C.EZ, Math.max(0, HOME.h - C.EY) * .3), () => {
    box(g, C, HOME, (n) => rgb(mulc([200, 166, 128], amb(n))));
    if (!pj(HOME.x0, 0, 0)) return;
    const s = C.S, X = (x) => C.X + (x - HOME.x0) * s, Y = (y) => C.Y - y * s, base = [200, 166, 128];
    let q = g.createLinearGradient(0, Y(HOME.h), 0, Y(0)); q.addColorStop(0, rgb(mulc(mixc(base, [255, 236, 210], .12), amb('F')))); q.addColorStop(1, rgb(mulc(mixc(base, [120, 90, 70], .25), amb('F'))));
    g.fillStyle = q; g.fillRect(X(HOME.x0), Y(HOME.h), (HOME.x1 - HOME.x0) * s, HOME.h * s);
    g.fillStyle = 'rgba(80,56,40,.1)'; for (let y = .32; y < HOME.h - .2; y += .32) g.fillRect(X(HOME.x0), Y(y), (HOME.x1 - HOME.x0) * s, Math.max(.5, .02 * s)); // courses of brick
    q = g.createLinearGradient(0, Y(.9), 0, Y(0)); q.addColorStop(0, 'rgba(60,40,30,0)'); q.addColorStop(1, 'rgba(60,40,30,.3)'); g.fillStyle = q; g.fillRect(X(HOME.x0), Y(.9), (HOME.x1 - HOME.x0) * s, .9 * s); // damp and dust at the foot of the wall
    g.fillStyle = rgb(mulc([255, 236, 210], amb('T')), .5); g.fillRect(X(HOME.x0), Y(HOME.h), (HOME.x1 - HOME.x0) * s, Math.max(1, .1 * s)); // the parapet
    g.fillStyle = '#3e2a1c'; for (let x = HOME.x0 + .3; x < HOME.x1 - .15; x += .5) { g.fillRect(X(x), Y(HOME.h - .4), .11 * s, .11 * s); g.fillRect(X(x), Y(3.0), .1 * s, .1 * s); } // beam ends of the roof and the upper floor
    g.fillStyle = '#4a3222'; g.fillRect(X(3.1), Y(HOME.h - .15), .14 * s, .14 * s); g.fillStyle = 'rgba(70,46,30,.25)'; g.fillRect(X(3.1), Y(HOME.h - .3), .08 * s, (HOME.h - .4) * s); // the spout and its stain
    // the window: lamplight behind a wooden grille
    const [wa, wb, wy0, wy1] = WIN, wl = .75 + .25 * Math.sin(t * 2.6) * Math.sin(t * 4.1);
    q = g.createLinearGradient(0, Y(wy1), 0, Y(wy0)); q.addColorStop(0, `rgba(255,204,130,${(.8 * wl).toFixed(3)})`); q.addColorStop(1, `rgba(255,170,90,${(.95 * wl).toFixed(3)})`);
    g.fillStyle = q; g.fillRect(X(wa), Y(wy1), (wb - wa) * s, (wy1 - wy0) * s);
    g.strokeStyle = '#3a2618'; g.lineWidth = Math.max(.8, .045 * s);
    for (let k = 1; k < 5; k++) { g.beginPath(); g.moveTo(X(wa + k * (wb - wa) / 5), Y(wy1)); g.lineTo(X(wa + k * (wb - wa) / 5), Y(wy0)); g.stroke(); }
    for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(X(wa), Y(wy0 + k * (wy1 - wy0) / 4)); g.lineTo(X(wb), Y(wy0 + k * (wy1 - wy0) / 4)); g.stroke(); }
    g.fillStyle = '#5a3c26'; g.fillRect(X(wa - .1), Y(wy1 + .1), (wb - wa + .2) * s, .1 * s); g.fillRect(X(wa - .12), Y(wy0), (wb - wa + .24) * s, .08 * s);
    g.globalCompositeOperation = 'lighter'; Fk.glow(g, X((wa + wb) / 2), Y((wy0 + wy1) / 2), 2.2 * s, '255,170,96', (.25 + .4 * dk) * wl); g.globalCompositeOperation = 'source-over';
    // the door: the warm vestibule within, the leaf swung in
    const [da, db] = DOOR;
    g.fillStyle = '#5a3c26'; g.fillRect(X(da - .14), Y(DH + .16), (db - da + .28) * s, .16 * s); // the lintel
    q = g.createLinearGradient(0, Y(DH), 0, Y(0)); q.addColorStop(0, `rgba(150,92,52,1)`); q.addColorStop(.6, `rgba(214,140,74,1)`); q.addColorStop(1, `rgba(236,170,96,1)`);
    g.fillStyle = q; g.fillRect(X(da), Y(DH), (db - da) * s, DH * s);
    g.fillStyle = 'rgba(60,36,22,.55)'; g.fillRect(X(da), Y(DH), (db - da) * s, .25 * s); // the vestibule's ceiling in shadow
    const lw = (db - da) * (1 - ajar * .82); // the leaf, hinged on the right, swung inward: seen edge-on as it opens
    q = g.createLinearGradient(X(db - lw), 0, X(db), 0); q.addColorStop(0, '#2a1a10'); q.addColorStop(1, '#4a3020');
    g.fillStyle = q; g.fillRect(X(db - lw), Y(DH), lw * s, DH * s);
    g.strokeStyle = 'rgba(20,12,8,.5)'; g.lineWidth = Math.max(.5, .02 * s); for (let k = 1; k < 3; k++) { const x = X(db - lw * k / 3); g.beginPath(); g.moveTo(x, Y(.05)); g.lineTo(x, Y(DH - .05)); g.stroke(); }
    g.fillStyle = 'rgba(255,200,130,.35)'; g.fillRect(X(db - lw) - .02 * s, Y(DH), Math.max(1, .03 * s), DH * s); // the light along its edge
    g.globalCompositeOperation = 'lighter'; Fk.glow(g, X((da + db) / 2), Y(1.1), 1.8 * s, '255,170,96', (.25 + .35 * dk) * dl * (.3 + ajar * .7)); g.globalCompositeOperation = 'source-over';
    // the stone bench along the front
    box(g, C, { x0: .1, x1: 3.1, z0: -.5, z1: 0, h: .45 }, (n) => rgb(mulc([150, 132, 112], amb(n === 'T' ? 'T' : n))));
  }]);
  // ----- people: three men come in at dusk; at night, men stand at his door -----
  if (!night) for (const [x0, z0, p0, p1, lamp] of VIS) {
    const k = seg(p, p0, p1); if (k <= 0 || k >= 1) continue;
    const e = smooth(k), x = mix(x0, mix(DOOR[0], DOOR[1], .5), e), z = mix(z0, -.25, e * e), a = 1 - seg(k, .88, 1);
    items.push([Math.hypot(x - C.EX, z - C.EZ), () => {
      if (!pj(x, 0, z)) return; const h = 1.72 * C.S;
      g.globalAlpha = a;
      const lp = Fk.man(g, C.X, C.Y, h, x < -1.2 ? 1 : -1, { pose: 1, ph: Math.abs(x - x0) / .5 * Math.PI, lamp }, rgb(mulc([66, 54, 52], amb('F'))), rgb(mulc([255, 200, 150], amb('W')), .7));
      if (lp) { g.globalCompositeOperation = 'lighter'; Fk.glow(g, lp[0], lp[1], .9 * C.S, '255,180,100', .8 * a); g.globalCompositeOperation = 'source-over'; }
      g.globalAlpha = 1;
    }]);
  }
  if (night) MEN.forEach(([x1, z, dir, lamp], i) => { // they come along the lane from both ends and stand at his door
    const k = seg(p, .84 + (i % 5) * .012, .93 + (i % 4) * .01), e = smooth(k), x = mix(x1 - dir * 11, x1, e);
    items.push([Math.hypot(x - C.EX, z - C.EZ), () => {
      if (!pj(x, 0, z)) return; const h = 1.72 * C.S * (.95 + (i % 3) * .03);
      g.globalAlpha = c01(k * 4);
      const lp = Fk.man(g, C.X, C.Y, h, dir, { pose: k < 1 ? 1 : 0, ph: e * 11 / .5 * Math.PI, lamp }, '#100e16', `rgba(255,186,120,${(.28 + .4 * (lamp ? 1 : .4)).toFixed(3)})`);
      if (lp) { g.globalCompositeOperation = 'lighter'; Fk.glow(g, lp[0], lp[1], 1.1 * C.S, '255,180,100', .85 * dl); Fk.glow(g, C.X, C.Y, 2 * C.S, '255,150,80', .16 * dl); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#ffe2a6'; g.fillRect(lp[0] - .03 * C.S, lp[1] - .05 * C.S, .06 * C.S, .06 * C.S); }
      g.globalAlpha = 1;
    }]);
  });
  items.sort((a, b) => b[0] - a[0]);
  // the haze lying over the town, warm at dusk; then the near things (closer than 40 m) over it
  const far = items.filter((it) => it[0] > 40), near = items.filter((it) => it[0] <= 40);
  far.forEach(([, f]) => f());
  q = g.createLinearGradient(0, CY - Hh * .12, 0, CY + Hh * .1); q.addColorStop(0, rgb(haze, 0)); q.addColorStop(.6, rgb(haze, .35 * (1 - dk * .5))); q.addColorStop(1, rgb(haze, 0));
  g.fillStyle = q; g.fillRect(0, CY - Hh * .12, W, Hh * .22);
  if (!night) for (const [x, z, ph] of SMOKE) { // smoke of the evening fires, rising and leaning
    if (!pj(x, 6, z)) continue; const s = C.S;
    for (let k = 0; k < 6; k++) { const u = ((t * .05 + k / 6 + ph) % 1); Fk.glow(g, C.X + u * u * 9 * s, C.Y - u * 14 * s, (1.5 + u * 5) * s, '150,130,150', .12 * (1 - u) * (1 - dk)); }
  }
  near.forEach(([, f]) => f());
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.fillStyle = st.pat; g.fillRect(0, 0, W, Hh); g.restore();
  // the cool of the evening over everything, and a vignette
  q = g.createRadialGradient(W * (wide ? .36 : .5), Hh * .62, Math.min(W, Hh) * .25, W * (wide ? .36 : .5), Hh * .62, Math.hypot(W, Hh) * .7);
  q.addColorStop(0, 'rgba(4,5,14,0)'); q.addColorStop(1, `rgba(4,5,14,${(.45 + .25 * dk).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
}

// ---------- B: the room ----------
const RX = 3.6, ZB = 4.2, RH = 3.15, ZF = -2.4;
const MAT = [-2.05, -.55, 2.55, 3.85], BURD = [-1.3, 3.0], LAMP = [.05, 3.42], SEAT = [1.05, 2.85], STEP = [-.15, 2.3], CUR = [1.75, 2.65], NICHE = [-3.05, -2.35, 1.45, 2.1];
const SDOOR = [.45, 1.55]; // the doorway in the left wall, to the courtyard
const MOTES = Array.from({ length: 70 }, () => [R(), R(), R(), R() * TAU, .15 + R() * .4]);
const CODEX = [[-2.98, .22, .16, [86, 46, 34]], [-2.78, .2, .14, [52, 40, 60]], [-2.6, .24, .15, [96, 70, 40]]]; // x, width, height, colour

function drawB(g, W, Hh, p, t, st, wide) {
  const C = st.CB, Fk = S.siraj.F;
  // ----- al-Sadiq: seated; rises; to the mat; takes them up; through the curtained door -----
  const rise = seg(p, .56, .6), w1 = seg(p, .6, .68), take = smooth(seg(p, .68, .72)), w2 = seg(p, .72, .815);
  const P2 = [[STEP[0], STEP[1]], [1.35, 2.1], [2.2, 3.4], [2.2, ZB + .1]];
  let sx = SEAT[0], sz = SEAT[1], walking = false, ph = 0;
  if (w1 > 0) { const e = smooth(w1); sx = mix(SEAT[0], STEP[0], e); sz = mix(SEAT[1], STEP[1], e); walking = w1 < 1; ph = e * 2.4; }
  if (w2 > 0) {
    const e = smooth(w2) * 3, i = Math.min(2, e | 0), k = e - i; sx = mix(P2[i][0], P2[i + 1][0], k); sz = mix(P2[i][1], P2[i + 1][1], k); walking = w2 < 1; ph = 2.4 + e * 2.2;
  }
  const sAlpha = 1 - seg(p, .79, .815), lift = bell(p, .775, .84);
  // ----- the lamp: steady; it sinks low and rises again -----
  const dip = 1 - .86 * bell(p, .455, .56) ** .7, lf = dip * (.88 + .12 * Math.sin(t * 6.1) * Math.sin(t * 3.7));
  // ----- camera: a slow push toward the lamp, then a turn after him to the door -----
  const [ez, tx, ey] = keyAt([[.28, -2.4, -.1, 1.45], [.46, -1.6, .05, 1.35], [.6, -1.45, -.25, 1.32], [.72, -1.4, -.1, 1.32], [.79, -1.3, .8, 1.32], [.85, -1.2, 1.1, 1.3]], p);
  C.CX = W / 2; C.CY = Hh * (wide ? .47 : .6); C.F = wide ? Math.min(Hh * 1.02, W * .74) : Math.min(Hh * .82, W * 1.25);
  C.EY = ey; C.EZ = ez; C.aim(tx, 3, wide ? .34 : .5, W);
  const { pj, poly } = C;
  const LL = [LAMP[0] + .21, .76, LAMP[1]]; // the flame
  const warm = (a) => `rgba(255,168,92,${Math.max(0, a).toFixed(3)})`;
  const base = { wall: [150, 120, 92], floor: [120, 92, 66], ceil: [110, 86, 64] };
  const ambL = mixc([34, 34, 58], [14, 15, 30], 1 - dip), shade = (c) => rgb(mulc(c, ambL));
  // lamplight on a plane: a radial pool round the point (x, y, z) of that plane nearest the flame; rad in metres
  const pool = (P, at, rad, a, squash) => {
    if (!poly(g, P) || !pj(...at)) return;
    g.save(); g.clip(); g.translate(C.X, C.Y); if (squash) g.scale(1, squash);
    const R0 = rad * C.S, q = g.createRadialGradient(0, 0, 0, 0, 0, R0);
    q.addColorStop(0, warm(a)); q.addColorStop(.25, warm(a * .55)); q.addColorStop(.6, warm(a * .16)); q.addColorStop(1, warm(0));
    g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.fillRect(-R0, -R0, R0 * 2, R0 * 2); g.restore();
  };
  // ----- the room's planes -----
  const FL = [[-RX, 0, ZF], [RX, 0, ZF], [RX, 0, ZB], [-RX, 0, ZB]], CE = [[-RX, RH, ZF], [-RX, RH, ZB], [RX, RH, ZB], [RX, RH, ZF]];
  const BK = [[-RX, 0, ZB], [RX, 0, ZB], [RX, RH, ZB], [-RX, RH, ZB]], LW = [[-RX, 0, ZF], [-RX, 0, ZB], [-RX, RH, ZB], [-RX, RH, ZF]], RW = [[RX, 0, ZF], [RX, RH, ZF], [RX, RH, ZB], [RX, 0, ZB]];
  g.fillStyle = '#05060c'; g.fillRect(0, 0, W, Hh);
  if (poly(g, CE)) { g.fillStyle = shade(base.ceil); g.fill(); }
  if (poly(g, BK)) { g.fillStyle = shade(base.wall); g.fill(); }
  if (poly(g, LW)) { g.fillStyle = shade(mixc(base.wall, [0, 0, 0], .1)); g.fill(); }
  if (poly(g, RW)) { g.fillStyle = shade(mixc(base.wall, [0, 0, 0], .15)); g.fill(); }
  if (poly(g, FL)) { g.fillStyle = shade(base.floor); g.fill(); }
  const A = .62 * dip;
  pool(BK, [LL[0], LL[1] + .2, ZB], 3.2, A, 0);
  pool(FL, [LL[0], 0, LL[2]], 3.6, A * .9, Math.max(.05, C.EY / (LL[2] - C.EZ)));
  pool(CE, [LL[0], RH, LL[2]], 3.4, A * .4, Math.max(.05, (RH - C.EY) / (LL[2] - C.EZ)));
  pool(LW, [-RX, LL[1], LL[2]], 3.4, A * .38, 0);
  pool(RW, [RX, LL[1], LL[2]], 3.4, A * .34, 0);
  st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.fillStyle = st.pat; g.fillRect(0, 0, W, Hh); g.restore();
  // the ceiling's beams of palm trunk, and the fronds laid over them
  g.fillStyle = rgb(mulc([90, 66, 46], ambL)); g.strokeStyle = warm(.12 * dip); g.lineWidth = 1;
  for (let z = ZF + .4; z < ZB; z += .62) if (poly(g, [[-RX, RH - .12, z], [RX, RH - .12, z], [RX, RH - .12, z + .2], [-RX, RH - .12, z + .2]])) { g.fill(); g.stroke(); }
  // the mud courses on the back wall, faint
  if (pj(-RX, 0, ZB)) { const s = C.S, X0 = C.X; g.fillStyle = 'rgba(0,0,0,.08)'; for (let y = .3; y < RH; y += .3) { pj(-RX, y, ZB); g.fillRect(X0, C.Y, 2 * RX * s, Math.max(.5, .015 * s)); } }
  // ----- the doorway in the left wall: the courtyard at night, its cool light on the floor -----
  if (poly(g, [[-RX, 0, SDOOR[0]], [-RX, 0, SDOOR[1]], [-RX, 2.15, SDOOR[1]], [-RX, 2.15, SDOOR[0]]])) {
    pj(-RX, 2.15, SDOOR[0]); const yt = C.Y; pj(-RX, 0, SDOOR[0]);
    const q = g.createLinearGradient(0, yt, 0, C.Y); q.addColorStop(0, '#0a0e24'); q.addColorStop(.55, '#18204a'); q.addColorStop(.8, '#2a2a4e'); q.addColorStop(1, '#141420');
    g.fillStyle = q; g.fill();
    g.save(); g.clip(); stars(g, W, C.CY - .2 * C.F, t, .8); g.restore();
    if (poly(g, [[-RX - .01, 0, SDOOR[0]], [-RX - .01, 0, SDOOR[1]], [-RX - .01, .9, SDOOR[1]], [-RX - .01, .9, SDOOR[0]]])) { g.fillStyle = 'rgba(20,18,30,.85)'; g.fill(); } // the courtyard's far wall, low
  }
  if (poly(g, [[-RX, 0, SDOOR[0]], [-RX + 1.6, 0, SDOOR[0] - .5], [-RX + 1.9, 0, SDOOR[1] + .3], [-RX, 0, SDOOR[1]]])) { g.fillStyle = 'rgba(90,110,180,.07)'; g.fill(); }
  if (poly(g, [[-RX, 2.15, SDOOR[0] - .12], [-RX, 2.15, SDOOR[1] + .12], [-RX, 2.3, SDOOR[1] + .12], [-RX, 2.3, SDOOR[0] - .12]])) { g.fillStyle = rgb(mulc([110, 76, 50], mixc(ambL, [200, 140, 90], .3 * dip))); g.fill(); }
  // ----- the niche with codices -----
  const [na, nb, ny0, ny1] = NICHE;
  if (poly(g, [[na, ny0, ZB], [nb, ny0, ZB], [nb, ny1 - .15, ZB], [mix(na, nb, .5), ny1, ZB], [na, ny1 - .15, ZB]])) { g.fillStyle = rgb(mulc([60, 44, 32], mixc(ambL, [255, 170, 100], .25 * dip))); g.fill(); }
  for (const [x, w, h, c] of CODEX) if (poly(g, [[x, ny0, ZB - .05], [x + w * .8, ny0, ZB - .05], [x + w * .8, ny0 + h, ZB - .05], [x, ny0 + h, ZB - .05]])) { g.fillStyle = rgb(mixc(mulc(c, ambL), mulc(c, [255, 190, 130]), .5 * dip)); g.fill(); }
  // ----- the curtained door at the back -----
  const [ca, cb] = CUR;
  if (poly(g, [[ca - .1, 0, ZB], [cb + .1, 0, ZB], [cb + .1, 2.2, ZB], [ca - .1, 2.2, ZB]])) { g.fillStyle = rgb(mulc([96, 70, 48], mixc(ambL, [255, 170, 100], .4 * dip))); g.fill(); }
  if (poly(g, [[ca, 0, ZB], [cb, 0, ZB], [cb, 2.05, ZB], [ca, 2.05, ZB]])) { g.fillStyle = '#07070d'; g.fill(); } // the dark of the inner room
  if (pj(ca, 2.05, ZB - .02)) {
    const s = C.S, X0 = C.X, Y0 = C.Y, wd = (cb - ca) * s, hd = 2.05 * s, open = lift * .7, sway = Math.sin(t * .7) * .01 * s;
    const cc = mixc(mulc([52, 46, 74], ambL), [120, 92, 92], .35 * dip);
    const q = g.createLinearGradient(X0, 0, X0 + wd, 0); q.addColorStop(0, rgb(mixc(cc, [0, 0, 0], .3))); q.addColorStop(.5, rgb(cc)); q.addColorStop(1, rgb(mixc(cc, [0, 0, 0], .4)));
    g.fillStyle = q; g.beginPath(); g.moveTo(X0, Y0); g.lineTo(X0 + wd, Y0);
    g.quadraticCurveTo(X0 + wd * (1 - open * .3), Y0 + hd * .5, X0 + wd * (1 - open) + sway, Y0 + hd); // the far edge drawn aside as he passes
    g.lineTo(X0 + sway, Y0 + hd); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = Math.max(.6, .015 * s);
    for (let k = 1; k < 6; k++) { const u = k / 6; g.beginPath(); g.moveTo(X0 + wd * u, Y0); g.quadraticCurveTo(X0 + wd * u * (1 - open * .3), Y0 + hd * .5, X0 + wd * u * (1 - open) + sway, Y0 + hd); g.stroke(); }
    g.fillStyle = 'rgba(160,60,50,.35)'; g.fillRect(X0, Y0 + hd * .12, wd * (1 - open * .1), Math.max(1, .05 * s)); // a band woven across it
  }
  // ----- the floor's mats: the reed mat over the room, his own mat on it -----
  if (poly(g, [[-3.1, .005, ZF], [2.9, .005, ZF], [2.9, .005, ZB - .02], [-3.1, .005, ZB - .02]])) {
    g.fillStyle = rgb(mixc(mulc([150, 124, 80], ambL), [196, 150, 96], .3 * dip)); g.fill();
    g.save(); g.clip(); g.strokeStyle = 'rgba(40,26,14,.22)'; g.lineWidth = 1;
    for (let x = -3.1; x < 2.9; x += .09) { if (!pj(x, 0, Math.max(.9, C.EZ + .6))) continue; const a = [C.X, C.Y]; pj(x, 0, ZB); g.beginPath(); g.moveTo(...a); g.lineTo(C.X, C.Y); g.stroke(); }
    g.restore();
  }
  pool(FL, [LL[0], 0, LL[2]], 2.6, .35 * dip, Math.max(.05, C.EY / (LL[2] - C.EZ)));
  const [ma, mb, mz0, mz1] = MAT;
  if (poly(g, [[ma, .012, mz0], [mb, .012, mz0], [mb, .012, mz1], [ma, .012, mz1]])) {
    g.fillStyle = rgb(mixc(mulc([96, 40, 34], ambL), [170, 76, 52], .55 * dip)); g.fill();
    if (poly(g, [[ma + .1, .013, mz0 + .1], [mb - .1, .013, mz0 + .1], [mb - .1, .013, mz1 - .1], [ma + .1, .013, mz1 - .1]])) { g.strokeStyle = rgb(mixc(mulc([200, 160, 100], ambL), [230, 190, 120], .5 * dip), .5); g.lineWidth = 1.2; g.stroke(); }
  }
  // the cushion against the wall behind his place
  if (pj(ma + .05, 0, ZB - .28)) { // a long cushion, soft-edged, its top catching the lamp
    const x0 = C.X, y0 = C.Y, s = C.S; pj(mb - .05, 0, ZB - .28); const x1 = C.X, hh = .38 * s, rr = hh * .45;
    const q = g.createLinearGradient(0, y0 - hh, 0, y0); q.addColorStop(0, rgb(mixc(mulc([90, 70, 96], ambL), [176, 128, 116], .6 * dip))); q.addColorStop(1, rgb(mixc(mulc([50, 40, 60], ambL), [96, 66, 70], .4 * dip)));
    g.fillStyle = q; g.beginPath(); g.roundRect(x0, y0 - hh, x1 - x0, hh, rr); g.fill();
    g.strokeStyle = `rgba(255,200,140,${(.25 * dip).toFixed(3)})`; g.lineWidth = Math.max(.8, .01 * s); g.beginPath(); g.moveTo(x0 + rr, y0 - hh + 1); g.lineTo(x1 - rr, y0 - hh + 1); g.stroke();
    g.fillStyle = 'rgba(160,60,50,.35)'; g.fillRect(x0 + (x1 - x0) * .08, y0 - hh * .62, (x1 - x0) * .84, Math.max(1, hh * .1));
  }
  // ----- what stands on the floor, far to near: the burd and the turban, the lamp, al-Sadiq -----
  const items = [];
  const bundle = (Pfn, L) => burd(g, Pfn, L, 1);
  if (take < 1) items.push([BURD[1], () => {
    if (take > 0) g.globalAlpha = 1 - take;
    const P = (x, y, z) => (pj(BURD[0] + x, y + .02, BURD[1] - BD / 2 + z) ? [C.X, C.Y] : [0, 0]);
    if (pj(BURD[0], 0, BURD[1])) { // its shadow, away from the lamp
      g.save(); g.translate(C.X - .32 * C.S, C.Y); g.scale(1, .3); g.fillStyle = `rgba(0,0,0,${(.4 * dip).toFixed(3)})`; g.beginPath(); g.ellipse(0, 0, .4 * C.S, .3 * C.S, 0, 0, TAU); g.fill(); g.restore();
    }
    bundle(P, .25 + .75 * dip);
    g.globalAlpha = 1;
  }]);
  items.push([LAMP[1], () => { if (!pj(LAMP[0], 0, LAMP[1])) return; lampStand(g, C.X, C.Y, C.S, lf, t); }]);
  items.push([sz, () => {
    if (!pj(sx, 0, sz) || sAlpha <= 0) return; const h = 1.78 * C.S, amb = .22 + .5 * dip;
    if (pj(sx, 0, sz)) { // his shadow on the floor, thrown toward us by the lamp behind him
      const dx = sx - LAMP[0], dz = sz - LAMP[1], l = Math.hypot(dx, dz) || 1, X0 = C.X, Y0 = C.Y;
      if (pj(sx + dx / l * 1.5, 0, sz + dz / l * 1.5)) { // a soft tapering pool of shade
        const X1 = C.X, Y1 = C.Y, ang = Math.atan2(Y1 - Y0, X1 - X0), len = Math.hypot(X1 - X0, Y1 - Y0), wd = .16 * h;
        g.save(); g.translate(X0, Y0); g.rotate(ang); const q = g.createLinearGradient(0, 0, len, 0); q.addColorStop(0, `rgba(0,0,0,${(.42 * dip * sAlpha).toFixed(3)})`); q.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = q; g.beginPath(); g.moveTo(0, -wd); g.quadraticCurveTo(len * .6, -wd * 1.1, len, -wd * .4); g.lineTo(len, wd * .4); g.quadraticCurveTo(len * .6, wd * 1.1, 0, wd); g.closePath(); g.fill(); g.restore();
      }
      pj(sx, 0, sz);
    }
    const up = rise, hold = take > 0 && w2 < 1 || w2 > 0;
    const arms = hold ? [[-.12, -.55], [.12, -.55]] : undefined;
    if (up < 1) Holy.draw(g, { who: 'sadiq', pose: 'sit', x: C.X, y: C.Y, h, t, amb, alpha: (1 - up) * sAlpha, arms: [[.1, -.36]] });
    if (up > 0) {
      const at = Holy.draw(g, { who: 'sadiq', pose: walking ? 'walk' : 'stand', phase: ph, x: C.X, y: C.Y, h, t, amb, alpha: up * sAlpha, arms });
      if (hold && at) { // the burd and turban in his arms
        const s = h / 1.78 * .92, bx = C.X, by = C.Y - .5 * h;
        g.save(); g.globalAlpha = sAlpha * (w2 > 0 ? 1 : take);
        burd(g, (x, y, z) => [bx + (x - z * .25) * s, by - (y + z * .35) * s], .3 + .7 * dip, 1);
        g.restore();
      }
    }
  }]);
  // ----- the light itself (under what stands before it): the flame's bloom, dust turning in it, smoke when it sinks -----
  if (pj(...LL)) {
    const fx = C.X, fy = C.Y, s = C.S;
    g.globalCompositeOperation = 'lighter';
    Fk.glow(g, fx, fy, 1.6 * s * (.4 + .6 * dip), '255,176,96', .5 * lf); Fk.glow(g, fx, fy, .4 * s, '255,226,170', .5 * lf);
    for (const [u, v, w, a, sp] of MOTES) {
      const x = LL[0] + (u - .5) * 2.4 + Math.sin(t * sp + a) * .15, y = .3 + ((v + t * sp * .03) % 1) * 2.2, z = LL[2] - .9 + w * 1.4;
      if (!pj(x, y, z)) continue; const dd = Math.hypot(x - LL[0], y - LL[1], z - LL[2]); Fk.glow(g, C.X, C.Y, Math.max(1, .025 * C.S), '255,214,160', .45 * dip * Math.max(0, 1 - dd / 1.4));
    }
    g.globalCompositeOperation = 'source-over';
    const sm = bell(p, .47, .6);
    if (sm > 0) { g.strokeStyle = `rgba(190,180,200,${(.35 * sm).toFixed(3)})`; g.lineWidth = Math.max(.8, .012 * s); g.beginPath(); g.moveTo(fx, fy); for (let k = 1; k <= 16; k++) { const u = k / 16; g.lineTo(fx + Math.sin(u * 7 + t * 1.3) * .05 * s * u, fy - u * .9 * s); } g.stroke(); }
  }
  items.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
  const q = g.createRadialGradient(W * (wide ? .38 : .5), Hh * .55, Math.min(W, Hh) * .2, W * (wide ? .38 : .5), Hh * .55, Math.hypot(W, Hh) * .62);
  q.addColorStop(0, 'rgba(3,3,8,0)'); q.addColorStop(1, `rgba(3,3,8,${(.6 + .2 * (1 - dip)).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
}

S.wafat = {
  H,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); st.CA = Cam(); st.CB = Cam(); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2 || !S.siraj || !window.Holy) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const inB = smooth(seg(p, .285, .33)), outB = smooth(seg(p, .8, .85));
    // a layer drawn whole, then laid over the other with its alpha (the crossfades between the two sets)
    const layer = (fn, a) => {
      if (a <= 0) return; if (a >= 1) { fn(g); return; }
      const o = st.off || (st.off = mk(1, 1));
      if (o.width !== cv.width || o.height !== cv.height) { o.width = cv.width; o.height = cv.height; st.og = null; }
      const og = st.og || (st.og = o.getContext('2d'));
      og.setTransform(1, 0, 0, 1, 0, 0); og.clearRect(0, 0, o.width, o.height); og.setTransform(d, 0, 0, d, 0, 0);
      og.globalAlpha = 1; og.globalCompositeOperation = 'source-over'; og.lineCap = 'round'; og.lineJoin = 'round';
      fn(og);
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.drawImage(o, 0, 0); g.restore();
    };
    if (p < .33) drawA(g, W, Hh, p, t, st, false, wide);
    if (p >= .33 && p <= .8) drawB(g, W, Hh, p, t, st, wide);
    else if (p > .8 && p < .85) drawB(g, W, Hh, p, t, st, wide);
    if (p > .285 && p < .33) layer((q) => drawB(q, W, Hh, p, t, st, wide), inB);
    if (p > .8) layer((q) => drawA(q, W, Hh, p, t, st, true, wide), outB);
    const flash = bell(p, .285, .33) * .45 * (1 - outB); // through the door: the lamplight fills the eye for a moment
    if (flash > 0) { g.globalAlpha = 1; g.fillStyle = `rgba(255,190,120,${(.35 * flash).toFixed(3)})`; g.globalCompositeOperation = 'lighter'; g.fillRect(0, 0, W, Hh); g.globalCompositeOperation = 'source-over'; }
    g.globalAlpha = 1;
  },
};
})();
