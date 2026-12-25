import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// BASE_PATH lets the same static build sit at a domain root (Cloudflare Pages,
// Grok Build) or under a GitHub Pages project path such as /repo-name/.
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  base,
  plugins: [react()],
});
