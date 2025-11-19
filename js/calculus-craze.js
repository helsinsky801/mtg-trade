// Calculus Craze Animation - Full Mathematical Trading Animation
// This script creates calculus-based animations including derivatives, integrals, and series
// Using complete mathematical formulas and sum calculations

(function() {
    'use strict';

    // Numerical differentiation using finite differences
    function numericalDerivative(f, x, h = 0.001) {
        return (f(x + h) - f(x - h)) / (2 * h);
    }

    // Second derivative calculation
    function secondDerivative(f, x, h = 0.001) {
        return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
    }

    // Numerical integration using Simpson's rule
    function simpsonsRule(f, a, b, n = 100) {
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

    // Trapezoidal rule for integration
    function trapezoidalRule(f, a, b, n = 100) {
        const h = (b - a) / n;
        let sum = (f(a) + f(b)) / 2;

        for (let i = 1; i < n; i++) {
            sum += f(a + i * h);
        }

        return h * sum;
    }

    // Taylor series expansion
    function taylorSeries(f, a, x, n = 10) {
        let result = f(a);
        let factorial = 1;

        for (let i = 1; i <= n; i++) {
            factorial *= i;
            const derivative = numericalDerivative(f, a);
            result += (derivative / factorial) * Math.pow(x - a, i);
            // Note: This is simplified; proper Taylor needs higher derivatives
        }

        return result;
    }

    // Power series summation
    function powerSeriesSum(coefficients, x, n = 50) {
        let sum = 0;
        for (let i = 0; i <= n; i++) {
            sum += coefficients[i] * Math.pow(x, i);
        }
        return sum;
    }

    // Fourier series calculation
    function fourierSeries(f, x, n = 10) {
        const a0 = (1 / Math.PI) * simpsonsRule(f, -Math.PI, Math.PI);
        let sum = a0 / 2;

        for (let k = 1; k <= n; k++) {
            const ak = (1 / Math.PI) * simpsonsRule(t => f(t) * Math.cos(k * t), -Math.PI, Math.PI);
            const bk = (1 / Math.PI) * simpsonsRule(t => f(t) * Math.sin(k * t), -Math.PI, Math.PI);
            sum += ak * Math.cos(k * x) + bk * Math.sin(k * x);
        }

        return sum;
    }

    // Riemann sum for definite integrals
    function riemannSum(f, a, b, n = 100, method = 'left') {
        const h = (b - a) / n;
        let sum = 0;

        for (let i = 0; i < n; i++) {
            const x = a + i * h;
            let height;
            switch (method) {
                case 'left':
                    height = f(x);
                    break;
                case 'right':
                    height = f(x + h);
                    break;
                case 'midpoint':
                    height = f(x + h / 2);
                    break;
                case 'trapezoid':
                    height = (f(x) + f(x + h)) / 2;
                    break;
            }
            sum += height;
        }

        return sum * h;
    }

    // Partial fraction decomposition (simplified)
    function partialFractions(numerator, denominator) {
        // This is a complex topic; simplified implementation
        const roots = findRoots(denominator);
        const fractions = [];

        for (const root of roots) {
            const coefficient = numerator / derivative(denominator, root);
            fractions.push({ root, coefficient });
        }

        return fractions;
    }

    // Find roots using Newton-Raphson method
    function findRoots(coeffs, initialGuess = 0, iterations = 100) {
        const roots = [];
        let x = initialGuess;

        for (let i = 0; i < iterations; i++) {
            const fx = evaluatePolynomial(coeffs, x);
            const dfx = evaluatePolynomial(derivativeCoeffs(coeffs), x);

            if (Math.abs(fx) < 1e-10) {
                roots.push(x);
                break;
            }

            x = x - fx / dfx;
        }

        return roots;
    }

    // Evaluate polynomial
    function evaluatePolynomial(coeffs, x) {
        let result = 0;
        for (let i = 0; i < coeffs.length; i++) {
            result += coeffs[i] * Math.pow(x, i);
        }
        return result;
    }

    // Derivative of polynomial coefficients
    function derivativeCoeffs(coeffs) {
        const deriv = [];
        for (let i = 1; i < coeffs.length; i++) {
            deriv.push(coeffs[i] * i);
        }
        return deriv;
    }

    // Create canvas for calculus animation
    function createCalculusCanvas() {
        const section = document.querySelector('.section');
        if (!section) return null;

        const canvas = document.createElement('canvas');
        canvas.id = 'calculus-canvas';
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

    // Draw calculus visualizations
    function drawCalculusVisualization(canvas, ctx, time) {
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;

        ctx.clearRect(0, 0, width, height);

        // Function to visualize: f(x) = sin(x) + 0.5*sin(2x) + 0.3*sin(3x)
        const f = x => Math.sin(x) + 0.5 * Math.sin(2 * x) + 0.3 * Math.sin(3 * x);

        // Draw function curve
        ctx.strokeStyle = 'rgba(76, 175, 80, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x < width; x += 2) {
            const realX = (x - centerX) * 0.1;
            const y = centerY - f(realX) * 50;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Draw derivative
        ctx.strokeStyle = 'rgba(255, 193, 7, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x < width; x += 2) {
            const realX = (x - centerX) * 0.1;
            const deriv = numericalDerivative(f, realX);
            const y = centerY - deriv * 50;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Animate integral area
        const integralStart = -Math.PI + (time * 0.001) % (2 * Math.PI);
        const integralEnd = integralStart + Math.PI / 2;

        ctx.fillStyle = 'rgba(244, 67, 54, 0.2)';
        ctx.beginPath();

        const startX = centerX + integralStart * 10;
        ctx.moveTo(startX, centerY);

        for (let x = startX; x <= centerX + integralEnd * 10; x += 2) {
            const realX = (x - centerX) * 0.1;
            const y = centerY - f(realX) * 50;
            ctx.lineTo(x, y);
        }

        ctx.lineTo(centerX + integralEnd * 10, centerY);
        ctx.closePath();
        ctx.fill();

        // Display calculated integral value
        const integralValue = simpsonsRule(f, integralStart, integralEnd);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '16px Arial';
        ctx.fillText(`Integral: ${integralValue.toFixed(3)}`, 10, 30);
    }

    // Initialize calculus animation
    function initCalculusAnimation() {
        const canvas = createCalculusCanvas();
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationId;

        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        function animate(time) {
            resizeCanvas();
            drawCalculusVisualization(canvas, ctx, time);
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

    // Advanced calculus functions
    function calculateLimit(f, x, approach = 0) {
        const h = 1e-10;
        return (f(x + h) - f(x - h)) / (2 * h);
    }

    function definiteIntegral(f, a, b, method = 'simpson') {
        switch (method) {
            case 'simpson':
                return simpsonsRule(f, a, b);
            case 'trapezoid':
                return trapezoidalRule(f, a, b);
            case 'riemann':
                return riemannSum(f, a, b);
            default:
                return 0;
        }
    }

    // Series convergence tests
    function ratioTest(series) {
        const ratios = [];
        for (let n = 1; n < series.length - 1; n++) {
            if (series[n + 1] !== 0) {
                ratios.push(Math.abs(series[n] / series[n + 1]));
            }
        }
        return Math.min(...ratios);
    }

    function rootTest(series) {
        const roots = series.map(term => Math.pow(Math.abs(term), 1 / series.indexOf(term)));
        return Math.max(...roots);
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCalculusAnimation);
    } else {
        initCalculusAnimation();
    }

    // Export functions
    window.CalculusCraze = {
        numericalDerivative,
        secondDerivative,
        simpsonsRule,
        trapezoidalRule,
        taylorSeries,
        powerSeriesSum,
        fourierSeries,
        riemannSum,
        partialFractions,
        findRoots,
        evaluatePolynomial,
        derivativeCoeffs,
        calculateLimit,
        definiteIntegral,
        ratioTest,
        rootTest
    };

})();
