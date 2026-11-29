import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Head} from '../char/Head';
import {HEADS, CharId} from '../char/cast';
import {EXPR, ExprName} from '../char/expressions';
import {Character} from '../char/Character';

const row1: [CharId, ExprName][] = [
  ['amenaOld', 'neutral'],
  ['amenaOld', 'sad'],
  ['amenaOld', 'quietTears'],
  ['amenaOld', 'cry'],
  ['rahimOld', 'sobClosed'],
];
const row2: [CharId, ExprName][] = [
  ['mitu', 'cry'],
  ['hasanKid', 'scared'],
  ['hasanAdult', 'hurtAngry'],
  ['amena', 'cry'],
  ['rahim', 'angry'],
];

export const HeadTest: React.FC = () => (
  <AbsoluteFill style={{background: '#efe4d0'}}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      {row1.map(([id, x], i) => (
        <g key={i} transform={`translate(${150 + i * 300} 230) scale(1.05)`}>
          <Head id={`a${i}`} spec={HEADS[id]} expr={EXPR[x]} blink={0} talk={0} time={0.35} />
          <text x={0} y={235} textAnchor="middle" fontSize={26} fill="#333">{`${id} · ${x}`}</text>
        </g>
      ))}
      {row2.map(([id, x], i) => (
        <g key={i} transform={`translate(${150 + i * 300} 700) scale(1.05)`}>
          <Head id={`b${i}`} spec={HEADS[id]} expr={EXPR[x]} blink={0} talk={0} time={0.6} />
          <text x={0} y={235} textAnchor="middle" fontSize={26} fill="#333">{`${id} · ${x}`}</text>
        </g>
      ))}
      {/* body check: neck visible under the sari head-cover */}
      <Character who="amenaOld" uid="bt1" x={1680} y={1500} scale={1.5} />
    </svg>
  </AbsoluteFill>
);
