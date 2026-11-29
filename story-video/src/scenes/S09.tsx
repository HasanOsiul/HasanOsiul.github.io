import React from 'react';
import {Character} from '../char/Character';
import {EXPR} from '../char/expressions';
import {Stool} from '../bg/Hospital';
import {Ward} from './hospital';
import {SceneShell, timing, kf, kfExpr, ShotDef} from './kit';

const T = timing(9);
const {at, end, talks} = T;

const World: React.FC<{t: number}> = ({t}) => {
  const walkIn = kf(t, [
    [at(0, 0.3), 0],
    [end(0), 1],
  ]);
  const hasanTalk = talks('hasanAdult', t);
  const amenaTalk = talks('amenaOld', t);
  // Hasan: hurt and angry, eyes filling; then he lowers his head (line 14)
  const hasanExpr = kfExpr(t, [
    [0, {...EXPR.hurtAngry, mouthOpen: 0, gazeX: -0.8}],
    [at(1), {...EXPR.hurtAngry, gazeX: -0.8, tears: 0.3}],
    [at(3), {...EXPR.hurtAngry, gazeX: -0.8, tears: 0.8, sorrow: 0.7, browIn: -6}],
    [at(6), {...EXPR.sad, gazeX: -0.8, gazeY: 0.2, tears: 0.7, sorrow: 0.6}],
    [at(10), {...EXPR.quietTears, gazeX: -0.6, gazeY: 0.5, tears: 0.9}],
    [at(14), {...EXPR.quietTears, gazeX: -0.2, gazeY: 1, tears: 1, sorrow: 0.8}],
  ]);
  // Amena: silent, then answers slowly with pain and dignity
  const amenaExpr = kfExpr(t, [
    [0, {...EXPR.tired, gazeX: 0.8}],
    [at(1), {...EXPR.sad, gazeX: 0.9, sorrow: 0.5}],
    [at(4), {...EXPR.quietTears, gazeX: 0.2, gazeY: 0.8, tears: 0.7}],
    [at(5), {...EXPR.sad, gazeX: 0.9, gazeY: 0, sorrow: 0.6, tears: 0.7}],
    [at(7), {...EXPR.cry, gazeX: 0.9, eyeOpen: 0.6, mouthOpen: 0.1}],
    [at(9), {...EXPR.quietTears, gazeX: 0.3, gazeY: 0.6, tears: 0.9}],
    [at(10), {...EXPR.sad, gazeX: 0.9, sorrow: 0.6, tears: 0.8}],
    [at(13), {...EXPR.sad, gazeX: 0.9, browIn: -2, sorrow: 0.4, tears: 0.7}],
  ]);
  // Rahim listens with his eyes shut; a tear (line 16)
  const rahimExpr = kfExpr(t, [
    [0, {...EXPR.closed, browIn: -4, smile: -0.3}],
    [at(6), {...EXPR.closed, browIn: -8, smile: -0.5}],
    [at(16) - 0.3, {...EXPR.sobClosed, smile: -0.55}],
  ], 1.5);
  // her hand turns toward him on "আজ মানুষটা নিজের হাতে এক গ্লাস পানিও খাইতে পারে না"
  const toward = kf(t, [
    [at(10), 0],
    [at(10, 0.4), 1],
    [end(11), 1],
    [at(12), 0],
  ]);
  return (
    <Ward uid="s9w" rahim={rahimExpr}>
      <Stool x={470} y={800} />
      <Character
        who="amenaOld"
        uid="s9-a"
        x={470}
        y={968}
        scale={0.66}
        sit
        expr={amenaExpr}
        talking={amenaTalk}
        headTurn={t > at(10) && t < at(12) && toward > 0.5 ? 0.9 : 0.7}
        pose={{
          l: {u: 8, f: -58, hand: 'relaxed', front: true},
          r: toward > 0 ? {x: 120 + 160 * toward, y: -470 - 80 * toward, hand: 'palm', front: true} : {u: 8, f: -66, hand: 'relaxed', front: true},
        }}
        seed={5}
      />
      <Character
        who="hasanAdult"
        uid="s9-h"
        x={1720 - 520 * walkIn}
        y={960}
        scale={0.78}
        expr={hasanExpr}
        talking={hasanTalk}
        headTurn={-0.6}
        headTilt={t > at(14) ? -5 : 0}
        walk={walkIn > 0 && walkIn < 1 ? {phase: t * 6.5, amount: 1} : undefined}
        pose={
          hasanTalk && t > at(3)
            ? {l: {x: -170 - Math.sin(t * 3) * 20, y: -600, hand: 'open', front: true}, r: {u: 8, f: 3}} // open hand toward his mother
            : t > at(14)
              ? {l: {x: -30, y: -470, hand: 'relaxed', front: true}, r: {x: 30, y: -470, hand: 'relaxed', front: true}}
              : {l: {u: 8, f: 3, hand: hasanTalk ? 'fist' : 'relaxed'}, r: {u: 8, f: 3, hand: hasanTalk ? 'fist' : 'relaxed'}}
        }
        seed={8}
      />
    </Ward>
  );
};

const shots: ShotDef[] = [
  {from: 0, a: {x: 1100, y: 520, z: 1.05}, b: {x: 1000, y: 530, z: 1.15}}, // Hasan comes to the hospital
  {from: at(1) - 0.1, a: {x: 1200, y: 330, z: 2.3}, b: {x: 1200, y: 325, z: 2.45}}, // "মা, এই মানুষটা…"
  {from: at(2) - 0.1, a: {x: 520, y: 570, z: 2.5}, b: {x: 515, y: 565, z: 2.6}}, // Amena listens
  {from: at(3) - 0.1, a: {x: 1200, y: 315, z: 2.6}, b: {x: 1200, y: 310, z: 2.85}}, // "…শেষ সম্বলটাও বিক্রি করে দিলা?"
  {from: at(4) - 0.1, a: {x: 512, y: 560, z: 2.8}, b: {x: 512, y: 556, z: 3.0}}, // silence
  {from: at(5) - 0.2, a: {x: 850, y: 520, z: 1.4}, b: {x: 850, y: 520, z: 1.5}}, // she turns to her son
  {from: at(6) - 0.1, a: {x: 512, y: 560, z: 2.8}, b: {x: 512, y: 552, z: 3.1}}, // "বাবা, তোর বাপ আমার সঙ্গে যা করছে…"
  {from: at(8) - 0.1, a: {x: 1200, y: 320, z: 2.4}, b: {x: 1200, y: 320, z: 2.5}}, // Hasan, listening
  {from: at(9) - 0.1, a: {x: 600, y: 540, z: 2.0}, b: {x: 620, y: 530, z: 2.2}}, // a pause
  {from: at(10) - 0.1, a: {x: 560, y: 520, z: 1.9}, b: {x: 560, y: 520, z: 2.1}}, // "আজ মানুষটা…এক গ্লাস পানিও…"
  {from: at(12) - 0.1, a: {x: 512, y: 560, z: 2.9}, b: {x: 512, y: 556, z: 3.1}}, // "সেইটা আমার মন চায় না"
  {from: at(14) - 0.2, a: {x: 1200, y: 330, z: 2.2}, b: {x: 1200, y: 340, z: 2.3}}, // Hasan lowers his head
  {from: at(15) - 0.2, a: {x: 680, y: 500, z: 2.2}, b: {x: 650, y: 470, z: 2.6}}, // Rahim heard everything
  {from: at(16) - 0.2, a: {x: 648, y: 462, z: 3.0}, b: {x: 646, y: 458, z: 3.4}}, // a silent tear
];

export const S09_SECONDS = T.dur;

export const S09: React.FC = () => <SceneShell id={9} World={World} shots={shots} />;
