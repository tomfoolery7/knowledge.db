import type { ReferenceCatalog } from '../types';
import {
  STATS_EXTRA_DISTRIBUTIONS,
  STATS_EXTRA_PITFALLS,
  STATS_EXTRA_TESTS,
} from './catalogsExtra';

const BASE_STATS_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'distributions',
    label: 'Probability Distributions',
    layout: 'grid',
    groups: ['Discrete', 'Continuous'],
    entries: [
      {
        id: 'd-bernoulli', name: 'Bernoulli($p$)', group: 'Discrete',
        summary: 'Single binary trial returning $1$ with probability $p$ and $0$ with $1-p$.',
        fields: [
          { label: 'Mean / Var', value: '$p$ / $p(1-p)$' },
          { label: 'Support', value: '$\\{0, 1\\}$' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'd-binomial', name: 'Binomial($n, p$)', group: 'Discrete',
        summary: 'Number of successes across $n$ independent Bernoulli($p$) trials.',
        fields: [
          { label: 'PMF', value: '$\\binom{n}{k} p^k (1-p)^{n-k}$' },
          { label: 'Mean / Var', value: '$np$ / $np(1-p)$' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'd-poisson', name: 'Poisson($\\lambda$)', group: 'Discrete',
        summary: 'Rare independent event counts arriving at constant mean rate $\\lambda$.',
        fields: [
          { label: 'PMF', value: '$\\frac{\\lambda^k e^{-\\lambda}}{k!}$' },
          { label: 'Mean / Var', value: '$\\lambda$ / $\\lambda$ (equidispersion)' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'd-geometric', name: 'Geometric($p$)', group: 'Discrete',
        summary: 'Number of trials until the first success; uniquely memoryless discrete law.',
        fields: [
          { label: 'Mean / Var', value: '$1/p$ / $(1-p)/p^2$' },
          { label: 'Support', value: '$\\{1, 2, 3, \\dots\\}$' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'd-normal', name: 'Normal $\\mathcal{N}(\\mu, \\sigma^2)$', group: 'Continuous',
        summary: 'Symmetric bell curve arising from additive sums via the Central Limit Theorem.',
        fields: [
          { label: 'PDF', value: '$\\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-(x-\\mu)^2/(2\\sigma^2)}$' },
          { label: 'Property', value: '68–95–99.7% inside $\\pm 1, 2, 3\\sigma$' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'd-exp', name: 'Exponential($\\lambda$)', group: 'Continuous',
        summary: 'Waiting time between consecutive Poisson arrivals; uniquely memoryless continuous law.',
        fields: [
          { label: 'PDF', value: '$\\lambda e^{-\\lambda x}$ ($x \\ge 0$)' },
          { label: 'Mean / Var', value: '$1/\\lambda$ / $1/\\lambda^2$' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'd-beta', name: 'Beta($\\alpha, \\beta$)', group: 'Continuous',
        summary: 'Flexible continuous prior over probabilities $p \\in [0, 1]$; conjugate to Binomial.',
        fields: [
          { label: 'Mean', value: '$\\alpha / (\\alpha + \\beta)$' },
          { label: 'Special Case', value: '$\\mathrm{Beta}(1,1) = \\mathrm{Uniform}(0,1)$' },
        ],
        relatedChapter: '07',
      },
      {
        id: 'd-student-t', name: 'Student’s $t(\\nu)$', group: 'Continuous',
        summary: 'Heavy-tailed symmetric distribution for small-sample mean inference with unknown $\\sigma$.',
        fields: [
          { label: 'Tail', value: 'Power-law decay; $\\nu = 1$ is Cauchy (undefined mean)' },
          { label: 'Limit', value: 'Approaches $\\mathcal{N}(0,1)$ as degrees of freedom $\\nu \\to \\infty$' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'd-pareto', name: 'Pareto($x_m, \\alpha$)', group: 'Continuous',
        summary: 'Power-law tail model capturing extreme inequality, city sizes, and financial losses.',
        fields: [
          { label: 'Tail', value: '$P(X > x) = (x_m / x)^\\alpha$ ($x \\ge x_m$)' },
          { label: 'Moments', value: 'Finite mean iff $\\alpha > 1$; finite variance iff $\\alpha > 2$' },
        ],
        relatedChapter: '03',
      },
      {
        id: 'd-lognormal', name: 'Log-Normal($\\mu, \\sigma^2$)', group: 'Continuous',
        summary: 'Distribution of positive variables whose logarithm is Normal (multiplicative growth).',
        fields: [
          { label: 'Median / Mean', value: '$e^\\mu$ / $e^{\\mu + \\sigma^2/2}$' },
          { label: 'Examples', value: 'Particle sizes, income bulk, multiplicative stock returns' },
        ],
        relatedChapter: '03',
      },
    ],
  },
  {
    id: 'tests',
    label: 'Tests & Estimators',
    layout: 'accordion',
    groups: ['Parametric', 'Nonparametric', 'Causal'],
    entries: [
      {
        id: 't-welch', name: 'Welch’s Two-Sample $t$-Test', group: 'Parametric',
        summary: 'Compares two group means without assuming equal population variances.',
        fields: [
          { label: 'Use', value: 'Preferred default over Student’s equal-variance $t$-test.' },
          { label: 'Assumption', value: 'Approximate normality of sample means (robust via CLT).' },
          { label: 'Output', value: 'Difference in means, CI, $t$-statistic, $p$-value.' },
        ],
        relatedChapter: '06',
      },
      {
        id: 't-chi2', name: 'Pearson’s $\\chi^2$ Test', group: 'Parametric',
        summary: 'Tests independence or goodness-of-fit across categorical contingency counts.',
        fields: [
          { label: 'Statistic', value: '$\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}$' },
          { label: 'Guard', value: 'Switch to Fisher’s exact test when expected cell counts fall below $5$.' },
          { label: 'Ops Use', value: 'Automated Sample Ratio Mismatch (SRM) check in A/B testing.' },
        ],
        relatedChapter: '10',
      },
      {
        id: 't-ols', name: 'Ordinary Least Squares (OLS)', group: 'Parametric',
        summary: 'Minimizes sum of squared residuals to project outcome onto linear predictors.',
        fields: [
          { label: 'Formula', value: '$\\hat{\\beta} = (X^\\top X)^{-1} X^\\top y$' },
          { label: 'Optimality', value: 'BLUE under Gauss–Markov homoscedastic uncorrelated errors.' },
          { label: 'Weakness', value: 'Sensitive to leverage outliers and multicollinearity.' },
        ],
        relatedChapter: '08',
      },
      {
        id: 't-mle', name: 'Maximum Likelihood Estimator', group: 'Parametric',
        summary: 'Chooses parameters maximizing the observed joint probability density.',
        fields: [
          { label: 'Formula', value: '$\\hat{\\theta} = \\arg\\max_\\theta \\sum_i \\log p(x_i \\mid \\theta)$' },
          { label: 'Asymptotics', value: 'Consistent, normal, reaches Cramér–Rao bound asymptotically.' },
          { label: 'Risk', value: 'Overfits rare or empty cells without regularization.' },
        ],
        relatedChapter: '05',
      },
      {
        id: 't-mann', name: 'Mann–Whitney $U$ Test', group: 'Nonparametric',
        summary: 'Rank-based alternative to two-sample $t$-test immune to monotonic stretches and extreme skew.',
        fields: [
          { label: 'Tests', value: 'Stochastic dominance ($P(X > Y) \\neq 0.5$).' },
          { label: 'Strength', value: 'High relative efficiency without Gaussian assumptions.' },
          { label: 'Caveat', value: 'Only tests medians strictly when distributions share identical shape.' },
        ],
        relatedChapter: '12',
      },
      {
        id: 't-bootstrap', name: 'Nonparametric Bootstrap', group: 'Nonparametric',
        summary: 'Resamples observed rows with replacement to approximate arbitrary sampling distributions.',
        fields: [
          { label: 'Mechanism', value: 'Draws $B \\approx 10^3\\text{–}10^4$ bootstrap replicates of size $n$.' },
          { label: 'Strength', value: 'Handles medians, ratios, correlations, and black-box metrics seamlessly.' },
          { label: 'Limit', value: 'Cannot repair tiny biased samples or extreme infinite-variance tails.' },
        ],
        relatedChapter: '12',
      },
      {
        id: 't-kaplan', name: 'Kaplan–Meier Estimator', group: 'Nonparametric',
        summary: 'Estimates survival curve $S(t)$ directly in the presence of right-censored observations.',
        fields: [
          { label: 'Formula', value: '$\\hat{S}(t) = \\prod_{t_i \\le t} (1 - d_i / n_i)$' },
          { label: 'Assumption', value: 'Non-informative (independent) censoring.' },
          { label: 'Comparison', value: 'Paired with Log-rank test across treatment arms.' },
        ],
        relatedChapter: '12',
      },
      {
        id: 't-did', name: 'Difference-in-Differences (DiD)', group: 'Causal',
        summary: 'Isolates policy/treatment impact by contrasting pre/post shifts across treated and control groups.',
        fields: [
          { label: 'Formula', value: '$(\\bar{Y}_{T,1} - \\bar{Y}_{T,0}) - (\\bar{Y}_{C,1} - \\bar{Y}_{C,0})$' },
          { label: 'Key Assumption', value: 'Parallel trends: absent treatment, both arms would track equally.' },
          { label: 'Diagnostic', value: 'Inspect pre-treatment event-study leads (necessary, not sufficient).' },
        ],
        relatedChapter: '11',
      },
      {
        id: 't-iv', name: 'Instrumental Variables (2SLS)', group: 'Causal',
        summary: 'Recovers causal effects despite unmeasured confounding using an exogenous nudge $Z$.',
        fields: [
          { label: 'Assumptions', value: 'Relevance ($Z \\to X$), independence, exclusion ($Z$ affects $Y$ only via $X$).' },
          { label: 'Estimand', value: 'Local Average Treatment Effect (LATE) for compliers.' },
          { label: 'Pitfall', value: 'Weak instruments ($F < 10$) produce severe bias and invalid CIs.' },
        ],
        relatedChapter: '11',
      },
      {
        id: 't-rdd', name: 'Regression Discontinuity (RDD)', group: 'Causal',
        summary: 'Exploits sharp administrative cutoffs where units barely above/below act as quasi-randomized twins.',
        fields: [
          { label: 'Assumption', value: 'No precise manipulation of the running variable across the cutoff.' },
          { label: 'Estimand', value: 'Local causal jump strictly at the threshold $c$.' },
          { label: 'Limit', value: 'Weak external validity far away from the threshold.' },
        ],
        relatedChapter: '11',
      },
    ],
  },
  {
    id: 'pitfalls',
    label: 'Biases & Causal Threats',
    layout: 'grid',
    groups: ['Inference', 'Causal'],
    entries: [
      {
        id: 'b-base-rate', name: 'Base-Rate Neglect', group: 'Inference',
        summary: 'Confusing $P(E \\mid H)$ with $P(H \\mid E)$ when prior prevalence is very low.',
        fields: [
          { label: 'Fix', value: 'Convert test rates into natural frequencies (out of 1,000 cases).' },
          { label: 'Example', value: '99% accurate screen on a 0.1% condition yields ~9% true positives.' },
        ],
        relatedChapter: '02',
      },
      {
        id: 'b-simpson', name: 'Simpson’s Paradox', group: 'Causal',
        summary: 'Aggregate trend reverses every subgroup trend due to imbalanced confounding strata.',
        fields: [
          { label: 'Fix', value: 'Draw the causal DAG before choosing whether to pool or stratify.' },
          { label: 'Classic Case', value: 'UC Berkeley graduate admissions; kidney stone treatments.' },
        ],
        relatedChapter: '02',
      },
      {
        id: 'b-collider', name: 'Collider Bias', group: 'Causal',
        summary: 'Conditioning on a common effect $X \\to Z \\leftarrow Y$ manufactures fake association.',
        fields: [
          { label: 'Variant', value: 'Berkson’s hospital-selection paradox and post-treatment control errors.' },
          { label: 'Fix', value: 'Never adjust for variables caused jointly by treatment and outcome.' },
        ],
        relatedChapter: '11',
      },
      {
        id: 'b-survivorship', name: 'Survivorship Bias', group: 'Inference',
        summary: 'Analyzing only surviving records while ignoring unobserved dropouts and failures.',
        fields: [
          { label: 'Fix', value: 'Track full initial cohort denominators before estimating rates.' },
          { label: 'Classic Case', value: 'Abraham Wald’s armor placement analysis on returning aircraft.' },
        ],
        relatedChapter: '01',
      },
      {
        id: 'b-peeking', name: 'Optional Stopping (Peeking)', group: 'Inference',
        summary: 'Stopping an experiment the moment $p < 0.05$, exploding false-positive rates.',
        fields: [
          { label: 'Fix', value: 'Pre-commit sample size or switch to always-valid sequential bounds.' },
          { label: 'Impact', value: 'Can inflate $\\alpha = 0.05$ past $25\\%$ under continuous monitoring.' },
        ],
        relatedChapter: '10',
      },
      {
        id: 'b-spurious', name: 'Spurious Regression', group: 'Inference',
        summary: 'Two independent trending/random-walk time series produce illusory high $R^2$ and tiny $p$.',
        fields: [
          { label: 'Fix', value: 'Difference series to stationarity or test formal cointegration.' },
          { label: 'Root Cause', value: 'Autocorrelation breaks the i.i.d. sampling variance assumptions.' },
        ],
        relatedChapter: '09',
      },
    ],
  },
];

export const STATS_CATALOGS: ReferenceCatalog[] = [
  { ...BASE_STATS_CATALOGS[0], entries: [...BASE_STATS_CATALOGS[0].entries, ...STATS_EXTRA_DISTRIBUTIONS] },
  { ...BASE_STATS_CATALOGS[1], entries: [...BASE_STATS_CATALOGS[1].entries, ...STATS_EXTRA_TESTS] },
  { ...BASE_STATS_CATALOGS[2], entries: [...BASE_STATS_CATALOGS[2].entries, ...STATS_EXTRA_PITFALLS] },
];
