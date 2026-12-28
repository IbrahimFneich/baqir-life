(() => {
// مدين (al-Kafi 1:471–472, Abu Bakr al-Hadrami). A pinhole camera in metres over a heightfield (x east, y up, z north),
// the land painted as depth bands by terrainRaster (core.js); the camera may turn (yaw) and look down by a shifted lens.
// The post road runs west across the Hisma, its sandstone mesas far off on both sides. He rides with his companions,
// three days and nights with no market opened to them (the sun crosses three times); Madyan stands at the road's end, a
// walled town with its gate in the east wall and a mountain at its back. The gate shuts before them. At dusk he climbs
// the mountain by its east flank and calls over the town; an old man of the town speaks; the gate opens and the market
// is carried out to his companions with lamps. al-Baqir only by Holy.draw (who 'baqir'); everyone else is faceless.
//   -.05–.41 the road, three days (the counter ١ ٢ ٣)     .36–.42 Madyan, the gate shuts     .42–.5 dusk, the town wide
//   .52–.64 the climb     .64–.8 the call: rings over the town, the verse in the sky     .8–.87 back to the gate
//   .82–.92 the old man on the wall     .86– the gate opens     .88– the market carried out with lamps
// Invented: the town's measures, towers and houses, its palms, the mountain's shape, the path, the hour (dusk into night),
// 3 companions, the old man on the wall with a lamp, 8 bearers, the mesas, the moon.
const R = rng(1471);
const ROADZ = 150, GX = -868, GZ = 150, C = [-856, 152];
const TOWN = { x0: -940, x1: GX, z0: 128, z1: 176, h: 7 };
const MAS = { cx: -895, cz: 230, rx: 72, rz: 52, H: 52 };
const PATH = [[-859, 156], [-851, 168], [-854, 186], [-866, 203], [-880, 216], [-890, 224], [-895, 229]];
const ROAD = [[70, ROADZ - 1], [-830, ROADZ - 1], [-852, 152]];
const ROADL = 900 + Math.hypot(22, 3);
const MESAS = Array.from({ length: 34 }, (_, i) => { const north = i % 2 === 0; return [-3200 + R() * 5200, north ? 1300 + R() * 2600 : -1000 - R() * 2600, 45 + R() * 110, 180 + R() * 380, R()]; });
const BUTTES = Array.from({ length: 70 }, () => { const n = R() < .6; return [-1100 + R() * 1250, n ? ROADZ + 70 + R() * 380 : ROADZ - 90 - R() * 380, 5 + R() * 16, 14 + R() * 30]; }).filter(([x, z]) => !(x > TOWN.x0 - 60 && x < -780 && z > 60 && z < 320));
const HOUSES = [];
for (let i = 0; i < 26; i++) for (let k = 0; k < 40; k++) {
  const w = 5 + R() * 6, d = 5 + R() * 6, x = TOWN.x0 + 3 + R() * (TOWN.x1 - TOWN.x0 - 6 - w), z = TOWN.z0 + 3 + R() * (TOWN.z1 - TOWN.z0 - 6 - d);
  if (HOUSES.every((o) => x + w < o[0] - .6 || x > o[1] + .6 || z + d < o[2] - .6 || z > o[3] + .6)) { HOUSES.push([x, x + w, z, z + d, 4 + R() * 4.5, R(), R()]); break; }
}
const PALMT = Array.from({ length: 9 }, () => [TOWN.x0 + 6 + R() * 60, TOWN.z0 + 6 + R() * 36, 10 + R() * 5, (R() * 3) | 0]);
const STARS = Array.from({ length: 260 }, () => [R(), R() ** 1.5, .35 + R() * 1, R() * TAU]);
const BEAR = Array.from({ length: 8 }, (_, i) => ({ d: i * .085 + R() * .03, o: (R() - .5) * 3, lamp: i % 2 === 0, load: i % 2 === 1 }));
// mesas and buttes bucketed in a coarse grid once, so height() tests only those near a point
const GRID = new Map(), GC = 250, gkey = (i, j) => i * 100003 + j;
[...MESAS.map(([x, z, h, r]) => [x, z, h, r, 1]), ...BUTTES.map(([x, z, h, r]) => [x, z, h, r, 0])].forEach((m) => {
  const rx = m[3] * 1.3, rz = m[4] ? m[3] * .9 : m[3] * 1.3;
  for (let i = Math.floor((m[0] - rx) / GC); i <= Math.floor((m[0] + rx) / GC); i++) for (let j = Math.floor((m[1] - rz) / GC); j <= Math.floor((m[1] + rz) / GC); j++) { const k = gkey(i, j); if (!GRID.has(k)) GRID.set(k, []); GRID.get(k).push(m); }
});
const mesaP = (r) => (r < .6 ? 1 - .04 * r : r < .66 ? mix(.976, .64, smooth((r - .6) / .06)) : r < .84 ? mix(.64, .52, (r - .66) / .18) : r < .92 ? mix(.52, .14, smooth((r - .84) / .08)) : r < 1.25 ? .14 * (1 - (r - .92) / .33) ** 1.6 : 0); // cap rock, a cliff, a ledge, a cliff, the talus
function height(x, z) {
  let h = .45 * Math.sin(x * .043 + z * .021) * Math.sin(z * .051 - x * .017) + .22 * Math.sin(x * .13 + z * .09);
  const dr = Math.abs(z - ROADZ), rise = smooth(c01((dr - 70) / 420));
  if (rise > 0) h += rise * (9 + 8 * Math.sin(x * .0063 + z * .0041 + Math.sin(z * .0027) * 2)) * Math.max(0, .55 + .45 * Math.sin(x * .0119 - z * .0083 + 1.3));
  const cell = GRID.get(gkey(Math.floor(x / GC), Math.floor(z / GC)));
  if (cell) for (const [mx, mz, mh, mr, mesa] of cell) {
    const ax = Math.abs(x - mx), az = Math.abs(z - mz); if (ax > mr * 1.26 || az > mr * (mesa ? .88 : 1.26)) continue;
    const r = mesa ? Math.hypot(ax / mr, az / (mr * .7)) : Math.hypot(ax, az) / mr;
    if (r < 1.25) h += mh * mesaP(r + (mesa ? .04 : .05) * Math.sin(Math.atan2(az, ax) * (mesa ? 7 : 5) + mx));
  }
  const r = Math.hypot((x - MAS.cx) / MAS.rx, (z - MAS.cz) / MAS.rz);
  if (r < 1) { const k = (1 - r * r) ** 1.25, hm = MAS.H * k + 3.2 * Math.sin(x * .21 + z * .13) * Math.sin(z * .17 - x * .05) * k * (1 - k) * 4 + 2.2 * Math.sin(x * .5) * k * (1 - k), st = 7.5, fl = Math.floor(hm / st) * st, fr = (hm - fl) / st; h += fl + st * smooth(c01((fr - .55) / .45)) * .85 + st * .15 * fr; } // sandstone ledges
  const tx = Math.max(0, TOWN.x0 - 4 - x, x - TOWN.x1 - 10), tz = Math.max(0, TOWN.z0 - 4 - z, z - TOWN.z1 - 4);
  return h * smooth(c01(Math.hypot(tx, tz) / 16));
}
const polyAt = (P, u) => { // a point at fraction u of the length of a polyline
  const L = []; let T = 0; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(l); T += l; }
  let s = c01(u) * T, i = 0; while (i < L.length - 1 && s > L[i]) { s -= L[i]; i++; }
  const k = L[i] ? s / L[i] : 0; return [mix(P[i][0], P[i + 1][0], k), mix(P[i][1], P[i + 1][1], k), T * c01(u)];
};
const lerpA = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
// the light: the sun's elevation through three days, then dusk into night
function lightAt(p) {
  const dayT = c01(p / .41) * 3, di = Math.min(2, Math.floor(dayT)), f = p >= .41 ? 1 : dayT - di;
  let el = Math.sin(f * Math.PI) * 1.15 - .16;
  el = mix(el, -.62, smooth(seg(p, .41, .6)));
  const az = mix(1.45, -1.45, f); // from the east (right) over the south to the west
  return { el, az, di, f };
}

S.jabal = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.siraj && S.siraj.F; if (!Fk) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    if (!st.TX) { st.NS = 58; st.NK = 96; st.TX = new Float32Array(st.NS * (st.NK + 1)); st.TY = new Float32Array(st.NS * (st.NK + 1)); st.TC = new Float32Array(st.NS * (st.NK / 2 + 1) * 3); st.palm = [0, 1].map((v) => Fk.palmSprite(v, '#1a1612')); }
    const { glow, horse, man } = Fk;
    st.head = null; st.om = null;
    // ----- the light -----
    const Lt = lightAt(p), sEl = Lt.el, sun = [Math.cos(sEl) * Math.sin(Lt.az), Math.sin(sEl), Math.cos(sEl) * Math.cos(Lt.az) * -1];
    const day = c01(sEl * 3 + .3), dusk = c01(1 - Math.abs(sEl + .05) * 3), night = c01(-sEl * 2.4 - .1);
    const sunC = lerpA([255, 150, 80], [255, 246, 228], c01(sEl * 2.2)), sunK = c01(sEl * 5 + .2);
    const amb = lerpA(lerpA([90, 80, 110], [150, 160, 190], day), [52, 58, 100], night);
    const MOON = [.55, .46, -.7], moonK = .8 * night, moonC = [150, 166, 220];
    const skT = lerpA(lerpA(lerpA([40, 52, 92], [92, 136, 186], day), [4, 5, 14], night), [74, 70, 110], dusk * .6);
    const skH = lerpA(lerpA(lerpA([90, 90, 120], [236, 222, 196], day), [18, 22, 44], night), [236, 140, 84], dusk * (1 - night));
    // ----- where everyone is -----
    const ride = c01((p + .02) / .4), [rx, rz, rs] = polyAt(ROAD, mix(ride, smooth(ride), .3)), moving = ride > 0 && ride < 1;
    const climb = smooth(seg(p, .52, .64)), [hx, hz] = climb > 0 ? polyAt(PATH, climb) : [C[0] - 2.5, C[1] + 1.5];
    const call = smooth(seg(p, .64, .7)) * (1 - smooth(seg(p, .8, .86)));
    // ----- the camera -----
    const hC = (x, z) => height(x, z);
    const follow = [rx + 5, hC(rx, rz) + 2.5, rz - 17, -.08, 1, .6];
    const KB1 = [-818, 6, 122, -.88, .88, .6], KB4 = [-814, 5, 128, -.85, .92, .62];
    const climbCam = [hx + 58, hC(hx, hz) + 3, hz - 10, -1.42, 1.45, .56];
    const KB3 = [-896.4 + mix(0, 1.5, seg(p, .64, .8)), height(PATH[6][0], PATH[6][1]) + 4.4, 245 - seg(p, .64, .8) * 3, -3.0, 1.0, .34];
    const bl = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
    let cam = follow;
    cam = bl(cam, KB1, smooth(seg(p, .41, .48)));
    cam = bl(cam, climbCam, smooth(seg(p, .5, .56)));
    cam = bl(cam, KB3, smooth(seg(p, .61, .68)));
    cam = bl(cam, KB4, smooth(seg(p, .8, .87)));
    let [EX, EY, EZ, yaw, fM, cyF] = cam;
    EY = Math.max(EY, height(EX, EZ) + 1.6);
    const Fo = (wide ? Math.min(Hh * 1.15, W * .8) : W * 1.2) * fM, CX = W / 2, CY = Hh * (wide ? cyF : Math.min(.8, cyF + .1));
    const fx = Math.sin(yaw), fz = Math.cos(yaw), rxv = Math.cos(yaw), rzv = -Math.sin(yaw);
    let PX = 0, PY = 0, PS = 0, PZ = 0;
    const pj = (x, y, z) => { const dx = x - EX, dz = z - EZ, zc = dx * fx + dz * fz; if (zc < .3) return false; PZ = zc; PS = Fo / zc; PX = CX + (dx * rxv + dz * rzv) * PS; PY = CY + (EY - y) * PS; return true; };
    const P = (x, y, z) => (pj(x, y, z) ? [PX, PY] : null);
    const dirP = (v) => { const zc = v[0] * fx + v[2] * fz; if (zc < .05) return null; return [CX + (v[0] * rxv + v[2] * rzv) / zc * Fo, CY - v[1] / zc * Fo]; };
    // ----- the sky -----
    let q = g.createLinearGradient(0, 0, 0, CY); q.addColorStop(0, rgb(skT)); q.addColorStop(.7, rgb(lerpA(skT, skH, .55))); q.addColorStop(1, rgb(skH));
    g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
    g.fillStyle = rgb(skH); g.fillRect(0, CY, W, Hh - CY);
    const starA = c01(-sEl * 3 - .2);
    if (starA > 0) for (const [sx, sy, sr, sp] of STARS) { g.fillStyle = `rgba(232,234,250,${(starA * (.3 + .6 * sr) * (.7 + .3 * Math.sin(t * 1.3 + sp)) * (1 - sy * .6)).toFixed(3)})`; g.fillRect(sx * W, sy * CY * .9, sr * 1.2, sr * 1.2); }
    const sp = sEl > -.2 ? dirP(sun) : null;
    if (sp) { g.globalCompositeOperation = 'lighter'; glow(g, sp[0], sp[1], Hh * .5, `${sunC[0] | 0},${sunC[1] | 0},${sunC[2] | 0}`, .45 * c01(sEl * 3 + .6)); glow(g, sp[0], sp[1], Hh * .06, '255,250,236', .9 * c01(sEl * 4 + .5)); g.globalCompositeOperation = 'source-over'; }
    const mp = night > 0 ? dirP(MOON) : null;
    if (mp) { const mr = Math.max(7, Hh * .016); g.globalCompositeOperation = 'lighter'; glow(g, mp[0], mp[1], mr * 8, '190,200,240', .25 * night); g.globalCompositeOperation = 'source-over'; g.save(); g.globalAlpha = night; g.translate(mp[0], mp[1]); g.rotate(.5); g.fillStyle = '#eef0f8'; g.beginPath(); g.arc(0, 0, mr, -Math.PI / 2, Math.PI / 2); g.ellipse(0, 0, mr * .45, mr, 0, Math.PI / 2, -Math.PI / 2, true); g.fill(); g.restore(); }
    // ----- the land: depth bands, far to near -----
    const NS = st.NS, NK = st.NK, NC = NK / 2 + 1, TX = st.TX, TY = st.TY, TC = st.TC;
    const hCam = height(EX, EZ), tanB = (Hh - CY) / Fo, dMin = Math.max(1.2, (EY - hCam) / Math.max(.05, tanB) * .7), dMax = 6000;
    const fogL = mix(2600, 900, night), alP = [200, 162, 120], alR = [182, 116, 84];
    for (let i = 0; i < NS; i++) {
      const dd = dMin * (dMax / dMin) ** (1 - i / (NS - 1)), fogK = 1 - Math.exp(-dd / fogL);
      for (let k = 0; k <= NK; k++) {
        const sx = -W * .06 + k * (W * 1.12 / NK), u = (sx - CX) / Fo * dd, x = EX + fx * dd + rxv * u, z = EZ + fz * dd + rzv * u, h = height(x, z), o = i * (NK + 1) + k;
        TX[o] = sx; TY[o] = Math.max(-Hh, Math.min(Hh * 3, CY + (EY - h) * Fo / dd));
        if (k % 2 === 0) {
          const e = Math.max(.5, dd * .004), gx = (height(x + e, z) - h) / e, gz = (height(x, z + e) - h) / e, nl = Math.hypot(gx, 1, gz);
          let lam = Math.max(0, (-gx * sun[0] + sun[1] - gz * sun[2]) / nl) * sunK;
          if (lam > 0 && sun[1] > .02 && dd < 2500) { for (let m = 0, L2 = 6; m < 4; m++, L2 *= 2.7) { const qh = height(x + sun[0] * L2, z + sun[2] * L2) - (h + .3 + sun[1] * L2); if (qh > 0) { lam *= 1 - c01(qh / 4); if (lam <= 0) break; } } }
          const lm = Math.max(0, (-gx * MOON[0] + MOON[1] - gz * MOON[2]) / nl) * moonK, sky = .55 + .45 / nl;
          const rock = c01((1 - 1 / nl) * 3 + (h > 25 ? .4 : 0)), trk = c01(1 - Math.abs(z - ROADZ + 1) / 2.6) * c01((x + 845) * 2), al = lerpA(lerpA(alP, alR, rock), [222, 196, 160], trk * .55).map((v) => v * (1 - rock * .12 * (1 + Math.sin(h * .55))));
          const lit = [0, 1, 2].map((j) => al[j] / 255 * (amb[j] * sky * .8 + sunC[j] * lam * 1.25 + moonC[j] * lm));
          const n = (i * NC + k / 2) * 3, fa = Math.min(.96, fogK);
          TC[n] = mix(lit[0], skH[0], fa); TC[n + 1] = mix(lit[1], skH[1], fa); TC[n + 2] = mix(lit[2], skH[2], fa);
        }
      }
    }
    terrainRaster(st, g, W, Hh, NS, NK, 2, TX, TY, TC, .1);
    // ----- what stands, far to near: the town, its palms, the riders, the companions, him, the bearers -----
    const L3 = [];
    const face = (pts, n, base, merl) => { // a lit face of a box; merl: teeth along its top
      const ok = pts.map((v) => P(...v)); if (ok.some((v) => !v)) return null;
      const l = Math.max(0, n[0] * sun[0] + n[1] * sun[1] + n[2] * sun[2]) * sunK, lm = Math.max(0, n[0] * MOON[0] + n[1] * MOON[1] + n[2] * MOON[2]) * moonK;
      const col = [0, 1, 2].map((j) => base[j] / 255 * (amb[j] * .85 + sunC[j] * l * 1.2 + moonC[j] * lm));
      const fz2 = Math.min(.9, 1 - Math.exp(-PZ / fogL)); g.fillStyle = rgb(lerpA(col, skH, fz2));
      g.beginPath(); g.moveTo(...ok[0]); ok.slice(1).forEach((v) => g.lineTo(...v)); g.closePath(); g.fill();
      if (merl) { const [A, B] = [pts[1], pts[2]], n2 = Math.max(1, Math.floor(Math.hypot(B[0] - A[0], B[2] - A[2]) / 1.3)); for (let k = 0; k < n2; k++) { const u0 = (k + .2) / n2, u1 = (k + .65) / n2, a = P(mix(A[0], B[0], u0), A[1], mix(A[2], B[2], u0)), b = P(mix(A[0], B[0], u1), A[1], mix(A[2], B[2], u1)), c = P(mix(A[0], B[0], u1), A[1] + .8, mix(A[2], B[2], u1)), e = P(mix(A[0], B[0], u0), A[1] + .8, mix(A[2], B[2], u0)); if (a && b && c && e) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...e); g.fill(); } } }
      return ok;
    };
    const box = (x0, x1, z0, z1, h, base, win, seed, mr) => {
      const B = (x, y, z) => [x, y, z];
      if (EZ < z0) { const f = face([B(x0, 0, z0), B(x0, h, z0), B(x1, h, z0), B(x1, 0, z0)], [0, 0, -1], base, mr); if (f && win) lights(f, seed); }
      if (EZ > z1) face([B(x1, 0, z1), B(x1, h, z1), B(x0, h, z1), B(x0, 0, z1)], [0, 0, 1], base, mr);
      if (EX < x0) { const f = face([B(x0, 0, z1), B(x0, h, z1), B(x0, h, z0), B(x0, 0, z0)], [-1, 0, 0], base, mr); if (f && win) lights(f, seed + .5); }
      if (EX > x1) { const f = face([B(x1, 0, z0), B(x1, h, z0), B(x1, h, z1), B(x1, 0, z1)], [1, 0, 0], base, mr); if (f && win) lights(f, seed + .25); }
      if (EY > h) face([B(x0, h, z0), B(x0, h, z1), B(x1, h, z1), B(x1, h, z0)], [0, 1, 0], base);
    };
    const winA = c01(night * 1.6 + dusk * .4);
    const lights = (f, seed) => { if (winA <= 0 || seed % 1 > .55) return; const [a, b, c, e] = f, u = .3 + (seed * 7.3) % .4; const x = mix(mix(a[0], e[0], u), mix(b[0], c[0], u), .55), y = mix(mix(a[1], e[1], u), mix(b[1], c[1], u), .55), s = Math.max(1.2, Math.hypot(e[0] - a[0], e[1] - a[1]) * .07); g.fillStyle = `rgba(255,196,120,${(winA * (.75 + .25 * Math.sin(t * 1.7 + seed * 40))).toFixed(3)})`; g.fillRect(x - s / 2, y - s * .7, s, s * 1.3); lampsS.push([x, y, s * 4, winA * .5]); };
    const lampsS = [];
    const walls = [[TOWN.x0, TOWN.x1, TOWN.z0, TOWN.z0 + 1.4], [TOWN.x0, TOWN.x1, TOWN.z1 - 1.4, TOWN.z1], [TOWN.x0, TOWN.x0 + 1.4, TOWN.z0, TOWN.z1], [TOWN.x1 - 1.4, TOWN.x1, TOWN.z0, GZ - 2.2], [TOWN.x1 - 1.4, TOWN.x1, GZ + 2.2, TOWN.z1]];
    const towers = [[TOWN.x0 - 1, TOWN.x0 + 4, TOWN.z0 - 1, TOWN.z0 + 4], [TOWN.x1 - 4, TOWN.x1 + 1, TOWN.z0 - 1, TOWN.z0 + 4], [TOWN.x0 - 1, TOWN.x0 + 4, TOWN.z1 - 4, TOWN.z1 + 1], [TOWN.x1 - 4, TOWN.x1 + 1, TOWN.z1 - 4, TOWN.z1 + 1], [TOWN.x1 - 3.4, TOWN.x1 + 1.2, GZ - 6.6, GZ - 2.2], [TOWN.x1 - 3.4, TOWN.x1 + 1.2, GZ + 2.2, GZ + 6.6]];
    const dist = (x, z) => { const dx = x - EX, dz = z - EZ; return dx * fx + dz * fz; };
    const WALLC = [196, 160, 118], HOUSEC = [210, 172, 128];
    HOUSES.forEach(([x0, x1, z0, z1, h, s1, s2]) => L3.push([dist((x0 + x1) / 2, (z0 + z1) / 2) + 3, () => box(x0, x1, z0, z1, h, lerpA(HOUSEC, [186, 150, 112], s1), true, s2)]));
    PALMT.forEach(([x, z, h, v]) => L3.push([dist(x, z), () => { if (!pj(x, 0, z)) return; const ph = h * PS; g.globalAlpha = 1 - Math.min(.7, PZ / fogL); g.drawImage(st.palm[v % 2], PX - ph * .4, PY - ph, ph * .8, ph); g.globalAlpha = 1; }]));
    walls.forEach(([x0, x1, z0, z1]) => L3.push([dist((x0 + x1) / 2, (z0 + z1) / 2) + (x1 - x0 > 5 || z1 - z0 > 5 ? 12 : 0), () => box(x0, x1, z0, z1, TOWN.h, WALLC, false, 0, true)]));
    towers.forEach(([x0, x1, z0, z1], i) => L3.push([dist((x0 + x1) / 2, (z0 + z1) / 2) - 1, () => box(x0, x1, z0, z1, 9.4, lerpA(WALLC, [180, 140, 100], .3), i > 3, i * .37, true)]));
    // the gate in the east wall: shut as they come, open at the end, lamplight within
    const shut = smooth(seg(p, .37, .42)), open = smooth(seg(p, .86, .93));
    L3.push([dist(GX, GZ) - .5, () => {
      const a = P(GX + .01, 0, GZ - 2.2), b = P(GX + .01, 0, GZ + 2.2), c = P(GX + .01, 4.6, GZ); if (!a || !b || !c) return;
      const top = P(GX + .01, 3.6, GZ - 2.2), top2 = P(GX + .01, 3.6, GZ + 2.2);
      g.beginPath(); g.moveTo(...a); g.lineTo(...top); g.quadraticCurveTo(c[0], c[1] - (top[1] - c[1]) * .3, ...top2); g.lineTo(...b); g.closePath();
      const inside = open > 0 ? `rgba(255,${(170 + 50 * open) | 0},110,${(.25 + .7 * open).toFixed(3)})` : '#120d0a';
      g.fillStyle = open > 0 ? inside : '#120d0a'; g.fill();
      const sw = (1 - shut) + open, ang = Math.min(1, sw) * 1.35;
      for (const s of [-1, 1]) {
        const hz = GZ + s * 2.2, ex = GX - Math.sin(ang) * 2.2, ez = hz - s * Math.cos(ang) * 2.2;
        const p0 = P(GX, 0, hz), p1 = P(GX, 3.6, hz), p2 = P(ex, 3.6, ez), p3 = P(ex, 0, ez); if (!p0 || !p1 || !p2 || !p3) continue;
        g.fillStyle = rgb(lerpA([112, 78, 48], [70, 54, 50], night)); g.beginPath(); g.moveTo(...p0); g.lineTo(...p1); g.lineTo(...p2); g.lineTo(...p3); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; g.stroke(); g.beginPath(); for (let k = 1; k < 4; k++) { const u = k / 4; g.moveTo(mix(p0[0], p3[0], u), mix(p0[1], p3[1], u)); g.lineTo(mix(p1[0], p2[0], u), mix(p1[1], p2[1], u)); } g.stroke(); // the planks
      }
      if (open > 0) { g.globalCompositeOperation = 'lighter'; glow(g, c[0], (a[1] + c[1]) / 2, (a[1] - c[1]) * 2.2, '255,180,100', .7 * open); g.save(); g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); g.scale(1, .25); glow(g, 0, 0, (a[1] - c[1]) * 4, '255,170,90', .5 * open); g.restore(); g.globalCompositeOperation = 'source-over'; }
    }]);
    // the riders on the post-horses: he leads, three companions behind; at the gate they wait, mounted
    const tone = (k) => { const l = c01(sunK * .9 + .1); return { horse: [rgb(lerpA([44, 30, 22], [128, 88, 56], l * (1 - k))), rgb(lerpA([20, 14, 12], [60, 40, 26], l * (1 - k)))], far: rgb(lerpA([16, 12, 12], [52, 36, 24], l)), man: [rgb(lerpA([40, 38, 46], [130, 118, 104], l * (1 - k))), rgb(lerpA([16, 15, 20], [58, 52, 46], l))], rim: sunK > .05 ? `rgba(255,232,190,${(.5 * sunK).toFixed(3)})` : (night > .3 ? 'rgba(150,170,230,.18)' : null), rx: sun[0] > 0 ? -.02 : .02, ry: -.02 }; };
    const uLead = mix(ride, smooth(ride), .3), riderPos = (i) => (i ? polyAt(ROAD, uLead - i * 4.4 / ROADL) : [rx, rz]);
    for (let i = 3; i >= 0; i--) {
      const [x, z] = riderPos(i);
      L3.push([dist(x, z), () => {
        if (!pj(x, height(x, z), z)) return; const h = PS * 1.55, ph = (rs + i * 1.7) / 1.9 * TAU;
        if (h < 1) return;
        g.fillStyle = 'rgba(30,20,14,.22)'; g.beginPath(); g.ellipse(PX, PY, .9 * PS, .14 * PS, 0, 0, TAU); g.fill();
        const mo = { gait: moving ? 1 : 0, ph, neck: moving ? .1 : .32, swish: Math.sin(t * .7 + i) * .5 };
        if (i === 0) { // his horse as the others', and on it only the rider of Holy.draw (its own small mount clipped away)
          const al = 1 - seg(p, .43, .45); if (al <= 0 || !window.Holy) return; const hH = h * 1.28; g.globalAlpha = al;
          horse(g, PX, PY, h, -1, { ...mo, rider: false }, tone(Math.min(.6, PZ / 400)));
          g.save(); g.beginPath(); g.rect(PX - .25 * hH, PY - 3 * hH, .5 * hH, 2.44 * hH); g.clip();
          Holy.draw(g, { who: 'baqir', pose: 'ride', mount: 'horse', x: PX, y: PY, h: hH, t: moving ? t : 0, amb: mix(.35, .95, c01(sunK)), flip: true });
          g.restore(); g.globalAlpha = 1; return;
        }
        horse(g, PX, PY, h, -1, mo, tone(Math.min(.6, PZ / 400)));
      }]);
    }
    // dust off the hooves, by day
    if (moving && sunK > .1) for (let k = 0; k < 14; k++) { const s = (k / 14 + t * .05) % 1, x = rx + 3 + k * 1.3 + s * 3, z = rz + Math.sin(k * 2.3) * .8, y = .3 + s * 1.6; L3.push([dist(x, z) + .5, () => { if (!pj(x, height(x, z) + y, z)) return; glow(g, PX, PY, (.8 + s * 2) * PS, `${(220 * sunK + 30) | 0},${(196 * sunK + 30) | 0},${(160 * sunK + 30) | 0}`, .14 * (1 - s) * sunK); }]); }
    // al-Baqir on foot: by the gate, then up the east flank, then on the top
    const hy = height(hx, hz), onFoot = seg(p, .43, .45);
    if (onFoot > 0 && window.Holy) L3.push([dist(hx, hz), () => {
      if (!pj(hx, hy, hz)) return; const X = PX, Y = PY, h = Math.max(PS * 1.8, 22), walking = climb > 0 && climb < 1, nxt = polyAt(PATH, Math.min(1, climb + .03));
      const goingRight = pj(nxt[0], height(nxt[0], nxt[1]), nxt[1]) ? PX > X : false;
      const tw = pj(GX - 30, 5, GZ + 2) ? Math.sign(PX - X) || -1 : -1; // toward the town
      Holy.draw(g, { who: 'baqir', pose: walking ? 'walk' : 'stand', x: X, y: Y, h, t, phase: (climb * 30) % 1, amb: mix(.3, .7, c01(sunK + dusk * .4)), glow: .9, alpha: onFoot, flip: walking ? !goingRight : tw < 0, arms: call > .05 ? [[-.32 * call, -1.02]] : undefined });
      st.head = Holy.head({ who: 'baqir', pose: 'stand', x: X, y: Y, h }); st.headS = h;
    }]);
    // the old man on the wall above the gate, with a lamp, turned to his town; then the market carried out
    const om = smooth(seg(p, .81, .85));
    if (om > 0) L3.push([dist(GX - .7, GZ - 5) - 2, () => { if (!pj(GX - .8, TOWN.h, GZ - 5)) return; g.globalAlpha = om; const lp = man(g, PX, PY, PS * 1.72, -1, { lamp: 1 }, '#151216', 'rgba(255,190,120,.4)'); g.globalAlpha = 1; if (lp) { g.globalCompositeOperation = 'lighter'; glow(g, lp[0], lp[1], Math.max(10, PS * 1.6), '255,180,100', .8 * om); g.globalCompositeOperation = 'source-over'; } st.om = [PX, PY - PS * 2.4]; }]);
    const mk = seg(p, .88, 1.04);
    if (mk > 0) BEAR.forEach((b) => { const m = c01((mk - b.d) / .45); if (m <= 0) return; const x = mix(GX - 1.5, C[0] + 4 + b.o * .4, ease.out(m)), z = mix(GZ + b.o * .3, C[1] - 3.5 + b.o, ease.out(m));
      L3.push([dist(x, z), () => { if (!pj(x, 0, z)) return; const lp = man(g, PX, PY, PS * 1.72, 1, { pose: m < 1 ? 1 : 0, ph: m * 14, lamp: b.lamp, load: b.load }, '#141116', 'rgba(255,180,110,.35)'); if (lp) { g.globalCompositeOperation = 'lighter'; glow(g, lp[0], lp[1], Math.max(8, PS * 1.3), '255,180,100', .85); glow(g, PX, PY, PS * 2.2, '255,160,90', .2); g.globalCompositeOperation = 'source-over'; } }]); });
    // stones and scrub near the camera, hashed by cell so they keep their places
    const hsh = (a, b2) => { let v = Math.imul(a, 374761393) + Math.imul(b2, 668265263) | 0; v = Math.imul(v ^ (v >>> 13), 1274126177); return ((v ^ (v >>> 16)) >>> 0) / 4294967296; };
    const tufC = rgb(lerpA(lerpA([70, 64, 40], [120, 112, 70], c01(sunK)), [30, 34, 50], night)), rockC = lerpA(lerpA([110, 84, 64], [168, 128, 94], c01(sunK)), [44, 46, 66], night);
    for (let ci = Math.floor((EX - 130) / 4); ci <= Math.ceil((EX + 130) / 4); ci++) for (let cj = Math.floor((EZ - 130) / 4); cj <= Math.ceil((EZ + 130) / 4); cj++) {
      const hv = hsh(ci, cj); if (hv > .16) continue;
      const x = ci * 4 + hsh(cj, ci) * 4, z = cj * 4 + hsh(ci + 7, cj - 3) * 4, dd = dist(x, z);
      if (dd < 1.5 || dd > 130 || Math.abs(z - ROADZ + 1) < 2.8 || (x > TOWN.x0 - 6 && x < TOWN.x1 + 8 && z > TOWN.z0 - 6 && z < TOWN.z1 + 4)) continue;
      const sz = .35 + hsh(ci * 3, cj * 5) * .9, shrub = hv < .1;
      L3.push([dd, () => {
        if (!pj(x, height(x, z), z)) return; const s2 = sz * PS; if (s2 < 1.2 || PX < -s2 || PX > W + s2) return; const fa = Math.min(.9, PZ / fogL * 1.5);
        if (shrub) { g.strokeStyle = tufC; g.globalAlpha = 1 - fa; g.lineWidth = Math.max(.6, s2 * .06); for (let k = 0; k < 7; k++) { const a = (k / 6 - .5) * 2 + Math.sin(hv * 90 + k) * .2; g.beginPath(); g.moveTo(PX, PY); g.quadraticCurveTo(PX + Math.sin(a) * s2 * .25, PY - s2 * .4, PX + Math.sin(a) * s2 * .7, PY - Math.cos(a) * s2 * .6); g.stroke(); } g.globalAlpha = 1; return; }
        g.fillStyle = rgb(lerpA(rockC, skH, fa)); g.beginPath(); g.ellipse(PX, PY - s2 * .18, s2 * .5, s2 * .26, 0, Math.PI, TAU); g.lineTo(PX + s2 * .5, PY); g.fill();
        g.fillStyle = `rgba(255,236,200,${(.25 * sunK * (1 - fa)).toFixed(3)})`; g.beginPath(); g.ellipse(PX + s2 * .08, PY - s2 * .3, s2 * .3, s2 * .1, 0, Math.PI, TAU); g.fill();
      }]);
    }
    L3.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
    // the town's name as they come to it, cut from the caption
    const na = smooth(seg(p, .33, .37)) * (1 - smooth(seg(p, .47, .5)));
    if (na > 0 && pj((TOWN.x0 + TOWN.x1) / 2, 17, (TOWN.z0 + TOWN.z1) / 2)) { const fs = Math.max(15, Math.min(26, W * .018)); g.save(); g.globalAlpha = na; g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${fs}px ${FONT.naskh}`; g.lineJoin = 'round'; g.lineWidth = fs * .3; g.strokeStyle = 'rgba(10,8,16,.7)'; g.strokeText(enTr('مَدْيَن'), PX, PY); g.fillStyle = '#f3d98f'; g.fillText(enTr('مَدْيَن'), PX, PY); g.restore(); }
    // the windows' light
    g.globalCompositeOperation = 'lighter';
    for (const [x, y, r, a] of lampsS) glow(g, x, y, r, '255,170,90', a);
    // the call: rings going out from him over the town
    if (call > 0 && st.head) {
      const { x, y } = st.head, toward = pj(GX - 30, 4, GZ) ? Math.atan2(PY - y, PX - x) : Math.PI;
      for (let k = 0; k < 6; k++) { const s = (t * .28 + k / 6) % 1, rr = st.headS * .5 + s * W * .75; g.strokeStyle = `rgba(239,190,120,${((1 - s) * .5 * call).toFixed(3)})`; g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, rr, toward - .75, toward + .75); g.stroke(); }
      glow(g, x, y, st.headS * 1.4, '255,214,150', .35 * call);
    }
    g.globalCompositeOperation = 'source-over';
    // ----- words: the verse in the sky while he calls; the old man's; the three days -----
    const va = smooth(seg(p, .66, .71)) * (1 - smooth(seg(p, .79, .83)));
    if (va > 0 && wide) { const fq = Math.max(20, Math.min(40, W * .026)); g.save(); g.globalAlpha = va * .95; g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${fq}px ${FONT.naskh.replace('Amiri', '"Amiri Quran", Amiri')}`; g.fillStyle = '#f3d98f'; g.shadowColor = 'rgba(239,180,106,.7)'; g.shadowBlur = 18; g.fillText('﴿بَقِيَّتُ اللَّهِ خَيْرٌ لَكُمْ﴾', W * .3, Hh * .1); g.restore(); }
    if (st.om && om > 0) { const [x, y] = st.om, fs = Math.max(14, Math.min(22, W * .015)); g.save(); g.globalAlpha = om * (1 - smooth(seg(p, .92, .96))); g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'bottom'; g.font = `700 ${fs}px ${FONT.naskh}`; g.lineJoin = 'round'; g.lineWidth = fs * .3; g.strokeStyle = 'rgba(8,8,16,.85)'; const s = enTr('هذه والله دعوة شعيب النبيّ'), sx = enFit(g, s, x); g.strokeText(s, sx, y); g.fillStyle = '#f3d98f'; g.fillText(s, sx, y); g.restore(); }
    const ca = 1 - smooth(seg(p, .4, .45));
    if (ca > 0) {
      const r = wide ? 13 : 10, dx = wide ? W * .05 : W * .08, dy = wide ? Hh * .9 : Hh * .93, done = (i) => i < Lt.di || p >= .41;
      g.save(); g.globalAlpha = ca; g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${r * 1.05}px ${FONT.ui}`;
      [1, 2, 3].map(enNum).forEach((n, i) => {
        const x = dx + (2 - i) * r * 2.8, cur = i === Lt.di && p < .41;
        g.strokeStyle = 'rgba(243,217,143,.85)'; g.lineWidth = 1.2; g.beginPath(); g.arc(x, dy, r, 0, TAU); g.stroke();
        if (done(i)) { g.fillStyle = 'rgba(243,217,143,.9)'; g.beginPath(); g.arc(x, dy, r, 0, TAU); g.fill(); }
        if (cur) { g.fillStyle = 'rgba(243,217,143,.5)'; g.beginPath(); g.moveTo(x, dy); g.arc(x, dy, r, -Math.PI / 2, -Math.PI / 2 + TAU * Lt.f); g.closePath(); g.fill(); }
        g.fillStyle = done(i) ? '#14121c' : 'rgba(243,217,143,.95)'; g.fillText(n, x, dy + 1);
      });
      g.restore();
    }
    // a vignette
    q = g.createRadialGradient(W * .42, Hh * .55, Math.min(W, Hh) * .35, W * .42, Hh * .55, Math.hypot(W, Hh) * .7);
    q.addColorStop(0, 'rgba(6,6,14,0)'); q.addColorStop(1, `rgba(6,6,14,${(.32 + .25 * night).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
})();
