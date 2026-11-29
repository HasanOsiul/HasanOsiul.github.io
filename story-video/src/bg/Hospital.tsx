import React from 'react';
import {theme} from '../theme';

const ink = theme.ink;

/** Back layer of a small government-hospital ward: walls, window, door, IV stand. World size 1920×1080. */
export const HospitalBack: React.FC<{daylight?: number}> = ({daylight = 1}) => (
  <g>
    <defs>
      <linearGradient id="hosWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#dfe6dc" />
        <stop offset="1" stopColor="#c9d4c6" />
      </linearGradient>
      <linearGradient id="hosFloor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#b9b4a6" />
        <stop offset="1" stopColor="#9d978a" />
      </linearGradient>
      <linearGradient id="hosSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#bfe0ef" />
        <stop offset="1" stopColor="#f3e6c4" />
      </linearGradient>
      <linearGradient id="hosCorr" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f4f0e2" />
        <stop offset="1" stopColor="#d9d2bd" />
      </linearGradient>
      <radialGradient id="hosSun" cx="0.3" cy="0.3" r="0.8">
        <stop offset="0" stopColor="rgba(255,236,190,0.55)" />
        <stop offset="1" stopColor="rgba(255,236,190,0)" />
      </radialGradient>
    </defs>
    {/* wall: lower half green paint, upper half off-white, like old district hospitals */}
    <rect x={-400} y={-200} width={2720} height={980} fill="url(#hosWall)" />
    <rect x={-400} y={470} width={2720} height={310} fill="#8fb0a0" />
    <rect x={-400} y={462} width={2720} height={10} fill="#6f9383" />
    {/* stains / texture */}
    {[
      [140, 330, 60],
      [1180, 190, 90],
      [880, 560, 70],
      [1840, 400, 50],
    ].map(([x, y, r], i) => (
      <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#9aa592" opacity={0.12} />
    ))}
    {/* floor */}
    <rect x={-400} y={780} width={2720} height={500} fill="url(#hosFloor)" />
    {Array.from({length: 18}).map((_, i) => (
      <line key={i} x1={-400 + i * 170} y1={780} x2={-700 + i * 200} y2={1300} stroke="rgba(60,55,45,0.18)" strokeWidth={2} />
    ))}
    {[850, 950, 1080].map((y, i) => (
      <line key={i} x1={-400} y1={y} x2={2320} y2={y} stroke="rgba(60,55,45,0.15)" strokeWidth={2} />
    ))}
    <rect x={-400} y={772} width={2720} height={10} fill="#5f7f70" />

    {/* window */}
    <g>
      <rect x={210} y={120} width={400} height={300} fill="url(#hosSky)" />
      {/* distant trees and roofs outside */}
      <path d="M 210 330 Q 260 280 320 310 Q 380 260 450 300 Q 520 270 610 310 L 610 420 L 210 420 Z" fill="#7da36c" opacity={0.85 * daylight} />
      <rect x={430} y={330} width={90} height={50} fill="#b07c5a" opacity={0.8} />
      <path d="M 420 330 L 475 300 L 530 330 Z" fill="#8a5a3c" opacity={0.8} />
      {/* grill */}
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={210 + i * 100} y1={120} x2={210 + i * 100} y2={420} stroke="#5d6b66" strokeWidth={6} />
      ))}
      <line x1={210} y1={270} x2={610} y2={270} stroke="#5d6b66" strokeWidth={6} />
      <rect x={210} y={120} width={400} height={300} fill="none" stroke={ink} strokeWidth={10} />
      <rect x={196} y={414} width={428} height={18} fill="#c6cbbf" stroke={ink} strokeWidth={3} />
      {/* faded curtain */}
      <path d="M 180 100 Q 200 260 186 440 L 240 440 Q 260 280 240 100 Z" fill="#c9a96b" stroke={ink} strokeWidth={3} opacity={0.95} />
      <path d="M 200 120 q 10 150 0 300 M 222 120 q 10 150 0 300" stroke="rgba(90,60,20,0.3)" strokeWidth={3} fill="none" />
      <rect x={170} y={92} width={470} height={12} rx={6} fill="#7a6a58" />
    </g>
    {/* light shaft from window */}
    <path d="M 210 120 L 610 120 L 1100 780 L 520 780 Z" fill="url(#hosSun)" opacity={0.7 * daylight} />

    {/* ceiling fan rod hint + tube light */}
    <rect x={820} y={40} width={300} height={16} rx={8} fill="#f8f6ee" stroke={ink} strokeWidth={3} />
    <rect x={800} y={36} width={340} height={8} fill="#9aa39a" />

    {/* door (open) with corridor light */}
    <g>
      <rect x={1500} y={150} width={290} height={630} fill="url(#hosCorr)" />
      <rect x={1500} y={600} width={290} height={180} fill="#c9c1aa" />
      <path d="M 1500 150 L 1790 150 L 1790 780 L 1500 780" fill="none" stroke="#6a5a48" strokeWidth={22} />
      {/* door leaf swung open */}
      <path d="M 1790 150 L 1870 120 L 1870 800 L 1790 780 Z" fill="#8a6f52" stroke={ink} strokeWidth={4} />
      <rect x={1808} y={430} width={12} height={40} rx={4} fill="#c9b28a" />
    </g>

    {/* IV stand */}
    <g>
      <line x1={1360} y1={170} x2={1360} y2={800} stroke="#8b9295" strokeWidth={8} />
      <path d="M 1310 800 L 1410 800 M 1360 800 L 1330 830 M 1360 800 L 1390 830" stroke="#6e7478" strokeWidth={8} strokeLinecap="round" />
      <line x1={1320} y1={170} x2={1400} y2={170} stroke="#8b9295" strokeWidth={6} />
      <path d="M 1330 176 L 1370 176 L 1372 280 Q 1350 300 1328 280 Z" fill="rgba(220,240,250,0.85)" stroke={ink} strokeWidth={3} />
      <rect x={1336} y={230} width={28} height={36} fill="rgba(180,220,240,0.9)" />
      <path d="M 1350 296 C 1350 400 1250 480 1150 560" stroke="rgba(120,140,150,0.8)" strokeWidth={3} fill="none" />
    </g>
  </g>
);

/** The bed (drawn in two parts so the patient sits between them). */
export const BedBack: React.FC = () => (
  <g>
    {/* raised backrest at the head end (left) */}
    <path d="M 560 380 L 690 360 L 720 660 L 590 670 Z" fill="#cfd6d6" stroke={ink} strokeWidth={4} />
    <path d="M 540 360 L 548 820" stroke="#7d8a8f" strokeWidth={14} strokeLinecap="round" />
    <path d="M 540 400 L 720 380" stroke="#7d8a8f" strokeWidth={8} />
    {/* pillow */}
    <path d="M 600 420 C 600 380 720 370 740 400 C 760 470 760 560 730 590 C 690 600 620 600 600 560 C 590 520 594 460 600 420 Z" fill="#f4f1ea" stroke={ink} strokeWidth={4} />
    <path d="M 640 430 q 40 40 20 120" stroke="rgba(120,120,130,0.3)" strokeWidth={4} fill="none" />
  </g>
);

export const BedFront: React.FC = () => (
  <g>
    {/* mattress + blanket */}
    <path d="M 600 640 C 700 610 900 600 1040 610 L 1340 620 L 1350 700 L 600 712 Z" fill="#9fc0d6" stroke={ink} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 640 650 q 120 20 260 6 M 940 640 q 140 12 300 4 M 720 676 q 200 16 520 -4" stroke="rgba(50,80,110,0.35)" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M 600 640 C 700 610 760 610 790 616" stroke="#e9eef2" strokeWidth={14} fill="none" strokeLinecap="round" />
    {/* bed frame */}
    <rect x={580} y={700} width={790} height={46} rx={8} fill="#aab6bb" stroke={ink} strokeWidth={4} />
    <rect x={600} y={746} width={18} height={90} fill="#7d8a8f" stroke={ink} strokeWidth={3} />
    <rect x={1332} y={746} width={18} height={90} fill="#7d8a8f" stroke={ink} strokeWidth={3} />
    <circle cx={609} cy={846} r={12} fill="#3d4446" />
    <circle cx={1341} cy={846} r={12} fill="#3d4446" />
    {/* foot rail */}
    <path d="M 1350 560 L 1350 720 M 1310 560 L 1390 560" stroke="#7d8a8f" strokeWidth={12} strokeLinecap="round" />
    {/* bedside table */}
    <g>
      <rect x={1400} y={600} width={100} height={200} fill="#b8a487" stroke={ink} strokeWidth={4} />
      <rect x={1392} y={590} width={116} height={16} fill="#9c8669" stroke={ink} strokeWidth={3} />
      <rect x={1412} y={640} width={76} height={60} fill="none" stroke={ink} strokeWidth={2.5} />
      <circle cx={1450} cy={670} r={5} fill={ink} />
      <path d="M 1416 590 L 1420 540 L 1446 540 L 1450 590 Z" fill="rgba(210,235,245,0.8)" stroke={ink} strokeWidth={3} />
      <rect x={1460} y={560} width={26} height={30} rx={4} fill="#e0a33f" stroke={ink} strokeWidth={2.5} />
      <rect x={1458} y={552} width={30} height={10} rx={3} fill="#f4f1ea" stroke={ink} strokeWidth={2} />
    </g>
  </g>
);

export const Stool: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-70} y={-20} width={140} height={22} rx={6} fill="#8a6440" stroke={ink} strokeWidth={4} />
    <path d="M -60 2 L -70 110 M 60 2 L 70 110 M -40 2 L -44 100 M 40 2 L 44 100" stroke="#6e4d30" strokeWidth={12} strokeLinecap="round" />
  </g>
);
