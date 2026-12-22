import type { Chapter } from '../types';

export const GEOGRAPHY_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'geo-07', number: '07', slug: 'migration-diaspora-borders', part: 'Human, Economic & Urban Geography', domain: 'Migration',
    title: 'Migration, Diaspora & Borders',
    subtitle: 'Push–pull dynamics, gravity models of movement, forced displacement, remittances, diasporas, and border regimes.',
    summary: 'Why people move across regional and national lines—and how borders and networks channel human flows.',
    readTime: '6 min read',
    sections: [
      { id: 'push-pull-gravity', title: 'Push–Pull Factors and Spatial Gravity', paragraphs: [
        'Migration responds to *push factors* (war, drought, persecution, lack of jobs) paired with *pull factors* (wages, safety, family ties, universities). Ravenstein’s laws observed most moves occur over short steps to growing hubs, modeled via the *gravity equation*: $$M_{ij} = k\\,\\frac{P_i P_j}{d_{ij}^\\beta}$$ flows grow with origin/destination size and decay sharply with friction of distance.'
      ], keyPoints: [
        { term: 'Push–Pull Factors', detail: 'Origin pressures driving departure paired with destination draws attracting settlement.' },
        { term: 'Gravity Model', detail: 'Flow model scaling interaction proportionally to mass and inversely to distance.' },
      ] },
      { id: 'diaspora-remit', title: 'Diasporas, Remittances, and Borders', paragraphs: [
        'Earlier migrants lower information, housing, and job-search costs for newcomers, sparking *chain migration* and enduring *diaspora* networks. *Remittances* sent home surpass foreign aid in many developing economies, stabilizing households while also creating dependence or skill loss (“brain drain” vs. “brain circulation”).'
      ], keyPoints: [
        { term: 'Diaspora', detail: 'Dispersed community maintaining cultural, economic, or emotional ties across host countries.' },
        { term: 'Remittances', detail: 'Private cross-border income transfers sent by migrants to families in origin regions.' },
      ] },
      { id: 'migrant-cats', title: 'Voluntary vs. Forced Movement', paragraphs: [
        'International law sharply distinguishes economic choice from protected humanitarian displacement.'
      ], comparison: { heading: 'Migration Categories', columns: ['Category', 'Legal Basis', 'Primary Flow Pattern'], rows: [['Labor Migrant', 'Domestic visa law', 'Rural-to-urban or wage gradient'], ['Refugee', '1951 Convention', 'Cross-border flight from persecution'], ['IDP', 'Internal sovereignty', 'Displaced inside home country']] } },
    ],
    thinkers: [
      { name: 'E. G. Ravenstein', years: '1834–1913', contribution: 'Codified empirical laws of stepwise short-distance and urbanward migration.' },
      { name: 'Everett Lee', years: '1917–2007', contribution: 'Formalized push–pull dynamics mediated by intervening obstacles.' },
    ],
    coreTerms: ['Push–Pull Factors', 'Gravity Model', 'Diaspora', 'Remittances', 'Chain Migration', 'Non-Refoulement'],
    takeaways: ['Most global migration occurs internally within countries rather than across international borders.', 'Social networks lower migration costs more reliably than distance alone.', 'Borders act as selective filters—open to capital and tourists while restricting labor flows.'],
  },
  {
    id: 'geo-08', number: '08', slug: 'cultural-geography-landscape-identity', part: 'Human, Economic & Urban Geography', domain: 'Cultural Geography',
    title: 'Cultural Geography, Landscape & Identity',
    subtitle: 'Cultural hearths, diffusion types, palimpsest landscapes, toponyms, sense of place, and placelessness.',
    summary: 'How beliefs, languages, and power etch visible signatures into everyday architecture, street names, and terrain.',
    readTime: '6 min read',
    sections: [
      { id: 'landscape-palimpsest', title: 'Reading the Cultural Landscape', paragraphs: [
        'Carl Sauer defined the *cultural landscape* as natural terrain fashioned by human culture—terraced rice paddies, grid-survey farms, religious skylines. Landscapes behave like a *palimpsest*, layering successive eras of settlement, conquest, and memory on top of half-erased earlier forms. *Toponyms* (place names) preserve linguistic history and contested political claims.'
      ], keyPoints: [
        { term: 'Cultural Landscape', detail: 'Visible imprint of human values, labor, and history etched onto natural terrain.' },
        { term: 'Toponymy', detail: 'Study of place-name origins reflecting settlement waves, ecology, and authority.' },
      ] },
      { id: 'diffusion-types', title: 'Spatial Diffusion and Placelessness', paragraphs: [
        'Ideas and technologies spread from *cultural hearths* via *relocation diffusion* (migrants carry traits physically) or *expansion diffusion*—hierarchical (down city tiers), contagious (neighbor to neighbor), or stimulus (adapting the core concept locally). Standardized highways and retail chains can induce *placelessness*, eroding distinct local identity.'
      ], keyPoints: [
        { term: 'Hierarchical Diffusion', detail: 'Spread leaping between major hubs or elite institutions before reaching smaller towns.' },
        { term: 'Placelessness', detail: 'Homogenized built environments lacking distinctive regional character or memory.' },
      ] },
      { id: 'diffusion-table', title: 'Modes of Cultural Spread', paragraphs: [
        'Different media and social structures favor distinct geographic pathways of adoption.'
      ], comparison: { heading: 'Diffusion Patterns', columns: ['Mode', 'Mechanism', 'Classic Example'], rows: [['Contagious', 'Adjacent contact', 'Flu, local slang, rumor'], ['Hierarchical', 'Top-down city rank', 'Fashion, corporate franchises'], ['Stimulus', 'Modified idea', 'Regional fast-food menus']] } },
    ],
    thinkers: [
      { name: 'Carl Sauer', years: '1889–1975', contribution: 'Founded the Berkeley School analyzing human modification of visible landscapes.' },
      { name: 'Torsten Hägerstrand', years: '1916–2004', contribution: 'Modeled spatial innovation diffusion and time-geography constraints.' },
    ],
    coreTerms: ['Cultural Landscape', 'Toponymy', 'Hierarchical Diffusion', 'Placelessness', 'Palimpsest', 'Vernacular Region'],
    takeaways: ['Every ordinary streetscape encodes layers of past economics, belief, and governance.', 'Modern communication accelerates hierarchical leaps while preserving local hybrid adaptation.', 'Contesting street names and monuments reflects deeper debates over collective memory.'],
  },
  {
    id: 'geo-09', number: '09', slug: 'economic-geography-central-place-theory', part: 'Human, Economic & Urban Geography', domain: 'Economic Geography',
    title: 'Economic Geography & Central Place Theory',
    subtitle: 'Von Thünen rings, Weber industrial location, Christaller’s hexagonal hierarchy, threshold, range, and core–periphery clusters.',
    summary: 'Why farms, factories, corner shops, and global financial centers sort into predictable spatial geometries.',
    readTime: '7 min read', relatedModel: 'central-place',
    sections: [
      { id: 'bid-rent-thunen', title: 'Von Thünen Rings and Industrial Location', paragraphs: [
        'Transport costs sort land use outward from market centers. Johann von Thünen’s *bid-rent* logic placed perishable dairy close to town and bulky timber or ranching on distant cheap land. Alfred Weber extended this to factories: weight-losing ore smelters sit near mines, while weight-gaining bottling plants locate near consumers.'
      ], keyPoints: [
        { term: 'Bid-Rent Curve', detail: 'Decline in land rent willingness as distance from a central market increases.' },
        { term: 'Central Place Theory', detail: 'Model explaining nested hexagonal spacing of towns serving retail and service hierarchies.' },
      ] },
      { id: 'christaller-hex', title: 'Threshold, Range, and Hexagonal Grids', paragraphs: [
        'Walter Christaller derived optimal market regions from two bounds: *threshold* (minimum population sustaining a business) and *range* (maximum distance buyers will travel). Packed circles leave dead gaps, so equal-access plains tessellate into *hexagons*—nesting hamlets, market towns, and major cities inside $K=3, 4,$ or $7$ administrative hierarchies.'
      ], keyPoints: [
        { term: 'Threshold', detail: 'Smallest customer base or revenue needed for a specialized service to stay viable.' },
        { term: 'Range', detail: 'Maximum travel distance customers willingly cross to purchase a given good.' },
      ] },
      { id: 'cluster-table', title: 'Classic Location Models', paragraphs: [
        'Real topography, highways, and digital platforms warp pure geometry—yet underlying cost trade-offs persist.'
      ], comparison: { heading: 'Spatial Location Models', columns: ['Model', 'Dominant Force', 'Resulting Pattern'], rows: [['Von Thünen', 'Transport & perishability', 'Concentric agricultural rings'], ['Weber', 'Input vs. product weight', 'Resource- or market-oriented plant'], ['Christaller', 'Threshold & range', 'Nested hexagonal city hierarchy']] } },
    ],
    thinkers: [
      { name: 'Johann von Thünen', years: '1783–1850', contribution: 'Pioneered land-rent gradients around an isolated agricultural market.' },
      { name: 'Walter Christaller', years: '1893–1969', contribution: 'Derived nested hexagonal urban service hierarchies in Central Place Theory.' },
    ],
    coreTerms: ['Central Place Theory', 'Bid-Rent Curve', 'Threshold', 'Range', 'Core–Periphery', 'Weight-Losing Industry'],
    takeaways: ['High-order services (opera, neurosurgery) need huge thresholds and cluster in top-tier cities.', 'Hexagons tile a uniform plain completely without circular gaps or overlap.', 'Modern e-commerce expands physical range while keeping warehousing pinned to freight junctions.'],
  },
  {
    id: 'geo-10', number: '10', slug: 'urban-studies-agglomeration-housing', part: 'Human, Economic & Urban Geography', domain: 'Urban Studies',
    title: 'Urban Studies, Agglomeration & Housing',
    subtitle: 'Agglomeration economies, sharing–matching–learning, Zipf’s rank-size rule, urban density gradients, and housing affordability.',
    summary: 'Why cities supercharge productivity and innovation—and why land scarcity drives housing booms and displacement.',
    readTime: '7 min read', relatedModel: 'urban-density',
    sections: [
      { id: 'agglomeration', title: 'Agglomeration Economies and Scaling', paragraphs: [
        'Firms and workers pay steep urban rents because density unlocks *agglomeration economies*: *sharing* lumpy infrastructure and suppliers, deeper *matching* between specialized skills and employers, and faster face-to-face *learning*. Empirically, city sizes often mirror *Zipf’s rank-size rule*, where rank $r$ has population $P_r \\approx P_1 / r$.'
      ], keyPoints: [
        { term: 'Agglomeration Economies', detail: 'Productivity gains achieved when firms and skilled workers cluster densely together.' },
        { term: 'Rank-Size Rule', detail: 'Empirical regularity linking a city’s population inversely to its national size rank.' },
      ] },
      { id: 'housing-supply', title: 'Density Gradients and Housing Economics', paragraphs: [
        'Clark’s density curve decays exponentially from the central business district: $D(r) = D_0 e^{-\\gamma r}$. When zoning caps building height inside high-demand job cores, soaring demand converts directly into higher prices rather than more homes—fueling sprawl, long commutes, and *gentrification* pressure in adjacent lower-rent neighborhoods.'
      ], keyPoints: [
        { term: 'Density Gradient', detail: 'Rate at which residential or employment density falls outward from the urban core.' },
        { term: 'Primate City', detail: 'Dominant metropolis vastly larger than the second-ranked city in its country.' },
      ] },
      { id: 'urban-tradeoffs', title: 'Forces Shaping Urban Form', paragraphs: [
        'Every metropolis balances productivity gains against congestion, land costs, and equitable housing access.'
      ], comparison: { heading: 'Core Urban Trade-Offs', columns: ['Dimension', 'High-Density Core', 'Low-Density Sprawl'], rows: [['Carbon & Land', 'Low per-capita energy use', 'High car VMT & habitat loss'], ['Housing Cost', 'High land price; tall stock', 'Cheap land; high transport cost'], ['Productivity', 'Thick labor matching', 'Fragmented labor sheds']] } },
    ],
    thinkers: [
      { name: 'Jane Jacobs', years: '1916–2006', contribution: 'Defended mixed-use walkable blocks, short streets, and spontaneous urban vitality.' },
      { name: 'Edward Glaeser', years: '1967–Present', contribution: 'Quantified urban agglomeration, human-capital spillovers, and zoning-driven affordability.' },
    ],
    coreTerms: ['Agglomeration Economies', 'Rank-Size Rule', 'Density Gradient', 'Primate City', 'Gentrification', 'Inclusionary Zoning'],
    takeaways: ['Cities are labor-matching and idea-diffusion engines worth the high cost of land.', 'Restricting supply inside productive cores pushes costs onto both renters and regional commutes.', 'Adding homes alongside tenant stability policies softens displacement more durably than freezes alone.'],
  },
  {
    id: 'geo-11', number: '11', slug: 'urban-planning-transit-municipal-infrastructure', part: 'Human, Economic & Urban Geography', domain: 'Urban Planning',
    title: 'Urban Planning, Transit & Municipal Infrastructure',
    subtitle: 'Euclidean vs. form-based zoning, geometry of transport modes, transit-oriented development, water/sewer grids, and complete streets.',
    summary: 'How zoning codes, transit geometry, and unseen utility networks determine whether a city works smoothly for millions.',
    readTime: '7 min read',
    sections: [
      { id: 'zoning-codes', title: 'Zoning Codes and Land-Use Design', paragraphs: [
        'Twentieth-century *Euclidean zoning* segregated homes, shops, and offices into single-use pods, cementing car dependency. Modern *form-based codes* and *Transit-Oriented Development (TOD)* regulate building massing, street frontage, and mixed uses while anchoring dense apartments within a 10-minute walk of rail or rapid bus corridors.'
      ], keyPoints: [
        { term: 'Euclidean Zoning', detail: 'Rigid separation of residential, commercial, and industrial uses into isolated zones.' },
        { term: 'Transit-Oriented Development', detail: 'Compact mixed-use growth concentrated around high-capacity rail or BRT stations.' },
      ] },
      { id: 'geometry-transit', title: 'The Geometry of Street Capacity', paragraphs: [
        'Urban streets face hard spatial physics: a single 3.5-meter lane carries roughly $1{,}800$ solo-driver cars per hour, compared to $7{,}500$ cyclists, $9{,}000+$ BRT passengers, or $30{,}000+$ heavy rail riders. *Induced demand* shows widening urban freeways refills peak congestion swiftly by shifting trips from transit and off-peak hours.'
      ], keyPoints: [
        { term: 'Induced Demand', detail: 'Feedback where added road capacity draws extra driving, eroding expected congestion relief.' },
        { term: 'Complete Streets', detail: 'Roadway design safely allocating space across pedestrians, cyclists, transit, and freight.' },
      ] },
      { id: 'infra-table', title: 'Invisible Municipal Backbone', paragraphs: [
        'Density stays healthy and affordable only when subsurface utilities scale in lockstep with surface zoning.'
      ], comparison: { heading: 'Municipal Infrastructure Systems', columns: ['System', 'Peak Challenge', 'Modern Resilience Tool'], rows: [['Stormwater', 'Impervious-surface flash floods', 'Bioswales & sponge-city parks'], ['Water & Sewer', 'Aging pipe breaks & load', 'Metered zoning & greywater'], ['Public Transit', 'Last-mile feeder gaps', 'Dedicated lanes & bike docks']] } },
    ],
    thinkers: [
      { name: 'Ebenezer Howard', years: '1850–1928', contribution: 'Envisioned transit-linked Garden Cities balancing civic density with greenbelts.' },
      { name: 'Jan Gehl', years: '1936–Present', contribution: 'Measured public-space seating, walking, and human-scale urban design worldwide.' },
    ],
    coreTerms: ['Euclidean Zoning', 'Transit-Oriented Development', 'Induced Demand', 'Complete Streets', 'Form-Based Code', 'Sponge City'],
    takeaways: ['Land use and transport are twins—rail fails without dense stations, and density stalls without transit.', 'Street space is fixed; moving more people requires higher-occupancy modes rather than wider lanes.', 'Low-density sprawl carries steep per-capita maintenance debt for pipes, wires, and asphalt.'],
  },
  {
    id: 'geo-12', number: '12', slug: 'political-geography-geopolitics-environmental-justice', part: 'Human, Economic & Urban Geography', domain: 'Political Geography',
    title: 'Political Geography, Geopolitics & Environmental Justice',
    subtitle: 'Territoriality, boundary shapes, Mackinder & Spykman geopolitics, maritime EEZs, climate risk, and environmental justice.',
    summary: 'How territory, strategic chokepoints, and unequal exposure to environmental hazards divide power across space.',
    readTime: '7 min read',
    sections: [
      { id: 'borders-geopolitics', title: 'Borders, Maritime Zones, and Chokepoints', paragraphs: [
        'Political geography studies *territoriality*—delimiting space to control people and resources. Historic borders follow rivers, mountains, or arbitrary straight *geometric lines* drawn during imperial partitions. At sea, UNCLOS grants coastal states a $12$-nautical-mile territorial sea and a $200$-nm *Exclusive Economic Zone (EEZ)* for fish, energy, and seabed rights, making straits like Malacca, Hormuz, and Suez strategic chokepoints.'
      ], keyPoints: [
        { term: 'Exclusive Economic Zone', detail: '200-nautical-mile coastal maritime zone conferring resource and energy rights.' },
        { term: 'Chokepoint', detail: 'Narrow strait or canal channeling disproportionate global trade, fuel, or naval traffic.' },
      ] },
      { id: 'env-justice', title: 'Geopolitics and Environmental Justice', paragraphs: [
        'Classic thinkers debated land power (Mackinder’s Heartland) versus coastal Rimland (Spykman). Today, *environmental justice* maps who bears pollution, urban heat islands, and flood exposure—showing highways, landfills, and refineries disproportionately cluster inside lower-income and marginalized districts.'
      ], keyPoints: [
        { term: 'Environmental Justice', detail: 'Fair spatial distribution of environmental burdens, hazards, and green amenities across groups.' },
        { term: 'Urban Heat Island', detail: 'Elevated city temperatures driven by dark asphalt, lost canopy, and waste heat.' },
      ] },
      { id: 'border-types', title: 'Border Classifications & Effects', paragraphs: [
        'How a border was drawn still shapes trade friction, insurgency risk, and regional cooperation decades later.'
      ], comparison: { heading: 'Boundary Typology', columns: ['Type', 'Origin', 'Geographic Consequence'], rows: [['Antecedent', 'Pre-settlement', 'Communities grow around it'], ['Superimposed', 'External imposition', 'Splits ethnic or basin ties'], ['Maritime EEZ', 'UNCLOS law', 'Overlapping island & shelf claims']] } },
    ],
    thinkers: [
      { name: 'Halford Mackinder', years: '1861–1947', contribution: 'Articulated Heartland geopolitics emphasizing Eurasian continental transport corridors.' },
      { name: 'Robert Bullard', years: '1946–Present', contribution: 'Pioneered empirical research documenting inequitable siting of industrial hazards.' },
    ],
    coreTerms: ['Exclusive Economic Zone', 'Chokepoint', 'Environmental Justice', 'Urban Heat Island', 'Territoriality', 'Superimposed Border'],
    takeaways: ['Physical geography—straits, mountain passes, deep ports—constrains strategy across centuries.', 'Superimposed geometric borders frequently decouple nations from watersheds and kin groups.', 'Environmental hazards reflect spatial zoning power as much as raw physical terrain.'],
  },
];
