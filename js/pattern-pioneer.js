// Pattern Pioneer - Trading Indicator Module
console.log("Pattern Pioneer loaded");

function detectDoubleTop(high, tolerance = 0.02) {
    const peaks = findPeaks(high);
    const tops = [];

    for (let i = 1; i < peaks.length; i++) {
        const currentPeak = peaks[i];
        const previousPeak = peaks[i - 1];

        if (Math.abs(high[currentPeak] - high[previousPeak]) / high[previousPeak] <= tolerance) {
            tops.push({ firstTop: previousPeak, secondTop: currentPeak, level: high[currentPeak] });
        }
    }

    return tops;
}

function detectDoubleBottom(low, tolerance = 0.02) {
    const troughs = findTroughs(low);
    const bottoms = [];

    for (let i = 1; i < troughs.length; i++) {
        const currentTrough = troughs[i];
        const previousTrough = troughs[i - 1];

        if (Math.abs(low[currentTrough] - low[previousTrough]) / low[previousTrough] <= tolerance) {
            bottoms.push({ firstBottom: previousTrough, secondBottom: currentTrough, level: low[currentTrough] });
        }
    }

    return bottoms;
}

function detectHeadAndShoulders(high) {
    const peaks = findPeaks(high);
    if (peaks.length < 3) return null;

    // Simplified H&S detection
    for (let i = 2; i < peaks.length; i++) {
        const leftShoulder = high[peaks[i - 2]];
        const head = high[peaks[i - 1]];
        const rightShoulder = high[peaks[i]];

        if (head > leftShoulder && head > rightShoulder &&
            Math.abs(leftShoulder - rightShoulder) / leftShoulder < 0.05) {
            return {
                leftShoulder: peaks[i - 2],
                head: peaks[i - 1],
                rightShoulder: peaks[i],
                neckline: Math.min(leftShoulder, rightShoulder)
            };
        }
    }

    return null;
}

function findPeaks(data) {
    const peaks = [];
    for (let i = 1; i < data.length - 1; i++) {
        if (data[i] > data[i - 1] && data[i] > data[i + 1]) {
            peaks.push(i);
        }
    }
    return peaks;
}

function findTroughs(data) {
    const troughs = [];
    for (let i = 1; i < data.length - 1; i++) {
        if (data[i] < data[i - 1] && data[i] < data[i + 1]) {
            troughs.push(i);
        }
    }
    return troughs;
}

// Export for potential use
window.Pattern = { detectDoubleTop, detectDoubleBottom, detectHeadAndShoulders };
