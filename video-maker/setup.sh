#!/bin/bash
# Installs the voice, speech-check and render tools. Safe to run again.
set -e; cd "$(dirname "$0")"; mkdir -p tts/asr
fc-list | grep -qi "Inter-Black\|Inter:style" || (apt-get update -qq && apt-get install -y -qq fonts-inter)
K=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
A=https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-nemo-ctc-en-conformer-small.tar.bz2
get(){ [ -s "$1" ] || { curl -fsSL --retry 3 -o "$1.part" "$2" && mv "$1.part" "$1"; }; }
get tts/k.onnx $K/kokoro-v1.0.int8.onnx & p1=$!
get tts/voices.bin $K/voices-v1.0.bin & p2=$!
( [ -s tts/asr/model.int8.onnx ] || { curl -fsSL --retry 3 $A | tar xj --strip-components=1 -C tts/asr; } ) & p3=$!
( [ -x tts/venv/bin/python ] || python3 -m venv tts/venv; tts/venv/bin/pip -q install kokoro-onnx==0.7.0 sherpa-onnx==2.0.4 soundfile==0.14.0 numpy==2.5.5 praat-parselmouth ) & p4=$!
( [ -d node_modules/three ] || npm install --silent --no-audit --no-fund ) & p5=$!
for p in $p1 $p2 $p3 $p4 $p5; do wait $p; done; echo "setup ok"
