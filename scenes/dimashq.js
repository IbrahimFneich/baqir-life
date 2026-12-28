(() => {
// إلى الشام: Hisham's court, then the prison (al-Kafi 1:471 h5, Abu Bakr al-Hadrami). Two sets, each a pinhole camera in
// metres (x across, y up, z away); the standing men from S.siraj.F, the seated men from S.majlis.K.seated; al-Baqir only
// by Holy.draw (who 'baqir'). Hisham, his court, the guards, the jailer and the prisoners are faceless silhouettes.
// The text says «إلى الشام» and «ببابه»: the hall's look is invented.
//  A (the audience hall): a long hall of marble columns under a ceiling of gilded beams, the arcades open on dark aisles,
//    clerestory windows above them; the sun stands high on the left and comes down through the windows in shafts that
//    lie across the floor; incense haze; bronze lamp-rings hang down the nave. The camera stands behind Hisham's seat on
//    its raised floor (his tall cap over the seat's high back) and looks down the hall to the great door, so al-Baqir
//    comes toward him and faces him; the Umayyads sit along both sides on cushions; guards by the door and the seat.
//  B (the prison): a vaulted stone cell, a grated window high in its far wall, one shaft of light; men sitting against
//    the walls in the dark; he sits in the light and speaks; they turn and draw in round him; the jailer comes to the
//    door with his lamp, looks, and goes.
//   -.05–.15 he waits in the doorway; Hisham's word to his men (they lean to him)     .15–.205 he comes down the hall, through
//   the bars of light     .205–.245 «قال بيده: السلام عليكم»: his hand up; a light runs out over every one of them
//   .245–.27 he sits     .29–.42 Hisham rebukes him (leans, his hand out)     .44–.555 «رجلٌ بعد رجل»: each of the court
//   in turn leans in, hand out, then sits back     .58–.62 he stands     .6–.78 «بنا هدى الله أوّلكم…» ﴿والعاقبة
//   للمتّقين﴾: the camera goes past the seat to him, the light gathers     .775–.81 into B, through dark     .8–.9 «تكلّم… فلم يبق في
//   الحبس رجل إلّا ترشّفه وحنّ إليه»: they draw in     .92– the jailer at the door, then gone to Hisham
// Invented: the hall's plan and measures, columns, windows, lamps, mosaic, the great door, the seat, the sun's place, 16 of the
// court, 4 guards, the cell, its window and door, 11 prisoners and their places, the jailer's lamp.
const R = rng(1471);
const bell = (p, a, b) => Math.sin(Math.PI * c01((p - a) / (b - a)));

// ---------- A: the hall (seen from behind Hisham's seat, down the hall to the great door) ----------
const NX = 4.2, AX = 7.6, HC = 11, ZD = 28.5; // the colonnades, the aisle walls, the ceiling, the far (door) wall
const CZ = Array.from({ length: 9 }, (_, i) => 1.6 + i * 3.2); // column stations
const SPR = 5.9, ATOP = 7.9, CW = .62; // arcade springing, crown, column width
const WY0 = 8.7, WY1 = 10.3; // clerestory windows
const SKX = .44, SKZ = .08; // the sun's light: x and z gained per metre down (from the upper left)
const DAIS = { z1: 3.5, h: 1.05 }; // the raised floor under the seat, its front edge
const HS = [0, DAIS.h, 2.2]; // Hisham's seat
const BW = [0, 12.4]; // where al-Baqir stops, sits and stands
const COURT = [];
[5.6, 7.7, 9.8, 11.9, 14, 16.1, 18, 19.6].forEach((z) => { COURT.push({ x: -3.15, z: z + (R() - .5) * .3, dir: 1, tone: R(), tc: R() < .5 }); COURT.push({ x: 3.15, z: z + (R() - .5) * .3, dir: -1, tone: R(), tc: R() < .5 }); });
const ORDER = COURT.map((c, i) => i); // «رجلٌ بعد رجل»: from the seat down the hall, the two sides in turn
const GUARD = [[-2.3, 27.2, 1], [2.3, 27.2, -1], [-2.9, 4.4, 1], [2.9, 4.4, -1]];
const LAMPZ = [6.4, 11.8, 17.2, 22.6];
const HAZE = Array.from({ length: 26 }, () => [(R() - .5) * 7, 1 + R() * 7, 4 + R() * 22, .6 + R() * 1.4, R() * TAU]);
const MOTES = Array.from({ length: 120 }, () => [R(), R(), R(), R() * TAU, .3 + R() * .6]);

// ---------- B: the prison ----------
const PX0 = -3.6, PX1 = 3.6, PZ = 9, PSP = 2.3, PCR = 3.9; // side walls, far wall, vault springing and crown
const GW = [-.5, .5, 3.0, 3.6]; // the grated window in the far wall
const PKZ = .78; // the light comes toward the viewer: z lost per metre down
const BP = [0, 6.55]; // where he sits, in the light
const PRIS = [[-3.05, 7.9], [-3.1, 5.6], [-3.0, 3.4], [-2.2, 8.4], [3.05, 8.0], [3.1, 5.9], [2.4, 2.6], [1.9, 8.45], [-1.4, 2.3], [-2.3, 2.0], [.6, 8.6]]
  .map(([x, z], i) => ({ x, z, a0: Math.atan2((z - BP[1]) / .75, (x - BP[0]) / 1.15), r0: Math.hypot((x - BP[0]) / 1.15, (z - BP[1]) / .75), d: .8 + i * .005 + R() * .01, tone: R(), r: 1.45 + (i % 3) * .5 + R() * .2 }));
{ // they draw in round him in a crescent that leaves the side toward the viewer open, each to the nearest place on it
  const key = (o) => ((Math.PI * 1.17 - o.a0) % TAU + TAU) % TAU, byA = [...PRIS].sort((p, q) => key(p) - key(q)), n = byA.length;
  byA.forEach((o, k) => { const a = Math.PI * (1.17 - 1.34 * k / (n - 1)); o.at = a; });
}
const DOORB = [PX1, 3.6, 4.7, 2.2]; // x, z0, z1, height
const STONE = Array.from({ length: 220 }, () => [R(), R(), R(), R()]);

S.dimashq = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const F = S.siraj && S.siraj.F, K = S.majlis && S.majlis.K; if (!F || !K || !window.Holy) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round'; g.filter = 'none';
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    const mixB = smooth(seg(p, .775, .81));
    if (mixB < 1) drawA(g, W, Hh, p, t, st, F, K, wide);
    if (mixB > 0) {
      if (mixB < 1) {
        if (!st.off || st.off.width !== cv.width || st.off.height !== cv.height) { st.off = F.mk(cv.width, cv.height); st.og = st.off.getContext('2d'); }
        const o = st.og; o.setTransform(d, 0, 0, d, 0, 0); o.globalAlpha = 1; o.globalCompositeOperation = 'source-over'; o.lineCap = 'round'; o.lineJoin = 'round'; o.filter = 'none';
        drawB(o, W, Hh, p, t, st, F, K, wide);
        g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(4,4,8,${(.85 * Math.sin(Math.PI * mixB)).toFixed(3)})`; g.fillRect(0, 0, cv.width, cv.height);
        g.globalAlpha = mixB; g.drawImage(st.off, 0, 0); g.globalAlpha = 1; g.setTransform(d, 0, 0, d, 0, 0);
      } else drawB(g, W, Hh, p, t, st, F, K, wide);
    }
  },
};

function drawA(g, W, Hh, p, t, st, F, K, wide) {
  const { glow } = F, { poly, hull, seated, say, css, lerp3 } = K;
  // ----- where he is: in the doorway, then down the hall toward the seat, the salam, seated, then standing -----
  const walk = seg(p, .15, .205), bz = mix(ZD - .3, BW[1], smooth(walk)), sitK = smooth(seg(p, .245, .27)), rise = smooth(seg(p, .58, .62));
  const seatedNow = sitK > .5 && rise < .5;
  // ----- camera: behind Hisham's seat, looking down the hall; at his words it goes past the seat toward him -----
  const close = ease.io(seg(p, .6, .76)), drift = smooth(seg(p, -.05, .6));
  const Fo = wide ? Math.min(Hh * 1.05, W * .7) : W * 1.15, CX = W / 2, CY = Hh * (wide ? .5 : .56);
  const EZ = mix(-2.6, -1.9, drift) + 8.2 * close, EY = mix(3.1, 2.0, close);
  const fx = wide ? .4 : mix(.63, .5, close);
  const EX = BW[0] - (fx * W - CX) * (BW[1] - EZ) / Fo;
  let PX = 0, PY = 0, PS = 0;
  const pj = (x, y, z) => { const zc = z - EZ; if (zc < .25) return false; PS = Fo / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
  const P = (x, y, z) => (pj(x, y, z) ? [PX, PY] : null);
  const z0 = EZ + .3;
  const sunUp = .75 + .25 * smooth(seg(p, .58, .7)); // the shafts brighten as he stands
  const near = (z) => z - EZ > 1.3;
  // ----- the aisles beyond the arcades, the far wall and its great door, the ceiling, the floor -----
  let q = g.createLinearGradient(0, 0, 0, Hh); q.addColorStop(0, '#0b0e12'); q.addColorStop(1, '#151a1c'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  for (const sd of [-1, 1]) {
    if (poly(g, [P(sd * AX, 0, z0), P(sd * AX, 7.2, z0), P(sd * AX, 7.2, ZD), P(sd * AX, 0, ZD)])) { g.fillStyle = sd < 0 ? '#1b2224' : '#141a1d'; g.fill(); }
    for (let i = 0; i < CZ.length - 1; i++) { const zm = (CZ[i] + CZ[i + 1]) / 2; if (zm < z0 + .5) continue; if (poly(g, [P(sd * AX, 3.2, zm - .5), P(sd * AX, 5.6, zm - .5), P(sd * AX, 5.6, zm + .5), P(sd * AX, 3.2, zm + .5)])) { g.fillStyle = sd < 0 ? 'rgba(200,214,210,.55)' : 'rgba(120,140,150,.3)'; g.fill(); } }
    if (poly(g, [P(sd * NX, 0, z0), P(sd * AX, 0, z0), P(sd * AX, 0, ZD), P(sd * NX, 0, ZD)])) { g.fillStyle = '#1a1f1f'; g.fill(); }
    if (poly(g, [P(sd * NX, 7.2, z0), P(sd * AX, 7.2, z0), P(sd * AX, 7.2, ZD), P(sd * NX, 7.2, ZD)])) { g.fillStyle = '#0c0f12'; g.fill(); }
  }
  const fw = [P(-NX, 0, ZD), P(-NX, HC, ZD), P(NX, HC, ZD), P(NX, 0, ZD)];
  const DW = 1.5, DHt = 4.6, doorPts = []; // the great door: a pointed arch, daylight beyond
  for (let k = 0; k <= 14; k++) { const u = k / 14; doorPts.push(P(-DW + 2 * DW * u, 3.4 + (DHt - 3.4) * F.archY(u), ZD)); }
  doorPts.unshift(P(-DW, 0, ZD)); doorPts.push(P(DW, 0, ZD));
  if (poly(g, fw)) {
    const ok = doorPts.filter(Boolean); g.moveTo(...ok[0]); ok.slice(1).forEach((v) => g.lineTo(...v)); g.closePath();
    q = g.createLinearGradient(0, fw[1][1], 0, fw[0][1]); q.addColorStop(0, '#16201c'); q.addColorStop(1, '#2a3530'); g.fillStyle = q; g.fill('evenodd');
    const s = PS, X = (x) => fw[0][0] + (x + NX) * s, Y = (y) => fw[0][1] - y * s; // the mosaic: gold trees and vines on green, a great arch over the door (art)
    g.save(); g.beginPath(); g.rect(X(-NX), Y(HC), 2 * NX * s, HC * s); g.clip();
    g.strokeStyle = 'rgba(214,176,92,.55)'; g.lineWidth = Math.max(1, .08 * s);
    g.beginPath(); g.moveTo(X(-2.3), Y(0)); g.lineTo(X(-2.3), Y(4.4)); g.quadraticCurveTo(X(0), Y(8.2), X(2.3), Y(4.4)); g.lineTo(X(2.3), Y(0)); g.stroke();
    g.strokeStyle = 'rgba(214,176,92,.3)'; g.lineWidth = Math.max(.6, .035 * s);
    for (const tx of [-3.4, 3.4, -1.4, 1.4]) { const base = Math.abs(tx) > 3 ? 1.2 : 7.2, hh = Math.abs(tx) > 3 ? 5 : 2.6; g.beginPath(); g.moveTo(X(tx), Y(base)); g.lineTo(X(tx), Y(base + hh)); for (let k = 1; k < 6; k++) { const y = base + hh * k / 6; g.moveTo(X(tx), Y(y)); g.quadraticCurveTo(X(tx - .45), Y(y + .1), X(tx - .62), Y(y - .25)); g.moveTo(X(tx), Y(y)); g.quadraticCurveTo(X(tx + .45), Y(y + .1), X(tx + .62), Y(y - .25)); } g.stroke(); }
    for (let k = 0; k < 110; k++) { const u = ((k * 37) % 109) / 109, v = ((k * 53) % 101) / 101, x = -NX + u * 2 * NX, y = .6 + v * (HC - 1); if (Math.abs(x) < DW + .2 && y < DHt + .3) continue; g.fillStyle = `rgba(240,206,120,${(.25 + .25 * Math.sin(t * 1.3 + k)).toFixed(3)})`; g.fillRect(X(x), Y(y), Math.max(1, .05 * s), Math.max(1, .05 * s)); }
    g.restore();
  }
  if (poly(g, doorPts)) { q = g.createLinearGradient(0, doorPts[8] ? doorPts[8][1] : 0, 0, doorPts[0] ? doorPts[0][1] : Hh); q.addColorStop(0, '#f4ecd8'); q.addColorStop(.7, '#e8d6b0'); q.addColorStop(1, '#c8b08a'); g.fillStyle = q; g.fill(); }
  if (poly(g, [P(-NX, HC, z0), P(NX, HC, z0), P(NX, HC, ZD), P(-NX, HC, ZD)])) { q = g.createLinearGradient(0, 0, 0, fw[1] ? fw[1][1] : Hh * .2); q.addColorStop(0, '#07090b'); q.addColorStop(1, '#141816'); g.fillStyle = q; g.fill(); }
  g.strokeStyle = 'rgba(190,150,80,.32)';
  for (let z = Math.ceil(z0 / 1.6) * 1.6; z < ZD; z += 1.6) { const a = P(-NX, HC, z), b = P(NX, HC, z); if (a && b) { g.lineWidth = Math.max(.6, .06 * PS); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } }
  for (const x of [-2.1, 0, 2.1]) { const a = P(x, HC, z0), b = P(x, HC, ZD); if (a && b) { g.lineWidth = 1.2; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } }
  if (poly(g, [P(-NX, 0, z0), P(NX, 0, z0), P(NX, 0, ZD), P(-NX, 0, ZD)])) { q = g.createLinearGradient(0, fw[0] ? fw[0][1] : CY, 0, Hh); q.addColorStop(0, '#3a423e'); q.addColorStop(1, '#262c2b'); g.fillStyle = q; g.fill();
    g.save(); g.clip(); g.strokeStyle = 'rgba(10,14,14,.35)'; g.lineWidth = 1;
    for (let x = -NX; x <= NX; x += 1.4) { const a = P(x, 0, z0), b = P(x, 0, ZD); if (a && b) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } }
    for (let z = Math.ceil(z0 / 1.4) * 1.4; z < ZD; z += 1.4) { const a = P(-NX, 0, z), b = P(NX, 0, z); if (a && b) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } }
    g.restore(); }
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .2; g.fillStyle = st.pat; g.fillRect(0, 0, W, Hh); g.restore();
  // the runner from the door to the seat, and the door's light spilling in along it
  if (poly(g, [P(-.9, 0, z0), P(.9, 0, z0), P(.9, 0, ZD), P(-.9, 0, ZD)])) { g.fillStyle = '#4a1c1e'; g.fill(); g.save(); g.clip(); g.strokeStyle = 'rgba(200,150,70,.45)'; g.lineWidth = Math.max(1, .04 * PS); for (const x of [-.75, .75]) { const a = P(x, 0, z0), b = P(x, 0, ZD); if (a && b) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } } g.restore(); }
  g.save(); g.globalCompositeOperation = 'lighter';
  if (poly(g, [P(-DW, 0, ZD), P(DW, 0, ZD), P(DW * 1.6, 0, ZD - 7), P(-DW * 1.6, 0, ZD - 7)])) { const a = P(0, 0, ZD), b = P(0, 0, ZD - 7); q = g.createLinearGradient(a[0], a[1], b[0], b[1]); q.addColorStop(0, 'rgba(240,226,190,.32)'); q.addColorStop(1, 'rgba(240,226,190,0)'); g.fillStyle = q; g.fill(); }
  // the sunlight on the floor from the left windows
  const wins = []; for (let i = 0; i < CZ.length - 1; i++) wins.push([CZ[i] + .7, CZ[i + 1] - .7]);
  const land = (y, z) => [-NX + y * SKX, 0, z + y * SKZ];
  for (const [za, zb] of wins) {
    if (!poly(g, [P(...land(WY0, za)), P(...land(WY0, zb)), P(...land(WY1, zb)), P(...land(WY1, za))])) continue;
    g.filter = `blur(${Math.max(1.5, .06 * PS).toFixed(1)}px)`; g.fillStyle = `rgba(255,236,196,${(.34 * sunUp).toFixed(3)})`; g.fill();
  }
  g.restore();
  // ----- the arcades: the wall on its columns, the arches open on the aisle, the clerestory windows -----
  for (const sd of [-1, 1]) {
    const x = sd * NX, wall = [P(x, 0, z0), P(x, HC, z0), P(x, HC, ZD), P(x, 0, ZD)]; if (!poly(g, wall)) continue;
    for (let i = 0; i < CZ.length - 1; i++) {
      const za = Math.max(CZ[i] + CW / 2, z0), zb = CZ[i + 1] - CW / 2; if (zb <= z0) continue;
      const pts = [P(x, 0, za), P(x, SPR, za)];
      for (let k = 1; k <= 12; k++) { const u = k / 12, z = CZ[i] + CW / 2 + (zb - CZ[i] - CW / 2) * u; if (z >= za) pts.push(P(x, SPR + (ATOP - SPR) * F.archY(u), z)); }
      pts.push(P(x, 0, zb)); const ok = pts.filter(Boolean); if (ok.length < 3) continue;
      g.moveTo(...ok[0]); ok.slice(1).forEach((v) => g.lineTo(...v)); g.closePath();
      const wz0 = Math.max(CZ[i] + .7, z0), wz1 = CZ[i + 1] - .7; if (wz1 > wz0) { const w = [P(x, WY0, wz0), P(x, WY1, wz0), P(x, WY1, wz1), P(x, WY0, wz1)]; if (w.every(Boolean)) { g.moveTo(...w[0]); g.lineTo(...w[1]); g.lineTo(...w[2]); g.lineTo(...w[3]); g.closePath(); } }
    }
    q = g.createLinearGradient(0, wall[1][1], 0, wall[0][1]); q.addColorStop(0, sd < 0 ? '#1c2421' : '#232c28'); q.addColorStop(.6, sd < 0 ? '#2c3632' : '#36423c'); q.addColorStop(1, sd < 0 ? '#3a4440' : '#46524b'); g.fillStyle = q; g.fill('evenodd');
    for (let i = 0; i < CZ.length - 1; i++) { const wz0 = Math.max(CZ[i] + .7, z0), wz1 = CZ[i + 1] - .7; if (wz1 <= wz0) continue; if (poly(g, [P(x, WY0, wz0), P(x, WY1, wz0), P(x, WY1, wz1), P(x, WY0, wz1)])) { g.fillStyle = sd < 0 ? `rgba(255,246,222,${(.9 * sunUp).toFixed(3)})` : 'rgba(150,170,180,.5)'; g.fill(); } }
    g.strokeStyle = 'rgba(200,160,80,.35)'; g.lineWidth = Math.max(.8, .05 * PS);
    for (const y of [ATOP + .35, HC - .3]) { const a = P(x, y, z0), b = P(x, y, ZD); if (a && b) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } }
  }
  // ----- the hall's people, far to near -----
  const L2 = [];
  pj(BW[0], 0, bz); const bxS = PX;
  const wave = seg(p, .205, .25); // «فعمّهم جميعاً بالسلام»: a light runs out from him to every one of them
  const hishAngry = bell(p, .29, .42), turnH = bell(p, -.05, .145);
  const turnFor = (i) => { const k = ORDER.indexOf(i), a = .445 + k * (.105 / COURT.length); return bell(p, a, a + .032); };
  for (const sd of [-1, 1]) for (const z of CZ) L2.push([z, () => { // columns (lit from the left), gilded capitals, their sheen on the floor
    if (z - EZ < (sd > 0 ? 8.5 : 5.2)) return; const a = P(sd * NX, 0, z), top = P(sd * NX, SPR - .45, z); if (!a || !top) return; const w = CW * PS;
    q = g.createLinearGradient(a[0] - w / 2, 0, a[0] + w / 2, 0); q.addColorStop(0, '#c9c8ba'); q.addColorStop(.35, '#a3a598'); q.addColorStop(.8, '#4a504a'); q.addColorStop(1, '#2c322f');
    g.fillStyle = q; g.fillRect(a[0] - w / 2, top[1], w, a[1] - top[1]);
    g.fillStyle = '#b08a3e'; g.fillRect(a[0] - w * .75, top[1] - .5 * PS, w * 1.5, .5 * PS); g.fillStyle = '#e0bc6a'; g.fillRect(a[0] - w * .75, top[1] - .5 * PS, w * .5, .5 * PS);
    g.fillStyle = '#5e645d'; g.fillRect(a[0] - w * .7, a[1] - .3 * PS, w * 1.4, .3 * PS);
    q = g.createLinearGradient(0, a[1], 0, a[1] + 1.4 * PS); q.addColorStop(0, 'rgba(170,175,160,.18)'); q.addColorStop(1, 'rgba(170,175,160,0)'); g.fillStyle = q; g.fillRect(a[0] - w / 2, a[1], w, 1.4 * PS);
  }]);
  COURT.forEach((c, i) => L2.push([c.z, () => {
    if (c.z - EZ < 2.6 || !pj(c.x, 0, c.z)) return; const h = PS * 1.75;
    g.fillStyle = '#4a2a20'; g.beginPath(); g.ellipse(PX, PY, .45 * PS, .1 * PS, 0, 0, TAU); g.fill(); // his cushion
    const reb = turnFor(i), dist = Math.hypot(c.x, c.z - BW[1]), w = wave > 0 && wave < 1 ? Math.max(0, 1 - Math.abs(wave * 16 - dist) / 2.5) : 0;
    const lean = .1 + .85 * reb + .2 * hishAngry + .25 * turnH, dir = c.dir;
    const col = css(lerp3([24, 26, 28], [58, 54, 48], c.tone * .5)), rim = reb > .05 ? `rgba(255,150,110,${(.25 + .7 * reb).toFixed(3)})` : `rgba(${w > 0 ? '255,214,150' : '170,190,200'},${(.18 + .7 * w).toFixed(3)})`;
    seated(F, g, PX, PY, h, dir, { lean, arm: reb, tc: c.tc ? 'rgb(150,140,124)' : 'rgb(40,36,34)' }, col, rim, -.012 * dir);
  }]));
  GUARD.forEach(([x, z, dir]) => L2.push([z, () => {
    if (!near(z) || !pj(x, 0, z)) return; const h = PS * 1.8, sx = PX + .3 * h * dir;
    F.man(g, PX, PY, h, dir, { pose: 0 }, '#15181a', 'rgba(170,190,200,.3)');
    g.strokeStyle = '#2a2420'; g.lineWidth = Math.max(1, .035 * PS); g.beginPath(); g.moveTo(sx, PY); g.lineTo(sx, PY - 2.3 * PS); g.stroke();
    g.fillStyle = '#9aa0a0'; g.beginPath(); g.moveTo(sx, PY - 2.55 * PS); g.lineTo(sx - .06 * PS, PY - 2.3 * PS); g.lineTo(sx + .06 * PS, PY - 2.3 * PS); g.fill();
  }]));
  // al-Baqir: in the doorway, down the hall, his hand up at the salam, seated, then standing to speak
  let bHead = null;
  L2.push([bz, () => {
    if (!pj(BW[0], 0, bz)) return; const h = PS * 1.8, sal = smooth(seg(p, .205, .22)) * (1 - smooth(seg(p, .235, .25)));
    g.fillStyle = 'rgba(6,8,10,.4)'; g.beginPath(); g.ellipse(PX, PY, .5 * PS, .09 * PS, 0, 0, TAU); g.fill();
    const amb = .52 + .25 * close;
    if (seatedNow) { Holy.draw(g, { who: 'baqir', pose: 'sit', x: PX, y: PY, h, t, amb, arms: [[.16, -.2]] }); if (rise > 0) { g.globalAlpha = rise * 2; Holy.draw(g, { who: 'baqir', pose: 'stand', x: PX, y: PY, h, t, amb }); g.globalAlpha = 1; } }
    else {
      const moving = walk > 0 && walk < 1, speak = Math.max(bell(p, .62, .7), bell(p, .69, .77));
      const arms = sal > 0 ? [[mix(.18, .3, sal), mix(-.45, -.95, sal)]] : speak > 0 ? [[mix(.18, .3, speak), mix(-.45, -.7, speak)]] : undefined;
      if (sitK > 0 && sitK <= .5) { g.globalAlpha = sitK * 2; Holy.draw(g, { who: 'baqir', pose: 'sit', x: PX, y: PY, h, t, amb }); g.globalAlpha = 1 - sitK * 2; }
      else if (rise > .5 && rise < 1) { g.globalAlpha = (1 - rise) * 2; Holy.draw(g, { who: 'baqir', pose: 'sit', x: PX, y: PY, h, t, amb }); g.globalAlpha = 1; }
      Holy.draw(g, { who: 'baqir', pose: moving ? 'walk' : 'stand', x: PX, y: PY, h, t, phase: (bz / 1.1) % 1, amb, arms });
      g.globalAlpha = 1;
    }
    bHead = Holy.head({ who: 'baqir', pose: seatedNow ? 'sit' : 'stand', x: PX, y: PY, h }); bHead.s = PS;
  }]);
  // the dais under the camera, and Hisham on his seat seen from behind: the high back of the seat, his tall cap over it;
  // he leans out from it and puts his hand out while he rebukes
  L2.push([HS[2] + .6, () => {
    if (poly(g, [P(-3.4, DAIS.h, z0), P(3.4, DAIS.h, z0), P(3.4, DAIS.h, DAIS.z1), P(-3.4, DAIS.h, DAIS.z1)])) { g.fillStyle = '#4e5650'; g.fill(); }
    for (let k = 1; k <= 3; k++) { const y = DAIS.h * (1 - k / 3), z = DAIS.z1 + k * .35; if (poly(g, [P(-3.4 - k * .1, y, z - .35), P(3.4 + k * .1, y, z - .35), P(3.4 + k * .1, y, z), P(-3.4 - k * .1, y, z)])) { g.fillStyle = ['#5a625c', '#535b55', '#4c544e'][k - 1]; g.fill(); } }
    const e = P(-3.4, DAIS.h, DAIS.z1), f = P(3.4, DAIS.h, DAIS.z1); if (e && f) { g.strokeStyle = 'rgba(214,176,92,.5)'; g.lineWidth = Math.max(1, .04 * PS); g.beginPath(); g.moveTo(...e); g.lineTo(...f); g.stroke(); }
  }]);
  L2.push([HS[2], () => {
    if (!near(HS[2]) || !pj(HS[0], HS[1], HS[2])) return; const s = PS, x = PX, y = PY, lean = .5 * hishAngry + .15 * turnH;
    const X = (u, v) => x + (u + lean * .3 * Math.max(0, v - .3)) * s, Y = (v) => y - v * s;
    const body = [[-.46, 0], [-.5, .38], [-.44, .6], [-.27, .71], [-.09, .75], [.09, .75], [.27, .71], [.44, .6], [.5, .38], [.46, 0]];
    const hu = lean * .3 * .6, hv = .9;
    const shape = new Path2D(); F.blob(shape, body.map(([u, v]) => [X(u, v), Y(v)]));
    shape.moveTo(X(hu + .12, hv), Y(hv)); shape.arc(X(hu, hv), Y(hv), .12 * s, 0, TAU);
    const cap = new Path2D(); cap.moveTo(X(hu - .13, .9), Y(.9)); cap.quadraticCurveTo(X(hu - .12, 1.2), Y(1.2), X(hu - .05, 1.36), Y(1.36)); cap.quadraticCurveTo(X(hu, 1.4), Y(1.4), X(hu + .05, 1.36), Y(1.36)); cap.quadraticCurveTo(X(hu + .12, 1.2), Y(1.2), X(hu + .13, .9), Y(.9)); cap.closePath(); // the tall cap (qalansuwa)
    const arm = new Path2D(); if (hishAngry > 0) F.limb(arm, [[X(.42, .6), Y(.6)], [X(mix(.55, .8, hishAngry), .5), Y(.5)], [X(mix(.6, 1.2, hishAngry), mix(.35, .58, hishAngry)), Y(mix(.35, .58, hishAngry))]], [.09 * s, .08 * s, .06 * s]);
    g.strokeStyle = 'rgba(255,214,150,.5)'; g.lineWidth = Math.max(1.5, .025 * s); g.stroke(shape); g.stroke(cap); if (hishAngry > 0) g.stroke(arm); // the light of the hall along his edges
    g.fillStyle = '#0d0c0e'; g.fill(shape); g.fill(cap); if (hishAngry > 0) g.fill(arm);
    g.fillStyle = '#6e6454'; g.beginPath(); g.ellipse(X(hu, .97), Y(.97), .16 * s, .06 * s, 0, 0, TAU); g.fill(); // the turban wound round the cap
    g.fillStyle = 'rgba(200,160,80,.5)'; g.fillRect(X(hu - .1, 1.12), Y(1.12), .2 * s, .025 * s);
    // the seat's low back, gilt, in front of him
    const b0 = P(-.78, DAIS.h, HS[2] - .35), b1 = P(.78, DAIS.h + .62, HS[2] - .35); if (!b0 || !b1) return;
    const sb = new Path2D(), r = .12 * PS; sb.moveTo(b0[0], b0[1]); sb.lineTo(b0[0], b1[1] + r); sb.quadraticCurveTo(b0[0], b1[1], b0[0] + r, b1[1]); sb.lineTo(b1[0] - r, b1[1]); sb.quadraticCurveTo(b1[0], b1[1], b1[0], b1[1] + r); sb.lineTo(b1[0], b0[1]); sb.closePath();
    q = g.createLinearGradient(0, b1[1], 0, b0[1]); q.addColorStop(0, '#3a2414'); q.addColorStop(1, '#1e130b'); g.fillStyle = q; g.fill(sb);
    g.strokeStyle = 'rgba(230,190,100,.85)'; g.lineWidth = Math.max(1.5, .05 * PS); g.stroke(sb);
    g.strokeStyle = 'rgba(230,190,100,.35)'; g.lineWidth = Math.max(1, .02 * PS); const m = (b0[0] + b1[0]) / 2, my = (b0[1] + b1[1]) / 2, dw = (b1[0] - b0[0]) * .3, dh = (b0[1] - b1[1]) * .3;
    for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(m + k * dw * 1.1 - dw * .4, my); g.lineTo(m + k * dw * 1.1, my - dh); g.lineTo(m + k * dw * 1.1 + dw * .4, my); g.lineTo(m + k * dw * 1.1, my + dh); g.closePath(); g.stroke(); }
  }]);
  L2.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
  // ----- the light: the lamps on their rings, the shafts from the windows, the haze and the dust -----
  g.globalCompositeOperation = 'lighter';
  const fl2 = (i) => .85 + .15 * Math.sin(t * 2.1 + i * 1.9) * Math.sin(t * 3.3 + i);
  LAMPZ.forEach((z, i) => {
    if (!near(z) || !pj(0, 5.3, z)) return; const s = PS, x = PX, y = PY, top = P(0, HC, z);
    g.strokeStyle = 'rgba(150,120,70,.4)'; g.lineWidth = Math.max(.6, .02 * s); if (top) { g.beginPath(); g.moveTo(x, top[1]); g.lineTo(x, y - .1 * s); g.stroke(); }
    g.strokeStyle = 'rgba(200,160,90,.6)'; g.lineWidth = Math.max(.8, .04 * s); g.beginPath(); g.ellipse(x, y, .7 * s, .12 * s, 0, 0, TAU); g.stroke();
    for (let k = 0; k < 10; k++) { const a = k / 10 * TAU, lx = x + Math.cos(a) * .7 * s, ly = y + Math.sin(a) * .12 * s; glow(g, lx, ly - .08 * s, .35 * s, '255,190,110', .7 * fl2(i + k)); g.fillStyle = '#ffe4b0'; g.fillRect(lx - .02 * s, ly - .1 * s, .04 * s, .06 * s); }
    glow(g, x, y, 3.2 * s, '255,170,90', .18 * fl2(i));
    if (pj(0, 0, z)) { g.save(); g.translate(PX, PY); g.scale(1, .2); glow(g, 0, 0, 3 * PS, '255,170,90', .2 * fl2(i)); g.restore(); }
  });
  for (const [za, zb] of wins) {
    const H = hull([P(-NX, WY0, za), P(-NX, WY1, za), P(-NX, WY0, zb), P(-NX, WY1, zb), P(...land(WY0, za)), P(...land(WY0, zb)), P(...land(WY1, za)), P(...land(WY1, zb))]);
    if (!poly(g, H)) continue; const a = P(-NX, WY1, (za + zb) / 2), b = P(...land(WY0, (za + zb) / 2)); if (!a || !b) continue;
    q = g.createLinearGradient(a[0], a[1], b[0], b[1]); q.addColorStop(0, `rgba(240,236,220,${(.16 * sunUp).toFixed(3)})`); q.addColorStop(1, `rgba(240,236,220,${(.035 * sunUp).toFixed(3)})`); g.fillStyle = q; g.fill();
  }
  if (pj(0, 2.2, ZD)) glow(g, PX, PY, 5 * PS, '240,226,190', .3);
  for (const [x, y, z, r, ph] of HAZE) { if (!near(z) || !pj(x + Math.sin(t * .1 + ph) * .4, y, z)) continue; glow(g, PX, PY, r * PS, '150,170,170', .05); }
  for (const [u, v, w, ph, sp] of MOTES) {
    const k = (u * 8) | 0, wi = wins[k]; if (!wi) continue; const f = (v + t * .008 * sp) % 1, y = mix(WY1, 0, f) * (.3 + .7 * w), z = mix(wi[0], wi[1], (u * 8) % 1) + (WY1 - y) * SKZ, x = -NX + (WY1 - y) * SKX * (.9 + .2 * w);
    if (!near(z) || !pj(x, y, z)) continue; glow(g, PX, PY, Math.max(1.2, .02 * PS), '240,236,220', .5 * sunUp * Math.sin(Math.PI * f));
  }
  if (wave > 0 && wave < 1 && pj(BW[0], .05, BW[1])) { const r = wave * 16; g.save(); g.translate(PX, PY); g.scale(1, Math.max(.12, (EY - .05) / (BW[1] - EZ))); g.strokeStyle = `rgba(255,214,150,${(.4 * (1 - wave)).toFixed(3)})`; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, r * PS, 0, TAU); g.stroke(); g.restore(); }
  if (bHead) { const k = smooth(seg(p, .6, .7)) * (1 - smooth(seg(p, .76, .79))); glow(g, bHead.x, bHead.y, 2.4 * bHead.s, '255,214,150', .1 + .3 * k); if (k > 0) { q = g.createLinearGradient(0, 0, 0, bHead.y); q.addColorStop(0, `rgba(255,232,190,${(.1 * k).toFixed(3)})`); q.addColorStop(1, 'rgba(255,232,190,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(bHead.x - .3 * bHead.s, 0); g.lineTo(bHead.x + .5 * bHead.s, 0); g.lineTo(bHead.x + 1.3 * bHead.s, bHead.y + 1.5 * bHead.s); g.lineTo(bHead.x - 1 * bHead.s, bHead.y + 1.5 * bHead.s); g.closePath(); g.fill(); } }
  g.globalCompositeOperation = 'source-over';
  const fs = Math.max(15, Math.min(26, wide ? Hh * .03 : W * .05));
  if (bHead) say(g, 'السلام عليكم', bHead.x, bHead.y - bHead.s * .6 - fs, fs * 1.1, bell(p, .205, .26));
  q = g.createRadialGradient(W * (wide ? .4 : .5), Hh * .55, Math.min(W, Hh) * .3, W * (wide ? .4 : .5), Hh * .55, Math.hypot(W, Hh) * .68);
  q.addColorStop(0, 'rgba(4,6,8,0)'); q.addColorStop(1, 'rgba(4,6,8,.62)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
}

function drawB(g, W, Hh, p, t, st, F, K, wide) {
  const { glow } = F, { poly, hull, seated, css, lerp3 } = K;
  const Fo = wide ? Math.min(Hh * 1.1, W * .74) : W * 1.2, CX = W / 2, CY = Hh * (wide ? .5 : .6);
  const push = smooth(seg(p, .78, 1.02)), EZ = mix(-3.4, -2.2, push), EY = 1.35;
  const EX = BP[0] - ((wide ? .36 : mix(.5, .36, smooth(seg(p, .9, .93)))) * W - CX) * (BP[1] - EZ) / Fo; // phones: aside at the end, so the door shows
  let PX = 0, PY = 0, PS = 0;
  const pj = (x, y, z) => { const zc = z - EZ; if (zc < .25) return false; PS = Fo / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
  const P = (x, y, z) => (pj(x, y, z) ? [PX, PY] : null);
  const z0 = EZ + .3;
  const vy = (x) => PSP + (PCR - PSP) * Math.sqrt(Math.max(0, 1 - (x / PX1) ** 2)); // the vault's height across the cell
  let q = g.createLinearGradient(0, 0, 0, Hh); q.addColorStop(0, '#05060a'); q.addColorStop(1, '#0c0e14'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  // the far wall under the vault, the window and its grate
  const fw = []; for (let k = 0; k <= 16; k++) { const x = mix(PX0, PX1, k / 16); fw.push(P(x, vy(x), PZ)); } fw.push(P(PX1, 0, PZ), P(PX0, 0, PZ));
  if (poly(g, fw)) { q = g.createRadialGradient(...(P(0, 1.6, PZ) || [CX, CY]), 0, ...(P(0, 1.6, PZ) || [CX, CY]), 5 * PS); q.addColorStop(0, '#2a2a30'); q.addColorStop(1, '#141519'); g.fillStyle = q; g.fill(); }
  const gw = [P(GW[0], GW[2], PZ), P(GW[0], GW[3], PZ), P(GW[1], GW[3], PZ), P(GW[1], GW[2], PZ)];
  if (poly(g, gw)) { g.fillStyle = '#f2ead6'; g.fill(); g.strokeStyle = '#141216'; g.lineWidth = Math.max(1.2, .05 * PS); for (let k = 1; k < 5; k++) { const a = P(mix(GW[0], GW[1], k / 5), GW[2], PZ), b = P(mix(GW[0], GW[1], k / 5), GW[3], PZ); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } const a = P(GW[0], (GW[2] + GW[3]) / 2, PZ), b = P(GW[1], (GW[2] + GW[3]) / 2, PZ); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
  // the vault and the side walls: stone courses
  for (const sd of [-1, 1]) {
    const x = sd * PX1; if (poly(g, [P(x, 0, z0), P(x, PSP, z0), P(x, PSP, PZ), P(x, 0, PZ)])) { g.fillStyle = sd < 0 ? '#16171c' : '#121318'; g.fill(); }
  }
  for (let k = 0; k < 16; k++) { const xa = mix(PX0, PX1, k / 16), xb = mix(PX0, PX1, (k + 1) / 16); if (poly(g, [P(xa, vy(xa), z0), P(xb, vy(xb), z0), P(xb, vy(xb), PZ), P(xa, vy(xa), PZ)])) { const c = 14 + 10 * (1 - Math.abs(k - 7.5) / 8); g.fillStyle = `rgb(${c},${c + 1},${c + 5})`; g.fill(); } }
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1;
  for (let z = Math.ceil(z0 / .9) * .9; z < PZ; z += .9) { g.beginPath(); for (let k = 0; k <= 16; k++) { const x = mix(PX0, PX1, k / 16), a = P(x, k === 0 || k === 16 ? 0 : vy(x), z); if (!a) continue; k ? g.lineTo(...a) : g.moveTo(...a); } g.stroke(); }
  for (const sd of [-1, 1]) for (let y = .5; y < PSP; y += .5) { const a = P(sd * PX1, y, z0), b = P(sd * PX1, y, PZ); if (a && b) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } }
  // the floor
  if (poly(g, [P(PX0, 0, z0), P(PX1, 0, z0), P(PX1, 0, PZ), P(PX0, 0, PZ)])) { q = g.createLinearGradient(0, CY, 0, Hh); q.addColorStop(0, '#16161a'); q.addColorStop(1, '#202024'); g.fillStyle = q; g.fill(); }
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .3; g.fillStyle = st.pat; g.fillRect(0, 0, W, Hh); g.restore();
  for (const [u, v, a, b] of STONE) { const x = mix(PX0, PX1, u), z = z0 + v * (PZ - z0); if (!pj(x, 0, z)) continue; g.fillStyle = b < .5 ? 'rgba(0,0,0,.3)' : 'rgba(120,124,140,.08)'; g.fillRect(PX, PY, Math.min(14, PS * (.1 + a * .2)), Math.max(.6, PS * .02)); }
  // the door in the right wall: its lamp-lit gap when the jailer comes
  const jOpen = smooth(seg(p, .905, .925)) * (1 - smooth(seg(p, .985, 1.02))), jGo = seg(p, .955, 1.0);
  { const [x, za, zb, h] = DOORB, dp = [P(x, 0, za), P(x, h, za), P(x, h, zb), P(x, 0, zb)]; if (poly(g, dp)) { g.fillStyle = '#0b0a0c'; g.fill(); g.strokeStyle = 'rgba(60,60,70,.6)'; g.lineWidth = Math.max(1, .05 * PS); g.stroke(); }
    if (jOpen > 0 && poly(g, [P(x, 0, za), P(x, h, za), P(x, h, mix(za, zb, jOpen)), P(x, 0, mix(za, zb, jOpen))])) { q = g.createLinearGradient(0, 0, W, 0); q.addColorStop(0, `rgba(120,70,30,${(.85 * jOpen).toFixed(3)})`); q.addColorStop(1, `rgba(60,34,16,${(.85 * jOpen).toFixed(3)})`); g.fillStyle = q; g.fill(); } }
  // the light: the patch on the floor where he sits
  const land = (x, y) => [x, 0, PZ - y * PKZ];
  const patch = [P(...land(GW[0], GW[2])), P(...land(GW[1], GW[2])), P(...land(GW[1] + .05, GW[3])), P(...land(GW[0] - .05, GW[3]))];
  if (poly(g, patch)) { g.save(); g.filter = `blur(${Math.max(2, .08 * PS).toFixed(1)}px)`; g.fillStyle = 'rgba(232,222,196,.75)'; g.fill(); g.restore(); }
  g.globalCompositeOperation = 'lighter';
  if (pj(BP[0], 0, BP[1])) { g.save(); g.translate(PX, PY); g.scale(1, .3); glow(g, 0, 0, 4 * PS, '220,200,170', .25); g.restore(); }
  g.globalCompositeOperation = 'source-over';
  // ----- the prisoners draw in round him; the jailer -----
  const L2 = [], draw = smooth(seg(p, .82, .9)), turnIn = smooth(seg(p, .81, .86));
  pj(BP[0], 0, BP[1]); const bxS = PX;
  PRIS.forEach((o) => {
    const k = smooth(seg(p, o.d, o.d + .065)), f0 = (o.a0 + Math.PI * 2.5) % TAU, f1 = (o.at + Math.PI * 2.5) % TAU, th = mix(f0, f1, k) - Math.PI / 2, rr = mix(o.r0, o.r, k); // round him, never across his front
    const x = BP[0] + Math.cos(th) * rr * 1.15, z = BP[1] + Math.sin(th) * rr * .75;
    L2.push([z, () => {
      if (!pj(x, 0, z)) return; const h = PS * 1.75, dir = Math.sign(bxS - PX) || 1, near = Math.max(0, 1 - Math.hypot(x - BP[0], z - BP[1]) / 3.2);
      const col = css(lerp3([16, 16, 20], [62, 58, 56], near * .7 + o.tone * .15));
      K.seated(F, g, PX, PY, h, dir, { lean: .15 + .55 * turnIn * (.5 + .5 * k), bow: 1 - turnIn * .9 }, col, `rgba(220,206,180,${(.08 + .5 * near * draw).toFixed(3)})`, -.012 * dir);
    }]);
  });
  let bHead = null;
  L2.push([BP[1], () => {
    if (!pj(BP[0], 0, BP[1])) return; const h = PS * 1.8, speak = Math.max(bell(p, .8, .88), .7 * bell(p, .86, .94));
    Holy.draw(g, { who: 'baqir', pose: 'sit', x: PX, y: PY, h, t, amb: .55, arms: [[mix(.16, .26, speak), mix(-.2, -.46, speak)]] });
    bHead = Holy.head({ who: 'baqir', pose: 'sit', x: PX, y: PY, h }); bHead.s = PS;
  }]);
  if (jOpen > 0) {
    const [dx, za, zb] = DOORB, jz = (za + zb) / 2, jx = dx - .45 + jGo * .7, gone = jGo;
    L2.push([jz, () => {
      if (!pj(jx, 0, jz)) return; const h = PS * 1.78; g.globalAlpha = jOpen * (1 - smooth(seg(gone, .4, .9)));
      const lp = F.man(g, PX, PY, h, gone > .05 ? 1 : -1, { pose: gone > .05 ? 1 : 0, ph: gone * 8, lamp: true }, '#0e0d10', 'rgba(255,180,100,.45)');
      if (lp) { g.globalCompositeOperation = 'lighter'; glow(g, lp[0], lp[1], 1.4 * PS, '255,170,90', .7); glow(g, lp[0], lp[1], 3.5 * PS, '255,150,70', .15); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#ffe2a6'; g.fillRect(lp[0] - .03 * PS, lp[1] - .05 * PS, .06 * PS, .06 * PS); }
      g.globalAlpha = 1;
    }]);
  }
  L2.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
  // the shaft from the window, the dust in it; his light, and theirs as they come in
  g.globalCompositeOperation = 'lighter';
  { const H = hull([...gw, ...patch]); if (poly(g, H)) { const a = P(0, GW[3], PZ), b = P(...land(0, GW[2])); q = g.createLinearGradient(a[0], a[1], b[0], b[1]); q.addColorStop(0, 'rgba(230,224,206,.2)'); q.addColorStop(1, 'rgba(230,224,206,.05)'); g.fillStyle = q; g.fill(); } }
  for (let i = 0; i < 50; i++) { const u = (i * .618) % 1, f = (i * .37 + t * .015) % 1, gy = mix(GW[2], GW[3], (i * .29) % 1), sd = f * gy; if (!pj(mix(GW[0], GW[1], u), gy - sd, PZ - sd * PKZ)) continue; glow(g, PX, PY, Math.max(1.2, .02 * PS), '230,226,210', .45 * Math.sin(Math.PI * f)); }
  if (bHead) { glow(g, bHead.x, bHead.y, 2.4 * bHead.s, '255,214,150', .25 + .25 * draw); if (draw > 0 && pj(BP[0], 0, BP[1])) { g.save(); g.translate(PX, PY); g.scale(1, .32); glow(g, 0, 0, 3.4 * PS * (.6 + .4 * draw), '255,190,120', .3 * draw); g.restore(); } }
  g.globalCompositeOperation = 'source-over';
  q = g.createRadialGradient(W * (wide ? .36 : .5), Hh * .6, Math.min(W, Hh) * .25, W * (wide ? .36 : .5), Hh * .6, Math.hypot(W, Hh) * .62);
  q.addColorStop(0, 'rgba(2,3,6,0)'); q.addColorStop(1, 'rgba(2,3,6,.7)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
}
})();
