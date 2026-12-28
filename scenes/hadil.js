(() => {
// الورشان. Two reports in one courtyard of Medina by day, on the wall painter of jidar.js (S.jidar.K; jidar.js loads
// first) and the faceless figure kit of siraj.js (S.siraj.F). al-Baqir only by Holy.draw (who 'baqir'); Muhammad b.
// Muslim and Abu Basir are faceless silhouettes. No face is ever drawn.
//  I  (al-Kafi 1:470–471 h4, Muhammad b. Muslim): he sits with Muhammad b. Muslim on a mat in the sun before the wall,
//     the wall itself in its shade, the town behind it against the light. A pair of wood pigeons comes in and lands on
//     the wall; they coo; he answers them, the rings of their words and of his crossing in turn; they rise, land again
//     further along the wall, the male bows and coos to the female; they rise and go. Muhammad b. Muslim leans to ask.
//  II (al-Kafi 1:470 h3, Abu Basir): Abu Basir sits before him, his staff by him; «ادن منّي»: he comes nearer, and the
//     sleeve reaches to his face (the hand goes out of sight behind his head: no face). Then Abu Basir's own eyes: dark;
//     the dark opens on the sun, the sky, the earth, the houses; the eye comes down to him; the question; the dark closes
//     again, by Abu Basir's choice.
//   I:  -.05–.06 they come and land (A)   .06–.12 they coo   .13–.2 he answers them, in turn   .2–.25 they rise and land
//       again (B)   .26–.31 the male coos to the female   .31–.37 they go   .33–.47 the question and the answer
//       .47–.57 far off over the town, the pair together   .555–.605 through the light into II
//   II: .6–.73 Abu Basir before him   .74–.765 he comes nearer   .765–.785 the sleeve to his face   .785–.8 dark
//       .8–.845 the dark opens on the sun and the sky   .835–.872 the eye rises over the wall: the earth, the houses, the
//       whole town   .872–.897 it comes down to him   .955–.99 dark again
// Invented: the courtyard, its mat, door, niche, jug, pegs and measures, the sun's place, the town and hills, the doves' paths, where they
// land and how they turn, the rings that stand for their cooing and his answer, the hour of day, Abu Basir's staff, the
// two sittings on one set, the order in which the eye finds the world (the report's own order: sun, sky, earth, houses),
// and the eye rising over the wall to see the town (Abu Basir sits on the ground: a film's way of «وكلّ شيء في البلد»).
const R = rng(47104);
const SUN = (() => { const l = Math.hypot(-.12, .6, .78); return [-.12 / l, .6 / l, .78 / l]; })(); // ahead, a little left, high
const ZW = 6.6, HW = 2.7;
const BQ = [1.0, 5.5], IM = [-.75, 4.7], AB0 = [-.75, 4.65], AB1 = [.12, 5.0];
const MAT = [-1.6, 4.0, 1.9, 6.35];
const HOUSES = Array.from({ length: 110 }, () => { const w = 3 + R() * 5, x = -50 + R() * 100; return { x0: x, x1: x + w, z: 11 + R() ** 1.2 * 70, d: 4 + R() * 5, h: 4.2 + R() * 4.6, tone: R(), win: R() < .5 ? .2 + R() * .5 : 0 }; }).sort((a, b) => b.z - a.z);
const PALMS = Array.from({ length: 12 }, () => [-40 + R() * 80, 26 + R() * 60, 10 + R() * 7, (R() * 3) | 0]).sort((a, b) => b[1] - a[1]);
const MOTES = Array.from({ length: 50 }, () => [R(), R(), R(), R() * TAU]);
// the doves: where they land (on the coping's front edge), where they come from and go
const ZC = ZW - .1, YC = HW + .02;
const A = [[-.62, YC, ZC], [-.18, YC, ZC]], B = [[-1.98, YC, ZC], [-1.52, YC, ZC]];
const IN = [[7, 7.2, 16], [7.8, 7.6, 17]], UP = [[-.9, 4.8, 6.2], [-1.4, 5.2, 6.6]], AWAY = [[-17, 13, 32], [-16.4, 13.5, 32.5]];
const q3 = (a, c, b, u) => a.map((v, i) => (1 - u) ** 2 * v + 2 * (1 - u) * u * c[i] + u * u * b[i]);
function doveAt(i, p) { // {pos, fly, dir} for dove i (0 the female, 1 the male) at p
  const lag = i * .008, perchA = i ? -1 : 1;
  const k1 = seg(p, -.04 + lag, .055 + lag), k2 = seg(p, .2 + lag, .252 + lag), k3 = seg(p, .31 + lag, .37 + lag);
  if (k1 < 1) { const u = ease.out(k1); return { pos: q3(IN[i], [IN[i][0] - 2, IN[i][1] + .6, IN[i][2] - 4], A[i], u), fly: 1, dir: -1, land: k1 }; }
  if (p < .2 + lag) return { pos: A[i], fly: 0, dir: perchA };
  if (k2 < 1) { const u = smooth(k2); return { pos: q3(A[i], UP[i], B[i], u), fly: 1, dir: -1, land: k2 }; }
  if (p < .31 + lag) return { pos: B[i], fly: 0, dir: perchA };
  if (k3 < 1) { const u = ease.in(k3) * .7 + k3 * .3; return { pos: q3(B[i], [-5, 5.6, 9], AWAY[i], u), fly: 1, dir: -1 }; }
  const k4 = seg(p, .47 + lag, .58 + lag); // far off over the town, the two together
  if (k4 > 0 && k4 < 1) return { pos: [mix(12, -12, k4) + i * .7, 8.2 + Math.sin(k4 * 6) * .6 + i * .3, 24 + i], fly: 1, dir: -1 };
  return null;
}
// a wood pigeon, side view, facing +x (dir -1 mirrors); s = its length in px. Perched: (x, y) is its feet; flying: its body.
// o.flap wing phase, o.puff 0..1 (the cooing throat), o.bow 0..1 (the male's bow), o.lit 0..1
function dove(g, x, y, s, o) {
  const lit = o.lit ?? .6, sh = (c) => c.map((v) => v * (.62 + .38 * lit));
  const body = sh([150, 158, 178]), wing = sh([124, 132, 152]), tail = sh([92, 98, 112]), brst = sh([186, 156, 158]), head = sh([142, 150, 170]);
  g.save(); g.translate(x, y); g.scale(s * (o.dir || 1), s);
  const C = (c) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
  if (!o.fly) {
    const pf = o.puff || 0, bw = o.bow || 0;
    g.fillStyle = 'rgba(255,240,210,.55)'; g.beginPath(); g.ellipse(-.02, -.32, .31, .2, -.22, Math.PI * 1.05, Math.PI * 1.95); g.fill(); // the sun's rim along its back
    g.fillStyle = C(tail); g.beginPath(); g.moveTo(-.22, -.28); g.lineTo(-.62, -.17 - bw * .12); g.lineTo(-.64, -.09 - bw * .12); g.lineTo(-.2, -.18); g.closePath(); g.fill();
    g.strokeStyle = '#b0505a'; g.lineWidth = .025; g.beginPath(); g.moveTo(-.04, -.14); g.lineTo(-.03, 0); g.moveTo(.05, -.14); g.lineTo(.06, 0); g.stroke();
    g.fillStyle = C(body); g.beginPath(); g.ellipse(-.02, -.3, .3, .19, -.22, 0, TAU); g.fill();
    g.fillStyle = C(brst); g.beginPath(); g.ellipse(.13, -.3, .14 * (1 + pf * .35), .13 * (1 + pf * .3), 0, 0, TAU); g.fill();
    g.save(); g.translate(.14, -.42); g.rotate(bw * .9); // the neck and head turn down together in the bow
    g.fillStyle = C(head); g.beginPath(); g.moveTo(-.06, .04); g.quadraticCurveTo(.0, -.12 - pf * .03, .1, -.13); g.lineTo(.17, -.08); g.quadraticCurveTo(.12, .02, .08, .08); g.closePath(); g.fill();
    g.beginPath(); g.arc(.12, -.13, .095, 0, TAU); g.fill();
    g.fillStyle = 'rgba(250,248,240,.95)'; g.beginPath(); g.ellipse(.05, -.03, .05 * (1 + pf * .4), .028, -.5, 0, TAU); g.fill(); // the white patch on the neck
    g.fillStyle = '#d8b878'; g.beginPath(); g.moveTo(.2, -.15); g.lineTo(.29, -.125); g.lineTo(.2, -.1); g.closePath(); g.fill();
    g.restore();
    g.fillStyle = C(wing); g.beginPath(); g.ellipse(-.1, -.34, .25, .1, -.18, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(245,242,236,.85)'; g.lineWidth = .028; g.beginPath(); g.moveTo(.05, -.37); g.lineTo(-.14, -.32); g.stroke(); // the white bar of the wing
  } else {
    const f = Math.sin(o.flap || 0), tipY = -.5 * f, tipX = -.2 + .06 * Math.abs(f);
    g.fillStyle = C(wing); g.beginPath(); g.moveTo(.08, -.03); g.quadraticCurveTo(.02, tipY * .6 - .05, tipX + .05, tipY * .85); g.lineTo(-.12, -.02); g.closePath(); g.fill(); // the far wing
    g.fillStyle = C(tail); g.beginPath(); g.moveTo(-.24, -.02); g.lineTo(-.6, -.08); g.lineTo(-.6, .08); g.lineTo(-.24, .04); g.closePath(); g.fill();
    g.fillStyle = C(body); g.beginPath(); g.ellipse(0, 0, .3, .1, 0, 0, TAU); g.fill();
    g.fillStyle = C(brst); g.beginPath(); g.ellipse(.14, .02, .12, .08, 0, 0, TAU); g.fill();
    g.fillStyle = C(head); g.beginPath(); g.arc(.33, -.04, .08, 0, TAU); g.fill();
    g.fillStyle = '#d8b878'; g.beginPath(); g.moveTo(.4, -.05); g.lineTo(.47, -.03); g.lineTo(.4, -.01); g.closePath(); g.fill();
    g.fillStyle = C(sh([136, 144, 164])); g.beginPath(); g.moveTo(.1, -.02); g.quadraticCurveTo(.06, tipY * .5 - .02, tipX, tipY); g.lineTo(tipX - .14, tipY * .92 + .02); g.quadraticCurveTo(-.1, tipY * .3, -.1, .0); g.closePath(); g.fill(); // the near wing
    g.strokeStyle = 'rgba(245,242,236,.9)'; g.lineWidth = .03; g.beginPath(); g.moveTo(.04, -.02 + tipY * .3); g.lineTo(tipX * .6, tipY * .62); g.stroke();
  }
  g.restore();
}
// rings of sound: arcs opening along ang from (x, y), moving out with ph (0..1 repeating)
function rings(g, x, y, ang, r, rgb, a, ph) {
  if (a <= 0) return;
  g.save(); g.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const k = (ph + i / 3) % 1, rr = r * (.25 + k); g.strokeStyle = `rgba(${rgb},${(a * (1 - k) * .9).toFixed(3)})`; g.lineWidth = Math.max(1, r * .045 * (1 - k * .5)); g.beginPath(); g.arc(x, y, rr, ang - .55, ang + .55); g.stroke(); }
  g.restore();
}

S.hadil = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const K = S.jidar && S.jidar.K, F = S.siraj && S.siraj.F; if (!K || !F || !window.Holy) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    if (!st.spr) { st.spr = [0, 1, 2].map((v) => [F.palmSprite(v, '#6a6648'), F.palmSprite(v, '#a09a84')]); st.near = F.palmSprite(2, '#3e3a24'); st.pat = g.createPattern(grainTile(), 'repeat'); }
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    if (p < .8) third(g, W, Hh, p, t, st, F, K, wide); else pov(g, W, Hh, p, t, st, F, K, wide);
    if (p > .785 && p < .8) { g.fillStyle = `rgba(5,6,10,${smooth(seg(p, .785, .798)).toFixed(3)})`; g.fillRect(0, 0, W, Hh); }
    const wash = bellK(p, .555, .605); // through the light, from one sitting to the other
    if (wash > 0) { g.fillStyle = `rgba(255,248,232,${(.92 * wash).toFixed(3)})`; g.fillRect(0, 0, W, Hh); }
  },
};
const bellK = (p, a, b) => Math.sin(Math.PI * c01((p - a) / (b - a)));

// the set, drawn for the camera c: sky, town, wall, floor, mat, palm (no people)
function set(g, c, st, F, K, o = {}) {
  const { P, W, Hh } = c, { shape, face, lerp3, css } = K, z0 = c.EZ + .4;
  K.sky(g, c, { glare: o.glare ?? .35, top: '#7f9fba', mid: '#c9d2d0', hor: '#f1e6cc' });
  K.houses(g, c, HOUSES, SUN, .55); K.palms(g, c, PALMS, st.spr);
  // the floor: in the sun, then the wall's shade at its foot
  const fl = [P(-30, 0, z0), P(30, 0, z0), P(30, 0, ZW), P(-30, 0, ZW)];
  if (shape(g, fl)) { const q = g.createLinearGradient(0, c.CY, 0, Hh); q.addColorStop(0, '#e8cf9f'); q.addColorStop(1, '#cfa673'); g.fillStyle = q; g.fill(); g.save(); g.clip(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .22; g.fillStyle = st.pat; g.fillRect(0, 0, W, Hh); g.restore(); }
  { const r = rng(57); for (let i = 0; i < 220; i++) { const x = -12 + r() * 24, z = z0 + r() * (ZW - z0), a = r(), b = r(); if (!c.pj(x, 0, z)) continue; const l = Math.min(24, c.S * (.05 + a * .12)); g.fillStyle = b < .5 ? 'rgba(120,84,52,.22)' : 'rgba(255,242,214,.28)'; g.fillRect(c.X - l / 2, c.Y, l, Math.max(.6, c.S * .012)); } }
  const zs = ZW - HW * SUN[2] / SUN[1], dxs = -HW * SUN[0] / SUN[1];
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(176,154,162)';
  if (shape(g, [P(-30, 0, ZW), P(30, 0, ZW), P(30 - dxs, 0, zs), P(-30 - dxs, 0, zs)])) g.fill();
  g.restore();
  // the wall, in its own shade against the light; the light along its top
  const Mw = (u, y) => P(u, y, ZW);
  face(g, Mw, -30, 30, HW, { lit: .06, tone: .4, seed: 21, patches: 14, stains: 8, merl: false });
  { const a = Mw(-30, HW), b = Mw(30, HW); if (a && b) { g.strokeStyle = 'rgba(255,240,206,.75)'; g.lineWidth = Math.max(1, .03 * c.S); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
  // a door in the wall, shut, and the light under it
  if (shape(g, [Mw(4.2, 0), Mw(4.2, 2.15), Mw(5.3, 2.15), Mw(5.3, 0)])) { g.fillStyle = '#4a3324'; g.fill(); g.strokeStyle = 'rgba(30,18,10,.4)'; g.lineWidth = 1; for (let k = 1; k < 4; k++) { const a = Mw(4.2 + k * .275, .05), b = Mw(4.2 + k * .275, 2.1); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
  if (shape(g, [Mw(4.2, 0), Mw(5.3, 0), Mw(5.3, .03), Mw(4.2, .03)])) { g.fillStyle = 'rgba(255,236,190,.8)'; g.fill(); }
  // a niche in the wall with a jug in it, and a row of pegs
  { const ar = []; for (let k = 0; k <= 8; k++) { const u = k / 8; ar.push(Mw(-3.9 + u * .7, 1.35 + .55 * Math.sin(u * Math.PI) ** .6)); } ar.push(Mw(-3.2, 1.0), Mw(-3.9, 1.0));
    if (shape(g, ar)) { g.fillStyle = '#5c4542'; g.fill(); }
    const j = Mw(-3.55, 1.0); if (j) { const s = c.S; g.fillStyle = '#7a4e34'; g.beginPath(); g.moveTo(j[0] - .06 * s, j[1]); g.quadraticCurveTo(j[0] - .17 * s, j[1] - .2 * s, j[0] - .05 * s, j[1] - .36 * s); g.lineTo(j[0] + .05 * s, j[1] - .36 * s); g.quadraticCurveTo(j[0] + .17 * s, j[1] - .2 * s, j[0] + .06 * s, j[1]); g.fill(); g.fillStyle = 'rgba(255,226,180,.35)'; g.fillRect(j[0] + .05 * s, j[1] - .3 * s, .03 * s, .2 * s); }
    g.fillStyle = '#3e2c22'; for (let x = 1.6; x < 3.6; x += .55) { const a = Mw(x, 1.85); if (a) g.fillRect(a[0] - .03 * c.S, a[1] - .03 * c.S, .06 * c.S, .06 * c.S); } }
  // the mat
  const m = [P(MAT[0], 0, MAT[1]), P(MAT[2], 0, MAT[1]), P(MAT[2], 0, MAT[3]), P(MAT[0], 0, MAT[3])];
  if (shape(g, m)) { g.fillStyle = '#b8925c'; g.fill(); g.save(); g.clip(); g.strokeStyle = 'rgba(110,78,40,.38)'; g.lineWidth = 1; for (let x = MAT[0]; x < MAT[2]; x += .09) { const a = P(x, 0, MAT[1]), b = P(x, 0, MAT[3]); if (a && b) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } } g.restore(); g.strokeStyle = '#8a6838'; g.lineWidth = Math.max(1, .03 * c.S); shape(g, m); g.stroke(); }
}
function light(g, c, t, F) {
  const { W, Hh } = c;
  g.globalCompositeOperation = 'lighter';
  for (const [u, v, w, ph] of MOTES) { const x = c.EX - 3 + u * 7 + Math.sin(t * .3 + ph) * .3, z = c.EZ + 2 + v * 7, y = .3 + w * 2.6 + Math.sin(t * .5 + ph * 2) * .15; if (!c.pj(x, y, z)) continue; F.glow(g, c.X, c.Y, Math.max(1.3, .02 * c.S), '255,240,210', .4); }
  let q = g.createLinearGradient(0, 0, 0, c.CY); q.addColorStop(0, 'rgba(255,244,222,.16)'); q.addColorStop(1, 'rgba(255,244,222,0)'); g.fillStyle = q; g.fillRect(0, 0, W, c.CY);
  g.globalCompositeOperation = 'source-over';
  q = g.createRadialGradient(W * .4, Hh * .58, Math.min(W, Hh) * .35, W * .4, Hh * .58, Math.hypot(W, Hh) * .72);
  q.addColorStop(0, 'rgba(46,28,16,0)'); q.addColorStop(1, 'rgba(46,28,16,.4)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
}

// ---------- I and the first half of II: the courtyard, seen from the side of the mat ----------
function third(g, W, Hh, p, t, st, F, K, wide) {
  const II = p > .58;
  const Fo = wide ? Math.min(Hh * 1.12, W * .8) : W * 1.6, CY = Hh * (wide ? .56 : .66);
  const push = II ? smooth(seg(p, .6, .8)) : smooth(seg(p, -.05, .55)), EZ = II ? mix(-.9, .1, push) : mix(-1.7, -.9, push), EY = 1.25, yaw = .06;
  const c0 = K.cam(W, Hh, Fo, CY, 0, EY, EZ, yaw), EX = c0.aim(BQ[0], BQ[1], (wide ? .44 : .64) * W);
  const c = K.cam(W, Hh, Fo, CY, EX, EY, EZ, yaw), { P } = c;
  set(g, c, st, F, K);
  const zsh = ZW - HW * SUN[2] / SUN[1], sun = (x, z, w, hgt) => { if (z > zsh - .2) return; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(180,154,150)'; if (K.groundShadow(g, c, x, z, w, hgt, SUN)) g.fill(); g.restore(); };
  // ----- the doves (I) -----
  const dv = [];
  if (!II) for (let i = 0; i < 2; i++) { const o = doveAt(i, p); if (o && c.pj(...o.pos)) dv.push({ ...o, i, X: c.X, Y: c.Y, S: c.S }); }
  // ----- the people, far to near -----
  let bh = null, hand = null;
  const touch = II ? smooth(seg(p, .765, .785)) : 0, near = II ? smooth(seg(p, .74, .765)) : 0;
  const ab = [mix(AB0[0], AB1[0], near), mix(AB0[1], AB1[1], near)];
  let abHead = null;
  if (II && c.pj(ab[0], 0, ab[1])) { const h = c.S * 1.75; abHead = [c.X + .02 * h, c.Y - .55 * h]; }
  if (c.pj(BQ[0], 0, BQ[1])) {
    const h = c.S * 1.75, X = c.X, Y = c.Y;
    sun(BQ[0], BQ[1], .3, 1.05);
    const ans = !II ? Math.max(bellK(p, .145, .168), bellK(p, .178, .2)) : 0;
    let arms = [];
    if (ans > .01) { arms = [[-.2 - .06 * ans, -.42 - .08 * ans]]; hand = [X + arms[0][0] * h, Y + arms[0][1] * h]; }
    if (touch > .001 && abHead) arms = [[mix(-.12, (abHead[0] - X) / h, touch), mix(-.36, (abHead[1] - Y) / h, touch)]];
    bh = Holy.draw(g, { who: 'baqir', pose: 'sit', x: X, y: Y, h, t, amb: .9, seed: 3, arms });
  }
  if (!II && c.pj(IM[0], 0, IM[1])) { // Muhammad b. Muslim, his back to us; he leans to ask
    const h = c.S * 1.75, ask = smooth(seg(p, .33, .36)) * (1 - smooth(seg(p, .47, .5)));
    sun(IM[0], IM[1], .28, 1);
    c.pj(IM[0], 0, IM[1]); F.sitter(g, c.X, c.Y, h, '#3e3530', 'rgba(255,236,200,.85)', 0, { lean: .14 * ask });
  }
  if (II && c.pj(ab[0], 0, ab[1])) { // Abu Basir, his back to us, his staff by him
    const h = c.S * 1.75, X = c.X, Y = c.Y;
    const s0 = P(ab[0] - .45, 0, ab[1] - .5), s1 = P(ab[0] - .1, 0, ab[1] + .7);
    if (s0 && s1) { g.strokeStyle = '#4a3220'; g.lineWidth = Math.max(1.5, .035 * c.S); g.beginPath(); g.moveTo(s0[0], s0[1]); g.lineTo(s1[0], s1[1]); g.stroke(); }
    sun(ab[0], ab[1], .28, 1); c.pj(ab[0], 0, ab[1]);
    F.sitter(g, X, Y, h, '#45383c', 'rgba(255,236,200,.85)', 0, { lean: .06 * near });
  }
  // ----- the doves, and the rings of their words and his -----
  for (const o of dv) {
    const s = o.S * (o.fly ? .42 : .4) * (o.pos[2] > 20 ? 1.5 : 1), flap = t * 16 + p * 300 + o.i * 1.3;
    const male = o.i === 1, cooA = bellK(p, .065, .125), cooT = Math.max(bellK(p, .13, .148), bellK(p, .165, .18));
    const display = male ? bellK(p, .258, .31) : 0, bow = display * Math.max(0, Math.sin(t * 3 + p * 120)) ** 2;
    const puff = o.fly ? 0 : Math.max(cooA, cooT, display) * (.6 + .4 * Math.sin(t * 6 + o.i));
    dove(g, o.X, o.Y, s, { fly: o.fly, dir: o.dir, flap, puff, bow, lit: .7 });
    if (!o.fly) {
      const thx = o.X + o.dir * s * .18, thy = o.Y - s * .5, a = Math.max(cooA, cooT, display);
      rings(g, thx, thy, o.dir > 0 ? -.35 : Math.PI + .35, s * 1.1, '255,252,244', a * .85, (t * .7 + o.i * .5) % 1);
    }
  }
  if (hand && dv.length === 2 && !dv[0].fly) { // his answer: thin rings from his raised sleeve toward the pair (never about his head)
    const a = Math.max(bellK(p, .145, .168), bellK(p, .178, .2)), mx = (dv[0].X + dv[1].X) / 2, my = dv[0].Y - dv[0].S * .2;
    rings(g, hand[0], hand[1], Math.atan2(my - hand[1], mx - hand[0]), Math.hypot(mx - hand[0], my - hand[1]) * .3, '236,230,216', a * .75, (t * .7) % 1);
  }
  light(g, c, t, F);
}

// ---------- the second half of II: through Abu Basir's eyes ----------
function pov(g, W, Hh, p, t, st, F, K, wide) {
  const Fo = wide ? W * .62 : W * 1.15, up = ease.io(seg(p, .835, .862)), down = ease.io(seg(p, .872, .897)), lift = up * (1 - down);
  const yaw = .1, EX0 = 0, EY = 1.02 + 10 * lift, EZ = 3.0 - 4 * lift;
  const CY = mix(mix(Hh * (wide ? 1.06 : 1.0), Hh * .4, up), Hh * (wide ? .5 : .56), down);
  const c0 = K.cam(W, Hh, Fo, CY, EX0, EY, EZ, yaw), EX = c0.aim(BQ[0], BQ[1], (wide ? .36 : .5) * W);
  const c = K.cam(W, Hh, Fo, CY, EX, EY, EZ, yaw);
  // the sun's place on the screen
  const ca = Math.cos(yaw), sa = Math.sin(yaw), zr = -SUN[0] * sa + SUN[2] * ca, sx = c.CX + (SUN[0] * ca + SUN[2] * sa) / zr * Fo, sy = CY - SUN[1] / zr * Fo;
  set(g, c, st, F, K, { glare: sx / W });
  g.globalCompositeOperation = 'lighter';
  F.glow(g, sx, sy, Math.min(W, Hh) * .9, '255,236,196', .55); F.glow(g, sx, sy, Math.min(W, Hh) * .22, '255,248,230', .9);
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#fffbf0'; g.beginPath(); g.arc(sx, sy, Math.min(W, Hh) * .035, 0, TAU); g.fill();
  if (c.pj(BQ[0], 0, BQ[1])) { const h = c.S * 1.75; Holy.draw(g, { who: 'baqir', pose: 'sit', x: c.X, y: c.Y, h, t, amb: .9, seed: 3 }); }
  light(g, c, t, F);
  // the eyes: the dark opens (first too bright), then closes again
  const open = smooth(seg(p, .8, .845)) * (1 - smooth(seg(p, .955, .99)));
  const glare = (1 - smooth(seg(p, .81, .865))) * open;
  if (glare > 0) { g.fillStyle = `rgba(255,250,238,${(.75 * glare).toFixed(3)})`; g.fillRect(0, 0, W, Hh); }
  if (open < 1) {
    const r = open * Math.hypot(W, Hh) * .62, cx = W * (wide ? .42 : .5), cy = Hh * .5;
    if (r < 1) { g.fillStyle = '#05060a'; g.fillRect(0, 0, W, Hh); } else {
      const q = g.createRadialGradient(cx, cy, r * .55, cx, cy, r); q.addColorStop(0, 'rgba(5,6,10,0)'); q.addColorStop(1, 'rgba(5,6,10,1)');
      g.fillStyle = q; g.fillRect(0, 0, W, Hh);
    }
  }
}
})();
