// Twin Vistas — spot the difference across four painted vistas.
// Click either twin to mark a difference; find them all to unlock the
// next scene. Mouse, touch and keyboard (arrows + Enter) all drive the
// same magnifier.

import {
  W, H, PANEL, SCENES, SCORE, HEARTS_PER_SCENE, HINTS_PER_SCENE,
  HINT_SECONDS,
} from './config.js';
import { draw, BUTTONS, sceneTabRect, inRect } from './render.js';
import { sound } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const state = {
  sceneIndex: 0,
  phase: 'playing',           // playing | clear | win
  found: new Set(),
  cleared: new Set(),
  unlocked: 0,
  score: 0,
  combo: 0,
  hearts: HEARTS_PER_SCENE,
  hintsLeft: HINTS_PER_SCENE,
  elapsed: 0,
  t: 0,
  message: '',
  cursor: { x: 304, y: 283, visible: false },
  hintDiff: null,
  hintUntil: 0,
  wrong: null,
  wrongUntil: 0,
  shakeUntil: 0,
  effects: [],
  confetti: [],
  lastBonus: 0,
  muted: false,
  demo: false,
};

const scene = () => SCENES[state.sceneIndex];
const remaining = () => scene().diffs.length - state.found.size;

function announce(text) {
  if (statusEl) statusEl.textContent = text;
}

function progressMessage() {
  const found = state.found.size;
  const total = scene().diffs.length;
  state.message = `Found ${found} of ${total} — ${total - found} still hiding. Click either picture!`;
}

function burstConfetti(n = 130) {
  const cols = ['#ff5d8f', '#ffcf5c', '#2ee6c8', '#b49aff', '#fdf3e0', '#4dd8ff'];
  for (let i = 0; i < n; i++) {
    state.confetti.push({
      x: 90 + Math.random() * (W - 180),
      y: -30 - Math.random() * 190,
      vx: -46 + Math.random() * 92,
      vy: 66 + Math.random() * 120,
      rot: Math.random() * Math.PI,
      vr: -3.4 + Math.random() * 6.8,
      s: 8 + Math.random() * 9,
      round: Math.random() < 0.3,
      col: cols[i % cols.length],
      born: state.t,
    });
  }
}

function startScene(index, { keepMessage = false } = {}) {
  state.sceneIndex = index;
  state.phase = 'playing';
  state.found = new Set();
  state.hearts = HEARTS_PER_SCENE;
  state.hintsLeft = HINTS_PER_SCENE;
  state.elapsed = 0;
  state.combo = 0;
  state.hintDiff = null;
  state.hintUntil = 0;
  state.wrong = null;
  state.wrongUntil = 0;
  state.effects = [];
  if (!keepMessage) progressMessage();
  announce(`${scene().name}. ${scene().diffs.length} differences to find.`);
}

function clearScene() {
  state.cleared.add(state.sceneIndex);
  state.unlocked = Math.max(state.unlocked,
    Math.min(SCENES.length - 1, state.sceneIndex + 1));
  state.lastBonus = Math.max(0,
    SCORE.clearBase - SCORE.clearPerSec * Math.floor(state.elapsed));
  state.score += state.lastBonus;
  state.hintDiff = null;
  if (state.cleared.size >= SCENES.length) {
    state.phase = 'win';
    state.message = 'All four vistas matched — every twin found!';
    sound.win();
    burstConfetti(190);
  } else {
    state.phase = 'clear';
    state.message = `${scene().name} complete! Bonus +${state.lastBonus}.`;
    sound.clear();
    burstConfetti(120);
  }
  announce(state.message);
}

function resetSceneAfterHearts() {
  const keepScore = state.score;
  startScene(state.sceneIndex, { keepMessage: true });
  state.score = keepScore;
  state.message = 'Out of hearts — the vista resets, your score stays.';
  announce(state.message);
  sound.reset();
}

/** Mark a point in panel coordinates. Returns found|already|wrong|ignored. */
function markAt(x, y) {
  if (state.phase !== 'playing') return 'ignored';
  state.cursor = { x, y, visible: true };
  const hit = scene().diffs
    .map((d) => ({ d, dist: Math.hypot(d.x - x, d.y - y) }))
    .filter(({ d, dist }) => dist <= d.r)
    .sort((a, b) => a.dist - b.dist)[0]?.d;
  if (hit && state.found.has(hit.id)) {
    state.message = 'Already found that one — keep looking!';
    announce(state.message);
    sound.already();
    return 'already';
  }
  if (hit) {
    state.found.add(hit.id);
    state.combo += 1;
    const gained = SCORE.find + SCORE.comboStep * (state.combo - 1);
    state.score += gained;
    state.effects.push({ x: hit.x, y: hit.y, born: state.t });
    if (state.hintDiff?.id === hit.id) state.hintDiff = null;
    sound.find(state.combo);
    if (remaining() === 0) {
      clearScene();
    } else {
      state.message = `Found it! +${gained} — ${remaining()} still hiding.`;
      announce(`Difference found. ${remaining()} remaining.`);
    }
    return 'found';
  }
  // A wrong click: points, a heart, a red X and a shake.
  state.combo = 0;
  state.score = Math.max(0, state.score - SCORE.wrong);
  state.hearts -= 1;
  state.wrong = { x, y };
  state.wrongUntil = state.t + 0.85;
  state.shakeUntil = state.t + 0.32;
  sound.wrong();
  if (state.hearts <= 0) {
    resetSceneAfterHearts();
  } else {
    state.message = `Not there! −${SCORE.wrong} and a heart. ${state.hearts} hearts left.`;
    announce(`Wrong spot. ${state.hearts} hearts left.`);
  }
  return 'wrong';
}

function useHint() {
  if (state.phase !== 'playing') return null;
  const unfound = scene().diffs.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return null;
  if (state.hintsLeft <= 0) {
    state.message = 'No hints left in this scene.';
    announce(state.message);
    sound.already();
    return null;
  }
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - SCORE.hint);
  state.hintDiff = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintUntil = state.t + HINT_SECONDS;
  state.message = `Hint: follow the golden ring! −${SCORE.hint}.`;
  announce('Hint shown: a golden ring marks one difference.');
  sound.hint();
  return state.hintDiff;
}

function nextScene() {
  if (state.phase === 'win') {
    state.score = 0;
    state.cleared = new Set();
    state.unlocked = 0;
    state.confetti = [];
    startScene(0);
    return;
  }
  if (state.sceneIndex < SCENES.length - 1) {
    startScene(state.sceneIndex + 1);
  }
}

function switchScene(index) {
  if (index < 0 || index >= SCENES.length || index > state.unlocked) {
    if (index > state.unlocked) {
      state.message = 'That vista is locked — clear the earlier scenes first.';
      announce(state.message);
      sound.already();
    }
    return;
  }
  if (index === state.sceneIndex && state.phase === 'playing') return;
  sound.click();
  startScene(index);
}

function toggleMute() {
  state.muted = sound.toggleMute();
  state.message = state.muted ? 'Sound off.' : 'Sound on.';
}

/* ---------------- demo shots (?shot=reef|oasis|sky|glasshouse) ------- */

function setupDemo(name) {
  const demos = {
    reef: {
      scene: 0, found: ['turtle', 'idol-eyes', 'chest'],
      score: 475, elapsed: 74, hearts: 4, hints: 2, cursor: [250, 535],
    },
    oasis: {
      scene: 1, found: ['sun', 'carpet', 'lantern', 'camel-saddle'],
      score: 1150, elapsed: 96, hearts: 5, hints: 3, cursor: [430, 535],
    },
    sky: {
      scene: 2, found: ['rainbow', 'airship', 'gear', 'robot'],
      score: 1980, elapsed: 118, hearts: 4, hints: 2, cursor: [320, 332],
      hint: 'kite',
    },
    glasshouse: {
      scene: 3, found: ['parrot', 'giant-flower', 'fountain', 'butterfly'],
      score: 2890, elapsed: 132, hearts: 5, hints: 1, cursor: [304, 535],
    },
  };
  const demo = demos[name];
  if (!demo) return false;
  state.demo = true;
  state.t = 2.4;                       // frozen animation clock
  state.sceneIndex = demo.scene;
  state.phase = 'playing';
  state.found = new Set(demo.found);
  state.cleared = new Set(
    Array.from({ length: demo.scene }, (_, i) => i));
  state.unlocked = demo.scene;
  state.score = demo.score;
  state.elapsed = demo.elapsed;
  state.hearts = demo.hearts;
  state.hintsLeft = demo.hints;
  state.combo = 3;
  state.cursor = { x: demo.cursor[0], y: demo.cursor[1], visible: true };
  if (demo.hint) {
    state.hintDiff = scene().diffs.find((d) => d.id === demo.hint) || null;
    state.hintUntil = Number.POSITIVE_INFINITY;
  }
  progressMessage();
  return true;
}

/* ---------------- input ---------------- */

function toGame(ev) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / W, rect.height / H);
  const ox = rect.left + (rect.width - W * scale) / 2;
  const oy = rect.top + (rect.height - H * scale) / 2;
  return { x: (ev.clientX - ox) / scale, y: (ev.clientY - oy) / scale };
}

function panelPoint(x, y) {
  if (y < PANEL.y || y > PANEL.y + PANEL.h) return null;
  for (const px of PANEL.xs) {
    if (x >= px && x <= px + PANEL.w) return { x: x - px, y: y - PANEL.y };
  }
  return null;
}

canvas.addEventListener('pointermove', (ev) => {
  const { x, y } = toGame(ev);
  const p = panelPoint(x, y);
  if (p && state.phase === 'playing') {
    state.cursor = { ...p, visible: true };
    canvas.style.cursor = 'none';
  } else {
    canvas.style.cursor = 'pointer';
  }
});

canvas.addEventListener('pointerdown', (ev) => {
  const { x, y } = toGame(ev);
  if (inRect(x, y, BUTTONS.sound)) { toggleMute(); return; }
  if (inRect(x, y, BUTTONS.hint)) { useHint(); return; }
  if ((state.phase === 'clear' || state.phase === 'win')
      && inRect(x, y, BUTTONS.next)) {
    sound.click();
    nextScene();
    return;
  }
  for (let i = 0; i < SCENES.length; i++) {
    if (inRect(x, y, sceneTabRect(i))) { switchScene(i); return; }
  }
  const p = panelPoint(x, y);
  if (p) markAt(p.x, p.y);
});

window.addEventListener('keydown', (ev) => {
  const key = ev.key.toLowerCase();
  const step = ev.shiftKey ? 42 : 14;
  const move = (dx, dy) => {
    state.cursor.visible = true;
    state.cursor.x = Math.min(PANEL.w - 8, Math.max(8, state.cursor.x + dx));
    state.cursor.y = Math.min(PANEL.h - 8, Math.max(8, state.cursor.y + dy));
    ev.preventDefault();
  };
  if (ev.key === 'ArrowLeft') move(-step, 0);
  else if (ev.key === 'ArrowRight') move(step, 0);
  else if (ev.key === 'ArrowUp') move(0, -step);
  else if (ev.key === 'ArrowDown') move(0, step);
  else if (ev.key === 'Enter' || ev.key === ' ') {
    if (state.phase === 'playing') markAt(state.cursor.x, state.cursor.y);
    else nextScene();
    ev.preventDefault();
  } else if (key === 'h') useHint();
  else if (key === 'm') toggleMute();
  else if (key === 'n') { if (state.phase !== 'playing') nextScene(); }
  else if (key === 'r') { sound.click(); startScene(state.sceneIndex); }
  else if (key >= '1' && key <= '4') switchScene(Number(key) - 1);
});

/* ---------------- loop ---------------- */

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
}
window.addEventListener('resize', resize);
resize();

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!state.demo) {
    state.t += dt;
    if (state.phase === 'playing') state.elapsed += dt;
    state.effects = state.effects.filter((e) => state.t - e.born < 0.8);
    state.confetti = state.confetti.filter((p) => state.t - p.born < 3.4);
  }
  const scale = Math.min(canvas.width / W, canvas.height / H);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#140f2b';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale,
    (canvas.width - W * scale) / 2, (canvas.height - H * scale) / 2);
  draw(ctx, state);
  requestAnimationFrame(frame);
}

const shot = new URLSearchParams(window.location.search).get('shot');
if (!shot || !setupDemo(shot)) {
  startScene(0);
  state.message = 'Find 9 differences between the twins. Click either picture!';
}
requestAnimationFrame(frame);

// Test hook: the headless playtest plays through these.
window.__vistas = {
  state, markAt, useHint, startScene, nextScene, remaining, scenes: SCENES,
};
