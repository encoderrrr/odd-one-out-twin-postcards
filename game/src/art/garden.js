// Postcard No. 2 — The Beekeeper's Garden, painted twice.
import { alt, sky, disc, box, roundBox, poly, line, ellipse, label, cloud, speckle } from './brush.js';

function hive(ctx, x, y, w, h, bands) {
  for (let i = 0; i < bands.length; i++) {
    roundBox(ctx, x - w / 2, y + (h / bands.length) * i, w, h / bands.length + 2, 6, bands[i]);
  }
  poly(ctx, [[x - w / 2 - 8, y + 2], [x + w / 2 + 8, y + 2], [x, y - 26]], '#7a4a30');
  roundBox(ctx, x - 13, y + h - 24, 26, 15, 7, '#4a2f1d');
  box(ctx, x - w / 2 + 4, y + h, w - 8, 8, '#8a5a3b');
}

function sunflower(ctx, x, y, s, facing) {
  line(ctx, x, y + 120 * s, x, y + 16 * s, '#3e7d3a', 6 * s);
  ellipse(ctx, x - 20 * s, y + 74 * s, 20 * s, 9 * s, '#4c9448', -0.6);
  ellipse(ctx, x + 20 * s, y + 92 * s, 20 * s, 9 * s, '#3e7d3a', 0.6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 26 * s, y + Math.sin(a) * 26 * s, 15 * s, 7 * s, '#f2b705', a);
  }
  disc(ctx, x, y, 21 * s, '#6b4423');
  disc(ctx, x, y, 15 * s, '#7d5228');
  if (facing) {
    disc(ctx, x - 6 * s, y - 3 * s, 2.6 * s, '#3a2812');
    disc(ctx, x + 6 * s, y - 3 * s, 2.6 * s, '#3a2812');
    ctx.strokeStyle = '#3a2812';
    ctx.lineWidth = 2.4 * s;
    ctx.beginPath();
    ctx.arc(x, y + 2 * s, 7 * s, 0.25, Math.PI - 0.25);
    ctx.stroke();
  } else {
    speckle(ctx, 7, 26, 0, 0, '#54371a', 1);
    for (let i = 0; i < 9; i++) disc(ctx, x - 10 * s + (i % 3) * 10 * s, y - 9 * s + Math.floor(i / 3) * 9 * s, 2.2 * s, '#54371a');
  }
}

function bee(ctx, x, y, s = 1) {
  ellipse(ctx, x, y, 9 * s, 6.5 * s, '#f2b705');
  box(ctx, x - 3 * s, y - 6 * s, 3.4 * s, 12 * s, '#26303c');
  box(ctx, x + 2.5 * s, y - 6 * s, 3.4 * s, 12 * s, '#26303c');
  ellipse(ctx, x - 1 * s, y - 9 * s, 7 * s, 4 * s, 'rgba(255,255,255,0.75)', -0.5);
}

export function paintGarden(ctx, twin) {
  sky(ctx, 560, 500, [[0, '#8ec9e8'], [0.6, '#d8efc9'], [1, '#f7ecc8']]);
  disc(ctx, 66, 58, 27, '#ffd873');
  cloud(ctx, 210, 52, 0.9, 'rgba(255,255,255,0.92)');
  cloud(ctx, 440, 74, 0.75, 'rgba(255,255,255,0.88)');

  // Rolling hedge and lawn.
  poly(ctx, [[0, 300], [140, 252], [320, 286], [560, 246], [560, 500], [0, 500]], '#79b264');
  poly(ctx, [[0, 372], [200, 338], [420, 366], [560, 344], [560, 500], [0, 500]], '#5f9c4c');
  speckle(ctx, 99, 220, 560, 500, 'rgba(255,255,255,0.35)', 2);

  // Apple tree at (64, 150).
  box(ctx, 56, 196, 16, 96, '#6b4423');
  line(ctx, 64, 220, 30, 178, '#6b4423', 9);
  line(ctx, 64, 212, 102, 172, '#6b4423', 9);
  disc(ctx, 64, 142, 56, '#3e7d3a');
  disc(ctx, 26, 168, 36, '#4c9448');
  disc(ctx, 104, 166, 38, '#35703a');
  disc(ctx, 64, 104, 38, '#4c9448');
  if (!twin) {
    for (const [x, y] of [[40, 128], [82, 116], [58, 162], [96, 150], [28, 176], [74, 88], [104, 182]]) {
      disc(ctx, x, y, 8, '#d64541');
      line(ctx, x, y - 8, x + 3, y - 13, '#4a2f1d', 2.4);
    }
  }

  // Bee trail around (300, 120): a straight dotted path, or a loop.
  ctx.strokeStyle = 'rgba(90,70,30,0.55)';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([2, 7]);
  ctx.beginPath();
  if (twin) ctx.arc(300, 120, 34, 0, Math.PI * 2);
  else { ctx.moveTo(238, 142); ctx.quadraticCurveTo(300, 96, 366, 132); }
  ctx.stroke();
  ctx.setLineDash([]);
  bee(ctx, 258, 128); bee(ctx, 300, alt(twin, 112, 86)); bee(ctx, 344, 122);
  bee(ctx, 180, 210, 0.85); bee(ctx, 486, 168, 0.85);

  // Sunflowers; the tall one at (452, 210) turns away on the twin.
  sunflower(ctx, 388, 238, 0.82, true);
  sunflower(ctx, 452, 210, 1, !twin);
  sunflower(ctx, 516, 252, 0.72, true);

  // Hives; the tall hive at (118, 330) swaps its band order.
  hive(ctx, 118, 268, 86, 116, alt(twin,
    ['#f2b705', '#f7ecc8', '#f2b705', '#f7ecc8'],
    ['#f7ecc8', '#f2b705', '#f7ecc8', '#f2b705']));
  hive(ctx, 226, 312, 66, 80, ['#7fb2dd', '#eaf3fb', '#7fb2dd']);
  hive(ctx, 306, 330, 56, 64, ['#e88ca0', '#fbe9ee', '#e88ca0']);

  // Beekeeper at (356, 340), smoker down or raised.
  disc(ctx, 356, 300, 17, '#f2c9a0');
  ellipse(ctx, 356, 284, 27, 8, '#f7ecc8');
  roundBox(ctx, 340, 262, 32, 22, 8, '#f7ecc8');
  ctx.strokeStyle = 'rgba(120,120,120,0.6)';
  ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i++) line(ctx, 356 + i * 7, 282, 356 + i * 7, 316, 'rgba(120,120,120,0.45)', 1.6);
  roundBox(ctx, 336, 318, 40, 58, 10, '#f3ead2');
  box(ctx, 336, 352, 40, 7, '#d9c9a3');
  box(ctx, 342, 376, 11, 44, '#e8dcbc');
  box(ctx, 359, 376, 11, 44, '#e8dcbc');
  const handY = alt(twin, 362, 322);
  line(ctx, 374, 330, 398, handY, '#f3ead2', 11);
  line(ctx, 338, 330, 318, 360, '#f3ead2', 11);
  poly(ctx, [[390, handY - 4], [410, handY - 4], [404, handY - 26], [396, handY - 26]], '#9aa5ad');
  box(ctx, 388, handY - 6, 24, 18, '#c96f4a');
  if (twin) cloud(ctx, 404, handY - 44, 0.4, 'rgba(240,240,240,0.9)');

  // Watering can at (210, 430).
  const can = alt(twin, '#2e9e8f', '#7c4dbd');
  roundBox(ctx, 184, 414, 52, 38, 8, can);
  line(ctx, 186, 424, 158, 402, can, 9);
  disc(ctx, 154, 400, 9, can);
  ctx.strokeStyle = can;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(210, 414, 20, Math.PI, 0);
  ctx.stroke();
  for (let i = 0; i < 5; i++) line(ctx, 146 - i * 3, 414 + i * 4, 140 - i * 3, 428 + i * 4, 'rgba(90,160,220,0.8)', 2.6);

  // Wheelbarrow at (500, 400); pumpkins appear on the twin.
  poly(ctx, [[452, 402], [536, 402], [520, 438], [466, 438]], '#4c9448');
  disc(ctx, 494, 452, 15, '#26303c');
  disc(ctx, 494, 452, 6, '#9aa5ad');
  line(ctx, 466, 438, 442, 456, '#6b4423', 6);
  line(ctx, 520, 438, 540, 456, '#6b4423', 6);
  if (twin) {
    disc(ctx, 478, 394, 17, '#e8730c');
    disc(ctx, 508, 390, 19, '#f08300');
    line(ctx, 478, 378, 480, 368, '#3e7d3a', 4);
    line(ctx, 508, 372, 510, 362, '#3e7d3a', 4);
  } else {
    ellipse(ctx, 494, 398, 30, 10, '#8a5a3b');
    for (const x of [472, 490, 510]) line(ctx, x, 392, x + 6, 380, '#6b4423', 4);
  }

  // Flower border along the bottom.
  for (let i = 0; i < 14; i++) {
    const x = 24 + i * 39;
    line(ctx, x, 500, x, 478, '#3e7d3a', 3.4);
    disc(ctx, x, 472, 7, ['#e88ca0', '#f2b705', '#ffffff', '#c96f4a'][i % 4]);
    disc(ctx, x, 472, 3, '#6b4423');
  }
  label(ctx, 'HONEY LANE', 118, 246, 14, '#6b4423');
}
