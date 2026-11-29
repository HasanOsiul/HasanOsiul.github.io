import React from 'react';
import {Character} from '../char/Character';
import {Head} from '../char/Head';
import {HEADS} from '../char/cast';
import {EXPR} from '../char/expressions';
import {HouseRoom} from '../bg/Interiors';
import {Homestead} from '../bg/Village';
import {SceneShell, timing, kf, kfExpr, ShotDef} from './kit';
import {theme} from '../theme';

const T = timing(6);
const {at, end} = T;
const ink = theme.ink;
const cyc = (t: number, period: number, phase = 0) => (1 - Math.cos(((t + phase) / period) * Math.PI * 2)) / 2;

/** Children asleep on the cot under a kantha. */
const SleepingKids: React.FC<{t: number}> = ({t}) => {
  const b = Math.sin(t * 1.6) * 2;
  return (
    <g>
      <g transform={`translate(560 ${588 + b * 0.3}) rotate(-78) scale(0.5)`}>
        <Head id="s6-sh" spec={HEADS.hasanKid} expr={EXPR.closed} blink={0} talk={0} />
      </g>
      <g transform={`translate(690 ${596 + b * 0.3}) rotate(-80) scale(0.47)`}>
        <Head id="s6-sm" spec={HEADS.mitu} expr={EXPR.closed} blink={0} talk={0} />
      </g>
      {/* kantha quilt over them */}
      <path d={`M 590 ${600 + b} C 700 ${560 + b} 900 ${570 + b} 1120 600 L 1130 640 L 600 640 Z`} fill="#c26a5a" stroke={ink} strokeWidth={4} />
      {Array.from({length: 9}).map((_, i) => (
        <path key={i} d={`M ${640 + i * 52} ${600 + b * 0.5} l 22 4`} stroke="#f2d9b0" strokeWidth={3} strokeDasharray="4 4" />
      ))}
    </g>
  );
};

/** Cloth bundle (potli) she packed to leave. */
const Bundle: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -60 0 C -70 -60 -30 -90 0 -90 C 30 -90 70 -60 60 0 Z" fill="#7a8f5a" stroke={ink} strokeWidth={4} />
    <path d="M -14 -90 q 14 -30 28 0" fill="#7a8f5a" stroke={ink} strokeWidth={4} />
    <path d="M -40 -40 q 40 14 80 0" stroke="#5d6f42" strokeWidth={4} fill="none" />
  </g>
);

/** Clay coin bank (matir bank). */
const ClayBank: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -38 0 C -52 -40 -40 -84 0 -88 C 40 -84 52 -40 38 0 Z" fill="#c0703f" stroke={ink} strokeWidth={4} />
    <rect x={-14} y={-96} width={28} height={12} rx={4} fill="#a85c30" stroke={ink} strokeWidth={3} />
    <rect x={-10} y={-70} width={20} height={5} rx={2} fill="#3a2a20" />
  </g>
);

const World: React.FC<{t: number; world?: string}> = ({t, world}) => {
  if (world === 'day') {
    // saving coins, then a new notebook for Hasan (line 7); mending her own old sari (line 8)
    const coin = kf(t, [
      [at(7), 0],
      [at(7, 0.3), 1],
    ]);
    const give = kf(t, [
      [at(7, 0.45), 0],
      [at(7, 0.75), 1],
    ]);
    const mending = t > at(8) - 0.2;
    const sew = cyc(t, 1.1);
    return (
      <g>
        <HouseRoom t={t} night={false} />
        <ClayBank x={1060} y={930} />
        {!mending && coin < 1 && <circle cx={1060} cy={760 + 70 * coin} r={8} fill="#d9b44a" stroke={ink} strokeWidth={2} opacity={1 - coin} />}
        <Character
          who="amena"
          uid="s6-ad"
          x={880}
          y={935}
          scale={0.74}
          sit="floor"
          expr={kfExpr(t, [
            [0, {...EXPR.calm, gazeX: 0.8, gazeY: 0.6}],
            [at(7, 0.45), {...EXPR.smile, gazeX: 0.9}],
            [at(8) - 0.2, {...EXPR.tired, gazeY: 0.9}],
          ])}
          headTurn={mending ? 0 : 0.5}
          pose={
            mending
              ? {l: {x: -50, y: -110, hand: 'hold', front: true}, r: {x: 30 + sew * 60, y: -130 - sew * 90, hand: 'hold', front: true}}
              : give > 0
                ? {l: {x: -40, y: -110, hand: 'relaxed', front: true}, r: {x: 120 + 220 * give, y: -260 - 60 * give, hand: 'hold', prop: give < 0.95 ? 'notebook' : undefined, front: true}}
                : {l: {x: -40, y: -110, hand: 'relaxed', front: true}, r: {x: 230, y: -220 + 40 * coin, hand: 'point', front: true}}
          }
          seed={5}
        />
        {mending && (
          <g>
            {/* her old torn sari across her lap, with a needle and thread */}
            <path d="M 780 900 Q 880 880 980 905 L 990 945 Q 880 930 770 945 Z" fill="#9c5d6c" stroke={ink} strokeWidth={3} />
            <path d="M 870 902 l 22 10 l -14 6" stroke="#f1e6cf" strokeWidth={2.5} fill="none" />
            <line x1={900 + sew * 44} y1={840 - sew * 66} x2={880} y2={905} stroke="#e8e0cf" strokeWidth={1.5} />
          </g>
        )}
        {!mending && (
          <Character
            who="hasanKid"
            uid="s6-hd"
            x={1290}
            y={980}
            scale={0.72}
            expr={give > 0.5 ? {...EXPR.laugh, gazeX: -0.8} : {...EXPR.smile, gazeX: -0.8}}
            headTurn={-0.5}
            pose={{l: {x: -140 + 30 * give, y: -380 + 20 * give, hand: give > 0.9 ? 'hold' : 'open', prop: give > 0.95 ? 'notebook' : undefined, front: true}, r: {u: 8, f: 3}}}
            seed={2}
          />
        )}
        {mending && (
          <>
            {/* the children in neat clothes, ready for school */}
            <Character who="hasanKid" uid="s6-hm" x={1330} y={985} scale={0.72} expr={EXPR.smile} headTurn={-0.3} pose={{l: {u: 8, f: 3, prop: 'bag'}, r: {u: 8, f: 3}}} seed={2} />
            <Character who="mitu" uid="s6-mm" x={1500} y={990} scale={0.7} expr={EXPR.smile} headTurn={-0.3} pose={{l: {u: 6, f: 3}, r: {u: 6, f: 3}}} seed={3} />
          </>
        )}
      </g>
    );
  }
  if (world === 'morning') {
    // her one dream: that they stand on their own feet — the children walk to school
    const go = kf(t, [
      [at(9) - 0.3, 0],
      [end(9) + 0.8, 1],
    ], (x) => x);
    return (
      <g>
        <Homestead t={t} era={0.25} sky="day" />
        <Character who="amena" uid="s6-am" x={1450} y={800} scale={0.58} expr={{...EXPR.sadSmile, gazeX: -0.9, sorrow: 0.2}} headTurn={-0.5} pose={{l: {u: 6, f: 3}, r: {x: -40, y: -640, hand: 'open', front: true}}} seed={5} />
        <Character who="hasanKid" uid="s6-hk" x={1100 - 900 * go} y={980} scale={0.62} expr={EXPR.smile} headTurn={-0.3} walk={{phase: t * 7, amount: 1}} pose={{l: {u: 8, f: 3, prop: 'bag'}, r: {x: 110, y: -330, hand: 'hold', front: true}}} seed={2} />
        <Character who="mitu" uid="s6-mk" x={1270 - 900 * go} y={990} scale={0.6} expr={EXPR.smile} headTurn={-0.3} walk={{phase: t * 7 + 1, amount: 1}} pose={{l: {x: -110, y: -270, hand: 'hold', front: true}, r: {u: 6, f: 3}}} seed={3} />
      </g>
    );
  }
  // night: thinking of leaving, then staying
  const stays = t > at(6) - 0.3;
  const stroke = cyc(t, 2.2);
  return (
    <g>
      <HouseRoom t={t} night />
      <SleepingKids t={t} />
      {!stays && <Bundle x={1450} y={930} />}
      {!stays ? (
        <Character
          who="amena"
          uid="s6-an"
          x={1290}
          y={935}
          scale={0.76}
          sit="floor"
          swollen={0.5}
          expr={kfExpr(t, [
            [0, {...EXPR.sad, gazeX: 0.8, gazeY: 0.5}],
            [at(1), {...EXPR.quietTears, gazeX: 0, gazeY: 0.6, tears: 0.6}],
            [at(3), {...EXPR.sad, gazeY: 0.9}],
            [at(4), {...EXPR.quietTears, gazeX: -0.9, gazeY: 0.1, tears: 0.8}],
          ])}
          headTurn={t > at(4) ? -0.5 : 0.3}
          pose={
            t > at(3) && t < at(4)
              ? {l: {x: -90, y: -150, hand: 'palm', front: true}, r: {x: 90, y: -150, hand: 'palm', front: true}} // nothing of her own
              : {l: {x: -40, y: -120, hand: 'relaxed', front: true}, r: {x: 150, y: -120, hand: 'hold', front: true}}
          }
          seed={5}
        />
      ) : (
        <Character
          who="amena"
          uid="s6-an2"
          x={770}
          y={870}
          scale={0.72}
          sit
          swollen={0.5}
          expr={{...EXPR.sadSmile, gazeX: -0.8, gazeY: 0.6, tears: 0.6}}
          headTurn={-0.5}
          pose={{l: {x: -230 + stroke * 30, y: -390 + stroke * 8, hand: 'palm', front: true}, r: {x: 40, y: -230, hand: 'relaxed', front: true}}}
          seed={5}
        />
      )}
    </g>
  );
};

const shots: ShotDef[] = [
  {from: 0, a: {x: 1000, y: 600, z: 1.05}, b: {x: 1150, y: 650, z: 1.3}}, // night, a packed bundle
  {from: at(1) - 0.1, a: {x: 1290, y: 620, z: 2.6}, b: {x: 1290, y: 615, z: 2.9}}, // her parents are gone…
  {from: at(3) - 0.1, a: {x: 1290, y: 760, z: 2.0}, b: {x: 1290, y: 740, z: 2.1}}, // nothing of her own
  {from: at(4) - 0.1, a: {x: 820, y: 600, z: 1.6}, b: {x: 760, y: 610, z: 1.8}}, // the sleeping children
  {from: at(6) - 0.3, a: {x: 700, y: 600, z: 1.9}, b: {x: 700, y: 600, z: 2.1}}, // so she stayed
  {from: at(7) - 0.2, world: 'day', a: {x: 1050, y: 700, z: 1.7}, b: {x: 1080, y: 690, z: 1.8}}, // coins → notebook
  {from: at(8) - 0.2, world: 'day', a: {x: 1100, y: 720, z: 1.45}, b: {x: 920, y: 760, z: 1.9}}, // mending her old sari
  {from: at(9) - 0.3, world: 'morning', a: {x: 1000, y: 600, z: 1.1}, b: {x: 1200, y: 560, z: 1.3}}, // her dream
];

export const S06_SECONDS = T.dur;

export const S06: React.FC = () => <SceneShell id={6} World={World} shots={shots} />;
