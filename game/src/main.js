// Twin Vistas — state, input, scoring, progression and demo shots.
import { VIEW, PANEL, SCENES, SCORE } from './config.js';
import { draw, BUTTONS, sceneTabRect } from './render.js';
import { sfx, setMuted, isMuted } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const CONFETTI_COLS = ['#ff5d6c', '#ffd166', '#2ee6c8', '#ff7ac3', '#b49aff', '#57d992'];

const state = {
  sceneIndex: 0, unlocked: 0, cleared: new Set(), found: new Set(),
  score: 0, combo: 0, hearts: SCORE.hearts, hintsLeft: SCORE.hints,
  elapsed: 0, sceneStartedAt: 0, now: 0, phase: 'play',
  cursor: { x: 304, y: 283 }, message: '', hintDiff: null, hintUntil: 0,
  wrongAt: null, shakeUntil: 0, bursts: [], confetti: [],
  lastBonus: 0, muted: false, frozen: false,
};

function announce(text) { statusEl.textContent = text; }
function remaining() {
  return SCENES[state.sceneIndex].diffs.length - state.found.size;
}
function progressMessage() {
  const scene = SCENES[state.sceneIndex];
  state.message = `Found ${state.found.size} of ${scene.diffs.length} — `
    + `${remaining()} still hiding. Click either picture!`;
}

function startScene(index, keepScore = true) {
  state.sceneIndex = index;
  state.found = new Set();
  state.combo = 0;
  state.hearts = SCORE.hearts;
  state.hintsLeft = SCORE.hints;
  state.elapsed = 0;
  state.sceneStartedAt = state.now;
  state.phase = 'play';
  state.hintDiff = null;
  state.wrongAt = null;
  state.bursts = [];
  if (!keepScore) { state.score = 0; state.cleared = new Set(); state.unlocked = 0; }
  progressMessage();
  announce(`${SCENES[index].name}. ${SCENES[index].diffs.length} differences to find.`);
}

function confettiBurst(n = 130) {
  for (let i = 0; i < n; i++) {
    state.confetti.push({
      x: 120 + Math.random() * (VIEW.w - 240), y: 90 + Math.random() * 60,
      vx: (Math.random() - 0.5) * 130, vy: 40 + Math.random() * 130,
      seed: Math.random() * 9, spin: 3 + Math.random() * 7,
      col: CONFETTI_COLS[i % CONFETTI_COLS.length], at: state.now,
    });
  }
}

function sceneCleared() {
  const scene = SCENES[state.sceneIndex];
  state.lastBonus = Math.max(0,
    SCORE.clearBase - SCORE.clearPerSecond * Math.floor(state.elapsed));
  state.score += state.lastBonus;
  state.cleared.add(state.sceneIndex);
  state.unlocked = Math.max(state.unlocked,
    Math.min(SCENES.length - 1, state.sceneIndex + 1));
  state.phase = state.cleared.size === SCENES.length ? 'win' : 'clear';
  state.message = state.phase === 'win'
    ? 'Every vista matched. Beautifully spotted!'
    : `${scene.name} complete — bonus +${state.lastBonus}.`;
  confettiBurst(state.phase === 'win' ? 220 : 130);
  if (state.phase === 'win') sfx.win(); else sfx.clear();
  announce(state.message);
}

export function markAt(x, y) {
  if (state.phase !== 'play') return 'ignored';
  const scene = SCENES[state.sceneIndex];
  let nearest = null, nearestDist = Infinity;
  for (const d of scene.diffs) {
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist < nearestDist) { nearestDist = dist; nearest = d; }
  }
  if (nearest && nearestDist <= nearest.r) {
    if (state.found.has(nearest.id)) {
      state.message = 'Already found that one — keep hunting!';
      sfx.nudge();
      return 'already';
    }
    state.found.add(nearest.id);
    state.combo += 1;
    const gained = SCORE.find + SCORE.comboStep * (state.combo - 1);
    state.score += gained;
    if (state.hintDiff === nearest) state.hintDiff = null;
    state.bursts.push({ x: nearest.x, y: nearest.y, at: state.now, seed: Math.random() * 6 });
    sfx.found(state.combo);
    if (remaining() === 0) { sceneCleared(); return 'found'; }
    progressMessage();
    announce(`Found one. ${remaining()} remaining.`);
    return 'found';
  }
  state.combo = 0;
  state.hearts -= 1;
  state.score = Math.max(0, state.score + SCORE.wrong);
  state.wrongAt = { x, y, at: state.now };
  state.shakeUntil = state.now + 0.32;
  sfx.wrong();
  if (state.hearts <= 0) {
    const score = state.score;
    startScene(state.sceneIndex);
    state.score = score;
    state.message = 'Out of hearts — the vista resets. Score kept!';
    sfx.reset();
    announce(state.message);
    return 'reset';
  }
  state.message = `Not there — ${state.hearts} `
    + `${state.hearts === 1 ? 'heart' : 'hearts'} left. Look again!`;
  announce(state.message);
  return 'wrong';
}

export function useHint() {
  if (state.phase !== 'play') return false;
  const scene = SCENES[state.sceneIndex];
  const hiding = scene.diffs.filter((d) => !state.found.has(d.id));
  if (!hiding.length) return false;
  if (state.hintsLeft <= 0) {
    state.message = 'No hints left in this scene.';
    sfx.nudge();
    return false;
  }
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score + SCORE.hint);
  state.hintDiff = hiding[Math.floor(Math.random() * hiding.length)];
  state.hintUntil = state.now + 2.8;
  state.message = 'A golden ring marks one hiding difference…';
  sfx.hint();
  announce(state.message);
  return true;
}

export function nextScene() {
  if (state.phase === 'win') { startScene(0, false); return; }
  if (state.phase === 'clear') {
    startScene(Math.min(SCENES.length - 1, state.sceneIndex + 1));
  }
}

function toggleMute() {
  state.muted = !state.muted;
  setMuted(state.muted);
  if (!state.muted) sfx.click();
}

function toCanvas(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * VIEW.w / rect.width,
    y: (event.clientY - rect.top) * VIEW.h / rect.height,
  };
}
function panelLocal(p) {
  if (p.y < PANEL.y || p.y > PANEL.y + PANEL.h) return null;
  for (const px of [PANEL.leftX, PANEL.rightX]) {
    if (p.x >= px && p.x <= px + PANEL.w) return { x: p.x - px, y: p.y - PANEL.y };
  }
  return null;
}
function inRect(p, r) {
  return p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
}

canvas.addEventListener('pointermove', (event) => {
  const local = panelLocal(toCanvas(event));
  if (local) state.cursor = local;
});
canvas.addEventListener('pointerdown', (event) => {
  canvas.focus();
  const p = toCanvas(event);
  if (inRect(p, BUTTONS.hint)) { useHint(); return; }
  if (inRect(p, BUTTONS.sound)) { toggleMute(); return; }
  if ((state.phase === 'clear' || state.phase === 'win') && inRect(p, BUTTONS.next)) {
    sfx.click(); nextScene(); return;
  }
  for (let i = 0; i < SCENES.length; i++) {
    if (inRect(p, sceneTabRect(i))) {
      if (i <= state.unlocked && i !== state.sceneIndex) {
        sfx.click(); startScene(i);
      } else if (i > state.unlocked) {
        state.message = 'Clear the earlier vistas to unlock that one.';
        sfx.nudge();
      }
      return;
    }
  }
  const local = panelLocal(p);
  if (local) { state.cursor = local; markAt(local.x, local.y); }
});

canvas.addEventListener('keydown', (event) => {
  const step = event.shiftKey ? 42 : 14;
  const key = event.key.toLowerCase();
  let handled = true;
  if (event.key === 'ArrowLeft') state.cursor.x = Math.max(8, state.cursor.x - step);
  else if (event.key === 'ArrowRight') state.cursor.x = Math.min(PANEL.w - 8, state.cursor.x + step);
  else if (event.key === 'ArrowUp') state.cursor.y = Math.max(8, state.cursor.y - step);
  else if (event.key === 'ArrowDown') state.cursor.y = Math.min(PANEL.h - 8, state.cursor.y + step);
  else if (event.key === 'Enter' || event.key === ' ') markAt(state.cursor.x, state.cursor.y);
  else if (key === 'h') useHint();
  else if (key === 'm') toggleMute();
  else if (key === 'n') nextScene();
  else if (key === 'r') { startScene(state.sceneIndex); sfx.click(); }
  else if (['1', '2', '3', '4'].includes(key)) {
    const i = Number(key) - 1;
    if (i <= state.unlocked && i !== state.sceneIndex) startScene(i);
  } else handled = false;
  if (handled) event.preventDefault();
});

// Frozen demo states for the entry screenshots (?shot=reef|oasis|sky|glasshouse).
const SHOTS = {
  reef: { scene: 0, found: ['turtle', 'idol-eyes', 'chest'], score: 475,
    elapsed: 74, hearts: 4, hints: 2, cursor: { x: 250, y: 535 } },
  oasis: { scene: 1, found: ['sun', 'carpet', 'lantern', 'camel-saddle'],
    score: 1150, elapsed: 96, hearts: 5, hints: 3, cursor: { x: 430, y: 535 } },
  sky: { scene: 2, found: ['rainbow', 'airship', 'gear', 'robot'], score: 1980,
    elapsed: 118, hearts: 4, hints: 2, cursor: { x: 320, y: 332 }, hint: 'kite' },
  glasshouse: { scene: 3, found: ['parrot', 'giant-flower', 'fountain', 'butterfly'],
    score: 2890, elapsed: 132, hearts: 5, hints: 1, cursor: { x: 304, y: 535 } },
};
const shotName = new URLSearchParams(location.search).get('shot');
if (shotName && SHOTS[shotName]) {
  const s = SHOTS[shotName];
  state.frozen = true;
  state.now = 2.4;
  state.unlocked = s.scene;
  for (let i = 0; i < s.scene; i++) state.cleared.add(i);
  startScene(s.scene);
  state.found = new Set(s.found);
  state.score = s.score;
  state.elapsed = s.elapsed;
  state.hearts = s.hearts;
  state.hintsLeft = s.hints;
  state.cursor = s.cursor;
  state.combo = 3;
  if (s.hint) {
    state.hintDiff = SCENES[s.scene].diffs.find((d) => d.id === s.hint);
    state.hintUntil = state.now + 99;
  }
  progressMessage();
} else {
  startScene(0, false);
}

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  if (!state.frozen) {
    state.now += dt;
    if (state.phase === 'play') state.elapsed += dt;
    state.bursts = state.bursts.filter((b) => state.now - b.at < 1);
    state.confetti = state.confetti.filter((p) => state.now - p.at < 2.8);
  }
  draw(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.__vistas = {
  state, markAt, useHint, startScene, nextScene, remaining, scenes: SCENES,
};
