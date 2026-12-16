# Dragon Hunters — Game Design Proposal

**Status: implementation complete; production-build verification pending because Node.js/npm are unavailable in the current environment.** This document remains the gameplay specification.

Dragon Hunters is a single-page, turn-based dragon-collecting RPG with Pokémon-style
creature battles and a D&D-inspired journey of chance, treasure, upgrades, shops, and boss
encounters. The player chooses one of three fixed starter dragons, explores a 200-tile route
with virtual dice, builds a fragile dragon roster, and ultimately challenges the fifth-stage
Dragon Master. This document records the requested features and the answers already given. A
finite dragon catalogue follows; its names, personalities, skill sets, and visual seeds are
design proposals for review before artwork or gameplay implementation.

## 1. Design goals

- Make exploration the main activity: each run traverses a readable 200-tile board, with
  meaningful choices and varied tile events rather than a sequence of menus.
- Make every dragon encounter matter: dragons can be captured, upgraded, or permanently lost.
- Keep battles tactical but quick: choose one of three elemental skills per turn and read the
  opponent's element, defense, and stamina.
- Give players several ways to recover or improve (chests, enhancement tiles, milestone shops,
  and boss rewards) without making random outcomes decide the whole run.
- End the campaign with a demanding, celebratory Dragon Master finale that includes every dragon
  defeated during that run, even if a roster-cap choice declined its capture.
- Keep the first implementation within this repository's standalone one-page-game approach;
  do not add frameworks, external game assets, or network services.

## 2. Core loop and campaign structure

1. Start a run and choose one of three always-available starter dragons.
2. Roll the virtual dice. The result determines forward movement on the 200-tile route.
3. Resolve the tile where the dice land: empty, surprise chest, wild dragon fight, or enhancement.
   Unresolved guardians and bosses stop movement and force their fight when crossed.
4. Visit milestone shops, buy upgrades with gold, and prepare the roster for the next encounter.
5. Challenge periodic guardians and stage bosses. Capture eligible defeated dragons and continue
   into the next region.
6. Defeat the fifth-stage boss's full three-dragon team to become the Dragon Master.
7. Play the victory scene, then offer a new run.

### Five stages and boss milestones

Five stages of 40 tiles each make a 200-tile campaign and keep the fifth boss at tile 200. To
preserve the requested 20-tile boss cadence without making every checkpoint a full stage finale:

- Every 20th tile is a boss milestone.
- At tiles 20, 60, 100, 140, and 180, a **guardian** encounter blocks the route until defeated or
  withdrawn from; landing on or crossing its tile starts the fight.
- At tiles 40, 80, 120, 160, and 200, a **stage boss** blocks the route until defeated; landing on
  or crossing its tile starts the fight.
  For Stages 1–4, the boss selects one dragon randomly from the three strongest eligible
  unowned dragons in that stage. The player must win that fight to advance. At tile 200, the
  final boss uses all three strongest eligible unowned dragons in sequence; defeat all three to
  finish the campaign.
- Regions/stages are therefore tiles 1–40, 41–80, 81–120, 121–160, and 161–200.

Unresolved guardians and bosses intercept movement. If a roll would pass one, movement stops on
that landmark and starts its encounter. Withdrawing from a guardian lets the player continue from
its tile and bypasses that guardian for the rest of the run; withdrawing from a stage/final boss
returns the player to the stage start, and that boss remains mandatory. Stage advancement remains
locked until its stage boss is defeated.

### Virtual dice and tile resolution

- Roll the six-sided dice (1–6) and move that many positions forward. Ordinary tiles trigger only
  when landed on; unresolved, unbypassed guardians and bosses intercept movement when landed on or
  crossed.
- Each stage is a 40-position route. Once its boss is defeated, movement past the stage end wraps
  to the start of that stage and begins a new loop. An undefeated boss stops the player at its tile.
  The next stage does not open until its boss is defeated. Tile 200's boss is the final stage gate,
  not a wrap into another stage.
- Generate each ordinary tile's type once at the start of a run and keep it fixed for that run;
  the random dice roll determines ordinary events, while uncleared milestone gates intercept
  movement.
- Mark a tile resolved only after its event completes. On a later loop of that stage (including
  after a boss withdrawal resets the player to the stage start), resolved tiles are blank:
  landing on one shows Empty and allows a fresh dice roll, while unresolved, unbypassed tiles can
  still trigger their events. A shop is the exception and may be revisited once per new loop.
- If the player withdraws from an ordinary fight, leave that tile unresolved and immediately
  offer a new dice roll. Landing there again starts a new fight; the withdrawn attempt gives no
  capture/reward and the player's remaining stamina is retained.
- Ordinary tile distribution: **40% Empty, 25% Surprise, 25% Wild Dragon Fight, 10% Enhancement**.
  These probabilities do not apply to fixed shop/boss/guardian landmarks.
- Show the current stage, position, resolved/unresolved tile markers, and upcoming landmarks on
  the route map.

## 3. Tiles, rewards, and economy

### Ordinary tiles

- **Empty:** show “EMPTY” in a centered overlay for two seconds, then return to the route without
  input. The current roll ends at its landing tile.
- **Surprise:** present three closed chests in an overlay. The player chooses one; animate it
  opening and reveal its randomized reward. Non-upgrade prizes remain visible for at least four
  seconds before automatically returning to the route. The Enhance Tool instead opens the upgrade
  screen after its reveal. All three options are generated before selection, and the choice is
  irreversible.
- **Wild Dragon Fight:** select a wild dragon from the current stage's eligible pool. Winning
  captures it; losing permanently removes the player's active dragon from the roster.
- **Enhancement:** choose one owned dragon and one eligible quality/skill to upgrade. Show the
  exact before/after value and cap before confirming.

### Surprise chest contents

| Reward        | Proposed effect                                                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Empty         | No reward; continue.                                                                                                                                   |
| Win a Dragon  | Randomly add one dragon from the current stage's pool that is not already in the roster.                                                               |
| Lose a Dragon | Randomly remove one dragon from the roster. If it was the last dragon, the run ends.                                                                   |
| Power Up      | Add +10 stamina at the start of the next fight only.                                                                                                   |
| Power Down    | Subtract 10 stamina at the start of the next fight only; never reduce below 1.                                                                         |
| Enhance Tool  | Choose any roster dragon and increase one eligible skill or passive defense by the current stage's upgrade increment.                                      |
| Gold          | Gain 100 gold coins.                                                                                                                                   |
| Protection    | Gain one shield charge that reduces one incoming hit (initially proposed: by 10 damage); charges are consumed automatically, with a proposed cap of 3. |

Each reward type has equal probability: 1 in 8 (12.5%) per chest. Generate each chest
independently; duplicate results are allowed. If no unowned dragon remains in the stage pool,
replace Win a Dragon with Empty. A Win a Dragon reward is automatically accepted when roster space
is available; when the roster is full, show the encounter and decline it rather than requiring a
release choice. Select Win a Dragon uniformly from eligible unowned species and Lose a Dragon
uniformly from the current roster. When a Protection reward cannot be applied, show that result
without changing the roster. Chest rewards reveal and apply automatically except for the Enhance
Tool, which lets the player choose a roster dragon and eligible stat after the reveal.

### Shops and gold

- Each stage has one designated shop tile (proposed: the tenth tile within that stage). A shop
  can be visited once per stage loop, and only when the dice land on its tile. After defeating a
  boss and entering a new loop, or after withdrawing from a boss and returning to the stage start,
  landing on the shop tile again allows another visit.
- Proposed deterministic shop stock at every visit: **Skill Tonic** (stage-scaled increase to a
  selected skill, 50 gold), **Guard Sigil** (stage-scaled passive-defense increase, 50 gold), **Stamina Draught** (restore
  25% of selected dragon's maximum stamina, 40 gold, capped at max), and **Ward Charm** (one +10
  damage shield, 75 gold). Each offer can be bought once per visit; shield inventory caps at 3.
  These prices are first-pass tuning values, not separately approved balance targets.
- Fight victories also grant a uniformly random integer based on the defeated dragon's tier:
  Basic 1–100, Medium 101–500, Advanced 501–1,000. Assign the shared boundaries 100 and 500 to
  the lower tier so ranges do not overlap. Roll once on victory and show the reward; a withdrawn
  or lost fight grants no gold.
- Proposed buying rule: upgrades apply to one chosen dragon, respect the global 999 cap, and
  cannot be applied to a dragon no longer in the roster.
- Each stage has a defined pool of unique dragon species. Wild-fight and Win a Dragon selection
  randomly choose from that stage's pool after excluding species already in the player's roster.
  If the eligible pool is empty, a wild-fight tile resolves as Empty; a chest Win a Dragon
  resolves using its fallback described above.

Shop stock and prices are deterministic and visible. A visit is optional; leaving the shop does
not spend gold.

## 4. Dragons, collection, and run rules

### Starter choice and roster

- Begin every run with exactly one dragon, selected from the same three starter options. Give
  each a distinct element profile, strengths, weaknesses, and three usable skills; do not make
  one a strictly better choice.
- Wild dragons are added to the roster only after victory. A newly captured dragon joins at its
  full maximum stamina for the current stage; it does not replace a dragon automatically.
- Maintain a run collection ledger as well as the active roster. Record the starter, every
  species defeated by the player (even if a capture is declined), and each dragon gained from a
  chest. Releasing or losing a dragon removes it from the active roster but not from the ledger.
  The Dragon Master finale celebrates the ledger's dragons.
- A dragon species can appear in the player's roster only once. Ordinary wild opponents and
  Win a Dragon chest rewards are selected randomly from the current stage's dragon pool after
  removing all species already in the roster.
- Roster cap: six dragons. Regular capture screens allow releasing one owned dragon or declining
  the new dragon. A chest reward never silently discards/replaces a dragon; when the roster is full,
  its new-dragon reward is automatically declined.
- Let the player choose which owned dragon to use before each fight and between boss-team rounds.
  No mid-fight switching. Show a roster/collection index with owned dragons, their elements,
  tier, stats, and stamina.
- In ordinary fights, losing removes the chosen dragon permanently. If no dragons remain, the
  run ends. Winning captures the opponent, subject to the roster cap. A player may withdraw on
  their turn; the dragon survives, but the tile grants no capture or victory reward.

### Dragon lives, stamina, and recovery

The player's lives are the dragons in their roster. There is no separate heart or life counter.

- Start with exactly the chosen starter dragon. A Win a Dragon chest adds one random unowned
  dragon from the current stage's pool; a Lose a Dragon chest removes one random dragon from
  the roster. Ordinary fight defeat removes the dragon used in that fight. The run ends
  immediately whenever the roster becomes empty.
- Dragon stamina is battle health. Set each dragon's starting maximum from its current attack
  level: `maxStamina = 3 × highest skill power` (minimum 1), and recalculate it on stage-up. Skill
  and defense rating upgrades do not change current or maximum stamina. Three unmitigated
  maximum-power hits therefore deplete a full stamina bar at a stage boundary; elemental
  advantages can make it two hits, while defense/neutral matchups can take longer. Track current
  stamina between encounters so withdrawal never erases damage already taken.
- Victory restores the surviving player's dragon to full stamina after rewards. Withdrawal does
  not restore stamina; the dragon keeps its exact remaining stamina into its next encounter.
  Starting a new fight does not refill stamina. Restore the player's active dragon between each
  of the final boss's three bouts.
- A Power Up/Down chest adjusts the next fight's starting stamina by +10/−10, clamped between
  1 and that dragon's maximum stamina. The bonus is consumed on the next fight.

This roster-only life system, six-dragon cap, and win/withdraw stamina rules are accepted.

### In-game roster and encyclopedia

- Keep **Roster** and **Encyclopedia** actions available from the title/game UI. The roster view
  lists only currently owned dragons and shows a display-only average level (mean of the three
  skill powers and passive defense, rounded), every skill's current level, passive defense
  element/level, current and maximum stamina, shield charges, and Chronicle status. The displayed
  average is a convenience, not an additional combat stat. It is read-only during battle; choose
  an active dragon before combat and between final-boss bouts.
- The encyclopedia lists all 45 species, grouped/filterable by stage, with names, personalities,
  all three elemental skills and base levels, passive defense, stage/tier, and visual seed. For a
  dragon already owned, show its current upgraded levels alongside its base stage values. The
  encyclopedia is available even before a run begins.

### Dragon tiers and stat growth

- Basic dragon attack/defense ratings: requested range 1–10.
- Medium dragon ratings: requested range 10–50.
- Advanced dragon ratings: requested range 100–999; 999 is the absolute rating cap.
- Tier is assigned by the dragon's stage/species, not by trying to infer a tier from every
  intermediate rating. Use Basic for Stage 1, Medium for Stage 2, and Advanced for Stages 3–5.
  Ratings can cross numeric bands through the accepted stage scaling; 51–99 is not a separate
  tier.
- Skill and passive-defense upgrades improve the selected dragon's rating by stage: Stage 1 +1,
  Stage 2 +10, Stage 3 +50, Stage 4 +100, and Stage 5 +200. This applies to enhancement tiles,
  chest Enhance Tools, and the Skill Tonic/Guard Sigil shop items. Ratings still cap at 999.
  Stamina recovery is separate from rating upgrades. Numeric rating changes do not change a
  dragon's species/stage tier, and skill upgrades do not change current or maximum stamina.
- Gate wild dragon tiers by stage so the early route cannot randomly produce an unbeatable
  advanced dragon. Guardian and boss stats rise predictably by stage; the fifth-stage boss is
  the strongest encounter and respects the 999 cap.
- On each **non-final** stage-boss victory (Stages 1–4), apply the approved stage reference
  levels **5, 50, 150, 300, 500** to every dragon then in the roster (including a newly captured
  boss dragon). Multiply all three
  skill powers and defense rating by `nextStageReference / currentStageReference`, round to the
  nearest integer, and cap ratings at 999. Thus a Stage 1 Earth power 5 becomes 50 on entry to
  Stage 2.
- On a stage transition, first scale skill powers/defense, then recalculate each dragon's maximum
  stamina from its new highest skill power. Preserve current stamina percentage against the new
  maximum; removed dragons are not revived. The winning dragon is restored to full before the
  transition, and other dragons keep their relative stamina percentage.

## 5. Complete dragon catalogue

This first catalogue contains **45 unique species: nine available in each stage**. The first
three Stage 1 species are the fixed starter choices; all others may be selected for wild fights,
Win a Dragon chests, or boss encounters, subject to stage and roster rules. Each species appears
at most once in a player's roster.

Every dragon has exactly three named attack skills with three distinct elements selected from
Earth, Water, Fire, and Air, plus one passive defense affinity/rating. Skill names are flavor and
have no unlisted status effects. Ratings below are that species' base values in its stage; owned
dragons scale on a stage-boss victory using the formula above. Personality and visual seed are
art-direction inputs only, not mechanics.

| Stage | Rank band / reference                                        | Example highest skill → maximum stamina |
| ----- | ------------------------------------------------------------ | --------------------------------------: |
| 1     | Basic, 1–10 / 5                                              |                                   5 → 15 |
| 2     | Medium, 10–50 / 50                                           |                                  50 → 150 |
| 3     | Advanced, 100–999 / 150                                      |                                 190 → 570 |
| 4     | Advanced, 100–999 / 300                                      |                                400 → 1,200 |
| 5     | Advanced, 100–999 / 500 (boss skills reach up to 980)        |                                980 → 2,940 |

Rank unowned species in the active stage by the sum of their three skill ratings plus passive
defense rating; break ties by catalogue ID. Boss logic chooses uniformly among the top three.
Because each
stage has nine species and the roster cap is six, three eligible candidates always remain. Stage
bosses/guardians randomly choose one candidate; the final boss locks those three candidates at
fight start and battles all three in random order.

### Stage 1 — Verdant Hollow (Basic)

| ID    | Dragon / role                       | Skills (element, base power)                                         | Passive defense | Personality → visual seed                                                   |
| ----- | ----------------------------------- | -------------------------------------------------------------------- | --------------- | --------------------------------------------------------------------------- |
| S1-01 | **Mosswink** — Starter              | Root Tap (Earth 5); Dew Veil (Water 5); Breeze Peck (Air 4)          | Earth 5         | Gentle observer → round mossy body, leaf-frill ears, fern green             |
| S1-02 | **Cinderkip** — Starter             | Stone Pounce (Earth 4); Ember Claw (Fire 5); Updraft Rush (Air 5)    | Water 5         | Bold, impatient show-off → foxlike silhouette, ember tail, orange/cream     |
| S1-03 | **Rippletide** — Starter            | Ripple Snap (Water 5); Steam Flick (Fire 4); Moss Roll (Earth 5)     | Air 5           | Playful helper → otter-like body, fin crest, bright teal                    |
| S1-04 | **Pebblehorn** — Wild               | Quarry Bump (Earth 5); Coal Spit (Fire 4); Brook Ram (Water 5)       | Earth 5         | Patient and dependable → squat stone shell, tiny crystal horns, slate/green |
| S1-05 | **Reedwhisk** — Wild                | Reed Lash (Water 4); Gust Skip (Air 5); Root Snare (Earth 5)         | Water 4         | Curious collector → long whiskers, reed mane, pale green/blue               |
| S1-06 | **Sparkskip** — Wild                | Cinder Hop (Fire 5); Kite Dash (Air 5); Rain Pin (Water 4)           | Air 5           | Hyperactive and friendly → springy legs, spark freckles, yellow/cyan        |
| S1-07 | **Thornmaw** — High-rank candidate  | Briar Fang (Earth 9); Furnace Bite (Fire 8); Sky Rake (Air 8)        | Water 9         | Proud trail guardian → broad thorn mantle, amber eyes, deep green/rust      |
| S1-08 | **Ashenwing** — High-rank candidate | Ash Dive (Fire 9); Rain Needle (Water 8); Gale Fan (Air 9)           | Earth 8         | Dramatic tactician → swept-back ash wings, plume crest, charcoal/coral      |
| S1-09 | **Mireclaw** — High-rank candidate  | Bog Crusher (Earth 8); Undertow Coil (Water 9); Cinder Wink (Fire 8) | Air 10          | Quiet ambusher → low marsh shape, glowing eyes, mud brown/lime              |

### Stage 2 — Ember Crags (Medium)

| ID    | Dragon / role                         | Skills (element, base power)                                            | Passive defense | Personality → visual seed                                              |
| ----- | ------------------------------------- | ----------------------------------------------------------------------- | --------------- | ---------------------------------------------------------------------- |
| S2-01 | **Basaltide** — Wild                  | Basalt Roll (Earth 38); Lava Spit (Fire 40); Spring Jet (Water 39)      | Earth 40        | Steady and protective → layered basalt plates, cobalt seams            |
| S2-02 | **Fumefox** — Wild                    | Cinder Feint (Fire 41); Smoke Step (Air 38); Brine Snap (Water 40)      | Air 39          | Clever prankster → narrow fox mask, curling smoke tail, copper/blue    |
| S2-03 | **Cragwhistle** — Wild                | Ridge Ram (Earth 39); Thermal Cry (Air 42); Flame Pin (Fire 38)         | Water 41        | Boastful singer → tall horned head, wind-carved fins, ochre/sky blue   |
| S2-04 | **Searfin** — Wild                    | Magma Sweep (Fire 40); Undertow Dart (Water 42); Stonewake (Earth 39)   | Fire 40         | Competitive swimmer → blade fins, glowing belly, crimson/turquoise     |
| S2-05 | **Cobaltcoil** — Wild                 | Ore Twist (Earth 42); Cloud Lash (Air 40); Steam Burst (Water 43)       | Earth 42        | Patient puzzle-solver → coiled mineral rings, cobalt/silver            |
| S2-06 | **Kindlecrest** — Wild                | Torch Talon (Fire 43); Rain Arc (Water 40); Sky Spiral (Air 42)         | Water 41        | Brave but reckless → swept flame crest, long gliding wings, red/cream  |
| S2-07 | **Obsidrake** — High-rank candidate   | Obsidian Edge (Earth 48); Furnace Lance (Fire 49); Storm Wing (Air 47)  | Water 48        | Disciplined sentinel → angular black-glass armor, scarlet cracks       |
| S2-08 | **Pyrelume** — High-rank candidate    | Solar Flare (Fire 50); Tidal Mirror (Water 48); Stone Halo (Earth 49)   | Air 49          | Warm-hearted leader → radiant crown frill, gold/coral/blue             |
| S2-09 | **Tempesthorn** — High-rank candidate | Crag Break (Earth 49); Thunder Spiral (Air 50); Ember Torrent (Fire 48) | Earth 50        | Stoic challenger → double swept horns, storm cloud mane, charcoal/gold |

### Stage 3 — Tidal Ruins (Advanced)

| ID    | Dragon / role                            | Skills (element, base power)                                                | Passive defense | Personality → visual seed                                           |
| ----- | ---------------------------------------- | --------------------------------------------------------------------------- | --------------- | ------------------------------------------------------------------- |
| S3-01 | **Abyssalot** — Wild                     | Trench Pulse (Water 125); Coral Knuckle (Earth 130); Ember Pearl (Fire 120) | Water 128       | Thoughtful and reserved → deep-sea lantern spots, indigo/coral      |
| S3-02 | **Galeshard** — Wild                     | Sky Chisel (Air 132); Reef Crash (Water 126); Stone Current (Earth 130)     | Air 129         | Methodical scout → glassy wing blades, pale blue/white              |
| S3-03 | **Ruinmantle** — Wild                    | Temple Press (Earth 135); Monsoon Coil (Water 132); Ashen Arc (Fire 128)    | Earth 133       | Ancient and courteous → carved mask plates, jade/bronze             |
| S3-04 | **Siltwraith** — Wild                    | Silt Lance (Earth 128); Fog Spiral (Air 135); Brine Flare (Water 132)       | Water 130       | Shy illusionist → flowing veil fins, pearl gray/teal                |
| S3-05 | **Tideoracle** — Wild                    | Oracle Wave (Water 138); Cinder Script (Fire 132); Wind Rune (Air 136)      | Air 138         | Patient seer → ringed brow, floating rune scales, turquoise/violet  |
| S3-06 | **Emberkelp** — Wild                     | Kelp Furnace (Fire 140); Deep Root (Earth 135); Squall Bloom (Air 138)      | Fire 136        | Cheerful gardener → kelp fronds with ember tips, green/magenta      |
| S3-07 | **Monolithydra** — High-rank candidate   | Pillar Break (Earth 178); Tidal Hammer (Water 180); Skyquake (Air 175)      | Earth 180       | Formal and unyielding → towering slab silhouette, bronze/blue runes |
| S3-08 | **Stormreliquary** — High-rank candidate | Relic Flare (Fire 185); Cyclone Bell (Air 188); Floodgate (Water 182)       | Water 185       | Grand, theatrical protector → bell-shaped chest armor, violet/gold  |
| S3-09 | **Leviathorn** — High-rank candidate     | Abyss Crown (Water 190); Faultline (Earth 186); Solar Gust (Fire 184)       | Air 188         | Calm authority → long sea-serpent body, crown horns, navy/silver    |

### Stage 4 — Skyreach Range (Advanced)

| ID    | Dragon / role                           | Skills (element, base power)                                                | Passive defense | Personality → visual seed                                             |
| ----- | --------------------------------------- | --------------------------------------------------------------------------- | --------------- | --------------------------------------------------------------------- |
| S4-01 | **Cloudforge** — Wild                   | Cloud Anvil (Air 280); Peak Split (Earth 285); Rainfire (Water 275)         | Air 282         | Inventive tinkerer → compact forge chest, cloud puffs, steel/lavender |
| S4-02 | **Sunscar** — Wild                      | Solar Brand (Fire 290); Sky Needle (Air 285); Granite Sweep (Earth 280)     | Fire 288        | Proud but fair rival → sun-marked horns, long red/gold wings          |
| S4-03 | **Frostgale** — Wild                    | Hail Current (Water 280); Updraft Fang (Air 295); Cliffbreaker (Earth 285)  | Water 290       | Quiet and exacting → crystalline cheek fins, ice blue/slate           |
| S4-04 | **Quakeplume** — Wild                   | Ridgefall (Earth 300); Ash Plume (Fire 290); Jetstream (Air 295)            | Earth 298       | Fearless explorer → split feather-rock mantle, rust/teal              |
| S4-05 | **Raincinder** — Wild                   | Steam Crown (Water 298); Hearth Comet (Fire 300); Gale Thread (Air 290)     | Air 295         | Witty mediator → vapor mane, glowing rain beads, blue/orange          |
| S4-06 | **Aetherback** — Wild                   | Aether Roll (Air 305); Rootquake (Earth 300); Deep Ember (Water 295)        | Earth 302       | Loyal and steady → broad high-altitude shell, cloud white/green       |
| S4-07 | **Tempest Crown** — High-rank candidate | Crownbolt (Air 380); Thunderclap (Fire 375); Skyfall Stone (Earth 370)      | Water 380       | Commanding strategist → crown-shaped storm horns, midnight/gold       |
| S4-08 | **Worldspine** — High-rank candidate    | Continental Rise (Earth 390); Rain of Ages (Water 380); Sunbreak (Fire 385) | Earth 390       | Patient mountain sage → massive ridge-backed silhouette, granite/jade |
| S4-09 | **Valkyrift** — High-rank candidate     | Rift Talon (Air 400); Solar Rift (Fire 390); Tidal Rift (Water 395)         | Air 400         | Daring sky duelist → swept lance wings, white/indigo/coral            |

### Stage 5 — Elder Dragon Citadel (Advanced / final-boss pool)

| ID    | Dragon / role                            | Skills (element, base power)                                                  | Passive defense | Personality → visual seed                                                    |
| ----- | ---------------------------------------- | ----------------------------------------------------------------------------- | --------------- | ---------------------------------------------------------------------------- |
| S5-01 | **Dawnwarden** — Wild                    | First Light (Fire 480); Worldroot (Earth 470); Cloudrise (Air 475)            | Earth 480       | Merciful and resolute → sunrise crest, ivory/gold/leaf green                 |
| S5-02 | **Tideempress** — Wild                   | Imperial Tide (Water 500); Sky Veil (Air 490); Cinder Pearl (Fire 480)        | Water 500       | Regal, quietly kind → flowing crown fins, teal/rose gold                     |
| S5-03 | **Starforged** — Wild                    | Starfall Ore (Earth 510); Comet Gale (Air 500); Nova Flame (Fire 520)         | Air 510         | Curious cosmic scholar → star-speckled plates, violet/black/silver           |
| S5-04 | **Worldcurrent** — Wild                  | Mantle Wave (Earth 520); Deep Orbit (Water 510); Skyfire (Air 500)            | Earth 515       | Thoughtful and immense → continental shell with river lines, blue/green      |
| S5-05 | **Eclipsara** — Wild                     | Eclipse Arc (Fire 530); Moonwash (Water 520); Nightwind (Air 525)             | Fire 530        | Mysterious but compassionate → crescent horns, split light/dark palette      |
| S5-06 | **Aetherbloom** — Wild                   | Sky Garden (Air 540); Verdant Core (Earth 530); Rainflare (Water 520)         | Water 535       | Optimistic caretaker → petal-shaped wings, mint/cyan/violet                  |
| S5-07 | **Elder Pyraxis** — Final-boss candidate | Primordial Flame (Fire 950); Cinderworld (Earth 930); Solar Tempest (Air 940) | Fire 960        | Ancient, proud, tests worthy challengers → crown of living magma, black/gold |
| S5-08 | **Noxalume** — Final-boss candidate      | Abyssal Crown (Water 960); Starless Gale (Air 950); Voidstone (Earth 940)     | Air 970         | Silent, perceptive guardian → starless veil, luminous eyes, navy/silver      |
| S5-09 | **Aureliath** — Final-boss candidate     | Worldroot Nova (Earth 980); Celestial Tide (Water 960); Heavenfire (Fire 950) | Water 999       | Benevolent and unshakable → immense antlered silhouette, pearl/emerald/gold  |

The six non-candidate species in each stage provide wild/chest variety; boss candidates are still
part of that stage's unowned pool and can be selected by the top-three rule. If one is already
owned, another high-ranked unowned species fills its place. Wild fights and Win a Dragon results
choose uniformly from all eligible unowned species in the stage. The final boss's three opponents are
the locked top-three unowned Stage 5 species at battle start, not necessarily always S5-07–09.
Capture/release choices remain subject to the six-dragon roster cap. This catalogue is the full
initial species set; do not procedurally invent additional dragons during a run.

## 6. Battle design

### Turn flow

1. For a wild fight, randomly choose the opponent from the current stage's dragon pool after
   excluding every species already in the player's roster. The nine-species pool and six-dragon
   roster cap ensure at least three unowned candidates remain.
2. Show both dragons, current/max stamina, attack/defense ratings, elements, and any buffs or
   protection charges.
3. At the start of every player turn choose **Attack**, **Defend**, or **Withdraw**.
   - Attack: select one of the dragon's three named elemental skills for this turn.
   - Defend: give up the attack and use the dragon's passive defense element/rating. Proposed
     action bonus: double effective defense for this one incoming attack.
   - Withdraw: end the fight before the opponent acts; preserve the player's current stamina.
4. When the player attacks, the opponent chooses to attack (80% chance) or defend (20% chance).
   - If both attack, compare the player's selected skill element against the opponent's selected
     attack element; calculate adjusted power for both sides using the directional element cycle.
     The side with higher adjusted power has the upper hand and damages the other by the power
     difference (minimum 1). A tie between different attacks deals 1 damage to each; exact
     same-element, equal-power attacks cancel for 0 damage.
   - If the opponent defends, compare the player's attack element/power with the opponent's
     passive defense element/rating, including the Guard bonus.
5. If the player chooses Defend, the opponent attacks; compare the opponent's attack element
   with the player's passive defense element/rating and apply the Guard bonus.
6. Show both elements, matchup multipliers, adjusted power, which side had the upper hand, and
   final stamina damage in the combat log. Resolve shields, then update stamina.
7. On victory, restore the surviving player's dragon to full stamina and capture the defeated
   opponent if the player accepts and has roster space. On defeat, remove the player's dragon. A
   withdrawn ordinary-fight tile remains unresolved and can be encountered again; withdrawal
   gives no victory/capture reward.

Withdrawing is available only when the player's turn begins, before selecting an attack. It
ends that battle immediately; the opponent does not get an extra attack during the withdrawal.

There is no speed stat. The opponent AI should use its available skills and passive defense
without perfect counter-picking every turn. Withdraw is available on every fight turn; stamina
already lost is not restored just by starting another fight.

### Elements and damage

The four requested elements are Earth, Water, Fire, and Air. The listed strong-attack cycle is
directional:

| Element | Advantage (2×) | Disadvantage (0.5×) |
| ------- | -------------- | ------------------- |
| Earth   | Water          | Air                 |
| Water   | Fire           | Earth               |
| Fire    | Air            | Water               |
| Air     | Earth          | Fire                |

Matchups not listed above, including same-element matchups, are neutral (1×). These are the only
possible advantage/disadvantage relationships. Every dragon has three attack skills with three
different elements and one passive defense affinity/rating. Defend is a player-selected action
that uses that single passive defense affinity; it is not a fourth skill.

```text
if both attack:
  playerPower = playerSkillPower × matchup(playerSkillElement, enemySkillElement)
  enemyPower  = enemySkillPower  × matchup(enemySkillElement, playerSkillElement)
  compare adjusted powers; the higher side gets the upper hand and damages the other

if either defends:
  effectiveAttack = attackerSkillPower × matchup(attackerElement, defenderPassiveElement)
  effectiveDefense = passiveDefenseRating × matchup(defenderPassiveElement, attackerElement)
  if defender chose Guard: effectiveDefense *= 2
  damage = max(1, round(effectiveAttack - effectiveDefense))

if elements match and skill/defense ratings are equal: damage = 0
```

For attack-vs-attack, each skill is matched against the opposing skill's element: a listed
advantage multiplies that side's skill power by 2×; a disadvantage multiplies by 0.5×; neutral
matchups use 1×. Compare the two adjusted powers; the winner deals their rounded difference
(minimum 1 damage). If adjusted powers tie on different attacks, both take 1 damage; exact
same-element/equal-power attacks cancel for 0. The player's chosen skill and the opponent's
randomly chosen skill are both named in the combat log with their matchup multipliers, adjusted
powers, upper hand, and damage.

When a dragon defends, compare the attacker's skill element to the defender's passive defense
element and rating instead of to an attack skill. Apply the same directional multipliers and
Guard's 2× defense bonus. Exact same-element/equal-rating blocks deal 0; every other resolved hit
deals at least 1 after modifiers to prevent zero-damage loops. Log the attack element, passive
defense element/rating, multipliers, adjusted values, upper hand, and final stamina loss.

### Guardians, boss selection, and rewards

- At each guardian/stage-boss tile, rank the stage's unowned dragons by `sum(three skill powers) +
defense rating`. The boss candidates are the three highest-ranked eligible species. For
  guardians and Stages 1–4, select one of those three randomly; a victory captures that dragon.
- At tile 200, lock the three highest-ranked unowned Stage 5 dragons when the final boss begins.
  Fight all three sequentially in randomized order, restoring the active player's dragon to full
  stamina between bouts. Defeat all three to win; the roster can be changed between bouts.
  Each defeated opponent is recorded in the Chronicle. Capture into the active roster is subject
  to the same release-or-decline cap choice, and declining a capture does not block victory.
- The nine species in each stage pool and six-dragon roster cap guarantee at least three
  unowned stage species. If a capture would exceed the cap, allow the player to release one
  owned dragon or decline the capture. A captured boss dragon uses the defeated stage's power
  values before the next-stage scaling is applied.
- Withdrawing is allowed during guardians and bosses. Ordinary fight tiles remain unresolved
  and can be retried. Withdrawing from a guardian leaves the player at its tile, preserves the
  active dragon's current stamina, and bypasses that guardian for the rest of the run; it grants
  no victory reward or capture. Withdrawing from a stage/final boss returns the player to that
  stage's first tile and preserves roster, gold, upgrades, and current stamina. The entire boss
  encounter must be completed again on re-entry. Any previously won/captured boss opponents, gold,
  and other rewards remain because player resources are preserved. Rebuild the boss lineup from
  the current three strongest unowned stage dragons (so already-captured species are excluded).
  Already-resolved stage tiles are blank; unresolved tiles remain eligible. After withdrawal,
  offer a new dice roll.
- A Stage 1–4 boss victory awards gold, captures one winning boss dragon (subject to the cap
  rule), scales the whole roster to the next stage, and unlocks the next region. Guardian
  victories do not advance or scale the stage. The Stage 5 final victory does not scale further;
  it starts the Dragon Master finale.

## 7. Stages, presentation, and ending

Proposed region themes (visual names are placeholders):

| Stage | Tiles   | Region theme         | Encounter direction                                                                      |
| ----- | ------- | -------------------- | ---------------------------------------------------------------------------------------- |
| 1     | 1–40    | Verdant Hollow       | Teach movement, chests, basic fights, and first guardian.                                |
| 2     | 41–80   | Ember Crags          | Introduce fire-forward teams and meaningful shop purchases.                              |
| 3     | 81–120  | Tidal Ruins          | Mix water and earth defenses; add more enhancement opportunities.                        |
| 4     | 121–160 | Skyreach Range       | Combine stronger wild dragons with the final pre-endgame boss.                           |
| 5     | 161–200 | Elder Dragon Citadel | Advanced dragons, the most valuable rewards, and the final three-on-three boss sequence. |

The game should make exploration legible: a board/map shows the route, visited/current/future
tiles, stage gates, and shop/boss symbols. Each event gets a short title, readable outcome, and
one clear continue action. Provide a journal/collection screen for the active roster, Chronicle
of dragons defeated, bosses, tiles explored, and treasure found. Keep animations short enough
that repeated tile events do not slow the campaign.

### Dragon Master finale

After all three tile-200 boss dragons are defeated, stop normal play and show a short victory
cut-scene. The player avatar becomes the Dragon Master, celebrates with every dragon in the
Chronicle (including defeated species that were declined, released, or later lost), and receives
a clear “DRAGON MASTER” title. Include a brief result summary (tiles explored, dragons defeated/
captured, bosses defeated, gold earned). After the scene, offer a new run; do not silently erase
the completed-run result.

## 8. Controls and one-page game conventions

- Keyboard-first menu and combat navigation (arrows/WASD, Enter/Space to confirm, Esc to go
  back where safe); pointer/touch interaction should work for board, chest, roster, shop, and
  skill choices. Final key bindings can be agreed during implementation planning.
- Follow the repo's standalone game conventions: one `index.html` in this folder, inline CSS
  and JavaScript, vanilla browser APIs, canvas-rendered board/illustrations, and DOM overlays
  for menus and detailed choices. Use responsive scaling and include the project's touch-control
  treatment where it is useful; RPG menus must remain comfortably tappable.
- Use an explicit state machine such as `title`, `starterSelect`, `exploring`, `event`,
  `chestChoice`, `battle`, `shop`, `bossIntro`, `stageClear`, `victory`, `gameover`, and `paused`.
- Add concise synthesized audio cues and a mute option only if they improve clarity; avoid
  making audio the only way to understand a result.
- Do not save the active run. Refreshing the browser starts a new run, as approved. A high score
  may be saved locally under a game-specific key, with safe handling when browser storage is
  unavailable.
- No external assets, third-party runtime dependencies, accounts, or online features are
  required for the first version.

## 9. Decisions confirmed from review

- Campaign: full 200-tile release, five 40-tile stages; guardians at each stage's tile 20,
  stage bosses at tile 40. Final boss at tile 200 requires defeating all three dragons.
- Dice: d6 advances forward; ordinary tiles trigger only on landing, but unresolved guardian/boss
  landmarks intercept a roll that crosses them. Withdrawing from a guardian bypasses it for the
  run; withdrawing from a boss resets the player to the stage start and it remains mandatory. A
  stage wraps after its boss is defeated; stage advancement requires a boss victory. Passed-over
  ordinary tiles remain unresolved. Resolved tiles are blank on a later loop.
- Shops: one designated shop visit per stage loop; another visit is available after withdrawing
  from a stage/final boss and returning to the stage start. Only a landing on the shop tile opens it.
- Ordinary tiles: Empty 40%, Surprise 25%, Wild Dragon Fight 25%, Enhancement 10%. Each of the
  eight chest reward types has equal 1/8 odds; if its dragon reward has no eligible unowned
  dragon, replace it with Empty.
- Life and collection: no separate life counter; the roster is the player's lives. Start with a
  selected starter; zero dragons ends the run. Roster cap is six; at capacity the player can
  release one or decline a new dragon.
- Dragon selection: wild fights, Win a Dragon results, and boss encounters exclude dragons
  already in the roster. Boss/guardian opponents are randomly selected from the three strongest
  unowned stage dragons. Final boss locks and fights all three strongest unowned Stage 5 dragons.
- Run collection: maintain a Chronicle of the starter, all species defeated by the player, and
  chest-awarded dragons accepted into the roster; release/loss removes a dragon from the active
  roster but not this finale collection ledger.
- Interface: keep the owned-dragon roster and stage-filtered encyclopedia accessible during the
  run. Roster cards show each current skill/defense level, stamina, shield, and a derived average
  level; the encyclopedia shows all nine species per stage, with owned current values and base
  values together. Both are read-only reference views during combat.
- Combat: each dragon has three different-element attack skills and one passive single-element
  defense. Each turn allows Attack (choose a skill), Defend, or Withdraw. If both attack, compare
  the two skill elements and adjusted skill powers; if either defends, compare the incoming attack
  against the passive defense element/rating. Logs show the comparison and upper hand. Exact
  equal-element/equal-rating matches deal zero; all other damage calculations have a 1-damage
  floor. Victory restores stamina; withdrawal preserves it. Restore stamina between the three
  final-boss bouts. Defend doubles effective passive defense for that hit and is not a fourth skill.
- Progression: use stage references 5/50/150/300/500 and scale every roster dragon's skills and
  defense proportionally after Stage 1–4 boss wins, cap 999. Recalculate maximum stamina as
  three times the highest skill power; the final boss ends progression.
- Withdrawal: ordinary fight tiles remain unresolved and may be re-encountered. Withdrawing from
  a guardian bypasses it for the run and resumes rolling from its tile without victory rewards.
  Withdrawing from a stage/final boss returns to that stage's start, preserves
  roster/resources/stamina, and requires a full boss encounter on re-entry. Rebuild its opponents
  from the current strongest unowned dragons. Resolved tiles are blank; unresolved tiles remain
  eligible.
- Refresh and scope: a browser refresh starts a new run; do not autosave/resume active runs.
  The first release is the complete 200-tile campaign, not a smaller vertical slice.

### First-pass implementation values not specified in the answers

These values are written down to make the design implementable and remain tuning proposals for
review:

- Place the one shop landmark at local tile 10 of each stage; allow one visit per loop. (APPROVED)
- Use the four shop offers and prices in §3 (stage-scaled skill/defense increases at 50g each, stamina 25%/40g,
  shield +10/75g), once each per visit; cap shield charges at 3. (APPROVED)
- Enhancement tile/Enhance Tool increase one selected skill or defense by the stage increment
  (Stage 1 +1, Stage 2 +10, Stage 3 +50, Stage 4 +100, Stage 5 +200). A protection charge blocks
  10 damage. (APPROVED)
- Combat pacing: set maximum stamina to `3 × highest skill power` (minimum 1) when a dragon joins
  and after stage scaling; skill upgrades do not change current or maximum stamina. Preserve
  current-stamina percentage when max stamina changes at stage-up. (APPROVED)
- On a Defend turn, double effective passive defense for one incoming hit. Random selection among
  eligible dragons is uniform; boss choice is uniform among the three highest-ranked unowned species. (APPROVED)
- Award uniformly random fight gold on victory. Assign shared tier boundaries 100 and 500 to the
  lower tier: Basic 1–100, Medium 101–500, Advanced 501–1,000. (APPROVED)

## 10. Implementation gate and later integration

- [x] **Phase 0 — Design review:** review this updated document and dragon catalogue before coding.
- [x] **Phase 1 — Game shell:** create the standalone page, responsive layout, navigation,
      state flow, title screen, and starter selection.
- [x] **Phase 2 — Board and exploration:** implement the 200-tile stages, virtual-dice movement,
      milestone interception, wrap/withdraw handling, shop flow, and route display.
- [x] **Phase 3 — Dragons and battles:** implement the 45-species catalogue, stage pools,
      elemental combat, capture, permanent loss, and defeat/victory handling.
- [x] **Phase 4 — Rewards and progression:** chests, shops, gold, upgrades, shield charges,
      stage-gated pools, and roster management.
- [x] **Phase 5 — Campaign ending and polish:** stage/boss presentation, high-score persistence, audio,
      collection/journal, Dragon Master finale, accessibility, and responsive/touch polish.
- [ ] **Phase 6 — Verification:** validate movement and milestone edges, every tile/reward,
      battle math and stat caps, full campaign/fail states, high-score persistence fallback, resize/touch, and
      browser console errors.

The standalone page rendered successfully in the integrated browser for the route, roster,
encyclopedia, starter-selection, battle, chest, and shop views. `npm run build` could not run
because neither Node.js nor npm is installed in the current environment; production bundle and
end-to-end playthrough verification remain pending.

Project integration for this implementation adds Dragon Hunters to the arcade menu, Vite's
standalone-game copy list, the project game table, and the SVG preview artwork.

## 11. Decision and progress log

- 2026-12-14 — Created the original design proposal. Design only; no gameplay files or project
  integration were changed.
- 2026-12-14 — Integrated the user's answers on dice movement, stages/shops, chest probabilities,
  roster, combat, scaling, withdrawal, boss selection, refresh behavior, and first-release scope.
- 2026-12-14 — Added a 45-species catalogue with names, personalities, skill/defense values, and
  visual seeds for later UI art design. No gameplay implementation started.
- 2026-12-14 — Started the standalone page implementation and added the in-game roster and
  stage-filtered encyclopedia requirement. Play-loop code is being validated before completion.
- 2026-12-14 — Implemented the self-contained game page, roster/codex views, all five stages, and
  arcade-menu/build-copy integration. Browser view smoke checks passed; production build is
  blocked by the missing Node.js/npm toolchain.
- 2026-12-14 — Rebalanced stamina to three times each dragon's highest skill power, replacing
  fixed per-stage maxima so combat health tracks the dragon's current attack level.
- 2026-12-14 — Fixed zero-damage deadlocks: exact equal-element/equal-rating clashes still deal 0,
  while every other matchup now deals at least 1 after elemental and defense modifiers.
- 2026-12-14 — Updated battle resolution so attack skills are compared directly against the
  opponent's attack element when both attack; a defender's passive element is used only when a
  side chooses Defend. Combat logs now report multipliers, adjusted power, upper hand, and damage.
