import React from 'react';
import {theme} from '../theme';
import {Sky, TreeLine} from './Village';

const ink = theme.ink;

/** The family's bedroom inside the tin house: tin wall, wooden cot with a kantha, lamp, trunk. */
export const HouseRoom: React.FC<{t: number; night: boolean; lamp?: number}> = ({t, night, lamp = 1}) => {
  const fl = 1 + Math.sin(t * 11) * 0.03 + Math.sin(t * 5.7) * 0.03;
  return (
    <g>
      <rect x={-400} y={-200} width={2720} height={1000} fill="#8e9a96" />
      {Array.from({length: 70}).map((_, i) => (
        <line key={i} x1={-400 + i * 40} y1={-200} x2={-400 + i * 40} y2={800} stroke="#76817e" strokeWidth={4} />
      ))}
      {/* wooden beam */}
      <rect x={-400} y={60} width={2720} height={26} fill="#6b4d33" />
      {/* floor: mud, swept */}
      <rect x={-400} y={780} width={2720} height={500} fill="#a98760" />
      <path d="M -400 780 L 2320 780" stroke="#7a5f40" strokeWidth={6} />
      {/* window */}
      <rect x={260} y={200} width={220} height={190} fill={night ? '#1b2747' : '#cfe6f1'} stroke={ink} strokeWidth={6} />
      {night && <circle cx={420} cy={250} r={18} fill="#f1e9c8" />}
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={290 + i * 40} y1={200} x2={290 + i * 40} y2={390} stroke="#6b4d33" strokeWidth={7} />
      ))}
      {/* clothes on a rope + calendar */}
      <path d="M 640 170 Q 900 210 1160 170" stroke="#5a4a3a" strokeWidth={3} fill="none" />
      <path d="M 700 182 l 70 6 l -6 110 l -60 -4 Z" fill="#b5586a" stroke={ink} strokeWidth={3} />
      <path d="M 820 192 l 90 2 l -2 130 l -84 -4 Z" fill="#c4493f" stroke={ink} strokeWidth={3} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={826} y1={210 + i * 26} x2={906} y2={212 + i * 26} stroke="#efd9c7" strokeWidth={4} />
      ))}
      <rect x={1240} y={170} width={110} height={140} fill="#f4efe2" stroke={ink} strokeWidth={3} />
      <rect x={1240} y={170} width={110} height={50} fill="#d9563f" />
      {/* tin trunk */}
      <rect x={1500} y={650} width={230} height={130} fill="#5d7a8c" stroke={ink} strokeWidth={4} />
      <rect x={1500} y={650} width={230} height={26} fill="#4a6273" stroke={ink} strokeWidth={3} />
      <rect x={1600} y={690} width={30} height={26} fill="#c9a24a" stroke={ink} strokeWidth={2} />
      {/* wooden cot (chouki) with a kantha */}
      <g>
        <rect x={420} y={640} width={820} height={60} fill="#8a6440" stroke={ink} strokeWidth={4} />
        <rect x={440} y={700} width={26} height={100} fill="#6e4d30" stroke={ink} strokeWidth={3} />
        <rect x={1194} y={700} width={26} height={100} fill="#6e4d30" stroke={ink} strokeWidth={3} />
        <path d="M 420 640 L 1240 640 L 1230 610 L 430 610 Z" fill="#d9c5a0" stroke={ink} strokeWidth={3} />
        <path d="M 600 612 L 1230 612 L 1240 650 L 620 650 Z" fill="#c26a5a" stroke={ink} strokeWidth={3} />
        {Array.from({length: 12}).map((_, i) => (
          <path key={i} d={`M ${630 + i * 50} 620 l 20 0`} stroke="#f2d9b0" strokeWidth={3} strokeDasharray="4 4" />
        ))}
        <ellipse cx={500} cy={600} rx={70} ry={26} fill="#f1ead8" stroke={ink} strokeWidth={3} />
      </g>
      {/* hurricane lamp on a shelf */}
      <rect x={1780} y={420} width={180} height={12} fill="#6e4d32" />
      <g transform="translate(1860 420)">
        <rect x={-22} y={-90} width={44} height={10} fill="#5a4a3a" />
        <path d="M -24 -80 Q -30 -40 -20 -14 L 20 -14 Q 30 -40 24 -80 Z" fill="rgba(255,230,170,0.6)" stroke={ink} strokeWidth={3} />
        <path d="M -6 -32 Q 0 -60 6 -32 Z" fill="#ffd27a" opacity={lamp} />
        <rect x={-26} y={-14} width={52} height={14} fill="#5a4a3a" />
      </g>
      {night && (
        <g style={{mixBlendMode: 'multiply'}}>
          <rect x={-400} y={-200} width={2720} height={1500} fill="rgba(25,25,55,0.62)" />
        </g>
      )}
      {night && lamp > 0 && (
        <g style={{mixBlendMode: 'screen'}}>
          <defs>
            <radialGradient id="roomlamp">
              <stop offset="0" stopColor="rgba(255,190,110,0.6)" />
              <stop offset="0.5" stopColor="rgba(255,170,90,0.16)" />
              <stop offset="1" stopColor="rgba(255,170,90,0)" />
            </radialGradient>
          </defs>
          <circle cx={1860} cy={370} r={900 * fl} fill="url(#roomlamp)" opacity={lamp} />
        </g>
      )}
    </g>
  );
};

/** Village bazaar: Rahim's small grocery shop with a tea stall beside it. */
export const Bazaar: React.FC<{t: number; old?: boolean}> = ({t, old = false}) => (
  <g>
    <Sky mode="day" />
    <TreeLine y={430} />
    <rect x={-400} y={760} width={3200} height={500} fill="#bfa27a" />
    <path d="M -400 760 L 2800 760" stroke="#9c825c" strokeWidth={6} />
    {/* tea stall (left) */}
    <g transform="translate(-60 760)">
      <rect x={0} y={-440} width={560} height={440} fill="#c9b08a" stroke={ink} strokeWidth={4} />
      <path d="M -40 -440 L 600 -440 L 560 -500 L 0 -500 Z" fill="#5f7d8c" stroke={ink} strokeWidth={4} />
      <rect x={40} y={-400} width={480} height={34} fill="#2f6f55" stroke={ink} strokeWidth={3} />
      <text x={280} y={-374} textAnchor="middle" fontFamily={theme.font.body} fontWeight={600} fontSize={26} fill="#f4ecd8">চায়ের দোকান</text>
      <rect x={60} y={-200} width={440} height={200} fill="#8a6440" stroke={ink} strokeWidth={4} />
      <g transform="translate(150 -200)">
        <path d="M -40 0 L -30 -70 L 30 -70 L 40 0 Z" fill="#9aa0a4" stroke={ink} strokeWidth={3} />
        <path d={`M 0 -80 q ${Math.sin(t * 2) * 6} -30 0 -60`} stroke="rgba(255,255,255,0.6)" strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      {[300, 350, 400].map((x, i) => (
        <path key={i} d={`M ${x - 12} -230 L ${x + 12} -230 L ${x + 9} -200 L ${x - 9} -200 Z`} fill="#f1ece2" stroke={ink} strokeWidth={2} />
      ))}
      <rect x={-20} y={-60} width={180} height={24} fill="#6e4d30" stroke={ink} strokeWidth={3} />
    </g>
    {/* Rahim's grocery shop (centre) */}
    <g transform="translate(620 760)">
      <rect x={0} y={-470} width={760} height={470} fill="#d8c29a" stroke={ink} strokeWidth={4} />
      <path d="M -50 -470 L 810 -470 L 760 -540 L 0 -540 Z" fill={old ? '#7c6a5a' : '#a5473e'} stroke={ink} strokeWidth={4} />
      <rect x={140} y={-440} width={480} height={44} fill="#2a5d8f" stroke={ink} strokeWidth={3} />
      <text x={380} y={-408} textAnchor="middle" fontFamily={theme.font.body} fontWeight={600} fontSize={32} fill="#fff6e0">রহিম স্টোর</text>
      {/* shelves with jars and packets */}
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <rect x={60} y={-370 + row * 90} width={640} height={10} fill="#6e4d32" />
          {Array.from({length: 9}).map((_, i) => (
            <g key={i} transform={`translate(${100 + i * 70} ${-370 + row * 90})`}>
              {(i + row) % 3 === 0 ? (
                <rect x={-20} y={-56} width={40} height={56} rx={8} fill="rgba(220,240,240,0.7)" stroke={ink} strokeWidth={2.5} />
              ) : (
                <rect x={-22} y={-48} width={44} height={48} fill={['#e0a33f', '#d9563f', '#4f8a5f', '#3f6fa8'][(i + row) % 4]} stroke={ink} strokeWidth={2.5} />
              )}
              {(i + row) % 3 === 0 && <rect x={-16} y={-30} width={32} height={26} fill={['#c98a3a', '#e8d27a', '#a5473e'][i % 3]} />}
            </g>
          ))}
        </g>
      ))}
      {/* counter */}
      <rect x={0} y={-170} width={760} height={170} fill="#8a6440" stroke={ink} strokeWidth={4} />
      <rect x={-10} y={-180} width={780} height={20} fill="#6e4d30" stroke={ink} strokeWidth={3} />
      {/* sacks of rice and lentils in front */}
      {[
        [80, '#e9e0c8', '#f4f0e4'],
        [210, '#d9c28a', '#e8a33f'],
        [340, '#e9e0c8', '#c98a5a'],
      ].map(([x, c1, c2], i) => (
        <g key={i} transform={`translate(${x} -170)`}>
          <path d="M -50 0 C -60 -60 -40 -110 -30 -110 L 30 -110 C 40 -110 60 -60 50 0 Z" fill={c1 as string} stroke={ink} strokeWidth={3} />
          <ellipse cx={0} cy={-108} rx={32} ry={9} fill={c2 as string} stroke={ink} strokeWidth={2} />
        </g>
      ))}
      {/* weighing scale */}
      <g transform="translate(560 -180)">
        <line x1={0} y1={0} x2={0} y2={-70} stroke="#6e6e6e" strokeWidth={5} />
        <line x1={-60} y1={-70} x2={60} y2={-70} stroke="#6e6e6e" strokeWidth={5} />
        <path d="M -80 -20 L -40 -20 L -60 -70 Z M 40 -20 L 80 -20 L 60 -70 Z" fill="none" stroke="#6e6e6e" strokeWidth={2} />
        <ellipse cx={-60} cy={-20} rx={24} ry={6} fill="#b8bcc0" stroke={ink} strokeWidth={2} />
        <ellipse cx={60} cy={-20} rx={24} ry={6} fill="#b8bcc0" stroke={ink} strokeWidth={2} />
      </g>
    </g>
    {/* cloth shop (right) */}
    <g transform="translate(1480 760)">
      <rect x={0} y={-430} width={700} height={430} fill="#cfc0a0" stroke={ink} strokeWidth={4} />
      <path d="M -40 -430 L 740 -430 L 700 -490 L 0 -490 Z" fill="#4f7a66" stroke={ink} strokeWidth={4} />
      {Array.from({length: 8}).map((_, i) => (
        <rect key={i} x={40 + i * 80} y={-380} width={60} height={220} fill={['#c4493f', '#3f6fa8', '#e2b24a', '#5f9a8a', '#a9566a', '#7d9a5a', '#d9653f', '#5b2a4a'][i]} stroke={ink} strokeWidth={2.5} />
      ))}
      <rect x={0} y={-150} width={700} height={150} fill="#8a6440" stroke={ink} strokeWidth={4} />
    </g>
  </g>
);

/** A small office in Dhaka: desk, computer, window over the city. */
export const Office: React.FC<{t: number; computer?: boolean}> = ({computer = true}) => (
  <g>
    <rect x={-400} y={-200} width={2720} height={1000} fill="#d9dbd4" />
    <rect x={-400} y={780} width={2720} height={500} fill="#8d8a84" />
    {/* city window */}
    <g>
      <rect x={1100} y={110} width={700} height={460} fill="#c6dbe8" stroke={ink} strokeWidth={8} />
      {[
        [1120, 300, 110, '#a3aab3'],
        [1240, 220, 90, '#8f97a2'],
        [1340, 260, 130, '#b3b9c0'],
        [1480, 180, 100, '#9aa1aa'],
        [1590, 280, 120, '#a8afb8'],
        [1700, 240, 90, '#8c939c'],
      ].map(([x, y, w, c], i) => (
        <g key={i}>
          <rect x={x as number} y={y as number} width={w as number} height={570 - (y as number)} fill={c as string} />
          {Array.from({length: 8}).map((_, k) => (
            <rect key={k} x={(x as number) + 12 + (k % 3) * 30} y={(y as number) + 16 + Math.floor(k / 3) * 40} width={16} height={22} fill="#e8eef2" opacity={0.8} />
          ))}
        </g>
      ))}
      <line x1={1450} y1={110} x2={1450} y2={570} stroke={ink} strokeWidth={8} />
    </g>
    {/* desk */}
    <rect x={200} y={640} width={900} height={30} fill="#7a5a3e" stroke={ink} strokeWidth={4} />
    <rect x={230} y={670} width={30} height={130} fill="#5e4430" />
    <rect x={1040} y={670} width={30} height={130} fill="#5e4430" />
    <rect x={760} y={670} width={260} height={130} fill="#6e5038" stroke={ink} strokeWidth={3} />
    {/* computer */}
    {computer && (<>
    <rect x={420} y={420} width={300} height={190} rx={10} fill="#2a2d33" stroke={ink} strokeWidth={4} />
    <rect x={436} y={436} width={268} height={158} fill="#5b7fa6" />
    <rect x={550} y={610} width={40} height={30} fill="#2a2d33" />
    <rect x={500} y={624} width={140} height={14} fill="#2a2d33" />
    </>)}
    {/* files */}
    <rect x={850} y={590} width={140} height={50} fill="#e0a33f" stroke={ink} strokeWidth={3} />
    <rect x={860} y={560} width={130} height={30} fill="#3f6fa8" stroke={ink} strokeWidth={3} />
    {/* wall calendar / clock */}
    <circle cx={300} cy={220} r={56} fill="#f4f1ea" stroke={ink} strokeWidth={5} />
    <line x1={300} y1={220} x2={300} y2={186} stroke={ink} strokeWidth={4} />
    <line x1={300} y1={220} x2={326} y2={232} stroke={ink} strokeWidth={4} />
  </g>
);

/** Goldsmith's shop: glass counter with ornaments, small scale, the jeweller behind. */
export const GoldShop: React.FC<{t: number}> = () => (
  <g>
    <rect x={-400} y={-200} width={2720} height={1000} fill="#b5413a" />
    <rect x={-400} y={-200} width={2720} height={1000} fill="#2a1414" opacity={0.35} />
    <rect x={-400} y={780} width={2720} height={500} fill="#6b4b3a" />
    <rect x={400} y={120} width={1100} height={70} fill="#e0b54a" stroke={ink} strokeWidth={4} />
    <text x={950} y={170} textAnchor="middle" fontFamily={theme.font.body} fontWeight={600} fontSize={44} fill="#5a2a1a">স্বর্ণালয় জুয়েলার্স</text>
    {/* wall display */}
    {Array.from({length: 6}).map((_, i) => (
      <g key={i} transform={`translate(${520 + i * 160} 330)`}>
        <rect x={-60} y={-80} width={120} height={150} fill="#3a1f1f" stroke="#e0b54a" strokeWidth={3} />
        <path d="M -30 -30 Q 0 40 30 -30" stroke="#e8c25a" strokeWidth={6} fill="none" />
        <circle cx={0} cy={18} r={9} fill="#f1d27a" />
      </g>
    ))}
    {/* glass counter */}
    <rect x={250} y={560} width={1400} height={240} fill="rgba(190,225,235,0.55)" stroke={ink} strokeWidth={5} />
    <rect x={250} y={540} width={1400} height={24} fill="#c9a24a" stroke={ink} strokeWidth={3} />
    {Array.from({length: 9}).map((_, i) => (
      <circle key={i} cx={340 + i * 150} cy={680} r={20} fill="none" stroke="#e0b54a" strokeWidth={6} />
    ))}
    {/* small jeweller's scale */}
    <g transform="translate(1350 540)">
      <rect x={-50} y={-10} width={100} height={10} fill="#3a3a3a" />
      <rect x={-40} y={-60} width={80} height={50} fill="rgba(220,235,240,0.6)" stroke={ink} strokeWidth={2.5} />
      <rect x={-20} y={-22} width={40} height={6} fill="#c9a24a" />
    </g>
  </g>
);
