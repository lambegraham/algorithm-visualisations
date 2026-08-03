export type Category = "All" | "Trees" | "Graphs" | "Arrays";

export type Visualisation = {
  category: Exclude<Category, "All">;
  description: string;
  embedPath: string;
  leetCode: number;
  leetCodeUrl: string;
  path: string;
  slug: string;
  sourceLabel?: string;
  tags: string[];
  title: string;
};

export const visualisations: Visualisation[] = [
  {
    category: "Trees",
    description: "Watch each breadth-first level reverse direction while the deque changes.",
    embedPath: "/embed/zigzag-level-order.html",
    leetCode: 103,
    leetCodeUrl: "https://leetcode.com/problems/binary-tree-zigzag-level-order/",
    path: "/zigzag-level-order/",
    slug: "zigzag-level-order",
    tags: ["BFS", "Deque", "Binary tree"],
    title: "Binary Tree Zigzag Level Order",
  },
  {
    category: "Graphs",
    description: "Step through iterative DFS as the stack, visited set, matrix lookup, and province count change.",
    embedPath: "/embed/number-of-provinces-dfs.html",
    leetCode: 547,
    leetCodeUrl: "https://leetcode.com/problems/number-of-provinces/",
    path: "/number-of-provinces-dfs/",
    slug: "number-of-provinces-dfs",
    tags: ["DFS", "Stack", "Graph"],
    title: "Number of Provinces",
  },
  {
    category: "Graphs",
    description: "Step through Dijkstra's heap, finalized nodes, and competing routes in Network Delay Time.",
    embedPath: "/embed/network-delay-time.html",
    leetCode: 743,
    leetCodeUrl: "https://leetcode.com/problems/network-delay-time/",
    path: "/network-delay-time/",
    slug: "network-delay-time",
    tags: ["Dijkstra", "Min heap", "Weighted graph"],
    title: "Network Delay Time",
  },
  {
    category: "Graphs", description: "Watch BFS mark each island cell while the queue drains.", embedPath: "/embed/number-of-islands.html", leetCode: 200, leetCodeUrl: "https://leetcode.com/problems/number-of-islands/", path: "/number-of-islands/", slug: "number-of-islands", tags: ["BFS", "Queue", "Grid"], title: "Number of Islands",
  },
  {
    category: "Arrays", description: "Trace prefix and suffix products as they combine into the result array.", embedPath: "/embed/product-array-except-self.html", leetCode: 238, leetCodeUrl: "https://leetcode.com/problems/product-of-array-except-self/", path: "/product-array-except-self/", slug: "product-array-except-self", tags: ["Array", "Prefix", "Suffix"], title: "Product of Array Except Self",
  },
  {
    category: "Graphs", description: "See Kahn's queue unlock prerequisites and prove the schedule is possible.", embedPath: "/embed/course-schedule.html", leetCode: 207, leetCodeUrl: "https://leetcode.com/problems/course-schedule/", path: "/course-schedule/", slug: "course-schedule", tags: ["Kahn's", "BFS", "Queue"], title: "Course Schedule",
  },
  {
    category: "Graphs", description: "Follow Kahn's queue and the growing valid course order.", embedPath: "/embed/course-schedule-ii.html", leetCode: 210, leetCodeUrl: "https://leetcode.com/problems/course-schedule-ii/", path: "/course-schedule-ii/", slug: "course-schedule-ii", tags: ["Kahn's", "BFS", "Queue"], title: "Course Schedule II",
  },
  {
    category: "Graphs", description: "Trace parent-aware BFS to verify that an undirected graph is a tree.", embedPath: "/embed/graph-valid-tree.html", leetCode: 261, leetCodeUrl: "https://leetcode.com/problems/graph-valid-tree/", path: "/graph-valid-tree/", slug: "graph-valid-tree", tags: ["BFS", "Queue", "Graph"], title: "Graph Valid Tree",
  },
  {
    category: "Graphs", description: "Watch minimax Dijkstra choose the path with the smallest worst climb.", embedPath: "/embed/path-with-minimum-effort.html", leetCode: 1631, leetCodeUrl: "https://leetcode.com/problems/path-with-minimum-effort/", path: "/path-with-minimum-effort/", slug: "path-with-minimum-effort", tags: ["Dijkstra", "Min heap", "Grid"], title: "Path With Minimum Effort",
  },
  {
    category: "Graphs", description: "Test water levels with BFS and binary search for the earliest crossing.", embedPath: "/embed/swim-in-rising-water.html", leetCode: 778, leetCodeUrl: "https://leetcode.com/problems/swim-in-rising-water/", path: "/swim-in-rising-water/", slug: "swim-in-rising-water", tags: ["BFS", "Binary search", "Queue"], title: "Swim in Rising Water",
  },
  {
    category: "Graphs", description: "See eight-direction BFS discover the first shortest clear route.", embedPath: "/embed/shortest-path-binary-matrix.html", leetCode: 1091, leetCodeUrl: "https://leetcode.com/problems/shortest-path-in-binary-matrix/", path: "/shortest-path-binary-matrix/", slug: "shortest-path-binary-matrix", tags: ["BFS", "Queue", "Grid"], title: "Shortest Path in Binary Matrix",
  },
  {
    category: "Graphs", description: "Follow BFS through the adjacency list until it reaches the destination.", embedPath: "/embed/find-path-exists-in-graph.html", leetCode: 1971, leetCodeUrl: "https://leetcode.com/problems/find-if-path-exists-in-graph/", path: "/find-path-exists-in-graph/", slug: "find-path-exists-in-graph", tags: ["BFS", "Queue", "Graph"], title: "Find if Path Exists in Graph",
  },
  {
    category: "Graphs",
    description:
      "Binary-search health thresholds while BFS tests which edges are traversable.",
    embedPath: "/embed/minimum-health-to-reach-destination.html",
    leetCode: 1631,
    leetCodeUrl: "https://leetcode.com/problems/path-with-minimum-effort/",
    path: "/minimum-health-to-reach-destination/",
    slug: "minimum-health-to-reach-destination",
    sourceLabel: "Related LeetCode 1631",
    tags: ["BFS", "Binary search", "Minimax"],
    title: "Minimum Health to Reach Destination",
  },
  {
    category: "Arrays", description: "Watch each complement lookup build the hash map until the pair is found.", embedPath: "/embed/two-sum.html", leetCode: 1, leetCodeUrl: "https://leetcode.com/problems/two-sum/", path: "/two-sum/", slug: "two-sum", tags: ["Array", "Hash map"], title: "Two Sum",
  },
  {
    category: "Arrays", description: "Follow prefix-sum checkpoints as a hash map counts every subarray that totals k.", embedPath: "/embed/subarray-sum-equals-k.html", leetCode: 560, leetCodeUrl: "https://leetcode.com/problems/subarray-sum-equals-k/", path: "/subarray-sum-equals-k/", slug: "subarray-sum-equals-k", tags: ["Array", "Prefix sum", "Hash map"], title: "Subarray Sum Equals K",
  },
];

export const categories: Category[] = ["All", "Trees", "Graphs", "Arrays"];

export function filterVisualisations(category: Category): Visualisation[] {
  return category === "All"
    ? visualisations
    : visualisations.filter((visualisation) => visualisation.category === category);
}

export function getVisualisationByPath(pathname: string): Visualisation | undefined {
  const normalisedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;

  return visualisations.find((visualisation) => visualisation.path === normalisedPath);
}
