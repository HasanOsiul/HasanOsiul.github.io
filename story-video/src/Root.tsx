import React from 'react';
import {Composition} from 'remotion';
import './fonts';
import {HeadTest} from './scenes/HeadTest';
import {CharacterSheet, ExtrasSheet} from './scenes/CharacterSheet';
import {Hook, HOOK_SECONDS} from './scenes/Hook';
import {HandTest} from './scenes/HandTest';
import {BgTest} from './scenes/BgTest';
import {STORY} from './scenes/registry';
import {Full, FULL_SECONDS} from './scenes/Full';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="HeadTest" component={HeadTest} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="CharacterSheet" component={CharacterSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="Hook" component={Hook} durationInFrames={HOOK_SECONDS * 30} fps={30} width={1920} height={1080} />
    <Composition id="HandTest" component={HandTest} durationInFrames={60} fps={30} width={1920} height={1080} />
    <Composition id="ExtrasSheet" component={ExtrasSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="BgTest" component={BgTest} durationInFrames={30} fps={30} width={1920} height={1080} />
    {STORY.map(({id, C, seconds}) => (
      <Composition key={id} id={`S${String(id).padStart(2, '0')}`} component={C} durationInFrames={Math.round(seconds * 30)} fps={30} width={1920} height={1080} />
    ))}
    <Composition id="Full" component={Full} durationInFrames={Math.round(FULL_SECONDS * 30)} fps={30} width={1920} height={1080} />
  </>
);
