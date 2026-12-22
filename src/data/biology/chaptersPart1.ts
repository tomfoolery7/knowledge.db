import type { Chapter } from '../types';

export const BIOLOGY_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'bio-01', number: '01', slug: 'cell-theory-organelles-membranes', part: 'Cells & Molecular Life', domain: 'Cell Biology',
    title: 'Cell Theory, Organelles & Membrane Transport',
    subtitle: 'Prokaryotes vs. eukaryotes, phospholipid bilayers, endosymbiosis, and active/passive transport.',
    summary: 'The universal structural unit of life and the semipermeable membranes organizing it.',
    readTime: '6 min read',
    sections: [
      { id: 'cell-theory', title: 'Cell Theory and Compartmentalization', paragraphs: [
        'All known organisms consist of one or more membrane-bounded cells arising from preexisting cells. Bacteria and archaea (*prokaryotes*) operate compactly without internal nuclei, while *eukaryotes* compartmentalize DNA (nucleus), energy generation (mitochondria), photosynthesis (chloroplasts), and protein trafficking (ER, Golgi)—with mitochondria descending from ancient engulfed aerobic bacteria (*endosymbiosis*).'
      ], keyPoints: [
        { term: 'Cell Theory', detail: 'Foundational principle that cells are the basic unit of life and arise exclusively from division of preexisting cells.' },
        { term: 'Endosymbiosis', detail: 'Evolutionary origin of eukaryotic mitochondria and chloroplasts from engulfed prokaryotic symbionts.' },
      ] },
      { id: 'membrane-transport', title: 'Phospholipid Bilayers and Transport', paragraphs: [
        'Amphiphilic phospholipids assemble spontaneously into fluid bilayers hydrophobic inside and hydrophilic outside. Small nonpolar gases diffuse passively down gradients, *facilitated diffusion* opens selective protein channels, *osmosis* balances water potential, and *active transport* (e.g., $\\text{Na}^+/\\text{K}^+$ ATPase) burns ATP to pump ions steeply uphill.'
      ], keyPoints: [
        { term: 'Phospholipid Bilayer', detail: 'Self-assembling double molecular membrane forming the selective boundary of every living cell.' },
        { term: 'Active Transport', detail: 'Energy-consuming protein pumping moving solutes against their electrochemical concentration gradient.' },
      ] },
      { id: 'sa-ratio', title: 'Surface-Area-to-Volume Constraints', paragraphs: [
        'As a sphere grows, volume scales as $r^3$ while membrane area scales only as $r^2$, forcing large cells to fold membranes richly or stay microscopically small.'
      ], comparison: { heading: 'Membrane Transport Modes', columns: ['Mode', 'Energy Required', 'Direction'], rows: [['Simple / Facilitated diffusion', 'None (passive)', 'Down gradient'], ['Osmosis', 'None (passive)', 'Water to higher solute'], ['Primary active pump', 'ATP hydrolysis', 'Against gradient']] } },
    ],
    thinkers: [
      { name: 'Robert Hooke', years: '1635–1703', contribution: 'Observed cork compartments microscopically and coined the term *cell* (1665).' },
      { name: 'Lynn Margulis', years: '1938–2011', contribution: 'Established endosymbiotic theory for the bacterial origins of mitochondria and plastids.' },
    ],
    coreTerms: ['Cell Theory', 'Endosymbiosis', 'Phospholipid Bilayer', 'Active Transport', 'Osmosis', 'Eukaryote'],
    takeaways: ['Every living organism is composed of cells descending continuously from earlier cells.', 'Compartmentalization lets eukaryotes run incompatible chemical reactions simultaneously.', 'Ion pumps convert ATP into electrochemical gradients powering nerves and nutrient uptake.'],
  },
  {
    id: 'bio-02', number: '02', slug: 'macromolecules-enzymes-metabolism', part: 'Cells & Molecular Life', domain: 'Biochemistry',
    title: 'Biological Macromolecules, Enzymes & Metabolism',
    subtitle: 'Proteins, folding, enzymatic transition-state stabilization, Michaelis–Menten kinetics, and ATP.',
    summary: 'How protein catalysts accelerate cellular chemistry millions of times under mild conditions.',
    readTime: '7 min read', relatedModel: 'enzyme-kinetics',
    sections: [
      { id: 'proteins-enzymes', title: 'Protein Structure and Enzyme Catalysis', paragraphs: [
        'Linear chains of 20 amino acids fold hierarchically (primary sequence → $\\alpha$-helices/$\\beta$-sheets → 3D tertiary domain → multi-subunit quaternary complex) driven largely by hiding hydrophobic residues from water. *Enzymes* bind substrates inside precision active sites, stabilizing transition states to speed biochemical reactions by $10^6$–$10^{12}\\times$ at body temperature.'
      ], keyPoints: [
        { term: 'Enzyme', detail: 'Biological catalyst (typically protein) accelerating specific reactions via transition-state stabilization.' },
        { term: 'Allosteric Regulation', detail: 'Control of enzyme activity via regulatory molecules binding distal sites outside the active pocket.' },
      ] },
      { id: 'mm-kinetics', title: 'Michaelis–Menten Saturation Kinetics', paragraphs: [
        'At low substrate $[S]$, reaction velocity grows linearly; as active sites saturate, velocity plateaus at $V_{\\max}$. The Michaelis constant $K_m$ equals the substrate concentration yielding half-maximal speed—measuring inverse binding affinity. Competitive inhibitors raise apparent $K_m$ (outcompeted at high $[S]$), while noncompetitive inhibitors depress $V_{\\max}$.'
      ], principle: { label: 'Michaelis–Menten Equation', statement: '$$v = \\frac{V_{\\max}[S]}{K_m + [S]}$$' }, keyPoints: [
        { term: 'Michaelis Constant', detail: 'Substrate concentration $K_m$ at which enzyme velocity reaches $V_{\\max}/2$.' },
        { term: 'ATP', detail: 'Adenosine triphosphate: universal cellular energy currency coupling exergonic catabolism to biosynthesis.' },
      ] },
      { id: 'metabolic-networks', title: 'Catabolism vs. Anabolism', paragraphs: [
        'Metabolic pathways split cleanly into energy-harvesting *catabolism* (breaking sugars/fats to ATP) and building *anabolism* (synthesizing DNA, lipids, and proteins).'
      ], comparison: { heading: 'Enzyme Inhibition Types', columns: ['Inhibitor', 'Effect on $V_{\\max}$', 'Effect on Apparent $K_m$'], rows: [['Competitive', 'Unchanged', 'Increases'], ['Noncompetitive', 'Decreases', 'Unchanged'], ['Uncompetitive', 'Decreases', 'Decreases']] } },
    ],
    thinkers: [
      { name: 'Leonor Michaelis & Maud Menten', years: '1875–1949 / 1879–1960', contribution: 'Derived the classic saturation equation describing enzyme–substrate kinetics (1913).' },
      { name: 'Dorothy Hodgkin', years: '1910–1994', contribution: 'Resolved 3D crystal structures of penicillin, vitamin B12, and insulin.' },
    ],
    coreTerms: ['Enzyme', 'Allosteric Regulation', 'Michaelis Constant', 'ATP', 'Competitive Inhibition', 'Protein Folding'],
    takeaways: ['A protein’s 3D active-site shape specifies both substrate selectivity and catalytic speed.', 'Competitive inhibitors raise apparent $K_m$ without lowering theoretical $V_{\\max}$.', 'Cells run feedback-regulated enzymatic cascades anchored by ATP energy coupling.'],
  },
  {
    id: 'bio-03', number: '03', slug: 'cellular-respiration-photosynthesis', part: 'Cells & Molecular Life', domain: 'Bioenergetics',
    title: 'Cellular Respiration & Photosynthesis',
    subtitle: 'Glycolysis, citric acid cycle, oxidative phosphorylation, chemiosmosis, and the Calvin cycle.',
    summary: 'How sunlight powers carbon fixation and how mitochondria extract ATP using proton gradients.',
    readTime: '6 min read',
    sections: [
      { id: 'respiration', title: 'Cellular Respiration and Chemiosmosis', paragraphs: [
        'Cells extract chemical energy from glucose stepwise: *glycolysis* in the cytosol nets 2 ATP and pyruvate; the mitochondrial *citric acid cycle* harvests high-energy electron carriers ($\\text{NADH}, \\text{FADH}_2$); the *electron transport chain* pumps protons across the inner membrane, spinning rotary turbine *ATP synthase* (~30–32 ATP total per glucose) with oxygen serving as terminal electron acceptor.'
      ], keyPoints: [
        { term: 'Chemiosmosis', detail: 'Coupling transmembrane proton-motive force directly to mechanical ATP synthesis.' },
        { term: 'ATP Synthase', detail: 'Rotary molecular turbine driving $\\text{ADP} + \\text{P}_i \\to \\text{ATP}$ using proton flow.' },
      ] },
      { id: 'photosynthesis', title: 'Photosynthesis: Light Reactions and Calvin Cycle', paragraphs: [
        'Chloroplasts reverse the carbon ledger globally: *light reactions* split water to release $\\text{O}_2$ while charging ATP and NADPH; the enzyme RuBisCO drives the *Calvin cycle*, fixing atmospheric $\\text{CO}_2$ into three-carbon sugars feeding almost every terrestrial ecosystem.'
      ], principle: { label: 'Net Photosynthesis Equation', statement: '$$6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} + h\\nu \\longrightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2$$' }, keyPoints: [
        { term: 'RuBisCO', detail: 'Abundant carbon-fixing enzyme of the Calvin cycle, capturing atmospheric $\\text{CO}_2$ into biomass.' },
        { term: 'Fermentation', detail: 'Anaerobic pathway regenerating $\\text{NAD}^+$ without oxygen, yielding only 2 ATP per glucose.' },
      ] },
      { id: 'bioenergy-compare', title: 'Complementary Planetary Cycles', paragraphs: [
        'Photosynthesis captures solar energy into reduced carbon sugars and $\\text{O}_2$; aerobic respiration burns them smoothly back to $\\text{CO}_2$ and $\\text{H}_2\\text{O}$—using the exact same chemiosmotic proton-gradient principle.'
      ], comparison: { heading: 'Respiration Stages', columns: ['Stage', 'Location', 'Primary Output'], rows: [['Glycolysis', 'Cytosol', '2 Pyruvate, 2 ATP, 2 NADH'], ['Citric Acid Cycle', 'Mitochondrial matrix', '$\\text{CO}_2$, NADH, $\\text{FADH}_2$'], ['Oxidative Phosphorylation', 'Inner membrane', '~26–28 ATP + $\\text{H}_2\\text{O}$']] } },
    ],
    thinkers: [
      { name: 'Hans Krebs', years: '1900–1981', contribution: 'Elucidated the citric acid (Krebs) cycle linking fuel breakdown to biosynthesis.' },
      { name: 'Peter Mitchell', years: '1920–1992', contribution: 'Proposed chemiosmotic proton gradients drive ATP synthesis in both mitochondria and chloroplasts.' },
    ],
    coreTerms: ['Chemiosmosis', 'ATP Synthase', 'RuBisCO', 'Fermentation', 'Glycolysis', 'Calvin Cycle'],
    takeaways: ['Both mitochondria and chloroplasts synthesize ATP via proton gradients across membranes.', 'Oxygen’s role in breathing is serving as the final electron sink of oxidative phosphorylation.', 'RuBisCO fixes nearly all organic carbon entering global food webs.'],
  },
  {
    id: 'bio-04', number: '04', slug: 'dna-replication-central-dogma', part: 'Genetics & Evolution', domain: 'Molecular Biology',
    title: 'DNA, Replication & The Central Dogma',
    subtitle: 'Double-helix base pairing, semiconservative replication, transcription, RNA splicing, and translation.',
    summary: 'How biological information is faithfully copied, transcribed, and decoded into proteins.',
    readTime: '7 min read',
    sections: [
      { id: 'dna-replication', title: 'Double Helix and Semiconservative Replication', paragraphs: [
        'Antiparallel DNA strands pair adenine–thymine (2 H-bonds) and cytosine–guanine (3 H-bonds), storing digital sequence inside a stable deoxyribose–phosphate backbone. Before cell division, DNA polymerase copies each strand *semiconservatively*—every daughter helix holds one old template and one fresh strand—with proofreading reducing errors near $10^{-9}$ per base.'
      ], keyPoints: [
        { term: 'Semiconservative Replication', detail: 'Copying mechanism yielding two daughter helices each combining one parental and one newly synthesized strand.' },
        { term: 'Central Dogma', detail: 'Directional information flow from DNA template → messenger RNA → folded amino-acid protein.' },
      ] },
      { id: 'transcription-translation', title: 'Transcription, Splicing, and The Genetic Code', paragraphs: [
        'RNA polymerase transcribes genes into mRNA; eukaryotes splice out non-coding *introns* and join *exons* (permitting alternative isoforms from one gene). Ribosomes translate three-nucleotide *codons* into amino acids using a nearly universal, redundant genetic code buffering point mutations.'
      ], keyPoints: [
        { term: 'Codon', detail: 'Three-base mRNA triplet specifying one amino acid or translation stop signal.' },
        { term: 'Alternative Splicing', detail: 'Combinatorial exon assembly letting a single gene encode multiple tissue-specific proteins.' },
      ] },
      { id: 'reverse-flow', title: 'Exceptions and Non-Coding RNA', paragraphs: [
        'Retroviruses (like HIV) run *reverse transcription* (RNA → DNA), and regulatory RNAs (miRNA, lncRNA, CRISPR guides) act directly without ever becoming proteins.'
      ], comparison: { heading: 'Central Dogma Steps', columns: ['Step', 'Primary Machine', 'Product'], rows: [['Replication', 'DNA polymerase', 'Identical DNA duplex'], ['Transcription', 'RNA polymerase', 'mRNA / functional RNA'], ['Translation', 'Ribosome + tRNA', 'Polypeptide chain']] } },
    ],
    thinkers: [
      { name: 'Rosalind Franklin', years: '1920–1958', contribution: 'Captured Photo 51 X-ray diffraction revealing the helical geometry and dimensions of DNA.' },
      { name: 'Francis Crick & James Watson', years: '1916–2004 / 1928–', contribution: 'Proposed the complementary base-pairing double helix explaining biological copying (1953).' },
    ],
    coreTerms: ['Semiconservative Replication', 'Central Dogma', 'Codon', 'Alternative Splicing', 'DNA Polymerase', 'Ribosome'],
    takeaways: ['Complementary A–T / G–C pairing automatically specifies replication fidelity.', 'Alternative splicing expands human ~20,000 genes into far more distinct protein isoforms.', 'Redundancy inside the 64-codon table cushions single-base mutations.'],
  },
  {
    id: 'bio-05', number: '05', slug: 'gene-regulation-epigenetics-genomics', part: 'Genetics & Evolution', domain: 'Genomics',
    title: 'Gene Regulation, Epigenetics & Genomics',
    subtitle: 'Transcription factors, operons, chromatin methylation, CRISPR editing, and sequencing revolutions.',
    summary: 'How identical DNA produces neurons, liver cells, and immune cells—and how genomes are read and edited.',
    readTime: '6 min read',
    sections: [
      { id: 'regulation-epigenetics', title: 'Turning Genes On and Off Without Editing DNA', paragraphs: [
        'A neuron and a skin cell share identical DNA sequences yet behave completely differently because *transcription factors*, enhancers, and *epigenetic* marks (DNA methylation, histone acetylation) open or silence specific chromatin regions.'
      ], keyPoints: [
        { term: 'Epigenetics', detail: 'Heritable-within-lineage chromatin and DNA-methylation changes modulating expression without altering sequence.' },
        { term: 'Transcription Factor', detail: 'Sequence-specific DNA-binding protein activating or repressing nearby gene transcription.' },
      ] },
      { id: 'crispr-genomics', title: 'CRISPR Gene Editing and Modern Genomics', paragraphs: [
        'Derived from bacterial antiviral memory, CRISPR–Cas9 pairs a programmable 20-nucleotide guide RNA with an endonuclease scissor to cut targeted DNA loci precisely—revolutionizing genetics, crops, and approved therapies. High-throughput sequencing slashes whole-genome cost from $3B (2003) under $500.'
      ], keyPoints: [
        { term: 'CRISPR–Cas9', detail: 'Programmable RNA-guided genome editor adapted from prokaryotic adaptive immunity.' },
        { term: 'Operon', detail: 'Cluster of co-regulated prokaryotic genes transcribed together from one shared promoter (e.g., *lac* operon).' },
      ] },
      { id: 'multi-omics', title: 'From Single Genes to Whole Systems', paragraphs: [
        'Single-cell RNA-seq profiles expression inside thousands of individual cells simultaneously, revealing rare developmental states and tumor heterogeneity.'
      ], comparison: { heading: 'Regulation Layers', columns: ['Layer', 'Mechanism', 'Timescale'], rows: [['Chromatin / Epigenetic', 'Histone wrapping & methylation', 'Cell division / lifetime'], ['Transcriptional', 'Enhancers & transcription factors', 'Minutes–hours'], ['Post-transcriptional', 'miRNA, splicing, degradation', 'Seconds–minutes']] } },
    ],
    thinkers: [
      { name: 'Barbara McClintock', years: '1902–1992', contribution: 'Discovered movable genetic elements (transposons) reshaping gene regulation.' },
      { name: 'Jennifer Doudna & Emmanuelle Charpentier', years: '1964– / 1968–', contribution: 'Engineered programmable CRISPR–Cas9 genome editing (2012).' },
    ],
    coreTerms: ['Epigenetics', 'Transcription Factor', 'CRISPR–Cas9', 'Operon', 'Enhancer', 'Whole-Genome Sequencing'],
    takeaways: ['Cell identity arises from differential gene regulation, not different DNA sequences.', 'Epigenetic marks act as reversible volume knobs across wrapped chromatin.', 'Programmable CRISPR turns reading genomes directly into precision writing.'],
  },
  {
    id: 'bio-06', number: '06', slug: 'cell-division-inheritance-genetics', part: 'Genetics & Evolution', domain: 'Genetics',
    title: 'Cell Division, Inheritance & Quantitative Genetics',
    subtitle: 'Mitosis, meiosis, crossing-over, Mendelian segregation, Hardy–Weinberg equilibrium, and polygenic traits.',
    summary: 'How chromosomes segregate, recombine, and shape both discrete and continuous traits.',
    readTime: '7 min read', relatedModel: 'hardy-weinberg',
    sections: [
      { id: 'mitosis-meiosis', title: 'Mitosis, Meiosis, and Genetic Recombination', paragraphs: [
        '*Mitosis* divides somatic cells identically into diploid clones ($2n \\to 2n$). *Meiosis* halves chromosome count to haploid gametes ($2n \\to n$), shuffling maternal and paternal homologs via independent assortment and *crossing-over* recombination—injecting fresh variation into every generation.'
      ], keyPoints: [
        { term: 'Meiosis', detail: 'Two-step reductive division producing genetically unique haploid gametes for sexual reproduction.' },
        { term: 'Crossing-Over', detail: 'Reciprocal DNA exchange between homologous chromosomes during meiosis I prophase.' },
      ] },
      { id: 'mendel-hw', title: 'Mendelian Ratios and Hardy–Weinberg Equilibrium', paragraphs: [
        'Discrete single-gene traits follow Mendel’s segregation and dominance ratios. At population level, absent selection, mutation, drift, migration, or non-random mating, allele frequencies $(p, q)$ hold genotypes strictly fixed at $p^2 + 2pq + q^2 = 1$ (*Hardy–Weinberg equilibrium*)—providing the null baseline detecting evolutionary forces.'
      ], principle: { label: 'Hardy–Weinberg Equilibrium', statement: '$$p + q = 1, \\qquad p^2 + 2pq + q^2 = 1$$' }, keyPoints: [
        { term: 'Hardy–Weinberg Equilibrium', detail: 'Null population-genetics state where allele and genotype frequencies stay constant across generations.' },
        { term: 'Heritability', detail: 'Fraction of *population phenotypic variance* attributable to genetic variance in a given environment.' },
      ] },
      { id: 'polygenic', title: 'Complex Polygenic Traits', paragraphs: [
        'Height, blood pressure, and disease liability reflect thousands of small-effect loci (*polygenic*) interacting continuously with nutrition and environment—not single Mendelian switches.'
      ], comparison: { heading: 'Mitosis vs. Meiosis', columns: ['Feature', 'Mitosis', 'Meiosis'], rows: [['Daughter cells', '2 identical ($2n$)', '4 unique ($n$)'], ['Crossing-over', 'No', 'Yes (prophase I)'], ['Purpose', 'Growth & tissue repair', 'Gamete formation']] } },
    ],
    thinkers: [
      { name: 'Gregor Mendel', years: '1822–1884', contribution: 'Discovered particulate inheritance laws via quantitative pea breeding experiments.' },
      { name: 'Nettie Stevens', years: '1861–1912', contribution: 'Demonstrated chromosomal sex determination (XX/XY).' },
    ],
    coreTerms: ['Meiosis', 'Crossing-Over', 'Hardy–Weinberg Equilibrium', 'Heritability', 'Allele', 'Polygenic Trait'],
    takeaways: ['Meiosis prevents chromosome doubling while shuffling gene combinations continuously.', 'Hardy–Weinberg acts as a diagnostic baseline: departures signal active evolution.', 'Heritability describes variance inside a population, never an individual’s genetic percentage.'],
  },
];
