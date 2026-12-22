import type { Chapter } from '../types';

export const MATH_CHAPTERS_PART_4: Chapter[] = [
  {
    id: 'math-19',
    number: '19',
    slug: 'functional-analysis-banach-hilbert',
    part: 'Calculus & Analysis',
    domain: 'Functional Analysis',
    title: 'Functional Analysis & Banach/Hilbert Operators',
    subtitle: 'Doing linear algebra and calculus in infinite-dimensional spaces of functions and signals.',
    summary: 'Functional analysis equips vector spaces of functions with norms and inner products so convergence, duality, and spectral decomposition extend rigorously to differential operators, Fourier modes, and quantum observables.',
    readTime: '11 min read',
    relatedModel: 'fourier-synthesis',
    sections: [
      {
        id: 'math-19-s1',
        title: 'Banach & Hilbert Spaces',
        paragraphs: [
          'In finite dimensions, all norms yield the same topology and every closed bounded set is compact. In infinite dimensions, that comfort collapses: the unit ball is *never* compact, and different norms ($L^1$, $L^2$, $L^\\infty$, Sobolev $H^k$) induce inequivalent notions of convergence.',
          'A **Banach space** is a complete normed vector space (every Cauchy sequence converges). Adding an inner product $\\langle f, g \\rangle$ that induces the norm creates a **Hilbert space** such as $L^2(\\mathbb{R})$, recovering orthogonality, the Pythagorean theorem, closest-point projections, and orthonormal Fourier bases.',
        ],
        keyPoints: [
          { term: 'Completeness', detail: 'Essential so limiting PDE solutions and infinite series actually live inside the space.' },
          { term: 'Riesz Representation', detail: 'Every continuous linear functional on a Hilbert space $H$ is uniquely $x \\mapsto \\langle x, y \\rangle$.' },
          { term: 'Sobolev Spaces $W^{k,p}$', detail: 'Control weak derivatives alongside function values, making elliptic PDEs well-posed.' },
          { term: 'Dual Space $X^*$', detail: 'Space of bounded linear functionals; anchors distributions (Dirac $\\delta$) and weak convergence.' },
        ],
      },
      {
        id: 'math-19-s2',
        title: 'Bounded Operators & Pillar Theorems',
        paragraphs: [
          'On normed spaces, a linear operator $T : X \\to Y$ is continuous if and only if it is **bounded**: $\\|Tx\\| \\le C\\|x\\|$. Three classic theorems anchored by the Baire Category Theorem organize functional analysis: **Hahn–Banach** (extending functionals without growing norm), **Uniform Boundedness** (pointwise bounded families are uniformly bounded), and the **Open Mapping / Closed Graph theorems**.',
          'Crucial operators like differentiation $d/dx$ are **unbounded**—high-frequency waves $\\sin(nx)$ have unit norm yet arbitrarily large derivatives $n\\cos(nx)$. Specifying dense domains and self-adjointness separates physically valid quantum Hamiltonians from pathological operators.',
        ],
        comparison: {
          heading: 'Finite-Dimensional Matrices vs. Infinite-Dimensional Operators',
          columns: ['Property', 'Finite $\\mathbb{C}^{n \\times n}$', 'Bounded / Unbounded Operator'],
          rows: [
            ['Unit ball', 'Compact (Heine–Borel)', 'Non-compact'],
            ['Spectrum $\\sigma(T)$', 'Purely eigenvalues', 'Point + continuous + residual'],
            ['Continuity', 'Every linear map', 'Requires bounded operator norm'],
            ['Adjoint symmetry', 'Hermitian $A^* = A$', 'Symmetric vs. self-adjoint distinction'],
          ],
        },
      },
      {
        id: 'math-19-s3',
        title: 'Spectral Theory & Compact Operators',
        paragraphs: [
          'The **spectrum** $\\sigma(T)$ generalizes eigenvalues to all $\\lambda \\in \\mathbb{C}$ where $T - \\lambda I$ lacks a bounded inverse. A **compact operator** (such as integral kernels of inverse elliptic PDEs) approximates finite-rank matrices and recovers discrete eigenvalues clustering only at $0$.',
          'For general self-adjoint operators, the **Spectral Theorem** replaces finite sums of eigenvectors with a **projection-valued spectral measure**, diagonalizing multiplication, momentum, and Schrödinger energy operators on one unified footing.',
        ],
        principle: {
          label: 'Cauchy–Schwarz Inequality',
          statement: '$|\\langle x, y \\rangle| \\le \\|x\\|\\,\\|y\\|$, with equality iff $x$ and $y$ are linearly dependent.',
        },
      },
    ],
    thinkers: [
      { name: 'David Hilbert', years: '1862–1943', contribution: 'Introduced sequence spaces and spectral theory for integral equations.' },
      { name: 'Stefan Banach', years: '1892–1945', contribution: 'Axiomatized complete normed spaces and proved foundational operator theorems.' },
      { name: 'John von Neumann', years: '1903–1957', contribution: 'Formalized abstract Hilbert spaces, self-adjointness, and operator algebras for quantum mechanics.' },
    ],
    coreTerms: ['Banach Space', 'Hilbert Space', 'Riesz Representation', 'Spectrum', 'Compact Operator'],
    takeaways: [
      'Infinite-dimensional spaces lose unit-ball compactness and norm equivalence, demanding careful topology.',
      'Hilbert spaces restore orthogonal projection and Fourier synthesis via inner products.',
      'Spectrum generalizes eigenvalues into continuous and residual bands powering PDEs and quantum theory.',
    ],
  },
  {
    id: 'math-20',
    number: '20',
    slug: 'calculus-of-variations-optimal-control',
    part: 'Calculus & Analysis',
    domain: 'Variational Analysis',
    title: 'Calculus of Variations & Optimal Control',
    subtitle: 'Optimizing entire curves, shapes, and dynamic policies instead of single scalar points.',
    summary: 'By differentiating functionals over spaces of paths, the calculus of variations derives the Euler–Lagrange equations governing geodesics, optics, and physical action—and extends into Pontryagin optimal control for constrained trajectories.',
    readTime: '11 min read',
    relatedModel: 'brachistochrone',
    sections: [
      {
        id: 'math-20-s1',
        title: 'Functionals & Euler–Lagrange Equations',
        paragraphs: [
          'Ordinary calculus picks a point $x^*$ minimizing $f(x)$; the **calculus of variations** picks an entire function $y(x)$ minimizing a **functional** $J[y] = \\int_a^b L(x, y, y\')\\,dx$. Perturbing $y \\mapsto y + \\varepsilon \\eta$ (with $\\eta(a) = \\eta(b) = 0$) and setting $\\left.\\frac{d}{d\\varepsilon}J[y + \\varepsilon\\eta]\\right|_{\\varepsilon=0} = 0$ yields the necessary condition via integration by parts.',
          'The result is the **Euler–Lagrange equation**: $\\frac{\\partial L}{\\partial y} - \\frac{d}{dx}\\left(\\frac{\\partial L}{\\partial y\'}\\right) = 0$. Minimizing arc length gives straight lines; minimizing travel time under gravity gives the **cycloid** (Brachistochrone problem); minimizing mechanical action $L = T - V$ derives all of Newtonian and field physics.',
        ],
        keyPoints: [
          { term: 'First Variation $\\delta J$', detail: 'Directional derivative of the functional along admissible test curves $\\eta$.' },
          { term: 'Beltrami Identity', detail: 'When $L$ lacks explicit $x$ dependence, $L - y\' \\frac{\\partial L}{\\partial y\'} = C$ is conserved.' },
          { term: 'Isoperimetric Constraint', detail: 'Enforces fixed area/length using a Lagrange multiplier $\\lambda$ inside $L + \\lambda g$.' },
          { term: 'Second Variation', detail: 'Legendre condition $\\partial^2 L / \\partial (y\')^2 \\ge 0$ distinguishes local minima from saddles.' },
        ],
      },
      {
        id: 'math-20-s2',
        title: 'Optimal Control: Pontryagin & Bellman',
        paragraphs: [
          'Modern engineering minimizes cost subject to dynamic state equations $\\dot{x} = f(x, u)$ and bounded controls $u(t) \\in U$ (like rocket thrust limits where $u$ jumps sharply and ordinary calculus fails). Two complementary pillars handle this.',
          '**Pontryagin’s Maximum Principle (PMP)** introduces costates $\\lambda(t)$ and a control Hamiltonian $H = L + \\lambda^\\top f$, demanding $u^*(t)$ extremize $H$ pointwise—producing bang–bang controls on bounded intervals. **Bellman’s Dynamic Programming** defines the optimal value-to-go $V(t, x)$ and derives the **Hamilton–Jacobi–Bellman (HJB)** PDE globally across state space.',
        ],
        comparison: {
          heading: 'Pontryagin (PMP) vs. Bellman (HJB)',
          columns: ['Aspect', 'Pontryagin Principle', 'Hamilton–Jacobi–Bellman'],
          rows: [
            ['Nature', 'Necessary condition along one path', 'Necessary & sufficient global PDE'],
            ['Solution object', 'Open-loop control $u^*(t)$', 'Feedback policy $u^*(t, x)$'],
            ['Scaling', 'Works well in higher state dim', 'Curse of dimensionality in grids'],
            ['Canonical win', 'Rocket bang–bang thrust', 'LQR control & reinforcement learning'],
          ],
        },
      },
      {
        id: 'math-20-s3',
        title: 'Direct Methods & LQR',
        paragraphs: [
          'For **Linear–Quadratic Regulation (LQR)**—linear dynamics $\\dot{x} = Ax + Bu$ with quadratic cost—the HJB equation collapses to the algebraic **Riccati equation**, giving an exact closed-form linear feedback law $u = -Kx$.',
          'For nonlinear problems without closed forms, **direct transcription** discretizes state and control onto collocation nodes, converting the infinite-dimensional variational problem into a large sparse nonlinear optimization solved by interior-point methods.',
        ],
        principle: {
          label: 'Euler–Lagrange Equation',
          statement: '$\\dfrac{\\partial L}{\\partial y} - \\dfrac{d}{dx}\\left(\\dfrac{\\partial L}{\\partial y\'}\\right) = 0$.',
        },
      },
    ],
    thinkers: [
      { name: 'Leonhard Euler & Joseph-Louis Lagrange', years: '1744–1755', contribution: 'Derived the general Euler–Lagrange equation for stationary functionals.' },
      { name: 'Lev Pontryagin', years: '1908–1988', contribution: 'Established the Maximum Principle extending variational calculus to constrained controls.' },
      { name: 'Richard Bellman', years: '1920–1984', contribution: 'Formulated dynamic programming and the Principle of Optimality.' },
    ],
    coreTerms: ['Euler–Lagrange', 'Brachistochrone', 'Beltrami Identity', 'Pontryagin Principle', 'HJB Equation'],
    takeaways: [
      'Setting the first variation to zero converts path optimization into the Euler–Lagrange ODE.',
      'Pontryagin finds optimal open-loop trajectories under hard actuator bounds; HJB finds global feedback laws.',
      'Action principles and Riccati/LQR equations power both theoretical physics and modern robotics.',
    ],
  },
  {
    id: 'math-21',
    number: '21',
    slug: 'stochastic-calculus-brownian-motion',
    part: 'Calculus & Analysis',
    domain: 'Stochastic Analysis',
    title: 'Stochastic Calculus & Brownian Motion',
    subtitle: 'Integrating and differentiating along continuous, nowhere-differentiable random paths.',
    summary: 'Because Brownian paths wiggle violently enough to accumulate nonzero quadratic variation $(dB_t)^2 = dt$, ordinary chain rules fail. Itô calculus replaces them with a second-order stochastic rule powering diffusion physics and mathematical finance.',
    readTime: '12 min read',
    relatedModel: 'random-walk',
    sections: [
      {
        id: 'math-21-s1',
        title: 'Standard Brownian Motion & Quadratic Variation',
        paragraphs: [
          'A **standard Brownian motion** (Wiener process) $B_t$ satisfies: $B_0 = 0$, independent stationary Gaussian increments $B_t - B_s \\sim \\mathcal{N}(0, t - s)$, and almost surely continuous sample paths. Yet with probability $1$, $B_t$ is **nowhere differentiable** and has infinite total variation on every interval.',
          'Its decisive signature is finite, deterministic **quadratic variation**: summing squared increments over fine partitions converges in probability to elapsed time, $\\sum (\\Delta B_i)^2 \\to t$. Heuristically, $|\\Delta B_t| \\sim \\sqrt{dt}$, yielding the mnemonic multiplication table **$(dB_t)^2 = dt$**, $dt\\,dB_t = 0$, and $(dt)^2 = 0$.',
        ],
        keyPoints: [
          { term: 'Scaling Invariance', detail: '$c^{-1/2} B_{ct}$ has the exact same probability law as $B_t$—statistically self-similar.' },
          { term: 'Martingale Property', detail: '$\\mathbb{E}[B_t \\mid \\mathcal{F}_s] = B_s$: conditional expected future value equals current value.' },
          { term: 'Reflection Principle', detail: 'Determines exact hitting-time distributions for Brownian motion reaching a barrier.' },
          { term: 'Donsker’s Theorem', detail: 'Rescaled simple random walks converge weakly in path space to Brownian motion.' },
        ],
      },
      {
        id: 'math-21-s2',
        title: 'Itô Integral & Itô’s Lemma',
        paragraphs: [
          'Because Brownian motion lacks finite total variation, ordinary Riemann–Stieltjes integrals $\\int f\\,dB_t$ fail. **Itô’s integral** defines $\\int_0^T H_t\\,dB_t$ as an $L^2$ limit evaluating $H_t$ strictly at the *left endpoint* of each subinterval so the integrand stays non-anticipating (adapted). As a bonus, every square-integrable Itô integral is a zero-mean **martingale** obeying the **Itô isometry** $\\mathbb{E}[(\\int H_t\\,dB_t)^2] = \\mathbb{E}[\\int H_t^2\\,dt]$.',
          'Expanding a smooth function $f(t, X_t)$ to second order retains the $(dB_t)^2 = dt$ term, producing **Itô’s Lemma**: for $dX_t = \\mu\\,dt + \\sigma\\,dB_t$, $df = (f_t + \\mu f_x + \\frac{1}{2}\\sigma^2 f_{xx})\\,dt + \\sigma f_x\\,dB_t$. That extra $\\frac{1}{2}\\sigma^2 f_{xx}$ convexity term explains why $\\int_0^T B_t\\,dB_t = \\frac{1}{2}(B_T^2 - T)$ instead of $\\frac{1}{2}B_T^2$.',
        ],
        comparison: {
          heading: 'Itô vs. Stratonovich Stochastic Integrals',
          columns: ['Feature', 'Itô Integral', 'Stratonovich Integral'],
          rows: [
            ['Evaluation point', 'Left endpoint (adapted)', 'Midpoint of subinterval'],
            ['Chain rule', 'Extra $\\frac{1}{2}\\sigma^2 f_{xx}\\,dt$ term', 'Standard classical chain rule'],
            ['Martingale property', 'Always preserved', 'Not preserved directly'],
            ['Primary domain', 'Finance, stochastic filtering', 'Physics, manifolds, Wong–Zakai'],
          ],
        },
      },
      {
        id: 'math-21-s3',
        title: 'SDEs, Feynman–Kac & Applications',
        paragraphs: [
          'Stochastic differential equations (SDEs) govern phenomena from Ornstein–Uhlenbeck velocity relaxation to geometric Brownian motion $dS_t = \\mu S_t\\,dt + \\sigma S_t\\,dB_t$ (yielding $S_t = S_0 e^{(\\mu - \\sigma^2/2)t + \\sigma B_t}$—note the volatility drag $-\\sigma^2/2$).',
          'The **Feynman–Kac formula** and **Fokker–Planck (Kolmogorov) PDEs** bridge random trajectories directly to deterministic partial differential equations, underpinning Black–Scholes option hedging, Langevin dynamics, and modern score-based generative diffusion models.',
        ],
        principle: {
          label: 'Itô’s Lemma',
          statement: '$df(t, X_t) = \\left(f_t + \\mu f_x + \\tfrac{1}{2}\\sigma^2 f_{xx}\\right)dt + \\sigma f_x\\,dB_t$.',
        },
      },
    ],
    thinkers: [
      { name: 'Norbert Wiener', years: '1894–1964', contribution: 'Constructed rigorous probability measure on continuous Brownian paths.' },
      { name: 'Kiyosi Itô', years: '1915–2008', contribution: 'Invented stochastic integration, Itô’s lemma, and SDE calculus.' },
      { name: 'Mark Kac & Richard Feynman', years: '1947–1949', contribution: 'Linked expectations of stochastic diffusions directly to parabolic PDEs.' },
    ],
    coreTerms: ['Brownian Motion', 'Quadratic Variation', 'Itô Integral', 'Itô’s Lemma', 'Martingale'],
    takeaways: [
      'Brownian paths have nonzero quadratic variation $(dB_t)^2 = dt$, forcing a second-order chain rule.',
      'Left-endpoint Itô integration preserves the martingale property at the cost of a convexity drift term.',
      'Fokker–Planck and Feynman–Kac link microscopic noise directly to macroscopic PDEs.',
    ],
  },
  {
    id: 'math-22',
    number: '22',
    slug: 'category-theory-universal-properties',
    part: 'Discrete & Applied',
    domain: 'Category Theory',
    title: 'Category Theory & Universal Properties',
    subtitle: 'Understanding mathematical structures entirely through the maps between them rather than their elements.',
    summary: 'Category theory abstracts objects and composable morphisms across algebra, topology, logic, and computation—using functors, natural transformations, adjunctions, and the Yoneda lemma to reveal identical patterns hiding in separate fields.',
    readTime: '11 min read',
    sections: [
      {
        id: 'math-22-s1',
        title: 'Categories, Morphisms & Universal Properties',
        paragraphs: [
          'A **category** $\\mathcal{C}$ consists of objects and arrows (morphisms) $f : A \\to B$ with associative composition and identity arrows $\\mathrm{id}_A$. Examples span $\\mathbf{Set}$ (sets and functions), $\\mathbf{Grp}$ (groups and homomorphisms), $\\mathbf{Top}$ (spaces and continuous maps), and even a single poset ($a \\to b$ iff $a \\le b$).',
          'Instead of defining products or quotients via internal elements, category theory characterizes them by **universal properties**—unique factorization diagrams. Thus Cartesian products ($\\mathbf{Set}$), direct products ($\\mathbf{Grp}$), product topologies ($\\mathbf{Top}$), and logical conjunction ($\\mathbf{Prop}$) are literally the *same* categorical product, unique up to unique isomorphism.',
        ],
        keyPoints: [
          { term: 'Isomorphism', detail: 'Arrow $f : A \\to B$ with a two-sided inverse $g$ ($gf = \\mathrm{id}_A$, $fg = \\mathrm{id}_B$).' },
          { term: 'Duality ($\\mathcal{C}^{\\mathrm{op}}$)', detail: 'Reversing all arrows turns products into coproducts, kernels into cokernels, and theorems into dual theorems free of charge.' },
          { term: 'Limits & Colimits', detail: 'Unify products, pullbacks, intersections, equalizers, and disjoint unions under one diagram language.' },
          { term: 'Monoid as Category', detail: 'A single-object category whose endomorphisms compose associatively.' },
        ],
      },
      {
        id: 'math-22-s2',
        title: 'Functors, Natural Transformations & Yoneda',
        paragraphs: [
          'A **functor** $F : \\mathcal{C} \\to \\mathcal{D}$ maps objects and arrows while preserving identities and composition—homology $H_k : \\mathbf{Top} \\to \\mathbf{Ab}$ and fundamental groups $\\pi_1 : \\mathbf{Top}_* \\to \\mathbf{Grp}$ are functors, automatically enforcing homotopy/homeomorphism invariance. A **natural transformation** $\\eta : F \\Rightarrow G$ translates between two functors coherently without arbitrary basis choices (like $V \\to V^{**}$ for finite vector spaces).',
          'The **Yoneda lemma** asserts that an object $A$ is completely determined (up to unique isomorphism) by the pattern of all arrows into it: $\\mathrm{Nat}(\\mathrm{Hom}(-, A), F) \\cong F(A)$. It generalizes Cayley’s theorem for groups and justifies studying schemes via their functors of points.',
        ],
        comparison: {
          heading: 'Levels of Abstraction in Category Theory',
          columns: ['Level', 'Connects', 'Key Example'],
          rows: [
            ['Morphism', 'Object $\\to$ Object', 'Continuous map $f : X \\to Y$'],
            ['Functor', 'Category $\\to$ Category', 'Homology $H_n : \\mathbf{Top} \\to \\mathbf{Ab}$'],
            ['Natural Transf.', 'Functor $\\Rightarrow$ Functor', 'Double-dual $V \\hookrightarrow V^{**}$'],
            ['Adjunction', 'Inverse-like Functor Pair', 'Free group $\\dashv$ Forgetful functor'],
          ],
        },
      },
      {
        id: 'math-22-s3',
        title: 'Adjunctions, Monads & Functional Computing',
        paragraphs: [
          'An **adjunction** $F \\dashv G$ captures optimal free-vs-forgetful pairs via natural bijection $\\mathrm{Hom}_{\\mathcal{D}}(FX, Y) \\cong \\mathrm{Hom}_{\\mathcal{C}}(X, GY)$—like free vector spaces over sets, Stone–Čech compactification, and currying ($A \\times B \\to C \\iff A \\to C^B$).',
          'Every adjunction generates a **monad** $T = G \\circ F$, which computer science adopted directly inside pure functional languages (Haskell, Scala) to sequence side effects, state, exceptions, and asynchronous computation safely.',
        ],
        principle: {
          label: 'Yoneda Lemma',
          statement: 'For any presheaf $F : \\mathcal{C}^{\\mathrm{op}} \\to \\mathbf{Set}$, $\\mathrm{Nat}(\\mathrm{Hom}_{\\mathcal{C}}(-, A), F) \\cong F(A)$ naturally in $A$ and $F$.',
        },
      },
    ],
    thinkers: [
      { name: 'Samuel Eilenberg & Saunders Mac Lane', years: '1945', contribution: 'Defined categories, functors, and natural transformations to formalize algebraic topology.' },
      { name: 'Nobuo Yoneda', years: '1930–1996', contribution: 'Formulated the Yoneda lemma characterizing objects via representable functors.' },
      { name: 'William Lawvere', years: '1937–2023', contribution: 'Connected categorical logic, toposes, and elementary foundations of mathematics.' },
    ],
    coreTerms: ['Category', 'Universal Property', 'Functor', 'Natural Transformation', 'Yoneda Lemma'],
    takeaways: [
      'Universal properties define objects by their external arrows, unifying seemingly unrelated constructions.',
      'Reversing arrows yields dual definitions and theorems systematically via $\\mathcal{C}^{\\mathrm{op}}$.',
      'Adjunctions and monads translate directly from algebra and logic into typed functional programming.',
    ],
  },
  {
    id: 'math-23',
    number: '23',
    slug: 'convex-discrete-optimization',
    part: 'Discrete & Applied',
    domain: 'Optimization',
    title: 'Convex & Discrete Optimization',
    subtitle: 'Duality, KKT optimality, conditioning, and first-order algorithms powering engineering and machine learning.',
    summary: 'Convex optimization identifies the broad frontier where every local minimum is global and Lagrangian duality reveals exact optimality certificates; discrete optimization extends these tools to combinatorial integer choices via relaxations and branch-and-bound.',
    readTime: '11 min read',
    relatedModel: 'gradient-descent',
    sections: [
      {
        id: 'math-23-s1',
        title: 'Convex Sets, Functions & Duality',
        paragraphs: [
          'A set $C$ is **convex** if every line segment joining two points in $C$ stays in $C$; a function $f$ is convex if its epigraph is convex ($\\nabla^2 f \\succeq 0$ when twice differentiable). Crucial problem classes form a clean nesting: **LP $\\subset$ QP $\\subset$ SOCP $\\subset$ SDP**.',
          'Associating dual multipliers $\\lambda \\ge 0$ to inequalities $g_i(x) \\le 0$ builds the Lagrangian $L(x, \\lambda) = f(x) + \\lambda^\\top g(x)$. Weak duality ($d^* \\le p^*$) always holds; under **Slater’s condition** (a strictly feasible interior point), **strong duality** holds ($d^* = p^*$) and the **KKT conditions** become both necessary and sufficient for global optimality.',
        ],
        keyPoints: [
          { term: 'Complementary Slackness', detail: '$\\lambda_i^* g_i(x^*) = 0$: inactive constraints carry zero shadow price.' },
          { term: 'Dual Variable Meaning', detail: '$\\lambda_i^*$ equals sensitivity $\\partial p^* / \\partial b_i$ of optimal value to relaxing constraint $i$.' },
          { term: 'Proximal Operator', detail: 'Handles non-smooth regularizers like $\\ell_1$ (LASSO sparsity) without needing gradients.' },
          { term: 'Interior-Point Methods', detail: 'Use log-barriers to solve LPs/SDPs in polynomial time to machine precision.' },
        ],
      },
      {
        id: 'math-23-s2',
        title: 'Gradient Descent, Conditioning & Acceleration',
        paragraphs: [
          'First-order gradient descent $x_{k+1} = x_k - \\eta \\nabla f(x_k)$ scales to millions of variables where Hessians cannot fit in memory. For an $L$-smooth, $\\mu$-strongly convex objective, convergence speed depends directly on the **condition number** $\\kappa = L/\\mu$ (ratio of largest to smallest curvature).',
          'Standard gradient descent zig-zags violently down narrow valleys, requiring $O(\\kappa \\log(1/\\varepsilon))$ iterations. **Nesterov acceleration** and heavy-ball momentum damp cross-valley oscillations, slashing iterations to the information-theoretically optimal $O(\\sqrt{\\kappa} \\log(1/\\varepsilon))$.',
        ],
        comparison: {
          heading: 'Optimization Families & Typical Trade-offs',
          columns: ['Method', 'Cost / Iteration', 'Convergence Rate'],
          rows: [
            ['Gradient Descent', '$O(n)$', '$O((1 - 1/\\kappa)^k)$ linear'],
            ['Nesterov Momentum', '$O(n)$', '$O((1 - 1/\\sqrt{\\kappa})^k)$ accelerated'],
            ['Newton’s Method', '$O(n^3)$ Hessian solve', 'Quadratic near optimum'],
            ['LP Simplex / Barrier', 'Sparse linear solves', 'Exact finite / poly-time'],
          ],
        },
      },
      {
        id: 'math-23-s3',
        title: 'Integer Programming & Convex Relaxations',
        paragraphs: [
          'Requiring discrete decisions $x \\in \\{0, 1\\}^n$ (scheduling, routing, kidney exchange) jumps from polynomial time to **NP-hard**. Practical solvers relax integrality to $x \\in [0,1]^n$ to obtain fast lower bounds, tighten them with **cutting planes**, and prune trees with **branch-and-bound**.',
          'When a constraint matrix is **totally unimodular** (such as network flows and bipartite matchings), LP vertices automatically land on integers—delivering discrete optimality free of charge.',
        ],
        principle: {
          label: 'KKT Complementary Slackness',
          statement: 'At an optimal primal–dual pair $(x^*, \\lambda^*)$, $\\lambda_i^* \\ge 0$, $g_i(x^*) \\le 0$, and $\\lambda_i^* g_i(x^*) = 0$.',
        },
      },
    ],
    thinkers: [
      { name: 'George Dantzig', years: '1914–2005', contribution: 'Invented the simplex method launching modern linear programming.' },
      { name: 'Harold Kuhn & Albert Tucker', years: '1951', contribution: 'Formulated KKT optimality conditions for nonlinear constrained optimization.' },
      { name: 'Yurii Nesterov', years: 'b. 1956', contribution: 'Proved optimal accelerated first-order gradient rates and analyzed interior-point barriers.' },
    ],
    coreTerms: ['Convex Optimization', 'KKT Conditions', 'Strong Duality', 'Condition Number', 'Branch-and-Bound'],
    takeaways: [
      'Slater’s condition guarantees strong duality and makes KKT conditions exact certificates of optimality.',
      'High condition number $\\kappa$ causes gradient zig-zagging; momentum accelerates rate from $\\kappa$ to $\\sqrt{\\kappa}$.',
      'Convex relaxations supply fast global bounds that power discrete integer solvers.',
    ],
  },
  {
    id: 'math-24',
    number: '24',
    slug: 'numerical-analysis-stability-fem',
    part: 'Discrete & Applied',
    domain: 'Numerical Analysis',
    title: 'Numerical Analysis, Stability & Finite Elements',
    subtitle: 'Solving continuous equations accurately on finite floating-point machines without amplifying rounding error.',
    summary: 'Numerical analysis quantifies discretization error, floating-point rounding, and problem conditioning—turning Newton root-finding, Runge–Kutta time stepping, and finite-element PDE meshes into reliable engineering solvers.',
    readTime: '11 min read',
    relatedModel: 'newton-method',
    sections: [
      {
        id: 'math-24-s1',
        title: 'Conditioning vs. Stability & Floating Point',
        paragraphs: [
          'IEEE 754 double precision represents numbers with 53 bits of significand (machine epsilon $\\varepsilon_{\\mathrm{mach}} \\approx 2.2 \\times 10^{-16}$). A problem’s **condition number** measures intrinsic output sensitivity to input noise—independent of algorithm—whereas **stability** measures whether an algorithm avoids amplifying rounding errors unnecessarily.',
          'Solving $Ax = b$ illustrates the danger: forming normal equations $A^\\top A x = A^\\top b$ squares the condition number from $\\kappa(A)$ to $\\kappa(A)^2$, losing half the digits of precision on ill-conditioned regressions. Using Householder **QR factorization** or SVD keeps error bounded near $\\kappa(A)\\varepsilon_{\\mathrm{mach}}$ (**backward stability**).',
        ],
        keyPoints: [
          { term: 'Backward Stability', detail: 'Algorithm returns the *exact* answer to a slightly perturbed input ($\\Delta x / x = O(\\varepsilon_{\\mathrm{mach}})$).' },
          { term: 'Catastrophic Cancellation', detail: 'Subtracting two nearly equal rounded numbers wipes out leading significant digits.' },
          { term: 'Forward Error Bound', detail: 'Forward error $\\lesssim$ (condition number) $\\times$ (backward error).' },
          { term: 'Iterative Krylov Solvers', detail: 'Conjugate Gradient and GMRES solve massive sparse SPD/general linear systems without full factorization.' },
        ],
      },
      {
        id: 'math-24-s2',
        title: 'Root-Finding & ODE Integration',
        paragraphs: [
          '**Newton–Raphson iteration** $x_{k+1} = x_k - f(x_k)/f\'(x_k)$ achieves **quadratic convergence** near a simple root—doubling correct decimal digits every step—yet can overshoot, cycle, or diverge if $f\'(x_k) \\approx 0$ or $x_0$ starts far away. Practical solvers safeguard Newton with bisection bracketing (Brent’s method).',
          'For ODEs $\\dot{y} = f(t, y)$, explicit methods like Euler or **RK4** are cheap per step yet blow up on **stiff** equations (mixing fast and slow timescales) unless $\\Delta t$ is tiny. Implicit schemes like Backward Euler or BDF remain **A-stable**, permitting large time steps controlled strictly by accuracy rather than blow-up.',
        ],
        comparison: {
          heading: 'Root-Finding & Discretization Error Orders',
          columns: ['Method', 'Convergence / Order', 'Main Failure Mode'],
          rows: [
            ['Bisection', 'Linear (halves bracket)', 'Slow; needs sign change'],
            ['Newton–Raphson', 'Quadratic near simple root', 'Cycles / diverges if $f\' \\approx 0$'],
            ['Explicit RK4', '$O(h^4)$ local/global', 'Instability on stiff ODEs'],
            ['Implicit Back-Euler', '$O(h)$ A-stable', 'Nonlinear solve per step'],
          ],
        },
      },
      {
        id: 'math-24-s3',
        title: 'Lax Equivalence & Finite Elements (FEM)',
        paragraphs: [
          'For consistent linear PDE discretizations, the **Lax Equivalence Theorem** delivers the unifying rule: **convergence $\\iff$ stability**. Finite differences struggle on irregular curved geometries like wings or hearts.',
          'The **Finite Element Method (FEM)** reformulates PDEs into their integral **weak form** $\\int \\nabla u \\cdot \\nabla v = \\int f v$, meshes the domain into triangles or tetrahedra, and solves for piecewise-polynomial basis weights via **Galerkin projection**—producing sparse symmetric matrices guaranteed to converge via Céa’s lemma.',
        ],
        principle: {
          label: 'Lax Equivalence Theorem',
          statement: 'For a well-posed linear IVP and consistent finite-difference scheme, convergence $\\iff$ numerical stability.',
        },
      },
    ],
    thinkers: [
      { name: 'Carl Friedrich Gauss', years: '1777–1855', contribution: 'Developed Gaussian elimination and least-squares error estimation.' },
      { name: 'James Wilkinson', years: '1919–1986', contribution: 'Formalized backward error analysis for floating-point linear algebra.' },
      { name: 'Richard Courant', years: '1888–1972', contribution: 'Pioneered piecewise-linear triangular elements laying the basis for FEM and CFL stability.' },
    ],
    coreTerms: ['Condition Number', 'Backward Stability', 'Newton–Raphson', 'Stiff ODE', 'Finite Element Method'],
    takeaways: [
      'Conditioning belongs to the mathematical problem; stability belongs to the chosen algorithm.',
      'Newton converges quadratically when well-started, while stiff systems demand implicit stability.',
      'Lax Equivalence and Galerkin weak forms turn PDE simulations into provably convergent sparse linear algebra.',
    ],
  },
];
