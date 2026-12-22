import type { Chapter } from '../types';

export const ENVIRONMENT_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'env-01', number: '01', slug: 'earth-systems-carrying-capacity-biogeochemical', part: 'Systems, Soil & Water', domain: 'Earth Systems',
    title: 'Earth Systems, Carrying Capacity & Biogeochemical Cycles',
    subtitle: 'Carbon, nitrogen, phosphorus, and hydrologic loops, planetary boundaries, and feedbacks.',
    summary: 'How elemental cycles sustain biospheres and how human activity pushes ecosystems past safe thresholds.',
    readTime: '6 min read',
    sections: [
      { id: 'cycles-boundaries', title: 'Coupled Elemental Loops and Planetary Boundaries', paragraphs: [
        'Earth functions as a closed material system powered by solar flux. Carbon, *nitrogen*, *phosphorus*, and water cycle across atmosphere, oceans, soils, and living biomass. Industrial fixation (Haber–Bosch nitrogen), fossil combustion, and land clearing alter fluxes far faster than geological sinks can rebalance—approaching *planetary boundaries* where nonlinear ecosystem tipping points emerge.'
      ], keyPoints: [
        { term: 'Biogeochemical Cycle', detail: 'Circular pathway moving carbon, nitrogen, phosphorus, or water across living and abiotic reservoirs.' },
        { term: 'Carrying Capacity', detail: 'Maximum population or harvest load an environment can sustain indefinitely without degrading its base.' },
      ] },
      { id: 'nitrogen-eutrophication', title: 'Reactive Nitrogen and Eutrophication', paragraphs: [
        'Synthetic fertilizers fed billions, yet runoff drives algal blooms, bacterial oxygen depletion, and coastal *dead zones* (hypoxia). Restoring riparian buffers and precision application slashes leakage without sacrificing harvest yields.'
      ], keyPoints: [
        { term: 'Eutrophication', detail: 'Nutrient overload triggering algal blooms and oxygen-starved hypoxic dead zones.' },
        { term: 'Planetary Boundary', detail: 'Safe quantitative operating limit keeping Earth’s life-support systems resilient.' },
      ] },
      { id: 'cycle-disruption', title: 'Natural vs. Anthropogenic Fluxes', paragraphs: [
        'Residence times govern recovery: atmospheric $\\text{CO}_2$ perturbations persist for centuries, whereas tropospheric aerosols clear in days.'
      ], comparison: { heading: 'Major Biogeochemical Cycles', columns: ['Cycle', 'Key Human Driver', 'Primary Risk'], rows: [['Carbon', 'Fossil fuels, deforestation', 'Warming & ocean acidification'], ['Nitrogen', 'Haber–Bosch fertilizer', 'Dead zones, $\\text{N}_2\\text{O}$ warming'], ['Phosphorus', 'Phosphate mining runoff', 'Freshwater algae, finite rock']] } },
    ],
    thinkers: [
      { name: 'Vladimir Vernadsky', years: '1863–1945', contribution: 'Coined the modern biosphere concept linking life directly to planetary geochemistry.' },
      { name: 'Johan Rockström', years: 'b. 1965', contribution: 'Co-developed the Planetary Boundaries framework for safe human operating space.' },
    ],
    coreTerms: ['Biogeochemical Cycle', 'Carrying Capacity', 'Eutrophication', 'Planetary Boundary', 'Dead Zone', 'Residence Time'],
    takeaways: ['Material sustainability requires closing elemental loops rather than linear extraction.', 'Fertilizer runoff couples terrestrial agriculture directly to coastal hypoxia.', 'Long atmospheric residence times turn slow carbon accumulation into multi-century commitments.'],
  },
  {
    id: 'env-02', number: '02', slug: 'soil-science-fertility-erosion-control', part: 'Systems, Soil & Water', domain: 'Soil Science',
    title: 'Soil Science, Fertility & Erosion Control',
    subtitle: 'Soil horizons, texture, cation exchange capacity, organic matter, salinity, and conservation tillage.',
    summary: 'Living soil physics and chemistry that store water, cycle nutrients, and anchor global food security.',
    readTime: '7 min read', relatedModel: 'soil-moisture',
    sections: [
      { id: 'soil-texture-water', title: 'Texture, Organic Matter, and Plant-Available Water', paragraphs: [
        'Soil blends mineral sand, silt, and clay with organic *humus*, air, and water. Sand drains rapidly; clay holds abundant water tightly; silt-loams maximize *plant-available water* between *field capacity* (FC, drained by gravity) and *permanent wilting point* (PWP). Negatively charged clay and humus surfaces create *cation exchange capacity* (CEC), preventing calcium, potassium, and ammonium from washing away.'
      ], principle: { label: 'Plant-Available Water Capacity', statement: '$$\\text{PAW} = \\theta_{\\text{FC}} - \\theta_{\\text{PWP}}$$' }, keyPoints: [
        { term: 'Cation Exchange Capacity', detail: 'Soil’s capacity to hold and release positively charged nutrient ions against leaching.' },
        { term: 'Field Capacity', detail: 'Soil moisture remaining after excess gravitational drainage finishes.' },
      ] },
      { id: 'erosion-health', title: 'Erosion, Salinization, and Soil Conservation', paragraphs: [
        'Natural topsoil forms at millimeters per century, yet bare tilled slopes wash away orders of magnitude faster. Cover crops, contour farming, windbreaks, and *no-till* residue preserve fungal networks, boost infiltration, and sequester organic carbon. In arid irrigated basins, capillary evaporation accumulates salts—demanding careful drainage to prevent *salinization*.'
      ], keyPoints: [
        { term: 'No-Till Agriculture', detail: 'Planting directly through crop residue to slash erosion, compaction, and moisture loss.' },
        { term: 'Salinization', detail: 'Toxic buildup of dissolved salts in irrigated topsoil impairing root water uptake.' },
      ] },
      { id: 'texture-compare', title: 'Soil Texture Behavior', paragraphs: [
        'Adding organic carbon improves both sandy water retention and heavy-clay aeration simultaneously.'
      ], comparison: { heading: 'Texture Properties', columns: ['Texture', 'Drainage', 'Nutrient Retention (CEC)'], rows: [['Sand', 'Very rapid', 'Low'], ['Loam (balanced)', 'Moderate / ideal', 'Moderate–High'], ['Clay', 'Slow / waterlogs', 'Very high']] } },
    ],
    thinkers: [
      { name: 'Vasily Dokuchaev', years: '1846–1903', contribution: 'Founded pedology, showing soil evolves through climate, biology, parent rock, relief, and time.' },
      { name: 'Hugh Hammond Bennett', years: '1881–1960', contribution: 'Led U.S. soil conservation reforms following the 1930s Dust Bowl disaster.' },
    ],
    coreTerms: ['Cation Exchange Capacity', 'Field Capacity', 'No-Till Agriculture', 'Salinization', 'Humus', 'Wilting Point'],
    takeaways: ['Topsoil regenerates far slower than bare-field erosion removes it.', 'Loams balance oxygen pore space with maximum plant-available water storage.', 'Soil organic matter boosts fertility, infiltration, and carbon storage simultaneously.'],
  },
  {
    id: 'env-03', number: '03', slug: 'water-resources-quality-watershed-management', part: 'Systems, Soil & Water', domain: 'Hydrology',
    title: 'Water Resources, Quality & Watershed Management',
    subtitle: 'Aquifers, Darcy’s law, irrigation efficiency, potable treatment, BOD, and basin governance.',
    summary: 'Allocating, purifying, and protecting finite freshwater across farms, cities, and rivers.',
    readTime: '6 min read',
    sections: [
      { id: 'watershed-aquifers', title: 'Groundwater, Recharge, and Watershed Scaling', paragraphs: [
        'Agriculture accounts for roughly 70% of global freshwater withdrawals. When pumping from confined *aquifers* outpaces recharge, water tables plunge, wells dry, and clay layers compact irreversibly (*land subsidence*). Groundwater flow scales linearly with hydraulic conductivity and head gradient via *Darcy’s law*.'
      ], keyPoints: [
        { term: 'Aquifer Depletion', detail: 'Drawing groundwater faster than natural precipitation recharge, causing permanent storage loss.' },
        { term: 'Watershed', detail: 'Topographic drainage basin funneling all rain and snowmelt toward a shared river or lake.' },
      ] },
      { id: 'water-quality', title: 'Water Treatment and Oxygen Demand', paragraphs: [
        'Safe drinking water relies on multi-barrier steps: coagulation, filtration, and disinfection (chlorine, UV, ozone). Organic sewage measured by *Biochemical Oxygen Demand* (BOD) strips dissolved oxygen downstream unless treated in aerobic municipal plants.'
      ], keyPoints: [
        { term: 'Biochemical Oxygen Demand', detail: 'Dissolved oxygen consumed by microbes decomposing organic waste—key river-pollution gauge.' },
        { term: 'Drip Irrigation', detail: 'Pressurized micro-delivery placing water directly at roots, cutting evaporation sharply.' },
      ] },
      { id: 'basin-tools', title: 'Managing Shared River Basins', paragraphs: [
        'Efficient irrigation, leak-tight pipes, graywater reuse, and pricing scarcity align use with sustainable basin yield.'
      ], comparison: { heading: 'Irrigation Efficiency', columns: ['Method', 'Typical Efficiency', 'Main Loss'], rows: [['Flood / furrow', '40–60%', 'Evaporation & runoff'], ['Center-pivot sprinkler', '70–85%', 'Wind drift & spray'], ['Subsurface drip', '90–95%', 'Minimal']] } },
    ],
    thinkers: [
      { name: 'Henry Darcy', years: '1803–1858', contribution: 'Derived the governing law for laminar fluid seepage through porous aquifers.' },
      { name: 'Elinor Ostrom', years: '1933–2012', contribution: 'Showed communities sustainably govern shared water commons without tragedy via clear rules.' },
    ],
    coreTerms: ['Aquifer Depletion', 'Watershed', 'Biochemical Oxygen Demand', 'Drip Irrigation', 'Land Subsidence', 'Darcy’s Law'],
    takeaways: ['Deep aquifer overdraft is non-renewable on human timescales and triggers land subsidence.', 'Watershed boundaries—not political borders—define coherent flood and quality management.', 'Multi-barrier filtration and sanitation remain civilization’s highest-return water investment.'],
  },
  {
    id: 'env-04', number: '04', slug: 'agronomy-crop-physiology-plant-breeding', part: 'Food & Living Resources', domain: 'Agronomy',
    title: 'Agronomy, Crop Physiology & Plant Breeding',
    subtitle: 'C3 vs. C4 photosynthesis, water-use efficiency, hybrid vigor, marker breeding, and CRISPR.',
    summary: 'How crops capture sunlight, water, and nutrients—and how genetics lifted yields dramatically.',
    readTime: '6 min read',
    sections: [
      { id: 'crop-physiology', title: 'C3, C4, and CAM Photosynthesis', paragraphs: [
        'Most temperate staples (wheat, rice, soy) run *C3 photosynthesis*, losing efficiency in hot dry air to *photorespiration*. Maize and sugarcane evolved *C4* carbon-concentrating anatomy that boosts heat tolerance and water-use efficiency; desert succulents use *CAM* to open stomata only at night.'
      ], keyPoints: [
        { term: 'C4 Photosynthesis', detail: 'Kranz-anatomy carbon concentration lowering photorespiration in hot, bright climates.' },
        { term: 'Evapotranspiration', detail: 'Combined water flux evaporating from soil and transpiring through plant leaf stomata.' },
      ] },
      { id: 'breeding-history', title: 'Green Revolution, Hybrids, and Precision Breeding', paragraphs: [
        'Semi-dwarf wheat and rice channeled more energy into grain instead of fragile tall stalks (*lodging resistance*). Modern *heterosis* (hybrid vigor), marker-assisted selection, and targeted gene editing accelerate drought, rust, and salinity resilience.'
      ], keyPoints: [
        { term: 'Heterosis', detail: 'Superior yield and vigor shown by F1 offspring crossing genetically distinct inbred parent lines.' },
        { term: 'Green Revolution', detail: 'Mid-20th-century surge in staple yields via dwarf varieties, synthetic fertilizer, and irrigation.' },
      ] },
      { id: 'crop-comparison', title: 'Pathway Trade-Offs', paragraphs: [
        'Matching crop genetics to regional heat, day length, and rainfall cuts irrigation demand and risk.'
      ], comparison: { heading: 'Photosynthetic Pathways', columns: ['Type', 'Best Climate', 'Example Crops'], rows: [['C3', 'Cool, moist, higher CO2', 'Wheat, rice, potato, soy'], ['C4', 'Hot, high sunlight', 'Maize, sorghum, sugarcane'], ['CAM', 'Arid desert', 'Pineapple, agave, cacti']] } },
    ],
    thinkers: [
      { name: 'Norman Borlaug', years: '1914–2009', contribution: 'Bred disease-resistant semi-dwarf wheat credited with averting mass famine.' },
      { name: 'Barbara McClintock', years: '1902–1992', contribution: 'Discovered transposable elements in maize transforming plant genetics.' },
    ],
    coreTerms: ['C4 Photosynthesis', 'Evapotranspiration', 'Heterosis', 'Green Revolution', 'Water-Use Efficiency', 'Marker-Assisted Selection'],
    takeaways: ['C4 crops outperform C3 staples in heat and drought by suppressing wasteful photorespiration.', 'Harvest index gains (shorter stalks, fuller grain) drove much of modern yield growth.', 'Genetic diversity remains essential insurance against evolving crop pathogens and heatwaves.'],
  },
  {
    id: 'env-05', number: '05', slug: 'pest-management-agroecology-sustainable-farming', part: 'Food & Living Resources', domain: 'Agroecology',
    title: 'Pest Management, Agroecology & Sustainable Farming',
    subtitle: 'Integrated pest management, pesticide resistance, pollinators, crop rotation, and polyculture.',
    summary: 'Designing resilient agricultural ecosystems that suppress pests without poisoning soils or pollinators.',
    readTime: '6 min read',
    sections: [
      { id: 'ipm-resistance', title: 'Integrated Pest Management (IPM)', paragraphs: [
        'Calendar-based broad spraying wipes out natural predators alongside pests and selects rapidly for *pesticide resistance*. *Integrated Pest Management* monitors fields against an *economic injury threshold*, prioritizing resistant varieties, biological controls, pheromone disruption, and targeted selective chemistry only when necessary.'
      ], keyPoints: [
        { term: 'Integrated Pest Management', detail: 'Tiered pest strategy combining monitoring, ecology, biocontrol, and targeted last-resort sprays.' },
        { term: 'Economic Threshold', detail: 'Pest density where projected crop damage exceeds control cost—triggering intervention.' },
      ] },
      { id: 'agroecology', title: 'Crop Rotations, Legumes, and Pollinators', paragraphs: [
        'Rotating cereals with nitrogen-fixing *legumes* breaks host-specific pest cycles while replenishing soil nitrogen naturally. Wild bees and managed pollinators underwrite roughly one-third of global food crop value, demanding floral hedgerows and careful spray timing.'
      ], keyPoints: [
        { term: 'Agroecology', detail: 'Applying ecological principles (diversity, nutrient cycling, symbiosis) to farm system design.' },
        { term: 'Biological Control', detail: 'Suppressing pests via natural predators, parasitoids, or host-specific microbes.' },
      ] },
      { id: 'monoculture-risk', title: 'Monoculture Efficiency vs. Resilience', paragraphs: [
        'Uniform monocultures streamline machinery yet invite rapid pathogen epidemics when one resistance gene breaks.'
      ], comparison: { heading: 'IPM Pyramid Tiers', columns: ['Tier', 'Approach', 'Examples'], rows: [['Foundation', 'Prevention & ecology', 'Rotation, resistant cultivars'], ['Middle', 'Biological & physical', 'Parasitoid wasps, traps'], ['Peak', 'Targeted chemical', 'Selective sprays at threshold']] } },
    ],
    thinkers: [
      { name: 'Rachel Carson', years: '1907–1964', contribution: 'Documented bioaccumulation of persistent pesticides, catalyzing modern environmental regulation.' },
      { name: 'Miguel Altieri', years: 'b. 1950', contribution: 'Formalized agroecology uniting traditional polycultures with ecological science.' },
    ],
    coreTerms: ['Integrated Pest Management', 'Economic Threshold', 'Agroecology', 'Biological Control', 'Pesticide Resistance', 'Bioaccumulation'],
    takeaways: ['Blanket spraying destroys beneficial predators and breeds resistant super-pests.', 'Intervene only when pest counts cross economic injury thresholds.', 'Legume rotations and pollinator habitat deliver durable, low-input farm resilience.'],
  },
  {
    id: 'env-06', number: '06', slug: 'animal-husbandry-nutrition-veterinary-science', part: 'Food & Living Resources', domain: 'Animal Science',
    title: 'Animal Husbandry, Nutrition & Veterinary Science',
    subtitle: 'Feed conversion, ruminant methane, grazing ecology, zoonoses, biosecurity, and One Health.',
    summary: 'Balancing livestock protein efficiency, welfare, disease biosecurity, and climate footprint.',
    readTime: '6 min read',
    sections: [
      { id: 'feed-conversion', title: 'Feed Conversion, Ruminants, and Emissions', paragraphs: [
        'Livestock vary sharply in *feed conversion ratio* (FCR): poultry and aquaculture turn ~1.5–2 kg feed into 1 kg gain, whereas grain-finished beef requires far more feed and land. *Ruminants* (cattle, sheep) digest otherwise inedible cellulose on dry grasslands via gut microbes—emitting enteric *methane* ($\\text{CH}_4$), a potent short-lived climate pollutant.'
      ], keyPoints: [
        { term: 'Feed Conversion Ratio', detail: 'Kilograms of dry feed required to produce one kilogram of live animal gain or product.' },
        { term: 'One Health', detail: 'Integrated framework linking human, livestock, and wildlife ecosystem health against zoonoses.' },
      ] },
      { id: 'vet-zoonoses', title: 'Biosecurity, Welfare, and Zoonotic Spillover', paragraphs: [
        'Dense confined herds accelerate respiratory pathogens and antibiotic resistance when drugs are used as growth promoters. *Biosecurity*, vaccination, pasture rotation, and curbing deforestation edges sharply reduce *zoonotic spillover* into human populations.'
      ], keyPoints: [
        { term: 'Zoonosis', detail: 'Infectious disease jumping naturally from vertebrate animal reservoirs into humans.' },
        { term: 'Enteric Methane', detail: 'Methane gas generated by anaerobic archaea during ruminant foregut cellulose fermentation.' },
      ] },
      { id: 'protein-footprint', title: 'Protein System Trade-Offs', paragraphs: [
        'Comparing emissions per 100 g protein clarifies dietary levers without ignoring grazing-land suitability.'
      ], comparison: { heading: 'Animal Protein Systems', columns: ['System', 'Typical FCR (Feed:Gain)', 'Key Environmental Lever'], rows: [['Aquaculture / Poultry', '~1.3–2.0', 'Deforestation-free feed'], ['Pork', '~2.8–3.5', 'Manure methane capture'], ['Ruminants (Beef/Dairy)', '~6–10+ (grain)', 'Grazing mgmt & herd efficiency']] } },
    ],
    thinkers: [
      { name: 'Calvin Schwabe', years: '1927–2006', contribution: 'Coined “One Medicine” uniting veterinary and human epidemiology.' },
      { name: 'Temple Grandin', years: 'b. 1947', contribution: 'Redesigned livestock handling systems to dramatically lower animal stress and injury.' },
    ],
    coreTerms: ['Feed Conversion Ratio', 'One Health', 'Zoonosis', 'Enteric Methane', 'Biosecurity', 'Rotational Grazing'],
    takeaways: ['Most emerging human pandemics originate at disturbed wildlife–livestock–human interfaces.', 'Ruminants convert inedible forage into protein but emit significant short-lived methane.', 'Banning non-therapeutic antibiotic growth promoters protects both human and animal medicine.'],
  },
];
