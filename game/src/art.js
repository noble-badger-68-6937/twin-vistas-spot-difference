// Shared procedural-art primitives. Every scene is painted twice from the
// same seeded RNG stream, so the twins match except for the differences.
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
export function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [o, col] of stops) g.addColorStop(o, col);
  return g;
}
export function circle(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function rr(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function poly(c, pts, fill) {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function line(c, x0, y0, x1, y1, col, w = 3, cap = 'round') {
  c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1);
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = cap; c.stroke();
}
export function curve(c, x0, y0, cx, cy, x1, y1, col, w = 3) {
  c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1);
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
export function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
}
export function star(c, x, y, r, fill, rot = -Math.PI / 2) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
}
export function heart(c, x, y, s, fill) {
  c.beginPath();
  c.moveTo(x, y + s * 0.85);
  c.bezierCurveTo(x - s * 1.5, y - s * 0.1, x - s * 0.7, y - s * 1.15, x, y - s * 0.35);
  c.bezierCurveTo(x + s * 0.7, y - s * 1.15, x + s * 1.5, y - s * 0.1, x, y + s * 0.85);
  c.fillStyle = fill; c.fill();
}
export function sparkle(c, x, y, r, fill) {
  poly(c, [[x, y - r], [x + r * 0.22, y - r * 0.22], [x + r, y],
    [x + r * 0.22, y + r * 0.22], [x, y + r], [x - r * 0.22, y + r * 0.22],
    [x - r, y], [x - r * 0.22, y - r * 0.22]], fill);
}
export function label(c, text, x, y, size, fill, align = 'center', weight = 800) {
  c.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillStyle = fill; c.fillText(text, x, y);
}
export function cloud(c, x, y, s, fill) {
  ellipse(c, x, y, 46 * s, 20 * s, fill);
  ellipse(c, x - 34 * s, y + 6 * s, 32 * s, 15 * s, fill);
  ellipse(c, x + 36 * s, y + 6 * s, 34 * s, 16 * s, fill);
  ellipse(c, x + 4 * s, y - 13 * s, 30 * s, 17 * s, fill);
}
export function leaf(c, x, y, len, ang, fill) {
  c.save(); c.translate(x, y); c.rotate(ang);
  c.beginPath(); c.moveTo(0, 0);
  c.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0);
  c.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0);
  c.fillStyle = fill; c.fill();
  line(c, 2, 0, len - 3, 0, 'rgba(0,0,0,.18)', 2);
  c.restore();
}
export function flower(c, x, y, r, petal, centre, petals = 6) {
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * TAU;
    ellipse(c, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72,
      r * 0.55, r * 0.36, petal, a);
  }
  circle(c, x, y, r * 0.42, centre);
}
export function fish(c, x, y, s, body, fin, flip = 1) {
  c.save(); c.translate(x, y); c.scale(flip * s, s);
  poly(c, [[-16, 0], [-30, -11], [-30, 11]], fin);
  ellipse(c, 0, 0, 20, 11, body);
  poly(c, [[-2, -9], [6, -18], [10, -8]], fin);
  circle(c, 11, -3, 3, '#10222e');
  curve(c, 4, -8, 9, 0, 4, 8, 'rgba(0,0,0,.22)', 2.5);
  c.restore();
}
export function bird(c, x, y, s, col) {
  curve(c, x - 14 * s, y, x - 6 * s, y - 8 * s, x, y, col, 3 * s);
  curve(c, x, y, x + 6 * s, y - 8 * s, x + 14 * s, y, col, 3 * s);
}
export function bunting(c, x0, y0, x1, y1, sag, cols, n = 9) {
  c.beginPath(); c.moveTo(x0, y0);
  c.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  c.strokeStyle = 'rgba(30,20,40,.55)'; c.lineWidth = 2.5; c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
    const py = (1 - t) * (1 - t) * y0
      + 2 * (1 - t) * t * (Math.max(y0, y1) + sag) + t * t * y1;
    poly(c, [[px - 11, py], [px + 11, py], [px, py + 24]], cols[i % cols.length]);
  }
}
export function stringLights(c, x0, y0, x1, y1, sag, cols, t, n = 11) {
  c.beginPath(); c.moveTo(x0, y0);
  c.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  c.strokeStyle = 'rgba(30,20,40,.6)'; c.lineWidth = 2.5; c.stroke();
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    const px = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * ((x0 + x1) / 2) + u * u * x1;
    const py = (1 - u) * (1 - u) * y0
      + 2 * (1 - u) * u * (Math.max(y0, y1) + sag) + u * u * y1;
    const col = cols[i % cols.length];
    glow(c, px, py + 9, 17 + Math.sin(t * 3 + i * 1.7) * 3, col + '55');
    line(c, px, py, px, py + 5, '#2a2038', 2);
    circle(c, px, py + 10, 5.5, col);
    circle(c, px - 2, py + 8, 1.8, '#ffffff');
  }
}
export function palm(c, x, y, h, lean, frond = '#1f9d63', trunk = '#8a5a33') {
  curve(c, x, y, x + lean * 0.4, y - h * 0.6, x + lean, y - h, trunk, 13);
  curve(c, x, y, x + lean * 0.4, y - h * 0.6, x + lean, y - h, '#a9713f', 6);
  const tx = x + lean, ty = y - h;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    const ex = tx + Math.cos(a) * 74, ey = ty - Math.sin(a) * 40 + 26;
    curve(c, tx, ty, tx + Math.cos(a) * 44, ty - Math.sin(a) * 44 - 12, ex, ey, frond, 7);
  }
  return [tx, ty];
}
export function coralBranch(c, x, y, s, col, rand) {
  const branch = (bx, by, ang, len, w, depth) => {
    const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
    line(c, bx, by, ex, ey, col, w);
    circle(c, ex, ey, w * 0.62, col);
    if (!depth) return;
    branch(ex, ey, ang - 0.45 - rand() * 0.3, len * 0.72, w * 0.72, depth - 1);
    branch(ex, ey, ang + 0.4 + rand() * 0.3, len * 0.7, w * 0.72, depth - 1);
  };
  branch(x, y, -Math.PI / 2, 34 * s, 9 * s, 3);
}
export function gear(c, x, y, r, fill, hole, teeth = 9, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot);
  for (let i = 0; i < teeth; i++) {
    c.save(); c.rotate((i / teeth) * TAU);
    rr(c, -r * 0.16, -r * 1.18, r * 0.32, r * 0.42, 3, fill);
    c.restore();
  }
  circle(c, 0, 0, r, fill);
  circle(c, 0, 0, r * 0.62, hole);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    circle(c, Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8, r * 0.1, hole);
  }
  circle(c, 0, 0, r * 0.24, fill);
  c.restore();
}
export function jar(c, x, y, w, h, body, band) {
  c.beginPath();
  c.moveTo(x - w * 0.3, y - h / 2);
  c.bezierCurveTo(x - w * 0.62, y - h * 0.18, x - w * 0.55, y + h * 0.34, x - w * 0.3, y + h / 2);
  c.lineTo(x + w * 0.3, y + h / 2);
  c.bezierCurveTo(x + w * 0.55, y + h * 0.34, x + w * 0.62, y - h * 0.18, x + w * 0.3, y - h / 2);
  c.closePath(); c.fillStyle = body; c.fill();
  rr(c, x - w * 0.36, y - h / 2 - 8, w * 0.72, 13, 5, band);
  c.save(); c.beginPath(); c.rect(x - w * 0.62, y - h * 0.12, w * 1.24, h * 0.24); c.clip();
  rr(c, x - w * 0.62, y - h * 0.1, w * 1.24, h * 0.2, 4, band);
  c.restore();
  ellipse(c, x - w * 0.22, y - h * 0.05, w * 0.1, h * 0.26, 'rgba(255,255,255,.35)', 0.25);
}
