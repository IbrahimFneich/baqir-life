(() => {
// الصندوق (al-Kafi 1:305, two reports: 'Isa b. 'Abd Allah from his father from his grandfather, and Isma'il b. Muhammad
// from al-Baqir). Two rooms in Medina, each a pinhole camera in metres (x across, y up, z away), painted by room()
// (exported as S.safat.kit for mina, which loads later). The figures are from S.siraj.F (faceless silhouettes); al-Sajjad
// and al-Baqir only by Holy.draw (who 'sajjad', 'baqir'). No face is ever drawn. al-Sajjad is drawn alive, lying with
// his head raised as he speaks; his death is never drawn: the first room is left on the chest going out at the door.
//  A (his father's room, afternoon): the sun comes in at a high window in the back wall and at the open door on the
//    left; al-Sajjad lies on a low bed along the back wall, his sons seated round; al-Baqir sits at his head, the chest
//    beside him. «يا محمّد هذا الصندوق اذهب به إلى بيتك»: four men come in at the door, lift the chest by its four rope
//    handles, low, and carry it out; al-Baqir rises and goes with it. The camera follows them into the door's light.
//  B (his own house, night): the chest stands against the wall, an oil lamp in a niche, moonlight at the door. His
//    brothers come in and claim their share; he answers; they go. The lid opens: books, rolled scrolls and a sheathed
//    blade; a warm light rises from them (art, not in the text). The camera comes down to the chest.
//   -.05–.2 A, his words .08–.2     .2–.26 the four come in     .26–.29 they lift     .29–.4 they carry it out, he follows
//   .38–.46 through the door's light into B     .46–.53 the brothers come     .53–.6 «أعطنا…»     .58–.65 «والله…»
//   .63–.7 they go     .68–.84 the camera comes down, the lid opens .72–.8     .8– the books, the scrolls, the blade
// Invented: both rooms (measures, the bed, the niche and lamp, the window, the reed mat, the palm-trunk beams, the doors),
// the hour of each, 5 sons in A, the chest (size, wood, iron bands, 4 rope handles at its ends), the carriers' look and path, 4
// brothers in B, the contents (9 books, 4 scrolls, one sheathed blade with no name, their arrangement), the light.
const R = rng(3051);
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const bell = (p, a, b) => Math.sin(Math.PI * c01((p - a) / (b - a)));
const nrm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); };
const poly = (g, pts) => { if (!pts || pts.some((v) => !v)) return false; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); return true; };
function hull(pts) { // convex hull of screen points (the outline of a beam of light)
  const p = pts.filter(Boolean).sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (p.length < 3) return p;
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const v of p) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], v) <= 0) lo.pop(); lo.push(v); }
  for (let i = p.length - 1; i >= 0; i--) { const v = p[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], v) <= 0) up.pop(); up.push(v); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
// spoken words on the canvas, cut from the checked captions: pale on a dark halo (the rooms are dim)
function say(g, txt, x, y, size, a) {
  if (a <= 0) return;
  txt = enTr(txt); // English: the page's translation, left to right, kept inside the frame
  g.save(); g.globalAlpha = Math.min(1, a); g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.font = `700 ${size}px ${FONT.naskh}`; x = enFit(g, txt, x); g.lineWidth = size * .32; g.strokeStyle = 'rgba(16,10,6,.82)'; g.strokeText(txt, x, y);
  g.fillStyle = '#f6e7c4'; g.fillText(txt, x, y); g.restore();
}
// a pinhole camera looking along +z: (EX, EY, EZ) the eye, Fo the focal length in px, (CX, CY) the centre
function camera(EX, EY, EZ, Fo, CX, CY) {
  const C = { EX, EY, EZ, Fo, CX, CY, X: 0, Y: 0, S: 0 };
  C.pj = (x, y, z) => { const zc = z - EZ; if (zc < .15) return false; C.S = Fo / zc; C.X = CX + (x - EX) * C.S; C.Y = CY + (EY - y) * C.S; return true; };
  C.P = (x, y, z) => (C.pj(x, y, z) ? [C.X, C.Y] : null);
  return C;
}
// a camera that holds the point (xf, yf, zf) at screen fraction (fx, fy) (a shifted lens: the eye may look down)
function aim(W, Hh, wide, EY, EZ, xf, zf, fx, fy, fM = 1, yf = EY) {
  const Fo = (wide ? Math.min(Hh * 1.05, W * .74) : W * 1.25) * fM, CY = Hh * fy - (EY - yf) * Fo / (zf - EZ);
  return camera(xf - (fx * W - W / 2) * (zf - EZ) / Fo, EY, EZ, Fo, W / 2, CY);
}
// a pool of light on a plane ('x' side wall, 'y' floor or ceiling, 'z' back wall), drawn with 'lighter', clipped to clip
function pool(g, C, clip, plane, x, y, z, r, col, a) {
  if (a <= .002 || !C.pj(x, y, z)) return;
  const X = C.X, Y = C.Y, S = C.S, zc = z - C.EZ;
  let rx = r * S, ry = r * S;
  if (plane === 'x') rx = Math.max(r * S * .12, r * Math.abs(x - C.EX) * C.Fo / (zc * zc));
  if (plane === 'y') ry = Math.max(r * S * .08, r * Math.abs(y - C.EY) * C.Fo / (zc * zc));
  g.save(); if (clip) { if (!poly(g, clip)) { g.restore(); return; } g.clip(); }
  g.translate(X, Y); g.scale(Math.max(1, rx), Math.max(1, ry));
  const q = g.createRadialGradient(0, 0, 0, 0, 0, 1);
  q.addColorStop(0, css(col, a)); q.addColorStop(.4, css(col, a * .45)); q.addColorStop(1, css(col, 0));
  g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
}
// a box's visible faces; col(face) gives a fill for 'front' 'back' 'left' 'right' 'top'
function box3(g, C, x0, x1, y0, y1, z0, z1, col) {
  const P = C.P, f = (pts, k) => { if (poly(g, pts.map((v) => P(...v)))) { g.fillStyle = col(k); g.fill(); } };
  if (C.EX < x0) f([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], 'left');
  if (C.EX > x1) f([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], 'right');
  if (C.EZ < z0) f([[x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [x1, y0, z0]], 'front');
  if (C.EY > y1) f([[x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0]], 'top');
}

// ---------- the room: mud-plaster walls, a floor of packed earth, a ceiling of palm trunks and frond matting ----------
// o: { x0, x1, z1, h, wall, floor, amb [r,g,b] ambient, sun: unit vector of the light's travel (or null), sunC, sunK,
//      door: { a, b, h, out: 'day'|'night'|'dawn', open 0..1 } on the left wall, win: { a, b, y0, y1 } on the back wall,
//      niche: { x, y, lit 0..1 } on the back wall, mat: [x0, x1, z0, z1], moon: unit vector (night, through the door) }
// Returns the screen polygons of the walls and the door (for clipping figures that pass the door).
function room(g, C, o, t, st) {
  const { x0, x1, z1, h } = o, zn = C.EZ + .2, P = C.P, Fo = C.Fo;
  const A = o.amb, lit = (al, k = 1) => css(al.map((v, i) => v * A[i] * k));
  const back = [P(x0, 0, z1), P(x0, h, z1), P(x1, h, z1), P(x1, 0, z1)];
  const left = [P(x0, 0, zn), P(x0, h, zn), P(x0, h, z1), P(x0, 0, z1)];
  const right = [P(x1, 0, z1), P(x1, h, z1), P(x1, h, zn), P(x1, 0, zn)];
  const floor = [P(x0, 0, zn), P(x0, 0, z1), P(x1, 0, z1), P(x1, 0, zn)];
  const ceil = [P(x0, h, zn), P(x0, h, z1), P(x1, h, z1), P(x1, h, zn)];
  st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
  const grain = (pts, a) => { g.save(); if (poly(g, pts)) { g.clip(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = a; g.fillStyle = st.pat; g.fillRect(-10, -10, 1e4, 1e4); } g.restore(); };
  // the base: each surface its own soft gradient (darker toward the corners and the ceiling)
  let q;
  if (poly(g, ceil)) { g.fillStyle = lit(o.ceil || [80, 58, 40], .8); g.fill(); }
  if (poly(g, floor)) { const a = P(0, 0, z1), b = P(0, 0, zn + 2); q = g.createLinearGradient(0, a[1], 0, b ? b[1] : a[1] + 200); q.addColorStop(0, lit(o.floor, .95)); q.addColorStop(1, lit(o.floor, .62)); g.fillStyle = q; g.fill(); }
  [[left, x0], [right, x1]].forEach(([w, x]) => { if (!poly(g, w)) return; const a = P(x, 0, z1), b = P(x, 0, Math.min(z1 - .5, zn + 3)); q = g.createLinearGradient(a[0], 0, b ? b[0] : a[0], 0); q.addColorStop(0, lit(o.wall, .78)); q.addColorStop(1, lit(o.wall, .55)); g.fillStyle = q; g.fill(); });
  if (poly(g, back)) { q = g.createLinearGradient(0, back[1][1], 0, back[0][1]); q.addColorStop(0, lit(o.wall, .74)); q.addColorStop(.35, lit(o.wall, 1)); q.addColorStop(1, lit(o.wall, .9)); g.fillStyle = q; g.fill(); }
  // a dado of darker, worn plaster along the foot of the walls
  const dado = .9, dc = o.wall.map((v) => v * .8);
  if (poly(g, [P(x0, 0, z1), P(x0, dado, z1), P(x1, dado, z1), P(x1, 0, z1)])) { g.fillStyle = lit(dc, .85); g.fill(); }
  if (poly(g, [P(x0, 0, zn), P(x0, dado, zn), P(x0, dado, z1), P(x0, 0, z1)])) { g.fillStyle = lit(dc, .62); g.fill(); }
  if (poly(g, [P(x1, 0, z1), P(x1, dado, z1), P(x1, dado, zn), P(x1, 0, zn)])) { g.fillStyle = lit(dc, .62); g.fill(); }
  // the plaster's stains and patches
  g.save(); g.globalCompositeOperation = 'source-over';
  (st.stains || (st.stains = Array.from({ length: 22 }, () => [R(), R(), R(), R() * .6 + .3, R() < .5 ? -1 : 1]))).forEach(([u, v, w, r, s]) => {
    const wall = w < .5 ? 'z' : w < .75 ? 'x0' : 'x1';
    const x = wall === 'z' ? mix(x0, x1, u) : wall === 'x0' ? x0 : x1, z = wall === 'z' ? z1 : mix(zn + 1, z1, u), y = v * h;
    pool(g, C, wall === 'z' ? back : wall === 'x0' ? left : right, wall === 'z' ? 'z' : 'x', x, y, z, r, s < 0 ? [20, 12, 6] : [255, 236, 210], s < 0 ? .07 : .035);
  });
  g.restore();
  // the ceiling: palm trunks across the room on a frond matting
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1;
  for (let x = x0 + .07; x < x1; x += .14) { const a = P(x, h, zn + .1), b = P(x, h, z1); if (a && b) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
  for (let z = z1 - .25; z > zn; z -= .62) {
    const a = P(x0, h - .2, z), b = P(x1, h - .2, z), c = P(x1, h, z), d = P(x0, h, z); if (!poly(g, [a, b, c, d])) continue;
    q = g.createLinearGradient(0, d[1], 0, a[1]); q.addColorStop(0, lit([70, 50, 34], .7)); q.addColorStop(.7, lit([120, 90, 62], 1)); q.addColorStop(1, lit([80, 58, 40], .8));
    g.fillStyle = q; g.fill();
  }
  if (poly(g, [P(x0, h - .14, z1), P(x0, h, z1), P(x1, h, z1), P(x1, h - .14, z1)])) { g.fillStyle = lit([60, 42, 28], .8); g.fill(); }
  // the floor: a reed mat
  if (o.mat) {
    const [mx0, mx1, mz0, mz1] = o.mat, m = [P(mx0, 0, Math.max(mz0, zn)), P(mx0, 0, mz1), P(mx1, 0, mz1), P(mx1, 0, Math.max(mz0, zn))];
    if (poly(g, m)) {
      g.fillStyle = lit([168, 138, 86], .92); g.fill(); g.save(); g.clip(); g.strokeStyle = 'rgba(40,26,10,.22)';
      for (let z = mz0; z < mz1; z += .045) { const a = P(mx0, 0, Math.max(z, zn)), b = P(mx1, 0, Math.max(z, zn)); if (a && b) { g.lineWidth = Math.max(.4, .006 * C.S); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
      g.strokeStyle = 'rgba(60,36,14,.5)'; for (const e of [mx0 + .06, mx1 - .06]) { const a = P(e, 0, Math.max(mz0, zn)), b = P(e, 0, mz1); if (a && b) { g.lineWidth = Math.max(1, .04 * C.pj(e, 0, mz1) * C.S); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
      g.restore();
    }
  }
  grain(floor, .2); grain(back, .14); grain(left, .14); grain(right, .14);
  // ----- openings -----
  const out = { left, back, right, floor, door: null };
  const S = o.sun, sunC = o.sunC || [255, 210, 150], sunK = o.sunK ?? 0;
  if (o.win) { // a small high window with a wooden lattice; the sky beyond
    const { a, b, y0, y1 } = o.win, w = [P(a, y0, z1), P(a, y1, z1), P(b, y1, z1), P(b, y0, z1)];
    if (poly(g, w)) {
      q = g.createLinearGradient(0, w[1][1], 0, w[0][1]); q.addColorStop(0, css(o.winC || [255, 240, 214])); q.addColorStop(1, css(lerp3(o.winC || [255, 240, 214], [255, 214, 160], .4)));
      g.fillStyle = q; g.fill(); g.strokeStyle = lit([60, 40, 24], 1.1); g.lineWidth = Math.max(1, .035 * C.S);
      g.beginPath(); for (let k = 1; k < 4; k++) { const u = mix(a, b, k / 4), e = P(u, y0, z1), f = P(u, y1, z1); g.moveTo(e[0], e[1]); g.lineTo(f[0], f[1]); } g.stroke();
      g.lineWidth = Math.max(1.5, .06 * C.S); g.stroke(new Path2D(`M${w[0][0]} ${w[0][1]}L${w[1][0]} ${w[1][1]}L${w[2][0]} ${w[2][1]}L${w[3][0]} ${w[3][1]}Z`));
    }
  }
  if (o.door) { // a doorway in the left wall, its two leaves swung into the room; beyond it the court
    const { a, b, h: dh } = o.door, d = [P(x0, 0, a), P(x0, dh, a), P(x0, dh, b), P(x0, 0, b)];
    if (poly(g, d)) {
      const oc = o.door.out === 'day' ? [[255, 238, 206], [242, 214, 168]] : o.door.out === 'dawn' ? [[178, 192, 214], [140, 146, 160]] : [[46, 62, 104], [26, 34, 58]];
      q = g.createLinearGradient(0, d[1][1], 0, d[0][1]); q.addColorStop(0, css(oc[0])); q.addColorStop(1, css(oc[1])); g.fillStyle = q; g.fill();
      if (o.door.out !== 'day') { g.save(); g.clip(); g.fillStyle = css(oc[1].map((v) => v * .55)); const e = P(x0 - 2.5, 0, (a + b) / 2), f = P(x0 - 2.5, 2.6, (a + b) / 2); if (e && f) g.fillRect(-10, f[1], 1e4, 1e4); g.restore(); } // the court's far wall in the dark
      out.door = d;
      const lw = (b - a) / 2, op = o.door.open ?? 1, th = op * 1.25;
      [[a, 1], [b, -1]].forEach(([hz, s]) => { // the leaves: dark planks, hinged at the jambs
        const ez = hz + s * lw * Math.cos(th), ex = x0 + lw * Math.sin(th), L = [P(x0, 0, hz), P(x0, dh, hz), P(ex, dh, ez), P(ex, 0, ez)];
        if (!poly(g, L)) return; g.fillStyle = lit([92, 64, 40], 1.05); g.fill(); g.save(); g.clip(); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = Math.max(.6, .015 * C.S);
        for (let k = 1; k < 4; k++) { const u = k / 4, e = P(mix(x0, ex, u), 0, mix(hz, ez, u)), f = P(mix(x0, ex, u), dh, mix(hz, ez, u)); if (e && f) { g.beginPath(); g.moveTo(e[0], e[1]); g.lineTo(f[0], f[1]); g.stroke(); } } g.restore();
      });
      if (poly(g, [P(x0, dh, a - .15), P(x0, dh + .16, a - .15), P(x0, dh + .16, b + .15), P(x0, dh, b + .15)])) { g.fillStyle = lit([70, 48, 30], 1); g.fill(); } // the lintel
    }
  }
  if (o.niche) { // an arched niche in the back wall with a clay lamp
    const { x, y } = o.niche, pts = [];
    for (let k = 0; k <= 12; k++) { const u = k / 12, ang = Math.PI * u; pts.push(P(x + Math.cos(ang) * .2, y + .22 + Math.sin(ang) * .16, z1)); }
    pts.push(P(x - .2, y - .06, z1), P(x + .2, y - .06, z1));
    if (poly(g, pts)) { g.fillStyle = lit(o.wall, .38); g.fill(); }
    const bp = P(x, y - .03, z1), s = C.S;
    if (bp) { g.fillStyle = lit([110, 70, 40], 1.2); g.beginPath(); g.ellipse(bp[0], bp[1] - .02 * s, .09 * s, .035 * s, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(bp[0] + .06 * s, bp[1] - .035 * s); g.lineTo(bp[0] + .12 * s, bp[1] - .05 * s); g.lineTo(bp[0] + .1 * s, bp[1] - .02 * s); g.fill(); }
  }
  // ----- light -----
  g.globalCompositeOperation = 'lighter';
  if (S && sunK > 0) { // the sun through the window and the door: patches on the floor, bounce on the walls
    const kx = S[0] / -S[1], kz = S[2] / -S[1], patch = (pts) => pts.map(([x, y, z]) => [x + kx * y, 0, z + kz * y]);
    const patches = [];
    if (o.win) { const { a, b, y0, y1 } = o.win; patches.push([[[a, y0, z1], [a, y1, z1], [b, y1, z1], [b, y0, z1]], 'win']); }
    if (o.door) { const { a, b, h: dh } = o.door; patches.push([[[x0, 0, a], [x0, dh, a], [x0, dh, b], [x0, 0, b]], 'door']); }
    for (const [src, kind] of patches) {
      const fl = patch(src);
      g.save(); if (poly(g, floor)) g.clip();
      if (poly(g, fl.map((v) => P(...v)))) { const n0 = P(...fl[kind === 'door' ? 0 : 1]), n1 = P(...fl[kind === 'door' ? 2 : 3]), c = sunC.map((v, i) => Math.min(255, v * o.floor[i] / 200)); q = g.createLinearGradient(n0[0], n0[1], n1[0], n1[1]); q.addColorStop(0, css(c, sunK)); q.addColorStop(1, css(c, .55 * sunK)); g.fillStyle = q; g.fill(); }
      g.restore();
      const cx = fl.reduce((s, v) => s + v[0], 0) / 4, cz = fl.reduce((s, v) => s + v[2], 0) / 4;
      pool(g, C, floor, 'y', cx, 0, cz, kind === 'door' ? 2.6 : 1.8, sunC.map((v, i) => v * o.floor[i] / 255), .22 * sunK);
      pool(g, C, back, 'z', cx, .6, z1, 2.4, sunC.map((v, i) => v * o.wall[i] / 255), .14 * sunK);
      if (kind === 'win') pool(g, C, back, 'z', (src[0][0] + src[2][0]) / 2, (src[0][1] + src[1][1]) / 2, z1, 1.3, sunC.map((v, i) => v * o.wall[i] / 255), .2 * sunK);
      pool(g, C, ceil, 'y', cx, h, cz, 2.4, sunC.map((v, i) => v * o.wall[i] / 255), .08 * sunK);
      out[kind + 'Beam'] = [src, fl];
    }
  }
  if (o.door && o.moon && o.door.out !== 'day') { // moonlight through the door
    const M = o.moon, kx = M[0] / -M[1], kz = M[2] / -M[1], { a, b, h: dh } = o.door;
    const fl = [[x0, 0, a], [x0, 0, b], [x0 + kx * dh, 0, b + kz * dh], [x0 + kx * dh, 0, a + kz * dh]];
    g.save(); if (poly(g, floor)) g.clip(); if (poly(g, fl.map((v) => P(...v)))) { const n0 = P(x0, 0, (a + b) / 2), n1 = P(x0 + kx * dh, 0, (a + b) / 2 + kz * dh); q = g.createLinearGradient(n0[0], n0[1], n1[0], n1[1]); q.addColorStop(0, css(o.moonC || [120, 140, 200], .2)); q.addColorStop(1, css(o.moonC || [120, 140, 200], .03)); g.fillStyle = q; g.fill(); } g.restore();
    pool(g, C, floor, 'y', x0 + kx * dh * .5, 0, (a + b) / 2 + kz * dh * .5, 2, o.moonC || [120, 140, 200], .14);
  }
  if (o.niche && o.niche.lit > 0) { // the lamp: pools on the back wall, the floor, the ceiling, the near side wall
    const { x, y, lit: k } = o.niche, fl = k * (.86 + .14 * Math.sin(t * 7.3) * Math.sin(t * 4.1)), lc = [255, 170, 90];
    pool(g, C, back, 'z', x, y + .2, z1, 1.1, lc, .55 * fl);
    pool(g, C, back, 'z', x, y, z1, 3.4, lc, .22 * fl);
    pool(g, C, floor, 'y', x, 0, z1 - .8, 3.2, lc, .2 * fl);
    pool(g, C, ceil, 'y', x, h, z1 - .5, 2.6, lc, .14 * fl);
    pool(g, C, right, 'x', x1, y, z1 - .6, 2.4, lc, .16 * fl);
    const fp = P(x + .12, y + .02, z1 - .02);
    if (fp) { const s = C.S; F().glow(g, fp[0], fp[1] - .05 * s, .5 * s, '255,170,90', .5 * fl); g.fillStyle = `rgba(255,226,160,${fl.toFixed(3)})`; g.beginPath(); g.ellipse(fp[0], fp[1] - .045 * s, .018 * s, .05 * s * fl, 0, 0, TAU); g.fill(); }
    out.lamp = fp;
  }
  g.globalCompositeOperation = 'source-over';
  // the corners in shadow: the wall-to-wall and wall-to-floor edges
  const edge = (a, b, w) => { if (!a || !b) return; q = g.createLinearGradient(a[0], a[1], b[0], b[1]); q.addColorStop(0, `rgba(10,6,4,${w})`); q.addColorStop(1, 'rgba(10,6,4,0)'); return q; };
  [[back, P(x0, 0, z1), P(x0 + .9, 0, z1)], [back, P(x1, 0, z1), P(x1 - .9, 0, z1)], [back, P(0, h, z1), P(0, h - .7, z1)], [back, P(0, 0, z1), P(0, .45, z1)]].forEach(([s, a, b]) => { if (poly(g, s)) { g.fillStyle = edge(a, b, .35) || 'transparent'; g.fill(); } });
  [[left, P(x0, 0, z1), P(x0, 0, z1 - 1.2)], [right, P(x1, 0, z1), P(x1, 0, z1 - 1.2)]].forEach(([s, a, b]) => { if (poly(g, s)) { g.fillStyle = edge(a, b, .3) || 'transparent'; g.fill(); } });
  return out;
}
// the beam of light through an opening, drawn after the figures: its outline, faint, and dust turning in it
function beam(g, C, bm, sunC, k, t, n = 26) {
  if (!bm || k <= 0) return;
  const [src, fl] = bm, P = C.P, pts = hull([...src, ...fl].map((v) => P(...v)));
  if (pts.length < 3) return;
  g.globalCompositeOperation = 'lighter';
  const a = P(...src[1]), b = P(...fl[3]);
  if (a && b && poly(g, pts)) { const q = g.createLinearGradient(a[0], a[1], b[0], b[1]); q.addColorStop(0, css(sunC, .16 * k)); q.addColorStop(1, css(sunC, .03 * k)); g.fillStyle = q; g.fill(); }
  const Rm = rng(77);
  for (let i = 0; i < n; i++) {
    const u = Rm(), v = Rm(), w = (Rm() + t * .012 * (.5 + Rm())) % 1, ph = Rm() * TAU;
    const s0 = src.map((p) => p), e0 = fl;
    const A = [mix(mix(s0[0][0], s0[3][0], u), mix(s0[1][0], s0[2][0], u), v), mix(mix(s0[0][1], s0[3][1], u), mix(s0[1][1], s0[2][1], u), v), mix(mix(s0[0][2], s0[3][2], u), mix(s0[1][2], s0[2][2], u), v)];
    const B = [mix(mix(e0[0][0], e0[3][0], u), mix(e0[1][0], e0[2][0], u), v), 0, mix(mix(e0[0][2], e0[3][2], u), mix(e0[1][2], e0[2][2], u), v)];
    if (!C.pj(mix(A[0], B[0], w) + Math.sin(t * .4 + ph) * .05, mix(A[1], B[1], w), mix(A[2], B[2], w))) continue;
    F().glow(g, C.X, C.Y, Math.max(1.4, .018 * C.S), '255,236,200', k * (.35 + .25 * Math.sin(t * 1.7 + ph)));
  }
  g.globalCompositeOperation = 'source-over';
}
const F = () => S.siraj.F;
// A seated man in profile, kneeling on his heels as one sits in a majlis, facing +x (dir -1 mirrors); h = his standing
// height in px. o.lean 0..1 bends him forward from the hips, o.bow 0..1 lowers the head, o.tc the turban's colour.
// Faceless: a plain head under a turban with its tail. (The drawing approach of baqir-G's majlis.js, copied here,
// since safat loads before majlis.)
const SEATP = [[-.24, 0], [-.255, -.07], [-.2, -.2], [-.16, -.34], [-.14, -.46], [-.09, -.53], [-.03, -.555], [.04, -.55], [.08, -.5], [.09, -.4], [.14, -.3], [.24, -.26], [.285, -.17], [.275, -.06], [.24, 0]];
function seated(g, x, y, h, dir, o, col, rim, rdx = 0) {
  const { blob, limb } = F(), lean = (o.lean || 0) * .42, bow = (o.bow || 0) * .55, hx = -.05, hy = -.26, cl = Math.cos(lean), sl = Math.sin(lean);
  const up = ([a, b]) => (b < hy ? [hx + (a - hx) * cl - (b - hy) * sl, hy + (a - hx) * sl + (b - hy) * cl] : [a, b]);
  const body = new Path2D(); blob(body, SEATP.map(up));
  const nk = up([.005, -.55]), cb = Math.cos(lean + bow), sb = Math.sin(lean + bow), rot = ([a, b]) => [nk[0] + a * cb - b * sb, nk[1] + a * sb + b * cb];
  const head = new Path2D(), hc = rot([.015, -.075]); head.arc(hc[0], hc[1], .066, 0, TAU);
  const tb = new Path2D(); blob(tb, [[-.088, -.075], [-.085, -.135], [-.02, -.168], [.06, -.152], [.09, -.1], [.074, -.068], [0, -.088]].map(rot));
  const tail = new Path2D(); limb(tail, [rot([-.07, -.085]), rot([-.1, -.02]), rot([-.092, .045])], [.024, .02, .014]);
  const armP = new Path2D(); limb(armP, [up([-.02, -.5]), up([.03, -.37]), up([.17, -.29])], [.046, .04, .031]);
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(rdx * dir, -.01); g.fillStyle = rim; for (const q of [body, head, tb, tail, armP]) g.fill(q); g.restore(); }
  g.fillStyle = col; g.fill(body); g.fill(head); g.fill(tail); g.fillStyle = o.tc || col; g.fill(tb); g.fillStyle = col; g.fill(armP);
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = Math.max(.008, .8 / h); g.beginPath(); const a = up([.06, -.46]), b = up([.0, -.3]); g.moveTo(a[0], a[1]); g.quadraticCurveTo(b[0] + .02, b[1], .2, -.12); g.stroke(); // the fold of the cloak over the lap
  g.restore();
}
// A man standing or walking in profile, facing +x (dir -1 mirrors); h = his standing height in px. A robe with
// shoulders and a flared hem, a plain head on a neck, a turban with its tail, a hanging arm (o.point 0..1 raises it
// toward something, o.noArm leaves it off). pose 1 walks (ph): the hem lifts and the legs show. Faceless.
function stander(g, x, y, h, dir, o, col, rim, tc) {
  const { blob, limb } = F(), walk = o.pose === 1, s = walk ? Math.sin(o.ph || 0) : 0, hem = walk ? -.2 : 0, parts = [];
  const P = () => { const q = new Path2D(); parts.push(q); return q; };
  if (walk) { limb(P(), [[-.03, -.42], [-.04 + s * .09, -.2], [-.05 + s * .15, 0]], [.05, .04, .034]); limb(P(), [[.02, -.42], [.03 - s * .09, -.2], [.05 - s * .15, 0]], [.05, .04, .034]); }
  blob(P(), [[-.15 - s * .02, hem], [-.15, -.28], [-.13, -.55], [-.12, -.72], [-.1, -.8], [-.05, -.845], [.03, -.85], [.08, -.81], [.1, -.72], [.105, -.55], [.12, -.3], [.16 + s * .02, hem]]);
  limb(P(), [[-.005, -.83], [.005, -.875]], [.03, .028]);
  const hd = P(); hd.arc(.015, -.925, .062, 0, TAU);
  const tail = P(); limb(tail, [[-.045, -.95], [-.075, -.88], [-.07, -.8]], [.024, .02, .014]);
  if (!o.noArm) { const pt = o.point || 0; limb(P(), [[.0, -.79], [mix(.02, .14, pt), mix(-.63, -.76, pt)], [mix(.05, .3, pt), mix(-.47, -.75, pt)]], [.045, .038, .03]); }
  const tb = new Path2D(); blob(tb, [[-.06, -.93], [-.06, -.99], [.0, -1.02], [.07, -1.01], [.09, -.96], [.075, -.925], [.01, -.945]]);
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(o.rx || 0, o.ry ?? -.01); g.fillStyle = rim; parts.forEach((q) => g.fill(q)); g.fill(tb); g.restore(); }
  g.fillStyle = col; parts.forEach((q) => g.fill(q)); g.fillStyle = tc; g.fill(tb);
  g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = Math.max(.008, .8 / h); g.beginPath(); g.moveTo(.04, -.78); g.quadraticCurveTo(.0, -.45, .03 + s * .03, hem - .02); g.stroke(); // a fold of the robe
  g.restore();
}

// ---------- the chest ----------
// at (x, z) on the floor, bottom at y; w along x, d along z, hh high. lid 0..1 opens it about its back edge; lt 0..1 the
// light inside. Each end carries two rope handles.
const CH = { w: 1.04, d: .6, hh: .6 };
const BOOKS = []; // [x0, x1, y0, y1, z0, z1, cover] in the chest's frame (centre of the floor, y up)
[[-.43, -.08, -.21, .07, .22, 5], [.0, .33, -.06, .2, .26, 4]].forEach(([a, b, c, e, y, n]) => { let yy = y; for (let i = 0; i < n; i++) { const jx = (R() - .5) * .03, jz = (R() - .5) * .03, th = .045 + R() * .03; BOOKS.push([a + jx, b + jx, yy, yy + th, c + jz, e + jz, i % 4]); yy += th; } });
const COVERS = [[96, 38, 30], [70, 52, 36], [52, 60, 40], [42, 44, 70]];
const SCROLLS = [[-.4, -.04, .5, .16, .036], [-.36, .0, .49, .22, .033], [.06, .4, .52, -.17, .034], [.04, .36, .55, -.11, .03]];
function chest(g, C, x, y, z, o, t) {
  const { w, d, hh } = CH, x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, y1 = y + hh, P = C.P, amb = o.amb, lid = o.lid || 0, lt = o.light || 0;
  const wood = (k) => css([118 * amb[0] * k, 74 * amb[1] * k, 42 * amb[2] * k]);
  const iron = css([60 * amb[0] * 1.2, 56 * amb[1] * 1.2, 56 * amb[2] * 1.2]);
  // shadow on the floor
  if (C.pj(x, 0, z)) { g.fillStyle = 'rgba(8,5,3,.45)'; g.beginPath(); g.ellipse(C.X, C.Y, w * .62 * C.S, Math.max(2, d * .5 * C.S * Math.abs(C.EY) / (z - C.EZ)), 0, 0, TAU); g.fill(); }
  const phi = lid * 1.75; // the lid's angle from shut
  const lidPts = [[x0, y1, z1], [x1, y1, z1], [x1, y1 + d * Math.sin(phi), z1 - d * Math.cos(phi)], [x0, y1 + d * Math.sin(phi), z1 - d * Math.cos(phi)]];
  const drawLid = () => {
    const L = lidPts.map((v) => P(...v)); if (!poly(g, L)) return;
    if (phi > 1.2) { const q = g.createLinearGradient(0, L[0][1], 0, L[3][1]); q.addColorStop(0, css([118 * amb[0] * .7 + 150 * lt, 74 * amb[1] * .7 + 100 * lt, 42 * amb[2] * .7 + 50 * lt])); q.addColorStop(1, wood(.5)); g.fillStyle = q; } else g.fillStyle = wood(1.05);
    g.fill(); g.strokeStyle = iron; g.lineWidth = Math.max(1, .025 * C.S); g.stroke();
    if (phi > 1.2) { g.lineWidth = Math.max(.6, .012 * C.S); g.strokeStyle = 'rgba(0,0,0,.25)'; g.beginPath(); for (const u of [.25, .5, .75]) { const a = P(mix(x0, x1, u), lidPts[0][1], lidPts[0][2]), b = P(mix(x0, x1, u), lidPts[3][1], lidPts[3][2]); if (a && b) { g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); } } g.stroke(); }
  };
  box3(g, C, x0, x1, y, y1, z0, z1, (k) => (k === 'top' ? (lid > 0 ? 'rgba(0,0,0,0)' : wood(1.2)) : k === 'front' ? wood(.92) : wood(.7)));
  if (lid > 0) {
    if (phi > 1.57) drawLid();
    const top = [P(x0 + .03, y1, z0 + .03), P(x0 + .03, y1, z1 - .03), P(x1 - .03, y1, z1 - .03), P(x1 - .03, y1, z0 + .03)];
    if (poly(g, top)) {
      g.fillStyle = css([20, 12, 8]); g.fill(); g.save(); g.clip();
      // the inside: the back board, then the books, the scrolls and the blade, warm in their own light
      const ib = [P(x0, y + .06, z1 - .03), P(x0, y1, z1 - .03), P(x1, y1, z1 - .03), P(x1, y + .06, z1 - .03)];
      if (poly(g, ib)) { g.fillStyle = css([70 + 60 * lt, 44 + 40 * lt, 24 + 18 * lt]); g.fill(); }
      const k = .45 + lt * .9, A = amb.map((v) => Math.min(1.2, v + lt * .8));
      BOOKS.slice().sort((a, b) => b[4] - a[4] || a[2] - b[2]).forEach(([a, b, c0, c1, e, f, cv]) => {
        const col = COVERS[cv];
        box3(g, C, x + a, x + b, y + c0, y + c1, z + e, z + f, (fc) => (fc === 'top' ? css(col.map((v, i) => v * A[i] * k * 1.25)) : fc === 'front' ? css([226 * A[0] * k, 206 * A[1] * k, 166 * A[2] * k]) : css(col.map((v, i) => v * A[i] * k * .8))));
      });
      SCROLLS.forEach(([a, b, yy, zz, r]) => {
        const p0 = P(x + a, y + yy + r, z + zz), p1 = P(x + b, y + yy + r, z + zz), p2 = P(x + b, y + yy - r, z + zz), p3 = P(x + a, y + yy - r, z + zz);
        if (!poly(g, [p0, p1, p2, p3])) return;
        const q = g.createLinearGradient(0, p0[1], 0, p3[1]); q.addColorStop(0, css([236 * A[0] * k, 220 * A[1] * k, 180 * A[2] * k])); q.addColorStop(1, css([150 * A[0] * k, 128 * A[1] * k, 96 * A[2] * k]));
        g.fillStyle = q; g.fill();
        const e = P(x + a, y + yy, z + zz); g.fillStyle = css([200 * A[0] * k, 180 * A[1] * k, 140 * A[2] * k]); g.beginPath(); g.ellipse(e[0], e[1], Math.abs(p0[1] - p3[1]) * .28, Math.abs(p0[1] - p3[1]) * .5, 0, 0, TAU); g.fill();
        const m = P(x + (a + b) / 2, y + yy, z + zz); g.fillStyle = css([110 * A[0] * k, 40 * A[1] * k, 30 * A[2] * k]); g.fillRect(m[0] - .008 * C.S, m[1] - r * C.S, .016 * C.S, 2 * r * C.S);
      });
      // the sheathed blade, straight, lying across on top: a dark sheath with brass fittings, a cross guard, the grip
      const ha = [x - .44, y + .57, z + .15], tp = [x + .4, y + .55, z - .14], H = P(...ha), T = P(...tp);
      if (H && T) {
        const dx = T[0] - H[0], dy = T[1] - H[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux, s = C.S;
        const at = (u, wd) => [H[0] + dx * u + nx * wd * s, H[1] + dy * u + ny * wd * s];
        const ws = .022, gu = .17;
        g.fillStyle = css([40 * A[0] * k, 26 * A[1] * k, 20 * A[2] * k]);
        poly(g, [at(gu, ws), at(.97, ws * .7), at(1, 0), at(.97, -ws * .7), at(gu, -ws)]); g.fill();
        g.fillStyle = css([220 * A[0] * k, 170 * A[1] * k, 80 * A[2] * k]);
        poly(g, [at(.9, ws * .78), at(.98, ws * .62), at(1, 0), at(.98, -ws * .62), at(.9, -ws * .78)]); g.fill(); // the chape
        poly(g, [at(gu, ws * 1.05), at(gu + .05, ws * 1.05), at(gu + .05, -ws * 1.05), at(gu, -ws * 1.05)]); g.fill(); // the locket
        poly(g, [at(gu - .012, ws * 3.4), at(gu + .004, ws * 3.4), at(gu + .004, -ws * 3.4), at(gu - .012, -ws * 3.4)]); g.fill(); // the guard
        g.fillStyle = css([60 * A[0] * k, 40 * A[1] * k, 30 * A[2] * k]); poly(g, [at(.03, ws * .55), at(gu - .012, ws * .6), at(gu - .012, -ws * .6), at(.03, -ws * .55)]); g.fill(); // the grip
        g.fillStyle = css([220 * A[0] * k, 170 * A[1] * k, 80 * A[2] * k]); g.beginPath(); const pm = at(.02, 0); g.arc(pm[0], pm[1], ws * 1.1 * s, 0, TAU); g.fill();
      }
      g.restore();
    }
    // the front board's top edge, catching the light
    const e0 = P(x0, y1, z0), e1 = P(x1, y1, z0); if (e0 && e1) { g.strokeStyle = wood(1.4); g.lineWidth = Math.max(1, .03 * C.S); g.beginPath(); g.moveTo(e0[0], e0[1]); g.lineTo(e1[0], e1[1]); g.stroke(); }
    if (phi <= 1.57) drawLid();
  }
  // iron bands and corner plates on the front, the handles
  if (C.EZ < z0) {
    g.strokeStyle = iron; g.lineWidth = Math.max(1, .035 * C.S);
    for (const u of [.2, .8]) { const a = P(mix(x0, x1, u), y, z0), b = P(mix(x0, x1, u), y1, z0); if (a && b) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
    const a = P(x0, y1 - .06, z0), b = P(x1, y1 - .06, z0); if (a && b) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    if (!lid) { const hp = P(x, y1 - .1, z0); if (hp) { g.fillStyle = iron; g.fillRect(hp[0] - .035 * C.S, hp[1] - .02 * C.S, .07 * C.S, .1 * C.S); } }
  }
  // rope handles on the end faces, two at each end
  g.strokeStyle = css([170 * amb[0], 140 * amb[1], 96 * amb[2]]); g.lineWidth = Math.max(1, .022 * C.S);
  for (const [e, xe] of [[-1, x0], [1, x1]]) {
    if (e < 0 ? C.EX > x0 : C.EX < x1) continue;
    for (const dz of [-.17, .17]) { const a = P(xe, y + hh * .62, z + dz - .06), b = P(xe + e * .07, y + hh * .48, z + dz), c = P(xe, y + hh * .62, z + dz + .06); if (a && b && c) { g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(b[0], b[1] + .04 * C.S, c[0], c[1]); g.stroke(); } }
  }
  return { x0, x1, y1, z0, z1 };
}
// where the four take hold: two at each end
const HANDLE = [[-1, -.17], [-1, .17], [1, -.17], [1, .17]]; // [end, dz]: two at each end

// ---------- the bed ----------
function bed(g, C, x0, x1, z0, z1, amb) {
  const wood = (k) => css([96 * amb[0] * k, 66 * amb[1] * k, 40 * amb[2] * k]);
  box3(g, C, x0, x1, .0, .3, z0, z1, (k) => (k === 'top' ? wood(1.1) : wood(k === 'front' ? .9 : .7)));
  box3(g, C, x0 + .04, x1 - .04, .3, .4, z0 + .03, z1 - .03, (k) => css([200 * amb[0] * (k === 'top' ? 1.05 : .8), 186 * amb[1] * (k === 'top' ? 1.05 : .8), 160 * amb[2] * (k === 'top' ? 1.05 : .8)]));
  const a = C.P(x0, .4, z0 + .03), b = C.P(x1, .4, z0 + .03), c = C.P(x1, .25, z0 - .02), d = C.P(x0, .25, z0 - .02);
  if (poly(g, [a, b, c, d])) { g.fillStyle = css([150 * amb[0], 120 * amb[1], 96 * amb[2]]); g.fill(); } // a cover hanging over the edge
}

// ---------- the sets ----------
const XA0 = -4.2;
const ROOM_A = { x0: XA0, x1: 3.4, z1: 4.6, h: 2.9, wall: [190, 150, 108], floor: [158, 122, 84], ceil: [90, 66, 46], amb: [.4, .4, .45],
  sun: nrm([.5, -.58, -.64]), sunC: [255, 206, 150], sunK: 1, door: { a: 2.15, b: 3.75, h: 2.25, out: 'day' }, win: { a: -2.0, b: -1.35, y0: 2.0, y1: 2.5 },
  niche: { x: 2.55, y: 1.35, lit: 0 }, mat: [-1.9, 3.2, 1.7, 4.55] };
const BED_A = [-.6, 1.95, 3.55, 4.5], SAJ = [.68, 4.0], BAQ_A = [-.95, 3.42], CHEST_A = [-2.3, 3.82];
const SONS = [[2.2, 2.4, 1.02], [2.95, 3.35, .97], [2.6, 4.25, .99], [1.65, 2.05, .96], [3.25, 2.15, 1.0]]; // a gap before the bed, so he is seen
const SONC = [[40, 30, 24], [30, 27, 28], [48, 36, 26], [34, 28, 22], [42, 33, 27]], SONT = [[200, 188, 160], [90, 70, 52], [214, 204, 180], [60, 52, 44], [176, 160, 132]];
const SONP = [[.35, .1], [.2, .45], [.5, .25], [.45, .05], [.15, .3]]; // [lean, bow]: toward the bed, some bowed
const CARRY = [[-2.3, 3.82], [-3.25, 2.95], [-6.4, 2.95]]; // the chest's path out
const XB0 = -3.6;
const ROOM_B = { x0: XB0, x1: 3.6, z1: 4.2, h: 3.0, wall: [176, 140, 104], floor: [140, 108, 78], ceil: [80, 58, 40], amb: [.2, .2, .27],
  sun: null, door: { a: 1.35, b: 2.55, h: 2.15, out: 'night' }, moon: nrm([.62, -.5, -.3]), moonC: [110, 130, 190], niche: { x: 1.75, y: 1.3, lit: 1 }, mat: [-1.6, 2.8, 2.0, 4.15] };
const CHEST_B = [-.42, 3.6], BAQ_B = [.95, 3.3];
const BRO = [[-2.5, 2.75, .98], [-1.75, 3.15, 1.02], [-1.25, 2.6, .97], [-2.95, 3.45, 1.0]];
const BROC = ['#3a3236', '#332c30', '#40383a', '#2e282c'], BROT = ['#5a564e', '#8a8070', '#3a3832', '#6a6458'];

S.safat = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.siraj && S.siraj.F; if (!Fk || !window.Holy) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const mixB = smooth(seg(p, .4, .46));
    if (mixB < 1) drawA(g, W, Hh, p, t, st, Fk, wide);
    if (mixB > 0) {
      if (mixB < 1) { // through the door's light: B is painted apart and laid over A
        if (!st.off || st.off.width !== cv.width || st.off.height !== cv.height) { st.off = Fk.mk(cv.width, cv.height); st.og = st.off.getContext('2d'); }
        const o = st.og; o.setTransform(d, 0, 0, d, 0, 0); o.globalAlpha = 1; o.globalCompositeOperation = 'source-over'; o.lineCap = 'round'; o.lineJoin = 'round';
        drawB(o, W, Hh, p, t, st, Fk, wide);
        g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = mixB; g.drawImage(st.off, 0, 0); g.globalAlpha = 1; g.setTransform(d, 0, 0, d, 0, 0);
      } else drawB(g, W, Hh, p, t, st, Fk, wide);
    }
    const flash = bell(p, .37, .47);
    if (flash > 0) { g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,236,200,${(.55 * flash).toFixed(3)})`; g.fillRect(0, 0, W, Hh); g.globalCompositeOperation = 'source-over'; }
  },
  kit: { camera, aim, room, beam, pool, box3, bed, say, poly, hull, css, lerp3, bell, nrm },
};

// where the chest is in A and how high it is carried
function chestA(p) {
  const lift = smooth(seg(p, .265, .29)), go = seg(p, .29, .4);
  const L1 = Math.hypot(CARRY[1][0] - CARRY[0][0], CARRY[1][1] - CARRY[0][1]), L2 = Math.hypot(CARRY[2][0] - CARRY[1][0], CARRY[2][1] - CARRY[1][1]);
  const s = mix(go, smooth(go), .4) * (L1 + L2);
  const [a, b, k] = s < L1 ? [CARRY[0], CARRY[1], s / L1] : [CARRY[1], CARRY[2], (s - L1) / L2];
  return { x: mix(a[0], b[0], k), z: mix(a[1], b[1], k), y: lift * .26, s, lift, go };
}

function drawA(g, W, Hh, p, t, st, Fk, wide) {
  const { limb } = Fk, ch = chestA(p);
  // camera: a slow push toward the bed; then it turns with the chest to the door and goes toward its light
  const k1 = smooth(seg(p, .2, .3)), k2 = smooth(seg(p, .3, .42));
  const xf = mix(mix(-.35, -1.9, k1), -4.6, k2), zf = mix(3.8, 2.95, k2), EZ = mix(mix(-3.3, -2.7, smooth(seg(p, -.05, .2))), -.1, k2);
  const C = aim(W, Hh, wide, 2.1, EZ, xf, zf, wide ? .38 : .5, wide ? .64 : .7, wide ? .88 : 1.05, .5);
  const rm = room(g, C, ROOM_A, t, st), A = ROOM_A.amb.map((v) => v * 1.25);
  // ----- what stands, far to near -----
  const L = [], rim = 'rgba(255,214,160,.5)';
  L.push([BED_A[3] - .01, () => bed(g, C, BED_A[0], BED_A[1], BED_A[2], BED_A[3], A)]);
  L.push([SAJ[1], () => { // al-Sajjad: alive, lying, his head raised toward his sons, then more toward Muhammad
    if (!C.pj(SAJ[0], .4, SAJ[1])) return;
    const raise = mix(.3, .55, smooth(seg(p, -.02, .06))) + .2 * smooth(seg(p, .09, .15));
    st.sajH = Holy.draw(g, { who: 'sajjad', pose: 'lie', x: C.X, y: C.Y, h: C.S * 1.75, raise, t, amb: .62 });
  }]);
  SONS.forEach(([x, z, hs], i) => L.push([z, () => {
    if (!C.pj(x, 0, z)) return; const h = C.S * 1.75 * hs;
    g.fillStyle = 'rgba(10,6,4,.35)'; g.beginPath(); g.ellipse(C.X, C.Y, h * .3, h * .045, 0, 0, TAU); g.fill();
    const lit = c01(1 - Math.abs(z - 2.2) * .5) * .5; // nearer the window's beam, a little more light on the cloth
    seated(g, C.X, C.Y, h, x < SAJ[0] ? 1 : -1, { lean: SONP[i][0], bow: SONP[i][1] + .15 * bell(p, .09, .2), tc: css(SONT[i].map((v) => v * (.55 + lit * .3))) }, css(SONC[i].map((v) => v * (1 + lit))), 'rgba(255,206,150,.32)', -.012);
  }]));
  // al-Baqir: seated at his father's head; he rises and goes with the chest
  const rise = smooth(seg(p, .3, .325)), walk = seg(p, .325, .42);
  const bx = walk > 0 ? polyX(walk) : BAQ_A[0], bz = mix(BAQ_A[1], 2.95, smooth(c01(walk * 2)));
  L.push([bz, () => {
    if (!C.pj(bx, 0, bz)) return; const h = C.S * 1.75;
    g.fillStyle = 'rgba(10,6,4,.4)'; g.beginPath(); g.ellipse(C.X, C.Y, h * .26, h * .04, 0, 0, TAU); g.fill();
    clipDoor(g, rm, bx < XA0 + .35, () => {
      if (rise < 1) Holy.draw(g, { who: 'baqir', pose: 'sit', x: C.X, y: C.Y, h, t, amb: .6, alpha: 1 - rise });
      if (rise > 0) Holy.draw(g, { who: 'baqir', pose: walk > 0 ? 'walk' : 'stand', x: C.X, y: C.Y, h, t, phase: walk * 9, amb: .6, alpha: rise });
    });
  }]);
  // the chest, and the four who carry it
  L.push([ch.z, () => clipDoor(g, rm, ch.x < XA0 + .6, () => chest(g, C, ch.x, ch.y, ch.z, { amb: A }, t))]);
  const inK = seg(p, .2, .262);
  HANDLE.forEach(([hx, side], i) => {
    if (p < .2) return;
    const sx = ch.x + hx * (CH.w / 2 + .27 + (side > 0 ? .14 : 0)), sz = ch.z + side * 2.5;
    const del = [.24, .36, 0, .12][i], k = c01((inK - del) / (1 - .36));
    const ex = XA0 - .7, ez = 2.95 + side * 1.5;
    const x = ch.go > 0 ? sx : mix(ex, sx, smooth(k)), z = ch.go > 0 ? sz : mix(ez, sz, smooth(k));
    const walking = (k > 0 && k < 1) || (ch.go > 0 && ch.go < 1), dir = ch.go > 0 || inK >= 1 ? -1 : 1;
    const ph = ch.go > 0 ? ch.s * 5.2 + i * 1.3 : k * 14 + i;
    L.push([z, () => {
      if (!C.pj(x, 0, z)) return; const h = C.S * 1.75 * (.97 + i * .015), X = C.X, Y = C.Y;
      clipDoor(g, rm, x < XA0 + .35, () => {
        g.fillStyle = 'rgba(10,6,4,.35)'; g.beginPath(); g.ellipse(X, Y, h * .2, h * .035, 0, 0, TAU); g.fill();
        const col = ['#3a3028', '#2e2924', '#433428', '#352b22'][i];
        stander(g, X, Y, h, dir, { pose: walking ? 1 : 0, ph, rx: -dir * .016, ry: -.008, noArm: inK >= 1 || ch.go > 0 }, col, 'rgba(255,206,150,.32)', ['#8a7a62', '#4a4036', '#b0a080', '#3c342c'][i]);
        if (inK >= 1 || ch.go > 0) { // his arm down to the handle
          const hp = C.P(ch.x + hx * CH.w / 2, ch.y + CH.hh * .55, ch.z + side); if (!hp) return;
          const ux = (hp[0] - X) / (h * dir), uy = (hp[1] - Y) / h;
          g.save(); g.translate(X, Y); g.scale(h * dir, h); g.fillStyle = col; g.beginPath(); limb(g, [[.04, -.8], [mix(.04, ux, .5) + .04, mix(-.8, uy, .5)], [ux, uy]], [.045, .038, .03]); g.fill(); g.restore();
        }
      });
    }]);
  });
  L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
  beam(g, C, rm.winBeam, ROOM_A.sunC, 1, t, 30);
  beam(g, C, rm.doorBeam, ROOM_A.sunC, .7, t, 20);
  // the door's light grows as he goes to it
  if (rm.door) { const dp = C.P(XA0, 1.1, 2.95); if (dp) { g.globalCompositeOperation = 'lighter'; Fk.glow(g, dp[0], dp[1], C.S * 2.2, '255,226,180', .25 + .4 * k2); g.globalCompositeOperation = 'source-over'; } }
  vignette(g, W, Hh, [24, 14, 8], .55);
  // the words
  const fs = Math.max(15, Math.min(26, wide ? Hh * .03 : W * .045)), a = bell(p, .07, .21);
  if (a > 0 && st.sajH) { const hx = st.sajH.x, hy = st.sajH.y - C.S * .55; say(g, 'يا محمّد هذا الصندوق', hx + fs * .6, hy - fs * 1.15, fs, a); say(g, 'اذهب به إلى بيتك', hx + fs * .6, hy, fs, a); }
}
const polyX = (w) => (w < .5 ? mix(BAQ_A[0], -3.0, smooth(w * 2)) : mix(-3.0, -5.6, (w - .5) * 2));
// draw f clipped so that what is beyond the left wall shows only through the door
function clipDoor(g, rm, on, f) {
  if (!on || !rm.door) { f(); return; }
  g.save(); g.beginPath(); g.rect(-1e4, -1e4, 3e4, 3e4);
  const w = rm.left, d = rm.door; g.moveTo(w[0][0], w[0][1]); w.slice(1).forEach((v) => g.lineTo(v[0], v[1])); g.closePath();
  g.moveTo(d[0][0], d[0][1]); d.slice(1).forEach((v) => g.lineTo(v[0], v[1])); g.closePath();
  g.clip('evenodd'); f(); g.restore();
}
function vignette(g, W, Hh, c, a) {
  const q = g.createRadialGradient(W * .42, Hh * .55, Math.min(W, Hh) * .3, W * .42, Hh * .55, Math.hypot(W, Hh) * .68);
  q.addColorStop(0, css(c, 0)); q.addColorStop(1, css(c, a)); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
}

function drawB(g, W, Hh, p, t, st, Fk, wide) {
  const { limb } = Fk;
  const dn = smooth(seg(p, .68, .86)), drift = seg(p, .86, 1.05);
  const xf = mix(-.85, CHEST_B[0] + (wide ? .3 : .6), dn), zf = mix(3.1, CHEST_B[1], dn), EZ = mix(mix(-3.6, -3.0, seg(p, .4, .68)), -.2 + drift * .3, dn), EY = mix(2.0, 2.4, dn);
  const C = aim(W, Hh, wide, EY, EZ, xf, zf, wide ? mix(.38, .36, dn) : .5, wide ? mix(.64, .66, dn) : mix(.72, .74, dn), mix(.85, 1, dn), mix(.6, .45, dn));
  const lid = smooth(seg(p, .72, .8)), lt = smooth(seg(p, .74, .86));
  const R2 = { ...ROOM_B, amb: ROOM_B.amb.map((v, i) => v + lt * [.1, .08, .02][i]) };
  const rm = room(g, C, R2, t, st), A = R2.amb.map((v) => v * 1.6);
  // the chest's light on the walls (art)
  if (lt > 0) {
    g.globalCompositeOperation = 'lighter';
    const fl = lt * (.9 + .1 * Math.sin(t * 1.3));
    pool(g, C, rm.back, 'z', CHEST_B[0], 1.1, R2.z1, 1.8, [255, 200, 120], .32 * fl);
    pool(g, C, rm.floor, 'y', CHEST_B[0], 0, CHEST_B[1] - .5, 2.2, [255, 200, 120], .2 * fl);
    g.globalCompositeOperation = 'source-over';
  }
  const L = [], rim = 'rgba(150,170,230,.22)', lampRim = 'rgba(255,190,120,.32)';
  L.push([CHEST_B[1], () => chest(g, C, CHEST_B[0], 0, CHEST_B[1], { amb: A, lid, light: lt }, t)]);
  L.push([BAQ_B[1], () => {
    if (!C.pj(BAQ_B[0], 0, BAQ_B[1])) return; const h = C.S * 1.75;
    g.fillStyle = 'rgba(6,4,3,.4)'; g.beginPath(); g.ellipse(C.X, C.Y, h * .3, h * .045, 0, 0, TAU); g.fill();
    const ans = bell(p, .58, .65), reach = bell(p, .7, .8);
    const arms = reach > 0 ? [[-.42 * reach - .05, -.42 + .04 * reach]] : ans > 0 ? [[.16, -.5 - .06 * ans]] : [];
    st.baqH = Holy.draw(g, { who: 'baqir', pose: 'sit', x: C.X, y: C.Y, h, t, amb: .32 + lt * .25, glow: .6 + lt * .4, arms });
  }]);
  // the brothers: in at the door, they stand and claim, they go
  const inK = seg(p, .46, .53), outK = seg(p, .63, .7);
  BRO.forEach(([x1, z1, hs], i) => {
    const del = i * .1, ki = c01((inK - del) / .7), ko = c01((outK - (3 - i) * .08) / .76);
    if (ki <= 0 || ko >= 1) return;
    const ex = XB0 - .7, ez = 1.95;
    const x = ko > 0 ? mix(x1, ex, smooth(ko)) : mix(ex, x1, smooth(ki)), z = ko > 0 ? mix(z1, ez, smooth(ko)) : mix(ez, z1, smooth(ki));
    const walking = (ki > 0 && ki < 1) || ko > 0, dir = ko > 0 ? -1 : 1, ph = (ko > 0 ? ko : ki) * 16 + i;
    L.push([z, () => {
      if (!C.pj(x, 0, z)) return; const h = C.S * 1.75 * hs, X = C.X, Y = C.Y;
      clipDoor(g, rm, x < XB0 + .35, () => {
        g.fillStyle = 'rgba(6,4,3,.35)'; g.beginPath(); g.ellipse(X, Y, h * .2, h * .035, 0, 0, TAU); g.fill();
        stander(g, X, Y, h, dir, { pose: walking ? 1 : 0, ph, rx: (i === 1 ? .016 : -.016) * dir, ry: -.008, point: i === 1 ? bell(p, .53, .61) : 0 }, BROC[i], i === 1 ? lampRim : rim, BROT[i]);
      });
      if (i === 1) st.broH = [X, Y - h * 1.12];
    }]);
  });
  L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
  // the light rising from the open chest (art): a warm bloom and motes going up in it
  if (lt > 0) {
    const top = C.P(CHEST_B[0], CH.hh, CHEST_B[1]), s = C.S;
    if (top) {
      g.globalCompositeOperation = 'lighter';
      Fk.glow(g, top[0], top[1], s * 1.1 * lt, '255,206,130', .55 * lt);
      Fk.glow(g, top[0], top[1] - s * .5, s * 1.8 * lt, '255,190,110', .22 * lt);
      g.save(); g.translate(top[0], top[1] - s * .7); g.scale(s * .6, s * 1.5); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(255,214,150,${(.2 * lt).toFixed(3)})`); q.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
      const Rm = rng(91);
      for (let i = 0; i < 26; i++) {
        const u = Rm() - .5, sp = .15 + Rm() * .2, ph = Rm(), f = (ph + t * sp * .25) % 1;
        if (!C.pj(CHEST_B[0] + u * .9 + Math.sin(t * .7 + i) * .04, CH.hh + f * 1.6, CHEST_B[1] + (Rm() - .5) * .4)) continue;
        Fk.glow(g, C.X, C.Y, Math.max(1.4, .02 * C.S), '255,226,170', lt * .7 * Math.sin(Math.PI * f));
      }
      g.globalCompositeOperation = 'source-over';
    }
  }
  vignette(g, W, Hh, [6, 6, 12], .6);
  // the words
  const fs = Math.max(15, Math.min(26, wide ? Hh * .03 : W * .045));
  if (st.broH) say(g, 'أعطنا نصيبنا في الصندوق', st.broH[0] + fs * 1.5, st.broH[1] - fs * .6, fs, bell(p, .525, .605));
  if (st.baqH) say(g, 'والله ما لكم فيه شيءٌ', st.baqH.x, st.baqH.y - C.S * .55 - fs * .6, fs, bell(p, .58, .655));
  st.broH = null;
}
})();
