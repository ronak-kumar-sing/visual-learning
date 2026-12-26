import { cleanup } from "@testing-library/react";
import { MotionGlobalConfig } from "framer-motion";
import { afterEach, vi } from "vitest";

// Jump straight to the end state of every animation.
MotionGlobalConfig.skipAnimations = true;

// jsdom has no matchMedia; framer-motion reads it for "reduce motion".
vi.stubGlobal("matchMedia", (query: string) => ({
  matches: false,
  media: query,
  addEventListener: () => {},
  removeEventListener: () => {},
  addListener: () => {},
  removeListener: () => {},
}));

// Node and jsdom expose different storage globals. Give each suite a clean store.
const storage = new Map<string, string>();
vi.stubGlobal("localStorage", {
  getItem: (key: string) => storage.get(key) ?? null,
  setItem: (key: string, value: string) => storage.set(key, value),
  clear: () => storage.clear(),
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});
