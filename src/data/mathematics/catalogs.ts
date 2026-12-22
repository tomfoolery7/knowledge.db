import {
  MATH_EXTRA_CONSTANTS,
  MATH_EXTRA_STRUCTURES,
  MATH_EXTRA_THEOREMS,
} from './catalogsExtra';
import type { ReferenceCatalog } from '../types';

const BASE_MATH_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'theorems',
    label: 'Theorems & Identities',
    layout: 'accordion',
    groups: ['Algebra & Number', 'Analysis & Geometry', 'Discrete'],
    entries: [
      {
        id: 'fta',
        name: 'Fundamental Theorem of Arithmetic',
        group: 'Algebra & Number',
        summary: 'Every integer $n \\ge 2$ factors uniquely into prime powers up to order.',
        fields: [
          { label: 'Statement', value: '$n = \\prod_{i=1}^k p_i^{a_i}$' },
          { label: 'Mechanism', value: 'Euclid’s lemma ($p \\mid ab \\Rightarrow p \\mid a$ or $p \\mid b$) locks uniqueness.' },
          { label: 'Boundary', value: 'Fails in general rings like $\\mathbb{Z}[\\sqrt{-5}]$, requiring Dedekind ideals.' },
        ],
        relatedChapter: '02',
      },
      {
        id: 'euler-totient-thm',
        name: 'Euler’s Totient Theorem',
        group: 'Algebra & Number',
        summary: 'Raising a coprime base to $\\varphi(n)$ cycles back to $1 \\pmod n$.',
        fields: [
          { label: 'Statement', value: '$\\gcd(a, n) = 1 \\implies a^{\\varphi(n)} \\equiv 1 \\pmod n$' },
          { label: 'Special Case', value: 'Fermat’s Little Theorem when $n = p$ prime ($\\varphi(p) = p-1$).' },
          { label: 'Application', value: 'Correctness proof of RSA encryption/decryption.' },
        ],
        relatedChapter: '02',
      },
      {
        id: 'lagrange',
        name: 'Lagrange’s Theorem',
        group: 'Algebra & Number',
        summary: 'Subgroup size always divides the size of a finite ambient group.',
        fields: [
          { label: 'Statement', value: '$H \\le G \\implies |H| \\mid |G|$' },
          { label: 'Mechanism', value: 'Left cosets $gH$ partition $G$ into equal-sized disjoint blocks.' },
          { label: 'Converse Warning', value: 'Dividing $|G|$ does not guarantee a subgroup exists (e.g., $A_4$ has no subgroup of order $6$).' },
        ],
        relatedChapter: '04',
      },
      {
        id: 'first-iso',
        name: 'First Isomorphism Theorem',
        group: 'Algebra & Number',
        summary: 'Every structure-preserving map factors cleanly as quotient-by-kernel onto image.',
        fields: [
          { label: 'Statement', value: '$G / \\ker(f) \\cong \\mathrm{im}(f)$' },
          { label: 'Scope', value: 'Holds identically for groups, rings, modules, and vector spaces.' },
          { label: 'Meaning', value: 'Collapsing everything mapped to identity isolates pure structural output.' },
        ],
        relatedChapter: '04',
      },
      {
        id: 'spectral',
        name: 'Spectral Theorem',
        group: 'Algebra & Number',
        summary: 'Real symmetric and complex Hermitian matrices diagonalize orthogonally with real eigenvalues.',
        fields: [
          { label: 'Statement', value: '$A = Q \\Lambda Q^\\top$ ($Q^\\top Q = I$, $\\Lambda$ real diagonal)' },
          { label: 'Impact', value: 'Decouples quadratic forms, covariance matrices, and quantum observables.' },
          { label: 'Companion', value: 'SVD ($U \\Sigma V^\\top$) extends orthogonal factorization to arbitrary rectangular matrices.' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'gauss-bonnet',
        name: 'Gauss–Bonnet Theorem',
        group: 'Analysis & Geometry',
        summary: 'Total integrated intrinsic curvature over a closed surface equals a pure topological integer.',
        fields: [
          { label: 'Statement', value: '$\\int_M K\\, dA = 2\\pi \\chi(M)$' },
          { label: 'Example', value: 'Sphere: $K = 1/R^2$, area $4\\pi R^2$, integral $4\\pi = 2\\pi(2)$ independent of $R$.' },
          { label: 'Insight', value: 'Local geometry cannot deform global topology without paying an offsetting curvature cost.' },
        ],
        relatedChapter: '05',
      },
      {
        id: 'stokes',
        name: 'Generalized Stokes’ Theorem',
        group: 'Analysis & Geometry',
        summary: 'Integrates an exterior derivative inside a manifold by measuring the form on its boundary.',
        fields: [
          { label: 'Statement', value: '$\\int_\\Omega d\\omega = \\int_{\\partial\\Omega} \\omega$' },
          { label: 'Unifies', value: 'FTC, Green’s theorem, Kelvin–Stokes theorem, and Gauss Divergence theorem.' },
          { label: 'Requirement', value: 'Oriented compact manifold $\\Omega$ with smooth/piecewise-smooth boundary.' },
        ],
        relatedChapter: '08',
      },
      {
        id: 'euler-identity',
        name: 'Euler’s Formula',
        group: 'Analysis & Geometry',
        summary: 'Unites exponential growth, complex numbers, and circular trigonometry.',
        fields: [
          { label: 'Statement', value: '$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$' },
          { label: 'Proof', value: 'Matches Taylor series of $e^{i\\theta}$, $\\cos\\theta$, and $i\\sin\\theta$ term by term.' },
          { label: 'Use', value: 'Turns rotation, AC circuits, waves, and Fourier analysis into simple multiplication.' },
        ],
        relatedChapter: '09',
      },
      {
        id: 'cauchy-residue',
        name: 'Cauchy’s Residue Theorem',
        group: 'Analysis & Geometry',
        summary: 'Evaluates closed complex contour integrals strictly from enclosed pole coefficients.',
        fields: [
          { label: 'Statement', value: '$\\oint_\\gamma f(z)\\,dz = 2\\pi i \\sum_k \\operatorname{Res}(f, z_k)$' },
          { label: 'Power', value: 'Computes otherwise intractable real definite integrals and inverse Laplace transforms.' },
          { label: 'Condition', value: '$f$ holomorphic inside $\\gamma$ except at isolated singularities.' },
        ],
        relatedChapter: '09',
      },
      {
        id: 'plancherel',
        name: 'Parseval / Plancherel Identity',
        group: 'Analysis & Geometry',
        summary: 'The Fourier transform acts as an energy-preserving isometry on $L^2$.',
        fields: [
          { label: 'Statement', value: '$\\int |f(t)|^2\\,dt = \\int |\\hat{f}(\\xi)|^2\\,d\\xi$' },
          { label: 'Meaning', value: 'Rotating into the frequency basis preserves total signal energy identically.' },
          { label: 'Application', value: 'Spectral power analysis, quantum momentum wavefunctions, DSP.' },
        ],
        relatedChapter: '09',
      },
      {
        id: 'hall',
        name: 'Hall’s Marriage Theorem',
        group: 'Discrete',
        summary: 'Exact necessary and sufficient condition for matching one side of a bipartite graph completely.',
        fields: [
          { label: 'Statement', value: '$\\forall S \\subseteq L,\\; |N(S)| \\ge |S|$' },
          { label: 'Use', value: 'Job assignment, Latin squares, network routing, combinatorics.' },
          { label: 'Dual', value: 'Equivalent to König’s theorem and Max-Flow Min-Cut on bipartite networks.' },
        ],
        relatedChapter: '11',
      },
      {
        id: 'kuratowski',
        name: 'Kuratowski’s Planarity Theorem',
        group: 'Discrete',
        summary: 'A graph draws flat with zero edge crossings iff it avoids $K_5$ and $K_{3,3}$ subdivisions.',
        fields: [
          { label: 'Obstructions', value: '$K_5$ (5-clique) and $K_{3,3}$ (utility graph).' },
          { label: 'Density Bound', value: 'Planar graphs satisfy $|E| \\le 3|V| - 6$.' },
          { label: 'Minor Form', value: 'Wagner’s theorem states the same characterization using graph minors.' },
        ],
        relatedChapter: '11',
      },
    ],
  },
  {
    id: 'structures',
    label: 'Mathematical Structures',
    layout: 'grid',
    groups: ['Algebraic', 'Geometric', 'Analytic'],
    entries: [
      {
        id: 'st-group',
        name: 'Group',
        group: 'Algebraic',
        summary: 'Set with associative binary operation, identity, and inverses modeling symmetry.',
        fields: [
          { label: 'Examples', value: '$(\\mathbb{Z}, +)$, $S_n$, $\\mathrm{GL}_n(\\mathbb{R})$, $\\mathrm{SO}(3)$' },
          { label: 'Invariant', value: 'Subgroup orders divide $|G|$; normal subgroups yield quotients.' },
        ],
        relatedChapter: '04',
      },
      {
        id: 'st-ring',
        name: 'Ring',
        group: 'Algebraic',
        summary: 'Abelian additive group paired with associative multiplication distributing over addition.',
        fields: [
          { label: 'Examples', value: '$\\mathbb{Z}$, $k[x]$, $\\mathbb{Z}/n\\mathbb{Z}$, $M_n(\\mathbb{R})$' },
          { label: 'Quotient', value: 'Formed via two-sided ideals $R/I$.' },
        ],
        relatedChapter: '04',
      },
      {
        id: 'st-field',
        name: 'Field',
        group: 'Algebraic',
        summary: 'Commutative ring where every non-zero element has a multiplicative inverse.',
        fields: [
          { label: 'Examples', value: '$\\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{F}_{p^n}$' },
          { label: 'Role', value: 'Scalar domain underlying vector spaces and linear algebra.' },
        ],
        relatedChapter: '04',
      },
      {
        id: 'st-vector',
        name: 'Vector Space',
        group: 'Algebraic',
        summary: 'Abelian group equipped with scalar multiplication over a field $F$.',
        fields: [
          { label: 'Invariant', value: 'Dimension (cardinality of any basis).' },
          { label: 'Morphisms', value: 'Linear transformations represented as matrices relative to chosen bases.' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'st-manifold',
        name: 'Smooth Manifold',
        group: 'Geometric',
        summary: 'Topological space locally modeled on $\\mathbb{R}^n$ with smooth transition maps.',
        fields: [
          { label: 'Examples', value: 'Sphere $S^2$, torus $T^2$, Lie groups, spacetime.' },
          { label: 'Extra Layer', value: 'Adding a metric tensor $g_{ij}$ produces a Riemannian manifold.' },
        ],
        relatedChapter: '06',
      },
      {
        id: 'st-hilbert',
        name: 'Hilbert Space',
        group: 'Analytic',
        summary: 'Complete inner-product vector space allowing lengths, angles, and orthogonal bases in infinite dimensions.',
        fields: [
          { label: 'Examples', value: '$\\mathbb{C}^n$, $L^2(\\mathbb{R})$, $\\ell^2(\\mathbb{N})$' },
          { label: 'Role', value: 'Natural home of Fourier analysis, PDEs, and quantum state vectors.' },
        ],
        relatedChapter: '09',
      },
      {
        id: 'st-sigma',
        name: 'Measure Space',
        group: 'Analytic',
        summary: 'Triple $(X, \\Sigma, \\mu)$ assigning countably additive non-negative size to measurable sets.',
        fields: [
          { label: 'Special Case', value: 'Probability space when $\\mu(X) = 1$.' },
          { label: 'Purpose', value: 'Grounds Lebesgue integration and rigorous random variables.' },
        ],
        relatedChapter: '08',
      },
      {
        id: 'st-graph',
        name: 'Graph',
        group: 'Geometric',
        summary: 'Pair $G=(V,E)$ capturing discrete adjacency and relational connectivity.',
        fields: [
          { label: 'Algebraic View', value: 'Adjacency $A$ and Laplacian $L = D - A$ matrices.' },
          { label: 'Variants', value: 'Directed, weighted, bipartite, planar, hypergraphs.' },
        ],
        relatedChapter: '11',
      },
    ],
  },
  {
    id: 'constants',
    label: 'Constants & Transforms',
    layout: 'grid',
    groups: ['Constant', 'Transform'],
    entries: [
      {
        id: 'c-pi',
        name: 'Pi ($\\pi$)',
        group: 'Constant',
        summary: 'Ratio of circle circumference to diameter; transcendental ($\\approx 3.14159265$).',
        fields: [
          { label: 'Appearances', value: 'Gaussian integral $\\int_{-\\infty}^\\infty e^{-x^2}dx = \\sqrt{\\pi}$, Euler’s formula, Basel sum $\\pi^2/6$.' },
          { label: 'Proof', value: 'Transcendence proved by Lindemann (1882), ending circle-squaring.' },
        ],
        relatedChapter: '09',
      },
      {
        id: 'c-e',
        name: 'Euler’s Number ($e$)',
        group: 'Constant',
        summary: 'Unique base whose exponential equals its own derivative ($\\approx 2.71828182$).',
        fields: [
          { label: 'Definition', value: '$e = \\lim_{n\\to\\infty}(1 + 1/n)^n = \\sum_{k=0}^\\infty \\frac{1}{k!}$' },
          { label: 'Appearances', value: 'Continuous compounding, derangements $n!/e$, normal & Poisson laws.' },
        ],
        relatedChapter: '07',
      },
      {
        id: 'c-phi',
        name: 'Golden Ratio ($\\varphi$)',
        group: 'Constant',
        summary: 'Positive root of $x^2 - x - 1 = 0$ ($\\approx 1.61803399$); asymptotic ratio of Fibonacci numbers.',
        fields: [
          { label: 'Exact Form', value: '$\\varphi = \\frac{1 + \\sqrt{5}}{2}$' },
          { label: 'Property', value: 'Slowest-converging continued fraction $[1; 1, 1, 1, \\dots]$ ("most irrational").' },
        ],
        relatedChapter: '10',
      },
      {
        id: 'c-gamma',
        name: 'Euler–Mascheroni ($\\gamma$)',
        group: 'Constant',
        summary: 'Limiting gap between the harmonic series and natural logarithm ($\\approx 0.57721566$).',
        fields: [
          { label: 'Definition', value: '$\\gamma = \\lim_{n\\to\\infty}\\left(\\sum_{k=1}^n \\frac{1}{k} - \\ln n\\right)$' },
          { label: 'Open Status', value: 'Whether $\\gamma$ is rational or irrational remains unsolved.' },
        ],
        relatedChapter: '02',
      },
      {
        id: 't-fourier',
        name: 'Fourier Transform',
        group: 'Transform',
        summary: 'Projects a time/space signal onto purely oscillatory complex exponentials $e^{-2\\pi i \\xi t}$.',
        fields: [
          { label: 'Formula', value: '$\\hat{f}(\\xi) = \\int_{-\\infty}^\\infty f(t)e^{-2\\pi i \\xi t}\\,dt$' },
          { label: 'Superpower', value: 'Turns derivatives into multiplication and convolution into pointwise product.' },
        ],
        relatedChapter: '09',
      },
      {
        id: 't-laplace',
        name: 'Laplace Transform',
        group: 'Transform',
        summary: 'Complex-exponential integral generalizing Fourier to handle exponential growth and initial conditions.',
        fields: [
          { label: 'Formula', value: '$\\mathcal{L}\\{f\\}(s) = \\int_0^\\infty f(t)e^{-st}\\,dt$' },
          { label: 'Use', value: 'Turns linear ODEs with initial values into rational algebra in control theory.' },
        ],
        relatedChapter: '12',
      },
    ],
  },
];

export const MATH_CATALOGS: ReferenceCatalog[] = BASE_MATH_CATALOGS.map((cat) => {
  if (cat.id === 'theorems') {
    return { ...cat, entries: [...cat.entries, ...MATH_EXTRA_THEOREMS] };
  }
  if (cat.id === 'structures') {
    return { ...cat, entries: [...cat.entries, ...MATH_EXTRA_STRUCTURES] };
  }
  if (cat.id === 'constants') {
    return { ...cat, entries: [...cat.entries, ...MATH_EXTRA_CONSTANTS] };
  }
  return cat;
});

