$ErrorActionPreference = "Stop"
if (!(Get-Command node -ErrorAction SilentlyContinue)) { throw "Install Node.js 22 or newer with npm" }
node --version
if (!(Get-Command ffmpeg -ErrorAction SilentlyContinue)) { Write-Output "Optional audio conversion requires ffmpeg" }
npm ci
npx playwright install chromium
