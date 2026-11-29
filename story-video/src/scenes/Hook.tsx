import {useFonts} from '../fonts';
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Character, Pose} from '../char/Character';
import {EXPR, Expr, mixExpr} from '../char/expressions';
import {HospitalBack, BedBack, BedFront, Stool} from '../bg/Hospital';
import {Grade, Grain, Vignette, Black} from '../fx/Effects';
import {Subtitles, SubLine} from '../fx/Subtitles';
import {theme} from '../theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/**
 * Narration of the hook, with ESTIMATED timings (seconds).
 * When the real voiceover arrives these are replaced with the measured timings.
 */
export const HOOK_LINES: (SubLine & {who?: 'hasan'})[] = [
  {text: 'হাসপাতালের বিছানায় অসুস্থ বাবা শুয়ে আছেন।', start: 0.8, end: 4.2},
  {text: 'পাশে বসে মা তাঁর মুখে খাবার তুলে দিচ্ছেন।', start: 4.6, end: 8.0},
  {text: 'দরজার সামনে দাঁড়িয়ে ছেলেটা হঠাৎ বলে উঠল,', start: 8.6, end: 11.8},
  {text: '— মা, এই মানুষটা তোমারে ত্রিশ বছর ধরে মারছে।', start: 12.2, end: 15.6, who: 'hasan'},
  {text: 'কত রাত তোমার কান্না শুনে আমরা ঘুমাইতে পারি নাই।', start: 15.9, end: 19.6, who: 'hasan'},
  {text: 'আজ এই মানুষটার জীবন বাঁচানোর জন্য তুমি তোমার শেষ সম্বলটাও বিক্রি করে দিলা?', start: 19.9, end: 25.4, who: 'hasan'},
  {text: 'মা কিছুক্ষণ চুপ করে রইলেন।', start: 26.2, end: 28.8},
  {text: 'তারপর এমন একটা উত্তর দিলেন, যা শুনে হাসপাতালের বিছানায় শুয়ে থাকা মানুষটাও নিজের চোখের পানি ধরে রাখতে পারলেন না।', start: 29.4, end: 37.6},
  {text: 'কিন্তু কী বলেছিলেন সেই মা?', start: 38.4, end: 41.0},
  {text: 'আর কী এমন ঘটেছিল এই পরিবারের সঙ্গে?', start: 41.4, end: 44.6},
];

export const HOOK_SECONDS = 50;
const TITLE_AT = 45.2;

const hasanSpeaking = (t: number) => HOOK_LINES.some((l) => l.who === 'hasan' && t >= l.start && t < l.end - 0.1);

type Cam = {x: number; y: number; z: number};

/** The hospital world at absolute time t (seconds). Every shot is a camera looking at it. */
const World: React.FC<{t: number}> = ({t}) => {
  // Amena feeds Rahim until Hasan appears in the doorway (≈9.4 s), then she stops and looks up.
  const feeding = t < 9.4;
  const cyc = feeding ? (Math.sin(((t - 0.3) / 3.2) * Math.PI * 2 - Math.PI / 2) + 1) / 2 : 0;
  const k = theme.easing.inOut(cyc);
  const feedPose: Pose = {
    l: {u: 8, f: -58, front: true, prop: 'bowl'},
    r: {u: 30 + (146 - 30) * k, f: -62 + (186 + 62) * k, front: true, prop: 'spoon'},
  };

  const lookAtHasan = {gazeX: 0.9, gazeY: -0.1};
  const amenaExpr: Expr =
    t < 9.4
      ? EXPR.tired
      : t < 26
        ? mixExpr(EXPR.tired, {...EXPR.sad, ...lookAtHasan, sorrow: 0.5}, interpolate(t, [9.4, 10.4], [0, 1], clamp))
        : t < 38
          ? mixExpr({...EXPR.sad, ...lookAtHasan, sorrow: 0.5}, {...EXPR.quietTears, gazeX: 0.1, gazeY: 0.75, tears: 0.7}, interpolate(t, [26.4, 28.4], [0, 1], clamp))
          : {...EXPR.quietTears, gazeX: 0.1, gazeY: 0.8, tears: 1};

  // Rahim: eyes closed, listening; then the silent tear (from ≈31 s).
  const rahimExpr: Expr = mixExpr(
    {...EXPR.closed, browIn: -4, browOut: 3, smile: -0.3, mouthOpen: feeding ? Math.max(0, (k - 0.75) * 1.2) : 0},
    {...EXPR.sobClosed, smile: -0.55},
    interpolate(t, [30.6, 33.5], [0, 1], clamp),
  );

  // Hasan walks into the doorway 8.6–10.2 s, speaks 12.2–25.4 s; his eyes fill as he speaks.
  const hasanIn = interpolate(t, [8.6, 10.2], [0, 1], {...clamp, easing: theme.easing.out});
  const talking = hasanSpeaking(t);
  const hasanExpr: Expr =
    t < 12
      ? {...EXPR.hurtAngry, mouthOpen: 0, tears: 0, sorrow: 0.2}
      : t < 25.6
        ? {
            ...EXPR.hurtAngry,
            sorrow: interpolate(t, [12, 24], [0.25, 0.75], clamp),
            tears: interpolate(t, [16, 23], [0.2, 0.85], clamp),
            browIn: interpolate(t, [12, 24], [2, -8], clamp),
          }
        : {...EXPR.quietTears, gazeY: 0.6, gazeX: -0.4, sorrow: 0.75, tears: 0.8};
  // he opens his hand toward his mother on the last question
  const g = interpolate(t, [19.9, 20.6, 23.8, 24.5], [0, 1, 1, 0], clamp);

  return (
    <g>
      <HospitalBack />
      <BedBack />
      <defs>
        <clipPath id="hk-bedclip">
          <rect x={0} y={0} width={1920} height={655} />
        </clipPath>
      </defs>
      <g clipPath="url(#hk-bedclip)">
        <g transform="rotate(-14 690 640)">
          <Character who="rahimOld" uid="hk-r" x={690} y={931} scale={0.62} expr={rahimExpr} pose={{l: {u: 6, f: 2}, r: {u: 6, f: 2}}} blinkOverride={0} seed={2} gamchha={false} />
        </g>
      </g>
      <BedFront />
      <Stool x={470} y={800} />
      <Character who="amenaOld" uid="hk-a" x={470} y={968} scale={0.66} sit expr={amenaExpr} pose={feedPose} headTurn={t < 9.4 ? 0.55 : 0.75} seed={5} />
      <g opacity={hasanIn}>
        <Character
          who="hasanAdult"
          uid="hk-h"
          x={1720 - 80 * hasanIn}
          y={930}
          scale={0.78}
          expr={hasanExpr}
          talking={talking}
          pose={{l: {u: 8, f: 4}, r: {u: 8 + 30 * g, f: 4 - 80 * g}}}
          headTurn={-0.6}
          seed={8}
        />
      </g>
    </g>
  );
};

const Shot: React.FC<{from: Cam; to: Cam; start: number; dur: number; fadeIn?: number}> = ({from, to, start, dur, fadeIn = 0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = interpolate(frame, [0, dur], [0, 1], {...clamp, easing: theme.easing.soft});
  const cam = {x: from.x + (to.x - from.x) * p, y: from.y + (to.y - from.y) * p, z: from.z + (to.z - from.z) * p};
  const t = (start + frame) / fps;
  const opacity = fadeIn > 0 ? interpolate(frame, [0, fadeIn], [0, 1], {...clamp, easing: theme.easing.inOut}) : 1;
  return (
    <AbsoluteFill style={{opacity}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform={`translate(960 540) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
          <World t={t} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - 6, fps, config: theme.spring.gentle});
  const line = spring({frame: frame - 24, fps, config: theme.spring.gentle});
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div
        style={{
          fontFamily: theme.font.title,
          fontWeight: 700,
          fontSize: 112,
          color: '#f6ead2',
          textShadow: '0 6px 30px rgba(0,0,0,0.6)',
          opacity: s,
          transform: `translateY(${(1 - s) * 30}px) scale(${0.94 + s * 0.06})`,
        }}
      >
        যে মানুষটা কখনো আপন হলো না
      </div>
      <div style={{width: 520 * line, height: 3, background: 'rgba(246,234,210,0.75)', marginTop: 18, borderRadius: 2}} />
    </AbsoluteFill>
  );
};

// Shot list: [start s, end s, camera from, camera to]
const SHOTS: [number, number, Cam, Cam][] = [
  [0, 8.3, {x: 960, y: 540, z: 1}, {x: 900, y: 550, z: 1.1}], // ward, Amena feeding Rahim
  [8.3, 12.0, {x: 1080, y: 530, z: 1.22}, {x: 1120, y: 520, z: 1.28}], // Hasan steps into the doorway, Amena stops
  [12.0, 19.7, {x: 1640, y: 345, z: 2.15}, {x: 1640, y: 335, z: 2.35}], // Hasan speaks
  [19.7, 22.4, {x: 520, y: 590, z: 2.4}, {x: 515, y: 582, z: 2.5}], // Amena listens
  [22.4, 25.9, {x: 1640, y: 318, z: 2.6}, {x: 1640, y: 314, z: 2.8}], // Hasan, closer, eyes wet
  [25.9, 29.2, {x: 512, y: 572, z: 2.6}, {x: 510, y: 566, z: 2.75}], // the mother is silent
  [29.2, 38.0, {x: 650, y: 470, z: 2.5}, {x: 646, y: 458, z: 3.0}], // Rahim's silent tear
  [38.0, 41.2, {x: 505, y: 560, z: 2.8}, {x: 505, y: 556, z: 2.95}], // Amena, tears
  [41.2, HOOK_SECONDS, {x: 960, y: 540, z: 1.18}, {x: 960, y: 540, z: 1.02}], // pull back, title
];

export const Hook: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sec = (s: number) => Math.round(s * fps);
  const X = sec(0.33); // crossfade length

  const darken = interpolate(frame, [sec(TITLE_AT - 0.6), sec(TITLE_AT + 0.6)], [0, 0.62], clamp);
  const endFade = interpolate(frame, [sec(HOOK_SECONDS - 1.2), sec(HOOK_SECONDS)], [0, 1], clamp);
  const startFade = interpolate(frame, [0, sec(1)], [1, 0], clamp);

  return (
    <AbsoluteFill style={{background: '#0b0705'}}>
      {SHOTS.map(([a, b, from, to], i) => (
        <Sequence key={i} from={sec(a)} durationInFrames={sec(b - a) + (i < SHOTS.length - 1 ? X : 0)}>
          <Shot start={sec(a)} dur={sec(b - a)} fadeIn={i === 0 ? 0 : X} from={from} to={to} />
        </Sequence>
      ))}
      <Black opacity={darken} />
      <Sequence from={sec(TITLE_AT)}>
        <Title />
      </Sequence>
      <Grade tint="rgba(255,196,140,1)" strength={0.1} />
      <Vignette amount={0.5} />
      <Grain opacity={0.05} />
      <Subtitles lines={HOOK_LINES} />
      <Black opacity={Math.max(startFade, endFade)} />

      {/* Music sits low under speech so the voiceover stays clear, a little higher in pauses and on the title. */}
      <Audio
        src={staticFile('audio/hook_bgm.wav')}
        volume={(f) => {
          const t = f / fps;
          // Test mix (no voice yet). With the voiceover these become ~0.3 under speech / 0.5 in pauses.
          if (t > TITLE_AT - 0.5) return 1;
          const speaking = HOOK_LINES.some((l) => t >= l.start - 0.2 && t < l.end + 0.3);
          return speaking ? 0.7 : 0.85;
        }}
      />
      <Audio src={staticFile('audio/hook_sfx.wav')} volume={1} />
    </AbsoluteFill>
  );
};
