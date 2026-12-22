import type { Chapter } from '../types';

export const MATH_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'math-07',
    number: '07',
    slug: 'limits-derivatives-optimization',
    part: 'Calculus & Analysis',
    domain: 'Differential Calculus',
    title: 'Limits, Derivatives & Optimization',
    subtitle: 'Rigorous $\\varepsilon$–$\\delta$ limits, instantaneous rate of change, multivariable gradients, and convexity.',
    summary: 'Continuity, chain rule, Taylor series, Jacobian/Hessian matrices, Lagrange multipliers, and convex optimization.',
    readTime: '8 min read',
    relatedModel: 'derivative-integral',
    sections: [
      {
        id: 'limits-and-derivative',
        title: 'Making Infinitesimals Rigorous',
        paragraphs: [
          'Calculus resolves Zeno-style motion paradoxes by defining instantaneous velocity as the limit of average rates over shrinking intervals: $f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h)-f(x)}{h}$. In the 19th century, Cauchy and Weierstrass banished vague "infinitesimals" via the quantified $\\varepsilon$–$\\delta$ definition.',
          'Differentiability implies continuity, yet the converse fails dramatically: $|x|$ has a sharp corner at $0$, and Weierstrass constructed everywhere-continuous functions that are nowhere differentiable—the precursors of fractal geometry.'
        ],
        principle: {
          label: 'Taylor Series Expansion',
          statement: '$$f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!}(x - a)^n$$',
        },
        keyPoints: [
          { term: 'Chain Rule', detail: 'Differentiates compositions by multiplying local linear approximations: $(f \\circ g)\'(x) = f\'(g(x)) g\'(x)$; generalizes to backpropagation.' },
          { term: 'Mean Value Theorem', detail: 'Any smooth curve on $[a,b]$ hits its average secant slope at some interior point $c$: $f\'(c) = \\frac{f(b)-f(a)}{b-a}$.' },
        ],
      },
      {
        id: 'multivariable-optimization',
        title: 'Gradients, Hessians, and Constrained Optimization',
        paragraphs: [
          'In $\\mathbb{R}^n$, the gradient $\\nabla f$ points along steepest ascent while the Jacobian generalizes the derivative to vector maps. Second-order curvature resides in the symmetric Hessian matrix $H_{ij} = \\partial^2 f / \\partial x_i \\partial x_j$: positive-definite Hessians certify strict local minima, mixed signs expose saddle points.',
          'When minimizing $f(x)$ subject to $g(x) = 0$, optima occur where the objective and constraint level sets run tangent—producing Lagrange multipliers: $\\nabla f(x) = \\lambda \\nabla g(x)$.'
        ],
        keyPoints: [
          { term: 'Gradient', detail: 'Vector of partial derivatives pointing in the direction of fastest local increase of a scalar field.' },
          { term: 'Hessian Matrix', detail: 'Symmetric matrix of second partials classifying critical points as minima, maxima, or saddles.' },
          { term: 'Lagrange Multiplier', detail: 'Condition $\\nabla f = \\lambda \\nabla g$ characterizing constrained extrema; $\\lambda$ measures shadow price/sensitivity to constraint relaxation.' },
        ],
      },
      {
        id: 'convexity',
        title: 'Why Convexity Separates Easy From Hard Optimization',
        paragraphs: [
          'A function is convex when the chord connecting any two points lies on or above its graph (equivalently $H \\succeq 0$ for smooth functions). Inside convex optimization, every local minimum is guaranteed to be a global minimum—explaining why linear programming, least squares, and SVMs solve reliably to optimality.',
          'Modern deep learning optimizes fiercely non-convex loss landscapes, relying on stochastic gradient descent, momentum, and overparameterization geometry where most critical points are escapeable saddle points rather than trapped poor minima.'
        ],
        comparison: {
          heading: 'Local vs. Global Optimization Regimes',
          columns: ['Regime', 'Critical Point Behavior', 'Typical Algorithm'],
          rows: [
            ['Strictly Convex', 'Unique global minimum', 'Gradient descent, Newton’s method, interior point'],
            ['Convex (non-smooth)', 'Connected set of global minima', 'Subgradient descent, proximal methods'],
            ['Non-Convex (smooth)', 'Local minima & high-dim saddles', 'SGD with momentum, Adam, restarts'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Isaac Newton & Gottfried Leibniz', years: '1642–1727', contribution: 'Independently created differential and integral calculus and the Fundamental Theorem.' },
      { name: 'Karl Weierstrass', years: '1815–1897', contribution: 'Formalized $\\varepsilon$–$\\delta$ rigor and exhibited nowhere-differentiable continuous functions.' },
    ],
    coreTerms: ['Chain Rule', 'Mean Value Theorem', 'Gradient', 'Hessian Matrix', 'Lagrange Multiplier', 'Convexity'],
    takeaways: [
      'Derivatives approximate curved functions locally by linear maps—scalars in 1D, Jacobians in $n$D.',
      'Constrained optima satisfy $\\nabla f = \\lambda \\nabla g$ because any component of $\\nabla f$ tangent to the constraint allows further improvement.',
      'Convexity converts local search directly into guaranteed global optimality.',
    ],
  },
  {
    id: 'math-08',
    number: '08',
    slug: 'integration-measure-vector',
    part: 'Calculus & Analysis',
    domain: 'Integral & Vector Calculus',
    title: 'Integration, Measure & Vector Calculus',
    subtitle: 'Riemann vs. Lebesgue integration, the Fundamental Theorem, and Stokes’ grand unification.',
    summary: 'FTC, measure theory, $\\sigma$-algebras, gradient/divergence/curl, and generalized Stokes’ theorem.',
    readTime: '8 min read',
    sections: [
      {
        id: 'riemann-vs-lebesgue',
        title: 'Fundamental Theorem and Lebesgue Integration',
        paragraphs: [
          'The Fundamental Theorem of Calculus (FTC) links differentiation and accumulation: $\\int_a^b f\'(x)\\,dx = f(b) - f(a)$. Riemann’s integral partitions the horizontal domain into narrow rectangles—working cleanly on continuous functions, yet stumbling on wildly discontinuous ones like the Dirichlet function ($1$ on $\\mathbb{Q}$, $0$ on $\\mathbb{R}\\setminus\\mathbb{Q}$).',
          'Henri Lebesgue revolutionized integration by partitioning the vertical range instead, measuring the "size" (Lebesgue measure) of preimage sets. Because $\\mathbb{Q}$ has measure zero, the Dirichlet function integrates effortlessly to $0$, and limit-integral swaps gain clean theorems (Dominated Convergence)—laying the exact foundation for modern probability theory.'
        ],
        principle: {
          label: 'Generalized Stokes’ Theorem',
          statement: '$$\\int_{\\Omega} d\\omega = \\int_{\\partial \\Omega} \\omega$$',
        },
        keyPoints: [
          { term: 'Lebesgue Measure', detail: 'Countably additive extension of length/area/volume assigning measure $0$ to countable sets like $\\mathbb{Q}$.' },
          { term: 'Dominated Convergence', detail: 'Specifies when limits and integrals commute safely inside Lebesgue integration.' },
        ],
      },
      {
        id: 'vector-calculus-operators',
        title: 'Divergence, Curl, and Differential Forms',
        paragraphs: [
          'Vector calculus tracks flux and circulation across 3D fields: divergence ($\\nabla \\cdot \\mathbf{F}$) measures net outward source density at a point, while curl ($\\nabla \\times \\mathbf{F}$) measures local rotational spin. The identities $\\nabla \\times (\\nabla f) = 0$ and $\\nabla \\cdot (\\nabla \\times \\mathbf{F}) = 0$ reflect a single topological fact: the boundary of a boundary is always empty ($\\partial^2 = 0$).',
          'All four classical integral theorems—FTC, Green’s, Stokes’, and Divergence—are special cases of one equation on differential forms: $\\int_\\Omega d\\omega = \\int_{\\partial \\Omega} \\omega$.'
        ],
        comparison: {
          heading: 'Classical Integral Theorems as Special Cases of Stokes',
          columns: ['Theorem', 'Region $\\Omega$ & Boundary $\\partial\\Omega$', 'Physical Meaning'],
          rows: [
            ['FTC (1D)', 'Interval $[a,b]$; endpoints $\\{a,b\\}$', 'Accumulated rate equals net change'],
            ['Green’s Theorem (2D)', 'Region $D$; closed loop $\\partial D$', 'Total interior curl equals boundary circulation'],
            ['Stokes’ Theorem (3D)', 'Surface $S$; rim curve $\\partial S$', 'Flux of curl equals loop circulation (Faraday)'],
            ['Divergence Theorem (3D)', 'Volume $V$; enclosing surface $\\partial V$', 'Interior sources equal net outward flux (Gauss)'],
          ],
        },
      },
      {
        id: 'sigma-algebras',
        title: 'Why Measure Theory Requires $\\sigma$-Algebras',
        paragraphs: [
          'With the Axiom of Choice, one cannot assign a translation-invariant, countably additive volume to *every* subset of $\\mathbb{R}$ (Vitali non-measurable sets) or prevent the Banach–Tarski paradox in $\\mathbb{R}^3$. Measure theory therefore restricts valid events to a $\\sigma$-algebra—closed under complements and countable unions.',
          'Kolmogorov (1933) immediately adopted measure theory to axiomatize probability: a probability space $(\\Omega, \\mathcal{F}, P)$ is simply a measure space with total measure $P(\\Omega) = 1$.'
        ],
        keyPoints: [
          { term: 'Sigma-Algebra', detail: 'Collection of measurable sets closed under complements and countable unions, preventing non-measurable paradoxes.' },
          { term: 'Divergence & Curl', detail: 'Differential operators measuring infinitesimal outward flux density and local circulation/spin.' },
          { term: 'Vitali Set', detail: 'Non-measurable subset of $[0,1]$ built using Axiom of Choice, demonstrating why not all subsets have well-defined length.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Henri Lebesgue', years: '1875–1941', contribution: 'Created measure-theoretic integration enabling modern probability and functional analysis.' },
      { name: 'Élie Cartan', years: '1869–1951', contribution: 'Unified vector calculus under exterior differential forms and Stokes’ theorem.' },
    ],
    coreTerms: ['Lebesgue Measure', 'Dominated Convergence', 'Sigma-Algebra', 'Divergence & Curl', 'Generalized Stokes’ Theorem', 'Vitali Set'],
    takeaways: [
      'Lebesgue integration slices by output height rather than input width, cleanly handling discontinuities and probability densities.',
      'FTC, Green’s, Stokes’, and Divergence theorems are all instances of one law: $\\int_\\Omega d\\omega = \\int_{\\partial\\Omega} \\omega$.',
      'Non-measurable sets explain why probability and integration require $\\sigma$-algebras rather than arbitrary power sets.',
    ],
  },
  {
    id: 'math-09',
    number: '09',
    slug: 'real-complex-fourier',
    part: 'Calculus & Analysis',
    domain: 'Analysis',
    title: 'Real, Complex & Fourier Analysis',
    subtitle: 'Completeness, Euler’s formula, Cauchy’s integral theorem, and spectral decomposition.',
    summary: 'Uniform convergence, holomorphic rigidity, residue calculus, Fourier transforms, and uncertainty.',
    readTime: '9 min read',
    relatedModel: 'complex-plane',
    sections: [
      {
        id: 'complex-analysis-rigidity',
        title: 'Complex Differentiability and Holomorphic Rigidity',
        paragraphs: [
          'Requiring a complex derivative $f\'(z) = \\lim_{h \\to 0} \\frac{f(z+h)-f(z)}{h}$ to yield the exact same value along *every* direction in the complex plane imposes the Cauchy–Riemann equations—forcing dramatic rigidity unlike real calculus.',
          'Once a complex function is differentiable once on an open set (holomorphic), it is automatically infinitely differentiable and equals its own convergent power series! Cauchy’s integral theorem shows integrals around closed loops vanish unless they enclose singularities, evaluated effortlessly via the Residue Theorem.'
        ],
        principle: {
          label: 'Euler’s Formula',
          statement: '$$e^{i\\theta} = \\cos\\theta + i\\sin\\theta \\implies e^{i\\pi} + 1 = 0$$',
        },
        keyPoints: [
          { term: 'Holomorphic Function', detail: 'Complex-differentiable on an open set; automatically analytic, infinitely smooth, and conformal where $f\'(z) \\neq 0$.' },
          { term: 'Cauchy’s Residue Theorem', detail: 'Evaluates closed-contour integrals—and tricky real integrals—purely by summing local singularity coefficients ($2\\pi i \\sum \\operatorname{Res}$).' },
        ],
      },
      {
        id: 'fourier-analysis',
        title: 'Fourier Analysis: Time vs. Frequency',
        paragraphs: [
          'Fourier analysis decomposes functions into orthogonal complex exponentials $e^{i\\omega t}$. On the real line, the continuous Fourier transform maps time-domain signals into frequency spectra: $$\\hat{f}(\\xi) = \\int_{-\\infty}^{\\infty} f(t) e^{-2\\pi i \\xi t}\\, dt.$$',
          'Its superpower is turning calculus into algebra: differentiation becomes multiplication by $2\\pi i \\xi$, and messy convolutions become simple pointwise products! This turns PDEs like the heat equation, optics diffraction, audio filtering, and MRI reconstruction into direct spectral operations.'
        ],
        keyPoints: [
          { term: 'Convolution Theorem', detail: 'Fourier transform maps time-domain convolution into pointwise multiplication: $\\widehat{f * g} = \\hat{f} \\cdot \\hat{g}$.' },
          { term: 'Parseval / Plancherel', detail: 'Preserves total signal energy identically between time and frequency domains: $\\|f\\|_2 = \\|\\hat{f}\\|_2$.' },
          { term: 'Uncertainty Principle', detail: 'A nonzero signal cannot be arbitrarily localized simultaneously in time and frequency ($\\Delta t \\cdot \\Delta \\xi \\ge \\frac{1}{4\\pi}$)—pure harmonic analysis, before quantum mechanics.' },
        ],
      },
      {
        id: 'real-analysis-convergence',
        title: 'Uniform Convergence and Functional Spaces',
        paragraphs: [
          'Pointwise convergence of continuous functions can fail to preserve continuity or integrals. Uniform convergence bounds the worst-case gap $\\sup_x |f_n(x) - f(x)| \\to 0$, guaranteeing continuity and integral limits survive.',
          'Treating functions themselves as vectors yields infinite-dimensional Hilbert spaces ($L^2$), where Fourier series are simply orthogonal projections onto basis vectors—unifying linear algebra, PDEs, signal processing, and quantum mechanics.'
        ],
        comparison: {
          heading: 'Real vs. Complex Differentiability',
          columns: ['Property', 'Real Smoothness', 'Complex Holomorphy'],
          rows: [
            ['$C^1 \\implies C^\\infty$', 'False ($|x|x$ is $C^1$ not $C^2$)', 'Always true'],
            ['$C^\\infty \\implies$ Analytic', 'False ($e^{-1/x^2}$)', 'Always true'],
            ['Bounded entire functions', 'Non-constant possible ($\\sin x$)', 'Must be constant (Liouville’s theorem)'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Joseph Fourier', years: '1768–1830', contribution: 'Decomposed heat conduction profiles into trigonometric series.' },
      { name: 'Augustin-Louis Cauchy', years: '1789–1857', contribution: 'Established contour integration, residue calculus, and rigorous limit definitions.' },
    ],
    coreTerms: ['Holomorphic Function', 'Cauchy’s Residue Theorem', 'Convolution Theorem', 'Parseval / Plancherel', 'Uncertainty Principle', 'Hilbert Space'],
    takeaways: [
      'Complex differentiability in all 2D directions enforces immense rigidity: once differentiable implies analytic everywhere.',
      'Fourier transforms turn differentiation into multiplication and convolution into pointwise products.',
      'The time–frequency uncertainty bound is a universal mathematical theorem of Fourier pairs, not solely quantum physics.',
    ],
  },
  {
    id: 'math-10',
    number: '10',
    slug: 'combinatorics-generating',
    part: 'Discrete & Applied',
    domain: 'Combinatorics',
    title: 'Combinatorics, Counting & Generating Functions',
    subtitle: 'Bijections, inclusion–exclusion, pigeonhole arguments, recurrences, and formal power series.',
    summary: 'Permutations, binomial identities, Catalan numbers, Stirling approximation, and Ramsey theory.',
    readTime: '7 min read',
    sections: [
      {
        id: 'counting-principles',
        title: 'Bijective Counting and Inclusion–Exclusion',
        paragraphs: [
          'Combinatorics counts finite structures exactly without brute-force enumeration. Binomial coefficients $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ govern subsets, lattice paths, and Pascal’s triangle; stars-and-bars counts multisets/integer compositions.',
          'When sets overlap, inclusion–exclusion prevents double counting by alternating unions and intersections: $|\\bigcup A_i| = \\sum |A_i| - \\sum |A_i \\cap A_j| + \\dots$. Even simpler, the Pigeonhole Principle guarantees collisions whenever $n+1$ items occupy $n$ slots—powering existence proofs across number theory and hashing.'
        ],
        principle: {
          label: 'Inclusion–Exclusion Principle',
          statement: '$$\\left|\\bigcup_{i=1}^n A_i\\right| = \\sum_{\\emptyset \\neq S \\subseteq [n]} (-1)^{|S|-1} \\left|\\bigcap_{i \\in S} A_i\\right|$$',
        },
        keyPoints: [
          { term: 'Bijective Proof', detail: 'Establishes $|A| = |B|$ directly by exhibiting a reversible one-to-one mapping between two structures.' },
          { term: 'Pigeonhole Principle', detail: 'If $n$ items map into $m < n$ bins, at least one bin holds $\\lceil n/m \\rceil$ items.' },
          { term: 'Catalan Numbers', detail: '$C_n = \\frac{1}{n+1}\\binom{2n}{n}$ counts balanced parentheses, binary trees, triangulations, and non-crossing paths.' },
        ],
      },
      {
        id: 'generating-functions',
        title: 'Generating Functions: Turning Counting Into Algebra',
        paragraphs: [
          'An ordinary generating function packs an infinite sequence $(a_n)$ into the coefficients of a formal power series $A(x) = \\sum_{n=0}^\\infty a_n x^n$. Multiplying series automatically encodes convolution (splitting a target total across parts), turning tricky recurrences into simple rational algebra.',
          'Stirling’s formula approximates factorials asymptotically as $n! \\sim \\sqrt{2\\pi n}(n/e)^n$, bridging exact discrete counts straight to continuous entropy and statistical mechanics.'
        ],
        keyPoints: [
          { term: 'Generating Function', detail: 'Formal power series whose coefficients encode a counting sequence, turning recurrences into algebraic equations.' },
          { term: 'Stirling’s Approximation', detail: 'Asymptotic formula $n! \\sim \\sqrt{2\\pi n}(n/e)^n$, yielding $\\ln(n!) \\approx n\\ln n - n$.' },
        ],
      },
      {
        id: 'ramsey-probabilistic',
        title: 'Ramsey Theory and the Probabilistic Method',
        paragraphs: [
          'Ramsey theory shows complete disorder is impossible inside sufficiently large structures: any 2-coloring of the edges of $K_6$ contains a monochromatic triangle ($R(3,3) = 6$). Yet exact Ramsey numbers explode beyond reach—even $R(5,5)$ remains unknown!',
          'Paul Erdős revolutionized combinatorics with the probabilistic method: to prove a rare structure exists without constructing it explicitly, prove that a random choice produces it with strictly positive probability ($P > 0$).'
        ],
        comparison: {
          heading: 'Core Combinatorial Tools',
          columns: ['Tool', 'Solves', 'Signature Result'],
          rows: [
            ['Bijection', 'Equality of two distinct counts', 'Balanced parentheses $\\leftrightarrow$ binary trees ($C_n$)'],
            ['Inclusion–Exclusion', 'Overlapping constraint counting', 'Derangements $D_n \\approx n!/e$'],
            ['Generating Functions', 'Linear & nonlinear recurrences', 'Closed-form Fibonacci & partition formulas'],
            ['Probabilistic Method', 'Non-constructive existence', 'Lower bounds on Ramsey numbers'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Blaise Pascal', years: '1623–1662', contribution: 'Systematized binomial coefficients and combinatorics of chance.' },
      { name: 'Paul Erdős', years: '1913–1996', contribution: 'Pioneered Ramsey theory, random graphs, and the probabilistic method.' },
    ],
    coreTerms: ['Bijective Proof', 'Pigeonhole Principle', 'Catalan Numbers', 'Generating Function', 'Stirling’s Approximation', 'Ramsey Theory'],
    takeaways: [
      'A bijection between two seemingly unrelated families proves their counts match instantly without algebra.',
      'Generating functions let polynomial multiplication and partial fractions solve discrete recurrences automatically.',
      'Sufficiently large networks inevitably hide ordered sub-patterns (Ramsey theory).',
    ],
  },
  {
    id: 'math-11',
    number: '11',
    slug: 'graph-theory-structures',
    part: 'Discrete & Applied',
    domain: 'Graph Theory',
    title: 'Graph Theory, Planarity & Spectral Networks',
    subtitle: 'Degree sums, planarity, matchings, colorings, spectral gaps, and network duality.',
    summary: 'Euler/Hamilton tours, Kuratowski planarity, Hall’s marriage theorem, Four Color Theorem, and Laplacians.',
    readTime: '7 min read',
    sections: [
      {
        id: 'tours-trees-handshaking',
        title: 'Degrees, Trees, and Eulerian Tours',
        paragraphs: [
          'A graph $G = (V, E)$ abstracts pairwise relations. Every edge contributes $2$ to the sum of vertex degrees (Handshaking Lemma: $\\sum_{v \\in V} \\deg(v) = 2|E|$), immediately proving every graph has an even number of odd-degree vertices.',
          'Euler resolved the Königsberg bridges problem in 1736: a connected graph admits a closed trail traversing every edge once iff every vertex has even degree. Trees are connected acyclic graphs satisfying $|E| = |V| - 1$ with a unique path between every pair of vertices.'
        ],
        keyPoints: [
          { term: 'Handshaking Lemma', detail: '$\\sum_v \\deg(v) = 2|E|$ since every undirected edge connects two endpoints.' },
          { term: 'Eulerian vs. Hamiltonian', detail: 'Eulerian circuits cover every *edge* once (polynomial check via degrees); Hamiltonian cycles cover every *vertex* once (NP-complete).' },
        ],
      },
      {
        id: 'planarity-coloring',
        title: 'Planarity, Coloring, and Matchings',
        paragraphs: [
          'A graph is planar if it draws in the plane without edge crossings. Euler’s formula $V - E + F = 2$ bounds planar density to $|E| \\le 3|V| - 6$, proving $K_5$ and $K_{3,3}$ are non-planar (Kuratowski’s theorem: these are the only two obstructions up to subdivision).',
          'Vertex coloring assigns adjacent nodes distinct labels. Every planar graph is 4-colorable (Appel & Haken, 1976—first major computer-assisted proof). Hall’s Marriage Theorem gives an exact condition for perfect bipartite matchings: every subset $S$ on the left must collectively have at least $|S|$ neighbors on the right.'
        ],
        principle: {
          label: 'Planar Euler Formula',
          statement: '$$V - E + F = 2 \\implies |E| \\le 3|V| - 6 \\quad (|V| \\ge 3)$$',
        },
      },
      {
        id: 'spectral-graph-theory',
        title: 'Spectral Graph Theory and the Laplacian',
        paragraphs: [
          'Algebra unlocks global graph structure via the Laplacian matrix $L = D - A$ (degree minus adjacency). Its smallest eigenvalue is always $0$, and the multiplicity of $0$ equals the exact number of connected components!',
          'The second-smallest eigenvalue $\\lambda_2$ (algebraic connectivity / Fiedler value) quantifies bottlenecks: large $\\lambda_2$ means rapid random-walk mixing and strong expander robustness, driving spectral clustering, PageRank, and modern graph neural networks.'
        ],
        comparison: {
          heading: 'Core Graph Theory Milestones',
          columns: ['Result', 'Exact Condition', 'Complexity / Method'],
          rows: [
            ['Eulerian Circuit', 'Connected + all degrees even', '$O(V+E)$ check & construction'],
            ['Bipartite Matching (Hall)', '$|N(S)| \\ge |S|$ for all $S \\subseteq L$', 'Flow / augmenting paths in poly-time'],
            ['Planarity (Kuratowski)', 'No $K_5$ or $K_{3,3}$ subdivision', 'Linear-time planarity test'],
            ['Four Color Theorem', 'Any planar map', '4 colors always suffice (computer-verified)'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Leonhard Euler', years: '1707–1783', contribution: 'Founded graph theory solving the Seven Bridges of Königsberg.' },
      { name: 'Kazimierz Kuratowski', years: '1896–1980', contribution: 'Characterized non-planar graphs exactly via $K_5$ and $K_{3,3}$ subdivisions.' },
    ],
    coreTerms: ['Handshaking Lemma', 'Eulerian vs. Hamiltonian', 'Planar Graph', 'Hall’s Marriage Theorem', 'Four Color Theorem', 'Graph Laplacian'],
    takeaways: [
      'A tiny local invariant—even vertex degrees—completely decides global Eulerian tours, whereas Hamiltonian cycles remain NP-complete.',
      'Planarity forces sparse edges ($|E| \\le 3|V|-6$) and guarantees 4-colorability.',
      'The graph Laplacian translates connectivity and bottlenecks straight into linear-algebra eigenvalues.',
    ],
  },
  {
    id: 'math-12',
    number: '12',
    slug: 'differential-equations-modeling',
    part: 'Discrete & Applied',
    domain: 'Applied Mathematics',
    title: 'Differential Equations, PDEs & Dynamical Modeling',
    subtitle: 'ODEs, phase portraits, stability, linear vs. nonlinear PDEs, and numerical discretization.',
    summary: 'Exponential/harmonic systems, Picard–Lindelöf uniqueness, heat/wave/Laplace PDEs, and stability.',
    readTime: '8 min read',
    sections: [
      {
        id: 'odes-and-phase-portraits',
        title: 'Ordinary Differential Equations and Existence',
        paragraphs: [
          'Laws of nature speak in rates of change rather than closed formulas: Newton’s second law, chemical kinetics, and epidemic SIR models are all ODEs $\\dot{x} = f(x, t)$. The Picard–Lindelöf theorem guarantees a unique local solution whenever $f$ is Lipschitz continuous.',
          'Linear constant-coefficient systems $\\dot{x} = Ax$ are solved completely via matrix exponentials $e^{At}$: negative real eigenvalue parts pull trajectories into stable sinks, positive parts repel them, and imaginary parts generate oscillations.'
        ],
        principle: {
          label: 'Linear Autonomous System Solution',
          statement: '$$\\dot{\\mathbf{x}} = A\\mathbf{x}, \\; \\mathbf{x}(0) = \\mathbf{x}_0 \\implies \\mathbf{x}(t) = e^{At}\\mathbf{x}_0$$',
        },
        keyPoints: [
          { term: 'Picard–Lindelöf Theorem', detail: 'Lipschitz continuity ensures trajectories never merge or split unpredictably—guaranteeing local uniqueness.' },
          { term: 'Phase Portrait', detail: 'Geometric map of system trajectories in state space revealing sinks, sources, saddles, and limit cycles without closed-form formulas.' },
        ],
      },
      {
        id: 'canonical-pdes',
        title: 'The Three Archetypal PDEs',
        paragraphs: [
          'Partial differential equations relate rates across space and time simultaneously. Second-order linear PDEs split cleanly into three behaviors mirroring conic sections: parabolic (diffusion/smoothing), hyperbolic (wave propagation at finite speed), and elliptic (steady-state equilibrium).',
          'Fourier analysis solves all three directly on simple domains by projecting initial profiles onto eigenmodes that decay, oscillate, or balance independently.'
        ],
        comparison: {
          heading: 'Three Canonical Second-Order PDEs',
          columns: ['Type & Equation', 'Core Behavior', 'Physical Examples'],
          rows: [
            ['Parabolic: $u_t = D u_{xx}$', 'Diffusive smoothing; infinite tail speed', 'Heat flow, option pricing (Black–Scholes)'],
            ['Hyperbolic: $u_{tt} = c^2 u_{xx}$', 'Undamped finite-speed waves', 'Acoustics, vibrating strings, Maxwell light'],
            ['Elliptic: $\\nabla^2 u = 0$', 'Smooth equilibrium; min/max on boundary', 'Electrostatics, steady heat, incompressible flow'],
          ],
        },
      },
      {
        id: 'numerical-methods',
        title: 'Numerical Discretization and Stability',
        paragraphs: [
          'Most nonlinear PDEs—notably the Navier–Stokes fluid equations—lack closed-form solutions. Applied mathematics replaces continuous derivatives with finite differences, finite elements (FEM), or spectral discretizations.',
          'Accuracy is useless without stability: explicit time-stepping must satisfy the Courant–Friedrichs–Lewy (CFL) condition so numerical information travels faster than the physical wave, otherwise rounding errors explode exponentially.'
        ],
        keyPoints: [
          { term: 'CFL Condition', detail: 'Stability bound ensuring explicit PDE time steps $\\Delta t$ remain small relative to spatial grid spacing $\\Delta x / c$.' },
          { term: 'Stiff Equations', detail: 'Systems mixing vastly different timescales (fast decay + slow drift), demanding implicit solvers like Backward Euler.' },
          { term: 'Eigenmode Decomposition', detail: 'Expands PDE solutions into spatial basis waves whose time evolution decouples independently.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Pierre-Simon Laplace', years: '1749–1827', contribution: 'Developed potential theory, Laplace transforms, and celestial perturbation analysis.' },
      { name: 'Henri Poincaré', years: '1854–1912', contribution: 'Pioneered qualitative phase-space analysis of nonlinear dynamical systems.' },
    ],
    coreTerms: ['Picard–Lindelöf Theorem', 'Phase Portrait', 'Parabolic PDE', 'Hyperbolic PDE', 'Elliptic PDE', 'CFL Condition'],
    takeaways: [
      'Linear systems $\\dot{x} = Ax$ classify stability directly from eigenvalue real parts.',
      'Parabolic PDEs smooth, hyperbolic PDEs propagate waves at finite speed, and elliptic PDEs solve global boundary equilibria.',
      'Numerical discretization requires stability bounds (like CFL) so tiny rounding errors do not blow up.',
    ],
  },
];
