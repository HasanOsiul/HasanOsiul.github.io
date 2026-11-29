import React from 'react';
import {Character} from '../char/Character';
import {EXPR} from '../char/expressions';
import {Stool} from '../bg/Hospital';
import {Homestead} from '../bg/Village';
import {Ward} from './hospital';
import {SceneShell, timing, kf, kfExpr, Light, Glow, ShotDef} from './kit';
import {theme} from '../theme';

const T = timing(10);
const {at, end, talks} = T;
const ink = theme.ink;

/** Rahim's weak right hand reaching out from under the blanket to hold hers. */
const ReachingHand: React.FC<{k: number}> = ({k}) => {
  const hx = 700 - 70 * k;
  const hy = 650 - 8 * k;
  return (
    <g>
      <path d={`M 760 660 L ${hx + 6} ${hy - 12} L ${hx + 4} ${hy + 14} L 760 690 Z`} fill="#c68a5c" stroke={ink} strokeWidth={3.4} strokeLinejoin="round" />
      {/* the arm comes out from under the blanket */}
      <path d="M 740 646 C 770 628 830 630 850 650 L 852 700 L 744 704 Z" fill="#9fc0d6" stroke={ink} strokeWidth={3.4} strokeLinejoin="round" />
      <path d="M 756 660 q 40 -12 80 4" stroke="rgba(50,80,110,0.4)" strokeWidth={3} fill="none" />
      <g transform={`translate(${hx} ${hy}) scale(-1 1)`}>
        <path d="M -6 -12 C 14 -16 36 -8 42 4 C 46 14 28 22 8 20 C -4 18 -10 12 -10 4 Z" fill="#c68a5c" stroke={ink} strokeWidth={3.4} />
        <path d="M 16 -8 l 6 20 M 28 -6 l 4 18 M 38 -2 l 2 12" stroke={ink} strokeWidth={1.6} opacity={0.7} />
      </g>
    </g>
  );
};

const World: React.FC<{t: number; world?: string}> = ({t, world}) => {
  if (world === 'memory') {
    // what Amena reminds him of (sepia): Hasan afraid to ask; Mitu hiding under her anchal
    const mitu = t > at(10) - 0.2;
    return (
      <g>
        <Homestead t={t} era={0.15} sky="evening" />
        {!mitu ? (
          <Character who="hasanKid" uid="s10-mh" x={960} y={1000} scale={0.9} expr={{...EXPR.sad, gazeY: 1, sorrow: 0.6, tears: 0.6}} headTilt={6} seed={2} />
        ) : (
          <>
            {/* little Mitu peeks out from behind her mother's sari, holding on to it */}
            <Character who="mitu" uid="s10-mm" x={1010} y={1000} scale={0.8} expr={{...EXPR.scared, gazeX: 0.9, tears: 0.5}} headTurn={0.6} pose={{l: {x: -100, y: -300, hand: 'hold', front: true}, r: {u: 6, f: 3}}} seed={3} />
            <Character who="amena" uid="s10-ma" x={900} y={1005} scale={0.85} expr={{...EXPR.worried, gazeX: 0.8}} headTurn={0.5} pose={{l: {u: 6, f: 3}, r: {x: 145, y: -560, hand: 'palm', front: true}}} seed={5} />
          </>
        )}
      </g>
    );
  }
  // the ward at night
  const reach = kf(t, [
    [at(0, 0.6), 0],
    [at(0, 0.85), 1],
  ]);
  const rTalk = talks('rahimOld', t);
  const aTalk = talks('amenaOld', t);
  const rahimExpr = kfExpr(t, [
    [0, {...EXPR.closed, browIn: -4, smile: -0.3}],
    [at(0, 0.6), {...EXPR.tired, eyeOpen: 0.55, gazeX: -0.8, browIn: -8, sorrow: 0.4}],
    [at(2), {...EXPR.quietTears, eyeOpen: 0.6, gazeX: -0.8, gazeY: 0, tears: 0.6, sorrow: 0.8}],
    [at(5), {...EXPR.quietTears, eyeOpen: 0.6, gazeX: -0.6, gazeY: 0.3, tears: 0.8, sorrow: 0.9}],
    [at(11), {...EXPR.quietTears, eyeOpen: 0.5, gazeX: -0.3, gazeY: 0.6, tears: 1, sorrow: 1}],
    [at(16), {...EXPR.cry, eyeOpen: 0.55, gazeX: -0.8, mouthOpen: 0.2}],
  ]);
  const amenaExpr = kfExpr(t, [
    [0, {...EXPR.tired, gazeX: 0.8}],
    [at(0, 0.8), {...EXPR.worried, gazeX: 0.9, gazeY: 0.3}],
    [at(3), {...EXPR.sad, gazeX: 0.3, gazeY: 0.8, sorrow: 0.5}],
    [at(8), {...EXPR.tired, eyeOpen: 0.3, gazeY: 0.6, sorrow: 0.4}], // a long sigh
    [at(9), {...EXPR.sad, gazeX: 0.9, sorrow: 0.6, tears: 0.6}],
    [at(13), {...EXPR.quietTears, gazeX: 0.9, gazeY: 0.1, tears: 0.8}],
    [at(16), {...EXPR.cry, gazeX: 0.9, eyeOpen: 0.6, mouthOpen: 0.05}],
  ]);
  const holding = reach > 0.95;
  const giving = t < at(0, 0.6);
  return (
    <Ward uid="s10w" rahim={rahimExpr} rahimTalking={rTalk}>
      {reach > 0 && <ReachingHand k={reach} />}
      <Stool x={470} y={800} />
      <Character
        who="amenaOld"
        uid="s10-a"
        x={470}
        y={968}
        scale={0.66}
        sit
        expr={amenaExpr}
        talking={aTalk}
        headTurn={0.7}
        pose={
          giving
            ? {l: {u: 20, f: -30, hand: 'hold', prop: 'glass', front: true}, r: {u: 135, f: 172, hand: 'hold', prop: 'medicine', front: true}}
            : {l: {u: 20, f: -30, hand: 'hold', prop: 'glass', front: true}, r: holding ? {x: 300, y: -480, hand: 'hold', front: true} : {u: 60, f: 60, hand: 'relaxed', front: true}}
        }
        seed={5}
      />
      <Light mode="night" amount={0.95} />
      <Glow x={560} y={520} r={520} t={t} color="255,200,140" />
    </Ward>
  );
};

const shots: ShotDef[] = [
  {from: 0, a: {x: 700, y: 520, z: 1.4}, b: {x: 640, y: 540, z: 1.7}}, // that night: medicine; he takes her hand
  {from: at(0, 0.7), a: {x: 680, y: 640, z: 3.0}, b: {x: 670, y: 640, z: 3.3}}, // his hand on hers
  {from: at(1) - 0.1, a: {x: 650, y: 470, z: 2.9}, b: {x: 648, y: 462, z: 3.1}}, // trembling voice
  {from: at(3) - 0.1, a: {x: 512, y: 560, z: 2.8}, b: {x: 512, y: 556, z: 3.0}}, // no answer
  {from: at(4) - 0.1, a: {x: 650, y: 470, z: 2.8}, b: {x: 648, y: 462, z: 3.1}}, // "আমার পোলাপান…"
  {from: at(8) - 0.1, a: {x: 580, y: 520, z: 2.0}, b: {x: 580, y: 520, z: 2.15}}, // she sighs
  {from: at(9) - 0.1, a: {x: 512, y: 560, z: 2.8}, b: {x: 512, y: 556, z: 3.0}}, // "তোমার মনে আছে…"
  {from: at(9, 0.45), world: 'memory', a: {x: 960, y: 640, z: 1.5}, b: {x: 960, y: 630, z: 1.6}}, // Hasan, afraid to ask
  {from: at(10, 0.35), world: 'memory', a: {x: 960, y: 600, z: 1.4}, b: {x: 980, y: 600, z: 1.5}}, // Mitu under her anchal
  {from: at(11) - 0.1, a: {x: 650, y: 470, z: 3.0}, b: {x: 648, y: 465, z: 3.2}}, // he is silent
  {from: at(12) - 0.1, a: {x: 512, y: 560, z: 2.8}, b: {x: 512, y: 552, z: 3.1}}, // "ওরা তোমারে ভালোবাসতে চায় নাই, এমন না"
  {from: at(16) - 0.2, a: {x: 600, y: 540, z: 1.9}, b: {x: 600, y: 540, z: 2.2}}, // for the first time, he asks forgiveness
];

export const S10_SECONDS = T.dur;

export const S10: React.FC = () => (
  <SceneShell
    id={10}
    World={World}
    shots={shots}
    tint="rgba(170,190,255,1)"
    grade={0.08}
    vignette={0.6}
    overlay={(t) => {
      const mem = t > at(9, 0.45) && t < at(11) - 0.1;
      return mem ? <div style={{position: 'absolute', inset: 0, background: 'rgba(150,110,60,1)', mixBlendMode: 'color', opacity: 0.75}} /> : null;
    }}
  />
);
