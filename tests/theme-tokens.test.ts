import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

const sources = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? sources(path) : [path];
  });

it("defines every --sd-* colour the lessons use", () => {
  const code = ["app", "components"].flatMap(sources).filter((f) => f.endsWith(".tsx"));
  const used = new Set(code.flatMap((f) => readFileSync(f, "utf8").match(/(?<=var\()--sd-[a-z0-9-]+/g) ?? []));
  const css = readFileSync("app/globals.css", "utf8");

  const missing = [...used].filter((name) => !css.includes(`${name}:`)).sort();
  expect(used.size).toBeGreaterThan(0);
  expect(missing).toEqual([]);
});
