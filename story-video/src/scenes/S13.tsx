import React from 'react';
import {Character} from '../char/Character';
import {EXPR} from '../char/expressions';
import {Homestead} from '../bg/Village';
import {Bazaar, HouseRoom} from '../bg/Interiors';
import {SceneShell, timing, kf, Light, Glow, ShotDef} from './kit';
import {theme} from '../theme';

const T = timing(13);
const {at} = T;

const World: React.FC<{t: number; world?: string}> = ({t, world}) => {
  switch (world) {
    case 'outside':
      // the man everyone outside likes
      return (
        <g>
          <Bazaar t={t} />
          <Character who="rahim" uid="s13-r1" x={760} y={1010} scale={0.72} expr={EXPR.laugh} headTurn={0.4} pose={{l: {u: 8, f: 3}, r: {x: 60, y: -560, hand: 'hold', prop: 'cup', front: true}}} seed={1} />
          <Character who="neighbor" uid="s13-n1" x={1060} y={1015} scale={0.72} expr={{...EXPR.laugh, gazeX: -0.7}} headTurn={-0.4} talking pose={{l: {x: -150 + Math.sin(t * 3) * 25, y: -560, hand: 'open', front: true}, r: {u: 8, f: 3}}} seed={4} />
        </g>
      );
    case 'inside':
      // …and the same man at home
      return (
        <g>
          <Homestead t={t} era={0} sky="evening" lamp />
          <Light mode="evening" />
          <Character who="rahim" uid="s13-r2" x={1100} y={980} scale={0.72} expr={{...EXPR.shout, gazeX: -0.8}} headTurn={-0.5} talking pose={{l: {x: -230, y: -720 + Math.sin(t * 8) * 10, hand: 'point', front: true}, r: {u: 8, f: 3, hand: 'fist'}}} seed={1} />
        </g>
      );
    case 'amena':
      // an Amena whose pain no one ever hears
      return (
        <g>
          <HouseRoom t={t} night />
          <Character who="amena" uid="s13-a" x={1250} y={960} scale={0.85} sit="floor" swollen={0.6} expr={{...EXPR.quietTears, gazeX: -0.3, gazeY: 0.5, tears: 1}} pose={{l: {x: -40, y: -120, hand: 'relaxed', front: true}, r: {x: 38, y: -462, hand: 'fist', front: true}}} seed={5} />
        </g>
      );
    case 'children': {
      // children who were not born hating their father — his behaviour taught them to move away
      const away = kf(t, [
        [at(4), 0],
        [at(4) + 3.5, 1],
      ], (x) => x);
      return (
        <g>
          <Homestead t={t} era={0.1} sky="evening" />
          <Light mode="evening" amount={0.8} />
          <Character who="hasanKid" uid="s13-hk" x={1300 - 700 * away} y={980} scale={0.72} expr={away > 0 ? {...EXPR.sad, gazeX: -0.6, sorrow: 0.5} : {...EXPR.scared, gazeX: 0.9}} headTurn={away > 0 ? -0.5 : 0.5} walk={away > 0 && away < 1 ? {phase: t * 6, amount: 1} : undefined} pose={{l: {u: 8, f: 3}, r: {x: 110, y: -330, hand: 'hold', front: true}}} seed={2} />
          <Character who="mitu" uid="s13-mk" x={1440 - 700 * away} y={990} scale={0.7} expr={away > 0 ? {...EXPR.sad, gazeX: -0.6, tears: 0.6} : {...EXPR.scared, gazeX: 0.9, tears: 0.5}} headTurn={away > 0 ? -0.5 : 0.5} walk={away > 0 && away < 1 ? {phase: t * 6 + 1, amount: 1} : undefined} pose={{l: {x: -110, y: -270, hand: 'hold', front: true}, r: {u: 6, f: 3}}} seed={3} />
        </g>
      );
    }
    case 'dignity':
      // a wife's patience is not a husband's right
      return (
        <g>
          <Homestead t={t} era={1} sky="day" />
          <Character who="amenaOld" uid="s13-ad" x={960} y={1060} scale={0.85} expr={{...EXPR.calm, browIn: 2, eyeOpen: 0.95, smile: -0.05, gazeX: 0}} seed={5} />
        </g>
      );
    case 'goodfather': {
      // being a father is more than food and clothes: Hasan plays with his son
      const lift = Math.sin(t * 2.4) * 10;
      return (
        <g>
          <Homestead t={t} era={1} sky="day" />
          <Character who="hasanAdult" uid="s13-hf" x={960} y={1010} scale={0.74} expr={EXPR.laugh} pose={{l: {x: -60, y: -800 - lift / 0.74, hand: 'hold', front: true}, r: {x: 60, y: -800 - lift / 0.74, hand: 'hold', front: true}}} seed={8} />
          <Character who="grandson" uid="s13-gs" x={960} y={480 - lift} scale={0.68} expr={EXPR.laugh} pose={{l: {x: -90, y: -320, hand: 'open', front: true}, r: {x: 90, y: -320, hand: 'open', front: true}}} seed={13} />
        </g>
      );
    }
    case 'family':
      // love them while there is time
      return (
        <g>
          <Homestead t={t} era={1} sky="sunset" />
          <Light mode="evening" amount={0.35} />
          <Character who="mituAdult" uid="s13-fm" x={560} y={990} scale={0.62} expr={{...EXPR.smile, gazeX: 0.6}} headTurn={0.4} seed={9} />
          <Character who="rahimOld" uid="s13-fr" x={800} y={995} scale={0.62} expr={{...EXPR.sadSmile, gazeX: 0.7}} headTurn={0.4} seed={1} />
          <Character who="amenaOld" uid="s13-fa" x={1020} y={1000} scale={0.62} expr={{...EXPR.smile, gazeX: 0.3}} seed={5} pose={{l: {x: -110, y: -470, hand: 'hold', front: true}, r: {u: 6, f: 3}}} />
          <Character who="hasanAdult" uid="s13-fh" x={1250} y={995} scale={0.62} expr={{...EXPR.smile, gazeX: -0.6}} headTurn={-0.4} pose={{l: {x: -150, y: -460, hand: 'hold', front: true}, r: {u: 8, f: 3}}} seed={8} />
          <Character who="grandson" uid="s13-fg" x={1140} y={1010} scale={0.62} expr={EXPR.laugh} pose={{l: {x: -70, y: -170, hand: 'hold', front: true}, r: {x: 70, y: -170, hand: 'hold', front: true}}} seed={13} />
        </g>
      );
    default:
      // the last image: Amena on the veranda at dusk, thirty years that nothing can give back
      return (
        <g>
          <Homestead t={t} era={1} sky="sunset" />
          <Light mode="evening" amount={kf(t, [[at(11), 0.5], [T.dur, 1.3]])} />
          <Glow x={380} y={430} r={300} t={t} color="255,190,110" />
          <Character who="amenaOld" uid="s13-al" x={1300} y={905} scale={0.66} sit expr={{...EXPR.sad, gazeX: -0.8, gazeY: 0.1, sorrow: 0.4, tears: 0.5}} headTurn={-0.5} seed={5} />
        </g>
      );
  }
};

const shots: ShotDef[] = [
  {from: 0, world: 'outside', a: {x: 900, y: 560, z: 1.3}, b: {x: 900, y: 560, z: 1.4}}, // many Rahims: kind to outsiders…
  {from: at(1) - 0.1, world: 'inside', a: {x: 1100, y: 560, z: 1.6}, b: {x: 1100, y: 560, z: 1.75}}, // …but not to their own home
  {from: at(2) - 0.2, world: 'amena', a: {x: 1250, y: 620, z: 1.8}, b: {x: 1250, y: 610, z: 2.0}}, // many Amenas
  {from: at(3) - 0.2, world: 'children', a: {x: 1050, y: 620, z: 1.35}, b: {x: 1050, y: 620, z: 1.4}}, // the children drift away
  {from: at(5) - 0.2, world: 'dignity', a: {x: 960, y: 450, z: 1.8}, b: {x: 960, y: 440, z: 2.0}}, // a wife's patience…
  {from: at(6) - 0.2, world: 'goodfather', a: {x: 960, y: 520, z: 1.3}, b: {x: 960, y: 520, z: 1.4}}, // a good father
  {from: at(7) - 0.2, world: 'family', a: {x: 900, y: 600, z: 1.35}, b: {x: 900, y: 610, z: 1.5}}, // love them while there is time
  {from: at(9) - 0.2, world: 'family', a: {x: 1050, y: 520, z: 2.2}, b: {x: 1050, y: 520, z: 2.4}}, // money, illness can be mended…
  {from: at(11) - 0.2, a: {x: 1000, y: 540, z: 1.1}, b: {x: 1300, y: 520, z: 2.0}}, // …thirty years cannot
];

export const S13_SECONDS = T.dur;

export const S13: React.FC = () => (
  <SceneShell
    id={13}
    World={World}
    shots={shots}
    overlay={(t) => {
      // the past (Rahim at home, Amena at night, the children) in muted sepia
      const past = t > at(1) - 0.1 && t < at(5) - 0.2;
      return past ? <div style={{position: 'absolute', inset: 0, background: 'rgba(150,110,60,1)', mixBlendMode: 'color', opacity: 0.6}} /> : <div style={{position: 'absolute', inset: 0, background: theme.paper, opacity: 0}} />;
    }}
  />
);
