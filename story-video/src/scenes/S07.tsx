import React from 'react';
import {Character} from '../char/Character';
import {EXPR} from '../char/expressions';
import {Homestead} from '../bg/Village';
import {Office, HouseRoom} from '../bg/Interiors';
import {SceneShell, timing, kf, kfExpr, ShotDef} from './kit';
import {theme} from '../theme';

const T = timing(7);
const {at, end, talks} = T;
const ink = theme.ink;

/** Hasan at his desk in Dhaka (sitting, typing or on the phone). */
const HasanAtDesk: React.FC<{t: number; phone: boolean; talking: boolean}> = ({t, phone, talking}) => {
  const type = Math.abs(Math.sin(t * 9)) * 10;
  return (
    <g>
      <Character
        who="hasanAdult"
        uid="s7-hd"
        x={600}
        y={830}
        scale={0.62}
        sit
        expr={phone ? (talking ? {...EXPR.smile, gazeX: 0.4} : {...EXPR.smile, gazeX: 0.4, gazeY: 0.3}) : {...EXPR.calm, gazeX: -0.2, gazeY: 0.4}}
        talking={talking}
        headTurn={phone ? 0.3 : -0.2}
        pose={
          phone
            ? {l: {x: -90, y: -340, hand: 'relaxed', front: true}, r: {x: 66, y: -600, hand: 'hold', prop: 'phone', front: true}}
            : {l: {x: -80, y: -330 - type, hand: 'relaxed', front: true}, r: {x: 40, y: -330 - (10 - type), hand: 'relaxed', front: true}}
        }
        seed={8}
      />
      {/* desk top in front of him */}
      <rect x={200} y={640} width={900} height={30} fill="#7a5a3e" stroke={ink} strokeWidth={4} />
      <rect x={230} y={670} width={30} height={130} fill="#5e4430" />
      <rect x={1040} y={670} width={30} height={130} fill="#5e4430" />
      {/* laptop facing him (we see its lid) */}
      <path d="M 470 640 L 490 545 L 730 545 L 750 640 Z" fill="#3a3f47" stroke={ink} strokeWidth={4} />
      <circle cx={610} cy={590} r={10} fill="#8a919b" />
    </g>
  );
};

const World: React.FC<{t: number; world?: string}> = ({t, world}) => {
  if (world === 'office') {
    return (
      <g>
        <Office t={t} computer={false} />
        <HasanAtDesk t={t} phone={false} talking={false} />
      </g>
    );
  }
  if (world === 'phone') {
    // split screen: Hasan in Dhaka (left), Amena at home (right), a thin divider between
    const hTalk = talks('hasanAdult', t);
    return (
      <g>
        <defs>
          <clipPath id="s7-left">
            <rect x={-2000} y={-2000} width={2955} height={5000} />
          </clipPath>
          <clipPath id="s7-right">
            <rect x={965} y={-2000} width={4000} height={5000} />
          </clipPath>
        </defs>
        <g clipPath="url(#s7-left)">
          <g transform="translate(-60 40) scale(1.05)">
            <Office t={t} computer={false} />
            <HasanAtDesk t={t} phone talking={hTalk} />
          </g>
        </g>
        <g clipPath="url(#s7-right)">
          <g transform="translate(-120 -200) scale(1.2)">
            <Homestead t={t} era={1} sky="day" />
          </g>
          <Character
            who="amenaOld"
            uid="s7-ap"
            x={1450}
            y={1080}
            scale={0.78}
            expr={kfExpr(t, [
              [0, {...EXPR.smile, gazeX: -0.4}],
              [at(11), {...EXPR.laugh, gazeX: -0.4}],
              [at(12), {...EXPR.smile, gazeX: -0.4, gazeY: 0.3}],
            ])}
            talking={!hTalk && t > at(8) - 0.2}
            headTurn={-0.3}
            pose={{l: {x: -60, y: -470, hand: 'relaxed', front: true}, r: {x: 66, y: -826 + 8, hand: 'hold', prop: 'phone', front: true}}}
            seed={5}
          />
        </g>
        <rect x={955} y={-400} width={10} height={2000} fill="#f4ecd8" />
      </g>
    );
  }
  if (world === 'memory') {
    // what Amena remembers: the children's fear (sepia)
    const second = t > at(22) - 0.2;
    return (
      <g>
        <HouseRoom t={t} night={!second} />
        {!second ? (
          <>
            <Character who="mitu" uid="s7-mm" x={760} y={945} scale={0.85} sit="floor" expr={EXPR.cry} pose={{l: {x: -22, y: -262, hand: 'fist', front: true}, r: {x: 22, y: -262, hand: 'fist', front: true}}} seed={3} />
            <Character who="hasanKid" uid="s7-mh" x={1000} y={935} scale={0.85} sit="floor" expr={{...EXPR.scared, gazeX: -0.8}} headTurn={-0.5} pose={{l: {x: -110, y: -150, hand: 'relaxed', front: true}, r: {x: 55, y: -80, hand: 'relaxed', front: true}}} seed={2} />
          </>
        ) : (
          <Character who="hasanKid" uid="s7-mh2" x={960} y={1000} scale={0.9} expr={{...EXPR.sad, gazeY: 1, sorrow: 0.6, tears: 0.6}} headTilt={6} seed={2} />
        )}
      </g>
    );
  }

  // ------------------------------------------------------------------ the homestead over the years
  const era = kf(t, [
    [at(1), 0.3],
    [end(2), 1],
  ]);
  const grown = kf(t, [
    [at(3), 0],
    [end(3), 1],
  ]);
  const wedding = t > at(5) - 0.3 && t < at(6) - 0.3;
  const alone = t > at(6) - 0.3 && t < at(11) - 0.3;
  const eid = t > at(13) - 0.3 && t < at(16) - 0.3;
  const quarrel = t > at(16) - 0.3;

  if (t < at(4)) {
    return (
      <g>
        <Homestead t={t} era={era} sky="day" />
        <g opacity={1 - grown}>
          <Character who="hasanKid" uid="s7-k1" x={900} y={980} scale={0.62} expr={EXPR.smile} seed={2} />
          <Character who="mitu" uid="s7-k2" x={1060} y={985} scale={0.6} expr={EXPR.smile} seed={3} />
        </g>
        <g opacity={grown}>
          <Character who="hasanAdult" uid="s7-g1" x={900} y={985} scale={0.62} expr={EXPR.calm} seed={8} />
          <Character who="mituAdult" uid="s7-g2" x={1080} y={990} scale={0.62} expr={EXPR.smile} seed={9} />
        </g>
      </g>
    );
  }
  if (wedding) {
    const hug = kf(t, [
      [at(5), 0],
      [at(5, 0.5), 1],
    ]);
    return (
      <g>
        <Homestead t={t} era={1} sky="day" garland />
        <Character who="rahimOld" uid="s7-wr" x={1650} y={860} scale={0.6} expr={{...EXPR.calm, gazeX: -0.8}} headTurn={-0.4} seed={1} />
        <Character who="amenaOld" uid="s7-wa" x={1180} y={960} scale={0.66} expr={{...EXPR.quietTears, gazeX: -0.8, tears: 0.8, sorrow: 0.7}} headTurn={-0.5} pose={{l: {x: -150 * hug - 20, y: -560, hand: 'palm', front: true}, r: {x: -60, y: -700 + 20 * hug, hand: 'relaxed', front: true}}} seed={5} />
        <Character who="mituBride" uid="s7-wb" x={980} y={965} scale={0.66} expr={{...EXPR.cry, gazeX: 0.8, sorrow: 0.8}} headTurn={0.5} pose={{l: {u: 6, f: 3}, r: {x: 130 * hug + 20, y: -560, hand: 'palm', front: true}}} seed={9} />
      </g>
    );
  }
  if (alone) {
    // the house goes quiet; Rahim alone on the veranda; later Amena on the phone in the yard
    const phoneTime = t > at(11) - 0.3;
    return (
      <g>
        <Homestead t={t} era={1} sky="day" />
        <Character who="rahimOld" uid="s7-ra" x={1250} y={905} scale={0.62} sit expr={{...EXPR.sad, gazeX: -0.5, gazeY: 0.4, sorrow: 0.3}} headTurn={-0.2} pose={{l: {x: -40, y: -230, hand: 'relaxed', front: true}, r: {u: 12, f: 2, prop: 'stick'}}} seed={1} />
        {phoneTime && <Character who="amenaOld" uid="s7-ap2" x={700} y={980} scale={0.62} expr={EXPR.laugh} talking pose={{l: {u: 6, f: 3}, r: {x: 66, y: -818, hand: 'hold', prop: 'phone', front: true}}} seed={5} />}
      </g>
    );
  }
  if (t < at(13) - 0.3) {
    // she talks with her son for a long time; Rahim watches, waiting to be asked about
    return (
      <g>
        <Homestead t={t} era={1} sky="day" />
        <Character who="rahimOld" uid="s7-rw" x={1250} y={905} scale={0.62} sit expr={{...EXPR.sad, gazeX: -0.9, sorrow: 0.35}} headTurn={-0.6} pose={{l: {x: -40, y: -230, hand: 'relaxed', front: true}, r: {u: 12, f: 2, prop: 'stick'}}} seed={1} />
        <Character
          who="amenaOld"
          uid="s7-ap3"
          x={700}
          y={980}
          scale={0.62}
          expr={t > at(12) ? {...EXPR.smile, gazeY: 0.2} : EXPR.laugh}
          talking={t < at(12)}
          pose={{l: {u: 6, f: 3}, r: {x: 66, y: -818, hand: 'hold', prop: 'phone', front: true}}}
          seed={5}
        />
      </g>
    );
  }
  if (eid) {
    // Eid holidays: Hasan brings his mother a sari and sits with her; with his father, only a nod
    const give = kf(t, [
      [at(13, 0.3), 0],
      [at(13, 0.7), 1],
    ]);
    const sits = t > at(14) - 0.3;
    return (
      <g>
        <Homestead t={t} era={1} sky="day" />
        <Character who="rahimOld" uid="s7-re" x={1650} y={905} scale={0.62} sit expr={kfExpr(t, [[0, {...EXPR.calm, gazeX: -0.9}], [at(15), {...EXPR.sad, gazeX: -0.9, sorrow: 0.4}]])} headTurn={-0.6} pose={{l: {x: -40, y: -230, hand: 'relaxed', front: true}, r: {u: 12, f: 2, prop: 'stick'}}} seed={1} />
        <Character
          who="amenaOld"
          uid="s7-ae"
          x={1150}
          y={905}
          scale={0.62}
          sit
          expr={kfExpr(t, [[0, {...EXPR.smile, gazeX: -0.8}], [at(13, 0.7), {...EXPR.laugh, gazeX: -0.8}], [at(14), {...EXPR.smile, gazeX: -0.8}]])}
          headTurn={-0.5}
          talking={sits && Math.sin(t * 0.9) > 0}
          pose={{l: {x: -120, y: -330 + 40 * give, hand: give > 0.9 ? 'hold' : 'open', prop: give > 0.9 ? 'saree' : undefined, front: true}, r: {x: 50, y: -250, hand: 'relaxed', front: true}}}
          seed={5}
        />
        <Character
          who="hasanAdult"
          uid="s7-he"
          x={sits ? 920 : kf(t, [[at(13) - 0.3, 300], [at(13, 0.3), 880]])}
          y={sits ? 905 : 980}
          scale={0.62}
          sit={sits}
          expr={kfExpr(t, [[0, {...EXPR.smile, gazeX: 0.8}], [at(15), {...EXPR.calm, gazeX: 0.9, gazeY: 0.2}]])}
          headTurn={0.5}
          talking={sits && Math.sin(t * 0.9) <= 0}
          walk={!sits && give === 0 ? {phase: t * 7, amount: 1} : undefined}
          pose={!sits ? {l: {u: 8, f: 3, prop: 'bag'}, r: {x: 170 + 60 * give, y: -520, hand: 'hold', prop: give < 0.9 ? 'saree' : undefined, front: true}} : {l: {x: -40, y: -230, hand: 'relaxed', front: true}, r: {x: 50, y: -240, hand: 'relaxed', front: true}}}
          seed={8}
        />
      </g>
    );
  }
  // lines 16–22: Rahim complains angrily; Amena says nothing
  return (
    <g>
      <Homestead t={t} era={1} sky="evening" />
      <Character
        who="rahimOld"
        uid="s7-rq"
        x={1350}
        y={980}
        scale={0.64}
        expr={kfExpr(t, [
          [0, {...EXPR.angry, gazeX: -0.8, mouthOpen: 0}],
          [at(17), {...EXPR.angry, gazeX: -0.8}],
          [at(19), {...EXPR.sad, gazeX: -0.8, sorrow: 0.3}],
        ])}
        headTurn={-0.5}
        talking={talks('rahimOld', t)}
        pose={{l: {x: -200 + Math.sin(t * 6) * 15 * (talks('rahimOld', t) ? 1 : 0), y: -600, hand: 'open', front: true}, r: {u: 12, f: 2, prop: 'stick'}}}
        seed={1}
      />
      <Character
        who="amenaOld"
        uid="s7-aq"
        x={1000}
        y={985}
        scale={0.64}
        expr={kfExpr(t, [
          [0, {...EXPR.calm, gazeX: 0.8}],
          [at(19), {...EXPR.sad, gazeX: 0, gazeY: 0.8, sorrow: 0.5}],
          [at(21), {...EXPR.quietTears, gazeY: 0.8, tears: 0.6}],
        ])}
        headTurn={t > at(19) ? 0 : 0.5}
        seed={5}
      />
    </g>
  );
};

const shots: ShotDef[] = [
  {from: 0, a: {x: 900, y: 560, z: 1.0}, b: {x: 820, y: 580, z: 1.1}}, // time passes: the guava tree grows, the house is repainted
  {from: at(3) - 0.1, a: {x: 990, y: 660, z: 1.8}, b: {x: 990, y: 650, z: 1.9}}, // the children grow up
  {from: at(4) - 0.2, world: 'office', a: {x: 700, y: 480, z: 1.35}, b: {x: 650, y: 480, z: 1.5}}, // a job in Dhaka
  {from: at(5) - 0.3, a: {x: 1200, y: 560, z: 1.25}, b: {x: 1100, y: 600, z: 1.5}}, // Mitu's wedding
  {from: at(6) - 0.3, a: {x: 1250, y: 560, z: 1.3}, b: {x: 1250, y: 580, z: 1.7}}, // the distance grows
  {from: at(7) - 0.2, world: 'phone', a: {x: 960, y: 540, z: 1}, b: {x: 960, y: 540, z: 1.03}}, // every day, a call to his mother
  {from: at(11) - 0.3, a: {x: 950, y: 600, z: 1.15}, b: {x: 1000, y: 600, z: 1.25}}, // she chats; he is never asked about
  {from: at(12) - 0.1, a: {x: 1250, y: 560, z: 2.6}, b: {x: 1250, y: 560, z: 2.9}}, // Rahim, left out
  {from: at(13) - 0.3, a: {x: 1100, y: 600, z: 1.2}, b: {x: 1050, y: 620, z: 1.35}}, // Eid: a sari for his mother
  {from: at(15) - 0.2, a: {x: 1650, y: 560, z: 2.3}, b: {x: 1650, y: 560, z: 2.5}}, // …and nothing for his father
  {from: at(16) - 0.3, a: {x: 1180, y: 600, z: 1.4}, b: {x: 1220, y: 600, z: 1.6}}, // Rahim complains
  {from: at(19) - 0.1, a: {x: 1000, y: 540, z: 2.6}, b: {x: 1000, y: 540, z: 2.9}}, // she says nothing
  {from: at(21) - 0.2, world: 'memory', a: {x: 900, y: 640, z: 1.6}, b: {x: 900, y: 640, z: 1.75}}, // every cry, every fear…
  {from: at(22, 0.5), a: {x: 1000, y: 540, z: 2.9}, b: {x: 1000, y: 545, z: 3.1}}, // …built the distance
];

export const S07_SECONDS = T.dur;

export const S07: React.FC = () => (
  <SceneShell
    id={7}
    World={World}
    shots={shots}
    overlay={(t) => {
      const mem = t > at(21) - 0.2 && t < at(22, 0.5);
      return mem ? <div style={{position: 'absolute', inset: 0, background: 'rgba(150,110,60,1)', mixBlendMode: 'color', opacity: 0.75}} /> : null;
    }}
  />
);
