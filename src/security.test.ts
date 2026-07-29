import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const projectFile = (path: string) =>
  readFileSync(fileURLToPath(new URL(`../${path}`, import.meta.url)), "utf8");

describe("public-site security", () => {
  it("serves restrictive browser security headers", () => {
    const vercelConfig = JSON.parse(projectFile("vercel.json")) as {
      headers: Array<{
        headers: Array<{ key: string; value: string }>;
      }>;
    };
    const headers = Object.fromEntries(
      vercelConfig.headers[0].headers.map(({ key, value }) => [key, value]),
    );

    expect(headers["Content-Security-Policy"]).toContain("default-src 'self'");
    expect(headers["Content-Security-Policy"]).toContain("script-src 'self'");
    expect(headers["Content-Security-Policy"]).not.toContain(
      "script-src 'self' 'unsafe-inline'",
    );
    expect(headers["Content-Security-Policy"]).toContain(
      "frame-ancestors 'self' https://notion.so https://www.notion.so https://*.notion.site",
    );
    expect(headers["Permissions-Policy"]).toBeTruthy();
    expect(headers["Strict-Transport-Security"]).toBeTruthy();
  });

  it("contains configuration data without executable inline scripts", () => {
    const embedDirectory = fileURLToPath(
      new URL("../public/embed/", import.meta.url),
    );
    const embedFiles = readdirSync(embedDirectory).filter((filename) =>
      filename.endsWith(".html"),
    );

    for (const filename of embedFiles) {
      const content = projectFile(`public/embed/${filename}`);

      expect(content).toContain(
        '<script id="trace-config" type="application/json">',
      );
      expect(content).not.toContain("window.TRACE_CONFIG");
      expect(content.match(/<script\b/g)).toHaveLength(2);
    }
  });

  it("renders trace configuration as text rather than HTML", () => {
    const runner = projectFile("public/embed/trace-runner.js");

    expect(runner).toContain('"input").textContent = c.input');
    expect(runner).toContain('"tokens").replaceChildren(...tokens)');
    expect(runner).not.toContain('"stage").innerHTML');
    expect(runner).not.toContain('"tokens").innerHTML');
  });

  it("sandboxes same-origin visualisation frames", () => {
    const app = projectFile("src/App.tsx");
    expect(app).toContain('sandbox="allow-popups allow-scripts"');

    const publicDirectory = fileURLToPath(
      new URL("../public/", import.meta.url),
    );
    const routeDirectories = readdirSync(publicDirectory, {
      withFileTypes: true,
    }).filter((entry) => entry.isDirectory() && entry.name !== "embed");

    for (const directory of routeDirectories) {
      const wrapper = projectFile(`public/${directory.name}/index.html`);
      expect(wrapper).toContain('sandbox="allow-popups allow-scripts"');
      expect(wrapper).toContain('rel="stylesheet" href="/route.css"');
      expect(wrapper).not.toContain("<style>");
    }
  });
});
