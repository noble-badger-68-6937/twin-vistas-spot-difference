// Twin Vistas — frame, HUD, panels and overlays. The scene painters do
// the pictures; this module owns everything around them, plus the
// button geometry the input handler hit-tests against.

import {
  W, H, PANEL, SCENES, INK, FRAME_A, FRAME_B, PILL, GREEN, GOLD, RED,
  fmtTime,
} from './config.js';
import {
  TAU, rng, grad, rr, circ, line, glow, star, heart, sparkle, label,
} from './art.js';
import { drawReef, drawOasis } from './scenes-outdoors.js';
import { drawSky, drawGlasshouse } from './scenes-indoors.js';

const PAINTERS = [drawReef, drawOasis, drawSky, drawGlasshouse];

export const BUTTONS = {
  hint: { x: 1010, y: 12, w: 118, h: 42 },
  sound: { x: 1138, y: 12, w: 126, h: 42 },
  next: { x: 530, y: 398, w: 220, h: 54 },
};
export const sceneTabRect = (i) => ({ x: 16 + i * 176, y: 660, w: 164, h: 46 });
export const inRect = (x, y, r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;

function pill(c, x, y, w, h, fill = PILL, stroke = 'rgba(253,243,224,0.22)') {
  rr(c, x, y, w, h, h / 2);
  c.fillStyle = fill; c.fill();
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1.6; c.stroke(); }
}

function foundMarker(c, d, accent) {
  const r = Math.max(24, d.r * 0.94);
  c.beginPath(); c.arc(d.x, d.y, r, 0, TAU);
  c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 7; c.stroke();
  c.beginPath(); c.arc(d.x, d.y, r, 0, TAU);
  c.strokeStyle = GREEN; c.lineWidth = 4; c.stroke();
  const bx = d.x + r * 0.72, by = d.y - r * 0.72;
  circ(c, bx, by, 13, GREEN);
  circ(c, bx, by, 13);
  c.strokeStyle = '#ffffff'; c.lineWidth = 2.6; c.stroke();
  c.beginPath();
  c.moveTo(bx - 6, by + 0.5);
  c.lineTo(bx - 1.6, by + 5);
  c.lineTo(bx + 6.4, by - 5);
  c.strokeStyle = '#ffffff'; c.lineWidth = 3.4; c.lineCap = 'round';
  c.lineJoin = 'round'; c.stroke();
  sparkle(c, d.x - r * 0.8, d.y - r * 0.55, 7, accent, 0.9);
}

function hintRing(c, d, t) {
  const pulse = 1 + Math.sin(t * 6) * 0.07;
  const r = Math.max(28, d.r) * pulse;
  glow(c, d.x, d.y, r + 26, GOLD, 0.5);
  c.save();
  c.setLineDash([11, 8]);
  c.lineDashOffset = -t * 42;
  c.beginPath(); c.arc(d.x, d.y, r, 0, TAU);
  c.strokeStyle = GOLD; c.lineWidth = 5; c.stroke();
  c.setLineDash([]);
  c.beginPath(); c.arc(d.x, d.y, r + 7, 0, TAU);
  c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2; c.stroke();
  c.restore();
  star(c, d.x, d.y - r - 13, 12 + Math.sin(t * 6) * 2, GOLD);
}

function wrongX(c, x, y, age) {
  const s = 17 + Math.max(0, 0.25 - age) * 46;
  c.save(); c.globalAlpha = Math.min(1, Math.max(0, 1.15 - age));
  glow(c, x, y, 36, RED, 0.5);
  line(c, x - s, y - s, x + s, y + s, '#ffffff', 10);
  line(c, x + s, y - s, x - s, y + s, '#ffffff', 10);
  line(c, x - s, y - s, x + s, y + s, RED, 6);
  line(c, x + s, y - s, x - s, y + s, RED, 6);
  c.restore();
}

function magnifier(c, x, y, accent) {
  c.save();
  glow(c, x, y, 42, accent, 0.35);
  line(c, x + 19, y + 19, x + 38, y + 38, '#fdf3e0', 11);
  line(c, x + 19, y + 19, x + 38, y + 38, '#3a2c5c', 6.5);
  circ(c, x, y, 27, 'rgba(255,255,255,0.14)');
  c.beginPath(); c.arc(x, y, 27, 0, TAU);
  c.strokeStyle = '#fdf3e0'; c.lineWidth = 6; c.stroke();
  c.beginPath(); c.arc(x, y, 27, 0, TAU);
  c.strokeStyle = accent; c.lineWidth = 3; c.stroke();
  line(c, x - 10, y, x + 10, y, 'rgba(255,255,255,0.9)', 2.6);
  line(c, x, y - 10, x, y + 10, 'rgba(255,255,255,0.9)', 2.6);
  circ(c, x, y, 2.6, accent);
  c.beginPath(); c.arc(x, y, 19, Math.PI * 1.05, Math.PI * 1.5);
  c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 4;
  c.lineCap = 'round'; c.stroke();
  c.restore();
}

function drawPanel(c, state, side) {
  const scene = SCENES[state.sceneIndex];
  const px = PANEL.xs[side];
  c.save();
  rr(c, px, PANEL.y, PANEL.w, PANEL.h, 18);
  c.fillStyle = '#0d0a20'; c.fill();
  c.clip();
  c.translate(px, PANEL.y);
  PAINTERS[state.sceneIndex](c, side === 1, state.t);
  // markers live in panel space so they land identically on both twins
  for (const d of scene.diffs) {
    if (state.found.has(d.id)) foundMarker(c, d, scene.accent);
  }
  if (state.hintDiff && state.t < state.hintUntil && !state.found.has(state.hintDiff.id)) {
    hintRing(c, state.hintDiff, state.t);
  }
  if (state.wrong && state.t < state.wrongUntil) {
    wrongX(c, state.wrong.x, state.wrong.y, 0.85 - (state.wrongUntil - state.t));
  }
  for (const e of state.effects) {
    const age = state.t - e.born;
    if (age < 0 || age > 0.75) continue;
    const k = age / 0.75;
    c.save(); c.globalAlpha = 1 - k;
    c.beginPath(); c.arc(e.x, e.y, 12 + k * 44, 0, TAU);
    c.strokeStyle = GREEN; c.lineWidth = 4 - k * 2.4; c.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8 + e.born;
      sparkle(c, e.x + Math.cos(a) * (16 + k * 40),
        e.y + Math.sin(a) * (16 + k * 40), 8 - k * 4,
        i % 2 ? GOLD : '#ffffff', 1 - k);
    }
    c.restore();
  }
  if (state.cursor.visible && state.phase === 'playing') {
    magnifier(c, state.cursor.x, state.cursor.y, scene.accent);
  }
  c.restore();
  // frame + caption chip
  rr(c, px, PANEL.y, PANEL.w, PANEL.h, 18);
  c.strokeStyle = scene.accent; c.lineWidth = 3; c.stroke();
  rr(c, px + 2, PANEL.y + 2, PANEL.w - 4, PANEL.h - 4, 16);
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.4; c.stroke();
  const cap = side === 0 ? 'ORIGINAL' : 'THE TWIN';
  pill(c, px + 14, PANEL.y + 12, side === 0 ? 112 : 104, 30,
    'rgba(20,15,43,0.82)', scene.accent);
  label(c, cap, px + 14 + (side === 0 ? 56 : 52), PANEL.y + 28, 15, INK);
}

function drawHud(c, state) {
  const scene = SCENES[state.sceneIndex];
  const remaining = scene.diffs.length - state.found.size;
  // title block (kept clear of the centre pill)
  label(c, 'TWIN VISTAS', 24, 27, 35, INK, 'left', 900);
  label(c, `${scene.name} — ${scene.blurb}`, 25, 57, 15.5, scene.accent, 'left', 700);
  // centre remaining pill + found pips
  pill(c, 496, 8, 228, 60, PILL, scene.accent);
  label(c, `${remaining} REMAINING`, 610, 29, 30, INK, 'center', 900);
  const n = scene.diffs.length;
  const gap = Math.min(24, 196 / n);
  const x0 = 610 - ((n - 1) * gap) / 2;
  scene.diffs.forEach((d, i) => {
    const x = x0 + i * gap;
    if (state.found.has(d.id)) {
      circ(c, x, 54, 8.5, GREEN);
      c.beginPath();
      c.moveTo(x - 4, 54.4); c.lineTo(x - 1, 57.4); c.lineTo(x + 4.4, 50.6);
      c.strokeStyle = '#123524'; c.lineWidth = 2.4; c.lineCap = 'round'; c.stroke();
    } else {
      c.beginPath(); c.arc(x, 54, 7.5, 0, TAU);
      c.strokeStyle = 'rgba(253,243,224,0.55)'; c.lineWidth = 2.2; c.stroke();
    }
  });
  // score / time pills
  pill(c, 732, 12, 146, 42);
  label(c, 'SCORE', 748, 33, 13, 'rgba(253,243,224,0.7)', 'left', 800);
  label(c, String(state.score), 864, 34, 23, GOLD, 'right', 900);
  pill(c, 886, 12, 116, 42);
  label(c, 'TIME', 900, 33, 13, 'rgba(253,243,224,0.7)', 'left', 800);
  label(c, fmtTime(state.elapsed), 990, 34, 22, INK, 'right', 900);
  // hint + sound buttons
  const hb = BUTTONS.hint;
  pill(c, hb.x, hb.y, hb.w, hb.h, state.hintsLeft > 0 ? '#4a3866' : '#241c38',
    state.hintsLeft > 0 ? GOLD : 'rgba(253,243,224,0.25)');
  star(c, hb.x + 24, hb.y + 21, 10, state.hintsLeft > 0 ? GOLD : 'rgba(253,243,224,0.4)');
  label(c, `HINT ×${state.hintsLeft}`, hb.x + 72, hb.y + 22, 18,
    state.hintsLeft > 0 ? INK : 'rgba(253,243,224,0.45)', 'center', 900);
  const sb = BUTTONS.sound;
  pill(c, sb.x, sb.y, sb.w, sb.h);
  label(c, state.muted ? 'SOUND OFF' : 'SOUND ON', sb.x + sb.w / 2, sb.y + 22,
    17, INK, 'center', 900);
  // hearts + combo under the pills
  for (let i = 0; i < 5; i++) {
    const x = 754 + i * 31;
    if (i < state.hearts) heart(c, x, 67, 10.5, RED);
    else {
      heart(c, x, 67, 10.5, 'rgba(253,243,224,0.16)');
      heart(c, x, 67, 10.5);
      c.strokeStyle = 'rgba(253,243,224,0.4)'; c.lineWidth = 1.8; c.stroke();
    }
  }
  if (state.combo > 1) {
    label(c, `COMBO ×${state.combo}`, 918, 68, 19, GOLD, 'left', 900);
    sparkle(c, 906, 67, 8, GOLD, 0.95);
  } else {
    label(c, 'COMBO ×1', 918, 68, 16, 'rgba(253,243,224,0.45)', 'left', 800);
  }
}

function drawBottom(c, state) {
  const scene = SCENES[state.sceneIndex];
  SCENES.forEach((s, i) => {
    const r = sceneTabRect(i);
    const locked = i > state.unlocked;
    const current = i === state.sceneIndex;
    rr(c, r.x, r.y, r.w, r.h, 14);
    c.fillStyle = current ? '#4a3866' : locked ? 'rgba(43,33,64,0.55)' : PILL;
    c.fill();
    c.strokeStyle = current ? s.accent : 'rgba(253,243,224,0.22)';
    c.lineWidth = current ? 3 : 1.6; c.stroke();
    const col = locked ? 'rgba(253,243,224,0.38)' : INK;
    label(c, `${i + 1} · ${s.short}`,
      r.x + r.w / 2 - ((state.cleared.has(i) || locked) ? 11 : 0)
        + (current ? 9 : 0),
      r.y + 24, 17.5, col, 'center', 900);
    if (state.cleared.has(i)) {
      star(c, r.x + r.w - 24, r.y + 23, 10, GOLD);
    }
    if (locked) {
      const lx = r.x + r.w - 24, ly = r.y + 25;
      rr(c, lx - 8, ly - 2, 16, 13, 3);
      c.fillStyle = 'rgba(253,243,224,0.4)'; c.fill();
      c.beginPath(); c.arc(lx, ly - 3, 6.5, Math.PI, 0);
      c.strokeStyle = 'rgba(253,243,224,0.4)'; c.lineWidth = 3; c.stroke();
      circ(c, lx, ly + 4.5, 2.6, '#241a45');
    }
    if (current) {
      circ(c, r.x + 18, r.y + 23, 5, s.accent);
    }
  });
  label(c, state.message, 1264, 684, 16.5, INK, 'right', 700);
  void scene;
}

function drawBanner(c, state) {
  const scene = SCENES[state.sceneIndex];
  const win = state.phase === 'win';
  c.fillStyle = 'rgba(13,10,32,0.62)';
  c.fillRect(0, PANEL.y, W, PANEL.h);
  const bx = 330, by = 236, bw = 620, bh = 248;
  rr(c, bx, by, bw, bh, 26);
  c.fillStyle = grad(c, bx, by, bx, by + bh, [[0, '#35265e'], [1, '#241a45']]);
  c.fill();
  c.strokeStyle = scene.accent; c.lineWidth = 3.4; c.stroke();
  for (let i = 0; i < 7; i++) {
    star(c, bx + 56 + i * 84, by + 38, 11, i % 2 ? GOLD : scene.accent, 5,
      -Math.PI / 2 + i * 0.2);
  }
  label(c, win ? 'ALL FOUR VISTAS MATCHED!' : `${scene.name.toUpperCase()} COMPLETE!`,
    640, by + 92, win ? 38 : 36, INK, 'center', 900);
  label(c, win
    ? `Every twin found. Final score ${state.score}.`
    : `Scene bonus +${state.lastBonus} · Score ${state.score}`,
  640, by + 132, 20, scene.accent, 'center', 700);
  const b = BUTTONS.next;
  pill(c, b.x, b.y, b.w, b.h, scene.accent, '#ffffff');
  label(c, win ? 'PLAY AGAIN' : 'NEXT SCENE →', b.x + b.w / 2, b.y + 28, 22,
    '#1c1436', 'center', 900);
}

function drawConfetti(c, state) {
  for (const p of state.confetti) {
    const age = state.t - p.born;
    if (age < 0 || age > 3.2) continue;
    const x = p.x + p.vx * age;
    const y = p.y + p.vy * age + 300 * age * age;
    if (y > H + 20) continue;
    c.save();
    c.translate(x, y);
    c.rotate(p.rot + p.vr * age);
    c.globalAlpha = Math.max(0, 1 - age / 3.2);
    c.fillStyle = p.col;
    if (p.round) { c.beginPath(); c.arc(0, 0, p.s * 0.55, 0, TAU); c.fill(); }
    else c.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
    c.restore();
  }
}

export function draw(c, state) {
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, FRAME_B], [1, FRAME_A]]);
  c.fillRect(0, 0, W, H);
  const R = rng(2026);
  for (let i = 0; i < 60; i++) {
    sparkle(c, R() * W, R() * H, 1.6 + R() * 2.6, '#cfc4ff', 0.16 + R() * 0.2);
  }
  c.save();
  if (state.t < state.shakeUntil) {
    const k = state.shakeUntil - state.t;
    c.translate(Math.sin(state.t * 72) * 7 * k, Math.cos(state.t * 61) * 4 * k);
  }
  drawHud(c, state);
  drawPanel(c, state, 0);
  drawPanel(c, state, 1);
  // centre divider badge
  const scene = SCENES[state.sceneIndex];
  glow(c, 640, 363, 40, scene.accent, 0.45);
  circ(c, 640, 363, 21, PILL);
  c.beginPath(); c.arc(640, 363, 21, 0, TAU);
  c.strokeStyle = scene.accent; c.lineWidth = 3; c.stroke();
  label(c, '≠', 640, 364, 27, INK, 'center', 900);
  drawBottom(c, state);
  if (state.phase === 'clear' || state.phase === 'win') drawBanner(c, state);
  c.restore();
  drawConfetti(c, state);
}
