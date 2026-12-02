/**
 * Test setup: jest-dom matchers, DOM cleanup between tests, and an
 * IntersectionObserver stub (jsdom has none; Framer Motion's whileInView needs it).
 */
import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal("IntersectionObserver", IntersectionObserverStub);

afterEach(() => cleanup());
