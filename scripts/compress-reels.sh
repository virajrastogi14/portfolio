#!/bin/bash
# Compress and mute reel videos for web use.
#
# Prerequisites: ffmpeg must be installed (brew install ffmpeg on macOS).
#
# Usage (single file):
#   ./scripts/compress-reels.sh raw-reels/input.mp4 public/reels/reel-1.mp4
#
# Usage (batch — compress all files in raw-reels/):
#   for f in raw-reels/*.mp4; do
#     name=$(basename "$f")
#     ./scripts/compress-reels.sh "$f" "public/reels/$name"
#   done
#
# Output targets: H.264 MP4, max 720p height, CRF 28 (aim for <2MB per 15-30s clip),
# audio stripped entirely (videos are muted on the site), faststart for web playback.

set -euo pipefail

if [ "$#" -ne 2 ]; then
  echo "Usage: $0 <input.mp4> <output.mp4>"
  exit 1
fi

INPUT="$1"
OUTPUT="$2"

mkdir -p "$(dirname "$OUTPUT")"

ffmpeg -i "$INPUT" \
  -vf "scale=-2:720" \
  -c:v libx264 \
  -crf 28 \
  -preset slow \
  -an \
  -movflags +faststart \
  "$OUTPUT"

echo "Done: $OUTPUT"
