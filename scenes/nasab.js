(() => {
// المولد (nasab): Medina, Friday 1 Rajab 57 (Misbah p801, Masar p56). A pinhole camera in metres (x across, y up, z
// away), on a rise at the west of a small square, looking east over the flat roofs of the town to the low harra on
// the horizon. The night goes to first light. Above the house where he is born two threads of light come down out of
// the sky: from «عليّ» one runs through «الحسين» to «عليّ بن الحسين», the other through «الحسن» to «أمّ عبد الله»; they
// meet over the house, «محمّد», and the one thread goes in at the door: «هاشميٌّ من هاشميّين، علويٌّ من علويّين»
// (al-Irshad 2:158). The names are names only: al-Hasan died in 50 and is not drawn. The newborn is not drawn either.
// al-Sajjad (Holy.draw 'sajjad') stands by the door; inside, his wife is a seated veiled shadow on the lit curtain (no
// disc, no face). Everything follows from p; t only twinkles the stars, flickers the lamps, runs sparks along the threads.
//   -.05–.62 the camera tilts down from the sky to the house; .08–1 it comes a little nearer
//   .03–.09 «عليّ»   .09–.2 the threads part: «الحسين», «الحسن»   .25–.38 «عليّ بن الحسين», «أمّ عبد الله»
//   .44–.57 the threads turn in and meet   .57–.64 «محمّد»   .62–.72 one thread goes down to the door   .7–.8 the light at the door
//   .42–.96 first light
// Invented: the square, the house (two storeys, a curtained door, a lit upper window, a bench, a courtyard palm),
// about 300 houses and 70 palms of the town, the harra's line, the lamps in other windows, the clouds, the threads and
// their colours, the time of night (no checked text gives an hour), al-Sajjad's place at the door, the shadow on the curtain.
const R = rng(5701);
const bell = (p, a, b) => Math.sin(Math.PI * c01((p - a) / (b - a)));
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const m3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const blob = (g, P) => { const n = P.length; let a = P[n - 1], b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath(); };

// the house: front at z = HZ from x = HX0 to HX1, HH high, HD deep; door, upper window, bench
const HZ = 18, HX0 = -10.4, HX1 = -.6, HH = 6.3, HD = 9;
const DX = -6.2, DW = 1.25, DH = 2.25;
const WX = -2.9, WY = 3.75, WW = .78, WH = .9;
const SJ = [DX + 1.6, HZ - .85];
const EZ1 = -8; // the camera's last place
// the town behind the square
const HOUSES = [];
for (const z0 of [27, 33, 40, 48, 57, 68, 81, 96, 114, 136, 162, 194, 232, 278, 334, 400, 480, 560]) {
  const span = z0 * 1.2 + 30;
  for (let x = -span + R() * 6; x < span;) {
    const w = 4.5 + R() * 7, h = 3.3 + R() * 2.4 + (R() < .28 ? 2.3 : 0), gap = R() < .22 ? 2 + R() * 6 : .15, z = z0 + (R() - .5) * z0 * .07;
    if (!(z < HZ + HD + 5 && x + w > HX0 - 4 && x < HX1 + 5)) HOUSES.push({ x0: x, x1: x + w, z, h, d: 6 + R() * 5, tone: R(), lit: R() < (z0 < 120 ? .2 : .1) ? [.15 + R() * .7, R() < .5 ? .55 : .25, R() * TAU] : null, merl: R() < .55, door: R() < .45 ? .2 + R() * .6 : -1, beams: R() < .5 });
    x += w + gap;
  }
}
const PALMS = [];
for (let i = 0; i < 74; i++) { const z = 30 + R() ** 1.25 * 560, x = (R() - .5) * (z * 2.5 + 50); if (z < HZ + HD + 8 && x > HX0 - 5 && x < HX1 + 6) continue; PALMS.push({ x, z, h: 9 + R() * 7, v: R(), lean: (R() - .5) * .22 }); }
const COURT = { x: -10.2, z: HZ + 5.5, h: 10.2, v: .37, lean: -.09 };
const PEB = Array.from({ length: 520 }, () => [-30 + R() * 50, -4 + R() ** .8 * (HZ + 2), R(), R()]);
const MILKY = Array.from({ length: 900 }, () => { const u = R(), w = (R() + R() + R() - 1.5) * .09; return [u, w, .3 + R() * .9, .08 + R() * .3]; });
const RIDGE = Array.from({ length: 70 }, (_, i) => { const x = -4200 + i * 120; return [x, 30 + 34 * Math.sin(i * .37) * Math.sin(i * .11 + 1) + 22 * Math.sin(i * 1.3) * .5 + R() * 10]; });
const STARS = Array.from({ length: 300 }, () => [R(), -.42 + R() ** 1.3 * 1.42, .35 + R() * 1.15, .25 + R() * .65, R() * TAU, .5 + R() * 1.6]);
const CLOUDS = Array.from({ length: 8 }, () => [R(), .18 + R() * .55, .1 + R() * .2, .006 + R() * .012, .5 + R() * .5]);
const SPARK = Array.from({ length: 16 }, () => [R(), .02 + R() * .05, R()]);
// the sky at night and at first light, top to horizon
const SKN = [[4, 6, 16], [7, 11, 30], [14, 20, 48], [26, 32, 66]];
const SKD = [[14, 20, 52], [46, 50, 98], [150, 104, 118], [236, 176, 124]];

function bez(a, b, c, e, n = 40) {
  const P = [];
  for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u, k0 = v * v * v, k1 = 3 * v * v * u, k2 = 3 * v * u * u, k3 = u * u * u; P.push([k0 * a[0] + k1 * b[0] + k2 * c[0] + k3 * e[0], k0 * a[1] + k1 * b[1] + k2 * c[1] + k3 * e[1]]); }
  return P;
}
// a thread of light along P, drawn up to fraction f of its length; returns the head
function thread(g, P, f, col, s, t, sp) {
  if (f <= 0) return null;
  const Ls = [0]; for (let i = 1; i < P.length; i++) Ls.push(Ls[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const L = Ls[Ls.length - 1] * Math.min(1, f), at = (l) => { let i = 1; while (i < Ls.length - 1 && Ls[i] < l) i++; const k = (l - Ls[i - 1]) / Math.max(1e-6, Ls[i] - Ls[i - 1]); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k]; };
  const head = at(L);
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length && Ls[i] < L; i++) g.lineTo(P[i][0], P[i][1]); g.lineTo(head[0], head[1]);
  for (const [w, a] of [[11, .05], [4.6, .13], [1.5, .75]]) { g.lineWidth = w * s; g.strokeStyle = css(w < 2 ? m3(col, [255, 250, 236], .55) : col, a); g.stroke(); }
  const Fk = S.siraj.F;
  for (const [u0, v, ph] of SPARK) { const l = ((u0 + t * v + sp) % 1) * L; const q = at(l); Fk.glow(g, q[0], q[1], 5 * s, `${col[0]},${col[1]},${col[2]}`, .5 * (.6 + .4 * Math.sin(t * 3 + ph * 9))); }
  if (f < 1) Fk.glow(g, head[0], head[1], 22 * s, `${col[0]},${col[1]},${col[2]}`, .9);
  g.restore();
  return head;
}
// a name in the sky: gold ink with a soft light and a dark halo; sub: «عليه السلام» below in a lighter hand
let halo = .55;
function name(g, txt, sub, x, y, size, a, side = 0) {
  if (a <= 0) return;
  txt = enTr(txt); sub = sub && enTr(sub); // English: the page's translation, left to right
  g.save(); g.globalAlpha = Math.min(1, a); g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
  g.font = `700 ${size}px ${FONT.naskh}`; x = enFit(g, txt, x);
  if (side) { const w = g.measureText(txt).width; x = Math.max(w / 2 + 6, Math.min(g.canvas.clientWidth - w / 2 - 6, x + side * (w / 2 + size * .55))); }
  g.lineWidth = size * .3; g.strokeStyle = `rgba(6,8,22,${halo})`; g.strokeText(txt, x, y);
  g.shadowColor = 'rgba(255,196,110,.75)'; g.shadowBlur = size * .6; g.fillStyle = '#f7e2a6'; g.fillText(txt, x, y);
  if (sub) { g.shadowBlur = 0; g.font = `400 ${size * .48}px ${FONT.naskh}`; g.lineWidth = size * .16; g.strokeText(sub, x, y + size * .8); g.fillStyle = 'rgba(240,222,176,.85)'; g.fillText(sub, x, y + size * .8); }
  g.restore();
}
// a small four-pointed star where a name sits
function knot(g, x, y, s, a) {
  if (a <= 0) return;
  g.save(); g.globalCompositeOperation = 'lighter'; S.siraj.F.glow(g, x, y, 16 * s, '255,214,150', .75 * a);
  g.fillStyle = `rgba(255,244,220,${a})`; g.beginPath();
  for (let i = 0; i < 8; i++) { const r = i % 2 ? 1.2 * s : 5.5 * s, an = i / 8 * TAU; g.lineTo(x + Math.sin(an) * r, y - Math.cos(an) * r); }
  g.fill(); g.restore();
}
function palm(g, X, Y, h, v, lean, col, t, sway = 0) { // a date palm in silhouette, h px tall
  if (h < 3) return;
  const tx = X + lean * h, ty = Y - h;
  g.fillStyle = g.strokeStyle = col;
  g.beginPath(); g.moveTo(X - h * .028, Y); g.quadraticCurveTo(X + lean * h * .4, Y - h * .55, tx - h * .016, ty); g.lineTo(tx + h * .016, ty); g.quadraticCurveTo(X + lean * h * .4 + h * .03, Y - h * .55, X + h * .028, Y); g.fill();
  const n = h > 40 ? 13 : 9;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI * (1.06 - i / (n - 1) * 1.12) + Math.sin(v * 30 + i * 2.1) * .12 + Math.sin(t * .8 + i) * .02 * sway, Ln = h * (.3 + .08 * Math.sin(v * 9 + i * 1.7)), droop = .25 + Math.abs(i / (n - 1) - .5) * 1.3;
    const ex = tx + Math.cos(a) * Ln * .55, ey = ty + Math.sin(a) * Ln * .4 - Ln * .1, ux = tx + Math.cos(a) * Ln, uy = ty + Math.sin(a) * Ln * .45 + droop * Ln * .45;
    g.lineWidth = Math.max(.6, h * .016); g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(ex, ey, ux, uy); g.stroke();
    if (h > 26) for (let j = 2; j < 9; j++) { const s = j / 9, px = (1 - s) ** 2 * tx + 2 * (1 - s) * s * ex + s * s * ux, py = (1 - s) ** 2 * ty + 2 * (1 - s) * s * ey + s * s * uy, l = Ln * .16 * (1 - s * .5); g.lineWidth = Math.max(.5, h * .007); g.beginPath(); g.moveTo(px, py); g.lineTo(px - l * .45, py + l); g.moveTo(px, py); g.lineTo(px + l * .45, py + l); g.stroke(); }
  }
}

S.nasab = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, H = cv.clientHeight; if (W < 2 || H < 2 || !S.siraj?.F || !window.Holy) return;
    const g = st.g, d = cv.width / W, wide = W > 640, Fk = S.siraj.F;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round'; g.filter = 'none';
    const hwD = Math.min(W * .145, 215), fsD = Math.max(20, Math.min(28, H * .03));
    const L = wide ? { F: H * .95, cyE: H * .695, cx: Math.max(hwD + fsD * 4.5, Math.min(W * .35, W - 820)), rows: [.1, .235, .37, .5], hw: hwD, fs: fsD, s: 1 }
      : { F: W * 1.45, cyE: H * .785, cx: W * .5, rows: [.47, .552, .634, .712], hw: W * .245, fs: 15, s: .72 };
    // ----- camera: tilted up into the sky, down to the house; a little nearer -----
    const tiltH = H * .32, tilt = (1 - ease.io(seg(p, .02, .62))) * tiltH, CY = L.cyE + tilt, CX = W / 2, F = L.F, EY = 4.5;
    const EZ = mix(-16, EZ1, ease.io(seg(p, .08, 1))), EX = DX - (L.cx - CX) * (HZ - EZ1) / F;
    let PX = 0, PY = 0, PS = 0;
    const pj = (x, y, z) => { const zc = z - EZ; if (zc < .5) return false; PS = F / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
    const k = smooth(seg(p, .42, .96)), sky = SKN.map((c, i) => m3(c, SKD[i], k)), haze = m3(sky[3], sky[2], .25);
    // ----- the sky -----
    const top = CY - L.cyE - tiltH;
    let q = g.createLinearGradient(0, top, 0, CY);
    q.addColorStop(0, css(sky[0])); q.addColorStop(.5, css(sky[1])); q.addColorStop(.84, css(sky[2])); q.addColorStop(1, css(sky[3]));
    g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
    const gx = L.cx + W * (wide ? .06 : .02);
    g.save(); g.translate(gx, CY); g.scale(1, .34); q = g.createRadialGradient(0, 0, 0, 0, 0, W * .75);
    q.addColorStop(0, `rgba(255,198,140,${.08 + .5 * k})`); q.addColorStop(.35, `rgba(240,150,120,${.04 + .22 * k})`); q.addColorStop(1, 'rgba(240,150,120,0)');
    g.fillStyle = q; g.fillRect(-W * .75, -W * .75, W * 1.5, W * .75); g.restore();
    for (const [sx, sy, sr, sa, ph, sw] of STARS) {
      const y = sy * L.cyE * .92 + tilt; if (y > CY - 8) continue;
      const a = sa * (.62 + .38 * Math.sin(t * sw + ph)) * (1 - .82 * k) * Math.min(1, (CY - y) / (H * .2));
      if (a < .02) continue;
      g.fillStyle = `rgba(236,232,222,${a.toFixed(3)})`; g.fillRect(sx * W, y, sr, sr);
    }
    { // the Milky Way: a faint band of light rising from the south-east horizon (no moon on the first night of the month)
      const ax = L.cx - W * .55, ay = CY + H * .05, bx = L.cx + W * .7, by = top + (CY - top) * .02, len = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / len, ny = (bx - ax) / len, vis = (1 - .85 * k);
      g.save(); g.translate(ax, ay); g.rotate(Math.atan2(by - ay, bx - ax)); g.scale(len, H * .16);
      q = g.createRadialGradient(.5, 0, 0, .5, 0, .62); q.addColorStop(0, `rgba(150,160,200,${(.15 * vis).toFixed(3)})`); q.addColorStop(.5, `rgba(120,130,180,${(.07 * vis).toFixed(3)})`); q.addColorStop(1, 'rgba(120,130,180,0)');
      g.fillStyle = q; g.fillRect(-.2, -1, 1.4, 2); g.restore();
      if (vis > .05) for (const [u, w, sr, sa] of MILKY) { const x = ax + (bx - ax) * u + nx * w * H * 1.6, y = ay + (by - ay) * u + ny * w * H * 1.6; if (y > CY - 6 || y < 0) continue; g.fillStyle = `rgba(220,224,240,${(sa * vis * Math.min(1, (CY - y) / (H * .15))).toFixed(3)})`; g.fillRect(x, y, sr, sr); }
    }
    for (const [cx0, cy0, rx, ry, ca] of CLOUDS) { // thin streaks, dark at night, lit from below at first light
      const x = cx0 * W, y = CY - cy0 * L.cyE * .8, low = 1 - cy0;
      g.save(); g.translate(x, y); g.scale(W * rx, Math.max(2, H * ry));
      q = g.createRadialGradient(0, 0, 0, 0, 0, 1); const c = m3([30, 34, 62], m3([214, 140, 140], [250, 196, 150], low), k);
      q.addColorStop(0, css(c, (.1 + .32 * k * (.4 + low * .6)) * ca)); q.addColorStop(1, css(c, 0));
      g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
    }
    // ----- the harra on the horizon, then the ground -----
    g.beginPath(); g.moveTo(0, CY + 2);
    for (const [x, hh] of RIDGE) { if (pj(x, hh, 3400)) g.lineTo(PX, PY); }
    g.lineTo(W, CY + 2); g.closePath(); g.fillStyle = css(m3(m3([10, 12, 24], [70, 54, 70], k), haze, .55)); g.fill();
    q = g.createLinearGradient(0, CY, 0, H);
    const earth = m3([12, 12, 20], [56, 42, 44], k);
    q.addColorStop(0, css(m3(earth, haze, .7))); q.addColorStop(.12, css(m3(earth, haze, .35))); q.addColorStop(.45, css(earth)); q.addColorStop(1, css(m3(earth, [4, 4, 8], .5)));
    g.fillStyle = q; g.fillRect(0, CY, W, H - CY);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.fillStyle = st.pat; g.fillRect(0, CY, W, H - CY); g.restore();
    for (const [x, z, v, w] of PEB) { // stones and footprints on the square
      if (!pj(x, 0, z) || PX < -4 || PX > W + 4 || PY > H + 2) continue;
      const r = PS * (.05 + v * .09); if (r < .5) continue;
      g.fillStyle = w < .5 ? css(m3(earth, [0, 0, 0], .45), .7) : css(m3(earth, haze, .5), .45); g.beginPath(); g.ellipse(PX, PY, r, r * .3, 0, 0, TAU); g.fill();
    }
    // ----- the town, far to near -----
    const fog = (zc) => Math.min(.9, Math.pow(Math.max(0, zc - 12) / 560, .62) * .95);
    const wallN = [18, 18, 30], wallD = [72, 54, 58], rimC = m3([90, 96, 130], [255, 196, 140], k);
    const items = [];
    for (const o of HOUSES) items.push([o.z, () => {
      if (!pj(o.x0, 0, o.z)) return; const zc = o.z - EZ, X0 = PX, Y0 = PY, s = PS, X1 = CX + (o.x1 - EX) * s, Yt = CY + (EY - o.h) * s;
      if (X1 < -40 || X0 > W + 40 || s < .25) return;
      const f = fog(zc), base = m3(m3(wallN, wallD, k), [0, 0, 0], .25 - o.tone * .25), col = m3(base, haze, f);
      if (EX > o.x1 || EX < o.x0) { // the side wall toward the camera, in deeper shade
        const xs = EX > o.x1 ? o.x1 : o.x0, s2 = F / (zc + o.d), Xb = CX + (xs - EX) * s2;
        g.fillStyle = css(m3(m3(base, [0, 0, 0], .3), haze, fog(zc + o.d * .5))); g.beginPath(); g.moveTo(xs === o.x1 ? X1 : X0, Y0); g.lineTo(xs === o.x1 ? X1 : X0, Yt); g.lineTo(Xb, CY + (EY - o.h) * s2); g.lineTo(Xb, CY + EY * s2); g.closePath(); g.fill();
      }
      g.fillStyle = css(col); g.fillRect(X0, Yt, X1 - X0, Y0 - Yt + .5);
      if (o.merl && s > 2) { const n = Math.max(2, Math.round((o.x1 - o.x0) / 1.1)), mw = (X1 - X0) / n; for (let i = 0; i < n; i++) g.fillRect(X0 + i * mw + mw * .22, Yt - .38 * s, mw * .56, .4 * s); }
      if (s > 1.2) { g.fillStyle = css(rimC, (.1 + .45 * k) * (1 - f)); g.fillRect(X0, Yt - (o.merl ? .38 * s : 0), X1 - X0, Math.max(.6, .1 * s)); }
      if (o.beams && s > 6) { g.fillStyle = css(m3(col, [0, 0, 0], .4)); for (let x = o.x0 + .5; x < o.x1 - .3; x += .9) g.fillRect(CX + (x - EX) * s, Yt + .5 * s, .14 * s, .14 * s); }
      if (o.door >= 0 && s > 1.5) { const dx = X0 + (X1 - X0) * o.door; g.fillStyle = css(m3(col, [0, 0, 0], .55)); g.fillRect(dx - .5 * s, Y0 - 2.05 * s, s, 2.05 * s); }
      if (o.lit) {
        const lx = X0 + (X1 - X0) * o.lit[0], ly = Yt + (Y0 - Yt) * o.lit[1], fl = .8 + .2 * Math.sin(t * 2.3 + o.lit[2]) * Math.sin(t * 3.7 + o.lit[2] * 2), a = (1 - f * .6) * (1 - .45 * k) * fl;
        g.fillStyle = `rgba(255,190,110,${(.9 * a).toFixed(3)})`; g.fillRect(lx - .3 * s, ly - .35 * s, Math.max(1, .6 * s), Math.max(1, .7 * s));
        g.globalCompositeOperation = 'lighter'; Fk.glow(g, lx, ly, Math.max(3, 2.2 * s), '255,160,80', .35 * a); g.globalCompositeOperation = 'source-over';
      }
    }]);
    for (const o of [...PALMS, COURT]) items.push([o.z + .01, () => {
      if (!pj(o.x, 0, o.z) || PX < -o.h * PS || PX > W + o.h * PS) return;
      const f = fog(o.z - EZ), col = m3(m3([8, 9, 18], [40, 30, 38], k), haze, f * .95);
      palm(g, PX, PY, o.h * PS, o.v, o.lean, css(col), t, o === COURT ? 1 : 0);
    }]);
    items.push([HZ, () => { // the house where he is born
      if (!pj(HX0, 0, HZ)) return; const s = PS, X0 = PX, Y0 = PY, X1 = CX + (HX1 - EX) * s, Yt = CY + (EY - HH) * s, zc = HZ - EZ;
      const lamp = (.72 + .1 * Math.sin(t * 2.9) * Math.sin(t * 4.1)) * (1 + .55 * smooth(seg(p, .7, .8)));
      const wall = m3(m3([22, 21, 32], [84, 62, 62], k), haze, fog(zc) * .6);
      if (EX > HX1) { const s2 = F / (zc + HD), Xb = CX + (HX1 - EX) * s2; g.fillStyle = css(m3(wall, [0, 0, 0], .35)); g.beginPath(); g.moveTo(X1, Y0); g.lineTo(X1, Yt); g.lineTo(Xb, CY + (EY - HH) * s2); g.lineTo(Xb, CY + EY * s2); g.closePath(); g.fill(); }
      q = g.createLinearGradient(0, Yt, 0, Y0); q.addColorStop(0, css(m3(wall, sky[2], .18))); q.addColorStop(1, css(m3(wall, [0, 0, 0], .3)));
      g.fillStyle = q; g.fillRect(X0, Yt, X1 - X0, Y0 - Yt + .5);
      const n = Math.round((HX1 - HX0) / 1.05), mw = (X1 - X0) / n; g.fillStyle = css(m3(wall, sky[2], .1));
      for (let i = 0; i < n; i++) { g.beginPath(); g.moveTo(X0 + i * mw + mw * .2, Yt); g.lineTo(X0 + i * mw + mw * .2, Yt - .3 * s); g.quadraticCurveTo(X0 + i * mw + mw * .5, Yt - .55 * s, X0 + i * mw + mw * .8, Yt - .3 * s); g.lineTo(X0 + i * mw + mw * .8, Yt); g.fill(); }
      g.fillStyle = css(rimC, .12 + .5 * k); g.fillRect(X0, Yt - .02 * s, X1 - X0, Math.max(.8, .07 * s));
      g.save(); g.beginPath(); g.rect(X0, Yt, X1 - X0, Y0 - Yt); g.clip(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .16; g.fillStyle = st.pat; g.fillRect(X0, Yt, X1 - X0, Y0 - Yt); g.restore();
      g.fillStyle = css(m3(wall, [0, 0, 0], .45)); g.fillRect(X0, Y0 - .45 * s, X1 - X0, .45 * s); // the plinth
      for (let x = HX0 + .45; x < HX1 - .2; x += .85) g.fillRect(CX + (x - EX) * s, Yt + .42 * s, .15 * s, .15 * s); // beam ends
      for (let x = HX0 + .45; x < HX1 - .2; x += .85) g.fillRect(CX + (x - EX) * s, Yt + 3.05 * s, .13 * s, .13 * s);
      // the lamp on the wall round the door, and the bench
      const dx = CX + (DX - EX) * s, dw = DW * s, dh = DH * s;
      g.save(); g.globalCompositeOperation = 'lighter'; q = g.createRadialGradient(dx, Y0 - dh * .5, 0, dx, Y0 - dh * .5, 3.2 * s); q.addColorStop(0, `rgba(230,140,70,${(.3 * lamp).toFixed(3)})`); q.addColorStop(1, 'rgba(230,140,70,0)'); g.fillStyle = q; g.fillRect(X0, Yt, X1 - X0, Y0 - Yt); g.restore();
      g.fillStyle = css(m3(wall, [0, 0, 0], .2)); g.fillRect(dx + dw * .75, Y0 - .5 * s, 2.4 * s, .5 * s); g.fillStyle = `rgba(230,160,100,${(.25 * lamp).toFixed(3)})`; g.fillRect(dx + dw * .75, Y0 - .5 * s, 2.4 * s, .06 * s);
      // the doorway: a lintel, a curtain lit from within, and on it the shadow of a seated veiled woman
      g.fillStyle = '#1a120c'; g.fillRect(dx - dw * .62, Y0 - dh - .22 * s, dw * 1.24, .24 * s);
      q = g.createLinearGradient(0, Y0 - dh, 0, Y0); q.addColorStop(0, `rgba(196,112,52,${Math.min(1, .78 * lamp).toFixed(3)})`); q.addColorStop(1, `rgba(255,200,128,${Math.min(1, .95 * lamp).toFixed(3)})`);
      g.fillStyle = q; g.fillRect(dx - dw / 2, Y0 - dh, dw, dh);
      g.save(); g.beginPath(); g.rect(dx - dw / 2, Y0 - dh, dw, dh); g.clip();
      g.strokeStyle = 'rgba(110,52,20,.35)'; g.lineWidth = Math.max(.6, .05 * s); g.beginPath();
      for (let i = 1; i < 5; i++) { const fx = dx - dw / 2 + dw * i / 5 + Math.sin(t * .7 + i) * .015 * s; g.moveTo(fx, Y0 - dh); g.quadraticCurveTo(fx + .03 * s, Y0 - dh * .5, fx - .02 * s, Y0); } g.stroke();
      g.filter = `blur(${Math.max(.6, .05 * s).toFixed(2)}px)`; g.fillStyle = 'rgba(70,34,14,.5)'; g.beginPath(); // her shadow: seated, a veil over head and shoulders
      const bx = dx - dw * .08, u = dh;
      blob(g, [[bx - u * .3, Y0], [bx - u * .3, Y0 - u * .14], [bx - u * .2, Y0 - u * .3], [bx - u * .15, Y0 - u * .5], [bx - u * .1, Y0 - u * .64], [bx, Y0 - u * .7], [bx + u * .1, Y0 - u * .64], [bx + u * .13, Y0 - u * .5], [bx + u * .18, Y0 - u * .3], [bx + u * .3, Y0 - u * .13], [bx + u * .3, Y0]]);
      g.fill(); g.filter = 'none'; g.restore();
      g.strokeStyle = '#1a120c'; g.lineWidth = Math.max(1, .12 * s); g.strokeRect(dx - dw / 2, Y0 - dh, dw, dh);
      // the upper window, lit, with a wooden grille
      const wx = CX + (WX - EX) * s, wy = CY + (EY - WY - WH) * s;
      g.fillStyle = `rgba(255,180,100,${(.8 * lamp).toFixed(3)})`; g.fillRect(wx - WW * s / 2, wy, WW * s, WH * s);
      g.fillStyle = '#1a120c'; for (let i = 0; i <= 3; i++) g.fillRect(wx - WW * s / 2 + i * WW * s / 3 - .04 * s, wy, .08 * s, WH * s); g.fillRect(wx - WW * s / 2 - .08 * s, wy + WH * s, WW * s + .16 * s, .1 * s);
      g.save(); g.globalCompositeOperation = 'lighter'; Fk.glow(g, wx, wy + WH * s * .5, 1.6 * s, '255,160,80', .3 * lamp);
      // its light on the square
      g.translate(dx, Y0 + .6 * s); g.scale(1, .26); q = g.createRadialGradient(0, 0, 0, 0, 0, 4.4 * s); q.addColorStop(0, `rgba(255,170,90,${(.34 * lamp).toFixed(3)})`); q.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = q; g.fillRect(-4.4 * s, -4.4 * s, 8.8 * s, 8.8 * s);
      g.restore();
    }]);
    items.push([SJ[1], () => { // al-Sajjad by the door
      if (!pj(SJ[0], 0, SJ[1])) return;
      g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(PX, PY, PS * .42, PS * .09, 0, 0, TAU); g.fill();
      Holy.draw(g, { who: 'sajjad', pose: 'stand', x: PX, y: PY, h: PS * 1.75, t, amb: mix(.3, .62, k), glow: .85 });
    }]);
    items.sort((a, b) => b[0] - a[0]);
    let mist = false;
    for (const [z, fn] of items) {
      if (!mist && z < 120) { // a low mist over the far roofs
        mist = true; q = g.createLinearGradient(0, CY - H * .06, 0, CY + H * .05);
        q.addColorStop(0, css(haze, 0)); q.addColorStop(.6, css(haze, .3 + .1 * k)); q.addColorStop(1, css(haze, 0));
        g.fillStyle = q; g.fillRect(0, CY - H * .06, W, H * .11);
      }
      fn();
    }
    if (pj(-7.4, 1.9, 5.5)) { // a low wall in the near corner of the square, and a water jar on it
      const s1 = PS, X1 = PX, Yt = PY, Yb = CY + EY * s1, X0 = CX + (-17 - EX) * s1, wc = m3(m3([10, 10, 18], [44, 32, 36], k), [0, 0, 0], .2);
      q = g.createLinearGradient(0, Yt, 0, H); q.addColorStop(0, css(m3(wc, rimC, .12 * k))); q.addColorStop(1, css(m3(wc, [0, 0, 0], .5)));
      g.fillStyle = q; g.beginPath(); g.moveTo(X0, Yb); g.lineTo(X0, Yt); g.lineTo(X1 - .35 * s1, Yt); g.quadraticCurveTo(X1, Yt, X1 + .05 * s1, Yt + .45 * s1); g.lineTo(X1, Math.max(Yb, H)); g.lineTo(X0, Math.max(Yb, H)); g.fill();
      g.fillStyle = css(rimC, .1 + .35 * k); g.fillRect(X0, Yt, X1 - X0 - .1 * s1, Math.max(.8, .05 * s1));
      g.save(); g.beginPath(); g.rect(X0, Yt, X1 - X0, H - Yt); g.clip(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .2; g.fillStyle = st.pat; g.fillRect(X0, Yt, X1 - X0, H - Yt); g.restore();
    }
    // ----- the threads and the names -----
    const s = L.s, dy = tilt, cx = L.cx, [r0, r1, r2, r3] = L.rows.map((v) => v * H + dy), hw = L.hw;
    const Rt = [cx, r0], A1 = [cx + hw, r1], B1 = [cx - hw, r1], A2 = [cx + hw * .9, r2], B2 = [cx - hw * .9, r2], M = [cx, r3];
    pj(DX, DH + .25, HZ); const D = [PX, PY];
    const gA = [255, 204, 146], gB = [238, 224, 170], gM = [255, 216, 150];
    const pA1 = bez(Rt, [cx, r0 + (r1 - r0) * .7], [A1[0] - hw * .45, r1 - (r1 - r0) * .05], A1), pB1 = bez(Rt, [cx, r0 + (r1 - r0) * .7], [B1[0] + hw * .45, r1 - (r1 - r0) * .05], B1);
    const pA2 = bez(A1, [A1[0] + hw * .1, r1 + (r2 - r1) * .35], [A2[0] + hw * .1, r2 - (r2 - r1) * .35], A2), pB2 = bez(B1, [B1[0] - hw * .1, r1 + (r2 - r1) * .35], [B2[0] - hw * .1, r2 - (r2 - r1) * .35], B2);
    const pA3 = bez(A2, [A2[0], r2 + (r3 - r2) * .55], [M[0] + hw * .35, r3 - (r3 - r2) * .1], M), pB3 = bez(B2, [B2[0], r2 + (r3 - r2) * .55], [M[0] - hw * .35, r3 - (r3 - r2) * .1], M);
    const pM = bez(M, [M[0], M[1] + (D[1] - M[1]) * .45], [D[0], D[1] - (D[1] - M[1]) * .45], D);
    const f1 = ease.io(seg(p, .09, .2)), f2 = ease.io(seg(p, .25, .38)), f3 = ease.io(seg(p, .44, .57)), f4 = ease.io(seg(p, .62, .72));
    thread(g, pA1, f1, gA, s, t, 0); thread(g, pB1, f1, gB, s, t, .5);
    thread(g, pA2, f2, gA, s, t, .2); thread(g, pB2, f2, gB, s, t, .7);
    thread(g, pA3, f3, gA, s, t, .4); thread(g, pB3, f3, gB, s, t, .9);
    thread(g, pM, f4, gM, s * 1.25, t, .1);
    const merge = bell(p, .55, .66), arrive = bell(p, .69, .8);
    g.save(); g.globalCompositeOperation = 'lighter';
    if (merge > 0) Fk.glow(g, M[0], M[1], (40 + 50 * merge) * s, '255,214,150', .8 * merge);
    if (arrive > 0) { Fk.glow(g, D[0], D[1] - DH * PS * .4, (34 + 60 * arrive) * s, '255,200,130', .7 * arrive); }
    if (f4 >= 1) Fk.glow(g, D[0], D[1] - DH * PS * .4, 26 * s, '255,190,120', .3);
    g.restore();
    const nA = (a, b) => smooth(seg(p, a, b)), fs = L.fs; halo = .55 - .3 * k;
    knot(g, ...Rt, s, nA(-.04, .03)); name(g, 'عليّ', 'عليه السلام', Rt[0], Rt[1] - fs * 1.45, fs * 1.08, nA(-.03, .05));
    knot(g, ...A1, s, nA(.19, .22)); knot(g, ...B1, s, nA(.19, .22));
    name(g, 'الحسين', 'عليه السلام', A1[0], A1[1] + fs * .2, fs, nA(.19, .24), 1);
    name(g, 'الحسن', 'عليه السلام', B1[0], B1[1] + fs * .2, fs, nA(.19, .24), -1);
    knot(g, ...A2, s, nA(.37, .4)); knot(g, ...B2, s, nA(.37, .4));
    name(g, 'عليّ بن الحسين', 'عليه السلام', A2[0], A2[1] + fs * .2, fs, nA(.37, .42), 1);
    name(g, 'أمّ عبد الله', '', B2[0], B2[1] + fs * .3, fs, nA(.37, .42), -1);
    knot(g, ...M, s * 1.2, nA(.56, .6)); name(g, 'محمّد', 'عليه السلام', M[0], M[1] - fs * 1.95, fs * 1.2, nA(.57, .64));
    // a vignette
    q = g.createRadialGradient(L.cx, H * .55, Math.min(W, H) * .3, L.cx, H * .55, Math.hypot(W, H) * .7);
    q.addColorStop(0, 'rgba(3,3,10,0)'); q.addColorStop(1, 'rgba(3,3,10,.55)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
