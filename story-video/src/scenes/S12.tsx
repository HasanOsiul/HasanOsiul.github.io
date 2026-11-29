import React from 'react';
import {Character} from '../char/Character';
import {EXPR} from '../char/expressions';
import {Homestead} from '../bg/Village';
import {SceneShell, timing, kf, kfExpr, Light, ShotDef} from './kit';

const T = timing(12);
const {at, end, talks} = T;
const cyc = (t: number, period: number, phase = 0) => (1 - Math.cos(((t + phase) / period) * Math.PI * 2)) / 2;

const World: React.FC<{t: number; world?: string}> = ({t, world}) => {
  if (world === 'young') {
    // the young bride who came with so many dreams
    return (
      <g>
        <Homestead t={t} era={0} sky="day" />
        <Character who="amena" uid="s12-ya" x={1420} y={1460} scale={1.25} expr={{...EXPR.smile, gazeX: -0.4}} headTurn={-0.3} earrings seed={5} />
      </g>
    );
  }
  if (t < at(3) - 0.3) {
    // he changes: speaks gently, tells her to rest when she is tired
    const rest = t > at(2) - 0.2;
    return (
      <g>
        <Homestead t={t} era={1} sky="day" fire={1} />
        <Character
          who="amenaOld"
          uid="s12-a0"
          x={300}
          y={790}
          scale={0.6}
          sit={!rest}
          expr={rest ? {...EXPR.sadSmile, gazeX: 0.8} : {...EXPR.tired, gazeX: 0.3}}
          headTurn={0.4}
          pose={rest ? {l: {u: 6, f: 3}, r: {u: 6, f: 3}} : {l: {x: -190 + cyc(t, 1.4) * 40, y: -250, hand: 'hold', front: true}, r: {x: 40, y: -770, hand: 'relaxed', front: true}}} // wiping her forehead
          seed={5}
        />
        <Character
          who="rahimOld"
          uid="s12-r0"
          x={620}
          y={860}
          scale={0.62}
          expr={kfExpr(t, [
            [0, {...EXPR.sadSmile, gazeX: -0.9}],
            [at(2), {...EXPR.smile, gazeX: -0.9}],
          ])}
          headTurn={-0.5}
          talking={t > at(1) && t < end(2)}
          pose={{l: {x: -190, y: -520 + Math.sin(t * 2) * 15, hand: 'palm', front: true}, r: {u: 12, f: 2, prop: 'stick'}}}
          seed={1}
        />
      </g>
    );
  }
  // the veranda at sunset: tea together
  const sip = (who: number) => {
    const s = cyc(t, 7, who * 3);
    return s > 0.85 ? (s - 0.85) / 0.15 : 0;
  };
  const kids = kf(t, [
    [at(5) - 0.5, 0],
    [end(5) + 1, 1],
  ], (x) => x);
  const dim = kf(t, [
    [at(15), 0],
    [T.dur, 1],
  ]);
  const rTalk = talks('rahimOld', t);
  const aTalk = talks('amenaOld', t);
  return (
    <g>
      <Homestead t={t} era={1} sky="sunset" />
      {/* village children going home along the fence */}
      {kids > 0 && kids < 1 && (
        <>
          <Character who="boyB" uid="s12-k1" x={360 + 520 * kids} y={590} scale={0.26} expr={EXPR.laugh} walk={{phase: t * 9, amount: 1}} seed={21} />
          <Character who="hasanKid" uid="s12-k2" x={290 + 520 * kids} y={592} scale={0.26} expr={EXPR.smile} walk={{phase: t * 9 + 1, amount: 1}} seed={22} />
        </>
      )}
      <Character
        who="rahimOld"
        uid="s12-r"
        x={1200}
        y={905}
        scale={0.62}
        sit
        expr={kfExpr(t, [
          [0, {...EXPR.calm, gazeX: -0.6, gazeY: 0.2}],
          [at(6), {...EXPR.sadSmile, gazeX: 0.9}],
          [at(11), {...EXPR.sad, gazeX: 0.9, sorrow: 0.6, tears: 0.5}],
          [at(16), {...EXPR.quietTears, gazeX: 0.8, tears: 0.8}],
        ])}
        headTurn={t > at(6) - 0.2 ? 0.6 : -0.2}
        talking={rTalk}
        pose={{l: {x: -40, y: -240, hand: 'relaxed', front: true}, r: {x: 60 - 40 * sip(0), y: -280 - 380 * sip(0), hand: 'hold', prop: 'cup', front: true}}}
        seed={1}
      />
      <Character
        who="amenaOld"
        uid="s12-a"
        x={1430}
        y={905}
        scale={0.62}
        sit
        expr={kfExpr(t, [
          [0, {...EXPR.calm, gazeX: -0.4, gazeY: 0.2}],
          [at(8), {...EXPR.sadSmile, gazeX: -0.6}],
          [end(10) + 0.3, {...EXPR.calm, gazeX: -0.3, gazeY: 0.3}],
          [at(15), {...EXPR.sad, gazeX: -0.2, gazeY: 0.4, sorrow: 0.4}],
        ])}
        headTurn={t > at(8) - 0.2 && t < end(10) + 0.3 ? -0.5 : -0.2}
        talking={aTalk}
        pose={{l: {x: -60 + 40 * sip(1), y: -280 - 380 * sip(1), hand: 'hold', prop: 'cup', front: true}, r: {x: 40, y: -240, hand: 'relaxed', front: true}}}
        seed={5}
      />
      <Light mode="evening" amount={0.4 + dim * 0.9} />
    </g>
  );
};

const shots: ShotDef[] = [
  {from: 0, a: {x: 520, y: 560, z: 1.4}, b: {x: 480, y: 560, z: 1.5}}, // he speaks gently now
  {from: at(3) - 0.3, a: {x: 900, y: 520, z: 1.0}, b: {x: 1050, y: 560, z: 1.2}}, // tea on the veranda at sunset
  {from: at(4) - 0.1, a: {x: 700, y: 500, z: 1.3}, b: {x: 650, y: 520, z: 1.35}}, // the sun goes down; children go home
  {from: at(6) - 0.2, a: {x: 1310, y: 560, z: 1.9}, b: {x: 1310, y: 560, z: 2.0}}, // he looks at her
  {from: at(7) - 0.1, a: {x: 1200, y: 510, z: 2.6}, b: {x: 1200, y: 505, z: 2.8}}, // "এইভাবে যদি সারাজীবন…"
  {from: at(9) - 0.1, a: {x: 1430, y: 510, z: 2.6}, b: {x: 1430, y: 505, z: 2.8}}, // "পারতা তো…"
  {from: at(11) - 0.1, a: {x: 1200, y: 510, z: 2.7}, b: {x: 1200, y: 505, z: 3.0}}, // he can't speak
  {from: at(13) - 0.1, a: {x: 1430, y: 480, z: 3.0}, b: {x: 1430, y: 475, z: 3.3}}, // her grey hair, her lined face
  {from: at(13, 0.45), world: 'young', a: {x: 1420, y: 480, z: 1.4}, b: {x: 1420, y: 470, z: 1.5}}, // the girl who came with dreams
  {from: at(14) - 0.1, a: {x: 1430, y: 480, z: 3.1}, b: {x: 1430, y: 475, z: 3.3}}, // age on her face
  {from: at(15) - 0.2, a: {x: 1310, y: 560, z: 1.8}, b: {x: 1310, y: 560, z: 1.95}}, // tears, fear, hurt
  {from: at(16) - 0.2, a: {x: 1250, y: 560, z: 1.6}, b: {x: 950, y: 540, z: 1.0}}, // love, regret, words — but not the lost time
];

export const S12_SECONDS = T.dur;

export const S12: React.FC = () => (
  <SceneShell
    id={12}
    World={World}
    shots={shots}
    tint="rgba(255,170,100,1)"
    grade={0.14}
    overlay={(t) =>
      t > at(13, 0.45) && t < at(14) - 0.1 ? (
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(255,240,200,0) 45%, rgba(255,236,200,0.8) 100%)', mixBlendMode: 'screen'}} />
      ) : null
    }
  />
);
