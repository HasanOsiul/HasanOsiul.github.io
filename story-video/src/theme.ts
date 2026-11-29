import {Easing} from 'remotion';

// One theme object: every color, easing and spring preset lives here.
export const theme = {
  ink: '#2b1d14', // outline / line-art color (warm dark brown, never pure black)
  inkSoft: 'rgba(43,29,20,0.55)',
  paper: '#efe4d0',
  skin: {
    rahim: {base: '#c68a5c', shade: '#a26a43', light: '#d9a073', lip: '#8f5a3e'},
    amena: {base: '#d29a6b', shade: '#ad7650', light: '#e3b385', lip: '#a35d4a'},
    child: {base: '#d6a073', shade: '#b07a52', light: '#e6b88a', lip: '#b56a55'},
    hasan: {base: '#c99167', shade: '#a2704b', light: '#dba67b', lip: '#97604a'},
  },
  hair: {black: '#1f1814', blackHi: '#3a2c24', grey: '#9c958c', greyHi: '#c9c3b8', greyDark: '#6e675e'},
  iris: {brown: '#5a3820', darkBrown: '#3b2414', warm: '#6b4326'},
  cloth: {
    rahimShirt: '#d6ccb4',
    rahimShirtShade: '#b4a88d',
    lungiBase: '#5f8f97',
    lungiDark: '#2f5866',
    lungiLine: '#b85b4b',
    gamchhaRed: '#c4493f',
    gamchhaLight: '#efd9c7',
    sariRose: '#a9566a',
    sariRoseDark: '#7a3550',
    sariBorder: '#5b2a4a',
    sariGold: '#c99a3e',
    blouseMustard: '#b87a2e',
    kidShirt: '#dcd0b3',
    kidShorts: '#7a5a3f',
    frockYellow: '#e2b24a',
    frockFlower: '#c8643f',
    frockLeaf: '#8a9a4a',
    hasanShirt: '#7f9bb8',
    hasanShirtShade: '#627f9d',
    trousers: '#4a3528',
    oldSari: '#ebe3cf',
    oldSariBorder: '#5f8a6a',
    oldBlouse: '#4f7a66',
    grandsonTee: '#d9653f',
    sandal: '#3b2c24',
    sandalStrap: '#5a4436',
  },
  easing: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.65, 0, 0.35, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0),
    soft: Easing.bezier(0.33, 0, 0.2, 1),
  },
  spring: {
    gentle: {damping: 200, mass: 1, stiffness: 60},
    soft: {damping: 18, mass: 1, stiffness: 80},
    snappy: {damping: 14, mass: 0.6, stiffness: 160},
  },
  font: {
    body: 'Hind Siliguri',
    title: 'Baloo Da 2',
  },
} as const;

export type SkinTone = {base: string; shade: string; light: string; lip: string};
