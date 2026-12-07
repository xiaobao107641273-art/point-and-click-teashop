// Painterly drawing helpers: everything the scenes paint with, so the game
// looks hand-drawn instead of vector-clean. Every stroke wobbles a little;
// every fill is a soft gradient or a flat wash with a darker edge.
import { PAL } from './config.js';

/** A wobbly closed blob: a hand-drawn circle with `bumps` lobes. */
export function blob(ctx, cx, cy, rx, ry, wobble, rnd) {
  const bumps = 9;
  ctx.beginPath();
  for (let i = 0; i <= bumps; i += 1) {
    const a = (i / bumps) * Math.PI * 2;
    const w = 1 + (rnd() - 0.5) * wobble;
    const x = cx + Math.cos(a) * rx * w;
    const y = cy + Math.sin(a) * ry * w;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.quadraticCurveTo(
      cx + Math.cos(a - Math.PI / bumps) * rx * 1.05,
      cy + Math.sin(a - Math.PI / bumps) * ry * 1.05,
      x, y,
    );
  }
  ctx.closePath();
}

/** A hand-drawn line: straight in intent, wobbly in fact. */
export function sketchLine(ctx, x1, y1, x2, y2, rnd, sag = 3) {
  const mx = (x1 + x2) / 2 + (rnd() - 0.5) * sag * 2;
  const my = (y1 + y2) / 2 + (rnd() - 0.5) * sag * 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(mx, my, x2, y2);
  ctx.stroke();
}

/** A hand-drawn rectangle with slightly uneven corners. */
export function sketchRect(ctx, x, y, w, h, rnd, r = 4) {
  const j = () => (rnd() - 0.5) * r;
  ctx.beginPath();
  ctx.moveTo(x + j(), y + j());
  ctx.lineTo(x + w + j(), y + j());
  ctx.lineTo(x + w + j(), y + h + j());
  ctx.lineTo(x + j(), y + h + j());
  ctx.closePath();
}

/** Fill a shape with a vertical wash, lighter at the top. */
export function wash(ctx, x, y, w, h, top, bottom) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

/** A soft radial glow, for lamps, fireflies and the lit lantern. */
export function glow(ctx, cx, cy, radius, colour, alpha = 0.55) {
  const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(255, 220, 130, 0)');
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

/** A wooden plank: wash fill, grain lines, dark outline. */
export function plank(ctx, x, y, w, h, rnd, base = PAL.wood, deep = PAL.woodDeep) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(58, 42, 30, 0.25)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 2; i += 1) {
    const gy = y + h * (0.3 + rnd() * 0.4);
    sketchLine(ctx, x + 4, gy, x + w - 4, gy + (rnd() - 0.5) * 4, rnd, 2);
  }
  ctx.strokeStyle = deep;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
}

/** A small five-petal flower, for the garden. */
export function flower(ctx, x, y, size, petal, centre, rnd) {
  ctx.fillStyle = petal;
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    blob(ctx, x + Math.cos(a) * size * 0.55, y + Math.sin(a) * size * 0.55, size * 0.5, size * 0.5, 0.15, rnd);
    ctx.fill();
  }
  ctx.fillStyle = centre;
  blob(ctx, x, y, size * 0.35, size * 0.35, 0.1, rnd);
  ctx.fill();
}

/** A leaf, pointed and veined. */
export function leaf(ctx, x, y, len, angle, colour, rnd) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.32, len, 0);
  ctx.quadraticCurveTo(len * 0.5, len * 0.32, 0, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(58, 42, 30, 0.35)';
  ctx.lineWidth = 1;
  sketchLine(ctx, 2, 0, len - 2, 0, rnd, 1);
  ctx.restore();
}

/** A simple rounded stone, for paths and wells. */
export function stone(ctx, x, y, rx, ry, rnd, colour = '#b8a88f') {
  ctx.fillStyle = colour;
  blob(ctx, x, y, rx, ry, 0.18, rnd);
  ctx.fill();
  ctx.strokeStyle = 'rgba(58, 42, 30, 0.3)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

/** A dotted, hand-drawn ellipse stroke, for hotspot hints. */
export function dottedEllipse(ctx, cx, cy, rx, ry, colour) {
  ctx.save();
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.5;
  ctx.setLineDash([2, 9]);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
