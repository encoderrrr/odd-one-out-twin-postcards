// Shared painting primitives for the four postcard scenes.
// A painter receives (ctx, twin) where twin is 0 for the original
// postcard and 1 for its near-identical twin; alt() picks the value
// that belongs to the side being painted.
export const alt = (twin, original, changed) => (twin ? changed : original);

export function sky(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function disc(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, colour, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function box(ctx, x, y, w, h, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, w, h);
}

export function roundBox(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, colour, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, colour, turn = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, turn, 0, Math.PI * 2);
  ctx.fill();
}

export function label(ctx, text, x, y, size, colour, align = 'center', weight = 700) {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function pine(ctx, x, y, s, dark, light) {
  box(ctx, x - 3 * s, y - 14 * s, 6 * s, 16 * s, '#5b3a24');
  for (let i = 0; i < 3; i++) {
    const w = (34 - i * 8) * s;
    const top = y - (64 - i * 20) * s;
    poly(ctx, [[x - w / 2, top + 30 * s], [x + w / 2, top + 30 * s], [x, top]], i % 2 ? light : dark);
  }
}

export function cloud(ctx, x, y, s, colour) {
  ellipse(ctx, x, y, 34 * s, 15 * s, colour);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, colour);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, colour);
  ellipse(ctx, x + 2 * s, y - 10 * s, 22 * s, 13 * s, colour);
}

export function star(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

// Deterministic speckle so both twins share every grain of texture.
export function speckle(ctx, seed, count, w, h, colour, size = 2) {
  let s = seed;
  const next = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  ctx.fillStyle = colour;
  for (let i = 0; i < count; i++) ctx.fillRect(next() * w, next() * h, size, size);
}
