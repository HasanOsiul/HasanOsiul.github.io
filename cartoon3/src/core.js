// ===== core: math, easing, tracks, timeline builder =====
'use strict';
const W = 1920, H = 1080, FPS = 30;
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = k => k * k * (3 - 2 * k);
const EASE = {
  linear: k => k,
  inOut: k => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
  out: k => 1 - Math.pow(1 - k, 3),
  in: k => k * k * k,
  sine: k => -(Math.cos(Math.PI * k) - 1) / 2,
  back: k => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); },
  overshoot: k => { const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); },
};
// deterministic hash noise
function hash(n) { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
function noise1(x) { const i = Math.floor(x), f = x - i; return lerp(hash(i), hash(i + 1), smooth(f)) * 2 - 1; }
function rand(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

// ---- Tracks: per actor property keyframe segments ----
class Track {
  constructor(v) { this.init = v; this.segs = []; this.last = v; this.lastT = -1e9; }
  // tween from current to v over [t0,t1]
  to(t0, t1, v, ease) {
    if (typeof v !== 'number' || typeof this.last !== 'number') { this.segs.push({ t0, t1: t0, v0: this.last, v1: v, step: true }); this.last = v; this.lastT = t0; return; }
    this.segs.push({ t0, t1: Math.max(t1, t0 + 1e-4), v0: this.last, v1: v, ease: EASE[ease || 'inOut'] });
    this.last = v; this.lastT = t1;
  }
  at(t) {
    let v = this.init;
    for (const s of this.segs) {
      if (t < s.t0) break;
      if (s.step || t >= s.t1) v = s.v1;
      else { v = lerp(s.v0, s.v1, s.ease((t - s.t0) / (s.t1 - s.t0))); }
    }
    return v;
  }
}

const SPEAKERS = {
  'কথক': 'narrator', 'দাদি': 'dadi', 'নীলা': 'neela', 'বাবু': 'babu', 'সোহেল': 'sohel',
  'জামাল': 'jamal', 'শিউলি': 'shiuli', 'মিতু': 'mitu', 'রনি': 'roni',
};

// subtitle timing: generous, natural speaking pace with room for emotion
function cueDuration(text) {
  const words = text.trim().split(/\s+/).length;
  const pauses = (text.match(/[,،…—?!]/g) || []).length;
  return Math.max(2.2, 0.75 + words * 0.4 + pauses * 0.28);
}

// ---- Timeline builder ----
const ACTION_SCALE = 0.78;
const TL = { shots: [], cues: [], sfx: [], duration: 0 };
let _cursor = 0;

/*
 shot spec: { set, env, cam:{x,y,z}, actors:{id:{char, ...props}}, trans:{type,dur}, beats:[...] }
 beat: { say:[speaker,text], d, pre, post, do:{ actorId|cam: {prop: value | [value, dur, ease, delay]} }, sfx:[[type,delay,...]] }
*/
function shot(spec) {
  const s = Object.assign({ env: {}, actors: {}, beats: [], trans: { type: 'cut', dur: 0 } }, spec);
  s.t0 = _cursor;
  s.tracks = {};
  const ensure = (id, prop, init) => {
    s.tracks[id] = s.tracks[id] || {};
    if (!s.tracks[id][prop]) s.tracks[id][prop] = new Track(init);
    return s.tracks[id][prop];
  };
  s.camInit = Object.assign({ x: 960, y: 540, z: 1, rot: 0 }, spec.cam || {});
  for (const k in s.camInit) ensure('cam', k, s.camInit[k]);
  s.actorInit = {};
  for (const id in s.actors) {
    const base = Object.assign({}, ACTOR_DEFAULTS, CHARS[s.actors[id].char].defaults || {}, s.actors[id]);
    s.actorInit[id] = base;
    for (const k in base) if (k !== 'char') ensure(id, k, base[k]);
  }
  s.envTracks = {};
  for (const k in s.env) if (typeof s.env[k] === 'number') { s.envTracks[k] = new Track(s.env[k]); }
  let t = 0;
  s.cues = [];
  for (const b of s.beats) {
    const bt0 = t;
    const k = b.say ? 1 : ACTION_SCALE; // silent action beats are tightened; dialogue keeps its own pace
    let len = (b.d || 0) * k;
    if (b.say) {
      const pre = b.pre != null ? b.pre : 0.35;
      const dur = b.dur || cueDuration(b.say[1]);
      const cue = { t0: s.t0 + bt0 + pre, t1: s.t0 + bt0 + pre + dur, speaker: b.say[0], who: SPEAKERS[b.say[0]] || b.say[0], text: b.say[1], note: b.say[2] || '', whisper: !!b.whisper, offscreen: !!b.off };
      TL.cues.push(cue); s.cues.push(cue);
      len = Math.max(len, pre + dur + (b.post != null ? b.post : 0.55));
    }
    if (b.do) {
      for (const id in b.do) {
        for (const prop in b.do[id]) {
          let spec2 = b.do[id][prop];
          let v = spec2, dur = 0.7, ease = 'inOut', delay = 0;
          if (Array.isArray(spec2)) { [v, dur = 0.7, ease = 'inOut', delay = 0] = spec2; }
          if (id !== 'cam' || !b.say) { dur *= (id === 'cam' ? 1 : k); delay *= k; }
          if (id === 'env') { if (!s.envTracks[prop]) s.envTracks[prop] = new Track(s.env[prop] || 0); s.envTracks[prop].to(bt0 + delay, bt0 + delay + dur, v, ease); continue; }
          const tr = ensure(id, prop, id === 'cam' ? s.camInit[prop] : (s.actorInit[id] || {})[prop]);
          tr.to(bt0 + delay, bt0 + delay + dur, v, ease);
          if (id !== 'cam') len = Math.max(len, delay + dur);
        }
      }
    }
    if (b.sfx) for (const f of b.sfx) TL.sfx.push({ t: s.t0 + bt0 + (f[1] || 0) * k, type: f[0], arg: f[2] != null ? f[2] * k : f[2] });
    t += len;
  }
  s.dur = t;
  _cursor += t;
  TL.shots.push(s);
  TL.duration = _cursor;
  return s;
}

function evalShot(s, lt) {
  const st = {};
  for (const id in s.tracks) { st[id] = {}; for (const p in s.tracks[id]) st[id][p] = s.tracks[id][p].at(lt); }
  const env = Object.assign({}, s.env);
  for (const k in s.envTracks) env[k] = s.envTracks[k].at(lt);
  return { st, env };
}
