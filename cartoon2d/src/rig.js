// ===== New 2D character designs (overrides the old rig drawing; kinematics and acting API unchanged) =====
'use strict';

// colour helpers that accept #hex or rgb()
function _rgb(c) { if (c[0] === '#') { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; } const m = c.match(/\d+/g).map(Number); return m.slice(0, 3); }
function shade(c, k) { let [r, g, b] = _rgb(c); if (k < 0) { r *= 1 + k; g *= 1 + k; b *= 1 + k; } else { r += (255 - r) * k; g += (255 - g) * k; b += (255 - b) * k; } return `rgb(${r | 0},${g | 0},${b | 0})`; }

// ---------- character sheets ----------
const DESIGN = {
  dadi: { headR: 31, head: 'old', eyes: 'old', nose: 'old', brow: '#e4dfd4', hair: '#efece6', hairStyle: 'dadi', skin: '#c08a60', lips: null,
    shW: 23, waist: 21, hipW: 25, belly: 3, torso: 74, neck: 6, hunch: 12, uarm: 46, farm: 43,
    costume: { type: 'sari', c1: '#f7f4ec', c2: '#ded7c6', border: '#9c2f2f', border2: '#e0b24a', blouse: '#efe9dc', print: null } },
  jamal: { headR: 33, head: 'square', eyes: 'man', nose: 'broad', brow: '#1b120d', hair: '#1b130f', hairStyle: 'jamal', skin: '#a8714a', mustache: 'thick', stubble: true,
    shW: 32, waist: 29, hipW: 28, belly: 9, torso: 92, neck: 9, uarm: 54, farm: 50,
    costume: { type: 'lungi', c1: '#33558c', c2: '#24406e', check: '#8fb0e0', check2: '#c0485a', top: '#f3efe2', topType: 'fatua' } },
  sohel: { headR: 31, head: 'oval', eyes: 'man', nose: 'long', brow: '#160f0b', hair: '#140e0b', hairStyle: 'sohel', skin: '#b67d53',
    shW: 29, waist: 23, hipW: 24, belly: 0, torso: 90, neck: 10, uarm: 52, farm: 49,
    costume: { type: 'pants', c1: '#3b3d4d', top: '#7fb2cf', topType: 'shirt', watch: true } },
  neela: { headR: 30, head: 'heart', eyes: 'woman', nose: 'small', brow: '#120c09', hair: '#110b09', hairStyle: 'neela', skin: '#c99266', lips: '#b4534a', nosepin: true, earring: true,
    shW: 23, waist: 18, hipW: 24, belly: 0, torso: 82, neck: 9, uarm: 47, farm: 45,
    costume: { type: 'sari', c1: '#2f9290', c2: '#237371', border: '#f0bf4c', border2: '#c9472f', blouse: '#efb43e', print: 'dots' } },
  shiuli: { headR: 31, head: 'round', eyes: 'woman', nose: 'small', brow: '#130d0a', hair: '#130d0a', hairStyle: 'shiuli', skin: '#ac7650', lips: '#9c4840', nosepin: true, earring: true,
    shW: 26, waist: 24, hipW: 28, belly: 4, torso: 84, neck: 8, uarm: 47, farm: 45,
    costume: { type: 'sari', c1: '#b8473a', c2: '#933429', border: '#f3c46a', border2: '#5c3a6e', blouse: '#6a427c', print: 'flowers' } },
  roni: { headR: 31, head: 'kid', eyes: 'kid', nose: 'button', brow: '#17110d', hair: '#17110d', hairStyle: 'roni', skin: '#b07a50', kid: true,
    shW: 21, waist: 18, hipW: 19, belly: 0, torso: 60, neck: 7, uarm: 36, farm: 34,
    costume: { type: 'shorts', c1: '#2e4373', top: '#e8574a', topType: 'tee', stripes: '#f6efe0' } },
  mitu: { headR: 31, head: 'kid', eyes: 'girl', nose: 'button', brow: '#16100d', hair: '#16100d', hairStyle: 'mitu', skin: '#c48e62', kid: true, lips: '#c4645a', earring: true,
    shW: 18, waist: 16, hipW: 18, belly: 0, torso: 50, neck: 6, uarm: 30, farm: 29,
    costume: { type: 'frock', c1: '#f07f9f', c2: '#d4607f', top: '#f07f9f', dots: '#ffffff', collar: '#ffffff' } },
  babu: { headR: 30, head: 'baby', eyes: 'baby', nose: 'button', brow: '#1a1310', hair: '#1a1310', hairStyle: 'babu', skin: '#cc9563', kid: true,
    shW: 15, waist: 15, hipW: 14, belly: 4, torso: 34, neck: 4, uarm: 20, farm: 19,
    costume: { type: 'shorts', c1: '#f08a24', top: '#3f8fd0', topType: 'tee', star: '#ffd24a' } },
  babuT: { headR: 27, head: 'baby', eyes: 'baby', nose: 'button', brow: '#1a1310', hair: '#1a1310', hairStyle: 'babyT', skin: '#cc9563', kid: true,
    shW: 13, waist: 13, hipW: 13, belly: 5, torso: 29, neck: 3, uarm: 16, farm: 15,
    costume: { type: 'shorts', c1: '#ffffff', top: '#ffcf4d', topType: 'tee', duck: true } },
};
for (const k in DESIGN) Object.assign(CHARS[k], DESIGN[k]);
CHARS.neelaB = Object.assign({}, CHARS.neela, { costume: { type: 'sari', c1: '#cf2c3f', c2: '#a51f31', border: '#f2c14e', border2: '#7a1426', blouse: '#f2c14e', print: 'buti', mehendi: true } });
CHARS.mituS = Object.assign({}, CHARS.mitu, { costume: { type: 'frock', c1: '#26386a', c2: '#1b2a52', top: '#f6f6f0', collar: '#f6f6f0', school: true } });
CHARS.roniS = Object.assign({}, CHARS.roni, { costume: { type: 'shorts', c1: '#26386a', top: '#f6f6f0', topType: 'shirt' } });

// ---------- shape helpers ----------
function seg(ctx, x0, y0, x1, y1, w0, w1, col) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x0 + nx * w0 / 2, y0 + ny * w0 / 2); ctx.lineTo(x1 + nx * w1 / 2, y1 + ny * w1 / 2);
  ctx.lineTo(x1 - nx * w1 / 2, y1 - ny * w1 / 2); ctx.lineTo(x0 - nx * w0 / 2, y0 - ny * w0 / 2); ctx.closePath(); ctx.fill();
}
function dot(ctx, x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fill(); }
function taper(ctx, x0, y0, x1, y1, x2, y2, w0, w1, w2, col) {
  dot(ctx, x0, y0, w0 / 2, col); seg(ctx, x0, y0, x1, y1, w0, w1, col); dot(ctx, x1, y1, w1 / 2, col); seg(ctx, x1, y1, x2, y2, w1, w2, col); dot(ctx, x2, y2, w2 / 2, col);
}
function line(ctx, pts, col, w) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); }
function curve(ctx, x0, y0, cx, cy, x1, y1, col, w) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke(); }

// hand: mitten with thumb, oriented along the forearm
function hand(ctx, x, y, ang, s, col, mehendi, back) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang - Math.PI / 2);
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s * 0.5, -s * 0.15, s, s * 1.05, [s * 0.3, s * 0.3, s * 0.48, s * 0.48]); ctx.fill();
  ctx.save(); ctx.translate(s * 0.48, s * 0.25); ctx.rotate(-0.6); ctx.beginPath(); ctx.ellipse(0, 0, s * 0.2, s * 0.36, 0, 0, TAU); ctx.fill(); ctx.restore();
  if (!SIL) {
    ctx.strokeStyle = shade(col, -0.25); ctx.lineWidth = 1.1; ctx.lineCap = 'round';
    for (const fx of [-0.17, 0.1]) { ctx.beginPath(); ctx.moveTo(s * fx, s * 0.62); ctx.lineTo(s * fx, s * 0.86); ctx.stroke(); }
    if (mehendi && !back) { ctx.fillStyle = '#9b3a1e'; ctx.beginPath(); ctx.arc(0, s * 0.4, s * 0.17, 0, TAU); ctx.fill(); for (let i = 0; i < 6; i++) { const an = i / 6 * TAU; ctx.beginPath(); ctx.arc(Math.cos(an) * s * 0.3, s * 0.4 + Math.sin(an) * s * 0.3, s * 0.06, 0, TAU); ctx.fill(); } }
  }
  ctx.restore();
}
function foot(ctx, x, y, col, sandal, kid, back) {
  const s = kid ? 0.72 : 1;
  if (sandal) { ctx.fillStyle = back ? '#5e3b27' : '#7b4a2c'; ctx.beginPath(); ctx.roundRect(x - 8 * s, y - 3.5 * s, 30 * s, 5 * s, 2.5 * s); ctx.fill(); }
  ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - 7 * s, y - 2 * s); ctx.quadraticCurveTo(x - 8 * s, y - 13 * s, x + 2 * s, y - 13 * s);
  ctx.quadraticCurveTo(x + 8 * s, y - 10 * s, x + 19 * s, y - 6 * s); ctx.quadraticCurveTo(x + 23 * s, y - 2 * s, x + 18 * s, y - 1 * s);
  ctx.lineTo(x - 5 * s, y - 1 * s); ctx.closePath(); ctx.fill();
  if (sandal) { ctx.fillStyle = back ? '#6b4330' : '#9a5d36'; ctx.beginPath(); ctx.moveTo(x + 4 * s, y - 11 * s); ctx.lineTo(x + 14 * s, y - 8 * s); ctx.lineTo(x + 12 * s, y - 4 * s); ctx.lineTo(x + 3 * s, y - 7 * s); ctx.closePath(); ctx.fill(); }
}

// ---------- the actor ----------
function drawActor(ctx, a, t, extra) {
  const C = CHARS[a.char];
  if (a.char === 'prop') { drawPropActor(ctx, a, t); return; }
  if (a.vis <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= a.vis;
  ctx.translate(a.x, a.y);
  if (!SIL) { ctx.save(); ctx.scale(a.s, a.s); const sw = (C.hipW + 26) * (a.tF > 60 ? 1.45 : 1); ellipse(ctx, a.tF > 60 ? 16 : 2, 2, sw, 7, 'rgba(70,40,15,0.22)'); ctx.restore(); }
  ctx.scale(a.s * a.face, a.s);

  // ---- motion (same as before) ----
  const spd = extra.speed || 0;
  let tF = a.tF, sF = a.sF, tB = a.tB, sB = a.sB, bob = a.bob, lean = a.lean;
  const walkAmt = clamp(Math.abs(spd) / 60, 0, 1) * (a.tF < 40 ? 1 : 0);
  if (walkAmt > 0) {
    const ph = extra.phase, sw = 24 * walkAmt * (C.kid ? 1.15 : 1);
    tF = lerp(tF, Math.sin(ph) * sw, walkAmt); tB = lerp(tB, -Math.sin(ph) * sw, walkAmt);
    sF = lerp(sF, tF - Math.max(0, Math.cos(ph)) * 30 * walkAmt, walkAmt); sB = lerp(sB, tB - Math.max(0, -Math.cos(ph)) * 30 * walkAmt, walkAmt);
    bob += -Math.abs(Math.cos(ph)) * 4 * walkAmt; lean += 4 * walkAmt + (C.kid ? 3 : 0);
  }
  const seed = extra.seed;
  const breath = Math.sin(t * 1.6 + seed);
  const idleHead = noise1(t * 0.35 + seed * 7) * 2.2;
  let aF = a.aF, eF = a.eF, aB = a.aB, eB = a.eB, nod = a.nod;
  if (a.fidget) { aF += Math.sin(t * 6 + seed) * 9 * a.fidget; eF += Math.sin(t * 6 + seed + 1.2) * 16 * a.fidget; aB += Math.sin(t * 5 + seed + 2) * 5 * a.fidget; eB += Math.sin(t * 5.5 + seed) * 8 * a.fidget; }
  if (a.pat) { const k = patPulse(t) * a.pat; if (a.patArm === 'F') { aF -= 22 * k; eF -= 12 * k; } else { aB -= 22 * k; eB -= 12 * k; } }
  if (a.shake) { nod += Math.abs(Math.sin(t * 13)) * -3 * a.shake; bob += Math.abs(Math.sin(t * 13)) * -2 * a.shake; }
  if (a.wobble) lean += Math.sin(t * 6.5) * 7 * a.wobble;
  if (a.tiptoe) bob -= 6 * a.tiptoe;

  const fF = limb(0, 0, tF, C.thigh, sF, C.shin), fB = limb(0, 0, tB, C.thigh, sB, C.shin);
  const hipY = -Math.max(fF[3], fB[3], fF[1] + 6, fB[1] + 6) + bob - a.lift;
  const hunch = C.hunch || 0;
  const torsoA = (lean + hunch * 0.5) * D2R, shY = -C.torso;
  const cs = Math.cos(torsoA), sn = Math.sin(torsoA);
  const toW = (lx, ly) => [lx * cs - ly * sn, hipY + lx * sn + ly * cs];
  const [shx, shy] = toW(0, shY + breath * 0.4);
  const co = C.costume, skin = C.skin;
  const armAng = (v) => v + lean * 0.6 + hunch * 0.3;
  const sB0 = [shx - C.shW * 0.25, shy + 9], sF0 = [shx + C.shW * 0.2, shy + 11];
  const armB = limb(sB0[0], sB0[1], armAng(aB), C.uarm, armAng(aB) + eB, C.farm);
  const armF = limb(sF0[0], sF0[1], armAng(aF), C.uarm, armAng(aF) + eF, C.farm);
  const sleeveC = co.type === 'sari' ? co.blouse : (co.top || co.c1);
  const W0 = C.kid ? 12 : 15;

  // back arm
  drawLimbArm(ctx, C, co, sB0, armB, W0, shade(skin, -0.2), shade(sleeveC, -0.2), true);
  if (a.holdB) drawHeld(ctx, a.holdB, armB[2], armB[3], armAng(aB) + eB + a.holdBRot, a, t, true);

  // legs & lower garments
  const hip = [0, hipY];
  drawLegNew(ctx, C, co, hip, fB, true, a);
  if (co.type === 'sari' || co.type === 'lungi') { drawSkirt(ctx, co, 0, hipY, fF, fB, C, a, t, torsoA); drawFootOnly(ctx, fF, 4, hipY, skin, a.sandal !== 'none', C); }
  else if (co.type === 'frock') { drawLegNew(ctx, C, co, hip, fF, false, a); drawSkirt(ctx, co, 0, hipY, fF, fB, C, a, t, torsoA, true); }
  else drawLegNew(ctx, C, co, hip, fF, false, a);

  // torso
  drawTorso(ctx, C, co, toW, 0, hipY, shY, a, t, torsoA);

  // head
  const neckTop = toW(4 + hunch * 0.9, shY - C.neck + breath * 0.3);
  const headA = (a.head + idleHead + hunch * 0.6) * D2R;
  ctx.save();
  ctx.translate(neckTop[0], neckTop[1] + nod);
  seg(ctx, -1, 12, 1, -2, C.kid ? 11 : 15, C.kid ? 10 : 13, shade(skin, -0.14));
  ctx.rotate(headA * 0.5 + torsoA * 0.5);
  ctx.translate(0, -C.headR * 0.92);
  ctx.rotate(headA * 0.5);
  drawHead(ctx, C, a, t, extra);
  ctx.restore();
  if (co.type === 'sari') drawAnchalFront(ctx, C, co, toW, shY, a, t);

  if (a.carry === 'baby') { const p = toW(C.shW * 1.05 + 8, shY + 34); ctx.save(); ctx.translate(p[0], p[1]); drawProp(ctx, 'babyShoulder', { fist: a.fist }, t); ctx.restore(); }
  // front arm
  drawLimbArm(ctx, C, co, sF0, armF, W0, skin, sleeveC, false);
  if (a.hold) drawHeld(ctx, a.hold, armF[2], armF[3], armAng(aF) + eF + a.holdRot, a, t);
  ctx.restore();
}

function drawLimbArm(ctx, C, co, s0, arm, W0, skinC, sleeveC, back) {
  const [ex, ey, hx, hy] = arm;
  const wS = W0 + 2, wE = W0 - 2, wW = W0 - 5;
  taper(ctx, s0[0], s0[1], ex, ey, hx, hy, wS, wE, wW, skinC);
  // sleeve
  const tt = co.topType, isSari = co.type === 'sari';
  const len = isSari ? 0.42 : tt === 'shirt' ? 0.62 : tt === 'fatua' ? 0.7 : tt === 'tee' ? 0.5 : co.type === 'frock' ? 0.45 : 0.4;
  const mx = lerp(s0[0], ex, len), my = lerp(s0[1], ey, len);
  dot(ctx, s0[0], s0[1], (wS + 6) / 2, sleeveC);
  seg(ctx, s0[0], s0[1], mx, my, wS + 6, co.type === 'frock' ? wS + 9 : wS + 4, sleeveC);
  if (!SIL) {
    const dx = ex - s0[0], dy = ey - s0[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * (wS + 4) / 2, ny = dx / L * (wS + 4) / 2;
    line(ctx, [[mx + nx, my + ny], [mx - nx, my - ny]], shade(sleeveC, -0.25), 2.2);
    if (isSari) line(ctx, [[mx + nx * 0.9, my + ny * 0.9], [mx - nx * 0.9, my - ny * 0.9]], shade(sleeveC, -0.45), 1.2);
  }
  if (co.watch && !back) { const k = 0.82; dot(ctx, lerp(ex, hx, k), lerp(ey, hy, k), 5, '#3a3a3a'); dot(ctx, lerp(ex, hx, k), lerp(ey, hy, k), 2.6, '#e8e8e8'); }
  if ((co.type === 'sari') && !back) { const k = 0.86; seg(ctx, lerp(ex, hx, k - 0.04), lerp(ey, hy, k - 0.04), lerp(ex, hx, k + 0.04), lerp(ey, hy, k + 0.04), wW + 4, wW + 4, C === CHARS.dadi ? '#f5f1e6' : '#d23a4a'); }
  hand(ctx, hx, hy, Math.atan2(hy - ey, hx - ex), C.kid ? 12 : 15.5, skinC, co.mehendi, back);
}

function drawLegNew(ctx, C, co, hip, f, back, a) {
  const k = back ? -0.2 : 0;
  const hx = hip[0] + (back ? -4 : 4), hy = hip[1];
  const kx = hx + f[0], ky = hy + f[1], ax = hx + f[2], ay = hy + f[3];
  const skin = shade(C.skin, k);
  const kid = C.kid, w = kid ? 15 : 20;
  if (co.type === 'pants') {
    taper(ctx, hx, hy, kx, ky, ax, ay - 4, w + 4, w, w - 3, shade(co.c1, k));
    if (!SIL) line(ctx, [[lerp(kx, ax, 0.1) + 2, lerp(ky, ay, 0.1)], [ax + 2, ay - 8]], shade(co.c1, k - 0.25), 1.4);
  } else if (co.type === 'shorts' || co.type === 'frock') {
    taper(ctx, hx, hy, kx, ky, ax, ay - 4, w + 2, w - 3, w - 6, skin);
    if (co.type === 'shorts') { const m = 0.55; seg(ctx, hx, hy - 3, lerp(hx, kx, m), lerp(hy, ky, m), w + 9, w + 8, shade(co.c1, k)); dot(ctx, hx, hy - 3, (w + 9) / 2, shade(co.c1, k)); }
  } else { // under sari / lungi: only the back leg's cloth shows
    taper(ctx, hx, hy, kx, ky, ax, ay - 4, w + 10, w + 8, w + 10, shade(co.c1, k - 0.06));
  }
  if (co.type !== 'sari' && co.type !== 'lungi' || back) foot(ctx, ax, ay, skin, !(a.sandal === 'none' || (a.sandal === 'one' && back)), kid, back);
}
function drawFootOnly(ctx, f, hx, hy, skin, sandal, C) { foot(ctx, hx + f[2], hy + f[3], skin, sandal, C.kid, false); }

// ---------- garments ----------
function borderBand(ctx, x0, y0, x1, y1, cx, cy, c1, c2) {
  curve(ctx, x0, y0, cx, cy, x1, y1, c1, 7);
  if (!SIL && c2) { ctx.save(); ctx.setLineDash([2, 5]); curve(ctx, x0, y0, cx, cy, x1, y1, c2, 3); ctx.restore(); }
}
function printDots(ctx, kind, col, x0, y0, x1, y1, seed) {
  if (SIL || !kind) return;
  const r = rand(seed || 3);
  for (let i = 0; i < 22; i++) {
    const x = lerp(x0, x1, r()), y = lerp(y0, y1, r());
    if (kind === 'dots') dot(ctx, x, y, 1.6, col);
    else if (kind === 'buti') { dot(ctx, x, y, 2.2, col); dot(ctx, x, y - 3.5, 1.1, col); }
    else { for (let p = 0; p < 4; p++) dot(ctx, x + Math.cos(p * 1.57) * 2.2, y + Math.sin(p * 1.57) * 2.2, 1.4, col); }
  }
}

function drawSkirt(ctx, c, hx, hy, fF, fB, C, a, t, torsoA, frockOnly) {
  const col = c.c1, dark = c.c2 || shade(col, -0.15);
  const w = C.hipW;
  const kF = [hx + fF[0], hy + fF[1]], aF = [hx + fF[2], hy + fF[3]];
  const kB = [hx + fB[0], hy + fB[1]], aB = [hx + fB[2], hy + fB[3]];
  const sway = Math.sin(t * 1.3) * 1.5;
  const sitting = fF[1] < C.thigh * 0.7;
  if (frockOnly) {
    const len = C.thigh * 1.0;
    const dx = (kF[0] - hx) * 0.5;
    ctx.fillStyle = col; ctx.beginPath();
    ctx.moveTo(hx - w, hy - 12); ctx.lineTo(hx + w, hy - 12);
    if (sitting) { ctx.quadraticCurveTo(kF[0] + 16, kF[1] - 20, kF[0] + 14, kF[1] + 6); ctx.lineTo(hx - w - 8, hy + 12); }
    else {
      ctx.quadraticCurveTo(hx + w + 14 + dx * 0.4, hy + len * 0.45, hx + w + 15 + dx, hy + len + sway);
      for (let i = 0; i <= 6; i++) { const k = i / 6; ctx.quadraticCurveTo(lerp(hx + w + 15 + dx, hx - w - 15 + dx * 0.3, k - 1 / 12), hy + len + 7, lerp(hx + w + 15 + dx, hx - w - 15 + dx * 0.3, k), hy + len + (i % 2 ? 2 : 0) - sway * (k - 0.5)); }
    }
    ctx.closePath(); ctx.fill();
    if (!SIL) {
      ctx.save(); ctx.clip();
      if (c.dots) printDots(ctx, 'dots', c.dots, hx - w - 14, hy - 10, hx + w + 16 + dx, hy + len + 6, 11);
      if (!sitting) { line(ctx, [[hx - 4, hy - 4], [hx - 8 + dx * 0.3, hy + len]], dark, 2); line(ctx, [[hx + 8, hy - 4], [hx + 14 + dx * 0.7, hy + len]], dark, 2); }
      ctx.restore();
      if (!sitting) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(hx - w - 12 + dx * 0.3, hy + len - 4); ctx.quadraticCurveTo(hx + dx * 0.5, hy + len + 3, hx + w + 12 + dx, hy + len - 3); ctx.stroke(); }
    }
    return;
  }
  if (sitting) {
    const lw = w * 1.55 + 8;
    taper(ctx, hx - 4, hy, kB[0], kB[1], aB[0], aB[1] - 6, lw - 6, lw - 8, 26, dark);
    ellipse(ctx, hx - 2, hy - 6, w + 2, w - 2, col);
    taper(ctx, hx, hy - 4, kF[0], kF[1], kF[0], kF[1], lw, lw, lw, col);
    const ang = Math.atan2(aF[1] - kF[1], aF[0] - kF[0]), nx = -Math.sin(ang), ny = Math.cos(ang);
    poly(ctx, [[kF[0] + nx * 16, kF[1] + ny * 16 - 10], [kF[0] - nx * 16, kF[1] - ny * 16 - 10], [aF[0] - nx * 20, aF[1] - ny * 20 - 4], [aF[0] + nx * 20, aF[1] + ny * 20 - 4]], col);
    ellipse(ctx, kF[0], kF[1] - 4, lw / 2, lw / 2 - 2, col);
    if (!SIL) {
      printDots(ctx, c.print, shade(col, c.print === 'buti' ? 0.45 : 0.3), hx - w, hy - 20, kF[0], kF[1] + 10, 5);
      curve(ctx, hx + 6, hy - 6, (hx + kF[0]) / 2, hy + 6, kF[0] - 6, kF[1] + 4, dark, 2.4);
      curve(ctx, kF[0] + 4, kF[1] + 10, kF[0] + 8, (kF[1] + aF[1]) / 2, aF[0] + 6, aF[1] - 12, dark, 2.4);
      if (c.border) borderBand(ctx, aF[0] - nx * 19, aF[1] - ny * 19 - 6, aF[0] + nx * 19, aF[1] + ny * 19 - 6, aF[0], aF[1] - 3, c.border, c.border2);
      if (c.check) { ctx.save(); ctx.globalAlpha *= 0.7; for (let k = 0.15; k < 1; k += 0.22) { const px = lerp(hx, kF[0], k), py = lerp(hy, kF[1], k); line(ctx, [[px, py - lw / 2 + 3], [px, py + lw / 2 - 3]], c.check, 2); } ctx.restore(); }
    }
    return;
  }
  const bot = Math.max(aF[1], aB[1]) - 5;
  const minX = Math.min(aF[0], aB[0]) - 18, maxX = Math.max(aF[0], aB[0]) + 18;
  ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(hx - w - 2, hy - 16); ctx.lineTo(hx + w + 1, hy - 16);
  ctx.quadraticCurveTo(Math.max(kF[0], kB[0]) + w * 0.75, (kF[1] + hy) / 2, maxX + sway, bot);
  ctx.quadraticCurveTo((minX + maxX) / 2, bot + 7, minX + sway, bot);
  ctx.quadraticCurveTo(Math.min(kF[0], kB[0]) - w * 0.85, (kB[1] + hy) / 2, hx - w - 2, hy - 16);
  ctx.closePath(); ctx.fill();
  if (SIL) return;
  ctx.save(); ctx.clip();
  // cel shadow on the back side
  ctx.fillStyle = 'rgba(40,20,30,0.12)'; ctx.fillRect(minX - 30, hy - 20, (hx - minX) * 0.55 + 20, bot - hy + 40);
  printDots(ctx, c.print, shade(col, c.print === 'buti' ? 0.45 : 0.3), minX, hy - 10, maxX, bot, 9);
  if (c.check) {
    for (let yy = hy - 6; yy < bot; yy += 16) { line(ctx, [[minX - 20, yy], [maxX + 20, yy + 3]], c.check, 2.2); }
    for (let xx = minX; xx < maxX; xx += 16) { line(ctx, [[xx, hy - 16], [xx + 2, bot + 8]], c.check, 2.2); }
    if (c.check2) for (let yy = hy + 4; yy < bot; yy += 48) line(ctx, [[minX - 20, yy], [maxX + 20, yy + 3]], c.check2, 3);
  } else {
    // front pleats fanning from the waist
    const px = hx + w * 0.45;
    for (let i = 0; i < 4; i++) {
      const ex = lerp(px - 6, maxX - 6, i / 3) + sway;
      curve(ctx, px + i * 2, hy - 6, px + i * 3 + 2, (hy + bot) / 2, ex, bot, dark, 2.2);
      curve(ctx, px + i * 2 + 3, hy, px + i * 3 + 5, (hy + bot) / 2, ex + 3, bot - 4, shade(col, 0.18), 1.2);
    }
  }
  ctx.restore();
  if (c.border) borderBand(ctx, minX + 2 + sway, bot - 5, maxX - 2 + sway, bot - 5, (minX + maxX) / 2, bot + 1, c.border, c.border2);
  if (c.type === 'lungi') line(ctx, [[hx - w, hy - 12], [hx + w + 2, hy - 12]], c.c2, 5);
}

function torsoPath(ctx, toW, C, shY, extra) {
  const sw = C.shW, wa = C.waist, hw = C.hipW, b = (C.belly || 0) + (extra || 0);
  const P = (x, y) => toW(x, y);
  const p0 = P(-hw, 0), c1 = P(-wa - 2, shY * 0.5), p1 = P(-sw * 0.92, shY + 14), c2 = P(-sw * 0.9, shY - 2), p2 = P(-sw * 0.25, shY - 3);
  const p3 = P(sw * 0.4, shY - 3), c4 = P(sw * 1.0, shY - 1), p4 = P(sw, shY + 16), c5 = P(sw * 0.95 + b * 0.4, shY * 0.55), c5b = P(hw + b, shY * 0.25), p5 = P(hw, -2), c6 = P(0, 5);
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(c1[0], c1[1], p1[0], p1[1]); ctx.quadraticCurveTo(c2[0], c2[1], p2[0], p2[1]);
  ctx.lineTo(p3[0], p3[1]); ctx.quadraticCurveTo(c4[0], c4[1], p4[0], p4[1]); ctx.bezierCurveTo(c5[0], c5[1], c5b[0], c5b[1], p5[0], p5[1]);
  ctx.quadraticCurveTo(c6[0], c6[1], p0[0], p0[1]); ctx.closePath();
}

function drawTorso(ctx, C, c, toW, hx, hy, shY, a, t, torsoA) {
  const sw = C.shW;
  const isSari = c.type === 'sari';
  const top = isSari ? c.blouse : (c.top || c.c1);
  if (isSari) {
    // midriff skin, blouse, then the sari wrap and drape
    ctx.fillStyle = shade(C.skin, -0.04); torsoPath(ctx, toW, C, shY); ctx.fill();
    ctx.save(); torsoPath(ctx, toW, C, shY); ctx.clip();
    poly(ctx, [toW(-sw - 10, shY + 34), toW(sw + 10, shY + 34), toW(sw + 10, shY - 10), toW(-sw - 10, shY - 10)], top);
    poly(ctx, [toW(-C.hipW - 10, 4), toW(C.hipW + 10, 4), toW(C.hipW + 10, -20), toW(-C.hipW - 10, -16)], c.c1);
    if (!SIL) {
      ctx.fillStyle = 'rgba(40,20,30,0.12)'; const q = [toW(-sw - 10, shY - 10), toW(-sw * 0.35, shY - 10), toW(-C.hipW * 0.3, 6), toW(-C.hipW - 12, 6)]; poly(ctx, q, 'rgba(40,20,30,0.12)');
      const pr = toW(-sw, shY), pr2 = toW(C.hipW, 0); printDots(ctx, c.print, shade(c.c1, c.print === 'buti' ? 0.45 : 0.3), Math.min(pr[0], pr2[0]), Math.min(pr[1], pr2[1]), Math.max(pr[0], pr2[0]), Math.max(pr[1], pr2[1]), 21);
      
    }
    ctx.restore();
    
    return;
  }
  ctx.fillStyle = top; torsoPath(ctx, toW, C, shY); ctx.fill();
  if (SIL) return;
  ctx.save(); torsoPath(ctx, toW, C, shY); ctx.clip();
  // stripes / prints
  if (c.stripes) for (let y = shY + 8; y < 0; y += 11) { const p1 = toW(-sw - 10, y), p2 = toW(sw + 10, y); line(ctx, [p1, p2], c.stripes, 4.5); }
  if (c.school) { /* pinafore over white shirt */ poly(ctx, [toW(-sw * 0.6, shY + 14), toW(sw * 0.7, shY + 14), toW(sw + 4, 0), toW(-sw - 4, 0)], c.c1); line(ctx, [toW(-sw * 0.45, shY), toW(-sw * 0.5, shY + 16)], c.c1, 4); line(ctx, [toW(sw * 0.55, shY), toW(sw * 0.6, shY + 16)], c.c1, 4); }
  if (c.dots) printDots(ctx, 'dots', c.dots, ...toW(-sw, shY), ...toW(sw, 0), 4);
  // back-side cel shadow
  poly(ctx, [toW(-sw - 12, shY - 6), toW(-sw * 0.4, shY - 6), toW(-C.hipW * 0.35, 4), toW(-C.hipW - 12, 4)], 'rgba(40,20,20,0.13)');
  ctx.restore();
  const tt = c.topType;
  if (tt === 'shirt' || tt === 'fatua') {
    const dk = shade(top, -0.28);
    const n0 = toW(sw * 0.32, shY - 2), n1 = toW(sw * 0.5, -6); line(ctx, [n0, n1], dk, 1.8);
    for (let i = 1; i < 4; i++) { const b = toW(sw * 0.45, shY + 6 + (-shY - 14) * i / 4); dot(ctx, b[0] + 3, b[1], 2, shade(top, -0.18)); }
    if (tt === 'shirt') {
      poly(ctx, [toW(-sw * 0.25, shY - 4), toW(sw * 0.15, shY + 12), toW(sw * 0.1, shY - 2)], shade(top, 0.12));
      poly(ctx, [toW(sw * 0.35, shY - 4), toW(sw * 0.55, shY + 13), toW(sw * 0.75, shY - 1)], shade(top, 0.12));
      const pk = [toW(-sw * 0.25, shY + 20), toW(sw * 0.15, shY + 20), toW(sw * 0.15, shY + 34), toW(-sw * 0.25, shY + 34)]; ctx.strokeStyle = dk; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(...pk[0]); for (const p of pk.slice(1)) ctx.lineTo(...p); ctx.closePath(); ctx.stroke();
      if (c.type === 'pants') { const w1 = toW(-C.hipW, -3), w2 = toW(C.hipW + 1, -3); line(ctx, [w1, w2], '#3a2a20', 5); const bk = toW(C.hipW * 0.55, -3); ctx.fillStyle = '#d9b04a'; ctx.fillRect(bk[0] - 3, bk[1] - 3, 6, 6); }
    } else { const sl = toW(sw * 0.3, shY - 2); ellipse(ctx, sl[0] + 1, sl[1] + 5, 6, 7, shade(C.skin, -0.06)); }
  }
  if (tt === 'tee') {
    const n = toW(sw * 0.3, shY - 1); ellipse(ctx, n[0], n[1] + 2, 7, 4.5, shade(top, -0.25));
    if (c.star) { const s = toW(sw * 0.25, shY * 0.55); ctx.fillStyle = c.star; ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 3.2 : 7.5, an = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(s[0] + Math.cos(an) * r, s[1] + Math.sin(an) * r); } ctx.closePath(); ctx.fill(); }
    if (c.duck) { const s = toW(sw * 0.3, shY * 0.55); ellipse(ctx, s[0], s[1], 6, 4.5, '#f39a2c'); ellipse(ctx, s[0] + 4, s[1] - 4, 3.5, 3.5, '#f39a2c'); }
  }
  if (c.type === 'frock') { const c1 = toW(-sw * 0.6, shY + 1), c2 = toW(sw * 0.8, shY + 1); ellipse(ctx, (c1[0] + c2[0]) / 2, c1[1] + 3, sw * 0.75, 6, c.collar || '#fff'); dot(ctx, (c1[0] + c2[0]) / 2 + 2, c1[1] + 8, 2.6, '#e23d6d'); }
  if (c.type === 'shorts' && !c.school) { const k1 = toW(-C.hipW, -2), k2 = toW(C.hipW, -2); line(ctx, [k1, k2], shade(c.c1, -0.2), 4); }
  if (a.gamchha) { const g1 = toW(-sw, shY + 2), g2 = toW(sw * 0.6, shY - 2), g3 = toW(sw * 0.75, shY + 44); poly(ctx, [g1, g2, g3, [g3[0] - 13, g3[1]], toW(-sw + 4, shY + 22)], '#c23b3b'); line(ctx, [[g2[0], g2[1] + 9], [g3[0] - 4, g3[1] - 7]], '#f2d35a', 2); line(ctx, [[g2[0] - 6, g2[1] + 8], [g3[0] - 10, g3[1] - 7]], '#2c6e3a', 2); }
}

function drawAnchalFront(ctx, C, c, toW, shY, a, t) {
  // the pallu: covers the front of the body from the shoulder to the waist, border running diagonally
  const sw = C.shW, hw = C.hipW, b = C.belly || 0, old = C.eyes === 'old';
  const S1 = toW(-sw * (old ? 0.8 : 0.55), shY + 3), S2 = toW(sw * 0.3, shY - 5), cS = toW(-sw * 0.1, shY - 9);
  const F1 = toW(sw + 3, shY + 18), cF = toW(sw + 5, shY - 1), d1 = toW(sw + 3 + b, shY * 0.55), d2 = toW(hw + 3 + b, shY * 0.22), F2 = toW(hw + 3, -16);
  const Wp = toW(-hw * (old ? 0.85 : 0.2), -8), cW = toW(-sw * (old ? 0.7 : 0.3), shY * 0.45);
  const path = () => { ctx.beginPath(); ctx.moveTo(...S1); ctx.quadraticCurveTo(cS[0], cS[1], S2[0], S2[1]); ctx.quadraticCurveTo(cF[0], cF[1], F1[0], F1[1]); ctx.bezierCurveTo(d1[0], d1[1], d2[0], d2[1], F2[0], F2[1]); ctx.lineTo(...Wp); ctx.quadraticCurveTo(cW[0], cW[1], S1[0], S1[1]); ctx.closePath(); };
  ctx.fillStyle = shade(c.c1, 0.04); path(); ctx.fill();
  if (SIL) return;
  ctx.save(); path(); ctx.clip();
  printDots(ctx, c.print, shade(c.c1, c.print === 'buti' ? 0.45 : 0.3), Math.min(S1[0], Wp[0]) - 10, S2[1] - 5, Math.max(F1[0], F2[0]) + 10, F2[1] + 5, 31);
  for (const k of [0.35, 0.65]) { const p0 = [lerp(S1[0], S2[0], k), lerp(S1[1], S2[1], k)], p1 = [lerp(Wp[0], F2[0], k), lerp(Wp[1], F2[1], k)]; curve(ctx, p0[0], p0[1], (p0[0] + p1[0]) / 2 + 4, (p0[1] + p1[1]) / 2, p1[0], p1[1], c.c2, 1.8); }
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(...Wp); ctx.quadraticCurveTo(cW[0], cW[1], S1[0], S1[1]);
  ctx.strokeStyle = c.border; ctx.lineWidth = 6.5; ctx.stroke(); ctx.save(); ctx.setLineDash([2, 5]); ctx.strokeStyle = c.border2 || c.border; ctx.lineWidth = 2.6; ctx.stroke(); ctx.restore();
}

// ---------- heads ----------
function headShape(ctx, R, type, col) {
  ctx.fillStyle = col; ctx.beginPath();
  switch (type) {
    case 'old': ctx.ellipse(0, 0, R * 0.95, R, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(R * 0.2, R * 0.36, R * 0.74, R * 0.6, 0, 0, TAU); break;
    case 'square': ctx.ellipse(0, -R * 0.08, R * 0.96, R * 0.94, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.roundRect(-R * 0.62, -R * 0.1, R * 1.52, R * 1.05, R * 0.42); break;
    case 'oval': ctx.ellipse(0, -R * 0.02, R * 0.9, R * 1.04, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(R * 0.22, R * 0.42, R * 0.64, R * 0.6, 0, 0, TAU); break;
    case 'heart': ctx.ellipse(0, -R * 0.05, R * 0.94, R * 0.98, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(R * 0.26, R * 0.46, R * 0.56, R * 0.52, 0.2, 0, TAU); break;
    case 'round': ctx.ellipse(0, 0, R, R, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(R * 0.2, R * 0.3, R * 0.8, R * 0.7, 0, 0, TAU); break;
    default: ctx.ellipse(0, -R * 0.04, R * 1.02, R * 0.98, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(R * 0.28, R * 0.36, R * 0.7, R * 0.62, 0, 0, TAU);
  }
  ctx.fill();
}

function drawHead(ctx, C, a, t, extra) {
  const R = C.headR, skin = C.skin, hs = C.hairStyle, cs = C.costume;
  const ghom = a.ghomta > 0.5 && cs.type === 'sari';
  // ---------------- behind the head ----------------
  if (hs === 'neela' && !ghom) { ellipse(ctx, -R * 0.86, -R * 0.08, R * 0.46, R * 0.44, C.hair); if (!SIL) { curve(ctx, -R * 1.1, -R * 0.2, -R * 0.86, -R * 0.42, -R * 0.62, -R * 0.2, '#3a2a26', 2); dot(ctx, -R * 1.18, -R * 0.38, R * 0.15, '#f0c04a'); for (let i = 0; i < 5; i++) dot(ctx, -R * 1.18 + Math.cos(i * 1.26) * R * 0.16, -R * 0.38 + Math.sin(i * 1.26) * R * 0.16, R * 0.1, '#e8e2d6'); } }
  if (hs === 'shiuli' && !ghom) { ellipse(ctx, -R * 0.82, R * 0.12, R * 0.44, R * 0.4, C.hair); }
  if (hs === 'mitu') {
    const sw = Math.sin(t * 2 + extra.seed) * 3;
    for (const off of [0, 0.3]) { const bx = -R * (0.62 + off * 0.5), by = R * (0.15 + off * 0.2);
      for (let i = 0; i < 5; i++) ellipse(ctx, bx - i * 1.2 + sw * i / 5, by + i * R * 0.24, R * 0.15, R * 0.14, C.hair);
      ellipse(ctx, bx - 6 + sw, by + R * 1.26, R * 0.14, R * 0.09, '#e0335f'); ellipse(ctx, bx + 4 + sw, by + R * 1.24, R * 0.14, R * 0.09, '#e0335f'); }
  }
  if (ghom) {
    ctx.fillStyle = shade(cs.c1, -0.05); ctx.beginPath();
    ctx.moveTo(-R * 1.15, R * 1.45); ctx.quadraticCurveTo(-R * 1.42, -R * 0.55, -R * 0.35, -R * 1.2);
    ctx.quadraticCurveTo(R * 0.5, -R * 1.36, R * 0.66, -R * 0.82); ctx.lineTo(R * 0.2, -R * 0.4);
    ctx.quadraticCurveTo(-R * 0.4, R * 0.3, -R * 0.1, R * 1.45); ctx.closePath(); ctx.fill();
  }
  // ---------------- face ----------------
  headShape(ctx, R, C.head, skin);
  if (!SIL) { // soft cel shade on the far side + under the hair line
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, R * 1.02, R * 1.02, 0, 0, TAU); ctx.clip();
    ctx.fillStyle = 'rgba(120,50,30,0.09)'; ctx.beginPath(); ctx.ellipse(-R * 1.05, R * 0.1, R * 0.45, R * 1.1, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
  // ---------------- hair (front) ----------------
  ctx.fillStyle = C.hair;
  const hairBack = () => { ctx.beginPath(); ctx.moveTo(R * 0.6, -R * 0.75); ctx.quadraticCurveTo(-R * 0.2, -R * 1.25, -R * 0.96, -R * 0.45); ctx.quadraticCurveTo(-R * 1.08, R * 0.25, -R * 0.68, R * 0.62); ctx.quadraticCurveTo(-R * 0.5, R * 0.25, -R * 0.4, -R * 0.05); ctx.closePath(); ctx.fill(); };
  if (hs === 'neela' || hs === 'shiuli') {
    if (!ghom) {
      hairBack();
      ctx.beginPath(); ctx.moveTo(R * 0.86, -R * 0.36);
      ctx.quadraticCurveTo(R * 0.78, -R * 1.12, -R * 0.1, -R * 1.08);
      ctx.quadraticCurveTo(-R * 0.5, -R * 1.02, -R * 0.62, -R * 0.6);
      if (hs === 'neela') { ctx.quadraticCurveTo(-R * 0.1, -R * 0.62, R * 0.25, -R * 0.78); ctx.quadraticCurveTo(R * 0.6, -R * 0.58, R * 0.86, -R * 0.36); }
      else { ctx.quadraticCurveTo(-R * 0.2, -R * 0.72, R * 0.08, -R * 0.98); ctx.quadraticCurveTo(R * 0.5, -R * 0.72, R * 0.86, -R * 0.36); }
      ctx.fill();
      if (!SIL) { curve(ctx, R * 0.1, -R * 1.0, -R * 0.4, -R * 0.95, -R * 0.75, -R * 0.4, 'rgba(255,255,255,0.18)', 2.5); curve(ctx, R * 0.45, -R * 0.95, R * 0.1, -R * 1.05, -R * 0.3, -R * 0.98, 'rgba(255,255,255,0.12)', 2); }
    } else { ctx.beginPath(); ctx.moveTo(R * 0.72, -R * 0.52); ctx.quadraticCurveTo(R * 0.2, -R * 0.82, -R * 0.35, -R * 0.45); ctx.quadraticCurveTo(-R * 0.05, -R * 0.6, R * 0.72, -R * 0.52); ctx.fill(); }
  } else if (hs === 'dadi') {
    if (!ghom) { hairBack(); ellipse(ctx, -R * 0.85, -R * 0.1, R * 0.34, R * 0.32, C.hair); }
    ctx.beginPath(); ctx.moveTo(R * 0.74, -R * 0.5); ctx.quadraticCurveTo(R * 0.2, -R * 0.86, -R * 0.4, -R * 0.42); ctx.quadraticCurveTo(-R * 0.05, -R * 0.62, R * 0.74, -R * 0.5); ctx.fill();
    if (!SIL) { curve(ctx, R * 0.6, -R * 0.56, R * 0.2, -R * 0.76, -R * 0.2, -R * 0.5, '#c9c4b8', 1.4); }
  } else if (hs === 'jamal' || hs === 'sohel' || hs === 'roni') {
    ctx.beginPath(); ctx.moveTo(R * 0.82, -R * 0.42);
    if (hs === 'sohel') { ctx.quadraticCurveTo(R * 1.05, -R * 1.2, R * 0.05, -R * 1.22); ctx.quadraticCurveTo(-R * 0.9, -R * 1.18, -R * 1.0, -R * 0.3); }
    else if (hs === 'roni') { const sp = [[R * 0.7, -R * 1.05], [R * 0.45, -R * 1.28], [R * 0.15, -R * 1.12], [-R * 0.15, -R * 1.3], [-R * 0.42, -R * 1.1], [-R * 0.75, -R * 1.18], [-R * 0.82, -R * 0.82], [-R * 1.08, -R * 0.62]]; for (const p of sp) ctx.lineTo(p[0], p[1]); ctx.lineTo(-R * 1.0, -R * 0.2); }
    else { ctx.quadraticCurveTo(R * 0.9, -R * 1.08, R * 0.0, -R * 1.1); ctx.quadraticCurveTo(-R * 1.02, -R * 1.02, -R * 0.98, -R * 0.25); }
    ctx.quadraticCurveTo(-R * 0.95, R * 0.35, -R * 0.62, R * 0.4); ctx.quadraticCurveTo(-R * 0.5, R * 0.0, -R * 0.36, -R * 0.24);
    if (hs === 'sohel') { ctx.quadraticCurveTo(R * 0.0, -R * 0.66, R * 0.4, -R * 0.62); ctx.quadraticCurveTo(R * 0.7, -R * 0.66, R * 0.82, -R * 0.42); }
    else if (hs === 'jamal') { ctx.quadraticCurveTo(R * 0.15, -R * 0.74, R * 0.5, -R * 0.72); ctx.quadraticCurveTo(R * 0.72, -R * 0.62, R * 0.82, -R * 0.42); }
    else { ctx.quadraticCurveTo(R * 0.2, -R * 0.6, R * 0.82, -R * 0.42); }
    ctx.fill();
    if (!SIL) {
      if (hs === 'jamal') { ctx.fillStyle = 'rgba(210,210,210,0.75)'; ctx.beginPath(); ctx.ellipse(-R * 0.48, -R * 0.04, R * 0.08, R * 0.2, 0.2, 0, TAU); ctx.fill(); curve(ctx, R * 0.6, -R * 0.82, R * 0.1, -R * 0.98, -R * 0.4, -R * 0.82, 'rgba(255,255,255,0.15)', 2); }
      if (hs === 'sohel') { curve(ctx, R * 0.75, -R * 0.9, R * 0.2, -R * 1.18, -R * 0.4, -R * 1.0, 'rgba(255,255,255,0.18)', 2.5); }
    }
  } else if (hs === 'mitu') {
    hairBack();
    ctx.beginPath(); ctx.moveTo(R * 0.88, -R * 0.3); ctx.quadraticCurveTo(R * 0.9, -R * 1.1, -R * 0.05, -R * 1.1); ctx.quadraticCurveTo(-R * 0.75, -R * 1.05, -R * 0.75, -R * 0.4);
    ctx.lineTo(-R * 0.3, -R * 0.45); for (let i = 0; i < 5; i++) { ctx.quadraticCurveTo(-R * 0.18 + i * R * 0.24, -R * 0.38, -R * 0.06 + i * R * 0.24, -R * 0.52); } ctx.closePath(); ctx.fill();
    if (!SIL) { dot(ctx, -R * 0.55, -R * 0.98, R * 0.12, '#e0335f'); curve(ctx, R * 0.5, -R * 0.96, 0, -R * 1.06, -R * 0.4, -R * 0.9, 'rgba(255,255,255,0.18)', 2.5); }
  } else if (hs === 'babu' || hs === 'babyT') {
    ctx.beginPath(); ctx.moveTo(R * 0.7, -R * 0.62); ctx.quadraticCurveTo(R * 0.3, -R * 1.1, -R * 0.35, -R * 1.02); ctx.quadraticCurveTo(-R * 1.02, -R * 0.82, -R * 0.98, -R * 0.1); ctx.quadraticCurveTo(-R * 0.85, R * 0.25, -R * 0.62, R * 0.22); ctx.quadraticCurveTo(-R * 0.45, -R * 0.3, -R * 0.1, -R * 0.62); ctx.quadraticCurveTo(R * 0.3, -R * 0.75, R * 0.7, -R * 0.62); ctx.fill();
    // the signature curl on top
    ctx.strokeStyle = C.hair; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-R * 0.15, -R * 1.0); ctx.quadraticCurveTo(-R * 0.05, -R * 1.38, R * 0.32, -R * 1.3); ctx.quadraticCurveTo(R * 0.5, -R * 1.2, R * 0.34, -R * 1.1); ctx.quadraticCurveTo(R * 0.22, -R * 1.08, R * 0.26, -R * 1.18); ctx.stroke();
    if (a.braid > 0.01) { ctx.save(); ctx.globalAlpha *= clamp(a.braid, 0, 1); ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(-R * 0.3, -R * 1.0); ctx.quadraticCurveTo(-R * 0.3, -R * 1.45, -R * 0.08, -R * 1.42); ctx.stroke(); ellipse(ctx, -R * 0.06, -R * 1.4, 4.5, 3.5, '#e0335f'); ctx.restore(); }
  }
  if (a.bean > 0.5) { curve(ctx, -R * 0.18, -R * 0.92, -R * 0.55, -R * 0.1, -R * 0.62, R * 0.78, '#4f9a32', 5); dot(ctx, -R * 0.18, -R * 0.93, 3, '#7cb554'); }
  // ear
  ellipse(ctx, -R * 0.5, R * 0.1, R * 0.15, R * 0.21, shade(skin, -0.04));
  if (!SIL) { curve(ctx, -R * 0.46, -R * 0.02, -R * 0.58, R * 0.1, -R * 0.46, R * 0.2, shade(skin, -0.28), 1.6); if (C.earring) dot(ctx, -R * 0.5, R * 0.35, 3.2, '#f2cd5c'); }
  // ghomta front edge framing the face
  if (ghom) {
    ctx.fillStyle = cs.c1; ctx.beginPath();
    ctx.moveTo(-R * 0.62, R * 1.25); ctx.quadraticCurveTo(-R * 0.78, -R * 0.42, -R * 0.2, -R * 0.98);
    ctx.quadraticCurveTo(R * 0.45, -R * 1.28, R * 0.75, -R * 0.74); ctx.lineTo(R * 0.62, -R * 0.62);
    ctx.quadraticCurveTo(R * 0.1, -R * 0.94, -R * 0.32, -R * 0.56); ctx.quadraticCurveTo(-R * 0.58, R * 0.1, -R * 0.36, R * 1.25); ctx.closePath(); ctx.fill();
    if (!SIL) { ctx.beginPath(); ctx.moveTo(-R * 0.44, R * 1.15); ctx.quadraticCurveTo(-R * 0.62, -R * 0.16, -R * 0.16, -R * 0.8); ctx.quadraticCurveTo(R * 0.3, -R * 1.07, R * 0.66, -R * 0.68); ctx.strokeStyle = cs.border; ctx.lineWidth = 5.5; ctx.stroke(); ctx.save(); ctx.setLineDash([2, 5]); ctx.strokeStyle = cs.border2; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); }
  }
  if (SIL) return;
  drawFace(ctx, C, a, t, extra);
}

function drawFace(ctx, C, a, t, extra) {
  const R = C.headR, skin = C.skin;
  const talk = extra.talk || 0;
  const style = C.eyes;
  const kid = style === 'kid' || style === 'girl' || style === 'baby';
  const lx = a.lookX * R * 0.07, ly = a.lookY * R * 0.07;
  const eyeY = kid ? R * 0.08 : R * 0.0;
  const eyeX = kid ? [-R * 0.08, R * 0.42] : [-R * 0.04, R * 0.44];
  const ew = R * ({ baby: 0.2, kid: 0.19, girl: 0.2, woman: 0.185, man: 0.17, old: 0.155 }[style]);
  const eh = R * ({ baby: 0.25, kid: 0.24, girl: 0.25, woman: 0.2, man: 0.17, old: 0.14 }[style]);
  const blink = extra.blink;
  const eo = [clamp(a.eyeL * blink, 0, 1.3), clamp(a.eyeR * blink, 0, 1.3)];
  const INKc = '#2a1810';
  for (let i = 0; i < 2; i++) {
    const x = eyeX[i], sc = i === 0 ? 0.82 : 1, w = ew * sc, open = eo[i];
    if (a.laugh > 0.5) { curve(ctx, x - w, eyeY + 3, x, eyeY - eh * 1.25, x + w, eyeY + 3, INKc, 3); continue; }
    if (open < 0.14) { curve(ctx, x - w, eyeY + 1, x, eyeY + eh * 0.6, x + w, eyeY + 1, INKc, 2.8); if (style === 'woman' || style === 'girl') line(ctx, [[x + w, eyeY + 1], [x + w + 4, eyeY - 2]], INKc, 1.6); continue; }
    const hh = eh * open;
    // almond / round sclera
    ctx.fillStyle = '#fdf9f1'; ctx.beginPath();
    if (kid) ctx.ellipse(x, eyeY, w, hh, 0, 0, TAU);
    else { ctx.moveTo(x - w, eyeY + hh * 0.1); ctx.quadraticCurveTo(x - w * 0.1, eyeY - hh * 1.5, x + w, eyeY - hh * 0.1); ctx.quadraticCurveTo(x + w * 0.1, eyeY + hh * 1.3, x - w, eyeY + hh * 0.1); }
    ctx.fill();
    ctx.save(); ctx.clip();
    const ir = Math.min(w * 0.72, eh * 0.85);
    dot(ctx, x + lx + R * 0.02, eyeY + ly + hh * 0.06, ir, '#5a3420');
    dot(ctx, x + lx + R * 0.02, eyeY + ly + hh * 0.06, ir * 0.55, '#1a0d07');
    dot(ctx, x + lx + R * 0.02 + ir * 0.35, eyeY + ly - ir * 0.35, ir * 0.3, '#ffffff');
    dot(ctx, x + lx + R * 0.02 - ir * 0.3, eyeY + ly + ir * 0.35, ir * 0.13, '#ffffff');
    ctx.fillStyle = 'rgba(80,40,20,0.2)'; ctx.fillRect(x - w - 2, eyeY - hh - 2, w * 2 + 4, hh * 0.45);
    ctx.restore();
    // upper lid: thick ink line
    ctx.strokeStyle = INKc; ctx.lineWidth = style === 'old' ? 2.2 : 3; ctx.lineCap = 'round'; ctx.beginPath();
    if (kid) ctx.ellipse(x, eyeY, w, hh, 0, Math.PI * 1.05, Math.PI * 1.95);
    else { ctx.moveTo(x - w, eyeY + hh * 0.1); ctx.quadraticCurveTo(x - w * 0.1, eyeY - hh * 1.5, x + w, eyeY - hh * 0.1); }
    ctx.stroke();
    if (style === 'woman' || style === 'girl') { line(ctx, [[x + w * 0.9, eyeY - hh * 0.3], [x + w * 1.35, eyeY - hh * 0.75]], INKc, 2); line(ctx, [[x + w * 0.6, eyeY - hh * 0.75], [x + w * 0.9, eyeY - hh * 1.2]], INKc, 1.6); }
    if (style === 'old') { curve(ctx, x - w * 1.1, eyeY - hh * 1.1, x, eyeY - hh * 2.1, x + w * 1.1, eyeY - hh * 1.0, 'rgba(90,45,25,0.55)', 1.5); curve(ctx, x - w * 0.8, eyeY + hh * 1.3, x, eyeY + hh * 2, x + w * 0.8, eyeY + hh * 1.3, 'rgba(90,45,25,0.4)', 1.3); }
    else if (!kid) curve(ctx, x - w * 0.7, eyeY - hh * 1.35, x, eyeY - hh * 1.85, x + w * 0.8, eyeY - hh * 1.15, 'rgba(90,45,25,0.35)', 1.2);
    // brows (thick tapered), emotion: brow>0 worried, <0 cross
    const inner = i === 0 ? 1 : -1;
    const by = eyeY - eh - R * (kid ? 0.16 : style === 'woman' ? 0.2 : 0.14);
    const bx1 = x - w * 1.15, bx2 = x + w * 1.2;
    const innerX = inner > 0 ? bx2 : bx1, outerX = inner > 0 ? bx1 : bx2;
    const innerY = by - a.brow * R * 0.12, outerY = by + Math.max(0, a.brow) * R * 0.03 + 1;
    const bw = { man: 4.6, old: 3.4, woman: 2.5, girl: 2.8, kid: 3.8, baby: 3 }[style] * (i === 0 ? 0.85 : 1);
    ctx.fillStyle = C.brow; ctx.beginPath(); ctx.moveTo(outerX, outerY); ctx.quadraticCurveTo(x, by - R * 0.08 - a.brow * R * 0.04 - bw * 0.5, innerX, innerY - bw * 0.5); ctx.lineTo(innerX, innerY + bw * 0.5); ctx.quadraticCurveTo(x, by - R * 0.08 - a.brow * R * 0.04 + bw * 0.5, outerX, outerY + 1); ctx.closePath(); ctx.fill();
  }
  if (C.eyes === 'old') { // laugh lines and crow's feet
    const xr = eyeX[1] + ew + 3; line(ctx, [[xr, eyeY - 3], [xr + 6, eyeY - 7]], 'rgba(90,45,25,0.5)', 1.4); line(ctx, [[xr, eyeY + 2], [xr + 7, eyeY + 3]], 'rgba(90,45,25,0.5)', 1.4);
    curve(ctx, R * 0.44, R * 0.4, R * 0.36, R * 0.56, R * 0.5, R * 0.7, 'rgba(90,45,25,0.45)', 1.5);
  }
  if (a.glasses > 0.5) {
    const gc = a.char.startsWith('mitu') ? '#c0305a' : '#3a2a20';
    ctx.strokeStyle = gc; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(eyeX[0] - ew * 1.5, eyeY - ew * 1.25, ew * 3, ew * 2.5, ew * 0.9); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(eyeX[1] - ew * 1.6, eyeY - ew * 1.35, ew * 3.2, ew * 2.7, ew * 0.9); ctx.stroke();
    line(ctx, [[eyeX[0] + ew * 1.5, eyeY - 2], [eyeX[1] - ew * 1.6, eyeY - 2]], gc, 2.4); line(ctx, [[eyeX[0] - ew * 1.5, eyeY - 1], [-R * 0.42, eyeY - 4]], gc, 2.4);
  }
  // nose
  const nk = C.nose, nc = shade(skin, -0.34);
  if (nk === 'button') { ellipse(ctx, R * 0.6, R * 0.32, R * 0.12, R * 0.09, shade(skin, -0.1)); dot(ctx, R * 0.56, R * 0.35, 1.7, nc); }
  else if (nk === 'broad') { curve(ctx, R * 0.52, R * 0.04, R * 0.84, R * 0.32, R * 0.58, R * 0.38, nc, 2.8); curve(ctx, R * 0.58, R * 0.38, R * 0.46, R * 0.4, R * 0.42, R * 0.32, nc, 2.4); }
  else if (nk === 'long') { curve(ctx, R * 0.46, R * 0.0, R * 0.78, R * 0.3, R * 0.54, R * 0.36, nc, 2.5); dot(ctx, R * 0.5, R * 0.33, 1.6, nc); }
  else if (nk === 'old') { curve(ctx, R * 0.48, R * 0.06, R * 0.8, R * 0.34, R * 0.52, R * 0.38, nc, 2.5); }
  else { curve(ctx, R * 0.5, R * 0.1, R * 0.7, R * 0.32, R * 0.52, R * 0.35, nc, 2.3); }
  if (C.nosepin) dot(ctx, R * 0.6, R * 0.31, 2.5, '#f6d56a');
  // cheeks
  ellipse(ctx, R * 0.66, R * 0.42, R * 0.15, R * 0.09, `rgba(228,96,86,${(kid ? 0.3 : 0.14) + a.cheek * 0.35})`);
  ellipse(ctx, -R * 0.12, R * 0.4, R * 0.11, R * 0.07, `rgba(228,96,86,${(kid ? 0.22 : 0.08) + a.cheek * 0.3})`);
  if (C.stubble) { ctx.fillStyle = 'rgba(60,40,30,0.16)'; ctx.beginPath(); ctx.ellipse(R * 0.3, R * 0.64, R * 0.55, R * 0.3, 0, 0, TAU); ctx.fill(); }
  // mouth
  const mx = R * 0.34, my = kid ? R * 0.62 : R * 0.6;
  const open = clamp(a.mouth + talk, 0, 1), sm = a.smile, mw = R * (0.2 + Math.max(0, sm) * 0.06);
  if (C.mustache) { ctx.fillStyle = C.hair; ctx.beginPath(); ctx.moveTo(R * 0.04, R * 0.52 - sm * 2); ctx.quadraticCurveTo(R * 0.34, R * 0.36, R * 0.66, R * 0.5 - sm * 2); ctx.quadraticCurveTo(R * 0.52, R * 0.56, R * 0.34, R * 0.51); ctx.quadraticCurveTo(R * 0.18, R * 0.57, R * 0.04, R * 0.52 - sm * 2); ctx.fill(); }
  if (open > 0.06) {
    ctx.fillStyle = '#5c1d18'; ctx.beginPath(); ctx.moveTo(mx - mw, my - sm * 3); ctx.quadraticCurveTo(mx, my + sm * 4 - 2, mx + mw, my - sm * 3); ctx.quadraticCurveTo(mx, my + R * 0.36 * open + Math.max(0, sm) * 5, mx - mw, my - sm * 3); ctx.fill();
    ctx.save(); ctx.clip();
    if (C.eyes !== 'old' && C.eyes !== 'baby') { ctx.fillStyle = '#fbf6ee'; ctx.fillRect(mx - mw, my - sm * 3 - 4, mw * 2, 5 + open * 2); }
    if (open > 0.25) ellipse(ctx, mx + 2, my + R * 0.24 * open + 2, mw * 0.55, R * 0.09 * open + 2, '#d2665a');
    ctx.restore();
    ctx.strokeStyle = C.lips || INKc; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(mx - mw, my - sm * 3); ctx.quadraticCurveTo(mx, my + sm * 4 - 2, mx + mw, my - sm * 3); ctx.quadraticCurveTo(mx, my + R * 0.36 * open + Math.max(0, sm) * 5, mx - mw, my - sm * 3); ctx.stroke();
  } else {
    if (C.lips) { ctx.fillStyle = C.lips; ctx.beginPath(); ctx.moveTo(mx - mw * 0.9, my - sm * 4); ctx.quadraticCurveTo(mx, my + sm * 7 + 5, mx + mw * 0.9, my - sm * 4); ctx.quadraticCurveTo(mx, my + sm * 6 - 2, mx - mw * 0.9, my - sm * 4); ctx.fill(); }
    curve(ctx, mx - mw, my - sm * 4, mx, my + sm * 7, mx + mw, my - sm * 4, '#4a1d16', 2.6);
    if (sm > 0.3) { line(ctx, [[mx + mw, my - sm * 4], [mx + mw + 2.5, my - sm * 4 - 2]], '#4a1d16', 1.8); }
  }
  if (a.tear > 0.01) {
    ctx.save(); ctx.globalAlpha *= clamp(a.tear, 0, 1);
    const tx = eyeX[1] - 2, ty = eyeY + eh;
    ctx.fillStyle = 'rgba(170,220,250,0.95)'; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + 5, ty + 16 * a.tear, tx, ty + 21 * a.tear); ctx.quadraticCurveTo(tx - 5, ty + 16 * a.tear, tx, ty); ctx.fill();
    ctx.strokeStyle = 'rgba(60,110,160,0.6)'; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  }
}
