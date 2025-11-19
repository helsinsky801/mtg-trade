// Volume Vigilante - Trading Indicator Module
console.log("Volume Vigilante loaded");

function calculateVolumeIndicators(volume, price) {
    const smaVolume = calculateSMA(volume, 20);
    const volumeRatio = volume.map((vol, i) => vol / smaVolume[i]);

    return {
        smaVolume,
        volumeRatio,
        isHighVolume: volumeRatio.map(ratio => ratio > 1.5),
        isLowVolume: volumeRatio.map(ratio => ratio < 0.5)
    };
}

function calculateSMA(data, period) {
    const sma = [];
    for (let i = period - 1; i < data.length; i++) {
        const sum = data.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0);
        sma.push(sum / period);
    }
    return sma;
}

function detectVolumeSpikes(volume, threshold = 2) {
    const avgVolume = volume.reduce((a, b) => a + b, 0) / volume.length;
    return volume.map(vol => vol > avgVolume * threshold);
}

// Export for potential use
window.Volume = { calculateVolumeIndicators, calculateSMA, detectVolumeSpikes };
