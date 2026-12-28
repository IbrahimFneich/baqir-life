(() => {
// الوصيّة ومنى (al-Kafi 1:307 from al-Sadiq through 'Abd al-A'la; al-Kafi 5:117 through Yunus b. Ya'qub).
//  A (his room in Medina, early morning; the room painter and camera are S.safat.kit, safat.js loads first): al-Baqir
//    lies on a low bed, alive, his head raised as he speaks (Holy.draw, who 'baqir'); al-Sadiq sits at his head (who
//    'sadiq'). Four witnesses come in at the door and sit (faceless). «اكتب»: the will's first line and al-Baqara 132
//    are written on a sheet, seen close with no hand (the text does not say who wrote). «انصرفوا»: the four rise and go.
//    His words on Mina come, and the camera goes out through the door's light. His death is never drawn.
//  B (the valley of Mina): granite flanks on both sides, the floor of sand running away east. A crane comes down to a
//    tent of goat hair near the camera. Ten seasons pass, each one a day and a night: the valley empty under the sun,
//    the camp rising from the far end to the near at evening, the night with its lamps and the moon of the days of
//    Mina (gibbous: the 11th–13th of Dhu al-Hijja), the camp gone at dawn. At the tent the nawadib sit in a ring by a
//    lamp, veiled women with no disc and no face, rocking as they lament. The count ١ … ١٠ is from the text.
//   -.05–.13 the four come in     .17–.23 «اكتب»     .2–.35 the sheet: the line, then the ayah     .38–.47 they go
//   .48–.56 to the door, through its light into B     .55–.6 the crane     .6–1 ten seasons (.04 each; the last holds
//   on its night from .985)
// Invented: the room and its hour, the bed, the witnesses' look and places, the sheet and its hand, the valley's exact
// shape, the number and kinds of tents, their lamps, the passers and their lamps, the women's number (7), their tent and
// lamp, their rocking, the smoke, the moon's place, the day-and-night time-lapse of each season.
const R = rng(5117);

// ---------- set A: the room ----------
const ROOM = { x0: -3.6, x1: 3.6, z1: 4.2, h: 2.9, wall: [188, 156, 122], floor: [150, 120, 90], ceil: [84, 62, 44], amb: [.36, .4, .5],
  sun: [.62, -.38, -.68], sunC: [255, 222, 186], sunK: .8, door: { a: 1.35, b: 2.55, h: 2.15, out: 'dawn' }, win: { a: -2.3, b: -1.7, y0: 1.95, y1: 2.4 },
  winC: [214, 226, 240], niche: { x: 1.9, y: 1.3, lit: .55 }, mat: [-2.2, 2.9, 2.0, 4.15] };
{ const l = Math.hypot(...ROOM.sun); ROOM.sun = ROOM.sun.map((v) => v / l); }
const BED = [-1.25, 1.45, 3.3, 4.12], BAQ = [.12, 3.72], SAD = [-1.8, 3.2];
const WIT = [[1.95, 2.45, .99], [2.75, 3.05, 1.02], [2.95, 3.85, .97], [1.25, 1.95, 1.0]];
const WITC = ['#3c3830', '#33302b', '#423a30', '#2e2b27'];
const AYAH = ['يَا بَنِيَّ إِنَّ اللَّهَ اصْطَفَىٰ لَكُمُ الدِّينَ', 'فَلَا تَمُوتُنَّ إِلَّا وَأَنْتُمْ مُسْلِمُونَ'];

// ---------- set B: the valley ----------
// x south (right), y up, z east (away). The valley's middle and half-width as it runs east.
const vc = (z) => 40 * Math.sin(z * .0012 + .4) + 22 * Math.sin(z * .0033 + 1.1);
const vw = (z) => 170 + 50 * Math.sin(z * .0016 + 2.2) - 40 * smooth(c01((z - 2600) / 900));
function height(x, z) {
  const dx = Math.abs(x - vc(z)) - vw(z), u = .25 * Math.sin(x * .05 + z * .03) * Math.sin(z * .041 - x * .02) + .22 * Math.sin(x * .31 + z * .17) * Math.sin(z * .27 - x * .21) + .09 * Math.sin(x * .9 + z * .6) * Math.sin(z * .8 - x * .5);
  let h = u;
  if (dx > -30) {
    const rise = smooth(c01((dx + 30) / 170));
    const big = 95 + 70 * Math.sin(z * .0021 + x * .0043 + 1.3) + 45 * Math.sin(z * .0057 - x * .006);
    const rid = Math.abs(Math.sin(x * .017 + z * .011 + Math.sin(z * .004) * 2)) * Math.abs(Math.sin(z * .019 - x * .007));
    const knob = Math.sin(x * .09 + z * .07) * Math.sin(z * .083 - x * .05); // the granite's boulder heaps
    h += rise * (big * (.55 + .45 * rid) + 9 * knob * (1 - .5 * rise)) + 14 * rise * rise * Math.sin(x * .031 - z * .024);
  }
  const end = smooth(c01((z - 3300) / 700)); // the valley closes far off to the east
  return h + end * (150 + 40 * Math.sin(x * .011));
}
const WX = -6, WZ = 11.5; // the women's tent
const TENTS = [];
for (let c = 0; c < 70; c++) { // camps along the floor, each a knot of tents with lanes between
  const z = 34 + R() ** 1.25 * 2900, x0 = vc(z) + (R() - .5) * 1.7 * vw(z), n = 5 + ((R() * 10) | 0), sp = 6 + R() * 6;
  for (let i = 0; i < n; i++) {
    const x = x0 + (R() - .5) * sp * 3.4, zz = z + (R() - .5) * sp * 2.6;
    if (Math.abs(x - vc(zz)) > vw(zz) - 22 || zz < 26 || (Math.abs(x - WX) < 16 && zz < WZ + 30)) continue;
    TENTS.push([x, zz, .8 + R() * .5, R() < .55 ? 0 : 1, R(), R() < .72]);
  }
}
[[WX + 30, 48, 9], [WX - 26, 40, 7], [WX + 60, 95, 10]].forEach(([cx, cz, n]) => { for (let i = 0; i < n; i++) TENTS.push([cx + (R() - .5) * 26, cz + (R() - .5) * 22, .85 + R() * .4, R() < .5 ? 0 : 1, R(), R() < .8]); });
TENTS.sort((a, b) => b[1] - a[1]);
const STONES = Array.from({ length: 46 }, () => [WX + (R() - .5) * 80, 9 + R() ** 1.3 * 60, .08 + R() * .22, R()]).filter(([x, z]) => Math.hypot(x - WX, (z - WZ - 2) * 1.4) > 6);
const SMOKE = Array.from({ length: 22 }, () => { const t = TENTS[(R() * TENTS.length) | 0]; return [t[0] + 3, t[1], R(), .6 + R() * .8]; });
const WALK = Array.from({ length: 16 }, () => { const z = 22 + R() * 60, x = vc(z) + (R() - .5) * 60, dx = (R() < .5 ? -1 : 1) * (8 + R() * 14); return [x, z, dx, R(), .95 + R() * .1]; }).filter(([x, z]) => !(Math.abs(x - WX) < 6 && z < WZ + 6));
const STARS = Array.from({ length: 280 }, () => [R(), R() ** 1.5, .35 + R() * 1.1, R() * TAU]);
const WOMEN = Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (1.08 + i * .14); return [WX + Math.cos(a) * 2.3 + .4, WZ + 1.6 + Math.sin(a) * -1.3, .95 + R() * .1, R() * TAU]; });
const MOON = (() => { const v = [-.28, .3, .91], l = Math.hypot(...v); return v.map((x) => x / l); })();

// one season: u 0..1 → the sun, the camp, the lamps
function season(p) {
  if (p < .6) return { k: -1, u: .1 };
  let k = Math.min(9, Math.floor((p - .6) / .04)), u = (p - .6) / .04 - k;
  if (k === 9) u = c01((p - .96) / .025) * .6;
  return { k, u };
}
function sky(u) {
  const Hn = TAU * (u - .1), el = Math.asin(Math.max(-1, Math.min(1, .86 * Math.cos(Hn) - .06)));
  const hx = .5 * Math.cos(Hn), hz = -Math.sin(Hn), hl = Math.hypot(hx, hz) || 1, ce = Math.cos(el);
  const sun = [hx / hl * ce, Math.sin(el), hz / hl * ce];
  const day = c01(sun[1] * 3 + .25), dusk = c01(1 - Math.abs(sun[1] + .02) * 4.5), night = c01(-sun[1] * 3 - .15);
  return { sun, day, dusk, night };
}
const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

S.mina = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.siraj && S.siraj.F, K = S.safat && S.safat.kit; if (!Fk || !K || !window.Holy) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const mixB = smooth(seg(p, .53, .57));
    if (mixB < 1) drawA(g, W, Hh, p, t, st, Fk, K, wide);
    if (mixB > 0) {
      if (mixB < 1) {
        if (!st.off || st.off.width !== cv.width || st.off.height !== cv.height) { st.off = Fk.mk(cv.width, cv.height); st.og = st.off.getContext('2d'); }
        const o = st.og; o.setTransform(d, 0, 0, d, 0, 0); o.globalAlpha = 1; o.globalCompositeOperation = 'source-over'; o.lineCap = 'round'; o.lineJoin = 'round';
        drawB(o, W, Hh, p, t, st, Fk, K, wide);
        g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = mixB; g.drawImage(st.off, 0, 0); g.globalAlpha = 1; g.setTransform(d, 0, 0, d, 0, 0);
      } else drawB(g, W, Hh, p, t, st, Fk, K, wide);
    }
    const flash = K.bell(p, .51, .59);
    if (flash > 0) { g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(250,240,220,${(.7 * flash).toFixed(3)})`; g.fillRect(0, 0, W, Hh); g.globalCompositeOperation = 'source-over'; }
  },
};

function drawA(g, W, Hh, p, t, st, Fk, K, wide) {
  const { man, sitter } = Fk, { aim, room, beam, bed, say, bell } = K;
  const out = smooth(seg(p, .465, .535));
  const xf = mix(mix(-.6, -.3, seg(p, -.05, .45)), -5.2, out), zf = mix(3.4, 1.95, out), EZ = mix(mix(-3.4, -2.8, seg(p, -.05, .45)), -.9, out);
  const C = aim(W, Hh, wide, 2.05, EZ, xf, zf, wide ? .38 : .5, wide ? .64 : .7, wide ? .88 : 1.05, .5);
  const rm = room(g, C, ROOM, t, st), A = ROOM.amb.map((v) => v * 1.3);
  const L = [], rim = 'rgba(214,226,246,.42)';
  L.push([BED[3] - .01, () => bed(g, C, BED[0], BED[1], BED[2], BED[3], A)]);
  L.push([BAQ[1], () => { // al-Baqir: alive on his bed, his head raised as he speaks
    if (!C.pj(BAQ[0], .4, BAQ[1])) return;
    const raise = .42 + .14 * Math.max(bell(p, .0, .1), bell(p, .15, .24), bell(p, .37, .45), bell(p, .46, .54));
    st.baqH = Holy.draw(g, { who: 'baqir', pose: 'lie', x: C.X, y: C.Y, h: C.S * 1.75, raise, t, amb: .55 });
  }]);
  L.push([SAD[1], () => {
    if (!C.pj(SAD[0], 0, SAD[1])) return; const h = C.S * 1.75;
    g.fillStyle = 'rgba(8,6,6,.35)'; g.beginPath(); g.ellipse(C.X, C.Y, h * .3, h * .045, 0, 0, TAU); g.fill();
    Holy.draw(g, { who: 'sadiq', pose: 'sit', x: C.X, y: C.Y, h, t, amb: .55, arms: [[.22, -.4]] });
  }]);
  // the four witnesses: in at the door to their places; they sit; at «انصرفوا» they rise and go
  const inK = seg(p, -.02, .12), outK = seg(p, .39, .47);
  WIT.forEach(([x1, z1, hs], i) => {
    const ki = c01((inK - i * .1) / .7), ko = c01((outK - (3 - i) * .08) / .76);
    if (ki <= 0 && p < .2) return; if (ko >= 1) return;
    const ex = ROOM.x0 - .7, ez = 1.95;
    const x = ko > 0 ? mix(x1, ex, smooth(ko)) : mix(ex, x1, smooth(ki)), z = ko > 0 ? mix(z1, ez, smooth(ko)) : mix(ez, z1, smooth(ki));
    const sit = ko > 0 ? 1 - smooth(c01(ko * 6)) : smooth(c01((ki - .85) / .15)), walking = (ki > 0 && ki < .9) || ko > .1, dir = ko > 0 ? -1 : 1, ph = (ko > 0 ? ko : ki) * 16 + i;
    L.push([z, () => {
      if (!C.pj(x, 0, z)) return; const h = C.S * 1.75 * hs, X = C.X, Y = C.Y;
      clipDoor(g, rm, x < ROOM.x0 + .35, () => {
        g.fillStyle = 'rgba(8,6,6,.32)'; g.beginPath(); g.ellipse(X, Y, h * .26, h * .04, 0, 0, TAU); g.fill();
        if (sit < 1) { g.globalAlpha = 1 - sit; man(g, X, Y, h, dir, { pose: walking ? 1 : 0, ph, rx: -dir * .02, ry: -.012 }, WITC[i], rim); }
        if (sit > 0) { g.globalAlpha = sit; sitter(g, X, Y, h, WITC[i], rim, -.011, {}); }
        g.globalAlpha = 1;
      });
    }]);
  });
  L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
  beam(g, C, rm.winBeam, [214, 226, 246], .7, t, 22);
  beam(g, C, rm.doorBeam, ROOM.sunC, .55, t, 18);
  if (rm.door) { const dp = C.P(ROOM.x0, 1.1, 1.95); if (dp) { g.globalCompositeOperation = 'lighter'; Fk.glow(g, dp[0], dp[1], C.S * 2, '230,236,246', .18 + .5 * out); g.globalCompositeOperation = 'source-over'; } }
  const q = g.createRadialGradient(W * .42, Hh * .55, Math.min(W, Hh) * .3, W * .42, Hh * .55, Math.hypot(W, Hh) * .68);
  q.addColorStop(0, 'rgba(10,10,18,0)'); q.addColorStop(1, 'rgba(10,10,18,.55)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  // his words
  const fs = Math.max(15, Math.min(26, wide ? Hh * .03 : W * .045));
  if (st.baqH) {
    const hx = st.baqH.x + fs * .5, hy = st.baqH.y - C.S * .6;
    say(g, 'ادع لي شهوداً', hx, hy, fs, bell(p, -.04, .07));
    say(g, 'اكتب', hx, hy, fs * 1.1, bell(p, .16, .22));
    say(g, 'انصرفوا رحمكم الله', hx, hy, fs, bell(p, .375, .46));
  }
  // the sheet: the will's first line in ink, then the ayah in gold, written right to left (no hand is drawn)
  const sh = bell(p, .195, .37) > 0 ? smooth(seg(p, .195, .225)) * (1 - smooth(seg(p, .34, .37))) : 0;
  if (sh > 0) sheet(g, W, Hh, wide, sh, seg(p, .215, .265), seg(p, .26, .33), t, st);
}
// draw f clipped so that what is beyond the left wall shows only through the door (as in safat)
function clipDoor(g, rm, on, f) {
  if (!on || !rm.door) { f(); return; }
  g.save(); g.beginPath(); g.rect(-1e4, -1e4, 3e4, 3e4);
  const w = rm.left, d = rm.door; g.moveTo(w[0][0], w[0][1]); w.slice(1).forEach((v) => g.lineTo(v[0], v[1])); g.closePath();
  g.moveTo(d[0][0], d[0][1]); d.slice(1).forEach((v) => g.lineTo(v[0], v[1])); g.closePath();
  g.clip('evenodd'); f(); g.restore();
}
function sheet(g, W, Hh, wide, a, k1, k2, t, st) {
  const sw = wide ? Math.min(W * .46, 620) : W * .9, shh = sw * .52, cx = wide ? W * .36 : W * .5, cy = wide ? Hh * .6 : Hh * .7;
  const x0 = cx - sw / 2, y0 = cy - shh / 2;
  g.save(); g.globalAlpha = a; g.translate(cx, cy); g.rotate(-.02 + (1 - a) * .03); g.scale(.96 + .04 * a, .96 + .04 * a); g.translate(-cx, -cy);
  g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(x0 + 8, y0 + 12, sw, shh);
  let q = g.createLinearGradient(x0, y0, x0 + sw, y0 + shh); q.addColorStop(0, '#efe2c2'); q.addColorStop(.6, '#e6d4ad'); q.addColorStop(1, '#cdb688');
  g.fillStyle = q; g.fillRect(x0, y0, sw, shh);
  st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
  g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = a * .35; g.fillStyle = st.pat; g.fillRect(x0, y0, sw, shh); g.restore();
  q = g.createRadialGradient(cx, cy, shh * .3, cx, cy, sw * .7); q.addColorStop(0, 'rgba(120,80,30,0)'); q.addColorStop(1, 'rgba(120,80,30,.28)'); g.fillStyle = q; g.fillRect(x0, y0, sw, shh);
  g.strokeStyle = 'rgba(110,80,40,.35)'; g.lineWidth = 1; g.strokeRect(x0 + sw * .04, y0 + shh * .07, sw * .92, shh * .86);
  const fs1 = sw * .062, fs2 = sw * .057, en = !!window.EN?.on, right = en ? x0 + sw * .08 : x0 + sw * .92, dx = en ? 1 : -1; // English: the same lines, written left to right
  const line = (txt, y, font, col, k, glow) => {
    if (k <= 0) return;
    txt = enTr(txt); if (en) font = font.replace(/^(\d+) /, 'italic $1 ').replace(/"Amiri Quran", /, '');
    g.save(); g.font = font; g.direction = enDir(); g.textAlign = en ? 'left' : 'right'; g.textBaseline = 'middle';
    const w = g.measureText(txt).width, sc = Math.min(1, sw * .84 / w);
    g.beginPath(); g.rect(dx > 0 ? right - 2 : right - (w * sc) * k - 2, y - fs1 * 1.2, (w * sc) * k + 4, fs1 * 2.4); g.clip();
    g.translate(right, y); g.scale(sc, 1);
    if (glow) { g.shadowColor = 'rgba(255,214,140,.55)'; g.shadowBlur = fs2 * .5; }
    g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
  };
  line('هذا ما أوصى به يعقوب بنيه', y0 + shh * .24, `700 ${fs1}px ${FONT.naskh}`, '#2a1a0c', k1, false);
  line(en ? AYAH[0] : '﴿' + AYAH[0], y0 + shh * .5, `400 ${fs2}px "Amiri Quran", ${FONT.naskh}`, '#a87c2c', c01(k2 * 2), true);
  line(en ? AYAH[1] : AYAH[1] + '﴾', y0 + shh * .74, `400 ${fs2}px "Amiri Quran", ${FONT.naskh}`, '#a87c2c', c01(k2 * 2 - 1), true);
  g.restore();
}

// ---------- the valley ----------
function drawB(g, W, Hh, p, t, st, Fk, K, wide) {
  const { man, glow } = Fk, { camera } = K;
  const { k, u } = season(p), L = sky(u), sun = L.sun, { day, dusk, night } = L;
  // the camp: up at evening, down at dawn; arrivals staggered from the far end to the near
  const campAt = (z, ph) => { if (k < 0) return 0; const dz = z / 3200; return smooth(c01((u - .26 - .1 * dz - ph * .04) / .1)) * (1 - smooth(c01((u - .9 - .05 * (1 - dz) - ph * .02) / .08))); };
  const women = campAt(0, 0);
  // ----- the camera: a crane from high over the valley's mouth down to the tent, then still -----
  const cr = ease.io(seg(p, .54, .61)), Fo = wide ? Math.min(Hh * 1.1, W * .72) : W * 1.25, CX = W / 2, CY = Hh * (wide ? .45 : .55);
  const EZ = mix(-260, 0, cr), EY = mix(150, 2.6, cr), fx = wide ? .36 : .5;
  const EX = WX - (fx * W - CX) * (WZ - EZ) / Fo;
  const C = camera(EX, EY, EZ, Fo, CX, CY);
  // ----- the light -----
  const sunK = c01(sun[1] * 6 + .3), sunC = lerp3([255, 150, 80], [255, 246, 230], c01(sun[1] * 2.4));
  const amb = lerp3(lerp3([96, 84, 110], [160, 168, 196], day), [36, 42, 76], night);
  const moonK = .75 * night, moonC = [150, 168, 222];
  const skT = lerp3(lerp3(lerp3([52, 66, 110], [96, 142, 196], day), [5, 6, 16], night), [70, 66, 112], dusk * .5);
  const skH = lerp3(lerp3(lerp3([110, 104, 130], [234, 220, 196], day), [20, 24, 46], night), [242, 150, 90], dusk * (1 - night));
  // ----- the sky -----
  let q = g.createLinearGradient(0, 0, 0, CY); q.addColorStop(0, rgb(skT)); q.addColorStop(.72, rgb(lerp3(skT, skH, .55))); q.addColorStop(1, rgb(skH));
  g.fillStyle = q; g.fillRect(0, 0, W, CY + 2); g.fillStyle = rgb(skH); g.fillRect(0, CY, W, Hh - CY);
  const sa = c01(night * 1.3 - .1);
  if (sa > 0) for (const [sx, sy, sr, sp] of STARS) { g.fillStyle = `rgba(232,234,250,${(sa * (.3 + .6 * (sr - .35)) * (.7 + .3 * Math.sin(t * 1.3 + sp)) * (1 - sy * .6)).toFixed(3)})`; g.fillRect(sx * W, sy * CY * .92, sr * 1.1, sr * 1.1); }
  const dirP = (v) => (v[2] < .05 ? null : [CX + v[0] / v[2] * Fo, CY - v[1] / v[2] * Fo]);
  const sp = dirP(sun);
  if (sp && sun[1] > -.15) { g.globalCompositeOperation = 'lighter'; glow(g, sp[0], sp[1], Hh * .5, `${sunC[0] | 0},${sunC[1] | 0},${sunC[2] | 0}`, .4 * c01(sun[1] * 3 + .5)); glow(g, sp[0], sp[1], Hh * .05, '255,250,236', .9 * sunK); g.globalCompositeOperation = 'source-over'; }
  if (night > 0) { const mp = dirP(MOON), mr = Math.max(8, Hh * .018); if (mp) { g.globalCompositeOperation = 'lighter'; glow(g, mp[0], mp[1], mr * 9, '190,200,240', .3 * night); g.globalCompositeOperation = 'source-over'; g.save(); g.globalAlpha = night; g.fillStyle = '#eef0f6'; g.beginPath(); g.arc(mp[0], mp[1], mr, 0, TAU); g.fill(); g.fillStyle = 'rgba(20,24,46,.85)'; g.beginPath(); g.arc(mp[0], mp[1], mr, Math.PI / 2, Math.PI * 1.5); g.ellipse(mp[0], mp[1], mr * .55, mr, 0, Math.PI * 1.5, Math.PI / 2, true); g.fill(); g.restore(); } }
  // ----- the land: depth bands far to near (geometry cached while the camera holds) -----
  const NS = 54, NK = 96, NC = NK / 2 + 1, key = [W, Hh, EX.toFixed(2), EY.toFixed(2), EZ.toFixed(2)].join();
  if (st.tkey !== key) {
    st.tkey = key; const n = NS * (NK + 1);
    st.TX = st.TX && st.TX.length === n ? st.TX : new Float32Array(n); st.TY = st.TY && st.TY.length === n ? st.TY : new Float32Array(n);
    st.TC = st.TC && st.TC.length === NS * NC * 3 ? st.TC : new Float32Array(NS * NC * 3); st.TN = new Float32Array(NS * NC * 7);
    const hCam = height(EX, EZ), dMin = Math.max(2, (EY - hCam) * Fo / (Hh - CY) * .7), dMax = 7000;
    for (let i = 0; i < NS; i++) {
      const dd = dMin * (dMax / dMin) ** (1 - i / (NS - 1));
      for (let kk = 0; kk <= NK; kk++) {
        const sx = -W * .06 + kk * (W * 1.12 / NK), x = EX + (sx - CX) / Fo * dd, z = EZ + dd, h = height(x, z), o = i * (NK + 1) + kk;
        st.TX[o] = sx; st.TY[o] = Math.max(-Hh, Math.min(Hh * 3, CY + (EY - h) * Fo / dd));
        if (kk % 2 === 0) {
          const e = Math.max(.6, dd * .004), gx = (height(x + e, z) - h) / e, gz = (height(x, z + e) - h) / e, nl = Math.hypot(gx, 1, gz), m = (i * NC + kk / 2) * 7;
          st.TN[m] = -gx / nl; st.TN[m + 1] = 1 / nl; st.TN[m + 2] = -gz / nl; st.TN[m + 3] = dd; st.TN[m + 4] = c01((1 - 1 / nl) * 3.2 + (h > 6 ? .35 : 0)); st.TN[m + 5] = h; st.TN[m + 6] = Math.sin(x * .07 + z * .05) * Math.sin(z * .09 - x * .033) * .6 + Math.sin(x * .23 - z * .19) * .4;
        }
      }
    }
  }
  const TN = st.TN, TC = st.TC, fogL = mix(3200, 1500, night) * mix(1, 1.4, day), sand = [196, 164, 124], rock = [104, 82, 68];
  for (let i = 0; i < NS; i++) for (let kk = 0; kk <= NK; kk += 2) {
    const m = (i * NC + kk / 2) * 7, nx = TN[m], ny = TN[m + 1], nz = TN[m + 2], dd = TN[m + 3], rk = TN[m + 4], hh = TN[m + 5];
    const lam = Math.max(0, nx * sun[0] + ny * sun[1] + nz * sun[2]) * sunK, lm = Math.max(0, nx * MOON[0] + ny * MOON[1] + nz * MOON[2]) * moonK, skl = .55 + .45 * ny;
    const al = lerp3(sand, rock, rk).map((v) => v * (1 - rk * .15 * (1 + Math.sin(hh * .4))) * (1 + TN[m + 6] * .12 * (1 - rk)));
    const fa = Math.min(.95, 1 - Math.exp(-dd / fogL)), n = (i * NC + kk / 2) * 3;
    for (let j = 0; j < 3; j++) TC[n + j] = mix(al[j] / 255 * (amb[j] * skl * .6 + sunC[j] * lam * .82 + moonC[j] * lm), skH[j], fa);
  }
  terrainRaster(st, g, W, Hh, NS, NK, 2, st.TX, st.TY, TC, .1);
  // the evening haze along the floor of the valley
  q = g.createLinearGradient(0, CY - Hh * .05, 0, CY + Hh * .12); const hz = lerp3(skH, [255, 190, 130], dusk * .4);
  q.addColorStop(0, rgb(hz, 0)); q.addColorStop(.5, rgb(hz, .22 + .15 * dusk)); q.addColorStop(1, rgb(hz, 0)); g.fillStyle = q; g.fillRect(0, CY - Hh * .05, W, Hh * .17);
  // ----- the camp, far to near -----
  const lamps = [], lampK = c01(night * 1.4 + dusk * .5), Lt = (base) => base.map((v, j) => v / 255 * (amb[j] * .8 + sunC[j] * sunK * .9 + moonC[j] * moonK * .6));
  const cloth = [Lt([226, 212, 186].map((v) => v * (1 - .5 * night))), Lt([92, 74, 60])], clothSh = [Lt([170, 156, 134]), Lt([62, 50, 42])], sx = Math.sign(sun[0] + 1e-3);
  const fogA = (z) => Math.min(.92, 1 - Math.exp(-(z - EZ) / fogL));
  for (const [x, z, sz, sty, ph, hasLamp] of TENTS) {
    const up = campAt(z, ph); if (up <= 0 || !C.pj(x, 0, z)) continue;
    const X = C.X, Y = C.Y, s = C.S * sz; if (X < -20 || X > W + 20) continue;
    const hk = smooth(up), fz = fogA(z), w = 1.7 * s * (.7 + .3 * hk), h = 1.9 * s * hk;
    if (w < 1.2) { g.fillStyle = rgb(lerp3(cloth[sty], skH, fz)); g.fillRect(X - .7, Y - Math.max(.8, h), 1.4, Math.max(.8, h)); }
    else {
      g.fillStyle = rgb(lerp3(clothSh[sty], skH, fz)); g.beginPath(); g.moveTo(X - w, Y); g.lineTo(X, Y - h); g.lineTo(X + w, Y); g.closePath(); g.fill();
      g.fillStyle = rgb(lerp3(cloth[sty], skH, fz)); g.beginPath(); g.moveTo(X, Y); g.lineTo(X, Y - h); g.lineTo(X + sx * w, Y); g.closePath(); g.fill();
      if (w > 4) { g.fillStyle = rgb(lerp3([20, 14, 10], skH, fz)); g.beginPath(); g.moveTo(X - w * .16, Y); g.lineTo(X, Y - h * .55); g.lineTo(X + w * .16, Y); g.closePath(); g.fill(); }
    }
    if (hasLamp && lampK > 0) lamps.push([X, Y - h * .2, Math.max(2, s * 2.4), lampK * hk * (1 - fz * .6) * (.8 + .2 * Math.sin(t * 3 + ph * 20))]);
  }
  // smoke from the cooking fires at evening
  g.globalCompositeOperation = 'lighter';
  for (const [x, z, ph, sp2] of SMOKE) {
    const up = campAt(z, ph) * c01(dusk + night * .6); if (up <= 0) continue;
    for (let j = 0; j < 4; j++) { const f = (ph + t * .03 * sp2 + j / 4) % 1; if (!C.pj(x + f * 6, f * 40, z)) continue; glow(g, C.X, C.Y, C.S * (6 + f * 18), `${(skH[0] * .6 + 50) | 0},${(skH[1] * .6 + 50) | 0},${(skH[2] * .6 + 60) | 0}`, .1 * up * Math.sin(Math.PI * f)); }
  }
  for (const [x, y, r, a] of lamps) { glow(g, x, y, r * 2.2, '255,170,90', a * .55); g.fillStyle = `rgba(255,222,160,${Math.min(1, a).toFixed(3)})`; g.fillRect(x - .7, y - .7, 1.4, 1.4); }
  g.globalCompositeOperation = 'source-over';
  // ----- near: the passers, the women's tent, the women -----
  const Lnear = [], col = rgb(Lt([64, 54, 48])), rimc = `rgba(${sunC.map((v) => v | 0).join(',')},${(.5 * sunK + .3 * lampK).toFixed(2)})`;
  WALK.forEach(([x0, z, dx, ph, hs], i) => {
    const up = campAt(z + 400, ph); if (up <= 0) return;
    const f = (ph + (p - .6) * 3.2) % 1, x = x0 + dx * (f - .5) * 2;
    Lnear.push([z, () => {
      if (!C.pj(x, 0, z)) return; const h = C.S * 1.72 * hs; g.globalAlpha = up * Math.sin(Math.PI * f) ** .3;
      const lp = man(g, C.X, C.Y, h, Math.sign(dx), { pose: 1, ph: f * 60 + i, lamp: lampK > .4 && i % 3 === 0, rx: -.02, ry: -.012 }, col, rimc);
      g.globalAlpha = 1; if (lp) { g.globalCompositeOperation = 'lighter'; glow(g, lp[0], lp[1], h * .5, '255,170,90', .6 * up * lampK); g.globalCompositeOperation = 'source-over'; }
    }]);
  });
  Lnear.push([WZ + 4, () => tent(g, C, WX, WZ + 4, women, Lt, sunK, lampK, t)]);
  const stC = rgb(Lt([62, 50, 44])), stL = rgb(Lt([140, 116, 94]));
  for (const [x, z, r, v] of STONES) Lnear.push([z, () => { // low boulders of granite, lit on the sun's side
    if (!C.pj(x, 0, z)) return; const s = C.S * r; if (s < 1.2) return;
    const q2 = g.createLinearGradient(C.X - sx * s, 0, C.X + sx * s, 0); q2.addColorStop(0, stC); q2.addColorStop(1, sunK > .1 ? stL : stC);
    g.fillStyle = q2; g.beginPath(); g.moveTo(C.X - s * (1.1 + v * .4), C.Y + s * .05); g.quadraticCurveTo(C.X - s * .8, C.Y - s * (.9 + v * .3), C.X + s * (.1 - v * .3), C.Y - s * (.85 + v * .2)); g.quadraticCurveTo(C.X + s * 1.05, C.Y - s * .5, C.X + s * (1.1 + v * .2), C.Y + s * .05); g.closePath(); g.fill(); }]);
  const lampP = C.P(WX + .4, .1, WZ + 1.4);
  WOMEN.forEach(([x, z, hs, ph], i) => Lnear.push([z, () => {
    if (women <= 0 || !C.pj(x, 0, z)) return; const h = C.S * 1.6 * hs;
    const rock = Math.sin(t * .9 + ph) * .05 + Math.sin(p * 220 + ph) * .03;
    veiled(g, C.X, C.Y, h, rock, women, lampK, lampP ? Math.sign(lampP[0] - C.X) : 1);
  }]));
  Lnear.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
  if (lampP && women > 0) { // their lamp
    const fl = women * (.85 + .15 * Math.sin(t * 6.3) * Math.sin(t * 3.1)), s = C.S;
    g.fillStyle = '#3a2618'; g.beginPath(); g.ellipse(lampP[0], lampP[1], s * .12, s * .045, 0, 0, TAU); g.fill();
    g.globalCompositeOperation = 'lighter'; glow(g, lampP[0], lampP[1] - s * .1, s * 3.2, '255,160,80', .45 * fl * (.3 + .7 * lampK)); glow(g, lampP[0], lampP[1] - s * .08, s * .35, '255,226,170', fl);
    g.globalCompositeOperation = 'source-over';
  }
  // a vignette
  q = g.createRadialGradient(W * .42, Hh * .55, Math.min(W, Hh) * .3, W * .42, Hh * .55, Math.hypot(W, Hh) * .7);
  q.addColorStop(0, 'rgba(6,6,12,0)'); q.addColorStop(1, `rgba(6,6,12,${(.35 + .25 * night).toFixed(2)})`); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  // ----- the count of the seasons -----
  if (k >= 0) {
    const a = smooth(c01((u - .22) / .08)) * (1 - smooth(c01((u - .95) / .05))) + (k === 9 ? smooth(c01((u - .22) / .08)) * smooth(c01((u - .9) / .05)) : 0);
    const nx = wide ? W * .1 : W * .5, ny = wide ? Hh * .2 : Hh * .47, fs = wide ? Math.min(96, Hh * .1) : W * .14;
    g.save(); g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.globalAlpha = c01(a); g.font = `700 ${fs}px ${FONT.naskh}`; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = fs * .3;
    g.fillStyle = '#f3d98f'; g.fillText(enNum(k + 1), nx, ny); g.shadowBlur = 0;
    g.globalAlpha = 1;
    for (let j = 0; j < 10; j++) { const xx = nx + (4.5 - j) * fs * .16, yy = ny + fs * .72, on = j < k + (a > .5 ? 1 : 0); g.fillStyle = on ? 'rgba(243,217,143,.9)' : 'rgba(243,217,143,.22)'; g.beginPath(); g.arc(xx, yy, fs * .035, 0, TAU); g.fill(); }
    g.restore();
  }
}
// the women's tent: goat hair, long and low, its front lifted on five poles and sagging between them, the back let down
function tent(g, C, x, z, up, Lt, sunK, lampK, t) {
  if (up <= 0) return;
  const P = C.P, w = 3.6, hk = smooth(up), dp = 2.6, N = 16;
  const edge = (zz, hp, hs) => Array.from({ length: N + 1 }, (_, i) => { const u = i / N, sag = Math.sin(u * 4 * Math.PI) ** 2; return P(x - w + 2 * w * u, (hp - (hp - hs) * sag) * hk, zz); });
  const front = edge(z, 1.75, 1.45), ridge = edge(z + dp * .45, 2.15, 1.9), back = edge(z + dp, .55, .5), base = edge(z + dp, 0, 0);
  if ([...front, ...ridge, ...back].some((v) => !v)) return;
  const col = (c) => `rgb(${Lt(c).map((v) => v | 0).join(',')})`, shape = (a, b) => { g.beginPath(); g.moveTo(a[0][0], a[0][1]); a.forEach((v) => g.lineTo(v[0], v[1])); b.slice().reverse().forEach((v) => g.lineTo(v[0], v[1])); g.closePath(); };
  g.save(); g.globalAlpha = c01(up * 2);
  shape(back, base); g.fillStyle = col([44, 34, 28]); g.fill(); // the back wall, seen inside under the roof
  shape(ridge, back); g.fillStyle = col([34, 26, 22]); g.fill();
  if (lampK > 0) { g.save(); shape(ridge, base); g.clip(); g.globalCompositeOperation = 'lighter'; const c = P(x + .4, .6, z + 1.2); if (c) { const q = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], C.S * 3.4); q.addColorStop(0, `rgba(210,120,60,${(.5 * lampK * up).toFixed(3)})`); q.addColorStop(1, 'rgba(210,120,60,0)'); g.fillStyle = q; g.fillRect(c[0] - C.S * 4, c[1] - C.S * 4, C.S * 8, C.S * 8); } g.restore(); }
  shape(front, ridge); const q = g.createLinearGradient(0, front[0][1], 0, ridge[0][1]); q.addColorStop(0, col([96, 78, 62])); q.addColorStop(1, col([70, 56, 46])); g.fillStyle = q; g.fill(); // the roof
  g.save(); g.clip(); g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = Math.max(.6, C.S * .05);
  for (let i = 1; i < 9; i++) { const u = i / 9 * N, a = front[Math.round(u)], b = ridge[Math.round(u)]; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } // the woven strips
  g.strokeStyle = `rgba(210,190,160,${(.2 + .2 * sunK).toFixed(2)})`; g.lineWidth = Math.max(.6, C.S * .03); g.beginPath(); front.forEach((v, i) => (i ? g.lineTo(v[0], v[1] + C.S * .12) : g.moveTo(v[0], v[1] + C.S * .12))); g.stroke(); // a pale band along the hem
  g.restore();
  g.strokeStyle = col([60, 44, 30]); g.lineWidth = Math.max(1, C.S * .06);
  for (let i = 0; i <= 4; i++) { const a = front[i * 4], b = P(x - w + 2 * w * i / 4, 0, z); if (b) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
  g.strokeStyle = 'rgba(170,140,110,.35)'; g.lineWidth = Math.max(.5, C.S * .014);
  for (const [i, dx] of [[0, -1], [16, 1], [8, 0]]) { const st = P(x - w + 2 * w * i / N + dx * 1.6, 0, z - 2.2); if (st) { g.beginPath(); g.moveTo(front[i][0], front[i][1]); g.lineTo(st[0], st[1]); g.stroke(); } }
  g.restore();
}
// a veiled woman seated, faceless, no disc: one cloth from the crown to the ground; rock tilts her about her base
function veiled(g, x, y, h, rock, a, lampK, side) {
  g.save(); g.globalAlpha = c01(a * 1.6); g.translate(x, y); g.rotate(rock); g.scale(h, h);
  const P = new Path2D(); // the cloth falls from the crown over the shoulders and spreads on the ground; the head bowed a little
  P.moveTo(-.31, 0); P.quadraticCurveTo(-.33, -.12, -.22, -.22); P.bezierCurveTo(-.2, -.36, -.18, -.44, -.13, -.5);
  P.quadraticCurveTo(-.1, -.53, -.075, -.56); P.bezierCurveTo(-.09, -.66, -.02, -.71, .03, -.69); P.bezierCurveTo(.09, -.67, .1, -.6, .08, -.55);
  P.quadraticCurveTo(.12, -.52, .15, -.48); P.bezierCurveTo(.19, -.42, .21, -.34, .22, -.22); P.quadraticCurveTo(.33, -.12, .31, 0); P.closePath();
  if (lampK > 0) { g.save(); g.translate(side * .016, -.01); g.fillStyle = `rgba(255,170,96,${(.55 * lampK).toFixed(3)})`; g.fill(P); g.restore(); }
  g.fillStyle = '#0d0b0f'; g.fill(P);
  g.strokeStyle = 'rgba(80,70,90,.35)'; g.lineWidth = .012; g.beginPath(); g.moveTo(-.08, -.58); g.quadraticCurveTo(-.17, -.3, -.24, -.04); g.moveTo(.08, -.58); g.quadraticCurveTo(.15, -.3, .2, -.04); g.stroke();
  g.restore();
}
})();
