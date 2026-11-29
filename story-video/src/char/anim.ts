// Deterministic animation helpers for characters (no Math.random: renders must be repeatable).

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** Smooth 1D value noise in [-1, 1]. */
export const noise1 = (t: number, seed = 0) => {
  const i = Math.floor(t);
  const f = t - i;
  const u = f * f * (3 - 2 * f);
  const a = hash(i + seed * 57.3) * 2 - 1;
  const b = hash(i + 1 + seed * 57.3) * 2 - 1;
  return a + (b - a) * u;
};

/**
 * How closed the eyes are because of blinking, 0 = open, 1 = closed.
 * Blinks happen every 2.6–5 s at irregular times, each lasting ~7 frames.
 */
export const blinkAt = (frame: number, fps: number, seed = 0) => {
  let t = 0;
  let k = 0;
  const f = frame / fps;
  while (t < f + 1) {
    const gap = 2.6 + hash(k + seed * 13.7) * 2.4;
    t += gap;
    const start = t;
    const d = (f - start) * fps; // frames since blink start
    if (d >= 0 && d < 7) {
      // fast close (2 frames), slower open (5 frames)
      return d < 2 ? d / 2 : 1 - (d - 2) / 5;
    }
    k++;
  }
  return 0;
};

/** Mouth openness while talking (0..1), lively but natural. */
export const talkMouth = (frame: number, fps: number, seed = 0) => {
  const t = frame / fps;
  const syll = Math.abs(Math.sin(t * Math.PI * 4.3 + seed)) * 0.6 + Math.abs(noise1(t * 9, seed + 3)) * 0.45;
  const pause = noise1(t * 1.3, seed + 9) > 0.55 ? 0.25 : 1; // occasional short pauses
  return Math.min(1, syll * pause);
};

/** Gentle breathing value in [-1, 1]. */
export const breath = (frame: number, fps: number, seed = 0) => Math.sin((frame / fps) * Math.PI * 0.55 + seed);

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
