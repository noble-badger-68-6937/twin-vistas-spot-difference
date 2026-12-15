// WebAudio synth SFX — no audio files, everything is oscillators.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, { type = 'sine', gain = 0.16, delay = 0, slide = 0 } = {}) {
  if (muted) return;
  const a = ac();
  if (!a) return;
  const t0 = a.currentTime + delay;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  click() { tone(660, 0.07, { type: 'triangle', gain: 0.08 }); },
  found(combo = 1) {
    const base = 523 * Math.pow(2, Math.min(combo - 1, 7) / 12);
    tone(base, 0.16, { type: 'triangle', gain: 0.18 });
    tone(base * 1.25, 0.18, { type: 'triangle', gain: 0.16, delay: 0.07 });
    tone(base * 1.5, 0.26, { type: 'sine', gain: 0.18, delay: 0.14 });
  },
  wrong() {
    tone(160, 0.24, { type: 'sawtooth', gain: 0.1, slide: -70 });
    tone(118, 0.26, { type: 'square', gain: 0.05, delay: 0.02, slide: -40 });
  },
  nudge() { tone(440, 0.1, { type: 'sine', gain: 0.07 }); },
  hint() {
    [880, 1174, 1568].forEach((f, i) =>
      tone(f, 0.3, { type: 'sine', gain: 0.1, delay: i * 0.09 }));
  },
  clear() {
    [523, 659, 784, 1046].forEach((f, i) =>
      tone(f, 0.34, { type: 'triangle', gain: 0.17, delay: i * 0.11 }));
  },
  win() {
    [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) =>
      tone(f, 0.42, { type: 'triangle', gain: 0.18, delay: i * 0.13 }));
    tone(261, 1.1, { type: 'sine', gain: 0.1, delay: 0.1 });
  },
  reset() {
    [392, 330, 262].forEach((f, i) =>
      tone(f, 0.22, { type: 'triangle', gain: 0.12, delay: i * 0.1 }));
  },
};
