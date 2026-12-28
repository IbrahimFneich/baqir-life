(() => {
// في قبر أبيه (al-Kafi 1:469; al-Kafi 1:472 for al-Sadiq in 148). Al-Baqi', outside Medina, seen from the west in a low
// morning sun. A pinhole camera in metres (x across, y up, z away: east); helpers from S.wafat.H (wafat.js loads
// first), faceless figures from S.siraj.F. Period-true: in 114 al-Baqi' has plain graves only, no dome, no shrine, no
// wall round them, no name-stones. No body and no bier are ever drawn. The grave of his father 'Ali b. al-Husayn stands
// open, its earth heaped beside it; beside it the grave of al-Hasan b. 'Ali. al-Sadiq (Holy.draw, who 'sadiq') stands at
// its far end, men round it. The earth goes back; the grave is squared and raised a little above the ground, as his will
// asked (al-Kafi 1:307, drawn not quoted). The men go, then al-Sadiq. Days pass (the sun climbs and sinks again, the
// year turns from ١١٤ to ١٤٨, new graves come, the gharqad grows, the earth of his grave greys); in Shawwal 148 the same
// grave takes al-Sadiq: its earth is fresh again, men stand round it and go.
//   -.05–.12 al-Baqi' from above and back, the open grave, the men     .1–.3 the words (al-Kafi 1:469); the names
//   .26–.4 the earth goes back, the grave squared     .44–.56 the men go     .5–.58 al-Sadiq goes
//   .58–.8 the years: ١١٤ → ١٤٨     .8–.95 148: fresh earth, men round it (al-Kafi 1:472)     .95– the two graves, low
// Invented (art): the hour (morning, both times) and the sky, the camera's place, the grave's orientation and size,
// the raise drawn at about 8 cm with a crisp edge so it reads, the earth heap, the 14 men (2 by the heap) and 12 in 148,
// the clods, 128 other graves (88 in 114), 26 gharqad bushes, the palms of the gardens, the mist, the harrah's line,
// the three suns of the time-lapse, the names drawn beside the graves (cut from the captions).
const R = rng(1148);
const PLOT = { hz: 1.05, hw: .42, gap: .1 }; // half-length along z, half-width across x
const HASAN = -(PLOT.hw + PLOT.gap / 2), FATHER = PLOT.hw + PLOT.gap / 2; // the two graves' centres in x
const HEAP = [FATHER + 1.25, .1];
const GR = [];
for (let i = 0; i < 400 && GR.length < 128; i++) {
  const z = -14 + R() ** 1.1 * 95, x = (R() * 2 - 1) * (16 + z * .55);
  if (Math.abs(x) < 4.6 && z > -4 && z < 5.5) continue; // round the plot and where the men stand
  if (Math.abs(x) < 2.6 && z < -4) continue; // the way in, toward the camera
  if (GR.some((o) => Math.abs(o.x - x) < 1.3 && Math.abs(o.z - z) < 2.6)) continue;
  GR.push({ x, z, hw: .36 + R() * .12, hl: .9 + R() * .25, ht: .16 + R() * .14, yr: GR.length < 88 ? 0 : 114 + R() * 34, st: R() < .6, tone: R() });
}
const BUSH = Array.from({ length: 26 }, () => { let x, z; do { z = -10 + R() * 80; x = (R() * 2 - 1) * (14 + z * .5); } while (Math.abs(x) < 5 && z < 8); return { x, z, r: .7 + R() * .8, h: .9 + R() * 1.1, seed: (R() * 999) | 0, grow: R() }; });
const PALMS = [];
for (let i = 0; i < 110; i++) { const z = 60 + R() ** 1.2 * 420; PALMS.push([(R() * 2 - 1) * (30 + z * 1.05), z, 9 + R() * 8, (R() * 3) | 0]); }
for (let i = 0; i < 18; i++) { const sd = R() < .5 ? -1 : 1; PALMS.push([sd * (26 + R() * 30), 10 + R() * 50, 9 + R() * 6, (R() * 3) | 0]); }
PALMS.sort((a, b) => b[1] - a[1]);
const MEN = [ // x, z, dir; the first two stand by the heap
  [FATHER + 2.0, -.3, -1], [FATHER + 2.3, .8, -1], [-1.9, 1.7, 1], [-2.5, 2.0, 1], [-1.3, 2.6, 1], [1.8, 2.5, -1], [2.7, 2.0, -1], [-.4, 3.1, 1],
  [.9, 3.4, -1], [-3.0, 2.6, 1], [3.2, 3.1, -1], [-3.7, 2.9, 1], [2.0, 3.9, -1], [-.9, 4.0, 1]];
const SADIQ = [FATHER, PLOT.hz + .75];
const MEN148 = Array.from({ length: 12 }, (_, i) => { const a = Math.PI * (.12 + .76 * i / 11), r = 2.3 + (i % 3) * .5; return [Math.cos(a) * r * 1.2 + .3, .4 + Math.sin(a) * r * .9, Math.cos(a) > 0 ? -1 : 1]; });
const CLODS = Array.from({ length: 26 }, () => [R(), R(), R()]);

S.turba = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2 || !S.wafat || !S.siraj || !window.Holy) return;
    const { Cam, paintSky, drawSky, box, rgb, mixc, mulc, keyAt, bell } = S.wafat.H, Fk = S.siraj.F;
    const g = st.g, d = cv.width / W, wide = W > 640, C = st.C || (st.C = Cam());
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    // ----- the story by p -----
    const fill = seg(p, .27, .4), squared = smooth(seg(p, .37, .42)), lapse = seg(p, .58, .8), yr = 114 + 34 * smooth(lapse);
    const fresh = Math.max(1 - smooth(seg(p, .6, .78)), smooth(seg(p, .8, .84)) * (1 - smooth(seg(p, .96, 1.2)) * .3));
    // ----- the sun: low in the east, ahead; in the years it climbs out of sight and comes back, three times -----
    const cyc = lapse * 3, ph = cyc - Math.floor(cyc), up = lapse > 0 && lapse < 1 ? Math.sin(Math.PI * ph) : 0;
    const el0 = .07 + .9 * up, sunGX = mix(.3, .5, up), warm = 1 - up;
    // ----- camera -----
    const [ey, ez, cyf] = keyAt([[-.06, 17, -48, .28], [.12, 5.4, -17, .42], [.26, 2.3, -7.6, .46], [.4, 1.25, -4.4, .5], [.5, 1.7, -6.2, .48],
      [.6, 5, -19, .4], [.78, 6.5, -25, .37], [.86, 2.7, -9.5, .46], [1.0, 1.15, -4.6, .5], [1.06, 1.05, -4.2, .5]], p);
    C.CX = W / 2; C.CY = Hh * (wide ? cyf : cyf + .14); C.F = wide ? Math.min(Hh * 1.12, W * .82) : Math.min(Hh * .95, W * 1.5);
    C.EY = ey; C.EZ = wide ? ez : Math.max(ez, -36); C.aim(0, 0, wide ? .36 : .5, W);
    const { pj, poly } = C, CY = C.CY;
    const sunX = sunGX * W, sunY = CY - C.F * Math.tan(el0);
    // ----- light -----
    const sunC = mixc([255, 248, 232], [255, 200, 140], warm * .8), haze = mixc([214, 200, 192], [236, 214, 186], warm);
    const amb = mixc([150, 158, 180], [168, 160, 170], warm * .4), lit = (c, k = 0) => mixc(mulc(c, amb), mulc(c, sunC), k), fogOf = (z) => Math.min(.92, 1 - Math.exp(-Math.max(0, z - C.EZ) / 420));
    const shLen = Math.min(4.5, Math.max(.25, 1 / Math.tan(el0)));
    // ----- sky -----
    if (st.skyKey !== `${W}x${Hh}`) {
      st.skyKey = `${W}x${Hh}`;
      st.sky = paintSky(W, Hh, d, { stops: [[0, [58, 86, 140]], [.42, [128, 152, 190]], [.76, [208, 194, 190]], [.92, [244, 214, 176]], [1, [250, 226, 190]]], clouds: 10, cloud: [226, 222, 230], lit: [255, 210, 168], seed: 21 });
      st.palm = [0, 1, 2].map((v) => Fk.palmSprite(v, '#2c3330'));
    }
    drawSky(g, st.sky, W, CY, [58, 86, 140]);
    if (up > 0) { g.fillStyle = `rgba(150,180,224,${(.35 * up).toFixed(3)})`; g.fillRect(0, 0, W, CY); } // the high sky of midday
    g.globalCompositeOperation = 'lighter';
    let q = g.createRadialGradient(sunX, Math.max(sunY, -W), 0, sunX, Math.max(sunY, -W), W * .7);
    const ga = .55 * warm + .15;
    q.addColorStop(0, rgb(sunC, ga)); q.addColorStop(.06, rgb(sunC, ga * .6)); q.addColorStop(.2, rgb(sunC, ga * .25)); q.addColorStop(1, rgb(sunC, 0));
    g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
    if (sunY > -40) { const sr = Math.max(7, C.F * .012); q = g.createRadialGradient(sunX, sunY, 0, sunX, sunY, sr); q.addColorStop(0, '#fffbea'); q.addColorStop(.8, rgb(sunC)); q.addColorStop(1, rgb(sunC, 0)); g.fillStyle = q; g.beginPath(); g.arc(sunX, sunY, sr, 0, TAU); g.fill(); }
    g.globalCompositeOperation = 'source-over';
    // ----- the harrah to the east, low and blue in the haze -----
    for (const [z, amp, base, col, sd] of [[4200, 120, 30, [96, 98, 120], 3], [1900, 40, 4, [86, 82, 96], 5]]) {
      g.fillStyle = rgb(mixc(col, haze, .5)); g.beginPath(); g.moveTo(0, CY + 2);
      for (let X = 0; X <= W + 8; X += 8) { const wx = C.EX + (X - C.CX) / C.F * z, h = base + amp * (.5 + .3 * Math.sin(wx * .0009 + sd) + .15 * Math.sin(wx * .004 + sd) + .05 * Math.sin(wx * .017)); g.lineTo(X, CY + C.F / z * (C.EY - h)); }
      g.lineTo(W, CY + 2); g.closePath(); g.fill();
    }
    // ----- the ground: pale far in the haze and the sun's sheen, earth near -----
    const earth = lit([176, 150, 116], .25);
    q = g.createLinearGradient(0, CY, 0, Hh);
    q.addColorStop(0, rgb(mixc(haze, earth, .2))); q.addColorStop(.12, rgb(mixc(earth, haze, .4))); q.addColorStop(.5, rgb(earth)); q.addColorStop(1, rgb(mixc(earth, [60, 46, 36], .35)));
    g.fillStyle = q; g.fillRect(0, CY, W, Hh - CY);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .12; g.fillStyle = st.pat; g.fillRect(0, CY, W, Hh - CY); g.restore();
    g.save(); g.globalCompositeOperation = 'screen'; g.translate(sunX, CY); g.scale(1, .2); // the sheen of the low sun on the ground
    q = g.createRadialGradient(0, 0, 0, 0, 0, W * .6); q.addColorStop(0, rgb(sunC, .4 * warm)); q.addColorStop(.4, rgb(sunC, .1 * warm)); q.addColorStop(1, rgb(sunC, 0)); g.fillStyle = q; g.fillRect(-W * .6, -W * .6, W * 1.2, W * 1.2); g.restore();
    // ----- everything that stands, far to near -----
    const items = [], shadows = [];
    const shadow = (x, z, ht, w) => { // toward the viewer, away from the sun ahead
      if (!pj(x, 0, z)) return; const ax = C.X, ay = C.Y, ww = w * C.S; if (!pj(x - .15 * shLen * ht, 0, z - shLen * ht)) return;
      shadows.push([ax, ay, C.X, C.Y, ww]);
    };
    PALMS.forEach(([x, z, hh, v]) => items.push([z, () => {
      if (!pj(x, 0, z)) return; const ph = hh * C.S; if (C.X < -ph || C.X > W + ph) return; g.globalAlpha = 1 - fogOf(z) * .9; g.drawImage(st.palm[v], C.X - ph * .4, C.Y - ph, ph * .8, ph); g.globalAlpha = 1;
    }]));
    const mound = (o, a) => {
      const pts = [];
      const sq = (v) => Math.sign(v) * Math.abs(v) ** .45; // a rounded oblong, not a lens
      for (let i = 0; i < 20; i++) { const an = i / 20 * TAU, c = sq(Math.cos(an)), s = sq(Math.sin(an)); if (pj(o.x + c * o.hw, 0, o.z + s * o.hl)) pts.push([C.X, C.Y]); if (pj(o.x + c * o.hw * .72, o.ht * .75, o.z + s * o.hl * .92)) pts.push([C.X, C.Y]); if (pj(o.x + c * o.hw * .3, o.ht, o.z + s * o.hl * .8)) pts.push([C.X, C.Y]); }
      if (pts.length < 8) return; const hp = hull(pts), f = fogOf(o.z), base = mixc([168, 138, 104], [186, 160, 126], o.tone);
      let top = 1e9, bot = -1e9; hp.forEach(([, Y]) => { top = Math.min(top, Y); bot = Math.max(bot, Y); });
      g.globalAlpha = a; g.beginPath(); hp.forEach(([X, Y], i) => (i ? g.lineTo(X, Y) : g.moveTo(X, Y))); g.closePath();
      const q2 = g.createLinearGradient(0, top, 0, bot); q2.addColorStop(0, rgb(mixc(lit(base, .55), haze, f))); q2.addColorStop(.35, rgb(mixc(lit(base, .2), haze, f))); q2.addColorStop(1, rgb(mixc(lit(mixc(base, [40, 30, 30], .25), .05), haze, f)));
      g.fillStyle = q2; g.fill();
      g.strokeStyle = rgb(mixc(sunC, haze, f), .3 * warm); g.lineWidth = Math.max(.6, (bot - top) * .06); g.stroke(); // the rim the low sun puts on it
      if (o.st && pj(o.x, 0, o.z - o.hl - .05)) { const s = C.S; g.fillStyle = rgb(mixc(lit([92, 84, 80], .08), haze, f)); g.beginPath(); g.moveTo(C.X - .1 * s, C.Y); g.lineTo(C.X - .08 * s, C.Y - .3 * s); g.lineTo(C.X + .04 * s, C.Y - .34 * s); g.lineTo(C.X + .1 * s, C.Y); g.fill(); } // a plain stone at the head
      g.globalAlpha = 1;
    };
    GR.forEach((o) => {
      const a = o.yr ? smooth(c01((yr - o.yr) / 1.5)) : 1; if (a <= 0 || o.z - C.EZ < .6) return;
      shadow(o.x, o.z, o.ht * 1.2, o.hw * .9);
      items.push([o.z, () => mound(o, a)]);
    });
    BUSH.forEach((o) => {
      if (o.z - C.EZ < .8) return; const gr = 1 + .35 * smooth(lapse) * o.grow;
      shadow(o.x, o.z, o.h * gr, o.r * gr * .8);
      items.push([o.z, () => {
        if (!pj(o.x, 0, o.z)) return; const s = C.S * gr, f = fogOf(o.z), r2 = rng(o.seed), X0 = C.X, Y0 = C.Y;
        g.strokeStyle = rgb(mixc([58, 46, 38], haze, f)); g.lineWidth = Math.max(.6, .03 * s); g.beginPath();
        for (let k = 0; k < 7; k++) { const a = -Math.PI * (.15 + .7 * r2()), L = o.h * (.5 + .5 * r2()) * s; g.moveTo(X0, Y0); g.quadraticCurveTo(X0 + Math.cos(a) * L * .3, Y0 - L * .5, X0 + Math.cos(a) * L * .8, Y0 + Math.sin(a) * L); } g.stroke(); // thorny stems
        for (let k = 0; k < 34; k++) { // small leaves in clumps, darker below, the top ones rimmed by the sun ahead
          const u = r2(), v = r2() ** .8, w = Math.sin(Math.PI * u), cx = X0 + (u - .5) * o.r * 2 * s, cy = Y0 - (.15 + v * .85 * (.5 + .5 * w)) * o.h * s, rr = (.07 + r2() * .1) * o.r * s * (1.2 - v * .4);
          g.fillStyle = rgb(mixc(lit(mixc([48, 52, 40], [96, 100, 70], v), .1 + .3 * v), haze, f)); g.beginPath(); g.ellipse(cx, cy, rr * 1.3, rr, r2() * 3, 0, TAU); g.fill();
          if (v > .7) { g.strokeStyle = rgb(mixc(sunC, haze, f), .4 * warm); g.lineWidth = Math.max(.5, rr * .25); g.beginPath(); g.arc(cx, cy, rr, -Math.PI * .9, -Math.PI * .2); g.stroke(); }
        }
      }]);
    });
    // ----- the plot: al-Hasan's grave, and his father's: open, then filled and squared; its earth greys with the years -----
    const slab = (x, col, ht) => box(g, C, { x0: x - PLOT.hw, x1: x + PLOT.hw, z0: -PLOT.hz, z1: PLOT.hz, h: ht }, (n) => rgb(n === 'T' ? lit(mixc(col, [255, 240, 220], .12), .35) : n === 'F' ? lit(mixc(col, [0, 0, 0], .22), .05) : lit(mixc(col, [0, 0, 0], .1), .15)));
    const edge = (x, ht, a) => { // the crisp rim of a squared grave, catching the light
      if (!poly(g, [[x - PLOT.hw, ht, -PLOT.hz], [x + PLOT.hw, ht, -PLOT.hz], [x + PLOT.hw, ht, PLOT.hz], [x - PLOT.hw, ht, PLOT.hz]])) return;
      g.strokeStyle = rgb(mixc(sunC, [255, 255, 255], .3), a); g.lineWidth = Math.max(.8, C.F / Math.max(1, -C.EZ) * .012); g.stroke();
    };
    shadow(FATHER + 1.25, .1, .5 * (1 - fill), .5);
    items.push([0, () => {
      slab(HASAN, [146, 128, 106], .075); edge(HASAN, .075, .35);
      const freshC = mixc([118, 92, 70], [152, 134, 112], 1 - fresh);
      if (squared < 1) { // the open grave: its walls and its dark, which the earth fills
        if (poly(g, [[FATHER - PLOT.hw, .002, -PLOT.hz], [FATHER + PLOT.hw, .002, -PLOT.hz], [FATHER + PLOT.hw, .002, PLOT.hz], [FATHER - PLOT.hw, .002, PLOT.hz]])) { g.fillStyle = rgb(lit([96, 74, 56], .1)); g.fill(); }
        const dep = 1.2 * (1 - fill), m = .06;
        if (dep > .02) {
          if (poly(g, [[FATHER - PLOT.hw + m, 0, -PLOT.hz + m], [FATHER + PLOT.hw - m, 0, -PLOT.hz + m], [FATHER + PLOT.hw - m, 0, PLOT.hz - m], [FATHER - PLOT.hw + m, 0, PLOT.hz - m]])) {
            g.save(); g.clip();
            if (poly(g, [[FATHER - PLOT.hw + m, -dep, PLOT.hz - m], [FATHER + PLOT.hw - m, -dep, PLOT.hz - m], [FATHER + PLOT.hw - m, 0, PLOT.hz - m], [FATHER - PLOT.hw + m, 0, PLOT.hz - m]])) { g.fillStyle = rgb(lit([92, 68, 50], .3)); g.fill(); } // the far wall, lit
            if (poly(g, [[FATHER - PLOT.hw + m, -dep, -PLOT.hz + m], [FATHER + PLOT.hw - m, -dep, -PLOT.hz + m], [FATHER + PLOT.hw - m, -dep, PLOT.hz - m], [FATHER - PLOT.hw + m, -dep, PLOT.hz - m]])) { g.fillStyle = rgb(mulc([40, 30, 24], amb)); g.fill(); } // its floor in shade
            if (poly(g, [[FATHER - PLOT.hw + m, -dep, -PLOT.hz + m], [FATHER - PLOT.hw + m, -dep, PLOT.hz - m], [FATHER - PLOT.hw + m, 0, PLOT.hz - m], [FATHER - PLOT.hw + m, 0, -PLOT.hz + m]])) { g.fillStyle = rgb(mulc([70, 52, 40], amb)); g.fill(); }
            if (poly(g, [[FATHER + PLOT.hw - m, -dep, -PLOT.hz + m], [FATHER + PLOT.hw - m, 0, -PLOT.hz + m], [FATHER + PLOT.hw - m, 0, PLOT.hz - m], [FATHER + PLOT.hw - m, -dep, PLOT.hz - m]])) { g.fillStyle = rgb(mulc([58, 44, 34], amb)); g.fill(); }
            g.restore();
          }
        }
      }
      if (squared > 0) { slab(FATHER, freshC, .08 * squared); edge(FATHER, .08 * squared, .7 * squared * (.5 + .5 * fresh)); }
      // the heap of earth beside it, going back in
      const hs = 1 - fill; if (hs > .02) mound({ x: HEAP[0], z: HEAP[1], hw: .55 * Math.sqrt(hs), hl: 1.1 * Math.sqrt(hs), ht: .55 * hs, st: false, tone: .1 }, 1);
      const cl = bell(p, .27, .4); // clods thrown in, arcs from the heap to the grave
      if (cl > 0) for (const [a, b, c] of CLODS) {
        const u = (p * 34 + a) % 1, x = mix(HEAP[0] - .3, FATHER + (b - .5) * .5, u), z = mix(HEAP[1] + (c - .5) * 1.4, (c - .5) * 1.6, u), y = .5 + Math.sin(Math.PI * u) * .35 - u * .4;
        if (!pj(x, y, z)) continue; g.fillStyle = `rgba(80,60,44,${(.9 * cl).toFixed(3)})`; g.fillRect(C.X, C.Y, Math.max(1.2, .05 * C.S), Math.max(1.2, .05 * C.S));
      }
    }]);
    // ----- people: the men in 114 and al-Sadiq; the men in 148 -----
    const man = (x, z, dir, a, i, walk = 0, wph = 0) => {
      if (a <= 0) return; shadow(x, z, 1.7, .22);
      items.push([z, () => {
        if (!pj(x, 0, z)) return; g.globalAlpha = a;
        Fk.man(g, C.X, C.Y, 1.72 * C.S * (.94 + (i % 4) * .025), dir, { pose: walk ? 1 : 0, ph: wph }, rgb(lit(mixc([70, 58, 52], [40, 38, 46], (i * .37) % 1), .05)), rgb(sunC, .55 * warm + .1), 0);
        g.globalAlpha = 1;
      }]);
    };
    MEN.forEach(([x, z, dir], i) => { // they go in twos and threes, back toward the town, out past the viewer
      const k = seg(p, .44 + (i % 5) * .02, .53 + (i % 5) * .02), e = smooth(k), sd = x < 0 ? -1 : 1, X = mix(x, x + sd * 16, e), Z = mix(z, z + 3 + (i % 3) * 2, e);
      man(X, Z, k > 0 ? sd : dir, 1 - seg(k, .7, 1), i, k > 0 && k < 1, e * 22);
    });
    const m148 = bell(p, .8, .96) ** .5;
    if (m148 > 0) MEN148.forEach(([x, z, dir], i) => man(x, z, dir, c01(m148 * 1.6 - (i % 4) * .1), i + 3));
    const sGo = seg(p, .5, .58), sx = SADIQ[0] + smooth(sGo) * 3.5, sz = SADIQ[1] + smooth(sGo) * 2.5;
    if (sGo < 1) {
      shadow(sx, sz, 1.75, .26);
      items.push([sz, () => { if (!pj(sx, 0, sz)) return; Holy.draw(g, { who: 'sadiq', pose: sGo > 0 && sGo < 1 ? 'walk' : 'stand', phase: sGo * 3, x: C.X, y: C.Y, h: 1.78 * C.S, t, amb: .85, alpha: 1 - seg(sGo, .55, 1) }); }]);
    }
    // the shadows first (long, toward us), then the far palms, the haze, and the rest far to near
    g.fillStyle = 'rgba(40,30,40,.22)'; g.beginPath();
    for (const [ax, ay, bx, by, w] of shadows) { g.moveTo(ax - w, ay); g.lineTo(ax + w, ay); g.lineTo(bx + w * 1.3, by); g.lineTo(bx - w * 1.3, by); g.closePath(); }
    g.fill();
    items.sort((a, b) => b[0] - a[0]);
    const far = items.filter((it) => it[0] > 40);
    far.forEach(([, f]) => f());
    q = g.createLinearGradient(0, CY - Hh * .08, 0, CY + Hh * .12); q.addColorStop(0, rgb(haze, 0)); q.addColorStop(.5, rgb(haze, .5 * warm + .15)); q.addColorStop(1, rgb(haze, 0)); // the morning mist low over the ground
    g.fillStyle = q; g.fillRect(0, CY - Hh * .08, W, Hh * .2);
    items.filter((it) => it[0] <= 40).forEach(([, f]) => f());
    // ----- the names beside the two graves, cut from the captions -----
    const nm = bell(p, .12, .33) ** .4;
    if (nm > 0) for (const [x, txt, sd] of [[FATHER, 'عليّ بن الحسين', 1], [HASAN, 'الحسن بن عليّ', -1]]) { // a leader down to each grave, the names apart
      if (!pj(x, .1, -PLOT.hz * .55)) continue; const X0 = C.X, Y0 = C.Y, sz = wide ? 17 : 14, lx = X0 + sd * Math.max(46, sz * 4.2), ly = Y0 + Math.max(34, Math.min(Hh * .12, C.S * .5));
      g.globalAlpha = nm; g.strokeStyle = 'rgba(255,240,210,.75)'; g.lineWidth = 1; g.beginPath(); g.moveTo(X0, Y0); g.lineTo(X0 + sd * 12, ly - 6); g.lineTo(lx - sd * sz * 3.4, ly - 6); g.stroke();
      g.beginPath(); g.arc(X0, Y0, 2, 0, TAU); g.fillStyle = 'rgba(255,240,210,.9)'; g.fill();
      g.font = `600 ${sz}px ${FONT.naskh}`; g.textAlign = 'center'; g.direction = enDir(); g.lineWidth = 4; g.strokeStyle = 'rgba(30,24,30,.7)'; const s = enTr(txt), sx = enFit(g, s, lx); g.strokeText(s, sx, ly); g.fillStyle = '#fbf0d8'; g.fillText(s, sx, ly);
      g.globalAlpha = 1;
    }
    // ----- the years, turning -----
    const ya = bell(p, .57, .84) ** .5;
    if (ya > 0) {
      const n = Math.round(yr), sz2 = wide ? Math.min(96, Hh * .1) : 56;
      g.globalAlpha = ya; g.font = `600 ${sz2}px ${FONT.kufi}`; g.textAlign = 'center'; g.direction = enDir();
      g.fillStyle = 'rgba(255,246,226,.85)'; g.shadowColor = 'rgba(40,30,30,.5)'; g.shadowBlur = 18; g.fillText(window.EN?.on ? `${n} AH` : `${arNum(n)} هـ`, wide ? W * .36 : W * .5, wide ? Hh * .2 : Hh * .44); g.shadowBlur = 0; g.globalAlpha = 1;
    }
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .06; g.fillStyle = st.pat; g.fillRect(0, 0, W, Hh); g.restore();
    q = g.createRadialGradient(W * (wide ? .36 : .5), Hh * .6, Math.min(W, Hh) * .3, W * (wide ? .36 : .5), Hh * .6, Math.hypot(W, Hh) * .7);
    q.addColorStop(0, 'rgba(20,16,24,0)'); q.addColorStop(1, 'rgba(20,16,24,.42)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
// monotone chain, for the mounds
function hull(pts) {
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const q of pts) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = pts.length - 1; i >= 0; i--) { const q = pts[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
})();
