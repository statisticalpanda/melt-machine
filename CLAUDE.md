# Melt machine: start here

A psychedelic, sound-reactive, touch-driven visualizer in one file: `index.html`. WebGL 2, no build step, no dependencies in the app. Live at https://statisticalpanda.github.io/melt-machine/ (GitHub Pages serves `main`).

Read next, as needed:
- `docs/ARCHITECTURE.md`: how the file is laid out, the render passes, how to add things, traps.
- `docs/HISTORY.md`: what was asked for, what was tried, what was rejected and why, and the open ideas.
- `docs/RESEARCH.md`: how the inspiration video was made, techniques, and options beyond the browser.

## What the owner wants

- Inspired by King Gizzard's *Iron Lung* video: trippy, always flowing, feeding back into itself. Original work, not a copy of any frame.
- Visually spectacular first. Real depth in the 3D spaces. Touch should feel physical: speed, pull, circling, holding and letting go all matter.
- User friendliness is key. Few, clear controls; nothing that has to be explained twice. Works in portrait and landscape, by phone, mouse and TV.
- Sound reactions must be felt, not just present.
- The TV needs no login. The phone is the remote.
- Free rein on ideas: brainstorm, then build, without asking permission for each one.
- Keep old versions openable from the Versions menu.
- Do not bring back: the haiku feature, hard borders around lens effects, effects that jump when a new touch starts.
- Replies: short, plain, honest about what was and wasn't tested.

## Working on it

    node server.js              # serves the page with a local phone-to-TV relay, http://localhost:8080
    npm install                 # only for tests: playwright and ws
    npx playwright install chromium
    node tests/check.js         # syntax and duplicate ids, instant
    node tests/all-looks.js     # every look, effect order and shuffle
    GPU=1 node tests/timing.js index.html "Clean tunnel" "Star nursery"

`tests/README.md` lists the rest. Set `GPU=1` for timings: all speed numbers so far came from a software renderer, so real devices are unmeasured.

## Publishing

1. Edit `index.html` in place and test.
2. `python3 release.py "Short name"`: archives the published page to `v/<n>/`, bumps the version and the Versions menu. It keeps the 12 newest.
3. Commit everything, including `v/`, and push. Pages updates in about a minute.

There is also a copy as a public Claude artifact, "Melt machine" (slug `df5e9f3f-9134-41b0-b22a-ab8abe6fd716`). The owner asked for both to stay in step. If you have artifact tools, publish `index.html` there too; if not, say so. Inside Claude, pairing uses Claude's own room; camera data is never sent that way because the artifact is public.

## Rules that are easy to break

- Saved looks, links and generated routines must keep working. New settings need a default that changes nothing, and lists such as `LOOKS`-based generators skip looks with `v >= 28` so old routine seeds stay the same. Append to lists; never reorder.
- A new setting or pick has to be added in several lists. See "Adding things" in the architecture notes.
- `frame()` runs on a copy of the settings (`P_`). Never write to `P` from the frame loop.
- Ids are global across HTML, sliders and shader scripts. `check.js` catches clashes.
- Nothing may block the first frame for long. Each world is compiled into the `world` program once; keep it that way.
