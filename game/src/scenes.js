// The three scenes: how each room is painted, where its hotspots sit, and how
// the people in it look. Every scene is drawn from the same seeded random
// generator, so the painting never changes between runs.
import { PAL, FLOOR_Y } from './config.js';
import { blob, dottedEllipse, flower, glow, leaf, plank, sketchLine, sketchRect, stone, wash } from './art.js';
import { sceneRandom } from './random.js';

// ---------------------------------------------------------------- characters

/** Wren, the tinkerer: teal coat, red scarf, hair in a bun, mid-stride. */
export function drawWren(ctx, x, y, facing, walkPhase, rnd) {
  const step = Math.sin(walkPhase) * 6;
  const bob = Math.abs(Math.sin(walkPhase)) * 3;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(facing, 1);
  // shadow
  ctx.fillStyle = PAL.shadow;
  ctx.beginPath(); ctx.ellipse(0, 2, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
  // legs
  ctx.strokeStyle = '#4a3527';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-4, -34); ctx.lineTo(-8 + step, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(5, -34); ctx.lineTo(9 - step, 0); ctx.stroke();
  // coat
  ctx.fillStyle = PAL.teal;
  ctx.beginPath();
  ctx.moveTo(-16, -78);
  ctx.quadraticCurveTo(-20, -40, -14, -30);
  ctx.lineTo(14, -30);
  ctx.quadraticCurveTo(20, -40, 16, -78);
  ctx.quadraticCurveTo(0, -84, -16, -78);
  ctx.fill();
  ctx.strokeStyle = PAL.tealDeep;
  ctx.lineWidth = 2;
  ctx.stroke();
  // brass buttons
  ctx.fillStyle = PAL.brass;
  ctx.beginPath(); ctx.arc(0, -62, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -50, 2.5, 0, Math.PI * 2); ctx.fill();
  // arm reaching forward
  ctx.strokeStyle = PAL.teal;
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(10, -68); ctx.lineTo(24, -52 + Math.sin(walkPhase * 0.5) * 3); ctx.stroke();
  // scarf
  ctx.strokeStyle = '#c94f43';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(-8, -80); ctx.quadraticCurveTo(4, -84, 14, -78); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(10, -78); ctx.quadraticCurveTo(18, -66, 14, -56); ctx.stroke();
  // head
  ctx.fillStyle = '#f2c9a0';
  blob(ctx, 0, -94, 13, 14, 0.12, rnd);
  ctx.fill();
  // hair + bun
  ctx.fillStyle = '#5f3c20';
  blob(ctx, -2, -102, 13, 8, 0.15, rnd);
  ctx.fill();
  ctx.beginPath(); ctx.arc(-11, -106, 6, 0, Math.PI * 2); ctx.fill();
  // eye
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(6, -95, 1.8, 0, Math.PI * 2); ctx.fill();
  // smile
  ctx.strokeStyle = PAL.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(4, -88, 4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
}

/** Madame Bramble behind the counter: round, shawled, spectacled, kind. */
export function drawBramble(ctx, x, y, rnd, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = PAL.shadow;
  ctx.beginPath(); ctx.ellipse(0, 2, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
  // shawl body
  ctx.fillStyle = '#6b4a8c';
  ctx.beginPath();
  ctx.moveTo(-34, -10);
  ctx.quadraticCurveTo(-40, -70, -20, -84);
  ctx.quadraticCurveTo(0, -92, 20, -84);
  ctx.quadraticCurveTo(40, -70, 34, -10);
  ctx.quadraticCurveTo(0, 2, -34, -10);
  ctx.fill();
  ctx.strokeStyle = '#4b3560';
  ctx.lineWidth = 2;
  ctx.stroke();
  // shawl pattern dots
  ctx.fillStyle = '#9a7fc0';
  for (const [dx, dy] of [[-18, -58], [0, -66], [18, -58], [-10, -38], [10, -38]]) {
    ctx.beginPath(); ctx.arc(dx, dy, 3, 0, Math.PI * 2); ctx.fill();
  }
  // head
  ctx.fillStyle = '#f2c9a0';
  blob(ctx, 0, -104, 17, 18, 0.1, rnd);
  ctx.fill();
  // grey bun + hair
  ctx.fillStyle = '#cfc4b8';
  blob(ctx, 0, -116, 16, 9, 0.12, rnd);
  ctx.fill();
  ctx.beginPath(); ctx.arc(0, -124, 7, 0, Math.PI * 2); ctx.fill();
  // spectacles
  ctx.strokeStyle = PAL.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(-7, -106, 5, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(8, -106, 5, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-2, -106); ctx.lineTo(3, -106); ctx.stroke();
  // warm eyes + smile
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(-7, -106, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(8, -106, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(0, -96, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // a hand waving, gently, when the tea is not yet served
  const wave = Math.sin(t * 2) * 4;
  ctx.strokeStyle = '#f2c9a0';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(28, -60); ctx.lineTo(40, -78 + wave); ctx.stroke();
  ctx.restore();
}

/** Marmalade the cat, asleep on the counter in a ginger comma. */
export function drawCat(ctx, x, y, rnd) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#e09a4e';
  blob(ctx, 0, 0, 30, 13, 0.2, rnd);
  ctx.fill();
  ctx.strokeStyle = '#b5772f';
  ctx.lineWidth = 2;
  for (const dx of [-16, -2, 12]) {
    sketchLine(ctx, dx, -9, dx + 4, 9, rnd, 2);
  }
  // head tucked in, one ear up
  ctx.fillStyle = '#e09a4e';
  blob(ctx, -24, -8, 12, 10, 0.15, rnd);
  ctx.fill();
  ctx.beginPath(); ctx.moveTo(-32, -16); ctx.lineTo(-28, -26); ctx.lineTo(-22, -16); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(-26, -8, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/** The Clockwork Owl: brass, sleepy, perched above the lantern. */
export function drawOwl(ctx, x, y, awake, rnd, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#a8873a';
  blob(ctx, 0, 0, 20, 24, 0.12, rnd);
  ctx.fill();
  ctx.strokeStyle = '#6e5614';
  ctx.lineWidth = 2;
  ctx.stroke();
  // ear tufts
  ctx.beginPath(); ctx.moveTo(-16, -18); ctx.lineTo(-20, -30); ctx.lineTo(-8, -22); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(16, -18); ctx.lineTo(20, -30); ctx.lineTo(8, -22); ctx.closePath(); ctx.fill();
  // belly gears
  ctx.strokeStyle = '#6e5614';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(0, 8, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 8, 3, 0, Math.PI * 2); ctx.stroke();
  // eyes: sleepy slits, or wide and glowing when awake
  if (awake) {
    const g = 0.7 + Math.sin(t * 3) * 0.3;
    ctx.fillStyle = `rgba(255, 217, 119, ${g})`;
    ctx.beginPath(); ctx.arc(-8, -8, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(8, -8, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PAL.ink;
    ctx.beginPath(); ctx.arc(-8, -8, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(8, -8, 2.5, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-13, -8); ctx.lineTo(-3, -8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(3, -8); ctx.lineTo(13, -8); ctx.stroke();
  }
  // beak
  ctx.fillStyle = '#c97e2e';
  ctx.beginPath(); ctx.moveTo(-4, -2); ctx.lineTo(4, -2); ctx.lineTo(0, 4); ctx.closePath(); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ scenes

function paintWall(ctx, rnd) {
  wash(ctx, 0, 0, 1280, 560, '#a9805a', '#7d5a3a');
  for (let y = 40; y < 560; y += 86) {
    ctx.fillStyle = 'rgba(58, 42, 30, 0.18)';
    ctx.fillRect(0, y, 1280, 3);
    plank(ctx, 0, y + 3, 1280, 83, rnd, 'rgba(0,0,0,0)', 'rgba(0,0,0,0)');
  }
}

function paintFloor(ctx, rnd) {
  wash(ctx, 0, FLOOR_Y, 1280, 160, '#9a6b42', '#6b4526');
  for (let x = -40; x < 1280; x += 130) {
    ctx.strokeStyle = 'rgba(58, 42, 30, 0.3)';
    ctx.lineWidth = 2;
    sketchLine(ctx, x, FLOOR_Y, x + 24, 720, rnd, 3);
  }
  ctx.fillStyle = 'rgba(58, 42, 30, 0.15)';
  ctx.fillRect(0, FLOOR_Y, 1280, 4);
}

function paintWindow(ctx, x, y, w, h, rnd, t, lit) {
  ctx.save();
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#4b3560');
  g.addColorStop(0.55, '#7a5a8c');
  g.addColorStop(1, lit ? '#e8a34c' : '#c97e6e');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x, y + 26);
  ctx.quadraticCurveTo(x + w / 2, y - 18, x + w, y + 26);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fill();
  // moon + stars
  ctx.fillStyle = '#fff6e3';
  ctx.beginPath(); ctx.arc(x + w - 42, y + 52, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath(); ctx.arc(x + w - 50, y + 46, 6, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 12; i += 1) {
    const sx = x + 14 + rnd() * (w - 28);
    const sy = y + 20 + rnd() * (h * 0.5);
    const tw = 0.4 + Math.abs(Math.sin(t * 1.5 + i)) * 0.6;
    ctx.globalAlpha = tw;
    ctx.fillStyle = '#fff6e3';
    ctx.beginPath(); ctx.arc(sx, sy, 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // hills
  ctx.fillStyle = '#3c2a52';
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.quadraticCurveTo(x + w * 0.3, y + h - 46, x + w * 0.6, y + h - 18);
  ctx.quadraticCurveTo(x + w * 0.85, y + h - 40, x + w, y + h - 12);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();
  // frame
  ctx.strokeStyle = PAL.woodDeep;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x, y + 26);
  ctx.quadraticCurveTo(x + w / 2, y - 18, x + w, y + 26);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.stroke();
  ctx.lineWidth = 4;
  sketchLine(ctx, x + w / 2, y + 6, x + w / 2, y + h, rnd, 2);
  sketchLine(ctx, x, y + h * 0.55, x + w, y + h * 0.55, rnd, 2);
  ctx.restore();
}

function paintLantern(ctx, x, y, lit, rnd, t) {
  ctx.save();
  ctx.translate(x, y);
  if (lit) glow(ctx, 0, 10, 150, '#ffd977', 0.75);
  ctx.strokeStyle = PAL.ink;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(0, -34); ctx.stroke();
  ctx.fillStyle = lit ? '#ffd977' : '#8a7a5a';
  sketchRect(ctx, -16, -34, 32, 44, rnd, 3);
  ctx.fill();
  ctx.strokeStyle = '#3a2a1e';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#3a2a1e';
  ctx.beginPath(); ctx.moveTo(-18, -36); ctx.lineTo(18, -36); ctx.lineTo(12, -46); ctx.lineTo(-12, -46); ctx.closePath(); ctx.fill();
  if (lit) {
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath(); ctx.arc(0, -12, 7 + Math.sin(t * 4) * 1.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

/** The teashop interior: counter, shelves, clock, window, doors. */
export function paintTeashop(ctx, world, t) {
  const rnd = sceneRandom('teashop', world.seed);
  const lit = world.flags.lanternLit;
  paintWall(ctx, rnd);
  paintFloor(ctx, rnd);
  paintWindow(ctx, 430, 60, 300, 240, rnd, t, lit);
  // shelf of jars, right
  ctx.fillStyle = PAL.woodDeep;
  sketchRect(ctx, 1000, 150, 220, 14, rnd, 3); ctx.fill();
  sketchRect(ctx, 1000, 240, 220, 14, rnd, 3); ctx.fill();
  const jarColours = ['#d97b7b', '#7d9b57', '#e8a34c', '#9a7fc0', '#7fc4d6', '#d9a0b8'];
  for (let i = 0; i < 6; i += 1) {
    const jx = 1012 + (i % 3) * 72;
    const jy = i < 3 ? 96 : 186;
    ctx.fillStyle = jarColours[i];
    sketchRect(ctx, jx, jy, 44, 54, rnd, 3);
    ctx.fill();
    ctx.strokeStyle = 'rgba(58,42,30,0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#f7ead2';
    ctx.fillRect(jx + 8, jy + 18, 28, 16);
  }
  // wall clock
  ctx.save();
  ctx.translate(150, 150);
  ctx.fillStyle = '#fff6e3';
  ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.woodDeep;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = PAL.ink;
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(Math.cos(a) * 42, Math.sin(a) * 42, i % 3 === 0 ? 3.5 : 2, 0, Math.PI * 2); ctx.fill();
  }
  const wound = world.flags.clockWound;
  const hourA = wound ? -2.1 : -0.6;
  const minA = wound ? 0.4 : 2.6;
  ctx.strokeStyle = PAL.ink;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(hourA) * 26, Math.sin(hourA) * 26); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(minA) * 38, Math.sin(minA) * 38); ctx.stroke();
  if (!world.flags.clockWound) {
    ctx.fillStyle = '#c94f43';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('stuck', 0, 66);
  }
  ctx.restore();
  // cellar door, left
  ctx.fillStyle = '#5f3c20';
  sketchRect(ctx, 36, 330, 92, 230, rnd, 4);
  ctx.fill();
  ctx.strokeStyle = PAL.woodDeep;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = PAL.brass;
  ctx.beginPath(); ctx.arc(112, 450, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f7ead2';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('CELLAR', 82, 360);
  // garden door, right
  ctx.fillStyle = '#5f3c20';
  sketchRect(ctx, 1152, 330, 92, 230, rnd, 4);
  ctx.fill();
  ctx.strokeStyle = PAL.woodDeep;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = PAL.brass;
  ctx.beginPath(); ctx.arc(1168, 450, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f7ead2';
  ctx.fillText('GARDEN', 1198, 360);
  // stove + kettle, left of counter
  ctx.fillStyle = '#4a4a52';
  sketchRect(ctx, 210, 470, 130, 90, rnd, 4);
  ctx.fill();
  ctx.fillStyle = '#2e2e34';
  ctx.fillRect(232, 486, 86, 34);
  if (!world.flags.kettleFixed) {
    ctx.save();
    ctx.translate(275, 452);
    ctx.fillStyle = '#a8873a';
    ctx.beginPath();
    ctx.moveTo(-26, 0); ctx.quadraticCurveTo(-32, 26, -8, 32); ctx.lineTo(20, 32);
    ctx.quadraticCurveTo(34, 18, 24, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#6e5614';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(-42, -22); ctx.stroke();
    ctx.beginPath(); ctx.arc(26, 10, 10, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    ctx.restore();
  }
  // the gear the clock coughed out, waiting on the floorboards
  if (world.flags.clockWound && !world.flags.gearTaken) {
    ctx.save();
    ctx.translate(150, 528);
    ctx.fillStyle = '#c9a227';
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2;
      ctx.save();
      ctx.rotate(a);
      ctx.fillRect(-3, -26, 6, 9);
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f7ead2';
    ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // counter
  ctx.fillStyle = PAL.wood;
  sketchRect(ctx, 560, 470, 420, 90, rnd, 4);
  ctx.fill();
  ctx.strokeStyle = PAL.woodDeep;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#a06a3e';
  ctx.fillRect(560, 470, 420, 12);
  // drawer in the counter
  ctx.fillStyle = world.flags.crankTaken ? '#7d5a3a' : '#8a5a33';
  sketchRect(ctx, 600, 500, 70, 40, rnd, 3);
  ctx.fill();
  ctx.strokeStyle = PAL.woodDeep;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PAL.brass;
  ctx.beginPath(); ctx.arc(635, 520, 5, 0, Math.PI * 2); ctx.fill();
  // teapot + cups on the counter
  ctx.fillStyle = '#7a5a8c';
  ctx.beginPath(); ctx.arc(760, 452, 18, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff6e3';
  ctx.beginPath(); ctx.arc(800, 458, 10, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(830, 458, 10, 0, Math.PI * 2); ctx.fill();
  // lantern + owl above the counter, big enough to read by silhouette
  ctx.save();
  ctx.translate(880, 128);
  ctx.scale(1.2, 1.2);
  paintLantern(ctx, 0, 0, lit, rnd, t);
  ctx.restore();
  ctx.save();
  ctx.translate(880, 62);
  ctx.scale(1.35, 1.35);
  drawOwl(ctx, 0, 0, lit, rnd, t);
  ctx.restore();
  // a framed picture and hanging herbs fill the bare wall
  ctx.fillStyle = '#6b4a8c';
  sketchRect(ctx, 268, 150, 96, 118, rnd, 3);
  ctx.fill();
  ctx.strokeStyle = PAL.brass;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#f7ead2';
  ctx.fillRect(280, 162, 72, 94);
  // a tiny painted landscape inside the frame: sun, hills, a little teashop
  ctx.fillStyle = '#e8a34c';
  ctx.beginPath(); ctx.arc(336, 178, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7a5a8c';
  ctx.beginPath();
  ctx.moveTo(280, 256);
  ctx.quadraticCurveTo(306, 214, 330, 240);
  ctx.quadraticCurveTo(344, 222, 352, 256);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#54703a';
  ctx.beginPath();
  ctx.moveTo(280, 256);
  ctx.quadraticCurveTo(300, 232, 322, 256);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(330, 238, 14, 18);
  ctx.fillStyle = '#c94f43';
  ctx.beginPath();
  ctx.moveTo(328, 238); ctx.lineTo(337, 228); ctx.lineTo(346, 238); ctx.closePath(); ctx.fill();
  for (const [hx, sway] of [[392, 0], [404, 1]]) {
    ctx.strokeStyle = '#8a5a33';
    ctx.lineWidth = 2;
    sketchLine(ctx, hx, 96, hx, 150 + sway * 4, rnd, 1);
    ctx.fillStyle = '#54703a';
    blob(ctx, hx, 158 + sway * 4, 10, 22, 0.2, rnd);
    ctx.fill();
    ctx.fillStyle = '#7d9b57';
    blob(ctx, hx, 166 + sway * 4, 7, 16, 0.2, rnd);
    ctx.fill();
  }
  // rug
  ctx.fillStyle = '#a34d4d';
  ctx.beginPath(); ctx.ellipse(640, 610, 220, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(640, 610, 190, 26, 0, 0, Math.PI * 2); ctx.stroke();
  // people
  drawBramble(ctx, 880, 470, rnd, t);
  drawCat(ctx, 700, 462, rnd);
}

/** The garden at dusk: mint, hive, well, moth, fireflies. */
export function paintGarden(ctx, world, t) {
  const rnd = sceneRandom('garden', world.seed);
  const g = ctx.createLinearGradient(0, 0, 0, 560);
  g.addColorStop(0, '#4b3560');
  g.addColorStop(0.6, '#7a5a8c');
  g.addColorStop(1, '#c97e6e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 560);
  // moon
  ctx.fillStyle = '#fff6e3';
  ctx.beginPath(); ctx.arc(1080, 110, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath(); ctx.arc(1068, 100, 9, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1092, 122, 6, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 26; i += 1) {
    const sx = 30 + rnd() * 1220;
    const sy = 20 + rnd() * 300;
    ctx.globalAlpha = 0.35 + Math.abs(Math.sin(t + i)) * 0.6;
    ctx.fillStyle = '#fff6e3';
    ctx.beginPath(); ctx.arc(sx, sy, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // distant hills + trees
  ctx.fillStyle = '#3c2a52';
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.quadraticCurveTo(300, 380, 640, 470);
  ctx.quadraticCurveTo(980, 380, 1280, 470);
  ctx.lineTo(1280, 560);
  ctx.closePath();
  ctx.fill();
  for (const [tx, ty, ts] of [[180, 430, 1], [1120, 420, 1.2], [640, 400, 0.8]]) {
    ctx.fillStyle = '#2e2140';
    ctx.beginPath();
    ctx.moveTo(tx - 46 * ts, ty);
    ctx.lineTo(tx, ty - 120 * ts);
    ctx.lineTo(tx + 46 * ts, ty);
    ctx.closePath();
    ctx.fill();
  }
  // grass
  wash(ctx, 0, 460, 1280, 100, '#54703a', '#3c5228');
  ctx.strokeStyle = '#7d9b57';
  ctx.lineWidth = 2;
  for (let i = 0; i < 60; i += 1) {
    const gx = rnd() * 1280;
    const gy = 470 + rnd() * 80;
    sketchLine(ctx, gx, gy, gx + (rnd() - 0.5) * 8, gy - 10 - rnd() * 8, rnd, 1);
  }
  // stone path
  for (let i = 0; i < 7; i += 1) {
    stone(ctx, 120 + i * 170 + (rnd() - 0.5) * 20, 600 + (rnd() - 0.5) * 14, 52, 16, rnd);
  }
  // back door
  ctx.fillStyle = '#5f3c20';
  sketchRect(ctx, 36, 330, 92, 230, rnd, 4);
  ctx.fill();
  ctx.strokeStyle = PAL.woodDeep;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#f7ead2';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('INSIDE', 82, 360);
  // moonmint bush, left-centre (high enough to show above the dialogue box)
  const mintGlow = world.flags.hasMint ? 0.15 : 0.8;
  glow(ctx, 330, 430, 130, '#9fd0e8', mintGlow);
  ctx.fillStyle = '#2e4a22';
  blob(ctx, 330, 460, 90, 42, 0.25, rnd);
  ctx.fill();
  if (!world.flags.hasMint) {
    for (let i = 0; i < 9; i += 1) {
      const a = -Math.PI * (0.15 + rnd() * 0.7);
      const lx = 330 + Math.cos(a) * 70 * rnd();
      const ly = 460 + Math.sin(a) * 34;
      ctx.fillStyle = '#9fd0e8';
      ctx.beginPath(); ctx.ellipse(lx, ly, 9, 5, a, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.beginPath(); ctx.arc(lx - 2, ly - 2, 2, 0, Math.PI * 2); ctx.fill();
    }
  }
  // well, centre
  ctx.fillStyle = '#8a7a5f';
  sketchRect(ctx, 560, 420, 130, 110, rnd, 4);
  ctx.fill();
  ctx.strokeStyle = '#5f5340';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#1d4a46';
  ctx.beginPath(); ctx.ellipse(625, 430, 52, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5f3c20';
  ctx.lineWidth = 6;
  sketchLine(ctx, 566, 424, 566, 330, rnd, 3);
  sketchLine(ctx, 684, 424, 684, 330, rnd, 3);
  ctx.fillStyle = '#8a5a33';
  ctx.beginPath();
  ctx.moveTo(548, 336); ctx.lineTo(702, 336); ctx.lineTo(678, 300); ctx.lineTo(572, 300); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3a2a1e';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(625, 336); ctx.lineTo(625, 372); ctx.stroke();
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(610, 372, 30, 26);
  // beehive tree, right
  ctx.fillStyle = '#4a3527';
  ctx.beginPath();
  ctx.moveTo(940, 560); ctx.quadraticCurveTo(950, 420, 930, 300); ctx.lineTo(970, 300);
  ctx.quadraticCurveTo(990, 420, 1000, 560); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#54703a';
  blob(ctx, 960, 250, 130, 70, 0.3, rnd);
  ctx.fill();
  // hive
  ctx.save();
  ctx.translate(1010, 330);
  ctx.fillStyle = '#e8b34c';
  for (let i = 0; i < 4; i += 1) {
    const w = 64 - i * 10;
    ctx.beginPath(); ctx.ellipse(0, 24 - i * 16, w / 2, 10, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#3a2a1e';
  ctx.beginPath(); ctx.ellipse(0, 26, 8, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // bees
  const beesCalm = world.flags.beesCalm;
  for (let i = 0; i < 5; i += 1) {
    const speed = beesCalm ? 0.4 : 2.2;
    const bx = 1010 + Math.sin(t * speed + i * 1.7) * (beesCalm ? 18 : 46);
    const by = 330 + Math.cos(t * speed * 1.3 + i) * (beesCalm ? 8 : 26);
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath(); ctx.ellipse(bx, by, 5, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3a2a1e';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(bx - 1, by - 3); ctx.lineTo(bx - 1, by + 3); ctx.stroke();
    if (!beesCalm) {
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      ctx.beginPath(); ctx.ellipse(bx + 4, by - 5, 5, 2.5, -0.5, 0, Math.PI * 2); ctx.stroke();
    }
  }
  // lantern moth
  const mx = 480 + Math.sin(t * 0.7) * 60;
  const my = 220 + Math.sin(t * 1.1) * 24;
  const flap = Math.sin(t * 9) * 0.5;
  ctx.save();
  ctx.translate(mx, my);
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath(); ctx.ellipse(-8, -4 - flap * 6, 12, 7, -0.5 - flap, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(8, -4 - flap * 6, 12, 7, 0.5 + flap, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2a1e';
  ctx.beginPath(); ctx.ellipse(0, 0, 3, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  glow(ctx, mx, my, 40, '#ffe9a8', 0.35);
  // fireflies
  for (let i = 0; i < 10; i += 1) {
    const fx = 120 + rnd() * 1040;
    const fy = 380 + rnd() * 140;
    ctx.globalAlpha = 0.3 + Math.abs(Math.sin(t * 1.2 + i * 2.3)) * 0.6;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath(); ctx.arc(fx, fy, 2.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // flowers
  for (let i = 0; i < 8; i += 1) {
    flower(ctx, 90 + rnd() * 1100, 520 + rnd() * 60, 8 + rnd() * 5, ['#d97b7b', '#f2c14e', '#d9a0b8'][i % 3], '#f2c14e', rnd);
    leaf(ctx, 90 + rnd() * 1100, 540 + rnd() * 40, 16, rnd() * 2 - 1, '#54703a', rnd);
  }
}

/** The cellar workshop: bench, stove, gears, coal, stairs up. */
export function paintCellar(ctx, world, t) {
  const rnd = sceneRandom('cellar', world.seed);
  wash(ctx, 0, 0, 1280, 560, '#4a3a30', '#2e2118');
  // stone wall courses
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let y = 60; y < 560; y += 74) {
    sketchLine(ctx, 0, y, 1280, y + (rnd() - 0.5) * 6, rnd, 3);
  }
  for (let i = 0; i < 14; i += 1) {
    const sx = rnd() * 1280;
    const sy = 30 + rnd() * 500;
    sketchLine(ctx, sx, sy, sx, sy + 40 + rnd() * 20, rnd, 2);
  }
  paintFloor(ctx, rnd);
  // stairs up, right
  ctx.fillStyle = '#5f3c20';
  for (let i = 0; i < 5; i += 1) {
    sketchRect(ctx, 1080 + i * 36, 520 - i * 52, 200 - i * 36, 22, rnd, 3);
    ctx.fill();
  }
  ctx.fillStyle = '#f7ead2';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('UPSTAIRS', 1180, 300);
  // workbench, left
  ctx.fillStyle = PAL.woodDeep;
  sketchRect(ctx, 150, 430, 330, 22, rnd, 3);
  ctx.fill();
  ctx.fillStyle = PAL.wood;
  sketchRect(ctx, 170, 452, 16, 108, rnd, 3);
  ctx.fill();
  sketchRect(ctx, 444, 452, 16, 108, rnd, 3);
  ctx.fill();
  // gears on the wall
  const gearAt = (gx, gy, r, teeth, rot) => {
    ctx.save();
    ctx.translate(gx, gy);
    ctx.rotate(rot);
    ctx.fillStyle = '#8a6d1f';
    for (let i = 0; i < teeth; i += 1) {
      const a = (i / teeth) * Math.PI * 2;
      ctx.save();
      ctx.rotate(a);
      ctx.fillRect(-3, -r - 7, 6, 9);
      ctx.restore();
    }
    ctx.fillStyle = '#c9a227';
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5f3c20';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };
  gearAt(240, 200, 42, 10, t * 0.05);
  gearAt(330, 250, 28, 8, -t * 0.08);
  gearAt(160, 300, 24, 8, t * 0.06);
  // bee smoker on the bench
  if (!world.flags.smokerTaken) {
    ctx.save();
    ctx.translate(300, 400);
    ctx.fillStyle = '#9aa4a8';
    ctx.beginPath(); ctx.ellipse(0, 8, 20, 24, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#6e7a7e';
    ctx.beginPath(); ctx.moveTo(-12, -12); ctx.lineTo(12, -12); ctx.lineTo(20, -34); ctx.lineTo(-6, -34); ctx.closePath(); ctx.fill();
    ctx.restore();
    glow(ctx, 300, 380, 46, '#ffd977', 0.25 + Math.sin(t * 2) * 0.08);
  }
  // jars + tools on the bench
  ctx.fillStyle = '#7d9b57';
  sketchRect(ctx, 380, 392, 30, 38, rnd, 3); ctx.fill();
  ctx.fillStyle = '#d97b7b';
  sketchRect(ctx, 420, 398, 26, 32, rnd, 3); ctx.fill();
  // stove, right-centre
  ctx.fillStyle = '#3a3a42';
  sketchRect(ctx, 700, 380, 220, 180, rnd, 4);
  ctx.fill();
  ctx.fillStyle = '#22222a';
  sketchRect(ctx, 730, 420, 160, 90, rnd, 3);
  ctx.fill();
  // fire glow in the stove mouth
  const fire = 0.6 + Math.sin(t * 6) * 0.15;
  glow(ctx, 810, 470, 90, '#e8722a', fire);
  ctx.fillStyle = '#e8722a';
  ctx.beginPath();
  ctx.moveTo(770, 505);
  ctx.quadraticCurveTo(780, 460 + Math.sin(t * 5) * 6, 800, 440);
  ctx.quadraticCurveTo(812, 465, 820, 440);
  ctx.quadraticCurveTo(845, 470, 850, 505);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath();
  ctx.moveTo(790, 505);
  ctx.quadraticCurveTo(800, 475, 810, 460);
  ctx.quadraticCurveTo(820, 480, 830, 505);
  ctx.closePath();
  ctx.fill();
  // kettle on the stove, when brewing
  if (world.flags.brewing || world.flags.teaBrewed) {
    ctx.save();
    ctx.translate(810, 384);
    ctx.fillStyle = '#c9a227';
    ctx.beginPath();
    ctx.moveTo(-30, 0); ctx.quadraticCurveTo(-36, 30, -8, 36); ctx.lineTo(22, 36);
    ctx.quadraticCurveTo(38, 20, 26, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#6e5614';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-46, -24); ctx.stroke();
    ctx.beginPath(); ctx.arc(28, 12, 11, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    ctx.restore();
    // steam spirals
    ctx.strokeStyle = 'rgba(255, 246, 227, 0.75)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i += 1) {
      const sx = 790 + i * 20;
      ctx.beginPath();
      ctx.moveTo(sx, 330);
      ctx.quadraticCurveTo(sx + Math.sin(t * 2 + i) * 10, 300, sx + Math.sin(t * 2 + i + 1) * 8, 268);
      ctx.stroke();
    }
    glow(ctx, 810, 300, 60, '#ffd977', 0.3);
  }
  // coal pile
  ctx.fillStyle = '#1d1d22';
  for (let i = 0; i < 9; i += 1) {
    blob(ctx, 980 + (i % 3) * 26, 540 - Math.floor(i / 3) * 16, 16, 12, 0.2, rnd);
    ctx.fill();
  }
  // hanging lamp
  paintLantern(ctx, 640, 150, true, rnd, t);
}

/** Hotspot shapes per scene: { id, label, verb, x, y, rx, ry, walkX }. */
export function hotspotsFor(scene, world) {
  const f = world.flags;
  if (scene === 'teashop') {
    return [
      { id: 'bramble', label: 'Madame Bramble', verb: 'Talk to', x: 880, y: 420, rx: 70, ry: 90, walkX: 760 },
      { id: 'cat', label: 'Marmalade the cat', verb: 'Pet', x: 700, y: 455, rx: 55, ry: 30, walkX: 620 },
      { id: 'kettle', label: 'Brass kettle', verb: f.kettleTaken ? (f.kettleFixed ? 'Look at' : 'Mend') : 'Take', x: 275, y: 450, rx: 70, ry: 50, walkX: 340 },
      { id: 'gear', label: 'Brass gear', verb: 'Take', x: 150, y: 528, rx: 45, ry: 28, walkX: 200, hidden: !f.clockWound || f.gearTaken },
      { id: 'clock', label: 'Wall clock', verb: f.clockWound ? 'Look at' : 'Wind', x: 150, y: 150, rx: 70, ry: 70, walkX: 200 },
      { id: 'drawer', label: 'Counter drawer', verb: f.crankTaken ? 'Look at' : 'Open', x: 635, y: 520, rx: 55, ry: 35, walkX: 600 },
      { id: 'shelf', label: 'Tea shelf', verb: 'Look at', x: 1110, y: 175, rx: 120, ry: 95, walkX: 1000 },
      { id: 'doorGarden', label: 'Garden door', verb: 'Go to', x: 1198, y: 445, rx: 55, ry: 115, walkX: 1120 },
      { id: 'doorCellar', label: 'Cellar door', verb: 'Go to', x: 82, y: 445, rx: 55, ry: 115, walkX: 160 },
    ].filter((h) => !h.hidden);
  }
  if (scene === 'garden') {
    return [
      { id: 'mint', label: f.hasMint ? 'Moonmint stub' : 'Moonmint bush', verb: f.hasMint ? 'Look at' : 'Pick', x: 330, y: 460, rx: 100, ry: 70, walkX: 330 },
      { id: 'hive', label: 'Beehive', verb: f.hasHoney ? 'Look at' : 'Take honey', x: 1010, y: 330, rx: 80, ry: 90, walkX: 900 },
      { id: 'well', label: 'Old well', verb: 'Draw water', x: 625, y: 430, rx: 90, ry: 100, walkX: 560 },
      { id: 'moth', label: 'Lantern moth', verb: 'Watch', x: 480, y: 220, rx: 60, ry: 50, walkX: 480 },
      { id: 'doorInside', label: 'Teashop door', verb: 'Go inside', x: 82, y: 445, rx: 55, ry: 115, walkX: 160 },
    ];
  }
  return [
    { id: 'smoker', label: f.smokerTaken ? 'Workbench' : 'Bee smoker', verb: f.smokerTaken ? 'Look at' : 'Take', x: 300, y: 400, rx: 70, ry: 50, walkX: 300 },
    { id: 'stove', label: 'Stove', verb: 'Brew the tea', x: 810, y: 450, rx: 120, ry: 110, walkX: 700 },
    { id: 'gears', label: 'Wall gears', verb: 'Look at', x: 250, y: 230, rx: 110, ry: 90, walkX: 250 },
    { id: 'stairs', label: 'Stairs up', verb: 'Go up', x: 1180, y: 400, rx: 80, ry: 150, walkX: 1060 },
  ];
}

/** Draw the pulsing dotted outline that says "this hotspot answers back". */
export function drawHotspotHints(ctx, spots, hover, t) {
  for (const spot of spots) {
    const isHover = hover && hover.id === spot.id;
    const pulse = 0.45 + Math.sin(t * 2.5 + spot.x) * 0.2;
    ctx.globalAlpha = isHover ? 0.95 : pulse;
    dottedEllipse(ctx, spot.x, spot.y, spot.rx, spot.ry, isHover ? '#ffd977' : '#fff6e3');
    ctx.globalAlpha = 1;
    if (isHover) {
      ctx.font = 'bold 15px Georgia, serif';
      const label = `${spot.verb} ${spot.label}`;
      const w = ctx.measureText(label).width + 20;
      const lx = Math.max(10, Math.min(1270 - w, spot.x - w / 2));
      const ly = spot.y - spot.ry - 34;
      ctx.fillStyle = 'rgba(58, 42, 30, 0.88)';
      ctx.beginPath();
      ctx.roundRect(lx, ly, w, 26, 8);
      ctx.fill();
      ctx.fillStyle = '#fff6e3';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, lx + 10, ly + 14);
    }
  }
}
