#!/bin/bash
# make.sh <video>  full render (resumes), assembly and checks. Takes 15-20 min: run in the background.
set -e; cd "$(dirname "$0")/$1"; export NODE_PATH=$(npm root -g); PY=../tts/venv/bin/python; O=$1.mp4
[ "$2" = resume ] || rm -rf full
../node_modules/.bin/esbuild main.js --bundle --minify --outfile=bundle.js --log-level=error
node render.js full all 1
MR=$(node -p "Math.min(7800,Math.floor(700000/require('./timing.json').dur))") # keeps long videos under the 100 MB upload limit
ffmpeg -v error -y -framerate 30 -i full/%05d.jpg -i mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -c:v libx264 -preset medium -crf 18 -maxrate ${MR}k -bufsize $((MR*2))k -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O
$PY qa.py $O & $PY asr.py $O & ffmpeg -hide_banner -i $O -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2 &
ffmpeg -v error -y -i $O -vf "fps=28/$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O),scale=360:-2,tile=14x2" -frames:v 1 final.png & wait
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O); Z=$(stat -c %s $O); echo "duration $D size $Z"
awk "BEGIN{exit !($D>=60 && $Z<95000000)}" && echo "LENGTH AND SIZE OK" || { echo "FAIL: must be at least 60 s and under 95 MB"; exit 1; }
