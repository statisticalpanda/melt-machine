# Melt machine

A psychedelic visualizer that keeps re-dreaming its own last frame. It runs in the browser, and a phone can control a TV with no login.

**Open it:** https://statisticalpanda.github.io/melt-machine/

## Use a phone as the remote for a TV

1. On the TV, open `statisticalpanda.github.io/melt-machine/#screen`.
2. Scan the code it shows with your phone, or open the page on your phone, tap **TV** and type the six characters.
3. Your phone is now the remote. Tap **Leave** to stop.

The two devices find each other through the free [PeerJS](https://peerjs.com) service, then talk directly where the network allows it.

## React to music

On the **Beat** page, pick a source:

- **Microphone:** hears whatever is playing nearby.
- **Song file:** reads a track straight from your device.
- **This computer's sound:** reacts to what a tab or the computer is playing. Chrome or Edge on a computer only, because phones don't let web pages hear other apps.

Sound is never recorded.

## Run it on home Wi-Fi instead

With Node 18 or later, run `node server.js` and open the address it prints. This skips PeerJS, but the phone microphone needs the `https` version above.

## Files

- `index.html`: the whole app
- `server.js`: the optional home Wi-Fi server

Fast settings flicker and can affect people with photosensitive epilepsy.

## Versions

Earlier versions stay open at `v/<number>/` and are listed under **Versions** in the app. To publish a new one and keep the current one:

    python3 release.py "Short name" path/to/new/index.html

Then commit and push.
