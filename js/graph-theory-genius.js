// Graph Theory Genius - Advanced Graph Theory for Network Analysis and Trading Systems

class Graph {
    constructor(directed = false) {
        this.directed = directed;
        this.vertices = new Set();
        this.edges = new Map();
        this.weights = new Map();
    }

    // Add vertex
    addVertex(vertex) {
        this.vertices.add(vertex);
        if (!this.edges.has(vertex)) {
            this.edges.set(vertex, new Set());
        }
    }

    // Add edge
    addEdge(from, to, weight = 1) {
        this.addVertex(from);
        this.addVertex(to);

        this.edges.get(from).add(to);
        this.weights.set(`${from}-${to}`, weight);

        if (!this.directed) {
            this.edges.get(to).add(from);
            this.weights.set(`${to}-${from}`, weight);
        }
    }

    // Remove edge
    removeEdge(from, to) {
        if (this.edges.has(from)) {
            this.edges.get(from).delete(to);
            this.weights.delete(`${from}-${to}`);
        }

        if (!this.directed && this.edges.has(to)) {
            this.edges.get(to).delete(from);
            this.weights.delete(`${to}-${from}`);
        }
    }

    // Get neighbors
    getNeighbors(vertex) {
        return this.edges.get(vertex) || new Set();
    }

    // Get weight
    getWeight(from, to) {
        return this.weights.get(`${from}-${to}`) || Infinity;
    }

    // Get all vertices
    getVertices() {
        return Array.from(this.vertices);
    }

    // Get all edges
    getEdges() {
        const edges = [];
        for (const [from, neighbors] of this.edges) {
            for (const to of neighbors) {
                edges.push([from, to, this.getWeight(from, to)]);
            }
        }
        return edges;
    }
}

class GraphTheoryGenius {
    constructor() {
        this.INFINITY = Infinity;
    }

    // Breadth-First Search
    bfs(graph, start, target = null) {
        const visited = new Set();
        const queue = [[start, 0]]; // [vertex, distance]
        const parent = new Map();
        visited.add(start);

        while (queue.length > 0) {
            const [current, distance] = queue.shift();

            if (target && current === target) {
                return this.reconstructPath(parent, start, target);
            }

            for (const neighbor of graph.getNeighbors(current)) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    parent.set(neighbor, current);
                    queue.push([neighbor, distance + 1]);
                }
            }
        }

        return target ? null : parent;
    }

    // Depth-First Search
    dfs(graph, start, visited = new Set()) {
        visited.add(start);
        const path = [start];

        for (const neighbor of graph.getNeighbors(start)) {
            if (!visited.has(neighbor)) {
                path.push(...this.dfs(graph, neighbor, visited));
            }
        }

        return path;
    }

    // Dijkstra's algorithm for shortest path
    dijkstra(graph, start) {
        const distances = new Map();
        const previous = new Map();
        const unvisited = new Set();

        // Initialize
        for (const vertex of graph.getVertices()) {
            distances.set(vertex, this.INFINITY);
            unvisited.add(vertex);
        }
        distances.set(start, 0);

        while (unvisited.size > 0) {
            // Find vertex with minimum distance
            let minDistance = this.INFINITY;
            let current = null;

            for (const vertex of unvisited) {
                if (distances.get(vertex) < minDistance) {
                    minDistance = distances.get(vertex);
                    current = vertex;
                }
            }

            if (current === null || minDistance === this.INFINITY) break;

            unvisited.delete(current);

            // Update neighbors
            for (const neighbor of graph.getNeighbors(current)) {
                if (unvisited.has(neighbor)) {
                    const alt = distances.get(current) + graph.getWeight(current, neighbor);
                    if (alt < distances.get(neighbor)) {
                        distances.set(neighbor, alt);
                        previous.set(neighbor, current);
                    }
                }
            }
        }

        return { distances, previous };
    }

    // Bellman-Ford algorithm (handles negative weights)
    bellmanFord(graph, start) {
        const distances = new Map();
        const previous = new Map();

        // Initialize
        for (const vertex of graph.getVertices()) {
            distances.set(vertex, this.INFINITY);
        }
        distances.set(start, 0);

        const vertices = graph.getVertices();
        const edges = graph.getEdges();

        // Relax edges |V| - 1 times
        for (let i = 0; i < vertices.length - 1; i++) {
            for (const [from, to, weight] of edges) {
                if (distances.get(from) !== this.INFINITY &&
                    distances.get(from) + weight < distances.get(to)) {
                    distances.set(to, distances.get(from) + weight);
                    previous.set(to, from);
                }
            }
        }

        // Check for negative cycles
        const negativeCycle = [];
        for (const [from, to, weight] of edges) {
            if (distances.get(from) !== this.INFINITY &&
                distances.get(from) + weight < distances.get(to)) {
                negativeCycle.push([from, to]);
            }
        }

        return { distances, previous, negativeCycle: negativeCycle.length > 0 };
    }

    // Floyd-Warshall algorithm for all-pairs shortest paths
    floydWarshall(graph) {
        const vertices = graph.getVertices();
        const n = vertices.length;
        const dist = Array(n).fill().map(() => Array(n).fill(this.INFINITY));
        const next = Array(n).fill().map(() => Array(n).fill(null));

        // Initialize distance matrix
        for (let i = 0; i < n; i++) {
            dist[i][i] = 0;
            const vertex = vertices[i];
            for (const neighbor of graph.getNeighbors(vertex)) {
                const j = vertices.indexOf(neighbor);
                dist[i][j] = graph.getWeight(vertex, neighbor);
                next[i][j] = j;
            }
        }

        // Floyd-Warshall algorithm
        for (let k = 0; k < n; k++) {
            for (let i = 0; i < n; i++) {
                for (let j = 0; j < n; j++) {
                    if (dist[i][k] + dist[k][j] < dist[i][j]) {
                        dist[i][j] = dist[i][k] + dist[k][j];
                        next[i][j] = next[i][k];
                    }
                }
            }
        }

        return { distances: dist, next: next, vertices: vertices };
    }

    // Reconstruct path from Floyd-Warshall
    reconstructPathFW(next, vertices, start, end) {
        const startIdx = vertices.indexOf(start);
        const endIdx = vertices.indexOf(end);

        if (next[startIdx][endIdx] === null) return null;

        const path = [start];
        let current = startIdx;

        while (current !== endIdx) {
            current = next[current][endIdx];
            if (current === null) return null;
            path.push(vertices[current]);
        }

        return path;
    }

    // Reconstruct path from previous map
    reconstructPath(previous, start, end) {
        const path = [];
        let current = end;

        while (current !== start) {
            path.unshift(current);
            current = previous.get(current);
            if (current === undefined) return null;
        }

        path.unshift(start);
        return path;
    }

    // Prim's algorithm for minimum spanning tree
    primMST(graph) {
        const vertices = graph.getVertices();
        const mst = new Set();
        const edges = [];
        const visited = new Set();

        // Start with first vertex
        visited.add(vertices[0]);

        while (visited.size < vertices.length) {
            let minEdge = null;
            let minWeight = this.INFINITY;

            // Find minimum weight edge connecting visited to unvisited
            for (const u of visited) {
                for (const v of graph.getNeighbors(u)) {
                    if (!visited.has(v)) {
                        const weight = graph.getWeight(u, v);
                        if (weight < minWeight) {
                            minWeight = weight;
                            minEdge = [u, v, weight];
                        }
                    }
                }
            }

            if (minEdge) {
                const [u, v, weight] = minEdge;
                visited.add(v);
                mst.add(`${u}-${v}`);
                edges.push(minEdge);
            }
        }

        return edges;
    }

    // Kruskal's algorithm for minimum spanning tree
    kruskalMST(graph) {
        const edges = graph.getEdges()
            .sort((a, b) => a[2] - b[2]); // Sort by weight

        const mst = [];
        const unionFind = new UnionFind(graph.getVertices());

        for (const [u, v, weight] of edges) {
            if (!unionFind.connected(u, v)) {
                unionFind.union(u, v);
                mst.push([u, v, weight]);
            }
        }

        return mst;
    }

    // Union-Find data structure
    unionFind(vertices) {
        this.parent = new Map();
        this.rank = new Map();

        for (const vertex of vertices) {
            this.parent.set(vertex, vertex);
            this.rank.set(vertex, 0);
        }
    }

    find(vertex) {
        if (this.parent.get(vertex) !== vertex) {
            this.parent.set(vertex, this.find(this.parent.get(vertex)));
        }
        return this.parent.get(vertex);
    }

    union(vertex1, vertex2) {
        const root1 = this.find(vertex1);
        const root2 = this.find(vertex2);

        if (root1 !== root2) {
            if (this.rank.get(root1) < this.rank.get(root2)) {
                this.parent.set(root1, root2);
            } else if (this.rank.get(root1) > this.rank.get(root2)) {
                this.parent.set(root2, root1);
            } else {
                this.parent.set(root2, root1);
                this.rank.set(root1, this.rank.get(root1) + 1);
            }
        }
    }

    connected(vertex1, vertex2) {
        return this.find(vertex1) === this.find(vertex2);
    }

    // Topological sort (for DAGs)
    topologicalSort(graph) {
        const visited = new Set();
        const tempVisited = new Set();
        const order = [];

        const visit = (vertex) => {
            if (tempVisited.has(vertex)) {
                throw new Error('Graph contains a cycle');
            }
            if (visited.has(vertex)) return;

            tempVisited.add(vertex);

            for (const neighbor of graph.getNeighbors(vertex)) {
                visit(neighbor);
            }

            tempVisited.delete(vertex);
            visited.add(vertex);
            order.unshift(vertex);
        };

        for (const vertex of graph.getVertices()) {
            if (!visited.has(vertex)) {
                visit(vertex);
            }
        }

        return order;
    }

    // Strongly connected components (Kosaraju's algorithm)
    stronglyConnectedComponents(graph) {
        const visited = new Set();
        const order = [];

        // First DFS to get finishing times
        const dfs1 = (vertex) => {
            visited.add(vertex);
            for (const neighbor of graph.getNeighbors(vertex)) {
                if (!visited.has(neighbor)) {
                    dfs1(neighbor);
                }
            }
            order.push(vertex);
        };

        for (const vertex of graph.getVertices()) {
            if (!visited.has(vertex)) {
                dfs1(vertex);
            }
        }

        // Transpose graph
        const transposed = this.transposeGraph(graph);
        visited.clear();
        const components = [];

        // Second DFS in reverse finishing order
        const dfs2 = (vertex, component) => {
            visited.add(vertex);
            component.push(vertex);

            for (const neighbor of transposed.getNeighbors(vertex)) {
                if (!visited.has(neighbor)) {
                    dfs2(neighbor, component);
                }
            }
        };

        while (order.length > 0) {
            const vertex = order.pop();
            if (!visited.has(vertex)) {
                const component = [];
                dfs2(vertex, component);
                components.push(component);
            }
        }

        return components;
    }

    // Transpose graph
    transposeGraph(graph) {
        const transposed = new Graph(graph.directed);

        for (const vertex of graph.getVertices()) {
            transposed.addVertex(vertex);
        }

        for (const [from, to, weight] of graph.getEdges()) {
            transposed.addEdge(to, from, weight);
        }

        return transposed;
    }

    // Maximum flow (Ford-Fulkerson with Edmonds-Karp)
    maxFlow(graph, source, sink) {
        const residual = this.createResidualGraph(graph);
        let maxFlow = 0;

        while (true) {
            const path = this.bfsResidual(residual, source, sink);
            if (!path) break;

            // Find minimum capacity along path
            let pathFlow = this.INFINITY;
            for (let i = 0; i < path.length - 1; i++) {
                const u = path[i];
                const v = path[i + 1];
                pathFlow = Math.min(pathFlow, residual.getWeight(u, v));
            }

            // Update residual capacities
            for (let i = 0; i < path.length - 1; i++) {
                const u = path[i];
                const v = path[i + 1];

                residual.addEdge(u, v, residual.getWeight(u, v) - pathFlow);
                residual.addEdge(v, u, residual.getWeight(v, u) + pathFlow);
            }

            maxFlow += pathFlow;
        }

        return maxFlow;
    }

    // Create residual graph
    createResidualGraph(graph) {
        const residual = new Graph(true);

        for (const vertex of graph.getVertices()) {
            residual.addVertex(vertex);
        }

        for (const [from, to, capacity] of graph.getEdges()) {
            residual.addEdge(from, to, capacity);
            residual.addEdge(to, from, 0);
        }

        return residual;
    }

    // BFS for residual graph
    bfsResidual(residual, source, sink) {
        const visited = new Set();
        const parent = new Map();
        const queue = [source];
        visited.add(source);

        while (queue.length > 0) {
            const current = queue.shift();

            for (const neighbor of residual.getNeighbors(current)) {
                if (!visited.has(neighbor) && residual.getWeight(current, neighbor) > 0) {
                    visited.add(neighbor);
                    parent.set(neighbor, current);
                    queue.push(neighbor);

                    if (neighbor === sink) {
                        return this.reconstructPath(parent, source, sink);
                    }
                }
            }
        }

        return null;
    }

    // Minimum cut
    minCut(graph, source, sink) {
        const maxFlow = this.maxFlow(graph, source, sink);
        const residual = this.createResidualGraph(graph);

        // Run max flow to get residual graph
        this.maxFlow(residual, source, sink);

        // Find reachable vertices from source in residual graph
        const reachable = new Set();
        const queue = [source];
        reachable.add(source);

        while (queue.length > 0) {
            const current = queue.shift();
            for (const neighbor of residual.getNeighbors(current)) {
                if (!reachable.has(neighbor) && residual.getWeight(current, neighbor) > 0) {
                    reachable.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }

        // Minimum cut is edges from reachable to non-reachable
        const cut = [];
        for (const u of reachable) {
            for (const v of graph.getNeighbors(u)) {
                if (!reachable.has(v)) {
                    cut.push([u, v, graph.getWeight(u, v)]);
                }
            }
        }

        return { cut: cut, capacity: maxFlow };
    }

    // Traveling salesman problem (dynamic programming)
    tsp(graph, start) {
        const vertices = graph.getVertices();
        const n = vertices.length;
        const memo = new Map();

        const dp = (mask, pos) => {
            const key = `${mask}-${pos}`;
            if (memo.has(key)) return memo.get(key);

            if (mask === (1 << n) - 1) {
                return graph.getWeight(vertices[pos], vertices[start]);
            }

            let minCost = this.INFINITY;
            for (let next = 0; next < n; next++) {
                if ((mask & (1 << next)) === 0) {
                    const cost = graph.getWeight(vertices[pos], vertices[next]) +
                               dp(mask | (1 << next), next);
                    minCost = Math.min(minCost, cost);
                }
            }

            memo.set(key, minCost);
            return minCost;
        };

        return dp(1 << vertices.indexOf(start), vertices.indexOf(start));
    }

    // Graph coloring (greedy algorithm)
    graphColoring(graph) {
        const vertices = graph.getVertices();
        const colors = new Map();
        const availableColors = new Set();

        // Sort vertices by degree (descending)
        vertices.sort((a, b) =>
            graph.getNeighbors(b).size - graph.getNeighbors(a).size
        );

        for (const vertex of vertices) {
            const usedColors = new Set();

            // Find colors used by neighbors
            for (const neighbor of graph.getNeighbors(vertex)) {
                if (colors.has(neighbor)) {
                    usedColors.add(colors.get(neighbor));
                }
            }

            // Assign smallest available color
            let color = 0;
            while (usedColors.has(color)) {
                color++;
            }

            colors.set(vertex, color);
            availableColors.add(color);
        }

        return {
            coloring: colors,
            chromaticNumber: Math.max(...colors.values()) + 1,
            colorsUsed: availableColors.size
        };
    }

    // Network centrality measures
    centralityMeasures(graph) {
        const vertices = graph.getVertices();
        const n = vertices.length;
        const centrality = {};

        // Degree centrality
        centrality.degree = new Map();
        for (const vertex of vertices) {
            centrality.degree.set(vertex, graph.getNeighbors(vertex).size / (n - 1));
        }

        // Betweenness centrality
        centrality.betweenness = new Map();
        for (const vertex of vertices) {
            centrality.betweenness.set(vertex, 0);
        }

        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                const source = vertices[i];
                const target = vertices[j];

                const paths = this.allShortestPaths(graph, source, target);
                if (paths.length === 0) continue;

                const pathCounts = new Map();
                for (const path of paths) {
                    for (const vertex of path.slice(1, -1)) {
                        pathCounts.set(vertex, (pathCounts.get(vertex) || 0) + 1);
                    }
                }

                for (const [vertex, count] of pathCounts) {
                    centrality.betweenness.set(
                        vertex,
                        centrality.betweenness.get(vertex) + count / paths.length
                    );
                }
            }
        }

        // Normalize betweenness
        for (const vertex of vertices) {
            centrality.betweenness.set(
                vertex,
                centrality.betweenness.get(vertex) / ((n - 1) * (n - 2) / 2)
            );
        }

        // Closeness centrality
        centrality.closeness = new Map();
        const distances = this.floydWarshall(graph);

        for (let i = 0; i < n; i++) {
            const vertex = vertices[i];
            let totalDistance = 0;
            let reachable = 0;

            for (let j = 0; j < n; j++) {
                if (i !== j && distances.distances[i][j] !== this.INFINITY) {
                    totalDistance += distances.distances[i][j];
                    reachable++;
                }
            }

            centrality.closeness.set(vertex,
                reachable > 0 ? reachable / totalDistance : 0
            );
        }

        return centrality;
    }

    // All shortest paths between two vertices
    allShortestPaths(graph, start, end) {
        const distances = this.dijkstra(graph, start).distances;
        const shortestDistance = distances.get(end);

        if (shortestDistance === this.INFINITY) return [];

        const paths = [];
        const queue = [[start, [start]]];

        while (queue.length > 0) {
            const [current, path] = queue.shift();

            if (current === end) {
                paths.push(path);
                continue;
            }

            for (const neighbor of graph.getNeighbors(current)) {
                if (!path.includes(neighbor)) {
                    const newDistance = distances.get(start) + graph.getWeight(current, neighbor);
                    if (newDistance === distances.get(neighbor)) {
                        queue.push([neighbor, [...path, neighbor]]);
                    }
                }
            }
        }

        return paths;
    }

    // PageRank algorithm
    pageRank(graph, dampingFactor = 0.85, epsilon = 1e-6, maxIterations = 100) {
        const vertices = graph.getVertices();
        const n = vertices.length;
        let ranks = new Map();
        let newRanks = new Map();

        // Initialize ranks
        for (const vertex of vertices) {
            ranks.set(vertex, 1 / n);
        }

        for (let iteration = 0; iteration < maxIterations; iteration++) {
            let converged = true;

            for (const vertex of vertices) {
                let rankSum = 0;
                const inNeighbors = this.getInNeighbors(graph, vertex);

                for (const neighbor of inNeighbors) {
                    const outDegree = graph.getNeighbors(neighbor).size;
                    if (outDegree > 0) {
                        rankSum += ranks.get(neighbor) / outDegree;
                    }
                }

                const newRank = (1 - dampingFactor) / n + dampingFactor * rankSum;
                newRanks.set(vertex, newRank);

                if (Math.abs(newRank - ranks.get(vertex)) > epsilon) {
                    converged = false;
                }
            }

            ranks = new Map(newRanks);
            if (converged) break;
        }

        return ranks;
    }

    // Get incoming neighbors
    getInNeighbors(graph, vertex) {
        const inNeighbors = [];
        for (const v of graph.getVertices()) {
            if (graph.getNeighbors(v).has(vertex)) {
                inNeighbors.push(v);
            }
        }
        return inNeighbors;
    }

    // Community detection (Girvan-Newman algorithm)
    communityDetection(graph, maxCommunities = null) {
        let communities = graph.getVertices().map(v => [v]);
        const betweenness = this.edgeBetweennessCentrality(graph);

        while (communities.length < (maxCommunities || graph.getVertices().length)) {
            // Find edge with highest betweenness
            let maxBetweenness = -1;
            let edgeToRemove = null;

            for (const [edge, centrality] of betweenness) {
                if (centrality > maxBetweenness) {
                    maxBetweenness = centrality;
                    edgeToRemove = edge;
                }
            }

            if (!edgeToRemove || maxBetweenness === 0) break;

            // Remove edge
            const [u, v] = edgeToRemove.split('-').map(x => parseInt(x));
            graph.removeEdge(u, v);

            // Recalculate betweenness
            const newBetweenness = this.edgeBetweennessCentrality(graph);

            // Update communities
            communities = this.updateCommunities(graph);

            betweenness.clear();
            for (const [edge, centrality] of newBetweenness) {
                betweenness.set(edge, centrality);
            }
        }

        return communities;
    }

    // Edge betweenness centrality
    edgeBetweennessCentrality(graph) {
        const betweenness = new Map();
        const vertices = graph.getVertices();

        for (let i = 0; i < vertices.length; i++) {
            for (let j = i + 1; j < vertices.length; j++) {
                const paths = this.allShortestPaths(graph, vertices[i], vertices[j]);

                for (const path of paths) {
                    for (let k = 0; k < path.length - 1; k++) {
                        const edge = `${path[k]}-${path[k + 1]}`;
                        betweenness.set(edge, (betweenness.get(edge) || 0) + 1 / paths.length);
                    }
                }
            }
        }

        return betweenness;
    }

    // Update communities after edge removal
    updateCommunities(graph) {
        const visited = new Set();
        const communities = [];

        for (const vertex of graph.getVertices()) {
            if (!visited.has(vertex)) {
                const community = [];
                const queue = [vertex];
                visited.add(vertex);

                while (queue.length > 0) {
                    const current = queue.shift();
                    community.push(current);

                    for (const neighbor of graph.getNeighbors(current)) {
                        if (!visited.has(neighbor)) {
                            visited.add(neighbor);
                            queue.push(neighbor);
                        }
                    }
                }

                communities.push(community);
            }
        }

        return communities;
    }

    // Graph isomorphism testing (simplified)
    isIsomorphic(graph1, graph2) {
        const v1 = graph1.getVertices().length;
        const v2 = graph2.getVertices().length;

        if (v1 !== v2) return false;

        const e1 = graph1.getEdges().length;
        const e2 = graph2.getEdges().length;

        if (e1 !== e2) return false;

        // Check degree sequences
        const degrees1 = graph1.getVertices().map(v => graph1.getNeighbors(v).size).sort();
        const degrees2 = graph2.getVertices().map(v => graph2.getNeighbors(v).size).sort();

        return degrees1.every((d, i) => d === degrees2[i]);
    }

    // Random graph generation (Erdős–Rényi model)
    randomGraph(n, p) {
        const graph = new Graph();

        // Add vertices
        for (let i = 0; i < n; i++) {
            graph.addVertex(i);
        }

        // Add edges randomly
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                if (Math.random() < p) {
                    graph.addEdge(i, j);
                }
            }
        }

        return graph;
    }

    // Small world network (Watts-Strogatz model)
    smallWorldNetwork(n, k, p) {
        const graph = new Graph();

        // Add vertices
        for (let i = 0; i < n; i++) {
            graph.addVertex(i);
        }

        // Create regular lattice
        for (let i = 0; i < n; i++) {
            for (let j = 1; j <= k/2; j++) {
                const neighbor = (i + j) % n;
                graph.addEdge(i, neighbor);
            }
        }

        // Rewire edges with probability p
        const edges = graph.getEdges();
        for (const [u, v] of edges) {
            if (Math.random() < p) {
                // Remove original edge
                graph.removeEdge(u, v);

                // Add new random edge
                let newNeighbor;
                do {
                    newNeighbor = Math.floor(Math.random() * n);
                } while (newNeighbor === u || graph.getNeighbors(u).has(newNeighbor));

                graph.addEdge(u, newNeighbor);
            }
        }

        return graph;
    }

    // Scale-free network (Barabási-Albert model)
    scaleFreeNetwork(n, m) {
        const graph = new Graph();

        // Start with complete graph of m+1 vertices
        for (let i = 0; i <= m; i++) {
            graph.addVertex(i);
            for (let j = 0; j < i; j++) {
                graph.addEdge(i, j);
            }
        }

        // Add remaining vertices
        for (let i = m + 1; i < n; i++) {
            graph.addVertex(i);
            const degrees = new Map();

            // Calculate attachment probabilities
            for (const vertex of graph.getVertices()) {
                if (vertex !== i) {
                    degrees.set(vertex, graph.getNeighbors(vertex).size);
                }
            }

            const totalDegree = Array.from(degrees.values()).reduce((a, b) => a + b, 0);

            // Attach to m existing vertices
            const targets = new Set();
            while (targets.size < m) {
                let rand = Math.random() * totalDegree;
                for (const [vertex, degree] of degrees) {
                    rand -= degree;
                    if (rand <= 0 && !targets.has(vertex)) {
                        targets.add(vertex);
                        graph.addEdge(i, vertex);
                        break;
                    }
                }
            }
        }

        return graph;
    }
}

// Export for use in other scripts
window.GraphTheoryGenius = GraphTheoryGenius;
