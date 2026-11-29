import React from 'react';
import {Hook, HOOK_SECONDS} from './Hook';
import {S02, S02_SECONDS} from './S02';
import {S03, S03_SECONDS} from './S03';
import {S04, S04_SECONDS} from './S04';
import {S05, S05_SECONDS} from './S05';
import {S06, S06_SECONDS} from './S06';
import {S07, S07_SECONDS} from './S07';
import {S08, S08_SECONDS} from './S08';
import {S09, S09_SECONDS} from './S09';
import {S10, S10_SECONDS} from './S10';
import {S11, S11_SECONDS} from './S11';
import {S12, S12_SECONDS} from './S12';
import {S13, S13_SECONDS} from './S13';

/** All story scenes in order with their lengths (seconds). */
export const STORY: {id: number; C: React.FC; seconds: number}[] = [
  {id: 1, C: Hook, seconds: HOOK_SECONDS},
  {id: 2, C: S02, seconds: S02_SECONDS},
  {id: 3, C: S03, seconds: S03_SECONDS},
  {id: 4, C: S04, seconds: S04_SECONDS},
  {id: 5, C: S05, seconds: S05_SECONDS},
  {id: 6, C: S06, seconds: S06_SECONDS},
  {id: 7, C: S07, seconds: S07_SECONDS},
  {id: 8, C: S08, seconds: S08_SECONDS},
  {id: 9, C: S09, seconds: S09_SECONDS},
  {id: 10, C: S10, seconds: S10_SECONDS},
  {id: 11, C: S11, seconds: S11_SECONDS},
  {id: 12, C: S12, seconds: S12_SECONDS},
  {id: 13, C: S13, seconds: S13_SECONDS},
];
