# String Instruments: bell ringers

Graded bell ringers for the **String Instruments** deck ("Good Vibrations: Meet the String Instrument Family"). Each slide has one small 3D game, and any day's bell ringer is compiled from the slides the class covered. Every question is marked correct or incorrect.

The look is the Tiny Diorama style from the 1950s set ([johnshawler/50s](https://github.com/johnshawler/50s)), themed for classical music. A giant wind-up music box turns in the middle of town with a ballerina on its lid, a little touring car with a violin case on its roof drives the ring road, and a concert-hall hush plays underneath.

## Compiled bell ringers

| Bell ringer | Stops |
|---|---|
| [`bell/1-6/`](bell/1-6/) | Slide 3 The Instrument Workshop · Slide 4 The Pitch Lab · Slide 5 Three Doors · Slide 6 The Time Museum |
| [`bell/3-5/`](bell/3-5/) | Slide 3 The Instrument Workshop · Slide 4 The Pitch Lab · Slide 5 Three Doors |
| [`bell/2-9/`](bell/2-9/) (a **Practice Test**; short link <https://johnshawler.com/strings/2-9>) | Slides 3–6 as above · Slide 7 Cremona Workshops · Slide 8 The String Section · Slide 9 Biggest Team |

Slides 1 (title) and 2 (agenda) have no game; see `bell/deck.json`.

## Making the next one

When the class has covered, say, slides 7–9:

1. Check that `games/slide-07.js` to `games/slide-09.js` exist. If not, write them first: storyboard with `bell/board.html?slides=7-9`, then get an OK.
2. From the repository root, run:

   ```bash
   python3 tools/make_bell.py 7-9
   ```

3. Test the result (serve the repo with `python3 -m http.server` and open `bell/7-9/`), then commit and push to `main`.

## Practice tests and short links

- To call a page a practice test instead of a bell ringer, compile it with `--as`:
  `python3 tools/make_bell.py 2-9 --as "Practice Test"`. The choice is saved in `bell/deck.json` under `kinds`, so
  recompiling that set keeps it.
- `johnshawler.com/strings/<slides>` forwards to `bell/<slides>/` through the `string-instruments` Cloudflare Worker
  in `tools/worker/` (route `johnshawler.com/strings/*`). Deploy or update it from that folder with
  `npx wrangler deploy`. Every compiled page works at the short link once the Worker is deployed.

## Files

| Path | What it is |
|---|---|
| `lib/stage.js`, `lib/sound.js` | Rendering and sound kits, unchanged from the 1950s set |
| `bell/world.js` | The shared diorama: the tile, ring road, car, music box, signs and light |
| `bell/player.html` | The page: title screen, question tray, grading, sound, score card, saved progress |
| `bell/deck.json` | The deck name, game title, music-box label, hand-in line and the slides with no game |
| `bell/board.html` | Storyboard renderer: one still per stop (`?slides=3-6`) |
| `games/slide-NN.js` | One game per slide |
| `tools/make_bell.py` | Compiles `bell/<slides>/index.html` from the games |

Each question and its answer buttons sit together in the upper-left corner of the picture (under the picture on phones). The full work brief, with that rule, is in [`bellringer.md`](bellringer.md).

All questions are multiple choice or pick-several. Results stay in each student's browser; nothing is sent to a server.
