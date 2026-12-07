// Input: mouse and keyboard, translated into world actions. Clicking is the
// whole game: a click on empty floor walks Wren there; a click on a hotspot
// walks her there and uses it; a click on an inventory slot selects the item.
// While a dialogue is open, a click advances it instead.
import { SCENES, VIEW } from './config.js';
import { inventorySlotAt } from './render.js';

export class Input {
  constructor(canvas, world, audio) {
    this.canvas = canvas;
    this.world = world;
    this.audio = audio;
    this.pointer = { x: -100, y: -100, inside: false };
    this.onFirstGesture = null;
    canvas.addEventListener('pointermove', (e) => this.move(e));
    canvas.addEventListener('pointerdown', (e) => this.click(e));
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('keydown', (e) => this.key(e));
  }

  /** Canvas pixels from a pointer event, honouring the canvas's own scale. */
  toGame(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * VIEW.width,
      y: ((e.clientY - rect.top) / rect.height) * VIEW.height,
    };
  }

  move(e) {
    const p = this.toGame(e);
    this.pointer.x = p.x;
    this.pointer.y = p.y;
    this.pointer.inside = true;
  }

  click(e) {
    const world = this.world;
    const p = this.toGame(e);
    this.pointer.x = p.x;
    this.pointer.y = p.y;
    if (this.onFirstGesture) this.onFirstGesture();
    if (world.scene === SCENES.TITLE) {
      this.audio.unlock();
      world.begin();
      this.audio.pluck(523);
      return;
    }
    if (world.scene === SCENES.VICTORY) return;
    // A dialogue is open: advance it, or pick a choice.
    if (world.dialogue.active) {
      const step = world.dialogue.current;
      if (step && step.choices) {
        // choices are drawn at y 566..600, two side-by-side boxes
        const choice = p.y >= 566 && p.y <= 600
          ? (p.x >= 170 && p.x < 640 ? 0 : p.x >= 640 && p.x < 1110 ? 1 : -1)
          : -1;
        if (choice >= 0) {
          world.dialogue.choose(choice);
          this.audio.pluck(392);
        }
        return;
      }
      const result = world.dialogue.advance();
      this.audio.pluck(440);
      if (result === 'done') world.finishDialogue();
      return;
    }
    // Inventory strip: select (or deselect) an item.
    const slot = inventorySlotAt(p.x, p.y);
    if (slot >= 0) {
      const id = world.inventory.items[slot];
      if (id) {
        world.inventory.selected = world.inventory.selected === id ? null : id;
        this.audio.pluck(660);
      }
      return;
    }
    // A hotspot: walk there and use it (with the selected item, if any).
    const spot = world.spotAt(p.x, p.y);
    if (spot) {
      world.interact(spot);
      this.audio.pluck(523);
      return;
    }
    // Empty floor: just walk.
    if (p.y < 636 && p.y > 120) {
      world.walkTo(p.x, null);
    }
  }

  key(e) {
    const world = this.world;
    if (e.key === 'm' || e.key === 'M') {
      this.audio.toggleMute();
      return;
    }
    if (world.scene === SCENES.TITLE && (e.key === 'Enter' || e.key === ' ')) {
      this.audio.unlock();
      world.begin();
      return;
    }
    if (world.scene === SCENES.VICTORY && (e.key === 'r' || e.key === 'R')) {
      world.reset(world.seed);
      return;
    }
    if (world.dialogue.active) {
      const d = world.dialogue;
      const step = d.current;
      if (step && step.choices) {
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') d.choice = Math.max(0, d.choice - 1);
        else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') d.choice = Math.min(step.choices.length - 1, d.choice + 1);
        else if (e.key === 'Enter' || e.key === ' ') d.choose(d.choice);
        return;
      }
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        const result = d.advance();
        if (result === 'done') world.finishDialogue();
      }
      return;
    }
    if (e.key === 'Escape') {
      world.inventory.selected = null;
      return;
    }
    const n = Number(e.key);
    if (n >= 1 && n <= 8) {
      const id = world.inventory.items[n - 1];
      if (id) world.inventory.selected = world.inventory.selected === id ? null : id;
    }
  }
}
