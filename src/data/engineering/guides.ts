import type { ChapterGuideMap } from '../depthHelper';

export const ENGINEERING_GUIDES: ChapterGuideMap = {
  'eng-01': {
    fromScratch: [
      'Science asks *"How does nature work?"* **Engineering** asks *"Given real-world budgets, messy materials, safety limits, and unpredictable users, how do we build something that reliably works?"*',
      'Because material strengths vary, bolts loosen, and trucks overload, engineers never design bridges to hold *barely* the expected weight—they build in a deliberate buffer called the **Factor of Safety (FoS)**, balancing safety against weight, cost, and energy.'
    ],
    analogy: 'Think of packing extra water for a desert hike: if you expect to drink 2 liters, carrying 2.01 liters risks disaster on a hot day—carrying 4 liters gives a Factor of Safety of **2.0**.',
    workedExample: {
      title: 'Sizing a Suspension Cable With Factor of Safety',
      setup: 'An elevator car + passengers weighs at most $20\\text{ kN}$. Steel wire breaks at ultimate stress $\\sigma_u = 1{,}000\\text{ MPa}$. Design with generous elevator $\\mathrm{FoS} = 10$.',
      steps: [
        'Allowable working stress: $\\sigma_{\\text{allow}} = \\sigma_u / \\mathrm{FoS} = 1000 / 10 = \\mathbf{100\\text{ MPa}}$ ($100\\text{ N/mm}^2$).',
        'Required cross-sectional area: $A = F / \\sigma_{\\text{allow}} = 20{,}000\\text{ N} / 100\\text{ N/mm}^2 = \\mathbf{200\\text{ mm}^2}$.',
        'Cable diameter: $d = \\sqrt{4A/\\pi} = \\sqrt{800/3.1416} \\approx \\mathbf{16\\text{ mm}}$.',
        'Compare aerospace (strict weight limit): planes use $\\mathrm{FoS} \\approx 1.5$ paired with obsessive testing and scheduled inspections.'
      ],
      result: 'Higher uncertainty or catastrophic failure consequences demand bigger FoS; tighter verification lets weight-critical systems trim excess margin safely.'
    },
    deepDive: [
      'Modern design relies on **digital modeling & sensitivity analysis** (free-body diagrams, CAD/FEA, systems engineering V-model) paired with *failure mode and effects analysis (FMEA)*. Notice the difference between *redundancy* (parallel backup paths—fail-operational) and *fail-safe* design (shutting down harmlessly, like elevator drum brakes engaging automatically when cables go slack).',
      'Watch **dimensional analysis** (Buckingham $\\Pi$ theorem): matching units catches formula bugs immediately and lets tiny wind-tunnel models predict full-size airplane drag accurately via matching Reynolds/Mach numbers.'
    ],
    commonPitfall: 'Optimizing a component locally while ignoring **systems integration**—making a rocket engine 5% lighter only to shift vibration frequency into resonance with the fuel tank.',
    frontier: 'Generative topology optimization and digital twins pair AI search with physics solvers to sculpt organic lightweight parts fabricated via metal 3D printing.'
  },
  'eng-02': {
    fromScratch: [
      'Pull on a rubber band or hang from a steel beam and it fights back internally. Engineers normalize that push into two clean numbers independent of part size: **stress** ($\\sigma = F/A$, force spread per square meter) and **strain** ($\\varepsilon = \\Delta L/L$, fractional stretch).',
      'Stretch gently and the part springs straight back (*elastic region*, slope = **Young’s modulus $E$**—stiffness). Pull past the **yield strength** and metal bends permanently (*plastic deformation*) before eventually snapping at ultimate strength.'
    ],
    analogy: 'Think of a paperclip: bend it 5° and it snaps right back flat (elastic); bend it 90° and it stays bent (plastic yield); wiggle it back and forth 10 times and it snaps (**fatigue**).',
    workedExample: {
      title: 'Why I-Beams Carry Huge Loads With Minimal Steel',
      setup: 'A horizontal floor beam bends downward: top edge **compresses**, bottom edge **stretches**, and the exact dead-center **neutral axis carries ZERO stress.**',
      steps: [
        'Bending stress scales linearly with distance $y$ from the center: $\\sigma = \\frac{My}{I}$.',
        'Area moment of inertia $I = \\int y^2\\,dA$ weights material by **$y^2$**—putting metal far from the middle multiplies stiffness massively.',
        'Doubling a beam’s height ($h \\to 2h$) increases bending stiffness **$8\\times$** ($2^3$) for only $2\\times$ the weight.',
        'Therefore an **I-beam** packs thick top/bottom flanges for bending strength while shaving unnecessary middle material down to a thin web resisting shear.'
      ],
      result: 'Shape beats raw mass: intelligent cross-sections cut steel cost and weight dramatically.'
    },
    deepDive: [
      'Real structures fail most often **not** from one giant static overload, but from **fatigue** (millions of tiny stress cycles growing microscopic cracks from sharp corners—remember the square windows on early Comet jetliners) and **buckling** (slender columns collapsing sideways instantaneously under compression at Euler critical load $P_{\\text{cr}} = \\pi^2 EI / (KL)^2$).',
      'In 3D multiaxial loading, engineers combine normal and shear stresses via **Mohr’s circle** and predict ductile metal yielding using *von Mises yield criterion*.'
    ],
    commonPitfall: 'Confusing **stiffness** ($E$, how much it resists flexing) with **strength** ($\\sigma_y$, how much load before permanently bending/breaking). Glass is stiffer than aluminum, yet brittle glass fractures without plastic warning.',
    frontier: 'Composite carbon-fiber laminates and architected metamaterials tailor directional stiffness-to-weight ratios far beyond isotropic metals.'
  },
  'eng-03': {
    fromScratch: [
      'Statics keeps bridges and frames in equilibrium; **dynamics** predicts how engines, vehicle suspensions, drones, and tall towers *accelerate, oscillate, and dissipate energy* over time under changing loads.',
      'Every elastic structure possesses natural frequencies at which stored kinetic and potential energy trade back and forth effortlessly. Pushing a swing at the wrong rhythm yields small motion, while pushing in phase with its natural frequency causes amplitude to build rapidly (**resonance**). Engineers either separate operating speeds from natural frequencies or introduce **damping** (such as hydraulic shock absorbers) to convert mechanical vibration safely into low-grade heat.'
    ],
    analogy: 'Springs store bounce energy and dampers bleed it away. Without dampers, a car hitting a single pothole would continue oscillating vertically for blocks; with tuned damping, the chassis settles cleanly in one cycle.',
    workedExample: {
      title: 'Computing Natural Frequency and Isolation Regime for a Rotating Drum',
      setup: 'A spinning washing-machine drum ($m = 20\\text{ kg}$) rests on suspension springs with combined stiffness $k = 20{,}000\\text{ N/m}$. Identify its resonance speed and safe operating regime.',
      steps: [
        'Compute the undamped natural angular frequency: $\\omega_n = \\sqrt{k/m} = \\sqrt{20{,}000 / 20} = \\sqrt{1{,}000} \\approx \\mathbf{31.6\\text{ rad/s}}$.',
        'Convert radians per second to cycles per second (Hz): $f_n = \\omega_n / (2\\pi) \\approx \\mathbf{5.03\\text{ Hz}}$.',
        'Convert Hz to revolutions per minute: $5.03 \\times 60 \\approx \\mathbf{302\\text{ RPM}}$. Peak unbalance shaking occurs right around this speed.',
        'Apply the vibration-isolation rule: transmissibility drops below $1$ only when the driving frequency exceeds $\\sqrt{2}\\,f_n \\approx \\mathbf{427\\text{ RPM}}$. Spin cycles therefore accelerate quickly through $302\\text{ RPM}$ and operate smoothly around $1{,}200\\text{ RPM}$ ($r = f/f_n \\approx 4$).'
      ],
      result: 'Operating far below $f_n$ (stiff mount) or well above $\\sqrt{2}\\,f_n$ (soft isolated mount) protects both the machine and the floor from resonant amplification.'
    },
    deepDive: [
      'The canonical single-degree-of-freedom oscillator obeys $m\\ddot{x} + c\\dot{x} + kx = F_0\\cos(\\omega t)$. Its dimensionless **damping ratio** $\\zeta = c / (2\\sqrt{km})$ governs free-decay behavior: *underdamped* ($\\zeta < 1$, rings down sinusoidally), *critically damped* ($\\zeta = 1$, fastest return to equilibrium with zero overshoot), and *overdamped* ($\\zeta > 1$, slow non-oscillatory decay). At resonance ($\\omega = \\omega_n$), steady-state amplitude equals static deflection divided by $2\\zeta$—explaining why lightly damped steel structures experience severe magnification.',
      'Multi-degree-of-freedom systems decompose into orthogonal **normal modes** obtained as eigenvalues and eigenvectors of $M^{-1}K$. Large structures like Taipei 101 couple a secondary $660$-ton **tuned mass damper** pendulum to the tower’s fundamental sway mode, shifting energy out of phase with typhoon gusts and reducing peak acceleration by roughly $40\\%$.'
    ],
    commonPitfall: 'Adding stiffness indiscriminately to quiet a vibrating machine mount. Raising $k$ raises $\\omega_n = \\sqrt{k/m}$; if the machine originally ran safely *above* resonance, stiffening the mount can push $\\omega_n$ directly onto the operating RPM and make vibration substantially worse.',
    frontier: 'Active piezoelectric vibration cancellation, magnetorheological adaptive dampers, and nonlinear energy sinks suppress broadband vibration inside extreme-ultraviolet lithography tools and quiet electric vehicle cabins.'
  },
  'eng-04': {
    fromScratch: [
      'Every car engine, refrigerator, jet turbine, and CPU cooling fan moves energy in two linked languages: **fluid flow** (pumps, drag, pipes) and **heat transfer**—always traveling down three paths: **conduction** (touching a hot pan handle), **convection** (moving air/water carrying warmth), and **radiation** (glowing infrared across vacuum, like sunlight).',
      'Heat exchangers, insulation, and radiators simply maximize—or block—those three pathways carefully.'
    ],
    analogy: 'Compare cooling a laptop chip to draining a hot crowd from a room: copper heat pipes spread heat sideways (*conduction*), spinning fans haul warm air out (*convection*), and vacuum thermoses stop *all three* with double walls, zero air, and mirrored silver glass.',
    workedExample: {
      title: 'Why Wind Chill & Pipe Diameter Dominate Drag & Cooling',
      setup: 'Double a car’s highway speed from $50\\text{ km/h}$ to $100\\text{ km/h}$. How much harder does aerodynamic drag fight the engine—and how much more **power** does it burn?',
      steps: [
        'Drag force scales with velocity **squared**: $F_D = \\frac{1}{2}\\rho C_D A v^2$.',
        'Doubling speed multiplies drag force by $2^2 = \\mathbf{4\\times}$.',
        'Required **power** is force times speed ($P = F_D v \\propto \\mathbf{v^3}$).',
        'Doubling speed multiplies aerodynamic power burn by $2^3 = \\mathbf{8\\times}$—explaining why highway EV range drops steeply at 80 mph vs. 55 mph.'
      ],
      result: 'Cubic drag power ($v^3$) explains why streamlining and moderate cruise speeds save vast fuel.'
    },
    deepDive: [
      'Dimensionless numbers unify messy fluid/heat scaling: **Reynolds** ($\\mathrm{Re}$: inertia/viscosity), **Prandtl** ($\\mathrm{Pr}$: momentum/thermal diffusivity), **Nusselt** ($\\mathrm{Nu}$: convective/conductive heat rate), and **Mach** ($\\mathrm{Ma}$: speed/sound speed). Notice pipe friction head loss (Darcy–Weisbach) explodes as $1/D^5$ for fixed flow rate—explaining why modest pipe widening slashes pumping bills.',
      'Power cycles (Brayton gas turbine, Rankine steam, Otto/Diesel) fight Carnot limits, while heat pumps cleverly *move* heat rather than burning fuel—achieving Coefficients of Performance ($\\mathrm{COP}$) of $3$–$5\\times$ (>300% apparent efficiency).'
    ],
    commonPitfall: 'Saying "metal feels colder than wood in the same room because metal is at a lower temperature." Both sit at identical room temperature—metal’s **high thermal conductivity** simply yanks heat out of your finger far faster.',
    frontier: 'Direct-to-chip two-phase liquid cooling and microchannel cold plates now manage $>1{,}000\\text{ W}$ AI accelerator racks that conventional air fans can no longer cool.'
  },
  'eng-05': {
    fromScratch: [
      'Every airplane balances **four forces**: **Lift** (up) vs. **Weight** (down), and **Thrust** (forward) vs. **Drag** (backward). At steady cruise, opposite pairs cancel cleanly.',
      'Rockets face a uniquely brutal penalty: to carry fuel to lift later fuel, mass grows **exponentially** (*Tsiolkovsky’s rocket equation*). That is why a SpaceX or Saturn V rocket is ~**90% fuel**, ~6% tank/engines, and barely **~2–4% actual payload**.'
    ],
    analogy: 'Try driving across a desert with no gas stations: carrying extra fuel for the last 500 miles forces you to buy a bigger truck, burning *even more* fuel just to haul that extra fuel—until stages drop empty tanks behind.',
    workedExample: {
      title: 'Why Reaching Orbit Needs Staging (Rocket Equation)',
      setup: 'Use $\\Delta v = I_{\\text{sp}} g_0 \\ln(m_0 / m_f)$. Low-Earth orbit takes $\\Delta v \\approx 9{,}300\\text{ m/s}$ using RP-1/LOX exhaust ($v_e = I_{\\text{sp}}g_0 \\approx 3{,}000\\text{ m/s}$).',
      steps: [
        'Solve for required mass ratio: $\\ln(m_0/m_f) = 9300 / 3000 = 3.1$.',
        'Exponentiate: $m_0 / m_f = e^{3.1} \\approx \\mathbf{22.2}$.',
        'That means **95.5% of the entire rocket at liftoff** must be propellant, leaving just **4.5%** for tanks, engines, guidance, *and* satellite combined.',
        '**Staging** dumps empty heavy lower tanks halfway up—restarting the ratio cleanly so upper stages soar effortlessly into orbit.'
      ],
      result: 'Logarithmic rocket scaling makes single-stage-to-orbit brutally tight, whereas 2-stage rockets work reliably every week.'
    },
    deepDive: [
      'Aerodynamicists split *induced drag* (vortices from lift, falling at high speed—favoring long slender wings on gliders/airliners) against *parasitic/wave drag* (rising with $v^2$ and exploding past Mach 1—favoring swept delta wings and area-ruling).',
      'Orbital velocity ($\\sim 7.8\\text{ km/s}$ in LEO) matters vastly more than altitude ($400\\text{ km}$ is just a short drive straight up—orbit means **falling around Earth sideways fast enough to miss the ground**).'
    ],
    commonPitfall: 'Thinking astronauts float in the space station because "there is no gravity in space." Gravity at 400 km is still **~90% as strong** as on your couch—they float purely because they and the station are in continuous **sideways free-fall**.',
    frontier: 'Fully reusable methane-fueled heavy-lift architectures and electric ion/Hall thrusters (tiny thrust, massive $I_{\\text{sp}} > 3{,}000\\text{ s}$) slash cost per kilogram to orbit and deep space.'
  },
  'eng-06': {
    fromScratch: [
      'Electrical engineers sculpt currents using just two families of parts: **passive** (resistors limit flow, capacitors store brief charge, inductors oppose sudden jumps) and **active** (diodes act like one-way valves; **transistors** act like microscopic electronic faucets where a tiny input signal controls a huge output stream).',
      'Run a transistor halfway open and you get an **amplifier** (analog audio/radio); slam it strictly **fully open or fully closed** and you get a **digital 1/0 logic switch**—packing *tens of billions* onto one thumbnail chip.'
    ],
    analogy: 'Think of a water valve where twisting a tiny thumb-dial effortlessly opens or shuts a roaring firehose—that leverage (**gain**) lets fragile radio whispers drive concert speakers and run CPUs.',
    workedExample: {
      title: 'Why an RC Low-Pass Filter Cleans High-Frequency Static',
      setup: 'Pair resistor $R = 10\\text{ k}\\Omega$ with capacitor $C = 15.9\\text{ nF}$ in series, measuring output across $C$.',
      steps: [
        'Cutoff frequency: $f_c = \\frac{1}{2\\pi RC} = \\frac{1}{2\\pi(10^4)(1.59 \\times 10^{-8})} \\approx \\mathbf{1{,}000\\text{ Hz}}$ ($1\\text{ kHz}$).',
        'Slow bass signals ($100\\text{ Hz} \\ll f_c$): capacitor has plenty of time to charge/discharge $\\to$ **passes through cleanly.**',
        'Fast hiss/static ($100\\text{ kHz} \\gg f_c$): capacitor acts like a short circuit to ground $\\to$ **shunted away and silenced** (dropping $-20\\text{ dB/decade}$).',
        'Swap $R$ and $C$ positions to flip it into a **high-pass filter** blocking DC drift.'
      ],
      result: 'One resistor plus one capacitor separates voice from static passively—the seed of all analog/RF filtering.'
    },
    deepDive: [
      '**Op-amps** simplify analog design through negative-feedback golden rules (input currents $\\approx 0$, inverting & non-inverting pins equalized), delivering precise amplifiers, integrators, and active filters. In digital CMOS, dynamic power burns as $P = \\alpha C V^2 f$—explaining why trimming supply voltage $V$ from $5\\text{ V}$ to $0.7\\text{ V}$ slashed chip heat by **$50\\times$**.',
      'At high GHz speeds, copper circuit-board traces stop being ideal wires and become *transmission lines*—needing controlled $50\\text{ }\\Omega$ impedance matching to prevent signal reflections.'
    ],
    commonPitfall: 'Connecting an LED directly to a 5V pin with zero current-limiting resistor—diodes draw runaway current exponentially past forward voltage ($\\sim 2\\text{ V}$) and pop instantly.',
    frontier: 'Wide-bandgap semiconductors (**SiC** and **GaN**) handle higher voltages and faster switching with tiny waste heat—transforming EV inverters, solar converters, and compact chargers.'
  },
  'eng-07': {
    fromScratch: [
      'Real sound, radio, and heartbeat voltages vary smoothly forever (*analog*). To handle them inside computers, **Digital Signal Processing (DSP)** snaps quick photos of height at regular ticks (**sampling**) and rounds each height into binary numbers (**quantization**).',
      'How fast must you snap photos to lose *zero* detail? The striking **Nyquist–Shannon theorem** proves you just need to sample strictly faster than **twice the highest frequency** in the signal. Human ears top out at $20\\text{ kHz}$—so CD audio samples cleanly at **$44.1\\text{ kHz}$**.'
    ],
    analogy: 'Watch spinning car wheels in a movie looking like they roll *backward*—that is **aliasing**: the camera snapped frames too slowly compared to spoke speed, inventing a fake low-frequency illusion.',
    workedExample: {
      title: 'Spotting Aliasing on a Sampled Audio Tone',
      setup: 'A clean $8\\text{ kHz}$ whistle is sampled at just $f_s = 10\\text{ kHz}$ (below Nyquist requirement $2 \\times 8 = 16\\text{ kHz}$) with no anti-alias filter.',
      steps: [
        'Nyquist frequency (top faithful frequency): $f_s / 2 = \\mathbf{5\\text{ kHz}}$.',
        'Our $8\\text{ kHz}$ tone sits $3\\text{ kHz}$ *above* $5\\text{ kHz}$—so it folds straight backward across the mirror: $|10 - 8| = \\mathbf{2\\text{ kHz}}$.',
        'Playback creates a brand-new fake **$2\\text{ kHz}$ ghost whistle** indistinguishable from real audio.',
        'Always place an analog **anti-aliasing low-pass filter** *before* the ADC chip.'
      ],
      result: 'Once aliasing sneaks into digital samples, no software can tell a ghost tone from a real tone.'
    },
    deepDive: [
      'Linear Time-Invariant (LTI) systems are completely characterized by their **impulse response $h[n]$**: output equals convolution $x * h$ in time, or simple pointwise multiplication $X(\\omega)H(\\omega)$ in frequency. **FIR** filters guarantee unconditional stability and exact *linear phase* (zero waveform distortion), while **IIR** filters match sharp cutoffs with far fewer multiplies via feedback poles (requiring careful pole stability inside the unit circle).',
      'Note quantization noise drops ~**$6\\text{ dB}$ per extra bit** of resolution ($16\\text{-bit CD} \\approx 96\\text{ dB}$ dynamic range).'
    ],
    commonPitfall: 'Applying zero-padded FFT to a chopped signal without a smooth **window function** (Hann/Hamming). Sharp chop edges smear a clean sine spike into fake side-lobe ripples (*spectral leakage*).',
    frontier: 'Neural audio codecs, real-time beamforming microphone arrays, and compressed sensing push clarity and latency far below classical linear limits.'
  },
  'eng-08': {
    fromScratch: [
      'An electric grid is the largest synchronized machine ever built: **at every single second**, total electricity *generated* must equal total electricity *used*—zero giant warehouse sits quietly buffering it (until modern batteries). If supply lags demand, the grid’s $60\\text{ Hz}$ (or $50\\text{ Hz}$) heartbeat slows down and generators trip offline in cascading blackouts.',
      'Meanwhile, **telecommunications** packs voices, texts, and 4K video onto shared airwaves and glass fibers without callers scrambling each other—splitting **frequency, time, code, or space** cleanly.'
    ],
    analogy: 'Think of 50 tandem cyclists pedaling one gigantic chain (AC grid): if half abruptly stop pedaling while going uphill, the remaining riders slow down (*frequency dip*) instantly unless backup riders kick in.',
    workedExample: {
      title: 'Why Three-Phase Power Dominates Industry & Homes',
      setup: 'Compare single-phase AC power (pulsing smoothly to zero twice every cycle) against **3-phase AC** ($120^\\circ$ shifted sine waves).',
      steps: [
        'Single-phase power $P(t) = V I \\sin^2(\\omega t)$ oscillates between $0$ and $2P_{\\text{avg}}$—causing heavy motors to throb and vibrate.',
        'Sum three waves offset by $120^\\circ$: $\\sin^2(\\theta) + \\sin^2(\\theta+120^\\circ) + \\sin^2(\\theta+240^\\circ) = \\mathbf{\\frac{3}{2}}$ (perfectly flat **CONSTANT**).',
        'Total instantaneous power is silky smooth with zero pulsing, and balanced neutral return currents **cancel straight to zero**—saving an entire heavy cable.'
      ],
      result: 'Three-phase wiring delivers smooth constant motor torque while cutting copper mass nearly in half.'
    },
    deepDive: [
      'AC power splits into *real power* ($P = VI\\cos\\phi$, watts doing work) and *reactive power* ($Q = VI\\sin\\phi$, sloshing magnetically back and forth inside motors/transformers without doing work, inflating $I^2R$ line heat—corrected via capacitor banks to keep power factor near $1.0$).',
      'In modern wireless telecom (5G/Wi-Fi), **OFDM** divides wideband channels into hundreds of tightly packed orthogonal narrow subcarriers dodging multipath echoes, paired with **MIMO** antenna arrays aiming sharp spatial beams directly at moving phones.'
    ],
    commonPitfall: 'Thinking wind/solar inverters inherently stabilize grids the same way giant spinning steam turbines do. Spinning rotors provide physical *rotational inertia* resisting frequency dips; inverter-heavy grids need *grid-forming inverters* simulating synthetic inertia.',
    frontier: 'HVDC subsea interconnects move gigawatts thousands of miles with low loss, pairing with grid-scale batteries to run high-renewable grids reliably 24/7.'
  },
  'eng-09': {
    fromScratch: [
      'Civil engineers build the quiet skeleton holding civilization upright: buildings, dams, tunnels, water mains, and bridges. Two invisible tricks keep concrete and soil from failing: **concrete loves being squeezed** (compression) yet cracks instantly when pulled (tension)—so pouring steel bars inside (**reinforced concrete**) lets steel catch tension while concrete takes compression.',
      'Underneath every tower sits **geotechnical engineering**: soil isn’t rock—it is gritty grains packed with water and air. Squeeze wet soil fast during an earthquake and water pressure pushes grains apart until solid ground literally **flows like soup (*liquefaction*)**.'
    ],
    analogy: 'Think of reinforced concrete like a team: concrete is the heavyweight blocker absorbing crushes, while steel rebar acts like tough tendons preventing tearing under stretch.',
    workedExample: {
      title: 'Why Foundations Spread Tower Loads Wide',
      setup: 'A $10{,}000\\text{ kN}$ building sits on soft clay whose safe bearing capacity is just $200\\text{ kPa}$ ($200\\text{ kN/m}^2$).',
      steps: [
        'Divide load by soil strength: $A = F / q_{\\text{allow}} = 10{,}000 / 200 = \\mathbf{50\\text{ m}^2}$.',
        'A square spread footing needs side $\\sqrt{50} \\approx \\mathbf{7.1\\text{ m}}$ wide—otherwise it sinks like a stiletto heel on soft lawn.',
        'If bedrock sits 30 m deeper under squishy mud, engineers drive **deep piles** downward transferring load via end-bearing + shaft skin friction.'
      ],
      result: 'Geotechnical capacity controls building safety just as rigidly as above-ground steel beams.'
    },
    deepDive: [
      'Structural analysis balances *static equilibrium* across indeterminate frames, shear/moment diagrams, and **lateral loads** (wind + seismic shear often dominate high-rise design far above vertical gravity). Seismic engineering deliberately designs **ductile plastic hinges** so frames sway and dissipate quake energy safely without sudden brittle collapse (*base isolation* decouples buildings from ground shaking).',
      'Concrete cures via exothermic hydration (not drying), emitting ~8% of global $\\mathrm{CO_2}$—driving supplementary cementitious mixes (slag, calcined clay) and mass timber (CLT).'
    ],
    commonPitfall: 'Using **allowable average stress** while ignoring **differential settlement** (one corner sinking 5 cm deeper than the opposite corner tilts doors, cracks facades, and shears pipes).',
    frontier: 'Performance-based seismic design, self-healing bacteria/mineral concretes, and sensor-embedded "smart bridges" extend infrastructure lifespan past 100 years safely.'
  },
  'eng-10': {
    fromScratch: [
      'A chemist makes 2 grams of a new molecule in a glass flask in one afternoon; a **chemical engineer** builds a 24/7 factory producing **200,000 tons safely, cheaply, and cleanly.**',
      'Every factory snaps together standardized building blocks (**unit operations**): mixing reactors, distillation towers (separating crude oil/ethanol by boiling point), filtration membranes, and heat exchangers—governed strictly by *"what goes in minus what leaves equals what builds up."* (mass & energy balance).'
    ],
    analogy: 'Think of distillation like boiling a salty sugar/water pot with a cooled lid—the lightest, easiest-to-boil liquid rises first, condenses cleanly in its own tray, and exits pure while heavier compounds stay below.',
    workedExample: {
      title: 'Why Continuous Recycling Turns Low Yield Into Near-100% Conversion',
      setup: 'A Haber–Bosch ammonia reactor converts only **$15\\%$** of nitrogen + hydrogen per pass before equilibrium stalls it.',
      steps: [
        'Without recycling, throwing away $85\\%$ of expensive reactant gas would bankrupt the plant instantly.',
        'Cool exit gas slightly: ammonia condenses straight into liquid and drains out; unreacted $\\mathrm{N_2/H_2}$ stay gaseous.',
        'Pump unreacted gas right back to the reactor inlet (**recycle loop**).',
        'Overall factory conversion rockets from $15\\%$ to **$>98\\%$** (keeping tiny purge vents only to stop inert argon buildup).'
      ],
      result: 'Smart recycle loops + heat integration turn modest equilibrium limits into ultra-efficient global industry.'
    },
    deepDive: [
      'Reactor design contrasts three ideals: *batch* (flexible pharma), *CSTR* (continuously stirred tank—uniform exit concentration, weaker conversion for positive-order kinetics), and *PFR* (plug-flow tube—high conversion matching staged reaction progression). **Materials engineering** links atomic microstructure directly to macroscopic toughness via **process $\\to$ structure $\\to$ properties** (e.g., quenching steel locks hard martensite; tempering restores toughness).',
      'Safety engineering uses **inherently safer design** (smaller inventories, milder conditions) plus HAZOP analyses to prevent runaway thermal explosions (where heat release grows exponentially via Arrhenius faster than linear cooling).'
    ],
    commonPitfall: 'Scaling a glass lab recipe up $10{,}000\\times$ linearly. Volume (heat generated) grows as **$L^3$**, while tank wall area (cooling) grows only as **$L^2$**—causing safe test-tube reactions to overheat violently in giant reactors.',
    frontier: 'Modular electrified microreactors, green hydrogen electrolyzers, and solid-state battery electrode manufacturing are transforming chemical process engineering.'
  },
  'eng-11': {
    fromScratch: [
      '**Biomedical engineering** applies mechanics, electronics, imaging, and materials directly to the human body—designing artificial hips that survive 20 million footsteps, pacemakers keeping hearts ticking smoothly, and scanners peering straight inside living brains *without a single cut.*',
      'Every implant faces one unforgiving rule: **biocompatibility**. Titanium and certain ceramics stay ignored safely; wrong plastics or metals trigger blood clots, corrosion, or fierce immune rejection.'
    ],
    analogy: 'Think of **MRI vs. CT vs. Ultrasound** like peeking inside a wrapped present with three senses: CT uses X-ray shadows (crisp for hard bone), MRI listens to spinning water magnets (vivid for soft brain/muscle), and Ultrasound bounces safe echoes (real-time moving babies & heart valves).',
    workedExample: {
      title: 'Why Artificial Hips Use Titanium Instead of Plain Steel',
      setup: 'Compare implant stiffness (**Young’s modulus $E$**): human cortical bone is ~$18\\text{ GPa}$, stainless steel is ~$200\\text{ GPa}$, titanium alloy is ~$110\\text{ GPa}$.',
      steps: [
        'By **Wolff’s Law**, living bone *remodels* itself: loaded bone stays dense; unloaded bone dissolves away.',
        'If an ultra-stiff solid steel stem carries $95\\%$ of body weight, surrounding thigh bone goes unused (**stress shielding**) and gradually thins and loosens.',
        'Choosing lower-modulus **titanium** (plus porous bone-ingrowth coatings) shares load more naturally with living bone while resisting salty body corrosion indefinitely.'
      ],
      result: 'Matching *mechanical stiffness* matters just as much as raw strength when interfacing engineering with living tissue.'
    },
    deepDive: [
      'Medical imaging trades ionizing radiation, contrast, and resolution: CT reconstructs 3D slices via **Radon transform / filtered back-projection**; MRI encodes spatial coordinates in phase/frequency using magnetic gradients and reconstructs images via **2D inverse FFT**; PET detects coincident $511\\text{ keV}$ positron–electron annihilation photons tracking live metabolism.',
      'Biosensors (like continuous glucose monitors) pair selective enzymes with amperometric microelectrodes, while tissue engineering seeds stem cells onto biodegradable 3D polymer scaffolds.'
    ],
    commonPitfall: 'Treating biological systems like static rigid CAD parts. Living tissues remodel, creep, scar, clot, and corrode hardware over years—requiring cyclic fatigue and sterile shelf-life testing under ISO 10993 / FDA rigor.',
    frontier: 'Organ-on-chip microfluidics, closed-loop bionic pancreases, and high-channel flexible neural implants bridge electronics and biology seamlessly.'
  },
  'eng-12': {
    fromScratch: [
      'A **robot** closes a continuous loop between **sensing** (cameras, gyroscopes, force sensors), **thinking** (planning where to move), and **acting** (motors & actuators)—adjusting automatically when a floor is slippery or an object shifts.',
      'To grab a coffee mug cleanly, robotics runs two geometry steps: **forward kinematics** (*given shoulder/elbow angles, where is the hand?*) and the trickier **inverse kinematics** (*to put the hand on the mug, what exact angles must every joint hit?*).'
    ],
    analogy: 'Walk blindfolded across a room counting steps (**open-loop / dead reckoning**): tiny drifts accumulate until you bump a wall. Open your eyes and correct each step (**closed-loop feedback**): you walk cleanly straight through the doorway.',
    workedExample: {
      title: 'Two-Link Planar Robot Arm Forward Kinematics',
      setup: 'A robot arm has upper link $L_1 = 1\\text{ m}$ at angle $\\theta_1 = 90^\\circ$ (straight up) and forearm $L_2 = 1\\text{ m}$ bent forward by $\\theta_2 = -90^\\circ$ (horizontal right).',
      steps: [
        'Elbow position: $(L_1\\cos\\theta_1, L_1\\sin\\theta_1) = (1\\cos 90^\\circ, 1\\sin 90^\\circ) = (0, 1)$.',
        'Total forearm angle: $\\theta_1 + \\theta_2 = 90^\\circ - 90^\\circ = 0^\\circ$.',
        'Hand position: $(0 + L_2\\cos 0^\\circ, 1 + L_2\\sin 0^\\circ) = \\mathbf{(1\\text{ m}, 1\\text{ m})}$.',
        'Notice the *inverse* problem has **two valid solutions** (elbow-up vs. elbow-down)—and singularities where arm stretches flat lose maneuverability.'
      ],
      result: 'Chain $4 \\times 4$ rigid transformation matrices (`SE(3)`) compute any 6-axis industrial arm’s hand pose effortlessly.'
    },
    deepDive: [
      'Autonomous navigation tackles **SLAM** (Simultaneous Localization and Mapping): fusing noisy wheel odometry with LiDAR/camera landmarks using Extended Kalman Filters or factor-graph optimization. Feedback stability relies on state-space pole placement, LQR optimal control, and **Model Predictive Control (MPC)** honoring actuator torque and obstacle constraints in real time.',
      'For fast dynamic manipulation, the **Jacobian matrix** $J(q)$ maps joint speeds to hand velocities ($\\dot{x} = J\\dot{q}$) and via transpose maps hand forces directly back to motor torques ($\\tau = J^\\top F$).'
    ],
    commonPitfall: 'Relying on pure wheel odometry or bare gyro integration for position tracking—integration noise causes unbounded **drift** within seconds without absolute exteroceptive landmarks (vision/LiDAR/GPS).',
    frontier: 'Vision–language–action (VLA) foundation models paired with high-speed tactile skin and sim-to-real reinforcement learning are unlocking general-purpose dexterous manipulation.'
  }
};
