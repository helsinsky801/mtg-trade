// Volatility Vanguard - Trading Indicator Module
console.log("Volatility Vanguard loaded");

function calculateATR(high, low, close, period = 14) {
    const tr = calculateTrueRange(high, low, close);
    return calculateWilderSmoothing(tr, period);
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

function calculateWilderSmoothing(data, period) {
    const smoothed = [data.slice(0, period).reduce((a, b) => a + b, 0) / period];

    for (let i = period; i < data.length; i++) {
        smoothed.push((smoothed[smoothed.length - 1] * (period - 1) + data[i]) / period);
    }

    return smoothed;
}

function calculateBollingerBands(close, period = 20, multiplier = 2) {
    const sma = calculateSMA(close, period);
    const stdDev = calculateStandardDeviation(close, period);

    const upperBand = sma.map((sma, i) => sma + (stdDev[i] * multiplier));
    const lowerBand = sma.map((sma, i) => sma - (stdDev[i] * multiplier));

    return { upperBand, middleBand: sma, lowerBand };
}

function calculateSMA(data, period) {
    const sma = [];
    for (let i = period - 1; i < data.length; i++) {
        const sum = data.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0);
        sma.push(sum / period);
    }
    return sma;
}

function calculateStandardDeviation(data, period) {
    const stdDev = [];
    for (let i = period - 1; i < data.length; i++) {
        const slice = data.slice(i - period + 1, i + 1);
        const mean = slice.reduce((a, b) => a + b, 0) / period;
        const variance = slice.reduce((sum, value) => sum + Math.pow(value - mean, 2), 0) / period;
        stdDev.push(Math.sqrt(variance));
    }
    return stdDev;
}

function calculateHistoricalVolatility(close, period = 20) {
    const returns = [];
    for (let i = 1; i < close.length; i++) {
        returns.push(Math.log(close[i] / close[i - 1]));
    }

    const stdDev = calculateStandardDeviation(returns, period);
    return stdDev.map(dev => dev * Math.sqrt(252)); // Annualized volatility
}

// Export for potential use
window.Volatility = { calculateATR, calculateBollingerBands, calculateHistoricalVolatility };
