import type { Chapter } from '../types';

export const CSYS_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'csys-01',
    number: '01',
    slug: 'shannon-entropy-compression',
    part: 'Information Theory',
    domain: 'Information Theory',
    title: 'Shannon Entropy, Surprisal & Compression',
    subtitle: 'Quantifying uncertainty in bits, source coding limits, Huffman trees, and arithmetic coding.',
    summary: 'Self-information, Shannon entropy $H(X)$, Source Coding Theorem, and lossless compression bounds.',
    readTime: '7 min read',
    relatedModel: 'entropy-binary',
    sections: [
      {
        id: 'surprisal-entropy',
        title: 'Measuring Surprise and Expected Uncertainty',
        paragraphs: [
          'Claude Shannon (1948) separated *meaning* from *engineering capacity*: the information gained upon observing an event of probability $p$ is its surprisal $I(p) = -\\log_2 p$ bits. A certain event ($p=1$) carries zero bits; a fair coin flip ($p=0.5$) carries exactly $1$ bit.',
          'Shannon entropy $H(X)$ is the expected surprisal across the entire distribution—maximized when every outcome is equally likely ($H_{\\max} = \\log_2 |\\mathcal{X}|$) and dropping to zero for deterministic variables. Notice its exact mathematical isomorphism with Gibbs/Boltzmann entropy in statistical mechanics ($S = -k_B \\sum p_i \\ln p_i$).'
        ],
        principle: {
          label: 'Shannon Entropy (Discrete)',
          statement: '$$H(X) = -\\sum_{x \\in \\mathcal{X}} p(x) \\log_2 p(x) \\quad \\text{(bits)}$$',
        },
        keyPoints: [
          { term: 'Surprisal', detail: 'Self-information $-\\log_2 p(x)$: rare events convey more bits than predictable ones; independent events add linearly.' },
          { term: 'Source Coding Theorem', detail: 'Lossless compression of i.i.d. symbols can approach $H(X)$ bits/symbol arbitrarily closely, yet can never beat it on average.' },
        ],
      },
      {
        id: 'prefix-coding',
        title: 'Prefix Codes, Kraft’s Inequality, and Arithmetic Coding',
        paragraphs: [
          'To decode variable-length bitstrings instantaneously without separators, no codeword may be a prefix of another. Kraft’s inequality states a binary prefix code with lengths $\\ell_i$ exists iff $\\sum 2^{-\\ell_i} \\le 1$.',
          'Huffman coding builds the optimal integer-length symbol-by-symbol prefix tree (wasting up to $1$ bit per symbol on skewed alphabets). Arithmetic and Asymmetric Numeral Systems (ANS, used in Zstd) code entire messages as fractional sub-intervals, closing the gap straight down to exact Shannon entropy.'
        ],
        keyPoints: [
          { term: 'Kraft’s Inequality', detail: 'Fundamental budget $\\sum_i 2^{-\\ell_i} \\le 1$ governing all uniquely decodable prefix codes.' },
          { term: 'Entropy Rate', detail: 'Long-run average bits per symbol of a correlated sequence (e.g., natural English drops from ~4.1 bits/char unigram down to ~1.0–1.5 bits/char with context).' },
        ],
      },
      {
        id: 'redundancy-and-compressibility',
        title: 'Redundancy vs. Pure Noise',
        paragraphs: [
          'High entropy does *not* automatically mean high significance: encrypted ciphertext and white static maximize Shannon entropy while carrying zero human pattern. Real-world compression succeeds precisely because structure creates predictability and redundancy—meaning "compression is closely tied to prediction."'
        ],
        comparison: {
          heading: 'Entropy Regimes Across Signals',
          columns: ['Signal Type', 'Entropy / Redundancy', 'Compressibility'],
          rows: [
            ['Constant stream (`0000...`)', '$H = 0$ bits/symbol', 'Near-100% compressible'],
            ['Structured prose / code', 'Low entropy rate ($\\ll \\log_2 |\\mathcal{X}|$)', 'High (exploits statistical prediction)'],
            ['Uniform random / ciphertext', '$H = \\log_2 |\\mathcal{X}|$ (maximum)', 'Incompressible (pigeonhole limit)'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Claude Shannon', years: '1916–2001', contribution: 'Founded information theory in "A Mathematical Theory of Communication" (1948).' },
      { name: 'David Huffman', years: '1925–1999', contribution: 'Devised greedy optimal symbol-by-symbol prefix coding.' },
    ],
    coreTerms: ['Surprisal', 'Shannon Entropy', 'Source Coding Theorem', 'Kraft’s Inequality', 'Entropy Rate', 'Prefix Code'],
    takeaways: [
      'Entropy measures expected surprise in bits—maximized by uniformity and minimized by certainty.',
      'No lossless compressor can beat the source’s entropy rate on average (Shannon’s first theorem).',
      'Predicting symbol probabilities tightly is mathematically equivalent to compressing data tightly.',
    ],
  },
  {
    id: 'csys-02',
    number: '02',
    slug: 'channel-capacity-coding',
    part: 'Information Theory',
    domain: 'Channel Coding',
    title: 'Channel Capacity, Noise & Error Correction',
    subtitle: 'Noisy-channel coding theorem, Shannon–Hartley bound, redundancy, and LDPC/turbo codes.',
    summary: 'Channel capacity $C = \\max I(X;Y)$, binary symmetric channel, Hamming distance, and Shannon limit.',
    readTime: '7 min read',
    sections: [
      {
        id: 'noisy-channel-theorem',
        title: 'Reliable Communication Over Unreliable Channels',
        paragraphs: [
          'Before Shannon, engineers assumed pushing error probability toward zero required driving transmission rate toward zero (repeating each bit endlessly). Shannon shocked the field with the Noisy-Channel Coding Theorem: every noisy channel possesses a sharp positive *capacity* $C = \\max_{p(x)} I(X; Y)$ bits per use.',
          'At any rate $R < C$, clever long-block error-correcting codes drive error probability arbitrarily close to *zero*; at any rate $R > C$, errors become mathematically unavoidable.'
        ],
        principle: {
          label: 'Shannon–Hartley AWGN Capacity',
          statement: '$$C = B \\log_2\\!\\left(1 + \\frac{S}{N}\\right) \\quad \\text{(bits/second)}$$',
        },
        keyPoints: [
          { term: 'Channel Capacity', detail: 'Maximum mutual information $\\max_{p(x)} I(X;Y)$ reliably transmissible per channel use.' },
          { term: 'Noisy-Channel Theorem', detail: 'Proves vanishing error is achievable up to rate $C$—without sacrificing throughput—via high-dimensional sphere packing.' },
        ],
      },
      {
        id: 'hamming-and-modern-codes',
        title: 'Hamming Distance and Capacity-Approaching Codes',
        paragraphs: [
          'To correct $t$ bit flips inside a block, valid codewords must sit separated by Hamming distance $d \\ge 2t + 1$ so noisy corruption spheres never overlap. Simple Hamming codes handle single-bit flips; Reed–Solomon codes correct burst erasures (CDs, QR codes, deep-space links).',
          'Modern sparse-graph codes—Turbo, LDPC, and Polar codes—finally achieved transmission within fractions of a decibel of Shannon’s absolute limit, powering 5G, Wi-Fi, SSD flash, and satellite downlinks.'
        ],
        comparison: {
          heading: 'Error-Correcting Code Generations',
          columns: ['Code Family', 'Strength', 'Real-World Domain'],
          rows: [
            ['Hamming (1950)', 'Single-error correct / double detect', 'ECC RAM memory'],
            ['Reed–Solomon (1960)', 'Burst-symbol & erasure correction', 'QR codes, Voyager, RAID, storage'],
            ['LDPC / Turbo / Polar', 'Within ~0.1 dB of Shannon limit', '5G NR, Wi-Fi 6/7, SSDs, DVB-S2'],
          ],
        },
      },
      {
        id: 'bandwidth-snr-tradeoff',
        title: 'Bandwidth vs. Signal-to-Noise Trade-Offs',
        paragraphs: [
          'In the Shannon–Hartley formula, capacity grows *linearly* with bandwidth $B$ yet only *logarithmically* with signal power $S/N$. Doubling transmit power yields tiny gains once SNR is already high, explaining why modern wireless standards chase wider spectrum bands and spatial MIMO multiplexing instead of louder transmitters.',
          'Crucially, even as $B \\to \\infty$ with fixed signal power $S$ and thermal noise density $N_0$, capacity plateaus at $C_\\infty = \\frac{S}{N_0 \\ln 2}$—a hard thermodynamic wall.'
        ],
        keyPoints: [
          { term: 'Hamming Distance', detail: 'Number of bit positions where two equal-length strings differ; governs detection ($d-1$) and correction ($\\lfloor(d-1)/2\\rfloor$).' },
          { term: 'Sphere Packing', detail: 'Geometric view explaining why error-free codes maximize spacing inside high-dimensional Hamming space.' },
          { term: 'Energy-per-Bit Limit', detail: 'Shannon’s minimum SNR per bit ($E_b / N_0 \\ge \\ln 2 \\approx -1.59$ dB) required for reliable communication at any rate.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Claude Shannon', years: '1916–2001', contribution: 'Proved the noisy-channel coding theorem using random high-dimensional codes.' },
      { name: 'Richard Hamming', years: '1915–1998', contribution: 'Invented Hamming distance and the first systematic error-correcting codes.' },
    ],
    coreTerms: ['Channel Capacity', 'Noisy-Channel Theorem', 'Hamming Distance', 'Sphere Packing', 'Energy-per-Bit Limit', 'LDPC Codes'],
    takeaways: [
      'Noise does not prevent error-free communication—it only sets a sharp speed limit $C$.',
      'Capacity scales linearly with bandwidth but logarithmically with power.',
      'Modern LDPC and Polar codes operate right up against Shannon’s fundamental thermodynamic boundary.',
    ],
  },
  {
    id: 'csys-03',
    number: '03',
    slug: 'mutual-info-kl-distortion',
    part: 'Information Theory',
    domain: 'Information Geometry',
    title: 'Mutual Information, KL Divergence & Rate–Distortion',
    subtitle: 'Shared information, relative entropy, Data Processing Inequality, and lossy compression.',
    summary: 'KL divergence, mutual information $I(X;Y)$, cross-entropy, DPI, and maximum entropy inference.',
    readTime: '8 min read',
    sections: [
      {
        id: 'kl-and-cross-entropy',
        title: 'Relative Entropy (KL Divergence) and Cross-Entropy',
        paragraphs: [
          'Kullback–Leibler (KL) divergence measures the extra bits wasted when encoding data drawn from true distribution $P$ using a model optimized for $Q$: $D_{\\mathrm{KL}}(P \\| Q) = \\sum_x p(x) \\log_2 \\frac{p(x)}{q(x)}$. By Gibbs’ inequality, $D_{\\mathrm{KL}} \\ge 0$ with equality iff $P = Q$.',
          'Because $D_{\\mathrm{KL}}$ is asymmetric ($D_{\\mathrm{KL}}(P\\|Q) \\neq D_{\\mathrm{KL}}(Q\\|P)$), it is not a true distance metric. In machine learning, minimizing cross-entropy loss $H(P, Q) = H(P) + D_{\\mathrm{KL}}(P\\|Q)$ is literally equivalent to minimizing KL divergence—and identically equivalent to Maximum Likelihood Estimation.'
        ],
        principle: {
          label: 'KL Divergence & Gibbs’ Inequality',
          statement: '$$D_{\\mathrm{KL}}(P \\| Q) = \\sum_x P(x) \\log_2 \\frac{P(x)}{Q(x)} \\ge 0$$',
        },
        keyPoints: [
          { term: 'KL Divergence', detail: 'Asymmetric excess coding cost from assuming model $Q$ when truth is $P$; vanishes iff $P = Q$.' },
          { term: 'Cross-Entropy', detail: 'Expected code length $H(P,Q) = -\\sum P(x)\\log_2 Q(x)$; core loss driving classification and LLM training.' },
        ],
      },
      {
        id: 'mutual-info-dpi',
        title: 'Mutual Information and the Data Processing Inequality',
        paragraphs: [
          'Mutual information $I(X; Y) = H(X) - H(X \\mid Y) = D_{\\mathrm{KL}}(P_{XY} \\| P_X P_Y)$ quantifies *all* statistical dependence—linear and nonlinear alike—between two variables, dropping to zero strictly when $X$ and $Y$ are independent.',
          'The Data Processing Inequality (DPI) enforces an arrow of information loss along any Markov chain $X \\to Y \\to Z$: $I(X; Z) \\le I(X; Y)$. Post-processing data (compressing, filtering, passing through neural layers) can *never* manufacture new information about $X$—it can only organize or discard it.'
        ],
        keyPoints: [
          { term: 'Mutual Information', detail: 'Symmetric reduction in uncertainty about $X$ gained by observing $Y$; detects nonlinear dependencies missed by Pearson $r$.' },
          { term: 'Data Processing Inequality', detail: 'No deterministic or noisy transform $Z = f(Y)$ can ever increase mutual information with the original source $X$.' },
        ],
      },
      {
        id: 'rate-distortion-maxent',
        title: 'Rate–Distortion and Maximum Entropy',
        paragraphs: [
          'Lossy compression (JPEG, Opus, video codecs) trades bit rate $R$ against distortion $D$ via Shannon’s Rate–Distortion curve $R(D) = \\min I(X; \\hat{X})$—formalizing the exact Pareto frontier between file size and perceptual fidelity.',
          'E. T. Jaynes’ Maximum Entropy principle turns entropy into an inference rule: given only testable moment constraints (mean, variance), the least-biased prior is the distribution maximizing $H(P)$—deriving the Uniform, Exponential, and Gaussian distributions straight from minimal assumptions.'
        ],
        comparison: {
          heading: 'Maximum Entropy Distributions by Constraint',
          columns: ['Known Constraints', 'Unique MaxEnt Distribution', 'Domain'],
          rows: [
            ['Finite support only', 'Uniform', 'Uninformative discrete priors'],
            ['Positive support + fixed mean', 'Exponential', 'Waiting times, Boltzmann energy'],
            ['Real line + fixed mean & variance', 'Gaussian $\\mathcal{N}(\\mu,\\sigma^2)$', 'Diffusion, measurement noise'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Solomon Kullback & Richard Leibler', years: '1951', contribution: 'Defined relative entropy anchoring statistical discrimination and information geometry.' },
      { name: 'E. T. Jaynes', years: '1922–1998', contribution: 'Linked statistical mechanics directly to Bayesian inference via Maximum Entropy.' },
    ],
    coreTerms: ['KL Divergence', 'Cross-Entropy', 'Mutual Information', 'Data Processing Inequality', 'Rate–Distortion', 'Maximum Entropy'],
    takeaways: [
      'Minimizing cross-entropy loss, minimizing KL divergence, and maximizing likelihood are the exact same objective.',
      'Mutual information catches arbitrary nonlinear dependence; post-processing never adds information (DPI).',
      'Maximizing entropy subject to known constraints yields the least-assumptive probability model.',
    ],
  },
  {
    id: 'csys-04',
    number: '04',
    slug: 'stocks-flows-archetypes',
    part: 'Systems & Emergence',
    domain: 'Systems Thinking',
    title: 'Stocks, Flows, Delays & Systems Archetypes',
    subtitle: 'Accumulation dynamics, reinforcing vs. balancing loops, delays, and unintended policy blowback.',
    summary: 'System dynamics, causal loop diagrams, overshoot-and-collapse, and leverage points.',
    readTime: '7 min read',
    sections: [
      {
        id: 'stocks-and-flows',
        title: 'Accumulation Is the Memory of Every System',
        paragraphs: [
          'System dynamics distinguishes *stocks* (accumulated quantities—atmospheric CO₂, bathtub water, public debt, trust) from *flows* (rates of inflow and outflow changing the stock over time): $$S(t) = S(0) + \\int_0^t \\bigl(\\text{In}(\\tau) - \\text{Out}(\\tau)\\bigr)\\,d\\tau.$$',
          'Stocks buffer sudden shocks and generate inertia. People systematically commit the *bathtub fallacy*—assuming stabilizing an inflow (emissions) immediately stabilizes the stock (temperature), when a stock keeps rising as long as inflow exceeds outflow.'
        ],
        keyPoints: [
          { term: 'Stock & Flow', detail: 'Stocks accumulate history (integrals); flows drive instantaneous rates of change (derivatives).' },
          { term: 'Bathtub Fallacy', detail: 'Erroneously expecting a stock to flatten the instant inflow plateaus, ignoring persistent gap over outflow.' },
        ],
      },
      {
        id: 'loops-and-delays',
        title: 'Feedback Loops and Oscillation Delays',
        paragraphs: [
          'Reinforcing loops ($R$) amplify deviations exponentially (compound interest, bank runs, viral contagion). Balancing loops ($B$) resist change and seek equilibrium (thermostats, predator–prey carrying capacity).',
          'Inserting a *delay* inside a balancing loop turns stability into violent oscillation: shower water takes seconds to warm, so impatient twisting flips endlessly from freezing to scalding. Supply-chain bullwhip effects and boom–bust real-estate cycles follow the identical mechanism.'
        ],
        comparison: {
          heading: 'Recurring System Archetypes',
          columns: ['Archetype', 'Loop Structure', 'Classic Signature'],
          rows: [
            ['Fixes That Fail', 'Fast balancing fix triggers slow reinforcing side-effect', 'Short-term pain relief worsens chronic root problem'],
            ['Shifting the Burden', 'Symptomatic patch erodes capacity for fundamental solution', 'Increasing dependence on bailouts or stimulants'],
            ['Tragedy of the Commons', 'Individual reinforcing gain vs. shared depleting stock', 'Overfishing, congestion, spectrum exhaustion'],
            ['Limits to Growth', 'Reinforcing growth collides with hidden carrying capacity', 'S-curve plateau or overshoot-and-collapse'],
          ],
        },
      },
      {
        id: 'goodhart-and-leverage',
        title: 'Leverage Points and Goodhart’s Law',
        paragraphs: [
          'Donella Meadows ranked intervention leverage points from weakest (tweaking numeric parameters) to strongest (delays, information flows, rules, goals, and core mental paradigms). Adjusting taxes slightly rarely reshapes a system whose incentives still reward short-term extraction.',
          'Goodhart’s Law summarizes feedback gaming concisely: "When a measure becomes a target, it ceases to be a good measure"—because optimizing agents route straight through unmeasured proxy loopholes.'
        ],
        keyPoints: [
          { term: 'Reinforcing vs. Balancing', detail: 'Positive loops compound change; negative loops pull stocks toward a goal or carrying capacity.' },
          { term: 'Bullwhip Effect', detail: 'Demand variance amplifying sharply upstream along delayed supply chains.' },
          { term: 'Goodhart’s Law', detail: 'Collapse of metric validity once incentives attach directly to optimizing the proxy itself.' },
          { term: 'Leverage Points', detail: 'Systemic intervention sites ranked by structural impact—information feedback and rules vastly outrank parameter tweaks.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Jay Forrester', years: '1918–2016', contribution: 'Founded system dynamics modeling industrial supply chains and urban growth.' },
      { name: 'Donella Meadows', years: '1941–2001', contribution: 'Codified systems archetypes and the hierarchy of leverage points.' },
    ],
    coreTerms: ['Stock & Flow', 'Bathtub Fallacy', 'Reinforcing vs. Balancing', 'Bullwhip Effect', 'Goodhart’s Law', 'Leverage Points'],
    takeaways: [
      'A stock rises whenever inflow exceeds outflow—even while inflows are falling.',
      'Delays inside balancing loops drive boom–bust oscillations across showers, supply chains, and macroeconomies.',
      'High-leverage fixes change feedback information, rules, and incentives rather than nudging surface constants.',
    ],
  },
  {
    id: 'csys-05',
    number: '05',
    slug: 'emergence-automata-phase',
    part: 'Systems & Emergence',
    domain: 'Emergence & Criticality',
    title: 'Emergence, Cellular Automata & Phase Transitions',
    subtitle: 'Local rules producing global structure, universality, percolation, and criticality.',
    summary: 'Weak vs. strong emergence, Wolfram’s 4 classes, Game of Life, percolation, and renormalization.',
    readTime: '8 min read',
    relatedModel: 'cellular-automaton',
    sections: [
      {
        id: 'emergence-types',
        title: 'More Is Different: How Macro Laws Emerge',
        paragraphs: [
          'Philip Anderson’s landmark 1972 essay "More Is Different" showed that knowing microscopic particle equations does *not* trivially reveal macroscopic phenomena like temperature, superconductivity, traffic jams, or consciousness. Symmetry breaking and collective interactions spawn new effective laws at each scale.',
          'Philosophers distinguish *weak emergence* (macro behavior arises deterministically from micro rules yet resists shortcuts, requiring simulation—like Conway’s Game of Life) from controversial *strong emergence* (hypothesized irreducibility even in principle).'
        ],
        keyPoints: [
          { term: 'Weak Emergence', detail: 'Higher-level patterns generated strictly by simple local micro-rules that cannot be guessed without running the dynamics.' },
          { term: 'Cellular Automaton', detail: 'Discrete lattice of cells updating synchronously from neighbor states via identical local rules.' },
        ],
      },
      {
        id: 'wolfram-classes',
        title: 'Four Behavioral Classes of Elementary Automata',
        paragraphs: [
          'In 1D binary cellular automata (256 possible 3-neighbor rules), Stephen Wolfram identified four universal qualitative regimes: Class 1 collapses to uniform stillness; Class 2 freezes into repeating stripes; Class 3 explodes into pseudo-randomness (Rule 30); and Class 4 (Rule 110—proved Turing-complete!) generates persistent gliders and rich localized computation.',
          'Conway’s 2D Game of Life demonstrates how four trivial birth/survival rules sustain self-replicating machines, oscillators, and universal Turing computation.'
        ],
        comparison: {
          heading: 'Wolfram’s Four Cellular Automaton Classes',
          columns: ['Class', 'Representative Rule', 'Asymptotic Behavior'],
          rows: [
            ['Class 1 (Fixed)', 'Rule 254', 'Dies out or fills uniformly'],
            ['Class 2 (Periodic)', 'Rule 90 / Rule 184', 'Nested/periodic stable patterns'],
            ['Class 3 (Chaotic)', 'Rule 30', 'Aperiodic pseudo-random texture'],
            ['Class 4 (Complex)', 'Rule 110', 'Localized structures; Turing-complete'],
          ],
        },
      },
      {
        id: 'phase-transitions-percolation',
        title: 'Phase Transitions, Percolation, and Criticality',
        paragraphs: [
          'Complex systems rarely change smoothly: pushing a control parameter past a razor-sharp critical threshold $p_c$ snaps global connectivity or order abruptly. In 2D square-lattice percolation, blocking sites barely affects global flow until open fraction crosses $p_c \\approx 0.5927$, when a giant spanning cluster suddenly pops into existence.',
          'Near criticality, correlation lengths diverge and power laws appear—yielding scale-free universality across magnets, forest fires, epidemics, and flocking starlings.'
        ],
        principle: {
          label: 'Order Parameter Near a Critical Point',
          statement: '$$\\phi(T) \\propto (T_c - T)^{\\beta} \\quad (T < T_c), \\qquad \\xi(T) \\propto |T - T_c|^{-\\nu}$$',
        },
        keyPoints: [
          { term: 'Percolation Threshold', detail: 'Sharp density cutoff $p_c$ where disconnected local patches merge into a system-spanning cluster.' },
          { term: 'Universality Class', detail: 'Remarkable phenomenon where distinct microscopic systems share identical critical exponents near phase transitions.' },
          { term: 'Turing Completeness', detail: 'Ability of simple local rules (like Rule 110 or Game of Life) to simulate any computable algorithm.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Philip W. Anderson', years: '1923–2020', contribution: 'Articulated emergent hierarchy and symmetry breaking in "More Is Different" (1972).' },
      { name: 'John Horton Conway', years: '1937–2020', contribution: 'Created the Game of Life demonstrating emergent universal computation.' },
    ],
    coreTerms: ['Weak Emergence', 'Cellular Automaton', 'Percolation Threshold', 'Universality Class', 'Turing Completeness', 'Phase Transition'],
    takeaways: [
      'Simple deterministic neighbor rules can yield unpredictability and full universal computation (Rule 110, Game of Life).',
      'Macroscopic systems frequently reorganize discontinuously across sharp critical thresholds rather than drifting linearly.',
      'Near phase transitions, microscopic details wash out and diverse systems obey identical scaling exponents.',
    ],
  },
  {
    id: 'csys-06',
    number: '06',
    slug: 'agent-based-self-org',
    part: 'Systems & Emergence',
    domain: 'Self-Organization',
    title: 'Agent-Based Modeling & Self-Organization',
    subtitle: 'Decentralized coordination, Schelling segregation, stigmergy, and dissipative structures.',
    summary: 'Bottom-up simulation, boids flocking, stigmergy, sandpile criticality, and coordination games.',
    readTime: '7 min read',
    sections: [
      {
        id: 'schelling-and-boids',
        title: 'Local Preferences Yield Extreme Macro Patterns',
        paragraphs: [
          'Aggregate differential equations assume homogeneous well-mixed populations. Agent-based modeling (ABM) simulates thousands of heterogeneous decision-makers interacting locally, exposing unintended collective outcomes invisible to top-down averages.',
          'Thomas Schelling’s segregation model (1971) showed that even *mild* preferences (agents happy as long as just 33% of neighbors resemble them) cascade into stark macro-segregation! Craig Reynolds’ *boids* produced lifelike bird flocking from just three local rules: separation, alignment, and cohesion—zero leader required.'
        ],
        keyPoints: [
          { term: 'Agent-Based Modeling', detail: 'Bottom-up computational simulation tracking heterogeneous autonomous agents interacting over space or networks.' },
          { term: 'Schelling Segregation', detail: 'Proof that mild individual preferences can trigger extreme emergent global separation without central design.' },
          { term: 'Stigmergy', detail: 'Indirect coordination via persistent marks left in a shared environment (ant pheromone trails, Wikipedia edits, git histories).' },
        ],
      },
      {
        id: 'dissipative-and-soc',
        title: 'Dissipative Structures and Self-Organized Criticality',
        paragraphs: [
          'Closed thermodynamic systems drift toward dead equilibrium (maximum entropy). Living and economic systems persist *far from equilibrium* by continuously exporting entropy while consuming free energy—forming dissipative structures (convection cells, hurricanes, cells).',
          'Bak, Tang, and Wiesenfeld (1987) proposed *self-organized criticality* (the sandpile model): slow energy input plus threshold avalanches spontaneously tune systems right to the brink of power-law cascades without any external knob adjustment.'
        ],
        comparison: {
          heading: 'Top-Down Design vs. Bottom-Up Self-Organization',
          columns: ['Feature', 'Centralized Control', 'Self-Organization'],
          rows: [
            ['Coordination', 'Global planner / broadcast orders', 'Local neighbor rules or stigmergy'],
            ['Failure mode', 'Single point of failure', 'Resilient to loss; vulnerable to cascades'],
            ['Examples', 'Factory schedule, CPU clock tree', 'Flocking, ant foraging, market prices, immune system'],
          ],
        },
      },
      {
        id: 'modeling-limits',
        title: 'Strengths and Calibration Traps of ABMs',
        paragraphs: [
          'ABMs shine when heterogeneity, spatial geography, and path dependence dominate—epidemic contact tracing, wildfire evacuation, urban transit. Their chief danger is *over-parameterization*: dozens of free behavioral knobs can fit any historical curve without revealing unique causal mechanisms.'
        ],
        keyPoints: [
          { term: 'Dissipative Structure', detail: 'Ordered open system maintained far from equilibrium by continuous throughput of energy and entropy export.' },
          { term: 'Self-Organized Criticality', detail: 'Mechanism where slow driving naturally pushes dynamics toward critical scale-free avalanche distributions.' },
          { term: 'Path Dependence', detail: 'Sensitivity to historical ordering where tiny early choices lock systems into enduring macro equilibria.' },
        ],
      },
    ],
    thinkers: [
      { name: 'Thomas Schelling', years: '1921–2016', contribution: 'Revealed how mild local preferences induce severe macro segregation and coordination traps.' },
      { name: 'Ilya Prigogine', years: '1917–2003', contribution: 'Developed non-equilibrium thermodynamics of dissipative self-organizing structures.' },
    ],
    coreTerms: ['Agent-Based Modeling', 'Schelling Segregation', 'Stigmergy', 'Dissipative Structure', 'Self-Organized Criticality', 'Path Dependence'],
    takeaways: [
      'Macro outcomes rarely mirror micro motives directly: mild individual preferences can snowball into polarized global structure.',
      'Stigmergy lets vast decentralized groups coordinate complex artifacts without speaking directly.',
      'Open systems maintain local order by continuously dissipating entropy outward.',
    ],
  },
];
