import {lerp} from './anim';

/**
 * A facial expression. Units are in head-space pixels (head ≈ 220 px tall).
 * browIn / browOut: vertical offset of the inner / outer brow ends (negative = raised).
 */
export type Expr = {
  browIn: number;
  browOut: number;
  eyeOpen: number; // 1 = normal, >1 = wide, 0 = closed
  squint: number; // lower lid raise 0..1
  smile: number; // -1 frown .. 1 smile
  mouthOpen: number; // 0..1
  pupil: number; // pupil size factor (scared = small)
  tears: number; // 0..1 how wet / crying
  gazeX: number; // -1 left .. 1 right (viewer's left/right)
  gazeY: number; // -1 up .. 1 down
  teeth: number; // 0..1 clenched/shouting teeth
  sorrow: number; // 0..1 crying face: drooping lids, red rims & nose, trembling lips
};

const base: Expr = {
  browIn: 0,
  browOut: 0,
  eyeOpen: 1,
  squint: 0,
  smile: 0.1,
  mouthOpen: 0,
  pupil: 1,
  tears: 0,
  gazeX: 0,
  gazeY: 0,
  teeth: 0,
  sorrow: 0,
};

export const EXPR = {
  neutral: base,
  calm: {...base, smile: 0.05, eyeOpen: 0.9},
  sad: {...base, browIn: -9, browOut: 7, eyeOpen: 0.72, smile: -0.55, gazeY: 0.5, sorrow: 0.35},
  worried: {...base, browIn: -10, browOut: 2, eyeOpen: 1, smile: -0.35},
  angry: {...base, browIn: 11, browOut: -7, eyeOpen: 0.82, squint: 0.35, smile: -0.55, mouthOpen: 0.12, teeth: 0.4},
  shout: {...base, browIn: 13, browOut: -8, eyeOpen: 0.9, squint: 0.25, smile: -0.4, mouthOpen: 0.85, teeth: 1},
  hurtAngry: {...base, browIn: 2, browOut: -1, eyeOpen: 0.85, squint: 0.25, smile: -0.6, mouthOpen: 0.2, tears: 0.35, sorrow: 0.35},
  scared: {...base, browIn: -13, browOut: -5, eyeOpen: 1.22, pupil: 0.72, smile: -0.35, mouthOpen: 0.18},
  cry: {...base, browIn: -15, browOut: 10, eyeOpen: 0.62, squint: 0.3, smile: -1, mouthOpen: 0.32, tears: 1, sorrow: 1},
  quietTears: {...base, browIn: -12, browOut: 7, eyeOpen: 0.66, squint: 0.25, smile: -0.5, tears: 1, gazeY: 0.6, sorrow: 0.8},
  smile: {...base, browIn: -3, eyeOpen: 0.85, squint: 0.35, smile: 0.8},
  sadSmile: {...base, browIn: -8, browOut: 5, eyeOpen: 0.75, squint: 0.25, smile: 0.35, sorrow: 0.3},
  laugh: {...base, browIn: -4, eyeOpen: 0.45, squint: 0.7, smile: 1, mouthOpen: 0.65},
  closed: {...base, eyeOpen: 0, smile: -0.05},
  tired: {...base, browIn: -4, browOut: 4, eyeOpen: 0.6, smile: -0.15},
  sobClosed: {...base, browIn: -14, browOut: 9, eyeOpen: 0, smile: -0.7, tears: 1, sorrow: 1},
} satisfies Record<string, Expr>;

export type ExprName = keyof typeof EXPR;

export const mixExpr = (a: Expr, b: Expr, t: number): Expr => {
  const out = {} as Expr;
  (Object.keys(a) as (keyof Expr)[]).forEach((k) => {
    out[k] = lerp(a[k], b[k], t);
  });
  return out;
};
