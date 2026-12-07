// The world: the game's state, the puzzle chain, and what happens when Wren
// uses a thing on another thing. Every action goes through here, so the
// scripted screenshot staging and the player's clicks run the same rules.
import { FLOOR_Y, SCENES, TOTAL_STEPS, WALK_SPEED } from './config.js';
import { Dialogue, LINES, brambleDialogue, catDialogue } from './dialogue.js';
import { Inventory } from './inventory.js';
import { hotspotsFor } from './scenes.js';

export const EVENT_NONE = 0;
export const EVENT_PICKUP = 1 << 0;
export const EVENT_TALK = 1 << 1;
export const EVENT_SCENE = 1 << 2;
export const EVENT_WIN = 1 << 3;

/** The flags the puzzle chain is built on; Bramble's memory reads these. */
export function freshFlags() {
  return {
    quest: false,
    crankTaken: false,
    clockWound: false,
    gearTaken: false,
    kettleTaken: false,
    kettleFixed: false,
    kettleFilled: false,
    hasMint: false,
    smokerTaken: false,
    beesCalm: false,
    hasHoney: false,
    brewing: false,
    teaBrewed: false,
    teaServed: false,
    lanternLit: false,
  };
}

export class World {
  constructor(seed = 7) {
    this.seed = seed;
    this.scene = SCENES.TITLE;
    this.flags = freshFlags();
    this.inventory = new Inventory();
    this.dialogue = new Dialogue();
    this.wren = { x: 640, y: FLOOR_Y, facing: 1, walkPhase: 0, targetX: null, pending: null };
    this.stepsDone = 0;
    this.startedAt = null; // set on first click, in ms of performance time
    this.elapsed = 0; // seconds since the game started
    this.toast = ''; // one-line feedback shown under the objective
    this.toastUntil = 0;
    this.time = 0;
    this.won = false;
  }

  reset(seed = 7) {
    const fresh = new World(seed);
    Object.assign(this, fresh);
  }

  /** The current objective line, for the HUD. */
  get objective() {
    const f = this.flags;
    if (f.teaServed) return 'The lantern is lit — the night market can open!';
    if (f.teaBrewed) return 'Serve the Dawnlight Tea to Madame Bramble.';
    if (!f.quest) return 'Talk to Madame Bramble.';
    if (!f.crankTaken) return 'Find the winding crank (try the counter drawer).';
    if (!f.clockWound) return 'Wind the wall clock with the crank.';
    if (!f.gearTaken) return 'Take the gear the clock coughed out.';
    if (!f.kettleFixed) return 'Mend the brass kettle with the gear.';
    if (!f.hasMint) return 'Pick moonmint in the garden.';
    if (!f.kettleFilled) return 'Fill the kettle at the old well.';
    if (!f.hasHoney) return 'Calm the bees (the cellar smoker) and take honey.';
    return 'Brew the tea on the cellar stove.';
  }

  get stepsLabel() { return `Steps ${this.stepsDone}/${TOTAL_STEPS}`; }

  say(lines) {
    this.dialogue.start(lines);
    return EVENT_TALK;
  }

  showToast(text) {
    this.toast = text;
    this.toastUntil = this.time + 3.5;
  }

  /** Count one puzzle step, once. */
  stepDone() {
    this.stepsDone = Math.min(TOTAL_STEPS, this.stepsDone + 1);
  }

  /** Walk Wren to x, then run `action` on arrival. */
  walkTo(x, action) {
    this.wren.targetX = Math.max(60, Math.min(1220, x));
    this.wren.pending = action ?? null;
  }

  /** Advance the world one tick: walking, arrival, toast expiry. */
  update(dt) {
    this.time += dt;
    if (this.scene !== SCENES.TITLE && this.startedAt !== null) this.elapsed += dt;
    const w = this.wren;
    if (w.targetX !== null) {
      const dx = w.targetX - w.x;
      const step = WALK_SPEED * dt;
      if (Math.abs(dx) <= step) {
        w.x = w.targetX;
        w.targetX = null;
        w.walkPhase = 0;
        const pending = w.pending;
        w.pending = null;
        if (pending) pending();
      } else {
        w.facing = dx > 0 ? 1 : -1;
        w.x += Math.sign(dx) * step;
        w.walkPhase += dt * 9;
      }
    }
    if (this.toast && this.time > this.toastUntil) this.toast = '';
  }

  /** Hotspots of the current scene. */
  spots() {
    if (this.scene === SCENES.TITLE || this.scene === SCENES.VICTORY) return [];
    return hotspotsFor(this.scene, this);
  }

  /** The hotspot at canvas point (x, y), if any. */
  spotAt(x, y) {
    for (const spot of this.spots()) {
      const dx = (x - spot.x) / spot.rx;
      const dy = (y - spot.y) / spot.ry;
      if (dx * dx + dy * dy <= 1) return spot;
    }
    return null;
  }

  // ------------------------------------------------------------ interactions

  /** The player clicked hotspot `spot` (with the selected inventory item, if any). */
  interact(spot) {
    const selected = this.inventory.selected;
    if (this.dialogue.active) return EVENT_NONE;
    if (selected) return this.useItemOn(selected, spot);
    return this.useSpot(spot);
  }

  /** Use the selected inventory item on a hotspot. */
  useItemOn(itemId, spot) {
    const f = this.flags;
    const done = () => {
      this.inventory.selected = null;
    };
    if (itemId === 'crank' && spot.id === 'clock') {
      this.walkTo(spot.walkX, () => {
        f.clockWound = true;
        this.stepDone();
        this.say(LINES.clockWound);
        this.showToast('The clock chimes — a gear drops out!');
        done();
      });
      return EVENT_NONE;
    }
    if (itemId === 'gear' && spot.id === 'kettle') {
      if (!this.inventory.has('kettleBroken')) {
        this.say(LINES.wrongUse);
        return EVENT_TALK;
      }
      this.walkTo(spot.walkX, () => {
        this.inventory.remove('gear');
        this.inventory.replace('kettleBroken', 'kettle');
        f.kettleFixed = true;
        this.stepDone();
        this.say(LINES.kettleFixed);
        done();
      });
      return EVENT_NONE;
    }
    if (spot.id === 'bramble' && itemId === 'tea') {
      this.walkTo(spot.walkX, () => {
        this.inventory.remove('tea');
        f.teaServed = true;
        f.lanternLit = true;
        this.stepDone();
        this.won = true;
        this.say(brambleDialogue(f));
        done();
      });
      return EVENT_NONE;
    }
    this.say(LINES.wrongUse);
    return EVENT_TALK;
  }

  /** Click a hotspot with nothing selected: walk there, then act. */
  useSpot(spot) {
    const f = this.flags;
    const go = (fn) => {
      this.walkTo(spot.walkX, fn);
      return EVENT_NONE;
    };
    switch (spot.id) {
      case 'bramble': {
        return go(() => {
          const first = !f.quest;
          this.say(brambleDialogue(f));
          if (first) {
            f.quest = true;
            this.stepDone();
          }
        });
      }
      case 'cat':
        return go(() => this.say(catDialogue(f)));
      case 'kettle': {
        if (!f.kettleTaken) {
          return go(() => {
            f.kettleTaken = true;
            this.inventory.add('kettleBroken');
            this.showToast('Took the broken brass kettle.');
          });
        }
        if (!f.kettleFixed) return go(() => this.say(LINES.kettleNeedsGear));
        return go(() => this.say([{ who: 'narrator', text: 'The brass kettle, mended and proud. It has already done its work tonight.' }]));
      }
      case 'gear': {
        return go(() => {
          f.gearTaken = true;
          this.inventory.add('gear');
          this.showToast('Took the brass gear.');
        });
      }
      case 'clock': {
        if (f.clockWound) return go(() => this.say(LINES.clockWound));
        if (this.inventory.has('crank')) {
          return go(() => this.say([{ who: 'narrator', text: 'The crank fits! Select it in your inventory, then click the clock.' }]));
        }
        return go(() => this.say(LINES.clockUnwound));
      }
      case 'drawer': {
        if (f.crankTaken) return go(() => this.say(LINES.drawerEmpty));
        return go(() => {
          f.crankTaken = true;
          this.inventory.add('crank');
          this.stepDone();
          this.showToast('Found the brass winding crank!');
        });
      }
      case 'shelf':
        return go(() => this.say(LINES.shelf));
      case 'doorGarden':
        return go(() => this.changeScene(SCENES.GARDEN, 1150));
      case 'doorCellar':
        return go(() => this.changeScene(SCENES.CELLAR, 1150));
      case 'doorInside':
        return go(() => this.changeScene(SCENES.TEASHOP, 160));
      case 'stairs':
        return go(() => this.changeScene(SCENES.TEASHOP, 160));
      case 'mint': {
        if (f.hasMint) return go(() => this.say(LINES.mintGone));
        return go(() => {
          f.hasMint = true;
          this.inventory.add('moonmint');
          this.stepDone();
          this.say(LINES.mintTaken);
        });
      }
      case 'well': {
        if (f.kettleFilled) return go(() => this.say([{ who: 'narrator', text: 'The kettle is already full. The stove downstairs is waiting.' }]));
        if (!f.kettleFixed) return go(() => this.say(LINES.wellDry));
        return go(() => {
          this.inventory.replace('kettle', 'kettleFilled');
          f.kettleFilled = true;
          this.stepDone();
          this.say(LINES.wellFilled);
        });
      }
      case 'hive': {
        if (f.hasHoney) return go(() => this.say(LINES.hiveEmpty));
        if (!this.inventory.has('smoker')) return go(() => this.say(LINES.hiveAngry));
        return go(() => {
          this.inventory.remove('smoker');
          f.beesCalm = true;
          f.hasHoney = true;
          this.inventory.add('honey');
          this.stepDone();
          this.say(LINES.hiveCalm);
        });
      }
      case 'moth':
        return go(() => this.say(LINES.moth));
      case 'smoker': {
        if (f.smokerTaken) return go(() => this.say(LINES.bench));
        return go(() => {
          f.smokerTaken = true;
          this.inventory.add('smoker');
          this.showToast('Took the bee smoker.');
        });
      }
      case 'gears':
        return go(() => this.say([{ who: 'narrator', text: 'Spare gears, oiled and patient. The wall clock swallowed one just like these.' }]));
      case 'stove': {
        if (f.teaBrewed) return go(() => this.say([{ who: 'narrator', text: 'The kettle is empty now. The tea is upstairs, waiting to be served.' }]));
        if (f.kettleFilled && f.hasMint && f.hasHoney) {
          return go(() => {
            this.inventory.remove('kettleFilled');
            this.inventory.remove('moonmint');
            this.inventory.remove('honey');
            f.brewing = true;
            f.teaBrewed = true;
            this.inventory.add('tea');
            this.stepDone();
            this.say(LINES.brewed);
          });
        }
        return go(() => this.say(LINES.stoveNeeds));
      }
      default:
        return EVENT_NONE;
    }
  }

  changeScene(scene, wrenX) {
    this.scene = scene;
    this.wren.x = wrenX;
    this.wren.targetX = null;
    this.wren.pending = null;
    this.inventory.selected = null;
    return EVENT_SCENE;
  }

  /** Start the game from the title screen. */
  begin() {
    this.scene = SCENES.TEASHOP;
    this.wren.x = 640;
    this.startedAt = 0;
    this.elapsed = 0;
  }

  /** After the victory dialogue closes, show the victory screen. */
  finishDialogue() {
    if (this.won && this.scene !== SCENES.VICTORY) {
      this.scene = SCENES.VICTORY;
    }
  }
}
