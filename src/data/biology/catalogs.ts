import type { ReferenceCatalog } from '../types';

export const BIOLOGY_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'organelles',
    label: 'Cell Structures',
    layout: 'accordion',
    groups: ['Eukaryotic', 'Universal'],
    entries: [
      { id: 'bo-membrane', name: 'Plasma Membrane', group: 'Universal', summary: 'Fluid phospholipid bilayer controlling molecular traffic and signaling.', fields: [{ label: 'Components', value: 'Phospholipids, cholesterol, embedded proteins.' }, { label: 'Role', value: 'Maintains electrochemical gradients.' }, { label: 'Ch.', value: 'Core boundary of all cells.' }], relatedChapter: '01' },
      { id: 'bo-ribosome', name: 'Ribosome', group: 'Universal', summary: 'RNA–protein machine translating mRNA codons into polypeptide chains.', fields: [{ label: 'Composition', value: 'rRNA catalytic core + structural proteins.' }, { label: 'Significance', value: 'Shared universally across all three domains.' }, { label: 'Role', value: 'Executes genetic translation.' }], relatedChapter: '04' },
      { id: 'bo-nucleus', name: 'Nucleus', group: 'Eukaryotic', summary: 'Double-membrane organelle protecting chromatin and coordinating transcription.', fields: [{ label: 'Traffic', value: 'Regulated nuclear pore complexes.' }, { label: 'Role', value: 'Separates splicing from translation.' }, { label: 'Origin', value: 'Signature hallmark of eukaryotes.' }], relatedChapter: '04' },
      { id: 'bo-mito', name: 'Mitochondrion', group: 'Eukaryotic', summary: 'Semi-autonomous powerhouse running oxidative phosphorylation.', fields: [{ label: 'Genome', value: 'Retains own small circular DNA.' }, { label: 'Role', value: 'Generates ~90% of cellular ATP.' }, { label: 'Origin', value: 'Engulfed $\\alpha$-proteobacterium.' }], relatedChapter: '03' },
      { id: 'bo-chloro', name: 'Chloroplast', group: 'Eukaryotic', summary: 'Photosynthetic plastid converting sunlight and $\\text{CO}_2$ into sugars.', fields: [{ label: 'Key Enzyme', value: 'RuBisCO inside stroma.' }, { label: 'Role', value: 'Primary oxygen and biomass engine.' }, { label: 'Origin', value: 'Engulfed cyanobacterium.' }], relatedChapter: '03' },
      { id: 'bo-golgi', name: 'ER & Golgi Apparatus', group: 'Eukaryotic', summary: 'Membrane assembly line folding, modifying, and sorting secreted proteins.', fields: [{ label: 'Rough ER', value: 'Ribosome-studded protein synthesis.' }, { label: 'Golgi', value: 'Glycosylation and vesicle dispatch.' }, { label: 'Role', value: 'Extracellular and membrane trafficking.' }], relatedChapter: '01' },
    ],
  },
  {
    id: 'biomolecules',
    label: 'Macromolecules',
    layout: 'grid',
    groups: ['Information', 'Energy & Structure'],
    entries: [
      { id: 'bb-dna', name: 'DNA', group: 'Information', summary: 'Double-stranded hereditary archive using A, T, G, C nucleotides.', fields: [{ label: 'Bond', value: 'Phosphodiester backbone + H-bond base pairs.' }, { label: 'Stability', value: 'Deoxyribose resists spontaneous cleavage.' }], relatedChapter: '04' },
      { id: 'bb-rna', name: 'RNA', group: 'Information', summary: 'Versatile single-stranded carrier, regulator, and catalytic ribozyme.', fields: [{ label: 'Roles', value: 'mRNA, tRNA, rRNA, miRNA, CRISPR guides.' }, { label: 'Hypothesis', value: 'Likely preceded DNA in early life.' }], relatedChapter: '04' },
      { id: 'bb-protein', name: 'Proteins', group: 'Energy & Structure', summary: 'Folded chains of 20 amino acids performing catalysis, structure, and signaling.', fields: [{ label: 'Link', value: 'Peptide (amide) covalent bonds.' }, { label: 'Span', value: 'Enzymes, antibodies, collagen, channels.' }], relatedChapter: '02' },
      { id: 'bb-lipid', name: 'Lipids', group: 'Energy & Structure', summary: 'Hydrophobic molecules storing dense energy and building cell membranes.', fields: [{ label: 'Examples', value: 'Phospholipids, triglycerides, steroids.' }, { label: 'Energy', value: '~9 kcal/g (more than twice carbs).' }], relatedChapter: '01' },
      { id: 'bb-carb', name: 'Carbohydrates', group: 'Energy & Structure', summary: 'Sugar polymers serving immediate fuel (starch) and structure (cellulose).', fields: [{ label: 'Ratio', value: 'Roughly $(\\text{CH}_2\\text{O})_n$.' }, { label: 'Examples', value: 'Glucose, glycogen, chitin.' }], relatedChapter: '03' },
      { id: 'bb-atp', name: 'ATP', group: 'Energy & Structure', summary: 'High-energy nucleotide triphosphate powering mechanical and chemical work.', fields: [{ label: 'Hydrolysis', value: '$\\Delta G \\approx -30.5\\,\\text{kJ/mol}$ standard.' }, { label: 'Turnover', value: 'Recycled roughly your body weight daily.' }], relatedChapter: '02' },
    ],
  },
  {
    id: 'principles',
    label: 'Core Laws',
    layout: 'grid',
    groups: ['Molecular', 'Population'],
    entries: [
      { id: 'bp-dogma', name: 'Central Dogma', group: 'Molecular', summary: 'DNA → RNA → Protein directional information encoding.', fields: [{ label: 'Addendum', value: 'Reverse transcription exists in retroviruses.' }, { label: 'Scope', value: 'Universal across cellular organisms.' }], relatedChapter: '04' },
      { id: 'bp-mm', name: 'Michaelis–Menten Law', group: 'Molecular', summary: 'Hyperbolic saturation curve for single-substrate enzyme kinetics.', fields: [{ label: 'Formula', value: '$v = V_{\\max}[S]/(K_m + [S])$' }, { label: 'Use', value: 'Drug inhibitor classification.' }], relatedChapter: '02' },
      { id: 'bp-hw', name: 'Hardy–Weinberg Principle', group: 'Population', summary: 'Equilibrium baseline predicting genotype frequencies $p^2, 2pq, q^2$.', fields: [{ label: 'Condition', value: 'No selection, drift, mutation, or migration.' }, { label: 'Use', value: 'Detects active evolutionary forces.' }], relatedChapter: '06' },
      { id: 'bp-logistic', name: 'Logistic Population Law', group: 'Population', summary: 'Self-limiting S-curve growth converging to carrying capacity $K$.', fields: [{ label: 'Formula', value: '$dN/dt = rN(1 - N/K)$' }, { label: 'Peak Rate', value: 'Occurs at $N = K/2$.' }], relatedChapter: '12' },
      { id: 'bp-kleiber', name: 'Kleiber’s Scaling Law', group: 'Population', summary: 'Basal metabolic rate grows as body mass to the 3/4 power.', fields: [{ label: 'Formula', value: '$B \\propto M^{0.75}$' }, { label: 'Origin', value: 'Fractal branching supply limits.' }], relatedChapter: '10' },
      { id: 'bp-10pct', name: 'Trophic 10% Rule', group: 'Population', summary: 'Only ~10% of biomass energy transfers upward per food-web tier.', fields: [{ label: 'Consequence', value: 'Limits food-chain height.' }, { label: 'Loss', value: 'Heat, respiration, indigestible matter.' }], relatedChapter: '12' },
    ],
  },
];
