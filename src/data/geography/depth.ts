import type { ChapterDepthMap } from '../depthHelper';

export const GEOGRAPHY_DEPTH: ChapterDepthMap = {
  'geo-01': {
    2: [
      'Geographers systematically pair idiographic analysis (explaining what makes a specific place, watershed, or borderland historically unique) with nomothetic modeling (identifying generalizable spatial laws such as distance decay, rank-size distributions, and diffusion curves). Both lenses require explicit scale awareness: processes driving residential segregation at the city-block scale (school catchments, transit stops) differ sharply from macro-economic drivers operating across metropolitan labor markets.',
    ],
  },
  'geo-02': {
    0: [
      'Landscape evolution reflects continuous dynamic equilibrium between endogenic forces (tectonic uplift, volcanism, faulting) and exogenic denudation (chemical hydrolysis, freeze–thaw wedging, glacial abrasion, fluvial incision, and aeolian transport). William Morris Davis’s older notion of uniform peneplanation has been replaced by tectonic geomorphology, showing that climate rainfall intensity, bedrock erodibility, and uplift rate co-evolve to set steady-state mountain slope steepness.',
    ],
    1: [
      'Jenny’s soil-forming state factor model expresses soil genesis as $S = f(cl, o, r, p, t)$: climate, organisms, relief (topography), parent material, and time. Over millennia, vertical translocation leaches clays, iron, and organic acids from A/E topsoil horizons down into dense B subsoils—explaining why tropical oxisols are heavily weathered and nutrient-poor (storing fertility inside living biomass rather than deep humus) whereas temperate grassland mollisols accumulate deep, fertile organic horizons.',
    ],
  },
  'geo-03': {
    0: [
      'Global climate belts track the three-cell meridional circulation: intense equatorial insolation drives moist rising air inside the Intertropical Convergence Zone (ITCZ), creating tropical rainforests; descending dry air near $30^\\circ$ latitude anchors subtropical desert belts (Sahara, Arabian, Atacama, Outback); and mid-latitude polar fronts generate migratory baroclinic cyclones delivering variable seasonal precipitation.',
    ],
    1: [
      'Drainage basins organize as nested, fractal branching networks governed by topographic divides (watersheds). Stream discharge scales nonlinearly with storm runoff and land cover: replacing permeable forest soils with impervious asphalt sharply reduces infiltration, shrinks lag time between peak rainfall and peak flood crest, and raises downstream flood frequency—directly linking upland land-use zoning to lowland disaster risk.',
    ],
  },
  'geo-04': {
    0: [
      'Gauss’s Theorema Egregium proves mathematically that a sphere (positive Gaussian curvature) cannot be flattened onto a plane (zero curvature) without tearing or distorting metric properties. Every map projection therefore chooses a distortion budget: conformal projections (Mercator) preserve local angles and compass bearings while grossly inflating high-latitude areas; equal-area projections (Mollweide, Equal Earth) preserve true surface proportions while shearing shapes near edges; equidistant projections maintain true distances from selected reference points.',
    ],
    1: [
      'Cartographic generalization—simplifying coastlines, aggregating small polygons, displacing overlapping labels, and selecting choropleth class breaks—is an unavoidable editorial decision. Normalizing counts by area or population density is essential on choropleth maps: plotting raw totals (e.g., total voters or total cases) visually over-weights large or densely populated polygons, effectively turning the map into an accidental proxy for population size.',
    ],
  },
  'geo-05': {
    0: [
      'Spatial joins, buffering, overlay analysis, and network routing fail silently when layers carry mismatched Coordinate Reference Systems (CRS)—mixing geographic coordinates (latitude/longitude in degrees on WGS84) with projected metric coordinates (meters on UTM or Web Mercator). Distinguishing a datum (the ellipsoidal model of Earth’s irregular geoid) from a projection (the planar flattening math) prevents systematic meter-to-kilometer positioning offsets across satellite and survey datasets.',
    ],
    1: [
      'Passive multispectral sensors detect reflected sunlight across visible and near-infrared (NIR) bands: healthy chlorophyll absorbs red light strongly while leaf mesophyll scatters NIR intensely, enabling vegetation indices such as $\\text{NDVI} = (\\text{NIR} - \\text{Red})/(\\text{NIR} + \\text{Red})$. Active sensors—radar (InSAR detecting millimeter-scale ground subsidence through clouds) and LiDAR (measuring pulse return times to map bare-earth elevation beneath dense canopy)—operate independent of daylight.',
    ],
  },
  'geo-06': {
    0: [
      'Population momentum explains why national populations continue expanding for decades even after the total fertility rate (TFR) drops below the replacement threshold of roughly $2.1$ children per woman: when a large youthful cohort born during an earlier high-fertility phase enters reproductive age, annual births exceed deaths simply because the denominator of young parents dwarfs the older mortality cohort.',
    ],
    1: [
      'The Demographic Transition Model links declining mortality (clean water, antibiotics, vaccines, agricultural stability) followed after a lag by declining fertility (female schooling, urbanization, contraception, lower child mortality, pension security). Between those two curves sits the “demographic dividend”—a temporary multi-decade window when dependency ratios fall sharply, expanding savings and labor-force growth before populations age into Stage 5.',
    ],
  },
  'geo-07': {
    0: [
      'Spatial gravity models predict bilateral migration flows roughly proportionally to origin and destination population masses divided by distance raised to a friction exponent: $M_{ij} = k \\cdot (P_i P_j)/d_{ij}^\\beta$. Actual flows diverge systematically from pure gravity because of chain migration—pioneer migrants lower housing, job-search, and legal friction for relatives and hometown peers—creating durable corridor networks rather than uniform geographic dispersion.',
    ],
    1: [
      'Remittances sent home by diaspora workers often exceed official foreign aid and prove counter-cyclical, cushioning households during domestic recessions or extreme weather. Border studies distinguish antecedent borders (drawn prior to dense settlement), subsequent borders (evolving with cultural landscapes), and superimposed borders (drawn externally without regard to living ethnic or ecological territories, frequently generating enduring sovereignty disputes and fragmented grazing routes).',
    ],
  },
  'geo-08': {
    0: [
      'Carl Sauer’s cultural landscape framework reads built environments—field enclosures, street grids, porch orientations, places of worship, and abandoned industrial corridors—as palimpsests where successive generations overwrite earlier material traces without fully erasing them. Toponyms (place names) preserve linguistic strata, recording colonial transitions, indigenous ecological descriptions, and religious histories long after original speakers disappear.',
    ],
    1: [
      'Diffusion geographers separate relocation diffusion (ideas traveling with migrating people) from expansion diffusion: contagious spread (neighbor-to-neighbor like rumors or disease), hierarchical spread (leaping down urban rank tiers from global capitals to regional towns before rural areas), and stimulus diffusion (an underlying concept adapted locally, as when global fast-food chains localize menus around regional dietary norms).',
    ],
  },
  'geo-09': {
    0: [
      'Von Thünen’s agricultural rings predicted land use around an isolated market purely from transport cost per unit weight and perishability: fragile high-rent produce (dairy, market gardens) clusters nearest the city, bulky timber follows, extensive grains occupy intermediate rings, and self-transporting livestock graze farthest out. Alfred Weber generalized this spatial logic to industrial plant location by balancing raw-material weight loss against finished-product delivery cost and agglomeration savings.',
    ],
    1: [
      'Walter Christaller’s Central Place Theory derives an idealized hexagonal lattice of towns from two geometric limits: threshold (the minimum population demand needed to keep a service viable) and range (the maximum distance consumers will travel for it). Low-order frequent goods (bakeries, clinics) form dense tight hexagons; high-order specialized goods (symphonies, neurosurgery, international airports) occupy fewer upper-tier central places nested across larger catchment hexagons.',
    ],
  },
  'geo-10': {
    0: [
      'Urban scaling research shows that socioeconomic outputs—patents, wages, startup density, GDP—tend to scale superlinearly with metropolitan population ($Y \\propto N^{\\beta}$, $\\beta \\approx 1.15$) thanks to dense face-to-face idea matching, thick labor markets, and shared suppliers. Physical infrastructure networks (road length, pipes, electrical cable) scale sublinearly ($\\beta \\approx 0.85$), delivering material efficiency per capita until congestion and housing scarcity erode productivity gains.',
    ],
    1: [
      'The Alonso–Muth–Mills monocentric model predicts declining land prices and building heights outward from a central business district (CBD) as households trade higher commuting costs for cheaper, larger floor area. When strict exclusionary zoning caps allowable floor-area ratios (FAR) in high-productivity metro cores, rising demand cannot add vertical housing supply—capitalizing agglomeration productivity directly into inflated rents, longer commutes, and lower inter-regional mobility.',
    ],
  },
  'geo-11': {
    0: [
      'Euclidean single-use zoning originated to separate noxious heavy factories from residential blocks, yet when expanded to mandate large minimum lot sizes, deep setbacks, and high off-street parking minimums, it enforces car-dependent urban sprawl. Mixed-use form-based codes instead regulate street-wall continuity, daylight access, and active ground-floor frontage, allowing small-scale commerce, transit stations, and varied housing typologies to co-locate safely.',
    ],
    1: [
      'Street capacity is strictly a geometric throughput problem (persons per hour per meter of lane width): private automobiles carry far fewer passengers per square meter of paved lane than dedicated bus rapid transit, protected cycling lanes, or heavy rail. Adding highway lanes often triggers induced demand—temporarily faster speeds attract shifted trips, longer commutes, and auto-oriented sprawl until peak congestion returns near its prior equilibrium.',
    ],
  },
  'geo-12': {
    0: [
      'Under the UN Convention on the Law of the Sea (UNCLOS), coastal states hold full sovereignty over a 12-nautical-mile territorial sea and exclusive resource rights (fishing, offshore wind, oil/gas) inside a 200-nautical-mile Exclusive Economic Zone (EEZ), while maritime chokepoints (Malacca, Hormuz, Bab el-Mandeb, Suez, Panama) concentrate global energy and container flows through narrow sovereign corridors vulnerable to blockade, piracy, or climate disruption.',
    ],
    1: [
      'Environmental justice geography documents systematic spatial correlation between polluting infrastructure (refineries, landfills, freight corridors, legacy smelting sites) and low-income or marginalized communities lacking zoning veto power and political capital. Climate risk compounds these disparities at both urban and global scales: urban heat-island intensity concentrates inside neighborhoods lacking tree canopy and shaded parks, while low-emission island and tropical nations face disproportionate sea-level and heat extremes.',
    ],
  },
};
