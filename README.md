# Merge an Anime Guardian Wiki

A static fan wiki for the Roblox game **Merge an Anime Guardian**.
Live: https://vinnyd-code.github.io/merge-an-anime-guardian-wiki/

It only lists things a player can see in the game.

## Local

```bash
npm install
npm run dev
```

## Deploy

Build with `BASE_PATH=/merge-an-anime-guardian-wiki/ npm run build`, then push the
contents of `dist/` (plus an empty `.nojekyll`) to the `gh-pages` branch.
