import type { Chapter } from '../types';

export const EARTH_SPACE_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'es-01', number: '01', slug: 'earth-interior-minerals-rock-cycle', part: 'Solid Earth & Time', domain: 'Geology',
    title: 'Earth’s Interior, Minerals & The Rock Cycle',
    subtitle: 'Seismic layers, silicate minerals, igneous, sedimentary, and metamorphic rock transformations.',
    summary: 'How seismic waves probe Earth’s core and how heat drives continual rock recycling.',
    readTime: '6 min read',
    sections: [
      { id: 'seismic-layers', title: 'Earth’s Layered Interior', paragraphs: [
        'Seismic waves expose Earth’s internal architecture like an ultrasound: P-waves pass through liquids and solids while shear S-waves halt completely at the outer core—proving an outer liquid iron–nickel shell wrapping a solid inner core, surrounded by the convecting silicate mantle and brittle thin crust.'
      ], keyPoints: [
        { term: 'Seismic S-Wave Shadow', detail: 'Zone across Earth where transverse shear waves disappear, proving the outer core is liquid.' },
        { term: 'Lithosphere', detail: 'Rigid outer mechanical shell combining crust and uppermost solid mantle broken into tectonic plates.' },
      ] },
      { id: 'minerals-rocks', title: 'Silicates and The Rock Cycle', paragraphs: [
        'Silicon–oxygen tetrahedra dominate crustal minerals (quartz, feldspar, olivine). Over geologic time, internal heat and surface weathering cycle rock seamlessly across *igneous* (cooled magma), *sedimentary* (compacted grains & fossils), and *metamorphic* (recrystallized under heat/pressure).'
      ], keyPoints: [
        { term: 'Rock Cycle', detail: 'Continuous recycling connecting magma crystallization, surface erosion/burial, and tectonic metamorphism.' },
        { term: 'Geodynamo', detail: 'Convecting electrically conductive liquid outer core sustaining Earth’s protective magnetic field.' },
      ] },
      { id: 'crust-types', title: 'Continental vs. Oceanic Crust', paragraphs: [
        'Oceanic basalt is thin (~7 km) and dense, recycling rapidly back into the mantle; continental granite is thick (~35–70 km) and buoyant, preserving ancient cratons over billions of years.'
      ], comparison: { heading: 'Major Earth Shells', columns: ['Layer', 'Approx. Depth', 'Physical State & Composition'], rows: [['Crust', '0–70 km', 'Rigid silicate solid (granite/basalt)'], ['Mantle', '70–2,900 km', 'Slowly convecting ultramafic solid'], ['Outer Core', '2,900–5,150 km', 'Convecting liquid Fe–Ni alloy']] } },
    ],
    thinkers: [
      { name: 'Inge Lehmann', years: '1888–1993', contribution: 'Discovered Earth’s solid inner core from refracted seismic waves (1936).' },
      { name: 'James Hutton', years: '1726–1797', contribution: 'Founded modern geology with uniformitarianism and rock-cycle deep time.' },
    ],
    coreTerms: ['Seismic S-Wave Shadow', 'Lithosphere', 'Rock Cycle', 'Geodynamo', 'Uniformitarianism', 'Mantle Convection'],
    takeaways: ['Earth’s solid inner core and liquid outer core were revealed by seismic travel paths.', 'Lighter continental crust floats permanently atop denser recycled oceanic basalt.', 'Heat inside the mantle keeps rock cycling continuously across igneous, sedimentary, and metamorphic states.'],
  },
  {
    id: 'es-02', number: '02', slug: 'plate-tectonics-earthquakes-volcanism', part: 'Solid Earth & Time', domain: 'Geophysics',
    title: 'Plate Tectonics, Earthquakes & Volcanism',
    subtitle: 'Divergent, convergent, and transform boundaries, subduction, seismic magnitude, and volcanic style.',
    summary: 'The unifying kinematic engine driving mountain ranges, ocean basins, quakes, and magma.',
    readTime: '6 min read',
    sections: [
      { id: 'plate-boundaries', title: 'Three Types of Plate Boundaries', paragraphs: [
        'Powered primarily by cold dense slab pull and ridge push, rigid lithospheric plates drift centimeters per year (comparable to fingernail growth). *Divergent* mid-ocean ridges spawn new basalt crust; *convergent* trenches subduct oceanic plates triggering deep quakes and explosive volcanic arcs; *transform* faults (San Andreas) slide laterally without creating or destroying crust.'
      ], keyPoints: [
        { term: 'Subduction Zone', detail: 'Convergent margin where dense oceanic lithosphere sinks into the mantle, fueling volcanism and megathrust quakes.' },
        { term: 'Plate Tectonics', detail: 'Unifying theory explaining drifting continents, seafloor spreading, mountain building, and earthquake belts.' },
      ] },
      { id: 'quakes-volcanoes', title: 'Earthquake Energy and Magma Silica', paragraphs: [
        'Moment magnitude ($M_w$) uses a logarithmic energy scale: each integer step multiplies released seismic energy by roughly $31.6\\times$. Volcanic explosivity tracks magma silica content and trapped volatiles—low-silica basalt erupts fluidly (Hawaii), whereas sticky high-silica rhyolite traps gas until catastrophic blasts.'
      ], keyPoints: [
        { term: 'Moment Magnitude', detail: 'Logarithmic earthquake size scale ($M_w$) tied directly to fault rupture area, slip distance, and rock rigidity.' },
        { term: 'Hotspot Volcanism', detail: 'Stationary mantle plume punching volcanic island chains through a moving tectonic plate.' },
      ] },
      { id: 'risk-mitigation', title: 'Wilson Cycles and Supercontinents', paragraphs: [
        'Ocean basins open and close across ~300–500 million-year Wilson cycles, repeatedly assembling and fragmenting supercontinents like Pangaea.'
      ], comparison: { heading: 'Tectonic Margin Summary', columns: ['Boundary', 'Motion', 'Signature Landforms'], rows: [['Divergent', 'Pulling apart', 'Mid-ocean ridges, rift valleys'], ['Convergent', 'Colliding', 'Deep trenches, Himalayas, volcanic arcs'], ['Transform', 'Sliding past', 'Offset strike-slip faults']] } },
    ],
    thinkers: [
      { name: 'Alfred Wegener', years: '1880–1930', contribution: 'Marshaled fossil, glacier, and coastline matches supporting continental drift.' },
      { name: 'Marie Tharp', years: '1920–2006', contribution: 'Mapped the global mid-ocean rift valley, proving seafloor spreading visually.' },
    ],
    coreTerms: ['Subduction Zone', 'Plate Tectonics', 'Moment Magnitude', 'Hotspot Volcanism', 'Wilson Cycle', 'Mid-Ocean Ridge'],
    takeaways: ['Almost all major earthquakes and volcanoes trace tectonic plate boundaries.', 'Each +1 jump in moment magnitude releases ~32× more seismic energy.', 'Seafloor magnetic stripes gave decisive quantitative proof of plate motion.'],
  },
  {
    id: 'es-03', number: '03', slug: 'stratigraphy-radiometric-dating', part: 'Solid Earth & Time', domain: 'Deep Time',
    title: 'Stratigraphy, Radiometric Dating & Deep Time',
    subtitle: 'Relative stratigraphic rules, radioactive decay clocks, isochrons, and calibrating Earth’s 4.54 Ga age.',
    summary: 'Reading rock strata relatively and locking them to exact absolute years via nuclear physics.',
    readTime: '6 min read', relatedModel: 'radiometric-decay',
    sections: [
      { id: 'relative-dating', title: 'Stratigraphic Principles', paragraphs: [
        'Before atomic clocks, geologists stacked Earth’s history relatively using Steno’s principles: in undisturbed layers, older beds lie beneath younger ones (*superposition*), faults or intrusions are younger than rocks they cut (*cross-cutting*), and distinct index fossils correlate strata across continents.'
      ], keyPoints: [
        { term: 'Superposition', detail: 'Relative dating law placing oldest undisturbed sedimentary strata at the bottom of a vertical sequence.' },
        { term: 'Unconformity', detail: 'Buried erosion surface representing a missing gap of millions of years inside the rock record.' },
      ] },
      { id: 'absolute-clocks', title: 'Radiometric Decay Clocks', paragraphs: [
        'Unstable isotopes decay at invariant quantum half-lives unaffected by pressure or temperature: $N(t) = N_0 (1/2)^{t/t_{1/2}}$. Radiocarbon ($^{14}\\text{C}$, $t_{1/2} = 5{,}730\\,\\text{yr}$) dates organic artifacts back ~50,000 years; potassium–argon and uranium–lead ($t_{1/2} = 4.47\\,\\text{Gyr}$ for $^{238}\\text{U}$) date volcanic zircons and meteorites accurately to $4.54\\,\\text{billion years}$.'
      ], principle: { label: 'Radioactive Decay Law', statement: '$$N(t) = N_0 e^{-\\lambda t} = N_0 \\left(\\frac{1}{2}\\right)^{t / t_{1/2}}, \\qquad t = \\frac{1}{\\lambda}\\ln\\!\\left(1 + \\frac{D}{P}\\right)$$' }, keyPoints: [
        { term: 'Radiometric Dating', detail: 'Measuring parent-to-daughter isotope ratios to determine absolute crystallization or death ages.' },
        { term: 'Half-Life', detail: 'Constant elapsed interval for half of a radioactive parent population to transform into daughter atoms.' },
      ] },
      { id: 'chronostratigraphy', title: 'Cross-Checking Multiple Clocks', paragraphs: [
        'Agreement across independent isotope pairs (U–Pb, Ar–Ar, Rb–Sr), tree rings, varves, and ice cores pins down the Geologic Time Scale with tight uncertainty bars.'
      ], comparison: { heading: 'Major Radiometric Systems', columns: ['Isotope Pair', 'Half-Life', 'Effective Range & Use'], rows: [['$^{14}\\text{C} \\to {}^{14}\\text{N}$', '$5{,}730\\,\\text{yr}$', 'Archaeology, late Pleistocene organics'], ['$^{40}\\text{K} \\to {}^{40}\\text{Ar}$', '$1.25\\,\\text{Gyr}$', 'Volcanic ash, hominid strata'], ['$^{238}\\text{U} \\to {}^{206}\\text{Pb}$', '$4.47\\,\\text{Gyr}$', 'Zircons, meteorites, Earth age']] } },
    ],
    thinkers: [
      { name: 'Nicolas Steno', years: '1638–1686', contribution: 'Established superposition and original horizontality for sedimentary strata.' },
      { name: 'Clair Patterson', years: '1922–1995', contribution: 'Dated meteorites via lead isotopes to determine Earth’s age (4.55 Ga) and exposed leaded gasoline contamination.' },
    ],
    coreTerms: ['Superposition', 'Unconformity', 'Radiometric Dating', 'Half-Life', 'Index Fossil', 'Geologic Time Scale'],
    takeaways: ['Stratigraphy orders events relatively; radiometric decay anchors them to exact years.', 'Carbon-14 works only on young organics (<50 ka); U–Pb spans all 4.54 billion years of Earth history.', 'Zircon crystals lock uranium inside while rejecting lead at formation, acting as clean atomic stopwatches.'],
  },
  {
    id: 'es-04', number: '04', slug: 'paleontology-mass-extinctions', part: 'Solid Earth & Time', domain: 'Paleontology',
    title: 'Paleontology, Mass Extinctions & Earth History',
    subtitle: 'Fossilization, Great Oxidation, Cambrian explosion, the Big Five extinctions, and biospheric feedbacks.',
    summary: 'How life and planet co-evolved across four billion years of catastrophes and radiations.',
    readTime: '6 min read',
    sections: [
      { id: 'coevolution', title: 'Oxygenation and Multicellular Radiations', paragraphs: [
        'For ~2 billion years Earth’s atmosphere lacked free oxygen until photosynthetic cyanobacteria triggered the *Great Oxidation Event* (~2.4 Ga), rusting ocean iron and sparking Snowball Earth glaciations. Later, the *Cambrian explosion* (~539 Ma) rapidly populated oceans with hard shells, eyes, and virtually every modern animal body plan.'
      ], keyPoints: [
        { term: 'Great Oxidation Event', detail: 'Photosynthetic $\\text{O}_2$ buildup transforming ocean chemistry, forming banded iron formations, and enabling ozone shielding.' },
        { term: 'Cambrian Explosion', detail: 'Rapid evolutionary appearance of diverse animal phyla and mineralized skeletons around 539 Ma.' },
      ] },
      { id: 'extinctions', title: 'The Big Five Mass Extinctions', paragraphs: [
        'Mass extinctions prune over 75% of species across narrow geologic intervals—most severely the end-Permian "Great Dying" (252 Ma, Siberian flood basalts and runaway warming) and end-Cretaceous Chicxulub asteroid impact (66 Ma, global iridium layer), resetting ecological niches and opening adaptive space for mammals.'
      ], keyPoints: [
        { term: 'Mass Extinction', detail: 'Geologically rapid global loss of biodiversity removing major evolutionary lineages.' },
        { term: 'Adaptive Radiation', detail: 'Rapid diversification of surviving lineages filling newly vacated ecological niches.' },
      ] },
      { id: 'biostrat', title: 'Fossil Preservation Bias', paragraphs: [
        'Hard shells and rapid anoxic burial preserve preferentially over soft-bodied forest species, reminding paleontologists that absence of evidence requires taphonomic care.'
      ], comparison: { heading: 'Major Biospheric Thresholds', columns: ['Event', 'Approx. Age', 'Planetary Consequence'], rows: [['Great Oxidation', '$2.4\\,\\text{Ga}$', 'Ozone layer, complex aerobic metabolism'], ['End-Permian', '$252\\,\\text{Ma}$', '>80% marine species lost'], ['End-Cretaceous', '$66\\,\\text{Ma}$', 'Non-avian dinosaurs extinct; mammal rise']] } },
    ],
    thinkers: [
      { name: 'Mary Anning', years: '1799–1847', contribution: 'Unearthed complete marine reptiles transforming early understanding of prehistoric extinction.' },
      { name: 'Luis & Walter Alvarez', years: '1911–1988 / 1940–', contribution: 'Linked the global K–Pg iridium spike to the asteroid impact ending non-avian dinosaurs.' },
    ],
    coreTerms: ['Great Oxidation Event', 'Cambrian Explosion', 'Mass Extinction', 'Adaptive Radiation', 'Taphonomy', 'Iridium Anomaly'],
    takeaways: ['Life repeatedly reshaped Earth’s atmosphere, minerals, and albedo.', 'Rapid carbon and dust shocks drive geologically instant mass extinctions.', 'Mass extinctions act as resets redirecting evolutionary history rather than merely trimming weak species.'],
  },
  {
    id: 'es-05', number: '05', slug: 'atmosphere-weather-coriolis', part: 'Atmosphere & Hydrosphere', domain: 'Meteorology',
    title: 'Atmosphere, Weather Systems & The Coriolis Effect',
    subtitle: 'Vertical thermal layers, pressure gradients, planetary rotation, Hadley cells, jet streams, and storms.',
    summary: 'How differential solar heating and Earth’s spin organize global winds and weather.',
    readTime: '6 min read',
    sections: [
      { id: 'atmosphere-layers', title: 'Atmospheric Structure and Buoyancy', paragraphs: [
        'Earth’s dry air is ~78% $\\text{N}_2$, 21% $\\text{O}_2$, and 0.9% Ar, with trace $\\text{H}_2\\text{O}$ and $\\text{CO}_2$ driving weather and radiation. Nearly all clouds and storms occupy the bottom 10–15 km (*troposphere*), capped by the ozone-warmed *stratosphere* whose inverted thermal slope suppresses vertical mixing.'
      ], keyPoints: [
        { term: 'Troposphere', detail: 'Lowest mixed layer containing ~80% of atmospheric mass and virtually all weather.' },
        { term: 'Ozone Layer', detail: 'Stratospheric $\\text{O}_3$ band absorbing biologically damaging ultraviolet-B/C solar radiation.' },
      ] },
      { id: 'coriolis-circulation', title: 'The Coriolis Effect and Global Wind Cells', paragraphs: [
        'Uneven solar heating makes warm equatorial air rise while polar air sinks. Because Earth rotates underneath moving air parcels, the apparent *Coriolis deflection* bends trajectories right in the Northern Hemisphere and left in the Southern—splitting meridional flow into three paired cells (Hadley, Ferrel, Polar) and driving trade winds, westerlies, and rotating cyclones.'
      ], keyPoints: [
        { term: 'Coriolis Effect', detail: 'Apparent inertial deflection of moving fluids caused by observing inside a rotating planetary frame.' },
        { term: 'Hadley Cell', detail: 'Tropical overturning circulation lifting wet air at the equator and dropping dry air near $\\pm 30^\\circ$ deserts.' },
      ] },
      { id: 'fronts-cyclones', title: 'Mid-Latitude Storms and Moisture Limits', paragraphs: [
        'Clausius–Clapeyron thermodynamics raises air’s saturation water vapor capacity roughly **7% per °C**, intensifying heavy precipitation extremes inside warming storms.'
      ], comparison: { heading: 'Global Atmospheric Cells', columns: ['Cell', 'Latitude Band', 'Signature Climate'], rows: [['Hadley', '$0^\\circ\\text{–}30^\\circ$', 'Equatorial rainforests & subtropical deserts'], ['Ferrel', '$30^\\circ\\text{–}60^\\circ$', 'Westerlies, mid-latitude storm tracks'], ['Polar', '$60^\\circ\\text{–}90^\\circ$', 'Cold polar highs & easterlies']] } },
    ],
    thinkers: [
      { name: 'Gaspard-Gustave de Coriolis', years: '1792–1843', contribution: 'Derived the rotational inertial acceleration governing planetary winds and currents.' },
      { name: 'Vilhelm Bjerknes', years: '1862–1951', contribution: 'Founded numerical weather forecasting based on fluid thermodynamics and atmospheric fronts.' },
    ],
    coreTerms: ['Troposphere', 'Ozone Layer', 'Coriolis Effect', 'Hadley Cell', 'Jet Stream', 'Clausius–Clapeyron'],
    takeaways: ['Almost all weather sits in the bottom 12 km of the atmosphere.', 'Earth’s deserts cluster near 30° latitude due to descending dry Hadley-cell air.', 'Warming air holds ~7% more moisture per °C, priming heavier downpours.'],
  },
  {
    id: 'es-06', number: '06', slug: 'climate-radiation-carbon-cycle', part: 'Atmosphere & Hydrosphere', domain: 'Climate Science',
    title: 'Climate Science, Radiation Balance & The Carbon Cycle',
    subtitle: 'Planetary energy budgets, albedo, greenhouse trapping, feedbacks, and slow vs. fast carbon loops.',
    summary: 'The radiative physics establishing Earth’s surface temperature and long-term climate stability.',
    readTime: '7 min read', relatedModel: 'greenhouse-balance',
    sections: [
      { id: 'energy-budget', title: 'Radiative Equilibrium and Greenhouse Trapping', paragraphs: [
        'Without an atmosphere, Earth’s blackbody balance against solar flux ($S \\approx 1{,}361\\,\\text{W/m}^2$, albedo $\\alpha \\approx 0.30$) would freeze surface oceans at $-18^\\circ\\text{C}$ ($255\\,\\text{K}$). Trace infrared-absorbing gases ($\\text{H}_2\\text{O}, \\text{CO}_2, \\text{CH}_4$) absorb outgoing thermal radiation and re-emit part downward, lifting habitable average temperature by $+33^\\circ\\text{C}$ to ~$+15^\\circ\\text{C}$.'
      ], principle: { label: 'Bare-Rock Equilibrium Temperature', statement: '$$T_e = \\left(\\frac{(1 - \\alpha)\\,S}{4\\sigma}\\right)^{1/4} \\approx 255\\,\\text{K} \\; (-18^\\circ\\text{C})$$' }, keyPoints: [
        { term: 'Albedo', detail: 'Fraction of incoming solar radiation reflected directly back to space (high for snow/ice, low for dark oceans).' },
        { term: 'Radiative Forcing', detail: 'Net energy imbalance ($\\text{W/m}^2$) imposed at the top of atmosphere by greenhouse gases, aerosols, or solar shifts.' },
      ] },
      { id: 'feedbacks-carbon', title: 'Climate Feedbacks and The Carbon Cycle', paragraphs: [
        'Initial forcing gets amplified by positive feedbacks—melting bright ice exposes dark water (*ice–albedo feedback*), and warmer air holds more greenhouse *water vapor*—while damped by negative Planck blackbody emission ($\\propto T^4$). On million-year scales, silicate rock weathering acts as Earth’s slow thermostat drawing down excess $\\text{CO}_2$; fossil fuel burning short-circuits that loop in centuries.'
      ], keyPoints: [
        { term: 'Carbon Cycle', detail: 'Exchange of carbon across atmosphere, biosphere, ocean surface, deep ocean, and sedimentary rocks.' },
        { term: 'Ice–Albedo Feedback', detail: 'Positive loop where warming melts reflective ice, accelerating solar absorption and further warming.' },
      ] },
      { id: 'milankovitch', title: 'Orbital Pacing and Modern Forcing', paragraphs: [
        'Quaternary ice ages were paced by subtle Milankovitch orbital variations amplified by $\\text{CO}_2$ and ice-sheet feedbacks. Rapid industrial $\\text{CO}_2$ release currently dominates global radiative forcing.'
      ], comparison: { heading: 'Carbon Reservoirs & Speed', columns: ['Reservoir', 'Exchange Timescale', 'Key Process'], rows: [['Atmosphere & Land', 'Years–decades', 'Photosynthesis, respiration'], ['Ocean Surface / Deep', 'Centuries–millennia', 'Solubility & biological pump'], ['Carbonates & Fossil Fuels', 'Millions of years', 'Weathering, burial, volcanism']] } },
    ],
    thinkers: [
      { name: 'Eunice Newton Foote', years: '1819–1888', contribution: 'Demonstrated in 1856 that $\\text{CO}_2$ traps solar warmth more strongly than ambient air.' },
      { name: 'John Tyndall', years: '1820–1893', contribution: 'Measured exact infrared absorption spectra of water vapor, $\\text{CO}_2$, and methane.' },
    ],
    coreTerms: ['Albedo', 'Radiative Forcing', 'Carbon Cycle', 'Ice–Albedo Feedback', 'Milankovitch Cycles', 'Greenhouse Effect'],
    takeaways: ['Earth stays habitable (+15 °C vs. −18 °C) thanks to natural greenhouse trapping.', 'Positive ice–albedo and water-vapor feedbacks amplify initial radiative forcing.', 'Fossil carbon moves rock-stored carbon into air orders of magnitude faster than weathering removes it.'],
  },
];
