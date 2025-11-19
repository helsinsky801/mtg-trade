// Algebra Alchemy Animation - Full Mathematical Trading Animation
// This script creates algebra-based animations including polynomials, matrices, and equations
// Using complete mathematical formulas and sum calculations

(function() {
    'use strict';

    // Polynomial operations
    function evaluatePolynomial(coeffs, x) {
        let result = 0;
        for (let i = 0; i < coeffs.length; i++) {
            result += coeffs[i] * Math.pow(x, i);
        }
        return result;
    }

    function polynomialDerivative(coeffs) {
        const deriv = [];
        for (let i = 1; i < coeffs.length; i++) {
            deriv.push(coeffs[i] * i);
        }
        return deriv;
    }

    function polynomialIntegral(coeffs, constant = 0) {
        const integral = [constant];
        for (let i = 0; i < coeffs.length; i++) {
            integral.push(coeffs[i] / (i + 1));
        }
        return integral;
    }

    function addPolynomials(p1, p2) {
        const result = [];
        const maxLen = Math.max(p1.length, p2.length);
        for (let i = 0; i < maxLen; i++) {
            const a = i < p1.length ? p1[i] : 0;
            const b = i < p2.length ? p2[i] : 0;
            result.push(a + b);
        }
        return result;
    }

    function multiplyPolynomials(p1, p2) {
        const result = new Array(p1.length + p2.length - 1).fill(0);
        for (let i = 0; i < p1.length; i++) {
            for (let j = 0; j < p2.length; j++) {
                result[i + j] += p1[i] * p2[j];
            }
        }
        return result;
    }

    function dividePolynomials(dividend, divisor) {
        const quotient = [];
        let remainder = [...dividend];

        while (remainder.length >= divisor.length) {
            const coeff = remainder[remainder.length - 1] / divisor[divisor.length - 1];
            const degree = remainder.length - divisor.length;

            quotient.unshift(coeff);

            const subtractPoly = multiplyPolynomials([coeff], divisor.concat(new Array(degree).fill(0)));
            remainder = addPolynomials(remainder, multiplyPolynomials(subtractPoly, [-1]));
            remainder.pop();
        }

        return { quotient, remainder };
    }

    // Matrix operations
    function matrixAdd(m1, m2) {
        return m1.map((row, i) => row.map((val, j) => val + m2[i][j]));
    }

    function matrixSubtract(m1, m2) {
        return m1.map((row, i) => row.map((val, j) => val - m2[i][j]));
    }

    function matrixScalarMultiply(m, scalar) {
        return m.map(row => row.map(val => val * scalar));
    }

    function matrixMultiply(m1, m2) {
        const result = [];
        for (let i = 0; i < m1.length; i++) {
            result[i] = [];
            for (let j = 0; j < m2[0].length; j++) {
                let sum = 0;
                for (let k = 0; k < m2.length; k++) {
                    sum += m1[i][k] * m2[k][j];
                }
                result[i][j] = sum;
            }
        }
        return result;
    }

    function matrixTranspose(m) {
        return m[0].map((_, i) => m.map(row => row[i]));
    }

    function matrixDeterminant(m) {
        if (m.length === 2) {
            return m[0][0] * m[1][1] - m[0][1] * m[1][0];
        }
        let det = 0;
        for (let i = 0; i < m.length; i++) {
            const minor = m.slice(1).map(row => row.filter((_, j) => j !== i));
            det += Math.pow(-1, i) * m[0][i] * matrixDeterminant(minor);
        }
        return det;
    }

    function matrixInverse(m) {
        const det = matrixDeterminant(m);
        if (det === 0) return null;

        const adjugate = [];
        for (let i = 0; i < m.length; i++) {
            adjugate[i] = [];
            for (let j = 0; j < m.length; j++) {
                const minor = m.filter((_, row) => row !== i).map(row => row.filter((_, col) => col !== j));
                const cofactor = Math.pow(-1, i + j) * matrixDeterminant(minor);
                adjugate[i][j] = cofactor;
            }
        }

        const adjugateTranspose = matrixTranspose(adjugate);
        return matrixScalarMultiply(adjugateTranspose, 1 / det);
    }

    // Linear algebra - Gaussian elimination
    function gaussianElimination(augmentedMatrix) {
        const matrix = augmentedMatrix.map(row => [...row]);
        const n = matrix.length;

        for (let i = 0; i < n; i++) {
            // Find pivot
            let maxRow = i;
            for (let k = i + 1; k < n; k++) {
                if (Math.abs(matrix[k][i]) > Math.abs(matrix[maxRow][i])) {
                    maxRow = k;
                }
            }

            // Swap rows
            [matrix[i], matrix[maxRow]] = [matrix[maxRow], matrix[i]];

            // Eliminate
            for (let k = i + 1; k < n; k++) {
                const factor = matrix[k][i] / matrix[i][i];
                for (let j = i; j < n + 1; j++) {
                    matrix[k][j] -= factor * matrix[i][j];
                }
            }
        }

        // Back substitution
        const solution = new Array(n);
        for (let i = n - 1; i >= 0; i--) {
            solution[i] = matrix[i][n] / matrix[i][i];
            for (let k = i - 1; k >= 0; k--) {
                matrix[k][n] -= matrix[k][i] * solution[i];
            }
        }

        return solution;
    }

    // Eigenvalue calculation using power iteration
    function powerIteration(matrix, iterations = 100) {
        let vector = [1, 1, 1]; // Initial guess
        for (let i = 0; i < iterations; i++) {
            const newVector = matrixMultiply(matrix, [vector])[0];
            const magnitude = Math.sqrt(newVector.reduce((sum, val) => sum + val * val, 0));
            vector = newVector.map(val => val / magnitude);
        }

        // Calculate eigenvalue
        const mv = matrixMultiply(matrix, [vector])[0];
        const eigenvalue = dotProduct(mv, vector) / dotProduct(vector, vector);

        return { eigenvalue, eigenvector: vector };
    }

    function dotProduct(v1, v2) {
        return v1.reduce((sum, val, i) => sum + val * v2[i], 0);
    }

    // Complex numbers
    function complexAdd(c1, c2) {
        return { real: c1.real + c2.real, imag: c1.imag + c2.imag };
    }

    function complexMultiply(c1, c2) {
        return {
            real: c1.real * c2.real - c1.imag * c2.imag,
            imag: c1.real * c2.imag + c1.imag * c2.real
        };
    }

    function complexMagnitude(c) {
        return Math.sqrt(c.real * c.real + c.imag * c.imag);
    }

    function complexPower(c, n) {
        let result = { real: 1, imag: 0 };
        for (let i = 0; i < n; i++) {
            result = complexMultiply(result, c);
        }
        return result;
    }

    // Quadratic formula
    function quadraticFormula(a, b, c) {
        const discriminant = b * b - 4 * a * c;
        if (discriminant > 0) {
            return [
                (-b + Math.sqrt(discriminant)) / (2 * a),
                (-b - Math.sqrt(discriminant)) / (2 * a)
            ];
        } else if (discriminant === 0) {
            return [-b / (2 * a)];
        } else {
            const real = -b / (2 * a);
            const imag = Math.sqrt(-discriminant) / (2 * a);
            return [
                { real, imag },
                { real, imag: -imag }
            ];
        }
    }

    // Cubic formula (simplified)
    function cubicFormula(a, b, c, d) {
        // This is a complex formula; simplified implementation
        const p = (3 * a * c - b * b) / (3 * a * a);
        const q = (2 * b * b * b - 9 * a * b * c + 27 * a * a * d) / (27 * a * a * a);

        if (p === 0 && q === 0) {
            return [-b / (3 * a)];
        }

        const discriminant = q * q / 4 + p * p * p / 27;

        if (discriminant > 0) {
            const u = Math.cbrt(-q / 2 + Math.sqrt(discriminant));
            const v = Math.cbrt(-q / 2 - Math.sqrt(discriminant));
            return [u + v - b / (3 * a)];
        } else if (discriminant === 0) {
            const u = Math.cbrt(-q / 2);
            return [
                2 * u - b / (3 * a),
                -u - b / (3 * a)
            ];
        } else {
            // Complex roots
            return [];
        }
    }

    // Create canvas for algebra animation
    function createAlgebraCanvas() {
        const section = document.querySelector('.section');
        if (!section) return null;

        const canvas = document.createElement('canvas');
        canvas.id = 'algebra-canvas';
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

    // Draw algebra visualizations
    function drawAlgebraVisualization(canvas, ctx, time) {
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;

        ctx.clearRect(0, 0, width, height);

        // Animate polynomial curve
        const coeffs = [1, 0, -2, 0, 1]; // x^4 - 2x^2 + 1
        ctx.strokeStyle = 'rgba(76, 175, 80, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x < width; x += 2) {
            const realX = (x - centerX) * 0.1;
            const y = centerY - evaluatePolynomial(coeffs, realX) * 20;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Draw derivative
        const derivCoeffs = polynomialDerivative(coeffs);
        ctx.strokeStyle = 'rgba(255, 193, 7, 0.8)';
        ctx.beginPath();

        for (let x = 0; x < width; x += 2) {
            const realX = (x - centerX) * 0.1;
            const y = centerY - evaluatePolynomial(derivCoeffs, realX) * 20;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Animate matrix transformation
        const angle = time * 0.001;
        const rotationMatrix = [
            [Math.cos(angle), -Math.sin(angle)],
            [Math.sin(angle), Math.cos(angle)]
        ];

        const points = [
            [-50, -50], [50, -50], [50, 50], [-50, 50]
        ];

        const transformedPoints = points.map(point => {
            const result = matrixMultiply(rotationMatrix, [[point[0]], [point[1]]]);
            return [result[0][0] + centerX + 100, result[1][0] + centerY];
        });

        ctx.strokeStyle = 'rgba(244, 67, 54, 0.8)';
        ctx.beginPath();
        ctx.moveTo(transformedPoints[0][0], transformedPoints[0][1]);
        transformedPoints.forEach(point => ctx.lineTo(point[0], point[1]));
        ctx.closePath();
        ctx.stroke();

        // Display polynomial equation
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '14px Arial';
        ctx.fillText('f(x) = x⁴ - 2x² + 1', 10, 20);

        // Display derivative
        ctx.fillText('f\'(x) = 4x³ - 4x', 10, 40);

        // Solve quadratic equation animation
        const a = 1, b = -3, c = 2;
        const roots = quadraticFormula(a, b, c);
        ctx.fillText(`Quadratic: x² - 3x + 2 = 0`, 10, 60);
        ctx.fillText(`Roots: ${roots[0].toFixed(2)}, ${roots[1].toFixed(2)}`, 10, 80);
    }

    // Initialize algebra animation
    function initAlgebraAnimation() {
        const canvas = createAlgebraCanvas();
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationId;

        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        function animate(time) {
            resizeCanvas();
            drawAlgebraVisualization(canvas, ctx, time);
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

    // Advanced algebraic functions
    function solveLinearSystem(coefficients, constants) {
        const augmented = coefficients.map((row, i) => [...row, constants[i]]);
        return gaussianElimination(augmented);
    }

    function characteristicPolynomial(matrix) {
        // Simplified for 2x2 matrices
        if (matrix.length === 2) {
            const trace = matrix[0][0] + matrix[1][1];
            const det = matrixDeterminant(matrix);
            return [det, -trace, 1]; // λ² - trace*λ + det
        }
        return [];
    }

    function findEigenvalues(matrix) {
        const charPoly = characteristicPolynomial(matrix);
        return quadraticFormula(1, -charPoly[1], charPoly[0]);
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAlgebraAnimation);
    } else {
        initAlgebraAnimation();
    }

    // Export functions
    window.AlgebraAlchemy = {
        evaluatePolynomial,
        polynomialDerivative,
        polynomialIntegral,
        addPolynomials,
        multiplyPolynomials,
        dividePolynomials,
        matrixAdd,
        matrixSubtract,
        matrixScalarMultiply,
        matrixMultiply,
        matrixTranspose,
        matrixDeterminant,
        matrixInverse,
        gaussianElimination,
        powerIteration,
        complexAdd,
        complexMultiply,
        complexMagnitude,
        complexPower,
        quadraticFormula,
        cubicFormula,
        solveLinearSystem,
        characteristicPolynomial,
        findEigenvalues
    };

})();
