// Twin Vistas — the two outdoor scenes: Sunken Temple Reef and Oasis
// Bazaar. Each painter receives the panel context already translated to
// panel space, an `alt` flag for the right-hand twin, and the gentle
// animation clock t. The seeded RNG resets per panel, and the alt branch
// never consumes randomness differently, so the twins match exactly
// except for the listed differences.

import {
  TAU, rng, grad, rr, circ, ell, poly, line, curve, glow, star, sparkle,
  label, cloud, leaf, flower, fish, bird, bunting, stringLights, palm,
  coralBranch, jar, face,
} from './art.js';

/* ---------------- Sunken Temple Reef ---------------- */

function turtle(c, x, y, shell, t) {
  const bob = Math.sin(t * 1.1) * 5;
  c.save(); c.translate(x, y + bob); c.rotate(Math.sin(t * 0.9) * 0.05);
  ell(c, -38, 22, 24, 10, '#2f9e7d', 0.7);           // rear flipper
  ell(c, 34, 26, 26, 10, '#35b18c', 0.5);            // front flipper
  ell(c, 52, -8, 17, 14, '#57c79b');                 // head
  circ(c, 58, -13, 3.4, '#12303a');
  circ(c, 59, -14, 1.2, '#fff');
  curve(c, 58, -2, 64, 1, 68, -3, '#12303a', 2.2);
  ell(c, 62, 0, 5, 3.4, 'rgba(255,140,160,0.6)');
  ell(c, 0, 0, 52, 38, shell);                       // shell
  ell(c, 0, 4, 44, 30, 'rgba(255,255,255,0.16)');
  // hexagon scutes
  const scutes = [[0, -6], [-24, -14], [24, -14], [-24, 12], [24, 12], [0, 20], [-44, 0], [44, 0]];
  for (const [sx, sy] of scutes) {
    c.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * TAU) / 6 + 0.52;
      const px = sx + Math.cos(a) * 13, py = sy + Math.sin(a) * 11;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath();
    c.fillStyle = 'rgba(255,255,255,0.20)'; c.fill();
    c.strokeStyle = 'rgba(10,40,45,0.45)'; c.lineWidth = 2; c.stroke();
  }
  ell(c, -6, 30, 38, 10, '#f4e3b2');                 // belly rim
  c.restore();
}

function jellyfish(c, x, y, col, t) {
  const bob = Math.sin(t * 1.4 + 2) * 6;
  c.save(); c.translate(x, y + bob);
  glow(c, 0, 0, 58, col, 0.4);
  for (let i = 0; i < 6; i++) {                       // tentacles
    const tx = -26 + i * 10.5;
    const sway = Math.sin(t * 2 + i * 1.3) * 7;
    curve(c, tx, 12, tx + sway, 38, tx - sway * 0.6, 64, col, 4.5);
  }
  c.beginPath();                                      // bell
  c.arc(0, 8, 36, Math.PI, 0);
  c.quadraticCurveTo(30, 20, 18, 14);
  c.quadraticCurveTo(9, 22, 0, 14);
  c.quadraticCurveTo(-9, 22, -18, 14);
  c.quadraticCurveTo(-30, 20, -36, 8);
  c.closePath(); c.fillStyle = col; c.fill();
  ell(c, -12, -14, 14, 8, 'rgba(255,255,255,0.5)', -0.5);
  for (const [dx, dy] of [[-20, -4], [16, -18], [24, 2], [-4, -24]]) {
    circ(c, dx, dy, 4.5, 'rgba(255,255,255,0.55)');
  }
  face(c, 0, -2, 0.85);
  c.restore();
}

function seahorse(c, x, y, t) {
  const bob = Math.sin(t * 1.6 + 1) * 4;
  c.save(); c.translate(x, y + bob); c.rotate(Math.sin(t * 1.2) * 0.06);
  // curled tail
  c.beginPath(); c.arc(-2, 34, 13, Math.PI * 0.4, Math.PI * 2.15);
  c.strokeStyle = '#f08c2e'; c.lineWidth = 9; c.lineCap = 'round'; c.stroke();
  // belly body
  c.beginPath();
  c.moveTo(-4, -34);
  c.bezierCurveTo(18, -22, 20, 8, 8, 28);
  c.bezierCurveTo(0, 40, -16, 38, -18, 22);
  c.bezierCurveTo(-20, 2, -16, -24, -4, -34);
  c.closePath(); c.fillStyle = '#ffa53e'; c.fill();
  ell(c, 4, 4, 9, 20, '#ffd08a', 0.15);
  for (let i = 0; i < 5; i++) {                       // ridges
    curve(c, -15, -22 + i * 12, 0, -18 + i * 12, 14, -20 + i * 12,
      'rgba(160,80,10,0.5)', 2.4);
  }
  poly(c, [[-16, -8], [-34, -18], [-30, 4], [-16, 8]], '#ffcf5c'); // dorsal fin
  // head + snout
  ell(c, 2, -40, 14, 12, '#ffa53e');
  rr(c, 12, -45, 22, 8, 4); c.fillStyle = '#f08c2e'; c.fill();
  circ(c, 6, -44, 3.2, '#33200c');
  circ(c, 7, -45, 1.1, '#fff');
  for (let i = 0; i < 4; i++) {                       // coronet spikes
    poly(c, [[-12 + i * 7, -48], [-8 + i * 7, -60], [-4 + i * 7, -48]], '#f08c2e');
  }
  ell(c, 12, -34, 4.6, 3, 'rgba(255,120,150,0.6)');
  c.restore();
}

function idol(c, alt, t) {
  // temple platform + steps
  poly(c, [[150, 566], [188, 452], [420, 452], [458, 566]], '#7d8b8a');
  poly(c, [[188, 452], [420, 452], [438, 492], [170, 492]], '#93a5a2');
  poly(c, [[170, 492], [438, 492], [458, 566], [150, 566]], '#6d7d7c');
  for (let i = 0; i < 4; i++) {
    line(c, 196 + i * 58, 458, 188 + i * 58, 560, 'rgba(20,50,55,0.35)', 3);
  }
  rr(c, 252, 520, 104, 16, 4); c.fillStyle = '#a7bab5'; c.fill();
  rr(c, 262, 500, 84, 16, 4); c.fillStyle = '#b8c9c3'; c.fill();
  // columns: left whole, right broken
  const column = (x, h, broken) => {
    rr(c, x - 17, 452 - h, 34, h, 5); c.fillStyle = '#9db3ad'; c.fill();
    for (let i = -1; i <= 1; i++) {
      line(c, x + i * 10, 458 - h, x + i * 10, 446, 'rgba(25,60,62,0.4)', 3);
    }
    rr(c, x - 22, 440, 44, 14, 4); c.fillStyle = '#87a29b'; c.fill();
    if (!broken) {
      rr(c, x - 23, 452 - h - 16, 46, 17, 4); c.fillStyle = '#87a29b'; c.fill();
      rr(c, x - 18, 452 - h - 27, 36, 12, 4); c.fillStyle = '#9db3ad'; c.fill();
    } else {
      poly(c, [[x - 17, 452 - h], [x - 4, 452 - h - 13], [x + 8, 452 - h - 4],
        [x + 17, 452 - h - 11], [x + 17, 452 - h]], '#a7bab5');
    }
    leaf(c, x - 14, 452 - h + 26, 30, 2.5, '#2e9e7b');
    leaf(c, x + 12, 452 - h + 60, 26, 0.7, '#37b48a');
  };
  column(196, 218, false);
  column(412, 128, true);
  poly(c, [[428, 452], [452, 452], [444, 424], [434, 430]], '#93a5a2'); // fallen chunk
  // the great stone head
  c.save(); c.translate(304, 316);
  ell(c, 0, 128, 86, 16, 'rgba(8,40,48,0.35)');
  rr(c, -66, 92, 132, 34, 8); c.fillStyle = '#7d948e'; c.fill();
  c.beginPath();                                      // head block
  c.moveTo(-62, 96);
  c.bezierCurveTo(-74, 10, -66, -84, -34, -112);
  c.bezierCurveTo(-8, -130, 34, -128, 52, -104);
  c.bezierCurveTo(72, -70, 68, 30, 58, 96);
  c.closePath(); c.fillStyle = '#8fa8a1'; c.fill();
  c.save(); c.clip();
  ell(c, -34, -52, 40, 78, 'rgba(255,255,255,0.20)', 0.2);
  ell(c, 48, 40, 34, 84, 'rgba(18,60,60,0.25)', -0.15);
  for (const [mx, my, mr] of [[-48, -88, 16], [40, -96, 13], [-56, 30, 12], [52, 74, 15], [-20, 88, 12]]) {
    ell(c, mx, my, mr, mr * 0.55, 'rgba(46,160,110,0.65)');
  }
  c.restore();
  // headdress ridges
  for (let i = 0; i < 4; i++) {
    curve(c, -52 + i * 4, -92 + i * 15, 0, -118 + i * 15, 52 - i * 4, -92 + i * 15,
      'rgba(25,60,62,0.5)', 5);
  }
  circ(c, 0, -104, 11, '#2ee6c8');
  circ(c, 0, -104, 6, '#0e7d72');
  // brow, nose, mouth
  curve(c, -52, -38, 0, -54, 52, -38, '#6d8a83', 13);
  poly(c, [[-11, -18], [11, -18], [16, 30], [-16, 30]], '#7d948e');
  ell(c, 0, 34, 17, 8, '#6d8a83');
  circ(c, -8, 34, 3.4, 'rgba(15,45,48,0.8)');
  circ(c, 8, 34, 3.4, 'rgba(15,45,48,0.8)');
  rr(c, -30, 58, 60, 13, 6); c.fillStyle = '#5d7a73'; c.fill();
  for (let i = 0; i < 4; i++) line(c, -18 + i * 12, 59, -18 + i * 12, 70, 'rgba(15,45,48,0.6)', 3);
  ell(c, -50, 6, 12, 26, '#7d948e');                  // ears
  ell(c, 52, 6, 12, 26, '#7d948e');
  circ(c, -52, 30, 6, '#ffcf5c');
  circ(c, 54, 30, 6, '#ffcf5c');
  // gem eyes — the difference (panel y 292 = head-local y -24)
  const eyeCol = alt ? '#ff4757' : '#2ee6c8';
  const pulse = 0.5 + Math.sin(t * 2.4) * 0.14;
  glow(c, -30, -24, 30, eyeCol, pulse);
  glow(c, 30, -24, 30, eyeCol, pulse);
  ell(c, -30, -24, 15, 10, '#173f42');
  ell(c, 30, -24, 15, 10, '#173f42');
  circ(c, -30, -24, 7.5, eyeCol);
  circ(c, 30, -24, 7.5, eyeCol);
  circ(c, -32.5, -27, 2.4, '#ffffff');
  circ(c, 27.5, -27, 2.4, '#ffffff');
  c.restore();
}

function amphora(c, x, y, alt) {
  c.save(); c.translate(x, y);
  ell(c, 0, 42, 30, 7, 'rgba(8,40,48,0.35)');
  c.beginPath();
  c.moveTo(-10, -40);
  c.bezierCurveTo(-30, -28, -34, 6, -24, 28);
  c.bezierCurveTo(-15, 44, 15, 44, 24, 28);
  c.bezierCurveTo(34, 6, 30, -28, 10, -40);
  c.closePath();
  c.fillStyle = alt ? '#1f9d9d' : '#d97b4a'; c.fill();
  c.save(); c.clip();
  if (!alt) {                                          // striped terracotta
    c.fillStyle = '#b85a30'; c.fillRect(-36, -16, 72, 9);
    c.fillRect(-36, 8, 72, 9);
    c.fillStyle = '#f4d9a0'; c.fillRect(-36, -4, 72, 5);
    for (let i = -2; i <= 2; i++) {
      poly(c, [[i * 14, 20], [i * 14 + 6, 29], [i * 14, 38], [i * 14 - 6, 29]], '#f4d9a0');
    }
  } else {                                             // plain teal glaze
    ell(c, -12, -2, 10, 32, 'rgba(255,255,255,0.35)', 0.2);
    c.fillStyle = 'rgba(10,80,85,0.5)'; c.fillRect(-36, 26, 72, 6);
  }
  ell(c, -14, -8, 7, 26, 'rgba(255,255,255,0.30)', 0.25);
  c.restore();
  curve(c, -12, -36, -34, -30, -28, -8, alt ? '#177d7d' : '#b85a30', 7);
  curve(c, 12, -36, 34, -30, 28, -8, alt ? '#177d7d' : '#b85a30', 7);
  rr(c, -14, -48, 28, 11, 5); c.fillStyle = alt ? '#177d7d' : '#b85a30'; c.fill();
  ell(c, 0, -48, 13, 4.5, 'rgba(20,30,35,0.7)');
  c.restore();
}

function chest(c, x, y, alt, t) {
  c.save(); c.translate(x, y);
  ell(c, 0, 44, 52, 9, 'rgba(8,40,48,0.4)');
  if (!alt) {                                          // open, spilling gold
    glow(c, 0, -18, 62, '#ffcf5c', 0.45 + Math.sin(t * 3) * 0.08);
    rr(c, -46, -58, 92, 34, 10); c.fillStyle = '#7a4a26'; c.fill();
    rr(c, -46, -58, 92, 12, 6); c.fillStyle = '#96602f'; c.fill();
    for (let i = -1; i <= 1; i++) {
      rr(c, i * 34 - 5, -58, 10, 34, 3); c.fillStyle = '#c9a13b'; c.fill();
    }
    ell(c, 0, -22, 46, 15, '#ffd964');
    const R = rng(77);
    for (let i = 0; i < 26; i++) {
      const gx = -40 + R() * 80, gy = -30 + R() * 16;
      circ(c, gx, gy, 5.5, i % 3 ? '#ffcf5c' : '#ffe89a');
      circ(c, gx - 1.5, gy - 1.5, 1.8, '#fff6d8');
    }
    for (const [gx, gy, col] of [[-24, -30, '#ff5d8f'], [4, -36, '#4dd8ff'], [26, -28, '#7dff8a'], [-2, -24, '#c792ff']]) {
      poly(c, [[gx, gy - 8], [gx + 7, gy], [gx, gy + 8], [gx - 7, gy]], col);
      sparkle(c, gx + 8, gy - 8, 6, '#ffffff', 0.9);
    }
    for (const [gx, gy] of [[-52, 40], [-38, 46], [48, 42], [34, 48]]) {
      circ(c, gx, gy, 6, '#ffcf5c');
    }
  }
  rr(c, -48, -20, 96, 62, 8); c.fillStyle = '#8a5527'; c.fill();
  for (let i = 0; i < 3; i++) {
    line(c, -48, -2 + i * 18, 48, -2 + i * 18, 'rgba(50,28,10,0.45)', 3);
  }
  if (alt) {                                           // shut lid
    c.beginPath();
    c.moveTo(-48, -18);
    c.quadraticCurveTo(0, -56, 48, -18);
    c.closePath(); c.fillStyle = '#96602f'; c.fill();
    curve(c, -48, -18, 0, -56, 48, -18, '#7a4a26', 4);
  }
  for (let i = -1; i <= 1; i++) {
    rr(c, i * 34 - 5, -20, 10, 62, 3); c.fillStyle = '#c9a13b'; c.fill();
    circ(c, i * 34, 34, 3, '#8a6d1f');
  }
  rr(c, -11, -26, 22, 26, 5); c.fillStyle = '#e8c85a'; c.fill();  // lock
  circ(c, 0, -16, 5, '#7a5a14');
  rr(c, -2.5, -14, 5, 9, 2); c.fillStyle = '#7a5a14'; c.fill();
  c.restore();
}

export function drawReef(c, alt, t) {
  const R = rng(1207);
  c.fillStyle = grad(c, 0, 0, 0, 566, [[0, '#1288a8'], [0.45, '#0b6d96'], [1, '#074a74']]);
  c.fillRect(0, 0, 608, 566);
  // god rays
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 6; i++) {
    const x = 30 + i * 105 + Math.sin(t * 0.4 + i) * 8;
    poly(c, [[x, 0], [x + 44, 0], [x + 128, 470], [x + 40, 470]],
      'rgba(140,255,230,0.10)');
  }
  c.restore();
  // distant ruins + plankton
  c.fillStyle = 'rgba(10,80,105,0.55)';
  for (const [x, h] of [[24, 150], [66, 105], [540, 170], [578, 120]]) {
    rr(c, x, 470 - h, 26, h, 6); c.fill();
    rr(c, x - 5, 462 - h, 36, 12, 4); c.fill();
  }
  for (let i = 0; i < 70; i++) {
    circ(c, R() * 608, R() * 460, 1 + R() * 2, 'rgba(200,255,245,0.35)');
  }
  // sandy floor
  c.beginPath();
  c.moveTo(0, 486);
  c.bezierCurveTo(140, 462, 300, 492, 440, 476);
  c.bezierCurveTo(520, 468, 570, 480, 608, 474);
  c.lineTo(608, 566); c.lineTo(0, 566); c.closePath();
  c.fillStyle = grad(c, 0, 460, 0, 566, [[0, '#f2d492'], [1, '#d9a95e']]);
  c.fill();
  for (let i = 0; i < 46; i++) {                       // shells + pebbles
    const x = R() * 608, y = 492 + R() * 66;
    ell(c, x, y, 4 + R() * 6, 3 + R() * 3.4,
      ['#fff1d6', '#ffb7c9', '#c9b8ff', '#a8e6dd'][i % 4]);
  }
  for (let i = 0; i < 9; i++) {                        // ripple lines
    curve(c, 20 + R() * 520, 500 + R() * 52, 70 + R() * 520, 494 + R() * 52,
      130 + R() * 460, 502 + R() * 52, 'rgba(170,120,55,0.4)', 2.4);
  }

  idol(c, alt, t);
  amphora(c, 392, 384, alt);
  chest(c, 474, 478, alt, t);

  turtle(c, 150, 150, alt ? '#8b5fd6' : '#2e9e6b', t);
  jellyfish(c, 500, 118, alt ? '#4da3ff' : '#ff7fb0', t);
  // fish school
  const fishCol = alt ? '#2ec4b6' : '#ffc53d';
  const school = [[-38, -16, 0.8], [-6, -26, 0.95], [28, -14, 0.85],
    [-24, 12, 0.9], [10, 6, 1.05], [40, 18, 0.75]];
  school.forEach(([dx, dy, s], i) => {
    fish(c, 382 + dx + Math.sin(t * 1.8 + i * 1.4) * 4,
      142 + dy + Math.cos(t * 2.1 + i) * 3, s, fishCol, 1);
  });
  fish(c, 250, 84, 0.7, '#ff8fb3', 1);
  fish(c, 84, 262, 0.75, '#ffd964', -1);
  fish(c, 556, 238, 0.65, '#7dffce', -1);

  if (!alt) seahorse(c, 92, 382, t);
  else {                                               // a tuft of grass remains
    for (let i = 0; i < 5; i++) {
      curve(c, 78 + i * 7, 428, 74 + i * 8, 402, 70 + i * 10, 382,
        '#2e9e7b', 4);
    }
  }

  // coral fan
  c.save(); c.translate(538, 332);
  const fanCol = alt ? '#9b5de5' : '#ff8c42';
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.21;
    curve(c, 0, 62, Math.cos(a) * 34, 62 + Math.sin(a) * 52,
      Math.cos(a) * 58, 62 + Math.sin(a) * 104, fanCol, 5);
  }
  for (let ring = 1; ring <= 3; ring++) {
    c.beginPath();
    c.arc(0, 62, ring * 32, Math.PI * 1.18, Math.PI * 1.82);
    c.strokeStyle = fanCol; c.lineWidth = 3; c.globalAlpha = 0.75; c.stroke();
    c.globalAlpha = 1;
  }
  poly(c, [[-16, 74], [16, 74], [8, 52], [-8, 52]], '#6d7d7c');
  c.restore();

  // starfish
  c.save(); c.translate(356, 508); c.rotate(0.35);
  star(c, 0, 0, 30, alt ? '#ff7fb0' : '#ff8c42', 5);
  star(c, 0, 0, 19, alt ? '#ffa4c4' : '#ffab6b', 5);
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * TAU) / 5;
    circ(c, Math.cos(a) * 17, Math.sin(a) * 17, 3, 'rgba(255,255,255,0.8)');
  }
  face(c, 0, 0, 0.62);
  c.restore();
  star(c, 118, 532, 17, '#c792ff', 5, 0.4);
  star(c, 548, 536, 15, '#ffd964', 5, -0.3);

  // anemone + clownfish, lower left
  c.save(); c.translate(168, 508);
  for (let i = 0; i < 16; i++) {
    const a = Math.PI + (i / 15) * Math.PI;
    const sway = Math.sin(t * 2 + i) * 4;
    curve(c, Math.cos(a) * 16, 8, Math.cos(a) * 30 + sway, -14,
      Math.cos(a) * 38 + sway * 1.6, -30, i % 2 ? '#ff7fb0' : '#c792ff', 6);
    circ(c, Math.cos(a) * 38 + sway * 1.6, -30, 4.4, '#ffd1e8');
  }
  ell(c, 0, 14, 34, 14, '#8b5fd6');
  fish(c, 6 + Math.sin(t * 1.7) * 8, -22, 0.72, '#ff8c42', 1, '#ffffff');
  c.restore();

  // seaweed + coral branches framing the panel
  const weed = (x, h, col) => {
    for (let i = 0; i < 4; i++) {
      const sway = Math.sin(t * 1.3 + x * 0.05 + i) * 9;
      curve(c, x + i * 9 - 14, 566, x + i * 9 - 20 + sway, 566 - h * 0.55,
        x + i * 9 - 12 + sway * 1.7, 566 - h, col, 7);
    }
  };
  weed(36, 150, '#1f9d63'); weed(584, 170, '#178a5c');
  weed(128, 84, '#37b48a'); weed(486, 70, '#2e9e7b');
  coralBranch(c, 58, 552, 1.05, '#ff5d8f', rng(41));
  coralBranch(c, 556, 556, 0.9, '#ff8c42', rng(43));
  coralBranch(c, 238, 560, 0.62, '#c792ff', rng(47));
  for (const [x, y, col] of [[96, 540, '#ffd964'], [516, 520, '#ff7fb0'], [292, 544, '#4dd8ff']]) {
    flower(c, x, y, 11, col, '#fff3c4', 6);
  }
  // rising bubbles
  const B = rng(99);
  for (let i = 0; i < 26; i++) {
    const bx = B() * 608;
    const by = 566 - ((B() * 566 + t * (16 + B() * 22)) % 566);
    const br = 2.5 + B() * 5;
    c.beginPath(); c.arc(bx, by, br, 0, TAU);
    c.strokeStyle = 'rgba(220,255,250,0.75)'; c.lineWidth = 1.6; c.stroke();
    circ(c, bx - br * 0.35, by - br * 0.35, br * 0.28, 'rgba(255,255,255,0.9)');
  }
}

/* ---------------- Oasis Bazaar ---------------- */

function camel(c, alt, t) {
  c.save(); c.translate(148, 418); c.scale(0.92, 0.92);
  ell(c, 0, 96, 86, 12, 'rgba(120,60,20,0.30)');
  const hide = '#d99a55', dark = '#b97c3c';
  // legs
  for (const [lx, bend] of [[-52, 4], [-34, -4], [44, -4], [62, 5]]) {
    line(c, lx, 34, lx + bend, 66, dark, 13);
    line(c, lx + bend, 66, lx + bend * 0.4, 94, hide, 10);
    ell(c, lx + bend * 0.4 + 4, 96, 10, 5, dark);
  }
  curve(c, -76, -16, -92, 22, -84, 52, dark, 7);       // tail
  circ(c, -84, 56, 7, '#8a5a28');
  ell(c, 0, 6, 80, 42, hide);                          // body
  ell(c, -6, 20, 66, 28, '#e8b06e');
  ell(c, -2, -34, 40, 30, hide);                       // hump
  // saddle blanket — the difference (panel 140,394)
  c.save(); c.translate(-8, -26);
  poly(c, [[-42, -16], [42, -16], [36, 30], [-36, 30]], alt ? '#12948f' : '#d63b4f');
  poly(c, [[-42, -16], [42, -16], [40, -4], [-40, -4]], '#ffcf5c');
  for (let i = -2; i <= 2; i++) {
    poly(c, [[i * 16, 2], [i * 16 + 7, 12], [i * 16, 22], [i * 16 - 7, 12]],
      '#fdf3e0');
  }
  for (let i = 0; i < 7; i++) line(c, -34 + i * 11, 30, -34 + i * 11, 40, '#ffcf5c', 3.4);
  rr(c, -24, -30, 48, 16, 7); c.fillStyle = '#7a4a26'; c.fill();
  c.restore();
  // neck + head reaching toward the stalls
  c.beginPath();
  c.moveTo(52, -6);
  c.bezierCurveTo(84, -34, 92, -74, 88, -104);
  c.lineTo(114, -100);
  c.bezierCurveTo(112, -58, 96, -14, 76, 22);
  c.closePath(); c.fillStyle = hide; c.fill();
  curve(c, 60, 2, 88, -44, 92, -96, 'rgba(140,90,35,0.55)', 5);
  c.save(); c.translate(104, -108); c.rotate(0.22);
  ell(c, 0, 0, 27, 16, hide);
  ell(c, 22, 6, 15, 10, '#e8b06e');
  circ(c, 30, 3, 2.6, '#6b4423');
  curve(c, 16, 13, 26, 16, 34, 11, '#6b4423', 2.6);
  circ(c, -2, -6, 4, '#33200c');
  circ(c, -1, -7.4, 1.4, '#fff');
  line(c, -8, -12, -13, -20, '#33200c', 2.6);
  poly(c, [[-20, -10], [-30, -24], [-12, -20]], dark);  // ear
  ell(c, 6, 6, 6, 4, 'rgba(255,120,150,0.55)');
  c.restore();
  // halter + bell
  curve(c, 88, -92, 104, -82, 122, -92, '#d63b4f', 5);
  circ(c, 104, -76 + Math.sin(t * 2.2) * 1.6, 6.5, '#ffcf5c');
  circ(c, 104, -73 + Math.sin(t * 2.2) * 1.6, 2.2, '#b8860b');
  c.restore();
}

function goat(c, x, y) {
  c.save(); c.translate(x, y);
  ell(c, 0, 44, 46, 8, 'rgba(120,60,20,0.30)');
  for (const lx of [-26, -14, 18, 30]) {
    line(c, lx, 14, lx, 40, '#e8e0d0', 8);
    rr(c, lx - 5, 38, 11, 7, 3); c.fillStyle = '#8a7a66'; c.fill();
  }
  ell(c, 0, 0, 42, 26, '#fdf6ea');
  ell(c, -8, 8, 30, 16, '#f0e4cf');
  poly(c, [[-40, -12], [-54, -26], [-34, -24]], '#fdf6ea'); // tail
  c.save(); c.translate(42, -22); c.rotate(0.15);
  ell(c, 0, 0, 19, 14, '#fdf6ea');
  ell(c, 15, 6, 11, 8, '#f0e4cf');
  circ(c, 22, 4, 2, '#6b5a48');
  circ(c, 2, -5, 3.2, '#33291c');
  circ(c, 3, -6, 1.1, '#fff');
  curve(c, -6, -12, -20, -26, -30, -20, '#c9b48f', 5.5);   // horns
  curve(c, 0, -14, -12, -30, -24, -27, '#c9b48f', 5);
  ell(c, -12, -4, 9, 5, '#f0e4cf', -0.6);                   // ear
  poly(c, [[10, 12], [16, 12], [13, 24]], '#e8dcc4');       // beard
  ell(c, 8, 4, 5, 3.4, 'rgba(255,120,150,0.55)');
  c.restore();
  circ(c, 34, 2, 6, '#ffcf5c');                             // bell
  c.restore();
}

function duck(c, x, y, t) {
  const bob = Math.sin(t * 2 + 1) * 3;
  c.save(); c.translate(x, y + bob);
  ell(c, 0, 16, 34, 6, 'rgba(20,90,110,0.35)');
  poly(c, [[-26, -2], [-42, -14], [-36, 4]], '#f4f0e4');
  ell(c, 0, 2, 32, 19, '#ffffff');
  ell(c, -4, 0, 20, 12, '#e8e2d2', -0.25);                  // wing
  curve(c, -20, 2, -4, 10, 12, 4, 'rgba(150,140,120,0.7)', 2.6);
  circ(c, 26, -18, 14, '#ffffff');
  ell(c, 42, -13, 11, 6, '#ff9f2e');                        // bill
  circ(c, 29, -22, 3, '#26303c');
  circ(c, 30, -23, 1.1, '#fff');
  ell(c, 20, -12, 5.4, 3.6, 'rgba(255,120,150,0.6)');
  curve(c, 18, -30, 24, -38, 32, -34, '#e8e2d2', 4);        // crest tuft
  c.restore();
}

export function drawOasis(c, alt, t) {
  const R = rng(2209);
  c.fillStyle = grad(c, 0, 0, 0, 566,
    [[0, '#5b3a8e'], [0.34, '#c24e7d'], [0.62, '#f2824f'], [1, '#ffc46b']]);
  c.fillRect(0, 0, 608, 566);
  for (let i = 0; i < 42; i++) {                       // early stars up top
    const y = R() * 150;
    sparkle(c, R() * 608, y, 2 + R() * 3, '#ffe9f4', 0.75 - y / 260);
  }
  bird(c, 330, 66, 1, 'rgba(60,30,80,0.8)');
  bird(c, 372, 88, 0.8, 'rgba(60,30,80,0.8)');
  bird(c, 452, 52, 0.9, 'rgba(60,30,80,0.8)');
  cloud(c, 430, 108, 0.85, 'rgba(255,190,190,0.55)');
  cloud(c, 70, 196, 0.7, 'rgba(255,170,180,0.45)');

  // smiling sun — disc colour is the difference
  c.save(); c.translate(112, 92);
  glow(c, 0, 0, 92, alt ? '#ff7fb0' : '#ffcf5c', 0.55);
  c.save(); c.rotate(t * 0.05);
  for (let i = 0; i < 12; i++) {
    const a = (i * TAU) / 12;
    poly(c, [[Math.cos(a - 0.1) * 50, Math.sin(a - 0.1) * 50],
      [Math.cos(a) * 70, Math.sin(a) * 70],
      [Math.cos(a + 0.1) * 50, Math.sin(a + 0.1) * 50]],
      alt ? '#ff9ec2' : '#ffb84d');
  }
  c.restore();
  circ(c, 0, 0, 48, alt ? '#ff7fb0' : '#ffd23e');
  circ(c, 0, 0, 40, alt ? '#ffa4c4' : '#ffe066');
  face(c, 0, 2, 1.5, '#8a4b12', '#8a4b12');
  c.restore();

  // dunes
  const dune = (y, col, amp) => {
    c.beginPath(); c.moveTo(0, y);
    c.bezierCurveTo(150, y - amp, 300, y + amp * 0.6, 450, y - amp * 0.4);
    c.bezierCurveTo(530, y - amp, 580, y, 608, y - amp * 0.3);
    c.lineTo(608, 566); c.lineTo(0, 566); c.closePath();
    c.fillStyle = col; c.fill();
  };
  dune(352, '#e88a52', 34);
  dune(414, '#f2a65a', 26);
  c.fillStyle = grad(c, 0, 440, 0, 566, [[0, '#f7bc72'], [1, '#eda355']]);
  c.beginPath();
  c.moveTo(0, 470);
  c.bezierCurveTo(180, 446, 420, 478, 608, 458);
  c.lineTo(608, 566); c.lineTo(0, 566); c.closePath(); c.fill();
  for (let i = 0; i < 40; i++) {
    ell(c, R() * 608, 478 + R() * 80, 5 + R() * 9, 2.6, 'rgba(190,110,45,0.4)');
  }

  palm(c, 34, 448, 1.12, 0.42);
  palm(c, 566, 486, 1.34, -0.52);
  // striped SPICES tent (right)
  c.save();
  ell(c, 492, 402, 104, 13, 'rgba(120,60,20,0.30)');
  poly(c, [[404, 402], [438, 232], [546, 232], [580, 402]], '#fdf0d8');
  c.save();
  poly(c, [[404, 402], [438, 232], [546, 232], [580, 402]]);
  c.clip();
  for (let i = 0; i < 7; i++) {
    if (i % 2) continue;
    poly(c, [[404 + i * 27, 402], [438 + i * 16, 232], [454 + i * 16, 232],
      [431 + i * 27, 402]], '#d63b4f');
  }
  c.restore();
  poly(c, [[420, 238], [492, 168], [564, 238]], '#fdf0d8');   // roof
  c.save(); poly(c, [[420, 238], [492, 168], [564, 238]]); c.clip();
  for (let i = 0; i < 6; i++) {
    if (i % 2) continue;
    poly(c, [[420 + i * 25, 238], [492, 168], [445 + i * 25, 238]], '#12948f');
  }
  c.restore();
  curve(c, 420, 238, 492, 258, 564, 238, '#b8860b', 5);
  for (let i = 0; i < 9; i++) {                        // scalloped trim
    const x = 430 + i * 15.5;
    circ(c, x, 244 + Math.sin((i / 8) * Math.PI) * 9, 7, i % 2 ? '#ffcf5c' : '#d63b4f');
  }
  c.beginPath();                                       // entrance
  c.moveTo(462, 402); c.lineTo(462, 316);
  c.quadraticCurveTo(492, 288, 522, 316); c.lineTo(522, 402);
  c.closePath(); c.fillStyle = '#5d3049'; c.fill();
  poly(c, [[462, 402], [462, 316], [486, 402]], '#8e2f42');
  poly(c, [[522, 402], [522, 316], [498, 402]], '#8e2f42');
  glow(c, 492, 356, 34, '#ffcf5c', 0.5);
  circ(c, 492, 352, 8, '#ffd964');
  rr(c, 446, 252, 92, 30, 8); c.fillStyle = '#5d3049'; c.fill();
  label(c, 'SPICES', 492, 268, 21, '#ffcf5c');
  if (!alt) {                                          // teal star flag
    line(c, 464, 196, 464, 138, '#7a4a26', 5);
    circ(c, 464, 134, 6, '#ffcf5c');
    const wave = Math.sin(t * 3) * 4;
    c.beginPath();
    c.moveTo(464, 140);
    c.quadraticCurveTo(492, 132 + wave, 518, 144 + wave);
    c.quadraticCurveTo(492, 156 + wave, 464, 168);
    c.closePath(); c.fillStyle = '#12948f'; c.fill();
    star(c, 488, 152 + wave * 0.6, 10, '#fdf3e0');
  } else {
    line(c, 464, 196, 464, 150, '#7a4a26', 5);
    circ(c, 464, 146, 6, '#ffcf5c');
  }
  c.restore();

  if (!alt) {                                          // date bunches on the right palm
    for (const [bx, by] of [[508, 196], [544, 218]]) {
      curve(c, 534, 168, bx + 8, by - 26, bx, by - 12, '#7d4f28', 4.4);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU;
        ell(c, bx + Math.cos(a) * 11, by + Math.sin(a) * 13 + (i % 3) * 5,
          6, 8.5, i % 2 ? '#ff8c2e' : '#ffa53e', a * 0.3);
      }
      ell(c, bx, by + 4, 6.4, 9, '#ff8c2e');
    }
  }

  // carpet stall (centre)
  c.save();
  ell(c, 322, 436, 112, 12, 'rgba(120,60,20,0.30)');
  line(c, 238, 196, 238, 434, '#7a4a26', 9);
  line(c, 406, 196, 406, 434, '#7a4a26', 9);
  poly(c, [[216, 204], [322, 152], [428, 204]], '#8e2f42');   // canopy
  c.save(); poly(c, [[216, 204], [322, 152], [428, 204]]); c.clip();
  for (let i = 0; i < 8; i++) {
    if (i % 2) continue;
    poly(c, [[216 + i * 28, 204], [322, 152], [244 + i * 28, 204]], '#f4d9a0');
  }
  c.restore();
  curve(c, 216, 204, 322, 224, 428, 204, '#b8860b', 5);
  rr(c, 290, 196, 108, 30, 8); c.fillStyle = '#5d3049'; c.fill();
  label(c, 'CARPETS', 344, 212, 19, '#ffcf5c');
  // the hanging carpet — motif is the difference
  c.save(); c.translate(322, 302);
  rr(c, -56, -72, 112, 144, 6); c.fillStyle = '#b03060'; c.fill();
  rr(c, -48, -64, 96, 128, 4); c.fillStyle = '#d63b4f'; c.fill();
  c.save(); rr(c, -48, -64, 96, 128, 4); c.clip();
  if (!alt) {                                          // diamond motif
    for (const [dx, dy, s, col] of [[0, 0, 34, '#ffcf5c'], [0, 0, 22, '#12948f'],
      [0, 0, 11, '#fdf3e0'], [-32, -44, 13, '#ffcf5c'], [32, -44, 13, '#ffcf5c'],
      [-32, 44, 13, '#ffcf5c'], [32, 44, 13, '#ffcf5c']]) {
      poly(c, [[dx, dy - s], [dx + s * 0.72, dy], [dx, dy + s], [dx - s * 0.72, dy]], col);
    }
  } else {                                             // stripes
    const cols = ['#ffcf5c', '#12948f', '#fdf3e0', '#7b4ba8'];
    for (let i = 0; i < 8; i++) {
      c.fillStyle = cols[i % 4];
      c.fillRect(-48, -64 + i * 16, 96, 9);
    }
  }
  c.restore();
  for (let i = 0; i < 11; i++) line(c, -50 + i * 10, 72, -50 + i * 10, 86, '#f4d9a0', 3);
  line(c, -62, -74, 62, -74, '#7a4a26', 6);
  c.restore();
  // rolled carpets leaning on the stall
  const rolls = [[252, '#12948f'], [272, '#7b4ba8'], [376, '#ff8c42'], [394, '#2e7fc2']];
  for (const [x, col] of rolls) {
    c.save(); c.translate(x, 396); c.rotate(x < 322 ? -0.16 : 0.16);
    rr(c, -11, -52, 22, 88, 10); c.fillStyle = col; c.fill();
    ell(c, 0, -52, 11, 6, '#fdf3e0');
    ell(c, 0, -52, 6, 3.4, col);
    line(c, -11, -20, 11, -20, 'rgba(255,255,255,0.55)', 4);
    line(c, -11, 8, 11, 8, 'rgba(0,0,0,0.22)', 4);
    c.restore();
  }
  c.restore();

  // big paper lantern left of the stall — colour is the difference
  c.save(); c.translate(252, 212);
  const sway = Math.sin(t * 1.5) * 0.05;
  c.rotate(sway);
  line(c, 0, -58, 0, -34, '#5d3049', 3.4);
  glow(c, 0, 0, 56, alt ? '#4da3ff' : '#ff7fb0', 0.5);
  ell(c, 0, 0, 34, 40, alt ? '#3d7bd6' : '#e84e8a');
  for (let i = -2; i <= 2; i++) {
    c.beginPath();
    c.ellipse(0, 0, Math.abs(34 - Math.abs(i) * 11) + 2, 40, 0, 0, TAU);
    c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 2.4; c.stroke();
  }
  for (const yy of [-24, 0, 24]) {
    curve(c, -31, yy, 0, yy + 7, 31, yy, 'rgba(255,255,255,0.4)', 2.2);
  }
  star(c, 0, 0, 13, '#ffcf5c');
  rr(c, -13, -45, 26, 9, 4); c.fillStyle = '#b8860b'; c.fill();
  rr(c, -13, 36, 26, 9, 4); c.fillStyle = '#b8860b'; c.fill();
  for (let i = 0; i < 5; i++) line(c, -10 + i * 5, 45, -10 + i * 5, 62, '#ffcf5c', 2.6);
  c.restore();

  camel(c, alt, t);
  if (!alt) goat(c, 92, 502);

  // oasis pool + duck
  c.save();
  ell(c, 368, 500, 138, 42, '#c97e3d');
  ell(c, 368, 496, 128, 38, '#2ea8c9');
  ell(c, 368, 490, 112, 31, '#4dc9e8');
  for (let i = 0; i < 7; i++) {
    curve(c, 286 + i * 26, 486 + (i % 3) * 13, 298 + i * 26, 481 + (i % 3) * 13,
      310 + i * 26, 486 + (i % 3) * 13, 'rgba(255,255,255,0.65)', 2.6);
  }
  ell(c, 300, 512, 17, 6, '#2e9e63');
  flower(c, 300, 508, 8, '#ff7fb0', '#ffcf5c', 6);
  ell(c, 442, 478, 14, 5.4, '#37b48a');
  const reeds = (x) => {
    for (let i = 0; i < 5; i++) {
      curve(c, x + i * 7 - 14, 512, x + i * 7 - 18, 472, x + i * 7 - 12, 442,
        '#1f9d63', 4.4);
    }
    ell(c, x - 6, 448, 4.4, 11, '#8a5a33');
    ell(c, x + 10, 458, 4.4, 10, '#8a5a33');
  };
  reeds(258); reeds(486);
  c.restore();
  if (!alt) duck(c, 362, 482, t);

  // storage jars right — big jar colour is the difference
  jar(c, 502, 432, 1.18, alt ? '#7b4ba8' : '#12948f', '#ffcf5c');
  jar(c, 552, 452, 0.82, '#d63b4f', '#f4d9a0');
  jar(c, 456, 458, 0.66, '#e8873a', '#5d3049');

  // fruit crates
  const crate = (x, y, fruits) => {
    rr(c, x - 34, y - 8, 68, 34, 5); c.fillStyle = '#a06a35'; c.fill();
    line(c, x - 34, y + 4, x + 34, y + 4, 'rgba(70,40,15,0.55)', 3.4);
    line(c, x - 34, y + 16, x + 34, y + 16, 'rgba(70,40,15,0.55)', 3.4);
    fruits.forEach((col, i) => {
      const fx = x - 22 + (i % 4) * 15, fy = y - 14 - Math.floor(i / 4) * 13;
      circ(c, fx, fy, 8.5, col);
      leaf(c, fx, fy - 8, 11, -0.7, '#2e9e63');
    });
  };
  crate(428, 520, ['#ff8c2e', '#ffa53e', '#ff8c2e', '#ffd23e', '#ffa53e', '#ff8c2e', '#ffd23e']);
  crate(176, 540, ['#d63b4f', '#ff5d73', '#d63b4f', '#ff8fb3', '#ff5d73', '#d63b4f']);
  crate(60, 402, ['#7b4ba8', '#9b5de5', '#7b4ba8', '#c792ff', '#9b5de5', '#7b4ba8', '#c792ff', '#9b5de5']);

  stringLights(c, 16, 128, 300, 92, 34, ['#ffcf5c', '#ff7fb0', '#4dd8ff', '#7dff8a'], 11, t);
  stringLights(c, 320, 96, 600, 140, 36, ['#ff8c42', '#ffcf5c', '#ff5d8f', '#2ee6c8'], 11, t + 2);
  bunting(c, 238, 210, 406, 210, 20, ['#d63b4f', '#ffcf5c', '#12948f', '#fdf3e0'], 9, 12);
  for (let i = 0; i < 16; i++) {                       // desert flowers
    const x = 18 + R() * 572, y = 520 + R() * 38;
    flower(c, x, y, 5.5, ['#ff7fb0', '#ffcf5c', '#ffffff'][i % 3], '#ff8c42', 5);
  }
}
