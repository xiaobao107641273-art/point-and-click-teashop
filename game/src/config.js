// The Clockwork Teashop: shared constants and the painter's palette.
// One job: every number and colour the rest of the game agrees on.
export const VIEW = { width: 1280, height: 720 };
export const FLOOR_Y = 560; // the floor line every scene's characters stand on
export const WALK_SPEED = 300; // px per second
export const STEP = 1 / 60;

// A warm, hand-painted palette: dusk amber, teal shadows, cream paper.
export const PAL = {
  paper: '#f7ead2',
  ink: '#3a2a1e',
  amber: '#e8a34c',
  amberDeep: '#c97e2e',
  honey: '#f2c14e',
  teal: '#2e6f6a',
  tealDeep: '#1d4a46',
  dusk: '#7a5a8c',
  duskDeep: '#4b3560',
  rose: '#d97b7b',
  moss: '#7d9b57',
  mossDeep: '#54703a',
  wood: '#8a5a33',
  woodDeep: '#5f3c20',
  brass: '#c9a227',
  cream: '#fff6e3',
  shadow: 'rgba(58, 42, 30, 0.35)',
};

export const SCENES = {
  TITLE: 'title',
  TEASHOP: 'teashop',
  GARDEN: 'garden',
  CELLAR: 'cellar',
  VICTORY: 'victory',
};

// How many puzzle steps the chain has; the HUD shows progress against it.
export const TOTAL_STEPS = 8;
