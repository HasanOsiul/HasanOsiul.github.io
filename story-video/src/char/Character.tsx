import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {theme} from '../theme';
import {Head} from './Head';
import {HEADS, CharId} from './cast';
import {RIGS, Rig} from './rigs';
import {Expr, EXPR} from './expressions';
import {blinkAt, breath, talkMouth} from './anim';

export type Prop = 'none' | 'stick' | 'doll' | 'spoon' | 'phone' | 'cup' | 'bowl';
/** Arm angles are absolute degrees from "hanging straight down"; positive swings away from the body. */
export type ArmPose = {u: number; f: number; front?: boolean; prop?: Prop};
export type Pose = {l: ArmPose; r: ArmPose};

export const POSE = {
  rest: {l: {u: 7, f: 3}, r: {u: 7, f: 3}},
  handsClasped: {l: {u: 4, f: -48, front: true}, r: {u: 4, f: -48, front: true}},
  handsOnChest: {l: {u: 2, f: -150, front: true}, r: {u: 2, f: -150, front: true}},
  stick: {l: {u: 6, f: 2}, r: {u: 12, f: 2, prop: 'stick' as Prop}},
  doll: {l: {u: 4, f: -125, front: true}, r: {u: 4, f: -125, front: true, prop: 'doll' as Prop}},
  pockets: {l: {u: 10, f: -14}, r: {u: 10, f: -14}},
  feed: {l: {u: 6, f: -60, front: true, prop: 'bowl' as Prop}, r: {u: -34, f: -112, front: true, prop: 'spoon' as Prop}},
  phone: {l: {u: 6, f: 2}, r: {u: 8, f: -168, front: true, prop: 'phone' as Prop}},
  pointAngry: {l: {u: 8, f: -16}, r: {u: 60, f: 78, front: true}},
  armsOpen: {l: {u: 30, f: 52}, r: {u: 30, f: 52}},
  wipeTears: {l: {u: 6, f: 3}, r: {u: -12, f: -150, front: true}},
  cup: {l: {u: 4, f: -60, front: true}, r: {u: 4, f: -66, front: true, prop: 'cup' as Prop}},
} satisfies Record<string, Pose>;

type Props = {
  who: CharId;
  uid: string;
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  expr?: Expr;
  talking?: boolean;
  pose?: Pose;
  headTilt?: number;
  headTurn?: number;
  sit?: boolean;
  seed?: number;
  blinkOverride?: number;
  faded?: boolean; // older, worn clothes
  gamchha?: boolean;
};

// ------------------------------------------------------------------ patterns
const Patterns: React.FC<{p: string; faded: boolean}> = ({p, faded}) => {
  const c = theme.cloth;
  return (
    <defs>
      <pattern id={`${p}-lungi`} width={64} height={64} patternUnits="userSpaceOnUse">
        <rect width={64} height={64} fill={faded ? '#7da0a3' : c.lungiBase} />
        <rect x={0} width={18} height={64} fill={c.lungiDark} opacity={0.55} />
        <rect y={0} width={64} height={18} fill={c.lungiDark} opacity={0.45} />
        <rect x={36} width={5} height={64} fill={c.lungiDark} opacity={0.5} />
        <rect y={36} width={64} height={5} fill={c.lungiDark} opacity={0.4} />
        <rect x={27} width={2} height={64} fill={c.lungiLine} opacity={0.8} />
        <rect y={27} width={64} height={2} fill={c.lungiLine} opacity={0.7} />
        <rect x={50} width={2} height={64} fill="#e8dcc0" opacity={0.6} />
      </pattern>
      <pattern id={`${p}-gamchha`} width={26} height={26} patternUnits="userSpaceOnUse">
        <rect width={26} height={26} fill={c.gamchhaRed} />
        <rect x={0} width={6} height={26} fill={c.gamchhaLight} opacity={0.85} />
        <rect y={0} width={26} height={6} fill={c.gamchhaLight} opacity={0.75} />
        <rect x={14} width={2} height={26} fill="#7a2420" opacity={0.6} />
      </pattern>
      <pattern id={`${p}-frock`} width={46} height={46} patternUnits="userSpaceOnUse">
        <rect width={46} height={46} fill={c.frockYellow} />
        {[
          [12, 12],
          [35, 34],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx={0} cy={-4.5} rx={3} ry={4.5} fill={c.frockFlower} transform={`rotate(${a})`} />
            ))}
            <circle r={2.4} fill="#f3dc8c" />
            <ellipse cx={8} cy={4} rx={4} ry={1.8} fill={c.frockLeaf} transform="rotate(30 8 4)" />
          </g>
        ))}
      </pattern>
      <pattern id={`${p}-sari`} width={40} height={40} patternUnits="userSpaceOnUse">
        <rect width={40} height={40} fill={faded ? '#9c5d6c' : c.sariRose} />
        <circle cx={10} cy={10} r={1.8} fill={c.sariGold} opacity={0.75} />
        <circle cx={30} cy={30} r={1.8} fill={c.sariGold} opacity={0.75} />
      </pattern>
      <pattern id={`${p}-oldsari`} width={30} height={30} patternUnits="userSpaceOnUse">
        <rect width={30} height={30} fill={c.oldSari} />
        <path d="M 0 15 h 30" stroke="#ddd3bb" strokeWidth={1} />
      </pattern>
    </defs>
  );
};

// ------------------------------------------------------------------ arm
const armPoints = (r: Rig, side: 1 | -1, a: ArmPose) => {
  const sx = side * (r.sw - r.armW * 0.38);
  const sy = r.shoulderY + r.armW * 0.55;
  const ua = (a.u * Math.PI) / 180;
  const fa = (a.f * Math.PI) / 180;
  const ex = sx + side * Math.sin(ua) * r.armUpper;
  const ey = sy + Math.cos(ua) * r.armUpper;
  const hx = ex + side * Math.sin(fa) * r.armFore;
  const hy = ey + Math.cos(fa) * r.armFore;
  return {sx, sy, ex, ey, hx, hy};
};

const sleeveSpec = (r: Rig, faded: boolean, who: CharId) => {
  const c = theme.cloth;
  switch (r.outfit) {
    case 'shirtLungi':
      return {color: faded ? '#cfc6b0' : c.rahimShirt, upper: 0.62, fore: 0, cuff: false};
    case 'shirtTrousers':
      return {color: c.hasanShirt, upper: 1, fore: 0.42, cuff: true};
    case 'sari':
      return {color: who === 'amenaOld' ? c.oldBlouse : c.blouseMustard, upper: 0.42, fore: 0, cuff: false};
    case 'kidShirtShorts':
      return {color: c.kidShirt, upper: 0.6, fore: 0, cuff: false};
    case 'frock':
      return {color: c.frockYellow, upper: 0.38, fore: 0, cuff: false};
    case 'toddlerTee':
      return {color: c.grandsonTee, upper: 0.55, fore: 0, cuff: false};
  }
};

const Arm: React.FC<{r: Rig; side: 1 | -1; a: ArmPose; skin: {base: string; shade: string}; faded: boolean; who: CharId; p: string; part?: 'all' | 'upper' | 'lower'}> = ({
  part = 'all',
  r,
  side,
  a,
  skin,
  faded,
  who,
  p,
}) => {
  const {sx, sy, ex, ey, hx, hy} = armPoints(r, side, a);
  const sl = sleeveSpec(r, faded, who);
  const w = r.armW;
  const lerpP = (x0: number, y0: number, x1: number, y1: number, t: number) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
  const [usx, usy] = lerpP(sx, sy, ex, ey, sl.upper);
  const [fsx, fsy] = lerpP(ex, ey, hx, hy, sl.fore);
  const ink = theme.ink;
  const seg = (x0: number, y0: number, x1: number, y1: number, width: number, color: string, key: string) => (
    <g key={key}>
      <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={ink} strokeWidth={width + 7} strokeLinecap="round" />
      <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={color} strokeWidth={width} strokeLinecap="round" />
    </g>
  );
  // hand orientation
  const ang = (Math.atan2(hy - ey, hx - ex) * 180) / Math.PI - 90;
  return (
    <g>
      {/* skin first (whole arm), then sleeve on top */}
      {part !== 'lower' && seg(sx, sy, ex, ey, w * 0.82, skin.base, 'u')}
      {part !== 'lower' && seg(sx, sy, usx, usy, w * 1.12, sl.color, 'su')}
      {part !== 'lower' && sl.upper >= 1 && seg(sx, sy, ex, ey, w * 1.02, sl.color, 'su2')}
      {part === 'upper' ? null : (
        <>
          {/* elbow joint so the forearm blends with the upper arm */}
          <circle cx={ex} cy={ey} r={(sl.upper >= 1 ? w * 1.02 : w * 0.82) / 2} fill={sl.upper >= 1 ? sl.color : skin.base} />
          {seg(ex, ey, hx, hy, w * 0.74, skin.base, 'f')}
          {sl.fore > 0 && seg(ex, ey, fsx, fsy, w * 0.98, sl.color, 'sf')}
        </>
      )}
      {sl.cuff && (
        <line x1={fsx} y1={fsy} x2={fsx + (ex - hx) * 0.08} y2={fsy + (ey - hy) * 0.08} stroke={theme.cloth.hasanShirtShade} strokeWidth={w * 1.1} strokeLinecap="round" />
      )}
      {/* hand */}
      {part !== 'upper' && (<>
      <g transform={`translate(${hx} ${hy}) rotate(${ang})`}>
        {a.prop === 'stick' && (
          <g>
            <rect x={-7} y={-40} width={14} height={-hy + 40} fill="#7a5233" stroke={ink} strokeWidth={3} rx={6} transform={`rotate(${-ang})`} />
          </g>
        )}
        {a.prop === 'phone' && <rect x={-13} y={-6} width={26} height={44} rx={5} fill="#2a2a30" stroke={ink} strokeWidth={3} />}
        <ellipse cx={0} cy={r.handR * 0.35} rx={r.handR * 0.92} ry={r.handR * 1.12} fill={skin.base} stroke={ink} strokeWidth={3.2} />
        <ellipse cx={side * -r.handR * 0.75} cy={r.handR * 0.1} rx={r.handR * 0.36} ry={r.handR * 0.62} fill={skin.base} stroke={ink} strokeWidth={2.8} transform={`rotate(${side * 25})`} />
        <path d={`M ${-r.handR * 0.4} ${r.handR * 0.9} l 0 ${r.handR * 0.45} M ${r.handR * 0.05} ${r.handR * 1.0} l 0 ${r.handR * 0.45} M ${r.handR * 0.45} ${r.handR * 0.9} l 0 ${r.handR * 0.4}`} stroke={skin.shade} strokeWidth={2} strokeLinecap="round" />
        {a.prop === 'spoon' && (
          <g transform={`rotate(${-ang + side * 50})`}>
            <rect x={-3} y={-60} width={6} height={60} fill="#c9ccd1" stroke={ink} strokeWidth={2} />
            <ellipse cx={0} cy={-66} rx={10} ry={13} fill="#d9dce0" stroke={ink} strokeWidth={2.5} />
            <ellipse cx={0} cy={-67} rx={6} ry={7} fill="#f2ead8" />
          </g>
        )}
      </g>
      {a.prop === 'bowl' && (
        <g transform={`translate(${hx} ${hy - 12})`}>
          <path d="M -46 -10 Q -44 34 0 36 Q 44 34 46 -10 Z" fill="#e8e1d2" stroke={ink} strokeWidth={3.5} />
          <ellipse cx={0} cy={-10} rx={46} ry={11} fill="#f3ecdd" stroke={ink} strokeWidth={3} />
          <ellipse cx={0} cy={-11} rx={36} ry={7} fill="#e4d7b9" />
          <path d="M -34 6 q 34 10 68 0" stroke="#5f9a8f" strokeWidth={4} fill="none" />
        </g>
      )}
      {a.prop === 'cup' && (
        <g transform={`translate(${hx} ${hy - 22})`}>
          <path d="M -20 -26 L 20 -26 L 16 18 Q 0 24 -16 18 Z" fill="#f1ece2" stroke={ink} strokeWidth={3} />
          <ellipse cx={0} cy={-26} rx={20} ry={5} fill="#9a5b2c" stroke={ink} strokeWidth={2.5} />
          <path d="M 20 -16 q 16 4 0 22" stroke={ink} strokeWidth={4} fill="none" />
          <path d="M -6 -40 q -8 -12 2 -22 M 8 -42 q -8 -12 2 -22" stroke="rgba(255,255,255,0.55)" strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      )}
      {a.prop === 'doll' && (
        <g transform={`translate(${-side * 30} ${hy - 52})`}>
          {/* little rag doll held against the chest */}
          <path d="M -22 10 Q -26 60 -6 66 L 8 66 Q 28 60 22 10 Z" fill="#b5586a" stroke={ink} strokeWidth={3} />
          <path d="M -18 36 q 20 8 38 0" stroke="#7c3346" strokeWidth={3} fill="none" />
          <circle cx={0} cy={-6} r={20} fill="#e7c39a" stroke={ink} strokeWidth={3} />
          <path d="M -21 -6 Q -22 -30 0 -28 Q 22 -30 21 -6 Q 12 -20 0 -18 Q -12 -20 -21 -6 Z" fill="#4a2e22" />
          <path d="M -20 -2 q -10 20 -4 36 M 20 -2 q 10 20 4 36" stroke="#4a2e22" strokeWidth={6} fill="none" strokeLinecap="round" />
          <circle cx={-7} cy={-4} r={2.4} fill="#2b1d14" />
          <circle cx={7} cy={-4} r={2.4} fill="#2b1d14" />
          <path d="M -5 6 q 5 4 10 0" stroke="#a5544a" strokeWidth={2} fill="none" />
        </g>
      )}
      </>)}
    </g>
  );
};

// ------------------------------------------------------------------ feet
const Feet: React.FC<{r: Rig; skin: {base: string; shade: string}; sandals: boolean}> = ({r, skin, sandals}) => {
  const ink = theme.ink;
  const s = r.handR / 20;
  return (
    <g>
      {([-1, 1] as const).map((sd) => {
        const x = sd * r.footX;
        return (
          <g key={sd} transform={`translate(${x} 0) scale(${s * 1.15})`}>
            {sandals && <ellipse cx={sd * 6} cy={-4} rx={30} ry={11} fill={theme.cloth.sandal} stroke={ink} strokeWidth={3} />}
            <path d={`M -16 ${-(r.ankleY > -30 ? 30 : 46)} L -15 -16 C -24 -12 -22 0 ${sd * 6 - 4} 0 C ${sd * 6 + 26} 0 24 -14 15 -16 L 16 ${-(r.ankleY > -30 ? 30 : 46)} Z`} fill={skin.base} stroke={ink} strokeWidth={3} strokeLinejoin="round" />
            <path d={`M ${sd * 4 - 10} -4 l 0 -5 M ${sd * 4} -3 l 0 -6 M ${sd * 4 + 10} -4 l 0 -5`} stroke={skin.shade} strokeWidth={2} strokeLinecap="round" />
            {sandals && <path d={`M -16 -12 L ${sd * 2} -2 L 16 -12`} stroke={theme.cloth.sandalStrap} strokeWidth={6} fill="none" strokeLinecap="round" />}
          </g>
        );
      })}
    </g>
  );
};

// ------------------------------------------------------------------ torso & legs per outfit
const torsoPath = (r: Rig, nw: number, hemW: number) => {
  const {sw, shoulderY: sy, neckTop: ny, hemY: hy} = r;
  return `M ${-nw} ${ny + 34} L ${-sw} ${sy + 10} C ${-sw - 10} ${sy + 34} ${-sw - 2} ${sy + 90} ${-(sw - 8)} ${sy + 130} L ${-hemW} ${hy} Q 0 ${hy + 12} ${hemW} ${hy} L ${sw - 8} ${sy + 130} C ${sw + 2} ${sy + 90} ${sw + 10} ${sy + 34} ${sw} ${sy + 10} L ${nw} ${ny + 34} Z`;
};

const Lower: React.FC<{r: Rig; p: string; who: CharId; faded: boolean; sit: boolean; skin: {base: string; shade: string}}> = ({r, p, who, faded, sit, skin}) => {
  const ink = theme.ink;
  const c = theme.cloth;
  const sitPath = (top: number, w: number) =>
    `M ${-w} ${top} C ${-w - 40} ${top + 50} ${-w - 46} ${top + 110} ${-w - 30} ${top + 150} L ${-w - 8} ${-16} Q 0 ${-6} ${w + 8} ${-16} L ${w + 30} ${top + 150} C ${w + 46} ${top + 110} ${w + 40} ${top + 50} ${w} ${top} Z`;
  switch (r.outfit) {
    case 'shirtLungi': {
      const top = r.waistY;
      const d = sit ? sitPath(top, 100) : `M -100 ${top} L 100 ${top} L 112 ${r.legHem} Q 0 ${r.legHem + 12} -112 ${r.legHem} Z`;
      return (
        <g>
          <path d={d} fill={`url(#${p}-lungi)`} stroke={ink} strokeWidth={3.5} strokeLinejoin="round" />
          <path d={`M -30 ${top + 40} q 6 ${sit ? 120 : 260} -2 ${sit ? 300 : 360} M 34 ${top + 60} q -4 ${sit ? 120 : 240} 6 ${sit ? 280 : 340}`} stroke="rgba(30,50,60,0.35)" strokeWidth={4} fill="none" strokeLinecap="round" />
          {!sit && <path d={`M -112 ${r.legHem} Q 0 ${r.legHem + 12} 112 ${r.legHem}`} stroke="rgba(30,50,60,0.4)" strokeWidth={8} fill="none" />}
        </g>
      );
    }
    case 'shirtTrousers': {
      const top = r.waistY;
      if (sit) return <path d={sitPath(top, 96)} fill={c.trousers} stroke={ink} strokeWidth={3.5} />;
      return (
        <g fill={c.trousers} stroke={ink} strokeWidth={3.5} strokeLinejoin="round">
          <path d={`M -98 ${top} L 98 ${top} L 92 ${top + 80} L 76 ${r.legHem} L 10 ${r.legHem} L 4 ${top + 110} L -4 ${top + 110} L -10 ${r.legHem} L -76 ${r.legHem} L -92 ${top + 80} Z`} />
          <path d={`M -44 ${top + 140} l 2 ${-top - 220} M 44 ${top + 140} l -2 ${-top - 220}`} stroke="rgba(0,0,0,0.25)" strokeWidth={3} fill="none" />
          <rect x={-98} y={top - 6} width={196} height={16} fill="#3a2a20" />
        </g>
      );
    }
    case 'sari': {
      const fill = who === 'amenaOld' ? `url(#${p}-oldsari)` : `url(#${p}-sari)`;
      const border = who === 'amenaOld' ? c.oldSariBorder : c.sariBorder;
      const top = r.waistY;
      const d = sit ? sitPath(top, 92) : `M -92 ${top} C -104 ${top + 160} -122 ${-160} -132 ${-14} Q 0 ${-2} 132 ${-14} C 122 ${-160} 104 ${top + 160} 92 ${top} Z`;
      return (
        <g>
          <path d={d} fill={fill} stroke={ink} strokeWidth={3.5} strokeLinejoin="round" />
          {/* hem border */}
          <path d={sit ? `M ${-100} ${-18} Q 0 ${-6} ${100} ${-18}` : `M -130 -26 Q 0 -12 130 -26`} stroke={border} strokeWidth={24} fill="none" />
          <path d={sit ? `M ${-100} ${-32} Q 0 ${-20} ${100} ${-32}` : `M -128 -40 Q 0 -26 128 -40`} stroke={c.sariGold} strokeWidth={2.5} strokeDasharray="5 6" fill="none" />
          {/* pleats */}
          {!sit &&
            [-6, 12, 30, 48].map((x, i) => (
              <path key={i} d={`M ${x} ${top + 40} q ${4 + i * 2} 220 ${10 + i * 6} ${-top - 90}`} stroke="rgba(60,20,40,0.35)" strokeWidth={3.5} fill="none" />
            ))}
        </g>
      );
    }
    case 'kidShirtShorts':
      return (
        <g>
          {([-1, 1] as const).map((sd) => (
            <g key={sd}>
              <rect x={sd * r.footX - 15} y={r.legHem - 10} width={30} height={-r.legHem - 10} rx={14} fill={skin.base} stroke={ink} strokeWidth={3.2} />
              <path d={`M ${sd * r.footX - 10} ${r.legHem + 70} q 10 6 20 0`} stroke={skin.shade} strokeWidth={2.4} fill="none" />
            </g>
          ))}
          <path d={`M -66 ${r.waistY} L 66 ${r.waistY} L 70 ${r.legHem} L 6 ${r.legHem} L 2 ${r.waistY + 50} L -2 ${r.waistY + 50} L -6 ${r.legHem} L -70 ${r.legHem} Z`} fill={theme.cloth.kidShorts} stroke={ink} strokeWidth={3.5} strokeLinejoin="round" />
          {/* patch */}
          <rect x={30} y={r.legHem - 44} width={22} height={20} fill="#9a7a52" stroke={ink} strokeWidth={2} strokeDasharray="4 3" transform={`rotate(-8 41 ${r.legHem - 34})`} />
        </g>
      );
    case 'frock':
    case 'toddlerTee':
      return (
        <g>
          {([-1, 1] as const).map((sd) => (
            <rect key={sd} x={sd * r.footX - 12} y={r.legHem - 20} width={24} height={-r.legHem} rx={11} fill={skin.base} stroke={ink} strokeWidth={3} />
          ))}
          {r.outfit === 'toddlerTee' && (
            <path d={`M -50 ${r.waistY} L 50 ${r.waistY} L 52 ${r.legHem} L 4 ${r.legHem} L 0 ${r.waistY + 24} L -4 ${r.legHem} L -52 ${r.legHem} Z`} fill="#4f6d8a" stroke={ink} strokeWidth={3} />
          )}
        </g>
      );
  }
};

const Torso: React.FC<{r: Rig; p: string; who: CharId; faded: boolean; skin: {base: string; shade: string}}> = ({r, p, who, faded}) => {
  const ink = theme.ink;
  const c = theme.cloth;
  switch (r.outfit) {
    case 'shirtLungi':
    case 'shirtTrousers':
    case 'kidShirtShorts': {
      const isHasan = r.outfit === 'shirtTrousers';
      const isKid = r.outfit === 'kidShirtShorts';
      const col = isHasan ? c.hasanShirt : isKid ? c.kidShirt : faded ? '#cfc6b0' : c.rahimShirt;
      const shade = isHasan ? c.hasanShirtShade : c.rahimShirtShade;
      const nw = r.neckW + 10;
      const sy = r.shoulderY;
      const ny = r.neckTop;
      const hy = r.hemY;
      return (
        <g>
          <path d={torsoPath(r, nw, r.hemW)} fill={col} stroke={ink} strokeWidth={3.5} strokeLinejoin="round" />
          {/* side shade */}
          <path d={`M ${-r.sw + 6} ${sy + 30} C ${-r.sw + 30} ${sy + 120} ${-r.hemW + 30} ${hy - 60} ${-r.hemW + 26} ${hy + 4} L ${-r.hemW} ${hy} L ${-(r.sw - 8)} ${sy + 130} Z`} fill={shade} opacity={0.6} />
          {/* collar */}
          <path d={`M ${-nw} ${ny + 34} L ${-nw * 0.1} ${ny + 34 + nw * 2.1} L ${-nw * 1.45} ${ny + 48 + nw} Z`} fill={col} stroke={ink} strokeWidth={3} strokeLinejoin="round" />
          <path d={`M ${nw} ${ny + 34} L ${nw * 0.1} ${ny + 34 + nw * 2.1} L ${nw * 1.45} ${ny + 48 + nw} Z`} fill={col} stroke={ink} strokeWidth={3} strokeLinejoin="round" />
          {/* placket + buttons */}
          <line x1={0} y1={ny + 34 + nw * 2} x2={0} y2={hy + 6} stroke={ink} strokeWidth={2.5} />
          {[0.18, 0.4, 0.62, 0.84].map((t, i) => (
            <circle key={i} cx={-6} cy={ny + 34 + nw * 2 + (hy - ny - 34 - nw * 2) * t} r={isKid ? 3.5 : 4.5} fill="#efe8d8" stroke={ink} strokeWidth={1.8} />
          ))}
          {/* pocket */}
          {!isKid && (
            <path d={`M ${r.sw * 0.22} ${sy + 70} h ${r.sw * 0.46} v ${r.sw * 0.5} q ${-r.sw * 0.23} ${r.sw * 0.08} ${-r.sw * 0.46} 0 Z`} fill="none" stroke={ink} strokeWidth={2.5} strokeLinejoin="round" />
          )}
          {/* worn / dusty marks like the reference */}
          {!isHasan &&
            [
              [-0.35, 0.45],
              [0.3, 0.7],
              [-0.1, 0.85],
            ].map(([fx, fy], i) => (
              <ellipse key={i} cx={fx * r.sw} cy={sy + (hy - sy) * fy} rx={r.sw * 0.12} ry={r.sw * 0.07} fill="#8f7a5a" opacity={0.16} />
            ))}
        </g>
      );
    }
    case 'sari': {
      const old = who === 'amenaOld';
      const blouse = old ? c.oldBlouse : c.blouseMustard;
      const fill = old ? `url(#${p}-oldsari)` : `url(#${p}-sari)`;
      const border = old ? c.oldSariBorder : c.sariBorder;
      const sy = r.shoulderY;
      const ny = r.neckTop;
      return (
        <g>
          <path d={torsoPath(r, r.neckW + 8, r.hemW)} fill={blouse} stroke={ink} strokeWidth={3.5} strokeLinejoin="round" />
          {/* bare midriff strip */}
          {/* pallu: drapes from the left shoulder diagonally across to the right hip */}
          <path
            d={`M ${-r.sw - 4} ${sy + 4} L ${-r.neckW - 8} ${ny + 30} L ${r.sw * 0.55} ${sy + 60} C ${r.sw + 14} ${sy + 150} ${r.sw + 8} ${r.waistY - 30} ${r.sw + 2} ${r.waistY + 40} L ${-r.sw + 20} ${r.waistY + 40} C ${-r.sw - 8} ${sy + 200} ${-r.sw - 12} ${sy + 90} ${-r.sw - 4} ${sy + 4} Z`}
            fill={fill}
            stroke={ink}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          <path d={`M ${-r.neckW - 8} ${ny + 30} L ${r.sw * 0.55} ${sy + 60} C ${r.sw + 14} ${sy + 150} ${r.sw + 8} ${r.waistY - 30} ${r.sw + 2} ${r.waistY + 40}`} stroke={border} strokeWidth={18} fill="none" />
          <path d={`M ${-r.neckW - 6} ${ny + 44} L ${r.sw * 0.5} ${sy + 74}`} stroke={c.sariGold} strokeWidth={2.5} strokeDasharray="5 6" fill="none" />
          {/* drape folds */}
          <path d={`M ${-r.sw * 0.6} ${sy + 60} q ${r.sw * 0.5} ${80} ${r.sw * 1.1} ${200} M ${-r.sw * 0.7} ${sy + 140} q ${r.sw * 0.6} ${70} ${r.sw * 1.2} ${150}`} stroke="rgba(60,20,40,0.3)" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      );
    }
    case 'frock': {
      const sy = r.shoulderY;
      return (
        <g>
          <path
            d={`M ${-r.neckW - 8} ${r.neckTop + 30} L ${-r.sw} ${sy + 8} C ${-r.sw - 6} ${sy + 40} ${-r.sw} ${sy + 70} ${-r.sw + 6} ${r.waistY} C ${-r.hemW * 0.8} ${r.waistY + 60} ${-r.hemW} ${r.hemY - 20} ${-r.hemW} ${r.hemY} Q 0 ${r.hemY + 18} ${r.hemW} ${r.hemY} C ${r.hemW} ${r.hemY - 20} ${r.hemW * 0.8} ${r.waistY + 60} ${r.sw - 6} ${r.waistY} C ${r.sw} ${sy + 70} ${r.sw + 6} ${sy + 40} ${r.sw} ${sy + 8} L ${r.neckW + 8} ${r.neckTop + 30} Z`}
            fill={`url(#${p}-frock)`}
            stroke={ink}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          <path d={`M ${-r.neckW - 8} ${r.neckTop + 30} Q 0 ${r.neckTop + 58} ${r.neckW + 8} ${r.neckTop + 30}`} stroke="#f4e6b8" strokeWidth={7} fill="none" />
          <path d={`M ${-r.sw + 6} ${r.waistY} Q 0 ${r.waistY + 10} ${r.sw - 6} ${r.waistY}`} stroke="#c9963a" strokeWidth={5} fill="none" />
          <path d={`M -30 ${r.waistY + 20} q -10 60 -24 ${r.hemY - r.waistY - 30} M 30 ${r.waistY + 20} q 10 60 24 ${r.hemY - r.waistY - 30}`} stroke="rgba(120,80,20,0.3)" strokeWidth={3} fill="none" />
        </g>
      );
    }
    case 'toddlerTee':
      return (
        <g>
          <path d={torsoPath(r, r.neckW + 6, r.hemW)} fill={theme.cloth.grandsonTee} stroke={ink} strokeWidth={3.2} strokeLinejoin="round" />
          <path d={`M ${-r.neckW - 6} ${r.neckTop + 26} Q 0 ${r.neckTop + 46} ${r.neckW + 6} ${r.neckTop + 26}`} stroke="#b8482a" strokeWidth={5} fill="none" />
          <path d={`M ${-r.sw + 8} ${r.shoulderY + 62} L ${r.sw - 8} ${r.shoulderY + 62}`} stroke="#f2c14e" strokeWidth={10} />
        </g>
      );
  }
};

// gamchha over Rahim's right shoulder (viewer's left)
const Gamchha: React.FC<{r: Rig; p: string; back: boolean}> = ({r, p, back}) => {
  const ink = theme.ink;
  const sy = r.shoulderY;
  const x = -r.sw + 24;
  if (back) {
    return <path d={`M ${x - 36} ${sy - 4} L ${x + 26} ${sy - 10} L ${x + 30} ${sy + 210} L ${x - 34} ${sy + 220} Z`} fill={`url(#${p}-gamchha)`} stroke={ink} strokeWidth={3} />;
  }
  return (
    <g>
      <path
        d={`M ${x - 40} ${sy - 2} C ${x - 20} ${sy - 18} ${x + 30} ${sy - 16} ${x + 40} ${sy + 2} L ${x + 30} ${sy + 230} L ${x - 30} ${sy + 238} L ${x - 42} ${sy + 40} Z`}
        fill={`url(#${p}-gamchha)`}
        stroke={ink}
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
      <path d={`M ${x - 10} ${sy + 10} q 6 100 0 220`} stroke="rgba(90,20,20,0.35)" strokeWidth={4} fill="none" />
      {/* fringe */}
      {[-24, -14, -4, 6, 16, 26].map((fx, i) => (
        <line key={i} x1={x + fx} y1={sy + 234 - fx * 0.13} x2={x + fx + 1} y2={sy + 252 - fx * 0.13} stroke={theme.cloth.gamchhaRed} strokeWidth={3} strokeLinecap="round" />
      ))}
    </g>
  );
};

// ------------------------------------------------------------------ character
export const Character: React.FC<Props> = ({
  who,
  uid,
  x,
  y,
  scale = 1,
  flip = false,
  expr = EXPR.neutral,
  talking = false,
  pose,
  headTilt = 0,
  headTurn = 0,
  sit = false,
  seed = 0,
  blinkOverride,
  faded,
  gamchha,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const r = RIGS[who];
  const spec = HEADS[who];
  const skin = spec.skin;
  const p = `${uid}`;
  const isFaded = faded ?? (who === 'rahimOld');
  const showGamchha = (gamchha ?? true) && (who === 'rahim' || who === 'rahimOld');
  const ps: Pose = pose ?? (who === 'rahimOld' ? POSE.stick : who === 'mitu' ? POSE.doll : who === 'amena' || who === 'amenaOld' ? POSE.handsClasped : POSE.rest);

  const b = breath(frame, fps, seed);
  const blink = blinkOverride ?? blinkAt(frame, fps, seed + (who.length * 3));
  const talk = talking ? talkMouth(frame, fps, seed) : 0;
  const sitDrop = sit ? (r.waistY - r.ankleY) * -0.42 : 0; // positive: moves the upper body down
  const stoopTilt = r.stoop * 6;
  const tt = frame / fps + seed;
  const sobPhase = Math.max(0, Math.sin(tt * 8.5)) ** 6 * (Math.sin(tt * 0.9) > -0.2 ? 1 : 0);
  const sob = expr.sorrow > 0.6 && expr.tears > 0.6 ? sobPhase * (expr.sorrow - 0.6) * 2.5 : 0;
  const headBob = b * 1.6 + (talking ? Math.sin((frame / fps) * 7 + seed) * 1.2 : 0) - sob * 5;

  const arm = (side: 1 | -1, a: ArmPose, part: 'all' | 'upper' | 'lower') => <Arm r={r} side={side} a={a} skin={skin} faded={isFaded} who={who} p={p} part={part} />;

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <Patterns p={p} faded={isFaded} />
      {/* soft contact shadow */}
      <ellipse cx={0} cy={4} rx={r.sw * 1.35} ry={r.sw * 0.16} fill="rgba(40,25,15,0.22)" />
      {!sit && r.outfit !== 'sari' && <Feet r={r} skin={skin} sandals={r.outfit === 'shirtLungi' || r.outfit === 'shirtTrousers'} />}
      {r.outfit === 'sari' && !sit && <Feet r={r} skin={skin} sandals />}
      <Lower r={r} p={p} who={who} faded={isFaded} sit={sit} skin={skin} />
      {sit && r.outfit !== 'kidShirtShorts' && r.outfit !== 'frock' && <Feet r={{...r, footX: r.footX + 30}} skin={skin} sandals={r.outfit !== 'toddlerTee'} />}
      <g transform={`translate(0 ${sitDrop}) rotate(${stoopTilt} 0 ${r.waistY})`}>
        <g transform={`translate(0 ${r.waistY - sob * 4}) scale(1 ${1 + b * 0.006 + sob * 0.006}) translate(0 ${-r.waistY})`}>
          {showGamchha && <Gamchha r={r} p={p} back />}
          {arm(-1, ps.l, ps.l.front ? 'upper' : 'all')}
          {arm(1, ps.r, ps.r.front ? 'upper' : 'all')}
          <Torso r={r} p={p} who={who} faded={isFaded} skin={skin} />
          {showGamchha && <Gamchha r={r} p={p} back={false} />}
          {/* neck */}
          <path
            d={`M ${-r.neckW} ${r.neckTop - 20} L ${-r.neckW} ${r.neckTop + 38} Q 0 ${r.neckTop + 52} ${r.neckW} ${r.neckTop + 38} L ${r.neckW} ${r.neckTop - 20} Z`}
            fill={skin.base}
            stroke={theme.ink}
            strokeWidth={3}
          />
          <path d={`M ${-r.neckW} ${r.neckTop + 4} Q 0 ${r.neckTop + 22} ${r.neckW} ${r.neckTop + 4}`} stroke={skin.shade} strokeWidth={8} fill="none" opacity={0.55} />
          <g transform={`translate(0 ${r.headY + headBob + r.stoop * 14}) rotate(${headTilt - stoopTilt * 0.5}) scale(${r.headScale})`}>
            <Head id={`${p}-h`} spec={spec} expr={expr} blink={blink} talk={talk} turn={flip ? -headTurn : headTurn} time={frame / fps + seed} />
          </g>
          {ps.l.front && arm(-1, ps.l, 'lower')}
          {ps.r.front && arm(1, ps.r, 'lower')}
        </g>
      </g>
    </g>
  );
};
