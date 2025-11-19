// Fractal Finesse - Advanced Fractal Geometry Calculations for Trading Analysis

class FractalGeometry {
    constructor() {
        this.goldenRatio = (1 + Math.sqrt(5)) / 2;
        this.precision = 1e-10;
    }

    // Calculate fractal dimension using box-counting method
    calculateFractalDimension(points, minBoxSize = 0.01, maxBoxSize = 1.0) {
        const boxSizes = [];
        const boxCounts = [];

        for (let size = maxBoxSize; size >= minBoxSize; size /= 2) {
            const count = this.boxCount(points, size);
            boxSizes.push(Math.log(1/size));
            boxCounts.push(Math.log(count));
        }

        // Linear regression to find slope (fractal dimension)
        return this.linearRegression(boxCounts, boxSizes).slope;
    }

    // Box counting algorithm
    boxCount(points, boxSize) {
        const grid = new Set();
        points.forEach(point => {
            const x = Math.floor(point.x / boxSize);
            const y = Math.floor(point.y / boxSize);
            grid.add(`${x},${y}`);
        });
        return grid.size;
    }

    // Linear regression for fractal dimension calculation
    linearRegression(y, x) {
        const n = x.length;
        let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;

        for (let i = 0; i < n; i++) {
            sumX += x[i];
            sumY += y[i];
            sumXY += x[i] * y[i];
            sumXX += x[i] * x[i];
        }

        const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
        const intercept = (sumY - slope * sumX) / n;

        return { slope, intercept };
    }

    // Generate Mandelbrot set points for visualization
    generateMandelbrot(width, height, xMin = -2.5, xMax = 1, yMin = -1, yMax = 1, maxIter = 100) {
        const points = [];
        const dx = (xMax - xMin) / width;
        const dy = (yMax - yMin) / height;

        for (let i = 0; i < width; i++) {
            for (let j = 0; j < height; j++) {
                const x = xMin + i * dx;
                const y = yMin + j * dy;
                const iter = this.mandelbrotIteration(x, y, maxIter);

                if (iter === maxIter) {
                    points.push({ x, y, type: 'mandelbrot' });
                }
            }
        }
        return points;
    }

    // Mandelbrot iteration
    mandelbrotIteration(cx, cy, maxIter) {
        let zx = 0, zy = 0;
        let iteration = 0;

        while (zx * zx + zy * zy < 4 && iteration < maxIter) {
            const temp = zx * zx - zy * zy + cx;
            zy = 2 * zx * zy + cy;
            zx = temp;
            iteration++;
        }
        return iteration;
    }

    // Calculate Lyapunov exponent for chaos analysis
    calculateLyapunovExponent(sequence, r) {
        let sum = 0;
        let n = sequence.length - 1;

        for (let i = 0; i < n; i++) {
            const derivative = Math.abs(r - 2 * r * sequence[i]);
            if (derivative > 0) {
                sum += Math.log(derivative);
            }
        }
        return sum / n;
    }

    // Generate Julia set
    generateJuliaSet(width, height, c, xMin = -2, xMax = 2, yMin = -2, yMax = 2, maxIter = 100) {
        const points = [];
        const dx = (xMax - xMin) / width;
        const dy = (yMax - yMin) / height;

        for (let i = 0; i < width; i++) {
            for (let j = 0; j < height; j++) {
                const x = xMin + i * dx;
                const y = yMin + j * dy;
                const iter = this.juliaIteration(x, y, c, maxIter);

                points.push({ x, y, iterations: iter });
            }
        }
        return points;
    }

    // Julia set iteration
    juliaIteration(zx, zy, c, maxIter) {
        let iteration = 0;
        while (zx * zx + zy * zy < 4 && iteration < maxIter) {
            const temp = zx * zx - zy * zy + c.real;
            zy = 2 * zx * zy + c.imag;
            zx = temp;
            iteration++;
        }
        return iteration;
    }

    // Calculate fractal market efficiency
    calculateMarketEfficiency(priceData) {
        const returns = [];
        for (let i = 1; i < priceData.length; i++) {
            returns.push(Math.log(priceData[i] / priceData[i-1]));
        }

        // Hurst exponent calculation
        const hurst = this.calculateHurstExponent(returns);

        // Efficiency ratio: closer to 1 means more efficient (less fractal)
        return 1 - Math.abs(hurst - 0.5) * 2;
    }

    // Hurst exponent for long-range dependence
    calculateHurstExponent(data) {
        const n = data.length;
        const maxWindow = Math.floor(n / 2);
        const hurstValues = [];

        for (let windowSize = 10; windowSize <= maxWindow; windowSize *= 2) {
            const rescaledRanges = [];

            for (let i = 0; i < n; i += windowSize) {
                const window = data.slice(i, i + windowSize);
                if (window.length >= 10) {
                    rescaledRanges.push(this.rescaledRange(window));
                }
            }

            const avgRange = rescaledRanges.reduce((a, b) => a + b, 0) / rescaledRanges.length;
            const logRange = Math.log(avgRange);
            const logSize = Math.log(windowSize);
            hurstValues.push({ logSize, logRange });
        }

        return this.linearRegression(
            hurstValues.map(h => h.logRange),
            hurstValues.map(h => h.logSize)
        ).slope;
    }

    // Rescaled range calculation
    rescaledRange(data) {
        const n = data.length;
        const mean = data.reduce((a, b) => a + b, 0) / n;

        // Cumulative deviate
        const cumulative = [];
        let sum = 0;
        for (let i = 0; i < n; i++) {
            sum += data[i] - mean;
            cumulative.push(sum);
        }

        const range = Math.max(...cumulative) - Math.min(...cumulative);
        const stdDev = Math.sqrt(data.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / n);

        return range / stdDev;
    }
}

// Export for use in other scripts
window.FractalGeometry = FractalGeometry;
