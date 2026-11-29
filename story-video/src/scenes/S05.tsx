import React from 'react';
import {Character} from '../char/Character';
import {EXPR} from '../char/expressions';
import {Homestead, VillageRoad} from '../bg/Village';
import {Bicycle, Chocolate, SchoolBag} from '../bg/Props';
import {SceneShell, timing, kf, kfExpr, Light, Glow, ShotDef} from './kit';

const T = timing(5);
const {at, end, talks} = T;

const World: React.FC<{t: number; world?: string}> = ({t, world}) => {
  if (world === 'road') {
    // Other children: Rakib runs to his father, gets a chocolate, they walk to the bazaar hand in hand
    const fatherIn = kf(t, [
      [at(2), 0],
      [at(2, 0.55), 1],
    ]);
    const run = kf(t, [
      [at(2, 0.45), 0],
      [at(2, 0.9), 1],
    ]);
    const choc = kf(t, [
      [at(3), 0],
      [at(3, 0.3), 1],
    ]);
    const walkAway = kf(t, [
      [at(3, 0.5), 0],
      [end(3) + 0.4, 1],
    ]);
    const fx = 1750 - 450 * fatherIn - 900 * walkAway;
    const bx = (run < 1 ? 700 + (fx - 170 - 700) * run : fx - 170) ;
    const together = run >= 1;
    return (
      <g>
        <VillageRoad sky="evening" />
        <Character
          who="fatherB"
          uid="s5-f"
          x={fx}
          y={1000}
          scale={0.66}
          expr={kfExpr(t, [
            [0, {...EXPR.smile, gazeX: -0.8}],
            [at(3), {...EXPR.laugh, gazeX: -0.8, gazeY: 0.5}],
          ])}
          headTurn={-0.5}
          walk={fatherIn < 1 || walkAway > 0 ? {phase: t * 6, amount: 1} : undefined}
          pose={
            together && walkAway > 0
              ? {l: {x: -175, y: -470, hand: 'hold', front: true}, r: {u: 8, f: 4}}
              : {l: {x: -150 - 60 * choc, y: -520 + 40 * choc, hand: choc > 0 ? 'hold' : 'relaxed', front: true}, r: {u: 8, f: 4, prop: 'bag'}}
          }
          seed={7}
        />
        {choc > 0.5 && !(walkAway > 0) && <Chocolate x={fx + 0.66 * (-210)} y={1000 + 0.66 * -500} s={0.7} />}
        <Character
          who="boyB"
          uid="s5-b"
          x={bx}
          y={1010}
          scale={0.62}
          expr={EXPR.laugh}
          headTurn={0.5}
          walk={run > 0 && run < 1 ? {phase: t * 9, amount: 1.2} : walkAway > 0 ? {phase: t * 7, amount: 1} : undefined}
          pose={
            together && walkAway > 0
              ? {l: {u: 8, f: 4}, r: {x: 110, y: -380, hand: 'hold', front: true}}
              : {l: {u: 8, f: 4}, r: {x: 90, y: -400 - 60 * choc, hand: choc > 0.5 ? 'hold' : 'open', front: true}}
          }
          seed={9}
        />
      </g>
    );
  }
  if (world === 'bicycle') {
    // Rakib pushes his new bicycle past the fence; Hasan watches
    const pass = kf(t, [
      [at(13) - 0.3, 0],
      [at(14) + 0.6, 1],
    ], (x) => x);
    const bx = 1750 - 1950 * pass;
    return (
      <g>
        <Homestead t={t} era={0.1} sky="day" />
        <Bicycle x={bx - 190} y={1005} s={1} roll={-pass * 40} />
        <Character who="boyB" uid="s5-b2" x={bx} y={1010} scale={0.6} expr={EXPR.smile} headTurn={-0.4} walk={{phase: t * 6, amount: 1}} pose={{l: {x: -175, y: -330, hand: 'hold', front: true}, r: {u: 8, f: 4}}} seed={9} />
        <Character
          who="hasanKid"
          uid="s5-h2"
          x={470}
          y={1000}
          scale={0.66}
          expr={kfExpr(t, [
            [0, {...EXPR.sad, gazeX: 0.9, gazeY: 0}],
            [at(14), {...EXPR.quietTears, gazeX: 0.6, tears: 0.6, sorrow: 0.6}],
          ])}
          headTurn={0.5}
          pose={{l: {x: -40, y: -380, hand: 'fist', front: true}, r: {u: 8, f: 3}}}
          seed={2}
        />
      </g>
    );
  }

  // ------------------------------------------------------------------ the homestead
  if (t < at(2)) {
    // weeks and years: the sky cycles day → night quickly while the house stays the same
    const k = (t / at(2)) * 3;
    const phase = k % 1;
    const sky = phase < 0.4 ? 'day' : phase < 0.65 ? 'evening' : 'night';
    return (
      <g>
        <Homestead t={t} era={t / at(2) * 0.15} sky={sky} lamp={sky !== 'day'} />
        {sky === 'night' && <Light mode="night" />}
        {sky === 'evening' && <Light mode="evening" />}
        {sky !== 'day' && <Glow x={1385} y={600} r={220} t={t} />}
        {/* the children on the veranda, frightened by shouting inside */}
        <Character who="hasanKid" uid="s5-h0" x={1500} y={800} scale={0.5} expr={{...EXPR.scared, gazeX: -0.7}} headTurn={-0.4} pose={{l: {x: 60, y: -350, hand: 'relaxed', front: true}, r: {u: 6, f: 3}}} seed={2} />
        <Character who="mitu" uid="s5-m0" x={1590} y={805} scale={0.5} expr={{...EXPR.cry, gazeX: -0.7}} seed={3} pose={{l: {x: -60, y: -260, hand: 'hold', front: true}, r: {u: 6, f: 3, prop: 'doll'}}} />
      </g>
    );
  }
  // lines 4–5: playing in the yard until their father's sandals are heard
  const rahimIn = kf(t, [
    [at(5, 0.35), 0],
    [end(5) + 0.4, 1],
  ]);
  const frozen = t > at(5, 0.3);
  const schoolPart = t > at(6) - 0.3;
  if (!schoolPart) {
    return (
      <g>
        <Homestead t={t} era={0.15} sky="evening" fire={1} />
        <Light mode="evening" amount={0.7} />
        <Character
          who="hasanKid"
          uid="s5-h1"
          x={frozen ? 760 : 760 + Math.sin(t * 1.6) * 90}
          y={960}
          scale={0.64}
          expr={frozen ? {...EXPR.scared, gazeX: 0.9} : EXPR.laugh}
          headTurn={frozen ? 0.6 : 0}
          walk={frozen ? undefined : {phase: t * 8, amount: 1}}
          pose={frozen ? {l: {x: -110, y: -360, hand: 'relaxed', front: true}, r: {u: 6, f: 3}} : undefined}
          seed={2}
        />
        <Character
          who="mitu"
          uid="s5-m1"
          x={frozen ? 650 : 600}
          y={975}
          scale={0.62}
          expr={frozen ? {...EXPR.scared, gazeX: 0.9, tears: 0.3} : EXPR.laugh}
          headTurn={0.5}
          pose={frozen ? {l: {x: 60, y: -300, hand: 'hold', front: true}, r: {x: 70, y: -260, hand: 'hold', front: true}} : {l: {x: -90, y: -420 + Math.sin(t * 5) * 30, hand: 'open', front: true}, r: {x: 90, y: -420 - Math.sin(t * 5) * 30, hand: 'open', front: true}}}
          seed={3}
        />
        {rahimIn > 0 && (
          <Character who="rahim" uid="s5-r1" x={2000 - 450 * rahimIn} y={880} scale={0.62} expr={{...EXPR.angry, mouthOpen: 0, gazeX: -0.8}} headTurn={-0.5} walk={rahimIn < 1 ? {phase: t * 6, amount: 1} : undefined} seed={1} />
        )}
      </g>
    );
  }
  // lines 6–12: Hasan back from school asks his mother for a bicycle
  const hopeful = kfExpr(t, [
    [0, {...EXPR.smile, gazeX: 0.9}],
    [at(7), {...EXPR.smile, eyeOpen: 1.1, gazeX: 0.9, gazeY: -0.3}],
    [at(10, 0.6), {...EXPR.sad, gazeX: 0.6, gazeY: 0.6}],
    [at(12), {...EXPR.sad, gazeX: 0.3, gazeY: 1, sorrow: 0.6}],
  ]);
  const comeIn = kf(t, [
    [at(6) - 0.3, 0],
    [at(6, 0.8), 1],
  ]);
  return (
    <g>
      <Homestead t={t} era={0.2} sky="day" />
      {/* Amena sits on the veranda edge sorting rice in a bowl */}
      <Character
        who="amena"
        uid="s5-a"
        x={1250}
        y={905}
        scale={0.64}
        sit
        expr={kfExpr(t, [
          [0, {...EXPR.calm, gazeX: -0.9, gazeY: 0.4}],
          [at(7), {...EXPR.calm, gazeX: -0.9}],
          [at(9), {...EXPR.sad, gazeX: -0.9}],
          [at(12), {...EXPR.sad, gazeX: -0.9, gazeY: 0.4, sorrow: 0.5}],
        ])}
        headTurn={-0.5}
        talking={talks('amena', t)}
        pose={
          t > at(10) - 0.2 && t < end(10) + 0.3
            ? {l: {x: -60, y: -230, hand: 'hold', prop: 'bowl', front: true}, r: {x: 150, y: -560, hand: 'open', front: true}} // "tell your father" — a gesture toward the bazaar
            : {l: {x: -60, y: -230, hand: 'hold', prop: 'bowl', front: true}, r: {x: 10 + Math.sin(t * 4) * 18, y: -260, hand: 'relaxed', front: true}}
        }
        seed={5}
      />
      <Character
        who="hasanKid"
        uid="s5-h3"
        x={300 + (930 - 300) * comeIn}
        y={985}
        scale={0.66}
        expr={hopeful}
        headTurn={0.5}
        headTilt={t > at(11) ? 6 : 0}
        talking={talks('hasanKid', t)}
        walk={comeIn < 1 ? {phase: t * 7, amount: 1} : undefined}
        pose={
          t > at(7) && t < end(8) + 0.2
            ? {l: {x: -30, y: -340, hand: 'hold', front: true}, r: {x: 30, y: -340, hand: 'hold', front: true}} // hands together, asking
            : {l: {u: 8, f: 3, prop: 'bag'}, r: {u: 8, f: 3}}
        }
        seed={2}
      />
      {t < at(7) && comeIn < 1 && <SchoolBag x={300 + (930 - 300) * comeIn - 40} y={760} s={0.5} />}
    </g>
  );
};

const shots: ShotDef[] = [
  {from: 0, a: {x: 1200, y: 560, z: 1.05}, b: {x: 1450, y: 600, z: 1.5}}, // time passes; the children on the veranda
  {from: at(2) - 0.2, world: 'road', a: {x: 1100, y: 640, z: 1.15}, b: {x: 1000, y: 650, z: 1.2}}, // other fathers come home
  {from: at(3) - 0.1, world: 'road', a: {x: 1050, y: 680, z: 1.6}, b: {x: 700, y: 680, z: 1.35}}, // a chocolate, hand in hand
  {from: at(4) - 0.2, a: {x: 900, y: 600, z: 1.3}, b: {x: 820, y: 640, z: 1.55}}, // Hasan and Mitu playing
  {from: at(5, 0.35), a: {x: 1250, y: 580, z: 1.05}, b: {x: 1250, y: 580, z: 1.1}}, // sandals in the yard
  {from: at(5, 0.7), a: {x: 700, y: 700, z: 2.2}, b: {x: 700, y: 700, z: 2.4}}, // laughter stops
  {from: at(6) - 0.3, a: {x: 900, y: 600, z: 1.25}, b: {x: 1050, y: 640, z: 1.45}}, // back from school
  {from: at(7) - 0.1, a: {x: 930, y: 600, z: 2.3}, b: {x: 930, y: 600, z: 2.5}}, // asking for a bicycle
  {from: at(9) - 0.1, a: {x: 1240, y: 590, z: 2.4}, b: {x: 1240, y: 585, z: 2.55}}, // "tell your father"
  {from: at(11) - 0.1, a: {x: 930, y: 610, z: 2.7}, b: {x: 930, y: 610, z: 3.0}}, // "I don't need a bicycle"
  {from: at(13) - 0.3, world: 'bicycle', a: {x: 900, y: 640, z: 1.2}, b: {x: 800, y: 650, z: 1.3}}, // Rakib's bicycle passes
  {from: at(14) - 0.1, world: 'bicycle', a: {x: 470, y: 620, z: 2.6}, b: {x: 470, y: 615, z: 3.0}}, // Hasan learns to bury his wishes
];

export const S05_SECONDS = T.dur;

export const S05: React.FC = () => <SceneShell id={5} World={World} shots={shots} />;
