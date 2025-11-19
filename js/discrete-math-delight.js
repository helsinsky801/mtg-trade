// Discrete Math Delight Animation - Full Mathematical Trading Animation
// This script creates discrete mathematics-based animations including graph theory, combinatorics, and number theory
// Using complete mathematical formulas and sum calculations

(function() {
    'use strict';

    // Graph theory functions
    function createAdjacencyMatrix(vertices, edges) {
        const matrix = Array(vertices).fill().map(() => Array(vertices).fill(0));
        edges.forEach(([u, v]) => {
            matrix[u][v] = 1;
            matrix[v][u] = 1; // Undirected graph
        });
        return matrix;
    }

    function depthFirstSearch(adjMatrix, startVertex, visited = new Set()) {
        visited.add(startVertex);
        const path = [startVertex];

        for (let i = 0; i < adjMatrix.length; i++) {
            if (adjMatrix[startVertex][i] === 1 && !visited.has(i)) {
                path.push(...depthFirstSearch(adjMatrix, i, visited));
            }
        }

        return path;
    }

    function breadthFirstSearch(adjMatrix, startVertex) {
        const visited = new Set();
        const queue = [startVertex];
        const path = [];
        visited.add(startVertex);

        while (queue.length > 0) {
            const vertex = queue.shift();
            path.push(vertex);

            for (let i = 0; i < adjMatrix.length; i++) {
                if (adjMatrix[vertex][i] === 1 && !visited.has(i)) {
                    visited.add(i);
                    queue.push(i);
                }
            }
        }

        return path;
    }

    function findShortestPath(adjMatrix, start, end) {
        const distances = Array(adjMatrix.length).fill(Infinity);
        const previous = Array(adjMatrix.length).fill(null);
        const visited = new Set();

        distances[start] = 0;

        while (visited.size < adjMatrix.length) {
            let minDistance = Infinity;
            let minVertex = null;

            for (let i = 0; i < adjMatrix.length; i++) {
                if (!visited.has(i) && distances[i] < minDistance) {
                    minDistance = distances[i];
                    minVertex = i;
                }
            }

            if (minVertex === null) break;

            visited.add(minVertex);

            for (let i = 0; i < adjMatrix.length; i++) {
                if (adjMatrix[minVertex][i] === 1 && !visited.has(i)) {
                    const newDistance = distances[minVertex] + 1;
                    if (newDistance < distances[i]) {
                        distances[i] = newDistance;
                        previous[i] = minVertex;
                    }
                }
            }
        }

        // Reconstruct path
        const path = [];
        let current = end;
        while (current !== null) {
            path.unshift(current);
            current = previous[current];
        }

        return path[0] === start ? path : [];
    }

    // Combinatorics functions
    function factorial(n) {
        if (n === 0 || n === 1) return 1;
        return n * factorial(n - 1);
    }

    function binomialCoefficient(n, k) {
        if (k > n) return 0;
        return factorial(n) / (factorial(k) * factorial(n - k));
    }

    function permutations(n, r) {
        if (r > n) return 0;
        return factorial(n) / factorial(n - r);
    }

    function combinations(n, r) {
        return binomialCoefficient(n, r);
    }

    function stirlingFirstKind(n, k) {
        if (n === k) return 1;
        if (k === 0 || n === 0) return 0;
        return (n - 1) * stirlingFirstKind(n - 1, k) + stirlingFirstKind(n - 1, k - 1);
    }

    function stirlingSecondKind(n, k) {
        if (n === 0 && k === 0) return 1;
        if (n === 0 || k === 0) return 0;
        return k * stirlingSecondKind(n - 1, k) + stirlingSecondKind(n - 1, k - 1);
    }

    function bellNumber(n) {
        let sum = 0;
        for (let k = 0; k <= n; k++) {
            sum += stirlingSecondKind(n, k);
        }
        return sum;
    }

    // Number theory functions
    function greatestCommonDivisor(a, b) {
        while (b !== 0) {
            const temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    }

    function leastCommonMultiple(a, b) {
        return (a * b) / greatestCommonDivisor(a, b);
    }

    function extendedEuclidean(a, b) {
        if (b === 0) return { gcd: a, x: 1, y: 0 };

        const result = extendedEuclidean(b, a % b);
        return {
            gcd: result.gcd,
            x: result.y,
            y: result.x - Math.floor(a / b) * result.y
        };
    }

    function modularInverse(a, m) {
        const result = extendedEuclidean(a, m);
        if (result.gcd !== 1) return null; // No inverse exists
        return ((result.x % m) + m) % m;
    }

    function chineseRemainderTheorem(congruences) {
        const product = congruences.reduce((prod, [a, m]) => prod * m, 1);
        let sum = 0;

        for (const [a, m] of congruences) {
            const p = product / m;
            const inv = modularInverse(p, m);
            if (inv === null) return null; // No solution
            sum += a * p * inv;
        }

        return sum % product;
    }

    function eulerTotient(n) {
        let result = n;
        for (let i = 2; i * i <= n; i++) {
            if (n % i === 0) {
                while (n % i === 0) n /= i;
                result -= result / i;
            }
        }
        if (n > 1) result -= result / n;
        return result;
    }

    function isPrime(n) {
        if (n <= 1) return false;
        if (n <= 3) return true;
        if (n % 2 === 0 || n % 3 === 0) return false;

        for (let i = 5; i * i <= n; i += 6) {
            if (n % i === 0 || n % (i + 2) === 0) return false;
        }

        return true;
    }

    function primeFactorization(n) {
        const factors = {};
        let i = 2;

        while (i * i <= n) {
            while (n % i === 0) {
                factors[i] = (factors[i] || 0) + 1;
                n /= i;
            }
            i++;
        }

        if (n > 1) factors[n] = (factors[n] || 0) + 1;
        return factors;
    }

    // Set theory functions
    function powerSet(set) {
        const subsets = [[]];
        for (const element of set) {
            const newSubsets = subsets.map(subset => [...subset, element]);
            subsets.push(...newSubsets);
        }
        return subsets;
    }

    function cartesianProduct(setA, setB) {
        const product = [];
        for (const a of setA) {
            for (const b of setB) {
                product.push([a, b]);
            }
        }
        return product;
    }

    function setUnion(setA, setB) {
        return [...new Set([...setA, ...setB])];
    }

    function setIntersection(setA, setB) {
        return setA.filter(x => setB.includes(x));
    }

    function setDifference(setA, setB) {
        return setA.filter(x => !setB.includes(x));
    }

    // Logic and boolean algebra
    function truthTable(expression, variables) {
        const n = variables.length;
        const table = [];

        for (let i = 0; i < Math.pow(2, n); i++) {
            const assignment = {};
            for (let j = 0; j < n; j++) {
                assignment[variables[j]] = (i >> j) & 1;
            }

            const result = evaluateBooleanExpression(expression, assignment);
            table.push({ ...assignment, result });
        }

        return table;
    }

    function evaluateBooleanExpression(expression, assignment) {
        // Simplified boolean expression evaluator
        // This would need a proper parser for complex expressions
        return assignment[expression] || false;
    }

    function booleanSimplify(expression) {
        // Karnaugh map simplification (simplified)
        // This is a complex topic; simplified implementation
        return expression; // Placeholder
    }

    // Create canvas for discrete math animation
    function createDiscreteMathCanvas() {
        const section = document.querySelector('.section');
        if (!section) return null;

        const canvas = document.createElement('canvas');
        canvas.id = 'discrete-math-canvas';
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '1';

        section.appendChild(canvas);
        return canvas;
    }

    // Draw discrete math visualizations
    function drawDiscreteMathVisualization(canvas, ctx, time) {
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;

        ctx.clearRect(0, 0, width, height);

        // Animate graph theory visualization
        const vertices = 6;
        const edges = [[0,1], [0,2], [1,3], [2,3], [2,4], [3,5], [4,5]];
        const adjMatrix = createAdjacencyMatrix(vertices, edges);

        // Draw graph
        const vertexPositions = [];
        for (let i = 0; i < vertices; i++) {
            const angle = (i / vertices) * 2 * Math.PI + time * 0.001;
            const radius = 60;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            vertexPositions.push({ x, y });
        }

        // Draw edges
        ctx.strokeStyle = 'rgba(76, 175, 80, 0.6)';
        ctx.lineWidth = 2;
        edges.forEach(([u, v]) => {
            ctx.beginPath();
            ctx.moveTo(vertexPositions[u].x, vertexPositions[u].y);
            ctx.lineTo(vertexPositions[v].x, vertexPositions[v].y);
            ctx.stroke();
        });

        // Draw vertices
        ctx.fillStyle = 'rgba(255, 193, 7, 0.8)';
        vertexPositions.forEach((pos, i) => {
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, 8, 0, 2 * Math.PI);
            ctx.fill();

            ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(i.toString(), pos.x, pos.y + 4);
            ctx.fillStyle = 'rgba(255, 193, 7, 0.8)';
        });

        // Animate path finding
        const startVertex = Math.floor(time * 0.001) % vertices;
        const endVertex = (startVertex + 3) % vertices;
        const path = findShortestPath(adjMatrix, startVertex, endVertex);

        if (path.length > 1) {
            ctx.strokeStyle = 'rgba(244, 67, 54, 0.8)';
            ctx.lineWidth = 4;
            for (let i = 0; i < path.length - 1; i++) {
                const u = path[i];
                const v = path[i + 1];
                ctx.beginPath();
                ctx.moveTo(vertexPositions[u].x, vertexPositions[u].y);
                ctx.lineTo(vertexPositions[v].x, vertexPositions[v].y);
                ctx.stroke();
            }
        }

        // Display combinatorial calculations
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '14px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(`C(5,2) = ${binomialCoefficient(5, 2)}`, 10, 30);
        ctx.fillText(`P(5,3) = ${permutations(5, 3)}`, 10, 50);
        ctx.fillText(`Bell(4) = ${bellNumber(4)}`, 10, 70);
        ctx.fillText(`φ(12) = ${eulerTotient(12)}`, 10, 90);

        // Animate set theory visualization
        const setA = [1, 2, 3, 4];
        const setB = [3, 4, 5, 6];
        const union = setUnion(setA, setB);
        const intersection = setIntersection(setA, setB);

        // Draw Venn diagram circles
        const circleRadius = 40;
        const circle1X = centerX - 60;
        const circle2X = centerX + 60;

        ctx.strokeStyle = 'rgba(102, 126, 234, 0.6)';
        ctx.lineWidth = 2;

        // Circle A
        ctx.beginPath();
        ctx.arc(circle1X, centerY + 100, circleRadius, 0, 2 * Math.PI);
        ctx.stroke();

        // Circle B
        ctx.beginPath();
        ctx.arc(circle2X, centerY + 100, circleRadius, 0, 2 * Math.PI);
        ctx.stroke();

        // Label sets
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('A', circle1X, centerY + 100);
        ctx.fillText('B', circle2X, centerY + 100);
        ctx.fillText(`A∩B = {${intersection.join(',')}}`, centerX, centerY + 140);
    }

    // Initialize discrete math animation
    function initDiscreteMathAnimation() {
        const canvas = createDiscreteMathCanvas();
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationId;

        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        function animate(time) {
            resizeCanvas();
            drawDiscreteMathVisualization(canvas, ctx, time);
            animationId = requestAnimationFrame(animate);
        }

        resizeCanvas();
        animate(0);

        // Cleanup
        window.addEventListener('beforeunload', () => {
            if (animationId) {
                cancelAnimationFrame(animationId);
            }
        });
    }

    // Advanced discrete math functions
    function generateHamiltonianPath(adjMatrix) {
        // Simplified backtracking for Hamiltonian path
        const n = adjMatrix.length;
        const path = [0];
        const visited = new Set([0]);

        function backtrack(current) {
            if (path.length === n) return true;

            for (let next = 0; next < n; next++) {
                if (adjMatrix[current][next] === 1 && !visited.has(next)) {
                    visited.add(next);
                    path.push(next);

                    if (backtrack(next)) return true;

                    visited.delete(next);
                    path.pop();
                }
            }

            return false;
        }

        return backtrack(0) ? path : [];
    }

    function travelingSalesmanProblem(distances) {
        // Dynamic programming approach (simplified)
        const n = distances.length;
        const memo = Array(1 << n).fill().map(() => Array(n).fill(Infinity));
        memo[1][0] = 0;

        for (let mask = 1; mask < (1 << n); mask++) {
            for (let u = 0; u < n; u++) {
                if ((mask & (1 << u)) === 0) continue;

                for (let v = 0; v < n; v++) {
                    if ((mask & (1 << v)) !== 0) continue;

                    const newMask = mask | (1 << v);
                    memo[newMask][v] = Math.min(memo[newMask][v], memo[mask][u] + distances[u][v]);
                }
            }
        }

        let minCost = Infinity;
        for (let i = 1; i < n; i++) {
            minCost = Math.min(minCost, memo[(1 << n) - 1][i] + distances[i][0]);
        }

        return minCost;
    }

    function knapsackProblem(weights, values, capacity) {
        const n = weights.length;
        const dp = Array(n + 1).fill().map(() => Array(capacity + 1).fill(0));

        for (let i = 1; i <= n; i++) {
            for (let w = 0; w <= capacity; w++) {
                if (weights[i - 1] <= w) {
                    dp[i][w] = Math.max(dp[i - 1][w], dp[i - 1][w - weights[i - 1]] + values[i - 1]);
                } else {
                    dp[i][w] = dp[i - 1][w];
                }
            }
        }

        return dp[n][capacity];
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initDiscreteMathAnimation);
    } else {
        initDiscreteMathAnimation();
    }

    // Export functions
    window.DiscreteMathDelight = {
        createAdjacencyMatrix,
        depthFirstSearch,
        breadthFirstSearch,
        findShortestPath,
        factorial,
        binomialCoefficient,
        permutations,
        combinations,
        stirlingFirstKind,
        stirlingSecondKind,
        bellNumber,
        greatestCommonDivisor,
        leastCommonMultiple,
        extendedEuclidean,
        modularInverse,
        chineseRemainderTheorem,
        eulerTotient,
        isPrime,
        primeFactorization,
        powerSet,
        cartesianProduct,
        setUnion,
        setIntersection,
        setDifference,
        truthTable,
        evaluateBooleanExpression,
        booleanSimplify,
        generateHamiltonianPath,
        travelingSalesmanProblem,
        knapsackProblem
    };

})();
