// ===== main renderer =====
'use strict';
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const bctx = buf.getContext('2d');

const WIDE_SHOTS = new Set(['h7_wide', 's1a_wide', 's1e_wide', 's3a_rules', 's4e_kids', 's5e_m1', 's5f_m2', 's5g_m3', 's5l_shiuli', 's6b_doors', 'f1_morning', 'f7_tham', 'h1_lowcam', 'f2_lowcam', 'h8_wheel', 's2b_card']);
const CLIPS = { 1: [-180, 370, 130, 120], 2: [G.rDoor - 75, 330, 150, 270], 3: [G.lDoor - 70, 330, 140, 270] };
function actorExtras(shot, id, a, lt, absT) {
  const tr = shot.tracks[id];
  const dt = 0.05;
  const x0 = tr.x.at(Math.max(0, lt - dt)), x1 = tr.x.at(lt + dt * 0.001);
  const speed = (x1 - x0) / dt / Math.max(0.3, a.s);
  const seed = (id.charCodeAt(0) * 13 + id.length * 7) % 97;
  const C = CHARS[a.char] || {};
  const stepLen = C.kid ? 74 : 112; // ~2 steps/s at walking pace: no strobing legs
  const phase = (a.x / Math.max(0.3, a.s)) / stepLen * Math.PI;
  // blinks
  const per = 3.2 + (seed % 5) * 0.4;
  const ph = ((absT + seed * 0.37) % per);
  const blink = ph < 0.13 ? Math.abs(ph - 0.065) / 0.065 : 1;
  let talk = talkAmount(id, absT) * a.talkGain;
  if (a.mime) talk = Math.max(talk, a.mime * (0.1 + 0.45 * Math.abs(Math.sin(absT * 8.5 + seed))) * (noise1(absT * 2.3 + seed) > -0.4 ? 1 : 0));
  return { speed, phase, seed, blink, talk, sindoor: true };
}

function drawShot(c, shot, lt) {
  const absT = shot.t0 + lt;
  const { st, env } = evalShot(shot, lt);
  const cam = st.cam;
  const actors = [];
  for (const id in st) { if (id === 'cam') continue; const a = st[id]; a.char = shot.actorInit[id].char; a.id = id; actors.push(a); }
  actors.sort((p, q) => (p.z * 10000 + p.y) - (q.z * 10000 + q.y));
  // ---- camera language: tighter base framing, a slow push-in on every shot, and an eased push toward whoever is speaking ----
  ZOOMK = WIDE_SHOTS.has(shot.id) ? 1.08 : 1.5;
  const push = 1 + 0.07 * EASE.sine(clamp(lt / Math.max(1, shot.dur), 0, 1));
  let best = 0, tx = 0, ty = 0;
  for (const cue of shot.cues) {
    const a = actors.find(q => q.id === cue.who); if (!a || a.vis < 0.5 || a.char === 'prop') continue;
    const k = Math.min(clamp((absT - (cue.t0 - 0.7)) / 1.1, 0, 1), clamp((cue.t1 + 0.9 - absT) / 1.2, 0, 1));
    if (k <= best) continue;
    const C = CHARS[a.char], sitting = a.tF > 60;
    const h = ((sitting ? C.shin * 0.9 : C.thigh + C.shin) + C.torso + C.neck + C.headR * 0.6) * a.s;
    best = k; tx = a.x + 10 * a.face * a.s; ty = a.y - h;
  }
  const ke = EASE.sine(best);
  const zf = WIDE_SHOTS.has(shot.id) ? 0.3 : 0.2;
  cam.x = lerp(cam.x, tx, 0.5 * ke); cam.y = lerp(cam.y, ty + 40 / (cam.z * ZOOMK), 0.45 * ke);
  cam.z *= push * (1 + zf * ke);
  const drawMid = (cc, pass) => {
    for (const a of actors) {
      if (a.layer === 'front') continue;
      if (pass === 'back' && a.y > 612) continue;
      if (pass === 'front' && a.y <= 612) continue;
      if (a.clip) { cc.save(); const r = CLIPS[a.clip]; cc.beginPath(); cc.rect(r[0], r[1], r[2], r[3]); cc.clip(); }
      drawInked(cc, a, absT, a.char === 'prop' ? {} : actorExtras(shot, a.id, a, lt, absT));
      if (a.clip) cc.restore();
    }
  };
  env.drawFront = (cc) => { for (const a of actors) if (a.layer === 'front') drawInked(cc, a, absT, a.char === 'prop' ? {} : actorExtras(shot, a.id, a, lt, absT)); };
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  SETS[shot.set](c, cam, env, absT, drawMid);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (shot.post) shot.post(c, lt, st, env);
  // fades / iris
  if (shot.fadeIn && lt < shot.fadeIn) { c.fillStyle = `rgba(0,0,0,${1 - EASE.sine(lt / shot.fadeIn)})`; c.fillRect(0, 0, W, H); }
  if (shot.fadeOut && lt > shot.dur - shot.fadeOut) { c.fillStyle = `rgba(0,0,0,${EASE.sine(clamp((lt - (shot.dur - shot.fadeOut)) / shot.fadeOut, 0, 1))})`; c.fillRect(0, 0, W, H); }
  if (shot.irisIn && lt < shot.irisIn.dur) iris(c, shot.irisIn.x, shot.irisIn.y, EASE.inOut(lt / shot.irisIn.dur));
  if (shot.irisOut && lt > shot.dur - shot.irisOut.dur) iris(c, shot.irisOut.x, shot.irisOut.y, 1 - EASE.inOut((lt - (shot.dur - shot.irisOut.dur)) / shot.irisOut.dur));
  if (shot.whiteFlash && lt < shot.whiteFlash) { c.fillStyle = `rgba(255,248,235,${1 - lt / shot.whiteFlash})`; c.fillRect(0, 0, W, H); }
  c.restore();
}
function iris(c, x, y, k) {
  const r = 40 + k * 1500;
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = '#000'; c.beginPath(); c.rect(0, 0, W, H); c.arc(x, y, Math.max(0.1, k <= 0 ? 0.1 : r * k), 0, TAU, true); c.fill();
  c.restore();
}

function findShot(t) {
  const S = TL.shots;
  for (let i = 0; i < S.length; i++) if (t < S[i].t0 + S[i].dur) return i;
  return S.length - 1;
}

window.renderFrame = function (t) {
  const i = findShot(t);
  const shot = TL.shots[i];
  const lt = t - shot.t0;
  drawShot(ctx, shot, lt);
  if (shot.dissolve && lt < shot.dissolve && i > 0) {
    const prev = TL.shots[i - 1];
    drawShot(bctx, prev, prev.dur + lt);
    ctx.save(); ctx.globalAlpha = 1 - EASE.sine(lt / shot.dissolve); ctx.drawImage(buf, 0, 0); ctx.restore();
  }
  if (TL.globalFadeOut && t > TL.duration - TL.globalFadeOut) { ctx.fillStyle = `rgba(0,0,0,${clamp((t - (TL.duration - TL.globalFadeOut)) / TL.globalFadeOut, 0, 1)})`; ctx.fillRect(0, 0, W, H); }
  drawSubtitles(ctx, t);
  return true;
};

function patEvents() { // when a character pats someone (dhup dhup), emit a soft-pat sound at each pulse
  const out = [];
  for (const s of TL.shots) for (const id in s.tracks) {
    const tr = s.tracks[id]; if (!tr.pat) continue;
    let prev = 0;
    for (let lt = 0; lt < s.dur; lt += 1 / 120) {
      const v = tr.pat.at(lt) > 0.5 ? patPulse(s.t0 + lt) : 0;
      if (v > 0.05 && prev <= 0.05) out.push({ t: s.t0 + lt + 0.06, type: 'pat', arg: id });
      prev = v;
    }
  }
  return out;
}
window.TL_INFO = () => ({ pats: patEvents(), duration: TL.duration, fps: FPS, shots: TL.shots.map(s => ({ id: s.id, t0: s.t0, dur: s.dur })), cues: TL.cues.map(c => ({ t0: c.t0, t1: c.t1, speaker: c.speaker, text: c.text })), sfx: TL.sfx, amb: TL.shots.map(s => ({ t0: s.t0, dur: s.dur, amb: s.amb || '' })) });

// preview controls
if (location.search.includes('preview')) {
  let t0 = performance.now(), off = parseFloat((location.search.match(/t=([\d.]+)/) || [])[1] || 0);
  document.fonts.ready.then(() => { const loop = () => { const t = off + (performance.now() - t0) / 1000; window.renderFrame(t % TL.duration); requestAnimationFrame(loop); }; loop(); });
}
