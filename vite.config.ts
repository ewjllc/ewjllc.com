import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Vite config for ewjllc.com.
 *
 * GitHub Pages (branch deploy) can only publish `/` or `/docs`, so the build
 * writes straight to `docs/`. The site is served from the custom-domain root,
 * so no `base` path is needed.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { outDir: "docs", emptyOutDir: true },
});
