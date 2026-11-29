import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme} from '../theme';

export type SubLine = {
  text: string;
  start: number; // seconds
  end: number; // seconds
  /** Optional exact word timings (seconds). Filled in from the real voiceover later. */
  words?: {w: string; start: number; end: number}[];
};

/**
 * Split a line's duration across its words, weighted by word length
 * (used until real word timings from the voiceover are available).
 */
const estimateWords = (line: SubLine) => {
  const ws = line.text.split(/\s+/).filter(Boolean);
  const weights = ws.map((w) => Math.max(2, [...w].length) + (/[,।?!]$/.test(w) ? 3 : 0));
  const total = weights.reduce((a, b) => a + b, 0);
  const speakEnd = line.end - Math.min(0.25, (line.end - line.start) * 0.08);
  let t = line.start;
  return ws.map((w, i) => {
    const d = ((speakEnd - line.start) * weights[i]) / total;
    const item = {w, start: t, end: t + d};
    t += d;
    return item;
  });
};

/** Karaoke-style subtitles: the word being spoken lights up, the rest stay readable. */
export const Subtitles: React.FC<{lines: SubLine[]}> = ({lines}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const line = lines.find((l) => t >= l.start - 0.05 && t < l.end + 0.15);
  if (!line) return null;
  const words = line.words ?? estimateWords(line);
  const appear = interpolate(t, [line.start - 0.05, line.start + 0.15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: theme.easing.out,
  });
  const leave = interpolate(t, [line.end, line.end + 0.15], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 70, pointerEvents: 'none'}}>
      <div
        style={{
          maxWidth: 1500,
          textAlign: 'center',
          fontFamily: theme.font.body,
          fontWeight: 600,
          fontSize: 50,
          lineHeight: 1.45,
          padding: '10px 30px 14px',
          borderRadius: 14,
          background: 'rgba(15,10,8,0.55)',
          opacity: appear * leave,
          transform: `translateY(${(1 - appear) * 14}px)`,
        }}
      >
        {words.map((w, i) => {
          const active = t >= w.start && t < w.end;
          const spoken = t >= w.end;
          const pop = active ? interpolate(t, [w.start, w.start + 0.12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                margin: '0 7px',
                color: active ? '#ffd166' : spoken ? '#fff6e6' : 'rgba(255,246,230,0.72)',
                transform: `translateY(${-3 * pop}px) scale(${1 + 0.06 * pop})`,
                textShadow: '0 2px 6px rgba(0,0,0,0.6)',
              }}
            >
              {w.w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
