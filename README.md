# second-look-observatory-spot-difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/matthewchen0921/second-look-observatory-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/matthewchen0921/second-look-observatory-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Second Look Observatory — The Twin Plates** is a complete spot-the-difference game. An observatory archivist has printed five pairs of "twin plates" — an aurora observatory, an oasis caravan, a vintage station, a rainforest canopy laboratory and a winter library — and every twin quietly disagrees with its original in eight or nine places: a moon that filled in overnight, a camel's saddle blanket re-dyed, a station clock an hour fast, a parrot with the wrong wing, a snowman who swapped his scarf.

Click either picture to mark a find; numbered rings appear on **both** panels and the big counter of how many remain ticks down. Wrong clicks cost five seconds and break your streak, hints ring a region and whisper a clue for a price, a 2x magnifier lens and a brass keyboard cursor help with the smallest lies, and each plate is graded S–D when its last difference falls. Five plates, 44 differences, rising difficulty.

## Run it

```sh
node serve.ts
# then open http://localhost:8080 — or open game/index.html directly in desktop Chrome
```

Source is split by job under `game/src/`: `rng.js` (seeded decoration), `audio.js` (synthesised chimes), `art.js` (painting primitives), `scenes-a.js` / `scenes-b.js` (the five plates), `levels.js` (difference data and hints), `render.js` (frame, HUD, screens), `main.js` (state and input). Static files under `game/`, no network, no build step. Keyboard and mouse: click either picture, arrows/WASD move the cursor, Tab switches picture, Enter marks, H hint, Z magnifier, P pause, M mute. `?seed=` reseeds the decoration, `?shot=` stages the screenshots.

---

<sub>Entered on [make.fun](https://make.fun/?ref=yg6b1b3z&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
