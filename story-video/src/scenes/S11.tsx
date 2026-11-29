import React from 'react';
import {Character} from '../char/Character';
import {EXPR} from '../char/expressions';
import {Homestead} from '../bg/Village';
import {Stool} from '../bg/Hospital';
import {SceneShell, timing, kf, kfExpr, Light, ShotDef} from './kit';

const T = timing(11);
const {at, end, talks} = T;

// staging in the yard: Hasan sits on the veranda edge with his son; Rahim on a stool under the guava tree
const HASAN = {x: 1250, y: 905, s: 0.64};
const RAHIM = {x: 640, y: 960, s: 0.64};

const World: React.FC<{t: number; world?: string}> = ({t, world}) => {
  if (world === 'memory') {
    // he tries to remember holding his own little son like that… and the memory stays empty
    const fade = kf(t, [
      [at(6, 0.3), 0],
      [end(7), 1],
    ]);
    return (
      <g>
        <Homestead t={t} era={0.1} sky="day" />
        <g opacity={1 - fade}>
          <Character who="rahim" uid="s11-mr" x={960} y={1000} scale={0.8} expr={{...EXPR.calm, gazeX: -0.3}} seed={1} />
          <Character who="hasanKid" uid="s11-mh" x={1240} y={1005} scale={0.7} expr={{...EXPR.scared, gazeX: -0.8}} headTurn={-0.4} seed={2} />
        </g>
        <rect x={-500} y={-500} width={3000} height={2500} fill="#efe6d4" opacity={fade * 0.9} />
      </g>
    );
  }
  const homeWalk = kf(t, [
    [at(0), 0],
    [end(1), 1],
  ], (x) => x);
  const afternoon = t > at(2) - 0.3;
  const evening = t > at(8) - 0.3;
  const leaving = t > at(17) - 0.3;
  const goAway = kf(t, [
    [at(17) - 0.3, 0],
    [end(17) + 1.5, 1],
  ], (x) => x);

  if (!afternoon) {
    // a few months later he comes home, leaning on a stick, Amena beside him
    const x = 300 + 700 * homeWalk;
    return (
      <g>
        <Homestead t={t} era={1} sky="day" />
        <Character who="rahimOld" uid="s11-rw" x={x} y={980} scale={0.64} expr={{...EXPR.tired, gazeX: 0.5}} headTurn={0.3} walk={{phase: t * 3.5, amount: 0.45}} seed={1} />
        <Character who="amenaOld" uid="s11-aw" x={x - 170} y={985} scale={0.64} expr={{...EXPR.calm, gazeX: 0.8}} headTurn={0.5} walk={{phase: t * 3.5 + 1, amount: 0.45}} pose={{l: {u: 6, f: 3}, r: {x: 175, y: -470, hand: 'hold', front: true}}} seed={5} />
      </g>
    );
  }
  // Hasan with his little boy on his lap; the boy pulls his hair, both laugh
  const pull = (Math.sin(t * 2.4) + 1) / 2;
  // Hasan lifts the little boy up in front of his face; the boy grabs a fistful of his hair
  const lift = Math.sin(t * 2.4) * 8;
  const hasanHead = {x: HASAN.x, y: HASAN.y - (890 - 181) * HASAN.s};
  const kid = {x: HASAN.x - 75, y: 590 + lift};
  const kidLocal = (wx: number, wy: number) => ({x: (wx - kid.x) / 0.6, y: (wy - kid.y) / 0.6});
  const hair = kidLocal(hasanHead.x - 10 + pull * 20, hasanHead.y - 70 * HASAN.s);
  const hasanLocal = (wx: number, wy: number) => ({x: (wx - HASAN.x) / HASAN.s, y: (wy - HASAN.y) / HASAN.s});
  const armpitL = hasanLocal(kid.x - 34, kid.y - 40);
  const armpitR = hasanLocal(kid.x + 34, kid.y - 40);
  const showKid = !evening;
  const hasanTalking = talks('hasanAdult', t);
  const rahimTalking = talks('rahimOld', t);
  const callHim = t > at(8, 0.4) && t < at(9);
  const hasanStanding = evening;
  return (
    <g>
      <Homestead t={t} era={1} sky={evening ? 'evening' : 'day'} />
      <Stool x={RAHIM.x} y={RAHIM.y - 110} />
      <Character
        who="rahimOld"
        uid="s11-r"
        x={RAHIM.x}
        y={RAHIM.y}
        scale={RAHIM.s}
        sit
        expr={kfExpr(t, [
          [0, {...EXPR.sadSmile, gazeX: 0.9}],
          [at(5), {...EXPR.sad, gazeX: 0.9, sorrow: 0.5}],
          [at(6), {...EXPR.sad, gazeX: 0.2, gazeY: -0.3, sorrow: 0.6}], // trying to remember
          [at(7), {...EXPR.quietTears, gazeY: 0.6, tears: 0.6}],
          [at(8), {...EXPR.sad, gazeX: 0.9, sorrow: 0.5}],
          [at(9), {...EXPR.quietTears, gazeX: 0.9, tears: 0.9, sorrow: 0.9}],
          [at(13), {...EXPR.quietTears, gazeX: 0.9, gazeY: 0.2, tears: 1}],
          [at(17), {...EXPR.quietTears, gazeX: 0.3, gazeY: 0.4, tears: 1}],
          [at(19), {...EXPR.cry, gazeY: 0.7, eyeOpen: 0.45, mouthOpen: 0.1}],
        ])}
        headTurn={leaving ? -0.2 : 0.5}
        talking={rahimTalking}
        pose={
          callHim
            ? {l: {x: -30, y: -240, hand: 'relaxed', front: true}, r: {x: 200 + Math.sin(t * 6) * 25, y: -560, hand: 'palm', front: true}} // calls his son closer
            : t > at(9) && t < end(10) + 0.5
              ? {l: {x: -30, y: -240, hand: 'relaxed', front: true}, r: {x: 260, y: -470, hand: 'open', front: true}} // reaches toward him
              : {l: {x: -30, y: -240, hand: 'relaxed', front: true}, r: {u: 14, f: 2, prop: 'stick'}}
        }
        seed={1}
      />
      {!leaving ? (
        <Character
          who="hasanAdult"
          uid="s11-h"
          x={hasanStanding ? 1000 : HASAN.x}
          y={hasanStanding ? 985 : HASAN.y}
          scale={HASAN.s}
          sit={!hasanStanding}
          expr={kfExpr(t, [
            [0, {...EXPR.laugh, gazeX: 0.2, gazeY: 0.6}],
            [at(8), {...EXPR.calm, gazeX: -0.8}],
            [at(9), {...EXPR.sad, gazeX: -0.9, sorrow: 0.4}],
            [at(11), {...EXPR.sad, gazeX: -0.9, sorrow: 0.6, tears: 0.6}],
            [at(15), {...EXPR.quietTears, gazeX: -0.9, tears: 0.9}],
          ])}
          headTurn={hasanStanding ? -0.6 : 0.1}
          talking={hasanTalking || (showKid && Math.sin(t * 1.3) > 0.6)}
          pose={
            showKid
              ? {l: {x: armpitL.x, y: armpitL.y, hand: 'hold', front: true}, r: {x: armpitR.x, y: armpitR.y, hand: 'hold', front: true}} // holding his son up
              : {l: {u: 8, f: 3, prop: 'bag'}, r: hasanTalking && t > at(14) ? {x: 60, y: -640, hand: 'palm', front: true} : {u: 8, f: 3}}
          }
          seed={8}
        />
      ) : (
        <Character
          who="hasanAdult"
          uid="s11-hl"
          x={1000 - 1100 * goAway}
          y={985}
          scale={HASAN.s}
          expr={{...EXPR.sad, gazeX: -0.5, gazeY: 0.4, tears: 0.6}}
          walk={{phase: t * 6, amount: 1}}
          pose={{l: {u: 8, f: 3, prop: 'bag'}, r: {u: 8, f: 3}}}
          seed={8}
        />
      )}
      {showKid && (
        <Character
          who="grandson"
          uid="s11-g"
          x={kid.x}
          y={kid.y}
          scale={0.6}
          expr={EXPR.laugh}
          headTurn={0.3}
          pose={{l: {x: -40, y: -150, hand: 'open', front: true}, r: {x: hair.x, y: hair.y, hand: pull > 0.5 ? 'fist' : 'open', front: true}}}
          seed={13}
        />
      )}
      {evening && <Light mode="evening" amount={kf(t, [[at(8) - 0.3, 0.5], [at(18), 1.2]])} />}
    </g>
  );
};

const shots: ShotDef[] = [
  {from: 0, a: {x: 800, y: 580, z: 1.05}, b: {x: 900, y: 600, z: 1.2}}, // home again, with a stick
  {from: at(2) - 0.3, a: {x: 950, y: 600, z: 1.1}, b: {x: 1000, y: 600, z: 1.2}}, // afternoon in the yard
  {from: at(3) - 0.1, a: {x: 1260, y: 520, z: 2.3}, b: {x: 1260, y: 520, z: 2.5}}, // the boy pulls his father's hair
  {from: at(5) - 0.1, a: {x: 650, y: 560, z: 2.6}, b: {x: 650, y: 555, z: 2.9}}, // Rahim watches for a long time
  {from: at(6) - 0.1, world: 'memory', a: {x: 1100, y: 600, z: 1.4}, b: {x: 1100, y: 600, z: 1.5}}, // trying to remember…
  {from: at(8) - 0.3, a: {x: 850, y: 600, z: 1.3}, b: {x: 830, y: 600, z: 1.4}}, // evening: Hasan leaves for Dhaka
  {from: at(9) - 0.1, a: {x: 650, y: 560, z: 2.6}, b: {x: 650, y: 555, z: 2.9}}, // "বাবা, আমারে মাফ কইরা দিস"
  {from: at(11) - 0.1, a: {x: 1000, y: 470, z: 2.4}, b: {x: 1000, y: 470, z: 2.6}}, // Hasan looks at his father
  {from: at(14) - 0.1, a: {x: 830, y: 560, z: 1.6}, b: {x: 830, y: 560, z: 1.7}}, // "তুমি আমার বাবা"
  {from: at(15) - 0.1, a: {x: 1000, y: 465, z: 2.6}, b: {x: 1000, y: 462, z: 2.9}}, // "মায়ের কান্নার যে শব্দ…"
  {from: at(17) - 0.3, a: {x: 700, y: 600, z: 1.2}, b: {x: 650, y: 600, z: 1.1}}, // he leaves
  {from: at(18) - 0.1, a: {x: 650, y: 600, z: 1.3}, b: {x: 650, y: 620, z: 1.6}}, // alone in the yard
  {from: at(19) - 0.1, a: {x: 650, y: 560, z: 2.7}, b: {x: 650, y: 555, z: 3.1}}, // the realisation
];

export const S11_SECONDS = T.dur;

export const S11: React.FC = () => (
  <SceneShell
    id={11}
    World={World}
    shots={shots}
    overlay={(t) => (t > at(6) - 0.1 && t < at(8) - 0.3 ? <div style={{position: 'absolute', inset: 0, background: 'rgba(150,110,60,1)', mixBlendMode: 'color', opacity: 0.7}} /> : null)}
  />
);
