// Numerical Methods Nexus Animation - Full Mathematical Trading Animation
// This script creates numerical methods-based animations including root finding, integration, and differential equations
// Using complete mathematical formulas and sum calculations

(function() {
    'use strict';

    // Root finding methods
    function bisectionMethod(f, a, b, tolerance = 1e-6, maxIterations = 100) {
        if (f(a) * f(b) >= 0) return null; // No root in interval

        let iterations = 0;
        while ((b - a) / 2 > tolerance && iterations < maxIterations) {
            const c = (a + b) / 2;
            if (f(c) === 0) return c;
            if (f(c) * f(a) < 0) b = c;
            else a = c;
            iterations++;
        }
        return (a + b) / 2;
    }

    function newtonRaphson(f, df, x0, tolerance = 1e-6, maxIterations = 100) {
        let x = x0;
        let iterations = 0;

        while (Math.abs(f(x)) > tolerance && iterations < maxIterations) {
            const derivative = df(x);
            if (derivative === 0) break; // Division by zero
            x = x - f(x) / derivative;
            iterations++;
        }

        return x;
    }

    function secantMethod(f, x0, x1, tolerance = 1e-6, maxIterations = 100) {
        let iterations = 0;

        while (Math.abs(x1 - x0) > tolerance && iterations < maxIterations) {
            const f0 = f(x0);
            const f1 = f(x1);

            if (f1 - f0 === 0) break; // Division by zero

            const x2 = x1 - f1 * (x1 - x0) / (f1 - f0);
            x0 = x1;
            x1 = x2;
            iterations++;
        }

        return x1;
    }

    function fixedPointIteration(g, x0, tolerance = 1e-6, maxIterations = 100) {
        let x = x0;
        let iterations = 0;

        while (iterations < maxIterations) {
            const xNew = g(x);
            if (Math.abs(xNew - x) < tolerance) return xNew;
            x = xNew;
            iterations++;
        }

        return x;
    }

    // Numerical integration methods
    function trapezoidalRule(f, a, b, n = 100) {
        const h = (b - a) / n;
        let sum = (f(a) + f(b)) / 2;

        for (let i = 1; i < n; i++) {
            sum += f(a + i * h);
        }

        return h * sum;
    }

    function simpsonsRule(f, a, b, n = 100) {
        if (n % 2 !== 0) n++; // Must be even

        const h = (b - a) / n;
        let sum = f(a) + f(b);

        for (let i = 1; i < n; i += 2) {
            sum += 4 * f(a + i * h);
        }

        for (let i = 2; i < n - 1; i += 2) {
            sum += 2 * f(a + i * h);
        }

        return (h / 3) * sum;
    }

    function gaussianQuadrature(f, a, b, n = 5) {
        // Gauss-Legendre quadrature points and weights for n=5
        const points = [-0.9061798459, -0.5384693101, 0, 0.5384693101, 0.9061798459];
        const weights = [0.2369268851, 0.4786286705, 0.5688888889, 0.4786286705, 0.2369268851];

        const midpoint = (a + b) / 2;
        const halfLength = (b - a) / 2;

        let sum = 0;
        for (let i = 0; i < n; i++) {
            const x = midpoint + halfLength * points[i];
            sum += weights[i] * f(x);
        }

        return halfLength * sum;
    }

    function monteCarloIntegration(f, a, b, samples = 10000) {
        let sum = 0;
        for (let i = 0; i < samples; i++) {
            const x = a + Math.random() * (b - a);
            sum += f(x);
        }
        return (b - a) * sum / samples;
    }

    // Numerical differentiation
    function forwardDifference(f, x, h = 1e-5) {
        return (f(x + h) - f(x)) / h;
    }

    function centralDifference(f, x, h = 1e-5) {
        return (f(x + h) - f(x - h)) / (2 * h);
    }

    function secondDerivative(f, x, h = 1e-5) {
        return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
    }

    // Ordinary differential equations
    function eulerMethod(f, y0, a, b, n = 100) {
        const h = (b - a) / n;
        const t = [];
        const y = [y0];

        for (let i = 0; i <= n; i++) {
            t.push(a + i * h);
        }

        for (let i = 0; i < n; i++) {
            y.push(y[i] + h * f(t[i], y[i]));
        }

        return { t, y };
    }

    function rungeKutta4(f, y0, a, b, n = 100) {
        const h = (b - a) / n;
        const t = [];
        const y = [y0];

        for (let i = 0; i <= n; i++) {
            t.push(a + i * h);
        }

        for (let i = 0; i < n; i++) {
            const k1 = h * f(t[i], y[i]);
            const k2 = h * f(t[i] + h/2, y[i] + k1/2);
            const k3 = h * f(t[i] + h/2, y[i] + k2/2);
            const k4 = h * f(t[i] + h, y[i] + k3);

            y.push(y[i] + (k1 + 2*k2 + 2*k3 + k4) / 6);
        }

        return { t, y };
    }

    function adamsBashforth4(f, y0, a, b, n = 100) {
        // Start with RK4 for first 3 steps
        const rk4 = rungeKutta4(f, y0, a, a + 3 * (b - a) / n, 3);
        const h = (b - a) / n;
        const t = rk4.t;
        const y = rk4.y;

        for (let i = 3; i < n; i++) {
            const k1 = h * f(t[i], y[i]);
            const k2 = h * f(t[i-1], y[i-1]);
            const k3 = h * f(t[i-2], y[i-2]);
            const k4 = h * f(t[i-3], y[i-3]);

            y.push(y[i] + (55*k1 - 59*k2 + 37*k3 - 9*k4) / 24);
            t.push(a + (i + 1) * h);
        }

        return { t, y };
    }

    // Systems of ODEs
    function rungeKutta4System(f, y0, a, b, n = 100) {
        const h = (b - a) / n;
        const t = [];
        const y = [y0];

        for (let i = 0; i <= n; i++) {
            t.push(a + i * h);
        }

        for (let i = 0; i < n; i++) {
            const k1 = f(t[i], y[i]).map(val => h * val);
            const k2 = f(t[i] + h/2, y[i].map((val, j) => val + k1[j]/2)).map(val => h * val);
            const k3 = f(t[i] + h/2, y[i].map((val, j) => val + k2[j]/2)).map(val => h * val);
            const k4 = f(t[i] + h, y[i].map((val, j) => val + k3[j])).map(val => h * val);

            y.push(y[i].map((val, j) => val + (k1[j] + 2*k2[j] + 2*k3[j] + k4[j]) / 6));
        }

        return { t, y };
    }

    // Partial differential equations (heat equation)
    function explicitEulerHeat(u0, alpha, dx, dt, steps) {
        const nx = u0.length;
        let u = [...u0];
        const solutions = [u];

        for (let step = 0; step < steps; step++) {
            const uNew = new Array(nx);
            for (let i = 1; i < nx - 1; i++) {
                uNew[i] = u[i] + alpha * dt / (dx * dx) * (u[i+1] - 2*u[i] + u[i-1]);
            }
            // Boundary conditions
            uNew[0] = uNew[1];
            uNew[nx-1] = uNew[nx-2];

            u = uNew;
            solutions.push(u);
        }

        return solutions;
    }

    // Interpolation methods
    function lagrangeInterpolation(points, x) {
        let result = 0;
        for (let i = 0; i < points.length; i++) {
            let term = points[i][1];
            for (let j = 0; j < points.length; j++) {
                if (i !== j) {
                    term *= (x - points[j][0]) / (points[i][0] - points[j][0]);
                }
            }
            result += term;
        }
        return result;
    }

    function newtonInterpolation(points) {
        const n = points.length;
        const dividedDiff = Array(n).fill().map(() => Array(n).fill(0));

        // Initialize first column
        for (let i = 0; i < n; i++) {
            dividedDiff[i][0] = points[i][1];
        }

        // Calculate divided differences
        for (let j = 1; j < n; j++) {
            for (let i = 0; i < n - j; i++) {
                dividedDiff[i][j] = (dividedDiff[i+1][j-1] - dividedDiff[i][j-1]) /
                                   (points[i+j][0] - points[i][0]);
            }
        }

        return function(x) {
            let result = dividedDiff[0][0];
            let product = 1;

            for (let i = 1; i < n; i++) {
                product *= (x - points[i-1][0]);
                result += dividedDiff[0][i] * product;
            }

            return result;
        };
    }

    function cubicSplineInterpolation(points) {
        const n = points.length - 1;
        const h = [];
        const alpha = [];

        for (let i = 0; i < n; i++) {
            h[i] = points[i+1][0] - points[i][0];
        }

        for (let i = 1; i < n; i++) {
            alpha[i] = (3/h[i]) * (points[i+1][1] - points[i][1]) -
                      (3/h[i-1]) * (points[i][1] - points[i-1][1]);
        }

        const l = Array(n+1).fill(0);
        const mu = Array(n+1).fill(0);
        const z = Array(n+1).fill(0);

        l[0] = 1;
        mu[0] = 0;
        z[0] = 0;

        for (let i = 1; i < n; i++) {
            l[i] = 2 * (points[i+1][0] - points[i-1][0]) - h[i-1] * mu[i-1];
            mu[i] = h[i] / l[i];
            z[i] = (alpha[i] - h[i-1] * z[i-1]) / l[i];
        }

        l[n] = 1;
        z[n] = 0;

        const c = Array(n+1).fill(0);
        const b = Array(n).fill(0);
        const d = Array(n).fill(0);

        c[n] = 0;

        for (let j = n-1; j >= 0; j--) {
            c[j] = z[j] - mu[j] * c[j+1];
            b[j] = (points[j+1][1] - points[j][1]) / h[j] - h[j] * (c[j+1] + 2 * c[j]) / 3;
            d[j] = (c[j+1] - c[j]) / (3 * h[j]);
        }

        return function(x) {
            let i = 0;
            for (; i < n; i++) {
                if (x >= points[i][0] && x <= points[i+1][0]) break;
            }

            const dx = x - points[i][0];
            return points[i][1] + b[i] * dx + c[i] * dx * dx + d[i] * dx * dx * dx;
        };
    }

    // Create canvas for numerical methods animation
    function createNumericalMethodsCanvas() {
        const modal = document.querySelector('.modal-content');
        if (!modal) return null;

        const canvas = document.createElement('canvas');
        canvas.id = 'numerical-methods-canvas';
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '1';

        modal.appendChild(canvas);
        return canvas;
    }

    // Draw numerical methods visualizations
    function drawNumericalMethodsVisualization(canvas, ctx, time) {
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;

        ctx.clearRect(0, 0, width, height);

        // Animate root finding
        const f = x => x * x * x - x - 2; // f(x) = x³ - x - 2
        const df = x => 3 * x * x - 1;

        // Bisection method animation
        let a = 1, b = 2;
        const root = bisectionMethod(f, a, b);
        const bisectX = centerX - 150 + (time * 0.001 % 1) * 100;

        ctx.strokeStyle = 'rgba(76, 175, 80, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(centerX - 150, centerY - 50);
        ctx.lineTo(bisectX, centerY - 50);
        ctx.stroke();

        // Newton-Raphson animation
        const newtonRoot = newtonRaphson(f, df, 1.5);
        const newtonX = centerX - 150 + (newtonRoot - 1) * 50;

        ctx.strokeStyle = 'rgba(255, 193, 7, 0.8)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(centerX - 150, centerY - 20);
        ctx.lineTo(newtonX, centerY - 20);
        ctx.stroke();

        // Function plot
        ctx.strokeStyle = 'rgba(244, 67, 54, 0.8)';
        ctx.lineWidth = 1;
        ctx.beginPath();

        for (let x = 0; x < width; x += 2) {
            const realX = (x - centerX + 150) * 0.1;
            const y = centerY - f(realX) * 10;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Animate numerical integration
        const integralA = 0;
        const integralB = 2;
        const integralF = x => x * x;

        // Trapezoidal rule visualization
        const trapezoids = 8;
        const trapWidth = (integralB - integralA) / trapezoids * 50;

        ctx.fillStyle = 'rgba(102, 126, 234, 0.3)';
        for (let i = 0; i < trapezoids; i++) {
            const x1 = centerX + 100 + i * trapWidth;
            const x2 = x1 + trapWidth;
            const y1 = centerY + 50 - integralF((i / trapezoids) * 2) * 20;
            const y2 = centerY + 50 - integralF(((i + 1) / trapezoids) * 2) * 20;

            ctx.beginPath();
            ctx.moveTo(x1, centerY + 50);
            ctx.lineTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.lineTo(x2, centerY + 50);
            ctx.closePath();
            ctx.fill();
        }

        // ODE solution animation
        const odeF = (t, y) => -y + Math.sin(t); // dy/dt = -y + sin(t)
        const { t: odeT, y: odeY } = rungeKutta4(odeF, 1, 0, 10, 50);

        ctx.strokeStyle = 'rgba(156, 39, 176, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let i = 0; i < odeT.length; i++) {
            const x = centerX - 150 + odeT[i] * 15;
            const y = centerY + 80 - odeY[i] * 20;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Interpolation animation
        const interpPoints = [[0, 0], [1, 1], [2, 4], [3, 9], [4, 16]];
        const interpX = (time * 0.001) % 4;

        ctx.strokeStyle = 'rgba(0, 150, 136, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x <= 4; x += 0.1) {
            const y = lagrangeInterpolation(interpPoints, x);
            const plotX = centerX + 100 + x * 20;
            const plotY = centerY + 100 - y * 5;
            if (x === 0) ctx.moveTo(plotX, plotY);
            else ctx.lineTo(plotX, plotY);
        }
        ctx.stroke();

        // Plot interpolation points
        ctx.fillStyle = 'rgba(255, 193, 7, 0.8)';
        interpPoints.forEach(([x, y]) => {
            const plotX = centerX + 100 + x * 20;
            const plotY = centerY + 100 - y * 5;
            ctx.beginPath();
            ctx.arc(plotX, plotY, 3, 0, 2 * Math.PI);
            ctx.fill();
        });

        // Display numerical results
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '10px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(`Root: ${root?.toFixed(4)}`, 10, 20);
        ctx.fillText(`∫x²dx [0,2]: ${simpsonsRule(integralF, 0, 2).toFixed(4)}`, 10, 40);
        ctx.fillText(`Monte Carlo π: ${monteCarloIntegration(x => 4 * Math.sqrt(1 - x * x), 0, 1, 1000).toFixed(4)}`, 10, 60);

        // Heat equation animation
        const heatU0 = Array(20).fill().map((_, i) => Math.exp(-Math.pow((i - 10) / 3, 2)));
        const heatSolutions = explicitEulerHeat(heatU0, 0.1, 0.1, 0.01, 10);

        const heatStep = Math.floor((time * 0.001) % heatSolutions.length);
        const heatProfile = heatSolutions[heatStep];

        ctx.strokeStyle = 'rgba(255, 87, 34, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let i = 0; i < heatProfile.length; i++) {
            const x = centerX - 150 + i * 8;
            const y = centerY + 150 - heatProfile[i] * 50;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
    }

    // Initialize numerical methods animation
    function initNumericalMethodsAnimation() {
        const canvas = createNumericalMethodsCanvas();
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationId;

        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        function animate(time) {
            resizeCanvas();
            drawNumericalMethodsVisualization(canvas, ctx, time);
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

    // Advanced numerical methods - Extended with more complex algorithms
    function adaptiveSimpsonsRule(f, a, b, tolerance = 1e-6) {
        const h = b - a;
        const c = (a + b) / 2;
        const fa = f(a), fb = f(b), fc = f(c);
        const s = (h / 6) * (fa + 4 * fc + fb);

        function recursiveSimpson(a, b, fa, fb, s, level = 0) {
            if (level > 10) return s; // Prevent infinite recursion

            const c = (a + b) / 2;
            const d = (a + c) / 2;
            const e = (c + b) / 2;
            const fd = f(d), fe = f(e);
            const sLeft = ((c - a) / 6) * (fa + 4 * fd + f(c));
            const sRight = ((b - c) / 6) * (f(c) + 4 * fe + fb);
            const s2 = sLeft + sRight;

            if (Math.abs(s2 - s) <= 15 * tolerance) {
                return s2 + (s2 - s) / 15;
            }

            return recursiveSimpson(a, c, fa, f(c), sLeft) +
                   recursiveSimpson(c, b, f(c), fb, sRight);
        }

        return recursiveSimpson(a, b, fa, fb, s);
    }

    function finiteDifferenceMethod(f, a, b, n = 100, boundaryConditions = { left: 0, right: 0 }) {
        const h = (b - a) / n;
        const x = [];
        const A = Array(n-1).fill().map(() => Array(n-1).fill(0));
        const b_vec = Array(n-1).fill(0);

        for (let i = 0; i <= n; i++) {
            x.push(a + i * h);
        }

        // Fill matrix A and vector b
        for (let i = 0; i < n-1; i++) {
            A[i][i] = -2;
            if (i > 0) A[i][i-1] = 1;
            if (i < n-2) A[i][i+1] = 1;

            b_vec[i] = h * h * f(x[i+1]);
        }

        // Apply boundary conditions
        b_vec[0] -= boundaryConditions.left;
        b_vec[n-2] -= boundaryConditions.right;

        // Solve system (simplified Gaussian elimination)
        return gaussianElimination(A.map((row, i) => [...row, b_vec[i]]));
    }

    function conjugateGradient(A, b, x0, tolerance = 1e-6, maxIterations = 100) {
        let x = [...x0];
        let r = b.map((val, i) => val - dotProduct(A[i], x));
        let p = [...r];
        let iterations = 0;

        while (vectorMagnitude(r) > tolerance && iterations < maxIterations) {
            const Ap = A.map(row => dotProduct(row, p));
            const alpha = dotProduct(r, r) / dotProduct(p, Ap);

            x = x.map((val, i) => val + alpha * p[i]);
            const rNew = r.map((val, i) => val - alpha * Ap[i]);
            const beta = dotProduct(rNew, rNew) / dotProduct(r, r);

            p = rNew.map((val, i) => val + beta * p[i]);
            r = rNew;
            iterations++;
        }

        return x;
    }

    // Additional advanced numerical methods
    function rombergIntegration(f, a, b, maxOrder = 5) {
        const R = Array(maxOrder).fill().map(() => Array(maxOrder).fill(0));

        // First trapezoidal rule
        const h = b - a;
        R[0][0] = (h / 2) * (f(a) + f(b));

        for (let i = 1; i < maxOrder; i++) {
            const h_i = h / Math.pow(2, i);
            let sum = 0;

            for (let k = 1; k <= Math.pow(2, i-1); k++) {
                sum += f(a + (2*k - 1) * h_i);
            }

            R[i][0] = 0.5 * R[i-1][0] + h_i * sum;

            // Richardson extrapolation
            for (let j = 1; j <= i; j++) {
                R[i][j] = R[i][j-1] + (R[i][j-1] - R[i-1][j-1]) / (Math.pow(4, j) - 1);
            }
        }

        return R[maxOrder-1][maxOrder-1];
    }

    function gaussSeidel(A, b, x0, tolerance = 1e-6, maxIterations = 100) {
        let x = [...x0];
        let iterations = 0;

        while (iterations < maxIterations) {
            let maxDiff = 0;

            for (let i = 0; i < A.length; i++) {
                let sum = 0;
                for (let j = 0; j < A[i].length; j++) {
                    if (j !== i) {
                        sum += A[i][j] * x[j];
                    }
                }
                const newX = (b[i] - sum) / A[i][i];
                maxDiff = Math.max(maxDiff, Math.abs(newX - x[i]));
                x[i] = newX;
            }

            if (maxDiff < tolerance) break;
            iterations++;
        }

        return x;
    }

    function jacobiMethod(A, b, x0, tolerance = 1e-6, maxIterations = 100) {
        let x = [...x0];
        let xNew = [...x0];
        let iterations = 0;

        while (iterations < maxIterations) {
            let maxDiff = 0;

            for (let i = 0; i < A.length; i++) {
                let sum = 0;
                for (let j = 0; j < A[i].length; j++) {
                    if (j !== i) {
                        sum += A[i][j] * x[j];
                    }
                }
                xNew[i] = (b[i] - sum) / A[i][i];
                maxDiff = Math.max(maxDiff, Math.abs(xNew[i] - x[i]));
            }

            x = [...xNew];

            if (maxDiff < tolerance) break;
            iterations++;
        }

        return x;
    }

    function newtonMultiVariable(f, jacobian, x0, tolerance = 1e-6, maxIterations = 100) {
        let x = [...x0];
        let iterations = 0;

        while (iterations < maxIterations) {
            const fx = f(x);
            const J = jacobian(x);

            // Solve J * delta = -f(x)
            const negativeFx = fx.map(val => -val);
            const delta = gaussianElimination(J.map((row, i) => [...row, negativeFx[i]]));

            // Update x
            let maxDiff = 0;
            for (let i = 0; i < x.length; i++) {
                const newX = x[i] + delta[i];
                maxDiff = Math.max(maxDiff, Math.abs(newX - x[i]));
                x[i] = newX;
            }

            if (maxDiff < tolerance) break;
            iterations++;
        }

        return x;
    }

    function rungeKuttaFehlberg(f, y0, a, b, tolerance = 1e-6) {
        const c = [0, 1/4, 3/8, 12/13, 1, 1/2];
        const a_matrix = [
            [],
            [1/4],
            [3/32, 9/32],
            [1932/2197, -7200/2197, 7296/2197],
            [439/216, -8, 3680/513, -845/4104],
            [-8/27, 2, -3544/2565, 1859/4104, -11/40]
        ];
        const b4 = [25/216, 0, 1408/2565, 2197/4104, -1/5, 0];
        const b5 = [16/135, 0, 6656/12825, 28561/56430, -9/50, 2/55];

        let h = (b - a) / 100; // Initial step size
        let t = a;
        let y = y0;
        const points = [{t, y}];

        while (t < b) {
            if (t + h > b) h = b - t;

            // Calculate k values
            const k = [];
            for (let i = 0; i < 6; i++) {
                let sum = 0;
                for (let j = 0; j < i; j++) {
                    sum += a_matrix[i][j] * k[j];
                }
                k[i] = h * f(t + c[i] * h, y + sum);
            }

            // Fourth and fifth order approximations
            let y4 = y;
            let y5 = y;
            for (let i = 0; i < 6; i++) {
                y4 += b4[i] * k[i];
                y5 += b5[i] * k[i];
            }

            // Error estimate
            const error = Math.abs(y5 - y4);

            // Adjust step size
            if (error > tolerance) {
                h *= 0.9 * Math.pow(tolerance / error, 0.2);
                if (h < 1e-10) break; // Prevent too small steps
            } else {
                t += h;
                y = y5;
                points.push({t, y});

                if (error < tolerance / 10) {
                    h *= 1.1; // Increase step size if error is small
                }
            }
        }

        return points;
    }

    function finiteElementMethod(nodes, elements, f, boundaryConditions) {
        const n = nodes.length;
        const K = Array(n).fill().map(() => Array(n).fill(0));
        const F = Array(n).fill(0);

        // Assemble stiffness matrix and load vector
        elements.forEach(element => {
            const [i, j] = element.nodes;
            const length = Math.abs(nodes[j] - nodes[i]);
            const k_local = [
                [1, -1],
                [-1, 1]
            ].map(row => row.map(val => val * 1 / length)); // Assuming unit properties

            // Add to global matrix
            [i, j].forEach((globalI, localI) => {
                [i, j].forEach((globalJ, localJ) => {
                    K[globalI][globalJ] += k_local[localI][localJ];
                });
                F[globalI] += f(nodes[globalI]) * length / 2; // Simple load distribution
            });
        });

        // Apply boundary conditions
        boundaryConditions.forEach(({node, value}) => {
            for (let j = 0; j < n; j++) {
                if (j !== node) {
                    F[j] -= K[j][node] * value;
                    K[j][node] = 0;
                    K[node][j] = 0;
                }
            }
            K[node][node] = 1;
            F[node] = value;
        });

        // Solve system
        return gaussianElimination(K.map((row, i) => [...row, F[i]]));
    }

    function spectralMethod(f, a, b, n = 10) {
        // Chebyshev collocation method
        const chebyshevPoints = [];
        for (let i = 0; i <= n; i++) {
            chebyshevPoints.push(Math.cos((2*i + 1) * Math.PI / (2*n + 2)));
        }

        // Transform to [a,b]
        const x = chebyshevPoints.map(point => (b - a) / 2 * point + (a + b) / 2);

        // Evaluate function at collocation points
        const f_values = x.map(xi => f(xi));

        // Build differentiation matrix (simplified)
        const D = Array(n+1).fill().map(() => Array(n+1).fill(0));

        for (let i = 0; i <= n; i++) {
            for (let j = 0; j <= n; j++) {
                if (i !== j) {
                    D[i][j] = Math.pow(-1, i+j) / (chebyshevPoints[i] - chebyshevPoints[j]);
                }
            }
            // Diagonal elements
            let sum = 0;
            for (let j = 0; j <= n; j++) {
                if (j !== i) sum += 1 / (chebyshevPoints[i] - chebyshevPoints[j]);
            }
            D[i][i] = sum;
        }

        return { x, f_values, D };
    }

    function boundaryValueProblem(f, a, b, alpha, beta, n = 100) {
        // Finite difference method for boundary value problems
        const h = (b - a) / n;
        const x = [];
        const A = Array(n-1).fill().map(() => Array(n-1).fill(0));
        const b_vec = Array(n-1).fill(0);

        for (let i = 0; i <= n; i++) {
            x.push(a + i * h);
        }

        // Fill matrix for y'' = f(x,y,y')
        for (let i = 1; i < n; i++) {
            A[i-1][i-1] = -2;
            if (i > 1) A[i-1][i-2] = 1;
            if (i < n) A[i-1][i] = 1;

            // For simplicity, assume f(x,y,y') = -y
            b_vec[i-1] = h * h * f(x[i], 0, 0);
        }

        // Apply boundary conditions
        b_vec[0] -= alpha;
        b_vec[n-2] -= beta;

        const interior = gaussianElimination(A.map((row, i) => [...row, b_vec[i]]));
        return [alpha, ...interior, beta];
    }

    function shootingMethod(f, a, b, alpha, beta, tolerance = 1e-6) {
        // Shooting method for boundary value problems
        function solveIVP(s) {
            // Solve y'' = f(x,y,y') with y(a) = alpha, y'(a) = s
            const h = (b - a) / 100;
            let x = a;
            let y = alpha;
            let dy = s;

            while (x < b) {
                const k1y = h * dy;
                const k1dy = h * f(x, y, dy);

                const k2y = h * (dy + k1dy/2);
                const k2dy = h * f(x + h/2, y + k1y/2, dy + k1dy/2);

                const k3y = h * (dy + k2dy/2);
                const k3dy = h * f(x + h/2, y + k2y/2, dy + k2dy/2);

                const k4y = h * (dy + k3dy);
                const k4dy = h * f(x + h, y + k3y, dy + k3dy);

                y += (k1y + 2*k2y + 2*k3y + k4y) / 6;
                dy += (k1dy + 2*k2dy + 2*k3dy + k4dy) / 6;
                x += h;
            }

            return y - beta; // Should be zero at x = b
        }

        // Bisection method to find correct initial slope
        let s_low = -10;
        let s_high = 10;

        while (s_high - s_low > tolerance) {
            const s_mid = (s_low + s_high) / 2;
            const f_mid = solveIVP(s_mid);

            if (f_mid > 0) {
                s_high = s_mid;
            } else {
                s_low = s_mid;
            }
        }

        return (s_low + s_high) / 2;
    }

    function fastFourierTransform(real, imag = null) {
        const n = real.length;
        if (imag === null) imag = Array(n).fill(0);

        if (n === 1) return {real, imag};

        const even = fastFourierTransform(real.filter((_, i) => i % 2 === 0), imag.filter((_, i) => i % 2 === 0));
        const odd = fastFourierTransform(real.filter((_, i) => i % 2 !== 0), imag.filter((_, i) => i % 2 !== 0));

        const resultReal = Array(n).fill(0);
        const resultImag = Array(n).fill(0);

        for (let k = 0; k < n/2; k++) {
            const angle = -2 * Math.PI * k / n;
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);

            const tReal = cos * odd.real[k] - sin * odd.imag[k];
            const tImag = sin * odd.real[k] + cos * odd.imag[k];

            resultReal[k] = even.real[k] + tReal;
            resultImag[k] = even.imag[k] + tImag;

            resultReal[k + n/2] = even.real[k] - tReal;
            resultImag[k + n/2] = even.imag[k] - tImag;
        }

        return {real: resultReal, imag: resultImag};
    }

    function inverseFastFourierTransform(real, imag) {
        // Conjugate the imaginary parts
        const conjImag = imag.map(val => -val);

        // Forward FFT on conjugated data
        const fft = fastFourierTransform(real, conjImag);

        // Conjugate result and scale
        const resultReal = fft.real.map(val => val / real.length);
        const resultImag = fft.imag.map(val => -val / real.length);

        return {real: resultReal, imag: resultImag};
    }

    function waveletTransform(signal, wavelet = 'haar', levels = 4) {
        // Simplified Haar wavelet transform
        let current = [...signal];
        const coefficients = [];

        for (let level = 0; level < levels; level++) {
            const n = current.length;
            if (n < 2) break;

            const approximation = [];
            const detail = [];

            for (let i = 0; i < n; i += 2) {
                const avg = (current[i] + current[i+1]) / Math.sqrt(2);
                const diff = (current[i] - current[i+1]) / Math.sqrt(2);
                approximation.push(avg);
                detail.push(diff);
            }

            coefficients.unshift(detail);
            current = approximation;
        }

        coefficients.unshift(current);
        return coefficients;
    }

    function kalmanFilterExtended(measurement, processNoise, measurementNoise, f, h, x0, P0) {
        let x = [...x0];
        let P = [...P0.map(row => [...row])];

        const estimates = [x];

        for (let i = 1; i < measurement.length; i++) {
            // Predict
            const x_pred = f(x);
            const F = jacobian(f, x); // Simplified jacobian
            const P_pred = matrixAdd(matrixMultiply(F, matrixMultiply(P, matrixTranspose(F))), processNoise);

            // Update
            const z_pred = h(x_pred);
            const H = jacobian(h, x_pred);
            const S = matrixAdd(matrixMultiply(H, matrixMultiply(P_pred, matrixTranspose(H))), measurementNoise);
            const K = matrixMultiply(matrixMultiply(P_pred, matrixTranspose(H)), matrixInverse(S));

            const innovation = [measurement[i] - z_pred];
            x = vectorAdd(x_pred, matrixMultiply(K, innovation)[0]);
            P = matrixMultiply(matrixSubtract([[1]], matrixMultiply(K, H)), P_pred);

            estimates.push(x);
        }

        return estimates;
    }

    function particleFilter(measurements, processModel, measurementModel, particles = 1000) {
        let particles_state = Array(particles).fill().map(() => Math.random() * 10);
        let weights = Array(particles).fill(1/particles);

        const estimates = [];

        measurements.forEach(measurement => {
            // Predict
            particles_state = particles_state.map(particle => processModel(particle) + Math.random() * 0.1);

            // Update weights
            weights = particles_state.map(particle =>
                weights[particles_state.indexOf(particle)] *
                measurementModel(particle, measurement)
            );

            // Normalize weights
            const sumWeights = weights.reduce((sum, w) => sum + w, 0);
            weights = weights.map(w => w / sumWeights);

            // Resample
            const newParticles = [];
            const cumulativeWeights = [];
            let cumSum = 0;
            for (let w of weights) {
                cumSum += w;
                cumulativeWeights.push(cumSum);
            }

            for (let i = 0; i < particles; i++) {
                const r = Math.random();
                const index = cumulativeWeights.findIndex(cw => cw >= r);
                newParticles.push(particles_state[index]);
            }

            particles_state = newParticles;
            weights = Array(particles).fill(1/particles);

            // Estimate
            const estimate = particles_state.reduce((sum, p, i) => sum + p * weights[i], 0);
            estimates.push(estimate);
        });

        return estimates;
    }

    // Helper functions for advanced methods
    function jacobian(f, x, h = 1e-6) {
        const n = x.length;
        const J = Array(n).fill().map(() => Array(n).fill(0));

        for (let i = 0; i < n; i++) {
            const x_plus = [...x];
            const x_minus = [...x];
            x_plus[i] += h;
            x_minus[i] -= h;

            const f_plus = f(x_plus);
            const f_minus = f(x_minus);

            for (let j = 0; j < n; j++) {
                J[j][i] = (f_plus[j] - f_minus[j]) / (2 * h);
            }
        }

        return J;
    }

    function matrixAdd(A, B) {
        return A.map((row, i) => row.map((val, j) => val + B[i][j]));
    }

    function matrixSubtract(A, B) {
        return A.map((row, i) => row.map((val, j) => val - B[i][j]));
    }

    function matrixMultiply(A, B) {
        const result = [];
        for (let i = 0; i < A.length; i++) {
            result[i] = [];
            for (let j = 0; j < B[0].length; j++) {
                let sum = 0;
                for (let k = 0; k < B.length; k++) {
                    sum += A[i][k] * B[k][j];
                }
                result[i][j] = sum;
            }
        }
        return result;
    }

    function matrixTranspose(A) {
        return A[0].map((_, i) => A.map(row => row[i]));
    }

    function matrixInverse(A) {
        const n = A.length;
        const augmented = A.map((row, i) => [...row, ...Array(n).fill(0).map((_, j) => i === j ? 1 : 0)]);

        // Gaussian elimination with partial pivoting
        for (let i = 0; i < n; i++) {
            // Find pivot
            let maxRow = i;
            for (let k = i + 1; k < n; k++) {
                if (Math.abs(augmented[k][i]) > Math.abs(augmented[maxRow][i])) {
                    maxRow = k;
                }
            }

            // Swap rows
            [augmented[i], augmented[maxRow]] = [augmented[maxRow], augmented[i]];

            // Eliminate
            for (let k = 0; k < n; k++) {
                if (k !== i) {
                    const factor = augmented[k][i] / augmented[i][i];
                    for (let j = 0; j < 2*n; j++) {
                        augmented[k][j] -= factor * augmented[i][j];
                    }
                }
            }
        }

        // Normalize diagonal
        for (let i = 0; i < n; i++) {
            const diagonal = augmented[i][i];
            for (let j = 0; j < 2*n; j++) {
                augmented[i][j] /= diagonal;
            }
        }

        return augmented.map(row => row.slice(n));
    }

    function vectorAdd(a, b) {
        return a.map((val, i) => val + b[i]);
    }

    // Helper functions for numerical methods
    function dotProduct(v1, v2) {
        return v1.reduce((sum, val, i) => sum + val * v2[i], 0);
    }

    function vectorMagnitude(v) {
        return Math.sqrt(v.reduce((sum, val) => sum + val * val, 0));
    }

    function gaussianElimination(augmentedMatrix) {
        const matrix = augmentedMatrix.map(row => [...row]);
        const n = matrix.length;

        for (let i = 0; i < n; i++) {
            let maxRow = i;
            for (let k = i + 1; k < n; k++) {
                if (Math.abs(matrix[k][i]) > Math.abs(matrix[maxRow][i])) {
                    maxRow = k;
                }
            }

            [matrix[i], matrix[maxRow]] = [matrix[maxRow], matrix[i]];

            for (let k = i + 1; k < n; k++) {
                const factor = matrix[k][i] / matrix[i][i];
                for (let j = i; j < n + 1; j++) {
                    matrix[k][j] -= factor * matrix[i][j];
                }
            }
        }

        const solution = new Array(n);
        for (let i = n - 1; i >= 0; i--) {
            solution[i] = matrix[i][n] / matrix[i][i];
            for (let k = i - 1; k >= 0; k--) {
                matrix[k][n] -= matrix[k][i] * solution[i];
            }
        }

        return solution;
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initNumericalMethodsAnimation);
    } else {
        initNumericalMethodsAnimation();
    }

    // Export functions
    window.NumericalMethodsNexus = {
        bisectionMethod,
        newtonRaphson,
        secantMethod,
        fixedPointIteration,
        trapezoidalRule,
        simpsonsRule,
        gaussianQuadrature,
        monteCarloIntegration,
        forwardDifference,
        centralDifference,
        secondDerivative,
        eulerMethod,
        rungeKutta4,
        adamsBashforth4,
        rungeKutta4System,
        explicitEulerHeat,
        lagrangeInterpolation,
        newtonInterpolation,
        cubicSplineInterpolation,
        adaptiveSimpsonsRule,
        finiteDifferenceMethod,
        conjugateGradient,
        rombergIntegration,
        gaussSeidel,
        jacobiMethod,
        newtonMultiVariable,
        rungeKuttaFehlberg,
        finiteElementMethod,
        spectralMethod,
        boundaryValueProblem,
        shootingMethod,
        fastFourierTransform,
        inverseFastFourierTransform,
        waveletTransform,
        kalmanFilterExtended,
        particleFilter,
        jacobian,
        matrixAdd,
        matrixSubtract,
        matrixMultiply,
        matrixTranspose,
        matrixInverse,
        vectorAdd
    };

})();
