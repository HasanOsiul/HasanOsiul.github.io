/**
 * Shared tools for every story scene.
 *
 * A scene is a "world" drawn at time t (seconds) plus a list of camera shots. All timing is
 * expressed relative to the script lines (src/data/timeline.json), so when the real voiceover
 * replaces the estimated timings every action, shot and subtitle moves with it.
 */
import React from 'react';
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import timeline from '../data/timeline.json';
import {Expr, mixExpr} from '../char/expressions';
import {Grade, Grain, Vignette, Black} from '../fx/Effects';
import {Subtitles} from '../fx/Subtitles';
import {theme} from '../theme';
import {useFonts} from '../fonts';

export type Line = {text: string; start: number; end: number; who: string; par: number};
export type SceneData = {id: number; title: string; start: number; duration: number; lines: Line[]};

export const SCENES = timeline.scenes as SceneData[];
export const sceneData = (id: number) => SCENES.find((s) => s.id === id)!;

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Timing helper bound to one scene. */
export const timing = (id: number) => {
  const sd = sceneData(id);
  const L = sd.lines;
  return {
    sd,
    L,
    /** start time of line i, optionally + fraction of its length */
    at: (i: number, frac = 0) => L[i].start + (L[i].end - L[i].start) * frac,
    end: (i: number) => L[i].end,
    /** is this speaker talking at t? (mouth moves) */
    talks: (who: string, t: number) => L.some((l) => l.who === who && t >= l.start + 0.05 && t < l.end - 0.12),
    dur: sd.duration,
  };
};

/** Piecewise interpolation through keyframes [[t, v], ...] with an ease between each pair. */
export const kf = (t: number, keys: [number, number][], ease = theme.easing.inOut) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0] = keys[i];
    const [t1, v1] = keys[i + 1];
    if (t <= t1) {
      const p = t1 === t0 ? 1 : ease((t - t0) / (t1 - t0));
      return v0 + (v1 - v0) * p;
    }
  }
  return keys[keys.length - 1][1];
};

/** Expression keyframes: [[t, Expr], ...] with smooth blends (0.6 s by default) */
export const kfExpr = (t: number, keys: [number, Expr][], blend = 0.6): Expr => {
  let cur = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [ti, e] = keys[i];
    if (t < ti) break;
    cur = mixExpr(cur, e, Math.min(1, (t - ti) / blend));
  }
  return cur;
};

/** Point keyframes for IK hand targets. */
export const kfPt = (t: number, keys: [number, number, number][], ease = theme.easing.inOut) => ({
  x: kf(t, keys.map(([tt, x]) => [tt, x] as [number, number]), ease),
  y: kf(t, keys.map(([tt, , y]) => [tt, y] as [number, number]), ease),
});

export type Cam = {x: number; y: number; z: number};
export type ShotDef = {from: number; to?: number; a: Cam; b?: Cam; world?: string};

const CamView: React.FC<{shot: ShotDef; next: number; World: React.FC<{t: number; world?: string}>; fade: number}> = ({shot, next, World, fade}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = shot.from + frame / fps;
  const p = interpolate(t, [shot.from, next], [0, 1], {...clamp, easing: theme.easing.soft});
  const b = shot.b ?? shot.a;
  const cam = {x: shot.a.x + (b.x - shot.a.x) * p, y: shot.a.y + (b.y - shot.a.y) * p, z: shot.a.z + (b.z - shot.a.z) * p};
  const opacity = fade > 0 ? interpolate(frame, [0, fade], [0, 1], {...clamp, easing: theme.easing.inOut}) : 1;
  return (
    <AbsoluteFill style={{opacity}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform={`translate(960 540) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
          <World t={t} world={shot.world} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Renders a scene: camera shots over a world, colour grade, subtitles, fades.
 * Shots cross-dissolve (0.33 s). `overlay` renders above the picture but under subtitles.
 */
export const SceneShell: React.FC<{
  id: number;
  World: React.FC<{t: number; world?: string}>;
  shots: ShotDef[];
  tint?: string;
  grade?: number;
  vignette?: number;
  overlay?: (t: number) => React.ReactNode;
}> = ({id, World, shots, tint = 'rgba(255,196,140,1)', grade = 0.1, vignette = 0.5, overlay}) => {
  useFonts();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sd = sceneData(id);
  const sec = (s: number) => Math.round(s * fps);
  const X = sec(0.33);
  const t = frame / fps;
  const fadeIn = interpolate(t, [0, 0.7], [1, 0], clamp);
  const fadeOut = interpolate(t, [sd.duration - 0.7, sd.duration], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: '#0b0705'}}>
      {shots.map((s, i) => {
        const next = i < shots.length - 1 ? shots[i + 1].from : sd.duration;
        return (
          <Sequence key={i} from={sec(s.from)} durationInFrames={Math.max(1, sec(next - s.from) + (i < shots.length - 1 ? X : 0))}>
            <CamView shot={s} next={next} World={World} fade={i === 0 ? 0 : X} />
          </Sequence>
        );
      })}
      {overlay && overlay(t)}
      <Grade tint={tint} strength={grade} />
      <Vignette amount={vignette} />
      <Grain opacity={0.05} />
      <Subtitles lines={sd.lines} />
      <Black opacity={Math.max(fadeIn, fadeOut)} />
    </AbsoluteFill>
  );
};

/** Lighting overlay inside the world (evening / night / sunset). */
export const Light: React.FC<{mode: 'day' | 'evening' | 'night' | 'sunset' | 'lamp'; amount?: number}> = ({mode, amount = 1}) => {
  const fill =
    mode === 'night'
      ? 'rgba(20,28,60,0.55)'
      : mode === 'evening'
        ? 'rgba(90,60,90,0.28)'
        : mode === 'sunset'
          ? 'rgba(255,140,60,0.18)'
          : mode === 'lamp'
            ? 'rgba(40,20,10,0.45)'
            : 'rgba(0,0,0,0)';
  return <rect x={-2000} y={-2000} width={6000} height={6000} fill={fill} opacity={amount} style={{mixBlendMode: mode === 'sunset' ? 'soft-light' : 'multiply'}} />;
};

/** Warm glow (a lamp or the cooking fire), added on top of a darkened scene. */
export const Glow: React.FC<{x: number; y: number; r: number; color?: string; flicker?: number; t: number}> = ({x, y, r, color = '255,190,110', flicker = 0, t}) => {
  const f = 1 + (flicker ? Math.sin(t * 13) * 0.04 * flicker + Math.sin(t * 7.3) * 0.05 * flicker : 0);
  const id = `glow${Math.round(x)}${Math.round(y)}`;
  return (
    <g style={{mixBlendMode: 'screen'}}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={`rgba(${color},0.55)`} />
          <stop offset="0.45" stopColor={`rgba(${color},0.18)`} />
          <stop offset="1" stopColor={`rgba(${color},0)`} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r * f} fill={`url(#${id})`} />
    </g>
  );
};
