# 18 Video Effects

Igu Shub's 18 short-form video effects, made with Claude. They're built as live, scrubbable 9:16 compositions in a single HTML file, with no build step and no assets.

Open `index.html` in a browser. Click any effect to view it full size, play or pause it, scrub the timeline, step frame by frame (←/→), or change the speed.

| # | Effect | What it does |
|---|--------|--------------|
| 01 | Orbit | Labels orbit the subject on a tilted 3D ring and pass behind the head |
| 02 | Chat Takeover | Chat bubbles stack up until they swallow the shot |
| 03 | Frame Escape | The subject rises out of a framed photo, past its edge |
| 04 | Snap Zoom | Beat-synced punch-ins with blur, flash, shake and word pops |
| 05 | Checklist Pop | Checklist card with bouncy check-offs and strike-throughs |
| 06 | Headline Storm | Newspaper headlines slam in from all sides and shake the frame |
| 07 | Zoom Portal | A glowing portal opens and the camera dives through it |
| 08 | Growth Curve | Self-drawing chart with a counter that tracks the line |
| 09 | B-roll Overlay | PiP B-roll cards slide in and one expands to full frame |
| 10 | Paper Cutout | 8 fps stop-motion collage with a sticker-outlined subject |
| 11 | Magazine Cover | Flash-freeze into a cover with the masthead behind the head |
| 12 | Liquid Glass | Refractive glass shapes bend the footage behind them |
| 13 | Zoom Through Cut | Type filled with the next shot; the camera flies through the letters |
| 14 | Green Screen | Real per-pixel chroma key with spill suppression and a raw/keyed wipe |
| 15 | Frame Break | The shot cracks and shatters toward camera, revealing the next scene |
| 16 | Digital Zoom | Pixelating "enhance" zoom with a camera HUD |
| 17 | Phone Mockup | The clip plays in a 3D phone feed, then pops out to full frame |
| 18 | Checklist Tally | Running score ring, hand-drawn tally marks and a completion stamp |

## Using your own clip

Click **Use your own clip** to swap the procedural footage for any local video. The video never leaves your browser.

Limits:
- **Green Screen** keys your clip for real, if it was shot on green.
- **Orbit, Frame Escape, Paper Cutout and Magazine Cover** rely on a cut-out subject layer. Person segmentation isn't included, so with your own clip these effects fall back to the full frame.
- The viewer has no video export. To export with your clip, use the HyperFrames render below.

## Ready-made videos

`videos/` has all 18 effects as MP4 files: 1080×1920 (9:16), 30 fps, one seamless loop each. Import them into any free editor, such as CapCut, InShot or VN.

## Render with HyperFrames

`studio/` is a [HyperFrames](https://github.com/heygen-com/hyperframes) project that renders the effects to MP4 frame by frame, deterministically, with no screen recording. It's generated from `index.html`, so the browser viewer stays the only place an effect is written.

You need Node.js 22.19+ and FFmpeg. Then:

```bash
npm install
npm run render                                              # all 18 back to back, 110 s
npm run render -- -c compositions/04-snap-zoom.html         # one effect
npm run preview                                             # live preview in the browser
```

### With your own clip

```bash
npm run clip -- path/to/your-video.mp4
npm run render
```

The clip replaces the drawn footage in every render until you run `npm run clip -- --remove`. Its first 8 seconds are used (the longest effect), cropped to fill 9:16, from the start in each effect, and looped if it's shorter. The same limits apply as in the viewer: Green Screen keys the clip for real if it was shot on green, and Orbit, Frame Escape, Paper Cutout and Magazine Cover use the full frame because there's no cut-out subject. The clip's sound isn't used.

The frames are extracted to `studio/clip/`, which isn't committed.

Videos go to `studio/renders/` at 1080×1920, 30 fps. After you change an effect in `index.html`, the next `render`, `preview` or `lint` rebuilds `studio/` from it automatically.

What's in `studio/`:
- `build.mjs` copies the effect code and styles out of `index.html` and writes one composition per effect to `compositions/`, plus `index.html`, which plays them in order.
- `vendor/gsap.min.js` is a local copy, so rendering doesn't need a CDN.

`hyperframes/` is the HyperFrames source as a git submodule, for reference only. The build doesn't use it: `npm install` gets the CLI from npm. To fetch it, run `git submodule update --init`.

The HyperFrames CLI sends usage telemetry by default. To turn it off, set `HYPERFRAMES_NO_TELEMETRY=1`.
