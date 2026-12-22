import type { Chapter } from '../types';

export const MATH_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'math-01',
    number: '01',
    slug: 'numbers-induction-modular',
    part: 'Number & Algebra',
    domain: 'Arithmetic & Foundations',
    title: 'Numbers, Induction & Modular Arithmetic',
    subtitle: 'Peano axioms, number system extensions, proof by induction, and clockwork congruence.',
    summary: 'Construction of $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R} \\subset \\mathbb{C}$, well-ordering, and modular rings.',
    readTime: '7 min read',
    sections: [
      {
        id: 'number-hierarchy',
        title: 'Extending Number Systems to Close Operations',
        paragraphs: [
          'Each classical extension of the number system removes an algebraic obstruction. Natural numbers $\\mathbb{N}$ close under addition and multiplication, yet subtraction fails—motivating integers $\\mathbb{Z}$. Division by non-zero integers fails inside $\\mathbb{Z}$—motivating rationals $\\mathbb{Q}$.',
          'Cauchy sequences and Dedekind cuts fill the irrational gaps of $\\mathbb{Q}$ to form the complete ordered field $\\mathbb{R}$. Finally, adjoining $i = \\sqrt{-1}$ yields $\\mathbb{C}$, where every non-constant polynomial splits completely into linear factors (Fundamental Theorem of Algebra).'
        ],
        comparison: {
          heading: 'Tower of Classical Number Systems',
          columns: ['Set', 'Obstruction Resolved', 'Key Property Lost or Gained'],
          rows: [
            ['$\\mathbb{N} \\to \\mathbb{Z}$', 'Solving $x + a = b$ for $a > b$', 'Gains additive inverses; loses least element'],
            ['$\\mathbb{Z} \\to \\mathbb{Q}$', 'Solving $ax = b$ ($a \\neq 0$)', 'Gains multiplicative inverses; dense yet incomplete'],
            ['$\\mathbb{Q} \\to \\mathbb{R}$', 'Limits of Cauchy sequences, $\\sqrt{2}$', 'Gains least-upper-bound completeness; uncountable'],
            ['$\\mathbb{R} \\to \\mathbb{C}$', 'Solving $x^2 + 1 = 0$', 'Algebraically closed; loses total ordering'],
          ],
        },
      },
      {
        id: 'peano-induction',
        title: 'Peano Axioms and Mathematical Induction',
        paragraphs: [
          'Mathematical induction mirrors the structure of the natural numbers themselves: if a property $P(n)$ holds at the base case $n = 0$ and $P(k) \\implies P(k+1)$ holds for all $k \\in \\mathbb{N}$, then $P(n)$ holds universally. Strong induction allows assuming $P(0), P(1), \\dots, P(k)$ simultaneously—essential for proving prime factorization.',
          'Induction is logically equivalent to the Well-Ordering Principle: every non-empty subset of $\\mathbb{N}$ contains a least element. Infinite-descent proofs invert induction to rule out solutions (e.g., irrationality of $\\sqrt{2}$).'
        ],
        principle: {
          label: 'Principle of Induction',
          statement: '$$\\bigl(P(0) \\land \\forall k\\,(P(k) \\to P(k+1))\\bigr) \\implies \\forall n \\in \\mathbb{N}\\, P(n)$$',
        },
      },
      {
        id: 'modular-arithmetic',
        title: 'Congruence and Modular Arithmetic',
        paragraphs: [
          'Modular arithmetic wraps $\\mathbb{Z}$ around a circle of size $n$: we write $a \\equiv b \\pmod n$ iff $n \\mid (a - b)$. Because congruence respects addition and multiplication, residue classes form the finite ring $\\mathbb{Z}/n\\mathbb{Z}$.',
          'Division modulo $n$ works uniquely iff $\\gcd(a, n) = 1$, computed via the extended Euclidean algorithm ($ax + ny = \\gcd(a, n)$). When $n = p$ is prime, every non-zero residue is invertible—making $\\mathbb{Z}/p\\mathbb{Z}$ a finite field supporting error-correcting codes and public-key cryptography.'
        ],
        keyPoints: [
          { term: 'Well-Ordering Principle', detail: 'Every non-empty subset of $\\mathbb{N}$ possesses a smallest member; equivalent to mathematical induction.' },
          { term: 'Modular Inverse', detail: 'An integer $a^{-1} \\pmod n$ satisfying $aa^{-1} \\equiv 1 \\pmod n$ exists precisely when $\\gcd(a, n) = 1$.' },
          { term: 'Chinese Remainder Theorem', detail: 'For pairwise coprime moduli $n_1, \\dots, n_k$, simultaneous congruences admit a unique solution modulo $\\prod n_i$.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Euclid', years: 'c. 300 BCE', contribution: 'Recorded the Euclidean GCD algorithm and proved infinitude of primes.' },
      { name: 'Carl Friedrich Gauss', years: '1777–1855', contribution: 'Systematized modular congruence notation in Disquisitiones Arithmeticae (1801).' },
      { name: 'Giuseppe Peano', years: '1858–1932', contribution: 'Axiomatized the natural numbers using successor and induction.' },
    ],
    coreTerms: ['Well-Ordering Principle', 'Mathematical Induction', 'Modular Inverse', 'Chinese Remainder Theorem', 'Algebraic Closure', 'Dedekind Cut'],
    takeaways: [
      'Extending $\\mathbb{N} \\to \\mathbb{Z} \\to \\mathbb{Q} \\to \\mathbb{R} \\to \\mathbb{C}$ resolves successive equation-solving gaps, sacrificing total order to gain algebraic closure in $\\mathbb{C}$.',
      'Induction, strong induction, and well-ordering are three views of the exact same structural axiom of $\\mathbb{N}$.',
      'Modular inverses exist iff $\\gcd(a, n) = 1$, turning prime moduli $\\mathbb{Z}/p\\mathbb{Z}$ into finite fields.',
    ],
  },
  {
    id: 'math-02',
    number: '02',
    slug: 'number-theory-primes',
    part: 'Number & Algebra',
    domain: 'Number Theory',
    title: 'Number Theory, Primes & Diophantine Equations',
    subtitle: 'Unique factorization, distribution of primes, Euler’s totient, and modular exponentiation.',
    summary: 'Fundamental theorem of arithmetic, Prime Number Theorem, Fermat–Euler theorems, and Diophantine geometry.',
    readTime: '8 min read',
    relatedModel: 'prime-sieve',
    sections: [
      {
        id: 'primes-fta',
        title: 'Primes as the Multiplicative Atoms of Integers',
        paragraphs: [
          'The Fundamental Theorem of Arithmetic guarantees every integer $n > 1$ factors uniquely (up to order) into prime powers $n = p_1^{a_1} p_2^{a_2} \\cdots p_k^{a_k}$. Euclid’s proof of infinitely many primes multiplies any finite list and adds $1$, exposing a prime factor outside the list.',
          'Crucially, unique factorization is not automatic in general number rings: inside $\\mathbb{Z}[\\sqrt{-5}]$, $6 = 2 \\cdot 3 = (1+\\sqrt{-5})(1-\\sqrt{-5})$ admits two distinct factorizations—motivating Richard Dedekind’s invention of ideals.'
        ],
        keyPoints: [
          { term: 'Fundamental Theorem of Arithmetic', detail: 'Every integer $n \\ge 2$ decomposes uniquely into a product of prime powers.' },
          { term: 'Prime Number Theorem', detail: 'The count $\\pi(x)$ of primes $\\le x$ satisfies $\\pi(x) \\sim x / \\ln x$ as $x \\to \\infty$.' },
          { term: 'Riemann Hypothesis', detail: 'Open millennium problem locating all non-trivial zeros of $\\zeta(s)$ on $\\mathrm{Re}(s) = \\frac{1}{2}$, yielding tightest prime-error bounds.' },
        ],
      },
      {
        id: 'fermat-euler',
        title: 'Fermat’s Little Theorem, Euler’s Totient, and RSA',
        paragraphs: [
          'Euler’s totient function $\\varphi(n)$ counts integers in $\\{1, \\dots, n\\}$ coprime to $n$. Euler’s theorem states that whenever $\\gcd(a, n) = 1$, $a^{\\varphi(n)} \\equiv 1 \\pmod n$. For prime $p$, $\\varphi(p) = p - 1$, yielding Fermat’s Little Theorem: $a^{p-1} \\equiv 1 \\pmod p$.',
          'This asymmetry powers RSA cryptography: multiplying two large primes $p, q$ takes microseconds, yet recovering $\\varphi(pq) = (p-1)(q-1)$ without knowing the factors remains intractable classically—allowing encryption exponents $e$ and private inverses $d \\equiv e^{-1} \\pmod{\\varphi(pq)}$.'
        ],
        principle: {
          label: 'Euler’s Totient Theorem',
          statement: '$$\\gcd(a, n) = 1 \\implies a^{\\varphi(n)} \\equiv 1 \\pmod n$$',
        },
      },
      {
        id: 'diophantine-elliptic',
        title: 'Diophantine Equations and Arithmetic Geometry',
        paragraphs: [
          'Diophantine equations seek integer or rational solutions to polynomial equations. Linear ones ($ax + by = c$) are solved completely by Bézout’s identity; quadratic ones like $x^2 + y^2 = z^2$ yield infinitely many Pythagorean triples. Beyond degree 2, complexity erupts: Hilbert’s tenth problem proved no general algorithm exists to decide arbitrary Diophantine solvability (Matiyasevich, 1970).',
          'Fermat’s Last Theorem ($x^n + y^n = z^n$ has no positive integer solutions for $n \\ge 3$) resisted for 358 years until Andrew Wiles (1994) linked it to modularity of elliptic curves—demonstrating how modern number theory fuses algebra, geometry, and complex analysis.'
        ],
        comparison: {
          heading: 'Classical Diophantine Milestones',
          columns: ['Equation', 'Solution Status', 'Core Tool'],
          rows: [
            ['$ax + by = c$', 'Solvable iff $\\gcd(a,b) \\mid c$', 'Extended Euclidean algorithm'],
            ['$x^2 + y^2 = z^2$', 'Infinitely many primitives', 'Parametrization $(m^2-n^2, 2mn, m^2+n^2)$'],
            ['$x^n + y^n = z^n$ ($n \\ge 3$)', 'No positive integer solutions', 'Modular forms & elliptic curves (Wiles)'],
            ['General $P(x_1,\\dots,x_k)=0$', 'Undecidable', 'MRDP theorem (1970)'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Leonhard Euler', years: '1707–1783', contribution: 'Introduced $\\varphi(n)$, Euler product for $\\zeta(s)$, and proved Fermat–Euler theorems.' },
      { name: 'Bernhard Riemann', years: '1826–1866', contribution: 'Connected prime distribution explicitly to complex zeros of the zeta function.' },
      { name: 'Andrew Wiles', years: '1953–', contribution: 'Proved modularity of semistable elliptic curves, settling Fermat’s Last Theorem.' },
    ],
    coreTerms: ['Fundamental Theorem of Arithmetic', 'Prime Number Theorem', 'Euler’s Totient', 'Riemann Hypothesis', 'Diophantine Equation', 'Bézout’s Identity'],
    takeaways: [
      'Primes thin out predictably on average ($\\sim x / \\ln x$), while their fine-scale error term encodes the Riemann Hypothesis.',
      'Euler’s theorem turns modular exponentiation into a fast one-way trapdoor underpinning RSA encryption.',
      'Integer solutions to polynomial equations become rapidly undecidable in full generality.',
    ],
  },
  {
    id: 'math-03',
    number: '04',
    slug: 'abstract-algebra',
    part: 'Number & Algebra',
    domain: 'Abstract Algebra',
    title: 'Abstract Algebra: Groups, Rings & Fields',
    subtitle: 'Symmetry formalized: axioms, subgroups, quotients, homomorphisms, and Galois theory.',
    summary: 'Groups, Lagrange’s theorem, normal subgroups, rings, ideals, fields, and solvability by radicals.',
    readTime: '9 min read',
    sections: [
      {
        id: 'groups-and-symmetry',
        title: 'Groups as the Algebra of Symmetry',
        paragraphs: [
          'A group $(G, \\cdot)$ is a set with a single associative binary operation, an identity element $e$, and inverses for every element. Dropping concrete numbers reveals shared structure across integer addition, rigid rotations of a polyhedron, invertible matrices, and permutations.',
          'Lagrange’s theorem shows that for any finite group $G$, the order of every subgroup $H \\le G$ divides $|G|$. This single divisibility law proves Fermat’s Little Theorem, classifies small groups immediately, and governs symmetry orbits in chemistry and physics.'
        ],
        principle: {
          label: 'Lagrange’s Theorem',
          statement: '$$H \\le G \\text{ (finite)} \\implies |H| \\mid |G| \\quad \\text{and} \\quad [G:H] = \\frac{|G|}{|H|}$$',
        },
        keyPoints: [
          { term: 'Homomorphism', detail: 'Structure-preserving map $f: G \\to H$ satisfying $f(ab) = f(a)f(b)$; its kernel is always a normal subgroup.' },
          { term: 'Quotient Group', detail: 'When $N \\trianglelefteq G$ is normal ($gNg^{-1} = N$), cosets $G/N$ inherit a well-defined group operation.' },
          { term: 'First Isomorphism Theorem', detail: 'For any homomorphism $f: G \\to H$, $G / \\ker(f) \\cong \\mathrm{im}(f)$—algebra’s central factorization law.' },
        ],
      },
      {
        id: 'rings-and-fields',
        title: 'Rings, Ideals, and Finite Fields',
        paragraphs: [
          'Rings add a second operation: an abelian group under $+$ paired with associative multiplication distributing over $+$. Polynomials $k[x]$, square matrices $M_n(\\mathbb{R})$, and integers $\\mathbb{Z}$ are rings. Ideals replace normal subgroups so quotient rings $R/I$ stay well-defined.',
          'A field is a commutative ring where every non-zero element has a multiplicative inverse—giving full arithmetic ($+, -, \\times, \\div$). Finite fields $\\mathbb{F}_{p^n}$ exist strictly for prime powers $p^n$ and are unique up to isomorphism, powering AES cryptography and Reed–Solomon error correction.'
        ],
        comparison: {
          heading: 'Hierarchy of Algebraic Structures',
          columns: ['Structure', 'Operations & Axioms', 'Canonical Examples'],
          rows: [
            ['Monoid', 'Associative $+/\\cdot$ with identity', 'Strings under concatenation, $(\\mathbb{N}, +)$'],
            ['Group', 'Monoid + inverses', 'Permutations $S_n$, rotations $\\mathrm{SO}(3)$'],
            ['Ring', 'Abelian $(R,+)$ + distributive mult.', '$\\mathbb{Z}$, polynomials $k[x]$, matrices $M_n(\\mathbb{R})$'],
            ['Field', 'Commutative ring + non-zero inverses', '$\\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$, finite fields $\\mathbb{F}_{p^n}$'],
          ],
        },
      },
      {
        id: 'galois-theory',
        title: 'Galois Theory and the Unsolvable Quintic',
        paragraphs: [
          'Évariste Galois (1811–1832) resolved a centuries-old mystery by attaching a finite symmetry group $\\mathrm{Gal}(E/F)$ of root permutations to every polynomial equation. A polynomial is solvable by radicals ($+, -, \\times, \\div, \\sqrt[n]{\\cdot}$) iff its Galois group is solvable (decomposes into abelian layers).',
          'For degrees $2, 3, 4$, symmetric groups $S_n$ are solvable—giving quadratic, cubic, and quartic formulas. Starting at degree $5$, the alternating group $A_5$ is non-abelian and simple, proving no general quintic radical formula exists (Abel–Ruffini theorem).'
        ],
        keyPoints: [
          { term: 'Normal Subgroup', detail: 'Subgroup invariant under conjugation ($gNg^{-1} = N$), ensuring coset multiplication does not depend on representatives.' },
          { term: 'Galois Group', detail: 'Group of field automorphisms fixing a base field $F$ while permuting roots of a polynomial.' },
          { term: 'Noether’s Theorem Bridge', detail: 'Continuous symmetry groups (Lie groups) correspond directly to conserved physical quantities (momentum, energy, charge).' },
        ],
      },
    ],
    thinkers: [
      { name: 'Évariste Galois', years: '1811–1832', contribution: 'Linked field extensions to permutation groups, explaining radical solvability.' },
      { name: 'Emmy Noether', years: '1882–1935', contribution: 'Rebuilt abstract algebra around rings, ideals, and modules; linked symmetries to conservation laws.' },
    ],
    coreTerms: ['Lagrange’s Theorem', 'Homomorphism', 'Quotient Group', 'Normal Subgroup', 'First Isomorphism Theorem', 'Galois Group'],
    takeaways: [
      'Abstract algebra captures identical symmetry rules across numbers, geometry, matrices, and permutations.',
      'The First Isomorphism Theorem ($G/\\ker f \\cong \\mathrm{im}\\,f$) unifies quotients across groups, rings, and vector spaces.',
      'No general quintic formula exists because $A_5$ refuses to factor into abelian symmetry layers.',
    ],
  },
  {
    id: 'math-04',
    number: '03',
    slug: 'linear-algebra-spectral',
    part: 'Number & Algebra',
    domain: 'Linear Algebra',
    title: 'Linear Algebra, Matrices & Spectral Theory',
    subtitle: 'Vector spaces, linear transformations, determinants, eigenvalues, and SVD.',
    summary: 'Basis and rank-nullity, change of basis, spectral theorem, singular value decomposition, and projections.',
    readTime: '9 min read',
    relatedModel: 'matrix-transform',
    sections: [
      {
        id: 'vector-spaces-maps',
        title: 'Vector Spaces, Bases, and Rank–Nullity',
        paragraphs: [
          'A vector space $V$ over a field $F$ supports linear combinations $\\alpha u + \\beta v$. Matrices are not merely grids of numbers: each $m \\times n$ matrix encodes a linear transformation $T: F^n \\to F^m$ once input and output bases are chosen. Matrix multiplication is simply composition of linear maps.',
          'The Rank–Nullity theorem locks together the dimensions of what a map preserves and what it collapses: $\\dim(\\mathrm{im}\\,T) + \\dim(\\ker T) = \\dim(V)$. A square matrix is invertible iff $\\ker(T) = \\{0\\}$, equivalently $\\det(A) \\neq 0$.'
        ],
        principle: {
          label: 'Rank–Nullity Theorem',
          statement: '$$\\operatorname{rank}(A) + \\operatorname{nullity}(A) = n \\qquad (A \\in F^{m \\times n})$$',
        },
        keyPoints: [
          { term: 'Determinant', detail: 'Signed volume-scaling factor of a linear map; zero iff the transformation flattens space onto a lower dimension.' },
          { term: 'Basis & Dimension', detail: 'Minimal spanning (linearly independent) set; every basis of a vector space shares the exact same cardinality.' },
        ],
      },
      {
        id: 'eigenvalues-spectral',
        title: 'Eigenvalues, Eigenvectors, and the Spectral Theorem',
        paragraphs: [
          'Most directions rotate under a linear map; eigenvectors $v \\neq 0$ remain purely on their own span, scaled by an eigenvalue $\\lambda$: $Av = \\lambda v$. Finding $\\lambda$ solves the characteristic polynomial $\\det(A - \\lambda I) = 0$.',
          'For real symmetric (or complex Hermitian) matrices, the Spectral Theorem guarantees an orthonormal basis of eigenvectors with purely real eigenvalues: $A = Q \\Lambda Q^\\top$. In these coordinates, coupled differential equations, covariance ellipses, and quantum observables decouple into independent 1D scalings.'
        ],
        keyPoints: [
          { term: 'Eigenvalue Equation', detail: '$Av = \\lambda v$ isolates invariant axes whose direction survives repeated application $A^k v = \\lambda^k v$.' },
          { term: 'Spectral Theorem', detail: 'Every real symmetric matrix orthogonally diagonalizes as $A = Q\\Lambda Q^\\top$ with real eigenvalues.' },
          { term: 'Positive Definite', detail: 'Symmetric matrices with all $\\lambda_i > 0$ satisfy $x^\\top A x > 0$, defining valid inner products and strict convex bowls.' },
        ],
      },
      {
        id: 'svd-and-projections',
        title: 'Singular Value Decomposition and Least Squares',
        paragraphs: [
          'Rectangular or non-diagonalizable matrices still yield a universal geometric factorization: Singular Value Decomposition (SVD), $A = U \\Sigma V^\\top$. Every matrix performs just three moves—an orthogonal rotation/reflection ($V^\\top$), axis-aligned stretching by non-negative singular values $\\sigma_i$ ($\\Sigma$), and a final orthogonal rotation ($U$).',
          'Truncating SVD to the top $k$ singular values produces the optimal low-rank approximation in both spectral and Frobenius norms (Eckart–Young theorem), powering PCA, image compression, recommender systems, and pseudoinverses for overdetermined least squares.'
        ],
        comparison: {
          heading: 'Core Matrix Factorizations',
          columns: ['Factorization', 'Applies To', 'Geometric / Practical Role'],
          rows: [
            ['$A = LU$', 'Square matrices', 'Gaussian elimination cached for fast repeated solves'],
            ['$A = QR$', 'Full column-rank matrices', 'Orthonormal basis (Gram–Schmidt), stable least squares'],
            ['$A = Q\\Lambda Q^\\top$', 'Symmetric / Hermitian', 'Decouples principal axes, covariance, vibrations'],
            ['$A = U\\Sigma V^\\top$', 'Every $m \\times n$ matrix', 'Universal rotation–stretch–rotation, PCA, rank truncation'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Arthur Cayley', years: '1821–1895', contribution: 'Defined matrix algebra and co-proved the Cayley–Hamilton theorem.' },
      { name: 'Eugenio Beltrami & Camille Jordan', years: '1835–1922', contribution: 'Independently established singular value decomposition for bilinear forms.' },
    ],
    coreTerms: ['Rank–Nullity Theorem', 'Determinant', 'Eigenvalue Equation', 'Spectral Theorem', 'Singular Value Decomposition', 'Positive Definite'],
    takeaways: [
      'Matrices represent coordinate-dependent linear maps; multiplication equals composition.',
      'The determinant tracks signed volume scaling—hitting zero exactly when space collapses and invertibility vanishes.',
      'SVD reveals that every linear transformation, rectangular or square, is a rotation, an axis stretch, and another rotation.',
    ],
  },
  {
    id: 'math-05',
    number: '05',
    slug: 'geometry-euclidean-curved',
    part: 'Geometry & Topology',
    domain: 'Geometry',
    title: 'Euclidean, Non-Euclidean & Differential Geometry',
    subtitle: 'Axioms, the parallel postulate, curved spaces, Gaussian curvature, and Riemannian manifolds.',
    summary: 'Euclid’s fifth postulate, hyperbolic and spherical geometry, projective duality, and intrinsic curvature.',
    readTime: '7 min read',
    sections: [
      {
        id: 'parallel-postulate',
        title: 'Breaking the Parallel Postulate',
        paragraphs: [
          'For two millennia geometers tried to deduce Euclid’s fifth (parallel) postulate from the first four. In the 1820s–1830s, Lobachevsky, Bolyai, and Gauss realized it is independent—consistent alternatives yield radically different yet equally coherent geometries.',
          'Spherical (elliptic) geometry gives zero parallels through an external point and triangle angle sums $> 180^\\circ$. Hyperbolic geometry gives infinitely many parallels and angle sums $< 180^\\circ$. Changing curvature changes the global relationship between circumference and radius.'
        ],
        comparison: {
          heading: 'Three Constant-Curvature Geometries',
          columns: ['Geometry', 'Gaussian Curvature $K$', 'Triangle Angle Sum'],
          rows: [
            ['Spherical (Elliptic)', '$K > 0$', '$> \\pi$ (excess proportional to area)'],
            ['Euclidean (Flat)', '$K = 0$', '$= \\pi$ ($180^\\circ$)'],
            ['Hyperbolic', '$K < 0$', '$< \\pi$ (defect proportional to area)'],
          ],
        },
      },
      {
        id: 'intrinsic-curvature',
        title: 'Gauss’s Theorema Egregium and Intrinsic Curvature',
        paragraphs: [
          'Gauss discovered that curvature $K = \\kappa_1 \\kappa_2$ is intrinsic: two-dimensional ants confined inside a surface can measure $K$ purely by drawing triangles and circles without ever seeing a third ambient dimension. A cylinder has $K = 0$ because a flat sheet rolls into it without stretching; a sphere has $K = 1/R^2 > 0$, making distortion-free flat world maps mathematically impossible.',
          'Gauss–Bonnet links local geometry straight to global topology: integrating $K$ over any closed compact orientable surface always equals $2\\pi \\chi$, where $\\chi = V - E + F$ is the Euler characteristic!'
        ],
        principle: {
          label: 'Gauss–Bonnet Theorem',
          statement: '$$\\int_M K\\, dA = 2\\pi \\chi(M)$$',
        },
        keyPoints: [
          { term: 'Theorema Egregium', detail: 'Gaussian curvature depends solely on the surface’s metric tensor (distances along the surface), not its embedding in 3D space.' },
          { term: 'Geodesic', detail: 'Locally shortest/straightest curve on a curved manifold (great circles on a sphere; light rays in spacetime).' },
        ],
      },
      {
        id: 'riemannian-and-projective',
        title: 'Projective and Riemannian Geometry',
        paragraphs: [
          'Analytic geometry (Descartes) fused figures with polynomial equations; projective geometry added "points at infinity" where parallel lines meet, restoring perfect duality between points and lines and anchoring perspective art and computer graphics (homogeneous coordinates).',
          'Riemann generalized intrinsic geometry to arbitrary dimensions via a smoothly varying metric tensor $g_{ij}(x)$ measuring inner products in every tangent space—providing the exact mathematical stage for Einstein’s general relativity.'
        ],
        keyPoints: [
          { term: 'Metric Tensor', detail: 'Position-dependent symmetric positive-definite bilinear form $g_{ij}(x)$ determining lengths, angles, and volumes on manifolds.' },
          { term: 'Projective Geometry', detail: 'Extends Euclidean space with points at infinity so parallel lines intersect and perspective projections remain linear.' },
          { term: 'Parallel Postulate', detail: 'Euclid’s fifth axiom asserting a unique parallel line exists through any point off a given line.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Carl Friedrich Gauss', years: '1777–1855', contribution: 'Proved Gaussian curvature is an intrinsic invariant of surfaces.' },
      { name: 'Nikolai Lobachevsky & János Bolyai', years: '1792–1860', contribution: 'Independently published coherent hyperbolic geometry rejecting the parallel postulate.' },
      { name: 'Bernhard Riemann', years: '1826–1866', contribution: 'Defined curved $n$-dimensional manifolds and metric tensors.' },
    ],
    coreTerms: ['Parallel Postulate', 'Theorema Egregium', 'Geodesic', 'Metric Tensor', 'Projective Geometry', 'Gauss–Bonnet Theorem'],
    takeaways: [
      'Euclid’s parallel postulate is optional; varying curvature produces flat, spherical, and hyperbolic worlds.',
      'Curvature is intrinsic to a surface’s distance rule—explaining why flat maps of Earth must always distort either area or angles.',
      'Gauss–Bonnet ties smooth local curvature directly to integer topological invariants ($\\chi$).',
    ],
  },
  {
    id: 'math-06',
    number: '06',
    slug: 'topology-manifolds-invariants',
    part: 'Geometry & Topology',
    domain: 'Topology',
    title: 'Topology, Manifolds & Invariants',
    subtitle: 'Continuity without distance, compactness, connectedness, Euler characteristic, and homotopy.',
    summary: 'Open sets, homeomorphisms, compactness, fundamental group $\\pi_1$, and classification of surfaces.',
    readTime: '8 min read',
    sections: [
      {
        id: 'open-sets-homeomorphism',
        title: 'Abstracting Continuity With Open Sets',
        paragraphs: [
          'Topology strips geometry down to properties surviving continuous deformation (stretching, bending, twisting—never tearing or gluing). A topological space $(X, \\tau)$ specifies a family of open sets closed under arbitrary unions and finite intersections. A map $f: X \\to Y$ is continuous iff the preimage of every open set in $Y$ is open in $X$.',
          'Two spaces are homeomorphic ($X \\cong Y$) if there is a continuous bijection with a continuous inverse. A coffee mug with one handle and a solid torus both have a single hole and are homeomorphic, whereas a sphere and a torus are not.'
        ],
        keyPoints: [
          { term: 'Homeomorphism', detail: 'Continuous bijection with continuous inverse; equivalence relation defining "same shape" up to elastic deformation.' },
          { term: 'Compactness', detail: 'Every open cover admits a finite subcover (in $\\mathbb{R}^n$, equivalent to closed and bounded by Heine–Borel). Guarantees extreme values exist.' },
          { term: 'Connectedness', detail: 'Space cannot be partitioned into two disjoint non-empty open sets; generalizes the Intermediate Value Theorem.' },
        ],
      },
      {
        id: 'algebraic-invariants',
        title: 'Topological Invariants and the Fundamental Group',
        paragraphs: [
          'To prove two spaces are *not* homeomorphic, topologists compute invariants preserved under every homeomorphism. The simplest is the Euler characteristic $\\chi = V - E + F$: every convex polyhedron satisfies $\\chi = 2$, while a torus yields $\\chi = 0$.',
          'Algebraic topology assigns groups to spaces. The fundamental group $\\pi_1(X, x_0)$ consists of loops starting and ending at $x_0$ up to continuous deformation (homotopy): $\\pi_1(S^2) = 0$ (every loop contracts to a point), whereas $\\pi_1(S^1) \\cong \\mathbb{Z}$ counts signed winding numbers.'
        ],
        principle: {
          label: 'Classification of Compact Orientable Surfaces',
          statement: '$$\\chi(\\Sigma_g) = 2 - 2g \\qquad (g = \\text{number of handles / genus})$$',
        },
      },
      {
        id: 'manifolds-poincare',
        title: 'Manifolds and the Poincaré Conjecture',
        paragraphs: [
          'An $n$-manifold looks locally like flat Euclidean space $\\mathbb{R}^n$ around every point, yet may curve globally into spheres, tori, or Klein bottles. Smooth manifolds let calculus operate globally via overlapping coordinate charts.',
          'Henri Poincaré asked in 1904 whether every closed, simply connected ($\\pi_1 = 0$) 3-manifold must be homeomorphic to the 3-sphere $S^3$. Grigori Perelman proved this in 2003 using Richard Hamilton’s Ricci flow with surgery—showing geometric PDEs can classify topological spaces.'
        ],
        comparison: {
          heading: 'Signature Invariants of Classic Spaces',
          columns: ['Space', 'Euler Characteristic $\\chi$', 'Fundamental Group $\\pi_1$'],
          rows: [
            ['2-Sphere $S^2$', '$2$', 'Trivial $\\{0\\}$'],
            ['Circle $S^1$', '$0$', '$\\mathbb{Z}$ (winding number)'],
            ['Torus $T^2 = S^1 \\times S^1$', '$0$', '$\\mathbb{Z} \\times \\mathbb{Z}$'],
            ['Genus-$g$ Surface $\\Sigma_g$', '$2 - 2g$', '$2g$ generators, 1 commutator relation'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Leonhard Euler', years: '1707–1783', contribution: 'Introduced $\\chi = V - E + F$ and initiated topology via the Königsberg bridges problem.' },
      { name: 'Henri Poincaré', years: '1854–1912', contribution: 'Founded algebraic topology with homotopy groups and homology.' },
      { name: 'Grigori Perelman', years: '1966–', contribution: 'Proved the Poincaré and Geometrization conjectures via Ricci flow.' },
    ],
    coreTerms: ['Homeomorphism', 'Compactness', 'Connectedness', 'Euler Characteristic', 'Fundamental Group', 'Manifold'],
    takeaways: [
      'Topology captures continuity, limits, and holes purely via open sets—no ruler or distance metric needed.',
      'Algebraic invariants like $\\chi$ and $\\pi_1$ convert impossible geometric equivalence questions into tractable group comparisons.',
      'Every smooth manifold looks flat locally while potentially wrapping into nontrivial global topology.',
    ],
  },
];
