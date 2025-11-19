// Bollinger Bandit Animation - Full Mathematical Trading Animation
// This script creates Bollinger Bands expanding/contracting animations
// Using complete statistical calculations and volatility measures

(function() {
    'use strict';

    // Generate price data with varying volatility
    function generatePriceData(points) {
        const data = [];
        let price = 100;
        let volatility = 1;

        for (let i = 0; i < points; i++) {
            // Vary volatility over time
            volatility = 1 + Math.sin(i * 0.02) * 0.8 + Math.cos(i * 0.05) * 0.3;

            // Add trend component
            const trend = Math.sin(i * 0.01) * 0.5;

            // Random walk with variable volatility
            const change = (Math.random() - 0.5) * 4 * volatility + trend;
            price += change;
            data.push(Math.max(price, 0.1));
        }
        return data;
    }

    // Calculate Simple Moving Average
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

    // Calculate Standard Deviation
    function calculateStandardDeviation(data, period) {
        const stdDevs = [];
        for (let i = period - 1; i < data.length; i++) {
            const slice = data.slice(i - period + 1, i + 1);
            const mean = slice.reduce((sum, val) => sum + val, 0) / period;

            const squaredDiffs = slice.map(val => Math.pow(val - mean, 2));
            const variance = squaredDiffs.reduce((sum, val) => sum + val, 0) / period;
            const stdDev = Math.sqrt(variance);

            stdDevs.push(stdDev);
        }
        return stdDevs;
    }

    // Calculate Bollinger Bands
    function calculateBollingerBands(data, period = 20, multiplier = 2) {
        const sma = calculateSMA(data, period);
        const stdDevs = calculateStandardDeviation(data, period);

        const upperBand = [];
        const lowerBand = [];

        for (let i = 0; i < sma.length; i++) {
            upperBand.push(sma[i] + multiplier * stdDevs[i]);
            lowerBand.push(sma[i] - multiplier * stdDevs[i]);
        }

        return { sma, upperBand, lowerBand, stdDevs };
    }

    // Calculate Band Width (volatility measure)
    function calculateBandWidth(upperBand, lowerBand, sma) {
        const bandwidth = [];
        for (let i = 0; i < sma.length; i++) {
            bandwidth.push((upperBand[i] - lowerBand[i]) / sma[i]);
        }
        return bandwidth;
    }

    // Calculate %B (position within bands)
    function calculatePercentB(data, upperBand, lowerBand, sma) {
        const percentB = [];
        for (let i = 0; i < sma.length; i++) {
            const price = data[i + 19]; // Adjust for SMA offset
            const b = (price - lowerBand[i]) / (upperBand[i] - lowerBand[i]);
            percentB.push(Math.max(0, Math.min(1, b))); // Clamp between 0 and 1
        }
        return percentB;
    }

    // Create canvas for Bollinger Bands animation
    function createBollingerCanvas(container) {
        const canvas = document.createElement('canvas');
        canvas.className = 'bollinger-canvas';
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

    // Draw Bollinger Bands with mathematical precision
    function drawBollingerBands(canvas, ctx, data, bands, time) {
        const width = canvas.width;
        const height = canvas.height;
        const padding = 20;

        ctx.clearRect(0, 0, width, height);

        // Calculate price range for scaling
        const allPrices = [...data, ...bands.upperBand, ...bands.lowerBand];
        const minPrice = Math.min(...allPrices);
        const maxPrice = Math.max(...allPrices);
        const priceRange = maxPrice - minPrice;

        // Scale functions
        const scaleX = (index) => (index / (data.length - 1)) * (width - 2 * padding) + padding;
        const scaleY = (price) => height - padding - ((price - minPrice) / priceRange) * (height - 2 * padding);

        // Draw bands fill
        ctx.fillStyle = 'rgba(102, 126, 234, 0.1)';
        ctx.beginPath();
        for (let i = 0; i < bands.upperBand.length; i++) {
            const x = scaleX(i + 19); // Adjust for SMA offset
            const yUpper = scaleY(bands.upperBand[i]);
            const yLower = scaleY(bands.lowerBand[i]);

            if (i === 0) {
                ctx.moveTo(x, yUpper);
            } else {
                ctx.lineTo(x, yUpper);
            }
        }
        for (let i = bands.lowerBand.length - 1; i >= 0; i--) {
            const x = scaleX(i + 19);
            const yLower = scaleY(bands.lowerBand[i]);
            ctx.lineTo(x, yLower);
        }
        ctx.closePath();
        ctx.fill();

        // Draw upper band
        ctx.strokeStyle = 'rgba(244, 67, 54, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < bands.upperBand.length; i++) {
            const x = scaleX(i + 19);
            const y = scaleY(bands.upperBand[i]);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Draw lower band
        ctx.strokeStyle = 'rgba(76, 175, 80, 0.8)';
        ctx.beginPath();
        for (let i = 0; i < bands.lowerBand.length; i++) {
            const x = scaleX(i + 19);
            const y = scaleY(bands.lowerBand[i]);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Draw middle band (SMA)
        ctx.strokeStyle = 'rgba(255, 193, 7, 0.8)';
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        for (let i = 0; i < bands.sma.length; i++) {
            const x = scaleX(i + 19);
            const y = scaleY(bands.sma[i]);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw price line
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < data.length; i++) {
            const x = scaleX(i);
            const y = scaleY(data[i]);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Animate squeeze and expansion
        const animatedIndex = Math.floor((time * 0.001) % bands.sma.length);
        if (animatedIndex < bands.sma.length) {
            const x = scaleX(animatedIndex + 19);
            const yUpper = scaleY(bands.upperBand[animatedIndex]);
            const yLower = scaleY(bands.lowerBand[animatedIndex]);
            const yMiddle = scaleY(bands.sma[animatedIndex]);

            // Draw animated band width indicator
            ctx.strokeStyle = 'rgba(233, 69, 96, 0.8)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x, yUpper);
            ctx.lineTo(x, yLower);
            ctx.stroke();

            // Draw center dot
            ctx.fillStyle = 'rgba(233, 69, 96, 0.8)';
            ctx.beginPath();
            ctx.arc(x, yMiddle, 4, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Advanced Bollinger Band calculations
    function calculateBandPosition(price, upperBand, lowerBand) {
        return (price - lowerBand) / (upperBand - lowerBand);
    }

    function detectBandSqueeze(bandwidth, threshold = 0.1) {
        const squeezes = [];
        for (let i = 0; i < bandwidth.length; i++) {
            if (bandwidth[i] < threshold) {
                squeezes.push(i);
            }
        }
        return squeezes;
    }

    function calculateBandVolatility(stdDevs) {
        const mean = stdDevs.reduce((sum, val) => sum + val, 0) / stdDevs.length;
        const variance = stdDevs.map(val => Math.pow(val - mean, 2)).reduce((sum, val) => sum + val, 0) / stdDevs.length;
        return Math.sqrt(variance);
    }

    // Bollinger Band strategy signals
    function generateBandSignals(priceData, bands) {
        const signals = [];
        const { upperBand, lowerBand, sma } = bands;

        for (let i = 0; i < sma.length; i++) {
            const price = priceData[i + 19];
            const position = calculateBandPosition(price, upperBand[i], lowerBand[i]);

            let signal = 'hold';
            if (position > 0.8) {
                signal = 'sell'; // Near upper band
            } else if (position < 0.2) {
                signal = 'buy'; // Near lower band
            }

            signals.push({
                index: i,
                signal,
                position,
                price
            });
        }

        return signals;
    }

    // Initialize Bollinger Band animations
    function initBollingerAnimations() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        const priceData = generatePriceData(200);
        const bands = calculateBollingerBands(priceData, 20, 2);

        const canvas = createBollingerCanvas(hero);
        const ctx = canvas.getContext('2d');
        let animationId;

        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        function animate(time) {
            resizeCanvas();
            drawBollingerBands(canvas, ctx, priceData, bands, time);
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

    // Statistical analysis functions
    function calculateSkewness(data) {
        const mean = data.reduce((sum, val) => sum + val, 0) / data.length;
        const variance = data.map(val => Math.pow(val - mean, 2)).reduce((sum, val) => sum + val, 0) / data.length;
        const stdDev = Math.sqrt(variance);

        const cubedDiffs = data.map(val => Math.pow((val - mean) / stdDev, 3));
        return cubedDiffs.reduce((sum, val) => sum + val, 0) / data.length;
    }

    function calculateKurtosis(data) {
        const mean = data.reduce((sum, val) => sum + val, 0) / data.length;
        const variance = data.map(val => Math.pow(val - mean, 2)).reduce((sum, val) => sum + val, 0) / data.length;
        const stdDev = Math.sqrt(variance);

        const fourthDiffs = data.map(val => Math.pow((val - mean) / stdDev, 4));
        return fourthDiffs.reduce((sum, val) => sum + val, 0) / data.length - 3;
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBollingerAnimations);
    } else {
        initBollingerAnimations();
    }

    // Export functions
    window.BollingerBandit = {
        generatePriceData,
        calculateBollingerBands,
        calculateBandWidth,
        calculatePercentB,
        calculateBandPosition,
        detectBandSqueeze,
        calculateBandVolatility,
        generateBandSignals,
        calculateSkewness,
        calculateKurtosis
    };

})();
