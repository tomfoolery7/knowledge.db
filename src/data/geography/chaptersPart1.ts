import type { Chapter } from '../types';

export const GEOGRAPHY_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'geo-01', number: '01', slug: 'thinking-spatially-scale-place-autocorrelation', part: 'Earth, Maps & Spatial Tools', domain: 'Spatial Thinking',
    title: 'Thinking Spatially: Scale, Place & Spatial Autocorrelation',
    subtitle: 'Tobler’s First Law, Moran’s I, the Modifiable Areal Unit Problem, absolute vs. relative space, and geographic scale.',
    summary: 'How geographers treat location, distance, and scale as active causal variables rather than passive backdrops.',
    readTime: '7 min read',
    sections: [
      { id: 'tobler-law', title: 'Tobler’s Law and Spatial Autocorrelation', paragraphs: [
        'Waldo Tobler’s First Law of Geography states that everything is related to everything else, but near things are more related than distant things. *Spatial autocorrelation* violates the independent-observations assumption of classic statistics because income, soil pH, disease, and rainfall cluster geographically.',
        'Geographers measure global clustering with Moran’s $I$, comparing adjacent deviations against overall variance: $$I = \\frac{N}{W}\\frac{\\sum_{i}\\sum_{j} w_{ij}(x_i - \\bar{x})(x_j - \\bar{x})}{\\sum_{i}(x_i - \\bar{x})^2}$$ Values near $+1$ indicate clustering, $0$ indicates randomness, and $-1$ indicates checkerboard dispersion.'
      ], keyPoints: [
        { term: 'Spatial Autocorrelation', detail: 'Systematic correlation between a variable’s values at nearby geographic locations.' },
        { term: 'Distance Decay', detail: 'Decline in interaction, trade, or influence as separation between places grows.' },
      ] },
      { id: 'scale-maup', title: 'Scale, Place, and the MAUP', paragraphs: [
        'Patterns visible at a neighborhood block often reverse at a metropolitan or national scale. The *Modifiable Areal Unit Problem (MAUP)* shows that redrawing boundary polygons or changing aggregation size alters correlations even when underlying individual data stay identical.',
        'Meanwhile *site* describes internal physical traits (elevation, harbor depth), whereas *situation* describes connectivity relative to surrounding places.'
      ], keyPoints: [
        { term: 'MAUP', detail: 'Statistical bias created when point data are aggregated into arbitrary zones or scales.' },
        { term: 'Site vs. Situation', detail: 'Local physical attributes versus strategic position within wider networks.' },
      ] },
      { id: 'space-matrix', title: 'Dimensions of Spatial Analysis', paragraphs: [
        'Geography pairs quantitative geometry with lived meaning across three distinct conceptions of space.'
      ], comparison: { heading: 'Three Views of Space', columns: ['View', 'Focus', 'Typical Measure'], rows: [['Absolute Space', 'Fixed coordinates', 'Latitude, longitude, meters'], ['Relative Space', 'Travel & friction', 'Minutes, freight cost, topology'], ['Place', 'Lived meaning', 'Identity, memory, vernacular']] } },
    ],
    thinkers: [
      { name: 'Waldo Tobler', years: '1930–2018', contribution: 'Formulated the First Law of Geography and pioneered analytical cartography.' },
      { name: 'Yi-Fu Tuan', years: '1930–2022', contribution: 'Distinguished abstract geometric space from human-centered lived place.' },
    ],
    coreTerms: ['Spatial Autocorrelation', 'Distance Decay', 'MAUP', 'Site vs. Situation', 'Geographic Scale', 'Place'],
    takeaways: ['Nearby observations are rarely statistically independent—spatial models must account for clustering.', 'Always test conclusions across multiple boundary scales to guard against MAUP distortion.', 'Location acts through both internal site endowments and external relational situation.'],
  },
  {
    id: 'geo-02', number: '02', slug: 'physical-geography-landforms-soils-biomes', part: 'Earth, Maps & Spatial Tools', domain: 'Physical Geography',
    title: 'Physical Geography: Landforms, Soils & Biomes',
    subtitle: 'Tectonic relief, weathering, fluvial erosion, soil horizons, pedogenesis, and global biome distribution.',
    summary: 'How internal tectonic uplift and external erosion sculpt the terrain, soils, and living ecosystems of Earth.',
    readTime: '7 min read',
    sections: [
      { id: 'landform-processes', title: 'Endogenic Uplift and Exogenic Sculpting', paragraphs: [
        'Landforms reflect a dynamic contest between *endogenic* forces (plate tectonics, volcanism, folding) that build relief and *exogenic* forces (weathering, rivers, glaciers, wind) that plane it down. Fluvial valleys carve sharp V-shapes; alpine glaciers gouge broad U-shaped troughs.'
      ], keyPoints: [
        { term: 'Geomorphology', detail: 'Study of landform origins, surface processes, and terrain evolution over time.' },
        { term: 'Fluvial Erosion', detail: 'Sediment transport and valley carving driven by running river water.' },
      ] },
      { id: 'soil-horizons', title: 'Soil Formation and Profiles', paragraphs: [
        'Hans Jenny summarized *pedogenesis* through five factors: climate, organisms, relief, parent material, and time ($S = f(cl, o, r, p, t)$). Over centuries, soils stratify into vertical *horizons*: organic $O$, mineral-rich topsoil $A$, leached $E$, accumulated subsoil $B$, and weathered parent rock $C$.'
      ], keyPoints: [
        { term: 'Soil Horizon', detail: 'Distinct horizontal layer inside a vertical soil profile differing in texture and chemistry.' },
        { term: 'Alluvium', detail: 'Nutrient-rich silt, sand, and clay deposited by flooding rivers on floodplains.' },
      ] },
      { id: 'biomes-table', title: 'Major Terrestrial Biomes', paragraphs: [
        'Temperature and annual precipitation jointly govern global vegetation structure across latitude and altitude.'
      ], comparison: { heading: 'Climate–Biome Matrix', columns: ['Biome', 'Moisture / Temp', 'Typical Soil & Flora'], rows: [['Tropical Rainforest', 'Hot, wet year-round', 'Thin leached soils, layered canopy'], ['Temperate Steppe', 'Warm–cold, semiarid', 'Deep fertile mollisol grasslands'], ['Boreal Taiga', 'Cold, moderate snow', 'Acidic podzols, conifer forest'], ['Subtropical Desert', 'Hot, arid', 'Shallow mineralized soils, xerophytes']] } },
    ],
    thinkers: [
      { name: 'Alexander von Humboldt', years: '1769–1859', contribution: 'Mapped isothermal belts and vertical elevation zones uniting climate and flora.' },
      { name: 'Hans Jenny', years: '1899–1992', contribution: 'Codified the five-factor equation governing global soil formation.' },
    ],
    coreTerms: ['Geomorphology', 'Fluvial Erosion', 'Soil Horizon', 'Alluvium', 'Biome', 'Rain Shadow'],
    takeaways: ['Every terrain is a transient balance between tectonic uplift and erosive denudation.', 'Soil fertility depends on parent rock, humus retention, and leaching rates—not lushness of canopy.', 'Rain shadows and ocean currents shift biome belts sharply off pure latitude lines.'],
  },
  {
    id: 'geo-03', number: '03', slug: 'climate-zones-watersheds-bioregions', part: 'Earth, Maps & Spatial Tools', domain: 'Climate & Hydrology',
    title: 'Climate Zones, Watersheds & Bioregions',
    subtitle: 'Köppen climate classification, Hadley circulation, drainage basins, river orders, and ecological bioregions.',
    summary: 'How atmospheric circulation and hydrological divides carve the planet into coherent climatic and living regions.',
    readTime: '7 min read',
    sections: [
      { id: 'koppen-zones', title: 'Köppen Classification and Circulation Belts', paragraphs: [
        'Wladimir Köppen classified Earth’s climates using temperature and seasonal precipitation thresholds matching vegetation: tropical ($A$), arid ($B$), temperate ($C$), continental ($D$), and polar ($E$). Planetary *Hadley cells* lift moist air at the equator—fueling rainforests—and drop dry air around $30^\\circ$ latitude, creating major desert belts.'
      ], keyPoints: [
        { term: 'Köppen Classification', detail: 'Empirical climate system grouping regions by temperature and precipitation seasonality.' },
        { term: 'Hadley Cell', detail: 'Tropical atmospheric overturning loop driving equatorial rain and subtropical deserts.' },
      ] },
      { id: 'watersheds-basins', title: 'Watersheds and Drainage Networks', paragraphs: [
        'A *watershed* (drainage basin) captures every drop of precipitation draining toward one shared outlet, bounded by topographic ridges called *divides*. Hydrologists rank tributaries by stream order, linking upstream deforestation or paving directly to downstream flood peaks and sediment loads.'
      ], keyPoints: [
        { term: 'Watershed', detail: 'Land area draining surface runoff and groundwater toward a single river mouth or basin.' },
        { term: 'Bioregion', detail: 'Ecologically coherent territory defined by shared hydrology, soils, and species—not borders.' },
      ] },
      { id: 'koppen-summary', title: 'Key Hydroclimatic Controls', paragraphs: [
        'Continentality, elevation, and ocean currents modify zonal solar heating into sharply distinct regional regimes.'
      ], comparison: { heading: 'Regional Climate Modifiers', columns: ['Control', 'Physical Mechanism', 'Geographic Example'], rows: [['Continentality', 'Low heat capacity of land', 'Central Asia wide annual swings'], ['Warm Current', 'Poleward latent & sensible heat', 'Western Europe mild winters'], ['Monsoon', 'Seasonal land–sea pressure flip', 'South Asian summer rains']] } },
    ],
    thinkers: [
      { name: 'Wladimir Köppen', years: '1846–1940', contribution: 'Created the enduring empirical classification of global climate zones.' },
      { name: 'John Wesley Powell', years: '1834–1902', contribution: 'Advocated organizing western governance around river watersheds instead of straight grids.' },
    ],
    coreTerms: ['Köppen Classification', 'Hadley Cell', 'Watershed', 'Bioregion', 'Continentality', 'Orographic Lift'],
    takeaways: ['Subtropical deserts sit directly beneath the sinking dry limbs of Hadley circulation.', 'Watersheds ignore political boundaries, making upstream–downstream coordination essential.', 'Bioregional planning aligns infrastructure and water law with actual ecological carrying capacity.'],
  },
  {
    id: 'geo-04', number: '04', slug: 'cartography-map-projections-visual-design', part: 'Earth, Maps & Spatial Tools', domain: 'Cartography',
    title: 'Cartography, Map Projections & Visual Design',
    subtitle: 'Gaussian curvature, conformal vs. equal-area projections, Mercator distortion, thematic choropleths, and generalization.',
    summary: 'Every flat map lies somewhere—cartography chooses which truths to preserve and how to make spatial data honest.',
    readTime: '7 min read', relatedModel: 'projection-tradeoff',
    sections: [
      { id: 'projection-math', title: 'The Impossibility of a Perfect Flat Map', paragraphs: [
        'Gauss’s *Theorema Egregium* proves a curved sphere cannot be flattened onto a plane without distorting at least one property: area, angle/shape, distance, or direction. *Conformal* projections (Mercator) preserve local angles for compass navigation but wildly inflate polar areas ($\\sec^2\\phi$ aerial scale distortion). *Equal-area* projections (Gall–Peters, Equal Earth) preserve true landmass ratios while shearing shapes.'
      ], keyPoints: [
        { term: 'Conformal Projection', detail: 'Map preserving local angles and shapes while severely distorting high-latitude area.' },
        { term: 'Equal-Area Projection', detail: 'Map preserving true proportional landmass areas at the cost of angular shearing.' },
      ] },
      { id: 'thematic-design', title: 'Thematic Mapping and Generalization', paragraphs: [
        'Thematic *choropleth maps* color polygons by intensity—and must always normalize raw counts by area or population (density or rate) to avoid turning into disguised population maps. Cartographic *generalization* simplifies coastlines, aggregates symbols, and establishes visual hierarchy so legibility serves inquiry rather than clutter.'
      ], keyPoints: [
        { term: 'Choropleth Map', detail: 'Shaded-polygon thematic map best reserved for normalized rates or densities.' },
        { term: 'Generalization', detail: 'Deliberate simplification and selection of features to keep maps readable at smaller scales.' },
      ] },
      { id: 'proj-comparison', title: 'Classic Projection Trade-Offs', paragraphs: [
        'Selecting a projection means matching geometric fidelity directly to the map’s analytic purpose.'
      ], comparison: { heading: 'Projection Family Matrix', columns: ['Projection', 'Preserves', 'Best Analytic Use'], rows: [['Mercator', 'Angles & rhumb lines', 'Web tiles, maritime navigation'], ['Equal Earth', 'True area ratios', 'Global demographic & land comparisons'], ['Robinson', 'Compromise aesthetics', 'General world reference atlases']] } },
    ],
    thinkers: [
      { name: 'Gerardus Mercator', years: '1512–1594', contribution: 'Engineered the conformal cylindrical projection making constant-bearing sailing straight lines.' },
      { name: 'Arthur Robinson', years: '1915–2004', contribution: 'Modernized thematic map design and created the balanced Robinson compromise projection.' },
    ],
    coreTerms: ['Conformal Projection', 'Equal-Area Projection', 'Tissot Indicatrix', 'Choropleth Map', 'Generalization', 'Compromise Projection'],
    takeaways: ['No flat projection can preserve both true area and true shape simultaneously.', 'Never shade raw totals in a choropleth—always map rates, shares, or densities.', 'The *Tissot indicatrix* exposes hidden scale and shear distortion directly on the grid.'],
  },
  {
    id: 'geo-05', number: '05', slug: 'gis-remote-sensing-geospatial-analysis', part: 'Earth, Maps & Spatial Tools', domain: 'Geospatial Science',
    title: 'GIS, Remote Sensing & Geospatial Analysis',
    subtitle: 'Vector vs. raster data models, coordinate reference systems, NDVI spectral indices, LiDAR, and overlay modeling.',
    summary: 'How layered digital representations and satellite sensors turn Earth’s surface into computable intelligence.',
    readTime: '7 min read',
    sections: [
      { id: 'vector-raster', title: 'Vector Layers, Raster Grids, and CRS', paragraphs: [
        'Geographic Information Systems (GIS) organize reality into stacked layers referenced to a shared *Coordinate Reference System (CRS)* and datum (e.g., WGS84). *Vector* layers represent discrete points, lines, and polygons (hydrants, roads, parcels); *raster* layers store continuous gridded values (elevation, rainfall, satellite reflectance).'
      ], keyPoints: [
        { term: 'Vector vs. Raster', detail: 'Discrete geometric objects versus continuous cell matrices for spatial data storage.' },
        { term: 'Coordinate Reference System', detail: 'Mathematical datum and projection aligning multi-source map layers accurately.' },
      ] },
      { id: 'remote-sensing', title: 'Spectral Remote Sensing and LiDAR', paragraphs: [
        'Satellites capture reflected energy across visible, near-infrared (NIR), and thermal bands. Because chlorophyll absorbs red light and strongly reflects NIR, the *Normalized Difference Vegetation Index* tracks crop health and deforestation: $$\\text{NDVI} = \\frac{\\text{NIR} - \\text{Red}}{\\text{NIR} + \\text{Red}}$$ Active *LiDAR* pulses laser light to measure bare-earth elevation beneath dense forest canopy.'
      ], keyPoints: [
        { term: 'NDVI', detail: 'Normalized ratio comparing near-infrared and red reflectance to quantify live vegetation.' },
        { term: 'LiDAR', detail: 'Active laser ranging producing centimeter-resolution 3D surface and canopy point clouds.' },
      ] },
      { id: 'gis-ops', title: 'Core Geospatial Operations', paragraphs: [
        'Combining spatial overlays, proximity buffers, and terrain derivatives answers multi-criteria site problems.'
      ], comparison: { heading: 'Analytical Workflow Tools', columns: ['Operation', 'Input Type', 'Example Output'], rows: [['Buffer & Overlay', 'Vector polygons/lines', 'Flood-exposed homes within 500 m'], ['Map Algebra', 'Aligned rasters', 'Suitability index score per cell'], ['Network Analysis', 'Directed graph', '15-minute ambulance catch zone']] } },
    ],
    thinkers: [
      { name: 'Roger Tomlinson', years: '1933–2014', contribution: 'Coined “GIS” and led the Canada Geographic Information System in the 1960s.' },
      { name: 'Ian McHarg', years: '1920–2001', contribution: 'Pioneered transparent overlay mapping of soils, hydrology, and habitats in Design with Nature.' },
    ],
    coreTerms: ['Vector vs. Raster', 'Coordinate Reference System', 'NDVI', 'LiDAR', 'Map Algebra', 'Spatial Join'],
    takeaways: ['Mismatched datums or CRS silently misalign overlays by tens or hundreds of meters.', 'Vector suits sharp legal boundaries; raster excels at continuous physical fields.', 'Multispectral satellite indices let researchers monitor ecological change uniformly worldwide.'],
  },
  {
    id: 'geo-06', number: '06', slug: 'population-geography-demography-transition', part: 'Earth, Maps & Spatial Tools', domain: 'Demography',
    title: 'Population Geography, Demography & The Demographic Transition',
    subtitle: 'Crude birth and death rates, age-sex pyramids, total fertility rate, dependency ratios, and the five transition stages.',
    summary: 'How falling mortality and then falling fertility reshape every society’s age structure, economy, and growth arc.',
    readTime: '7 min read', relatedModel: 'demographic-transition',
    sections: [
      { id: 'vital-rates', title: 'Vital Rates, Fertility, and Population Momentum', paragraphs: [
        'Natural population change equals crude birth rate minus crude death rate (CBR $-$ CDR). Demographers track *Total Fertility Rate (TFR)*—average births per woman across her lifetime—with replacement near $2.1$ in low-mortality nations. *Population momentum* keeps headcount rising for decades even after fertility hits replacement whenever large youth cohorts enter childbearing age.'
      ], keyPoints: [
        { term: 'Total Fertility Rate', detail: 'Synthetic cohort estimate of average lifetime births per woman at current age rates.' },
        { term: 'Population Momentum', detail: 'Continued growth after replacement fertility caused by a young historical age pyramid.' },
      ] },
      { id: 'dtm-stages', title: 'The Demographic Transition Model (DTM)', paragraphs: [
        'Across industrializing history, sanitation and antibiotics drop mortality rapidly in Stage 2 while birth rates stay high, triggering explosive growth. Female education, urbanization, lower child mortality, and contraception later lower fertility in Stage 3 toward low-stationary equilibrium in Stage 4—and below-replacement aging in Stage 5.'
      ], keyPoints: [
        { term: 'Demographic Transition', detail: 'Shift from high birth/death equilibrium to low birth/death equilibrium during development.' },
        { term: 'Dependency Ratio', detail: 'Non-working young and elderly population divided by the working-age cohort.' },
      ] },
      { id: 'dtm-matrix', title: 'Five Stages of Transition', paragraphs: [
        'Each stage produces a distinctive population pyramid shape with sharply different infrastructure demands.'
      ], comparison: { heading: 'Demographic Stage Summary', columns: ['Stage', 'Birth / Death Rates', 'Pyramid Shape & Driver'], rows: [['Stage 1–2', 'High CBR, falling CDR', 'Broad triangle; sanitation boom'], ['Stage 3', 'Falling CBR, low CDR', 'Narrowing base; urbanization'], ['Stage 4–5', 'Low or sub-replacement', 'Column or inverted; rapid aging']] } },
    ],
    thinkers: [
      { name: 'Warren Thompson', years: '1887–1973', contribution: 'Identified the recurring sequence from high-growth transition to low-fertility stabilization.' },
      { name: 'Hans Rosling', years: '1948–2017', contribution: 'Demonstrated global convergence in child survival and fertility across continents.' },
    ],
    coreTerms: ['Total Fertility Rate', 'Population Momentum', 'Demographic Transition', 'Dependency Ratio', 'Demographic Dividend', 'Carrying Capacity'],
    takeaways: ['Mortality falls first; fertility follows roughly one to two generations later.', 'A temporary low dependency ratio creates a “demographic dividend” boosting savings and output.', 'Aging societies shift pressure from schools toward pensions, healthcare, and migration policy.'],
  },
];
