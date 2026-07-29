import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const source = readFileSync(fileURLToPath(new URL("./App.tsx", import.meta.url)), "utf8");

describe("Vercel Analytics", () => {
  it("mounts the React analytics component once", () => {
    expect(source).toContain('import { Analytics } from "@vercel/analytics/react"');
    expect(source.match(/<Analytics\s*\/>/g)).toHaveLength(1);
  });

  it("tracks direct embeds without double-counting library routes", () => {
    const runner = readFileSync(fileURLToPath(new URL("../public/embed/trace-runner.js", import.meta.url)), "utf8");

    expect(runner).toContain("window.top === window.self");
    expect(runner).toContain('/_vercel/insights/script.js');
  });
});
