import type { Chapter } from '../types';

export const STATS_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'stat-07',
    number: '07',
    slug: 'bayesian-inference-mcmc',
    part: 'Bayesian & Linear Models',
    domain: 'Bayesian Statistics',
    title: 'Bayesian Inference, Priors & MCMC',
    subtitle: 'Full posterior distributions, conjugate updating, hierarchical pooling, and Markov Chain Monte Carlo.',
    summary: 'Prior/likelihood/posterior, Beta–Binomial, hierarchical Bayes, and Metropolis–Hastings/HMC.',
    readTime: '8 min read',
    sections: [
      {
        id: 'full-posterior',
        title: 'Updating Complete Distributions Over Parameters',
        paragraphs: [
          'Bayesian inference treats unknown parameters $\\theta$ directly as random variables carrying probability distributions encoding current uncertainty. Multiplying a prior $p(\\theta)$ by data likelihood $p(D \\mid \\theta)$ yields the full posterior $p(\\theta \\mid D) \\propto p(D \\mid \\theta) p(\\theta)$.',
          'As data accumulates, the likelihood overwhelms reasonable priors (Bernstein–von Mises theorem), converging toward the same region as MLE—while naturally outputting exact predictive distributions and credible intervals even at tiny sample sizes.'
        ],
        principle: {
          label: 'Bayesian Updating & Posterior Predictive',
          statement: '$$p(\\theta \\mid D) = \\frac{p(D \\mid \\theta)\\,p(\\theta)}{\\int p(D \\mid \\theta\')\\,p(\\theta\')\\,d\\theta\'}$$',
        },
        keyPoints: [
          { term: 'Conjugate Prior', detail: 'Prior yielding a posterior in the exact same parametric family (e.g., $\\mathrm{Beta}(\\alpha,\\beta)$ with Binomial data updates directly to $\\mathrm{Beta}(\\alpha+k, \\beta+n-k)$).' },
          { term: 'Credible Interval', detail: 'Direct probability interval containing $\\theta$ with stated posterior probability (e.g., 95%) given the prior and observed data.' },
        ],
      },
      {
        id: 'hierarchical-and-mcmc',
        title: 'Hierarchical Models and MCMC Sampling',
        paragraphs: [
          'Real-world data rarely yields closed-form normalizing integrals $\\int p(D|\\theta)p(\\theta)\\,d\\theta$. Markov Chain Monte Carlo (MCMC)—from Metropolis–Hastings to gradient-guided Hamiltonian Monte Carlo (HMC / Stan)—draws correlated samples directly from unnormalized posteriors, turning intractable integration into simple sample averaging.',
          'Hierarchical (multilevel) Bayesian models share information across groups via partial pooling: sparse noisy groups shrink gracefully toward the population mean while data-rich groups speak for themselves.'
        ],
        keyPoints: [
          { term: 'Markov Chain Monte Carlo', detail: 'Algorithms constructing a Markov chain whose stationary distribution equals the target posterior, bypassing intractable normalizing constants.' },
          { term: 'Partial Pooling', detail: 'Hierarchical compromise between treating every group identically (complete pooling) and estimating noisy groups independently (no pooling).' },
        ],
      },
      {
        id: 'frequentist-vs-bayesian',
        title: 'Frequentist Guarantees vs. Bayesian Coherence',
        paragraphs: [
          'Frequentist methods optimize worst-case error rates across repeated draws without needing priors; Bayesian methods integrate domain knowledge explicitly, update sequentially without optional-stopping penalties, and quantify decision-theoretic expected loss seamlessly.',
          'Well-calibrated practitioners evaluate Bayesian models with *posterior predictive checks* and cross-validation, while checking frequentist calibration under realistic priors—treating the two schools as complementary tools rather than rival faiths.'
        ],
        comparison: {
          heading: 'Practical Contrast Between Paradigms',
          columns: ['Dimension', 'Frequentist', 'Bayesian'],
          rows: [
            ['Parameters', 'Fixed unknown constants', 'Random variables with distributions'],
            ['Prior information', 'Implicit (model/design choice)', 'Explicit prior $p(\\theta)$'],
            ['Computation', 'Optimization (MLE / convex solvers)', 'Integration (MCMC, variational inference)'],
            ['Small noisy samples', 'Intervals can be wide or degenerate', 'Regularized via weakly informative priors'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Pierre-Simon Laplace', years: '1749–1827', contribution: 'Developed general Bayesian inverse probability and asymptotic Gaussian approximation.' },
      { name: 'Nicholas Metropolis & W. K. Hastings', years: '1953 / 1970', contribution: 'Created the Metropolis–Hastings MCMC algorithm enabling modern computational Bayes.' },
    ],
    coreTerms: ['Conjugate Prior', 'Credible Interval', 'Markov Chain Monte Carlo', 'Partial Pooling', 'Posterior Predictive', 'Bernstein–von Mises'],
    takeaways: [
      'Bayes’ rule replaces point guesses with full probability distributions over parameters and future predictions.',
      'MCMC solves the denominator bottleneck by sampling unnormalized posteriors directly.',
      'Hierarchical partial pooling automatically shrinks noisy small-group estimates toward the group distribution.',
    ],
  },
  {
    id: 'stat-08',
    number: '08',
    slug: 'regression-glms-regularization',
    part: 'Bayesian & Linear Models',
    domain: 'Regression & GLMs',
    title: 'Linear Regression, GLMs & Regularization',
    subtitle: 'Ordinary least squares geometry, Gauss–Markov, multicollinearity, GLMs, and Ridge/Lasso.',
    summary: 'Normal equations, projection interpretation, heteroscedasticity, logistic/Poisson GLMs, and shrinkage.',
    readTime: '8 min read',
    relatedModel: 'regression-ols',
    sections: [
      {
        id: 'ols-geometry',
        title: 'Ordinary Least Squares as Orthogonal Projection',
        paragraphs: [
          'Linear regression models $\\mathbf{y} = X\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$ and solves for $\\hat{\\boldsymbol{\\beta}}$ minimizing residual squared norm $\\|\\mathbf{y} - X\\boldsymbol{\\beta}\\|_2^2$. Geometrically, $\\hat{\\mathbf{y}} = X\\hat{\\boldsymbol{\\beta}}$ drops the orthogonal shadow of $\\mathbf{y}$ straight onto the column space of $X$, yielding the normal equations $X^\\top X \\hat{\\boldsymbol{\\beta}} = X^\\top \\mathbf{y}$.',
          'Under zero-mean, constant-variance (homoscedastic), uncorrelated errors, the Gauss–Markov theorem proves OLS is the Best Linear Unbiased Estimator (BLUE)—without even requiring errors to be Normal!'
        ],
        principle: {
          label: 'OLS Normal Equations & Closed Form',
          statement: '$$\\hat{\\boldsymbol{\\beta}} = (X^\\top X)^{-1} X^\\top \\mathbf{y}$$',
        },
        keyPoints: [
          { term: 'Gauss–Markov Theorem', detail: 'Guarantees OLS achieves minimum variance among all linear unbiased estimators when errors are spherical (homoscedastic & uncorrelated).' },
          { term: 'Multicollinearity', detail: 'Near-collinear predictors make $X^\\top X$ nearly singular, causing massive coefficient variance and unstable sign flips.' },
        ],
      },
      {
        id: 'glms-link-functions',
        title: 'Generalized Linear Models (GLMs)',
        paragraphs: [
          'Binary outcomes, counts, and skewed positive costs violate linear Gaussian assumptions (predicting probabilities outside $[0,1]$ or negative counts). GLMs pair a linear predictor $\\eta = X\\boldsymbol{\\beta}$ with a smooth link function and an exponential-family outcome distribution.',
          'Logistic regression links log-odds $\\log\\frac{p}{1-p} = X\\boldsymbol{\\beta}$ to Bernoulli outcomes; Poisson regression links log-rate $\\log\\lambda = X\\boldsymbol{\\beta}$ to non-negative counts.'
        ],
        comparison: {
          heading: 'Core Generalized Linear Models',
          columns: ['Outcome Type', 'Distribution & Link', 'Coefficient Meaning'],
          rows: [
            ['Continuous symmetric', 'Gaussian · Identity ($\\mu = \\eta$)', 'Additive unit change in $y$'],
            ['Binary ($0/1$)', 'Bernoulli · Logit ($\\ln\\frac{p}{1-p} = \\eta$)', 'Additive change in log-odds (multiplicative odds ratio)'],
            ['Rare counts', 'Poisson · Log ($\\ln\\lambda = \\eta$)', 'Multiplicative rate ratio $e^{\\beta_j}$'],
          ],
        },
      },
      {
        id: 'ridge-lasso',
        title: 'Ridge, Lasso, and High-Dimensional Shrinkage',
        paragraphs: [
          'When predictors $p$ approach or exceed sample size $n$, unregularized OLS memorizes noise. Ridge regression adds an $L_2$ penalty ($\\lambda \\|\\boldsymbol{\\beta}\\|_2^2$), smoothly shrinking coefficients and stabilizing ill-conditioned inverses. Lasso adds an $L_1$ penalty ($\\lambda \\|\\boldsymbol{\\beta}\\|_1$), whose sharp diamond corners drive irrelevant coefficients identically to zero—performing automatic feature selection.',
          'Both penalties correspond exactly to Bayesian MAP estimation: Gaussian priors produce Ridge; Laplace priors produce Lasso.'
        ],
        keyPoints: [
          { term: 'Heteroscedasticity', detail: 'Non-constant residual variance across predictor values; leaves $\\hat{\\beta}$ unbiased yet corrupts standard errors (fixed with robust/sandwich SEs).' },
          { term: 'Ridge & Lasso', detail: '$L_2$ shrinkage tames collinearity continuously; $L_1$ shrinkage yields sparse interpretable models.' },
          { term: 'Link Function', detail: 'Monotonic map connecting a linear predictor $X\\beta$ to the valid range of an outcome distribution’s mean.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Adrien-Marie Legendre & Carl Friedrich Gauss', years: '1805–1809', contribution: 'Introduced least squares regression and its optimality theorem.' },
      { name: 'Robert Tibshirani', years: '1956–', contribution: 'Invented Lasso ($L_1$) sparse regression revolutionizing high-dimensional statistics.' },
    ],
    coreTerms: ['Gauss–Markov Theorem', 'Multicollinearity', 'Heteroscedasticity', 'Link Function', 'Ridge & Lasso', 'Ordinary Least Squares'],
    takeaways: [
      'Regression predictions are orthogonal projections onto the predictor subspace—residuals sit perpendicular to every column of $X$.',
      'GLMs extend linear modeling faithfully to binary probabilities and count data without violating domain bounds.',
      'Adding $L_2$ (Ridge) or $L_1$ (Lasso) penalties trades a sliver of bias for huge variance reduction and stability.',
    ],
  },
  {
    id: 'stat-09',
    number: '09',
    slug: 'multivariate-pca-timeseries',
    part: 'Bayesian & Linear Models',
    domain: 'Multivariate & Time Series',
    title: 'Multivariate Methods, PCA & Time Series',
    subtitle: 'Covariance geometry, dimensionality reduction, autocorrelation, stationarity, and state-space models.',
    summary: 'PCA via eigenvectors, Mahalanobis distance, ARIMA, spurious regression, and Kalman filters.',
    readTime: '8 min read',
    sections: [
      {
        id: 'pca-covariance',
        title: 'Covariance Matrices and Principal Component Analysis',
        paragraphs: [
          'Multivariate data forms a cloud in $\\mathbb{R}^p$ whose shape is summarized by the symmetric positive-semidefinite covariance matrix $\\Sigma = \\frac{1}{n-1}X_c^\\top X_c$. Mahalanobis distance $d_M(x, \\mu) = \\sqrt{(x-\\mu)^\\top \\Sigma^{-1}(x-\\mu)}$ measures outlier distance correctly in correlated, differently scaled coordinates.',
          'Principal Component Analysis (PCA) diagonalizes $\\Sigma$ (equivalently takes SVD of centered data $X_c$) to find orthogonal axes capturing maximal variance in descending order—projecting high-dimensional signals into clean low-rank coordinates while minimizing squared reconstruction error.'
        ],
        keyPoints: [
          { term: 'Principal Component Analysis', detail: 'Orthogonal rotation aligning coordinates with eigenvectors of the covariance matrix to maximize retained variance.' },
          { term: 'Mahalanobis Distance', detail: 'Scale- and correlation-invariant generalization of the $z$-score in multivariate space.' },
        ],
      },
      {
        id: 'time-series-stationarity',
        title: 'Time Series, Stationarity, and Autocorrelation',
        paragraphs: [
          'Time-ordered data shatters the i.i.d. assumption: consecutive observations correlate strongly. A weakly stationary series keeps constant mean, constant variance, and autocovariance depending strictly on lag $h$. Regressing two independent non-stationary random walks produces wildly inflated $R^2$ and fake $p$-values (*spurious regression*).',
          'ARIMA$(p,d,q)$ models combine differencing ($d$, to achieve stationarity), autoregressive lags ($p$), and moving-average error shocks ($q$).'
        ],
        principle: {
          label: 'AR(1) Autoregressive Process',
          statement: '$$X_t = \\phi X_{t-1} + \\varepsilon_t \\qquad (\\text{stationary iff } |\\phi| < 1)$$',
        },
      },
      {
        id: 'state-space-kalman',
        title: 'State-Space Models and the Kalman Filter',
        paragraphs: [
          'Many temporal signals reflect a hidden latent state evolving smoothly behind noisy measurements (spacecraft trajectories, macro inflation, brain activity). The Kalman filter alternates two exact Bayesian Gaussian steps: predict next state distribution forward, then update with incoming sensor observation weighted by relative precision (Kalman gain).',
          'Nonlinear or non-Gaussian extensions substitute Extended/Unscented Kalman filters or sequential Monte Carlo (particle filters).'
        ],
        comparison: {
          heading: 'Core Temporal & Multivariate Tools',
          columns: ['Method', 'Core Assumption', 'Primary Use'],
          rows: [
            ['PCA', 'Linear orthogonal variance axes', 'Compression, denoising, exploratory projection'],
            ['ARIMA($p,d,q$)', 'Linear stationary differences', 'Short-horizon univariate forecasting'],
            ['Kalman Filter', 'Linear Gaussian latent dynamics', 'Real-time tracking, sensor fusion, state estimation'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Harold Hotelling', years: '1895–1973', contribution: 'Co-developed PCA, canonical correlation, and multivariate hypothesis tests.' },
      { name: 'Rudolf E. Kálmán', years: '1930–2016', contribution: 'Derived the optimal recursive linear state estimator used from Apollo navigation to GPS.' },
    ],
    coreTerms: ['Principal Component Analysis', 'Mahalanobis Distance', 'Stationarity', 'Spurious Regression', 'ARIMA', 'Kalman Filter'],
    takeaways: [
      'PCA finds linear directions of maximum variance—always standardize features when units differ.',
      'Never run naive regression on trending random walks; difference or test cointegration to dodge spurious correlations.',
      'The Kalman filter executes exact sequential Bayes updating for linear Gaussian hidden-state systems.',
    ],
  },
  {
    id: 'stat-10',
    number: '10',
    slug: 'experimental-design-randomization',
    part: 'Causality & Design',
    domain: 'Experimental Design',
    title: 'Experimental Design & Randomization',
    subtitle: 'Blocking, factorial designs, A/B testing, SUTVA interference, and peeking traps.',
    summary: 'Fisher’s three principles (randomization, replication, blocking), sequential testing, and power planning.',
    readTime: '7 min read',
    sections: [
      {
        id: 'fisher-three-principles',
        title: 'Randomization, Replication, and Blocking',
        paragraphs: [
          'R. A. Fisher’s experimental paradigm eliminates confounding structurally *before* data is collected. Randomization balances both observed and *unobserved* confounders in expectation; replication quantifies pure background variance; blocking groups similar units (e.g., site, age bracket) and randomizes within blocks to slash noise variance.',
          'Factorial designs vary multiple factors simultaneously rather than one-at-a-time—cutting sample requirements and revealing interaction effects where two interventions amplify or cancel each other.'
        ],
        keyPoints: [
          { term: 'Blocking', detail: 'Stratifying experimental units on known nuisance variables before randomizing inside each stratum to boost precision.' },
          { term: 'Factorial Design', detail: 'Crosses multiple factor levels simultaneously to detect main effects and interaction terms cleanly.' },
          { term: 'SUTVA', detail: 'Stable Unit Treatment Value Assumption: one unit’s outcome depends only on its own assignment, with zero spillover or network interference.' },
        ],
      },
      {
        id: 'ab-testing-pitfalls',
        title: 'Online A/B Testing and Optional Stopping',
        paragraphs: [
          'Repeatedly peeking at a live A/B test’s $p$-value and halting the instant it dips below $0.05$ destroys Type I error control—driving false positives past $20\\%$ to $40\\%$ under continuous monitoring. Fix the sample size in advance, or use valid sequential methods (group sequential alpha-spending or always-valid e-values/confidence sequences).',
          'Variance reduction via pre-experiment covariates (CUPED) shrinks confidence intervals dramatically by subtracting predictable baseline variance uncorrelated with treatment.'
        ],
        comparison: {
          heading: 'Design Flaws That Break Experiments',
          columns: ['Flaw', 'Mechanism', 'Structural Fix'],
          rows: [
            ['Peeking / Optional Stopping', 'Inflates false positives dramatically', 'Fixed horizon, alpha-spending, or always-valid tests'],
            ['Sample Ratio Mismatch (SRM)', 'Broken randomization skews split', 'Automated $\\chi^2$ check on assignment counts'],
            ['Spillover / Interference', 'Treated users affect control users', 'Cluster or switchback randomization'],
          ],
        },
      },
      {
        id: 'cluster-and-attrition',
        title: 'Cluster Randomization and Attrition',
        paragraphs: [
          'When interventions spill across peers (classrooms, marketplaces, cities), randomize entire clusters rather than individuals—accounting for intra-cluster correlation (ICC), which shrinks effective sample size via the design effect $1 + (m-1)\\rho$.',
          'Differential attrition (dropouts occurring unevenly across arms) breaks randomization post-assignment; Intention-to-Treat (ITT) analysis preserves unbiasedness by analyzing every participant inside their originally assigned arm.'
        ],
        keyPoints: [
          { term: 'Optional Stopping', detail: 'Terminating an experiment early when interim $p$-values look favorable, severely inflating false-positive rates.' },
          { term: 'Intention-to-Treat', detail: 'Analyzing subjects strictly by randomized assignment regardless of non-compliance to avoid selection bias.' },
          { term: 'Design Effect', detail: 'Variance inflation multiplier $1 + (m-1)\\rho$ caused by correlated observations inside clusters of size $m$.' },
        ],
      },
    ],
    thinkers: [
      { name: 'R. A. Fisher', years: '1890–1962', contribution: 'Codified randomization, blocking, factorial experiments, and ANOVA.' },
      { name: 'Jerzy Neyman', years: '1894–1981', contribution: 'Formalized potential outcomes for randomized agricultural experiments (1923).' },
    ],
    coreTerms: ['Blocking', 'Factorial Design', 'SUTVA', 'Optional Stopping', 'Intention-to-Treat', 'Design Effect'],
    takeaways: [
      'Randomization is the only design guaranteeing balance on unmeasured confounders in expectation.',
      'Continuous peeking breaks fixed-horizon $p$-values; use alpha-spending or always-valid sequences instead.',
      'Always analyze experiments by assigned group (ITT) and guard against network spillover via cluster randomization.',
    ],
  },
  {
    id: 'stat-11',
    number: '11',
    slug: 'causal-inference-dags',
    part: 'Causality & Design',
    domain: 'Causal Inference',
    title: 'Causal Inference, DAGs & Identification',
    subtitle: 'Seeing vs. doing, potential outcomes, Pearl’s backdoor criterion, colliders, and natural experiments.',
    summary: 'Rubin causal model, do-calculus, confounding vs. mediation vs. collider bias, IV, DiD, and RDD.',
    readTime: '9 min read',
    sections: [
      {
        id: 'seeing-vs-doing',
        title: 'Correlation, Intervention, and Potential Outcomes',
        paragraphs: [
          'Joint probability distributions capture passive observation $P(Y \\mid X = x)$ ("seeing"), never intervention $P(Y \\mid \\mathrm{do}(X = x))$ ("doing"). Every unit hypothetically holds two potential outcomes $(Y(1), Y(0))$, yet we observe only one—the *Fundamental Problem of Causal Inference*.',
          'Causal inference bridges this missing-data gap by combining domain assumptions encoded in Directed Acyclic Graphs (DAGs) with statistical estimation.'
        ],
        principle: {
          label: 'Backdoor Adjustment Formula',
          statement: '$$P(Y \\mid \\mathrm{do}(X)) = \\sum_z P(Y \\mid X, Z = z)\\,P(Z = z)$$',
        },
      },
      {
        id: 'three-dag-motifs',
        title: 'Three Building Blocks of Causal Graphs',
        paragraphs: [
          'Every causal graph reduces to three three-node junctions. Conditioning indiscriminately on "every available control variable" is a catastrophic error because adjustment helps on forks yet *creates* fake bias on colliders and blocks real effects on mediators.',
          'Pearl’s backdoor criterion identifies valid adjustment sets $Z$ that block every non-causal backdoor path from $X$ to $Y$ while never opening a collider or conditioning on a descendant of $X$.'
        ],
        comparison: {
          heading: 'Three Causal DAG Junctions',
          columns: ['Motif', 'Graph Structure', 'Effect of Conditioning on $Z$'],
          rows: [
            ['Confounder (Fork)', '$X \\leftarrow Z \\to Y$', 'Blocks spurious path (REQUIRED to deconfound)'],
            ['Mediator (Chain)', '$X \\to Z \\to Y$', 'Blocks causal effect (AVOID for total effect)'],
            ['Collider (Inverted Fork)', '$X \\to Z \\leftarrow Y$', 'OPENS spurious bias (NEVER condition on $Z$)'],
          ],
        },
      },
      {
        id: 'quasi-experiments',
        title: 'Quasi-Experimental Identification Strategies',
        paragraphs: [
          'When randomization is unethical or impossible, causal inference leverages structured natural variation—each hinging on an untestable identifying assumption that must be defended transparently.',
          'Instrumental variables (IV) exploit an exogenous shock affecting $Y$ *only* through $X$; Difference-in-Differences (DiD) compares before/after changes assuming parallel untreated trends; Regression Discontinuity (RDD) compares units sitting immediately above versus below a sharp arbitrary cutoff.'
        ],
        keyPoints: [
          { term: 'Potential Outcomes', detail: 'Counterfactual pairs $(Y(1), Y(0))$ defining individual causal effect $\\tau_i = Y_i(1) - Y_i(0)$.' },
          { term: 'Collider Bias', detail: 'Spurious correlation generated by conditioning on a common effect of treatment and outcome (e.g., Berkson’s paradox).' },
          { term: 'Backdoor Criterion', detail: 'Graphical rule verifying whether adjusting for covariates $Z$ isolates the causal effect $P(Y \\mid \\mathrm{do}(X))$.' },
          { term: 'Instrumental Variable', detail: 'External nudge $Z$ strongly moving treatment $X$ with zero direct effect on $Y$ or shared confounders (exclusion restriction).' },
          { term: 'Difference-in-Differences', detail: 'Compares treated vs. control pre/post shifts under the parallel-trends assumption.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Judea Pearl', years: '1936–', contribution: 'Created structural causal DAGs, the $do$-operator, and complete $do$-calculus.' },
      { name: 'Donald Rubin', years: '1943–', contribution: 'Formalized potential-outcomes causal inference and missing-data theory.' },
    ],
    coreTerms: ['Potential Outcomes', 'Collider Bias', 'Backdoor Criterion', 'Instrumental Variable', 'Difference-in-Differences', 'Regression Discontinuity'],
    takeaways: [
      'No amount of data alone resolves causality—causal claims always require explicit structural assumptions.',
      'Adjusting blindly for all covariates backfires: control confounders, leave colliders alone, and skip mediators for total effects.',
      'IV, DiD, and RDD approximate randomized experiments only insofar as their core exclusion or continuity assumptions hold.',
    ],
  },
  {
    id: 'stat-12',
    number: '12',
    slug: 'nonparametrics-resampling-survival',
    part: 'Causality & Design',
    domain: 'Resampling & Survival',
    title: 'Nonparametrics, Resampling & Survival Analysis',
    subtitle: 'Permutation tests, the bootstrap, cross-validation, censoring, and Kaplan–Meier/Cox curves.',
    summary: 'Distribution-free inference, Efron’s bootstrap, rank tests, right-censoring, and hazard rates.',
    readTime: '7 min read',
    sections: [
      {
        id: 'bootstrap-and-permutation',
        title: 'Replacing Analytical Formulas With Computation',
        paragraphs: [
          'Traditional parametric tests assume clean Normal sampling distributions. Bradley Efron’s bootstrap (1979) approximates the sampling distribution of *any* statistic—medians, ratios, trees, Sharpe ratios—simply by resampling the observed dataset with replacement thousands of times.',
          'Permutation tests evaluate exact sharp null hypotheses ("treatment has zero effect on every unit") by shuffling labels across arms and counting how often shuffled differences exceed the observed one—requiring zero distributional assumptions.'
        ],
        keyPoints: [
          { term: 'Bootstrap', detail: 'Resampling observed data with replacement to estimate standard errors and confidence intervals without closed-form formulas.' },
          { term: 'Permutation Test', detail: 'Exact distribution-free test shuffling group assignments under the sharp null of exchangeability.' },
          { term: 'Cross-Validation', detail: 'Holding out rotating folds ($k$-fold CV) to estimate out-of-sample generalization error rather than optimistic training fit.' },
        ],
      },
      {
        id: 'rank-nonparametrics',
        title: 'Rank-Based Nonparametric Tests',
        paragraphs: [
          'Replacing raw values with ranks makes tests immune to monotonic stretching and extreme skew: Mann–Whitney $U$ generalizes the two-sample $t$-test; Wilcoxon signed-rank handles paired data; Kruskal–Wallis extends one-way ANOVA.',
          'The slight efficiency loss under perfect Gaussian data (~5% more samples) buys total robustness whenever tails turn heavy.'
        ],
        comparison: {
          heading: 'Parametric vs. Nonparametric Alternatives',
          columns: ['Task', 'Parametric Test', 'Rank / Resampling Alternative'],
          rows: [
            ['Two independent groups', 'Welch’s $t$-test', 'Mann–Whitney $U$ / Permutation test'],
            ['Paired measurements', 'Paired $t$-test', 'Wilcoxon signed-rank'],
            ['Correlation', 'Pearson $r$', 'Spearman $\\rho$ / Kendall $\\tau$'],
            ['Time-to-event', 'Exponential / Weibull MLE', 'Kaplan–Meier + Log-rank test'],
          ],
        },
      },
      {
        id: 'survival-analysis',
        title: 'Survival Analysis and Censoring',
        paragraphs: [
          'Predicting time until machine failure, customer churn, or patient relapse faces *right-censoring*: studies end before every unit experiences the event. Dropping censored units or plugging in the study end date severely biases lifetimes downward.',
          'Survival analysis models the survival function $S(t) = P(T > t)$ via the instantaneous hazard rate $h(t) = f(t)/S(t)$. Kaplan–Meier tracks censored step curves cleanly; Cox proportional hazards estimates covariate effects $h(t|x) = h_0(t)e^{\\beta^\\top x}$ without needing to specify the baseline hazard shape $h_0(t)$.'
        ],
        principle: {
          label: 'Hazard Rate & Cox Proportional Hazards',
          statement: '$$h(t \\mid \\mathbf{x}) = h_0(t)\\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x})$$',
        },
        keyPoints: [
          { term: 'Right-Censoring', detail: 'Knowing only that an event had not yet occurred by time $t$—properly retained inside risk sets in survival analysis.' },
          { term: 'Kaplan–Meier Estimator', detail: 'Nonparametric product-limit step curve estimating $S(t)$ directly under independent right-censoring.' },
          { term: 'Hazard Rate', detail: 'Instantaneous event risk at time $t$ conditional on having survived up to $t$.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Bradley Efron', years: '1938–', contribution: 'Invented the bootstrap, transforming inference via raw computing power.' },
      { name: 'David Cox', years: '1924–2022', contribution: 'Created proportional hazards regression unifying censoring and covariates.' },
    ],
    coreTerms: ['Bootstrap', 'Permutation Test', 'Cross-Validation', 'Right-Censoring', 'Kaplan–Meier Estimator', 'Hazard Rate'],
    takeaways: [
      'Bootstrap estimates sampling uncertainty by treating the empirical sample as a proxy population—remember it cannot rescue tiny biased samples.',
      'Never drop censored time-to-event records; survival estimators retain partial exposure information accurately.',
      'Out-of-sample cross-validation measures true prediction error where in-sample $R^2$ rewards memorization.',
    ],
  },
];
