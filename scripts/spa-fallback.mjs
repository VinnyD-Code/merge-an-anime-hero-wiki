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
