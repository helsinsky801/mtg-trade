// Chaos Theory Champion - Advanced Chaos Theory and Nonlinear Dynamics for Market Analysis

class ChaosTheoryChampion {
    constructor() {
        this.maxIterations = 1000;
        this.tolerance = 1e-10;
        this.embeddingDimension = 5;
        this.timeDelay = 1;
    }

    // Lyapunov exponent calculation for time series
    calculateLyapunovExponent(timeSeries, embeddingDim = this.embeddingDimension, timeDelay = this.timeDelay) {
        const embedded = this.timeDelayEmbedding(timeSeries, embeddingDim, timeDelay);
        const exponents = [];

        for (let i = 0; i < embedded.length - 1; i++) {
            const distances = this.findNearestNeighbors(embedded, i, embeddingDim);

            if (distances.length > 0) {
                let sum = 0;
                let count = 0;

                distances.forEach(neighbor => {
                    const initialDistance = this.euclideanDistance(embedded[i], neighbor.point);
                    let currentDistance = initialDistance;

                    for (let k = 1; k < Math.min(20, embedded.length - i); k++) {
                        if (i + k < embedded.length && neighbor.index + k < embedded.length) {
                            currentDistance = this.euclideanDistance(embedded[i + k], embedded[neighbor.index + k]);

                            if (currentDistance > 0 && initialDistance > 0) {
                                sum += Math.log(currentDistance / initialDistance);
                                count++;
                            }
                        }
                    }
                });

                if (count > 0) {
                    exponents.push(sum / count);
                }
            }
        }

        return exponents.length > 0 ? exponents.reduce((a, b) => a + b, 0) / exponents.length : 0;
    }

    // Time delay embedding
    timeDelayEmbedding(timeSeries, dimension, delay) {
        const embedded = [];

        for (let i = 0; i <= timeSeries.length - dimension * delay; i++) {
            const vector = [];
            for (let d = 0; d < dimension; d++) {
                vector.push(timeSeries[i + d * delay]);
            }
            embedded.push(vector);
        }

        return embedded;
    }

    // Find nearest neighbors in phase space
    findNearestNeighbors(embedded, index, minNeighbors = 5) {
        const neighbors = [];
        const reference = embedded[index];

        for (let i = 0; i < embedded.length; i++) {
            if (i !== index) {
                const distance = this.euclideanDistance(reference, embedded[i]);
                neighbors.push({ index: i, distance: distance, point: embedded[i] });
            }
        }

        neighbors.sort((a, b) => a.distance - b.distance);
        return neighbors.slice(0, minNeighbors);
    }

    // Euclidean distance
    euclideanDistance(a, b) {
        return Math.sqrt(a.reduce((sum, val, i) => sum + Math.pow(val - b[i], 2), 0));
    }

    // Correlation dimension calculation
    calculateCorrelationDimension(timeSeries, embeddingDim = this.embeddingDimension, timeDelay = this.timeDelay) {
        const embedded = this.timeDelayEmbedding(timeSeries, embeddingDim, timeDelay);
        const r_values = [];
        const C_r = [];

        // Generate r values (length scales)
        const maxDistance = this.maxDistance(embedded);
        const minDistance = this.minDistance(embedded);

        for (let i = 0; i < 20; i++) {
            r_values.push(minDistance + (maxDistance - minDistance) * i / 19);
        }

        // Calculate correlation sum for each r
        r_values.forEach(r => {
            let count = 0;
            const total = embedded.length * (embedded.length - 1) / 2;

            for (let i = 0; i < embedded.length; i++) {
                for (let j = i + 1; j < embedded.length; j++) {
                    if (this.euclideanDistance(embedded[i], embedded[j]) < r) {
                        count++;
                    }
                }
            }

            C_r.push(count / total);
        });

        // Find scaling region and calculate dimension
        const scalingRegion = this.findScalingRegion(r_values, C_r);
        if (scalingRegion.length > 1) {
            return this.linearRegression(
                scalingRegion.map(p => Math.log(p.r)),
                scalingRegion.map(p => Math.log(p.C))
            ).slope;
        }

        return 0;
    }

    // Find scaling region for dimension calculation
    findScalingRegion(r_values, C_r) {
        const points = r_values.map((r, i) => ({ r, C: C_r[i] })).filter(p => p.C > 0);

        if (points.length < 3) return points;

        // Look for region with consistent slope
        let bestRegion = [];
        let bestR2 = 0;

        for (let start = 0; start < points.length - 2; start++) {
            for (let end = start + 2; end < points.length; end++) {
                const region = points.slice(start, end + 1);
                const regression = this.linearRegression(
                    region.map(p => Math.log(p.r)),
                    region.map(p => Math.log(p.C))
                );

                const r2 = this.calculateR2(
                    region.map(p => Math.log(p.r)),
                    region.map(p => Math.log(p.C)),
                    regression
                );

                if (r2 > bestR2 && r2 > 0.9) {
                    bestR2 = r2;
                    bestRegion = region;
                }
            }
        }

        return bestRegion;
    }

    // Linear regression
    linearRegression(x, y) {
        const n = x.length;
        const sumX = x.reduce((a, b) => a + b, 0);
        const sumY = y.reduce((a, b) => a + b, 0);
        const sumXY = x.reduce((sum, val, i) => sum + val * y[i], 0);
        const sumXX = x.reduce((sum, val) => sum + val * val, 0);

        const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
        const intercept = (sumY - slope * sumX) / n;

        return { slope, intercept };
    }

    // Calculate R-squared
    calculateR2(x, y, regression) {
        const yMean = y.reduce((a, b) => a + b, 0) / y.length;
        const ssRes = y.reduce((sum, val, i) => {
            const predicted = regression.slope * x[i] + regression.intercept;
            return sum + Math.pow(val - predicted, 2);
        }, 0);
        const ssTot = y.reduce((sum, val) => sum + Math.pow(val - yMean, 2), 0);

        return 1 - ssRes / ssTot;
    }

    // Maximum distance in embedded space
    maxDistance(points) {
        let max = 0;
        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                max = Math.max(max, this.euclideanDistance(points[i], points[j]));
            }
        }
        return max;
    }

    // Minimum distance in embedded space
    minDistance(points) {
        let min = Infinity;
        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                const dist = this.euclideanDistance(points[i], points[j]);
                if (dist > 0) min = Math.min(min, dist);
            }
        }
        return min === Infinity ? 1e-10 : min;
    }

    // Bifurcation diagram generation
    generateBifurcationDiagram(rMin = 2.8, rMax = 4.0, numR = 1000, numIterations = 1000, lastN = 100) {
        const r_values = [];
        const x_values = [];

        for (let i = 0; i < numR; i++) {
            const r = rMin + (rMax - rMin) * i / (numR - 1);
            const logistic = this.logisticMap(r, numIterations, lastN);

            r_values.push(...new Array(logistic.length).fill(r));
            x_values.push(...logistic);
        }

        return { r: r_values, x: x_values };
    }

    // Logistic map iteration
    logisticMap(r, numIterations, lastN) {
        let x = 0.5; // Initial condition
        const values = [];

        // Transient iterations
        for (let i = 0; i < numIterations - lastN; i++) {
            x = r * x * (1 - x);
        }

        // Record last N iterations
        for (let i = 0; i < lastN; i++) {
            x = r * x * (1 - x);
            values.push(x);
        }

        return values;
    }

    // Strange attractor detection
    detectStrangeAttractor(timeSeries, embeddingDim = this.embeddingDimension) {
        const lyapunov = this.calculateLyapunovExponent(timeSeries, embeddingDim);
        const dimension = this.calculateCorrelationDimension(timeSeries, embeddingDim);

        return {
            isChaotic: lyapunov > 0,
            lyapunovExponent: lyapunov,
            correlationDimension: dimension,
            isStrangeAttractor: lyapunov > 0 && dimension > 1 && dimension < embeddingDim
        };
    }

    // Chaos control - OGY method (Ott-Grebogi-Yorke)
    chaosControlOGY(timeSeries, target, perturbationStrength = 0.01) {
        const embedded = this.timeDelayEmbedding(timeSeries, 3, 1); // 3D embedding
        const controlled = [...timeSeries];

        for (let i = embedded.length - 1; i < timeSeries.length - 1; i++) {
            const currentState = embedded[i - (embedded.length - timeSeries.length + i)];
            const distanceToTarget = Math.abs(currentState[2] - target);

            if (distanceToTarget < 0.1) { // Close to target
                // Apply small perturbation
                controlled[i + 1] = timeSeries[i + 1] + perturbationStrength * (target - currentState[2]);
            } else {
                controlled[i + 1] = timeSeries[i + 1];
            }
        }

        return controlled;
    }

    // Fractal market analysis
    fractalMarketAnalysis(priceData) {
        const returns = [];
        for (let i = 1; i < priceData.length; i++) {
            returns.push(Math.log(priceData[i] / priceData[i-1]));
        }

        const hurstExponent = this.calculateHurstExponent(returns);
        const lyapunovExponent = this.calculateLyapunovExponent(returns);
        const correlationDimension = this.calculateCorrelationDimension(returns);

        return {
            hurstExponent: hurstExponent,
            lyapunovExponent: lyapunovExponent,
            correlationDimension: correlationDimension,
            marketEfficiency: hurstExponent < 0.5 ? 'mean-reverting' : 'trending',
            chaoticBehavior: lyapunovExponent > 0,
            fractalDimension: correlationDimension
        };
    }

    // Hurst exponent calculation
    calculateHurstExponent(data) {
        const n = data.length;
        const maxWindow = Math.floor(n / 2);
        const hurstValues = [];

        for (let windowSize = 10; windowSize <= maxWindow; windowSize *= 2) {
            const rescaledRanges = [];

            for (let i = 0; i < n; i += windowSize) {
                const window = data.slice(i, i + windowSize);
                if (window.length >= 10) {
                    rescaledRanges.push(this.rescaledRange(window));
                }
            }

            const avgRange = rescaledRanges.reduce((a, b) => a + b, 0) / rescaledRanges.length;
            const logRange = Math.log(avgRange);
            const logSize = Math.log(windowSize);
            hurstValues.push({ logSize, logRange });
        }

        return this.linearRegression(
            hurstValues.map(h => h.logRange),
            hurstValues.map(h => h.logSize)
        ).slope;
    }

    // Rescaled range calculation
    rescaledRange(data) {
        const n = data.length;
        const mean = data.reduce((a, b) => a + b, 0) / n;

        const cumulative = [];
        let sum = 0;
        for (let i = 0; i < n; i++) {
            sum += data[i] - mean;
            cumulative.push(sum);
        }

        const range = Math.max(...cumulative) - Math.min(...cumulative);
        const stdDev = Math.sqrt(data.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / n);

        return range / stdDev;
    }

    // Poincaré section
    poincareSection(timeSeries, period) {
        const section = [];

        for (let i = period; i < timeSeries.length; i += period) {
            section.push(timeSeries[i]);
        }

        return section;
    }

    // Chaos synchronization - Pecora-Carroll method
    chaosSynchronization(masterSystem, slaveSystem, couplingStrength = 0.1) {
        const synchronized = [...slaveSystem];

        for (let i = 1; i < synchronized.length; i++) {
            // Drive signal from master
            const drive = masterSystem[i-1];

            // Slave system evolution with coupling
            synchronized[i] = slaveSystem[i] + couplingStrength * (drive - synchronized[i-1]);
        }

        return synchronized;
    }

    // Entropy calculation
    calculateEntropy(timeSeries, numBins = 10) {
        const min = Math.min(...timeSeries);
        const max = Math.max(...timeSeries);
        const binWidth = (max - min) / numBins;

        const bins = new Array(numBins).fill(0);

        timeSeries.forEach(value => {
            const binIndex = Math.min(Math.floor((value - min) / binWidth), numBins - 1);
            bins[binIndex]++;
        });

        const probabilities = bins.map(count => count / timeSeries.length);
        const entropy = probabilities.reduce((sum, p) => {
            return sum - (p > 0 ? p * Math.log2(p) : 0);
        }, 0);

        return entropy;
    }

    // Kolmogorov-Sinai entropy
    kolmogorovSinaiEntropy(timeSeries, embeddingDim = this.embeddingDimension) {
        const partitions = [];

        for (let m = 1; m <= embeddingDim; m++) {
            const embedded = this.timeDelayEmbedding(timeSeries, m, 1);
            const entropy = this.calculateEntropy(embedded.flat());
            partitions.push(entropy);
        }

        // KS entropy is the limit of H(m+1) - H(m) as m -> infinity
        // For finite data, we use the average difference
        let ksEntropy = 0;
        for (let i = 1; i < partitions.length; i++) {
            ksEntropy += partitions[i] - partitions[i-1];
        }

        return ksEntropy / (partitions.length - 1);
    }

    // Nonlinear prediction
    nonlinearPrediction(timeSeries, predictionHorizon = 1, embeddingDim = this.embeddingDimension) {
        const embedded = this.timeDelayEmbedding(timeSeries, embeddingDim, 1);
        const predictions = [];

        for (let i = 0; i < embedded.length - predictionHorizon; i++) {
            const currentState = embedded[i];
            const futureValue = timeSeries[i + embeddingDim + predictionHorizon - 1];

            // Find similar states
            const similarStates = this.findNearestNeighbors(embedded, i, 5);

            // Weighted average prediction
            let prediction = 0;
            let totalWeight = 0;

            similarStates.forEach(neighbor => {
                const distance = this.euclideanDistance(currentState, neighbor.point);
                const weight = distance > 0 ? 1 / distance : 1;
                const neighborFuture = timeSeries[neighbor.index + embeddingDim + predictionHorizon - 1];

                prediction += weight * neighborFuture;
                totalWeight += weight;
            });

            predictions.push(prediction / totalWeight);
        }

        return predictions;
    }

    // Crisis detection in chaotic systems
    detectCrisis(timeSeries, windowSize = 100) {
        const crises = [];

        for (let i = windowSize; i < timeSeries.length - windowSize; i++) {
            const before = timeSeries.slice(i - windowSize, i);
            const after = timeSeries.slice(i, i + windowSize);

            const lyapunovBefore = this.calculateLyapunovExponent(before);
            const lyapunovAfter = this.calculateLyapunovExponent(after);

            // Crisis indicated by sudden change in Lyapunov exponent
            if (Math.abs(lyapunovAfter - lyapunovBefore) > 0.5) {
                crises.push({
                    index: i,
                    lyapunovBefore: lyapunovBefore,
                    lyapunovAfter: lyapunovAfter,
                    crisisType: lyapunovAfter > lyapunovBefore ? 'interior_crisis' : 'boundary_crisis'
                });
            }
        }

        return crises;
    }

    // Multifractal spectrum calculation
    calculateMultifractalSpectrum(timeSeries, q_values = [-5, -3, -1, 1, 3, 5]) {
        const spectrum = [];

        q_values.forEach(q => {
            const partitionSum = this.partitionFunction(timeSeries, q);
            const tau = this.renyiExponent(partitionSum, q);

            spectrum.push({
                q: q,
                tau: tau,
                f: q * tau - tau, // Legendre transform
                alpha: tau / (q - 1), // Hölder exponent
                spectrum: (q - 1) * tau - tau // f(alpha)
            });
        });

        return spectrum;
    }

    // Partition function for multifractal analysis
    partitionFunction(data, q, boxSizes = [4, 8, 16, 32]) {
        const sums = [];

        boxSizes.forEach(boxSize => {
            const numBoxes = Math.floor(data.length / boxSize);
            let sum = 0;

            for (let i = 0; i < numBoxes; i++) {
                const box = data.slice(i * boxSize, (i + 1) * boxSize);
                const measure = this.boxMeasure(box);

                if (q === 1) {
                    sum += measure * Math.log(measure);
                } else {
                    sum += Math.pow(measure, q);
                }
            }

            sums.push(sum / numBoxes);
        });

        return sums;
    }

    // Box measure (probability)
    boxMeasure(box) {
        const sum = box.reduce((a, b) => a + Math.abs(b), 0);
        return sum / box.length;
    }

    // Renyi exponent
    renyiExponent(partitionSums, q) {
        if (partitionSums.length < 2) return 0;

        const logSums = partitionSums.map(sum => Math.log(sum));
        const boxSizes = [4, 8, 16, 32];
        const logSizes = boxSizes.map(size => Math.log(1/size));

        return this.linearRegression(logSizes, logSums).slope;
    }
}

// Export for use in other scripts
window.ChaosTheoryChampion = ChaosTheoryChampion;
