#!/usr/bin/env bash
# Makes the site's images from the originals in archive/images/.
# Needs cwebp: brew install webp
# Usage: scripts/images.sh
set -euo pipefail
cd "$(dirname "$0")/.."

# img <original> <output> <width> [<crop x> <y> <width> <height>]
img() {
  local from="archive/images/$1" to="public/images/$2.webp" width=$3
  local crop=()
  if [ $# -eq 7 ]; then crop=(-crop "$4" "$5" "$6" "$7"); fi
  mkdir -p "$(dirname "$to")"
  cwebp -quiet -q 82 ${crop[@]+"${crop[@]}"} -resize "$width" 0 "$from" -o "$to"
}

img policy-preview.png covers/policy        1200
img cohort-preview.png covers/cohort        1200 224 0 1296 748
img ds-overview.png    covers/design-system 1200 4250 726 1910 917
img community.png      covers/community      988 541 314 494 267

# The whole strategy board is too wide to read on a page, so only the component plan is shown.
img ds-strategy.png design-system/strategy 1400 0 2000 1750 1230

img pacing.png        policy/pacing      1216  464  424 1216 616
img flags-outcome.png policy/warnings-1  1022  676  352 1022 549
img flags-outcome.png policy/warnings-2   796  880 1224  796 157
img flags-outcome.png policy/warnings-3   748 1097 1455  748 302
img warnings.png      policy/icon-before  898 1007  734  898 256
