import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/** Color grade overlay: warm or cool tint + soft contrast. */
export const Grade: React.FC<{tint?: string; strength?: number}> = ({tint = 'rgba(255,190,120,1)', strength = 0.08}) => (
  <AbsoluteFill style={{background: tint, mixBlendMode: 'soft-light', opacity: strength, pointerEvents: 'none'}} />
);

export const Vignette: React.FC<{amount?: number}> = ({amount = 0.55}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 55%, rgba(20,10,5,${amount}) 100%)`,
      pointerEvents: 'none',
    }}
  />
);

/** Animated film grain (changes every 2 frames). */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.07}) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 2) % 50;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity, mixBlendMode: 'overlay'}}>
      <svg width="100%" height="100%">
        <filter id={`grain${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Dip to black: 1 = fully black. */
export const Black: React.FC<{opacity: number}> = ({opacity}) => (
  <AbsoluteFill style={{background: '#0b0705', opacity, pointerEvents: 'none'}} />
);
