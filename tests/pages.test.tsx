/** Component tests: each route renders the content Apple's reviewers and users need to find. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "../src/App";
import { SITE } from "../src/site";

/** Render the app as if the browser had loaded `path`. */
function renderAt(path: string) {
  window.history.pushState({}, "", path);
  return render(<App />);
}

describe("routing", () => {
  it("renders the landing page at /", () => {
    renderAt("/");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/learning personal/i);
  });

  it("renders the privacy policy at /privacy/ (trailing slash)", () => {
    renderAt("/privacy/");
    expect(screen.getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeInTheDocument();
  });

  it("renders the support page at /support", () => {
    renderAt("/support");
    expect(screen.getByRole("heading", { level: 1, name: "Support" })).toBeInTheDocument();
  });

  it("falls back to the landing page for unknown paths", () => {
    renderAt("/does-not-exist/");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/learning personal/i);
  });
});

describe("company details", () => {
  it("shows the legal name in the nav and footer", () => {
    renderAt("/");
    expect(screen.getAllByText(new RegExp(SITE.legalName)).length).toBeGreaterThanOrEqual(2);
  });

  it("links the Promptuary card to promptuary.school", () => {
    renderAt("/");
    const links = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(links).toContain("https://promptuary.school");
  });

  it("exposes a mailto link to the support address on every page", () => {
    for (const path of ["/", "/privacy/", "/support/"]) {
      const { unmount } = renderAt(path);
      const mailto = screen
        .getAllByRole("link")
        .map((a) => a.getAttribute("href"))
        .filter((h) => h?.startsWith("mailto:"));
      expect(mailto, path).toContain(`mailto:${SITE.supportEmail}`);
      unmount();
    }
  });

  it("links to the privacy and support pages from the nav", () => {
    renderAt("/");
    const links = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(links).toEqual(expect.arrayContaining(["/privacy/", "/support/"]));
  });
});

describe("interaction states", () => {
  it("gives every link an accessible name and keeps it keyboard-focusable", () => {
    for (const path of ["/", "/privacy/", "/support/"]) {
      const { unmount } = renderAt(path);
      for (const link of screen.getAllByRole("link")) {
        expect(link, `${path} ${link.outerHTML}`).toHaveAccessibleName();
        expect(link).not.toHaveAttribute("tabindex", "-1");
        link.focus();
        expect(link).toHaveFocus();
      }
      unmount();
    }
  });

  it("keeps the decorative card arrow out of the Promptuary link's accessible name", () => {
    renderAt("/");
    const card = screen.getByRole("link", { name: /Promptuary.*promptuary\.school$/s });
    expect(card).toBeInTheDocument();
    expect(card).not.toHaveAccessibleName(/→/);
  });

  it("defines one shared focus-visible ring and a reduced-motion override", () => {
    const css = readFileSync(resolve(__dirname, "../src/index.css"), "utf8");
    expect(css).toMatch(/:focus-visible\s*{[^}]*outline:\s*2px solid var\(--color-focus\)/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*\.card-link/);
  });
});
