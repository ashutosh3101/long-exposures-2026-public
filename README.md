# 2026, in long exposures

**See it live: [posters.byashutosh.com](https://posters.byashutosh.com)**

A year of travel photos, turned into six posters and hung on a gallery wall you can walk along in your browser.

Each poster has three panels, and most panels are a single day. Every photo taken that day is averaged into one image, so hundreds of moments become one soft blur of colour. Click a poster and the blur comes apart into the photos it was made from, leaving one sharp photo behind in each panel.

[![Walkthrough: the posters slide onto the wall, San Francisco unstacks into its photos and stacks back up, then New York unstacks](docs/walkthrough.webp)](docs/walkthrough.mp4)

*A 35-second walkthrough, without sound. Click it for the sharper video. The small flying photos are softened here for privacy.*

**This repo is the code, without my photos.** The posters here are made from simple drawn landscapes, so everything still works. The video and the live site show the real ones.

## On the wall

- **Scroll** sideways, or use the arrow keys, to move along the wall.
- **Hover** over a poster and it swings on its wires.
- **Click** to unstack a poster into its photos, and click again to stack it back up.
- **Download** any poster as a print-ready A3 file from the button in its corner.

## What's in here

The whole thing is one HTML page and its images.

- `index.html`: the wall, including all of its animation
- `img/`: for each poster, the blurred panels, the sharp pictures, and the thumbnails used when it unstacks (all drawn stand-ins)
- `dl/`: the A3 posters (also stand-ins)
- `docs/`: the walkthrough video
- `worker.js`, `robots.txt`: keep AI crawlers away from the hosted site
- `wrangler.jsonc`, `.assetsignore`: hosting settings for Cloudflare

## Using this project

The real posters are free to download from [the live site](https://posters.byashutosh.com) and print for yourself.

There's no license on this project. Please [ask me first](https://github.com/ashutosh3101/long-exposures-2026-public/issues) before using the posters, photos or code for anything commercial.
