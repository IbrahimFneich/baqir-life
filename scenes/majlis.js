(() => {
// المناظرات: Qatada b. Di'ama before him (al-Kafi 8:311–312, Muhammad b. Sinan from Zayd al-Shahham), framed by
// al-Mufid's «وناظر من كان يرد عليه من أهل الآراء» (al-Irshad 2:163). The report names no place («دخل… على أبي جعفر»):
// the room is invented (a house of Medina), as is the hour. A pinhole camera in metres (x across, y up, z away); the
// standing and walking men from S.siraj.F, the seated men drawn here in profile (K.seated); al-Baqir only by Holy.draw
// (who 'baqir'). No face is ever drawn.
// A long room of plaster under a ceiling of palm trunks. The late sun comes in low through the open door behind the
// viewer and lies up the floor as a long road of light toward his seat at the head of the room; a lattice window high
// in the same wall throws a patterned light that climbs from the floor onto the wall beside him as the sun goes down.
// The people of the circle sit on mats along the walls. As the afternoon goes the road lengthens until it reaches his
// carpet (art, not a report).
//   -.05–.11 two more come in and sit («من كان يرد عليه»)     .13–.215 Qatada comes up the road of light and sits
//   before him     .25–.47 the questions; «سل» .27, his answer     .47–.6 «فيقطع عليه الطريق»: a cloud takes the sun,
//   the road goes dark; «اللهمّ نعم» .54     .6–.66 «هلكت وأهلكت»: Qatada sinks     .69–.9 «يهوانا قلبه… تهوي إليهم»:
//   the dust in the light bends toward him, the circle leans to him     .9– «لا جرم», «إنّما يعرف القرآن…»: Qatada bows
// Invented: the room and its measures, the door, the window and its lattice, the sun's hour and the cloud, the hanging
// behind him, the niches and their jars, the side door, mats and rug, 14 of the circle and the 2 who come in, the dust.
// S.majlis.K: helpers shared with dimashq (this file loads first).
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const bell = (p, a, b) => Math.sin(Math.PI * c01((p - a) / (b - a)));
const soft = (v, a, b, e) => c01((v - a) / e) * c01((b - v) / e);
// spoken words, cut from the checked caption: pale ink with a dark halo (dark rooms)
function say(g, txt, x, y, size, a) {
  if (a <= 0) return;
  txt = enTr(txt); // English: the page's translation, left to right, kept inside the frame
  g.save(); g.globalAlpha = Math.min(1, a); g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.font = `700 ${size}px ${FONT.naskh}`; x = enFit(g, txt, x); g.lineWidth = size * .3; g.strokeStyle = 'rgba(16,10,6,.82)'; g.strokeText(txt, x, y); g.fillStyle = '#f8e9c8'; g.fillText(txt, x, y);
  g.restore();
}
function poly(g, pts) { const ok = pts.filter(Boolean); if (ok.length < 3) return false; g.beginPath(); g.moveTo(ok[0][0], ok[0][1]); for (let i = 1; i < ok.length; i++) g.lineTo(ok[i][0], ok[i][1]); g.closePath(); return true; }
function hull(pts) { // convex hull of screen points (monotone chain)
  const Q = pts.filter(Boolean).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (Q.length < 3) return Q;
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of Q) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = Q.length - 1; i >= 0; i--) { const q = Q[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
// A seated man in profile, kneeling on his heels as one sits in a majlis, facing +x (dir -1 mirrors); h = his standing
// height in px. o.lean 0..1 bends him forward from the hips (toward someone), o.bow 0..1 lowers the head, o.arm 0..1
// lifts the near hand from the thigh to the air (speaking), o.tc the turban's colour. Faceless: the head is a plain
// shape under a turban with its tail. rim: a light edge, the shape laid under the fill offset by (rdx, -.014) units.
const SEATP = [[-.24, 0], [-.255, -.07], [-.2, -.2], [-.16, -.34], [-.14, -.46], [-.09, -.53], [-.03, -.555], [.04, -.55], [.08, -.5], [.09, -.4], [.14, -.3], [.24, -.26], [.285, -.17], [.275, -.06], [.24, 0]];
function seated(F, g, x, y, h, dir, o, col, rim, rdx = 0) {
  const lean = (o.lean || 0) * .42, bow = (o.bow || 0) * .55, arm = o.arm || 0, hx = -.05, hy = -.26, cl = Math.cos(lean), sl = Math.sin(lean);
  const up = ([a, b]) => (b < hy ? [hx + (a - hx) * cl - (b - hy) * sl, hy + (a - hx) * sl + (b - hy) * cl] : [a, b]);
  const body = new Path2D(); F.blob(body, SEATP.map(up));
  const nk = up([.005, -.55]), cb = Math.cos(lean + bow), sb = Math.sin(lean + bow);
  const rot = ([a, b]) => [nk[0] + a * cb - b * sb, nk[1] + a * sb + b * cb];
  const head = new Path2D(), hc = rot([.015, -.075]); head.arc(hc[0], hc[1], .066, 0, TAU);
  const tb = new Path2D(); F.blob(tb, [[-.088, -.075], [-.085, -.135], [-.02, -.168], [.06, -.152], [.09, -.1], [.074, -.068], [0, -.088]].map(rot));
  const tail = new Path2D(); F.limb(tail, [rot([-.07, -.085]), rot([-.1, -.02]), rot([-.092, .045])], [.024, .02, .014]);
  const sh = up([-.02, -.5]), r0 = up([.17, -.29]), r1 = up([.3, -.55]);
  const el = up([mix(.03, .12, arm), mix(-.37, -.45, arm)]), ha = [mix(r0[0], r1[0], arm), mix(r0[1], r1[1], arm)];
  const armP = new Path2D(); F.limb(armP, [sh, el, ha], [.046, .04, .031]);
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(rdx * dir, -.014); g.fillStyle = rim; for (const q of [body, head, tb, tail, armP]) g.fill(q); g.restore(); }
  g.fillStyle = col; g.fill(body); g.fill(head); g.fill(tail);
  g.fillStyle = o.tc || col; g.fill(tb);
  g.fillStyle = col; g.fill(armP);
  g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = Math.max(.008, .8 / h); g.beginPath(); const a = up([.06, -.46]), b = up([.0, -.3]); g.moveTo(a[0], a[1]); g.quadraticCurveTo(b[0] + .02, b[1], .2, -.12); g.stroke(); // the fold of the cloak over the lap
  g.restore();
  return [x + hc[0] * h * dir, y + hc[1] * h];
}
const K = { css, lerp3, bell, soft, say, poly, hull, seated };

const R = rng(3112);
const XL = -4.4, XR = 5.6, ZF = 12.5, CH = 4.2; // the side walls, the head wall, the ceiling
const DX0 = -2.45, DX1 = -1.05, DH = 2.5; // the open door in the near wall (z = 0), behind the viewer
const WX0 = -3.95, WX1 = -3.3, WY0 = 3.35, WY1 = 3.95; // the lattice window above, in the same wall
const AZ = -.012; // the road's drift across the room per metre up it
const BX = -1.6, BZ = 11.9; // his seat
const QS = [-.15, 8.85]; // Qatada's seat, before him and beside the road
// the circle: [x, z, facing]; the far ones face him across the head of the room
const SEATS = [[-3.7, 4.7], [-3.7, 6.2], [-3.7, 7.7], [-3.7, 9.2], [-3.75, 10.6], [-3.25, 11.95], [4.9, 4.5], [4.9, 5.7], [4.9, 8.6], [4.9, 9.8], [4.8, 11.0], [3.5, 11.95], [2.1, 11.95], [.7, 11.95]]
  .map(([x, z]) => ({ x, z, tone: R(), lean: R() * .15, tc: R() < .55 ? [176, 160, 132] : [70, 56, 44] }));
// the two who come in: [x0, z0, seat index, p0, p1]
const ARR = [[.2, 3.9, 8, -.06, .07], [-1.0, 4.4, 2, -.01, .11]];
const QP = [[-1.55, 4.6], [-1.45, 7.3], QS]; // Qatada's way: up the road of light, then aside to his seat
const BEAMS = Array.from({ length: 12 }, (_, i) => XL + .45 + i * .85);
const MOTES = Array.from({ length: 170 }, () => [R(), .1 + R() * .9, R(), .4 + R() * .9, R() * TAU, R()]);
const NICHE = [[1.4, 1.3], [2.9, 1.3]];

S.majlis = {
  K,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const F = S.siraj && S.siraj.F; if (!F || !window.Holy) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round'; g.filter = 'none';
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    const { glow } = F;
    // ----- camera: a slow walk up the room toward him; he keeps his place on screen -----
    const push = ease.io(c01((p + .05) / 1.1));
    const Fo = wide ? Math.min(Hh * 1.12, W * .74) : W * 1.2, CX = W / 2, CY = Hh * (wide ? .45 : .58);
    const EZ = mix(.3, 3.4, push), EY = mix(1.5, 1.28, push);
    const EX = BX - ((wide ? .36 : .5) * W - CX) * (BZ - EZ) / Fo;
    let PX = 0, PY = 0, PS = 0;
    const pj = (x, y, z) => { const zc = z - EZ; if (zc < .2) return false; PS = Fo / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
    const P = (x, y, z) => (pj(x, y, z) ? [PX, PY] : null);
    const z0 = EZ + .22;
    // ----- the sun: lower as the afternoon goes (the road lengthens); a cloud at «فيقطع عليه الطريق» -----
    const tanE = mix(.3, .222, smooth(seg(p, 0, .86))), kz = 1 / tanE, kx = AZ * kz;
    const cloud = Math.pow(bell(p, .475, .605), .7), sun = 1 - .8 * cloud;
    const lit = (x, y, z) => { const yy = y + z / kz, xx = x - kx * (z / kz); return z > 0 ? soft(yy, 0, DH, .1) * soft(xx, DX0, DX1, .14) : 0; }; // traced back to the door
    const ray = (x, y, s) => [x + kx * s, y - s, kz * s]; // from a point in the near wall, s metres down
    const hit = (x, y) => { const s = Math.min(y, ZF / kz); return [x + kx * s, y - s, kz * s]; }; // where the light from (x, y, 0) lands
    // ----- the room -----
    let q = g.createLinearGradient(0, 0, 0, Hh); q.addColorStop(0, '#0f0c12'); q.addColorStop(1, '#1d1618'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
    const fw = [P(XL, 0, ZF), P(XL, CH, ZF), P(XR, CH, ZF), P(XR, 0, ZF)];
    if (poly(g, fw)) { q = g.createLinearGradient(0, fw[1][1], 0, fw[0][1]); q.addColorStop(0, '#231c22'); q.addColorStop(.55, '#3b2e2c'); q.addColorStop(1, '#4a3a32'); g.fillStyle = q; g.fill(); }
    const lw = [P(XL, 0, z0), P(XL, CH, z0), P(XL, CH, ZF), P(XL, 0, ZF)];
    if (poly(g, lw)) { q = g.createLinearGradient(0, 0, fw[0][0], 0); q.addColorStop(0, '#2e2428'); q.addColorStop(1, '#2a2126'); g.fillStyle = q; g.fill(); }
    const rw = [P(XR, 0, z0), P(XR, CH, z0), P(XR, CH, ZF), P(XR, 0, ZF)];
    if (poly(g, rw)) { q = g.createLinearGradient(fw[3][0], 0, W, 0); q.addColorStop(0, '#2e2428'); q.addColorStop(1, '#1c1619'); g.fillStyle = q; g.fill(); }
    if (poly(g, [P(XL, CH, z0), P(XR, CH, z0), P(XR, CH, ZF), P(XL, CH, ZF)])) { q = g.createLinearGradient(0, 0, 0, fw[1][1]); q.addColorStop(0, '#0c090b'); q.addColorStop(1, '#1d1618'); g.fillStyle = q; g.fill(); }
    if (poly(g, [P(XL, 0, z0), P(XR, 0, z0), P(XR, 0, ZF), P(XL, 0, ZF)])) { q = g.createLinearGradient(0, fw[0][1], 0, Hh); q.addColorStop(0, '#2c2224'); q.addColorStop(1, '#3a2c28'); g.fillStyle = q; g.fill(); }
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .26; g.fillStyle = st.pat; g.fillRect(0, 0, W, Hh); g.restore();
    // the ceiling: palm trunks up the room, the cross-poles under the matting
    for (let z = Math.ceil(z0 / 1.6) * 1.6; z < ZF; z += 1.6) { const a = P(XL, CH, z), b = P(XR, CH, z); if (a && b) { g.strokeStyle = 'rgba(80,58,44,.35)'; g.lineWidth = Math.max(.6, .04 * PS); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } }
    for (const x of BEAMS) {
      const a = P(x - .13, CH, z0), b = P(x + .13, CH, z0), c = P(x + .13, CH, ZF), e = P(x - .13, CH, ZF), a2 = P(x, CH - .22, z0), e2 = P(x, CH - .22, ZF);
      if (!poly(g, [a, b, c, e])) continue; g.fillStyle = '#08060a'; g.fill();
      if (poly(g, [x < EX ? b : a, x < EX ? c : e, e2, a2])) { g.fillStyle = '#16100e'; g.fill(); }
      g.strokeStyle = 'rgba(150,110,80,.2)'; g.lineWidth = Math.max(.6, .02 * PS); g.beginPath(); g.moveTo(...a2); g.lineTo(...e2); g.stroke();
    }
    // the head wall: the hanging behind him, two niches with jars; a closed door in the right wall; the walls' damp foot
    { const h0 = P(BX - 1.35, .12, ZF - .02), h1 = P(BX + 1.35, 2.2, ZF - .02);
      if (h0 && h1) {
        q = g.createLinearGradient(0, h1[1], 0, h0[1]); q.addColorStop(0, '#2c1a24'); q.addColorStop(1, '#46222a'); g.fillStyle = q; g.fillRect(h0[0], h1[1], h1[0] - h0[0], h0[1] - h1[1]);
        const s = PS; g.fillStyle = 'rgba(200,150,80,.32)';
        for (const yy of [.32, 2.0]) { const a = P(BX - 1.35, yy, ZF - .02); g.fillRect(a[0], a[1] - .06 * s, h1[0] - h0[0], .08 * s); }
        g.strokeStyle = 'rgba(200,150,80,.16)'; g.lineWidth = Math.max(.6, .022 * s);
        for (let k = 0; k < 9; k++) { const x = BX - 1.2 + k * .3, a = P(x, .5, ZF - .02), b = P(x + .15, 1.85, ZF - .02); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], (a[1] + b[1]) / 2); g.lineTo(a[0], b[1]); g.stroke(); }
      } }
    for (const [x, y] of NICHE) {
      const a = P(x - .3, y, ZF), b = P(x + .3, y + .8, ZF); if (!a || !b) continue; const s = PS;
      g.fillStyle = '#120d10'; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(a[0], b[1] + .25 * s); g.quadraticCurveTo((a[0] + b[0]) / 2, b[1] - .12 * s, b[0], b[1] + .25 * s); g.lineTo(b[0], a[1]); g.closePath(); g.fill();
      g.fillStyle = '#3a2620'; const m = (a[0] + b[0]) / 2; g.beginPath(); g.ellipse(m, a[1] - .2 * s, .13 * s, .2 * s, 0, 0, TAU); g.fill(); g.fillRect(m - .04 * s, a[1] - .5 * s, .08 * s, .14 * s);
    }
    if (poly(g, [P(XR, 0, 6.4), P(XR, 2.2, 6.4), P(XR, 2.2, 7.5), P(XR, 0, 7.5)])) { g.fillStyle = '#1a120e'; g.fill(); g.strokeStyle = 'rgba(120,84,50,.3)'; g.lineWidth = 1; g.stroke(); }
    for (const [x, sd] of [[XL, 1], [XR, -1]]) { if (poly(g, [P(x, 0, z0), P(x, .45, z0), P(x, .45, ZF), P(x, 0, ZF)])) { g.fillStyle = 'rgba(8,6,8,.25)'; g.fill(); } }
    // mats along the walls and his rug
    const mat = (x0, x1, za, zb, col) => { if (!poly(g, [P(x0, 0, Math.max(za, z0)), P(x1, 0, Math.max(za, z0)), P(x1, 0, zb), P(x0, 0, zb)])) return; g.fillStyle = col; g.fill(); g.save(); g.clip(); g.strokeStyle = 'rgba(20,12,8,.32)'; g.lineWidth = 1; for (let x = x0 + .08; x < x1; x += .12) { const a = P(x, 0, Math.max(za, z0)), b = P(x, 0, zb); if (a && b) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } } g.restore(); };
    mat(-.55, 4.0, 4.4, 10.95, '#3c2f26'); mat(4.15, XR, 3.8, ZF, '#4a3a2c'); mat(XL, -3.05, 3.8, ZF, '#4a3a2c'); mat(-.2, 4.15, 11.2, ZF, '#4a3a2c'); mat(XL, -2.85, 11.2, ZF, '#4a3a2c');
    if (poly(g, [P(BX - 1.25, 0, 10.9), P(BX + 1.25, 0, 10.9), P(BX + 1.25, 0, ZF), P(BX - 1.25, 0, ZF)])) {
      g.fillStyle = '#4a1e24'; g.fill(); g.save(); g.clip();
      if (poly(g, [P(BX - 1.05, 0, 11.08), P(BX + 1.05, 0, 11.08), P(BX + 1.05, 0, ZF - .15), P(BX - 1.05, 0, ZF - .15)])) { g.strokeStyle = 'rgba(210,160,80,.55)'; g.lineWidth = Math.max(1, .045 * PS); g.stroke(); }
      g.restore();
    }
    // ----- the road of light on the floor, soft at its edges, and its warmth on everything round it -----
    const fa = ray(DX0, DH, DH), fb = ray(DX1, DH, DH), za = Math.max(z0, .01);
    const road = [P(DX0 + kx * (za / kz), 0, za), P(DX1 + kx * (za / kz), 0, za), P(...fb), P(...fa)];
    if (poly(g, road)) {
      const s0 = pj(...fa) ? PS : 30, bl = Math.max(2, .1 * s0);
      g.save(); g.filter = `blur(${bl.toFixed(1)}px)`; q = g.createLinearGradient(0, Hh, 0, PY); q.addColorStop(0, `rgba(250,196,128,${(.9 * sun).toFixed(3)})`); q.addColorStop(1, `rgba(236,160,92,${(.85 * sun).toFixed(3)})`); g.fillStyle = q; g.fill(); g.restore();
      g.save(); g.globalCompositeOperation = 'lighter'; g.filter = `blur(${(bl * 4).toFixed(1)}px)`; g.fillStyle = `rgba(220,110,50,${(.2 * sun).toFixed(3)})`; g.fill(); g.restore();
    }
    g.globalCompositeOperation = 'lighter';
    if (pj((DX0 + DX1) / 2 + kx * 2, 0, fa[2] * .55)) { const x = PX, y = PY, s = PS; g.save(); g.translate(x, y); g.scale(1, .32); glow(g, 0, 0, 7.5 * s, '255,140,70', .3 * sun); g.restore(); glow(g, x, y - 2.6 * s, 7 * s, '255,150,80', .1 * sun); }
    if (pj(fa[0] + .7, 0, fa[2])) { glow(g, PX, PY - 1.2 * PS, 4 * PS, '255,176,104', .22 * sun); }
    // the window's light: cell by cell, on the floor or up the head wall as the sun goes down
    const land = (x, y) => { const [a, b, c] = hit(x, y); return b > 0 ? P(a, b, ZF - .01) : P(a, 0, c); };
    g.fillStyle = `rgba(255,214,150,${(.55 * sun).toFixed(3)})`;
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
      const xa = mix(WX0, WX1, (i + .16) / 5), xb = mix(WX0, WX1, (i + .84) / 5), ya = mix(WY0, WY1, (j + .16) / 5), yb = mix(WY0, WY1, (j + .84) / 5);
      if (poly(g, [land(xa, ya), land(xb, ya), land(xb, yb), land(xa, yb)])) g.fill();
    }
    g.globalCompositeOperation = 'source-over';
    // ----- who is in the room, far to near -----
    const L2 = [], hb = Holy.head({ who: 'baqir', pose: 'sit', x: 0, y: 0, h: 1 });
    pj(BX, 0, BZ); const bxS = PX;
    const turn = smooth(seg(p, .7, .8)) * (1 - .45 * smooth(seg(p, .93, 1.02)));
    const shadow = (x, z, hgt, k) => { // a figure's shadow, long up the road
      if (k <= .02) return; const L = hgt * kz;
      g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(120,80,70,${(.85 * k).toFixed(3)})`;
      if (poly(g, [P(x - .2, 0, z), P(x + .2, 0, z), P(x + .1 + L * AZ, 0, z + L), P(x - .1 + L * AZ, 0, z + L)])) { g.filter = 'blur(2px)'; g.fill(); }
      g.restore();
    };
    const man = (x, z, dir, ph, tone) => {
      if (!pj(x, 0, z)) return; const k = lit(x, .9, z) * sun, h = PS * 1.75;
      shadow(x, z, 1.75, k); pj(x, 0, z);
      F.man(g, PX, PY, h, dir, { pose: 1, ph }, css(lerp3([30, 24, 26], [128, 92, 64], k * .8 + tone * .1)), `rgba(255,208,150,${(.25 + .65 * k).toFixed(3)})`);
    };
    const hidden = new Set(); // a seat stays empty until its man has come in and sat
    for (const [x0, za0, si, p0, p1] of ARR) {
      const o = SEATS[si], k = seg(p, p0, p1); if (k >= 1) continue; hidden.add(si); if (k <= 0) continue;
      const e = smooth(k), dir = Math.sign(o.x - x0), x = mix(x0, o.x - dir * .3, e), z = mix(za0, o.z, e);
      L2.push([z, () => man(x, z, dir, Math.hypot(x - x0, z - za0) / .5 * Math.PI, o.tone)]);
    }
    SEATS.forEach((o, i) => {
      if (hidden.has(i)) return;
      L2.push([o.z, () => {
        if (!pj(o.x, 0, o.z)) return; const h = PS * 1.75, k = lit(o.x, .6, o.z) * sun, dir = Math.sign(bxS - PX) || 1;
        seated(F, g, PX, PY, h, dir, { lean: o.lean + .55 * turn, tc: css(lerp3(o.tc, [255, 220, 170], k * .4)) }, css(lerp3([26, 21, 24], [120, 86, 60], k * .7 + o.tone * .12)), `rgba(255,200,140,${(.16 + .6 * k).toFixed(3)})`, -.012 * dir);
      }]);
    });
    // Qatada: up the road of light to his seat before him; he sinks at «هلكت», bows at the end
    const qk = seg(p, .13, .215), qsit = smooth(seg(p, .205, .228));
    const qBow = .5 * smooth(seg(p, .6, .66)) + .5 * smooth(seg(p, .9, .96)), qArm = Math.max(bell(p, .36, .44), .6 * bell(p, .265, .3), .5 * bell(p, .535, .58));
    let qx, qz;
    { const e = smooth(qk), L1 = Math.hypot(QP[1][0] - QP[0][0], QP[1][1] - QP[0][1]), Lb = Math.hypot(QP[2][0] - QP[1][0], QP[2][1] - QP[1][1]), u = e * (L1 + Lb);
      if (u < L1) { qx = mix(QP[0][0], QP[1][0], u / L1); qz = mix(QP[0][1], QP[1][1], u / L1); } else { qx = mix(QP[1][0], QP[2][0], (u - L1) / Lb); qz = mix(QP[1][1], QP[2][1], (u - L1) / Lb); } }
    let qHead = null;
    if (qk > 0) L2.push([qz, () => {
      if (!pj(qx, 0, qz)) return; const h = PS * 1.75, k = lit(qx, .9, qz) * sun, x = PX, y = PY, dir = Math.sign(bxS - x) || -1;
      shadow(qx, qz, qsit < 1 ? 1.75 : 1.05, k); pj(qx, 0, qz);
      const col = css(lerp3([40, 32, 30], [140, 102, 70], k * .8)), rim = `rgba(255,212,150,${(.3 + .6 * k).toFixed(3)})`;
      if (qsit < 1) { g.globalAlpha = 1 - qsit; F.man(g, x, y, h, qk < 1 ? (QP[2][0] > qx ? 1 : -1) : dir, { pose: qk < 1 ? 1 : 0, ph: qk * 24 }, col, rim); g.globalAlpha = 1; }
      if (qsit > 0) { g.globalAlpha = qsit; const hd = seated(F, g, x, y, h, dir, { lean: .15 + .25 * qBow, bow: qBow, arm: qArm, tc: '#cbbd9e' }, col, rim, -.014 * dir); g.globalAlpha = 1; qHead = [hd[0], hd[1], PS]; }
      else qHead = [x, y - h * 1.02, PS];
    }]);
    // al-Baqir at the head of the room
    let bHead = null;
    L2.push([BZ, () => {
      if (!pj(BX, 0, BZ)) return; const h = PS * 1.8, k = Math.max(lit(BX, .3, BZ - .7), .3 * lit(BX, .1, BZ - 1.2)) * sun;
      const gest = Math.max(.6 * bell(p, .14, .21), bell(p, .255, .33), .7 * bell(p, .48, .56), bell(p, .6, .67), bell(p, .7, .78), .8 * bell(p, .81, .88), .6 * bell(p, .93, .99));
      g.fillStyle = 'rgba(14,8,8,.5)'; g.beginPath(); g.ellipse(PX, PY, .75 * PS, .12 * PS, 0, 0, TAU); g.fill();
      Holy.draw(g, { who: 'baqir', pose: 'sit', x: PX, y: PY, h, t, amb: .42 + .35 * k + .1 * sun, arms: [[mix(.17, .27, gest), mix(-.2, -.47, gest)]] });
      bHead = [PX + hb.x * h, PY + hb.y * h, PS];
    }]);
    L2.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
    // ----- the light in the air: the beam from the door, the window's beam, the dust; at «تهوي إليهم» it bends to him -----
    g.globalCompositeOperation = 'lighter';
    { const yt = DH - z0 / kz, H = hull([P(DX0 + kx * (z0 / kz), yt, z0), P(DX1 + kx * (z0 / kz), yt, z0), P(DX0, 0, z0), P(DX1 + .2, 0, z0), P(...fa), P(...fb)]);
      if (poly(g, H)) { const a = P((DX0 + DX1) / 2, yt, z0) || H[0], b = P(fa[0], 0, fa[2]) || H[1]; q = g.createLinearGradient(a[0], a[1], b[0], b[1]); q.addColorStop(0, `rgba(255,214,150,${(.2 * sun).toFixed(3)})`); q.addColorStop(1, `rgba(255,214,150,${(.02 * sun).toFixed(3)})`); g.fillStyle = q; g.fill(); } }
    { const H = hull([P(WX0, WY0, z0 + .01), P(WX1, WY1, z0 + .01), P(WX0, WY1, z0 + .01), P(WX1, WY0, z0 + .01), land(WX0, WY0), land(WX1, WY0), land(WX0, WY1), land(WX1, WY1)]);
      if (poly(g, H)) { g.fillStyle = `rgba(255,220,160,${(.055 * sun).toFixed(3)})`; g.fill(); } }
    const pull = smooth(seg(p, .69, .82)) * (1 - .5 * smooth(seg(p, .93, 1.02)));
    for (const [u, v, f0, sp, ph, w] of MOTES) {
      const f = (f0 + t * .01 * sp) % 1, y0 = v * DH, s = f * y0;
      let x = mix(DX0, DX1, u) + kx * s + Math.sin(t * sp + ph) * .06, y = y0 - s + Math.sin(t * .7 * sp + ph) * .05, z = kz * s;
      const k = pull * Math.pow(f, 1.2) * (.45 + .55 * w);
      if (k > 0) { x = mix(x, BX + (u - .5) * 1.3, k); y = mix(y, .95 + (v - .5) * 1.2, k); z = mix(z, BZ - .5 - w * .5, k); }
      if (z < z0 + .3 || z > ZF - .1 || !pj(x, y, z)) continue;
      glow(g, PX, PY, Math.max(1.3, .022 * PS), '255,232,190', (.22 + .45 * Math.sin(Math.PI * f)) * Math.max(sun, k));
    }
    if (bHead) {
      glow(g, bHead[0], bHead[1], 2.2 * bHead[2], '255,214,150', .32 * pull + .07);
      if (pull > 0) glow(g, bHead[0], bHead[1] + .6 * bHead[2], 4.2 * bHead[2], '255,190,120', .16 * pull);
    }
    g.globalCompositeOperation = 'source-over';
    if (cloud > 0) { g.fillStyle = `rgba(16,20,40,${(.25 * cloud).toFixed(3)})`; g.fillRect(0, 0, W, Hh); }
    // ----- the words -----
    const fs = Math.max(15, Math.min(26, wide ? Hh * .03 : W * .05));
    if (qHead) {
      say(g, 'سَل', qHead[0], qHead[1] - fs * 1.2, fs, bell(p, .262, .31));
      say(g, 'اللهمّ نعم', qHead[0], qHead[1] - fs * 1.2, fs, bell(p, .53, .585));
      say(g, 'لا جرم', qHead[0], qHead[1] - fs * 1.2, fs, bell(p, .9, .945));
    }
    // a vignette
    q = g.createRadialGradient(W * (wide ? .38 : .5), Hh * .6, Math.min(W, Hh) * .3, W * (wide ? .38 : .5), Hh * .6, Math.hypot(W, Hh) * .68);
    q.addColorStop(0, 'rgba(8,5,8,0)'); q.addColorStop(1, 'rgba(8,5,8,.62)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
})();
