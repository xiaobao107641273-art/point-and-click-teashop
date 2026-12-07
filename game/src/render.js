// Rendering: everything the player sees, in draw order — the painted scene,
// its hotspots, Wren, the HUD, the inventory strip, and the dialogue box.
// The title and victory screens are painted here too.
import { FLOOR_Y, PAL, SCENES, VIEW } from './config.js';
import { ITEMS } from './inventory.js';
import { drawHotspotHints, drawWren, paintCellar, paintGarden, paintTeashop } from './scenes.js';
import { sceneRandom } from './random.js';

const STRIP_Y = 636;
const STRIP_H = 84;
const SLOT = 64;

function fmtTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

/** The top HUD: objective, puzzle steps, and the clock. */
function drawHud(ctx, world) {
  ctx.save();
  ctx.fillStyle = 'rgba(58, 42, 30, 0.78)';
  ctx.beginPath();
  ctx.roundRect(14, 12, 620, 46, 10);
  ctx.fill();
  ctx.fillStyle = '#ffd977';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('TONIGHT  ·  ', 28, 36);
  ctx.fillStyle = '#fff6e3';
  ctx.font = '15px Georgia, serif';
  ctx.fillText(world.objective, 108, 36);
  // steps + timer, top right
  ctx.fillStyle = 'rgba(58, 42, 30, 0.78)';
  ctx.beginPath();
  ctx.roundRect(1024, 12, 242, 46, 10);
  ctx.fill();
  ctx.fillStyle = '#fff6e3';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(world.stepsLabel, 1160, 36);
  ctx.fillStyle = '#ffd977';
  ctx.fillText(`⏱ ${fmtTime(world.elapsed)}`, 1252, 36);
  // toast line under the objective
  if (world.toast) {
    ctx.font = 'italic 15px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffe9a8';
    ctx.fillText(world.toast, 28, 78);
  }
  ctx.restore();
}

/** The inventory strip: slots, item icons, selection ring, and the item's blurb. */
function drawInventory(ctx, world, hoverSlot) {
  ctx.save();
  ctx.fillStyle = 'rgba(46, 33, 24, 0.92)';
  ctx.fillRect(0, STRIP_Y, VIEW.width, STRIP_H);
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(0, STRIP_Y, VIEW.width, 3);
  ctx.fillStyle = '#f7ead2';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('POCKET', 20, STRIP_Y + 22);
  const items = world.inventory.items;
  for (let i = 0; i < 8; i += 1) {
    const x = 110 + i * (SLOT + 8);
    const y = STRIP_Y + 10;
    const id = items[i];
    const selected = id && world.inventory.selected === id;
    const hovered = hoverSlot === i;
    ctx.fillStyle = selected ? 'rgba(255, 217, 119, 0.35)' : 'rgba(255, 246, 227, 0.08)';
    ctx.beginPath();
    ctx.roundRect(x, y, SLOT, SLOT, 10);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffd977' : hovered ? '#fff6e3' : 'rgba(255, 246, 227, 0.35)';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.stroke();
    if (id) {
      const item = ITEMS[id];
      item.draw(ctx, x + SLOT / 2, y + SLOT / 2 - 4, 26);
      ctx.fillStyle = '#fff6e3';
      ctx.font = '11px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(item.name, x + SLOT / 2, y + SLOT - 8);
    }
    ctx.fillStyle = 'rgba(255, 246, 227, 0.45)';
    ctx.font = '11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), x + SLOT / 2, y - 2 + 0);
  }
  // the selected item's blurb, or a hint, at the strip's right end
  const sel = world.inventory.selected;
  ctx.textAlign = 'right';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillStyle = '#ffe9a8';
  if (sel) ctx.fillText(ITEMS[sel].blurb, 1260, STRIP_Y + 22);
  else if (items.length === 0) ctx.fillText('Click a hotspot to walk there and use it.', 1260, STRIP_Y + 22);
  else ctx.fillText('Click an item, then click where to use it.', 1260, STRIP_Y + 22);
  ctx.font = '12px Georgia, serif';
  ctx.fillStyle = 'rgba(255, 246, 227, 0.6)';
  ctx.fillText('Click: walk & use · 1–8: pick item · Esc: close · M: sound', 1260, STRIP_Y + 58);
  ctx.restore();
}

/** The dialogue box: speaker, line, and choices when the step offers them. */
function drawDialogue(ctx, world) {
  const d = world.dialogue;
  if (!d.active) return;
  const step = d.current;
  if (!step) return;
  ctx.save();
  const boxY = 470;
  ctx.fillStyle = 'rgba(46, 33, 24, 0.94)';
  ctx.beginPath();
  ctx.roundRect(140, boxY, 1000, 150, 14);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.stroke();
  const speaker = d.speaker;
  if (speaker.name) {
    ctx.fillStyle = speaker.colour;
    ctx.beginPath();
    ctx.roundRect(164, boxY - 16, ctx.measureText(speaker.name).width + 90, 30, 8);
    ctx.fill();
    ctx.fillStyle = '#fff6e3';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(speaker.name, 178, boxY - 1);
  }
  ctx.fillStyle = '#fff6e3';
  ctx.font = '18px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  wrapText(ctx, step.text, 170, boxY + 26, 940, 26);
  if (step.choices) {
    step.choices.forEach((choice, i) => {
      const cy = boxY + 96 + i * 0; // choices sit side by side on one row
      const cx = 170 + i * 470;
      const w = ctx.measureText(choice.label).width + 36;
      ctx.fillStyle = d.choice === i ? '#ffd977' : 'rgba(255, 246, 227, 0.14)';
      ctx.beginPath();
      ctx.roundRect(cx, cy, w, 34, 9);
      ctx.fill();
      ctx.fillStyle = d.choice === i ? '#3a2a1e' : '#fff6e3';
      ctx.font = 'bold 15px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${i + 1}. ${choice.label}`, cx + 18, cy + 18);
    });
    ctx.fillStyle = 'rgba(255, 246, 227, 0.7)';
    ctx.font = '12px Georgia, serif';
    ctx.fillText('↑ ↓ or click to choose · Enter to answer', 170, boxY + 138);
  } else {
    ctx.fillStyle = 'rgba(255, 246, 227, 0.7)';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('click / Enter ▸', 1110, boxY + 132);
  }
  ctx.restore();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
}

/** The title screen: the teashop at dusk, the owl, and the invitation. */
function drawTitle(ctx, world, t) {
  const rnd = sceneRandom('title', world.seed);
  paintTeashop(ctx, { ...world, flags: { ...world.flags, lanternLit: false } }, t);
  ctx.fillStyle = 'rgba(46, 33, 24, 0.55)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd977';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('A  P O I N T - A N D - C L I C K  T A L E', 640, 150);
  ctx.fillStyle = '#fff6e3';
  ctx.font = 'bold 74px Georgia, serif';
  ctx.fillText('The Clockwork', 640, 240);
  ctx.fillText('Teashop', 640, 322);
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(440, 352);
  ctx.lineTo(840, 352);
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText('The lantern is out, the owl asleep — and only Dawnlight Tea wakes him.', 640, 392);
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = '#fff6e3';
  ctx.fillText('Click to walk. Click a glowing hotspot to use it. Click an item, then a hotspot, to combine them.', 640, 440);
  ctx.fillText('Talk to Madame Bramble, mind the bees, and brew the tea before the night market opens.', 640, 468);
  const pulse = 0.7 + Math.sin(t * 3) * 0.3;
  ctx.globalAlpha = pulse;
  ctx.fillStyle = '#ffd977';
  ctx.beginPath();
  ctx.roundRect(520, 510, 240, 56, 12);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#3a2a1e';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('Click to begin', 640, 546);
  ctx.fillStyle = 'rgba(255, 246, 227, 0.75)';
  ctx.font = '14px Georgia, serif';
  ctx.fillText('An original hand-painted adventure · keyboard: 1–8 items, Esc close, M mute', 640, 606);
  ctx.restore();
  // keep the owl visible above the veil
  void rnd;
}

/** The victory screen: morning light, the lit lantern, the owl awake. */
function drawVictory(ctx, world, t) {
  const rnd = sceneRandom('victory', world.seed);
  paintTeashop(ctx, { ...world, flags: { ...world.flags, lanternLit: true } }, t);
  const g = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  g.addColorStop(0, 'rgba(255, 217, 119, 0.4)');
  g.addColorStop(1, 'rgba(46, 33, 24, 0.62)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd977';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('T H E   L A N T E R N   I S   L I T', 640, 84);
  ctx.fillStyle = '#fff6e3';
  ctx.font = 'bold 58px Georgia, serif';
  ctx.fillText('Dawnlight Tea is served!', 640, 196);
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText('Madame Bramble sips, the Clockwork Owl wakes,', 640, 246);
  ctx.fillText('and the night market opens under a lit lantern.', 640, 278);
  // score card
  ctx.fillStyle = 'rgba(46, 33, 24, 0.85)';
  ctx.beginPath();
  ctx.roundRect(440, 320, 400, 150, 14);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#fff6e3';
  ctx.font = '19px Georgia, serif';
  ctx.fillText(`Puzzle steps solved   ${world.stepsDone} / 8`, 640, 362);
  ctx.fillText(`Time to brew   ${fmtTime(world.elapsed)}`, 640, 400);
  ctx.fillText('Scenes visited   3  ·  Bees calmed   1', 640, 438);
  ctx.fillStyle = '#ffd977';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('Press R to play again', 640, 520);
  ctx.fillStyle = 'rgba(255, 246, 227, 0.75)';
  ctx.font = '14px Georgia, serif';
  ctx.fillText('The Clockwork Teashop — an original point-and-click tale', 640, 556);
  ctx.restore();
  void rnd;
}

/** One frame of the game. */
export function render(ctx, world, t, pointer) {
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);
  if (world.scene === SCENES.TITLE) {
    drawTitle(ctx, world, t);
    return;
  }
  if (world.scene === SCENES.VICTORY) {
    drawVictory(ctx, world, t);
    return;
  }
  const spots = world.spots();
  if (world.scene === SCENES.TEASHOP) paintTeashop(ctx, world, t);
  else if (world.scene === SCENES.GARDEN) paintGarden(ctx, world, t);
  else paintCellar(ctx, world, t);
  // Wren walks on the floor, behind the counter's front edge in the teashop.
  drawWren(ctx, world.wren.x, world.wren.y, world.wren.facing, world.wren.walkPhase, sceneRandom('wren', world.seed));
  // hotspot hints, with the hovered one labelled
  const hover = pointer ? world.spotAt(pointer.x, pointer.y) : null;
  drawHotspotHints(ctx, spots, hover, t);
  drawHud(ctx, world);
  drawInventory(ctx, world, pointer ? inventorySlotAt(pointer.x, pointer.y) : -1);
  drawDialogue(ctx, world);
}

/** Which inventory slot the pointer is over, or -1. */
export function inventorySlotAt(x, y) {
  if (y < STRIP_Y + 10 || y > STRIP_Y + 10 + SLOT) return -1;
  const i = Math.floor((x - 110) / (SLOT + 8));
  if (i < 0 || i > 7) return -1;
  if (x < 110 + i * (SLOT + 8) || x > 110 + i * (SLOT + 8) + SLOT) return -1;
  return i;
}

/** The cursor label the pointer carries: what a click here would do. */
export function cursorLabel(world, pointer) {
  if (!pointer) return '';
  if (world.scene === SCENES.TITLE) return 'Begin';
  const slot = inventorySlotAt(pointer.x, pointer.y);
  if (slot >= 0 && world.inventory.items[slot]) return ITEMS[world.inventory.items[slot]].name;
  const spot = world.spotAt(pointer.x, pointer.y);
  if (spot) {
    const sel = world.inventory.selected;
    if (sel) return `Use ${ITEMS[sel].name} on ${spot.label}`;
    return `${spot.verb} ${spot.label}`;
  }
  if (pointer.y < STRIP_Y) return 'Walk here';
  return '';
}
