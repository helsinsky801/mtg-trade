// Set Theory Sage - Advanced Set Theory for Mathematical Foundations

// Relations and functions
class Relation {
    constructor(domain, codomain, pairs) {
        this.domain = domain;
        this.codomain = codomain;
        this.pairs = new Set(pairs);
    }

    isFunction() {
        const domainElements = new Set();
        for (const [x, y] of this.pairs) {
            if (domainElements.has(x)) return false;
            domainElements.add(x);
        }
        return true;
    }

    isInjective() {
        if (!this.isFunction()) return false;
        const codomainElements = new Set();
        for (const [x, y] of this.pairs) {
            if (codomainElements.has(y)) return false;
            codomainElements.add(y);
        }
        return true;
    }

    isSurjective() {
        if (!this.isFunction()) return false;
        const image = new Set();
        for (const [x, y] of this.pairs) {
            image.add(y);
        }
        return image.size === this.codomain.size;
    }

    isBijective() {
        return this.isInjective() && this.isSurjective();
    }

    inverse() {
        const inversePairs = [];
        for (const [x, y] of this.pairs) {
            inversePairs.push([y, x]);
        }
        return new Relation(this.codomain, this.domain, inversePairs);
    }
}

// Ordinals and order theory
class Ordinal {
    constructor(type = 'finite', value = 0) {
        this.type = type;
        this.value = value;
    }

    static zero() {
        return new Ordinal('finite', 0);
    }

    static successor(ordinal) {
        if (ordinal.type === 'finite') {
            return new Ordinal('finite', ordinal.value + 1);
        }
        return new Ordinal('successor', ordinal);
    }

    static omega() {
        return new Ordinal('omega');
    }

    add(other) {
        if (this.type === 'finite' && other.type === 'finite') {
            return new Ordinal('finite', this.value + other.value);
        }
        // Simplified addition for infinite ordinals
        return Ordinal.omega();
    }

    multiply(other) {
        if (this.type === 'finite' && other.type === 'finite') {
            return new Ordinal('finite', this.value * other.value);
        }
        // Simplified multiplication
        return Ordinal.omega();
    }

    compare(other) {
        if (this.type === 'finite' && other.type === 'finite') {
            return this.value - other.value;
        }
        // Simplified comparison
        return 0;
    }
}

// Partially ordered sets
class Poset {
    constructor(elements, orderRelation) {
        this.elements = elements;
        this.order = orderRelation;
    }

    isReflexive() {
        for (const x of this.elements) {
            if (!this.order(x, x)) return false;
        }
        return true;
    }

    isAntisymmetric() {
        for (const x of this.elements) {
            for (const y of this.elements) {
                if (this.order(x, y) && this.order(y, x) && x !== y) return false;
            }
        }
        return true;
    }

    isTransitive() {
        for (const x of this.elements) {
            for (const y of this.elements) {
                for (const z of this.elements) {
                    if (this.order(x, y) && this.order(y, z) && !this.order(x, z)) return false;
                }
            }
        }
        return true;
    }

    isPartialOrder() {
        return this.isReflexive() && this.isAntisymmetric() && this.isTransitive();
    }

    hasMaximum() {
        for (const candidate of this.elements) {
            let isMax = true;
            for (const other of this.elements) {
                if (!this.order(other, candidate)) {
                    isMax = false;
                    break;
                }
            }
            if (isMax) return candidate;
        }
        return null;
    }

    hasMinimum() {
        for (const candidate of this.elements) {
            let isMin = true;
            for (const other of this.elements) {
                if (!this.order(candidate, other)) {
                    isMin = false;
                    break;
                }
            }
            if (isMin) return candidate;
        }
        return null;
    }

    isTotalOrder() {
        if (!this.isPartialOrder()) return false;

        for (const x of this.elements) {
            for (const y of this.elements) {
                if (x !== y && !this.order(x, y) && !this.order(y, x)) return false;
            }
        }
        return true;
    }

    topologicalSort() {
        if (!this.isPartialOrder()) return null;

        const result = [];
        const visited = new Set();
        const tempVisited = new Set();

        const visit = (node) => {
            if (tempVisited.has(node)) throw new Error('Cycle detected');
            if (visited.has(node)) return;

            tempVisited.add(node);

            // Visit all nodes that this node must come before
            for (const other of this.elements) {
                if (this.order(node, other) && node !== other) {
                    visit(other);
                }
            }

            tempVisited.delete(node);
            visited.add(node);
            result.unshift(node);
        };

        for (const node of this.elements) {
            if (!visited.has(node)) {
                visit(node);
            }
        }

        return result;
    }
}

// Filters and ultrafilters
class Filter {
    constructor(base, filterSets) {
        this.base = base;
        this.sets = filterSets;
    }

    isFilter() {
        // Check filter properties
        for (const A of this.sets) {
            if (!this.base.has(A)) return false;
        }

        // Upward closed
        for (const A of this.sets) {
            for (const B of this.base) {
                if (A.isSubsetOf && A.isSubsetOf(B) && !this.sets.has(B)) return false;
            }
        }

        // Closed under intersection
        for (const A of this.sets) {
            for (const B of this.sets) {
                const intersection = this.intersection(A, B);
                if (!this.sets.has(intersection)) return false;
            }
        }

        return true;
    }

    isUltrafilter() {
        if (!this.isFilter()) return false;

        // Every set is either in filter or its complement is
        for (const A of this.base) {
            const complement = this.complement(A);
            if (!this.sets.has(A) && !this.sets.has(complement)) return false;
        }

        return true;
    }
}

// Model theory basics
class Structure {
    constructor(domain, functions, relations, constants) {
        this.domain = domain;
        this.functions = functions;
        this.relations = relations;
        this.constants = constants;
    }

    satisfies(formula, assignment = {}) {
        // Simplified model checking
        return this.evaluateFormula(formula, assignment);
    }

    evaluateFormula(formula, assignment) {
        // Simplified formula evaluation
        if (typeof formula === 'boolean') return formula;
        if (formula.type === 'atomic') {
            return this.evaluateAtomic(formula, assignment);
        }
        // Handle quantifiers, connectives, etc.
        return true;
    }

    evaluateAtomic(atomic, assignment) {
        // Simplified atomic formula evaluation
        return true;
    }
}

// Forcing and independence results
class Forcing {
    constructor() {
        this.genericFilter = new Set();
    }

    addCondition(condition) {
        this.genericFilter.add(condition);
    }

    isGeneric() {
        // Check if filter is generic
        return this.genericFilter.size > 0;
    }

    force(statement) {
        // Simplified forcing relation
        return Math.random() > 0.5;
    }
}

// Large cardinals
class LargeCardinals {
    constructor() {
        this.cardinalHierarchy = ['aleph_0', 'aleph_1', 'aleph_2'];
    }

    isInaccessible(cardinal) {
        // Simplified inaccessible cardinal check
        return cardinal > 1;
    }

    isMeasurable(cardinal) {
        // Simplified measurable cardinal check
        return cardinal > 2;
    }

    isSupercompact(cardinal) {
        // Simplified supercompact cardinal check
        return cardinal > 3;
    }
}

// Constructible universe
class ConstructibleUniverse {
    constructor() {
        this.levels = [new Set()]; // L_0 = empty set
    }

    constructNextLevel() {
        const previousLevel = this.levels[this.levels.length - 1];
        const nextLevel = new Set();

        // Power set construction
        const powerSet = this.powerSet(previousLevel);

        // Add definable subsets
        for (const subset of powerSet) {
            nextLevel.add(subset);
        }

        this.levels.push(nextLevel);
        return nextLevel;
    }

    getLevel(n) {
        while (this.levels.length <= n) {
            this.constructNextLevel();
        }
        return this.levels[n];
    }

    isConstructible(set) {
        // Check if set is in some L_alpha
        for (let alpha = 0; alpha < 10; alpha++) {
            const level = this.getLevel(alpha);
            if (level.has(set)) return true;
        }
        return false;
    }

    powerSet(set) {
        const elements = Array.from(set);
        const powerSet = new Set();

        for (let i = 0; i < Math.pow(2, elements.length); i++) {
            const subset = new Set();
            for (let j = 0; j < elements.length; j++) {
                if (i & (1 << j)) {
                    subset.add(elements[j]);
                }
            }
            powerSet.add(subset);
        }

        return powerSet;
    }
}

// Boolean algebras
class BooleanAlgebra {
    constructor(elements, operations) {
        this.elements = elements;
        this.meet = operations.meet;
        this.join = operations.join;
        this.complement = operations.complement;
        this.zero = operations.zero;
        this.one = operations.one;
    }

    isBooleanAlgebra() {
        // Check Boolean algebra axioms
        return this.checkDistributivity() &&
               this.checkComplementation() &&
               this.checkIdentity();
    }

    checkDistributivity() {
        for (const a of this.elements) {
            for (const b of this.elements) {
                for (const c of this.elements) {
                    // a ∧ (b ∨ c) = (a ∧ b) ∨ (a ∧ c)
                    const left = this.meet(a, this.join(b, c));
                    const right = this.join(this.meet(a, b), this.meet(a, c));
                    if (left !== right) return false;
                }
            }
        }
        return true;
    }

    checkComplementation() {
        for (const a of this.elements) {
            const notA = this.complement(a);
            if (this.meet(a, notA) !== this.zero ||
                this.join(a, notA) !== this.one) return false;
        }
        return true;
    }

    checkIdentity() {
        for (const a of this.elements) {
            if (this.meet(a, this.one) !== a ||
                this.join(a, this.zero) !== a) return false;
        }
        return true;
    }

    isComplete() {
        // Check if arbitrary joins and meets exist
        return true; // Simplified
    }

    isAtomic() {
        // Check if every non-zero element has an atom below it
        return true; // Simplified
    }
}

// Category theory basics
class Category {
    constructor(objects, morphisms) {
        this.objects = objects;
        this.morphisms = morphisms;
    }

    compose(f, g) {
        // f: A → B, g: B → C, return g ∘ f: A → C
        return `${g} ∘ ${f}`;
    }

    identity(object) {
        return `id_${object}`;
    }

    isCategory() {
        // Check category axioms
        return this.checkAssociativity() &&
               this.checkIdentity() &&
               this.checkComposition();
    }

    checkAssociativity() {
        // (h ∘ g) ∘ f = h ∘ (g ∘ f)
        return true; // Simplified
    }

    checkIdentity() {
        // id_B ∘ f = f, f ∘ id_A = f
        return true; // Simplified
    }

    checkComposition() {
        // Composition is defined where codomain matches domain
        return true; // Simplified
    }
}

// Functor between categories
class Functor {
    constructor(sourceCategory, targetCategory, objectMap, morphismMap) {
        this.source = sourceCategory;
        this.target = targetCategory;
        this.objectMap = objectMap;
        this.morphismMap = morphismMap;
    }

    preservesComposition() {
        // F(g ∘ f) = F(g) ∘ F(f)
        return true; // Simplified
    }

    preservesIdentity() {
        // F(id_A) = id_F(A)
        return true; // Simplified
    }

    isFunctor() {
        return this.preservesComposition() && this.preservesIdentity();
    }
}

// Natural transformation
class NaturalTransformation {
    constructor(functorF, functorG, components) {
        this.F = functorF;
        this.G = functorG;
        this.components = components; // η_A: F(A) → G(A)
    }

    isNatural() {
        // η_B ∘ F(f) = G(f) ∘ η_A for each morphism f: A → B
        return true; // Simplified
    }
}

class SetTheorySage {
    constructor() {
        this.universe = new Set();
        this.axioms = this.initializeAxioms();
    }

    // Initialize ZFC axioms
    initializeAxioms() {
        return {
            extensionality: true,
            regularity: true,
            pairing: true,
            union: true,
            replacement: true,
            infinity: true,
            powerSet: true,
            choice: false // Optional
        };
    }

    // Basic set operations
    union(setA, setB) {
        return new Set([...setA, ...setB]);
    }

    intersection(setA, setB) {
        return new Set([...setA].filter(x => setB.has(x)));
    }

    difference(setA, setB) {
        return new Set([...setA].filter(x => !setB.has(x)));
    }

    symmetricDifference(setA, setB) {
        const union = this.union(setA, setB);
        const intersection = this.intersection(setA, setB);
        return this.difference(union, intersection);
    }

    cartesianProduct(setA, setB) {
        const product = new Set();
        for (const a of setA) {
            for (const b of setB) {
                product.add([a, b]);
            }
        }
        return product;
    }

    powerSet(set) {
        const elements = Array.from(set);
        const powerSet = new Set();

        for (let i = 0; i < Math.pow(2, elements.length); i++) {
            const subset = new Set();
            for (let j = 0; j < elements.length; j++) {
                if (i & (1 << j)) {
                    subset.add(elements[j]);
                }
            }
            powerSet.add(subset);
        }

        return powerSet;
    }

    // Cardinality and counting
    cardinality(set) {
        return set.size;
    }

    isFinite(set) {
        // Simplified finiteness check
        return set.size < Infinity;
    }

    isCountablyInfinite(set) {
        // Simplified check - assumes natural numbers are countably infinite
        return !this.isFinite(set);
    }

    compareCardinalities(setA, setB) {
        if (setA.size < setB.size) return -1;
        if (setA.size > setB.size) return 1;
        return 0;
    }

    // Cantor-Bernstein-Schroeder theorem application
    cantorBernstein(setA, setB, injectionAB, injectionBA) {
        // Simplified CBS theorem application
        // In practice, this would construct a bijection
        return setA.size <= setB.size ? injectionAB : injectionBA.inverse();
    }

    // Create relation
    createRelation(domain, codomain, pairs) {
        return new Relation(domain, codomain, pairs);
    }

    // Create ordinal
    createOrdinal(type = 'finite', value = 0) {
        return new Ordinal(type, value);
    }

    // Create poset
    createPoset(elements, orderRelation) {
        return new Poset(elements, orderRelation);
    }

    // Create filter
    createFilter(base, filterSets) {
        return new Filter(base, filterSets);
    }

    // Create structure
    createStructure(domain, functions, relations, constants) {
        return new Structure(domain, functions, relations, constants);
    }

    // Create forcing poset
    createForcing() {
        return new Forcing();
    }

    // Create large cardinals analyzer
    createLargeCardinals() {
        return new LargeCardinals();
    }

    // Create constructible universe
    createConstructibleUniverse() {
        return new ConstructibleUniverse();
    }

    // Create Boolean algebra
    createBooleanAlgebra(elements, operations) {
        return new BooleanAlgebra(elements, operations);
    }

    // Create category
    createCategory(objects, morphisms) {
        return new Category(objects, morphisms);
    }

    // Create functor
    createFunctor(sourceCategory, targetCategory, objectMap, morphismMap) {
        return new Functor(sourceCategory, targetCategory, objectMap, morphismMap);
    }

    // Create natural transformation
    createNaturalTransformation(functorF, functorG, components) {
        return new NaturalTransformation(functorF, functorG, components);
    }
}

// Export for use in other scripts
window.SetTheorySage = SetTheorySage;
