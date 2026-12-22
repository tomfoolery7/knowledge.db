import type { ChapterGuideMap } from '../depthHelper';

export const MATH_GUIDES: ChapterGuideMap = {
  'math-01': {
    fromScratch: [
      'Mathematics begins with counting ($1, 2, 3, \\dots$) and keeps inventing bigger number systems whenever an everyday question refuses to have an answer. Want to subtract $7$ from $3$? Invent negative numbers. Want to split $3$ apples among $4$ friends? Invent fractions. Want the exact diagonal length of a unit square ($\\sqrt{2}$)? Fill in the gaps with real numbers.',
      'Two big proof ideas power everything downstream: *induction* (toppling an infinite row of dominoes by pushing the first and guaranteeing each knocks over the next) and *modular arithmetic* (clock math, where numbers wrap around cleanly after hitting $n$—like $10 + 5 = 3$ on a 12-hour clock).'
    ],
    analogy: 'Think of modular arithmetic as an analog clock face: only the remainder after dividing by the clock size matters, so jumping forward 25 hours lands on the exact same hand position as jumping forward 1 hour.',
    workedExample: {
      title: 'Proving the Sum Formula by Induction + Clock Math Check',
      setup: 'Prove $1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$ for every integer $n \\ge 1$, then compute $7^{100} \\bmod 12$.',
      steps: [
        '**Base case ($n = 1$):** Left side is $1$; right side is $\\frac{1(2)}{2} = 1$. Matches.',
        '**Inductive step:** Assume $1 + \\dots + k = \\frac{k(k+1)}{2}$. Add $(k+1)$ to both sides: $\\frac{k(k+1)}{2} + (k+1) = (k+1)\\left(\\frac{k}{2}+1\\right) = \\frac{(k+1)(k+2)}{2}$. Domino $k$ knocks over domino $k+1$!',
        '**Clock math:** Compute $7^2 = 49 \\equiv 1 \\pmod{12}$ because $49 = 4 \\cdot 12 + 1$.',
        'Since $7^2$ acts like $1$ on a 12-hour clock, $7^{100} = (7^2)^{50} \\equiv 1^{50} = 1 \\pmod{12}$.'
      ],
      result: 'The sum formula holds for *all* $n \\ge 1$ forever, and $7^{100}$ leaves remainder $1$ when divided by $12$.'
    },
    deepDive: [
      'Formally, Peano arithmetic constructs $\\mathbb{N}$ from $0$ and a successor function $S(n)$ with the *second-order* induction axiom guaranteeing no stray disconnected chains exist. Constructing $\\mathbb{Z}$ as equivalence classes of pairs $(a,b)$ representing $a - b$, $\\mathbb{Q}$ as pairs $(p,q)$ with $q \\neq 0$, and $\\mathbb{R}$ as Cauchy sequences or Dedekind cuts ensures each extension inherits consistent ring/field laws without circularity.',
      'In $\\mathbb{Z}/n\\mathbb{Z}$, elements coprime to $n$ form the multiplicative group $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ of size $\\varphi(n)$. The Extended Euclidean Algorithm runs in $O(\\log \\min(a,n))$ steps to produce Bézout coefficients $ax + ny = \\gcd(a,n)$, immediately giving $a^{-1} \\equiv x \\pmod n$ whenever $\\gcd(a,n) = 1$.'
    ],
    commonPitfall: 'Forgetting to divide safely in modular arithmetic: $2x \\equiv 2y \\pmod 6$ does *not* imply $x \\equiv y \\pmod 6$ (check $x=0, y=3$)! You may cancel $a$ modulo $n$ only when $\\gcd(a, n) = 1$.',
    frontier: 'How do you extend number systems past $\\mathbb{C}$? Quaternions $\\mathbb{H}$ sacrifice commutativity ($ij = -ji$) to model 3D rotations, and octonions $\\mathbb{O}$ sacrifice associativity—after which Hurwitz’s theorem proves no further normed division algebras exist.'
  },
  'math-02': {
    fromScratch: [
      'A prime number is an integer greater than $1$ that cannot be broken into smaller whole-number factors (like $2, 3, 5, 7, 11$). Primes work like the chemical elements of arithmetic: every whole number breaks down into one *unique* recipe of primes multiplied together.',
      'Even though multiplying two huge primes takes a computer a fraction of a millisecond, finding those hidden prime factors from their product is staggeringly slow—an asymmetry that quietly protects online banking, messaging, and software signatures around the globe.'
    ],
    analogy: 'Multiplying two primes is like mixing two cans of paint into a new shade—effortless in one second. Factoring the product back into the exact original primes is like un-mixing the paint.',
    workedExample: {
      title: 'A Tiny End-to-End RSA Encryption Example',
      setup: 'Pick tiny primes $p = 5$ and $q = 11$, encrypt message $m = 3$, and decrypt it back.',
      steps: [
        'Compute public modulus $n = pq = 55$ and Euler’s totient $\\varphi(55) = (5-1)(11-1) = 40$.',
        'Choose public exponent $e = 3$ (coprime to $40$). Find private inverse $d$ with $3d \\equiv 1 \\pmod{40}$: since $3 \\cdot 27 = 81 \\equiv 1 \\pmod{40}$, $d = 27$.',
        '**Encrypt:** $c \\equiv m^e = 3^3 = 27 \\pmod{55}$.',
        '**Decrypt:** $c^d = 27^{27} \\pmod{55}$. Using Euler’s theorem and repeated squaring ($27^2 = 729 \\equiv 14$, $14^2 = 196 \\equiv 31$, $31^2 \\equiv 26$, etc., or split mod 5 and mod 11 via CRT: $27 \\equiv 2 \\pmod 5, 2^{27} \\equiv 2^3 = 8 \\equiv 3$; $27 \\equiv 5 \\pmod{11}, 5^{27} \\equiv 5^7 \\equiv 3$), we recover $m = 3$.'
      ],
      result: 'Original message $m = 3$ recovered exactly—anyone knowing only $(n=55, e=3)$ must factor $n$ to find $\\varphi(n)$ and $d$.'
    },
    deepDive: [
      'Why does the Prime Number Theorem give $\\pi(x) \\sim x/\\ln x$? Euler’s product identity $\\zeta(s) = \\sum_{n=1}^\\infty n^{-s} = \\prod_p (1 - p^{-s})^{-1}$ converts additive sums into multiplicative prime products. Analytic continuation of $\\zeta(s)$ into $\\mathbb{C}$ shows prime count fluctuations are governed by an explicit sum over non-trivial zeros $\\rho$ of $\\zeta(s)$; the Riemann Hypothesis ($\\mathrm{Re}(\\rho) = 1/2$) is equivalent to $|\\pi(x) - \\mathrm{li}(x)| = O(\\sqrt{x}\\ln x)$.',
      'In algebraic number theory, failure of unique factorization in rings like $\\mathbb{Z}[\\sqrt{-5}]$ is rescued by factoring *ideals* uniquely into prime ideals (Dedekind domains), with the class group measuring exactly how far unique element factorization fails.'
    ],
    commonPitfall: 'Thinking $1$ is prime. Excluding $1$ keeps prime factorization unique (otherwise $6 = 2 \\cdot 3 = 1 \\cdot 2 \\cdot 3 = 1^2 \\cdot 2 \\cdot 3$).',
    frontier: 'Shor’s quantum algorithm factors integers in polynomial time, motivating post-quantum number-theory cryptography built on hard lattice problems (Learning With Errors) and elliptic-curve isogenies.'
  },
  'math-04': {
    fromScratch: [
      'A vector is simply an arrow (or list of numbers) specifying a movement like "3 steps right, 2 steps up." A matrix is a machine that *transforms* every arrow in space at once—stretching, rotating, shearing, or flattening the entire coordinate grid while keeping straight lines straight and keeping the origin fixed.',
      'Eigenvalues and eigenvectors spot the special "backbone" directions of a matrix: arrows that do not swing off their line when transformed, only stretch or shrink. Almost every modern technology—3D graphics, GPS, audio compression, neural networks, quantum mechanics—runs on these transformations.'
    ],
    analogy: 'Put a printed grid on a stretchy rubber sheet and pull uniformly horizontally and vertically. Every diagonal line tilts slightly, *except* horizontal and vertical lines—those are the eigenvectors, and how much they lengthen are the eigenvalues.',
    workedExample: {
      title: 'Finding Eigenvalues & Eigenvectors of a Symmetric Matrix',
      setup: 'Find the principal stretch directions of $A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$.',
      steps: [
        'Solve $\\det(A - \\lambda I) = (3-\\lambda)^2 - 1 = 0$.',
        'Expand: $\\lambda^2 - 6\\lambda + 8 = (\\lambda - 4)(\\lambda - 2) = 0$, giving eigenvalues $\\lambda_1 = 4$ and $\\lambda_2 = 2$.',
        'For $\\lambda_1 = 4$: $(A - 4I)v = \\begin{pmatrix}-1 & 1\\\\ 1 & -1\\end{pmatrix}v = 0 \\implies v_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\1\\end{pmatrix}$ (diagonal stretched by $4\\times$).',
        'For $\\lambda_2 = 2$: $(A - 2I)v = \\begin{pmatrix}1 & 1\\\\ 1 & 1\\end{pmatrix}v = 0 \\implies v_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\-1\\end{pmatrix}$ (anti-diagonal stretched by $2\\times$). Notice $v_1 \\cdot v_2 = 0$—perpendicular!'
      ],
      result: '$A$ stretches space $4\\times$ along $y=x$ and $2\\times$ along $y=-x$, rotating an area element by factor $\\det(A) = 4 \\cdot 2 = 8$.'
    },
    deepDive: [
      'Not every square matrix diagonalizes over $\\mathbb{C}$ (shears like $\\begin{pmatrix}1 & 1\\\\ 0 & 1\\end{pmatrix}$ are *defective* and require Jordan normal form). However, *normal* matrices ($A^*A = AA^*$)—including real symmetric, skew-symmetric, orthogonal, and Hermitian/unitary matrices—always admit an orthonormal eigenbasis (Spectral Theorem).',
      'For arbitrary $m \\times n$ matrices, the SVD $A = U\\Sigma V^\\top$ exists unconditionally because $A^\\top A$ is symmetric positive semidefinite: its non-negative eigenvalues are $\\sigma_i^2$, its eigenvectors form $V$, and $u_i = Av_i/\\sigma_i$ forms $U$. Condition number $\\kappa(A) = \\sigma_{\\max}/\\sigma_{\\min}$ quantifies exact numerical sensitivity when solving $Ax = b$ on floating-point hardware.'
    ],
    commonPitfall: 'Assuming matrix multiplication commutes ($AB = BA$). Rotating a book 90° forward then 90° right leaves it in a completely different orientation than rotating right then forward!',
    frontier: 'Random matrix theory reveals that eigenvalues of giant noisy matrices obey universal laws (Wigner semicircle, Marchenko–Pastur), governing both heavy-atom energy levels and deep-learning generalization.'
  },
  'math-03': {
    fromScratch: [
      'Grade-school algebra solves for an unknown number $x$. *Abstract* algebra zooms out and asks: what rules make arithmetic work at all—even when the "objects" are not numbers, but rotations of a cube, shuffles of cards, or computer bits?',
      'A *group* is the simplest rulebook for symmetry: you can combine any two moves, there is a "do-nothing" move, and every move can be undone. *Rings* add a second combining rule (like addition plus multiplication), and *fields* add reliable division too.'
    ],
    analogy: 'Think of a Rubik’s Cube: every twist is an element, doing one twist after another combines them, leaving it alone is the identity, and twisting backwards is the inverse. You don’t need numbers to discover deep mathematical laws about those twists.',
    workedExample: {
      title: 'Why No Subgroup of Size 4 Can Exist in $S_3$',
      setup: 'Consider all $6$ symmetries of an equilateral triangle ($S_3$: identity, two rotations, three flips).',
      steps: [
        'Count the total group size: $|S_3| = 3! = 6$.',
        'List valid subgroups: $\\{e\\}$ (size 1), any single flip $\\{e, f\\}$ (size 2), all rotations $\\{e, r, r^2\\}$ (size 3), and all of $S_3$ (size 6).',
        'Apply Lagrange’s theorem: every subgroup splits $S_3$ into equal-sized disjoint cosets, so subgroup size $|H|$ must evenly divide $|G| = 6$.',
        'Since $4$ does not divide $6$ (nor does $5$), no subset of $4$ triangle symmetries can ever stay closed under combining and undoing moves.'
      ],
      result: 'Possible subgroup sizes are strictly the divisors of $6$: $\\{1, 2, 3, 6\\}$—no brute-force search needed!'
    },
    deepDive: [
      'The converse of Lagrange’s theorem is *false* ($A_4$ has order $12$ yet no subgroup of order $6$); Sylow’s theorems provide the exact partial converse for prime powers $p^k \\mid |G|$. The Classification of Finite Simple Groups (completed 2004, spanning >10,000 journal pages) decomposed every finite group into building blocks: cyclic $\\mathbb{Z}_p$, alternating $A_n$ ($n \\ge 5$), Lie-type groups, and 26 sporadic exceptions led by the Monster group.',
      'In commutative algebra, ideals formalize "sets that absorb multiplication." Maximal ideals produce fields ($R/\\mathfrak{m}$); prime ideals produce integral domains. Galois’s fundamental theorem gives an order-reversing bijection between intermediate fields $F \\subseteq K \\subseteq E$ and subgroups of $\\mathrm{Gal}(E/F)$—connecting solvability by radicals directly to whether $S_n$ has a subnormal series with abelian quotients.'
    ],
    commonPitfall: 'Thinking every subgroup is *normal* (able to form a quotient group). Left cosets $gH$ and right cosets $Hg$ only agree unconditionally in abelian groups; otherwise conjugation $gHg^{-1} = H$ must be checked.',
    frontier: 'Category theory abstracts one level further—replacing sets and elements with objects and structure-preserving arrows (functors, natural transformations)—unifying algebra, topology, logic, and functional programming.'
  },
  'math-05': {
    fromScratch: [
      'Flat tabletop geometry (Euclid) says the angles of every triangle add up to $180^\\circ$, and parallel lines stay the same distance apart forever. That feels obvious only because our everyday rooms are tiny compared to Earth’s curve.',
      'Draw a big triangle on a globe (say from the North Pole down to two points on the equator): it has *three* $90^\\circ$ angles—adding up to **$270^\\circ$**! On a saddle-shaped surface, triangles pinch inward and add up to *less* than $180^\\circ$. Differential geometry turns curvature into something you can measure at every single point with calculus.'
    ],
    analogy: 'Try wrapping a flat sheet of gift paper tightly around a basketball without creasing or tearing it—impossible! You can wrap it around a soup can cleanly because a can is flat *intrinsically* ($K = 0$), while a sphere is genuinely curved ($K > 0$).',
    workedExample: {
      title: 'Computing Spherical Excess on Earth',
      setup: 'Draw a triangle from the North Pole down to $(0^\\circ, 0^\\circ)$ and $(0^\\circ, 90^\\circ\\text{ E})$ on the equator of a sphere with radius $R$.',
      steps: [
        'Each meridian meets the equator at a right angle ($90^\\circ$), and $90^\\circ$ longitude separation puts a $90^\\circ$ angle at the North Pole too.',
        'Sum the angles: $90^\\circ + 90^\\circ + 90^\\circ = 270^\\circ$ ($\\frac{3\\pi}{2}$ radians).',
        'Spherical excess: $\\alpha + \\beta + \\gamma - \\pi = \\frac{\\pi}{2}$.',
        'Check Girard’s theorem / Gauss–Bonnet: triangle covers $\\frac{1}{8}$ of the sphere, so its area is $\\frac{1}{8}(4\\pi R^2) = \\frac{\\pi}{2} R^2$. With $K = 1/R^2$, $\\int K\\,dA = \\frac{1}{R^2}\\cdot \\frac{\\pi}{2}R^2 = \\frac{\\pi}{2}$!'
      ],
      result: 'Angle excess equals $\\int K\\,dA = \\pi/2$—local curvature adds up to global angle distortion.'
    },
    deepDive: [
      'On a Riemannian manifold $(M, g)$, distances along curves are $\\int \\sqrt{g_{ij}\\dot{x}^i\\dot{x}^j}\\,dt$. The *Levi-Civita connection* $\\nabla$ defines the unique torsion-free, metric-compatible derivative along curved spaces; *parallel transport* of a vector around an infinitesimal closed loop fails to return identically to itself precisely by the Riemann curvature tensor $R^i{}_{jkl}$.',
      'Contracting $R$ produces the Ricci tensor $R_{ij}$ (measuring volume distortion of geodesic balls) and scalar curvature $R$—feeding directly into Einstein’s field equations $R_{\\mu\\nu} - \\frac{1}{2}R g_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4} T_{\\mu\\nu}$. Meanwhile, hyperbolic geometry ($K = -1$) appears naturally in special relativity’s velocity space and modern network embeddings.'
    ],
    commonPitfall: 'Confusing *extrinsic* curvature (bending a sheet into a cylinder in 3D) with *intrinsic* curvature (changing shortest-path distances measured inside the surface). A cylinder has zero Gaussian curvature despite looking curved!',
    frontier: 'How does geometry behave when spaces have singularities or discrete graphs? Ollivier–Ricci curvature and optimal transport extend curvature straight into discrete networks and quantum gravity proposals.'
  },
  'math-06': {
    fromScratch: [
      'Topology is "rubber-sheet geometry": you are allowed to stretch, shrink, bend, and twist shapes however you want, as long as you never rip them apart or glue pieces together. Without rulers or angles, what survives? *Holes, connectedness, and boundaries.*',
      'That is why topologists joke they cannot tell a coffee mug from a donut: both have one single continuous hole, so you can smoothly mold clay from one into the other. A solid ball has zero holes, so it is fundamentally different.'
    ],
    analogy: 'A subway map is topological: it stretches river bends and shrinks city blocks freely because riders care only about *which stations connect to which*—never the exact street mileage.',
    workedExample: {
      title: 'Using Euler Characteristic to Prove a Soccer Ball Needs 12 Pentagons',
      setup: 'A standard soccer ball (truncated icosahedron) is covered only by pentagons ($5$ edges) and hexagons ($6$ edges), with exactly $3$ faces meeting at every vertex.',
      steps: [
        'Let $p$ be the number of pentagons and $h$ be the number of hexagons. Total faces: $F = p + h$.',
        'Every edge borders $2$ faces, so $2E = 5p + 6h$. Every vertex touches $3$ faces, so $3V = 5p + 6h$.',
        'Plug $V = (5p+6h)/3$ and $E = (5p+6h)/2$ into Euler’s sphere invariant $V - E + F = 2$.',
        'Compute: $\\left(\\frac{1}{3} - \\frac{1}{2}\\right)(5p + 6h) + (p + h) = -\\frac{5p+6h}{6} + \\frac{6p+6h}{6} = \\frac{p}{6} = 2 \\implies p = 12$!'
      ],
      result: 'Notice $h$ cancelled completely! *Any* sphere tiled by pentagons and hexagons (3 per vertex)—from soccer balls to carbon buckyballs ($C_{60}$)—must have **exactly 12 pentagons**.'
    },
    deepDive: [
      'Algebraic topology replaces impossible continuous-deformation tests with *functorial* algebraic invariants: homotopy groups $\\pi_n(X)$, singular homology $H_n(X; \\mathbb{Z})$ (counting $n$-dimensional voids via chain complexes where $\\partial^2 = 0$), and cohomology rings $H^*(X)$. Brouwer’s fixed-point theorem and the Hairy Ball Theorem follow in a few lines from $\\pi_1$ or Euler characteristics.',
      'Manifolds generalize surfaces to any dimension $n$, with smooth structures allowing differential calculus via atlases of transition maps. Remarkably, in dimension $4$, smoothness and topology diverge dramatically: $\\mathbb{R}^4$ admits *uncountably many* exotic smooth structures homeomorphic yet not diffeomorphic to standard $\\mathbb{R}^4$ (Donaldson, Freedman).'
    ],
    commonPitfall: 'Thinking two spaces with the same Euler characteristic must be homeomorphic. A sphere has $\\chi = 2$ and a real projective plane $\\mathbb{RP}^2$ has $\\chi = 1$, okay—but a torus $T^2$ and a Klein bottle *both* have $\\chi = 0$ even though one is orientable and the other is not!',
    frontier: 'Topological Data Analysis (persistent homology) tracks holes across varying distance scales in noisy real-world point clouds—from cancer genomics to materials science—while topological quantum computing braids anyons for fault tolerance.'
  },
  'math-07': {
    fromScratch: [
      'Most of real life changes continuously: a car speeds up, coffee cools down, profits climb and then dip. *Differential calculus* gives you a microscope for change—zooming so tightly into any smooth curve that it looks like a tiny straight ramp whose slope is the exact *instantaneous rate of change* (the derivative).',
      'Once you know the slope at every point, optimization becomes wonderfully simple: at the very top of a hill or the very bottom of a valley, the ground goes momentarily flat—meaning the derivative equals zero!'
    ],
    analogy: 'Your car’s odometer shows total distance traveled; your speedometer shows the derivative—how fast distance is changing at this exact instant.',
    workedExample: {
      title: 'Maximizing Fenced Area With a Fixed Length of Rope',
      setup: 'You have $100\\text{ m}$ of fencing to make a rectangular garden against a straight brick wall (so you only fence 3 sides). What dimensions maximize area?',
      steps: [
        'Let the two sides perpendicular to the wall each have length $x$, leaving the parallel side length $100 - 2x$.',
        'Area formula: $A(x) = x(100 - 2x) = 100x - 2x^2$ (for $0 \\le x \\le 50$).',
        'Take the derivative and set slope to zero: $A\'(x) = 100 - 4x = 0 \\implies x = 25\\text{ m}$.',
        'Check second derivative: $A\'\'(x) = -4 < 0$, confirming a true maximum (hilltop, not valley). Parallel side is $100 - 50 = 50\\text{ m}$.'
      ],
      result: 'A $25\\text{ m} \\times 50\\text{ m}$ rectangle yields the maximum possible area of $1{,}250\\text{ m}^2$.'
    },
    deepDive: [
      'The rigorous $\\varepsilon$-$\\delta$ definition of limit (Cauchy, Weierstrass) banished fuzzy "infinitesimals": $\\lim_{x\\to a} f(x) = L$ means for every target tolerance $\\varepsilon > 0$, some input radius $\\delta > 0$ guarantees $0 < |x-a| < \\delta \\implies |f(x)-L| < \\varepsilon$. Note that differentiability implies continuity, yet continuity does *not* imply differentiability—Weierstrass’s fractal function is continuous everywhere and differentiable nowhere.',
      'In $\\mathbb{R}^n$, the derivative becomes the Jacobian matrix $Df(x)$, the gradient $\\nabla f$ points along steepest ascent, and critical points $\\nabla f = 0$ are classified by eigenvalues of the Hessian matrix $H_f$ (all $>0$: local min; all $<0$: local max; mixed signs: saddle point). Under equality constraints $g(x)=0$, Lagrange multipliers ($\\nabla f = \\lambda \\nabla g$) force level curves to kiss tangentially; KKT conditions extend this to inequalities and convex optimization.'
    ],
    commonPitfall: 'Stopping after solving $f\'(x) = 0$ without checking *endpoints* or *second derivatives*. On $f(x) = x^3$ at $x=0$, $f\'(0) = 0$ is neither a max nor a min (an inflection point)!',
    frontier: 'High-dimensional non-convex optimization (training billion-parameter neural networks via stochastic gradient descent) succeeds remarkably often because saddle points—not bad local minima—dominate high-dimensional loss landscapes.'
  },
  'math-08': {
    fromScratch: [
      'If derivatives break a smooth motion down into tiny instantaneous speeds, *integrals* do the exact opposite: they add up millions of razor-thin slices to recover total distance, total area, total mass, or total probability.',
      'The miracle of calculus—the Fundamental Theorem—proves these two jobs are exact opposites of each other: summing infinitesimal changes from $a$ to $b$ depends solely on the antiderivative evaluated at the two endpoints, turning brutal area puzzles into quick algebra.'
    ],
    analogy: 'Think of measuring water poured into a tub: the derivative is the flow rate from the faucet at each second; the integral adds up every tiny drop to tell you how many gallons are sitting in the tub.',
    workedExample: {
      title: 'Finding Distance From a Varying Velocity Curve',
      setup: 'A rocket accelerates from rest so its speed is $v(t) = 3t^2\\text{ m/s}$. How far does it travel between $t = 1\\text{ s}$ and $t = 3\\text{ s}$?',
      steps: [
        'We need the area under $v(t) = 3t^2$ from $t = 1$ to $t = 3$: $\\int_1^3 3t^2\\,dt$.',
        'Find an antiderivative $F(t)$ whose derivative is $3t^2$: $F(t) = t^3$.',
        'Apply the Fundamental Theorem of Calculus: $F(3) - F(1) = 3^3 - 1^3$.',
        'Compute: $27 - 1 = 26\\text{ m}$.'
      ],
      result: 'Total displacement is exactly $26\\text{ m}$—zero thin rectangles required!'
    },
    deepDive: [
      'Riemann integration slices the domain ($x$-axis) into thin intervals and fails on wildly discontinuous functions like the Dirichlet indicator $\\mathbf{1}_{\\mathbb{Q}}(x)$. Henri Lebesgue revolutionized analysis by slicing the *range* ($y$-axis) instead via $\\sigma$-algebras and countably additive measures $\\mu$, unlocking the Dominated Convergence Theorem—making limit–integral swaps rigorous and anchoring modern probability theory ($L^p$ spaces).',
      'In higher dimensions, Green’s theorem, the Divergence Theorem, and classical Stokes’s theorem all collapse into one stunning identity on differential forms: **Generalized Stokes’s Theorem**, $\\int_M d\\omega = \\int_{\\partial M} \\omega$—meaning the net interior swirl/source across any region equals the total flow passing through its outer boundary.'
    ],
    commonPitfall: 'Forgetting signed area! $\\int_0^{2\\pi} \\sin(x)\\,dx = 0$ because the positive hump cancels the negative hump—if you want *total distance traveled* rather than net displacement, you must integrate $|v(t)|$.',
    frontier: 'Stochastic calculus (Itô integration) extends integrals to nowhere-differentiable Brownian motion paths, adding the famous $\\frac{1}{2}\\sigma^2 f\'\'(x)\\,dt$ correction term that underpins physics diffusion and Black–Scholes pricing.'
  },
  'math-09': {
    fromScratch: [
      'Real analysis puts calculus on bulletproof logical foundations (handling infinite series, tricky limits, and convergence). *Complex analysis* lets inputs and outputs include $i = \\sqrt{-1}$—and miraculously makes calculus far *simpler* and tighter.',
      '*Fourier analysis* works like a musical prism: any jagged audio wave, image, or stock signal can be rebuilt perfectly by adding together pure, smooth sine and cosine waves of different pitches and volumes.'
    ],
    analogy: 'Hearing a single piano chord and identifying the exact notes inside it is the Fourier transform—converting a messy time-graph into a crystal-clear ingredient list of frequencies.',
    workedExample: {
      title: 'Computing Euler’s Identity From Power Series',
      setup: 'Derive $e^{i\\pi} + 1 = 0$ from the Taylor series of $e^x, \\cos x, \\sin x$.',
      steps: [
        'Write $e^{ix} = 1 + ix + \\frac{(ix)^2}{2!} + \\frac{(ix)^3}{3!} + \\frac{(ix)^4}{4!} + \\dots$.',
        'Simplify powers of $i$ ($i^2 = -1, i^3 = -i, i^4 = 1$): $e^{ix} = \\left(1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots\\right) + i\\left(x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots\\right)$.',
        'Recognize the two series as $\\cos x$ and $\\sin x$: $e^{ix} = \\cos x + i\\sin x$ (motion around the unit circle!).',
        'Plug in $x = \\pi$: $e^{i\\pi} = \\cos\\pi + i\\sin\\pi = -1 + 0 = -1 \\implies e^{i\\pi} + 1 = 0$.'
      ],
      result: 'Exponential growth along an imaginary direction turns into pure rotation, uniting $e, i, \\pi, 1, 0$ in one equation.'
    },
    deepDive: [
      'In $\\mathbb{C}$, requiring a derivative to exist independent of approach direction (Cauchy–Riemann equations) triggers astonishing rigidity: once differentiable *once* on an open set (holomorphic), a function is automatically infinitely differentiable and equal to its local power series (analytic)! Cauchy’s integral formula and residue calculus compute daunting real improper integrals via enclosed pole residues: $\\oint f(z)\\,dz = 2\\pi i \\sum \\mathrm{Res}(f, z_k)$.',
      'On $L^2$, the Fourier transform $\\hat{f}(\\xi) = \\int f(t)e^{-2\\pi i\\xi t}\\,dt$ is unitary (Parseval/Plancherel energy conservation) and turns convolution into pointwise multiplication—speeding up filtering and signal processing from $O(N^2)$ to $O(N\\log N)$ via the Fast Fourier Transform (FFT). The Heisenberg uncertainty principle drops out straight from Fourier duality: sharper time localization forces wider frequency spread.'
    ],
    commonPitfall: 'Interchanging infinite sums/limits casually! Uniform convergence preserves continuity and term-by-term integration; pointwise convergence alone can silently break both (as in the Gibbs overshoot around square-wave jumps).',
    frontier: 'Wavelets and compressed sensing outperform classical Fourier bases on sparse, localized spikes (like medical MRI scans), allowing exact signal recovery far below the traditional Nyquist sampling limit.'
  },
  'math-10': {
    fromScratch: [
      'Combinatorics is the art of counting huge collections systematically—without ever having to list items one by one. Permutations care about *order* (PIN codes, race medals); combinations ignore order (poker hands, selecting a committee).',
      'Even wilder is *generating functions*: you pack an entire infinite sequence of counts into the coefficients of one polynomial/power series, then let ordinary algebra do the hard counting for you.'
    ],
    analogy: 'Think of the Pigeonhole Principle: if 13 pigeons fly into 12 cubbyholes, at least one cubbyhole *must* hold two pigeons—no fancy math needed, yet it solves astonishing puzzles across computer science and number theory.',
    workedExample: {
      title: 'Counting Ways to Make 3-Card Pairs & Pascal’s Identity',
      setup: 'How many distinct 5-card poker hands contain a Flush (all same suit, ignoring straight flushes)?',
      steps: [
        'Pick 1 of the 4 suits: $\\binom{4}{1} = 4$ choices.',
        'Pick 5 of the 13 ranks within that suit (order doesn’t matter): $\\binom{13}{5} = \\frac{13\\cdot 12\\cdot 11\\cdot 10\\cdot 9}{5!} = 1{,}287$.',
        'Multiply choices: $4 \\times 1{,}287 = 5{,}148$ total 5-card single-suit hands.',
        'Subtract the $40$ straight flushes (10 per suit, including royal flushes) to avoid double-counting: $5{,}148 - 40 = 5{,}108$ out of $\\binom{52}{5} = 2{,}598{,}960$ hands ($0.197\\%$).'
      ],
      result: 'Exactly $5{,}108$ non-straight flushes—about $1$ in every $509$ dealt hands.'
    },
    deepDive: [
      'For sequences obeying linear recurrences like Fibonacci ($F_n = F_{n-1} + F_{n-2}$), the ordinary generating function $F(x) = \\sum F_n x^n$ collapses to the rational function $x/(1 - x - x^2)$. Partial fractions yield Binet’s closed form immediately, while Catalan numbers $C_n = \\frac{1}{n+1}\\binom{2n}{n}$ arise everywhere from balanced parentheses to binary trees via $C(x) = 1 + xC(x)^2$.',
      'When exact counting hits obstacles, the *Inclusion–Exclusion Principle* alternates over- and under-counts cleanly (counting derangements $!n \\approx n!/e$). Paul Erdős’s *probabilistic method* proves combinatorial objects exist non-constructively simply by showing a random object satisfies the property with probability $> 0$—yielding tight lower bounds for Ramsey numbers $R(k,k)$.'
    ],
    commonPitfall: 'Double-counting overlapping cases! When counting "cards that are hearts OR aces," $13 + 4$ counts the Ace of Hearts twice—always subtract the intersection ($13 + 4 - 1 = 16$).',
    frontier: 'Extremal combinatorics and additive combinatorics (Szemerédi’s theorem, Green–Tao primes in arithmetic progressions) link finite counting directly back to harmonic analysis and ergodic theory.'
  },
  'math-11': {
    fromScratch: [
      'A graph strips a network down to its bare bones: dots (*vertices* or nodes) connected by lines (*edges*). Those dots could be cities linked by flights, people linked by friendships, web pages linked by hyperlinks, or molecules linked by bonds.',
      'Even without coordinates or distances, graph theory answers practical questions fast: can you visit every bridge once without crossing twice? What is the shortest route across a city? How many colors keep neighboring map regions distinct?'
    ],
    analogy: 'Think of social connections ("six degrees of separation"): graph theory doesn’t care whether your friend lives next door or across the ocean—only that an edge links you together.',
    workedExample: {
      title: 'Why Every Party Has Two People With the Same Number of Friends',
      setup: 'Use the Handshaking Lemma and Pigeonhole Principle on any group of $n \\ge 2$ people (mutual friendships, no self-friendships).',
      steps: [
        'Each person’s friend count (vertex degree) is an integer between $0$ and $n - 1$—that looks like $n$ possible values.',
        'Can *both* $0$ (knows nobody) and $n - 1$ (knows *everyone*) happen at the same party? No! If someone knows everyone, nobody can know zero people.',
        'Therefore, all $n$ people must fit into at most **$n - 1$** possible degree counts (either $\\{0,\\dots,n-2\\}$ or $\\{1,\\dots,n-1\\}$).',
        'By the Pigeonhole Principle, at least two people share the exact same degree.'
      ],
      result: 'Guaranteed for *every* simple graph with $n \\ge 2$ vertices—no exceptions anywhere in the universe!'
    },
    deepDive: [
      'Euler proved a connected graph allows an Eulerian circuit (traversing every edge once) iff every vertex has *even* degree. Planar graphs (drawable with no crossing edges) obey Kuratowski’s theorem (forbidding $K_5$ and $K_{3,3}$ subdivisions), edge bound $|E| \\le 3|V| - 6$, and the Four Color Theorem (Appel & Haken, 1976—first major computer-assisted proof).',
      'Spectral graph theory studies eigenvalues of the graph Laplacian $L = D - A$: the multiplicity of eigenvalue $0$ equals the number of connected components, while the *algebraic connectivity* $\\lambda_2$ (Fiedler value) bounds bottleneck cuts via Cheeger’s inequality, driving Google’s PageRank, community clustering, and expander graphs in error-correcting codes.'
    ],
    commonPitfall: 'Confusing *Eulerian* paths (cross every *edge* once—fast $O(V+E)$ degree test) with *Hamiltonian* paths (visit every *vertex* once—famous NP-complete problem with no simple necessary-and-sufficient criterion).',
    frontier: 'Higher-order network science extends graphs into hypergraphs and simplicial complexes to capture simultaneous multi-body interactions (group chats, three-way chemical reactions, co-authorships).'
  },
  'math-12': {
    fromScratch: [
      'Nature rarely writes down "where something will be next Tuesday"—instead, it writes down *how fast it is changing right now* (Newton’s laws, population growth, heat spreading, rumor contagion). A differential equation connects an unknown function to its own rate of change.',
      'Ordinary differential equations (ODEs) track change along one variable (usually time). Partial differential equations (PDEs) track change across *both* space and time—governing waves, heat diffusion, fluid flow, and quantum wavefunctions.'
    ],
    analogy: 'An ODE is like knowing your exact steering rule at every position on a map ("always point downhill"); solving the equation traces the full path the marble rolls from start to finish.',
    workedExample: {
      title: 'Solving Exponential Cooling (Newton’s Law of Cooling)',
      setup: 'Hot coffee ($90^\\circ\\text{C}$) sits in a $20^\\circ\\text{C}$ room, obeying $\\frac{dT}{dt} = -k(T - 20)$. Find $T(t)$ and its temperature after 20 minutes if $k = 0.05\\text{ min}^{-1}$.',
      steps: [
        'Define excess temperature $u(t) = T(t) - 20$, so $u(0) = 70$ and $\\frac{du}{dt} = -ku$.',
        'Separate variables: $\\frac{du}{u} = -k\\,dt \\implies \\ln|u| = -kt + C \\implies u(t) = u(0)e^{-kt}$.',
        'Substitute back: $T(t) = 20 + 70e^{-0.05t}$.',
        'Plug in $t = 20$: $e^{-1} \\approx 0.368$, so $T(20) \\approx 20 + 70(0.368) \\approx 45.8^\\circ\\text{C}$.'
      ],
      result: 'Temperature decays smoothly toward room temperature $20^\\circ\\text{C}$, cutting its gap by roughly $63\\%$ every $1/k = 20$ minutes.'
    },
    deepDive: [
      'By Picard–Lindelöf, first-order ODEs $\\dot{x} = f(x, t)$ admit unique local solutions whenever $f$ is Lipschitz continuous—yet nonlinear systems can blow up in finite time or exhibit deterministic chaos (Lorenz attractor). Linear PDEs split cleanly into three qualitative archetypes: *elliptic* (Laplace/steady-state equilibrium), *parabolic* (heat equation—instant smoothing, irreversible), and *hyperbolic* (wave equation—finite propagation speed, energy-preserving).',
      'Because most real PDEs resist closed-form formulas, numerical solvers discretize space and time (finite differences, finite elements, spectral methods), governed by the CFL stability condition and Lax Equivalence Theorem (consistency + stability $\\iff$ convergence).'
    ],
    commonPitfall: 'Forgetting that initial/boundary conditions change the solution completely—and that solving a nonlinear ODE "by eye" or linearizing around an equilibrium works only *close* to that equilibrium.',
    frontier: 'The Navier–Stokes existence and smoothness Millennium Problem asks whether smooth 3D incompressible fluid equations can spontaneously develop infinite-velocity singularities in finite time.'
  }
};
