// Ichimoku Insider - Trading Indicator Module
console.log("Ichimoku Insider loaded");

function calculateIchimoku(high, low, close) {
    const tenkanSen = calculateTenkanSen(high, low);
    const kijunSen = calculateKijunSen(high, low);
    const senkouSpanA = calculateSenkouSpanA(tenkanSen, kijunSen);
    const senkouSpanB = calculateSenkouSpanB(high, low);
    const chikouSpan = close.slice(26); // Shifted back 26 periods

    return {
        tenkanSen,
        kijunSen,
        senkouSpanA,
        senkouSpanB,
        chikouSpan
    };
}

function calculateTenkanSen(high, low) {
    return calculateMidpoint(high, low, 9);
}

function calculateKijunSen(high, low) {
    return calculateMidpoint(high, low, 26);
}

function calculateSenkouSpanA(tenkanSen, kijunSen) {
    return tenkanSen.map((tenkan, i) => (tenkan + kijunSen[i]) / 2).slice(26);
}

function calculateSenkouSpanB(high, low) {
    return calculateMidpoint(high, low, 52).slice(26);
}

function calculateMidpoint(high, low, period) {
    const midpoint = [];
    for (let i = period - 1; i < high.length; i++) {
        const periodHigh = Math.max(...high.slice(i - period + 1, i + 1));
        const periodLow = Math.min(...low.slice(i - period + 1, i + 1));
        midpoint.push((periodHigh + periodLow) / 2);
    }
    return midpoint;
}

// Export for potential use
window.Ichimoku = { calculateIchimoku };
