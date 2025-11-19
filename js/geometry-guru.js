// Geometry Guru Animation - Full Mathematical Trading Animation
// This script creates geometry-based animations including shapes, areas, and volumes
// Using complete mathematical formulas and sum calculations

(function() {
    'use strict';

    // Vector operations
    function vectorAdd(v1, v2) {
        return v1.map((val, i) => val + v2[i]);
    }

    function vectorSubtract(v1, v2) {
        return v1.map((val, i) => val - v2[i]);
    }

    function vectorMultiply(v, scalar) {
        return v.map(val => val * scalar);
    }

    function dotProduct(v1, v2) {
        return v1.reduce((sum, val, i) => sum + val * v2[i], 0);
    }

    function crossProduct(v1, v2) {
        return [
            v1[1] * v2[2] - v1[2] * v2[1],
            v1[2] * v2[0] - v1[0] * v2[2],
            v1[0] * v2[1] - v1[1] * v2[0]
        ];
    }

    function vectorMagnitude(v) {
        return Math.sqrt(v.reduce((sum, val) => sum + val * val, 0));
    }

    function vectorNormalize(v) {
        const mag = vectorMagnitude(v);
        return mag === 0 ? v : vectorMultiply(v, 1 / mag);
    }

    // Matrix operations
    function matrixMultiply(m1, m2) {
        const result = [];
        for (let i = 0; i < m1.length; i++) {
            result[i] = [];
            for (let j = 0; j < m2[0].length; j++) {
                let sum = 0;
                for (let k = 0; k < m2.length; k++) {
                    sum += m1[i][k] * m2[k][j];
                }
                result[i][j] = sum;
            }
        }
        return result;
    }

    function matrixTranspose(m) {
        return m[0].map((_, i) => m.map(row => row[i]));
    }

    function matrixDeterminant(m) {
        if (m.length === 2) {
            return m[0][0] * m[1][1] - m[0][1] * m[1][0];
        }
        let det = 0;
        for (let i = 0; i < m.length; i++) {
            const minor = m.slice(1).map(row => row.filter((_, j) => j !== i));
            det += Math.pow(-1, i) * m[0][i] * matrixDeterminant(minor);
        }
        return det;
    }

    // Geometric shape calculations
    function circleArea(radius) {
        return Math.PI * radius * radius;
    }

    function circleCircumference(radius) {
        return 2 * Math.PI * radius;
    }

    function triangleArea(a, b, c) {
        const s = (a + b + c) / 2;
        return Math.sqrt(s * (s - a) * (s - b) * (s - c));
    }

    function rectangleArea(width, height) {
        return width * height;
    }

    function rectanglePerimeter(width, height) {
        return 2 * (width + height);
    }

    function polygonArea(vertices) {
        let area = 0;
        for (let i = 0; i < vertices.length; i++) {
            const j = (i + 1) % vertices.length;
            area += vertices[i][0] * vertices[j][1];
            area -= vertices[j][0] * vertices[i][1];
        }
        return Math.abs(area) / 2;
    }

    // 3D geometry
    function sphereVolume(radius) {
        return (4/3) * Math.PI * Math.pow(radius, 3);
    }

    function sphereSurfaceArea(radius) {
        return 4 * Math.PI * Math.pow(radius, 2);
    }

    function cylinderVolume(radius, height) {
        return Math.PI * Math.pow(radius, 2) * height;
    }

    function cylinderSurfaceArea(radius, height) {
        return 2 * Math.PI * radius * (radius + height);
    }

    function coneVolume(radius, height) {
        return (1/3) * Math.PI * Math.pow(radius, 2) * height;
    }

    function coneSurfaceArea(radius, height) {
        const slantHeight = Math.sqrt(Math.pow(radius, 2) + Math.pow(height, 2));
        return Math.PI * radius * (radius + slantHeight);
    }

    // Distance calculations
    function euclideanDistance(p1, p2) {
        return Math.sqrt(p1.reduce((sum, val, i) => sum + Math.pow(val - p2[i], 2), 0));
    }

    function manhattanDistance(p1, p2) {
        return p1.reduce((sum, val, i) => sum + Math.abs(val - p2[i]), 0);
    }

    function chebyshevDistance(p1, p2) {
        return Math.max(...p1.map((val, i) => Math.abs(val - p2[i])));
    }

    // Angle calculations
    function angleBetweenVectors(v1, v2) {
        const dot = dotProduct(v1, v2);
        const mag1 = vectorMagnitude(v1);
        const mag2 = vectorMagnitude(v2);
        return Math.acos(dot / (mag1 * mag2));
    }

    function pointToLineDistance(point, lineStart, lineEnd) {
        const lineVector = vectorSubtract(lineEnd, lineStart);
        const pointVector = vectorSubtract(point, lineStart);
        const cross = crossProduct(lineVector, pointVector);
        return vectorMagnitude(cross) / vectorMagnitude(lineVector);
    }

    // Geometric transformations
    function rotatePoint(point, angle, center = [0, 0]) {
        const translated = vectorSubtract(point, center);
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const rotated = [
            translated[0] * cos - translated[1] * sin,
            translated[0] * sin + translated[1] * cos
        ];
        return vectorAdd(rotated, center);
    }

    function scalePoint(point, scale, center = [0, 0]) {
        const translated = vectorSubtract(point, center);
        const scaled = vectorMultiply(translated, scale);
        return vectorAdd(scaled, center);
    }

    function reflectPoint(point, axis) {
        // Simplified reflection over x or y axis
        if (axis === 'x') {
            return [point[0], -point[1]];
        } else if (axis === 'y') {
            return [-point[0], point[1]];
        }
        return point;
    }

    // Fractal geometry - Sierpinski triangle
    function generateSierpinskiTriangle(depth) {
        const triangles = [];
        const initialTriangle = [[0, 0], [1, 0], [0.5, Math.sqrt(3)/2]];

        function subdivide(triangle, currentDepth) {
            if (currentDepth === 0) {
                triangles.push(triangle);
                return;
            }

            const [a, b, c] = triangle;
            const ab = vectorAdd(a, vectorMultiply(vectorSubtract(b, a), 0.5));
            const ac = vectorAdd(a, vectorMultiply(vectorSubtract(c, a), 0.5));
            const bc = vectorAdd(b, vectorMultiply(vectorSubtract(c, b), 0.5));

            subdivide([a, ab, ac], currentDepth - 1);
            subdivide([ab, b, bc], currentDepth - 1);
            subdivide([ac, bc, c], currentDepth - 1);
        }

        subdivide(initialTriangle, depth);
        return triangles;
    }

    // Create canvas for geometry animation
    function createGeometryCanvas() {
        const card = document.querySelector('.card');
        if (!card) return null;

        const canvas = document.createElement('canvas');
        canvas.id = 'geometry-canvas';
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '1';

        card.appendChild(canvas);
        return canvas;
    }

    // Draw geometry visualizations
    function drawGeometryVisualization(canvas, ctx, time) {
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;

        ctx.clearRect(0, 0, width, height);

        // Animate rotating shapes
        const angle = time * 0.001;

        // Draw rotating triangle
        const trianglePoints = [
            [centerX, centerY - 50],
            [centerX - 43, centerY + 25],
            [centerX + 43, centerY + 25]
        ];

        const rotatedTriangle = trianglePoints.map(point => rotatePoint(point, angle, [centerX, centerY]));

        ctx.strokeStyle = 'rgba(76, 175, 80, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(rotatedTriangle[0][0], rotatedTriangle[0][1]);
        rotatedTriangle.forEach(point => ctx.lineTo(point[0], point[1]));
        ctx.closePath();
        ctx.stroke();

        // Calculate and display triangle area
        const side1 = euclideanDistance(rotatedTriangle[0], rotatedTriangle[1]);
        const side2 = euclideanDistance(rotatedTriangle[1], rotatedTriangle[2]);
        const side3 = euclideanDistance(rotatedTriangle[2], rotatedTriangle[0]);
        const area = triangleArea(side1, side2, side3);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '14px Arial';
        ctx.fillText(`Triangle Area: ${area.toFixed(2)}`, 10, 20);

        // Draw rotating square
        const squareSize = 40;
        const squarePoints = [
            [centerX - squareSize, centerY - squareSize],
            [centerX + squareSize, centerY - squareSize],
            [centerX + squareSize, centerY + squareSize],
            [centerX - squareSize, centerY + squareSize]
        ];

        const rotatedSquare = squarePoints.map(point => rotatePoint(point, -angle, [centerX, centerY]));

        ctx.strokeStyle = 'rgba(255, 193, 7, 0.8)';
        ctx.beginPath();
        ctx.moveTo(rotatedSquare[0][0], rotatedSquare[0][1]);
        rotatedSquare.forEach(point => ctx.lineTo(point[0], point[1]));
        ctx.closePath();
        ctx.stroke();

        // Calculate and display square area
        const squareArea = rectangleArea(squareSize * 2, squareSize * 2);
        ctx.fillText(`Square Area: ${squareArea.toFixed(2)}`, 10, 40);

        // Draw animated circle
        const circleRadius = 30 + Math.sin(time * 0.002) * 10;
        ctx.strokeStyle = 'rgba(244, 67, 54, 0.8)';
        ctx.beginPath();
        ctx.arc(centerX + 100, centerY, circleRadius, 0, 2 * Math.PI);
        ctx.stroke();

        // Calculate and display circle area
        const circArea = circleArea(circleRadius);
        ctx.fillText(`Circle Area: ${circArea.toFixed(2)}`, 10, 60);

        // Draw fractal pattern
        const sierpinski = generateSierpinskiTriangle(3);
        ctx.strokeStyle = 'rgba(102, 126, 234, 0.6)';
        ctx.lineWidth = 1;

        sierpinski.forEach(triangle => {
            const scaledTriangle = triangle.map(point => [
                centerX - 100 + point[0] * 60,
                centerY + 50 + point[1] * 60
            ]);

            ctx.beginPath();
            ctx.moveTo(scaledTriangle[0][0], scaledTriangle[0][1]);
            scaledTriangle.forEach(point => ctx.lineTo(point[0], point[1]));
            ctx.closePath();
            ctx.stroke();
        });
    }

    // Initialize geometry animation
    function initGeometryAnimation() {
        const canvas = createGeometryCanvas();
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationId;

        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        function animate(time) {
            resizeCanvas();
            drawGeometryVisualization(canvas, ctx, time);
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

    // Advanced geometric functions
    function convexHull(points) {
        // Graham scan algorithm
        points.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

        function cross(o, a, b) {
            return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
        }

        const lower = [];
        for (const p of points) {
            while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
                lower.pop();
            }
            lower.push(p);
        }

        const upper = [];
        for (let i = points.length - 1; i >= 0; i--) {
            const p = points[i];
            while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
                upper.pop();
            }
            upper.push(p);
        }

        upper.pop();
        lower.pop();
        return lower.concat(upper);
    }

    function minimumBoundingRectangle(points) {
        const hull = convexHull(points);
        let minArea = Infinity;
        let minRect = null;

        for (let i = 0; i < hull.length; i++) {
            const p1 = hull[i];
            const p2 = hull[(i + 1) % hull.length];
            const angle = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]);

            const rotated = hull.map(p => rotatePoint(p, -angle));
            const xs = rotated.map(p => p[0]);
            const ys = rotated.map(p => p[1]);
            const width = Math.max(...xs) - Math.min(...xs);
            const height = Math.max(...ys) - Math.min(...ys);
            const area = width * height;

            if (area < minArea) {
                minArea = area;
                minRect = { width, height, angle };
            }
        }

        return minRect;
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initGeometryAnimation);
    } else {
        initGeometryAnimation();
    }

    // Export functions
    window.GeometryGuru = {
        vectorAdd,
        vectorSubtract,
        vectorMultiply,
        dotProduct,
        crossProduct,
        vectorMagnitude,
        vectorNormalize,
        matrixMultiply,
        matrixTranspose,
        matrixDeterminant,
        circleArea,
        circleCircumference,
        triangleArea,
        rectangleArea,
        rectanglePerimeter,
        polygonArea,
        sphereVolume,
        sphereSurfaceArea,
        cylinderVolume,
        cylinderSurfaceArea,
        coneVolume,
        coneSurfaceArea,
        euclideanDistance,
        manhattanDistance,
        chebyshevDistance,
        angleBetweenVectors,
        pointToLineDistance,
        rotatePoint,
        scalePoint,
        reflectPoint,
        generateSierpinskiTriangle,
        convexHull,
        minimumBoundingRectangle
    };

})();
