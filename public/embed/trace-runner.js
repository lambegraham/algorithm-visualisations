const configElement = document.getElementById("trace-config");

if (!configElement) {
  throw new Error("Trace configuration is missing.");
}

const c = JSON.parse(configElement.textContent);
const savedNotionCode = {"Shortest Path in Binary Matrix — BFS":"class Solution:\n    def shortestPathBinaryMatrix(self, grid: List[List[int]]) -> int:\n        n = len(grid)\n        directions = [\n            (0, 1), (0, -1), (1, 0), (-1, 0),\n            (1, 1), (1, -1), (-1, 1), (-1, -1),\n        ]\n        # Check start / end = 1 (cannot get there)\n        if grid[0][0] == 1 or grid[n-1][n-1] == 1:\n            return -1\n        \n        queue = collections.deque([(1,0,0)])\n        visited = {(0,0)}\n        \n        while queue:\n            #popleft BFS\n            distance, x, y = queue.popleft()\n            #check if we reached the end\n            if x == n-1 and y == n-1:\n                return distance\n            #calculate difference\n            for dx, dy in directions:\n                new_x = x + dx\n                new_y = y + dy\n                #check for out of bounds, and visited, and 0\n                if(\n                    0 <= new_x < n\n                    and 0 <= new_y < n\n                    and grid[new_x][new_y] == 0\n                    and (new_x, new_y) not in visited\n                ):\n                    visited.add((new_x, new_y))\n                    queue.append((distance+1, new_x, new_y))\n        return -1\n","Path With Minimum Effort — Dijkstra":"class Solution:\n    def minimumEffortPath(self, heights: List[List[int]]) -> int:\n        row, col = len(heights), len(heights[0])\n        minHeap = [(0,0,0)] #effort,x,y\n        visited = set()\n        directions = ((0,1),(0,-1),(1,0),(-1,0))\n\n        while minHeap:\n            diff, r, c = heapq.heappop(minHeap)\n            #if visited\n            if(r,c) in visited:\n                continue\n            visited.add((r,c))\n            #if we are at the end\n            if (r, c) == (row-1, col-1):\n                return diff\n            \n            for dr, dc in directions:\n                newR, newC = r+dr, c+dc\n                if( #check out of bounds or visited\n                    newR < 0 or newR >= row or\n                    newC < 0 or newC >= col or\n                    (newR, newC) in visited\n                ):\n                    continue #skip\n                #dijkstras\n                newDiff = max(diff, abs(heights[r][c] - heights[newR][newC]))\n                heapq.heappush(minHeap, (newDiff, newR, newC))\n        return 0\n","Find if Path Exists in Graph — BFS":"import collections\n\nclass Solution:\n    #n = 3, edges = [[0,1],[1,2],[2,0]], source = 0, destination = 2\n    def validPath(self, n, edges, source, destination):\n        graph = collections.defaultdict(list)\n\n        for u,v in edges:\n            graph[u].append(v)\n            graph[v].append(u)\n        #{[1,2],[0,2],[1,0]}\n        \n        #init visited,queue\n        visited = {source} #Nodes seen: 0\n        queue = collections.deque([source]) #\n\n        #while pop\n        while queue:\n            node = queue.popleft() #node = 0\n            #check if destination\n            if node == destination: \n                return True\n\n            #search nei\n            for nei in graph[node]: #nei: 0,2\n                if nei not in visited:\n                    visited.add(nei)\n                    queue.append(nei)\n        return False\n","Course Schedule — Kahn's BFS":"class Solution:\n    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:\n        # indegree[course] = how many other courses currently depend on this course.\n        indegree = [0] * numCourses\n        # adj[course] = the prerequisites that this course needs.\n        adj = defaultdict(list)\n        for course, preq in prerequisites:\n            # One more course depends on preq.\n            indegree[preq] += 1\n            # Remember that course needs preq.\n            adj[course].append(preq)\n        q = deque()\n        for course in range(numCourses):\n            # If no course depends on this one, we can process it first\n            # in this backwards version of the graph.\n            if indegree[course] == 0:\n                q.append(course)\n        finish = 0\n        while q:\n            # Process one course that no other course is waiting on.\n            node = q.popleft()\n            finish += 1\n            # This course no longer needs each of its prerequisites.\n            for nei in adj[node]:\n                indegree[nei] -= 1\n                # No remaining course depends on this prerequisite.\n                if indegree[nei] == 0:\n                    q.append(nei)\n        # We succeed only if every course was processed.\n        return finish == numCourses\n","Number of Provinces — iterative DFS":"class Solution:\n    def findCircleNum(self, isConnected: List[List[int]]) -> int:\n        #isConnected = [[1,1,0],[1,1,0],[0,0,1]]\n        visited = set()\n        pcount = 0\n\n        def dfs(start):\n            stack = [start]\n            visited.add(start)\n\n            while stack:\n                node = stack.pop()\n\n                for nei in range(len(isConnected)): #check isConnected[i][j]\n                    connected = isConnected[node][nei] #[current][neighbours]\n                    if connected == 1 and nei not in visited:\n                        visited.add(nei)\n                        stack.append(nei)\n\n        for city in range(len(isConnected)): \n            if city not in visited: \n                pcount += 1 \n                dfs(city)\n        return pcount #2\n\n                    \n","Network Delay Time — Dijkstra":"class Solution:\n    def networkDelayTime(self, times: List[List[int]], n: int, k: int) -> int:\n        adj = defaultdict(list)\n        for u, v, w in times:\n            adj[u].append((v,w))\n        \n        visited = set() #nodes visited\n        totalT = 0 #total time\n        minHeap = [(0, k)] #\n        while minHeap:\n            w1, n1 = heapq.heappop(minHeap) #w1=total time to current node, n1= currNode\n            if n1 in visited: #if n1 not visited \n                continue\n            visited.add(n1) #visit\n            t = w1 #set time to weight\n            for n2, w2 in adj[n1]: #n2,w2 bc adj is (v,w)!!!\n                if n2 not in visited: #check we haven't visited it yet\n                    heapq.heappush(minHeap,(w1+w2, n2)) #add 2 weights, visit next\n        return t if len(visited) == n else -1\n","Swim in Rising Water — Binary Search + BFS":"class Solution:\n    def swimInWater(self, grid: List[List[int]]) -> int:\n        rows, cols = len(grid), len(grid[0])\n        directions = [(-1,0),(1,0),(0,-1),(0,1)]        \n        \n        def can_reach(time): #BFS\n            #Check we have time at init\n            if grid[0][0] > time:\n                return False\n            visited = {(0,0)}\n            queue = collections.deque([(0,0)])\n            while queue:\n                x, y = queue.popleft() #0,0\n                #check dest\n                if x == rows-1 and y == cols-1:\n                    return True\n                #compute directions:\n                for dx, dy in directions:\n                    new_x = x + dx\n                    new_y = y + dy\n                    #out of bounds\n                    if new_x < 0 or new_x >= rows or new_y < 0 or new_y >= cols:\n                        continue\n                    #if not visited and submerged, visit and append\n                    if (new_x, new_y) not in visited and grid[new_x][new_y] <= time:\n                        visited.add((new_x, new_y))\n                        queue.append((new_x, new_y))\n            return False\n        #binary search \n        left = 0\n        right = max(map(max, grid)) #max height of all grid\n        answer = -1\n\n        while left <= right:\n            mid = (left + right) // 2\n            if can_reach(mid): #ans in left, discard right side\n                answer = mid\n                right = mid - 1\n            else:\n                left = mid + 1\n        return answer\n\n","Course Schedule II — Kahn's BFS":"class Solution:\n    def findOrder(self, numCourses: int, prerequisites: List[List[int]]) -> List[int]:\n        #Build indegree, adj, finished_courses, output list\n        indegree = [0] * numCourses\n        adj = defaultdict(list)\n        finished_courses = 0\n        output = []\n\t\t\t#Calculate indegree[preq], and course, preq in adj\n        for course, preq in prerequisites:\n            indegree[preq]+=1\n            adj[course].append(preq)\n\t\t\t#BFS DEQUE\n        q = deque()\n        #Process nodes(courses) with no preq's first\n        for course in range(numCourses):\n            if indegree[course] == 0:\n                q.append(course)\n        #BFS WHILE\n        while q:\n            node = q.popleft() #node = course!\n            finished_courses+=1 #Count finished course\n            output.append(node) #Add course to output\n            for nei in adj[node]:\n                indegree[nei]-=1 #Remove the preq count\n                if indegree[nei] == 0:\n                    q.append(nei) #When no preq's, process\n        if numCourses != finished_courses:\n            return [] #If we missed course, return []\n        return output[::-1] #Else return reversed list\n","Graph Valid Tree — BFS":"class Solution:\n    def validTree(self, n: int, edges: List[List[int]]) -> bool:\n        if len(edges) > n-1: return False #return early \n        #Compute adj list\n        adj = defaultdict(list)\n        for u,v in edges:\n            adj[u].append(v)\n            adj[v].append(u) #undirected\n        #Start with 0, -1 (-1 is fake parent)\n        q = deque([(0,-1)]) #node, parent\n        visited = set() #track visited nodes\n        visited.add(0)\n\n        while q:\n            node, parent = q.popleft()\n            for nei in adj[node]:\n                if nei == parent: #Skip current nei\n                    continue\n                if nei in visited: #CYCLE!!\n                    return False\n                visited.add(nei)\n                q.append((nei,node))\n        return len(visited) == n #Check we visited all nodes\n\n\n","Minimum Health to Reach Destination":"import collections\n\ndef minimum_initial_health(n, edges, source, dest):\n    # Build an undirected weighted adjacency list.\n    graph = collections.defaultdict(list)\n    for node_a, node_b, req_health in edges:\n        graph[node_a].append((node_b, req_health))\n        graph[node_b].append((node_a, req_health))\n\n    # === BFS ===\n    # Check whether a candidate health can reach the destination.\n    def can_reach(health):\n        visited = {source}\n        queue = collections.deque([source])\n\n        while queue:\n            node = queue.popleft()\n\t\t\t\t\t# Check destination\n            if node == dest:\n                return True\n\n            # Visit unvisited neighbours whose edge requirement is met.\n            for nei, req_health in graph[node]:\n                if nei not in visited and req_health <= health:\n                    visited.add(nei)\n                    queue.append(nei)\n\n        return False\n\n    if source == dest:\n        return 0\n    if not edges:\n        return -1\n\n    # === Binary Search ===\n    # Binary search for the smallest health that can reach the destination.\n    left = 0\n    right = max(req_health for a, b, req_health in edges)\n    answer = -1\n    while left<=right:\n        health = (left + right) // 2\n        if can_reach(health):\n            answer = health\n            right = health - 1\n        else:\n            left = health + 1\n    return answer\n","Number of Islands — BFS":"class Solution:\n    def numIslands(self, grid: List[List[str]]) -> int:\n        rows, cols = len(grid), len(grid[0])\n        directions = ((0,1),(0,-1),(1,0),(-1,0))\n        islands = 0\n\n        def bfs(r,c):\n            q = deque()\n            grid[r][c] = \"0\" #Set entry as 0\n            q.append((r,c)) \n            \n            while q:\n                row, col = q.popleft()\n                for dr, dc in directions:\n                    newRow, newCol = dr+row, dc+col\n                    #check if out of bounds\n                    if (newRow < 0 or newCol < 0 or newRow >= rows or newCol >= cols \n                    or grid[newRow][newCol] == \"0\"):\n                        continue\n                    grid[newRow][newCol] = \"0\"\n                    q.append((newRow, newCol))\n        \n        for row in range(rows):\n            for col in range(cols):\n                if grid[row][col] == \"1\": #If Island\n                    bfs(row,col) #Run BFS to mark it as 0\n                    islands+=1 #Add 1 to islands\n        return islands\n            \n","Product of Array Except Self":"class Solution:\n    def productExceptSelf(self, nums: List[int]) -> List[int]:\n        n = len(nums)\n        res = [1] * n\n        left = 1\n\n        for i in range(n):\n            res[i] = left\n            left *= nums[i]\n        \n        right = 1\n        for i in range(n-1, -1, -1):\n            res[i] *= right\n            right *= nums[i]\n            \n        return res\n\n","Two Sum — Hash Map":"class Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        prevMap = {} #val -> index\n\n        for i, n in enumerate(nums): #index, num\n            diff = target - n #diff we are looking for\n            if diff in prevMap:\n                return [prevMap[diff], i] #return num and index\n            prevMap[n] = i #set num = index of num\n"};
const sourceLabels = {
  "Minimum Health to Reach Destination": "Related LeetCode problem",
};
const referenceCode = c.code || savedNotionCode[c.title];

if (window.top === window.self) {
  window.va =
    window.va ||
    function () {
      (window.vaq = window.vaq || []).push(arguments);
    };
  const analyticsScript = document.createElement("script");
  analyticsScript.defer = true;
  analyticsScript.src = "/_vercel/insights/script.js";
  document.head.append(analyticsScript);
}

let index = 0;
let timer;

const html = String.raw;
const pythonKeywords = new Set([
  "and",
  "as",
  "break",
  "class",
  "continue",
  "def",
  "elif",
  "else",
  "False",
  "for",
  "from",
  "if",
  "import",
  "in",
  "is",
  "None",
  "not",
  "or",
  "return",
  "True",
  "while",
]);
const allowedEdgeStates = new Set(["allowed", "blocked"]);
const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

function highlightPython(code) {
  let output = "";

  for (let cursor = 0; cursor < code.length; ) {
    const character = code[cursor];

    if (character === "#") {
      const end = code.indexOf("\n", cursor);
      const value = code.slice(cursor, end === -1 ? code.length : end);
      output += `<span class="syntax-comment">${escapeHtml(value)}</span>`;
      cursor += value.length;
      continue;
    }

    if (character === '"' || character === "'") {
      const quote = character;
      let end = cursor + 1;

      while (end < code.length && code[end] !== quote) {
        end += 1;
      }

      end = Math.min(end + 1, code.length);
      output += `<span class="syntax-string">${escapeHtml(code.slice(cursor, end))}</span>`;
      cursor = end;
      continue;
    }

    if (/\d/.test(character)) {
      const [number] = code.slice(cursor).match(/^\d+(?:\.\d+)?/);
      output += `<span class="syntax-number">${number}</span>`;
      cursor += number.length;
      continue;
    }

    if (/[A-Za-z_]/.test(character)) {
      const [word] = code.slice(cursor).match(/^[A-Za-z_]\w*/);
      output += pythonKeywords.has(word)
        ? `<span class="syntax-keyword">${word}</span>`
        : escapeHtml(word);
      cursor += word.length;
      continue;
    }

    output += escapeHtml(character);
    cursor += 1;
  }

  return output;
}

document.title = `${c.title} trace`;
document.body.innerHTML = html`<main class="trace">
  <header><h1 id="title"></h1><a id="source" target="_blank" rel="noreferrer"></a></header>
  <section class="problem">
    <div><div class="label">Example input</div><code id="input"></code></div>
    <div><div class="label">Example output</div><code id="output"></code></div>
  </section>
  <section class="status" aria-live="polite">
    <div class="state-text" id="operation"></div>
    <div class="detail" id="detail"></div>
  </section>
  <div class="toolbar">
    <button id="previous" type="button">Previous</button>
    <button id="next" type="button">Next step</button>
    <button id="play" type="button">Play</button>
    <button id="restart" type="button">Restart</button>
    <span class="step" id="step"></span>
  </div>
  <section class="stage" id="stage"></section>
  <section class="structure">
    <div class="label" id="structure-label"></div>
    <div class="tokens" id="tokens"></div>
    <div class="map" id="map"></div>
  </section>
</main>`;

const $ = (id) => {
  const element = document.getElementById(id);

  if (!element) {
    throw new Error(`Missing trace element: ${id}`);
  }

  return element;
};

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;

  if (text !== undefined) {
    element.textContent = String(text);
  }

  return element;
}

function mark(value, state) {
  if (state.active?.includes(value)) {
    return "active";
  }

  return state.done?.includes(value) ? "done" : "";
}

function validateSourceUrl(value) {
  const url = new URL(value);

  if (url.protocol !== "https:" || url.hostname !== "leetcode.com") {
    throw new Error("Trace source must be an HTTPS LeetCode URL.");
  }

  return url.href;
}

const sourceLink = $("source");
sourceLink.href = validateSourceUrl(c.url);
sourceLink.textContent = `${sourceLabels[c.title] || "LeetCode problem"} ↗`;
$("title").textContent = c.title;
$("input").textContent = c.input;
$("output").textContent = c.output;

if (referenceCode) {
  const details = createElement("details", "reference-code");
  const summary = createElement("summary", "", "Reference code from Notion");
  const pre = document.createElement("pre");
  const code = document.createElement("code");

  code.innerHTML = highlightPython(referenceCode);
  pre.append(code);
  details.append(summary, pre);
  document.querySelector(".trace").append(details);
}

function renderGrid(state) {
  const rows = c.visual.rows;
  const grid = createElement("div", "grid");
  grid.style.gridTemplateColumns = `repeat(${rows[0].length}, minmax(42px, 1fr))`;

  rows.forEach((row, rowIndex) => {
    row.forEach((value, columnIndex) => {
      const id = `${rowIndex},${columnIndex}`;
      const stateClass = mark(id, state);
      const blockedClass = c.visual.blocked?.includes(id) ? "blocked" : "";
      const cell = createElement(
        "div",
        ["cell", stateClass, blockedClass].filter(Boolean).join(" "),
        value,
      );
      const coordinates = `(${rowIndex},${columnIndex})`;

      cell.title = `(${rowIndex}, ${columnIndex})`;
      cell.append(createElement("small", "", coordinates));
      grid.append(cell);
    });
  });

  $("stage").replaceChildren(grid);
}

function renderArray(state) {
  const array = createElement("div", "array");

  c.visual.values.forEach((value, valueIndex) => {
    const cell = createElement(
      "div",
      ["array-cell", mark(valueIndex, state)].filter(Boolean).join(" "),
    );
    cell.append(createElement("small", "", `index ${valueIndex}`), String(value));
    array.append(cell);
  });

  $("stage").replaceChildren(array);
}

function renderPrefixPath(state) {
  const path = createElement("div", "prefix-path");
  const checkpoints = c.visual.prefixSums;

  checkpoints.forEach((sum, checkpointIndex) => {
    const checkpoint = createElement(
      "div",
      [
        "checkpoint",
        state.active?.includes(checkpointIndex) ? "active" : "",
        state.done?.includes(checkpointIndex) ? "done" : "",
        state.match?.includes(checkpointIndex) ? "match" : "",
      ].filter(Boolean).join(" "),
    );
    checkpoint.append(
      createElement("small", "", checkpointIndex === 0 ? "before nums" : `after index ${checkpointIndex - 1}`),
      createElement("strong", "", `sum ${sum}`),
    );
    path.append(checkpoint);

    if (checkpointIndex < checkpoints.length - 1) {
      const segment = createElement("div", "prefix-segment");
      segment.textContent = `${c.visual.values[checkpointIndex] >= 0 ? "+" : ""}${c.visual.values[checkpointIndex]}`;
      if (state.range?.includes(checkpointIndex)) {
        segment.classList.add("range");
      }
      path.append(segment);
    }
  });

  $("stage").replaceChildren(path);
}

function renderGraph(state) {
  const positions = c.visual.positions;
  const graph = createElement("div", "graph");

  c.visual.edges.forEach(([from, to, label = ""]) => {
    const [fromX, fromY] = positions[from];
    const [toX, toY] = positions[to];
    const deltaX = toX - fromX;
    const deltaY = toY - fromY;
    const length = Math.max(0, Math.hypot(deltaX, deltaY) - 42);
    const angle = (Math.atan2(deltaY, deltaX) * 180) / Math.PI;
    const configuredState = state.edgeStates?.[`${from}-${to}`];
    const edgeState = allowedEdgeStates.has(configuredState) ? configuredState : "";
    const edge = createElement(
      "span",
      ["edge", edgeState].filter(Boolean).join(" "),
    );

    edge.style.left = `${fromX + 24}px`;
    edge.style.top = `${fromY + 24}px`;
    edge.style.width = `${length}px`;
    edge.style.transform = `rotate(${angle}deg)`;
    edge.setAttribute("aria-label", `${from} to ${to} ${label}`.trim());
    graph.append(edge);

    if (label !== "") {
      const edgeLabel = createElement(
        "span",
        ["edge-label", edgeState].filter(Boolean).join(" "),
        label,
      );
      edgeLabel.style.left = `${(fromX + toX) / 2 + 24}px`;
      edgeLabel.style.top = `${(fromY + toY) / 2 + 24}px`;
      graph.append(edgeLabel);
    }
  });

  Object.entries(positions).forEach(([name, [x, y]]) => {
    const node = createElement(
      "div",
      ["node", mark(name, state)].filter(Boolean).join(" "),
      name,
    );
    node.style.left = `${x}px`;
    node.style.top = `${y}px`;
    graph.append(node);
  });

  $("stage").replaceChildren(graph);
}

function render() {
  const state = c.states[index];
  $("operation").textContent = state.operation;
  $("detail").textContent = state.detail || "";
  $("step").textContent = `Step ${index + 1} of ${c.states.length}`;
  $("structure-label").textContent = c.structure;
  const tokens = state.structure?.length
    ? state.structure.map((item) => createElement("span", "token", item))
    : [createElement("span", "empty", "empty")];
  $("tokens").replaceChildren(...tokens);
  $("map").textContent = state.map || "";

  if (c.visual.type === "grid") {
    renderGrid(state);
  } else if (c.visual.type === "array") {
    renderArray(state);
  } else if (c.visual.type === "prefix-path") {
    renderPrefixPath(state);
  } else if (c.visual.type === "graph") {
    renderGraph(state);
  } else {
    throw new Error(`Unsupported trace type: ${c.visual.type}`);
  }

  $("previous").disabled = index === 0;
  $("next").disabled = index === c.states.length - 1;
}

function stop() {
  window.clearInterval(timer);
  timer = undefined;
  $("play").textContent = "Play";
}

$("previous").onclick = () => {
  stop();
  index = Math.max(0, index - 1);
  render();
};

$("next").onclick = () => {
  stop();
  index = Math.min(c.states.length - 1, index + 1);
  render();
};

$("restart").onclick = () => {
  stop();
  index = 0;
  render();
};

$("play").onclick = () => {
  if (timer) {
    stop();
    return;
  }

  $("play").textContent = "Pause";
  timer = window.setInterval(() => {
    if (index === c.states.length - 1) {
      stop();
      return;
    }

    index += 1;
    render();
  }, 1_200);
};

render();
