#!/bin/bash
# Double-click (or run in Terminal) to host SF Rental Explorer locally.
cd "$(dirname "$0")"
PORT=8765
# If 8765 is taken (e.g. an old copy still running), use the next free port.
while lsof -nP -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; do PORT=$((PORT+1)); done
URL="http://127.0.0.1:$PORT"
echo "Serving at $URL  (Ctrl+C to stop)"
( sleep 1; open "$URL" ) &
exec python3 -m http.server $PORT --bind 127.0.0.1
