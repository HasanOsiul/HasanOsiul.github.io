import {theme} from '../theme';
import {HeadSpec} from './Head';

export type CharId =
  | 'rahim'
  | 'amena'
  | 'hasanKid'
  | 'mitu'
  | 'hasanAdult'
  | 'rahimOld'
  | 'amenaOld'
  | 'grandson'
  | 'mituAdult'
  | 'mituBride'
  | 'doctor'
  | 'shopkeeper'
  | 'neighbor'
  | 'jeweller'
  | 'boyB'
  | 'fatherB';

export const CAST_NAMES: Record<CharId, string> = {
  rahim: 'রহিম',
  amena: 'আমেনা',
  hasanKid: 'হাসান (ছোট)',
  mitu: 'মিতু',
  hasanAdult: 'হাসান (বড়)',
  rahimOld: 'রহিম (বৃদ্ধ)',
  amenaOld: 'আমেনা (বৃদ্ধ)',
  grandson: 'হাসানের ছেলে',
  mituAdult: 'মিতু (বড়)',
  mituBride: 'মিতু (বউ)',
  doctor: 'ডাক্তার',
  shopkeeper: 'দোকানদার',
  neighbor: 'প্রতিবেশী',
  jeweller: 'স্বর্ণকার',
  boyB: 'রাকিব',
  fatherB: 'রাকিবের আব্বা',
};

const rahim: HeadSpec = {
  skin: theme.skin.rahim,
  hair: 'rahim',
  beard: 'rahim',
  age: 1,
  female: false,
  cheekW: 76,
  jawW: 66,
  chinY: 112,
  eyeY: -6,
  eyeSpacing: 36,
  eyeW: 40,
  eyeH: 18,
  mouthW: 40,
  iris: theme.iris.darkBrown,
};

const amena: HeadSpec = {
  skin: theme.skin.amena,
  hair: 'amena',
  beard: 'none',
  age: 1,
  female: true,
  cheekW: 72,
  jawW: 54,
  chinY: 108,
  eyeY: -4,
  eyeSpacing: 34,
  eyeW: 39,
  eyeH: 21,
  mouthW: 32,
  iris: theme.iris.brown,
  earrings: true,
  hood: {color: theme.cloth.sariRose, shade: theme.cloth.sariRoseDark, border: theme.cloth.sariBorder, borderAccent: theme.cloth.sariGold},
};


const mituAdult: HeadSpec = {
  ...amena,
  skin: {base: '#d6a073', shade: '#b07a52', light: '#e6b88a', lip: '#b05a4c'},
  eyeW: 40,
  eyeH: 22,
  cheekW: 74,
  jawW: 58,
  chinY: 106,
  mouthW: 30,
  iris: theme.iris.warm,
  earrings: true,
  hood: {color: '#3f8a83', shade: '#2c645f', border: '#c99a3e', borderAccent: '#f1d68a'},
};
const man = (over: Partial<HeadSpec>): HeadSpec => ({...rahim, beard: 'none', ...over});

export const EXTRA_HEADS = {
  mituAdult,
  mituBride: {...mituAdult, hood: {color: '#b3263a', shade: '#7e1426', border: '#e0b54a', borderAccent: '#fff0b0'}},
  doctor: man({hair: 'neat', beard: 'moustache', glasses: true, skin: theme.skin.hasan, jawW: 60}),
  shopkeeper: man({hair: 'topi', beard: 'blackBeard', skin: {base: '#b98154', shade: '#94603b', light: '#cc9566', lip: '#8a5238'}}),
  neighbor: man({hair: 'rahim', beard: 'hasanStubble', skin: {base: '#cf9668', shade: '#a8714a', light: '#dfab7d', lip: '#95604a'}, cheekW: 80, jawW: 70}),
  jeweller: man({hair: 'balding', beard: 'moustache', glasses: true, age: 2, skin: theme.skin.amena}),
  boyB: {...rahim, hair: 'boyB', beard: 'none', age: 0, cheekW: 80, jawW: 64, chinY: 100, eyeY: 4, eyeSpacing: 35, eyeW: 37, eyeH: 21, mouthW: 28, skin: {base: '#c88f62', shade: '#a26c45', light: '#d9a477', lip: '#a85f4b'}},
  fatherB: man({hair: 'neat', beard: 'moustache', skin: {base: '#c48a5e', shade: '#9d6841', light: '#d69f72', lip: '#8f5a3e'}}),
} satisfies Record<string, HeadSpec>;

export const HEADS: Record<CharId, HeadSpec> = {
  ...EXTRA_HEADS,
  rahim,
  amena,
  hasanKid: {
    skin: theme.skin.child,
    hair: 'hasanKid',
    beard: 'none',
    age: 0,
    female: false,
    cheekW: 82,
    jawW: 66,
    chinY: 100,
    eyeY: 4,
    eyeSpacing: 36,
    eyeW: 38,
    eyeH: 22,
    mouthW: 28,
    iris: theme.iris.brown,
  },
  mitu: {
    skin: theme.skin.child,
    hair: 'mitu',
    beard: 'none',
    age: 0,
    female: true,
    cheekW: 84,
    jawW: 68,
    chinY: 98,
    eyeY: 6,
    eyeSpacing: 36,
    eyeW: 40,
    eyeH: 25,
    mouthW: 24,
    iris: theme.iris.warm,
  },
  hasanAdult: {
    skin: theme.skin.hasan,
    hair: 'hasanAdult',
    beard: 'hasanStubble',
    age: 1,
    female: false,
    cheekW: 74,
    jawW: 60,
    chinY: 114,
    eyeY: -6,
    eyeSpacing: 35,
    eyeW: 40,
    eyeH: 19,
    mouthW: 38,
    iris: theme.iris.brown,
  },
  rahimOld: {...rahim, hair: 'rahimOld', beard: 'rahimOld', age: 2, eyeH: 16},
  amenaOld: {
    ...amena,
    hair: 'amenaOld',
    age: 2,
    eyeH: 19,
    earrings: false,
    hood: {color: theme.cloth.oldSari, shade: '#cfc5ad', border: theme.cloth.oldSariBorder, borderAccent: '#e9dfc4'},
  },
  grandson: {
    skin: theme.skin.child,
    hair: 'toddler',
    beard: 'none',
    age: 0,
    female: false,
    cheekW: 86,
    jawW: 72,
    chinY: 94,
    eyeY: 10,
    eyeSpacing: 34,
    eyeW: 36,
    eyeH: 24,
    mouthW: 22,
    iris: theme.iris.brown,
  },
};
