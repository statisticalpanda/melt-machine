# Tests

`npm install`, `npx playwright install chromium`, then run any file with `node`. Pictures go to `tests/out`. Options are in `lib.js`: `CHROME`, `GPU=1`, `SHOW=1`, `PAGE`.

Most step frames by hand in a software renderer, so they are slow but repeatable. Run one at a time.

| File | Checks |
|---|---|
| `check.js` | The script parses; no duplicate ids |
| `all-looks.js` | Every look, 24 effect orders, shuffles, no graphics errors |
| `autopilot.js all` | Every routine and generator seeds |
| `startup.js index.html` | Time to the first frame |
| `timing.js index.html "Look" ...` | Time per frame. Use `GPU=1` |
| `pairing.js index.html` | Phone finds TV when the direct link never opens, with a stand-in relay |
| `guide-then-join.js` | Pairing after using the setup guide |
| `tv-gestures.js`, `tv-landscape.js` | Phone driving the TV. Start `node server.js` first |
| `finger-tools.js`, `idle-moves.js all` | Every touch tool, every self-playing move |
| `beat.js`, `play-games.js 1 20 .2` | Beat reactions; a robot plays a game |
| `tilt-objects.js` | Tilt, shake, cutting objects |
| `auto-switches.js aW,aC` | The named switches really hold; `ui` for pictures |
| `landscape.js dream blend` | Pictures of the panel in landscape sizes |
| `look-photos.js "Look,Look" 40 .7` | Pictures of looks after some frames |
| `still-clouds.js "Star nursery" 128 .8 6` | Sculpt and photograph still clouds |
| `still-speed.js`, `dots.js`, `flock-touch.js` | Speed of still clouds; touch on dots and creatures |
| `sheet.py 'out/w_*jpg'` | Paste pictures side by side |
