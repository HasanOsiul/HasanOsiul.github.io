import {CharId} from './cast';

export type Outfit = 'shirtLungi' | 'sari' | 'kidShirtShorts' | 'frock' | 'shirtTrousers' | 'toddlerTee';

/** Body landmarks in character space. Origin = between the feet on the floor, y up is negative. */
export type Rig = {
  outfit: Outfit;
  headY: number;
  headScale: number;
  neckTop: number;
  neckW: number;
  shoulderY: number;
  sw: number; // shoulder half width
  waistY: number;
  hemY: number; // shirt / frock hem
  hemW: number;
  legHem: number; // shorts / trouser hem (or skirt)
  ankleY: number;
  footX: number;
  armUpper: number;
  armFore: number;
  armW: number;
  handR: number;
  stoop: number; // 0..1 (old age)
};

const adultMale: Rig = {
  outfit: 'shirtLungi',
  headY: -870,
  headScale: 1,
  neckTop: -770,
  neckW: 24,
  shoulderY: -700,
  sw: 106,
  waistY: -470,
  hemY: -405,
  hemW: 104,
  legHem: -60,
  ankleY: -40,
  footX: 40,
  armUpper: 175,
  armFore: 150,
  armW: 40,
  handR: 20,
  stoop: 0,
};

const adultFemale: Rig = {
  outfit: 'sari',
  headY: -846,
  headScale: 0.96,
  neckTop: -752,
  neckW: 21,
  shoulderY: -688,
  sw: 92,
  waistY: -480,
  hemY: -470,
  hemW: 90,
  legHem: -14,
  ankleY: -14,
  footX: 34,
  armUpper: 160,
  armFore: 140,
  armW: 34,
  handR: 17,
  stoop: 0,
};

export const RIGS: Record<CharId, Rig> = {
  rahim: adultMale,
  hasanAdult: {...adultMale, outfit: 'shirtTrousers', headY: -890, neckTop: -790, shoulderY: -720, waistY: -470, hemY: -440, legHem: -30},
  rahimOld: {...adultMale, headY: -830, neckTop: -735, shoulderY: -668, stoop: 1},
  amena: adultFemale,
  amenaOld: {...adultFemale, headY: -826, neckTop: -732, shoulderY: -668, stoop: 0.5},
  hasanKid: {
    outfit: 'kidShirtShorts',
    headY: -600,
    headScale: 0.88,
    neckTop: -500,
    neckW: 18,
    shoulderY: -470,
    sw: 72,
    waistY: -290,
    hemY: -262,
    hemW: 70,
    legHem: -180,
    ankleY: -14,
    footX: 28,
    armUpper: 122,
    armFore: 104,
    armW: 28,
    handR: 15,
    stoop: 0,
  },
  mitu: {
    outfit: 'frock',
    headY: -480,
    headScale: 0.86,
    neckTop: -396,
    neckW: 16,
    shoulderY: -360,
    sw: 62,
    waistY: -280,
    hemY: -150,
    hemW: 98,
    legHem: -150,
    ankleY: -14,
    footX: 24,
    armUpper: 96,
    armFore: 84,
    armW: 24,
    handR: 13,
    stoop: 0,
  },
  grandson: {
    outfit: 'toddlerTee',
    headY: -310,
    headScale: 0.74,
    neckTop: -236,
    neckW: 14,
    shoulderY: -214,
    sw: 52,
    waistY: -128,
    hemY: -118,
    hemW: 56,
    legHem: -80,
    ankleY: -10,
    footX: 20,
    armUpper: 66,
    armFore: 58,
    armW: 22,
    handR: 12,
    stoop: 0,
  },
};
