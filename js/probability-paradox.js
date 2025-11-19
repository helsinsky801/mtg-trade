// Probability Paradox Animation - Full Mathematical Trading Animation
// This script creates probability-based animations including stochastic processes, Markov chains, and Bayesian inference
// Using complete mathematical formulas and sum calculations

(function() {
    'use strict';

    // Basic probability functions
    function factorial(n) {
        if (n === 0 || n === 1) return 1;
        return n * factorial(n - 1);
    }

    function binomialProbability(n, k, p) {
        const binomialCoeff = factorial(n) / (factorial(k) * factorial(n - k));
        return binomialCoeff * Math.pow(p, k) * Math.pow(1 - p, n - k);
    }

    function poissonProbability(k, lambda) {
        return Math.exp(-lambda) * Math.pow(lambda, k) / factorial(k);
    }

    function geometricProbability(p, k) {
        return Math.pow(1 - p, k - 1) * p;
    }

    function negativeBinomialProbability(r, p, k) {
        const binomialCoeff = factorial(k - 1) / (factorial(r - 1) * factorial(k - r));
        return binomialCoeff * Math.pow(p, r) * Math.pow(1 - p, k - r);
    }

    function hypergeometricProbability(N, K, n, k) {
        const numerator = (factorial(K) / (factorial(k) * factorial(K - k))) *
                         (factorial(N - K) / (factorial(n - k) * factorial((N - K) - (n - k))));
        const denominator = factorial(N) / (factorial(n) * factorial(N - n));
        return numerator / denominator;
    }

    // Continuous distributions
    function normalPDF(x, mean = 0, std = 1) {
        const coefficient = 1 / (std * Math.sqrt(2 * Math.PI));
        const exponent = -0.5 * Math.pow((x - mean) / std, 2);
        return coefficient * Math.exp(exponent);
    }

    function normalCDF(x, mean = 0, std = 1) {
        const z = (x - mean) / (std * Math.sqrt(2));
        return 0.5 * (1 + erf(z));
    }

    function erf(x) {
        const a1 =  0.254829592;
        const a2 = -0.284496736;
        const a3 =  1.421413741;
        const a4 = -1.453152027;
        const a5 =  1.061405429;
        const p  =  0.3275911;

        const sign = x < 0 ? -1 : 1;
        x = Math.abs(x);

        const t = 1 / (1 + p * x);
        const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);

        return sign * y;
    }

    function exponentialPDF(x, lambda) {
        return lambda * Math.exp(-lambda * x);
    }

    function exponentialCDF(x, lambda) {
        return 1 - Math.exp(-lambda * x);
    }

    function gammaPDF(x, shape, scale) {
        if (x < 0) return 0;
        return (Math.pow(x, shape - 1) * Math.exp(-x / scale)) / (Math.pow(scale, shape) * gammaFunction(shape));
    }

    function gammaFunction(z) {
        const g = 7;
        const p = [0.99999999999980993, 676.5203681218851, -1259.1392167224028,
                   771.32342877765313, -176.61502916214059, 12.507343278686905,
                   -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];

        if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gammaFunction(1 - z));

        z -= 1;
        let x = p[0];
        for (let i = 1; i < g + 2; i++) x += p[i] / (z + i);
        const t = z + g + 0.5;
        return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
    }

    function betaPDF(x, alpha, beta) {
        if (x < 0 || x > 1) return 0;
        return (Math.pow(x, alpha - 1) * Math.pow(1 - x, beta - 1)) / betaFunction(alpha, beta);
    }

    function betaFunction(a, b) {
        return gammaFunction(a) * gammaFunction(b) / gammaFunction(a + b);
    }

    // Markov chains
    function createTransitionMatrix(states, transitions) {
        const matrix = Array(states).fill().map(() => Array(states).fill(0));
        transitions.forEach(([from, to, prob]) => {
            matrix[from][to] = prob;
        });
        return matrix;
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

    function matrixPower(matrix, n) {
        if (n === 0) {
            const identity = Array(matrix.length).fill().map((_, i) =>
                Array(matrix.length).fill().map((_, j) => i === j ? 1 : 0)
            );
            return identity;
        }

        let result = matrix;
        for (let i = 1; i < n; i++) {
            result = matrixMultiply(result, matrix);
        }
        return result;
    }

    function stationaryDistribution(transitionMatrix, iterations = 100) {
        let distribution = Array(transitionMatrix.length).fill(1 / transitionMatrix.length);

        for (let i = 0; i < iterations; i++) {
            distribution = matrixMultiply([distribution], transitionMatrix)[0];
        }

        return distribution;
    }

    // Bayesian inference
    function bayesianUpdate(prior, likelihood, evidence) {
        const posterior = [];
        let denominator = 0;

        for (let i = 0; i < prior.length; i++) {
            posterior[i] = prior[i] * likelihood[i];
            denominator += posterior[i];
        }

        return posterior.map(p => p / denominator);
    }

    function naiveBayesClassify(features, priors, likelihoods) {
        const posteriors = priors.map((prior, classIndex) => {
            let posterior = prior;
            features.forEach((feature, featureIndex) => {
                posterior *= likelihoods[classIndex][featureIndex][feature];
            });
            return posterior;
        });

        const total = posteriors.reduce((sum, p) => sum + p, 0);
        return posteriors.map(p => p / total);
    }

    // Stochastic processes
    function randomWalk(steps, p = 0.5) {
        let position = 0;
        const path = [position];

        for (let i = 0; i < steps; i++) {
            const step = Math.random() < p ? 1 : -1;
            position += step;
            path.push(position);
        }

        return path;
    }

    function brownianMotion(steps, dt = 0.01) {
        let position = 0;
        const path = [position];

        for (let i = 0; i < steps; i++) {
            const dW = Math.sqrt(dt) * (Math.random() - 0.5) * 2; // Simplified Wiener process
            position += dW;
            path.push(position);
        }

        return path;
    }

    function geometricBrownianMotion(steps, mu, sigma, dt = 0.01) {
        let price = 1;
        const path = [price];

        for (let i = 0; i < steps; i++) {
            const dW = Math.sqrt(dt) * (Math.random() - 0.5) * 2;
            const drift = mu * dt;
            const diffusion = sigma * dW;
            price *= Math.exp(drift + diffusion);
            path.push(price);
        }

        return path;
    }

    // Monte Carlo methods
    function monteCarloIntegration(f, a, b, samples = 10000) {
        let sum = 0;
        for (let i = 0; i < samples; i++) {
            const x = a + Math.random() * (b - a);
            sum += f(x);
        }
        return (b - a) * sum / samples;
    }

    function monteCarloPi(samples = 10000) {
        let insideCircle = 0;
        for (let i = 0; i < samples; i++) {
            const x = Math.random() * 2 - 1;
            const y = Math.random() * 2 - 1;
            if (x * x + y * y <= 1) insideCircle++;
        }
        return 4 * insideCircle / samples;
    }

    // Create canvas for probability animation
    function createProbabilityCanvas() {
        const card = document.querySelector('.card');
        if (!card) return null;

        const canvas = document.createElement('canvas');
        canvas.id = 'probability-canvas';
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '1';

        card.appendChild(canvas);
        return canvas;
    }

    // Draw probability visualizations
    function drawProbabilityVisualization(canvas, ctx, time) {
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;

        ctx.clearRect(0, 0, width, height);

        // Animate normal distribution
        ctx.strokeStyle = 'rgba(76, 175, 80, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x < width; x += 2) {
            const realX = (x - centerX) * 0.1;
            const pdf = normalPDF(realX);
            const y = centerY - pdf * 200;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Fill area under curve
        ctx.fillStyle = 'rgba(76, 175, 80, 0.2)';
        ctx.beginPath();
        ctx.moveTo(0, centerY);

        for (let x = 0; x < width; x += 2) {
            const realX = (x - centerX) * 0.1;
            const pdf = normalPDF(realX);
            const y = centerY - pdf * 200;
            ctx.lineTo(x, y);
        }
        ctx.lineTo(width, centerY);
        ctx.closePath();
        ctx.fill();

        // Animate binomial distribution bars
        const n = 10;
        const p = 0.5 + 0.3 * Math.sin(time * 0.001);
        const barWidth = width / (n + 1);

        ctx.fillStyle = 'rgba(255, 193, 7, 0.6)';
        for (let k = 0; k <= n; k++) {
            const prob = binomialProbability(n, k, p);
            const barHeight = prob * height * 0.5;
            const x = k * barWidth + barWidth * 0.1;
            const y = height - barHeight;
            ctx.fillRect(x, y, barWidth * 0.8, barHeight);
        }

        // Animate random walk
        const walkSteps = 50;
        const walk = randomWalk(walkSteps, 0.52);
        const walkScale = 3;

        ctx.strokeStyle = 'rgba(244, 67, 54, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let i = 0; i < walk.length; i++) {
            const x = centerX + 200 + i * 4;
            const y = centerY + walk[i] * walkScale;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Animate geometric Brownian motion (stock price simulation)
        const gbmSteps = 30;
        const gbm = geometricBrownianMotion(gbmSteps, 0.1, 0.2);
        const gbmScale = 50;

        ctx.strokeStyle = 'rgba(102, 126, 234, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let i = 0; i < gbm.length; i++) {
            const x = centerX - 200 + i * 6;
            const y = centerY + 50 - (gbm[i] - 1) * gbmScale;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Display probability calculations
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '12px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(`Binomial P(X=5): ${binomialProbability(10, 5, p).toFixed(3)}`, 10, 20);
        ctx.fillText(`Poisson P(X=3): ${poissonProbability(3, 2).toFixed(3)}`, 10, 40);
        ctx.fillText(`Normal CDF(0): ${normalCDF(0).toFixed(3)}`, 10, 60);
        ctx.fillText(`Monte Carlo π: ${monteCarloPi(100).toFixed(3)}`, 10, 80);

        // Animate Markov chain states
        const states = 3;
        const transitions = [
            [0, 0, 0.7], [0, 1, 0.2], [0, 2, 0.1],
            [1, 0, 0.3], [1, 1, 0.4], [1, 2, 0.3],
            [2, 0, 0.1], [2, 1, 0.2], [2, 2, 0.7]
        ];
        const transMatrix = createTransitionMatrix(states, transitions);
        const stationary = stationaryDistribution(transMatrix);

        // Draw state transition diagram
        const statePositions = [
            { x: centerX - 100, y: centerY + 80 },
            { x: centerX, y: centerY + 80 },
            { x: centerX + 100, y: centerY + 80 }
        ];

        ctx.strokeStyle = 'rgba(156, 39, 176, 0.6)';
        ctx.lineWidth = 1;

        // Draw transitions
        transitions.forEach(([from, to, prob]) => {
            if (prob > 0.1) {
                const fromPos = statePositions[from];
                const toPos = statePositions[to];
                ctx.beginPath();
                ctx.moveTo(fromPos.x, fromPos.y);
                ctx.lineTo(toPos.x, toPos.y);
                ctx.stroke();

                // Arrow head
                const angle = Math.atan2(toPos.y - fromPos.y, toPos.x - fromPos.x);
                const arrowLength = 10;
                ctx.beginPath();
                ctx.moveTo(toPos.x, toPos.y);
                ctx.lineTo(toPos.x - arrowLength * Math.cos(angle - Math.PI/6),
                          toPos.y - arrowLength * Math.sin(angle - Math.PI/6));
                ctx.moveTo(toPos.x, toPos.y);
                ctx.lineTo(toPos.x - arrowLength * Math.cos(angle + Math.PI/6),
                          toPos.y - arrowLength * Math.sin(angle + Math.PI/6));
                ctx.stroke();
            }
        });

        // Draw states
        statePositions.forEach((pos, i) => {
            ctx.fillStyle = `rgba(${100 + i * 50}, ${150 - i * 30}, ${200 - i * 40}, 0.8)`;
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, 15, 0, 2 * Math.PI);
            ctx.fill();

            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.font = '10px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(`S${i}`, pos.x, pos.y + 3);
            ctx.fillText(stationary[i].toFixed(2), pos.x, pos.y + 20);
        });
    }

    // Initialize probability animation
    function initProbabilityAnimation() {
        const canvas = createProbabilityCanvas();
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationId;

        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        function animate(time) {
            resizeCanvas();
            drawProbabilityVisualization(canvas, ctx, time);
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

    // Advanced probability functions
    function centralLimitTheorem(sampleSize, iterations = 1000) {
        const samples = [];
        for (let i = 0; i < iterations; i++) {
            let sum = 0;
            for (let j = 0; j < sampleSize; j++) {
                sum += Math.random(); // Uniform(0,1)
            }
            samples.push(sum / sampleSize);
        }
        return samples;
    }

    function monteCarloOptionPricing(spot, strike, time, rate, volatility, simulations = 10000) {
        let callPayoff = 0;
        let putPayoff = 0;

        for (let i = 0; i < simulations; i++) {
            const random = Math.random() - 0.5;
            const price = spot * Math.exp((rate - 0.5 * volatility * volatility) * time +
                                         volatility * Math.sqrt(time) * random);

            callPayoff += Math.max(price - strike, 0);
            putPayoff += Math.max(strike - price, 0);
        }

        const callPrice = Math.exp(-rate * time) * callPayoff / simulations;
        const putPrice = Math.exp(-rate * time) * putPayoff / simulations;

        return { callPrice, putPrice };
    }

    function kalmanFilter(measurements, processVariance = 1, measurementVariance = 1) {
        let estimate = measurements[0];
        let estimateError = 1;

        const estimates = [estimate];

        for (let i = 1; i < measurements.length; i++) {
            // Prediction
            const prediction = estimate;
            const predictionError = estimateError + processVariance;

            // Update
            const kalmanGain = predictionError / (predictionError + measurementVariance);
            estimate = prediction + kalmanGain * (measurements[i] - prediction);
            estimateError = (1 - kalmanGain) * predictionError;

            estimates.push(estimate);
        }

        return estimates;
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initProbabilityAnimation);
    } else {
        initProbabilityAnimation();
    }

    // Export functions
    window.ProbabilityParadox = {
        binomialProbability,
        poissonProbability,
        geometricProbability,
        negativeBinomialProbability,
        hypergeometricProbability,
        normalPDF,
        normalCDF,
        erf,
        exponentialPDF,
        exponentialCDF,
        gammaPDF,
        gammaFunction,
        betaPDF,
        betaFunction,
        createTransitionMatrix,
        matrixMultiply,
        matrixPower,
        stationaryDistribution,
        bayesianUpdate,
        naiveBayesClassify,
        randomWalk,
        brownianMotion,
        geometricBrownianMotion,
        monteCarloIntegration,
        monteCarloPi,
        centralLimitTheorem,
        monteCarloOptionPricing,
        kalmanFilter
    };

})();
