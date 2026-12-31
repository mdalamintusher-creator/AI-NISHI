# নিশি
প্রকৃতি যখন প্রতিশোধ নেয়

[Play](https://mdalamintusher-creator.github.io/AI-NISHI/) · [Viewer](https://mdalamintusher-creator.github.io/AI-NISHI/?viewer=1)

All ten chapters are unlocked. Use ↑/W and ↓/S to walk along your heading. ←/A and →/D rotate you and the camera in Turn (Rotate), the default. Settings also offers Strafe, follow damping and pointer sensitivity. Movement is manual even in the opening chase. Use Shift to sprint, Space/C to evade, J to jump, Ctrl to duck and E five times at the exit. Follow the orange markers. Clear three groups in each of four sectors and enter the boss zone to start its three phases.

Click or tap to attack, or use F/Enter for assisted fire. R reloads, 1/2 or wheel changes weapon, Q/G throws a flare, X uses the special, H heals and E opens nearby supply cases. P/Esc pauses. A combat checkpoint replaces the previous one. Portraits and progress stay in this browser and origin. Offline and hosted saves can differ.

## Build
Node 22+ with npm. The checked-in index is playable without a build. Run locally with `npm start` and open http://127.0.0.1:4173/AI-NISHI/. For a fresh development environment use `sh scripts/setup-tools.sh` or `powershell -File scripts/setup-tools.ps1`. Then `npm run build` generates index.html and a self-contained offline.html. The production code is assembled from source/game.html and numbered patches plus modules. Edit sources then rebuild. The six original art scripts must stay beside the hosted index.

Run `npm run verify` for build, TS, syntax checks, local storage, GLB import, gallery and accelerated progression tests. The progression suite skips drawing while simulating campaign logic. Run `node scripts/qa-run.mjs --full` for WebGL and file URL screenshots. Use node qa/polish.mjs for portraits, node qa/traffic.mjs for the vehicle and node qa/mobile.mjs for phone layout. Movement tests use native Playwright arrows and dispatch keyboard events at fixed simulation intervals after real-time idle. Set CHROME to override the Playwright executable. Run `node scripts/fetch-assets.mjs` to regenerate the catalog. See ASSET_DROPIN_GUIDE.md. Convert original WAVs with `sh scripts/process-audio.sh`. Rain and ambience sources must exceed two seconds.

Publish to the configured GitHub Pages root with `npm run verify && git add . && git commit -m "Build Nishi" && git push origin main` after reviewing the files. Do not commit personal photos. No service credentials are needed by the game.

## Scope
This is a third-person action game with a chase prologue. Detailed scenic backplates, interactive 3D props, jointed procedural characters and image-based materials share the scene. Reflections and skin scattering are approximations. Canvas fallback reduces visual detail. Environments are not freely traversable scans. Assets in the optional model manifest replace viewer entries. Combat uses the internal rigs. Compatible clip names and morph keys are supported, arbitrary skeleton retargeting is not guaranteed. The game's menus use Bengali and English. Model sheets and street signs keep their original script.

## 0.17 graphics

Open Settings or Pause and choose Graphics. Auto lowers render resolution on small coarse-pointer screens. High increases pixel density. Lite reduces resolution, disables rain ripples on the road and limits the number of impact droplets. The separate resolution slider multiplies the preset. The selection stays with this browser.

Run `node qa/polish.mjs qa/screenshots/graphics-17` to capture all portrait angles and gameplay. Use `node qa/mobile.mjs` for touch layout and the Lite preset. Run `node qa/traffic.mjs` for the moving vehicle. Existing chapter rules and inputs are unchanged.

## 0.18 · Surface maps and lighting

Keep surfaces18.js beside index.html in addition to the original scripts. The offline build embeds the maps directly. Normal builds do not require external downloads for the art. To regenerate surfaces18.js, use the 1K JPG files in assets/scans18.json with the original filenames, ImageMagick and `node scripts/textures18.mjs /path/to/maps`.

The WebGL QA checks all seven texture sets in the hosted and single-file builds. Capture this release with `node qa/polish.mjs qa/screenshots/graphics-18` and `node qa/traffic.mjs qa/screenshots/graphics-18`. The first script checks the viewer and the second checks a chapter 2 encounter with the moving car.
