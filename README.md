# Twin Vistas — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/noble-badger-68-6937/twin-vistas-spot-difference/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/noble-badger-68-6937/twin-vistas-spot-difference/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

An entry for make.fun's [best spot the difference game](https://make.fun/c/best-spot-the-difference-game-20261216-0400) bounty.

Four hand-drawn twin scenes — the **Sunken Temple Reef**, the golden-hour
**Oasis Bazaar**, a floating **Sky-Island Workshop**, and the **Emerald
Glasshouse** — each painted twice by procedural canvas code, with 9–10
differences hiding in the twin. Spot them all before your hearts run out.

## How to play

- Click a difference on **either** picture (or move the magnifier with
  the arrow keys — Shift for speed — and press Enter/Space).
- Found differences ring green on both panels; the pill up top counts
  how many remain, with a pip for each.
- Streaks build a **combo** bonus. A wrong click costs 40 points and a
  heart (five per scene; lose them all and the scene resets, score kept).
- **H** (or the HINT button) spends 60 points to ring one hiding
  difference in gold — three hints per scene.
- Clear a scene for a time bonus, clear all four to finish the tour.
  Keys: `1`–`4` scenes, `N` next, `R` restart scene, `M` mute.

## Run it

Static files, no build step, no network, no libraries — every picture is
drawn in code and every sound is synthesized with WebAudio:

```sh
node serve.ts   # then open http://localhost:8080
```

Hand-in (copies `game/` + `screenshots/` and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — canvas shell and screen-reader status line
- `game/src/config.js` — geometry, scenes, differences, scoring
- `game/src/art.js` — shared procedural-art primitives
- `game/src/scenes-outdoors.js` — Sunken Temple Reef, Oasis Bazaar
- `game/src/scenes-indoors.js` — Sky-Island Workshop, Emerald Glasshouse
- `game/src/render.js` — HUD, panels, markers, magnifier, banners
- `game/src/audio.js` — WebAudio synth sound effects
- `game/src/main.js` — state, input, scoring, progression
- `main.ts` — make.fun hand-in program; `vendor/makefun-game.ts` is the kit's

## License

MIT — see [LICENSE](LICENSE).
