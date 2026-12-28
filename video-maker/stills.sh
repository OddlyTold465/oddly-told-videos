#!/bin/bash
# stills.sh <video> <out> shot+frac,shot+frac,...   -> <video>/<out>.png contact sheet (7 per row)
cd "$(dirname "$0")/$1"; export NODE_PATH=$(npm root -g)
../node_modules/.bin/esbuild main.js --bundle --minify --outfile=bundle.js --log-level=error && rm -rf "stills_$2" && node render.js "stills_$2" "$3" .4 && ffmpeg -v error -y -i "stills_$2/%05d.jpg" -vf "scale=400:-2,tile=7x3" -frames:v 1 "$2.png"
