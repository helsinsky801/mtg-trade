// Linear Algebra Labs Animation - Full Mathematical Trading Animation
// This script creates linear algebra-based animations including matrix decompositions, eigenvalues, and vector spaces
// Using complete mathematical formulas and sum calculations

(function() {
    'use strict';

    // Vector operations
    function vectorAdd(v1, v2) {
        return v1.map((val, i) => val + v2[i]);
    }

    function vectorSubtract(v1, v2) {
        return v1.map((val, i) => val - v2[i]);
    }

    function vectorMultiply(v, scalar) {
        return v.map(val => val * scalar);
    }

    function dotProduct(v1, v2) {
        return v1.reduce((sum, val, i) => sum + val * v2[i], 0);
    }

    function crossProduct(v1, v2) {
        return [
            v1[1] * v2[2] - v1[2] * v2[1],
            v1[2] * v2[0] - v1[0] * v2[2],
            v1[0] * v2[1] - v1[1] * v2[0]
        ];
    }

    function vectorMagnitude(v) {
        return Math.sqrt(v.reduce((sum, val) => sum + val * val, 0));
    }

    function vectorNormalize(v) {
        const mag = vectorMagnitude(v);
        return mag === 0 ? v : vectorMultiply(v, 1 / mag);
    }

    function vectorProjection(v, onto) {
        const ontoNorm = vectorNormalize(onto);
        const scalar = dotProduct(v, ontoNorm);
        return vectorMultiply(ontoNorm, scalar);
    }

    function gramSchmidt(vectors) {
        const orthogonal = [];

        for (const v of vectors) {
            let projection = vectorMultiply(v, 0); // Zero vector

            for (const u of orthogonal) {
                const proj = vectorProjection(v, u);
                projection = vectorAdd(projection, proj);
            }

            const orthogonalVector = vectorSubtract(v, projection);
            if (vectorMagnitude(orthogonalVector) > 1e-10) {
                orthogonal.push(orthogonalVector);
            }
        }

        return orthogonal;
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

    // Gaussian elimination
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

    // LU decomposition
    function luDecomposition(matrix) {
        const n = matrix.length;
        const L = Array(n).fill().map(() => Array(n).fill(0));
        const U = Array(n).fill().map(() => Array(n).fill(0));

        for (let i = 0; i < n; i++) {
            // Upper triangular
            for (let k = i; k < n; k++) {
                let sum = 0;
                for (let j = 0; j < i; j++) {
                    sum += L[i][j] * U[j][k];
                }
                U[i][k] = matrix[i][k] - sum;
            }

            // Lower triangular
            for (let k = i; k < n; k++) {
                if (i === k) {
                    L[i][i] = 1;
                } else {
                    let sum = 0;
                    for (let j = 0; j < i; j++) {
                        sum += L[k][j] * U[j][i];
                    }
                    L[k][i] = (matrix[k][i] - sum) / U[i][i];
                }
            }
        }

        return { L, U };
    }

    // QR decomposition using Gram-Schmidt
    function qrDecomposition(matrix) {
        const m = matrix.length;
        const n = matrix[0].length;
        const Q = Array(m).fill().map(() => Array(n).fill(0));
        const R = Array(n).fill().map(() => Array(n).fill(0));

        const columns = matrix[0].map((_, i) => matrix.map(row => row[i]));
        const orthogonal = gramSchmidt(columns);

        // Normalize to get Q
        for (let i = 0; i < orthogonal.length; i++) {
            const norm = vectorMagnitude(orthogonal[i]);
            for (let j = 0; j < m; j++) {
                Q[j][i] = orthogonal[i][j] / norm;
            }
        }

        // Compute R
        for (let i = 0; i < n; i++) {
            for (let j = i; j < n; j++) {
                R[i][j] = dotProduct(
                    matrix.map(row => row[i]),
                    matrix.map(row => row[j])
                );
            }
        }

        return { Q, R };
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

    // Jacobi eigenvalue algorithm (simplified)
    function jacobiEigenvalues(matrix, iterations = 50) {
        let A = matrix.map(row => [...row]);
        const n = A.length;

        for (let iter = 0; iter < iterations; iter++) {
            // Find largest off-diagonal element
            let maxVal = 0;
            let p = 0, q = 1;

            for (let i = 0; i < n; i++) {
                for (let j = i + 1; j < n; j++) {
                    if (Math.abs(A[i][j]) > maxVal) {
                        maxVal = Math.abs(A[i][j]);
                        p = i;
                        q = j;
                    }
                }
            }

            if (maxVal < 1e-10) break; // Converged

            // Jacobi rotation
            const theta = 0.5 * Math.atan2(2 * A[p][q], A[q][q] - A[p][p]);
            const c = Math.cos(theta);
            const s = Math.sin(theta);

            // Apply rotation
            const Ap = [...A[p]];
            const Aq = [...A[q]];

            for (let k = 0; k < n; k++) {
                A[p][k] = c * Ap[k] - s * Aq[k];
                A[k][p] = A[p][k];
                A[q][k] = s * Ap[k] + c * Aq[k];
                A[k][q] = A[q][k];
            }

            A[p][p] = c * c * Ap[p] - 2 * c * s * Ap[q] + s * s * Aq[q];
            A[q][q] = s * s * Ap[p] + 2 * c * s * Ap[q] + c * c * Aq[q];
            A[p][q] = 0;
            A[q][p] = 0;
        }

        return A.map(row => row.map((val, i) => i === row.indexOf(val) ? val : 0));
    }

    // Singular value decomposition (simplified)
    function singularValueDecomposition(matrix) {
        const m = matrix.length;
        const n = matrix[0].length;

        // Compute A^T A
        const ata = matrixMultiply(matrixTranspose(matrix), matrix);
        const eigenvalues = jacobiEigenvalues(ata);

        // Singular values are square roots of eigenvalues
        const singularValues = eigenvalues.map(row => Math.sqrt(Math.max(0, row[row.indexOf(Math.max(...row))])));

        // Compute V (right singular vectors)
        const V = eigenvalues.map((row, i) => {
            const eigenval = row[i];
            if (eigenval > 1e-10) {
                return powerIteration(ata).eigenvector;
            }
            return Array(n).fill(0);
        });

        // Compute U (left singular vectors)
        const U = [];
        for (let i = 0; i < m; i++) {
            if (singularValues[i] > 1e-10) {
                const u = matrixMultiply(matrix, [V[i]])[0].map(val => val / singularValues[i]);
                U.push(u);
            } else {
                U.push(Array(m).fill(0));
            }
        }

        return { U, singularValues, V };
    }

    // Principal component analysis
    function principalComponentAnalysis(data, dimensions = 2) {
        const n = data.length;
        const meanVector = data[0].map((_, i) => data.reduce((sum, row) => sum + row[i], 0) / n);

        // Center the data
        const centered = data.map(row => row.map((val, i) => val - meanVector[i]));

        // Covariance matrix
        const cov = Array(dimensions).fill().map(() => Array(dimensions).fill(0));
        for (let i = 0; i < dimensions; i++) {
            for (let j = 0; j < dimensions; j++) {
                let sum = 0;
                for (let k = 0; k < n; k++) {
                    sum += centered[k][i] * centered[k][j];
                }
                cov[i][j] = sum / (n - 1);
            }
        }

        // Eigenvalue decomposition
        const eigenvalues = jacobiEigenvalues(cov);
        const eigenvectors = eigenvalues.map((row, i) => {
            const eigenval = row[i];
            if (eigenval > 1e-10) {
                return powerIteration(cov).eigenvector;
            }
            return Array(dimensions).fill(0);
        });

        return { eigenvalues, eigenvectors, meanVector };
    }

    // Create canvas for linear algebra animation
    function createLinearAlgebraCanvas() {
        const hero = document.querySelector('.hero');
        if (!hero) return null;

        const canvas = document.createElement('canvas');
        canvas.id = 'linear-algebra-canvas';
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '1';

        hero.appendChild(canvas);
        return canvas;
    }

    // Draw linear algebra visualizations
    function drawLinearAlgebraVisualization(canvas, ctx, time) {
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;

        ctx.clearRect(0, 0, width, height);

        // Animate vector transformations
        const angle = time * 0.001;
        const rotationMatrix = [
            [Math.cos(angle), -Math.sin(angle)],
            [Math.sin(angle), Math.cos(angle)]
        ];

        const scaleMatrix = [
            [1 + 0.5 * Math.sin(time * 0.002), 0],
            [0, 1 + 0.5 * Math.cos(time * 0.002)]
        ];

        const combinedMatrix = matrixMultiply(rotationMatrix, scaleMatrix);

        // Original vectors
        const vectors = [
            [50, 0],
            [0, 50],
            [35, 35]
        ];

        // Transform vectors
        const transformedVectors = vectors.map(v => {
            const result = matrixMultiply(combinedMatrix, [[v[0]], [v[1]]]);
            return [result[0][0], result[1][0]];
        });

        // Draw original vectors
        ctx.strokeStyle = 'rgba(76, 175, 80, 0.6)';
        ctx.lineWidth = 2;
        vectors.forEach(vector => {
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(centerX + vector[0], centerY - vector[1]);
            ctx.stroke();
        });

        // Draw transformed vectors
        ctx.strokeStyle = 'rgba(255, 193, 7, 0.8)';
        ctx.lineWidth = 3;
        transformedVectors.forEach(vector => {
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(centerX + vector[0], centerY - vector[1]);
            ctx.stroke();
        });

        // Animate matrix multiplication visualization
        const matrixA = [
            [1, 0.5],
            [0.5, 1]
        ];
        const matrixB = [
            [Math.cos(angle), Math.sin(angle)],
            [-Math.sin(angle), Math.cos(angle)]
        ];
        const productMatrix = matrixMultiply(matrixA, matrixB);

        // Draw matrix elements as circles
        const matrixSize = 30;
        const matrixSpacing = 60;

        for (let i = 0; i < 2; i++) {
            for (let j = 0; j < 2; j++) {
                const x = centerX + 150 + j * matrixSpacing;
                const y = centerY - 50 + i * matrixSpacing;
                const value = productMatrix[i][j];
                const radius = Math.abs(value) * 15;

                ctx.fillStyle = value > 0 ? 'rgba(244, 67, 54, 0.6)' : 'rgba(102, 126, 234, 0.6)';
                ctx.beginPath();
                ctx.arc(x, y, radius, 0, 2 * Math.PI);
                ctx.fill();

                ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
                ctx.font = '10px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(value.toFixed(2), x, y + 3);
            }
        }

        // Animate eigenvalue visualization
        const eigenMatrix = [
            [2 + Math.sin(time * 0.003), 1],
            [1, 2 - Math.sin(time * 0.003)]
        ];

        const { eigenvalue, eigenvector } = powerIteration(eigenMatrix);

        // Draw eigenvector
        const eigenScale = 40;
        ctx.strokeStyle = 'rgba(156, 39, 176, 0.8)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(centerX - 150, centerY);
        ctx.lineTo(centerX - 150 + eigenvector[0] * eigenScale, centerY - eigenvector[1] * eigenScale);
        ctx.stroke();

        // Display calculations
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '12px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(`Eigenvalue: ${eigenvalue.toFixed(3)}`, 10, 20);
        ctx.fillText(`Determinant: ${matrixDeterminant(eigenMatrix).toFixed(3)}`, 10, 40);
        ctx.fillText(`Trace: ${(eigenMatrix[0][0] + eigenMatrix[1][1]).toFixed(3)}`, 10, 60);

        // Animate linear transformation grid
        ctx.strokeStyle = 'rgba(0, 150, 136, 0.3)';
        ctx.lineWidth = 1;

        const gridSize = 20;
        for (let i = -5; i <= 5; i++) {
            // Horizontal lines
            const startX = centerX - 100;
            const endX = centerX + 100;
            const y = centerY + i * gridSize;

            const startTransformed = matrixMultiply(combinedMatrix, [[startX - centerX], [y - centerY]]);
            const endTransformed = matrixMultiply(combinedMatrix, [[endX - centerX], [y - centerY]]);

            ctx.beginPath();
            ctx.moveTo(centerX + startTransformed[0][0], centerY + startTransformed[1][0]);
            ctx.lineTo(centerX + endTransformed[0][0], centerY + endTransformed[1][0]);
            ctx.stroke();

            // Vertical lines
            const startY = centerY - 100;
            const endY = centerY + 100;
            const x = centerX + i * gridSize;

            const startVTransformed = matrixMultiply(combinedMatrix, [[x - centerX], [startY - centerY]]);
            const endVTransformed = matrixMultiply(combinedMatrix, [[x - centerX], [endY - centerY]]);

            ctx.beginPath();
            ctx.moveTo(centerX + startVTransformed[0][0], centerY + startVTransformed[1][0]);
            ctx.lineTo(centerX + endVTransformed[0][0], centerY + endVTransformed[1][0]);
            ctx.stroke();
        }
    }

    // Initialize linear algebra animation
    function initLinearAlgebraAnimation() {
        const canvas = createLinearAlgebraCanvas();
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationId;

        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        function animate(time) {
            resizeCanvas();
            drawLinearAlgebraVisualization(canvas, ctx, time);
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

    // Advanced linear algebra functions
    function choleskyDecomposition(matrix) {
        const n = matrix.length;
        const L = Array(n).fill().map(() => Array(n).fill(0));

        for (let i = 0; i < n; i++) {
            for (let j = 0; j <= i; j++) {
                let sum = 0;
                for (let k = 0; k < j; k++) {
                    sum += L[i][k] * L[j][k];
                }

                if (i === j) {
                    L[i][j] = Math.sqrt(matrix[i][i] - sum);
                } else {
                    L[i][j] = (matrix[i][j] - sum) / L[j][j];
                }
            }
        }

        return L;
    }

    function solveLinearSystem(coefficients, constants) {
        const augmented = coefficients.map((row, i) => [...row, constants[i]]);
        return gaussianElimination(augmented);
    }

    function matrixConditionNumber(matrix) {
        const norm = (m) => Math.sqrt(m.flat().reduce((sum, val) => sum + val * val, 0));
        const inv = matrixInverse(matrix);
        if (!inv) return Infinity;
        return norm(matrix) * norm(inv);
    }

    function leastSquaresSolution(A, b) {
        // A^T A x = A^T b
        const ata = matrixMultiply(matrixTranspose(A), A);
        const atb = matrixMultiply(matrixTranspose(A), [b])[0];
        const augmented = ata.map((row, i) => [...row, atb[i]]);
        return gaussianElimination(augmented);
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initLinearAlgebraAnimation);
    } else {
        initLinearAlgebraAnimation();
    }

    // Export functions
    window.LinearAlgebraLabs = {
        vectorAdd,
        vectorSubtract,
        vectorMultiply,
        dotProduct,
        crossProduct,
        vectorMagnitude,
        vectorNormalize,
        vectorProjection,
        gramSchmidt,
        matrixAdd,
        matrixSubtract,
        matrixScalarMultiply,
        matrixMultiply,
        matrixTranspose,
        matrixDeterminant,
        matrixInverse,
        gaussianElimination,
        luDecomposition,
        qrDecomposition,
        powerIteration,
        jacobiEigenvalues,
        singularValueDecomposition,
        principalComponentAnalysis,
        choleskyDecomposition,
        solveLinearSystem,
        matrixConditionNumber,
        leastSquaresSolution
    };

})();
