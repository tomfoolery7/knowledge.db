import type { ChapterGuideMap } from '../depthHelper';

export const COMPLEX_SYSTEMS_GUIDES: ChapterGuideMap = {
  'csys-01': {
    fromScratch: [
      'How do you actually *measure* information—independently of whether a message is poetry, weather data, or a cat video? Claude Shannon realized in 1948 that information is simply **reduced surprise**: if I tell you the sun rose this morning, you learn almost nothing; if I tell you a rare solar eclipse is happening right now, you learn a lot!',
      'Shannon entropy measures the *average* number of yes/no questions (bits) needed to uncover an unknown outcome—which simultaneously sets the unbreakable mathematical limit on how tightly any file can ever be compressed without losing a single byte.'
    ],
    analogy: 'Think of 20 Questions: guessing a fair coin flip takes 1 question (1 bit of entropy). Guessing a 100-sided loaded die that lands on "1" 99% of the time takes far fewer questions on average if you ask "is it 1?" first.',
    workedExample: {
      title: 'Computing Entropy & Why Zip Files Shrink English Text',
      setup: 'Compare the Shannon entropy of a fair 4-sided die ($p = [0.25, 0.25, 0.25, 0.25]$) against a biased 4-symbol weather feed ($p = [0.5, 0.25, 0.125, 0.125]$).',
      steps: [
        'Use $H(X) = -\\sum p_i \\log_2 p_i$. Remember $-\\log_2(0.5) = 1$, $-\\log_2(0.25) = 2$, $-\\log_2(0.125) = 3$.',
        '**Fair die:** $H = 4 \\times (0.25 \\times 2) = 2.00\\text{ bits/symbol}$—every face needs a 2-bit code (`00, 01, 10, 11`).',
        '**Biased weather:** $H = 0.5(1) + 0.25(2) + 0.125(3) + 0.125(3) = 0.5 + 0.5 + 0.375 + 0.375 = 1.75\\text{ bits/symbol}$.',
        'Assign Huffman prefix-free codes (`0`, `10`, `110`, `111`): average length is $0.5(1) + 0.25(2) + 0.125(3) + 0.125(3) = 1.75\\text{ bits}$—hitting the Shannon limit dead-on!'
      ],
      result: 'Uneven probabilities save $0.25\\text{ bits/symbol}$ ($12.5\\%$ lossless compression); no lossless compressor on Earth can beat $1.75\\text{ bits/symbol}$.'
    },
    deepDive: [
      'By Shannon’s Source Coding Theorem, encoding $n$ i.i.d. symbols from source $X$ requires at least $n H(X)$ bits asymptotically, while typical-set encoding achieves $H(X) + \\varepsilon$. Notice entropy measures purely *syntactic* unpredictability—not semantic importance or truth; encrypted noise has *maximum* entropy yet zero human-readable meaning.',
      'Huffman coding is constrained to integer bit lengths per symbol (wasting up to $<1$ bit/symbol); modern compressors like *arithmetic coding* and *Asymmetric Numeral Systems* (ANS, used in Zstd) pack fractional bits seamlessly by mapping entire messages into sub-intervals of $[0, 1)$.'
    ],
    commonPitfall: 'Confusing Shannon entropy with "disorder." Entropy is strictly a function of a *probability distribution* over states (or microstates compatible with a macrostate in statistical physics)—a neatly shuffled deck and an ordered deck have the same probability if each permutation is equally likely.',
    frontier: 'Thermodynamic Landauer erasure links information directly to physics: erasing $1$ bit of entropy irreversibly dissipates at least $k_B T \\ln 2$ joules of heat!'
  },
  'csys-02': {
    fromScratch: [
      'Every real wire, radio wave, or scratched hard drive suffers from random static and bit-flips. Before 1948, engineers thought the only way to stop errors was to shout slower and slower—dropping data speed toward zero.',
      'Shannon shocked the world by proving the opposite: every noisy channel has a sharp speed limit called its **channel capacity** $C$. Below $C$, clever *error-correcting codes* can drive errors practically to **zero** without slowing to a crawl!'
    ],
    analogy: 'Imagine spelling a word aloud over a loud airplane radio using "Alpha, Bravo, Charlie" instead of bare "A, B, C"—adding smart redundancy lets the listener reconstruct the exact letter even when half the sound gets garbled.',
    workedExample: {
      title: 'How a Simple Hamming(7,4) Code Heals a Flipped Bit',
      setup: 'Send 4 data bits $[d_1, d_2, d_3, d_4] = [1, 0, 1, 1]$ across a wire that flips at most 1 bit.',
      steps: [
        'Add 3 overlapping even-parity check bits ($p_1, p_2, p_3$) covering distinct 3-bit groups: $p_1 = d_1\\oplus d_2\\oplus d_4 = 0$, $p_2 = d_1\\oplus d_3\\oplus d_4 = 1$, $p_3 = d_2\\oplus d_3\\oplus d_4 = 0$.',
        'Transmit 7-bit codeword `[p1, p2, d1, p3, d2, d3, d4]` = `0 1 1 0 0 1 1`.',
        'Suppose noise flips position 5 ($d_2: 0 \\to 1$): receiver gets `0 1 1 0 1 1 1`.',
        'Receiver recomputes the 3 parity checks: checks 1 and 3 fail while check 2 passes → binary syndrome `101` $= 5$! Flip bit 5 back—100% healed!'
      ],
      result: 'Three parity bits pinpoint and repair *any* single-bit flip in a 7-bit block with zero retransmission.'
    },
    deepDive: [
      'For the Additive White Gaussian Noise (AWGN) channel with bandwidth $B$ and signal-to-noise ratio $\\mathrm{SNR}$, Shannon–Hartley gives $C = B \\log_2(1 + \\mathrm{SNR})$. Notice bandwidth scales capacity linearly, whereas boosting transmit power helps only *logarithmically*—explaining why Wi-Fi and 5G crave wider spectrum slices.',
      'Shannon proved good random codes exist *non-constructively*; practical decoders needed five decades of algebra and graph theory to approach $C$: Reed–Solomon (CDs, QR codes, Voyager probes), Turbo codes, LDPC sparse bipartite graphs (Wi-Fi 6, 5G), and Polar codes (5G control channels).'
    ],
    commonPitfall: 'Thinking you can push past channel capacity $C$ simply by using a cleverer compression algorithm or AI denoiser. Compression cannot squeeze below source entropy $H$, and error correction cannot transmit reliably above $C$.',
    frontier: 'Quantum error correction (surface codes, qLDPC) faces a harder rule—measuring qubits collapses superpositions—requiring parity checks that detect errors without ever learning the stored quantum state.'
  },
  'csys-03': {
    fromScratch: [
      'Linear correlation only spots straight-line relationships—if $Y = X^2$, correlation says zero even when $Y$ depends 100% on $X$! *Mutual information* $I(X; Y)$ fixes that by measuring how much knowing $X$ shrinks your uncertainty about $Y$—capturing *any* relationship, straight, curved, or categorical.',
      '*KL divergence* $D_{\\mathrm{KL}}(P \\| Q)$ measures the "surprise penalty" you pay when you approximate the true distribution $P$ using a wrong model $Q$—making it the universal scorecard for compression and modern machine learning.'
    ],
    analogy: 'Imagine packing clothes for London using Tokyo’s weather forecast ($Q$) instead of London’s real weather ($P$). KL divergence counts the exact extra wasted suitcase bits/mistakes caused by trusting the wrong forecast.',
    workedExample: {
      title: 'Computing Mutual Information When Correlation Fails',
      setup: 'Let $X$ be uniform on $\\{-1, 0, +1\\}$ and let $Y = X^2$ (deterministic curve: $Y=1$ when $X=\\pm 1$, $Y=0$ when $X=0$).',
      steps: [
        'Check Pearson correlation: $\\mathrm{Cov}(X, Y) = \\mathbb{E}[X^3] - \\mathbb{E}[X]\\mathbb{E}[X^2] = 0 - 0 = 0$! Blindly misses the link.',
        'Compute entropy $H(Y)$: $P(Y=0) = 1/3$, $P(Y=1) = 2/3$, so $H(Y) = -\\frac{1}{3}\\log_2\\frac{1}{3} - \\frac{2}{3}\\log_2\\frac{2}{3} \\approx 0.918\\text{ bits}$.',
        'Compute conditional entropy $H(Y \\mid X)$: once you know $X$, $Y = X^2$ is 100% certain, so $H(Y \\mid X) = 0\\text{ bits}$.',
        'Mutual information: $I(X; Y) = H(Y) - H(Y \\mid X) = 0.918\\text{ bits} > 0$.'
      ],
      result: 'Correlation says $0$ (blind to symmetry), while mutual information catches the full $0.918\\text{ bits}$ of dependence!'
    },
    deepDive: [
      'KL divergence $D_{\\mathrm{KL}}(P \\| Q) = \\sum P(x)\\log\\frac{P(x)}{Q(x)} \\ge 0$ (Gibbs’ inequality) is *asymmetric*—$D_{\\mathrm{KL}}(P\\|Q) \\neq D_{\\mathrm{KL}}(Q\\|P)$! Minimizing *forward* KL (maximum likelihood / cross-entropy loss) forces $Q$ to cover all modes of $P$ (mean-seeking), whereas minimizing *reverse* KL (variational inference) forces $Q$ to hug a single sharp mode (mode-seeking).',
      'Rate–distortion theory generalizes lossless compression to lossy media (JPEG, MP3, neural autoencoders), trading bit rate $R = I(X;\\hat{X})$ against tolerable reconstruction error $D = \\mathbb{E}[d(X,\\hat{X})]$—the exact same curve traced by the Information Bottleneck principle in representation learning.'
    ],
    commonPitfall: 'Treating $D_{\\mathrm{KL}}$ as a true distance metric. It fails both symmetry and the triangle inequality; use Jensen–Shannon divergence or Wasserstein (earth-mover’s) distance when true metric geometry is needed.',
    frontier: 'Estimating mutual information accurately in high dimensions remains notoriously tricky due to sample bias, driving variational neural estimators (MINE, InfoNCE) in self-supervised AI.'
  },
  'csys-04': {
    fromScratch: [
      'People often confuse *how much is in the bank* (a **stock**) with *how fast money enters or leaves* (a **flow**). When income stops falling, debt doesn’t drop—it just stops growing *as fast*! Understanding stocks, flows, and time delays instantly clears up confusion in economics, climate, and public health.',
      'Delays between pulling a lever and seeing the result make systems overshoot wildly—just like turning the shower faucet too hot, getting scalded 5 seconds later, cranking it freezing, and oscillating endlessly.'
    ],
    analogy: 'Think of a bathtub: water level is the *stock*, the faucet is the *inflow*, the drain is the *outflow*. As long as inflow exceeds outflow—even if you turn the faucet halfway down—the water level **keeps rising**.',
    workedExample: {
      title: 'Why Cutting Emissions in Half Still Raises Atmospheric CO₂',
      setup: 'Suppose human inflow is $40\\text{ Gt CO}_2/\\text{yr}$ and natural ocean/land sinks remove $20\\text{ Gt/yr}$. Net rise is $+20\\text{ Gt/yr}$.',
      steps: [
        'Politicians cut emissions by $25\\%$ (from $40$ down to $30\\text{ Gt/yr}$).',
        'Compare inflow vs. outflow: $30 > 20$—net inflow is still **$+10\\text{ Gt/yr}$**!',
        'Atmospheric $\\text{CO}_2$ *stock* continues climbing year after year—only slower than before.',
        'To *stabilize* the stock at all, inflow must fall to match outflow ($20\\text{ Gt/yr}$ = "net zero"). To *lower* it, inflow must drop below outflow.'
      ],
      result: 'Stock-flow conservation explains why "stabilizing the flow" does *not* stabilize the stock—you must balance net flow to zero.'
    },
    deepDive: [
      'Every stock-flow diagram maps directly to an integral/differential equation: $S(t) = S(0) + \\int_0^t (\\mathrm{In}(u) - \\mathrm{Out}(u))\\,du$. Adding even one first-order material delay plus negative feedback turns a first-order system into a second-order oscillator capable of damped or exploding cycles—driving inventory "bullwhip effects" across global supply chains.',
      'Donella Meadows’s classic *Systems Archetypes*—Limits to Growth, Shifting the Burden, Tragedy of the Commons, Escalation, and Fixes That Fail—show how identical feedback wiring reproduces pathological dynamics across fisheries, corporate organizations, antibiotic resistance, and urban traffic (Braess’s paradox).'
    ],
    commonPitfall: '*Correlation thinking* applied to stocks and flows: intuitively assuming a stock rises/falls in lockstep with its inflow rather than integrating the gap (inflow − outflow)—a mistake even MIT STEM students reliably make on bathtub tests!',
    frontier: 'Digital twins and integrated assessment models couple thousands of nonlinear stock-flow variables with real-time telemetry to stress-test power grids, pandemics, and supply resilience.'
  },
  'csys-05': {
    fromScratch: [
      'Simple local rules repeated across many tiny agents often produce astonishing global behavior that appears *nowhere* inside any single rule: individual neurons don’t dream, individual ants don’t engineer air-conditioned mounds, and single water molecules aren’t "wet." That leap is **emergence**.',
      'A *cellular automaton* (like Conway’s Game of Life or Rule 110) puts simple on/off cells on a grid where each cell checks only its immediate neighbors—yet complex gliders, clocks, and full universal computers spring out spontaneously!'
    ],
    analogy: 'A traffic jam moving *backward* down a highway even after the original braking car drove away is an emergent wave: no single driver intends to build a backward wave, yet simple spacing rules create it automatically.',
    workedExample: {
      title: 'Tracing 1D Elementary Cellular Automaton Rule 30',
      setup: 'Binary $30 = 00011110_2$ maps the 8 three-cell neighborhoods (`111..000`) to next-step states `[0,0,0,1,1,1,1,0]`. Start with one `1` centered in zeros: `...0001000...`.',
      steps: [
        'Row 0: `0 0 0 1 0 0 0`.',
        'Row 1 (apply rule to each 3-cell window): `001 -> 1`, `010 -> 1`, `100 -> 1`, all else `0` → `0 0 1 1 1 0 0`.',
        'Row 2: `001->1, 011->1, 111->0, 110->0, 100->1` → `0 1 1 0 0 1 0`.',
        'Keep going: left edge forms a neat triangle while the right/center explodes into a non-repeating pseudorandom texture—used for decades inside Mathematica’s random-number generator!'
      ],
      result: 'Three lines of deterministic neighborhood rules yield behavior indistinguishable from randomness without any random input.'
    },
    deepDive: [
      'Stephen Wolfram classified 1D automata into four qualitative classes: I (uniform death), II (periodic stripes), III (chaotic noise, e.g. Rule 30), and IV ("edge of chaos," e.g. Rule 110—proven *Turing-complete* by Matthew Cook!).',
      'In statistical physics and complex networks, *phase transitions* occur sharply at critical parameters (percolation threshold $p_c$, Ising Curie temperature $T_c$): correlation length diverges to system size and macroscopic observables obey universal power-law critical exponents independent of microscopic details (*universality classes*, explained by Wilson’s Renormalization Group).'
    ],
    commonPitfall: 'Confusing *weak emergence* (surprising global patterns fully determined in principle by microscopic rules, just computationally irreducible to shortcut) with *strong emergence* (unproven claims of mysterious top-down magic violating underlying physics).',
    frontier: 'Causal emergence (Hoel) uses information theory to quantify when macro-scale coarse-grainings actually carry *higher* effective causal information than noisy micro-scale descriptions.'
  },
  'csys-06': {
    fromScratch: [
      'Top-down equation models often assume every person or molecule is an "average representative." *Agent-based modeling* (ABM) builds societies from the bottom up: simulate thousands of distinct virtual actors following simple individual rules, press play, and watch unexpected macro-patterns self-organize.',
      'Even super-mild individual preferences can create drastic group outcomes—famously demonstrated by Thomas Schelling’s neighborhood segregation model.'
    ],
    analogy: 'Starling murmurations swirling like a single fluid ghost across the dusk sky have no choreographer bird: every bird simply follows three tiny rules (stay close, match speed, avoid bumping) with its 7 nearest neighbors.',
    workedExample: {
      title: 'Schelling’s Mild-Preference Segregation Tipping Point',
      setup: 'Two groups (X and O) live randomly on a grid. Nobody *wants* total segregation—every agent is completely happy living in a mixed neighborhood as long as at least $33\\%$ (just 1 in 3!) of their neighbors match them.',
      steps: [
        'Start with a random $50/50$ checkerboard mix; roughly $15\\%$ of agents happen to fall below $33\\%$ same-group neighbors.',
        'Those few unhappy agents relocate to an empty spot that meets their mild $33\\%$ threshold.',
        'Their departure subtly drops the same-group fraction for the neighbors they *left behind*—pushing previously happy neighbors below $33\\%$!',
        'A domino cascade propagates until the entire city settles into **$>80\\%$ segregated clusters**, even though every single citizen preferred diversity!'
      ],
      result: 'Macro-scale outcomes cannot always be read off individual motives—mild local thresholds tip global patterns dramatically.'
    },
    deepDive: [
      'Self-organization occurs in open, far-from-equilibrium dissipative systems (Prigogine) where local positive feedback amplifies tiny fluctuations and long-range negative feedback stabilizes structure—producing Turing reaction–diffusion stripes (zebra/leopard coats), Bénard convection rolls, and stigmergic ant pheromone trails.',
      'ABMs excel at heterogeneity, spatial topology, and non-equilibrium transients where mean-field ODEs wash out critical variance. Their core scientific challenge is *equifinality* and validation: wildly different micro-rules can fit the same macro-plot, requiring pattern-oriented modeling across multiple simultaneous scales.'
    ],
    commonPitfall: 'Inferring human *intent* solely from a clean global pattern ("extreme segregation proves extreme preference") or assuming an agent simulation "proved" a real-world mechanism without empirical calibration against alternative micro-rules.',
    frontier: 'Differentiable ABMs and LLM-augmented social agents now blend classical mechanistic rules with learned behavioral policies for urban planning, epidemiology, and market stress-testing.'
  },
  'csys-07': {
    fromScratch: [
      'A feedback loop happens whenever a system’s output circles back to become its own next input. *Negative (balancing) feedback* fights change and keeps things steady—like a thermostat or your body keeping blood temperature near $37^\\circ\\text{C}$. *Positive (reinforcing) feedback* amplifies change—like microphone screech, compound interest, or a viral panic.',
      'W. Ross Ashby’s **Law of Requisite Variety** captures a brutal rule of real-world control: *"Only variety can absorb variety."* A controller must be able to respond in at least as many distinct ways as the disturbances hitting it!'
    ],
    analogy: 'Think of balancing a broomstick on your palm: your eyes sense tilt, your hand moves under the center of mass (negative feedback). If your hand can only move left/right at one slow speed, any gust wider than your repertoire knocks the broom straight down.',
    workedExample: {
      title: 'Why Thermostat Deadbands Prevent Endless Clicking',
      setup: 'A heater aims for $20^\\circ\\text{C}$. Compare zero deadband vs. a $\\pm 0.5^\\circ\\text{C}$ hysteresis band.',
      steps: [
        'With zero deadband, sensor noise bounces between $19.99^\\circ\\text{C}$ and $20.01^\\circ\\text{C}$—rapidly snapping the relay ON/OFF thousands of times an hour ("chattering") and destroying the hardware.',
        'Add a hysteresis deadband: turn heater **ON** only when temp drops below $19.5^\\circ\\text{C}$, and **OFF** only after temp rises above $20.5^\\circ\\text{C}$.',
        'Now temperature drifts smoothly between $19.5$ and $20.5^\\circ\\text{C}$ with only a few calm cycles per hour.',
        'Trade-off: wider deadband extends equipment life and saves peak switching energy, at the cost of slightly larger temperature swing.'
      ],
      result: 'Negative feedback paired with smart hysteresis achieves stable homeostasis without wear-out oscillation.'
    },
    deepDive: [
      'Cybernetics (Wiener, Ashby) proved information-theoretic bounds on regulation: in a disturbance channel $D \\to E$ regulated by controller $R$, residual entropy satisfies $H(E) \\ge H(D) - I(R; D)$ (Conant–Ashby Good Regulator Theorem: *"every good regulator of a system must be a model of that system"*).',
      'Living cells, ecosystems, and democratic checks-and-balances survive via *multi-timescale nested loops*—fast reactive balancing coupled with slow structural adaptation (second-order cybernetics / allostasis). When reinforcing loops outrun balancing loops without caps, systems hit runaway collapse or phase-flip into irreversible regime shifts.'
    ],
    commonPitfall: 'Labeling *positive feedback* "good" and *negative feedback* "bad." Positive means **amplifying** (tumor growth, bank runs, runaway warming are all positive feedback!); negative means **stabilizing** (blood sugar insulin control, immune restraint).',
    frontier: 'Cyber-physical AI safety applies Ashby’s variety law to ask how low-dimensional guardrails can reliably constrain high-dimensional autonomous agents operating in open environments.'
  },
  'csys-08': {
    fromScratch: [
      'How does cruise control keep your car locked at $65\\text{ mph}$ uphill and downhill without jerking your neck? Almost every industrial robot, drone, thermostat, and chemical plant runs on one remarkably simple trio: **PID control**.',
      'Calculate the error $e(t) = \\text{target} - \\text{actual}$. **P** (Proportional) pushes harder when error is big right now; **I** (Integral) fixes stubborn leftover drift accumulated from the past; **D** (Derivative) slams the brakes lightly when you’re rushing toward the target too fast!'
    ],
    analogy: 'P is steering proportional to how far you’re off the lane center; I notices a steady crosswind slowly pushing you right; D eases off the wheel as you swing back across the line so you don’t overshoot into the shoulder.',
    workedExample: {
      title: 'Tuning Out Steady-State Hill Drift With Integral Action',
      setup: 'A heater wants $20^\\circ\\text{C}$ while winter wind constantly steals heat equal to $u_{\\text{loss}} = 40\\%$ heater power. Pure proportional control uses $u = K_p e(t)$ with $K_p = 10\\%/\\text{deg}$.',
      steps: [
        'At equilibrium, heater output must match heat loss ($40\\%$).',
        'Solve $10 \\cdot e = 40 \\implies e = 4^\\circ\\text{C}$! Pure P control *gets stuck at $16^\\circ\\text{C}$ forever* because at $e=0$, output drops to zero!',
        'Add Integral term $K_i \\int e(t)\\,dt$: as long as any error persists, the integral grows steadily until output hits exactly $40\\%$.',
        'Once output reaches $40\\%$, temperature settles at **$20.0^\\circ\\text{C}$** with $e = 0$—zero steady-state error!'
      ],
      result: 'Integral action eliminates persistent disturbance offset—while Derivative damping prevents the overshoot caused by aggressive P + I gains.'
    },
    deepDive: [
      'Classical frequency-domain control analyzes open-loop transfer functions $L(s) = G(s)C(s)$ via Bode plots and Nyquist contours: *stability* requires poles of $1/(1+L(s))$ strictly in the left half-plane, while *gain margin* and *phase margin* quantify robustness to unmodeled delays ($e^{-s\\tau}$ adds fatal phase lag $-\\omega\\tau$!).',
      'Bode’s Sensitivity Integral ("waterbed effect") proves a universal conservation law: crushing error sensitivity in one frequency band inevitably *amplifies* sensitivity elsewhere! Modern state-space control extends PID to multi-input multi-output (MIMO) systems using LQR optimal control and Kalman observers (LQG)—though notice LQG lacks LQR’s guaranteed stability margins (Doyle’s famous 1978 counterexample).'
    ],
    commonPitfall: '*Integrator windup*: if an actuator saturates at 100% power while the error stays large, the I-term silently builds up to a giant value—causing catastrophic overshoot long after the target is finally crossed! Always clamp or back-calculate the integrator.',
    frontier: 'Model Predictive Control (MPC) solves constrained optimal trajectories online at every millisecond (used in SpaceX rocket landings and bipedal robots), increasingly fused with reinforcement learning for uncertain nonlinear dynamics.'
  },
  'csys-09': {
    fromScratch: [
      'Why is `0101010101010101` "simple" while a coin-flip string like `0110100111010010` is "complex"—even though both are 16 bits long and equally likely? **Kolmogorov complexity** $K(x)$ defines a string’s true complexity as the length of the **shortest computer program** that prints it out!',
      'This reveals why evolution and adaptation sit right in the middle: pure order (`0000...`) is boring and trivial; pure randomness is unpredictable chaos; true *effective complexity* (genomes, languages, living brains) holds rich regularities mixed with frozen historical accidents.'
    ],
    analogy: 'Think of the digits of $\\pi$: a trillion digits look completely random on a screen, yet a 10-line program generates *all* of them—so $\\pi$ has tiny Kolmogorov complexity despite looking wildly messy.',
    workedExample: {
      title: 'Why Most Strings Are Strictly Incompressible',
      setup: 'Prove no lossless compressor can shrink *every* $n$-bit string by even a single bit.',
      steps: [
        'Count all possible $n$-bit input files: exactly $2^n$ distinct strings.',
        'Count all possible shorter files of length $0, 1, \\dots, n-1$: $1 + 2 + 4 + \\dots + 2^{n-1} = 2^n - 1$.',
        'Even if you compress strictly shorter by $k = 10$ bits, only $2^{n-10} - 1 < 0.1\\%$ of all files can possibly fit!',
        'By the Pigeonhole Principle, **at least $99.9\\%$ of strings cannot shrink by even 10 bits**—they are Kolmogorov random.'
      ],
      result: 'Compression works in real life *only* because structured physical data occupies an infinitesimally tiny, compressible corner of all possible bitstrings.'
    },
    deepDive: [
      'Kolmogorov complexity $K(x)$ is invariant up to an additive constant across universal Turing machines (Invariance Theorem), yet **uncomputable** by reduction to the Halting Problem (and Berry’s paradox). Charles Bennett’s *Logical Depth* separates genuinely complex evolved artifacts from random noise by measuring the *runtime* required by the shortest program to produce $x$—DNA and ecosystems are deeply structured, whereas white noise is shallow.',
      'In evolutionary adaptation, *Minimum Description Length* (MDL) balances model complexity against data residual ($L(H) + L(D \\mid H)$), preventing overfitting cleanly while connecting biological evolution, Bayesian Occam’s razor, and compression-based generalization.'
    ],
    commonPitfall: 'Using file size (or Shannon entropy alone) as a synonym for "biological/structural complexity." A box of pure random gas has maximal entropy yet minimal *logical depth* and zero adaptive organization.',
    frontier: 'Assembly Theory and Algorithmic Thermodynamics attempt to measure causal selection history directly in molecular mass spectra—offering biosignature detectors for searching life beyond Earth.'
  },
  'csys-10': {
    fromScratch: [
      'In a *linear* system, doubling your push doubles the output and parts add cleanly together. Real life is *nonlinear*: thresholds snap, tipping points flip, and small pushes suddenly reshape the whole landscape.',
      'Picture a marble rolling across a hilly bowl (*phase space*): the valley bottoms where it settles are **attractors** (steady points, repeating limit-cycle loops, or chaotic webs). Slowly turning one knob (like nutrient inflow or stress) can suddenly flatten a valley and dump the marble into a totally new regime—a **bifurcation**!'
    ],
    analogy: 'Bend a plastic ruler inward gently: it bows slightly and springs back smoothly. Cross one critical load threshold and it *snaps* violently into a curved buckled state (a pitchfork bifurcation).',
    workedExample: {
      title: 'Tracing Period-Doubling in the Logistic Map',
      setup: 'Iterate the tiny population rule $x_{n+1} = r x_n (1 - x_n)$ starting at $x_0 = 0.5$ for growth rates $r = 2.5$ vs. $r = 3.2$.',
      steps: [
        'Find fixed points where $x^* = r x^*(1 - x^*) \\implies x^* = 1 - 1/r$ (for $r > 1$).',
        'At **$r = 2.5$**: $x^* = 0.6$. Slope $|f\'(x^*)| = |r(1-2x^*)| = |2 - r| = 0.5 < 1$, so $0.5 \\to 0.625 \\to 0.586 \\to 0.606 \\to 0.6$ (smoothly attracts to steady point!).',
        'At **$r = 3.2$**: $|2 - 3.2| = 1.2 > 1$—the fixed point turns *unstable*! Trajectory bounces: $0.5 \\to 0.8 \\to 0.512 \\to 0.7995 \\to 0.5129 \\to 0.7994$!',
        'The population permanently oscillates in a stable **2-cycle** ($\\approx 0.513 \\leftrightarrow 0.799$). Keep turning $r$ up past $3.45, 3.54, 3.57$ and it doubles $4 \\to 8 \\to 16 \\to \\mathbf{chaos}$!'
      ],
      result: 'One single quadratic line generates equilibria, cycles, cascades of bifurcations, and full chaos—all controlled by a single knob $r$.'
    },
    deepDive: [
      'Local bifurcations come in canonical normal forms: *saddle-node* (two equilibria collide and vanish—causing irreversible tipping points + **hysteresis**), *transcritical* (stability swap), *pitchfork* (symmetry breaking), and *Hopf* (fixed point births a limit cycle, e.g. heartbeats and predator–prey oscillations).',
      'Mitchell Feigenbaum discovered astonishing *universality* in period-doubling cascades: the ratio between consecutive bifurcation intervals converges to $\\delta \\approx 4.6692\\dots$ for *every* smooth unimodal map with a quadratic maximum—explained by renormalization scaling identical to physical phase transitions!'
    ],
    commonPitfall: 'Assuming you can undo a tipping point simply by dialing the parameter back to where the collapse happened. Under *hysteresis*, once a lake shifts from clear to algal or an ice sheet melts, you must push the control knob *far* past the original threshold to flip it back!',
    frontier: 'Early-warning signals of tipping points ("critical slowing down": rising autocorrelation and variance as valley curvature flattens) are actively tested across climate, ecology, and epilepsy prediction.'
  },
  'csys-11': {
    fromScratch: [
      'Chaos does **not** mean randomness—it means **100% deterministic rules** with extreme sensitivity to tiny starting differences (*the butterfly effect*). Even if you know the exact equation with zero noise, rounding your starting measurement by $0.0000001$ doubles the error every few ticks until your forecast is useless.',
      'The **Lyapunov exponent** ($\\lambda$) times how fast that error explodes: if $\\lambda > 0$, two nearly identical trajectories peel apart exponentially ($e^{\\lambda t}$), placing a hard practical horizon on predicting weather past ~10–14 days!'
    ],
    analogy: 'Think of stretching and folding taffy on a baker’s hook: two sesame seeds placed a millimeter apart stretch across the whole table, fold back together, and stretch again—after 10 folds they could be *anywhere*, even though every fold followed exact geometry.',
    workedExample: {
      title: 'Why Rounding Ruins Weather-Style Prediction Horizons',
      setup: 'A chaotic system has Lyapunov exponent $\\lambda = 0.7\\text{ day}^{-1}$ (error doubles every $\\ln 2 / 0.7 \\approx 1\\text{ day}$). Your starting sensors improve **$1{,}000\\times$** (from error $10^{-3}$ down to $10^{-6}$). How many extra days of forecast do you buy?',
      steps: [
        'Forecast fails when error hits $\\Delta(t) = \\Delta_0 e^{\\lambda t} \\approx 1$.',
        'Solve for prediction horizon: $T = \\frac{1}{\\lambda}\\ln(1/\\Delta_0)$.',
        'Old horizon ($\\Delta_0 = 10^{-3}$): $T_1 = \\frac{\\ln(10^3)}{0.7} = \\frac{6.91}{0.7} \\approx 9.9\\text{ days}$.',
        'New horizon ($\\Delta_0 = 10^{-6}$, **$1{,}000\\times$ better instruments!**): $T_2 = \\frac{\\ln(10^6)}{0.7} = \\frac{13.82}{0.7} \\approx 19.7\\text{ days}$.'
      ],
      result: 'Improving measurement precision by **$1{,}000\\times$ only buys ~10 extra days**—exponential divergence hits logarithmic returns!'
    },
    deepDive: [
      'A *strange attractor* (like Edward Lorenz’s butterfly-shaped 3-variable atmospheric convection system) stays strictly bounded in finite volume yet stretches locally ($\\lambda_1 > 0$) while contracting overall volume (dissipative flow, $\\sum \\lambda_i < 0$). That stretch-and-fold geometry produces **fractal** cross-sections with non-integer Hausdorff/box-counting dimension (e.g., $\\approx 2.06$ for Lorenz; $\\frac{\\ln 2}{\\ln 3} \\approx 0.631$ for the Cantor set).',
      'Crucially, chaos does *not* make statistics impossible: invariant probability measures (SRB measures) on the attractor remain remarkably stable—explaining why **climate** (long-run attractor statistics) is far more predictable than specific day-by-day **weather** (individual trajectory position)!'
    ],
    commonPitfall: 'Saying "weather is chaotic, so climate can’t be predicted." Chaos destroys point-by-point trajectories after ~2 weeks while preserving global energy constraints and ensemble distributions over decades.',
    frontier: 'Ensemble forecasting, reservoir computing, and AI weather surrogates (GraphCast, GenCast) learn nonlinear atmospheric evolution efficiently while still honoring fundamental Lyapunov error-growth bounds.'
  },
  'csys-12': {
    fromScratch: [
      'Not all networks look like clean uniform spiderwebs. Real networks—airports, Instagram, proteins, power grids—combine two surprising patterns: **small-world** shortcuts ("six degrees of separation") and **scale-free hubs** (a handful of giant airports handling 1,000 flights while tiny towns handle 2).',
      'That hub-and-spoke shape creates a stark trade-off: **robust to random accidents** (close 50 random tiny airports and flights still flow), yet **fragile to targeted attacks** (knock out Atlanta, Chicago, and Heathrow and the whole grid fractures!).'
    ],
    analogy: 'Think of the internet vs. a neat grid of streets: deleting random back-alley roads rarely blocks your commute, while cutting three major highway interchanges gridlocks an entire metro region instantly.',
    workedExample: {
      title: 'Why Your Friends Usually Have More Friends Than You Do',
      setup: 'The *Friendship Paradox* on a tiny star-like network: hub **A** has 4 friends (B, C, D, E), while B, C, D, E each have only 1 friend (A).',
      steps: [
        'Average friends per person: $(4 + 1 + 1 + 1 + 1)/5 = 8/5 = \\mathbf{1.6}$.',
        'Now ask every person to average the friend-counts of *their own friends*: A’s friends average $1.0$, while B, C, D, and E’s lone friend (A) has $4.0$!',
        'Average neighbor-degree across all 5 people: $(1 + 4 + 4 + 4 + 4)/5 = 17/5 = \\mathbf{3.4}$—more than double $1.6$!',
        'Mathematically, hubs get counted *multiple times* (proportional to $k^2$), so $\\langle k_{\\text{nn}}\\rangle = \\frac{\\langle k^2\\rangle}{\\langle k\\rangle} = \\langle k\\rangle + \\frac{\\mathrm{Var}(k)}{\\langle k\\rangle} \\ge \\langle k\\rangle$.'
      ],
      result: 'By sampling random *friends* instead of random people, health agencies spot flu outbreaks weeks earlier—because hubs catch contagions first!'
    },
    deepDive: [
      'Watts–Strogatz graphs show adding just a tiny fraction of random rewiring shortcuts collapses path length from $O(N)$ to $O(\\log N)$ while keeping high clustering triangles. Barabási–Albert preferential attachment generates degree distributions $P(k) \\sim k^{-\\gamma}$ ($\\gamma \\approx 3$), driving epidemic thresholds $R_0^c = \\langle k\\rangle / \\langle k^2\\rangle \\to 0$ when variance diverges—meaning diseases spread easily in heavy-tailed contact networks!',
      'Be skeptical of naive power-law fitting: Clauset–Shalizi–Newman showed many empirical "scale-free" claims fit log-normal or truncated distributions equally well. Meanwhile, *percolation* and *cascade* models (Watts threshold model) explain systemic financial contagion and cascading blackouts when node failures redistribute loads across finite-capacity links.'
    ],
    commonPitfall: 'Confusing *degree centrality* (most direct neighbors) with *betweenness centrality* (sitting on the most shortest-path bridges). A quiet bridge node with only 2 links connecting two massive communities can control more flow than a busy hub inside one cluster.',
    frontier: 'Hypergraphs, multilayer interdependent networks (power + telecom coupling), and spectral graph neural networks capture real-world cascades that simple single-layer pairwise graphs miss.'
  }
};
