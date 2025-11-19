// Stochastic Silly Animation - Full Mathematical Trading Animation
// This script creates Stochastic oscillator histogram animations
// Using complete %K and %D calculations and signal generation

(function() {
    'use strict';

    // Generate price data with cycles and trends
    function generatePriceData(points) {
        const data = [];
        let price = 100;

        for (let i = 0; i < points; i++) {
            // Create cyclical patterns
            const cycle1 = Math.sin(i * 0.05) * 10;
            const cycle2 = Math.sin(i * 0.02) * 5;
            const trend = i * 0.1;

            // Add noise
            const noise = (Math.random() - 0.5) * 3;

            price = 100 + cycle1 + cycle2 + trend + noise;
            data.push(Math.max(price, 0.1));
        }
        return data;
    }

    // Calculate highest high and lowest low over a period
    function calculateHighLow(data, period) {
        const highs = [];
        const lows = [];

        for (let i = period - 1; i < data.length; i++) {
            const slice = data.slice(i - period + 1, i + 1);
            highs.push(Math.max(...slice));
            lows.push(Math.min(...slice));
        }

        return { highs, lows };
    }

    // Calculate %K (Fast Stochastic)
    function calculatePercentK(data, period = 14) {
        const { highs, lows } = calculateHighLow(data, period);
        const percentK = [];

        for (let i = 0; i < highs.length; i++) {
            const currentClose = data[i + period - 1];
            const k = ((currentClose - lows[i]) / (highs[i] - lows[i])) * 100;
            percentK.push(k);
        }

        return percentK;
    }

    // Calculate %D (Slow Stochastic) - SMA of %K
    function calculatePercentD(percentK, period = 3) {
        const percentD = [];
        for (let i = period - 1; i < percentK.length; i++) {
            let sum = 0;
            for (let j = i - period + 1; j <= i; j++) {
                sum += percentK[j];
            }
            percentD.push(sum / period);
        }
        return percentD;
    }

    // Calculate Full Stochastic Oscillator
    function calculateStochastic(data, kPeriod = 14, dPeriod = 3) {
        const percentK = calculatePercentK(data, kPeriod);
        const percentD = calculatePercentD(percentK, dPeriod);

        return { percentK, percentD };
    }

    // Calculate Stochastic Momentum
    function calculateStochasticMomentum(percentK, percentD) {
        const momentum = [];
        const minLength = Math.min(percentK.length, percentD.length);

        for (let i = 0; i < minLength; i++) {
            momentum.push(percentK[i] - percentD[i]);
        }

        return momentum;
    }

    // Create canvas for Stochastic animation
    function createStochasticCanvas(container) {
        const canvas = document.createElement('canvas');
        canvas.className = 'stochastic-canvas';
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

    // Draw Stochastic histogram with mathematical precision
    function drawStochasticHistogram(canvas, ctx, stochastic, time) {
        const width = canvas.width;
        const height = canvas.height;
        const padding = 20;

        ctx.clearRect(0, 0, width, height);

        // Stochastic levels
        const overbought = 80;
        const oversold = 20;

        // Draw background zones
        ctx.fillStyle = 'rgba(76, 175, 80, 0.1)';
        ctx.fillRect(padding, padding, width - 2 * padding, (height - 2 * padding) * (1 - overbought / 100));

        ctx.fillStyle = 'rgba(244, 67, 54, 0.1)';
        ctx.fillRect(padding, height - padding - (height - 2 * padding) * (oversold / 100), width - 2 * padding, (height - 2 * padding) * (oversold / 100));

        // Draw level lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 2]);

        [20, 50, 80].forEach(level => {
            const y = height - padding - (height - 2 * padding) * (level / 100);
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - padding, y);
            ctx.stroke();
        });

        ctx.setLineDash([]);

        // Scale functions
        const scaleX = (index) => (index / (stochastic.percentK.length - 1)) * (width - 2 * padding) + padding;
        const scaleY = (value) => height - padding - (value / 100) * (height - 2 * padding);

        // Draw %K line
        ctx.strokeStyle = 'rgba(102, 126, 234, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < stochastic.percentK.length; i++) {
            const x = scaleX(i);
            const y = scaleY(stochastic.percentK[i]);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Draw %D line
        ctx.strokeStyle = 'rgba(255, 193, 7, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < stochastic.percentD.length; i++) {
            const x = scaleX(i + 3); // %D is offset by smoothing period
            const y = scaleY(stochastic.percentD[i]);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Draw histogram bars for momentum
        const momentum = calculateStochasticMomentum(stochastic.percentK, stochastic.percentD);
        const barWidth = (width - 2 * padding) / momentum.length * 0.8;

        momentum.forEach((mom, index) => {
            const x = scaleX(index + 3) - barWidth / 2;
            const y = scaleY(50); // Center line
            const barHeight = Math.abs(mom) * (height - 2 * padding) / 100 * 0.5;

            ctx.fillStyle = mom > 0 ? 'rgba(76, 175, 80, 0.6)' : 'rgba(244, 67, 54, 0.6)';
            if (mom > 0) {
                ctx.fillRect(x, y - barHeight, barWidth, barHeight);
            } else {
                ctx.fillRect(x, y, barWidth, barHeight);
            }
        });

        // Draw signal dots
        stochastic.percentK.forEach((k, index) => {
            if (k >= overbought || k <= oversold) {
                const x = scaleX(index);
                const y = scaleY(k);
                ctx.fillStyle = k >= overbought ? 'rgba(244, 67, 54, 0.8)' : 'rgba(76, 175, 80, 0.8)';
                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        // Animate current position
        const animatedIndex = Math.floor((time * 0.001) % stochastic.percentK.length);
        if (animatedIndex < stochastic.percentK.length) {
            const x = scaleX(animatedIndex);
            const y = scaleY(stochastic.percentK[animatedIndex]);
            ctx.fillStyle = 'rgba(233, 69, 96, 0.8)';
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Advanced Stochastic calculations
    function detectStochasticDivergence(priceData, stochastic) {
        const divergences = [];

        for (let i = 20; i < Math.min(priceData.length, stochastic.percentK.length); i++) {
            const priceSlice = priceData.slice(i - 20, i);
            const kSlice = stochastic.percentK.slice(i - 20, i);

            const priceTrend = priceSlice[priceSlice.length - 1] - priceSlice[0];
            const kTrend = kSlice[kSlice.length - 1] - kSlice[0];

            if (priceTrend < 0 && kTrend > 0) {
                divergences.push({ index: i, type: 'bullish' });
            } else if (priceTrend > 0 && kTrend < 0) {
                divergences.push({ index: i, type: 'bearish' });
            }
        }

        return divergences;
    }

    function calculateStochasticStrength(stochastic) {
        const { percentK, percentD } = stochastic;
        const minLength = Math.min(percentK.length, percentD.length);

        let strength = 0;
        for (let i = 0; i < minLength; i++) {
            const diff = Math.abs(percentK[i] - percentD[i]);
            strength += diff;
        }

        return strength / minLength;
    }

    // Generate trading signals
    function generateStochasticSignals(stochastic) {
        const signals = [];
        const { percentK, percentD } = stochastic;

        for (let i = 0; i < percentD.length; i++) {
            const k = percentK[i + 3]; // Align with %D
            const d = percentD[i];

            let signal = 'hold';
            if (k > d && k < 20) {
                signal = 'buy'; // %K crosses above %D in oversold
            } else if (k < d && k > 80) {
                signal = 'sell'; // %K crosses below %D in overbought
            }

            signals.push({
                index: i,
                signal,
                k,
                d
            });
        }

        return signals;
    }

    // Initialize Stochastic animations
    function initStochasticAnimations() {
        const footer = document.querySelector('footer');
        if (!footer) return;

        const priceData = generatePriceData(150);
        const stochastic = calculateStochastic(priceData, 14, 3);

        const canvas = createStochasticCanvas(footer);
        const ctx = canvas.getContext('2d');
        let animationId;

        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        function animate(time) {
            resizeCanvas();
            drawStochasticHistogram(canvas, ctx, stochastic, time);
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

    // Statistical analysis for Stochastic
    function calculateStochasticVolatility(stochastic) {
        const { percentK } = stochastic;
        const mean = percentK.reduce((sum, val) => sum + val, 0) / percentK.length;
        const squaredDiffs = percentK.map(val => Math.pow(val - mean, 2));
        const variance = squaredDiffs.reduce((sum, val) => sum + val, 0) / percentK.length;
        return Math.sqrt(variance);
    }

    function calculateStochasticCycles(stochastic, minPeriod = 5, maxPeriod = 50) {
        const { percentK } = stochastic;
        const cycles = [];

        for (let period = minPeriod; period <= maxPeriod; period++) {
            let correlation = 0;
            let count = 0;

            for (let i = period; i < percentK.length; i++) {
                const current = percentK[i];
                const past = percentK[i - period];
                correlation += current * past;
                count++;
            }

            correlation /= count;
            cycles.push({ period, correlation });
        }

        return cycles.sort((a, b) => b.correlation - a.correlation);
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initStochasticAnimations);
    } else {
        initStochasticAnimations();
    }

    // Export functions
    window.StochasticSilly = {
        generatePriceData,
        calculateStochastic,
        calculateStochasticMomentum,
        detectStochasticDivergence,
        calculateStochasticStrength,
        generateStochasticSignals,
        calculateStochasticVolatility,
        calculateStochasticCycles
    };

})();
