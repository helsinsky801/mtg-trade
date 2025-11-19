// Fibonacci Fanatic - Trading Indicator Module
console.log("Fibonacci Fanatic loaded");

function calculateFibonacciLevels(high, low) {
    const range = high - low;
    const levels = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1];

    return levels.map(level => low + (range * level));
}

function generateFibonacciSequence(n) {
    const sequence = [0, 1];
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
}

function calculateFibonacciRatios(sequence) {
    const ratios = [];
    for (let i = 2; i < sequence.length; i++) {
        ratios.push(sequence[i] / sequence[i - 1]);
    }
    return ratios;
}

// Export for potential use
window.Fibonacci = { calculateFibonacciLevels, generateFibonacciSequence, calculateFibonacciRatios };
