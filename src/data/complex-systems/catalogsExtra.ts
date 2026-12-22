import type { CatalogEntry } from '../types';

export const CSYS_EXTRA_LAWS: CatalogEntry[] = [
  {
    id: 'l-landauer', name: 'Landauer’s Principle', group: 'Information',
    summary: 'Minimum heat dissipated when irreversibly erasing one logical bit at temperature $T$.',
    fields: [
      { label: 'Formula', value: '$Q_{\\min} = k_B T \\ln 2 \\approx 2.87\\times 10^{-21}\\text{ J}$ at $300\\text{ K}$' },
      { label: 'Resolution', value: 'Closes Maxwell’s demon paradox cleanly via memory erasure.' },
      { label: 'Bypass', value: 'Bijective reversible logic avoids discarding state information.' },
    ],
    relatedChapter: '15',
  },
  {
    id: 'l-fano', name: 'Fano’s Inequality', group: 'Information',
    summary: 'Lower-bounds decoding error probability using residual conditional entropy $H(X\\mid Y)$.',
    fields: [
      { label: 'Bound', value: '$H_2(P_e) + P_e \\log_2(|\\mathcal{X}|-1) \\ge H(X \\mid Y)$' },
      { label: 'Role', value: 'Establishes minimax estimation limits across statistics and coding.' },
      { label: 'Converse', value: 'Proves reliable decoding is impossible when rate $R > C$.' },
    ],
    relatedChapter: '02',
  },
  {
    id: 'l-chentsov', name: 'Chentsov’s Theorem', group: 'Information',
    summary: 'Establishes the Fisher–Rao metric as the unique invariant geometry on probability families.',
    fields: [
      { label: 'Invariance', value: 'Unchanged under sufficient-statistic Markov transformations.' },
      { label: 'Link', value: 'Matches second-order local curvature of KL divergence.' },
      { label: 'Impact', value: 'Justifies natural-gradient optimization across learning models.' },
    ],
    relatedChapter: '13',
  },
  {
    id: 'l-pinsker', name: 'Pinsker’s Inequality', group: 'Information',
    summary: 'Directly bounds total variation distance between two distributions via their KL divergence.',
    fields: [
      { label: 'Formula', value: '$\\delta_{\\mathrm{TV}}(P, Q) \\le \\sqrt{\\tfrac{1}{2} D_{\\mathrm{KL}}(P\\|Q)}$ (nats)' },
      { label: 'Use', value: 'Connects information-theoretic proofs to concrete probability error bounds.' },
      { label: 'Consequence', value: 'Small KL forces nearly indistinguishable observable event probabilities.' },
    ],
    relatedChapter: '13',
  },
  {
    id: 'l-jarzynski', name: 'Jarzynski Equality', group: 'Information',
    summary: 'Exact identity recovering equilibrium free-energy gaps from violent nonequilibrium pulls.',
    fields: [
      { label: 'Formula', value: '$\\langle e^{-\\beta W}\\rangle = e^{-\\beta \\Delta F}$' },
      { label: 'Second Law', value: 'Jensen’s inequality immediately recovers $\\langle W \\rangle \\ge \\Delta F$.' },
      { label: 'Scope', value: 'Verified inside single-molecule optical-tweezer RNA unfolding experiments.' },
    ],
    relatedChapter: '15',
  },
  {
    id: 'l-polarization', name: 'Channel Polarization Theorem', group: 'Information',
    summary: 'Recursive butterfly transforms split identical noisy channels into perfect ($1$) or dead ($0$) modes.',
    fields: [
      { label: 'Creator', value: 'Erdal Arıkan (2009)' },
      { label: 'Significance', value: 'First explicit low-complexity capacity-achieving code construction.' },
      { label: 'Deployment', value: 'Standardized for control channels inside 5G NR wireless.' },
    ],
    relatedChapter: '14',
  },
  {
    id: 'l-separation', name: 'LQG Separation Principle', group: 'Control & Complexity',
    summary: 'Optimal linear estimation (Kalman) and optimal control (LQR) can be designed independently.',
    fields: [
      { label: 'Caveat', value: 'Exact under linear Gaussian models; margins vanish under unmodeled error.' },
      { label: 'Practice', value: 'Pair with Loop Transfer Recovery or $H_\\infty$ robustness checks.' },
      { label: 'Era', value: 'Cornerstone of aerospace and robotics guidance since 1960.' },
    ],
    relatedChapter: '23',
  },
  {
    id: 'l-feigenbaum', name: 'Feigenbaum Universality', group: 'Control & Complexity',
    summary: 'Identical period-doubling spacing constant governs completely unrelated smooth unimodal maps.',
    fields: [
      { label: 'Constants', value: '$\\delta \\approx 4.66920$, $\\alpha \\approx 2.50291$' },
      { label: 'Mechanism', value: 'RG fixed point of functional composition doubling operator.' },
      { label: 'Proof', value: 'Confirmed in fluid rolls, electronic oscillators, and population maps.' },
    ],
    relatedChapter: '11',
  },
  {
    id: 'l-ergodic', name: 'Non-Ergodic Growth Bound', group: 'Control & Complexity',
    summary: 'Time-averaged multiplicative growth lags arithmetic ensemble expectation by half variance.',
    fields: [
      { label: 'Formula', value: '$g_{\\text{time}} \\approx \\mu - \\sigma^2 / 2$' },
      { label: 'Lesson', value: 'Volatility destroys compounding survival even on "favorable" expected bets.' },
      { label: 'Link', value: 'Underpins Kelly criterion optimal bet sizing.' },
    ],
    relatedChapter: '24',
  },
  {
    id: 'l-kleiber', name: 'Kleiber’s 3/4 Scaling Law', group: 'Control & Complexity',
    summary: 'Basal metabolic rate scales sublinearly across twenty orders of magnitude of animal mass.',
    fields: [
      { label: 'Formula', value: '$B \\propto M^{3/4}$' },
      { label: 'Cause', value: 'Space-filling fractal vascular transport minimizing pumping energy.' },
      { label: 'Echo', value: 'Cities display superlinear innovation ($M^{1.15}$) and sublinear infrastructure ($M^{0.85}$).' },
    ],
    relatedChapter: '17',
  },
  {
    id: 'l-kuramoto-c', name: 'Kuramoto Sync Threshold', group: 'Control & Complexity',
    summary: 'Minimum coupling strength overcoming natural frequency diversity to lock global phase.',
    fields: [
      { label: 'Formula', value: '$K_c = 2 / (\\pi g(0))$' },
      { label: 'Above $K_c$', value: 'Macroscopic order parameter scales initially as $\\sqrt{K - K_c}$.' },
      { label: 'Examples', value: 'Fireflies, cardiac pacemakers, continental AC power grids.' },
    ],
    relatedChapter: '21',
  },
  {
    id: 'l-hamilton', name: 'Hamilton’s Kin Rule', group: 'Control & Complexity',
    summary: 'Altruism spreads when relatedness-weighted recipient benefit exceeds actor fitness cost.',
    fields: [
      { label: 'Formula', value: '$r B > C$' },
      { label: 'Extension', value: 'Nowak generalized exact $B/C$ thresholds across reciprocity and networks.' },
      { label: 'Scope', value: 'Explains eusocial insect colonies and cellular multicellularity.' },
    ],
    relatedChapter: '20',
  },
  {
    id: 'l-molloy-reed', name: 'Molloy–Reed Percolation Criterion', group: 'Networks',
    summary: 'Exact threshold predicting whether random networks contain a macroscopic giant component.',
    fields: [
      { label: 'Formula', value: '$\\kappa = \\langle k^2 \\rangle / \\langle k \\rangle > 2$' },
      { label: 'Implication', value: 'High degree variance keeps hubs connected under heavy random faults.' },
      { label: 'Reverse', value: 'Deleting top hubs slashes $\\kappa$ instantly below $2$.' },
    ],
    relatedChapter: '22',
  },
  {
    id: 'l-cheeger', name: 'Cheeger Spectral Inequality', group: 'Networks',
    summary: 'Links graph Laplacian eigenvalue $\\lambda_2$ tightly to worst-case cut bottlenecks.',
    fields: [
      { label: 'Bound', value: '$\\lambda_2 / 2 \\le h(G) \\le \\sqrt{2 \\lambda_2 d_{\\max}}$' },
      { label: 'Meaning', value: 'Tiny $\\lambda_2$ flags fragile bridges splitting a network easily in two.' },
      { label: 'Use', value: 'Spectral clustering, expander verification, mixing-time bounds.' },
    ],
    relatedChapter: '22',
  },
  {
    id: 'l-friendship', name: 'Friendship Paradox', group: 'Networks',
    summary: 'Neighbors on average hold strictly higher degree than uniformly chosen nodes.',
    fields: [
      { label: 'Ratio', value: '$\\langle k_{\\text{nbr}} \\rangle = \\langle k^2 \\rangle / \\langle k \\rangle = \\langle k \\rangle + \\mathrm{Var}(k)/\\langle k \\rangle$' },
      { label: 'Application', value: 'Monitoring friends of random nodes detects flu outbreaks weeks earlier.' },
      { label: 'Null', value: 'Equality holds strictly only on regular graphs with zero degree variance.' },
    ],
    relatedChapter: '12',
  },
  {
    id: 'l-metcalfe', name: 'Metcalfe & Reed Network Value', group: 'Networks',
    summary: 'Pairwise connections grow as $O(n^2)$ while subgroup coalitions scale exponentially as $2^n$.',
    fields: [
      { label: 'Caveat', value: 'Real marginal link value saturates and turns noisy without curation.' },
      { label: 'Risk', value: 'Superlinear value also drives winner-take-most monopolies and lock-in.' },
      { label: 'Defense', value: 'Interoperability protocols preserve value without centralized bottlenecks.' },
    ],
    relatedChapter: '12',
  },
  {
    id: 'l-six-deg', name: 'Small-World Path Scaling', group: 'Networks',
    summary: 'Tiny shortcut fractions shrink global network diameter from linear down to logarithmic.',
    fields: [
      { label: 'Formula', value: '$\\langle \\ell \\rangle \\sim \\ln N / \\ln \\langle k \\rangle$' },
      { label: 'Trade-off', value: 'Delivers fast diffusion while keeping tight local clustering.' },
      { label: 'Downside', value: 'Global pandemics and financial rumors cross continents rapidly.' },
    ],
    relatedChapter: '12',
  },
  {
    id: 'l-braess', name: 'Braess’s Paradox', group: 'Networks',
    summary: 'Adding extra road or grid capacity can paradoxically degrade equilibrium throughput.',
    fields: [
      { label: 'Mechanism', value: 'Selfish routing shifts drivers onto a shortcut inducing shared bottleneck delays.' },
      { label: 'Domains', value: 'Urban traffic, internet BGP routing, AC power grids, spring networks.' },
      { label: 'Fix', value: 'Congestion pricing aligns individual choices with social optimum.' },
    ],
    relatedChapter: '21',
  },
];

export const CSYS_EXTRA_ARCHETYPES: CatalogEntry[] = [
  {
    id: 'a-shifting-burden', name: 'Shifting the Burden', group: 'Feedback',
    summary: 'Short-term painkiller reduces pressure to build lasting fundamental capacity.',
    fields: [
      { label: 'Pattern', value: 'Symptomatic fix erodes side-effect capability over time (addiction loop).' },
      { label: 'Example', value: 'Quick software hotfixes starving architectural cleanup until rewrites stall.' },
    ],
    relatedChapter: '04',
  },
  {
    id: 'a-eroding-goals', name: 'Eroding Goals', group: 'Feedback',
    summary: 'Gap between reality and standard is closed by quietly lowering the target instead of improving.',
    fields: [
      { label: 'Mechanism', value: 'Short-term stress bends reference setpoints downward iteratively.' },
      { label: 'Defense', value: 'Anchor external immutable benchmarks independent of quarter-to-quarter drift.' },
    ],
    relatedChapter: '04',
  },
  {
    id: 'a-escalation', name: 'Escalation (Arms Race)', group: 'Feedback',
    summary: 'Two competing actors react symmetrically, creating an explosive joint reinforcing spiral.',
    fields: [
      { label: 'Examples', value: 'Price wars, Cold War stockpiles, algorithmic engagement arms races.' },
      { label: 'Escape', value: 'Verifiable mutual de-escalation agreements or asymmetric unilateral caps.' },
    ],
    relatedChapter: '20',
  },
  {
    id: 'a-success-succ', name: 'Success to the Successful', group: 'Feedback',
    summary: 'Initial random lead earns extra resources that compound relentlessly into lock-in.',
    fields: [
      { label: 'Math', value: 'Matthew Effect / Pólya urn path dependence.' },
      { label: 'Remedy', value: 'Periodic rebalancing, meritblind funding, antitrust separation.' },
    ],
    relatedChapter: '06',
  },
  {
    id: 'a-accidental-adv', name: 'Accidental Adversaries', group: 'Feedback',
    summary: 'Mutual partners unintentionally obstruct each other while pursuing local survival fixes.',
    fields: [
      { label: 'Example', value: 'Retailers discounting to clear stock while forcing suppliers to cut quality.' },
      { label: 'Fix', value: 'Expose hidden cross-boundary balancing loops through shared incentives.' },
    ],
    relatedChapter: '04',
  },
  {
    id: 'a-normal-accident', name: 'Normal Accident (Tight Coupling)', group: 'Feedback',
    summary: 'Zero slack turns minor local glitches into fast, baffling multi-system cascades.',
    fields: [
      { label: 'Causes', value: 'Interactive complexity + instant propagation without buffer firebreaks.' },
      { label: 'Fix', value: 'Decouple critical tiers, insert circuit breakers, preserve redundant slack.' },
    ],
    relatedChapter: '24',
  },
  {
    id: 'a-hysteresis-trap', name: 'Hysteresis Lock-In', group: 'Feedback',
    summary: 'Tipped system stays stuck in degraded state even after external stress drops back below prior safe levels.',
    fields: [
      { label: 'Examples', value: 'Eutrophic algae-dominated lakes, bleached reefs, hardened urban sprawl.' },
      { label: 'Physics', value: 'Subcritical fold bifurcation creating wide bistable basins.' },
    ],
    relatedChapter: '16',
  },
  {
    id: 'a-polycentric', name: 'Polycentric Governance', group: 'Feedback',
    summary: 'Nested autonomous local circles govern shared commons without collapsing into chaos or monopoly.',
    fields: [
      { label: 'Design', value: 'Clear boundaries, local monitoring, graduated sanctions, rapid appeals (Ostrom).' },
      { label: 'Why It Works', value: 'Matches Ashby’s requisite variety locally across diverse contexts.' },
    ],
    relatedChapter: '24',
  },
  {
    id: 'a-boids', name: 'Local-Rule Flocking', group: 'Emergence',
    summary: 'Sweeping unified aerial formations emerge purely from separation, alignment, and cohesion.',
    fields: [
      { label: 'Insight', value: 'Zero central leader needed to propagate agile global turns.' },
      { label: 'Extensions', value: 'Fish schools, crowd evacuation lanes, micro-drone swarms.' },
    ],
    relatedChapter: '19',
  },
  {
    id: 'a-percolation', name: 'Percolation Tipping', group: 'Emergence',
    summary: 'Gradual local density growth snaps abruptly into a single spanning global cluster.',
    fields: [
      { label: 'Threshold', value: '$p_c \\approx 0.5927$ (2D square site); $0.500$ exact (2D bond).' },
      { label: 'Domains', value: 'Wildfires, epidemics, coffee filtering, internet partitioning.' },
    ],
    relatedChapter: '18',
  },
  {
    id: 'a-sym-break', name: 'Spontaneous Symmetry Breaking', group: 'Emergence',
    summary: 'Identical symmetric equations select a polarized directional state collectively below $T_c$.',
    fields: [
      { label: 'Archetypes', value: 'Ising magnets, left/right-hand traffic conventions, chiral biology.' },
      { label: 'Lesson', value: 'Macro asymmetry need not reflect asymmetric underlying rules.' },
    ],
    relatedChapter: '18',
  },
  {
    id: 'a-chimera', name: 'Chimera State', group: 'Emergence',
    summary: 'Identical symmetrically coupled oscillators split spontaneously into calm unison plus turbulence.',
    fields: [
      { label: 'Analogue', value: 'Unihemispheric sleep in dolphins and migratory birds.' },
      { label: 'Surprise', value: 'Breaks intuition that symmetric laws always yield symmetric solutions.' },
    ],
    relatedChapter: '21',
  },
  {
    id: 'a-stigmergy', name: 'Stigmergic Coordination', group: 'Emergence',
    summary: 'Agents coordinate indirectly via persistent marks left inside a shared medium.',
    fields: [
      { label: 'Examples', value: 'Ant pheromone trails, open-source wikis, termite mounds.' },
      { label: 'Strength', value: 'Scales smoothly to millions without pairwise chat overhead.' },
    ],
    relatedChapter: '06',
  },
  {
    id: 'a-quorum', name: 'Quorum Switching', group: 'Emergence',
    summary: 'Groups hold state quietly until local signal density crosses a crisp collective action threshold.',
    fields: [
      { label: 'Examples', value: 'Bacterial bioluminescence, honeybee nest site selection, viral trends.' },
      { label: 'Benefit', value: 'Prevents premature wasted action by isolated early movers.' },
    ],
    relatedChapter: '19',
  },
  {
    id: 'a-interdep', name: 'Interdependent Collapse', group: 'Emergence',
    summary: 'Coupled utility layers bounce outages back and forth, shattering abruptly with zero warning.',
    fields: [
      { label: 'Example', value: 'Power grid failing telecom switches needed to stabilize the power grid.' },
      { label: 'Defense', value: 'Break tight inter-layer dependencies with battery/manual fallback islands.' },
    ],
    relatedChapter: '22',
  },
  {
    id: 'a-dissipative', name: 'Dissipative Structure', group: 'Emergence',
    summary: 'Open far-from-equilibrium pattern maintaining crisp order by exporting heat continuously.',
    fields: [
      { label: 'Examples', value: 'Bénard convection rolls, hurricanes, living cells, cities.' },
      { label: 'Physics', value: 'Local entropy drop paid strictly by larger global entropy export (Prigogine).' },
    ],
    relatedChapter: '06',
  },
];

export const CSYS_EXTRA_MODELS: CatalogEntry[] = [
  {
    id: 'm-ising', name: '2D Ising Model', group: 'Dynamical',
    summary: 'Lattice of binary spins coupled to nearest neighbors exhibiting a sharp Curie transition.',
    fields: [
      { label: 'Exact $T_c$', value: '$2J / (k_B \\ln(1+\\sqrt{2})) \\approx 2.269$' },
      { label: 'Legacy', value: 'Archetypal model of collective phase transitions and RG universality.' },
    ],
    relatedChapter: '18',
  },
  {
    id: 'm-kuramoto', name: 'Kuramoto Oscillators', group: 'Dynamical',
    summary: 'Population of weakly coupled phase rotors displaying spontaneous global synchronization.',
    fields: [
      { label: 'Equation', value: '$\\dot{\\theta}_i = \\omega_i + (K/N)\\sum \\sin(\\theta_j - \\theta_i)$' },
      { label: 'Metric', value: 'Order parameter $R \\in [0, 1]$ jumps sharply above $K_c$.' },
    ],
    relatedChapter: '21',
  },
  {
    id: 'm-vicsek', name: 'Vicsek Active Matter', group: 'Dynamical',
    summary: 'Self-propelled particles aligning with noisy neighbors undergoing a kinetic flocking shift.',
    fields: [
      { label: 'Parameters', value: 'Agent density $\\rho$ and angular noise amplitude $\\eta$.' },
      { label: 'Order', value: 'Polar velocity magnitude $v_a$ marks coherent collective flight.' },
    ],
    relatedChapter: '19',
  },
  {
    id: 'm-sandpile', name: 'Bak–Tang–Wiesenfeld Sandpile', group: 'Dynamical',
    summary: 'Threshold toppling lattice spontaneously organizing to scale-free avalanche distributions.',
    fields: [
      { label: 'Rule', value: 'Cells hitting height $4$ spill one grain to each of four neighbors.' },
      { label: 'Concept', value: 'Canonical demonstration of Self-Organized Criticality.' },
    ],
    relatedChapter: '06',
  },
  {
    id: 'm-lotka', name: 'Lotka–Volterra Cycles', group: 'Dynamical',
    summary: 'Nonlinear predator–prey ODE producing coupled out-of-phase population oscillations.',
    fields: [
      { label: 'Warning', value: 'Neutral center orbits lack structural robustness until saturation is added.' },
      { label: 'Extension', value: 'Rosenzweig–MacArthur introduces stable limit cycles and paradox of enrichment.' },
    ],
    relatedChapter: '10',
  },
  {
    id: 'm-rossler', name: 'Rössler Attractor', group: 'Dynamical',
    summary: 'Minimal 3D continuous chaotic system folding a single smooth ribbon continuously.',
    fields: [
      { label: 'Advantage', value: 'Simpler single-scroll topology than Lorenz for studying chaos routes.' },
      { label: 'Route', value: 'Textbook period-doubling cascade into strange attraction.' },
    ],
    relatedChapter: '11',
  },
  {
    id: 'm-vanderpol', name: 'Van der Pol Oscillator', group: 'Dynamical',
    summary: 'Nonlinearly damped oscillator converging onto one robust self-exciting limit cycle.',
    fields: [
      { label: 'Equation', value: '$\\ddot{x} - \\mu(1-x^2)\\dot{x} + x = 0$' },
      { label: 'Use', value: 'Early vacuum tubes, cardiac pacemaker spikes, stick-slip friction.' },
    ],
    relatedChapter: '16',
  },
  {
    id: 'm-replicator', name: 'Replicator Dynamics', group: 'Dynamical',
    summary: 'Frequency-dependent evolutionary ODE expanding strategies beating population average fitness.',
    fields: [
      { label: 'Formula', value: '$\\dot{x}_i = x_i[(Ax)_i - x^\\top A x]$' },
      { label: 'Stability', value: 'Every ESS acts as a local asymptotic attractor.' },
    ],
    relatedChapter: '20',
  },
  {
    id: 'm-nk', name: 'Kauffman NK Landscape', group: 'Dynamical',
    summary: 'Tunable rugged fitness space where epistasis $K$ controls local optimum trapping.',
    fields: [
      { label: '$K = 0$', value: 'Smooth single global peak solved easily by greedy hill-climbing.' },
      { label: '$K = N-1$', value: 'Maximally rugged uncorrelated peaks blocking gradual evolution.' },
    ],
    relatedChapter: '09',
  },
  {
    id: 'm-rule110', name: 'Elementary CA Rule 110', group: 'Dynamical',
    summary: 'Single-bit 1D local update table proved capable of universal Turing computation.',
    fields: [
      { label: 'Class', value: 'Wolfram Class 4 (edge between frozen order and noisy chaos).' },
      { label: 'Proof', value: 'Matthew Cook (2002) via interacting gliders emulating cyclic tag systems.' },
    ],
    relatedChapter: '05',
  },
  {
    id: 'm-ldpc', name: 'LDPC Tanner Graph', group: 'Network',
    summary: 'Sparse bipartite factor graph connecting variable bits to parity-check nodes.',
    fields: [
      { label: 'Decoder', value: 'Iterative sum-product belief propagation.' },
      { label: 'Gap', value: 'Reaches within fractions of a decibel of Shannon capacity.' },
    ],
    relatedChapter: '14',
  },
  {
    id: 'm-sbm', name: 'Stochastic Block Model', group: 'Network',
    summary: 'Generative random graph partitioning nodes into communities with block edge probabilities.',
    fields: [
      { label: 'Use', value: 'Ground-truth benchmark for community detection and spectral clustering.' },
      { label: 'Limit', value: 'Detectability phase transition stops recovery below critical signal gap.' },
    ],
    relatedChapter: '22',
  },
  {
    id: 'm-config', name: 'Configuration Model', group: 'Network',
    summary: 'Null random graph matching any prescribed degree sequence exactly while rewiring randomly.',
    fields: [
      { label: 'Role', value: 'Tests whether hubs alone explain clustering, motifs, or epidemic curves.' },
      { label: 'Tool', value: 'Baseline reference separating topology from degree heterogeneity.' },
    ],
    relatedChapter: '12',
  },
  {
    id: 'm-watts-thresh', name: 'Watts Threshold Cascade', group: 'Network',
    summary: 'Social contagion where nodes adopt only once a critical fraction $\\phi$ of neighbors adopt.',
    fields: [
      { label: 'Phase Map', value: 'Global cascades occur strictly inside a narrow intermediate connectivity window.' },
      { label: 'Contrast', value: 'Sparse graphs block spread; ultra-dense graphs dilute early seeds.' },
    ],
    relatedChapter: '22',
  },
  {
    id: 'm-hawkes', name: 'Hawkes Self-Exciting Network', group: 'Network',
    summary: 'Temporal point-process graph where events trigger transient branching bursts of future events.',
    fields: [
      { label: 'Ratio', value: 'Branching ratio $\\eta < 1$ stays stable; $\\eta \\ge 1$ explodes virally.' },
      { label: 'Use', value: 'Earthquake aftershocks, social media cascades, high-frequency trades.' },
    ],
    relatedChapter: '22',
  },
  {
    id: 'm-hypergraph', name: 'Simplicial / Hypergraph Network', group: 'Network',
    summary: 'Generalizes pairwise edges to higher-order group interactions (triads, teams, reactions).',
    fields: [
      { label: 'Surprise', value: 'Group contagion induces abrupt explosive tipping missing from pairwise graphs.' },
      { label: 'Examples', value: 'Scientific collaborations, metabolic reactions, peer-group norms.' },
    ],
    relatedChapter: '18',
  },
];
