# যে মানুষটা কখনো আপন হলো না — animated story video

A 16:9 Bangla animated story for YouTube, built with [Remotion](https://remotion.dev) (React → video).
Characters are drawn in SVG code (`src/char`), scenes in `src/scenes`, music and sound effects are
generated offline by `tools/*.py` (piano: Salamander Grand Piano samples, credit "Alexander Holm").

## Rebuild from scratch
```bash
npm install
mkdir -p audio-src && cd audio-src && npm pack @audio-samples/piano-mp3-velocity4 @audio-samples/piano-mp3-velocity8 && for f in *.tgz; do mkdir -p ${f%.tgz} && tar -xzf $f -C ${f%.tgz}; done && cd ..
pip install numpy scipy
python3 tools/build_timeline.py      # script → timings (src/data/timeline.json)
python3 tools/make_audio.py          # music + sound effects → public/audio
npx remotion render src/index.ts Full out/full.mp4 --codec h264 --crf 18
```
`script/` holds the voiceover script, the Gemini prompts and the character reference sheet.
