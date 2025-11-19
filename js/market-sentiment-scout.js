// Market Sentiment Scout - Trading Indicator Module
console.log("Market Sentiment Scout loaded");

function calculatePutCallRatio(putVolume, callVolume) {
    return putVolume.map((put, i) => put / callVolume[i]);
}

function calculateVIXIndex(high, low, close, period = 20) {
    // Simplified VIX calculation
    const returns = [];
    for (let i = 1; i < close.length; i++) {
        returns.push(Math.log(close[i] / close[i - 1]));
    }

    const realizedVol = calculateStandardDeviation(returns, period);
    return realizedVol.map(vol => vol * Math.sqrt(252) * 100); // VIX-like index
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

function calculateFearGreedIndex(close, volume, high, low) {
    // Simplified Fear & Greed Index calculation
    const volatility = calculateHistoricalVolatility(close);
    const volumeRatio = calculateVolumeRatio(volume);
    const momentum = calculateMomentum(close);

    return volatility.map((vol, i) => {
        const normalizedVol = Math.min(vol / 0.5, 1); // Normalize volatility
        const normalizedVolume = volumeRatio[i];
        const normalizedMomentum = Math.max(0, Math.min(momentum[i] / 10, 1)); // Normalize momentum

        // Fear & Greed score (0-100)
        return (normalizedMomentum * 25) + ((1 - normalizedVol) * 25) + (normalizedVolume * 25) + 25;
    });
}

function calculateHistoricalVolatility(close, period = 20) {
    const returns = [];
    for (let i = 1; i < close.length; i++) {
        returns.push(Math.log(close[i] / close[i - 1]));
    }

    const stdDev = calculateStandardDeviation(returns, period);
    return stdDev.map(dev => dev * Math.sqrt(252));
}

function calculateVolumeRatio(volume) {
    const avgVolume = volume.reduce((a, b) => a + b, 0) / volume.length;
    return volume.map(vol => Math.min(vol / avgVolume, 2)); // Cap at 2x average
}

function calculateMomentum(prices, period = 10) {
    const momentum = [];
    for (let i = period; i < prices.length; i++) {
        momentum.push((prices[i] - prices[i - period]) / prices[i - period] * 100);
    }
    return momentum;
}

function interpretSentiment(fearGreedScore) {
    if (fearGreedScore >= 75) return 'Extreme Greed';
    if (fearGreedScore >= 55) return 'Greed';
    if (fearGreedScore >= 45) return 'Neutral';
    if (fearGreedScore >= 25) return 'Fear';
    return 'Extreme Fear';
}

// Export for potential use
window.Sentiment = { calculatePutCallRatio, calculateVIXIndex, calculateFearGreedIndex, interpretSentiment };
