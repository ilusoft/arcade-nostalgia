# Arcade Nostalgia

Arcade Nostalgia is a small browser arcade: a Vite-powered menu for six original, self-contained HTML canvas games. Browse the illustrated game previews, read a quick description, and select a cabinet to open that game.

## Games

| Game | Genre | Folder |
| --- | --- | --- |
| Beat the Kong | Platformer | `beat-the-kong/` |
| Jungle Bullet | Run & gun | `jungle-bullet/` |
| PAC-MAZE | Maze chase | `pac-maze/` |
| Spectre | Space shooter | `spectre/` |
| SPY-RACE | Spy adventure | `spy-race/` |
| Neon Rivals — Super Fighter | Fighting | `super-fighter/` |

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

## Publish on the web

The app is prepared for static hosting, including GitHub Pages. Once a GitHub repository and Pages publishing workflow are configured:

1. Build the site with `npm run build`.
2. Publish the contents of `dist/` as the Pages artifact/site directory.

The Vite base path is relative (`./`), so the menu's assets and game links work both at a domain root and beneath a GitHub Pages project path. Each game is available at its folder URL relative to the site root (for example, `beat-the-kong/`) and is included in the output as `dist/beat-the-kong/index.html`. Repository creation and Pages workflow configuration are intentionally not part of this project setup yet.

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
├── vite.config.js         # Build config and game-folder copy step
└── package.json
```
