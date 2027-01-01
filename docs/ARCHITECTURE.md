# How it works

Everything is in `index.html`, in this order: styles and markup, shaders in `<script type="x-shader">` tags, then one plain script. Names are short because the file started as a single artifact; comments say what each part is for.

## State

| Name | What it is |
|---|---|
| `DEF` | Every slider: `[label, min, max, step, default]`. Step `1` means a whole number that is not eased. |
| `P` | The person's settings. `S` is the same, eased over time. |
| `P_` | The copy a frame runs on, after Autopilot (`livePilot`), the "what can change by itself" switches (`holdAuto`) and games (`gameLook`). `frame()` swaps it in as `P`. |
| `PICKS` | Settings chosen from a list of names: worlds, blend, palette, 3D space, orders, kinds and materials. |
| `AUD` | Settings kept when a look is picked: sound, touch tools, Autopilot, switches. |
| `LOOKS` | Presets. `g` groups them on the Looks page, `v` marks the version that added them. |
| `T`, `Z`, `rot`, `phase` | Time, distance travelled, rotation, colour cycle. |
| `spaceK` | 0 in flat worlds, 1 in 3D. `off` shifts the centre clear of the panel. |

Screen space `P` in shaders: centred, in units of the shorter side, y up. `touch` uses the same space.

## One frame

1. `listen`: microphone, song, computer sound, or a made-up beat. Gives `lev` (bass, mids, highs, hits, volume), `spec[16]`, `hits`. `mod(key)` is how hard one reaction is being pushed.
2. Gestures (`TG`): speed, circling, hold, firmness, glide after letting go. `tn` is the number of fingers in effect. Then tools, flocks, dots, games.
3. `push`: a springy skin that bends flat worlds. Creatures leave wakes in it.
4. 3D only: `bakeStep`, `nebCam`, `stir` (a 32³ box of moving air), `neb` (the march; writes all gas, and only the gas in front of a cut depth).
5. `world`: the world or two worlds blended, portals, 3D composite, then video feedback from the previous frame (the dream loop).
6. `flockDraw`: meshes into an anti-aliased buffer, then laid into the picture before the next frame melts it.
7. `dotDraw`: point clouds into their own target; replaces the picture for everything after.
8. `finish`: time slices, brush strokes, growth, liquid metal in any order (`P.fin`), then the early-digital effect. `feed` hands the result back to the melt.
9. `show`: the `screen` program: mirrors, scatter, map lines, tape and touch toys in any order (`P.ord`), glow. A heavier variant with `#define TOYS` is used only while toys are active.

## 3D spaces (`P.vol`)

0 to 8 are computed live: Nebula, Aurora, Jellyfish, Storm, Ink, Fire, Cathedral, Galaxies, Silk.

9 to 14 are **still clouds**: Star nursery, Pillars, Gauze, Caverns, Folded ink, Foam. `bake` sculpts a seamless repeating block (96 to 208 cubed by quality) a few slices a frame. Pass one is density and hue; pass two walks toward a far sun and three inner stars and stores how much light arrives. The march then only looks things up, adds fine noise, and sharpens over time by reprojecting the last frame at its own depth. `stillCam` steers by velocity, so switching between moves never jumps. The `neb` program renders both kinds, so every 3D touch tool works in all of them.

## Flocks, dots, objects

- **Flocks**: `MESH` builds triangle models in code. Boids in view space; flapping is done in the vertex shader (`flkv`). Dragons are one skinned tube bent along the path they flew (`uSp`, `uSu`) plus a head mesh.
- **Dots**: no buffers. `dotv` works out each point from its number for two shapes at once, so scenes can morph. Kind 0 lifts the current picture off the page by brightness.
- **Objects**: solid glossy shapes in the fog are distance fields inside `neb`, up to 8, and can be cut in half.

## Phone and TV

`pair()` runs two routes at once and merges them into one link:
- **Direct**: WebRTC through PeerJS. Lowest delay, and the only route that carries the camera sketch.
- **Relay**: `netLink`, a tiny MQTT client over secure WebSockets to several public message servers. Everything is encrypted with a key derived from the six-character code; the address is derived from it too. At most 14 messages a second, only what changed.
- `server.js` adds a third, local relay when the page is served from it (bodies up to 8192 bytes; a full look is about 2 KB).

The phone sends its whole state as presence; the TV runs everything itself. `?route=direct` or `?route=relay` forces one route for testing and turns off the same-browser shortcut. The TV shows which routes are up under the code.

## Adding things

**A slider**: add to `DEF` with a default that changes nothing; put its key in a `data-rows` list; use `S.key`. If it should survive picking a look, add it to `AUD`.

**A pick**: as `cmv` or `dKind` do it: `fill`, the range list in `clean`, `names`, the key list in `markLooks`, `PICKS`, the list in `livePilot`, `packLook`, and a `data-pick` element. Also decide which group in `GRP` it belongs to, so the freeze switches hold it.

**A look**: `L(name, worldA, worldB, blend, palette, {...})` with the current version as `v`, and a group `g`. New group: add a row in the Looks page code.

**A shader pass**: a new `x-shader` script, its id in the list in `build()`. Ids must not match any HTML id or slider key.

**A routine**: append to `ROUTINES`. Steps are `ST(title, look, overrides, length, hand)`.

## Traps already hit

- `gl_` is a reserved prefix. Sliders make elements with their key as id, so a shader called `grow` clashed with the slider `grow`.
- An unset `sampler3D` shares unit 0 with a `sampler2D` and the draw fails. Always bind one.
- Mip levels of the main picture are only built on some frames. Read level 0 unless you build them.
- Calling `nebula()` from three places tripled compile time. It now has one call site inside a loop.
- Touch effects must finish where they were: each has a spare "old" slot (`SO`, `vo`, `BO`, `auraO`) that eases out while the new one starts.
- Feedback gain above 1 at any scale locks into stuck cells. Keep the calming terms in the dream loop.
- `plain` view switches nearly everything off, and games hide flocks and dots.

## Test hooks

`window.melt` exposes state and controls for tests: `set`, `fill`, `LOOKS`, `tick(n)`, `q(quality)`, `tab(id)`, `set_(key, value)`, `bk(size)` for still clouds, `dt()` for dots, `flock()`, `ap()` and more. Tests stop `requestAnimationFrame` and step frames by hand.
