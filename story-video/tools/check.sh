#!/usr/bin/env bash
# Render a few frames of a composition (times in seconds) and tile them into out/<comp>_grid.png
# usage: tools/check.sh S02 1.5 9 13 20 ...
set -e
comp=$1; shift
cd "$(dirname "$0")/.."
files=()
for s in "$@"; do
  f=$(python3 -c "print(int(round(float('$s')*30)))")
  npx remotion still src/index.ts "$comp" "out/chk_${comp}_$f.png" --frame "$f" --overwrite --scale=0.5 \
    --browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome >/dev/null 2>out/chk_err.txt || { cat out/chk_err.txt | grep -i -m3 error; exit 1; }
  files+=("out/chk_${comp}_$f.png")
done
n=${#files[@]}
args=(); for f in "${files[@]}"; do args+=(-i "$f"); done
cols=3
filter=""
rows=$(( (n + cols - 1) / cols ))
# pad with black tiles
for ((i=n; i<rows*cols; i++)); do args+=(-f lavfi -i "color=black:s=960x540"); done
total=$((rows*cols))
for ((r=0; r<rows; r++)); do
  ins=""; for ((c=0; c<cols; c++)); do ins+="[$((r*cols+c))]"; done
  filter+="${ins}hstack=$cols[r$r];"
done
vs=""; for ((r=0; r<rows; r++)); do vs+="[r$r]"; done
if [ $rows -gt 1 ]; then filter+="${vs}vstack=$rows"; else filter="${filter%;}"; filter="${filter/\[r0\]/}"; fi
ffmpeg -v error -y "${args[@]}" -filter_complex "$filter" -frames:v 1 "out/${comp}_grid.png"
echo "out/${comp}_grid.png"
