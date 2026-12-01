// ===== sets: the house, the courtyard, the rooms; parallax layers & light =====
'use strict';
// World layout (mid layer): veranda floor y=600, courtyard ground y>=650
const G = { floor: 600, ground: 650, lpost: 1065, dadiX: 1005, rEdge: 2010, rDoor: 2270, lDoor: 380, dDoor: 790, kitchenX: -560 };
let ZOOMK = 1.28;
const REF = { x: 1500, y: 560 };

// precomputed texture
const TEX = (() => {
  const r = rand(42); const pebbles = [], grass = [], leaves = [];
  for (let i = 0; i < 420; i++) pebbles.push([-1200 + r() * 5200, G.ground + 8 + Math.pow(r(), 1.6) * 700, 1 + r() * 3.5, r()]);
  for (let i = 0; i < 160; i++) grass.push([-1200 + r() * 5200, G.ground + 10 + r() * 700, r()]);
  for (let i = 0; i < 18; i++) leaves.push([600 + r() * 1800, G.ground + 40 + r() * 350, r() * 6, r()]);
  return { pebbles, grass, leaves };
})();

function camLayer(ctx, cam, f) {
  const z = f < 1 ? 1 + (cam.z - 1) * f : cam.z * (1 + (f - 1) * 0.6);
  const cx = REF.x + (cam.x - REF.x) * f, cy = REF.y + (cam.y - REF.y) * f;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.translate(W / 2, H / 2);
  if (cam.rot) ctx.rotate(cam.rot * D2R);
  ctx.scale(z * ZOOMK, z * ZOOMK);
  ctx.translate(-cx, -cy);
}

const LIGHT = {
  morning: { sky: ['#a9d4ef', '#f6e3c4'], tint: '#fff1dc', tintA: 0.10, mul: null },
  noon: { sky: ['#8ec8ee', '#dff0f8'], tint: '#ffffff', tintA: 0.0, mul: null },
  afternoon: { sky: ['#9cc7e2', '#f7d9a6'], tint: '#ffd9a0', tintA: 0.12, mul: '#fff0d8' },
  evening: { sky: ['#6f86b8', '#f2a77a'], tint: '#ff9e6a', tintA: 0.14, mul: '#f3c9a8' },
  dusk: { sky: ['#3a4a7c', '#b98aa0'], tint: '#8a90c8', tintA: 0.0, mul: '#9aa2cc' },
  night: { sky: ['#141a30', '#2a3456'], tint: '#000', tintA: 0, mul: '#5a6690' },
};

// ---------- background elements ----------
function palm(ctx, x, y, h, lean, t, c) {
  ctx.strokeStyle = c || '#7a6048'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + lean * 0.5, y - h * 0.5, x + lean, y - h); ctx.stroke();
  const tx = x + lean, ty = y - h;
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * TAU + Math.sin(t * 0.8 + i) * 0.05;
    const len = 120 + (i % 3) * 20;
    ctx.strokeStyle = '#3f7a3a'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * len * 0.6, ty + Math.sin(a) * len * 0.3 - 40, tx + Math.cos(a) * len, ty + Math.abs(Math.sin(a)) * 30 + 30);
    ctx.stroke();
  }
}
function treeBlob(ctx, x, y, r, c1, c2) {
  ctx.fillStyle = '#5a4434'; ctx.fillRect(x - 10, y - r * 0.4, 20, r * 1.1);
  ellipse(ctx, x, y - r * 0.9, r, r * 0.8, c1);
  ellipse(ctx, x - r * 0.55, y - r * 0.55, r * 0.6, r * 0.5, c1);
  ellipse(ctx, x + r * 0.6, y - r * 0.6, r * 0.62, r * 0.5, c1);
  ellipse(ctx, x - r * 0.2, y - r * 1.2, r * 0.5, r * 0.35, c2);
}
function banana(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#7c8f4a'; ctx.fillRect(-9, -150, 18, 150);
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.45 + Math.sin(t * 1.1 + i) * 0.05;
    ctx.save(); ctx.translate(0, -150); ctx.rotate(a);
    ctx.fillStyle = i % 2 ? '#5f9a45' : '#6fae4f';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(70, -28, 150, 6); ctx.quadraticCurveTo(70, 26, 0, 0); ctx.fill();
    ctx.strokeStyle = '#4d7e38'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(148, 5); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function tinRoof(ctx, x1, x2, yTop, yBot, col) {
  ctx.fillStyle = col || '#8d8a86';
  ctx.beginPath(); ctx.moveTo(x1 + 30, yTop); ctx.lineTo(x2 - 30, yTop); ctx.lineTo(x2 + 20, yBot); ctx.lineTo(x1 - 20, yBot); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip();
  for (let x = x1 - 20; x < x2 + 20; x += 16) { ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fillRect(x, yTop, 6, yBot - yTop); ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(x + 8, yTop, 4, yBot - yTop); }
  for (let i = 0; i < 10; i++) { ctx.fillStyle = 'rgba(140,70,30,0.12)'; ellipse(ctx, x1 + ((i * 397) % (x2 - x1)), yTop + ((i * 53) % (yBot - yTop)), 40, 10, 'rgba(140,70,30,0.13)'); }
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x1 - 20, yBot, x2 - x1 + 40, 6);
}
function door(ctx, x, y, w, h, col, open, dark) {
  rrect(ctx, x - 8, y - 8, w + 16, h + 8, 3, '#6b4a2e');
  ctx.fillStyle = dark || '#2a1e18'; ctx.fillRect(x, y, w, h);
  const o = open == null ? 0.25 : open;
  // two leaves
  const lw = w / 2 * (1 - o);
  ctx.fillStyle = col; ctx.fillRect(x, y, lw, h); ctx.fillRect(x + w - lw, y, lw, h);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2;
  for (const xx of [x, x + w - lw]) { ctx.strokeRect(xx + 6, y + 10, lw - 12, h * 0.4); ctx.strokeRect(xx + 6, y + h * 0.5, lw - 12, h * 0.42); }
}
function windowG(ctx, x, y, w, h, lit) {
  rrect(ctx, x - 6, y - 6, w + 12, h + 12, 2, '#6b4a2e');
  ctx.fillStyle = lit ? '#f4c870' : '#2c2622'; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#3b3b3e'; ctx.lineWidth = 3; for (let xx = x + 12; xx < x + w; xx += 14) { ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx, y + h); ctx.stroke(); }
  ctx.fillStyle = '#4f7f78'; ctx.fillRect(x - 28, y, 24, h); ctx.fillRect(x + w + 4, y, 24, h);
}
function post(ctx, x, y1, y2, w) {
  w = w || 22;
  ctx.fillStyle = '#7b5636'; ctx.fillRect(x - w / 2, y1, w, y2 - y1);
  ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fillRect(x - w / 2 + 3, y1, 5, y2 - y1);
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(x + w / 2 - 6, y1, 6, y2 - y1);
  rrect(ctx, x - w / 2 - 5, y2 - 16, w + 10, 16, 2, '#9a958c');
}
function houseBlock(ctx, x1, x2, wallCol, side) {
  const F = G.floor;
  // back wall
  ctx.fillStyle = wallCol; ctx.fillRect(x1, 250, x2 - x1, F - 250);
  // brick patches
  ctx.fillStyle = 'rgba(160,80,50,0.35)';
  for (let i = 0; i < 6; i++) { const bx = x1 + 60 + ((i * 331) % (x2 - x1 - 140)), by = 330 + ((i * 97) % 200); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) ctx.fillRect(bx + c * 22 + (r % 2) * 10, by + r * 11, 19, 8); }
  // dado
  ctx.fillStyle = 'rgba(0,0,0,0.10)'; ctx.fillRect(x1, F - 60, x2 - x1, 60);
  // roof shadow on wall
  const gr = ctx.createLinearGradient(0, 250, 0, 380); gr.addColorStop(0, 'rgba(0,0,0,0.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gr; ctx.fillRect(x1, 250, x2 - x1, 130);
}
function plinth(ctx, x1, x2) {
  const F = G.floor, Gd = G.ground;
  ctx.fillStyle = '#b8b2a6'; ctx.fillRect(x1, F - 4, x2 - x1, 8);
  ctx.fillStyle = '#9d978b'; ctx.fillRect(x1, F + 4, x2 - x1, Gd - F - 4);
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(x1, Gd - 8, x2 - x1, 8);
  ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.lineWidth = 2; for (let x = x1 + 40; x < x2; x += 120) { ctx.beginPath(); ctx.moveTo(x, F + 6); ctx.lineTo(x + 12, Gd - 6); ctx.stroke(); }
}

function drawSky(ctx, env, t) {
  const L = LIGHT[env.time || 'afternoon'];
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, L.sky[0]); g.addColorStop(0.75, L.sky[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (env.time === 'night') { ctx.fillStyle = 'rgba(255,255,255,0.5)'; }
}

function drawYard(ctx, cam, env, t, drawMid) {
  drawSky(ctx, env, t);
  // far layer: distant trees
  camLayer(ctx, cam, 0.35);
  for (let i = 0; i < 14; i++) treeBlob(ctx, -600 + i * 340, 520, 120 + (i % 3) * 30, i % 2 ? '#5f8f55' : '#6b9a5d', '#7fae6c');
  for (let i = 0; i < 6; i++) palm(ctx, -300 + i * 700, 520, 330 + (i % 2) * 60, 30 - (i % 3) * 25, t);
  // middle-back layer
  camLayer(ctx, cam, 0.7);
  for (let i = 0; i < 6; i++) banana(ctx, 900 + i * 210, 640, 1.1 + (i % 2) * 0.2, t);
  treeBlob(ctx, 1500, 640, 170, '#4f8a48', '#62a057');
  palm(ctx, 1320, 640, 470, -40, t);
  // bamboo fence
  ctx.fillStyle = '#b99d6a'; for (let x = 800; x < 2300; x += 18) ctx.fillRect(x, 560, 12, 90);
  ctx.fillStyle = '#9d8452'; ctx.fillRect(800, 580, 1500, 8); ctx.fillRect(800, 620, 1500, 8);
  // ---- main layer ----
  camLayer(ctx, cam, 1);
  // ground
  const gg = ctx.createLinearGradient(0, G.ground, 0, G.ground + 700);
  gg.addColorStop(0, '#c9a878'); gg.addColorStop(1, '#b8956a'); ctx.fillStyle = gg; ctx.fillRect(-2000, G.ground - 2, 7000, 1200);
  // courtyard back edge (where fence sits) dirt fill
  ctx.fillStyle = '#c4a272'; ctx.fillRect(1000, 600, 1050, 55);
  for (const p of TEX.pebbles) ellipse(ctx, p[0], p[1], p[2] * 1.4, p[2] * 0.7, p[3] > 0.5 ? 'rgba(120,90,60,0.35)' : 'rgba(235,215,180,0.5)');
  ctx.strokeStyle = 'rgba(80,130,60,0.6)'; ctx.lineWidth = 2;
  for (const g2 of TEX.grass) { if (g2[0] > 1050 && g2[0] < 1980 && g2[1] < 1000) continue; ctx.beginPath(); ctx.moveTo(g2[0], g2[1]); ctx.lineTo(g2[0] - 4, g2[1] - 10); ctx.moveTo(g2[0], g2[1]); ctx.lineTo(g2[0] + 4, g2[1] - 12); ctx.stroke(); }
  if (env.swept) { ctx.strokeStyle = 'rgba(150,115,75,0.25)'; ctx.lineWidth = 3; for (let i = 0; i < 26; i++) { const x = 1100 + (i * 37) % 800, y = 700 + (i * 53) % 260; ctx.beginPath(); ctx.arc(x, y, 30, 3.6, 5.2); ctx.stroke(); } }
  // tubewell in courtyard back
  ctx.fillStyle = '#4d5a66'; ctx.fillRect(1630, 560, 14, 80); ctx.fillRect(1610, 556, 50, 12); capsule(ctx, 1655, 562, 1700, 540, 6, '#4d5a66'); rrect(ctx, 1605, 636, 70, 14, 3, '#9c968a');
  // kitchen hut far left
  ctx.fillStyle = '#c9b48c'; ctx.fillRect(-900, 330, 330, 270); tinRoof(ctx, -930, -540, 300, 345, '#7f7b76');
  ctx.fillStyle = '#2a1e18'; ctx.fillRect(-790, 420, 110, 180);
  if (env.smoke) { for (let i = 0; i < 5; i++) { const k = ((t * 0.25 + i / 5) % 1); ellipse(ctx, -700 + Math.sin(k * 6 + i) * 20, 300 - k * 220, 20 + k * 40, 14 + k * 30, `rgba(230,230,230,${0.35 * (1 - k)})`); } }
  // LEFT HOUSE
  houseBlock(ctx, -540, 1110, '#d9d3b0');
  windowG(ctx, -180, 370, 130, 120, env.lampL);
  door(ctx, G.lDoor - 70, 330, 140, 270, '#3f7f86', env.lDoorOpen, env.lampL ? '#e0a850' : null);
  door(ctx, G.dDoor - 55, 350, 110, 250, '#3f7f86', env.dDoorOpen == null ? 0.15 : env.dDoorOpen, env.lampD ? '#e0a850' : null);
  // calendar near Dadi's door
  rrect(ctx, 905, 380, 46, 60, 2, '#f2efe6'); rrect(ctx, 910, 384, 36, 22, 2, '#d34b3c');
  plinth(ctx, -560, 1110);
  // RIGHT HOUSE
  houseBlock(ctx, 1930, 3500, '#cfdad0');
  door(ctx, G.rDoor - 75, 330, 150, 270, '#8a5a8a', env.rDoorOpen, env.lampR ? '#e8b060' : null);
  windowG(ctx, 2620, 370, 130, 120, env.lampR);
  rrect(ctx, 2900, 340, 120, 260, 2, '#2a1e18');
  plinth(ctx, 1930, 3500);
  // a single cement step down from the right veranda
  rrect(ctx, 1990, 624, 120, 8, 2, '#b8b2a6'); ctx.fillStyle = '#a49e92'; ctx.fillRect(1990, 630, 120, 22);
  // clothesline
  if (env.line) drawClothesline(ctx, env, t);
  // bunting
  if (env.bunting) drawBunting(ctx, t);
  // ----- mid: characters & props (sorted) -----
  drawMid(ctx, 'back');
  // veranda posts: in front of people on the verandas, behind people in the courtyard
  for (const x of [-420, 0, 520, G.lpost]) post(ctx, x, 280, G.floor + 2);
  for (const x of [1975, 2500, 2980, 3450]) post(ctx, x, 280, G.floor + 2);
  drawMid(ctx, 'front');
  tinRoof(ctx, -600, 1140, 210, 285, '#8d8a86');
  tinRoof(ctx, 1900, 3560, 210, 285, '#93908b');
  if (env.rain) drawRain(ctx, cam, t, env);
  if (env.drawFront) env.drawFront(ctx);
  // foreground layer
  if (env.fg !== false) { camLayer(ctx, cam, 1.35); drawYardFG(ctx, env, t); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  applyLight(ctx, env, t);
}

// blurred foreground elements are pre-rendered once (live canvas blur is far too slow)
const _spr = {};
function sprite(key, w, h, blur, fn) {
  if (_spr[key]) return _spr[key];
  const c = document.createElement('canvas'); const pad = blur * 3; c.width = w + pad * 2; c.height = h + pad * 2;
  const cx = c.getContext('2d'); cx.filter = `blur(${blur}px)`; cx.translate(pad, pad); fn(cx);
  _spr[key] = { c, pad }; return _spr[key];
}
function drawYardFG(ctx, env, t) {
  const fg = env.fgItems || ['pole', 'leaf'];
  if (fg.includes('pole')) {
    const s = sprite('pole', 60, 1600, 5, (c) => { c.fillStyle = '#7b6440'; c.fillRect(4, 0, 46, 1600); c.fillStyle = '#5e4b2e'; for (let y = 200; y < 1500; y += 170) c.fillRect(0, y, 54, 12); });
    ctx.drawImage(s.c, 326 - s.pad, -200 - s.pad);
  }
  if (fg.includes('leaf')) {
    const s = sprite('leaf', 430, 220, 5, (c) => { c.fillStyle = '#3e6e33'; c.beginPath(); c.moveTo(0, 110); c.quadraticCurveTo(180, 0, 420, 110); c.quadraticCurveTo(180, 200, 0, 110); c.fill(); c.strokeStyle = '#335c2a'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 110); c.lineTo(420, 110); c.stroke(); });
    ctx.save(); ctx.translate(2900, 1180); ctx.rotate(-0.9 + Math.sin(t * 0.9) * 0.04); ctx.drawImage(s.c, -s.pad, -110 - s.pad); ctx.restore();
  }
  if (fg.includes('postFG')) {
    const s = sprite('postFG', 70, 1700, 4, (c) => { c.fillStyle = '#5d4128'; c.fillRect(0, 0, 70, 1700); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(10, 0, 12, 1700); });
    ctx.drawImage(s.c, (env.postFGx || 700) - s.pad, -300 - s.pad);
  }
  if (fg.includes('uniforms')) {
    const s = sprite('uniforms', 1000, 260, 3, (c) => { c.translate(-1060, -360); drawClothesline(c, { line: 'uniforms' }, 0); });
    ctx.save(); ctx.translate((env.uniX || 0) + Math.sin(t * 1.2) * 4, 0); ctx.scale(1.35, 1.35); ctx.translate(-700 + 1060, -150 + 360); ctx.drawImage(s.c, -s.pad, -s.pad); ctx.restore();
  }
  if (fg.includes('pebbles')) {
    const s = sprite('pebbles', 2000, 120, 6, (c) => { for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#a88a62' : '#8e7350'; c.beginPath(); c.ellipse(30 + i * 160, 40 + (i % 3) * 30, 26, 12, 0, 0, TAU); c.fill(); } });
    ctx.drawImage(s.c, 570 - s.pad, 960 - s.pad);
  }
}

function drawBunting(ctx, t) {
  const cols = ['#e84a5f', '#ffd166', '#06d6a0', '#118ab2', '#f78c6b', '#c77dff'];
  for (let row = 0; row < 2; row++) {
    const x1 = 960, x2 = 2020, y1 = 300 + row * 50, sag = 90 + row * 30;
    ctx.strokeStyle = '#555'; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const k = i / 40, x = lerp(x1, x2, k), y = y1 + Math.sin(k * Math.PI) * sag; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    for (let i = 1; i < 28; i++) {
      const k = i / 28, x = lerp(x1, x2, k), y = y1 + Math.sin(k * Math.PI) * sag;
      const sw = Math.sin(t * 2.2 + i * 0.9 + row) * 0.18;
      ctx.save(); ctx.translate(x, y); ctx.rotate(sw);
      poly(ctx, [[-13, 0], [13, 0], [0, 30]], cols[(i + row * 2) % cols.length]);
      ctx.restore();
    }
  }
}

function drawClothesline(ctx, env, t) {
  const x1 = 1090, x2 = 1960, y = 380;
  ctx.fillStyle = '#7b6440'; ctx.fillRect(x2 - 4, y - 10, 10, G.ground - y + 30);
  ctx.strokeStyle = '#444'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x1, y); ctx.quadraticCurveTo((x1 + x2) / 2, y + 40, x2, y); ctx.stroke();
  const items = env.line === 'uniforms' ? [['shirt', '#f7f7f2'], ['frock', '#f7f7f2'], ['shirt', '#f7f7f2'], ['towel', '#c23b3b'], ['shirt', '#f7f7f2'], ['frock', '#f7f7f2']] : [['sari', '#7fb7d8'], ['towel', '#c23b3b'], ['sari', '#e8a0b0']];
  const n = items.length;
  for (let i = 0; i < n; i++) {
    const k = (i + 0.7) / (n + 0.4), x = lerp(x1, x2, k), yy = y + Math.sin(k * Math.PI) * 40 * 0.5 + 18 * Math.sin(k * Math.PI);
    const sw = Math.sin(t * 1.4 + i * 1.7) * 0.06;
    ctx.save(); ctx.translate(x, yy); ctx.rotate(sw);
    const [type, c] = items[i];
    if (type === 'shirt') { poly(ctx, [[-34, 0], [34, 0], [52, 26], [36, 34], [30, 20], [30, 96], [-30, 96], [-30, 20], [-36, 34], [-52, 26]], c); ctx.strokeStyle = '#d8d8d0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 4); ctx.lineTo(0, 94); ctx.stroke(); }
    else if (type === 'frock') { poly(ctx, [[-24, 0], [24, 0], [28, 36], [46, 96], [-46, 96], [-28, 36]], c); ctx.fillStyle = '#2c3e66'; ctx.fillRect(-24, 36, 48, 6); }
    else if (type === 'towel') { poly(ctx, [[-22, 0], [22, 0], [22, 70], [-22, 70]], c); }
    else { poly(ctx, [[-60, 0], [60, 0], [64, 160], [-58, 165]], c); ctx.fillStyle = '#e3b448'; ctx.fillRect(-60, 150, 124, 10); }
    ctx.fillStyle = '#d4b03a'; ctx.fillRect(-12, -4, 5, 10); ctx.fillRect(8, -4, 5, 10);
    ctx.restore();
  }
}

function drawRain(ctx, cam, t, env) {
  const r = rand(7);
  ctx.strokeStyle = 'rgba(200,215,240,0.35)'; ctx.lineWidth = 2;
  const amt = env.rainAmt == null ? 1 : env.rainAmt;
  for (let i = 0; i < 140 * amt; i++) {
    const x0 = r() * 3600 - 200, sp = 900 + r() * 400, off = r();
    const y = ((t * sp + off * 1400) % 1400) - 200;
    ctx.beginPath(); ctx.moveTo(x0 + y * 0.08, y); ctx.lineTo(x0 + y * 0.08 + 4, y + 30); ctx.stroke();
  }
  // drips from roof edges
  ctx.fillStyle = 'rgba(210,225,245,0.7)';
  for (let i = 0; i < 40; i++) {
    const x = -560 + i * 104 + (i > 16 ? 300 : 0), ph = (t * 1.3 + hash(i) * 3) % 1;
    if (ph < 0.75) ellipse(ctx, x, 292 + ph * ph * 470, 2.2, 4.5, 'rgba(210,225,245,0.7)');
  }
}

function applyLight(ctx, env, t) {
  const L = LIGHT[env.time || 'afternoon'];
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (L.mul) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = L.mul; ctx.fillRect(0, 0, W, H); }
  if (env.dark) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(60,70,110,${env.dark})`; ctx.fillRect(0, 0, W, H); }
  ctx.globalCompositeOperation = 'source-over';
  if (L.tintA) { const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, L.tint); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.globalAlpha = L.tintA * 2; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  if (env.glows) { ctx.globalCompositeOperation = 'lighter'; for (const gl of env.glows) { const g = ctx.createRadialGradient(gl[0], gl[1], 0, gl[0], gl[1], gl[2]); g.addColorStop(0, `rgba(255,170,80,${gl[3] || 0.35})`); g.addColorStop(1, 'rgba(255,170,80,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } ctx.globalCompositeOperation = 'source-over'; }
  // grade: mute the colours toward the reference's earthy palette, then a mood wash per time of day
  const G2 = { morning: ['#f2d3a4', 0.16, 0.32], noon: ['#efd8b0', 0.1, 0.3], afternoon: ['#e9b97c', 0.18, 0.34], evening: ['#d98a5c', 0.22, 0.4], dusk: ['#6f7aa8', 0.2, 0.42], night: ['#4a5884', 0.2, 0.4] }[env.time || 'afternoon'] || ['#e9b97c', 0.15, 0.34];
  const desat = env.desat != null ? env.desat : G2[2];
  ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = `rgba(128,128,128,${desat})`; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = G2[0]; ctx.globalAlpha = G2[1] * 2.2; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  const v = ctx.createRadialGradient(W / 2, H * 0.48, H * 0.38, W / 2, H / 2, H * 1.02);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(25,12,6,${env.vig || 0.5})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}

// ---------- interiors (world = screen-ish coordinates, 0..1920, floor at 820) ----------
const R = { floor: 820 };
function drawRoomR(ctx, cam, env, t, drawMid) {
  camLayer(ctx, cam, 0.85);
  // back wall
  ctx.fillStyle = '#bcd3c9'; ctx.fillRect(-400, -200, 2800, R.floor + 200);
  ctx.fillStyle = 'rgba(0,0,0,0.07)'; ctx.fillRect(-400, R.floor - 90, 2800, 90);
  // window
  const lit = env.time === 'night' ? '#1c2440' : env.time === 'dusk' ? '#6a6f9a' : '#d9eef7';
  rrect(ctx, 1220, 250, 260, 230, 4, '#6b4a2e'); ctx.fillStyle = lit; ctx.fillRect(1232, 262, 236, 206);
  if (env.time !== 'night') { ctx.fillStyle = '#6fae4f'; ellipse(ctx, 1300, 420, 90, 60, '#7ab35a'); ellipse(ctx, 1420, 380, 70, 70, '#6aa34d'); }
  else { ctx.strokeStyle = 'rgba(200,215,240,0.4)'; ctx.lineWidth = 1.5; for (let i = 0; i < 18; i++) { const y = (t * 700 + i * 83) % 206; ctx.beginPath(); ctx.moveTo(1240 + (i * 37) % 220, 262 + y); ctx.lineTo(1244 + (i * 37) % 220, 262 + Math.min(206, y + 18)); ctx.stroke(); } }
  ctx.strokeStyle = '#3b3b3e'; ctx.lineWidth = 4; for (let x = 1250; x < 1470; x += 22) { ctx.beginPath(); ctx.moveTo(x, 262); ctx.lineTo(x, 468); ctx.stroke(); }
  // shelf with utensils
  rrect(ctx, 520, 330, 300, 14, 3, '#7a5232');
  ellipse(ctx, 570, 312, 26, 20, '#9aa0a8'); ellipse(ctx, 640, 318, 18, 14, '#c0c4ca'); rrect(ctx, 690, 290, 34, 40, 4, '#c47a3a'); rrect(ctx, 750, 296, 40, 34, 4, '#e0c070');
  // calendar
  rrect(ctx, 960, 300, 70, 92, 3, '#f2efe6'); rrect(ctx, 968, 306, 54, 34, 2, '#3a8acb');
  // floor
  camLayer(ctx, cam, 1);
  const fg = ctx.createLinearGradient(0, R.floor, 0, 1300); fg.addColorStop(0, '#a5523a'); fg.addColorStop(1, '#8a4030'); ctx.fillStyle = fg; ctx.fillRect(-400, R.floor, 2800, 700);
  ctx.fillStyle = 'rgba(255,255,255,0.08)'; ellipse(ctx, 1350, 900, 260, 30, 'rgba(255,255,255,0.08)');
  // bed with mosquito net (right)
  rrect(ctx, 1500, 640, 520, 60, 6, '#7a4f2c'); ctx.fillStyle = '#5e3a20'; ctx.fillRect(1510, 700, 24, 130); ctx.fillRect(1990, 700, 24, 130);
  rrect(ctx, 1505, 610, 510, 40, 10, '#e9d9b8'); ellipse(ctx, 1600, 612, 60, 18, '#f2ead6');
  // net
  const lift = env.netLift != null ? env.netLift : (0.5 + 0.5 * Math.sin(t * 2.1)) * (env.fan ? 1 : 0);
  ctx.fillStyle = 'rgba(245,245,250,0.32)'; ctx.beginPath(); ctx.moveTo(1490, 300); ctx.lineTo(2030, 300); ctx.lineTo(2030, 640); ctx.lineTo(1560 + lift * 30, 640 - lift * 60); ctx.quadraticCurveTo(1500, 560 - lift * 40, 1490, 300); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1.5; ctx.stroke();
  // cradle hanging from ceiling hook (dolna)
  if (env.cradle) {
    const sw = env.cradleSwing || 0;
    ctx.save(); ctx.translate(1060, 40); ctx.rotate(sw * 0.12);
    ctx.strokeStyle = '#8a6a40'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, 560); ctx.moveTo(0, 0); ctx.lineTo(90, 560); ctx.stroke();
    ctx.fillStyle = '#d8b46a'; ctx.beginPath(); ctx.moveTo(-110, 555); ctx.quadraticCurveTo(0, 650, 110, 555); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#b38a40'; ctx.lineWidth = 2; for (let i = -90; i <= 90; i += 18) { ctx.beginPath(); ctx.moveTo(i, 560); ctx.lineTo(i * 0.8, 600 - Math.abs(i) * 0.25); ctx.stroke(); }
    if (env.babyInCradle) { ellipse(ctx, 20, 560, 50, 16, '#f3e3a6'); ellipse(ctx, -34, 552, 15, 14, '#c8915f'); ellipse(ctx, -38, 545, 11, 6, '#1a1310'); }
    ctx.restore();
  }
  // floor items
  if (env.mat) { ctx.fillStyle = '#c9a85a'; ctx.beginPath(); ctx.moveTo(380, 900); ctx.lineTo(1100, 900); ctx.lineTo(1160, 1010); ctx.lineTo(330, 1010); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#b08f45'; ctx.lineWidth = 2; for (let x = 400; x < 1140; x += 26) { ctx.beginPath(); ctx.moveTo(x, 900); ctx.lineTo(x - 30, 1010); ctx.stroke(); } }
  drawMid(ctx);
  // door frame on left (Dadi appears here)
  ctx.fillStyle = '#6b4a2e'; ctx.fillRect(40, 200, 34, 640); ctx.fillRect(330, 200, 34, 640); ctx.fillRect(40, 186, 324, 30);
  ctx.save(); ctx.globalCompositeOperation = 'destination-over'; ctx.restore();
  // ceiling fan
  camLayer(ctx, cam, 1.1);
  ctx.fillStyle = '#444'; ctx.fillRect(1056, -120, 8, 160);
  ellipse(ctx, 1060, 48, 34, 14, '#7a7a80');
  const fa = env.fan ? t * 9 : 0.6;
  for (let i = 0; i < 3; i++) { const a = fa + i * TAU / 3; const ex = Math.cos(a) * 190, ey = Math.sin(a) * 26; ctx.fillStyle = '#9a9aa2'; ctx.beginPath(); ctx.moveTo(1060, 48); ctx.lineTo(1060 + ex - ey * 0.6, 48 + ey + 4); ctx.lineTo(1060 + ex + ey * 0.6, 48 + ey - 6); ctx.closePath(); ctx.fill(); }
  // foreground: door curtain edge at left
  camLayer(ctx, cam, 1.3);
  if (env.fg !== false) { ctx.save(); ctx.fillStyle = '#9a3a4a'; ctx.beginPath(); ctx.moveTo(-500, -100); ctx.lineTo(-10, -100); ctx.quadraticCurveTo(-30 + Math.sin(t * 1.5) * 10, 500, 10, 1300); ctx.lineTo(-500, 1300); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  applyLight(ctx, env, t);
}

function drawRoomD(ctx, cam, env, t, drawMid) {
  env = Object.assign({}, env, { time: env.time === 'evening' ? 'afternoon' : env.time, lampGlow: true });
  camLayer(ctx, cam, 0.85);
  ctx.fillStyle = '#d6c9a4'; ctx.fillRect(-400, -200, 2800, R.floor + 200);
  ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(-400, R.floor - 90, 2800, 90);
  // small window
  rrect(ctx, 420, 300, 200, 180, 4, '#6b4a2e'); ctx.fillStyle = env.time === 'evening' ? '#e8a07a' : '#cfe6f0'; ctx.fillRect(430, 310, 180, 160);
  ctx.strokeStyle = '#3b3b3e'; ctx.lineWidth = 4; for (let x = 446; x < 610; x += 20) { ctx.beginPath(); ctx.moveTo(x, 310); ctx.lineTo(x, 470); ctx.stroke(); }
  // nail with hanging bag / photo frame
  rrect(ctx, 820, 290, 120, 90, 4, '#7a5232'); rrect(ctx, 830, 300, 100, 70, 2, '#c8b89a'); ellipse(ctx, 880, 330, 18, 22, '#8a6a50');
  camLayer(ctx, cam, 1);
  const fg = ctx.createLinearGradient(0, R.floor, 0, 1300); fg.addColorStop(0, '#9b9488'); fg.addColorStop(1, '#857d70'); ctx.fillStyle = fg; ctx.fillRect(-400, R.floor, 2800, 700);
  // chouki bed with kantha
  rrect(ctx, 260, 790, 640, 36, 4, '#6a4426'); ctx.fillStyle = '#553418'; ctx.fillRect(272, 826, 24, 60); ctx.fillRect(864, 826, 24, 60);
  rrect(ctx, 262, 762, 636, 34, 8, '#c45a4a'); ctx.strokeStyle = '#f2d6a0'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(275, 772 + i * 9); ctx.lineTo(885, 772 + i * 9); ctx.stroke(); } ctx.setLineDash([]);
  ellipse(ctx, 340, 760, 56, 18, '#f0e8d4');
  // trunk
  rrect(ctx, 1000, 700, 200, 120, 6, '#3d5a7a'); rrect(ctx, 1000, 700, 200, 20, 4, '#2c4560'); ellipse(ctx, 1100, 760, 10, 12, '#d0b050');
  // lantern
  ctx.strokeStyle = '#555'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1150, 120); ctx.lineTo(1150, 230); ctx.stroke(); ellipse(ctx, 1150, 250, 22, 26, 'rgba(255,220,150,0.95)'); rrect(ctx, 1132, 268, 36, 14, 3, '#7a1f1f');
  drawMid(ctx);
  // door frame on right with swinging leaf
  ctx.fillStyle = '#2a1e18'; ctx.fillRect(1480, 240, 260, 590);
  ctx.fillStyle = env.time === 'evening' ? 'rgba(240,160,110,0.5)' : 'rgba(220,235,240,0.5)'; ctx.fillRect(1480, 240, 260, 590);
  const ang = env.doorAng == null ? 0.7 : env.doorAng; // 0 closed, 1 fully open
  const lw = 250 * Math.cos(ang * Math.PI / 2);
  ctx.fillStyle = '#3f7f86'; ctx.beginPath(); ctx.moveTo(1740, 240); ctx.lineTo(1740 - lw, 240 + 20 * (1 - Math.cos(ang * 1.2))); ctx.lineTo(1740 - lw, 830 - 20 * (1 - Math.cos(ang * 1.2))); ctx.lineTo(1740, 830); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#6b4a2e'; ctx.fillRect(1460, 230, 30, 610); ctx.fillRect(1735, 230, 30, 610); ctx.fillRect(1460, 216, 305, 30);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  applyLight(ctx, env, t);
  if (env.lampGlow) { ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(W * 0.6, H * 0.2, 0, W * 0.6, H * 0.2, 700); g.addColorStop(0, 'rgba(255,170,80,0.25)'); g.addColorStop(1, 'rgba(255,170,80,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; }
}

function drawCard(ctx, cam, env, t, drawMid) {
  camLayer(ctx, cam, 1);
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#8a5a34'); g.addColorStop(1, '#6e4426'); ctx.fillStyle = g; ctx.fillRect(-500, -500, 2920, 2080);
  ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 3; for (let y = -400; y < 1600; y += 46) { ctx.beginPath(); ctx.moveTo(-500, y); ctx.bezierCurveTo(400, y + 20, 1200, y - 20, 2400, y + 10); ctx.stroke(); }
  ctx.save(); ctx.translate(960, 560); ctx.rotate(-0.05);
  ellipse(ctx, 14, 20, 470, 300, 'rgba(0,0,0,0.25)');
  rrect(ctx, -440, -290, 880, 580, 14, '#f6d6dc');
  rrect(ctx, -440, -290, 880, 110, 14, '#e48aa0');
  ctx.fillStyle = '#fff'; ctx.font = '700 54px "Baloo Da 2", "Noto Sans Bengali"'; ctx.textAlign = 'center'; ctx.fillText('টিকা কার্ড', 0, -216);
  ctx.fillStyle = '#6a3a4a'; ctx.font = '600 46px "Baloo Da 2", "Noto Sans Bengali"'; ctx.textAlign = 'left';
  ctx.fillText('শিশুর নাম :', -380, -90);
  ctx.strokeStyle = 'rgba(106,58,74,0.4)'; ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-380, -60 + i * 80 + 60); ctx.lineTo(380, -60 + i * 80 + 60); ctx.stroke(); }
  ctx.fillText('জন্ম :', -380, 10);
  // grid of vaccine boxes
  for (let i = 0; i < 6; i++) { ctx.strokeStyle = '#c56a80'; ctx.lineWidth = 3; ctx.strokeRect(-380 + i * 126, 120, 100, 100); if (i < (env.ticks || 0)) { ctx.strokeStyle = '#2e7d4f'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-360 + i * 126, 170); ctx.lineTo(-335 + i * 126, 200); ctx.lineTo(-295 + i * 126, 140); ctx.stroke(); } }
  // handwritten name reveal
  const rv = clamp(env.write || 0, 0, 1);
  ctx.save(); ctx.beginPath(); ctx.rect(-130, -150, 420 * rv, 90); ctx.clip();
  ctx.fillStyle = '#1f3b8a'; ctx.font = '700 64px "Baloo Da 2", "Noto Sans Bengali"'; ctx.fillText('রায়হান', -120, -88); ctx.restore();
  ctx.fillStyle = '#1f3b8a'; ctx.font = '600 44px "Baloo Da 2", "Noto Sans Bengali"'; ctx.fillText('১২ শ্রাবণ', -230, 10);
  // pen
  if (rv > 0 && rv < 1) { ctx.save(); ctx.translate(-120 + 410 * rv, -100 + Math.sin(t * 30) * 4); ctx.rotate(-0.7); rrect(ctx, 0, -8, 220, 16, 6, '#2a2a6a'); poly(ctx, [[0, -8], [-24, 0], [0, 8]], '#ddd'); ctx.restore(); }
  ctx.restore();
  drawMid(ctx);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  applyLight(ctx, Object.assign({ time: 'noon' }, env), t);
}

const SETS = { yard: drawYard, roomR: drawRoomR, roomD: drawRoomD, card: drawCard };
