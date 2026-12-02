import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

/** Vitest config: jsdom for component tests, plus node-side build-output checks. */
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.{ts,tsx}"],
  },
});
