import type { Chapter } from '../types';

export const CSYS_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'csys-07',
    number: '07',
    slug: 'cybernetics-requisite-variety',
    part: 'Cybernetics & Control',
    domain: 'Cybernetics',
    title: 'Feedback Loops, Homeostasis & Requisite Variety',
    subtitle: 'Circular causality, Wiener’s cybernetics, Ashby’s Law, and second-order observation.',
    summary: 'Homeostasis, negative feedback, Law of Requisite Variety, and Conant–Ashby Good Regulator theorem.',
    readTime: '7 min read',
    sections: [
      {
        id: 'cybernetics-circular',
        title: 'Steering Through Circular Causality',
        paragraphs: [
          'Norbert Wiener coined *cybernetics* (1948, from Greek *kybernētēs*, "steersman") to unify control and communication across machines, organisms, and organizations. Rather than one-way cause $\\to$ effect arrows, cybernetic systems read back the discrepancy (error) between goal and output to steer the next action.',
          'Homeostasis maintains internal stability (core body temperature, blood glucose, server latency) despite wild external disturbances purely via continuous sensing and opposing negative feedback.'
        ],
        keyPoints: [
          { term: 'Homeostasis', detail: 'Active dynamic equilibrium preserving essential internal variables inside viable bounds against shifting environments.' },
          { term: 'Negative Feedback', detail: 'Counteracting error correction ($u = -k(y - r)$) driving output back toward a reference target.' },
        ],
      },
      {
        id: 'ashby-requisite-variety',
        title: 'Ashby’s Law of Requisite Variety',
        paragraphs: [
          'W. Ross Ashby proved a sharp information-theoretic governance limit: *only variety can absorb variety*. If an environment can hit a system with $V_D$ distinct disturbances, any regulator hoping to keep outcomes inside $V_O$ target states must possess at least variety $V_R \\ge V_D / V_O$—in bits, $H(R) \\ge H(D) - H(O)$.',
          'Rigid centralized bureaucracies fail against turbulent complexity because their command vocabulary has far fewer states than the world they attempt to micromanage.'
        ],
        principle: {
          label: 'Ashby’s Law of Requisite Variety',
          statement: '$$H(O) \\ge H(D) - H(R) \\quad \\text{(regulator variety caps disturbance suppression)}$$',
        },
      },
      {
        id: 'good-regulator',
        title: 'The Good Regulator Theorem',
        paragraphs: [
          'Roger Conant and W. Ross Ashby (1970) proved that "every good regulator of a system must be a model of that system." To steer stably without waiting blindly for damage, controllers must internalize an anticipatory representation of external dynamics—connecting classical cybernetics directly to model-predictive control, predictive brains, and reinforcement learning.'
        ],
        comparison: {
          heading: 'Strategies for Meeting Variety Limits',
          columns: ['Strategy', 'Mechanism', 'Example'],
          rows: [
            ['Attenuate disturbance', 'Filter or standardize incoming variety', 'Input validation, triage queues, firewalls'],
            ['Amplify regulator', 'Delegate autonomy to local responders', 'Decentralized teams, immune diversity'],
            ['Anticipate via model', 'Predict disturbances before impact', 'Kalman filter, model-predictive control'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Norbert Wiener', years: '1894–1964', contribution: 'Coined cybernetics uniting feedback control, filtering, and biological regulation.' },
      { name: 'W. Ross Ashby', years: '1903–1972', contribution: 'Proved the Law of Requisite Variety and co-authored the Good Regulator theorem.' },
    ],
    coreTerms: ['Homeostasis', 'Negative Feedback', 'Requisite Variety', 'Good Regulator Theorem', 'Circular Causality', 'Variety Attenuation'],
    takeaways: [
      'Stability in noisy environments requires active counteracting feedback, never static rigidity.',
      'A controller cannot suppress more unpredictability than its own internal repertoire of responses can match.',
      'Effective steering requires encoding an internal predictive model of the controlled world.',
    ],
  },
  {
    id: 'csys-08',
    number: '08',
    slug: 'control-theory-pid-stability',
    part: 'Cybernetics & Control',
    domain: 'Control Theory',
    title: 'Control Theory, PID & Stability Margins',
    subtitle: 'Transfer functions, proportional-integral-derivative control, overshoot, and Bode limits.',
    summary: 'Open vs. closed-loop control, PID tuning, poles/stability, observability, and controllability.',
    readTime: '8 min read',
    relatedModel: 'pid-control',
    sections: [
      {
        id: 'pid-control',
        title: 'PID Feedback: Past, Present, and Future Error',
        paragraphs: [
          'Over 90% of industrial feedback loops run a simple three-term PID controller computing actuation from tracking error $e(t) = r(t) - y(t)$. Proportional ($P$) reacts to *present* error; Integral ($I$) eliminates lingering steady-state drift using *past* accumulated error; Derivative ($D$) damps overshoot by anticipating *future* slope.',
          'Over-aggressive gain ($K_p$) triggers ringing oscillation; too much $K_i$ causes integral windup when actuators saturate; excessive $K_d$ amplifies high-frequency sensor noise.'
        ],
        principle: {
          label: 'PID Control Law',
          statement: '$$u(t) = K_p e(t) + K_i \\int_0^t e(\\tau)\\,d\\tau + K_d \\frac{de(t)}{dt}$$',
        },
        keyPoints: [
          { term: 'PID Controller', detail: 'Combines present error ($P$), accumulated offset ($I$), and rate-of-change damping ($D$).' },
          { term: 'Integral Windup', detail: 'Runaway buildup of the integral term when physical actuators hit saturation limits.' },
        ],
      },
      {
        id: 'stability-and-poles',
        title: 'Closed-Loop Stability and Fundamental Trade-Offs',
        paragraphs: [
          'In the Laplace frequency domain, system stability requires every closed-loop transfer-function pole to lie strictly inside the left half-plane ($\\mathrm{Re}(s) < 0$). Right-half-plane poles yield exponential runaway; imaginary-axis poles oscillate perpetually.',
          'Bode’s sensitivity integral proves a conservation law ("waterbed effect"): squashing disturbance sensitivity at low frequencies forces sensitivity amplification elsewhere in the spectrum—making perfect universal cancellation mathematically impossible.'
        ],
        keyPoints: [
          { term: 'Waterbed Effect', detail: 'Bode sensitivity constraint: pushing error down in one frequency band pushes it up in another.' },
          { term: 'Phase Margin', detail: 'Buffer of extra phase lag before a closed-loop system crosses $-180^\\circ$ and flips negative feedback into unstable positive oscillation.' },
        ],
      },
      {
        id: 'controllability-observability',
        title: 'Controllability, Observability, and Optimal Control',
        paragraphs: [
          'Rudolf Kálmán split modern state-space control into two dual questions: *controllability* (can inputs steer the state anywhere?) and *observability* (can sensor outputs reconstruct every hidden internal state?).',
          'Linear–Quadratic Regulation (LQR) finds the exact optimal feedback gain minimizing energy plus tracking error; paired with a Kalman filter (LQG), it forms the classical pinnacle of stochastic linear control.'
        ],
        comparison: {
          heading: 'Open-Loop vs. Closed-Loop Control',
          columns: ['Architecture', 'Strength', 'Core Vulnerability'],
          rows: [
            ['Open-Loop (Feedforward)', 'Instant response; zero oscillation risk', 'Blind to unknown disturbances & model drift'],
            ['Closed-Loop (Feedback)', 'Rejects unmodeled noise automatically', 'Delays & phase lag can cause instability'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Hendrik Wade Bode', years: '1905–1982', contribution: 'Created gain/phase stability plots and proved fundamental feedback trade-off integrals.' },
      { name: 'Nicolas Minorsky', years: '1885–1970', contribution: 'Derived the formal PID equation steering autonomous ship helms (1922).' },
    ],
    coreTerms: ['PID Controller', 'Integral Windup', 'Waterbed Effect', 'Phase Margin', 'Controllability', 'Observability'],
    takeaways: [
      'PID spans time effortlessly: $P$ acts on now, $I$ corrects past drift, and $D$ damps future overshoot.',
      'Delays turn stabilizing negative feedback into amplifying positive feedback once phase lag hits $180^\\circ$.',
      'Bode’s waterbed law guarantees every feedback controller trades low-frequency precision against higher-frequency sensitivity.',
    ],
  },
  {
    id: 'csys-09',
    number: '09',
    slug: 'adaptation-kolmogorov-evolution',
    part: 'Cybernetics & Control',
    domain: 'Adaptive Systems',
    title: 'Algorithmic Complexity, Adaptation & Evolution',
    subtitle: 'Kolmogorov complexity, Solomonoff induction, fitness landscapes, and evolutionary dynamics.',
    summary: 'Algorithmic randomness, MDL, replicator equation, NK landscapes, and explore–exploit trade-offs.',
    readTime: '8 min read',
    sections: [
      {
        id: 'kolmogorov-mdl',
        title: 'Algorithmic Information and Occam’s Razor',
        paragraphs: [
          'Shannon measures entropy of a *distribution*; Kolmogorov complexity $K(x)$ measures the intrinsic information of a *single string* $x$ as the length of the shortest computer program generating it. A million zeros has tiny $K(x)$; a truly random string is incompressible ($K(x) \\approx |x|$).',
          'Due to the halting problem, $K(x)$ is uncomputable—yet its practical approximation, Minimum Description Length (MDL), formalizes Occam’s razor: pick the model minimizing $\\text{length(model)} + \\text{length(data encoded with model)}$.'
        ],
        principle: {
          label: 'Minimum Description Length (MDL)',
          statement: '$$\\hat{M} = \\arg\\min_{M} \\bigl( L(M) + L(D \\mid M) \\bigr)$$',
        },
        keyPoints: [
          { term: 'Kolmogorov Complexity', detail: 'Shortest program length producing object $x$ on a universal Turing machine; invariant up to an additive constant.' },
          { term: 'Minimum Description Length', detail: 'Formalizes Occam’s razor by balancing hypothesis simplicity against residual coding error.' },
        ],
      },
      {
        id: 'fitness-landscapes-replicator',
        title: 'Replicator Dynamics and Rugged Fitness Landscapes',
        paragraphs: [
          'Complex adaptive systems—immune repertoires, species, markets—evolve via variation, selection, and heredity. The replicator equation tracks how population fraction $x_i$ expands whenever its fitness $f_i(\\mathbf{x})$ beats the population average $\\bar{f}$: $$\\dot{x}_i = x_i\\bigl(f_i(\\mathbf{x}) - \\bar{f}\\bigr).$$',
          'Stuart Kauffman’s $NK$ landscapes reveal how interaction density $K$ reshapes adaptation: $K=0$ creates a single smooth summit, whereas high $K$ creates rugged hills trapping greedy mutation on suboptimal local peaks.'
        ],
        keyPoints: [
          { term: 'Replicator Equation', detail: 'Fundamental differential law of frequency-dependent evolutionary selection across strategies.' },
          { term: 'Fitness Landscape', detail: 'Mapping from genotype/strategy space to reproductive success; epistasis ($K$) induces rugged local optima.' },
        ],
      },
      {
        id: 'explore-exploit-antifragility',
        title: 'Explore–Exploit and Robustness vs. Fragility',
        paragraphs: [
          'Every adaptive agent balances exploiting known good strategies against exploring uncertain alternatives (multi-armed bandits). Meanwhile, evolved systems face *robust-yet-fragile* trade-offs (Highly Optimized Tolerance): optimizing ruthlessly for frequent small shocks creates brittle catastrophic exposure to rare unmodeled disruptions.'
        ],
        comparison: {
          heading: 'Three Measures of Complexity',
          columns: ['Measure', 'Low On', 'High On'],
          rows: [
            ['Shannon / Kolmogorov', 'Ordered crystal / repetitive code', 'Pure white noise / ciphertext'],
            ['Effective / Logical Depth', 'Both crystals AND random noise', 'Living cells, evolved code, structured prose'],
            ['Fitness Coupling ($K$)', 'Independent additive traits', 'Tightly epistatic interacting networks'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Andrey Kolmogorov & Ray Solomonoff', years: '1960s', contribution: 'Defined algorithmic complexity and universal Bayesian sequence induction.' },
      { name: 'Stuart Kauffman', years: '1939–', contribution: 'Introduced $NK$ fitness landscapes and Boolean genetic regulatory networks.' },
    ],
    coreTerms: ['Kolmogorov Complexity', 'Minimum Description Length', 'Replicator Equation', 'Fitness Landscape', 'Logical Depth', 'Explore–Exploit'],
    takeaways: [
      'Pure randomness maximizes algorithmic entropy yet carries zero structured meaning—effective complexity peaks between rigidity and noise.',
      'Occam’s razor translates precisely into minimizing combined model + residual description length.',
      'Systems hyper-optimized for routine noise often become catastrophically fragile to rare shocks.',
    ],
  },
  {
    id: 'csys-10',
    number: '10',
    slug: 'nonlinear-attractors-bifurcations',
    part: 'Chaos & Networks',
    domain: 'Nonlinear Dynamics',
    title: 'Nonlinear Dynamics, Attractors & Bifurcations',
    subtitle: 'Superposition fails, fixed points, limit cycles, tipping points, and hysteresis.',
    summary: 'Attractors, saddle-node/Hopf bifurcations, tipping points, and basins of attraction.',
    readTime: '7 min read',
    sections: [
      {
        id: 'nonlinearity-superposition',
        title: 'Why Nonlinearity Breaks Superposition',
        paragraphs: [
          'In linear systems, doubling input doubles output and solutions add cleanly. Nonlinear systems ($\\dot{x} = f(x)$) break superposition: two small stressors can trigger massive synergistic collapse, and systems support multiple competing stable equilibria inside the same fixed environment.'
        ],
        keyPoints: [
          { term: 'Attractor', detail: 'Invariant region in state space pulling nearby trajectories in (fixed point, limit cycle, torus, or strange attractor).' },
          { term: 'Basin of Attraction', detail: 'Set of all initial states that eventually converge to a particular attractor.' },
        ],
      },
      {
        id: 'bifurcations-tipping',
        title: 'Bifurcations and Irreversible Tipping Points',
        paragraphs: [
          'As a control parameter drifts slowly, a qualitative topological shift—a *bifurcation*—can destroy an equilibrium overnight. In a *saddle-node bifurcation*, a stable valley collides with an unstable hilltop and vanishes, plunging the system abruptly to a distant alternative state.',
          'Once tipped, simply reversing the parameter to its original value rarely restores the old state (*hysteresis*): ecosystems, ice sheets, and markets exhibit sticky alternative stable regimes.'
        ],
        comparison: {
          heading: 'Core Local Bifurcations',
          columns: ['Bifurcation', 'Qualitative Change', 'Real-World Example'],
          rows: [
            ['Saddle-Node', 'Pair of fixed points collide and vanish', 'Ecological collapse, sudden grid blackout'],
            ['Pitchfork', 'Single equilibrium splits into symmetric pair', 'Buckling beam, ferromagnet symmetry breaking'],
            ['Hopf', 'Stable point births periodic limit cycle', 'Heartbeat onset, flutter, predator–prey cycles'],
            ['Period-Doubling', 'Cycle period doubles repeatedly ($1 \\to 2 \\to 4 \\dots$)', 'Route to chaos in logistic/fluid maps'],
          ],
        },
      },
      {
        id: 'critical-slowing-down',
        title: 'Early Warning Signals of Tipping',
        paragraphs: [
          'As a valley flattens ahead of a saddle-node tipping point, recovery from small random nudges slows dramatically—producing *critical slowing down*: rising variance and rising lag-1 autocorrelation before the visible cliff arrives.'
        ],
        principle: {
          label: 'Normal Form of Saddle-Node Bifurcation',
          statement: '$$\\dot{x} = r + x^2 \\qquad (r < 0: \\text{2 equilibria},\\; r > 0: \\text{none})$$',
        },
        keyPoints: [
          { term: 'Hysteresis', detail: 'Memory effect where returning a parameter past a threshold fails to restore the prior state along the same path.' },
          { term: 'Limit Cycle', detail: 'Isolated closed periodic oscillation toward which neighboring trajectories spiral.' },
          { term: 'Critical Slowing Down', detail: 'Sluggish perturbation recovery heralding an approaching tipping bifurcation.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Steven Strogatz', years: '1959–', contribution: 'Unified geometric analysis of nonlinear oscillators, synchronization, and bifurcations.' },
      { name: 'René Thom', years: '1923–2002', contribution: 'Classified elementary sudden equilibria jumps in catastrophe theory.' },
    ],
    coreTerms: ['Attractor', 'Basin of Attraction', 'Bifurcation', 'Hysteresis', 'Limit Cycle', 'Critical Slowing Down'],
    takeaways: [
      'Nonlinearity enables multiple alternative equilibria and abrupt cliffs inside completely smooth parameter drifts.',
      'Hysteresis prevents effortless reversal once a tipping point flips a system into a new basin.',
      'Rising variance and autocorrelation often warn of an approaching regime shift before collapse.',
    ],
  },
  {
    id: 'csys-11',
    number: '11',
    slug: 'chaos-lyapunov-fractals',
    part: 'Chaos & Networks',
    domain: 'Chaos & Fractals',
    title: 'Deterministic Chaos, Lyapunov Exponents & Fractals',
    subtitle: 'Sensitivity to initial conditions, strange attractors, logistic map, and fractal dimension.',
    summary: 'Lorenz attractor, Lyapunov divergence $\\lambda > 0$, Feigenbaum universality, and Hausdorff dimension.',
    readTime: '8 min read',
    relatedModel: 'logistic-map',
    sections: [
      {
        id: 'deterministic-chaos',
        title: 'Predictable Rules, Unpredictable Futures',
        paragraphs: [
          'Chaos is *not* randomness: it is strictly deterministic, bounded, aperiodic motion displaying exponential sensitivity to initial conditions. Edward Lorenz (1963) discovered in a 3-equation atmospheric model that truncating initial numbers from `0.506127` to `0.506` spun weather trajectories completely apart within weeks.',
          'Quantitatively, nearby trajectories separate as $|\\delta(t)| \\approx |\\delta_0| e^{\\lambda t}$: a positive maximal Lyapunov exponent ($\\lambda > 0$) defines chaos and sets a hard prediction horizon $t_H \\approx \\frac{1}{\\lambda}\\ln\\frac{\\Delta}{\\delta_0}$. Improving sensor precision by $1000\\times$ buys only a linear addition to forecast time!'
        ],
        principle: {
          label: 'Lyapunov Horizon Formula',
          statement: '$$|\\delta(t)| \\approx |\\delta_0| e^{\\lambda t} \\implies t_{\\text{horizon}} \\approx \\frac{1}{\\lambda} \\ln\\!\\left(\\frac{\\Delta}{|\\delta_0|}\\right)$$',
        },
        keyPoints: [
          { term: 'Lyapunov Exponent', detail: 'Average exponential rate $\\lambda$ of divergence between infinitesimally close trajectories; $\\lambda > 0$ signals chaos.' },
          { term: 'Strange Attractor', detail: 'Bounded fractal set onto which chaotic trajectories collapse while continuously stretching and folding internally.' },
        ],
      },
      {
        id: 'logistic-feigenbaum',
        title: 'Period Doubling and Feigenbaum Universality',
        paragraphs: [
          'Even the trivial 1D quadratic map $x_{n+1} = r x_n(1 - x_n)$ journeys from stable equilibrium ($r<3$), through period-doubling cascades ($2, 4, 8, \\dots$), straight into rich chaos around $r \\approx 3.57$ punctuated by periodic islands.',
          'Mitchell Feigenbaum discovered that the spacing ratio between successive period-doubling thresholds converges to a universal constant $\\delta \\approx 4.6692016\\dots$ shared across *all* smooth unimodal maps—from population biology to dripping faucets and fluid convection.'
        ],
        keyPoints: [
          { term: 'Feigenbaum Constant', detail: 'Universal scaling ratio $\\delta \\approx 4.6692$ governing period-doubling cascades across unrelated nonlinear systems.' },
          { term: 'Logistic Map', detail: 'Minimal discrete population equation $x_{n+1} = rx_n(1-x_n)$ exhibiting fixed points, cycles, and chaos.' },
        ],
      },
      {
        id: 'fractals-dimension',
        title: 'Fractals and Non-Integer Dimension',
        paragraphs: [
          'Chaotic stretching-and-folding carves out self-similar *fractal* geometry whose detail persists across scales. Box-counting dimension $D = \\lim_{\\varepsilon \\to 0} \\frac{\\ln N(\\varepsilon)}{\\ln(1/\\varepsilon)}$ captures fractional space-filling: the Koch snowflake boundary measures $D \\approx 1.262$; the Lorenz attractor measures $D \\approx 2.06$.',
          'Short-term chaotic trajectories stay tightly constrained inside their attractor, meaning *climate* (statistical invariant distribution) can remain highly predictable even when *weather* (exact state at day 20) cannot.'
        ],
        comparison: {
          heading: 'Random Noise vs. Deterministic Chaos',
          columns: ['Property', 'Stochastic Noise', 'Deterministic Chaos'],
          rows: [
            ['Underlying generator', 'External random draws', 'Exact low-dim equations'],
            ['Short-term forecast', 'Limited by noise variance', 'Accurate until Lyapunov horizon'],
            ['Phase-space portrait', 'Fills volume diffusively', 'Folds onto crisp strange attractor'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Edward Lorenz', years: '1917–2008', contribution: 'Discovered sensitive dependence and the Lorenz strange attractor in atmospheric convection.' },
      { name: 'Benoit Mandelbrot', years: '1924–2010', contribution: 'Coined fractal geometry describing self-similar coastlines, turbulence, and markets.' },
      { name: 'Mitchell Feigenbaum', years: '1944–2019', contribution: 'Discovered universal scaling constant $\\delta \\approx 4.669$ in period-doubling routes to chaos.' },
    ],
    coreTerms: ['Lyapunov Exponent', 'Strange Attractor', 'Feigenbaum Constant', 'Logistic Map', 'Fractal Dimension', 'Deterministic Chaos'],
    takeaways: [
      'Deterministic chaos breaks long-term prediction exponentially even with zero external randomness.',
      'Even inside chaotic systems, global statistical distributions (attractors) remain reliably predictable.',
      'Period-doubling transitions obey identical universal numerical scaling across wildly distinct physical systems.',
    ],
  },
  {
    id: 'csys-12',
    number: '12',
    slug: 'network-science-cascades',
    part: 'Chaos & Networks',
    domain: 'Network Science',
    title: 'Network Science: Small Worlds, Scale-Free & Cascades',
    subtitle: 'Degree distributions, clustering, giant components, epidemic threshold $R_0$, and systemic cascades.',
    summary: 'Erdős–Rényi, Watts–Strogatz, Barabási–Albert, centrality, $R_0$, and percolation robustness.',
    readTime: '8 min read',
    sections: [
      {
        id: 'three-network-archetypes',
        title: 'Three Foundational Network Models',
        paragraphs: [
          'Real networks—power grids, citations, neurons, the web—deviate sharply from pure random graphs (Erdős–Rényi, Poisson degrees, low clustering). Watts–Strogatz *small-world* networks rewire just a tiny fraction of lattice edges to slash average path length while keeping tight local clustering ("six degrees").',
          'Barabási–Albert *preferential attachment* ("rich get richer") produces heavy-tailed power-law degree distributions $P(k) \\propto k^{-\\gamma}$ dominated by rare super-connected hubs.'
        ],
        comparison: {
          heading: 'Three Canonical Graph Topologies',
          columns: ['Model', 'Degree Distribution & Clustering', 'Core Behavior'],
          rows: [
            ['Erdős–Rényi (Random)', 'Poisson / low clustering', 'Short paths; sharp giant component at $\\langle k \\rangle = 1$'],
            ['Watts–Strogatz (Small World)', 'Peaked / high clustering', 'Tight communities + fast global reach'],
            ['Barabási–Albert (Scale-Free)', 'Power-law hubs / moderate', 'Resilient to random drops; fragile to hub attacks'],
          ],
        },
      },
      {
        id: 'robust-yet-fragile-hubs',
        title: 'The Robustness–Fragility Paradox and Centrality',
        paragraphs: [
          'Scale-free networks exhibit astonishing resilience to random node failures (most nodes have low degree), yet collapse swiftly under targeted removal of their top few hubs. Note an important empirical nuance: modern statistical checks (Clauset–Shalizi–Newman) show strict power laws are rarer than once claimed—many real networks are log-normal or truncated heavy-tailed.',
          'Identifying critical nodes relies on distinct centrality metrics: degree (local neighbors), betweenness (shortest-path bottlenecks), and eigenvector/PageRank (connection to important neighbors).'
        ],
        keyPoints: [
          { term: 'Small-World Network', detail: 'High local clustering paired with logarithmically short global path lengths via a handful of long-range bridges.' },
          { term: 'Preferential Attachment', detail: 'Growth rule attaching new nodes proportionally to existing degree, generating heavy-tailed hubs.' },
          { term: 'Betweenness Centrality', detail: 'Fraction of shortest paths crossing a node—exposing critical bridge bottlenecks.' },
        ],
      },
      {
        id: 'epidemics-and-cascades',
        title: 'Spreading, Epidemic Threshold $R_0$, and Contagion',
        paragraphs: [
          'Spreading over homogeneous networks explodes when the basic reproduction number exceeds $R_0 > 1$. On heterogeneous hub networks, the *friendship paradox* ("your friends have more friends than you") multiplies effective spread by $\\frac{\\langle k^2 \\rangle}{\\langle k \\rangle}$—dramatically lowering the epidemic threshold!',
          'Unlike simple biological contagion (one contact suffices), *complex contagion* (adopting norms, technologies, riots) requires reinforcement from multiple neighboring adopters—making clustered bridges far more influential than single weak ties.'
        ],
        principle: {
          label: 'Heterogeneous Epidemic Threshold',
          statement: '$$\\lambda_c = \\frac{\\langle k \\rangle}{\\langle k^2 \\rangle} \\qquad (\\text{vanishes as hub variance } \\langle k^2 \\rangle \\to \\infty)$$',
        },
        keyPoints: [
          { term: 'Friendship Paradox', detail: 'On average, neighbors hold higher degree than a uniformly sampled node, biasing hubs toward spreading.' },
          { term: 'Complex Contagion', detail: 'Diffusion requiring social reinforcement from multiple neighbors before flipping state.' },
          { term: 'Giant Component', detail: 'Connected cluster containing a macroscopic fraction of all nodes emerging above critical edge density.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Duncan Watts & Steven Strogatz', years: '1998', contribution: 'Formalized small-world graphs bridging high clustering and short global paths.' },
      { name: 'Albert-László Barabási & Réka Albert', years: '1999', contribution: 'Introduced preferential attachment explaining heavy-tailed hub formation.' },
    ],
    coreTerms: ['Small-World Network', 'Preferential Attachment', 'Betweenness Centrality', 'Friendship Paradox', 'Complex Contagion', 'Giant Component'],
    takeaways: [
      'A tiny fraction of long-range shortcut edges collapses global graph distances without erasing local clusters.',
      'Heavy-tailed hub networks shrug off random breakdowns yet shatter under targeted hub disruption.',
      'Degree variance accelerates epidemics because hubs act as both super-catchers and super-spreaders.',
    ],
  },
];
