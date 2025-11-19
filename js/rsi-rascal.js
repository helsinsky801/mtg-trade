// RSI Rascal Animation - Full Mathematical Trading Animation
// This script creates RSI oscillator wave animations
// Using complete Relative Strength Index calculations and wave functions

(function() {
    'use strict';

    // Generate price data with trends and volatility
    function generatePriceData(points) {
        const data = [];
        let price = 100;
        let trend = 0.1; // Slight upward trend

        for (let i = 0; i < points; i++) {
            // Add trend component
            trend += (Math.random() - 0.5) * 0.01;

            // Add volatility based on sine wave
            const volatility = 1 + Math.sin(i * 0.05) * 0.5;

            // Random walk with trend and volatility
            const change = (Math.random() - 0.5) * 4 * volatility + trend;
            price += change;
            data.push(Math.max(price, 0.1));
        }
        return data;
    }

    // Calculate price changes (gains and losses)
    function calculatePriceChanges(data) {
        const changes = [];
        for (let i = 1; i < data.length; i++) {
            changes.push(data[i] - data[i - 1]);
        }
        return changes;
    }

    // Calculate gains and losses separately
    function calculateGainsAndLosses(changes) {
        const gains = changes.map(change => change > 0 ? change : 0);
        const losses = changes.map(change => change < 0 ? Math.abs(change) : 0);
        return { gains, losses };
    }

    // Calculate average gain/loss using Wilder's smoothing
    function calculateWilderAverage(values, period) {
        const averages = [];
        let sum = 0;

        // First average is simple average
        for (let i = 0; i < period; i++) {
            sum += values[i];
        }
        averages.push(sum / period);

        // Subsequent averages use Wilder's smoothing
        for (let i = period; i < values.length; i++) {
            const currentAverage = (averages[averages.length - 1] * (period - 1) + values[i]) / period;
            averages.push(currentAverage);
        }

        return averages;
    }

    // Calculate RSI (Relative Strength Index)
    function calculateRSI(data, period = 14) {
        const changes = calculatePriceChanges(data);
        const { gains, losses } = calculateGainsAndLosses(changes);

        const avgGains = calculateWilderAverage(gains, period);
        const avgLosses = calculateWilderAverage(losses, period);

        const rsi = [];
        for (let i = 0; i < avgGains.length; i++) {
            const rs = avgGains[i] / avgLosses[i];
            const currentRSI = 100 - (100 / (1 + rs));
            rsi.push(currentRSI);
        }

        return rsi;
    }

    // Calculate Stochastic RSI
    function calculateStochasticRSI(rsi, period = 14) {
        const stochRSI = [];

        for (let i = period - 1; i < rsi.length; i++) {
            const rsiSlice = rsi.slice(i - period + 1, i + 1);
            const highest = Math.max(...rsiSlice);
            const lowest = Math.min(...rsiSlice);
            const currentRSI = rsi[i];

            const stoch = (currentRSI - lowest) / (highest - lowest) * 100;
            stochRSI.push(stoch);
        }

        return stochRSI;
    }

    // Create canvas for RSI animation
    function createRSICanvas(container) {
        const canvas = document.createElement('canvas');
        canvas.className = 'rsi-canvas';
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '1';

        container.style.position = 'relative';
        container.appendChild(canvas);
        return canvas;
    }

    // Draw RSI wave with mathematical precision
    function drawRSIWave(canvas, ctx, rsiData, time) {
        const width = canvas.width;
        const height = canvas.height;
        const padding = 20;

        ctx.clearRect(0, 0, width, height);

        // RSI levels
        const overbought = 70;
        const oversold = 30;

        // Draw background zones
        ctx.fillStyle = 'rgba(76, 175, 80, 0.1)';
        ctx.fillRect(padding, padding, width - 2 * padding, (height - 2 * padding) * (1 - overbought / 100));

        ctx.fillStyle = 'rgba(244, 67, 54, 0.1)';
        ctx.fillRect(padding, height - padding - (height - 2 * padding) * (oversold / 100), width - 2 * padding, (height - 2 * padding) * (oversold / 100));

        // Draw level lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 2]);

        [30, 50, 70].forEach(level => {
            const y = height - padding - (height - 2 * padding) * (level / 100);
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - padding, y);
            ctx.stroke();
        });

        ctx.setLineDash([]);

        // Scale functions
        const scaleX = (index) => (index / (rsiData.length - 1)) * (width - 2 * padding) + padding;
        const scaleY = (rsi) => height - padding - (rsi / 100) * (height - 2 * padding);

        // Draw RSI line
        ctx.strokeStyle = 'rgba(255, 193, 7, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < rsiData.length; i++) {
            const x = scaleX(i);
            const y = scaleY(rsiData[i]);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Draw signal dots for overbought/oversold
        rsiData.forEach((rsi, index) => {
            if (rsi >= overbought || rsi <= oversold) {
                const x = scaleX(index);
                const y = scaleY(rsi);
                ctx.fillStyle = rsi >= overbought ? 'rgba(244, 67, 54, 0.8)' : 'rgba(76, 175, 80, 0.8)';
                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        // Animate current position
        const animatedIndex = Math.floor((time * 0.001) % rsiData.length);
        if (animatedIndex < rsiData.length) {
            const x = scaleX(animatedIndex);
            const y = scaleY(rsiData[animatedIndex]);
            ctx.fillStyle = 'rgba(233, 69, 96, 0.8)';
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Advanced RSI calculations
    function calculateRSIDivergence(priceData, rsiData) {
        // Simplified divergence detection
        const divergences = [];

        for (let i = 20; i < Math.min(priceData.length, rsiData.length); i++) {
            const priceSlice = priceData.slice(i - 20, i);
            const rsiSlice = rsiData.slice(i - 20, i);

            const priceTrend = priceSlice[priceSlice.length - 1] - priceSlice[0];
            const rsiTrend = rsiSlice[rsiSlice.length - 1] - rsiSlice[0];

            // Bullish divergence: price down, RSI up
            if (priceTrend < 0 && rsiTrend > 0) {
                divergences.push({ index: i, type: 'bullish' });
            }
            // Bearish divergence: price up, RSI down
            else if (priceTrend > 0 && rsiTrend < 0) {
                divergences.push({ index: i, type: 'bearish' });
            }
        }

        return divergences;
    }

    // Calculate RSI momentum
    function calculateRSIMomentum(rsiData, period = 5) {
        const momentum = [];
        for (let i = period; i < rsiData.length; i++) {
            const current = rsiData[i];
            const past = rsiData[i - period];
            momentum.push(current - past);
        }
        return momentum;
    }

    // Wave function for RSI animation
    function rsiWaveFunction(x, time, rsi) {
        const baseFrequency = 0.01;
        const amplitude = rsi / 100;
        return Math.sin(x * baseFrequency + time * 0.001) * amplitude;
    }

    // Initialize RSI animations
    function initRSIAnimations() {
        const sections = document.querySelectorAll('.section');
        const priceData = generatePriceData(150);
        const rsiData = calculateRSI(priceData, 14);

        sections.forEach((section, index) => {
            const canvas = createRSICanvas(section);
            const ctx = canvas.getContext('2d');
            let animationId;

            function resizeCanvas() {
                canvas.width = canvas.offsetWidth;
                canvas.height = canvas.offsetHeight;
            }

            function animate(time) {
                resizeCanvas();
                drawRSIWave(canvas, ctx, rsiData, time + index * 2000);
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

    // Statistical functions for RSI analysis
    function calculateRSIVolatility(rsiData) {
        const mean = rsiData.reduce((sum, val) => sum + val, 0) / rsiData.length;
        const squaredDiffs = rsiData.map(val => Math.pow(val - mean, 2));
        const variance = squaredDiffs.reduce((sum, val) => sum + val, 0) / rsiData.length;
        return Math.sqrt(variance);
    }

    function calculateRSISkewness(rsiData) {
        const mean = rsiData.reduce((sum, val) => sum + val, 0) / rsiData.length;
        const variance = calculateRSIVolatility(rsiData) ** 2;

        const cubedDiffs = rsiData.map(val => Math.pow(val - mean, 3));
        const skewness = cubedDiffs.reduce((sum, val) => sum + val, 0) / rsiData.length / Math.pow(variance, 1.5);

        return skewness;
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initRSIAnimations);
    } else {
        initRSIAnimations();
    }

    // Export functions
    window.RSIRascal = {
        generatePriceData,
        calculateRSI,
        calculateStochasticRSI,
        calculateRSIDivergence,
        calculateRSIMomentum,
        calculateRSIVolatility,
        calculateRSISkewness,
        rsiWaveFunction
    };

})();
