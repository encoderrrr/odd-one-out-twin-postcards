// All drawing for Odd One Out: the twin postcards, markers on every
// difference found, the remaining counter, HUD and cards.
import { PANEL, SCENES } from './config.js';
import { paintAlpine } from './art/alpine.js';
import { paintGarden } from './art/garden.js';
import { paintReef } from './art/reef.js';
import { paintRooftop } from './art/rooftop.js';

export const PAINTERS = { alpine: paintAlpine, garden: paintGarden, reef: paintReef, rooftop: paintRooftop };
export const LAYOUT = {
  left: { x: 28, y: 118 },
  right: { x: 692, y: 118 },
  width: 1280,
  height: 720,
};

const INK = '#241b3a';
const PAPER = '#f7f0dc';
const GOLD = '#f2c14e';
const GREEN = '#2fae5f';

function rr(ctx, x, y, w, h, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function text(ctx, value, x, y, size, colour, align = 'left', weight = 700) {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

function drawPanel(ctx, state, origin, twin, now) {
  const scene = SCENES[state.sceneIndex];
  ctx.save();
  rr(ctx, origin.x - 6, origin.y - 6, PANEL.w + 12, PANEL.h + 12, 14, PAPER);
  ctx.beginPath();
  ctx.roundRect(origin.x, origin.y, PANEL.w, PANEL.h, 8);
  ctx.clip();
  ctx.translate(origin.x, origin.y);
  PAINTERS[scene.id](ctx, twin);

  // Markers on the differences found so far — on BOTH postcards.
  scene.diffs.forEach((diff, i) => {
    if (!state.found.has(i)) return;
    const pop = Math.min(1, (now - (state.foundAt[i] || 0)) / 260);
    const r = diff.r * (0.6 + 0.4 * pop) + 6;
    ctx.strokeStyle = GREEN;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r + 4, 0, Math.PI * 2);
    ctx.stroke();
    // Tick badge.
    ctx.fillStyle = GREEN;
    ctx.beginPath();
    ctx.arc(diff.x + r * 0.72, diff.y - r * 0.72, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(diff.x + r * 0.72 - 6, diff.y - r * 0.72);
    ctx.lineTo(diff.x + r * 0.72 - 1.5, diff.y - r * 0.72 + 5);
    ctx.lineTo(diff.x + r * 0.72 + 7, diff.y - r * 0.72 - 6);
    ctx.stroke();
  });

  // Gold dashed reveal for missed spots after time-up.
  if (state.mode === 'timeup') {
    scene.diffs.forEach((diff, i) => {
      if (state.found.has(i)) return;
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 4;
      ctx.setLineDash([9, 7]);
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, diff.r + 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    });
  }

  // Hint shimmer over one unfound spot.
  if (state.hintIndex !== null && state.mode === 'playing' && !state.found.has(state.hintIndex)) {
    const diff = scene.diffs[state.hintIndex];
    const pulse = 1 + Math.sin(now / 160) * 0.1;
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 4.5;
    ctx.setLineDash([10, 7]);
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, (diff.r + 12) * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Wrong-guess X, fading.
  for (const miss of state.misses) {
    if (miss.twin !== twin) continue;
    const age = now - miss.at;
    if (age > 700) continue;
    ctx.strokeStyle = `rgba(214,69,65,${1 - age / 700})`;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(miss.x - 15, miss.y - 15);
    ctx.lineTo(miss.x + 15, miss.y + 15);
    ctx.moveTo(miss.x + 15, miss.y - 15);
    ctx.lineTo(miss.x - 15, miss.y + 15);
    ctx.stroke();
  }

  // Mouse reticle, mirrored as a ghost on the other postcard.
  if (state.mode === 'playing' && state.pointer) {
    const ghost = state.pointer.twin !== twin;
    ctx.strokeStyle = ghost ? 'rgba(36,27,58,0.4)' : INK;
    ctx.lineWidth = ghost ? 2 : 3;
    ctx.beginPath();
    ctx.arc(state.pointer.x, state.pointer.y, 17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = ghost ? 'rgba(36,27,58,0.4)' : INK;
    ctx.beginPath();
    ctx.arc(state.pointer.x, state.pointer.y, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Panel caption pill.
  const caption = twin ? 'THE TWIN' : 'ORIGINAL';
  rr(ctx, origin.x + 14, origin.y + 12, 118, 30, 15, 'rgba(36,27,58,0.82)');
  text(ctx, caption, origin.x + 73, origin.y + 28, 15, PAPER, 'center');
}

function drawHud(ctx, state) {
  const scene = SCENES[state.sceneIndex];
  const remaining = scene.diffs.length - state.found.size;
  text(ctx, 'ODD ONE OUT', 28, 34, 30, PAPER, 'left', 800);
  text(ctx, `${scene.place} — ${scene.title}`, 28, 68, 17, '#cfc6ea', 'left', 400);

  // The remaining counter, big in the middle.
  rr(ctx, 520, 12, 240, 76, 16, remaining === 0 ? GREEN : GOLD);
  text(ctx, remaining === 0 ? 'ALL FOUND!' : `${remaining} LEFT`, 640, 42, 38, INK, 'center', 800);
  text(ctx, `${state.found.size} of ${scene.diffs.length} differences found`, 640, 72, 15, INK, 'center');

  // Progress pips.
  scene.diffs.forEach((_, i) => {
    ctx.fillStyle = i < state.found.size ? GREEN : 'rgba(247,240,220,0.3)';
    ctx.beginPath();
    ctx.arc(592 + i * 16, 102, 5.5, 0, Math.PI * 2);
    ctx.fill();
  });

  const mins = Math.floor(Math.max(0, state.secondsLeft) / 60);
  const secs = Math.floor(Math.max(0, state.secondsLeft) % 60);
  const urgent = state.secondsLeft <= 30 && state.mode === 'playing';
  text(ctx, `TIME ${mins}:${String(secs).padStart(2, '0')}`, 1252, 32, 26, urgent ? '#ff7a72' : PAPER, 'right', 800);
  text(ctx, `SCORE ${state.score.toLocaleString('en-GB')}`, 1252, 62, 18, '#cfc6ea', 'right');
  text(ctx, `HINTS ${'●'.repeat(state.hintsLeft)}${'○'.repeat(Math.max(0, 3 - state.hintsLeft))}` +
    (state.streak > 1 ? `   STREAK ×${state.streak}` : ''), 1252, 86, 16, GOLD, 'right');

  // Timer bar.
  rr(ctx, 28, 92, 430, 9, 5, 'rgba(247,240,220,0.22)');
  const frac = Math.max(0, Math.min(1, state.secondsLeft / state.secondsTotal));
  if (frac > 0) rr(ctx, 28, 92, 430 * frac, 9, 5, urgent ? '#ff7a72' : '#7fd4c1');
}

function drawFooter(ctx, state) {
  if (state.toast) {
    rr(ctx, 340, 634, 600, 40, 20, 'rgba(47,174,95,0.95)');
    text(ctx, state.toast, 640, 655, 18, '#ffffff', 'center');
  } else {
    text(ctx, 'Click either postcard to mark a difference · H hint · P pause · M mute · R restart · 1–4 postcard',
      640, 655, 16, '#a99fd0', 'center', 400);
  }
  // Scene tabs.
  SCENES.forEach((scene, i) => {
    const x = 430 + i * 108;
    const active = i === state.sceneIndex;
    const locked = i > state.unlocked;
    rr(ctx, x, 682, 98, 28, 14, active ? GOLD : 'rgba(247,240,220,0.16)');
    text(ctx, locked ? `🔒 ${i + 1}` : `${i + 1} · ${scene.title.split(' ').pop()}`,
      x + 49, 697, 13, active ? INK : '#cfc6ea', 'center');
  });
}

function drawCard(ctx, title, lines, button) {
  ctx.fillStyle = 'rgba(18,12,34,0.62)';
  ctx.fillRect(0, 0, LAYOUT.width, LAYOUT.height);
  rr(ctx, 340, 190, 600, 330, 22, PAPER);
  text(ctx, title, 640, 248, 40, INK, 'center', 800);
  lines.forEach((line, i) => text(ctx, line, 640, 300 + i * 34, 19, '#4a3f6b', 'center', 400));
  if (button) {
    rr(ctx, 500, 438, 280, 56, 28, GREEN);
    text(ctx, button, 640, 467, 21, '#ffffff', 'center', 800);
  }
}

export function drawGame(ctx, state, now) {
  const bg = ctx.createLinearGradient(0, 0, 0, LAYOUT.height);
  bg.addColorStop(0, '#241b3a');
  bg.addColorStop(1, '#171226');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, LAYOUT.width, LAYOUT.height);
  drawHud(ctx, state);
  drawPanel(ctx, state, LAYOUT.left, 0, now);
  drawPanel(ctx, state, LAYOUT.right, 1, now);
  drawFooter(ctx, state);

  if (state.mode === 'menu') {
    const scene = SCENES[state.sceneIndex];
    drawCard(ctx, 'Odd One Out', [
      'Two postcards, side by side — almost the same.',
      `Seven differences hide in ${scene.title}.`,
      'Click either picture to mark one. Wrong guesses',
      'cost 100 points and 5 seconds. Three hints per card.',
    ], 'START THE HUNT');
  } else if (state.mode === 'paused') {
    drawCard(ctx, 'Paused', ['The postcards are waiting.', 'Press P or click to keep hunting.'], 'RESUME');
  } else if (state.mode === 'cleared') {
    const last = state.sceneIndex === SCENES.length - 1;
    drawCard(ctx, 'Postcard Complete!', [
      `All 7 differences found · ${'★'.repeat(state.stars)}${'☆'.repeat(3 - state.stars)}`,
      `Time bonus +${state.lastBonus} · Score ${state.score.toLocaleString('en-GB')}`,
      last ? 'That was the last postcard in the set.' : 'The next postcard is unlocked.',
    ], last ? 'PLAY AGAIN' : 'NEXT POSTCARD');
  } else if (state.mode === 'timeup') {
    const remaining = SCENES[state.sceneIndex].diffs.length - state.found.size;
    drawCard(ctx, "Time's Up", [
      `${remaining} difference${remaining === 1 ? '' : 's'} stayed hidden —`,
      'ringed in gold on both postcards.',
      `Score ${state.score.toLocaleString('en-GB')}`,
    ], 'TRY AGAIN');
  }
}
