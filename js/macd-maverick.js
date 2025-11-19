// MACD Maverick - Trading Indicator Module
console.log("MACD Maverick loaded");

function calculateMACD(prices, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
    // Simple MACD calculation
    const fastEMA = calculateEMA(prices, fastPeriod);
    const slowEMA = calculateEMA(prices, slowPeriod);
    const macdLine = fastEMA.map((fast, i) => fast - slowEMA[i]);
    const signalLine = calculateEMA(macdLine, signalPeriod);
    const histogram = macdLine.map((macd, i) => macd - signalLine[i]);

    return { macdLine, signalLine, histogram };
}

function calculateEMA(prices, period) {
    const multiplier = 2 / (period + 1);
    let ema = [prices[0]];

    for (let i = 1; i < prices.length; i++) {
        ema.push((prices[i] * multiplier) + (ema[i - 1] * (1 - multiplier)));
    }

    return ema;
}

// Export for potential use
window.MACD = { calculateMACD, calculateEMA };
