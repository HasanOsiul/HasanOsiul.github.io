import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import {STORY} from './registry';

/** Total length of the story in seconds. */
export const FULL_SECONDS = STORY.reduce((a, s) => a + s.seconds, 0);

/** The whole story: every scene back to back, with one continuous score and ambience track. */
export const Full: React.FC = () => {
  const {fps} = useVideoConfig();
  let t = 0;
  return (
    <AbsoluteFill style={{background: '#0b0705'}}>
      {STORY.map(({id, C, seconds}) => {
        const from = Math.round(t * fps);
        t += seconds;
        return (
          <Sequence key={id} from={from} durationInFrames={Math.round(seconds * fps)} name={`Scene ${id}`}>
            <C />
          </Sequence>
        );
      })}
      <Audio src={staticFile('audio/full_score.wav')} />
      <Audio src={staticFile('audio/full_sfx.wav')} />
    </AbsoluteFill>
  );
};
