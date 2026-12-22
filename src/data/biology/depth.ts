import type { ChapterDepthMap } from '../depthHelper';

export const BIOLOGY_DEPTH: ChapterDepthMap = {
  'bio-01': {
    0: [
      'Eukaryotic compartmentalization solves chemical interference: acidic lysosomes isolate destructive hydrolases from cytosolic proteins, mitochondria preserve steep proton gradients across folded cristae, and the endomembrane system routes folded glycoproteins from the endoplasmic reticulum through the Golgi toward exact destinations.',
    ],
    1: [
      'Membrane transport exploits both thermal gradients and metabolic currency. Channel and carrier proteins move polar solutes down electrochemical gradients without spending ATP, while primary active pumps (such as the $\\text{Na}^+/\\text{K}^+$-ATPase) hydrolyze ATP to establish ion gradients that secondary cotransporters then harvest to import glucose and amino acids.',
    ],
  },
  'bio-02': {
    0: [
      'Enzymes accelerate biochemical reactions by factors of $10^6$ to $10^{17}$ primarily by binding the unstable transition state more tightly than ground-state substrates, orienting reactive groups inside a desolvated active site and supplying acid–base or covalent catalysis without altering equilibrium thermodynamics.',
    ],
    1: [
      'In the Michaelis–Menten model ($v = V_{\\max}[S]/(K_m + [S])$), $K_m$ approximates substrate affinity (concentration at half-maximal velocity). Competitive inhibitors mimic substrate to raise apparent $K_m$ while leaving $V_{\\max}$ intact, whereas noncompetitive inhibitors bind allosteric sites to reduce $V_{\\max}$ regardless of how much substrate is added.',
    ],
  },
  'bio-03': {
    0: [
      'Complete aerobic oxidation of glucose captures energy incrementally across glycolysis, the citric acid cycle, and oxidative phosphorylation—avoiding a single uncontrolled combustion burst. Electrons ferried by NADH and $\\text{FADH}_2$ power proton pumps along the inner mitochondrial membrane, creating a proton-motive force whose downhill flow through rotary ATP synthase generates roughly 30–32 ATP per glucose.',
    ],
    1: [
      'Oxygenic photosynthesis reverses that redox gradient using solar photons: photosystems II and I strip electrons from water (releasing $\\text{O}_2$), pump protons into the thylakoid lumen, and generate ATP plus NADPH to drive carbon fixation through RuBisCO in the Calvin cycle.',
    ],
  },
  'bio-04': {
    0: [
      'Because DNA polymerases synthesize strictly in the $5\' \\to 3\'$ direction and require an RNA primer, the leading strand elongates continuously while the lagging strand assembles discontinuously as short Okazaki fragments later stitched by DNA ligase. Proofreading exonuclease domains and mismatch-repair complexes cut replication error rates below roughly $10^{-9}$ per base pair.',
    ],
    1: [
      'In eukaryotes, nascent pre-mRNA receives a $5\'$ methylated cap, a $3\'$ poly-A tail, and spliceosomal removal of introns. Alternative splicing lets a single human gene generate diverse protein isoforms tailored to brain, muscle, or immune tissues, expanding proteomic complexity far beyond raw gene count.',
    ],
  },
  'bio-05': {
    0: [
      'Nearly every somatic cell in an organism shares an identical genome yet expresses dramatically distinct transcriptomes. Combinatorial transcription factors recruit chromatin remodelers to enhancers and promoters, while DNA cytosine methylation and histone acetylation tighten or loosen nucleosome packing—stabilizing lineage memory across mitotic divisions without changing the underlying nucleotide sequence.',
    ],
    1: [
      'High-throughput sequencing collapsed whole-genome costs by orders of magnitude, turning biology into a data-intensive science. Paired with programmable CRISPR–Cas9 nucleases—which direct precise double-strand breaks or base edits via 20-nucleotide guide RNAs—researchers can systematically perturb regulatory elements and correct monogenic mutations.',
    ],
  },
  'bio-06': {
    0: [
      'Meiosis halves chromosome number across two sequential divisions while generating immense genetic novelty through two independent engines: homologous crossing-over (swapping maternal and paternal segments during prophase I) and independent assortment of non-homologous pairs on the metaphase plate.',
    ],
    1: [
      'Hardy–Weinberg equilibrium ($p^2 + 2pq + q^2 = 1$) acts as the null model of population genetics: allele frequencies stay invariant only absent selection, drift, mutation, migration, and nonrandom mating. Deviations pinpoint exactly which evolutionary force is acting on a locus, while GWAS scans reveal most human complex traits as strongly polygenic across thousands of small-effect variants.',
    ],
  },
  'bio-07': {
    0: [
      'Evolution occurs whenever allele frequencies shift across generations. Natural selection acts consistently on heritable fitness differences to drive adaptation, whereas genetic drift fluctuates randomly—dominating small populations where chance fixation or loss can overpower weak selection. Mutation continuously supplies raw variation, while gene flow homogenizes diverging populations.',
    ],
    1: [
      'Speciation completes when reproductive isolation—either prezygotic (mating timing, songs, gametes) or postzygotic (hybrid sterility or inviability)—halts gene flow between lineages. Modern phylogenetics infers branching history from shared derived molecular characters (synapomorphies), replacing linear "ladder of progress" metaphors with nested evolutionary trees.',
    ],
  },
  'bio-08': {
    0: [
      'Prokaryotic evolution resists purely tree-like representation because bacteria and archaea swap plasmids, pathogenicity islands, and metabolic operons directly through horizontal gene transfer (transformation, transduction, conjugation). That lateral sharing accelerates antibiotic-resistance spread across distantly related species within clinical timescales.',
    ],
    1: [
      'Viruses sit outside cellular metabolism, carrying minimal DNA or RNA genomes inside protein capsids (sometimes wrapped in lipid envelopes) that hijack host ribosomes and polymerases to replicate. Meanwhile, resident host microbiomes educate immune tolerance, synthesize essential vitamins, and resist invading pathogens through competitive exclusion.',
    ],
  },
  'bio-09': {
    0: [
      'Tall trees lift water over 100 meters silently without mechanical pumps via the cohesion–tension mechanism: solar evaporation through leaf stomata creates negative hydrostatic pressure pulling unbroken hydrogen-bonded water columns upward inside dead hollow xylem vessels. Conversely, living phloem sieve tubes load sugars osmotically to push sap bidirectionally from photosynthetic sources to growing sinks.',
    ],
    1: [
      'RuBisCO accidentally binds $\\text{O}_2$ in hot, dry air—triggering wasteful photorespiration. $\\text{C}_4$ grasses (maize, sugarcane) spatially separate initial carbon capture from the Calvin cycle, while desert CAM plants open stomata strictly at night, trading extra ATP cost for dramatic water-use efficiency.',
    ],
  },
  'bio-10': {
    0: [
      'Homeostasis maintains narrow physiological variables (temperature, pH, osmolarity, glucose) primarily through negative feedback loops linking sensors, central integrators, and effectors. Because biological set points adjust dynamically with circadian rhythm, stress, or fever, modern physiology emphasizes predictive allostasis alongside static equilibrium.',
    ],
    1: [
      'Vertebrate immunity layers rapid innate defenses (barriers, complement, neutrophils, macrophages recognizing conserved microbial patterns) with slower adaptive specificity (B-cell antibodies and T-cell receptors assembled via somatic gene rearrangement). Clonal selection expands antigen-specific memory lymphocytes, producing durable secondary immunity after infection or vaccination.',
    ],
  },
  'bio-11': {
    0: [
      'Neurons maintain roughly $-70\\,\\text{mV}$ resting potential via selective $\\text{K}^+$ leak channels and the $\\text{Na}^+/\\text{K}^+$ pump. Once synaptic input depolarizes the axon hillock past threshold, voltage-gated $\\text{Na}^+$ channels open explosively in an all-or-none spike before rapidly inactivating as delayed $\\text{K}^+$ efflux repolarizes the membrane—guaranteeing lossless long-distance signaling.',
    ],
    1: [
      'At chemical synapses, arriving spikes trigger $\\text{Ca}^{2+}$-dependent vesicle fusion releasing neurotransmitters across a 20 nm cleft to open ligand-gated receptors. Activity-dependent plasticity (LTP and LTD), mediated by NMDA receptors acting as molecular coincidence detectors, strengthens or weakens synaptic weights to encode learning across cortical circuits.',
    ],
  },
  'bio-12': {
    0: [
      'Logistic growth ($\\frac{dN}{dt} = rN(1 - N/K)$) captures density-dependent limits as rising competition, disease, or resource depletion drive per-capita growth to zero at carrying capacity $K$. Real populations frequently overshoot or oscillate when reproductive delays or predator–prey coupling prevent instantaneous adjustment.',
    ],
    1: [
      'Roughly 85–90% of assimilated energy dissipates as metabolic heat at each trophic transfer, explaining why apex predators remain rare and why food webs rarely exceed four or five levels. Keystone species exert disproportionate top-down control far exceeding their biomass; removing them triggers trophic cascades that restructure entire communities.',
    ],
  },
};
