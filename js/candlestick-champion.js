// Candlestick Champion - Trading Indicator Module
console.log("Candlestick Champion loaded");

function identifyCandlestickPatterns(open, high, low, close) {
    const patterns = [];

    for (let i = 0; i < open.length; i++) {
        const pattern = analyzeSingleCandle(open[i], high[i], low[i], close[i]);
        if (pattern) {
            patterns.push({ index: i, pattern: pattern });
        }
    }

    return patterns;
}

function analyzeSingleCandle(open, high, low, close) {
    const body = Math.abs(close - open);
    const upperShadow = high - Math.max(open, close);
    const lowerShadow = Math.min(open, close) - low;
    const totalRange = high - low;

    // Doji
    if (body / totalRange < 0.1) {
        return 'doji';
    }

    // Hammer
    if (lowerShadow > body * 2 && upperShadow < body * 0.5) {
        return close > open ? 'hammer' : 'hanging-man';
    }

    // Engulfing patterns (simplified)
    // This would need previous candle data for full implementation

    // Marubozu
    if (body / totalRange > 0.8) {
        return close > open ? 'bullish-marubozu' : 'bearish-marubozu';
    }

    return null;
}

function calculateCandleStrength(open, high, low, close) {
    return open.map((o, i) => {
        const range = high[i] - low[i];
        const body = Math.abs(close[i] - o);
        return body / range; // Body to range ratio
    });
}

// Export for potential use
window.Candlestick = { identifyCandlestickPatterns, analyzeSingleCandle, calculateCandleStrength };
