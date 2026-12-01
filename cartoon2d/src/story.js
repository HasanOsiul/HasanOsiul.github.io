// ===== উঠোনের মাঝখানে — shot list =====
'use strict';
const tw = (o, d = 0.7, e = 'inOut', dl = 0) => { const r = {}; for (const k in o) r[k] = [o[k], d, e, dl]; return r; };
const at = (v, dl = 0) => [v, 0.01, 'linear', dl];
const mv = (v, d, dl = 0, e = 'inOut') => [v, d, e, dl];
const J = (...objs) => Object.assign({}, ...objs);
const VF = 602, GR = 652; // veranda floor, courtyard ground
const DX = 930;          // Dadi's sitting spot (left of the last post)
const BX = 2045;         // Babu's spot at the right veranda edge
const SIT = J(POSE.sitEdge, { aF: 32, eF: 42, aB: 22, eB: 34 });
const dadiSit = (o) => J({ char: 'dadi', x: DX, y: GR, face: 1, ghomta: 0.6 }, SIT, o || {});
const basket = { char: 'prop', kind: 'basket', x: 868, y: VF + 2 };
const AMB = (s, a) => { s.amb = a; return s; };

// ================= HOOK =================
AMB(shot({ id: 'h1_lowcam', set: 'yard', env: { time: 'afternoon', fgItems: ['pebbles'], line: false }, cam: { x: 1900, y: 615, z: 2.8 },
  actors: {
    dadi: dadiSit({ bean: 1, fidget: 0.8, hold: 'bean' }), basket,
    babu: { char: 'babu', x: BX, y: VF, face: -1, ...POSE.squat, aF: 70, eF: 5, smile: 0.6, lookY: 0.6 },
    car: { char: 'prop', kind: 'car', x: 1995, y: 668, flip: 1 },
  },
  beats: [
    { d: 0.6 },
    { d: 4.2, do: { car: { x: mv(1046, 3.8, 0, 'out') }, cam: { x: mv(1110, 3.9, 0.05, 'out') }, babu: { aF: mv(20, 0.6) } }, sfx: [['roll', 0, 3.6]] },
    { d: 0.9, sfx: [['tok', 0]] },
  ] }), 'afternoon');

AMB(shot({ id: 'h2_dadi', set: 'yard', env: { time: 'afternoon', line: false }, cam: { x: 985, y: 505, z: 2.35 },
  actors: { dadi: dadiSit({ bean: 1, fidget: 0.8, hold: 'bean' }), basket, car: { char: 'prop', kind: 'car', x: 1046, y: 668, flip: 1, rot: 6 } },
  beats: [
    { d: 1.2, do: { dadi: { fidget: mv(0, 0.4), head: mv(14, 0.6, 0.2), lookY: mv(0.9, 0.5, 0.2), lookX: mv(0.8, 0.5, 0.2), smile: mv(0.35, 0.8, 0.4) } } },
    { d: 1.6, do: { dadi: { hold: at(''), lean: mv(30, 0.8), aF: mv(22, 0.8), eF: mv(4, 0.8), head: mv(22, 0.8) } } },
    { d: 1.0, do: { dadi: { hold: at('car'), lean: mv(-4, 0.8), aF: mv(52, 0.8), eF: mv(68, 0.8), head: mv(-4, 0.8), lookY: mv(-0.2, 0.5), lookX: mv(1, 0.5) }, car: { vis: at(0) } } },
    { say: ['দাদি', 'ড্রাইভার কই? খালি গাড়ি পাঠাইছস যে!'], do: { dadi: { smile: mv(0.6, 0.5), brow: mv(0.35, 0.5), aF: mv(66, 0.5, 0.4), eF: mv(54, 0.5, 0.4), wheel: mv(4, 2.2, 0.6) }, cam: { z: mv(2.55, 4, 0, 'sine') } } },
  ] }), 'afternoon');

AMB(shot({ id: 'h3_babu', set: 'yard', env: { time: 'afternoon', line: false }, cam: { x: 2060, y: 520, z: 2.7 },
  actors: { babu: { char: 'babu', x: BX, y: VF, face: -1, ...POSE.squat, aF: 30, eF: 20, aB: 10, smile: 0.7 } },
  beats: [
    { d: 1.6, do: { babu: { laugh: mv(1, 0.2), smile: mv(1, 0.2), mouth: mv(0.35, 0.2), shake: mv(1, 0.2) } } },
    { d: 0.5, do: { babu: { shake: mv(0, 0.3), laugh: mv(0, 0.3), mouth: mv(0, 0.3), smile: mv(0.7, 0.3) } } },
    { d: 1.4, do: { babu: J(tw(POSE.stand, 0.5), { x: mv(2018, 0.6, 0.45), y: mv(626, 0.6, 0.45), aF: mv(14, 0.5), aB: mv(-10, 0.5) }) } },
    { say: ['নীলা', 'বাবু, ওই দিকে যাইস না। এইখানে খেল।'], off: true, do: { babu: { smile: mv(0, 0.3), face: mv(1, 0.25, 0.3), lookX: mv(0.6, 0.3, 0.3), head: mv(-6, 0.3, 0.3), eyeL: mv(1.15, 0.2), eyeR: mv(1.15, 0.2) } } },
    { d: 1.6, do: { babu: J({ face: mv(-1, 0.25), x: mv(BX, 0.6, 0.25), y: mv(VF, 0.6, 0.25), head: mv(0, 0.4) }, tw(POSE.squat, 0.5, 'inOut', 0.85)) } },
  ] }), 'afternoon');

AMB(shot({ id: 'h4_dadi_push', set: 'yard', env: { time: 'afternoon', line: false }, cam: { x: 990, y: 520, z: 2.3 },
  actors: { dadi: dadiSit({ bean: 1, hold: 'car', aF: 66, eF: 54, smile: 0.5, lookX: 1 }), basket, car: { char: 'prop', kind: 'car', x: 1040, y: 668, flip: 0, vis: 0 } },
  beats: [
    { d: 1.0, do: { dadi: { lean: mv(30, 0.9), aF: mv(24, 0.9), eF: mv(4, 0.9), head: mv(18, 0.9) } } },
    { d: 0.8, do: { dadi: { hold: at(''), aF: mv(32, 0.5, 0.1) }, car: { vis: at(1), x: mv(1060, 0.5, 0.1) } } },
  ] }), 'afternoon');

AMB(shot({ id: 'h5_babu_stop', set: 'yard', env: { time: 'afternoon', line: false }, cam: { x: 2040, y: 510, z: 2.6 },
  actors: { babu: { char: 'babu', x: BX, y: VF, face: -1, ...POSE.squat, smile: 0.5 } },
  beats: [
    { d: 0.9, do: { babu: J(tw(POSE.stand, 0.35), { aF: mv(150, 0.35, 0.05, 'out'), eF: mv(10, 0.35, 0.05), aB: mv(140, 0.35, 0.05, 'out'), eB: mv(10, 0.35, 0.05), eyeL: mv(1.2, 0.2), eyeR: mv(1.2, 0.2), mouth: mv(0.3, 0.2) }) } },
    { say: ['বাবু', 'দাদি, গাড়িটা তোমার কাছে থাক। গাড়ি গেলে মা বকে না।'], do: { babu: { mouth: mv(0, 0.2), smile: mv(0.35, 0.4), brow: mv(0.3, 0.5), aF: mv(120, 0.6, 1.0), aB: mv(110, 0.6, 1.0), head: mv(6, 0.8, 1.8) } } },
  ] }), 'afternoon');

AMB(shot({ id: 'h6_dadi_react', set: 'yard', env: { time: 'afternoon', line: false }, cam: { x: 975, y: 480, z: 3.0 },
  actors: { dadi: dadiSit({ bean: 1, lean: 22, aF: 32, eF: 10, head: 6, lookX: 1, smile: 0.4 }) },
  beats: [
    { d: 1.0, do: { dadi: { smile: mv(0, 0.8), mouth: mv(0.16, 0.7, 0.2), brow: mv(0.5, 0.8) } } },
    { d: 1.6, do: { dadi: { lean: mv(4, 1.2), head: mv(0, 1.0), lookX: mv(0.9, 1) } } },
    { d: 1.2, do: { dadi: { mouth: mv(0.05, 0.6), lookX: mv(1, 0.6) }, cam: { z: mv(3.15, 2.8, 0, 'sine') } } },
  ] }), 'afternoon');

AMB(shot({ id: 'h7_wide', set: 'yard', env: { time: 'afternoon', line: false, fgItems: ['leaf'] }, cam: { x: 1500, y: 500, z: 1.32 },
  actors: {
    dadi: dadiSit({ bean: 1, lean: 4, aF: 32, eF: 12, lookX: 1, brow: 0.4 }), basket,
    babu: { char: 'babu', x: BX, y: VF, face: -1, aF: 20, aB: 10 },
    car: { char: 'prop', kind: 'car', x: 1060, y: 668, rot: 10 },
  },
  beats: [
    { d: 0.4, do: { babu: { face: mv(1, 0.25) } } },
    { d: 2.6, do: { babu: { x: mv(2270, 1.8, 0, 'linear'), vis: mv(0, 0.4, 1.5) }, dadi: { lookX: mv(1, 1.0) } } },
    { d: 1.0, do: { dadi: { head: mv(10, 0.8), lookY: mv(0.8, 0.6), lookX: mv(0.6, 0.6), smile: mv(0.15, 0.8) } } },
    { d: 2.2, do: { dadi: { lean: mv(28, 0.8), aF: mv(26, 0.8), eF: mv(4, 0.8) }, car: { rot: mv(0, 0.6, 0.9), x: mv(1046, 0.6, 0.9) } } },
    { d: 0.8, do: { dadi: { lean: mv(-4, 0.8), aF: mv(32, 0.8), eF: mv(40, 0.8) } } },
  ] }), 'afternoon');

const h8 = AMB(shot({ id: 'h8_wheel', set: 'yard', env: { time: 'afternoon', line: false, fg: false }, cam: { x: 1046, y: 652, z: 5.0 },
  actors: {
    car: { char: 'prop', kind: 'car', x: 1046, y: 668, s: 1 },
    finger: { char: 'prop', kind: 'finger', x: 1068, y: 560, rot: -18, s: 0.42, skin: '#b9825a' },
  },
  beats: [
    { d: 0.5, do: { finger: { y: mv(655, 0.6, 0, 'out') } } },
    { d: 3.2, do: { car: { wheel: mv(-5.5, 3.0, 0.1, 'sine') }, finger: { x: mv(1062, 1.4, 0.1, 'sine'), rot: mv(-26, 1.4, 0.1) } }, sfx: [['kirkir', 0.1, 2.9]] },
    { d: 1.3, do: { car: { wheel: mv(-8, 1.3, 0, 'out') }, finger: { y: mv(600, 0.7, 0.2, 'in'), vis: mv(0, 0.4, 0.5) }, cam: { z: mv(6.5, 1.3, 0, 'in') } }, sfx: [['chairs', 0.6]] },
  ] }), 'afternoon');
h8.irisOut = { x: 960 + (1046 + 13 - 1046) * 6.5, y: 540 + (663 - 652) * 6.5, dur: 1.0 };

// ================= SCENE 1: Neela's first morning =================
const chairs = (x0) => { const o = {}; for (let i = 0; i < 5; i++) o['ch' + i] = { char: 'prop', kind: 'chair', x: x0 + (i % 2) * 6, y: 640 - i * 9, s: 1.3, color: ['#d9453f', '#2f7fbf', '#d9453f', '#e0a020', '#2f7fbf'][i], z: -1 }; return o; };
const s1Actors = () => J({
  dadi: { char: 'dadi', x: 1250, y: 772, s: 1.08, face: 1, ...POSE.sitPiri, aF: 48, eF: 80, hold: 'cup', holdColor: '#5aa0d0', ghomta: 0.6, lookX: 0.8 },
  piriD: { char: 'prop', kind: 'piri', x: 1262, y: 774, s: 1.08 },
  neela: { char: 'neelaB', x: 1440, y: 776, s: 1.08, face: -1, ...POSE.sitPiri, aF: 48, eF: 80, hold: 'cup', holdColor: '#d04848', ghomta: 0, smile: 0.25 },
  piriN: { char: 'prop', kind: 'piri', x: 1428, y: 778, s: 1.08 },
  roni: { char: 'roni', x: 1330, y: 800, s: 1.1, face: 1, smile: 0.4 },
  mitu: { char: 'mitu', x: 1560, y: 806, s: 1.1, face: -1, smile: 0.5 },
  jamal: { char: 'jamal', x: 1760, y: 668, face: -1, ...POSE.sitEdge, aF: 80, eF: 0, brow: 0.3 },
  chairJ: { char: 'prop', kind: 'chair', x: 1752, y: 670, s: 1.45, color: '#2f7fbf', flip: 1 },
  sohel: { char: 'sohel', x: 1900, y: 664, face: -1, aF: 10, smile: 0.3 },
}, chairs(1650));

AMB(shot({ id: 's1a_wide', set: 'yard', env: { time: 'morning', bunting: true, line: false, fgItems: ['pole'] }, cam: { x: 1380, y: 470, z: 1.35 }, irisIn: { x: 960, y: 540, dur: 1.3 },
  actors: s1Actors(),
  beats: [
    { d: 1.2, do: { cam: { x: mv(1540, 30, 0, 'sine'), z: mv(1.45, 30, 0, 'sine') } } },
    { say: ['কথক', 'সোহেলের বিয়ের পরদিনও উঠোনের মাথায় দুই সারি রঙিন কাগজ ঝুলছিল।'], do: { jamal: { mime: mv(0.5, 0.3), aF: mv(60, 1.2, 0.5), eF: mv(10, 1.2, 0.5) } } },
    { say: ['কথক', 'অতিথিরা চলে গেছে।'], do: { jamal: { aF: mv(80, 1.0), mime: mv(0.4, 0.3) }, sohel: { lookX: mv(0.6, 0.6) } } },
    { say: ['কথক', 'রনি আর মিতু তখনো ঠিক করতে পারেনি, নতুন চাচির পাশে কে বসবে।'], do: {
      roni: { x: mv(1500, 1.1, 0.2), face: mv(1, 0.2), smile: mv(0.8, 0.4) }, mitu: { x: mv(1530, 0.5, 0.2), face: mv(1, 0.3, 0.8), brow: mv(-0.5, 0.4, 0.9), smile: mv(-0.2, 0.4, 0.9), aF: mv(70, 0.4, 1.4) },
    } },
    { d: 2.4, do: { mitu: { x: mv(1495, 0.6, 0, 'out'), aF: mv(10, 0.4, 0.5) }, roni: { x: mv(1580, 0.7, 0.1, 'out'), face: mv(-1, 0.25, 0.7), brow: mv(-0.4, 0.4, 0.8), smile: mv(0, 0.4, 0.8) }, neela: { laugh: mv(1, 0.3, 0.6), smile: mv(0.8, 0.3, 0.6) } } },
  ] }), 'morning');

AMB(shot({ id: 's1b_tea', set: 'yard', env: { time: 'morning', bunting: true, line: false, fgItems: ['pole'] }, cam: { x: 1345, y: 590, z: 2.35 },
  actors: J(s1Actors(), { roni: { char: 'roni', x: 1580, y: 800, s: 1.1, face: -1, smile: 0.3 }, mitu: { char: 'mitu', x: 1495, y: 806, s: 1.1, face: 1, smile: 0.5 } }),
  beats: [
    { d: 1.6, do: { neela: { aF: mv(58, 0.7), eF: mv(118, 0.7), head: mv(-10, 0.6), eyeL: mv(0.3, 0.5), eyeR: mv(0.3, 0.5) } }, sfx: [['sip', 0.8]] },
    { d: 1.8, do: { neela: { aF: mv(44, 0.6), eF: mv(70, 0.6), head: mv(6, 0.5), eyeL: mv(1, 0.4), eyeR: mv(1, 0.4), lookX: mv(-0.6, 0.4, 0.4), lookY: mv(0.9, 0.4, 0.4), brow: mv(0.35, 0.5, 0.5), smile: mv(0, 0.5, 0.5) } } },
    { d: 0.8, do: { dadi: { lookX: mv(1, 0.4), head: mv(-4, 0.5), brow: mv(0.2, 0.5) } } },
    { say: ['দাদি', 'চিনি কম হইছে?'], do: { neela: { lookX: mv(1, 0.3, 0.9), lookY: mv(0, 0.3, 0.9), brow: mv(0.5, 0.3, 0.9) } } },
    { say: ['নীলা', 'একটু বেশি, মা।'], do: { neela: { cheek: mv(1, 0.6), smile: mv(0.45, 0.5), head: mv(10, 0.6), lookY: mv(0.5, 0.5), brow: mv(0.4, 0.5) } } },
    { say: ['দাদি', 'তাইলে ওইটা আমারটা। আমি আবার চা খাই চিনির উছিলায়।'], do: {
      dadi: { smile: mv(0.55, 0.5), aF: mv(72, 0.7, 1.2), eF: mv(14, 0.7, 1.2), lean: mv(14, 0.7, 1.2), holdColor: at('#d04848', 2.1) },
      neela: { aF: mv(72, 0.7, 1.3), eF: mv(14, 0.7, 1.3), lean: mv(12, 0.7, 1.3), holdColor: at('#5aa0d0', 2.1), head: mv(0, 0.5, 1.2), lookY: mv(0, 0.5, 1.2) },
    } },
    { d: 2.6, do: { dadi: { aF: mv(58, 0.7), eF: mv(118, 0.7), lean: mv(6, 0.7), head: mv(-10, 0.6, 0.4), eyeL: mv(0, 0.3, 0.6), eyeR: mv(0, 0.3, 0.6), smile: mv(0.8, 0.4, 0.6) }, neela: { aF: mv(44, 0.6), eF: mv(70, 0.6), lean: mv(6, 0.6), laugh: mv(1, 0.3, 1.0), smile: mv(0.8, 0.4, 1.0) } }, sfx: [['sip', 1.3]] },
  ] }), 'morning');

AMB(shot({ id: 's1c_mehendi', set: 'yard', env: { time: 'morning', bunting: true, line: false, fgItems: [] }, cam: { x: 1470, y: 640, z: 2.5 },
  actors: J(s1Actors(), { neela: { char: 'neelaB', x: 1440, y: 776, s: 1.08, face: 1, ...POSE.sitPiri, aF: 30, eF: 40, ghomta: 0, smile: 0.5 }, mitu: { char: 'mitu', x: 1540, y: 806, s: 1.1, face: -1, smile: 0.5 }, roni: { char: 'roni', x: 1610, y: 800, s: 1.1, face: -1, smile: 0.2 } }),
  beats: [
    { d: 1.6, do: { mitu: { lean: mv(14, 0.6), aF: mv(80, 0.5, 0.2), eF: mv(0, 0.5, 0.2), mime: mv(0.6, 0.2, 0.3), lookY: mv(0.6, 0.5) } } },
    { d: 2.4, do: { mitu: { mime: mv(0, 0.2), aF: mv(20, 0.5), eyeL: mv(1.25, 0.3, 0.8), eyeR: mv(1.25, 0.3, 0.8), mouth: mv(0.35, 0.3, 0.8) }, neela: { aF: mv(62, 0.8, 0.1), eF: mv(-12, 0.8, 0.1), lookX: mv(0.8, 0.5), smile: mv(0.65, 0.5) } } },
    { d: 1.6, do: { roni: { lean: mv(10, 0.6), lookY: mv(0.5, 0.5) }, mitu: { smile: mv(0.9, 0.4), mouth: mv(0.15, 0.4) } } },
  ] }), 'morning');

AMB(shot({ id: 's1d_chairs', set: 'yard', env: { time: 'morning', bunting: true, line: false, fgItems: ['pole'] }, cam: { x: 1700, y: 540, z: 2.05 },
  actors: J(s1Actors(), { neela: { char: 'neelaB', x: 1440, y: 776, s: 1.08, face: 1, ...POSE.sitPiri, aF: 30, eF: 40, ghomta: 0, smile: 0.4 } }),
  beats: [
    { d: 2.6, do: { jamal: { mime: mv(0.6, 0.2), aF: mv(66, 0.5, 0.3), eF: mv(4, 0.5, 0.3), lookX: mv(-0.6, 0.4) } } },
    { d: 1.6, do: { jamal: { aF: mv(52, 0.5), mime: mv(0.6, 0.1) } } },
    { d: 1.8, do: { jamal: { mime: mv(0, 0.2), brow: mv(0.6, 0.4), smile: mv(-0.3, 0.4), aB: mv(170, 0.6, 0.3), eB: mv(70, 0.6, 0.3), head: mv(8, 0.5, 0.3), fidget: mv(0.5, 0.3, 0.6) } } },
    { d: 2.2, do: { jamal: { aB: mv(-6, 0.6), fidget: mv(0, 0.3), aF: mv(80, 0.6, 0.3), mime: mv(0.6, 0.2, 0.3), brow: mv(0.3, 0.5) }, sohel: { lookX: mv(-0.8, 0.4), smile: mv(0.6, 0.6, 0.6), cheek: mv(0.6, 0.6, 0.6) } } },
    { d: 1.6, do: { sohel: { x: mv(1815, 1.0, 0, 'inOut'), aF: mv(95, 0.4, 1.0), eF: mv(20, 0.4, 1.0) }, jamal: { mime: mv(0, 0.2, 1.0) } }, sfx: [['tap', 1.3]] },
    { d: 1.6, do: { sohel: { aF: mv(30, 0.4), eF: mv(0, 0.4), lookY: mv(1, 0.3), head: mv(14, 0.4) }, jamal: { face: mv(1, 0.25), lookX: mv(0.6, 0.3), head: mv(-8, 0.3) } } },
    { d: 1.4, do: { jamal: { head: mv(26, 0.5, 0.2), lookY: mv(1, 0.4, 0.2), eyeL: mv(1.3, 0.2, 0.8), eyeR: mv(1.3, 0.2, 0.8), mouth: mv(0.4, 0.2, 0.8), brow: mv(0.8, 0.2, 0.8) } } },
    { d: 3.2, do: { jamal: { head: mv(-6, 0.4), lookY: mv(0, 0.3), mouth: mv(0, 0.2), laugh: mv(1, 0.2, 0.1), smile: mv(1, 0.2, 0.1), shake: mv(1, 0.2, 0.1), aB: mv(120, 0.4, 0.2), eB: mv(80, 0.4, 0.2) }, sohel: { lookY: mv(0, 0.3), head: mv(-4, 0.3), laugh: mv(1, 0.2), smile: mv(1, 0.2), shake: mv(1, 0.2), aF: mv(10, 0.4) },
      neela: { face: mv(-1, 0.3, 0.6), smile: mv(0.8, 0.4, 0.9), lookX: mv(1, 0.4, 0.8), cheek: mv(0.6, 0.4, 0.9) } } },
  ] }), 'morning');

AMB(shot({ id: 's1e_wide', set: 'yard', env: { time: 'morning', bunting: true, line: false, fgItems: ['pole'] }, cam: { x: 1520, y: 480, z: 1.45 },
  actors: J(s1Actors(), { jamal: { char: 'jamal', x: 1760, y: 668, face: 1, ...POSE.sitEdge, aF: 120, eF: 80, laugh: 1, smile: 1, shake: 0.6 }, sohel: { char: 'sohel', x: 1815, y: 664, face: -1, laugh: 1, smile: 1, shake: 0.6 }, neela: { char: 'neelaB', x: 1440, y: 776, s: 1.08, face: -1, ...POSE.sitPiri, aF: 30, eF: 40, ghomta: 0, smile: 0.7 } }),
  beats: [
    { d: 0.5, do: { cam: { z: mv(1.2, 9, 0, 'sine'), x: mv(1480, 9, 0, 'sine') }, jamal: { shake: mv(0, 2, 0.5), laugh: mv(0, 1, 2.2), smile: mv(0.4, 1, 2.2) }, sohel: { shake: mv(0, 2, 0.5), laugh: mv(0, 1, 2.2), smile: mv(0.4, 1, 2.2) } } },
    { say: ['কথক', 'পরের দিনগুলো সব এমন হাসির ছিল না।'], post: 0.9 },
  ] }), 'morning');

const s1f = AMB(shot({ id: 's1f_sugar', set: 'yard', env: { time: 'morning', line: false, fgItems: ['leaf'] }, cam: { x: 1720, y: 500, z: 1.35 }, dissolve: 1.0,
  actors: {
    dadi: dadiSit({ aF: 30, eF: 40, lookX: 0.6 }), basket,
    neela: { char: 'neela', x: 2170, y: VF, face: -1, aF: 52, eF: 70, hold: 'cup', holdColor: '#d04848', aB: 40, eB: 70, holdB: 'spoon' },
  },
  beats: [
    { say: ['কথক', 'তবু অনেক দিন পর্যন্ত চা বানালে নীলা নিজে থেকেই একটা কাপে বাড়তি চিনি দিত।'], do: { neela: { aB: mv(60, 0.4, 0.8), eB: mv(90, 0.4, 0.8), fidget: mv(0.6, 0.3, 1.3) }, cam: { x: mv(1450, 7, 0, 'sine') } }, sfx: [['spoon', 1.4]] },
    { d: 5.2, do: { neela: { fidget: mv(0, 0.3), holdB: at(''), aB: mv(-6, 0.4), x: mv(1150, 4.4, 0.3, 'inOut'), y: mv(690, 1.0, 1.0) } } },
    { d: 2.6, do: { neela: { x: mv(1075, 0.6), aF: mv(80, 0.6, 0.2), eF: mv(10, 0.6, 0.2), smile: mv(0.5, 0.5) }, dadi: { lookX: mv(1, 0.4), smile: mv(0.6, 0.6), aF: mv(70, 0.6, 0.6), eF: mv(10, 0.6, 0.6), hold: at('cup', 1.3), holdColor: at('#d04848', 1.3) } } },
    { d: 1.6, do: { neela: { hold: at(''), aF: mv(10, 0.6) }, dadi: { aF: mv(50, 0.6), eF: mv(80, 0.6) } } },
  ] }), 'morning');
s1f.fadeOut = 1.2;

// ================= SCENE 2: Babu's lullaby =================
const famR = () => ({
  neela: { char: 'neela', x: 880, y: 960, s: 1.55, face: 1, aF: 30, eF: 20, smile: 0.6, lookY: -0.6, lookX: 1 },
  sohel: { char: 'sohel', x: 1270, y: 950, s: 1.55, face: -1, smile: 0.6, lookY: -0.4, lookX: 1 },
  dadi: { char: 'dadi', x: 690, y: 985, s: 1.55, face: 1, smile: 0.7, lookY: -0.6, lookX: 1, ghomta: 0.6 },
  mitu: { char: 'mitu', x: 1020, y: 1010, s: 1.5, face: 1, smile: 0.8, tiptoe: 1, lookY: -1, aF: 90, eF: 30 },
  roni: { char: 'roni', x: 1160, y: 1000, s: 1.5, face: -1, smile: 0.6, lookY: -1 },
});
AMB(shot({ id: 's2a_born', set: 'roomR', env: { time: 'noon', fan: true, cradle: true, babyInCradle: true, cradleSwing: 0.3 }, cam: { x: 1000, y: 560, z: 1.08 }, fadeIn: 1.0,
  actors: famR(),
  beats: [
    { d: 0.8, do: { cam: { z: mv(1.25, 9, 0, 'sine'), x: mv(1050, 9, 0, 'sine') } } },
    { say: ['কথক', 'বিয়ের এক বছর পর নীলার ছেলে হলো।'], do: { mitu: { mime: mv(0.4, 0.3, 1.0), aF: mv(110, 0.5, 1.0) } } },
    { d: 0.6 },
  ] }), 'noon');

AMB(shot({ id: 's2b_card', set: 'card', env: { write: 0, ticks: 0 }, cam: { x: 960, y: 540, z: 1.05 },
  actors: {},
  beats: [
    { say: ['কথক', 'নাম রাখা হলো রায়হান।'], do: { env: { write: mv(1, 2.2, 0.5, 'linear') }, cam: { z: mv(1.18, 7, 0, 'sine') } }, sfx: [['write', 0.5, 2.2]] },
    { say: ['কথক', 'নামটা থাকল টিকার কার্ডে।'], do: { env: { ticks: mv(3, 1.6, 0.5, 'linear') } } },
  ] }), 'room');

AMB(shot({ id: 's2c_babu', set: 'roomR', env: { time: 'noon', fan: true, cradle: true, babyInCradle: true, cradleSwing: 0.4 }, cam: { x: 1050, y: 560, z: 1.25 },
  actors: J(famR(), { mitu: { char: 'mitu', x: 1020, y: 1010, s: 1.5, face: 1, smile: 0.8, tiptoe: 1, lookY: -1, aF: 110, eF: 20, mime: 0.5 } }),
  beats: [
    { say: ['কথক', 'বাড়ির সবার মুখে সে বাবু।'], do: { dadi: { mime: mv(0.5, 0.2, 0.6), smile: mv(0.9, 0.3) }, sohel: { mime: mv(0.4, 0.2, 1.2) }, roni: { mime: mv(0.4, 0.2, 0.3) } } },
    { d: 1.2, do: { dadi: { mime: mv(0, 0.3) }, sohel: { mime: mv(0, 0.3) }, roni: { mime: mv(0, 0.3) }, mitu: { mime: mv(0, 0.3) } } },
  ] }), 'noon').fadeOut = 0.8;

AMB(shot({ id: 's2d_noon', set: 'roomR', env: { time: 'noon', fan: true, cradle: true, babyInCradle: true, cradleSwing: 0.6 }, cam: { x: 820, y: 600, z: 1.3 }, fadeIn: 0.8,
  actors: {
    neela: { char: 'neela', x: 940, y: 990, s: 1.55, face: -1, ...POSE.sitFloor, aF: 40, eF: 30, fidget: 0.7, aB: -70, eB: 10, smile: 0, lookY: 0.7, brow: 0.3, eyeL: 0.75, eyeR: 0.75 },
    plate: { char: 'prop', kind: 'plate', x: 820, y: 1000, s: 1.55, rice: 1, fish: 1 },
    dadi: { char: 'dadi', x: 90, y: 965, s: 1.55, face: 1, ghomta: 0.6, smile: 0.5 },
  },
  beats: [
    { d: 3.0, do: { cam: { x: mv(760, 6, 0, 'sine') } } },
    { d: 2.6, do: { dadi: { x: mv(250, 1.8, 0, 'inOut') }, neela: { lookX: mv(-1, 0.5, 1.6), lookY: mv(-0.2, 0.5, 1.6) } } },
    { d: 1.8, do: { dadi: { aF: mv(78, 0.6), eF: mv(14, 0.6), aB: mv(70, 0.6, 0.1), eB: mv(16, 0.6, 0.1), smile: mv(0.7, 0.4), brow: mv(0.2, 0.5) } } },
    { d: 2.4, do: { neela: J(tw(POSE.stand, 0.8), { fidget: mv(0, 0.2), aB: mv(-6, 0.5), smile: mv(0.4, 0.5), eyeL: mv(1, 0.3), eyeR: mv(1, 0.3), face: mv(1, 0.25, 0.9), x: mv(980, 0.6, 1.2) }), env: { cradleSwing: mv(0.05, 1.0) } } },
    { d: 1.4, do: { neela: { aF: mv(80, 0.5), eF: mv(10, 0.5), hold: at('baby', 0.7), lean: mv(10, 0.5) }, env: { babyInCradle: at(false, 0.7) } } },
    { d: 2.4, do: { neela: { face: mv(-1, 0.25), lean: mv(0, 0.5), aF: mv(50, 0.5), eF: mv(70, 0.5), x: mv(440, 1.9, 0.3) } } },
    { d: 1.4, do: { neela: { aF: mv(78, 0.5), eF: mv(14, 0.5), hold: at('', 0.8) }, dadi: { hold: at('', 0.8), carry: at('baby', 0.8), aF: mv(120, 0.6, 0.8), eF: mv(100, 0.6, 0.8), aB: mv(30, 0.6, 0.8), eB: mv(70, 0.6, 0.8) } } },
    { say: ['নীলা', 'মা, আজকে ঘুমাইলে আমাকে একটু ডাইকেন। ওর সঙ্গে আমিও শুমু।'], do: { neela: { aF: mv(10, 0.6), smile: mv(0.35, 0.5), brow: mv(0.3, 0.5), eyeL: mv(0.8, 0.5), eyeR: mv(0.8, 0.5) } } },
    { say: ['দাদি', 'হ। আগে মাছটা খা দেখি। সেই কখন থাইকা কাঁটা বাইছস।'], do: { dadi: { smile: mv(0.5, 0.5), brow: mv(0.3, 0.5), head: mv(-6, 0.6, 0.4) }, neela: { laugh: mv(1, 0.3, 3.0), smile: mv(0.6, 0.3, 3.0) }, cam: { x: mv(560, 4.5, 0, 'sine'), z: mv(1.45, 4.5, 0, 'sine') } } },
    { d: 1.0 },
  ] }), 'noonroom');

const dadiPost = (o) => dadiSit(J({ x: DX, carry: '', ghomta: 0.6 }, o || {}));
AMB(shot({ id: 's2e_dhup', set: 'yard', env: { time: 'noon', line: false, fgItems: [] }, cam: { x: 965, y: 500, z: 2.45 },
  actors: { dadi: dadiPost({ carry: 'baby', aF: 120, eF: 104, aB: 24, eB: 40, patArm: 'F', smile: 0.4, eyeL: 0.65, eyeR: 0.65, head: 6 }), basket },
  beats: [
    { d: 0.6, do: { dadi: { pat: mv(1, 0.2) } } },
    { say: ['দাদি', 'ধুপ ধুপ… থাম। ধুপ ধুপ… থাম।'], whisper: true, dur: 7.2, do: { cam: { z: mv(2.7, 7, 0, 'sine') } } },
    { d: 1.0, do: { dadi: { pat: mv(0, 0.4) } } },
  ] }), 'noon');

AMB(shot({ id: 's2f_fist', set: 'yard', env: { time: 'noon', line: false, fgItems: [] }, cam: { x: 985, y: 500, z: 4.0 }, dissolve: 0.6,
  actors: { dadi: dadiPost({ carry: 'baby', fist: 1, aF: 120, eF: 104, aB: 24, eB: 40, patArm: 'F', pat: 1, smile: 0.5, eyeL: 0.5, eyeR: 0.5, head: 6 }) },
  beats: [{ d: 3.8, do: { cam: { z: mv(4.8, 3.8, 0, 'sine') } } }] }), 'noon');

AMB(shot({ id: 's2g_knee', set: 'yard', env: { time: 'afternoon', line: false, fgItems: [] }, cam: { x: 965, y: 500, z: 2.45 }, dissolve: 0.6,
  actors: { dadi: dadiPost({ smile: 0.5, lookX: -0.6, lookY: 0.6, head: 10, face: 1 }), basket,
    babu: { char: 'babuT', x: 905, y: VF + 1, face: 1, ...POSE.sitFloor, z: 1, aF: 60, eF: 10, patArm: 'F', smile: 0.7, lookY: -0.6, lookX: 0.6 } },
  beats: [
    { d: 2.0, do: { babu: { pat: mv(1, 0.1) } }, sfx: [['softpat', 0.0]] },
    { d: 1.8, do: { babu: { pat: mv(0, 0.2), aF: mv(40, 0.3), mouth: mv(0.2, 0.3), eyeL: mv(1.2, 0.3), eyeR: mv(1.2, 0.3), lookY: mv(-1, 0.3) } } },
    { d: 1.8, do: { dadi: { laugh: mv(1, 0.3), smile: mv(1, 0.3), shake: mv(0.6, 0.3), head: mv(2, 0.4) }, babu: { laugh: mv(1, 0.3, 0.4), smile: mv(1, 0.3, 0.4) } } },
  ] }), 'afternoon');

AMB(shot({ id: 's2h_walk', set: 'yard', env: { time: 'afternoon', line: false, fgItems: [] }, cam: { x: 915, y: 500, z: 2.45 }, dissolve: 0.6,
  actors: { dadi: dadiPost({ smile: 0.4, lookX: -1, head: 4 }), basket,
    babu: { char: 'babuT', x: 640, y: VF + 1, face: 1, wobble: 1, aF: 60, eF: 10, aB: 60, eB: 10, smile: 0.8, z: 1, patArm: 'F' } },
  beats: [
    { d: 3.0, do: { babu: { x: mv(888, 2.8, 0, 'linear') }, dadi: { lookX: mv(-1, 0.5) } } },
    { d: 1.6, do: { babu: { wobble: mv(0, 0.3), aF: mv(30, 0.4), aB: mv(0, 0.4) }, dadi: { eyeL: mv(0, 0.5, 0.3), eyeR: mv(0, 0.5, 0.3), head: mv(16, 0.8, 0.3), lean: mv(10, 0.8, 0.3), smile: mv(0.2, 0.6, 0.3), mouth: mv(0.1, 0.4, 0.6) } }, sfx: [['snore', 1.0]] },
    { say: ['বাবু', 'দুপ দুপ… তাম!'], dur: 3.6, do: { babu: { aF: mv(78, 0.3), eF: mv(10, 0.3), pat: mv(1, 0.1, 0.05) } } },
    { d: 1.4, do: { babu: { pat: mv(0, 0.2) }, dadi: { eyeR: mv(1, 0.25, 0.2), lookX: mv(-1, 0.1), lookY: mv(0.4, 0.2) } } },
    { d: 2.6, do: { babu: { x: mv(905, 0.3), tiptoe: mv(1, 0.25), aF: mv(168, 0.3, 0, 'out'), eF: mv(-4, 0.3), laugh: mv(1, 0.2, 0.3), smile: mv(1, 0.2, 0.3) }, dadi: { eyeR: mv(0, 0.1, 0.32), laugh: mv(1, 0.3, 0.9), smile: mv(1, 0.3, 0.9), shake: mv(0.6, 0.3, 1.0) } } },
  ] }), 'afternoon').fadeOut = 1.0;

// ================= SCENE 3: the rice bowl =================
AMB(shot({ id: 's3a_rules', set: 'yard', env: { time: 'morning', line: false, smoke: true, fgItems: ['pole'] }, cam: { x: 600, y: 470, z: 1.15 }, fadeIn: 0.8,
  actors: {
    shiuli: { char: 'shiuli', x: -560, y: 690, face: 1, aF: 60, eF: 70, hold: 'pot', s: 0.75 },
    dadi: { char: 'dadi', x: 1950, y: 700, face: -1, aF: 50, eF: 80, hold: 'bowl', full: 1, ghomta: 0.6 },
  },
  beats: [
    { say: ['কথক', 'জামাল আর সোহেলের রান্না আলাদা ছিল।'], do: { cam: { x: mv(1500, 24, 0, 'sine') }, shiuli: { x: mv(300, 6, 0.4, 'linear'), y: mv(680, 6, 0.4) } } },
    { say: ['কথক', 'মা সকালে যার চুলায় আগে ভাত নামত, সেখানেই খেতেন।'], do: { dadi: { x: mv(1180, 6.5, 0.6, 'linear') } } },
    { say: ['কথক', 'অনেক দিন এই নিয়মে কোনো অসুবিধা হয়নি।'], do: { dadi: { x: mv(1010, 1.6, 0, 'inOut'), y: mv(GR, 1.6) } } },
    { say: ['কথক', 'এক রাতে অসুবিধাটা হলো।'], post: 0.4 },
  ] }), 'morning').fadeOut = 1.0;

const s3Neela = { char: 'neela', x: 860, y: 985, s: 1.55, face: 1, ...POSE.kneel, aF: 60, eF: 30, ghomta: 0 };
AMB(shot({ id: 's3b_night', set: 'roomR', env: { time: 'night', fan: false, cradle: false, mat: true, netLift: 0 }, cam: { x: 820, y: 600, z: 1.25 }, fadeIn: 1.0,
  actors: {
    neela: J(s3Neela, { lookY: 0.6 }),
    pot: { char: 'prop', kind: 'pot', x: 960, y: 1000, s: 1.4, rot: 0 },
    sohel: { char: 'sohel', x: 1220, y: 975, s: 1.55, face: -1, ...POSE.sitFloor, aF: 50, eF: 40 },
    splate: { char: 'prop', kind: 'plate', x: 1100, y: 995, s: 1.5, rice: 0.4 },
    nplate: { char: 'prop', kind: 'plate', x: 690, y: 1005, s: 1.5, rice: 1, fish: 0 },
    nlid: { char: 'prop', kind: 'lid', x: 690, y: 992, s: 2.3 },
    dadi: { char: 'dadi', x: -60, y: 965, s: 1.55, face: 1, ghomta: 0, aF: 40, eF: 70, hold: 'cloth', holdColor: '#ece8dc', aB: 60, eB: 60, holdB: 'bowl' },
  },
  beats: [
    { d: 2.2, do: { neela: { lean: mv(20, 0.6), aF: mv(40, 0.6) }, pot: { rot: mv(-35, 0.7) }, splate: { rice: mv(1, 1.2, 0.4) } }, sfx: [['scoop', 0.6]] },
    { d: 2.0, do: { dadi: { x: mv(250, 1.8) }, neela: { lean: mv(8, 0.5, 1.2) }, pot: { rot: mv(0, 0.5, 1.2) } } },
    { say: ['দাদি', 'নীলা, দুই গরাস ভাত আছে? ওঘরে শিউলি ভাবছে এইখানে খামু। আমি ভাবছি ওঘরে খামু।'], do: { dadi: { smile: mv(0.3, 0.5), brow: mv(0.4, 0.5) }, neela: { face: mv(-1, 0.3, 0.6), lookX: mv(1, 0.4, 0.6) } } },
    { d: 2.4, do: { neela: { face: mv(1, 0.3), lookY: mv(1, 0.3), lean: mv(28, 0.6, 0.2), brow: mv(0.4, 0.4) }, pot: { rot: mv(-60, 0.6, 0.3) } } },
    { d: 1.6, do: { neela: { face: mv(-1, 0.3), lean: mv(14, 0.5), lookY: mv(0.8, 0.3) }, pot: { rot: mv(0, 0.4) }, dadi: { x: mv(470, 1.2), aB: mv(80, 0.5, 0.6), eB: mv(10, 0.5, 0.6) } } },
    { d: 1.5, do: { nlid: { x: mv(620, 0.5), y: mv(1010, 0.5) }, neela: { aF: mv(30, 0.4), eF: mv(10, 0.4) } }, sfx: [['lid', 0.3]] },
    { d: 1.4, do: { neela: { aF: mv(75, 0.5), eF: mv(20, 0.5) }, nplate: { rice: mv(0.7, 0.4, 0.1) }, dadi: { full: mv(0.6, 0.1, 0.5) } } },
    { say: ['দাদি', 'আরে, তোরটা দিস কেন? মুড়ি আছে, আমি খাইতে পারমু।'], do: { dadi: { lookY: mv(0.8, 0.4), brow: mv(0.6, 0.4), smile: mv(-0.1, 0.4), aF: mv(70, 0.5, 0.8), eF: mv(0, 0.5, 0.8) } } },
    { say: ['নীলা', 'নেন তো, মা। মুড়ি খাইবেন কেন?'], do: { neela: { aF: mv(40, 0.3), eF: mv(10, 0.3), lookY: mv(-0.4, 0.3), lookX: mv(1, 0.3), smile: mv(0.3, 0.4) }, dadi: { aF: mv(30, 0.4, 0.2) }, nplate: { rice: mv(0.4, 0.3, 1.4) } } },
    { d: 1.2, do: { neela: { aF: mv(75, 0.4), eF: mv(20, 0.4) }, dadi: { full: mv(1, 0.1, 0.4) } } },
    { d: 2.8, do: { dadi: { face: mv(-1, 0.3, 0.3), x: mv(-120, 2.2, 0.6), lookX: mv(1, 0.2) }, neela: { aF: mv(30, 0.5), lookX: mv(1, 0.5), lookY: mv(0.6, 0.6, 1.0), smile: mv(0, 0.6, 1.0) } } },
    { d: 2.4, do: { neela: { face: mv(1, 0.3), hold: at('jug', 0.4), aF: mv(70, 0.5, 0.4), eF: mv(30, 0.5, 0.4), holdRot: mv(160, 0.6, 1.0) }, sohel: { fidget: mv(0.6, 0.3) } }, sfx: [['pour', 1.1, 1.1]] },
    { say: ['নীলা', 'শোনো, ভাইজানের সঙ্গে একটু কথা কইও।'], do: { neela: { holdRot: mv(0, 0.4), hold: at('', 0.5), aF: mv(30, 0.5, 0.5), lookX: mv(1, 0.4), brow: mv(0.35, 0.5) }, cam: { x: mv(1000, 9, 0, 'sine'), z: mv(1.5, 9, 0, 'sine') } } },
    { say: ['নীলা', 'মা কবে কোন ঘরে খাবে জানলে আমি দুই মুঠ চাল বেশি দিমু।'], do: { sohel: { fidget: mv(0, 0.3), lookX: mv(1, 0.4) } } },
    { say: ['নীলা', 'খাওয়ার সময় রোজ জিগাইতে আমারও কেমন লাগে।'], do: { neela: { lookY: mv(0.6, 0.6, 1.2), smile: mv(-0.2, 0.5) } } },
    { d: 1.2, do: { sohel: { head: mv(8, 0.6), lookY: mv(0.6, 0.5) } } },
  ] }), 'rain').fadeOut = 1.0;

AMB(shot({ id: 's3c_cycle', set: 'yard', env: { time: 'morning', line: false, fgItems: ['pole'] }, cam: { x: 1500, y: 540, z: 1.7 }, fadeIn: 0.8,
  actors: {
    cycle: { char: 'prop', kind: 'cycle', x: 1300, y: 760, s: 1 },
    jamal: { char: 'jamal', x: 1250, y: 790, face: 1, ...POSE.crouch, aF: 50, eF: 30, aB: 40, eB: 40, fidget: 0.8, lookY: 0.8, head: 14 },
    sohel: { char: 'sohel', x: 2050, y: 780, face: -1, aF: 6 },
    dadi: { char: 'dadi', x: 2085, y: 626, face: -1, ...SIT, ghomta: 0.6, s: 0.98 },
    neela: { char: 'neela', x: 2190, y: VF, face: -1, aF: 50, eF: 60, aB: 40, eB: 60, hold: 'cloth', holdColor: '#7fb7d8', fidget: 0.8, lookY: 0.6 },
  },
  beats: [
    { d: 3.0, do: { sohel: { x: mv(1520, 2.8, 0, 'inOut') } }, sfx: [['chain', 0.2, 2.5]] },
    { say: ['সোহেল', 'ভাই, মায়ের খাওয়ার সবটা কি আমার একার দায়?'], do: { sohel: { brow: mv(-0.5, 0.4), smile: mv(-0.3, 0.4), aF: mv(40, 0.5, 0.6), eF: mv(50, 0.5, 0.6) }, jamal: { fidget: mv(0, 0.4, 1.0), head: mv(0, 0.5, 1.2), lookY: mv(0, 0.4, 1.2) } } },
    { say: ['জামাল', 'সবটা তোরে কে দিল? চালের বস্তাটা পরশু কে আনল?'], do: { jamal: J(tw(POSE.stand, 0.8), { aF: mv(20, 0.6), aB: mv(10, 0.6), face: mv(1, 0.2), brow: mv(-0.6, 0.4), smile: mv(-0.3, 0.4), x: mv(1300, 0.8) }), sohel: { lookX: mv(1, 0.4) } } },
    { d: 0.6 },
  ] }), 'morning');

AMB(shot({ id: 's3d_neela', set: 'yard', env: { time: 'morning', line: false, fgItems: [] }, cam: { x: 2130, y: 480, z: 2.4 },
  actors: {
    dadi: { char: 'dadi', x: 2085, y: 626, face: -1, ...SIT, ghomta: 0.6, s: 0.98, lookX: 1, brow: 0.5, smile: -0.2 },
    neela: { char: 'neela', x: 2190, y: VF, face: -1, aF: 50, eF: 60, aB: 40, eB: 60, hold: 'cloth', holdColor: '#7fb7d8', fidget: 0.8, lookY: 0.6 },
  },
  beats: [
    { d: 1.4, do: { neela: { fidget: mv(0, 0.3), lookY: mv(0, 0.4), lookX: mv(1, 0.4), brow: mv(0.5, 0.4), head: mv(-4, 0.4) } } },
    { d: 1.4, do: { neela: { mouth: mv(0.3, 0.3), aF: mv(60, 0.4), lean: mv(6, 0.4) } } },
    { d: 1.8, do: { neela: { lookY: mv(0.9, 0.4), lookX: mv(-0.6, 0.4), head: mv(14, 0.5) } } },
    { d: 2.4, do: { neela: { mouth: mv(0, 0.4), lean: mv(0, 0.4), aF: mv(50, 0.4), head: mv(4, 0.5), lookY: mv(0.6, 0.4), smile: mv(-0.2, 0.4), fidget: mv(0.9, 0.4, 0.6) } } },
  ] }), 'morning').fadeOut = 1.0;

// ================= SCENE 4: the allowance envelope =================
AMB(shot({ id: 's4a_money', set: 'yard', env: { time: 'afternoon', line: 'uniforms', fgItems: ['uniforms'], uniX: 0 }, cam: { x: 760, y: 470, z: 1.85 }, fadeIn: 0.8,
  actors: {
    dadi: { char: 'dadi', x: 700, y: VF, face: -1, ghomta: 0.6, aF: 40, eF: 60 },
    shiuli: { char: 'shiuli', x: 560, y: VF, face: 1, aB: 40, eB: 70, holdB: 'tin', aF: 10 },
  },
  beats: [
    { d: 2.0, do: { env: { uniX: mv(-260, 14, 0, 'sine') }, cam: { x: mv(820, 14, 0, 'sine') } } },
    { d: 2.2, do: { dadi: { hold: at('money'), aF: mv(80, 0.7), eF: mv(10, 0.7), lookY: mv(0.3, 0.4) }, shiuli: { aF: mv(80, 0.6, 0.6), eF: mv(10, 0.6, 0.6), smile: mv(0.4, 0.4, 0.8) } } },
    { d: 1.6, do: { dadi: { hold: at(''), aF: mv(20, 0.6) }, shiuli: { hold: at('money'), aF: mv(40, 0.6), eF: mv(60, 0.6), aB: mv(50, 0.5), lookY: mv(0.7, 0.4) } }, sfx: [['tin', 1.2]] },
    { d: 1.6, do: { shiuli: { hold: at('', 0.4), aF: mv(10, 0.5, 0.4), face: mv(-1, 0.3, 0.8), x: mv(420, 1.0, 0.9), vis: mv(0, 0.4, 1.3) } } },
  ] }), 'afternoon');

AMB(shot({ id: 's4b_words', set: 'yard', env: { time: 'afternoon', line: 'uniforms', fgItems: ['uniforms'], uniX: -260 }, cam: { x: 1010, y: 500, z: 1.5 },
  actors: {
    dadi: { char: 'dadi', x: 700, y: VF, face: 1, ghomta: 0.6, aF: 20 },
    neela: { char: 'neela', x: 1250, y: 720, face: -1, aF: 60, eF: 50, aB: 60, eB: 50, hold: 'clothWide', fidget: 0.4, lookY: 0.6 },
  },
  beats: [
    { d: 1.8, do: { dadi: { x: mv(780, 1.4) } } },
    { say: ['নীলা', 'মা, এই মাসে ওষুধ লাগলে আগে কইয়েন।'], do: { neela: { fidget: mv(0, 0.3), lookY: mv(-0.2, 0.4), lookX: mv(1, 0.4), brow: mv(0.3, 0.4) }, dadi: { face: mv(-1, 0.25, 0.8), lookX: mv(1, 0.3, 0.8) } } },
    { say: ['নীলা', 'গতবার হঠাৎ চাইছিলেন, হাতে ছিল না।'] },
    { say: ['নীলা', 'আজকে সবই বড় আপারে দিয়া দিলেন?'], do: { neela: { brow: mv(-0.2, 0.4), smile: mv(-0.2, 0.4) } } },
    { say: ['দাদি', 'সব দিই নাই। যা দিছি, ওইটা আমার হিসাব।'], do: { dadi: { brow: mv(-0.6, 0.4), smile: mv(-0.4, 0.4), head: mv(-6, 0.4) }, cam: { x: mv(900, 4, 0, 'sine'), z: mv(1.7, 4, 0, 'sine') } } },
    { d: 1.6, do: { dadi: { face: mv(1, 0.25), x: mv(790, 0.8, 0.2), vis: mv(0, 0.4, 0.8) } } },
  ] }), 'afternoon');

AMB(shot({ id: 's4c_snap', set: 'yard', env: { time: 'afternoon', line: 'uniforms', fgItems: [] }, cam: { x: 1250, y: 560, z: 2.4 },
  actors: { neela: { char: 'neela', x: 1250, y: 720, face: -1, aF: 60, eF: 50, aB: 60, eB: 50, hold: 'clothWide', lookX: 1, brow: -0.2, smile: -0.2 } },
  beats: [
    { d: 1.0, do: { neela: { snap: mv(1, 0.1, 0.3), aF: mv(90, 0.15, 0.3), eF: mv(0, 0.15, 0.3), lookY: mv(0.5, 0.3) } }, sfx: [['snap', 0.35]] },
    { d: 0.3, do: { neela: { snap: mv(0, 0.3), aF: mv(60, 0.3), eF: mv(50, 0.3) } } },
    { say: ['নীলা', 'আপনার টাকা, আপনি দিবেন।'], do: { neela: { fidget: mv(0.5, 0.3) } } },
    { say: ['নীলা', 'কিন্তু টান পড়লে তখন তো আমাদের হিসাবটাও দিতে হয়।'], do: { neela: { brow: mv(-0.4, 0.4), lookY: mv(0, 0.4), lookX: mv(1, 0.4) } } },
    { d: 0.8, do: { neela: { lookY: mv(0.6, 0.4), fidget: mv(0.8, 0.4) } } },
  ] }), 'afternoon').fadeOut = 1.0;

AMB(shot({ id: 's4d_glasses', set: 'roomD', env: { time: 'evening', doorAng: 0.05 }, cam: { x: 960, y: 560, z: 1.0 }, fadeIn: 0.8,
  actors: {
    dadi: { char: 'dadi', x: 560, y: 885, s: 1.55, face: 1, ...SIT, ghomta: 0, aF: 60, eF: 70, aB: 50, eB: 80, hold: 'glasses', fidget: 0.5, lookY: 0.8, head: 10, eyeL: 0.8, eyeR: 0.8 },
    sohel: { char: 'sohel', x: 1700, y: 905, s: 1.55, face: -1, aF: 80, eF: 10, vis: 0 },
  },
  beats: [
    { d: 2.0, do: { env: { doorAng: mv(0.85, 0.6, 0.6, 'out') }, sohel: { vis: mv(1, 0.4, 0.5), x: mv(1620, 0.8, 0.5) } }, sfx: [['creak', 0.6]] },
    { say: ['সোহেল', 'মা, ভাইরে কী দিছ আমার জানারও উপায় নাই? জিগাইলেই এত রাগ করো কেন?'], do: { sohel: { brow: mv(-0.5, 0.4), smile: mv(-0.3, 0.4), aF: mv(75, 0.4) }, dadi: { fidget: mv(0, 0.4, 1.2), lookY: mv(0, 0.4, 1.6), lookX: mv(1, 0.4, 1.6), head: mv(0, 0.5, 1.6) }, cam: { z: mv(1.15, 12, 0, 'sine'), x: mv(1000, 12, 0, 'sine') } } },
    { say: ['দাদি', 'তোর ভাইরে দিই নাই। মিতুর চশমা ভাঙছে, কিছু দিছি। মাইয়াডা শেষ বেঞ্চ থাইকা বোর্ড দেখে না।'], do: { dadi: { fidget: mv(0.5, 0.4, 0.8), lookY: mv(0.7, 0.4, 0.8), lookX: mv(0.3, 0.4, 0.8), head: mv(8, 0.5, 0.8), brow: mv(0.2, 0.5) } } },
    { say: ['সোহেল', 'ওই কথাটা নীলারে কইলেই হইত।'], do: { sohel: { brow: mv(0.2, 0.4), lookY: mv(0.4, 0.4) } } },
    { say: ['দাদি', 'তুই তো আমার কাছে আইসা আগে জিগাইলেই পারতি।'], pre: 0.9, do: { dadi: { fidget: mv(0, 0.2), aB: mv(-20, 0.15, 0.2, 'out'), eB: mv(10, 0.15, 0.2), lookY: mv(0, 0.4, 0.4), lookX: mv(1, 0.4, 0.4), head: mv(0, 0.4, 0.4), brow: mv(0.5, 0.4, 0.5) } }, sfx: [['threadsnap', 0.25]] },
    { d: 1.6, do: { sohel: { lookY: mv(0.6, 0.4), head: mv(8, 0.4), aF: mv(70, 0.4) } } },
    { d: 3.6, do: { sohel: { aF: mv(10, 0.4, 0.4), face: mv(1, 0.25, 0.7), x: mv(1820, 1.0, 0.9), vis: mv(0, 0.3, 1.5) }, env: { doorAng: mv(0, 2.4, 0.6, 'in') }, dadi: { lookY: mv(0.6, 0.6, 2.8), head: mv(8, 0.6, 2.8) } }, sfx: [['doorhit', 3.0]] },
    { d: 1.0 },
  ] }), 'evening').fadeOut = 0.8;

AMB(shot({ id: 's4e_kids', set: 'yard', env: { time: 'evening', line: false, fgItems: ['leaf'] }, cam: { x: 1440, y: 460, z: 0.93 }, fadeIn: 0.8,
  actors: {
    jamal: { char: 'jamal', x: 470, y: VF, face: 1, aF: 8 },
    roni: { char: 'roni', x: 560, y: 700, face: -1, lookY: -0.6 },
    sohel: { char: 'sohel', x: 2380, y: VF, face: -1, aF: 8 },
    mitu: { char: 'mitu', x: 2250, y: 700, face: 1, glasses: 1, lookY: -0.6 },
    neela: { char: 'neela', x: 2580, y: VF, face: -1, aF: 10 },
  },
  beats: [
    { say: ['কথক', 'এর পর থেকে দুই ভাইয়ের দরকারি কথাও বাচ্চাদের মুখে যেতে লাগল।'], do: { cam: { z: mv(1.0, 24, 0, 'sine') } } },
    { say: ['কথক', '“রনি, চাচারে ক তালাটা দিতে।”'], do: { jamal: { mime: mv(0.6, 0.2, 0.2), aF: mv(60, 0.4, 0.2), lookY: mv(0.7, 0.3) }, roni: { face: mv(1, 0.25, 1.8), x: mv(2200, 3.0, 2.0, 'inOut') } } },
    { say: ['কথক', '“মিতু, তোর বাপরে ডাক।”'], do: { jamal: { mime: mv(0, 0.2), aF: mv(8, 0.4) }, sohel: { mime: mv(0.6, 0.2, 0.2), aF: mv(60, 0.5, 0.2), hold: at('lock', 0.2), lookY: mv(0.7, 0.3) }, roni: { x: mv(2300, 0.6) }, mitu: { face: mv(-1, 0.25, 1.5), x: mv(600, 3.2, 1.6, 'inOut') } } },
    { d: 2.0, do: { sohel: { mime: mv(0, 0.2), hold: at('', 0.6), aF: mv(8, 0.4, 0.6) }, roni: { hold: at('lock', 0.6), face: mv(-1, 0.25, 0.9), x: mv(700, 3.4, 1.0, 'inOut') }, mitu: { mime: mv(0.6, 0.2, 0.4) }, jamal: { lookX: mv(1, 0.4) } } },
    { say: ['কথক', 'অথচ এক বারান্দা থেকে আরেক বারান্দায় কথা বললে ঠিকই শোনা যেত।'], do: { mitu: { mime: mv(0, 0.2) }, jamal: { face: mv(1, 0.2), lookX: mv(1, 0.4, 1.5), lookY: mv(0, 0.3) }, sohel: { lookX: mv(1, 0.4, 2.0), lookY: mv(0, 0.3) } } },
    { d: 1.6, do: { jamal: { face: mv(-1, 0.25), x: mv(380, 1.0, 0.2), vis: mv(0, 0.4, 0.8) }, sohel: { face: mv(1, 0.25, 0.3), x: mv(2270, 1.0, 0.4), vis: mv(0, 0.4, 1.0) } } },
  ] }), 'evening').fadeOut = 1.0;

// ================= SCENE 5: little by little, apart =================
AMB(shot({ id: 's5a_braid', set: 'yard', env: { time: 'noon', line: false, fgItems: [] }, cam: { x: 1010, y: 540, z: 2.2 }, fadeIn: 0.8,
  actors: {
    dadi: dadiSit({ aF: 52, eF: 66, aB: 44, eB: 72, fidget: 0.7, lookY: 0.7, lookX: 0.8, head: 8, smile: 0.4 }),
    mitu: { char: 'mitu', x: 1000, y: 668, face: 1, ...POSE.sitFloor, glasses: 1, aF: 30, eF: 40, smile: 0.3, z: 1 },
    babu: { char: 'babu', x: 1560, y: 690, face: -1, sandal: 'one', hold: 'sandal', aF: 60, eF: 20, smile: 0.7 },
  },
  beats: [
    { d: 3.0, do: { babu: { x: mv(1080, 2.6, 0, 'inOut') }, dadi: { lookX: mv(1, 0.4, 1.6), lookY: mv(0.3, 0.4, 1.6) } }, sfx: [['run', 0.1, 2.3]] },
    { d: 1.6, do: { babu: J({ face: mv(1, 0.25), lookX: mv(0.5, 0.2) }, tw(POSE.sitFloor, 0.5, 'inOut', 0.4), { y: mv(676, 0.5, 0.4), x: mv(1065, 0.5, 0.4) }), dadi: { fidget: mv(0, 0.4) } } },
    { d: 0.8, do: { dadi: { smile: mv(0.7, 0.4), laugh: mv(1, 0.3) } } },
    { say: ['দাদি', 'তোর কোন চুলডা বান্ধি, দেখা তো!'], do: { dadi: { laugh: mv(0, 0.3), smile: mv(0.6, 0.3), lean: mv(16, 0.6, 1.0), aF: mv(66, 0.6, 1.0), eF: mv(30, 0.6, 1.0), fidget: mv(0.5, 0.3, 1.6) } } },
    { d: 2.6, do: { babu: { braid: mv(1, 0.5, 0.2), smile: mv(-0.05, 0.4), brow: mv(0.3, 0.4), lookY: mv(-0.3, 0.4) }, mitu: { face: mv(-1, 0.25, 0.6), laugh: mv(1, 0.3, 0.8), smile: mv(1, 0.3, 0.8), shake: mv(0.8, 0.3, 0.8), aF: mv(120, 0.4, 0.8), eF: mv(100, 0.4, 0.8) }, dadi: { fidget: mv(0, 0.3, 1.6) } } },
  ] }), 'noon');

AMB(shot({ id: 's5b_call', set: 'yard', env: { time: 'noon', line: false, fgItems: ['leaf'] }, cam: { x: 1620, y: 500, z: 1.3 },
  actors: {
    dadi: dadiSit({ aF: 66, eF: 30, lean: 16, smile: 0.5, lookY: 0.7 }),
    mitu: { char: 'mitu', x: 1000, y: 668, face: -1, ...POSE.sitFloor, glasses: 1, aF: 120, eF: 100, laugh: 1, smile: 1, z: 1 },
    babu: { char: 'babu', x: 1065, y: 676, face: 1, ...POSE.sitFloor, sandal: 'one', hold: 'sandal', braid: 1, smile: -0.05, brow: 0.3, z: 1 },
    neela: { char: 'neela', x: G.rDoor, y: VF, face: -1, vis: 0, aF: 10 },
  },
  beats: [
    { d: 0.8, do: { neela: { vis: mv(1, 0.5) } } },
    { say: ['নীলা', 'বাবু, ভেতরে আয়।'], do: { mitu: { laugh: mv(0, 0.3), smile: mv(0.2, 0.3), face: mv(1, 0.2, 0.5) } } },
    { d: 1.4, do: { babu: { lookX: mv(1, 0.3) } } },
    { d: 1.7, do: { neela: { x: mv(2040, 1.6, 0, 'inOut'), y: mv(626, 0.4, 1.3) } } },
    { d: 5.0, do: { neela: { x: mv(1140, 4.6, 0, 'inOut'), y: mv(690, 0.5, 0.1) }, cam: { x: mv(1450, 4.6, 0, 'sine') } } },
  ] }), 'noon');

AMB(shot({ id: 's5c_sandal', set: 'yard', env: { time: 'noon', line: false, fgItems: [] }, cam: { x: 1060, y: 540, z: 2.2 },
  actors: {
    dadi: dadiSit({ aF: 40, eF: 30, lean: 6, smile: 0.4, lookX: 1 }),
    mitu: { char: 'mitu', x: 1000, y: 668, face: 1, ...POSE.sitFloor, glasses: 1, aF: 30, eF: 40, smile: 0.2, z: 1 },
    babu: { char: 'babu', x: 1065, y: 676, face: 1, ...POSE.sitFloor, sandal: 'one', hold: 'sandal', braid: 1, smile: 0, brow: 0.2, z: 1 },
    neela: { char: 'neela', x: 1150, y: 700, face: -1, ...POSE.kneel, aF: 50, eF: 10, lookY: 0.7 },
  },
  beats: [
    { d: 2.2, do: { babu: { hold: at('', 0.6), sandal: at('both', 1.3) }, neela: { aF: mv(30, 0.4, 0.3), eF: mv(0, 0.4, 0.3), fidget: mv(0.6, 0.2, 0.7), lean: mv(16, 0.4) } }, sfx: [['strap', 1.0]] },
    { say: ['নীলা', 'আপনারও আক্কেল নাই, মা?'], whisper: false, do: { neela: { fidget: mv(0, 0.3), lean: mv(8, 0.4), lookY: mv(-0.6, 0.4), lookX: mv(1, 0.4), brow: mv(-0.6, 0.4), smile: mv(-0.3, 0.4), talkGain: mv(0.7, 0.1) }, dadi: { smile: mv(0, 0.4, 0.6), brow: mv(0.4, 0.5, 0.8) } } },
    { say: ['নীলা', 'কতবার কইছি, ঘুমের আগে ওরে খেলায়েন না।'] },
    { say: ['নীলা', 'পরে ঠেলা সামলাই আমি।'] },
    { say: ['দাদি', 'আমি ডাকি নাই তো, বউমা। ও নিজে আইসা—'], post: 0.1, do: { dadi: { brow: mv(0.7, 0.4), aF: mv(60, 0.5), eF: mv(20, 0.5), lookY: mv(0.3, 0.4) } } },
    { say: ['নীলা', 'সব সময় ওই এক কথা! চল, বাবু।'], pre: 0.05, do: { neela: J(tw(POSE.stand, 0.6), { talkGain: mv(1, 0.1), brow: mv(-0.7, 0.3), lookY: mv(0.6, 0.4, 1.6), aF: mv(30, 0.5, 1.8), eF: mv(10, 0.5, 1.8) }), dadi: { aF: mv(40, 0.6, 0.6), mouth: mv(0.12, 0.4, 0.4) }, mitu: { lookX: mv(1, 0.4), lookY: mv(-0.6, 0.4) } } },
  ] }), 'noon');

AMB(shot({ id: 's5d_finger', set: 'yard', env: { time: 'noon', line: false, fgItems: [] }, cam: { x: 1180, y: 520, z: 1.9 },
  actors: {
    dadi: dadiSit({ aF: 40, eF: 30, brow: 0.6, mouth: 0.1, smile: -0.1, lookX: 1 }),
    mitu: { char: 'mitu', x: 1000, y: 668, face: 1, ...POSE.sitFloor, glasses: 1, aF: 30, eF: 40, z: 1, lookX: 1, lookY: -0.5 },
    babu: { char: 'babu', x: 1065, y: 676, face: 1, ...POSE.sitFloor, braid: 1, smile: 0, z: 1 },
    neela: { char: 'neela', x: 1150, y: 700, face: -1, aF: 30, eF: 10, lookY: 0.6, brow: -0.5 },
  },
  beats: [
    { d: 1.4, do: { babu: J(tw(POSE.stand, 0.5), { y: mv(690, 0.5), x: mv(1100, 0.5), aF: mv(150, 0.4, 0.6), eF: mv(0, 0.4, 0.6), lookY: mv(-1, 0.3) }) } },
    { d: 4.0, do: { neela: { face: mv(1, 0.25), x: mv(1650, 3.6, 0.3, 'inOut') } } },
  ] }), 'noon');
{ // babu walks with mother holding her finger; touches his head once
  const s = TL.shots[TL.shots.length - 1], b = s.tracks.babu;
  b.x.to(1.7, 1.7 + 3.6, 1600, 'inOut'); b.aF.to(1.4, 1.7, 160, 'inOut');
  b.aB = b.aB || new Track(-6); b.aB.to(3.0, 3.4, 175, 'inOut'); b.aB.to(4.0, 4.4, -6, 'inOut');
  b.eB = b.eB || new Track(8); b.eB.to(3.0, 3.4, 80, 'inOut'); b.eB.to(4.0, 4.4, 8, 'inOut');
  s.tracks.dadi.lookX.to(1.6, 2.4, 1, 'inOut'); s.tracks.mitu.lookX.to(1.6, 2.4, 1, 'inOut');
  s.tracks.cam.x.to(1.0, 5.4, 1320, 'sine');
}

// montage: the long middle of the courtyard
const mont = (id, time, lineTxt, fade) => AMB(shot({ id, set: 'yard', env: { time, line: false, fgItems: ['leaf'] }, cam: { x: 1500, y: 500, z: 1.3 }, dissolve: fade,
  actors: {
    dadi: dadiSit({ aF: 40, eF: 30, lookX: 1 }),
    babu: { char: 'babu', x: 2020, y: 626, face: -1, smile: 0.8, aF: 40, aB: 40 },
    neela: { char: 'neela', x: G.rDoor, y: VF, face: -1, aF: 10, vis: 0 },
  },
  beats: [
    { say: ['কথক', lineTxt], dur: Math.max(cueDuration(lineTxt), 4.8), do: {
      babu: { y: mv(690, 0.4), x: mv(1480, 2.6, 0.2, 'out') }, dadi: { aF: mv(70, 0.8, 1.2), eF: mv(10, 0.8, 1.2), aB: mv(60, 0.8, 1.2), smile: mv(0.6, 0.6, 1.2) },
      neela: { vis: mv(1, 0.3, 2.0), aF: mv(70, 0.4, 2.2), mime: mv(0.6, 0.2, 2.2) },
    } },
    { d: 2.6, do: { babu: { lookX: mv(1, 0.1), face: mv(1, 0.25, 0.1), smile: mv(0.1, 0.4), x: mv(1980, 2.0, 0.5, 'inOut') }, neela: { mime: mv(0, 0.2) }, dadi: { aF: mv(36, 1.0, 0.6), eF: mv(30, 1.0, 0.6), aB: mv(22, 1.0, 0.6), smile: mv(0, 1.0, 0.6) } } },
  ] }), time);
mont('s5e_m1', 'noon', 'প্রথমে ছিল ঘুমের বেলা।', 0.8);
mont('s5f_m2', 'afternoon', 'তারপর খাওয়ার আগে।', 0.8);
mont('s5g_m3', 'evening', 'পরে এমন দিনও গেল, কোনো কারণ বলতে হলো না।', 0.8);
AMB(shot({ id: 's5h_mid', set: 'yard', env: { time: 'afternoon', line: false, fgItems: [] }, cam: { x: 1480, y: 560, z: 2.6 }, dissolve: 0.8,
  actors: { babu: { char: 'babu', x: 1600, y: 700, face: -1, smile: 0.7, aF: 40, aB: 40 } },
  beats: [
    { say: ['কথক', 'মায়ের ডাক শুনলেই বাবু মাঝ-উঠোন থেকে ফিরে যেত।'], do: { babu: { x: mv(1480, 1.2, 0, 'out'), smile: mv(0.2, 0.4, 1.6), face: mv(1, 0.25, 2.2), lookX: mv(1, 0.2, 1.4) } } },
    { d: 1.0 },
  ] }), 'afternoon');
{ const s = TL.shots[TL.shots.length - 1]; s.tracks.babu.x.to(3.0, 5.5, 1900, 'inOut'); s.fadeOut = 1.0; }

AMB(shot({ id: 's5i_sohel', set: 'yard', env: { time: 'evening', line: false, fgItems: ['pole'] }, cam: { x: 1380, y: 530, z: 1.9 }, fadeIn: 0.8,
  actors: {
    sohel: { char: 'sohel', x: 1500, y: 742, face: -1, lookY: 0.9, head: 12, aF: 10, tF: 14, sF: 4 },
    dadi: { char: 'dadi', x: 1000, y: 700, face: 1, ghomta: 0.6, aF: 20 },
  },
  beats: [
    { d: 2.4, do: { dadi: { x: mv(1340, 2.2) }, sohel: { tF: mv(4, 0.4, 0.3), sF: mv(-6, 0.4, 0.3) } } },
    { d: 0.6, do: { sohel: { tF: mv(16, 0.3), sF: mv(4, 0.3) } } },
    { say: ['দাদি', 'সোহেল, তুই একটু কইস তো, পোলাডা আমার কাছে দুই মিনিট বসলে কী হয়?'], do: { dadi: { aF: mv(40, 0.5), eF: mv(40, 0.5), brow: mv(0.6, 0.5), smile: mv(0.1, 0.5) }, sohel: { tF: mv(0, 0.4, 2.4), sF: mv(0, 0.4, 2.4), head: mv(0, 0.4, 2.6), lookY: mv(0, 0.4, 2.6) } } },
    { say: ['সোহেল', 'মা, ওর মা কিছু কইলে শুনতে পারো না? আমারেও একটু শান্তি দাও।'], do: { sohel: { brow: mv(-0.7, 0.4), smile: mv(-0.4, 0.4), aF: mv(50, 0.4, 0.4), eF: mv(40, 0.4, 0.4), head: mv(-6, 0.4) } } },
    { d: 3.2, do: { sohel: { face: mv(1, 0.25), aF: mv(10, 0.4), x: mv(2350, 3.0, 0.2, 'in') }, dadi: { aF: mv(10, 1.0, 0.4), eF: mv(10, 1.0, 0.4), brow: mv(0.7, 0.6) } } },
    { d: 2.6, do: { cam: { z: mv(2.3, 2.6, 0, 'sine'), x: mv(1340, 2.6) }, dadi: { head: mv(10, 1.6, 0.4), lookY: mv(0.7, 1.4, 0.4) } } },
  ] }), 'evening');

AMB(shot({ id: 's5j_post', set: 'yard', env: { time: 'evening', line: false, fgItems: [] }, cam: { x: 1010, y: 500, z: 2.2 },
  actors: { dadi: { char: 'dadi', x: 1340, y: 700, face: -1, ghomta: 0.6, aF: 10, head: 10, lookY: 0.7, brow: 0.7 } },
  beats: [
    { d: 5.4, do: { dadi: { x: mv(1050, 4.4, 0.2, 'inOut'), y: mv(GR, 4.0, 0.4) } } },
    { d: 1.8, do: { dadi: J(tw(SIT, 0.9), { face: mv(1, 0.25), x: mv(1040, 0.6) }) } },
  ] }), 'evening');

AMB(shot({ id: 's5k_tear', set: 'yard', env: { time: 'evening', line: false, fgItems: ['postFG'], postFGx: 968 }, cam: { x: 1060, y: 470, z: 3.2 },
  actors: { dadi: { char: 'dadi', x: 1040, y: GR, face: 1, ...SIT, ghomta: 0.6, head: 10, lookY: 0.7, brow: 0.8, smile: -0.3 } },
  beats: [
    { d: 2.4, do: { dadi: { tear: mv(1, 1.8, 0.2, 'out'), eyeL: mv(0.7, 0.6), eyeR: mv(0.7, 0.6) } } },
    { d: 1.2, do: { dadi: { aB: mv(10, 0.4), eB: mv(40, 0.4), lookX: mv(-0.6, 0.4), head: mv(4, 0.4) } } },
    { d: 2.6, do: { dadi: { aF: mv(150, 0.6), eF: mv(110, 0.6), head: mv(14, 0.5), eyeL: mv(0.2, 0.4), eyeR: mv(0.2, 0.4), tear: mv(0, 0.4, 0.8) } } },
    { d: 1.4, do: { dadi: { aF: mv(32, 0.6), eF: mv(42, 0.6), head: mv(8, 0.6), eyeL: mv(0.7, 0.4), eyeR: mv(0.7, 0.4) } } },
    { say: ['শিউলি', 'মা, ডাল দিমু?'], off: true, do: { dadi: { eyeL: mv(1, 0.2, 0.6), eyeR: mv(1, 0.2, 0.6), head: mv(0, 0.3, 0.6), lookY: mv(0, 0.3, 0.6) } } },
    { say: ['দাদি', 'দে। অল্প দিস।'], pre: 2.0, do: { dadi: { mouth: mv(0.1, 0.3, 0.4), aF: mv(40, 0.4, 0.9), eF: mv(10, 0.4, 0.9) } }, sfx: [['swallow', 0.9]] },
  ] }), 'evening');

AMB(shot({ id: 's5l_shiuli', set: 'yard', env: { time: 'evening', line: false, smoke: true, fgItems: [] }, cam: { x: 90, y: 470, z: 0.95 },
  actors: {
    shiuli: { char: 'shiuli', x: -735, y: 602, s: 1.0, face: 1, aF: 10, lookX: 1 },
    dadi: { char: 'dadi', x: 1040, y: GR, face: 1, ...SIT, ghomta: 0.6, head: 8 },
  },
  beats: [
    { d: 3.4, do: { shiuli: { aF: mv(60, 0.6, 0.6), eF: mv(70, 0.6, 0.6), hold: at('bowl', 1.0), lookY: mv(0.6, 0.4, 0.6) }, cam: { x: mv(140, 3.4, 0, 'sine') } }, sfx: [['ladle', 1.2]] },
    { d: 1.2 },
  ] }), 'evening').fadeOut = 1.2;

// ================= SCENE 6: Mitu's question =================
AMB(shot({ id: 's6a_mitu', set: 'yard', env: { time: 'afternoon', line: false, fgItems: [] }, cam: { x: 1020, y: 510, z: 2.1 }, fadeIn: 0.9,
  actors: {
    dadi: dadiSit({ bean: 1, fidget: 0.8, hold: 'bean' }), basket,
    car: { char: 'prop', kind: 'car', x: 1046, y: 668 },
    mitu: { char: 'mituS', x: 1560, y: 690, face: -1, glasses: 1, holdB: 'bag', aB: -10, eB: 30, smile: 0.3 },
    bag: { char: 'prop', kind: 'bag', x: 1120, y: 692, vis: 0 },
  },
  beats: [
    { d: 3.0, do: { mitu: { x: mv(1080, 2.6, 0, 'inOut') }, dadi: { lookX: mv(1, 0.4, 1.8), smile: mv(0.5, 0.5, 1.8) } } },
    { d: 1.2, do: { mitu: { holdB: at('', 0.5), aB: mv(-30, 0.4) }, bag: { vis: at(1, 0.5) } }, sfx: [['bag', 0.5]] },
    { d: 1.8, do: { mitu: { x: mv(1030, 0.5), aF: mv(150, 0.5, 0.3), eF: mv(20, 0.5, 0.3), tiptoe: mv(1, 0.3, 0.3), lookY: mv(-1, 0.3) }, dadi: { head: mv(-8, 0.4, 0.5), fidget: mv(0, 0.3) } } },
    { d: 1.8, do: { dadi: { bean: at(0, 0.1), head: mv(0, 0.4, 0.3) }, mitu: { hold: at('bean', 0.1), aF: mv(60, 0.4, 0.2), tiptoe: mv(0, 0.3, 0.2), lean: mv(10, 0.4, 0.7) } }, sfx: [['flick', 1.0]] },
    { d: 0.6, do: { mitu: { hold: at(''), lean: mv(0, 0.3), aF: mv(10, 0.4) }, dadi: { fidget: mv(0.8, 0.3) } } },
    { say: ['মিতু', 'দাদি, একটা কথা কই? আমি তোমার কাছে আসলে চাচি কিছু কয় না কেন?'], do: { mitu: { lookY: mv(-0.4, 0.3), brow: mv(0.3, 0.4) } } },
    { say: ['দাদি', 'তোরে চাচি কইব কেন? তোর তো নিজের মা আছে।'], do: { dadi: { smile: mv(0.3, 0.4), lookX: mv(1, 0.3) } } },
    { say: ['মিতু', 'ও। আমি ভাবছিলাম তোমার কাছে আসতে হইলে নিজের মারে জিগাইতে হয়।'], do: { dadi: { fidget: mv(0, 0.4, 1.6), smile: mv(0, 0.6, 1.8), brow: mv(0.6, 0.6, 1.8), mouth: mv(0.08, 0.4, 2.2) }, mitu: { face: mv(1, 0.25, 2.2), x: mv(1040, 0.4, 2.3), lean: mv(20, 0.4, 2.6), aF: mv(40, 0.4, 2.6), eF: mv(0, 0.4, 2.6), hold: at('car', 3.0) }, car: { vis: at(0, 3.0) } } },
    { d: 3.0, do: { mitu: { lean: mv(0, 0.4), face: mv(-1, 0.25, 0.2), aF: mv(50, 0.4), eF: mv(70, 0.4), wheel: mv(10, 2.4, 0.4, 'out'), lookY: mv(0.8, 0.4), smile: mv(0.3, 0.5) } }, sfx: [['kirkir', 0.6, 1.8]] },
    { say: ['দাদি', 'মিতু, তোর বাপেরে একটু ডাকিস। আর চাচারেও কইস, আমার কথা আছে।'], pre: 0.8, do: { dadi: { mouth: mv(0, 0.2), brow: mv(0.2, 0.6), head: mv(-4, 0.5), lookY: mv(0.1, 0.4) }, mitu: { lookY: mv(-0.4, 0.4, 0.4) } } },
    { say: ['মিতু', 'কী কথা?'], do: { mitu: { brow: mv(0.5, 0.3), head: mv(-6, 0.3) } } },
    { d: 1.0, do: { dadi: { lookX: mv(1, 0.4), lookY: mv(-0.3, 0.4), head: mv(-8, 0.6) }, cam: { x: mv(1000, 3, 0, 'sine'), z: mv(2.6, 3, 0, 'sine') } } },
    { say: ['দাদি', 'জামাল। সোহেল। একবার এদিকে আয় তো বাবারা।'], do: { dadi: { brow: mv(0.3, 0.5) } } },
    { d: 0.8 },
  ] }), 'afternoon');

AMB(shot({ id: 's6b_doors', set: 'yard', env: { time: 'evening', line: false, fgItems: ['leaf'], dark: 0.1 }, cam: { x: 1340, y: 470, z: 1.05 }, dissolve: 1.0,
  actors: {
    dadi: dadiSit({ hold: 'car', aF: 50, eF: 70, lookX: 1 }), basket,
    jamal: { char: 'jamal', x: G.lDoor, y: VF, face: 1, vis: 0, gamchha: 1 },
    shiuli: { char: 'shiuli', x: G.lDoor - 40, y: VF, face: 1, vis: 0 },
    sohel: { char: 'sohel', x: G.rDoor, y: VF, face: -1, vis: 0 },
    neela: { char: 'neela', x: G.rDoor + 40, y: VF, face: -1, vis: 0 },
  },
  beats: [
    { d: 4.4, do: { jamal: { vis: mv(1, 0.4, 0.3), x: mv(760, 2.8, 0.5) }, sohel: { vis: mv(1, 0.4, 0.8), x: mv(2040, 1.5, 1.0) }, neela: { vis: mv(1, 0.4, 1.6), x: mv(2120, 1.4, 1.8) }, shiuli: { vis: mv(1, 0.4, 1.2), x: mv(700, 2.6, 1.4) } }, sfx: [['steps', 0.5, 3.5]] },
  ] }), 'dusk').fadeOut = 0.8;

// ================= SCENE 7: five minutes in the courtyard =================
AMB(shot({ id: 's7a_roni', set: 'yard', env: { time: 'dusk', line: false, lampL: true, lDoorOpen: 0.85, fgItems: [], glows: [[960, 560, 520, 0.35]] }, cam: { x: G.lDoor, y: 470, z: 2.4 }, fadeIn: 0.8,
  actors: { roni: { char: 'roni', x: G.lDoor + 10, y: 598, s: 0.9, face: 1, ...POSE.sitFloor, hold: 'pencil', aF: 60, eF: 60, aB: 50, eB: 70, fidget: 0.7, lookY: 0.8, head: 10, clip: 3 } },
  beats: [{ d: 3.6, do: { cam: { x: mv(G.lDoor + 30, 3.6, 0, 'sine') } }, sfx: [['pencil', 0.2, 3.0]] }] }), 'dusk');

AMB(shot({ id: 's7b_babu', set: 'yard', env: { time: 'dusk', line: false, lampR: true, rDoorOpen: 0.85, fgItems: [], glows: [[960, 560, 520, 0.35]] }, cam: { x: G.rDoor, y: 480, z: 2.4 },
  actors: {
    babu: { char: 'babu', x: G.rDoor, y: 598, s: 0.92, face: -1, ...POSE.sitFloor, aF: 50, eF: 30, lookY: 0.9, head: 12, clip: 2, smile: 0.3 },
    lid: { char: 'prop', kind: 'lid', x: G.rDoor - 40, y: 600, s: 0.9, clip: 2 },
  },
  beats: [{ d: 3.4, do: { lid: { rot: mv(720, 3.4, 0, 'linear') }, babu: { fidget: mv(0.4, 0.3) } }, sfx: [['lid_spin', 0.3, 2.8]] }] }), 'dusk');

const S7G = [[(G.lDoor - 1150) * 1.55 + 960, 300, 300, 0.25], [(G.dDoor - 1150) * 1.55 + 960, 300, 260, 0.2]];
const s7base = () => ({
  dadi: { char: 'dadi', x: 1000, y: VF, face: 1, ghomta: 0.6, hold: 'car', aF: 50, eF: 70, lookX: 1, brow: 0.3 },
  shiuli: { char: 'shiuli', x: 880, y: GR, face: 1, ...SIT, aF: 30, eF: 40 },
  jamal: { char: 'jamal', x: 1160, y: 700, face: -1, gamchha: 1, aF: 10, lookX: 1 },
  neela: { char: 'neela', x: 1330, y: 724, face: -1, aF: 10, lookX: 1 },
  sohel: { char: 'sohel', x: 1450, y: 742, face: -1, aF: 10, lookX: 1 },
  car: { char: 'prop', kind: 'car', x: 1040, y: 664, flip: 1, vis: 0, thread: 1 },
});
const s7env = { time: 'dusk', line: false, lampL: true, lampD: false, fgItems: [], glows: S7G };
const s7 = AMB(shot({ id: 's7c_talk', set: 'yard', env: s7env, cam: { x: 1150, y: 500, z: 1.55 },
  actors: s7base(),
  beats: [
    { d: 1.0 },
    { say: ['দাদি', 'আমার ভাত কে দিল, কোন দিন কার চুলায় রান্না হইল, এইসব তোরা ঠিক কর।'], do: { dadi: { aB: mv(40, 0.6, 1.0), eB: mv(30, 0.6, 1.0) } } },
    { say: ['দাদি', 'আমারেও বলিস, আমিও জানব।'], do: { dadi: { aB: mv(-6, 0.6) } } },
    { say: ['দাদি', 'কিন্তু একটা কথা আমি বুঝি না।'], do: { dadi: { brow: mv(0.6, 0.6), head: mv(4, 0.5) } } },
    { say: ['দাদি', 'আমি কী করছি যে বাবু আমার কোলে উঠতে ভয় পায়?'], do: { dadi: { brow: mv(0.8, 0.5), lookX: mv(1, 0.3), smile: mv(-0.3, 0.6) }, neela: { lookY: mv(0.6, 0.6, 2.0) } } },
    { say: ['নীলা', 'ভয় পায় কই, মা?'], pre: 0.9, do: { neela: { mouth: mv(0.3, 0.2, -0.0), lookY: mv(0, 0.3), aF: mv(40, 0.4) } } },
    { d: 2.6, do: { neela: { mouth: mv(0, 0.2) }, dadi: J(tw(POSE.crouch, 0.8), { lean: mv(30, 0.8), aF: mv(30, 0.8), eF: mv(0, 0.8), y: mv(VF + 2, 0.8), hold: at('', 1.0) }), car: { vis: at(1, 1.0), x: mv(1250, 1.4, 1.2, 'out') } }, sfx: [['roll', 1.2, 1.3]] },
    { d: 0.8, do: { dadi: J(tw(POSE.stand, 0.8), { lean: mv(0, 0.8), aF: mv(20, 0.8), eF: mv(20, 0.8) }) } },
    { say: ['দাদি', 'আজ আমার কাছে এইটা রাইখা গেছে। কয়, গাড়ি গেলে তুমি বকো না।'], do: { dadi: { brow: mv(0.6, 0.5), smile: mv(0.1, 0.5) }, neela: { lookY: mv(0.8, 0.4, 0.4) } } },
    { d: 2.0, do: { neela: J(tw(POSE.squat, 0.8), { aF: mv(40, 0.6, 0.6), eF: mv(0, 0.6, 0.6), hold: at('car', 1.3), lookY: mv(0.9, 0.3) }), car: { vis: at(0, 1.3) } } },
    { d: 0.6, do: { neela: { aF: mv(50, 0.5), eF: mv(70, 0.5), aB: mv(50, 0.5), eB: mv(70, 0.5), fidget: mv(0.6, 0.3), thread: at(1) } } },
    { say: ['নীলা', 'সেদিন খাওয়ার কথা কইছিলাম, হেইডা লইয়া কত কথা শুনলাম।'], do: { neela: { brow: mv(0.4, 0.5) } } },
    { say: ['নীলা', 'মনে হইছিল, এই বাড়িতে যা হয় সব দোষ আমার।'], do: { neela: { lookY: mv(0.2, 0.4), lookX: mv(1, 0.4), brow: mv(0.6, 0.5), fidget: mv(0.2, 0.3) } } },
    { say: ['সোহেল', 'খাওয়ার কথাটা নীলা ওইভাবে কয় নাই, ভাই।'], pre: 0.7, do: { sohel: { lookX: mv(1, 0.3), brow: mv(0.4, 0.5), aF: mv(30, 0.4) }, jamal: { face: mv(1, 0.25, 0.4), lookX: mv(1, 0.3, 0.4) }, neela: { fidget: mv(0.6, 0.3, 0.4), lookY: mv(0.9, 0.3, 0.4) } } },
    { say: ['সোহেল', 'আমি তোমারে রাগ দেখাইতে গিয়া ওইভাবে কইছি।'], do: { sohel: { head: mv(8, 0.6), lookY: mv(0.6, 0.6, 1.5), aF: mv(10, 0.5, 1.5) } } },
    { d: 3.2, do: { jamal: { face: mv(-1, 0.25), hold: at('gamchha', 0.2), gamchha: at(0, 0.2), aF: mv(60, 0.5, 0.2), eF: mv(60, 0.5, 0.2), fold: mv(1, 1.4, 0.6) } } },
    { d: 2.6, do: { jamal: J({ x: mv(1085, 1.4) }, tw(SIT, 0.7, 'inOut', 1.4), { y: mv(GR, 0.7, 1.4), lookX: mv(-1, 0.3, 2.0) }) } },
    { say: ['জামাল', 'মা, তুমি আমারে কও নাই একদিনও।'], do: { jamal: { face: mv(-1, 0.01), brow: mv(0.5, 0.5), lookY: mv(-0.3, 0.4) }, dadi: { face: mv(1, 0.25), lookX: mv(1, 0.3) } } },
    { say: ['দাদি', 'তুই রাইতে আইসা জিগাস, “খাইছ?” আমি কই, “খাইছি।” তুই ঘরে যাস। কথাডা কমু কখন?'], do: { dadi: { brow: mv(0.5, 0.5), smile: mv(-0.1, 0.5) } } },
    { d: 2.4, do: { jamal: { head: mv(10, 0.8), lookY: mv(0.7, 0.6), mouth: mv(0.1, 0.4, 0.6) } } },
    { d: 2.6, do: { shiuli: { x: mv(820, 0.9, 0.2) }, dadi: { x: mv(950, 0.9, 0.8) } } },
    { d: 1.6, do: { dadi: J(tw(SIT, 0.8), { y: mv(GR, 0.8), lookX: mv(1, 0.4) }) } },
    { say: ['নীলা', 'মা, আপনার ওপর রাগ কইরা আমি ওরে ডাক দিছি।'], pre: 0.6, do: { neela: { lookY: mv(-0.2, 0.4), lookX: mv(1, 0.4), fidget: mv(0, 0.4), brow: mv(0.6, 0.5) } } },
    { say: ['নীলা', 'ঘুমও ছিল না কত দিন।'] },
    { say: ['নীলা', 'আর ওই দিন আক্কেল নাই কইছি… কথাটা খুব খারাপ কইছি, মা।'], do: { neela: { brow: mv(0.8, 0.6), lookY: mv(0.4, 0.6, 2.0), smile: mv(-0.3, 0.5) } } },
    { say: ['দাদি', 'ওই কথায়ও কষ্ট পাইছি।'], pre: 0.8 },
    { say: ['দাদি', 'তবে তার চেয়ে বেশি লাগে যখন দেখি, ও আমার কাছে আইসাও আগে তোর মুখের দিকে চায়।'], do: { dadi: { brow: mv(0.7, 0.5), lookY: mv(0.2, 0.5) } } },
    { d: 1.6, do: { neela: { head: mv(10, 0.25), nod: mv(4, 0.25), lookY: mv(1, 0.4, 0.4) } } },
    { d: 0.6, do: { neela: { head: mv(2, 0.3), nod: mv(0, 0.3) } } },
    { d: 3.0, do: { neela: { fidget: mv(0.6, 0.3), thread: at(0, 1.6), wheel: mv(8, 1.4, 1.7, 'out'), aB: mv(20, 0.4, 1.6) } }, sfx: [['spin', 1.7]] },
  ] }), 'dusk');
s7.tracks.neela.fidget.to(s7.dur - 1.4, s7.dur - 1.1, 0, 'inOut');

AMB(shot({ id: 's7d_wheel', set: 'yard', env: s7env, cam: { x: 1320, y: 640, z: 4.2 },
  actors: J(s7base(), { neela: { char: 'neela', x: 1330, y: 724, face: -1, ...POSE.squat, hold: 'car', aF: 50, eF: 70, aB: 20, eB: 70, thread: 0, wheel: 8, lookY: 0.9, brow: 0.6, eyeL: 0.7, eyeR: 0.7 } }),
  beats: [{ d: 2.6, do: { neela: { wheel: mv(16, 2.4, 0, 'out') } } }] }), 'dusk');

const s7e = AMB(shot({ id: 's7e_water', set: 'yard', env: s7env, cam: { x: 1150, y: 500, z: 1.55 },
  actors: J(s7base(), {
    dadi: { char: 'dadi', x: 950, y: GR, face: 1, ...SIT, ghomta: 0.6, lookX: 1, brow: 0.5 },
    shiuli: { char: 'shiuli', x: 820, y: GR, face: 1, ...SIT, aF: 30, eF: 40 },
    jamal: { char: 'jamal', x: 1085, y: GR, face: -1, ...SIT, lookX: 0.3, lookY: 0.6, head: 8 },
    neela: { char: 'neela', x: 1330, y: 724, face: -1, ...POSE.squat, hold: 'car', aF: 50, eF: 70, aB: 20, eB: 70, lookY: 0.9, brow: 0.6 },
  }),
  beats: [
    { say: ['বাবু', 'মা, পানি।'], off: true, do: { neela: { lookX: mv(-1, 0.3, 0.6), head: mv(-4, 0.3, 0.6), lookY: mv(0, 0.3, 0.6) } } },
    { d: 1.6, do: { neela: J(tw(POSE.stand, 0.6), { hold: at(''), face: mv(1, 0.25, 0.5), x: mv(1500, 1.0, 0.7) }), dadi: { lookX: mv(1, 0.3) } } },
    { d: 2.6, do: { neela: { x: mv(1900, 2.2, 0, 'linear') }, sohel: { face: mv(1, 0.25, 0.3), x: mv(1950, 2.2, 0.5, 'inOut') } } },
    { d: 1.0 },
  ] }), 'dusk');
{ const n = s7e.tracks.neela; n.vis = n.vis || new Track(1); }

AMB(shot({ id: 's7f_pour', set: 'yard', env: { time: 'dusk', line: false, lampR: true, rDoorOpen: 0.9, fgItems: [], glows: [[960, 560, 560, 0.4]] }, cam: { x: G.rDoor, y: 470, z: 2.3 },
  actors: {
    babu: { char: 'babu', x: G.rDoor - 30, y: 598, s: 0.92, face: 1, ...POSE.sitFloor, clip: 2, aF: 70, eF: 10, lookY: -0.6, smile: 0.4 },
    sohel: { char: 'sohel', x: G.rDoor + 30, y: 596, s: 0.92, face: -1, hold: 'jug', aF: 60, eF: 40, aB: 60, eB: 30, holdB: 'glass', clip: 2, lookY: 0.6 },
    neela: { char: 'neela', x: G.rDoor - 55, y: 594, s: 0.92, face: 1, clip: 2, aF: 10, lookY: 0.6, lookX: 1 },
  },
  beats: [
    { d: 3.6, do: { sohel: { holdRot: mv(150, 0.6, 0.4), fill: mv(1, 1.8, 0.8, 'linear') } }, sfx: [['pour', 0.8, 1.8]] },
    { d: 1.6, do: { sohel: { holdRot: mv(0, 0.4), aB: mv(80, 0.5, 0.3), eB: mv(10, 0.5, 0.3) }, neela: { smile: mv(0.2, 0.5, 0.4) } } },
  ] }), 'dusk');

const s7g = AMB(shot({ id: 's7g_stay', set: 'yard', env: s7env, cam: { x: 1020, y: 520, z: 1.9 },
  actors: {
    dadi: { char: 'dadi', x: 950, y: GR, face: 1, ...SIT, ghomta: 0.6, lookX: 1, lookY: 0.2, brow: 0.4 },
    shiuli: { char: 'shiuli', x: 820, y: GR, face: 1, ...SIT, aF: 30, eF: 40, lookX: 1 },
    jamal: { char: 'jamal', x: 1085, y: GR, face: -1, ...SIT, lookX: 0.4, lookY: 0.6, head: 8, hold: 'gamchha', fold: 1, aF: 40, eF: 40 },
  },
  beats: [
    { d: 2.6, do: { jamal: { lookX: mv(1, 0.6, 1.0), lookY: mv(0.2, 0.6, 1.0), head: mv(0, 0.6, 1.0) } } },
    { d: 2.4, do: { dadi: { lookX: mv(-0.2, 0.8), head: mv(4, 0.8) }, jamal: { lookY: mv(0.6, 0.8, 0.8), head: mv(8, 0.8, 0.8) } } },
    { d: 2.2, do: { cam: { z: mv(1.75, 4, 0, 'sine') } } },
  ] }), 'dusk');
s7g.fadeOut = 1.6;

// ================= FINAL: dhup dhup… tham =================
const fBase = () => ({
  dadi: dadiSit({ aF: 32, eF: 42 }), basket,
  babu: { char: 'babu', x: BX, y: VF, face: -1, ...POSE.squat, aF: 40, eF: 20, smile: 0.5 },
  car: { char: 'prop', kind: 'car', x: 2000, y: 630, flip: 1 },
  neela: { char: 'neela', x: 1660, y: 770, face: -1, ...POSE.crouch, lean: 34, hold: 'broom', aF: 40, eF: 10, sweeping: 1, fidget: 0.5 },
  sandal: { char: 'prop', kind: 'sandal', x: 2040, y: 628, vis: 0 },
});
AMB(shot({ id: 'f1_morning', set: 'yard', env: { time: 'morning', line: false, swept: true, fgItems: ['leaf'] }, cam: { x: 1580, y: 500, z: 1.3 }, fadeIn: 1.4,
  actors: J(fBase(), { roni: { char: 'roniS', x: 300, y: VF, face: 1, vis: 1, aF: 10 } }),
  beats: [
    { say: ['কথক', 'পরদিন সকালে কে ভাত দেবে, সেটা আগের রাতেই ঠিক হয়েছিল।'], do: { cam: { x: mv(1640, 22, 0, 'sine'), z: mv(1.42, 22, 0, 'sine') }, neela: { x: mv(1600, 9, 0, 'linear') }, roni: { x: mv(380, 0.8, 1.0), vis: mv(0, 0.3, 1.6) } }, sfx: [['sweep', 0, 22]] },
    { say: ['কথক', 'সব কথা অবশ্য এক বসায় ঠিক হয়নি।'] },
    { say: ['কথক', 'সকালে নীলা উঠোন ঝাড়তে এসে দেখল, বাবু আবার তার গাড়িটা নিয়ে বারান্দার ধারে বসে আছে।'], do: { neela: { fidget: mv(0, 0.4, 1.8), sweeping: mv(0, 0.4, 1.8), lookX: mv(-1, 0.3, 2.0), face: mv(1, 0.25, 2.2), lean: mv(12, 0.6, 2.2) } } },
  ] }), 'morning');

AMB(shot({ id: 'f2_lowcam', set: 'yard', env: { time: 'morning', line: false, swept: true, fgItems: ['pebbles'] }, cam: { x: 1960, y: 615, z: 2.8 },
  actors: J(fBase(), { neela: { char: 'neela', x: 1660, y: 740, face: 1, ...POSE.crouch, lean: 12, hold: 'broom', aF: 40, eF: 10, lookX: 1 }, babu: { char: 'babu', x: BX, y: VF, face: -1, ...POSE.squat, aF: 70, eF: 5, smile: 0.5 }, car: { char: 'prop', kind: 'car', x: 1995, y: 668, flip: 1 } }),
  beats: [
    { d: 0.5 },
    { d: 4.6, do: { car: { x: mv(1046, 4.2, 0, 'out') }, cam: { x: mv(1110, 4.3, 0.05, 'out') }, babu: { aF: mv(20, 0.6) } }, sfx: [['roll', 0, 3.8]] },
    { d: 0.8, sfx: [['tok', 0.0]] },
  ] }), 'morning');

AMB(shot({ id: 'f3_look', set: 'yard', env: { time: 'morning', line: false, swept: true, fgItems: [] }, cam: { x: 1850, y: 540, z: 1.9 },
  actors: J(fBase(), { neela: { char: 'neela', x: 1660, y: 770, face: 1, ...POSE.crouch, lean: 12, hold: 'broom', aF: 40, eF: 10, lookX: 1 }, car: { char: 'prop', kind: 'car', x: 1046, y: 668, flip: 1 } }),
  beats: [
    { d: 1.6, do: { babu: J(tw(POSE.stand, 0.5), { x: mv(2018, 0.6, 0.45), y: mv(626, 0.6, 0.45), aF: mv(14, 0.5), aB: mv(-10, 0.5) }) } },
    { d: 1.4, do: { babu: { face: mv(-1, 0.1), lookX: mv(-1, 0.3), lookY: mv(0.3, 0.3), smile: mv(0.1, 0.4), brow: mv(0.4, 0.4) } } },
    { d: 1.4, do: { neela: J(tw(POSE.stand, 0.8), { lean: mv(0, 0.8), smile: mv(0.3, 0.6, 0.6) }) } },
    { say: ['নীলা', 'যা, দাদিরে গিয়া বল, তোর গাড়ির চাকাটা কে ঠিক করছে।'], do: { neela: { aF: mv(-30, 0.8, 0.0), eF: mv(0, 0.8), holdRot: mv(-30, 0.8), x: mv(1700, 0.8, 0.2), smile: mv(0.45, 0.6), brow: mv(0.2, 0.5) }, cam: { z: mv(2.1, 6, 0, 'sine'), x: mv(1830, 6, 0, 'sine') } } },
    { d: 0.6, do: { babu: { smile: mv(0.9, 0.4), eyeL: mv(1.2, 0.3), eyeR: mv(1.2, 0.3) } } },
  ] }), 'morning');

AMB(shot({ id: 'f4_run', set: 'yard', env: { time: 'morning', line: false, swept: true, fgItems: ['leaf'] }, cam: { x: 1700, y: 520, z: 1.55 },
  actors: J(fBase(), {
    neela: { char: 'neela', x: 1700, y: 770, face: 1, hold: 'broom', aF: -30, eF: 0, holdRot: -30, smile: 0.45, lookX: 1 },
    babu: { char: 'babu', x: 2018, y: 626, face: -1, smile: 0.9 },
    car: { char: 'prop', kind: 'car', x: 1046, y: 668, flip: 1 },
  }),
  beats: [
    { d: 1.4, do: { babu: { y: mv(668, 0.4, 0.2), x: mv(1990, 0.4, 0.2), sandal: at('none', 0.45), lean: mv(-10, 0.2, 0.4) }, sandal: { vis: at(1, 0.45), x: mv(2005, 0.3, 0.45), rot: mv(170, 0.3, 0.45), y: mv(672, 0.3, 0.45) } }, sfx: [['flipflop', 0.45]] },
    { d: 0.6, do: { babu: { lean: mv(4, 0.3), lookY: mv(0.8, 0.2), head: mv(16, 0.2) } } },
    { d: 4.6, do: { babu: { head: mv(0, 0.2), lookY: mv(0, 0.2), x: mv(1095, 4.2, 0.1, 'inOut'), y: mv(684, 4.2, 0.1), aF: mv(50, 0.3), aB: mv(50, 0.3) }, cam: { x: mv(1220, 4.4, 0.2, 'inOut'), z: mv(1.75, 4.4, 0.2) }, neela: { lookX: mv(-1, 0.3), face: mv(-1, 0.25, 0.2) } }, sfx: [['barefoot', 0.2, 4.0]] },
  ] }), 'morning');
{ const s = TL.shots[TL.shots.length - 1]; s.tracks.dadi.aF.to(4.2, 4.9, 80, 'inOut'); s.tracks.dadi.eF.to(4.2, 4.9, 10, 'inOut'); s.tracks.dadi.aB.to(4.3, 5.0, 70, 'inOut'); s.tracks.dadi.eB.to(4.3, 5.0, 10, 'inOut'); s.tracks.dadi.smile.to(4.0, 4.8, 0.8, 'inOut'); s.tracks.dadi.lookX.to(3.5, 4, 1, 'inOut'); }

const fDadi = () => dadiSit({ aF: 80, eF: 10, aB: 70, eB: 10, smile: 0.8, lookX: 1 });
AMB(shot({ id: 'f5_show', set: 'yard', env: { time: 'morning', line: false, swept: true, fgItems: [] }, cam: { x: 1040, y: 540, z: 2.5 },
  actors: { dadi: fDadi(), basket, babu: { char: 'babu', x: 1095, y: 684, face: -1, sandal: 'none', smile: 0.9, aF: 50 }, car: { char: 'prop', kind: 'car', x: 1046, y: 668, flip: 1 } },
  beats: [
    { d: 1.8, do: { babu: { lean: mv(30, 0.5), aF: mv(40, 0.5), eF: mv(0, 0.5), hold: at('car', 0.6), lookY: mv(0.9, 0.3) }, car: { vis: at(0, 0.6) } } },
    { d: 1.4, do: { babu: { lean: mv(0, 0.5), aF: mv(80, 0.5), eF: mv(40, 0.5), holdRot: mv(600, 0.5, 0.4), lookY: mv(-0.5, 0.4) }, dadi: { aF: mv(40, 0.6), eF: mv(40, 0.6), aB: mv(22, 0.6), eB: mv(34, 0.6) } }, sfx: [['flipcar', 0.6]] },
    { say: ['বাবু', 'এই যে দ্যাখো। মা করছে। এখন আর কিরকির করে না।'], do: { babu: { wheel: mv(12, 2.2, 1.2, 'out'), brow: mv(0.3, 0.4), smile: mv(0.6, 0.4) } } },
    { d: 0.4, do: { dadi: { lean: mv(18, 0.6), lookY: mv(0.6, 0.5), lookX: mv(1, 0.4), brow: mv(0.4, 0.5), smile: mv(0, 0.5), head: mv(10, 0.6) } } },
    { d: 1.4, do: { dadi: { aF: mv(66, 0.5), eF: mv(20, 0.5) }, babu: { wheel: mv(20, 1.2, 0, 'out') } } },
    { say: ['দাদি', 'তাই তো দেখি। তোর মা তো ভালো মিস্তিরি!'], do: { dadi: { lean: mv(4, 0.6, 0.8), head: mv(0, 0.6, 0.8), lookY: mv(-0.3, 0.5, 0.8), smile: mv(0.8, 0.5, 0.8), brow: mv(0.1, 0.5, 0.8) }, babu: { laugh: mv(1, 0.3, 1.5), smile: mv(1, 0.3, 1.5) } } },
  ] }), 'morning');

AMB(shot({ id: 'f6_neela', set: 'yard', env: { time: 'morning', line: false, swept: true, fgItems: [] }, cam: { x: 1700, y: 600, z: 2.8 },
  actors: { neela: { char: 'neela', x: 1700, y: 770, face: -1, ...POSE.crouch, lean: 30, hold: 'broom', aF: 40, eF: 10, sweeping: 1, fidget: 0.5, lookX: 1, lookY: 0.6 } },
  beats: [
    { d: 1.4, do: { neela: { lookY: mv(0, 0.4, 0.4), lookX: mv(-1, 0.4, 0.4), smile: mv(0.55, 0.9, 0.6), cheek: mv(0.6, 0.9, 0.6) } } },
    { d: 2.0, do: { neela: { lookY: mv(0.6, 0.5, 0.6), lookX: mv(1, 0.5, 0.6) } } },
  ] }), 'morning');

const f7 = AMB(shot({ id: 'f7_tham', set: 'yard', env: { time: 'morning', line: false, swept: true, fgItems: ['postFG'], postFGx: 690 }, cam: { x: 1010, y: 520, z: 2.6 },
  actors: {
    dadi: dadiSit({ aF: 50, eF: 70, aB: 22, eB: 34, hold: 'car', smile: 0.7, lookX: 1, lookY: 0.4 }), basket,
    babu: { char: 'babu', x: 1080, y: 666, face: -1, sandal: 'none', smile: 0.7, aF: 20, eF: 10, patArm: 'F', z: 2 },
  },
  beats: [
    { d: 1.6, do: { dadi: { hold: at('', 0.8), aF: mv(32, 0.6, 0.4), eF: mv(42, 0.6, 0.4) }, babu: { x: mv(1032, 0.8, 0.3), lean: mv(-8, 0.6, 0.6), lookX: mv(1, 0.4) } } },
    { d: 1.4, do: { dadi: { aF: mv(110, 0.8, 0.3), eF: mv(70, 0.8, 0.3), smile: mv(0.9, 0.5) } } },
    { d: 2.2, do: { babu: { aF: mv(150, 0.3), eF: mv(70, 0.3), pat: mv(1, 0.05, 0.25), patArm: at('F') }, dadi: { aF: mv(80, 0.4, 0.5), eF: mv(50, 0.4, 0.5), eyeL: mv(1.15, 0.3, 0.5), eyeR: mv(1.15, 0.3, 0.5), smile: mv(0.6, 0.4, 0.5) } } },
    { d: 0.9, do: { babu: { pat: mv(0, 0.1) } } },
    { say: ['বাবু', 'দুপ দুপ… তাম। দাদি, চোখ বন্ধ করো।'], whisper: true, dur: 5.0, do: { babu: { lookY: mv(-0.7, 0.3), lookX: mv(-1, 0.3), smile: mv(0.5, 0.4) }, cam: { z: mv(2.9, 6, 0, 'sine'), x: mv(1015, 6, 0, 'sine') } } },
    { d: 2.0, do: { dadi: { eyeL: mv(0, 0.6, 0.3), eyeR: mv(0, 0.6, 0.3), head: mv(18, 1.0, 0.2), lean: mv(14, 1.0, 0.2), aF: mv(40, 0.8, 0.2), eF: mv(30, 0.8, 0.2), smile: mv(0.5, 0.6) } } },
    { d: 1.4, do: { dadi: { eyeR: mv(0.45, 0.3, 0.5), lookX: mv(-1, 0.1), lookY: mv(0.6, 0.1) } } },
    { d: 2.4, do: { babu: { tiptoe: mv(1, 0.25), aF: mv(170, 0.3, 0, 'out'), eF: mv(-8, 0.3), x: mv(1018, 0.3), laugh: mv(1, 0.2, 0.3), smile: mv(1, 0.2, 0.3) }, dadi: { eyeR: mv(0, 0.1, 0.3), smile: mv(1, 0.3, 0.6), laugh: mv(1, 0.3, 0.6), shake: mv(0.5, 0.3, 0.8) } } },
    { d: 7.5, do: { cam: { z: mv(1.25, 7.5, 0, 'inOut'), x: mv(1300, 7.5, 0, 'inOut'), y: mv(500, 7.5) }, env: { postFGx: mv(-700, 7.5, 0, 'inOut') }, dadi: { shake: mv(0, 1.0, 1.0) } }, sfx: [['sweep', 1.0, 6.5]] },
  ] }), 'morning_end');
// background life during the pull-back
{
  const s = f7, t0 = s.dur - 7.5;
  const add = (id, init) => { s.actorInit[id] = J(ACTOR_DEFAULTS, CHARS[init.char].defaults || {}, init); s.tracks[id] = {}; for (const k in s.actorInit[id]) if (k !== 'char') s.tracks[id][k] = new Track(s.actorInit[id][k]); return s.tracks[id]; };
  const n = add('neela', { char: 'neela', x: 1720, y: 772, face: -1, ...POSE.crouch, lean: 30, hold: 'broom', aF: 40, eF: 10, sweeping: 1, fidget: 0.5, smile: 0.4 });
  n.x.to(t0, t0 + 7.5, 1580, 'linear');
  const r = add('roni', { char: 'roniS', x: 420, y: VF, face: -1, ...POSE.crouch, lean: 30, aF: 60, eF: 10, lookY: 0.9, fidget: 0.5 });
  const sh = add('shiuli', { char: 'shiuli', x: G.lDoor + 40, y: VF, face: -1, aF: 60, eF: 20, mime: 0 });
  sh.mime.to(t0 + 2.5, t0 + 2.7, 0.6, 'inOut'); sh.mime.to(t0 + 4.6, t0 + 4.8, 0, 'inOut');
  TL.sfx.push({ t: s.t0 + t0 + 2.5, type: 'voices', arg: 2.0 });
}
TL.globalFadeOut = 3.2;
