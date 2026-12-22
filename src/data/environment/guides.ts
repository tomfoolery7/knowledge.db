import type { ChapterGuideMap } from '../depthHelper';

export const ENVIRONMENT_GUIDES: ChapterGuideMap = {
  'env-01': {
    fromScratch: [
      'Every human farm, city, and factory runs *inside* Earth’s finite natural life-support system—recycling water, carbon, nitrogen, and phosphorus endlessly. **Carrying capacity ($K$)** is the largest population a habitat can support indefinitely without degrading the soil, water, or climate keeping it alive.',
      'Humans stretch natural $K$ massively via technology (Haber–Bosch fertilizer, irrigation, solar energy)—yet stretching a limit does **not** erase it; it shifts bottlenecks onto climate heat, groundwater, biodiversity, and nutrient runoff.'
    ],
    analogy: 'Think of a sailboat crossing an ocean: the ship’s water maker and solar panels raise your crew’s carrying capacity far above a tiny canoe—yet dumping waste overboard or ripping the sail still catches up fast.',
    workedExample: {
      title: 'How Nitrogen Fertilizer Doubled Global Food—And Sparked Dead Zones',
      setup: 'Trace the industrial **Haber–Bosch** nitrogen cycle turning inert air ($\\mathrm{N_2}$) into reactive crop fertilizer ($\\mathrm{NH_3}$).',
      steps: [
        'Air is $78\\%$ $\\mathrm{N_2}$, locked by an ultra-strong triple bond plants cannot break directly.',
        'Haber–Bosch combines $\\mathrm{N_2} + 3\\mathrm{H_2} \\to 2\\mathrm{NH_3}$ under high pressure—roughly **half of all nitrogen atoms inside living humans today** come from this one process.',
        'Catch: crops absorb only ~40–50% of applied nitrogen; heavy rains wash the rest down rivers into coastal bays.',
        'Excess nitrogen triggers giant **algal blooms** $\\to$ algae die and rot $\\to$ bacteria drain dissolved oxygen to zero $\\to$ fish flee or suffocate (**hypoxic dead zones**, like the Gulf of Mexico).'
      ],
      result: 'Fixing one scarcity bottleneck (nitrogen) spilled straight into a downstream biogeochemical cycle crisis.'
    },
    deepDive: [
      'Rockström/Steffen’s **Planetary Boundaries** framework defines safe operating limits across nine linked Earth-system processes (climate, biosphere integrity, land-system change, biogeochemical N/P flows, freshwater, ocean acidification, ozone, aerosols, novel entities). Notice the Montreal Protocol (ozone CFC ban) proves global collective regulation can successfully reverse a planetary boundary breach.',
      'Biogeochemical loops couple tightly: thawing permafrost links warming directly to carbon/methane cycles; deforestation breaks regional moisture-recycling "flying rivers" powering continental rainfall.'
    ],
    commonPitfall: 'Treating human carrying capacity as one fixed immutable Malthusian number. Technology shifts $K$ dramatically—yet always trades *one* limiting resource for *another* ecological constraint.',
    frontier: 'Circular bio-economy frameworks close urban nitrogen/phosphorus loops by recovering struvite fertilizer directly from municipal wastewater.'
  },
  'env-02': {
    fromScratch: [
      'Soil is **not** dead crushed rock—a single teaspoon of healthy topsoil holds **billions of bacteria, miles of fungal threads, minerals, air pockets, and dark organic humus** acting like a living sponge that feeds crops, stores carbon, and filters rainwater.',
      'It takes **centuries** to form one inch of fertile topsoil naturally—yet one heavy storm hitting bare plowed dirt can wash that same inch straight down the river in a single afternoon.'
    ],
    analogy: 'Think of soil like a bank savings account: plowing bare soil and hauling harvests off withdraws principal every year; cover crops, compost, and no-till farming deposit fresh organic interest continuously.',
    workedExample: {
      title: 'Why Just 1% More Soil Organic Matter Holds Vast Extra Drought Water',
      setup: 'Estimate extra rainwater retained across $1\\text{ hectare}$ ($10{,}000\\text{ m}^2$) of top $15\\text{ cm}$ soil (mass $\\approx 2{,}000{,}000\\text{ kg}$).',
      steps: [
        'Raising soil organic matter (SOM) by just **$+1\\%$** adds $20{,}000\\text{ kg}$ ($20\\text{ tons}$) of spongy humus per hectare.',
        'Each gram of humus holds roughly $4$–$8\\times$ its weight in water (even conservatively, **$+150{,}000$ to $+200{,}000\\text{ liters}$** per hectare = ~$15$–$20\\text{ mm}$ of extra rain stored).',
        'That extra moisture buffer keeps crops alive through multi-week dry spells while simultaneously locking ~$11\\text{ tons}$ of carbon ($\\sim 40\\text{ tons CO}_2$) underground.'
      ],
      result: 'Living organic matter protects against **both** floods (fast infiltration) and droughts (sponge retention).'
    },
    deepDive: [
      'Soil fertility depends on **Cation Exchange Capacity (CEC)**: negatively charged clay and humus surfaces hold positively charged nutrients ($\\mathrm{Ca^{2+}, K^+, NH_4^+}$) against leaching while swapping them freely for root $\\mathrm{H^+}$ ions. Erosion modeling uses USLE/RUSLE ($A = R \\cdot K \\cdot LS \\cdot C \\cdot P$), showing permanent ground cover ($C$-factor) slashes sediment loss by $>90\\%$.',
      'Watch **soil salinization** in arid irrigated valleys: evaporating irrigation water leaves trace dissolved salts behind until osmotic stress kills roots (historically damaging ancient Mesopotamian fields).'
    ],
    commonPitfall: 'Confusing **soil texture** (fixed sand/silt/clay mineral mix) with **soil structure** (living crumbly aggregates built by roots and fungi—easily ruined by heavy tractor compaction or excessive tillage).',
    frontier: 'Spectroscopic soil-carbon sensing paired with agroforestry and perennial grain breeding tests realistic durability of soil carbon sequestration.'
  },
  'env-03': {
    fromScratch: [
      'Roughly **97.5%** of Earth’s water is saline ocean water, and nearly **70%** of the remaining freshwater is frozen in glaciers, ice sheets, and permanent snow. Humanity draws nearly all drinking, industrial, and farm supply from **less than 1% of global water**—stored in rivers, lakes, soil moisture, and underground aquifers.',
      'Global demand is dominated by food production: **agriculture accounts for ~70%** of freshwater withdrawals, industry uses roughly **20%**, and municipal drinking, sanitation, and household use account for only **~10%**. Because rivers recharge continuously while deep aquifers can take millennia to refill, water stress is as much a problem of *location, timing, and renewal rate* as total planetary volume.'
    ],
    analogy: 'Scale all water on Earth down to a 100-liter barrel: accessible liquid freshwater in rivers and lakes is roughly one single teaspoon. Managing that teaspoon means tracking both how fast it refills and what flows back into it.',
    workedExample: {
      title: 'Comparing Flood, Sprinkler, and Subsurface Drip Irrigation Efficiency',
      setup: 'A $10\\text{ hectare}$ orchard requires **$60{,}000\\text{ m}^3$ of net water** delivered to crop roots during a dry summer season.',
      steps: [
        '**Open flood irrigation (~45% efficiency):** bare flooded furrows lose water to evaporation and deep percolation, so gross pumping required is $60{,}000 / 0.45 \\approx \\mathbf{133{,}000\\text{ m}^3}$.',
        '**Pressurized sprinkler (~75% efficiency):** reduces loss to wind drift and canopy evaporation, lowering gross pumping to $60{,}000 / 0.75 = \\mathbf{80{,}000\\text{ m}^3}$.',
        '**Subsurface drip (~92% efficiency):** delivers metered droplets directly into the active root zone, requiring only $60{,}000 / 0.92 \\approx \\mathbf{65{,}200\\text{ m}^3}$—saving nearly **$68{,}000\\text{ m}^3$** compared to flood.',
        '**Rebound check (Jevons paradox):** if the farmer uses those "saved" cubic meters to double orchard acreage, return-flow recharge drops while total basin *consumption* actually rises unless groundwater pumping is legally capped.'
      ],
      result: 'Irrigation hardware cuts gross pumping sharply, yet watershed sustainability requires binding consumption caps paired with metering.'
    },
    deepDive: [
      'Surface-water quality rests on four measurable pillars: **dissolved oxygen and biochemical oxygen demand (BOD)** (modeled by the Streeter–Phelps oxygen-sag curve, where organic waste decomposition competes against atmospheric reaeration), **nutrient loading** (nitrogen and phosphorus driving algal blooms and hypoxic dead zones), **microbial pathogens** (controlled via coagulation, filtration, chlorination, and UV disinfection), and **persistent trace contaminants** (heavy metals, endocrine disruptors, and PFAS per- and polyfluoroalkyl substances).',
      'Groundwater obeys **Darcy’s Law**, $Q = -K A (\\Delta h / \\Delta L)$, showing flow scales with hydraulic conductivity $K$ and head gradient. Pumping faster than recharge creates a *cone of depression*, causing land subsidence, saltwater intrusion in coastal aquifers, and depletion of river baseflow during droughts. Integrated Watershed Management coordinates upstream forest retention, wetland floodplains, minimum environmental flows, and transboundary river treaties.'
    ],
    commonPitfall: 'Conflating water *withdrawal* with water *consumption*. Power-plant once-through cooling withdraws vast river volumes and returns most water downstream (warmer), whereas irrigated crops evaporate and transpire water out of the watershed entirely—permanently depleting local supply.',
    frontier: 'Membrane-based direct potable reuse, zero-liquid-discharge industrial loops, satellite gravimetry (GRACE) aquifer tracking, and energy-recovery reverse-osmosis desalination are lowering the cost of drought-resilient urban water systems.'
  },
  'env-04': {
    fromScratch: [
      '**Agronomy** is the science of turning sunlight, air, water, and soil nutrients into safe, abundant human food. **Liebig’s Law of the Minimum** sums up crop yield cleanly: imagine a wooden barrel with uneven slats—water pours out at the **shortest single slat** (missing nitrogen? water? phosphorus?), no matter how high the other slats stand.',
      'Modern breeding (culminating in Norman Borlaug’s **Green Revolution** dwarf wheat/rice) stopped tall stems from toppling over under heavy grain heads—tripling yields and averting massive 20th-century famines.'
    ],
    analogy: 'You cannot fix a cake missing baking powder by adding extra sugar—crops need balanced N, P, K, trace minerals, and water matched to their exact growth stage.',
    workedExample: {
      title: 'How Hybrid Vigor & Dwarf Wheat Multiplied Yield',
      setup: 'Why did traditional tall wheat fail when farmers applied modern nitrogen fertilizer?',
      steps: [
        'Extra nitrogen grew taller, heavier wheat heads—causing thin tall stalks to snap and flatten in wind/rain (**lodging**), ruining the harvest.',
        'Breeders crossed in natural **semi-dwarf genes** (`Rht`) producing short, thick, sturdy stems.',
        'Energy once wasted growing tall inedible straw redirected straight into **plump grain seeds** (boosting *harvest index* from ~30% to >50%).',
        'Paired with rust-disease resistance, yields surged **$3$–$4\\times$** on the exact same acreage—sparing vast forests from plowing.'
      ],
      result: 'Smart genetics + balanced soil inputs feed 8+ billion people on roughly the same farmland area as 1960.'
    },
    deepDive: [
      'Quantitative crop breeding tracks **genotype $\\times$ environment ($G \\times E$)** interactions via genomic selection, accelerating generation cycles drastically (*speed breeding* under tuned LED photoperiods achieves 6 wheat generations/year). Meanwhile, crop rotations pairing nitrogen-fixing **legumes** (*Rhizobium* root nodules) with cereals rebuild soil fertility organically.',
      'Critically, high-input monocultures trade raw calorie yield against genetic uniformity vulnerability (remember the Irish Potato Famine / Southern Corn Leaf Blight) and runoff externalities.'
    ],
    commonPitfall: 'Dumping double the recommended fertilizer hoping for double the harvest—yield hits **diminishing returns** fast while excess fertilizer leaches straight into groundwater as toxic nitrate and emits potent **nitrous oxide ($\\mathrm{N_2O}$, ~273× $\\mathrm{CO_2}$ warming)**.',
    frontier: 'Gene-edited drought/heat tolerance, perennial wheat/rice reducing annual tillage, and precision drone variable-rate application trim inputs sharply while holding yields high.'
  },
  'env-05': {
    fromScratch: [
      'Spray one broad pesticide on a cornfield repeatedly and three nasty things happen fast: pests evolve **resistance**, helpful predator bugs (ladybugs, parasitic wasps) die off even faster (*secondary pest flare-up*), and farm runoff harms streams.',
      '**Integrated Pest Management (IPM)** flips the script: watch fields first, plant diverse habitats favoring natural predators, rotate crops so pests wake up starving, and reach for targeted sprays *only* when expected crop loss actually beats spraying cost (**economic threshold**).'
    ],
    analogy: 'Think of pests like burglars: nuking the whole neighborhood destroys police stations along with burglars; agroecology keeps diverse neighbors watching out, locks doors via crop rotation, and calls precision backup only when an alarm trips.',
    workedExample: {
      title: 'The Classic Push–Pull Agroecology System (East Africa)',
      setup: 'Smallholder maize farmers lost up to half their harvest to **stemborer moths** and parasitic **Striga witchweed**.',
      steps: [
        'Plant **Desmodium** legume right *between* corn rows (**PUSH**): emits natural scent repelling moths AND fixes soil nitrogen while choking out Striga roots.',
        'Plant **Napier grass** *around* the field border (**PULL**): acts as a sticky trap attracting egg-laying moths away from valuable corn.',
        'Bonus: both companion plants double as nutritious livestock fodder for dairy cattle.',
        'Result: corn yields commonly **double or triple** with zero synthetic insecticide sprays.'
      ],
      result: 'Ecological mimicry solves two pests + soil fertility + cattle feed simultaneously in one self-sustaining design.'
    },
    deepDive: [
      'IPM relies strictly on *economic injury levels* (EIL = cost of control / [market price × yield loss per pest]) preventing wasteful "calendar spraying." **Agroecology** blends ecological complexity (polycultures, hedgerows, microbial biocontrol like *Bt* proteins) with resilient local food systems.',
      'Be honest about trade-offs: organic/agroecological practices often boost soil health, biodiversity, and pesticide safety dramatically, yet may yield 10–25% less per hectare on certain crops—requiring thoughtful land-sharing vs. **land-sparing** balance.'
    ],
    commonPitfall: 'Assuming "natural/organic pesticide" automatically means harmless. Some botanical toxins (like rotenone) carry heavy aquatic/neuro toxicity—always evaluate *actual toxicity, persistence, and target selectivity*, not labels alone.',
    frontier: 'Targeted RNAi biopesticides disable one single gene inside a specific pest beetle while leaving bees, birds, and mammals completely untouched.'
  },
  'env-06': {
    fromScratch: [
      'Livestock convert pastures, crop residues, and grain into dense protein, milk, eggs, and draft power—but every animal imposes a **thermodynamic conversion tax**. Most food calories keep the animal warm, moving, and breathing rather than building edible muscle. Roughly speaking, producing $1\\text{ kg}$ of edible weight takes about **$2\\text{ kg}$ of feed** for poultry, **$3$–$4\\text{ kg}$** for pork, and **$6$–$10+$ kg** for grain-fed beef (plus enteric methane emissions from ruminant digestion).',
      '**Veterinary science** sits at the intersection of animal welfare, food security, and **human public health**: more than **60% of emerging human infectious diseases** originate in animals (*zoonoses*, including influenza, Ebola, rabies, and coronaviruses).'
    ],
    analogy: 'Grazing cattle on steep, dry rangeland unsuitable for wheat converts *inedible* cellulose grass into human nutrition (*upcycling*). Feeding human-edible corn and soy to feedlot cattle, by contrast, passes usable calories through an extra metabolic filter with steep land and emissions costs.',
    workedExample: {
      title: 'Comparing Land and Emissions per $100\\text{ g}$ of Edible Protein',
      setup: 'Use global median lifecycle averages to supply **$100\\text{ g}$ of protein** from legumes, eggs/poultry, pork, and beef cattle.',
      steps: [
        '**Legumes (soy, lentils, peas):** roughly $1$–$2\\text{ m}^2\\cdot\\text{yr}$ of land and $<1\\text{ kg CO}_2\\text{e}$—zero animal trophic loss.',
        '**Eggs, poultry, and farmed fish:** efficient converters (feed conversion ratio $\\mathrm{FCR} \\approx 1.5$–$2.2$), requiring roughly $5$–$12\\text{ m}^2\\cdot\\text{yr}$ and $3$–$6\\text{ kg CO}_2\\text{e}$.',
        '**Pork and dairy:** intermediate efficiency ($\\mathrm{FCR} \\approx 3$–$4$), emitting roughly $7$–$12\\text{ kg CO}_2\\text{e}$.',
        '**Beef cattle:** slow reproduction, high maintenance metabolism, and **enteric fermentation** of methane ($\\mathrm{CH_4}$, warming potential $\\sim 28\\times$ $\\mathrm{CO_2}$ over 100 years and $\\sim 80\\times$ over 20 years) raise footprints to roughly **$50\\text{ kg CO}_2\\text{e}$** and $>150\\text{ m}^2\\cdot\\text{yr}$—often **$10$–$50\\times$ higher** than legumes per gram of protein.'
      ],
      result: 'Shifting even part of global protein demand from grain-fed beef toward legumes, eggs, poultry, or sustainably grazed systems frees substantial cropland and lowers methane rapidly.'
    },
    deepDive: [
      'Veterinary medicine confronts two coupled global threats: **biosecurity** (rapid genomic surveillance, movement controls, and vaccination against high-consequence outbreaks such as H5N1 avian influenza and African swine fever) and **antimicrobial resistance (AMR)**. Historically, the majority of global antibiotic tonnage was administered to livestock for prophylaxis and growth promotion, selecting resistant *Salmonella*, *Campylobacter*, and *E. coli* strains capable of transferring plasmids into human pathogens.',
      'Management systems vary sharply in ecological footprint. **Silvopasture** integrates shade trees with rotational grazing, improving animal heat tolerance, soil organic carbon, and habitat complexity compared with continuous overgrazing or bare feedlots.'
    ],
    commonPitfall: 'Assuming grass-fed beef automatically has a lower greenhouse-gas footprint than grain-fed beef. Because forage is harder to digest and grass-fed cattle reach market weight more slowly, they typically emit *more* enteric methane per kilogram of beef—outperforming feedlots only when land-use and verified, permanent soil-carbon sequestration offset that extra methane.',
    frontier: 'Methane-inhibiting feed additives (such as 3-nitrooxypropanol and bromoform-bearing *Asparagopsis* compounds), targeted livestock vaccines, and precision barn sensors reduce enteric emissions by $25$–$50\\%$ while improving herd health.'
  },
  'env-07': {
    fromScratch: [
      'Forests do far more than grow lumber: they cool continents by sweating vapor, anchor steep hillsides against mudslides, shelter **80% of terrestrial biodiversity**, and soak up billions of tons of $\\mathrm{CO_2}$.',
      '**Wildfire** surprises many beginners: *fire isn’t always evil.* Many pine/savanna forests evolved with frequent gentle low-heat ground fires clearing brush cleanly. Suppress **every** spark for 100 years and dead twigs pile roof-high—turning the next hot lightning strike into an unstoppable **crown fire inferno**.'
    ],
    analogy: 'Think of letting small piles of dry paper burn neatly in a fireplace vs. stuffing 50 years of old newspapers into your attic—total suppression trades many tiny manageable fires for one catastrophic blaze.',
    workedExample: {
      title: 'Reading Optimal Forestry Rotation Age',
      setup: 'A plantation timber stand grows slowly when young, shoots up rapidly mid-life, then levels off as trees mature.',
      steps: [
        'Calculate **Mean Annual Increment (MAI)** = total timber volume divided by stand age.',
        'Year 10: $40/10 = 4\\text{ m}^3/\\text{yr}$. Year 30: $210/30 = \\mathbf{7\\text{ m}^3/\\text{yr}}$ (peak). Year 60: $300/60 = 5\\text{ m}^3/\\text{yr}$.',
        'For *maximum timber flow*, harvest right when **current annual growth drops to match MAI** (Year 30).',
        'Notice the catch. Managing *strictly* for young fast-growing timber wipes out hollow snags, deep moss, and complex **old-growth carbon/habitat**—requiring **mixed-age / continuous-cover silviculture**.'
      ],
      result: 'Modern forestry optimizes *multi-objective* portfolios: timber, watershed protection, biodiversity refugia, carbon storage, and fire resilience.'
    },
    deepDive: [
      'Fire behavior obeys the **fire triangle** (fuel, oxygen, heat) scaled by weather/topography (*30–30–30* danger zone: $>30^\\circ\\text{C}$, $<30\\%$ humidity, $>30\\text{ km/h}$ wind). Ecological thinning plus **prescribed cultural burns** (long practiced by Indigenous stewards worldwide) restore low-severity mosaics safely.',
      'Be exact about forest carbon accounting: young growing forests absorb carbon *faster* per year (*rate*), while intact **old-growth forests store vastly more total carbon** (*stock*) locked in giant trunks and undisturbed deep soil.'
    ],
    commonPitfall: 'Confusing **rate of carbon uptake** with **total carbon stock**—logging an old-growth forest to plant fast saplings creates a massive net carbon spike that takes 50–150 years just to break even.',
    frontier: 'Spaceborne LiDAR (GEDI) maps 3D forest canopy height and biomass globally, catching illegal deforestation and verifying carbon claims transparently.'
  },
  'env-08': {
    fromScratch: [
      'Catch zero fish and you get zero food; catch *all* the fish and next year you get zero food forever. Somewhere right in the middle sits **Maximum Sustainable Yield (MSY)**: harvest **exactly the yearly baby-fish surplus** while leaving the healthy breeding stock untouched.',
      'Under classic logistic growth, fish stocks grow *fastest* not when jammed full near carrying capacity $K$, and not when nearly extinct—but right at **half full ($B = K/2$)**.'
    ],
    analogy: 'Think of a savings account paying interest: drain the principal and interest vanishes forever; live strictly off the yearly interest and you eat sustainably for centuries.',
    workedExample: {
      title: 'Computing MSY—And Why Real Fisheries Collapse Right Above It',
      setup: 'A cod stock obeys logistic growth $G(B) = r B (1 - B/K)$ with carrying capacity $K = 1{,}000{,}000\\text{ tons}$ and growth rate $r = 0.4\\text{ yr}^{-1}$.',
      steps: [
        'Peak growth occurs at $B_{\\text{MSY}} = K/2 = \\mathbf{500{,}000\\text{ tons}}$.',
        'Plug in: $\\mathrm{MSY} = \\frac{rK}{4} = \\frac{0.4 \\times 1{,}000{,}000}{4} = \\mathbf{100{,}000\\text{ tons/yr}}$.',
        '**Why collapse happens:** harvest $105{,}000\\text{ tons}$ during one unlucky cold year $\\to$ stock slips to $450{,}000\\text{ tons}$ $\\to$ surplus shrinks to $99{,}000\\text{ tons}$—yet fleets keep taking $105{,}000$.',
        'Each year the deficit snowballs faster downward until commercial **collapse** (like Newfoundland’s 1992 cod crash).'
      ],
      result: 'Smart fisheries manage conservatively at **Maximum Economic Yield / ~75–85% of MSY** as a safety buffer against random ocean swings.'
    },
    deepDive: [
      'Wild fisheries suffer the classic **Tragedy of the Commons** when open-access boats race to catch fish before rivals do; *Individual Transferable Quotas (ITQs)*, co-management, and **Marine Protected Areas (MPAs)** align long-term incentives with stock recovery.',
      '**Aquaculture** now supplies over half of human seafood—ranging from restorative zero-feed filter-feeders (**oysters, mussels, kelp**) to feed-intensive farmed salmon (which require minimizing wild fishmeal dependency, sea-lice spillover, and coastal waste).'
    ],
    commonPitfall: 'Trusting **Catch Per Unit Effort** blindly as a healthy-stock sign. Modern sonar, GPS, and spotter planes let fleets locate the very last shrinking school cleanly (*hyperstability*) right up to the sudden cliff collapse.',
    frontier: 'Satellite AIS dark-vessel tracking detects illegal unreported fishing automatically across the high seas.'
  },
  'env-09': {
    fromScratch: [
      'Why save obscure beetles, fungi, or rare frogs? First, **ecosystem services**—bees pollinate ~1/3 of global crops, mangroves block tsunami/storm surges, and wild plant genetics rescue failing crops. Second, **resilience** (*insurance hypothesis*): diverse ecosystems recover far faster from heatwaves and blights than brittle monocultures.',
      'The single biggest modern threat to wildlife isn’t usually hunting—it is **habitat loss and fragmentation**: chopping one giant forest into tiny isolated road-split islands.'
    ],
    analogy: 'Think of biodiversity like an airplane’s rivets: popping one random rivet might still fly fine—keep popping them blindly and you never know *which* keystone rivet drops the wing off.',
    workedExample: {
      title: 'Why Splitting One Big Park Into Four Small Squares Loses Species',
      setup: 'Apply the **Species–Area Relationship** ($S = c A^z$, typically $z \\approx 0.25$) when $90\\%$ of habitat is cleared.',
      steps: [
        'Keep just $10\\%$ of original habitat ($A_{\\text{new}} / A_{\\text{old}} = 0.10$).',
        'Plug into $0.10^{0.25} \\approx \\mathbf{0.56}$—nearly **HALF ($44\\%$) of species eventually vanish** (*extinction debt* lags decades behind clearing).',
        'Now chop the remaining forest with highways: tiny patches create massive harsh **edge effects** (wind, heat, invasive weeds, cowbirds) killing deep-interior specialists.',
        'Build **wildlife corridors / overpasses** linking patches together $\\to$ boosts effective genetic exchange and slashes inbreeding.'
      ],
      result: 'Connectivity + large intact cores preserve far more species per acre than scattered tiny isolated scraps.'
    },
    deepDive: [
      'Small populations risk entering an **extinction vortex**: demographic luck + genetic **inbreeding depression** + Allee effects (hard to find mates at low density). Minimum Viable Population (MVP) analysis relies on *effective population size ($N_e$)*, often far smaller than headcount census $N$.',
      'Conservation prioritizes **biodiversity hotspots** (high endemism + severe threat), *rewilding* keystone predators/megafauna, and Indigenous-stewarded lands—which consistently achieve lower deforestation rates globally than many paper-only reserves.'
    ],
    commonPitfall: 'Counting total *number of species* naively without checking **identity**. Clearing old-growth forest can briefly raise species count as common weeds and pigeons rush in—while losing irreplaceable endemic specialists forever.',
    frontier: 'Passive bioacoustic AI monitors rainforest frog/bird symphonies continuously, while **environmental DNA (eDNA)** tracks elusive endangered species from a single jar of river water.'
  },
  'env-10': {
    fromScratch: [
      'Pollution is simply a substance ending up in the **wrong place, concentration, or time**: fertilizer helps corn roots yet suffocates river fish; plastic saves hospital lives yet fragments into ocean microplastics lasting centuries.',
      'One critical toxicology twist surprises almost everyone: **"The dose makes the poison"**—*and* fat-soluble persistent toxins (mercury, DDT, PCBs) **biomagnify**, multiplying **$1{,}000\\times$ to $1{,}000{,}000\\times$** as you climb from plankton to tuna to ospreys.'
    ],
    analogy: 'Think of **biomagnification** like passing coins up a pyramid: if 100 tiny shrimp each hold 1 coin of mercury, the fish eating 100 shrimp pockets 100 coins—and the shark eating 100 fish pockets **10,000 coins.**',
    workedExample: {
      title: 'Why Water-Soluble Vitamins Flush Out While Mercury Builds Up',
      setup: 'Trace two pollutants entering a lake at identical tiny concentration ($1\\text{ part per billion}$).',
      steps: [
        '**Vitamin C / water-soluble salt:** dissolves in urine and flushes rapidly (*low biological half-life*)—zero accumulation up the food chain.',
        '**Methylmercury / PCBs:** **lipophilic** (loves fat), barely breaks down, excreted painfully slowly (*bioaccumulation* inside one animal).',
        'Each predator step concentrates body burden ~$10\\times$: water ($1\\text{ ppt}$) $\\to$ plankton ($10\\text{ ppb}$) $\\to$ minnow ($100\\text{ ppb}$) $\\to$ bass ($1\\text{ ppm}$) $\\to$ eagle ($10+\\text{ ppm}$—thin eggshells).',
        'That is why health advisories limit predatory apex fish (king mackerel, shark) for pregnant patients while praising low-trophic **sardines/salmon**.'
      ],
      result: 'Persistence + fat solubility turn harmless-looking trace concentrations into toxic apex doses.'
    },
    deepDive: [
      'Ecotoxicology quantifies harm via dose–response curves (**LD50 / LC50**, **NOAEL** threshold) plus *endocrine disruptors* acting non-monotonically at ultra-low doses during fetal development. Waste systems follow the **invertible waste hierarchy**: *Reduce $\\to$ Reuse $\\to$ Recycle/Compost $\\to$ Energy Recovery $\\to$ Safe Landfill*—recognizing that **source prevention** beats expensive end-of-pipe scrubbers every time.',
      'Air pollution (**PM2.5** tiny soot particles $<2.5\\text{ }\\mu\\text{m}$) penetrates deep into lung alveoli and bloodstream—causing millions of premature global cardiovascular deaths yearly, silently ranking among Earth’s deadliest environmental hazards.'
    ],
    commonPitfall: 'Assuming "dilution is the solution to pollution." Global wind and ocean currents spread persistent chemicals (PFAS, DDT, microplastics) all the way to Arctic polar bears and deep ocean trenches.',
    frontier: 'Green chemistry designs benign biodegradable molecules *before* manufacturing, eliminating persistent toxic byproducts upstream rather than cleaning aquifers decades later.'
  },
  'env-11': {
    fromScratch: [
      'To stabilize global temperature, humans must reach **net-zero $\\mathrm{CO_2}$**—meaning every ton of $\\mathrm{CO_2}$ we still emit gets balanced by a ton permanently removed. Why? Because total warming tracks **cumulative carbon emitted ever** nearly straight-line (**carbon budget**): every extra ton burned pushes temperature slightly higher permanently.',
      'Climate action uses two matched playbooks: **mitigation** (cutting emissions fast across power, transport, buildings, industry, and food) and **adaptation** (hardening coastlines, shade trees, drought crops, and heat warnings for warming *already locked in*).'
    ],
    analogy: 'Think of smoking: *mitigation* is quitting cigarettes so lung damage stops worsening; *adaptation* is buying an inhaler to breathe comfortably with the damage already done. You need both.',
    workedExample: {
      title: 'Reading a Corporate "Scope 1, 2, 3" Carbon Ledger',
      setup: 'Classify emissions for a sneaker company selling 10 million pairs a year.',
      steps: [
        '**Scope 1 (Direct):** gas burned in the company’s own heaters and delivery vans.',
        '**Scope 2 (Purchased Power):** electricity bought from the local utility to light offices and warehouses.',
        '**Scope 3 (Value Chain):** raw rubber/leather factories abroad, cargo ships, *and* customer washing/landfill disposal.',
        'For most brands, **Scope 3 makes up $80$–$95\\%$ of total impact.** Claiming "net zero" while hiding Scope 3 misses the entire elephant in the room.'
      ],
      result: 'Full Scope 1–3 accounting catches outsourced carbon shifting cleanly.'
    },
    deepDive: [
      'Global warming potential (**GWP100**) normalizes non-$\\mathrm{CO_2}$ gases against $\\mathrm{CO_2}$ (methane $\\approx 28\\times$, $\\mathrm{N_2O} \\approx 273\\times$, SF$_6 \\approx 25{,}000\\times$), yet short-lived methane behaves completely differently from millennial $\\mathrm{CO_2}$: cutting methane *actually cools* climate within decades, whereas cutting $\\mathrm{CO_2}$ to zero *halts* further warming without reversing past rise immediately.',
      'Cost curves (marginal abatement cost) reveal dramatic negative-cost/cheap wins first (solar/wind, efficiency, EVs, heat pumps, halting methane leaks/deforestation), leaving "hard-to-abate" aviation fuel, steel, and cement for hydrogen, electrification, and permanent geological storage.'
    ],
    commonPitfall: 'Equating a 10-year tree-planting carbon offset permanently with burning ancient fossil coal. Fossil carbon moves from *million-year rock* to air permanently; trees risk burning or rotting in a few decades (**permanence + additionality gap**).',
    frontier: 'Enhanced rock weathering (spreading crushed basalt on farmland), direct air capture powered by surplus renewables, and green steel DRI reshape deep decarbonization.'
  },
  'env-12': {
    fromScratch: [
      'Renewable energy (**solar, wind, hydro, geothermal**) replaces finite dug-up fuels with endless physical flows—and **solar PV + batteries** followed a steep manufacturing learning curve (**Wright’s Law**): every time global production doubles, prices drop ~**20%**, making solar the cheapest electricity ever built in human history.',
      'To compare technologies honestly without blind spots, engineers run **Life-Cycle Assessment (LCA)**: tallying *cradle-to-grave* energy, minerals, carbon, and waste from mining raw quartz/lithium all the way through recycling 30 years later.'
    ],
    analogy: 'Burning fossil fuels pays for a **tiny power plant + endless fuel bills** forever; building solar/wind pays **upfront construction** once—and then collects *free sunshine and breeze* for 30 years.',
    workedExample: {
      title: 'Computing Levelized Cost of Energy (LCOE) Trade-Offs',
      setup: 'Why does a **gas peaker plant** cost less upfront than solar + battery yet cost *more* over 20 years—and what is still hard about 100% renewables?',
      steps: [
        'Solar/wind generate ultra-cheap energy (**$\\sim \\$25\\text{–}\\$45/\\text{MWh}$**)—*when the sun shines or wind blows*.',
        'Over a 25-year lifetime, high **capacity factor** matters: offshore wind hits 40–50%, utility solar ~20–30%, nuclear ~90%+.',
        'Getting from **0% to 80% renewables** is fast and cheap using short 4-hour batteries + wider grids.',
        'The **final 10–20%** (multi-day dark winter windless lulls) demands firm clean backups: geothermal, hydro, nuclear, long-duration storage, or zero-carbon fuels.'
      ],
      result: 'True grid economics compares **total system cost** (generation + transmission + storage + firming), never bare LCOE alone.'
    },
    deepDive: [
      'Energy **EROI** (Energy Return On Energy Invested) measures net surplus: modern solar PV pays back its manufacturing energy in just **~1–2 years** out of a 30-year life. **Life-Cycle Assessment (LCA)** reveals why EVs start with slightly higher *manufacturing* carbon (battery mining) yet surpass gasoline cars within **~1–3 years of driving**—slashing lifetime emissions by 50–75%+ on average grids.',
      'Sustainability’s core metric pairs **clean energy** with **material circularity** (recycling lithium/cobalt/copper/silicon panels so clean transitions trade *huge* ongoing fossil mining for far smaller recyclable mineral loops).'
    ],
    commonPitfall: 'Falling for "EVs/solar panels aren’t green because mining uses diesel." One-time recyclable metal mining dwarfs digging up and burning **billions of tons of coal/oil every single year** forever.',
    frontier: 'Perovskite–silicon tandem solar cells pushing efficiency past 30%, enhanced deep geothermal drilling, and small modular nuclear reactors aim to close the clean firm-power gap.'
  }
};
