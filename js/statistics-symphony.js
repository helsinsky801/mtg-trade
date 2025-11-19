// Statistics Symphony Animation - Full Mathematical Trading Animation
// This script creates statistics-based animations including distributions, advanced stats, and probability
// Using complete mathematical formulas and sum calculations

(function() {
    'use strict';

    // Basic statistical measures
    function mean(data) {
        return data.reduce((sum, val) => sum + val, 0) / data.length;
    }

    function median(data) {
        const sorted = [...data].sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
    }

    function mode(data) {
        const frequency = {};
        data.forEach(val => frequency[val] = (frequency[val] || 0) + 1);
        let maxFreq = 0;
        let modes = [];
        for (const [val, freq] of Object.entries(frequency)) {
            if (freq > maxFreq) {
                maxFreq = freq;
                modes = [Number(val)];
            } else if (freq === maxFreq) {
                modes.push(Number(val));
            }
        }
        return modes;
    }

    function variance(data, isSample = true) {
        const avg = mean(data);
        const squaredDiffs = data.map(val => Math.pow(val - avg, 2));
        const sum = squaredDiffs.reduce((sum, val) => sum + val, 0);
        return isSample ? sum / (data.length - 1) : sum / data.length;
    }

    function standardDeviation(data, isSample = true) {
        return Math.sqrt(variance(data, isSample));
    }

    function range(data) {
        return Math.max(...data) - Math.min(...data);
    }

    function interquartileRange(data) {
        const sorted = [...data].sort((a, b) => a - b);
        const q1 = sorted[Math.floor(sorted.length * 0.25)];
        const q3 = sorted[Math.floor(sorted.length * 0.75)];
        return q3 - q1;
    }

    // Probability distributions
    function normalPDF(x, mean = 0, std = 1) {
        const coefficient = 1 / (std * Math.sqrt(2 * Math.PI));
        const exponent = -0.5 * Math.pow((x - mean) / std, 2);
        return coefficient * Math.exp(exponent);
    }

    function normalCDF(x, mean = 0, std = 1) {
        // Approximation using error function
        const z = (x - mean) / (std * Math.sqrt(2));
        return 0.5 * (1 + erf(z));
    }

    function erf(x) {
        // Abramowitz and Stegun approximation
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

    function binomialPMF(k, n, p) {
        const binomialCoeff = factorial(n) / (factorial(k) * factorial(n - k));
        return binomialCoeff * Math.pow(p, k) * Math.pow(1 - p, n - k);
    }

    function poissonPMF(k, lambda) {
        return Math.exp(-lambda) * Math.pow(lambda, k) / factorial(k);
    }

    function exponentialPDF(x, lambda) {
        return lambda * Math.exp(-lambda * x);
    }

    function gammaFunction(z) {
        // Lanczos approximation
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

    function betaFunction(a, b) {
        return gammaFunction(a) * gammaFunction(b) / gammaFunction(a + b);
    }

    function factorial(n) {
        if (n === 0 || n === 1) return 1;
        return n * factorial(n - 1);
    }

    // Hypothesis testing
    function zTest(sampleMean, populationMean, std, sampleSize) {
        const se = std / Math.sqrt(sampleSize);
        const z = (sampleMean - populationMean) / se;
        return { z, pValue: 2 * (1 - normalCDF(Math.abs(z))) };
    }

    function tTest(sampleMean, populationMean, sampleStd, sampleSize) {
        const se = sampleStd / Math.sqrt(sampleSize);
        const t = (sampleMean - populationMean) / se;
        // Simplified p-value calculation
        return { t, pValue: 2 * (1 - normalCDF(Math.abs(t))) };
    }

    function chiSquareTest(observed, expected) {
        let chiSquare = 0;
        for (let i = 0; i < observed.length; i++) {
            chiSquare += Math.pow(observed[i] - expected[i], 2) / expected[i];
        }
        // Degrees of freedom = observed.length - 1
        return { chiSquare, df: observed.length - 1 };
    }

    // Correlation and regression
    function correlationCoefficient(x, y) {
        const n = x.length;
        const sumX = x.reduce((sum, val) => sum + val, 0);
        const sumY = y.reduce((sum, val) => sum + val, 0);
        const sumXY = x.reduce((sum, val, i) => sum + val * y[i], 0);
        const sumX2 = x.reduce((sum, val) => sum + val * val, 0);
        const sumY2 = y.reduce((sum, val) => sum + val * val, 0);

        const numerator = n * sumXY - sumX * sumY;
        const denominator = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));

        return numerator / denominator;
    }

    function linearRegression(x, y) {
        const n = x.length;
        const sumX = x.reduce((sum, val) => sum + val, 0);
        const sumY = y.reduce((sum, val) => sum + val, 0);
        const sumXY = x.reduce((sum, val, i) => sum + val * y[i], 0);
        const sumX2 = x.reduce((sum, val) => sum + val * val, 0);

        const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
        const intercept = (sumY - slope * sumX) / n;

        return { slope, intercept };
    }

    // Time series analysis
    function movingAverage(data, window) {
        const result = [];
        for (let i = window - 1; i < data.length; i++) {
            const sum = data.slice(i - window + 1, i + 1).reduce((sum, val) => sum + val, 0);
            result.push(sum / window);
        }
        return result;
    }

    function exponentialSmoothing(data, alpha) {
        const result = [data[0]];
        for (let i = 1; i < data.length; i++) {
            result.push(alpha * data[i] + (1 - alpha) * result[i - 1]);
        }
        return result;
    }

    function autocorrelation(data, lag) {
        const n = data.length;
        const meanVal = mean(data);
        let numerator = 0;
        let denominator = 0;

        for (let i = 0; i < n - lag; i++) {
            numerator += (data[i] - meanVal) * (data[i + lag] - meanVal);
            denominator += Math.pow(data[i] - meanVal, 2);
        }

        return numerator / denominator;
    }

    // Create canvas for statistics animation
    function createStatisticsCanvas() {
        const card = document.querySelector('.card');
        if (!card) return null;

        const canvas = document.createElement('canvas');
        canvas.id = 'statistics-canvas';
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

    // Draw statistics visualizations
    function drawStatisticsVisualization(canvas, ctx, time) {
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;

        ctx.clearRect(0, 0, width, height);

        // Generate sample data
        const data = [];
        for (let i = 0; i < 100; i++) {
            data.push(Math.random() * 100 + 50);
        }

        // Draw histogram
        const binCount = 10;
        const min = Math.min(...data);
        const max = Math.max(...data);
        const binWidth = (max - min) / binCount;
        const bins = new Array(binCount).fill(0);

        data.forEach(val => {
            const binIndex = Math.min(Math.floor((val - min) / binWidth), binCount - 1);
            bins[binIndex]++;
        });

        const maxBin = Math.max(...bins);
        const barWidth = width / binCount;

        ctx.fillStyle = 'rgba(76, 175, 80, 0.6)';
        bins.forEach((count, i) => {
            const barHeight = (count / maxBin) * (height * 0.4);
            const x = i * barWidth;
            const y = height - barHeight;
            ctx.fillRect(x, y, barWidth - 2, barHeight);
        });

        // Draw normal distribution curve
        const dataMean = mean(data);
        const dataStd = standardDeviation(data);

        ctx.strokeStyle = 'rgba(255, 193, 7, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x < width; x += 2) {
            const realX = min + (x / width) * (max - min);
            const pdf = normalPDF(realX, dataMean, dataStd);
            const y = height - 50 - pdf * 200;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Draw scatter plot with regression line
        const xData = data.slice(0, 50);
        const yData = data.slice(50, 100).map((val, i) => val + xData[i] * 0.5 + Math.random() * 20);

        // Scatter points
        ctx.fillStyle = 'rgba(244, 67, 54, 0.8)';
        xData.forEach((x, i) => {
            const plotX = (x - min) / (max - min) * width * 0.3 + width * 0.6;
            const plotY = height - ((yData[i] - Math.min(...yData)) / (Math.max(...yData) - Math.min(...yData))) * height * 0.3 - 50;
            ctx.beginPath();
            ctx.arc(plotX, plotY, 2, 0, 2 * Math.PI);
            ctx.fill();
        });

        // Regression line
        const regression = linearRegression(xData, yData);
        ctx.strokeStyle = 'rgba(102, 126, 234, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();

        const startX = Math.min(...xData);
        const endX = Math.max(...xData);
        const startY = regression.slope * startX + regression.intercept;
        const endY = regression.slope * endX + regression.intercept;

        const plotStartX = (startX - min) / (max - min) * width * 0.3 + width * 0.6;
        const plotStartY = height - ((startY - Math.min(...yData)) / (Math.max(...yData) - Math.min(...yData))) * height * 0.3 - 50;
        const plotEndX = (endX - min) / (max - min) * width * 0.3 + width * 0.6;
        const plotEndY = height - ((endY - Math.min(...yData)) / (Math.max(...yData) - Math.min(...yData))) * height * 0.3 - 50;

        ctx.moveTo(plotStartX, plotStartY);
        ctx.lineTo(plotEndX, plotEndY);
        ctx.stroke();

        // Display statistics
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '12px Arial';
        ctx.fillText(`Mean: ${dataMean.toFixed(2)}`, 10, 20);
        ctx.fillText(`Std Dev: ${dataStd.toFixed(2)}`, 10, 40);
        ctx.fillText(`Correlation: ${correlationCoefficient(xData, yData).toFixed(3)}`, 10, 60);
        ctx.fillText(`Slope: ${regression.slope.toFixed(3)}`, 10, 80);
    }

    // Initialize statistics animation
    function initStatisticsAnimation() {
        const canvas = createStatisticsCanvas();
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationId;

        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        function animate(time) {
            resizeCanvas();
            drawStatisticsVisualization(canvas, ctx, time);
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

    // Advanced statistical functions
    function confidenceInterval(data, confidence = 0.95) {
        const n = data.length;
        const avg = mean(data);
        const std = standardDeviation(data);
        const z = confidence === 0.95 ? 1.96 : confidence === 0.99 ? 2.576 : 1.645; // Approximation
        const margin = z * std / Math.sqrt(n);

        return { lower: avg - margin, upper: avg + margin };
    }

    function anova(groups) {
        const allData = groups.flat();
        const grandMean = mean(allData);
        const totalSS = allData.reduce((sum, val) => sum + Math.pow(val - grandMean, 2), 0);

        let betweenSS = 0;
        groups.forEach(group => {
            const groupMean = mean(group);
            betweenSS += group.length * Math.pow(groupMean - grandMean, 2);
        });

        const withinSS = totalSS - betweenSS;
        const dfBetween = groups.length - 1;
        const dfWithin = allData.length - groups.length;
        const f = (betweenSS / dfBetween) / (withinSS / dfWithin);

        return { f, dfBetween, dfWithin };
    }

    function principalComponentAnalysis(data, dimensions = 2) {
        // Simplified PCA implementation
        const n = data.length;
        const meanVector = data[0].map((_, i) => mean(data.map(row => row[i])));

        // Center the data
        const centered = data.map(row => row.map((val, i) => val - meanVector[i]));

        // Covariance matrix (simplified)
        const cov = [];
        for (let i = 0; i < dimensions; i++) {
            cov[i] = [];
            for (let j = 0; j < dimensions; j++) {
                let sum = 0;
                for (let k = 0; k < n; k++) {
                    sum += centered[k][i] * centered[k][j];
                }
                cov[i][j] = sum / (n - 1);
            }
        }

        // Eigenvalue calculation (power iteration for largest eigenvalue)
        let eigenvector = [1, 1];
        for (let iter = 0; iter < 10; iter++) {
            const newVector = [cov[0][0] * eigenvector[0] + cov[0][1] * eigenvector[1],
                              cov[1][0] * eigenvector[0] + cov[1][1] * eigenvector[1]];
            const magnitude = Math.sqrt(newVector[0] * newVector[0] + newVector[1] * newVector[1]);
            eigenvector = [newVector[0] / magnitude, newVector[1] / magnitude];
        }

        return { eigenvector, cov };
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initStatisticsAnimation);
    } else {
        initStatisticsAnimation();
    }

    // Export functions
    window.StatisticsSymphony = {
        mean,
        median,
        mode,
        variance,
        standardDeviation,
        range,
        interquartileRange,
        normalPDF,
        normalCDF,
        erf,
        binomialPMF,
        poissonPMF,
        exponentialPDF,
        gammaFunction,
        betaFunction,
        factorial,
        zTest,
        tTest,
        chiSquareTest,
        correlationCoefficient,
        linearRegression,
        movingAverage,
        exponentialSmoothing,
        autocorrelation,
        confidenceInterval,
        anova,
        principalComponentAnalysis
    };

})();
