import React from 'react';
import {Character} from '../char/Character';
import {EXPR} from '../char/expressions';
import {HouseRoom} from '../bg/Interiors';
import {SceneShell, timing, kf, kfExpr, ShotDef} from './kit';
import {theme} from '../theme';

const T = timing(4);
const {at, end, talks} = T;

// layout (world px): Mitu left, Hasan centre, Amena sits on the right when she comes in
const MITU = {x: 600, y: 945, s: 0.75};
const HASAN = {x: 770, y: 935, s: 0.75};
const AMENA = {x: 990, y: 935, s: 0.72};
/** convert a world point to a character's local space */
const local = (c: {x: number; y: number; s: number}, wx: number, wy: number) => ({x: (wx - c.x) / c.s, y: (wy - c.y) / c.s});

const World: React.FC<{t: number}> = ({t}) => {
  // Mitu's mouth in world space (she sits on the floor): used by Hasan's hand
  const mituMouth = {x: MITU.x + 4, y: MITU.y - 212 * MITU.s};
  const hasanMouth = {x: HASAN.x, y: HASAN.y - 338 * HASAN.s};
  const cover = kf(t, [
    [at(2, 0.2), 0],
    [at(2, 0.6), 1],
    [end(3) + 0.6, 1],
    [end(3) + 1.4, 0],
  ]);
  const mm = local(HASAN, mituMouth.x + 8, mituMouth.y);
  const rest = {x: -60, y: -80};

  // Amena comes in at line 4: walks from the door, then sits with them
  const enter = kf(t, [
    [at(4), 0],
    [at(4, 0.7), 1],
  ]);
  const amenaIn = t > at(4) - 0.2;
  const seated = t > at(4, 0.75);
  const feed = kf(t, [
    [at(8, 0.1), 0],
    [at(8, 0.55), 1],
    [end(8) + 0.4, 1],
  ]);
  const fm = local(AMENA, hasanMouth.x + 10, hasanMouth.y + 6);

  return (
    <g>
      <HouseRoom t={t} night />
      {/* doorway to the other room, faint light from the lamp there */}
      <rect x={1420} y={300} width={190} height={480} fill="#3a2a20" stroke={theme.ink} strokeWidth={5} />
      <rect x={1430} y={310} width={170} height={470} fill="rgba(255,190,110,0.25)" />
      <Character
        who="mitu"
        uid="s4-m"
        x={MITU.x}
        y={MITU.y}
        scale={MITU.s}
        sit="floor"
        expr={kfExpr(t, [
          [0, {...EXPR.scared, gazeX: 0.8}],
          [at(1), EXPR.cry],
          [at(4, 0.6), {...EXPR.quietTears, gazeX: 0.9, gazeY: 0, sorrow: 0.6}],
          [at(8), {...EXPR.sad, gazeX: 0.9, tears: 0.6}],
        ])}
        headTurn={0.4}
        pose={
          t > at(1) && t < at(2, 0.4)
            ? {l: {x: -22, y: -262, hand: 'fist', front: true}, r: {x: 22, y: -262, hand: 'fist', front: true}} // rubbing her eyes, crying
            : {l: {x: -36, y: -60, hand: 'relaxed', front: true}, r: {x: 36, y: -60, hand: 'relaxed', front: true}}
        }
        seed={3}
      />
      <Character
        who="hasanKid"
        uid="s4-h"
        x={HASAN.x}
        y={HASAN.y}
        scale={HASAN.s}
        sit="floor"
        expr={kfExpr(t, [
          [0, {...EXPR.scared, gazeX: 0.9, gazeY: -0.2}],
          [at(2), {...EXPR.scared, gazeX: -0.8}],
          [at(4, 0.4), {...EXPR.worried, gazeX: 0.9}],
          [at(6), {...EXPR.worried, gazeX: 0.9, gazeY: -0.3}],
          [at(8, 0.6), {...EXPR.sad, gazeX: 0.9, gazeY: 0.2, mouthOpen: 0.25}],
        ])}
        headTurn={t > at(4) ? 0.5 : t > at(2) ? -0.5 : 0.4}
        talking={talks('hasanKid', t)}
        pose={{
          // left hand gently covers his sister's mouth while he whispers
          l: {x: rest.x + (mm.x - rest.x) * cover, y: rest.y + (mm.y - rest.y) * cover, hand: cover > 0.5 ? 'palm' : 'relaxed', front: true},
          r: {x: 55, y: -80, hand: 'relaxed', front: true},
        }}
        seed={2}
      />
      {amenaIn && (
        <Character
          who="amena"
          uid="s4-a"
          x={seated ? AMENA.x : 1520 - (1520 - AMENA.x) * enter}
          y={seated ? AMENA.y : 930}
          scale={AMENA.s}
          sit={seated ? 'floor' : false}
          swollen={1}
          walk={!seated && enter < 1 ? {phase: t * 6, amount: 0.8} : undefined}
          expr={kfExpr(t, [
            [0, {...EXPR.quietTears, gazeY: 0.6, tears: 0.7}],
            [at(5), {...EXPR.sad, gazeX: -0.9, tears: 0.5}],
            [at(7), {...EXPR.sadSmile, gazeX: -0.9, tears: 0.5}],
          ])}
          headTurn={-0.5}
          talking={talks('amena', t)}
          pose={
            !seated
              ? {l: {u: 6, f: -40, hand: 'hold', prop: 'plate', front: true}, r: {x: 40, y: -790 + enter * 60, hand: 'relaxed', front: true}} // wiping her eyes as she comes in
              : {
                  l: {x: -60, y: -150, hand: 'hold', prop: 'plate', front: true},
                  r: {x: -40 + (fm.x + 40) * feed, y: -150 + (fm.y + 150) * feed, hand: 'hold', front: true},
                }
          }
          seed={5}
        />
      )}
    </g>
  );
};

const shots: ShotDef[] = [
  {from: 0, a: {x: 960, y: 560, z: 1.0}, b: {x: 820, y: 640, z: 1.2}}, // the children's room at night
  {from: at(1) - 0.1, a: {x: 640, y: 720, z: 2.4}, b: {x: 640, y: 715, z: 2.6}}, // Mitu starts to cry
  {from: at(2) - 0.1, a: {x: 690, y: 700, z: 2.1}, b: {x: 690, y: 700, z: 2.35}}, // Hasan covers her mouth
  {from: at(4) - 0.2, a: {x: 1000, y: 620, z: 1.25}, b: {x: 880, y: 650, z: 1.4}}, // Amena comes in
  {from: at(5) - 0.1, a: {x: 880, y: 650, z: 2.1}, b: {x: 880, y: 650, z: 2.3}}, // Hasan asks
  {from: at(7) - 0.1, a: {x: 985, y: 610, z: 2.8}, b: {x: 985, y: 605, z: 3.0}}, // her forced smile, swollen cheek
  {from: at(8, 0.2), a: {x: 870, y: 660, z: 2.0}, b: {x: 870, y: 660, z: 2.15}}, // she feeds him
];

export const S04_SECONDS = T.dur;

export const S04: React.FC = () => <SceneShell id={4} World={World} shots={shots} tint="rgba(255,180,110,1)" grade={0.12} vignette={0.6} />;
