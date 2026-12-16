# Odd One Out — The Twin Postcards

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/encoderrrr/odd-one-out-twin-postcards/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/encoderrrr/odd-one-out-twin-postcards/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A spot-the-difference game entered in the make.fun bounty
[best-spot-the-difference-game-20261216-0400](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

Two postcards sit side by side — the ORIGINAL and THE TWIN — almost the
same. Seven differences hide in each pair. Click either picture to mark
one: found differences get a green ring and tick badge on **both**
postcards, and a big counter always shows how many are **LEFT**.

## The four postcards

1. **The Cable-Car Station** — a red gondola over a pine ridge; watch the
   summit flag, the signpost and the snowman.
2. **The Beekeeper's Garden** — striped hives, tall sunflowers and a bee
   trail that may or may not loop.
3. **The Coral Observatory** — a brass diving bell, a turtle on rounds
   and a treasure chest that keeps its secrets.
4. **The Astronomer's Rooftop** — a brass telescope, chimney smoke and a
   star chart that flips when nobody looks.

## How to play

- Click either postcard to mark a difference; a ghost reticle mirrors
  your mouse on the other picture.
- Finds build a streak multiplier and announce what changed.
- Wrong guesses cost 100 points and 5 seconds, with a red X.
- Three hints per postcard shimmer a gold ring over one unfound spot.
- Clear a postcard to bank a time bonus and up to three stars, and to
  unlock the next. Time-up rings the missed spots in gold.
- Keyboard: arrows move the reticle, Enter/Space marks, Tab swaps
  postcard, H hint, P/Esc pause, M mute, R restart, 1–4 select postcard.

All art is painted on canvas at runtime and all sound is synthesized
with WebAudio — no image or audio files, and the game makes no network
requests. Serve `game/` with any static HTTP server and open
`index.html` in desktop Chrome.

## Layout

- `game/index.html`, `game/style.css` — page shell
- `game/src/config.js` — scene catalogue, difference spots, scoring
- `game/src/art/` — shared brush primitives and one painter per postcard
- `game/src/render.js` — twin panels, markers, remaining counter, HUD
- `game/src/main.js` — state, input, guessing, hints, timer
- `game/src/audio.js` — synthesized sound effects
- `game/src/shots.js` — frozen `?shot=` scenes for screenshots
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to the
  output folder and writes `dossier.json` via `vendor/makefun-game.ts`

## License

MIT — see [LICENSE](LICENSE).
