(() => {
// أمّه والجدار (al-Kafi 1:469 h1: Abu al-Sabbah al-Kinani from al-Baqir). A courtyard in Medina by day, seen through a
// pinhole camera in metres (x across, y up, z away) that may turn (yaw), as in kuttab.js; the faceless figure kit from
// S.siraj.F (siraj.js loads first). His mother is a veiled silhouette with NO disc (veiled() below); the boy al-Baqir and
// his father al-Sajjad only by Holy.draw. No face is ever drawn.
// The long wall runs away from the viewer on the left, lit by the sun at the viewer's right shoulder; she sits at its
// foot, the boy stands in the courtyard («وسمعنا»: he is there). The wall cracks round a stretch above her («فتصدّع»),
// the crash («هدّة»): the frame shakes, dust bursts out; the stretch breaks loose and leans out over her; she raises her
// hand to it («فقالت بيدها»); it stops in the air, its foot lifted off the stub, the dust and a few fragments held with
// it. She rises and walks along under it and past its end, then across the courtyard and in at the house door; the
// camera goes on to the gate, where his father gives alms for her. The stretch is left hanging (the text ends at
// «حتّى جازته»: no fall is drawn).
//   -.05–.19 she sits, the boy near     .19–.29 the cracks run     .29–.34 the crash     .33–.43 it leans out and stops
//   .36–.4 her hand     .5–.54 she rises     .54–.745 she walks under it, past its end, and away to the door
//   .7–.86 the camera to the gate     .78–.88 al-Sajjad comes to the gate     .86–1 two poor men come in turn; he gives
// Invented: the courtyard and its measures, the sun's place, the houses, hills and palms beyond, her mat, the jar, the
// stretch's size and lean, the dust and fragments held in the air, her path and the door she goes in by, the gate, the
// purse, the two poor men and the glints of gold.
const R = rng(46901);
const nrm = (x, y, z) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; };
const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const bell = (p, a, b) => Math.sin(Math.PI * c01((p - a) / (b - a)));

// ================= the kit, shared with hadil.js (S.jidar.K) =================
// a pinhole camera: eye (EX, EY, EZ), focal Fo px, horizon CY, yaw a (a > 0 turns the view toward -x)
function cam(W, Hh, Fo, CY, EX, EY, EZ, a = 0) {
  const ca = Math.cos(a), sa = Math.sin(a), c = { W, Hh, Fo, CX: W / 2, CY, EX, EY, EZ, X: 0, Y: 0, S: 0 };
  c.dep = (x, z) => -(x - EX) * sa + (z - EZ) * ca;
  c.pj = (x, y, z) => { const dx = x - EX, dz = z - EZ, zr = -dx * sa + dz * ca; if (zr < .25) return false; c.S = Fo / zr; c.X = c.CX + (dx * ca + dz * sa) * c.S; c.Y = CY + (EY - y) * c.S; return true; };
  c.P = (x, y, z) => (c.pj(x, y, z) ? [c.X, c.Y] : null);
  // where the eye must stand so that the ground point (x, z) falls at screen x = sx
  c.aim = (x, z, sx) => { const t = (sx - c.CX) / Fo, dz = z - EZ; return x - dz * (t * ca - sa) / (ca + t * sa); };
  return c;
}
function shape(g, pts) { if (pts.length < 3 || pts.some((v) => !v)) return false; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); return true; }
function partial(pts, k) { // the first fraction k of a polyline, by length
  if (k <= 0) return []; if (k >= 1) return pts;
  const d = []; let L = 0; for (let i = 1; i < pts.length; i++) { d.push(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); L += d[i - 1]; }
  let left = L * k; const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) { if (left >= d[i - 1]) { out.push(pts[i]); left -= d[i - 1]; } else { const f = left / d[i - 1]; out.push([mix(pts[i - 1][0], pts[i][0], f), mix(pts[i - 1][1], pts[i][1], f)]); break; } }
  return out;
}
// the sky by day, the far hills in haze, and a hazy far ground under the horizon (seen through gaps and gates)
function sky(g, c, o = {}) {
  const { W, Hh, CY } = c;
  let q = g.createLinearGradient(0, 0, 0, CY); q.addColorStop(0, o.top || '#86a8c2'); q.addColorStop(.6, o.mid || '#c4cfcd'); q.addColorStop(1, o.hor || '#eadfc6');
  g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
  const gx = (o.glare ?? 1.05) * W; q = g.createRadialGradient(gx, -Hh * .08, 0, gx, -Hh * .08, W * .75); q.addColorStop(0, 'rgba(255,248,226,.85)'); q.addColorStop(1, 'rgba(255,248,226,0)'); g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
  q = g.createLinearGradient(0, CY, 0, Hh); q.addColorStop(0, '#dcc8a4'); q.addColorStop(1, '#c7a77a'); g.fillStyle = q; g.fillRect(0, CY, W, Hh - CY);
  [[3600, '#b9bdb8', 120, 1.3], [2400, '#c9c4b4', 70, .4]].forEach(([D, col, hh, ph]) => { // two ridges, far and nearer
    g.fillStyle = col; g.beginPath(); g.moveTo(0, CY + 2);
    for (let X = 0; X <= W + 12; X += 12) { const wx = (X - c.CX) / c.Fo * D + c.EX; g.lineTo(X, CY + c.Fo / D * (c.EY - hh * (.55 + .3 * Math.sin(wx * .0013 + ph) + .15 * Math.sin(wx * .0051 + ph * 3)))); }
    g.lineTo(W, CY + 2); g.closePath(); g.fill();
  });
}
const SHD = [124, 102, 114], LIT = [232, 194, 144], HZ = [222, 214, 198];
const lightCol = (base, k) => lerp3(lerp3(base, SHD, .62), base, c01(k));
// houses beyond the walls: boxes {x0, x1, z, d, h, tone}; the front (facing -z) and the side the eye can see. Far to near.
function houses(g, c, list, sun, rim = 0) {
  for (const b of list) {
    const a = c.P(b.x0, 0, b.z), e = c.P(b.x1, b.h, b.z); if (!a || !e) continue;
    if (Math.max(a[0], e[0]) < -40 || Math.min(a[0], e[0]) > c.W + 40) continue;
    const fog = .85 * (1 - Math.exp(-Math.max(0, c.dep((b.x0 + b.x1) / 2, b.z)) / 60)), base = lerp3([206, 164, 116], [230, 196, 146], b.tone);
    const side = b.x1 < c.EX ? 1 : b.x0 > c.EX ? -1 : 0;
    if (side) {
      const xs = side > 0 ? b.x1 : b.x0, p0 = c.P(xs, 0, b.z), p1 = c.P(xs, b.h, b.z), p2 = c.P(xs, b.h, b.z + b.d), p3 = c.P(xs, 0, b.z + b.d);
      if (shape(g, [p0, p1, p2, p3])) { g.fillStyle = css(lerp3(lightCol(base, side > 0 ? sun[0] : -sun[0]), HZ, fog)); g.fill(); }
    }
    g.fillStyle = css(lerp3(lightCol(base, -sun[2] + .15), HZ, fog)); g.fillRect(a[0], e[1], e[0] - a[0], a[1] - e[1]);
    if (c.EY > b.h + .2) { const t0 = c.P(b.x0, b.h, b.z), t1 = c.P(b.x1, b.h, b.z), t2 = c.P(b.x1, b.h, b.z + b.d), t3 = c.P(b.x0, b.h, b.z + b.d); if (shape(g, [t0, t1, t2, t3])) { g.fillStyle = css(lerp3(lerp3(base, [250, 226, 186], .25 * sun[1]), HZ, fog)); g.fill(); } } // the roof, seen from above
    if (rim) { g.fillStyle = `rgba(255,242,214,${(rim * (1 - fog * .6)).toFixed(3)})`; g.fillRect(a[0], e[1], e[0] - a[0], Math.max(1, .05 * c.S)); } // the sun on the parapet's top edge
    const s = c.S; if (s < 2) continue;
    g.fillStyle = css(lerp3([150, 112, 80], HZ, fog), .5); g.fillRect(a[0], e[1], e[0] - a[0], Math.max(1, .12 * s)); // the parapet's shade
    g.fillStyle = css(lerp3([96, 66, 46], HZ, fog)); for (let x = b.x0 + .3; x < b.x1 - .2; x += .6) g.fillRect(a[0] + (x - b.x0) * s, e[1] + .4 * s, Math.max(1, .09 * s), Math.max(1, .09 * s)); // beam ends
    if (b.win && b.x1 - b.x0 > 2.5) { g.fillStyle = css(lerp3([70, 48, 36], HZ, fog)); g.fillRect(a[0] + (b.x1 - b.x0) * b.win * s, e[1] + 1.1 * s, .5 * s, .6 * s); }
  }
}
function palms(g, c, list, spr) { // [x, z, h, v] far to near; spr[v][0 near, 1 far]
  for (const [x, z, h, v] of list) {
    if (!c.pj(x, 0, z)) continue; const ph = h * c.S; if (c.X < -ph || c.X > c.W + ph) continue;
    const d = c.dep(x, z); g.globalAlpha = 1 - (1 - Math.exp(-d / 60)) * .3; g.drawImage(spr[v][d > 40 ? 1 : 0], c.X - ph * .4, c.Y - ph, ph * .8, ph); g.globalAlpha = 1;
  }
}
// one face of a mud-brick wall. M(u, y) maps a point of the face (u along it, y up, metres) to the screen (or null).
// o: lit 0..1, tone, seed, strips (for a face that runs away from the eye), merl (merlons), stains
function face(g, M, u0, u1, h, o) {
  const k = o.lit, col = lerp3(lightCol(LIT, k), [214, 170, 120], (o.tone || 0) * .3), n = o.strips || 1, du = (u1 - u0) / n, r = rng(o.seed || 7);
  for (let i = 0; i < n; i++) {
    const ua = u0 + du * i, ub = Math.min(u1, ua + du * 1.04), a = M(ua, 0), b = M(ua, h), e = M(ub, h), f = M(ub, 0);
    if (!a || !b || !e || !f) continue;
    const q = g.createLinearGradient(0, b[1], 0, a[1]);
    q.addColorStop(0, css(lerp3(col, [252, 230, 192], .2 * k))); q.addColorStop(.75, css(col)); q.addColorStop(1, css(lerp3(col, [110, 78, 60], .4)));
    g.fillStyle = q; shape(g, [a, b, e, f]); g.fill();
  }
  const quad = (ua, ub, ya, yb) => shape(g, [M(ua, ya), M(ua, yb), M(ub, yb), M(ub, ya)]);
  for (let i = 0; i < (o.patches ?? Math.ceil((u1 - u0) / 3)); i++) { // patches of newer and older plaster
    const ua = u0 + r() * (u1 - u0), w = .8 + r() * 2.4, ya = .4 + r() * (h - 1.4), hh = .4 + r() * .9;
    if (quad(ua, Math.min(u1, ua + w), ya, Math.min(h - .15, ya + hh))) { g.fillStyle = r() < .5 ? `rgba(255,240,214,${(.06 + .06 * k).toFixed(3)})` : 'rgba(120,84,60,.06)'; g.fill(); }
  }
  g.strokeStyle = 'rgba(110,78,56,.13)'; g.lineWidth = 1; // the courses of brick under the plaster
  for (let y = .34; y < h - .2; y += .34) { const a = M(u0, y), b = M(u1, y); if (a && b) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
  for (let i = 0; i < (o.stains ?? 3); i++) { // rain stains down from the top
    const ua = u0 + r() * (u1 - u0), w = .15 + r() * .3, yb = h - .9 - r() * .9, a = M(ua, h - .12), b = M(ua, yb);
    if (a && b && quad(ua, Math.min(u1, ua + w), yb, h - .12)) { const q = g.createLinearGradient(0, a[1], 0, b[1]); q.addColorStop(0, 'rgba(96,70,52,.22)'); q.addColorStop(1, 'rgba(96,70,52,0)'); g.fillStyle = q; g.fill(); }
  }
  for (let i = 0; i < n; i++) { // the damp at the foot
    const ua = u0 + du * i, ub = Math.min(u1, ua + du * 1.04), a = M(ua, .55), b = M(ua, 0); if (!a || !b) continue;
    const q = g.createLinearGradient(0, a[1], 0, b[1]); q.addColorStop(0, 'rgba(100,70,52,0)'); q.addColorStop(1, 'rgba(100,70,52,.38)');
    g.fillStyle = q; if (quad(ua, ub, 0, .55)) g.fill();
  }
  if (quad(u0, u1, h - .13, h)) { g.fillStyle = css(lerp3(col, [255, 238, 205], .25 + .2 * k)); g.fill(); } // the coping, catching the light
  if (quad(u0, u1, h - .17, h - .13)) { g.fillStyle = 'rgba(90,60,44,.3)'; g.fill(); }
  if (o.merl) {
    g.fillStyle = css(lerp3(col, [255, 238, 205], .15));
    for (let u = u0 + .12; u < u1 - .3; u += .62) { const pts = [M(u, h), M(u, h + .22), M(u + .15, h + .36), M(u + .3, h + .22), M(u + .3, h)]; if (shape(g, pts)) g.fill(); }
  }
}
// a soft round patch of pale dust (normal blending), from the siraj glow sprites
function puff(g, F, x, y, r, a) { if (r > .5 && a > .005) F.glow(g, x, y, r, '236,218,190', a); }
// spoken words, cut from a checked caption: ink with a pale halo (as kuttab.js)
function say(g, txt, x, y, size, a) {
  if (a <= 0) return;
  g.save(); g.globalAlpha = Math.min(1, a); g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.font = `700 ${size}px ${FONT.naskh}`; g.lineWidth = size * .34; g.strokeStyle = 'rgba(252,244,226,.88)'; g.strokeText(txt, x, y); g.fillStyle = '#2a1a0e'; g.fillText(txt, x, y);
  g.restore();
}
// his mother: a veiled silhouette, head to foot in one dark cloak; no face, no disc. h = her standing height in px.
// o.k 0 seated → 1 standing; o.ph walk phase (o.walk 1); o.arm [dx, dy] a raised hand in units of h; dir ±1
const VST = [[-.22, 0], [-.2, -.28], [-.17, -.55], [-.16, -.72], [-.13, -.8], [-.09, -.86], [-.085, -.93], [-.03, -.995], [.04, -.995], [.085, -.93], [.09, -.86], [.13, -.8], [.17, -.72], [.18, -.55], [.2, -.28], [.23, 0]];
const VSI = [[-.33, 0], [-.32, -.1], [-.22, -.2], [-.17, -.33], [-.135, -.43], [-.09, -.5], [-.085, -.565], [-.03, -.63], [.04, -.63], [.085, -.565], [.09, -.5], [.135, -.43], [.17, -.33], [.22, -.2], [.32, -.1], [.33, 0]];
function veiled(g, F, x, y, h, dir, o, col, rim) {
  const k = o.k ?? 1, s = o.walk ? Math.sin(o.ph || 0) : 0, bob = o.walk ? Math.abs(s) * .012 : 0;
  const pts = VST.map(([a, b], i) => { const [c, d] = VSI[i]; let X = mix(c, a, k); const Y = mix(d, b, k) + (b < -.3 ? bob : 0); if (b > -.3) X += s * .035 * (1 + b / .3); return [X, Y]; });
  pts[0][0] += s * .03; pts[15][0] += s * .03;
  const path = new Path2D(); F.blob(path, pts);
  if (o.arm) { const sh = [.1, mix(-.47, -.78, k)], hd = o.arm; F.limb(path, [sh, [mix(sh[0], hd[0], .5) + .04, mix(sh[1], hd[1], .5) + .02], hd], [.058, .05, .04]); path.moveTo(hd[0] + .04, hd[1]); path.arc(hd[0], hd[1], .04, 0, TAU); }
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate((o.rx ?? .02) * dir, -.008); g.fillStyle = rim; g.fill(path); g.restore(); }
  g.fillStyle = col; g.fill(path);
  if (h > 50) { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.2 / h; g.beginPath(); g.moveTo(-.05, mix(-.5, -.8, k)); g.quadraticCurveTo(-.08, mix(-.25, -.4, k), mix(-.14, -.1, k) + s * .02, -.01); g.moveTo(.06, mix(-.46, -.76, k)); g.quadraticCurveTo(.1, mix(-.24, -.38, k), mix(.16, .12, k) + s * .02, -.01); g.stroke(); }
  g.restore();
}
const groundShadow = (g, c, x, z, w, hgt, sun) => { // a figure's shadow on the floor, away from the sun
  const kx = -sun[0] / sun[1] * hgt, kz = -sun[2] / sun[1] * hgt;
  return shape(g, [c.P(x - w, 0, z), c.P(x + w, 0, z), c.P(x + w + kx, 0, z + kz), c.P(x - w + kx, 0, z + kz)]);
};
const K = { cam, shape, partial, sky, houses, palms, face, puff, say, veiled, groundShadow, lightCol, lerp3, css, bell, nrm, LIT, SHD, HZ };

// ================= the set =================
const SUN = nrm(.6, .65, -.45); // toward the sun: high, at the viewer's right shoulder
const HW = 3.2, ZF = 26, XR = 14; // the long wall (x = 0) and its height, the far wall (z = ZF), the house front (x = XR)
const GATE = [7.2, 9.6, 2.9], DOOR = [19.3, 20.5, 2.2]; // the gate in the far wall; the house door in the house front
const M0 = [.75, 7.2], BOY0 = [3.3, 8.6], BOY1 = [6.75, 24.9], SAJ0 = [13.3, 19.9], SAJ1 = [7.7, 24.75];
const WALKM = [[.75, 7.2], [1.05, 11.4], [5.5, 15.4], [13.55, 19.9]]; // her way: under the stretch, past its end, to the door
// the stretch that breaks: its two side cracks (foot to top) and the crack at its foot (right to left), u = z on the wall
const JL = [[4.62, .18], [4.48, .52], [4.74, .92], [4.58, 1.32], [4.86, 1.74], [4.76, 2.12], [4.98, 2.52], [4.88, 2.9], [5.06, HW]];
const JR = [[9.62, .24], [9.76, .6], [9.5, 1.02], [9.68, 1.46], [9.42, 1.86], [9.56, 2.3], [9.36, 2.74], [9.5, HW]];
const JB = [[9.62, .24], [9.1, .32], [8.4, .17], [7.7, .3], [7, .15], [6.3, .27], [5.6, .13], [5, .25], [4.62, .18]];
const SEC = [...JL, ...JR.slice().reverse(), ...JB.slice(1, -1)];
const BR = [[[4.98, 2.52], [4.4, 2.82], [3.95, 2.76], [3.6, 2.98]], [[9.42, 1.86], [10.1, 1.62], [10.5, 1.74]], [[4.74, .92], [4.1, .7], [3.8, .78]], [[9.56, 2.3], [10.3, 2.56]]];
const TH = 20 * Math.PI / 180, LIFT = .22; // how far it leans, how far its foot lifts
// the dust of the crash and the fragments of the coping, from points on the cracks
const along = (P) => { const u = R(), i = Math.min(P.length - 2, (u * (P.length - 1)) | 0), f = u * (P.length - 1) - i; return [mix(P[i][0], P[i + 1][0], f), mix(P[i][1], P[i + 1][1], f)]; };
const PUFF = Array.from({ length: 64 }, () => { const s = R(), [u, y] = along(s < .4 ? JL : s < .8 ? JR : JB); return { u, y, vx: .3 + R() * 1.4, vy: (R() - .25) * 1.1, vz: (R() - .5) * 1.2, r: .18 + R() * .5, a: .22 + R() * .3 }; });
const GRIT = Array.from({ length: 34 }, () => { const s = R(), [u, y] = along(s < .45 ? JL : s < .9 ? JR : JB); return { u, y, vx: .4 + R() * 1.6, vy: (R() - .1) * 1.2, vz: (R() - .5) * 1.4, r: .012 + R() * .022 }; });
const FRAG = Array.from({ length: 8 }, (_, i) => ({ u: 5.3 + i * .55 + R() * .3, vx: .5 + R() * .8, dy: 1 + R() * .9, w: .1 + R() * .12, h: .07 + R() * .06, rot: (R() - .5) * 2 }));
const MOTES = Array.from({ length: 60 }, () => [R(), R(), R(), R() * TAU]);
// beyond the walls: houses to the left (behind the long wall), behind the far wall, across the lane, behind the house front
const HOUSES = [];
for (let i = 0; i < 70; i++) {
  const zone = i % 3, w = 3 + R() * 5, d = 4 + R() * 5, h = 4 + R() * 4.5;
  const [x, z] = zone === 0 ? [-6 - R() * 40, 2 + R() * 70] : zone === 1 ? [-20 + R() * 60, 34 + R() * 50] : [XR + 3 + R() * 40, 4 + R() * 60];
  HOUSES.push({ x0: x, x1: x + w, z, d, h, tone: R(), win: R() < .5 ? .2 + R() * .5 : 0 });
}
const LANE = []; for (let x = -1; x < 18;) { const w = 3 + R() * 3.5; LANE.push({ x0: x, x1: x + w, z: 30.4, d: 6, h: 5.2 + R() * 2.2, tone: R(), win: .2 + R() * .5 }); x += w; }
HOUSES.sort((a, b) => b.z - a.z);
const PALMS = Array.from({ length: 16 }, () => { const s = R(); return [s < .35 ? -14 - R() * 50 : -24 + R() * 70, s < .35 ? 24 + R() * 60 : 40 + R() * 60, 10 + R() * 7, (R() * 3) | 0]; }).sort((a, b) => b[1] - a[1]);
const POOR = [{ t0: .86, give: .9 }, { t0: .915, give: .955 }]; // two poor men, in turn

S.jidar = {
  K,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const F = S.siraj && S.siraj.F; if (!F || !window.Holy) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    if (!st.spr) { st.spr = [0, 1, 2].map((v) => [F.palmSprite(v, '#6f6a48'), F.palmSprite(v, '#9a967a')]); st.near = F.palmSprite(1, '#4e4a2c'); st.pat = g.createPattern(grainTile(), 'repeat'); }
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    draw(g, W, Hh, p, t, st, F, wide);
  },
};

function draw(g, W, Hh, p, t, st, F, wide) {
  // ----- the camera: on her by the wall, a slow push; then across the courtyard to the gate -----
  const Fo = wide ? Math.min(Hh * 1.12, W * .8) : W * 1.25, CY = Hh * (wide ? .5 : .62);
  const yaw = wide ? .2 : .16, push = smooth(seg(p, -.05, .5)), mv = ease.io(seg(p, .7, .86));
  const EZa = mix(-1.4, -.2, push), EZb = 13.4, EY = mix(1.5, 1.6, mv);
  const ca = cam(W, Hh, Fo, CY, 0, EY, EZa, yaw), EXa = ca.aim(M0[0], M0[1], (wide ? .3 : .42) * W);
  const cb = cam(W, Hh, Fo, CY, 0, EY, EZb, yaw * .4), EXb = cb.aim(SAJ1[0] + .4, SAJ1[1], (wide ? .34 : .5) * W);
  const shake = bell(p, .29, .36), sx = shake * Math.sin(p * 2300) * (wide ? 7 : 5), sy = shake * Math.cos(p * 3100) * (wide ? 5 : 4);
  const c = cam(W, Hh, Fo, CY + sy, mix(EXa, EXb, mv), EY, mix(EZa, EZb, mv), mix(yaw, yaw * .4, mv));
  c.CX += sx;
  const { P } = c, z0 = c.EZ + .4;
  // ----- the sky, the hills, the town beyond -----
  sky(g, c, { glare: 1.05 });
  houses(g, c, HOUSES, SUN); palms(g, c, PALMS, st.spr);
  // ----- the courtyard floor: beaten earth in the sun -----
  const fl = [P(0, 0, z0), P(XR, 0, z0), P(XR, 0, ZF), P(0, 0, ZF)];
  if (shape(g, fl)) {
    const q = g.createLinearGradient(0, CY, 0, Hh); q.addColorStop(0, '#e6cc9c'); q.addColorStop(.35, '#ddbd88'); q.addColorStop(1, '#c99f6c'); g.fillStyle = q; g.fill();
    g.save(); g.clip(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .22; g.fillStyle = st.pat; g.fillRect(0, 0, W, Hh); g.restore();
  }
  { const r = rng(91); for (let i = 0; i < 260; i++) { const x = .3 + r() * (XR - .6), z = 1 + r() * (ZF - 1.5), a = r(), b = r(); if (z < z0 || !c.pj(x, 0, z)) continue; const l = Math.min(26, c.S * (.05 + a * .12)); g.fillStyle = b < .5 ? 'rgba(120,84,52,.25)' : 'rgba(255,242,214,.3)'; g.fillRect(c.X - l / 2, c.Y, l, Math.max(.6, c.S * .012)); } }
  // the house front's shadow on the floor (laid with multiply)
  const kx = -SUN[0] / SUN[1], kz = -SUN[2] / SUN[1];
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(178,150,150)';
  if (shape(g, [P(XR, 0, z0), P(XR, 0, ZF), P(XR + 4.4 * kx, 0, ZF), P(XR + 4.4 * kx, 0, z0)])) g.fill();
  if (c.EZ < 2.2) { g.fillStyle = 'rgb(186,160,164)'; if (shape(g, [P(.2, 0, z0), P(9, 0, z0), P(5.6, 0, 2.9), P(3.6, 0, 3.4), P(.2, 0, 3.1)])) g.fill(); } // the shade of a house behind the viewer
  g.restore();
  // ----- the far wall and its gate; through the gate, the lane and the houses across it -----
  const Mf = (u, y) => P(u, y, ZF);
  face(g, Mf, 0, XR, 3.7, { lit: .55, tone: .3, seed: 3, merl: true, patches: 6 });
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(178,150,150)'; // the house front's shadow on it
  if (shape(g, [Mf(XR + 4.4 * kx, 0), Mf(XR, 0), Mf(XR, 3.7), Mf(XR - .7 / 1.08, 3.7)])) g.fill(); g.restore();
  const gp = [Mf(GATE[0], 0), Mf(GATE[0], GATE[2]), Mf(GATE[1], GATE[2]), Mf(GATE[1], 0)];
  if (shape(g, gp)) {
    g.save(); g.clip();
    g.fillStyle = '#d8c09a'; g.fillRect(0, 0, W, Hh);
    if (shape(g, [P(-2, 0, ZF), P(18, 0, ZF), P(18, 0, 30.4), P(-2, 0, 30.4)])) { g.fillStyle = '#e4c896'; g.fill(); }
    if (shape(g, [P(-2, 0, ZF), P(18, 0, ZF), P(18, 0, ZF + 3.7 * kz), P(-2, 0, ZF + 3.7 * kz)])) { g.fillStyle = '#a3887a'; g.fill(); } // the far wall's shadow in the lane
    houses(g, c, LANE, SUN);
    if (shape(g, [P(8.1, 0, 30.4), P(8.1, 2.2, 30.4), P(9.2, 2.2, 30.4), P(9.2, 0, 30.4)])) { g.fillStyle = '#4a3222'; g.fill(); } // a door across the lane
    if (shape(g, [P(-2, 0, 30.4), P(18, 0, 30.4), P(18, .5, 30.4), P(-2, .5, 30.4)])) { g.fillStyle = 'rgba(120,84,60,.3)'; g.fill(); }
    figures(g, c, p, t, st, F, (f) => f.z > ZF);
    g.restore();
    // the jambs, the lintel, the two leaves standing open into the courtyard
    g.strokeStyle = 'rgba(70,46,30,.55)'; g.lineWidth = Math.max(1, .06 * c.S); shape(g, gp); g.stroke();
    if (shape(g, [Mf(GATE[0] - .15, GATE[2]), Mf(GATE[0] - .15, GATE[2] + .2), Mf(GATE[1] + .15, GATE[2] + .2), Mf(GATE[1] + .15, GATE[2])])) { g.fillStyle = '#5e4128'; g.fill(); }
    [[GATE[0], 1], [GATE[1], -1]].forEach(([x, s]) => { const lf = [P(x, 0, ZF), P(x, GATE[2] - .05, ZF), P(x + s * .32, GATE[2] - .05, ZF - 1.13), P(x + s * .32, 0, ZF - 1.13)]; if (shape(g, lf)) { const q = g.createLinearGradient(lf[0][0], 0, lf[2][0], 0); q.addColorStop(0, '#3e2a1a'); q.addColorStop(1, s > 0 ? '#5c3f26' : '#6e4c2e'); g.fillStyle = q; g.fill(); } });
  }
  // ----- the house front on the right, in its own shade, with its door -----
  const Mh = (u, y) => P(XR, y, u);
  face(g, Mh, z0, ZF, 4.4, { lit: 0, tone: .5, seed: 5, strips: 8, merl: true, patches: 5 });
  if (shape(g, [Mh(DOOR[0], 0), Mh(DOOR[0], DOOR[2]), Mh(DOOR[1], DOOR[2]), Mh(DOOR[1], 0)])) { g.fillStyle = '#2a1c14'; g.fill(); }
  if (shape(g, [Mh(DOOR[0] - .1, DOOR[2]), Mh(DOOR[0] - .1, DOOR[2] + .14), Mh(DOOR[1] + .1, DOOR[2] + .14), Mh(DOOR[1] + .1, DOOR[2])])) { g.fillStyle = '#4a3220'; g.fill(); }
  if (shape(g, [Mh(15.2, 2.5), Mh(15.2, 3.2), Mh(15.9, 3.2), Mh(15.9, 2.5)])) { g.fillStyle = '#2e2018'; g.fill(); }
  // ----- the long wall: its cracks, the hole, the stretch hanging in the air -----
  const Mw = (u, y) => P(0, y, u);
  const kc = seg(p, .19, .29), kb = seg(p, .25, .3), fall = seg(p, .33, .41), settle = seg(p, .41, .46);
  const th = TH * (fall < 1 ? fall * fall : 1 + .07 * Math.sin(settle * Math.PI * 2.2) * (1 - settle)), lift = LIFT * smooth(seg(p, .36, .46));
  const broken = p > .33;
  const wz0 = Math.max(-6, z0);
  face(g, Mw, wz0, ZF, HW, { lit: .62, seed: 11, strips: 14, patches: 9, stains: 6 });
  const mid = c.P(0, 1.6, 7) && c.S;
  // the cracks: dark gashes with a lit lower lip, running down from the top, the foot crack last
  const gash = (pts, w) => { const s = pts.map(([u, y]) => Mw(u, y)); if (s.length < 2 || s.some((v) => !v)) return; g.beginPath(); g.moveTo(s[0][0], s[0][1]); s.slice(1).forEach((v) => g.lineTo(v[0], v[1])); g.strokeStyle = 'rgba(255,236,204,.55)'; g.lineWidth = w * .8; g.save(); g.translate(0, w * .5); g.stroke(); g.restore(); g.strokeStyle = '#2a1a12'; g.lineWidth = w; g.stroke(); };
  const cw = Math.max(1.2, (mid || 60) * .03);
  if (kc > 0) BR.forEach((b, i) => gash(partial(b, seg(kc, .3 + i * .12, 1)), cw * .6));
  if (kc > 0 && !broken) { gash(partial(JL.slice().reverse(), kc), cw); gash(partial(JR.slice().reverse(), kc), cw); if (kb > 0) { const m = JB.length >> 1; gash(partial(JB.slice(0, m + 1).reverse(), kb), cw); gash(partial(JB.slice(m), kb), cw); } }
  if (broken) {
    // the hole: the town beyond, the wall's broken edge and its stub
    if (shape(g, SEC.map(([u, y]) => Mw(u, y)))) {
      g.save(); g.clip(); sky(g, c, { glare: 1.05 }); houses(g, c, HOUSES.filter((b) => b.x1 < -2), SUN); palms(g, c, PALMS.filter(([x]) => x < -2), st.spr);
      const q = g.createLinearGradient(0, CY - (mid || 60) * 1.6, 0, CY + (mid || 60) * 1.5); q.addColorStop(0, 'rgba(60,40,40,0)'); q.addColorStop(1, 'rgba(60,40,40,.35)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
      g.restore();
    }
    const edge = (pts, xb, col) => { for (let i = 0; i < pts.length - 1; i++) { const [u0, y0] = pts[i], [u1, y1] = pts[i + 1]; if (shape(g, [P(0, y0, u0), P(0, y1, u1), P(xb, y1, u1), P(xb, y0, u0)])) { g.fillStyle = col; g.fill(); g.strokeStyle = col; g.lineWidth = 1; g.stroke(); } } };
    edge(JR, -.5, '#8a6448'); // the far edge of the hole, in its own shade
    for (let i = 0; i < JB.length - 1; i++) { const [u0, y0] = JB[i], [u1, y1] = JB[i + 1]; if (shape(g, [P(0, y0, u0), P(0, y1, u1), P(-.5, y1, u1), P(-.5, y0, u0)])) { g.fillStyle = '#c99a6c'; g.fill(); } } // the stub's broken top
    // the stretch, leaning out over her, lifted off its stub
    const sn = Math.sin(th), cs = Math.cos(th);
    const Ms = (u, y) => P(y * sn + lift * .2, lift + y * cs, u), Mb = (u, y) => P(y * sn - .5 * cs + lift * .2, lift + y * cs + .5 * sn, u);
    const sp = SEC.map(([u, y]) => Ms(u, y));
    // the light under it: the sun through the gap
    if (lift > .01) { const a = Ms(JB[0][0], JB[0][1]), b = Mw(JB[0][0], JB[0][1]), e = Ms(JB[JB.length - 1][0], JB[JB.length - 1][1]), f = Mw(JB[JB.length - 1][0], JB[JB.length - 1][1]); if (a && b && e && f) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,236,196,${(.5 * lift / LIFT).toFixed(3)})`; shape(g, [a, e, f, b]); g.fill(); g.restore(); } }
    for (let i = 0; i < JL.length - 1; i++) { const [u0, y0] = JL[i], [u1, y1] = JL[i + 1]; if (shape(g, [Ms(u0, y0), Ms(u1, y1), Mb(u1, y1), Mb(u0, y0)])) { g.fillStyle = '#7a5640'; g.fill(); g.strokeStyle = '#7a5640'; g.lineWidth = 1; g.stroke(); } } // its near broken edge
    if (shape(g, sp)) { g.save(); g.clip(); face(g, Ms, 4.3, 9.9, HW, { lit: .62 * cs - .5 * sn + .08, seed: 11, strips: 4, patches: 3, stains: 2 }); g.restore(); g.strokeStyle = 'rgba(42,26,18,.75)'; g.lineWidth = cw * .7; shape(g, sp); g.stroke(); }
  }
  // ----- what stands in the courtyard, far to near -----
  figures(g, c, p, t, st, F, (f) => f.z <= ZF, wide);
  // ----- the dust of the crash and the fragments, held in the air once it stops -----
  if (p > .29) {
    const kd = seg(p, .29, .46), e = ease.out(kd), hold = p > .46 ? 1 : 0;
    for (const o of PUFF) {
      const jit = hold * .03, x = o.vx * e + Math.sin(t * .5 + o.u) * jit, y = o.y + o.vy * e * .6 + Math.cos(t * .4 + o.y * 3) * jit, z = o.u + o.vz * e;
      if (!c.pj(x, y, z)) continue; puff(g, F, c.X, c.Y, o.r * (.4 + e) * c.S, o.a * (.35 + .65 * (1 - kd * .45)) * Math.min(1, kd * 6));
    }
    g.fillStyle = 'rgba(132,98,70,.7)';
    for (const o of GRIT) { const x = o.vx * e, y = o.y + o.vy * e - .7 * kd * kd, z = o.u + o.vz * e; if (!c.pj(x, Math.max(.02, y), z)) continue; g.beginPath(); g.arc(c.X, c.Y, Math.max(.7, o.r * c.S * .5), 0, TAU); g.fill(); }
    const kf = seg(p, .34, .43);
    if (kf > 0) for (const o of FRAG) {
      const x0 = HW * Math.sin(TH * .3) + .1, x = x0 + o.vx * kf, y = HW - .1 - o.dy * kf * kf + Math.sin(t * .6 + o.u) * .015 * hold, z = o.u;
      if (!c.pj(x, y, z)) continue; const s = c.S;
      g.save(); g.translate(c.X, c.Y); g.rotate(o.rot * kf); g.fillStyle = '#b48a62'; g.fillRect(-o.w * s / 2, -o.h * s / 2, o.w * s, o.h * s); g.fillStyle = 'rgba(255,236,200,.6)'; g.fillRect(-o.w * s / 2, -o.h * s / 2, o.w * s, Math.max(.6, o.h * s * .3)); g.restore();
    }
  }
  // ----- the light: motes in the sun, the glare from the right, a warm vignette -----
  g.globalCompositeOperation = 'lighter';
  for (const [u, v, w, ph] of MOTES) { const x = 1 + u * 9 + Math.sin(t * .3 + ph) * .3, z = c.EZ + 3 + v * 14, y = .3 + w * 2.8 + Math.sin(t * .5 + ph * 2) * .15; if (!c.pj(x, y, z)) continue; F.glow(g, c.X, c.Y, Math.max(1.3, .02 * c.S), '255,240,210', .4); }
  let q = g.createLinearGradient(W * .4, 0, W, 0); q.addColorStop(0, 'rgba(255,244,220,0)'); q.addColorStop(1, 'rgba(255,244,220,.2)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  g.globalCompositeOperation = 'source-over';
  q = g.createRadialGradient(W * .38, Hh * .58, Math.min(W, Hh) * .35, W * .38, Hh * .58, Math.hypot(W, Hh) * .72);
  q.addColorStop(0, 'rgba(46,28,16,0)'); q.addColorStop(1, 'rgba(46,28,16,.42)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
}

// where everyone is at p; then each drawn in depth order (only those `keep` accepts: inside the gate's clip or not)
function figures(g, c, p, t, st, F, keep, wide) {
  const L = [], P = c.P;
  // his mother: seated by the wall; her hand; she rises, walks along under the stretch and past it, and on to the door
  const rise = smooth(seg(p, .5, .54)), wk = seg(p, .54, .745), arm = smooth(seg(p, .36, .4)) * (1 - smooth(seg(p, .48, .52)));
  let mx = M0[0], mz = M0[1], ph = 0, mov = false;
  if (wk > 0) { const at = walkAt(WALKM, mix(wk, smooth(wk), .4)); mx = at[0]; mz = at[1]; ph = at[2] / .5 * Math.PI; mov = wk < 1; }
  const gone = smooth(seg(p, .735, .75));
  if (gone < 1) L.push({ z: mz, x: mx, f: () => {
    if (!c.pj(mx, 0, mz)) return; const h = c.S * 1.6, X = c.X, Y = c.Y;
    g.save(); g.globalAlpha = 1 - gone; g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(176,150,146)'; if (groundShadow(g, c, mx, mz, mix(.3, .2, rise), mix(.9, 1.6, rise), SUN)) g.fill(); g.restore();
    g.globalAlpha = 1 - gone;
    veiled(g, F, X, Y, h, mov && wk > .5 ? 1 : -1, { k: rise, walk: mov ? 1 : 0, ph, arm: arm > .01 ? [mix(.14, .24, arm), mix(-.42, -.84, arm)] : null, rx: .022 }, '#231c26', 'rgba(255,226,182,.78)');
    g.globalAlpha = 1;
  } });
  // the boy: near her in the sun; then across the courtyard to his father's side
  const bw = seg(p, .7, .86), bx = mix(BOY0[0], BOY1[0], smooth(bw)), bz = mix(BOY0[1], BOY1[1], smooth(bw)), bmov = bw > 0 && bw < 1;
  L.push({ z: bz, x: bx, f: () => {
    if (!c.pj(bx, 0, bz)) return; const h = c.S * 1.0;
    g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(176,150,146)'; if (groundShadow(g, c, bx, bz, .14, 1, SUN)) g.fill(); g.restore(); c.pj(bx, 0, bz);
    Holy.draw(g, { who: 'baqir', child: true, pose: bmov ? 'walk' : 'stand', x: c.X, y: c.Y, h, t, phase: (Math.hypot(bx - BOY0[0], bz - BOY0[1]) / .35) % 1, amb: .95, seed: 2 });
  } });
  // his father: from the house door to the gate, the purse in his hand; he gives to each man in turn
  const sw = seg(p, .78, .88);
  if (sw > 0) {
    const sx = mix(SAJ0[0], SAJ1[0], smooth(sw)), sz = mix(SAJ0[1], SAJ1[1], smooth(sw)), smov = sw < 1;
    const giving = Math.max(...POOR.map((o) => bell(p, o.give - .012, o.give + .03)));
    L.push({ z: sz, x: sx, f: () => {
      if (!c.pj(sx, 0, sz)) return; const h = c.S * 1.76, X = c.X, Y = c.Y;
      g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(176,150,146)'; if (groundShadow(g, c, sx, sz, .22, 1.76, SUN)) g.fill(); g.restore();
      const hand = [mix(.15, .3, giving), mix(-.5, -.55, giving)];
      Holy.draw(g, { who: 'sajjad', pose: smov ? 'walk' : 'stand', x: X, y: Y, h, t, phase: (Math.hypot(sx - SAJ0[0], sz - SAJ0[1]) / .55) % 1, amb: .95, seed: 5, arms: smov ? [] : [hand] });
      if (!smov) { const px = X + hand[0] * h, py = Y + hand[1] * h + h * .035; g.fillStyle = '#6a4426'; g.beginPath(); g.ellipse(px, py, h * .028, h * .034, 0, 0, TAU); g.fill(); g.fillStyle = '#8a5e36'; g.fillRect(px - h * .012, py - h * .045, h * .024, h * .014); st.hand = [px, py]; }
    } });
  }
  // the two poor men: from the lane through the gate, they stop before him, take, and go back out
  POOR.forEach((o, i) => {
    const kin = seg(p, o.t0, o.give - .01), kout = seg(p, o.give + .035, o.give + .085); if (kin <= 0 || kout >= 1) return;
    const z = kout > 0 ? mix(25.4, 29.4, smooth(kout)) : mix(29.4, 25.4, smooth(kin)), x = kout > 0 ? mix(8.85, 9.4, kout) : 8.85, mov = (kin > 0 && kin < 1) || kout > 0;
    const take = bell(p, o.give - .015, o.give + .035);
    L.push({ z, x, f: () => {
      if (!c.pj(x, 0, z)) return; const h = c.S * 1.7, X = c.X, Y = c.Y, lit = z > ZF + 3.7 * (-SUN[2] / SUN[1]);
      if (z < ZF) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(176,150,146)'; if (groundShadow(g, c, x, z, .2, 1.7, SUN)) g.fill(); g.restore(); }
      const lp = F.man(g, X, Y, h, kout > 0 ? 1 : -1, { pose: mov ? 1 : 0, ph: (kout > 0 ? kout * 4 : kin * 4) / .55 * Math.PI, lamp: take > .05 }, i ? '#5e4a3c' : '#4e4034', lit ? 'rgba(255,236,200,.9)' : 'rgba(255,226,182,.55)');
      if (lp && st.hand && take > 0) for (let k = 0; k < 4; k++) { // the glints of gold, from his hand to the man's
        const u = c01((seg(p, o.give - .01, o.give + .025) - k * .16) / .5); if (u <= 0 || u >= 1) continue;
        const gx = mix(st.hand[0], lp[0], u), gy = mix(st.hand[1], lp[1], u) - Math.sin(u * Math.PI) * h * .08;
        g.globalCompositeOperation = 'lighter'; F.glow(g, gx, gy, h * .045, '255,214,120', .9); g.globalCompositeOperation = 'source-over';
        g.fillStyle = '#f3d98f'; g.beginPath(); g.arc(gx, gy, Math.max(1.2, h * .009), 0, TAU); g.fill();
      }
    } });
  });
  // her mat at the wall's foot, and the jar
  L.push({ z: 9.5, x: 1.6, f: () => {
    const m = [P(.15, 0, 5.9), P(1.55, 0, 5.9), P(1.55, 0, 8.5), P(.15, 0, 8.5)]; if (!shape(g, m)) return;
    g.fillStyle = '#b48e58'; g.fill(); g.save(); g.clip(); g.strokeStyle = 'rgba(110,78,40,.4)'; g.lineWidth = 1;
    for (let z = 6; z < 8.5; z += .09) { const a = P(.15, 0, z), b = P(1.55, 0, z); if (a && b) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
    g.restore(); g.strokeStyle = '#8a6838'; g.lineWidth = Math.max(1, .03 * c.S); shape(g, m); g.stroke();
  } });
  L.push({ z: 15.4, x: .65, f: () => {
    if (!c.pj(.65, 0, 15.4)) return; const s = c.S, X = c.X, Y = c.Y;
    g.fillStyle = '#4a3020'; g.fillRect(X - .3 * s, Y - .42 * s, .6 * s, .07 * s); g.fillRect(X - .26 * s, Y - .42 * s, .05 * s, .42 * s); g.fillRect(X + .21 * s, Y - .42 * s, .05 * s, .42 * s);
    const q = g.createLinearGradient(X - .3 * s, 0, X + .3 * s, 0); q.addColorStop(0, '#6a4026'); q.addColorStop(.7, '#a8724a'); q.addColorStop(1, '#7a4c2e'); g.fillStyle = q;
    g.beginPath(); g.moveTo(X - .1 * s, Y - .4 * s); g.quadraticCurveTo(X - .4 * s, Y - .78 * s, X - .13 * s, Y - 1.1 * s); g.lineTo(X + .13 * s, Y - 1.1 * s); g.quadraticCurveTo(X + .4 * s, Y - .78 * s, X + .1 * s, Y - .4 * s); g.fill();
  } });
  L.filter((o) => keep(o)).sort((a, b) => c.dep(b.x, b.z) - c.dep(a.x, a.z)).forEach((o) => o.f());
}
// a point at arc-length fraction u along a polyline [[x, z], ...]: [x, z, distance walked]
function walkAt(P, u) {
  const L = []; let T = 0; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(l); T += l; }
  let s = c01(u) * T, i = 0; while (i < L.length - 1 && s > L[i]) { s -= L[i]; i++; }
  const k = L[i] ? s / L[i] : 0; return [mix(P[i][0], P[i + 1][0], k), mix(P[i][1], P[i + 1][1], k), T * c01(u)];
}
K.walkAt = walkAt;
})();
