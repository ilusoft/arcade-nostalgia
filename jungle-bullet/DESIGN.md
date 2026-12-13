# Jungle Bullet — Contra-like Jungle Shooter

Single-file browser game inspired by the classic arcade **Contra**. Side-scrolling hero
fighting through militia-controlled jungle, taking camps via boss fights, ending at the
final **BUNKER**.

Repo conventions (mirrors `Pac-maze/index.html` and `Spectre/index.html`):
- One `index.html` per game folder: inline `<style>` + one `<script>`, no build step, no
  dependencies, vanilla JS.
- `requestAnimationFrame` loop, `dt` clamped, canvas-drawn rendering, keyboard input
  (`e.code`), WebAudio sound effects, high score in `localStorage`, string state machine.

## 1. Concept

- Hero runs left→right through a scrolling jungle level (10 levels + final BUNKER).
- Enemies: militia guerrillas — grunts, runners, heavies, snipers.
- Each level ends at a **camp** → **boss fight** (camp commander / warlord / butcher).
- Level 10 ends at the **BUNKER** — final boss. Victory screen after it falls.
- Loot between/along levels: weapon upgrades, grenades, 1UP lives, a helper **Ranger Ally**.
- Lives-based play (no hero HP): death costs a life and restarts the level.

## 2. Controls

| Key | Action |
|---|---|
| ← / → (A / D) | Run left / right |
| ↑ / W / Space | Jump |
| Z / J / Ctrl... no — Z or J | Shoot (hold) |
| Q / E (rocket launcher) | Aim rockets up / down |
| X / K | Throw grenade |
| Enter / Space (on menus) | Start / resume |
| P / Esc | Pause |

## 3. Design decisions (logged)

- **Canvas 960×540**, 16:9, CSS-scaled to window (like Spectre's `fit()`).
- **Canvas-drawn HUD** (score, HI, level, lives, grenades, weapon) + DOM-free screens.
- **Side-scroller, not a beat-em-up**: auto-scroll is NOT used; hero runs at will and can
  retreat — simpler to tune, keeps boss arena readable.
- **World layout per level**: scroll zone that grows from ~3550px to ~6700px, with
  increasing enemy groups, platforms, and hazards, then a widening boss arena with
  level-scaled fortifications, platforms, and hazards.
- **Enemies spawn along the scroll zone** (pre-placed, deterministic-ish via `Math.random`);
  they activate when within ~700px of the hero.
- **Weapons** (Contra-style): Rifle → Shotgun → Machine Gun → Rocket Launcher.
  Pickups grant the upgrade (never worse than current).
- **Grenades**: throwable AOE, +3 per pickup, start each run with 3.
- **Helper ally**: sidekick Ranger that follows and fires at the nearest enemy. Pickup-grant,
  persists for the run. (Contra-style "aide".)
- **Lives**: 3 start; 1UP pickup and every 10,000 pts grants an extra life (max 8).
- **Scoring**: grunt 100, runner 150, heavy 300, sniper 250; boss per level 1000+.
- **Persistence**: `localStorage` key `junglebullet_hi`.
- **Audio**: WebAudio beeps/noise (shot, explosion, pickup, boss, etc.), mute button,
  lazily created on first input.
- **Art**: pixel-style sprites drawn on canvas (no external assets), layered parallax
  jungle (sky gradient, mountains, canopy, foreground vines), dark green/teal palette
  with neon accents.
- **Difficulty**: enemy hp/speed scale gently per level (see `levelDef`).
- **Boss pattern**: per-level boss with 2-3 phases (burst → spread → charge);
  final BUNKER boss has 3 phases + enraged final phase.
- **Double jump** (added 2026-12-05): pressing UP again near the top of the jump (vy<=150)
  triggers a second impulse (-620, vs base -680), one per airtime, resetting on landing.
  Apex reach ~120px base, ~223px with double jump — platforms lowered to 130-220px so they
  are reachable. Also useful for dodging bullets during boss fights.
- **Hazard routes and enemy jumps** (2026-12-05): each deterministic level layout adds
  8–17 ordinary platforms plus jump-crossing platforms over pits, swamps, thorn beds, and
  walls. Pits have no floor, swamp/thorns damage grounded characters, and walls block ground
  movement but can be jumped. Enemies now jump on a varied cadence, to follow a higher hero,
  and when approaching hazards.
- **Level and boss identity** (2026-12-05): all ten levels have distinct color palettes and
  a named boss with its own silhouette/style; level 10 remains the bunker mech finale.
- **Weapon payoff** (2026-12-05): shotgun pellets deal 2 each, machine-gun rounds 1.5,
  rockets deal 12 direct plus 12 splash at 1400px/s, fire every 0.6s, auto-aim at the
  nearest foe ahead, and accept Q/E tap-or-hold manual aim; grenades deal 8 in a 150px radius.
- **Late-campaign escalation**: levels 8–10 have arena reinforcements and tracking boss
  missiles that deal two stamina; the level 10 fortress boss returns for three increasingly
  strong core encounters, with additional bunker hideouts and defensive terrain.

## 4. Phases

- [x] **Phase 0 — Design doc** (this file)
- [x] **Phase 1 — Core engine**: HTML/CSS/canvas, loop, input, audio, state machine, HUD shell
- [x] **Phase 2 — World**: parallax jungle, terrain, platforms, camera, hero movement/jump
- [x] **Phase 3 — Combat**: enemies (grunt/runner/heavy/sniper), hero bullets, explosions, particles
- [x] **Phase 4 — Bosses**: camp intro, camp commander/warlord/butcher, final BUNKER boss, camp clear flow
- [x] **Phase 5 — Progression**: weapons, grenades, ally, lives, 10 levels + level-clear flow
- [x] **Phase 6 — Polish**: win/game-over screens, hi-score, tuning, testing, finalize this doc

## 5. Decisions taken so far

- 2026-12-05: Follow repo conventions (single file, vanilla JS, canvas, WebAudio).
- 2026-12-05: Scope = 10 levels + final BUNKER (user requirement: minimum 10 levels).
- 2026-12-05: Boss = camp takeover per level (user requirement: camps + boss fights).
- 2026-12-05: Helper aides = grenades + Ranger Ally (user requirement: helper grenades + aides).

## 6. Open questions / risks

- Enemy pathing: enemies make occasional character-specific jumps and react to hazards; they can land on platforms.
- Platforms: hero and enemies can land on generated platforms; hazard crossings are supported by raised routes.
- Mobile/touch: not required (Spectre is keyboard-only) — keyboard only.
- Boss arena collision: enemies cannot leave the arena; hero clamped to arena.

## 7. Progress log

- 2026-12-05 16:11 — Hero stamina system: default 3 stamina (2-3 hits), inv frames (1.2s) + hit flash + particles on each hit, fatal hit → death animation. Stamina pickups (+1 max, cap 6, full heal) at odd levels; max stamina persists across levels/deaths within a run. HUD stamina segment bar (green segments) below the SCORE.
- 2026-12-05 17:54 — Expanded the level generator with more seeded platforms and floor hazards, jump-required crossing routes, level-specific palettes, jumping enemies, ten boss visual identities, and higher shotgun/MG/rocket/grenade damage.
- 2026-12-05 19:46 — Rockets fly straight at 1400px/s, deal 12 direct + 12 splash damage, auto-aim at foes ahead, and support responsive tap/hold Q/E manual aim up to ±60°; the firing interval is now 0.6s.
- 2026-12-05 — Campaign routes and enemy rosters now grow per level; camps gain rising platforms/hazards, levels 8–10 add reinforcements and high-damage tracking missiles, and the level 10 bunker boss must be defeated in three core rounds.
- 2026-12-06 — Enemy spawn slots now span the full route with safer spacing; tougher late-level units can start on hazard-free platforms. Boss reinforcements choose reachable, hazard-free arena positions and avoid fortress hazards while moving; enemy separation and varied firing distances reduce clumping.
- 2026-12-06 — Level 8 and 9 bosses return once after defeat, with their reinforcement wave restored for the second encounter; the revived boss is labeled in the intro.

- 2026-12-05 16:00 — Hero death animation: tumbling spin + fade-out (capT 1.5s), white screen flash at impact, "K.O.!" text, particles, shake, dedicated SFX.die() sound.

- 2026-12-05 15:54 — Double jump added (base jump -680, double -620, one per airtime, resets on landing, particles + SFX cue). Platforms lowered to 130-220px.

- 2026-12-05 14:54 — Phase 0 done. Previous session died mid-planning (empty folder).
- 2026-12-05 15:05 — Phases 1-5 implemented in a single `index.html` (~760 lines):
  canvas 960x540, side-scrolling camera, parallax jungle, hero with run/jump/coyote,
  4 enemy types (grunt/runner/heavy/sniper), 4 weapons (rifle/shotgun/mg/rocket),
  grenades, Ranger Ally, per-level camp boss, final BUNKER OVERLORD boss, 10 levels,
  pickups, lives, hi-score in localStorage, DOM overlay screens, canvas HUD.
- 2026-12-05 15:10 — Verified title screen renders in browser (no console errors).
- 2026-12-05 15:12 — Phase 6 done. Browser-verified: title screen, LEVEL 1 intro banner,
  world rendering (parallax, trees, ground), HUD (score/hi/level/lives/grenades/weapon),
  and demo mode (`?demo` URL param auto-starts with simulated input) all work — no console errors.

## 8. Testing checklist

- Developer test start: `?testLevel=N` (1–10) skips directly to that level and grants its
  progression weapon tier. Toggle `TEST_LEVEL_MODE` in `index.html` to `false` before deployment.
- `?demo` remains available when test-level mode is disabled or no valid `testLevel` is given.

- [x] Title screen renders (console clean)
- [x] Demo mode (`?demo`) runs the game loop — hero runs, fires, world scrolls
- [ ] Manual playtest: run/jump/platforms, all 4 weapons, grenades, ally, all 4 enemy types
- [ ] Manual playtest: camp boss fights (levels 1, 4, 8) and final BUNKER OVERLORD (level 10)
- [ ] Manual playtest: pits/swamps/thorns/walls and platform crossings on early and late levels
- [ ] Manual playtest: verify enemy jumps, ten boss silhouettes/palettes, and upgraded weapon damage
- [ ] Manual playtest: death/restart, extra life, game over, win screen
- [ ] Verify localStorage hi-score persists across reloads
