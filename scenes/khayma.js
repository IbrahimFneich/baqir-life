(() => {
// مع جدّه (khayma): a SYMBOLIC scene (owner's decision). No Imami text places al-Baqir at Karbala; the scene draws only
// what the years allow: «فعاش عليه السلام مع جدّه الحسين عليه السلام أربع سنين» (I'lam al-Wara 1:498), born in 57, his
// grandfather killed in 61. The note on screen says so for the whole scene. Nothing of the killing is drawn: the camp at
// night, the child, the sky. A pinhole camera in metres (x across, y up, z away). The camp is ported from
// hussein-life/scenes/khiyam.js (tents of goat hair, ropes run one into the next, lamps in the doorways, companions at
// prayer, palms beyond a thin line of river) WITHOUT the army's fires or their glow. al-Husayn (Holy.draw 'husayn',
// alive) sits before the central tent with a lamp; the child (Holy.draw 'baqir', child) comes out of the tent to his
// side and his grandfather's sleeve reaches to his shoulder. Then the camera rises back to the stars.
//   -.05–.3 the sky, the camera tilts down to the camp     .04–.56 it comes down and in toward the central tent
//   .28–.33 the child at the door     .32–.5 he walks to his grandfather     .46–.56 the sleeve to his shoulder
//   .36–.84 the quote     .78–1.05 the camera draws back and rises to the sky
// Invented: 15 tents, 12 at prayer, the lamps, 40 far palms, 60 shrubs, the river line, a thin crescent and its place,
// the clouds, the child's walk and his grandfather's gesture, the hour (night).
const R = rng(6157);
const FX = .4, FZ = 27; // his place, before the central tent
const TENTS = [[0, 31, 1.25, .5]]; // [x, z, size, lamp]
for (let i = 0; i < 14; i++) {
  for (let k = 0; k < 40; k++) {
    const a = R() * Math.PI, r = 9 + R() * 24, x = Math.cos(a) * r * 1.15, z = 33 + Math.sin(a) * r * .9 - 6;
    if (TENTS.every(([tx, tz, s]) => Math.hypot(tx - x, (tz - z) * 1.2) > 6.6 * Math.max(s, .9)) && z > 24) { TENTS.push([x, z, .78 + R() * .35, R() < .72 ? .5 + R() * .5 : 0]); break; }
  }
}
const ROPES = [];
TENTS.forEach(([x, z], i) => TENTS.map(([x2, z2], j) => [Math.hypot(x - x2, z - z2), j]).filter(([, j]) => j > i).sort((a, b) => a[0] - b[0]).slice(0, 2).forEach(([dd, j]) => { if (dd < 15) ROPES.push([i, j]); }));
const PRAY = [];
for (let i = 0; i < 12; i++) {
  for (let k = 0; k < 60; k++) {
    const x = (R() - .5) * 44, z = 24 + R() * 32;
    if (Math.hypot(x - FX, z - FZ) < 5) continue;
    if (TENTS.every(([tx, tz, s]) => Math.hypot(tx - x, tz - z) > 4.2 * s) && PRAY.every((o) => Math.hypot(o.x - x, o.z - z) > 2)) {
      const lit = TENTS.filter((tt) => tt[3] > 0).map(([tx, tz]) => [Math.hypot(tx - x, tz - z), tx]).sort((a, b) => a[0] - b[0])[0];
      PRAY.push({ x, z, o: R(), sp: 1.2 + R() * 1.4, hs: .96 + R() * .1, side: Math.sign(lit[1] - x) || 1, la: Math.max(.25, Math.min(1, 7 / lit[0])) }); break;
    }
  }
}
const PALMS = Array.from({ length: 40 }, () => { const z = 1950 + R() * 300; return [(R() - .5) * z * 1.8, z, 11 + R() * 7, R()]; });
const STARS = Array.from({ length: 320 }, () => [R(), -.5 + R() ** 1.3 * 1.5, .35 + R() * 1.1, .2 + R() * .6, R() * TAU, .4 + R() * 1.4]);
const PEB = Array.from({ length: 600 }, () => [(R() - .5) * 40, 6 + R() ** .9 * 40, R(), R()]);
const SHRUBS = Array.from({ length: 60 }, () => [(R() - .5) * 90, 6 + R() ** 1.3 * 70, .4 + R() * .6, R()]);
const MILKY = Array.from({ length: 900 }, () => [R(), (R() + R() + R() - 1.5) * .09, .3 + R() * .9, .08 + R() * .3]);
const CLOUDS = Array.from({ length: 6 }, () => [R(), .2 + R() * .6, .1 + R() * .16, .008 + R() * .012]);
const blob = (g, P) => { const n = P.length; let a = P[n - 1], b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath(); };
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// prayer postures, in units of a standing man (1 = 1.75 m), facing +x: [outline, head] (from khiyam.js)
const POSE = [
  [[[-.13, 0], [-.15, -.35], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.32], [.13, 0]], [.02, -.92]],
  [[[-.11, 0], [-.11, -.42], [-.06, -.57], [.18, -.62], [.42, -.6], [.45, -.48], [.22, -.46], [.08, -.42], [.08, 0]], [.5, -.56]],
  [[[-.34, 0], [-.36, -.14], [-.27, -.32], [-.06, -.36], [.14, -.26], [.3, -.12], [.34, 0]], [.36, -.07]],
  [[[-.23, 0], [-.25, -.13], [-.13, -.2], [-.12, -.5], [-.06, -.62], [.08, -.62], [.12, -.5], [.11, -.24], [.25, -.12], [.27, 0]], [.02, -.69]],
];
const poseAt = (u) => { u -= Math.floor(u); return u < .36 ? 0 : u < .5 ? 1 : u < .62 ? 2 : u < .7 ? 3 : u < .82 ? 2 : 3; };
// a thin crescent, lit on the right, the dark limb faintly seen (cached by size)
function moonCanvas(mr) {
  const n = Math.ceil(mr * 2 + 4), c = mk(n, n), g = c.getContext('2d'), o = n / 2;
  g.fillStyle = 'rgba(70,74,92,.22)'; g.beginPath(); g.arc(o, o, mr, 0, TAU); g.fill();
  const q = g.createRadialGradient(o + mr * .5, o, 0, o, o, mr); q.addColorStop(0, '#fffbef'); q.addColorStop(1, '#e2dac6');
  const c2 = mk(n, n), h = c2.getContext('2d'); h.fillStyle = q; h.beginPath(); h.arc(o, o, mr, 0, TAU); h.fill();
  h.globalCompositeOperation = 'destination-out'; h.beginPath(); h.arc(o - mr * .3, o - mr * .04, mr * 1.02, 0, TAU); h.fill();
  g.drawImage(c2, 0, 0);
  return c;
}

S.khayma = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2 || !window.Holy) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const L = wide ? { cy: Hh * .56, F: Math.min(Hh * 1.25, W * .9), sx: [.34, .3], mx: W * .2, my: .3, mr: Math.max(14, Math.min(30, Hh * .03)) }
      : { cy: Hh * .655, F: W * 1.6, sx: [.5, .42], mx: W * .2, my: .5, mr: Math.max(11, W * .035) };
    // ----- camera: from the sky down to the camp and in toward him; at the end back and up to the sky -----
    const push = ease.io(seg(p, .04, .56)), back = ease.io(seg(p, .78, 1.05));
    const EZ = mix(mix(-16, 15.2, push), -4, back), EY = mix(mix(10, 2.3, push), 8, back), F = L.F;
    const tiltH = Hh * .16, tilt = tiltH * ((1 - ease.io(seg(p, -.02, .3))) + back * .25), CY = L.cy + tilt, CX = W / 2;
    const EX = FX - (mix(L.sx[0], L.sx[1], push) * W - CX) * (FZ - EZ) / F;
    let PX = 0, PY = 0, PS = 0;
    const pj = (x, y, z) => { const zc = z - EZ; if (zc < .3) return false; PS = F / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
    // ----- the sky -----
    const top = CY - L.cy - tiltH * 1.1;
    let q = g.createLinearGradient(0, top, 0, CY);
    q.addColorStop(0, '#020308'); q.addColorStop(.45, '#060916'); q.addColorStop(.82, '#0e1326'); q.addColorStop(1, '#1b2035');
    g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
    const mx = L.mx, my = CY - L.cy * (1 - L.my) - tiltH * .15;
    if (!st.moon || st.mkey !== `${cv.width}x${cv.height}`) { st.mkey = `${cv.width}x${cv.height}`; st.moon = moonCanvas(L.mr * d); }
    q = g.createRadialGradient(mx, my, L.mr, mx, my, L.mr * 9); q.addColorStop(0, 'rgba(180,190,215,.16)'); q.addColorStop(.35, 'rgba(150,160,190,.05)'); q.addColorStop(1, 'rgba(150,160,190,0)');
    g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
    for (const [sx, sy, sr, sa, sp, sw] of STARS) {
      const x = sx * W, y = sy * L.cy * .95 + tilt, dm = Math.hypot(x - mx, y - my) / L.mr; if (dm < 3 || y > CY - 4 || y < -2) continue;
      g.fillStyle = `rgba(236,232,222,${(sa * (.6 + .4 * Math.sin(t * sw + sp)) * Math.min(1, (dm - 3) / 5) * Math.min(1, (CY - y) / (Hh * .18))).toFixed(3)})`; g.fillRect(x, y, sr, sr);
    }
    { // the Milky Way, rising from the horizon on the right
      const ax = W * 1.05, ay = CY + Hh * .04, bx = W * .1, by = top + (CY - top) * .05, len = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / len, ny = (bx - ax) / len;
      g.save(); g.translate(ax, ay); g.rotate(Math.atan2(by - ay, bx - ax)); g.scale(len, Hh * .17);
      q = g.createRadialGradient(.5, 0, 0, .5, 0, .62); q.addColorStop(0, 'rgba(150,160,200,.13)'); q.addColorStop(.5, 'rgba(120,130,180,.06)'); q.addColorStop(1, 'rgba(120,130,180,0)');
      g.fillStyle = q; g.fillRect(-.2, -1, 1.4, 2); g.restore();
      for (const [u, w, sr, sa] of MILKY) { const x = ax + (bx - ax) * u + nx * w * Hh * 1.6, y = ay + (by - ay) * u + ny * w * Hh * 1.6; if (y > CY - 6 || y < 0 || Math.hypot(x - mx, y - my) < L.mr * 3) continue; g.fillStyle = `rgba(220,224,240,${(sa * Math.min(1, (CY - y) / (Hh * .15))).toFixed(3)})`; g.fillRect(x, y, sr, sr); }
    }
    for (const [cx0, cy0, rx, ry] of CLOUDS) { // thin clouds, faintly moonlit
      const x = cx0 * W, y = CY - cy0 * L.cy * .9, near = Math.exp(-Math.hypot((x - mx) / (W * .4), (y - my) / (Hh * .2)));
      g.save(); g.translate(x, y); g.scale(W * rx, Math.max(2, Hh * ry)); q = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      q.addColorStop(0, `rgba(${110 + near * 60 | 0},${116 + near * 56 | 0},${140 + near * 50 | 0},${(.05 + near * .14).toFixed(3)})`); q.addColorStop(1, 'rgba(110,116,140,0)');
      g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
    }
    g.drawImage(st.moon, mx - st.moon.width / d / 2, my - st.moon.height / d / 2, st.moon.width / d, st.moon.height / d);
    // a cool haze on the horizon
    q = g.createLinearGradient(0, CY - Hh * .07, 0, CY + 2); q.addColorStop(0, 'rgba(70,80,110,0)'); q.addColorStop(1, 'rgba(70,80,110,.22)');
    g.fillStyle = q; g.fillRect(0, CY - Hh * .07, W, Hh * .07 + 2);
    // far palms beyond the river, then the river: a thin line of light
    g.strokeStyle = g.fillStyle = '#080a12';
    for (const [x, z, hgt, v] of PALMS) { if (!pj(x, 0, z)) continue; const ph = hgt * PS; if (PX < -10 || PX > W + 10) continue; g.lineWidth = Math.max(.7, ph * .06); g.beginPath(); g.moveTo(PX, PY); g.lineTo(PX + (v - .5) * ph * .2, PY - ph); g.stroke(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .6; g.beginPath(); g.moveTo(PX + (v - .5) * ph * .2, PY - ph); g.lineTo(PX + (v - .5) * ph * .2 + Math.cos(a) * ph * .35, PY - ph + Math.sin(a) * ph * .2 + ph * .12); g.stroke(); } }
    // the ground: dark, a little moonlight toward the horizon
    q = g.createLinearGradient(0, CY, 0, Math.max(CY + 2, Hh));
    q.addColorStop(0, '#1a1b26'); q.addColorStop(.06, '#121219'); q.addColorStop(.4, '#0c0b0f'); q.addColorStop(1, '#070608');
    g.fillStyle = q; g.fillRect(0, CY, W, Math.max(0, Hh - CY));
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .08; g.fillStyle = st.pat; g.fillRect(0, CY, W, Math.max(0, Hh - CY)); g.restore();
    if (pj(0, 0, 2100)) { const ry = PY; g.fillStyle = 'rgba(150,170,196,.42)'; g.fillRect(0, ry - .5, W, 1.2); g.fillStyle = 'rgba(120,130,170,.18)'; g.fillRect(0, ry + .8, W, 1.5); }
    for (const [x, z, v, w] of PEB) { // stones and the marks of feet on the sand
      if (!pj(x, 0, z) || PX < -4 || PX > W + 4 || PY > Hh + 2 || PY < CY) continue;
      const r = PS * (.04 + v * .07); if (r < .5) continue;
      g.fillStyle = w < .55 ? 'rgba(0,0,0,.4)' : 'rgba(120,116,130,.12)'; g.beginPath(); g.ellipse(PX, PY, r, r * .3, 0, 0, TAU); g.fill();
    }
    // ----- the camp, far to near -----
    const L2 = [], lamps = [];
    SHRUBS.forEach(([x, z, k, v]) => L2.push([z, () => { if (!pj(x, 0, z) || PX < -30 || PX > W + 30) return; const s = PS * k; if (s < 1.5) return; g.strokeStyle = '#17141a'; g.lineWidth = Math.max(.6, s * .04); for (let i = 0; i < 7; i++) { const a = (i / 6 - .5) * 2 + Math.sin(v * 20 + i) * .2; g.beginPath(); g.moveTo(PX, PY); g.quadraticCurveTo(PX + Math.sin(a) * s * .2, PY - s * .3, PX + Math.sin(a) * s * .6, PY - Math.cos(a) * s * .55); g.stroke(); } }]));
    TENTS.forEach(([x, z, k, lamp], i) => L2.push([z, () => {
      if (!pj(x, 0, z)) return; const s = PS * k, X = PX, Y = PY;
      if (X + 3.4 * s < 0 || X - 3.4 * s > W) return;
      const fl = lamp ? lamp * (.82 + .18 * Math.sin(t * 2.7 + i * 1.9) * Math.sin(t * 4.3 + i)) : 0;
      const body = () => { g.beginPath(); g.moveTo(X - 3.3 * s, Y); g.lineTo(X - 2.9 * s, Y - 1.4 * s); g.quadraticCurveTo(X - 1.6 * s, Y - 2.25 * s, X, Y - 2.6 * s); g.quadraticCurveTo(X + 1.6 * s, Y - 2.25 * s, X + 2.9 * s, Y - 1.4 * s); g.lineTo(X + 3.3 * s, Y); g.closePath(); };
      g.fillStyle = '#13110f'; body(); g.fill();
      g.fillStyle = 'rgba(140,150,176,.08)'; g.beginPath(); g.moveTo(X - 2.9 * s, Y - 1.4 * s); g.quadraticCurveTo(X - 1.6 * s, Y - 2.25 * s, X, Y - 2.6 * s); g.lineTo(X - .2 * s, Y - 2.2 * s); g.quadraticCurveTo(X - 1.5 * s, Y - 1.9 * s, X - 2.5 * s, Y - 1.2 * s); g.closePath(); g.fill();
      if (s > 25) { // the weave of the goat-hair cloth, near tents only
        g.save(); body(); g.clip(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .18; g.fillStyle = st.pat; g.fillRect(X - 3.4 * s, Y - 2.7 * s, 6.8 * s, 2.8 * s); g.restore();
      }
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = Math.max(.5, s * .025); g.beginPath();
      for (const u of [-2.1, -1.2, 1.2, 2.1]) { g.moveTo(X + u * s, Y); g.lineTo(X + u * s * .92, Y - (2.6 - Math.abs(u) * .42) * s); }
      g.moveTo(X, Y - 2.6 * s); g.lineTo(X, Y - 1.5 * s); g.stroke();
      if (fl > 0) { // the lamp warms the cloth round the door, and the ground before it
        g.save(); body(); g.clip();
        g.globalCompositeOperation = 'lighter'; let gr = g.createRadialGradient(X, Y - .6 * s, 0, X, Y - .6 * s, 2.6 * s); gr.addColorStop(0, `rgba(200,110,50,${(.4 * fl).toFixed(3)})`); gr.addColorStop(1, 'rgba(200,110,50,0)'); g.fillStyle = gr; g.fillRect(X - 3.4 * s, Y - 2.7 * s, 6.8 * s, 2.8 * s); g.restore();
        g.save(); g.globalCompositeOperation = 'lighter'; g.translate(X, Y + .5 * s); g.scale(1, .28); gr = g.createRadialGradient(0, 0, 0, 0, 0, 4.2 * s); gr.addColorStop(0, `rgba(230,130,60,${(.3 * fl).toFixed(3)})`); gr.addColorStop(1, 'rgba(230,130,60,0)'); g.fillStyle = gr; g.fillRect(-4.2 * s, -4.2 * s, 8.4 * s, 8.4 * s); g.restore();
      }
      const dw = .55 * s, dh = 1.45 * s;
      if (fl > 0) {
        const gr = g.createLinearGradient(0, Y - dh, 0, Y); gr.addColorStop(0, `rgba(255,170,90,${(.5 * fl).toFixed(3)})`); gr.addColorStop(1, `rgba(255,214,150,${(.95 * fl).toFixed(3)})`);
        g.fillStyle = gr; lamps.push([X, Y - dh * .3, s * 3.2, fl]);
      } else g.fillStyle = '#060404';
      g.beginPath(); g.moveTo(X - dw, Y); g.lineTo(X - dw * .7, Y - dh); g.lineTo(X + dw * .7, Y - dh); g.lineTo(X + dw, Y); g.closePath(); g.fill();
    }]));
    PRAY.forEach((o) => L2.push([o.z, () => {
      const near = c01((o.z - EZ - 6) / 5); if (near <= 0 || !pj(o.x, 0, o.z)) return; const h = PS * 1.75 * o.hs; if (h < 2 || PX < -h || PX > W + h) return;
      const [pts, hd] = POSE[poseAt(o.o + p * o.sp)];
      g.save(); g.globalAlpha = near; g.translate(PX, PY); g.scale(h, h);
      const draw = (col, dx, dy) => { g.fillStyle = col; g.beginPath(); blob(g, pts.map(([a, b]) => [a + dx, b + dy])); g.fill(); g.beginPath(); g.arc(hd[0] + dx, hd[1] + dy, .068, 0, TAU); g.fill(); };
      draw(`rgba(255,178,108,${(.5 * o.la).toFixed(3)})`, .02 * o.side, -.01); draw('#2a2124', 0, 0);
      g.restore();
    }]));
    // the child: out of the tent door, across to his grandfather's side
    const BZ0 = 31, BX0 = 0, BX1 = FX + .85, BZ1 = FZ - .05, walk = smooth(seg(p, .32, .5)), bA = smooth(seg(p, .27, .33));
    const bx = mix(BX0, BX1, walk), bz = mix(BZ0 - .2, BZ1, walk), moving = walk > 0 && walk < 1;
    // al-Husayn, seated before the central tent, alive, a lamp at his side
    L2.push([FZ, () => {
      if (!pj(FX, 0, FZ)) return;
      const lx = PX - PS * 1.15, ly = PY, fl = .85 + .15 * Math.sin(t * 6.1) * Math.sin(t * 3.7);
      g.globalCompositeOperation = 'lighter'; let gr = g.createRadialGradient(lx, ly - PS * .2, 0, lx, ly - PS * .2, PS * 2.8); gr.addColorStop(0, `rgba(255,170,90,${(.32 * fl).toFixed(3)})`); gr.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = gr; g.fillRect(lx - PS * 2.8, ly - PS * 3, PS * 5.6, PS * 5.6); g.globalCompositeOperation = 'source-over';
      g.fillStyle = '#2a1c14'; g.beginPath(); g.ellipse(lx, ly - PS * .04, PS * .13, PS * .05, 0, 0, TAU); g.fill();
      g.fillStyle = `rgba(255,220,150,${fl.toFixed(3)})`; g.beginPath(); g.ellipse(lx + PS * .06, ly - PS * .12, PS * .022, PS * .05 * fl, 0, 0, TAU); g.fill();
      g.fillStyle = 'rgba(70,24,20,.9)'; g.beginPath(); g.ellipse(PX + PS * .2, PY, PS * 1.05, PS * .14, 0, 0, TAU); g.fill(); // his mat
      const reach = smooth(seg(p, .46, .56)), arm = [mix(.16, .43, reach), mix(-.2, -.4, reach)];
      Holy.draw(g, { who: 'husayn', pose: 'sit', x: PX, y: PY, h: PS * 1.8, t, amb: .3, arms: [arm] });
    }]);
    L2.push([bz, () => {
      if (bA <= 0 || !pj(bx, 0, bz)) return;
      if (walk > 0) { g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(PX, PY, PS * .26, PS * .06, 0, 0, TAU); g.fill(); }
      Holy.draw(g, { who: 'baqir', pose: moving ? 'walk' : 'stand', x: PX, y: PY, h: PS * 1.02, t, phase: (walk * 9) % 1, amb: .3, child: true, alpha: bA });
    }]);
    ROPES.forEach(([i, j]) => L2.push([Math.max(TENTS[i][1], TENTS[j][1]) - .01, () => {
      const [x1, z1, k1] = TENTS[i], [x2, z2, k2] = TENTS[j];
      if (!pj(x1 + Math.sign(x2 - x1) * 2.9 * k1, 1.4 * k1, z1)) return; const ax = PX, ay = PY, aw = PS;
      if (!pj(x2 - Math.sign(x2 - x1) * 3.6 * k2, 0, z2 - .5)) return;
      g.strokeStyle = 'rgba(150,120,96,.3)'; g.lineWidth = Math.max(.4, Math.min(aw, PS) * .025); g.beginPath(); g.moveTo(ax, ay); g.lineTo(PX, PY); g.stroke();
    }]));
    L2.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
    g.globalCompositeOperation = 'lighter';
    for (const [x, y, r, a] of lamps) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,160,80,${(.22 * a).toFixed(3)})`); gr.addColorStop(1, 'rgba(255,160,80,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
    g.globalCompositeOperation = 'source-over';
    // a vignette
    q = g.createRadialGradient(W * .4, Hh * .6, Math.min(W, Hh) * .3, W * .4, Hh * .6, Math.hypot(W, Hh) * .65);
    q.addColorStop(0, 'rgba(2,2,4,0)'); q.addColorStop(1, 'rgba(2,2,4,.6)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
})();
