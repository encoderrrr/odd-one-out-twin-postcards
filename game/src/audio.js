// Tiny synthesized sound kit — no audio files, no network.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function tone(freq, at, length, type = 'sine', gain = 0.12) {
  if (muted) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    const start = ctx.currentTime + at;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    amp.gain.setValueAtTime(gain, start);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(amp).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + length + 0.02);
  } catch { /* sound is decoration; never break the game for it */ }
}

export const sfx = {
  found(streak) {
    const base = 523 + Math.min(streak, 6) * 45;
    tone(base, 0, 0.16, 'triangle', 0.16);
    tone(base * 1.5, 0.09, 0.22, 'triangle', 0.14);
  },
  wrong() { tone(160, 0, 0.2, 'sawtooth', 0.07); tone(120, 0.08, 0.24, 'sawtooth', 0.06); },
  hint() { tone(880, 0, 0.14, 'sine', 0.1); tone(1174, 0.12, 0.2, 'sine', 0.09); },
  tick() { tone(1046, 0, 0.06, 'square', 0.035); },
  clear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.3, 'triangle', 0.15)); },
  timeUp() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.32, 'triangle', 0.13)); },
  click() { tone(700, 0, 0.07, 'triangle', 0.08); },
};
