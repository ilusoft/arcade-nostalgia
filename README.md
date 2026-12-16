# Arcade Nostalgia

Arcade Nostalgia is a small browser arcade: a Vite-powered menu for seven original, self-contained HTML canvas games. Browse the illustrated game previews, read a quick description, and select a cabinet to open that game.

## Games

| Game | Genre | Folder |
| --- | --- | --- |
| Beat the Kong | Platformer | `beat-the-kong/` |
| Jungle Bullet | Run & gun | `jungle-bullet/` |
| PAC-MAZE | Maze chase | `pac-maze/` |
| Spectre | Space shooter | `spectre/` |
| SPY-RACE | Spy adventure | `spy-race/` |
| Neon Rivals — Super Fighter | Fighting | `super-fighter/` |
| Dragon Hunters | Creature RPG | `dragon-hunters/` |

The menu's SVG scene previews are original illustrations created for this project. Each game itself remains a standalone `index.html` and does not require a framework or external game assets.

## Requirements

- Node.js 18 or later
- npm (included with Node.js)

## Run locally

1. Clone or download this project and open a terminal in its root folder.
2. Install the development dependencies:

   ```sh
   npm install
   ```

3. Start the Vite development server:

   ```sh
   npm run dev
   ```

4. Open the local URL printed by Vite (usually <http://localhost:5173/>). Choose a game card to launch it. Stop the server with `Ctrl+C`.

## Production build and local preview

Create an optimized static site in `dist/`:

```sh
npm run build
```

Vite builds the menu and copies each standalone game folder into the build output. To serve and test the production build locally:

```sh
npm run preview
```

Open the URL printed by Vite Preview (usually <http://localhost:4173/>). The preview server is useful for checking the exact static files that will be published.

## Live site and GitHub Pages deployment

Arcade Nostalgia is hosted at **<https://ilusoft.github.io/arcade-nostalgia/>**.

The GitHub Actions workflow at `.github/workflows/static.yml` builds and deploys the site to GitHub Pages. It runs automatically when changes are pushed to `main`, and can also be started manually from the repository's **Actions** tab using **Deploy static content to Pages → Run workflow**. The workflow checks out the repository, sets up Node.js 20, runs `npm install` and `npm run build`, then publishes the generated `dist/` directory.

To publish a change, push or merge it to `main`; to redeploy manually, run the workflow from the Actions tab. The Vite base path is relative (`./`), so the menu assets and game links work beneath the GitHub Pages project URL. Each game is available at its folder URL relative to the site root (for example, `beat-the-kong/`) and is included in the build as `dist/beat-the-kong/index.html`.

## Project layout

```text
.
├── index.html             # Vite menu page
├── src/                   # Menu UI and styles
├── public/game-art/       # Illustrated game previews
├── beat-the-kong/         # Standalone game pages
├── jungle-bullet/
├── pac-maze/
├── spectre/
├── spy-race/
├── super-fighter/
├── dragon-hunters/         # Turn-based dragon RPG
├── vite.config.js         # Build config and game-folder copy step
└── package.json
```
