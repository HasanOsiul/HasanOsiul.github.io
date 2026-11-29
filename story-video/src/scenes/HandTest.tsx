import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Hand, HandShape} from '../char/Arm';
import {Character} from '../char/Character';
import {EXPR} from '../char/expressions';
import {theme} from '../theme';

const shapes: HandShape[] = ['relaxed', 'open', 'fist', 'point', 'hold', 'palm'];

export const HandTest: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#efe4d0'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        {shapes.map((sh, i) => (
          <g key={sh} transform={`translate(${120 + i * 120} 90) scale(2.4)`}>
            <Hand shape={sh} R={20} side={1} skin={theme.skin.rahim} />
            <text x={0} y={-8} fontSize={9} textAnchor="middle">{sh}</text>
          </g>
        ))}
        {/* phone to ear (IK) */}
        <Character who="hasanAdult" uid="t1" x={1000} y={1020} scale={0.8} expr={EXPR.neutral} talking pose={{l: {u: 8, f: 4}, r: {x: 62, y: -880, hand: 'hold', prop: 'phone', front: true}}} />
        {/* pointing + open palm talking gesture */}
        <Character who="rahim" uid="t2" x={1350} y={1020} scale={0.8} expr={EXPR.angry} pose={{l: {x: -150, y: -560, hand: 'open', front: true}, r: {x: 230, y: -720, hand: 'point', front: true}}} />
        {/* walking */}
        <Character who="amena" uid="t3" x={1700} y={1020} scale={0.8} walk={{phase: frame * 0.25, amount: 1}} pose={{l: {u: 6, f: 3}, r: {u: 6, f: 3}}} />
        {/* floor sitting, eating with right hand */}
        <Character who="hasanKid" uid="t4" x={300} y={1000} scale={0.9} sit="floor" expr={EXPR.sad} pose={{l: {x: -40, y: -210, hand: 'hold', prop: 'plate', front: true}, r: {x: 40, y: -330, hand: 'hold', front: true}}} />
        <Character who="mitu" uid="t5" x={560} y={1000} scale={0.9} sit="floor" expr={EXPR.cry} pose={{l: {x: -30, y: -300, hand: 'fist', front: true}, r: {x: 30, y: -300, hand: 'fist', front: true}}} />
      </svg>
    </AbsoluteFill>
  );
};
