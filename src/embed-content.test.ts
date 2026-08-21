import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const embed = (filename: string) =>
  readFileSync(fileURLToPath(new URL(`../public/embed/${filename}`, import.meta.url)), "utf8");

function traceConfig(filename: string): Record<string, unknown> {
  const content = embed(filename);
  const match = content.match(
    /<script id="trace-config" type="application\/json">\s*(\{.*\})\s*<\/script>/s,
  );

  if (!match) {
    throw new Error(`Missing trace configuration in ${filename}`);
  }

  return JSON.parse(match[1]) as Record<string, unknown>;
}

describe("visualisation problem context", () => {
  it.each([
    [
      "zigzag-level-order.html",
      "https://leetcode.com/problems/binary-tree-zigzag-level-order/",
      "root = [3, 9, 20, null, null, 15, 7]",
      "[[3], [20, 9], [15, 7]]",
      "Deque",
    ],
    [
      "number-of-provinces-dfs.html",
      "https://leetcode.com/problems/number-of-provinces/",
      "isConnected = [[1, 1, 1, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 0, 0], [0, 0, 0, 1, 1], [0, 0, 0, 1, 1]]",
      "2 provinces",
      "Stack",
    ],
    [
      "network-delay-time.html",
      "https://leetcode.com/problems/network-delay-time/",
      "times = [[1, 2, 1], [2, 3, 1], [1, 4, 4], [3, 4, 1]], n = 4, k = 1",
      "3",
      "Min heap",
    ],
    ["number-of-islands.html", "https://leetcode.com/problems/number-of-islands/", 'grid = [["1", "1", "0"], ["1", "0", "0"], ["0", "0", "1"]]', "2", "Queue"],
    ["product-array-except-self.html", "https://leetcode.com/problems/product-of-array-except-self/", "nums = [2, 4, 6, 3]", "[72, 36, 24, 48]", "Prefix / suffix"],
    ["course-schedule.html", "https://leetcode.com/problems/course-schedule/", "numCourses = 4, prerequisites = [[1, 0], [2, 0], [3, 1], [3, 2]]", "True", "Queue"],
    ["course-schedule-ii.html", "https://leetcode.com/problems/course-schedule-ii/", "numCourses = 4, prerequisites = [[1, 0], [2, 0], [3, 1], [3, 2]]", "[0, 2, 1, 3]", "Queue"],
    [
      "graph-valid-tree.html",
      "https://leetcode.com/problems/graph-valid-tree/",
      "n = 6, edges = [[0, 1], [0, 2], [1, 3], [2, 3], [4, 5]]",
      "False",
      "Queue",
    ],
    ["path-with-minimum-effort.html", "https://leetcode.com/problems/path-with-minimum-effort/", "heights = [[1, 2, 2], [3, 8, 2], [5, 3, 5]]", "2", "Min heap"],
    [
      "swim-in-rising-water.html",
      "https://leetcode.com/problems/swim-in-rising-water/",
      "grid = [[0, 1, 2, 3, 4], [24, 23, 22, 21, 5], [12, 13, 14, 15, 16], [11, 17, 18, 19, 20], [10, 9, 8, 7, 6]]",
      "16",
      "Queue",
    ],
    [
      "shortest-path-binary-matrix.html",
      "https://leetcode.com/problems/shortest-path-in-binary-matrix/",
      "grid = [[0, 0, 1, 0, 0], [1, 0, 1, 0, 1], [0, 0, 0, 0, 0], [0, 1, 1, 1, 0], [0, 0, 0, 0, 0]]",
      "6",
      "Queue",
    ],
    [
      "find-path-exists-in-graph.html",
      "https://leetcode.com/problems/find-if-path-exists-in-graph/",
      "n = 6, edges = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4], [4, 5]], source = 0, destination = 5",
      "True",
      "Queue",
    ],
    [
      "minimum-health-to-reach-destination.html",
      "https://leetcode.com/problems/path-with-minimum-effort/",
      "n = 7, edges = [[0, 1, 4], [0, 2, 2], [1, 3, 6], [2, 3, 5], [2, 4, 8], [3, 5, 7], [4, 5, 3], [5, 6, 7]], source = 0, destination = 6",
      "7",
      "Queue",
    ],
    [
      "two-sum.html",
      "https://leetcode.com/problems/two-sum/",
      "nums = [4, 1, 9, 6, 3], target = 9",
      "[3, 4]",
      "Hash map",
    ],
    [
      "subarray-sum-equals-k.html",
      "https://leetcode.com/problems/subarray-sum-equals-k/",
      "nums = [2, -1, 1, 2], k = 2",
      "4 subarrays",
      "prefixSums",
    ],
  ])("shows a source, example, result, and working structure for %s", (
    filename,
    leetCodeUrl,
    input,
    output,
    structure,
  ) => {
    const content = embed(filename);
    const config = traceConfig(filename);

    expect(content).toContain(leetCodeUrl);
    expect(config.input).toBe(input);
    expect(config.output).toBe(output);
    expect(config.structure).toEqual(expect.stringContaining(structure));
  });

  const embedFiles = [
    "zigzag-level-order.html",
    "number-of-provinces-dfs.html",
    "network-delay-time.html",
    "number-of-islands.html",
    "product-array-except-self.html",
    "course-schedule.html",
    "course-schedule-ii.html",
    "graph-valid-tree.html",
    "path-with-minimum-effort.html",
    "swim-in-rising-water.html",
    "shortest-path-binary-matrix.html",
    "find-path-exists-in-graph.html",
    "minimum-health-to-reach-destination.html",
    "two-sum.html",
    "subarray-sum-equals-k.html",
  ];

  it.each(embedFiles)("uses the shared trace assets for %s", (filename) => {
    const content = embed(filename);

    expect(content).toContain('href="/embed/trace.css"');
    expect(content).toContain('src="/embed/trace-runner.js"');
    expect(content).toContain('<script id="trace-config" type="application/json">');
    expect(content).not.toContain("window.TRACE_CONFIG");
  });

  it("renders an optional Notion reference-code panel", () => {
    const content = embed("trace-runner.js");

    expect(content).toContain("Reference code from Notion");
    expect(content).toContain("reference-code");
    expect(content).toContain("highlightPython");
    expect(embed("trace.css")).toContain("white-space: pre");
  });

  it("does not present the custom health exercise as LeetCode 1631", () => {
    const content = embed("trace-runner.js");

    expect(content).toContain('"Minimum Health to Reach Destination": "Related LeetCode problem"');
  });

});
