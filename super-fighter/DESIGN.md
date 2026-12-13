# Super Fighter — Neon Rivals

## Game brief

**Neon Rivals** is an original, single-screen arcade fighting game for the browser. It takes
inspiration from the broad genre conventions of classic 2D fighters—readable silhouettes,
distinct move sets, directional inputs, hit confirms, combos, dramatic rounds, and memorable
arenas—without using Street Fighter characters, names, stages, art, or audio. One player faces
a CPU rival through a ten-bout world tour. Each bout is best-of-three. The goal is immediate,
responsive fun: move easily, learn a fighter's signature actions, confirm a hit into a combo,
and turn a well-timed power-up into a comeback.

## Core play loop

1. Choose one of eleven original fighters in the pre-fight screen; the ten other fighters become
   shuffled CPU opponents, one per bout, and get more aggressive over the tour.
2. Read the rival's spacing and telegraphed intent, then walk, jump, guard, or attack.
3. Confirm a light hit into a special or a short directional command to build a combo. A
   combo meter, hit sparks, impact pause, and escalating sound pitches reward clean timing.
4. Collect a briefly appearing arena power-up when it is safe to do so; use its temporary
   advantage to control space or extend pressure.
5. Win two rounds to advance to the next rival and a different arena. Defeat all ten rivals to
   win the tour; losing two rounds in a bout ends the run.

## Fighters and mastery

Fighters are distinct original characters with different silhouettes, palettes, speeds, reach,
and move timings. All attacks are represented as readable, stylized martial-arts or fantasy
weapon motions. Each selection card shows the fighter's represented country/region, a short
technique description, weapon/loadout, stats, and named signature move.

| Fighter | Origin / represented style | Technique and equipment | Signature move |
|---|---|---|---|
| **Kira Volt** | Thailand · Muay Thai / kickboxing | Eight-limb striking; no weapon | **Eight-Point Rush** |
| **Mako Rook** | Egypt · Tahtib | Rhythmic staff feints and sweeping strikes; training staff | **Reed Cyclone** |
| **Sable Nyx** | China · Wushu | Circular footwork and flowing weapon patterns; stylized chain whip | **Jade Comet** |
| **Marcus Hale** | United States · boxing | Slips, jabs, footwork, and counters; boxing gloves | **Cross Counter** |
| **Reina Sol** | Mexico · lucha libre | Acrobatic evasions and non-graphic ring throws | **Solar Driver** |
| **Hana Mori** | Japan · jujutsu | Balance breaks, evasions, and close-range counters | **Aiki Turn** |
| **Akari Kage** | Japan · samurai / kenjutsu | Fictional arcade swordswoman; stylized practice katana | **Moon Draw** |
| **Daichi Sumo** | Japan · sumo | Grounded stance, palm strikes, and forward pushes | **Thunder Tachi-ai** |
| **Bia Nascimento** | Brazil · capoeira | Ginga, spinning kicks, and evasive low movement | **Roda Cyclone** |
| **Marek Vistula** | Poland · pro-wrestling showman | Fictional sports-entertainment persona and crowd-pleasing grapples | **Vistula Crash** |
| **Aiko Tanaka** | Okinawa, Japan · karate | Direct punches and disciplined blocks | **Rising Palm** |

The player picks a fighter once per run. Every other roster member appears exactly once as an
opponent in a shuffled ten-bout order; each bout has its own authored arena. Rival AI has simple,
fair behaviors—approach, defend, punish recovery, and occasionally use a signature move—with
visible anticipation rather than frame-perfect reactions. Its aggression rises gradually across
the tour. Round wins reset between bouts; score and the player's chosen fighter persist.

**Cultural accuracy note:** karate developed in Okinawa (Japan) and has historical Chinese
martial-arts influences; it is not a Chinese-origin style. Sumo is Japanese. Muay Thai is
Thailand's distinct striking art rather than a synonym for all kickboxing. The Polish pro-wrestling
character is a fictional entertainment performer, not a traditional Polish martial art or a
portrayal affiliated with WWE.

## Controls and responsive feel

Keyboard-first, with a visible control legend and no required multi-key dexterity for basic play.

| Input | Action |
|---|---|
| A / D or ← / → | Move left / right |
| W or ↑ | Jump |
| S or ↓ | Crouch / low guard |
| J | Light hand strike |
| K | Heavy hand strike |
| U | Short, close-range low kick |
| I | Longer-range kick |
| L | Signature special |
| Hold away from opponent | Guard |
| Enter | Start / confirm / next bout |
| P / Esc | Pause / resume |

The facing direction is automatic: fighters turn toward each other on the ground, while the
last movement direction is preserved in the air. Buffer attack presses briefly through recovery
and jump startup. Movement accelerates quickly, has a distinct jump arc, and stops without
sliding. Attacks have clear startup, active, and recovery phases; hits apply a small hit-stop
and shake, but the simulation remains deterministic and the controls remain available. The
canvas scales to fit, and mapped keys prevent page scrolling. Clear held inputs on blur and
pause on hidden tabs.

## Combat, combos, and balance

- Each fighter has health, two hand strikes (J/K), two visibly animated leg kicks (U/I), a
  signature special (L), jump, crouch, and guard. U is a quick, short-reach low kick; I is a
  slower, longer-reach kick. Their hitboxes, timing, impact cues, and leg poses differ from the
  hand punches. The CPU can use both kicks too.
- Light attacks start quickly; heavy attacks hit harder but recover longer. Specials express
  the fighter's identity and consume a small, regenerating energy meter.
- A connected attack can confirm into another buffered attack during its cancel window. Jump
  and airborne hand/kick attacks can be part of a fighter-specific combo sequence.
- Every fighter has a distinct ordered combo, displayed on their selection card. Complete its
  steps as landed hits in order to multiply the **finisher's** damage: **×2** when each step is
  within that fighter's listed combo window, or **×4** when every step lands within the tighter
  perfect window. The timing window differs by fighter. Blocked hits, shielded hits, and missed
  attacks do not count as landed combo steps; multipliers never amplify chip damage.
- Combo display counts hits and shows chain scaling plus the active ×2/×4 reward. Ordinary
  chain damage scales down over long strings so a single opening does not decide the round.
- Block reduces damage and pushback; it does not make the player invulnerable. Whiffed heavy
  attacks and specials are punishable. Attacks cannot hit from outside their visible range.
- A round ends at zero health or a short timer; if time expires, the higher-health fighter wins.
  Best of three, with a brief round reset and no health carryover.
- One power-up spawns at a marked, neutral point during each round after a readable warning.
  Pickups are optional, disappear quickly, and alternate between **Overdrive** (temporary
  special-energy refill and faster regeneration) and **Guard Core** (one-hit shield). The
  next-round pickup type is visible in the HUD; a pickup never guarantees a win.
- Score rewards round wins, clean combos, and tournament completion. Persist only the high
  score; do not persist fighter power or other gameplay advantages.

## Tournament and arenas

Ten authored bouts form an arcade world tour. Every fight has a unique, non-scrolling arena:

1. **Bangkok Night Market** — saturated signs, wet pavement, hanging lights, and rain.
2. **Beijing Wushu Court** — sunlit stone courtyard, banners, and drifting dust.
3. **Okinawa Moon Pier** — moonlit waterfront, paper lights, and rippling water.
4. **Brooklyn Fight Club** — brick gym walls, overhead spotlights, and ring ropes.
5. **Arena Sol** — colorful lucha arena, arched stands, crowd silhouettes, and ropes.
6. **Kyoto Lantern Dojo** — shrine gate, dark cedars, lantern light, and drifting petals.
7. **Grand Sumo Hall** — timber beams, hanging match banners, and a raised dohyo.
8. **Salvador Roda** — sunset hills, palms, and a marked roda circle.
9. **Warsaw Vistula Arena** — winter city silhouettes, steel lights, banners, and falling snow.
10. **Cairo Lantern Court** — desert sunset, pyramid silhouettes, palms, and lanterns.

Background art is procedural canvas illustration with layered silhouettes, subtle parallax,
and foreground accents kept outside the playable ground plane and HUD. Stage palettes and
ambient motion change, but fighters, health bars, and pickup cues retain strong contrast. The
CPU roster is shuffled per run and excludes the player's fighter; each of its ten opponents maps
to one arena in the authored tour order.

## Visual and sound direction

- 960×540 logical canvas, pixel-crisp scaling, dark arena frame, bright arcade HUD, oversized
  names and health bars. Use a new visual identity and avoid recognizable franchise styling.
- Draw fighters from reusable procedural shapes with idle breathing, walk, jump, crouch, hit,
  guard, separate hand/leg attack poses, and individual signature moves. Distinct weapon props
  and color blocking make matchups legible.
- Strong anticipation pose, contact spark, brief hit-stop, recoil, and recovery pose make each
  move readable even without sound. Add small combo text and restrained screen shake.
- WebAudio-generated original effects: soft arena bed, movement swishes, differentiated hand/kick
  impacts, signature and combo-tier cues, pickup chime, guard clang, round sting, and win/lose fanfare.
  Initialize audio after a user gesture; include a mute control and avoid external audio files.
- Accessibility: sound is never the only combat cue. Keep text readable and provide mute.

## Technical scope and architecture

- `/super-fighter/index.html` is one self-contained HTML file with inline CSS and vanilla JS;
  no dependencies, server API, or build step.
- Canvas renders gameplay. A compact DOM overlay handles title, fighter selection, pause,
  round/tournament results, and restart. Responsive scaling preserves the 16:9 arena.
- Use a `requestAnimationFrame` loop with clamped delta time, fixed logical coordinates,
  keyboard edge/held input sets, and an explicit state machine: `title`, `select`, `intro`,
  `playing`, `roundEnd`, `boutEnd`, `paused`, `victory`, `gameover`.
- Separate fighter definitions, combat data, update/collision logic, stage rendering, audio,
  and UI helpers inside the single script for maintainability.
- Save `superfighter_hi` in localStorage defensively; the game must still run if storage fails.
- Desktop keyboard is the initial target. Touch controls, online play, character unlocks,
  external assets, and multiplayer are out of scope for the first version.

## Implementation and acceptance checklist

- [x] Design completed before gameplay implementation.
- [x] Single-page title, fighter selection, fight, pause, win, and game-over flows are implemented.
- [x] Eleven selectable original fighters show origin, technique, weapon/loadout, stats, and move.
- [x] Movement, jump, facing, guard, attack phases, hit detection, damage, and round reset work.
- [x] Distinct short/long kicks, air attacks, fighter-specific combos, and timed ×2/×4 finishers
  are playable and shown on fighter cards.
- [x] Signature moves, energy, and combo hit/timing feedback are playable and readable.
- [x] A temporary power-up can be collected and makes a noticeable, balanced difference.
- [x] Ten different authored backgrounds appear across a complete tournament run.
- [x] Synthesized SFX, mute toggle, and first-input audio initialization work without assets.
- [x] Keyboard works without page scrolling; resize, blur, pause, and hidden-tab behavior are safe.
- [x] High score persists where available; local static file opens without a build step.
- [ ] Verify title, fighter selection, a live match, round transition, and results in a browser;
  manually check movement/combo/audio feel because automated checks cannot judge responsiveness.

## Design decisions

- **Originality:** “Street Fighters” is treated as a genre reference, not a request to copy
  protected characters or assets. This game uses original fighters, move names, stages, and
  synthesized sounds.
- **Scope:** deliver one local keyboard-versus-CPU arcade experience with an 11-character roster
  and 10-bout tour, not a full frame-data simulator or online fighter.
- **Feedback priority:** responsive movement, consistent hitboxes, legible attack phases,
  differentiated sound, and smooth animation take priority over roster/campaign breadth.
