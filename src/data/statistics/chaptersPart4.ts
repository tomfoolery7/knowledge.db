import type { Chapter } from '../types';

export const STATS_CHAPTERS_PART_4: Chapter[] = [
  {
    id: 'stat-19',
    number: '19',
    slug: 'survival-cox-competing-risks',
    part: 'Temporal, Spatial & Survival Analysis',
    domain: 'Survival Analysis',
    title: 'Survival Models, Cox Hazards & Competing Risks',
    subtitle: 'Hazard functions, partial likelihood, proportional-hazards checks, and cumulative incidence.',
    summary: 'Kaplan–Meier curves, log-rank test, Cox regression, left truncation, and competing events.',
    readTime: '8 min read',
    relatedModel: 'kaplan-meier',
    sections: [
      {
        id: 'stat-19-s1',
        title: 'Survival Function, Hazard & Censoring Geometry',
        paragraphs: [
          'Time-to-event data rarely closes cleanly for every subject. **Survival analysis** defines the survival curve $S(t) = P(T > t)$, the cumulative hazard $H(t) = -\\ln S(t)$, and the instantaneous hazard $h(t) = f(t)/S(t)$.',
          '**Right-censoring** marks subjects observed event-free until follow-up ends; **left-truncation** (delayed entry) requires tracking risk sets strictly during intervals each unit was actually observable to avoid *immortal time bias*.'
        ],
        principle: {
          label: 'Cox Proportional Hazards Model',
          statement: '$$h(t \\mid x) = h_0(t)\\,\\exp(x^\\top \\beta)$$',
        },
        keyPoints: [
          { term: 'Log-Rank Test', detail: 'Nonparametric chi-square test contrasting observed vs. expected events across risk sets between treatment arms.' },
          { term: 'Partial Likelihood', detail: 'Cox cancels the unspecified baseline hazard $h_0(t)$ cleanly inside ratios of instantaneous risk sets.' },
        ],
      },
      {
        id: 'stat-19-s2',
        title: 'Proportional Hazards Violations & Competing Risks',
        paragraphs: [
          'Hazard ratios mislead when curves cross or treatment effects fade over time; inspect **Schoenfeld residuals** and report **Restricted Mean Survival Time (RMST)** as an interpretable assumption-free alternative.',
          'When death from another cause permanently precludes the target event, treating competing events as ordinary censoring biases Kaplan–Meier upward—use the **Aalen–Johansen cumulative incidence function** instead.'
        ],
      },
    ],
    thinkers: [
      { name: 'David Cox', years: '1924–2022', contribution: 'Created proportional-hazards regression and partial likelihood (1972).' },
      { name: 'Odd Aalen', years: 'b. 1947', contribution: 'Grounded survival analysis on counting processes and martingale theory.' },
    ],
    coreTerms: ['Hazard Function', 'Cox Regression', 'Schoenfeld Residuals', 'Immortal Time Bias', 'Restricted Mean Survival Time', 'Competing Risks'],
    takeaways: [
      'Always verify independent censoring and watch for delayed-entry immortal time bias.',
      'Cox partial likelihood isolates covariate risk ratios without specifying baseline hazards.',
      'Competing risks demand cumulative incidence rather than naive 1 minus Kaplan–Meier.',
    ],
  },
  {
    id: 'stat-20',
    number: '20',
    slug: 'spatial-stats-kriging-point-processes',
    part: 'Temporal, Spatial & Survival Analysis',
    domain: 'Spatial Statistics',
    title: 'Spatial Statistics, Kriging & Point Processes',
    subtitle: 'Variograms, Gaussian random fields, Moran’s I, and inhomogeneous Poisson point patterns.',
    summary: 'Tobler’s law, semivariogram fitting, universal kriging, spatial lag models, and Ripley’s K.',
    readTime: '7 min read',
    sections: [
      {
        id: 'stat-20-s1',
        title: 'Spatial Autocorrelation & The Semivariogram',
        paragraphs: [
          'Tobler’s First Law notes that nearby observations correlate more strongly than distant ones. Ignoring spatial correlation mimics pseudo-replication and inflates false significance. **Moran’s $I$** detects global clustering on lattices, while **Local Indicators (LISA)** pinpoint hotspots.',
          'For continuous fields (ore grades, air pollution, rainfall), the **semivariogram** $\\gamma(h) = \\tfrac{1}{2}\\mathbb{E}[(Z(s+h)-Z(s))^2]$ measures dissimilarity by lag distance $h$ using *nugget*, *sill*, and *range* parameters.'
        ],
        principle: {
          label: 'Semivariogram Relationship to Covariance',
          statement: '$$\\gamma(h) = C(0) - C(h) \\qquad (\\text{second-order stationarity})$$',
        },
        keyPoints: [
          { term: 'Kriging', detail: 'Best Linear Unbiased Predictor (BLUP) interpolating spatial fields using variogram covariance weights plus exact prediction variance.' },
          { term: 'Modifiable Areal Unit Problem', detail: 'Aggregating spatial points into differently sized or shifted boundaries alters correlations dramatically.' },
        ],
      },
      {
        id: 'stat-20-s2',
        title: 'Point Processes & Spatial Cross-Validation',
        paragraphs: [
          'Events occurring at random locations (wildfires, earthquakes, cases) are analyzed via **inhomogeneous Poisson** and **self-exciting Hawkes processes**, summarized against complete spatial randomness by **Ripley’s $K(r)$**. Evaluating spatial models demands *blocked spatial cross-validation*—random splits leak nearby training points straight into validation sets.'
        ],
      },
    ],
    thinkers: [
      { name: 'Georges Matheron & Danie Krige', years: '1951–1963', contribution: 'Formalized geostatistics and kriging optimal spatial interpolation.' },
      { name: 'Brian Ripley', years: 'b. 1952', contribution: 'Developed spatial point-process statistics and the $K(r)$ interaction summary.' },
    ],
    coreTerms: ['Moran’s I', 'Semivariogram', 'Kriging', 'MAUP', 'Ripley’s K', 'Spatial Cross-Validation'],
    takeaways: [
      'Nearby points share information, requiring variogram or lattice covariance modeling.',
      'Kriging produces optimal interpolations paired with honest local uncertainty maps.',
      'Random train/test splits severely overestimate spatial predictive accuracy.',
    ],
  },
  {
    id: 'stat-21',
    number: '21',
    slug: 'sequential-testing-ab-experimentation',
    part: 'Temporal, Spatial & Survival Analysis',
    domain: 'Sequential Inference',
    title: 'Sequential Testing, Martingales & Experimentation',
    subtitle: 'Group sequential boundaries, e-values, anytime-valid p-values, and variance reduction.',
    summary: 'Optional stopping, Wald SPRT, O’Brien–Fleming, alpha spending, CUPED, and SRM audits.',
    readTime: '8 min read',
    relatedModel: 'sequential-peek',
    sections: [
      {
        id: 'stat-21-s1',
        title: 'Why Continuous Peeking Breaks Fixed-Horizon Tests',
        paragraphs: [
          'A fixed-$n$ $t$-test spends its entire $\\alpha = 0.05$ false-positive budget at one pre-committed endpoint. Checking a live dashboard daily and stopping the first time $p < 0.05$ exploits random-walk crossings of the null boundary, driving realized Type I error past $25\\text{–}40\\%$.',
          'Two principled remedies exist: **group sequential designs** (Pocock, O’Brien–Fleming alpha-spending functions) for planned interim looks, and **always-valid inference** using **supermartingales / e-values** that allow arbitrary continuous monitoring.'
        ],
        principle: {
          label: 'Ville’s Maximal Inequality (Anytime Validity)',
          statement: '$$P_{H_0}\\!\\left(\\exists t \\ge 1 : E_t \\ge \\frac{1}{\\alpha}\\right) \\le \\alpha$$',
        },
        keyPoints: [
          { term: 'O’Brien–Fleming Boundary', detail: 'Requires extremely strict early evidence ($z \\approx 4+$) while conserving almost the full $\\alpha$ budget for the final look.' },
          { term: 'E-Value', detail: 'Non-negative test martingale satisfying $\\mathbb{E}_{H_0}[E_t] \\le 1$; multiplies seamlessly across sequential studies.' },
        ],
      },
      {
        id: 'stat-21-s2',
        title: 'CUPED & Integrity Checks in Modern A/B Platforms',
        paragraphs: [
          '**CUPED** (Controlled-experiment Using Pre-Experiment Data) subtracts correlated pre-treatment baseline metrics ($Y_{\\mathrm{adj}} = Y - \\theta(X_{\\mathrm{pre}} - \\bar{X})$), slashing residual variance by $R^2$ without introducing bias. Automated **Sample Ratio Mismatch (SRM)** $\\chi^2$ checks catch logging bugs and bot skew before any metric is read.'
        ],
      },
    ],
    thinkers: [
      { name: 'Abraham Wald', years: '1945', contribution: 'Introduced the Sequential Probability Ratio Test (SPRT).' },
      { name: 'Peter Grünwald & Aaditya Ramdas', years: '2019–Present', contribution: 'Pioneered e-values, safe anytime-valid testing, and confidence sequences.' },
    ],
    coreTerms: ['Alpha Spending', 'O’Brien–Fleming', 'Confidence Sequence', 'E-Value', 'CUPED', 'Sample Ratio Mismatch'],
    takeaways: [
      'Fixed-horizon $p$-values collapse under unadjusted optional stopping.',
      'Test supermartingales and e-values guarantee Type I error control at every stopping time.',
      'Pre-experiment covariate adjustment (CUPED) boosts power dramatically at zero bias cost.',
    ],
  },
  {
    id: 'stat-22',
    number: '22',
    slug: 'heterogeneous-effects-double-ml',
    part: 'Modern Causal & Decision Theory',
    domain: 'Modern Causal ML',
    title: 'Heterogeneous Effects, Double ML & Synthetic Controls',
    subtitle: 'CATE estimation, Neyman orthogonality, causal forests, and counterfactual panel weights.',
    summary: 'Double/Debiased ML, cross-fitting, meta-learners, uplift modeling, and synthetic control.',
    readTime: '8 min read',
    sections: [
      {
        id: 'stat-22-s1',
        title: 'Double / Debiased Machine Learning',
        paragraphs: [
          'Plugging black-box ML predictors directly into naive treatment regressions leaks regularization bias straight into the causal slope $\\hat{\\theta}$, breaking valid confidence intervals.',
          '**Double ML (DML)** fixes this via *partialling out* (Frisch–Waugh–Lovell): predict both outcome $Y$ and treatment $D$ from confounders $X$ using ML with **cross-fitting**, then regress the residual $Y - \\hat{m}(X)$ onto $D - \\hat{e}(X)$. **Neyman orthogonality** multiplies the two nuisance errors together, recovering $\\sqrt{n}$-normal inference even when ML converges slowly.'
        ],
        principle: {
          label: 'Double ML Partially Linear Residual Score',
          statement: '$$\\hat{\\theta} = \\frac{\\sum_i (D_i - \\hat{e}^{(-k)}(X_i))(Y_i - \\hat{m}^{(-k)}(X_i))}{\\sum_i (D_i - \\hat{e}^{(-k)}(X_i))^2}$$',
        },
        keyPoints: [
          { term: 'Cross-Fitting', detail: 'Sample-splitting nuisance predictions out-of-fold prevents overfitting bias from correlating errors.' },
          { term: 'DR-Learner', detail: 'Doubly robust estimator remaining consistent if *either* the propensity score or the outcome model is correctly specified.' },
        ],
      },
      {
        id: 'stat-22-s2',
        title: 'CATE & Synthetic Controls',
        paragraphs: [
          '**Conditional Average Treatment Effects (CATE)** $\\tau(x) = \\mathbb{E}[Y(1)-Y(0) \\mid X=x]$ uncover who benefits most (personalized medicine, targeted incentives) via causal forests or R-learners. For single treated units (a state policy or city launch), **Synthetic Control** builds a convex-weighted composite of untreated peers matching pre-treatment trajectories closely.'
        ],
      },
    ],
    thinkers: [
      { name: 'Victor Chernozhukov et al.', years: '2018', contribution: 'Unified Double/Debiased ML combining Neyman orthogonality with cross-fitting.' },
      { name: 'Alberto Abadie', years: 'b. 1968', contribution: 'Created Synthetic Control methods for comparative case studies.' },
    ],
    coreTerms: ['Double ML', 'Neyman Orthogonality', 'Doubly Robust', 'CATE', 'Causal Forest', 'Synthetic Control'],
    takeaways: [
      'Cross-fitted residualization shields causal estimates from first-stage ML regularization bias.',
      'Doubly robust estimators tolerate misspecification in either propensity or outcome models.',
      'Synthetic controls construct transparent data-driven counterfactuals for single treated regions.',
    ],
  },
  {
    id: 'stat-23',
    number: '23',
    slug: 'extreme-value-theory-copulas',
    part: 'Modern Causal & Decision Theory',
    domain: 'Tail & Risk Stats',
    title: 'Extreme Value Theory, Copulas & Tail Risk',
    subtitle: 'Block maxima, Peaks-Over-Threshold, Generalized Pareto tails, and nonlinear tail dependence.',
    summary: 'Fisher–Tippett–Gnedenko, GEV/GPD, Expected Shortfall, and Sklar’s copula theorem.',
    readTime: '7 min read',
    sections: [
      {
        id: 'stat-23-s1',
        title: 'Modeling Rare Extremes Rigorously',
        paragraphs: [
          'The Central Limit Theorem governs averages; **Extreme Value Theory (EVT)** governs *maxima* (100-year floods, market crashes, peak grid load). The **Fisher–Tippett–Gnedenko theorem** proves normalized block maxima converge exclusively to three shapes unified inside the **Generalized Extreme Value (GEV)** family: light-tailed Gumbel ($\\xi=0$), heavy-tailed Fréchet ($\\xi>0$), and bounded Weibull ($\\xi<0$).',
          'For scarce data, **Peaks-Over-Threshold (POT)** fits exceedances above a high threshold $u$ with a **Generalized Pareto Distribution (GPD)**.'
        ],
        principle: {
          label: 'Value-at-Risk vs. Expected Shortfall',
          statement: '$$\\mathrm{ES}_\\alpha = \\frac{1}{1-\\alpha}\\int_\\alpha^1 \\mathrm{VaR}_u\\,du = \\mathbb{E}[L \\mid L > \\mathrm{VaR}_\\alpha]$$',
        },
        keyPoints: [
          { term: 'Expected Shortfall (CVaR)', detail: 'Coherent risk measure averaging losses beyond the VaR cutoff, unlike VaR which misses tail severity.' },
          { term: 'Return Level', detail: 'Extreme magnitude expected to be exceeded once every $T$ periods on average.' },
        ],
      },
      {
        id: 'stat-23-s2',
        title: 'Copulas & Joint Tail Crashes',
        paragraphs: [
          '**Sklar’s Theorem** separates marginal distributions from joint dependence using a **copula** $C(u_1, \\dots, u_d)$ on uniform quantiles. Gaussian copulas have *zero* asymptotic tail dependence—catastrophically underpricing simultaneous mortgage defaults in 2008—whereas Student-$t$ and Clayton copulas capture clustered extreme crashes.'
        ],
      },
    ],
    thinkers: [
      { name: 'R. A. Fisher, Leonard Tippett & Boris Gnedenko', years: '1928–1943', contribution: 'Proved the universal three-type limit theorem for sample maxima.' },
      { name: 'Abe Sklar', years: '1959', contribution: 'Proved every multivariate joint distribution decomposes into marginals plus a copula.' },
    ],
    coreTerms: ['Extreme Value Theory', 'GEV Distribution', 'Generalized Pareto', 'Expected Shortfall', 'Sklar’s Theorem', 'Tail Dependence'],
    takeaways: [
      'Gaussian models systematically underestimate rare extremes; use GEV/GPD for tail extrapolation.',
      'Expected Shortfall measures how bad tail disasters get, not merely where they begin.',
      'Gaussian copulas assume joint extremes vanish asymptotically—dangerous for systemic risk.',
    ],
  },
  {
    id: 'stat-24',
    number: '24',
    slug: 'bandits-conformal-online-learning',
    part: 'Modern Causal & Decision Theory',
    domain: 'Adaptive & Conformal Stats',
    title: 'Multi-Armed Bandits & Conformal Prediction',
    subtitle: 'Optimal explore–exploit regret bounds and distribution-free finite-sample coverage.',
    summary: 'UCB, Thompson sampling, inverse-propensity evaluation, and split conformal intervals.',
    readTime: '8 min read',
    relatedModel: 'ev-value-bandit',
    sections: [
      {
        id: 'stat-24-s1',
        title: 'Multi-Armed Bandits & Adaptive Allocation',
        paragraphs: [
          'Classical A/B tests assign traffic evenly until completion, wasting clicks on losing arms. **Multi-armed bandits** balance *exploration* (learning uncertain arms) and *exploitation* (serving current winners) to minimize cumulative regret $R_T = \\sum_{t=1}^T (\\mu^* - \\mu_{a_t})$.',
          '**Upper Confidence Bound (UCB)** acts optimistically in the face of uncertainty ($\\hat{\\mu}_a + c\\sqrt{\\ln t / n_a}$), while **Thompson Sampling** draws each arm with probability equal to its Bayesian posterior chance of being optimal—both achieving optimal $O(\\log T)$ asymptotic regret.'
        ],
        principle: {
          label: 'Split Conformal Prediction Interval ($1-\\alpha$)',
          statement: '$$\\hat{C}(X_{\\mathrm{new}}) = \\left[\\hat{f}(X_{\\mathrm{new}}) - q_{1-\\alpha},\\; \\hat{f}(X_{\\mathrm{new}}) + q_{1-\\alpha}\\right], \\qquad P(Y_{\\mathrm{new}} \\in \\hat{C}) \\ge 1 - \\alpha$$',
        },
        keyPoints: [
          { term: 'Thompson Sampling', detail: 'Matches Bayes-optimal randomized exploration simply by sampling from each arm’s posterior.' },
          { term: 'IPW / Off-Policy Eval', detail: 'Reweights logged bandit data by $1/p(a_t \\mid x_t)$ to evaluate new candidate policies honestly.' },
        ],
      },
      {
        id: 'stat-24-s2',
        title: 'Conformal Prediction: Guaranteed Finite-Sample Sets',
        paragraphs: [
          '**Conformal prediction** wraps *any* point predictor—linear regression, random forest, or deep neural net—into a prediction interval guaranteed to cover $Y_{\\mathrm{new}}$ with probability $\\ge 1 - \\alpha$ in finite samples, assuming only data **exchangeability**. Calibrating the $(1-\\alpha)$-quantile of held-out residuals produces honest adaptive uncertainty without distributional assumptions.'
        ],
      },
    ],
    thinkers: [
      { name: 'William Thompson & Herbert Robbins', years: '1933 / 1952', contribution: 'Pioneered randomized Bayesian allocation and formal bandit regret theory.' },
      { name: 'Vladimir Vovk', years: 'b. 1960', contribution: 'Developed conformal prediction for distribution-free finite-sample validity.' },
    ],
    coreTerms: ['Multi-Armed Bandit', 'Thompson Sampling', 'UCB Algorithm', 'Regret', 'Conformal Prediction', 'Exchangeability'],
    takeaways: [
      'UCB and Thompson sampling achieve logarithmic regret by shifting traffic smoothly toward better arms.',
      'Adaptive logs distort naive means; evaluate offline policies via inverse-propensity weighting.',
      'Conformal calibration turns any black-box predictor into a finite-sample valid prediction set.',
    ],
  },
];
