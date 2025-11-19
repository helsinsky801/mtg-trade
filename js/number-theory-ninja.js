// Number Theory Ninja - Advanced Number Theory for Cryptographic and Financial Applications

class NumberTheoryNinja {
    constructor() {
        this.maxIterations = 10000;
        this.precision = 1e-10;
    }

    // Extended Euclidean algorithm
    extendedGCD(a, b) {
        if (b === 0) {
            return { gcd: a, x: 1, y: 0 };
        }

        const result = this.extendedGCD(b, a % b);
        return {
            gcd: result.gcd,
            x: result.y,
            y: result.x - Math.floor(a / b) * result.y
        };
    }

    // Modular inverse
    modInverse(a, m) {
        const result = this.extendedGCD(a, m);
        if (result.gcd !== 1) {
            throw new Error(`${a} and ${m} are not coprime`);
        }
        return ((result.x % m) + m) % m;
    }

    // Modular exponentiation
    modPow(base, exponent, modulus) {
        if (modulus === 1) return 0;

        let result = 1;
        base = base % modulus;

        while (exponent > 0) {
            if (exponent % 2 === 1) {
                result = (result * base) % modulus;
            }
            exponent = Math.floor(exponent / 2);
            base = (base * base) % modulus;
        }

        return result;
    }

    // Miller-Rabin primality test
    isPrime(n, k = 10) {
        if (n <= 1) return false;
        if (n <= 3) return true;
        if (n % 2 === 0) return false;

        // Write n as d * 2^r + 1
        let r = 0;
        let d = n - 1;
        while (d % 2 === 0) {
            d /= 2;
            r++;
        }

        // Witness loop
        for (let i = 0; i < k; i++) {
            const a = Math.floor(Math.random() * (n - 3)) + 2;
            let x = this.modPow(a, d, n);

            if (x === 1 || x === n - 1) continue;

            let composite = true;
            for (let j = 0; j < r - 1; j++) {
                x = (x * x) % n;
                if (x === n - 1) {
                    composite = false;
                    break;
                }
            }

            if (composite) return false;
        }

        return true;
    }

    // Generate prime number
    generatePrime(bits = 1024) {
        const min = Math.pow(2, bits - 1);
        const max = Math.pow(2, bits) - 1;

        while (true) {
            const candidate = Math.floor(Math.random() * (max - min + 1)) + min;
            if (candidate % 2 === 0) continue; // Skip even numbers

            if (this.isPrime(candidate)) {
                return candidate;
            }
        }
    }

    // RSA key generation
    generateRSAKeys(bits = 1024) {
        const p = this.generatePrime(bits / 2);
        const q = this.generatePrime(bits / 2);
        const n = p * q;
        const phi = (p - 1) * (q - 1);

        // Choose e such that 1 < e < phi and gcd(e, phi) = 1
        let e = 65537; // Common choice
        while (this.extendedGCD(e, phi).gcd !== 1) {
            e = Math.floor(Math.random() * (phi - 2)) + 2;
        }

        const d = this.modInverse(e, phi);

        return {
            publicKey: { e, n },
            privateKey: { d, n },
            primes: { p, q }
        };
    }

    // RSA encryption
    rsaEncrypt(message, publicKey) {
        const { e, n } = publicKey;
        if (typeof message === 'string') {
            // Convert string to number (simplified)
            const messageNum = this.stringToNumber(message);
            return this.modPow(messageNum, e, n);
        }
        return this.modPow(message, e, n);
    }

    // RSA decryption
    rsaDecrypt(ciphertext, privateKey) {
        const { d, n } = privateKey;
        const decryptedNum = this.modPow(ciphertext, d, n);
        return this.numberToString(decryptedNum);
    }

    // String to number conversion
    stringToNumber(str) {
        let result = 0;
        for (let i = 0; i < str.length; i++) {
            result = result * 256 + str.charCodeAt(i);
        }
        return result;
    }

    // Number to string conversion
    numberToString(num) {
        let result = '';
        while (num > 0) {
            result = String.fromCharCode(num % 256) + result;
            num = Math.floor(num / 256);
        }
        return result;
    }

    // Diffie-Hellman key exchange
    diffieHellman(prime, generator) {
        const privateKey = Math.floor(Math.random() * (prime - 2)) + 1;
        const publicKey = this.modPow(generator, privateKey, prime);

        return {
            privateKey,
            publicKey,
            prime,
            generator,
            computeSharedSecret: (otherPublicKey) =>
                this.modPow(otherPublicKey, privateKey, prime)
        };
    }

    // Elliptic curve point addition
    ellipticCurveAdd(p1, p2, a, mod) {
        if (p1.x === null && p1.y === null) return p2;
        if (p2.x === null && p2.y === null) return p1;

        let m;
        if (p1.x === p2.x && p1.y === p2.y) {
            // Point doubling
            m = (3 * p1.x * p1.x + a) * this.modInverse(2 * p1.y, mod) % mod;
        } else {
            // Point addition
            m = (p2.y - p1.y) * this.modInverse(p2.x - p1.x, mod) % mod;
        }

        const x3 = (m * m - p1.x - p2.x) % mod;
        const y3 = (m * (p1.x - x3) - p1.y) % mod;

        return {
            x: (x3 + mod) % mod,
            y: (y3 + mod) % mod
        };
    }

    // Elliptic curve scalar multiplication
    ellipticCurveMultiply(point, scalar, a, mod) {
        let result = { x: null, y: null }; // Point at infinity
        let addend = point;

        while (scalar > 0) {
            if (scalar % 2 === 1) {
                result = this.ellipticCurveAdd(result, addend, a, mod);
            }
            addend = this.ellipticCurveAdd(addend, addend, a, mod);
            scalar = Math.floor(scalar / 2);
        }

        return result;
    }

    // Elliptic curve Diffie-Hellman
    ecdh(a, b, mod, basePoint) {
        const alicePrivate = Math.floor(Math.random() * (mod - 1)) + 1;
        const bobPrivate = Math.floor(Math.random() * (mod - 1)) + 1;

        const alicePublic = this.ellipticCurveMultiply(basePoint, alicePrivate, a, mod);
        const bobPublic = this.ellipticCurveMultiply(basePoint, bobPrivate, a, mod);

        const aliceShared = this.ellipticCurveMultiply(bobPublic, alicePrivate, a, mod);
        const bobShared = this.ellipticCurveMultiply(alicePublic, bobPrivate, a, mod);

        return {
            alice: { private: alicePrivate, public: alicePublic, shared: aliceShared },
            bob: { private: bobPrivate, public: bobPublic, shared: bobShared },
            match: aliceShared.x === bobShared.x && aliceShared.y === bobShared.y
        };
    }

    // Chinese Remainder Theorem
    chineseRemainderTheorem(a, m) {
        const prod = m.reduce((acc, val) => acc * val, 1);
        let sum = 0;

        for (let i = 0; i < a.length; i++) {
            const p = prod / m[i];
            sum += a[i] * this.modInverse(p, m[i]) * p;
        }

        return sum % prod;
    }

    // Pollard's rho algorithm for discrete logarithm
    discreteLog(base, target, modulus) {
        const c = Math.floor(Math.random() * (modulus - 1)) + 1;
        let x = 1;
        let y = 1;
        let d = 1;

        const f = (val) => (val * val + c) % modulus;

        let xStep = 0;
        let yStep = 0;

        while (d === 1) {
            x = f(x);
            y = f(f(y));
            d = this.extendedGCD(Math.abs(x - y), modulus).gcd;
            xStep++;
            yStep += 2;
        }

        if (d === modulus) {
            return null; // No solution
        }

        // Find collision point
        let x2 = 1;
        for (let i = 0; i < xStep; i++) {
            x2 = f(x2);
        }

        // Solve for exponent
        const diff = (x - x2) % modulus;
        const inverse = this.modInverse(diff, modulus / d);

        return (xStep * inverse) % (modulus / d);
    }

    // Baby-step giant-step algorithm for discrete logarithm
    babyStepGiantStep(base, target, modulus) {
        const m = Math.floor(Math.sqrt(modulus)) + 1;

        // Baby steps
        const babySteps = new Map();
        let current = 1;

        for (let i = 0; i < m; i++) {
            babySteps.set(current, i);
            current = (current * base) % modulus;
        }

        // Giant steps
        const giantStepSize = this.modInverse(this.modPow(base, m, modulus), modulus);
        current = target;

        for (let j = 0; j < m; j++) {
            if (babySteps.has(current)) {
                return j * m + babySteps.get(current);
            }
            current = (current * giantStepSize) % modulus;
        }

        return null; // No solution
    }

    // Factorization using Pollard's rho
    pollardRho(n) {
        if (n % 2 === 0) return 2;

        const f = (x) => (x * x + 1) % n;
        let x = 2;
        let y = 2;
        let d = 1;

        while (d === 1) {
            x = f(x);
            y = f(f(y));
            d = this.extendedGCD(Math.abs(x - y), n).gcd;
        }

        return d === n ? null : d;
    }

    // Complete factorization
    factorize(n) {
        const factors = new Map();

        // Handle 2
        while (n % 2 === 0) {
            factors.set(2, (factors.get(2) || 0) + 1);
            n /= 2;
        }

        // Handle odd factors
        for (let i = 3; i * i <= n; i += 2) {
            while (n % i === 0) {
                factors.set(i, (factors.get(i) || 0) + 1);
                n /= i;
            }
        }

        if (n > 1) {
            factors.set(n, 1);
        }

        return factors;
    }

    // Euler's totient function
    eulerTotient(n) {
        if (n === 1) return 1;

        const factors = this.factorize(n);
        let result = n;

        for (const [prime] of factors) {
            result *= (1 - 1 / prime);
        }

        return Math.round(result);
    }

    // Carmichael function
    carmichaelFunction(n) {
        if (n === 1) return 1;

        const factors = this.factorize(n);
        let result = 1;

        // Handle prime powers
        for (const [p, e] of factors) {
            if (p === 2 && e >= 3) {
                result = Math.max(result, Math.pow(2, e - 2));
            } else if (p === 2 && e === 2) {
                result = Math.max(result, 2);
            } else if (p === 2 && e === 1) {
                result = Math.max(result, 1);
            } else {
                result = Math.max(result, (p - 1) * Math.pow(p, e - 1));
            }
        }

        // Handle multiple primes
        if (factors.size > 1) {
            const primes = Array.from(factors.keys());
            if (primes.includes(2) && primes.length === 2) {
                result = Math.max(result, this.eulerTotient(n) / 2);
            } else {
                result = Math.max(result, this.eulerTotient(n));
            }
        }

        return result;
    }

    // Jacobi symbol
    jacobiSymbol(a, n) {
        if (n <= 0 || n % 2 === 0) return 0;
        if (a === 0) return 0;
        if (a === 1) return 1;

        let result = 1;
        a = a % n;

        while (a !== 0) {
            while (a % 2 === 0) {
                a /= 2;
                if (n % 8 === 3 || n % 8 === 5) result = -result;
            }

            [a, n] = [n, a];
            if (a % 4 === 3 && n % 4 === 3) result = -result;
            a = a % n;
        }

        return n === 1 ? result : 0;
    }

    // Solovay-Strassen primality test
    solovayStrassen(n, k = 10) {
        if (n < 2) return false;
        if (n === 2) return true;
        if (n % 2 === 0) return false;

        for (let i = 0; i < k; i++) {
            const a = Math.floor(Math.random() * (n - 2)) + 2;
            const jacobi = this.jacobiSymbol(a, n);
            const euler = this.modPow(a, (n - 1) / 2, n);

            if (jacobi === 0 || euler !== (jacobi + n) % n) {
                return false;
            }
        }

        return true;
    }

    // Quadratic sieve for factorization
    quadraticSieve(n, factorBaseSize = 20) {
        // Simplified implementation
        const factorBase = this.generateFactorBase(n, factorBaseSize);
        const relations = this.findRelations(n, factorBase);

        // Solve linear system over GF(2)
        const solution = this.solveLinearSystemGF2(relations);

        if (solution) {
            const factor = this.computeFactor(n, solution, relations);
            return factor;
        }

        return null;
    }

    // Generate factor base
    generateFactorBase(n, size) {
        const base = [];
        let i = 2;

        while (base.length < size) {
            if (this.isPrime(i) && this.jacobiSymbol(n % i, i) === 1) {
                base.push(i);
            }
            i++;
        }

        return base;
    }

    // Find smooth relations
    findRelations(n, factorBase) {
        const relations = [];
        let x = Math.floor(Math.sqrt(n));

        for (let i = 0; i < 100; i++) {
            const value = x * x - n;
            const factors = this.factorize(value);

            let smooth = true;
            for (const [prime] of factors) {
                if (!factorBase.includes(prime)) {
                    smooth = false;
                    break;
                }
            }

            if (smooth) {
                relations.push({ x, factors });
            }

            x++;
        }

        return relations;
    }

    // Solve linear system over GF(2)
    solveLinearSystemGF2(relations) {
        // Simplified Gaussian elimination over GF(2)
        const n = relations.length;
        const matrix = Array(n).fill().map(() => Array(n).fill(0));

        // This is a highly simplified implementation
        return null;
    }

    // Compute factor from solution
    computeFactor(n, solution, relations) {
        // Simplified factor computation
        return null;
    }

    // Continued fraction factorization
    continuedFractionFactorization(n) {
        let a0 = Math.floor(Math.sqrt(n));
        let numerator = 0;
        let denominator = 1;
        let a = a0;
        let b = 1;

        const convergents = [];

        for (let i = 0; i < 100; i++) {
            convergents.push({ numerator, denominator });

            const remainder = a * b - numerator;
            const nextA = Math.floor((a0 + remainder) / b);
            const nextNumerator = nextA * denominator + numerator;
            const nextDenominator = nextA * (nextA * denominator + 2 * numerator) - denominator;

            numerator = nextNumerator;
            denominator = nextDenominator;
            a = nextA;
            b = remainder;

            // Check if convergent gives a factor
            const h = numerator;
            const k = denominator;

            if (h * h - n * k * k === 1 || h * h - n * k * k === -1) {
                const factor1 = this.extendedGCD(h - k * Math.sqrt(n), n).gcd;
                const factor2 = n / factor1;

                if (factor1 > 1 && factor1 < n) {
                    return Math.min(factor1, factor2);
                }
            }
        }

        return null;
    }

    // Blum-Blum-Shub pseudorandom number generator
    blumBlumShub(seed, modulus, length = 100) {
        const sequence = [];
        let x = seed % modulus;

        for (let i = 0; i < length; i++) {
            x = (x * x) % modulus;
            sequence.push(x % 2); // Least significant bit
        }

        return sequence;
    }

    // Linear congruential generator
    linearCongruentialGenerator(seed, a = 1664525, c = 1013904223, m = Math.pow(2, 32), length = 100) {
        const sequence = [];
        let x = seed;

        for (let i = 0; i < length; i++) {
            x = (a * x + c) % m;
            sequence.push(x);
        }

        return sequence;
    }

    // Mersenne Twister (simplified)
    mersenneTwister(seed, length = 100) {
        const MT = new Array(624);
        const index = 0;

        MT[0] = seed;
        for (let i = 1; i < 624; i++) {
            MT[i] = (1812433253 * (MT[i-1] ^ (MT[i-1] >>> 30)) + i) >>> 0;
        }

        const sequence = [];
        for (let i = 0; i < length; i++) {
            sequence.push(this.extractNumber(MT, index));
        }

        return sequence;
    }

    extractNumber(MT, index) {
        // Simplified extraction
        return MT[index % 624] >>> 0;
    }

    // Cryptographic hash function (simplified SHA-256)
    sha256(message) {
        // This is a highly simplified implementation
        let hash = 0;
        for (let i = 0; i < message.length; i++) {
            hash = ((hash << 5) - hash + message.charCodeAt(i)) >>> 0;
        }
        return hash.toString(16);
    }

    // Digital signature using RSA
    digitalSignature(message, privateKey) {
        const hash = this.sha256(message);
        const signature = this.rsaEncrypt(parseInt(hash, 16), privateKey);
        return signature;
    }

    // Verify digital signature
    verifySignature(message, signature, publicKey) {
        const hash = this.sha256(message);
        const decryptedHash = this.rsaDecrypt(signature, { d: publicKey.e, n: publicKey.n });
        return parseInt(hash, 16) === parseInt(decryptedHash, 16);
    }

    // Zero-knowledge proof (simplified Fiat-Shamir)
    fiatShamirProver(secret, publicKey) {
        const { n } = publicKey;
        const v = this.modPow(secret, 2, n); // Public value

        return {
            prove: (challenge) => {
                if (challenge === 0) {
                    return secret % n;
                } else {
                    return (secret * this.modPow(challenge, 1, n)) % n;
                }
            },
            publicValue: v
        };
    }

    fiatShamirVerifier(publicValue, proof, challenge, publicKey) {
        const { n } = publicKey;
        const expected = this.modPow(proof, 2, n);

        if (challenge === 0) {
            return expected === publicValue;
        } else {
            return expected === (publicValue * this.modPow(challenge, 2, n)) % n;
        }
    }
}

// Export for use in other scripts
window.NumberTheoryNinja = NumberTheoryNinja;
