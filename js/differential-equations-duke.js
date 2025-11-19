// Differential Equations Duke - Advanced Differential Equations for Financial Modeling

class DifferentialEquationsDuke {
    constructor() {
        this.timeStep = 0.01;
        this.maxTime = 10;
        this.tolerance = 1e-6;
    }

    // Euler's method for solving ODEs
    eulerMethod(f, initialCondition, timeSpan = [0, this.maxTime], stepSize = this.timeStep) {
        const [t0, tf] = timeSpan;
        const [y0] = initialCondition;

        const steps = Math.floor((tf - t0) / stepSize);
        const t = [];
        const y = [];

        t.push(t0);
        y.push(y0);

        for (let i = 0; i < steps; i++) {
            const tn = t[i];
            const yn = y[i];

            const slope = f(tn, yn);
            const yn1 = yn + stepSize * slope;

            t.push(tn + stepSize);
            y.push(yn1);
        }

        return { t, y };
    }

    // Runge-Kutta 4th order method
    rungeKutta4(f, initialCondition, timeSpan = [0, this.maxTime], stepSize = this.timeStep) {
        const [t0, tf] = timeSpan;
        const [y0] = initialCondition;

        const steps = Math.floor((tf - t0) / stepSize);
        const t = [];
        const y = [];

        t.push(t0);
        y.push(y0);

        for (let i = 0; i < steps; i++) {
            const tn = t[i];
            const yn = y[i];

            const k1 = f(tn, yn);
            const k2 = f(tn + stepSize/2, yn + stepSize/2 * k1);
            const k3 = f(tn + stepSize/2, yn + stepSize/2 * k2);
            const k4 = f(tn + stepSize, yn + stepSize * k3);

            const yn1 = yn + stepSize/6 * (k1 + 2*k2 + 2*k3 + k4);

            t.push(tn + stepSize);
            y.push(yn1);
        }

        return { t, y };
    }

    // Black-Scholes PDE solver using finite difference method
    blackScholesPDE(S0, K, r, sigma, T, optionType = 'call', gridPoints = 100) {
        const dt = T / gridPoints;
        const dS = 2 * S0 / gridPoints; // Asset price range

        // Initialize grid
        let V = Array(gridPoints + 1).fill().map(() =>
            Array(gridPoints + 1).fill(0)
        );

        // Boundary conditions at maturity
        for (let i = 0; i <= gridPoints; i++) {
            const S = i * dS;
            V[gridPoints][i] = optionType === 'call' ?
                Math.max(S - K, 0) : Math.max(K - S, 0);
        }

        // Backward time stepping
        for (let n = gridPoints - 1; n >= 0; n--) {
            for (let i = 1; i < gridPoints; i++) {
                const S = i * dS;
                const delta = (V[n+1][i+1] - V[n+1][i-1]) / (2 * dS);
                const gamma = (V[n+1][i+1] - 2*V[n+1][i] + V[n+1][i-1]) / (dS * dS);

                // Black-Scholes PDE coefficients
                const drift = r * S * delta;
                const diffusion = 0.5 * sigma * sigma * S * S * gamma;

                V[n][i] = V[n+1][i] - dt * (drift + diffusion - r * V[n+1][i]);
            }

            // Boundary conditions
            V[n][0] = 0; // S = 0
            V[n][gridPoints] = optionType === 'call' ?
                (gridPoints * dS - K) * Math.exp(-r * (gridPoints - n) * dt) :
                K * Math.exp(-r * (gridPoints - n) * dt);
        }

        // Find option value at S0
        const index = Math.round(S0 / dS);
        return V[0][index];
    }

    // Stochastic differential equations - Euler-Maruyama method
    eulerMaruyama(drift, diffusion, initialCondition, timeSpan = [0, this.maxTime], stepSize = this.timeStep, numPaths = 1) {
        const [t0, tf] = timeSpan;
        const [y0] = initialCondition;

        const steps = Math.floor((tf - t0) / stepSize);
        const paths = [];

        for (let path = 0; path < numPaths; path++) {
            const t = [t0];
            const y = [y0];

            for (let i = 0; i < steps; i++) {
                const tn = t[i];
                const yn = y[i];

                const dW = Math.sqrt(stepSize) * this.gaussianRandom();
                const yn1 = yn + drift(tn, yn) * stepSize + diffusion(tn, yn) * dW;

                t.push(tn + stepSize);
                y.push(yn1);
            }

            paths.push({ t, y });
        }

        return paths;
    }

    // Gaussian random number generator (Box-Muller transform)
    gaussianRandom() {
        const u1 = Math.random();
        const u2 = Math.random();
        return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    }

    // Geometric Brownian Motion simulation
    geometricBrownianMotion(S0, mu, sigma, T, numSteps = 1000, numPaths = 1) {
        const dt = T / numSteps;

        const drift = (t, S) => mu * S;
        const diffusion = (t, S) => sigma * S;

        return this.eulerMaruyama(drift, diffusion, [S0], [0, T], dt, numPaths);
    }

    // Ornstein-Uhlenbeck process (mean-reverting)
    ornsteinUhlenbeck(theta, mu, sigma, initialValue, T, numSteps = 1000, numPaths = 1) {
        const dt = T / numSteps;

        const drift = (t, X) => theta * (mu - X);
        const diffusion = (t, X) => sigma;

        return this.eulerMaruyama(drift, diffusion, [initialValue], [0, T], dt, numPaths);
    }

    // Heston model for stochastic volatility
    hestonModel(S0, V0, kappa, theta, sigma_v, rho, r, T, numSteps = 1000, numPaths = 1) {
        const dt = T / numSteps;
        const paths = [];

        for (let path = 0; path < numPaths; path++) {
            const t = [0];
            const S = [S0];
            const V = [V0];

            for (let i = 0; i < numSteps; i++) {
                const dW1 = Math.sqrt(dt) * this.gaussianRandom();
                const dW2 = rho * dW1 + Math.sqrt(1 - rho * rho) * Math.sqrt(dt) * this.gaussianRandom();

                const V_current = V[i];
                const S_current = S[i];

                // Volatility process
                const V_next = V_current + kappa * (theta - V_current) * dt +
                               sigma_v * Math.sqrt(Math.max(V_current, 0)) * dW1;
                V.push(Math.max(V_next, 0)); // Ensure non-negative

                // Asset price process
                const S_next = S_current + r * S_current * dt +
                               Math.sqrt(Math.max(V_current, 0)) * S_current * dW2;
                S.push(S_next);

                t.push(t[i] + dt);
            }

            paths.push({ t, S, V });
        }

        return paths;
    }

    // Partial differential equations - heat equation solver
    heatEquation(initialCondition, boundaryConditions, alpha = 1, length = 1, timeSpan = [0, 1], numPoints = 50, numTimes = 100) {
        const dx = length / numPoints;
        const dt = (timeSpan[1] - timeSpan[0]) / numTimes;
        const r = alpha * dt / (dx * dx);

        if (r > 0.5) {
            throw new Error('Stability condition violated: r > 0.5');
        }

        // Initialize grid
        let u = Array(numTimes + 1).fill().map(() =>
            Array(numPoints + 1).fill(0)
        );

        // Initial condition
        for (let i = 0; i <= numPoints; i++) {
            const x = i * dx;
            u[0][i] = initialCondition(x);
        }

        // Boundary conditions
        for (let n = 0; n <= numTimes; n++) {
            const t = n * dt;
            u[n][0] = boundaryConditions.left(t);
            u[n][numPoints] = boundaryConditions.right(t);
        }

        // Finite difference scheme
        for (let n = 0; n < numTimes; n++) {
            for (let i = 1; i < numPoints; i++) {
                u[n+1][i] = u[n][i] + r * (u[n][i-1] - 2*u[n][i] + u[n][i+1]);
            }
        }

        return u;
    }

    // Wave equation solver
    waveEquation(initialDisplacement, initialVelocity, c = 1, length = 1, timeSpan = [0, 1], numPoints = 50, numTimes = 100) {
        const dx = length / numPoints;
        const dt = (timeSpan[1] - timeSpan[0]) / numTimes;
        const r = c * dt / dx;

        if (r > 1) {
            throw new Error('Stability condition violated: r > 1');
        }

        // Initialize grids
        let u_prev = Array(numPoints + 1).fill(0);
        let u_curr = Array(numPoints + 1).fill(0);
        let u_next = Array(numPoints + 1).fill(0);

        // Initial conditions
        for (let i = 0; i <= numPoints; i++) {
            const x = i * dx;
            u_curr[i] = initialDisplacement(x);
            u_prev[i] = u_curr[i] - dt * initialVelocity(x) + 0.5 * r * r * (u_curr[i-1] || 0 - 2*u_curr[i] + (u_curr[i+1] || 0));
        }

        const solutions = [u_curr.slice()];

        // Time stepping
        for (let n = 1; n < numTimes; n++) {
            for (let i = 1; i < numPoints; i++) {
                u_next[i] = 2*u_curr[i] - u_prev[i] + r*r * (u_curr[i-1] - 2*u_curr[i] + u_curr[i+1]);
            }

            // Boundary conditions (fixed ends)
            u_next[0] = 0;
            u_next[numPoints] = 0;

            u_prev = u_curr.slice();
            u_curr = u_next.slice();
            u_next = Array(numPoints + 1).fill(0);

            solutions.push(u_curr.slice());
        }

        return solutions;
    }

    // Lotka-Volterra equations (predator-prey model)
    lotkaVolterra(alpha, beta, gamma, delta, initialPrey, initialPredator, T = 10, numSteps = 1000) {
        const dt = T / numSteps;

        const prey = [initialPrey];
        const predator = [initialPredator];
        const t = [0];

        for (let i = 0; i < numSteps; i++) {
            const x = prey[i];     // prey population
            const y = predator[i]; // predator population

            const dx = (alpha * x - beta * x * y) * dt;
            const dy = (-gamma * y + delta * x * y) * dt;

            prey.push(x + dx);
            predator.push(y + dy);
            t.push(t[i] + dt);
        }

        return { t, prey, predator };
    }

    // SIR epidemic model
    sirModel(beta, gamma, S0, I0, R0, T = 100, numSteps = 1000) {
        const dt = T / numSteps;
        const N = S0 + I0 + R0; // Total population

        const S = [S0];
        const I = [I0];
        const R = [R0];
        const t = [0];

        for (let i = 0; i < numSteps; i++) {
            const s = S[i];
            const i_val = I[i];
            const r = R[i];

            const dS = (-beta * s * i_val / N) * dt;
            const dI = (beta * s * i_val / N - gamma * i_val) * dt;
            const dR = (gamma * i_val) * dt;

            S.push(s + dS);
            I.push(i_val + dI);
            R.push(r + dR);
            t.push(t[i] + dt);
        }

        return { t, S, I, R };
    }

    // Lorenz system (chaotic attractor)
    lorenzSystem(sigma = 10, rho = 28, beta = 8/3, initialConditions = [1, 1, 1], T = 50, numSteps = 5000) {
        const dt = T / numSteps;

        const x = [initialConditions[0]];
        const y = [initialConditions[1]];
        const z = [initialConditions[2]];
        const t = [0];

        for (let i = 0; i < numSteps; i++) {
            const xn = x[i];
            const yn = y[i];
            const zn = z[i];

            const dx = sigma * (yn - xn) * dt;
            const dy = (xn * (rho - zn) - yn) * dt;
            const dz = (xn * yn - beta * zn) * dt;

            x.push(xn + dx);
            y.push(yn + dy);
            z.push(zn + dz);
            t.push(t[i] + dt);
        }

        return { t, x, y, z };
    }

    // Delay differential equations - Mackey-Glass equation
    mackeyGlass(a = 0.2, b = 0.1, c = 10, tau = 17, initialValue = 0.5, T = 1000, numSteps = 10000) {
        const dt = T / numSteps;
        const delaySteps = Math.floor(tau / dt);

        const x = new Array(delaySteps).fill(initialValue);
        const t = [];

        for (let i = 0; i < delaySteps; i++) {
            t.push(i * dt);
        }

        for (let i = delaySteps; i < numSteps; i++) {
            const delayedIndex = i - delaySteps;
            const x_tau = x[delayedIndex];

            const xn = x[i-1] + dt * (a * x_tau / (1 + Math.pow(x_tau, c)) - b * x[i-1]);

            x.push(xn);
            t.push(i * dt);
        }

        return { t: t.slice(delaySteps), x: x.slice(delaySteps) };
    }

    // Boundary value problems - shooting method
    shootingMethod(ode, boundaryConditions, initialGuess, tolerance = this.tolerance) {
        const [a, b] = boundaryConditions.span;
        const [alpha, beta] = boundaryConditions.values;

        let s1 = initialGuess[0];
        let s2 = initialGuess[1];

        let y1 = this.rungeKutta4(ode, [alpha, s1], [a, b]);
        let phi1 = y1.y[y1.y.length - 1] - beta;

        y1 = this.rungeKutta4(ode, [alpha, s2], [a, b]);
        let phi2 = y1.y[y1.y.length - 1] - beta;

        let iteration = 0;
        while (Math.abs(phi2) > tolerance && iteration < 100) {
            const s_new = s2 - phi2 * (s2 - s1) / (phi2 - phi1);

            s1 = s2;
            phi1 = phi2;
            s2 = s_new;

            y1 = this.rungeKutta4(ode, [alpha, s2], [a, b]);
            phi2 = y1.y[y1.y.length - 1] - beta;

            iteration++;
        }

        return this.rungeKutta4(ode, [alpha, s2], [a, b]);
    }

    // Finite element method for simple 1D problems
    finiteElement1D(coefficientFunction, loadFunction, boundaryConditions, numElements = 10, length = 1) {
        const h = length / numElements;
        const nodes = [];

        // Generate nodes
        for (let i = 0; i <= numElements; i++) {
            nodes.push(i * h);
        }

        // Local stiffness matrix for linear elements
        const k_local = [
            [1/h, -1/h],
            [-1/h, 1/h]
        ];

        // Local load vector
        const f_local = (elementIndex) => {
            const x1 = nodes[elementIndex];
            const x2 = nodes[elementIndex + 1];
            const x_mid = (x1 + x2) / 2;

            return [
                loadFunction(x_mid) * h / 2,
                loadFunction(x_mid) * h / 2
            ];
        };

        // Assemble global matrices
        const K = Array(nodes.length).fill().map(() => Array(nodes.length).fill(0));
        const F = Array(nodes.length).fill(0);

        for (let e = 0; e < numElements; e++) {
            const coeff = coefficientFunction(nodes[e]); // Simplified

            for (let i = 0; i < 2; i++) {
                for (let j = 0; j < 2; j++) {
                    K[e + i][e + j] += coeff * k_local[i][j];
                }
                F[e + i] += f_local(e)[i];
            }
        }

        // Apply boundary conditions
        if (boundaryConditions.left) {
            K[0][0] = 1;
            for (let j = 1; j < nodes.length; j++) {
                K[0][j] = 0;
            }
            F[0] = boundaryConditions.left.value;
        }

        if (boundaryConditions.right) {
            const n = nodes.length - 1;
            K[n][n] = 1;
            for (let j = 0; j < n; j++) {
                K[n][j] = 0;
            }
            F[n] = boundaryConditions.right.value;
        }

        // Solve system
        const u = this.solveLinearSystem(K, F);

        return { nodes, solution: u };
    }

    // Solve linear system (Gaussian elimination)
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
}

// Export for use in other scripts
window.DifferentialEquationsDuke = DifferentialEquationsDuke;
