import React from 'react';
import {theme} from '../theme';
import {Rig} from './rigs';
import {CharId} from './cast';

export type Prop = 'none' | 'stick' | 'doll' | 'spoon' | 'phone' | 'cup' | 'bowl' | 'plate' | 'medicine' | 'glass' | 'bag' | 'earrings' | 'saree' | 'notebook' | 'cloth' | 'money' | 'paper';
export type HandShape = 'relaxed' | 'open' | 'fist' | 'point' | 'hold' | 'palm';

/**
 * An arm pose. Either
 *  - angles: `u` (upper arm) and `f` (forearm), absolute degrees from hanging straight down, positive = away from the body, or
 *  - a hand target `x, y` in character space (feet at 0,0; up is negative) solved with 2-bone IK.
 */
export type ArmPose = {
  u?: number;
  f?: number;
  x?: number;
  y?: number;
  bend?: 1 | -1; // which way the elbow points when using a target (default: outward)
  wrist?: number; // extra hand rotation in degrees
  hand?: HandShape;
  front?: boolean; // forearm + hand drawn in front of the body / face
  prop?: Prop;
};
export type Pose = {l: ArmPose; r: ArmPose};

type Pt = {x: number; y: number};

export const shoulderOf = (r: Rig, side: 1 | -1): Pt => ({x: side * (r.sw - r.armW * 0.38), y: r.shoulderY + r.armW * 0.55});

/** Solve shoulder → elbow → hand for one arm. */
export const solveArm = (r: Rig, side: 1 | -1, a: ArmPose) => {
  const S = shoulderOf(r, side);
  const A = r.armUpper;
  const B = r.armFore;
  if (a.x === undefined || a.y === undefined) {
    const ua = ((a.u ?? 7) * Math.PI) / 180;
    const fa = ((a.f ?? 3) * Math.PI) / 180;
    const E = {x: S.x + side * Math.sin(ua) * A, y: S.y + Math.cos(ua) * A};
    const H = {x: E.x + side * Math.sin(fa) * B, y: E.y + Math.cos(fa) * B};
    return {S, E, H};
  }
  // character-space target, measured from the body's centre line, mirrored for the side
  const T = {x: a.x, y: a.y};
  let dx = T.x - S.x;
  let dy = T.y - S.y;
  let d = Math.hypot(dx, dy);
  const maxD = A + B - 0.5;
  const minD = Math.abs(A - B) + 1;
  if (d > maxD) {
    dx *= maxD / d;
    dy *= maxD / d;
    d = maxD;
  } else if (d < minD) {
    const k = minD / Math.max(d, 0.001);
    dx *= k;
    dy *= k;
    d = minD;
  }
  const base = Math.atan2(dy, dx);
  const alpha = Math.acos(Math.max(-1, Math.min(1, (A * A + d * d - B * B) / (2 * A * d))));
  const cand = (sgn: number) => ({x: S.x + A * Math.cos(base + sgn * alpha), y: S.y + A * Math.sin(base + sgn * alpha)});
  let E: Pt;
  if (a.bend) E = cand(a.bend * side);
  else {
    // natural default: elbow away from the body and downward
    const e1 = cand(1);
    const e2 = cand(-1);
    const score = (e: Pt) => side * e.x * 0.45 + e.y; // prefer a relaxed, lowered elbow
    E = score(e1) >= score(e2) ? e1 : e2;
  }
  const H = {x: S.x + dx, y: S.y + dy};
  return {S, E, H};
};

const sleeveSpec = (r: Rig, faded: boolean, who: CharId) => {
  const c = theme.cloth;
  switch (r.outfit) {
    case 'shirtLungi':
      return {color: r.shirt ?? (faded ? '#cfc6b0' : c.rahimShirt), upper: 0.62, fore: 0, cuff: false};
    case 'shirtTrousers':
      return r.coat ? {color: '#f4f4f1', upper: 1, fore: 0.75, cuff: false} : {color: r.shirt ?? c.hasanShirt, upper: 1, fore: 0.42, cuff: true};
    case 'sari':
      return {color: r.sari ? r.sari.blouse : who === 'amenaOld' ? c.oldBlouse : c.blouseMustard, upper: 0.42, fore: 0, cuff: false};
    case 'kidShirtShorts':
      return {color: r.shirt ?? c.kidShirt, upper: 0.6, fore: 0, cuff: false};
    case 'frock':
      return {color: c.frockYellow, upper: 0.38, fore: 0, cuff: false};
    case 'toddlerTee':
      return {color: c.grandsonTee, upper: 0.55, fore: 0, cuff: false};
  }
};

/**
 * A hand with real fingers. Drawn in wrist space: wrist at (0,0), the hand extends toward +y.
 * `side` puts the thumb on the inner side.
 */
export const Hand: React.FC<{shape: HandShape; R: number; side: 1 | -1; skin: {base: string; shade: string}}> = ({shape, R, side, skin}) => {
  const ink = theme.ink;
  // per finger (index → little, index on the thumb side): [x at knuckle, length, splay deg, curl 0..1]
  const table: Record<HandShape, [number, number, number, number][]> = {
    relaxed: [[0.42, 0.78, -4, 0.35], [0.14, 0.86, -1, 0.3], [-0.14, 0.82, 1, 0.35], [-0.4, 0.66, 4, 0.45]],
    open: [[0.44, 0.84, -14, 0], [0.15, 0.95, -4, 0], [-0.15, 0.9, 4, 0], [-0.43, 0.74, 13, 0]],
    palm: [[0.42, 0.8, -7, 0.1], [0.14, 0.9, -2, 0.08], [-0.14, 0.86, 2, 0.08], [-0.4, 0.7, 7, 0.12]],
    fist: [[0.42, 0.42, 0, 1], [0.14, 0.46, 0, 1], [-0.14, 0.45, 0, 1], [-0.4, 0.4, 0, 1]],
    point: [[0.42, 0.98, -3, 0], [0.14, 0.46, 0, 1], [-0.14, 0.45, 0, 1], [-0.4, 0.4, 0, 1]],
    hold: [[0.42, 0.62, -3, 0.7], [0.14, 0.66, -1, 0.7], [-0.14, 0.64, 1, 0.7], [-0.4, 0.56, 3, 0.75]],
  };
  const fingers = table[shape];
  const fw = R * 0.3;
  const top = -R * 0.05;
  const palmH = R * 0.95;
  const palmW = R * 1.32;
  const tipOf = ([fx, len, ang, curl]: [number, number, number, number]) => {
    const x0 = fx * R * -side; // index finger on the thumb (inner) side
    const y0 = palmH * 0.9;
    const a = (ang * -side * Math.PI) / 180;
    const L = len * R;
    const midX = x0 + Math.sin(a) * L * 0.55;
    const midY = y0 + Math.cos(a) * L * 0.55;
    // a curled finger folds back toward the palm
    const tipX = midX + Math.sin(a) * L * 0.45 * (1 - curl);
    const tipY = midY + Math.cos(a) * L * 0.45 * (1 - curl) - L * 0.32 * curl;
    return {x0, y0, midX, midY, tipX, tipY};
  };
  const thumbCurl = shape === 'fist' || shape === 'point';
  const tA = ((thumbCurl ? 55 : shape === 'open' ? 38 : 22) * -side * Math.PI) / 180;
  const tL = thumbCurl ? R * 0.55 : R * 0.7;
  const t0 = {x: -side * R * 0.55, y: palmH * 0.28};
  const t1 = {x: t0.x + Math.sin(tA) * tL * 0.55, y: t0.y + Math.cos(tA) * tL * 0.55};
  const t2 = thumbCurl
    ? {x: t1.x + side * R * 0.35, y: t1.y + R * 0.12}
    : {x: t1.x + Math.sin(tA * 0.6) * tL * 0.5, y: t1.y + Math.cos(tA * 0.6) * tL * 0.5};
  const layer = (fill: string, extra: number) => (
    <g>
      <path d={`M ${t0.x} ${t0.y} L ${t1.x} ${t1.y} L ${t2.x} ${t2.y}`} stroke={fill} strokeWidth={R * 0.34 + extra} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x={-palmW / 2 - extra / 2} y={top - extra / 2} width={palmW + extra} height={palmH + extra} rx={R * 0.42} fill={fill} />
      {fingers.map((f, i) => {
        const p = tipOf(f);
        return (
          <path key={i} d={`M ${p.x0} ${p.y0 - R * 0.2} L ${p.midX} ${p.midY} L ${p.tipX} ${p.tipY}`} stroke={fill} strokeWidth={fw + extra} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        );
      })}
    </g>
  );
  return (
    <g>
      {layer(ink, 5)}
      {layer(skin.base, 0)}
      {/* separation lines between fingers so each finger reads clearly */}
      {fingers.slice(0, 3).map((f, i) => {
        const a = tipOf(f);
        const b = tipOf(fingers[i + 1]);
        const mx = (a.midX + b.midX) / 2;
        const my = (a.midY + b.midY) / 2;
        return <path key={i} d={`M ${(a.x0 + b.x0) / 2} ${palmH * 0.72} L ${mx} ${my + R * 0.08}`} stroke={ink} strokeWidth={1.6} strokeLinecap="round" opacity={0.75} />;
      })}
      {/* thumb crease + knuckles */}
      <path d={`M ${t0.x + side * R * 0.15} ${t0.y - R * 0.05} q ${side * R * 0.2} ${R * 0.3} ${side * R * 0.05} ${R * 0.55}`} stroke={skin.shade} strokeWidth={1.8} fill="none" />
      {(shape === 'fist' || shape === 'hold' || shape === 'point') && (
        <path d={`M ${-palmW * 0.42} ${palmH * 0.86} q ${palmW * 0.42} ${R * 0.1} ${palmW * 0.84} 0`} stroke={skin.shade} strokeWidth={2} fill="none" />
      )}
      {/* fingernails on extended fingers */}
      {fingers.map((f, i) => {
        if (f[3] > 0.2) return null;
        const p = tipOf(f);
        return <ellipse key={i} cx={p.tipX} cy={p.tipY - R * 0.02} rx={fw * 0.28} ry={fw * 0.34} fill={skin.shade} opacity={0.35} />;
      })}
    </g>
  );
};

const Props_: React.FC<{prop: Prop; side: 1 | -1; ang: number; hx: number; hy: number}> = ({prop, side, ang, hx, hy}) => {
  const ink = theme.ink;
  switch (prop) {
    case 'bowl':
      return (
        <g transform={`translate(${hx} ${hy - 6})`}>
          <path d="M -46 -10 Q -44 34 0 36 Q 44 34 46 -10 Z" fill="#e8e1d2" stroke={ink} strokeWidth={3.5} />
          <ellipse cx={0} cy={-10} rx={46} ry={11} fill="#f3ecdd" stroke={ink} strokeWidth={3} />
          <ellipse cx={0} cy={-11} rx={36} ry={7} fill="#e4d7b9" />
          <path d="M -34 6 q 34 10 68 0" stroke="#5f9a8f" strokeWidth={4} fill="none" />
        </g>
      );
    case 'plate':
      return (
        <g transform={`translate(${hx} ${hy - 4})`}>
          <ellipse cx={0} cy={0} rx={62} ry={16} fill="#dfe3e6" stroke={ink} strokeWidth={3} />
          <ellipse cx={0} cy={-2} rx={46} ry={10} fill="#f4f1ea" />
          <ellipse cx={-8} cy={-6} rx={26} ry={8} fill="#fbf7ee" stroke="#d9cfb6" strokeWidth={1.5} />
          <ellipse cx={20} cy={-3} rx={12} ry={5} fill="#c98a3a" />
        </g>
      );
    case 'cup':
      return (
        <g transform={`translate(${hx} ${hy - 20})`}>
          <path d="M -20 -26 L 20 -26 L 16 18 Q 0 24 -16 18 Z" fill="#f1ece2" stroke={ink} strokeWidth={3} />
          <ellipse cx={0} cy={-26} rx={20} ry={5} fill="#9a5b2c" stroke={ink} strokeWidth={2.5} />
          <path d={`M ${side * 20} -16 q ${side * 16} 4 0 22`} stroke={ink} strokeWidth={4} fill="none" />
        </g>
      );
    case 'glass':
      return (
        <g transform={`translate(${hx} ${hy - 22})`}>
          <path d="M -16 -30 L 16 -30 L 13 22 L -13 22 Z" fill="rgba(210,235,245,0.75)" stroke={ink} strokeWidth={3} />
          <rect x={-14} y={-6} width={28} height={27} fill="rgba(160,205,230,0.6)" />
        </g>
      );
    case 'medicine':
      return (
        <g transform={`translate(${hx} ${hy - 6})`}>
          <ellipse cx={0} cy={0} rx={9} ry={5} fill="#f6f2e6" stroke={ink} strokeWidth={2} />
        </g>
      );
    case 'phone':
      return (
        <g transform={`translate(${hx} ${hy}) rotate(${ang})`}>
          <rect x={-14} y={-10} width={28} height={50} rx={6} fill="#2a2a30" stroke={ink} strokeWidth={3} />
          <rect x={-10} y={-5} width={20} height={38} rx={3} fill="#4b5a6e" />
        </g>
      );
    case 'stick':
      return <rect x={hx - 7} y={hy - 30} width={14} height={-hy + 30} fill="#7a5233" stroke={ink} strokeWidth={3} rx={6} />;
    case 'bag':
      return (
        <g transform={`translate(${hx} ${hy + 6})`}>
          <path d="M -40 0 L 40 0 L 46 80 L -46 80 Z" fill="#6d5a45" stroke={ink} strokeWidth={3} />
          <path d="M -20 0 q 20 -30 40 0" stroke={ink} strokeWidth={4} fill="none" />
        </g>
      );
    case 'saree':
      return (
        <g transform={`translate(${hx} ${hy - 10})`}>
          <rect x={-46} y={-18} width={92} height={40} rx={6} fill="#b8475f" stroke={ink} strokeWidth={3} />
          <rect x={-46} y={8} width={92} height={10} fill="#e0b54a" />
        </g>
      );
    case 'earrings':
      return (
        <g transform={`translate(${hx} ${hy - 4})`}>
          <circle cx={-7} cy={0} r={6} fill="#d8a93c" stroke="#8a6420" strokeWidth={2} />
          <circle cx={8} cy={1} r={6} fill="#d8a93c" stroke="#8a6420" strokeWidth={2} />
        </g>
      );
    case 'notebook':
      return (
        <g transform={`translate(${hx} ${hy - 8}) rotate(-8)`}>
          <rect x={-30} y={-22} width={60} height={44} rx={3} fill="#3f6fa8" stroke={ink} strokeWidth={3} />
          <rect x={-22} y={-14} width={40} height={8} fill="#f1ece0" />
          <rect x={26} y={-26} width={5} height={52} fill="#d8b23c" stroke={ink} strokeWidth={1.5} transform="rotate(20 28 0)" />
        </g>
      );
    case 'money':
      return (
        <g transform={`translate(${hx} ${hy - 6}) rotate(-10)`}>
          <rect x={-34} y={-16} width={68} height={32} rx={3} fill="#7fae7a" stroke={ink} strokeWidth={2.5} />
          <rect x={-30} y={-20} width={68} height={32} rx={3} fill="#93c08c" stroke={ink} strokeWidth={2.5} />
          <circle cx={4} cy={-4} r={8} fill="none" stroke="#4f7d4b" strokeWidth={2} />
        </g>
      );
    case 'paper':
      return (
        <g transform={`translate(${hx} ${hy - 20}) rotate(-6)`}>
          <rect x={-30} y={-40} width={60} height={80} fill="#fbf8f0" stroke={ink} strokeWidth={2.5} />
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={-20} y1={-26 + i * 13} x2={18} y2={-26 + i * 13} stroke="#9a948a" strokeWidth={2} />
          ))}
        </g>
      );
    case 'cloth':
      return <path d={`M ${hx - 22} ${hy - 4} q 22 -14 44 0 q -6 26 -22 30 q -16 -4 -22 -30 Z`} fill="#eef1f3" stroke={ink} strokeWidth={2.5} />;
    default:
      return null;
  }
};

type ArmProps = {
  r: Rig;
  side: 1 | -1;
  a: ArmPose;
  skin: {base: string; shade: string};
  faded: boolean;
  who: CharId;
  part?: 'all' | 'upper' | 'lower';
};

export const Arm: React.FC<ArmProps> = ({r, side, a, skin, faded, who, part = 'all'}) => {
  const {S, E, H} = solveArm(r, side, a);
  const sl = sleeveSpec(r, faded, who);
  const w = r.armW;
  const ink = theme.ink;
  const lerpP = (p0: Pt, p1: Pt, t: number) => ({x: p0.x + (p1.x - p0.x) * t, y: p0.y + (p1.y - p0.y) * t});
  const us = lerpP(S, E, sl.upper);
  const fs = lerpP(E, H, sl.fore);
  // tapered limb segment with outline
  const seg = (p0: Pt, p1: Pt, w0: number, w1: number, color: string, key: string) => {
    const ang = Math.atan2(p1.y - p0.y, p1.x - p0.x);
    const nx = -Math.sin(ang);
    const ny = Math.cos(ang);
    const d = `M ${p0.x + nx * w0 / 2} ${p0.y + ny * w0 / 2} L ${p1.x + nx * w1 / 2} ${p1.y + ny * w1 / 2} A ${w1 / 2} ${w1 / 2} 0 0 1 ${p1.x - nx * w1 / 2} ${p1.y - ny * w1 / 2} L ${p0.x - nx * w0 / 2} ${p0.y - ny * w0 / 2} A ${w0 / 2} ${w0 / 2} 0 0 1 ${p0.x + nx * w0 / 2} ${p0.y + ny * w0 / 2} Z`;
    return <path key={key} d={d} fill={color} stroke={ink} strokeWidth={3.4} strokeLinejoin="round" />;
  };
  const handAng = (Math.atan2(H.y - E.y, H.x - E.x) * 180) / Math.PI - 90 + (a.wrist ?? 0) * side;
  const shape: HandShape = a.hand ?? (a.prop && a.prop !== 'none' ? 'hold' : 'relaxed');
  const upperW = w * 0.86;
  const elbowW = w * 0.74;
  const wristW = w * 0.56;
  const sleeveUpper = sl.upper >= 1;

  return (
    <g>
      {part !== 'lower' && (
        <>
          {seg(S, E, upperW, elbowW, skin.base, 'u')}
          {seg(S, sleeveUpper ? E : us, w * 1.12, sleeveUpper ? elbowW + 8 : w * 1.0, sl.color, 'su')}
        </>
      )}
      {part !== 'upper' && (
        <>
          {/* soft elbow joint */}
          <circle cx={E.x} cy={E.y} r={(sleeveUpper ? elbowW + 8 : elbowW) / 2} fill={sleeveUpper ? sl.color : skin.base} />
          {seg(E, H, elbowW, wristW, skin.base, 'f')}
          {sl.fore > 0 && seg(E, fs, elbowW + 10, elbowW + 6, sl.color, 'sf')}
          {sl.cuff && seg(lerpP(E, H, sl.fore - 0.1), lerpP(E, H, sl.fore + 0.02), elbowW + 14, elbowW + 12, r.shirtShade ?? theme.cloth.hasanShirtShade, 'cuff')}
          {a.prop === 'stick' && <Props_ prop="stick" side={side} ang={handAng} hx={H.x} hy={H.y} />}
          <g transform={`translate(${H.x} ${H.y}) rotate(${handAng})`}>
            <Hand shape={shape} R={r.handR} side={side} skin={skin} />
            {a.prop === 'spoon' && (
              <g transform={`translate(0 ${r.handR * 0.8}) rotate(${-handAng + side * 50})`}>
                <rect x={-3} y={-58} width={6} height={58} fill="#c9ccd1" stroke={ink} strokeWidth={2} />
                <ellipse cx={0} cy={-64} rx={10} ry={13} fill="#d9dce0" stroke={ink} strokeWidth={2.5} />
                <ellipse cx={0} cy={-65} rx={6} ry={7} fill="#f2ead8" />
              </g>
            )}
          </g>
          {a.prop && a.prop !== 'spoon' && a.prop !== 'stick' && a.prop !== 'doll' && (
            <Props_ prop={a.prop} side={side} ang={handAng} hx={H.x} hy={H.y + r.handR} />
          )}
          {a.prop === 'doll' && (
            <g transform={`translate(${H.x - side * 30} ${H.y - 40})`}>
              <path d="M -22 10 Q -26 60 -6 66 L 8 66 Q 28 60 22 10 Z" fill="#b5586a" stroke={ink} strokeWidth={3} />
              <circle cx={0} cy={-6} r={20} fill="#e7c39a" stroke={ink} strokeWidth={3} />
              <path d="M -21 -6 Q -22 -30 0 -28 Q 22 -30 21 -6 Q 12 -20 0 -18 Q -12 -20 -21 -6 Z" fill="#4a2e22" />
              <circle cx={-7} cy={-4} r={2.4} fill="#2b1d14" />
              <circle cx={7} cy={-4} r={2.4} fill="#2b1d14" />
              <path d="M -5 6 q 5 4 10 0" stroke="#a5544a" strokeWidth={2} fill="none" />
            </g>
          )}
        </>
      )}
    </g>
  );
};
