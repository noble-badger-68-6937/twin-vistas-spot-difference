// Twin Vistas — shared constants and the four scene definitions.
// Panel coordinates: every difference is {id, x, y, r} in the 608x566
// panel space; the right-hand twin carries the alteration.

export const W = 1280;
export const H = 720;
export const PANEL = { w: 608, h: 566, y: 80, xs: [16, 656] };

export const INK = '#fdf3e0';
export const FRAME_A = '#140f2b';
export const FRAME_B = '#241a45';
export const PILL = '#2b2140';
export const GREEN = '#35e08a';
export const GOLD = '#ffcf5c';
export const RED = '#ff5d73';

export const SCORE = {
  find: 150,        // base points per difference found
  comboStep: 25,    // extra per combo level above the first
  wrong: 40,        // deducted for a wrong click (and one heart)
  hint: 60,         // deducted per hint
  clearBase: 300,   // scene-clear bonus before the time deduction
  clearPerSec: 2,   // clear bonus lost per second on the scene clock
};
export const HEARTS_PER_SCENE = 5;
export const HINTS_PER_SCENE = 3;
export const HINT_SECONDS = 2.8;

const d = (id, x, y, r) => ({ id, x, y, r });

export const SCENES = [
  {
    id: 'reef',
    name: 'Sunken Temple Reef',
    short: 'Reef',
    blurb: 'A drowned temple garden.',
    accent: '#2ee6c8',
    diffs: [
      d('turtle', 150, 150, 46),
      d('jellyfish', 500, 118, 42),
      d('fish-school', 382, 142, 42),
      d('idol-eyes', 304, 292, 48),
      d('seahorse', 92, 382, 40),
      d('coral-fan', 538, 332, 42),
      d('amphora', 392, 384, 40),
      d('chest', 474, 478, 46),
      d('starfish', 356, 508, 38),
    ],
  },
  {
    id: 'oasis',
    name: 'Oasis Bazaar',
    short: 'Oasis',
    blurb: 'Golden hour at the carpet stalls.',
    accent: '#ffcf5c',
    diffs: [
      d('sun', 112, 92, 46),
      d('dates', 526, 216, 40),
      d('tent-flag', 464, 172, 40),
      d('lantern', 252, 212, 40),
      d('carpet', 322, 302, 46),
      d('camel-saddle', 140, 394, 48),
      d('jar', 502, 432, 42),
      d('goat', 92, 502, 40),
      d('duck', 362, 482, 42),
    ],
  },
  {
    id: 'sky',
    name: 'Sky-Island Workshop',
    short: 'Sky Isles',
    blurb: 'Gears, kites and one tea-loving robot.',
    accent: '#b49aff',
    diffs: [
      d('rainbow', 304, 78, 46),
      d('airship', 168, 132, 48),
      d('vane', 556, 112, 38),
      d('sign', 332, 182, 40),
      d('windmill', 482, 214, 46),
      d('kite', 92, 302, 40),
      d('gear', 320, 332, 46),
      d('window', 432, 350, 40),
      d('waterfall', 122, 472, 42),
      d('robot', 224, 472, 44),
    ],
  },
  {
    id: 'glasshouse',
    name: 'Emerald Glasshouse',
    short: 'Glasshouse',
    blurb: 'Giant blooms under a glass dome.',
    accent: '#ff8fb3',
    diffs: [
      d('rose-window', 304, 72, 42),
      d('butterfly', 382, 122, 40),
      d('parrot', 142, 162, 44),
      d('giant-flower', 472, 222, 48),
      d('orchid', 182, 322, 42),
      d('hive', 540, 342, 40),
      d('pitcher', 92, 422, 42),
      d('fountain', 304, 380, 46),
      d('watering-can', 424, 502, 40),
      d('tortoise', 502, 502, 42),
    ],
  },
];

export const fmtTime = (sec) => {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
