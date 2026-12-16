import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const gameFolders = [
  'beat-the-kong',
  'jungle-bullet',
  'pac-maze',
  'spectre',
  'spy-race',
  'super-fighter',
  'dragon-hunters',
];

function copyStandaloneGames() {
  return {
    name: 'copy-standalone-games',
    closeBundle() {
      const root = fileURLToPath(new URL('.', import.meta.url));
      const output = resolve(root, 'dist');
      mkdirSync(output, { recursive: true });

      for (const folder of gameFolders) {
        const source = resolve(root, folder);
        if (existsSync(source)) {
          cpSync(source, resolve(output, folder), { recursive: true });
        }
      }
    },
  };
}

export default defineConfig({
  // A relative base works both at a domain root and under GitHub Pages project paths.
  base: './',
  plugins: [copyStandaloneGames()],
});
