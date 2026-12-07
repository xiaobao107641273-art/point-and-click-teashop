// Dialogue: every line anyone says, and the state machine that walks through
// them. Madame Bramble remembers what Wren has done: her greeting changes
// with the quest flags, and the cat drops hints that change too.
// A dialogue is a list of steps; a step is {who, text} or {who, text, choices}
// where a choice jumps to another labelled list.
import { ITEMS } from './inventory.js';

export const WHO = {
  wren: { name: 'Wren', colour: '#2e6f6a' },
  bramble: { name: 'Madame Bramble', colour: '#8a5a33' },
  cat: { name: 'Marmalade the cat', colour: '#c97e2e' },
  narrator: { name: '', colour: '#3a2a1e' },
  owl: { name: 'The Clockwork Owl', colour: '#7a5a8c' },
};

/** Pick Bramble's greeting from what Wren has already done. */
export function brambleDialogue(flags) {
  if (flags.teaServed) {
    return [
      { who: 'bramble', text: 'Oh, my dear. It tastes of sunrise and old songs. The lantern is lit — the night market can open!' },
      { who: 'owl', text: 'Hoo. HOO. (The Clockwork Owl stretches its brass wings and bows to you.)' },
      { who: 'wren', text: 'We did it. The Clockwork Teashop stays open one more night.' },
    ];
  }
  if (flags.teaBrewed) {
    return [
      { who: 'bramble', text: 'Is that… Dawnlight Tea? I can smell the morning in it already. Serve it, dear — serve it!' },
      { who: 'wren', text: 'One cup, still steaming. Careful, it glows a little.' },
    ];
  }
  if (!flags.quest) {
    return [
      { who: 'bramble', text: 'Wren! Just in time. The night market opens at dusk, and our lantern has gone out.' },
      { who: 'wren', text: 'The lantern? The one the Clockwork Owl guards?' },
      {
        who: 'bramble',
        text: 'Only Dawnlight Tea wakes him. Moonmint from the garden, honey from the hive, and water in the old brass kettle. Will you brew it?',
        choices: [
          { label: 'What is Dawnlight Tea?', goto: 'what' },
          { label: 'I will brew it!', goto: 'yes' },
        ],
      },
    ];
  }
  if (flags.kettleFixed && flags.hasMint && flags.hasHoney && flags.kettleFilled) {
    return [
      { who: 'bramble', text: 'You have everything! The cellar stove is lit — brew it downstairs, and mind the steam.' },
      { who: 'wren', text: 'Moonmint, honey, well water… Here goes nothing.' },
    ];
  }
  if (flags.kettleFixed) {
    return [
      { who: 'bramble', text: 'The kettle sings again — well done. Now: moonmint from the garden, honey from the hive, water from the well.' },
      { who: 'wren', text: 'And the bees? Last time they chased me into the roses.' },
      { who: 'bramble', text: 'Take the smoker from the cellar bench. Bees are only rude when they are awake.' },
    ];
  }
  return [
    { who: 'bramble', text: 'The kettle is still broken, dear — it needs the gear the old clock swallowed. Wind the clock first.' },
    { who: 'wren', text: 'The crank is in the drawer, the clock is on the wall. I can do this.' },
  ];
}

export const BRAMBLE_EXTRA = {
  what: [
    { who: 'bramble', text: 'A tea that tastes like the first minute of morning. It wakes anything that sleeps — even a brass owl.' },
    { who: 'bramble', text: 'Moonmint, honey, well water, and the old kettle. The garden and the cellar hold the rest.' },
    { who: 'wren', text: 'Then I had better get brewing.' },
  ],
  yes: [
    { who: 'bramble', text: 'Good girl. The drawer holds the crank, the clock holds a gear, and the kettle… well, the kettle needs both.' },
    { who: 'wren', text: 'Crank, gear, kettle. Moonmint, honey, water. Got it.' },
  ],
};

/** The cat's hints, which change as Wren makes progress. */
export function catDialogue(flags) {
  if (flags.kettleFixed && !flags.hasHoney) {
    return [
      { who: 'cat', text: 'Mrrp. (Marmalade points one paw at the cellar door, then at the beehive outside. Smoke, she seems to say. Smoke.)' },
    ];
  }
  if (!flags.quest) {
    return [
      { who: 'cat', text: 'Mrrp. (Marmalade kneads the counter and stares at the dark lantern. Something is wrong with the light.)' },
    ];
  }
  return [
    { who: 'cat', text: 'Prrrr. (Marmalade curls tighter and dreams of moths. The garden moth glows when the moonmint blooms.)' },
  ];
}

/** One-off narration lines for examining things and for puzzle results. */
export const LINES = {
  shelf: [
    { who: 'narrator', text: 'Jars of dried lavender, rosehip and chamomile. The honey jar is empty — the bees outside keep the rest.' },
  ],
  clockUnwound: [
    { who: 'narrator', text: 'The wall clock has stopped at half past never. Its winding crank is missing.' },
  ],
  clockWound: [
    { who: 'narrator', text: 'The clock chimes — dong! — and coughs a brass gear onto the floorboards. It fits a kettle, by the look of it.' },
  ],
  drawerEmpty: [
    { who: 'narrator', text: 'The drawer is empty now, except for a smell of cinnamon and old letters.' },
  ],
  kettleFixed: [
    { who: 'narrator', text: 'The gear clicks home. The kettle stands straight again, spout proud, ready for the stove.' },
  ],
  kettleNeedsGear: [
    { who: 'narrator', text: 'The kettle is split down one side. It needs a gear before it will hold water.' },
  ],
  wellDry: [
    { who: 'narrator', text: 'The well is deep and cold. The kettle needs mending first — it would leak all the way back.' },
  ],
  wellFilled: [
    { who: 'narrator', text: 'The bucket comes up cold and clear. The kettle is full, and heavy, and ready.' },
  ],
  mintTaken: [
    { who: 'narrator', text: 'The moonmint comes away with a sigh of blue light. It smells of cold mornings.' },
  ],
  mintGone: [
    { who: 'narrator', text: 'Only a stub of moonmint is left, glowing faintly. The rest is in your pocket.' },
  ],
  hiveAngry: [
    { who: 'narrator', text: 'The bees rise in a furious cloud. Not without smoke — the smoker on the cellar bench would calm them.' },
  ],
  hiveCalm: [
    { who: 'narrator', text: 'The smoke drifts, the bees grow drowsy and polite. You lift out a jar of warm honey.' },
  ],
  hiveEmpty: [
    { who: 'narrator', text: 'The bees hum a sleepy thank-you. The hive can spare no more honey tonight.' },
  ],
  moth: [
    { who: 'narrator', text: 'A lantern moth, wings like lit paper. It circles the moonmint, drinking the blue glow.' },
  ],
  bench: [
    { who: 'narrator', text: 'The workbench holds a bee smoker, a tin of gears, and a note: “Wind the clock. Mind the bees.”' },
  ],
  stoveReady: [
    { who: 'narrator', text: 'The stove is lit and humming. Kettle, moonmint and honey — brew it here.' },
  ],
  stoveNeeds: [
    { who: 'narrator', text: 'The stove waits. It needs the kettle full of water, moonmint, and honey.' },
  ],
  brewed: [
    { who: 'wren', text: 'It smells of dawn already. One cup of Dawnlight Tea, glowing faintly gold.' },
    { who: 'narrator', text: 'The steam rises in slow spirals. Somewhere upstairs, the Clockwork Owl stirs.' },
  ],
  wrongUse: [
    { who: 'narrator', text: 'That does not fit there. Some things want a different tool — or a different moment.' },
  ],
  doorLocked: [
    { who: 'narrator', text: 'The night market is not open yet. First, the tea.' },
  ],
};

/** A running dialogue: steps, a position, and the choice the player is on. */
export class Dialogue {
  constructor() {
    this.steps = null;
    this.index = 0;
    this.choice = 0;
  }
  get active() { return this.steps !== null; }
  start(steps) {
    this.steps = steps;
    this.index = 0;
    this.choice = 0;
  }
  get current() {
    return this.active ? this.steps[this.index] : null;
  }
  /** Advance one line. Returns 'done' when the dialogue ends, 'choice' when a choice is open. */
  advance() {
    if (!this.active) return 'done';
    const step = this.steps[this.index];
    if (step.choices) return 'choice';
    this.index += 1;
    if (this.index >= this.steps.length) {
      this.steps = null;
      return 'done';
    }
    return 'line';
  }
  /** Pick a choice by index; jumps to the labelled extra lines. */
  choose(i) {
    const step = this.steps[this.index];
    if (!step || !step.choices) return;
    const picked = step.choices[i];
    if (!picked) return;
    const extra = BRAMBLE_EXTRA[picked.goto] ?? [];
    this.steps = [...this.steps.slice(0, this.index + 1), ...extra];
    this.index += 1;
    this.choice = 0;
  }
  get speaker() {
    const step = this.current;
    if (!step) return null;
    return WHO[step.who] ?? WHO.narrator;
  }
  get itemBlurb() {
    return null;
  }
}

/** A one-line narration the HUD shows for a moment, for small feedback. */
export function blurbFor(itemId) {
  const item = ITEMS[itemId];
  return item ? item.blurb : '';
}
