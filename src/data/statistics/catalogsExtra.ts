import type { CatalogEntry } from '../types';

export const STATS_EXTRA_DISTRIBUTIONS: CatalogEntry[] = [
  {
    id: 'd-negbin', name: 'Negative Binomial($r, p$)', group: 'Discrete',
    summary: 'Overdispersed count distribution or number of failures before $r$ independent successes.',
    fields: [
      { label: 'Mean / Var', value: '$\\frac{r(1-p)}{p}$ / $\\frac{r(1-p)}{p^2} > \\mu$' },
      { label: 'Use', value: 'RNA-seq reads, insurance claims, extra-Poisson counts' },
    ],
    relatedChapter: '03',
  },
  {
    id: 'd-hypergeom', name: 'Hypergeometric($N, K, n$)', group: 'Discrete',
    summary: 'Success count drawn *without replacement* from a finite population of size $N$.',
    fields: [
      { label: 'Mean', value: '$n K / N$' },
      { label: 'Use', value: 'Fisher’s exact test, audit sampling, lot quality checks' },
    ],
    relatedChapter: '03',
  },
  {
    id: 'd-multinomial', name: 'Multinomial($n, \\mathbf{p}$)', group: 'Discrete',
    summary: 'Joint count vector across $k$ mutually exclusive categories over $n$ trials.',
    fields: [
      { label: 'Mean / Var', value: '$n p_i$ / $n p_i (1-p_i)$' },
      { label: 'Conjugate', value: 'Dirichlet($\\boldsymbol{\\alpha}$)' },
    ],
    relatedChapter: '13',
  },
  {
    id: 'd-zip', name: 'Zero-Inflated Poisson', group: 'Discrete',
    summary: 'Mixture combining structural zeros (prob $\\pi$) with a standard Poisson($\\lambda$) count generator.',
    fields: [
      { label: 'Zero Prob', value: '$\\pi + (1-\\pi)e^{-\\lambda}$' },
      { label: 'Use', value: 'Defect logs, zero-heavy purchase counts, ecology surveys' },
    ],
    relatedChapter: '08',
  },
  {
    id: 'd-uniform-d', name: 'Discrete Uniform($a, b$)', group: 'Discrete',
    summary: 'Assigns identical probability $1/(b-a+1)$ across a finite integer range.',
    fields: [
      { label: 'Mean / Var', value: '$\\frac{a+b}{2}$ / $\\frac{(b-a+1)^2-1}{12}$' },
      { label: 'Property', value: 'Maximum-entropy distribution on finite support' },
    ],
    relatedChapter: '03',
  },
  {
    id: 'd-gamma', name: 'Gamma($\\alpha, \\beta$)', group: 'Continuous',
    summary: 'Waiting time for $\\alpha$ Poisson arrivals; conjugate prior for Poisson rates and precision.',
    fields: [
      { label: 'Mean / Var', value: '$\\alpha/\\beta$ / $\\alpha/\\beta^2$' },
      { label: 'Special Cases', value: 'Exponential ($\\alpha=1$), $\\chi^2_k$ ($\\alpha=k/2, \\beta=1/2$)' },
    ],
    relatedChapter: '13',
  },
  {
    id: 'd-chi2', name: 'Chi-Square $\\chi^2(\\nu)$', group: 'Continuous',
    summary: 'Sum of $\\nu$ squared independent standard Normal variables.',
    fields: [
      { label: 'Mean / Var', value: '$\\nu$ / $2\\nu$' },
      { label: 'Use', value: 'Variance intervals, goodness-of-fit, likelihood-ratio tests' },
    ],
    relatedChapter: '06',
  },
  {
    id: 'd-f-dist', name: 'Fisher $F(d_1, d_2)$', group: 'Continuous',
    summary: 'Ratio of two independent scaled $\\chi^2$ variables comparing explained vs. residual variance.',
    fields: [
      { label: 'Formula', value: '$(\\chi^2_{d_1}/d_1) / (\\chi^2_{d_2}/d_2)$' },
      { label: 'Use', value: 'ANOVA omnibus tests, joint regression constraints' },
    ],
    relatedChapter: '06',
  },
  {
    id: 'd-dirichlet', name: 'Dirichlet($\\boldsymbol{\\alpha}$)', group: 'Continuous',
    summary: 'Distribution over probability simplex vectors summing to $1$; conjugate to Multinomial.',
    fields: [
      { label: 'Mean', value: '$\\alpha_i / \\sum_j \\alpha_j$' },
      { label: 'Use', value: 'Bayesian topic models, hierarchical category mixtures' },
    ],
    relatedChapter: '13',
  },
  {
    id: 'd-weibull', name: 'Weibull($k, \\lambda$)', group: 'Continuous',
    summary: 'Flexible lifetime distribution capturing decreasing ($k<1$), constant ($k=1$), or wear-out ($k>1$) hazards.',
    fields: [
      { label: 'Hazard', value: '$\\frac{k}{\\lambda}(t/\\lambda)^{k-1}$' },
      { label: 'Use', value: 'Hardware reliability, wind speeds, survival modeling' },
    ],
    relatedChapter: '19',
  },
  {
    id: 'd-cauchy', name: 'Cauchy($x_0, \\gamma$)', group: 'Continuous',
    summary: 'Ratio of two independent standard Normals; famously lacks finite mean and variance.',
    fields: [
      { label: 'Trap', value: 'Sample mean of $n$ Cauchy draws has the exact same spread as $n=1$' },
      { label: 'Use', value: 'Weakly informative half-Cauchy priors on scale parameters' },
    ],
    relatedChapter: '04',
  },
  {
    id: 'd-laplace', name: 'Laplace($\\mu, b$)', group: 'Continuous',
    summary: 'Double-exponential distribution whose sharp peak corresponds exactly to $L_1$ Lasso regularization.',
    fields: [
      { label: 'PDF', value: '$\\frac{1}{2b} e^{-|x-\\mu|/b}$' },
      { label: 'MLE', value: 'Sample median (minimizes sum of absolute deviations)' },
    ],
    relatedChapter: '08',
  },
  {
    id: 'd-wishart', name: 'Wishart($\\mathbf{V}, n$)', group: 'Continuous',
    summary: 'Multivariate matrix generalization of $\\chi^2$ describing sample covariance matrices.',
    fields: [
      { label: 'Support', value: 'Symmetric positive-definite $p \\times p$ matrices' },
      { label: 'Use', value: 'Conjugate prior for multivariate Gaussian precision matrices' },
    ],
    relatedChapter: '16',
  },
  {
    id: 'd-gev', name: 'Generalized Extreme Value', group: 'Continuous',
    summary: 'Universal three-parameter limit law governing normalized block maxima (Gumbel, Fréchet, Weibull).',
    fields: [
      { label: 'Shape $\\xi$', value: '$\\xi=0$ Gumbel, $\\xi>0$ heavy Fréchet, $\\xi<0$ bounded' },
      { label: 'Use', value: '100-year flood return levels, peak wind/load design' },
    ],
    relatedChapter: '23',
  },
  {
    id: 'd-gpd', name: 'Generalized Pareto (GPD)', group: 'Continuous',
    summary: 'Asymptotic distribution of tail exceedances above a sufficiently high threshold $u$.',
    fields: [
      { label: 'Tail Index', value: '$\\xi > 0$ heavy polynomial; $\\xi = 0$ Exponential' },
      { label: 'Use', value: 'Peaks-Over-Threshold risk modeling, Expected Shortfall' },
    ],
    relatedChapter: '23',
  },
  {
    id: 'd-mvn', name: 'Multivariate Normal', group: 'Continuous',
    summary: 'Joint Gaussian vector fully determined by mean vector $\\boldsymbol{\\mu}$ and covariance $\\boldsymbol{\\Sigma}$.',
    fields: [
      { label: 'Closure', value: 'Every marginal, conditional, and linear projection stays Gaussian' },
      { label: 'Use', value: 'Gaussian Processes, Kalman filters, multivariate regression' },
    ],
    relatedChapter: '16',
  },
];

export const STATS_EXTRA_TESTS: CatalogEntry[] = [
  {
    id: 't-fisher-exact', name: 'Fisher’s Exact Test', group: 'Parametric',
    summary: 'Exact hypergeometric test for $2\\times 2$ contingency independence with tiny cell counts.',
    fields: [
      { label: 'Use', value: 'Preferred whenever expected counts fall below $5$.' },
      { label: 'Basis', value: 'Exact combinatorial tail conditioning on fixed row/column margins.' },
      { label: 'Limit', value: 'Slightly conservative due to discrete $p$-value lattice.' },
    ],
    relatedChapter: '06',
  },
  {
    id: 't-anova', name: 'One-Way ANOVA ($F$-Test)', group: 'Parametric',
    summary: 'Compares means across three or more groups simultaneously via between/within variance ratio.',
    fields: [
      { label: 'Statistic', value: '$F = \\mathrm{MS}_{\\text{between}} / \\mathrm{MS}_{\\text{within}}$' },
      { label: 'Follow-Up', value: 'Pair with Tukey HSD or Holm post-hoc contrasts.' },
      { label: 'Robust Option', value: 'Use Welch’s ANOVA when group variances differ sharply.' },
    ],
    relatedChapter: '06',
  },
  {
    id: 't-lrt', name: 'Likelihood-Ratio Test (Wilks)', group: 'Parametric',
    summary: 'Compares nested parametric models via twice the difference in maximized log-likelihood.',
    fields: [
      { label: 'Statistic', value: '$\\Lambda = 2(\\ell_{\\text{full}} - \\ell_{\\text{null}}) \\xrightarrow{d} \\chi^2_{\\Delta df}$' },
      { label: 'Optimality', value: 'Uniformly most powerful for simple hypotheses (Neyman–Pearson).' },
      { label: 'Guard', value: 'Requires strictly nested models and interior parameter values.' },
    ],
    relatedChapter: '05',
  },
  {
    id: 't-shapiro', name: 'Shapiro–Wilk Normality Test', group: 'Parametric',
    summary: 'High-power omnibus check comparing ordered sample quantiles to expected Gaussian order statistics.',
    fields: [
      { label: 'Caveat', value: 'Rejects trivial harmless skew at huge $n$; inspect Q–Q plots directly.' },
      { label: 'Scope', value: 'Best used for residual diagnostics on moderate sample sizes.' },
      { label: 'Alternative', value: 'Anderson–Darling weights tails more heavily.' },
    ],
    relatedChapter: '01',
  },
  {
    id: 't-cox-ph', name: 'Cox Proportional Hazards', group: 'Parametric',
    summary: 'Semiparametric regression linking covariates multiplicatively to instantaneous survival hazard.',
    fields: [
      { label: 'Formula', value: '$h(t\\mid x) = h_0(t)\\exp(x^\\top \\beta)$' },
      { label: 'Check', value: 'Test proportional hazards via scaled Schoenfeld residuals.' },
      { label: 'Fallback', value: 'Stratify baseline hazard or report RMST differences.' },
    ],
    relatedChapter: '19',
  },
  {
    id: 't-obf', name: 'O’Brien–Fleming Sequential Test', group: 'Parametric',
    summary: 'Group-sequential stopping rule allowing planned interim looks without inflating $\\alpha$.',
    fields: [
      { label: 'Boundary', value: 'Very strict early ($z > 4$); near-standard threshold at final look.' },
      { label: 'Trade-off', value: 'Adds only ~2% max sample size versus fixed-horizon tests.' },
      { label: 'Alternative', value: 'Always-valid e-values permit unplanned continuous peeking.' },
    ],
    relatedChapter: '21',
  },
  {
    id: 't-wilcoxon', name: 'Wilcoxon Signed-Rank Test', group: 'Nonparametric',
    summary: 'Paired rank test checking whether symmetric within-subject differences center on zero.',
    fields: [
      { label: 'Use', value: 'Before/after measurements with heavy skew or outliers.' },
      { label: 'Strength', value: 'Retains ~95.5% asymptotic efficiency relative to paired $t$-test even on Normal data.' },
      { label: 'Edge Case', value: 'Exact zeros and heavy ties require corrected variance formulas.' },
    ],
    relatedChapter: '12',
  },
  {
    id: 't-kruskal', name: 'Kruskal–Wallis $H$-Test', group: 'Nonparametric',
    summary: 'Rank-based multi-group extension of Mann–Whitney $U$ replacing one-way ANOVA.',
    fields: [
      { label: 'Statistic', value: 'Tests stochastic dominance across $k \\ge 3$ independent groups.' },
      { label: 'Follow-Up', value: 'Pair with Dunn’s test plus Benjamini–Hochberg correction.' },
      { label: 'Limitation', value: 'Less informative than regression for multi-factor interactions.' },
    ],
    relatedChapter: '12',
  },
  {
    id: 't-ks', name: 'Kolmogorov–Smirnov (K–S) Test', group: 'Nonparametric',
    summary: 'Measures maximum vertical gap $D = \\sup_x |\\hat{F}_n(x) - F_0(x)|$ between CDFs.',
    fields: [
      { label: 'Strength', value: 'Distribution-free for continuous data without binning choices.' },
      { label: 'Weakness', value: 'Most sensitive near the median; misses subtle tail divergences.' },
      { label: 'Pitfall', value: 'Estimating parameters from data invalidates raw K–S tables (use Lilliefors).' },
    ],
    relatedChapter: '12',
  },
  {
    id: 't-logrank', name: 'Log-Rank Survival Test', group: 'Nonparametric',
    summary: 'Compares full survival trajectories across right-censored groups by aggregating risk-set contrasts.',
    fields: [
      { label: 'Basis', value: 'Weights all event times equally; optimal under proportional hazards.' },
      { label: 'Alternative', value: 'Gehan–Wilcoxon emphasizes early differences; MaxCombo handles crossing curves.' },
      { label: 'Standard', value: 'Primary confirmatory test in most Phase III oncology trials.' },
    ],
    relatedChapter: '19',
  },
  {
    id: 't-conformal', name: 'Split Conformal Calibration', group: 'Nonparametric',
    summary: 'Wraps any black-box predictor in a finite-sample valid $(1-\\alpha)$ prediction interval.',
    fields: [
      { label: 'Assumption', value: 'Data exchangeability only—zero parametric error assumptions.' },
      { label: 'Formula', value: '$\\hat{f}(x) \\pm q_{(1-\\alpha)}(|r_{\\text{cal}}|)$' },
      { label: 'Bonus', value: 'Can scale widths locally by predicted uncertainty (CQR / normalized).' },
    ],
    relatedChapter: '24',
  },
  {
    id: 't-perm', name: 'Permutation / Randomization Test', group: 'Nonparametric',
    summary: 'Generates exact null distributions by shuffling treatment assignments across observed units.',
    fields: [
      { label: 'Null', value: 'Sharp Fisher null: zero individual effect for every single unit.' },
      { label: 'Strength', value: 'Works seamlessly for medians, ratios, graphs, and custom loss metrics.' },
      { label: 'Note', value: 'For small samples enumerate all permutations; otherwise use Monte Carlo.' },
    ],
    relatedChapter: '12',
  },
  {
    id: 't-dml', name: 'Double / Debiased ML (DML)', group: 'Causal',
    summary: 'Recovers $\\sqrt{n}$-valid causal effects using cross-fitted flexible ML nuisance learners.',
    fields: [
      { label: 'Mechanism', value: 'Orthogonal residualization: regress $Y - \\hat{m}(X)$ onto $D - \\hat{e}(X)$.' },
      { label: 'Requirement', value: 'Out-of-fold cross-fitting + Neyman-orthogonal score.' },
      { label: 'Output', value: 'Valid confidence intervals alongside nonlinear confounding control.' },
    ],
    relatedChapter: '22',
  },
  {
    id: 't-synth', name: 'Synthetic Control Method', group: 'Causal',
    summary: 'Constructs a convex-weighted blend of untreated peer units mirroring a single treated case.',
    fields: [
      { label: 'Strength', value: 'Transparent weights prevent wild linear extrapolation across donor units.' },
      { label: 'Inference', value: 'Placebo-in-space and placebo-in-time permutation ratios.' },
      { label: 'Assumption', value: 'No spillover interference onto donor units and good pre-period fit.' },
    ],
    relatedChapter: '22',
  },
  {
    id: 't-psm', name: 'Propensity Score / AIPW', group: 'Causal',
    summary: 'Balances observed confounders via inverse-probability weights paired with outcome regression.',
    fields: [
      { label: 'Double Robustness', value: 'Consistent if *either* propensity or outcome model is correct.' },
      { label: 'Diagnostic', value: 'Check standardized mean differences ($<0.1$) and overlap (positivity).' },
      { label: 'Hazard', value: 'Extreme weights explode variance; stabilize or trim carefully.' },
    ],
    relatedChapter: '11',
  },
  {
    id: 't-cuped', name: 'CUPED Covariate Adjustment', group: 'Causal',
    summary: 'Reduces experimental estimator variance using correlated pre-treatment baseline metrics.',
    fields: [
      { label: 'Formula', value: '$Y_{\\mathrm{adj}} = Y - \\hat{\\theta}(X_{\\mathrm{pre}} - \\bar{X})$' },
      { label: 'Gain', value: 'Variance drops by exact fraction $R^2(Y, X_{\\mathrm{pre}})$.' },
      { label: 'Guard', value: 'Never adjust on post-treatment variables affected by the experiment.' },
    ],
    relatedChapter: '21',
  },
];

export const STATS_EXTRA_PITFALLS: CatalogEntry[] = [
  {
    id: 'b-ecological', name: 'Ecological Fallacy', group: 'Inference',
    summary: 'Inferring individual-level correlations directly from aggregate group/regional averages.',
    fields: [
      { label: 'Fix', value: 'Collect individual-level data or specify explicit multilevel models.' },
      { label: 'Example', value: 'States with higher average income electing different parties than wealthy individuals.' },
    ],
    relatedChapter: '01',
  },
  {
    id: 'b-winners-curse', name: 'Winner’s Curse', group: 'Inference',
    summary: 'Significant findings filtered from noisy underpowered studies systematically overestimate effect sizes.',
    fields: [
      { label: 'Fix', value: 'Apply Bayesian/Empirical Bayes shrinkage and power studies generously.' },
      { label: 'Impact', value: 'Follow-up replications frequently land at half the published magnitude.' },
    ],
    relatedChapter: '06',
  },
  {
    id: 'b-p-hacking', name: 'Garden of Forking Paths', group: 'Inference',
    summary: 'Unaccounted flexibility in exclusions, subgroups, and transformations inflating false discoveries.',
    fields: [
      { label: 'Fix', value: 'Pre-register primary endpoints, report full specification curves, control FDR.' },
      { label: 'Note', value: 'Happens even without bad intent whenever choices depend on observed data.' },
    ],
    relatedChapter: '06',
  },
  {
    id: 'b-reg-mean', name: 'Regression to the Mean', group: 'Inference',
    summary: 'Extreme initial measurements naturally drift closer to average upon re-measurement.',
    fields: [
      { label: 'Fix', value: 'Always include a randomized control group selected identically on extreme baselines.' },
      { label: 'Classic Trap', value: 'Crediting speed cameras or coaching solely for post-spike drops.' },
    ],
    relatedChapter: '01',
  },
  {
    id: 'b-maup', name: 'MAUP (Boundary Bias)', group: 'Inference',
    summary: 'Changing geographic zone sizes or shapes alters spatial summary correlations dramatically.',
    fields: [
      { label: 'Fix', value: 'Test sensitivity across multiple grid resolutions and report exact units.' },
      { label: 'Related', value: 'Electoral gerrymandering exploits boundary choice deliberately.' },
    ],
    relatedChapter: '20',
  },
  {
    id: 'b-gaussian-tail', name: 'Thin-Tail Extrapolation', group: 'Inference',
    summary: 'Using Normal standard deviations to price 100-year floods, pandemics, or financial crashes.',
    fields: [
      { label: 'Fix', value: 'Inspect Q–Q plots and fit GEV/GPD or heavy-tailed Student-$t$ models.' },
      { label: 'Symptom', value: 'Frequent "ten-sigma" shocks that Normal math deems impossible.' },
    ],
    relatedChapter: '23',
  },
  {
    id: 'b-data-leakage', name: 'Validation Leakage', group: 'Inference',
    summary: 'Tuning scalers, imputers, or spatial splits using held-out test records before evaluation.',
    fields: [
      { label: 'Fix', value: 'Wrap every preprocessing step strictly inside cross-validation folds.' },
      { label: 'Spatial/Time', value: 'Use blocked spatial CV and expanding-window time-series splits.' },
    ],
    relatedChapter: '12',
  },
  {
    id: 'b-multiple-cmp', name: 'Look-Elsewhere Effect', group: 'Inference',
    summary: 'Running 20 independent checks at $\\alpha=0.05$ yields a $64\\%$ chance of at least one false hit.',
    fields: [
      { label: 'Fix', value: 'Apply Benjamini–Hochberg (FDR) or Holm–Bonferroni (FWER).' },
      { label: 'Formula', value: '$P(\\ge 1 \\text{ false hit}) = 1 - (1-\\alpha)^m$.' },
    ],
    relatedChapter: '06',
  },
  {
    id: 'b-immortal-time', name: 'Immortal Time Bias', group: 'Causal',
    summary: 'Classifying future treatment recipients as treated from day zero, guaranteeing pre-treatment survival.',
    fields: [
      { label: 'Fix', value: 'Use time-varying Cox covariates, landmark analysis, or target-trial emulation.' },
      { label: 'Impact', value: 'Produces huge phantom survival benefits for useless interventions.' },
    ],
    relatedChapter: '19',
  },
  {
    id: 'b-post-treat', name: 'Post-Treatment Control', group: 'Causal',
    summary: 'Adjusting for a mediator or downstream variable caused *by* treatment blocks real causal pathways.',
    fields: [
      { label: 'Fix', value: 'Adjust strictly for pre-treatment confounders guided by a causal DAG.' },
      { label: 'Example', value: 'Controlling for post-training salary when estimating effect of college on income.' },
    ],
    relatedChapter: '11',
  },
  {
    id: 'b-goodhart', name: 'Proxy Metric Gaming', group: 'Causal',
    summary: 'Optimizing a noisy short-term proxy severs its correlation with the true long-term objective.',
    fields: [
      { label: 'Fix', value: 'Pair guardrail metrics, run holdout audits, and model long-term surrogates carefully.' },
      { label: 'Example', value: 'Clicks surging while reader satisfaction and retention plummet.' },
    ],
    relatedChapter: '21',
  },
  {
    id: 'b-competing', name: 'Naive Competing-Risks KM', group: 'Causal',
    summary: 'Treating mutually exclusive events (e.g., non-cancer death) as ordinary non-informative censoring.',
    fields: [
      { label: 'Fix', value: 'Estimate cumulative incidence via the Aalen–Johansen estimator.' },
      { label: 'Direction', value: 'Naive $1 - S_{\\mathrm{KM}}(t)$ always overestimates target event risk.' },
    ],
    relatedChapter: '19',
  },
  {
    id: 'b-weak-iv', name: 'Weak Instrument Bias', group: 'Causal',
    summary: 'Near-zero first-stage correlation magnifies tiny exclusion violations into huge biased IV estimates.',
    fields: [
      { label: 'Diagnostic', value: 'Demand strong first-stage $F \\gg 10$ (effective $F$ under clustering).' },
      { label: 'Fix', value: 'Report weak-instrument-robust Anderson–Rubin confidence sets.' },
    ],
    relatedChapter: '11',
  },
  {
    id: 'b-spillover', name: 'Interference / SUTVA Violation', group: 'Causal',
    summary: 'Network/marketplace spillover lets treated users alter control outcomes, skewing A/B deltas.',
    fields: [
      { label: 'Fix', value: 'Switch to cluster, ego-network, or temporal switchback randomization.' },
      { label: 'Example', value: 'Discounts cannibalizing control-arm riders sharing the same driver pool.' },
    ],
    relatedChapter: '10',
  },
];
