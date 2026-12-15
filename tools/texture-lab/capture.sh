#!/bin/bash
# Régénère les captures de docs/art/alternatives-sprites/ (Chrome headless). Racine du dépôt requise.
# Usage : tools/texture-lab/capture.sh   (lance son propre serveur statique sur LAB_PORT, défaut 5199, puis l'arrête)
set -e
PORT=${LAB_PORT:-5199}; CHROME=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
OUT=docs/art/alternatives-sprites; NAMES=(v0-actuel v1-x2-net v2-x3-ombre v3-x4-peint v4-x2-relief v5-x3-hd2d)
python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 & SRV=$!; trap 'kill $SRV 2>/dev/null || true' EXIT; sleep 1
shot() { "$CHROME" --headless=new --hide-scrollbars --disable-gpu --screenshot="$1" --window-size="$3" --virtual-time-budget=${4:-8000} "http://127.0.0.1:$PORT/tools/texture-lab/$2" >/dev/null 2>&1; }
for v in 0 1 2 3 4 5; do
  shot "$OUT/${NAMES[$v]}.png" "index.html?variant=$v" 960,720
  shot "$OUT/close-v$v.png" "index.html?variant=$v&view=close" 1344,1008
done
shot "$OUT/apercu.png" "overview.html" 1536,1000 90000
