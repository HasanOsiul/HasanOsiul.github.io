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
  // optional colour overrides (extras / other outfits)
  shirt?: string;
  shirtShade?: string;
  lower?: string; // trousers / shorts colour
  lungi?: {base: string; dark: string};
  sari?: {base: string; border: string; blouse: string; plain?: boolean};
  coat?: boolean; // doctor's white coat over the shirt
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
  handR: 23,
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
  handR: 19.5,
  stoop: 0,
};

const kid = (over: Partial<Rig>): Rig => ({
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
  handR: 17,
  stoop: 0,
  ...over,
});

export const RIGS: Record<CharId, Rig> = {
  mituAdult: {...adultFemale, headY: -830, neckTop: -737, shoulderY: -673, sw: 86, sari: {base: '#3f8a83', border: '#c99a3e', blouse: '#d9a441'}},
  mituBride: {...adultFemale, headY: -830, neckTop: -737, shoulderY: -673, sw: 86, sari: {base: '#b3263a', border: '#e0b54a', blouse: '#b3263a'}},
  doctor: {...adultMale, outfit: 'shirtTrousers', headY: -890, neckTop: -790, shoulderY: -720, waistY: -470, hemY: -330, hemW: 112, legHem: -30, coat: true, lower: '#3d3f4a'},
  shopkeeper: {...adultMale, shirt: '#f1ede2', shirtShade: '#cfc8b6', hemY: -330, lungi: {base: '#4f6d8c', dark: '#24364d'}},
  neighbor: {...adultMale, shirt: '#7d9a5a', shirtShade: '#5f7a42', lungi: {base: '#8a5a8a', dark: '#4d2b4d'}},
  jeweller: {...adultMale, outfit: 'shirtTrousers', headY: -890, neckTop: -790, shoulderY: -720, hemY: -440, legHem: -30, shirt: '#d9b25c', shirtShade: '#b28c3c', lower: '#5a4a3a'},
  boyB: kid({shirt: '#8fb3d9', lower: '#3d4f66'}),
  fatherB: {...adultMale, outfit: 'shirtTrousers', headY: -890, neckTop: -790, shoulderY: -720, hemY: -440, legHem: -30, shirt: '#e8e2d2', shirtShade: '#c7bfa9', lower: '#3b3530'},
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
    handR: 17,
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
    handR: 15,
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
    handR: 13.5,
    stoop: 0,
  },
};
