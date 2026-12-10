#!/usr/bin/env bash
set -euo pipefail
export SERVER_PORT="${PORT:-80}"

python -m uvicorn app:app --app-dir /app/inference --host 127.0.0.1 --port 8000 &
inference_pid=$!

/opt/java/openjdk/bin/java -XX:TieredStopAtLevel=1 -XX:ActiveProcessorCount=2 -Xmx384m -jar /app/app.jar --spring.profiles.active=vercel &
backend_pid=$!

trap 'kill "$backend_pid" "$inference_pid" 2>/dev/null || true' EXIT
trap 'exit 143' TERM
trap 'exit 130' INT
wait -n "$backend_pid" "$inference_pid"
