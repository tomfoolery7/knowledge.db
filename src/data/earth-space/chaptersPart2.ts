import type { Chapter } from '../types';

export const EARTH_SPACE_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'es-07', number: '07', slug: 'oceanography-currents-marine', part: 'Atmosphere & Hydrosphere', domain: 'Oceanography',
    title: 'Oceanography, Currents & Marine Systems',
    subtitle: 'Thermohaline circulation, wind gyres, Ekman transport, tides, ocean acidification, and marine zones.',
    summary: 'How global oceans store heat, buffer carbon, and redistribute energy planet-wide.',
    readTime: '6 min read',
    sections: [
      { id: 'currents-conveyor', title: 'Wind Gyres and Thermohaline Circulation', paragraphs: [
        'Surface winds spin massive subtropical ocean gyres deflected by Coriolis rotation (Gulf Stream, Kuroshio). Deeper down, dense cold salty water sinks in the North Atlantic and Antarctica, driving the slow global *thermohaline conveyor belt* redistributing equatorial heat over ~1,000-year overturn cycles.'
      ], keyPoints: [
        { term: 'Thermohaline Circulation', detail: 'Density-driven deep-ocean overturning powered by surface cooling and salinity differences.' },
        { term: 'Ocean Acidification', detail: 'Lowering of seawater pH as absorbed atmospheric $\\text{CO}_2$ forms carbonic acid, depleting carbonate ions.' },
      ] },
      { id: 'tides-upwelling', title: 'Tides and Coastal Upwelling', paragraphs: [
        'Differential lunar and solar gravity raises twin tidal bulges sweeping coastlines twice daily. Along western continental shelves, Ekman transport pulls surface water offshore, lifting cold nutrient-rich deep water to fuel Earth’s richest fisheries.'
      ], keyPoints: [
        { term: 'Upwelling', detail: 'Wind-driven ascent of cold nutrient-rich deep ocean water supporting dense marine blooms.' },
        { term: 'Thermocline', detail: 'Sharp vertical depth zone separating warm sunlit surface water from frigid abyssal water.' },
      ] },
      { id: 'ocean-buffer', title: 'Heat Buffer of the Climate System', paragraphs: [
        'Because water carries enormous specific heat capacity, the global ocean absorbs over **90%** of excess planetary warming heat.'
      ], comparison: { heading: 'Major Ocean Features', columns: ['System', 'Primary Driver', 'Global Effect'], rows: [['Surface Gyres', 'Prevailing winds + Coriolis', 'Coastal climate transport'], ['Deep Conveyor', 'Temperature & salinity', 'Global heat & nutrient overturning'], ['Tides', 'Moon/Sun tidal gradient', 'Intertidal mixing & dissipation']] } },
    ],
    thinkers: [
      { name: 'Vagn Walfrid Ekman', years: '1874–1954', contribution: 'Explained spiral wind-driven ocean drift deflected $90^\\circ$ cumulatively from wind.' },
      { name: 'Wally Broecker', years: '1931–2019', contribution: 'Popularized the global ocean conveyor belt and abrupt paleoclimate flips.' },
    ],
    coreTerms: ['Thermohaline Circulation', 'Ocean Acidification', 'Upwelling', 'Thermocline', 'Ekman Transport', 'Spring Tide'],
    takeaways: ['Oceans absorb >90% of planetary excess heat and ~25–30% of emitted $\\text{CO}_2$.', 'Density contrasts between salty cold polar water and warm tropical water drive deep circulation.', 'Coastal upwelling delivers nutrients powering marine food webs.'],
  },
  {
    id: 'es-08', number: '08', slug: 'hydrology-watersheds-geomorphology', part: 'Atmosphere & Hydrosphere', domain: 'Hydrology',
    title: 'Hydrology, Watersheds & Geomorphology',
    subtitle: 'Water cycle, aquifers, Darcy’s law, rivers, glaciers, sediment transport, and landscape evolution.',
    summary: 'How water and ice carve mountains, feed aquifers, and shape habitable valleys.',
    readTime: '6 min read',
    sections: [
      { id: 'water-budget', title: 'Watersheds, Runoff, and Aquifers', paragraphs: [
        'Every raindrop lands inside a topographically bounded *watershed* funneling flow via streams, soil infiltration, and evaporation. Beneath the water table, porous sandstone and gravel aquifers transmit groundwater slowly according to Darcy’s law ($Q = -K A\\,dh/dl$).'
      ], keyPoints: [
        { term: 'Watershed', detail: 'Land area draining all surface precipitation toward one shared river outlet, lake, or coast.' },
        { term: 'Aquifer', detail: 'Permeable subterranean rock or sediment layer holding and transmitting usable groundwater.' },
      ] },
      { id: 'landform-sculpting', title: 'Fluvial and Glacial Geomorphology', paragraphs: [
        'Moving water carves V-shaped valleys, meandering floodplains, and branching deltas as slope and grain capacity shift; slow glaciers grind wide U-shaped valleys, fjords, and moraines.'
      ], keyPoints: [
        { term: 'Darcy’s Law', detail: 'Linear flux law linking groundwater velocity to hydraulic conductivity and head gradient.' },
        { term: 'Geomorphology', detail: 'Study of physical landforms and the erosional/depositional processes sculpting Earth’s surface.' },
      ] },
      { id: 'flood-risk', title: 'Floodplain Dynamics and Groundwater Depletion', paragraphs: [
        'Over-pumping fossil aquifers faster than recharge compacts pore space permanently (land subsidence), while paving floodplains sharpens peak urban runoff.'
      ], comparison: { heading: 'Earth’s Freshwater Distribution', columns: ['Store', 'Share of Freshwater', 'Turnover Rate'], rows: [['Glaciers & Ice Caps', '~69%', 'Centuries–millennia'], ['Groundwater', '~30%', 'Decades–millennia'], ['Rivers & Lakes', '~1%', 'Weeks–years']] } },
    ],
    thinkers: [
      { name: 'Henry Darcy', years: '1803–1858', contribution: 'Discovered the empirical permeability law governing porous groundwater flow.' },
      { name: 'Luna Leopold', years: '1915–2006', contribution: 'Quantified fluvial hydraulics, river meandering, and quantitative geomorphology.' },
    ],
    coreTerms: ['Watershed', 'Aquifer', 'Darcy’s Law', 'Geomorphology', 'Subsidence', 'Water Table'],
    takeaways: ['Most liquid freshwater resides underground inside slow-recharging aquifers.', 'Rivers erode steeply upstream and deposit fertile deltas where slope flattens.', 'Land-use impermeability sharply amplifies downstream flood crests.'],
  },
  {
    id: 'es-09', number: '09', slug: 'celestial-mechanics-observational-astronomy', part: 'Space & Cosmology', domain: 'Astronomy',
    title: 'Celestial Mechanics, Light & Observational Astronomy',
    subtitle: 'Parallax, magnitudes, blackbody radiation, spectroscopy, Doppler radial velocity, and telescopes.',
    summary: 'How astronomers measure cosmic distances, temperatures, and chemistry strictly from starlight.',
    readTime: '6 min read',
    sections: [
      { id: 'distances-light', title: 'The Cosmic Distance Ladder and Spectroscopy', paragraphs: [
        'Direct trigonometric *parallax* fixes distances to nearby stars; beyond kiloparsecs, *standard candles* (Cepheid variables, Type Ia supernovae) bridge galaxies. Splitting collected starlight through spectrographs turns dark Fraunhofer absorption lines into exact barcodes of chemical composition, temperature, rotation, and line-of-sight velocity.'
      ], keyPoints: [
        { term: 'Parallax', detail: 'Apparent angular shift of a nearby star viewed across opposite points of Earth’s orbit ($d = 1/p$ parsecs).' },
        { term: 'Standard Candle', detail: 'Astronomical object of known intrinsic luminosity allowing distance derivation from apparent brightness.' },
      ] },
      { id: 'blackbody-windows', title: 'Blackbody Spectra and Multi-Wavelength Windows', paragraphs: [
        'Wien’s law ($\\lambda_{\\max} T = b$) reads surface temperature straight from color; Stefan–Boltzmann flux scales steeply as $T^4$. Radio arrays, infrared space telescopes (JWST), X-ray probes, and neutrino/GW detectors bypass atmospheric opacity to observe cold dust and extreme black-hole mergers.'
      ], keyPoints: [
        { term: 'Blackbody Radiation', detail: 'Idealized thermal emission spectrum determined purely by absolute temperature $T$.' },
        { term: 'Redshift', detail: 'Fractional wavelength stretching ($z = \\Delta\\lambda/\\lambda_0$) caused by recession or cosmic expansion.' },
      ] },
      { id: 'orbits-resolution', title: 'Lagrange Points and Interferometry', paragraphs: [
        'Space observatories park near Earth–Sun Lagrange point L2 for thermal stability; linking distant radio dishes via Very Long Baseline Interferometry synthesizes Earth-sized apertures.'
      ], comparison: { heading: 'Telescope Wavebands', columns: ['Band', 'Atmospheric Access', 'Primary Targets'], rows: [['Optical / Radio', 'Reaches ground', 'Stars, galaxies, pulsars'], ['Infrared', 'Space / dry peaks', 'Dusty nurseries, high-$z$ galaxies'], ['X-ray / Gamma', 'Space only', 'Black hole disks, neutron stars']] } },
    ],
    thinkers: [
      { name: 'Cecilia Payne-Gaposchkin', years: '1900–1979', contribution: 'Proved via spectroscopy that stars consist overwhelmingly of hydrogen and helium.' },
      { name: 'Henrietta Swan Leavitt', years: '1868–1921', contribution: 'Discovered the Cepheid period–luminosity law unlocking extragalactic distances.' },
    ],
    coreTerms: ['Parallax', 'Standard Candle', 'Blackbody Radiation', 'Redshift', 'Spectroscopy', 'Lagrange Point'],
    takeaways: ['Almost everything known about the universe arrives decoded inside light spectra.', 'The distance ladder stacks geometric parallax onto standard candles to reach billions of light-years.', 'Every band of the electromagnetic spectrum reveals a distinct physical temperature regime.'],
  },
  {
    id: 'es-10', number: '10', slug: 'planetary-science-solar-system', part: 'Space & Cosmology', domain: 'Planetary Science',
    title: 'Planetary Science & The Solar System',
    subtitle: 'Protoplanetary disks, rocky vs. giant worlds, orbital resonances, atmospheres, and exoplanets.',
    summary: 'How one collapsing molecular cloud forged rocky worlds, gas giants, moons, and thousands of exoplanets.',
    readTime: '6 min read',
    sections: [
      { id: 'solar-nebula', title: 'Disk Formation and The Frost Line', paragraphs: [
        'Around $4.6\\,\\text{Gyr}$ ago, a rotating gas cloud flattened into a protoplanetary disk. Inside the *frost line*, heat prevented water and methane ice from condensing, leaving small dense rocky planets (Mercury–Mars). Beyond it, abundant ices accreted massive cores capturing hydrogen envelopes into gas and ice giants (Jupiter–Neptune).'
      ], keyPoints: [
        { term: 'Frost Line', detail: 'Orbital radius beyond which water and volatile ices condense directly inside a protoplanetary disk.' },
        { term: 'Exoplanet', detail: 'Planet orbiting a star outside our Solar System, detected mainly via transits or radial velocity.' },
      ] },
      { id: 'comparative-worlds', title: 'Comparative Atmospheres and Ocean Moons', paragraphs: [
        'Venus shows a runaway $\\text{CO}_2$ greenhouse (~$465^\\circ\\text{C}$); Mars lost its magnetic dynamo and most atmosphere; tidal flexing heats subsurface liquid oceans beneath icy shells on Europa and Enceladus.'
      ], keyPoints: [
        { term: 'Transit Method', detail: 'Detecting an orbiting exoplanet by the tiny periodic dip in host star brightness as it crosses.' },
        { term: 'Habitable Zone', detail: 'Orbital band around a star permitting liquid water on a rocky planet’s surface.' },
      ] },
      { id: 'small-bodies', title: 'Resonances and Migration', paragraphs: [
        'Early giant-planet migration sculpted the Asteroid and Kuiper Belts and delivered water-rich asteroids to early Earth.'
      ], comparison: { heading: 'Planetary Families', columns: ['Class', 'Bulk Make-Up', 'Examples'], rows: [['Terrestrial', 'Silicate rock & iron core', 'Mercury, Venus, Earth, Mars'], ['Gas Giant', 'Thick $\\text{H}/\\text{He}$ envelope', 'Jupiter, Saturn'], ['Ice Giant', 'Water/ammonia/methane mantles', 'Uranus, Neptune']] } },
    ],
    thinkers: [
      { name: 'Johannes Kepler', years: '1571–1630', contribution: 'Defined elliptical orbits and period–radius scaling.' },
      { name: 'Michel Mayor & Didier Queloz', years: '1942– / 1966–', contribution: 'Discovered the first exoplanet orbiting a Sun-like star (51 Pegasi b, 1995).' },
    ],
    coreTerms: ['Frost Line', 'Exoplanet', 'Transit Method', 'Habitable Zone', 'Tidal Heating', 'Protoplanetary Disk'],
    takeaways: ['Temperature gradients across the protoplanetary disk cleanly divide inner rocky from outer giant planets.', 'Tidal heating keeps moons like Europa liquid far beyond the solar habitable zone.', 'Over 5,500 confirmed exoplanets reveal planetary architectures far stranger than our own.'],
  },
  {
    id: 'es-11', number: '11', slug: 'stars-nucleosynthesis-galaxies', part: 'Space & Cosmology', domain: 'Astrophysics',
    title: 'Stars, Stellar Nucleosynthesis & Galaxies',
    subtitle: 'Hydrostatic equilibrium, fusion chains, HR diagram, supernovae, compact remnants, and galactic structure.',
    summary: 'How stars forge chemical elements heavier than helium and assemble into galaxies.',
    readTime: '7 min read', relatedModel: 'hr-diagram',
    sections: [
      { id: 'stellar-equilibrium', title: 'Main Sequence Life and The HR Diagram', paragraphs: [
        'Stars balance inward gravity against outward thermal and radiation pressure (*hydrostatic equilibrium*). On the Hertzsprung–Russell (HR) diagram plotting luminosity against temperature, ~90% of stars sit on the main sequence fusing hydrogen into helium. High-mass stars shine fiercely ($L \\propto M^{3.5}$) and exhaust fuel in millions of years; low-mass red dwarfs burn patiently for trillions.'
      ], keyPoints: [
        { term: 'Hydrostatic Equilibrium', detail: 'Exact balance between inward self-gravity and outward pressure keeping stars stable.' },
        { term: 'Hertzsprung–Russell Diagram', detail: 'Diagnostic scatter plot of stellar luminosity versus surface temperature mapping evolutionary stages.' },
      ] },
      { id: 'nucleosynthesis-remnants', title: 'Element Forging and Compact Remnants', paragraphs: [
        'Core fusion builds carbon, oxygen, neon, and silicon sequentially until iron halts exothermic burning. Low-mass stars shed planetary nebulae leaving dense *white dwarfs* held by electron degeneracy pressure; massive cores collapse violently into core-collapse *supernovae*, leaving neutron stars or black holes while scattering heavy elements into future planets.'
      ], keyPoints: [
        { term: 'Stellar Nucleosynthesis', detail: 'Fusion and neutron-capture forging elements heavier than primordial H/He inside stars and mergers.' },
        { term: 'Chandrasekhar Limit', detail: 'Maximum stable white dwarf mass ($\\approx 1.4\\,M_\\odot$) supported by electron degeneracy pressure.' },
      ] },
      { id: 'galaxies-dm', title: 'Galaxies and Flat Rotation Curves', paragraphs: [
        'Stars orbit inside spiral and elliptical galaxies anchored by supermassive black holes—yet outer disk stars spin far faster than visible mass permits, furnishing classic evidence for enveloping dark-matter halos.'
      ], comparison: { heading: 'Stellar Fate by Initial Mass', columns: ['Mass Range', 'End Remnant', 'Support Mechanism'], rows: [['$< 8\\,M_\\odot$', 'White dwarf', 'Electron degeneracy pressure'], ['$8\\text{–}20\\,M_\\odot$', 'Neutron star / pulsar', 'Neutron degeneracy pressure'], ['$> 20\\,M_\\odot$', 'Black hole', 'Unstoppable gravitational collapse']] } },
    ],
    thinkers: [
      { name: 'Subrahmanyan Chandrasekhar', years: '1910–1995', contribution: 'Derived the relativistic upper mass limit of white dwarf stars.' },
      { name: 'Vera Rubin', years: '1928–2016', contribution: 'Measured flat galactic rotation curves providing decisive evidence for dark matter.' },
    ],
    coreTerms: ['Hydrostatic Equilibrium', 'Hertzsprung–Russell Diagram', 'Stellar Nucleosynthesis', 'Chandrasekhar Limit', 'Supernova', 'Neutron Star'],
    takeaways: ['A star’s birth mass fixes its luminosity, lifetime, and final corpse.', 'Carbon, oxygen, iron, and gold were literally forged inside dying stars and neutron-star mergers.', 'Flat galactic rotation curves imply vast invisible dark-matter halos.'],
  },
  {
    id: 'es-12', number: '12', slug: 'big-bang-cosmology-dark-matter', part: 'Space & Cosmology', domain: 'Cosmology',
    title: 'Big Bang Cosmology, Dark Matter & Cosmic Fate',
    subtitle: 'Cosmic expansion, Hubble–Lemaître law, CMB afterglow, inflation, dark energy, and cosmic web.',
    summary: 'Mapping the 13.8-billion-year origin, composition, and accelerating expansion of the universe.',
    readTime: '7 min read', relatedModel: 'hubble-expansion',
    sections: [
      { id: 'expansion-cmb', title: 'Expanding Space and The Cosmic Microwave Background', paragraphs: [
        'Galactic redshifts scale linearly with proper distance via the Hubble–Lemaître law $v = H_0 d$, demonstrating *space itself expands*. Running expansion backward reveals a hot, dense origin $13.8\\,\\text{billion years}$ ago. Around 380,000 years after the start, cooling hydrogen turned transparent, releasing the *Cosmic Microwave Background* (CMB)—now stretched to $2.725\\,\\text{K}$ microwaves uniform to 1 part in $10^5$.'
      ], principle: { label: 'Hubble–Lemaître Law & Cosmic Budget', statement: '$$v = H_0 d, \\qquad \\Omega_{\\text{baryon}} \\approx 5\\%, \\quad \\Omega_{\\text{DM}} \\approx 27\\%, \\quad \\Omega_\\Lambda \\approx 68\\%$$' }, keyPoints: [
        { term: 'Cosmic Microwave Background', detail: 'Thermal relic radiation emitted at recombination (380 kyr), mapping primordial density seeds.' },
        { term: 'Hubble–Lemaître Law', detail: 'Proportionality linking distant galaxy recession speed to proper distance via expansion rate $H_0$.' },
      ] },
      { id: 'dark-sector', title: 'Dark Matter, Dark Energy, and Inflation', paragraphs: [
        'Only ~5% of cosmic energy is ordinary atomic matter. Cold *dark matter* (~27%) seeds gravitational collapse forming the filamentary cosmic web. Type Ia supernova surveys revealed *dark energy* (~68%, modeled as cosmological constant $\\Lambda$) driving accelerating expansion over the past ~5 billion years.'
      ], keyPoints: [
        { term: 'Dark Energy', detail: 'Unknown uniform energy component driving accelerated cosmic expansion.' },
        { term: 'Cosmic Inflation', detail: 'Hypothesized exponential burst in the first ~$10^{-32}\\,\\text{s}$ explaining flatness, horizon uniformity, and quantum density seeds.' },
      ] },
      { id: 'open-cosmo', title: 'The Hubble Tension and Long-Term Fate', paragraphs: [
        'Early-universe CMB estimates of $H_0$ (~67 km/s/Mpc) disagree slightly with local supernova ladders (~73 km/s/Mpc)—the active *Hubble tension*. Under $\\Lambda$CDM, expansion accelerates indefinitely into slow cosmic cooling.'
      ], comparison: { heading: 'Energy Budget of the Universe ($\\Lambda$CDM)', columns: ['Component', 'Approx. Share', 'Dynamical Role'], rows: [['Ordinary baryons', '$\\sim 5\\%$', 'Stars, planets, chemistry'], ['Cold dark matter', '$\\sim 27\\%$', 'Clumps galaxies via gravity'], ['Dark energy ($\\Lambda$)', '$\\sim 68\\%$', 'Accelerates late-time expansion']] } },
    ],
    thinkers: [
      { name: 'Georges Lemaître', years: '1894–1966', contribution: 'Derived expanding-universe solutions and proposed the primeval Big Bang origin.' },
      { name: 'Edwin Hubble', years: '1889–1953', contribution: 'Confirmed galaxies lie beyond the Milky Way and measured the distance–redshift law.' },
    ],
    coreTerms: ['Cosmic Microwave Background', 'Hubble–Lemaître Law', 'Dark Energy', 'Cosmic Inflation', 'Big Bang Nucleosynthesis', 'Hubble Tension'],
    takeaways: ['The Big Bang describes rapid expansion of spacetime everywhere, not an explosion from one point.', 'Ordinary atoms constitute only ~5% of total cosmic energy density.', 'CMB fluctuations serve as direct fossils of tiny primordial seeds that grew into galaxies.'],
  },
];
