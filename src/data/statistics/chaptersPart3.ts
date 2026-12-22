import type { Chapter } from '../types';

export const STATS_CHAPTERS_PART_3: Chapter[] = [
  {
    id: 'stat-13',
    number: '13',
    slug: 'conjugate-models-variational-bayes',
    part: 'Advanced Bayesian & Computational Methods',
    domain: 'Computational Bayes',
    title: 'Conjugate Families, HMC & Variational Bayes',
    subtitle: 'Exact posterior updates, leapfrog Hamiltonian dynamics, and scalable ELBO optimization.',
    summary: 'Beta–Binomial/Gamma–Poisson/Dirichlet conjugacy, NUTS/HMC geometry, and variational inference.',
    readTime: '8 min read',
    relatedModel: 'beta-binomial',
    sections: [
      {
        id: 'stat-13-s1',
        title: 'Exponential Families & Conjugate Algebra',
        paragraphs: [
          'A likelihood in the **canonical exponential family** $p(x \\mid \\eta) = h(x)\\exp(\\eta^\\top T(x) - A(\\eta))$ admits a finite-dimensional sufficient statistic $T(x)$ regardless of sample size $n$. That structural miracle produces closed-form conjugate priors: updating simply adds observed counts directly onto prior pseudo-counts.',
          'For binary click rates or clinical recovery proportions, a $\\mathrm{Beta}(\\alpha, \\beta)$ prior combined with $k$ successes in $n$ trials becomes $\\mathrm{Beta}(\\alpha + k, \\beta + n - k)$. The prior strength $\\alpha + \\beta$ acts transparently as an equivalent prior sample size.'
        ],
        principle: {
          label: 'Beta–Binomial Posterior Update',
          statement: '$$\\theta \\mid k, n \\sim \\mathrm{Beta}(\\alpha + k,\\, \\beta + n - k), \\qquad \\mathbb{E}[\\theta \\mid D] = \\frac{\\alpha + k}{\\alpha + \\beta + n}$$',
        },
        keyPoints: [
          { term: 'Dirichlet–Multinomial', detail: 'Multiclass generalization of Beta–Binomial mapping categorical counts onto simplex probability vectors.' },
          { term: 'Gamma–Poisson', detail: 'Conjugate pair for event arrival rates; prior pseudo-events and exposure intervals add linearly.' },
        ],
      },
      {
        id: 'stat-13-s2',
        title: 'Hamiltonian Monte Carlo & Variational Inference',
        paragraphs: [
          'In high dimensions, random-walk Metropolis wastes steps diffusing across thin curved probability shells (*typical sets*). **Hamiltonian Monte Carlo (HMC)** augments parameters with auxiliary momentum variables and simulates energy-conserving leapfrog trajectories driven by log-posterior gradients $\\nabla_\\theta \\log p(\\theta \\mid D)$, traversing distant regions coherently with high acceptance.',
          'When datasets reach millions of observations, **Variational Inference (VI)** turns integration into optimization: it fits a tractable family $q_\\phi(\\theta)$ minimizing $\\mathrm{KL}(q_\\phi \\| p)$ by maximizing the **Evidence Lower Bound (ELBO)**.'
        ],
        keyPoints: [
          { term: 'No-U-Turn Sampler (NUTS)', detail: 'Adaptive HMC variant that halts trajectory expansion automatically before doubling back onto itself.' },
          { term: 'Evidence Lower Bound', detail: '$\\mathrm{ELBO}(\\phi) = \\mathbb{E}_q[\\log p(D, \\theta)] - \\mathbb{E}_q[\\log q_\\phi(\\theta)] \\le \\log p(D)$.' },
        ],
      },
      {
        id: 'stat-13-s3',
        title: 'Convergence Diagnostics & Posterior Geometry',
        paragraphs: [
          'Running four independent MCMC chains exposes multimodality and slow mixing via the **potential scale reduction factor** $\\hat{R}$ (aim below $1.01$) and **effective sample size** (ESS). Divergent transitions inside HMC pinpoint steep funnel geometries solved cleanly by *non-centered parameterizations*.'
        ],
        comparison: {
          heading: 'Posterior Computation Trade-Offs',
          columns: ['Method', 'Speed & Fidelity', 'Best Regime'],
          rows: [
            ['Conjugate exact', 'Instant ($O(1)$); exact analytical', 'Low-dim exponential families'],
            ['HMC / NUTS', 'Moderate–Slow; asymptotically exact', 'Hierarchical models ($<10^5$ rows)'],
            ['Mean-field VI', 'Fast (SGD); underestimates correlation/tails', 'Massive latent-variable models'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Radford Neal', years: 'b. 1956', contribution: 'Pioneered Hamiltonian Monte Carlo in Bayesian statistics and neural networks.' },
      { name: 'David Blei', years: 'b. 1975', contribution: 'Scaled variational inference and probabilistic topic modeling (LDA).' },
    ],
    coreTerms: ['Exponential Family', 'Hamiltonian Monte Carlo', 'Evidence Lower Bound', 'Variational Inference', 'Split R-Hat', 'Non-Centered Parameterization'],
    takeaways: [
      'Conjugate priors encode prior beliefs directly as interpretable pseudo-observations.',
      'HMC uses posterior gradients to avoid diffusive random-walk collapse in high dimensions.',
      'VI trades exact tail calibration for optimization-speed scalability.',
    ],
  },
  {
    id: 'stat-14',
    number: '14',
    slug: 'decision-theory-calibration-roc',
    part: 'Advanced Bayesian & Computational Methods',
    domain: 'Decision Theory',
    title: 'Decision Theory, Calibration & ROC Analysis',
    subtitle: 'Optimal Bayes risk, proper scoring rules, ROC/PR curves, and loss-minimizing thresholds.',
    summary: 'Asymmetric costs, Brier/log score, sensitivity–specificity trade-offs, and precision–recall.',
    readTime: '7 min read',
    relatedModel: 'roc-curve',
    sections: [
      {
        id: 'stat-14-s1',
        title: 'From Probabilities to Decisions Under Loss',
        paragraphs: [
          'Statistical estimation delivers a calibrated probability $\\hat{p} = P(Y=1 \\mid x)$, whereas acting requires a loss matrix $L(a, y)$. The **Bayes decision rule** chooses action $a$ minimizing expected posterior loss $\\mathbb{E}[L(a, Y) \\mid x]$.',
          'Under asymmetric errors—where missing a cancer ($C_{\\mathrm{FN}}$) dwarfs triggering a confirmatory scan ($C_{\\mathrm{FP}}$)—the optimal probability cutoff shifts strictly below $0.5$ to $t^* = \\frac{C_{\\mathrm{FP}}}{C_{\\mathrm{FP}} + C_{\\mathrm{FN}}}$.'
        ],
        principle: {
          label: 'Cost-Optimal Classification Threshold',
          statement: '$$t^* = \\frac{C_{\\mathrm{FP}}}{C_{\\mathrm{FP}} + C_{\\mathrm{FN}}}$$',
        },
        keyPoints: [
          { term: 'Admissibility', detail: 'An estimator is admissible if no alternative achieves strictly lower risk everywhere without worse risk somewhere else.' },
          { term: 'Minimax Rule', detail: 'Decision rule minimizing the worst-case maximum expected loss across all possible states of nature.' },
        ],
      },
      {
        id: 'stat-14-s2',
        title: 'ROC Curves, AUC & Class Imbalance',
        paragraphs: [
          'Sweeping a binary classifier’s threshold from $1$ to $0$ traces the **Receiver Operating Characteristic (ROC)** curve plotting True Positive Rate (sensitivity) against False Positive Rate ($1 - \\text{specificity}$). The area under it (**AUC**) equals the probability that a randomly drawn positive outranks a randomly drawn negative.',
          'When positives represent $0.5\\%$ of events, tiny FPR increases generate floods of false alarms that ROC hides; **Precision–Recall (PR)** curves expose true operational signal far more sharply.'
        ],
        keyPoints: [
          { term: 'AUC Equivalence', detail: '$\\mathrm{AUC} = P(s(X^+) > s(X^-))$—equivalent to a normalized Mann–Whitney $U$ statistic.' },
          { term: 'Youden’s J', detail: 'Threshold maximizing $\\mathrm{TPR} - \\mathrm{FPR}$ when false-positive and false-negative costs are equal.' },
        ],
      },
      {
        id: 'stat-14-s3',
        title: 'Proper Scoring Rules & Calibration',
        paragraphs: [
          'Accuracy rewards hiding uncertainty. **Strictly proper scoring rules**—specifically **log score** ($-\\log \\hat{p}_y$) and **Brier score** ($(\\hat{p}-y)^2$)—are uniquely minimized in expectation only when forecasters report true calibrated probabilities.'
        ],
      },
    ],
    thinkers: [
      { name: 'Abraham Wald', years: '1902–1950', contribution: 'Founded statistical decision theory linking inference directly to loss and minimax risk.' },
      { name: 'Glenn Brier', years: '1913–1998', contribution: 'Introduced the quadratic Brier score to evaluate probabilistic weather forecasts.' },
    ],
    coreTerms: ['Bayes Risk', 'ROC Curve', 'AUC', 'Precision–Recall Curve', 'Proper Scoring Rule', 'Brier Score'],
    takeaways: [
      'Thresholds belong to cost matrices, never arbitrarily fixed at 0.5.',
      'PR curves outperform ROC diagnostics whenever positives are rare.',
      'Proper scoring rules separate calibration from sharpness cleanly.',
    ],
  },
  {
    id: 'stat-15',
    number: '15',
    slug: 'hierarchical-mixed-models',
    part: 'Advanced Bayesian & Computational Methods',
    domain: 'Multilevel Modeling',
    title: 'Hierarchical, Mixed-Effects & Empirical Bayes',
    subtitle: 'Random intercepts and slopes, James–Stein shrinkage, and clustered variance components.',
    summary: 'Multilevel longitudinal data, intraclass correlation, REML, and shrinkage estimators.',
    readTime: '7 min read',
    sections: [
      {
        id: 'stat-15-s1',
        title: 'Why Independent Regression Fails on Clustered Data',
        paragraphs: [
          'Students nested inside classrooms, patients measured repeatedly over time, and users inside geographic markets violate independence. Ignoring cluster correlation inflates effective sample size falsely and produces anti-conservative standard errors.',
          '**Linear Mixed-Effects Models (LMMs)** partition variance cleanly into population-level *fixed effects* $\\beta$ and group-level *random effects* $u_j \\sim \\mathcal{N}(0, \\tau^2)$ capturing both random intercepts and varying slopes.'
        ],
        principle: {
          label: 'Random-Intercept Shrinkage Weight',
          statement: '$$\\hat{\\theta}_j = w_j \\bar{y}_j + (1 - w_j)\\hat{\\mu}, \\qquad w_j = \\frac{\\tau^2}{\\tau^2 + \\sigma^2 / n_j}$$',
        },
        keyPoints: [
          { term: 'Intraclass Correlation (ICC)', detail: '$\\rho = \\tau^2 / (\\tau^2 + \\sigma^2)$ measures what share of total outcome variance resides between groups.' },
          { term: 'REML Estimation', detail: 'Restricted Maximum Likelihood accounts for degrees of freedom consumed by fixed effects, preventing downward variance bias.' },
        ],
      },
      {
        id: 'stat-15-s2',
        title: 'James–Stein Paradox & Empirical Bayes',
        paragraphs: [
          'In 1961, Charles Stein stunned classical statisticians by proving that when simultaneously estimating $p \\ge 3$ independent Gaussian means, the ordinary sample mean vector is **inadmissible**: shrinking all coordinates gently toward a shared center achieves strictly lower total MSE regardless of the true means.',
          '**Empirical Bayes** operationalizes this insight without hand-picked priors by estimating hyperparameters ($\\hat{\\mu}, \\hat{\\tau}^2$) directly from the ensemble of parallel groups.'
        ],
      },
    ],
    thinkers: [
      { name: 'Charles Stein', years: '1920–2016', contribution: 'Discovered the inadmissibility of sample means in $p \\ge 3$ dimensions.' },
      { name: 'Herbert Robbins', years: '1915–2001', contribution: 'Formalized Empirical Bayes estimation across parallel statistical problems.' },
    ],
    coreTerms: ['Mixed-Effects Model', 'Intraclass Correlation', 'James–Stein Estimator', 'Empirical Bayes', 'REML', 'Simpson’s Stratification'],
    takeaways: [
      'Random effects model nested correlation honestly while preserving statistical power.',
      'Shrinkage weight adapts automatically to group sample size and true between-group spread.',
      'James–Stein proves borrowing strength beats isolated estimation in three or more dimensions.',
    ],
  },
  {
    id: 'stat-16',
    number: '16',
    slug: 'multivariate-factor-cca-ica',
    part: 'High-Dimensional & Multivariate Learning',
    domain: 'Multivariate Analysis',
    title: 'Factor Analysis, ICA & Canonical Correlation',
    subtitle: 'Latent common factors, non-Gaussian source separation, and cross-view correlation.',
    summary: 'PCA vs. factor analysis, independent components, SVD whitening, and clustering validity.',
    readTime: '8 min read',
    relatedModel: 'pca-projection',
    sections: [
      {
        id: 'stat-16-s1',
        title: 'PCA vs. Factor Analysis',
        paragraphs: [
          '**Principal Component Analysis (PCA)** finds orthogonal linear combinations capturing maximum total variance via spectral decomposition of $\\Sigma = V \\Lambda V^\\top$. It models *no* distinct measurement error.',
          '**Factor Analysis (FA)** reverses the arrow: observed variables arise from fewer shared latent factors $f$ plus variable-specific unique noise $\\varepsilon$: $\\Sigma = \\Lambda\\Lambda^\\top + \\Psi$, cleanly separating shared signal from idiosyncratic variance.'
        ],
        principle: {
          label: 'Covariance Spectral & Factor Decomposition',
          statement: '$$\\Sigma_{\\mathrm{PCA}} = \\sum_{k=1}^p \\lambda_k v_k v_k^\\top \\qquad \\text{vs.} \\qquad \\Sigma_{\\mathrm{FA}} = \\Lambda \\Lambda^\\top + \\Psi$$',
        },
        keyPoints: [
          { term: 'Rotation Indeterminacy', detail: 'Factor loadings remain invariant under orthogonal rotations (e.g., Varimax) chosen for interpretability.' },
          { term: 'Explained Variance Ratio', detail: 'Scree plots track cumulative $\\lambda_k / \\sum \\lambda_j$ to judge effective intrinsic dimensionality.' },
        ],
      },
      {
        id: 'stat-16-s2',
        title: 'Independent Component Analysis & CCA',
        paragraphs: [
          'Whitening decorrelates data up to an arbitrary orthogonal rotation. **Independent Component Analysis (ICA)** breaks that rotational ambiguity using higher-order moments (non-Gaussianity / kurtosis) to unmix independent audio or EEG sources (the cocktail-party problem).',
          '**Canonical Correlation Analysis (CCA)** finds paired linear projections maximizing correlation between two multi-variable blocks $X$ and $Y$ simultaneously.'
        ],
      },
    ],
    thinkers: [
      { name: 'Harold Hotelling', years: '1895–1973', contribution: 'Co-developed PCA, canonical correlation analysis, and Hotelling’s $T^2$ statistic.' },
      { name: 'Charles Spearman', years: '1863–1945', contribution: 'Invented factor analysis to separate shared latent constructs from specific errors.' },
    ],
    coreTerms: ['Factor Analysis', 'Independent Component Analysis', 'Canonical Correlation', 'Whitening', 'Scree Plot', 'Kurtosis'],
    takeaways: [
      'PCA maximizes total captured variance; Factor Analysis explains covariance via latent causes plus noise.',
      'ICA relies on non-Gaussianity to isolate statistically independent latent sources.',
      'CCA extracts shared modes bridging two high-dimensional measurement modalities.',
    ],
  },
  {
    id: 'stat-17',
    number: '17',
    slug: 'high-dimensional-concentration-rmt',
    part: 'High-Dimensional & Multivariate Learning',
    domain: 'High-Dimensional Stats',
    title: 'Concentration, Sparse Recovery & Random Matrices',
    subtitle: 'Curse of dimensionality, sub-Gaussian tails, Marchenko–Pastur spectra, and compressed sensing.',
    summary: 'Geometry of high-D spheres, Johnson–Lindenstrauss, RIP/Lasso recovery, and noise eigenvalues.',
    readTime: '8 min read',
    sections: [
      {
        id: 'stat-17-s1',
        title: 'High-Dimensional Geometry & Measure Concentration',
        paragraphs: [
          'In dimension $d = 1000$, low-dimensional intuition collapses: nearly all volume of a unit ball sits inside a razor-thin shell near its surface, and two random vectors are almost perfectly orthogonal.',
          '**Concentration inequalities** (Hoeffding, Bernstein, McDiarmid) quantify tight finite-sample deviations for sums of independent variables without asymptotic limits. The **Johnson–Lindenstrauss lemma** leverages sub-Gaussian concentration to embed $n$ points into just $O(\\varepsilon^{-2} \\log n)$ dimensions preserving all pairwise distances.'
        ],
        principle: {
          label: 'Marchenko–Pastur Bulk Edges ($c = p/n$)',
          statement: '$$\\lambda_{\\pm} = \\sigma^2 \\left(1 \\pm \\sqrt{p/n}\\right)^2$$',
        },
        keyPoints: [
          { term: 'Marchenko–Pastur Law', detail: 'Predicts the exact eigenvalue spread of pure-noise sample covariance matrices when $p/n \\to c > 0$.' },
          { term: 'BBP Transition', detail: 'Only true signal eigenvalues exceeding $\\sigma^2(1+\\sqrt{c})$ pop visibly above the random-matrix noise bulk.' },
        ],
      },
      {
        id: 'stat-17-s2',
        title: 'Compressed Sensing & Double Descent',
        paragraphs: [
          'When true parameter vectors are $s$-sparse, **restricted isometry properties (RIP)** guarantee exact recovery from just $n = O(s \\log(p/s))$ random linear measurements via convex $L_1$ minimization—powering modern MRI acceleration and sparse genomics.',
          'Random-matrix analysis also explains **double descent**: near the interpolation threshold $p \\approx n$, minimum-norm variance spikes wildly, then drops once overparameterized implicit regularization takes hold.'
        ],
      },
    ],
    thinkers: [
      { name: 'Vladimir Marchenko & Leonid Pastur', years: '1967', contribution: 'Derived the exact limiting spectral density of high-dimensional sample covariance matrices.' },
      { name: 'Emmanuel Candès & Terence Tao', years: '2006', contribution: 'Established mathematical foundations of compressed sensing and exact $L_1$ recovery.' },
    ],
    coreTerms: ['Measure Concentration', 'Johnson–Lindenstrauss', 'Marchenko–Pastur Law', 'Restricted Isometry', 'Compressed Sensing', 'Double Descent'],
    takeaways: [
      'When $p/n$ is non-negligible, sample covariance eigenvalues spread widely even for pure noise.',
      'Sparsity turns underdetermined systems into uniquely solvable convex programs.',
      'Sub-Gaussian concentration yields exact non-asymptotic bounds for high-dimensional estimators.',
    ],
  },
  {
    id: 'stat-18',
    number: '18',
    slug: 'nonparametric-smoothing-gps',
    part: 'High-Dimensional & Multivariate Learning',
    domain: 'Nonparametric Models',
    title: 'Kernel Smoothing, Splines & Gaussian Processes',
    subtitle: 'Bandwidth bias–variance trade-offs, RKHS penalties, and distributions over functions.',
    summary: 'KDE, local regression, cubic smoothing splines, GAMs, and GP kernels with uncertainty bands.',
    readTime: '8 min read',
    sections: [
      {
        id: 'stat-18-s1',
        title: 'Density Estimation & Smoothing Splines',
        paragraphs: [
          '**Kernel Density Estimation (KDE)** replaces sharp histogram bins with smooth bump kernels centered on each sample: $\\hat{f}_h(x) = \\frac{1}{nh}\\sum_i K\\left(\\frac{x-x_i}{h}\\right)$. The bandwidth $h$—not the kernel shape—governs the classic bias–variance balance (optimal $h \\propto n^{-1/5}$ in 1D).',
          '**Natural cubic splines** and **Generalized Additive Models (GAMs)** model smooth nonlinear effects $\\sum_j f_j(x_j)$ by penalizing integrated squared curvature $\\lambda \\int (f\'\'(x))^2\\,dx$, keeping interpretability transparent.'
        ],
        principle: {
          label: 'Gaussian Process Posterior Mean & Variance',
          statement: '$$\\mu_* = K_*^\\top (K + \\sigma^2 I)^{-1} y, \\qquad \\Sigma_* = K_{**} - K_*^\\top (K + \\sigma^2 I)^{-1} K_*$$',
        },
        keyPoints: [
          { term: 'Optimal KDE Rate', detail: 'Nonparametric MSE shrinks as $O(n^{-4/5})$ in 1D and slows dramatically as dimension grows.' },
          { term: 'Effective Degrees of Freedom', detail: 'Trace of the smoothing hat matrix $\\mathrm{tr}(S_\\lambda)$ quantifies model flexibility continuously.' },
        ],
      },
      {
        id: 'stat-18-s2',
        title: 'Gaussian Processes & Kernel Choice',
        paragraphs: [
          'A **Gaussian Process (GP)** places a prior directly over infinite-dimensional functions: any finite collection of evaluations is jointly Gaussian with covariance defined by a positive-definite kernel $k(x, x\')$. Smooth RBF kernels yield infinitely differentiable curves, Matérn kernels capture realistic roughness, and periodic kernels capture seasonality—returning exact calibrated uncertainty bands everywhere.'
        ],
      },
    ],
    thinkers: [
      { name: 'Grace Wahba', years: 'b. 1934', contribution: 'Unified smoothing splines, GCV tuning, and reproducing kernel Hilbert spaces (RKHS).' },
      { name: 'Carl Edward Rasmussen & Chris Williams', years: '2006', contribution: 'Synthesized Gaussian Processes into a practical machine-learning Bayesian toolbox.' },
    ],
    coreTerms: ['Kernel Density Estimation', 'Smoothing Spline', 'Generalized Additive Model', 'Gaussian Process', 'Matérn Kernel', 'RKHS'],
    takeaways: [
      'Bandwidth choice dominates kernel shape in nonparametric density and curve estimation.',
      'GAMs capture smooth nonlinearity without giving up additive interpretability.',
      'Gaussian Processes provide exact closed-form uncertainty ribbons over unseen inputs.',
    ],
  },
];
