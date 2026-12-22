import type { Chapter } from '../types';

export const PHYSICS_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'phys-01',
    number: '01',
    slug: 'kinematics-forces-newtonian-mechanics',
    part: 'Classical Mechanics',
    domain: 'Mechanics',
    title: 'Kinematics, Forces & Newtonian Mechanics',
    subtitle: 'Position, velocity, acceleration, inertial frames, and Newton’s three laws governing macroscopic motion.',
    summary: 'Describing trajectories mathematically and connecting net force to acceleration via $F = ma$.',
    readTime: '7 min read',
    relatedModel: 'projectile-motion',
    sections: [
      {
        id: 'kinematics-vectors',
        title: 'Position, Velocity, and Acceleration as Derivatives',
        paragraphs: [
          'Kinematics separates *how* objects move from *why* they move. Tracking a particle by a position vector $\\mathbf{r}(t)$ defines velocity as $\\mathbf{v}(t) = d\\mathbf{r}/dt$ and acceleration as $\\mathbf{a}(t) = d^2\\mathbf{r}/dt^2$. When acceleration is constant—as in ideal free fall near Earth’s surface ($g \\approx 9.81\\,\\text{m/s}^2$)—horizontal and vertical components decouple completely, yielding parabolic projectile arcs.',
          'Separating vectors into orthogonal components turns messy 2D or 3D trajectories into independent 1D equations linked only by shared elapsed time $t$.'
        ],
        principle: {
          label: 'Newton’s Second Law',
          statement: '$$\\mathbf{F}_{\\text{net}} = \\frac{d\\mathbf{p}}{dt} = m\\mathbf{a} \\quad (\\text{constant } m)$$',
        },
        keyPoints: [
          { term: 'Inertial Frame', detail: 'A reference frame moving at constant velocity in which isolated bodies remain unaccelerated and Newton’s laws hold directly without fictitious forces.' },
          { term: 'Free-Body Diagram', detail: 'An isolated sketch of all external contact and field forces acting on one body—gravity, normal force, tension, and friction—used before summing components.' },
        ],
      },
      {
        id: 'newtons-three-laws',
        title: 'Inertia, Force–Mass Proportionality, and Action–Reaction',
        paragraphs: [
          'Newton’s First Law defines inertia and singles out inertial frames. The Second Law quantifies how inertia (mass $m$) resists acceleration under a net external force. Crucially, the Third Law states forces always arise in equal, opposite pairs acting on *different* bodies: $\\mathbf{F}_{AB} = -\\mathbf{F}_{BA}$. Because they act on distinct objects, action–reaction pairs never cancel inside a single free-body diagram.',
          'Friction and air drag act as dissipative contact forces opposing relative motion: dry static friction scales up to $f_s \\le \\mu_s N$, while kinetic sliding friction stabilizes near $f_k = \\mu_k N$.'
        ],
        keyPoints: [
          { term: 'Static Friction', detail: 'Self-adjusting tangential force preventing slip up to threshold $\\mu_s N$; typically larger than kinetic friction $\\mu_k N$.' },
          { term: 'Projectile Motion', detail: 'Superposition of constant horizontal velocity and constant vertical acceleration, achieving maximum flat-ground range at launch angle $\\theta = 45^\\circ$ in vacuum.' },
        ],
      },
      {
        id: 'limits-of-newtonian',
        title: 'Where Newtonian Mechanics Applies',
        paragraphs: [
          'Newtonian dynamics remains accurate to better than one part in a million across everyday engineering, bridges, cars, and most spacecraft trajectories. It breaks down only when speeds approach light speed $c$ (requiring relativity), scales shrink to atomic wavelengths (quantum mechanics), or gravitational fields become extreme.'
        ],
        comparison: {
          heading: 'Kinematic Regimes',
          columns: ['Regime', 'Condition', 'Governing Framework'],
          rows: [
            ['Constant velocity', '$\\mathbf{F}_{\\text{net}} = 0$', 'First Law ($\\mathbf{r} = \\mathbf{r}_0 + \\mathbf{v}t$)'],
            ['Constant acceleration', '$\\mathbf{a} = \\text{const}$', 'Parabola ($\\mathbf{r} = \\mathbf{r}_0 + \\mathbf{v}_0 t + \\frac{1}{2}\\mathbf{a}t^2$)'],
            ['Relativistic / atomic', '$v \\sim c$ or $L \\sim \\lambda_{\\text{dB}}$', 'Relativity / Quantum Mechanics'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Galileo Galilei', years: '1564–1642', contribution: 'Demonstrated uniform free fall, parabolic projectile motion, and early inertia via inclined-plane experiments.' },
      { name: 'Isaac Newton', years: '1643–1727', contribution: 'Unified terrestrial and celestial motion through the three laws of motion and universal gravitation in *Principia* (1687).' },
    ],
    coreTerms: ['Inertial Frame', 'Free-Body Diagram', 'Static Friction', 'Projectile Motion', 'Newton’s Second Law', 'Action–Reaction Pair'],
    takeaways: [
      'Acceleration—not velocity—is what requires a net external force.',
      'Action–reaction force pairs act on different objects and never cancel each other.',
      'In vacuum, horizontal and vertical projectile components evolve independently.',
    ],
  },
  {
    id: 'phys-02',
    number: '02',
    slug: 'energy-momentum-conservation-laws',
    part: 'Classical Mechanics',
    domain: 'Mechanics',
    title: 'Energy, Momentum & Conservation Laws',
    subtitle: 'Work–energy, potential landscapes, impulse, collisions, and why symmetries generate conservation laws.',
    summary: 'Solving complex interactions effortlessly using energy, linear momentum, and Noether’s theorem.',
    readTime: '7 min read',
    sections: [
      {
        id: 'work-and-energy',
        title: 'Work, Kinetic Energy, and Potential Functions',
        paragraphs: [
          'Work transfers energy along a path: $W = \\int \\mathbf{F} \\cdot d\\mathbf{r}$. The Work–Energy Theorem equates net work to change in kinetic energy $K = \\frac{1}{2}mv^2$. When a force is *conservative* (like gravity or an ideal spring)—meaning work around any closed loop vanishes—we define a scalar potential energy $U(\\mathbf{r})$ such that $\\mathbf{F} = -\\nabla U$.',
          'For conservative systems, mechanical energy $E = K + U$ stays strictly constant even when trajectories twist through arbitrary curves, making conservation vastly simpler than integrating forces directly.'
        ],
        principle: {
          label: 'Conservation of Mechanical Energy',
          statement: '$$K_i + U_i = K_f + U_f \\quad (\\text{no non-conservative work})$$',
        },
        keyPoints: [
          { term: 'Work–Energy Theorem', detail: 'Net work performed by all forces equals $\\Delta K = K_f - K_i$, even in the presence of friction.' },
          { term: 'Conservative Force', detail: 'Force whose work depends only on endpoints, not the path taken (e.g., gravity, electrostatics, ideal Hooke springs).' },
        ],
      },
      {
        id: 'momentum-collisions',
        title: 'Linear Momentum, Impulse, and Collisions',
        paragraphs: [
          'Impulse $\\mathbf{J} = \\int \\mathbf{F}\\,dt = \\Delta\\mathbf{p}$ captures the momentum delivered over time—explaining why crumple zones and airbags lower peak impact force by lengthening stopping duration. In any isolated system with zero external net force, total momentum $\\mathbf{P} = \\sum m_i\\mathbf{v}_i$ is strictly conserved.',
          'Elastic collisions conserve *both* momentum and kinetic energy; inelastic collisions conserve momentum while converting some kinetic energy into heat, sound, or deformation (perfectly inelastic bodies stick together).'
        ],
        keyPoints: [
          { term: 'Impulse', detail: 'Time integral of force $\\int \\mathbf{F}\\,dt$, equal to the exact change in linear momentum $\\Delta \\mathbf{p}$.' },
          { term: 'Elastic Collision', detail: 'Collision preserving both total momentum and total kinetic energy (approximated closely by billiard balls and atomic scattering).' },
        ],
      },
      {
        id: 'noethers-symmetry',
        title: 'Noether’s Theorem: Why Laws Are Conserved',
        paragraphs: [
          'Emmy Noether (1918) proved one of the deepest theorems in physics: every continuous symmetry of a system’s Lagrangian action produces an exact conserved quantity. Time-translation invariance enforces energy conservation; space-translation invariance enforces linear momentum; rotational invariance enforces angular momentum.'
        ],
        comparison: {
          heading: 'Continuous Symmetries & Conserved Quantities',
          columns: ['Symmetry Transformation', 'Conserved Quantity', 'Physical Meaning'],
          rows: [
            ['Time translation ($t \\to t + \\delta t$)', 'Energy $E$', 'Laws do not change over time'],
            ['Space translation ($\\mathbf{r} \\to \\mathbf{r} + \\delta \\mathbf{r}$)', 'Linear momentum $\\mathbf{p}$', 'No privileged origin in space'],
            ['Rotation ($\\theta \\to \\theta + \\delta\\theta$)', 'Angular momentum $\\mathbf{L}$', 'No privileged direction in space'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Émilie du Châtelet', years: '1706–1749', contribution: 'Advocated the squared-velocity energy measure ($mv^2$, *vis viva*) through French translation and synthesis of Newton.' },
      { name: 'Emmy Noether', years: '1882–1935', contribution: 'Proved the exact correspondence between continuous symmetries of physical laws and conservation laws.' },
    ],
    coreTerms: ['Work–Energy Theorem', 'Conservative Force', 'Impulse', 'Elastic Collision', 'Noether’s Theorem', 'Lagrangian'],
    takeaways: [
      'Conservative forces allow scalar energy bookkeeping independent of path details.',
      'Momentum is conserved in all isolated collisions, even when kinetic energy is lost to heat.',
      'Every conserved quantity reflects a deep symmetry of spacetime via Noether’s theorem.',
    ],
  },
  {
    id: 'phys-03',
    number: '03',
    slug: 'rotational-dynamics-oscillations-gravitation',
    part: 'Classical Mechanics',
    domain: 'Mechanics',
    title: 'Rotational Dynamics, Oscillations & Gravitation',
    subtitle: 'Torque, angular momentum, simple and damped harmonic oscillators, and Keplerian orbits.',
    summary: 'Rigid-body rotation, periodic restoring forces, resonance, and Newtonian gravity.',
    readTime: '7 min read',
    relatedModel: 'harmonic-oscillator',
    sections: [
      {
        id: 'rotational-analogs',
        title: 'Torque, Moment of Inertia, and Angular Momentum',
        paragraphs: [
          'Every translational quantity has a rotational twin: torque $\\boldsymbol{\\tau} = \\mathbf{r} \\times \\mathbf{F}$ plays the role of force, angular acceleration $\\alpha$ mirrors $a$, moment of inertia $I = \\sum m_i r_i^2$ replaces mass, and angular momentum $\\mathbf{L} = I\\boldsymbol{\\omega}$ parallels momentum. Because $I$ depends on how mass is distributed relative to the axis, pulling limbs inward shrinks $I$ and spins a figure skater faster to conserve $L$.',
          'Gyroscopes resist tilting because torque changes the *direction* of the large angular momentum vector rather than immediately toppling it, producing steady precession.'
        ],
        keyPoints: [
          { term: 'Moment of Inertia', detail: 'Rotational resistance $I = \\int r^2\\,dm$ depending on both total mass and distance squared from the spin axis.' },
          { term: 'Torque', detail: 'Twisting effectiveness $\\boldsymbol{\\tau} = \\mathbf{r} \\times \\mathbf{F}$, equal to $d\\mathbf{L}/dt$.' },
        ],
      },
      {
        id: 'harmonic-oscillators',
        title: 'Harmonic Oscillators, Damping, and Resonance',
        paragraphs: [
          'Near any stable potential minimum, Taylor expansion produces a linear restoring force $F = -kx$, making the simple harmonic oscillator universal across springs, pendulums, circuits, and molecular bonds. Adding linear velocity drag yields the damped oscillator equation $m\\ddot{x} + c\\dot{x} + kx = 0$, classified by damping ratio $\\zeta = c / (2\\sqrt{km})$.',
          'Underdamped systems ($\\zeta < 1$) ring down exponentially; critically damped systems ($\\zeta = 1$) return to rest fastest without overshoot; overdamped systems ($\\zeta > 1$) creep back sluggishly. Driving an oscillator near its natural frequency $\\omega_0 = \\sqrt{k/m}$ triggers large-amplitude resonance.'
        ],
        principle: {
          label: 'Damped Harmonic Oscillator',
          statement: '$$\\ddot{x} + 2\\zeta\\omega_0\\dot{x} + \\omega_0^2 x = 0, \\qquad \\omega_0 = \\sqrt{\\frac{k}{m}}$$',
        },
        keyPoints: [
          { term: 'Simple Harmonic Motion', detail: 'Sinusoidal oscillation at frequency $\\omega_0$ independent of amplitude for ideal linear restoring forces.' },
          { term: 'Resonance', detail: 'Sharp amplitude growth when periodic external driving frequency matches a lightly damped system’s natural frequency.' },
        ],
      },
      {
        id: 'universal-gravitation',
        title: 'Kepler’s Laws and Newtonian Gravitation',
        paragraphs: [
          'Newton’s inverse-square law $\\mathbf{F} = -G\\frac{Mm}{r^2}\\hat{\\mathbf{r}}$ explains all three empirical Keplerian laws: elliptical orbits with the Sun at one focus, equal areas swept in equal times (directly reflecting conservation of $\\mathbf{L}$), and orbital period scaling $T^2 \\propto a^3$.'
        ],
        comparison: {
          heading: 'Damping Regimes of Linear Oscillators',
          columns: ['Regime', 'Damping Ratio', 'Transient Behavior'],
          rows: [
            ['Underdamped', '$0 \\le \\zeta < 1$', 'Oscillates with decaying envelope'],
            ['Critically damped', '$\\zeta = 1$', 'Fastest decay without overshoot'],
            ['Overdamped', '$\\zeta > 1$', 'Slow monotonic return to equilibrium'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Johannes Kepler', years: '1571–1630', contribution: 'Extracted the three planetary orbit laws from Tycho Brahe’s precision observations.' },
      { name: 'Christiaan Huygens', years: '1629–1695', contribution: 'Formalized centrifugal force, pendulum clocks, and rotational dynamics.' },
    ],
    coreTerms: ['Moment of Inertia', 'Torque', 'Simple Harmonic Motion', 'Resonance', 'Kepler’s Laws', 'Damping Ratio'],
    takeaways: [
      'Moving mass closer to the spin axis reduces $I$ and speeds rotation under conserved $L$.',
      'Almost every stable equilibrium behaves like a harmonic oscillator for small displacements.',
      'Equal-area sweeps in planetary orbits are conservation of angular momentum in disguise.',
    ],
  },
  {
    id: 'phys-04',
    number: '04',
    slug: 'fluids-waves-acoustics',
    part: 'Classical Mechanics',
    domain: 'Continuum & Waves',
    title: 'Fluids, Waves & Acoustics',
    subtitle: 'Pressure, buoyancy, Bernoulli flow, Navier–Stokes viscosity, standing waves, interference, and Doppler shifts.',
    summary: 'How continuous media transmit pressure, lift, sound, and traveling energy.',
    readTime: '7 min read',
    sections: [
      {
        id: 'fluid-statics-dynamics',
        title: 'Hydrostatics, Buoyancy, and Fluid Flow',
        paragraphs: [
          'Fluids deform continuously under shear stress. At rest, pressure increases with depth as $P = P_0 + \\rho g h$, generating Archimedes’ upward buoyant force equal to displaced fluid weight. In steady, incompressible, inviscid flow, energy conservation along a streamline produces Bernoulli’s equation: faster flow lowers static pressure.',
          'Real fluids carry viscosity $\\mu$, governed by the nonlinear Navier–Stokes equations. The dimensionless Reynolds number $\\mathrm{Re} = \\rho v L / \\mu$ predicts whether flow remains smooth and laminar or transitions into chaotic turbulence.'
        ],
        principle: {
          label: 'Bernoulli’s Equation (Steady Inviscid Flow)',
          statement: '$$P + \\frac{1}{2}\\rho v^2 + \\rho g y = \\text{const}$$',
        },
        keyPoints: [
          { term: 'Reynolds Number', detail: 'Ratio of inertial to viscous forces ($\\rho v L / \\mu$); low values yield laminar streamlines, high values yield turbulent eddies.' },
          { term: 'Navier–Stokes Equations', detail: 'Continuum momentum balance for viscous fluids; smooth global existence in 3D remains a Clay Millennium Prize problem.' },
        ],
      },
      {
        id: 'wave-equation-superposition',
        title: 'Traveling Waves, Interference, and Standing Modes',
        paragraphs: [
          'Waves transport *energy and momentum* without net bulk transport of matter. Linear media obey the wave equation $\\partial^2 u / \\partial t^2 = v^2 \\partial^2 u / \\partial x^2$ with speed $v = f\\lambda$. Because it is linear, overlapping waves superpose cleanly—reinforcing constructively when in phase or canceling destructively when half a wavelength out of phase.',
          'Boundary reflections trap waves into discrete normal modes (harmonics) on guitar strings, organ pipes, and resonant cavities, explaining musical timbre as a sum of integer-multiple frequencies.'
        ],
        keyPoints: [
          { term: 'Superposition', detail: 'Net disturbance in a linear medium equals the exact algebraic sum of overlapping individual waves.' },
          { term: 'Standing Wave', detail: 'Stationary interference pattern of fixed nodes and oscillating antinodes formed by counter-propagating confined waves.' },
        ],
      },
      {
        id: 'acoustics-doppler',
        title: 'Sound Intensity and The Doppler Effect',
        paragraphs: [
          'Sound propagates as longitudinal pressure compressions at speed $v = \\sqrt{B/\\rho}$ (~343 m/s in 20 °C air). Human loudness spans twelve orders of magnitude in intensity, motivating the logarithmic decibel scale $\\beta = 10\\log_{10}(I/I_0)$. Relative motion between source and observer compresses or stretches observed wavefronts, producing the Doppler pitch shift.'
        ],
        comparison: {
          heading: 'Wave Types & Medium Behavior',
          columns: ['Wave Type', 'Oscillation Direction', 'Example'],
          rows: [
            ['Transverse', 'Perpendicular to travel', 'String waves, light ($\\mathbf{E}, \\mathbf{B}$)'],
            ['Longitudinal', 'Parallel to travel', 'Sound in air, seismic P-waves'],
            ['Surface', 'Combined orbital motion', 'Ocean gravity waves, Rayleigh waves'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Daniel Bernoulli', years: '1700–1782', contribution: 'Linked fluid pressure and flow speed via energy conservation in *Hydrodynamica* (1738).' },
      { name: 'Christian Doppler', years: '1803–1853', contribution: 'Explained frequency shifts caused by relative motion of wave sources and receivers.' },
    ],
    coreTerms: ['Reynolds Number', 'Navier–Stokes Equations', 'Superposition', 'Standing Wave', 'Doppler Effect', 'Bernoulli’s Equation'],
    takeaways: [
      'Reynolds number separates predictable laminar flow from turbulent cascades.',
      'Waves carry energy across space while oscillating local parcels around equilibrium.',
      'Boundary conditions quantize confined classical waves into discrete harmonic frequencies.',
    ],
  },
  {
    id: 'phys-05',
    number: '05',
    slug: 'electrostatics-magnetism-maxwell',
    part: 'Electromagnetism & Optics',
    domain: 'Electromagnetism',
    title: 'Electricity, Magnetism & Maxwell’s Equations',
    subtitle: 'Charge, electric and magnetic fields, Gauss’s and Faraday’s laws, and full electromagnetic unification.',
    summary: 'How local fields replace action-at-a-distance and unify electricity with magnetism.',
    readTime: '8 min read',
    sections: [
      {
        id: 'electric-fields-gauss',
        title: 'Electric Fields, Potential, and Gauss’s Law',
        paragraphs: [
          'Rather than acting instantaneously across empty space, charges create local electric fields $\\mathbf{E}$ that push other charges via Coulomb’s law. Gauss’s law turns field computation into geometry: total electric flux escaping any closed surface equals enclosed charge divided by $\\varepsilon_0$.',
          'Because static electric fields are conservative, electrostatic voltage $V = -\\int \\mathbf{E} \\cdot d\\mathbf{r}$ collapses vector fields into scalar topography—where current naturally flows downhill in potential.'
        ],
        keyPoints: [
          { term: 'Gauss’s Law', detail: 'Differential form $\\nabla \\cdot \\mathbf{E} = \\rho/\\varepsilon_0$: electric field lines begin on positive charges and terminate on negative charges.' },
          { term: 'Magnetic Monopole Absence', detail: '$\\nabla \\cdot \\mathbf{B} = 0$: magnetic field lines always form closed loops with no isolated north or south poles observed.' },
        ],
      },
      {
        id: 'magnetism-induction',
        title: 'Lorentz Force, Faraday Induction, and Displacement Current',
        paragraphs: [
          'Moving charges generate magnetic fields $\\mathbf{B}$ and feel perpendicular deflection via the Lorentz force $\\mathbf{F} = q(\\mathbf{E} + \\mathbf{v} \\times \\mathbf{B})$. Faraday discovered that a *changing* magnetic flux induces a circulating electric field—powering generators, transformers, and induction motors.',
          'James Clerk Maxwell added the missing displacement-current term $\\mu_0\\varepsilon_0 \\partial\\mathbf{E}/\\partial t$ to Ampère’s law, guaranteeing charge conservation and allowing self-sustaining fields to propagate freely through vacuum.'
        ],
        principle: {
          label: 'Maxwell’s Equations (Differential Form)',
          statement: '$$\\nabla\\cdot\\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}, \\quad \\nabla\\cdot\\mathbf{B} = 0, \\quad \\nabla\\times\\mathbf{E} = -\\frac{\\partial\\mathbf{B}}{\\partial t}, \\quad \\nabla\\times\\mathbf{B} = \\mu_0\\mathbf{J} + \\mu_0\\varepsilon_0\\frac{\\partial\\mathbf{E}}{\\partial t}$$',
        },
        keyPoints: [
          { term: 'Faraday’s Law', detail: 'Time-varying magnetic flux induces a curling electric field whose direction opposes the flux change (Lenz’s law).' },
          { term: 'Lorentz Force', detail: 'Complete electromagnetic force law $\\mathbf{F} = q(\\mathbf{E} + \\mathbf{v} \\times \\mathbf{B})$; magnetic force does zero mechanical work.' },
        ],
      },
      {
        id: 'light-emerges',
        title: 'Predicting the Speed of Light from Pure Lab Constants',
        paragraphs: [
          'Combining Faraday’s and Ampère–Maxwell’s laws in charge-free vacuum immediately produces the wave equation for both $\\mathbf{E}$ and $\\mathbf{B}$ traveling at $c = 1/\\sqrt{\\mu_0\\varepsilon_0} \\approx 3.00 \\times 10^8\\,\\text{m/s}$—revealing visible light as a transverse electromagnetic ripple.'
        ],
        comparison: {
          heading: 'Maxwell’s Four Pillars',
          columns: ['Equation', 'Source Mechanism', 'Core Consequence'],
          rows: [
            ['Gauss (Electric)', 'Electric charge $\\rho$', 'Inverse-square Coulomb field'],
            ['Gauss (Magnetic)', 'No monopoles', 'Closed magnetic loops'],
            ['Faraday', 'Changing $\\mathbf{B}$', 'Generators, transformers'],
            ['Ampère–Maxwell', 'Current $\\mathbf{J}$ & changing $\\mathbf{E}$', 'Self-propagating light waves'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Michael Faraday', years: '1791–1867', contribution: 'Discovered electromagnetic induction and introduced the physical concept of lines of field.' },
      { name: 'James Clerk Maxwell', years: '1831–1879', contribution: 'Completed the electromagnetic field equations and proved light is an electromagnetic wave.' },
    ],
    coreTerms: ['Gauss’s Law', 'Faraday’s Law', 'Lorentz Force', 'Maxwell’s Equations', 'Displacement Current', 'Magnetic Monopole'],
    takeaways: [
      'Fields are real physical entities carrying energy and momentum across empty space.',
      'A changing magnetic field creates an electric field, and a changing electric field creates a magnetic field.',
      'Maxwell’s equations directly unify electricity, magnetism, and optics.',
    ],
  },
  {
    id: 'phys-06',
    number: '06',
    slug: 'circuits-em-waves-optics',
    part: 'Electromagnetism & Optics',
    domain: 'Electromagnetism',
    title: 'Circuits, Electromagnetic Waves & Optics',
    subtitle: 'DC/AC circuits, impedance, polarization, reflection, refraction, diffraction, and interferometry.',
    summary: 'Harnessing electromagnetic energy in wires, antennas, lenses, and wave optics.',
    readTime: '7 min read',
    sections: [
      {
        id: 'circuits-impedance',
        title: 'Kirchhoff Rules and AC Impedance',
        paragraphs: [
          'Lumped-element circuit theory simplifies Maxwell’s equations when circuit dimensions stay much smaller than wavelength. Kirchhoff’s Current Law encodes charge conservation at nodes; Kirchhoff’s Voltage Law encodes energy conservation around loops. Resistors dissipate power ($P = I^2R$), capacitors store electric energy ($\\frac{1}{2}CV^2$), and inductors store magnetic energy ($\\frac{1}{2}LI^2$).',
          'Under sinusoidal AC drive at angular frequency $\\omega$, capacitors and inductors shift current phase by $\\pm 90^\\circ$, unified into complex impedance $Z_C = 1/(i\\omega C)$ and $Z_L = i\\omega L$.'
        ],
        keyPoints: [
          { term: 'Impedance', detail: 'Generalized AC opposition $Z = R + iX$ combining resistive loss $R$ with phase-shifting reactance $X$.' },
          { term: 'Electromagnetic Spectrum', detail: 'Continuous span from radio waves and microwaves through infrared, visible light (~400–700 nm), UV, X-rays, and gamma rays.' },
        ],
      },
      {
        id: 'geometric-optics',
        title: 'Geometric Optics: Reflection and Refraction',
        paragraphs: [
          'When wavelength is tiny compared to mirrors and lenses, light tracks rays following Fermat’s principle of least time. Crossing a boundary between refractive indices $n_1, n_2$ bends rays via Snell’s law $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$. Moving from dense to sparse media beyond the critical angle produces total internal reflection—the mechanism confining laser pulses inside optical fibers.'
        ],
        principle: {
          label: 'Snell’s Law',
          statement: '$$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2, \\qquad n = \\frac{c}{v}$$',
        },
        keyPoints: [
          { term: 'Total Internal Reflection', detail: '100% reflection occurring inside a higher-index medium when incidence exceeds $\\theta_c = \\arcsin(n_2/n_1)$.' },
          { term: 'Polarization', detail: 'Orientation of the transverse electric field vector; linear, circular, or elliptical—impossible for longitudinal sound waves.' },
        ],
      },
      {
        id: 'wave-optics',
        title: 'Interference, Diffraction, and Resolution Limits',
        paragraphs: [
          'Young’s double-slit experiment proved light interferes like a wave, creating bright and dark fringes spaced by path difference $d\\sin\\theta = m\\lambda$. Aperture edges bend wavefronts (diffraction), imposing the fundamental Rayleigh resolution limit $\\theta \\approx 1.22\\lambda / D$ on every microscope and telescope.'
        ],
        comparison: {
          heading: 'Optical Regimes',
          columns: ['Regime', 'Scale Condition', 'Dominant Phenomena'],
          rows: [
            ['Ray / Geometric', '$\\lambda \\ll D$', 'Reflection, refraction, thin lenses'],
            ['Wave / Physical', '$\\lambda \\sim D$', 'Double-slit interference, diffraction'],
            ['Quantum optics', 'Single photons', 'Photoelectric effect, entanglement'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Thomas Young', years: '1773–1829', contribution: 'Demonstrated optical interference fringes in the double-slit experiment (1801).' },
      { name: 'Augustin-Jean Fresnel', years: '1788–1827', contribution: 'Quantified diffraction and transverse polarization of light waves.' },
    ],
    coreTerms: ['Impedance', 'Electromagnetic Spectrum', 'Total Internal Reflection', 'Polarization', 'Diffraction', 'Snell’s Law'],
    takeaways: [
      'Capacitors and inductors introduce frequency-dependent phase shifts via complex impedance.',
      'Geometric optics is the short-wavelength limit of full wave diffraction.',
      'Diffraction sets a hard physics floor on optical resolution proportional to $\\lambda / D$.',
    ],
  },
];
