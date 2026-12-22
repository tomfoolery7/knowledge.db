import type { Chapter } from '../types';

export const CHEMISTRY_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'chem-07', number: '07', slug: 'electrochemistry-redox-corrosion', part: 'Physical Chemistry', domain: 'Electrochemistry',
    title: 'Electrochemistry, Redox & Corrosion',
    subtitle: 'Oxidation states, galvanic cells, Nernst equation, lithium-ion batteries, electrolysis, and corrosion.',
    summary: 'Converting chemical free energy directly into electric voltage and vice versa.',
    readTime: '6 min read',
    sections: [
      { id: 'redox-cells', title: 'Oxidation–Reduction and Galvanic Cells', paragraphs: [
        'Redox reactions transfer electrons: oxidation loses electrons (at the *anode*), reduction gains electrons (at the *cathode*). Separating the two half-reactions with an external wire and ionic salt bridge converts chemical $\\Delta G = -nFE_{\\text{cell}}$ into usable voltage.'
      ], keyPoints: [
        { term: 'Galvanic Cell', detail: 'Spontaneous electrochemical cell converting negative $\\Delta G$ into electrical work (batteries, fuel cells).' },
        { term: 'Oxidation State', detail: 'Bookkeeping charge assigned to an atom assuming shared bond electrons belong to the more electronegative partner.' },
      ] },
      { id: 'nernst-batteries', title: 'The Nernst Equation and Energy Storage', paragraphs: [
        'Real cell potential drifts as reactants deplete, described by the Nernst equation. Rechargeable lithium-ion batteries shuttle $\\text{Li}^+$ ions reversibly between graphite and layered transition-metal oxide cathodes, packing high energy density with modest weight.'
      ], principle: { label: 'Nernst Equation', statement: '$$E = E^\\circ - \\frac{RT}{nF}\\ln Q$$' }, keyPoints: [
        { term: 'Nernst Equation', detail: 'Relates voltage of an electrochemical cell to standard potential $E^\\circ$ and reaction quotient $Q$.' },
        { term: 'Electrolysis', detail: 'Using external electrical current to drive non-spontaneous chemical synthesis (e.g., aluminum smelting, green hydrogen).' },
      ] },
      { id: 'corrosion', title: 'Corrosion and Sacrificial Protection', paragraphs: [
        'Rusting iron forms an unintended surface galvanic cell. Bolting a more reactive metal like zinc (galvanizing) creates a sacrificial anode that oxidizes preferentially, sparing steel hulls and pipelines.'
      ], comparison: { heading: 'Galvanic vs. Electrolytic Cells', columns: ['Feature', 'Galvanic (Battery)', 'Electrolytic (Charging)'], rows: [['Spontaneity', '$\\Delta G < 0$, $E > 0$', '$\\Delta G > 0$, external $V$'], ['Anode sign', 'Negative ($-$)', 'Positive ($+$)'], ['Role', 'Generates power', 'Drives synthesis / stores charge']] } },
    ],
    thinkers: [
      { name: 'Alessandro Volta', years: '1745–1827', contribution: 'Built the first continuous chemical battery (voltaic pile, 1800).' },
      { name: 'Walther Nernst', years: '1864–1941', contribution: 'Derived the concentration dependence of cell voltages and stated the Third Law.' },
    ],
    coreTerms: ['Galvanic Cell', 'Oxidation State', 'Nernst Equation', 'Electrolysis', 'Sacrificial Anode', 'Faraday Constant'],
    takeaways: ['Oxidation always occurs at the anode and reduction at the cathode.', 'Cell voltage tracks Gibbs free energy directly via $\\Delta G = -nFE$.', 'Sacrificial zinc prevents iron corrosion by becoming the preferred anode.'],
  },
  {
    id: 'chem-08', number: '08', slug: 'inorganic-coordination-main-group', part: 'Physical Chemistry', domain: 'Inorganic Chemistry',
    title: 'Inorganic, Coordination & Main-Group Chemistry',
    subtitle: 'Crystal structures, transition-metal complexes, crystal-field splitting, catalysis, and minerals.',
    summary: 'Chemistry across the whole periodic table—from silicate rocks to hemoglobin iron.',
    readTime: '6 min read',
    sections: [
      { id: 'coordination', title: 'Coordination Complexes and Ligands', paragraphs: [
        'Transition metals use vacant $d$-orbitals to bind electron-donating *ligands* (water, ammonia, porphyrin rings) into geometric complexes. Electrostatic ligand repulsion splits $d$-orbital energies by $\\Delta_{\\text{oct}}$ (Crystal Field Theory), explaining why transition-metal solutions glow vivid colors and switch between high-spin and low-spin magnetism.'
      ], keyPoints: [
        { term: 'Coordination Complex', detail: 'Central metal cation surrounded by covalently bonded electron-pair-donating ligands.' },
        { term: 'Crystal Field Splitting', detail: 'Ligand-induced energy separation between $d$-orbitals governing optical color and magnetic spin.' },
      ] },
      { id: 'main-group-solids', title: 'Main-Group Diversity and Extended Solids', paragraphs: [
        'Silicon–oxygen tetrahedra polymerize into quartz, mica, and clays forming Earth’s crust; nitrogen’s strong triple bond ($945\\,\\text{kJ/mol}$) demands iron-catalyzed Haber–Bosch synthesis to feed global agriculture.'
      ], keyPoints: [
        { term: 'Chelate Effect', detail: 'Extra thermodynamic stability gained when a multi-dentate ligand wraps around one metal ion at multiple donor sites.' },
        { term: 'Haber–Bosch Process', detail: 'High-pressure catalytic fixation of atmospheric $\\text{N}_2$ into ammonia fertilizer.' },
      ] },
      { id: 'bioinorganic', title: 'Metals in Biology', paragraphs: [
        'Hemoglobin coordinates $\\text{Fe}^{2+}$ inside a heme ring to ferry oxygen, chlorophyll uses $\\text{Mg}^{2+}$ to harvest photons, and cisplatin uses platinum to cross-link tumor DNA.'
      ], comparison: { heading: 'Common Complex Geometries', columns: ['Coordination #', 'Typical Geometry', 'Example'], rows: [['4', 'Tetrahedral or square planar', 'Cisplatin, $[\\text{NiCl}_4]^{2-}$'], ['6', 'Octahedral', '$[\\text{Fe(CN)}_6]^{4-}$, hemoglobin'], ['2', 'Linear', '$[\\text{Ag(NH}_3)_2]^+$']] } },
    ],
    thinkers: [
      { name: 'Alfred Werner', years: '1866–1919', contribution: 'Founded coordination chemistry, explaining octahedral geometry of metal complexes.' },
      { name: 'Fritz Haber', years: '1868–1934', contribution: 'Developed catalytic ammonia synthesis transforming global food production.' },
    ],
    coreTerms: ['Coordination Complex', 'Crystal Field Splitting', 'Chelate Effect', 'Haber–Bosch Process', 'Ligand', 'Oxide Ceramic'],
    takeaways: ['Split $d$-orbitals give transition-metal compounds their colors, magnetism, and catalytic versatility.', 'Multidentate chelates stabilize metal ions dramatically in both medicine and biology.', 'Main-group oxides build Earth’s geological crust and industrial catalysts.'],
  },
  {
    id: 'chem-09', number: '09', slug: 'organic-structure-stereochemistry', part: 'Organic & Analytical', domain: 'Organic Chemistry',
    title: 'Organic Chemistry: Structure, Stereochemistry & Mechanisms',
    subtitle: 'Carbon bonding, functional groups, chirality, enantiomers, resonance, and arrow-pushing mechanisms.',
    summary: 'Understanding how carbon builds vast 3D molecular architectures and reacts predictably.',
    readTime: '7 min read',
    sections: [
      { id: 'carbon-stereochemistry', title: 'Functional Groups and 3D Chirality', paragraphs: [
        'Carbon’s tetravalent stability lets it form chains, rings, and multiple bonds functionalized by oxygen, nitrogen, and halogens. When a carbon binds four distinct groups, it becomes *chiral*, producing non-superimposable mirror-image *enantiomers*. Though sharing identical boiling points, enantiomers interact differently with chiral biological receptors—explaining why one drug isomer cures while its mirror can be inactive or toxic.'
      ], keyPoints: [
        { term: 'Chirality', detail: 'Geometric property of a molecule non-superimposable on its mirror image, yielding distinct enantiomers.' },
        { term: 'Resonance', detail: 'Delocalization of $\\pi$ or lone-pair electrons across adjacent atoms, lowering energy and stabilizing ions.' },
      ] },
      { id: 'mechanisms', title: 'Nucleophiles, Electrophiles, and Substitution', paragraphs: [
        'Nearly all organic mechanisms involve electron-rich *nucleophiles* attacking electron-poor *electrophiles*. Bimolecular $\\text{S}_N2$ attacks in one concerted backside step (inverting stereochemistry); unimolecular $\\text{S}_N1$ forms a planar carbocation intermediate first (racemizing stereochemistry). Competing elimination pathways ($\\text{E1}/\\text{E2}$) yield alkenes.'
      ], keyPoints: [
        { term: 'Nucleophile', detail: 'Electron-pair-rich species attracted to positively polarized carbon centers.' },
        { term: 'Electrophile', detail: 'Electron-deficient species accepting an electron pair to form a new covalent bond.' },
      ] },
      { id: 'conformation', title: 'Conformational Analysis and Sterics', paragraphs: [
        'Single bonds rotate freely at room temperature, steering cyclohexane into strain-free chair conformations where bulky groups prefer roomier equatorial slots.'
      ], comparison: { heading: '$\\text{S}_N1$ vs. $\\text{S}_N2$ Substitution', columns: ['Feature', '$\\text{S}_N2$', '$\\text{S}_N1$'], rows: [['Rate law', '$k[\\text{RX}][\\text{Nu}]$', '$k[\\text{RX}]$'], ['Favored substrate', 'Methyl / primary', 'Tertiary / allylic'], ['Stereochemistry', 'Walden inversion', 'Racemic mixture']] } },
    ],
    thinkers: [
      { name: 'Louis Pasteur', years: '1822–1895', contribution: 'Manually separated mirror-image tartrate crystals, discovering molecular chirality (1848).' },
      { name: 'Christopher Ingold', years: '1893–1970', contribution: 'Codified $\\text{S}_N1/\\text{S}_N2$ mechanisms, nucleophiles, and electrophiles.' },
    ],
    coreTerms: ['Chirality', 'Resonance', 'Nucleophile', 'Electrophile', 'Enantiomer', 'Substitution Mechanism'],
    takeaways: ['Mirror-image enantiomers behave identically in achiral solvents but divergently inside living receptors.', 'Curved arrow-pushing tracks electron pairs from nucleophiles directly into electrophiles.', 'Resonance delocalization stabilizes conjugate bases and reactive intermediates.'],
  },
  {
    id: 'chem-10', number: '10', slug: 'organic-synthesis-aromaticity', part: 'Organic & Analytical', domain: 'Organic Chemistry',
    title: 'Organic Chemistry: Aromaticity, Synthesis & Catalysis',
    subtitle: 'Hückel aromaticity, carbonyl reactivity, retrosynthesis, protecting groups, and cross-coupling.',
    summary: 'Designing multi-step synthetic routes to medicines, dyes, and natural products.',
    readTime: '7 min read',
    sections: [
      { id: 'aromaticity', title: 'Aromaticity and Hückel’s Rule', paragraphs: [
        'Cyclic, planar, fully conjugated rings holding $4n + 2$ $\\pi$-electrons (benzene: $n = 1, 6\\,\\pi$-electrons) gain extraordinary *aromatic stabilization*, preferring substitution over addition to preserve the intact $\\pi$-ring.'
      ], keyPoints: [
        { term: 'Aromaticity', detail: 'Special resonance stability of planar cyclic systems holding $4n+2$ delocalized $\\pi$-electrons.' },
        { term: 'Carbonyl Group', detail: 'Polarized $\\text{C}=\\text{O}$ unit central to aldehydes, ketones, esters, amides, and biochemical pathways.' },
      ] },
      { id: 'synthesis-coupling', title: 'Retrosynthesis and Palladium Cross-Coupling', paragraphs: [
        'Chemists plan complex targets backward—*retrosynthesis*—disconnecting carbon skeletons into simpler commercial building blocks. Palladium-catalyzed cross-coupling reactions (Suzuki, Heck, Negishi) stitch carbon–carbon bonds selectively under mild conditions, revolutionizing modern pharmaceutical manufacturing.'
      ], keyPoints: [
        { term: 'Retrosynthesis', detail: 'Backward problem-solving method breaking complex target molecules into progressively simpler precursors.' },
        { term: 'Cross-Coupling', detail: 'Metal-catalyzed formation of new $\\text{C–C}$ bonds between functionalized aromatic or vinyl fragments.' },
      ] },
      { id: 'green-chem', title: 'Atom Economy and Selectivity', paragraphs: [
        'Modern synthesis prioritizes *chemo-, regio-, and stereoselectivity* alongside atom economy and benign solvents to minimize waste.'
      ], comparison: { heading: 'Carbonyl Functional Hierarchy', columns: ['Group', 'Formula Motif', 'Typical Reactivity'], rows: [['Acid chloride', '$\\text{RCOCl}$', 'Highest (rapid acylation)'], ['Ester / Amide', '$\\text{RCOOR\'}$, $\\text{RCONR\'}_2$', 'Moderate / stabilized (proteins)'], ['Aldehyde / Ketone', '$\\text{RCHO}$, $\\text{RCOR\'}$', 'Reversible nucleophilic addition']] } },
    ],
    thinkers: [
      { name: 'August Kekulé', years: '1829–1896', contribution: 'Proposed the cyclic conjugated ring structure of benzene.' },
      { name: 'E. J. Corey', years: '1928–', contribution: 'Formalized systematic retrosynthetic analysis for complex natural products.' },
    ],
    coreTerms: ['Aromaticity', 'Carbonyl Group', 'Retrosynthesis', 'Cross-Coupling', 'Stereoselectivity', 'Functional Group'],
    takeaways: ['Hückel’s $4n+2$ rule predicts exceptional ring stability across aromatic hydrocarbons and heterocycles.', 'Amide resonance makes peptide backbones durable enough to build proteins.', 'Retrosynthesis turns total synthesis from guesswork into modular planning.'],
  },
  {
    id: 'chem-11', number: '11', slug: 'analytical-chemistry-spectroscopy', part: 'Organic & Analytical', domain: 'Analytical Chemistry',
    title: 'Analytical Chemistry & Spectroscopy',
    subtitle: 'Beer–Lambert law, chromatography, mass spectrometry, infrared, and NMR structure determination.',
    summary: 'How chemists separate mixtures, weigh molecules, and map every atom non-destructively.',
    readTime: '6 min read',
    sections: [
      { id: 'separations-ms', title: 'Chromatography and Mass Spectrometry', paragraphs: [
        'Before identifying trace compounds inside blood or seawater, chemists separate them using chromatography (GC/HPLC), exploiting differing affinities between a mobile fluid and stationary column. Mass spectrometry (MS) ionizes molecules and separates fragments by mass-to-charge ratio $m/z$, pinpointing molecular formulas accurately.'
      ], keyPoints: [
        { term: 'Chromatography', detail: 'Separation technique partitioning mixture components differentially between mobile and stationary phases.' },
        { term: 'Mass Spectrometry', detail: 'Method ionizing analytes to measure molecular weight and diagnostic fragmentation via $m/z$.' },
      ] },
      { id: 'spectroscopy', title: 'UV–Vis, IR, and NMR Spectroscopy', paragraphs: [
        'Light–matter resonance fingerprints structure: UV–Vis tracks electronic conjugation via the Beer–Lambert law ($A = \\varepsilon b c$); infrared (IR) detects characteristic bond vibrations (like sharp carbonyl stretches near $1700\\,\\text{cm}^{-1}$); Nuclear Magnetic Resonance (NMR) probes local magnetic environments of $^1\\text{H}$ and $^{13}\\text{C}$ nuclei—mapping full atomic connectivity directly.'
      ], principle: { label: 'Beer–Lambert Law', statement: '$$A = \\varepsilon\\,b\\,c = \\log_{10}(I_0 / I)$$' }, keyPoints: [
        { term: 'NMR Spectroscopy', detail: 'Radiofrequency magnetic technique resolving individual atomic environments and neighbor coupling.' },
        { term: 'Beer–Lambert Law', detail: 'Linear proportionality linking optical absorbance $A$ to path length $b$ and molar concentration $c$.' },
      ] },
      { id: 'validation', title: 'Precision, Accuracy, and Detection Limits', paragraphs: [
        'Rigorous analytical workflows calibrate against reference standards to separate random spread (*precision*) from systematic bias (*accuracy*) and establish limits of detection.'
      ], comparison: { heading: 'Core Structural Spectroscopy', columns: ['Technique', 'Physical Transition', 'Primary Information'], rows: [['IR', 'Bond vibrations', 'Functional groups (O–H, C=O)'], ['Mass Spec', 'Molecular ionization', 'Exact mass & formula'], ['NMR', 'Nuclear spin flip', 'Complete carbon/proton map']] } },
    ],
    thinkers: [
      { name: 'Isidor Isaac Rabi', years: '1898–1988', contribution: 'Discovered nuclear magnetic resonance in molecular beams.' },
      { name: 'Mikhail Tsvet', years: '1872–1919', contribution: 'Invented column chromatography to separate plant pigments.' },
    ],
    coreTerms: ['Chromatography', 'Mass Spectrometry', 'NMR Spectroscopy', 'Beer–Lambert Law', 'Infrared Spectroscopy', 'Accuracy vs. Precision'],
    takeaways: ['Combining chromatography, MS, IR, and NMR uniquely reconstructs unknown molecular structures.', 'Each wavelength band probes a different physical motion—spins, vibrations, or electrons.', 'Linear Beer–Lambert calibration powers rapid clinical and environmental assays.'],
  },
  {
    id: 'chem-12', number: '12', slug: 'biochemistry-polymers-materials', part: 'Organic & Analytical', domain: 'Materials & Bio',
    title: 'Biochemistry, Polymers & Materials Chemistry',
    subtitle: 'Macromolecules, amino acids, polymerization, thermoplastics, composites, and nanomaterials.',
    summary: 'Scaling organic bonding up into proteins, DNA, plastics, batteries, and advanced materials.',
    readTime: '6 min read',
    sections: [
      { id: 'biomolecules', title: 'Macromolecules of Life', paragraphs: [
        'Cells polymerize four modular families: amino acids fold via peptide bonds into catalytic *proteins*, nucleotides assemble into information-bearing *DNA/RNA*, monosaccharides build *polysaccharides* for fuel and structure, and amphiphilic *lipids* self-assemble into bilayer membranes.'
      ], keyPoints: [
        { term: 'Polymerization', detail: 'Linking repeating monomer units into long macromolecules via addition or condensation reactions.' },
        { term: 'Amino Acid', detail: 'Bifunctional building block carrying amine, carboxylic acid, and variable side-chain chemistry.' },
      ] },
      { id: 'synthetic-polymers', title: 'Thermoplastics, Thermosets, and Elastomers', paragraphs: [
        'Chain architecture sets bulk mechanics: linear/branched *thermoplastics* (polyethylene, PET) soften and melt upon heating; cross-linked *thermosets* (epoxy, vulcanized rubber) cure permanently; lightly cross-linked *elastomers* stretch reversibly through entropic recoil.'
      ], keyPoints: [
        { term: 'Glass Transition', detail: 'Temperature $T_g$ below which amorphous polymer chains freeze rigidly into a brittle glass.' },
        { term: 'Nanomaterial', detail: 'Engineered structure (<100 nm) where high surface-to-volume ratios or quantum confinement alter properties.' },
      ] },
      { id: 'sustainable-materials', title: 'Circular Materials Design', paragraphs: [
        'Green chemistry designs biodegradable polyesters, chemical depolymerization catalysts, and cobalt-free batteries to close industrial material loops.'
      ], comparison: { heading: 'Polymer Classes', columns: ['Class', 'Chain Architecture', 'Thermal Response'], rows: [['Thermoplastic', 'Linear / branched', 'Remelts & recyclable'], ['Thermoset', 'Dense covalent network', 'Chars; cannot remelt'], ['Elastomer', 'Sparse cross-links', 'High elastic stretch']] } },
    ],
    thinkers: [
      { name: 'Hermann Staudinger', years: '1881–1965', contribution: 'Proved polymers are covalently linked giant macromolecules rather than loose colloids.' },
      { name: 'Stephanie Kwolek', years: '1923–2014', contribution: 'Invented liquid-crystalline Kevlar fibers with extraordinary strength-to-weight ratio.' },
    ],
    coreTerms: ['Polymerization', 'Amino Acid', 'Glass Transition', 'Nanomaterial', 'Thermoplastic', 'Thermoset'],
    takeaways: ['Both living proteins and industrial plastics rely on repeating monomer polymerization.', 'Cross-link density sharply divides remeltable thermoplastics from rigid thermosets.', 'Surface energy and quantum confinement make nanoscale materials distinct from bulk solids.'],
  },
];
