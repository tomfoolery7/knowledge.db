import type { Chapter } from '../types';

export const STATS_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'stat-01',
    number: '02',
    slug: 'probability-axioms-bayes',
    part: 'Data & Probability Foundations',
    domain: 'Probability Theory',
    title: 'Probability Axioms, Conditioning & Bayes',
    subtitle: 'Kolmogorov’s three axioms, conditional independence, law of total probability, and Bayes’ theorem.',
    summary: 'Measure-theoretic axioms, conditioning, base-rate neglect, and likelihood ratios.',
    readTime: '7 min read',
    relatedModel: 'bayes-update',
    sections: [
      {
        id: 'kolmogorov-axioms',
        title: 'Kolmogorov’s Measure-Theoretic Foundation',
        paragraphs: [
          'In 1933, Andrey Kolmogorov grounded probability on three clean axioms over a sample space $(\\Omega, \\mathcal{F}, P)$: non-negativity ($P(A) \\ge 0$), normalization ($P(\\Omega) = 1$), and countable additivity for pairwise disjoint events ($P(\\bigcup A_i) = \\sum P(A_i)$).',
          'Whether interpreted as long-run relative frequencies (frequentist) or coherent betting credences (Bayesian), every calculation obeys these identical rules. Disagreements between statistical schools begin at *inference*, never at the axioms of probability itself.'
        ],
        keyPoints: [
          { term: 'Conditional Probability', detail: 'Restricts the sample space to observed event $B$: $P(A \\mid B) = P(A \\cap B) / P(B)$ (for $P(B) > 0$).' },
          { term: 'Independence', detail: 'Events $A, B$ are independent iff $P(A \\cap B) = P(A)P(B)$—far rarer than mutual exclusivity (disjoint events of positive probability are strongly dependent!).' },
        ],
      },
      {
        id: 'bayes-and-base-rates',
        title: 'Bayes’ Theorem and Base-Rate Neglect',
        paragraphs: [
          'Bayes’ theorem reverses conditioning direction: it updates prior odds $P(H)$ into posterior odds $P(H \\mid E)$ using the likelihood ratio $\\frac{P(E \\mid H)}{P(E \\mid \\neg H)}$. For rare conditions (low prior prevalence), even a 99% accurate diagnostic test yields mostly false positives because the large healthy population dominates the error count.',
          'Writing Bayes in odds form makes mental calibration effortless: $\\text{Posterior Odds} = \\text{Prior Odds} \\times \\text{Bayes Factor}$.'
        ],
        principle: {
          label: 'Bayes’ Theorem',
          statement: '$$P(H \\mid E) = \\frac{P(E \\mid H)\\,P(H)}{\\sum_i P(E \\mid H_i)\\,P(H_i)}$$',
        },
        keyPoints: [
          { term: 'Law of Total Probability', detail: 'Decomposes $P(E)$ across mutually exclusive, exhaustive scenarios $H_i$: $P(E) = \\sum_i P(E \\mid H_i)P(H_i)$.' },
          { term: 'Base-Rate Neglect', detail: 'Ignoring prior prevalence $P(H)$ when interpreting $P(E \\mid H)$, confusing test sensitivity with posterior disease probability.' },
          { term: 'Prosecutor’s Fallacy', detail: 'Equating $P(\\text{evidence} \\mid \\text{innocent})$ with $P(\\text{innocent} \\mid \\text{evidence})$—a catastrophic transposition error.' },
        ],
      },
      {
        id: 'conditional-independence',
        title: 'Conditional Independence and Paradoxes',
        paragraphs: [
          'Two correlated variables can become conditionally independent once their common cause is fixed (e.g., ice cream sales and drowning become independent given temperature). Conversely, conditioning on a common effect (a collider) induces spurious dependence between previously independent causes—explaining Berkson’s paradox in hospital samples.',
          'Simpson’s paradox flips aggregate trends relative to subgroup trends whenever a confounding variable alters weighting across strata.'
        ],
        keyPoints: [
          { term: 'Simpson’s Paradox', detail: 'An association present inside every subgroup reverses when subgroups are pooled due to imbalanced confounding weights.' },
          { term: 'Conditional Independence', detail: '$X \\perp\\!\\!\\!\\perp Y \\mid Z$ means knowing $Z$ renders $X$ uninformative about $Y$; the engine of Markov chains and causal DAGs.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Thomas Bayes', years: 'c. 1701–1761', contribution: 'Formulated inverse probability linking prior belief and observed likelihood.' },
      { name: 'Andrey Kolmogorov', years: '1903–1987', contribution: 'Unified probability theory inside Lebesgue measure axioms (1933).' },
    ],
    coreTerms: ['Conditional Probability', 'Base-Rate Neglect', 'Prosecutor’s Fallacy', 'Law of Total Probability', 'Simpson’s Paradox', 'Conditional Independence'],
    takeaways: [
      'Probability axioms hold universally; disputes arise over interpreting parameters as fixed vs. random.',
      'Posterior probability hinges equally on prior prevalence and test likelihood—never on sensitivity alone.',
      'Disjoint events are maximally *dependent*, not independent; conditioning can both remove and create correlations.',
    ],
  },
  {
    id: 'stat-02',
    number: '03',
    slug: 'random-variables-distributions',
    part: 'Data & Probability Foundations',
    domain: 'Distributions',
    title: 'Random Variables & Core Distributions',
    subtitle: 'Discrete PMFs, continuous PDFs, CDFs, conjugate families, and heavy-tailed power laws.',
    summary: 'Bernoulli, Binomial, Poisson, Normal, Exponential, Gamma, Beta, and Pareto tail behavior.',
    readTime: '8 min read',
    relatedModel: 'distributions',
    sections: [
      {
        id: 'pmf-pdf-cdf',
        title: 'PMFs, PDFs, and Cumulative Distributions',
        paragraphs: [
          'A random variable $X: \\Omega \\to \\mathbb{R}$ translates messy outcomes into measurable numbers. Discrete variables use probability mass functions (PMFs) summing to $1$; continuous variables assign zero probability to any exact point ($P(X=x)=0$) and integrate probability density functions (PDFs) over intervals.',
          'The cumulative distribution function $F(x) = P(X \\le x)$ works identically for discrete, continuous, and mixed variables—and its inverse yields quantile functions and random-number sampling (inverse transform sampling).'
        ],
        comparison: {
          heading: 'Six Workhorse Probability Distributions',
          columns: ['Distribution', 'Mean / Variance', 'Generative Process'],
          rows: [
            ['$\\mathrm{Binomial}(n, p)$', '$np$ / $np(1-p)$', 'Successes across $n$ independent Bernoulli trials'],
            ['$\\mathrm{Poisson}(\\lambda)$', '$\\lambda$ / $\\lambda$', 'Rare independent event counts in fixed window'],
            ['$\\mathcal{N}(\\mu, \\sigma^2)$', '$\\mu$ / $\\sigma^2$', 'Additive sums of many small independent shocks'],
            ['$\\mathrm{Exponential}(\\lambda)$', '$1/\\lambda$ / $1/\\lambda^2$', 'Memoryless waiting time between Poisson arrivals'],
            ['$\\mathrm{Beta}(\\alpha, \\beta)$', '$\\frac{\\alpha}{\\alpha+\\beta}$ / $\\frac{\\alpha\\beta}{(\\alpha+\\beta)^2(\\alpha+\\beta+1)}$', 'Uncertainty over a probability $p \\in [0,1]$'],
            ['$\\mathrm{Pareto}(x_m, \\alpha)$', 'Finite iff $\\alpha>1$ / $\\alpha>2$', 'Multiplicative/preferential heavy-tailed extremes'],
          ],
        },
      },
      {
        id: 'memoryless-and-conjugacy',
        title: 'Memorylessness, Log-Normals, and Exponential Families',
        paragraphs: [
          'Additive independent processes converge to symmetric Gaussian bell curves; multiplicative positive processes (compounding returns, biological growth) produce right-skewed log-normal distributions. The exponential (continuous) and geometric (discrete) laws are uniquely memoryless: $P(T > s + t \\mid T > s) = P(T > t)$.',
          'Exponential families ($p(x|\\eta) = h(x)\\exp(\\eta^\\top T(x) - A(\\eta))$) unify Normal, Poisson, Binomial, Gamma, and Beta under one roof—guaranteeing finite-dimensional sufficient statistics and clean Generalized Linear Models (GLMs).'
        ],
        principle: {
          label: 'Standard Normal Density',
          statement: '$$\\phi(x) = \\frac{1}{\\sqrt{2\\pi\\sigma^2}} \\exp\\!\\left(-\\frac{(x - \\mu)^2}{2\\sigma^2}\\right)$$',
        },
      },
      {
        id: 'thin-vs-heavy-tails',
        title: 'Thin Tails vs. Heavy-Tailed Extremes',
        paragraphs: [
          'Under a Gaussian, events beyond $5\\sigma$ essentially never occur ($< 10^{-6}$). Power-law and Student-$t$ distributions decay polynomially rather than exponentially—so single extreme observations dominate sample sums, means, and variances (infinite variance for Pareto $\\alpha \\le 2$).',
          'Applying Gaussian intuition to heavy-tailed domains (earthquakes, city sizes, financial crashes, epidemic superspreaders) severely underestimates catastrophic tail risk.'
        ],
        keyPoints: [
          { term: 'Probability Density Function', detail: 'Relative likelihood density $f(x)$ integrating to probability over intervals; can exceed $1$ on narrow supports.' },
          { term: 'Memoryless Property', detail: 'Remaining waiting time distribution does not depend on elapsed wait—unique to geometric and exponential laws.' },
          { term: 'Exponential Family', detail: 'Class of distributions possessing fixed-size sufficient statistics and natural conjugate priors.' },
          { term: 'Heavy Tail', detail: 'Distribution decaying slower than any exponential, where rare outliers dominate totals and variances can diverge.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Carl Friedrich Gauss', years: '1777–1855', contribution: 'Derived the normal error curve via maximum-likelihood estimation of the arithmetic mean.' },
      { name: 'Siméon Denis Poisson', years: '1781–1840', contribution: 'Derived the Poisson rare-event limit of the binomial distribution.' },
    ],
    coreTerms: ['Probability Density Function', 'Cumulative Distribution', 'Memoryless Property', 'Exponential Family', 'Heavy Tail', 'Sufficient Statistic'],
    takeaways: [
      'A PDF measures density, not point probability; only integrals over intervals yield probabilities.',
      'Choose distributions from their generative mechanism: additive $\\to$ Normal, rare counts $\\to$ Poisson, multiplicative $\\to$ log-normal/Pareto.',
      'Heavy tails break Gaussian rules: sample means converge agonizingly slowly or fail to exist entirely.',
    ],
  },
  {
    id: 'stat-03',
    number: '04',
    slug: 'expectation-limit-theorems',
    part: 'Data & Probability Foundations',
    domain: 'Limit Theorems',
    title: 'Expectation, Variance & Limit Theorems',
    subtitle: 'Linearity of expectation, Law of Large Numbers, Central Limit Theorem, and concentration bounds.',
    summary: 'Moments, covariance, Markov/Chebyshev/Hoeffding inequalities, LLN, and CLT.',
    readTime: '7 min read',
    relatedModel: 'clt-sampling',
    sections: [
      {
        id: 'expectation-variance-cov',
        title: 'Expectation, Variance, and Jensen’s Inequality',
        paragraphs: [
          'Expectation $\\mathbb{E}[X]$ is always linear—even for strongly correlated variables: $\\mathbb{E}[X + Y] = \\mathbb{E}[X] + \\mathbb{E}[Y]$. Variance $\\mathrm{Var}(X) = \\mathbb{E}[(X-\\mu)^2]$ adds cleanly only under zero covariance: $\\mathrm{Var}(X+Y) = \\mathrm{Var}(X) + \\mathrm{Var}(Y) + 2\\mathrm{Cov}(X,Y)$.',
          'For any convex function $g$, Jensen’s inequality states $g(\\mathbb{E}[X]) \\le \\mathbb{E}[g(X)]$. Volatility therefore always hurts average outcomes of concave utility functions (risk aversion) and boosts average outputs of convex payoffs.'
        ],
        keyPoints: [
          { term: 'Linearity of Expectation', detail: 'Holds universally regardless of dependence between summands—simplifying complex counting and randomized algorithm analyses.' },
          { term: 'Jensen’s Inequality', detail: 'Relates function of the mean to mean of the function ($g(\\mathbb{E}[X]) \\le \\mathbb{E}[g(X)]$ for convex $g$), driving KL-divergence non-negativity and risk aversion.' },
          { term: 'Covariance vs. Independence', detail: 'Independence implies $\\mathrm{Cov}(X,Y) = 0$, yet zero correlation does not guarantee independence ($X$ and $X^2$ for symmetric $X$).' },
        ],
      },
      {
        id: 'lln-and-clt',
        title: 'Law of Large Numbers and Central Limit Theorem',
        paragraphs: [
          'The Law of Large Numbers (LLN) guarantees the sample mean $\\bar{X}_n$ converges to the true population mean $\\mu$ as $n \\to \\infty$ (provided finite mean). The Central Limit Theorem (CLT) specifies *how* the fluctuations behave: regardless of the underlying distribution’s skew or discreteness (provided finite variance $\\sigma^2$), the standardized average converges to a standard Normal curve.',
          'Crucially, precision improves as $1/\\sqrt{n}$: cutting estimation error in half requires *four times* as many independent observations.'
        ],
        principle: {
          label: 'Central Limit Theorem',
          statement: '$$\\frac{\\bar{X}_n - \\mu}{\\sigma / \\sqrt{n}} \\;\\xrightarrow{d}\\; \\mathcal{N}(0, 1) \\quad \\text{as } n \\to \\infty$$',
        },
      },
      {
        id: 'concentration-bounds',
        title: 'Non-Asymptotic Concentration Inequalities',
        paragraphs: [
          'CLT describes the limit $n \\to \\infty$. Modern machine learning and randomized algorithms rely on finite-sample guarantees: Markov’s inequality uses only the mean; Chebyshev’s adds variance (polynomial $1/k^2$ tail); Hoeffding’s and Chernoff bounds exploit bounded/sub-Gaussian moments for exponentially tight $e^{-2nt^2}$ tails.',
          'Notice the hidden requirement in LLN and CLT: *independence* (or weak dependence). Correlated samples carry far less effective sample size $n_{\\text{eff}} \\ll n$ than raw row counts suggest.'
        ],
        comparison: {
          heading: 'Tail Bound Hierarchy',
          columns: ['Inequality', 'Required Information', 'Tail Decay'],
          rows: [
            ['Markov', '$X \\ge 0$ and mean $\\mathbb{E}[X]$', '$O(1/t)$'],
            ['Chebyshev', 'Mean $\\mu$ and variance $\\sigma^2$', '$O(1/k^2)$'],
            ['Hoeffding', 'Independent bounded variables $[a,b]$', 'Exponential $e^{-2nt^2/(b-a)^2}$'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Jacob Bernoulli', years: '1655–1705', contribution: 'Proved the first weak Law of Large Numbers (Ars Conjectandi).' },
      { name: 'Aleksandr Lyapunov', years: '1857–1918', contribution: 'Gave the first fully rigorous modern proof of the Central Limit Theorem.' },
    ],
    coreTerms: ['Linearity of Expectation', 'Jensen’s Inequality', 'Law of Large Numbers', 'Central Limit Theorem', 'Hoeffding Bound', 'Effective Sample Size'],
    takeaways: [
      'Sample error shrinks at rate $1/\\sqrt{n}$: halving margin of error always demands $4\\times$ the data.',
      'CLT explains why bell curves dominate sampling distributions of averages—even when raw data is heavily skewed.',
      'Autocorrelation collapses effective sample size far below raw row count.',
    ],
  },
  {
    id: 'stat-04',
    number: '01',
    slug: 'descriptive-eda',
    part: 'Data & Probability Foundations',
    domain: 'Descriptive Statistics',
    title: 'Descriptive Statistics & Exploratory Data Analysis',
    subtitle: 'Location, robust spread, skewness, visualization principles, and Anscombe’s warning.',
    summary: 'Mean vs. median, IQR/MAD, correlation vs. nonlinear shape, and Simpson/ecological pitfalls.',
    readTime: '6 min read',
    sections: [
      {
        id: 'location-and-spread',
        title: 'Sensitive vs. Robust Summary Metrics',
        paragraphs: [
          'The arithmetic mean minimizes squared error and reacts linearly to every single outlier—making a single billionaire distort average income wildly. The median minimizes absolute error ($L_1$) and resists up to 50% extreme contamination (breakdown point $0.5$).',
          'Standard deviation pairs naturally with the mean, while the interquartile range ($\\mathrm{IQR} = Q_3 - Q_1$) and median absolute deviation (MAD) give outlier-resistant spread for skewed or heavy-tailed measurements.'
        ],
        comparison: {
          heading: 'Classical vs. Robust Summaries',
          columns: ['Property', 'Gaussian / $L_2$ Metric', 'Robust / $L_1$ Metric'],
          rows: [
            ['Center', 'Mean $\\bar{x}$ (breakdown $0\\%$)', 'Median (breakdown $50\\%$)'],
            ['Spread', 'Standard deviation $s$', 'IQR or MAD'],
            ['Association', 'Pearson $r$ (linear only)', 'Spearman $\\rho$ / Kendall $\\tau$ (monotonic)'],
          ],
        },
      },
      {
        id: 'anscombe-and-shape',
        title: 'Always Plot the Data First',
        paragraphs: [
          'Francis Anscombe (1973) constructed four starkly different datasets sharing identical means, variances, Pearson correlation ($r = 0.816$), and regression lines: a clean linear cloud, a curved parabola, an outlier-skewed line, and a vertical stack dictated by one leverage point.',
          'Summary statistics compress rich geometry into a few scalars; exploratory data analysis (EDA)—histograms, boxplots, QQ-plots, and scatter matrices—catches bimodality, clipping, unit errors, and leakage before any formal model runs.'
        ],
        principle: {
          label: 'Pearson Correlation Coefficient',
          statement: '$$r_{xy} = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2}\\sqrt{\\sum (y_i - \\bar{y})^2}} \\in [-1, 1]$$',
        },
      },
      {
        id: 'ecological-and-survivorship',
        title: 'Aggregation Pitfalls and Missing Data',
        paragraphs: [
          'The ecological fallacy mistakes group-level correlations for individual-level relationships. Equally dangerous is survivorship bias: summarizing only surviving funds, aircraft, or patients hides the denominator of unobserved failures.',
          'Missing data divides into three mechanisms (Little & Rubin): MCAR (harmless random drops), MAR (depends only on observed covariates—imputable), and MNAR (depends on the missing value itself—causes irrecoverable bias without domain modeling).'
        ],
        keyPoints: [
          { term: 'Breakdown Point', detail: 'Fraction of corrupted observations required to send an estimator arbitrarily far from truth ($0$ for mean; $0.5$ for median).' },
          { term: 'Ecological Fallacy', detail: 'Invalidly inferring individual-level behavior strictly from aggregate group averages.' },
          { term: 'QQ-Plot', detail: 'Plots sample quantiles against theoretical quantiles; straight diagonal signals distributional match while S-curves expose heavy/light tails.' },
        ],
      },
    ],
    thinkers: [
      { name: 'John Tukey', years: '1915–2000', contribution: 'Championed Exploratory Data Analysis (EDA), boxplots, and robust statistics.' },
      { name: 'Francis Anscombe', years: '1918–2001', contribution: 'Demonstrated via Anscombe’s quartet that identical summary metrics hide radically distinct data structures.' },
    ],
    coreTerms: ['Breakdown Point', 'Interquartile Range', 'Spearman Correlation', 'Anscombe’s Quartet', 'Ecological Fallacy', 'QQ-Plot'],
    takeaways: [
      'Choose median/IQR/Spearman whenever skew or outliers exist; mean/SD/Pearson assume symmetric linear geometry.',
      'Identical regression coefficients can mask curves, clusters, or single extreme leverage points—always visualize raw distributions.',
      'How missing values arise (MCAR, MAR, MNAR) matters more than how fancy the imputation algorithm is.',
    ],
  },
  {
    id: 'stat-05',
    number: '05',
    slug: 'estimation-likelihood-sampling',
    part: 'Frequentist Inference',
    domain: 'Frequentist Estimation',
    title: 'Estimation, Likelihood & Sampling Distributions',
    subtitle: 'Bias–variance trade-off, MLE, Fisher information, Cramér–Rao bound, and confidence intervals.',
    summary: 'Unbiasedness, consistency, maximum likelihood, efficiency, and exact interpretation of CIs.',
    readTime: '8 min read',
    sections: [
      {
        id: 'estimators-bias-variance',
        title: 'Evaluating Estimators: Bias, Variance, and Consistency',
        paragraphs: [
          'An estimator $\\hat{\\theta}(X_1,\\dots,X_n)$ is a rule turning sample data into a parameter guess. Its mean squared error splits cleanly into two competing terms: $\\mathrm{MSE}(\\hat{\\theta}) = \\mathrm{Bias}(\\hat{\\theta})^2 + \\mathrm{Var}(\\hat{\\theta})$.',
          'Unbiasedness ($\\mathbb{E}[\\hat{\\theta}] = \\theta$) guarantees zero systematic drift, yet slightly biased shrinkage estimators (like Ridge or James–Stein) frequently achieve strictly lower total error by slashing variance.'
        ],
        principle: {
          label: 'MSE Decomposition',
          statement: '$$\\mathbb{E}[(\\hat{\\theta} - \\theta)^2] = \\bigl(\\mathbb{E}[\\hat{\\theta}] - \\theta\\bigr)^2 + \\mathrm{Var}(\\hat{\\theta})$$',
        },
        keyPoints: [
          { term: 'Maximum Likelihood (MLE)', detail: 'Selects $\\hat{\\theta} = \\arg\\max_\\theta \\sum \\log p(x_i \\mid \\theta)$; asymptotically consistent, normal, and minimum-variance.' },
          { term: 'Fisher Information', detail: 'Expected curvature of the log-likelihood: $I(\\theta) = -\\mathbb{E}[\\partial^2 \\log p / \\partial \\theta^2]$; measures how tightly data pins down $\\theta$.' },
        ],
      },
      {
        id: 'cramer-rao-mle',
        title: 'Cramér–Rao Lower Bound and Efficiency',
        paragraphs: [
          'The Cramér–Rao inequality sets a fundamental physics-like speed limit on estimation precision: no unbiased estimator can achieve variance smaller than $\\frac{1}{n I(\\theta)}$. Under mild regularity conditions, Maximum Likelihood Estimators (MLEs) asymptotically hit this exact bound—making MLE the workhorse across statistics and machine learning.',
          'MLE can overfit badly in small samples or high dimensions (e.g., predicting probability $0$ after observing zero rare events), motivating regularization and Bayesian priors.'
        ],
        keyPoints: [
          { term: 'Cramér–Rao Bound', detail: 'Variance floor $\\mathrm{Var}(\\hat{\\theta}) \\ge 1 / (n I(\\theta))$ for any regular unbiased estimator.' },
          { term: 'Consistency', detail: 'Guarantee that $\\hat{\\theta}_n \\xrightarrow{p} \\theta$ as sample size $n$ grows without bound.' },
        ],
      },
      {
        id: 'confidence-intervals',
        title: 'What a 95% Confidence Interval Actually Means',
        paragraphs: [
          'In frequentist theory, the true parameter $\\theta$ is fixed and unknown—only the computed interval $[L(X), U(X)]$ is random across repeated samples. A 95% confidence interval means the *procedure* captures $\\theta$ in 95% of hypothetically repeated independent experiments.',
          'Saying "there is a 95% probability $\\theta$ lies inside this specific observed interval" is technically a Bayesian credible interval statement—valid under a prior, not from frequentist coverage alone.'
        ],
        comparison: {
          heading: 'Confidence Interval vs. Credible Interval',
          columns: ['Feature', 'Frequentist 95% CI', 'Bayesian 95% Credible Interval'],
          rows: [
            ['What is random?', 'The interval endpoints across repeated samples', 'The parameter $\\theta$ given observed data'],
            ['Correct phrasing', '95% of intervals built this way capture $\\theta$', 'Given prior & data, $P(\\theta \\in [a,b] \\mid X) = 0.95$'],
            ['Needs explicit prior?', 'No', 'Yes'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'R. A. Fisher', years: '1890–1962', contribution: 'Founded maximum likelihood, Fisher information, sufficiency, and ANOVA.' },
      { name: 'C. R. Rao', years: '1920–2023', contribution: 'Co-proved the Cramér–Rao lower bound and Rao–Blackwell improvement theorem.' },
    ],
    coreTerms: ['Maximum Likelihood', 'Fisher Information', 'Cramér–Rao Bound', 'Consistency', 'Confidence Interval', 'MSE Decomposition'],
    takeaways: [
      'Lower bias does not always win: accepting tiny bias (shrinkage) often yields dramatically lower total squared error.',
      'Fisher information sets an absolute precision floor that MLE reaches asymptotically.',
      'A 95% CI rates the long-run reliability of the interval recipe, not the posterior probability of one fixed parameter.',
    ],
  },
  {
    id: 'stat-06',
    number: '06',
    slug: 'hypothesis-testing-power',
    part: 'Frequentist Inference',
    domain: 'Hypothesis Testing',
    title: 'Hypothesis Testing, Power & Multiple Comparisons',
    subtitle: 'Type I/II errors, $p$-values correctly defined, statistical power, and FDR control.',
    summary: 'NHST mechanics, misinterpretations of $p$, effect sizes, Bonferroni, and Benjamini–Hochberg.',
    readTime: '8 min read',
    sections: [
      {
        id: 'nhst-and-p-values',
        title: 'Null Hypothesis Testing and What $p$ Actually Measures',
        paragraphs: [
          'A $p$-value is strictly $P(\\text{data at least as extreme as observed} \\mid H_0\\text{ is true})$. It is *not* the probability that the null hypothesis is true ($P(H_0 \\mid D)$), nor does it measure the practical importance or size of an effect.',
          'With massive sample sizes ($n = 10^6$), microscopic trivial differences routinely yield $p < 10^{-8}$. Always report effect sizes (standardized differences, risk differences) and confidence intervals alongside any test statistic.'
        ],
        principle: {
          label: 'Exact Definition of a p-Value',
          statement: '$$p = P\\!\\bigl(|T(X)| \\ge |T(x_{\\text{obs}})| \\;\\big|\\; H_0\\bigr)$$',
        },
      },
      {
        id: 'errors-and-power',
        title: 'Type I Error, Type II Error, and Statistical Power',
        paragraphs: [
          'Testing balances two opposing errors: false positive rate $\\alpha = P(\\text{reject } H_0 \\mid H_0)$ and false negative rate $\\beta = P(\\text{fail to reject} \\mid H_1)$. Statistical power is $1 - \\beta$—the probability of catching a genuine effect of a specified magnitude.',
          'Low power creates a double trap: real signals go missed, and the few noisy runs that accidentally pass $p < 0.05$ grossly overestimate true effect sizes (Type M "magnitude" exaggeration / winner’s curse).'
        ],
        comparison: {
          heading: 'Decision Error Matrix',
          columns: ['Decision', '$H_0$ Actually True', '$H_0$ Actually False'],
          rows: [
            ['Reject $H_0$', 'Type I Error (False Positive, rate $\\alpha$)', 'Correct Detection (Power $= 1 - \\beta$)'],
            ['Fail to Reject $H_0$', 'Correct Retention ($1 - \\alpha$)', 'Type II Error (False Negative, rate $\\beta$)'],
          ],
        },
      },
      {
        id: 'multiple-testing-fdr',
        title: 'Multiple Testing and False Discovery Rate',
        paragraphs: [
          'Testing $m = 20$ independent true nulls at $\\alpha = 0.05$ yields a $1 - 0.95^{20} \\approx 64\\%$ chance of at least one false positive—the engine behind p-hacking and genomics fishing expeditions.',
          'Bonferroni correction guards family-wise error strictly by testing each hypothesis at $\\alpha / m$, yet sacrifices severe power when $m$ reaches thousands. Benjamini–Hochberg (1995) instead controls the False Discovery Rate (FDR)—the expected proportion of false positives *among* rejected discoveries—revolutionizing modern bioinformatics and A/B experimentation.'
        ],
        keyPoints: [
          { term: 'Type I & Type II Error', detail: 'False positive ($\\alpha$) vs. false negative ($\\beta$); lowering $\\alpha$ at fixed $n$ always raises $\\beta$.' },
          { term: 'Statistical Power', detail: 'Probability $1 - \\beta$ of detecting a true effect of given size; depends on effect size, variance, $\\alpha$, and $n$.' },
          { term: 'Bonferroni Correction', detail: 'Conservative family-wise error control replacing threshold $\\alpha$ with $\\alpha / m$ across $m$ simultaneous tests.' },
          { term: 'False Discovery Rate (FDR)', detail: 'Expected share of rejected null claims that are actually false—controlled via Benjamini–Hochberg step-up thresholds.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Jerzy Neyman & Egon Pearson', years: '1894–1981', contribution: 'Formalized null/alternative testing, $\\alpha$, $\\beta$, power, and the optimal likelihood-ratio lemma.' },
      { name: 'Yoav Benjamini & Yosef Hochberg', years: '1995', contribution: 'Introduced False Discovery Rate control enabling high-dimensional testing.' },
    ],
    coreTerms: ['p-Value', 'Statistical Power', 'Type I & Type II Error', 'Bonferroni Correction', 'False Discovery Rate', 'Winner’s Curse'],
    takeaways: [
      '$p = P(\\text{data} \\mid H_0)$ never equals $P(H_0 \\mid \\text{data})$.',
      'Statistical significance without effect size and power hides both trivial big-data blips and wildly inflated small-sample claims.',
      'Always adjust for multiple comparisons (Bonferroni or FDR) when scanning dozens or millions of hypotheses.',
    ],
  },
];
