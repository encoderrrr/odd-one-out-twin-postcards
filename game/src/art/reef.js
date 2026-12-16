// Postcard No. 3 — The Coral Observatory, painted twice.
import { alt, sky, disc, ring, box, roundBox, poly, line, ellipse, label, star, speckle } from './brush.js';

function fish(ctx, x, y, s, colour, dir = 1) {
  ellipse(ctx, x, y, 20 * s, 10 * s, colour);
  poly(ctx, [[x - 18 * s * dir, y], [x - 32 * s * dir, y - 11 * s], [x - 32 * s * dir, y + 11 * s]], colour);
  disc(ctx, x + 11 * s * dir, y - 2 * s, 2.8 * s, '#12303c');
  line(ctx, x + 4 * s * dir, y - 8 * s, x + 4 * s * dir, y + 8 * s, 'rgba(255,255,255,0.55)', 3 * s);
}

function coral(ctx, x, y, s, colour) {
  ctx.strokeStyle = colour;
  ctx.lineCap = 'round';
  for (const [dx, dy, w] of [[0, -52, 11], [-24, -36, 8], [24, -40, 8], [-12, -62, 7], [14, -66, 7]]) {
    ctx.lineWidth = w * s;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + dx * s * 0.4, y + dy * s * 0.6, x + dx * s, y + dy * s);
    ctx.stroke();
    disc(ctx, x + dx * s, y + dy * s, w * s * 0.55, colour);
  }
}

export function paintReef(ctx, twin) {
  sky(ctx, 560, 500, [[0, '#1d6f8e'], [0.55, '#155a7d'], [1, '#0d3f5e']]);
  // Light shafts from the surface.
  for (const x of [60, 190, 330, 470]) {
    poly(ctx, [[x, 0], [x + 44, 0], [x + 96, 500], [x + 8, 500]], 'rgba(190,235,250,0.10)');
  }
  speckle(ctx, 123, 160, 560, 500, 'rgba(220,245,255,0.5)', 2);
  for (const [x, y, r] of [[150, 80, 5], [168, 52, 4], [420, 200, 5], [438, 168, 3.5], [96, 330, 4], [512, 90, 4]]) {
    ring(ctx, x, y, r, 'rgba(220,245,255,0.75)', 2);
  }

  // Sandy floor.
  poly(ctx, [[0, 438], [150, 414], [340, 436], [560, 420], [560, 500], [0, 500]], '#e3cf9e');
  ellipse(ctx, 140, 478, 130, 20, '#d5bd85');
  ellipse(ctx, 450, 484, 120, 18, '#d5bd85');

  // Turtle at (96, 140); a tiny hat on the twin.
  ellipse(ctx, 96, 146, 44, 27, '#4c8a5a');
  ellipse(ctx, 96, 140, 34, 20, '#6aa873');
  for (const [x, y] of [[80, 134], [100, 128], [114, 142], [88, 150]]) ring(ctx, x, y, 8, '#4c8a5a', 3);
  disc(ctx, 146, 140, 13, '#7fb98a');
  disc(ctx, 150, 136, 2.6, '#12303c');
  ellipse(ctx, 66, 172, 16, 7, '#6aa873', 0.7);
  ellipse(ctx, 122, 172, 16, 7, '#6aa873', -0.7);
  if (twin) {
    box(ctx, 132, 122, 28, 5, '#26303c');
    box(ctx, 137, 104, 18, 19, '#26303c');
    box(ctx, 137, 117, 18, 5, '#d64541');
  }

  // Jellyfish at (60, 280), twin only.
  if (twin) {
    ctx.fillStyle = 'rgba(232,140,200,0.85)';
    ctx.beginPath();
    ctx.arc(60, 272, 24, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    for (let i = -2; i <= 2; i++) {
      ctx.strokeStyle = 'rgba(232,140,200,0.8)';
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(60 + i * 9, 272);
      ctx.quadraticCurveTo(60 + i * 13, 292, 60 + i * 8, 312);
      ctx.stroke();
    }
    disc(ctx, 52, 262, 3, '#7c2d5e');
    disc(ctx, 68, 262, 3, '#7c2d5e');
  }

  // Fish shoal; one at (420, 120) swims the other way on the twin.
  fish(ctx, 368, 88, 0.8, '#f2b705');
  fish(ctx, 420, 120, 0.95, '#f08300', alt(twin, 1, -1));
  fish(ctx, 478, 84, 0.75, '#f2b705');
  fish(ctx, 452, 156, 0.7, '#e88ca0');
  fish(ctx, 180, 250, 0.65, '#7fd4c1', -1);
  fish(ctx, 510, 230, 0.8, '#7fd4c1', -1);

  // The diving bell, porthole lamp at (280, 210).
  line(ctx, 280, 0, 280, 96, '#8a6d3b', 5);
  for (let y = 14; y < 96; y += 18) ring(ctx, 280, y, 6, '#a98a4f', 3);
  ctx.fillStyle = '#b08a45';
  ctx.beginPath();
  ctx.arc(280, 196, 84, Math.PI, 0);
  ctx.lineTo(364, 300);
  ctx.lineTo(196, 300);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,235,190,0.35)';
  ctx.beginPath();
  ctx.arc(248, 168, 44, Math.PI * 0.9, Math.PI * 1.55);
  ctx.lineTo(248, 168);
  ctx.fill();
  box(ctx, 188, 296, 184, 16, '#8a6d3b');
  for (let i = 0; i < 7; i++) disc(ctx, 208 + i * 24, 304, 4, '#5e4825');
  disc(ctx, 280, 210, 40, '#5e4825');
  disc(ctx, 280, 210, 34, alt(twin, '#ffe9a8', '#12303c'));
  if (!twin) ring(ctx, 280, 210, 52, 'rgba(255,233,168,0.4)', 12);
  disc(ctx, 280, 216, 15, '#f2c9a0');
  ellipse(ctx, 280, 198, 16, 8, '#6b4423');
  disc(ctx, 274, 214, 2.6, '#12303c');
  disc(ctx, 286, 214, 2.6, '#12303c');
  ctx.strokeStyle = '#12303c';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(280, 220, 6, 0.3, Math.PI - 0.3);
  ctx.stroke();
  label(ctx, 'S.S. OBSERVATORY', 280, 278, 14, '#5e4825');
  // Air hose curling away.
  ctx.strokeStyle = '#3c5a6b';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(352, 150);
  ctx.quadraticCurveTo(452, 190, 428, 268);
  ctx.quadraticCurveTo(412, 322, 470, 344);
  ctx.stroke();

  // Coral and weed.
  coral(ctx, 66, 452, 1, '#e8738a');
  coral(ctx, 540, 458, 0.9, '#f08300');
  coral(ctx, 196, 466, 0.7, '#b07cd8');
  for (const x of [120, 134, 416, 430]) {
    ctx.strokeStyle = '#2e8a6b';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x, 470);
    ctx.quadraticCurveTo(x - 12, 420, x + 4, 382);
    ctx.stroke();
  }

  // Starfish at (150, 400).
  star(ctx, 150, 400, 24, alt(twin, '#f08300', '#7c4dbd'));
  disc(ctx, 150, 400, 5, 'rgba(255,255,255,0.6)');

  // Treasure chest at (470, 330): shut, or open and glowing.
  roundBox(ctx, 428, 332, 84, 48, 6, '#7a4a30');
  for (const x of [442, 470, 498]) box(ctx, x - 4, 332, 8, 48, '#5e3a22');
  if (twin) {
    poly(ctx, [[428, 334], [512, 334], [500, 296], [440, 296]], '#8a5a3b');
    ellipse(ctx, 470, 330, 38, 12, '#ffd873');
    ring(ctx, 470, 318, 34, 'rgba(255,216,115,0.45)', 10);
    for (const [x, y] of [[448, 322], [470, 314], [492, 322]]) disc(ctx, x, y, 8, '#f2b705');
    star(ctx, 470, 300, 9, '#fff3c4');
  } else {
    ctx.fillStyle = '#8a5a3b';
    ctx.beginPath();
    ctx.arc(470, 334, 42, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    box(ctx, 462, 330, 16, 20, '#f2b705');
    disc(ctx, 470, 340, 4, '#5e4825');
  }

  // Anchor at (350, 440); its rope vanishes on the twin.
  line(ctx, 350, 402, 350, 466, '#4a5560', 9);
  ring(ctx, 350, 394, 11, '#4a5560', 6);
  line(ctx, 322, 416, 378, 416, '#4a5560', 8);
  ctx.strokeStyle = '#4a5560';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(350, 436, 34, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  poly(ctx, [[312, 448], [330, 436], [334, 458]], '#4a5560');
  poly(ctx, [[388, 448], [370, 436], [366, 458]], '#4a5560');
  if (!twin) {
    ctx.strokeStyle = '#c9a86b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(350, 394);
    ctx.quadraticCurveTo(306, 360, 322, 316);
    ctx.quadraticCurveTo(334, 282, 306, 258);
    ctx.stroke();
  }
  for (const [x, y] of [[238, 452], [262, 460], [96, 462]]) {
    ellipse(ctx, x, y, 14, 9, '#f3e2c7');
    line(ctx, x - 10, y, x + 10, y, '#d9c9a3', 2.4);
  }
}
