import React from 'react';
import {theme} from '../theme';

const ink = theme.ink;

/** Sky for any outdoor scene. mode changes colours; sun position follows. */
export const Sky: React.FC<{mode: 'day' | 'evening' | 'sunset' | 'night'; w?: number}> = ({mode, w = 2600}) => {
  const grad = {
    day: ['#a9d4ea', '#e9f1df'],
    evening: ['#7f8fb8', '#f0c29a'],
    sunset: ['#e88a5a', '#f7d28c'],
    night: ['#0f1a33', '#2b3a5c'],
  }[mode];
  const id = `sky-${mode}`;
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={grad[0]} />
          <stop offset="1" stopColor={grad[1]} />
        </linearGradient>
      </defs>
      <rect x={-400} y={-300} width={w + 800} height={1100} fill={`url(#${id})`} />
      {mode === 'sunset' && (
        <>
          <circle cx={1500} cy={520} r={70} fill="#ffcf7a" opacity={0.95} />
          <circle cx={1500} cy={520} r={130} fill="#ffcf7a" opacity={0.25} />
        </>
      )}
      {mode === 'day' && (
        <g fill="#fff" opacity={0.85}>
          <ellipse cx={300} cy={120} rx={110} ry={30} />
          <ellipse cx={380} cy={100} rx={70} ry={34} />
          <ellipse cx={1400} cy={80} rx={130} ry={28} />
          <ellipse cx={1470} cy={62} rx={70} ry={30} />
        </g>
      )}
      {mode === 'night' && (
        <g fill="#fff">
          {Array.from({length: 40}).map((_, i) => (
            <circle key={i} cx={(i * 397) % (w + 400) - 200} cy={(i * 131) % 380 + 20} r={(i % 3) + 1} opacity={0.4 + (i % 5) * 0.1} />
          ))}
          <circle cx={1700} cy={140} r={36} fill="#f4ecd0" />
        </g>
      )}
    </g>
  );
};

/** Distant tree line with palms and banana plants. */
export const TreeLine: React.FC<{y?: number; w?: number; tone?: number}> = ({y = 560, w = 2600, tone = 1}) => {
  const dark = `rgba(${Math.round(70 * tone)},${Math.round(110 * tone)},${Math.round(70 * tone)},1)`;
  const mid = `rgba(${Math.round(95 * tone)},${Math.round(140 * tone)},${Math.round(85 * tone)},1)`;
  return (
    <g>
      <path d={`M -400 ${y} ${Array.from({length: 22}).map((_, i) => `Q ${-400 + i * 150 + 75} ${y - 70 - (i % 3) * 30} ${-400 + (i + 1) * 150} ${y}`).join(' ')} L ${w + 400} ${y + 60} L -400 ${y + 60} Z`} fill={dark} />
      {[80, 640, 1180, 1860, 2300].map((x, i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d={`M 0 0 Q 8 -120 -6 -230`} stroke="#6b5a44" strokeWidth={10} fill="none" />
          {[-60, -25, 15, 50, 90, 140].map((a, k) => (
            <path key={k} d={`M -6 -230 q ${Math.cos((a * Math.PI) / 180) * 60} ${-30 + Math.sin((a * Math.PI) / 180) * 30} ${Math.cos((a * Math.PI) / 180) * 120} ${20 + k * 6}`} stroke={mid} strokeWidth={14} fill="none" strokeLinecap="round" />
          ))}
        </g>
      ))}
    </g>
  );
};

const BananaPlant: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -10 0 L -6 -180 L 6 -180 L 10 0 Z" fill="#7d8f4a" stroke={ink} strokeWidth={3} />
    {[
      [-1, -170, -150],
      [1, -175, -140],
      [-1, -130, -110],
      [1, -125, -100],
    ].map(([sd, yy, len], i) => (
      <path key={i} d={`M 0 ${yy} q ${sd * (len as number) * 0.6} -60 ${sd * (len as number)} 10 q ${-sd * (len as number) * 0.5} 10 ${-sd * (len as number)} -10 Z`} fill={i % 2 ? '#6f9a45' : '#80ad52'} stroke={ink} strokeWidth={3} />
    ))}
  </g>
);

/** Guava tree in the yard. growth 0 = young sapling, 1 = big old tree. */
export const GuavaTree: React.FC<{x: number; y: number; growth: number; t?: number}> = ({x, y, growth, t = 0}) => {
  const s = 0.45 + growth * 0.75;
  const sway = Math.sin(t * 0.8) * 1.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -22 0 C -18 -120 -26 -200 -10 -300 L 12 -300 C 20 -200 16 -110 24 0 Z" fill="#8a6a4a" stroke={ink} strokeWidth={4} />
      <path d="M -6 -230 C -50 -270 -90 -280 -120 -310 M 6 -250 C 50 -290 80 -300 110 -330" stroke="#8a6a4a" strokeWidth={16} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${sway} 0 -300)`}>
        {[
          [-120, -360, 110],
          [0, -420, 130],
          [120, -370, 110],
          [-60, -300, 100],
          [70, -300, 100],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? '#5f8f45' : '#6fa152'} stroke={ink} strokeWidth={4} />
        ))}
        {[
          [-140, -330],
          [-40, -390],
          [60, -340],
          [140, -400],
          [10, -290],
          [-90, -420],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={13} fill="#b5c95a" stroke={ink} strokeWidth={2.5} />
            <circle cx={(cx as number) - 4} cy={(cy as number) - 4} r={3} fill="#e4ef9c" />
          </g>
        ))}
        {[
          [-160, -400],
          [-20, -470],
          [100, -440],
          [40, -360],
        ].map(([cx, cy], i) => (
          <path key={i} d={`M ${cx} ${cy} q 20 -12 34 4`} stroke="#4f7a3a" strokeWidth={4} fill="none" strokeLinecap="round" />
        ))}
      </g>
    </g>
  );
};

/** The family's tin-roofed house with a small veranda. paint 0 = old grey tin, 1 = repainted green. */
export const TinHouse: React.FC<{x: number; y: number; paint: number; lamp?: boolean; doorOpen?: boolean}> = ({x, y, paint, lamp = false, doorOpen = true}) => {
  const wall = paint < 0.5 ? '#9aa3a6' : '#5f9a8a';
  const wallDark = paint < 0.5 ? '#7c8588' : '#4a7d70';
  const roof = paint < 0.5 ? '#8c7d6e' : '#a5473e';
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* plinth */}
      <rect x={-20} y={-40} width={940} height={50} fill="#b99a74" stroke={ink} strokeWidth={4} />
      <rect x={-20} y={-40} width={940} height={10} fill="#a68661" />
      {/* walls: corrugated tin */}
      <rect x={20} y={-460} width={860} height={420} fill={wall} stroke={ink} strokeWidth={4} />
      {Array.from({length: 43}).map((_, i) => (
        <line key={i} x1={30 + i * 20} y1={-458} x2={30 + i * 20} y2={-42} stroke={wallDark} strokeWidth={3} opacity={0.7} />
      ))}
      {paint < 0.5 &&
        [
          [120, -120, 60],
          [640, -300, 40],
          [760, -90, 50],
        ].map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.7} fill="#9a6a45" opacity={0.35} />)}
      {/* door */}
      <rect x={380} y={-330} width={150} height={290} fill={lamp ? '#ffcf7a' : '#3a2a20'} stroke={ink} strokeWidth={5} />
      {doorOpen ? (
        <path d="M 380 -330 L 330 -350 L 330 -20 L 380 -40 Z" fill="#7a5638" stroke={ink} strokeWidth={4} />
      ) : (
        <rect x={380} y={-330} width={150} height={290} fill="#7a5638" stroke={ink} strokeWidth={4} />
      )}
      {/* window with wooden bars */}
      <rect x={640} y={-320} width={150} height={130} fill={lamp ? '#ffd88a' : '#2e2420'} stroke={ink} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={670 + i * 30} y1={-320} x2={670 + i * 30} y2={-190} stroke="#6b4d33" strokeWidth={6} />
      ))}
      <rect x={110} y={-320} width={150} height={130} fill={lamp ? '#ffd88a' : '#2e2420'} stroke={ink} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={140 + i * 30} y1={-320} x2={140 + i * 30} y2={-190} stroke="#6b4d33" strokeWidth={6} />
      ))}
      {/* roof: corrugated tin, sloping toward the viewer, over the veranda */}
      <path d="M -60 -380 L 80 -560 L 820 -560 L 960 -380 Z" fill={roof} stroke={ink} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({length: 26}).map((_, i) => (
        <line key={i} x1={-40 + i * 38} y1={-382} x2={92 + i * 28.5} y2={-556} stroke="rgba(0,0,0,0.22)" strokeWidth={3} />
      ))}
      <path d="M -60 -380 L 960 -380" stroke={ink} strokeWidth={8} />
      {/* veranda bamboo posts */}
      {[-30, 300, 610, 900].map((px, i) => (
        <rect key={i} x={px} y={-380} width={18} height={345} fill="#b08a55" stroke={ink} strokeWidth={3} />
      ))}
    </g>
  );
};

/** Separate thatched kitchen shed with a clay stove (chula). fire 0..1 */
export const KitchenShed: React.FC<{x: number; y: number; fire: number; t: number}> = ({x, y, fire, t}) => {
  const fl = fire > 0 ? 0.85 + Math.sin(t * 17) * 0.08 + Math.sin(t * 9.3) * 0.07 : 0;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* back wall (mud) */}
      <rect x={0} y={-330} width={460} height={330} fill="#a8805a" stroke={ink} strokeWidth={4} />
      <rect x={0} y={-330} width={460} height={330} fill="#3a2a20" opacity={0.35} />
      {/* shelf with pots */}
      <rect x={40} y={-230} width={170} height={10} fill="#6e4d32" />
      <ellipse cx={80} cy={-245} rx={26} ry={20} fill="#b0643c" stroke={ink} strokeWidth={3} />
      <ellipse cx={150} cy={-248} rx={30} ry={24} fill="#8a5a3c" stroke={ink} strokeWidth={3} />
      {/* clay stove */}
      <path d="M 250 -20 L 260 -110 Q 330 -130 400 -110 L 410 -20 Z" fill="#b97a50" stroke={ink} strokeWidth={4} />
      <path d="M 300 -30 Q 330 -80 360 -30 Z" fill="#2a1a12" />
      {fire > 0 && (
        <g opacity={fire}>
          <path d={`M 308 -32 Q 318 ${-70 * fl} 330 ${-50 * fl} Q 342 ${-82 * fl} 352 -32 Z`} fill="#ffb347" />
          <path d={`M 318 -32 Q 326 ${-55 * fl} 334 -40 Q 340 ${-60 * fl} 346 -32 Z`} fill="#fff1a8" />
        </g>
      )}
      {/* cooking pot on the stove */}
      <path d="M 280 -112 Q 280 -170 330 -172 Q 380 -170 380 -112 Z" fill="#9aa0a4" stroke={ink} strokeWidth={4} />
      <ellipse cx={330} cy={-170} rx={36} ry={8} fill="#c4c9cc" stroke={ink} strokeWidth={3} />
      {fire > 0 && (
        <g opacity={0.5 * fire}>
          {[0, 1, 2].map((i) => {
            const k = ((t * 0.35 + i / 3) % 1);
            return <circle key={i} cx={330 + Math.sin(t + i) * 14} cy={-190 - k * 120} r={14 + k * 26} fill="#e8e4dc" opacity={1 - k} />;
          })}
        </g>
      )}
      {/* thatched roof */}
      <path d="M -40 -300 L 230 -420 L 500 -300 L 470 -280 L 230 -390 L -10 -280 Z" fill="#c9a45a" stroke={ink} strokeWidth={4} strokeLinejoin="round" />
      {Array.from({length: 14}).map((_, i) => (
        <line key={i} x1={-20 + i * 37} y1={-292} x2={230 + (i - 7) * 8} y2={-410} stroke="#9c7a38" strokeWidth={3} />
      ))}
      {/* posts */}
      <rect x={-6} y={-290} width={14} height={290} fill="#8a6a44" stroke={ink} strokeWidth={3} />
      <rect x={452} y={-290} width={14} height={290} fill="#8a6a44" stroke={ink} strokeWidth={3} />
    </g>
  );
};

/** The whole homestead: yard, kitchen shed, guava tree, house, banana plants. World x: -300..2300 */
export const Homestead: React.FC<{t: number; era: number; sky: 'day' | 'evening' | 'sunset' | 'night'; fire?: number; lamp?: boolean; garland?: boolean}> = ({t, era, sky, fire = 0, lamp = false, garland = false}) => (
  <g>
    <Sky mode={sky} />
    <TreeLine y={520} tone={sky === 'night' ? 0.45 : sky === 'evening' ? 0.75 : 1} />
    {/* yard ground */}
    <rect x={-400} y={560} width={3200} height={700} fill="#c9a874" />
    <path d="M -400 560 L 2800 560" stroke="#a88a5a" strokeWidth={6} />
    {[
      [120, 900, 160],
      [900, 980, 220],
      [1600, 860, 140],
      [2100, 960, 180],
    ].map(([cx, cy, r], i) => (
      <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.18} fill="#b8966a" opacity={0.6} />
    ))}
    {/* bamboo fence at the back */}
    {Array.from({length: 40}).map((_, i) => (
      <rect key={i} x={-380 + i * 80} y={470} width={10} height={100} fill="#b8975e" />
    ))}
    <rect x={-400} y={500} width={3200} height={8} fill="#a38550" />
    <BananaPlant x={2080} y={640} s={1.2} />
    <BananaPlant x={2260} y={660} s={1.0} />
    <BananaPlant x={-260} y={650} s={1.1} />
    <KitchenShed x={-170} y={700} fire={fire} t={t} />
    <GuavaTree x={560} y={760} growth={era} t={t} />
    <TinHouse x={930} y={780} paint={era} lamp={lamp} />
    {/* clothesline with a gamchha */}
    <path d="M 340 520 Q 470 560 600 520" stroke="#5a4a3a" strokeWidth={3} fill="none" opacity={0} />
    {garland && (
      <g>
        {/* wedding decorations: marigold garlands and paper flags along the veranda */}
        {Array.from({length: 22}).map((_, i) => (
          <circle key={i} cx={880 + i * 46} cy={404 + Math.sin(i * 0.9) * 14} r={12} fill={i % 2 ? '#f29e1f' : '#f4c430'} stroke={ink} strokeWidth={2} />
        ))}
        {Array.from({length: 16}).map((_, i) => (
          <path key={i} d={`M ${900 + i * 62} 430 l 22 0 l -11 30 Z`} fill={['#e23d3d', '#2f8fd8', '#f2c12e', '#3aa35a'][i % 4]} />
        ))}
      </g>
    )}
  </g>
);

/** A village dirt road between paddy fields (children coming home, fathers returning). World x: -300..2300 */
export const VillageRoad: React.FC<{sky: 'day' | 'evening' | 'sunset'}> = ({sky}) => (
  <g>
    <Sky mode={sky} />
    <TreeLine y={470} tone={sky === 'evening' ? 0.75 : 1} />
    <rect x={-400} y={480} width={3200} height={800} fill="#8fb35a" />
    {Array.from({length: 30}).map((_, i) => (
      <path key={i} d={`M ${-400 + i * 110} 500 q 30 -20 60 0`} stroke="#6f9a45" strokeWidth={5} fill="none" />
    ))}
    {/* paddy rows */}
    {Array.from({length: 8}).map((_, i) => (
      <line key={i} x1={-400} y1={520 + i * 22} x2={2800} y2={520 + i * 22} stroke="#7aa24c" strokeWidth={3} />
    ))}
    {/* the road */}
    <path d="M -400 760 C 400 700 1400 700 2800 760 L 2800 1300 L -400 1300 Z" fill="#c4a06a" />
    <path d="M -400 760 C 400 700 1400 700 2800 760" stroke="#a7834f" strokeWidth={6} fill="none" />
    {[
      [200, 900],
      [700, 1000],
      [1300, 880],
      [1900, 980],
    ].map(([cx, cy], i) => (
      <ellipse key={i} cx={cx} cy={cy} rx={90} ry={10} fill="#b08c58" />
    ))}
    {/* school building far away */}
    <g transform="translate(1700 470)">
      <rect x={0} y={-90} width={260} height={90} fill="#e9dcc0" stroke={ink} strokeWidth={3} />
      <path d="M -14 -90 L 130 -140 L 274 -90 Z" fill="#a5473e" stroke={ink} strokeWidth={3} />
      <rect x={110} y={-60} width={40} height={60} fill="#5a4636" />
      <rect x={60} y={-128} width={8} height={40} fill="#5a4636" />
      <rect x={68} y={-128} width={34} height={22} fill="#1f7a4a" />
      <circle cx={85} cy={-117} r={7} fill="#d8323c" />
    </g>
    <BananaPlant x={-150} y={720} s={1.1} />
    <GuavaTree x={150} y={720} growth={0.7} />
  </g>
);
