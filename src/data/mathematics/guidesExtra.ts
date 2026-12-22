import type { ChapterGuideMap } from '../depthHelper';

export const MATH_GUIDES_EXTRA: ChapterGuideMap = {
  'math-13': {
    fromScratch: [
      'High-schoolers memorize the quadratic formula $x = (-b \\pm \\sqrt{b^2 - 4ac})/2a$ and assume bigger polynomials just have uglier formulas. Évariste Galois discovered the shock: starting at degree $5$, **no radical formula exists at all**—not because mathematicians weren’t clever enough, but because the symmetry of the roots forbids it.',
      'Instead of solving equations directly, Galois flipped the question: look at every way to shuffle the roots that keeps all rational arithmetic true. Those shuffles form a finite group, and its shape dictates everything about the polynomial.',
    ],
    analogy: 'Think of $\\sqrt{2}$ and $-\\sqrt{2}$ as identical twins wearing no name tags: every rational polynomial equation treats them symmetrically, so swapping them changes nothing in $\\mathbb{Q}$. Galois measures how tangled those twin-swaps get.',
    workedExample: {
      title: 'Computing $\\mathrm{Gal}(\\mathbb{Q}(\\sqrt{2}, \\sqrt{3})/\\mathbb{Q})$',
      setup: 'Find the degree and Galois group of the splitting field $E = \\mathbb{Q}(\\sqrt{2}, \\sqrt{3})$ of $(x^2 - 2)(x^2 - 3)$.',
      steps: [
        'Since $\\sqrt{2} \\notin \\mathbb{Q}$, $[\\mathbb{Q}(\\sqrt{2}) : \\mathbb{Q}] = 2$.',
        'Since $\\sqrt{3} \\notin \\mathbb{Q}(\\sqrt{2})$, $[E : \\mathbb{Q}(\\sqrt{2})] = 2$, so by the Tower Law $[E : \\mathbb{Q}] = 2 \\times 2 = 4$.',
        'Automorphisms independently choose $\\sqrt{2} \\mapsto \\pm\\sqrt{2}$ and $\\sqrt{3} \\mapsto \\pm\\sqrt{3}$.',
        'All three non-identity maps have order $2$, so $\\mathrm{Gal}(E/\\mathbb{Q}) \\cong \\mathbb{Z}/2\\mathbb{Z} \\times \\mathbb{Z}/2\\mathbb{Z}$ (Klein four-group).',
      ],
      result: 'Its three subgroups of order $2$ correspond exactly to the three quadratic subfields $\\mathbb{Q}(\\sqrt{2})$, $\\mathbb{Q}(\\sqrt{3})$, and $\\mathbb{Q}(\\sqrt{6})$.',
    },
    deepDive: [
      'A classic proof of $x^5 - 4x + 2$ over $\\mathbb{Q}$ shows it is irreducible by Eisenstein at $p = 2$. Calculus finds $3$ real roots (local extrema at $x = \\pm (4/5)^{1/4}$ have opposite signs) and hence $1$ complex-conjugate pair.',
      'Complex conjugation gives a transposition $(ab)$ in $\\mathrm{Gal}(f) \\le S_5$, while irreducibility gives an element of order $5$ (a $5$-cycle). Any subgroup of $S_5$ containing a transposition and a $5$-cycle equals all of $S_5$, which is not solvable.',
    ],
    commonPitfall: 'Confusing "no formula in radicals" with "no roots" or "cannot be solved." Every quintic still has $5$ complex roots computable to arbitrary precision numerically—and even symbolically via Bring radicals or elliptic functions.',
    frontier: 'The **Inverse Galois Problem** remains open: does *every* finite group occur as $\\mathrm{Gal}(E/\\mathbb{Q})$ for some finite extension $E/\\mathbb{Q}$?',
  },
  'math-14': {
    fromScratch: [
      'In linear algebra, every vector space is clean: pick a basis and everything turns into lists of coordinates. Commutative algebra drops the requirement that nonzero scalars can divide—replacing fields with general rings like the integers $\\mathbb{Z}$ or polynomials $k[x, y]$.',
      'Immediately you gain richer behavior: torsion (elements like $3 \\pmod 6$ that multiply to zero without being zero), non-unique factorization, and prime ideals that act as geometric points and shapes.',
    ],
    analogy: 'Localization is a microscope aimed at one prime number or point on a curve: inverting every prime except $p$ blurs away all other primes so only divisibility by $p$ remains visible.',
    workedExample: {
      title: 'Tensoring Torsion Kills It: $\\mathbb{Z}/2\\mathbb{Z} \\otimes_{\\mathbb{Z}} \\mathbb{Z}/3\\mathbb{Z}$',
      setup: 'Evaluate every pure tensor $a \\otimes b$ in $\\mathbb{Z}/2\\mathbb{Z} \\otimes_{\\mathbb{Z}} \\mathbb{Z}/3\\mathbb{Z}$.',
      steps: [
        'Use $3 - 2 = 1$ in $\\mathbb{Z}$ to rewrite $a \\otimes b = (3 - 2)(a \\otimes b) = 3(a \\otimes b) - 2(a \\otimes b)$.',
        'Move scalars across the balanced tensor sign: $a \\otimes (3b) - (2a) \\otimes b$.',
        'Since $3b \\equiv 0 \\pmod 3$ and $2a \\equiv 0 \\pmod 2$, both terms collapse to $0$.',
      ],
      result: '$\\mathbb{Z}/2\\mathbb{Z} \\otimes_{\\mathbb{Z}} \\mathbb{Z}/3\\mathbb{Z} = 0$: coprime torsion annihilates completely under tensoring.',
    },
    deepDive: [
      'Nakayama’s Lemma provides the workhorse control over finitely generated modules over a local ring $(R, \\mathfrak{m})$: if $\\mathfrak{m}M = M$, then $M = 0$. Equivalently, elements generate $M$ globally iff their images span the finite-dimensional vector space $M/\\mathfrak{m}M$ over the residue field $R/\\mathfrak{m}$.',
      'Hilbert’s Basis Theorem guarantees ideals remain finitely generated in $R[x_1,\\dots,x_n]$, yet non-Noetherian rings appear naturally in algebraic analysis (rings of all continuous functions $C([0,1])$) and valuation theory.',
    ],
    commonPitfall: 'Assuming exact sequences stay exact after tensoring. The functor $- \\otimes_R M$ is only right-exact; failure of left-exactness gives rise to the derived $\\operatorname{Tor}$ functors in homological algebra.',
    frontier: 'The homological conjectures in commutative algebra (e.g., direct summand theorem proved by Yves André using perfectoid spaces) keep pushing deep links between local rings and $p$-adic geometry.',
  },
  'math-15': {
    fromScratch: [
      'Whole numbers always factor into primes one unique way. Expand just slightly to $a + b\\sqrt{-5}$, and suddenly $6 = 2 \\cdot 3 = (1 + \\sqrt{-5})(1 - \\sqrt{-5})$—breaking the rule.',
      'Mathematicians invented **ideals** to recover unique factorization. Meanwhile, studying smooth cubic curves $y^2 = x^3 + ax + b$ reveals that drawing lines between points gives you a full addition law right on the curve.',
    ],
    analogy: 'Think of ideal factorization like restoring invisible "virtual atoms": even when a ring lacks the literal element $\\sqrt{2}$, the ideal generated by its shadow factors cleanly like a prime.',
    workedExample: {
      title: 'Chord-and-Tangent Doubling on $y^2 = x^3 - x + 1$',
      setup: 'Double the rational point $P = (0, 1)$ on $E : y^2 = x^3 - x + 1$ over $\\mathbb{Q}$.',
      steps: [
        'Implicitly differentiate: $2y\\,y\' = 3x^2 - 1$, so at $(0, 1)$ slope $m = -1/2$.',
        'Tangent line is $y = -\\tfrac{1}{2}x + 1$. Substitute into $E$: $(-\\tfrac{1}{2}x + 1)^2 = x^3 - x + 1 \\implies x^3 - \\tfrac{1}{4}x^2 = 0$.',
        'Third root is $x_3 = m^2 - 2x_P = 1/4$.',
        'Line gives $y_3 = -\\tfrac{1}{8} + 1 = 7/8$; reflect across $x$-axis to get $2P = (1/4, -7/8)$.',
      ],
      result: 'Verify: $(-7/8)^2 = 49/64$ and $(1/4)^3 - 1/4 + 1 = 1/64 - 16/64 + 64/64 = 49/64$.',
    },
    deepDive: [
      'Over $\\mathbb{Q}$, Nagell–Lutz and Mazur’s theorem bound the torsion subgroup $E(\\mathbb{Q})_{\\mathrm{tors}}$ to just $15$ possible finite groups (sizes $1$–$10$ and $12$). Yet the maximum possible free rank $r$ over $\\mathbb{Q}$ remains hotly debated—curves of rank $\\ge 28$ are known, while heuristics debate whether rank is globally bounded.',
      'For cryptographic use over $\\mathbb{F}_p$, curves are chosen with near-prime group order (avoiding small subgroups and anomalous curves with $\\#E = p$) so Pohlig–Hellman and Smart’s attack fail.',
    ],
    commonPitfall: 'Forgetting to reflect the third intersection point across the $x$-axis. Without reflection, $P + Q + R = \\mathcal{O}$ rather than $P + Q = R$, violating associativity and identity axioms.',
    frontier: 'The **Birch and Swinnerton-Dyer Conjecture**—relating an elliptic curve’s rational rank to the analytic zero order of $L(E, s)$ at $s = 1$—remains one of six unsolved Millennium Prize Problems.',
  },
  'math-16': {
    fromScratch: [
      'How can you prove a donut is different from a basketball—or a $4$-dimensional sphere differs from a $4$-dimensional torus—without visualizing 4D space? You count loops, tunnels, and enclosed cavities that cannot be shrunk down to nothing.',
      'Homology turns shapes into linear algebra. Glue triangles together, track which edge chains close into loops, and mod out by loops that merely wrap around filled triangles. What survives are the true holes.',
    ],
    analogy: 'Think of $\\ker \\partial$ as closed fences drawn on terrain, and $\\operatorname{im} \\partial$ as fences enclosing solid ground. Homology measures fences wrapping around genuine lakes or holes.',
    workedExample: {
      title: 'Homology of the Torus $T^2$',
      setup: 'Use the minimal CW decomposition of $T^2$: one vertex $v$, two edges $a, b$, and one $2$-cell $F$ glued along $aba^{-1}b^{-1}$.',
      steps: [
        'Chain groups are $C_2 = \\mathbb{Z}\\langle F \\rangle$, $C_1 = \\mathbb{Z}\\langle a, b \\rangle$, $C_0 = \\mathbb{Z}\\langle v \\rangle$.',
        'Boundary $\\partial_2(F) = a + b - a - b = 0$ (abelian cancellation!).',
        'Boundary $\\partial_1(a) = v - v = 0$ and $\\partial_1(b) = v - v = 0$.',
        'Every boundary map is zero, so $H_k = C_k$: $H_0 = \\mathbb{Z}$, $H_1 = \\mathbb{Z}^2$, $H_2 = \\mathbb{Z}$.',
      ],
      result: 'Betti numbers $(\\beta_0, \\beta_1, \\beta_2) = (1, 2, 1)$ give $\\chi = 1 - 2 + 1 = 0$, matching the torus.',
    },
    deepDive: [
      'Persistent homology applies this machinery to noisy point clouds in **topological data analysis (TDA)** by growing balls of radius $\\varepsilon$ around data points, tracking which Betti features persist across wide scales versus disappearing quickly as noise.',
      'For cohomology, the Universal Coefficient Theorem shows $H^k(X; \\mathbb{Z})$ splits as $\\operatorname{Free}(H_k) \\oplus \\operatorname{Tors}(H_{k-1})$, shifting torsion up by one degree.',
    ],
    commonPitfall: 'Assuming two spaces with identical homology groups must be homotopy equivalent. $\\mathbb{C}P^2$ and $S^2 \\vee S^4$ share identical homology $(\\mathbb{Z}, 0, \\mathbb{Z}, 0, \\mathbb{Z})$ yet have different cohomology cup-product rings.',
    frontier: 'Smooth vs. topological classification of $4$-manifolds remains dramatically harder than all other dimensions, with exotic $\\mathbb{R}^4$s and the smooth 4D Poincaré conjecture still open.',
  },
  'math-17': {
    fromScratch: [
      'A circle $x^2 + y^2 - 1 = 0$ or a parabola $y - x^2 = 0$ is both a geometric curve and a polynomial equation. Algebraic geometry exploits that exact two-way mirror: every geometric operation (intersecting, projecting, smoothing) has a twin operation on polynomial rings.',
      'Grothendieck expanded the mirror so even prime numbers behave like points of a geometric line, letting techniques invented for complex surfaces help prove theorems about whole numbers.',
    ],
    analogy: 'Think of the Zariski topology as low-resolution x-ray glasses tuned solely to polynomials: two points are close unless a polynomial vanishes at one and not the other, making every non-empty open set cover nearly the entire shape.',
    workedExample: {
      title: 'Blowing Up a Nodal Curve $y^2 = x^3 + x^2$',
      setup: 'Resolve the self-crossing singularity at $(0, 0)$ of $C : y^2 = x^3 + x^2$.',
      steps: [
        'At $(0, 0)$, partial derivatives $F_x = 3x^2 + 2x$ and $F_y = -2y$ both vanish—confirming a singular node.',
        'Introduce slope coordinate $t = y/x$ so $y = tx$ (blowing up the origin into a projective line of directions).',
        'Substitute into $C$: $t^2 x^2 = x^3 + x^2 \\implies x^2(t^2 - x - 1) = 0$.',
        'Factor off the exceptional component $x^2 = 0$ to obtain the smooth parabola $x = t^2 - 1$.',
      ],
      result: 'Two distinct slopes $t = +1$ and $t = -1$ cleanly separate the two crossing branches at the origin.',
    },
    deepDive: [
      'In projective space, **homogeneous ideals** govern curves; forgetting the origin avoids trivial empty intersections. When verifying intersections, the intersection multiplicity $I_p(F, G)$ equals the vector-space dimension $\\dim_k \\mathcal{O}_{\\mathbb{A}^2, p} / (F, G)$.',
      'Faltings’ theorem (1983, proving the Mordell conjecture) shows any smooth projective curve over $\\mathbb{Q}$ of genus $g \\ge 2$ has only *finitely many* rational points—a stunning contrast with genus $0$ (conics) and genus $1$ (elliptic curves).',
    ],
    commonPitfall: 'Forgetting the ground field must be algebraically closed for naive Nullstellensatz: over $\\mathbb{R}$, $x^2 + y^2 + 1 = 0$ has empty zero set even though $(x^2 + y^2 + 1)$ is a proper ideal.',
    frontier: 'The **Hodge Conjecture** asks which rational cohomology classes on a complex projective variety are actually algebraic cycles—another open Millennium Prize problem.',
  },
  'math-18': {
    fromScratch: [
      'A rotation of a sphere can be applied smoothly by any angle—forming a continuous symmetry group called a Lie group. Studying every tiny "velocity" right at the identity turns curved nonlinear transformations into straight linear algebra inside the Lie algebra.',
      'Meanwhile, classical mechanics tracks both position *and* momentum together in phase space. Symplectic geometry is the exact geometry of phase space: it ignores distance and measures oriented area.',
    ],
    analogy: 'If a Lie group is a mountain terrain of smooth moves, its Lie algebra is the flat tangent compass map at basecamp; the exponential map lets you walk straight along a compass bearing across the curved group.',
    workedExample: {
      title: 'The Rotation Lie Algebra $\\mathfrak{so}(3)$',
      setup: 'Show the cross-product bracket of infinitesimal 3D rotations satisfies the $\\mathfrak{so}(3)$ commutator relations.',
      steps: [
        'Differentiate $R(t)^\\top R(t) = I$ at $t = 0$ to obtain $X^\\top + X = 0$: $\\mathfrak{so}(3)$ consists of $3 \\times 3$ skew-symmetric matrices.',
        'Pick basis generators $L_x, L_y, L_z$ corresponding to unit rotations about each coordinate axis.',
        'Compute matrix commutator $[L_x, L_y] = L_x L_y - L_y L_x = L_z$ (and cyclic permutations).',
        'Exponentiate $\\exp(\\theta L_z)$ via power series to recover the exact rotation matrix about the $z$-axis.',
      ],
      result: 'Non-commutativity of finite 3D rotations is encoded completely in the linear bracket $[L_i, L_j] = \\varepsilon_{ijk} L_k$.',
    },
    deepDive: [
      'The **Arnold conjecture** (largely solved via Floer homology) predicts that non-degenerate Hamiltonian diffeomorphisms on compact symplectic manifolds must have at least as many fixed points as the sum of Betti numbers—vastly exceeding classical Lefschetz predictions.',
      'Quantization replaces classical Poisson brackets $\\{f, g\\}$ with operator commutators $\\frac{1}{i\\hbar}[\\hat{f}, \\hat{g}]$, though Groenewold–van Hove’s theorem proves no single quantization map preserves brackets across all polynomial observables simultaneously.',
    ],
    commonPitfall: 'Confusing the Lie algebra of $\\mathrm{SO}(3)$ with $\\mathrm{SU}(2)$. Locally both have isomorphic Lie algebras ($\\mathfrak{so}(3) \\cong \\mathfrak{su}(2)$), yet globally $\\mathrm{SU}(2) \\cong S^3$ is simply connected while $\\mathrm{SO}(3) \\cong \\mathbb{R}P^3$ has $\\pi_1 = \\mathbb{Z}/2\\mathbb{Z}$.',
    frontier: 'Symplectic topology—especially Fukaya categories and homological mirror symmetry—remains one of the most active bridges between pure geometry and theoretical physics.',
  },
  'math-19': {
    fromScratch: [
      'Think of a sound wave or temperature profile as a single "vector" with infinitely many coordinates. Functional analysis checks which familiar linear-algebra rules survive when vectors live in infinite dimensions.',
      'Good news: inside a **Hilbert space** (with a dot product), projection, angles, and orthonormal bases still work seamlessly—powering Fourier expansions and quantum states. Bad news: sequences can stay bounded without ever having a convergent subsequence.',
    ],
    analogy: 'A Banach space guarantees no "pinholes" are missing when you chase closer and closer approximations; a Hilbert space adds a reliable ruler and protractor so right angles make sense.',
    workedExample: {
      title: 'Why the Differentiation Operator Is Unbounded on $L^2[0, 2\\pi]$',
      setup: 'Consider the orthonormal sequence $e_n(x) = \\frac{1}{\\sqrt{\\pi}}\\sin(nx)$ in $L^2[0, 2\\pi]$ and apply $D = d/dx$.',
      steps: [
        'Each vector has unit norm: $\\|e_n\\|_{L^2} = \\left(\\frac{1}{\\pi}\\int_0^{2\\pi}\\sin^2(nx)\\,dx\\right)^{1/2} = 1$.',
        'Differentiating yields $(De_n)(x) = \\frac{n}{\\sqrt{\\pi}}\\cos(nx)$.',
        'Compute its norm: $\\|De_n\\|_{L^2} = n \\to \\infty$ as $n \\to \\infty$.',
      ],
      result: 'No constant $C$ satisfies $\\|Df\\| \\le C\\|f\\|$, proving $d/dx$ is unbounded and cannot be continuous in $L^2$ norm.',
    },
    deepDive: [
      'To make $d/dx$ continuous, change the norm to the **Sobolev norm** $\\|f\\|_{H^1}^2 = \\|f\\|_{L^2}^2 + \\|f\'\\|_{L^2}^2$. Then $D : H^1 \\to L^2$ has operator norm $\\le 1$, which is why modern PDE theory constructs weak solutions inside Sobolev spaces and later proves smoothness via elliptic regularity.',
      'In contrast to $L^2$, $L^1$ and $L^\\infty$ are Banach spaces lacking inner products (they fail the parallelogram law $\\|x+y\\|^2 + \\|x-y\\|^2 = 2\\|x\\|^2 + 2\\|y\\|^2$).',
    ],
    commonPitfall: 'Treating pointwise convergence, uniform convergence, and $L^2$ convergence as interchangeable. A narrowing spike of height $n$ and width $1/n^3$ converges to $0$ pointwise *and* in $L^2$, yet blows up uniformly.',
    frontier: 'Noncommutative geometry (Alain Connes) replaces classical spaces by $C^*$ and von Neumann operator algebras, generalizing differential geometry to quantum and fractal spaces.',
  },
  'math-20': {
    fromScratch: [
      'Standard calculus asks: "which *number* $x$ minimizes a curve?" Calculus of variations asks: "which *entire path* $y(x)$ minimizes travel time, rope sag, or fuel burn?"',
      'The trick is beautifully simple: take the winning path, nudge it slightly anywhere in the middle without moving the endpoints, and insist the total cost cannot drop to first order.',
    ],
    analogy: 'Imagine holding the ends of a soap film fixed on wire loops. Surface tension automatically tests every tiny local wiggle simultaneously and settles onto the minimal-area surface solving the Euler–Lagrange PDE.',
    workedExample: {
      title: 'Shortest Path Between Two Points in the Plane',
      setup: 'Minimize arc length $J[y] = \\int_a^b \\sqrt{1 + (y\')^2}\\,dx$ with fixed endpoints.',
      steps: [
        'Lagrangian $L(x, y, y\') = \\sqrt{1 + (y\')^2}$ does not depend on $y$, so $\\partial L / \\partial y = 0$.',
        'Euler–Lagrange reduces to $\\frac{d}{dx}\\left(\\frac{\\partial L}{\\partial y\'}\\right) = 0 \\implies \\frac{y\'}{\\sqrt{1 + (y\')^2}} = C$.',
        'Solve for $y\'$: slope $y\' = m$ is constant across the whole interval.',
        'Integrate to obtain $y(x) = mx + c$, fixed uniquely by the two endpoints.',
      ],
      result: 'Straight lines are the unique stationary curves minimizing Euclidean distance.',
    },
    deepDive: [
      'For the Brachistochrone problem, energy conservation gives $v = \\sqrt{2gy}$ so $T[y] = \\int \\frac{\\sqrt{1 + (y\')^2}}{\\sqrt{2gy}}\\,dx$. Because $L$ is independent of $x$, the Beltrami identity yields $y(1 + (y\')^2) = 2R$, parameterized exactly by the cycloid $x = R(\\theta - \\sin\\theta)$, $y = R(1 - \\cos\\theta)$.',
      'In optimal control, Pontryagin’s principle accommodates hard actuator limits like $|u(t)| \\le u_{\\max}$, commonly producing piecewise-constant **bang–bang** thrust profiles rather than smooth sinusoids.',
    ],
    commonPitfall: 'Assuming Euler–Lagrange solutions are always global minima. They only locate *stationary* paths—maxima, saddles, and conjugate-point instabilities (like taking the long arc of a great circle on a sphere past the antipode) all satisfy it.',
    frontier: 'Mean-field games couple Hamilton–Jacobi–Bellman PDEs with Fokker–Planck population equations to model optimal control of millions of interacting strategic agents.',
  },
  'math-21': {
    fromScratch: [
      'Smooth curves look like straight lines if you zoom in far enough. Random Brownian paths *never* flatten out—zoom in a billion times and they look just as jagged as before.',
      'Because a tiny time step $dt$ produces a random move of size roughly $\\sqrt{dt}$, squaring that move gives $dt$ instead of $dt^2$ (negligible). Itô’s calculus keeps that single extra squared term, changing the chain rule forever.',
    ],
    analogy: 'Ordinary calculus walks on smooth paved hills; Itô calculus rides a jittering raft on choppy water where even horizontal drift depends on how violently the water shakes.',
    workedExample: {
      title: 'Evaluating $\\int_0^T B_t\\,dB_t$ via Itô’s Lemma',
      setup: 'Apply Itô’s lemma to $f(x) = \\frac{1}{2}x^2$ along standard Brownian motion $X_t = B_t$ ($\\mu = 0, \\sigma = 1$).',
      steps: [
        'Compute derivatives: $f_t = 0$, $f_x = x$, $f_{xx} = 1$.',
        'Insert into Itô’s formula: $d\\left(\\frac{1}{2}B_t^2\\right) = B_t\\,dB_t + \\frac{1}{2}(1)\\,dt$.',
        'Integrate both sides from $0$ to $T$ (using $B_0 = 0$) and rearrange.',
      ],
      result: '$\\int_0^T B_t\\,dB_t = \\frac{1}{2}B_T^2 - \\frac{1}{2}T$. Checking expectation: $\\mathbb{E}[B_T^2] = T$, so $\\mathbb{E}[\\text{integral}] = 0$ (martingale property!).',
    },
    deepDive: [
      'Geometric Brownian Motion $dS_t = \\mu S_t\\,dt + \\sigma S_t\\,dB_t$ solves via $f(s) = \\ln s$ ($f_{xx} = -1/s^2$) to $d(\\ln S_t) = (\\mu - \\frac{1}{2}\\sigma^2)\\,dt + \\sigma\\,dB_t$. That **volatility drag** $-\\frac{1}{2}\\sigma^2$ proves a volatile asset with $0\\%$ arithmetic drift actually loses median compounding value over time.',
      'Rough path theory (Terry Lyons, Martin Hairer’s regularity structures) extends stochastic calculus beyond semimartingales to fractional Brownian motion and singular SPDEs like the KPZ equation.',
    ],
    commonPitfall: 'Confusing expected value $\\mathbb{E}[S_T] = S_0 e^{\\mu T}$ with the median/typical path $S_0 e^{(\\mu - \\sigma^2/2)T}$. Heavy right tails pull the mean above almost every realized path when $\\sigma$ is large.',
    frontier: 'Score-based diffusion models reverse Ornstein–Uhlenbeck/SDE noising trajectories numerically to synthesize high-dimensional images, audio, and protein structures.',
  },
  'math-22': {
    fromScratch: [
      'Most of mathematics defines objects by peering *inside* them—listing elements of a set or points of a space. Category theory forbids looking inside: you only get to see the arrows connecting objects and how arrows compose.',
      'Miraculously, you still recover almost everything—products, quotients, duality, symmetry—and notice that concepts taught in totally separate university courses are literally the exact same diagram.',
    ],
    analogy: 'Category theory treats mathematical objects like black-box airports connected only by flight routes: you can map an entire network purely by knowing which layovers combine into direct flights.',
    workedExample: {
      title: 'Product Universal Property in $\\mathbf{Set}$ and $\\mathbf{Grp}$',
      setup: 'Verify that a product $A \\times B$ with projections $\\pi_1, \\pi_2$ is unique up to unique isomorphism purely from arrows.',
      steps: [
        'For any object $X$ with arrows $f : X \\to A$ and $g : X \\to B$, demand a unique arrow $h : X \\to A \\times B$ such that $\\pi_1 \\circ h = f$ and $\\pi_2 \\circ h = g$.',
        'Suppose another object $P$ satisfies the same property. Then $P$ induces a unique arrow $\\phi : P \\to A \\times B$ and $A \\times B$ induces $\\psi : A \\times B \\to P$.',
        'The composite $\\psi \\circ \\phi : P \\to P$ preserves both projections, so by uniqueness it must equal $\\mathrm{id}_P$ (and symmetrically $\\phi \\circ \\psi = \\mathrm{id}_{A \\times B}$).',
      ],
      result: 'Without inspecting a single element, products are guaranteed unique up to unique isomorphism in *any* category where they exist.',
    },
    deepDive: [
      'Notice the **universal property of free objects** as a left adjoint: $\\mathrm{Hom}_{\\mathbf{Grp}}(F(S), G) \\cong \\mathrm{Hom}_{\\mathbf{Set}}(S, U(G))$. Defining a homomorphism out of a free group requires only choosing where the generators go.',
      'A **topos** generalizes $\\mathbf{Set}$ with internal intuitionistic logic and subobject classifiers, enabling synthetic differential geometry and sheaf models of set theory where the Continuum Hypothesis fails.',
    ],
    commonPitfall: 'Dismissing category theory as "just abstract nonsense." In algebraic geometry, homotopy theory, and typed programming, keeping diagrams natural eliminates huge volumes of brittle index-chasing and basis-dependent bugs.',
    frontier: 'Higher category theory ($(\\infty, 1)$-categories, Jacob Lurie) underpins derived algebraic geometry and homotopy type theory (HoTT).',
  },
  'math-23': {
    fromScratch: [
      'Imagine rolling a marble down a valley to find the lowest point. In a **convex** bowl, there is only one bottom—rolling downhill always wins. In bumpy non-convex landscapes, you can get trapped inside a tiny pothole far above the true floor.',
      'Optimization also asks how *fast* the marble drops: inside a super narrow steep canyon, blind downhill steps bounce wildly from wall to wall unless you add momentum.',
    ],
    analogy: 'Shadow prices (Lagrange multipliers) tell a factory manager literally how many extra dollars of profit one more hour of machine time is worth at the exact boundary of capacity.',
    workedExample: {
      title: 'Projection onto a Half-Space via KKT Conditions',
      setup: 'Minimize $f(x) = \\frac{1}{2}\\|x - y\\|_2^2$ subject to $a^\\top x \\le b$ ($a \\neq 0$).',
      steps: [
        'Form Lagrangian $L(x, \\lambda) = \\frac{1}{2}\\|x - y\\|^2 + \\lambda(a^\\top x - b)$ with $\\lambda \\ge 0$.',
        'Stationarity $\\nabla_x L = 0$ gives $x^* = y - \\lambda a$.',
        'If $a^\\top y \\le b$, complementary slackness gives $\\lambda^* = 0$ and $x^* = y$ (already feasible).',
        'Otherwise $a^\\top x^* = b \\implies a^\\top(y - \\lambda a) = b \\implies \\lambda^* = \\frac{a^\\top y - b}{\\|a\\|^2}$.',
      ],
      result: '$x^* = y - \\frac{\\max(0,\\, a^\\top y - b)}{\\|a\\|^2}a$ drops perpendicularly onto the boundary plane whenever $y$ lies outside.',
    },
    deepDive: [
      'Strong duality fails in convex problems only when regularity (like Slater’s condition) breaks—for example, certain boundary-degenerate semidefinite programs exhibit a positive duality gap.',
      'In machine learning, high-dimensional non-convex neural losses often exhibit surprisingly benign geometry (overparameterized interpolation, flat minima), yet proving rigorous global convergence remains much harder than in convex optimization.',
    ],
    commonPitfall: 'Using a fixed step size $\\eta > 2/L$ for gradient descent on an $L$-smooth quadratic: iterates overshoot farther each step and explode exponentially instead of slowing down.',
    frontier: 'Understanding implicit bias of stochastic gradient descent, sharpness-aware minimization, and scalable first-order conic solvers (like PDHG for giant LPs) are major current fronts.',
  },
  'math-24': {
    fromScratch: [
      'Computers cannot store real numbers infinitely precisely—they keep roughly $15$–$17$ decimal digits. A **numerical algorithm** isn’t just about finding an exact formula; it’s about ensuring tiny rounding errors don’t snowball into garbage.',
      'Equally important: some equations are inherently sensitive (**ill-conditioned**), meaning even a perfect algorithm magnifies tiny input noise. Knowing which error comes from the problem versus the code is the core skill.',
    ],
    analogy: 'Balancing a sharp pencil on its tip is ill-conditioned (nature magnifies any tiny breeze); balancing a book flat on a table is well-conditioned—no clever technique fixes an inherently unstable geometry.',
    workedExample: {
      title: 'Newton–Raphson Approximating $\\sqrt{2}$',
      setup: 'Solve $f(x) = x^2 - 2 = 0$ starting from $x_0 = 1.5$.',
      steps: [
        'Update rule is $x_{k+1} = x_k - \\frac{x_k^2 - 2}{2x_k} = \\frac{1}{2}\\left(x_k + \\frac{2}{x_k}\\right)$.',
        '$x_1 = \\frac{1}{2}(1.5 + 1.333333) = 1.416667$ (error $\\approx 2.5 \\times 10^{-3}$).',
        '$x_2 = 1.414216$ (error $\\approx 2.1 \\times 10^{-6}$).',
        '$x_3 = 1.414213562375$ (error $\\approx 1.6 \\times 10^{-12}$ — full doubling of digits!).',
      ],
      result: 'Three iterations reach 12-digit accuracy ($\\sqrt{2} \\approx 1.414213562373$) thanks to quadratic convergence.',
    },
    deepDive: [
      'When solving least squares $\\min \\|Ax - b\\|_2$ with $\\kappa(A) = 10^8$ in double precision ($\\varepsilon \\approx 10^{-16}$), normal equations yield $\\kappa(A^\\top A) = 10^{16}$—losing *every* digit of precision—whereas QR retains roughly $8$ accurate digits.',
      'Stiff ODEs occur whenever one chemical reaction or circuit mode decays in nanoseconds while the system evolves over seconds. Explicit stability forces step size $\\Delta t$ to track the nanosecond mode even long after it vanished.',
    ],
    commonPitfall: 'Computing the quadratic formula $(-b + \\sqrt{b^2 - 4ac})/(2a)$ naively when $b^2 \\gg 4ac$: subtracting nearly equal numbers cancels significant digits. Rationalize the numerator as $-2c/(b + \\sqrt{b^2 - 4ac})$ instead.',
    frontier: 'Mixed-precision algorithms (FP16/BF16/FP64 iterative refinement), randomized numerical linear algebra, and physics-informed neural operators are reshaping scientific computing at exascale.',
  },
};
