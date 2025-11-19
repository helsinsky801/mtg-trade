// Trend Tracker - Trading Indicator Module
console.log("Trend Tracker loaded");

function calculateADX(high, low, close, period = 14) {
    const tr = calculateTrueRange(high, low, close);
    const plusDM = calculatePlusDM(high, low);
    const minusDM = calculateMinusDM(high, low);

    const smoothedTR = calculateWilderSmoothing(tr, period);
    const smoothedPlusDM = calculateWilderSmoothing(plusDM, period);
    const smoothedMinusDM = calculateWilderSmoothing(minusDM, period);

    const plusDI = smoothedPlusDM.map((dm, i) => (dm / smoothedTR[i]) * 100);
    const minusDI = smoothedMinusDM.map((dm, i) => (dm / smoothedTR[i]) * 100);

    const dx = plusDI.map((pdi, i) => Math.abs(pdi - minusDI[i]) / (pdi + minusDI[i]) * 100);
    const adx = calculateWilderSmoothing(dx, period);

    return { adx, plusDI, minusDI };
}

function calculateTrueRange(high, low, close) {
    const tr = [high[0] - low[0]];

    for (let i = 1; i < high.length; i++) {
        const range1 = high[i] - low[i];
        const range2 = Math.abs(high[i] - close[i - 1]);
        const range3 = Math.abs(low[i] - close[i - 1]);
        tr.push(Math.max(range1, range2, range3));
    }

    return tr;
}

function calculatePlusDM(high, low) {
    const plusDM = [0];

    for (let i = 1; i < high.length; i++) {
        const moveUp = high[i] - high[i - 1];
        const moveDown = low[i - 1] - low[i];

        if (moveUp > moveDown && moveUp > 0) {
            plusDM.push(moveUp);
        } else {
            plusDM.push(0);
        }
    }

    return plusDM;
}

function calculateMinusDM(high, low) {
    const minusDM = [0];

    for (let i = 1; i < high.length; i++) {
        const moveUp = high[i] - high[i - 1];
        const moveDown = low[i - 1] - low[i];

        if (moveDown > moveUp && moveDown > 0) {
            minusDM.push(moveDown);
        } else {
            minusDM.push(0);
        }
    }

    return minusDM;
}

function calculateWilderSmoothing(data, period) {
    const smoothed = [data.slice(0, period).reduce((a, b) => a + b, 0) / period];

    for (let i = period; i < data.length; i++) {
        smoothed.push((smoothed[smoothed.length - 1] * (period - 1) + data[i]) / period);
    }

    return smoothed;
}

function determineTrend(adx, plusDI, minusDI, threshold = 25) {
    return adx.map((adxValue, i) => {
        if (adxValue < threshold) return 'sideways';
        if (plusDI[i] > minusDI[i]) return 'uptrend';
        return 'downtrend';
    });
}

// Export for potential use
window.Trend = { calculateADX, determineTrend };
