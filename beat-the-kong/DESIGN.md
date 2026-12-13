# Beat the Kong — Arcade Climbing Platformer

Single-file browser arcade game inspired by **Donkey Kong**. The hero climbs a five-stage
construction site full of rolling barrels, dancing flames, ladders, and moving platforms to
rescue the princess waiting at the roof. Clear the campaign, watch Kong tumble harmlessly
down the building, and celebrate the reunion before the next, harder round begins.

Repo conventions (mirrors `Pac-maze/index.html`, `Spectre/index.html`, and
`jungle-bullet/index.html`):

- One `index.html` per game folder: inline `<style>` + one `<script>`, no build step, no
  dependencies, vanilla JS.
- `requestAnimationFrame` loop with clamped `dt`, canvas-drawn rendering, keyboard input
  (`e.code`), WebAudio sound effects, high score in `localStorage`, and a string state machine.

**Planning only:** no gameplay implementation starts until the design is agreed.

## 1. Concept and core loop

- The hero climbs a single-screen, multi-floor building. Each stage is a distinct building
  section with an authored route from its bottom entrance to its top exit.
- Kong waits above the playable structure and launches hazards down the route. The princess
  is visible near the roof and is rescued only after all five stages are cleared.
- Core loop: read the hazard → climb, jump, or wait for a safe opening → optionally use the
  limited-use mallet → reach the stage exit → advance to a more demanding stage.
- A hit costs one life and restarts the current stage from its entrance. Cleared stages remain
  cleared for that run. Start with 3 lives; game over offers a full restart.
- Clearing stage 5 triggers a short victory sequence: the structure shakes, Kong tumbles down
  the outside of the building in a comic, non-graphic animation, then the hero and princess
  reunite at the roof. A large heart pops above them and they share a brief kiss. After the
  celebration, begin a new round at stage 1 with the round counter increased and hazards
  faster/more frequent. The run continues until lives are exhausted.
- The first playable version has exactly five authored stages; the architecture should allow
  later rounds to scale difficulty without requiring new stage layouts.

## 2. Controls

| Key           | Action                                                        |
| ------------- | ------------------------------------------------------------- |
| ← / A, → / D  | Move left / right                                             |
| ↑ / W         | Climb up a ladder (when aligned); enter a ladder from below   |
| ↓ / S         | Climb down a ladder                                           |
| Space / Z / J | Jump (tap; jump height may be variable if tuning supports it) |
| X / K         | Use a held mallet while its timer remains                     |
| Enter / Space | Start, continue, or advance from a menu/celebration           |
| P / Esc       | Pause / resume                                                |

Keyboard-only controls are the initial target, consistent with the other games. Prevent page
scrolling for mapped keys, clear held keys on blur, and pause when the tab becomes hidden.

## 3. Play rules and systems

### Movement and level geometry

- 2D side-on platforming on discrete horizontal girders, with ladders linking floors. The
  building fits in one viewport: no camera scroll, so players can read hazards and routes.
- The hero can walk, jump, and climb. Jumps clear barrels/flames and modest gaps, but do not
  reach another floor: fixed girders are solid from above and below, and a jump into a girder's
  underside rebounds the hero back down. Ladders are the route between fixed floors. Moving
  lifts are intentionally one-way platforms that can be jumped onto from below. Falling from a
  platform or touching a hazard costs a life.
- Each stage has a safe spawn area and a reachable exit. Every required gap has a viable jump,
  ladder, or moving-platform route; none depends on luck or a mallet.
- Ladders are explicit route choices, not decoration. Some are incomplete or temporarily
  blocked to encourage timing and route planning, but a player can always recover from a
  missed climb without a softlock.

### Barrels, flames, and the mallet

- Barrels are launched by Kong from the upper edge, roll along girders, and use ladders or
  ramps to descend between floors. Their direction, speed, and spawn spacing vary by stage
  and round. Use authored trajectories so challenge is repeatable and fair.
- Dancing flames are ground hazards that patrol short routes, pause, and make readable hops.
  They first appear in stage 2; later stages combine them with barrels and constrained routes.
- **Mallet / hammer:** this plan interprets the requested “maze tool” as the classic handheld
  mallet/hammer. A pickup grants a short, clearly signaled active window. While active, the
  hero swings automatically at close range and squashes barrels and dancing flames for points.
  It is defensive, not a required key: it cannot destroy scenery, remove a route blocker, or
  defeat Kong. A swing animation and a distinct pickup/expiry cue communicate its remaining
  time. Stage 1 introduces it in a safe, optional spot; later stages use fewer, riskier
  pickups. Its exact duration and collision reach are to be tuned in playtests.
- Mallet hits award points; hazards otherwise cannot be attacked. No random enemy damage or
  unpredictable projectile behavior.

### Scoring, lives, and difficulty

- HUD: score, high score, round, stage name/number, remaining lives, and a mallet timer/icon.
- Award points for climbing milestones, jumping over hazards, squashing hazards with the
  mallet, clearing a stage, and completing a round. Favor survival and mastery over farming.
- Persist high score under `beatkong_hi` in `localStorage`; guard storage access so the game
  still runs if browser storage is unavailable.
- Start at 3 lives. Extra-life thresholds are an implementation/balance decision to confirm;
  if used, cap reserve lives to prevent indefinite runs.
- Difficulty rises from stage to stage via authored geometry and controlled hazard parameters
  (spawn interval, roll speed, flame patrol speed, moving-platform timing, and safe-window
  length). Every increase must preserve a readable reaction window.
- Each subsequent round raises hazard pressure again, with caps on speeds and spawn rates.
  Increase one or two dimensions per round rather than all at once; retain the five-stage
  order and show the round number prominently. The fifth stage of a later round is the hardest.

## 4. Five-stage gameplay plan

Stages use familiar arcade-board motifs while building a new, original layout and palette.
Each row describes the main learning/challenge beat. Stage completion means reaching the
upper exit; stage 5's roof exit starts the rescue finale.

### Shared vertical layout and roof alignment

All five stages now place the roof floor at **y=130**, below the dedicated HUD band at y=0–55.
Kong's feet are aligned to this roof surface (the sprite occupies approximately y=63–130), so
he stands on the building and remains fully visible. The bottom floors also stay within the
640 px canvas. Floor coordinates below are listed bottom-to-top; adjacent levels connect by
ladder or elevator, depending on the stage. Stage 5 stays at 90 px floor spacing so the 80 px
free-space jump cannot skip a floor, while earlier stages use more generous spacing.

| Stage | Floor top coordinates (bottom → roof) | Spacing |
|---|---|---|
| 1 | 575, 427, 279, 130 | 148–149 px |
| 2 | 575, 464, 353, 241, 130 | 111–112 px |
| 3 | 575, 464, 353, 241, 130 | 111–112 px |
| 4 | 575, 464, 353, 241, 130 | 111–112 px |
| 5 | 580, 490, 400, 310, 220, 130 | 90 px |

| Stage                           | Theme / route                                                                                                                                | Hazards and mechanics                                                                                                                                                                          | Intended challenge                                                                                                                                                                       |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1 — 25 m: Steel Start**       | Four broad, gently sloped girders with generous ladder links. Exit is at the top-right. Kong and the princess are introduced in the skyline. | Slow, widely spaced barrels roll down the girders. No flames. An optional mallet pickup sits on a safe lower route.                                                                            | Teach movement, jump timing, ladder alignment, barrel direction, and mallet use without combining threats. The player can observe one barrel cycle from the entrance.                    |
| **2 — 50 m: Furnace Walk**      | Five girders; ladder positions alternate sides and one floor has a short gap with a clear jump.                                              | Barrels gain speed and may descend via ladders. First dancing flames patrol a wide floor. A single optional mallet is placed beyond a low-risk jump.                                           | Introduce hazard combinations and route selection. Keep a visible escape lane when a barrel and flame share a floor.                                                                     |
| **3 — 75 m: Elevator Shaft**    | Short, staggered platform segments across five heights. Three vertical elevators connect lower/middle/right ledges; one final ladder reaches the roof. The roof has a jump gap. | Two dancing flames patrol platforms. Falling bouncers drop through an aligned shaft gap and bounce on the central landing. Stage 3 has no barrels.                                     | Ride all three elevators, jump across staggered girder gaps, avoid flames and bouncing drops, climb the final ladder, then make the roof jump to the princess.                            |
| **4 — 100 m: Rivet Run**        | Five compact girders with staggered ladders, two deliberate jump gaps, and optional short-cut platforms.                                     | Barrels descend quickly and can choose between two ladder paths. Two flames patrol different elevations. A mallet pickup is placed on a risky but optional side route.                         | Test planning and execution together: commit to jumps, choose between a longer safe route and a shorter exposed route, and avoid being trapped between hazards.                          |
| **5 — 125 m: Crown and Rescue** | Tallest route, six narrow girders, a lift transfer, and the longest final jump to the roof platform where the princess waits.                | Stage 4's hazards return with shorter but still fair gaps. Kong adds a clearly telegraphed large barrel wave at set moments. Flames guard alternate routes; the mallet is scarce and optional. | Final exam: combine ladder timing, lift transfer, jumps, and hazard reading. No unavoidable simultaneous blockage. Reaching the roof after the final wave triggers the reunion sequence. |

### Stage 3 route detail

- **Lower deck (y=575):** spawn on the left segment, jump the 90 px gap to the right segment,
  and board Lift A at x=560. It travels between y=575 and y=464.
- **Middle deck (y=464):** step off Lift A on the center segment, cross to Lift B at x=430,
  then ride between y=464 and y=353. A flame patrols this landing.
- **Upper deck (y=353):** jump the 95 px gap from the center segment to the right segment,
  then board Lift C at x=800 to reach y=241. The optional mallet sits on the left spur, across
  a separate jump.
- **Elevator ledges (y=241):** Lift C lands on the small right ledge. Jump left across two
  staggered gaps to the broad left ledge, then climb the only ladder (x=130) to the roof.
- **Roof (y=130):** jump the final 80 px gap between left and right roof sections to reach the
  princess and stage exit. Kong stands on the left roof section.
- **Falling bouncer shaft:** a bouncer enters at x=520 from just below the HUD, passes through
  aligned gaps at y=130 and y=241, then lands and bounces up to three times on the center
  platform at y=353. Spawn one every 3.4 seconds; its blue/red spring-bot sprite and visible
  fall provide a reaction cue.

### Victory and round transition

1. On stage 5 exit, freeze normal hazard spawns and play a brief clear sting.
2. Shake the building; Kong loses balance and falls down the exterior in a staged, humorous
   tumble with dust puffs/stars. Keep the animation short and non-interactive.
3. Move the hero to the princess; show the reunion, oversized heart, and kiss. Display
   `ROUND CLEARED` and the round score.
4. Wait for a short animation/Enter input, then start stage 1 of the next round. Preserve score,
   high score, and remaining lives; reset stage-local hazards and mallet state. Increase round
   pressure within defined caps.

## 5. Design decisions (logged)

- **Canvas:** proposed 960×640 logical pixels (3:2) to give five or six girders enough vertical
  room; CSS-scale to fit the viewport using the repo's `fit()` pattern. Confirm during the
  first implementation pass against the project's 960×540 precedent.
- **Rendering:** canvas-drawn pixel art with crisp/pixelated scaling; sprites and backgrounds
  are procedural/in-code, with no external assets or dependencies.
- **View:** fixed, single-screen building; no scrolling camera. Use high-contrast girders,
  ladders, hazards, mallet timer, and exits for immediate readability.
- **HUD safe area (updated 2026-12-06):** reserve the top 55 px as a dedicated HUD band. Keep
  Kong's sprite and nameplate below it so score/status text never paints over the character.
- **Kong sprite:** front-facing crouched gorilla with a broad shoulder silhouette, long planted
  fists, layered red-brown fur, highlighted brow, expressive muzzle, and a contrasting chest
  patch. Reuse the same sprite palette/shape during the fall animation.
- **Jump and floor access (updated 2026-12-06):** jump impulse `-410` with gravity `1050`
  (about 80 px free-space apex); fixed girders have a 17 px solid collision depth and
  block/rebound upward movement. Clearance beneath the next girder limits actual rise to
  about 37 px, keeping floor access ladder-based while leaving room to jump hazards. Barrel
  and flame hitboxes are slightly smaller than their artwork, and the hero's damage box is
  inset relative to the sprite. A 140 ms jump buffer and 100 ms coyote window make jump input
  forgiving. Moving lifts remain top-only, so jumping onto a lift is allowed.
- **Palette:** warm construction-site steel/brick with bright hazard colors and a distinct
  princess/hero accent. Give each stage a palette variation while preserving hazard contrast.
- **State machine:** `title`, `playing`, `stageClear`, `roundFinale`, `paused`, `gameover`.
- **Input:** `e.code` action map with held/edge-triggered sets, blur cleanup, hidden-tab pause.
- **Audio:** lazily initialize WebAudio on user input; synthesized chiptune-style tones/noise
  for jump, ladder, barrel, mallet, hit, stage clear, Kong fall, reunion, and pause. Add mute.
- **Persistence:** high-score key `beatkong_hi`; no external services.
- **Test hooks:** plan `?testLevel=N` (stage 1–5), `?testRound=N`, and `?demo` for development;
  disable direct stage/round selection by default for release if the repo's existing pattern is
  retained.
- **Platform support:** desktop keyboard first; touch controls are out of scope for initial
  implementation unless project requirements change.

## 6. Implementation phases

- [x] **Phase 0 — Design**: gameplay loop and five stage plans agreed.
- [x] **Phase 1 — Core shell**: single-file HTML, canvas scaling, input, audio, state machine,
  title/pause/game-over screens, and HUD.
- [x] **Phase 2 — Climbing engine**: hero physics, girder/platform collision, ladders, jump,
  fall/death/restart, authored stage geometry.
- [x] **Phase 3 — Hazards**: Kong barrel launches, rolling/descending barrels, dancing flames,
  hit detection, score/lives, and stage clear flow.
- [x] **Phase 4 — Stage identity and challenge**: moving lifts, distinct five-stage layouts,
  mallet pickup/swing, progressive tuning and round scaling.
- [x] **Phase 5 — Finale and polish**: Kong fall, reunion heart/kiss, replay round loop, audio,
  high-score persistence, demo/test hooks, and visual polish.
- [ ] **Phase 6 — Verification**: keyboard playthrough, all stages/round transition, edge cases,
  browser console, resize behavior, and storage fallback.

## 7. Decisions taken so far

- 2026-12-06: Follow the repository's single-page canvas-game conventions.
- 2026-12-06: Plan five escalating stages, each with a top exit; rescue occurs only after stage 5.
- 2026-12-06: After rescue, play the Kong fall/reunion finale and restart at stage 1 with
  increased difficulty for the next round.
- 2026-12-06: Include barrels throughout; introduce dancing flames in stage 2, moving platforms
  in stage 3, and progressively more demanding jumps/route combinations thereafter.
- 2026-12-06: Treat the user-described “maze tool” as a limited-duration mallet/hammer, based
  on the original arcade mechanic; this terminology/interpretation awaits confirmation.
- 2026-12-06: Lower the hero jump and make fixed girders solid from below so jumps cannot
  bypass floors; preserve jump-on-top behavior for moving lifts.

## 8. Open questions / risks

- Confirm that “maze tool” means the classic mallet/hammer and that it should be a timed pickup
  with automatic close-range swings (the proposal above), rather than a separate tool mechanic.
  ANSWER: Yes the "maze tool" is the mallet, and it should be a timed pickup with automatic close-range swings.
- Confirm proposed 960×640 resolution versus matching the other side-scroller's 960×540 canvas.
  ANSWER: 960×640 is accepted.
- Fine-tune mallet duration, jump reach, barrel speed/spawn spacing, lift period, extra-life
  scoring, and round scaling through playtests; preserve a fair escape path at every point.
  ANSWER: After completing the full 5 stages the player will recover 1 life. The frequency of barrels will increase with each round. The mallet will last 7 seconds. we need to make sure that the player can always escape from any place and not dead ends are in the path. If the user falls from platform jumps it will die.
- Collision edge cases at ladder tops, moving-platform boarding, and hazards crossing ladder
  mouths can feel unfair; use consistent collision boxes, telegraphs, and safe landing zones.
  ANSWER: Accepted.
- Keep the finale short enough to celebrate without delaying the next round; let Enter skip
  only after the key Kong fall and reunion beats have registered.
  ANSWER: The finale can extend for a few seconds (10 or so...) depending the animation... once all the animation completes we will automatically re-start from stage 1.

## 9. Progress log

- 2026-12-06 — Phase 0 design approved; implemented `index.html` with the five-stage campaign,
  keyboard/platforming systems, hazards, mallet, scoring/lives, round scaling, and rescue finale.
- 2026-12-06 — Headless Chrome smoke check loaded `?testLevel=5&testRound=3` and rendered the
  stage-5 canvas, including HUD, princess, ladders, flames, moving lift, and player. Full manual
  keyboard campaign and browser/storage edge-case verification remain to be playtested.
- 2026-12-06 — Reduced jump impulse from `-420` to `-340` (about 55 px apex) and added
  underside collision/rebound for fixed girders; moving lifts remain one-way jumpable platforms.
  Headless Chrome rendered the elevator stage after the change; manual jump/ladder playtesting
  remains outstanding.
- 2026-12-06 — Follow-up tuning after obstacle-jump feedback: set impulse to `-380` (still
  capped by girder clearance), tightened barrel/flame collision cores, and scaled flame artwork
  to match its jumpable hit area. Headless Chrome rendered stage 2 after this change; manual
  obstacle-jump playtesting remains outstanding.
- 2026-12-06 — Added 140 ms jump buffering, 100 ms coyote time, a smaller inset player damage
  box, and tighter barrel/flame collision cores. Increased free-space jump impulse to `-410`
  (about 80 px apex, still below the 90 px floor spacing and blocked by girders). Updated
  obstacle-stage smoke render; manual timing/playability check remains outstanding.
- 2026-12-06 — Reserved the 0–55 px top strip for HUD content and moved Kong/nameplate into
  the gameplay area below it. Headless Chrome rendered stage 5 with the character fully clear
  of the HUD band.
- 2026-12-06 — Repositioned all five roof floors to y=130 and aligned Kong's feet to that
  shared rooftop. Rebalanced intermediate floors and stage 3/5 lift endpoints; all floor rows
  remain within the viewport and at least 90 px apart.
- 2026-12-06 — Replaced the blocky Kong placeholder with a layered, outlined pixel-art gorilla
  and reused its sprite/palette in the tumble animation. Moved the roof ladders in stages 2 and
  4 away from Kong so they no longer draw across his face/body.
- 2026-12-06 — Rebuilt stage 3 as a staggered elevator board: three required lifts, short
  jump-linked platforms, a final ladder/roof gap, two dancing flames, and a falling bouncer
  that passes through an aligned shaft and bounces on the central landing. Headless Chrome
  rendered the redesigned layout and initial bouncer; the full route still needs playtesting.

## 10. Design validation checklist

- [ ] Five authored stages are individually playable and clearly more challenging in order.
- [ ] Every gap, ladder, lift, and exit has a fair, reachable route; no softlocks.
- [ ] Stage 3's three lifts, staggered jumps, ladder, roof jump, flames, and falling bouncer
  can be completed fairly without unintended shortcuts or trapped routes.
- [ ] Jumping into fixed girders rebounds without passing through; ladders remain usable and
  moving lifts can still be jumped onto from below.
- [ ] Jumps reliably clear barrel and flame hitboxes on every floor, including beneath an
  overhead girder.
- [ ] Barrels and flames have readable motion and do not create unavoidable collisions.
- [ ] Mallet consistently squashes nearby barrels/flames only while active.
- [ ] Death costs one life and restarts only the current stage; game over/restart is clear.
- [ ] Stage 5 victory shows Kong's fall, hero/princess reunion, big heart, and kiss.
- [ ] Next round begins at stage 1, keeps run score/lives, and increases difficulty safely.
- [ ] High score persists; mute, pause, resize, and hidden-tab behavior work.
- [x] Developer test hooks cover each stage and at least one higher round.
