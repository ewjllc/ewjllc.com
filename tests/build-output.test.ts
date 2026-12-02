/**
 * Build-output tests: assert the committed docs/ folder is a valid GitHub Pages site.
 * docs/ is committed build output, so these catch a missing CNAME, a missing route
 * folder (which would 404 for Apple's reviewer), or a broken asset reference.
 * Run `npm run build` first; CI does.
 */
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";

const read = (p: string) => readFileSync(`docs/${p}`, "utf8");

describe("docs/ is a valid GitHub Pages site", () => {
  // TEMPORARY (issue 10): the custom domain is removed for one merge so GitHub Pages re-runs its
  // domain check and requests the HTTPS certificate. The follow-up PR reverts this assertion.
  it("has no custom domain CNAME while the domain is being re-registered", () => {
    expect(existsSync("docs/CNAME")).toBe(false);
  });

  it("has .nojekyll so Pages does not process the build output", () => {
    expect(existsSync("docs/.nojekyll")).toBe(true);
  });

  it.each(["index.html", "privacy/index.html", "support/index.html", "404.html"])(
    "%s exists and mounts the app",
    (file) => {
      expect(read(file)).toContain('<div id="root">');
    },
  );

  it("references only assets that exist", () => {
    const refs = [...read("index.html").matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(
      (m) => m[1],
    );
    expect(refs.length).toBeGreaterThan(0);
    for (const ref of refs) expect(existsSync(`docs${ref}`), ref).toBe(true);
  });

  it("does not leak dev-server references", () => {
    expect(read("index.html")).not.toMatch(/localhost|\/src\/main\.tsx/);
  });
});
