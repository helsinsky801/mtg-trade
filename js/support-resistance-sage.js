// Support Resistance Sage - Trading Indicator Module
console.log("Support Resistance Sage loaded");

function findSupportLevels(low, lookback = 20, tolerance = 0.01) {
    const supports = [];

    for (let i = lookback; i < low.length; i++) {
        const currentLow = low[i];
        const window = low.slice(i - lookback, i);
        const minInWindow = Math.min(...window);

        if (Math.abs(currentLow - minInWindow) / minInWindow <= tolerance) {
            supports.push({ index: i, level: currentLow, strength: calculateLevelStrength(low, currentLow, i, lookback) });
        }
    }

    return supports;
}

function findResistanceLevels(high, lookback = 20, tolerance = 0.01) {
    const resistances = [];

    for (let i = lookback; i < high.length; i++) {
        const currentHigh = high[i];
        const window = high.slice(i - lookback, i);
        const maxInWindow = Math.max(...window);

        if (Math.abs(currentHigh - maxInWindow) / maxInWindow <= tolerance) {
            resistances.push({ index: i, level: currentHigh, strength: calculateLevelStrength(high, currentHigh, i, lookback) });
        }
    }

    return resistances;
}

function calculateLevelStrength(data, level, currentIndex, lookback) {
    let touches = 0;
    const tolerance = level * 0.005; // 0.5% tolerance

    for (let i = Math.max(0, currentIndex - lookback); i <= currentIndex; i++) {
        if (Math.abs(data[i] - level) <= tolerance) {
            touches++;
        }
    }

    return touches;
}

function findPivotPoints(high, low, close) {
    const pivots = [];

    for (let i = 2; i < high.length - 2; i++) {
        // Pivot High
        if (high[i] > high[i - 1] && high[i] > high[i - 2] && high[i] > high[i + 1] && high[i] > high[i + 2]) {
            pivots.push({ type: 'pivot-high', index: i, level: high[i] });
        }

        // Pivot Low
        if (low[i] < low[i - 1] && low[i] < low[i - 2] && low[i] < low[i + 1] && low[i] < low[i + 2]) {
            pivots.push({ type: 'pivot-low', index: i, level: low[i] });
        }
    }

    return pivots;
}

// Export for potential use
window.SupportResistance = { findSupportLevels, findResistanceLevels, findPivotPoints };
