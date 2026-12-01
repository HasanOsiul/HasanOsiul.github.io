# উঠোনের মাঝখানে — 2D cartoon

Every character, set and prop is drawn in code (Canvas 2D) and animated with keyframed acting
(walk cycles tied to distance, blinks, breathing, lip movement following the subtitle words,
patting rhythm, toddler wobble, laughter shake). Flat 2D style: one plane (no parallax or blur), flat colours, and characters inked with a bold outline (silhouette pass in `chars.js`). Earlier 2.5D version: `../cartoon`. Former layers: foreground
(posts, leaves, clothesline), mid layer (house, people), and background trees/sky.

- `src/` — engine (`core.js`), character rigs (`chars.js`), sets & lighting (`sets.js`),
  word-by-word subtitles (`subs.js`), the shot list (`story.js`), renderer (`main.js`).
- Preview in a browser: open `src/index.html?preview` (optionally `&t=120` to start at 2:00).
- Render: `node render.mjs out.mp4 <startFrame> <endFrame>` (30 fps, 1920×1080).
- Sound bed: `python3 sfx.py timeline.json out.wav` (ambience + Foley, no voices).
- `output/subtitles.srt` and `output/voiceover_cue_sheet.txt` give exact line timings for recording.
- Subtitle timing rule (`cueDuration` in `core.js`): 0.75 s + 0.4 s per word (+0.28 s per pause mark), minimum 2.2 s.
