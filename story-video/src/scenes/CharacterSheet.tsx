import {useFonts} from '../fonts';
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character} from '../char/Character';
import {CAST_NAMES, CharId} from '../char/cast';
import {theme} from '../theme';

const lineup: {id: CharId; x: number}[] = [
  {id: 'rahim', x: 150},
  {id: 'amena', x: 380},
  {id: 'hasanKid', x: 590},
  {id: 'mitu', x: 760},
  {id: 'grandson', x: 905},
  {id: 'hasanAdult', x: 1100},
  {id: 'rahimOld', x: 1360},
  {id: 'amenaOld', x: 1650},
];

export const CharacterSheet: React.FC = () => {
  useFonts();
  const floor = 900;
  const s = 0.72;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #f4ead8 0%, #e6d6bb 100%)'}}>
      <div style={{position: 'absolute', top: 26, width: '100%', textAlign: 'center', fontFamily: theme.font.title, fontSize: 64, color: theme.ink}}>
        চরিত্র পরিচিতি
      </div>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
        {lineup.map(({id, x}, i) => (
          <Character key={id} who={id} uid={`cs${i}`} x={x} y={floor} scale={s} seed={i * 1.7} />
        ))}
      </svg>
      {lineup.map(({id, x}) => (
        <div
          key={id}
          style={{
            position: 'absolute',
            top: floor + 40,
            left: x - 110,
            width: 220,
            textAlign: 'center',
            fontFamily: theme.font.body,
            fontWeight: 600,
            fontSize: 30,
            color: theme.ink,
          }}
        >
          <span style={{background: 'rgba(160,120,80,0.22)', padding: '4px 14px', borderRadius: 10}}>{CAST_NAMES[id]}</span>
        </div>
      ))}
    </AbsoluteFill>
  );
};
