import type { ChapterGuideMap } from '../depthHelper';

export const STATISTICS_GUIDES: ChapterGuideMap = {
  'stat-04': {
    fromScratch: [
      'Before running any fancy statistical test, *look at the data*. Descriptive statistics compress a messy mountain of numbers into a few honest summaries: where the middle sits (mean vs. median), how wide the spread is (standard deviation vs. IQR), and whether outliers or weird clusters hide inside.',
      'Skipping visualization is dangerous: completely different datasets—like a straight line, a smooth curve, and a tight blob plus one wild outlier—can share the exact same average, variance, and correlation.'
    ],
    analogy: 'Imagine describing a room’s wealth: if a billionaire walks into a coffee shop of 9 baristas, the *mean* jumps above \\$100 million while the *median* stays at barista wages. Knowing both tells you immediately the distribution is heavily skewed.',
    workedExample: {
      title: 'Mean vs. Median Under Skew & Outlier Detection',
      setup: 'Annual salaries (in thousands) at a tiny startup: $[45, 48, 50, 52, 55, 500]$.',
      steps: [
        'Compute the **mean**: $(45+48+50+52+55+500)/6 = 750/6 = 125$ (\\$125k)—higher than 5 out of 6 employees.',
        'Compute the **median** (average of middle two): $(50+52)/2 = 51$ (\\$51k)—matches a typical worker.',
        'Compute IQR ($Q_3 - Q_1$): lower half $[45, 48, 50] \\implies Q_1 = 48$; upper half $[52, 55, 500] \\implies Q_3 = 55$; so $\\mathrm{IQR} = 7$.',
        'Tukey’s outlier fence: $Q_3 + 1.5 \\cdot \\mathrm{IQR} = 55 + 10.5 = 65.5$. The \\$500k salary is far beyond the fence and flagged cleanly.'
      ],
      result: 'Report median \\$51k (IQR \\$7k) rather than mean \\$125k to faithfully summarize typical pay.'
    },
    deepDive: [
      'A statistic’s *breakdown point* measures what fraction of corrupted values can push it to infinity: the sample mean and standard deviation have breakdown point $0$ (one single point ruins them), whereas the median has the theoretical maximum of $50\\%$, and the median absolute deviation (MAD) provides a robust scale estimate scaled by $1.4826$ to match Gaussian $\\sigma$.',
      'Anscombe’s Quartet (1973) and the Datasaurus Dozen prove why summary moments alone lose topology, bimodality, and heteroskedasticity. Always pair quantiles/boxplots with density curves, histograms (checking bin-width sensitivity), and scatterplots before modeling.'
    ],
    commonPitfall: 'Dropping flagged outliers blindly. An outlier might be a data-entry typo—or it might be the most scientifically important discovery in the dataset (like the ozone hole measurements initially filtered out as instrument errors).',
    frontier: 'High-dimensional EDA relies on nonlinear manifold embeddings (UMAP, t-SNE) alongside topological checks, requiring strict care not to over-interpret artificial cluster spacing.'
  },
  'stat-01': {
    fromScratch: [
      'Probability measures how likely an event is on a scale from $0$ (impossible) to $1$ (guaranteed). *Conditional probability* $P(A \\mid B)$ zooms in on the restricted world where event $B$ already happened—often shrinking or exploding odds dramatically.',
      '*Bayes’ theorem* flips conditional probability backward: you usually know how often a symptom appears in sick patients, yet what you actually want to know is how likely a patient is sick *given* that symptom.'
    ],
    analogy: 'Think of a deck of cards: the chance of pulling a King is $4/52$. Tell me the card is a face card ($B$), and we throw away 40 cards—now the chance of a King jumps to $4/12 = 1/3$.',
    workedExample: {
      title: 'The Medical Screening Base-Rate Surprise',
      setup: 'A rare disease affects $1\\%$ of people. A test catches $99\\%$ of sick people (sensitivity) and wrongly flags $5\\%$ of healthy people (false positive rate). You test positive—what is the real chance you have it?',
      steps: [
        'Imagine $10{,}000$ people for instant clarity (no algebra slips).',
        'Out of $10{,}000$, $100$ are truly sick ($1\\%$) and $9{,}900$ are healthy ($99\\%$).',
        'Among $100$ sick people, $99$ test positive. Among $9{,}900$ healthy people, $5\\% = 495$ *also* test positive.',
        'Total positive tests: $99 + 495 = 594$. Chance you are truly sick: $\\frac{99}{594} = \\frac{1}{6} \\approx 16.7\\%$.'
      ],
      result: 'Even with a "99% sensitive" test, **5 out of 6 positive results are false alarms** because healthy people vastly outnumber sick ones.'
    },
    deepDive: [
      'Kolmogorov’s 1933 axioms treat probability as a normalized measure $P$ on a $\\sigma$-algebra $\\mathcal{F}$: $P(E) \\ge 0$, $P(\\Omega) = 1$, and countable additivity for pairwise disjoint events. That clean foundation prevents Bertrand’s paradoxes while resolving conditioning on zero-probability continuous events via Radon–Nikodym conditional expectation.',
      'Bayes’ theorem in odds form is remarkably clean: $\\text{Posterior Odds} = \\text{Prior Odds} \\times \\text{Likelihood Ratio}$. Notice that *two independent* confirmations multiply their likelihood ratios together—turning a $1/6$ initial positive screen into $>80\\%$ after a genuinely independent confirmatory assay.'
    ],
    commonPitfall: 'Confusing *mutually exclusive* (cannot happen together: $P(A \\cap B) = 0$) with *independent* (knowing one doesn’t change the odds of the other: $P(A \\cap B) = P(A)P(B)$). Two possible events that are mutually exclusive are actually *maximally dependent*.',
    frontier: 'Imprecise probability and quantum probability frameworks generalize Kolmogorov’s scalar measure when observations fail to commute or priors cannot be specified crisply.'
  },
  'stat-02': {
    fromScratch: [
      'A random variable assigns a numerical outcome to an uncertain process—like counting heads in 10 coin flips, measuring someone’s height, or timing how long a lightbulb lasts.',
      'Different physical stories automatically create different signature probability shapes (*distributions*): count-of-successes gives Binomial, rare-events-per-hour gives Poisson, additive independent wobbles give Normal (bell curve), and waiting-times-to-next-event give Exponential.'
    ],
    analogy: 'Distributions are standardized recipes for randomness: once you recognize *how* a number was generated (counting hits, waiting for a bus, averaging measurements), you can pick the exact right template off the shelf.',
    workedExample: {
      title: 'Choosing Between Binomial and Poisson',
      setup: 'A website averages $3$ checkout errors per hour. What is the probability of seeing *zero* errors during the next hour?',
      steps: [
        'Each error arrives randomly, independently, and rarely relative to thousands of visits per hour—classic **Poisson** process with rate $\\lambda = 3$.',
        'Write the Poisson formula: $P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}$.',
        'Plug in $\\lambda = 3, k = 0$ (remember $3^0 = 1$ and $0! = 1$): $P(X = 0) = e^{-3}$.',
        'Evaluate: $e^{-3} \\approx 0.0498$ (about $5\\%$).'
      ],
      result: 'Roughly a $5\\%$ chance of a completely error-free hour—and variance equals the mean ($\\mathrm{Var}(X) = \\lambda = 3$), which lets you diagnose real-world "overdispersion" immediately.'
    },
    deepDive: [
      'Most canonical distributions belong to the *exponential family* $p(x\\mid\\theta) = h(x)\\exp(\\eta(\\theta)\\cdot T(x) - A(\\theta))$, sharing sufficient statistics $T(x)$, convex log-partition cumulant generators $A(\\theta)$, and exact conjugate priors. Continuous variables have $P(X = x) = 0$ for every exact point; probabilities live strictly inside integrals over densities $f(x)$ (which *can* exceed $1$).',
      'Watch tail behavior closely. While Gaussian tails decay super-exponentially ($e^{-x^2/2}$), heavy-tailed distributions like Student’s $t$, Cauchy (no finite mean), and Pareto/power laws ($x^{-\\alpha}$) allow extreme "black swan" events that dwarf standard $\\sigma$ rules.'
    ],
    commonPitfall: 'Assuming a probability density value $f(x)$ cannot exceed $1$. On a Uniform$(0, 0.5)$ distribution, $f(x) = 2$ everywhere inside $(0, 0.5)$—it is the *area* ($2 \\times 0.5 = 1$) that must stay $\\le 1$.',
    frontier: 'Copulas decouple individual marginal distributions from complex tail-dependence structures—critical in systemic banking risk and compound climate extreme modeling.'
  },
  'stat-03': {
    fromScratch: [
      '*Expectation* ($\\mathbb{E}[X]$) is the long-run average of a random process if you repeated it forever; *variance* ($\\mathrm{Var}(X)$) measures how violently outcomes bounce around that average.',
      'Two giant theorems make statistics work at all: the *Law of Large Numbers* says your sample average settles onto the true average as sample size grows; the *Central Limit Theorem* (CLT) says that even if single measurements look jagged or lopsided, the **average of many independent measurements** forms a clean bell curve.'
    ],
    analogy: 'Roll one die: flat distribution ($1$ through $6$ equally likely). Average 30 dice together and repeat a thousand times: the averages pile up into a textbook Gaussian bell curve centered at $3.5$.',
    workedExample: {
      title: 'Why Quadrupling Sample Size Only Halves Error',
      setup: 'A fair coin is flipped $n$ times; each flip has mean $p = 0.5$ and standard deviation $\\sigma = \\sqrt{0.5(0.5)} = 0.5$. Compare the spread of sample proportion $\\bar{X}$ at $n=100$ vs. $n=400$.',
      steps: [
        'Expectation of sample mean stays unbiased: $\\mathbb{E}[\\bar{X}] = 0.5$.',
        'Variance shrinks by $1/n$: $\\mathrm{Var}(\\bar{X}) = \\sigma^2 / n$.',
        'Standard error takes the square root: $\\mathrm{SE} = \\sigma / \\sqrt{n}$. At $n = 100$: $0.5 / 10 = 0.05$ ($\\pm 5\\%$).',
        'At $n = 400$: $0.5 / 20 = 0.025$ ($\\pm 2.5\\%$).'
      ],
      result: 'Error shrinks like **$1/\\sqrt{n}$**, not $1/n$—cutting margin of error in half always costs **$4\\times$ as much data**.'
    },
    deepDive: [
      'Linearity of expectation ($\\mathbb{E}[X + Y] = \\mathbb{E}[X] + \\mathbb{E}[Y]$) holds *without* independence—making it a secret weapon in algorithms and combinatorics. Variance, however, includes covariance: $\\mathrm{Var}(X + Y) = \\mathrm{Var}(X) + \\mathrm{Var}(Y) + 2\\mathrm{Cov}(X, Y)$.',
      'For the classic Lindeberg–Lévy CLT, finite mean and finite variance suffice; the Berry–Esseen theorem gives the exact convergence rate $O(\\rho / (\\sigma^3 \\sqrt{n}))$, quantifying how strong skewness slows bell-curve approximation. When variance is infinite (e.g., $\\alpha$-stable Pareto laws), the CLT gives way to heavy-tailed stable attractors.'
    ],
    commonPitfall: 'Invoking the "Law of Averages" (gambler’s fallacy): thinking 10 tails in a row makes heads "due." The LLN works by *diluting* old streaks with more flips—never by paying back past deficits.',
    frontier: 'Non-asymptotic concentration inequalities (Hoeffding, Bernstein, Talagrand) deliver finite-sample tail guarantees essential for machine learning generalization bounds.'
  },
  'stat-05': {
    fromScratch: [
      'In real life you never see the true population number (like the true average height of every adult on Earth)—you only see a *sample*. Estimation uses that sample to make a smart guess (*point estimate*) plus an honest range of uncertainty (*confidence interval*).',
      '*Maximum Likelihood Estimation (MLE)* flips the problem naturally: "Out of all possible candidate values of the mystery parameter, which one makes the data we actually collected look *most probable*?"'
    ],
    analogy: 'You pull 7 red marbles and 3 blue marbles from a giant opaque bag. MLE simply picks the bag mix ($70\\%$ red) that maximizes your odds of pulling exactly that handful.',
    workedExample: {
      title: 'Deriving the Coin-Bias MLE Step by Step',
      setup: 'You flip a mystery coin $n = 10$ times and observe $k = 7$ heads. Find the MLE $\\hat{p}$ maximizing likelihood $L(p) = p^7(1-p)^3$.',
      steps: [
        'Take the natural log to turn products into sums (same peak): $\\ell(p) = 7\\ln p + 3\\ln(1-p)$.',
        'Differentiate with respect to $p$ and set equal to zero: $\\ell\'(p) = \\frac{7}{p} - \\frac{3}{1-p} = 0$.',
        'Cross-multiply: $7(1-p) = 3p \\implies 7 = 10p \\implies \\hat{p} = 0.7$.',
        'Confirm maximum: $\\ell\'\'(p) = -7/p^2 - 3/(1-p)^2 < 0$ everywhere on $(0,1)$.'
      ],
      result: 'MLE returns $\\hat{p} = k/n = 0.7$, matching intuition—while curvature ($-\\ell\'\'$, Fisher information) measures how sharp and certain that peak is.'
    },
    deepDive: [
      'The *bias–variance decomposition* splits expected squared error cleanly: $\\mathrm{MSE} = \\mathrm{Bias}^2 + \\mathrm{Var}$. While the Cramér–Rao bound limits the lowest possible variance of any *unbiased* estimator via inverse Fisher information $1/\\mathcal{I}(\\theta)$, mildly biased estimators (James–Stein shrinkage, ridge regression) routinely beat unbiased ones in $\\ge 3$ dimensions.',
      'Be exact about frequentist confidence intervals: a $95\\%$ CI means that across repeated random sampling, $95\\%$ of constructed intervals capture the fixed true parameter $\\theta$—*not* that a single fixed interval has a $95\\%$ probability of containing a random $\\theta$ (that statement requires a Bayesian credible interval).'
    ],
    commonPitfall: 'Forgetting *degrees of freedom* in sample variance: dividing by $n$ underestimates true variance because the sample mean hugs the sample too tightly; Bessel’s correction divides by $n - 1$.',
    frontier: 'Semiparametric efficiency theory and Double/Debiased Machine Learning (DML) derive optimal $\\sqrt{n}$-consistent confidence intervals even when nuisance models are estimated with flexible ML.'
  },
  'stat-06': {
    fromScratch: [
      'A hypothesis test acts like a cautious courtroom trial. The *null hypothesis* ($H_0$) assumes "nothing special is happening / innocent until proven guilty." You collect evidence and compute a *$p$-value*: assuming $H_0$ were true, how surprising would data at least this extreme be?',
      'A tiny $p$-value (say $0.01$) says: "If there were genuinely no effect, seeing data this dramatic would happen only $1\\%$ of the time—so either a fluke occurred, or $H_0$ is wrong."'
    ],
    analogy: 'Testing a coin for cheating: if it lands heads 10 times in a row, the chance of a fair coin doing that is $1/1024 \\approx 0.001$ ($p$-value). That doesn’t prove *how* biased the coin is—just that "fair coin" is a lousy explanation.',
    workedExample: {
      title: 'Why Testing 20 Dead Fish Finds a "Significant" Result',
      setup: 'A scientist runs $m = 20$ completely independent tests on pure random noise (every single $H_0$ is actually TRUE), declaring victory whenever $p < 0.05$.',
      steps: [
        'Chance a single test correctly stays quiet ($p \\ge 0.05$): $1 - 0.05 = 0.95$.',
        'Chance *all 20* independent tests stay quiet: $0.95^{20} \\approx 0.358$ ($35.8\\%$).',
        'Chance of getting **at least one false positive**: $1 - 0.358 = 0.642$ ($64.2\\%$).',
        'Apply Bonferroni correction: require $p < 0.05/20 = 0.0025$ per test to hold family-wise false positives $\\le 5\\%$.'
      ],
      result: 'Without multiple-comparison correction, testing 20 noise variables guarantees a false alarm **$64\\%$ of the time**.'
    },
    deepDive: [
      'Two types of error trade off against each other at fixed $n$: Type I ($\\alpha$, false alarm when $H_0$ is true) and Type II ($\\beta$, missing a real effect when $H_1$ is true); *statistical power* is $1 - \\beta$. By the Neyman–Pearson Lemma, the likelihood-ratio test achieves maximum possible power for any fixed $\\alpha$. Underpowered studies suffer the *winner’s curse*: when they do cross $p < 0.05$, they systematically overestimate true effect size (Type M error).',
      'For huge-scale screening (genomics, A/B testing thousands of features), Bonferroni is overly conservative; the Benjamini–Hochberg procedure controls the *False Discovery Rate* (FDR)—the expected fraction of rejected nulls that are actually false—preserving power cleanly.'
    ],
    commonPitfall: 'Reading $p = 0.03$ as "there is a $97\\%$ chance my hypothesis is true" or "$p = 0.20$ proves zero effect." $p$ conditions on $H_0$ being true ($P(\\text{data} \\mid H_0)$), *never* the reverse—and never measures practical effect size.',
    frontier: 'Pre-registration, equivalence testing (TOST), and sequential anytime-valid tests (e-values / supermartingales) guard against $p$-hacking and early peeking in modern science.'
  },
  'stat-07': {
    fromScratch: [
      'Frequentist statistics treats unknown parameters as fixed mystery constants and evaluates procedures across hypothetical repeat samples. *Bayesian inference* puts probability directly on your uncertainty: start with a *prior* distribution, multiply by the data’s *likelihood*, and obtain a full *posterior* distribution over every plausible answer.',
      'When formulas get too messy to solve by hand (almost always in real multi-variable models), Markov Chain Monte Carlo (MCMC) lets a computer explore the posterior hill by taking clever random walks that spend more time in high-probability regions.'
    ],
    analogy: 'Mapping an invisible mountain range in thick fog: MCMC sends out a smart hiker who wanders uphill often and downhill occasionally—after thousands of footsteps, the hiker’s trail density draws an exact topographic map of the mountain.',
    workedExample: {
      title: 'Beta–Binomial Coin Updating With Your Own Hands',
      setup: 'Start with a flat uniform prior $\\mathrm{Beta}(1, 1)$ over coin fairness $p$. Observe $7$ heads and $3$ tails.',
      steps: [
        'For a conjugate Beta prior $\\mathrm{Beta}(\\alpha, \\beta)$ and binomial data ($k$ heads, $n-k$ tails), the exact posterior is simply $\\mathrm{Beta}(\\alpha + k, \\beta + n - k)$.',
        'Plug in $\\alpha=1, \\beta=1, k=7, n-k=3$: posterior is $\\mathrm{Beta}(8, 4)$.',
        'Posterior mean: $\\frac{8}{8+4} = \\frac{2}{3} \\approx 0.667$ (pulled slightly toward $0.5$ from raw $0.7$—natural regularization).',
        'Notice the elegance: flip 100 more coins later, and $\\mathrm{Beta}(8, 4)$ simply becomes your *new prior*—Bayesian updating is exact online learning.'
      ],
      result: 'Posterior mean $0.667$ with full uncertainty distribution; with a tiny sample, prior protects against extreme $0/1$ guesses.'
    },
    deepDive: [
      'The intractable denominator in Bayes’ rule—the marginal likelihood $Z = \\int p(x\\mid\\theta)p(\\theta)\\,d\\theta$—cancels out in Metropolis–Hastings acceptance ratios, enabling MCMC sampling knowing only the unnormalized density. Modern *Hamiltonian Monte Carlo* (HMC / NUTS, used in Stan and PyMC) uses gradient-guided momentum trajectories to glide across high-dimensional curved posteriors without sluggish random-walk diffusion.',
      'As sample size $n \\to \\infty$, the Bernstein–von Mises theorem proves that smooth, well-specified Bayesian posteriors concentrate onto the exact same Gaussian centered at the MLE as frequentist asymptotics—reconciling both schools in the large-data limit while revealing why priors matter critically when data is scarce or hierarchical.'
    ],
    commonPitfall: 'Assuming an "uninformative" flat prior is neutral on every scale. A uniform prior on $\\theta$ becomes heavily *skewed* if transformed to $\\ln\\theta$ or $\\theta^2$; weakly informative priors centered on realistic domains beat naive flat priors.',
    frontier: 'Variational Inference (VI) and simulation-based inference (amortized neural posterior estimation) scale Bayesian uncertainty quantification to deep learning and complex cosmological simulators where likelihoods cannot even be evaluated.'
  },
  'stat-08': {
    fromScratch: [
      'Linear regression fits the single best straight line (or flat plane) connecting input variables to an outcome—minimizing the sum of squared vertical errors between predictions and real points.',
      'Generalized Linear Models (GLMs) unlock the exact same idea for non-continuous outcomes (like yes/no logistic regression or Poisson counts), while *regularization* (Ridge and Lasso) shrinks overly big weights so models generalize cleanly to new data instead of memorizing noise.'
    ],
    analogy: 'Stretching springs vertically from each data point to a rigid wooden rod: Ordinary Least Squares finds the exact resting height and tilt where total spring energy (sum of squared lengths) is smallest.',
    workedExample: {
      title: 'Computing a Simple Least-Squares Slope by Hand',
      setup: 'Fit $y = \\hat{\\beta}_0 + \\hat{\\beta}_1 x$ to three points: $(1, 2), (2, 3), (3, 5)$.',
      steps: [
        'Find means: $\\bar{x} = 2$, $\\bar{y} = 10/3 \\approx 3.333$.',
        'Slope formula $\\hat{\\beta}_1 = \\frac{\\sum (x_i-\\bar{x})(y_i-\\bar{y})}{\\sum (x_i-\\bar{x})^2}$: numerator $(-1)(-4/3)+(0)(-1/3)+(1)(5/3) = 3$; denominator $(-1)^2+0^2+1^2 = 2$. So $\\hat{\\beta}_1 = 1.5$.',
        'Intercept: $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x} = 3.333 - 1.5(2) = 0.333$.',
        'Check prediction at $x=2$: $0.333 + 3 = 3.333$ (always passes right through $(\\bar{x}, \\bar{y})$).'
      ],
      result: 'Best-fit line: $\\hat{y} = \\frac{1}{3} + 1.5x$ with residual sum of squares $1/6$.'
    },
    deepDive: [
      'In matrix form, $\\hat{\\beta} = (X^\\top X)^{-1} X^\\top y$ projects $y$ orthogonally onto the column space of $X$. By the Gauss–Markov theorem, OLS is BLUE (Best Linear Unbiased Estimator) under homoskedastic uncorrelated errors—even *without* assuming normality. Normality is required only for exact finite-sample $t$- and $F$-tests.',
      'When predictors outnumber observations ($p > n$) or correlate tightly (multicollinearity), $(X^\\top X)$ becomes singular/unstable. Ridge adds $\\lambda\\|\\beta\\|_2^2$ (smooth shrinkage, exact closed form $(X^\\top X + \\lambda I)^{-1}X^\\top y$), while Lasso adds $\\lambda\\|\\beta\\|_1$ (diamond constraint corners induce exact zeros—automatic variable selection).'
    ],
    commonPitfall: 'Interpreting a regression coefficient as a *causal effect* ("increasing $x$ by 1 makes $y$ rise by $\\beta_1$"). Without an identification strategy (randomization, IV, DiD), OLS estimates purely *conditional association*.',
    frontier: 'Double-descent and benign overfitting phenomena show that overparameterized linear/kernel models can interpolate noisy training points yet still generalize well via implicit minimum-norm regularization.'
  },
  'stat-09': {
    fromScratch: [
      'Real datasets rarely have just one or two columns—they have hundreds of features or measurements ticking over time. *Principal Component Analysis (PCA)* compresses wide tables by discovering the fewest tilted axes that preserve the most spread (variance) in the data.',
      '*Time series* models add one twist regular tables ignore: **today depends on yesterday**. Shuffling rows randomly destroys trends, seasonality, and autocorrelation.'
    ],
    analogy: 'Holding a flat pancake-shaped cloud of stars in 3D space: if you take a photograph from the *side*, it flattens into a confusing line; if you rotate to shoot face-on (the top two principal components), you capture almost 100% of its shape in 2D.',
    workedExample: {
      title: 'Why Non-Stationary Random Walks Fool Correlation',
      setup: 'Two unrelated stock-like random walks drift for 200 days ($X_t = X_{t-1} + \\varepsilon_t$, $Y_t = Y_{t-1} + \\eta_t$).',
      steps: [
        'Each step $\\varepsilon_t, \\eta_t$ is completely independent coin-flip noise—zero real link between $X$ and $Y$.',
        'Yet running ordinary OLS regression of $Y_t$ on $X_t$ frequently produces $R^2 > 0.7$ and "$p < 0.0001$" (*spurious regression*, Granger & Newbold, 1974).',
        'Fix: take **first differences** ($\\Delta X_t = X_t - X_{t-1}$ and $\\Delta Y_t = Y_t - Y_{t-1}$) to make both series *stationary*.',
        'Re-run regression on the changes: correlation collapses straight back to $\\approx 0$, revealing the truth.'
      ],
      result: 'Always test stationarity (unit roots) and analyze *changes* or cointegration—never correlate raw drifting trends blindly.'
    },
    deepDive: [
      'PCA finds eigenvectors of the centered sample covariance matrix $\\Sigma = \\frac{1}{n-1}X^\\top X$ (computed numerically via SVD of $X$ for stability). Because PCA is scale-sensitive, features with larger raw units (e.g., income in dollars vs. age in years) dominate completely unless standardized first.',
      'In time series, Box–Jenkins ARIMA$(p,d,q)$ models combine autoregressive memory ($AR(p)$), differencing ($I(d)$), and moving-average shock terms ($MA(q)$), diagnosed via ACF/PACF plots. State-space models and the Kalman filter generalize this smoothly to noisy hidden states updated recursively in real time.'
    ],
    commonPitfall: 'Splitting time-series data randomly into train/test sets (data leakage from the future). Always validate time-series models with *expanding or rolling forward windows* respecting chronological order.',
    frontier: 'Attention-based forecasting architectures and neural state-space models (Mamba/S4) now handle irregular multivariate time series alongside classical hierarchical reconciliation.'
  },
  'stat-10': {
    fromScratch: [
      'Observing who takes a vitamin and who stays healthy cannot separate the vitamin from hidden differences—people who buy vitamins may also exercise more, sleep better, and afford better clinics (*confounding*). **Experimental design** isolates causation through three foundational pillars: **randomization** (assigning treatments by chance), **control** (holding a comparable baseline group), and **replication** (observing enough independent units to distinguish signal from noise).',
      'Randomization is uniquely powerful because, in expectation, it balances not only the variables you measure (age, income, baseline health) but also every unmeasured confounder you never knew to record.'
    ],
    analogy: 'Shuffling a deck thoroughly before dealing two hands ensures neither player systematically receives the face cards—even if you never inspect the hidden values of every card before dealing.',
    workedExample: {
      title: 'Computing Main Effects and Interaction in a $2 \\times 2$ Factorial Design',
      setup: 'A baker tests oven temperature (Low vs. High) and baking time (Short vs. Long) on loaf rise height (cm), measuring cell means: Low/Short $= 4$, High/Short $= 6$, Low/Long $= 5$, High/Long $= 11$.',
      steps: [
        'One-factor-at-a-time testing varies only one dial from the Low/Short baseline—missing the High/Long combination altogether.',
        'Compute the **simple effect of High heat**: at Short time it adds $6 - 4 = \\mathbf{+2\\text{ cm}}$; at Long time it adds $11 - 5 = \\mathbf{+6\\text{ cm}}$.',
        'Compute the **interaction effect**: the difference of those simple effects is $(6 - 2)/2 = \\mathbf{+2\\text{ cm}}$ (in standard half-difference effect coding, or $+4\\text{ cm}$ difference-in-differences). Heat and time are *super-additive* rather than independent.',
        'Add **blocking** by baking one full replicate of all four treatments inside each oven batch: subtracting batch-to-batch drift lowers residual variance $\\mathrm{MS}_{\\text{within}}$, raising statistical power without adding extra loaves.'
      ],
      result: 'A $2 \\times 2$ factorial design estimates both main effects and interactions simultaneously using the same experimental budget—whereas one-factor-at-a-time designs are structurally blind to synergy.'
    },
    deepDive: [
      'Ronald Fisher formalized experimental analysis via **ANOVA variance partitioning**, testing whether between-group signal exceeds within-group noise using $F = \\mathrm{MS}_{\\text{between}} / \\mathrm{MS}_{\\text{within}}$. Within the Neyman–Rubin potential outcomes framework, random assignment enforces $(Y(1), Y(0)) \\perp\\!\\!\\!\\perp D$, making the simple difference in sample means strictly unbiased for the Average Treatment Effect (ATE).',
      'Two practical violations routinely threaten validity. First, **SUTVA violations** (interference or spillover) occur when one unit’s treatment alters another’s outcome—for instance, vaccinating one student lowers infection risk for nearby controls. Second, **post-treatment attrition and non-compliance** break randomization balance if analyzed only on completers; researchers therefore report **Intention-to-Treat (ITT)** estimates alongside instrumental-variable Local Average Treatment Effect (LATE) bounds.'
    ],
    commonPitfall: 'Analyzing individuals as independent when randomization happened at the *group* level (classrooms, clinics, or websites). Ignoring intra-cluster correlation ($\\rho$) systematically understates standard errors and inflates false-positive rates—always match the unit of analysis (or cluster standard errors) to the unit of randomization.',
    frontier: 'Adaptive platform trials, sequential alpha-spending boundaries, and contextual multi-armed bandits reallocate enrollment dynamically toward promising arms while preserving rigorous Type I error control.'
  },
  'stat-11': {
    fromScratch: [
      '"Correlation does not imply causation"—everyone knows the slogan, yet causal inference actually gives you the *toolkit* to tell when a link really is causal. You draw a map of cause-and-effect arrows (*Directed Acyclic Graph*, DAG) showing what influences what.',
      'A DAG instantly flags three distinct triangles: *confounders* (a common cause you MUST control for), *mediators* (a middle step on the causal path—do not block it if you want the total effect), and *colliders* (a common *effect*—controlling for it *creates* fake correlation out of thin air).'
    ],
    analogy: 'Suppose both *talent* and *luck* cause someone to become a famous movie star (a collider). Looking *only* inside Hollywood (conditioning on the collider), wildly lucky stars look less talented on average—creating a fake negative correlation even if talent and luck are completely unrelated in real life.',
    workedExample: {
      title: 'Why Adding Every Possible Control Variable Backfires',
      setup: 'You want the causal effect of a drug ($X$) on recovery ($Y$). A database offers two extra variables: Severity ($Z$, causes doctors to give drug AND hurts recovery) and Hospital Discharge ($C$, caused by both the drug working AND rapid recovery).',
      steps: [
        'Inspect $Z$ (confounder: $X \\leftarrow Z \\to Y$). It creates a "backdoor" path biasing the link. **Must control for $Z$** to block it.',
        'Inspect $C$ (collider: $X \\to C \\leftarrow Y$). The path is *naturally blocked* right now.',
        'If you blindly throw $C$ into your regression, you *open* the collider path—introducing severe **selection bias**.',
        'Verify with Pearl’s backdoor criterion: minimal sufficient adjustment set is strictly $\\{Z\\}$.'
      ],
      result: 'Control for confounders ($Z$), *never* for colliders ($C$) or mediators when estimating total effect.'
    },
    deepDive: [
      'Judea Pearl’s *do-calculus* separates passive observation $P(Y \\mid X=x)$ from surgical intervention $P(Y \\mid \\mathrm{do}(x))$—which deletes all arrows pointing into $X$. Whenever the backdoor criterion holds, $\\mathrm{do}(x)$ identifies cleanly via the adjustment formula $\\sum_z P(Y\\mid x, z)P(z)$; when confounders are unobserved, the *frontdoor criterion*, instrumental variables (IV), regression discontinuity (RDD), or difference-in-differences (DiD) rescue identification under specific structural assumptions.',
      'Crucially, causal identification is a *qualitative assumption problem*, never purely a statistical test: two completely opposite causal arrows can yield identical joint probability distributions, meaning data alone cannot replace domain knowledge or randomized interventions.'
    ],
    commonPitfall: 'Tossing every column in your spreadsheet into a regression hoping "more controls = safer." Adding post-treatment variables, mediators, or colliders actively corrupts unbiased estimates.',
    frontier: 'Causal discovery algorithms combine conditional-independence tests with non-Gaussian noise asymmetries, while transportability theory determines when causal effects learned in one population transfer safely to another.'
  },
  'stat-12': {
    fromScratch: [
      'Classical textbook formulas often assume your data follows a nice neat bell curve—and break badly on skewed wait times, tiny samples, or censored medical records ("patient was still alive when the study ended").',
      '*Nonparametric* tools drop the bell-curve requirement completely (e.g., comparing ranks instead of raw values). The *bootstrap* simply resamples your own dataset with replacement thousands of times on a computer to estimate uncertainty for *any* tricky statistic—even medians or ratios.'
    ],
    analogy: 'You only have one scoop of soup from a huge pot, so you can’t scoop the pot 1,000 times. Bootstrapping treats your scoop as a mini-pot and repeatedly draws samples from it to see how much the taste varies.',
    workedExample: {
      title: 'Computing a Nonparametric Mann–Whitney Rank Comparison',
      setup: 'Compare recovery days: Group A $[2, 3, 5]$ vs. Group B $[4, 8, 90]$ (notice the huge outlier $90$).',
      steps: [
        'Merge all 6 values and replace raw numbers with ranks $1$ to $6$: $2(1,A), 3(2,A), 4(3,B), 5(4,A), 8(5,B), 90(6,B)$.',
        'Sum Group A’s ranks: $R_A = 1 + 2 + 4 = 7$; Group B’s ranks: $R_B = 3 + 5 + 6 = 14$.',
        'Notice replacing $90$ with $9{,}000$ leaves *every single rank completely unchanged*—total outlier immunity.',
        'Compute $U_A = R_A - \\frac{n_A(n_A+1)}{2} = 7 - 6 = 1$ (counting pairs where A beats B: only $5 > 4$).'
      ],
      result: 'Rank-based tests evaluate stochastic dominance cleanly without letting a single skewed outlier wreck the analysis.'
    },
    deepDive: [
      'Efron’s bootstrap estimates sampling distributions empirically via the plug-in principle $\\hat{F}_n$, avoiding asymptotic formulas for complex functionals (ratios, Gini indices, tree predictions)—though it struggles with extreme boundary parameters like $\\max(X_i)$ and heavy tails without subsampling or $m$-out-of-$n$ fixes. Permutation tests give *exact* finite-sample $p$-values under exchangeability.',
      'In survival analysis, *right-censoring* makes naive means severely biased downward. The Kaplan–Meier product-limit estimator $\\hat{S}(t) = \\prod_{t_i \\le t}(1 - d_i/n_i)$ updates survival probability only at observed failure times using the exact at-risk count $n_i$, while the Cox Proportional Hazards model factors hazard into an unspecified baseline $h_0(t)$ times $\\exp(X^\\top\\beta)$.'
    ],
    commonPitfall: 'Dropping censored patients from a survival study ("we only analyzed patients whose final date we know"). That silently deletes your longest-surviving patients and dramatically underestimates survival time.',
    frontier: 'Conformal prediction delivers distribution-free, finite-sample valid prediction *intervals* wrapping literally any black-box ML model—requiring only exchangeability of calibration and test data.'
  }
};
