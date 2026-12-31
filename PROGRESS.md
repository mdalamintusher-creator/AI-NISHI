# NISHI release audit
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
- [ ] AO
- [x] grain
- [x] shake
- [x] hitstop
- [x] Build, typecheck and browser QA

## Phase 3
- [x] PBR generators
- [ ] skin wrap
- [x] wetness
- [ ] eye layers
- [ ] hair
- [x] manifest
- [x] GLB normalization
- [x] asset guides
- [x] Build, typecheck and browser QA

## Phase 4
- [ ] Anatomy
- [x] morphs
- [x] blink
- [ ] cloth
- [ ] spring bones
- [ ] foot IK
- [ ] hand sockets
- [ ] blend states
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

Open items above are partial implementations. The current rigs use lofted joint hierarchies, facial morphs, spring strips, analytical leg bending and socketed props. They do not have continuous weighted skins, universal terrain raycasts, full hand IK, or a full directional blend tree. Skin wrap and wetness are approximations. Hair uses swept geometry. Eye highlights, contact shading and glow are local effects. The imported model viewer does not generate missing skeletons, cloth, LODs or IK. No device-wide FPS guarantee. Environments combine scene photography and textured 3D props. Some enemy attacks share collision and visual primitives. Dialogue, street signage, model sheets and some secondary labels may retain Bengali. No new third party assets were fetched.
