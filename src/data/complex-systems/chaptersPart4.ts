import type { Chapter } from '../types';

export const CSYS_CHAPTERS_PART_4: Chapter[] = [
  {
    id: 'csys-19',
    number: '19',
    slug: 'agent-based-schelling-flocking',
    part: 'Multi-Agent, Swarm & Synchronization',
    domain: 'Swarm & ABM',
    title: 'Swarm Intelligence, Flocking & Collective Motion',
    subtitle: 'Boids three-rule steering, Vicsek alignment transitions, and Schelling spatial sorting.',
    summary: 'Local interaction radii, ant-colony optimization, quorum sensing, and segregation tipping.',
    readTime: '7 min read',
    relatedModel: 'schelling-sim',
    sections: [
      {
        id: 'csys-19-s1',
        title: 'Decentralized Choreography Without a Leader',
        paragraphs: [
          'Starling murmurations, fish schools, and bacterial biofilms pivot instantaneously without any central commander. Craig Reynolds’ **Boids** model generates lifelike flocking from three local rules: *separation* (avoid crowding), *alignment* (match neighbor heading), and *cohesion* (steer toward local centroid).',
          'In the **Vicsek model**, self-propelled agents aligning with noisy neighbor headings undergo a true nonequilibrium phase transition into global marching order once density rises or noise falls below threshold.'
        ],
        principle: {
          label: 'Vicsek Polar Order Parameter',
          statement: '$$v_a = \\frac{1}{N v_0}\\left|\\sum_{i=1}^N \\mathbf{v}_i\\right| \\in [0, 1]$$',
        },
        keyPoints: [
          { term: 'Scale-Free Correlations', detail: 'Real starling flocks transmit directional turns across hundreds of birds via velocity-fluctuation correlations spanning flock size.' },
          { term: 'Quorum Sensing', detail: 'Honeybees and bacteria switch collective behavior abruptly once local signaling crosses a critical density.' },
        ],
      },
      {
        id: 'csys-19-s2',
        title: 'Schelling Threshold Cascades & ABM Validation',
        paragraphs: [
          'In Thomas Schelling’s lattice, agents preferring even just $33\\%$ similar neighbors relocate when dissatisfied—unwittingly triggering neighbors to tip too until global segregation tops $75\\text{–}90\\%$. Rigorous ABM science validates models via *pattern-oriented calibration* rather than cherry-picked visual demos.'
        ],
      },
    ],
    thinkers: [
      { name: 'Craig Reynolds', years: '1986', contribution: 'Created the three-rule Boids algorithm demonstrating emergent flocking.' },
      { name: 'Tamás Vicsek', years: '1995', contribution: 'Discovered the kinetic alignment phase transition in active self-propelled matter.' },
    ],
    coreTerms: ['Boids Rules', 'Vicsek Model', 'Polar Order Parameter', 'Quorum Sensing', 'Active Matter', 'Pattern-Oriented Modeling'],
    takeaways: [
      'Three local vector rules suffice to reproduce sweeping leaderless collective motion.',
      'Mild local dissatisfaction thresholds cascade into stark unintended global segregation.',
      'Active matter breaks equilibrium thermodynamics through continuous local energy injection.',
    ],
  },
  {
    id: 'csys-20',
    number: '20',
    slug: 'evolutionary-game-theory-cooperation',
    part: 'Multi-Agent, Swarm & Synchronization',
    domain: 'Evolutionary Dynamics',
    title: 'Evolutionary Game Theory & Cooperation',
    subtitle: 'ESS, replicator dynamics, repeated reciprocity, and Nowak’s five rules of cooperation.',
    summary: 'Prisoner’s Dilemma evolution, Tit-for-Tat, Price equation, and spatial reciprocity.',
    readTime: '8 min read',
    sections: [
      {
        id: 'csys-20-s1',
        title: 'Replicator Equations & Evolutionarily Stable Strategies',
        paragraphs: [
          'Rather than assuming hyper-rational players, **evolutionary game theory** lets population frequencies of strategies grow whenever their payoff beats the population average: $\\dot{x}_i = x_i\\left[(Ax)_i - x^\\top A x\\right]$.',
          'A strategy is an **Evolutionarily Stable Strategy (ESS)** if no rare mutant strategy can invade and grow against it—tightening Nash equilibrium against dynamic perturbation.'
        ],
        principle: {
          label: 'Hamilton’s Rule & Five Cooperation Mechanisms',
          statement: '$$r B > C \\;(\\text{kin}), \\qquad w B > C \\;(\\text{direct reciprocity}), \\qquad \\frac{B}{C} > k \\;(\\text{network})$$',
        },
        keyPoints: [
          { term: 'Direct & Indirect Reciprocity', detail: 'Repeated encounters ($w$) and shared reputation enable conditional cooperators like *Tit-for-Tat* to thrive.' },
          { term: 'Price Equation', detail: 'Exact mathematical decomposition splitting evolutionary change into selection covariance plus transmission bias.' },
        ],
      },
      {
        id: 'csys-20-s2',
        title: 'Altruism, Punishment & Institutional Evolution',
        paragraphs: [
          'Costly peer punishment stabilizes public-goods contributions in small groups, yet introduces second-order free riding—explaining why real human societies scale cooperation via **norm enforcement**, **shared myths**, and **polycentric institutions**.'
        ],
      },
    ],
    thinkers: [
      { name: 'John Maynard Smith & George Price', years: '1973', contribution: 'Defined Evolutionarily Stable Strategies and the exact Price equation.' },
      { name: 'Robert Axelrod & Martin Nowak', years: '1984 / 2006', contribution: 'Mapped cooperation evolution via tournaments and five quantitative invasion rules.' },
    ],
    coreTerms: ['ESS', 'Replicator Dynamics', 'Tit-for-Tat', 'Price Equation', 'Hamilton’s Rule', 'Network Reciprocity'],
    takeaways: [
      'Dynamic frequency-dependent selection replaces static hyper-rationality assumptions.',
      'Repeated interaction, reputation, assortment, and network locality all defeat naive defection.',
      'The Price equation separates natural selection strictly from mutation and cultural drift.',
    ],
  },
  {
    id: 'csys-21',
    number: '21',
    slug: 'synchronization-kuramoto-oscillators',
    part: 'Multi-Agent, Swarm & Synchronization',
    domain: 'Synchronization',
    title: 'Synchronization & Coupled Oscillators',
    subtitle: 'Huygens clocks, Kuramoto coupling threshold, chimera states, and grid stability.',
    summary: 'Phase locking, order parameter R(K), Arnold tongues, circadian pacemakers, and power grids.',
    readTime: '8 min read',
    relatedModel: 'kuramoto-sync',
    sections: [
      {
        id: 'csys-21-s1',
        title: 'The Kuramoto Model of Spontaneous Order',
        paragraphs: [
          'From fireflies blinking in unison across mangrove trees to pacemaker cells in the human heart and 60 Hz power grids across continents, weakly coupled oscillators snap spontaneously into coherence.',
          'Yoshiki Kuramoto distilled this into a solvable mean-field system: each oscillator with natural frequency $\\omega_i$ pulls gently toward neighbors via $\\dot{\\theta}_i = \\omega_i + \\frac{K}{N}\\sum_j \\sin(\\theta_j - \\theta_i)$. Above a critical coupling $K_c = \\frac{2}{\\pi g(0)}$, the order parameter $R$ jumps smoothly from $0$ (incoherent) toward $1$ (locked).'
        ],
        principle: {
          label: 'Kuramoto Critical Coupling & Order Parameter',
          statement: '$$R e^{i\\psi} = \\frac{1}{N}\\sum_{j=1}^N e^{i\\theta_j}, \\qquad K_c = \\frac{2}{\\pi g(0)}$$',
        },
        keyPoints: [
          { term: 'Chimera States', detail: 'Astonishing coexistence where identical symmetrically coupled oscillators split into one synchronized cluster and one incoherent cloud.' },
          { term: 'Arnold Tongues', detail: 'Wedge-shaped regions of parameter space where periodic driving frequency locks an oscillator into rational frequency ratios.' },
        ],
      },
      {
        id: 'csys-21-s2',
        title: 'Synchronization Across Biology & Grids',
        paragraphs: [
          'Healthy cognition balances transient neural phase locking against excessive hypersynchrony (epileptic seizures). Continental AC power grids obey second-order Kuramoto swing equations where losing one transmission line shifts phase loads across thousands of generators instantly.'
        ],
      },
    ],
    thinkers: [
      { name: 'Yoshiki Kuramoto', years: 'b. 1940', contribution: 'Solved the canonical coupled phase-oscillator model of spontaneous synchronization (1975).' },
      { name: 'Steven Strogatz', years: 'b. 1959', contribution: 'Advanced Kuramoto stability analysis, small-world theory, and public nonlinear dynamics.' },
    ],
    coreTerms: ['Kuramoto Model', 'Phase Locking', 'Chimera State', 'Arnold Tongue', 'Order Parameter', 'Braess Paradox in Grids'],
    takeaways: [
      'Spontaneous synchronization emerges abruptly above critical coupling $K_c$ overcoming frequency spread.',
      'Even identical symmetric networks can split into coexisting order and chaos (chimera states).',
      'Both hypersynchrony (seizures) and desynchronization (grid blackouts) represent failure modes.',
    ],
  },
  {
    id: 'csys-22',
    number: '22',
    slug: 'network-robustness-cascades-spectral',
    part: 'Networks, Resilience & Systemic Risk',
    domain: 'Network Resilience',
    title: 'Network Robustness, Cascades & Spectral Control',
    subtitle: 'Molloy–Reed percolation, interdependent failures, graph Laplacians, and controllability.',
    summary: 'Random vs. targeted attacks, power-grid blackouts, spectral gap, and driver nodes.',
    readTime: '8 min read',
    relatedModel: 'network-robustness',
    sections: [
      {
        id: 'csys-22-s1',
        title: 'Error Tolerance vs. Attack Vulnerability',
        paragraphs: [
          'Under the **Molloy–Reed criterion**, a random-topology network preserves a giant connected component only while $\\kappa = \\langle k^2 \\rangle / \\langle k \\rangle > 2$. In heavy-tailed hub networks, $\\kappa$ is enormous—deleting $80\\%$ of random nodes barely dents global reachability.',
          'Targeting the top $5\\text{–}10\\%$ highest-degree hubs collapses $\\kappa$ instantaneously, shattering the network into tiny disconnected shards.'
        ],
        principle: {
          label: 'Algebraic Connectivity & Random-Removal Threshold',
          statement: '$$f_c = 1 - \\frac{1}{\\langle k^2 \\rangle / \\langle k \\rangle - 1}, \\qquad \\lambda_2(L) > 0 \\iff \\text{connected}$$',
        },
        keyPoints: [
          { term: 'Interdependent Networks', detail: 'When power stations need telecom routers and routers need power, tiny failures ping-pong into abrupt first-order collapse.' },
          { term: 'Fiedler Value ($\\lambda_2$)', detail: 'Second-smallest eigenvalue of the graph Laplacian measuring bottleneck cut toughness and mixing speed.' },
        ],
      },
      {
        id: 'csys-22-s2',
        title: 'Structural Controllability & Motifs',
        paragraphs: [
          'Controlling a large directed network requires driving a minimum set of unmatched nodes (**Liu–Slotine–Barabási** theorem): counterintuitively, driver nodes frequently sit on low-degree periphery inputs rather than crowded central hubs.'
        ],
      },
    ],
    thinkers: [
      { name: 'Shlomo Havlin & Reuven Cohen', years: '2000–2010', contribution: 'Derived exact percolation robustness and catastrophic interdependent-network collapse.' },
      { name: 'Miroslav Fiedler', years: '1926–2015', contribution: 'Connected Laplacian eigenvalue $\\lambda_2$ rigorously to network connectivity and partitioning.' },
    ],
    coreTerms: ['Molloy–Reed Criterion', 'Interdependent Cascade', 'Fiedler Value', 'Graph Laplacian', 'Structural Controllability', 'Network Motif'],
    takeaways: [
      'Heterogeneous hubs provide exceptional random-fault tolerance paired with acute targeted-attack fragility.',
      'Coupling two critical infrastructures converts gradual decay into abrupt mutual collapse.',
      'Laplacian eigenvalue $\\lambda_2$ quantifies bottleneck vulnerability across any graph.',
    ],
  },
  {
    id: 'csys-23',
    number: '23',
    slug: 'optimal-control-lqr-mpc-kalman',
    part: 'Networks, Resilience & Systemic Risk',
    domain: 'Modern Control',
    title: 'Optimal Control, LQR, Kalman & MPC',
    subtitle: 'Quadratic cost trade-offs, Riccati equations, separation principle, and receding horizons.',
    summary: 'State-space feedback, LQG optimality, Model Predictive Control, and robustness gaps.',
    readTime: '8 min read',
    sections: [
      {
        id: 'csys-23-s1',
        title: 'Optimal State-Space Control & The Separation Principle',
        paragraphs: [
          'PID loops tune one input–output wire at a time. Modern state-space control models $\\dot{x} = Ax + Bu$ across coupled multi-variable states simultaneously. **Linear Quadratic Regulator (LQR)** computes the exact gain matrix $K$ minimizing $\\int (x^\\top Q x + u^\\top R u)\\,dt$—trading tracking accuracy ($Q$) against actuator energy ($R$).',
          'Under Gaussian noise, the **Separation Principle** proves combining an optimal **Kalman Filter** estimator with the optimal deterministic LQR controller yields the globally optimal **LQG** stochastic regulator.'
        ],
        principle: {
          label: 'LQR Cost & Linear Optimal Feedback',
          statement: '$$J = \\int_0^\\infty \\left(x^\\top Q x + u^\\top R u\\right)dt, \\qquad u^* = -K x$$',
        },
        keyPoints: [
          { term: 'Model Predictive Control (MPC)', detail: 'Solves a finite-horizon constrained optimization at every tick, executes the first move, then re-solves (*receding horizon*).' },
          { term: 'LQG Margin Caveat', detail: 'As John Doyle proved (1978), adding a Kalman observer can wipe out LQR’s guaranteed robustness margins.' },
        ],
      },
      {
        id: 'csys-23-s2',
        title: 'H-Infinity & Data-Driven Control',
        paragraphs: [
          'Safety-critical aerospace and robotics handle unmodeled shocks via **$H_\\infty$ robust control** (minimizing worst-case disturbance gain) and **control barrier functions** that certify strict safety invariants continuously inside MPC loops.'
        ],
      },
    ],
    thinkers: [
      { name: 'Rudolf E. Kálmán', years: '1930–2016', contribution: 'Unified controllability, observability, LQR, and the optimal Kalman filter.' },
      { name: 'John C. Doyle', years: 'b. 1950', contribution: 'Founded robust $H_\\infty$ control and exposed LQG stability margin collapse.' },
    ],
    coreTerms: ['LQR', 'Riccati Equation', 'Separation Principle', 'Model Predictive Control', 'H-Infinity Control', 'Control Barrier Function'],
    takeaways: [
      'LQR coordinates multi-variable feedback cleanly by balancing state error against control effort.',
      'MPC handles explicit hard actuator limits by re-optimizing continuously over a rolling horizon.',
      'Performance optimality never guarantees robustness automatically—margins must be engineered explicitly.',
    ],
  },
  {
    id: 'csys-24',
    number: '24',
    slug: 'systemic-risk-antifragility-governance',
    part: 'Networks, Resilience & Systemic Risk',
    domain: 'Governance & Risk',
    title: 'Systemic Risk, Antifragility & Polycentric Governance',
    subtitle: 'Tail contagion, ergodic vs. non-ergodic wealth, tight coupling, and Ostrom’s design rules.',
    summary: 'Perrow normal accidents, ergodicity economics, convexity/Jensen, and polycentric commons.',
    readTime: '7 min read',
    sections: [
      {
        id: 'csys-24-s1',
        title: 'Normal Accidents & Tight Coupling',
        paragraphs: [
          'Charles Perrow showed that systems combining **high interactive complexity** with **tight coupling** (zero slack, instant cascading feedback) inevitably experience unpredictable *normal accidents* regardless of operator skill. Modularity, redundant circuit breakers, and buffer stocks slow failures down before they propagate system-wide.'
        ],
        principle: {
          label: 'Ergodicity Gap (Ensemble vs. Time Average)',
          statement: '$$\\lim_{T\\to\\infty}\\frac{1}{T}\\ln\\frac{W_T}{W_0} = \\mathbb{E}[\\ln g] \\;<\\; \\ln\\mathbb{E}[g]$$',
        },
        keyPoints: [
          { term: 'Non-Ergodic Ruin', detail: 'One multiplicative zero wipes out an individual forever even when the ensemble average looks lucrative.' },
          { term: 'Jensen’s Convexity Payoff', detail: 'Bounded downside paired with unbounded upside creates *positive convexity*—benefiting mathematically from moderate volatility.' },
        ],
      },
      {
        id: 'csys-24-s2',
        title: 'Polycentric Governance of Complex Commons',
        paragraphs: [
          'Elinor Ostrom dismantled the claim that shared resources inevitably collapse without privatization or central dictators. Long-lived fisheries, forests, and irrigation systems succeed through **polycentric governance**: nested local monitoring, graduated sanctions, clear boundaries, and fast conflict resolution—matching Ashby’s Law organically across scales.'
        ],
      },
    ],
    thinkers: [
      { name: 'Charles Perrow', years: '1925–2019', contribution: 'Analyzed how tight coupling and interactive complexity produce normal accidents.' },
      { name: 'Elinor Ostrom', years: '1933–2012', contribution: 'Established eight empirical design principles for sustainable polycentric commons (Nobel 2009).' },
    ],
    coreTerms: ['Tight Coupling', 'Normal Accident', 'Ergodicity', 'Convexity', 'Polycentric Governance', 'Circuit Breaker'],
    takeaways: [
      'Slack, modularity, and circuit breakers stop localized faults from becoming system-wide crashes.',
      'Multiplicative risk is non-ergodic: time averages punish ruin far harsher than ensemble expectations.',
      'Nested polycentric institutions handle local complexity far better than brittle monolithic control.',
    ],
  },
];
