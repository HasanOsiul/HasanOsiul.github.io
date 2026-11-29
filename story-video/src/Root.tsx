import React from 'react';
import {Composition} from 'remotion';
import './fonts';
import {HeadTest} from './scenes/HeadTest';
import {CharacterSheet} from './scenes/CharacterSheet';
import {Hook, HOOK_SECONDS} from './scenes/Hook';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="HeadTest" component={HeadTest} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="CharacterSheet" component={CharacterSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="Hook" component={Hook} durationInFrames={HOOK_SECONDS * 30} fps={30} width={1920} height={1080} />
  </>
);
