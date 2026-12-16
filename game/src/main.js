// Odd One Out — game state, input, guessing, hints and the clock.
import { PANEL, RULES, SCENES } from './config.js';
import { LAYOUT, drawGame } from './render.js';
import { sfx, setMuted, isMuted } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');

export const state = {
  mode: 'menu', // menu | playing | paused | cleared | timeup
  sceneIndex: 0,
  unlocked: 0,
  found: new Set(),
  foundAt: {},
  misses: [],
  mistakes: 0,
  score: 0,
  streak: 0,
  hintsLeft: RULES.hintsPerScene,
  hintIndex: null,
  secondsLeft: RULES.secondsPerScene,
  secondsTotal: RULES.secondsPerScene,
  pointer: null,
  toast: null,
  toastUntil: 0,
  stars: 0,
  lastBonus: 0,
  frozen: false,
};

let lastTickSecond = Math.ceil(state.secondsLeft);
let lastFrame = performance.now();

export function startScene(index, keepScore = true) {
  state.sceneIndex = index;
  state.found = new Set();
  state.foundAt = {};
  state.misses = [];
  state.mistakes = 0;
  state.streak = 0;
  state.hintsLeft = RULES.hintsPerScene;
  state.hintIndex = null;
  state.secondsLeft = RULES.secondsPerScene;
  state.secondsTotal = RULES.secondsPerScene;
  state.toast = null;
  if (!keepScore) state.score = 0;
  state.mode = 'playing';
  lastTickSecond = Math.ceil(state.secondsLeft);
}

function toast(message, now) {
  state.toast = message;
  state.toastUntil = now + 2600;
}

export function guess(x, y, twin, now = performance.now()) {
  if (state.mode !== 'playing') return false;
  const scene = SCENES[state.sceneIndex];
  const hit = scene.diffs.findIndex((diff, i) =>
    !state.found.has(i) && Math.hypot(diff.x - x, diff.y - y) <= diff.r + 8);
  if (hit >= 0) {
    state.found.add(hit);
    state.foundAt[hit] = now;
    state.streak += 1;
    const points = RULES.basePoints + (state.streak - 1) * RULES.streakStep;
    state.score += points;
    if (state.hintIndex === hit) state.hintIndex = null;
    sfx.found(state.streak);
    toast(`Found: ${scene.diffs[hit].label}  (+${points})`, now);
    if (state.found.size === scene.diffs.length) clearScene(now);
    return true;
  }
  state.mistakes += 1;
  state.streak = 0;
  state.score = Math.max(0, state.score - RULES.wrongPoints);
  state.secondsLeft = Math.max(0, state.secondsLeft - RULES.wrongSeconds);
  state.misses.push({ x, y, twin, at: now });
  sfx.wrong();
  toast(`Not there — −${RULES.wrongPoints} points, −${RULES.wrongSeconds} seconds`, now);
  if (state.secondsLeft <= 0) timeUp();
  return false;
}

function clearScene() {
  state.lastBonus = Math.round(state.secondsLeft) * RULES.timeBonusPerSecond;
  state.score += state.lastBonus;
  state.stars = state.mistakes === 0 && state.hintsLeft === RULES.hintsPerScene ? 3
    : state.mistakes <= 2 ? 2 : 1;
  state.unlocked = Math.max(state.unlocked, Math.min(SCENES.length - 1, state.sceneIndex + 1));
  state.mode = 'cleared';
  sfx.clear();
}

function timeUp() {
  state.mode = 'timeup';
  state.hintIndex = null;
  sfx.timeUp();
}

export function useHint(now = performance.now()) {
  if (state.mode !== 'playing' || state.hintsLeft <= 0) return;
  const scene = SCENES[state.sceneIndex];
  const unfound = scene.diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!unfound.length) return;
  state.hintIndex = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - RULES.hintCost);
  sfx.hint();
  toast(`Hint: watch the gold ring  (−${RULES.hintCost} points)`, now);
}

function panelPoint(event) {
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * LAYOUT.width;
  const y = ((event.clientY - rect.top) / rect.height) * LAYOUT.height;
  for (const [origin, twin] of [[LAYOUT.left, 0], [LAYOUT.right, 1]]) {
    if (x >= origin.x && x <= origin.x + PANEL.w && y >= origin.y && y <= origin.y + PANEL.h) {
      return { x: x - origin.x, y: y - origin.y, twin, pageX: x, pageY: y };
    }
  }
  return { pageX: x, pageY: y };
}

function activate(now) {
  sfx.click();
  if (state.mode === 'menu' || state.mode === 'paused') {
    if (state.mode === 'menu') startScene(state.sceneIndex, false);
    else state.mode = 'playing';
  } else if (state.mode === 'cleared') {
    if (state.sceneIndex === SCENES.length - 1) { state.unlocked = 0; startScene(0, false); }
    else startScene(state.sceneIndex + 1);
  } else if (state.mode === 'timeup') {
    startScene(state.sceneIndex);
  }
  return now;
}

canvas.addEventListener('pointermove', (event) => {
  const point = panelPoint(event);
  state.pointer = point.twin === undefined ? null : point;
});
canvas.addEventListener('pointerleave', () => { state.pointer = null; });
canvas.addEventListener('pointerdown', (event) => {
  canvas.focus();
  const point = panelPoint(event);
  const now = performance.now();
  // Scene tabs along the bottom.
  if (point.pageY >= 680 && point.pageY <= 714) {
    const index = Math.floor((point.pageX - 430) / 108);
    if (index >= 0 && index < SCENES.length && index <= state.unlocked) {
      startScene(index);
      return;
    }
  }
  if (state.mode !== 'playing') { activate(now); return; }
  if (point.twin !== undefined) guess(point.x, point.y, point.twin, now);
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const now = performance.now();
  if (key === 'h') useHint(now);
  else if (key === 'm') { setMuted(!isMuted()); toast(isMuted() ? 'Sound off' : 'Sound on', now); }
  else if (key === 'p' || key === 'escape') {
    if (state.mode === 'playing') state.mode = 'paused';
    else if (state.mode === 'paused') state.mode = 'playing';
  } else if (key === 'r') startScene(state.sceneIndex);
  else if (['1', '2', '3', '4'].includes(key)) {
    const index = Number(key) - 1;
    if (index <= state.unlocked) startScene(index);
  } else if (key === 'enter' || key === ' ') {
    if (state.mode === 'playing' && state.pointer) {
      guess(state.pointer.x, state.pointer.y, state.pointer.twin, now);
    } else activate(now);
    event.preventDefault();
  } else if (key.startsWith('arrow')) {
    const step = event.shiftKey ? 28 : 12;
    const pointer = state.pointer || { x: PANEL.w / 2, y: PANEL.h / 2, twin: 0 };
    if (key === 'arrowleft') pointer.x = Math.max(0, pointer.x - step);
    if (key === 'arrowright') pointer.x = Math.min(PANEL.w, pointer.x + step);
    if (key === 'arrowup') pointer.y = Math.max(0, pointer.y - step);
    if (key === 'arrowdown') pointer.y = Math.min(PANEL.h, pointer.y + step);
    state.pointer = pointer;
    event.preventDefault();
  } else if (key === 'tab') {
    if (state.pointer) state.pointer = { ...state.pointer, twin: state.pointer.twin ? 0 : 1 };
    event.preventDefault();
  }
});

function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!state.frozen && state.mode === 'playing') {
    state.secondsLeft = Math.max(0, state.secondsLeft - dt);
    const whole = Math.ceil(state.secondsLeft);
    if (whole !== lastTickSecond) {
      lastTickSecond = whole;
      if (whole <= 10 && whole > 0) sfx.tick();
    }
    if (state.secondsLeft <= 0) timeUp();
  }
  if (state.toast && now > state.toastUntil && !state.frozen) state.toast = null;
  drawGame(ctx, state, now);
  requestAnimationFrame(frame);
}

applyShot(state, startScene);
window.__oddOneOut = { state, guess, startScene, useHint };
requestAnimationFrame(frame);
