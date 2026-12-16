// Twin Vistas — tiny WebAudio synth. No audio files: every sound is a
// few oscillators with a soft envelope, created lazily on first use so
// browsers that demand a user gesture stay happy.

let ctx = null;
let muted = false;

function ensure() {
  if (muted) return null;
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq, { dur = 0.18, type = 'sine', delay = 0, vol = 0.16, slide = 0 } = {}) {
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

const NOTE = { C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880,
  C6: 1046.5, E6: 1318.5, G6: 1567.98, C7: 2093 };

export const sound = {
  get muted() { return muted; },
  toggleMute() {
    muted = !muted;
    if (!muted) tone(NOTE.E5, { dur: 0.12, vol: 0.1 });
    return muted;
  },
  click() {
    tone(720, { dur: 0.07, type: 'triangle', vol: 0.09 });
  },
  find(combo = 1) {
    // A rising arpeggio that climbs with the combo streak.
    const lift = Math.min(combo - 1, 8) * 0.5;
    const base = [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6];
    base.forEach((f, i) => {
      tone(f * Math.pow(2, lift / 6), {
        dur: 0.22, type: 'triangle', delay: i * 0.055, vol: 0.15,
      });
    });
    tone(NOTE.E6 * Math.pow(2, lift / 6), { dur: 0.3, delay: 0.24, vol: 0.08 });
  },
  already() {
    tone(440, { dur: 0.1, type: 'triangle', vol: 0.08 });
    tone(440, { dur: 0.1, type: 'triangle', delay: 0.12, vol: 0.08 });
  },
  wrong() {
    tone(160, { dur: 0.28, type: 'sawtooth', vol: 0.11, slide: -70 });
    tone(113, { dur: 0.28, type: 'square', vol: 0.05, slide: -40 });
  },
  hint() {
    [NOTE.G5, NOTE.C6, NOTE.E6, NOTE.G6].forEach((f, i) => {
      tone(f, { dur: 0.34, delay: i * 0.07, vol: 0.09 });
    });
  },
  clear() {
    [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6, NOTE.E6].forEach((f, i) => {
      tone(f, { dur: 0.32, type: 'triangle', delay: i * 0.09, vol: 0.15 });
    });
  },
  win() {
    [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6, NOTE.G5, NOTE.C6, NOTE.E6, NOTE.C7]
      .forEach((f, i) => {
        tone(f, { dur: 0.4, type: 'triangle', delay: i * 0.12, vol: 0.15 });
      });
    tone(NOTE.C6, { dur: 0.9, delay: 0.96, vol: 0.1 });
    tone(NOTE.E6, { dur: 0.9, delay: 0.96, vol: 0.08 });
    tone(NOTE.G6, { dur: 0.9, delay: 0.96, vol: 0.08 });
  },
  reset() {
    [NOTE.G5, NOTE.E5, NOTE.C5].forEach((f, i) => {
      tone(f, { dur: 0.22, type: 'triangle', delay: i * 0.1, vol: 0.12 });
    });
  },
};
