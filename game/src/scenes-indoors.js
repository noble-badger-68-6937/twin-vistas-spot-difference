// Sky-Island Workshop and Emerald Glasshouse. `alt` paints the right-hand
// twin with its differences; the seeded RNG keeps everything else equal.
import {
  rng, TAU, grad, circle, ellipse, rr, poly, line, curve, glow, star,
  heart, sparkle, label, cloud, leaf, flower, bird, bunting, stringLights,
  gear, jar,
} from './art.js';

function island(c, x, y, w, grass = '#3ecf6e', rock = '#7a5c8f') {
  ellipse(c, x, y, w / 2, 17, grass);
  ellipse(c, x, y - 5, w / 2 - 8, 13, '#57d992');
  poly(c, [[x - w / 2 + 6, y + 6], [x + w / 2 - 6, y + 6], [x + w * 0.18, y + 74],
    [x, y + 96], [x - w * 0.22, y + 70]], rock);
  poly(c, [[x - w / 2 + 6, y + 6], [x - w * 0.1, y + 8], [x - w * 0.22, y + 70]],
    'rgba(255,255,255,.16)');
  for (let i = 0; i < 6; i++) {
    const gx = x - w / 2 + 18 + i * (w - 36) / 5;
    curve(c, gx, y - 8, gx - 3, y - 20, gx - 7, y - 26, '#1f9d63', 3.4);
    curve(c, gx, y - 8, gx + 4, y - 19, gx + 8, y - 24, '#27c46b', 3.4);
  }
}

export function drawSky(c, alt, t) {
  const R = rng(424242);
  c.fillStyle = grad(c, 0, 0, 0, 566, [
    [0, '#2b2a72'], [0.4, '#6a5acd'], [0.72, '#c86bfa'], [1, '#ffb3c8'],
  ]);
  c.fillRect(0, 0, 608, 566);
  for (let i = 0; i < 70; i++) {
    const x = R() * 608, y = R() * 330;
    circle(c, x, y, 1.4 + R() * 1.8, `rgba(255,255,255,${0.35 + R() * 0.6})`);
    if (i % 9 === 0) sparkle(c, x, y, 7, 'rgba(255,240,200,.85)');
  }
  circle(c, 64, 62, 25, '#fdf3e0');
  circle(c, 54, 54, 21, '#2b2a72');
  // Rainbow arc (difference: present -> gone).
  if (!alt) {
    const cols = ['#ff5d6c', '#ff9f43', '#ffd166', '#57d992', '#4da3ff', '#b49aff'];
    cols.forEach((col, i) => {
      c.beginPath(); c.arc(304, 196, 138 - i * 13, Math.PI * 1.08, Math.PI * 1.92);
      c.strokeStyle = col; c.lineWidth = 12; c.stroke();
    });
  }
  cloud(c, 96, 238, 0.85, 'rgba(255,230,245,.85)');
  cloud(c, 520, 300, 0.75, 'rgba(255,220,240,.8)');
  cloud(c, 304, 528, 1.5, 'rgba(255,215,238,.9)');
  cloud(c, 80, 540, 1.1, 'rgba(255,225,245,.85)');
  cloud(c, 548, 544, 1.15, 'rgba(255,225,245,.85)');
  bird(c, 428, 96, 0.9, '#2b2140'); bird(c, 466, 122, 0.7, '#2b2140');
  // Airship (difference: balloon stripes red -> teal).
  c.save(); c.translate(168, 132 + Math.sin(t * 1.2) * 5);
  const stripe = alt ? '#0ea5a4' : '#e63950';
  ellipse(c, 0, 0, 88, 42, '#fff1d6');
  c.save(); c.beginPath(); c.ellipse(0, 0, 88, 42, 0, 0, TAU); c.clip();
  for (let i = -3; i <= 3; i += 2) rr(c, i * 26 - 13, -44, 26, 88, 4, stripe);
  ellipse(c, -30, -18, 44, 15, 'rgba(255,255,255,.5)', -0.2);
  c.restore();
  poly(c, [[84, -8], [112, -26], [110, 8]], stripe);
  poly(c, [[84, 10], [110, 28], [80, 26]], stripe);
  for (const x of [-44, -14, 16, 44]) line(c, x, 34, x * 0.7, 58, '#5b4636', 3);
  rr(c, -52, 56, 104, 34, 9, '#8a5a33');
  rr(c, -52, 56, 104, 11, 5, '#a9713f');
  for (let i = 0; i < 3; i++) {
    circle(c, -30 + i * 30, 76, 10, '#bfe9ff');
    circle(c, -30 + i * 30, 76, 10, null);
    c.beginPath(); c.arc(-30 + i * 30, 76, 10, 0, TAU);
    c.strokeStyle = '#ffd166'; c.lineWidth = 3.4; c.stroke();
  }
  circle(c, 0, 73, 7, '#ffcf9e');
  poly(c, [[-8, 66], [8, 66], [4, 54], [-4, 54]], '#14b8a6');
  c.restore();
  // Main island with the workshop.
  island(c, 330, 452, 430);
  // Waterfall off the left cliff (difference: flowing -> dry rock).
  if (!alt) {
    c.fillStyle = grad(c, 0, 452, 0, 566, [[0, 'rgba(140,230,255,.95)'], [1, 'rgba(140,230,255,.15)']]);
    rr(c, 104, 446, 36, 120, 14, c.fillStyle);
    for (let i = 0; i < 4; i++) {
      curve(c, 112 + i * 8, 452, 110 + i * 8, 505, 114 + i * 8, 552,
        'rgba(255,255,255,.75)', 3.4);
    }
    ellipse(c, 122, 452, 26, 9, '#bfe9ff');
  } else {
    poly(c, [[100, 446], [144, 446], [132, 530], [112, 530]], '#6b4f80');
    for (let i = 0; i < 4; i++) line(c, 108 + i * 9, 456, 112 + i * 7, 516, 'rgba(0,0,0,.25)', 3.4);
  }
  // Workshop house.
  rr(c, 356, 330, 158, 118, 8, '#fff1d6');
  for (let i = 0; i < 4; i++) line(c, 356, 356 + i * 26, 514, 356 + i * 26, 'rgba(190,140,90,.4)', 3);
  poly(c, [[340, 338], [435, 262], [530, 338]], '#7c4dbd');
  poly(c, [[356, 338], [435, 278], [514, 338]], '#9b5de5');
  for (let i = 0; i < 7; i++) circle(c, 368 + i * 22.5, 334, 6, '#ffd166');
  rr(c, 414, 384, 44, 64, 16, '#8a5a33');
  circle(c, 448, 418, 4.6, '#ffd166');
  // Round window (difference: lit gold -> dark).
  circle(c, 432, 402 - 52, 24, '#5b4636');
  circle(c, 432, 350, 19, alt ? '#2b3350' : '#ffd166');
  if (!alt) glow(c, 432, 350, 44, 'rgba(255,209,102,.5)');
  line(c, 413, 350, 451, 350, '#5b4636', 4);
  line(c, 432, 331, 432, 369, '#5b4636', 4);
  // Side window with flower box.
  rr(c, 376, 366, 34, 40, 6, '#bfe9ff');
  line(c, 393, 366, 393, 406, '#5b4636', 3.4);
  rr(c, 372, 406, 42, 13, 5, '#c62f4d');
  for (let i = 0; i < 4; i++) flower(c, 380 + i * 10, 404, 6.5, '#ff7ac3', '#ffd166', 5);
  // Chimney with smoke rings and weather vane (difference: arrow flips).
  rr(c, 486, 252, 30, 52, 4, '#b56576');
  rr(c, 480, 244, 42, 13, 4, '#8f4a5e');
  for (let i = 0; i < 3; i++) {
    const u = ((t * 0.35 + i / 3) % 1);
    circle(c, 501 + u * 26, 238 - u * 52, 7 + u * 11, `rgba(255,255,255,${0.75 - u * 0.55})`);
  }
  line(c, 556, 150, 556, 96, '#3d2c5e', 4.5);
  circle(c, 556, 124, 7, '#ffd166');
  const dir = alt ? -1 : 1;
  line(c, 556 - 30 * dir, 112, 556 + 30 * dir, 112, '#ffd166', 5);
  poly(c, [[556 + 30 * dir, 112], [556 + 16 * dir, 102], [556 + 16 * dir, 122]], '#ffd166');
  poly(c, [[556 - 30 * dir, 112], [556 - 30 * dir, 98], [556 - 16 * dir, 112],
    [556 - 30 * dir, 126]], '#ff7ac3');
  star(c, 556, 88, 11, '#ffd166');
  // Windmill tower (difference: four sails -> three).
  poly(c, [[452, 448], [468, 300], [500, 300], [516, 448]], '#f2e3c8');
  poly(c, [[460, 302], [484, 268], [508, 302]], '#c62f4d');
  rr(c, 472, 398, 26, 50, 11, '#8a5a33');
  circle(c, 484, 352, 13, '#bfe9ff');
  c.save(); c.translate(482, 214); c.rotate(t * 0.45);
  const sails = alt ? 3 : 4;
  for (let i = 0; i < sails; i++) {
    c.save(); c.rotate((i / sails) * TAU);
    poly(c, [[0, 0], [13, -16], [13, -62], [-4, -62]], '#fff7e6');
    poly(c, [[0, 0], [13, -16], [13, -62], [4, -62]], '#ff8fb3');
    c.restore();
  }
  circle(c, 0, 0, 11, '#8a5a33'); circle(c, 0, 0, 5, '#ffd166');
  c.restore();
  line(c, 482, 214, 484, 268, '#8a5a33', 6);
  // Big gear on a stand (difference: gold -> silver).
  line(c, 320, 448, 320, 380, '#5b4636', 10);
  poly(c, [[288, 448], [352, 448], [336, 424], [304, 424]], '#5b4636');
  gear(c, 320, 332, 44, alt ? '#c7d2e0' : '#f5b942', '#4a3a6e', 9, t * 0.3);
  gear(c, 252, 392, 26, '#ff8fb3', '#4a3a6e', 8, -t * 0.45);
  gear(c, 388, 428, 20, '#2ee6c8', '#4a3a6e', 8, t * 0.6);
  // Signpost (difference: GEARS -> CLOCKS).
  line(c, 332, 268, 332, 210, '#6b4423', 8);
  rr(c, 272, 160, 120, 42, 9, '#8a5a33');
  rr(c, 278, 166, 108, 30, 7, '#a9713f');
  label(c, alt ? 'CLOCKS' : 'GEARS', 332, 182, 23, '#fff1d6');
  poly(c, [[392, 168], [412, 181], [392, 194]], '#8a5a33');
  // Kite (difference: present -> gone) on its own islet.
  island(c, 92, 402, 150, '#57d992', '#6b4f80');
  if (!alt) {
    const kx = 92 + Math.sin(t * 1.7) * 7, ky = 302 + Math.cos(t * 2.1) * 6;
    curve(c, 92, 396, 70, 352, kx, ky + 44, 'rgba(255,255,255,.8)', 2.6);
    poly(c, [[kx, ky - 48], [kx + 36, ky], [kx, ky + 48], [kx - 36, ky]], '#ff5d6c');
    poly(c, [[kx, ky - 48], [kx + 36, ky], [kx, ky]], '#ffd166');
    poly(c, [[kx, ky], [kx, ky + 48], [kx - 36, ky]], '#14b8a6');
    star(c, kx, ky - 8, 10, '#fff1d6');
    for (let i = 0; i < 4; i++) {
      const ty = ky + 56 + i * 17;
      poly(c, [[kx - 10, ty], [kx + 10, ty], [kx, ty + 13]],
        ['#ffd166', '#ff7ac3', '#2ee6c8', '#b49aff'][i]);
    }
  }
  // Robot with a teacup (difference: chest heart -> star).
  c.save(); c.translate(224, 472);
  ellipse(c, 0, 42, 42, 8, 'rgba(40,25,70,.35)');
  rr(c, -17, 18, 13, 24, 5, '#8fa5b8'); rr(c, 5, 18, 13, 24, 5, '#8fa5b8');
  ellipse(c, -11, 44, 12, 5, '#5c7186'); ellipse(c, 12, 44, 12, 5, '#5c7186');
  rr(c, -32, -34, 64, 58, 15, '#d7e3ee');
  rr(c, -32, -34, 64, 15, 7, '#14b8a6');
  if (alt) star(c, 0, -2, 15, '#ffd166'); else heart(c, 0, -4, 13, '#ff5d6c');
  circle(c, -20, 14, 5, '#ffd166'); circle(c, 20, 14, 5, '#ff7ac3');
  curve(c, -32, -18, -52, -6, -50, 12, '#8fa5b8', 11);
  curve(c, 32, -18, 52, -26, 56, -42, '#8fa5b8', 11);
  circle(c, -50, 15, 8, '#d7e3ee'); circle(c, 57, -45, 8, '#d7e3ee');
  rr(c, 42, -62, 30, 17, 6, '#fff1d6');
  ellipse(c, 57, -62, 15, 4.5, '#c98d4e');
  curve(c, 52, -70, 48, -80, 54, -88, 'rgba(255,255,255,.85)', 3.4);
  rr(c, -27, -82, 54, 46, 14, '#eaf2f8');
  rr(c, -27, -82, 54, 13, 6, '#ff8fb3');
  circle(c, -12, -56, 6.5, '#22304a'); circle(c, 12, -56, 6.5, '#22304a');
  circle(c, -10, -58, 2.2, '#fff'); circle(c, 14, -58, 2.2, '#fff');
  curve(c, -8, -44, 0, -39, 8, -44, '#22304a', 3.4);
  ellipse(c, -19, -46, 6, 3.6, 'rgba(255,140,170,.7)');
  ellipse(c, 19, -46, 6, 3.6, 'rgba(255,140,170,.7)');
  line(c, 0, -82, 0, -100, '#8fa5b8', 4.5);
  glow(c, 0, -106, 18, 'rgba(255,209,102,.55)');
  circle(c, 0, -106, 7.5, '#ffd166');
  rr(c, -36, -66, 9, 20, 4, '#14b8a6'); rr(c, 27, -66, 9, 20, 4, '#14b8a6');
  c.restore();
  // Crates, barrels, tools and flowers on the main island.
  rr(c, 150, 414, 44, 36, 5, '#a9713f');
  line(c, 150, 414, 194, 450, 'rgba(90,55,25,.6)', 4);
  line(c, 194, 414, 150, 450, 'rgba(90,55,25,.6)', 4);
  jar(c, 528, 424, 40, 56, '#14b8a6', '#ffd166');
  for (let i = 0; i < 12; i++) {
    const x = 140 + R() * 400, y = 440 + R() * 16;
    flower(c, x, y, 6.5, ['#ff7ac3', '#ffd166', '#fff1d6', '#b49aff'][i % 4], '#ff9f43', 5);
  }
  stringLights(c, 196, 300, 356, 338, 42, ['#ffd166', '#ff7ac3', '#2ee6c8'], t, 9);
  bunting(c, 92, 402 - 6, 196, 300, 34, ['#ff5d6c', '#ffd166', '#14b8a6'], 7);
}

export function drawGlasshouse(c, alt, t) {
  const R = rng(1357911);
  c.fillStyle = grad(c, 0, 0, 0, 566, [
    [0, '#bfe9ff'], [0.45, '#d8f6e3'], [1, '#8fd8a8'],
  ]);
  c.fillRect(0, 0, 608, 566);
  cloud(c, 110, 70, 0.8, 'rgba(255,255,255,.9)');
  cloud(c, 500, 56, 0.7, 'rgba(255,255,255,.9)');
  bird(c, 420, 96, 0.85, '#2e6b4f');
  // Glass dome: ribs, panes and the rose window (difference: pink -> blue).
  c.beginPath(); c.arc(304, 470, 292, Math.PI, 0); c.closePath();
  c.fillStyle = 'rgba(190,240,255,.34)'; c.fill();
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    curve(c, 304, 178, 304 + Math.cos(a) * 190, 470 + Math.sin(a) * 190,
      304 + Math.cos(a) * 292, 470 + Math.sin(a) * 292,
      'rgba(46,107,79,.55)', 4);
  }
  for (const r of [110, 180, 245, 292]) {
    c.beginPath(); c.arc(304, 470, r, Math.PI, 0);
    c.strokeStyle = 'rgba(46,107,79,.45)'; c.lineWidth = 3.6; c.stroke();
  }
  const rose = alt ? '#4da3ff' : '#ff5d9e';
  glow(c, 304, 72, 62, rose + '44');
  circle(c, 304, 72, 37, '#2e6b4f');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    ellipse(c, 304 + Math.cos(a) * 20, 72 + Math.sin(a) * 20, 13, 9,
      i % 2 ? rose : '#ffd166', a);
  }
  circle(c, 304, 72, 12, rose);
  star(c, 304, 72, 8, '#fff7e6');
  // Back foliage wall.
  for (let i = 0; i < 46; i++) {
    const x = R() * 608, y = 150 + R() * 300;
    leaf(c, x, y, 34 + R() * 40, R() * TAU,
      ['#1f9d63', '#27c46b', '#57d992', '#178a52'][i % 4]);
  }
  for (let i = 0; i < 18; i++) {
    flower(c, R() * 608, 190 + R() * 250, 8 + R() * 7,
      ['#ff8fb3', '#ffd166', '#c8b6ff', '#fff1d6'][i % 4], '#ff9f43', 6);
  }
  // Ground and stone path.
  c.fillStyle = grad(c, 0, 448, 0, 566, [[0, '#57d992'], [1, '#2fbf71']]);
  c.fillRect(0, 448, 608, 118);
  poly(c, [[258, 566], [286, 470], [322, 470], [356, 566]], '#e8dcc0');
  for (let i = 0; i < 4; i++) {
    ellipse(c, 304 + (i % 2 ? 9 : -9), 492 + i * 22, 24 - i * 2, 8, '#d8c8a4');
  }
  for (let i = 0; i < 22; i++) {
    const x = R() * 608, y = 466 + R() * 92;
    curve(c, x, y, x - 3, y - 13, x - 7, y - 19, '#178a52', 3.2);
    curve(c, x, y, x + 4, y - 12, x + 8, y - 17, '#1f9d63', 3.2);
    if (i % 3 === 0) flower(c, x + 13, y - 5, 6, '#ff8fb3', '#ffd166', 5);
  }
  // Parrot on a branch (difference: scarlet -> blue).
  curve(c, 40, 214, 120, 196, 196, 210, '#6b4423', 11);
  for (let i = 0; i < 6; i++) leaf(c, 60 + i * 24, 202 - (i % 3) * 8, 34, -0.7 + i * 0.22, '#27c46b');
  c.save(); c.translate(142, 162 + Math.sin(t * 2) * 2);
  const body = alt ? '#2f7fe0' : '#e63950';
  const wing = alt ? '#ffd166' : '#2f7fe0';
  poly(c, [[-8, 26], [-26, 78], [-4, 84], [6, 34]], wing);
  ellipse(c, 0, 0, 27, 38, body, 0.18);
  ellipse(c, 7, 8, 17, 27, alt ? '#bfe9ff' : '#ffd166', 0.18);
  ellipse(c, -13, -2, 15, 29, wing, 0.35);
  circle(c, 14, -40, 19, body);
  ellipse(c, 20, -42, 11, 12, '#fff7e6');
  poly(c, [[30, -46], [50, -38], [31, -30]], '#f2e3c8');
  poly(c, [[31, -31], [42, -29], [31, -22]], '#d8c8a4');
  circle(c, 20, -44, 4, '#22304a');
  for (let i = 0; i < 3; i++) curve(c, 6, -56, -2 - i * 5, -72, -12 - i * 7, -76,
    wing, 5);
  line(c, -4, 36, -4, 48, '#8a5a33', 4.5);
  line(c, 12, 36, 12, 48, '#8a5a33', 4.5);
  c.restore();
  // Giant bloom (difference: gold centre -> violet).
  curve(c, 472, 448, 458, 350, 472, 272, '#178a52', 13);
  leaf(c, 466, 386, 58, 2.7, '#27c46b');
  leaf(c, 474, 340, 50, 0.5, '#1f9d63');
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU + 0.2;
    ellipse(c, 472 + Math.cos(a) * 40, 222 + Math.sin(a) * 40, 34, 21,
      i % 2 ? '#ff5d9e' : '#ff8fb3', a);
  }
  circle(c, 472, 222, 30, alt ? '#7c3aed' : '#ffd166');
  for (let i = 0; i < 12; i++) {
    const a = R() * TAU, r = R() * 20;
    circle(c, 472 + Math.cos(a) * r, 222 + Math.sin(a) * r, 3.6,
      alt ? '#c8b6ff' : '#c98d2e');
  }
  // Butterfly (difference: orange -> teal).
  const bx = 382 + Math.sin(t * 1.9) * 12, by = 122 + Math.cos(t * 2.6) * 8;
  const flap = 0.55 + Math.abs(Math.sin(t * 9)) * 0.45;
  c.save(); c.translate(bx, by);
  const bCol = alt ? '#14d8c4' : '#ff9f43';
  ellipse(c, -20 * flap, -12, 22 * flap, 15, bCol, -0.55);
  ellipse(c, 20 * flap, -12, 22 * flap, 15, bCol, 0.55);
  ellipse(c, -16 * flap, 12, 17 * flap, 12, alt ? '#0b8f83' : '#e75480', 0.5);
  ellipse(c, 16 * flap, 12, 17 * flap, 12, alt ? '#0b8f83' : '#e75480', -0.5);
  circle(c, -20 * flap, -13, 5, '#fff7e6'); circle(c, 20 * flap, -13, 5, '#fff7e6');
  ellipse(c, 0, 0, 5.5, 19, '#40260a');
  curve(c, 0, -16, -12, -30, -20, -32, '#40260a', 2.6);
  curve(c, 0, -16, 12, -30, 20, -32, '#40260a', 2.6);
  c.restore();
  const bx2 = 238 + Math.sin(t * 1.5 + 2) * 10;
  ellipse(c, bx2 - 12, 262, 14, 10, '#c8b6ff', -0.5);
  ellipse(c, bx2 + 12, 262, 14, 10, '#c8b6ff', 0.5);
  ellipse(c, bx2, 266, 4, 13, '#40260a');
  // Orchid spray (difference: pink blooms -> white).
  curve(c, 182, 448, 168, 386, 182, 338, '#178a52', 8);
  leaf(c, 178, 428, 52, 2.9, '#27c46b');
  leaf(c, 184, 402, 46, 0.35, '#1f9d63');
  const orchid = alt ? '#fff7e6' : '#ff7ac3';
  for (const [x, y, r] of [[182, 322, 21], [150, 344, 17], [214, 344, 17],
    [166, 296, 15], [200, 298, 15]]) {
    flower(c, x, y, r, orchid, alt ? '#ff8fb3' : '#7c3aed', 5);
  }
  // Beehive in the right foliage (difference: present -> gone).
  if (!alt) {
    line(c, 540, 282, 540, 306, '#6b4423', 5);
    for (let i = 0; i < 5; i++) {
      rr(c, 540 - 17 - Math.sin(i / 4 * Math.PI) * 15, 304 + i * 15,
        34 + Math.sin(i / 4 * Math.PI) * 30, 17, 8, i % 2 ? '#e8a83e' : '#f5b942');
    }
    ellipse(c, 540, 356, 10, 8, '#8a5a1e');
    for (let i = 0; i < 3; i++) {
      const x = 506 + i * 32 + Math.sin(t * 5 + i * 2) * 6;
      const y = 322 + Math.cos(t * 6 + i) * 9;
      ellipse(c, x, y, 8, 6, '#ffd166');
      line(c, x - 2, y - 5, x - 2, y + 5, '#40260a', 3);
      ellipse(c, x, y - 8, 7, 4, 'rgba(255,255,255,.85)', -0.4);
    }
  }
  // Pitcher plants (difference: present -> gone).
  if (!alt) {
    for (const [x, s] of [[92, 1], [56, 0.72], [128, 0.8]]) {
      curve(c, x, 472, x - 6 * s, 446, x, 428 * s + 472 * (1 - s), '#178a52', 6 * s);
      c.save(); c.translate(x, 422); c.scale(s, s);
      c.beginPath();
      c.moveTo(-17, -22); c.bezierCurveTo(-20, 12, -12, 34, 0, 38);
      c.bezierCurveTo(12, 34, 20, 12, 17, -22); c.closePath();
      c.fillStyle = '#c62f6d'; c.fill();
      ellipse(c, 0, -22, 19, 7, '#8f1f4d');
      poly(c, [[-17, -26], [4, -48], [19, -27]], '#57d992');
      for (let i = 0; i < 6; i++) circle(c, -10 + R() * 20, -8 + R() * 34, 3.4, '#ffd9e8');
      c.restore();
    }
  }
  // Fountain with frog statue (difference: frog present -> gone).
  ellipse(c, 304, 472, 92, 24, '#93a7ba');
  ellipse(c, 304, 464, 92, 24, '#b8c9d8');
  ellipse(c, 304, 462, 78, 18, '#35c4dd');
  for (let i = 0; i < 5; i++) {
    curve(c, 252 + i * 26, 462, 264 + i * 26, 456, 278 + i * 26, 462,
      'rgba(255,255,255,.6)', 3);
  }
  rr(c, 292, 398, 24, 62, 7, '#93a7ba');
  ellipse(c, 304, 400, 44, 13, '#b8c9d8');
  ellipse(c, 304, 396, 36, 10, '#35c4dd');
  for (const dx of [-52, -30, 30, 52]) {
    curve(c, 304, 388, 304 + dx * 0.7, 404, 304 + dx, 452,
      'rgba(140,230,255,.85)', 4.5);
  }
  curve(c, 304, 372, 288, 388, 282, 398, 'rgba(140,230,255,.9)', 4);
  curve(c, 304, 372, 320, 388, 326, 398, 'rgba(140,230,255,.9)', 4);
  if (!alt) {
    c.save(); c.translate(304, 372);
    ellipse(c, 0, 6, 19, 14, '#2fbf71');
    circle(c, -10, -8, 7.5, '#2fbf71'); circle(c, 10, -8, 7.5, '#2fbf71');
    circle(c, -10, -9, 3.4, '#123524'); circle(c, 10, -9, 3.4, '#123524');
    curve(c, -8, 4, 0, 9, 8, 4, '#178a52', 3);
    ellipse(c, 0, 10, 11, 7, '#d8f6e3');
    poly(c, [[-14, -16], [0, -30], [14, -16]], '#ffd166');
    circle(c, 0, -31, 4.5, '#ff5d9e');
    c.restore();
  } else {
    circle(c, 304, 384, 9, '#93a7ba');
  }
  // Watering can (difference: teal -> red).
  c.save(); c.translate(424, 502);
  const can = alt ? '#e63950' : '#0ea5a4';
  rr(c, -26, -20, 52, 42, 9, can);
  rr(c, -26, -20, 52, 11, 5, 'rgba(255,255,255,.35)');
  curve(c, 24, -12, 48, -26, 58, -38, can, 11);
  ellipse(c, 61, -40, 11, 7, can, -0.7);
  curve(c, -26, -8, -46, 2, -26, 16, can, 8);
  curve(c, -16, -20, 0, -40, 18, -20, can, 7);
  flower(c, 0, 2, 11, '#fff7e6', '#ffd166', 6);
  for (let i = 0; i < 4; i++) {
    circle(c, 66 + i * 5, -26 + i * 9 + Math.sin(t * 4 + i) * 2, 3, '#7fd8f7');
  }
  c.restore();
  // Tortoise (difference: patterned shell -> plain).
  c.save(); c.translate(502, 502);
  ellipse(c, 0, 26, 46, 8, 'rgba(20,80,50,.3)');
  for (const x of [-28, 24]) ellipse(c, x, 20, 11, 8, '#7fae6e');
  c.beginPath(); c.arc(0, 18, 42, Math.PI, 0); c.closePath();
  c.fillStyle = alt ? '#5b8c5a' : '#3e7d4e'; c.fill();
  if (!alt) {
    for (const [x, y, r] of [[-22, -2, 12], [2, -12, 14], [24, -2, 11], [-6, 8, 10]]) {
      poly(c, Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * TAU;
        return [x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8];
      }), '#ffd166');
    }
  }
  circle(c, 48, 8, 13, '#7fae6e');
  circle(c, 52, 4, 3.2, '#123524');
  curve(c, 50, 13, 56, 16, 61, 12, '#2e5b34', 2.6);
  flower(c, -30, -22, 9, '#ff8fb3', '#ffd166', 6);
  c.restore();
  // Potted plants and a bench.
  for (const [x, col] of [[196, '#e75480'], [392, '#14b8a6']]) {
    poly(c, [[x - 20, 500], [x + 20, 500], [x + 14, 534], [x - 14, 534]], '#c96f3b');
    rr(c, x - 23, 490, 46, 13, 5, '#a9552a');
    for (let i = 0; i < 5; i++) leaf(c, x, 492, 36, -2.4 + i * 0.42, '#27c46b');
    flower(c, x, 466, 12, col, '#ffd166', 6);
  }
  stringLights(c, 70, 300, 238, 262, 36, ['#ffd166', '#ff8fb3', '#2ee6c8'], t, 9);
  bunting(c, 380, 268, 548, 306, 34, ['#ff8fb3', '#ffd166', '#57d992'], 8);
}
