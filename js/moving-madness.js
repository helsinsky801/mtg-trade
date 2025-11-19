// Moving Madness Animation - Full Mathematical Trading Animation
// This script creates moving average line animations on cards
// Using complete statistical calculations and data smoothing

(function() {
    'use strict';

    // Generate random price data for demonstration
    function generatePriceData(points) {
        const data = [];
        let price = 100;
        for (let i = 0; i < points; i++) {
            // Random walk with some trend
            const change = (Math.random() - 0.5) * 4 + (Math.sin(i * 0.1) * 0.5);
            price += change;
            data.push(Math.max(price, 0.1)); // Prevent negative prices
        }
        return data;
    }

    // Simple Moving Average calculation
    function calculateSMA(data, period) {
        const sma = [];
        for (let i = period - 1; i < data.length; i++) {
            let sum = 0;
            for (let j = i - period + 1; j <= i; j++) {
                sum += data[j];
            }
            sma.push(sum / period);
        }
        return sma;
    }

    // Exponential Moving Average calculation
    function calculateEMA(data, period) {
        const ema = [];
        const multiplier = 2 / (period + 1);

        // First EMA is SMA
        let sum = 0;
        for (let i = 0; i < period; i++) {
            sum += data[i];
        }
        ema.push(sum / period);

        // Calculate subsequent EMAs
        for (let i = period; i < data.length; i++) {
            const currentEMA = (data[i] - ema[ema.length - 1]) * multiplier + ema[ema.length - 1];
            ema.push(currentEMA);
        }

        return ema;
    }

    // Weighted Moving Average calculation
    function calculateWMA(data, period) {
        const wma = [];
        for (let i = period - 1; i < data.length; i++) {
            let sum = 0;
            let weightSum = 0;
            for (let j = 0; j < period; j++) {
                const weight = j + 1;
                sum += data[i - j] * weight;
                weightSum += weight;
            }
            wma.push(sum / weightSum);
        }
        return wma;
    }

    // Hull Moving Average calculation (complex)
    function calculateHMA(data, period) {
        const halfPeriod = Math.floor(period / 2);
        const sqrtPeriod = Math.floor(Math.sqrt(period));

        const wma1 = calculateWMA(data, period);
        const wma2 = calculateWMA(data, halfPeriod);

        // Calculate difference
        const diff = [];
        for (let i = 0; i < wma2.length; i++) {
            diff.push(2 * wma2[i] - wma1[i]);
        }

        // Apply WMA again to the difference
        return calculateWMA(diff, sqrtPeriod);
    }

    // Create canvas for moving average animation
    function createMovingAverageCanvas(card) {
        const canvas = document.createElement('canvas');
        canvas.className = 'moving-average-canvas';
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '1';

        card.style.position = 'relative';
        card.appendChild(canvas);
        return canvas;
    }

    // Draw moving averages with mathematical precision
    function drawMovingAverages(canvas, ctx, data, time) {
        const width = canvas.width;
        const height = canvas.height;
        const padding = 20;

        ctx.clearRect(0, 0, width, height);

        // Calculate price range
        const minPrice = Math.min(...data);
        const maxPrice = Math.max(...data);
        const priceRange = maxPrice - minPrice;

        // Scale function
        const scaleX = (index) => (index / (data.length - 1)) * (width - 2 * padding) + padding;
        const scaleY = (price) => height - padding - ((price - minPrice) / priceRange) * (height - 2 * padding);

        // Draw price line
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < data.length; i++) {
            const x = scaleX(i);
            const y = scaleY(data[i]);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Calculate and draw moving averages
        const periods = [5, 10, 20];
        const colors = ['rgba(76, 175, 80, 0.8)', 'rgba(255, 193, 7, 0.8)', 'rgba(244, 67, 54, 0.8)'];

        periods.forEach((period, index) => {
            if (data.length >= period) {
                const sma = calculateSMA(data, period);
                const ema = calculateEMA(data, period);

                // Draw SMA
                ctx.strokeStyle = colors[index];
                ctx.lineWidth = 2;
                ctx.beginPath();
                for (let i = 0; i < sma.length; i++) {
                    const x = scaleX(i + period - 1);
                    const y = scaleY(sma[i]);
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();

                // Draw EMA with dashed line
                ctx.setLineDash([5, 5]);
                ctx.strokeStyle = colors[index].replace('0.8', '0.5');
                ctx.beginPath();
                for (let i = 0; i < ema.length; i++) {
                    const x = scaleX(i + period - 1);
                    const y = scaleY(ema[i]);
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();
                ctx.setLineDash([]);
            }
        });

        // Animate data points
        const animatedIndex = Math.floor((time * 0.001) % data.length);
        if (animatedIndex < data.length) {
            const x = scaleX(animatedIndex);
            const y = scaleY(data[animatedIndex]);
            ctx.fillStyle = 'rgba(233, 69, 96, 0.8)';
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Statistical analysis functions
    function calculateStandardDeviation(data) {
        const mean = data.reduce((sum, val) => sum + val, 0) / data.length;
        const squaredDiffs = data.map(val => Math.pow(val - mean, 2));
        const variance = squaredDiffs.reduce((sum, val) => sum + val, 0) / data.length;
        return Math.sqrt(variance);
    }

    function calculateVariance(data) {
        const mean = data.reduce((sum, val) => sum + val, 0) / data.length;
        const squaredDiffs = data.map(val => Math.pow(val - mean, 2));
        return squaredDiffs.reduce((sum, val) => sum + val, 0) / data.length;
    }

    function calculateCorrelation(data1, data2) {
        const mean1 = data1.reduce((sum, val) => sum + val, 0) / data1.length;
        const mean2 = data2.reduce((sum, val) => sum + val, 0) / data2.length;

        let numerator = 0;
        let sumSq1 = 0;
        let sumSq2 = 0;

        for (let i = 0; i < data1.length; i++) {
            const diff1 = data1[i] - mean1;
            const diff2 = data2[i] - mean2;
            numerator += diff1 * diff2;
            sumSq1 += diff1 * diff1;
            sumSq2 += diff2 * diff2;
        }

        return numerator / Math.sqrt(sumSq1 * sumSq2);
    }

    // Initialize moving average animations
    function initMovingAverageAnimations() {
        const cards = document.querySelectorAll('.card');
        const priceData = generatePriceData(100);

        cards.forEach((card, index) => {
            const canvas = createMovingAverageCanvas(card);
            const ctx = canvas.getContext('2d');
            let animationId;

            function resizeCanvas() {
                canvas.width = canvas.offsetWidth;
                canvas.height = canvas.offsetHeight;
            }

            function animate(time) {
                resizeCanvas();
                drawMovingAverages(canvas, ctx, priceData, time + index * 1000);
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
        });
    }

    // Advanced smoothing algorithms
    function exponentialSmoothing(data, alpha) {
        const smoothed = [data[0]];
        for (let i = 1; i < data.length; i++) {
            smoothed.push(alpha * data[i] + (1 - alpha) * smoothed[i - 1]);
        }
        return smoothed;
    }

    function doubleExponentialSmoothing(data, alpha, beta) {
        const smoothed = [data[0]];
        const trend = [data[1] - data[0]];

        for (let i = 1; i < data.length; i++) {
            const level = alpha * data[i] + (1 - alpha) * (smoothed[i - 1] + trend[i - 1]);
            const currentTrend = beta * (level - smoothed[i - 1]) + (1 - beta) * trend[i - 1];
            smoothed.push(level);
            trend.push(currentTrend);
        }

        return smoothed;
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMovingAverageAnimations);
    } else {
        initMovingAverageAnimations();
    }

    // Export functions
    window.MovingMadness = {
        generatePriceData,
        calculateSMA,
        calculateEMA,
        calculateWMA,
        calculateHMA,
        calculateStandardDeviation,
        calculateVariance,
        calculateCorrelation,
        exponentialSmoothing,
        doubleExponentialSmoothing
    };

})();
