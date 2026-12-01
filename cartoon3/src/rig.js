// ===== v3 characters: realistic proportions, 3/4-front bodies, calm natural faces, muted palette, soft 2.5D shading =====
'use strict';
function _rgb(c) { if (c[0] === '#') { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; } return c.match(/[\d.]+/g).map(Number).slice(0, 3); }
function shade(c, k) { let [r, g, b] = _rgb(c); if (k < 0) { r *= 1 + k; g *= 1 + k; b *= 1 + k; } else { r += (255 - r) * k; g += (255 - g) * k; b += (255 - b) * k; } return `rgb(${r | 0},${g | 0},${b | 0})`; }
function rgba(c, a) { const [r, g, b] = _rgb(c); return `rgba(${r | 0},${g | 0},${b | 0},${a})`; }

// ---------- the cast (muted, earthy palette) ----------
const DESIGN = {
  dadi: { headR: 21, face: 'old', skin: '#b98662', hair: '#e9e4da', hairStyle: 'dadi', brow: '#cfc6b6',
    shW: 21, waist: 19, hipW: 23, belly: 2, torso: 84, neck: 8, hunch: 9, uarm: 44, farm: 40,
    costume: { type: 'sari', c1: '#eee7d8', c2: '#cfc5b0', border: '#8e3a35', blouse: '#e2d8c4' }, defaults: { ghomta: 1 } },
  jamal: { headR: 22.5, face: 'man', skin: '#a37350', hair: '#231a15', hairStyle: 'jamal', brow: '#231a15', mustache: true, stubble: true,
    shW: 28, waist: 25, hipW: 25, belly: 6, torso: 102, neck: 11, uarm: 54, farm: 50,
    costume: { type: 'lungi', c1: '#4c5f80', c2: '#3a4a66', check: 'rgba(170,190,220,0.45)', top: '#e8e1d0', topType: 'fatua' } },
  sohel: { headR: 21.5, face: 'young', skin: '#ad7b55', hair: '#1d1612', hairStyle: 'sohel', brow: '#1d1612',
    shW: 26, waist: 21, hipW: 22, belly: 0, torso: 100, neck: 12, uarm: 52, farm: 49,
    costume: { type: 'pants', c1: '#4a4a52', top: '#8fa9b8', topType: 'shirt' } },
  neela: { headR: 20.5, face: 'woman', skin: '#bf8f69', hair: '#1c1411', hairStyle: 'neela', brow: '#2a1d17', lips: '#a3584f', nosepin: true,
    shW: 20, waist: 16, hipW: 22, belly: 0, torso: 90, neck: 11, uarm: 47, farm: 44,
    costume: { type: 'sari', c1: '#4f8784', c2: '#3c6a67', border: '#c99a4a', blouse: '#c48a3e' }, defaults: { ghomta: 0 } },
  shiuli: { headR: 21, face: 'woman', skin: '#a8785a', hair: '#1e1612', hairStyle: 'shiuli', brow: '#2a1d17', lips: '#94534a', nosepin: true,
    shW: 22, waist: 20, hipW: 25, belly: 3, torso: 90, neck: 10, uarm: 47, farm: 44,
    costume: { type: 'sari', c1: '#9c5a5e', c2: '#7c4448', border: '#c99a4a', blouse: '#6b5079' }, defaults: { ghomta: 0 } },
  roni: { headR: 19, face: 'kid', skin: '#a87a55', hair: '#1f1712', hairStyle: 'roni', brow: '#1f1712', kid: true,
    shW: 18, waist: 16, hipW: 17, belly: 0, torso: 68, neck: 8, uarm: 36, farm: 34,
    costume: { type: 'shorts', c1: '#4a5470', top: '#b8645a', topType: 'tee' } },
  mitu: { headR: 18.5, face: 'girl', skin: '#bb8d68', hair: '#1f1612', hairStyle: 'mitu', brow: '#2a1d17', kid: true,
    shW: 15.5, waist: 14, hipW: 15, belly: 0, torso: 57, neck: 7, uarm: 30, farm: 29,
    costume: { type: 'frock', c1: '#c98b8e', c2: '#ad7275', top: '#c98b8e', collar: '#efe6d8' } },
  babu: { headR: 18, face: 'baby', skin: '#c3926b', hair: '#251b15', hairStyle: 'babu', brow: '#3a2a20', kid: true,
    shW: 12.5, waist: 12.5, hipW: 12, belly: 3, torso: 40, neck: 4, uarm: 21, farm: 19,
    costume: { type: 'shorts', c1: '#b48a4e', top: '#6f93ad', topType: 'tee' } },
  babuT: { headR: 16.5, face: 'baby', skin: '#c3926b', hair: '#251b15', hairStyle: 'babu', brow: '#3a2a20', kid: true,
    shW: 11, waist: 11, hipW: 11, belly: 4, torso: 33, neck: 3, uarm: 17, farm: 15,
    costume: { type: 'shorts', c1: '#e6dfd0', top: '#d6b064', topType: 'tee' } },
};
for (const k in DESIGN) Object.assign(CHARS[k], DESIGN[k]);
CHARS.neelaB = Object.assign({}, CHARS.neela, { costume: { type: 'sari', c1: '#a8434a', c2: '#86323a', border: '#d1a24f', blouse: '#c9913f', mehendi: true } });
CHARS.mituS = Object.assign({}, CHARS.mitu, { costume: { type: 'frock', c1: '#3d4a6b', c2: '#2e3953', top: '#ece6da', collar: '#ece6da', school: true } });
CHARS.roniS = Object.assign({}, CHARS.roni, { costume: { type: 'shorts', c1: '#3d4a6b', top: '#ece6da', topType: 'shirt' } });

// ---------- primitives ----------
function dot(ctx, x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fill(); }
function seg(ctx, x0, y0, x1, y1, w0, w1, col) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x0 + nx * w0 / 2, y0 + ny * w0 / 2); ctx.lineTo(x1 + nx * w1 / 2, y1 + ny * w1 / 2);
  ctx.lineTo(x1 - nx * w1 / 2, y1 - ny * w1 / 2); ctx.lineTo(x0 - nx * w0 / 2, y0 - ny * w0 / 2); ctx.closePath(); ctx.fill();
}
function taper(ctx, x0, y0, x1, y1, x2, y2, w0, w1, w2, col) { dot(ctx, x0, y0, w0 / 2, col); seg(ctx, x0, y0, x1, y1, w0, w1, col); dot(ctx, x1, y1, w1 / 2, col); seg(ctx, x1, y1, x2, y2, w1, w2, col); dot(ctx, x2, y2, w2 / 2, col); }
function curve(ctx, x0, y0, cx, cy, x1, y1, col, w) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke(); }
function line(ctx, pts, col, w) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); }
// soft 2.5D shading inside the current clip: darker on the far (left) side and toward the bottom
function softShade(ctx, x0, y0, x1, y1, a) {
  if (SIL) return;
  const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, `rgba(40,20,15,${a})`); g.addColorStop(0.55, 'rgba(40,20,15,0)'); g.addColorStop(1, `rgba(255,240,220,${a * 0.35})`);
  ctx.fillStyle = g; ctx.fillRect(Math.min(x0, x1) - 40, y0 - 40, Math.abs(x1 - x0) + 80, y1 - y0 + 80);
}
function hand(ctx, x, y, ang, s, col, mehendi) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang - Math.PI / 2);
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s * 0.42, -s * 0.15, s * 0.84, s * 1.05, [s * 0.25, s * 0.25, s * 0.42, s * 0.42]); ctx.fill();
  ctx.save(); ctx.translate(s * 0.4, s * 0.2); ctx.rotate(-0.55); ctx.beginPath(); ctx.ellipse(0, 0, s * 0.15, s * 0.32, 0, 0, TAU); ctx.fill(); ctx.restore();
  if (!SIL) { ctx.strokeStyle = rgba('#3a2418', 0.35); ctx.lineWidth = 0.8; for (const fx of [-0.14, 0.08]) { ctx.beginPath(); ctx.moveTo(s * fx, s * 0.6); ctx.lineTo(s * fx, s * 0.85); ctx.stroke(); }
    if (mehendi) { ctx.fillStyle = 'rgba(130,45,25,0.85)'; dot(ctx, 0, s * 0.4, s * 0.15, ctx.fillStyle); for (let i = 0; i < 6; i++) dot(ctx, Math.cos(i) * s * 0.27, s * 0.4 + Math.sin(i) * s * 0.27, s * 0.05, 'rgba(130,45,25,0.85)'); } }
  ctx.restore();
}
function foot(ctx, x, y, col, sandal, kid, back) {
  const s = kid ? 0.68 : 0.9;
  if (sandal) { ctx.fillStyle = back ? '#4e3324' : '#6a4330'; ctx.beginPath(); ctx.roundRect(x - 7 * s, y - 3 * s, 27 * s, 4.5 * s, 2 * s); ctx.fill(); }
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - 6 * s, y - 2 * s); ctx.quadraticCurveTo(x - 7 * s, y - 11 * s, x + 2 * s, y - 11 * s);
  ctx.quadraticCurveTo(x + 8 * s, y - 8 * s, x + 18 * s, y - 5 * s); ctx.quadraticCurveTo(x + 21 * s, y - 2 * s, x + 16 * s, y - 1 * s); ctx.lineTo(x - 5 * s, y - 1 * s); ctx.closePath(); ctx.fill();
  if (sandal) { ctx.fillStyle = back ? '#5c3a2a' : '#7e4f34'; ctx.beginPath(); ctx.moveTo(x + 3 * s, y - 10 * s); ctx.lineTo(x + 13 * s, y - 7 * s); ctx.lineTo(x + 11 * s, y - 4 * s); ctx.lineTo(x + 2 * s, y - 6 * s); ctx.closePath(); ctx.fill(); }
}

// ---------- actor ----------
function drawActor(ctx, a, t, extra) {
  const C = CHARS[a.char];
  if (a.char === 'prop') { drawPropActor(ctx, a, t); return; }
  if (a.vis <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= a.vis; ctx.translate(a.x, a.y);
  if (!SIL) { ctx.save(); ctx.scale(a.s, a.s); const sw = (C.hipW + 24) * (a.tF > 60 ? 1.45 : 1); const g = ctx.createRadialGradient(a.tF > 60 ? 14 : 0, 2, 2, a.tF > 60 ? 14 : 0, 2, sw); g.addColorStop(0, 'rgba(50,30,15,0.32)'); g.addColorStop(1, 'rgba(50,30,15,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(a.tF > 60 ? 14 : 0, 2, sw, 8, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.scale(a.s * Math.sign(a.face || 1) * Math.max(0.6, Math.abs(a.face)), a.s);

  const spd = extra.speed || 0;
  let tF = a.tF, sF = a.sF, tB = a.tB, sB = a.sB, bob = a.bob, lean = a.lean;
  const walkAmt = clamp(Math.abs(spd) / 70, 0, 1) * (a.tF < 40 ? 1 : 0);
  if (walkAmt > 0) {
    const ph = extra.phase, sw = 21 * walkAmt;
    tF = lerp(tF, Math.sin(ph) * sw, walkAmt); tB = lerp(tB, -Math.sin(ph) * sw, walkAmt);
    sF = lerp(sF, tF - Math.max(0, Math.cos(ph)) * 22 * walkAmt, walkAmt); sB = lerp(sB, tB - Math.max(0, -Math.cos(ph)) * 22 * walkAmt, walkAmt);
    bob += -Math.abs(Math.cos(ph)) * 2.5 * walkAmt; lean += 3 * walkAmt;
  }
  const seed = extra.seed, breath = Math.sin(t * 1.4 + seed);
  const idleHead = noise1(t * 0.3 + seed * 7) * 1.6;
  let aF = a.aF, eF = a.eF, aB = a.aB, eB = a.eB, nod = a.nod;
  if (a.fidget) { aF += Math.sin(t * 5 + seed) * 7 * a.fidget; eF += Math.sin(t * 5 + seed + 1.2) * 13 * a.fidget; aB += Math.sin(t * 4.3 + seed + 2) * 4 * a.fidget; eB += Math.sin(t * 4.7 + seed) * 7 * a.fidget; }
  if (a.pat) { const k = patPulse(t) * a.pat; if (a.patArm === 'F') { aF -= 18 * k; eF -= 10 * k; } else { aB -= 18 * k; eB -= 10 * k; } }
  
  if (a.wobble) lean += Math.sin(t * 6) * 6 * a.wobble;
  if (a.tiptoe) bob -= 6 * a.tiptoe;

  const fF = limb(0, 0, tF, C.thigh, sF, C.shin), fB = limb(0, 0, tB, C.thigh, sB, C.shin);
  const hipY = -Math.max(fF[3], fB[3], fF[1] + 6, fB[1] + 6) + bob - a.lift;
  const hunch = C.hunch || 0, torsoA = (lean + hunch * 0.5) * D2R, shY = -C.torso;
  const cs = Math.cos(torsoA), sn = Math.sin(torsoA);
  const toW = (lx, ly) => [lx * cs - ly * sn, hipY + lx * sn + ly * cs];
  const co = C.costume, skin = C.skin;
  const armAng = (v) => v + lean * 0.6 + hunch * 0.3;
  const sh = toW(0, shY + breath * 0.35);
  const sB0 = toW(-C.shW * 0.78, shY + 9 + breath * 0.35), sF0 = toW(C.shW * 0.8, shY + 9 + breath * 0.35);
  const armB = limb(sB0[0], sB0[1], armAng(aB), C.uarm, armAng(aB) + eB, C.farm);
  const armF = limb(sF0[0], sF0[1], armAng(aF), C.uarm, armAng(aF) + eF, C.farm);
  const sleeveC = co.type === 'sari' ? co.blouse : (co.top || co.c1);
  const W0 = C.kid ? 8.5 : 10.5;

  drawArm3(ctx, C, co, sB0, armB, W0, shade(skin, -0.16), shade(sleeveC, -0.16), true);
  if (a.holdB) drawHeld(ctx, a.holdB, armB[2], armB[3], armAng(aB) + eB + a.holdBRot, a, t, true);

  const hip = [0, hipY];
  drawLeg3(ctx, C, co, hip, fB, true, a);
  if (co.type === 'sari' || co.type === 'lungi') { drawSkirt(ctx, co, 0, hipY, fF, fB, C, a, t, torsoA); foot(ctx, 3 + fF[2], hipY + fF[3], skin, a.sandal !== 'none', C.kid, false); }
  else if (co.type === 'frock') { drawLeg3(ctx, C, co, hip, fF, false, a); drawSkirt(ctx, co, 0, hipY, fF, fB, C, a, t, torsoA, true); }
  else drawLeg3(ctx, C, co, hip, fF, false, a);

  drawTorso(ctx, C, co, toW, 0, hipY, shY, a, t, torsoA);
  if (co.type === 'sari') drawPallu(ctx, C, co, toW, shY, a, t);

  const neckTop = toW(1 + hunch * 0.7, shY - C.neck * 0.7 + breath * 0.3);
  const headA = (a.head + idleHead + hunch * 0.6) * D2R;
  ctx.save(); ctx.translate(neckTop[0], neckTop[1] + nod);
  if (!(a.ghomta > 0.5 && co.type === 'sari')) seg(ctx, 0, C.neck * 0.8, 0, -4, C.kid ? 8 : 10, C.kid ? 7.5 : 9, shade(skin, -0.12));
  ctx.rotate(headA * 0.5 + torsoA * 0.5); ctx.translate(0, -C.headR * 0.95); ctx.rotate(headA * 0.5);
  drawHead(ctx, C, a, t, extra);
  ctx.restore();

  if (a.carry === 'baby') { const p = toW(C.shW * 0.9 + 4, shY + 26); ctx.save(); ctx.translate(p[0], p[1]); drawProp(ctx, 'babyShoulder', { fist: a.fist }, t); ctx.restore(); }
  drawArm3(ctx, C, co, sF0, armF, W0, skin, sleeveC, false);
  if (a.hold) drawHeld(ctx, a.hold, armF[2], armF[3], armAng(aF) + eF + a.holdRot, a, t);
  ctx.restore();
}

function drawArm3(ctx, C, co, s0, arm, W0, skinC, sleeveC, back) {
  const [ex, ey, hx, hy] = arm;
  taper(ctx, s0[0], s0[1], ex, ey, hx, hy, W0 + 1, W0 - 1.5, W0 - 3.5, skinC);
  const tt = co.topType, isSari = co.type === 'sari';
  const len = isSari ? 0.4 : tt === 'shirt' ? 0.6 : tt === 'fatua' ? 0.62 : tt === 'tee' ? 0.48 : co.type === 'frock' ? 0.42 : 0.4;
  const mx = lerp(s0[0], ex, len), my = lerp(s0[1], ey, len);
  dot(ctx, s0[0], s0[1], (W0 + 5) / 2, sleeveC); seg(ctx, s0[0], s0[1], mx, my, W0 + 5, W0 + 3.5, sleeveC);
  if (!SIL && (isSari) && !back) { const k = 0.87; seg(ctx, lerp(ex, hx, k - 0.03), lerp(ey, hy, k - 0.03), lerp(ex, hx, k + 0.03), lerp(ey, hy, k + 0.03), W0, W0, C === CHARS.dadi ? '#efe9de' : '#b44a4a'); }
  hand(ctx, hx, hy, Math.atan2(hy - ey, hx - ex), C.kid ? 9 : 11.5, skinC, co.mehendi && !back);
}

function drawLeg3(ctx, C, co, hip, f, back, a) {
  const k = back ? -0.16 : 0, hx = hip[0] + (back ? -C.hipW * 0.35 : C.hipW * 0.3), hy = hip[1];
  const kx = hx + f[0], ky = hy + f[1], ax = hx + f[2], ay = hy + f[3];
  const skin = shade(C.skin, k), kid = C.kid, w = kid ? 11 : 15;
  if (co.type === 'pants') taper(ctx, hx, hy, kx, ky, ax, ay - 4, w + 4, w + 1, w - 1, shade(co.c1, k));
  else if (co.type === 'shorts' || co.type === 'frock') {
    taper(ctx, hx, hy, kx, ky, ax, ay - 4, w + 1, w - 2.5, w - 5, skin);
    if (co.type === 'shorts') { const m = 0.55; dot(ctx, hx, hy - 3, (w + 7) / 2, shade(co.c1, k)); seg(ctx, hx, hy - 3, lerp(hx, kx, m), lerp(hy, ky, m), w + 7, w + 6, shade(co.c1, k)); }
  } else taper(ctx, hx, hy, kx, ky, ax, ay - 4, w + 8, w + 6, w + 8, shade(co.c1, k - 0.05));
  if (!((co.type === 'sari' || co.type === 'lungi') && !back)) foot(ctx, ax, ay, skin, !(a.sandal === 'none' || (a.sandal === 'one' && back)), kid, back);
}

// ---------- garments ----------
function drawSkirt(ctx, c, hx, hy, fF, fB, C, a, t, torsoA, frockOnly) {
  const col = c.c1, dark = c.c2 || shade(col, -0.15), w = C.hipW;
  const kF = [hx + fF[0], hy + fF[1]], aF = [hx + fF[2], hy + fF[3]], kB = [hx + fB[0], hy + fB[1]], aB = [hx + fB[2], hy + fB[3]];
  const sway = Math.sin(t * 1.2) * 1.2, sitting = fF[1] < C.thigh * 0.7;
  if (frockOnly) {
    const len = C.thigh * 1.0, dx = (kF[0] - hx) * 0.45;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(hx - w, hy - 10); ctx.lineTo(hx + w, hy - 10);
    if (sitting) { ctx.quadraticCurveTo(kF[0] + 12, kF[1] - 16, kF[0] + 10, kF[1] + 5); ctx.lineTo(hx - w - 6, hy + 10); }
    else { ctx.quadraticCurveTo(hx + w + 9 + dx * 0.4, hy + len * 0.45, hx + w + 11 + dx, hy + len + sway); ctx.quadraticCurveTo(hx + dx * 0.5, hy + len + 5, hx - w - 11 + dx * 0.3, hy + len - sway); }
    ctx.closePath(); ctx.fill();
    if (!SIL) { ctx.save(); ctx.clip(); softShade(ctx, hx - w - 12, hy - 10, hx + w + 14, hy + len + 8, 0.28); if (!sitting) { curve(ctx, hx - 3, hy - 4, hx - 5, hy + len * 0.5, hx - 6 + dx * 0.3, hy + len, rgba(dark, 0.8), 1.4); curve(ctx, hx + 6, hy - 4, hx + 8, hy + len * 0.5, hx + 10 + dx * 0.7, hy + len, rgba(dark, 0.8), 1.4); } ctx.restore(); }
    return;
  }
  if (sitting) {
    const lw = w * 1.45 + 6;
    taper(ctx, hx - 4, hy, kB[0], kB[1], aB[0], aB[1] - 6, lw - 6, lw - 8, 22, dark);
    ellipse(ctx, hx - 2, hy - 6, w + 1, w - 3, col);
    taper(ctx, hx, hy - 4, kF[0], kF[1], kF[0], kF[1], lw, lw, lw, col);
    const ang = Math.atan2(aF[1] - kF[1], aF[0] - kF[0]), nx = -Math.sin(ang), ny = Math.cos(ang);
    poly(ctx, [[kF[0] + nx * 14, kF[1] + ny * 14 - 9], [kF[0] - nx * 14, kF[1] - ny * 14 - 9], [aF[0] - nx * 17, aF[1] - ny * 17 - 4], [aF[0] + nx * 17, aF[1] + ny * 17 - 4]], col);
    ellipse(ctx, kF[0], kF[1] - 4, lw / 2, lw / 2 - 2, col);
    if (!SIL) {
      curve(ctx, hx + 5, hy - 6, (hx + kF[0]) / 2, hy + 5, kF[0] - 5, kF[1] + 3, rgba(dark, 0.9), 1.6);
      curve(ctx, kF[0] + 3, kF[1] + 8, kF[0] + 6, (kF[1] + aF[1]) / 2, aF[0] + 5, aF[1] - 10, rgba(dark, 0.9), 1.6);
      if (c.border) { ctx.strokeStyle = c.border; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(aF[0] - nx * 16, aF[1] - ny * 16 - 5); ctx.lineTo(aF[0] + nx * 16, aF[1] + ny * 16 - 5); ctx.stroke(); }
      if (c.check) { for (let q = 0.15; q < 1; q += 0.22) { const px = lerp(hx, kF[0], q), py = lerp(hy, kF[1], q); line(ctx, [[px, py - lw / 2 + 3], [px, py + lw / 2 - 3]], c.check, 1.6); } }
    }
    return;
  }
  const bot = Math.max(aF[1], aB[1]) - 4, minX = Math.min(aF[0], aB[0]) - 15, maxX = Math.max(aF[0], aB[0]) + 15;
  const path = () => { ctx.beginPath(); ctx.moveTo(hx - w - 1, hy - 16); ctx.lineTo(hx + w + 1, hy - 16); ctx.quadraticCurveTo(Math.max(kF[0], kB[0]) + w * 0.6, (kF[1] + hy) / 2, maxX + sway, bot); ctx.quadraticCurveTo((minX + maxX) / 2, bot + 4, minX + sway, bot); ctx.quadraticCurveTo(Math.min(kF[0], kB[0]) - w * 0.7, (kB[1] + hy) / 2, hx - w - 1, hy - 16); ctx.closePath(); };
  ctx.fillStyle = col; path(); ctx.fill();
  if (SIL) return;
  ctx.save(); path(); ctx.clip();
  softShade(ctx, minX, hy - 16, maxX, bot, 0.3);
  if (c.check) { for (let yy = hy - 6; yy < bot; yy += 14) line(ctx, [[minX - 20, yy], [maxX + 20, yy + 2]], c.check, 1.6); for (let xx = minX; xx < maxX; xx += 14) line(ctx, [[xx, hy - 16], [xx + 1, bot + 6]], c.check, 1.6); }
  else { const px = hx + w * 0.1; for (let i = 0; i < 5; i++) { const ex = lerp(px - 8, px + 14, i / 4) + sway + (aF[0] - hx) * 0.3; curve(ctx, px - 2 + i * 3, hy - 4, px + i * 3, (hy + bot) / 2, ex, bot, rgba(dark, 0.75), 1.3); } }
  ctx.restore();
  if (c.border) { ctx.strokeStyle = c.border; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(minX + 2 + sway, bot - 3); ctx.quadraticCurveTo((minX + maxX) / 2, bot + 1, maxX - 2 + sway, bot - 3); ctx.stroke(); }
}

function torsoPath3(ctx, toW, C, shY) {
  const sw = C.shW, wa = C.waist, hw = C.hipW, b = C.belly || 0, P = (x, y) => toW(x, y);
  const q = [P(-hw, 0), P(-wa - 1, shY * 0.42), P(-sw, shY + 13), P(-sw * 0.92, shY - 1), P(-sw * 0.3, shY - 2), P(sw * 0.35, shY - 2), P(sw * 0.95, shY - 1), P(sw, shY + 13), P(wa + 1 + b, shY * 0.42), P(hw, 0), P(0, 4)];
  ctx.beginPath(); ctx.moveTo(...q[0]); ctx.quadraticCurveTo(q[1][0], q[1][1], q[2][0], q[2][1]); ctx.quadraticCurveTo(q[3][0], q[3][1], q[4][0], q[4][1]); ctx.lineTo(...q[5]);
  ctx.quadraticCurveTo(q[6][0], q[6][1], q[7][0], q[7][1]); ctx.quadraticCurveTo(q[8][0], q[8][1], q[9][0], q[9][1]); ctx.quadraticCurveTo(q[10][0], q[10][1], q[0][0], q[0][1]); ctx.closePath();
}
function drawTorso(ctx, C, c, toW, hx, hy, shY, a, t, torsoA) {
  const sw = C.shW, isSari = c.type === 'sari', top = isSari ? c.blouse : (c.top || c.c1);
  ctx.fillStyle = top; torsoPath3(ctx, toW, C, shY); ctx.fill();
  if (SIL) return;
  const L = toW(-sw - 4, shY), Rr = toW(sw + 4, 0);
  ctx.save(); torsoPath3(ctx, toW, C, shY); ctx.clip();
  if (isSari) { // modest: the sari body wraps the waist; blouse shows at the chest and shoulders
    poly(ctx, [toW(-C.hipW - 10, 6), toW(C.hipW + 10, 6), toW(C.hipW + 10, shY * 0.46), toW(-C.hipW - 10, shY * 0.42)], c.c1);
    const n = toW(sw * 0.1, shY - 2); ctx.fillStyle = shade(C.skin, -0.05); ctx.beginPath(); ctx.moveTo(n[0] - 8, n[1]); ctx.lineTo(n[0] + 8, n[1]); ctx.lineTo(n[0], n[1] + 13); ctx.closePath(); ctx.fill();
  }
  if (c.school) { poly(ctx, [toW(-sw * 0.7, shY + 16), toW(sw * 0.75, shY + 16), toW(sw + 4, 4), toW(-sw - 4, 4)], c.c1); line(ctx, [toW(-sw * 0.5, shY), toW(-sw * 0.55, shY + 18)], c.c1, 3); line(ctx, [toW(sw * 0.55, shY), toW(sw * 0.6, shY + 18)], c.c1, 3); }
  softShade(ctx, L[0], L[1], Rr[0], Rr[1], 0.32);
  ctx.restore();
  const tt = c.topType, dk = rgba(shade(top, -0.4), 0.7);
  if (tt === 'shirt' || tt === 'fatua') {
    line(ctx, [toW(sw * 0.12, shY + 6), toW(sw * 0.14, -6)], dk, 1.2);
    for (let i = 1; i < 4; i++) dot(ctx, ...toW(sw * 0.2, shY + 8 + (-shY - 16) * i / 4), 1.5, rgba(shade(top, -0.3), 0.8));
    if (tt === 'shirt') { poly(ctx, [toW(-sw * 0.38, shY - 2), toW(sw * 0.1, shY + 13), toW(sw * 0.02, shY - 1)], shade(top, 0.1)); poly(ctx, [toW(sw * 0.22, shY - 1), toW(sw * 0.14, shY + 13), toW(sw * 0.62, shY - 2)], shade(top, 0.1)); ctx.strokeStyle = dk; ctx.lineWidth = 1.1; const pk = [toW(sw * 0.35, shY + 22), toW(sw * 0.75, shY + 22), toW(sw * 0.75, shY + 36), toW(sw * 0.35, shY + 36)]; ctx.beginPath(); ctx.moveTo(...pk[0]); for (const p of pk.slice(1)) ctx.lineTo(...p); ctx.closePath(); ctx.stroke(); line(ctx, [toW(-C.hipW, -2), toW(C.hipW, -2)], '#3a2c24', 4); }
    else { const n = toW(sw * 0.1, shY - 2); ellipse(ctx, n[0], n[1] + 4, 6, 6, shade(C.skin, -0.06)); }
  }
  if (tt === 'tee') { const n = toW(sw * 0.08, shY - 1); ellipse(ctx, n[0], n[1] + 2, 6, 3.5, rgba(shade(top, -0.35), 0.9)); }
  if (c.type === 'frock') { const n = toW(sw * 0.05, shY + 1); ellipse(ctx, n[0], n[1] + 3, sw * 0.7, 5, c.collar); }
  if (c.type === 'lungi') line(ctx, [toW(-C.hipW, -14), toW(C.hipW + 1, -14)], c.c2, 4);
  if (a.gamchha) { const g1 = toW(-sw * 0.9, shY + 2), g2 = toW(sw * 0.2, shY - 2), g3 = toW(sw * 0.35, shY + 46); poly(ctx, [g1, g2, g3, [g3[0] - 11, g3[1]], toW(-sw * 0.75, shY + 20)], '#9c4a44'); line(ctx, [[g2[0] - 3, g2[1] + 9], [g3[0] - 5, g3[1] - 6]], '#c9a65a', 1.6); }
}

function drawPallu(ctx, C, c, toW, shY, a, t) {
  // front view drape: from the far shoulder diagonally across the chest to the near hip, hanging at the side
  const sw = C.shW, hw = C.hipW, old = C.face === 'old';
  const S1 = toW(-sw * 0.95, shY + 6), S2 = toW(-sw * 0.25, shY - 2);
  const H1 = toW(hw + 4, -30), H2 = toW(hw + 8, 18 + (old ? 6 : 0)), H3 = toW(hw - 10, 22 + (old ? 6 : 0));
  const W1 = toW(-hw * 0.1, -6);
  const sway = Math.sin(t * 1.1 + 1) * 1.5;
  const path = () => { ctx.beginPath(); ctx.moveTo(...S1); ctx.quadraticCurveTo(S1[0] + 4, S1[1] - 8, S2[0], S2[1]); ctx.quadraticCurveTo(...toW(sw * 0.55, shY * 0.55), H1[0], H1[1]); ctx.lineTo(H2[0] + sway, H2[1]); ctx.lineTo(H3[0] + sway, H3[1]); ctx.quadraticCurveTo(...toW(hw * 0.2, -16), W1[0], W1[1]); ctx.quadraticCurveTo(...toW(-sw * 0.6, shY * 0.35), S1[0], S1[1]); ctx.closePath(); };
  ctx.fillStyle = shade(c.c1, 0.03); path(); ctx.fill();
  if (SIL) return;
  ctx.save(); path(); ctx.clip();
  const A0 = toW(-sw, shY), A1 = toW(hw + 8, 20); softShade(ctx, A0[0], A0[1], A1[0], A1[1], 0.22);
  for (const k of [0.4, 0.7]) { const p0 = [lerp(S1[0], S2[0], k), lerp(S1[1], S2[1], k)], p1 = [lerp(W1[0], H1[0], k), lerp(W1[1], H1[1], k)]; curve(ctx, p0[0], p0[1], (p0[0] + p1[0]) / 2 + 4, (p0[1] + p1[1]) / 2, p1[0], p1[1], rgba(c.c2, 0.7), 1.3); }
  ctx.restore();
  ctx.strokeStyle = c.border; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(...W1); ctx.quadraticCurveTo(...toW(-sw * 0.6, shY * 0.35), S1[0], S1[1]); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(H2[0] + sway, H2[1]); ctx.lineTo(H3[0] + sway, H3[1]); ctx.stroke();
}

// ---------- head ----------
function facePath(ctx, R, kind) {
  const w = kind === 'baby' ? 0.9 : kind === 'kid' || kind === 'girl' ? 0.86 : kind === 'man' ? 0.84 : 0.8;
  const chin = kind === 'baby' ? 0.92 : kind === 'man' ? 1.02 : 1.0;
  ctx.beginPath(); ctx.moveTo(0, -R);
  ctx.bezierCurveTo(R * w * 0.7, -R, R * w, -R * 0.62, R * w, -R * 0.1);
  ctx.bezierCurveTo(R * w, R * (kind === 'man' ? 0.55 : 0.42), R * 0.5, R * chin * 0.9, R * 0.12, R * chin);
  ctx.bezierCurveTo(-R * 0.25, R * chin * 1.0, -R * w * 0.85, R * 0.6, -R * w * 0.92, R * 0.05);
  ctx.bezierCurveTo(-R * w, -R * 0.55, -R * w * 0.6, -R, 0, -R); ctx.closePath();
}
function drawHead(ctx, C, a, t, extra) {
  const R = C.headR, skin = C.skin, hs = C.hairStyle, cs = C.costume, kind = C.face;
  const ghom = a.ghomta > 0.5 && cs.type === 'sari';
  // ----- behind -----
  if (ghom) { // the drape behind the head, falling to the shoulders
    const g = cs.c1; ctx.fillStyle = shade(g, -0.06); ctx.beginPath();
    ctx.moveTo(-R * 1.2, R * 1.7); ctx.bezierCurveTo(-R * 1.42, R * 0.4, -R * 1.32, -R * 1.25, 0, -R * 1.32); ctx.bezierCurveTo(R * 1.28, -R * 1.25, R * 1.32, R * 0.4, R * 1.12, R * 1.7); ctx.closePath(); ctx.fill();
    if (!SIL) { ctx.save(); ctx.clip(); const gr = ctx.createLinearGradient(-R * 1.4, 0, R * 1.3, 0); gr.addColorStop(0, 'rgba(40,20,15,0.3)'); gr.addColorStop(0.6, 'rgba(40,20,15,0.05)'); gr.addColorStop(1, 'rgba(40,20,15,0.15)'); ctx.fillStyle = gr; ctx.fillRect(-R * 2, -R * 2, R * 4, R * 5); ctx.restore(); }
  } else {
    if (hs === 'neela' || hs === 'shiuli') { ellipse(ctx, -R * 0.55, -R * 0.62, R * 0.45, R * 0.38, C.hair); if (hs === 'neela' && !SIL) { dot(ctx, -R * 0.9, -R * 0.72, R * 0.13, '#e7dfcf'); dot(ctx, -R * 0.9, -R * 0.72, R * 0.05, '#d9a441'); } }
    if (hs === 'neela' || hs === 'shiuli' || hs === 'mitu') { ctx.fillStyle = C.hair; ctx.beginPath(); ctx.moveTo(-R * 0.9, -R * 0.3); ctx.quadraticCurveTo(-R * 1.05, R * 0.5, -R * 0.7, R * 0.9); ctx.lineTo(-R * 0.4, R * 0.5); ctx.closePath(); ctx.fill(); }
    if (hs === 'mitu') { const sw = Math.sin(t * 1.8 + extra.seed) * 2; for (const bx of [-R * 0.78, R * 0.7]) { for (let i = 0; i < 5; i++) ellipse(ctx, bx + sw * i / 6, R * 0.55 + i * R * 0.22, R * 0.13, R * 0.13, C.hair); ellipse(ctx, bx + sw, R * 1.62, R * 0.13, R * 0.08, '#9e3a4a'); } }
  }
  // ----- face -----
  ctx.fillStyle = skin; facePath(ctx, R, kind); ctx.fill();
  if (!ghom) { ellipse(ctx, -R * 0.8, R * 0.06, R * 0.13, R * 0.2, shade(skin, -0.06)); if (!SIL && (C.nosepin || kind === 'girl')) dot(ctx, -R * 0.8, R * 0.28, 1.8, '#d8b25a'); }
  if (!SIL) { ctx.save(); facePath(ctx, R, kind); ctx.clip(); const g = ctx.createLinearGradient(-R, 0, R * 0.6, 0); g.addColorStop(0, 'rgba(90,40,20,0.28)'); g.addColorStop(0.5, 'rgba(90,40,20,0)'); ctx.fillStyle = g; ctx.fillRect(-R, -R, R * 2, R * 2.2); const g2 = ctx.createLinearGradient(0, R * 0.55, 0, R); g2.addColorStop(0, 'rgba(90,40,20,0)'); g2.addColorStop(1, 'rgba(90,40,20,0.12)'); ctx.fillStyle = g2; ctx.fillRect(-R, R * 0.5, R * 2, R * 0.6); ctx.restore(); }
  // ----- hair -----
  ctx.fillStyle = C.hair;
  if (ghom) {
    // hair peeks under the drape at the forehead, centre parting
    ctx.beginPath(); ctx.moveTo(-R * 0.72, -R * 0.35); ctx.quadraticCurveTo(-R * 0.55, -R * 0.82, 0.05 * R, -R * 0.85); ctx.quadraticCurveTo(R * 0.6, -R * 0.82, R * 0.74, -R * 0.35); ctx.quadraticCurveTo(R * 0.5, -R * 0.62, R * 0.06, -R * 0.66); ctx.quadraticCurveTo(-R * 0.4, -R * 0.62, -R * 0.72, -R * 0.35); ctx.fill();
    if (!SIL) line(ctx, [[R * 0.05, -R * 0.86], [R * 0.05, -R * 0.66]], rgba(shade(C.hair, -0.4), 0.6), 1.2);
    // the rim of the drape framing the face
    const g = cs.c1; ctx.fillStyle = g; ctx.beginPath();
    ctx.moveTo(-R * 1.08, R * 1.3); ctx.bezierCurveTo(-R * 1.15, -R * 0.2, -R * 1.0, -R * 1.18, 0, -R * 1.2); ctx.bezierCurveTo(R * 1.0, -R * 1.18, R * 1.12, -R * 0.2, R * 1.0, R * 1.3);
    ctx.lineTo(R * 0.86, R * 1.25); ctx.bezierCurveTo(R * 0.95, -R * 0.1, R * 0.8, -R * 0.78, 0, -R * 0.8); ctx.bezierCurveTo(-R * 0.8, -R * 0.78, -R * 0.98, -R * 0.1, -R * 0.9, R * 1.25); ctx.closePath(); ctx.fill();
    if (!SIL) { ctx.strokeStyle = cs.border; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(-R * 0.92, R * 1.2); ctx.bezierCurveTo(-R * 1.0, -R * 0.1, -R * 0.84, -R * 0.84, 0, -R * 0.86); ctx.bezierCurveTo(R * 0.84, -R * 0.84, R * 0.97, -R * 0.1, R * 0.88, R * 1.2); ctx.stroke();
      ctx.strokeStyle = rgba(shade(g, -0.35), 0.5); ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(-R * 1.1, R * 0.6); ctx.quadraticCurveTo(-R * 1.1, -R * 0.5, -R * 0.5, -R * 1.05); ctx.stroke(); }
  } else if (hs === 'neela' || hs === 'shiuli' || hs === 'mitu' || hs === 'dadi') {
    const part = hs === 'neela' ? R * 0.2 : R * 0.05;
    ctx.beginPath(); ctx.moveTo(-R * 0.86, R * 0.0); ctx.bezierCurveTo(-R * 0.95, -R * 0.75, -R * 0.55, -R * 1.12, part, -R * 1.08); ctx.bezierCurveTo(R * 0.6, -R * 1.1, R * 0.92, -R * 0.75, R * 0.84, -R * 0.1);
    ctx.quadraticCurveTo(R * 0.7, -R * 0.62, part + R * 0.02, -R * 0.74); ctx.quadraticCurveTo(-R * 0.5, -R * 0.7, -R * 0.72, -R * 0.1); ctx.closePath(); ctx.fill();
    if (hs === 'mitu') { ctx.beginPath(); ctx.moveTo(-R * 0.55, -R * 0.78); for (let i = 0; i < 5; i++) ctx.quadraticCurveTo(-R * 0.45 + i * R * 0.25, -R * 0.4, -R * 0.32 + i * R * 0.25, -R * 0.62); ctx.lineTo(R * 0.7, -R * 0.8); ctx.closePath(); ctx.fill(); }
    if (!SIL) { line(ctx, [[part, -R * 1.08], [part + R * 0.02, -R * 0.75]], rgba('#000000', 0.35), 1.1); curve(ctx, -R * 0.2, -R * 0.98, -R * 0.65, -R * 0.75, -R * 0.78, -R * 0.2, 'rgba(255,255,255,0.12)', 1.6); }
  } else if (hs === 'jamal' || hs === 'sohel' || hs === 'roni' || hs === 'babu') {
    const top = hs === 'sohel' ? 1.17 : hs === 'babu' ? 1.04 : 1.1;
    ctx.beginPath(); ctx.moveTo(-R * 0.86, R * 0.05); ctx.bezierCurveTo(-R * 0.98, -R * 0.8, -R * 0.5, -R * top, R * 0.1, -R * top); ctx.bezierCurveTo(R * 0.7, -R * top, R * 0.95, -R * 0.7, R * 0.82, -R * 0.2);
    if (hs === 'jamal') { ctx.quadraticCurveTo(R * 0.72, -R * 0.62, R * 0.35, -R * 0.72); ctx.quadraticCurveTo(-R * 0.2, -R * 0.78, -R * 0.6, -R * 0.55); }
    else if (hs === 'sohel') { ctx.quadraticCurveTo(R * 0.6, -R * 0.72, R * 0.0, -R * 0.74); ctx.quadraticCurveTo(-R * 0.4, -R * 0.66, -R * 0.62, -R * 0.4); }
    else { ctx.lineTo(R * 0.7, -R * 0.55); for (let i = 0; i < 5; i++) ctx.lineTo(R * (0.55 - i * 0.28), -R * (i % 2 ? 0.55 : 0.68)); }
    ctx.lineTo(-R * 0.74, -R * 0.1); ctx.closePath(); ctx.fill();
    if (!SIL) { if (hs === 'jamal') ctx.fillStyle = 'rgba(200,195,185,0.5)', ctx.beginPath(), ctx.ellipse(-R * 0.72, -R * 0.15, R * 0.08, R * 0.18, 0, 0, TAU), ctx.fill(); curve(ctx, R * 0.4, -R * 1.0, -R * 0.2, -R * 1.05, -R * 0.7, -R * 0.6, 'rgba(255,255,255,0.12)', 1.8); }
  }
  if (hs === 'babu' && a.braid > 0.01) { ctx.save(); ctx.globalAlpha *= clamp(a.braid, 0, 1); curve(ctx, -R * 0.1, -R * 1.0, -R * 0.15, -R * 1.45, R * 0.12, -R * 1.38, C.hair, 3.2); dot(ctx, R * 0.14, -R * 1.37, 2.6, '#a8404e'); ctx.restore(); }
  if (a.bean > 0.5) { curve(ctx, -R * 0.55, -R * 0.95, -R * 1.0, -R * 0.1, -R * 0.95, R * 0.7, '#5f8f3f', 3.2); }
  if (SIL) return;
  drawFace(ctx, C, a, t, extra);
}

function drawFace(ctx, C, a, t, extra) {
  const R = C.headR, skin = C.skin, kind = C.face;
  const kid = kind === 'kid' || kind === 'girl' || kind === 'baby', old = kind === 'old', fem = kind === 'woman' || kind === 'girl';
  const talk = extra.talk || 0;
  const lx = a.lookX * R * 0.05, ly = a.lookY * R * 0.04;
  const eyeY = kid ? R * 0.08 : R * 0.0;
  const eyes = [{ x: -R * 0.34, w: R * (kid ? 0.2 : 0.2) * 0.9 }, { x: R * 0.4, w: R * (kid ? 0.22 : 0.21) }];
  const eh = R * (kind === 'baby' ? 0.17 : kid ? 0.15 : old ? 0.085 : 0.11);
  const blink = extra.blink;
  const INK = '#3a2418';
  for (let i = 0; i < 2; i++) {
    const { x, w } = eyes[i]; const open = clamp((i ? a.eyeR : a.eyeL) * blink, 0, 1.25);
    // brows: thin, expressive (inner end lifts when sad/worried)
    const inner = i === 0 ? 1 : -1, by = eyeY - R * (kid ? 0.3 : 0.27);
    const ix = x + inner * w * 1.05, ox = x - inner * w * 1.1;
    const iy = by - a.brow * R * 0.1 + (a.brow < 0 ? -a.brow * R * 0.04 : 0), oy = by + Math.max(0, a.brow) * R * 0.04;
    curve(ctx, ox, oy, x, by - R * 0.07 - a.brow * R * 0.03, ix, iy, C.brow, kind === 'man' ? 2.6 : old ? 2 : 1.7);
    
    if (open < 0.14) { curve(ctx, x - w, eyeY, x, eyeY + eh * 0.7, x + w, eyeY, INK, 1.8); if (fem) line(ctx, [[x + w * 0.9 * (i ? 1 : -1) * (i ? 1 : 1), eyeY + 1], [x + w * 1.15 * (i ? 1 : -1), eyeY - 1.5]], INK, 1.1); continue; }
    const hh = eh * open;
    const almond = () => { ctx.beginPath(); ctx.moveTo(x - w, eyeY + hh * 0.15); ctx.bezierCurveTo(x - w * 0.5, eyeY - hh * 1.35, x + w * 0.45, eyeY - hh * 1.35, x + w, eyeY - hh * 0.05); ctx.bezierCurveTo(x + w * 0.4, eyeY + hh * 1.05, x - w * 0.5, eyeY + hh * 1.05, x - w, eyeY + hh * 0.15); };
    ctx.fillStyle = '#f2ebde'; almond(); ctx.fill();
    ctx.save(); almond(); ctx.clip();
    const ir = Math.min(w * 0.5, eh * 0.95);
    dot(ctx, x + lx, eyeY + ly - hh * 0.05, ir, '#4a2f1f'); dot(ctx, x + lx, eyeY + ly - hh * 0.05, ir * 0.55, '#160c07');
    dot(ctx, x + lx + ir * 0.35, eyeY + ly - ir * 0.4, ir * 0.25, 'rgba(255,255,255,0.9)');
    ctx.fillStyle = 'rgba(70,35,20,0.28)'; ctx.fillRect(x - w - 2, eyeY - hh * 1.4, w * 2 + 4, hh * 0.75);
    ctx.restore();
    // upper lid line (heavier) + crease; lower lid faint
    ctx.strokeStyle = INK; ctx.lineWidth = old ? 1.4 : 1.9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - w * 1.05, eyeY + hh * 0.18); ctx.bezierCurveTo(x - w * 0.5, eyeY - hh * 1.38, x + w * 0.45, eyeY - hh * 1.38, x + w * 1.08, eyeY - hh * 0.05); ctx.stroke();
    curve(ctx, x - w * 0.7, eyeY - hh * 1.3 - R * 0.04, x, eyeY - hh * 1.75 - R * 0.06 + Math.max(0, a.brow) * 1.2, x + w * 0.8, eyeY - hh * 1.1 - R * 0.04, rgba(INK, 0.35), 1);
    curve(ctx, x - w * 0.6, eyeY + hh * 0.95, x, eyeY + hh * 1.3, x + w * 0.7, eyeY + hh * 0.8, rgba(INK, 0.25), 0.9);
    if (fem) line(ctx, [[x + (i ? w : -w) * 1.02, eyeY - hh * 0.05], [x + (i ? w : -w) * 1.3, eyeY - hh * 0.55]], INK, 1.2);
    if (old) { curve(ctx, x - w * 0.8, eyeY + hh * 1.5 + 1.5, x, eyeY + hh * 2.4 + 2, x + w * 0.8, eyeY + hh * 1.5 + 1.5, rgba('#6a3a24', 0.4), 0.9); }
  }
  if (old) { line(ctx, [[eyes[1].x + eyes[1].w + 1.5, eyeY - 1], [eyes[1].x + eyes[1].w + 5, eyeY - 3]], rgba('#6a3a24', 0.45), 0.9); line(ctx, [[eyes[1].x + eyes[1].w + 1.5, eyeY + 1.5], [eyes[1].x + eyes[1].w + 5, eyeY + 2.5]], rgba('#6a3a24', 0.45), 0.9); }
  if (a.glasses > 0.5) {
    const gc = a.char.startsWith('mitu') ? '#8a3346' : '#3a2a20'; ctx.strokeStyle = gc; ctx.lineWidth = 1.5;
    for (const e of eyes) { ctx.beginPath(); ctx.roundRect(e.x - e.w * 1.35, eyeY - e.w * 0.95, e.w * 2.7, e.w * 1.9, e.w * 0.7); ctx.stroke(); }
    line(ctx, [[eyes[0].x + eyes[0].w * 1.35, eyeY - 1], [eyes[1].x - eyes[1].w * 1.35, eyeY - 1]], gc, 1.5);
  }
  // nose: a quiet line toward the turned side, small tip
  const nc = rgba(shade(skin, -0.5), 0.75);
  curve(ctx, R * 0.12, R * 0.02, R * 0.3, R * (kid ? 0.3 : 0.32), R * 0.12, R * (kid ? 0.36 : 0.4), nc, kid ? 1.2 : 1.4);
  dot(ctx, R * 0.04, R * (kid ? 0.37 : 0.41), 1, nc);
  if (C.nosepin) dot(ctx, R * 0.24, R * 0.36, 1.5, '#e2c06a');
  // cheeks
  ellipse(ctx, R * 0.48, R * 0.36, R * 0.16, R * 0.09, `rgba(200,90,80,${(kid ? 0.2 : 0.1) + a.cheek * 0.25})`);
  ellipse(ctx, -R * 0.48, R * 0.36, R * 0.13, R * 0.08, `rgba(200,90,80,${(kid ? 0.15 : 0.06) + a.cheek * 0.2})`);
  if (C.stubble) { ctx.fillStyle = 'rgba(50,35,28,0.13)'; ctx.beginPath(); ctx.ellipse(R * 0.08, R * 0.68, R * 0.6, R * 0.3, 0, 0, TAU); ctx.fill(); }
  if (old) { curve(ctx, R * 0.36, R * 0.38, R * 0.3, R * 0.58, R * 0.4, R * 0.7, rgba('#6a3a24', 0.35), 1); curve(ctx, -R * 0.26, R * 0.4, -R * 0.3, R * 0.6, -R * 0.2, R * 0.72, rgba('#6a3a24', 0.3), 1); }
  // mouth
  const mx = R * 0.08, my = R * (kid ? 0.6 : 0.6), sm = a.smile, open = clamp(a.mouth + talk * 0.8, 0, 1), mw = R * (kid ? 0.16 : 0.19) + Math.max(0, sm) * 1.2;
  if (C.mustache) { ctx.fillStyle = C.hair; ctx.beginPath(); ctx.moveTo(mx - R * 0.3, my - R * 0.06); ctx.quadraticCurveTo(mx, my - R * 0.2, mx + R * 0.32, my - R * 0.06); ctx.quadraticCurveTo(mx + R * 0.16, my - R * 0.03, mx, my - R * 0.08); ctx.quadraticCurveTo(mx - R * 0.16, my - R * 0.03, mx - R * 0.3, my - R * 0.06); ctx.fill(); }
  if (open > 0.06) {
    const d = R * 0.24 * open;
    ctx.fillStyle = '#4a1e19'; ctx.beginPath(); ctx.moveTo(mx - mw, my - sm * 2); ctx.quadraticCurveTo(mx, my - 1.5 + sm * 2, mx + mw, my - sm * 2); ctx.quadraticCurveTo(mx, my + d + Math.max(0, sm) * 2, mx - mw, my - sm * 2); ctx.fill();
    if (open > 0.3) ellipse(ctx, mx, my + d * 0.62, mw * 0.5, d * 0.28, '#a9554c');
    if (C.lips) { ctx.strokeStyle = rgba(C.lips, 0.8); ctx.lineWidth = 1.3; ctx.stroke(); }
  } else {
    if (C.lips) { ctx.fillStyle = rgba(C.lips, 0.85); ctx.beginPath(); ctx.moveTo(mx - mw * 0.8, my - sm * 2.5); ctx.quadraticCurveTo(mx, my + 3.2 + sm * 3, mx + mw * 0.8, my - sm * 2.5); ctx.quadraticCurveTo(mx, my + sm * 2, mx - mw * 0.8, my - sm * 2.5); ctx.fill(); }
    curve(ctx, mx - mw, my - sm * 2.5, mx, my + sm * 4.5, mx + mw, my - sm * 2.5, rgba('#3c1a14', 0.9), 1.4);
    if (!C.lips && !C.mustache) curve(ctx, mx - mw * 0.4, my + R * 0.13, mx, my + R * 0.16, mx + mw * 0.4, my + R * 0.13, rgba(shade(skin, -0.4), 0.35), 0.9);
  }
  if (a.tear > 0.01) {
    ctx.save(); ctx.globalAlpha *= clamp(a.tear, 0, 1);
    const tx = eyes[1].x - 1, ty = eyeY + eh + 1;
    ctx.fillStyle = 'rgba(200,228,245,0.95)'; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + 3, ty + 11 * a.tear, tx, ty + 14 * a.tear); ctx.quadraticCurveTo(tx - 3, ty + 11 * a.tear, tx, ty); ctx.fill();
    ctx.strokeStyle = 'rgba(120,170,210,0.7)'; ctx.lineWidth = 0.7; ctx.stroke(); ctx.restore();
  }
}
