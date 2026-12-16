import "./style.css";

const games = [
  {
    slug: "beat-the-kong",
    title: "Beat the Kong",
    eyebrow: "THE CLASSIC CLIMB",
    genre: "Platformer",
    palette: "kong",
    art: "kong.svg",
    description:
      "Race up the girders, dodge rolling barrels, and make it to the top for one very big rescue.",
    detail: "5 stages · precision platforming",
  },
  {
    slug: "jungle-bullet",
    title: "Jungle Bullet",
    eyebrow: "LOCK & LOAD",
    genre: "Run & gun",
    palette: "jungle",
    art: "jungle.svg",
    description:
      "Fight through a hostile jungle, collect firepower, and push your way to the bunker boss.",
    detail: "10 levels · escalating firepower",
  },
  {
    slug: "pac-maze",
    title: "PAC-MAZE",
    eyebrow: "ONE MORE LEVEL",
    genre: "Maze chase",
    palette: "maze",
    art: "maze.svg",
    description:
      "Clear the maze, outsmart the ghosts, and turn the chase around with a power pellet.",
    detail: "Endless levels · high-score chase",
  },
  {
    slug: "spectre",
    title: "Spectre",
    eyebrow: "DEFEND THE GALAXY",
    genre: "Space shooter",
    palette: "spectre",
    art: "spectre.svg",
    description:
      "Break enemy formations, dodge dive attacks, and rescue captured fighters for backup.",
    detail: "Formation attacks · dual-fighter mode",
  },
  {
    slug: "spy-race",
    title: "SPY-RACE",
    eyebrow: "OPERATION NIGHTFALL",
    genre: "Spy adventure",
    palette: "spy",
    art: "spy.svg",
    description:
      "Take the mission from high-speed pursuit to stealth infiltration and stop the Warden.",
    detail: "10 stages · a new kind of getaway",
  },
  {
    slug: "super-fighter",
    title: "Neon Rivals",
    eyebrow: "SUPER FIGHTER",
    genre: "Fighting",
    palette: "fighter",
    art: "fighter.svg",
    description:
      "Pick a contender, master their combos, and fight your way through a world-tour bracket.",
    detail: "11 fighters · 10 arenas · 1 champion",
  },
  {
    slug: "dragon-hunters",
    title: "Dragon Hunters",
    eyebrow: "TAME THE ELEMENTS",
    genre: "Creature RPG",
    palette: "dragon",
    art: "dragon.svg",
    description:
      "Explore a dangerous 200-tile route, collect elemental dragons, and challenge the five-stage boss gauntlet.",
    detail: "45 dragons · 5 stages · turn-based RPG",
  },
];

const app = document.querySelector("#app");
const baseUrl = import.meta.env.BASE_URL;

app.innerHTML = `
  <main class="arcade-shell">
    <header class="topbar">
      <a class="brand" href="${baseUrl}" aria-label="Arcade Nostalgia home">
        <span class="brand-mark" aria-hidden="true"><span></span><span></span><span></span></span>
        <span>ARCADE<span class="brand-light">NOSTALGIA</span></span>
      </a>
      <div class="topbar-note"><span class="live-dot"></span> THE ARCADE IS OPEN</div>
    </header>

    <section class="intro" aria-labelledby="page-title">
      <div class="intro-copy">
        <p class="kicker"><span class="kicker-line"></span> YOUR NEXT HIGH SCORE STARTS HERE</p>
        <h1 id="page-title">Pick your <span>Game.</span></h1>
        <p class="intro-text">Seven original arcade adventures. No tokens needed — just pick a cabinet and play.</p>
      </div>
      <div class="arcade-count" aria-label="Seven games available">
        <span class="count-number">07</span>
        <span class="count-caption">GAMES<br />ON THE FLOOR</span>
      </div>
    </section>

    <section class="game-grid" aria-label="Choose a game">
      ${games
        .map(
          (game, index) => `
        <a class="game-card" href="${baseUrl}${game.slug}/" style="--card-index: ${index}" aria-label="Play ${game.title}, ${game.genre}">
          <div class="game-art art-${game.palette}">
            <img src="${baseUrl}game-art/${game.art}" alt="${game.title} game scene preview" loading="${index < 3 ? "eager" : "lazy"}" />
            <span class="art-index">${String(index + 1).padStart(2, "0")}</span>
            <span class="art-play" aria-hidden="true">▶</span>
          </div>
          <div class="card-info">
            <div class="card-eyebrow">${game.eyebrow}</div>
            <div class="card-heading">
              <h2>${game.title}</h2>
              <span class="genre-tag">${game.genre}</span>
            </div>
            <p class="card-description">${game.description}</p>
            <div class="card-footer">
              <span>${game.detail}</span>
              <span class="play-link">PLAY <span aria-hidden="true">↗</span></span>
            </div>
          </div>
        </a>
      `,
        )
        .join("")}
    </section>

    <footer class="footer">
      <span>BUILT FOR THE LOVE OF ARCADE GAMES</span>
      <span>INSERT COIN <b>·</b> PRESS PLAY <b>·</b> REPEAT</span>
    </footer>
  </main>
`;
