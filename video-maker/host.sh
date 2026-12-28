#!/bin/bash
# host.sh <video>  replaces the uploads branch with this one file and prints its public link
set -e; cd "$(dirname "$0")/.."; V=$1; W=$(mktemp -d); R=$(git remote get-url origin)
cp "video-maker/$V/$V.mp4" "$W/"; cd "$W"; git init -q -b uploads; git config http.postBuffer 157286400; git add -f "$V.mp4"
git commit -qm "Add $V for upload"; git push -qf "$R" uploads
U=https://raw.githubusercontent.com/OddlyTold465/oddly-told-videos/uploads/$V.mp4
for i in 1 2 3 4 5 6; do sleep 8; curl -fsSL -o got "$U" && cmp -s got "$V.mp4" && { echo "$U"; rm -rf "$W"; exit 0; }; done; echo "link not ready: $U"; exit 1
