(() => {
// جابر والغلام (al-Kafi 1:469–470, Aban b. Taghlib from al-Sadiq). Two sets, each a pinhole camera in metres (x across,
// y up, z away), the figures from S.siraj.F (siraj.js loads first); the boy al-Baqir only by Holy.draw (who 'baqir',
// child). No face is ever drawn.
//  A (the mosque, about 70 AH): the shaded colonnade of the Prophet's Mosque on stone columns under a flat roof of teak,
//    the courtyard bright beyond it. The afternoon sun stands ahead and to the right: it comes in between the columns
//    in shafts and lies on the floor in long slanting patches. Jabir, «معتجرٌ بعمامةٍ سوداء», sits in the shade by a
//    column with his staff and calls; people cross the courtyard against the light; two stop and talk.
//  B (a lane of Medina): mud-brick houses face the viewer in the low sun from behind and to the right; the houses at the
//    viewer's back throw their shadow across the lane and the foot of the far wall, broken by the light of three side
//    alleys. Jabir walks the lane to a kuttab under a palm-frond awning: a teacher, boys with tablets, the boy among them.
//    «أقبِلْ»: the boy comes; «أدبِرْ»: he goes back; «شمائلُ رسول الله»; then Jabir goes to him and bends to his head.
//   -.05–.37 A: he calls (words at .03–.15, .2–.3; «جابرٌ يهجر» .2–.34); he rises .33–.37     .37–.43 into B
//   .41–.6 he walks the lane, the camera with him     .6–.67 «أقبل»     .675–.74 «أدبر»     .745–.83 «شمائل…»
//   .82–.875 he goes to the boy     .875–.92 he bends and kisses his head     .9– «بأبي أنت وأمّي», the light
// Invented: the colonnade's measures and the sun's place, 4 passers and the pair, the lane's houses, doors, beam ends
// and alleys, the awning, the teacher and 4 boys (with tablets), the palm trunk, jar and wall stub in the foreground.
const R = rng(4691);
const nrm = (x, y, z) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; };
const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
function say(g, txt, x, y, size, a, sub) { // spoken words, cut from the checked caption, ink with a pale halo
  if (a <= 0) return;
  txt = enTr(txt); sub = sub && enTr(sub); // English: the page's translation, left to right, kept inside the frame
  g.save(); g.globalAlpha = Math.min(1, a); g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.font = `700 ${size}px ${FONT.naskh}`; x = enFit(g, txt, x); g.lineWidth = size * .34; g.strokeStyle = 'rgba(252,244,226,.88)'; g.strokeText(txt, x, y); g.fillStyle = '#2a1a0e'; g.fillText(txt, x, y);
  if (sub) { g.font = `400 ${size * .52}px ${FONT.naskh}`; g.lineWidth = size * .2; g.strokeText(sub, x, y + size * .82); g.fillText(sub, x, y + size * .82); }
  g.restore();
}
const bell = (p, a, b) => Math.sin(Math.PI * c01((p - a) / (b - a)));

// ---------- A: the colonnade ----------
const XR1 = 2.2, XR2 = -2.6, XBW = -6.8, CS = 3.6, CH = 4.6, CEIL = 5.15, CWD = .56;
const ZC = Array.from({ length: 24 }, (_, i) => -1.2 + i * CS);
const SA = nrm(.62, .52, .59); // toward the sun: ahead and to the right
const kxA = SA[2] / SA[0], kyA = SA[1] / SA[0], XLIT = XR1 - CH / kyA; // the patches reach in to x = XLIT
const JA = [-1.55, 6.9]; // Jabir's seat
const PASS = [[15, 7, 4.6, 27, -.1, .3], [4.2, 31, 13, 5, .02, .36], [22, 18, 9, 40, .12, .4], [7.5, 44, 7, 20, -.05, .2]].map(([x0, z0, x1, z1, p0, p1], i) => ({ x0, z0, x1, z1, p0, p1, ph: R() * 6, load: i === 2 }));
const PAIR = [[4.7, 15.4, -1], [5.35, 16.1, -1]];
const MOTES = Array.from({ length: 110 }, () => [R(), R(), R(), R() * TAU, .2 + R() * .5]);
const PALMA = Array.from({ length: 22 }, () => [4 + R() * 46, 88 + R() * 70, 13 + R() * 8, (R() * 3) | 0]);

// ---------- B: the lane ----------
const ZN = -5.5, ZW = 5; // the fronts of the houses behind the viewer, and of the far wall
const SB = nrm(.64, .36, -.64); // toward the sun: behind the viewer and to the right
const kB = SB[1] / -SB[2], sxB = SB[0] / -SB[2]; // height lost and x moved per metre of z toward the viewer
const NEAR = [[-40, 1.5, 7.2], [1.5, 6.2, 8.4], [6.2, 10.6, 6.9], [13.4, 17, 7.6], [17, 23.4, 8.8], [25.6, 31, 7.4], [31, 37.8, 8.2], [39.4, 80, 7.8]];
const nearH = (x) => { for (const [a, b, h] of NEAR) if (x >= a && x < b) return h; return 0; };
const litB = (x, y, z) => { const t = (z - ZN) / -SB[2]; return y + SB[1] * t > nearH(x + SB[0] * t); };
const FARH = [];
for (let x = -16; x < 64;) {
  const kut = x < 4.6 && x + 7 > -2.6;
  const w = kut ? 4.6 - x : 3 + R() * 4, h = x === -2.6 || kut ? 5.3 : 4.4 + R() * 2.6;
  if (kut && x > -2.6) { FARH.push({ x0: x, x1: -2.6, h: 4.8, tone: R(), door: .5, win: R(), up: false, merl: false, spout: .3 }); x = -2.6; continue; }
  FARH.push({ x0: x, x1: x + w, h, tone: R(), door: kut ? -1 : .2 + R() * .6, arch: R() < .5, ajar: R() < .25, win: R(), up: !kut && R() < .4, merl: R() < .5, spout: R() });
  x += w;
}
const ROOFS = Array.from({ length: 46 }, () => { const z = 9 + R() ** 1.3 * 40; return [-30 + R() * 100, z, 3 + R() * 5, 5.5 + R() * 4.5, R()]; }).sort((a, b) => b[1] - a[1]);
const PALMB = Array.from({ length: 34 }, () => [-30 + R() * 100, 12 + R() ** 1.2 * 70, 11 + R() * 9, (R() * 3) | 0]).sort((a, b) => b[1] - a[1]);
const MARKS = Array.from({ length: 700 }, () => [-24 + R() * 80, ZN + .3 + R() * (ZW - ZN - .3), R(), R()]);
const KUT = { x0: -2.1, x1: 3.55, z0: 2.55, y: 2.55, posts: [-1.95, .7, 3.3] };
const BOYS = [[-.45, 4.2, .74], [.32, 4.12, .7], [1.08, 4.22, .76], [1.78, 4.1, .72]];
const TEACH = [-1.38, 4.42];
const SPOTS = Array.from({ length: 40 }, () => [KUT.x0 + .2 + R() * (KUT.x1 - KUT.x0 - .4), KUT.z0 + .3 + R() * 2, .04 + R() * .08]);
const FG = [[17.4, -1.3, 'palm'], [9.6, -1.75, 'jar'], [27.2, -1.1, 'wall']];
const JS0 = [31, 1.6], JS1 = [5.7, 1.6], J3 = [3.02, 3.28];
const B0 = [2.38, 3.95], B1 = [4.55, 2.05], B2 = [2.42, 3.5];
const DUST = Array.from({ length: 70 }, () => [R(), R(), R(), R() * TAU]);

S.kuttab = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.siraj && S.siraj.F; if (!Fk) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    if (!st.palm) { st.palm = [0, 1, 2].map((v) => [Fk.palmSprite(v, '#5d5a3c'), Fk.palmSprite(v, '#8d8a6e'), Fk.palmSprite(v, '#20180f')]); st.pat = g.createPattern(grainTile(), 'repeat'); }
    st.jA = st.jH = st.bH = null;
    const mixB = smooth(seg(p, .37, .43));
    if (mixB < 1) drawA(g, W, Hh, p, t, st, Fk, wide);
    if (mixB > 0) {
      if (mixB < 1) { // through the bright: B is painted apart and laid over A
        if (!st.off || st.off.width !== cv.width || st.off.height !== cv.height) { st.off = Fk.mk(cv.width, cv.height); st.og = st.off.getContext('2d'); }
        const o = st.og; o.setTransform(d, 0, 0, d, 0, 0); o.globalAlpha = 1; o.globalCompositeOperation = 'source-over'; o.lineCap = 'round'; o.lineJoin = 'round';
        drawB(o, W, Hh, p, t, st, Fk, wide);
        g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = mixB; g.drawImage(st.off, 0, 0); g.globalAlpha = 1; g.setTransform(d, 0, 0, d, 0, 0);
        g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,240,210,${(.22 * Math.sin(Math.PI * mixB)).toFixed(3)})`; g.fillRect(0, 0, W, Hh); g.globalCompositeOperation = 'source-over';
      } else drawB(g, W, Hh, p, t, st, Fk, wide);
    }
  },
};

function drawA(g, W, Hh, p, t, st, Fk, wide) {
  const { elder, man, glow } = Fk;
  const Fo = wide ? Math.min(Hh * 1.1, W * .78) : W * 1.3, CX = W / 2, CY = Hh * (wide ? .52 : .62);
  const push = smooth(seg(p, -.05, .4)), EZ = mix(-4.4, -2.4, push), EY = 1.45, JZ = JA[1];
  const EX = JA[0] - ((wide ? .36 : .34) * W - CX) * (JZ - EZ) / Fo;
  let PX = 0, PY = 0, PS = 0;
  const pj = (x, y, z) => { const zc = z - EZ; if (zc < .25) return false; PS = Fo / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
  const P = (x, y, z) => (pj(x, y, z) ? [PX, PY] : null);
  const poly = (pts) => { const ok = pts.filter(Boolean); if (ok.length < 3) return false; g.beginPath(); g.moveTo(...ok[0]); ok.slice(1).forEach((v) => g.lineTo(...v)); g.closePath(); return true; };
  const z0 = EZ + .3, zF = 86;
  // ----- the sky over the courtyard: hot and pale, the glare of the sun off to the upper right -----
  let q = g.createLinearGradient(0, 0, 0, CY); q.addColorStop(0, '#aebfc6'); q.addColorStop(.6, '#dcd8c4'); q.addColorStop(1, '#f2e4c2');
  g.fillStyle = q; g.fillRect(0, 0, W, CY + 1);
  q = g.createRadialGradient(W * 1.05, -Hh * .1, 0, W * 1.05, -Hh * .1, W * .7); q.addColorStop(0, 'rgba(255,250,232,.9)'); q.addColorStop(1, 'rgba(255,250,232,0)'); g.fillStyle = q; g.fillRect(0, 0, W, CY + 1);
  // palms beyond the far wall, pale in the haze
  for (const [x, z, h, v] of PALMA) { if (!pj(x, 0, z)) continue; const ph = h * PS; g.globalAlpha = .55; g.drawImage(st.palm[v][1], PX - ph * .4, PY - ph, ph * .8, ph); g.globalAlpha = 1; }
  // the far end of the courtyard and the far colonnade, in their own shade against the light
  if (poly([P(XR1, 0, zF), P(XR1, 6.4, zF), P(40, 6.4, zF), P(40, 0, zF)])) { g.fillStyle = '#a99478'; g.fill(); }
  { const a = P(36, 0, z0 + 6), b = P(36, 5.4, z0 + 6), c = P(36, 5.4, zF), e = P(36, 0, zF); if (poly([a, b, c, e])) { q = g.createLinearGradient(0, b[1], 0, a[1]); q.addColorStop(0, '#6e5a46'); q.addColorStop(1, '#4a3a2e'); g.fillStyle = q; g.fill(); }
    g.fillStyle = '#b39d80'; for (let z = 4; z < zF; z += CS) { const c0 = P(36, 0, z), c1 = P(36, 4.8, z); if (c0 && c1) g.fillRect(c0[0] - .28 * PS, c1[1], .56 * PS, c0[1] - c1[1]); } }
  // ----- the courtyard floor, bright; then the colonnade's floor in shade -----
  q = g.createLinearGradient(0, CY, 0, Hh); q.addColorStop(0, '#efdcb4'); q.addColorStop(.2, '#e8cf9e'); q.addColorStop(1, '#d9b780');
  g.fillStyle = q; g.fillRect(0, CY, W, Hh - CY);
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .18; g.fillStyle = st.pat; g.fillRect(0, CY, W, Hh - CY); g.restore();
  // the passers and the pair: where they are, and their long shadows toward the viewer
  const folk = [];
  PASS.forEach((o) => { const k = c01((p - o.p0) / (o.p1 - o.p0)); if (k <= 0 || k >= 1) return; const x = mix(o.x0, o.x1, k), z = mix(o.z0, o.z1, k); folk.push({ x, z, dir: Math.sign(o.x1 - o.x0) || 1, walk: 1, ph: o.ph + Math.hypot(o.x1 - o.x0, o.z1 - o.z0) * k / .55 * Math.PI, load: o.load }); });
  PAIR.forEach(([x, z, dir], i) => folk.push({ x, z, dir, walk: 0, point: i === 0 }));
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(176,150,128)';
  for (const f of folk) { const a = P(f.x - .2, 0, f.z), b = P(f.x + .2, 0, f.z), c = P(f.x + .2 - 1.75 / kyA, 0, f.z - 1.75 / kyA * kxA), e = P(f.x - .2 - 1.75 / kyA, 0, f.z - 1.75 / kyA * kxA); if (poly([a, b, c, e])) g.fill(); }
  g.restore();
  if (poly([P(XBW, 0, z0), P(XR1, 0, z0), P(XR1, 0, zF), P(XBW, 0, zF)])) { q = g.createLinearGradient(0, CY, 0, Hh); q.addColorStop(0, '#806650'); q.addColorStop(1, '#5c4636'); g.fillStyle = q; g.fill(); g.save(); g.clip(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .2; g.fillStyle = st.pat; g.fillRect(0, CY, W, Hh - CY); g.restore(); }
  // the sun's patches on the colonnade floor, slanting in between the columns
  const gaps = []; for (let i = 0; i < ZC.length - 1; i++) gaps.push([ZC[i] + CWD / 2, ZC[i + 1] - CWD / 2]);
  const dzL = (XR1 - XLIT) * kxA;
  for (const [za, zb] of gaps) {
    const pts = [P(XR1, 0, za), P(XR1, 0, zb), P(XLIT, 0, zb - dzL), P(XLIT, 0, za - dzL)];
    if (!poly(pts)) continue;
    g.fillStyle = 'rgba(247,226,180,.92)'; g.fill();
  }
  // the far (back) wall of the colonnade and the ceiling of teak, warm with the light thrown up from the floor
  if (poly([P(XBW, 0, z0), P(XBW, CEIL, z0), P(XBW, CEIL, zF), P(XBW, 0, zF)])) { q = g.createLinearGradient(0, 0, W * .35, 0); q.addColorStop(0, '#4a382c'); q.addColorStop(1, '#7a614a'); g.fillStyle = q; g.fill(); }
  for (let z = 3.6; z < zF; z += 7.2) { const a = P(XBW, 1.4, z), b = P(XBW, 2.9, z + 1.1); if (a && b) { g.fillStyle = 'rgba(40,28,20,.5)'; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(a[0], b[1] + (a[1] - b[1]) * .15); g.quadraticCurveTo((a[0] + b[0]) / 2, b[1] - (a[1] - b[1]) * .1, b[0], b[1] + (a[1] - b[1]) * .15); g.lineTo(b[0], a[1] + (b[1] - a[1]) * 0); g.closePath(); g.fill(); } }
  if (poly([P(XBW, CEIL, z0), P(XR1 + .3, CEIL, z0), P(XR1 + .3, CEIL, zF), P(XBW, CEIL, zF)])) { q = g.createLinearGradient(0, 0, 0, CY); q.addColorStop(0, '#2a1d14'); q.addColorStop(1, '#5a4330'); g.fillStyle = q; g.fill(); }
  g.strokeStyle = 'rgba(20,12,8,.55)';
  for (let z = Math.ceil(z0 / 1.2) * 1.2; z < zF; z += 1.2) { const a = P(XBW, CEIL, z), b = P(XR1 + .3, CEIL, z); if (!a || !b) continue; g.lineWidth = Math.max(.6, .12 * PS); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
  // ----- what stands: the two rows of columns with their beams, the folk of the courtyard, Jabir -----
  const L2 = [];
  const colAt = (x, z, i, row) => L2.push([z, () => {
    const a = P(x, 0, z); if (!a) return; const s = PS, top = P(x, CH, z)[1], w = CWD * s;
    const lit = row === 2 ? c01(1 - Math.abs(((z - (XR1 - x) * kxA) % CS + CS) % CS - CS / 2) / 1.3) : 0;
    q = g.createLinearGradient(a[0] - w / 2, 0, a[0] + w / 2, 0);
    if (row === 1) { q.addColorStop(0, '#3e3026'); q.addColorStop(.8, '#5d4838'); q.addColorStop(1, '#cdb08a'); } else { q.addColorStop(0, '#4b3a2d'); q.addColorStop(1, '#7a614c'); }
    g.fillStyle = q; g.fillRect(a[0] - w / 2, top, w, a[1] - top);
    g.fillStyle = row === 1 ? '#4a392c' : '#5a4636'; g.fillRect(a[0] - w * .7, top - .3 * s, w * 1.4, .3 * s); g.fillRect(a[0] - w * .62, a[1] - .22 * s, w * 1.24, .22 * s);
    if (lit > 0) { g.fillStyle = `rgba(250,226,180,${(.55 * lit).toFixed(3)})`; g.fillRect(a[0], a[1] - .55 * s, w / 2, .55 * s); }
    const n = P(x, CH, z + CS); if (n) { const b = P(x, CEIL - .02, z), e = P(x, CEIL - .02, z + CS); g.fillStyle = row === 1 ? '#3a2b20' : '#4a382a'; g.beginPath(); g.moveTo(a[0], top - .3 * s); g.lineTo(n[0], n[1] - .3 * PS); g.lineTo(e[0], e[1]); g.lineTo(b[0], b[1]); g.closePath(); g.fill(); if (row === 1) { g.strokeStyle = 'rgba(255,236,200,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(a[0] + w * .5, top - .3 * s); g.lineTo(n[0] + w * .5 * PS / s, n[1] - .3 * PS); g.stroke(); } }
  }]);
  ZC.forEach((z, i) => { if (z > z0 - CS) { colAt(XR1, z, i, 1); colAt(XR2, z, i, 2); } });
  for (const f of folk) L2.push([f.z, () => {
    if (!pj(f.x, 0, f.z)) return; const h = PS * 1.75;
    man(g, PX, PY, h, f.dir, { pose: f.walk ? 1 : 0, ph: f.ph, load: f.load, rx: .02 * f.dir, ry: -.01 }, '#5a4a3e', 'rgba(255,244,214,.95)');
    if (f.point) { g.save(); g.translate(PX, PY); g.scale(h * f.dir, h); g.fillStyle = '#5a4a3e'; g.beginPath(); Fk.limb(g, [[.04, -.8], [.22, -.74], [.36, -.72]], [.04, .034, .028]); g.fill(); g.restore(); }
  }]);
  const rise = smooth(seg(p, .33, .37));
  L2.push([JZ, () => {
    if (!pj(JA[0], 0, JZ)) return; const h = PS * 1.75;
    g.fillStyle = 'rgba(40,26,16,.3)'; g.beginPath(); g.ellipse(PX - .25 * PS, PY + .02 * PS, .55 * PS, .09 * PS, 0, 0, TAU); g.fill();
    const call = Math.max(bell(p, .03, .15), bell(p, .2, .3));
    if (rise < 1) { g.globalAlpha = 1 - rise; elder(g, PX, PY, h, 1, { pose: 3, call }, '#2c221b', 'rgba(255,232,190,.75)', .016); }
    if (rise > 0) { g.globalAlpha = rise; elder(g, PX, PY, h, 1, { pose: 0 }, '#2c221b', 'rgba(255,232,190,.75)', .016); }
    g.globalAlpha = 1;
    st.jA = [PX, PY - h * (rise > .5 ? 1.08 : .72), PS];
  }]);
  L2.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
  // ----- the shafts of sun between the columns, and the dust turning in them -----
  g.globalCompositeOperation = 'lighter';
  for (const [za, zb] of gaps) {
    if (zb < z0 + 4) continue;
    const pts = [P(XR1, CH, za), P(XR1, CH, zb), P(XLIT, 0, zb - dzL), P(XLIT, 0, za - dzL)];
    if (!poly(pts)) continue;
    const ok = pts.filter(Boolean); q = g.createLinearGradient(ok[0][0], ok[0][1], ok[ok.length - 1][0], ok[ok.length - 1][1]);
    q.addColorStop(0, 'rgba(255,236,190,.1)'); q.addColorStop(1, 'rgba(255,236,190,.015)'); g.fillStyle = q; g.fill();
  }
  for (const [u, v, w, ph, sp] of MOTES) {
    const gi = 1 + ((u * 7) | 0), gp = gaps[gi]; if (!gp) continue;
    const f = (v + t * .01 * sp) % 1, x = mix(XR1, XLIT, f), y = CH * (1 - f) * (.2 + .8 * w) + Math.sin(t * sp + ph) * .08, z = mix(gp[0], gp[1], (u * 7) % 1) - (XR1 - x) * kxA + Math.cos(t * sp * .7 + ph) * .1;
    if (!pj(x, y, z)) continue; glow(g, PX, PY, Math.max(1.5, .025 * PS), '255,236,200', .5 + .3 * Math.sin(t * 2 + ph));
  }
  // the glare of the courtyard
  q = g.createLinearGradient(W * .45, 0, W, 0); q.addColorStop(0, 'rgba(255,244,220,0)'); q.addColorStop(1, 'rgba(255,244,220,.22)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  g.globalCompositeOperation = 'source-over';
  // ----- the words -----
  const fs = Math.max(15, Math.min(28, (wide ? Hh * .03 : W * .05)));
  if (st.jA) {
    const [jx, jy] = st.jA, a = Math.max(bell(p, .03, .15), bell(p, .2, .3)) * (1 - rise);
    say(g, 'يا باقرَ العلم', jx + fs * 1.6, jy - fs * .9, fs * 1.15, a);
  }
  if (pj(PAIR[0][0] + .3, 2.3, PAIR[0][1] + .3)) say(g, 'جابرٌ يهجر', PX, PY + (window.EN?.on && !wide ? fs * 2.6 : 0), fs * .9, bell(p, .2, .34)); // English on a phone: a line lower, clear of «يا باقر العلم»
  // a vignette, warm
  q = g.createRadialGradient(W * .4, Hh * .55, Math.min(W, Hh) * .35, W * .4, Hh * .55, Math.hypot(W, Hh) * .7);
  q.addColorStop(0, 'rgba(40,24,12,0)'); q.addColorStop(1, 'rgba(40,24,12,.42)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
}

function drawB(g, W, Hh, p, t, st, Fk, wide) {
  const { elder, sitter, glow, limb } = Fk;
  const Fo = wide ? Math.min(Hh * .8, W * .55) : W * 1.5, CX = W / 2, CY = Hh * (wide ? .56 : .66);
  // ----- where everyone is -----
  const walk = seg(p, .41, .6), jw = mix(walk, smooth(walk), .5), go = smooth(seg(p, .82, .875)), stoop = ease.io(seg(p, .875, .92));
  const jx = go > 0 ? mix(JS1[0], J3[0], go) : mix(JS0[0], JS1[0], jw), jz = go > 0 ? mix(JS1[1], J3[1], go) : JS1[1];
  const jMoving = (walk > 0 && walk < 1) || (go > 0 && go < 1), jph = (go > 0 ? 25.3 + Math.hypot(jx - JS1[0], jz - JS1[1]) : JS0[0] - jx) / .5 * Math.PI;
  const a1 = seg(p, .6, .615), a2 = smooth(seg(p, .615, .67)), a3 = smooth(seg(p, .68, .735));
  const bx = a3 > 0 ? mix(B1[0], B2[0], a3) : mix(B0[0], B1[0], a2), bz = a3 > 0 ? mix(B1[1], B2[1], a3) : mix(B0[1], B1[1], a2);
  const bMoving = (a2 > 0 && a2 < 1) || (a3 > 0 && a3 < 1), bBack = a3 > 0 && a3 < 1, bph = (a3 > 0 ? 1.7 + a3 * 1.4 : a2 * 1.7) / .36;
  // ----- camera: along the lane with him, then holding on the kuttab; a slow push at the end -----
  const settle = smooth(seg(p, .52, .64)), EY = 1.55, EZ = mix(-5, -4.1, smooth(seg(p, .6, 1.05)));
  const camJ = go > 0 ? JS1[0] : jx, PSJ = Fo / (JS1[1] - EZ);
  const EX = camJ - ((wide ? mix(.5, .58, settle) : mix(.55, .7, settle)) * W - CX) / PSJ - settle * (wide ? .55 : 1.1);
  let PX = 0, PY = 0, PS = 0;
  const pj = (x, y, z) => { const zc = z - EZ; if (zc < .25) return false; PS = Fo / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
  const P = (x, y, z) => (pj(x, y, z) ? [PX, PY] : null);
  const poly = (pts) => { const ok = pts.filter(Boolean); if (ok.length < 3) return false; g.beginPath(); g.moveTo(...ok[0]); ok.slice(1).forEach((v) => g.lineTo(...v)); g.closePath(); return true; };
  const xL = EX - (CX + 40) / Fo * (ZW - EZ) * 1.2, xR = EX + (W - CX + 40) / Fo * (ZW - EZ) * 1.2;
  // ----- the sky, warm toward the sun behind the viewer; a far ridge in haze -----
  let q = g.createLinearGradient(0, 0, 0, CY); q.addColorStop(0, '#9fb7c6'); q.addColorStop(.55, '#cdd0c4'); q.addColorStop(1, '#ecdcbc');
  g.fillStyle = q; g.fillRect(0, 0, W, CY + 1);
  q = g.createRadialGradient(W * 1.1, 0, 0, W * 1.1, 0, W * .8); q.addColorStop(0, 'rgba(255,236,200,.55)'); q.addColorStop(1, 'rgba(255,236,200,0)'); g.fillStyle = q; g.fillRect(0, 0, W, CY);
  g.fillStyle = '#c4bfb2'; g.beginPath(); g.moveTo(0, CY + 2);
  for (let X = 0; X <= W + 12; X += 12) { const wx = EX + (X - CX) / Fo * 2600; g.lineTo(X, CY + Fo / 2600 * (EY - 60 - 50 * Math.sin(wx * .0016 + .5) - 30 * Math.sin(wx * .0047))); }
  g.lineTo(W, CY + 2); g.closePath(); g.fill();
  // ----- the roofs and palms beyond the far wall, far to near, hazier with distance -----
  const HZ = [222, 214, 196];
  const back = [];
  ROOFS.forEach(([x, z, w, h, v]) => back.push([z, () => {
    if (x + w < xL - 10 || x > xR + 10) return; const a = P(x, 0, z), b = P(x + w, h, z); if (!a || !b) return; const fog = 1 - Math.exp(-(z - 5) / 34);
    const lit = lerp3([214, 176, 128], [232, 200, 150], v), col = lerp3(lit, HZ, fog * .8);
    g.fillStyle = css(col); g.fillRect(a[0], b[1], b[0] - a[0], a[1] - b[1]);
    const side = x + w < EX ? 1 : x > EX ? -1 : 0; // the side face we see: lit on the right of the lane (x faces), shaded on the left
    if (side) { const xs = side > 0 ? x + w : x, c = P(xs, h, z + 2.2), e = P(xs, 0, z + 2.2), f = side > 0 ? [b[0], b[1]] : [a[0], b[1]]; if (c && e) { g.fillStyle = css(lerp3(side > 0 ? lerp3(lit, [255, 214, 160], .25) : lerp3(lit, [90, 70, 64], .5), HZ, fog * .8)); g.beginPath(); g.moveTo(f[0], f[1]); g.lineTo(c[0], c[1]); g.lineTo(e[0], e[1]); g.lineTo(f[0], a[1]); g.closePath(); g.fill(); } }
    g.fillStyle = css(lerp3([120, 88, 60], HZ, fog * .85)); for (let k = x + .35; k < x + w - .2; k += .55) { const m = P(k, h - .45, z); if (m) g.fillRect(m[0], m[1], Math.max(1, .1 * PS), Math.max(1, .1 * PS)); }
  }]));
  PALMB.forEach(([x, z, h, v]) => back.push([z, () => { if (!pj(x, 0, z)) return; const ph = h * PS; if (PX < -ph || PX > W + ph) return; g.globalAlpha = 1 - Math.exp(-(z - 5) / 30) * .7; g.drawImage(st.palm[v][z > 40 ? 1 : 0], PX - ph * .4, PY - ph, ph * .8, ph); g.globalAlpha = 1; }]));
  back.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
  // roof rooms set back on some of the lane's houses
  for (const hs of FARH) if (hs.up && hs.x1 > xL && hs.x0 < xR) { const a = P(hs.x0 + .6, hs.h, ZW + 1.4), b = P(hs.x0 + .6 + (hs.x1 - hs.x0) * .45, hs.h + 2.4, ZW + 1.4); if (a && b) { g.fillStyle = '#d6ae7c'; g.fillRect(a[0], b[1], b[0] - a[0], a[1] - b[1]); g.fillStyle = '#5a4030'; g.fillRect(a[0] + (b[0] - a[0]) * .35, b[1] + (a[1] - b[1]) * .3, (b[0] - a[0]) * .22, (a[1] - b[1]) * .4); } }
  // ----- the far wall: house fronts of mud brick in the low sun -----
  for (const hs of FARH) {
    if (hs.x1 < xL || hs.x0 > xR) continue;
    const a = P(hs.x0, 0, ZW), b = P(hs.x1, hs.h, ZW); if (!a || !b) continue; const s = PS, X = (x) => a[0] + (x - hs.x0) * s, Y = (y) => a[1] - y * s;
    q = g.createLinearGradient(0, b[1], 0, a[1]); const c0 = lerp3([226, 188, 138], [214, 170, 120], hs.tone);
    q.addColorStop(0, css(lerp3(c0, [240, 210, 160], .2))); q.addColorStop(.85, css(c0)); q.addColorStop(1, css(lerp3(c0, [150, 110, 76], .5)));
    g.fillStyle = q; g.fillRect(a[0], b[1], b[0] - a[0], a[1] - b[1]);
    g.fillStyle = 'rgba(255,240,210,.18)'; g.fillRect(X(hs.x0 + (hs.x1 - hs.x0) * hs.tone * .5), Y(hs.h * .7), (hs.x1 - hs.x0) * .3 * s, hs.h * .2 * s); // a patch of fresher plaster
    g.fillStyle = 'rgba(120,80,50,.08)'; for (let y = .35; y < hs.h - .3; y += .32) g.fillRect(a[0], Y(y), b[0] - a[0], Math.max(.5, .025 * s)); // the courses of brick
    g.fillStyle = 'rgba(90,60,40,.35)'; g.fillRect(a[0], b[1] - .02 * s, Math.max(1, .06 * s), a[1] - b[1]); // the joint between houses
    g.fillStyle = '#6a4a32'; for (let x = hs.x0 + .3; x < hs.x1 - .15; x += .5) { g.fillRect(X(x), Y(hs.h - .42), .11 * s, .11 * s); g.fillStyle = 'rgba(80,50,30,.35)'; g.fillRect(X(x) - .04 * s, Y(hs.h - .53), .11 * s, .12 * s); g.fillStyle = '#6a4a32'; } // beam ends and their shadows
    if (hs.merl) { g.fillStyle = css(c0); for (let x = hs.x0 + .1; x < hs.x1 - .3; x += .62) { g.beginPath(); g.moveTo(X(x), Y(hs.h)); g.lineTo(X(x), Y(hs.h + .22)); g.lineTo(X(x + .15), Y(hs.h + .38)); g.lineTo(X(x + .3), Y(hs.h + .22)); g.lineTo(X(x + .3), Y(hs.h)); g.fill(); } }
    if (hs.spout > .4) { const sx = X(hs.x0 + (hs.x1 - hs.x0) * (hs.spout > .7 ? .15 : .85)); g.fillStyle = '#5a3e28'; g.fillRect(sx - .06 * s, Y(hs.h - .18), .12 * s, .12 * s); g.fillStyle = 'rgba(90,60,40,.25)'; g.fillRect(sx - .1 * s, Y(hs.h - .3), .07 * s, (hs.h - .5) * s * .9); }
    if (hs.win > .3 && hs.x1 - hs.x0 > 2.4) { const wx = hs.x0 + (hs.x1 - hs.x0) * (hs.door > .5 ? .25 : .7); g.fillStyle = '#3a2618'; g.fillRect(X(wx), Y(3.7), .55 * s, .6 * s); g.strokeStyle = '#8a6440'; g.lineWidth = Math.max(.6, .04 * s); for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(X(wx + k * .1375), Y(3.7)); g.lineTo(X(wx + k * .1375), Y(3.1)); g.stroke(); } g.fillStyle = '#7a5838'; g.fillRect(X(wx - .08), Y(3.78), .71 * s, .08 * s); }
    if (hs.door > 0) {
      const dx = hs.x0 + (hs.x1 - hs.x0) * hs.door - .55, dw = 1.1, dh = 2.15;
      g.fillStyle = '#6e5038'; g.fillRect(X(dx - .12), Y(dh + .14), (dw + .24) * s, .14 * s); // the lintel
      g.fillStyle = hs.ajar ? '#21160e' : '#5a3a24'; g.beginPath(); g.moveTo(X(dx), Y(0)); g.lineTo(X(dx), Y(hs.arch ? dh - .3 : dh));
      if (hs.arch) g.quadraticCurveTo(X(dx + dw / 2), Y(dh + .28), X(dx + dw), Y(dh - .3)); else g.lineTo(X(dx + dw), Y(dh));
      g.lineTo(X(dx + dw), Y(0)); g.closePath(); g.fill();
      if (hs.ajar) { g.fillStyle = '#5a3a24'; g.fillRect(X(dx + dw * .62), Y(hs.arch ? dh - .32 : dh - .02), dw * .38 * s, (hs.arch ? dh - .32 : dh - .02) * s); }
      else { g.strokeStyle = 'rgba(30,18,10,.45)'; g.lineWidth = Math.max(.5, .025 * s); for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(X(dx + k * dw / 4), Y(.05)); g.lineTo(X(dx + k * dw / 4), Y(dh - .35)); g.stroke(); } g.fillStyle = '#c8a060'; g.beginPath(); g.arc(X(dx + dw * .78), Y(1.05), Math.max(1, .04 * s), 0, TAU); g.fill(); }
    }
    q = g.createLinearGradient(0, Y(.5), 0, a[1]); q.addColorStop(0, 'rgba(110,76,50,0)'); q.addColorStop(1, 'rgba(110,76,50,.4)'); g.fillStyle = q; g.fillRect(a[0], Y(.5), b[0] - a[0], .5 * s); // the damp at the foot of the wall
  }
  // ----- the lane's floor of beaten earth, its marks -----
  pj(0, 0, ZW); const yW = PY;
  q = g.createLinearGradient(0, yW, 0, Hh); q.addColorStop(0, '#d9b98a'); q.addColorStop(1, '#c49a68'); g.fillStyle = q; g.fillRect(0, yW, W, Hh - yW);
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .22; g.fillStyle = st.pat; g.fillRect(0, yW, W, Hh - yW); g.restore();
  for (const [x, z, a, b] of MARKS) { if (x < xL - 2 || x > xR + 2 || !pj(x, 0, z)) continue; const l = Math.min(30, PS * (.06 + a * .12)); g.fillStyle = b < .5 ? 'rgba(110,76,46,.28)' : 'rgba(255,240,210,.3)'; g.fillRect(PX - l / 2, PY, l, Math.max(.6, PS * .012)); }
  // the kuttab's mat and the light through the fronds on it
  if (poly([P(KUT.x0 + .2, 0, KUT.z0 + .35), P(KUT.x1 - .3, 0, KUT.z0 + .35), P(KUT.x1 - .3, 0, ZW - .05), P(KUT.x0 + .2, 0, ZW - .05)])) { g.fillStyle = '#b8955a'; g.fill(); g.save(); g.clip(); g.strokeStyle = 'rgba(110,80,40,.35)'; g.lineWidth = 1; for (let x = KUT.x0 + .3; x < KUT.x1 - .3; x += .12) { const a = P(x, 0, KUT.z0 + .35), b = P(x, 0, ZW); if (a && b) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } } g.restore(); }
  // ----- the shadows: of the houses behind the viewer (broken by three alleys), and of the awning on the wall -----
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(150,128,150)'; g.beginPath();
  const zc0 = EZ + .3;
  for (const [xa, xb, h] of NEAR) {
    if (xb - (ZW - ZN) * sxB < xL - 4 || xa - (zc0 - ZN) * sxB > xR + 4) continue;
    const zm = Math.min(ZW, ZN + h / kB), sh = (z) => (z - ZN) * sxB;
    const pts = [P(xa - sh(zc0), 0, zc0), P(xb - sh(zc0), 0, zc0), P(xb - sh(zm), 0, zm), P(xa - sh(zm), 0, zm)].filter(Boolean);
    if (pts.length === 4) { g.moveTo(...pts[0]); pts.slice(1).forEach((v) => g.lineTo(...v)); g.closePath(); }
    const yw = h - (ZW - ZN) * kB; // on the far wall, with the teeth of the parapet
    if (yw > 0) { const x0 = xa - sh(ZW), x1 = xb - sh(ZW), a = P(x0, 0, ZW); if (a) { const s = PS; g.moveTo(a[0], a[1]); g.lineTo(a[0], a[1] - yw * s); for (let x = x0; x < x1 - .3; x += .62) { g.lineTo(a[0] + (x - x0) * s, a[1] - (yw + .25) * s); g.lineTo(a[0] + (x - x0 + .3) * s, a[1] - (yw + .25) * s); g.lineTo(a[0] + (x - x0 + .3) * s, a[1] - yw * s); g.lineTo(a[0] + (x - x0 + .62) * s, a[1] - yw * s); } g.lineTo(a[0] + (x1 - x0) * s, a[1] - yw * s); g.lineTo(a[0] + (x1 - x0) * s, a[1]); g.closePath(); } }
  }
  g.fill();
  // the awning's shadow on the wall behind the boys
  { const tW = (ZW - KUT.z0) / -SB[2], dyW = SB[1] * tW, dxW = SB[0] * tW; if (poly([P(KUT.x0 - dxW, KUT.y - dyW, ZW), P(KUT.x1 - dxW, KUT.y - dyW, ZW), P(KUT.x1, KUT.y, ZW), P(KUT.x0, KUT.y, ZW)])) { g.fillStyle = 'rgb(170,150,160)'; g.fill(); }
    if (poly([P(KUT.x0, 0, ZW), P(KUT.x1, 0, ZW), P(KUT.x1, KUT.y - dyW, ZW), P(KUT.x0, KUT.y - dyW, ZW)])) { g.fillStyle = 'rgb(205,190,190)'; g.fill(); } }
  g.restore();
  // ----- what stands, far to near -----
  const L2 = [];
  const lightOn = (x, y, z) => (litB(x, y, z) ? 1 : 0);
  // the awning: posts, the underside of fronds on beams, the ragged front edge
  KUT.posts.forEach((x) => L2.push([KUT.z0 + .02, () => { const a = P(x, 0, KUT.z0), b = P(x, KUT.y, KUT.z0); if (!a || !b) return; const w = .15 * PS; q = g.createLinearGradient(a[0] - w / 2, 0, a[0] + w / 2, 0); q.addColorStop(0, '#5a3e28'); q.addColorStop(1, lightOn(x, 1.2, KUT.z0) ? '#b08458' : '#6a4a30'); g.fillStyle = q; g.fillRect(a[0] - w / 2, b[1], w, a[1] - b[1]); }]));
  L2.push([KUT.z0 + 1.2, () => {
    if (!poly([P(KUT.x0, KUT.y, KUT.z0), P(KUT.x1, KUT.y, KUT.z0), P(KUT.x1, KUT.y, ZW), P(KUT.x0, KUT.y, ZW)])) return;
    g.fillStyle = '#5a442c'; g.fill(); g.save(); g.clip(); g.strokeStyle = 'rgba(30,20,12,.5)'; g.lineWidth = Math.max(1, .05 * PS);
    for (let z = KUT.z0 + .3; z < ZW; z += .6) { const a = P(KUT.x0, KUT.y, z), b = P(KUT.x1, KUT.y, z); if (a && b) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } }
    g.strokeStyle = 'rgba(160,120,70,.35)'; g.lineWidth = 1; for (let x = KUT.x0; x < KUT.x1; x += .09) { const a = P(x, KUT.y, KUT.z0), b = P(x + .15, KUT.y, ZW); if (a && b) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } }
    g.restore();
    const a = P(KUT.x0 - .15, KUT.y + .1, KUT.z0), b = P(KUT.x1 + .15, KUT.y + .1, KUT.z0); if (!a || !b) return; const s = PS; // the front edge: fronds hanging
    g.fillStyle = '#6e5434'; g.fillRect(a[0], a[1], b[0] - a[0], .14 * s);
    g.strokeStyle = '#5c4528'; g.lineWidth = Math.max(.8, .03 * s);
    for (let i = 0, x = a[0]; x < b[0]; i++, x += .07 * s) { const l = (.12 + .14 * ((i * 37) % 11) / 11) * s; g.beginPath(); g.moveTo(x, a[1] + .1 * s); g.lineTo(x - .03 * s, a[1] + .1 * s + l); g.stroke(); }
    g.fillStyle = lightOn(1, KUT.y, KUT.z0) ? 'rgba(255,224,170,.5)' : 'rgba(255,224,170,.15)'; g.fillRect(a[0], a[1], b[0] - a[0], .04 * s);
  }]);
  // the teacher and the boys on the mat, facing him
  L2.push([TEACH[1], () => { if (!pj(TEACH[0], 0, TEACH[1])) return; sitter(g, PX, PY, PS * 1.75, '#4a3628', 'rgba(255,214,160,.25)', .015); g.strokeStyle = '#3a2618'; g.lineWidth = Math.max(1, .02 * PS); g.beginPath(); g.moveTo(PX + .18 * PS, PY - .3 * PS); g.lineTo(PX + .62 * PS, PY - .52 * PS); g.stroke(); }]);
  BOYS.forEach(([x, z, k], i) => L2.push([z, () => { if (!pj(x, 0, z)) return; sitter(g, PX, PY, PS * 1.75 * k, ['#6a5440', '#5a4632', '#7a604a', '#634c38'][i], 'rgba(255,220,170,.3)', .015, { lean: -.15, tab: 'rgba(238,224,196,.95)' }); }]));
  // the boy: seated among them, then up, «أقبل», «أدبر», and turned back toward Jabir
  L2.push([bz, () => {
    if (!pj(bx, 0, bz) || !window.Holy) return; const h = PS * 1.32, lit = lightOn(bx, .9, bz), amb = .62 + .33 * lit;
    g.fillStyle = 'rgba(70,46,30,.28)'; g.beginPath(); g.ellipse(PX, PY + .01 * PS, .32 * PS, .06 * PS, 0, 0, TAU); g.fill();
    if (lit && a1 > 0) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(176,150,140)'; g.beginPath(); const f = P(bx - .14, 0, bz), e = P(bx + .14, 0, bz), c = P(bx + .14 - 1.25 * sxB / kB, 0, bz + 1.25 / kB), c2 = P(bx - .14 - 1.25 * sxB / kB, 0, bz + 1.25 / kB); if (f && e && c && c2) { g.moveTo(...f); g.lineTo(...e); g.lineTo(...c); g.lineTo(...c2); g.fill(); } g.restore(); pj(bx, 0, bz); }
    if (a1 < 1) Holy.draw(g, { who: 'baqir', pose: 'sit', x: PX, y: PY, h, t, amb, child: true, alpha: 1 - a1 });
    if (a1 > 0) Holy.draw(g, { who: 'baqir', pose: bMoving ? 'walk' : 'stand', x: PX, y: PY, h, t, phase: bph % 1, amb, child: true, flip: bBack, alpha: a1 });
    st.bH = Holy.head({ who: 'baqir', pose: 'stand', x: PX, y: PY, h, child: true });
  }]);
  // Jabir
  L2.push([jz, () => {
    if (!pj(jx, 0, jz)) return; const h = PS * 1.75, lit = lightOn(jx, 1, jz);
    g.fillStyle = 'rgba(70,46,30,.3)'; g.beginPath(); g.ellipse(PX, PY + .01 * PS, .42 * PS, .07 * PS, 0, 0, TAU); g.fill();
    if (lit) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(176,150,140)'; const L = 1.7, f = P(jx - .2, 0, jz), e = P(jx + .2, 0, jz), c = P(jx + .2 - L * sxB / kB, 0, jz + L / kB), c2 = P(jx - .2 - L * sxB / kB, 0, jz + L / kB); if (f && e && c && c2) { g.beginPath(); g.moveTo(...f); g.lineTo(...e); g.lineTo(...c); g.lineTo(...c2); g.fill(); } g.restore(); pj(jx, 0, jz); }
    st.jH = elder(g, PX, PY, h, -1, { pose: jMoving ? 1 : 0, ph: jph, stoop }, lit ? '#6e5848' : '#4a3a31', lit ? 'rgba(255,226,176,.85)' : 'rgba(255,226,176,.22)', -.018);
    st.jS = PS;
  }]);
  // the foreground, close by and in shade: a palm trunk, a big jar on its stand, a stub of wall
  FG.forEach(([x, z, k]) => L2.push([z, () => {
    if (!pj(x, 0, z) || PX < -W * .6 || PX > W * 1.6) return; const s = PS;
    if (k === 'palm') { q = g.createLinearGradient(PX - .22 * s, 0, PX + .22 * s, 0); q.addColorStop(0, '#2a1d14'); q.addColorStop(.7, '#4a3524'); q.addColorStop(1, '#3a281a'); g.fillStyle = q; g.beginPath(); g.moveTo(PX - .24 * s, PY); g.lineTo(PX - .16 * s, -10); g.lineTo(PX + .2 * s, -10); g.lineTo(PX + .24 * s, PY); g.fill(); g.strokeStyle = 'rgba(20,12,8,.5)'; g.lineWidth = Math.max(1, .03 * s); for (let y = PY - .2 * s; y > -10; y -= .16 * s) { g.beginPath(); g.moveTo(PX - .22 * s, y); g.quadraticCurveTo(PX, y + .05 * s, PX + .22 * s, y - .02 * s); g.stroke(); } }
    if (k === 'jar') { g.fillStyle = '#3e2a1c'; g.fillRect(PX - .3 * s, PY - .45 * s, .6 * s, .08 * s); g.fillRect(PX - .26 * s, PY - .45 * s, .06 * s, .45 * s); g.fillRect(PX + .2 * s, PY - .45 * s, .06 * s, .45 * s); q = g.createLinearGradient(PX - .3 * s, 0, PX + .3 * s, 0); q.addColorStop(0, '#5a3824'); q.addColorStop(.75, '#8a5a38'); q.addColorStop(1, '#6a4428'); g.fillStyle = q; g.beginPath(); g.moveTo(PX - .12 * s, PY - .42 * s); g.quadraticCurveTo(PX - .42 * s, PY - .8 * s, PX - .14 * s, PY - 1.15 * s); g.lineTo(PX + .14 * s, PY - 1.15 * s); g.quadraticCurveTo(PX + .42 * s, PY - .8 * s, PX + .12 * s, PY - .42 * s); g.fill(); }
    if (k === 'wall') { g.fillStyle = '#6a4c34'; g.fillRect(PX - .8 * s, PY - .85 * s, 1.6 * s, .85 * s); g.fillStyle = '#7e5c40'; g.fillRect(PX - .85 * s, PY - .92 * s, 1.7 * s, .1 * s); }
  }]));
  L2.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
  // ----- the light: dust in the sunlit stripes; at the kiss, a warmth about the two -----
  g.globalCompositeOperation = 'lighter';
  for (const [u, v, w, ph] of DUST) { const x = EX - 3 + u * 9 + Math.sin(t * .3 + ph) * .3, z = 1 + v * 3.6, y = .3 + w * 2.6 + Math.sin(t * .5 + ph * 2) * .15; if (!litB(x, y, z) || !pj(x, y, z)) continue; glow(g, PX, PY, Math.max(1.4, .02 * PS), '255,240,210', .45); }
  const warm = smooth(seg(p, .88, .95));
  if (warm > 0 && st.bH) { const hx = st.bH.x, hy = st.bH.y; glow(g, hx + .2 * st.jS, hy, 2.4 * st.jS, '255,214,150', .45 * warm); for (let i = 0; i < 4; i++) { const x = hx + (i - 1.2) * .26 * st.jS; q = g.createLinearGradient(x, 0, x - .5 * st.jS, hy); q.addColorStop(0, `rgba(255,236,190,${(.12 * warm).toFixed(3)})`); q.addColorStop(1, 'rgba(255,236,190,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(x - .06 * st.jS, 0); g.lineTo(x + .08 * st.jS, 0); g.lineTo(x - .3 * st.jS, hy); g.lineTo(x - .55 * st.jS, hy); g.closePath(); g.fill(); } }
  g.globalCompositeOperation = 'source-over';
  // ----- the words, from the report -----
  const fs = Math.max(15, Math.min(28, (wide ? Hh * .032 : W * .05)));
  if (st.jH) {
    const wx = st.jH[0] - fs * 1.2, wy = st.jH[1] - fs * 1.6;
    say(g, 'يا غلامُ أقبِلْ', wx, wy, fs, bell(p, .6, .67));
    say(g, 'أدبِرْ', wx, wy, fs * 1.1, bell(p, .675, .74));
    say(g, 'شمائلُ رسولِ الله', wx, wy - fs * .4, fs, bell(p, .745, .83), 'صلى الله عليه وآله');
    if (st.bH) say(g, 'بأبي أنت وأمّي', (st.jH[0] + st.bH.x) / 2, Math.min(st.jH[1], st.bH.y) - fs * 2.2, fs * 1.05, smooth(seg(p, .9, .94)));
  }
  // a vignette, warm
  q = g.createRadialGradient(W * .42, Hh * .55, Math.min(W, Hh) * .35, W * .42, Hh * .55, Math.hypot(W, Hh) * .7);
  q.addColorStop(0, 'rgba(50,30,16,0)'); q.addColorStop(1, 'rgba(50,30,16,.4)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
}
})();
