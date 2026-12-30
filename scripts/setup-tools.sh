#!/bin/sh
set -eu
node --version && npm --version || { echo 'Install Node.js 22 or newer with npm';exit 1; }
command -v ffmpeg || echo 'Optional audio conversion requires ffmpeg'
npm ci
npx playwright install chromium
