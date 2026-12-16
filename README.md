# Twin Vistas — Spot the Difference

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/noble-badger-68-6937/twin-vistas-spot-difference/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/noble-badger-68-6937/twin-vistas-spot-difference/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

An entry for the make.fun bounty
[Best Spot the Difference Game](https://make.fun/c/best-spot-the-difference-game-20261216-0400).

Four procedurally painted vistas, each shown as a pair of twins — and
9–10 differences are hiding between them:

1. **Sunken Temple Reef** — a drowned temple garden with a stone idol,
   a turtle, a jellyfish and a treasure chest.
2. **Oasis Bazaar** — golden hour at the carpet stalls, with a camel,
   a goat and a duck on the pool.
3. **Sky-Island Workshop** — gears, kites and one tea-loving robot.
4. **Emerald Glasshouse** — giant blooms under a glass dome, a parrot
   and a crowned frog on the fountain.

## How to play

- Click (or tap) a difference on **either** picture to mark it; found
  differences get a green ring on both twins.
- A mirrored magnifier follows your pointer on both panels. Keyboard:
  arrow keys move it (Shift = fast), Enter/Space marks.
- Finds score 150 plus a combo bonus; wrong clicks cost 40 points and
  one of five hearts. Lose all five and the scene resets (score kept).
- Three hints per scene (H or the HINT button) ring one hiding
  difference in gold for a few seconds, for 60 points.
- Clear a scene for a time bonus and unlock the next vista.
  Keys: **H** hint, **M** mute, **N** next scene, **R** restart,
  **1–4** switch scene.

Everything is drawn with canvas paths at runtime — no images, fonts,
libraries or network requests — and the sound effects are synthesized
with WebAudio.

## Run it

```sh
node serve.ts          # then open http://localhost:8080
```

To build the hand-in dossier the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots of the four scenes live in `screenshots/`
(`?shot=reef|oasis|sky|glasshouse` reproduces each demo state).
