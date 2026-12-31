# NISHI release audit
## Local hero review 19

- [ ] Abir
- [ ] Nila
- [ ] Kabir Bhai
- [ ] Ador
- [ ] Aduri
- [ ] Custom female and male
- [x] Native keyboard and campaign regression
- [x] WebGL, mobile and offline regression
- [x] Production build and typecheck

No deployment from this review. Initial git status found no Git metadata in the supplied workspace.

### Reproducing the current review

The active source is under release. Use npm run verify, then node scripts/qa-run.mjs --full, node qa/heroes.mjs review-r, node qa/blends.mjs, node qa/terrain.mjs, node qa/polish.mjs qa/screenshots/review-r, node qa/traffic.mjs qa/screenshots/review-r and node qa/mobile.mjs with CHROME set to the Chromium executable. Chromium 141 ran with software graphics here. Use a fresh suffix to keep these captures. The command-line test inputs cover both Turn and Strafe. The accelerated ten-chapter campaign and the normal WebGL screenshots are separate checks.

The current build combines source/game.html and scripts/19.patch.mjs with anim/locomotion.js, anim/cloth.js, anim/motion.js, render/hero19.js, render/portrait.js, render/photometry.js, render/detail.js, levels/manual.js and ui/viewer.js. Generated outputs are index.html and offline.html. No remote changes were made in this review.

## 0.18 · Wet streets and portrait detail

- Local scanned diffuse, normal and ARM maps now cover asphalt, wood, wet earth, dry ground, loose masonry, plaster and rust. The original maps remain available during texture decoding. Both builds include all 21 maps.
- The ground fades into the matching camera projection at its far edge. Distant debris recedes below the surface. A shoulder light follows player heading. Character sheets start loading before the first encounter. The station has a three-section passenger coach.
- Hero hair has tapered locks. Close-ups use curved cheek UVs, neck contours and additional garment geometry. The game still uses procedural figures and illustrated backgrounds, so profile texture seams and parallax limitations can remain.
- Verified in Chromium 141 with npm run verify, WebGL movement and offline texture checks, mobile settings, portrait and vehicle captures. These are automated tests with accelerated simulation and software WebGL, not physical device benchmarks.

## 0.17 · Graphics

- Character close-ups use higher mesh density, reshaped jaw and hairline, cheek-color sampling, sculpted ears and procedural fibers. Clothing uses distance-filtered weave and uneven wet patches. Weapon props have individual trim.
- The combat floor receives dynamic contact shadows, animated rain rings and distance haze. Street details include hanging lights, wires, Bengali signs and textured rubble. WebGL impact particles remain in world space after landing. The fallback keeps canvas impacts.
- Auto, High and Lite are local display preferences. The gameplay simulation does not depend on the rendering preset. The artwork uses the existing portrait sheets and procedural geometry. No new scanned models or motion-capture files are bundled.

## 0.16 · Manual movement is permanent

- [x] Remove rail motion from the built game. Arrow/WASD drives the chase and every arena. Turn (Rotate) defaults to yaw in place with no translation. Strafe remains a saved option. Release stops displacement immediately and blends posture. Never restore automatic forward movement.
- [x] Connect touch, key and mouse actions, follow damping, sensitivity, bilingual hints, objective distance, stamina, roll and assisted attacks. World space governs contact, cases, encounters and boss entry. Defeating the last group does not walk the player to the next sector.
- [x] Drive gait from resolved displacement, with turn steps, terrain sampling, foot rays, weapon grips, pose blending, facial detail, tapered hair, fixed-step cloth and body contact constraints.
- [x] Add surface noise, road normals and roughness, soft shadow filtering, HDR environment lighting, foliage transmission shading, local light shafts, speed blur and grading. Chapters 2 and 9 include a relief vehicle with contact shading, varied materials, local reflections, rolling wheels, radial blur and airborne grit.
- [x] Capture the viewer, mobile layout, vehicle and manual control checkpoints. Browser tests use real-time idle and repeatable key events with fixed simulation steps. Combat progression is accelerated, not a hardware performance test.

Limits include discrete body colliders, simplified street boundaries and scenic backplates. Contact shadows, foliage scattering, light volumes and blur use browser-friendly approximations. Foot and cloth contacts may still slip in extreme poses. The canvas fallback lacks GPU effects. Authored GLB rigs, high-detail assets and mocap can improve silhouettes and contact timing.

Verification for 0.16

- Chromium 141 passed npm run verify including native arrow input, fixed-step Arrow/WASD equivalence, the 30-slot viewer, local portrait and GLB import, all seven prologue slots and ten campaign chapters with 12 waves and three boss phases each. Idle delta was zero after 2.05 seconds.
- Chromium 133 headless with the host font collection crashed in canvas text during the first boss. Using a restricted DejaVu and Noto Bengali font configuration allowed that test to finish. The warning uses vector geometry to reduce dependence on symbol fonts. Prefer current Chromium for QA.

## Previous release audit

Baseline 51f1eb3 on AI-NISHI. Existing Three r160 inline browser game and six local scene scripts. No previous tracker.

## Phase 1
- [x] Audit
- [x] modular build
- [x] input
- [x] camera
- [x] persistence
- [x] locale
- [x] Build, typecheck and browser QA

## Phase 2
- [x] Storm palette
- [x] rain
- [x] puddle splashes
- [x] smoke
- [x] flashlight
- [x] flare
- [x] ACES
- [x] glow
- [x] AO
- [x] grain
- [x] shake
- [x] hitstop
- [x] Build, typecheck and browser QA

## Phase 3
- [x] PBR generators
- [x] skin wrap
- [x] wetness
- [x] eye layers
- [x] hair
- [x] manifest
- [x] GLB normalization
- [x] asset guides
- [x] Build, typecheck and browser QA

## Phase 4
- [x] Anatomy
- [x] morphs
- [x] blink
- [x] cloth
- [x] spring bones
- [x] foot IK
- [x] hand sockets
- [x] blend states
- [x] viewer
- [x] GLB drop
- [x] debug modes
- [x] Build, typecheck and browser QA

## Phase 5
- [x] Abir
- [x] Nila
- [x] Kabir Bhai
- [x] Ador
- [x] Aduri
- [x] Custom
- [x] special
- [x] stamina
- [x] dodge
- [x] melee
- [x] reload
- [x] flares
- [x] kit
- [x] Build, typecheck and browser QA

## Phase 6
- [x] Puller
- [x] Guard
- [x] Deckhand
- [x] Farmer
- [x] Dhoya
- [x] Poly
- [x] Pank
- [x] drops
- [x] Build, typecheck and browser QA

## Phase 7
- [x] Old Dhaka terminal
- [x] Kiln
- [x] Shipyard
- [x] Haor
- [x] Sundarbans
- [x] Barind
- [x] Launch grave
- [x] Mist
- [x] Factory
- [x] Apex
- [x] lore
- [x] checkpoint
- [x] destructible supplies
- [x] Build, typecheck and browser QA

## Phase 8
- [x] Buri
- [x] Bhata
- [x] Leviathan
- [x] Haor spirit
- [x] Nil Bagh
- [x] Build, typecheck and browser QA

## Phase 9
- [x] Drought
- [x] Gorgon
- [x] Kuasha
- [x] Factory ogre
- [x] Maha Nishi
- [x] Build, typecheck and browser QA

## Phase 10
- [x] Title
- [x] hero select
- [x] custom builder
- [x] chapter select
- [x] HUD
- [x] pause
- [x] settings
- [x] archive
- [x] defeat
- [x] win
- [x] credits
- [x] audio synthesis
- [x] setup tools
- [x] asset generation
- [x] mastering
- [x] build
- [x] typecheck
- [x] offline
- [x] viewer screenshots
- [x] boss screenshots
- [x] chapter QA
- [x] README
- [x] credits file
- [x] optional guide
- [x] Build, typecheck and browser QA

## Verification and scope
Checked items indicate the named gameplay path or effect was present during the build and browser checks, not visual parity with photographed people or hardware certification. Project tests ran with Chromium 133 on software graphics. Playwright progression renders are skipped in the accelerated loop. It reached all three phases in all ten chapters. All seven playable slots passed the chase. Visual QA used the production WebGL code on separate screenshots. Mobile QA used a 390 × 844 emulated viewport on the offline fallback. The test GLB is a generated mesh with a named root, not a motion capture test.

Historical limitations before review 19 follow. The current rigs use lofted joint hierarchies, facial morphs, spring strips, analytical leg bending and socketed props. They do not have continuous weighted skins, universal terrain raycasts, full hand IK, or a full directional blend tree. Skin wrap and wetness are approximations. Hair uses swept geometry. Eye highlights, contact shading and glow are local effects. The imported model viewer does not generate missing skeletons, cloth, LODs or IK. No device-wide FPS guarantee. Environments combine scene photography and textured 3D props. Some enemy attacks share collision and visual primitives. Dialogue, street signage, model sheets and some secondary labels may retain Bengali. No new third party assets were fetched.

Cycle A · npm run verify and qa/heroes.mjs passed in software Chromium. Reviewed 21 captures in qa/screenshots/review-a. The stance sole was about 7 mm low, the long gun support was high, and a hard edge remained between the portrait and temple. Cycle B targets post-blend grounding, support and cloth depth.

Cycle B · npm run verify passed and 28 frames captured in qa/screenshots/review-b. All seven sampled support soles were within 0.001 m of flat ground. Review found knee breakthrough at the sari and kamiz and a detached-looking rear panel on Abir. Cycle C integrates the spring panels with the mapped clothing, bends the garment around the legs and adjusts grip and stride.

Cycle C · verify and qa/heroes.mjs passed. Reviewed 28 shots in review-c. Mapped garments now follow leg motion and stay continuous in the walk sample. Boot texture crops reproduced bare skin over leather, raised thighs broke through the waistband, and packs lacked surface detail. Cycle D replaces the boot crop, tapers upper thighs, adds bag stitching and limits each ground probe to the underlying terrain cell.

Cycle D · verify passed, but the separate WebGL gallery stopped on Ador. The bag used a mesh helper scoped to human(). Cycle E uses the shared shape helper. Previous cycle C also passed --full and mobile.

Cycles E–F · verified build, typecheck, native keyboard and ten chapters. E also passed --full, polish and traffic. Reviewed front and back poses, close-ups and gameplay. Added 384 stance and fabric samples per body. Ador sprint error fell from 18.3 to 4.5 mm. Aduri's maximum free edge ratio fell from 10.41 to 1.67, still excessive. Cycle G increases constraint relaxation on stressed frames, adjusts pelvis clearance and smooths the projected cheek transition.

G and H caught a strain variable scope error and a duplicate GLSL declaration respectively. Both were corrected before rerunning the WebGL gallery. Native QA alone is insufficient for shader edits.

Cycle I · 2,688 flat-ground stance samples within 1 mm. Aduri peak strain still 29.55%. Cycle J uses adaptive extra relaxation on braid and scarf links, a broader mask around the eyes and blended foot targets during pose transitions. The gallery now fails above 1 mm support error or 15% free edge stretch.

Cycle J · npm run verify and WebGL hero sweeps passed. Peak free-edge ratios Abir 1.0696, Nila 1.0598, Aduri 1.0770. All seven bodies showed support error < 1 mm over 384 samples each. In the zoomed shotgun view the off hand reached over the barrel. Cycle K rotates the support wrist under the wooden pump, follows gun pitch, samples cuffs from the sleeve and reduces profile banding.

Cycle K · 28 gallery frames plus character, boss, chase and gameplay review. Verify and hero sweeps passed. Support now under Kabir's shotgun. Rear view showed Aduri's braid roots too far from the head and a rectangular pallu. Cycle L moves the root anchors inside the hair, gathers the shoulder edge and adds woven detailing and dynamic folds. No Git operations performed beyond read-only status and remote checks. git status lacks a repository and git ls-remote on GitHub failed certificate verification.

Cycles L–M · 28 captures per pass and WebGL sweep assertions passed. Maximum free edge ratios now 1.070, 1.060 and 1.064. All original wardrobe identities are used after cloning in chase and arena. qa/blends.mjs tested 1,890 frames across nine poses and seven bodies. Grip drift stayed below 2e-15 m, but death entry snapped up to 0.283 rad because the blend history held pre-IK rotations. Cycle N records the solved rotations and tests first-frame angular changes against 0.125 rad.

Cycle N · npm run verify passed (production, single-file, TypeScript, lint, browser). Seven pose suites passed qa/blends.mjs. Peak first-frame change now 0.07237 rad, worst grip pivot displacement < 2e-15 m. The socket check verifies rigid attachment to the primary hand, not every finger. The elbows use two-link IK, the palm curls are authored. Aduri's articulated braid bones follow the damped particle centerline. Review-M and Review-N use the same wardrobe identities for chase and arena as the front rig, with the rear crop selected at runtime.

N terrain check · qa/terrain.mjs compared 145 planted positions against independent full-mesh raycasts in the arena, with a 1.2e-15 m maximum ray discrepancy and 6.01 mm maximum sole center deviation on sloped faces. N --full, hero viewer and polish passed. Review found a common orange ear/neck tone across heroes. Cycle O assigns separate tones, blends temples toward the ear and adds reverse profiles to the capture suite.

O · npm run verify, 35 gallery captures, on-terrain contact and blend QA passed. Reverse profile showed the neck meeting the collar abruptly, especially on Nila. Cycle P flares the base into the shoulders, lowers the front neckline in open collars and shapes the tendons across 16 rings.

P · typecheck, build, manual campaign, hero, blend and terrain tests passed. The reverse angle highlighted similar skull profiles across age groups and an abrupt edge on the photographic collars. Q generates distinct jaw, brow, cheek, nose and chin contours before constructing each hero's morph targets. Tailored necklines meet the existing shirt surfaces. The browser title now matches the Bengali name, tagline and English branding.

Q · npm run verify, seven-body WebGL review and qa/blends.mjs passed. Checked scoped anatomical differences in reverse profiles, socket shading and ocular layers. AO is baked on procedural vertex buffers with local contact occlusion rather than a full-screen pass. Newly generated collar bands appeared square on the student uniforms and inappropriate on the saree. R tapers and shades the shirt bands and retains the open sari and kamiz necklines.

R · The 35 primary hero captures in qa/screenshots/review-r cover all seven body slots in walk, aim, rear run, profile and close idle. Secondary captures include both saree poses and braid motion. TypeScript, production build, lint, manual controls, campaign and the 30-slot gallery passed. 2,688 stance samples passed. Maximum relative stretch of simulated free edges was 1.070. This is a constraint check, not proof that no fabric can ever clip. 145 terrain samples agreed with full-mesh probes. Primary grip drift under 2e-15 m and maximum entry rotation 0.07237 rad over the nine-pose suite. Skin wrap is an approximated view-dependent term, hair uses tapered cards and geometry, no external model import required.

R final verification · scripts/qa-run.mjs --full, qa/polish.mjs, qa/traffic.mjs and qa/mobile.mjs exited successfully. No captured browser errors or 404s. The 50 images in qa/screenshots/review-r include the chase, gameplay and vehicle. Mobile is a touch viewport running the offline fallback. No claims about hardware frame rate, untested devices or every possible pose.

The six hero acceptance boxes remain open under the strict photographic parity requirement. The viewer still reveals the projected skin boundary at the temple in Abir's close-up, the jaw/neck join in Nila and the students, comparatively rigid shoulder joins on Kabir and the limitations of the single-view portrait on the custom bodies. Start at render/portrait.js, temple17 and profile17, comparing qa/screenshots/review-r/0-idle.jpg and 0-profile.jpg. A usable Git checkout is absent in this workspace. Direct Git access to the connector-confirmed clone URL failed TLS certificate validation. No add, commit, push, remote writes or deployment. Do not substitute a new unrelated Git history or publish until visual review passes.
