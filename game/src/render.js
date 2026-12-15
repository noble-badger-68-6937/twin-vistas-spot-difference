// Frame, HUD, panels, markers, magnifier, confetti and banners.
import { VIEW, PANEL, SCENES } from './config.js';
import { TAU, grad, circle, rr, line, glow, star, heart, label } from './art.js';
import { drawReef, drawOasis } from './scenes-outdoors.js';
import { drawSky, drawGlasshouse } from './scenes-indoors.js';

const PAINTERS = { reef: drawReef, oasis: drawOasis, sky: drawSky, glasshouse: drawGlasshouse };
export const BUTTONS = {
  hint: { x: 1086, y: 14, w: 86, h: 44 },
  sound: { x: 1180, y: 14, w: 86, h: 44 },
  next: { x: 540, y: 408, w: 200, h: 52 },
};
export function sceneTabRect(i) {
  return { x: 16 + i * 196, y: 660, w: 186, h: 46 };
}
const INK = '#fdf3e0';
const PILL = '#2b2140';

function pill(c, x, y, w, h, fill = PILL) {
  rr(c, x, y, w, h, h / 2, fill);
  c.beginPath(); c.roundRect(x, y, w, h, h / 2);
  c.strokeStyle = 'rgba(253,243,224,.22)'; c.lineWidth = 1.6; c.stroke();
}
export function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function drawPanel(c, scene, px, alt, state, t) {
  c.save();
  rr(c, px - 3, PANEL.y - 3, PANEL.w + 6, PANEL.h + 6, 16, '#0e0a1e');
  c.beginPath(); c.roundRect(px, PANEL.y, PANEL.w, PANEL.h, 13); c.clip();
  c.translate(px, PANEL.y);
  PAINTERS[scene.id](c, alt, t);
  // Found markers on both twins.
  for (const d of scene.diffs) {
    if (!state.found.has(d.id)) continue;
    const pulse = 1 + Math.sin(t * 4) * 0.04;
    glow(c, d.x, d.y, d.r * 1.25, 'rgba(46,230,140,.30)');
    c.beginPath(); c.arc(d.x, d.y, d.r * 0.82 * pulse, 0, TAU);
    c.strokeStyle = '#ffffff'; c.lineWidth = 7; c.stroke();
    c.beginPath(); c.arc(d.x, d.y, d.r * 0.82 * pulse, 0, TAU);
    c.strokeStyle = '#22c96b'; c.lineWidth = 4; c.stroke();
    const bx = d.x + d.r * 0.58, by = d.y - d.r * 0.58;
    circle(c, bx, by, 13, '#22c96b');
    c.beginPath(); c.arc(bx, by, 13, 0, TAU);
    c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
    line(c, bx - 6, by, bx - 2, by + 5, '#fff', 3.6);
    line(c, bx - 2, by + 5, bx + 7, by - 5, '#fff', 3.6);
  }
  // Hint ring.
  if (state.hintDiff && state.hintUntil > state.now) {
    const d = state.hintDiff;
    const pulse = 1 + Math.sin(t * 7) * 0.1;
    glow(c, d.x, d.y, d.r * 1.7, 'rgba(255,209,102,.4)');
    c.beginPath(); c.arc(d.x, d.y, d.r * pulse, 0, TAU);
    c.strokeStyle = '#ffd166'; c.lineWidth = 5;
    c.setLineDash([12, 9]); c.lineDashOffset = -t * 40; c.stroke();
    c.setLineDash([]);
    star(c, d.x, d.y - d.r - 14, 11, '#ffd166');
  }
  // Wrong-click X.
  if (state.wrongAt && state.now - state.wrongAt.at < 0.7) {
    const { x, y } = state.wrongAt;
    const s = 17 * (1 + (state.now - state.wrongAt.at) * 0.5);
    glow(c, x, y, 34, 'rgba(255,71,87,.4)');
    line(c, x - s, y - s, x + s, y + s, '#ff4757', 8);
    line(c, x + s, y - s, x - s, y + s, '#ff4757', 8);
  }
  // Sparkle bursts.
  for (const b of state.bursts) {
    const age = state.now - b.at;
    if (age < 0 || age > 0.85) continue;
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU + b.seed;
      const dist = age * 95 * (0.6 + ((i * 37) % 10) / 16);
      const x = b.x + Math.cos(a) * dist;
      const y = b.y + Math.sin(a) * dist + age * age * 46;
      star(c, x, y, 6 * (1 - age), i % 3 ? '#ffd166' : '#2ee6c8', a);
    }
  }
  c.restore();
  // Panel caption chip.
  pill(c, px + 12, PANEL.y + 12, alt ? 118 : 104, 30, 'rgba(14,10,30,.72)');
  label(c, alt ? 'THE TWIN' : 'ORIGINAL', px + (alt ? 71 : 64), PANEL.y + 28,
    15, INK);
}

function magnifier(c, x, y, accent) {
  glow(c, x, y, 46, 'rgba(255,255,255,.18)');
  c.beginPath(); c.arc(x, y, 27, 0, TAU);
  c.fillStyle = 'rgba(255,255,255,.10)'; c.fill();
  c.strokeStyle = '#ffffff'; c.lineWidth = 6; c.stroke();
  c.beginPath(); c.arc(x, y, 27, 0, TAU);
  c.strokeStyle = accent; c.lineWidth = 3; c.stroke();
  line(c, x + 19, y + 19, x + 38, y + 38, '#ffffff', 9);
  line(c, x + 19, y + 19, x + 38, y + 38, accent, 5);
  line(c, x - 9, y, x + 9, y, 'rgba(255,255,255,.85)', 2.6);
  line(c, x, y - 9, x, y + 9, 'rgba(255,255,255,.85)', 2.6);
  c.beginPath(); c.arc(x - 9, y - 10, 12, Math.PI * 0.9, Math.PI * 1.55);
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 4; c.stroke();
}

export function draw(c, state) {
  const scene = SCENES[state.sceneIndex];
  const t = state.frozen ? 2.4 : state.now;
  c.save();
  if (state.shakeUntil > state.now && !state.frozen) {
    const k = (state.shakeUntil - state.now) * 14;
    c.translate(Math.sin(state.now * 90) * k, Math.cos(state.now * 77) * k * 0.6);
  }
  c.fillStyle = grad(c, 0, 0, 0, VIEW.h, [[0, '#241a45'], [1, '#140f2b']]);
  c.fillRect(-16, -16, VIEW.w + 32, VIEW.h + 32);
  for (let i = 0; i < 46; i++) {
    const x = (i * 173) % VIEW.w, y = (i * 97) % 74;
    circle(c, x, y, 1.5, 'rgba(255,255,255,.35)');
  }
  // Title block.
  label(c, 'TWIN VISTAS', 18, 27, 30, INK, 'left', 900);
  label(c, `${scene.name} — ${scene.blurb}`, 19, 56, 15.5, scene.accent, 'left', 700);
  // Centre remaining pill with pips.
  const remaining = scene.diffs.length - state.found.size;
  pill(c, 478, 8, 324, 58, '#171126');
  c.beginPath(); c.roundRect(478, 8, 324, 58, 29);
  c.strokeStyle = scene.accent; c.lineWidth = 2.4; c.stroke();
  label(c, `${remaining} REMAINING`, 640, 30, 31, INK, 'center', 900);
  scene.diffs.forEach((d, i) => {
    const x = 640 + (i - (scene.diffs.length - 1) / 2) * 24;
    if (state.found.has(d.id)) {
      circle(c, x, 54, 7.5, '#22c96b');
      line(c, x - 3.6, 54, x - 1, 57, '#fff', 2.4);
      line(c, x - 1, 57, x + 4.2, 50.5, '#fff', 2.4);
    } else {
      c.beginPath(); c.arc(x, 54, 7, 0, TAU);
      c.strokeStyle = 'rgba(253,243,224,.55)'; c.lineWidth = 2.2; c.stroke();
    }
  });
  // Score / time / hearts.
  pill(c, 818, 14, 122, 44);
  label(c, 'SCORE', 879, 27, 12, '#b8a8d8');
  label(c, String(state.score), 879, 47, 21, INK, 'center', 900);
  pill(c, 948, 14, 92, 44);
  label(c, 'TIME', 994, 27, 12, '#b8a8d8');
  label(c, fmtTime(state.elapsed), 994, 47, 21, INK, 'center', 900);
  for (let i = 0; i < 5; i++) {
    heart(c, 838 + i * 30, 69, 9, i < state.hearts ? '#ff5d6c' : '#453a63');
  }
  if (state.combo > 1 && state.phase === 'play') {
    label(c, `COMBO x${state.combo}`, 1012, 69, 15, '#ffd166', 'center', 900);
  }
  // Buttons.
  const hb = BUTTONS.hint;
  pill(c, hb.x, hb.y, hb.w, hb.h, state.hintsLeft ? '#3d2c63' : PILL);
  label(c, `HINT x${state.hintsLeft}`, hb.x + hb.w / 2, hb.y + 23, 16,
    state.hintsLeft ? '#ffd166' : '#6f6390', 'center', 900);
  const sb = BUTTONS.sound;
  pill(c, sb.x, sb.y, sb.w, sb.h);
  label(c, state.muted ? 'SOUND OFF' : 'SOUND ON', sb.x + sb.w / 2, sb.y + 23,
    14.5, INK, 'center', 800);
  // Twin panels and divider badge.
  drawPanel(c, scene, PANEL.leftX, false, state, t);
  drawPanel(c, scene, PANEL.rightX, true, state, t);
  circle(c, 640, 363, 27, '#171126');
  c.beginPath(); c.arc(640, 363, 27, 0, TAU);
  c.strokeStyle = scene.accent; c.lineWidth = 3; c.stroke();
  label(c, '≠', 640, 365, 32, scene.accent, 'center', 900);
  // Mirrored magnifier.
  if (state.phase === 'play' && state.cursor) {
    magnifier(c, PANEL.leftX + state.cursor.x, PANEL.y + state.cursor.y, scene.accent);
    magnifier(c, PANEL.rightX + state.cursor.x, PANEL.y + state.cursor.y, scene.accent);
  }
  // Scene tabs.
  SCENES.forEach((s, i) => {
    const r = sceneTabRect(i);
    const unlocked = i <= state.unlocked;
    const current = i === state.sceneIndex;
    pill(c, r.x, r.y, r.w, r.h, current ? '#3d2c63' : PILL);
    if (current) {
      c.beginPath(); c.roundRect(r.x, r.y, r.w, r.h, r.h / 2);
      c.strokeStyle = s.accent; c.lineWidth = 2.6; c.stroke();
    }
    const starMark = state.cleared.has(i) ? ' ★' : '';
    label(c, `${i + 1}. ${s.name}${starMark}`, r.x + r.w / 2, r.y + 24, 15.5,
      unlocked ? (current ? INK : '#cfc3ec') : '#5d5180', 'center', 800);
  });
  label(c, state.message, 1264, 683, 16, '#cfc3ec', 'right', 700);
  // Confetti.
  for (const p of state.confetti) {
    const age = state.now - p.at;
    if (age < 0 || age > 2.6) continue;
    const x = p.x + p.vx * age + Math.sin(age * 6 + p.seed) * 22;
    const y = p.y + p.vy * age + 190 * age * age;
    c.save(); c.translate(x, y); c.rotate(p.seed + age * p.spin);
    rr(c, -6, -3.5, 12, 7, 2, p.col);
    c.restore();
  }
  // Clear / win banner.
  if (state.phase === 'clear' || state.phase === 'win') {
    c.fillStyle = 'rgba(14,10,30,.55)';
    c.fillRect(0, PANEL.y, VIEW.w, PANEL.h);
    pill(c, 340, 238, 600, 240, 'rgba(23,17,38,.94)');
    c.beginPath(); c.roundRect(340, 238, 600, 240, 120);
    c.strokeStyle = scene.accent; c.lineWidth = 3; c.stroke();
    star(c, 640, 292, 24, '#ffd166');
    label(c, state.phase === 'win' ? 'ALL FOUR VISTAS MATCHED!'
      : `${scene.name.toUpperCase()} COMPLETE!`, 640, 344, 36, INK, 'center', 900);
    label(c, `Score ${state.score} · Time ${fmtTime(state.elapsed)} · `
      + `clear bonus +${state.lastBonus}`, 640, 384, 19, '#cfc3ec');
    const nb = BUTTONS.next;
    pill(c, nb.x, nb.y, nb.w, nb.h, scene.accent);
    label(c, state.phase === 'win' ? 'PLAY AGAIN' : 'NEXT SCENE',
      nb.x + nb.w / 2, nb.y + 27, 19, '#171126', 'center', 900);
  }
  c.restore();
}
