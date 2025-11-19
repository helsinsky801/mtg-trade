// Trigonometry Tango Animation - Full Mathematical Trading Animation
// This script creates trigonometry-based animations including trig functions, Fourier series, and waves
// Using complete mathematical formulas and sum calculations

(function() {
    'use strict';

    // Basic trigonometric functions
    function sin(x) {
        return Math.sin(x);
    }

    function cos(x) {
        return Math.cos(x);
    }

    function tan(x) {
        return Math.tan(x);
    }

    function csc(x) {
        return 1 / Math.sin(x);
    }

    function sec(x) {
        return 1 / Math.cos(x);
    }

    function cot(x) {
        return 1 / Math.tan(x);
    }

    // Inverse trigonometric functions
    function arcsin(x) {
        return Math.asin(x);
    }

    function arccos(x) {
        return Math.acos(x);
    }

    function arctan(x) {
        return Math.atan(x);
    }

    function arctan2(y, x) {
        return Math.atan2(y, x);
    }

    // Hyperbolic functions
    function sinh(x) {
        return (Math.exp(x) - Math.exp(-x)) / 2;
    }

    function cosh(x) {
        return (Math.exp(x) + Math.exp(-x)) / 2;
    }

    function tanh(x) {
        return sinh(x) / cosh(x);
    }

    // Trigonometric identities
    function sinSum(a, b) {
        return Math.sin(a) * Math.cos(b) + Math.cos(a) * Math.sin(b);
    }

    function cosSum(a, b) {
        return Math.cos(a) * Math.cos(b) - Math.sin(a) * Math.sin(b);
    }

    function tanSum(a, b) {
        return (Math.tan(a) + Math.tan(b)) / (1 - Math.tan(a) * Math.tan(b));
    }

    function sinDouble(x) {
        return 2 * Math.sin(x) * Math.cos(x);
    }

    function cosDouble(x) {
        return Math.cos(x) * Math.cos(x) - Math.sin(x) * Math.sin(x);
    }

    function sinHalf(x) {
        return Math.sqrt((1 - Math.cos(x)) / 2);
    }

    function cosHalf(x) {
        return Math.sqrt((1 + Math.cos(x)) / 2);
    }

    // Fourier series calculation
    function fourierSeries(f, x, n = 10) {
        const a0 = (1 / Math.PI) * simpsonsRule(f, -Math.PI, Math.PI);
        let sum = a0 / 2;

        for (let k = 1; k <= n; k++) {
            const ak = (1 / Math.PI) * simpsonsRule(t => f(t) * Math.cos(k * t), -Math.PI, Math.PI);
            const bk = (1 / Math.PI) * simpsonsRule(t => f(t) * Math.sin(k * t), -Math.PI, Math.PI);
            sum += ak * Math.cos(k * x) + bk * Math.sin(k * x);
        }

        return sum;
    }

    // Simpson's rule for integration (used in Fourier series)
    function simpsonsRule(f, a, b, n = 100) {
        const h = (b - a) / n;
        let sum = f(a) + f(b);

        for (let i = 1; i < n; i += 2) {
            sum += 4 * f(a + i * h);
        }

        for (let i = 2; i < n - 1; i += 2) {
            sum += 2 * f(a + i * h);
        }

        return (h / 3) * sum;
    }

    // Wave functions
    function sineWave(amplitude, frequency, phase, x) {
        return amplitude * Math.sin(2 * Math.PI * frequency * x + phase);
    }

    function cosineWave(amplitude, frequency, phase, x) {
        return amplitude * Math.cos(2 * Math.PI * frequency * x + phase);
    }

    function squareWave(amplitude, frequency, x) {
        return amplitude * Math.sign(Math.sin(2 * Math.PI * frequency * x));
    }

    function sawtoothWave(amplitude, frequency, x) {
        return amplitude * (2 * (x * frequency - Math.floor(x * frequency + 0.5)));
    }

    function triangleWave(amplitude, frequency, x) {
        const period = 1 / frequency;
        const t = x % period;
        const halfPeriod = period / 2;
        if (t < halfPeriod) {
            return amplitude * (4 * t / period - 1);
        } else {
            return amplitude * (3 - 4 * t / period);
        }
    }

    // Complex wave superposition
    function waveSuperposition(waves, x) {
        let sum = 0;
        waves.forEach(wave => {
            sum += wave.amplitude * Math.sin(2 * Math.PI * wave.frequency * x + wave.phase);
        });
        return sum;
    }

    // Beat frequency
    function beatFrequency(f1, f2, amplitude1, amplitude2, x) {
        const avgFreq = (f1 + f2) / 2;
        const beatFreq = Math.abs(f1 - f2) / 2;
        return (amplitude1 + amplitude2) * Math.cos(2 * Math.PI * beatFreq * x) * Math.cos(2 * Math.PI * avgFreq * x);
    }

    // Doppler effect
    function dopplerFrequency(originalFreq, velocity, speedOfSound = 343) {
        return originalFreq * (speedOfSound / (speedOfSound - velocity));
    }

    // Lissajous curves
    function lissajousCurve(a, b, delta, t) {
        return {
            x: Math.sin(a * t),
            y: Math.sin(b * t + delta)
        };
    }

    // Spherical harmonics (simplified)
    function sphericalHarmonic(l, m, theta, phi) {
        // Simplified implementation
        if (l === 0) return 1 / Math.sqrt(4 * Math.PI);
        if (l === 1 && m === 0) return Math.sqrt(3 / (4 * Math.PI)) * Math.cos(theta);
        if (l === 1 && m === 1) return -Math.sqrt(3 / (8 * Math.PI)) * Math.sin(theta) * Math.cos(phi);
        if (l === 1 && m === -1) return Math.sqrt(3 / (8 * Math.PI)) * Math.sin(theta) * Math.sin(phi);
        return 0;
    }

    // Create canvas for trigonometry animation
    function createTrigonometryCanvas() {
        const hero = document.querySelector('.hero');
        if (!hero) return null;

        const canvas = document.createElement('canvas');
        canvas.id = 'trigonometry-canvas';
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '1';

        hero.appendChild(canvas);
        return canvas;
    }

    // Draw trigonometry visualizations
    function drawTrigonometryVisualization(canvas, ctx, time) {
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;

        ctx.clearRect(0, 0, width, height);

        // Animate sine and cosine waves
        const amplitude = 50;
        const frequency = 0.005;
        const phase = time * 0.002;

        // Sine wave
        ctx.strokeStyle = 'rgba(76, 175, 80, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x < width; x += 2) {
            const y = centerY - amplitude * Math.sin(frequency * x + phase);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Cosine wave
        ctx.strokeStyle = 'rgba(255, 193, 7, 0.8)';
        ctx.beginPath();
        for (let x = 0; x < width; x += 2) {
            const y = centerY - amplitude * Math.cos(frequency * x + phase);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Tangent function (with bounds)
        ctx.strokeStyle = 'rgba(244, 67, 54, 0.8)';
        ctx.beginPath();
        for (let x = 0; x < width; x += 2) {
            const realX = (x - centerX) * 0.1;
            const tanVal = Math.tan(realX);
            if (Math.abs(tanVal) < 10) {
                const y = centerY - tanVal * 10;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            } else {
                ctx.moveTo(x, centerY);
            }
        }
        ctx.stroke();

        // Unit circle animation
        const circleRadius = 60;
        const angle = time * 0.001;
        const pointX = centerX + 150 + circleRadius * Math.cos(angle);
        const pointY = centerY - circleRadius * Math.sin(angle);

        ctx.strokeStyle = 'rgba(102, 126, 234, 0.8)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(centerX + 150, centerY, circleRadius, 0, 2 * Math.PI);
        ctx.stroke();

        // Draw radius line
        ctx.beginPath();
        ctx.moveTo(centerX + 150, centerY);
        ctx.lineTo(pointX, pointY);
        ctx.stroke();

        // Draw point on circle
        ctx.fillStyle = 'rgba(233, 69, 96, 0.8)';
        ctx.beginPath();
        ctx.arc(pointX, pointY, 4, 0, 2 * Math.PI);
        ctx.fill();

        // Display trigonometric values
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '12px Arial';
        ctx.fillText(`sin(θ): ${Math.sin(angle).toFixed(3)}`, centerX + 220, centerY - 40);
        ctx.fillText(`cos(θ): ${Math.cos(angle).toFixed(3)}`, centerX + 220, centerY - 20);
        ctx.fillText(`tan(θ): ${Math.tan(angle).toFixed(3)}`, centerX + 220, centerY);

        // Fourier series approximation of square wave
        const squareApprox = fourierSeries(t => Math.sign(Math.sin(t)), angle, 5);
        ctx.fillText(`Fourier: ${squareApprox.toFixed(3)}`, centerX + 220, centerY + 20);

        // Lissajous curve
        const lissajousPoints = [];
        for (let t = 0; t < 2 * Math.PI; t += 0.1) {
            const point = lissajousCurve(3, 2, Math.PI / 4, t + time * 0.001);
            lissajousPoints.push({
                x: centerX - 100 + point.x * 40,
                y: centerY + 80 + point.y * 40
            });
        }

        ctx.strokeStyle = 'rgba(156, 39, 176, 0.8)';
        ctx.beginPath();
        lissajousPoints.forEach((point, i) => {
            if (i === 0) ctx.moveTo(point.x, point.y);
            else ctx.lineTo(point.x, point.y);
        });
        ctx.stroke();
    }

    // Initialize trigonometry animation
    function initTrigonometryAnimation() {
        const canvas = createTrigonometryCanvas();
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationId;

        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        function animate(time) {
            resizeCanvas();
            drawTrigonometryVisualization(canvas, ctx, time);
            animationId = requestAnimationFrame(animate);
        }

        resizeCanvas();
        animate(0);

        // Cleanup
        window.addEventListener('beforeunload', () => {
            if (animationId) {
                cancelAnimationFrame(animationId);
            }
        });
    }

    // Advanced trigonometric functions
    function solveTriangleSSS(a, b, c) {
        const cosA = (b * b + c * c - a * a) / (2 * b * c);
        const cosB = (a * a + c * c - b * b) / (2 * a * c);
        const cosC = (a * a + b * b - c * c) / (2 * a * b);

        return {
            A: Math.acos(cosA),
            B: Math.acos(cosB),
            C: Math.acos(cosC)
        };
    }

    function solveTriangleSAS(a, angle, b) {
        const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(angle));
        const angleA = Math.asin(a * Math.sin(angle) / c);
        const angleC = Math.PI - angle - angleA;

        return {
            c,
            A: angleA,
            C: angleC
        };
    }

    function sphericalTrigonometry(A, B, C) {
        // Law of sines for spherical triangles
        const a = Math.acos((Math.cos(A) - Math.cos(B) * Math.cos(C)) / (Math.sin(B) * Math.sin(C)));
        const b = Math.acos((Math.cos(B) - Math.cos(A) * Math.cos(C)) / (Math.sin(A) * Math.sin(C)));
        const c = Math.acos((Math.cos(C) - Math.cos(A) * Math.cos(B)) / (Math.sin(A) * Math.sin(B)));

        return { a, b, c };
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTrigonometryAnimation);
    } else {
        initTrigonometryAnimation();
    }

    // Export functions
    window.TrigonometryTango = {
        sin,
        cos,
        tan,
        csc,
        sec,
        cot,
        arcsin,
        arccos,
        arctan,
        arctan2,
        sinh,
        cosh,
        tanh,
        sinSum,
        cosSum,
        tanSum,
        sinDouble,
        cosDouble,
        sinHalf,
        cosHalf,
        fourierSeries,
        simpsonsRule,
        sineWave,
        cosineWave,
        squareWave,
        sawtoothWave,
        triangleWave,
        waveSuperposition,
        beatFrequency,
        dopplerFrequency,
        lissajousCurve,
        sphericalHarmonic,
        solveTriangleSSS,
        solveTriangleSAS,
        sphericalTrigonometry
    };

})();
