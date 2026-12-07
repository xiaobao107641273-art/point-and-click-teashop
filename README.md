# The Clockwork Teashop

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/xiaobao107641273-art/point-and-click-teashop/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/xiaobao107641273-art/point-and-click-teashop/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A hand-painted point-and-click adventure. The teashop's lantern has gone out, the Clockwork Owl is asleep, and only a cup of Dawnlight Tea will wake him before the night market opens. Play Wren, the young tinkerer: wind the wall clock, mend the brass kettle, pick moonmint in the garden, calm the bees, and brew the tea.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser. The game is plain static files — no build step, no network requests, no libraries.

## How to play

- **Click** to walk. Click a glowing hotspot to use it — Wren walks there first, then acts.
- **Click an inventory item**, then click a hotspot, to use the item there.
- **Talk to Madame Bramble** — she remembers what you have done, and her hints change as you progress.
- **Keyboard:** `1–8` select an inventory item, `Esc` closes a dialogue or deselects, `M` toggles sound, `R` restarts after the ending.
- **The puzzle chain (8 steps):** take the quest → find the crank in the drawer → wind the clock → take the gear → mend the kettle → pick moonmint → fill the kettle at the well → calm the bees with the cellar smoker and take honey → brew the tea on the cellar stove → serve it to Madame Bramble.

Three hand-painted scenes (teashop, garden, cellar), a dialogue system with choices, an NPC who remembers your progress, a cat with changing hints, and a clockwork owl who wakes when the tea is served.

## Layout

- `game/` — the game itself (`index.html` + `src/`: one file per job — config, art, scenes, dialogue, inventory, world, render, input, audio, shots)
- `main.ts` — the entrypoint: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — four real renders of the game in a browser (teashop, garden, brewing, victory)
- `shots.json` — how each screenshot was staged (`?shot=<name>&seed=7` replays the real rules)

## Screenshots

The four screenshots are staged by `game/src/shots.js`, which plays the real rules forward from a fresh world with a fixed seed — every frame is what a short game really looks like, and the same seed always gives the same frame.

---

<sub>Entered on [make.fun](https://make.fun/?ref=aragorn-roland&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
