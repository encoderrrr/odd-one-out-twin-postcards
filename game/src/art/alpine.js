// Postcard No. 1 — The Cable-Car Station, painted twice.
import { alt, sky, disc, ring, box, roundBox, poly, line, ellipse, label, pine, cloud, speckle } from './brush.js';

function gondola(ctx, x, y, body) {
  line(ctx, x, y - 58, x, y - 22, '#3c3550', 4);
  roundBox(ctx, x - 30, y - 24, 60, 52, 9, body);
  roundBox(ctx, x - 22, y - 16, 44, 24, 5, '#cfe9f5');
  line(ctx, x, y - 16, x, y + 8, body, 4);
  box(ctx, x - 30, y + 16, 60, 6, 'rgba(0,0,0,0.22)');
  disc(ctx, x - 12, y - 2, 6, '#8a5a3b');
  disc(ctx, x + 12, y - 2, 6, '#5b3a24');
}

export function paintAlpine(ctx, twin) {
  sky(ctx, 560, 500, [[0, '#7fb2dd'], [0.55, '#cfe3f2'], [1, '#f6e3c2']]);
  disc(ctx, 486, 62, 30, '#ffd873');
  ring(ctx, 486, 62, 42, 'rgba(255,216,115,0.45)', 8);
  cloud(ctx, 120, 58, 1, 'rgba(255,255,255,0.92)');
  cloud(ctx, 330, 42, 0.8, 'rgba(255,255,255,0.85)');

  // Far ridge and summit, flag at (392, 96).
  poly(ctx, [[0, 300], [140, 130], [250, 250], [392, 84], [560, 270], [560, 500], [0, 500]], '#8fa8c8');
  poly(ctx, [[356, 128], [392, 84], [428, 128], [406, 116], [392, 130], [378, 116]], '#ffffff');
  poly(ctx, [[108, 168], [140, 130], [172, 168], [152, 156], [140, 168], [126, 156]], '#ffffff');
  line(ctx, 392, 84, 392, 58, '#4a3b2c', 3);
  poly(ctx, [[392, 58], [418, 66], [392, 76]], alt(twin, '#d64541', '#2e9e8f'));
  poly(ctx, [[0, 380], [180, 240], [360, 360], [560, 300], [560, 500], [0, 500]], '#5d7fa6');

  // The cable and its cars.
  line(ctx, -10, 40, 570, 236, '#3c3550', 3);
  line(ctx, -10, 52, 570, 248, 'rgba(60,53,80,0.55)', 2);
  if (twin) gondola(ctx, 96, 96, '#e8a13a');
  gondola(ctx, 318, 168, alt(twin, '#d64541', '#1f8a8a'));

  // Snowfield.
  poly(ctx, [[0, 392], [160, 356], [360, 392], [560, 368], [560, 500], [0, 500]], '#f4f8fc');
  ellipse(ctx, 120, 470, 150, 26, '#e2edf7');
  ellipse(ctx, 450, 478, 140, 24, '#e2edf7');
  speckle(ctx, 41, 130, 560, 500, 'rgba(255,255,255,0.8)', 2);

  pine(ctx, 36, 420, 1.1, '#24513f', '#2f6b52');
  pine(ctx, 540, 430, 1.2, '#24513f', '#2f6b52');
  pine(ctx, 500, 402, 0.8, '#1d4434', '#2a5f49');
  pine(ctx, 128, 372, 0.75, '#1d4434', '#2a5f49');

  // Chalet, lit window at (452, 318).
  box(ctx, 398, 300, 108, 84, '#8a5a3b');
  for (let i = 0; i < 5; i++) line(ctx, 398, 314 + i * 16, 506, 314 + i * 16, 'rgba(0,0,0,0.16)', 3);
  poly(ctx, [[386, 304], [452, 258], [518, 304]], '#5b3a24');
  poly(ctx, [[386, 304], [452, 258], [518, 304], [500, 304], [452, 272], [404, 304]], '#ffffff');
  roundBox(ctx, 434, 300, 36, 36, 4, alt(twin, '#ffd873', '#3c3550'));
  line(ctx, 452, 300, 452, 336, '#5b3a24', 4);
  line(ctx, 434, 318, 470, 318, '#5b3a24', 4);
  roundBox(ctx, 406, 338, 26, 46, 3, '#4a2f1d');
  disc(ctx, 426, 362, 3, '#f2c14e');
  box(ctx, 478, 268, 14, 30, '#7a4a30');
  cloud(ctx, 492, 244, 0.45, 'rgba(255,255,255,0.85)');
  label(ctx, 'STATION', 452, 352, 13, '#f6e3c2');

  // Signpost at (176, 392).
  box(ctx, 172, 356, 8, 74, '#5b3a24');
  const dir = alt(twin, 1, -1);
  poly(ctx, [[176, 360], [176 + 62 * dir, 360], [176 + 78 * dir, 370], [176 + 62 * dir, 380], [176, 380]], '#e8a13a');
  label(ctx, alt(twin, 'SUMMIT', 'LAKE'), 176 + 30 * dir, 371, 13, '#4a2f1d');
  poly(ctx, [[176, 386], [176 - 54 * dir, 386], [176 - 68 * dir, 395], [176 - 54 * dir, 404], [176, 404]], '#2e9e8f');
  label(ctx, 'VILLAGE', 176 - 26 * dir, 396, 11, '#ffffff');

  // Snowman at (74, 300): two snowballs, or three on the twin.
  disc(ctx, 74, 330, 30, '#ffffff');
  disc(ctx, 74, alt(twin, 288, 296), alt(twin, 21, 19), '#ffffff');
  if (twin) disc(ctx, 74, 268, 14, '#ffffff');
  const headY = alt(twin, 288, 268);
  disc(ctx, 67, headY - 4, 3, '#26303c');
  disc(ctx, 81, headY - 4, 3, '#26303c');
  poly(ctx, [[74, headY + 2], [92, headY + 6], [74, headY + 9]], '#e8730c');
  line(ctx, 50, 322, 22, 296, '#5b3a24', 4);
  line(ctx, 98, 322, 124, 300, '#5b3a24', 4);
  box(ctx, 60, headY - 26, 28, 6, '#26303c');
  box(ctx, 65, headY - 42, 18, 17, '#26303c');
  disc(ctx, 74, 326, 3.5, '#26303c');
  disc(ctx, 74, 340, 3.5, '#26303c');

  // Sled at (250, 448), parcels only on the original.
  line(ctx, 196, 466, 308, 466, '#8a5a3b', 5);
  line(ctx, 206, 466, 214, 450, '#8a5a3b', 4);
  line(ctx, 292, 466, 284, 450, '#8a5a3b', 4);
  box(ctx, 204, 444, 96, 8, '#a9713f');
  if (!twin) {
    roundBox(ctx, 216, 414, 34, 30, 3, '#c96f4a');
    roundBox(ctx, 252, 422, 30, 22, 3, '#2e9e8f');
    line(ctx, 233, 414, 233, 444, '#f6e3c2', 3);
    line(ctx, 267, 422, 267, 444, '#f6e3c2', 3);
  } else {
    ellipse(ctx, 250, 440, 34, 7, '#e2edf7');
  }
  line(ctx, 308, 458, 338, 442, '#d64541', 3);
}
