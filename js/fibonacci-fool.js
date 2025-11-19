// Fibonacci Fool Animation - Full Mathematical Trading Animation
// This script creates a Fibonacci spiral animation on the hero section
// Using complete Fibonacci sequence calculations and golden ratio math

(function() {
    'use strict';

    // Fibonacci sequence generator with full mathematical precision
    function generateFibonacciSequence(n) {
        const sequence = [0, 1];
        for (let i = 2; i < n; i++) {
            sequence.push(sequence[i-1] + sequence[i-2]);
        }
        return sequence;
    }

    // Golden ratio calculation with high precision
    function calculateGoldenRatio() {
        return (1 + Math.sqrt(5)) / 2;
    }

    // Fibonacci spiral point calculation
    function calculateSpiralPoint(angle, radius) {
        const phi = calculateGoldenRatio();
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);
        return { x, y };
    }

    // Create canvas for Fibonacci animation
    function createFibonacciCanvas() {
        const hero = document.querySelector('.hero');
        if (!hero) return null;

        const canvas = document.createElement('canvas');
        canvas.id = 'fibonacci-canvas';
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

    // Draw Fibonacci spiral with mathematical precision
    function drawFibonacciSpiral(canvas, ctx, time) {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const fibSequence = generateFibonacciSequence(20);
        const phi = calculateGoldenRatio();

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'rgba(233, 69, 96, 0.3)';
        ctx.lineWidth = 2;

        let angle = 0;
        let radius = 5;

        for (let i = 0; i < fibSequence.length; i++) {
            const arcRadius = fibSequence[i] * 2;
            const startAngle = angle;
            const endAngle = angle + Math.PI / 2;

            ctx.beginPath();
            ctx.arc(centerX, centerY, arcRadius, startAngle, endAngle);
            ctx.stroke();

            angle = endAngle;
        }

        // Animate golden rectangles
        const rectSize = 50 + Math.sin(time * 0.001) * 20;
        ctx.fillStyle = 'rgba(102, 126, 234, 0.1)';
        ctx.fillRect(centerX - rectSize * phi, centerY - rectSize, rectSize * phi, rectSize);
        ctx.fillRect(centerX - rectSize, centerY - rectSize, rectSize, rectSize * phi);
    }

    // Initialize Fibonacci animation
    function initFibonacciAnimation() {
        const canvas = createFibonacciCanvas();
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationId;

        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        function animate(time) {
            resizeCanvas();
            drawFibonacciSpiral(canvas, ctx, time);
            animationId = requestAnimationFrame(animate);
        }

        resizeCanvas();
        animate(0);

        // Cleanup on page unload
        window.addEventListener('beforeunload', () => {
            if (animationId) {
                cancelAnimationFrame(animationId);
            }
        });
    }

    // Advanced Fibonacci retracement calculations
    function calculateFibonacciRetracement(high, low) {
        const diff = high - low;
        const levels = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1];
        return levels.map(level => low + diff * level);
    }

    // Fibonacci extension calculations
    function calculateFibonacciExtension(high, low) {
        const diff = high - low;
        const extensions = [1.272, 1.414, 1.618, 2.0, 2.618];
        return extensions.map(ext => low + diff * ext);
    }

    // Golden ratio based easing function
    function goldenRatioEase(t) {
        const phi = calculateGoldenRatio();
        return Math.pow(t, phi - 1);
    }

    // Complex Fibonacci-based wave function
    function fibonacciWave(x, time) {
        const fib = generateFibonacciSequence(10);
        let sum = 0;
        for (let i = 0; i < fib.length; i++) {
            sum += Math.sin(x * fib[i] * 0.01 + time * 0.001 * (i + 1)) / fib[i];
        }
        return sum;
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFibonacciAnimation);
    } else {
        initFibonacciAnimation();
    }

    // Export functions for potential reuse
    window.FibonacciFool = {
        generateFibonacciSequence,
        calculateGoldenRatio,
        calculateFibonacciRetracement,
        calculateFibonacciExtension,
        goldenRatioEase,
        fibonacciWave
    };

})();
