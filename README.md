# Merge an Anime Guardian Wiki

A free static wiki for the Roblox game **Merge an Anime Guardian**. The site is plain HTML, CSS, and JavaScript. It needs no server, database, or paid host.

Game numbers are parsed from `data/Config.luau` at build time.

## Free GitHub Pages

1. Push this repo to GitHub and open **Settings → Pages**. Set **Source** to **GitHub Actions**.
2. Open **Actions** and run **Deploy GitHub Pages**, or push to `main`. The workflow builds with `BASE_PATH=/your-repo-name/`.
3. Open the Pages URL it prints. For a root site such as `username.github.io`, run the workflow with `base_path` set to `/`.

## Free Cloudflare Pages

1. In Cloudflare, create a Pages project from this repo.
2. Set the build command to `npm run build` and the output folder to `dist`. Leave `BASE_PATH` unset so the site is served from `/`.
3. Deploy. `public/_redirects` sends every path back to the app, so hero pages keep working on refresh.

## Local

```bash
npm install
npm run dev
```
