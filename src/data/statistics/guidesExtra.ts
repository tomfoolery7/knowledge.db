import type { ChapterGuideMap } from '../depthHelper';

export const STATISTICS_GUIDES_EXTRA: ChapterGuideMap = {
  'stat-13': {
    fromScratch: [
      'When your likelihood and prior come from matching mathematical families (*conjugate pairs*), updating beliefs becomes effortless arithmetic: you literally add observed wins and losses directly onto prior pseudo-counts.',
      'For realistic multi-level models without closed-form math, gradient-driven samplers like HMC glide smoothly along high-probability ridges instead of taking clumsy random steps.'
    ],
    analogy: 'Think of a $\\mathrm{Beta}(\\alpha,\\beta)$ prior as starting a coin test with $\\alpha$ imaginary heads and $\\beta$ imaginary tails already written in pencil—each real flip just tallies on top.',
    workedExample: {
      title: 'Beta–Binomial Update on a New Landing Page',
      setup: 'Start with a weak prior $\\mathrm{Beta}(2, 18)$ (mean $10\\%$, strength $20$ pseudo-visits). Observe $8$ conversions out of $30$ real visitors.',
      steps: [
        'Add successes: $\\alpha\' = 2 + 8 = 10$.',
        'Add failures: $\\beta\' = 18 + (30 - 8) = 40$.',
        'Posterior distribution: $\\mathrm{Beta}(10, 40)$.',
        'Posterior mean: $10 / (10 + 40) = 0.20$ ($20\\%$), neatly blending prior ($10\\%$) and raw data ($26.7\\%$).'
      ],
      result: 'Posterior mean shrinks noisy early conversion ($26.7\\%$) gently toward the plausible historical range ($20\\%$).'
    },
    deepDive: [
      'Mean-field variational inference optimizes the reverse Kullback–Leibler divergence $\\mathrm{KL}(q \\| p)$, which is *mode-seeking*: wherever $p(\\theta \\mid D) \\approx 0$, $q$ avoids placing mass, causing systematic underestimation of posterior variance and tail correlations compared to HMC.',
      'Hierarchical funnels (where a global scale $\\tau$ multiplies group deviations $\\theta_j$) pinch curvature sharply near $\\tau \\to 0$; rewriting $\\theta_j = \\mu + \\tau z_j$ with $z_j \\sim \\mathcal{N}(0,1)$ flattens geometry and removes HMC divergences.'
    ],
    commonPitfall: 'Trusting single-chain MCMC or ignoring $\\hat{R} > 1.01$ and HMC divergences—silent non-convergence yields wildly confident wrong posteriors.',
    frontier: 'Simulation-based inference (neural posterior estimation) replaces intractable likelihoods directly with normalizing flows trained on forward scientific simulators.'
  },
  'stat-14': {
    fromScratch: [
      'A model predicting "30% chance of fraud" has not yet made a decision. Deciding whether to freeze a card depends on how painful a missed fraud is versus annoying a genuine customer.',
      'Good probabilistic systems split *prediction* (output calibrated odds) from *action* (pick the threshold balancing asymmetric costs).'
    ],
    analogy: 'Smoke alarms trigger on tiny wisps of smoke because a false beep costs 30 seconds while missing a real fire can cost everything.',
    workedExample: {
      title: 'Optimal Cutoff Under Asymmetric Costs',
      setup: 'A missed defect costs \\$900 ($C_{\\mathrm{FN}}$) and a false inspection costs \\$100 ($C_{\\mathrm{FP}}$).',
      steps: [
        'Use $t^* = C_{\\mathrm{FP}} / (C_{\\mathrm{FP}} + C_{\\mathrm{FN}})$.',
        'Plug in costs: $t^* = 100 / (100 + 900) = 0.10$.',
        'Trigger inspection whenever defect probability exceeds just $10\\%$, not $50\\%$.'
      ],
      result: 'Flagging at $t^* = 0.10$ minimizes total expected inspection and failure cost.'
    },
    deepDive: [
      'A Brier score decomposes strictly into *calibration* (do events predicted at $70\\%$ happen $70\\%$ of the time?), *resolution/sharpness* (how far predictions separate from base rate), and irreducible *uncertainty*.',
      'ROC AUC can appear impressively high ($0.97$) on imbalanced screening ($0.2\\%$ prevalence) while yielding terrible precision ($<10\\%$) at operational recall—always pair ROC with PR curves and calibration plots.'
    ],
    commonPitfall: 'Comparing competing classifiers solely on accuracy when one class represents $99\\%$ of rows.',
    frontier: 'Decision-focused learning differentiates directly through downstream optimization solvers so predictive models minimize realized task regret rather than surrogate cross-entropy.'
  },
  'stat-15': {
    fromScratch: [
      'When you observe measurements grouped by schools, hospitals, or stores, small groups bounce wildly from luck. A hierarchical model lets small groups *borrow strength* from the overall average while letting huge groups stand on their own data.',
      'That automatic tug toward the middle prevents chasing fake "best" and "worst" rankings driven purely by small sample sizes.'
    ],
    analogy: 'A rookie baseball player going 4-for-4 on opening day is not expected to bat 1.000 all season—your brain instinctively pulls that tiny sample toward the league average until hundreds of at-bats arrive.',
    workedExample: {
      title: 'Empirical Bayes Shrinkage Weight',
      setup: 'League true batting spread $\\tau = 0.03$, single-player noise SD $\\sigma = 0.45$, league mean $\\hat{\\mu} = 0.250$. Compare a player with $n = 25$ vs. $n = 400$ at-bats hitting $0.400$.',
      steps: [
        'For $n=25$: $\\sigma^2/n = 0.2025/25 = 0.0081$, $\\tau^2 = 0.0009$. Weight $w = 0.0009/0.0090 = 0.10$.',
        'Shrunk estimate ($n=25$): $0.10(0.400) + 0.90(0.250) = 0.265$.',
        'For $n=400$: $\\sigma^2/n = 0.000506$. Weight $w = 0.0009/0.001406 \\approx 0.64$.',
        'Shrunk estimate ($n=400$): $0.64(0.400) + 0.36(0.250) = 0.346$.'
      ],
      result: 'Tiny samples shrink $90\\%$ toward the mean; large samples retain most of their own signal.'
    },
    deepDive: [
      'REML maximizes the likelihood of linear contrasts invariant to fixed effects $\\beta$, yielding unbiased variance-component estimates $(\\hat{\\tau}^2, \\hat{\\sigma}^2)$ particularly vital when cluster counts are modest.',
      'Random-slope misspecification—including only random intercepts when treatment effects genuinely vary across clusters—dramatically inflates Type I error on cross-level interactions.'
    ],
    commonPitfall: 'Pooling clustered observations into flat OLS and treating $500$ students from $5$ classrooms as $500$ independent draws.',
    frontier: 'Crossed random-effects scalability combines sparse Cholesky factorizations with variational Bayes to fit millions of user-item-time interactions.'
  },
  'stat-16': {
    fromScratch: [
      'When you measure dozens of correlated numbers per subject, they often echo a few hidden themes. PCA rotates axes to capture the widest cloud spread, while Factor Analysis treats observed variables as noisy echoes of hidden causes.',
      'ICA goes one step further: using non-Gaussian shape, it separates completely mixed signals like untangling two voices recorded onto two microphones.'
    ],
    analogy: 'PCA is finding the widest silhouette shadow of a 3D sculpture; Factor Analysis asks what hidden gears inside caused all the dials on the front panel to move together.',
    workedExample: {
      title: 'Two-Variable Covariance Eigenvalues',
      setup: 'Standardized variables with correlation $r = 0.8$: $\\Sigma = \\begin{pmatrix}1 & 0.8\\\\ 0.8 & 1\\end{pmatrix}$.',
      steps: [
        'Eigenvalues solve $(1-\\lambda)^2 - 0.64 = 0 \\implies \\lambda_1 = 1.8,\\; \\lambda_2 = 0.2$.',
        'Total variance equals trace $1 + 1 = 2.0$.',
        'First principal axis $(1,1)/\\sqrt{2}$ explains $1.8/2.0 = 90\\%$ of total variance.'
      ],
      result: 'One single composite axis retains $90\\%$ of the two variables’ combined variation.'
    },
    deepDive: [
      'Because any Gaussian distribution is rotationally symmetric after whitening, ICA cannot unmix Gaussian sources—non-Gaussianity (measured via excess kurtosis or negentropy) supplies the exact missing rotational constraint.',
      'In high dimensions, sample correlation PCA breaks down when $p$ approaches $n$, requiring sparse PCA or regularized covariance shrinkage (Ledoit–Wolf).'
    ],
    commonPitfall: 'Running PCA on unstandardized features with wildly different units (e.g., income in dollars vs. age in years)—the biggest numerical unit hijacks PC1 automatically.',
    frontier: 'Nonlinear multi-view contrastive representation learning generalizes CCA directly onto deep neural embeddings across text, images, and genomics.'
  },
  'stat-17': {
    fromScratch: [
      'Space behaves bizarrely when you have hundreds or thousands of variables. Even pure random noise looks structured: spurious correlations appear everywhere, and sample covariance matrices invent fake giant eigenvalues.',
      'High-dimensional statistics explains precisely how much signal you need to rise cleanly above that noise floor—and how sparsity lets you recover hidden truths from surprisingly few measurements.'
    ],
    analogy: 'If you drop a giant dartboard inside a 1,000-dimensional room, practically every dart lands in the razor-thin outer rim rather than near the bullseye.',
    workedExample: {
      title: 'Spotting Pure-Noise Eigenvalues (Marchenko–Pastur)',
      setup: 'Observe $n = 400$ independent samples of $p = 100$ pure white-noise variables ($\\sigma^2 = 1$). Aspect ratio $c = p/n = 0.25$.',
      steps: [
        'Lower noise edge: $\\lambda_- = (1 - \\sqrt{0.25})^2 = (0.5)^2 = 0.25$.',
        'Upper noise edge: $\\lambda_+ = (1 + \\sqrt{0.25})^2 = (1.5)^2 = 2.25$.',
        'Even though every true eigenvalue is exactly $1.0$, sample eigenvalues span $[0.25, 2.25]$.'
      ],
      result: 'Any sample eigenvalue below $2.25$ is indistinguishable from pure random noise.'
    },
    deepDive: [
      'The Baik–Ben Arous–Péché (BBP) phase transition proves a true rank-1 spike eigenvalue $\\ell$ escapes the Marchenko–Pastur bulk *only* when $\\ell > \\sqrt{p/n}$; below that threshold, the leading sample eigenvector becomes asymptotically orthogonal to truth.',
      'Compressed sensing pairs incoherent sensing matrices (satisfying RIP) with convex $L_1$ minimization, reducing sample complexity from $O(p)$ down to $O(s \\log(p/s))$.'
    ],
    commonPitfall: 'Interpreting large scree-plot eigenvalues in wide $p \\approx n$ genomics or finance datasets as real factors without checking against the Marchenko–Pastur bulk edge.',
    frontier: 'Proportional-asymptotic risk curves derive exact test-error formulas for ridge, lasso, and wide neural networks across modern overparameterized regimes.'
  },
  'stat-18': {
    fromScratch: [
      'Not every relationship follows a straight line or bell curve. Nonparametric smoothers let the data shape the curve locally while penalizing unnecessary wiggles so you never memorize random noise.',
      'Gaussian Processes extend that idea probabilistically: everywhere you have data, uncertainty collapses tightly; far away from data, uncertainty ribbons expand honestly.'
    ],
    analogy: 'Think of a flexible wooden drafting spline pinned near nails: stiff splines draw smooth trends ignoring bumps, while ultra-thin splines bend frantically to hit every single nail.',
    workedExample: {
      title: 'Smoothing Bandwidth Intuition',
      setup: 'Suppose sample size grows $32\\times$ larger in 1D kernel density estimation.',
      steps: [
        'Optimal KDE bandwidth scales as $h^* \\propto n^{-1/5}$.',
        'Compute $32^{-1/5} = (2^5)^{-1/5} = 1/2$.',
        'Bandwidth halves, revealing finer genuine curves without inflating variance.'
      ],
      result: 'Even a $32\\times$ sample increase only halves optimal local bandwidth—showing why nonparametric methods need much more data than parametric fits.'
    },
    deepDive: [
      'Every smoothing spline solves a variational minimization inside a Reproducing Kernel Hilbert Space (RKHS), revealing exact mathematical equivalence between spline penalties and Gaussian Process posterior means.',
      'Naive GP inversion scales as $O(n^3)$; inducing-point sparse approximations and structured kernel interpolation bring inference down to near-linear time for large datasets.'
    ],
    commonPitfall: 'Extrapolating RBF Gaussian Process or polynomial spline fits far outside the observed range—RBF reverts straight to its prior mean while polynomials explode.',
    frontier: 'Neural Tangent Kernels and Deep Gaussian Processes bridge classical RKHS theory straight into infinite-width deep learning dynamics.'
  },
  'stat-19': {
    fromScratch: [
      'When tracking how long patients stay healthy, machines run, or customers stay subscribed, some subjects are still going strong when the study ends. Dropping them throws away precious evidence and makes lifetimes look artificially short.',
      'Survival models keep those *right-censored* individuals in the denominator for every day they were observed, then gracefully step them out without recording a fake failure.'
    ],
    analogy: 'Imagine timing runners in a marathon that closes at 5 hours: anyone still jogging at 5:00 didn’t drop out—you know for certain they lasted *at least* 5 hours.',
    workedExample: {
      title: 'Kaplan–Meier Step Calculation',
      setup: '10 patients enter at $t=0$. At month 2, 1 fails ($d=1, n=10$). At month 3, 2 leave event-free (censored). At month 5, 1 fails ($d=1, n=7$).',
      steps: [
        'Month 2: $\\hat{S}(2) = 1 \\times (1 - 1/10) = 0.90$.',
        'Month 3: 2 censored removed from risk set ($n$ drops $9 \\to 7$); $\\hat{S}(3)$ stays $0.90$.',
        'Month 5: $\\hat{S}(5) = 0.90 \\times (1 - 1/7) \\approx 0.771$.'
      ],
      result: 'Estimated 5-month survival is $77.1\\%$, accurately crediting the censored patients’ exposure.'
    },
    deepDive: [
      'Immortal time bias occurs when treatment status is assigned retroactively using future events (e.g., classifying patients who survive long enough to receive a transplant as "treated" from day zero). Time-varying covariates or landmark analysis eliminate the artifact cleanly.',
      'Under competing risks, $1 - \\hat{S}_{\\mathrm{KM}}(t)$ falsely assumes censored competing-death patients would still experience the target event at the same rate; the Aalen–Johansen cumulative incidence function partitions total event probability honestly.'
    ],
    commonPitfall: 'Reporting a single Cox hazard ratio when treatment curves visibly cross (violating proportional hazards)—use RMST differences instead.',
    frontier: 'Deep discrete-time survival models and causal dynamic-regime estimators personalize longitudinal intervention timing.'
  },
  'stat-20': {
    fromScratch: [
      'Maps break the cozy textbook assumption that rows are independent. Adjacent neighborhoods, weather stations, and census tracts share underlying geography—so naive statistical tests act wildly overconfident.',
      'Spatial statistics measures *how quickly similarity fades with distance* (the semivariogram), then uses that exact decay curve to interpolate unmeasured points honestly with kriging.'
    ],
    analogy: 'If you know the temperature at two weather stations 2 miles apart, you can guess the point halfway between far better than using a city 500 miles away—kriging automates those exact distance-and-clustering weights.',
    workedExample: {
      title: 'Spatial Autocorrelation Variance Effect',
      setup: 'A $10\\times 10$ grid of 100 air-quality sensors measures strongly clustered smog ($\\rho \\approx 0.7$ within blocks of 10 sensors).',
      steps: [
        'Naive sample assumes $n = 100$ independent draws.',
        'Rough effective sample size per cluster: $m / (1 + (m-1)\\rho) = 10 / (1 + 6.3) \\approx 1.37$.',
        'Total effective sample size across 10 blocks: $\\approx 14$ independent sensors, not $100$.'
      ],
      result: 'Ignoring spatial correlation shrinks standard errors artificially by nearly $2.7\\times$.'
    },
    deepDive: [
      'The Modifiable Areal Unit Problem (MAUP) demonstrates that redrawing zoning boundaries changes observed correlation magnitudes and even signs—requiring sensitivity checks across multiple spatial scales.',
      'Unlike inverse-distance weighting, kriging declusters tightly packed sensors automatically so five duplicate stations on one corner cannot outvote one isolated station covering an entire valley.'
    ],
    commonPitfall: 'Evaluating a spatial ML model with random $k$-fold cross-validation—nearby points sit in both train and test folds, inflating accuracy dramatically.',
    frontier: 'SPDE-INLA approximations connect Gaussian Markov Random Fields directly to finite-element meshes for scalable global climate and epidemiological mapping.'
  },
  'stat-21': {
    fromScratch: [
      'Every time you glance at an ongoing A/B test and stop early when $p < 0.05$, you give random noise another free lottery ticket to look impressive. Keep peeking daily and a totally useless feature can "win" over a quarter of the time.',
      'Sequential methods budget that false-positive chance properly across time—or use modern *e-values* that stay honest no matter when you decide to stop.'
    ],
    analogy: 'Testing a fair coin 200 times and celebrating the exact moment heads runs slightly ahead is completely different from predicting the final tally after 200 flips in advance.',
    workedExample: {
      title: 'Variance Reduction via CUPED',
      setup: 'A pre-experiment metric $X_{\\mathrm{pre}}$ correlates with the outcome $Y$ at $r = 0.70$.',
      steps: [
        'Residual variance factor: $1 - r^2 = 1 - 0.49 = 0.51$.',
        'Variance drops by $49\\%$ while keeping the treatment mean unbiased (thanks to pre-treatment independence).',
        'Required sample size shrinks nearly in half ($0.51\\times$) to achieve the exact same power.'
      ],
      result: 'Using pre-experiment baseline covariates nearly doubles experimentation velocity for free.'
    },
    deepDive: [
      'By Ville’s inequality, any non-negative supermartingale $E_t$ starting at $E_0 = 1$ under $H_0$ crosses $1/\\alpha$ at *any* data-dependent stopping time with probability at most $\\alpha$. Inverting the process yields **always-valid confidence sequences** that tighten over time while maintaining simultaneous coverage.',
      'O’Brien–Fleming spending keeps early stopping hurdles very high ($p < 0.0005$ at $25\\%$ data) so early noise never triggers premature launches while costing only $\\sim 2\\%$ extra sample size at full maturity.'
    ],
    commonPitfall: 'Trusting experiment results without first checking Sample Ratio Mismatch (SRM)—a $50.5\\% / 49.5\\%$ split across $100{,}000$ users strongly signals broken randomization.',
    frontier: 'Safe anytime-valid testing for cluster-randomized and switchback experiments handles marketplace interference without fixed horizons.'
  },
  'stat-22': {
    fromScratch: [
      'Machine learning excels at predicting outcomes, yet naive ML outputs biased causal effects because regularization shrinks confounding patterns unevenly. **Double ML** cleans both outcome and treatment using cross-fitted ML residuals, isolating the true causal slope reliably.',
      'When only one state or region adopts a policy, **Synthetic Control** builds a custom blended "twin" region from untreated peers to visualize what would have happened without the change.'
    ],
    analogy: 'To isolate how fast a runner truly runs *with* new shoes, subtract both their expected pace from the weather and the expected chance they chose those shoes given the weather—then compare the leftovers.',
    workedExample: {
      title: 'Partialling Out Confounding in DML',
      setup: 'Fit ML models on fold $A$ predicting outcome $\\hat{m}(X)$ and treatment $\\hat{e}(X)$. Evaluate residuals on held-out fold $B$: $\\tilde{Y} = Y - \\hat{m}(X)$ and $\\tilde{D} = D - \\hat{e}(X)$.',
      steps: [
        'Suppose both ML predictions have modest error rates $O(n^{-1/4})$.',
        'Cross-fitting stops prediction errors from correlating with fold $B$ noise.',
        'Product of nuisance errors is $O(n^{-1/4}) \\times O(n^{-1/4}) = O(n^{-1/2})$—small enough for valid $\\sqrt{n}$-rate confidence intervals!'
      ],
      result: 'Flexible ML nuisance learners can power rigorous classical causal inference without losing valid standard errors.'
    },
    deepDive: [
      'Doubly robust (AIPW) estimators combine inverse-propensity weighting and outcome regression inside one score: if *either* nuisance model is consistent, bias cancels asymptotically, achieving the semiparametric efficiency bound.',
      'Synthetic control enforces convex non-negative weights summing to 1, preventing wild linear extrapolation outside the donor pool’s hull; inference relies on placebo permutations assigning treatment hypothetically to every donor unit.'
    ],
    commonPitfall: 'Skipping cross-fitting when plugging random forests or gradient boosting into Double ML—in-sample residuals collapse toward zero and bias causal estimates badly.',
    frontier: 'Policy-learning trees and continuous-treatment causal transformers optimize individualized allocation rules under fairness and budget constraints.'
  },
  'stat-23': {
    fromScratch: [
      'Standard bell-curve statistics focuses on average days. Extreme Value Theory zooms exclusively onto the *worst* days—100-year floods, severe power blackouts, or market crashes—because real-world systems break on tails, not averages.',
      'Copulas separately ask: when one extreme disaster hits, do other assets collapse *at the exact same moment*?'
    ],
    analogy: 'Designing a seawall using average tide height guarantees disaster; Extreme Value Theory sizes the wall against the rarest monster storm wave.',
    workedExample: {
      title: 'Value-at-Risk vs. Expected Shortfall Blind Spot',
      setup: 'Two insurance portfolios both have a $99\\%$ VaR of \\$1M. Portfolio A’s worst $1\\%$ tail loses \\$1.1M; Portfolio B’s worst $1\\%$ tail averages \\$12M.',
      steps: [
        'VaR reports the exact same risk score (\\$1M) for both portfolios.',
        'Expected Shortfall ($\\mathrm{ES}_{0.99}$) reports \\$1.1M for A and \\$12M for B.',
        'Expected Shortfall immediately exposes the hidden catastrophic bankruptcy risk in B.'
      ],
      result: 'Always inspect Expected Shortfall alongside VaR whenever heavy tails or asymmetric payoffs exist.'
    },
    deepDive: [
      'The shape parameter $\\xi$ inside GEV/GPD controls tail existence: when $\\xi \\ge 1/2$, variance is infinite; when $\\xi \\ge 1$, even the true mean fails to exist, invalidating naive sample averaging.',
      'For a bivariate Gaussian copula with correlation $\\rho < 1$, upper and lower tail dependence coefficients $\\lambda_U = \\lambda_L = 0$ vanish identically in the extreme limit—whereas a Student-$t$ copula preserves strictly positive simultaneous crash probability.'
    ],
    commonPitfall: 'Estimating a 100-year return level by fitting a Normal curve to 20 years of daily data.',
    frontier: 'Spatial-temporal extreme max-stable processes map compound heatwave-drought-wildfire tail risk under non-stationary climate drift.'
  },
  'stat-24': {
    fromScratch: [
      'Running a classic A/B test wastes half your opportunities showing users a weak option just to gather stats. Bandits gently shift traffic toward winning options *while* still sampling uncertain challengers.',
      'Conformal prediction takes *any* black-box prediction model and wraps it in a guaranteed finite-sample error bar using only held-out calibration residuals.'
    ],
    analogy: 'A diner picking restaurants uses Thompson sampling intuitively: mostly returning to favorites, occasionally trying a promising new spot proportional to how great it *might* turn out to be.',
    workedExample: {
      title: 'Split Conformal 90% Interval',
      setup: 'Collect $n = 99$ held-out calibration absolute residuals $|y_i - \\hat{f}(x_i)|$ sorted smallest to largest.',
      steps: [
        'Target coverage $1 - \\alpha = 0.90$.',
        'Index: $k = \\lceil (n+1)(1-\\alpha) \\rceil = \\lceil 100 \\times 0.90 \\rceil = 90$.',
        'Read the 90th smallest residual $q$ and return $[\\hat{f}(x_{\\mathrm{new}}) - q,\\; \\hat{f}(x_{\\mathrm{new}}) + q]$.'
      ],
      result: 'Guaranteed $\\ge 90\\%$ exact finite-sample coverage for any model assuming only exchangeability.'
    },
    deepDive: [
      'Lai–Robbins proved no consistent bandit policy can beat $\\Omega(\\log T)$ asymptotic regret when suboptimality gaps are fixed; both UCB1 and Thompson Sampling match this optimal rate up to constant factors.',
      'Adaptive conformal inference handles distribution shift online by nudging miscoverage rate $\\alpha_t$ up after misses and down after hits, preserving long-run rolling coverage even without exchangeability.'
    ],
    commonPitfall: 'Evaluating a new policy naively on raw logged bandit outcomes without inverse-propensity weighting—popular arms appear inflated purely from selection bias.',
    frontier: 'Conformal risk control generalizes coverage guarantees from binary intervals to arbitrary bounded losses including false-negative rates in medical segmentation.'
  },
};
