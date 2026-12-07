// Screenshot staging: each named shot plays the real rules forward from a
// fresh world — the same clicks a player would make, driven by the same
// world methods — then leaves the game in the frame the screenshot needs.
// The same seed always gives the same frame.
import { SCENES } from './config.js';
import { LINES, brambleDialogue } from './dialogue.js';

const DT = 1 / 60;

/** Run the world until Wren has arrived and her pending action has fired. */
function settle(world, maxSeconds = 8) {
  for (let i = 0; i < maxSeconds / DT; i += 1) {
    world.update(DT);
    if (world.wren.targetX === null && world.wren.pending === null) return;
  }
}

/** Walk to a hotspot by id and use it, then settle. */
function use(world, id) {
  const spot = world.spots().find((s) => s.id === id);
  if (!spot) throw new Error(`no hotspot ${id} in ${world.scene}`);
  world.interact(spot);
  settle(world);
}

/** Use an inventory item on a hotspot, then settle. */
function useItem(world, itemId, spotId) {
  const spot = world.spots().find((s) => s.id === spotId);
  if (!spot) throw new Error(`no hotspot ${spotId} in ${world.scene}`);
  world.inventory.selected = itemId;
  world.interact(spot);
  settle(world);
}

/** Advance the open dialogue to its end. */
function closeDialogue(world) {
  while (world.dialogue.active) {
    const result = world.dialogue.advance();
    if (result === 'done') break;
    if (result === 'choice') world.dialogue.choose(1);
  }
  world.finishDialogue();
}

/** The opening chain every shot builds on: quest, crank, clock, gear, kettle. */
function openChain(world) {
  world.begin();
  world.elapsed = 0;
  use(world, 'bramble');
  closeDialogue(world);
  use(world, 'drawer');
  useItem(world, 'crank', 'clock');
  closeDialogue(world);
  use(world, 'gear');
  use(world, 'kettle');
  useItem(world, 'gear', 'kettle');
  closeDialogue(world);
}

/**
 * Set `world` to the named shot and return the screen to draw over it.
 * Shots: teashop (cover), garden, brew, victory.
 */
export function stageShot(name, world) {
  world.reset(world.seed);
  if (name === 'victory') {
    fullPlaythrough(world);
    return { screen: SCENES.VICTORY };
  }
  if (name === 'garden') {
    openChain(world);
    world.changeScene(SCENES.GARDEN, 1150);
    use(world, 'mint');
    // Leave the mint's narration open: the cover's dialogue requirement,
    // and the inventory shows the kettle and the moonmint.
    world.dialogue.start(LINES.mintTaken);
    world.wren.x = 1220;
    world.wren.facing = -1;
    world.toast = '';
    world.elapsed = 95;
    return { screen: SCENES.GARDEN };
  }
  if (name === 'brew') {
    openChain(world);
    world.changeScene(SCENES.GARDEN, 1150);
    use(world, 'mint');
    closeDialogue(world);
    use(world, 'well');
    closeDialogue(world);
    world.changeScene(SCENES.CELLAR, 1150);
    use(world, 'smoker');
    world.changeScene(SCENES.GARDEN, 160);
    use(world, 'hive');
    closeDialogue(world);
    world.changeScene(SCENES.CELLAR, 1150);
    use(world, 'stove');
    // Leave Wren's brewed line open over the steaming kettle.
    world.dialogue.start(LINES.brewed);
    world.wren.x = 60;
    world.wren.facing = 1;
    world.toast = '';
    world.elapsed = 160;
    return { screen: SCENES.CELLAR };
  }
  // teashop (the cover): the chain done, Bramble's reminder open, the
  // inventory holding the crank and the mended kettle, hotspots glowing.
  openChain(world);
  world.wren.x = 1210;
  world.wren.facing = -1;
  world.dialogue.start(brambleDialogue(world.flags));
  world.toast = '';
  world.elapsed = 45;
  return { screen: SCENES.TEASHOP };
}

/** The whole game, played to the win, for the victory shot. */
function fullPlaythrough(world) {
  openChain(world);
  world.changeScene(SCENES.GARDEN, 1150);
  use(world, 'mint');
  closeDialogue(world);
  use(world, 'well');
  closeDialogue(world);
  world.changeScene(SCENES.CELLAR, 1150);
  use(world, 'smoker');
  world.changeScene(SCENES.GARDEN, 160);
  use(world, 'hive');
  closeDialogue(world);
  world.changeScene(SCENES.CELLAR, 1150);
  use(world, 'stove');
  closeDialogue(world);
  world.changeScene(SCENES.TEASHOP, 160);
  useItem(world, 'tea', 'bramble');
  closeDialogue(world);
  world.elapsed = 214; // a believable play time: 3 minutes 34 seconds
}
