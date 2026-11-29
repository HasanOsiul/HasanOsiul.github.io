import React from 'react';
import {Character} from '../char/Character';
import {EXPR} from '../char/expressions';
import {Homestead} from '../bg/Village';
import {Bazaar} from '../bg/Interiors';
import {SceneShell, timing, kf, kfExpr, Light, ShotDef} from './kit';
import {theme} from '../theme';

const T = timing(2);
const {at, end} = T;

/** 0..1..0 smooth cycle (for repeated hand motions like eating). */
const cyc = (t: number, period: number, phase = 0) => (1 - Math.cos(((t + phase) / period) * Math.PI * 2)) / 2;

const Plate: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={64} ry={17} fill="#dfe3e6" stroke={theme.ink} strokeWidth={3} />
    <ellipse cx={-6} cy={-3} rx={30} ry={8} fill="#fbf7ee" />
    <ellipse cx={24} cy={-2} rx={14} ry={5} fill="#c98a3a" />
  </g>
);

const World: React.FC<{t: number; world?: string}> = ({t, world}) => {
  if (world === 'bazaar') {
    // Rahim, friendly at his shop, hands a packet to a customer
    const reach = kf(t, [
      [at(2), 0],
      [at(2, 0.35), 1],
      [at(2, 0.75), 1],
      [end(2), 0.2],
    ]);
    return (
      <g>
        <Bazaar t={t} />
        <Character
          who="rahim"
          uid="s2-rb"
          x={1000}
          y={770}
          scale={0.6}
          expr={{...EXPR.smile, gazeX: 0.6}}
          headTurn={0.5}
          pose={{l: {x: -110, y: -330, hand: 'palm', front: true}, r: {x: 150 + 170 * reach, y: -420 - 30 * reach, hand: 'hold', prop: 'notebook', front: true}}}
          seed={1}
        />
        {/* counter in front of Rahim */}
        <rect x={620} y={590} width={760} height={200} fill="#8a6440" stroke={theme.ink} strokeWidth={4} />
        <Character
          who="neighbor"
          uid="s2-nb"
          x={1480}
          y={1010}
          scale={0.7}
          expr={{...EXPR.smile, gazeX: -0.7}}
          headTurn={-0.5}
          talking={t > at(2, 0.1) && t < at(2, 0.4)}
          pose={{l: {x: -150 - 60 * reach, y: -600 + 20 * reach, hand: reach > 0.6 ? 'hold' : 'open', front: true}, r: {u: 6, f: 3}}}
          seed={4}
        />
      </g>
    );
  }
  if (world === 'dream') {
    // Amena's simple dream: the family eating together on the veranda, everyone smiling
    const e = (who: number) => cyc(t, 2.6, who * 0.9);
    const eatPose = (k: number, mouthY: number, plateX: number) => ({
      l: {x: -60, y: -40, hand: 'relaxed' as const, front: true},
      r: {x: plateX + (0 - plateX) * k, y: -40 + (mouthY + 40) * k, hand: 'hold' as const, front: true},
    });
    return (
      <g>
        <Homestead t={t} era={0} sky="day" />
        <rect x={880} y={740} width={1100} height={60} fill="#b99a74" />
        <rect x={880} y={790} width={1100} height={300} fill="#c9a874" />
        {/* a mat (pati) on the ground */}
        <path d="M 980 800 L 1900 800 L 1960 1040 L 920 1040 Z" fill="#d8b36a" stroke={theme.ink} strokeWidth={3} />
        {Array.from({length: 12}).map((_, i) => (
          <line key={i} x1={990 + i * 78} y1={802} x2={940 + i * 86} y2={1038} stroke="#b8924a" strokeWidth={3} />
        ))}
        <Character who="rahim" uid="s2-dr" x={1150} y={960} scale={0.62} sit="floor" expr={EXPR.smile} headTurn={0.3} pose={eatPose(e(0), -440, 50)} seed={1} />
        <Plate x={1185} y={985} s={0.7} />
        <Character who="hasanKid" uid="s2-dh" x={1400} y={985} scale={0.62} sit="floor" expr={EXPR.laugh} pose={eatPose(e(1), -300, 30)} seed={2} />
        <Plate x={1420} y={1005} s={0.55} />
        <Character who="mitu" uid="s2-dm" x={1560} y={995} scale={0.62} sit="floor" expr={EXPR.smile} headTurn={-0.3} pose={eatPose(e(2), -240, 20)} seed={3} />
        <Plate x={1575} y={1012} s={0.5} />
        <Character
          who="amena"
          uid="s2-da"
          x={1750}
          y={960}
          scale={0.62}
          sit="floor"
          expr={{...EXPR.smile, gazeX: -0.8}}
          headTurn={-0.6}
          pose={{l: {x: -120, y: -150, hand: 'hold', prop: 'bowl', front: true}, r: {x: -150 + Math.sin(t * 1.4) * 20, y: -260, hand: 'hold', front: true}}}
          seed={5}
        />
      </g>
    );
  }
  // the homestead, thirty years ago
  const kidRun = Math.sin(t * 1.1);
  const amenaDream = t > at(7) - 0.5;
  return (
    <g>
      <Homestead t={t} era={0} sky={t > at(10) - 0.3 ? 'evening' : 'day'} />
      {/* Hasan (7) plays with Mitu (4) near the guava tree */}
      <Character
        who="hasanKid"
        uid="s2-hk"
        x={760 + kidRun * 120}
        y={960}
        scale={0.62}
        expr={EXPR.laugh}
        walk={{phase: t * 7, amount: 1}}
        headTurn={kidRun > 0 ? -0.5 : 0.5}
        seed={2}
      />
      <Character who="mitu" uid="s2-mk" x={560} y={990} scale={0.6} expr={{...EXPR.laugh, gazeX: 0.8}} headTurn={0.5} seed={3} />
      {/* Amena at the veranda */}
      <Character
        who="amena"
        uid="s2-am"
        x={1470}
        y={800}
        scale={0.56}
        expr={kfExpr(t, [
          [0, {...EXPR.smile, gazeX: -0.6}],
          [at(10), {...EXPR.sad, gazeX: -0.2, gazeY: 0.5}],
        ])}
        headTurn={-0.4}
        pose={amenaDream ? {l: {x: -20, y: -560, hand: 'relaxed', front: true}, r: {x: 30, y: -580, hand: 'relaxed', front: true}} : undefined}
        seed={5}
      />
      {t > at(10) - 0.3 && <Light mode="evening" amount={kf(t, [[at(10) - 0.3, 0], [at(10) + 1.2, 1]])} />}
    </g>
  );
};

const shots: ShotDef[] = [
  {from: 0, a: {x: 700, y: 560, z: 1.0}, b: {x: 1100, y: 560, z: 1.06}}, // the village homestead
  {from: at(2) - 0.2, world: 'bazaar', a: {x: 1150, y: 560, z: 1.05}, b: {x: 1180, y: 560, z: 1.15}}, // Rahim's shop
  {from: at(3) - 0.1, a: {x: 700, y: 740, z: 1.7}, b: {x: 680, y: 740, z: 1.8}}, // the two children
  {from: at(5) - 0.2, a: {x: 600, y: 560, z: 1.15}, b: {x: 1300, y: 560, z: 1.1}}, // tin house, yard, guava tree
  {from: at(7) - 0.2, a: {x: 1470, y: 470, z: 2.4}, b: {x: 1470, y: 470, z: 2.6}}, // Amena dreams
  {from: at(8) - 0.2, world: 'dream', a: {x: 1450, y: 820, z: 1.55}, b: {x: 1450, y: 830, z: 1.7}}, // the dream
  {from: at(10) - 0.3, a: {x: 1470, y: 480, z: 2.2}, b: {x: 1470, y: 480, z: 2.4}}, // reality
];

export const S02_SECONDS = T.dur;

export const S02: React.FC = () => (
  <SceneShell
    id={2}
    World={World}
    shots={shots}
    overlay={(t) => {
      // the dream glows softly; reality is a little greyer
      const dream = t > at(8) - 0.2 && t < at(10) - 0.3;
      const grey = kf(t, [[at(10) - 0.3, 0], [at(10) + 1.5, 1]]);
      return (
        <>
          {dream && (
            <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(255,240,200,0) 45%, rgba(255,236,200,0.75) 100%)', mixBlendMode: 'screen'}} />
          )}
          <div style={{position: 'absolute', inset: 0, background: 'rgba(110,110,120,1)', mixBlendMode: 'saturation', opacity: grey * 0.55}} />
        </>
      );
    }}
  />
);
