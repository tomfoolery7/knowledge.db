import type { Chapter } from '../types';

export const CHEMISTRY_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'chem-01', number: '01', slug: 'atomic-structure-periodic-law', part: 'Foundations & Bonding', domain: 'Atomic Structure',
    title: 'Atomic Structure, Orbitals & The Periodic Law',
    subtitle: 'Quantum numbers, electron configurations, shielding, effective nuclear charge, and periodic trends.',
    summary: 'How quantum shells organize elements into predictable columns of chemical reactivity.',
    readTime: '7 min read', relatedModel: 'periodic-trends',
    sections: [
      { id: 'quantum-orbitals', title: 'Quantum Numbers and Atomic Orbitals', paragraphs: [
        'Electrons occupy quantized 3D standing waves called *orbitals*, indexed by four quantum numbers: principal shell $n$, angular shape $\\ell$ ($s, p, d, f$), magnetic orientation $m_\\ell$, and spin $m_s = \\pm\\frac{1}{2}$. By the Pauli Exclusion Principle and Hund’s rule, electrons fill lowest-energy subshells first while maximizing unpaired parallel spins inside degenerate orbitals.',
        'Valence electrons in the outermost shell govern bonding, ion charges, and chemical selectivity—explaining why sodium ($[\\text{Ne}]3s^1$) and potassium ($[\\text{Ar}]4s^1$) react nearly identically.'
      ], keyPoints: [
        { term: 'Atomic Orbital', detail: 'Region of high probability density $|\\psi_{n,\\ell,m}|^2$ housing at most two electrons of opposite spin.' },
        { term: 'Effective Nuclear Charge', detail: 'Net pull $Z_{\\text{eff}} = Z - S$ felt by valence electrons after accounting for inner-shell shielding.' },
      ] },
      { id: 'periodic-law', title: 'Periodic Trends Across Rows and Groups', paragraphs: [
        'Moving left-to-right across a period increases nuclear charge $Z$ inside the same principal shell: $Z_{\\text{eff}}$ climbs, pulling electrons tighter so atomic radius *shrinks* while ionization energy and electronegativity *rise*. Descending a column adds full new shells, expanding radius and weakening attraction to outermost electrons.'
      ], principle: { label: 'Periodic Law', statement: '$$\\text{Chemical properties repeat periodically as a function of atomic number } Z.$$' }, keyPoints: [
        { term: 'Ionization Energy', detail: 'Minimum energy required to remove an electron from a gaseous atom in its ground state.' },
        { term: 'Electronegativity', detail: 'Relative tendency of a bonded atom to attract shared electron density (Pauling scale peaks at fluorine, $3.98$).'},
      ] },
      { id: 'trend-exceptions', title: 'Subshell Anomalies and Periodicity', paragraphs: [
        'Filled and half-filled subshells create subtle bumps in ionization energy (e.g., nitrogen $2p^3$ exceeds oxygen $2p^4$ due to paired-electron repulsion inside one $2p$ orbital).'
      ], comparison: { heading: 'Core Periodic Trends', columns: ['Property', 'Across a Period ($\\to$)', 'Down a Group ($\\downarrow$)'], rows: [['Atomic radius', 'Decreases', 'Increases'], ['Ionization energy', 'Increases', 'Decreases'], ['Electronegativity', 'Increases', 'Decreases']] } },
    ],
    thinkers: [
      { name: 'Dmitri Mendeleev', years: '1834–1907', contribution: 'Organized elements by recurring properties and predicted missing elements like gallium and germanium.' },
      { name: 'Niels Bohr', years: '1885–1962', contribution: 'Introduced quantized atomic shells explaining discrete hydrogen emission lines.' },
    ],
    coreTerms: ['Atomic Orbital', 'Effective Nuclear Charge', 'Ionization Energy', 'Electronegativity', 'Periodic Law', 'Valence Electrons'],
    takeaways: ['Periodic trends follow directly from competition between nuclear charge $Z$ and inner shielding.', 'Outer valence configuration controls almost all chemical behavior.', 'Pauling electronegativity peaks at fluorine and drops toward alkali metals.'],
  },
  {
    id: 'chem-02', number: '02', slug: 'chemical-bonding-molecular-geometry', part: 'Foundations & Bonding', domain: 'Bonding & Structure',
    title: 'Chemical Bonding & Molecular Geometry',
    subtitle: 'Ionic, covalent, metallic bonds, Lewis structures, VSEPR shapes, hybridization, and intermolecular forces.',
    summary: 'How shared or transferred electrons shape 3D molecules and dictate bulk boiling points.',
    readTime: '7 min read',
    sections: [
      { id: 'bond-continuum', title: 'Ionic, Covalent, and Metallic Bonding', paragraphs: [
        'Bonds form when lowering electrostatic energy outweighs quantum confinement cost. Large electronegativity gaps ($\\Delta\\chi \\gtrsim 1.7$) transfer electrons to form ionic crystal lattices (NaCl). Comparable electronegativities share pairs in directional covalent bonds ($\\text{H}_2, \\text{CH}_4$). Delocalized electron "seas" glue metal cations together, enabling malleability and high conductivity.'
      ], keyPoints: [
        { term: 'Covalent Bond', detail: 'Electrostatic attraction of two nuclei to shared valence electron density between them.' },
        { term: 'Ionic Bond', detail: 'Long-range Coulomb attraction holding alternating cations and anions in a rigid crystal lattice.' },
      ] },
      { id: 'vsepr-mo', title: 'VSEPR Geometry and Molecular Orbitals', paragraphs: [
        'Valence Shell Electron Pair Repulsion (VSEPR) arranges bonding and lone pairs around a central atom to minimize repulsion—yielding linear ($180^\\circ$), trigonal planar ($120^\\circ$), tetrahedral ($109.5^\\circ$), and bent water ($104.5^\\circ$, squeezed by two lone pairs). Molecular Orbital (MO) theory goes deeper, combining atomic orbitals into constructive *bonding* ($\\sigma, \\pi$) and destructive *antibonding* ($\\sigma^*, \\pi^*$) orbitals, explaining dioxygen’s paramagnetism.'
      ], keyPoints: [
        { term: 'VSEPR Theory', detail: 'Geometric rule predicting 3D molecular shapes from electron-domain repulsion around central atoms.' },
        { term: 'Hydrogen Bonding', detail: 'Strong directional dipole attraction between H attached to N, O, or F and a nearby lone pair; stabilizes water and DNA.' },
      ] },
      { id: 'intermolecular', title: 'Intermolecular Forces Control Bulk Phases', paragraphs: [
        'Weak London dispersion forces scale with polarizable electron cloud size; permanent dipoles add attraction; hydrogen bonds boost water’s boiling point by over $150^\\circ\\text{C}$ above methane.'
      ], comparison: { heading: 'Bond & Force Energy Hierarchy', columns: ['Interaction', 'Typical Strength', 'Example'], rows: [['Covalent / Ionic bond', '$150\\text{–}800\\,\\text{kJ/mol}$', 'C–C, NaCl lattice'], ['Hydrogen bond', '$10\\text{–}40\\,\\text{kJ/mol}$', 'Liquid water, DNA base pairs'], ['London dispersion', '$0.5\\text{–}10\\,\\text{kJ/mol}$', 'Noble gases, alkanes']] } },
    ],
    thinkers: [
      { name: 'Gilbert N. Lewis', years: '1875–1946', contribution: 'Defined covalent electron-pair bonds and dot-structure representations.' },
      { name: 'Linus Pauling', years: '1901–1994', contribution: 'Quantified electronegativity, orbital hybridization, and resonance structures.' },
    ],
    coreTerms: ['Covalent Bond', 'Ionic Bond', 'VSEPR Theory', 'Hydrogen Bonding', 'Molecular Orbital', 'London Dispersion'],
    takeaways: ['Bonding lies along a smooth polarity continuum from pure covalent to ionic.', 'Molecular 3D geometry dictates polarity, enzyme binding, and biological function.', 'Hydrogen bonding explains water’s anomalously high boiling point and ice density.'],
  },
  {
    id: 'chem-03', number: '03', slug: 'stoichiometry-states-solutions', part: 'Foundations & Bonding', domain: 'Matter & Solutions',
    title: 'Stoichiometry, States of Matter & Solutions',
    subtitle: 'The mole, limiting reagents, ideal and real gas laws, phase diagrams, and colligative properties.',
    summary: 'Counting atoms macroscopically, balancing mass, and predicting solution behavior.',
    readTime: '6 min read',
    sections: [
      { id: 'mole-stoichiometry', title: 'The Mole and Limiting Reagents', paragraphs: [
        'Because atoms are impossibly tiny, chemistry bridges mass to count using Avogadro’s exact mole: $N_A = 6.02214076 \\times 10^{23}\\,\\text{entities/mol}$. Balanced equations conserve every atom type; the *limiting reagent* runs out first, capping theoretical yield and governing reaction economics.'
      ], keyPoints: [
        { term: 'Avogadro Constant', detail: 'Exact scaling factor $6.02214076 \\times 10^{23}\\,\\text{mol}^{-1}$ linking atomic mass units to grams.' },
        { term: 'Limiting Reagent', detail: 'Reactant depleted first in a chemical reaction, setting maximum theoretical product yield.' },
      ] },
      { id: 'gases-phases', title: 'Ideal Gases, Real Deviations, and Phase Diagrams', paragraphs: [
        'Dilute, hot gases follow the ideal gas law $PV = nRT$. At high pressure or low temperature, molecular volume and attractions force corrections captured by the van der Waals equation. Phase diagrams map solid, liquid, gas, triple point, and supercritical fluid boundaries across $(P, T)$.'
      ], principle: { label: 'Ideal Gas Law', statement: '$$PV = nRT, \\qquad R = 8.314\\,\\text{J}\\cdot\\text{mol}^{-1}\\text{K}^{-1}$$' }, keyPoints: [
        { term: 'Ideal Gas Law', detail: 'Equation of state linking pressure, volume, moles, and temperature for weakly interacting particles.' },
        { term: 'Molarity', detail: 'Solution concentration measured in moles of solute per liter of solution ($\\text{mol/L}$).' },
      ] },
      { id: 'colligative', title: 'Solubility and Colligative Properties', paragraphs: [
        'Entropy drives *"like dissolves like"* polarity matching. Dissolved particles lower solvent chemical potential, raising boiling point, depressing freezing point (road salt), and generating osmotic pressure $\\Pi = iMRT$ across cell membranes.'
      ], comparison: { heading: 'Colligative Effects', columns: ['Property', 'Scaling Formula', 'Practical Use'], rows: [['Freezing depression', '$\\Delta T_f = i K_f m$', 'De-icing roads & antifreeze'], ['Boiling elevation', '$\\Delta T_b = i K_b m$', 'Cooking & distillation'], ['Osmotic pressure', '$\\Pi = iMRT$', 'Cellular turgor & desalination']] } },
    ],
    thinkers: [
      { name: 'Antoine Lavoisier', years: '1743–1794', contribution: 'Established mass conservation in chemical reactions and modernized element nomenclature.' },
      { name: 'Amedeo Avogadro', years: '1776–1856', contribution: 'Proposed equal gas volumes at fixed $T, P$ contain equal numbers of molecules.' },
    ],
    coreTerms: ['Avogadro Constant', 'Limiting Reagent', 'Ideal Gas Law', 'Molarity', 'Osmotic Pressure', 'Supercritical Fluid'],
    takeaways: ['The mole turns subatomic counts into weighable laboratory grams.', 'Real gases deviate from $PV=nRT$ when molecular volume or attractions grow significant.', 'Colligative properties depend on solute particle count, not solute chemical identity.'],
  },
  {
    id: 'chem-04', number: '04', slug: 'thermodynamics-enthalpy-gibbs', part: 'Physical Chemistry', domain: 'Thermochemistry',
    title: 'Thermodynamics, Enthalpy & Gibbs Free Energy',
    subtitle: 'Calorimetry, Hess’s law, bond enthalpies, entropy of reaction, and coupled biochemical energy.',
    summary: 'Predicting whether a chemical transformation absorbs heat and proceeds spontaneously.',
    readTime: '7 min read', relatedModel: 'gibbs-spontaneity',
    sections: [
      { id: 'enthalpy-hess', title: 'Enthalpy, Calorimetry, and Hess’s Law', paragraphs: [
        'At constant atmospheric pressure, heat transferred equals enthalpy change $\\Delta H = q_p$: negative for heat-releasing *exothermic* reactions, positive for *endothermic* reactions. Because enthalpy is a path-independent state function, Hess’s law sums known formation enthalpies to compute reaction heats impossible to measure directly.'
      ], keyPoints: [
        { term: 'Enthalpy', detail: 'State function $H = U + PV$ tracking heat released or absorbed at constant pressure.' },
        { term: 'Hess’s Law', detail: 'Total reaction enthalpy equals the sum of steps regardless of intermediate reaction pathway.' },
      ] },
      { id: 'gibbs-spontaneity', title: 'Gibbs Free Energy and Thermodynamic Coupling', paragraphs: [
        'Reaction spontaneity at constant $T$ and $P$ obeys $\\Delta G = \\Delta H - T\\Delta S$: exothermic heat release and rising disorder both drive $\\Delta G < 0$. Crucially, living cells run uphill endergonic syntheses ($\\Delta G > 0$) by *coupling* them to strongly favorable ATP hydrolysis ($\\Delta G \\approx -30.5\\,\\text{kJ/mol}$).'
      ], principle: { label: 'Gibbs Free Energy & Equilibrium', statement: '$$\\Delta G = \\Delta H - T\\Delta S, \\qquad \\Delta G^\\circ = -RT\\ln K$$' }, keyPoints: [
        { term: 'Exothermic Reaction', detail: 'Transformation releasing heat into surroundings ($\\Delta H < 0$), typically forming stronger bonds.' },
        { term: 'Reaction Coupling', detail: 'Pairing an unfavorable reaction with a highly exergonic step so combined $\\Delta G_{\\text{net}} < 0$.' },
      ] },
      { id: 'four-sign-regimes', title: 'Temperature Dependence of Spontaneity', paragraphs: [
        'When $\\Delta H$ and $\\Delta S$ share the same sign, temperature $T$ flips spontaneity at crossover $T^* = \\Delta H / \\Delta S$ (ice melting above $0^\\circ\\text{C}$ is entropy-driven).'
      ], comparison: { heading: 'Four Sign Cases of $\\Delta G = \\Delta H - T\\Delta S$', columns: ['Signs ($\\Delta H, \\Delta S$)', 'Spontaneous When', 'Classic Example'], rows: [['$(-, +)$', 'All temperatures $T$', 'Combustion of gasoline'], ['$(+, +)$', 'High $T$ ($T > \\Delta H/\\Delta S$)', 'Melting ice / evaporation'], ['$(-, -)$', 'Low $T$ ($T < \\Delta H/\\Delta S$)', 'Freezing water']] } },
    ],
    thinkers: [
      { name: 'Germain Hess', years: '1802–1850', contribution: 'Discovered path-independence of reaction heat sums before formal thermodynamics.' },
      { name: 'Josiah Willard Gibbs', years: '1839–1903', contribution: 'Defined free energy governing chemical equilibrium and phase rules.' },
    ],
    coreTerms: ['Enthalpy', 'Hess’s Law', 'Exothermic Reaction', 'Reaction Coupling', 'Endergonic', 'Standard State'],
    takeaways: ['Enthalpy measures heat balance; entropy measures dispersal; Gibbs energy decides direction.', 'Endergonic reactions proceed smoothly when coupled to strongly exergonic drivers like ATP.', '$\\Delta G^\\circ = -RT\\ln K$ links laboratory equilibrium constants directly to thermodynamics.'],
  },
  {
    id: 'chem-05', number: '05', slug: 'kinetics-catalysis-activation', part: 'Physical Chemistry', domain: 'Kinetics',
    title: 'Chemical Kinetics, Catalysis & Activation Energy',
    subtitle: 'Rate laws, reaction orders, Arrhenius equation, collision theory, mechanisms, and catalysis.',
    summary: 'How fast reactions occur, why diamonds persist, and how catalysts accelerate chemistry.',
    readTime: '7 min read', relatedModel: 'arrhenius-kinetics',
    sections: [
      { id: 'rate-laws-order', title: 'Rate Laws and Mechanisms', paragraphs: [
        'Thermodynamics says *whether* a reaction favors products; kinetics says *how fast*. Diamond is thermodynamically unstable relative to graphite, yet survives billions of years because of a huge kinetic barrier. Reaction rates obey empirical rate laws $r = k[A]^m[B]^n$ whose exponents are determined experimentally from elementary collision steps—controlled by the slowest *rate-determining step*.'
      ], keyPoints: [
        { term: 'Rate Constant', detail: 'Temperature-sensitive proportionality factor $k$ in a chemical rate law.' },
        { term: 'Rate-Determining Step', detail: 'Slowest elementary step inside a multi-step mechanism, acting as the kinetic bottleneck.' },
      ] },
      { id: 'arrhenius-catalysts', title: 'Activation Energy and Catalysis', paragraphs: [
        'Reactants must surmount an energy crest—the transition state with activation energy $E_a$—before rearranging bonds. The Arrhenius equation $k = A e^{-E_a/(RT)}$ makes rates grow exponentially with temperature or falling barrier height. Catalysts (platinum surfaces, biological enzymes) speed reactions dramatically by providing an *alternate lower-$E_a$ pathway* without being consumed or shifting equilibrium $K$.'
      ], principle: { label: 'Arrhenius Equation', statement: '$$k(T) = A\\,e^{-E_a / (RT)}$$' }, keyPoints: [
        { term: 'Activation Energy', detail: 'Minimum energy barrier $E_a$ required to reach the transition state during molecular collision.' },
        { term: 'Catalyst', detail: 'Substance accelerating forward and reverse rates equally by lowering $E_a$ without altering $\\Delta G$.' },
      ] },
      { id: 'enzyme-kinetics', title: 'Enzyme Saturation and Half-Life', paragraphs: [
        'First-order decay ($r = k[A]$) displays constant half-life $t_{1/2} = \\ln 2 / k$, governing both radioactive decay and blood drug clearance. Enzymes obey Michaelis–Menten saturation kinetics as active sites fill.'
      ], comparison: { heading: 'Integrated Rate Laws', columns: ['Order', 'Linear Plot', 'Half-Life Scaling'], rows: [['Zero-order', '$[A]$ vs. $t$', '$[A]_0 / (2k)$'], ['First-order', '$\\ln[A]$ vs. $t$', '$\\ln 2 / k$ (constant)'], ['Second-order', '$1/[A]$ vs. $t$', '$1 / (k[A]_0)$']] } },
    ],
    thinkers: [
      { name: 'Svante Arrhenius', years: '1859–1927', contribution: 'Quantified exponential temperature dependence of reaction rates via activation energy.' },
      { name: 'Henry Eyring', years: '1901–1981', contribution: 'Formulated transition-state theory describing reaction crests on potential energy surfaces.' },
    ],
    coreTerms: ['Rate Constant', 'Rate-Determining Step', 'Activation Energy', 'Catalyst', 'Transition State', 'Half-Life'],
    takeaways: ['Spontaneous reactions can remain frozen for ages if activation energy $E_a$ is high.', 'Catalysts lower activation barriers without changing $\\Delta G$ or equilibrium composition.', 'First-order processes exhibit concentration-independent constant half-life.'],
  },
  {
    id: 'chem-06', number: '06', slug: 'equilibrium-acids-bases-buffers', part: 'Physical Chemistry', domain: 'Equilibrium',
    title: 'Chemical Equilibrium, Acids, Bases & Buffers',
    subtitle: 'Dynamic equilibrium, Le Chatelier’s principle, Brønsted–Lowry acidity, pH, titration, and buffers.',
    summary: 'Reversible reactions, proton transfer, and why blood resists dramatic pH swings.',
    readTime: '7 min read', relatedModel: 'titration-curve',
    sections: [
      { id: 'dynamic-equilibrium', title: 'Dynamic Equilibrium and Le Chatelier’s Principle', paragraphs: [
        'At equilibrium, forward and reverse rates become equal so macroscopic concentrations stay flat even though molecules react continuously. Comparing reaction quotient $Q$ to constant $K$ predicts direction: $Q < K$ drives forward; $Q > K$ reverses. Le Chatelier’s principle notes perturbed equilibria shift to partially counteract imposed changes in concentration, pressure, or temperature.'
      ], keyPoints: [
        { term: 'Equilibrium Constant', detail: 'Activity ratio $K = [\\text{products}]/[\\text{reactants}]$ at dynamic equilibrium, dependent solely on temperature.' },
        { term: 'Le Chatelier’s Principle', detail: 'Qualitative rule: shifting concentrations, pressure, or $T$ pushes equilibrium to oppose the applied stress.' },
      ] },
      { id: 'acids-bases-ph', title: 'Brønsted–Lowry Acidity and Buffer Chemistry', paragraphs: [
        'Brønsted–Lowry acids donate protons ($\\text{H}^+$); bases accept them (Lewis acids generalize further to electron-pair acceptors). Water auto-ionizes to $K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] = 10^{-14}$ at $25^\\circ\\text{C}$, defining $\\text{pH} = -\\log_{10}[\\text{H}_3\\text{O}^+]$.',
        'A buffer pairs a weak acid with its conjugate base in comparable amounts, absorbing added acid or base inside a narrow band governed by the Henderson–Hasselbalch equation (e.g., human blood buffered near pH $7.4$ by carbonic acid/bicarbonate).'
      ], principle: { label: 'Henderson–Hasselbalch Equation', statement: '$$\\text{pH} = \\text{p}K_a + \\log_{10}\\frac{[\\text{A}^-]}{[\\text{HA}]}$$' }, keyPoints: [
        { term: 'Buffer Solution', detail: 'Mixture of weak acid and conjugate base resisting large pH changes upon small strong acid/base additions.' },
        { term: 'Brønsted–Lowry Acid', detail: 'Any molecular species capable of donating a proton ($\\text{H}^+$) to a base.' },
      ] },
      { id: 'titration-solubility', title: 'Titrations and Equivalence Points', paragraphs: [
        'During a weak-acid titration, pH changes sluggishly near the half-equivalence point ($\\text{pH} = \\text{p}K_a$) before spiking steeply across the equivalence point where moles of titrant exactly match analyte.'
      ], comparison: { heading: 'Acid–Base Definitions', columns: ['Theory', 'Acid', 'Base'], rows: [['Arrhenius', 'Produces $\\text{H}^+$ in water', 'Produces $\\text{OH}^-$ in water'], ['Brønsted–Lowry', 'Proton donor', 'Proton acceptor'], ['Lewis', 'Electron-pair acceptor', 'Electron-pair donor']] } },
    ],
    thinkers: [
      { name: 'Henry Louis Le Chatelier', years: '1850–1936', contribution: 'Formulated the equilibrium response principle guiding industrial Haber–Bosch synthesis.' },
      { name: 'Johannes Brønsted', years: '1879–1947', contribution: 'Generalized acid–base reactions beyond water via proton-transfer theory.' },
    ],
    coreTerms: ['Equilibrium Constant', 'Le Chatelier’s Principle', 'Buffer Solution', 'Brønsted–Lowry Acid', 'Lewis Acid', 'Equivalence Point'],
    takeaways: ['Dynamic equilibrium balances equal nonzero forward and reverse rates.', 'Buffers achieve peak resistance to pH shifts right at $\\text{pH} = \\text{p}K_a$.', 'Lewis acidity extends proton transfer to encompass metal catalysis and organic electrophiles.'],
  },
];
