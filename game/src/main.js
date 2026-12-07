// Boot and the frame loop. `?shot=<name>&seed=<n>` stages a screenshot scene
// through the real rules and raises `window.__shotReady` when the frame is
// set; without it, the title screen waits for a click.
import { VIEW } from './config.js';
import { Audio } from './audio.js';
import { Input } from './input.js';
import { World } from './world.js';
import { cursorLabel, render } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') ?? 7) || 7;
const shotName = params.get('shot');

const world = new World(seed);
const audio = new Audio();
const input = new Input(canvas, world, audio);
// Exposed for play-testing and debugging; the game never reads it back.
window.__world = world;

let shotStaged = false;
if (shotName) {
  const staged = stageShot(shotName, world);
  world.scene = staged.screen;
  shotStaged = true;
}

function fitCanvas() {
  const scale = Math.min(window.innerWidth / VIEW.width, window.innerHeight / VIEW.height);
  canvas.width = VIEW.width;
  canvas.height = VIEW.height;
  canvas.style.width = `${VIEW.width * scale}px`;
  canvas.style.height = `${VIEW.height * scale}px`;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

let last = performance.now();
let frames = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const t = now / 1000;
  if (world.scene !== 'title') world.update(dt);
  render(ctx, world, t, input.pointer.inside ? input.pointer : null);
  // The cursor label follows the pointer, as the game's own text.
  const label = cursorLabel(world, input.pointer.inside ? input.pointer : null);
  canvas.style.cursor = label ? 'pointer' : 'default';
  canvas.setAttribute('aria-label', `The Clockwork Teashop. ${world.objective} ${label}`);
  if (frames % 30 === 0) {
    status.textContent = `The Clockwork Teashop. ${world.objective} ${world.stepsLabel}.`;
  }
  frames += 1;
  if (shotStaged && frames === 5) window.__shotReady = true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Sounds for the big beats, keyed off the flags.
let lastChime = false;
let lastBubble = false;
setInterval(() => {
  if (world.flags.clockWound && !lastChime) {
    lastChime = true;
    audio.chime();
  }
  if (world.flags.teaBrewed && !lastBubble) {
    lastBubble = true;
    audio.bubble();
  }
}, 200);
