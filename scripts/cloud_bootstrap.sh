#!/usr/bin/env bash
# Bootstrap a Linux cloud sandbox (Antigravity Remote Agent / CI) for VideoGen Studio.
set -euo pipefail

echo "==> Creating workspace directories..."
mkdir -p public scratch output

echo "==> Checking system dependencies (ffmpeg, python3, curl)..."
if command -v apt-get >/dev/null 2>&1; then
  SUDO=""
  if [ "$(id -u)" -ne 0 ] && command -v sudo >/dev/null 2>&1; then
    SUDO="sudo"
  fi
  if ! command -v ffmpeg >/dev/null 2>&1 || ! command -v python3 >/dev/null 2>&1; then
    $SUDO apt-get update -qq
    $SUDO apt-get install -y ffmpeg python3 python3-pip curl
  fi
fi

echo "==> Installing Python media tools (yt-dlp, edge-tts)..."
python3 -m pip install --upgrade --quiet yt-dlp edge-tts

echo "==> Installing Node dependencies..."
if [ ! -d node_modules ]; then
  npm ci
fi

echo "==> Verifying Remotion Chrome/headless browser..."
npx remotion browser ensure || true

echo "==> Cloud sandbox ready."
node --version
ffmpeg -version | head -n 1
yt-dlp --version
