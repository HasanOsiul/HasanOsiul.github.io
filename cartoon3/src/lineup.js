// character design lineup (not part of the film)
shot({ id: 'lineup', set: 'yard', env: { time: 'noon', line: false }, cam: { x: 1420, y: 600, z: 1.55 },
  actors: {
    dadi: { char: 'dadi', x: 830, y: 760, ghomta: 1, smile: 0.1, brow: 0.5, aF: -25, eF: -20, aB: 30, eB: 25 },
    jamal: { char: 'jamal', x: 1000, y: 760, smile: 0.3, gamchha: 1 },
    shiuli: { char: 'shiuli', x: 1160, y: 760, smile: 0.4, ghomta: 0 },
    sohel: { char: 'sohel', x: 1320, y: 760, smile: 0.3 },
    neela: { char: 'neela', x: 1480, y: 760, smile: 0.5, ghomta: 0 },
    roni: { char: 'roni', x: 1630, y: 760, smile: 0.6 },
    mitu: { char: 'mitu', x: 1760, y: 760, smile: 0.6 },
    babu: { char: 'babu', x: 1880, y: 760, smile: 0.8 },
    babuT: { char: 'babuT', x: 1980, y: 760, smile: 0.8 },
  }, beats: [{ d: 2 }] });
shot({ id: 'faces', set: 'yard', env: { time: 'noon', line: false }, cam: { x: 1300, y: 600, z: 3.0 },
  actors: {
    dadi: { char: 'dadi', x: 1000, y: 760, ghomta: 0.6, smile: -0.2, brow: 0.7, tear: 1, lookX: 1 },
    jamal: { char: 'jamal', x: 1160, y: 760, laugh: 1, smile: 1, mouth: 0.5 },
    neela: { char: 'neela', x: 1320, y: 760, brow: -0.6, smile: -0.3, mouth: 0.3, ghomta: 0 },
    mitu: { char: 'mituS', x: 1460, y: 760, glasses: 1, smile: 0.3, brow: 0.4, lookY: -0.5 },
    babu: { char: 'babu', x: 1580, y: 760, face: -1, mouth: 0.6, smile: 0.7, eyeL: 1.2, eyeR: 1.2 },
  }, beats: [{ d: 2 }] });
shot({ id: 'poses', set: 'yard', env: { time: 'noon', line: false }, cam: { x: 1250, y: 560, z: 1.7 },
  actors: {
    dadi: { char: 'dadi', x: 930, y: 652, ghomta: 0.6, ...POSE.sitEdge, aF: 120, eF: 104, carry: 'baby', smile: 0.4 },
    neela: { char: 'neelaB', x: 1140, y: 770, ...POSE.sitPiri, aF: 60, eF: -10, ghomta: 0, smile: 0.6 },
    jamal: { char: 'jamal', x: 1300, y: 780, ...POSE.crouch, aF: 50, eF: 30 },
    sohel: { char: 'sohel', x: 1450, y: 780, face: -1, aF: 60, eF: 40, hold: 'jug' },
    roni: { char: 'roniS', x: 1560, y: 790, ...POSE.sitFloor, hold: 'pencil', aF: 60, eF: 60 },
    babu: { char: 'babu', x: 1640, y: 790, aF: 160, eF: 0, aB: 150, eB: 10, face: -1 },
    shiuli: { char: 'shiuli', x: 820, y: 790, ...POSE.squat, ghomta: 0 },
  }, beats: [{ d: 2 }] });
