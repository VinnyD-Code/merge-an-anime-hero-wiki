import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
const index = path.join(dist, "index.html");
if (!fs.existsSync(index)) {
  throw new Error("dist/index.html missing; run the Vite build first");
}
// GitHub Pages serves 404.html for unknown paths. Copying the app shell lets
// client routing open /heroes/aura and the other wiki pages on a static host.
fs.copyFileSync(index, path.join(dist, "404.html"));
console.log("Wrote dist/404.html for static-host routing");

// A real file per route, so direct links answer 200 instead of going through 404.html.
const wiki = JSON.parse(fs.readFileSync(path.resolve(dist, "..", "src/data/wiki.json"), "utf8"));
const routes = ["heroes", "summon", "stages", "guide", "codes", ...wiki.heroes.map((h) => `heroes/${h.id}`)];
// Both /name and /name/ must answer 200.
for (const route of routes) {
  fs.mkdirSync(path.join(dist, route), { recursive: true });
  fs.copyFileSync(index, path.join(dist, `${route}.html`));
  fs.copyFileSync(index, path.join(dist, route, "index.html"));
}
console.log(`Wrote ${routes.length} route pages`);
