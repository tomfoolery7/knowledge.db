import type { Chapter } from '../types';

export const PHYSICS_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'phys-07',
    number: '07',
    slug: 'thermodynamics-heat-entropy',
    part: 'Thermal & Statistical Physics',
    domain: 'Thermodynamics',
    title: 'Thermodynamics, Heat & Entropy',
    subtitle: 'Temperature, the four laws, heat engines, Carnot limits, and the thermodynamic arrow of time.',
    summary: 'Macroscopic rules governing energy transfer, irreversible processes, and engine efficiency.',
    readTime: '7 min read',
    sections: [
      {
        id: 'laws-of-thermo',
        title: 'The Four Laws of Thermodynamics',
        paragraphs: [
          'Thermodynamics constrains bulk matter independently of microscopic details. The Zeroth Law defines thermal equilibrium and temperature transitively. The First Law states internal energy $U$ is conserved: $dU = \\delta Q - \\delta W$. The Second Law introduces entropy $S$ ($dS \\ge \\delta Q / T$), forbidding heat from flowing spontaneously from cold to hot and declaring isolated entropy never decreases.',
          'The Third Law establishes that entropy approaches a constant floor as absolute temperature approaches $0\\,\\text{K}$, making absolute zero unreachable in finite steps.'
        ],
        principle: {
          label: 'First Law & Second Law Inequality',
          statement: '$$dU = \\delta Q - \\delta W, \\qquad \\Delta S_{\\text{universe}} \\ge 0$$',
        },
        keyPoints: [
          { term: 'Entropy', detail: 'State function quantifying energy dispersal and irreversibility; increases in every real macroscopic process.' },
          { term: 'Internal Energy', detail: 'Total microscopic kinetic and potential energy stored inside a thermodynamic system.' },
        ],
      },
      {
        id: 'carnot-and-potentials',
        title: 'Carnot Engines and Free-Energy Potentials',
        paragraphs: [
          'No heat engine cycling between hot reservoir $T_H$ and cold sink $T_C$ can beat the reversible Carnot efficiency $\\eta_{\\text{max}} = 1 - T_C/T_H$ (temperatures in kelvin). Higher combustion temperatures raise peak efficiency, explaining why jet turbines and power plants chase extreme inlet heat.',
          'At constant temperature and pressure (laboratory benches and living cells), spontaneity is dictated not by energy drop alone but by minimizing Gibbs free energy $G = H - TS$.'
        ],
        keyPoints: [
          { term: 'Carnot Efficiency', detail: 'Universal upper limit $1 - T_C/T_H$ on work extracted from heat between two thermal reservoirs.' },
          { term: 'Gibbs Free Energy', detail: 'Thermodynamic potential $G = H - TS$ predicting spontaneity at constant $T, P$: spontaneous iff $\\Delta G < 0$.' },
        ],
      },
      {
        id: 'heat-transfer',
        title: 'Modes of Heat Transport',
        paragraphs: [
          'Thermal energy spreads through conduction (Fourier’s law $\\mathbf{q} = -k\\nabla T$), convection (bulk fluid transport), and blackbody thermal radiation (Stefan–Boltzmann power $P = \\varepsilon \\sigma A T^4$).'
        ],
        comparison: {
          heading: 'Thermodynamic State Potentials',
          columns: ['Potential', 'Held Constant', 'Spontaneity Criterion'],
          rows: [
            ['Internal Energy $U$', '$S, V$', '$\\Delta U < 0$'],
            ['Helmholtz Free Energy $F$', '$T, V$', '$\\Delta F < 0$'],
            ['Gibbs Free Energy $G$', '$T, P$', '$\\Delta G < 0$'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Sadi Carnot', years: '1796–1832', contribution: 'Founded heat-engine theory and discovered the universal maximum thermal efficiency limit.' },
      { name: 'Rudolf Clausius', years: '1822–1888', contribution: 'Coined the concept of entropy and stated the Second Law formally.' },
    ],
    coreTerms: ['Entropy', 'Internal Energy', 'Carnot Efficiency', 'Gibbs Free Energy', 'Second Law', 'Thermal Equilibrium'],
    takeaways: [
      'Energy is conserved in quantity but degrades in usable quality as entropy rises.',
      'Carnot’s limit depends strictly on reservoir temperature ratio, never on the working fluid.',
      'Gibbs free energy combines enthalpy release with entropy gain to predict spontaneous change.',
    ],
  },
  {
    id: 'phys-08',
    number: '08',
    slug: 'statistical-mechanics-phase-transitions',
    part: 'Thermal & Statistical Physics',
    domain: 'Statistical Mechanics',
    title: 'Statistical Mechanics & Phase Transitions',
    subtitle: 'Microstates, Boltzmann factors, partition functions, equipartition, and critical universality.',
    summary: 'Deriving macroscopic thermodynamics directly from probability over vast microscopic ensembles.',
    readTime: '7 min read',
    sections: [
      {
        id: 'boltzmann-microstates',
        title: 'Microstates, Macrostates, and Boltzmann Entropy',
        paragraphs: [
          'A liter of gas holds roughly $10^{22}$ molecules—far too many to track individually. Statistical mechanics assumes an isolated equilibrium system visits all accessible microstates with equal probability. Entropy counts how many microscopic arrangements $\\Omega$ look macroscopically identical: $S = k_B \\ln \\Omega$.',
          'Because macrostates overwhelmingly near equilibrium carry astronomically larger $\\Omega$, the Second Law emerges not as an unbreakable microscopic rule but as overwhelming statistical certainty.'
        ],
        principle: {
          label: 'Boltzmann Entropy & Canonical Weight',
          statement: '$$S = k_B \\ln \\Omega, \\qquad p_i = \\frac{e^{-E_i / (k_B T)}}{Z}$$',
        },
        keyPoints: [
          { term: 'Partition Function', detail: 'Normalizing sum $Z = \\sum e^{-\\beta E_i}$ encoding free energy, pressure, heat capacity, and average energy via derivatives.' },
          { term: 'Boltzmann Factor', detail: 'Exponential weighting $e^{-E/(k_B T)}$ trading low-energy preference against thermal agitation $k_B T$.' },
        ],
      },
      {
        id: 'quantum-statistics',
        title: 'Fermions, Bosons, and Degeneracy',
        paragraphs: [
          'Identical particles are fundamentally indistinguishable. Half-integer spin *fermions* obey the Pauli Exclusion Principle (Fermi–Dirac statistics), stabilizing solid matter and white dwarfs against collapse. Integer-spin *bosons* crowd freely into the same ground state (Bose–Einstein statistics), producing lasers, superfluid helium, and Bose–Einstein condensates.'
        ],
        keyPoints: [
          { term: 'Fermi–Dirac Statistics', detail: 'Occupancy rule capping identical fermions at one per quantum state; shapes electron bands in metals and semiconductors.' },
          { term: 'Bose–Einstein Condensate', detail: 'Macroscopic quantum state formed when ultracold bosons collapse collectively into the lowest energy level.' },
        ],
      },
      {
        id: 'phase-transitions',
        title: 'Critical Points and Universality',
        paragraphs: [
          'Boiling water involves a first-order transition with latent heat. Near a continuous (second-order) critical point—like the Curie temperature of a ferromagnet—correlation length diverges, fluctuations span all scales, and wildly different materials share identical critical exponents governed purely by symmetry and dimension.'
        ],
        comparison: {
          heading: 'Statistical Ensembles',
          columns: ['Ensemble', 'Fixed Variables', 'Key Probability Weight'],
          rows: [
            ['Microcanonical', '$N, V, E$', 'Uniform ($1/\\Omega$)'],
            ['Canonical', '$N, V, T$', 'Boltzmann ($e^{-\\beta E}/Z$)'],
            ['Grand canonical', '$\\mu, V, T$', 'Gibbs ($e^{-\\beta(E - \\mu N)}/\\mathcal{Z}$)'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Ludwig Boltzmann', years: '1844–1906', contribution: 'Linked thermodynamic entropy microscopically to molecular microstate multiplicity ($S = k_B \\ln \\Omega$).' },
      { name: 'Josiah Willard Gibbs', years: '1839–1903', contribution: 'Formulated statistical ensemble theory and chemical thermodynamics.' },
    ],
    coreTerms: ['Partition Function', 'Boltzmann Factor', 'Fermi–Dirac Statistics', 'Bose–Einstein Condensate', 'Microstate', 'Critical Point'],
    takeaways: [
      'Macroscopic temperature and entropy emerge from statistics over huge populations of states.',
      'The partition function $Z$ acts as a master generator of all equilibrium observables.',
      'Spin separates identical particles into matter-building fermions and coherent bosons.',
    ],
  },
  {
    id: 'phys-09',
    number: '09',
    slug: 'special-general-relativity',
    part: 'Modern Physics',
    domain: 'Relativity',
    title: 'Special & General Relativity',
    subtitle: 'Invariant light speed, Lorentz transformations, spacetime intervals, equivalence, and curved gravity.',
    summary: 'How Einstein merged space and time into dynamical geometry warped by energy and momentum.',
    readTime: '8 min read',
    relatedModel: 'relativity-lorentz',
    sections: [
      {
        id: 'special-relativity',
        title: 'Lorentz Symmetry, Time Dilation, and $E = mc^2$',
        paragraphs: [
          'Special relativity rests on two postulates: physical laws match in every inertial frame, and vacuum light speed $c$ is identical for all inertial observers. Keeping $c$ constant forces space and time to mix via the Lorentz factor $\\gamma = 1/\\sqrt{1 - v^2/c^2}$: moving clocks run slow ($\\Delta t = \\gamma \\Delta \\tau$), moving rods contract along motion ($L = L_0/\\gamma$), and distant simultaneity becomes frame-dependent.',
          'What stays invariant is the spacetime interval $ds^2 = -c^2 dt^2 + dx^2 + dy^2 + dz^2$ and the energy–momentum relation $E^2 = (pc)^2 + (mc^2)^2$, reducing to rest energy $E_0 = mc^2$ at zero momentum.'
        ],
        principle: {
          label: 'Lorentz Factor & Energy–Momentum Relation',
          statement: '$$\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}, \\qquad E^2 = (pc)^2 + (mc^2)^2$$',
        },
        keyPoints: [
          { term: 'Lorentz Factor', detail: 'Dimensionless scaling factor $\\gamma \\ge 1$ governing time dilation, length contraction, and relativistic momentum $p = \\gamma mv$.' },
          { term: 'Spacetime Interval', detail: 'Frame-invariant separation $ds^2 = -c^2 dt^2 + d\\mathbf{r}^2$ defining causal light-cone structure.' },
        ],
      },
      {
        id: 'general-relativity',
        title: 'Equivalence Principle and Curved Spacetime',
        paragraphs: [
          'Einstein’s Equivalence Principle notes uniform gravity is locally indistinguishable from uniform acceleration—meaning inertial and gravitational mass are identical. Gravity is not a pulling force inside flat space; matter and energy curve the 4D spacetime metric $g_{\\mu\\nu}$, and free-falling bodies trace straightest possible paths (geodesics).',
          'GPS satellites must correct both special-relativistic slowing (~$-7\\,\\mu\\text{s/day}$) and general-relativistic gravitational speedup (~$+45\\,\\mu\\text{s/day}$) to maintain meter-level accuracy.'
        ],
        keyPoints: [
          { term: 'Equivalence Principle', detail: 'Local free fall erases gravity completely; gravitational effects reflect tidal spacetime curvature.' },
          { term: 'Geodesic', detail: 'Worldline extremizing proper time in curved spacetime—followed naturally by planets, falling apples, and light rays.' },
        ],
      },
      {
        id: 'black-holes-gw',
        title: 'Event Horizons and Gravitational Waves',
        paragraphs: [
          'Extreme mass density curves spacetime into black holes bounded by an event horizon at Schwarzschild radius $r_s = 2GM/c^2$. Accelerating asymmetric masses radiate ripples of metric curvature traveling at $c$, directly observed by LIGO interferometers since 2015.'
        ],
        comparison: {
          heading: 'Relativistic Benchmarks',
          columns: ['Speed $v/c$', 'Lorentz Factor $\\gamma$', 'Clock Rate Ratio'],
          rows: [
            ['$0.10c$', '$1.005$', '99.5% of proper rate'],
            ['$0.866c$', '$2.000$', '50.0% of proper rate'],
            ['$0.990c$', '$7.089$', '14.1% of proper rate'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Albert Einstein', years: '1879–1955', contribution: 'Formulated special relativity (1905) and general relativity (1915), replacing static space with curved spacetime.' },
      { name: 'Hermann Minkowski', years: '1864–1909', contribution: 'Unified space and time geometrically into four-dimensional spacetime.' },
    ],
    coreTerms: ['Lorentz Factor', 'Spacetime Interval', 'Equivalence Principle', 'Geodesic', 'Event Horizon', 'Gravitational Waves'],
    takeaways: [
      'Speed of light $c$ is a universal causal speed limit woven into spacetime geometry.',
      'Gravity emerges as curvature telling matter how to move, while mass–energy tells spacetime how to curve.',
      'GPS navigation relies on daily corrections from both special and general relativity.',
    ],
  },
  {
    id: 'phys-10',
    number: '10',
    slug: 'quantum-mechanics-schrodinger',
    part: 'Modern Physics',
    domain: 'Quantum Physics',
    title: 'Quantum Mechanics & The Schrödinger Equation',
    subtitle: 'Wavefunctions, quantization, Born rule, uncertainty, tunneling, superposition, and entanglement.',
    summary: 'The probabilistic Hilbert-space framework governing atoms, photons, and chemical bonds.',
    readTime: '8 min read',
    relatedModel: 'quantum-box',
    sections: [
      {
        id: 'wavefunctions-born',
        title: 'Wavefunctions, Operators, and The Born Rule',
        paragraphs: [
          'Quantum systems are described by complex probability amplitudes—wavefunctions $\\psi(\\mathbf{r}, t)$ evolving deterministically and unitarily under the Schrödinger equation. Measurement yields outcomes probabilistically according to Born’s rule: probability density equals $|\\psi(\\mathbf{r}, t)|^2$.',
          'Physical observables become Hermitian operators whose eigenvalues set allowed measurement outcomes. Confining a particle to an infinite box of width $L$ forces standing wave nodes at both walls, quantizing energy strictly as $E_n = n^2 \\pi^2 \\hbar^2 / (2mL^2)$.'
        ],
        principle: {
          label: 'Time-Dependent Schrödinger Equation',
          statement: '$$i\\hbar \\frac{\\partial \\psi}{\\partial t} = \\hat{H}\\psi = \\left(-\\frac{\\hbar^2}{2m}\\nabla^2 + V(\\mathbf{r})\\right)\\psi$$',
        },
        keyPoints: [
          { term: 'Born Rule', detail: 'Squared modulus $|\\psi(x)|^2$ gives probability density of detecting a particle at position $x$.' },
          { term: 'Wavefunction', detail: 'Complex amplitude encoding all accessible measurement probabilities and interference phases of a quantum state.' },
        ],
      },
      {
        id: 'uncertainty-tunneling',
        title: 'Heisenberg Uncertainty and Quantum Tunneling',
        paragraphs: [
          'Non-commuting operators like position $\\hat{x}$ and momentum $\\hat{p}$ ($[\\hat{x}, \\hat{p}] = i\\hbar$) enforce a fundamental spread limit: $\\sigma_x \\sigma_p \\ge \\hbar/2$—not a measurement flaw, but an intrinsic property of waves.',
          'Where kinetic energy falls below a finite potential barrier, $\\psi$ decays exponentially rather than hitting zero abruptly, giving nonzero probability of *quantum tunneling* across classically forbidden walls—enabling solar proton fusion, alpha decay, and flash memory.'
        ],
        keyPoints: [
          { term: 'Uncertainty Principle', detail: 'Intrinsic trade-off $\\Delta x\\,\\Delta p \\ge \\hbar/2$ linking conjugate observables in Fourier-dual spaces.' },
          { term: 'Quantum Tunneling', detail: 'Nonzero transmission of a wavefunction across an energy barrier higher than the particle’s classical kinetic energy.' },
        ],
      },
      {
        id: 'entanglement-bell',
        title: 'Entanglement and Bell’s Inequality',
        paragraphs: [
          'Composite systems admit non-separable *entangled* states whose joint statistics violate Bell inequalities. Experiments confirm nature cannot be explained by local hidden variables carrying pre-assigned answers—without permitting faster-than-light signaling.'
        ],
        comparison: {
          heading: 'Infinite Square Well Eigenstates',
          columns: ['Level $n$', 'Interior Nodes', 'Relative Energy $E_n / E_1$'],
          rows: [
            ['$n = 1$ (ground)', '$0$', '$1$'],
            ['$n = 2$', '$1$', '$4$'],
            ['$n = 3$', '$2$', '$9$'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Erwin Schrödinger', years: '1887–1961', contribution: 'Derived the wave equation governing non-relativistic quantum state evolution.' },
      { name: 'Werner Heisenberg', years: '1901–1976', contribution: 'Developed matrix mechanics and proved the fundamental uncertainty relation.' },
    ],
    coreTerms: ['Wavefunction', 'Born Rule', 'Uncertainty Principle', 'Quantum Tunneling', 'Entanglement', 'Quantum Superposition'],
    takeaways: [
      'Quantum amplitudes add before squaring—producing interference unavailable in classical probability.',
      'Energy quantization emerges naturally from boundary conditions on confined wavefunctions.',
      'Bell tests rule out local hidden-variable explanations of entangled correlations.',
    ],
  },
  {
    id: 'phys-11',
    number: '11',
    slug: 'atomic-nuclear-particle-physics',
    part: 'Modern Physics',
    domain: 'Nuclear & Particle',
    title: 'Atomic, Nuclear & Particle Physics',
    subtitle: 'Atomic spectra, nuclear binding energy, fission/fusion, Feynman diagrams, and the Standard Model.',
    summary: 'Exploring the deepest verified taxonomy of fundamental fields and subatomic forces.',
    readTime: '7 min read',
    sections: [
      {
        id: 'atomic-nuclear',
        title: 'Atomic Structure and Nuclear Binding Energy',
        paragraphs: [
          'Quantized electronic orbitals determine atomic line spectra and every chemical property. Inside, the nucleus packs protons and neutrons tightly (~$10^{-15}\\,\\text{m}$) via the residual strong force, overcoming electrostatic proton repulsion.',
          'Iron-56 and nickel-62 sit near peak nuclear binding energy per nucleon. Fusing lighter nuclei (like hydrogen into helium in stars) or fissioning very heavy nuclei (like uranium-235) both move toward the peak, converting tiny mass defects into huge energies via $\\Delta E = \\Delta m\\,c^2$.'
        ],
        keyPoints: [
          { term: 'Binding Energy', detail: 'Energy required to split a nucleus into free nucleons; determines whether fusion or fission releases energy.' },
          { term: 'Weak Force', detail: 'Mediated by massive $W^\\pm, Z^0$ bosons; drives beta decay converting neutrons into protons and controlling solar burn rates.' },
        ],
      },
      {
        id: 'standard-model',
        title: 'The Standard Model of Particle Physics',
        paragraphs: [
          'In quantum field theory (QFT), particles are quantized excitations of underlying fields filling all spacetime. The Standard Model classifies matter into 6 quarks and 6 leptons across three generations, interacting via three gauge forces: strong (gluons), electromagnetic (photons), and weak ($W^\\pm, Z^0$), while the Higgs field imparts mass to fundamental particles through spontaneous symmetry breaking.'
        ],
        principle: {
          label: 'Standard Model Gauge Group',
          statement: '$$SU(3)_C \\times SU(2)_L \\times U(1)_Y$$',
        },
        keyPoints: [
          { term: 'Standard Model', detail: 'Relativistic quantum field theory unifying strong, weak, and electromagnetic interactions across quarks, leptons, bosons, and Higgs.' },
          { term: 'Quark Confinement', detail: 'Strong-force property preventing isolated free quarks; pulling quarks apart creates new quark–antiquark pairs (hadrons).' },
        ],
      },
      {
        id: 'open-gaps',
        title: 'What the Standard Model Leaves Unexplained',
        paragraphs: [
          'Despite matching measurements to twelve decimal places (e.g., electron magnetic moment), the Standard Model excludes gravity, provides no particle candidate for dark matter (~27% of cosmic energy), leaves neutrino masses and matter–antimatter asymmetry incomplete, and offers no explanation for dark energy.'
        ],
        comparison: {
          heading: 'Four Fundamental Interactions',
          columns: ['Force', 'Mediator', 'Range & Role'],
          rows: [
            ['Strong', 'Gluons ($g$)', '~1 fm; binds quarks & nuclei'],
            ['Electromagnetic', 'Photon ($\\gamma$)', '$\\infty$; atoms, light, chemistry'],
            ['Weak', '$W^\\pm, Z^0$', '~$10^{-18}$ m; radioactive beta decay'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'Richard Feynman', years: '1918–1988', contribution: 'Co-developed quantum electrodynamics (QED) and path-integral / diagrammatic calculation methods.' },
      { name: 'Chien-Shiung Wu', years: '1912–1997', contribution: 'Demonstrated experimentally that the weak nuclear interaction violates parity symmetry (1956).' },
    ],
    coreTerms: ['Standard Model', 'Quark Confinement', 'Binding Energy', 'Weak Force', 'Quantum Field Theory', 'Higgs Boson'],
    takeaways: [
      'Particles are ripples in universal quantum fields, not tiny classical billiard balls.',
      'Fusion and fission both tap the curve of nuclear binding energy peaking around iron and nickel.',
      'Gravity, dark matter, and dark energy lie outside the Standard Model.',
    ],
  },
  {
    id: 'phys-12',
    number: '12',
    slug: 'condensed-matter-frontiers',
    part: 'Modern Physics',
    domain: 'Condensed Matter',
    title: 'Condensed Matter, Superconductivity & Open Frontiers',
    subtitle: 'Crystal lattices, band gaps, semiconductors, superconductivity, topology, and open physical puzzles.',
    summary: 'How emergent collective behavior in solids creates modern computing and tomorrow’s frontiers.',
    readTime: '7 min read',
    sections: [
      {
        id: 'bands-semiconductors',
        title: 'Crystal Lattices and Electronic Band Structure',
        paragraphs: [
          'Packing $10^{23}$ atoms into a periodic crystal splits discrete atomic levels into continuous allowed *energy bands* separated by forbidden *band gaps*. Whether the highest occupied band is partially filled, completely full with a modest gap, or separated by a wide gap cleanly classifies all solids into conductors, semiconductors, and insulators.',
          'Controlled doping (ppm levels of phosphorus or boron in silicon) unlocks p–n junctions, diodes, LEDs, and billions of CMOS transistors per microchip.'
        ],
        keyPoints: [
          { term: 'Band Gap', detail: 'Energy interval forbidden to electrons in a periodic crystal; determines electrical conductivity and optical absorption.' },
          { term: 'Superconductivity', detail: 'Zero-DC-resistance phase exhibiting perfect diamagnetism (Meissner effect) mediated by Cooper electron pairs.' },
        ],
      },
      {
        id: 'emergence-condensed',
        title: 'Quasiparticles, Superconductivity, and Topology',
        paragraphs: [
          'Collective excitations inside solids act as *quasiparticles*—phonons (quantized lattice vibrations), electron holes, and Cooper pairs. In BCS theory, phonon exchange weakly binds two electrons into a bosonic Cooper pair that condenses without scattering off impurities, dropping electrical resistance strictly to zero.',
          'Topological insulators stay insulating inside their bulk while hosting dissipationless, defect-resistant conducting states pinned strictly along surfaces and edges.'
        ],
        keyPoints: [
          { term: 'Quasiparticle', detail: 'Emergent particle-like excitation of an interacting many-body system (e.g., phonon, hole, plasmon, magnon).' },
          { term: 'Topological Insulator', detail: 'Material with insulating interior and symmetry-protected conducting surface modes immune to weak disorder.' },
        ],
      },
      {
        id: 'unsolved-frontiers',
        title: 'Grand Open Questions in Physics',
        paragraphs: [
          'Physics stands far from finished: uniting general relativity with quantum field theory (quantum gravity), identifying dark matter and dark energy, solving the quantum measurement problem, achieving room-temperature ambient-pressure superconductivity, and proving global regularity of 3D Navier–Stokes turbulence.'
        ],
        comparison: {
          heading: 'Electronic Classification of Solids',
          columns: ['Material Class', 'Typical Band Gap', 'Conductivity Behavior'],
          rows: [
            ['Metal / Conductor', '$0\\,\\text{eV}$ (overlap)', 'Conducts freely at all $T$'],
            ['Semiconductor', '$0.5\\text{–}3.0\\,\\text{eV}$', 'Tunable via heat, light & doping'],
            ['Insulator', '$> 4\\,\\text{eV}$', 'Blocks current strongly'],
          ],
        },
      },
    ],
    thinkers: [
      { name: 'John Bardeen', years: '1908–1991', contribution: 'Co-invented the transistor and co-authored BCS superconductivity theory (two physics Nobels).' },
      { name: 'Philip W. Anderson', years: '1923–2020', contribution: 'Articulated emergent physics ("More Is Different"), localization, and symmetry breaking.' },
    ],
    coreTerms: ['Band Gap', 'Superconductivity', 'Quasiparticle', 'Topological Insulator', 'Quantum Gravity', 'Dark Matter'],
    takeaways: [
      'Electronic band gaps explain why copper conducts, silicon computes, and quartz insulates.',
      'Emergent phases like superconductivity show collective laws richer than isolated constituents.',
      'Quantum gravity, dark matter, and turbulence remain open frontier problems.',
    ],
  },
];
