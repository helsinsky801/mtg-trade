// Optimization Oracle - Advanced Optimization Algorithms for Portfolio and Trading Strategies

class OptimizationOracle {
    constructor() {
        this.maxIterations = 1000;
        this.tolerance = 1e-6;
        this.learningRate = 0.01;
        this.populationSize = 50;
        this.mutationRate = 0.1;
    }

    // Gradient descent optimization
    gradientDescent(objectiveFunction, gradientFunction, initialPoint, learningRate = this.learningRate, maxIter = this.maxIterations) {
        let x = [...initialPoint];
        const history = [x.slice()];

        for (let i = 0; i < maxIter; i++) {
            const gradient = gradientFunction(x);
            const step = gradient.map(g => -learningRate * g);

            x = x.map((val, idx) => val + step[idx]);
            history.push(x.slice());

            // Check convergence
            const gradientNorm = Math.sqrt(gradient.reduce((sum, g) => sum + g * g, 0));
            if (gradientNorm < this.tolerance) {
                break;
            }
        }

        return {
            solution: x,
            objectiveValue: objectiveFunction(x),
            history: history,
            converged: true
        };
    }

    // Newton's method for optimization
    newtonMethod(objectiveFunction, gradientFunction, hessianFunction, initialPoint, maxIter = this.maxIterations) {
        let x = [...initialPoint];
        const history = [x.slice()];

        for (let i = 0; i < maxIter; i++) {
            const gradient = gradientFunction(x);
            const hessian = hessianFunction(x);

            // Solve H * d = -g
            const direction = this.solveLinearSystem(hessian, gradient.map(g => -g));

            x = x.map((val, idx) => val + direction[idx]);
            history.push(x.slice());

            // Check convergence
            const gradientNorm = Math.sqrt(gradient.reduce((sum, g) => sum + g * g, 0));
            if (gradientNorm < this.tolerance) {
                break;
            }
        }

        return {
            solution: x,
            objectiveValue: objectiveFunction(x),
            history: history
        };
    }

    // Solve linear system using Gaussian elimination
    solveLinearSystem(A, b) {
        const n = A.length;
        const augmented = A.map((row, i) => [...row, b[i]]);

        // Forward elimination
        for (let i = 0; i < n; i++) {
            let maxRow = i;
            for (let k = i + 1; k < n; k++) {
                if (Math.abs(augmented[k][i]) > Math.abs(augmented[maxRow][i])) {
                    maxRow = k;
                }
            }

            [augmented[i], augmented[maxRow]] = [augmented[maxRow], augmented[i]];

            for (let k = i + 1; k < n; k++) {
                const factor = augmented[k][i] / augmented[i][i];
                for (let j = i; j <= n; j++) {
                    augmented[k][j] -= factor * augmented[i][j];
                }
            }
        }

        // Back substitution
        const x = new Array(n);
        for (let i = n - 1; i >= 0; i--) {
            x[i] = augmented[i][n];
            for (let j = i + 1; j < n; j++) {
                x[i] -= augmented[i][j] * x[j];
            }
            x[i] /= augmented[i][i];
        }

        return x;
    }

    // Conjugate gradient method
    conjugateGradient(objectiveFunction, gradientFunction, initialPoint, maxIter = this.maxIterations) {
        let x = [...initialPoint];
        let g = gradientFunction(x);
        let d = g.map(val => -val);
        const history = [x.slice()];

        for (let i = 0; i < maxIter; i++) {
            // Line search for step size
            const alpha = this.lineSearch(objectiveFunction, gradientFunction, x, d);

            // Update position
            x = x.map((val, idx) => val + alpha * d[idx]);
            history.push(x.slice());

            const g_new = gradientFunction(x);

            // Check convergence
            const gradientNorm = Math.sqrt(g_new.reduce((sum, val) => sum + val * val, 0));
            if (gradientNorm < this.tolerance) {
                break;
            }

            // Conjugate direction update
            const beta = g_new.reduce((sum, val, idx) => sum + val * val, 0) /
                        g.reduce((sum, val, idx) => sum + val * val, 0);

            d = g_new.map((val, idx) => -val + beta * d[idx]);
            g = g_new.slice();
        }

        return {
            solution: x,
            objectiveValue: objectiveFunction(x),
            history: history
        };
    }

    // Line search using backtracking
    lineSearch(objectiveFunction, gradientFunction, x, d, alpha = 1, rho = 0.5, c = 1e-4) {
        const f0 = objectiveFunction(x);
        const g0 = gradientFunction(x);
        const dg0 = g0.reduce((sum, val, idx) => sum + val * d[idx], 0);

        while (objectiveFunction(x.map((val, idx) => val + alpha * d[idx])) >
               f0 + c * alpha * dg0) {
            alpha *= rho;
        }

        return alpha;
    }

    // Genetic algorithm
    geneticAlgorithm(objectiveFunction, bounds, populationSize = this.populationSize, maxGenerations = 100) {
        let population = this.initializePopulation(bounds, populationSize);
        let bestSolution = null;
        let bestFitness = -Infinity;

        for (let generation = 0; generation < maxGenerations; generation++) {
            // Evaluate fitness
            const fitness = population.map(individual => objectiveFunction(individual));

            // Track best solution
            const maxFitnessIndex = fitness.indexOf(Math.max(...fitness));
            if (fitness[maxFitnessIndex] > bestFitness) {
                bestFitness = fitness[maxFitnessIndex];
                bestSolution = population[maxFitnessIndex].slice();
            }

            // Selection
            const selected = this.tournamentSelection(population, fitness, populationSize);

            // Crossover
            const offspring = [];
            for (let i = 0; i < populationSize; i += 2) {
                const parent1 = selected[i];
                const parent2 = selected[i + 1] || selected[0];
                const children = this.crossover(parent1, parent2);
                offspring.push(...children);
            }

            // Mutation
            population = offspring.map(individual =>
                this.mutate(individual, bounds, this.mutationRate)
            );
        }

        return {
            solution: bestSolution,
            objectiveValue: bestFitness
        };
    }

    // Initialize population
    initializePopulation(bounds, size) {
        const population = [];
        for (let i = 0; i < size; i++) {
            const individual = bounds.map(([min, max]) =>
                min + Math.random() * (max - min)
            );
            population.push(individual);
        }
        return population;
    }

    // Tournament selection
    tournamentSelection(population, fitness, tournamentSize = 3) {
        const selected = [];

        for (let i = 0; i < population.length; i++) {
            const tournament = [];
            for (let j = 0; j < tournamentSize; j++) {
                const randomIndex = Math.floor(Math.random() * population.length);
                tournament.push({
                    individual: population[randomIndex],
                    fitness: fitness[randomIndex]
                });
            }

            tournament.sort((a, b) => b.fitness - a.fitness);
            selected.push(tournament[0].individual.slice());
        }

        return selected;
    }

    // Crossover operator
    crossover(parent1, parent2, crossoverRate = 0.8) {
        if (Math.random() > crossoverRate) {
            return [parent1.slice(), parent2.slice()];
        }

        const point = Math.floor(Math.random() * parent1.length);
        const child1 = [...parent1.slice(0, point), ...parent2.slice(point)];
        const child2 = [...parent2.slice(0, point), ...parent1.slice(point)];

        return [child1, child2];
    }

    // Mutation operator
    mutate(individual, bounds, mutationRate) {
        return individual.map((gene, idx) => {
            if (Math.random() < mutationRate) {
                const [min, max] = bounds[idx];
                const range = max - min;
                const mutation = (Math.random() - 0.5) * range * 0.1;
                return Math.max(min, Math.min(max, gene + mutation));
            }
            return gene;
        });
    }

    // Particle swarm optimization
    particleSwarmOptimization(objectiveFunction, bounds, numParticles = 30, maxIterations = this.maxIterations) {
        const dimension = bounds.length;
        let particles = [];
        let globalBest = null;
        let globalBestFitness = -Infinity;

        // Initialize particles
        for (let i = 0; i < numParticles; i++) {
            const position = bounds.map(([min, max]) => min + Math.random() * (max - min));
            const velocity = bounds.map(() => (Math.random() - 0.5) * 2);
            const personalBest = position.slice();
            const personalBestFitness = objectiveFunction(position);

            particles.push({
                position: position,
                velocity: velocity,
                personalBest: personalBest,
                personalBestFitness: personalBestFitness
            });

            if (personalBestFitness > globalBestFitness) {
                globalBest = position.slice();
                globalBestFitness = personalBestFitness;
            }
        }

        const w = 0.7; // Inertia weight
        const c1 = 1.4; // Cognitive coefficient
        const c2 = 1.4; // Social coefficient

        for (let iter = 0; iter < maxIterations; iter++) {
            particles.forEach(particle => {
                // Update velocity
                for (let d = 0; d < dimension; d++) {
                    const r1 = Math.random();
                    const r2 = Math.random();

                    const cognitive = c1 * r1 * (particle.personalBest[d] - particle.position[d]);
                    const social = c2 * r2 * (globalBest[d] - particle.position[d]);

                    particle.velocity[d] = w * particle.velocity[d] + cognitive + social;
                }

                // Update position
                for (let d = 0; d < dimension; d++) {
                    particle.position[d] += particle.velocity[d];

                    // Clamp to bounds
                    const [min, max] = bounds[d];
                    particle.position[d] = Math.max(min, Math.min(max, particle.position[d]));
                }

                // Update personal best
                const fitness = objectiveFunction(particle.position);
                if (fitness > particle.personalBestFitness) {
                    particle.personalBest = particle.position.slice();
                    particle.personalBestFitness = fitness;

                    if (fitness > globalBestFitness) {
                        globalBest = particle.position.slice();
                        globalBestFitness = fitness;
                    }
                }
            });
        }

        return {
            solution: globalBest,
            objectiveValue: globalBestFitness
        };
    }

    // Portfolio optimization using Markowitz model
    portfolioOptimization(expectedReturns, covarianceMatrix, riskTolerance = 1) {
        const numAssets = expectedReturns.length;

        // Objective: maximize expected return - riskTolerance * variance
        const objective = (weights) => {
            const expectedReturn = weights.reduce((sum, w, i) => sum + w * expectedReturns[i], 0);
            const variance = this.portfolioVariance(weights, covarianceMatrix);
            return expectedReturn - riskTolerance * variance;
        };

        // Gradient of objective function
        const gradient = (weights) => {
            const grad = [];
            for (let i = 0; i < numAssets; i++) {
                let dExpected = expectedReturns[i];
                let dVariance = 0;

                for (let j = 0; j < numAssets; j++) {
                    dVariance += 2 * weights[j] * covarianceMatrix[i][j];
                }

                grad.push(dExpected - riskTolerance * dVariance);
            }
            return grad;
        };

        // Constraints: weights sum to 1, non-negative
        const initialWeights = new Array(numAssets).fill(1/numAssets);

        // Use gradient descent with projection
        return this.constrainedOptimization(objective, gradient, initialWeights,
                                          this.portfolioConstraints(numAssets));
    }

    // Portfolio variance calculation
    portfolioVariance(weights, covarianceMatrix) {
        let variance = 0;
        for (let i = 0; i < weights.length; i++) {
            for (let j = 0; j < weights.length; j++) {
                variance += weights[i] * weights[j] * covarianceMatrix[i][j];
            }
        }
        return variance;
    }

    // Portfolio constraints
    portfolioConstraints(numAssets) {
        return {
            equality: (weights) => weights.reduce((sum, w) => sum + w, 0) - 1, // Sum to 1
            inequality: weights.map((_, i) => (w) => w[i]) // Non-negative
        };
    }

    // Constrained optimization using projected gradient
    constrainedOptimization(objective, gradient, initialPoint, constraints) {
        let x = [...initialPoint];
        const history = [x.slice()];

        for (let i = 0; i < this.maxIterations; i++) {
            const grad = gradient(x);
            const step = grad.map(g => -this.learningRate * g);

            // Take step
            let x_new = x.map((val, idx) => val + step[idx]);

            // Project onto constraints
            x_new = this.projectOntoConstraints(x_new, constraints);

            history.push(x_new.slice());

            // Check convergence
            const diff = Math.sqrt(x_new.reduce((sum, val, idx) => sum + Math.pow(val - x[idx], 2), 0));
            if (diff < this.tolerance) {
                break;
            }

            x = x_new.slice();
        }

        return {
            solution: x,
            objectiveValue: objective(x),
            history: history
        };
    }

    // Project onto constraints
    projectOntoConstraints(x, constraints) {
        // Handle equality constraint (sum to 1)
        const sum = x.reduce((a, b) => a + b, 0);
        x = x.map(val => val / sum);

        // Handle inequality constraints (non-negative)
        x = x.map(val => Math.max(0, val));

        // Renormalize after projection
        const newSum = x.reduce((a, b) => a + b, 0);
        x = x.map(val => val / newSum);

        return x;
    }

    // Simulated annealing
    simulatedAnnealing(objectiveFunction, bounds, initialTemperature = 100, coolingRate = 0.95, maxIterations = this.maxIterations) {
        let current = bounds.map(([min, max]) => min + Math.random() * (max - min));
        let currentEnergy = objectiveFunction(current);
        let best = current.slice();
        let bestEnergy = currentEnergy;
        let temperature = initialTemperature;

        for (let i = 0; i < maxIterations; i++) {
            // Generate neighbor
            const neighbor = current.map((val, idx) => {
                const [min, max] = bounds[idx];
                const range = max - min;
                const perturbation = (Math.random() - 0.5) * range * temperature / initialTemperature;
                return Math.max(min, Math.min(max, val + perturbation));
            });

            const neighborEnergy = objectiveFunction(neighbor);

            // Accept better solution
            if (neighborEnergy > currentEnergy) {
                current = neighbor.slice();
                currentEnergy = neighborEnergy;

                if (neighborEnergy > bestEnergy) {
                    best = neighbor.slice();
                    bestEnergy = neighborEnergy;
                }
            }
            // Accept worse solution with probability
            else {
                const acceptanceProbability = Math.exp((neighborEnergy - currentEnergy) / temperature);
                if (Math.random() < acceptanceProbability) {
                    current = neighbor.slice();
                    currentEnergy = neighborEnergy;
                }
            }

            // Cool down
            temperature *= coolingRate;
        }

        return {
            solution: best,
            objectiveValue: bestEnergy
        };
    }

    // Quadratic programming for portfolio optimization
    quadraticProgramming(P, q, G, h, A, b) {
        // Minimize (1/2)x^T P x + q^T x
        // Subject to Gx <= h, Ax = b

        // Use active set method
        const n = P.length;
        let x = new Array(n).fill(0);
        let activeSet = [];

        for (let iteration = 0; iteration < this.maxIterations; iteration++) {
            // Solve equality constrained QP
            const [x_eq, lambda] = this.solveEqualityConstrainedQP(P, q, A, b, activeSet);

            // Check KKT conditions
            const violations = this.checkInequalityViolations(G, h, x_eq);

            if (violations.length === 0) {
                return x_eq; // Optimal solution found
            }

            // Add most violated constraint to active set
            const mostViolated = violations[0];
            activeSet.push(mostViolated.index);

            x = x_eq.slice();
        }

        return x;
    }

    // Solve equality constrained quadratic program
    solveEqualityConstrainedQP(P, q, A, b, activeSet) {
        // This is a simplified implementation
        // In practice, you'd use a proper QP solver
        return [new Array(P.length).fill(0), []];
    }

    // Check inequality constraint violations
    checkInequalityViolations(G, h, x) {
        const violations = [];

        for (let i = 0; i < G.length; i++) {
            const constraint = G[i].reduce((sum, coeff, j) => sum + coeff * x[j], 0);
            const violation = constraint - h[i];

            if (violation > 0) {
                violations.push({ index: i, violation: violation });
            }
        }

        violations.sort((a, b) => b.violation - a.violation);
        return violations;
    }

    // Stochastic gradient descent for large-scale optimization
    stochasticGradientDescent(objectiveFunction, gradientFunction, data, initialPoint, batchSize = 32, learningRate = this.learningRate, maxEpochs = 100) {
        let x = [...initialPoint];
        const numBatches = Math.ceil(data.length / batchSize);

        for (let epoch = 0; epoch < maxEpochs; epoch++) {
            // Shuffle data
            const shuffledData = this.shuffleArray(data.slice());

            for (let batch = 0; batch < numBatches; batch++) {
                const batchData = shuffledData.slice(batch * batchSize, (batch + 1) * batchSize);

                // Compute stochastic gradient
                const stochasticGradient = this.computeStochasticGradient(gradientFunction, batchData, x);

                // Update parameters
                x = x.map((val, idx) => val - learningRate * stochasticGradient[idx]);
            }

            // Learning rate decay
            learningRate *= 0.99;
        }

        return {
            solution: x,
            objectiveValue: objectiveFunction(x)
        };
    }

    // Compute stochastic gradient
    computeStochasticGradient(gradientFunction, batchData, x) {
        const gradients = batchData.map(point => gradientFunction(x, point));
        const batchSize = gradients.length;
        const dimension = gradients[0].length;

        const stochasticGradient = new Array(dimension).fill(0);
        for (let d = 0; d < dimension; d++) {
            for (let i = 0; i < batchSize; i++) {
                stochasticGradient[d] += gradients[i][d];
            }
            stochasticGradient[d] /= batchSize;
        }

        return stochasticGradient;
    }

    // Shuffle array
    shuffleArray(array) {
        const shuffled = array.slice();
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
}

// Export for use in other scripts
window.OptimizationOracle = OptimizationOracle;
