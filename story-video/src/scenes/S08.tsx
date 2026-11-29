import React from 'react';
import {Character} from '../char/Character';
import {EXPR} from '../char/expressions';
import {Bazaar, GoldShop} from '../bg/Interiors';
import {Stool} from '../bg/Hospital';
import {Ward, RestingHand} from './hospital';
import {SceneShell, timing, kf, kfExpr, Light, Glow, ShotDef} from './kit';
import {theme} from '../theme';

const T = timing(8);
const {at, end} = T;
const cyc = (t: number, period: number, phase = 0) => (1 - Math.cos(((t + phase) / period) * Math.PI * 2)) / 2;

const World: React.FC<{t: number; world?: string}> = ({t, world}) => {
  if (world === 'bazaar') {
    // an ordinary noon… then Rahim falls ill
    const pain = kf(t, [
      [at(2, 0.3), 0],
      [at(2, 0.6), 1],
    ]);
    const fall = kf(t, [
      [at(2, 0.65), 0],
      [at(2, 0.95), 1],
    ], theme.easing.in);
    const rush = kf(t, [
      [at(2, 0.8), 0],
      [at(3, 0.5), 1],
    ]);
    const carry = t > at(5) - 0.3;
    const walk = kf(t, [
      [at(5) - 0.3, 0],
      [end(5) + 0.5, 1],
    ], (x) => x);
    if (carry) {
      // the bazaar men carry him away, his arms over their shoulders
      const cx = 1100 - 900 * walk;
      return (
        <g>
          <Bazaar t={t} old />
          <Character who="shopkeeper" uid="s8-c1" x={cx - 150} y={1000} scale={0.68} expr={{...EXPR.worried, gazeX: 0.6}} headTurn={0.3} walk={{phase: t * 6, amount: 1}} pose={{l: {u: 8, f: 3}, r: {x: 140, y: -560, hand: 'hold', front: true}}} seed={6} />
          <Character who="rahimOld" uid="s8-c2" x={cx} y={1015} scale={0.66} expr={{...EXPR.closed, browIn: -6, smile: -0.5, mouthOpen: 0.15}} headTilt={14} gamchha={false} pose={{l: {x: -190, y: -690, hand: 'relaxed', front: true}, r: {x: 190, y: -690, hand: 'relaxed', front: true}}} seed={1} />
          <Character who="neighbor" uid="s8-c3" x={cx + 150} y={1000} scale={0.68} expr={{...EXPR.worried, gazeX: -0.6}} headTurn={-0.3} walk={{phase: t * 6 + 1, amount: 1}} pose={{l: {x: -140, y: -560, hand: 'hold', front: true}, r: {u: 8, f: 3}}} seed={4} />
        </g>
      );
    }
    return (
      <g>
        <Bazaar t={t} old />
        <Stool x={700} y={900} />
        <g transform={`rotate(${84 * fall} 700 1010) translate(0 ${-30 * fall})`}>
          <Character
            who="rahimOld"
            uid="s8-r"
            x={700}
            y={1010}
            scale={0.66}
            sit={fall < 0.5}
            gamchha
            expr={kfExpr(t, [
              [0, {...EXPR.calm, gazeX: -0.3}],
              [at(2, 0.3), {...EXPR.worried, gazeX: 0}],
              [at(2, 0.5), {...EXPR.cry, tears: 0, sorrow: 0.3, eyeOpen: 0.5, mouthOpen: 0.4}],
              [at(2, 0.9), {...EXPR.closed, browIn: -8, smile: -0.6, mouthOpen: 0.35}],
              [at(3, 0.5), {...EXPR.tired, eyeOpen: 0.35, smile: -0.7, mouthOpen: 0.3, gazeX: 0.5}],
            ])}
            talking={t > at(4) && t < end(4)}
            pose={
              pain > 0
                ? {l: {x: -10, y: -560 + 120 * (1 - pain), hand: 'fist', front: true}, r: {x: 60, y: -820 * pain + -300 * (1 - pain), hand: 'open', front: true}}
                : {l: {x: -40, y: -220, hand: 'relaxed', front: true}, r: {u: 12, f: 2, prop: 'stick'}}
            }
            seed={1}
          />
        </g>
        {rush > 0 && (
          <>
            <Character who="neighbor" uid="s8-n" x={1700 - 220 * rush} y={1060} scale={0.7} sit={rush >= 1 ? 'floor' : false} expr={{...EXPR.scared, gazeX: -0.8, gazeY: 0.5}} headTurn={-0.5} walk={rush < 1 ? {phase: t * 9, amount: 1.2} : undefined} pose={rush >= 1 ? {l: {x: -190, y: -130, hand: 'palm', front: true}, r: {x: -60, y: -150, hand: 'palm', front: true}} : {l: {u: 8, f: 3}, r: {u: 8, f: 3}}} seed={4} />
            <Character who="shopkeeper" uid="s8-s" x={300 + 250 * rush} y={930} scale={0.6} expr={{...EXPR.scared, gazeX: 0.8, gazeY: 0.5}} headTurn={0.5} walk={rush < 1 ? {phase: t * 9, amount: 1.2} : undefined} talking={rush >= 1} pose={{l: {u: 8, f: 3}, r: {x: 160, y: -650, hand: 'open', front: true}}} seed={6} />
          </>
        )}
      </g>
    );
  }
  if (world === 'gold') {
    // she sells her mother's earrings
    const hand = kf(t, [
      [at(15, 0.35), 0],
      [at(15, 0.65), 1],
    ]);
    const sold = t > at(15, 0.7);
    return (
      <g>
        <GoldShop t={t} />
        <Character who="jeweller" uid="s8-j" x={1250} y={780} scale={0.62} expr={{...EXPR.calm, gazeX: -0.6, gazeY: 0.5}} headTurn={-0.4} pose={{l: {x: -230 + 60 * (1 - hand), y: -470, hand: sold ? 'hold' : 'open', prop: sold ? 'earrings' : undefined, front: true}, r: {x: 140, y: -410, hand: 'relaxed', front: true}}} seed={11} />
        <rect x={250} y={560} width={1400} height={240} fill="rgba(190,225,235,0.55)" stroke={theme.ink} strokeWidth={5} />
        <Character
          who="amenaOld"
          uid="s8-ag"
          x={760}
          y={1060}
          scale={0.74}
          earrings={!sold && t < at(15, 0.2)}
          expr={kfExpr(t, [
            [0, {...EXPR.sad, gazeX: 0.8, sorrow: 0.6}],
            [at(15, 0.6), {...EXPR.quietTears, gazeX: 0.8, gazeY: 0.2, tears: 0.8}],
          ])}
          headTurn={0.5}
          pose={
            t < at(15, 0.3)
              ? {l: {x: -78, y: -830, hand: 'hold', front: true}, r: {x: 78, y: -830, hand: 'hold', front: true}} // taking them off her ears
              : {l: {x: -40, y: -480, hand: 'relaxed', front: true}, r: {x: 150 + 160 * hand, y: -560, hand: sold ? 'open' : 'hold', prop: !sold ? 'earrings' : undefined, front: true}}
          }
          seed={5}
        />
      </g>
    );
  }
  if (world === 'memory') {
    // her mother's last gift, on her wedding day
    return (
      <g>
        <GoldShop t={t} />
        <rect x={-400} y={-200} width={2800} height={1500} fill="#c9a27a" />
        <Character who="amena" uid="s8-ym" x={960} y={1300} scale={1.2} expr={{...EXPR.smile, gazeX: 0.2}} earrings seed={5} pose={{l: {x: 70, y: -800, hand: 'relaxed', front: true}, r: {u: 6, f: 3}}} />
      </g>
    );
  }

  // ------------------------------------------------------------------ the hospital
  const night = t > at(11) - 0.3 && t < at(14) - 0.3;
  const care = t > at(12) - 0.2 && t < at(13) - 0.2;
  const careStep = care ? Math.min(2, Math.floor(((t - at(12)) / (end(12) - at(12))) * 3)) : -1; // 0 feed, 1 wipe, 2 medicine
  const holdHand = t > at(13) - 0.2 && t < at(14) - 0.3;
  const k = cyc(t, 3);
  const give = kf(t, [
    [at(9), 0],
    [at(9, 0.5), 1],
  ]);
  const amenaPose =
    careStep === 0
      ? {l: {x: 8, y: -480, hand: 'hold' as const, prop: 'bowl' as const, front: true}, r: {x: 30 + (146 - 30) * k, y: 0, u: 30 + (146 - 30) * k, f: -62 + (186 + 62) * k, hand: 'hold' as const, prop: 'spoon' as const, front: true}}
      : careStep === 1
        ? {l: {u: 8, f: -58, front: true}, r: {u: 140 + Math.sin(t * 5) * 8, f: 175 + Math.sin(t * 5) * 10, hand: 'hold' as const, prop: 'cloth' as const, front: true}}
        : careStep === 2
          ? {l: {u: 20, f: -30, hand: 'hold' as const, prop: 'glass' as const, front: true}, r: {u: 135, f: 172, hand: 'hold' as const, prop: 'medicine' as const, front: true}}
          : holdHand
            ? {l: {u: 6, f: -40, front: true}, r: {x: 372, y: -446, hand: 'palm' as const, front: true}}
            : t > at(9) && t < at(11) - 0.3
              ? {l: {u: 8, f: -58, hand: 'relaxed' as const, front: true}, r: {x: 280, y: -400, hand: give > 0.95 ? ('hold' as const) : ('open' as const), prop: give > 0.98 ? ('money' as const) : undefined, front: true}}
            : {l: {u: 8, f: -58, hand: 'relaxed' as const, front: true}, r: {u: 8, f: -66, hand: 'relaxed' as const, front: true}};
  // remove the IK fields from angle poses (feed pose above uses angles)
  if (careStep === 0) {
    delete (amenaPose.r as {x?: number}).x;
    delete (amenaPose.r as {y?: number}).y;
  }
  const doctorHere = t > at(6) - 0.3 && t < at(8) - 0.3;
  const hasanIn = kf(t, [
    [at(8) - 0.3, 0],
    [at(8, 0.6), 1],
  ]);
  const hasanHere = t > at(8) - 0.3 && t < at(11) - 0.3;
  const mituHere = t > at(10) - 0.3 && t < at(11) - 0.3;
  return (
    <Ward
      uid="s8w"
      rahim={kfExpr(t, [
        [0, {...EXPR.closed, browIn: -4, smile: -0.4}],
        [at(12), {...EXPR.closed, browIn: -2, smile: -0.2, mouthOpen: careStep === 0 ? Math.max(0, (k - 0.7) * 1.2) : 0}],
      ])}
    >
      {holdHand && <RestingHand x={700} y={676} />}
      <Stool x={470} y={800} />
      <Character
        who="amenaOld"
        uid="s8-a"
        x={470}
        y={968}
        scale={0.66}
        sit
        earrings
        expr={kfExpr(t, [
          [0, {...EXPR.worried, gazeX: 0.8}],
          [at(8), {...EXPR.sad, gazeX: 0.9, sorrow: 0.4}],
          [at(11), night ? {...EXPR.tired, eyeOpen: 0.45, gazeX: 0.6, gazeY: 0.4} : EXPR.tired],
          [at(12), {...EXPR.tired, gazeX: 0.8}],
          [at(13), {...EXPR.sad, gazeX: 0.6, gazeY: 0.8, sorrow: 0.6, tears: 0.6}],
          [at(14), {...EXPR.worried, gazeY: 0.7}],
        ])}
        headTurn={0.6}
        pose={t > at(14) - 0.3 ? {l: {x: -40, y: -470, hand: 'hold', front: true}, r: {x: 40, y: -470, hand: 'hold', prop: 'paper', front: true}} : amenaPose}
        seed={5}
      />
      {doctorHere && (
        <Character
          who="doctor"
          uid="s8-d"
          x={1620}
          y={930}
          scale={0.78}
          expr={{...EXPR.calm, gazeX: -0.8, browIn: -3}}
          headTurn={-0.5}
          talking={t > at(6) && t < end(7)}
          pose={{l: {x: -200 + Math.sin(t * 2.5) * 30, y: -560, hand: 'open', front: true}, r: {u: 8, f: -30, prop: 'paper'}}}
          seed={12}
        />
      )}
      {hasanHere && (
        <Character
          who="hasanAdult"
          uid="s8-h"
          x={1780 - 980 * hasanIn}
          y={990}
          scale={0.78}
          expr={kfExpr(t, [
            [0, {...EXPR.worried, gazeX: -0.8}],
            [at(9), {...EXPR.sad, gazeX: -0.9, sorrow: 0.3}],
          ])}
          headTurn={-0.6}
          walk={hasanIn < 1 ? {phase: t * 8, amount: 1.1} : undefined}
          pose={hasanIn < 1 ? {l: {u: 8, f: 3}, r: {u: 8, f: 3, prop: 'bag'}} : {l: {x: -120 - 60 * give, y: -480 + 110 * give, hand: 'hold', prop: give < 0.98 ? 'money' : undefined, front: true}, r: {u: 8, f: 3, prop: 'bag'}}}
          seed={8}
        />
      )}
      {mituHere && <Character who="mituAdult" uid="s8-m" x={1180} y={940} scale={0.74} expr={{...EXPR.quietTears, gazeX: -0.8, tears: 0.8}} headTurn={-0.5} seed={9} pose={{l: {x: -40, y: -700, hand: 'relaxed', front: true}, r: {u: 6, f: 3}}} />}
      {night && (
        <>
          <Light mode="night" amount={0.9} />
          <Glow x={970} y={60} r={700} t={t} color="220,235,255" />
        </>
      )}
    </Ward>
  );
};

const shots: ShotDef[] = [
  {from: 0, world: 'bazaar', a: {x: 1000, y: 560, z: 1.05}, b: {x: 1000, y: 600, z: 1.2}}, // life went on like this…
  {from: at(2) - 0.2, world: 'bazaar', a: {x: 720, y: 640, z: 1.8}, b: {x: 720, y: 650, z: 1.9}}, // he falls ill at the bazaar
  {from: at(3) - 0.1, world: 'bazaar', a: {x: 1100, y: 840, z: 1.6}, b: {x: 1150, y: 860, z: 1.8}}, // one side numb, no words
  {from: at(5) - 0.3, world: 'bazaar', a: {x: 900, y: 600, z: 1.1}, b: {x: 600, y: 600, z: 1.15}}, // carried to hospital
  {from: at(6) - 0.3, a: {x: 1100, y: 540, z: 1.1}, b: {x: 1200, y: 520, z: 1.25}}, // the doctor: a stroke
  {from: at(8) - 0.3, a: {x: 1150, y: 520, z: 1.15}, b: {x: 1150, y: 520, z: 1.2}}, // Hasan rushes from Dhaka; Mitu comes
  {from: at(11) - 0.3, a: {x: 700, y: 540, z: 1.5}, b: {x: 600, y: 560, z: 1.8}}, // night after night
  {from: at(12) - 0.2, a: {x: 580, y: 520, z: 2.2}, b: {x: 580, y: 520, z: 2.4}}, // feeding, cleaning, medicine
  {from: at(13) - 0.2, a: {x: 700, y: 640, z: 3.2}, b: {x: 700, y: 640, z: 3.5}}, // the hand that once hit her
  {from: at(14) - 0.3, a: {x: 500, y: 560, z: 2.4}, b: {x: 500, y: 560, z: 2.6}}, // the bills grow
  {from: at(15) - 0.2, world: 'gold', a: {x: 960, y: 540, z: 1.0}, b: {x: 940, y: 560, z: 1.15}}, // the goldsmith
  {from: at(16) - 0.1, world: 'memory', a: {x: 960, y: 360, z: 1.5}, b: {x: 960, y: 350, z: 1.6}}, // her mother's last memory
];

export const S08_SECONDS = T.dur;

export const S08: React.FC = () => (
  <SceneShell
    id={8}
    World={World}
    shots={shots}
    overlay={(t) => (t > at(16) - 0.1 ? <div style={{position: 'absolute', inset: 0, background: 'rgba(170,120,60,1)', mixBlendMode: 'color', opacity: 0.6}} /> : null)}
  />
);
