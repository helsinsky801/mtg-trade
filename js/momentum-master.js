// Momentum Master - Trading Indicator Module
console.log("Momentum Master loaded");

function calculateMomentum(prices, period = 14) {
    const momentum = [];
    for (let i = period; i < prices.length; i++) {
        momentum.push(prices[i] - prices[i - period]);
    }
    return momentum;
}

function calculateROC(prices, period = 14) {
    const roc = [];
    for (let i = period; i < prices.length; i++) {
        roc.push(((prices[i] - prices[i - period]) / prices[i - period]) * 100);
    }
    return roc;
}

function calculateWilliamsR(high, low, close, period = 14) {
    const williamsR = [];
    for (let i = period - 1; i < close.length; i++) {
        const highestHigh = Math.max(...high.slice(i - period + 1, i + 1));
        const lowestLow = Math.min(...low.slice(i - period + 1, i + 1));
        const r = ((highestHigh - close[i]) / (highestHigh - lowestLow)) * -100;
        williamsR.push(r);
    }
    return williamsR;
}

function calculateCCI(high, low, close, period = 20) {
    const typicalPrices = high.map((h, i) => (h + low[i] + close[i]) / 3);
    const sma = calculateSMA(typicalPrices, period);
    const meanDeviation = [];

    for (let i = period - 1; i < typicalPrices.length; i++) {
        const periodTP = typicalPrices.slice(i - period + 1, i + 1);
        const avg = sma[i - period + 1];
        const deviation = periodTP.reduce((sum, tp) => sum + Math.abs(tp - avg), 0) / period;
        meanDeviation.push(deviation);
    }

    return typicalPrices.slice(period - 1).map((tp, i) => (tp - sma[i]) / (0.015 * meanDeviation[i]));
}

function calculateSMA(data, period) {
    const sma = [];
    for (let i = period - 1; i < data.length; i++) {
        const sum = data.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0);
        sma.push(sum / period);
    }
    return sma;
}

// Export for potential use
window.Momentum = { calculateMomentum, calculateROC, calculateWilliamsR, calculateCCI };
