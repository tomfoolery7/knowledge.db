import type { Chapter } from '../types';

export const ENVIRONMENT_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'env-07', number: '07', slug: 'forestry-silviculture-wildfire-ecology', part: 'Ecosystems & Sustainability', domain: 'Forestry',
    title: 'Forestry, Silviculture & Wildfire Ecology',
    subtitle: 'Stand dynamics, sustained yield, old-growth carbon, fire regimes, and prescribed burns.',
    summary: 'Managing forests for timber, watershed protection, biodiversity, and wildfire resilience.',
    readTime: '6 min read',
    sections: [
      { id: 'silviculture', title: 'Stand Dynamics and Sustained Yield', paragraphs: [
        '*Silviculture* guides tree regeneration, thinning, and harvest rotation. Even-aged clearcuts maximize short-term pulp efficiency, while uneven-aged selective thinning preserves structural complexity, wildlife snags, and deep root slope stability. Old-growth forests act as massive standing carbon vaults.'
      ], keyPoints: [
        { term: 'Silviculture', detail: 'Art and science of establishing, tending, and harvesting forest stands sustainably.' },
        { term: 'Old-Growth Forest', detail: 'Mature forest with multi-layered canopy, fallen nurse logs, and high carbon storage.' },
      ] },
      { id: 'wildfire-ecology', title: 'Fire Regimes and Prescribed Burning', paragraphs: [
        'Many pine and savanna ecosystems evolved with frequent low-intensity surface fires that cleared understory ladder fuels. Decades of blanket *fire suppression* combined with hotter droughts turned surface fires into catastrophic *crown fires*. *Prescribed burns* and strategic thinning restore safe fire resilience.'
      ], keyPoints: [
        { term: 'Prescribed Burn', detail: 'Controlled, weather-window fire ignited deliberately to remove hazardous surface fuel loads.' },
        { term: 'Fire Regime', detail: 'Characteristic frequency, intensity, and seasonality of wildfire across an ecosystem.' },
      ] },
      { id: 'forest-uses', title: 'Competing Forest Objectives', paragraphs: [
        'Long-lived mass timber locks carbon into buildings, while standing intact forests safeguard potable watersheds and cool regional microclimates.'
      ], comparison: { heading: 'Fire Behavior Types', columns: ['Type', 'Fuel Layer', 'Ecological Effect'], rows: [['Surface fire', 'Litter, grass, brush', 'Clears fuel, spares canopy'], ['Ladder / torching', 'Mid-story saplings', 'Bridges ground to crown'], ['Crown fire', 'Tree canopies', 'Severe stand replacement']] } },
    ],
    thinkers: [
      { name: 'Aldo Leopold', years: '1887–1948', contribution: 'Pioneered ecological forestry and the land ethic expanding community membership to soils and rivers.' },
      { name: 'Stephen Pyne', years: 'b. 1949', contribution: 'Synthesized global fire history showing how suppression reshaped modern wildfire disasters.' },
    ],
    coreTerms: ['Silviculture', 'Old-Growth Forest', 'Prescribed Burn', 'Fire Regime', 'Ladder Fuel', 'Sustained Yield'],
    takeaways: ['Total fire exclusion in dry forests paradoxically primes extreme mega-fires.', 'Prescribed burns reduce crown-fire risk by mimicking historic low-intensity clearing.', 'Intact forests deliver timber, water filtration, flood buffering, and carbon storage together.'],
  },
  {
    id: 'env-08', number: '08', slug: 'fisheries-aquaculture-msy', part: 'Ecosystems & Sustainability', domain: 'Fisheries',
    title: 'Fisheries, Aquaculture & Maximum Sustainable Yield',
    subtitle: 'Logistic stock curves, MSY ($K/2$), overfishing collapse, quotas, marine reserves, and aquaculture.',
    summary: 'Harvesting renewable wild stocks and farmed seafood without crashing population replenishment.',
    readTime: '7 min read', relatedModel: 'msy-fishery',
    sections: [
      { id: 'msy-dynamics', title: 'Surplus Growth and Maximum Sustainable Yield', paragraphs: [
        'Wild fish stocks obey logistic growth: growth rate peaks halfway to carrying capacity ($N = K/2$), defining *Maximum Sustainable Yield* $\\text{MSY} = rK/4$. Harvesting strictly at MSY leaves zero buffer against bad ocean-warming years or stock-survey errors—pushing many fisheries below critical collapse thresholds.'
      ], principle: { label: 'Logistic Maximum Sustainable Yield', statement: '$$\\frac{dN}{dt} = rN\\!\\left(1 - \\frac{N}{K}\\right), \\qquad \\text{MSY} = \\frac{rK}{4} \\text{ at } N = \\frac{K}{2}$$' }, keyPoints: [
        { term: 'Maximum Sustainable Yield', detail: 'Largest theoretical long-term harvest matched to peak stock regrowth ($N = K/2$).' },
        { term: 'Overfishing', detail: 'Removing biomass faster than natural reproduction, driving stocks toward economic/ecological collapse.' },
      ] },
      { id: 'governance-aqua', title: 'Quotas, MPAs, and Sustainable Aquaculture', paragraphs: [
        'Science-based *catch quotas* paired with *Marine Protected Areas* (MPAs) rebuild depleted stocks and spill adult fish outward. Meanwhile, fed aquaculture demands careful management of sea lice, coastal effluent, and wild-caught fishmeal—filter-feeding bivalves and seaweeds actually *clean* coastal waters.'
      ], keyPoints: [
        { term: 'Marine Protected Area', detail: 'Legally restricted ocean zone allowing depleted ecosystems and breeding stocks to recover.' },
        { term: 'Bycatch', detail: 'Unintended capture of non-target fish, turtles, seabirds, or marine mammals in fishing gear.' },
      ] },
      { id: 'harvest-risks', title: 'Precautionary Reference Points', paragraphs: [
        'Modern fisheries treat MSY as an upper *limit* to avoid, targeting safer Optimal Yield below $K/2$ effort.'
      ], comparison: { heading: 'Seafood Sustainability Spectrum', columns: ['Sector', 'Feed Input', 'Ecosystem Impact'], rows: [['Bivalves / seaweed', 'None (filter feeders)', 'Net water filtration'], ['Well-managed wild quota', 'Natural ocean food web', 'High long-term yield'], ['Bottom trawling / open access', 'Unregulated effort', 'Habitat damage & collapse']] } },
    ],
    thinkers: [
      { name: 'Milner Schaefer', years: '1912–1970', contribution: 'Built logistic surplus-production curves guiding modern fishery quota setting.' },
      { name: 'Daniel Pauly', years: 'b. 1946', contribution: 'Identified “shifting baselines” and “fishing down marine food webs.”' },
    ],
    coreTerms: ['Maximum Sustainable Yield', 'Overfishing', 'Marine Protected Area', 'Bycatch', 'Catch Quota', 'Shifting Baseline'],
    takeaways: ['Peak sustainable harvest occurs near half carrying capacity ($K/2$), not near full capacity.', 'Managing right on the knife-edge of MSY invites collapse when ocean temperatures swing.', 'Catch limits, gear selectivity, and no-take reserves reliably rebuild depleted fisheries.'],
  },
  {
    id: 'env-09', number: '09', slug: 'conservation-biology-biodiversity-habitat', part: 'Ecosystems & Sustainability', domain: 'Conservation',
    title: 'Conservation Biology, Biodiversity & Habitat Design',
    subtitle: 'Species–area law, fragmentation, corridors, genetic bottlenecks, invasive species, and rewilding.',
    summary: 'Preventing extinctions by protecting connected habitats, genetic diversity, and intact trophic webs.',
    readTime: '6 min read',
    sections: [
      { id: 'habitat-loss', title: 'Habitat Fragmentation and Species–Area Scaling', paragraphs: [
        'Habitat loss remains the leading driver of biodiversity decline worldwide. The *species–area relationship* ($S = cA^z$) warns that shrinking a forest to 10% area retains roughly half its native species long-term. *Fragmentation* isolates small populations into *edge effects* and genetic inbreeding bottlenecks.'
      ], keyPoints: [
        { term: 'Habitat Fragmentation', detail: 'Splitting continuous wilderness into isolated patches vulnerable to edge effects and extinction.' },
        { term: 'Wildlife Corridor', detail: 'Protected habitat link enabling migration, gene flow, and climate range shifts across landscapes.' },
      ] },
      { id: 'invasives-keystone', title: 'Invasive Species and Trophic Integrity', paragraphs: [
        '*Invasive species* thrive free of native predators, outcompeting endemic life—especially on isolated islands. Protecting *keystone species* (e.g., wolves, otters, pollinators) safeguards entire food webs far out of proportion to biomass.'
      ], keyPoints: [
        { term: 'Invasive Species', detail: 'Non-native organism whose rapid spread disrupts local biodiversity, water, or agriculture.' },
        { term: 'Minimum Viable Population', detail: 'Smallest population size likely to persist long-term despite stochastic and genetic risk.' },
      ] },
      { id: 'design-rules', title: 'Reserve Design Principles', paragraphs: [
        'Larger, circular, connected reserves minimize perimeter edge disturbance per square kilometer.'
      ], comparison: { heading: 'Reserve Geometry Trade-Offs', columns: ['Feature', 'Stronger Protection', 'Higher Risk'], rows: [['Patch size', 'Single large tract', 'Many tiny fragments'], ['Connectivity', 'Corridors / stepping stones', 'Isolated highway islands'], ['Edge ratio', 'Compact circular core', 'Long narrow strips']] } },
    ],
    thinkers: [
      { name: 'E. O. Wilson', years: '1929–2021', contribution: 'Co-developed island biogeography and championed global biodiversity conservation.' },
      { name: 'Michael Soulé', years: '1936–2020', contribution: 'Founded conservation biology as a crisis discipline uniting genetics and landscape ecology.' },
    ],
    coreTerms: ['Habitat Fragmentation', 'Wildlife Corridor', 'Invasive Species', 'Minimum Viable Population', 'Edge Effect', 'Species–Area Law'],
    takeaways: ['Preventing habitat loss beats costly last-ditch captive breeding by orders of magnitude.', 'Corridors preserve gene flow and give wildlife routes to track shifting climates.', 'Islands and fragmented edges suffer disproportionately from invasive predators.'],
  },
  {
    id: 'env-10', number: '10', slug: 'pollution-ecotoxicology-waste-systems', part: 'Ecosystems & Sustainability', domain: 'Environmental Chemistry',
    title: 'Pollution, Ecotoxicology & Waste Systems',
    subtitle: 'Air quality (PM2.5, ozone), biomagnification, PFAS, microplastics, remediation, and circular waste.',
    summary: 'Tracking toxicants through air, water, and food webs—and eliminating waste through circular design.',
    readTime: '6 min read',
    sections: [
      { id: 'air-toxics', title: 'Criteria Air Pollutants and Biomagnification', paragraphs: [
        'Fine particulate matter ($\\text{PM}_{2.5}$) and ground-level ozone cause millions of premature cardiopulmonary deaths annually. Persistent fat-soluble chemicals (mercury, PCBs, some *PFAS*) *bioaccumulate* inside individuals and *biomagnify* upward across trophic levels—concentrating highest inside apex predators and raptors.'
      ], keyPoints: [
        { term: 'Biomagnification', detail: 'Steep rise in persistent toxin concentration at each successive step up the food chain.' },
        { term: 'PM2.5', detail: 'Airborne particles under $2.5\\,\\mu\\text{m}$ penetrating deep alveoli and entering bloodstream circulation.' },
      ] },
      { id: 'waste-circular', title: 'Waste Hierarchy and Remediation', paragraphs: [
        'Landfills trap methane unless capped for gas recovery; incineration cuts volume but demands strict dioxin scrubbing. The waste hierarchy ranks **source reduction and reuse** far above recycling. Contaminated brownfields rely on *bioremediation* (microbes breaking down hydrocarbons) or capping.'
      ], keyPoints: [
        { term: 'Circular Economy', detail: 'Designing products for repair, reuse, and material recovery rather than one-way landfilling.' },
        { term: 'Bioremediation', detail: 'Using bacteria, fungi, or plants to degrade or immobilize soil and groundwater pollutants.' },
      ] },
      { id: 'waste-tiers', title: 'Pollutant Persistence Matters', paragraphs: [
        'Short-lived pollutants vanish rapidly after abatement; “forever chemicals” require prevention at manufacturing source.'
      ], comparison: { heading: 'Waste Management Hierarchy', columns: ['Priority', 'Strategy', 'Energy / Material Value'], rows: [['1 (Best)', 'Reduce & design out waste', 'Avoids extraction entirely'], ['2', 'Reuse & remanufacture', 'Preserves embodied energy'], ['3–4', 'Recycle / compost / WTE', 'Partial recovery only']] } },
    ],
    thinkers: [
      { name: 'Clair Patterson', years: '1922–1995', contribution: 'Proved global lead contamination from leaded gasoline, driving its historic phase-out.' },
      { name: 'Paul Anastas & John Warner', years: 'b. 1962 / b. 1962', contribution: 'Defined Green Chemistry principles eliminating hazardous waste at molecular design.' },
    ],
    coreTerms: ['Biomagnification', 'PM2.5', 'Circular Economy', 'Bioremediation', 'PFAS', 'Waste Hierarchy'],
    takeaways: ['Fine particulates ($\\text{PM}_{2.5}$) represent the single largest global environmental health hazard.', 'Persistent chemicals concentrate sharply in top predators via biomagnification.', 'Preventing toxic synthesis outperforms expensive downstream cleanup every time.'],
  },
  {
    id: 'env-11', number: '11', slug: 'climate-mitigation-carbon-accounting-adaptation', part: 'Ecosystems & Sustainability', domain: 'Climate Policy',
    title: 'Climate Mitigation, Carbon Accounting & Adaptation',
    subtitle: 'Remaining carbon budget, net-zero, Scopes 1–3, abatement cost curves, and climate adaptation.',
    summary: 'Connecting physical warming limits directly to decarbonization pathways and resilient infrastructure.',
    readTime: '7 min read', relatedModel: 'carbon-budget',
    sections: [
      { id: 'carbon-budget', title: 'Cumulative Carbon Budget and Net-Zero', paragraphs: [
        'Global surface temperature scales nearly linearly with *cumulative* $\\text{CO}_2$ emitted since pre-industrial times (TCRE). Stabilizing temperature at any ceiling therefore requires reaching *net-zero $\\text{CO}_2$*—halving emissions rapidly while limiting residual carbon removal (CDR) for truly hard-to-abate sectors like aviation and cement.'
      ], principle: { label: 'Remaining Carbon Budget', statement: '$$\\Delta T \\approx \\text{TCRE} \\times \\sum E_{\\text{CO}_2}$$' }, keyPoints: [
        { term: 'Carbon Budget', detail: 'Finite total cumulative $\\text{CO}_2$ allowable before exceeding a chosen warming threshold.' },
        { term: 'Net-Zero', detail: 'Balancing residual anthropogenic greenhouse emissions with equivalent durable carbon removals.' },
      ] },
      { id: 'accounting-adaptation', title: 'Scopes 1–3 Accounting and Adaptation', paragraphs: [
        'Corporate carbon accounting splits *Scope 1* (direct fuel), *Scope 2* (purchased power), and *Scope 3* (upstream supply chains & product use—often >80% of footprint). Because some warming is already locked in, *adaptation* strengthens flood defenses, heat-resilient grids, and drought-tolerant crops.'
      ], keyPoints: [
        { term: 'Scope 1–3 Emissions', detail: 'GHG accounting tiers covering direct operations (1), electricity (2), and value chain (3).' },
        { term: 'Climate Adaptation', detail: 'Adjusting infrastructure, agriculture, and policy to lower harm from current and expected warming.' },
      ] },
      { id: 'mitigation-levers', title: 'Decarbonization Pillars', paragraphs: [
        'Electrifying transport, heating, and light industry onto clean power tackles the cheapest majority of global emissions first.'
      ], comparison: { heading: 'Mitigation vs. Adaptation', columns: ['Action', 'Mechanism', 'Key Examples'], rows: [['Mitigation', 'Cut or remove GHG flux', 'Clean grids, EVs, heat pumps'], ['Adaptation', 'Reduce physical vulnerability', 'Sea walls, cool roofs, drip ag'], ['Hard-to-abate', 'Targeted innovation', 'Green steel, cement CCUS, SAF']] } },
    ],
    thinkers: [
      { name: 'James Hansen', years: 'b. 1941', contribution: 'Brought quantitative anthropogenic global warming projections to public policy debates.' },
      { name: 'William Nordhaus', years: 'b. 1941', contribution: 'Integrated climate physics into macroeconomic optimal abatement and carbon pricing models.' },
    ],
    coreTerms: ['Carbon Budget', 'Net-Zero', 'Scope 1–3 Emissions', 'Climate Adaptation', 'Marginal Abatement Cost', 'Carbon Removal'],
    takeaways: ['Every delayed peak year shrinks the remaining budget and forces steeper future cuts.', 'Short-lived methane cuts buy fast near-term cooling while $\\text{CO}_2$ hits net-zero.', 'Mitigation shrinks future damage; adaptation shields communities from locked-in hazards.'],
  },
  {
    id: 'env-12', number: '12', slug: 'renewable-energy-lca-sustainability', part: 'Ecosystems & Sustainability', domain: 'Energy & LCA',
    title: 'Renewable Energy, Life-Cycle Analysis & Sustainability',
    subtitle: 'Solar, wind, nuclear, storage, capacity factor, LCOE, cradle-to-grave LCA, and rebound effects.',
    summary: 'Evaluating clean-energy systems and products honestly across their entire physical life cycle.',
    readTime: '7 min read', relatedModel: 'energy-lcoe',
    sections: [
      { id: 'renewables-lcoe', title: 'Capacity Factor, Firmness, and LCOE', paragraphs: [
        'Solar PV and wind deliver record-low *Levelized Cost of Energy* (LCOE) per megawatt-hour generated—yet their output varies with weather (*capacity factor* ~15–45%). Reliable zero-carbon grids combine cheap variable renewables with transmission interconnects, demand response, batteries, hydro, geothermal, or *firm* nuclear power.'
      ], principle: { label: 'Levelized Cost of Energy', statement: '$$\\text{LCOE} = \\frac{\\sum (I_t + M_t + F_t)(1+r)^{-t}}{\\sum E_t (1+r)^{-t}}$$' }, keyPoints: [
        { term: 'Levelized Cost of Energy', detail: 'Lifecycle cost per MWh uniting upfront capex, operations, fuel, and financing discount rate.' },
        { term: 'Capacity Factor', detail: 'Ratio of actual annual energy produced divided by theoretical full-nameplate continuous output.' },
      ] },
      { id: 'lca-rebound', title: 'Life-Cycle Analysis and the Rebound Effect', paragraphs: [
        '*Life-Cycle Analysis* (LCA) tallies energy, water, and emissions from mining raw ore (*cradle*) through manufacturing, use, and recycling (*grave*)—preventing hidden burden shifting. *Jevons’ paradox* warns efficiency gains can partially rebound into higher consumption unless paired with total caps or pricing.'
      ], keyPoints: [
        { term: 'Life-Cycle Analysis', detail: 'Cradle-to-grave accounting of total environmental impacts across every product stage.' },
        { term: 'Rebound Effect', detail: 'Partial erosion of efficiency energy savings when cheaper service stimulates extra usage.' },
      ] },
      { id: 'grid-mix', title: 'Comparing Clean Generation Roles', paragraphs: [
        'No single technology wins alone: pairing cheap MWh generation with low-cost firm backup minimizes total *system* cost.'
      ], comparison: { heading: 'Clean Power Profiles', columns: ['Source', 'Typical Capacity Factor', 'Grid Role'], rows: [['Utility Solar PV', '18–28%', 'Lowest-cost daytime energy'], ['Wind (On/Offshore)', '30–50%', 'Complementary seasonal bulk'], ['Nuclear / Hydro / Geo', '75–92%', 'Firm zero-carbon backbone']] } },
    ],
    thinkers: [
      { name: 'William Stanley Jevons', years: '1835–1882', contribution: 'Identified the efficiency rebound paradox while studying coal-powered steam engines.' },
      { name: 'Gro Harlem Brundtland', years: 'b. 1939', contribution: 'Defined sustainable development as meeting present needs without compromising future generations.' },
    ],
    coreTerms: ['Levelized Cost of Energy', 'Capacity Factor', 'Life-Cycle Analysis', 'Rebound Effect', 'Firm Power', 'Sustainable Development'],
    takeaways: ['LCOE compares isolated plants, while total system cost prices storage, backup, and transmission.', 'Cradle-to-grave LCA catches hidden upstream mining or end-of-life pollution trade-offs.', 'Durable decarbonization couples abundant clean generation with efficiency and circular reuse.'],
  },
];
