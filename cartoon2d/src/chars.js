// ===== characters: hand-built vector rigs =====
'use strict';
const D2R = Math.PI / 180;

// ===== 2D ink outlines: every character/prop is drawn twice — first as a dark, slightly
// fattened silhouette, then in colour on top. That gives the bold outer contour of hand-inked 2D.
const INK = '#2a1a14', OW = 2.4;
let SIL = false;
function silOn(ctx) {
  SIL = true;
  const P = CanvasRenderingContext2D.prototype, d = (n) => Object.getOwnPropertyDescriptor(P, n);
  const fs = d('fillStyle'), ss = d('strokeStyle'), lw = d('lineWidth');
  fs.set.call(ctx, INK); ss.set.call(ctx, INK);
  Object.defineProperty(ctx, 'fillStyle', { configurable: true, get() { return fs.get.call(ctx); }, set(v) { fs.set.call(ctx, INK); } });
  Object.defineProperty(ctx, 'strokeStyle', { configurable: true, get() { return ss.get.call(ctx); }, set(v) { ss.set.call(ctx, INK); } });
  Object.defineProperty(ctx, 'lineWidth', { configurable: true, get() { return lw.get.call(ctx); }, set(v) { lw.set.call(ctx, v + OW * 2); } });
  ctx.fill = function (...a) { P.fill.apply(ctx, a); const w = lw.get.call(ctx), j = ctx.lineJoin; lw.set.call(ctx, OW * 2); ctx.lineJoin = 'round'; ss.set.call(ctx, INK); P.stroke.call(ctx); lw.set.call(ctx, w); ctx.lineJoin = j; };
  ctx.fillRect = function (x, y, w, h) { P.fillRect.call(ctx, x - OW, y - OW, w + OW * 2, h + OW * 2); };
  ctx.setLineDash = function () { P.setLineDash.call(ctx, []); };
}
function silOff(ctx) {
  SIL = false;
  for (const k of ['fillStyle', 'strokeStyle', 'lineWidth', 'fill', 'fillRect', 'setLineDash']) delete ctx[k];
}
function drawInked(ctx, a, t, extra) {
  ctx.save(); silOn(ctx); try { drawActor(ctx, a, t, extra); } finally { silOff(ctx); ctx.restore(); }
  drawActor(ctx, a, t, extra);
}


const ACTOR_DEFAULTS = {
  x: 0, y: 0, s: 1, face: 1, vis: 1, z: 0,
  // legs (absolute angles from straight-down, + = forward)
  tF: 0, sF: 0, tB: 0, sB: 0, lift: 0,
  lean: 0, bob: 0,
  // arms: shoulder angle (0 = hanging, + = forward/up), elbow bend (+ = forward)
  aF: 8, eF: 10, aB: -6, eB: 8,
  head: 0, nod: 0, lookX: 0.3, lookY: 0,
  smile: 0.2, brow: 0, eyeL: 1, eyeR: 1, mouth: 0, laugh: 0, cheek: 0,
  hold: '', holdB: '', holdRot: 0, holdBRot: 0,
  walkStride: 70, talkGain: 1, tear: 0, sandal: 'both', ghomta: 0, glasses: 0, braid: 0,
  rot: 0, kind: '', wheel: 0, flip: 0,
  fidget: 0, pat: 0, patArm: 'B', mime: 0, shake: 0, wobble: 0, carry: '', layer: '', tiptoe: 0,
  bean: 0, thread: 0, fill: 0, gamchha: 0, fold: 0, full: 0, rice: 0, fist: 0, sweeping: 0, snap: 0,
};

// leg presets
const POSE = {
  stand: { tF: 0, sF: 0, tB: 0, sB: 0, lean: 0 },
  sitEdge: { tF: 84, sF: 6, tB: 80, sB: 12, lean: -4 },
  sitFloor: { tF: 82, sF: -96, tB: 78, sB: -100, lean: 2 },
  sitPiri: { tF: 100, sF: -20, tB: 96, sB: -30, lean: 6 },
  squat: { tF: 128, sF: -22, tB: 122, sB: -30, lean: 18 },
  kneel: { tF: 18, sF: -92, tB: 60, sB: -10, lean: 8 },
  crouch: { tF: 100, sF: -40, tB: 70, sB: -50, lean: 22 },
};

// palette helper
function shade(hex, k) { // k<0 darker, >0 lighter
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  if (k < 0) { r *= 1 + k; g *= 1 + k; b *= 1 + k; } else { r += (255 - r) * k; g += (255 - g) * k; b += (255 - b) * k; }
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}

const CHARS = {
  dadi: {
    headR: 29, neck: 7, torso: 76, thigh: 54, shin: 54, uarm: 46, farm: 44, shW: 24, hipW: 26,
    skin: '#b9825a', hair: '#e8e6e0', hairStyle: 'bunWhite', eyes: 'old',
    costume: { type: 'sari', c1: '#f3efe4', c2: '#e3dccb', border: '#2f7d4f', blouse: '#d9d2bf' },
    hunch: 10, wrinkles: true, defaults: { ghomta: 0.6 },
  },
  jamal: {
    headR: 31, neck: 9, torso: 94, thigh: 70, shin: 68, uarm: 54, farm: 50, shW: 31, hipW: 27,
    skin: '#a8714a', hair: '#1d1612', hairStyle: 'short', mustache: true,
    costume: { type: 'lungi', c1: '#3c5a8a', c2: '#2c4470', check: '#7fa0d0', top: '#e9e4d5', topType: 'genji' },
  },
  sohel: {
    headR: 30, neck: 9, torso: 90, thigh: 70, shin: 68, uarm: 52, farm: 49, shW: 29, hipW: 25,
    skin: '#b57c52', hair: '#16110e', hairStyle: 'side',
    costume: { type: 'pants', c1: '#3f3f4a', top: '#6e9bb5', topType: 'shirt' },
  },
  neela: {
    headR: 29, neck: 8, torso: 82, thigh: 60, shin: 60, uarm: 47, farm: 45, shW: 24, hipW: 25,
    skin: '#c38d62', hair: '#120d0b', hairStyle: 'bun',
    costume: { type: 'sari', c1: '#2e8c8c', c2: '#22706f', border: '#e3b448', blouse: '#e3b448' },
  },
  shiuli: {
    headR: 30, neck: 8, torso: 84, thigh: 60, shin: 60, uarm: 47, farm: 45, shW: 26, hipW: 28,
    skin: '#a97650', hair: '#140f0c', hairStyle: 'bun',
    costume: { type: 'sari', c1: '#a8443a', c2: '#88352d', border: '#f0c36b', blouse: '#5c3a6e' },
    defaults: { ghomta: 0 },
  },
  roni: {
    headR: 28, neck: 7, torso: 62, thigh: 46, shin: 44, uarm: 36, farm: 34, shW: 21, hipW: 19,
    skin: '#b07a50', hair: '#17120f', hairStyle: 'boy',
    costume: { type: 'shorts', c1: '#2c3e66', top: '#f4f4f0', topType: 'shirt' },
  },
  mitu: {
    headR: 27, neck: 6, torso: 52, thigh: 37, shin: 36, uarm: 30, farm: 29, shW: 18, hipW: 18,
    skin: '#c08a5e', hair: '#16100d', hairStyle: 'braids',
    costume: { type: 'frock', c1: '#e86d8f', c2: '#c9526f', top: '#e86d8f' },
  },
  babu: { // 3 years
    headR: 25, neck: 4, torso: 36, thigh: 23, shin: 21, uarm: 20, farm: 19, shW: 14, hipW: 13,
    skin: '#c8915f', hair: '#1a1310', hairStyle: 'kid', kid: true,
    costume: { type: 'shorts', c1: '#e0a030', top: '#4a90c8', topType: 'tee' },
  },
  babuT: { // ~1.5 years toddler
    headR: 23, neck: 3, torso: 30, thigh: 16, shin: 15, uarm: 16, farm: 15, shW: 12, hipW: 12,
    skin: '#c8915f', hair: '#1a1310', hairStyle: 'baby', kid: true,
    costume: { type: 'shorts', c1: '#f2f2f2', top: '#f6c34a', topType: 'tee' },
  },
  prop: { defaults: {} },
};
CHARS.neelaB = Object.assign({}, CHARS.neela, { costume: { type: 'sari', c1: '#c8283a', c2: '#a01e2e', border: '#f2c14e', blouse: '#f2c14e', mehendi: true } });
CHARS.mituS = Object.assign({}, CHARS.mitu, { costume: { type: 'frock', c1: '#24345e', c2: '#1a2748', top: '#f4f4f0' } });
CHARS.roniS = Object.assign({}, CHARS.roni, { costume: { type: 'shorts', c1: '#24345e', top: '#f4f4f0', topType: 'shirt' } });
CHARS.dadi.costume.border = '#8a3b2e';
const _dummy = {
};

// ---------- drawing primitives ----------
function capsule(ctx, x1, y1, x2, y2, w, color) {
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); ctx.fill();
}
function poly(ctx, pts, color) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath(); ctx.fill();
}
function rrect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}
const OUT = 'rgba(40,24,16,0.85)';

// forward kinematics for a limb: angles absolute from down (+ forward = +x)
function limb(x, y, a1, l1, a2abs, l2) {
  const kx = x + Math.sin(a1 * D2R) * l1, ky = y + Math.cos(a1 * D2R) * l1;
  const fx = kx + Math.sin(a2abs * D2R) * l2, fy = ky + Math.cos(a2abs * D2R) * l2;
  return [kx, ky, fx, fy];
}

// ---------- the main character drawer ----------
function drawActor(ctx, a, t, extra) {
  const C = CHARS[a.char];
  if (a.char === 'prop') { drawPropActor(ctx, a, t); return; }
  if (a.vis <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= a.vis;
  ctx.translate(a.x, a.y);
  // ground shadow
  ctx.save(); ctx.scale(a.s, a.s);
  const shadowW = (C.hipW + 28) * (a.tF > 60 ? 1.5 : 1);
  if (!SIL) ellipse(ctx, a.tF > 60 ? 18 : 0, 2, shadowW, 8, 'rgba(60,35,15,0.25)');
  ctx.restore();
  ctx.scale(a.s * a.face, a.s);

  // ---- walking ----
  const spd = extra.speed || 0; // world units/sec
  let tF = a.tF, sF = a.sF, tB = a.tB, sB = a.sB, bob = a.bob, lean = a.lean;
  const walkAmt = clamp(Math.abs(spd) / 60, 0, 1) * (a.tF < 40 ? 1 : 0);
  if (walkAmt > 0) {
    const ph = extra.phase;
    const sw = 24 * walkAmt * (C.kid ? 1.15 : 1);
    tF = lerp(tF, Math.sin(ph) * sw, walkAmt);
    tB = lerp(tB, -Math.sin(ph) * sw, walkAmt);
    sF = lerp(sF, tF - Math.max(0, Math.cos(ph)) * 30 * walkAmt, walkAmt);
    sB = lerp(sB, tB - Math.max(0, -Math.cos(ph)) * 30 * walkAmt, walkAmt);
    bob += -Math.abs(Math.cos(ph)) * 4 * walkAmt;
    lean += 4 * walkAmt + (C.kid ? 3 : 0);
  }
  // breathing / idle
  const seed = extra.seed;
  const breath = Math.sin(t * 1.6 + seed) * 1.0;
  let lean0 = 0;
  const idleHead = noise1(t * 0.35 + seed * 7) * 2.2;
  // procedural acting layers
  let aF = a.aF, eF = a.eF, aB = a.aB, eB = a.eB, nod = a.nod;
  if (a.fidget) { aF += Math.sin(t * 6 + seed) * 9 * a.fidget; eF += Math.sin(t * 6 + seed + 1.2) * 16 * a.fidget; aB += Math.sin(t * 5 + seed + 2) * 5 * a.fidget; eB += Math.sin(t * 5.5 + seed) * 8 * a.fidget; }
  if (a.pat) { const k = patPulse(t) * a.pat; if (a.patArm === 'F') { aF -= 22 * k; eF -= 12 * k; } else { aB -= 22 * k; eB -= 12 * k; } }
  if (a.shake) { nod += Math.abs(Math.sin(t * 13)) * -3 * a.shake; bob += Math.abs(Math.sin(t * 13)) * -2 * a.shake; }
  if (a.wobble) { lean += Math.sin(t * 6.5) * 7 * a.wobble; }
  if (a.tiptoe) bob -= 6 * a.tiptoe;

  // leg FK, hip placed so lowest foot touches ground
  const fF = limb(0, 0, tF, C.thigh, sF, C.shin);
  const fB = limb(0, 0, tB, C.thigh, sB, C.shin);
  let hipY = -Math.max(fF[3], fB[3], fF[1] + 6, fB[1] + 6) + bob - a.lift;
  const hipX = 0;
  const hunch = (C.hunch || 0);
  const torsoA = (lean + hunch * 0.5) * D2R;
  const shY = -C.torso;
  const cos = Math.cos(torsoA), sin = Math.sin(torsoA);
  const toW = (lx, ly) => [hipX + lx * cos - ly * sin, hipY + lx * sin + ly * cos]; // torso local -> char
  const [shx, shy] = toW(0, shY + breath * 0.4);

  const cos2 = C.costume;
  const skin = C.skin, skinD = shade(skin, -0.18);
  // arm FK (in char space)
  const armAng = (aa) => aa + lean * 0.6 + hunch * 0.3;
  const armB = limb(shx - 6, shy + 6, armAng(aB), C.uarm, armAng(aB) + eB, C.farm);
  const armF = limb(shx + 4, shy + 8, armAng(aF), C.uarm, armAng(aF) + eF, C.farm);
  const sleeve = cos2.type === 'sari' ? cos2.blouse : (cos2.top || cos2.c1);
  const armW = C.kid ? 11 : 14;

  // ---- back arm ----
  drawArm(ctx, shx - 6, shy + 6, armB, armW, shade(skin, -0.25), shade(sleeve, -0.25), cos2, true);
  if (a.holdB) drawHeld(ctx, a.holdB, armB[2], armB[3], armAng(aB) + eB + a.holdBRot, a, t, true);

  // ---- legs ----
  const legW = C.kid ? 14 : 19;
  const footY = (f) => f[3];
  const drawLeg = (f, hx, hy, back) => {
    const k = back ? -0.22 : 0;
    const legC = { sari: cos2.c1, lungi: cos2.c1, pants: cos2.c1, shorts: skin, frock: skin }[cos2.type];
    const lc = shade(legC.startsWith('#') ? legC : '#888888', k);
    // pants/lungi/sari: cloth leg
    if (cos2.type === 'shorts' || cos2.type === 'frock') {
      capsule(ctx, hx, hy, hx + f[0], hy + f[1], legW, shade(skin, k - 0.05));
      capsule(ctx, hx + f[0], hy + f[1], hx + f[2], hy + f[3], legW - 2, shade(skin, k - 0.05));
      if (cos2.type === 'shorts') capsule(ctx, hx, hy, hx + f[0] * 0.55, hy + f[1] * 0.55, legW + 6, shade(cos2.c1, k));
    } else {
      const w = cos2.type === 'pants' ? legW + 2 : legW + 10;
      capsule(ctx, hx, hy, hx + f[0], hy + f[1], w, lc);
      capsule(ctx, hx + f[0], hy + f[1], hx + f[2], hy + f[3] - 4, w - (cos2.type === 'pants' ? 3 : 0), lc);
    }
    // foot
    const fx = hx + f[2], fy = hy + f[3];
    const sh = a.sandal === 'none' || (a.sandal === 'one' && back) ? 0 : 1;
    ellipse(ctx, fx + 7, fy - 3, C.kid ? 9 : 12, 5, shade(skin, k - 0.1));
    if (sh) { ellipse(ctx, fx + 7, fy + 1, C.kid ? 11 : 14, 3, back ? '#5a3a28' : '#7a4a30'); capsule(ctx, fx + 4, fy - 5, fx + 10, fy - 2, 3, back ? '#5a3a28' : '#8a5a38'); }
  };
  drawLeg(fB, hipX - 4, hipY, true);
  // skirts / lungi fill
  if (cos2.type === 'sari' || cos2.type === 'lungi') drawSkirt(ctx, cos2, hipX, hipY, fF, fB, C, a, t, torsoA);
  else if (cos2.type !== 'frock') drawLeg(fF, hipX + 4, hipY, false);
  if (cos2.type === 'sari' || cos2.type === 'lungi') { /* front foot visible below skirt */ drawFootOnly(ctx, fF, hipX + 4, hipY, skin, a.sandal !== 'none', C); }
  if (cos2.type === 'frock') drawLeg(fF, hipX + 4, hipY, false), drawSkirt(ctx, cos2, hipX, hipY, fF, fB, C, a, t, torsoA, true);

  // ---- torso ----
  drawTorso(ctx, C, cos2, toW, hipX, hipY, shY, a, t, torsoA);

  // ---- head ----
  const neckTop = toW(4 + hunch * 0.9, shY - C.neck + breath * 0.3);
  const headA = (a.head + idleHead + hunch * 0.6) * D2R;
  ctx.save();
  ctx.translate(neckTop[0], neckTop[1] + nod);
  capsule(ctx, 0, 6, -2, 14, C.kid ? 10 : 13, skinD);
  ctx.rotate(headA * 0.5 + torsoA * 0.5);
  ctx.translate(0, -C.headR * 0.95);
  ctx.rotate(headA * 0.5);
  drawHead(ctx, C, a, t, extra);
  ctx.restore();

  if (a.carry === 'baby') { const p = toW(C.shW * 1.05 + 8, shY + 34); ctx.save(); ctx.translate(p[0], p[1]); drawProp(ctx, 'babyShoulder', { fist: a.fist }, t); ctx.restore(); }
  // ---- front arm ----
  drawArm(ctx, shx + 4, shy + 8, armF, armW, skin, sleeve, cos2, false);
  if (a.hold) drawHeld(ctx, a.hold, armF[2], armF[3], armAng(aF) + eF + a.holdRot, a, t);
  // sari anchal over front shoulder (drawn after arm for depth)
  if (cos2.type === 'sari') {
    const p1 = toW(-C.shW * 0.9, shY + 4), p2 = toW(C.shW * 0.7, shY + 2), p3 = toW(C.shW * 0.9, shY + 30), p4 = toW(-C.shW, shY + 46);
    poly(ctx, [p1, p2, [p2[0] + 4, p2[1] + 6], p3, p4], shade(cos2.c1, 0.06));
    capsule(ctx, p2[0] + 2, p2[1] + 4, p3[0], p3[1], 4, cos2.border);
  }
  ctx.restore();
}

function drawFootOnly(ctx, f, hx, hy, skin, sandal, C) {
  const fx = hx + f[2], fy = hy + f[3];
  ellipse(ctx, fx + 8, fy - 3, 12, 5, skin);
  if (sandal) { ellipse(ctx, fx + 8, fy + 1, 15, 3, '#7a4a30'); capsule(ctx, fx + 5, fy - 5, fx + 11, fy - 2, 3, '#8a5a38'); }
}

function drawArm(ctx, sx, sy, arm, w, skin, sleeve, cos2, back) {
  const [ex, ey, hx, hy] = arm;
  capsule(ctx, sx, sy, ex, ey, w, skin);
  capsule(ctx, ex, ey, hx, hy, w - 2, skin);
  // sleeve
  const sl = cos2.topType === 'genji' ? 0.25 : cos2.topType === 'shirt' ? 0.9 : 0.5;
  capsule(ctx, sx, sy, lerp(sx, ex, sl), lerp(sy, ey, sl), w + 5, sleeve);
  if (cos2.topType === 'shirt' && sl > 0.8) capsule(ctx, ex, ey, lerp(ex, hx, 0.35), lerp(ey, hy, 0.35), w + 3, sleeve);
  ellipse(ctx, hx, hy, w * 0.62, w * 0.58, skin);
  if (cos2.mehendi && !back) ellipse(ctx, hx, hy, w * 0.35, w * 0.32, '#a4442a');
}

function drawSkirt(ctx, c, hx, hy, fF, fB, C, a, t, torsoA, frockOnly) {
  const col = c.c1, dark = c.c2 || shade(c.c1, -0.15);
  const w = C.hipW;
  const kF = [hx + fF[0], hy + fF[1]], aF = [hx + fF[2], hy + fF[3]];
  const kB = [hx + fB[0], hy + fB[1]], aB = [hx + fB[2], hy + fB[3]];
  const sway = Math.sin(t * 1.3) * 1.5;
  if (frockOnly) {
    const len = C.thigh * 1.0;
    const dx = Math.sin(((fF[0] > 0 ? 1 : 0) * 0.5 + 0.0)) * (kF[0] - hx) * 0.8;
    const sitting = fF[1] < C.thigh * 0.7;
    ctx.fillStyle = col; ctx.beginPath();
    ctx.moveTo(hx - w, hy - 10); ctx.lineTo(hx + w, hy - 10);
    if (sitting) { ctx.quadraticCurveTo(kF[0] + 14, kF[1] - 18, kF[0] + 12, kF[1] + 6); ctx.lineTo(hx - w - 6, hy + 14); }
    else { ctx.quadraticCurveTo(hx + w + 14 + dx * 0.4, hy + len * 0.5, hx + w + 12 + dx, hy + len + sway); ctx.quadraticCurveTo(hx + dx * 0.5, hy + len + 7, hx - w - 12 + dx * 0.3, hy + len - 2 - sway); }
    ctx.closePath(); ctx.fill();
    if (!sitting) { ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(hx - w - 10 + dx * 0.3, hy + len - 6); ctx.quadraticCurveTo(hx + dx * 0.5, hy + len + 2, hx + w + 10 + dx, hy + len - 4); ctx.stroke(); ctx.setLineDash([]); }
    return;
  }
  const sitting = fF[1] < C.thigh * 0.7;
  const lw = w * 1.55 + 8;
  if (sitting) {
    // cloth wrapped over each leg
    capsule(ctx, kB[0], kB[1], aB[0], aB[1] - 6, 24, dark);
    capsule(ctx, hx - 4, hy, kB[0], kB[1], lw - 6, dark);
    ellipse(ctx, hx - 2, hy - 6, w + 2, w - 2, col);
    capsule(ctx, hx, hy - 4, kF[0], kF[1], lw, col);
    // shin drape flares toward the feet
    const ang = Math.atan2(aF[1] - kF[1], aF[0] - kF[0]);
    const nx = -Math.sin(ang), ny = Math.cos(ang);
    poly(ctx, [[kF[0] + nx * 15, kF[1] + ny * 15 - 10], [kF[0] - nx * 15, kF[1] - ny * 15 - 10], [aF[0] - nx * 19, aF[1] - ny * 19 - 4], [aF[0] + nx * 19, aF[1] + ny * 19 - 4]], col);
    ellipse(ctx, kF[0], kF[1] - 4, lw / 2, lw / 2 - 2, col);
    ctx.strokeStyle = dark; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(hx + 6, hy - 6); ctx.quadraticCurveTo((hx + kF[0]) / 2, hy + 4, kF[0] - 6, kF[1] + 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(kF[0] + 6, kF[1] + 10); ctx.lineTo(aF[0] + 4, aF[1] - 10); ctx.stroke();
    if (c.border) { capsule(ctx, aF[0] - nx * 20, aF[1] - ny * 20 - 6, aF[0] + nx * 20, aF[1] + ny * 20 - 6, 5, c.border); }
    if (c.check) { ctx.strokeStyle = c.check; ctx.lineWidth = 2; for (let k = 0.2; k < 1; k += 0.25) { const px = lerp(hx, kF[0], k), py = lerp(hy, kF[1], k); ctx.beginPath(); ctx.moveTo(px, py - lw / 2 + 2); ctx.lineTo(px, py + lw / 2 - 2); ctx.stroke(); } }
    return;
  }
  // standing / walking: a column of cloth that follows both legs, flared hem
  const bot = Math.max(aF[1], aB[1]) - 5;
  const minX = Math.min(aF[0], aB[0]) - 17, maxX = Math.max(aF[0], aB[0]) + 17;
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(hx - w - 2, hy - 14);
  ctx.lineTo(hx + w + 1, hy - 14);
  ctx.quadraticCurveTo(Math.max(kF[0], kB[0]) + w * 0.7, (kF[1] + hy) / 2, maxX + sway, bot);
  ctx.quadraticCurveTo((minX + maxX) / 2, bot + 6, minX + sway, bot);
  ctx.quadraticCurveTo(Math.min(kF[0], kB[0]) - w * 0.8, (kB[1] + hy) / 2, hx - w - 2, hy - 14);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = dark; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(hx + 2 + i * 7, hy + 6); ctx.quadraticCurveTo(hx + 4 + i * 9, (hy + bot) / 2, lerp(minX, maxX, 0.45 + i * 0.16) + sway, bot - 6); ctx.stroke(); }
  if (c.border) { ctx.strokeStyle = c.border; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(minX + 2 + sway, bot - 4); ctx.quadraticCurveTo((minX + maxX) / 2, bot + 2, maxX - 2 + sway, bot - 4); ctx.stroke(); }
  if (c.check) { ctx.strokeStyle = c.check; ctx.lineWidth = 2; ctx.save(); ctx.clip(); for (let yy = hy; yy < bot; yy += 17) { ctx.beginPath(); ctx.moveTo(minX - 20, yy); ctx.lineTo(maxX + 20, yy + 3); ctx.stroke(); } for (let xx = minX; xx < maxX; xx += 17) { ctx.beginPath(); ctx.moveTo(xx, hy); ctx.lineTo(xx + 2, bot); ctx.stroke(); } ctx.restore(); }
}


function spoly(ctx, pts, color) { // rounded polygon through edge midpoints
  ctx.fillStyle = color; ctx.beginPath();
  const n = pts.length, mid = (i) => [(pts[i][0] + pts[(i + 1) % n][0]) / 2, (pts[i][1] + pts[(i + 1) % n][1]) / 2];
  let m = mid(n - 1); ctx.moveTo(m[0], m[1]);
  for (let i = 0; i < n; i++) { const q = mid(i); ctx.quadraticCurveTo(pts[i][0], pts[i][1], q[0], q[1]); }
  ctx.closePath(); ctx.fill();
}
function drawTorso(ctx, C, c, toW, hx, hy, shY, a, t, torsoA) {
  const w = C.shW, hw = C.hipW;
  const top = c.type === 'sari' ? c.blouse : (c.top || c.c1);
  const breath = Math.sin(t * 1.6) * 0.8;
  const pts = [toW(-hw, 0), toW(hw, 0), toW(w + 2, shY + 18), toW(w - 4, shY - 2 - breath), toW(-w + 2, shY - 4 - breath), toW(-w - 4, shY + 14)];
  if (c.type === 'sari') {
    // midriff skin + blouse + draped body
    spoly(ctx, pts, shade(C.skin, -0.05));
    poly(ctx, [toW(-w - 2, shY + 30), toW(w + 2, shY + 30), toW(w - 2, shY - 2), toW(-w + 2, shY - 4)], top);
    // sari body wrap
    poly(ctx, [toW(-hw - 2, 2), toW(hw + 2, 2), toW(hw + 2, -14), toW(w - 2, shY + 30), toW(-w + 6, shY + 6), toW(-hw, -20)], c.c1);
    ctx.strokeStyle = c.c2 || shade(c.c1, -0.15); ctx.lineWidth = 2.5;
    ctx.beginPath(); const q1 = toW(-w + 6, shY + 10), q2 = toW(hw, -12); ctx.moveTo(q1[0], q1[1]); ctx.lineTo(q2[0], q2[1]); ctx.stroke();
    const b1 = toW(-w + 4, shY + 4), b2 = toW(w - 2, shY + 28);
    capsule(ctx, b1[0], b1[1], b2[0], b2[1], 5, c.border);
  } else if (c.type === 'frock') {
    spoly(ctx, pts, top);
    const c1 = toW(-w + 2, shY + 2), c2 = toW(w - 2, shY + 2);
    capsule(ctx, c1[0], c1[1], c2[0], c2[1], 6, '#ffffff');
  } else {
    spoly(ctx, pts, top);
    if (c.topType === 'shirt') {
      ctx.strokeStyle = shade(top.startsWith('#') ? top : '#888888', -0.25); ctx.lineWidth = 2;
      const p1 = toW(w * 0.4, shY + 4), p2 = toW(w * 0.5, -4);
      ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
      for (let i = 1; i < 4; i++) { const b = toW(w * 0.46, shY + 4 + (-shY - 8) * i / 4); ellipse(ctx, b[0] + 3, b[1], 1.8, 1.8, '#ddd'); }
      const col = toW(0, shY); poly(ctx, [toW(-6, shY - 2), toW(w * 0.5, shY + 12), toW(w * 0.7, shY - 2)], shade(top, -0.1));
    }
    if (c.topType === 'genji') {
      const n = toW(w * 0.35, shY + 2); ellipse(ctx, n[0], n[1] + 3, 7, 5, shade(C.skin, -0.08));
    }
    if (c.type === 'lungi') { const k1 = toW(-hw, -8), k2 = toW(hw + 2, -8); capsule(ctx, k1[0], k1[1], k2[0], k2[1], 8, c.c2); }
    if (c.type === 'pants' || c.type === 'shorts') { const k1 = toW(-hw, -2), k2 = toW(hw, -2); capsule(ctx, k1[0], k1[1], k2[0], k2[1], 5, shade(c.c1, -0.2)); }
  }
  // gamchha on shoulder
  if (a.gamchha) { const g1 = toW(-w, shY + 2), g2 = toW(w * 0.6, shY - 2), g3 = toW(w * 0.7, shY + 40); poly(ctx, [g1, g2, g3, [g3[0] - 12, g3[1]], toW(-w + 4, shY + 20)], '#c23b3b'); ctx.strokeStyle = '#f2d35a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(g2[0], g2[1] + 8); ctx.lineTo(g3[0] - 4, g3[1] - 6); ctx.stroke(); }
}

// ---------- head & face ----------
function drawHead(ctx, C, a, t, extra) {
  const R = C.headR;
  const skin = C.skin, skinD = shade(skin, -0.12);
  const style = C.hairStyle;
  const cs = C.costume;
  const ghom = a.ghomta > 0.5 && cs.type === 'sari';
  // ---- behind head ----
  if (!ghom && (style === 'bun' || style === 'bunWhite')) { ellipse(ctx, -R * 0.82, -R * 0.12, R * 0.42, R * 0.4, C.hair); ellipse(ctx, -R * 0.7, -R * 0.22, R * 0.14, R * 0.12, shade(C.hair === '#e8e6e0' ? '#bbbbbb' : '#333333', 0)); }
  if (style === 'braids') {
    const sw = Math.sin(t * 2 + extra.seed) * 4;
    ctx.strokeStyle = C.hair; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-R * 0.6, R * 0.1); ctx.quadraticCurveTo(-R * 0.85 + sw, R * 0.8, -R * 0.75 + sw, R * 1.35); ctx.stroke();
    ellipse(ctx, -R * 0.75 + sw, R * 1.4, 6, 5, '#e23d6d');
  }
  if (ghom) { // sari drape behind head
    ctx.fillStyle = shade(cs.c1, -0.06); ctx.beginPath();
    ctx.moveTo(-R * 1.1, R * 1.4); ctx.quadraticCurveTo(-R * 1.35, -R * 0.5, -R * 0.35, -R * 1.18);
    ctx.quadraticCurveTo(R * 0.45, -R * 1.32, R * 0.62, -R * 0.82); ctx.lineTo(R * 0.2, -R * 0.4);
    ctx.quadraticCurveTo(-R * 0.4, R * 0.3, -R * 0.1, R * 1.4); ctx.closePath(); ctx.fill();
  }
  // ---- face ----
  ellipse(ctx, 0, 0, R * 0.96, R, skin);
  ellipse(ctx, R * 0.12, R * 0.3, R * 0.8, R * 0.66, skin);
  // ---- hair (covers back of head in 3/4 view) ----
  ctx.fillStyle = C.hair;
  if (style === 'bun' || style === 'bunWhite' || style === 'braids') {
    if (!ghom) {
      ctx.beginPath();
      ctx.moveTo(R * 0.78, -R * 0.42);
      ctx.quadraticCurveTo(R * 0.7, -R * 1.08, -R * 0.05, -R * 1.06);
      ctx.quadraticCurveTo(-R * 1.05, -R * 0.98, -R * 1.0, R * 0.05);
      ctx.quadraticCurveTo(-R * 0.95, R * 0.5, -R * 0.62, R * 0.62);
      ctx.quadraticCurveTo(-R * 0.5, R * 0.2, -R * 0.42, -R * 0.12);
      ctx.quadraticCurveTo(-R * 0.1, -R * 0.62, R * 0.78, -R * 0.42);
      ctx.fill();
      ctx.strokeStyle = style === 'bunWhite' ? '#c4bfb3' : 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(R * 0.15, -R * 1.02); ctx.quadraticCurveTo(-R * 0.35, -R * 0.8, -R * 0.62, -R * 0.15); ctx.stroke();
      if (style === 'bunWhite') { ctx.beginPath(); ctx.moveTo(R * 0.5, -R * 0.75); ctx.quadraticCurveTo(-R * 0.2, -R * 0.95, -R * 0.85, -R * 0.4); ctx.stroke(); }
      if (a.char === 'neela' && extra.sindoor) capsule(ctx, R * 0.16, -R * 1.0, R * 0.1, -R * 0.78, 3.5, '#d22');
    } else {
      // only a little hairline visible under the drape
      ctx.beginPath(); ctx.moveTo(R * 0.7, -R * 0.5); ctx.quadraticCurveTo(R * 0.2, -R * 0.78, -R * 0.35, -R * 0.45); ctx.quadraticCurveTo(-R * 0.1, -R * 0.55, R * 0.7, -R * 0.5); ctx.fill();
    }
  } else if (style === 'short' || style === 'side' || style === 'boy') {
    ctx.beginPath();
    ctx.moveTo(R * 0.86, -R * 0.38);
    ctx.quadraticCurveTo(R * 0.92, -R * 1.12, -R * 0.05, -R * 1.12);
    ctx.quadraticCurveTo(-R * 1.08, -R * 1.02, -R * 0.98, R * 0.12);
    ctx.quadraticCurveTo(-R * 0.82, R * 0.42, -R * 0.55, R * 0.4);
    ctx.quadraticCurveTo(-R * 0.48, R * 0.0, -R * 0.38, -R * 0.2);
    if (style === 'side') ctx.quadraticCurveTo(R * 0.1, -R * 0.5, R * 0.86, -R * 0.38);
    else ctx.quadraticCurveTo(R * 0.2, -R * 0.68, R * 0.86, -R * 0.38);
    ctx.fill();
    if (style === 'short') { ctx.fillStyle = 'rgba(200,200,200,0.55)'; ctx.beginPath(); ctx.ellipse(-R * 0.5, -R * 0.05, R * 0.1, R * 0.2, 0, 0, TAU); ctx.fill(); }
  } else if (style === 'kid' || style === 'baby') {
    const k = style === 'baby' ? 0.8 : 1;
    ctx.beginPath();
    ctx.moveTo(R * 0.82, -R * 0.45 * k);
    ctx.quadraticCurveTo(R * 0.85, -R * 1.1, -R * 0.05, -R * 1.08);
    ctx.quadraticCurveTo(-R * 1.05, -R * 1.0, -R * 0.98, R * 0.0);
    ctx.quadraticCurveTo(-R * 0.85, R * 0.32 * k, -R * 0.6, R * 0.3 * k);
    ctx.quadraticCurveTo(-R * 0.45, -R * 0.2, -R * 0.2, -R * 0.42);
    for (let i = 0; i < 4; i++) ctx.lineTo(R * (-0.05 + i * 0.24), -R * (0.55 + (i % 2 ? 0 : 0.16)) * k);
    ctx.closePath(); ctx.fill();
    if (a.braid > 0.01) {
      ctx.save(); ctx.globalAlpha *= clamp(a.braid, 0, 1); ctx.strokeStyle = C.hair; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-R * 0.25, -R * 1.02); ctx.quadraticCurveTo(-R * 0.2, -R * 1.5, R * 0.05, -R * 1.42); ctx.stroke();
      ellipse(ctx, R * 0.06, -R * 1.41, 4, 3.5, '#e23d6d'); ctx.restore();
    }
  }
  // bean tucked behind ear (drawn before the ear so the ear overlaps it)
  if (a.bean > 0.5) { ctx.strokeStyle = '#4f9a32'; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-R * 0.15, -R * 0.95); ctx.quadraticCurveTo(-R * 0.55, -R * 0.1, -R * 0.62, R * 0.75); ctx.stroke(); ellipse(ctx, -R * 0.15, -R * 0.96, 3, 3, '#7cb554'); }
  // ear
  ellipse(ctx, -R * 0.4, R * 0.05, R * 0.15, R * 0.21, skinD);
  ellipse(ctx, -R * 0.38, R * 0.05, R * 0.07, R * 0.11, shade(skin, -0.25));
  if (a.char === 'neela' || a.char === 'shiuli' || a.char === 'mitu') ellipse(ctx, -R * 0.38, R * 0.3, 2.5, 2.5, '#f2d36b');
  // ghomta front edge (frames the face)
  if (ghom) {
    ctx.fillStyle = cs.c1; ctx.beginPath();
    ctx.moveTo(-R * 0.6, R * 1.2); ctx.quadraticCurveTo(-R * 0.75, -R * 0.4, -R * 0.2, -R * 0.95);
    ctx.quadraticCurveTo(R * 0.45, -R * 1.25, R * 0.72, -R * 0.72); ctx.lineTo(R * 0.6, -R * 0.62);
    ctx.quadraticCurveTo(R * 0.1, -R * 0.92, -R * 0.3, -R * 0.55); ctx.quadraticCurveTo(-R * 0.55, R * 0.1, -R * 0.35, R * 1.2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = cs.border; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-R * 0.42, R * 1.1); ctx.quadraticCurveTo(-R * 0.6, -R * 0.15, -R * 0.15, -R * 0.78); ctx.quadraticCurveTo(R * 0.3, -R * 1.05, R * 0.64, -R * 0.66); ctx.stroke();
  }

  // ---- face features ----
  const talk = extra.talk || 0;
  const lx = a.lookX * R * 0.07, ly = a.lookY * R * 0.07;
  const ey = -R * 0.04;
  const eyeX = [R * 0.02, R * 0.5];
  const old = C.eyes === 'old';
  const ew = (old ? 0.13 : 0.155) * R, eh = (old ? 0.14 : 0.19) * R;
  const blink = extra.blink;
  const eo = [clamp(a.eyeL * blink, 0, 1), clamp(a.eyeR * blink, 0, 1)];
  for (let i = 0; i < 2; i++) {
    const x = eyeX[i], sc = i === 0 ? 0.86 : 1, w = ew * sc;
    const open = eo[i];
    ctx.lineCap = 'round';
    if (a.laugh > 0.5) {
      ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.moveTo(x - w, ey + 3); ctx.quadraticCurveTo(x, ey - eh * 1.2, x + w, ey + 3); ctx.stroke();
    } else if (open < 0.14) {
      ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(x - w, ey + 1); ctx.quadraticCurveTo(x, ey + eh * 0.55, x + w, ey + 1); ctx.stroke();
      ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + w, ey + 1); ctx.lineTo(x + w + 3, ey - 1); ctx.stroke();
    } else {
      const hh = eh * open;
      ellipse(ctx, x, ey, w, hh, '#fbf7ef');
      ctx.save(); ctx.beginPath(); ctx.ellipse(x, ey, w, hh, 0, 0, TAU); ctx.clip();
      ellipse(ctx, x + lx + R * 0.02, ey + ly + eh * 0.05, w * 0.66, eh * 0.72, '#3a2216');
      ellipse(ctx, x + lx + R * 0.02, ey + ly + eh * 0.08, w * 0.36, eh * 0.4, '#140b07');
      ellipse(ctx, x + lx + R * 0.06, ey + ly - eh * 0.22, w * 0.2, w * 0.2, '#ffffff');
      // upper lid shading
      ctx.fillStyle = 'rgba(80,40,20,0.18)'; ctx.fillRect(x - w, ey - hh, w * 2, hh * 0.35);
      ctx.restore();
      ctx.strokeStyle = '#24140c'; ctx.lineWidth = old ? 2 : 2.6;
      ctx.beginPath(); ctx.ellipse(x, ey, w, hh, 0, Math.PI * 1.02, Math.PI * 1.98); ctx.stroke();
      if (!old && !C.mustache && C.hairStyle !== 'boy' && C.hairStyle !== 'side' && !C.kid) { ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + w * 0.9, ey - hh * 0.4); ctx.lineTo(x + w * 1.25, ey - hh * 0.75); ctx.stroke(); } // lashes flick
    }
    // brow: inner end is toward the other eye. brow>0 worried (inner up), brow<0 cross (inner down)
    const inner = i === 0 ? 1 : -1;
    const by = ey - eh - R * 0.13;
    const bx1 = x - w * 1.15, bx2 = x + w * 1.15;
    const innerX = inner > 0 ? bx2 : bx1, outerX = inner > 0 ? bx1 : bx2;
    const innerY = by - a.brow * R * 0.11, outerY = by + Math.max(0, a.brow) * R * 0.03 + 1;
    ctx.strokeStyle = old ? '#d6d0c2' : '#1c120d'; ctx.lineWidth = old ? 3.4 : 3.6;
    ctx.beginPath(); ctx.moveTo(outerX, outerY); ctx.quadraticCurveTo(x, by - R * 0.06 - a.brow * R * 0.04, innerX, innerY); ctx.stroke();
  }
  if (old) {
    ctx.strokeStyle = 'rgba(90,50,30,0.42)'; ctx.lineWidth = 1.5;
    const xr = eyeX[1] + ew + 3;
    ctx.beginPath(); ctx.moveTo(xr, ey - 2); ctx.lineTo(xr + 6, ey - 6); ctx.moveTo(xr, ey + 3); ctx.lineTo(xr + 6, ey + 5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-R * 0.05, -R * 0.62); ctx.quadraticCurveTo(R * 0.3, -R * 0.69, R * 0.62, -R * 0.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(R * 0.52, R * 0.3); ctx.quadraticCurveTo(R * 0.46, R * 0.5, R * 0.56, R * 0.62); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(eyeX[0] - ew, ey + eh + 3); ctx.quadraticCurveTo(eyeX[0], ey + eh + 6, eyeX[0] + ew, ey + eh + 3); ctx.stroke();
  }
  if (a.glasses > 0.5) {
    ctx.strokeStyle = a.char === 'mitu' ? '#c0305a' : '#3a2a20'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(eyeX[0], ey, ew * 1.45, ew * 1.3, 0, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(eyeX[1], ey, ew * 1.6, ew * 1.4, 0, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(eyeX[0] + ew * 1.45, ey - 1); ctx.lineTo(eyeX[1] - ew * 1.6, ey - 1); ctx.moveTo(eyeX[0] - ew * 1.45, ey); ctx.lineTo(-R * 0.4, ey - 3); ctx.stroke();
  }
  // nose
  ctx.strokeStyle = shade(skin, -0.38); ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(R * 0.34, R * 0.02); ctx.quadraticCurveTo(R * 0.56, R * 0.27, R * 0.36, R * 0.32); ctx.stroke();
  if (a.char === 'neela' || a.char === 'shiuli') ellipse(ctx, R * 0.42, R * 0.27, 2.4, 2.4, '#f2d36b');
  // cheeks
  ellipse(ctx, R * 0.66, R * 0.3, R * 0.13, R * 0.08, `rgba(225,95,85,${0.12 + a.cheek * 0.35})`);
  ellipse(ctx, -R * 0.02, R * 0.3, R * 0.1, R * 0.07, `rgba(225,95,85,${0.08 + a.cheek * 0.3})`);
  if (C.mustache) { ctx.fillStyle = '#1d1612'; ctx.beginPath(); ctx.moveTo(R * 0.08, R * 0.47); ctx.quadraticCurveTo(R * 0.3, R * 0.36, R * 0.56, R * 0.46); ctx.quadraticCurveTo(R * 0.32, R * 0.53, R * 0.08, R * 0.47); ctx.fill(); }
  // mouth
  const mx = R * 0.3, my = R * 0.58;
  const open = clamp(a.mouth + talk, 0, 1);
  const sm = a.smile;
  const mw = R * (0.2 + Math.max(0, sm) * 0.06);
  if (open > 0.06) {
    ctx.fillStyle = '#5a1f1a'; ctx.beginPath();
    ctx.moveTo(mx - mw, my - sm * 3);
    ctx.quadraticCurveTo(mx, my + sm * 4 - 2, mx + mw, my - sm * 3);
    ctx.quadraticCurveTo(mx, my + R * 0.34 * open + Math.max(0, sm) * 5, mx - mw, my - sm * 3);
    ctx.fill();
    if (open > 0.3) ellipse(ctx, mx, my + R * 0.2 * open, mw * 0.5, R * 0.06 * open, '#c4544a');
    if (sm > 0.3 && !old) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(mx - mw * 0.8, my - sm * 3 + 1); ctx.quadraticCurveTo(mx, my + sm * 3, mx + mw * 0.8, my - sm * 3 + 1); ctx.lineTo(mx + mw * 0.6, my - sm * 3 + 4); ctx.quadraticCurveTo(mx, my + sm * 3 + 2, mx - mw * 0.6, my - sm * 3 + 4); ctx.fill(); }
  } else {
    ctx.strokeStyle = '#4a201a'; ctx.lineWidth = 2.6; ctx.beginPath();
    ctx.moveTo(mx - mw, my - sm * 4);
    ctx.quadraticCurveTo(mx, my + sm * 7, mx + mw, my - sm * 4);
    ctx.stroke();
  }
  if (a.tear > 0.01) {
    ctx.save(); ctx.globalAlpha *= clamp(a.tear, 0, 1);
    const tx = eyeX[1] - 2, ty = ey + eh;
    ctx.fillStyle = 'rgba(175,220,250,0.95)'; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + 5, ty + 16 * a.tear, tx, ty + 20 * a.tear); ctx.quadraticCurveTo(tx - 5, ty + 16 * a.tear, tx, ty); ctx.fill();
    ctx.restore();
  }
}


// ---------- props ----------
function drawProp(ctx, kind, p, t) {
  p = p || {};
  switch (kind) {
    case 'car': { // red plastic toy car, ~ 46 wide
      const wr = (p.wheel || 0);
      if (!SIL) ellipse(ctx, 0, 3, 26, 4, 'rgba(0,0,0,0.2)');
      rrect(ctx, -24, -22, 48, 16, 6, '#d8262b');
      rrect(ctx, -12, -34, 26, 14, 5, '#e8383c');
      rrect(ctx, -8, -31, 9, 9, 2, '#bfe6f5'); rrect(ctx, 3, -31, 9, 9, 2, '#bfe6f5');
      rrect(ctx, -22, -19, 44, 4, 2, '#f05a5d');
      ellipse(ctx, 21, -14, 2.5, 2.5, '#ffe08a');
      for (const wx of [-13, 13]) {
        ellipse(ctx, wx, -5, 7.5, 7.5, '#262626'); ellipse(ctx, wx, -5, 3.2, 3.2, '#d9d9d9');
        ctx.strokeStyle = '#777'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(wx, -5); ctx.lineTo(wx + Math.cos(wr) * 6, -5 + Math.sin(wr) * 6); ctx.stroke();
        if (p.thread && wx === 13) { ctx.strokeStyle = '#f1efe6'; ctx.lineWidth = 1.4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(wx, -5, 4 + i * 1.2, wr + i, wr + i + 2.2); ctx.stroke(); } }
      }
      break;
    }
    case 'cup': rrect(ctx, -9, -16, 18, 16, 4, '#f6f3ea'); ctx.strokeStyle = '#f6f3ea'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(10, -9, 5, -1.4, 1.4); ctx.stroke(); ellipse(ctx, 0, -15, 8, 2.5, '#9a5b2e'); capsule(ctx, -9, -4, 9, -4, 2, '#5aa0d0'); break;
    case 'bowl': ctx.fillStyle = '#c9c9c4'; ctx.beginPath(); ctx.moveTo(-16, -12); ctx.quadraticCurveTo(0, 8, 16, -12); ctx.closePath(); ctx.fill(); ellipse(ctx, 0, -12, 16, 4, p.full ? '#f7f4ea' : '#a8a8a3'); if (p.full) ellipse(ctx, 0, -14, 12, 5, '#fbfaf4'); break;
    case 'plate': ellipse(ctx, 0, 0, 30, 9, '#d8d8d2'); ellipse(ctx, 0, -1, 24, 6, '#bdbdb7'); if (p.rice) ellipse(ctx, -4, -4, 15 * p.rice, 6 * p.rice, '#f6f3e6'); if (p.fish) ellipse(ctx, 12, -3, 8, 3.5, '#c98a3a'); break;
    case 'bean': ctx.strokeStyle = '#5c9a3a'; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-2, 0); ctx.quadraticCurveTo(10, -18, 4, -40); ctx.stroke(); break;
    case 'beanHalf': ctx.strokeStyle = '#5c9a3a'; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(3, -18); ctx.stroke(); break;
    case 'broom': ctx.strokeStyle = '#c9a25a'; ctx.lineWidth = 2; for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(i * 3.5 + (p.sweep || 0), 62); ctx.stroke(); } capsule(ctx, 0, -6, 0, 14, 9, '#8a5a2a'); break;
    case 'cloth': ctx.fillStyle = p.color || '#e9e2f2'; ctx.beginPath(); ctx.moveTo(-6, -4); ctx.quadraticCurveTo(10 + Math.sin(t * 5) * 3, 10, 2, 34); ctx.lineTo(-10, 32); ctx.quadraticCurveTo(-14, 10, -6, -4); ctx.fill(); break;
    case 'clothWide': ctx.fillStyle = p.color || '#f2f2ee'; ctx.beginPath(); ctx.moveTo(-30, -4); ctx.lineTo(30, -4); ctx.lineTo(30 + Math.sin(t * 9) * (p.snap || 0) * 18, 30); ctx.lineTo(-30, 30); ctx.closePath(); ctx.fill(); break;
    case 'money': for (let i = 0; i < 3; i++) { ctx.save(); ctx.rotate((i - 1) * 0.18); rrect(ctx, -6, -24, 14, 26, 2, ['#8fbf7f', '#c7a7d8', '#e4c07c'][i]); ctx.restore(); } break;
    case 'tin': rrect(ctx, -18, -30, 36, 30, 4, '#2d6aa8'); rrect(ctx, -19, -33, 38, 7, 3, '#3d82c4'); ellipse(ctx, 0, -16, 9, 7, '#e8c35a'); break;
    case 'glasses': ctx.strokeStyle = '#3a2a20'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(-8, 0, 7, 6, 0, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.ellipse(8, 0, 7, 6, 0, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-1, 0); ctx.lineTo(1, 0); ctx.moveTo(15, -1); ctx.lineTo(28, 6); ctx.stroke(); ctx.strokeStyle = '#f1efe6'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(20, 2); ctx.lineTo(23, 5); ctx.stroke(); break;
    case 'gamchha': ctx.fillStyle = '#c23b3b'; ctx.beginPath(); ctx.moveTo(-12, -4); ctx.lineTo(12, -4); ctx.lineTo(10 * (p.fold == null ? 1 : 1 - p.fold * 0.5), 40 * (p.fold == null ? 1 : 1 - p.fold * 0.7)); ctx.lineTo(-10, 40 * (p.fold == null ? 1 : 1 - p.fold * 0.7)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#f2d35a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-12, 6); ctx.lineTo(12, 6); ctx.stroke(); break;
    case 'baby': { // infant bundle (held)
      ellipse(ctx, 0, 0, 22, 14, '#f3e3a6', -0.5); ellipse(ctx, 18, -14, 12, 12, '#c8915f'); ellipse(ctx, 16, -20, 9, 6, '#1a1310'); ellipse(ctx, 22, -12, 1.8, 1, '#2a1a12');
      ctx.strokeStyle = '#4a201a'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(23, -8, 2.5, 0.2, 2.8); ctx.stroke();
      if (p.fist) ellipse(ctx, 26, 0, 5, 5, '#c8915f');
      break;
    }
    case 'glass': ctx.fillStyle = 'rgba(210,235,245,0.8)'; ctx.beginPath(); ctx.moveTo(-8, -24); ctx.lineTo(8, -24); ctx.lineTo(6, 0); ctx.lineTo(-6, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(120,180,230,0.7)'; ctx.fillRect(-6.5, -14 * (p.fill || 0), 13, 14 * (p.fill || 0)); break;
    case 'jug': ctx.fillStyle = '#8a8f96'; ctx.beginPath(); ctx.moveTo(-12, -32); ctx.lineTo(12, -32); ctx.lineTo(14, 0); ctx.lineTo(-14, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#8a8f96'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-15, -16, 8, 1.6, 4.7); ctx.stroke(); break;
    case 'sandal': ellipse(ctx, 0, 0, 14, 4, '#7a4a30'); capsule(ctx, -3, -4, 4, -1, 3, '#8a5a38'); break;
    case 'bag': rrect(ctx, -20, -36, 40, 36, 7, '#2f6fb0'); rrect(ctx, -14, -24, 28, 14, 4, '#3f86cc'); ctx.strokeStyle = '#1f4f80'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -36, 10, Math.PI, 0); ctx.stroke(); break;
    case 'pot': ctx.fillStyle = '#7a7d84'; ctx.beginPath(); ctx.ellipse(0, -20, 30, 24, 0, 0, TAU); ctx.fill(); ellipse(ctx, 0, -42, 20, 6, '#5d6066'); ellipse(ctx, -8, -28, 6, 12, 'rgba(255,255,255,0.18)'); break;
    case 'lid': ellipse(ctx, 0, 0, 14, 5, '#9aa0a8'); ellipse(ctx, 0, -3, 4, 3, '#6a7078'); break;
    case 'pencil': capsule(ctx, -12, 0, 12, 0, 4, '#f2c230'); capsule(ctx, 12, 0, 16, 0, 2, '#3a2a20'); break;
    case 'basket': ctx.fillStyle = '#b98a45'; ctx.beginPath(); ctx.moveTo(-40, -22); ctx.lineTo(40, -22); ctx.lineTo(32, 0); ctx.lineTo(-32, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#8f6630'; ctx.lineWidth = 1.5; for (let i = -36; i < 40; i += 8) { ctx.beginPath(); ctx.moveTo(i, -22); ctx.lineTo(i * 0.8, 0); ctx.stroke(); } ctx.strokeStyle = '#5c9a3a'; ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-30 + i * 7, -22); ctx.quadraticCurveTo(-24 + i * 7, -34 - (i % 3) * 3, -14 + i * 7, -24); ctx.stroke(); } break;
    case 'chair': ctx.fillStyle = p.color || '#d9453f'; rrect(ctx, -26, -46, 52, 8, 3, p.color || '#d9453f'); rrect(ctx, -24, -96, 48, 44, 8, p.color || '#d9453f'); ctx.fillRect(-24, -46, 5, 46); ctx.fillRect(19, -46, 5, 46); ctx.fillRect(-14, -44, 4, 40); ctx.fillRect(10, -44, 4, 40); rrect(ctx, -16, -88, 32, 6, 3, 'rgba(255,255,255,0.25)'); break;
    case 'piri': rrect(ctx, -34, -14, 68, 9, 3, '#9a6a3a'); ctx.fillStyle = '#7a4f28'; ctx.fillRect(-30, -6, 6, 6); ctx.fillRect(24, -6, 6, 6); break;
    case 'thread': ctx.strokeStyle = '#f1efe6'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10, 10 + Math.sin(t * 3) * 3, 24, 4); ctx.stroke(); break;
    case 'cycle': drawCycle(ctx, p, t); break;
    case 'card': break;
    case 'babyShoulder': { // infant held upright against the shoulder, face peeking over
      ellipse(ctx, -4, 14, 17, 24, '#f3e3a6'); ellipse(ctx, -2, -16, 14, 14, '#c8915f'); ellipse(ctx, -5, -24, 11, 7, '#1a1310');
      ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(-8, -15, 2.4, 0.3, 2.8); ctx.stroke(); ctx.beginPath(); ctx.arc(2, -15, 2.4, 0.3, 2.8); ctx.stroke();
      if (p.fist) { ellipse(ctx, 12, -2, 6.5, 6, '#c8915f'); ctx.strokeStyle = '#a06a40'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(9, -4); ctx.lineTo(15, -4); ctx.moveTo(9, -1); ctx.lineTo(15, -1); ctx.stroke(); }
      break;
    }
    case 'finger': { // an old hand reaching down, index finger extended (origin = fingertip)
      const sk = p.skin || '#b9825a', skd = shade(sk, -0.15);
      ctx.fillStyle = '#efe9dc'; ctx.beginPath(); ctx.moveTo(-40, -260); ctx.lineTo(40, -260); ctx.lineTo(34, -150); ctx.lineTo(-30, -150); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#8a3b2e'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-31, -156); ctx.lineTo(35, -156); ctx.stroke();
      ellipse(ctx, 2, -112, 34, 40, sk);
      capsule(ctx, -22, -100, -26, -62, 15, skd); capsule(ctx, -8, -94, -12, -58, 15, skd); capsule(ctx, 8, -92, 6, -60, 15, skd);
      capsule(ctx, 20, -110, 4, -12, 15, sk);
      capsule(ctx, 30, -118, 40, -92, 13, sk);
      ellipse(ctx, 6, -10, 5, 4, 'rgba(255,235,215,0.7)');
      ctx.strokeStyle = 'rgba(90,50,30,0.35)'; ctx.lineWidth = 1.5; for (const yy of [-60, -40]) { ctx.beginPath(); ctx.moveTo(4 + (yy + 60) * -0.2, yy); ctx.lineTo(16 + (yy + 60) * -0.2, yy - 3); ctx.stroke(); }
      break; }
    case 'spoon': capsule(ctx, 0, 0, 26, -10, 3, '#b8bcc4'); ellipse(ctx, 0, 0, 6, 4, '#b8bcc4'); break;
    case 'tray': rrect(ctx, -40, -6, 80, 8, 3, '#b0b4ba'); break;
    case 'key': ellipse(ctx, 0, 0, 6, 6, '#d4b03a'); capsule(ctx, 4, 0, 18, 0, 3, '#d4b03a'); break;
    case 'lock': rrect(ctx, -9, -10, 18, 16, 3, '#c9a030'); ctx.strokeStyle = '#888'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -10, 6, Math.PI, 0); ctx.stroke(); break;
  }
}
function patPulse(t) { const ph = t % 1.8; const p = (x) => (x > 0 && x < 0.2) ? Math.sin(x / 0.2 * Math.PI) : 0; return p(ph) + p(ph - 0.36); }
function drawHeld(ctx, kind, x, y, ang, a, t, back) {
  ctx.save(); ctx.translate(x, y);
  const p = { wheel: a.wheel, color: back ? a.holdBColor : a.holdColor, thread: a.thread, fill: a.fill, fold: a.fold, full: a.full, rice: a.rice, fist: a.fist, sweep: Math.sin(t * 6) * 6 * (a.sweeping || 0), snap: a.snap };
  if (kind === 'car' || kind === 'cup' || kind === 'bowl' || kind === 'tin' || kind === 'glass' || kind === 'jug' || kind === 'plate') { ctx.rotate(a.holdRot * D2R * 0.3); ctx.translate(0, 8); }
  else ctx.rotate(-(ang) * D2R * 0.0 + a.holdRot * D2R);
  if (kind === 'broom') ctx.rotate(-0.5);
  drawProp(ctx, kind, p, t);
  ctx.restore();
}
function drawPropActor(ctx, a, t) {
  if (a.vis <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= a.vis; ctx.translate(a.x, a.y); ctx.rotate(a.rot * D2R); ctx.scale(a.s * (a.flip ? -1 : 1), a.s);
  drawProp(ctx, a.kind, Object.assign({}, a, { wheel: a.wheel + a.x / 7.5 }), t);
  ctx.restore();
}

function drawCycle(ctx, p, t) {
  ctx.strokeStyle = '#2a2a2e'; ctx.lineWidth = 5;
  for (const wx of [-70, 70]) { ctx.beginPath(); ctx.arc(wx, -48, 46, 0, TAU); ctx.stroke(); ctx.lineWidth = 1; for (let i = 0; i < 12; i++) { const an = i / 12 * TAU + (p.spin || 0); ctx.beginPath(); ctx.moveTo(wx, -48); ctx.lineTo(wx + Math.cos(an) * 44, -48 + Math.sin(an) * 44); ctx.stroke(); } ctx.lineWidth = 5; }
  ctx.strokeStyle = '#2b5a8a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-70, -48); ctx.lineTo(-20, -48); ctx.lineTo(30, -110); ctx.lineTo(-30, -110); ctx.lineTo(-20, -48); ctx.moveTo(30, -110); ctx.lineTo(70, -48); ctx.moveTo(-30, -110); ctx.lineTo(-38, -128); ctx.moveTo(30, -110); ctx.lineTo(36, -138); ctx.stroke();
  capsule(ctx, -50, -128, -26, -128, 8, '#222'); capsule(ctx, 24, -140, 48, -140, 4, '#555');
  ctx.strokeStyle = '#555'; ctx.lineWidth = 2; ctx.setLineDash([3, 2]); ctx.beginPath(); ctx.moveTo(-70, -44); ctx.lineTo(-20, -42); ctx.moveTo(-70, -52); ctx.lineTo(-20, -54); ctx.stroke(); ctx.setLineDash([]);
  ellipse(ctx, -20, -48, 9, 9, '#444');
}
