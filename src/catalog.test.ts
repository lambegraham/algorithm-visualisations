import { describe, expect, it } from "vitest";

import {
  filterVisualisations,
  getVisualisationByPath,
  visualisations,
} from "./catalog";

describe("algorithm visualisation catalogue", () => {
  it("includes a walkthrough for every saved Coding Q's problem", () => {
    expect(visualisations.map((visualisation) => visualisation.slug)).toEqual([
      "zigzag-level-order",
      "number-of-provinces-dfs",
      "network-delay-time",
      "number-of-islands",
      "product-array-except-self",
      "course-schedule",
      "course-schedule-ii",
      "graph-valid-tree",
      "path-with-minimum-effort",
      "swim-in-rising-water",
      "shortest-path-binary-matrix",
      "find-path-exists-in-graph",
      "minimum-health-to-reach-destination",
      "two-sum",
      "subarray-sum-equals-k",
    ]);
  });

  it("gives each LeetCode visualisation a direct problem URL", () => {
    expect(visualisations).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          leetCodeUrl: "https://leetcode.com/problems/binary-tree-zigzag-level-order/",
          slug: "zigzag-level-order",
        }),
        expect.objectContaining({
          leetCodeUrl: "https://leetcode.com/problems/number-of-provinces/",
          slug: "number-of-provinces-dfs",
        }),
        expect.objectContaining({
          leetCodeUrl: "https://leetcode.com/problems/network-delay-time/",
          slug: "network-delay-time",
        }),
      ]),
    );
  });

  it("labels the custom health exercise as related to LeetCode 1631", () => {
    expect(
      visualisations.find(
        (visualisation) => visualisation.slug === "minimum-health-to-reach-destination",
      ),
    ).toMatchObject({
      leetCode: 1631,
      sourceLabel: "Related LeetCode 1631",
    });
  });

  it("filters visualisations by their learning category", () => {
    expect(filterVisualisations("Trees").map((visualisation) => visualisation.slug)).toEqual([
      "zigzag-level-order",
    ]);
    expect(filterVisualisations("Graphs").map((visualisation) => visualisation.slug)).toEqual([
      "number-of-provinces-dfs",
      "network-delay-time",
      "number-of-islands",
      "course-schedule",
      "course-schedule-ii",
      "graph-valid-tree",
      "path-with-minimum-effort",
      "swim-in-rising-water",
      "shortest-path-binary-matrix",
      "find-path-exists-in-graph",
      "minimum-health-to-reach-destination",
    ]);
    expect(filterVisualisations("Arrays").map((visualisation) => visualisation.slug)).toEqual([
      "product-array-except-self",
      "two-sum",
      "subarray-sum-equals-k",
    ]);
  });

  it("returns the full catalogue when All categories is selected", () => {
    expect(filterVisualisations("All")).toHaveLength(15);
  });

  it("resolves a clean embed route to its standalone visualisation source", () => {
    expect(getVisualisationByPath("/zigzag-level-order/")).toMatchObject({
      embedPath: "/embed/zigzag-level-order.html",
      slug: "zigzag-level-order",
    });
  });

  it("accepts a direct embed route without a trailing slash", () => {
    expect(getVisualisationByPath("/zigzag-level-order")).toMatchObject({
      embedPath: "/embed/zigzag-level-order.html",
      slug: "zigzag-level-order",
    });
  });

  it("resolves Network Delay Time to its standalone trace", () => {
    expect(getVisualisationByPath("/network-delay-time/")).toMatchObject({
      embedPath: "/embed/network-delay-time.html",
      leetCode: 743,
      slug: "network-delay-time",
    });
  });
});
