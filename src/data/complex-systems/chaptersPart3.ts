import type { Chapter } from '../types';

export const CSYS_CHAPTERS_PART_3: Chapter[] = [
  {
    id: 'csys-13',
    number: '13',
    slug: 'information-geometry-kl-fisher',
    part: 'Information Geometry & Coding',
    domain: 'Information Geometry',
    title: 'Information Geometry, KL Divergence & Fisher Metric',
    subtitle: 'Curved manifolds of probability distributions, dual geodesics, and natural gradients.',
    summary: 'KL asymmetry, Jensen–Shannon divergence, Fisher–Rao metric, and information projections.',
    readTime: '8 min read',
    relatedModel: 'kl-divergence',
    sections: [
      {
        id: 'csys-13-s1',
        title: 'Probability Families as Riemannian Manifolds',
        paragraphs: [
          'Every parameterized probability distribution $p_\\theta(x)$ sits as a point on a smooth statistical manifold. Euclidean distance between parameter numbers distorts true distinguishability—shifting a Normal mean by $1$ means something totally different when $\\sigma=0.1$ versus $\\sigma=10$.',
          'The **Fisher Information Matrix** $g_{ij}(\\theta) = \\mathbb{E}[\\partial_i \\log p \\, \\partial_j \\log p]$ acts as the unique invariant Riemannian metric (*Fisher–Rao metric*), matching the second-order local curvature of **Kullback–Leibler (KL) divergence**.'
        ],
        principle: {
          label: 'KL Divergence & Local Fisher Curvature',
          statement: '$$D_{\\mathrm{KL}}(p_\\theta \\| p_{\\theta + \\delta}) \\approx \\frac{1}{2}\\delta^\\top I(\\theta)\\,\\delta$$',
        },
        keyPoints: [
          { term: 'Forward vs. Reverse KL', detail: 'Forward $\\mathrm{KL}(P\\|Q)$ is *mean-seeking* (covers all modes of $P$); reverse $\\mathrm{KL}(Q\\|P)$ is *mode-seeking* (locks onto one sharp peak).' },
          { term: 'Natural Gradient', detail: 'Preconditioning gradient steps by $I(\\theta)^{-1}$ follows steepest descent in distribution space rather than arbitrary coordinates.' },
        ],
      },
      {
        id: 'csys-13-s2',
        title: 'Pythagorean Theorem & Jensen–Shannon Divergence',
        paragraphs: [
          'Because KL lacks symmetry and triangle inequality, **Jensen–Shannon (JS) divergence** symmetrizes it cleanly using the midpoint mixture $M = \\tfrac{1}{2}(P+Q)$—its square root is a true bounded metric in $[0, 1]$ bit. Exponential families and mixture families form dual flat affine coordinates satisfying an exact **information Pythagorean theorem**.'
        ],
      },
    ],
    thinkers: [
      { name: 'C. R. Rao', years: '1920–2023', contribution: 'Introduced the Fisher–Rao Riemannian metric over statistical manifolds (1945).' },
      { name: 'Shun-ichi Amari', years: 'b. 1936', contribution: 'Built modern dual-affine information geometry and natural-gradient learning.' },
    ],
    coreTerms: ['Fisher–Rao Metric', 'KL Asymmetry', 'Jensen–Shannon Divergence', 'Natural Gradient', 'Information Projection', 'Dual Flat Coordinates'],
    takeaways: [
      'KL divergence is strictly asymmetric, driving mode-seeking vs. mass-covering approximation behavior.',
      'Fisher information defines intrinsic distance between distributions independent of parameterization.',
      'Jensen–Shannon divergence converts KL into a bounded symmetric metric.',
    ],
  },
  {
    id: 'csys-14',
    number: '14',
    slug: 'modern-coding-ldpc-polar-ans',
    part: 'Information Geometry & Coding',
    domain: 'Modern Coding Theory',
    title: 'Sparse-Graph Coding, Polar Codes & ANS',
    subtitle: 'Factor graphs, belief propagation, channel polarization, and near-entropy compression.',
    summary: 'LDPC/Turbo codes, polar codes, arithmetic coding, and Asymmetric Numeral Systems (ANS).',
    readTime: '8 min read',
    sections: [
      {
        id: 'csys-14-s1',
        title: 'Approaching the Shannon Limit with Sparse Graphs',
        paragraphs: [
          'Shannon proved random ultra-long codes achieve channel capacity, yet naive decoding is exponential. **LDPC (Low-Density Parity-Check)** and **Turbo codes** crack the decoding barrier by representing parity equations as sparse bipartite *Tanner graphs* and passing soft log-likelihood messages iteratively (**belief propagation**).',
          '**Polar codes** (Arıkan, 2009) achieve capacity *provably* for symmetric channels by recursively combining copies until synthetic subchannels polarize into nearly noiseless ($C \\to 1$) or purely useless ($C \\to 0$).'
        ],
        principle: {
          label: 'Channel Polarization Dichotomy',
          statement: '$$I(W_N^{(i)}) \\xrightarrow{N \\to \\infty} \\{0, 1\\}, \\qquad \\frac{|\\{i : I(W_N^{(i)}) > 1-\\varepsilon\\}|}{N} \\to C(W)$$',
        },
        keyPoints: [
          { term: 'Factor Graphs', detail: 'Graphical factorization of global probability or parity constraints enabling local message passing.' },
          { term: 'Fountain / Rateless Codes', detail: 'Generate potentially infinite encoded packets so receivers decode from *any* sufficiently large subset.' },
        ],
      },
      {
        id: 'csys-14-s2',
        title: 'From Huffman to Arithmetic & ANS Compression',
        paragraphs: [
          'Huffman assigns integer bits per symbol, losing up to $1$ bit per symbol on skewed alphabets. **Arithmetic coding** maps entire messages onto nested sub-intervals of $[0, 1)$ reaching fractional bit lengths. **Asymmetric Numeral Systems (ANS)** packs fractional entropy straight inside a single fast integer state—powering modern Zstandard and JPEG XL codecs.'
        ],
      },
    ],
    thinkers: [
      { name: 'Robert Gallager', years: 'b. 1931', contribution: 'Invented LDPC codes and iterative graph decoding (1962).' },
      { name: 'Erdal Arıkan & Jarek Duda', years: '2009 / 2013', contribution: 'Created capacity-achieving polar codes and fast ANS entropy coding.' },
    ],
    coreTerms: ['LDPC Codes', 'Tanner Graph', 'Belief Propagation', 'Polar Codes', 'Arithmetic Coding', 'ANS'],
    takeaways: [
      'Sparse message-passing graphs bridge the 45-year gap to Shannon capacity practically.',
      'Polar codes prove capacity-achieving codes can be constructed explicitly.',
      'ANS matches arithmetic coding compression ratios at Huffman-like hardware speeds.',
    ],
  },
  {
    id: 'csys-15',
    number: '15',
    slug: 'physics-of-information-landauer',
    part: 'Information Geometry & Coding',
    domain: 'Physical Information',
    title: 'Landauer’s Limit, Maxwell’s Demon & Free Energy',
    subtitle: 'Thermodynamic cost of erasure, stochastic thermodynamics, and reversible computing.',
    summary: 'kT ln 2 bit erasure, Jarzynski equality, Szilard engine, and Maxwell’s demon resolution.',
    readTime: '7 min read',
    sections: [
      {
        id: 'csys-15-s1',
        title: 'Information Is Physical',
        paragraphs: [
          'Maxwell’s demon seemed to break the Second Law by sorting fast and slow molecules without work. Leo Szilard, Rolf Landauer, and Charles Bennett resolved the paradox: sensing and storing bits are reversible, yet **erasing** a bit irreversibly compresses two logical states into one—dumping entropy straight into heat.',
          '**Landauer’s Principle** sets an irreducible thermodynamic floor per erased bit at temperature $T$: $W_{\\min} = k_B T \\ln 2$.'
        ],
        principle: {
          label: 'Landauer Erasure Bound',
          statement: '$$Q_{\\mathrm{erased}} \\ge k_B T \\ln 2 \\approx 2.87 \\times 10^{-21}\\text{ J at }300\\text{ K}$$',
        },
        keyPoints: [
          { term: 'Reversible Computing', detail: 'Bijective logic gates (e.g., Toffoli) avoid discarding state history and bypass Landauer erasure.' },
          { term: 'Jarzynski Equality', detail: 'Exact nonequilibrium identity $\\langle e^{-\\beta W}\\rangle = e^{-\\beta \\Delta F}$ linking fluctuating work to equilibrium free energy.' },
        ],
      },
      {
        id: 'csys-15-s2',
        title: 'Stochastic Thermodynamics & Information Engines',
        paragraphs: [
          'At nanoscale biological temperatures, thermal fluctuations rival chemical energy steps. **Stochastic thermodynamics** shows molecular motors and feedback-controlled nanoscale traps convert mutual information $I$ straight into extractable work bounded strictly by $W \\le k_B T I$.'
        ],
      },
    ],
    thinkers: [
      { name: 'Rolf Landauer & Charles Bennett', years: '1961 / 1973', contribution: 'Resolved Maxwell’s demon via erasure heat and demonstrated reversible computation.' },
      { name: 'Christopher Jarzynski', years: '1997', contribution: 'Derived exact nonequilibrium fluctuation equality linking work to free energy.' },
    ],
    coreTerms: ['Landauer’s Principle', 'Maxwell’s Demon', 'Reversible Computing', 'Jarzynski Equality', 'Szilard Engine', 'Stochastic Thermodynamics'],
    takeaways: [
      'Logical erasure—not measurement—imposes the fundamental thermodynamic energy floor.',
      'Fluctuation theorems extend the Second Law rigorously to noisy nanoscale processes.',
      'Mutual information serves quantitatively as a thermodynamic fuel resource.',
    ],
  },
  {
    id: 'csys-16',
    number: '16',
    slug: 'bifurcation-catastrophe-hysteresis',
    part: 'Bifurcations, Criticality & Tipping',
    domain: 'Bifurcation Theory',
    title: 'Bifurcations, Catastrophe Theory & Tipping Points',
    subtitle: 'Saddle-node, pitchfork, and Hopf bifurcations plus cusp hysteresis and early warnings.',
    summary: 'Codimension-1 normal forms, subcritical transitions, fold catastrophes, and resilience.',
    readTime: '8 min read',
    relatedModel: 'bifurcation-cusp',
    sections: [
      {
        id: 'csys-16-s1',
        title: 'Canonical Normal Forms of Qualitative Change',
        paragraphs: [
          'Near a tipping point, high-dimensional details wash out and dynamics collapse onto low-dimensional **normal forms**. A **saddle-node bifurcation** ($\\dot{x} = r - x^2$) creates or annihilates equilibria cleanly—dropping a lake, coral reef, or ice sheet abruptly off a cliff.',
          'A **supercritical pitchfork** ($\\dot{x} = rx - x^3$) breaks symmetry smoothly (ferromagnets), whereas a **subcritical pitchfork** ($\\dot{x} = rx + x^3 - x^5$) creates abrupt jumps with stubborn **hysteresis loops**. A **Hopf bifurcation** births self-sustaining limit-cycle oscillations.'
        ],
        principle: {
          label: 'Saddle-Node & Pitchfork Normal Forms',
          statement: '$$\\dot{x} = r - x^2 \\;(\\text{fold}), \\qquad \\dot{x} = rx - x^3 \\;(\\text{pitchfork})$$',
        },
        keyPoints: [
          { term: 'Cusp Catastrophe', detail: 'Two-parameter unfolding unifying smooth change, sudden jumps, and hysteresis inside one folded surface.' },
          { term: 'Ecological Resilience', detail: 'Width of the basin of attraction separating a healthy state from crossing a fatal tipping threshold.' },
        ],
      },
      {
        id: 'csys-16-s2',
        title: 'Critical Slowing Down & Its Limits',
        paragraphs: [
          'As a stable well flattens toward a saddle-node threshold, linear restoring eigenvalues drift toward $0$: recovery time $\\tau \\propto 1/|\\lambda|$ diverges, leaving measurable rises in **lag-1 autocorrelation** and **variance**. Yet abrupt noise-induced or rate-induced tipping (*R-tipping*) can bypass these slow warnings completely.'
        ],
      },
    ],
    thinkers: [
      { name: 'René Thom & E. C. Zeeman', years: '1972', contribution: 'Classified elementary catastrophes including the folded cusp surface.' },
      { name: 'Marten Scheffer', years: 'b. 1958', contribution: 'Documented alternative stable states and critical-slowing-down warnings in ecosystems and climate.' },
    ],
    coreTerms: ['Saddle-Node Bifurcation', 'Pitchfork Bifurcation', 'Hopf Bifurcation', 'Cusp Catastrophe', 'Rate-Induced Tipping', 'Ecological Resilience'],
    takeaways: [
      'A tiny handful of normal forms describe tipping points across wildly different sciences.',
      'Subcritical transitions trap systems inside hysteresis loops requiring deep reversals to recover.',
      'Rising variance and autocorrelation flag approaching fold transitions—but not noise-driven jumps.',
    ],
  },
  {
    id: 'csys-17',
    number: '17',
    slug: 'renormalization-scaling-power-laws',
    part: 'Bifurcations, Criticality & Tipping',
    domain: 'Scaling & RG',
    title: 'Renormalization Group, Scaling & Power Laws',
    subtitle: 'Coarse-graining invariance, universal exponents, allometry, and fat-tail pitfalls.',
    summary: 'Kadanoff block spins, RG fixed points, Kleiber’s law, and MLE testing of power laws.',
    readTime: '8 min read',
    sections: [
      {
        id: 'csys-17-s1',
        title: 'Why Microscopic Details Vanish at Critical Points',
        paragraphs: [
          'Zooming out on a system normally averages local randomness into simple Gaussian behavior. At a **critical point**, correlation length $\\xi$ diverges to infinity so fluctuations span *every* scale simultaneously.',
          'Kenneth Wilson’s **Renormalization Group (RG)** formalizes zooming out mathematically as repeated coarse-graining and rescaling. Unrelated systems flowing toward the same RG **fixed point** share identical critical exponents—defining a **universality class**.'
        ],
        principle: {
          label: 'Scale-Free Power Law & Maximum Likelihood Index',
          statement: '$$P(x) \\propto x^{-\\alpha}, \\qquad \\hat{\\alpha} = 1 + n\\left[\\sum_{i=1}^n \\ln\\frac{x_i}{x_{\\min}}\\right]^{-1}$$',
        },
        keyPoints: [
          { term: 'Allometric Scaling', detail: 'West–Brown–Enquist derives Kleiber’s $B \\propto M^{3/4}$ metabolic scaling from fractal branching supply networks.' },
          { term: 'Clauset–Shalizi–Newman Test', detail: 'Strict MLE + K–S goodness-of-fit check debunking sloppy straight-line log-log claims.' },
        ],
      },
      {
        id: 'csys-17-s2',
        title: 'Multiple Generators of Fat Tails',
        paragraphs: [
          'Seeing a straight line on a log-log plot never proves self-organized criticality. Power laws also arise from **preferential attachment**, **multiplicative growth with resets**, **sums of exponentials**, and **sample-space constraints**—making log-normal vs. power-law likelihood ratios essential.'
        ],
      },
    ],
    thinkers: [
      { name: 'Kenneth G. Wilson', years: '1936–2013', contribution: 'Developed the Renormalization Group explaining universality across phase transitions (Nobel 1982).' },
      { name: 'Geoffrey West', years: 'b. 1940', contribution: 'Formulated fractal network scaling laws across biology and cities.' },
    ],
    coreTerms: ['Renormalization Group', 'Correlation Length', 'Universality Class', 'Allometric Scaling', 'Log-Normal vs Power Law', 'RG Fixed Point'],
    takeaways: [
      'RG coarse-graining explains why disparate physical models share exact critical exponents.',
      'Never declare a power law by eyeballing a log-log plot—use MLE and compare against log-normals.',
      'Biological and urban scaling laws emerge from geometric distribution-network constraints.',
    ],
  },
  {
    id: 'csys-18',
    number: '18',
    slug: 'percolation-ising-phase-transitions',
    part: 'Bifurcations, Criticality & Tipping',
    domain: 'Statistical Physics',
    title: 'Percolation, Ising Models & Phase Transitions',
    subtitle: 'Order parameters, spontaneous symmetry breaking, bond vs. site percolation, and spin glasses.',
    summary: '2D percolation p_c = 0.5927, Ising ferromagnet, mean-field bounds, and frustrated landscapes.',
    readTime: '8 min read',
    relatedModel: 'percolation-grid',
    sections: [
      {
        id: 'csys-18-s1',
        title: 'Sharp Macroscopic Connectivity From Local Occupancy',
        paragraphs: [
          'Fill each cell of a square grid independently with probability $p$. Below the **site percolation threshold** $p_c \\approx 0.5927$, open clusters remain tiny isolated islands; at $p_c$, a single fractal spanning cluster connects top to bottom instantly.',
          'For 2D **bond percolation** (edges open independently), duality fixes $p_c = 0.5$ *exact*. Percolation models forest-fire spread, porous rock oil flow, internet outages, and epidemic containment cleanly.'
        ],
        principle: {
          label: 'Ising Hamiltonian & Order Parameter',
          statement: '$$H(\\sigma) = -J\\sum_{\\langle i,j\\rangle} \\sigma_i \\sigma_j - h\\sum_i \\sigma_i, \\qquad m = \\frac{1}{N}\\left|\\sum_i \\sigma_i\\right|$$',
        },
        keyPoints: [
          { term: 'Spontaneous Symmetry Breaking', detail: 'Below critical temperature $T_c$, symmetric Ising rules select all-up or all-down magnetization collectively.' },
          { term: 'Frustration & Spin Glasses', detail: 'Mixed ferromagnetic ($+J$) and antiferromagnetic ($-J$) couplings create exponentially many metastable states.' },
        ],
      },
      {
        id: 'csys-18-s2',
        title: 'Explosive & K-Core Percolation',
        paragraphs: [
          'Adding slight suppression rules or requiring $k$ active neighbors (**bootstrap / $k$-core percolation**) turns smooth second-order phase transitions into abrupt discontinuous collapses—directly mirroring cascading bank failures and power-grid blackouts.'
        ],
      },
    ],
    thinkers: [
      { name: 'Lars Onsager', years: '1903–1976', contribution: 'Solved the 2D Ising model analytically, proving non-mean-field phase transitions exist.' },
      { name: 'Giorgio Parisi', years: 'b. 1948', contribution: 'Solved replica symmetry breaking in frustrated spin glasses and disordered systems (Nobel 2021).' },
    ],
    coreTerms: ['Percolation Threshold', 'Ising Model', 'Order Parameter', 'Symmetry Breaking', 'Spin Glass', 'K-Core Percolation'],
    takeaways: [
      'Percolation reveals razor-thin connectivity cliffs where adding 1% more nodes snaps a system globally together.',
      'Competing local couplings generate glassy energy landscapes packed with trapped metastable states.',
      'Multi-neighbor activation rules create catastrophic discontinuous cascades.',
    ],
  },
];
