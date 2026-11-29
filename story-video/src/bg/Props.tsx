import React from 'react';
import {theme} from '../theme';

const ink = theme.ink;

/** A child's bicycle, side view. Wheels turn with `roll` (radians). */
export const Bicycle: React.FC<{x: number; y: number; s?: number; roll?: number; color?: string}> = ({x, y, s = 1, roll = 0, color = '#c23b3b'}) => {
  const R = 62;
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} ${-R})`}>
      <circle r={R} fill="none" stroke="#2e2a28" strokeWidth={9} />
      <circle r={R - 6} fill="none" stroke="#7d7a76" strokeWidth={2} />
      {Array.from({length: 8}).map((_, i) => {
        const a = roll + (i * Math.PI) / 4;
        return <line key={i} x1={0} y1={0} x2={Math.cos(a) * (R - 6)} y2={Math.sin(a) * (R - 6)} stroke="#9a9792" strokeWidth={2} />;
      })}
      <circle r={7} fill="#5a5652" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {wheel(-95)}
      {wheel(95)}
      {/* frame */}
      <path d={`M -95 ${-R} L -20 ${-R - 70} L 60 ${-R - 70} L 95 ${-R} M -20 ${-R - 70} L 5 ${-R} L 60 ${-R - 70} M 5 ${-R} L -95 ${-R}`} stroke={color} strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M 60 ${-R - 70} L 70 ${-R - 120} M 50 ${-R - 122} L 92 ${-R - 118}`} stroke="#3a3634" strokeWidth={8} strokeLinecap="round" />
      <path d={`M -20 ${-R - 70} L -26 ${-R - 100}`} stroke="#3a3634" strokeWidth={7} />
      <path d={`M -52 ${-R - 108} Q -26 ${-R - 116} 0 ${-R - 104} L -6 ${-R - 96} L -50 ${-R - 98} Z`} fill="#2e2a28" stroke={ink} strokeWidth={2.5} />
      <circle cx={5} cy={-R} r={14} fill="none" stroke="#3a3634" strokeWidth={5} />
      <path d={`M -95 ${-R - 72} Q -60 ${-R - 92} -24 ${-R - 70}`} stroke="#3a3634" strokeWidth={5} fill="none" opacity={0} />
    </g>
  );
};

/** A small chocolate bar (held by a hand prop position). */
export const Chocolate: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-22} y={-10} width={44} height={20} rx={3} fill="#6b3a1e" stroke={ink} strokeWidth={2.5} />
    <rect x={-22} y={-10} width={20} height={20} fill="#d23b3b" stroke={ink} strokeWidth={2.5} />
  </g>
);

/** School bag on the back / in hand. */
export const SchoolBag: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-34} y={-44} width={68} height={70} rx={10} fill="#3f6fa8" stroke={ink} strokeWidth={3} />
    <rect x={-24} y={-8} width={48} height={24} rx={4} fill="#335d8f" stroke={ink} strokeWidth={2} />
    <path d="M -18 -44 q 18 -24 36 0" stroke={ink} strokeWidth={4} fill="none" />
  </g>
);
