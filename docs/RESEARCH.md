# Research notes

Gathered 1 January 2027. Links were checked then. Early searches on general psychedelic techniques are not fully recorded: the techniques are below, the source pages are not.

## The *Iron Lung* video

Directed and produced by SPOD (Brent Griffin). The video itself could not be played during research, so this is from written accounts, not frame study.

- It combines AI animation with his fondness for effects "from the dawn of digital video". [New Noise](https://newnoisemagazine.com/news-king-gizzard-and-the-lizard-wizard-drop-iron-lung-single/), [NME](https://www.nme.com/news/music/king-gizzard-and-the-lizard-wizard-share-sprawling-new-single-iron-lung-3322566)
- About two months of trial and error with diffusion programs as they came out, planned frame by frame against the music. He found the hard part was not looking like generic AI art. Imagery: one long run of strange pictures turning into each other. [KGLW.net](https://kglw.net/song/iron-lung/about?artist_id=1)
- Video: https://www.youtube.com/watch?v=Njk2YAgNMnE

How each idea maps to the app. The mapping is an interpretation, not his confirmed list:

| Idea | How it likely works | Here |
|---|---|---|
| Endless zoom that keeps inventing | Warp the last frame (zoom, turn), then let the model redraw it with some strength | `dream` loop, `Descent`, `Cuttlefish` |
| One picture becoming another | Change the prompt while feeding frames back | blend 6, "Grows from the picture"; `become` |
| 1980s video machines: coarse pixels, false colour, stencils, stretch, mirrors | Fairlight CVI and similar | `fx_dve` kinds 0 and 1 |
| Pictures on cubes, walls of screens, bent sheets | Digital effects units of that era | `fx_dve` kinds 2, 3, 4 |
| Trails and tunnels | Camera pointed at its own screen | `echo`, `feed` |

Background: [Deforum animation settings](https://github.com/deforum-art/deforum-for-automatic1111-webui/wiki/Animation-Settings), [Deforum guide](https://rentry.co/AnimAnon-Deforum), [Fairlight CVI](https://www.ian-andrews.org/video/VSV/CVI.html), [CVI history](https://cdm.link/2008/04/28/video-as-instrument-the-fairlight-cmis-visualist-sibling-the-fairlight-cvi/). That SPOD used Deforum or a CVI is not established.

## Techniques in use

Video feedback steered along its own contours; domain warping; log-polar tunnels; Apollonian fractals; hyperbolic tilings; phyllotaxis; datamosh by moving blocks with stale motion; reaction-diffusion growth; anisotropic brush strokes (Kuwahara style); slit-scan time slices; volumetric marching with baked light; semi-Lagrangian air; boids; signed distance fields; procedural point clouds; strange attractors.

Still clouds follow how Blender nebula cubes are made: layered, warped noise shaped by thresholds, lit by stars inside, seen by moving the camera through a fixed volume. Point clouds borrow the look of laser scans.

## Going beyond the browser

**First choice: TouchDesigner with live diffusion.** Closest to how the video was made. Our shaders supply motion and structure; a diffusion model repaints each frame.
- [TouchDiffusion](https://github.com/olegchomp/TouchDiffusion) lists sd-turbo at 512×512: 55 to 60 fps on an RTX 4090, 47 on a 4080, 30 to 32 on a 3090, 24 on a laptop 4070, 16 on a 3060 12 GB.
- [StreamDiffusion paper](https://arxiv.org/abs/2312.12491) reports up to 91 fps image-to-image on a 4090. A [2026 study](https://arxiv.org/html/2606.05981) reports 27 to 30 fps on a 3090 Ti, 55 on a 4090 and 74 on a 5090, with half a second or more of delay.
- [TouchDesigner licences](https://derivative.ca/UserGuide/Licensing): non-commercial is free and capped at 1280×1280; commercial listed at $600.
- Plan: output 512 square, upscale, and run our finishing chain on top. GLSL should port with modest changes. Keep the phone remote by having TouchDesigner join the same pairing link or a local WebSocket.

**Unreal Engine.** Best for vast, realistic, lit scenes with our look layered on top as post effects. Free for hobbyists and for companies under $1 million a year, by [Epic's 2024 terms](https://www.unrealengine.com/en-US/blog/we-are-updating-unreal-engine-twinmotion-and-realitycapture-pricing-in-late-april); version 5.9 brought a new agreement, so check it. Nearly a rebuild.

**This page on a strong computer.** Free and works now. Picture quality: Ultra. A 4K mode would need the size cap in `resize()` raised and bigger bakes. Moving the heavy passes to WebGPU compute would help the clouds most.

## Pairing services

Public MQTT servers used by the relay, all meant for testing and without guarantees: [EMQX](https://www.emqx.com/en/mqtt/public-mqtt5-broker), [HiveMQ](https://www.hivemq.com/mqtt/public-mqtt-broker/), [Mosquitto](https://test.mosquitto.org/), [shiftr.io](https://shiftr.io/try). Anyone can read their traffic, which is why messages are encrypted. If usage ever grows, run a private one.
