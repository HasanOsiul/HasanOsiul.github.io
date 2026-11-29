import React from 'react';
import {Character} from '../char/Character';
import {EXPR} from '../char/expressions';
import {Homestead} from '../bg/Village';
import {Bazaar} from '../bg/Interiors';
import {SceneShell, timing, kf, kfExpr, Light, Glow, ShotDef} from './kit';
import {theme} from '../theme';

const T = timing(3);
const {at, end, talks} = T;
const cyc = (t: number, period: number, phase = 0) => (1 - Math.cos(((t + phase) / period) * Math.PI * 2)) / 2;

const Plate: React.FC<{x: number; y: number; s?: number; tilt?: number}> = ({x, y, s = 1, tilt = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={64} ry={17} fill="#dfe3e6" stroke={theme.ink} strokeWidth={3} />
    <ellipse cx={-6} cy={-3} rx={30} ry={8} fill="#fbf7ee" />
    <ellipse cx={24} cy={-2} rx={14} ry={5} fill="#c98a3a" />
  </g>
);

const World: React.FC<{t: number; world?: string}> = ({t, world}) => {
  if (world === 'teastall') {
    // Rahim laughing with friends at the tea stall
    const sip = kf(t, [
      [0, 0],
      [2.2, 0],
      [3.0, 1],
      [3.8, 0],
    ]);
    return (
      <g>
        <Bazaar t={t} />
        <Character who="shopkeeper" uid="s3-sk" x={260} y={770} scale={0.6} expr={EXPR.laugh} pose={{l: {u: 6, f: -40}, r: {x: 110, y: -430, hand: 'hold', prop: 'glass', front: true}}} seed={6} />
        <rect x={0} y={560} width={440} height={220} fill="#8a6440" stroke={theme.ink} strokeWidth={4} />
        <Character
          who="rahim"
          uid="s3-r1"
          x={640}
          y={1010}
          scale={0.7}
          expr={kfExpr(t, [
            [0, EXPR.laugh],
            [at(1, 0.6), {...EXPR.smile, gazeX: 0.7}],
          ])}
          headTurn={0.4}
          talking={t > at(1, 0.15) && t < at(1, 0.55)}
          pose={{l: {u: 8, f: 4}, r: {x: 60 + -60 * sip, y: -560 - 230 * sip, hand: 'hold', prop: 'cup', front: true}}}
          seed={1}
        />
        <Character
          who="neighbor"
          uid="s3-nb"
          x={940}
          y={1020}
          scale={0.7}
          expr={kfExpr(t, [
            [0, {...EXPR.smile, gazeX: -0.7}],
            [at(1, 0.6), {...EXPR.laugh, gazeX: -0.7}],
          ])}
          headTurn={-0.4}
          talking={t < at(1, 0.15) || t > at(1, 0.6)}
          pose={{l: {x: -150 + Math.sin(t * 3) * 25, y: -560, hand: 'open', front: true}, r: {u: 8, f: 4}}}
          seed={4}
        />
      </g>
    );
  }

  // ------------------------------------------------------------------ the homestead
  const evening = t > at(5) - 0.4;
  const sky = evening ? 'evening' : 'day';
  // quarrel montage (lines 3–4) happens on the veranda
  const montage = t < at(5) - 0.4;

  if (montage) {
    const salt = t < at(4) - 0.2;
    return (
      <g>
        <Homestead t={t} era={0} sky="day" />
        {salt ? (
          <>
            {/* too much salt: he pushes the plate away */}
            <Character
              who="rahim"
              uid="s3-rm"
              x={1250}
              y={900}
              scale={0.64}
              sit="floor"
              expr={kfExpr(t, [
                [0, EXPR.angry],
                [at(3, 0.3), {...EXPR.shout, gazeX: 0.8}],
              ])}
              headTurn={0.5}
              talking={t > at(3, 0.3)}
              pose={{l: {x: -40, y: -60, hand: 'relaxed', front: true}, r: {x: kf(t, [[at(3, 0.2), 60], [at(3, 0.45), 200]]), y: -60, hand: 'open', front: true}}}
              seed={1}
            />
            <Plate x={1250 + 0.64 * kf(t, [[at(3, 0.2), 60], [at(3, 0.45), 200]])} y={880} s={0.7} tilt={kf(t, [[at(3, 0.3), 0], [at(3, 0.45), 8]])} />
            <Character who="amena" uid="s3-am" x={1580} y={900} scale={0.64} sit="floor" expr={{...EXPR.scared, gazeX: -0.8}} headTurn={-0.6} pose={{l: {x: -70, y: -170, hand: 'hold', prop: 'bowl', front: true}, r: {x: 60, y: -330, hand: 'relaxed', front: true}}} seed={5} />
          </>
        ) : (
          <>
            {/* asking for money for the household: he refuses angrily */}
            <Character
              who="amena"
              uid="s3-am2"
              x={1560}
              y={980}
              scale={0.66}
              expr={{...EXPR.worried, gazeX: -0.8}}
              headTurn={-0.6}
              talking={t < at(4, 0.4)}
              pose={{l: {u: 6, f: 3}, r: {x: -40, y: -520, hand: 'palm', front: true}}}
              seed={5}
            />
            <Character
              who="rahim"
              uid="s3-rm2"
              x={1220}
              y={980}
              scale={0.68}
              expr={{...EXPR.shout, gazeX: 0.8}}
              headTurn={0.5}
              talking={t > at(4, 0.4)}
              pose={{l: {u: 8, f: 4, hand: 'fist'}, r: {x: 200 + Math.sin(t * 9) * 12, y: -720, hand: 'point', front: true}}}
              seed={1}
            />
          </>
        )}
      </g>
    );
  }

  // evening: Rahim comes home (line 5), sits on the veranda (6–7), Amena cooks (8–9)
  const walkIn = kf(t, [
    [at(5), 0],
    [end(5), 1],
  ]);
  const sitting = t > end(5) + 0.1 && t < at(11) - 0.3;
  const standUp = t >= at(11) - 0.3;
  const rahimX = sitting ? 1230 : standUp ? kf(t, [[at(11) - 0.3, 1230], [at(12), 560]]) : 2100 - (2100 - 1230) * walkIn;
  const rahimExpr = kfExpr(t, [
    [0, {...EXPR.tired}],
    [at(6), {...EXPR.angry, mouthOpen: 0, gazeX: -0.8}],
    [at(10), {...EXPR.angry, browIn: 13, gazeX: -0.8}],
    [at(11), {...EXPR.shout, gazeX: -0.9}],
    [at(12), {...EXPR.shout, gazeX: -0.9}],
  ]);
  // Amena stirring at the clay stove, sitting on a low stool (pira)
  const stir = cyc(t, 1.4);
  const amenaStands = t > at(11) + 0.4;
  const amenaExpr = kfExpr(t, [
    [0, {...EXPR.tired, gazeX: 0.6}],
    [at(9), {...EXPR.calm, gazeX: 0.9}],
    [at(11), {...EXPR.scared, gazeX: 0.9}],
    [at(12, 0.4), {...EXPR.scared, eyeOpen: 1.25, gazeX: 0.9, gazeY: -0.4}],
  ]);
  // the raised hand (line 12) — the camera cuts away before it falls
  const raise = kf(t, [
    [at(12, 0.35), 0],
    [at(12, 0.7), 1],
  ], theme.easing.out);
  const walking = !sitting && !standUp && walkIn < 1;
  const walkingToKitchen = standUp && t < at(12);
  return (
    <g>
      <Homestead t={t} era={0} sky={sky} fire={1} lamp />
      <Character
        who="amena"
        uid="s3-ak"
        x={amenaStands ? 340 : 300}
        y={790}
        scale={0.6}
        sit={!amenaStands}
        expr={amenaExpr}
        headTurn={amenaStands ? 0.6 : 0.3}
        talking={talks('amena', t)}
        pose={
          amenaStands
            ? {l: {u: 6, f: 3}, r: {x: 60, y: -560 - 60 * raise, hand: 'open', front: true}}
            : {l: {x: -190 + stir * 40, y: -250 + stir * 15, hand: 'hold', front: true}, r: {u: 8, f: -40}}
        }
        seed={5}
      />
      <Character
        who="rahim"
        uid="s3-rh"
        x={rahimX}
        y={sitting ? 905 : standUp ? kf(t, [[at(11) - 0.3, 960], [at(12), 850]]) : 960}
        scale={0.66}
        sit={sitting}
        flip={false}
        expr={rahimExpr}
        talking={talks('rahim', t)}
        headTurn={sitting ? -0.6 : -0.5}
        walk={walking || walkingToKitchen ? {phase: t * 6.5, amount: 1} : undefined}
        pose={
          standUp && t > at(12, 0.3)
            ? {l: {x: -150, y: -880 - 280 * raise, hand: 'open', front: true}, r: {u: 10, f: 4, hand: 'fist'}}
            : standUp
              ? {l: {x: -230, y: -720 + Math.sin(t * 8) * 10, hand: 'point', front: true}, r: {u: 8, f: 4, hand: 'fist'}}
              : sitting && t < at(7)
                ? {l: {x: -60, y: -780, hand: 'hold', front: true}, r: {u: 8, f: -20}} // wiping his face with the gamchha
                : undefined
        }
        seed={1}
      />
      <Light mode="evening" amount={kf(t, [[at(5) - 0.4, 0.6], [end(5), 1.15]])} />
      <Glow x={160} y={650} r={260} t={t} flicker={1} />
      <Glow x={1385} y={600} r={220} t={t} color="255,200,120" />
    </g>
  );
};

const shots: ShotDef[] = [
  {from: 0, world: 'teastall', a: {x: 520, y: 600, z: 1.25}, b: {x: 600, y: 590, z: 1.35}}, // friendly outside
  {from: at(2) - 0.3, a: {x: 1500, y: 560, z: 1.25}, b: {x: 1380, y: 560, z: 1.3}}, // ...a different man at home
  {from: at(3) - 0.2, a: {x: 1420, y: 640, z: 1.9}, b: {x: 1400, y: 640, z: 2.0}}, // too much salt
  {from: at(4) - 0.2, a: {x: 1390, y: 610, z: 1.7}, b: {x: 1390, y: 600, z: 1.85}}, // money
  {from: at(5) - 0.4, a: {x: 1300, y: 560, z: 1.0}, b: {x: 1150, y: 560, z: 1.05}}, // evening, he comes home
  {from: at(6) - 0.1, a: {x: 1230, y: 560, z: 2.2}, b: {x: 1230, y: 555, z: 2.35}}, // "ভাত দাও"
  {from: at(8) - 0.2, a: {x: 230, y: 560, z: 2.0}, b: {x: 250, y: 560, z: 2.15}}, // Amena at the stove
  {from: at(10) - 0.1, a: {x: 1230, y: 520, z: 2.6}, b: {x: 1230, y: 515, z: 2.9}}, // his anger rises
  {from: at(11) - 0.3, a: {x: 900, y: 560, z: 1.15}, b: {x: 640, y: 560, z: 1.35}}, // he goes for her
  {from: at(12, 0.3), a: {x: 420, y: 420, z: 2.3}, b: {x: 425, y: 405, z: 2.5}}, // her face, his raised hand
];

export const S03_SECONDS = T.dur;

export const S03: React.FC = () => (
  <SceneShell
    id={3}
    World={World}
    shots={shots}
    overlay={(t) => {
      // cut to black the instant before the blow lands
      const cut = t > at(12, 0.78) ? 1 : 0;
      return <div style={{position: 'absolute', inset: 0, background: '#0b0705', opacity: cut}} />;
    }}
  />
);
