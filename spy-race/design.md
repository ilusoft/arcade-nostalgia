# SPY-RACE — Game Design and Implementation Plan

**Status:** Playable implementation includes mandatory foe-destruction objectives; visual browser playtesting and balance verification remain.  
**Target:** `/spy-race/index.html` — a self-contained, single-page browser game.  
**Design record:** Update this file as implementation tasks are completed. Keep the decisions below as the reference; record intentional changes in the decision log.

## 1. Product direction

Create an original arcade spy-adventure inspired by classic high-speed spy games. The campaign moves from vehicle chases to flight, then on-foot infiltration and a boss finale. It should feel brisk, readable, and forgiving enough to learn, while each stage introduces a new kind of challenge.

Use original names, characters, visual design, and audio. Do not reproduce source-game artwork, branding, or sound. The working title is **SPY-RACE**.

## 2. Campaign — ten levels

| # | Stage | Mode | Main gameplay |
|---|---|---|---|
| 1 | **Coastal Intercept** | Car, straight road | Introduce fixed maximum speed, steering, firing, traffic, and obstacle avoidance with generous warning time. |
| 2 | **Blackwater Run** | Boat, straight waterway | Carry forward the steering and firing fundamentals at fixed maximum speed; dodge wakes and mines and use boat-mounted weapons. |
| 3 | **Skyline Pursuit** | Air chase | Weave laterally and vertically through a readable obstacle field while intercepting enemy aircraft. |
| 4 | **Switchback Pass** | Car, winding road | Negotiate authored curves at fixed maximum speed; anticipate and steer through the turns. |
| 5 | **Canals of Vesper** | Boat, fortress-city waterways | Navigate connected left/right channels, avoid banks and gates, and deal with patrol boats. |
| 6 | **Ironcloud Caverns** | Air chase, mountain terrain | Change altitude to pass over, under, or through openings while avoiding terrain and enemies. |
| 7 | **Dead-End Express** | Car, branching road maze | Read two clear branches at each junction. The objective switches randomly between left and right; the faster/correct branch subtracts 2 km and the slower/wrong branch adds 2 km, then both roads curve back to a straight run. Base distance is 20 km so all five forks remain reachable after shortcuts. |
| 8 | **The Silent Keep** | On foot, stealth maze | Defeat five guards and reach the inner gate within 30 seconds. Their fast rotating vision cones capture the spy immediately on clear sight; every guard killed speeds the survivors' scans by 10%. Use walls and cover to break sight. |
| 9 | **Laser Clock** | On foot, timed obstacle course | Defeat all five marked sweepers within 30 seconds to unlock the exit. Lasers and two timed gates remain hazards but are not completion requirements; active lasers kill immediately, including if a beam activates beneath the spy. Faster sweepers use wide rotating sight cones and capture the spy immediately on clear sight. |
| 10 | **The Warden** | On foot, warehouse boss arena | Defeat the gangster Warden twice. Dodge his machine-gun spreads, rockets and second-form grenades around warehouse walls, crates and barrels; use the pistol and collect energy-limited machine guns, flamethrowers and arrows. |

Each stage has a short briefing, distinct palette and obstacle set, and a stage-clear result. Introduce each mode's essentials before increasing its challenge.

### Mandatory combat objective (levels 1–9)

- Every foe in the first nine stages is visually marked **FOE**, can be targeted with the fire control, and can be destroyed. Use mounted weapons during vehicle/flight stages and the agent's pistol in the two on-foot stages.
- The HUD always shows **FOES destroyed / required**. Minimums for levels 1–9 are **3, 4, 5, 5, 5, 5, 5, 5, 5**; level 3 sets the maximum quota of five. The mission briefing repeats the current stage's quota.
- Destroying a foe creates a brief animated explosion at its position with a floating **destroyed / required** counter above it, in addition to the persistent HUD tally.
- For levels 1–8, reaching a stage exit without the quota displays **TARGET MISSED**, costs one life, and offers a retry from that stage's beginning. In Level 9, the vault door stays locked until all five foes are defeated; trying it early does not cost a life. If a quota loss was the last life, use the game-over flow. Level 10 is the boss fight and does not use a regular foe quota.
- Keep player projectiles substantially faster than movement: road/water shots **1,800 world units/s**, aircraft shots **1,400 px/s**, on-foot pistol shots **14 tiles/s**, and boss-arena pistol/bow shots **1,600 px/s**. Preserve hit detection at these per-frame travel distances. Aircraft rounds may hit marked foes throughout their visible approach, not only in the final close-range window.

### Vehicle pacing and crash rules (levels 1–7)

- Car, boat, and aircraft stages all reset to **250** forward speed and gain **50** per foe destroyed: **250 → 300 → 350 → 400 → 450**, capped at 450. This formula applies on every transport/flight level; foot stages do not use scrolling speed. Throttle/brake inputs do not change forward motion.
- Vehicle/flight paths are now **four times their original design lengths** (10,800–12,000 world units), except level 7 which has a 20,000-unit base route and varies from 10,000–30,000 units through five fork choices. Road/water obstacles spawn about every **130** units; flight hazards about every **145** units. Every fifth spawn is a marked foe, so hostile targets recur throughout the longer run.
- Show a prominent upper-left **DISTANCE TO FINISH** readout in kilometers with a progress bar on levels 1–7; do not show it on maze/boss stages without a linear travel distance.
- Spawn cars and boats at lateral offset zero (track center); spawn aircraft at the center of the flight corridor. Reserve the first 480 road/water units and 500 flight units as a lead-in before the first obstacle.
- Keep the player craft low in the 540px viewport for target-acquisition time: car/boat anchor at **y=450**, aircraft at **y=360**. Align road and obstacle projection to the lower vehicle anchor.
- Air foes and obstacles span five lanes across approximately **x=262–698** and five altitude bands across approximately **y=184–388**, covering almost the entire valid x=250–710 / y=160–420 flight area. Draw obvious left/right **TURBULENCE / BOUNCE ZONE** bands; steering into a band visibly bounces the plane back inward instead of letting it bypass encounters.
- Any physical collision with an enemy or obstacle, leaving the allowed road/water bounds, or crossing the outer flight boundary is an immediate crash: play a short crash animation, lose one life, then require restart of the current stage from its beginning. If no lives remain, enter game over after the animation. Visual spawn invulnerability does not prevent a collision crash.
- Use compact contact bounds so a near miss is not treated as a crash: road depth/lane radii **18/22**, boat **18/26**, and aircraft **20/34** with separate altitude-clearance checks. True contact and leaving the track remain fatal.

## 3. Controls

Use a consistent keyboard layout, interpreted by stage mode:

- **Arrow keys / WASD:** steer or move.
- **Space / J:** fire the current weapon or mounted vehicle weapon.
- **X:** secondary action (vehicle gadget, stealth distraction, or selected combat action).
- **Shift:** on-foot sprint; it consumes stamina. Vehicle and aircraft forward speed are fixed at maximum.
- **E:** interact with doors, pickups, or route controls.
- **Q:** swap between the pistol and your collected boss weapon.
- **P / Escape:** pause or resume.
- **Enter:** start, continue, or confirm.

Show controls in the title and briefing overlays. Include an on-screen mute control and pause automatically if the page loses focus. Initial release is keyboard-first; touch controls are deferred unless implementation testing establishes that they are required.

### Developer level deep link

- Append `?testLevel=N` with **N = 1–10** to load that level directly into its briefing screen, ready to deploy. Test starts use three lives, reset the run score, and set the retry checkpoint to the selected stage.
- Gate the feature with the source configuration constant `ENABLE_TEST_LEVEL_QUERY`; set it to `false` to ignore the query parameter and use the normal title screen.

## 4. Movement, physics, and collision rules

### Simulation

- Render with `requestAnimationFrame`; advance simulation with a fixed step (target 1/60 second) and clamp unusually large frame deltas.
- Use separate, small movement models per mode instead of forcing all ten stages into one physics model.
- Make obstacle and collision logic deterministic where practical, and author route hazards so levels are learnable and fair.

### Vehicles

- Set car and boat forward speed to a constant maximum; the player focuses on steering, firing, and hazards rather than throttle/brake management.
- Steering has a responsive acceleration-and-damping curve so short left/right taps can quickly shift lanes and release settles without long drift. Forward speed remains fixed at maximum.
- Collisions do not reduce forward speed. Any enemy/obstacle collision or leaving the road/water bounds causes a crash, costs one life, and restarts the current stage; show a crash overlay and require redeployment.
- Represent road/water routes as authored centerlines. The player steers relative to the current centerline; road/channel width defines safe boundaries.
- For winding roads, curves shift the safe roadway laterally; the player must anticipate and steer through bends without changing forward speed.
- For the canal city, route geometry is a small connected graph with clearly marked branch points and adequate time to turn.
- For level 7, render two distinct paths labeled **LEFT ROUTE** and **RIGHT ROUTE** without revealing the correct side before the decision. Randomize a balanced mix of left and right objective routes at every stage start; steering into a branch selects it before the split begins. Draw no lane markings through the branches; the center divider is the only interior marking, and hitting it crashes the car. Keep traffic, foes, pickups, and roadside props out of the split/merge span; place scenery beyond the projected road edge. Smoothly rebase the player's lateral offset as the selected route curves, preventing any road/car snap. A correct/fast route subtracts **2 km** from the finish distance; a wrong/slow route adds **2 km**. Show the signed change briefly above the car and update the distance HUD immediately. The 20 km base route leaves enough distance for all five shortcuts and supports up to 30 km after five detours.

### Flight

- Use a forward-scrolling playfield with foe-driven speed progression (250–450) and responsive lateral (540 px/s) and altitude (440 px/s) movement.
- The aircraft must stay in the central flight lane. Visible turbulence bands on either side bounce it inward; crossing the outer flight or altitude bounds, or hitting a foe/terrain obstacle causes the same life-costing stage restart as a vehicle crash.
- Obstacles occupy explicit positions/passages, making climb/dive choices readable. Mountain passages define safe altitude ranges for over/under/through choices.
- Avoid letting enemy attacks obscure terrain cues.

### On-foot movement and combat

- Use top-down movement with acceleration, friction, and wall collision.
- Use 3.0 tiles/s walking and 4.5 tiles/s sprinting; sprint drains stamina and stamina recovers when sprint is released.
- Stealth guards follow authored patrol paths while continuously sweeping a 360° vision cone at double their former rate. Every guard kill increases each survivor's rotation rate by 10%. Any direct line of sight immediately captures the spy, costs one life, and respawns at stage start; walls and cover occlude sight. Use cover and a limited distraction to redirect a guard.
- In The Silent Keep, treat cover as solid when validating navigation; place cover off corridor articulation points so at least one route from spawn to exit remains open.
- Give The Silent Keep a prominent 30-second lockdown timer at the top of the maze. Keep it steady above 15 seconds, flicker yellow below 15, and flicker red during the final 10. Capture or timeout costs a life and restarts the attempt with all five guards at their original positions and scan rates; a valid door interaction on the same frame takes precedence.
- Sword attacks are short range and have a recovery window. Ranged weapons require a clear firing line.
- In Level 9, only defeating all five sweepers unlocks the vault door. Laser grids remain lethal when active and timed gates still open/close automatically, but crossing every laser/gate is not a completion requirement; allow hazard bypasses where the maze layout permits. Replace the maze checkpoint with a second timed gate at its location; on any Level 9 life loss restart the attempt without a maze checkpoint. Keep all five sweepers reachable and the vault exit accessible within the 30-second lockdown.
- In the boss arena, move at 280 px/s normally and 420 px/s while dodging with Shift.
- Stage 10 is a warehouse duel: the gangster boss moves to evade shots; solid crates and barrels block movement, sight and projectiles. His first form uses spreading machine-gun barrages and switches to rockets below half health. He revives once in a darker, more threatening suit with machine guns, rockets and large telegraphed grenades; in this final form, boss health regenerates after two seconds without taking a hit. The spy starts with an unlimited pistol and can collect machine guns, a flamethrower and arrows; each pickup has finite energy, then disappears and is replaced by a new weapon pickup.
- Timed hazards show readable warning/off/on states and cycle consistently.

### General collision and feedback

- Use simple circles or rectangles for actors and obstacles; use swept checks for fast projectiles if needed.
- Keep collision boxes slightly smaller than visible sprites to make near-misses feel fair.
- Signal damage, detection, incoming hazards, and boss attack tells clearly using HUD changes, brief flashes, particles, and restrained screen shake/audio.

## 5. Campaign progression and combat tuning targets

These are initial defaults to validate during playtesting, not values that must remain unchanged:

- Start with **three lives** and a basic vehicle/weapon loadout.
- Damage should not make every ordinary collision an immediate death. Use a small health/armor buffer; fatal crashes, capture, or depleted health cost a life and restart the current stage.
- Add checkpoints after levels **3, 6, and 9** to reduce campaign replay time.
- Award score for enemies, pickups, safe completion, time, and optional route objectives. Persist high score locally when browser storage is available.
- Show brief stage-clear results and retain campaign progress during a run.
- Boss combat has **two forms** with increasingly demanding attack patterns. The gangster moves to evade shots, uses machine-gun spreads and half-health rockets, then revives once with darker clothes, grenades and final-form health regeneration. The spy's unlimited pistol remains available while finite-energy guns and arrows encourage movement between cover and spawns; victory never depends on a missable pickup.
- Level 9 uses a **30-second lockdown timer**, two timed gates, three lethal cycling laser hazards, and no mid-stage checkpoint. Defeating all five foes is the only unlock condition; gates and laser crossings are optional hazards, not progression checks.

Lives, health, retry behavior, checkpoint restart behavior, and weapon damage/ammo are balance items to test. Preserve the goals of readable danger, recoverable ordinary mistakes, and a practical path through the full campaign.

## 6. Page and code architecture

Implement `/spy-race/index.html` as one HTML file containing embedded CSS and JavaScript, with no external library or asset dependency. Follow the project's existing Canvas-game pattern:

- Responsive **960×540** Canvas inside a positioned wrapper.
- DOM-based title/briefing/pause/stage-clear/game-over/victory overlays, plus HUD and mute control.
- Original pixel/vector-style Canvas art, layered scrolling scenery, particles, and mode-specific palettes.
- Web Audio synthesized sound effects, initialized only after user input; mute must work.
- Guard local storage access so the game remains playable if storage is unavailable.

Keep JavaScript in clearly labeled sections:

1. Constants, math helpers, and seeded random utilities.
2. Input mapping and audio setup.
3. Game state, campaign progress, HUD, and persistence.
4. Level definitions and stage loading.
5. Shared entities, collision helpers, scoring, and effects.
6. Mode-specific update/draw/collision functions (driving, boating, flying, stealth, boss combat).
7. Shared rendering, overlays, save data, and main loop.

Use a state machine with at least `title`, `briefing`, `playing`, `stageClear`, `crashed`, `missionMiss`, `paused`, `gameOver`, and `victory`. Store stage content as data: route/centerline points, branches, obstacles, patrols, hazard cycles, pickups, palettes, and boss patterns. This allows level tuning without rewriting the core engine.

## 7. Implementation plan and tracking

Complete tasks in order. Update each checkbox here when that implementation task is actually complete and verified. If the design changes, update the relevant section and add a dated entry to the decision log before or alongside the code change.

- [x] **1 — Page shell and shared loop:** responsive Canvas, overlay/HUD, input, audio/mute, state machine, pause/resume, and basic render/update loop.
- [x] **2 — Straight car chase prototype:** constant maximum forward speed, steering, visible/tangible foes, firing, collision/damage, target quota, scoring, and stage completion.
- [x] **3 — Vehicle campaign stages:** add straight boat, winding road, fortress canals, and branching-road maze with constant maximum speed, targetable marked foes, and per-stage kill quotas.
- [x] **4 — Flight stages:** implement fixed maximum forward speed, lateral/altitude steering, marked targetable foes, and add Skyline Pursuit and Ironcloud Caverns.
- [x] **5 — On-foot stealth and time trial:** add wall movement, guard/security-enemy firing and destruction, guard patrol/vision, cover/distraction, timed hazards, doors, and checkpoint behavior.
- [x] **6 — Boss arena:** add the gangster boss, warehouse cover and weapons, two forms, attack tells, and victory condition.
- [x] **7 — Campaign integration and balance:** connect all ten levels, briefings, per-stage kill quotas, missed-target life loss/retry, lives, checkpoints, score/high-score, retries, and initial difficulty tuning.
- [ ] **8 — Verification and polish:** test every stage, keyboard controls, resize behavior, pause/resume, collisions, route completion, game-over/restart, storage failure handling, and audio mute; fix issues found.

### Progress update format

For every completed task, mark its checkbox and append a concise dated note below with what changed and how it was verified. Keep unfinished or blocked tasks unchecked and record the blocker. Do not mark a task complete based on intent alone.

### Completed implementation notes

- **2026-12-07 — Tasks 1–7:** Created the standalone `index.html` prototype with all ten levels, shared Canvas/HUD/overlay loop, synthesized sound and mute, vehicle and flight modes, route branches, stealth guards/covers/distractions, timed lasers and bulkhead, moving vault drone, checkpoint/retry logic, three-form boss, scoring, and campaign transitions. Initial play values (including 42-second vault timer) are tuning targets, not final balance.
- **Verification:** Embedded JavaScript parsed with JavaScriptCore. A mocked DOM/Canvas runtime exercised all ten stage update/draw paths and campaign transitions; additional mocked input checks covered throttle, pause/resume, collision damage, route selection, checkpoint respawn, guard detection, laser/timed-door behavior, boss phases, mute, resize-fit, and unavailable local storage. This does not replace a visual/manual browser playtest.
- **2026-12-08 — Combat/objective revision:** Replaced vehicle throttle control with fixed maximum car/boat/aircraft speed; added visible FOE markers, on-foot firing and destroyable guards/security drones, and life-costing stage retries when a quota is missed. The boss stage remains quota-free.
- **Verification:** JavaScriptCore syntax check passed. Mocked gameplay tests confirmed constant car speed, car/air/on-foot kills update the counter, missing the quota costs a life and restarts the current stage, meeting the quota allows an exit, and the boss is exempt. Actual browser visuals and feel remain unverified.
- **2026-12-08 — Crash/pacing revision:** Raised car/boat speed to 420 and aircraft speed to 320; made the seven vehicle/flight paths four times longer with recurring hazards/foes; changed collisions and leaving allowed track bounds to life-costing crashes that restart the current stage; centered vehicle/aircraft spawns and added a clear lead-in before the first hazard.
- **Verification:** Mocked runtime checks confirmed immediate car/boat/aircraft boundary and obstacle crashes, one-life loss and stage restart, fixed speed values, longer paths and dense spawns. Full expanded stage render/transition smoke test passed. Browser visual pacing still needs real playtesting.
- **2026-12-08 — Maneuverability revision:** Increased responsive car/boat lateral acceleration, aircraft lateral/altitude control, on-foot movement/sprint, and boss movement/dodge speeds. The fixed forward speeds and track-boundary crash rules are unchanged.
- **Verification:** Mocked directional-input checks confirmed materially larger movement in 0.2–0.3 second inputs across road, flight, foot, and boss modes; releasing road steering settles without an unwanted crash, while sustained steering still triggers the track-boundary crash.
- **2026-12-08 — Projectile-speed revision:** Increased player bullet speeds to several times the relevant vehicle, flight, or foot movement speed so firing remains effective at the faster run pace.
- **Verification:** JavaScriptCore syntax check and mocked hit tests passed for road, air, on-foot, and boss shots; vehicle/air projectile speeds exceed four times their forward speed.
- **2026-12-08 — Foe feedback and onboarding speed:** Added a short expanding explosion and floating `destroyed/required` label at every foe kill. Speed starts at 250 and rises by 50 per foe to 450 on all vehicle/flight stages.
- **Verification:** Mocked Canvas text/effect checks confirmed the `1/2` popup; speed progression tested at 250 → 300 → 350 → 400 → 450, with stage resets returning to 250.
- **2026-12-08 — Crash presentation:** Added a short full-canvas impact flash, expanding shock ring, sparks, and CRASH/LIFE LOST text. The restart/game-over prompt appears only after the animation completes.
- **Verification:** Mocked runtime confirmed restart input is locked during the 0.9-second animation, then enables stage restart or game over.
- **2026-12-08 — Collision tolerance:** Reduced road/boat/aircraft collision bounds so close passes no longer spend a life, while overlapping an obstacle/foe still triggers the crash animation.
- **Verification:** Mocked near-miss checks remained in play; close-contact checks still entered crash animation for both car and aircraft.
- **2026-12-08 — Test-level query:** Added the configurable one-based `?testLevel=1..10` deep link; valid values open the selected level briefing, while invalid values or a disabled config keep the regular title flow.
- **Verification:** Query parser tests covered levels 1 and 10, extra parameters, invalid ranges, and feature-disabled behavior.
- **2026-12-08 — Increased foe quotas:** Set levels 1–9 to 3, 4, then 5 foes for level 3 and every later non-boss stage; increased guards and security drones to five each so on-foot stages can meet quota.
- **2026-12-08 — Global transport speed ramp:** Applied the 250-to-450, +50-per-kill speed progression to every car, boat, and aircraft stage; later levels no longer start at maximum speed.
- **2026-12-08 — Air-fire hit-window fix:** Expanded aircraft projectile hit checks to cover visible approaching foes; previously the narrow near-player range let shots pass before collision testing began.
- **Verification:** Mocked firing test destroyed a marked aircraft foe from 300 world units away in 0.33 seconds while keeping normal forward/altitude rules.
- **2026-12-08 — Lower player anchor:** Moved cars/boats to y=450 and the aircraft to y=360, then aligned road, target, shot, and explosion projections to those positions to give the player more time to aim.
- **Verification:** Mocked draw-coordinate checks confirmed car/boat rendering at the lower track center and aircraft rendering lower inside its flight corridor.
- **2026-12-08 — Air turbulence lanes:** Added clearly labeled turbulence bands on both sides that push/bounce the player into the safe area, and spread air foes/obstacles across five lateral lanes and five altitude bands.
- **Verification:** Mocked steering checks bounced the aircraft from both bands and confirmed their labels render; generated air targets span the safe area while staying inside its boundaries.
- **2026-12-08 — Distance-to-finish HUD:** Added a large kilometer readout and progress bar over vehicle/flight scenes; the value counts down with stage progress and is hidden on on-foot/boss stages.
- **Verification:** Mocked Canvas output confirmed the initial and updated distances (10.8 km → 5.8 km) on road/air scenes and no distance label in the stealth maze.
- **Remaining:** Task 8 is still open. The integrated browser preview could not connect to the local server in this environment, so inspect actual rendering and play through/balance all stages in a browser before calling verification complete.
- **2026-12-12 — Warden warehouse-fight redesign:** Replaced the static three-form boss with a moving two-form gangster in a warehouse arena. Added solid, shared-render/collision crates and barrels, aim-direction player fire, machine-gun/flamethrower/arrow pickups with finite energy and respawns, boss-dodging behavior, machine-gun spreads, half-health rockets, second-form grenades, a one-time revive, and final-form health recovery after two seconds without a hit.
- **Verification:** JavaScriptCore syntax parsing and mocked gameplay/render checks passed for boss initialization, aim-direction damage, pickup energy/depletion/respawn, one-time revive, final-form health recovery, rocket and grenade attacks, and arena drawing. Manual browser playtesting and balance tuning remain outstanding.

## 8. Decision log

- **2026-12-07:** Established the ten-stage campaign, mode-specific physics, keyboard mapping, initial lives/checkpoint targets, original-asset direction, single-file Canvas architecture, and staged implementation plan.
- **2026-12-07:** Implemented the first playable campaign in `/spy-race/index.html`. Added Q as the boss weapon-cycle key and set the initial vault countdown to 42 seconds. Tasks 1–7 are implemented; manual visual verification and balance remain.
- **2026-12-08:** Confirmed fixed maximum speed for car, boat, and flight; changed levels 1–9 to mandatory marked-foe kill quotas with HUD progress and a life-loss/retry on missed quota. The boss remains a separate final objective.
- **2026-12-08:** Increased forward speeds and expanded each vehicle/flight path to four times the original length. Added recurring obstacle/foe spawns, centered car/boat/plane starting positions, and made track-boundary or collision events immediate crashes with a life loss and current-level restart.
- **2026-12-08:** Increased lateral steering/dodge responsiveness across vehicle, flight, on-foot, and boss stages so the player can react to dense hazards while preserving automatic forward speed and fatal track-boundary collisions.
- **2026-12-08:** Increased road, air, foot, and boss player projectile velocities to remain several times faster than player movement; verified target hits across all these modes.
- **2026-12-08:** Added a visible animated explosion and floating foe-progress count on enemy destruction. Set level-one speed progression to 300, 360, and 420 by foe kills.
- **2026-12-08:** Added crash animation and a 0.9-second restart lockout before retry/game-over prompts.
- **2026-12-08:** Lowered car/boat/aircraft screen anchors and matched their route projections so approaching targets line up with the player's aim region.
- **2026-12-08:** Distributed air-stage hazards and foes across the full safe flight width and altitude range, preventing a single-lane bypass strategy.
- **2026-12-08 — Level 7 fork redesign:** Replaced the irregular pseudo-maze bends with five readable left/right road forks. The right branch is clearly marked as the objective; each wrong/left choice adds 2 km to the live finish distance, and the selected branch follows a smooth curve back to a straight road.
- **Verification:** JavaScriptCore syntax and mocked level-7 simulation passed: five forks are authored, junction approach zones are clear of hazards, right choices keep the 12 km route, each left choice adds exactly 2 km (maximum 22 km), the wrong-path curve returns to zero, and both route signs render. Local browser preview could not connect, so visual playtesting remains open.
- **2026-12-08 — Level 7 perspective cleanup:** Fixed the inverted depth scale that made fork branches flare outward toward the horizon. Rebuilt the branch strips and center median with the same perspective projection as the main road; each branch tapers from the full approach road into two paths and back to one road. Anchored both choices to the selected route and moved the control hint clear of the junction art.
- **Verification:** JavaScriptCore syntax and mocked full road rendering pass. Checked that near geometry is wider than distant geometry, selected paths follow their branch centerline, routes return to straight, labels render, and five wrong turns extend 12 km to 22 km. Integrated browser preview remains unavailable in this environment.
- **2026-12-08 — Level 7 route variation:** Randomized the objective side per junction with a balanced left/right mix at each stage start. Keep the advance signs neutral (**LEFT ROUTE** / **RIGHT ROUTE**) so the player cannot memorize a direction or read the answer before choosing; confirm correct routes or add 2 km after the choice.
- **Verification:** JavaScriptCore syntax and mocked gameplay checks passed across 20 stage builds: each route pattern contained both correct directions, patterns changed between starts, signage remained neutral, choosing any marked-correct branch preserved 12 km, and five wrong turns extended the route to 22 km.
- **2026-12-08 — Level 7 transition snap fix:** Commit the route before the fork curve begins and smoothly rebase the car's lateral offset as the selected centerline bends and rejoins. This prevents adding a route choice from retroactively shifting the road under the car.
- **Verification:** JavaScriptCore syntax and mock simulation passed: route-center shift at commitment was 0, lateral player shift was 0.03 world units, and the maximum per-frame lateral rebase during the curve was 2 world units. Randomized left/right correctness, correct-route distance, and the maximum wrong-turn distance were rechecked.
- **2026-12-08 — Level 7 road-marking cleanup:** Replaced the selected-branch outlines and lane dashes with two clean road-surface fills, leaving only the center divider as an interior line. Added a divider collision so the center separator—not either selected path—causes a crash.
- **Verification:** JavaScriptCore syntax and mocked simulation passed through both branches and their full curves. Cars committed to either side stay in play, a car centered on the divider crashes with the divider-specific reason, and five wrong turns still add 10 km.
- **2026-12-08 — Level 7 fork obstacle clearance:** Excluded traffic, foes, and pickups from the full split/merge interval. Reprojected roadside props using the road's depth scale and keep them outside the road hull; omit them alongside forks.
- **Verification:** JavaScriptCore syntax and mocked rendering passed. All five fork spans are obstacle-free; the base 12 km route retains 12 marked foes (28 exist through the 22 km maximum); sampled roadside props stayed outside the road and out of fork spans.
- **2026-12-08 — Level 7 route-distance feedback:** Changed each correct/fast fork to subtract 2 km and each wrong/slow fork to add 2 km. Raised the base distance to 20 km so all five forks remain reachable after four shortcuts; added a brief signed distance-change popup above the car.
- **Verification:** JavaScriptCore syntax and mocked gameplay passed: five fast choices finish at 10 km after reaching fork five; five slow choices finish at 30 km; a mixed correct/wrong/correct sequence yields an 18 km finish. Signed above-car popups appear for ±2.0 km and other stages retain their original distance.
- **2026-12-08 — Level 7 popup visibility fix:** Keep the signed route-change banner visible for 4 seconds (fully opaque for 3 seconds), continue it through the crash animation, and draw it in the final canvas pass above road effects and the distance HUD.
- **Verification:** Mocked final-frame rendering confirmed both **FASTER: -2.0 KM** and **SLOWER: +2.0 KM** are the last canvas labels drawn above the car, remain visible after 2.5 seconds and during crash animation, and disappear after 4 seconds.
- **2026-12-09 — Level 9 route solvability:** Moved a laser off the only link between the lower corridor and the right-side sweeper route. Updated the briefing to identify the lower exit route and explain cycling hazards; inactive laser tiles explicitly show **OFF / CROSS**.
- **Verification:** Grid search with all three laser tiles treated as blocked found a 35-step route with clear firing positions for all five sweepers and a path to the door. At walking speed that route takes about 12 seconds; even with the timed gate's maximum 2.9-second wait it fits comfortably within the 42-second lockdown. Canvas checks confirmed tile (6,6) shows **LASER** while active and **OFF / CROSS** while safe, and that entering it during the off phase does not cost a life.
- **2026-12-09 — Level 8 cover route:** Moved the lower cover crate out of the only corridor connecting the start-side rooms to the exit. Cover remains solid, but no longer seals the route.
- **2026-12-09 — Level 8 cover collision/render sync:** Removed the hidden cover at (7,2) and render crates from `coverTiles` directly. This clears the false invisible blocker and removes the stale visual crate at (6,6).
- **2026-12-09 — Level 8 guard threat:** Changed rotating 360° guard vision to immediate capture on clear sight. Captures cost a life, return the spy to stage start, and show a brief capture banner; walls and cover occlude vision.
- **Verification:** JavaScriptCore and mocked gameplay checks passed for cone direction/angle wrap, wall and cover occlusion, immediate life loss/respawn, capture feedback, and unchanged Laser Clock behavior.
- **2026-12-09 — Level 8 escalating guard scans:** Doubled initial guard rotation rates and increase each surviving guard's rate by 10% per foe killed. Rates reset when the stage restarts; Laser Clock sweepers and transport speed progression are unchanged.
- **Verification:** Mocked gameplay confirms doubled start rates, compounding 10% survivor boosts after each kill, reset-on-restart, and no changes to Level 9 sweeper or vehicle speed values.
- **2026-12-09 — Level 8 lockdown:** Added a 30-second countdown panel at the maze top, yellow flicker below 15 seconds, and red flicker for the last 10. Capture or timeout costs a life and restarts the attempt with all guards restored; opening the door before timeout wins.
- **Verification:** Mocked timer checks cover 30-second initialization, both flicker thresholds, timeout life loss/reset, same-frame exit priority, and unchanged Level 9's 42-second timer. Capture/timeout restart checks confirm all five guards respawn at their original patrol positions and doubled scan rates.
- **2026-12-12 — Level 9 security escalation:** Replaced the bypassable route objective with mandatory passage through each of the three laser tiles while OFF and the timed gate while OPEN. Raised all sweeper patrol speeds above their previous maximum, gave sweepers wider/faster rotating sight cones, and made first clear sight capture the spy and restart the attempt. Reduced the vault lockdown to 40 seconds and added a prominent countdown and crossing-progress display.
- **Verification:** JavaScriptCore parsing and mocked gameplay checks passed for the 40-second panel/timeout reset, mandatory three-laser and gate passage tracking, exit rejection before all crossings, exit acceptance after crossings plus the five-foe quota, Level 9 first-LOS capture/restart, and unchanged Level 8 vision/timer behavior. A grid search found a 32-step route through all three laser tiles, the gate, and exit (about 7.1 seconds at sprint speed before combat and hazard waits); manual browser playtesting remains outstanding.
- **2026-12-12 — Level 9 laser/gate correction:** Made active lasers lethal regardless of spawn invulnerability, including a beam activating while the spy occupies its tile. Removed the internal checkpoint and replaced its tile with a second cycling gate; all Level 9 deaths now restart the attempt. Shortened lockdown to 35 seconds, added persistent missing-crossing/gate feedback, clarified that timed gates are crossed while open rather than opened with E, and marked the vault exit locked/unlocked based on its requirements.
- **Verification:** JavaScriptCore parsing and mocked checks passed for crossing an active laser despite spawn invulnerability, a laser activating beneath the spy, mandatory tracking of all three lasers and both gates, persistent exit-rejection feedback, E-driven completion after all five foes and crossings, checkpoint-free reset on laser/timeout death, the 35-second timer display, and the unchanged Level 8 timeout behavior. Grid search found a 31-step route through all required crossings and the exit (about 6.9 seconds at sprint speed before combat and waits); manual browser playtesting remains outstanding.
- **2026-12-12 — Level 9 unlock simplification:** Made the five-foe quota the sole vault-unlock requirement. Laser tiles and timed gates remain environmental hazards, but they no longer track mandatory crossings or block completion. Pressing E at a locked vault now shows the remaining foe count without costing a life.
- **Verification:** JavaScriptCore parsing and mocked gameplay/render checks passed: E at the door before the fifth kill leaves it locked without costing a life; the fifth kill alone changes the door to OPEN and allows completion without crossing any laser or gate. Both timed gates still block while closed and open on their cycles; active laser entry and activation beneath the spy remain lethal; the 35-second timeout/display and Level 8 timeout behavior are unchanged. Grid search confirmed a 17-step spawn-to-exit route avoiding all laser tiles and timed gates.
- **2026-12-12 — Level 9 lockdown tuning:** Reduced the vault countdown from 35 to 30 seconds. The HUD countdown, timeout trigger, and briefing use the same 30-second duration as The Silent Keep.
- **Verification:** JavaScriptCore parsing and mocked checks passed: Level 9 HUD and countdown panel start at 30 seconds and timeout/reset at 30; Level 8 still displays 30 seconds and retains its existing timeout/reset behavior.
