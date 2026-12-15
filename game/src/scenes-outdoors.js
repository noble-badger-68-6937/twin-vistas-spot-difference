// Sunken Temple Reef and Oasis Bazaar. `alt` paints the right-hand twin
// with its differences; the seeded RNG keeps everything else identical.
import {
  rng, TAU, grad, circle, ellipse, rr, poly, line, curve, glow, star,
  sparkle, label, cloud, leaf, flower, fish, bird, bunting, stringLights,
  palm, coralBranch, jar,
} from './art.js';

export function drawReef(c, alt, t) {
  const R = rng(20261216);
  c.fillStyle = grad(c, 0, 0, 0, 566, [
    [0, '#7fe8dc'], [0.35, '#1fa8c9'], [0.75, '#0d5f8f'], [1, '#083d66'],
  ]);
  c.fillRect(0, 0, 608, 566);
  // God rays from the surface.
  for (let i = 0; i < 6; i++) {
    const x = 30 + i * 105 + Math.sin(t * 0.5 + i) * 8;
    poly(c, [[x, 0], [x + 34, 0], [x + 96, 420], [x + 30, 420]],
      'rgba(220,255,246,.13)');
  }
  // Distant temple silhouettes and rocks.
  c.fillStyle = 'rgba(6,58,92,.55)';
  poly(c, [[0, 430], [70, 300], [140, 430]], 'rgba(6,58,92,.55)');
  poly(c, [[460, 440], [545, 310], [608, 440]], 'rgba(6,58,92,.5)');
  for (let i = 0; i < 26; i++) {
    circle(c, R() * 608, 60 + R() * 430, 1.6 + R() * 2.6, 'rgba(255,255,255,.5)');
  }
  // Sandy floor with ripples and shells.
  c.fillStyle = grad(c, 0, 452, 0, 566, [[0, '#f2d492'], [1, '#d9a95e']]);
  c.beginPath(); c.moveTo(0, 478);
  for (let x = 0; x <= 608; x += 38) c.lineTo(x, 470 + Math.sin(x * 0.02) * 9);
  c.lineTo(608, 566); c.lineTo(0, 566); c.closePath(); c.fill();
  for (let i = 0; i < 34; i++) {
    const x = R() * 608, y = 492 + R() * 64;
    ellipse(c, x, y, 5 + R() * 7, 2.4, 'rgba(160,105,45,.35)');
  }
  for (let i = 0; i < 9; i++) {
    const x = 24 + R() * 560, y = 500 + R() * 52;
    ellipse(c, x, y, 8, 5.5, ['#ffb3c8', '#fff3e0', '#c8b6ff'][i % 3]);
    curve(c, x - 7, y + 2, x, y - 5, x + 7, y + 2, 'rgba(120,70,90,.5)', 1.8);
  }
  // Temple platform, broken columns and the idol.
  rr(c, 196, 428, 216, 26, 5, '#7d8fa3');
  rr(c, 216, 404, 176, 26, 5, '#93a7ba');
  const column = (x, h, broken) => {
    rr(c, x - 17, 404 - h, 34, h, 4, '#a9bccd');
    rr(c, x - 22, 396 - h, 44, 13, 4, '#7d8fa3');
    rr(c, x - 22, 392, 44, 13, 4, '#7d8fa3');
    for (let i = -1; i <= 1; i++) line(c, x + i * 10, 400 - h, x + i * 10, 392, 'rgba(70,90,110,.45)', 3);
    if (broken) poly(c, [[x - 17, 404 - h], [x + 4, 388 - h], [x + 17, 404 - h]], '#a9bccd');
    for (let i = 0; i < 4; i++) circle(c, x - 12 + R() * 24, 404 - R() * h, 3.4, '#3fae7a');
  };
  column(222, 190, false);
  column(386, 148, true);
  // Fallen column drum.
  rr(c, 96, 438, 74, 30, 13, '#93a7ba');
  ellipse(c, 96, 453, 9, 15, '#7d8fa3');
  for (let i = 0; i < 3; i++) line(c, 116 + i * 18, 440, 116 + i * 18, 466, 'rgba(70,90,110,.4)', 3);
  // Idol head with gem eyes (difference: teal -> red).
  rr(c, 262, 330, 84, 76, 8, '#8fa5b8');
  rr(c, 252, 238, 104, 102, 16, '#a9bccd');
  poly(c, [[252, 252], [304, 206], [356, 252]], '#7d8fa3');
  star(c, 304, 232, 13, '#ffd166');
  rr(c, 268, 268, 72, 15, 7, '#7d8fa3');
  const eyeCol = alt ? '#ff4757' : '#12e6c8';
  glow(c, 284, 292, 26, eyeCol + '66'); glow(c, 324, 292, 26, eyeCol + '66');
  circle(c, 284, 292, 10, eyeCol); circle(c, 324, 292, 10, eyeCol);
  circle(c, 281, 289, 3.4, '#fff'); circle(c, 321, 289, 3.4, '#fff');
  poly(c, [[304, 296], [296, 318], [312, 318]], '#7d8fa3');
  curve(c, 282, 330, 304, 342, 326, 330, '#5c7186', 5);
  for (let i = 0; i < 5; i++) leaf(c, 258 + i * 22, 246, 26, -0.5 + i * 0.24, '#2fbf71');
  // Turtle (difference: green shell -> violet).
  const bob = Math.sin(t * 1.4) * 5;
  c.save(); c.translate(150, 150 + bob); c.rotate(Math.sin(t * 1.4) * 0.05);
  ellipse(c, -38, 22, 24, 10, '#3d9970', 0.7);
  ellipse(c, 34, 24, 24, 10, '#3d9970', -0.6);
  ellipse(c, 0, 0, 56, 40, alt ? '#8b5cf6' : '#2fbf71');
  ellipse(c, 0, -3, 44, 30, alt ? '#a78bfa' : '#57d992');
  for (const [x, y, r] of [[-24, -12, 12], [4, -18, 14], [26, -6, 11], [-8, 8, 13], [20, 12, 9]]) {
    poly(c, Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * TAU;
      return [x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8];
    }), alt ? '#7c3aed' : '#1f9d63');
  }
  circle(c, 62, -6, 17, '#57d992');
  circle(c, 68, -11, 3.6, '#10222e'); circle(c, 69, -12, 1.3, '#fff');
  curve(c, 66, 3, 74, 7, 80, 2, '#1c6b45', 2.6);
  ellipse(c, -52, -16, 20, 9, '#3d9970', -0.7);
  c.restore();
  // Jellyfish (difference: pink -> blue).
  const jy = 118 + Math.sin(t * 1.8) * 6;
  const jCol = alt ? '#4da3ff' : '#ff7ac3';
  glow(c, 500, jy, 58, jCol + '44');
  c.beginPath(); c.arc(500, jy + 8, 34, Math.PI, 0); c.closePath();
  c.fillStyle = jCol; c.fill();
  ellipse(c, 500, jy - 8, 20, 13, 'rgba(255,255,255,.45)');
  for (let i = 0; i < 6; i++) {
    const x = 476 + i * 10;
    curve(c, x, jy + 10, x + Math.sin(t * 3 + i) * 8, jy + 34, x, jy + 58,
      jCol, 4.5);
  }
  circle(c, 490, jy - 2, 3.4, '#40203a'); circle(c, 510, jy - 2, 3.4, '#40203a');
  curve(c, 493, jy + 6, 500, jy + 10, 507, jy + 6, '#40203a', 2.4);
  // Fish school (difference: gold -> teal).
  const fCol = alt ? '#14d8c4' : '#ffd166';
  const fFin = alt ? '#0b8f83' : '#ff9f43';
  const school = [[352, 128, 1], [386, 112, 0.85], [414, 134, 0.95],
    [368, 156, 0.8], [404, 164, 0.75], [338, 158, 0.7]];
  for (const [x, y, s] of school) {
    fish(c, x + Math.sin(t * 2.2 + y) * 4, y, s, fCol, fFin, 1);
  }
  fish(c, 66, 262, 0.9, '#ff8fa3', '#e75480', 1);
  fish(c, 112, 292, 0.7, '#c8b6ff', '#8b5cf6', 1);
  fish(c, 548, 226, 0.85, '#7fe0a8', '#2fbf71', -1);
  // Seahorse (difference: present -> gone).
  if (!alt) {
    c.save(); c.translate(92, 382 + Math.sin(t * 2) * 4);
    curve(c, 0, -34, 20, -30, 16, -12, '#ffb454', 13);
    curve(c, 16, -12, -8, 4, 2, 22, '#ffb454', 14);
    curve(c, 2, 22, 22, 30, 12, 46, '#ff9f43', 9);
    poly(c, [[8, -38], [34, -30], [10, -22]], '#ff9f43');
    circle(c, 8, -30, 4, '#40260a');
    for (let i = 0; i < 4; i++) star(c, -4 + i * 5, -14 + i * 11, 5, '#ffe3a3');
    poly(c, [[-8, -16], [-26, -26], [-20, -4]], '#ff7ac3');
    c.restore();
  }
  // Seaweed, anemones and corals.
  for (let i = 0; i < 12; i++) {
    const x = 18 + i * 52 + R() * 18;
    curve(c, x, 520, x + Math.sin(t * 1.6 + i) * 12, 470, x + Math.sin(t * 1.6 + i + 1) * 16, 428,
      i % 2 ? '#1f9d63' : '#27c46b', 7);
  }
  coralBranch(c, 52, 512, 1.15, '#ff6b81', R);
  coralBranch(c, 196, 528, 0.9, '#ff9f43', R);
  coralBranch(c, 576, 520, 1.05, '#c86bfa', R);
  // Coral fan (difference: orange -> violet).
  c.save(); c.translate(538, 372);
  const fan = alt ? '#9b5de5' : '#ff8c42';
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.21;
    curve(c, 0, 0, Math.cos(a) * 34, Math.sin(a) * 34,
      Math.cos(a) * 58, Math.sin(a) * 58, fan, 5);
    circle(c, Math.cos(a) * 58, Math.sin(a) * 58, 5, fan);
  }
  for (let r = 20; r <= 52; r += 11) {
    c.beginPath(); c.arc(0, 0, r, -Math.PI * 0.86, -Math.PI * 0.14);
    c.strokeStyle = fan; c.lineWidth = 3; c.stroke();
  }
  c.restore();
  // Anemone with clownfish.
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU;
    curve(c, 150, 492, 150 + Math.cos(a) * 22, 492 + Math.sin(a) * 14 - 8,
      150 + Math.cos(a) * 34, 492 + Math.sin(a) * 20 - 12, '#ff7ac3', 6);
  }
  fish(c, 150 + Math.sin(t * 2.6) * 8, 466, 0.72, '#ff9f43', '#fff3e0', 1);
  // Amphora (difference: striped -> plain teal glaze).
  c.save(); c.translate(392, 384); c.rotate(0.16);
  jar(c, 0, 0, 62, 86, alt ? '#14b8a6' : '#c96f3b', alt ? '#0f766e' : '#8a4a24');
  if (!alt) {
    for (let i = 0; i < 3; i++) rr(c, -26, -14 + i * 15, 52, 6, 3, '#ffe3a3');
    star(c, 0, 4, 10, '#ffe3a3');
  }
  curve(c, -24, -34, -44, -16, -28, 4, alt ? '#0f766e' : '#8a4a24', 7);
  curve(c, 24, -34, 44, -16, 28, 4, alt ? '#0f766e' : '#8a4a24', 7);
  c.restore();
  // Treasure chest (difference: open with gold -> shut).
  c.save(); c.translate(474, 492);
  rr(c, -46, -16, 92, 44, 7, '#8a5a33');
  for (let i = 0; i < 3; i++) line(c, -46, -4 + i * 14, 46, -4 + i * 14, 'rgba(70,40,15,.5)', 3);
  rr(c, -7, -16, 14, 44, 3, '#5c7186');
  if (!alt) {
    glow(c, 0, -34, 56, 'rgba(255,209,102,.55)');
    for (let i = 0; i < 16; i++) {
      circle(c, -36 + R() * 72, -24 - R() * 14, 6 + R() * 4, '#ffd166');
    }
    star(c, -16, -34, 8, '#ff7ac3'); star(c, 14, -38, 7, '#2ee6c8');
    c.save(); c.translate(-46, -16); c.rotate(-0.85);
    rr(c, 0, -26, 92, 26, 10, '#a9713f');
    rr(c, 40, -26, 13, 26, 3, '#5c7186');
    c.restore();
  } else {
    c.beginPath(); c.arc(0, -14, 46, Math.PI, 0); c.closePath();
    c.fillStyle = '#a9713f'; c.fill();
    rr(c, -7, -58, 14, 44, 3, '#5c7186');
  }
  rr(c, -10, -22, 20, 24, 5, '#ffd166');
  circle(c, 0, -13, 4.5, '#8a5a33');
  c.restore();
  // Starfish (difference: orange -> pink) plus a plain one.
  const starfish = (x, y, r, col) => {
    star(c, x, y, r, col, -Math.PI / 2 + 0.2);
    circle(c, x, y, r * 0.3, 'rgba(255,255,255,.5)');
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + 0.2 + (i / 5) * TAU;
      circle(c, x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, 3.4, 'rgba(255,255,255,.75)');
    }
  };
  starfish(356, 508, 30, alt ? '#ff5d9e' : '#ff8c42');
  starfish(66, 540, 20, '#c86bfa');
  // Bubbles rising.
  for (let i = 0; i < 16; i++) {
    const x = (R() * 608 + Math.sin(t + i) * 6 + 608) % 608;
    const y = 560 - ((R() * 560 + t * (18 + i * 2)) % 560);
    circle(c, x, y, 3 + (i % 4) * 1.8, 'rgba(255,255,255,.28)');
    circle(c, x - 2, y - 2, 1.6, 'rgba(255,255,255,.8)');
  }
}

export function drawOasis(c, alt, t) {
  const R = rng(777001);
  c.fillStyle = grad(c, 0, 0, 0, 566, [
    [0, '#5b4b9e'], [0.32, '#c65d8f'], [0.58, '#ff9e5e'], [0.78, '#ffd98a'], [1, '#f7c873'],
  ]);
  c.fillRect(0, 0, 608, 566);
  for (let i = 0; i < 40; i++) {
    const y = R() * 150;
    circle(c, R() * 608, y, 1.8, `rgba(255,255,255,${0.75 - y / 220})`);
  }
  cloud(c, 330, 66, 0.9, 'rgba(255,190,180,.75)');
  cloud(c, 520, 108, 0.7, 'rgba(255,205,190,.7)');
  cloud(c, 210, 118, 0.62, 'rgba(255,180,190,.6)');
  // Sun (difference: gold disc -> pink disc).
  glow(c, 112, 92, 104, 'rgba(255,180,90,.5)');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU + t * 0.05;
    line(c, 112 + Math.cos(a) * 48, 92 + Math.sin(a) * 48,
      112 + Math.cos(a) * 62, 92 + Math.sin(a) * 62, '#ffcf5c', 6);
  }
  circle(c, 112, 92, 44, alt ? '#ff5d9e' : '#ffd166');
  circle(c, 112, 92, 35, alt ? '#ff8fb3' : '#ffe3a3');
  circle(c, 98, 86, 4.4, '#8a4a24'); circle(c, 126, 86, 4.4, '#8a4a24');
  curve(c, 100, 102, 112, 110, 124, 102, '#8a4a24', 3.4);
  ellipse(c, 90, 98, 7, 4.5, 'rgba(255,120,140,.65)');
  ellipse(c, 134, 98, 7, 4.5, 'rgba(255,120,140,.65)');
  bird(c, 268, 84, 1, '#3d2c5e'); bird(c, 312, 104, 0.8, '#3d2c5e');
  bird(c, 452, 62, 0.9, '#3d2c5e');
  // Dunes and distant palms.
  poly(c, [[0, 360], [150, 292], [330, 356], [608, 300], [608, 566], [0, 566]], '#eaa95e');
  poly(c, [[0, 430], [210, 368], [430, 428], [608, 392], [608, 566], [0, 566]], '#f2c078');
  c.fillStyle = grad(c, 0, 440, 0, 566, [[0, '#f7cf8f'], [1, '#e8b26a']]);
  c.fillRect(0, 452, 608, 114);
  for (let i = 0; i < 30; i++) {
    ellipse(c, R() * 608, 466 + R() * 92, 6 + R() * 10, 2.4, 'rgba(170,110,50,.3)');
  }
  // Oasis pool with reeds.
  ellipse(c, 362, 500, 118, 40, '#1fa8c9');
  ellipse(c, 362, 494, 104, 32, '#35c4dd');
  for (let i = 0; i < 7; i++) {
    curve(c, 292 + i * 22, 496, 306 + i * 22, 488, 322 + i * 22, 496,
      'rgba(255,255,255,.55)', 3);
  }
  for (const x of [252, 268, 462, 478]) {
    for (let i = 0; i < 4; i++) {
      curve(c, x + i * 5, 512, x + i * 5 - 6, 478, x + i * 5 + (i - 1.5) * 7, 452,
        '#1f9d63', 4.5);
    }
    rr(c, x + 6, 446, 8, 24, 4, '#8a5a33');
  }
  // Duck on the pool (difference: present -> gone).
  if (!alt) {
    c.save(); c.translate(362, 482 + Math.sin(t * 2.4) * 2.5);
    ellipse(c, 0, 8, 30, 7, 'rgba(255,255,255,.4)');
    ellipse(c, 0, 0, 27, 17, '#fff7e6');
    poly(c, [[-24, -4], [-40, -16], [-18, -14]], '#f2e3c8');
    circle(c, 22, -15, 13, '#fff7e6');
    poly(c, [[32, -17], [48, -12], [32, -7]], '#ff9f43');
    circle(c, 25, -18, 3.2, '#33241a');
    ellipse(c, -4, 0, 15, 9, '#f2e3c8', -0.25);
    c.restore();
  }
  // Big palms; right palm dates (difference: orange bunches -> gone).
  palm(c, 58, 470, 252, 42);
  const [px, py] = palm(c, 560, 486, 300, -34);
  if (!alt) {
    for (const dx of [-16, 14]) {
      for (let i = 0; i < 7; i++) {
        circle(c, px + dx + (i % 3 - 1) * 9, py + 28 + Math.floor(i / 3) * 13, 7.5, '#ff8c42');
      }
    }
  }
  palm(c, 486, 452, 196, 26, '#27c46b');
  // Bazaar tent with striped roof and flag (difference: flag -> gone).
  rr(c, 372, 300, 150, 128, 6, '#fff1d6');
  for (let i = 0; i < 5; i++) rr(c, 384 + i * 28, 300, 13, 128, 4, 'rgba(214,120,80,.28)');
  poly(c, [[356, 306], [447, 214], [538, 306]], '#e75480');
  for (let i = 0; i < 6; i++) {
    const x0 = 356 + i * 30.4;
    poly(c, [[x0, 306], [447, 214], [x0 + 15, 306]], i % 2 ? '#fff1d6' : '#e75480');
  }
  poly(c, [[356, 306], [538, 306], [522, 330], [372, 330]], '#c73e6d');
  for (let i = 0; i < 8; i++) circle(c, 378 + i * 20, 318, 5, '#ffd166');
  line(c, 447, 214, 447, 158, '#6b4423', 5);
  if (!alt) {
    poly(c, [[447, 158], [492, 170], [447, 186]], '#14b8a6');
    star(c, 462, 172, 7, '#fff1d6');
  }
  circle(c, 447, 154, 6, '#ffd166');
  // Tent doorway and crates of fruit.
  c.beginPath(); c.arc(447, 428, 34, Math.PI, 0); c.lineTo(481, 428);
  c.lineTo(413, 428); c.closePath(); c.fillStyle = '#5b3a5e'; c.fill();
  poly(c, [[413, 428], [413, 372], [447, 352], [447, 428]], '#ff8fb3');
  poly(c, [[481, 428], [481, 372], [447, 352], [447, 428]], '#e75480');
  for (const [x, col] of [[384, '#ff8c42'], [512, '#c86bfa']]) {
    rr(c, x - 24, 404, 48, 30, 4, '#a9713f');
    for (let i = 0; i < 6; i++) circle(c, x - 15 + (i % 3) * 15, 400 - Math.floor(i / 3) * 12, 8.5, col);
  }
  label(c, 'SPICES', 447, 342, 19, '#c73e6d');
  // Carpet stall: hanging carpet (difference: diamond -> stripes).
  line(c, 252, 238, 252, 428, '#6b4423', 7);
  line(c, 392, 238, 392, 428, '#6b4423', 7);
  line(c, 240, 238, 404, 238, '#6b4423', 7);
  rr(c, 272, 248, 100, 108, 5, '#b03060');
  rr(c, 280, 256, 84, 92, 4, '#d64570');
  if (!alt) {
    poly(c, [[322, 264], [356, 302], [322, 340], [288, 302]], '#ffd166');
    poly(c, [[322, 282], [340, 302], [322, 322], [304, 302]], '#14b8a6');
    star(c, 322, 302, 9, '#fff1d6');
  } else {
    for (let i = 0; i < 5; i++) rr(c, 284, 262 + i * 18, 76, 9, 4,
      i % 2 ? '#ffd166' : '#14b8a6');
  }
  for (let i = 0; i < 9; i++) line(c, 278 + i * 11, 356, 278 + i * 11, 372, '#ffd166', 3.4);
  rr(c, 262, 392, 54, 16, 7, '#14b8a6');
  rr(c, 262, 408, 54, 16, 7, '#e75480');
  rr(c, 330, 392, 54, 16, 7, '#ffd166');
  rr(c, 330, 408, 54, 16, 7, '#8b5cf6');
  label(c, 'CARPETS', 346, 228, 17, '#fff1d6');
  // String lights and one big lantern (difference: pink -> blue).
  stringLights(c, 96, 196, 252, 238, 44, ['#ffd166', '#ff7ac3', '#2ee6c8'], t, 9);
  stringLights(c, 392, 238, 540, 200, 40, ['#ff7ac3', '#ffd166', '#7fe0a8'], t, 9);
  line(c, 252, 212, 252, 188, '#3d2c5e', 3);
  const lCol = alt ? '#4da3ff' : '#ff5d9e';
  glow(c, 252, 212, 46, lCol + '55');
  ellipse(c, 252, 212, 24, 27, lCol);
  for (let i = -2; i <= 2; i++) {
    curve(c, 252 + i * 9, 188, 252 + i * 13, 212, 252 + i * 9, 236,
      'rgba(90,20,60,.4)', 2.6);
  }
  rr(c, 240, 182, 24, 8, 3, '#ffd166');
  line(c, 252, 239, 252, 256, '#ffd166', 4);
  star(c, 252, 212, 10, '#fff1d6');
  bunting(c, 58, 300, 240, 262, 40, ['#e75480', '#ffd166', '#14b8a6', '#8b5cf6'], 8);
  // Camel with saddle blanket (difference: red -> teal).
  c.save(); c.translate(148, 418); c.scale(0.92, 0.92);
  ellipse(c, 6, 74, 78, 11, 'rgba(150,95,40,.35)');
  for (const [x, bend] of [[-46, 4], [-28, -3], [38, -4], [56, 3]]) {
    line(c, x, 22, x + bend, 58, '#c98d4e', 13);
    line(c, x + bend, 58, x + bend, 76, '#b57a3e', 10);
    ellipse(c, x + bend + 3, 78, 9, 4.5, '#8a5a33');
  }
  ellipse(c, 0, 0, 72, 38, '#dda15e');
  ellipse(c, -8, -34, 34, 26, '#dda15e');
  curve(c, 58, -18, 86, -52, 92, -84, '#dda15e', 24);
  ellipse(c, 98, -88, 24, 15, '#e8b26a', 0.25);
  ellipse(c, 118, -80, 13, 9, '#f2c078', 0.3);
  circle(c, 94, -94, 4, '#33241a');
  poly(c, [[82, -100], [76, -116], [92, -106]], '#c98d4e');
  curve(c, 108, -72, 116, -68, 122, -72, '#8a5a33', 3);
  curve(c, -70, -8, -88, 22, -80, 48, '#c98d4e', 8);
  circle(c, -80, 52, 8, '#8a5a33');
  rr(c, -42, -46, 68, 40, 8, alt ? '#0f766e' : '#c62f4d');
  rr(c, -42, -46, 68, 11, 5, '#ffd166');
  for (let i = 0; i < 4; i++) poly(c, [[-34 + i * 17, -16], [-26 + i * 17, -16], [-30 + i * 17, -2]], '#ffd166');
  for (let i = 0; i < 6; i++) line(c, -38 + i * 13, -6, -38 + i * 13, 8, '#ffd166', 3.4);
  rr(c, -30, -62, 44, 18, 7, '#8a5a33');
  circle(c, -8, -70, 9, '#ffd166');
  c.restore();
  // Big storage jars (difference: teal jar -> violet).
  jar(c, 502, 432, 58, 82, alt ? '#8b5cf6' : '#14b8a6', '#ffd166');
  jar(c, 548, 452, 42, 60, '#e75480', '#fff1d6');
  jar(c, 462, 458, 36, 50, '#ff9f43', '#8a4a24');
  // Goat (difference: present -> gone).
  if (!alt) {
    c.save(); c.translate(92, 502);
    ellipse(c, 0, 34, 40, 7, 'rgba(150,95,40,.35)');
    for (const x of [-22, -10, 16, 28]) line(c, x, 12, x, 34, '#e8e0d0', 8);
    ellipse(c, 0, 0, 38, 22, '#fff7e6');
    circle(c, 40, -16, 15, '#fff7e6');
    ellipse(c, 52, -8, 10, 7, '#f2e3c8');
    curve(c, 34, -28, 22, -42, 12, -36, '#c9a86a', 5.5);
    curve(c, 42, -30, 36, -46, 26, -44, '#c9a86a', 5.5);
    ellipse(c, 30, -12, 10, 5, '#f2c8d8', 0.7);
    circle(c, 44, -19, 3.2, '#33241a');
    poly(c, [[46, 0], [52, 14], [40, 8]], '#e8e0d0');
    rr(c, 26, -6, 12, 9, 4, '#e75480');
    circle(c, 32, 6, 5, '#ffd166');
    curve(c, -36, -8, -48, -20, -42, -30, '#fff7e6', 8);
    c.restore();
  }
  // Grass tufts and flowers in the sand.
  for (let i = 0; i < 16; i++) {
    const x = 16 + R() * 576, y = 470 + R() * 84;
    for (let j = -1; j <= 1; j++) {
      curve(c, x, y, x + j * 6, y - 12, x + j * 10, y - 20, '#2fbf71', 3.4);
    }
    if (i % 3 === 0) flower(c, x + 12, y - 6, 6, '#ff8fb3', '#ffd166', 5);
  }
}
