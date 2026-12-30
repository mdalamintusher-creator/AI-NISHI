# NISHI release audit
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
