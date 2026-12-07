#!/bin/bash
# One-time setup per fresh session. Run from the repo root.
set -e
cd "$(dirname "$0")"
[ -d node_modules/three ] || (npm init -y >/dev/null && npm i three@0.170 >/dev/null 2>&1)
pip install --break-system-packages -q kokoro-onnx soundfile playwright 2>&1 | grep -v -i warn || true
mkdir -p "${VOICE_DIR:-/home/claude/voice}" && cd "${VOICE_DIR:-/home/claude/voice}"
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s $f ] || curl -sSL -o $f "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f"; done
ls -la
which google-chrome || echo "WARNING: /usr/bin/google-chrome missing; run: python3 -m playwright install chromium and change executable_path in render.py"
