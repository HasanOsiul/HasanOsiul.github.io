import React from 'react';
import {theme} from '../theme';

type Props = {
  id: string; // unique prefix for clip/gradient ids
  cx: number;
  cy: number;
  w: number; // eye width
  h: number; // eye height when fully open
  side: 1 | -1; // -1 = character's right eye (viewer's left), 1 = character's left eye
  open: number; // 0 closed .. 1 open .. 1.25 wide
  squint: number; // 0..1 lower lid raise
  gazeX: number;
  gazeY: number;
  pupil: number;
  iris: string;
  tears: number;
  skinShade: string;
  lashes: boolean; // longer lash flick (female / child)
  age: number; // 0 child, 1 adult, 2 old (adds lower-lid bags)
  sorrow: number; // crying shape
};

/**
 * A carefully built cartoon eye: almond sclera, gradient iris with a limbal ring,
 * pupil, two catch-lights, a thick upper lid line with a lash flick, a soft lower
 * lid, a lid crease, and wet tear-lines when crying. Blinks by flattening the lids.
 */
export const Eye: React.FC<Props> = (p) => {
  const {w, h, side} = p;
  const hw = w / 2;
  const open = Math.max(0, p.open);
  // Outer corner sits slightly higher than the inner corner (gives a friendly almond).
  const outerX = side * hw;
  const innerX = -side * hw;
  const sr = p.sorrow;
  const outerY = -h * 0.12 + h * 0.5 * sr; // outer corner droops when sad
  const innerY = h * 0.05 - (open <= 0.04 ? h * 0.38 * p.sorrow : 0); // grief lifts the inner corner of a shut eye
  // Upper lid control point: lifts with openness. When closed it sags into a soft downward arc.
  const upY = open > 0.04 ? -h * 1.25 * open : h * (0.32 + 0.08 * sr); // closed: soft downward lid, never the happy ∩
  const upIn = upY * (1 + 0.6 * sr); // inner half of the lid lifts (worried / crying)
  const upOut = upY * (1 - 0.45 * sr);
  const loY = h * (0.95 - p.squint * 0.75 - sr * 0.12) * Math.max(0.35, Math.min(1, open + 0.25));
  const upper = `M ${innerX} ${innerY} C ${innerX * 0.55} ${upIn} ${outerX * 0.55} ${upOut} ${outerX} ${outerY}`;
  const lower = `C ${outerX * 0.55} ${loY} ${innerX * 0.55} ${loY} ${innerX} ${innerY}`;
  const almond = `${upper} ${lower} Z`;

  const irisR = h * 0.66;
  const ix = p.gazeX * w * 0.2;
  const iy = p.gazeY * h * 0.22 + h * 0.08;
  const pupilR = irisR * 0.46 * p.pupil;

  const clip = `${p.id}-clip`;
  const irisGrad = `${p.id}-iris`;
  const closed = open <= 0.04;

  // Lash flick at the outer corner
  const flickLen = p.lashes ? w * 0.22 : w * 0.12;
  const flick = `M ${outerX} ${outerY} q ${side * flickLen * 0.6} ${-flickLen * 0.15} ${side * flickLen} ${-flickLen * 0.55}`;

  return (
    <g transform={`translate(${p.cx} ${p.cy})`}>
      <defs>
        <clipPath id={clip}>
          <path d={almond} />
        </clipPath>
        <radialGradient id={irisGrad} cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#a0703f" />
          <stop offset="45%" stopColor={p.iris} />
          <stop offset="100%" stopColor="#1e120a" />
        </radialGradient>
      </defs>

      {!closed && (
        <>
          {/* sclera: warm off-white with a shadow under the upper lid */}
          <path d={almond} fill="#fbf6ee" />
          <g clipPath={`url(#${clip})`}>
            <path d={upper + ` L ${outerX} ${outerY - h} L ${innerX} ${innerY - h} Z`} fill="none" />
            <ellipse cx={0} cy={upY * 0.55} rx={w * 0.6} ry={h * 0.55} fill="rgba(120,80,60,0.18)" />
            {/* iris */}
            <circle cx={ix} cy={iy} r={irisR} fill={`url(#${irisGrad})`} />
            <circle cx={ix} cy={iy} r={irisR} fill="none" stroke="#1a0f08" strokeWidth={h * 0.08} opacity={0.85} />
            {/* iris texture lines */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
              const a = (k / 8) * Math.PI * 2 + 0.3;
              return (
                <line
                  key={k}
                  x1={ix + Math.cos(a) * pupilR * 1.15}
                  y1={iy + Math.sin(a) * pupilR * 1.15}
                  x2={ix + Math.cos(a) * irisR * 0.85}
                  y2={iy + Math.sin(a) * irisR * 0.85}
                  stroke="rgba(255,220,170,0.18)"
                  strokeWidth={h * 0.05}
                />
              );
            })}
            {/* pupil */}
            <circle cx={ix} cy={iy} r={pupilR} fill="#0d0805" />
            {/* catch-lights */}
            <ellipse cx={ix - irisR * 0.32} cy={iy - irisR * 0.38} rx={irisR * 0.3} ry={irisR * 0.26} fill="#fff" />
            <circle cx={ix + irisR * 0.38} cy={iy + irisR * 0.3} r={irisR * 0.12} fill="#fff" opacity={0.85} />
            {p.tears > 0.3 && (
              <>
                <ellipse cx={ix + irisR * 0.1} cy={iy + irisR * 0.55} rx={irisR * 0.55} ry={irisR * 0.16} fill="#fff" opacity={0.55 * p.tears} />
                <circle cx={ix - irisR * 0.55} cy={iy + irisR * 0.2} r={irisR * 0.1} fill="#fff" opacity={0.8 * p.tears} />
              </>
            )}
            {/* lid shadow on top of the eyeball */}
            <path d={upper} fill="none" stroke="rgba(80,45,30,0.35)" strokeWidth={h * 0.35} />
            {/* wet line when crying */}
            {p.tears > 0 && (
              <path
                d={`M ${innerX} ${innerY} C ${innerX * 0.55} ${loY} ${outerX * 0.55} ${loY} ${outerX} ${outerY}`}
                fill="none"
                stroke="rgba(170,215,240,0.9)"
                strokeWidth={h * 0.22 * p.tears}
                transform={`translate(0 ${-h * 0.08})`}
              />
            )}
          </g>
        </>
      )}

      {/* lid crease */}
      {!closed && (
        <path
          d={`M ${innerX * 0.7} ${upIn * 0.62 - h * 0.18} Q 0 ${upY * 0.95 - h * 0.25} ${outerX * 0.85} ${upOut * 0.55 - h * 0.12}`}
          fill="none"
          stroke={p.skinShade}
          strokeWidth={h * 0.1}
          strokeLinecap="round"
          opacity={0.75}
        />
      )}
      {/* lower lid */}
      {!closed && (
        <path
          d={`M ${innerX * 0.8} ${innerY + h * 0.05} C ${innerX * 0.4} ${loY * 0.98} ${outerX * 0.5} ${loY * 0.98} ${outerX * 0.92} ${outerY + h * 0.1}`}
          fill="none"
          stroke={theme.ink}
          strokeWidth={h * 0.07}
          strokeLinecap="round"
          opacity={0.45}
        />
      )}
      {p.age >= 2 && !closed && (
        <path
          d={`M ${innerX * 0.6} ${loY + h * 0.35} Q 0 ${loY + h * 0.65} ${outerX * 0.75} ${loY + h * 0.25}`}
          fill="none"
          stroke={p.skinShade}
          strokeWidth={h * 0.07}
          strokeLinecap="round"
          opacity={0.8}
        />
      )}
      {/* red, swollen rims when crying */}
      {sr > 0.05 && !closed && (
        <path
          d={`M ${innerX * 0.85} ${innerY + h * 0.12} C ${innerX * 0.4} ${loY + h * 0.12} ${outerX * 0.5} ${loY + h * 0.12} ${outerX * 0.9} ${outerY + h * 0.18}`}
          fill="none"
          stroke="#c4574c"
          strokeWidth={h * 0.2}
          strokeLinecap="round"
          opacity={0.45 * sr}
        />
      )}
      {sr > 0.3 && closed && (
        <g stroke={p.skinShade} strokeWidth={h * 0.09} strokeLinecap="round" fill="none" opacity={0.9 * sr}>
          {/* squeezed-shut creases at the outer corner and a puffy lower lid */}
          <path d={`M ${outerX * 1.05} ${outerY - h * 0.05} l ${side * w * 0.12} ${-h * 0.35}`} />
          <path d={`M ${outerX * 1.08} ${outerY + h * 0.25} l ${side * w * 0.13} ${h * 0.05}`} />
          <path d={`M ${innerX * 0.7} ${h * 0.75} Q 0 ${h * 1.15} ${outerX * 0.75} ${outerY + h * 0.7}`} />
          <path d={`M ${innerX * 0.75} ${-h * 0.55} Q ${innerX * 0.2} ${-h * 0.95} ${outerX * 0.2} ${-h * 0.8}`} />
        </g>
      )}
      {/* upper lid line (the most important stroke of the eye) */}
      <path
        d={upper}
        fill="none"
        stroke={theme.ink}
        strokeWidth={closed ? h * 0.14 : h * 0.17}
        strokeLinecap="round"
      />
      {!closed && <path d={flick} fill="none" stroke={theme.ink} strokeWidth={h * 0.12} strokeLinecap="round" />}
      {p.lashes && !closed && (
        <path
          d={`M ${outerX * 0.55} ${upY * 0.75} l ${side * w * 0.05} ${-h * 0.32}`}
          stroke={theme.ink}
          strokeWidth={h * 0.08}
          strokeLinecap="round"
        />
      )}
    </g>
  );
};
