import type { ChapterGuideMap } from '../depthHelper';

export const PHYSICS_GUIDES: ChapterGuideMap = {
  'phys-01': {
    fromScratch: [
      'Mechanics is the playbook of motion. First describe *where* things move (**kinematics**: position, velocity, acceleration). Then explain *why* they change motion (**forces**).',
      'Isaac Newton overturned 2,000 years of intuition with one astonishing realization: objects do **not** need a force to keep moving—they need a force only to **change** their speed or direction! A puck stops on ice only because friction pushes backward on it; in deep space it glides forever.'
    ],
    analogy: 'Newton’s Second Law ($\\mathbf{F} = m\\mathbf{a}$) treats mass as stubbornness: pushing an empty shopping cart accelerates it effortlessly, while the same push barely budges a loaded cart.',
    workedExample: {
      title: 'Why Heavy and Light Balls Hit the Ground Together',
      setup: 'Drop a $10\\text{ kg}$ bowling ball and a $0.5\\text{ kg}$ baseball from rest ($h = 20\\text{ m}$), ignoring air drag ($g = 9.8\\text{ m/s}^2$).',
      steps: [
        'Gravitational pull on the bowling ball is $20\\times$ stronger: $F = mg = 10 \\times 9.8 = 98\\text{ N}$ vs. $4.9\\text{ N}$.',
        'Plug into Newton’s Second Law $a = F/m$: $m$ **cancels out completely!** $a = \\frac{mg}{m} = g = 9.8\\text{ m/s}^2$ for both!',
        'Use kinematics $h = \\frac{1}{2}gt^2$: $20 = 4.9t^2 \\implies t = \\sqrt{20/4.9} \\approx \\mathbf{2.02\\text{ s}}$.',
        'Impact speed: $v = gt \\approx 19.8\\text{ m/s}$ for both (air drag matters in real life only when surface area rivals tiny weight, like a feather!).'
      ],
      result: 'In vacuum, inertial mass equals gravitational mass—so every object accelerates identically at $9.8\\text{ m/s}^2$.'
    },
    deepDive: [
      'Newton’s laws hold strictly in *inertial frames*; switching into a spinning or accelerating frame requires fictitious inertial forces (centrifugal, Coriolis). Even cleaner, **Lagrangian mechanics** replaces vector force bookkeeping with scalar energy: nature selects paths extremizing the action $S = \\int (T - V)\\,dt$ (Euler–Lagrange equations), effortlessly handling rolling wheels, pendulums, and curved coordinates.',
      'Note that **Newton’s Third Law** (action–reaction pairs) always acts on *two different objects*—so they never cancel each other on a single free-body diagram! And in relativity, momentum takes over as $\\mathbf{F} = d\\mathbf{p}/dt$ where $\\mathbf{p} = \\gamma m\\mathbf{v}$.'
    ],
    commonPitfall: 'Drawing an "extra force in the direction of motion" on a ball flying upward after leaving your hand. Once tossed, *only gravity* (plus drag) acts on it—its upward motion is purely leftover **velocity**, not an upward force!',
    frontier: 'Why gravitational mass (how hard gravity pulls) equals inertial mass (how hard something resists acceleration) to better than $1$ part in $10^{15}$ became the launchpad for Einstein’s General Relativity.'
  },
  'phys-02': {
    fromScratch: [
      'Instead of tracking messy forces at every millisecond of a roller-coaster ride, physics offers two miraculous bookkeeping shortcuts: **energy** and **momentum**. In any isolated system, the total amount of each **never changes**—it only switches outfits (height $\\to$ speed $\\to$ heat).',
      'Energy is a single number (scalar: motion $\\frac{1}{2}mv^2$, height $mgh$, heat, chemical bonds). Momentum ($m\\mathbf{v}$) is a directional arrow (vector)—making it invincible for analyzing crashes, rockets, and explosions where energy turns into loud noise and bent metal!'
    ],
    analogy: 'Think of money moving between checking, savings, and cash: individual accounts rise and fall constantly, yet your total net worth stays fixed as long as nothing crosses the outer boundary.',
    workedExample: {
      title: 'Ice-Skater Recoil & Roller-Coaster Speed Shortcut',
      setup: 'Part A: A $60\\text{ kg}$ astronaut floats motionless and throws a $3\\text{ kg}$ wrench forward at $10\\text{ m/s}$. Part B: A coaster drops $h = 45\\text{ m}$ from rest (no friction).',
      steps: [
        '**Part A (Momentum conserved):** Initial total $p = 0$. After throw: $60v + 3(10) = 0 \\implies v = \\mathbf{-0.5\\text{ m/s}}$ backward!',
        'Notice kinetic energy jumped from $0$ to $\\frac{1}{2}(60)(0.5^2) + \\frac{1}{2}(3)(10^2) = 157.5\\text{ J}$ (came from muscle chemical energy)—momentum stayed strictly $0$!',
        '**Part B (Energy conserved):** $mgh = \\frac{1}{2}mv^2 \\implies v = \\sqrt{2gh} = \\sqrt{2(9.8)(45)} = \\sqrt{882} \\approx \\mathbf{29.7\\text{ m/s}}$.',
        'Coaster loop shape, steepness, and track twists did **not** matter at all!'
      ],
      result: 'Conservation laws solve brutal dynamic paths in two lines of high-school algebra.'
    },
    deepDive: [
      '**Noether’s Theorem (1918)** revealed the deepest truth in theoretical physics: *every continuous symmetry of nature’s laws produces an exact conservation law!* Time-translation symmetry (physics works the same today and tomorrow) $\\implies$ **energy conservation**; space-translation symmetry $\\implies$ **linear momentum**; rotational symmetry $\\implies$ **angular momentum**.',
      'In inelastic collisions, kinetic energy leaks into internal vibrational/thermal modes while total energy and momentum stay conserved. Notice why cars have crumple zones: stopping a fixed momentum $\\Delta p = F\\Delta t$ over a *longer collision time* $\\Delta t$ slashes peak crushing force $F$!'
    ],
    commonPitfall: 'Saying "energy is lost" in a bouncing ball or thinking kinetic energy is conserved in a car crash. *Mechanical* energy converts into heat/sound; **total** energy is conserved always—whereas **momentum** stays conserved in *every* brief isolated collision!',
    frontier: 'On cosmic scales where space itself expands, time-translation symmetry breaks—meaning photons visibly lose energy (cosmological redshift) and global energy conservation no longer applies simply!'
  },
  'phys-03': {
    fromScratch: [
      'Everything that moves in a straight line has a spinning twin: distance $\\leftrightarrow$ angle, mass $\\leftrightarrow$ **moment of inertia** (how far mass sits from the hinge), force $\\leftrightarrow$ **torque** (leverage times push).',
      'Watch a figure skater pull her arms tight and spin wildly faster—that’s **angular momentum conservation** ($L = I\\omega$). Meanwhile, springs, pendulums, and orbits all turn out to be cousins of the same smooth heartbeat: **simple harmonic oscillation**!'
    ],
    analogy: 'Try swinging a baseball bat by its fat end versus its skinny handle: same mass, wildly different *moment of inertia*—putting weight farther from the pivot makes turning vastly harder.',
    workedExample: {
      title: 'Why Figure Skaters Triple Their Spin Rate Instantly',
      setup: 'A skater spins at $1.5\\text{ rev/s}$ with arms outstretched ($I_1 = 4.5\\text{ kg}\\cdot\\text{m}^2$), then pulls arms in tight ($I_2 = 1.5\\text{ kg}\\cdot\\text{m}^2$).',
      steps: [
        'No external twisting torque acts (ice friction is tiny), so angular momentum $L = I\\omega$ stays constant.',
        '$I_1\\omega_1 = I_2\\omega_2 \\implies 4.5 \\times 1.5 = 1.5 \\times \\omega_2$.',
        'Solve: $\\omega_2 = \\mathbf{4.5\\text{ rev/s}}$—tripled spin speed!',
        'Check energy: $\\frac{1}{2}I\\omega^2$ *tripled* too! Where did extra energy come from? The skater’s own muscles did inward work pulling her arms against centrifugal tendency!'
      ],
      result: 'Reducing rotational inertia by $3\\times$ triples spin rate while burning muscle work to raise kinetic energy.'
    },
    deepDive: [
      'The simple harmonic oscillator ($\\ddot{x} + \\omega_0^2 x = 0$, $\\omega_0 = \\sqrt{k/m}$) works practically everywhere in physics because *every smooth potential minimum looks like a parabola locally* ($V(x) \\approx V_0 + \\frac{1}{2}V\'\'(x_0)x^2$). Adding damping yields under/critical/overdamped decay; periodic forcing triggers **resonance** when driving frequency matches $\\omega_0$ (NMR, tuning radios, Tacoma-style wind coupling).',
      'Kepler’s three planetary laws follow directly from inverse-square gravity $F = -GMm/r^2$: equal-areas-in-equal-times *is* angular momentum conservation, while $T^2 = \\frac{4\\pi^2}{GM}a^3$ weighs planets, stars, and the Milky Way’s central black hole!'
    ],
    commonPitfall: 'Thinking a pendulum’s period depends on its hanging mass, or stays strictly constant at huge swing angles. Mass cancels completely, yet $T = 2\\pi\\sqrt{L/g}$ holds strictly for *small angles* ($\\sin\\theta \\approx \\theta$); big $90^\\circ$ swings run noticeably slower!',
    frontier: 'Precision laser interferometers (LIGO) detect faint orbital gravitational-wave ripples from merging black holes smaller than $1/1{,}000$ the width of a proton!'
  },
  'phys-04': {
    fromScratch: [
      'A **wave** carries energy and information across space *without* transporting matter along with it: bob up and down in an ocean swell and the wave races past while you stay near the same spot. Sound is pressure ripples squeezing air molecules back and forth.',
      '**Fluids** (liquids and gases) flow effortlessly because they cannot resist shearing sideways—obeying pressure, buoyancy (pushing aside heavier water floats a steel ship!), and speed–pressure trade-offs that help wings generate lift.'
    ],
    analogy: 'A stadium wave travels around the arena at 30 mph while every single fan simply stands up and sits back down in their own seat.',
    workedExample: {
      title: 'Why a Flute Plays Higher Notes When Holes Open',
      setup: 'A tube open at both ends has length $L = 0.68\\text{ m}$; speed of sound in warm air is $v = 340\\text{ m/s}$. Find its fundamental pitch and first overtone.',
      steps: [
        'Standing waves in an open–open pipe fit half a wavelength at the lowest note: $L = \\lambda_1 / 2 \\implies \\lambda_1 = 2L = 1.36\\text{ m}$.',
        'Use $v = f\\lambda$: $f_1 = \\frac{340}{1.36} = \\mathbf{250\\text{ Hz}}$ (near Middle C!).',
        'Higher harmonics fit integer multiples: $f_n = n f_1$, so the second harmonic is $500\\text{ Hz}$ (one octave higher!).',
        'Opening a finger hole effectively *shortens* $L$, shrinking $\\lambda$ and jumping pitch upward cleanly.'
      ],
      result: 'Boundary geometry quantizes allowed wavelengths—creating discrete musical harmonics (and previewing quantum energy levels!).'
    },
    deepDive: [
      'Fluid conservation combines continuity ($A_1v_1 = A_2v_2$ for incompressible flow) and Bernoulli’s energy equation ($P + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{const}$) along inviscid streamlines—while real viscous flow obeys the nonlinear **Navier–Stokes equation**. The dimensionless **Reynolds number** $\\mathrm{Re} = \\rho v L / \\mu$ predicts smooth laminar flow ($<2000$) vs. churning unpredictable turbulence ($>4000$).',
      'Wave superposition creates interference, beats, diffraction (bending around corners when obstacle size $\\lesssim \\lambda$), and the Doppler shift—used to measure both ambulance sirens and distant galaxy speeds!'
    ],
    commonPitfall: 'Explaining airplane wing lift solely with the broken "equal-transit-time" myth (air on top doesn’t have to reunite with bottom air!). Real lift comes from Newton’s reaction turning airflow downward paired with pressure gradients around a cambered/angled wing obeying circulation (Kutta–Joukowski).',
    frontier: 'Acoustic metamaterials bend sound waves backward for cloaking and sub-wavelength ultrasound imaging, while full 3D turbulence remains physics’ oldest unsolved classical frontier.'
  },
  'phys-05': {
    fromScratch: [
      'Static electricity clings socks together; magnets steer compass needles. In the 1800s scientists realized those aren’t two separate forces—they are two faces of **one unified field**: electricity and magnetism (*electromagnetism*).',
      'A moving electric charge creates a magnetic field; a *changing* magnetic field creates an electric field (powering every electrical generator on Earth!). **Maxwell’s four equations** sealed both forces together—and popped out one shock: light itself is a self-sustaining electromagnetic ripple traveling at $c \\approx 3 \\times 10^8\\text{ m/s}$!'
    ],
    analogy: 'Imagine an electric field and a magnetic field playing leapfrog through empty space: changing E builds B, changing B rebuilds E, and the wave races forward forever without needing air or water to ride on.',
    workedExample: {
      title: 'Computing the Speed of Light Directly From Lab Constants',
      setup: 'Use Maxwell’s wave prediction $c = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}}$ with tabletop electric permittivity $\\varepsilon_0 = 8.854 \\times 10^{-12}\\text{ F/m}$ and magnetic permeability $\\mu_0 = 4\\pi \\times 10^{-7}\\text{ H/m}$.',
      steps: [
        'Multiply the two pure bench-top constants: $\\varepsilon_0 \\mu_0 \\approx (8.854 \\times 10^{-12})(1.2566 \\times 10^{-6}) = 1.1126 \\times 10^{-17}\\text{ s}^2/\\text{m}^2$.',
        'Take the square root: $\\sqrt{1.1126 \\times 10^{-17}} \\approx 3.3356 \\times 10^{-9}\\text{ s/m}$.',
        'Take the reciprocal: $c = 1 / (3.3356 \\times 10^{-9}) \\approx \\mathbf{2.998 \\times 10^8\\text{ m/s}}$!',
        'Notice no frame of reference appeared anywhere in that number—hinting directly at Einstein’s Special Relativity!'
      ],
      result: 'Pure tabletop battery-and-magnet measurements predicted the exact measured speed of light—unifying optics and electromagnetism forever.'
    },
    deepDive: [
      'In differential form, Maxwell’s equations encode four crisp geometric facts: Gauss’s electric law ($\\nabla \\cdot \\mathbf{E} = \\rho/\\varepsilon_0$: charges are sources/sinks), Gauss’s magnetic law ($\\nabla \\cdot \\mathbf{B} = 0$: no magnetic monopoles found), Faraday’s induction ($\\nabla \\times \\mathbf{E} = -\\partial\\mathbf{B}/\\partial t$), and Ampère–Maxwell ($\\nabla \\times \\mathbf{B} = \\mu_0\\mathbf{J} + \\mu_0\\varepsilon_0\\partial\\mathbf{E}/\\partial t$: the displacement current term keeping charge conserved and enabling light waves!).',
      'Even deeper, the scalar and vector potentials $(\\phi, \\mathbf{A})$ reveal **gauge symmetry** ($U(1)$ local phase invariance)—the exact template used to build the weak and strong forces of the Standard Model!'
    ],
    commonPitfall: 'Forgetting Lenz’s minus sign in Faraday’s law ($\\mathcal{E} = -N d\\Phi_B/dt$). Induced currents always fight the *change* in magnetic flux—if they reinforced it instead, you’d get free perpetual energy!',
    frontier: 'Searching for topological magnetic monopoles, axion dark-matter couplings to strong magnetic fields, and room-temperature spintronics extends Maxwellian theory into quantum materials.'
  },
  'phys-06': {
    fromScratch: [
      'Electric **voltage** ($V$) is electrical pressure pushing charges; **current** ($I$) is the flow rate of charges passing a wire per second; **resistance** ($R$) squeezes how hard it is to push through—linked cleanly by Ohm’s Law, $V = IR$.',
      'Higher up the same ladder, **optics** explains light across two lenses: *ray optics* (mirrors, cameras, eyeglasses) when objects are huge compared to light’s wavelength, and *wave optics* (rainbows on oil slicks, lasers, holograms) when ripples interfere!'
    ],
    analogy: 'Think of plumbing: voltage is water-tower height, current is gallons per second flowing through the pipe, resistance is pipe narrowness, a capacitor is a stretchy storage tank, and a resistor simply dissipates pressure as heat.',
    workedExample: {
      title: 'Why Power Lines Transmit Electricity at High Voltage',
      setup: 'Send $P = 10\\text{ kW}$ ($10{,}000\\text{ W}$) down a wire of resistance $R = 2\\text{ }\\Omega$. Compare wasting heat at $100\\text{ V}$ vs. $10{,}000\\text{ V}$.',
      steps: [
        'Power delivered is $P = VI$, while wire heat loss is $P_{\\text{loss}} = I^2 R$.',
        '**At $100\\text{ V}$:** current $I = 10{,}000 / 100 = 100\\text{ A} \\implies$ heat wasted $= 100^2 \\times 2 = \\mathbf{20{,}000\\text{ W}}$ (more heat lost than delivered!).',
        '**At $10{,}000\\text{ V}$ ($100\\times$ higher):** current drops $100\\times$ to $I = 1\\text{ A}$.',
        'Heat wasted $= 1^2 \\times 2 = \\mathbf{2\\text{ W}}$—a **$10{,}000\\times$ reduction in loss**!'
      ],
      result: 'Stepping voltage up with AC transformers slashes transmission losses quadratically ($1/V^2$), making continental power grids possible!'
    },
    deepDive: [
      'Capacitors ($I = C dV/dt$) resist rapid voltage jumps and block DC while passing high frequencies; inductors ($V = L dI/dt$) resist rapid current jumps and pass DC while blocking spikes. Together in **complex impedance** ($Z_R = R, Z_C = 1/j\\omega C, Z_L = j\\omega L$), they form filters, resonant antennas, and switching power supplies.',
      'In wave optics, diffraction limits every telescope and microscope resolution by the **Rayleigh criterion** $\\theta \\approx 1.22 \\lambda / D$—explaining why modern chip lithography uses tiny $13.5\\text{ nm}$ extreme-UV light (EUV) and radio astronomers link continent-wide dishes!'
    ],
    commonPitfall: 'Thinking voltage *alone* kills or that wires "use up" current. Current returns in a closed loop equal to what left; voltage drives current through the body’s resistance, and even tiny $0.05$–$0.1\\text{ A}$ across the heart can disrupt rhythm.',
    frontier: 'Silicon photonics routes data inside AI chips using laser pulses instead of copper wires—slashing resistive heating while smashing bandwidth ceilings.'
  },
  'phys-07': {
    fromScratch: [
      'Thermodynamics asks what energy can *actually do* for us—and places strict speed limits on engines, refrigerators, and living cells. The **First Law** says you cannot win (energy is conserved: $\\Delta U = Q - W$). The **Second Law** says you cannot even break even (heat flows naturally from hot to cold, and **entropy** of an isolated system never shrinks!).',
      'Because some energy always scatters into useless low-temperature waste heat, even a theoretically *perfect* car engine or power plant can never reach $100\\%$ thermal efficiency.'
    ],
    analogy: 'Dropping an ice cube into hot coffee never splits the lukewarm drink back into boiling coffee and a fresh cube—even though total energy would match perfectly! The Second Law picks the one-way arrow of time.',
    workedExample: {
      title: 'Carnot Ceiling on a Steam Power Plant',
      setup: 'A steam turbine takes in heat at $T_H = 600\\text{ K}$ ($327^\\circ\\text{C}$) and rejects waste heat to a river at $T_C = 300\\text{ K}$ ($27^\\circ\\text{C}$). Find the absolute maximum efficiency.',
      steps: [
        'Use Kelvin temperatures (*never Celsius*!) in Carnot’s formula: $\\eta_{\\max} = 1 - \\frac{T_C}{T_H}$.',
        'Plug in: $\\eta_{\\max} = 1 - \\frac{300}{600} = 1 - 0.5 = \\mathbf{50\\%}$.',
        'Even with zero friction, golden pistons, and unlimited engineering budget, at least half of every coal/nuclear joule **must** heat the river!',
        'Real plants operate around $35$–$42\\%$ (modern combined-cycle gas turbines reach $\\sim 64\\%$ by burning hotter at $T_H > 1{,}500\\text{ K}$).'
      ],
      result: 'Efficiency depends on temperature ratio—bigger gaps $T_H/T_C$ extract more useful work per joule.'
    },
    deepDive: [
      'Four thermodynamic potentials swap natural variables cleanly via Legendre transforms: Internal Energy $U(S,V)$, Enthalpy $H(S,P) = U+PV$, Helmholtz Free Energy $F(T,V) = U-TS$, and Gibbs Free Energy $G(T,P) = H-TS$ (spontaneous direction at constant $T,P$!).',
      'Notice the Second Law does *not* forbid local order—your refrigerator cools milk and your body grows cells strictly by exporting **more** entropy as heat into the surrounding room ($\\Delta S_{\\text{universe}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{env}} \\ge 0$).'
    ],
    commonPitfall: 'Plugging Celsius or Fahrenheit into Carnot or ideal-gas formulas ($PV = nRT$)! Always convert to absolute **Kelvin** ($T_K = T_C + 273.15$).',
    frontier: 'Quantum thermodynamics probes heat engines made of single atoms and verifies fluctuation theorems (Jarzynski equality) where tiny systems briefly appear to run "backward" in entropy.'
  },
  'phys-08': {
    fromScratch: [
      'A single glass of water holds roughly $10^{25}$ bouncing molecules—impossible to track with Newton’s laws! **Statistical mechanics** turns that nightmare into a superpower: instead of tracking every ball, count how many microscopic arrangements (*microstates* $\\Omega$) look identical from the outside (*macrostate*).',
      'Why does perfume spread across a room? Because there are astronomically more ways for molecules to be spread out evenly than huddled in one corner! Ludwig Boltzmann captured all of thermodynamics in one carved tombstone equation: **$S = k_B \\ln \\Omega$**.'
    ],
    analogy: 'Shuffle 100 coins and toss them: there is only **1** way to get all Heads, yet roughly $10^{29}$ ways to get ~50 Heads / 50 Tails—nature simply drifts toward the overwhelmingly largest crowd of arrangements!',
    workedExample: {
      title: 'Why Gas Molecules Never Spontaneously Gather in Half the Room',
      setup: 'Consider $N = 100$ independent molecules in a box. Compare the probability all 100 sit in the left half vs. splitting roughly evenly.',
      steps: [
        'Each molecule has probability $1/2$ of being in the left half.',
        'Probability *all 100* sit in the left half: $(1/2)^{100} \\approx 7.9 \\times 10^{-31}$!',
        'Wait—even checking once every nanosecond for the entire $13.8$-billion-year age of the universe ($4 \\times 10^{26}$ tries), chance of seeing all 100 in one half is **$< 0.04\\%$**!',
        'Now scale to real air ($N = 10^{25}$): probability drops to $2^{-10^{25}}$—effectively zero forever.'
      ],
      result: 'The Second Law isn’t a mysterious microscopic force pushing molecules apart—it is **pure combinatorics** at huge $N$!'
    },
    deepDive: [
      'In the canonical ensemble at fixed temperature $T$ ($\\beta = 1/k_B T$), every microstate probability obeys the Boltzmann factor $p_i = e^{-\\beta E_i}/Z$, where the *partition function* $Z = \\sum e^{-\\beta E_i}$ acts as the master generating function for all thermodynamic averages ($F = -k_B T \\ln Z$, $\\langle E\\rangle = -\\partial\\ln Z/\\partial\\beta$).',
      'Quantum statistics splits indistinguishable particles into *bosons* (integer spin: happy to crowd into one ground state $\\to$ lasers, Bose–Einstein condensates, superfluid helium) and *fermions* (half-integer spin: Pauli exclusion $\\to$ periodic table shells, rigid matter, white-dwarf stability!).'
    ],
    commonPitfall: 'Thinking temperature is "average heat." Temperature is strictly defined by $1/T = (\\partial S/\\partial U)_V$—explaining exotic laser/spin systems that actually achieve *negative absolute temperature* (which are **hotter** than $+\\infty\\text{ K}$!).',
    frontier: 'Active matter (self-propelled bacteria, flocks, synthetic colloids) breaks equilibrium detailed balance—opening fresh frontiers in non-equilibrium statistical physics.'
  },
  'phys-09': {
    fromScratch: [
      'Everyday intuition assumes time ticks identically on every watch and space is a rigid grid. Albert Einstein shattered both assumptions with two simple clues: physics works identically at steady speed, and **light always moves at the exact same speed $c$**—even if you sprint toward a flashlight!',
      'To keep $c$ constant for everyone, nature bends **time** (moving clocks tick slower: *time dilation*) and **length** (moving rulers shorten along motion). Ten years later, Einstein’s **General Relativity** revealed gravity isn’t a rubber-band pull at all—mass and energy **curve spacetime itself**, and planets simply follow the straightest possible paths through curved geometry!'
    ],
    analogy: 'Place a bowling ball on a stretched trampoline and roll a marble nearby: the marble curves around the dip *not* because an invisible string pulls it, but because the surface underneath is sloped.',
    workedExample: {
      title: 'Why GPS Satellites Would Drift 10 km/Day Without Einstein',
      setup: 'Check the Lorentz factor $\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}$ for a fast spaceship at $v = 0.8c$, then compare real GPS clock shifts.',
      steps: [
        '**Fast spaceship ($v = 0.8c$):** $v^2/c^2 = 0.64 \\implies \\sqrt{1 - 0.64} = 0.6 \\implies \\gamma = 1/0.6 \\approx \\mathbf{1.667}$.',
        'A 10-year trip on ship clocks equals **$16.7$ years** on Earth clocks—time genuinely runs slower on the ship!',
        '**Real GPS satellites:** Special Relativity speed ($3.9\\text{ km/s}$) slows satellite clocks by **$-7\\text{ }\\mu\\text{s/day}$**; weaker gravity at $20{,}200\\text{ km}$ altitude speeds them up by **$+45\\text{ }\\mu\\text{s/day}$**.',
        'Net shift: **$+38\\text{ }\\mu\\text{s/day}$** ($\\times c \\approx \\mathbf{11.4\\text{ km/day}}$ error!). GPS clocks are factory-detuned slightly slower before launch to cancel Einstein’s shift!'
      ],
      result: 'Relativity isn’t sci-fi trivia—your phone’s map app works *only* because engineers program both Special and General Relativity into orbit.'
    },
    deepDive: [
      'Special Relativity unifies space and time into Minkowski spacetime with invariant interval $ds^2 = -c^2 dt^2 + dx^2 + dy^2 + dz^2$; energy and momentum combine into the 4-momentum norm yielding $E^2 = (pc)^2 + (mc^2)^2$ (explaining both massless photons with $E = pc$ and nuclear binding mass defect!).',
      'General Relativity solves $G_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4} T_{\\mu\\nu}$—predicting Mercury’s perihelion precession, gravitational lensing, time dilation near event horizons, expanding cosmology, and gravitational waves. Crucially, the Equivalence Principle explains why *free-falling* feels weightless: astronauts follow local geodesics effortlessly!'
    ],
    commonPitfall: 'Saying "mass increases as you go faster" in modern teaching, or thinking clocks disagree only by optical lag. Time dilation is *real* physical aging difference (tested daily with cosmic-ray muons reaching Earth’s surface and atomic clocks on jets!).',
    frontier: 'General Relativity and Quantum Mechanics both succeed magnificently in their domains yet break down together inside black-hole singularities and the Big Bang—driving quantum gravity research (string theory, loop quantum gravity).'
  },
  'phys-10': {
    fromScratch: [
      'At atomic scales, the universe switches rulebooks completely. Electrons and photons do not travel like tiny billiard balls along crisp lines—instead, they evolve as **probability waves** (*wavefunctions* $\\psi$) whose squared height $|\\psi(x)|^2$ gives the chance of finding the particle *when you measure it*!',
      'Confine a wave inside a box (like an electron trapped around a nucleus) and only neat whole-wavelength standing waves fit—forcing energies, orbits, and light colors to come in discrete steps (**quanta**)! That single rule explains chemistry, solid matter, lasers, and computer chips.'
    ],
    analogy: 'Pluck a guitar string pinned at both ends: it *cannot* vibrate at just any arbitrary wobble—only clean harmonics ($1, 2, 3$ bumps) fit! Atomic energy levels are simply 3D standing-wave harmonics of trapped electron waves.',
    workedExample: {
      title: 'Computing Quantum Energy Levels in a 1D Box',
      setup: 'Trap an electron ($m = 9.11 \\times 10^{-31}\\text{ kg}$) inside a tiny nanoscale box of width $L = 1\\text{ nm}$ ($10^{-9}\\text{ m}$).',
      steps: [
        'Standing waves require $L = n\\lambda/2$, giving quantized momentum $p_n = h/\\lambda = \\frac{nh}{2L}$ ($n = 1, 2, 3, \\dots$).',
        'Plug into kinetic energy $E_n = p_n^2 / (2m) = \\frac{n^2 h^2}{8mL^2}$.',
        'For ground state $n = 1$: $E_1 \\approx \\mathbf{0.376\\text{ eV}}$ (notice **$E_1 > 0$**—zero-point energy forbids total stillness!).',
        'First excited state $n = 2$: $E_2 = 4 E_1 = 1.50\\text{ eV}$. Jump $E_2 \\to E_1$ emits a crisp infrared photon of energy $1.13\\text{ eV}$!'
      ],
      result: 'Confinement creates discrete quantized energies and non-zero ground-state jitter—the exact physics behind glowing LEDs and quantum dots.'
    },
    deepDive: [
      'The time-dependent Schrödinger equation $i\\hbar\\partial_t|\\psi\\rangle = \\hat{H}|\\psi\\rangle$ is strictly *linear and deterministic* between measurements; non-commuting Hermitian operators ($[\\hat{x}, \\hat{p}] = i\\hbar$) enforce the **Heisenberg uncertainty principle** $\\Delta x\\,\\Delta p \\ge \\hbar/2$ as an intrinsic Fourier wave property—*not* clumsy microscope bumping!',
      'Quantum tunneling lets waves bleed exponentially through finite energy barriers (enabling solar nuclear fusion, flash memory, and scanning tunneling microscopes). Meanwhile, Bell-test experiments ruled out local hidden variables definitively, confirming entanglement correlations are fundamentally non-classical.'
    ],
    commonPitfall: 'Thinking "the observer" in quantum mechanics must be a conscious human mind! Measurement/decoherence occurs whenever a fragile quantum system entangles irreversibly with *any* macroscopic environment (photons, air molecules, detector atoms).',
    frontier: 'The *measurement problem* (Copenhagen vs. Many-Worlds vs. Pilot-Wave vs. QBism) remains one of physics’ deepest conceptual debates—even though all interpretations predict identical laboratory probabilities.'
  },
  'phys-11': {
    fromScratch: [
      'Zoom inside an atom: 99.99% of its volume is empty electron cloud wrapped around an absurdly tiny, dense **nucleus** packed with protons (+) and neutrons (0). Why don’t positive protons blast apart? Because the **Strong Nuclear Force** snaps them together at femtometer range!',
      'Zoom one layer deeper into particle physics: the **Standard Model** lists just **17 fundamental pieces**—quarks, leptons (like electrons & neutrinos), force carriers (photons, gluons, $W/Z$), and the Higgs boson giving particles mass—accounting for nearly every experiment ever run on Earth!'
    ],
    analogy: 'Atoms are like stadiums where the nucleus is a marble on the 50-yard line and electrons are wisps swirling around the outer parking lot—yet that marble holds $99.95\\%$ of the entire stadium’s weight!',
    workedExample: {
      title: 'Why Splitting Uranium and Fusing Hydrogen Both Release Energy',
      setup: 'Use Einstein’s $E = \\Delta m c^2$ to see why Iron-56 sits at the peak of nuclear binding stability.',
      steps: [
        'Nucleons bind tightly around mass number $A \\approx 56$ (**Iron/Nickel** peak: $\\sim 8.8\\text{ MeV}$ binding energy per nucleon).',
        '**Fusion** climbs *up* from the left: fusing deuterium + tritium into Helium-4 + neutron converts missing mass $\\Delta m \\approx 0.019\\text{ u}$ straight into **$17.6\\text{ MeV}$**!',
        '**Fission** climbs *up* from the right: splitting heavy Uranium-235 yields two tighter mid-weight fragments (~8.5 MeV/nucleon vs. ~7.6), releasing **$\\sim 200\\text{ MeV}$** per single split!',
        'Compare chemical burning (coal/gasoline): breaks electron bonds releasing only **$\\sim 4\\text{ eV}$**—nuclear reactions are roughly **$10^6$–$10^7\\times$ denser per kilogram**!'
      ],
      result: 'Both fusion and fission move downhill toward Iron-56’s binding energy valley—stars shine by climbing up from Hydrogen until they hit Iron!'
    },
    deepDive: [
      'The Standard Model is a relativistic Quantum Field Theory built on gauge group $SU(3)_C \\times SU(2)_L \\times U(1)_Y$. Quarks experience **color confinement** (pulling two quarks apart creates enough field energy to snap new quark–antiquark pairs into existence!) and **asymptotic freedom** at ultra-high energy.',
      'Crucially, the Standard Model is **known to be incomplete**: it excludes gravity, leaves dark matter (~27% of cosmic energy) and dark energy (~68%) unexplained, cannot explain why matter beat antimatter, and does not generate observed nonzero neutrino masses natively.'
    ],
    commonPitfall: 'Thinking nuclear fission leaves behind extra radioactive mass created from nothing—actually total *mass decreases* slightly as binding energy converts into kinetic energy and radiation, conserving total mass–energy $E$.',
    frontier: 'Higher-luminosity colliders, precision muon $g-2$/flavor anomalies, dark-matter direct detectors, and neutrino oscillation observatories hunt for physics beyond the Standard Model.'
  },
  'phys-12': {
    fromScratch: [
      'While particle physics zooms *in* to find the smallest indivisible bricks, **condensed matter physics** zooms *out* to see what trillions of atoms do when packed together into crystals, magnets, glass, microchips, and superconductors!',
      'Inside a solid crystal, electrons forget they are lonely individuals and form collective waves (*bands*): **conductors** have open highways for electrons, **insulators** have huge blocked energy gaps, and **semiconductors** (silicon!) sit right in the sweet spot—letting engineers flip conductivity ON/OFF with a tiny voltage to build every transistor on Earth!'
    ],
    analogy: 'Individual water molecules aren’t rigid, slippery, or wet—yet packed by the trillions they crystallize into hard ice, flow as liquid, or boil as steam. Condensed matter studies the *society* of atoms.',
    workedExample: {
      title: 'How Adding 1 Phosphorus Atom Per Million Transforms Silicon',
      setup: 'Pure silicon has 4 valence electrons shared neatly in covalent bonds (tiny conductivity at room temperature).',
      steps: [
        'Swap just 1 in $1{,}000{,}000$ silicon atoms for **phosphorus** (5 valence electrons): that 5th extra electron pops loosely into the *conduction band* (*n-type* silicon).',
        'Swap for **boron** (3 valence electrons): leaves a mobile positive *hole* (*p-type* silicon).',
        'Press p-type against n-type: charges diffuse, leaving a built-in one-way electric barrier (**p–n junction = diode**)!',
        'Put a gate electrode above a sandwich (**MOSFET transistor**): apply tiny voltage to switch current ON/OFF billions of times per second—the brick of all modern computing!'
      ],
      result: 'Tiny trace doping shifts silicon’s electrical conductivity by **six+ orders of magnitude**—launching the digital age.'
    },
    deepDive: [
      'Philip Anderson’s famous 1972 essay *"More Is Different"* articulated condensed matter’s core creed: emergent *quasiparticles*—phonons (quantized sound), Cooper pairs (bosonic electron pairs condensing into zero-resistance **BCS superconductors**), magnons, and topological edge states—obey clean effective laws invisible from a single-atom Schrödinger equation!',
      'Symmetry breaking classifies phases classically (Landau), yet modern **topological phases** (Quantum Hall Effect, topological insulators) host protected boundary currents immune to local bumps and impurities—even without symmetry breaking.'
    ],
    commonPitfall: 'Assuming superconductivity is just "really low resistance." A true superconductor exhibits the **Meissner effect**—actively *expelling* magnetic fields completely from its interior (perfect diamagnetism!), enabling magnetic levitation.',
    frontier: 'Explaining high-temperature cuprate superconductors, twisted bilayer graphene flat bands, and realizing fault-tolerant Majorana/anyon qubits sit at condensed matter’s sharpest frontier.'
  }
};
