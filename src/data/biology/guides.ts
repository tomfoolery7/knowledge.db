import type { ChapterGuideMap } from '../depthHelper';

export const BIOLOGY_GUIDES: ChapterGuideMap = {
  'bio-01': {
    fromScratch: [
      'Every living organism—from pond bacteria to blue whales—is built from the exact same fundamental unit: the **cell**. Wrap a salty bag of water and chemical machines inside a flexible oily skin (the **phospholipid bilayer membrane**) so you can keep useful ingredients inside and push waste out.',
      'Cells split into two grand designs: simple, tiny **prokaryotes** (bacteria/archaea—open room with no nucleus) and bigger **eukaryotes** (animals, plants, fungi—specialized rooms called *organelles*: nucleus vault for DNA, mitochondria power plants, protein factories, recycling lysosomes).'
    ],
    analogy: 'Think of a eukaryotic cell as a walled medieval city: the membrane is the guarded gatehouse (letting VIPs in via protein channels), the nucleus is the royal library, mitochondria are coal/solar generators, and the Golgi apparatus is the post office packaging shipments.',
    workedExample: {
      title: 'Why Cells Stay Microscopic (Surface-Area-to-Volume Limit)',
      setup: 'Compare a tiny cube cell ($1\\text{ }\\mu\\text{m}$ side) vs. a giant cube cell ($100\\text{ }\\mu\\text{m}$ side).',
      steps: [
        'Nutrient import depends on membrane **surface area** ($6L^2$); metabolic hunger depends on **volume** ($L^3$).',
        'Compute ratio $\\mathrm{SA}/V = 6/L$.',
        'At **$L = 1\\text{ }\\mu\\text{m}$**: $\\mathrm{SA}/V = \\mathbf{6\\text{ }\\mu\\text{m}^{-1}}$ (fast effortless feeding by diffusion).',
        'At **$L = 100\\text{ }\\mu\\text{m}$**: $\\mathrm{SA}/V = \\mathbf{0.06\\text{ }\\mu\\text{m}^{-1}}$—**$100\\times$ worse supply per unit volume.**'
      ],
      result: 'Physics forces big bodies to be built from trillions of tiny cells (or folded membranes like gut microvilli and mitochondria cristae) rather than one giant cell.'
    },
    deepDive: [
      'The *fluid mosaic* membrane relies on amphipathic phospholipids self-assembling spontaneously via the hydrophobic effect, stabilized by cholesterol buffering fluidity across temperatures. Small nonpolar gases ($\\mathrm{O_2, CO_2}$) diffuse freely; ions and polar sugars require selective transporters—either passive (*facilitated diffusion*) or **active transport** burning ATP (like the $\\mathrm{Na^+/K^+}$ ATPase maintaining resting membrane voltage across animal cells).',
      'Endosymbiotic theory (Lynn Margulis) explains why mitochondria and chloroplasts carry their own circular DNA, double membranes, and 70S bacterial ribosomes—descendants of ancient engulfed prokaryotes.'
    ],
    commonPitfall: 'Thinking osmosis pushes *solutes* across a membrane. In **osmosis**, *water* moves across a semipermeable membrane toward the higher solute concentration (lower free-water potential) until pressure balances.',
    frontier: 'Synthetic minimal cells built from scratch in liposomes probe the minimum gene set (~500 genes) needed to maintain metabolism, growth, and division.'
  },
  'bio-02': {
    fromScratch: [
      'Living chemistry runs on just **four families of giant molecules**: **proteins** (doers/machines), **carbohydrates** (fuel + structure), **lipids** (membranes + dense storage), and **nucleic acids** (DNA/RNA blueprints).',
      'Almost nothing inside a cell reacts fast enough on its own at $37^\\circ\\text{C}$. **Enzymes** (specialized protein tools) grab target molecules (*substrates*) inside sculpted pockets (*active sites*) and speed vital reactions up by millions to trillions of times.'
    ],
    analogy: 'An enzyme is like a custom mechanical jig in a carpentry shop: it holds two wooden pieces in the *exact* angle needed so gluing snaps shut instantaneously—then lets go completely unchanged to repeat thousands of times per second.',
    workedExample: {
      title: 'Reading Enzyme Speed Limits (Michaelis–Menten Kinetics)',
      setup: 'An enzyme has max speed $V_{\\max} = 100\\text{ }\\mu\\text{M/s}$ and half-saturation constant $K_m = 5\\text{ }\\mu\\text{M}$. Compare reaction speed at $[S] = 1\\text{ }\\mu\\text{M}$ vs. $[S] = 500\\text{ }\\mu\\text{M}$.',
      steps: [
        'Use $v = \\frac{V_{\\max}[S]}{K_m + [S]}$.',
        'At low fuel **$[S] = 1\\text{ }\\mu\\text{M}$**: $v = \\frac{100(1)}{5+1} \\approx \\mathbf{16.7\\text{ }\\mu\\text{M/s}}$ (speed scales roughly linearly with fuel).',
        'At **$[S] = K_m = 5\\text{ }\\mu\\text{M}$**: $v = \\frac{100(5)}{10} = \\mathbf{50\\text{ }\\mu\\text{M/s}}$ (literally half-max speed—definition of $K_m$).',
        'At flooded fuel **$[S] = 500\\text{ }\\mu\\text{M}$**: $v = \\frac{100(500)}{505} \\approx \\mathbf{99.0\\text{ }\\mu\\text{M/s}}$ (all enzyme pockets jammed busy—saturated ceiling).'
      ],
      result: 'Cells regulate metabolic traffic smoothly via enzyme saturation and **allosteric** on/off switches—never waiting passively for raw diffusion.'
    },
    deepDive: [
      'Protein folding progresses through four structural tiers: primary sequence $\\to$ secondary ($\\alpha$-helices/$\\beta$-sheets via backbone H-bonds) $\\to$ tertiary 3D fold $\\to$ quaternary multi-subunit complexes. Inhibitors act distinctively: *competitive* blockers raise apparent $K_m$ (outcompeted at high $[S]$), whereas *noncompetitive* inhibitors lower $V_{\\max}$ regardless of substrate flooding.',
      'Allosteric *feedback inhibition* lets the final product of a biosynthetic pathway bind the *first* enzyme and shut off production automatically—preventing wasteful metabolite buildup.'
    ],
    commonPitfall: 'Saying extreme heat "kills" an enzyme. Enzymes are molecules, not living bugs—high heat or harsh pH **denatures** them, unfolding their delicate 3D active-site pocket so substrates can no longer dock.',
    frontier: 'Deep-learning structure predictors (AlphaFold 3) now model multi-protein, DNA, RNA, and small-molecule drug complexes directly from sequence—accelerating structural biology dramatically.'
  },
  'bio-03': {
    fromScratch: [
      'Virtually all energy keeping life alive on Earth rides one giant solar loop: **photosynthesis** uses sunlight to stitch $\\mathrm{CO_2} + \\mathrm{H_2O}$ into sugar ($\\mathrm{C_6H_{12}O_6}$) and oxygen; **cellular respiration** burns that sugar back into $\\mathrm{CO_2} + \\mathrm{H_2O}$ inside cells to charge rechargeable chemical batteries called **ATP**.',
      'Why doesn’t a cell burn sugar in one giant flame? Because a bonfire wastes energy as scorching heat—respiration walks electrons down a controlled staircase (**electron transport chain**) to pump protons behind a dam, spinning microscopic rotary turbines (**ATP synthase**) cleanly.'
    ],
    analogy: 'Photosynthesis charges up a hydroelectric reservoir with solar pumps; cellular respiration opens the floodgates carefully so every drop spins a tiny molecular turbine minting spendable ATP coins.',
    workedExample: {
      title: 'Why Breathing Oxygen Multiplies ATP Yield ~$15\\times$',
      setup: 'Compare breaking down 1 molecule of glucose **without oxygen** (fermentation) vs. **with oxygen** (aerobic respiration).',
      steps: [
        '**Glycolysis alone (no $\\mathrm{O_2}$):** splits glucose into two pyruvate molecules, netting just **2 ATP** per glucose (fast, keeps sprinters and yeast alive briefly).',
        'Without $\\mathrm{O_2}$, cells must dump electrons onto lactate/ethanol just to regenerate $\\mathrm{NAD^+}$ and keep glycolysis moving.',
        '**Add oxygen (Citric Acid Cycle + Electron Transport Chain):** $\\mathrm{O_2}$ acts as the ultra-hungry final electron sink, harvesting full energy from $\\mathrm{NADH}$ and $\\mathrm{FADH_2}$ proton gradients.',
        'Net aerobic yield: **~30–32 ATP** per glucose—over **$15\\times$ more usable energy** from the exact same sugar cube.'
      ],
      result: 'Earth’s Great Oxidation Event unlocked complex large multicellular animals precisely because oxygen respiration turbo-charged cellular power density.'
    },
    deepDive: [
      'Peter Mitchell’s Nobel-winning **chemiosmotic hypothesis** unified respiration and photosynthesis: both store free energy as an electrochemical *proton-motive force* ($\\Delta p = \\Delta\\psi - 2.3\\frac{RT}{F}\\Delta\\mathrm{pH}$) across impermeable inner membranes (mitochondrial inner membrane vs. chloroplast thylakoids).',
      'Plants run two coupled stages: *light reactions* (Photosystems II & I splitting water to make $\\mathrm{O_2}$, ATP, NADPH) and the *Calvin cycle* (RuBisCO fixing $\\mathrm{CO_2}$). Because RuBisCO accidentally grabs $\\mathrm{O_2}$ in hot dry air (photorespiration), C4 (corn, sugarcane) and CAM (cacti) plants evolved spatial/temporal carbon pumps.'
    ],
    commonPitfall: 'Thinking plants only do photosynthesis and *don’t* do cellular respiration. Plants photosynthesize in light AND run mitochondrial respiration 24/7 (even at night) to power roots, growth, and transport.',
    frontier: 'Synthetic biology aims to engineer C4 traits or improved RuBisCO into C3 staples like rice and wheat—potentially boosting global crop yields and drought efficiency meaningfully.'
  },
  'bio-04': {
    fromScratch: [
      'DNA is a remarkably simple 4-letter alphabet (`A, T, C, G`) wound into a twisted double ladder (**double helix**). Because `A` always snaps to `T` and `C` always snaps to `G`, pulling the ladder in half gives two exact templates—so a cell can copy its entire 3-billion-letter genome faithfully.',
      'The **Central Dogma** describes how blueprints build living machines: **DNA** (safe master archive in the nucleus) is copied into temporary work-orders (**mRNA**, *transcription*), which **ribosomes** read three letters at a time (**codons**) to snap amino acids into working **proteins** (*translation*).'
    ],
    analogy: 'DNA is a priceless locked cookbook in the library vault; mRNA is a quick photocopied recipe card carried to the kitchen; the ribosome is the chef reading 3-letter words to assemble the finished protein dish.',
    workedExample: {
      title: 'Reading a Short DNA Coding Stretch Into Protein',
      setup: 'Start with template DNA strand `3\'-TAC-GGA-CTT-ACT-5\'` and translate it step by step.',
      steps: [
        '**Transcribe** complementary mRNA (remember RNA uses `U` instead of `T`): `5\'-AUG-CCU-GAA-UGA-3\'`.',
        '**Read codons in triplets:** `AUG` = Start (**Methionine**), `CCU` = **Proline**, `GAA` = **Glutamic acid**, `UGA` = **STOP**.',
        'Watch a single-letter mutation. Change the 6th DNA base (`A -> T`) $\\implies$ `CCU` becomes `CCA` (still Proline—*silent mutation*).',
        'Now *delete* 1 single base instead: every triplet downstream shifts (**frameshift**), scrambling the entire protein into gibberish.'
      ],
      result: 'Triplet redundancy buffers single-letter typos, while single insertions/deletions scramble everything downstream.'
    },
    deepDive: [
      'DNA replication is **semiconservative** and strictly $5\' \\to 3\'$: because the two strands run antiparallel, the *leading strand* synthesizes smoothly while the *lagging strand* stitches short Okazaki fragments via DNA ligase. Proofreading exonucleases plus mismatch repair cut raw polymerase error rates from ~$10^{-5}$ down to **~$10^{-9}$ per base**.',
      'Modern biology refined Crick’s Central Dogma with crucial feedback twists: retroviruses (HIV) run **reverse transcription** (RNA $\\to$ DNA), and non-coding RNAs (microRNA, lncRNA, ribozymes) perform structural and catalytic roles directly without ever becoming proteins.'
    ],
    commonPitfall: 'Assuming "1 gene = 1 protein." In humans, **alternative splicing** rearranges exons from just ~20,000 protein-coding genes into well over 100,000 distinct protein isoforms.',
    frontier: 'Prime editing and base editing (CRISPR-Cas derivatives) rewrite single DNA letters directly inside living human cells without snapping both backbone strands—turning genetic disease repair from concept to clinical reality.'
  },
  'bio-05': {
    fromScratch: [
      'A cortical neuron and a liver hepatocyte carry virtually the **identical DNA genome**, letter for letter. Their radically different structures and functions arise because they *transcribe completely different subsets of genes* (**gene regulation**).',
      '**Epigenetics** describes chemical tags and chromatin-packaging changes layered *atop* the underlying DNA sequence: DNA methylation and condensed heterochromatin tend to silence genes, whereas histone acetylation loosens nucleosome packing so RNA polymerase and transcription factors can bind and initiate transcription.'
    ],
    analogy: 'Every musician in an orchestra holds the exact same printed score, yet the violin section plays only its stave while percussion waits through silent measures. Gene regulation acts as the conductor cuing which instruments play and at what volume.',
    workedExample: {
      title: 'Tracing All Four Boolean States of the Classic *lac* Operon in *E. coli*',
      setup: 'Bacteria prefer glucose over lactose, synthesizing lactose-digesting enzymes only when lactose is available *and* glucose is scarce.',
      steps: [
        '**No glucose, no lactose:** the `LacI` **repressor** sits tightly on the operator DNA site, blocking RNA polymerase physically despite active `cAMP–CAP` $\\implies$ **off**.',
        '**Glucose high, no lactose:** repressor blocks transcription *and* `cAMP` is low (no activator) $\\implies$ **completely off**.',
        '**Glucose high, lactose present:** allolactose removes the repressor, *yet* high glucose suppresses `cAMP–CAP`, keeping polymerase binding weak $\\implies$ **very low leaky trickle**.',
        '**Glucose absent, lactose present:** repressor detaches *and* rising `cAMP–CAP` recruits RNA polymerase efficiently $\\implies$ **full expression** of all three lactose-catabolism genes together. Together, `LacI` and `CAP` implement a molecular **`lactose AND (NOT glucose)`** logic gate.'
      ],
      result: 'Protein–DNA binding thermodynamics literally implement combinatorial logic circuits inside living cells.'
    },
    deepDive: [
      'Eukaryotic gene expression layers multiple sequential controls: ATP-dependent *chromatin remodeling* (histone tail modifications and CpG-island methylation), distant **enhancers** looping physically onto promoters via Mediator and cohesin inside **Topologically Associating Domains (TADs)**, combinatorial transcription-factor assembly, alternative pre-mRNA splicing, post-transcriptional silencing (miRNA/siRNA), and ubiquitin–proteasome protein turnover.',
      'High-throughput **genomics** pairs whole-genome sequencing and ATAC-seq (mapping open chromatin) with single-cell RNA-seq (scRNA-seq), resolving continuous cell-differentiation trajectories across millions of individual cells rather than blurred bulk averages.'
    ],
    commonPitfall: 'Assuming lifestyle-induced epigenetic marks routinely rewrite DNA or transmit stably across mammalian generations. During mammalian egg and sperm formation, two waves of **extensive epigenetic reprogramming** erase the vast majority of methylation marks—only select loci (*genomic imprinting* and some retrotransposons) systematically escape.',
    frontier: 'Spatial transcriptomics and CRISPR-based epigenome editing (dCas9 fused to methyltransferases or acetyltransferases) map and tune gene activity inside intact 3D tissue architecture without cutting the DNA backbone.'
  },
  'bio-06': {
    fromScratch: [
      'Cells multiply in two ways: **mitosis** makes two *exact clone* copies to heal a scraped knee or grow taller; **meiosis** halves the chromosome deck to build sperm or egg cells—shuffling parental cards wildly so no two siblings (except identical twins) are ever genetically identical.',
      'Gregor Mendel cracked discrete inheritance with pea plants (dominant vs. recessive alleles). Yet most real human traits—height, blood pressure, intelligence—aren’t single light switches; they are **polygenic**, summing tiny nudges from thousands of genes mixed with environment.'
    ],
    analogy: 'Think of Mendelian traits like picking one red or white card; polygenic traits like height are the sum of 10,000 tiny weighted coin flips—naturally forming a smooth bell curve.',
    workedExample: {
      title: 'Checking Hardy–Weinberg Carrier Frequency Without Guessing',
      setup: 'A rare recessive genetic condition ($aa$) affects $1$ in $10{,}000$ newborns ($q^2 = 0.0001$). What fraction of the *healthy* population silently carries one copy ($Aa$)?',
      steps: [
        'Under equilibrium ($p^2 + 2pq + q^2 = 1$): take square root to get recessive allele frequency $q = \\sqrt{0.0001} = \\mathbf{0.01}$ ($1\\%$).',
        'Dominant allele frequency: $p = 1 - q = \\mathbf{0.99}$.',
        'Carrier fraction ($2pq$): $2 \\times 0.99 \\times 0.01 \\approx \\mathbf{0.0198 \\approx 2\\%}$ (**1 in 50 people**).',
        'Notice carriers outnumber affected individuals by **$200\\times$**—explaining why recessive traits stay hidden in populations for generations.'
      ],
      result: 'Most copies of a rare recessive allele hide silently inside healthy carriers—so screening only sick patients barely touches allele frequency.'
    },
    deepDive: [
      'Hardy–Weinberg equilibrium acts as evolution’s **null baseline**: allele frequencies stay constant unless violated by natural selection, genetic drift (huge in tiny bottlenecked populations), non-random mating, mutation, or gene flow. Quantitative genetics partitions trait variance as $V_P = V_G + V_E + V_{G\\times E}$; narrow-sense heritability $h^2 = V_A/V_P$ measures how much *within-population* variance tracks additive genetic differences (predicting response to selection via the Breeder’s Equation $R = h^2 S$).',
      'Genome-Wide Association Studies (GWAS) estimate polygenic scores across millions of SNPs—yet transfer poorly across ancestries due to linkage disequilibrium differences and hidden gene–environment confounding.'
    ],
    commonPitfall: 'Reading "$80\\%$ heritability of height" as "$80\\%$ of *your personal* height comes from genes and $20\\%$ from food." Heritability strictly describes variation **across a specific population in a specific environment**—never individual percentages.',
    frontier: 'Long-read pangenome references replace a single linear "reference human genome" to capture structural variants and diverse global ancestry faithfully.'
  },
  'bio-07': {
    fromScratch: [
      'Evolution is remarkably simple once you see the three ingredients: **variation** (individuals differ randomly via mutations and shuffling), **heritability** (traits pass to offspring), and **differential survival/reproduction** (traits fitting the current environment leave more descendants). Run that tiny loop for **3.8 billion years** and single cells diversify into oak trees, octopuses, and humans.',
      'Crucially, individuals do *not* adapt intentionally during their lifetime—**populations** shift allele frequencies across generations.'
    ],
    analogy: 'Natural selection is not a sculptor aiming for a "perfected human"—it is a ruthless bouncer at a doorway filtering *who happens to fit tonight’s weather*, leaving no grand blueprint or goal.',
    workedExample: {
      title: 'Why Antibiotic Resistance Evolves in Days Inside a Single Patient',
      setup: 'A bacterial colony holds $10^9$ bacteria; random mutations give $1$ in $10^7$ a tiny drug-resistance tweak.',
      steps: [
        'Start treatment: roughly $10^9 / 10^7 = \\mathbf{100}$ already-resistant mutants sit silently inside the colony before a single pill is taken.',
        'Patient takes half the prescribed antibiotic course—wiping out $99.9\\%$ of sensitive bacteria cleanly.',
        'With competitors cleared out and plenty of food left, the 100 resistant survivors multiply exponentially every 30 minutes.',
        'Within days, the *entire* infection is 100% drug-resistant—*not* because bacteria "wanted" to learn, just pure differential survival.'
      ],
      result: 'Medicine *is* applied evolutionary biology—combination therapy forces resistance to require 2–3 simultaneous mutations ($10^{-14}$–$10^{-21}$).'
    },
    deepDive: [
      'Selection is **not** the only evolutionary engine: Kimura’s Neutral Theory proves most molecular DNA substitutions drift randomly (*genetic drift*), especially in small effective populations ($N_e$) where selection cannot beat drift unless $|s| > 1/(2N_e)$. Phylogenetics reconstructs branching *trees of life* (cladistics: monophyletic clades sharing derived synapomorphies), aided by molecular clocks calibrated with fossils.',
      'Speciation occurs when gene flow halts (allopatric geographic barriers, sympatric ecological divergence, polyploidy in plants) allowing reproductive incompatibilities (Dobzhansky–Muller pairs) to accumulate.'
    ],
    commonPitfall: 'Saying "humans evolved *from* chimpanzees" or "evolution leads to higher perfection." Humans and chimps share a **common ancestor** (~6–7 Ma), and evolution tracks *local reproductive fit*—so parasites often evolve *simpler* genomes than their free-living ancestors.',
    frontier: 'Evolutionary medicine, cancer clonal evolution tracking, and real-time viral phylodynamics (tracking pathogen escape variants) turn Darwin’s theory into live clinical prediction.'
  },
  'bio-08': {
    fromScratch: [
      'Most of Earth’s living biomass, metabolic diversity, and evolutionary history is **microscopic**: bacteria, archaea, single-celled eukaryotes (protists), fungi, and viruses. Visually similar rod-shaped bacteria under a light microscope can be more genetically distant from one another than a human is from an oak tree.',
      '**Viruses** occupy the boundary of life: stripped-down genomes of DNA or RNA packaged inside protein capsids (sometimes wrapped in lipid envelopes). Lacking ribosomes, ATP synthesis, and independent membranes, they cannot replicate unless they co-opt the molecular machinery of a living host cell.'
    ],
    analogy: 'Free-living bacteria resemble self-contained food trucks carrying their own stoves, fuel, and recipe books. Viruses resemble rogue software drives: inert on the counter, yet able to hijack an active kitchen computer and divert every resource into printing more copies of the drive.',
    workedExample: {
      title: 'Why Penicillin Treats Strep Throat Yet Has Zero Effect on Influenza',
      setup: 'Contrast molecular targets in bacterial *Streptococcus pyogenes* against viral *Influenza A* inside a human throat.',
      steps: [
        'Most bacteria surround themselves with a rigid, cross-linked **peptidoglycan cell wall** that resists osmotic bursting.',
        '**$\\beta$-lactam antibiotics** (such as penicillin) covalently inhibit the transpeptidase enzymes (*penicillin-binding proteins*) that cross-link peptidoglycan—causing growing bacteria to rupture safely.',
        'Human cells possess no peptidoglycan and no transpeptidases, yielding high **selective toxicity** (minimal host damage).',
        'Influenza viruses have **no cell wall, no bacterial ribosomes, and no independent metabolism**—they replicate exclusively using host enzymes. Giving penicillin leaves the virus untouched while disrupting protective gut flora and selecting for antibiotic-resistant bystanders.'
      ],
      result: 'Effective antimicrobials must exploit an essential structure or enzyme unique to the pathogen and absent—or sufficiently divergent—in human cells.'
    },
    deepDive: [
      'Carl Woese’s comparison of conserved 16S/18S ribosomal RNA sequences replaced the old two-empire prokaryote/eukaryote division with **Three Domains of Life**: *Bacteria*, *Archaea*, and *Eukarya*. Remarkably, Archaea share closer transcription and translation machinery with eukaryotes than with bacteria. Unlike strictly vertical eukaryotic inheritance, prokaryotes routinely swap genes laterally (**horizontal gene transfer**) via *transformation* (free DNA uptake), *transduction* (bacteriophage delivery), and *conjugation* (plasmid transfer)—allowing multidrug resistance to cross species boundaries rapidly.',
      'Your gastrointestinal tract hosts trillions of symbiotic **microbiome** microbes that synthesize vitamins K and B$_{12}$, ferment indigestible plant fibers into short-chain fatty acids (butyrate, acetate, propionate), calibrate mucosal immunity, and block opportunistic pathogens like *C. difficile* through competitive exclusion.'
    ],
    commonPitfall: 'Equating microbes with disease. Fewer than $1\\%$ of known bacterial species are human pathogens; free-living bacteria and archaea drive global nitrogen fixation, decomposition, deep-sea chemosynthesis, and a substantial share of Earth’s oxygen production.',
    frontier: 'Targeted **bacteriophage therapy**, CRISPR-guided antimicrobials that cleave specific resistance plasmids, and defined live biotherapeutic consortia offer precision alternatives against pan-resistant hospital pathogens.'
  },
  'bio-09': {
    fromScratch: [
      'Plants solve a brutal engineering problem without muscles, brains, or hearts: **how do you pump water 100 meters straight up a redwood tree?** They pull it with the sun. Evaporating water from tiny leaf pores (**stomata**) yanks an unbroken water chain up microscopic rigid straws (**xylem**) via pure cohesion and tension.',
      'Meanwhile, a second pipeline (**phloem**) pumps sugar-rich sap down from sunlit leaves to starving roots, fruits, and growing tips—giving plants a dual vascular highway powering all land ecosystems.'
    ],
    analogy: 'Think of sucking water up a very tall drinking straw using evaporation at the leaves as the pull—and when dry air threatens dehydration, guard cells pinch the stomata shut like tiny automatic valves.',
    workedExample: {
      title: 'The Leaf’s Daily Carbon vs. Water Trade-Off',
      setup: 'To photosynthesize, a plant opens its stomata to let $\\mathrm{CO_2}$ diffuse *in*. What happens at the exact same instant?',
      steps: [
        'Air inside the leaf is $100\\%$ humid; outside summer air is far drier—so water vapor rushes *out* hundreds of times faster than $\\mathrm{CO_2}$ trickles *in*.',
        'Plants lose roughly **$300$–$500$ water molecules** for every single $\\mathrm{CO_2}$ molecule captured.',
        'During drought, roots release hormone **ABA (abscisic acid)** signaling guard cells to drop internal potassium/water and slam stomata shut.',
        'Stomata close $\\to$ saves water instantly, yet starves photosynthesis until rain returns.'
      ],
      result: 'Every land plant balances *starvation vs. dehydration* minute by minute at its leaf pores.'
    },
    deepDive: [
      'Xylem sap moves under **negative tension pressure** (down to $-2\\text{ MPa}$ or lower in desert shrubs) risking *cavitation* (air bubbles snapping the water column); bordered pits isolate embolisms safely. Phloem runs under *positive turgor pressure* (Münch pressure-flow hypothesis): loading sucrose at leaves pulls water osmotically, pushing sap downhill to unloading sinks.',
      'Key hormones coordinate development without nerves: **auxin** drives phototropism (bending toward light via polar PIN transport) and apical dominance; gibberellins break seed dormancy; ethylene triggers synchronized fruit ripening.'
    ],
    commonPitfall: 'Thinking giant trees build their wood primarily from *soil dirt*. Over **$90\\%$ of a tree’s dry mass comes straight out of thin air** ($\\mathrm{CO_2}$ fixed into cellulose)—soil contributes water plus trace minerals (N, P, K).',
    frontier: 'Stomatal engineering and plant–mycorrhizal fungal network symbiosis unlock higher drought resilience and lower synthetic fertilizer demand.'
  },
  'bio-10': {
    fromScratch: [
      'Animals stay alive inside wildly shifting environments by maintaining **homeostasis**—dynamically keeping temperature, blood sugar, salt, oxygen, and pH inside narrow operating windows using negative feedback sensors and effectors.',
      'Protecting that inner world falls to the **immune system**, running two coordinated teams: fast, generic **innate immunity** (skin barriers, fever, scavenger cells responding in minutes) and slow, laser-specific **adaptive immunity** (B cells making custom antibodies + T cells killing infected cells—and *remembering* invaders for decades).'
    ],
    analogy: 'Innate immunity is the building’s security guard catching any trespasser immediately; adaptive immunity is an FBI sketch artist making millions of wanted posters (**memory cells**) so the next time the exact same burglar shows up, they are tackled before stepping inside.',
    workedExample: {
      title: 'How Insulin and Glucagon Stabilize Blood Sugar After Dinner',
      setup: 'You eat a big bowl of pasta, spiking blood glucose from $90\\text{ mg/dL}$ up toward $160\\text{ mg/dL}$.',
      steps: [
        'Pancreatic **$\\beta$-cells** detect rising glucose and release **insulin** into the blood.',
        'Insulin signals liver, muscle, and fat cells to open glucose gates (`GLUT4`) and store excess sugar as compact **glycogen**—pulling blood glucose smoothly back toward $90\\text{ mg/dL}$.',
        'Hours later while fasting, glucose dips toward $70\\text{ mg/dL}$: pancreatic **$\\alpha$-cells** release **glucagon**.',
        'Glucagon tells the liver to break glycogen back down into free glucose—keeping your fuel-hungry brain supplied nonstop.'
      ],
      result: 'Paired push–pull antagonistic hormones deliver tighter, faster control than a single hormone alone.'
    },
    deepDive: [
      'Adaptive immunity generates billions of distinct receptor shapes from limited DNA via random **V(D)J recombination** (clonal selection: only matching lymphocytes proliferate). Strict central tolerance in the thymus deletes self-reactive T cells—when that breaks, *autoimmune disease* attacks the host. Vaccines safely prime memory cells without the morbidity of wild infection.',
      'Comparative organ physiology ties straight to physics: Fick’s diffusion law ($J = -D A\\Delta C/\\Delta x$) explains why lungs pack ~$70\\text{ m}^2$ of ultra-thin alveolar surface area, while countercurrent heat/oxygen exchange (fish gills, duck legs) extracts far higher efficiency than parallel flow.'
    ],
    commonPitfall: 'Confusing **negative feedback** (stabilizing homeostasis) with "slowing down." Sweating *increases* cooling output when hot, and shivering *increases* heat output when cold—both are negative feedback because they push error back toward the setpoint.',
    frontier: 'CAR-T engineered immune cells reprogram a patient’s own T lymphocytes to hunt liquid tumors (and increasingly solid tumors and stubborn autoimmune clones).'
  },
  'bio-11': {
    fromScratch: [
      'Every thought, memory, twitch, and emotion travels through specialized cells called **neurons** using a clever two-step relay: **electrical** along one neuron’s wire (*axon*), then **chemical** across the tiny gap (*synapse*) to the next neuron.',
      'How does an electrical spike (**action potential**) fire? It’s a tiny, blazingly fast domino wave of salt ions (`Na+` rushing in, `K+` rushing out) across the cell’s oily skin—always firing at the exact same **all-or-none** size (~100 mV). Loudness or pain intensity isn’t bigger spikes—it’s **faster spike frequency**.'
    ],
    analogy: 'Think of a neuron like Morse code sent down a cable: every beep has the exact same volume (**all-or-none**), so to scream "URGENT!" the neuron sends 100 rapid beeps per second instead of 2.',
    workedExample: {
      title: 'Tracing One Action Potential in 4 Milliseconds',
      setup: 'A neuron rests at **$-70\\text{ mV}$** (negative inside vs. outside). An incoming signal nudges voltage past threshold (**$-55\\text{ mV}$**).',
      steps: [
        '**Depolarization (~0.5 ms):** voltage-gated **$\\mathrm{Na^+}$ channels snap open** $\\to$ positive $\\mathrm{Na^+}$ floods *inside*, rocketing voltage straight up to **$+35\\text{ mV}$**.',
        '**Repolarization (~1 ms):** $\\mathrm{Na^+}$ gates slam shut (inactivation = **refractory period**, ensuring one-way travel) while **$\\mathrm{K^+}$ channels open** $\\to$ positive $\\mathrm{K^+}$ rushes *out*, dropping voltage downward.',
        '**Hyperpolarization:** slow $\\mathrm{K^+}$ closing briefly overshoots to **$-80\\text{ mV}$**.',
        '**Reset:** $\\mathrm{Na^+/K^+}$ ATPase pumps restore resting concentrations while myelin-wrapped axons let the pulse **jump node-to-node** (*saltatory conduction*) at up to **$120\\text{ m/s}$**.'
      ],
      result: 'Ion gradients + voltage-gated proteins produce reliable, self-regenerating signals across meter-long nerve cables.'
    },
    deepDive: [
      'The **Nernst equation** computes equilibrium potential for each ion; the **Goldman–Hodgkin–Katz** equation weights all permeabilities to predict exact resting voltage ($-70\\text{ mV}$, dominated by resting $\\mathrm{K^+}$ leak). Hodgkin and Huxley’s Nobel-winning coupled nonlinear differential equations still stand as quantitative biology’s crown jewel.',
      'At chemical synapses, $\\mathrm{Ca^{2+}}$ entry triggers SNARE-mediated vesicle fusion releasing neurotransmitters (glutamate = excitatory, GABA = inhibitory, dopamine/serotonin = neuromodulators). Learning rewires synaptic weights physically via **Long-Term Potentiation (LTP)** (Hebbian *"neurons that fire together wire together"* via NMDA coincidence detectors).'
    ],
    commonPitfall: 'Thinking electric electrons run down nerves like copper house wires. Nerve signals are slow **transmembrane ionic pressure waves** (1–120 m/s), millions of times slower than light inside copper.',
    frontier: 'High-density brain–computer interfaces (BCIs), optogenetics, and full-brain connectomics (recently completing the entire adult fruit-fly wiring diagram) link single-synapse circuits straight to behavior.'
  },
  'bio-12': {
    fromScratch: [
      '**Ecology** zooms out from individual bodies to ask where species live, how populations grow or crash, and how energy and nutrients circulate across whole landscapes.',
      'Two fundamental laws shape every ecosystem: **energy flows one way** (sun $\\to$ plants $\\to$ herbivores $\\to$ predators $\\to$ radiated heat—losing ~**90%** at every step up the food pyramid), while **matter recycles forever** (the carbon and nitrogen atoms in your lunch once built dinosaurs and ancient algae).'
    ],
    analogy: 'Think of Earth as a sealed terrarium with a skylight: electricity/light flows straight through and leaves as heat, while the exact same soil water and carbon atoms cycle round and round endlessly.',
    workedExample: {
      title: 'Why Lion Populations Are Tiny Compared to Grass Fields (10% Rule)',
      setup: 'A savanna captures **$100{,}000\\text{ kcal}$** of sunlight energy per hectare per day in grass.',
      steps: [
        'Primary producers (grass): **$100{,}000\\text{ kcal}$** stored chemically.',
        'Primary consumers (zebras, ~10% transfer; 90% spent staying warm, moving, digesting): **$10{,}000\\text{ kcal}$**.',
        'Secondary consumers (lions, ~10% transfer): **$1{,}000\\text{ kcal}$**.',
        'Apex fourth trophic level: just **$100\\text{ kcal}$**—$1{,}000\\times$ less energy available than at the base.'
      ],
      result: 'Thermodynamic loss caps food chains at ~4–5 steps and explains why feeding humans crops directly uses far less land than feeding crops to livestock first.'
    },
    deepDive: [
      'Logistic growth ($dN/dt = rN(1 - N/K)$) bends exponential boom toward carrying capacity $K$; Lotka–Volterra predator–prey equations generate coupled oscillation cycles. Species roles matter disproportionately: removing one **keystone predator** (sea otters on kelp reefs, wolves in Yellowstone) can trigger dramatic *trophic cascades* reshaping entire rivers and forests.',
      '**Island Biogeography** (MacArthur & Wilson) predicts species richness balances immigration against extinction—scaled cleanly by island area and isolation—laying the quantitative backbone for modern nature-reserve sizing against habitat fragmentation.'
    ],
    commonPitfall: 'Confusing a species’ *fundamental niche* (everywhere it *could* survive physiologically alone) with its *realized niche* (the narrower slice where it actually persists after competition, predators, and parasites).',
    frontier: 'Macroecology and eDNA (environmental DNA filtered from a single bottle of stream water) let researchers map entire hidden biodiversity networks without trapping a single organism.'
  }
};
