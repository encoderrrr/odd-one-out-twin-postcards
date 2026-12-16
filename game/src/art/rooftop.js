// Postcard No. 4 — The Astronomer's Rooftop, painted twice.
import { alt, sky, disc, ring, box, roundBox, poly, line, ellipse, label, star, speckle } from './brush.js';

function chimney(ctx, x, y, smoking) {
  box(ctx, x - 16, y, 32, 64, '#8a4a42');
  for (let i = 0; i < 4; i++) line(ctx, x - 16, y + 14 + i * 15, x + 16, y + 14 + i * 15, 'rgba(0,0,0,0.2)', 3);
  box(ctx, x - 20, y - 8, 40, 10, '#6e3830');
  if (smoking) {
    ellipse(ctx, x + 6, y - 26, 15, 10, 'rgba(220,220,235,0.75)');
    ellipse(ctx, x + 24, y - 46, 20, 13, 'rgba(220,220,235,0.6)');
    ellipse(ctx, x + 48, y - 68, 26, 16, 'rgba(220,220,235,0.45)');
  }
}

export function paintRooftop(ctx, twin) {
  sky(ctx, 560, 500, [[0, '#141b3d'], [0.6, '#232c5c'], [1, '#3a3468']]);
  speckle(ctx, 777, 240, 560, 330, 'rgba(255,255,255,0.85)', 2);
  // Milky Way band.
  ctx.save();
  ctx.translate(280, 130);
  ctx.rotate(-0.42);
  ellipse(ctx, 0, 0, 330, 42, 'rgba(200,205,255,0.13)');
  ellipse(ctx, 0, 0, 330, 22, 'rgba(220,225,255,0.13)');
  ctx.restore();
  for (const [x, y, r] of [[70, 70, 7], [180, 44, 6], [352, 60, 7], [120, 210, 6], [520, 190, 6]]) {
    star(ctx, x, y, r, '#fff3c4');
  }

  // Moon at (462, 92); a crater ring appears on the twin.
  disc(ctx, 462, 92, 38, '#f6ecc8');
  ring(ctx, 462, 92, 50, 'rgba(246,236,200,0.3)', 10);
  disc(ctx, 446, 78, 8, '#e3d5a8');
  disc(ctx, 478, 108, 6, '#e3d5a8');
  if (twin) {
    ring(ctx, 462, 92, 17, '#c9b57e', 5);
    disc(ctx, 462, 92, 7, '#e3d5a8');
  }
  disc(ctx, 452, 96, 3, '#8a7a4d');
  disc(ctx, 472, 96, 3, '#8a7a4d');

  // Comet at (96, 180), twin only.
  if (twin) {
    const g = ctx.createLinearGradient(40, 214, 108, 172);
    g.addColorStop(0, 'rgba(160,220,255,0)');
    g.addColorStop(1, 'rgba(200,240,255,0.9)');
    ctx.fillStyle = g;
    poly(ctx, [[104, 164], [118, 180], [44, 222], [30, 206]], g);
    disc(ctx, 104, 172, 10, '#eaf7ff');
    star(ctx, 104, 172, 16, 'rgba(234,247,255,0.85)');
  }

  // Distant rooftops.
  poly(ctx, [[0, 330], [90, 282], [190, 330], [300, 288], [420, 330], [500, 296], [560, 330], [560, 500], [0, 500]], '#1c2148');
  for (const [x, y] of [[52, 348], [140, 360], [252, 350], [356, 362], [520, 352]]) {
    roundBox(ctx, x, y, 16, 22, 3, '#ffd873');
  }

  // Our roof terrace.
  poly(ctx, [[0, 500], [0, 428], [560, 404], [560, 500]], '#4a3550');
  for (let i = 0; i < 9; i++) line(ctx, i * 70, 430 - i * 3, i * 70 - 26, 500, 'rgba(0,0,0,0.22)', 4);
  box(ctx, 0, 420, 560, 10, '#6b4a5e');
  for (let x = 18; x < 560; x += 46) box(ctx, x, 396, 7, 28, '#6b4a5e');
  box(ctx, 0, 392, 560, 8, '#7d5870');

  chimney(ctx, 84, 316, true);
  chimney(ctx, 310, 150 + 166, !twin);

  // Dormer at (500, 300): dark, or lit on the twin.
  box(ctx, 462, 300, 76, 92, '#5e4258');
  poly(ctx, [[452, 302], [500, 262], [548, 302]], '#3a2c44');
  roundBox(ctx, 480, 316, 40, 52, 16, alt(twin, '#232c5c', '#ffd873'));
  line(ctx, 500, 316, 500, 368, '#3a2c44', 4);
  line(ctx, 480, 342, 520, 342, '#3a2c44', 4);
  if (twin) ring(ctx, 500, 342, 40, 'rgba(255,216,115,0.35)', 12);

  // Telescope at (200, 300): aimed at a star, or swung to the moon.
  const aim = alt(twin, -0.62, -0.28);
  line(ctx, 200, 356, 168, 428, '#8a6d3b', 8);
  line(ctx, 200, 356, 232, 428, '#8a6d3b', 8);
  line(ctx, 200, 356, 200, 428, '#755c30', 8);
  ctx.save();
  ctx.translate(200, 340);
  ctx.rotate(aim);
  roundBox(ctx, -96, -17, 192, 34, 15, '#b08a45');
  roundBox(ctx, 58, -21, 42, 42, 10, '#8a6d3b');
  disc(ctx, 100, 0, 15, '#bfe6f5');
  roundBox(ctx, -118, -9, 26, 18, 6, '#5e4825');
  box(ctx, -30, -24, 60, 8, '#8a6d3b');
  ctx.restore();
  disc(ctx, 200, 356, 12, '#5e4825');
  // Astronomer beside it.
  disc(ctx, 262, 352, 16, '#f2c9a0');
  poly(ctx, [[244, 340], [280, 340], [262, 306]], '#3a3468');
  star(ctx, 262, 330, 7, '#ffd873');
  poly(ctx, [[246, 368], [278, 368], [288, 432], [236, 432]], '#4a4390');
  line(ctx, 250, 382, 226, 362, '#4a4390', 11);
  line(ctx, 276, 382, 296, 404, '#4a4390', 11);

  // Star chart easel at (380, 380); constellation flips on the twin.
  line(ctx, 352, 436, 380, 330, '#6b4423', 7);
  line(ctx, 408, 436, 380, 330, '#6b4423', 7);
  roundBox(ctx, 338, 330, 84, 96, 5, '#f3ead2');
  label(ctx, 'CHART 7', 380, 346, 13, '#4a4390');
  const flip = alt(twin, 1, -1);
  const pts = [[356, 402], [368, 380], [380, 392], [394, 366], [406, 384]]
    .map(([x, y]) => [380 + (x - 380) * flip, y]);
  ctx.strokeStyle = '#4a4390';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  for (const [x, y] of pts) star(ctx, x, y, 6, '#b08a45');

  // Potted fern at (120, 430); a flower sprouts on the twin.
  poly(ctx, [[92, 436], [148, 436], [140, 478], [100, 478]], '#c96f4a');
  box(ctx, 88, 428, 64, 12, '#a9552f');
  for (let i = -3; i <= 3; i++) {
    ctx.strokeStyle = '#3e9e6b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(120, 432);
    ctx.quadraticCurveTo(120 + i * 12, 402, 120 + i * 17, 384 + Math.abs(i) * 7);
    ctx.stroke();
  }
  if (twin) {
    line(ctx, 120, 432, 120, 392, '#3e9e6b', 5);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      disc(ctx, 120 + Math.cos(a) * 13, 384 + Math.sin(a) * 13, 9, '#e88ca0');
    }
    disc(ctx, 120, 384, 8, '#ffd873');
  }
  label(ctx, 'OBSERVATORY No. 4', 120, 492, 12, '#cfc6ea');
}
