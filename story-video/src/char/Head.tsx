import React from 'react';
import {theme, SkinTone} from '../theme';
import {Eye} from './Eye';
import {Expr} from './expressions';

export type HairStyle = 'rahim' | 'rahimOld' | 'amena' | 'amenaOld' | 'hasanKid' | 'mitu' | 'hasanAdult' | 'toddler' | 'topi' | 'neat' | 'balding' | 'boyB';
export type Beard = 'none' | 'rahim' | 'rahimOld' | 'hasanStubble' | 'blackBeard' | 'moustache';

export type HeadSpec = {
  skin: SkinTone;
  hair: HairStyle;
  beard: Beard;
  age: number; // 0 child, 1 adult, 2 old
  female: boolean;
  cheekW: number; // half width at cheeks
  jawW: number; // half width at jaw
  chinY: number;
  eyeY: number;
  eyeSpacing: number; // half distance between eye centers
  eyeW: number;
  eyeH: number;
  mouthW: number;
  hood?: {color: string; shade: string; border: string; borderAccent: string};
  earrings?: boolean;
  iris: string;
  glasses?: boolean;
};

type Props = {id: string; spec: HeadSpec; expr: Expr; blink: number; talk: number; turn?: number; time?: number; swollen?: number};

const facePath = (cw: number, jw: number, chinY: number) => {
  const fw = cw * 0.93;
  return [
    `M 0 -112`,
    `C ${fw} -112 ${cw} -64 ${cw} 2`,
    `C ${cw} 48 ${jw} 86 ${jw * 0.32} ${chinY - 5}`,
    `Q 0 ${chinY + 2} ${-jw * 0.32} ${chinY - 5}`,
    `C ${-jw} 86 ${-cw} 48 ${-cw} 2`,
    `C ${-cw} -64 ${-fw} -112 0 -112 Z`,
  ].join(' ');
};

// ---------------------------------------------------------------- hair
const HairBack: React.FC<{s: HeadSpec}> = ({s}) => {
  const c = s.hair === 'rahimOld' || s.hair === 'amenaOld' ? theme.hair.grey : theme.hair.black;
  switch (s.hair) {
    case 'mitu':
      return (
        <g fill={c}>
          {/* pigtails */}
          <path d="M -88 -20 C -150 -30 -165 40 -140 85 C -130 105 -112 98 -116 80 C -128 40 -112 10 -84 10 Z" />
          <path d="M 88 -20 C 150 -30 165 40 140 85 C 130 105 112 98 116 80 C 128 40 112 10 84 10 Z" />
          <path d="M 0 -122 C 70 -124 98 -70 94 0 L -94 0 C -98 -70 -70 -124 0 -122 Z" />
        </g>
      );
    case 'amena':
    case 'amenaOld':
      return <path d="M 0 -118 C 72 -118 92 -60 90 10 L -90 10 C -92 -60 -72 -118 0 -118 Z" fill={c} />;
    default:
      return null;
  }
};

const HairFront: React.FC<{s: HeadSpec}> = ({s}) => {
  const ink = theme.ink;
  switch (s.hair) {
    case 'rahim':
      // short, slightly messy black hair, small widow's peak
      return (
        <g>
          <path
            d="M -82 -18 C -92 -70 -70 -118 -20 -126 C 10 -134 52 -128 74 -104 C 92 -84 90 -50 84 -16 C 80 -40 74 -62 62 -72 C 40 -80 22 -78 8 -84 C -10 -76 -30 -74 -48 -72 C -64 -66 -74 -48 -82 -18 Z"
            fill={theme.hair.black}
          />
          <path d="M -40 -110 q 18 -10 40 -6 M 10 -118 q 22 -2 40 12" stroke={theme.hair.blackHi} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M -6 -84 l -10 14 M 14 -84 l 6 12 M -30 -76 l -8 12" stroke={theme.hair.black} strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case 'rahimOld':
      // thinning grey hair, higher hairline
      return (
        <g>
          <path
            d="M -84 -4 C -94 -60 -72 -112 -24 -122 C 12 -128 56 -120 76 -96 C 92 -74 90 -40 84 -4 C 80 -30 76 -54 68 -64 C 56 -66 48 -82 40 -96 C 20 -102 -10 -102 -30 -96 C -48 -84 -60 -70 -70 -60 C -78 -46 -82 -26 -84 -4 Z"
            fill={theme.hair.grey}
          />
          <path d="M -50 -100 q 30 -16 70 -4" stroke={theme.hair.greyHi} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M -60 -62 q -8 -20 4 -34 M 62 -66 q 10 -18 0 -32" stroke={theme.hair.greyDark} strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'hasanKid':
      // messy fringe falling on the forehead
      return (
        <g fill={theme.hair.black}>
          <path d="M -90 0 C -100 -70 -70 -126 -6 -130 C 60 -132 100 -96 94 -6 C 88 -34 82 -52 70 -60 C 66 -44 56 -40 48 -46 C 46 -36 30 -32 22 -46 C 16 -30 0 -28 -6 -48 C -14 -30 -32 -32 -36 -48 C -44 -34 -60 -36 -62 -54 C -74 -46 -84 -26 -90 0 Z" />
          <path d="M 2 -128 q 10 -16 26 -12" stroke={theme.hair.black} strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M -40 -108 q 26 -12 56 -6" stroke={theme.hair.blackHi} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'mitu':
      return (
        <g>
          <path
            d="M -92 -2 C -100 -76 -64 -124 0 -126 C 64 -124 100 -76 92 -2 C 86 -30 78 -52 64 -62 C 50 -50 34 -48 26 -60 C 16 -46 -4 -46 -12 -60 C -22 -46 -40 -48 -50 -60 C -68 -54 -84 -32 -92 -2 Z"
            fill={theme.hair.black}
          />
          <path d="M -36 -110 q 30 -14 66 -4" stroke={theme.hair.blackHi} strokeWidth={6} fill="none" strokeLinecap="round" />
          {/* red hair ties */}
          <circle cx={-96} cy={-6} r={11} fill="#c93a3a" stroke={ink} strokeWidth={2} />
          <circle cx={96} cy={-6} r={11} fill="#c93a3a" stroke={ink} strokeWidth={2} />
        </g>
      );
    case 'hasanAdult':
      return (
        <g fill={theme.hair.black}>
          <path d="M -84 -10 C -96 -74 -64 -128 0 -132 C 62 -134 100 -92 88 -10 C 84 -40 78 -58 66 -66 C 52 -60 40 -66 34 -78 C 22 -64 2 -64 -6 -80 C -18 -66 -36 -66 -44 -78 C -60 -70 -76 -46 -84 -10 Z" />
          <path d="M -42 -112 q 30 -16 66 -6" stroke={theme.hair.blackHi} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M -6 -80 q -8 18 -18 26 M 34 -78 q 2 16 -6 26" stroke={theme.hair.black} strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'amena':
    case 'amenaOld': {
      const c = s.hair === 'amenaOld' ? theme.hair.grey : theme.hair.black;
      const hi = s.hair === 'amenaOld' ? theme.hair.greyHi : theme.hair.blackHi;
      // center-parted hair, smoothly combed back (mostly hidden by the sari hood)
      return (
        <g>
          <path d="M 0 -112 C -40 -110 -70 -88 -82 -40 C -80 -10 -84 6 -86 16 C -74 -20 -60 -60 -2 -96 Z" fill={c} />
          <path d="M 0 -112 C 40 -110 70 -88 82 -40 C 80 -10 84 6 86 16 C 74 -20 60 -60 2 -96 Z" fill={c} />
          <path d="M -10 -100 q -36 10 -60 44 M 12 -100 q 36 10 60 44" stroke={hi} strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      );
    }
    case 'topi':
      // short hair under a white prayer cap
      return (
        <g>
          <path d="M -84 -10 C -90 -50 -80 -78 -70 -86 L 70 -86 C 80 -78 90 -50 84 -10 C 80 -40 74 -60 60 -66 L -60 -66 C -74 -60 -80 -40 -84 -10 Z" fill={theme.hair.black} />
          <path d="M -78 -78 C -76 -126 -40 -140 0 -140 C 40 -140 76 -126 78 -78 Q 0 -66 -78 -78 Z" fill="#f4f1e8" stroke={ink} strokeWidth={3.5} />
          <path d="M -60 -100 q 60 -14 120 0 M -66 -88 q 66 -12 132 0" stroke="#d8d2c2" strokeWidth={2.5} fill="none" />
        </g>
      );
    case 'neat':
      // neat side-parted hair (doctor)
      return (
        <g>
          <path d="M -84 -8 C -96 -76 -60 -128 0 -130 C 62 -130 96 -86 86 -8 C 82 -46 74 -70 56 -78 C 30 -86 0 -84 -24 -88 L -40 -96 C -62 -80 -78 -50 -84 -8 Z" fill={theme.hair.black} />
          <path d="M -40 -96 C -20 -110 20 -116 50 -104" stroke={theme.hair.blackHi} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'balding':
      return (
        <g>
          <path d="M -86 10 C -92 -30 -84 -60 -66 -76 C -72 -50 -76 -20 -80 14 Z" fill={theme.hair.greyDark} />
          <path d="M 86 10 C 92 -30 84 -60 66 -76 C 72 -50 76 -20 80 14 Z" fill={theme.hair.greyDark} />
          <path d="M -30 -104 q 30 -10 60 0" stroke={s.skin.light} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
        </g>
      );
    case 'boyB':
      return (
        <g fill={theme.hair.black}>
          <path d="M -88 -10 C -98 -80 -60 -128 0 -128 C 60 -128 98 -80 88 -10 C 84 -44 76 -64 60 -72 Q 0 -60 -60 -72 C -76 -64 -84 -44 -88 -10 Z" />
          <path d="M -50 -104 q 40 -16 90 -2" stroke={theme.hair.blackHi} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'toddler':
      return (
        <g fill={theme.hair.black}>
          <path d="M -80 -30 C -84 -92 -40 -124 6 -122 C 56 -120 88 -86 80 -30 C 70 -58 40 -76 0 -74 C -40 -76 -70 -60 -80 -30 Z" />
          <path d="M 0 -120 q 8 -22 26 -18" stroke={theme.hair.black} strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
      );
  }
};

// ---------------------------------------------------------------- beard
const BeardLayer: React.FC<{s: HeadSpec; id: string; mouthDrop: number}> = ({s, id, mouthDrop}) => {
  if (s.beard === 'none') return null;
  const jw = s.jawW;
  const cy = s.chinY;
  if (s.beard === 'blackBeard') {
    return (
      <g>
        <path
          d={`M ${-s.cheekW + 4} 10 C ${-s.cheekW + 2} 70 ${-jw * 0.8} 104 -18 ${cy + 22} Q 0 ${cy + 32} 18 ${cy + 22} C ${jw * 0.8} 104 ${s.cheekW - 2} 70 ${s.cheekW - 4} 10 C ${s.cheekW - 14} 56 40 70 22 ${66 + mouthDrop} L -22 ${66 + mouthDrop} C -40 70 ${-s.cheekW + 14} 56 ${-s.cheekW + 4} 10 Z`}
          fill="#2a1f19"
          stroke={theme.ink}
          strokeWidth={2.5}
        />
        <path d="M -32 57 C -24 46 -8 46 0 50 C 8 46 24 46 32 57 C 22 54 10 55 0 56 C -10 55 -22 54 -32 57 Z" fill="#2a1f19" />
      </g>
    );
  }
  if (s.beard === 'moustache') {
    return <path d="M -30 56 C -22 46 -8 46 0 50 C 8 46 22 46 30 56 C 20 53 10 54 0 55 C -10 54 -20 53 -30 56 Z" fill={s.hair === 'balding' ? theme.hair.greyDark : theme.hair.black} />;
  }
  if (s.beard === 'rahimOld') {
    return (
      <g>
        <path
          d={`M ${-s.cheekW + 4} 14 C ${-s.cheekW + 2} 70 ${-jw * 0.8} 100 -20 ${cy + 16} Q 0 ${cy + 26} 20 ${cy + 16} C ${jw * 0.8} 100 ${s.cheekW - 2} 70 ${s.cheekW - 4} 14 C ${s.cheekW - 14} 56 40 70 22 ${66 + mouthDrop} L -22 ${66 + mouthDrop} C -40 70 ${-s.cheekW + 14} 56 ${-s.cheekW + 4} 14 Z`}
          fill={theme.hair.greyHi}
          stroke={theme.hair.greyDark}
          strokeWidth={2.5}
        />
        <path d={`M -40 ${cy - 6} l 4 14 M -16 ${cy + 4} l 2 14 M 10 ${cy + 4} l -2 14 M 34 ${cy - 6} l -4 14`} stroke={theme.hair.greyDark} strokeWidth={2.5} strokeLinecap="round" />
        {/* moustache */}
        <path d="M -32 57 C -24 46 -8 46 0 50 C 8 46 24 46 32 57 C 22 54 10 55 0 56 C -10 55 -22 54 -32 57 Z" fill={theme.hair.grey} stroke={theme.hair.greyDark} strokeWidth={2} />
      </g>
    );
  }
  const dots: React.ReactNode[] = [];
  const dense = s.beard === 'rahim' ? 1 : 0.55;
  // stubble: deterministic dot field over jaw & chin
  for (let i = 0; i < 170 * dense; i++) {
    const a = (i * 137.508 * Math.PI) / 180;
    const r = Math.sqrt(i / (170 * dense));
    const x = Math.cos(a) * r * (s.jawW + 8);
    const y = 70 + Math.sin(a) * r * 38;
    if (y < 52 && Math.abs(x) < 30) continue; // keep the mouth clear
    dots.push(<circle key={i} cx={x} cy={y} r={1.25} />);
  }
  return (
    <g>
      <g clipPath={`url(#${id}-face)`} fill={s.beard === 'rahim' ? 'rgba(40,28,20,0.5)' : 'rgba(40,28,20,0.2)'}>
        <path
          d={`M ${-s.cheekW} 30 C ${-s.cheekW} 80 -30 ${s.chinY + 10} 0 ${s.chinY + 10} C 30 ${s.chinY + 10} ${s.cheekW} 80 ${s.cheekW} 30 C 40 56 -40 56 ${-s.cheekW} 30 Z`}
          fill={s.beard === 'rahim' ? 'rgba(60,40,30,0.22)' : 'rgba(60,40,30,0.12)'}
        />
        {dots}
      </g>
      {s.beard === 'rahim' && (
        <path d="M -30 56 C -22 46 -8 46 0 50 C 8 46 22 46 30 56 C 20 53 10 54 0 55 C -10 54 -20 53 -30 56 Z" fill={theme.hair.black} />
      )}
    </g>
  );
};

// ---------------------------------------------------------------- head
export const Head: React.FC<Props> = ({id, spec: s, expr: e, blink, talk, turn = 0, time = 0, swollen = 0}) => {
  const sr = e.sorrow;
  const tx = turn * 13;
  const face = facePath(s.cheekW, s.jawW, s.chinY);
  const open = e.eyeOpen * (1 - blink);
  const mouthOpen = Math.min(1, e.mouthOpen + talk * 0.55);
  const mw = s.mouthW * (1 + e.smile * 0.12 + e.sorrow * 0.35);
  const my = 67 + (s.age === 0 ? -2 : 0);
  // mouth geometry
  const cornerY = my - e.smile * 7;
  const midCtl = my + e.smile * 11;
  const upCtl = my + e.smile * 5 - mouthOpen * 10;
  const loCtl = my + e.smile * 12 + mouthOpen * 62;
  const mouthClosed = mouthOpen < 0.06;

  const browColor = s.hair === 'rahimOld' || s.hair === 'amenaOld' ? theme.hair.greyDark : theme.hair.black;
  const browW = s.female || s.age === 0 ? 6 : 8.5;

  const Brow = ({side}: {side: 1 | -1}) => {
    const x0 = side * (s.eyeSpacing - s.eyeW * 0.45 - sr * 5);
    const x1 = side * (s.eyeSpacing + s.eyeW * 0.55);
    const y0 = s.eyeY - s.eyeH * 1.75 + e.browIn - (1 - Math.min(1, open)) * 0;
    const y1 = s.eyeY - s.eyeH * 1.6 + e.browOut;
    const mx = (x0 + x1) / 2;
    const myb = Math.min(y0, y1) - 6 - (e.browIn < -5 ? 2 : 0);
    return (
      <path
        d={`M ${x0} ${y0} Q ${mx} ${myb} ${x1} ${y1}`}
        stroke={browColor}
        strokeWidth={browW}
        strokeLinecap="round"
        fill="none"
      />
    );
  };

  const tearsVisible = e.tears > 0.5;

  return (
    <g>
      <defs>
        <clipPath id={`${id}-face`}>
          <path d={face} />
        </clipPath>
      </defs>
      {/* sari hood back */}
      {s.hood && (
        <path
          d="M 0 -150 C 96 -150 132 -80 128 10 C 126 80 130 140 128 172 Q 126 206 110 214 C 96 170 70 122 44 98 L -44 98 C -70 122 -96 170 -110 214 Q -126 206 -128 172 C -130 140 -126 80 -128 10 C -132 -80 -96 -150 0 -150 Z"
          fill={s.hood.shade}
        />
      )}
      <HairBack s={s} />
      {/* ears */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <ellipse cx={sd * (s.cheekW - 2)} cy={8} rx={13} ry={21} fill={s.skin.base} stroke={theme.ink} strokeWidth={3} />
          <path d={`M ${sd * (s.cheekW + 2)} 0 q ${sd * 5} 8 0 18`} stroke={s.skin.shade} strokeWidth={3} fill="none" />
          {s.earrings && <circle cx={sd * (s.cheekW - 1)} cy={30} r={6} fill={theme.cloth.sariGold} stroke="#8a6420" strokeWidth={2} />}
        </g>
      ))}
      {/* face */}
      <path d={face} fill={s.skin.base} stroke={theme.ink} strokeWidth={3.5} />
      <g clipPath={`url(#${id}-face)`}>
        {/* cel shade on the character's right side + under the hairline */}
        <path d={`M ${-s.cheekW - 10} -120 C ${-s.cheekW + 26} -40 ${-s.cheekW + 30} 50 ${-s.jawW * 0.2} ${s.chinY + 20} L ${-s.cheekW - 20} ${s.chinY + 20} Z`} fill={s.skin.shade} opacity={0.2} />
        <ellipse cx={18} cy={-40} rx={40} ry={26} fill={s.skin.light} opacity={0.35} />
      </g>
      {/* cheeks */}
      {(s.female || s.age === 0) && (
        <>
          <ellipse cx={-s.eyeSpacing - 4} cy={s.eyeY + 38} rx={18} ry={10} fill="#d9705f" opacity={0.22} />
          <ellipse cx={s.eyeSpacing + 4} cy={s.eyeY + 38} rx={18} ry={10} fill="#d9705f" opacity={0.22} />
        </>
      )}
      {sr > 0.05 && (
        <g opacity={sr}>
          <ellipse cx={-s.eyeSpacing - 2} cy={s.eyeY + 36} rx={22} ry={12} fill="#d4574a" opacity={0.28} />
          <ellipse cx={s.eyeSpacing + 2} cy={s.eyeY + 36} rx={22} ry={12} fill="#d4574a" opacity={0.28} />
        </g>
      )}
      {swollen > 0 && (
        <g opacity={swollen}>
          {/* a swollen, reddened cheek (character's left = viewer's right) */}
          <path d={`M ${s.cheekW - 2} -6 C ${s.cheekW + 10} 20 ${s.cheekW + 6} 56 ${s.cheekW - 14} 72`} fill="none" stroke={theme.ink} strokeWidth={3.5} strokeLinecap="round" />
          <ellipse cx={s.eyeSpacing + 10} cy={s.eyeY + 40} rx={26} ry={19} fill="#b9524a" opacity={0.45} />
          <ellipse cx={s.eyeSpacing + 14} cy={s.eyeY + 36} rx={13} ry={9} fill="#8a3f52" opacity={0.3} />
        </g>
      )}
      {/* age lines */}
      {s.age >= 2 && (
        <g stroke={s.skin.shade} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.9}>
          <path d="M -36 -66 q 36 -8 72 0" />
          <path d="M -30 -54 q 30 -6 60 0" />
          <path d={`M -22 ${36} q -12 18 -6 34`} />
          <path d={`M 22 ${36} q 12 18 6 34`} />
          <path d={`M ${-s.eyeSpacing - s.eyeW * 0.65} ${s.eyeY - 2} l -9 -5 M ${-s.eyeSpacing - s.eyeW * 0.65} ${s.eyeY + 5} l -10 3`} />
          <path d={`M ${s.eyeSpacing + s.eyeW * 0.65} ${s.eyeY - 2} l 9 -5 M ${s.eyeSpacing + s.eyeW * 0.65} ${s.eyeY + 5} l 10 3`} />
        </g>
      )}
      {(s.age === 1 && !s.female) && (
        <g stroke={s.skin.shade} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.6}>
          <path d={`M -22 ${38} q -8 12 -4 22`} />
          <path d={`M 22 ${38} q 8 12 4 22`} />
        </g>
      )}
      <g transform={`translate(${tx} 0)`}>
      <BeardLayer s={s} id={id} mouthDrop={mouthOpen * 18} />
      {/* eyes */}
      {([-1, 1] as const).map((sd) => (
        <Eye
          key={sd}
          id={`${id}-eye${sd}`}
          cx={sd * s.eyeSpacing}
          cy={s.eyeY}
          w={s.eyeW}
          h={s.eyeH}
          side={sd}
          open={open}
          squint={e.squint}
          gazeX={e.gazeX}
          gazeY={e.gazeY}
          pupil={e.pupil}
          iris={s.iris}
          tears={e.tears}
          skinShade={s.skin.shade}
          lashes={s.female}
          age={s.age}
          sorrow={sr}
        />
      ))}
      <Brow side={-1} />
      <Brow side={1} />
      {s.glasses && (
        <g fill="rgba(220,235,240,0.18)" stroke="#3a3330" strokeWidth={3.5}>
          <rect x={-s.eyeSpacing - s.eyeW * 0.72} y={s.eyeY - s.eyeH * 1.15} width={s.eyeW * 1.44} height={s.eyeH * 2.2} rx={10} />
          <rect x={s.eyeSpacing - s.eyeW * 0.72} y={s.eyeY - s.eyeH * 1.15} width={s.eyeW * 1.44} height={s.eyeH * 2.2} rx={10} />
          <path d={`M ${-s.eyeSpacing + s.eyeW * 0.72} ${s.eyeY - 4} q ${s.eyeSpacing - s.eyeW * 0.72} -6 ${(s.eyeSpacing - s.eyeW * 0.72) * 2} 0`} fill="none" />
        </g>
      )}
      {/* nose */}
      <path d={`M -3 ${s.eyeY + 14} C -2 ${s.eyeY + 26} -12 ${s.eyeY + 34} -9 ${s.eyeY + 40} C -4 ${s.eyeY + 45} 6 ${s.eyeY + 45} 12 ${s.eyeY + 40}`} fill="none" stroke={s.skin.shade} strokeWidth={3.4} strokeLinecap="round" />
      <ellipse cx={1} cy={s.eyeY + 35} rx={9} ry={5} fill={s.skin.light} opacity={0.4} />
      {sr > 0.05 && <ellipse cx={1} cy={s.eyeY + 38} rx={11} ry={7} fill="#cf5a4c" opacity={0.35 * sr} />}
      {/* mouth (trembles when crying) */}
      <g transform={`translate(0 ${Math.sin(time * 37) * 1.3 * sr}) scale(${1 + Math.sin(time * 23) * 0.04 * sr} 1)`}>
      {mouthClosed ? (
        <>
          <path d={`M ${-mw / 2} ${cornerY} Q 0 ${midCtl} ${mw / 2} ${cornerY}`} fill="none" stroke={theme.ink} strokeWidth={3.6} strokeLinecap="round" />
          <path d={`M ${-mw * 0.22} ${my + 13 + e.smile * 4} Q 0 ${my + 17 + e.smile * 4} ${mw * 0.22} ${my + 13 + e.smile * 4}`} fill="none" stroke={s.skin.lip} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
        </>
      ) : (
        <g>
          <defs>
            <clipPath id={`${id}-mouth`}>
              <path d={`M ${-mw / 2} ${cornerY} Q 0 ${upCtl} ${mw / 2} ${cornerY} C ${mw * 0.32} ${cornerY + (loCtl - cornerY) * 0.8} ${-mw * 0.32} ${cornerY + (loCtl - cornerY) * 0.8} ${-mw / 2} ${cornerY} Z`} />
            </clipPath>
          </defs>
          <path d={`M ${-mw / 2} ${cornerY} Q 0 ${upCtl} ${mw / 2} ${cornerY} C ${mw * 0.32} ${cornerY + (loCtl - cornerY) * 0.8} ${-mw * 0.32} ${cornerY + (loCtl - cornerY) * 0.8} ${-mw / 2} ${cornerY} Z`} fill="#4a1a17" />
          <g clipPath={`url(#${id}-mouth)`}>
            <ellipse cx={0} cy={(cornerY + loCtl) / 2 + 10 + mouthOpen * 6} rx={mw * 0.32} ry={10 + mouthOpen * 6} fill="#c25a5a" />
            {e.teeth > 0.2 && <rect x={-mw / 2} y={(cornerY + upCtl) / 2 - 3} width={mw} height={8 + mouthOpen * 4} fill="#f4efe6" />}
            {e.teeth > 0.6 && mouthOpen > 0.5 && <rect x={-mw / 2} y={cornerY + (loCtl - cornerY) * 0.55 - 7} width={mw} height={20} fill="#f4efe6" />}
          </g>
          <path d={`M ${-mw / 2} ${cornerY} Q 0 ${upCtl} ${mw / 2} ${cornerY} C ${mw * 0.32} ${cornerY + (loCtl - cornerY) * 0.8} ${-mw * 0.32} ${cornerY + (loCtl - cornerY) * 0.8} ${-mw / 2} ${cornerY} Z`} fill="none" stroke={theme.ink} strokeWidth={3.4} strokeLinejoin="round" />
        </g>
      )}
      </g>
      {/* tears rolling down */}
      {tearsVisible &&
        ([-1, 1] as const).map((sd) => {
          const x0 = sd * (s.eyeSpacing + s.eyeW * 0.12);
          const y0 = s.eyeY + s.eyeH * 0.7;
          const pts = [
            [x0, y0],
            [x0 - sd * 3, s.eyeY + 34],
            [x0 + sd * 4, s.eyeY + 52],
            [x0 - sd * 2, s.eyeY + 74],
          ];
          const bez = (u: number) => {
            const v = 1 - u;
            const k = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u];
            return [0, 1].map((i) => k.reduce((acc, kk, j) => acc + kk * pts[j][i], 0));
          };
          const wet = Math.min(1, (e.tears - 0.5) * 2);
          const prog = (time * 0.42 + (sd > 0 ? 0.55 : 0)) % 1;
          const [dx, dy] = bez(prog);
          const dropOpacity = prog < 0.85 ? 1 : (1 - prog) / 0.15;
          return (
            <g key={sd} opacity={wet}>
              {/* wet trail on the cheek */}
              <path
                d={`M ${pts[0][0]} ${pts[0][1]} C ${pts[1][0]} ${pts[1][1]} ${pts[2][0]} ${pts[2][1]} ${pts[3][0]} ${pts[3][1]}`}
                stroke="rgba(170,215,240,0.55)"
                strokeWidth={4}
                fill="none"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={`${Math.max(0.05, prog)} 1`}
              />
              {/* the drop itself */}
              <g transform={`translate(${dx} ${dy})`} opacity={dropOpacity}>
                <path d="M 0 -9 Q 6 2 0 6 Q -6 2 0 -9 Z" fill="rgba(200,232,250,0.95)" stroke="rgba(80,140,180,0.7)" strokeWidth={1.3} />
                <circle cx={-1.5} cy={0} r={1.4} fill="#fff" />
              </g>
            </g>
          );
        })}
      </g>
      <HairFront s={s} />
      {/* sari hood front: frames the face, with a border along the edge */}
      {s.hood && (
        <g>
          <path
            d="M 0 -150 C 96 -150 132 -80 128 10 C 126 80 130 140 128 172 Q 126 206 110 214 C 100 150 90 70 94 10 C 96 -60 64 -112 0 -114 C -64 -112 -96 -60 -94 10 C -90 70 -100 150 -110 214 Q -126 206 -128 172 C -130 140 -126 80 -128 10 C -132 -80 -96 -150 0 -150 Z"
            fill={s.hood.color}
            stroke={theme.ink}
            strokeWidth={3.5}
          />
          <path
            d="M 0 -116 C -64 -112 -96 -60 -94 10 C -90 70 -100 150 -110 214"
            fill="none"
            stroke={s.hood.border}
            strokeWidth={12}
          />
          <path d="M 0 -116 C -64 -112 -96 -60 -94 10 C -90 70 -100 150 -110 214" fill="none" stroke={s.hood.borderAccent} strokeWidth={2.5} strokeDasharray="6 7" transform="translate(-6 0)" />
          <path d="M -60 -128 q 60 -24 120 0 M 104 -60 q 14 50 10 110" stroke={s.hood.shade} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
        </g>
      )}
    </g>
  );
};
