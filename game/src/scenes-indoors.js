// Twin Vistas — Sky-Island Workshop and Emerald Glasshouse. Same
// contract as the outdoor scenes: panel-space context, `alt` for the
// twin, animation clock t, seeded RNG reset per panel, and the alt
// branch never consumes randomness differently.

import {
  TAU, rng, grad, rr, circ, ell, poly, line, curve, glow, star, heart,
  sparkle, label, cloud, leaf, flower, bird, bunting, stringLights,
  gear, face,
} from './art.js';

/* ---------------- Sky-Island Workshop ---------------- */

function island(c, x, y, w, depth, grass = '#3fbf72', rock = '#7a5c8f') {
  // y = grass top centre; a floating wedge of rock below.
  poly(c, [[x - w / 2, y], [x + w / 2, y], [x + w * 0.3, y + depth * 0.55],
    [x + w * 0.06, y + depth], [x - w * 0.22, y + depth * 0.72],
    [x - w * 0.42, y + depth * 0.4]], rock);
  poly(c, [[x - w / 2, y], [x - w * 0.42, y + depth * 0.4],
    [x - w * 0.22, y + depth * 0.72], [x - w * 0.3, y + 8]], 'rgba(255,255,255,0.14)');
  poly(c, [[x + w / 2, y], [x + w * 0.3, y + depth * 0.55],
    [x + w * 0.14, y + depth * 0.6], [x + w * 0.34, y + 6]], 'rgba(30,16,60,0.28)');
  ell(c, x, y, w / 2, 17, grass);
  ell(c, x, y - 4, w / 2 - 8, 13, '#55d488');
  for (let i = 0; i < Math.floor(w / 26); i++) {       // grass tufts
    const gx = x - w / 2 + 14 + i * 26;
    curve(c, gx, y - 6, gx - 3, y - 18, gx - 7, y - 24, '#2e9e63', 3);
    curve(c, gx + 5, y - 6, gx + 7, y - 17, gx + 12, y - 22, '#37b48a', 3);
  }
  for (const [rx, ry, rs] of [[-0.28, 0.34, 13], [0.18, 0.5, 10], [-0.05, 0.68, 8]]) {
    ell(c, x + rx * w, y + ry * depth, rs, rs * 0.62, 'rgba(255,255,255,0.20)');
  }
}

function robot(c, x, y, alt, t) {
  c.save(); c.translate(x, y);
  ell(c, 0, 62, 46, 9, 'rgba(40,20,80,0.35)');
  // legs + feet
  rr(c, -26, 34, 16, 24, 6); c.fillStyle = '#8d9bb5'; c.fill();
  rr(c, 10, 34, 16, 24, 6); c.fillStyle = '#8d9bb5'; c.fill();
  ell(c, -18, 60, 16, 7, '#5d6b8a');
  ell(c, 18, 60, 16, 7, '#5d6b8a');
  // arms: left waving, right holding the teacup
  curve(c, -38, -14, -58, -30, -62, -52 + Math.sin(t * 2.6) * 4, '#8d9bb5', 13);
  circ(c, -62, -54 + Math.sin(t * 2.6) * 4, 10, '#c7d2e8');
  curve(c, 38, -12, 56, 2, 62, 16, '#8d9bb5', 13);
  circ(c, 63, 18, 10, '#c7d2e8');
  // teacup + saucer + steam
  ell(c, 70, 22, 17, 5, '#fdf3e0');
  c.beginPath();
  c.moveTo(56, 6); c.lineTo(84, 6);
  c.quadraticCurveTo(82, 22, 70, 22);
  c.quadraticCurveTo(58, 22, 56, 6);
  c.closePath(); c.fillStyle = '#ff8fb3'; c.fill();
  ell(c, 70, 6, 14, 4, '#b5651d');
  curve(c, 84, 8, 94, 12, 84, 18, '#ff8fb3', 4);
  for (let i = 0; i < 2; i++) {
    const sx = 64 + i * 11;
    curve(c, sx, -2, sx - 5, -12, sx + 3, -22 - Math.sin(t * 3 + i * 2) * 3,
      'rgba(255,255,255,0.75)', 3);
  }
  // body
  rr(c, -42, -34, 84, 74, 20); c.fillStyle = '#c7d2e8'; c.fill();
  rr(c, -42, -34, 84, 74, 20);
  c.strokeStyle = '#8d9bb5'; c.lineWidth = 4; c.stroke();
  rr(c, -30, -22, 60, 50, 14); c.fillStyle = '#3a4a6b'; c.fill();
  // chest emblem — the difference
  glow(c, 0, 3, 30, alt ? '#ffcf5c' : '#ff5d8f', 0.55);
  if (alt) star(c, 0, 3, 17, '#ffcf5c');
  else heart(c, 0, 1, 15, '#ff5d8f');
  for (const bx of [-22, 22]) circ(c, bx, 22, 4.4, '#2ee6c8');
  // head
  rr(c, -36, -92, 72, 58, 18); c.fillStyle = '#dbe5f5'; c.fill();
  rr(c, -36, -92, 72, 58, 18);
  c.strokeStyle = '#8d9bb5'; c.lineWidth = 4; c.stroke();
  rr(c, -27, -83, 54, 40, 13); c.fillStyle = '#26355a'; c.fill();
  glow(c, -12, -66, 13, '#2ee6c8', 0.7);
  glow(c, 12, -66, 13, '#2ee6c8', 0.7);
  ell(c, -12, -66, 6, 8.5, '#2ee6c8');
  ell(c, 12, -66, 6, 8.5, '#2ee6c8');
  circ(c, -13.5, -69, 2, '#ffffff');
  circ(c, 10.5, -69, 2, '#ffffff');
  c.beginPath(); c.arc(0, -56, 9, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = '#2ee6c8'; c.lineWidth = 3.4; c.lineCap = 'round'; c.stroke();
  ell(c, -20, -54, 5.4, 3.6, 'rgba(255,143,179,0.8)');
  ell(c, 20, -54, 5.4, 3.6, 'rgba(255,143,179,0.8)');
  // ears + antenna
  rr(c, -46, -74, 11, 22, 5); c.fillStyle = '#ffcf5c'; c.fill();
  rr(c, 35, -74, 11, 22, 5); c.fillStyle = '#ffcf5c'; c.fill();
  line(c, 0, -92, 0, -112, '#8d9bb5', 5);
  glow(c, 0, -118, 17, '#ff5d8f', 0.65);
  circ(c, 0, -118, 7.5, '#ff5d8f');
  circ(c, -2.4, -120.6, 2.4, '#ffd1e8');
  c.restore();
}

export function drawSky(c, alt, t) {
  const R = rng(3307);
  c.fillStyle = grad(c, 0, 0, 0, 566,
    [[0, '#2c1e5e'], [0.42, '#5b3a8e'], [0.75, '#9b5fa8'], [1, '#e88bb0']]);
  c.fillRect(0, 0, 608, 566);
  for (let i = 0; i < 90; i++) {
    const x = R() * 608, y = R() * 400;
    sparkle(c, x, y, 1.8 + R() * 3.4, '#fff4ff', 0.9 - y / 620);
  }
  // crescent moon
  c.save(); c.translate(66, 62);
  glow(c, 0, 0, 56, '#ffe9a8', 0.5);
  circ(c, 0, 0, 27, '#ffe9a8');
  circ(c, 13, -8, 23, '#33236b');
  star(c, 34, 18, 7, '#fff4ff');
  c.restore();
  bird(c, 500, 60, 0.9, 'rgba(30,18,70,0.85)');
  bird(c, 540, 84, 0.7, 'rgba(30,18,70,0.85)');

  // rainbow arc — present or gone
  if (!alt) {
    const bands = ['#ff5d73', '#ff9f2e', '#ffd23e', '#3fbf72', '#2ea8c9', '#7b4ba8'];
    bands.forEach((col, i) => {
      c.beginPath();
      c.arc(304, 196, 158 - i * 13, Math.PI * 1.06, Math.PI * 1.94);
      c.strokeStyle = col; c.lineWidth = 12; c.globalAlpha = 0.88; c.stroke();
      c.globalAlpha = 1;
    });
  }
  cloud(c, 150, 168, 0.95, 'rgba(255,220,240,0.92)');
  cloud(c, 462, 168, 0.95, 'rgba(255,220,240,0.92)');
  cloud(c, 304, 120, 0.62, 'rgba(255,200,235,0.55)');

  // striped airship — balloon colour is the difference
  c.save(); c.translate(168, 132 + Math.sin(t * 0.9) * 5);
  c.rotate(Math.sin(t * 0.7) * 0.03);
  ell(c, 0, 0, 74, 38, '#fdf3e0');
  c.save();
  c.beginPath(); c.ellipse(0, 0, 74, 38, 0, 0, TAU); c.clip();
  for (let i = 0; i < 7; i++) {
    if (i % 2) continue;
    c.fillStyle = alt ? '#12948f' : '#d63b4f';
    c.fillRect(-74 + i * 22, -40, 22, 80);
  }
  ell(c, -18, -18, 40, 15, 'rgba(255,255,255,0.45)', -0.25);
  c.restore();
  poly(c, [[66, -8], [92, -26], [92, 10], [66, 8]], alt ? '#0e7370' : '#b02a3e');
  line(c, -34, 30, -26, 52, '#5d4a7a', 3.4);
  line(c, 34, 30, 26, 52, '#5d4a7a', 3.4);
  rr(c, -38, 50, 76, 26, 9); c.fillStyle = '#8a5a33'; c.fill();
  rr(c, -38, 50, 76, 9, 4); c.fillStyle = '#a06a35'; c.fill();
  for (let i = 0; i < 3; i++) {
    circ(c, -20 + i * 20, 65, 6.5, '#ffd964');
    circ(c, -20 + i * 20, 65, 6.5);
    c.strokeStyle = '#7a4a26'; c.lineWidth = 2.4; c.stroke();
  }
  face(c, 0, -2, 0.9);
  c.restore();

  // background islets + cloud sea
  island(c, 64, 252, 92, 62, '#37a866', '#6b4d85');
  island(c, 552, 300, 104, 74, '#37a866', '#6b4d85');
  cloud(c, 90, 540, 1.5, 'rgba(255,214,238,0.95)');
  cloud(c, 320, 556, 1.7, 'rgba(255,224,244,0.95)');
  cloud(c, 540, 538, 1.45, 'rgba(255,214,238,0.95)');

  // left islet: kite above, waterfall off its cliff
  island(c, 122, 396, 216, 168);
  if (!alt) {                                          // waterfall flowing
    const flow = grad(c, 0, 400, 0, 540,
      [[0, 'rgba(140,230,255,0.95)'], [1, 'rgba(70,170,235,0.75)']]);
    c.beginPath();
    c.moveTo(100, 402);
    c.bezierCurveTo(96, 460, 104, 500, 98, 538);
    c.lineTo(146, 538);
    c.bezierCurveTo(140, 496, 148, 456, 144, 402);
    c.closePath(); c.fillStyle = flow; c.fill();
    for (let i = 0; i < 5; i++) {
      const fx = 108 + i * 8;
      const off = (t * 90 + i * 37) % 120;
      line(c, fx, 412 + off, fx - 2, 436 + off, 'rgba(255,255,255,0.8)', 3);
    }
    ell(c, 122, 542, 40, 11, 'rgba(220,245,255,0.9)');
    for (let i = 0; i < 7; i++) {
      circ(c, 92 + i * 10, 532 - Math.abs(Math.sin(t * 3 + i)) * 9, 4.6,
        'rgba(255,255,255,0.9)');
    }
    ell(c, 122, 400, 34, 9, '#4dc9e8');
  } else {                                             // dry rock streaks
    for (let i = 0; i < 5; i++) {
      curve(c, 104 + i * 9, 406, 100 + i * 9, 470, 106 + i * 9, 532,
        'rgba(50,32,84,0.55)', 5);
    }
    ell(c, 122, 400, 30, 8, '#8d7aa8');
    for (const [rx, ry] of [[104, 452], [132, 496], [116, 528]]) {
      ell(c, rx, ry, 11, 7, 'rgba(255,255,255,0.22)');
    }
  }
  if (!alt) {                                          // diamond kite
    const kx = 92 + Math.sin(t * 1.1) * 7, ky = 302 + Math.cos(t * 1.4) * 6;
    curve(c, 122, 392, 92, 356, kx, ky + 44, 'rgba(255,255,255,0.8)', 2);
    for (let i = 0; i < 4; i++) {                      // tail bows
      const k = (i + 1) / 5;
      const bx = 122 + (kx - 122) * k + Math.sin(t * 2 + i) * 5;
      const by = 392 + (ky + 44 - 392) * k;
      poly(c, [[bx, by - 6], [bx + 8, by], [bx, by + 6], [bx - 8, by]],
        ['#ffcf5c', '#2ee6c8', '#ff8fb3', '#b49aff'][i]);
    }
    c.save(); c.translate(kx, ky); c.rotate(Math.sin(t * 1.3) * 0.14);
    poly(c, [[0, -44], [30, 0], [0, 48], [-30, 0]], '#ff5d8f');
    poly(c, [[0, -44], [30, 0], [0, 0]], '#ff8fb3');
    poly(c, [[0, 48], [-30, 0], [0, 0]], '#d63b6e');
    poly(c, [[0, -44], [0, 48], [-30, 0]], 'rgba(255,255,255,0.18)');
    line(c, 0, -44, 0, 48, 'rgba(90,20,60,0.5)', 2.6);
    line(c, -30, 0, 30, 0, 'rgba(90,20,60,0.5)', 2.6);
    star(c, 0, 0, 10, '#ffcf5c');
    c.restore();
  }
  flower(c, 58, 386, 8, '#ff8fb3', '#ffcf5c', 6);
  flower(c, 186, 388, 7, '#b49aff', '#ffffff', 6);
  circ(c, 172, 372, 9, '#ff5d73');                     // toadstool
  rr(c, 167, 378, 10, 12, 4); c.fillStyle = '#fdf3e0'; c.fill();
  circ(c, 168, 369, 2.6, '#ffffff'); circ(c, 177, 374, 2, '#ffffff');

  // main island ground
  island(c, 396, 452, 420, 118);
  for (let i = 0; i < 14; i++) {
    flower(c, 216 + R() * 372, 438 + R() * 18, 5.5,
      ['#ff8fb3', '#ffcf5c', '#ffffff', '#b49aff'][i % 4], '#ff8c42', 5);
  }

  // windmill tower behind the workshop — sail count is the difference
  c.save();
  poly(c, [[456, 452], [466, 238], [498, 238], [508, 452]], '#e8dcc4');
  poly(c, [[456, 452], [466, 238], [482, 238], [478, 452]], 'rgba(160,120,80,0.35)');
  for (let i = 0; i < 4; i++) {
    line(c, 462 + i * 2, 300 + i * 42, 502 - i * 2, 300 + i * 42,
      'rgba(140,105,70,0.5)', 3.4);
  }
  poly(c, [[458, 242], [482, 206], [506, 242]], '#8e2f42');
  rr(c, 472, 330, 20, 28, 9); c.fillStyle = '#ffd964'; c.fill();
  line(c, 482, 330, 482, 358, '#8a5a33', 3);
  const sails = alt ? 3 : 4;
  c.save(); c.translate(482, 214); c.rotate(t * 0.55);
  for (let i = 0; i < sails; i++) {
    c.save(); c.rotate((i * TAU) / sails);
    line(c, 0, 0, 0, -52, '#7a4a26', 5);
    poly(c, [[2, -52], [24, -44], [22, -14], [2, -18]], '#fdf3e0');
    poly(c, [[2, -52], [24, -44], [23, -34], [2, -38]], '#ff8fb3');
    c.restore();
  }
  circ(c, 0, 0, 9, '#c9a13b');
  circ(c, 0, 0, 4, '#7a5a14');
  c.restore();
  c.restore();

  // weather-vane spire — arrow direction is the difference
  line(c, 556, 452, 556, 128, '#5d4a7a', 7);
  poly(c, [[540, 452], [572, 452], [562, 400], [550, 400]], '#6b4d85');
  circ(c, 556, 300, 12, '#ffcf5c');
  star(c, 556, 300, 8, '#b8860b');
  c.save(); c.translate(556, 112); c.scale(alt ? -1 : 1, 1);
  line(c, -34, 0, 30, 0, '#ffcf5c', 5);
  poly(c, [[30, -11], [52, 0], [30, 11]], '#ffcf5c');   // arrow head
  poly(c, [[-34, -14], [-52, -18], [-46, 0], [-52, 18], [-34, 14]], '#ff8fb3');
  circ(c, 0, 0, 7, '#fdf3e0');
  c.restore();
  line(c, 556, 112, 556, 132, '#ffcf5c', 4);
  label(c, 'N', 556, 92, 15, '#ffe9a8');

  // workshop house (right)
  c.save();
  ell(c, 452, 456, 96, 12, 'rgba(40,20,80,0.3)');
  rr(c, 378, 322, 148, 130, 10); c.fillStyle = '#f4e3c2'; c.fill();
  for (let i = 0; i < 4; i++) {
    line(c, 378, 352 + i * 28, 526, 352 + i * 28, 'rgba(170,130,85,0.4)', 3);
  }
  poly(c, [[362, 330], [452, 256], [542, 330]], '#8e2f42');   // roof
  c.save(); poly(c, [[362, 330], [452, 256], [542, 330]]); c.clip();
  for (let i = 0; i < 7; i++) {
    curve(c, 368 + i * 28, 330, 452, 268, 536 - i * 4, 330,
      'rgba(255,255,255,0.20)', 4);
  }
  c.restore();
  curve(c, 362, 330, 452, 346, 542, 330, '#6e2133', 6);
  rr(c, 492, 262, 26, 44, 5); c.fillStyle = '#a8574a'; c.fill(); // chimney
  rr(c, 488, 254, 34, 12, 5); c.fillStyle = '#8a4438'; c.fill();
  for (let i = 0; i < 3; i++) {                        // smoke rings
    const k = ((t * 0.32 + i / 3) % 1);
    c.beginPath();
    c.arc(505 + k * 22, 246 - k * 52, 7 + k * 11, 0, TAU);
    c.strokeStyle = `rgba(255,240,250,${0.75 - k * 0.6})`;
    c.lineWidth = 4.4; c.stroke();
  }
  // round window — lit or dark is the difference
  circ(c, 432, 350, 31, '#7a4a26');
  if (!alt) glow(c, 432, 350, 52, '#ffd964', 0.65);
  circ(c, 432, 350, 25, alt ? '#2c3550' : '#ffd964');
  if (!alt) {
    ell(c, 423, 341, 10, 7, 'rgba(255,255,255,0.75)', -0.5);
    star(c, 440, 358, 7, '#ff9f2e');
  } else {
    star(c, 424, 342, 4.4, 'rgba(255,255,255,0.8)');
    star(c, 442, 358, 3.4, 'rgba(255,255,255,0.6)');
  }
  line(c, 407, 350, 457, 350, '#7a4a26', 4);
  line(c, 432, 325, 432, 375, '#7a4a26', 4);
  // door + step + lantern
  c.beginPath();
  c.moveTo(478, 452); c.lineTo(478, 392);
  c.quadraticCurveTo(496, 374, 514, 392); c.lineTo(514, 452);
  c.closePath(); c.fillStyle = '#12948f'; c.fill();
  line(c, 496, 382, 496, 452, 'rgba(8,70,70,0.55)', 3.4);
  circ(c, 506, 420, 4.6, '#ffcf5c');
  rr(c, 470, 450, 52, 9, 4); c.fillStyle = '#b8a888'; c.fill();
  glow(c, 466, 382, 26, '#ffcf5c', 0.6);
  rr(c, 458, 368, 16, 24, 5); c.fillStyle = '#5d4a7a'; c.fill();
  circ(c, 466, 380, 6, '#ffd964');
  // gear decorations on the wall + crates + barrels
  gear(c, 396, 414, 17, 8, '#c9a13b', '#f4e3c2', t * 0.8);
  gear(c, 424, 428, 12, 7, '#8d9bb5', '#f4e3c2', -t * 1.1);
  rr(c, 352, 418, 38, 34, 5); c.fillStyle = '#a06a35'; c.fill();
  line(c, 352, 418, 390, 452, 'rgba(70,40,15,0.6)', 4);
  line(c, 390, 418, 352, 452, 'rgba(70,40,15,0.6)', 4);
  c.restore();

  // signpost — wording is the difference
  c.save();
  line(c, 332, 452, 332, 196, '#7a4a26', 10);
  circ(c, 332, 190, 8, '#c9a13b');
  c.save(); c.translate(332, 182); c.rotate(-0.03);
  rr(c, -62, -21, 124, 42, 10); c.fillStyle = '#5d3049'; c.fill();
  rr(c, -62, -21, 124, 42, 10);
  c.strokeStyle = '#ffcf5c'; c.lineWidth = 3.4; c.stroke();
  label(c, alt ? 'CLOCKS' : 'GEARS', 0, 2, 24, '#ffcf5c');
  gear(c, -51, 0, 8.5, 7, '#ffcf5c', '#5d3049', t);
  gear(c, 51, 0, 8.5, 7, '#ffcf5c', '#5d3049', -t);
  c.restore();
  c.save(); c.translate(332, 238); c.rotate(0.05);
  rr(c, -48, -16, 96, 32, 9); c.fillStyle = '#12948f'; c.fill();
  label(c, 'TEA →', 0, 1, 20, '#fdf3e0');
  c.restore();
  c.restore();

  // the great gear on its stand — metal is the difference
  c.save();
  ell(c, 320, 456, 62, 10, 'rgba(40,20,80,0.35)');
  poly(c, [[292, 452], [310, 372], [330, 372], [348, 452]], '#5d4a7a');
  poly(c, [[292, 452], [310, 372], [320, 372], [318, 452]], 'rgba(255,255,255,0.16)');
  rr(c, 282, 444, 76, 13, 6); c.fillStyle = '#4a3866'; c.fill();
  gear(c, 320, 332, 46, 10, alt ? '#c7d2e8' : '#e8b93b',
    alt ? '#8d9bb5' : '#9a7414', t * 0.45);
  gear(c, 262, 392, 24, 8, alt ? '#e8b93b' : '#c7d2e8',
    alt ? '#9a7414' : '#8d9bb5', -t * 0.85);
  gear(c, 380, 398, 19, 8, '#b49aff', '#6b4d85', t * 1.05);
  sparkle(c, 286, 296, 8, '#ffffff', 0.85);
  c.restore();

  robot(c, 224, 472, alt, t);
  stringLights(c, 240, 150, 452, 262, 40,
    ['#ffcf5c', '#ff8fb3', '#2ee6c8', '#b49aff'], 10, t);
  bunting(c, 378, 336, 526, 336, 16, ['#ff5d8f', '#ffcf5c', '#2ee6c8', '#fdf3e0'], 8, 11);
}

/* ---------------- Emerald Glasshouse ---------------- */

function parrot(c, x, y, alt, t) {
  c.save(); c.translate(x, y); c.rotate(Math.sin(t * 1.2) * 0.04);
  const body = alt ? '#2e7fc2' : '#e83a4f';
  const wing = alt ? '#ffcf5c' : '#2e7fc2';
  const tail = alt ? '#12948f' : '#2ea8c9';
  // long tail feathers
  for (let i = 0; i < 3; i++) {
    curve(c, -6 + i * 7, 34, -16 + i * 9, 78, -10 + i * 12, 116,
      i === 1 ? wing : tail, 9);
  }
  ell(c, 0, 6, 27, 40, body, 0.18);                    // body
  ell(c, 8, 16, 16, 26, 'rgba(255,255,255,0.28)', 0.18);
  c.save(); c.translate(-8, -2); c.rotate(0.5);        // wing
  ell(c, 0, 16, 15, 34, wing);
  for (let i = 0; i < 3; i++) {
    curve(c, -10, 2 + i * 14, 0, 10 + i * 14, 10, 2 + i * 14,
      'rgba(0,0,0,0.22)', 3);
  }
  c.restore();
  circ(c, 14, -38, 21, body);                          // head
  ell(c, 22, -34, 12, 13, '#fdf6ea');                  // face patch
  poly(c, [[32, -44], [50, -34], [34, -24]], '#f4e3c2'); // beak
  poly(c, [[34, -26], [44, -22], [33, -16]], '#8d7a66');
  circ(c, 20, -40, 4, '#26303c');
  circ(c, 21.4, -41.6, 1.4, '#fff');
  ell(c, 12, -28, 6, 4, 'rgba(255,120,150,0.6)');
  for (let i = 0; i < 3; i++) {                        // crest
    curve(c, 2 - i * 5, -54, -6 - i * 7, -72, -14 - i * 8, -76,
      alt ? '#ffcf5c' : '#ff8c42', 5.4);
  }
  line(c, -6, 42, -6, 54, '#8d7a66', 5);               // feet
  line(c, 12, 42, 12, 54, '#8d7a66', 5);
  curve(c, -14, 56, -6, 60, 2, 56, '#8d7a66', 4);
  curve(c, 4, 56, 12, 60, 20, 56, '#8d7a66', 4);
  c.restore();
}

function butterfly(c, x, y, cols, t, s = 1) {
  const flap = 0.35 + Math.abs(Math.sin(t * 7 + x)) * 0.65;
  c.save(); c.translate(x, y + Math.sin(t * 2.2 + x * 0.1) * 5);
  c.scale(s, s);
  for (const dir of [-1, 1]) {
    c.save(); c.scale(dir * flap, 1);
    ell(c, 17, -11, 19, 13, cols[0], -0.55);
    ell(c, 15, 11, 15, 11, cols[1], 0.6);
    circ(c, 22, -14, 5, 'rgba(255,255,255,0.75)');
    circ(c, 17, 12, 3.6, 'rgba(255,255,255,0.65)');
    c.restore();
  }
  ell(c, 0, 0, 4.6, 15, '#3a2c4a');
  circ(c, 0, -16, 5.4, '#3a2c4a');
  curve(c, -2, -20, -10, -30, -16, -31, '#3a2c4a', 2.2);
  curve(c, 2, -20, 10, -30, 16, -31, '#3a2c4a', 2.2);
  circ(c, -16, -31, 3, cols[0]);
  circ(c, 16, -31, 3, cols[0]);
  c.restore();
}

function frog(c, x, y, t) {
  const bob = Math.sin(t * 1.8) * 2;
  c.save(); c.translate(x, y + bob);
  ell(c, -20, 16, 13, 8, '#2e9e63', 0.5);
  ell(c, 20, 16, 13, 8, '#2e9e63', -0.5);
  ell(c, 0, 4, 26, 21, '#3fbf72');
  ell(c, 0, 12, 16, 12, '#d8f7c8');
  circ(c, -13, -15, 9, '#3fbf72');
  circ(c, 13, -15, 9, '#3fbf72');
  circ(c, -13, -16, 5, '#ffffff');
  circ(c, 13, -16, 5, '#ffffff');
  circ(c, -13, -15, 2.8, '#1d3320');
  circ(c, 13, -15, 2.8, '#1d3320');
  c.beginPath(); c.arc(0, -2, 13, 0.2 * Math.PI, 0.8 * Math.PI);
  c.strokeStyle = '#1d5c38'; c.lineWidth = 3; c.lineCap = 'round'; c.stroke();
  ell(c, -19, 2, 6, 4, 'rgba(255,120,150,0.65)');
  ell(c, 19, 2, 6, 4, 'rgba(255,120,150,0.65)');
  // little gold crown
  poly(c, [[-13, -26], [-13, -40], [-6, -31], [0, -44], [6, -31], [13, -40],
    [13, -26]], '#ffcf5c');
  circ(c, 0, -33, 3.4, '#ff5d8f');
  circ(c, -8, -30, 2.4, '#4dd8ff');
  circ(c, 8, -30, 2.4, '#4dd8ff');
  c.restore();
}

export function drawGlasshouse(c, alt, t) {
  const R = rng(4411);
  c.fillStyle = grad(c, 0, 0, 0, 566,
    [[0, '#bfe8d8'], [0.4, '#7fc9a8'], [1, '#3d8a68']]);
  c.fillRect(0, 0, 608, 566);
  // foliage wall
  for (let i = 0; i < 130; i++) {
    const x = R() * 608, y = 60 + R() * 430;
    leaf(c, x, y, 26 + R() * 34, R() * TAU,
      ['rgba(24,110,72,0.55)', 'rgba(38,140,88,0.5)', 'rgba(90,190,130,0.45)'][i % 3]);
  }
  for (let i = 0; i < 26; i++) {
    flower(c, R() * 608, 90 + R() * 380, 6 + R() * 5,
      ['#ffb7d5', '#ffe9a8', '#ffffff'][i % 3], '#ff8c42', 5, R() * 3);
  }
  // stone path + floor
  c.fillStyle = grad(c, 0, 470, 0, 566, [[0, '#8a9a7d'], [1, '#5d7355']]);
  c.fillRect(0, 478, 608, 88);
  poly(c, [[252, 566], [286, 478], [322, 478], [356, 566]], '#cfc4a8');
  for (let i = 0; i < 4; i++) {
    const y = 492 + i * 20, w = 26 + i * 7;
    ell(c, 304, y, w, 8.5, i % 2 ? '#e2d8bc' : '#bfb294');
  }
  for (let i = 0; i < 30; i++) {
    ell(c, R() * 608, 492 + R() * 66, 6 + R() * 10, 3.4, 'rgba(40,90,55,0.45)');
  }

  // glass dome: sky wash, ribs, panes
  c.save();
  c.beginPath(); c.arc(304, 330, 322, Math.PI, 0);
  c.lineTo(608, 566); c.lineTo(0, 566); c.closePath();
  c.fillStyle = grad(c, 0, 0, 0, 340,
    [[0, 'rgba(190,240,255,0.55)'], [1, 'rgba(190,240,255,0.05)']]);
  c.fill(); c.clip();
  for (let i = 0; i <= 8; i++) {                       // ribs
    const a = Math.PI + (i / 8) * Math.PI;
    curve(c, 304, 330, 304 + Math.cos(a) * 210, 330 + Math.sin(a) * 250,
      304 + Math.cos(a) * 322, 330 + Math.sin(a) * 322,
      'rgba(240,255,250,0.85)', 5);
  }
  for (const r of [110, 190, 262]) {
    c.beginPath(); c.arc(304, 330, r, Math.PI, 0);
    c.strokeStyle = 'rgba(240,255,250,0.6)'; c.lineWidth = 4; c.stroke();
  }
  poly(c, [[90, 40], [190, 40], [60, 330], [-10, 330]], 'rgba(255,255,255,0.20)');
  poly(c, [[430, 30], [486, 30], [420, 300], [380, 300]], 'rgba(255,255,255,0.16)');
  c.restore();
  c.beginPath(); c.arc(304, 330, 322, Math.PI, 0);
  c.strokeStyle = '#eafff5'; c.lineWidth = 7; c.stroke();
  circ(c, 304, 8, 9, '#ffcf5c');

  // stained-glass rose window — petal colour is the difference
  c.save(); c.translate(304, 72);
  glow(c, 0, 0, 62, alt ? '#4da3ff' : '#ff8fb3', 0.45);
  circ(c, 0, 0, 44, '#fdf6ea');
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8 + t * 0.02;
    ell(c, Math.cos(a) * 25, Math.sin(a) * 25, 15, 10,
      alt ? (i % 2 ? '#4da3ff' : '#2e7fc2') : (i % 2 ? '#ff8fb3' : '#ff5d8f'), a);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8 + Math.PI / 8;
    circ(c, Math.cos(a) * 37, Math.sin(a) * 37, 5.4, '#2ee6c8');
  }
  circ(c, 0, 0, 14, '#ffcf5c');
  star(c, 0, 0, 9, '#ff8c42');
  circ(c, 0, 0, 44);
  c.strokeStyle = '#fdf6ea'; c.lineWidth = 5; c.stroke();
  c.restore();

  // parrot on its branch (left)
  curve(c, -10, 252, 90, 218, 196, 236, '#7a4a26', 13);
  curve(c, 60, 232, 96, 206, 140, 200, '#8a5a33', 8);
  for (const [lx, ly, a] of [[26, 228, -0.6], [78, 214, -1.1], [150, 224, -0.4], [186, 232, 0.3]]) {
    leaf(c, lx, ly, 40, a, '#1f9d63');
    leaf(c, lx + 8, ly + 6, 32, a + 0.8, '#37b48a');
  }
  parrot(c, 142, 162, alt, t);

  // giant bloom (right) — centre colour is the difference
  c.save(); c.translate(472, 222);
  curve(c, 0, 150, -12, 80, 0, 26, '#1f9d63', 11);
  leaf(c, -4, 108, 58, 2.75, '#2e9e63');
  leaf(c, 2, 128, 50, 0.35, '#37b48a');
  glow(c, 0, 0, 84, '#ff8fb3', 0.4);
  for (let i = 0; i < 9; i++) {
    const a = (i * TAU) / 9 - Math.PI / 2;
    ell(c, Math.cos(a) * 46, Math.sin(a) * 46, 40, 23,
      i % 2 ? '#ff8fb3' : '#ff6fa5', a);
    ell(c, Math.cos(a) * 40, Math.sin(a) * 40, 26, 13,
      'rgba(255,255,255,0.35)', a);
  }
  circ(c, 0, 0, 30, alt ? '#7b4ba8' : '#ffcf5c');
  circ(c, 0, 0, 21, alt ? '#9b5de5' : '#ffd964');
  for (let i = 0; i < 9; i++) {
    const a = (i * TAU) / 9 + 0.3;
    circ(c, Math.cos(a) * 13, Math.sin(a) * 13, 3.4,
      alt ? '#e6d4ff' : '#b8860b');
  }
  face(c, 0, 1, 0.95, alt ? '#fdf3e0' : '#8a5a14', alt ? '#fdf3e0' : '#8a5a14');
  c.restore();
  flower(c, 556, 404, 17, '#c792ff', '#ffcf5c', 7);
  flower(c, 410, 428, 13, '#ff8fb3', '#ffffff', 6);

  butterfly(c, 382, 122, alt ? ['#2ec4b6', '#12948f'] : ['#ff9f2e', '#ff5d8f'], t, 1.15);
  butterfly(c, 96, 318, ['#b49aff', '#7b4ba8'], t + 3, 0.8);
  butterfly(c, 516, 96, ['#ffd23e', '#ff9f2e'], t + 6, 0.72);

  // orchid spray (left-centre) — bloom colour is the difference
  c.save(); c.translate(182, 322);
  curve(c, -6, 96, -26, 30, -34, -34, '#1f9d63', 6);
  curve(c, 4, 96, 22, 26, 36, -22, '#2e9e63', 6);
  leaf(c, -8, 92, 52, 2.9, '#1f9d63');
  leaf(c, 6, 94, 48, 0.25, '#37b48a');
  const orchidAt = (x, y, s) => {
    const petal = alt ? '#ffffff' : '#ff8fb3';
    const lip = alt ? '#ffd1e8' : '#d63b6e';
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.72;
      ell(c, x + Math.cos(a) * 15 * s, y + Math.sin(a) * 15 * s,
        15 * s, 9 * s, petal, a);
    }
    ell(c, x, y + 7 * s, 9 * s, 7 * s, lip);
    circ(c, x, y, 4.6 * s, '#ffcf5c');
  };
  orchidAt(-36, -44, 1.05);
  orchidAt(-14, -18, 0.9);
  orchidAt(38, -30, 0.95);
  orchidAt(16, 2, 0.8);
  orchidAt(-40, 16, 0.72);
  for (const [bx, by] of [[-48, -70], [50, -52], [2, -38]]) {
    ell(c, bx, by, 7, 10, alt ? '#f2f2f2' : '#ffb7d5', 0.4);
  }
  rr(c, -34, 88, 76, 44, 8); c.fillStyle = '#b8573a'; c.fill();  // pot
  rr(c, -40, 80, 88, 16, 7); c.fillStyle = '#d06a45'; c.fill();
  c.restore();

  // beehive + bees (right) — present or gone
  curve(c, 608, 262, 566, 282, 534, 292, '#7a4a26', 11);
  leaf(c, 566, 278, 42, -0.5, '#1f9d63');
  leaf(c, 588, 288, 36, 0.4, '#37b48a');
  if (!alt) {
    c.save(); c.translate(540, 342);
    line(c, 0, -52, 0, -34, '#7a4a26', 5);
    const tiers = [[-34, 26], [-16, 36], [4, 42], [24, 36], [42, 25]];
    tiers.forEach(([ty, tw], i) => {
      ell(c, 0, ty, tw, 15, i % 2 ? '#e8a83b' : '#f4bc4e');
    });
    ell(c, -12, -8, 12, 30, 'rgba(255,255,255,0.35)', 0.2);
    ell(c, 0, 30, 13, 10, '#6b4423');                  // doorway
    face(c, 0, -2, 0.8, '#6b4423', '#6b4423');
    c.restore();
    for (let i = 0; i < 5; i++) {                      // orbiting bees
      const a = t * 1.6 + (i * TAU) / 5;
      const bx = 540 + Math.cos(a) * (52 + (i % 2) * 14);
      const by = 342 + Math.sin(a) * 34;
      ell(c, bx, by, 8, 6, '#ffd23e', Math.sin(a) * 0.5);
      line(c, bx - 2, by - 5, bx - 2, by + 5, '#3a2c14', 3);
      line(c, bx + 3, by - 5, bx + 3, by + 5, '#3a2c14', 3);
      ell(c, bx, by - 8, 7, 4, 'rgba(255,255,255,0.8)', -0.4);
    }
  }

  // pitcher plants (lower left) — present or gone
  if (!alt) {
    c.save(); c.translate(92, 422);
    const pitcher = (x, y, s, col) => {
      curve(c, x, 96, x - 8 * s, 50, x, y + 26 * s, '#1f9d63', 6 * s);
      c.beginPath();
      c.moveTo(x - 17 * s, y);
      c.bezierCurveTo(x - 22 * s, y + 34 * s, x - 12 * s, y + 58 * s, x, y + 60 * s);
      c.bezierCurveTo(x + 12 * s, y + 58 * s, x + 22 * s, y + 34 * s, x + 17 * s, y);
      c.closePath(); c.fillStyle = col; c.fill();
      ell(c, x, y, 18 * s, 7 * s, '#7a2c4a');
      ell(c, x, y - 2 * s, 13 * s, 4.6 * s, '#4a1630');
      c.beginPath();                                   // lid
      c.ellipse(x + 4 * s, y - 16 * s, 20 * s, 8 * s, -0.35, 0, TAU);
      c.fillStyle = col; c.fill();
      for (let i = 0; i < 6; i++) {
        circ(c, x - 10 * s + (i % 3) * 10 * s, y + 16 * s + Math.floor(i / 3) * 20 * s,
          3.4 * s, 'rgba(122,44,74,0.65)');
      }
      ell(c, x - 8 * s, y + 28 * s, 5 * s, 18 * s, 'rgba(255,255,255,0.35)', 0.15);
    };
    pitcher(-26, -34, 1.05, '#b83a6e');
    pitcher(24, -12, 0.88, '#d63b6e');
    pitcher(-2, 22, 0.72, '#9b2c5c');
    leaf(c, -30, 96, 54, 3.0, '#1f9d63');
    leaf(c, 26, 98, 50, 0.15, '#37b48a');
    c.restore();
  } else {
    for (let i = 0; i < 6; i++) {
      leaf(c, 58 + i * 13, 516, 44, -Math.PI / 2 + (i - 2.5) * 0.34,
        i % 2 ? '#1f9d63' : '#37b48a');
    }
  }

  // fountain (centre) + crowned frog — frog present or gone
  c.save(); c.translate(304, 380);
  ell(c, 0, 128, 96, 14, 'rgba(20,70,45,0.4)');
  // basin
  c.beginPath();
  c.moveTo(-88, 74);
  c.quadraticCurveTo(0, 108, 88, 74);
  c.lineTo(76, 116);
  c.quadraticCurveTo(0, 140, -76, 116);
  c.closePath(); c.fillStyle = '#9db3ad'; c.fill();
  ell(c, 0, 76, 88, 17, '#b8c9c3');
  ell(c, 0, 76, 76, 13.5, '#4dc9e8');
  for (let i = 0; i < 5; i++) {
    curve(c, -52 + i * 26, 76, -40 + i * 26, 70, -28 + i * 26, 76,
      'rgba(255,255,255,0.8)', 2.6);
  }
  rr(c, -13, 6, 26, 66, 8); c.fillStyle = '#87a29b'; c.fill();  // pedestal
  ell(c, 0, 8, 44, 11, '#b8c9c3');                              // upper bowl
  ell(c, 0, 6, 36, 8.5, '#4dc9e8');
  // water arcs
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      curve(c, dir * 6, -16 - i * 3, dir * (34 + i * 10), -6,
        dir * (52 + i * 12), 70, 'rgba(160,230,255,0.75)', 3.4 - i * 0.7);
    }
  }
  line(c, 0, -34, 0, 2, 'rgba(160,230,255,0.9)', 5);
  for (let i = 0; i < 8; i++) {
    circ(c, -30 + i * 9, -40 - Math.abs(Math.sin(t * 3.4 + i)) * 10, 3.2,
      'rgba(220,248,255,0.95)');
  }
  if (!alt) frog(c, 0, -22, t);
  else {
    ell(c, 0, -4, 20, 7, '#87a29b');
    circ(c, 0, -12, 8, '#9db3ad');
  }
  flower(c, -64, 82, 8, '#ff8fb3', '#ffcf5c', 6);
  ell(c, 58, 84, 13, 5, '#2e9e63');
  c.restore();

  // watering can — colour is the difference
  c.save(); c.translate(424, 502);
  ell(c, 0, 42, 46, 8, 'rgba(20,70,45,0.4)');
  const canCol = alt ? '#d63b4f' : '#12948f';
  const canDark = alt ? '#a82a3c' : '#0e7370';
  curve(c, -30, -18, -58, -34, -66, -52, canDark, 11);  // spout
  ell(c, -68, -54, 13, 9, canCol, -0.7);                // rose head
  for (let i = 0; i < 4; i++) {
    circ(c, -78 - i * 3, -40 + i * 9, 2.6, 'rgba(140,220,255,0.9)');
  }
  rr(c, -34, -30, 68, 70, 13); c.fillStyle = canCol; c.fill();
  ell(c, -14, 4, 10, 26, 'rgba(255,255,255,0.32)', 0.12);
  curve(c, 32, -22, 58, -8, 34, 22, canDark, 9);        // handle
  curve(c, -24, -30, 0, -52, 24, -30, canDark, 8);      // top handle
  ell(c, 0, -30, 17, 6, canDark);
  flower(c, 8, 8, 11, '#ffffff', '#ffcf5c', 6);
  c.restore();

  // tortoise (lower right) — shell pattern is the difference
  c.save(); c.translate(502, 502);
  ell(c, 0, 40, 58, 9, 'rgba(20,70,45,0.4)');
  ell(c, -34, 30, 14, 9, '#7ba05b');
  ell(c, 30, 32, 14, 9, '#7ba05b');
  poly(c, [[-48, 8], [-66, 20], [-46, 24]], '#7ba05b'); // tail
  c.beginPath();                                        // shell dome
  c.arc(0, 26, 50, Math.PI, 0);
  c.closePath(); c.fillStyle = '#5d8a4a'; c.fill();
  c.save();
  c.beginPath(); c.arc(0, 26, 50, Math.PI, 0); c.closePath(); c.clip();
  if (!alt) {                                           // patterned scutes
    const cells = [[0, -6, 17], [-30, 4, 14], [30, 4, 14], [-15, -18, 13],
      [16, -18, 13], [0, 14, 13], [-40, 16, 11], [42, 16, 11]];
    for (const [cx, cy, cr] of cells) {
      c.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * TAU) / 6 + 0.52;
        const px = cx + Math.cos(a) * cr, py = cy + Math.sin(a) * cr * 0.85;
        i ? c.lineTo(px, py) : c.moveTo(px, py);
      }
      c.closePath();
      c.fillStyle = 'rgba(255,220,130,0.5)'; c.fill();
      c.strokeStyle = 'rgba(35,70,35,0.65)'; c.lineWidth = 2.6; c.stroke();
    }
  } else {                                              // plain shell
    ell(c, -14, -8, 30, 17, 'rgba(255,255,255,0.20)', -0.3);
  }
  c.restore();
  rr(c, -52, 22, 104, 11, 5); c.fillStyle = '#4a7038'; c.fill();
  c.save(); c.translate(56, 6);                         // head
  ell(c, 0, 0, 17, 14, '#8fbc6e');
  circ(c, 6, -5, 3.4, '#1d3320');
  circ(c, 7.2, -6.2, 1.2, '#fff');
  curve(c, 6, 6, 12, 8, 16, 4, '#1d5c38', 2.6);
  ell(c, 0, 4, 5.4, 3.6, 'rgba(255,120,150,0.6)');
  flower(c, -6, -14, 8, '#ff8fb3', '#ffcf5c', 6);       // flower on head
  c.restore();
  c.restore();

  // potted plants flanking the path
  const pot = (x, y, s, col) => {
    c.save(); c.translate(x, y); c.scale(s, s);
    for (let i = 0; i < 6; i++) {
      leaf(c, 0, -18, 44, -Math.PI / 2 + (i - 2.5) * 0.42,
        i % 2 ? '#1f9d63' : '#37b48a');
    }
    flower(c, -16, -52, 9, col, '#ffcf5c', 6);
    flower(c, 18, -44, 8, col, '#ffffff', 6);
    poly(c, [[-26, -16], [26, -16], [19, 26], [-19, 26]], '#b8573a');
    rr(c, -30, -26, 60, 14, 6); c.fillStyle = '#d06a45'; c.fill();
    c.restore();
  };
  pot(216, 522, 0.95, '#ff8fb3');
  pot(392, 540, 0.8, '#c792ff');
  pot(44, 548, 0.85, '#ffd23e');

  stringLights(c, 30, 150, 300, 96, 36,
    ['#ffcf5c', '#ff8fb3', '#2ee6c8', '#ffffff'], 10, t);
  stringLights(c, 316, 96, 584, 158, 38,
    ['#ff8fb3', '#ffcf5c', '#b49aff', '#2ee6c8'], 10, t + 2);
  bunting(c, 120, 268, 300, 300, 22, ['#ff5d8f', '#ffcf5c', '#2ee6c8', '#fdf3e0'], 8, 11);
}
