(() => {
// ---------- the figure kit: faceless silhouettes for siraj, kuttab and jabal (S.siraj.F; this file loads first) ----------
// Horse and rider, and the man on foot, are ported from hussein-life/scenes/husam.js (units: the horse's withers = 1;
// a man = 1 = his standing height; y up is negative; facing +x). sitter: cross-legged, seen from front or back (the same
// faceless shape). elder: Jabir b. 'Abd Allah, an old man with a black turban wound about his head («وهو معتجرٌ بعمامةٍ
// سوداء», al-Kafi 1:469) and a staff. No face is ever drawn; al-Baqir is drawn only by Holy.draw (scenes/holy.js).
const L = (a, b, k) => a + (b - a) * k;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function blob(g, P) {
  const n = P.length; let a = P[n - 1], b = P[0];
  g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.closePath();
}
function limb(g, P, W) {
  const n = P.length, A = [], B = [];
  for (let i = 0; i < n; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1;
    A.push([P[i][0] - dy / l * W[i], P[i][1] + dx / l * W[i]]); B.push([P[i][0] + dy / l * W[i], P[i][1] - dx / l * W[i]]);
  }
  g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < n; i++) g.lineTo(A[i][0], A[i][1]);
  for (let i = n - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]);
  g.closePath();
}
const HEAD = [[.1, -.07], [.24, -.06], [.36, -.045], [.43, -.02], [.455, .03], [.44, .075], [.38, .09], [.28, .1], [.17, .15], [.07, .17], [.0, .13]];
const NECKS = [[.62, -1.47, .98, .43, -1.36, .62, -1.07], [.75, -1.13, 1.02, .52, -1.2, .66, -.93], [.86, -.55, 1.45, .62, -.98, .66, -.62]];
const BACK = [[-.5, -.97], [-.36, -1.01], [-.18, -.96], [.02, -.95], [.2, -1.01]];
const BELLY = [[.5, -.87], [.55, -.78], [.45, -.62], [.3, -.55], [0, -.53], [-.24, -.57], [-.33, -.58], [-.42, -.5], [-.57, -.53], [-.6, -.8]];
const WF = [.075, .036, .03, .035], WH = [.09, .04, .028, .034];
function horseParts(o) {
  const nk = Math.min(1, Math.max(0, o.neck || 0)), i0 = nk < .5 ? 0 : 1, k = nk < .5 ? nk * 2 : nk * 2 - 1;
  const [px, py, an, cx, cy, tx, ty] = NECKS[i0].map((v, j) => L(v, NECKS[i0 + 1][j], k));
  const du = [Math.cos(an), Math.sin(an)], dv = [-Math.sin(an), Math.cos(an)];
  const head = HEAD.map(([u, v]) => [px + du[0] * u + dv[0] * v, py + du[1] * u + dv[1] * v]);
  const gt = o.gait || 0, ph = o.ph || 0, sw = o.swish || 0;
  const leg = (fore, x0, phase) => {
    const s = Math.sin(ph + phase) * gt, lift = Math.max(0, Math.cos(ph + phase)) * gt;
    if (fore) return [[x0, -.64], [x0 + .03 + s * .1, -.35 + lift * .05], [x0 + .02 + s * .16 - lift * .1, -.11 + lift * .1], [x0 + .05 + s * .19 - lift * .12, -.01 + lift * .08]];
    return [[x0, -.58], [x0 - .15 + s * .05, -.35 + lift * .04], [x0 - .1 + s * .16 - lift * .08, -.1 + lift * .08], [x0 - .07 + s * .18 - lift * .1, -.01 + lift * .07]];
  };
  const far = new Path2D(), body = new Path2D(), near = new Path2D(), tail = new Path2D(), ears = new Path2D();
  limb(far, leg(1, .33, 0), WF); limb(far, leg(0, -.38, Math.PI), WH);
  blob(body, [...BACK, [cx, cy], [px, py], ...head, [tx, ty], ...BELLY]);
  const b = [px - du[0] * .02, py - du[1] * .02], d = [-du[0] * .95 - dv[0] * .12, -du[1] * .95 - dv[1] * .12];
  ears.moveTo(b[0] + du[0] * .05, b[1] + du[1] * .05); ears.lineTo(b[0] + d[0] * .13, b[1] + d[1] * .13); ears.lineTo(b[0] - du[0] * .02 + dv[0] * .03, b[1] - du[1] * .02 + dv[1] * .03); ears.closePath();
  blob(tail, [[-.49, -.97], [-.6, -.95], [-.68 - sw * .05, -.78], [-.69 - sw * .1, -.52], [-.64 - sw * .1, -.4], [-.6 - sw * .05, -.5], [-.58, -.76], [-.52, -.88]]);
  limb(near, leg(1, .39, Math.PI), WF); limb(near, leg(0, -.33, 0), WH);
  return { far: [far], body: [tail, body, ears], near: [near], jaw: head[7] };
}
function riderParts(o) {
  const ln = (o.gait || 0) * .04, parts = [], P = () => { const q = new Path2D(); parts.push(q); return q; };
  limb(P(), [[.02, -1.01], [.2, -.87], [.17, -.64], [.24, -.61]], [.075, .05, .035, .03]);
  blob(P(), [[-.07, -1.0], [-.09 + ln, -1.25], [-.05 + ln, -1.43], [.1 + ln, -1.44], [.14 + ln, -1.27], [.13, -1.04]]);
  blob(P(), [[-.04 + ln, -1.42], [-.15, -1.22], [-.26, -.94], [-.17, -.83], [-.02, -.88], [.06, -1.05]]);
  P().arc(.03 + ln, -1.53, .085, 0, TAU);
  blob(P(), [[-.04 + ln, -1.6], [-.11, -1.48], [-.13, -1.33], [-.06, -1.38], [.0 + ln, -1.48]]);
  limb(P(), [[.07 + ln, -1.39], [.17 + ln, -1.25], [.27 + ln, -1.17]], [.045, .04, .032]);
  return { parts, hand: [.27 + ln, -1.17] };
}
const grad = (g, c) => { if (typeof c === 'string') return c; const q = g.createLinearGradient(0, -1.62, 0, 0); q.addColorStop(0, c[0]); q.addColorStop(1, c[1]); return q; };
// a horse (with a faceless rider unless o.rider === false) at ground point (x, y), h px per unit, dir 1 right / -1 left.
// C: { horse, far, man: colour or [top, bottom]; rim: a colour laid under the fills, offset by (rx, ry) units }
function horse(g, x, y, h, dir, o, C) {
  const hp = horseParts(o), rp = o.rider === false ? null : riderParts(o);
  g.save(); g.translate(x, y); g.scale(h * dir, h); g.lineCap = 'round';
  if (C.rim) {
    g.save(); g.translate((C.rx || 0) * dir, C.ry ?? -.025); g.fillStyle = C.rim;
    [...hp.far, ...hp.body, ...hp.near].forEach((pa) => g.fill(pa)); if (rp) rp.parts.forEach((pa) => g.fill(pa));
    g.restore();
  }
  g.fillStyle = grad(g, C.far); hp.far.forEach((pa) => g.fill(pa));
  g.fillStyle = grad(g, C.horse); hp.body.forEach((pa) => g.fill(pa)); hp.near.forEach((pa) => g.fill(pa));
  if (rp) {
    g.fillStyle = grad(g, C.man || C.horse); rp.parts.forEach((pa) => g.fill(pa));
    g.strokeStyle = typeof C.far === 'string' ? C.far : C.far[1]; g.lineWidth = Math.max(.012, .6 / h);
    g.beginPath(); g.moveTo(rp.hand[0], rp.hand[1]); g.lineTo(hp.jaw[0], hp.jaw[1]); g.stroke();
  }
  g.restore();
}
// a man on foot. pose 0 standing, 1 walking (ph); o.lamp: a hand lamp held out (returns its point in px); o.load: a
// basket on the head; o.turn: seen from front/back (no stride)
function man(g, x, y, h, dir, o, col, rim) {
  const pose = o.pose || 0, s = pose === 1 ? Math.sin(o.ph || 0) : 0, parts = [], P = () => { const q = new Path2D(); parts.push(q); return q; };
  const hx = .02, hy = -.92;
  if (pose === 1) { limb(P(), [[-.02, -.4], [-.04 + s * .1, -.2], [-.05 + s * .16, 0]], [.05, .04, .035]); limb(P(), [[.02, -.4], [.03 - s * .1, -.2], [.05 - s * .16, 0]], [.05, .04, .035]); }
  blob(P(), [[-.13 - s * .02, pose === 1 ? -.3 : 0], [-.15, -.35], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.32], [.13 + s * .02, pose === 1 ? -.3 : 0]]);
  P().arc(hx, hy, .068, 0, TAU);
  blob(P(), [[hx - .04, hy - .06], [hx - .12, hy + .02], [hx - .12, hy + .14], [hx - .06, hy + .1], [hx - .02, hy + .03]]);
  let lp = null;
  if (o.lamp) { limb(P(), [[.06, -.8], [.2, -.66], [.3, -.6]], [.04, .035, .03]); lp = [.31, -.62]; }
  if (o.load) blob(P(), [[-.13, -.99], [-.11, -1.1], [.15, -1.1], [.17, -.99], [.02, -.96]]);
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(o.rx || 0, o.ry ?? -.016); g.fillStyle = rim; parts.forEach((q) => g.fill(q)); g.restore(); }
  g.fillStyle = col; parts.forEach((q) => g.fill(q));
  g.restore();
  return lp && [x + lp[0] * h * dir, y + lp[1] * h];
}
// a seated man, cross-legged, seen from the front or the back; h = his standing height in px
const SIT = [[-.27, 0], [-.29, -.09], [-.19, -.17], [-.16, -.33], [-.12, -.44], [-.05, -.48], [.05, -.48], [.12, -.44], [.16, -.33], [.19, -.17], [.29, -.09], [.27, 0]];
function sitter(g, x, y, h, col, rim, rdx = 0, o = {}) {
  const P = new Path2D(), lean = o.lean || 0;
  blob(P, SIT.map(([a, b]) => [a + lean * -b * .5, b]));
  P.moveTo(lean * .26 + .072, -.55); P.arc(lean * .26, -.55, .072, 0, TAU);
  if (o.tab) P.rect(-.12, -.2, .24, .05);
  g.save(); g.translate(x, y); g.scale(h, h);
  if (rim) { g.save(); g.translate(rdx, -.012); g.fillStyle = rim; g.fill(P); g.restore(); }
  g.fillStyle = col; g.fill(P);
  if (o.tab) { g.fillStyle = o.tab; g.fillRect(-.11, -.205, .22, .04); } // a writing tablet on the knees, catching the light
  g.restore();
}
// Jabir: o.pose 0 stand, 1 walk (ph), 3 sit; o.stoop 0..1 (bowing to kiss the boy's head); o.call 0..1 (a hand
// raised as he calls); col his robe; rim a light edge (rdx units toward the light)
function elder(g, x, y, h, dir, o, col, rim, rdx = 0) {
  const pose = o.pose || 0, parts = [], P = () => { const q = new Path2D(); parts.push(q); return q; };
  const turbanP = new Path2D(), staffP = [];
  let head;
  if (pose === 3) {
    blob(P(), [[-.2, 0], [-.22, -.1], [-.12, -.16], [-.12, -.36], [-.08, -.47], [.04, -.5], [.1, -.46], [.1, -.3], [.1, -.17], [.3, -.12], [.34, -.04], [.3, 0]]);
    head = [.01, -.56];
    limb(P(), [[.06, -.44], [.16, -.34], [.24, -.33]], [.042, .036, .03]);
    staffP.push([.3, .0], [.2, -.78]);
    if (o.call) limb(P(), [[-.02, -.45], [.06 + o.call * .04, -.44 - o.call * .1], [.09, -.5 - o.call * .06]], [.04, .035, .03]);
  } else {
    const s = pose === 1 ? Math.sin(o.ph || 0) : 0, st = .14 + (o.stoop || 0) * .62, ca = Math.cos(st), sa = Math.sin(st);
    const up = ([a, b]) => { const yy = b + .46; return [a * ca - yy * sa, a * sa + yy * ca - .46]; }; // bend the upper body forward about the hips
    if (pose === 1) { limb(P(), [[-.02, -.4], [-.04 + s * .09, -.2], [-.05 + s * .14, 0]], [.05, .04, .035]); limb(P(), [[.02, -.4], [.03 - s * .09, -.2], [.05 - s * .14, 0]], [.05, .04, .035]); }
    const hem = pose === 1 ? -.28 : 0;
    blob(P(), [[-.14, hem], [-.16, -.3], ...[[-.15, -.5], [-.13, -.66], [-.11, -.8], [-.05, -.86], [.07, -.85], [.11, -.79], [.12, -.6]].map(up), [.14, -.36], [.14, hem]]);
    head = up([.03, -.92]);
    const sh = up([.06, -.78]), hand = [.27, -.56];
    limb(P(), [sh, [L(sh[0], hand[0], .5) + .02, L(sh[1], hand[1], .5) + .04], hand], [.042, .036, .03]);
    staffP.push([.31, 0], [.26, -.82]);
  }
  P().arc(head[0], head[1], .066, 0, TAU);
  blob(turbanP, [[head[0] - .09, head[1] + .005], [head[0] - .1, head[1] - .06], [head[0] - .03, head[1] - .1], [head[0] + .07, head[1] - .095], [head[0] + .1, head[1] - .04], [head[0] + .085, head[1] + .015], [head[0], head[1] - .01]]);
  g.save(); g.translate(x, y); g.scale(h * dir, h); g.lineCap = 'round';
  const staff = (c, ox, oy) => { g.strokeStyle = c; g.lineWidth = Math.max(.018, 1.2 / h); g.beginPath(); g.moveTo(staffP[0][0] + ox, staffP[0][1] + oy); g.lineTo(staffP[1][0] + ox, staffP[1][1] + oy); g.stroke(); };
  if (rim) { g.save(); g.translate(rdx * dir, -.014); g.fillStyle = rim; parts.forEach((q) => g.fill(q)); g.fill(turbanP); g.restore(); staff(rim, rdx * dir, -.01); }
  staff('#3b2a1c', 0, 0);
  g.fillStyle = col; parts.forEach((q) => g.fill(q));
  g.fillStyle = '#0e0c10'; g.fill(turbanP);
  g.restore();
  return [x + head[0] * h * dir, y + head[1] * h];
}
// a date palm sprite (from hussein-life sharia.js): a leaning trunk and a crown of drooping fronds
function palmSprite(v, col) {
  const c = mk(160, 200), g = c.getContext('2d'), r = rng(31 + v * 11), lean = (r() - .5) * 30, cx = 80 + lean, cy = 46;
  g.fillStyle = g.strokeStyle = col; g.lineCap = 'round';
  g.beginPath(); g.moveTo(76, 200); g.quadraticCurveTo(78 + lean * .2, 120, cx - 2.5, cy + 4); g.lineTo(cx + 2.5, cy + 4); g.quadraticCurveTo(84 + lean * .2, 120, 84, 200); g.closePath(); g.fill();
  for (let i = 0; i < 14; i++) {
    const a = -Math.PI * (1.08 - (i / 13) * 1.16) + (r() - .5) * .2, Ln = 52 + r() * 18, droop = .3 + Math.abs(i / 13 - .5) * 1.4;
    const ex = cx + Math.cos(a) * Ln * .55, ey = cy + Math.sin(a) * Ln * .45 - 8, tx = cx + Math.cos(a) * Ln, ty = cy + Math.sin(a) * Ln * .5 + droop * 30;
    g.lineWidth = 3.2; g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(ex, ey, tx, ty); g.stroke();
    for (let j = 1; j < 9; j++) { const s = j / 9, px = (1 - s) ** 2 * cx + 2 * (1 - s) * s * ex + s * s * tx, py = (1 - s) ** 2 * cy + 2 * (1 - s) * s * ey + s * s * ty, l = 9 * (1 - s * .6); g.lineWidth = 1.4; g.beginPath(); g.moveTo(px, py); g.lineTo(px - l * .5, py + l); g.moveTo(px, py); g.lineTo(px + l * .5, py + l); g.stroke(); }
  }
  return c;
}
// a soft round light, made once per colour, drawn with 'lighter'
const glows = {};
function glowSprite(rgb) {
  if (glows[rgb]) return glows[rgb];
  const c = mk(128, 128), g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  q.addColorStop(0, `rgba(${rgb},1)`); q.addColorStop(.25, `rgba(${rgb},.42)`); q.addColorStop(.6, `rgba(${rgb},.1)`); q.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = q; g.fillRect(0, 0, 128, 128);
  return (glows[rgb] = c);
}
const glow = (g, x, y, r, rgb, a) => { if (r <= 0 || a <= 0) return; g.globalAlpha = Math.min(1, a); g.drawImage(glowSprite(rgb), x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
// a pointed arch's rise at u in 0..1 across its span
const archY = (u) => Math.pow(Math.max(0, 1 - Math.abs(2 * u - 1) ** 1.55), .62);
const F = { blob, limb, horse, man, sitter, elder, palmSprite, glow, glowSprite, archY, mk };

// ---------- السراج: the circle in the Prophet's Mosque at night (the cover) ----------
// A pinhole camera in metres: x across, y up, z away (to the south, the qibla). The courtyard is closed by arcades on
// three sides: the qibla arcade ahead, its hanging lamps lit, a lamplit mihrab in its far wall; the side arcades run back
// toward the viewer. Two minarets stand above the roof at the far corners, palms beyond. al-Baqir (Holy.draw, who
// 'baqir') sits in the courtyard before the qibla arcade with his students in a ring round him and a lamp at his side;
// threads of lamplight run from the circle out over the walls (art for «وروى عنه معالمَ الدين…», not a report), more of
// them as the second quote comes. The camera comes down toward him; he keeps his place on screen.
//   -.05–.3 the mosque from above and back, the title     .04–.98 the camera comes down toward the circle
//   .42–.72 the first quote     .74– the second; the threads multiply from .66
// Invented: 12 + 2 × 16 bays, 19 students (some with tablets), 2 latecomers (one with a hand lamp), the lamp on its stand, 2 minarets in view (the Umayyad
// rebuild had four), the mihrab's glow, 3 others in the mosque, 70 palms, the threads and their number, the crescent.
const R = rng(5711);
const FX = -6, FZ = 24; // his place
const XS = 27.6, AZ = 40, AH = 9.2, SPR = 5.2, APX = 7.4, CW = .78, QZ = 70, ZS0 = -36;
const QB = Array.from({ length: 13 }, (_, i) => -XS + i * (2 * XS / 12)); // qibla columns
const SB = Array.from({ length: 17 }, (_, i) => ZS0 + i * ((AZ - ZS0) / 16)); // side columns
const STUD = [];
for (let i = 0; i < 21; i++) {
  const a = -Math.PI * .5 + (i + .5) / 21 * TAU, r = 2.55 + (R() - .5) * .35;
  if (Math.abs(Math.sin(a) + 1) < .1 || Math.abs(a + Math.PI * .5) < .4) continue; // a gap toward the viewer, so he is seen
  STUD.push({ x: FX + Math.cos(a) * r * 1.08, z: FZ + Math.sin(a) * r * .95, hs: .93 + R() * .1, tab: R() < .32, tone: R(), lean: (R() - .5) * .25 });
}
const LAMP = [FX + 1.05, FZ - .55];
const PALMS = Array.from({ length: 90 }, () => { const z = 76 + R() ** 1.4 * 160; return [(R() - .5) * 2.2 * z, z, 15 + R() * 10, (R() * 3) | 0]; });
const PEB = Array.from({ length: 900 }, () => [(R() - .5) * 2 * XS, ZS0 + 8 + R() ** .8 * (AZ - ZS0 - 9), R(), R()]);
const STARS = Array.from({ length: 300 }, () => [R(), R() ** 1.5, .35 + R() * 1.1, .2 + R() * .6, R() * TAU, .4 + R() * 1.4]);
const THREADS = Array.from({ length: 15 }, (_, i) => ({ ex: i < 7 ? [.04, .2, .36, .52, .68, .11, .6][i] : R() * .8, ey: i < 7 ? [.5, .14, .06, .1, .34, .26, .04][i] : .03 + R() * .4, ph: R(), late: i >= 7, sp: .05 + R() * .04 }));
const PRAY = [[11.5, 44.2, 0], [17.2, 45, .37], [-16.4, 44.6, .7]];
// two who come late to the circle across the courtyard, one with a hand lamp: [x0, z0, x1, z1, p0, p1, lamp]
const LATE = [[16, 4, FX + 3.2, FZ - 2.6, .02, .6, 1], [-22, 10, FX - 3.4, FZ - 1.9, .2, .82, 0]];
const POSE = [ // prayer postures in units of a standing man, facing +x: [outline, head] (from hussein-life khiyam.js)
  [[[-.13, 0], [-.15, -.35], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.32], [.13, 0]], [.02, -.92]],
  [[[-.11, 0], [-.11, -.42], [-.06, -.57], [.18, -.62], [.42, -.6], [.45, -.48], [.22, -.46], [.08, -.42], [.08, 0]], [.5, -.56]],
  [[[-.34, 0], [-.36, -.14], [-.27, -.32], [-.06, -.36], [.14, -.26], [.3, -.12], [.34, 0]], [.36, -.07]],
  [[[-.23, 0], [-.25, -.13], [-.13, -.2], [-.12, -.5], [-.06, -.62], [.08, -.62], [.12, -.5], [.11, -.24], [.25, -.12], [.27, 0]], [.02, -.69]],
];
const poseAt = (u) => { u -= Math.floor(u); return u < .36 ? 0 : u < .5 ? 1 : u < .62 ? 2 : u < .7 ? 3 : u < .82 ? 2 : 3; };

S.siraj = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    // ----- camera: from above and back, down toward the circle, the lens narrowing a little; he keeps his place on screen -----
    const push = ease.io(seg(p, .04, .98));
    const Fo = (wide ? Math.min(Hh * 1.25, W * .9) : W * 1.45) * mix(.8, 1, push), CX = W / 2, CY = wide ? Hh * .5 : Hh * .66;
    const EZ = mix(-9, 12.5, push), EY = mix(7.2, 2.4, push), EX = FX - ((wide ? .3 : .5) * W - CX) * (FZ - EZ) / Fo;
    let PX = 0, PY = 0, PS = 0;
    const pj = (x, y, z) => { const zc = z - EZ; if (zc < .3) return false; PS = Fo / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
    const fl = (i) => .84 + .16 * Math.sin(t * 2.3 + i * 1.7) * Math.sin(t * 3.7 + i * .9);
    // ----- the sky (cached per size): night, a faint band of stars, a thin crescent -----
    const key = `${cv.width}x${cv.height}`;
    const MX = wide ? W * .24 : W * .14, MY = wide ? Hh * .075 : Hh * .15, MR = Math.max(9, Math.min(W, Hh) * .016);
    if (st.key !== key) {
      st.key = key; const c = mk(cv.width, Math.ceil((CY + 2) * d)), q = c.getContext('2d'); q.scale(d, d);
      let gr = q.createLinearGradient(0, 0, 0, CY); gr.addColorStop(0, '#02030a'); gr.addColorStop(.45, '#060a1a'); gr.addColorStop(.82, '#10162f'); gr.addColorStop(1, '#1d2246');
      q.fillStyle = gr; q.fillRect(0, 0, W, CY + 2);
      const r2 = rng(97);
      q.save(); q.translate(W * .55, CY * .35); q.rotate(-.42); // the band of the Milky Way
      gr = q.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, 'rgba(150,160,210,.1)'); gr.addColorStop(1, 'rgba(150,160,210,0)');
      q.save(); q.scale(W * .7, CY * .12); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.fill(); q.restore();
      for (let i = 0; i < 1400; i++) { const u = (r2() - .5) * W * 1.3, v = (r2() + r2() + r2() - 1.5) * CY * .1; q.fillStyle = `rgba(220,224,250,${(.05 + r2() * .22).toFixed(3)})`; q.fillRect(u, v, .8, .8); }
      q.restore();
      for (let i = 0; i < 5; i++) { const cx = r2() * W, cy = CY * (.62 + r2() * .3), rx = W * (.12 + r2() * .2), ry = CY * (.012 + r2() * .02); q.save(); q.translate(cx, cy); q.scale(rx, ry); gr = q.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, 'rgba(70,78,120,.16)'); gr.addColorStop(1, 'rgba(70,78,120,0)'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.fill(); q.restore(); }
      gr = q.createRadialGradient(MX, MY, MR, MX, MY, MR * 9); gr.addColorStop(0, 'rgba(200,206,236,.16)'); gr.addColorStop(1, 'rgba(200,206,236,0)'); q.fillStyle = gr; q.fillRect(0, 0, W, CY);
      q.save(); q.translate(MX, MY); q.rotate(-.5); q.fillStyle = '#eef0f8'; q.beginPath(); q.arc(0, 0, MR, -Math.PI / 2, Math.PI / 2); q.ellipse(0, 0, MR * .55, MR, 0, Math.PI / 2, -Math.PI / 2, true); q.fill(); q.restore();
      st.sky = c; st.palm = [0, 1, 2].map((v) => palmSprite(v, '#04050c'));
    }
    g.drawImage(st.sky, 0, 0, W, st.sky.height / d);
    for (const [sx, sy, sr, sa, sp, sw] of STARS) {
      const x = sx * W, y = sy * CY * .92; if (Math.hypot(x - MX, y - MY) < MR * 4) continue;
      g.fillStyle = `rgba(232,234,250,${(sa * (.6 + .4 * Math.sin(t * sw + sp)) * (1 - .6 * sy)).toFixed(3)})`; g.fillRect(x, y, sr, sr);
    }
    // ----- beyond the walls: the low ridge of 'Ayr far to the south, palms -----
    g.fillStyle = '#0b0e20'; g.beginPath(); g.moveTo(0, CY + 2);
    for (let X = 0; X <= W + 10; X += 10) { const wx = EX + (X - CX) / Fo * 6000; g.lineTo(X, CY + Fo / 6000 * (EY - 90 - 70 * Math.sin(wx * .0011 + 1) - 40 * Math.sin(wx * .0031))); }
    g.lineTo(W, CY + 2); g.closePath(); g.fill();
    for (const [x, z, hgt, v] of PALMS) { if (!pj(x, 0, z)) continue; const ph = hgt * PS; if (PX < -ph || PX > W + ph) continue; g.drawImage(st.palm[v], PX - ph * .4, PY - ph, ph * .8, ph); }
    // the minarets at the far corners, a lamp at each top
    for (const [mx, mz] of [[-XS - 9, QZ + 3], [XS + 9, QZ + 3]]) {
      if (!pj(mx, 0, mz)) continue;
      const s = PS, x = PX, y = PY, w0 = 3.4 * s, w1 = 2.7 * s, h1 = 21 * s, h2 = 26 * s;
      let q = g.createLinearGradient(x - w0 / 2, 0, x + w0 / 2, 0); q.addColorStop(0, '#171c38'); q.addColorStop(.5, '#10142a'); q.addColorStop(1, '#0a0d1e');
      g.fillStyle = q; g.beginPath(); g.moveTo(x - w0 / 2, y); g.lineTo(x - w1 / 2, y - h1); g.lineTo(x + w1 / 2, y - h1); g.lineTo(x + w0 / 2, y); g.fill();
      g.fillRect(x - w1 * .7, y - h1 - .5 * s, w1 * 1.4, .6 * s); // the gallery
      g.fillRect(x - w1 * .38, y - h2 + 2 * s, w1 * .76, h2 - h1 - 1.5 * s);
      g.beginPath(); g.moveTo(x - w1 * .42, y - h2 + 2 * s); g.quadraticCurveTo(x, y - h2 - .8 * s, x + w1 * .42, y - h2 + 2 * s); g.fill();
      g.fillStyle = `rgba(255,200,130,${(.75 * fl(mx)).toFixed(3)})`; g.fillRect(x - w1 * .12, y - h2 + 3 * s, w1 * .24, 1.2 * s);
      g.globalCompositeOperation = 'lighter'; glow(g, x, y - h2 + 3.6 * s, 4.5 * s, '255,190,120', .5 * fl(mx)); g.globalCompositeOperation = 'source-over';
    }
    // ----- the courtyard floor: gravel, dark, warm near the arcade and round the circle -----
    pj(0, 0, AZ); const yA = PY; pj(0, 0, QZ); const yQ = PY;
    let q = g.createLinearGradient(0, yQ, 0, yA); q.addColorStop(0, '#5a3e2c'); q.addColorStop(1, '#3a2c2c'); // the floor within the arcade, warm with the lamps
    g.fillStyle = q; g.fillRect(0, CY, W, yA - CY + 1);
    q = g.createLinearGradient(0, yA, 0, Hh); q.addColorStop(0, '#2a2530'); q.addColorStop(.25, '#171a2e'); q.addColorStop(1, '#090b16');
    g.fillStyle = q; g.fillRect(0, yA, W, Hh - yA);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .14; g.fillStyle = st.pat; g.fillRect(0, yA, W, Hh - yA); g.restore();
    for (const [x, z, a, b] of PEB) { if (!pj(x, 0, z) || PX < -4 || PX > W + 4 || PY > Hh + 4) continue; const s = Math.min(3, PS * .05 * (.5 + a)); g.fillStyle = b < .5 ? 'rgba(150,140,160,.16)' : 'rgba(0,0,0,.28)'; g.fillRect(PX, PY, s * 1.6, s * .7); }
    // ----- the qibla arcade: its far wall and mihrab, the rows of columns within, the lamps, then the face -----
    const face = (z, x0, x1, top, col, under) => { // a face of arches in the plane z between x0 and x1
      if (!pj(x0, 0, z)) return; const s = PS, X0 = PX, Y0 = PY, X = (x) => X0 + (x - x0) * s, Y = (y) => Y0 - y * s;
      g.beginPath(); g.moveTo(X(x0), Y(0)); g.lineTo(X(x0), Y(top)); g.lineTo(X(x1), Y(top)); g.lineTo(X(x1), Y(0)); g.closePath();
      for (let i = 0; i < QB.length - 1; i++) {
        const a = QB[i] + CW / 2, b = QB[i + 1] - CW / 2; if (b < x0 || a > x1) continue;
        g.moveTo(X(a), Y(0)); g.lineTo(X(a), Y(SPR)); for (let k = 1; k <= 12; k++) { const u = k / 12; g.lineTo(X(a + (b - a) * u), Y(SPR + (APX - SPR) * archY(u))); } g.lineTo(X(b), Y(0)); g.closePath();
        if (under) for (const c of [.3, .7]) { const m = a + (b - a) * c, w = .3; g.moveTo(X(m - w), Y(7.95)); g.lineTo(X(m - w), Y(8.35)); g.quadraticCurveTo(X(m), Y(8.75), X(m + w), Y(8.35)); g.lineTo(X(m + w), Y(7.95)); g.closePath(); } // the upper tier: small arched lights
      }
      g.fillStyle = col; g.fill('evenodd');
      if (under) { g.save(); g.clip('evenodd'); under(X, Y, s); g.restore(); }
    };
    if (pj(-XS - 14, 0, QZ)) { // the far wall, warm with the lamps
      const X0 = PX, Y0 = PY, s = PS; pj(XS + 14, 0, QZ); const X1 = PX;
      q = g.createLinearGradient(0, Y0 - AH * s, 0, Y0); q.addColorStop(0, '#3a2a26'); q.addColorStop(.55, '#4a3428'); q.addColorStop(1, '#6a4a30');
      g.fillStyle = q; g.fillRect(X0, Y0 - AH * s, X1 - X0, AH * s);
      pj(0, 0, QZ - .1); const mw = 1.6 * PS; // the mihrab: a lit niche
      q = g.createRadialGradient(PX, PY - 1.6 * PS, 0, PX, PY - 1.6 * PS, 3 * PS); q.addColorStop(0, 'rgba(255,214,150,.55)'); q.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = q; g.fillRect(PX - 3 * PS, PY - 4.6 * PS, 6 * PS, 4.6 * PS);
      g.fillStyle = 'rgba(40,26,18,.7)'; g.beginPath(); g.moveTo(PX - mw / 2, PY); g.lineTo(PX - mw / 2, PY - 2.4 * PS); g.quadraticCurveTo(PX, PY - 3.6 * PS, PX + mw / 2, PY - 2.4 * PS); g.lineTo(PX + mw / 2, PY); g.fill();
    }
    [64, 58, 52, 46].forEach((z, i) => face(z, -XS - 12, XS + 12, AH, ['#2c2226', '#261f26', '#1f1b26', '#191824'][i]));
    // the others at prayer in the arcade, dark against the lamps
    for (const [x, z, o] of PRAY) { if (!pj(x, 0, z)) continue; const h = PS * 1.75, [pts, hd] = POSE[poseAt(o + p * 2.2)]; g.save(); g.translate(PX, PY); g.scale(-h, h); g.fillStyle = '#120f16'; g.beginPath(); blob(g, pts); g.fill(); g.beginPath(); g.arc(hd[0], hd[1], .068, 0, TAU); g.fill(); g.restore(); }
    const lampsQ = [];
    for (let i = 0; i < QB.length - 1; i++) { const x = (QB[i] + QB[i + 1]) / 2; if (pj(x, 5.4, AZ + 2.4)) lampsQ.push([PX, PY, PS, i]); }
    g.strokeStyle = 'rgba(150,120,90,.45)'; g.lineWidth = 1;
    for (const [x, y, s, i] of lampsQ) {
      g.beginPath(); g.moveTo(x, y - 2.2 * s); g.lineTo(x, y); g.stroke();
      g.globalCompositeOperation = 'lighter'; glow(g, x, y + .2 * s, 3.6 * s, '255,176,96', .55 * fl(i)); g.globalCompositeOperation = 'source-over';
      g.fillStyle = `rgba(255,224,170,${(.9 * fl(i)).toFixed(3)})`; g.beginPath(); g.ellipse(x, y + .15 * s, .13 * s, .2 * s, 0, 0, TAU); g.fill();
    }
    face(AZ, -XS, XS, AH, '#151a33', (X, Y, s) => { // the face: dark stone, lit from below, the arches' inner edges warm
      const q2 = g.createLinearGradient(0, Y(AH), 0, Y(0)); q2.addColorStop(0, 'rgba(10,12,28,0)'); q2.addColorStop(1, 'rgba(120,86,60,.32)'); g.fillStyle = q2; g.fillRect(X(-XS), Y(AH), X(XS) - X(-XS), Y(0) - Y(AH));
      if (pj(LAMP[0], .8, LAMP[1])) { const q3 = g.createRadialGradient(PX, PY, 0, PX, PY, 14 * PS); q3.addColorStop(0, 'rgba(255,170,90,.28)'); q3.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = q3; g.fillRect(PX - 14 * PS, PY - 14 * PS, 28 * PS, 28 * PS); }
    });
    if (pj(-XS, 0, AZ)) { // the arches' edges and the frieze, catching the lamplight; then the crenellations
      const X0 = PX, Y0 = PY, s = PS, X = (x) => X0 + (x + XS) * s, Y = (y) => Y0 - y * s;
      g.strokeStyle = 'rgba(255,190,120,.3)'; g.lineWidth = Math.max(1, s * .08);
      for (let i = 0; i < QB.length - 1; i++) { const a = QB[i] + CW / 2, b = QB[i + 1] - CW / 2; g.beginPath(); g.moveTo(X(a), Y(SPR * .6)); g.lineTo(X(a), Y(SPR)); for (let k = 1; k <= 12; k++) { const u = k / 12; g.lineTo(X(a + (b - a) * u), Y(SPR + (APX - SPR) * archY(u))); } g.lineTo(X(b), Y(SPR * .6)); g.stroke(); }
      g.fillStyle = 'rgba(90,96,150,.18)'; g.fillRect(X(-XS), Y(AH - .9), 2 * XS * s, .25 * s);
      g.fillStyle = '#151a33';
      for (let x = -XS; x < XS - .5; x += 1.15) { g.beginPath(); g.moveTo(X(x), Y(AH)); g.lineTo(X(x), Y(AH + .45)); g.lineTo(X(x + .35), Y(AH + .8)); g.lineTo(X(x + .7), Y(AH + .45)); g.lineTo(X(x + .7), Y(AH)); g.fill(); }
    }
    // ----- the side arcades, running back toward the viewer (planes x = ±XS) -----
    for (const sd of [-1, 1]) {
      const xF = sd * XS, xB = sd * (XS + 11), zA = Math.max(ZS0, EZ + 1.2);
      const P = (x, y, z) => (pj(x, y, z) ? [PX, PY] : null);
      const a0 = P(xB, 0, zA), a1 = P(xB, AH, zA), a2 = P(xB, AH, AZ), a3 = P(xB, 0, AZ);
      if (a0 && a2) { q = g.createLinearGradient(0, a1[1], 0, a0[1]); q.addColorStop(0, '#16141e'); q.addColorStop(1, '#3a2a26'); g.fillStyle = q; g.beginPath(); g.moveTo(...a0); g.lineTo(...a1); g.lineTo(...a2); g.lineTo(...a3); g.fill(); }
      for (let i = 0; i < SB.length - 1; i++) { const z = (SB[i] + SB[i + 1]) / 2; if (z < zA + 1 || !pj(xF + sd * 2, 5.3, z)) continue; const s = PS; g.strokeStyle = 'rgba(150,120,90,.4)'; g.lineWidth = 1; g.beginPath(); g.moveTo(PX, PY - 2 * s); g.lineTo(PX, PY); g.stroke(); g.globalCompositeOperation = 'lighter'; glow(g, PX, PY, 3.2 * s, '255,176,96', .45 * fl(i + 20 * sd)); g.globalCompositeOperation = 'source-over'; g.fillStyle = `rgba(255,224,170,${(.85 * fl(i + 20 * sd)).toFixed(3)})`; g.beginPath(); g.ellipse(PX, PY + .15 * s, .13 * s, .2 * s, 0, 0, TAU); g.fill(); }
      const b0 = P(xF, 0, zA), b1 = P(xF, AH, zA), b2 = P(xF, AH, AZ), b3 = P(xF, 0, AZ); if (!b0 || !b2) continue;
      g.beginPath(); g.moveTo(...b0); g.lineTo(...b1); g.lineTo(...b2); g.lineTo(...b3); g.closePath();
      const edges = [];
      for (let i = 0; i < SB.length - 1; i++) {
        const za = SB[i] + CW / 2, zb = SB[i + 1] - CW / 2; if (zb < zA) continue; const z0 = Math.max(za, zA), pts = [P(xF, 0, z0), P(xF, SPR, z0)];
        for (let k = 1; k <= 10; k++) { const u = k / 10, z = za + (zb - za) * u; if (z >= zA) pts.push(P(xF, SPR + (APX - SPR) * archY(u), z)); }
        pts.push(P(xF, 0, zb)); const ok = pts.filter(Boolean); if (ok.length < 3) continue;
        g.moveTo(...ok[0]); ok.slice(1).forEach((v) => g.lineTo(...v)); g.closePath(); edges.push(ok);
      }
      q = g.createLinearGradient(0, b1[1], 0, b0[1]); q.addColorStop(0, '#11152c'); q.addColorStop(1, '#22202e');
      g.fillStyle = q; g.fill('evenodd');
      g.strokeStyle = 'rgba(255,190,120,.22)'; g.lineWidth = 1.2; edges.forEach((e) => { g.beginPath(); g.moveTo(...e[1]); e.slice(2, -1).forEach((v) => g.lineTo(...v)); g.stroke(); });
      g.fillStyle = '#11152c'; // crenellations
      for (let z = AZ - .7; z > zA; z -= 1.15) { const c0 = P(xF, AH, z), c1 = P(xF, AH + .8, z - .35), c2 = P(xF, AH, z - .7); if (c0 && c1 && c2) { g.beginPath(); g.moveTo(...c0); g.lineTo(c0[0], c1[1]); g.lineTo(...c1); g.lineTo(c2[0], c1[1]); g.lineTo(...c2); g.fill(); } }
    }
    // the lamplight spilling out of the arches onto the courtyard, and the bloom of the lamps
    g.globalCompositeOperation = 'lighter';
    for (const [x, y, s, i] of lampsQ) { pj((QB[i] + QB[i + 1]) / 2, 0, AZ - 2.2); g.save(); g.translate(PX, PY); g.scale(1, .22); glow(g, 0, 0, 5 * PS, '255,160,90', .32 * fl(i)); g.restore(); glow(g, x, y, 6 * s, '255,170,100', .14 * fl(i)); }
    // ----- the circle: his lamp and its pool of light, the students far to near, al-Baqir among them -----
    const lf = .86 + .14 * Math.sin(t * 6.1) * Math.sin(t * 3.7);
    if (pj(LAMP[0], 0, LAMP[1])) { g.save(); g.translate(PX, PY); g.scale(1, Math.max(.08, EY / (LAMP[1] - EZ))); glow(g, 0, 0, 7 * PS, '255,166,88', .55 * lf); g.restore(); }
    g.globalCompositeOperation = 'source-over';
    const lampS = pj(LAMP[0], .78, LAMP[1]) ? [PX, PY, PS] : null;
    const L2 = [];
    STUD.forEach((o) => L2.push([o.z, () => {
      if (!pj(o.x, 0, o.z)) return; const h = PS * 1.75 * o.hs, back = o.z < FZ, dl = Math.hypot(o.x - LAMP[0], o.z - LAMP[1]);
      const k = Math.max(.25, Math.min(1, 2.2 / dl)), side = lampS ? Math.sign(lampS[0] - PX) || 1 : 1;
      const col = back ? `rgb(${12 + o.tone * 6 | 0},${13 + o.tone * 6 | 0},${24 + o.tone * 8 | 0})` : `rgb(${46 + k * 40 + o.tone * 10 | 0},${36 + k * 24 + o.tone * 8 | 0},${40 + k * 10 | 0})`;
      sitter(g, PX, PY, h, col, `rgba(255,180,108,${(.75 * k * lf).toFixed(3)})`, .02 * side, { lean: o.lean, tab: o.tab && !back ? `rgba(240,214,170,${(.7 * k).toFixed(3)})` : 0 });
    }]));
    L2.push([FZ, () => {
      if (!pj(FX, 0, FZ) || !window.Holy) return;
      g.fillStyle = 'rgba(60,30,26,.75)'; g.beginPath(); g.ellipse(PX, PY, PS * .8, PS * .8 * Math.max(.1, EY / (FZ - EZ)), 0, 0, TAU); g.fill(); // his mat
      Holy.draw(g, { who: 'baqir', pose: 'sit', x: PX, y: PY, h: PS * 1.8, t, amb: .4, arms: [[.24, -.5]] });
    }]);
    L2.push([LAMP[1], () => { // the lamp on its stand
      if (!pj(LAMP[0], 0, LAMP[1])) return; const s = PS;
      g.strokeStyle = '#2a1e16'; g.lineWidth = Math.max(1, .05 * s); g.beginPath(); g.moveTo(PX - .14 * s, PY); g.lineTo(PX, PY - .62 * s); g.lineTo(PX + .14 * s, PY); g.moveTo(PX, PY - .62 * s); g.lineTo(PX, PY - .7 * s); g.stroke();
      g.fillStyle = '#5a3c22'; g.beginPath(); g.ellipse(PX, PY - .72 * s, .13 * s, .05 * s, 0, 0, TAU); g.fill();
      g.fillStyle = `rgba(255,226,160,${lf.toFixed(3)})`; g.beginPath(); g.ellipse(PX + .07 * s, PY - .8 * s, .025 * s, .07 * s * lf, 0, 0, TAU); g.fill();
    }]);
    for (const [x0, z0, x1, z1, p0, p1, lamp] of LATE) {
      const k = seg(p, p0, p1), e = smooth(k), x = mix(x0, x1, e), z = mix(z0, z1, e), moving = k > 0 && k < 1;
      L2.push([z, () => {
        if (!pj(x, 0, z)) return; const h = PS * 1.75;
        if (k >= 1) { sitter(g, PX, PY, h, '#15141f', 'rgba(255,180,108,.4)', .02 * Math.sign(LAMP[0] - x)); return; }
        const lp = man(g, PX, PY, h, x1 < x0 ? -1 : 1, { pose: moving ? 1 : 0, ph: (Math.hypot(x - x0, z - z0) / .55) * Math.PI, lamp }, '#14131d', lamp ? 'rgba(255,190,120,.5)' : 'rgba(150,160,210,.18)');
        if (lp) { g.globalCompositeOperation = 'lighter'; glow(g, lp[0], lp[1], 1.4 * PS, '255,180,100', .7 * lf); glow(g, PX, PY, 2.2 * PS, '255,160,90', .18 * lf); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#ffe2a6'; g.fillRect(lp[0] - .03 * PS, lp[1] - .05 * PS, .06 * PS, .06 * PS); }
      }]);
    }
    L2.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
    // ----- the threads of lamplight, out over the walls (art) -----
    if (lampS) {
      g.globalCompositeOperation = 'lighter';
      const [ox, oy] = lampS, more = smooth(seg(p, .66, .92)), sw = wide ? W * .64 : W;
      THREADS.forEach((th, i) => {
        const vis = th.late ? more : 1; if (vis <= 0) return;
        const ex = th.ex * sw, ey = Math.max(Hh * .03, th.ey * CY * .9), cx = ox + (ex - ox) * .15, cy = ey + (oy - ey) * .15, reach = th.late ? .25 + .75 * more : 1;
        const B = (s) => [(1 - s) ** 2 * ox + 2 * (1 - s) * s * cx + s * s * ex, (1 - s) ** 2 * oy + 2 * (1 - s) * s * cy + s * s * ey];
        g.strokeStyle = `rgba(239,180,106,${(.1 * vis).toFixed(3)})`; g.lineWidth = 1.1; g.beginPath(); g.moveTo(ox, oy);
        for (let k = 1; k <= 24; k++) { const [x, y] = B(k / 24 * reach); g.lineTo(x, y); } g.stroke();
        for (let k = 0; k < 3; k++) { const s = ((t * th.sp + k / 3 + th.ph) % 1) * reach, [x, y] = B(s); glow(g, x, y, 9 * (1 - s * .4), '255,205,140', .6 * vis * (1 - s * .5)); }
        if (reach > .98) glow(g, ex, ey, 16, '255,205,140', (.32 + .14 * Math.sin(t * .9 + i)) * vis);
      });
      glow(g, ox, oy, 3.2 * lampS[2], '255,170,96', .42 * lf);
      g.globalCompositeOperation = 'source-over';
    }
    // a vignette
    q = g.createRadialGradient(W * (wide ? .36 : .5), Hh * .6, Math.min(W, Hh) * .3, W * (wide ? .36 : .5), Hh * .6, Math.hypot(W, Hh) * .66);
    q.addColorStop(0, 'rgba(2,3,8,0)'); q.addColorStop(1, 'rgba(2,3,8,.62)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
})();
