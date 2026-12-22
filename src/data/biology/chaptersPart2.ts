import type { Chapter } from '../types';

export const BIOLOGY_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'bio-07', number: '07', slug: 'evolution-speciation-phylogenetics', part: 'Genetics & Evolution', domain: 'Evolution',
    title: 'Evolutionary Theory, Speciation & Phylogenetics',
    subtitle: 'Natural selection, genetic drift, gene flow, neutral theory, speciation, and phylogenetic trees.',
    summary: 'The unifying explanatory engine accounting for both adaptation and the entire tree of life.',
    readTime: '6 min read',
    sections: [
      { id: 'selection-drift', title: 'Four Forces Driving Evolution', paragraphs: [
        'Evolution is defined cleanly as change in population allele frequencies across generations. Four mechanisms shift those frequencies: random *mutation* (ultimate source of novelty), *natural selection* (consistent differential reproduction), *genetic drift* (random sampling noise strongest in small populations), and *gene flow* (migration mixing).'
      ], keyPoints: [
        { term: 'Natural Selection', detail: 'Non-random differential survival and reproduction of heritable trait variants enhancing fitness.' },
        { term: 'Genetic Drift', detail: 'Stochastic allele frequency fluctuations strongest in small or bottlenecked populations.' },
      ] },
      { id: 'speciation-trees', title: 'Speciation and Phylogenetic Trees', paragraphs: [
        'Reproductive isolation (geographic barriers in *allopatric speciation*, ecological divergence in *sympatric*) splits one gene pool into distinct species. Modern *phylogenetics* reconstructs nested clades directly from shared derived molecular mutations.'
      ], keyPoints: [
        { term: 'Allopatric Speciation', detail: 'Evolution of new species triggered by physical geographic isolation preventing gene flow.' },
        { term: 'Phylogenetics', detail: 'Reconstruction of evolutionary branching histories using shared derived traits and DNA.' },
      ] },
      { id: 'modern-synthesis', title: 'Common Descent and Homology', paragraphs: [
        'Universal genetic code, nested fossil order, embryonic conservation, and vertebrate limb *homology* converge independently onto shared common ancestry.'
      ], comparison: { heading: 'Selection vs. Genetic Drift', columns: ['Feature', 'Natural Selection', 'Genetic Drift'], rows: [['Direction', 'Adaptive (fitness-linked)', 'Random (directionless)'], ['Strongest in', 'Large populations', 'Small / bottlenecked populations'], ['Effect on variation', 'Prunes unfit variants', 'Randomly fixes or loses alleles']] } },
    ],
    thinkers: [
      { name: 'Charles Darwin', years: '1809–1882', contribution: 'Co-discovered natural selection and marshaled global biogeographic and fossil evidence.' },
      { name: 'Motoo Kimura', years: '1924–1994', contribution: 'Proposed neutral molecular evolution showing drift dominates silent DNA substitutions.' },
    ],
    coreTerms: ['Natural Selection', 'Genetic Drift', 'Allopatric Speciation', 'Phylogenetics', 'Homology', 'Fitness'],
    takeaways: ['Evolution is not purely selection: mutation supplies variation while drift shapes neutral DNA.', 'Small population bottlenecks accelerate random loss of genetic diversity.', 'Phylogenetic trees map branching ancestry, not linear ladders of progress.'],
  },
  {
    id: 'bio-08', number: '08', slug: 'microbiology-virology-tree-of-life', part: 'Organisms & Systems', domain: 'Microbiology',
    title: 'Microbiology, Virology & The Tree of Life',
    subtitle: 'Bacteria, archaea, horizontal gene transfer, microbiomes, viral replication, and antimicrobial resistance.',
    summary: 'Exploring the invisible microbial majority dominating global biomass and biogeochemistry.',
    readTime: '6 min read',
    sections: [
      { id: 'three-domains', title: 'Three Domains and Horizontal Gene Transfer', paragraphs: [
        'RNA sequencing split life into three deep domains: *Bacteria*, *Archaea* (extremophiles and closer relatives of eukaryotes), and *Eukarya*. Unlike animals passing genes strictly vertically, microbes swap antibiotic-resistance plasmids freely across unrelated species via *horizontal gene transfer*.'
      ], keyPoints: [
        { term: 'Horizontal Gene Transfer', detail: 'Non-vertical acquisition of DNA between unrelated microbes via conjugation, transformation, or viruses.' },
        { term: 'Archaea', detail: 'Prokaryotic domain distinct from bacteria in membrane lipids and transcription machinery.' },
      ] },
      { id: 'viruses-microbiome', title: 'Viruses and Host Microbiomes', paragraphs: [
        'Viruses lie at the edge of life: protein capsids carrying DNA or RNA that hijack host ribosomes to replicate. Meanwhile, trillions of symbiotic *microbiome* bacteria inside the human gut ferment fiber, synthesize vitamins, train immunity, and defend against pathogens.'
      ], keyPoints: [
        { term: 'Microbiome', detail: 'Ecological community of commensal and mutualistic microbes inhabiting a host or habitat.' },
        { term: 'Antimicrobial Resistance', detail: 'Rapid evolutionary selection of resistant bacterial strains under antibiotic exposure.' },
      ] },
      { id: 'bio-control', title: 'Phages and Extremophiles', paragraphs: [
        'Bacteriophages regulate ocean bacterial populations daily, killing roughly 20–40% of marine bacteria every 24 hours and recycling dissolved nutrients.'
      ], comparison: { heading: 'Microbial Agents', columns: ['Entity', 'Self-Replicating?', 'Typical Target of Therapy'], rows: [['Bacteria', 'Yes (free-living)', 'Antibiotics (cell wall/ribosome)'], ['Viruses', 'No (obligate host)', 'Vaccines & targeted antivirals'], ['Fungi', 'Yes (eukaryotic)', 'Antifungals (ergosterol membrane)']] } },
    ],
    thinkers: [
      { name: 'Carl Woese', years: '1928–2012', contribution: 'Used ribosomal RNA to uncover Archaea as life’s third distinct domain (1977).' },
      { name: 'Alexander Fleming', years: '1881–1955', contribution: 'Discovered penicillin, inaugurating the antibiotic era.' },
    ],
    coreTerms: ['Horizontal Gene Transfer', 'Archaea', 'Microbiome', 'Antimicrobial Resistance', 'Bacteriophage', 'Capsid'],
    takeaways: ['Bacteria and archaea represent the overwhelming majority of Earth’s evolutionary diversity.', 'Antibiotics target bacterial machinery and have zero direct effect on viruses.', 'Horizontal gene transfer spreads drug resistance rapidly across microbial species.'],
  },
  {
    id: 'bio-09', number: '09', slug: 'plant-biology-form-physiology', part: 'Organisms & Systems', domain: 'Botany',
    title: 'Plant Biology, Form & Physiology',
    subtitle: 'Xylem/phloem transport, stomata, C3/C4/CAM photosynthesis, plant hormones, and floral coevolution.',
    summary: 'How sessile photosynthetic organisms pull water 100 meters skyward without a heart.',
    readTime: '6 min read',
    sections: [
      { id: 'vascular-transport', title: 'Xylem, Phloem, and Transpiration Pull', paragraphs: [
        'Plants move water upward through dead lignified *xylem* tubes purely passively via evaporation from leaf *stomata* pulling cohesive hydrogen-bonded water columns under negative tension. Living *phloem* pushes sugars from source leaves to sink roots and fruits under positive osmotic pressure.'
      ], keyPoints: [
        { term: 'Xylem', detail: 'Vascular tissue pulling water and dissolved minerals upward driven by leaf transpiration tension.' },
        { term: 'Stomata', detail: 'Adjustable epidermal pores balancing $\\text{CO}_2$ uptake against evaporative water loss.' },
      ] },
      { id: 'c3-c4-cam', title: 'Adapting Photosynthesis to Heat and Drought', paragraphs: [
        'Classic C3 plants suffer wasteful photorespiration under hot dry air. C4 crops (corn, sugarcane) spatially separate carbon capture; desert CAM plants (cacti) open stomata only at cool night, trading peak speed for extreme water conservation.'
      ], keyPoints: [
        { term: 'Phloem', detail: 'Living vascular conduits distributing photosynthesized sucrose bidirectionally via pressure flow.' },
        { term: 'Alternation of Generations', detail: 'Plant life cycle alternating multicellular haploid gametophytes and diploid sporophytes.' },
      ] },
      { id: 'hormones', title: 'Plant Hormones and Tropisms', paragraphs: [
        'Auxin steers stems toward sunlight (*phototropism*), gibberellins break seed dormancy, and ethylene ripens fruit synchronously.'
      ], comparison: { heading: 'Photosynthetic Pathways', columns: ['Pathway', 'Key Adaptation', 'Examples'], rows: [['C3', 'Standard Calvin cycle', 'Wheat, rice, trees'], ['C4', 'Spatial $\\text{CO}_2$ concentration', 'Maize, sugarcane'], ['CAM', 'Nighttime stomatal opening', 'Cacti, agave, pineapple']] } },
    ],
    thinkers: [
      { name: 'Katherine Esau', years: '1898–1997', contribution: 'Defined modern plant anatomy, phloem structure, and vascular development.' },
      { name: 'Barbara McClintock', years: '1902–1992', contribution: 'Used maize genetics to uncover transposable regulatory elements.' },
    ],
    coreTerms: ['Xylem', 'Stomata', 'Phloem', 'Alternation of Generations', 'Auxin', 'Transpiration'],
    takeaways: ['Evaporation plus water cohesion lifts sap up giant redwoods with zero mechanical pump.', 'Stomata manage the central plant dilemma: admitting $\\text{CO}_2$ while rationing water.', 'C4 and CAM pathways evolved independently dozens of times to beat heat and aridity.'],
  },
  {
    id: 'bio-10', number: '10', slug: 'animal-anatomy-physiology-homeostasis', part: 'Organisms & Systems', domain: 'Physiology',
    title: 'Animal Physiology, Homeostasis & Immunity',
    subtitle: 'Organ systems, negative feedback, gas exchange, circulation, renal filtration, and immunity.',
    summary: 'How multicellular animals maintain narrow internal stability across fluctuating environments.',
    readTime: '6 min read',
    sections: [
      { id: 'homeostasis-systems', title: 'Homeostasis and Internal Regulation', paragraphs: [
        'Complex animals sustain internal temperature, pH, osmolarity, and glucose near narrow setpoints via *negative feedback loops* integrating sensors, control centers, and effectors. Blood loops continuously through closed double-circulation hearts and thin capillary beds obeying Fick’s diffusion law ($J = -D A\\,dC/dx$).'
      ], keyPoints: [
        { term: 'Homeostasis', detail: 'Active physiological regulation preserving stable internal parameters despite external shifts.' },
        { term: 'Nephron', detail: 'Microscopic kidney filtration unit reclaiming water and ions while excreting nitrogenous waste.' },
      ] },
      { id: 'immune-defense', title: 'Innate and Adaptive Immunity', paragraphs: [
        '*Innate immunity* deploys instant barriers, macrophages, and inflammation within minutes. *Adaptive immunity* generates billions of randomly recombined B-cell antibodies and T-cell receptors—retaining durable *immunological memory* that makes vaccination possible.'
      ], keyPoints: [
        { term: 'Adaptive Immunity', detail: 'Pathogen-specific defense driven by clonal B and T lymphocytes with long-term memory.' },
        { term: 'Negative Feedback', detail: 'Stabilizing loop reversing deviations away from a physiological setpoint (e.g., insulin/glucagon).' },
      ] },
      { id: 'energy-scaling', title: 'Metabolic Scaling', paragraphs: [
        'Basal metabolic rate scales across mammals roughly as $B \\propto M^{3/4}$ (Kleiber’s law), reflecting fractal branching limits in vascular supply networks.'
      ], comparison: { heading: 'Innate vs. Adaptive Immunity', columns: ['Feature', 'Innate', 'Adaptive'], rows: [['Speed', 'Immediate (minutes–hours)', 'Days on first exposure'], ['Specificity', 'Broad pathogen patterns', 'Precision antigen clones'], ['Memory', 'Minimal', 'Years to lifelong']] } },
    ],
    thinkers: [
      { name: 'William Harvey', years: '1578–1657', contribution: 'Demonstrated closed continuous blood circulation pumped by the heart (1628).' },
      { name: 'Walter Cannon', years: '1871–1945', contribution: 'Coined *homeostasis* and characterized autonomic fight-or-flight responses.' },
    ],
    coreTerms: ['Homeostasis', 'Nephron', 'Adaptive Immunity', 'Negative Feedback', 'Kleiber’s Law', 'Alveoli'],
    takeaways: ['Negative feedback loops hold temperature, blood glucose, and pH inside lifesaving bounds.', 'Thin folded lungs, guts, and capillaries maximize diffusive surface area.', 'Clonal selection plus memory cells explain why a second pathogen encounter resolves swiftly.'],
  },
  {
    id: 'bio-11', number: '11', slug: 'neuroscience-action-potentials', part: 'Organisms & Systems', domain: 'Neuroscience',
    title: 'Neuroscience, Action Potentials & Neural Systems',
    subtitle: 'Resting potential, voltage-gated channels, all-or-none spikes, synapses, plasticity, and circuits.',
    summary: 'How excitable lipid membranes compute and transmit rapid electrical signals across brains.',
    readTime: '7 min read', relatedModel: 'action-potential',
    sections: [
      { id: 'resting-spike', title: 'Membrane Potentials and The Action Potential', paragraphs: [
        'Pumps and leak channels hold resting neurons around $-70\\,\\text{mV}$ inside. When incoming input crosses threshold (~$-55\\,\\text{mV}$), voltage-gated $\\text{Na}^+$ channels snap open, driving rapid depolarization to $+35\\,\\text{mV}$ before $\\text{K}^+$ efflux repolarizes the axon. Spikes are *all-or-none*: signal strength is encoded by firing *rate* and timing, never spike height.'
      ], keyPoints: [
        { term: 'Action Potential', detail: 'Rapid self-propagating all-or-none membrane voltage spike traveling down axons.' },
        { term: 'Myelin Sheath', detail: 'Insulating glial wrapping enabling fast saltatory conduction jumping between Nodes of Ranvier.' },
      ] },
      { id: 'synapses-plasticity', title: 'Synaptic Transmission and Hebbian Plasticity', paragraphs: [
        'At chemical synapses, spike-triggered $\\text{Ca}^{2+}$ influx fuses vesicles releasing neurotransmitters (glutamate excites, GABA inhibits). Repeated correlated firing strengthens connections via *long-term potentiation* (LTP)—the cellular substrate of learning and memory.'
      ], keyPoints: [
        { term: 'Synapse', detail: 'Specialized junction converting electrical spikes into chemical signals between neurons.' },
        { term: 'Long-Term Potentiation', detail: 'Persistent strengthening of synaptic efficacy following high-frequency correlated activity.' },
      ] },
      { id: 'circuit-hierarchy', title: 'From Spikes to Perception and Action', paragraphs: [
        'Hierarchical cortical, thalamic, basal ganglia, and cerebellar loops combine sensory prediction, value evaluation, and smooth motor execution.'
      ], comparison: { heading: 'Action Potential Phases', columns: ['Phase', 'Dominant Ion Flow', 'Membrane Potential'], rows: [['Resting', '$\\text{Na}^+/\\text{K}^+$ pump + K leak', '$-70\\,\\text{mV}$'], ['Depolarization', 'Voltage-gated $\\text{Na}^+$ influx', '$-55 \\to +35\\,\\text{mV}$'], ['Repolarization', 'Delayed $\\text{K}^+$ efflux', '$+35 \\to -80\\,\\text{mV}$']] } },
    ],
    thinkers: [
      { name: 'Santiago Ramón y Cajal', years: '1852–1934', contribution: 'Proved the nervous system consists of discrete individual neurons (neuron doctrine).' },
      { name: 'Alan Hodgkin & Andrew Huxley', years: '1914–1998 / 1917–2012', contribution: 'Modeled exact voltage-gated ion equations generating neural action potentials.' },
    ],
    coreTerms: ['Action Potential', 'Myelin Sheath', 'Synapse', 'Long-Term Potentiation', 'Neurotransmitter', 'Refractory Period'],
    takeaways: ['Neurons encode intensity through firing frequency rather than varying spike amplitude.', 'Myelin boosts axonal signal speed dramatically via saltatory jumping.', 'Synaptic plasticity (LTP/LTD) physically rewrites circuits during learning.'],
  },
  {
    id: 'bio-12', number: '12', slug: 'ecology-populations-ecosystems', part: 'Organisms & Systems', domain: 'Ecology',
    title: 'Ecology, Populations, Ecosystems & Biogeography',
    subtitle: 'Logistic growth, niches, competition, trophic cascades, biodiversity, and island biogeography.',
    summary: 'How organisms interact with each other and physical environments from local niches to global biomes.',
    readTime: '7 min read', relatedModel: 'logistic-growth',
    sections: [
      { id: 'population-growth', title: 'Exponential vs. Logistic Population Dynamics', paragraphs: [
        'Unchecked populations compound exponentially ($dN/dt = rN$). Resource limits cap growth at *carrying capacity* $K$ via the logistic curve $dN/dt = rN(1 - N/K)$, peaking in harvestable growth speed exactly at $N = K/2$.'
      ], principle: { label: 'Logistic Growth Equation', statement: '$$\\frac{dN}{dt} = rN\\left(1 - \\frac{N}{K}\\right)$$' }, keyPoints: [
        { term: 'Carrying Capacity', detail: 'Maximum sustainable population size $K$ supported indefinitely by local resources.' },
        { term: 'Ecological Niche', detail: 'Full multidimensional set of resources and environmental conditions permitting a species to persist.' },
      ] },
      { id: 'communities-foodwebs', title: 'Trophic Energy Loss and Keystone Species', paragraphs: [
        'Only roughly **10%** of energy passes upward from one trophic level to the next—limiting apex predators to tiny biomass. Removing a single *keystone species* (like sea otters or wolves) triggers cascading restructuring far out of proportion to its abundance.'
      ], keyPoints: [
        { term: 'Keystone Species', detail: 'Organism whose ecological impact dwarfs its biomass, stabilizing community diversity.' },
        { term: 'Trophic Cascade', detail: 'Top-down chain reaction rippling across food-web tiers after altering predator abundance.' },
      ] },
      { id: 'biogeography', title: 'Island Biogeography and Biodiversity', paragraphs: [
        'Species richness equilibrates where immigration rate (driven by mainland proximity) balances local extinction rate (driven by habitat area)—guiding modern wildlife reserve design.'
      ], comparison: { heading: 'Species Interaction Signs', columns: ['Interaction', 'Effect on A', 'Effect on B'], rows: [['Mutualism', '$+$', '$+$'], ['Predation / Parasitism', '$+$', '$-$'], ['Competition', '$-$', '$-$']] } },
    ],
    thinkers: [
      { name: 'Rachel Carson', years: '1907–1964', contribution: 'Exposed food-web biomagnification of synthetic pesticides, catalyzing modern ecology policy.' },
      { name: 'E. O. Wilson & Robert MacArthur', years: '1929–2021 / 1930–1972', contribution: 'Co-developed equilibrium theory of island biogeography.' },
    ],
    coreTerms: ['Carrying Capacity', 'Ecological Niche', 'Keystone Species', 'Trophic Cascade', 'Biomagnification', 'Competitive Exclusion'],
    takeaways: ['Logistic growth slows smoothly as density approaches carrying capacity $K$.', 'The ~10% trophic transfer rule explains why predators are far rarer than plants.', 'Protecting large connected habitats directly reduces extinction rates.'],
  },
];
