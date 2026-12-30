# নিশি
প্রকৃতি যখন প্রতিশোধ নেয়

[Play](https://mdalamintusher-creator.github.io/AI-NISHI/) · [Viewer](https://mdalamintusher-creator.github.io/AI-NISHI/?viewer=1)

All ten chapters are unlocked. Chapter one starts with an automatic run. Use arrow keys or WASD to avoid obstacles. Press Space five times at the gate. Every arena has four stops of three waves, then a three-phase boss. Aim with pointer or touch, or press Space to target the nearest enemy. Press R to reload, X to swap between the hero weapon and chapter equipment, Q for a special, D to evade, H for a kit and F to disperse fog. Shoot the N + supply case to collect the chapter record. P pauses, C opens chapters. The most recent combat checkpoint replaces the previous one. Selfie crops and progress stay in this browser and origin. Offline and hosted saves can differ.

## Build
Node 22+ with npm. The checked-in index is playable without a build. Run locally with `npm start` and open http://127.0.0.1:4173/AI-NISHI/. For a fresh development environment use `sh scripts/setup-tools.sh` or `powershell -File scripts/setup-tools.ps1`. Then `npm run build` generates index.html and a self-contained offline.html. The production code is assembled from source/game.html and numbered patches plus modules. Edit sources then rebuild. The six original art scripts must stay beside the hosted index.

Run `npm run verify` for build, TS, syntax checks, local storage, GLB import, gallery and accelerated progression tests. The progression suite skips drawing while simulating campaign logic. Run `node scripts/qa-run.mjs --full` for WebGL and file URL screenshots. Set CHROME to override the Playwright executable. Run `node scripts/fetch-assets.mjs` to regenerate the catalog. See ASSET_DROPIN_GUIDE.md. Convert original WAVs with `sh scripts/process-audio.sh`. Rain and ambience sources must exceed two seconds.

Publish to the configured GitHub Pages root with `npm run verify && git add . && git commit -m "Build Nishi" && git push origin main` after reviewing the files. Do not commit personal photos. No service credentials are needed by the game.

## Scope
This is a rail shooter with a chase prologue. Detailed scenic backplates, interactive 3D props, jointed procedural characters and image-based materials share the scene. Reflections and skin scattering are approximations. Canvas fallback reduces visual detail. Environments are not freely traversable scans. Assets in the optional model manifest replace viewer entries. Combat uses the internal rigs. Compatible clip names and morph keys are supported, arbitrary skeleton retargeting is not guaranteed. The game's menus use Bengali and English. Model sheets and street signs keep their original script.
