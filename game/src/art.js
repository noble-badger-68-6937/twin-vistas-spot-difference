// Twin Vistas — procedural painting helpers. Everything is drawn with
// canvas paths; there are no images, fonts or libraries. Scenes reset a
// seeded RNG per panel so both twins paint identically except for the
// deliberate differences.

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const TAU = Math.PI * 2;
export const lerp = (a, b, k) => a + (b - a) * k;

export function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [at, col] of stops) g.addColorStop(at, col);
  return g;
}

export function rr(c, x, y, w, h, r) {
  const q = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + q, y);
  c.arcTo(x + w, y, x + w, y + h, q);
  c.arcTo(x + w, y + h, x, y + h, q);
  c.arcTo(x, y + h, x, y, q);
  c.arcTo(x, y, x + w, y, q);
  c.closePath();
}

export function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function poly(c, pts, fill) {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function line(c, x0, y0, x1, y1, col, w, cap = 'round') {
  c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1);
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = cap; c.stroke();
}

export function curve(c, x0, y0, cx, cy, x1, y1, col, w) {
  c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1);
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}

export function glow(c, x, y, r, col, alpha = 0.55) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.save(); c.globalAlpha = alpha; c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.restore();
}

export function star(c, x, y, r, fill, points = 5, rot = -Math.PI / 2) {
  c.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = rot + (i * Math.PI) / points;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function heart(c, x, y, s, fill) {
  c.beginPath();
  c.moveTo(x, y + s * 0.85);
  c.bezierCurveTo(x - s * 1.25, y + s * 0.1, x - s * 0.72, y - s * 0.95, x, y - s * 0.32);
  c.bezierCurveTo(x + s * 0.72, y - s * 0.95, x + s * 1.25, y + s * 0.1, x, y + s * 0.85);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function sparkle(c, x, y, r, col, alpha = 1) {
  c.save(); c.globalAlpha = alpha; c.fillStyle = col;
  c.beginPath();
  c.moveTo(x, y - r);
  c.quadraticCurveTo(x, y, x + r, y);
  c.quadraticCurveTo(x, y, x, y + r);
  c.quadraticCurveTo(x, y, x - r, y);
  c.quadraticCurveTo(x, y, x, y - r);
  c.fill(); c.restore();
}

export function label(c, text, x, y, size, col, align = 'center', weight = 800) {
  c.fillStyle = col;
  c.font = `${weight} ${size}px system-ui, "Segoe UI", sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillText(text, x, y);
}

export function cloud(c, x, y, s, col, alpha = 1) {
  c.save(); c.globalAlpha = alpha; c.fillStyle = col;
  for (const [dx, dy, r] of [[-34, 6, 20], [-12, -6, 27], [14, -8, 24], [36, 5, 18], [0, 9, 26]]) {
    c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, TAU); c.fill();
  }
  rr(c, x - 52 * s, y - 2 * s, 104 * s, 20 * s, 10 * s); c.fill();
  c.restore();
}

export function leaf(c, x, y, len, ang, col) {
  c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = col;
  c.beginPath();
  c.moveTo(0, 0);
  c.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0);
  c.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0);
  c.fill();
  line(c, 2, 0, len - 3, 0, 'rgba(0,0,0,0.18)', 1.6);
  c.restore();
}

export function flower(c, x, y, r, petal, centre, petals = 6, rot = 0) {
  for (let i = 0; i < petals; i++) {
    const a = rot + (i * TAU) / petals;
    ell(c, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72,
      r * 0.62, r * 0.4, petal, a);
  }
  circ(c, x, y, r * 0.42, centre);
  circ(c, x - r * 0.12, y - r * 0.12, r * 0.13, 'rgba(255,255,255,0.55)');
}

export function fish(c, x, y, s, col, dir = 1, belly = 'rgba(255,255,255,0.5)') {
  c.save(); c.translate(x, y); c.scale(dir * s, s);
  poly(c, [[-14, 0], [-26, -10], [-24, 0], [-26, 10]], col);
  ell(c, 0, 0, 18, 10.5, col);
  ell(c, 3, 3.5, 13, 6, belly);
  poly(c, [[-2, -9], [6, -16], [10, -8]], col);
  circ(c, 10, -2.5, 2.6, '#14202b');
  circ(c, 11, -3.4, 0.9, '#ffffff');
  curve(c, 4, -6, 8, 0, 4, 6, 'rgba(0,0,0,0.25)', 1.8);
  c.restore();
}

export function bird(c, x, y, s, col) {
  curve(c, x - 11 * s, y, x - 4 * s, y - 7 * s, x, y, col, 2.6 * s);
  curve(c, x, y, x + 4 * s, y - 7 * s, x + 11 * s, y, col, 2.6 * s);
}

export function bunting(c, x0, y0, x1, y1, sag, cols, n = 9, size = 13) {
  curve(c, x0, y0, (x0 + x1) / 2, Math.max(y0, y1) + sag * 2, x1, y1,
    'rgba(40,26,60,0.65)', 2);
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n;
    const x = lerp(x0, x1, k);
    const y = lerp(y0, y1, k) + Math.sin(k * Math.PI) * sag;
    poly(c, [[x - size * 0.62, y], [x + size * 0.62, y], [x, y + size * 1.25]],
      cols[i % cols.length]);
  }
}

export function stringLights(c, x0, y0, x1, y1, sag, cols, n = 11, t = 0) {
  curve(c, x0, y0, (x0 + x1) / 2, Math.max(y0, y1) + sag * 2, x1, y1,
    'rgba(40,26,60,0.7)', 2);
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n;
    const x = lerp(x0, x1, k);
    const y = lerp(y0, y1, k) + Math.sin(k * Math.PI) * sag;
    const col = cols[i % cols.length];
    line(c, x, y, x, y + 6, 'rgba(40,26,60,0.8)', 2);
    glow(c, x, y + 12, 15 + Math.sin(t * 3 + i * 1.7) * 2.5, col, 0.5);
    circ(c, x, y + 12, 5, col);
    circ(c, x - 1.6, y + 10.2, 1.7, 'rgba(255,255,255,0.85)');
  }
}

export function palm(c, x, y, s, lean, frond = '#1f9d63', trunk = '#8a5a33') {
  const topX = x + lean * 46 * s, topY = y - 168 * s;
  c.beginPath();
  c.moveTo(x - 9 * s, y);
  c.quadraticCurveTo(x + lean * 18 * s, y - 90 * s, topX - 6 * s, topY);
  c.lineTo(topX + 7 * s, topY);
  c.quadraticCurveTo(x + lean * 30 * s, y - 88 * s, x + 10 * s, y);
  c.closePath(); c.fillStyle = trunk; c.fill();
  for (let i = 1; i <= 5; i++) {
    const k = i / 6;
    curve(c, lerp(x, topX, k) - 8 * s, lerp(y, topY, k),
      lerp(x, topX, k), lerp(y, topY, k) + 6 * s,
      lerp(x, topX, k) + 8 * s, lerp(y, topY, k), 'rgba(0,0,0,0.22)', 2.4 * s);
  }
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI * 0.92 + (i / 7) * Math.PI * 0.95;
    const len = (86 - Math.abs(i - 3.5) * 7) * s;
    const ex = topX + Math.cos(a) * len, ey = topY + Math.sin(a) * len * 0.55 + 26 * s;
    curve(c, topX, topY, topX + Math.cos(a) * len * 0.6,
      topY + Math.sin(a) * len * 0.5 - 14 * s, ex, ey, frond, 7 * s);
    curve(c, topX, topY, topX + Math.cos(a) * len * 0.55,
      topY + Math.sin(a) * len * 0.45 - 8 * s,
      topX + Math.cos(a) * len * 0.86, ey - 8 * s, 'rgba(255,255,255,0.20)', 2.6 * s);
  }
  circ(c, topX - 8 * s, topY + 9 * s, 8 * s, '#6f4423');
  circ(c, topX + 8 * s, topY + 10 * s, 7.5 * s, '#7d4f28');
  return { topX, topY };
}

export function coralBranch(c, x, y, s, col, R) {
  const branch = (bx, by, ang, len, w, depth) => {
    const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
    line(c, bx, by, ex, ey, col, w);
    circ(c, ex, ey, w * 0.62, col);
    if (depth <= 0) return;
    branch(ex, ey, ang - 0.42 - R() * 0.25, len * 0.72, w * 0.72, depth - 1);
    branch(ex, ey, ang + 0.38 + R() * 0.25, len * 0.7, w * 0.72, depth - 1);
  };
  branch(x, y, -Math.PI / 2, 34 * s, 9 * s, 3);
}

export function gear(c, x, y, r, teeth, col, hole, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = col;
  for (let i = 0; i < teeth; i++) {
    c.save(); c.rotate((i * TAU) / teeth);
    rr(c, -r * 0.16, -r * 1.18, r * 0.32, r * 0.42, r * 0.08); c.fill();
    c.restore();
  }
  circ(c, 0, 0, r * 0.92, col);
  circ(c, 0, 0, r * 0.62, hole);
  for (let i = 0; i < 5; i++) {
    const a = (i * TAU) / 5;
    circ(c, Math.cos(a) * r * 0.44, Math.sin(a) * r * 0.44, r * 0.13, col);
  }
  circ(c, 0, 0, r * 0.2, col);
  circ(c, 0, 0, r * 0.09, hole);
  c.restore();
}

export function jar(c, x, y, s, body, band) {
  c.save(); c.translate(x, y); c.scale(s, s);
  ell(c, 0, 34, 30, 7, 'rgba(0,0,0,0.20)');
  c.beginPath();
  c.moveTo(-13, -38);
  c.bezierCurveTo(-30, -26, -34, 2, -26, 22);
  c.bezierCurveTo(-18, 38, 18, 38, 26, 22);
  c.bezierCurveTo(34, 2, 30, -26, 13, -38);
  c.closePath(); c.fillStyle = body; c.fill();
  c.save(); c.clip();
  c.fillStyle = band; c.fillRect(-34, -12, 68, 10);
  c.fillRect(-34, 12, 68, 7);
  for (let i = -2; i <= 2; i++) {
    poly(c, [[i * 14, -17], [i * 14 + 6, -7], [i * 14, 3], [i * 14 - 6, -7]],
      'rgba(255,255,255,0.75)');
  }
  ell(c, -13, -4, 8, 26, 'rgba(255,255,255,0.28)', 0.25);
  c.restore();
  rr(c, -16, -46, 32, 11, 5); c.fillStyle = band; c.fill();
  ell(c, 0, -46, 15, 5, 'rgba(0,0,0,0.35)');
  c.restore();
}

export function face(c, x, y, s, eye = '#26303c', mouth = '#26303c') {
  circ(c, x - 9 * s, y - 3 * s, 2.7 * s, eye);
  circ(c, x + 9 * s, y - 3 * s, 2.7 * s, eye);
  circ(c, x - 8 * s, y - 4 * s, 0.9 * s, '#fff');
  circ(c, x + 10 * s, y - 4 * s, 0.9 * s, '#fff');
  c.beginPath(); c.arc(x, y + 2 * s, 8 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = mouth; c.lineWidth = 2.6 * s; c.lineCap = 'round'; c.stroke();
  ell(c, x - 16 * s, y + 4 * s, 5 * s, 3.2 * s, 'rgba(255,120,150,0.55)');
  ell(c, x + 16 * s, y + 4 * s, 5 * s, 3.2 * s, 'rgba(255,120,150,0.55)');
}
