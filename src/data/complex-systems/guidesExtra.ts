import type { ChapterGuideMap } from '../depthHelper';

export const COMPLEX_SYSTEMS_GUIDES_EXTRA: ChapterGuideMap = {
  'csys-13': {
    fromScratch: [
      'Distance between two probability curves isn’t just how far apart their peaks sit—it depends on how wide they are. **Information geometry** measures distance using *distinguishability*: how easily data can tell two hypotheses apart.',
      '**KL divergence** measures the wasted coding bits when you expect distribution $Q$ while reality produces $P$—and it cares deeply which direction you measure!'
    ],
    analogy: 'Measuring parameter distance without Fisher curvature is like judging hiking difficulty solely from flat map inches while ignoring steep mountain cliffs.',
    workedExample: {
      title: 'KL Asymmetry on a Two-State Coin',
      setup: 'True coin $P = (0.9, 0.1)$ vs. assumed model $Q = (0.5, 0.5)$.',
      steps: [
        'Forward $\\mathrm{KL}(P\\|Q) = 0.9\\log_2(0.9/0.5) + 0.1\\log_2(0.1/0.5) = 0.9(0.848) + 0.1(-2.322) = 0.531$ bits.',
        'Reverse $\\mathrm{KL}(Q\\|P) = 0.5\\log_2(0.5/0.9) + 0.5\\log_2(0.5/0.1) = 0.5(-0.848) + 0.5(2.322) = 0.737$ bits.',
        'Notice $0.531 \\neq 0.737$—and if $Q(x)=0$ where $P(x)>0$, forward KL blows up to $+\\infty$!'
      ],
      result: 'Forward KL forces models to cover every nonzero event; reverse KL happily drops low-probability modes.'
    },
    deepDive: [
      'By Chentsov’s uniqueness theorem, the Fisher–Rao metric is the *only* Riemannian metric on statistical manifolds invariant under sufficient-statistic Markov mappings.',
      'Amari’s dual affine connections ($e$-flat exponential and $m$-flat mixture geodesics) explain why variational inference (reverse KL) and expectation propagation (forward KL) behave geometrically as orthogonal projections onto opposite sides of a manifold.'
    ],
    commonPitfall: 'Calling KL divergence a "distance metric"—it violates both symmetry ($D(P\\|Q) \\neq D(Q\\|P)$) and the triangle inequality.',
    frontier: 'Wasserstein–Fisher–Rao optimal transport blends geometric mass shifting directly with probability creation/destruction in generative modeling.'
  },
  'csys-14': {
    fromScratch: [
      'Shannon promised in 1948 that nearly error-free transmission up to channel capacity exists, yet didn’t show how to decode fast. Modern sparse-graph codes (**LDPC**) crack the puzzle by letting tiny local parity checks whisper confidence updates back and forth until every bit snaps cleanly into place.',
      'On the compression side, **ANS** stores fractional bits inside one fast integer state so modern compressors squeeze close to theoretical entropy limits at gigabytes per second.'
    ],
    analogy: 'Solving an LDPC message is like finishing a giant Sudoku puzzle cooperatively: no cell knows the whole answer alone, yet passing simple row/column constraints locks every square tightly together.',
    workedExample: {
      title: 'Fractional Bit Savings vs. Huffman',
      setup: 'A binary source emits `0` with probability $0.90$ and `1` with probability $0.10$.',
      steps: [
        'True Shannon entropy: $H(0.9) = -(0.9\\log_2 0.9 + 0.1\\log_2 0.1) \\approx 0.469$ bits/symbol.',
        'Plain symbol-by-symbol Huffman must assign at least $1$ integer bit per symbol ($1.00$ bit/symbol).',
        'Arithmetic / ANS coding achieves $\\approx 0.47$ bits/symbol—cutting storage more than in half!'
      ],
      result: 'Fractional coding delivers huge gains whenever one outcome dominates.'
    },
    deepDive: [
      'Belief propagation on Tanner graphs is exact on trees; LDPC codes remain near-optimal on sparse loopy graphs because short cycles are deliberately avoided, making local neighborhoods tree-like.',
      '5G NR adopts LDPC for high-throughput data channels and Polar codes for short control packets where finite-blocklength error control shines.'
    ],
    commonPitfall: 'Assuming Huffman coding is "optimal" unconditionally—it is optimal strictly among symbol-by-symbol prefix codes, leaving huge waste on skewed probabilities.',
    frontier: 'Neural error-correcting decoders and learned entropy models fuse transformer probability estimators straight with ANS for next-generation video and scientific telemetry.'
  },
  'csys-15': {
    fromScratch: [
      'Information isn’t ghostly ink hovering above physics—every bit sits inside a physical magnet, voltage, or molecule. **Landauer’s principle** proves resetting a random bit to `0` squeezes two states into one, forcing entropy out as a tiny irreducible puff of heat ($k_B T \\ln 2$).',
      'That single insight permanently rescues the Second Law from Maxwell’s demon: remembering and erasing measurements pays back every drop of extracted work.'
    ],
    analogy: 'Clearing a whiteboard full of unknown scribbles isn’t free in physics—you must push entropy out into the surrounding room as warmth.',
    workedExample: {
      title: 'Landauer Floor vs. Modern CMOS Gates',
      setup: 'Room temperature $T = 300\\text{ K}$, Boltzmann constant $k_B = 1.38 \\times 10^{-23}\\text{ J/K}$.',
      steps: [
        'Minimum heat per erased bit: $k_B T \\ln 2 = 1.38\\times 10^{-23} \\times 300 \\times 0.693 \\approx 2.87 \\times 10^{-21}\\text{ J}$.',
        'Typical modern irreversible CMOS bit switch dissipates $\\sim 10^{-16}\\text{–}10^{-15}\\text{ J}$.',
        'Today’s chips still run roughly $10{,}000\\times$ to $100{,}000\\times$ above the ultimate physical floor.'
      ],
      result: 'Irreversible switching leaves massive headroom for energy efficiency before hitting Landauer’s barrier.'
    },
    deepDive: [
      'Crooks’ fluctuation theorem compares forward vs. reverse microscopic trajectory probabilities: $P_F(W) / P_R(-W) = e^{\\beta(W - \\Delta F)}$. Integrating yields the Jarzynski equality, recovering exact equilibrium free energies from violently nonequilibrium pulls.',
      'Reversible logic gates (Toffoli, Fredkin) preserve full input bijectivity so computation itself need not pay Landauer heat—only discarding scratch garbage bits triggers dissipation.'
    ],
    commonPitfall: 'Claiming every logic operation costs $k_B T \\ln 2$—only *irreversible information erasure* (many-to-one mapping) must pay the thermodynamic tax.',
    frontier: 'Thermodynamic computing harnesses controlled thermal fluctuations directly inside physical oscillators to sample probabilistic models at ultra-low energy.'
  },
  'csys-16': {
    fromScratch: [
      'Complex systems rarely slide smoothly downhill forever. Pull a control dial steadily—like nutrient runoff into a clear lake or stress on a bridge—and for ages almost nothing moves. Then one tiny nudge flips the entire system abruptly into a totally new state.',
      'Worse, **hysteresis** means dialing back to yesterday’s safe setting won’t automatically rescue you—you have to rewind *much* further to escape the new basin.'
    ],
    analogy: 'Pushing a heavy fridge across sticky carpet: you shove harder with zero motion, then suddenly it lurches forward—and pulling slightly back won’t reset it.',
    workedExample: {
      title: 'Fold Bifurcation Tipping Condition',
      setup: 'Consider the minimal saddle-node ODE $\\dot{x} = r - x^2$.',
      steps: [
        'For $r > 0$: two equilibria at $x^* = +\\sqrt{r}$ (stable, since $f\'=-2\\sqrt{r}<0$) and $x^* = -\\sqrt{r}$ (unstable separatrix).',
        'As $r$ falls toward $0$, both points collide and flatten: $f\'(0) = 0$ (recovery slows toward $\\infty$).',
        'For $r < 0$: equilibria vanish completely and $x(t)$ collapses rapidly toward $-\\infty$ (or a distant lower basin).'
      ],
      result: 'Vanishing restoring slope creates both critical slowing down and abrupt collapse.'
    },
    deepDive: [
      'In a subcritical pitchfork $\\dot{x} = rx + x^3 - x^5$, the unstable branches curve backward to stabilize the large amplitude branches, carving out a bistable window where small shocks trigger irreversible flips between zero and high states.',
      'Rate-induced tipping (*R-tipping*) occurs even when parameters stay inside safe equilibria—if environmental drift moves faster than the system’s intrinsic relaxation rate, the state gets left stranded behind its moving basin boundary.'
    ],
    commonPitfall: 'Assuming reversible linear recovery after crossing a tipping point—hysteretic systems require massive overshoot restoration.',
    frontier: 'Combining physics-informed neural indicators with spatial early-warning variance maps tracks cascading biosphere tipping risks across coupled climate subsystems.'
  },
  'csys-17': {
    fromScratch: [
      'When you blur a photograph from across the room, tiny pixel quirks vanish and only big shapes remain. **Renormalization Group (RG)** does that mathematically for complex systems: at critical tipping points, the zoomed-out system looks statistically identical to the zoomed-in one!',
      'That scale invariance births **power laws**—where giant events remain far more common than any bell curve allows.'
    ],
    analogy: 'Zooming into a fern leaf or coastline keeps revealing smaller copies of the same ragged geometry—no single "characteristic ruler" exists.',
    workedExample: {
      title: 'Kleiber’s Metabolic Scaling Law',
      setup: 'Compare a $30\\text{ g}$ mouse to a $300{,}000\\text{ g}$ horse ($10{,}000\\times$ heavier).',
      steps: [
        'Naive surface-area heat loss predicts $M^{2/3}$; naive mass predicts $M^1$.',
        'Empirical fractal vascular branching gives $B \\propto M^{3/4}$.',
        'Power ratio: $10{,}000^{0.75} = (10^4)^{3/4} = 10^3 = 1{,}000\\times$ metabolic rate—meaning each gram of horse uses $10\\times$ less energy than a gram of mouse!'
      ],
      result: 'Scale-free branching geometry explains universal efficiency gains across 20+ orders of magnitude of life.'
    },
    deepDive: [
      'Under coarse-graining, irrelevant microscopic couplings shrink exponentially toward zero while relevant ones (like temperature deviation $T - T_c$ and symmetry dimension $d$) govern universal critical exponents.',
      'Clauset, Shalizi & Newman showed many textbook "power laws" fail formal likelihood-ratio tests against stretched exponentials or log-normals—visual log-log linearity alone is notoriously misleading.'
    ],
    commonPitfall: 'Fitting ordinary linear regression straight to binned log-log histograms instead of continuous maximum likelihood estimation over tail thresholds.',
    frontier: 'RG-inspired hierarchical coarse-graining reveals emergent effective theories inside neural network representations and turbulent fluid cascades.'
  },
  'csys-18': {
    fromScratch: [
      'Imagine pouring coffee through cracked rock—or removing servers randomly from a grid. Below a razor-sharp connectivity fraction (**percolation threshold**), liquid stays trapped in tiny pockets. Add just 1% more open pores and a continuous path snaps straight across from top to bottom.',
      'The **Ising model** puts magnetic spins on that same grid: local peer pressure locks chaotic individual wobbles into a unified macroscopic magnet below a critical temperature.'
    ],
    analogy: 'Dry forests turn suddenly combustible around a critical tree density: below it sparks burn isolated trees; above it a single match sweeps county-wide.',
    workedExample: {
      title: 'Why 2D Bond Percolation Equals Exactly 1/2',
      setup: 'Consider open edges on a square grid paired with its shifted dual grid.',
      steps: [
        'Every primal edge is either open (prob $p$) or crossed by an open dual blockage (prob $1-p$).',
        'By topological planarity, *either* a left-to-right open path exists *or* a top-to-bottom blocking dual path exists—never both.',
        'At the symmetric point $p = 1 - p$, both events share equal probability $\\implies p_c = 1/2$ exactly!'
      ],
      result: 'Exact self-duality fixes the 2D bond percolation tipping threshold without simulation.'
    },
    deepDive: [
      'At $T = T_c$ in the 2D Ising model, domains of up and down spins span every scale from single atoms to the entire lattice, yielding algebraic correlation decay $C(r) \\propto r^{-1/4}$ and divergent magnetic susceptibility.',
      'In frustrated spin glasses (competing $+J$ and $-J$ bonds), Giorgio Parisi’s replica symmetry breaking uncovered an ultrametric hierarchy of metastable states—now central to understanding loss landscapes in optimization and neural associative memory.'
    ],
    commonPitfall: 'Assuming mean-field thresholds hold faithfully in low dimensions (2D/3D)—local loops and spatial bottlenecks shift real critical thresholds dramatically.',
    frontier: 'Higher-order simplicial percolation models multi-way group interactions (triads/cliques) across ecological mutualisms and social tipping.'
  },
  'csys-19': {
    fromScratch: [
      'You don’t need a choreographer to move ten thousand starlings smoothly across the sky. Every bird simply obeys three neighbor rules: *don’t collide*, *align direction*, and *stay close*. Out pops breathtaking swirling global motion.',
      'Those exact same local neighborhood rules can also surprise us negatively: mild personal preferences for neighbors like yourself can snowball into stark city-wide segregation.'
    ],
    analogy: 'Think of pedestrians forming spontaneous two-way lanes in a crowded subway hallway—nobody directs traffic, yet local dodge rules carve global order.',
    workedExample: {
      title: 'Schelling’s Unintended Tipping Calculation',
      setup: 'An agent in a 4-neighbor cross pattern feels happy if at least $1/3$ of neighbors match (meaning 2 of 4 if full).',
      steps: [
        'A mixed city starts completely integrated ($50\\%$ A / $50\\%$ B).',
        'Local random pockets drop one agent slightly below its mild comfort threshold.',
        'Moving away leaves the abandoned block even *less* diverse, knocking neighboring agents past their thresholds too.'
      ],
      result: 'A mild individual threshold around $30\\text{–}35\\%$ spontaneously drives final segregation past $75\\text{–}90\\%$.'
    },
    deepDive: [
      'Vicsek’s active-matter alignment transition escapes the Mermin–Wagner theorem that forbids continuous symmetry breaking in 2D equilibrium magnets—because self-propulsion transports information dynamically across neighbors.',
      'Pattern-oriented modeling prevents "ABM storytelling" by demanding that candidate micro-rules simultaneously reproduce *multiple* independent empirical macro patterns (spatial, temporal, and distribution-shape).'
    ],
    commonPitfall: 'Reverse-engineering extreme macro intentions straight from macro patterns without checking whether mild threshold cascades explain them.',
    frontier: 'Active-matter robotics applies minimal local flocking rules to swarms of micro-drones and self-assembling programmable materials.'
  },
  'csys-20': {
    fromScratch: [
      'Classical game theory assumes everyone solves algebra instantly. **Evolutionary game theory** swaps geniuses for reproduction: strategies that earn higher payoffs multiply faster in the next round, while weak strategies fade out.',
      'Even in ruthless dilemmas where cheating wins a single match, repeated play, reputation, kinship, and local neighborhoods flip the math so cooperation wins.'
    ],
    analogy: 'A single rude driver cuts everyone off and saves 30 seconds; when drivers commute past the exact same neighbors daily, reciprocity and reputation quickly keep traffic civilized.',
    workedExample: {
      title: 'When Tit-for-Tat Beats Always-Defect',
      setup: 'Iterated Prisoner’s Dilemma with continuation probability $w$, benefit $B = 5$, cooperation cost $C = 1$ (payoffs: mutual $C=4$, exploit $=5$, mutual $D=0$, sucker $=-1$).',
      steps: [
        'TFT vs. TFT earns $4 / (1 - w)$ forever.',
        'Always-Defect vs. TFT earns $5$ on round 1, then $0$ forever (total $= 5$).',
        'TFT resists invasion when $4/(1-w) > 5 \\implies w > 1/5 = 0.20$.'
      ],
      result: 'Even a modest $>20\\%$ chance of meeting again suffices for reciprocal cooperation to resist defectors.'
    },
    deepDive: [
      'In the replicator equation, rock-paper-scissors dynamics produce non-converging heteroclinic cycles where no pure static winner exists—directly modeling real side-blotched lizard morphs and bacterial toxin warfare.',
      'The Price equation $\\bar{w}\\Delta \\bar{z} = \\mathrm{Cov}(w_i, z_i) + \\mathbb{E}[w_i \\Delta z_i]$ gives an exact identity uniting selection covariance (survival of fitter types) with transmission drift (mutation, imitation errors).'
    ],
    commonPitfall: 'Treating a single-shot Nash equilibrium as universal destiny while ignoring repeated interaction, partner choice, and spatial assortment.',
    frontier: 'Multi-agent reinforcement learning blends evolutionary replicator geometry directly with institutional mechanism design for safe cooperative AI ecosystems.'
  },
  'csys-21': {
    fromScratch: [
      'Two antique pendulum clocks hanging on the same wooden beam gradually drift into perfect lockstep. Scale that up to thousands of fireflies, pacemaker cells, or power turbines and something remarkable occurs: below a critical coupling strength, everyone ticks randomly; nudge coupling *just* past $K_c$ and a massive cluster snaps into rhythm.',
      'Remarkably, too *much* synchronization can break living systems just as badly as chaos—epileptic seizures are runaway neural lockstep.'
    ],
    analogy: 'An auditorium clapping randomly spontaneously collapses into rhythmic unison once applause becomes loud enough for neighbors to hear a shared beat.',
    workedExample: {
      title: 'Kuramoto Critical Coupling Threshold',
      setup: 'Natural frequencies follow a Cauchy (Lorentzian) spread with half-width $\\gamma = 0.5$ rad/s ($g(0) = 1/(\\pi \\gamma)$).',
      steps: [
        'Formula: $K_c = 2 / (\\pi g(0)) = 2\\gamma$.',
        'Plug in $\\gamma = 0.5$: $K_c = 1.0$.',
        'For coupling $K = 2.0$, exact steady coherence $R = \\sqrt{1 - K_c/K} = \\sqrt{0.5} \\approx 0.707$.'
      ],
      result: 'Doubling coupling past threshold instantly pulls over $70\\%$ of oscillators into coherent lock.'
    },
    deepDive: [
      'Ott–Antonsen dimensionality reduction collapses an infinite population of coupled Kuramoto phase oscillators onto a single exact 2D ODE governing coherence amplitude $R(t)$ and mean phase $\\psi(t)$.',
      'In AC power grids, Braess’s paradox demonstrates that adding a new transmission line can *reduce* overall synchronization margin by redirecting flows onto unstable phase angles.'
    ],
    commonPitfall: 'Assuming synchronization always implies centralization or a master conductor—mutual weak phase coupling produces global lockstep spontaneously.',
    frontier: 'Neuromorphic Ising/Kuramoto oscillator arrays solve hard combinatorial optimization problems physically by letting phase angles relax toward ground-state sync.'
  },
  'csys-22': {
    fromScratch: [
      'Why does the internet shrug off random router crashes every hour yet tremble at a coordinated attack on a few backbone exchanges? Because **scale-free hub networks** hide almost all connectivity inside a tiny elite of super-nodes.',
      'When you layer two networks together—like electricity needing telecom and telecom needing electricity—small failures bounce back and forth, turning gradual wear into sudden total blackout.'
    ],
    analogy: 'Closing 20 random regional airports barely slows air travel; closing 3 giant connecting hubs grounds half a continent instantly.',
    workedExample: {
      title: 'Molloy–Reed Percolation Contrast',
      setup: 'Compare a regular 4-degree lattice ($\\langle k \\rangle = 4, \\langle k^2 \\rangle = 16$) against a hub network ($\\langle k \\rangle = 4, \\langle k^2 \\rangle = 80$).',
      steps: [
        'Regular lattice threshold: $f_c = 1 - 1/(16/4 - 1) = 1 - 1/3 \\approx 66.7\\%$ random removal to shatter.',
        'Hub network threshold: $f_c = 1 - 1/(80/4 - 1) = 1 - 1/19 \\approx 94.7\\%$ random removal to shatter!',
        'Yet deleting the top $5\\%$ of hubs slashes $\\langle k^2 \\rangle$ catastrophically, collapsing the hub network immediately.'
      ],
      result: 'Degree variance creates extreme robustness to accidents paired with extreme vulnerability to targeted attacks.'
    },
    deepDive: [
      'Spectral graph theory links the Fiedler eigenvalue $\\lambda_2(L)$ directly to Cheeger’s inequality, bounding the worst-case bottleneck cut ratio separating a network in half.',
      'Buldyrev et al. proved interdependent coupled networks undergo abrupt *first-order* percolation collapses—leaving virtually no gradual warning before global fragmentation.'
    ],
    commonPitfall: 'Measuring infrastructure resilience solely by average node degree $\\langle k \\rangle$ while ignoring hub variance $\\langle k^2 \\rangle$, bottlenecks ($\\lambda_2$), and cross-layer dependencies.',
    frontier: 'Higher-order hypergraph and multilayer cascade modeling identifies hidden systemic choke points spanning finance, energy grids, and global semiconductor supply chains.'
  },
  'csys-23': {
    fromScratch: [
      'PID loops watch one dial and turn one knob. Modern rockets, power plants, and humanoid robots juggle dozens of coupled states simultaneously—**LQR** finds the mathematically best multi-variable tug balancing pinpoint accuracy against energy use.',
      'When physical walls, speed limits, or actuator caps exist, **Model Predictive Control (MPC)** looks a short horizon ahead every millisecond, plans the cleanest legal trajectory, executes step one, and instantly re-plans.'
    ],
    analogy: 'Driving a car smoothly isn’t reacting only when you drift onto the rumble strip—it’s scanning 100 meters ahead continuously while steering lightly (MPC).',
    workedExample: {
      title: 'LQR Cost Weight Intuition',
      setup: 'Scalar integrator $\\dot{x} = u$ with cost $J = \\int_0^\\infty (q x^2 + r u^2)\\,dt$.',
      steps: [
        'Solving the algebraic Riccati equation yields exact optimal gain $K = \\sqrt{q / r}$.',
        'Quadrupling error penalty $q$ doubles steering stiffness $K$.',
        'Quadrupling energy/actuator penalty $r$ halves steering stiffness $K$ smoothly.'
      ],
      result: 'Optimal gain depends purely on the *ratio* $\\sqrt{q/r}$ between tracking urgency and actuator cost.'
    },
    deepDive: [
      'Guaranteed LQR phase margin ($\\ge 60^\\circ$) and infinite upward gain margin vanish abruptly when paired with a Kalman observer (LQG)—demonstrating why Loop Transfer Recovery (LTR) or $H_\\infty$ synthesis is mandatory in flight control.',
      'Control Barrier Functions (CBFs) add linear inequality constraints inside fast quadratic-program MPC loops, guaranteeing formal forward invariance of safe operating envelopes even during agile maneuvers.'
    ],
    commonPitfall: 'Assuming high-gain aggressive tracking is always "better"—over-tuning $Q/R$ amplifies sensor noise, saturates actuators, and invites catastrophic fragility.',
    frontier: 'Learned physics-informed world models embedded inside differentiable MPC unlock agile real-time control of soft robots, fusion plasmas, and autonomous vehicles.'
  },
  'csys-24': {
    fromScratch: [
      'Optimizing a complex system to squeeze out every last percent of efficiency strips away spare capacity—making it **tightly coupled** and fragile. One unexpected bump snaps the whole chain instead of dying out quietly inside a local buffer.',
      'Elinor Ostrom revealed the resilient alternative: nested **polycentric governance**, where overlapping local monitors handle small disturbances organically instead of waiting on a slow central command.'
    ],
    analogy: 'A tightly scheduled airline fleet with zero backup planes looks ultra-efficient on spreadsheets—until one snowstorm grounds the entire network for three days.',
    workedExample: {
      title: 'Ergodicity Trap in a Repeated Coin Gamble',
      setup: 'Start with \\$100. Flip a fair coin: heads multiplies wealth by $1.5\\times$ ($+50\\%$); tails multiplies wealth by $0.6\\times$ ($-40\\%$).',
      steps: [
        'Ensemble average across 10,000 gamblers: $\\mathbb{E}[g] = 0.5(1.5) + 0.5(0.6) = 1.05$ ($+5\\%$ per flip!).',
        'One individual’s compound growth factor per pair of flips (1H, 1T): $1.5 \\times 0.6 = 0.90$ ($-10\\%$ every two flips!).',
        'Long-run geometric growth per flip: $\\sqrt{0.90} \\approx 0.949$ ($-5.1\\%$ per flip—inevitable ruin!).'
      ],
      result: 'A "positive expected value" game drives almost every single player broke over time due to non-ergodicity.'
    },
    deepDive: [
      'By Jensen’s inequality, concave payoff functions suffer disproportionately from volatility (loss aversion, ruin thresholds), while convex payoffs gain mathematically from bounded experimentation and optionality.',
      'Perrow’s matrix classifies technologies along two axes (linear vs. complex interactions; loose vs. tight coupling), highlighting why modularity and engineered firebreaks protect interdependent modern infrastructures.'
    ],
    commonPitfall: 'Maximizing short-run arithmetic ensemble averages while ignoring absorbing ruin barriers along individual time trajectories.',
    frontier: 'Networked stress-testing combines agent-based financial contagion with polycentric circuit-breaker design across climate, energy, and digital markets.'
  },
};
