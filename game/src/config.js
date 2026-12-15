// Twin Vistas — geometry, scenes, differences, scoring.
export const VIEW = { w: 1280, h: 720 };
export const PANEL = { w: 608, h: 566, y: 80, leftX: 16, rightX: 656 };
export const SCORE = {
  find: 150, comboStep: 25, wrong: -40, hint: -60,
  hearts: 5, hints: 3, clearBase: 300, clearPerSecond: 2,
};

// Difference coordinates are panel-local (608x566); the right panel is
// painted with the alteration. r is the click tolerance radius.
export const SCENES = [
  {
    id: 'reef', name: 'Sunken Temple Reef', accent: '#2ee6c8',
    blurb: 'A drowned temple garden.',
    diffs: [
      { id: 'turtle', x: 150, y: 150, r: 46 },
      { id: 'jellyfish', x: 500, y: 118, r: 42 },
      { id: 'fish-school', x: 382, y: 142, r: 42 },
      { id: 'idol-eyes', x: 304, y: 292, r: 48 },
      { id: 'seahorse', x: 92, y: 382, r: 40 },
      { id: 'coral-fan', x: 538, y: 332, r: 42 },
      { id: 'amphora', x: 392, y: 384, r: 40 },
      { id: 'chest', x: 474, y: 478, r: 46 },
      { id: 'starfish', x: 356, y: 508, r: 38 },
    ],
  },
  {
    id: 'oasis', name: 'Oasis Bazaar', accent: '#ffcf5c',
    blurb: 'Golden hour at the carpet stalls.',
    diffs: [
      { id: 'sun', x: 112, y: 92, r: 46 },
      { id: 'dates', x: 526, y: 216, r: 40 },
      { id: 'tent-flag', x: 464, y: 172, r: 40 },
      { id: 'lantern', x: 252, y: 212, r: 40 },
      { id: 'carpet', x: 322, y: 302, r: 46 },
      { id: 'camel-saddle', x: 140, y: 394, r: 48 },
      { id: 'jar', x: 502, y: 432, r: 42 },
      { id: 'goat', x: 92, y: 502, r: 40 },
      { id: 'duck', x: 362, y: 482, r: 42 },
    ],
  },
  {
    id: 'sky', name: 'Sky-Island Workshop', accent: '#b49aff',
    blurb: 'Gears, kites and one tea-loving robot.',
    diffs: [
      { id: 'rainbow', x: 304, y: 78, r: 46 },
      { id: 'airship', x: 168, y: 132, r: 48 },
      { id: 'vane', x: 556, y: 112, r: 38 },
      { id: 'sign', x: 332, y: 182, r: 40 },
      { id: 'windmill', x: 482, y: 214, r: 46 },
      { id: 'kite', x: 92, y: 302, r: 40 },
      { id: 'gear', x: 320, y: 332, r: 46 },
      { id: 'window', x: 432, y: 350, r: 40 },
      { id: 'waterfall', x: 122, y: 472, r: 42 },
      { id: 'robot', x: 224, y: 472, r: 44 },
    ],
  },
  {
    id: 'glasshouse', name: 'Emerald Glasshouse', accent: '#ff8fb3',
    blurb: 'Giant blooms under a glass dome.',
    diffs: [
      { id: 'rose-window', x: 304, y: 72, r: 42 },
      { id: 'butterfly', x: 382, y: 122, r: 40 },
      { id: 'parrot', x: 142, y: 162, r: 44 },
      { id: 'giant-flower', x: 472, y: 222, r: 48 },
      { id: 'orchid', x: 182, y: 322, r: 42 },
      { id: 'hive', x: 540, y: 342, r: 40 },
      { id: 'pitcher', x: 92, y: 422, r: 42 },
      { id: 'fountain', x: 304, y: 380, r: 46 },
      { id: 'watering-can', x: 424, y: 502, r: 40 },
      { id: 'tortoise', x: 502, y: 502, r: 42 },
    ],
  },
];
