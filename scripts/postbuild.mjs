/**
 * Post-build step for GitHub Pages.
 *
 * The site is a client-side React app, but Pages only serves real files, so a
 * direct hit on /privacy/ or /support/ (e.g. Apple's reviewer) would 404.
 * Copy the built index.html into each route folder so every URL returns 200,
 * and use it as 404.html so unknown paths still render the app.
 */
import { copyFileSync, mkdirSync } from "node:fs";

const OUT = "docs";
const ROUTES = ["privacy", "support"];

for (const route of ROUTES) {
  mkdirSync(`${OUT}/${route}`, { recursive: true });
  copyFileSync(`${OUT}/index.html`, `${OUT}/${route}/index.html`);
}
copyFileSync(`${OUT}/index.html`, `${OUT}/404.html`);
console.log(`postbuild: wrote ${ROUTES.map((r) => `/${r}/`).join(", ")} and 404.html`);
