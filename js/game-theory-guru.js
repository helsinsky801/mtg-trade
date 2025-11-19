// Game Theory Guru - Advanced Game Theory Applications for Trading Strategy

class GameTheoryAnalyzer {
    constructor() {
        this.maxIterations = 1000;
        this.convergenceThreshold = 1e-6;
    }

    // Prisoner's Dilemma payoff matrix
    prisonersDilemma() {
        return {
            cooperate: { cooperate: [3, 3], defect: [0, 5] },
            defect: { cooperate: [5, 0], defect: [1, 1] }
        };
    }

    // Nash equilibrium finder for 2x2 games
    findNashEquilibrium(payoffMatrix) {
        const equilibria = [];

        // Check pure strategy equilibria
        const strategies1 = Object.keys(payoffMatrix);
        const strategies2 = Object.keys(payoffMatrix[strategies1[0]]);

        for (let s1 of strategies1) {
            for (let s2 of strategies2) {
                const payoff1 = payoffMatrix[s1][s2][0];
                const payoff2 = payoffMatrix[s1][s2][1];

                // Check if s1 is best response to s2
                let s1Best = true;
                for (let s1Alt of strategies1) {
                    if (payoffMatrix[s1Alt][s2][0] > payoff1) {
                        s1Best = false;
                        break;
                    }
                }

                // Check if s2 is best response to s1
                let s2Best = true;
                for (let s2Alt of strategies2) {
                    if (payoffMatrix[s1][s2Alt][1] > payoff2) {
                        s2Best = false;
                        break;
                    }
                }

                if (s1Best && s2Best) {
                    equilibria.push({
                        type: 'pure',
                        strategy1: s1,
                        strategy2: s2,
                        payoff1: payoff1,
                        payoff2: payoff2
                    });
                }
            }
        }

        // Check for mixed strategy equilibrium
        const mixedEquilibrium = this.findMixedEquilibrium(payoffMatrix);
        if (mixedEquilibrium) {
            equilibria.push(mixedEquilibrium);
        }

        return equilibria;
    }

    // Find mixed strategy equilibrium for 2x2 games
    findMixedEquilibrium(payoffMatrix) {
        const strategies1 = Object.keys(payoffMatrix);
        const strategies2 = Object.keys(payoffMatrix[strategies1[0]]);

        if (strategies1.length !== 2 || strategies2.length !== 2) {
            return null; // Only for 2x2 games
        }

        const [s1a, s1b] = strategies1;
        const [s2a, s2b] = strategies2;

        // Payoffs for player 1
        const p1_payoffs = [
            [payoffMatrix[s1a][s2a][0], payoffMatrix[s1a][s2b][0]],
            [payoffMatrix[s1b][s2a][0], payoffMatrix[s1b][s2b][0]]
        ];

        // Payoffs for player 2
        const p2_payoffs = [
            [payoffMatrix[s1a][s2a][1], payoffMatrix[s1b][s2a][1]],
            [payoffMatrix[s1a][s2b][1], payoffMatrix[s1b][s2b][1]]
        ];

        // Calculate mixed strategy probabilities
        const p1_prob = (p1_payoffs[1][1] - p1_payoffs[1][0]) / (p1_payoffs[0][0] - p1_payoffs[0][1] - p1_payoffs[1][0] + p1_payoffs[1][1]);
        const p2_prob = (p2_payoffs[1][1] - p2_payoffs[0][1]) / (p2_payoffs[0][0] - p2_payoffs[0][1] - p2_payoffs[1][0] + p2_payoffs[1][1]);

        if (p1_prob >= 0 && p1_prob <= 1 && p2_prob >= 0 && p2_prob <= 1) {
            const expectedPayoff1 = p1_prob * p1_payoffs[0][0] + (1 - p1_prob) * p1_payoffs[1][0];
            const expectedPayoff2 = p2_prob * p2_payoffs[0][0] + (1 - p2_prob) * p2_payoffs[0][1];

            return {
                type: 'mixed',
                player1Probability: p1_prob,
                player2Probability: p2_prob,
                expectedPayoff1: expectedPayoff1,
                expectedPayoff2: expectedPayoff2
            };
        }

        return null;
    }

    // Evolutionary game theory - replicator dynamics
    replicatorDynamics(payoffMatrix, initialFrequencies, generations = 100) {
        let frequencies = [...initialFrequencies];
        const history = [frequencies.slice()];

        for (let gen = 0; gen < generations; gen++) {
            const newFrequencies = [];
            const totalFitness = this.calculateTotalFitness(frequencies, payoffMatrix);

            frequencies.forEach((freq, i) => {
                const fitness = this.calculateFitness(i, frequencies, payoffMatrix);
                newFrequencies[i] = freq * fitness / totalFitness;
            });

            // Normalize
            const sum = newFrequencies.reduce((a, b) => a + b, 0);
            frequencies = newFrequencies.map(f => f / sum);

            history.push(frequencies.slice());

            // Check for convergence
            if (this.hasConverged(history.slice(-5))) {
                break;
            }
        }

        return history;
    }

    // Calculate fitness for a strategy
    calculateFitness(strategyIndex, frequencies, payoffMatrix) {
        const strategies = Object.keys(payoffMatrix);
        let fitness = 0;

        strategies.forEach((oppStrategy, oppIndex) => {
            fitness += frequencies[oppIndex] * payoffMatrix[strategies[strategyIndex]][oppStrategy][0];
        });

        return fitness;
    }

    // Calculate total population fitness
    calculateTotalFitness(frequencies, payoffMatrix) {
        let totalFitness = 0;
        frequencies.forEach((freq, i) => {
            totalFitness += freq * this.calculateFitness(i, frequencies, payoffMatrix);
        });
        return totalFitness;
    }

    // Check for convergence in evolutionary dynamics
    hasConverged(recentHistory) {
        if (recentHistory.length < 2) return false;

        const last = recentHistory[recentHistory.length - 1];
        const previous = recentHistory[recentHistory.length - 2];

        let maxDiff = 0;
        for (let i = 0; i < last.length; i++) {
            maxDiff = Math.max(maxDiff, Math.abs(last[i] - previous[i]));
        }

        return maxDiff < this.convergenceThreshold;
    }

    // Market microstructure game - bid-ask spread game
    bidAskSpreadGame(marketDepth, transactionCost, informationAdvantage = 0) {
        // Model market makers vs informed traders
        const strategies = ['market_make', 'momentum_trade', 'mean_revert', 'arbitrage'];

        const payoffMatrix = {};

        strategies.forEach(strategy => {
            payoffMatrix[strategy] = {};
            strategies.forEach(oppStrategy => {
                payoffMatrix[strategy][oppStrategy] = this.calculateMarketPayoff(
                    strategy, oppStrategy, marketDepth, transactionCost, informationAdvantage
                );
            });
        });

        return payoffMatrix;
    }

    // Calculate payoffs in market microstructure game
    calculateMarketPayoff(strategy1, strategy2, marketDepth, transactionCost, infoAdv) {
        const basePayoff = marketDepth - transactionCost;

        const strategyMultipliers = {
            market_make: { market_make: 0.8, momentum_trade: 1.2, mean_revert: 0.9, arbitrage: 0.7 },
            momentum_trade: { market_make: 0.8, momentum_trade: 1.0, mean_revert: 1.3, arbitrage: 0.9 },
            mean_revert: { market_make: 1.1, momentum_trade: 0.7, mean_revert: 1.1, arbitrage: 1.0 },
            arbitrage: { market_make: 1.3, momentum_trade: 1.1, mean_revert: 1.0, arbitrage: 1.2 }
        };

        const payoff1 = basePayoff * strategyMultipliers[strategy1][strategy2] + infoAdv;
        const payoff2 = basePayoff * strategyMultipliers[strategy2][strategy1] - infoAdv;

        return [payoff1, payoff2];
    }

    // Zero-sum game solver using linear programming approach
    solveZeroSumGame(payoffMatrix) {
        // Convert to standard form for simplex method
        const strategies1 = Object.keys(payoffMatrix);
        const strategies2 = Object.keys(payoffMatrix[strategies1[0]]);
        const m = strategies1.length;
        const n = strategies2.length;

        // Create payoff matrix for player 1
        const A = [];
        for (let i = 0; i < m; i++) {
            A[i] = [];
            for (let j = 0; j < n; j++) {
                A[i][j] = payoffMatrix[strategies1[i]][strategies2[j]][0];
            }
        }

        // Find optimal mixed strategy using iterative method
        return this.iterativeZeroSumSolver(A);
    }

    // Iterative solver for zero-sum games
    iterativeZeroSumSolver(A) {
        const m = A.length;
        const n = A[0].length;
        let v = 1; // Initial game value estimate
        let strategy1 = new Array(m).fill(1/m);
        let strategy2 = new Array(n).fill(1/n);

        for (let iter = 0; iter < this.maxIterations; iter++) {
            // Best response for player 2
            const payoffs2 = strategy1.map((p, i) => {
                return strategy1.reduce((sum, prob, j) => sum + prob * A[j][i], 0);
            });

            const maxPayoff2 = Math.max(...payoffs2);
            const bestResponses2 = payoffs2.map((p, i) => p === maxPayoff2 ? 1 : 0);
            const count2 = bestResponses2.reduce((a, b) => a + b, 0);
            strategy2 = bestResponses2.map(x => x / count2);

            // Best response for player 1
            const payoffs1 = strategy2.map((p, j) => {
                return strategy2.reduce((sum, prob, i) => sum + prob * A[j][i], 0);
            });

            const minPayoff1 = Math.min(...payoffs1);
            const bestResponses1 = payoffs1.map((p, j) => p === minPayoff1 ? 1 : 0);
            const count1 = bestResponses1.reduce((a, b) => a + b, 0);
            strategy1 = bestResponses1.map(x => x / count1);

            // Update game value
            const newV = strategy1.reduce((sum, p, i) => {
                return sum + p * strategy2.reduce((sum2, q, j) => sum2 + q * A[i][j], 0);
            }, 0);

            if (Math.abs(newV - v) < this.convergenceThreshold) {
                break;
            }
            v = newV;
        }

        return {
            value: v,
            strategy1: strategy1,
            strategy2: strategy2
        };
    }

    // Auction theory - Vickrey-Clarke-Groves mechanism
    vickreyClarkeGroves(prices, values) {
        // VCG mechanism for single item auction
        const n = prices.length;
        const allocations = [];
        const payments = [];

        for (let i = 0; i < n; i++) {
            // Calculate social welfare without bidder i
            const otherPrices = prices.filter((_, idx) => idx !== i);
            const maxOtherPrice = Math.max(...otherPrices);

            // Allocate to bidder i if their value > second highest other bid
            const allocation = values[i] > maxOtherPrice ? 1 : 0;
            allocations.push(allocation);

            // Payment is the externality imposed on others
            const payment = allocation ? maxOtherPrice : 0;
            payments.push(payment);
        }

        return {
            allocations: allocations,
            payments: payments,
            totalRevenue: payments.reduce((a, b) => a + b, 0)
        };
    }

    // Cooperative game theory - Shapley value
    calculateShapleyValue(coalitionValues) {
        const players = Object.keys(coalitionValues);
        const n = players.length;
        const shapleyValues = {};

        players.forEach(player => {
            let value = 0;
            const subsets = this.generateSubsets(players.filter(p => p !== player));

            subsets.forEach(subset => {
                const withPlayer = [...subset, player].sort();
                const withoutPlayer = subset.sort();

                const vWith = coalitionValues[this.coalitionKey(withPlayer)] || 0;
                const vWithout = coalitionValues[this.coalitionKey(withoutPlayer)] || 0;

                const weight = this.factorial(subset.length) * this.factorial(n - subset.length - 1);
                value += weight * (vWith - vWithout);
            });

            shapleyValues[player] = value / this.factorial(n);
        });

        return shapleyValues;
    }

    // Generate all subsets of an array
    generateSubsets(array) {
        const subsets = [[]];
        for (let i = 0; i < array.length; i++) {
            const len = subsets.length;
            for (let j = 0; j < len; j++) {
                subsets.push([...subsets[j], array[i]]);
            }
        }
        return subsets;
    }

    // Coalition key for lookup
    coalitionKey(coalition) {
        return coalition.sort().join(',');
    }

    // Factorial calculation
    factorial(n) {
        if (n <= 1) return 1;
        return n * this.factorial(n - 1);
    }

    // Bargaining theory - Nash bargaining solution
    nashBargainingSolution(disagreementPoint, feasibleSet) {
        // Find Pareto optimal point that maximizes product of utilities
        let maxProduct = -Infinity;
        let optimalPoint = null;

        feasibleSet.forEach(point => {
            if (point.u1 > disagreementPoint.u1 && point.u2 > disagreementPoint.u2) {
                const product = (point.u1 - disagreementPoint.u1) * (point.u2 - disagreementPoint.u2);
                if (product > maxProduct) {
                    maxProduct = product;
                    optimalPoint = point;
                }
            }
        });

        return optimalPoint;
    }

    // Trading strategy game - momentum vs contrarian
    momentumContrarianGame(marketData, windowSize = 20) {
        const strategies = ['momentum', 'contrarian', 'hold'];
        const payoffMatrix = {};

        // Calculate recent market trend
        const recentPrices = marketData.slice(-windowSize);
        const trend = this.calculateTrend(recentPrices);

        strategies.forEach(strategy1 => {
            payoffMatrix[strategy1] = {};
            strategies.forEach(strategy2 => {
                payoffMatrix[strategy1][strategy2] = this.calculateStrategyPayoff(
                    strategy1, strategy2, trend, marketData
                );
            });
        });

        return payoffMatrix;
    }

    // Calculate trend strength
    calculateTrend(prices) {
        const returns = [];
        for (let i = 1; i < prices.length; i++) {
            returns.push((prices[i] - prices[i-1]) / prices[i-1]);
        }
        return returns.reduce((a, b) => a + b, 0) / returns.length;
    }

    // Calculate strategy payoffs based on market conditions
    calculateStrategyPayoff(strategy1, strategy2, trend, marketData) {
        const volatility = this.calculateVolatility(marketData.slice(-20));

        let payoff1 = 0, payoff2 = 0;

        // Momentum strategy
        if (strategy1 === 'momentum') {
            payoff1 = trend > 0 ? Math.abs(trend) * 100 : -Math.abs(trend) * 50;
        } else if (strategy1 === 'contrarian') {
            payoff1 = trend < 0 ? Math.abs(trend) * 100 : -Math.abs(trend) * 50;
        }

        if (strategy2 === 'momentum') {
            payoff2 = trend > 0 ? Math.abs(trend) * 100 : -Math.abs(trend) * 50;
        } else if (strategy2 === 'contrarian') {
            payoff2 = trend < 0 ? Math.abs(trend) * 100 : -Math.abs(trend) * 50;
        }

        // Add volatility penalty
        payoff1 -= volatility * 10;
        payoff2 -= volatility * 10;

        return [payoff1, payoff2];
    }

    // Calculate volatility
    calculateVolatility(prices) {
        const returns = [];
        for (let i = 1; i < prices.length; i++) {
            returns.push(Math.log(prices[i] / prices[i-1]));
        }

        const mean = returns.reduce((a, b) => a + b, 0) / returns.length;
        const variance = returns.reduce((sum, r) => sum + Math.pow(r - mean, 2), 0) / returns.length;

        return Math.sqrt(variance);
    }
}

// Export for use in other scripts
window.GameTheoryAnalyzer = GameTheoryAnalyzer;
