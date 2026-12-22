import type { ChapterGuideMap } from '../depthHelper';

export const EARTH_SPACE_GUIDES: ChapterGuideMap = {
  'es-01': {
    fromScratch: [
      'Earth looks solid under your boots, yet it is layered like a warm onion: a wafer-thin rocky **crust**, a thick slowly churning **mantle** (~84% of volume), a swirling **liquid iron outer core** (whose electric currents generate our protective magnetic shield), and a crushed **solid iron inner core** hotter than the Sun’s surface.',
      'Rocks recycle endlessly across three families: **igneous** (cooled magma), **sedimentary** (layered mud/sand/shells), and **metamorphic** (baked and squeezed deep underground without melting).'
    ],
    analogy: 'Think of Earth as a giant peach: the fuzzy skin is the entire crust we live on, the thick flesh is hot slowly creeping mantle rock, and the hard pit is the dense iron–nickel core.',
    workedExample: {
      title: 'How Earthquakes Reveal Earth’s Liquid Outer Core',
      setup: 'When a huge earthquake strikes Japan, stations on the exact opposite side of Earth receive P-waves—yet receive zero S-waves.',
      steps: [
        '**P-waves** (compression/sound waves) squeeze back and forth; they travel through *both* solids and liquids.',
        '**S-waves** (side-to-side shear waves) require rigid snap-back resistance—**liquids cannot transmit S-waves at all.**',
        'A giant global **S-wave shadow zone** appears beyond $103^\\circ$ angular distance from every earthquake.',
        'Measuring exact refraction angles of P-waves inside that shadow pinned down the liquid outer core boundary ($2{,}890\\text{ km}$ deep) and solid inner core ($5{,}150\\text{ km}$ deep)—without ever drilling deeper than $12\\text{ km}$.'
      ],
      result: 'Seismic waves act like planetary ultrasound—mapping Earth’s interior purely from surface arrival times.'
    },
    deepDive: [
      'Differentiation concentrated dense iron/nickel inward while lighter silicates floated outward during early magma-ocean cooling. The liquid outer core’s *geodynamo* sustains a dipolar magnetic field deflecting solar wind—preventing atmospheric stripping over billions of years.',
      'Silicate minerals dominate the crust via $\\mathrm{SiO_4^{4-}}$ tetrahedra polymerized from isolated olivine chains (mafic/dense basalt) up to 3D quartz/feldspar networks (felsic/buoyant granite)—explaining why continents sit high above dense oceanic floors.'
    ],
    commonPitfall: 'Thinking Earth’s mantle is a churning red lake of liquid lava. Nearly all of the mantle is **hot solid rock** that flows plastically like ultra-stiff silly putty over millions of years—melting happens only locally when pressure drops or water enters.',
    frontier: 'Seismic tomography now detects continent-sized ultra-low-velocity blobs (LLSVPs) atop the core–mantle boundary—possibly remnants of the Mars-sized impactor *Theia* that formed our Moon.'
  },
  'es-02': {
    fromScratch: [
      'Earth’s rigid outer shell—the *lithosphere*, encompassing the crust and uppermost mantle—is broken into roughly 15 major **tectonic plates** that move relative to one another at about the speed fingernails grow ($2$–$10\\text{ cm/yr}$). Beneath them sits the hotter, ductile *asthenosphere*, which deforms slowly enough to let rigid slabs glide over geologic time.',
      'Nearly all major earthquakes, mountain belts, and active volcanoes concentrate along three boundary types: **divergent** boundaries pull apart to generate new oceanic crust at mid-ocean ridges; **convergent** boundaries collide to raise mountains (the Himalayas) or plunge dense ocean floor into the mantle (*subduction*, driving trenches and volcanic arcs); and **transform** boundaries grind laterally past one another (the San Andreas Fault).'
    ],
    analogy: 'Picture thin ceramic tiles drifting across warm, dense wax: wherever tiles separate, fresh wax rises and solidifies; wherever they press together, one either crumples or dives downward while storing elastic tension that releases suddenly as an earthquake.',
    workedExample: {
      title: 'Computing Amplitude and Energy Scaling on the Moment Magnitude Scale',
      setup: 'Compare a **Magnitude 6.0** earthquake with a **Magnitude 8.0** earthquake using the logarithmic seismic energy relation $\\log_{10} E \\approx 4.8 + 1.5\\,M_w$ (energy in joules).',
      steps: [
        'Calculate the magnitude step difference: $\\Delta M_w = 8.0 - 6.0 = \\mathbf{2.0}$.',
        'Wave amplitude scales by $10^{\\Delta M_w}$: $10^{2.0} = \\mathbf{100\\times}$ larger peak ground-motion displacement on a standardized seismogram.',
        'Radiated seismic energy scales by $10^{1.5\\,\\Delta M_w}$: each $+1$ step multiplies energy by $10^{1.5} \\approx 31.6\\times$, so $+2.0$ steps multiply energy by $10^{3.0} = \\mathbf{1{,}000\\times}$.',
        'Checking raw joules: $E_6 \\approx 10^{13.8}\\text{ J}$ ($\\sim 15\\text{ kilotons TNT}$), whereas $E_8 \\approx 10^{16.8}\\text{ J}$ ($\\sim 15\\text{ megatons TNT}$).'
      ],
      result: 'Because magnitude is logarithmic, one M8.0 earthquake releases roughly as much seismic energy as **1,000 M6.0 earthquakes** combined.'
    },
    deepDive: [
      'Early textbook sketches attributed plate drift mainly to passive mantle convection cells dragging plates from below. Modern geodynamics shows that *slab pull*—the negative buoyancy of cold, dense oceanic lithosphere sinking at subduction zones—supplies the dominant driving force, assisted by *ridge push* (gravitational sliding off elevated mid-ocean ridges). Water released from subducting oceanic crust lowers the solidus of the overlying mantle wedge (*flux melting*), explaining the explosive, silica-rich volcanism of the Pacific Ring of Fire.',
      'Symmetric magnetic-reversal stripes frozen into basalt flanking mid-ocean ridges provided decisive quantitative proof of seafloor spreading (Vine–Matthews–Morley hypothesis). Earthquake rupture itself is governed by elastic rebound and rate-and-state friction along fault planes; local damage depends not only on $M_w$ but also on hypocentral depth, rupture directivity, basin amplification, and soil liquefaction.'
    ],
    commonPitfall: 'Treating a quiet fault as "overdue" on a deterministic schedule. Real fault systems interact via stress transfer across neighboring segments and exhibit clustered, heavy-tailed recurrence intervals—long quiescence reflects stored elastic strain, not a countdown timer.',
    frontier: 'Dense fiber-optic seismic arrays (distributed acoustic sensing) paired with satellite InSAR radar now resolve aseismic *slow-slip events* lasting months, sharpening probabilistic seismic hazard maps and earthquake early-warning lead times.'
  },
  'es-03': {
    fromScratch: [
      'How do geologists know Earth is **4.54 billion years old** rather than 10 million? First they read **relative order** in rock layers (older mud settles at the bottom, newer on top—*superposition*). Then **radiometric dating** acts as an unstoppable atomic hourglass locked inside crystal grains.',
      'When a volcanic mineral like zircon freezes, radioactive atoms (like Uranium-238) trap inside with *zero* daughter Lead. Every **half-life**, exactly half the remaining parent atoms flip to daughter—unaffected by heat, rain, or crushing pressure.'
    ],
    analogy: 'Think of flipping 1,000 coins once every hour and removing every Tails: after 1 hour ~500 Heads remain; after 2 hours ~250; after 3 hours ~125. Count the ratio of Heads to Tails and you read the exact elapsed time straight off the pile.',
    workedExample: {
      title: 'Dating a Fossil Layer With Carbon-14',
      setup: 'Carbon-14 has half-life $t_{1/2} = 5{,}730\\text{ years}$. A wooden spear shaft retains only **$12.5\\%$** ($1/8$) of the $^{14}\\mathrm{C}/^{12}\\mathrm{C}$ ratio of living wood.',
      steps: [
        'Write remaining fraction as a power of $1/2$: $1/8 = (1/2)^3$.',
        'That means **exactly $3$ half-lives** have elapsed since the tree stopped absorbing atmospheric $\\mathrm{CO_2}$.',
        'Multiply: $3 \\times 5{,}730 = \\mathbf{17{,}190\\text{ years old}}$.',
        'For *million/billion*-year rocks, $^{14}\\mathrm{C}$ is completely gone (>50,000 yr limit)—so geologists switch to **Uranium–Lead** ($t_{1/2} = 4.47\\text{ Gyr}$) or **Potassium–Argon**.'
      ],
      result: 'Cross-checking multiple independent isotope clocks (e.g., $^{238}\\mathrm{U}/^{206}\\mathrm{Pb}$ + $^{235}\\mathrm{U}/^{207}\\mathrm{Pb}$ concordia) verifies zero leakage automatically.'
    },
    deepDive: [
      'The decay law $N(t) = N_0 e^{-\\lambda t}$ (with $t_{1/2} = \\ln 2 / \\lambda$) enables *isochron dating* (Rb–Sr, Sm–Nd), which plots daughter/stable-ref vs. parent/stable-ref across multiple minerals from one rock—determining exact age straight from line slope *without even needing to assume initial daughter concentration*.',
      'Deep-time boundaries (like the Cretaceous–Paleogene K–Pg boundary at $66.0\\text{ Ma}$) are anchored worldwide by Golden Spikes (GSSPs), combining magnetostratigraphy, index fossils, and volcanic ash U–Pb dates.'
    ],
    commonPitfall: 'Using Carbon-14 to try to date dinosaur bones (66+ million years old). After ~10 half-lives (~57,000 years), $<0.1\\%$ remains—dinosaur beds are dated by bracketing **volcanic ash layers** with U–Pb or Ar–Ar clocks.',
    frontier: 'Cosmogenic nuclide exposure dating ($^{10}\\mathrm{Be}, ^{26}\\mathrm{Al}$) times exactly how long boulders have sat sunlit atop glacial moraines or Martian craters.'
  },
  'es-04': {
    fromScratch: [
      'The fossil record reads like a ripped-up history book where most pages dissolved—preserving hard bones and shells far more often than soft jellyfish. Still, those surviving chapters reveal **five catastrophic mass extinctions**, each resetting which branches of life dominated the planet.',
      'The most famous—the **K–Pg asteroid impact (66 Ma)**—wiped out all non-avian dinosaurs while small burrowing mammals slipped through, launching our own evolutionary chapter.'
    ],
    analogy: 'Compress Earth’s entire 4.54-billion-year story into a single 24-hour day: life appears around 4 AM, animals walk onto land near 9:30 PM, dinosaurs vanish at 11:40 PM, and all of recorded human civilization fits in the final **0.2 seconds before midnight**.',
    workedExample: {
      title: 'How Scientists Proved an Asteroid Killed the Dinosaurs',
      setup: 'Trace the independent fingerprints locked inside the thin clay seam exactly at $66.0\\text{ Ma}$ worldwide.',
      steps: [
        'Find anomalous **iridium spike** ($30$–$100\\times$ normal crustal levels)—iridium is rare in Earth’s surface yet abundant in metallic asteroids.',
        'Spot **shocked quartz** grains (microscopic stress fractures created only by nuclear blasts or hypervelocity impacts) and melted glass spherules.',
        'Locate a buried **$180\\text{ km}$-wide crater** (Chicxulub, Yucatán Peninsula) dating to the *exact* same $66.0\\text{ Ma}$ using $^{40}\\mathrm{Ar}/^{39}\\mathrm{Ar}$.',
        'Below the clay seam: rich dinosaur and ammonite fossils. Immediately above: zero non-avian dinosaurs, fern-spore bloom marking global fire/darkness recovery.'
      ],
      result: 'Geochemistry, mineralogy, crater dating, and paleontology converged independently onto one global catastrophe.'
    },
    deepDive: [
      'Notice the **Great Dying (Permian–Triassic, 252 Ma)** dwarfed even Chicxulub—erasing ~81–96% of marine species via colossal **Siberian Traps** flood-basalt volcanism releasing massive $\\mathrm{CO_2}$, ocean warming, acidification, and widespread euxinia (anoxic $\\mathrm{H_2S}$-rich seas).',
      'Fossil taphonomy introduces severe preservation biases (soft-bodied organisms vanish except in rare *Lagerstätten* like Burgess Shale or Chengjiang), yet statistical capture–mark–recapture models correct sampling effort cleanly to reconstruct true biodiversity curves.'
    ],
    commonPitfall: 'Thinking evolution stopped after dinosaurs vanished or that mass extinctions select solely for "smarter" species. Catastrophes act like chaotic coin flips wiping out specialized giants regardless of long-term adaptation.',
    frontier: 'Paleoproteomics (extracting ancient collagen fragments) and CT synchrotron scanning peer inside intact amber and eggshells without destroying priceless fossils.'
  },
  'es-05': {
    fromScratch: [
      'All weather is simply the Sun heating Earth unevenly—roasting the equator while leaving the poles icy—and the atmosphere trying desperately to mix hot and cold back together.',
      'Warm air rises leaving **low pressure** (cloudy, stormy); cold air sinks bringing **high pressure** (clear, crisp). Add Earth’s daily spin (**Coriolis deflection**—bending moving air rightward in the Northern Hemisphere, leftward in the Southern) and straight north–south winds twist into jet streams, trade winds, and swirling hurricanes.'
    ],
    analogy: 'Try rolling a marble straight from the center of a spinning merry-go-round toward a friend on the rim: from above it goes straight, yet to riders on the platform it curves dramatically sideways—that apparent curve *is* the Coriolis effect.',
    workedExample: {
      title: 'Why Deserts Band Around $30^\\circ$ Latitude Worldwide',
      setup: 'Trace air moving in the tropical **Hadley Cell** from the equator to $30^\\circ\\text{ N/S}$.',
      steps: [
        'Intense sunlight heats moist equatorial air $\\to$ rises strongly, expands, cools, and dumps torrential **rainforest rain** near $0^\\circ$.',
        'Now bone-dry air flows poleward aloft (~12–15 km high), gets deflected eastward by Coriolis, and sinks back down near **$30^\\circ$ latitude**.',
        'Sinking air compresses and *warms adiabatically*, evaporating clouds completely.',
        'Check a world map at $30^\\circ$: Sahara, Arabian, Sonora, Kalahari, and Australian Outback deserts all lock onto the exact same sinking belt.'
      ],
      result: 'Three paired global circulation belts (Hadley, Ferrel, Polar) govern worldwide rainfall, deserts, and historic sailing trade winds.'
    },
    deepDive: [
      'Large-scale atmospheric winds outside the tropics obey **geostrophic balance**: pressure-gradient force cancels Coriolis force ($f\\mathbf{k}\\times\\mathbf{v} = -\\frac{1}{\\rho}\\nabla P$), forcing air to blow *parallel* to pressure isobars rather than straight into lows. That also explains why **hurricanes cannot form right on the equator** ($f = 2\\Omega\\sin\\phi = 0$).',
      'Moisture amplifies storms massively via **latent heat release**: condensing 1 gram of water vapor releases ~$2{,}500\\text{ J}$, fueling upward buoyancy inside thunderstorms and tropical cyclones, while Clausius–Clapeyron raises atmospheric water capacity ~**$7\\%$ per $1^\\circ\\text{C}$ warming**.'
    ],
    commonPitfall: 'Saying the Coriolis effect makes your *bathroom sink drain* spin clockwise vs. counterclockwise. Sink-scale times/sizes are $10^6\\times$ too small (Rossby number $\\gg 1$); drain swirl comes strictly from basin shape and residual jet swirl.',
    frontier: 'Kilometer-scale global storm-resolving simulations and machine-learning weather models now forecast extreme atmospheric rivers and hurricane tracks days earlier with sharply improved skill.'
  },
  'es-06': {
    fromScratch: [
      'Earth’s temperature sits inside one clean accounting balance: **sunlight energy arriving minus infrared heat escaping to space**. Without *any* greenhouse gases, Earth would be a frozen $-18^\\circ\\text{C}$ ($0^\\circ\\text{F}$) snowball.',
      'Trace gases like $\\mathrm{CO_2}$, water vapor, and methane let visible sunlight stream straight in—yet absorb and re-radiate outgoing infrared heat in all directions, acting like a cozy winter blanket raising average surface temperature to a livable **$+15^\\circ\\text{C}$ ($59^\\circ\\text{F}$)**. Thicken the blanket rapidly and the planet stores extra heat until rising temperature restores balance.'
    ],
    analogy: 'Think of a parked car in sunlight (though real glass traps convection too): shortwave sunlight slips easily through the windows, warms the dark seats, and the warmed interior struggles to dump heat quickly—leaving it warmer inside than outside.',
    workedExample: {
      title: 'Computing Earth’s Bare-Rock Equilibrium Temperature',
      setup: 'Incoming solar flux is $S = 1{,}361\\text{ W/m}^2$; Earth reflects $30\\%$ (*albedo* $\\alpha = 0.30$). Balance absorbed sunlight against Stefan–Boltzmann radiation $\\sigma T^4$.',
      steps: [
        'Divide by $4$ (ratio of sphere surface $4\\pi R^2$ to flat disk intercept $\\pi R^2$): absorbed flux $= \\frac{S(1-\\alpha)}{4} = \\frac{1361(0.70)}{4} \\approx \\mathbf{238\\text{ W/m}^2}$.',
        'Set $\\sigma T^4 = 238$ ($\\sigma = 5.67 \\times 10^{-8}\\text{ W/(m}^2\\text{K}^4)$).',
        'Solve: $T^4 = 4.20 \\times 10^9 \\implies T \\approx \\mathbf{255\\text{ K} = -18^\\circ\\text{C}}$.',
        'Compare observed surface mean **$+15^\\circ\\text{C}$ ($288\\text{ K}$)**: the natural greenhouse effect adds a massive **$+33^\\circ\\text{C}$**.'
      ],
      result: 'Basic radiative physics proves both why Earth is habitable *and* why doubling $\\mathrm{CO_2}$ adds $\\sim 3.7\\text{ W/m}^2$ radiative forcing.'
    },
    deepDive: [
      'Direct $\\mathrm{CO_2}$ forcing alone ($\\Delta T \\approx 1.1$–$1.2^\\circ\\text{C}$ per doubling) is strongly amplified by **positive feedbacks**: warmer air holds more **water vapor** (Clausius–Clapeyron, doubling forcing) and melts bright **snow/ice** into dark ocean (**ice–albedo feedback**). Net *Equilibrium Climate Sensitivity* (ECS) sits tightly around $2.5$–$4.0^\\circ\\text{C}$ per $\\mathrm{CO_2}$ doubling, checked independently by paleoclimate ice cores (Vostok/EPICA).',
      'Human fossil emissions move carbon from million-year geological storage straight into the fast atmosphere–ocean–biosphere loop; while oceans absorb ~25% (acidifying surface waters) and land sinks ~30%, roughly **20–30%** stays airborne for **millennia**.'
    ],
    commonPitfall: 'Claiming "water vapor is the strongest greenhouse gas, so $\\mathrm{CO_2}$ doesn’t matter." Water vapor *condenses out as rain in ~9 days* (a **feedback** responding to temperature), whereas $\\mathrm{CO_2}$ lingers for **centuries**—acting as the planet’s **master thermostat knob**.',
    frontier: 'Pinning down *cloud feedback* spread (low marine stratocumulus thinning vs. high anvil ice) and abrupt tipping elements (AMOC slowdown, permafrost methane, West Antarctic ice sheet) dominates modern climate physics.'
  },
  'es-07': {
    fromScratch: [
      'Oceans cover **71% of Earth’s surface** and act as the planet’s colossal heat battery—absorbing over **90%** of excess heat trapped by modern climate change. At the surface, prevailing winds spin giant circular **gyres** (like the Gulf Stream warming Europe).',
      'Deeper down runs a slow, thousand-year planetary conveyor belt (**thermohaline circulation**): cold, super-salty North Atlantic water turns denser than layers below, *sinks* to the ocean floor, snakes around Antarctica into the Pacific, and gently rises centuries later.'
    ],
    analogy: 'Think of the ocean’s upper warm layer and icy deep abyss like oil layered gently over thick honey—heat and oxygen mix down slowly unless winter cooling makes top water heavy enough to plunge.',
    workedExample: {
      title: 'Why Water Holds ~$4\\times$ More Heat Than Land (Coastal Moderation)',
      setup: 'Dump $1{,}000\\text{ kJ}$ of noon sun energy into $100\\text{ kg}$ of dry beach sand ($c \\approx 800\\text{ J/(kg}\\cdot\\text{K)}$) vs. $100\\text{ kg}$ of ocean water ($c = 4{,}184\\text{ J/(kg}\\cdot\\text{K)}$).',
      steps: [
        'Use $\\Delta T = Q / (mc)$.',
        '**Dry sand:** $\\Delta T = 10^6 / (100 \\times 800) = \\mathbf{+12.5^\\circ\\text{C}}$ (scorching feet fast).',
        '**Seawater:** $\\Delta T = 10^6 / (100 \\times 4{,}184) = \\mathbf{+2.4^\\circ\\text{C}}$—barely notices.',
        'Plus water mixes vertically and evaporates coolingly—explaining why San Francisco stays mild year-round while inland deserts swing $30^\\circ\\text{C}$ between noon and midnight.'
      ],
      result: 'Ocean heat capacity buffers global swings massively—and creates *thermal inertia* keeping seas rising decades after emissions drop.'
    },
    deepDive: [
      'Wind pushes ocean surfaces at $45^\\circ$ to wind direction; integrating spiraling layers downward gives **Ekman transport** at **$90^\\circ$ right** (Northern Hemisphere)—explaining rich *coastal upwelling* fisheries off Peru and California when alongshore winds push surface water offshore, pulling nutrient-rich deep water up. Westward intensification (Coriolis variation with latitude $\\beta$) compresses fast narrow currents like the Gulf Stream and Kuroshio.',
      'El Niño–Southern Oscillation (ENSO) couples Pacific trade winds and sea-surface temperatures every 2–7 years, rearranging rainfall, droughts, and fisheries across every continent.'
    ],
    commonPitfall: 'Saying "Europe is warm strictly because of the Gulf Stream." Atmospheric westerly wind transport of stored ocean heat actually accounts for most of Europe’s winter mildness alongside oceanic heat advection.',
    frontier: 'Autonomous Argo profiling floats (~4,000 drifting worldwide down to 2–6 km) track deep-ocean warming, salinity shifts, and acidification in near real time.'
  },
  'es-08': {
    fromScratch: [
      'Every drop of freshwater you drink rides the **hydrologic cycle**: sun evaporates ocean water (leaving salt behind), winds carry vapor over land, clouds condense rain and snow, rivers carve valleys downhill inside bowl-shaped **watersheds**, and deep soil sponge layers (**aquifers**) store water underground for centuries.',
      '**Geomorphology** shows how water, ice, wind, and gravity constantly sculpt mountains flat—fighting an endless tug-of-war against plate tectonics pushing them up.'
    ],
    analogy: 'A watershed is like a giant kitchen sink: every raindrop landing anywhere inside the outer rim drains down the exact same single drainpipe (river mouth)—so what happens uphill always arrives downstream.',
    workedExample: {
      title: 'Why Pumping Ancient Aquifers Faster Than Rain Refills Them Hits a Wall',
      setup: 'A farm valley aquifer holds $100\\text{ km}^3$ of groundwater. Natural rainfall recharge adds $1\\text{ km}^3/\\text{yr}$; irrigation pumps pull $3\\text{ km}^3/\\text{yr}$.',
      steps: [
        'Net stock change: $1 - 3 = \\mathbf{-2\\text{ km}^3/\\text{yr}}$.',
        'Water table drops every single year—making wells deeper and pumping energy costlier.',
        'At current pace, usable storage drains out in **~50 years** (plus coastal aquifers suffer irreversible **saltwater intrusion**, and clay compacts permanently causing **land subsidence**).',
        'Sustainable yield requires balancing extraction $\\le$ natural recharge ($1\\text{ km}^3/\\text{yr}$)—a classic stock–flow limit.'
      ],
      result: 'Fossil groundwater behaves like a finite mineral deposit, not an endless renewable river.'
    },
    deepDive: [
      'Subsurface groundwater moves remarkably slowly under **Darcy’s Law** ($Q = -KA\\frac{\\Delta h}{\\Delta L}$, often meters per year rather than river meters per second), meaning once persistent pollutants enter an aquifer they can contaminate wells for decades. Above ground, stream power tracks discharge times slope ($\\Omega = \\rho g Q S$), carving V-shaped fluvial canyons vs. U-shaped glacial valleys.',
      'Flood-frequency stats define a "100-year flood" as having a **$1\\%$ exceedance probability every single year**—meaning over a 30-year mortgage, the chance it strikes at least once is **$1 - 0.99^{30} = 26\\%$.**'
    ],
    commonPitfall: 'Thinking a "100-year flood" happens strictly once a century and resets safely afterward. Independent annual odds mean back-to-back "100-year" floods happen regularly—and climate non-stationarity shifts those odds upward.',
    frontier: 'GRACE satellite gravimetry detects invisible groundwater depletion directly from orbit by measuring tiny monthly shifts in Earth’s gravity field.'
  },
  'es-09': {
    fromScratch: [
      'Almost everything we know about stars, black holes, and galaxies arrives as a single gift: **light**. Astronomy reads light like a barcode: **brightness + distance** gives total power; **color peak** gives surface temperature (blue = blazing hot, red = cooler); **dark spectral lines** reveal exact chemical elements inside the star’s atmosphere.',
      'And when a star wobbles or moves toward/away from us, the **Doppler shift** slides those spectral lines subtly blue or red—letting astronomers catch invisible exoplanets orbiting trillions of miles away.'
    ],
    analogy: 'A prism splitting starlight acts like a chemical scanner at a crime scene: every element absorbs its own unique barcode of colors, identifying iron or helium millions of light-years away with 100% precision.',
    workedExample: {
      title: 'Finding a Star’s Surface Temperature From Peak Color (Wien’s Law)',
      setup: 'Use Wien’s Law $\\lambda_{\\max} T \\approx 2.90 \\times 10^6\\text{ nm}\\cdot\\text{K}$ for the Sun (peaks in green-yellow $\\lambda \\approx 500\\text{ nm}$) vs. red supergiant Betelgeuse ($\\lambda \\approx 830\\text{ nm}$).',
      steps: [
        '**Sun:** $T = \\frac{2.90 \\times 10^6}{500} = \\mathbf{5{,}800\\text{ K}}$ (matches measured photosphere $5{,}778\\text{ K}$).',
        '**Betelgeuse:** $T = \\frac{2.90 \\times 10^6}{830} \\approx \\mathbf{3{,}500\\text{ K}}$ (cool enough to glow deep amber-red).',
        'Now apply Stefan–Boltzmann ($L = 4\\pi R^2 \\sigma T^4$): Betelgeuse shines **$100{,}000\\times$ brighter** than the Sun despite being *cooler*—forcing its radius to be hundreds of times wider than Earth’s orbit.'
      ],
      result: 'Combining color + brightness weighs and sizes stars directly from light alone—no tape measure needed.'
    },
    deepDive: [
      'Celestial mechanics pairs Newton/Kepler orbits ($v_{\\text{circ}} = \\sqrt{GM/r}$, escape speed $\\sqrt{2GM/r}$) with parallax triangulation ($d\\text{ [pc]} = 1/p\\text{ [arcsec]}$)—the bottom rung of the **cosmic distance ladder**, extended via Cepheid period–luminosity variables and Type Ia supernovae.',
      'Modern astronomy spans the *entire* electromagnetic spectrum—plus **multi-messenger** signals (neutrinos from SN1987A, gravitational waves from neutron-star kilonovae)—piercing dust clouds that blind ordinary visible telescopes.'
    ],
    commonPitfall: 'Thinking telescopes primarily "magnify" tiny dots. Most research telescopes care far more about **light-gathering area** ($\\propto D^2$, seeing faint ancient objects) and **angular resolution** ($\\propto \\lambda/D$).',
    frontier: 'JWST transmission spectroscopy scans starlight filtering through rocky exoplanet atmospheres to hunt for water, methane, $\\mathrm{CO_2}$, and potential biosignatures.'
  },
  'es-10': {
    fromScratch: [
      'Our Solar System sorted itself by temperature inside a spinning disk of dust and gas 4.56 billion years ago. Close to the blazing young Sun (inside the **frost line**), only rock and metal could stay solid—building four small rocky **terrestrial worlds** (Mercury, Venus, Earth, Mars).',
      'Outside the frost line, water, ammonia, and methane froze into sticky ice pebbles—letting **gas and ice giants** (Jupiter, Saturn, Uranus, Neptune) snowball massive fast enough to trap thick hydrogen envelopes.'
    ],
    analogy: 'Think of baking cookies on a griddle hotter near the middle: near the flame only hard ceramic chips survive; farther out sticky icing clumps into giant snowballs.',
    workedExample: {
      title: 'Why Venus Is Hotter Than Mercury Despite Being Twice as Far',
      setup: 'Mercury receives **$4\\times$ more sunlight** per square meter than Venus, yet Venus’s surface sits at **$465^\\circ\\text{C}$** (melts lead) while Mercury averages $\\sim 167^\\circ\\text{C}$ (and drops to $-180^\\circ\\text{C}$ at night).',
      steps: [
        'Mercury has virtually zero atmosphere—sunlight hits rock, radiates straight back to space at night.',
        'Venus carries a crushing **92-bar atmosphere made of $96.5\\%$ $\\mathrm{CO_2}$** (Earth’s $\\mathrm{CO_2}$ is $0.04\\%$).',
        'A **runaway greenhouse effect** boiled ancient Venusian oceans into vapor, baked carbonate rocks into gas, and locked infrared heat under an impenetrable blanket.',
        'Result: Venus acts like a planetary convection oven hotter than Mercury’s sunlit side—even on Venus’s dark night side.'
      ],
      result: 'Planetary climate depends dramatically on **atmosphere composition**, not distance from the Sun alone.'
    },
    deepDive: [
      'Over 5,500 confirmed **exoplanets** shattered our neat textbook template: discoveries of "hot Jupiters" hugging their stars, ubiquitous "super-Earths" / "sub-Neptunes" (missing in our system), and resonant TRAPPIST-1 chains prove **planetary migration** via disk torques reshapes young solar systems violently.',
      'Habitability extends beyond Earth-like surface oceans to **tidal-heated subsurface oceans** beneath icy crusts on Europa (Jupiter) and Enceladus (Saturn)—expanding astrobiology’s search zone dramatically.'
    ],
    commonPitfall: 'Assuming seasons happen because Earth swings closer/farther from the Sun. Earth is actually *closest* in **January** (Northern winter)—seasons come strictly from Earth’s **$23.5^\\circ$ axial tilt** changing sunlight angle and day length.',
    frontier: 'Sample-return missions from asteroids (OSIRIS-REx, Hayabusa2) and Mars probe prebiotic organic delivery and early Solar System water origins.'
  },
  'es-11': {
    fromScratch: [
      'Every calcium atom in your bones, every iron atom in your blood, and every oxygen atom in your lungs was **forged inside the belly of an ancient dying star**. Stars spend billions of years balancing inward gravity against outward nuclear fusion pressure—fusing hydrogen into helium on the *main sequence*.',
      'What determines a star’s entire destiny? Practically one number: **its starting mass.** Lightweight stars sip fuel peacefully for **100+ billion years**; Sun-like stars puff gently into **white dwarfs**; heavyweight giants ($>8\\,M_\\odot$) burn bright, hit an un-burnable iron core, and detonate as **supernovae**—leaving behind city-sized **neutron stars** or **black holes**.'
    ],
    analogy: 'Imagine a gas-guzzling monster truck vs. a tiny scooter: the massive star has way *more* fuel tank, yet burns it so furiously fast ($L \\propto M^{3.5}$) that it runs dry **thousands of times sooner**.',
    workedExample: {
      title: 'Computing a Star’s Main-Sequence Lifetime From Its Mass',
      setup: 'Use scaling $\\tau \\approx 10\\text{ Gyr} \\times (M / M_\\odot)^{-2.5}$ to compare a $0.5\\,M_\\odot$ red dwarf, the Sun ($1\\,M_\\odot$), and a $10\\,M_\\odot$ blue giant.',
      steps: [
        '**Sun ($1\\,M_\\odot$):** $\\tau \\approx \\mathbf{10\\text{ billion years}}$ (currently ~4.6 Gyr halfway through).',
        '**Red dwarf ($0.5\\,M_\\odot$):** $0.5^{-2.5} \\approx 5.66 \\implies \\mathbf{56\\text{ billion years}}$ (longer than the current age of the universe—*zero* red dwarfs have ever died).',
        '**Blue giant ($10\\,M_\\odot$):** $10^{-2.5} \\approx 0.00316 \\implies \\mathbf{32\\text{ million years}}$—blink of an eye cosmically.'
      ],
      result: 'Massive stars seed galaxies quickly with heavy elements; tiny red dwarfs burn quietly across trillions of years.'
    },
    deepDive: [
      'The Hertzsprung–Russell (H–R) diagram plots luminosity vs. temperature, isolating the main sequence, red-giant branch, and degenerate white-dwarf cooling track. Chandrasekhar’s limit ($1.4\\,M_\\odot$) caps electron degeneracy support; beyond Tolman–Oppenheimer–Volkoff ($\\sim 2.1\\text{–}2.3\\,M_\\odot$), even neutron degeneracy fails—collapsing straight to a black hole.',
      'Elements heavier than iron (gold, platinum, uranium) cannot form via exothermic fusion—instead they forge via rapid neutron capture (**r-process**) inside violent **neutron-star mergers** (directly observed in GW170817) and rare supernovae.'
    ],
    commonPitfall: 'Assuming black holes act like giant cosmic vacuum cleaners sucking up everything around them. Replace the Sun instantly with a $1\\,M_\\odot$ black hole and Earth’s orbit stays **100% unchanged**—just totally dark.',
    frontier: 'How supermassive black holes ($10^9\\,M_\\odot$) grew so fast within the first 500 million years of cosmic history (direct-collapse seeds vs. super-Eddington accretion) is actively tested by JWST.'
  },
  'es-12': {
    fromScratch: [
      'Around **13.8 billion years ago**, the observable universe was unimaginably hot, dense, and compact—and then **space itself began stretching outward** (**Big Bang cosmology**). Notice galaxies aren’t flying *through* empty space away from an explosion center; the *fabric between galaxies is stretching* like dots drawn on an inflating balloon.',
      'Three rock-solid pillars prove it: **expanding galaxies** (Hubble’s law), the fading glowing echo of the hot early universe (**Cosmic Microwave Background**, CMB), and the exact baked-in recipe of light elements (**75% Hydrogen, 25% Helium**).'
    ],
    analogy: 'Bake raisin bread in an oven: every raisin watches *every other* raisin drift farther away—the farther a raisin starts, the faster it recedes—yet **no raisin sits at the "center" of the expansion.**',
    workedExample: {
      title: 'Estimating the Age of the Universe From Hubble’s Constant',
      setup: 'Use $H_0 \\approx 70\\text{ km/s/Mpc}$ (1 Megaparsec $\\approx 3.09 \\times 10^{19}\\text{ km}$) to run the cosmic movie backward.',
      steps: [
        'Velocity scales with distance: $v = H_0 d$. If speed stayed constant, time since $d = 0$ is simply $t_H = d/v = \\mathbf{1/H_0}$.',
        'Convert units carefully: $H_0 = \\frac{70}{3.09 \\times 10^{19}\\text{ s}} \\approx 2.27 \\times 10^{-18}\\text{ s}^{-1}$.',
        'Take reciprocal: $t_H = 1 / (2.27 \\times 10^{-18}) \\approx 4.41 \\times 10^{17}\\text{ s}$.',
        'Divide by seconds per year ($3.156 \\times 10^7$): **$t_H \\approx 14.0\\text{ billion years}$**.'
      ],
      result: 'Full $\\Lambda$CDM integration (gravity slowing early, dark energy accelerating late) locks the exact age at **$13.8\\text{ billion years}$**.'
    },
    deepDive: [
      'Cosmic energy density splits remarkably oddly: **~5% ordinary baryonic atoms**, **~27% cold dark matter** (non-luminous, needed for galaxy rotation curves, gravitational lensing, and CMB acoustic peaks), and **~68% dark energy** ($\\Lambda$, accelerating cosmic expansion since ~5 Gyr ago, discovered via dimmed Type Ia supernovae in 1998).',
      'Cosmic *inflation* explains why the CMB is uniform to $1$ part in $10^5$ across causally disconnected skies (horizon problem) and geometrically flat—while stretching microscopic quantum fluctuations into the giant galaxy-cluster seeds we see today.'
    ],
    commonPitfall: 'Confusing **dark matter** (attractive mass holding galaxies together) with **dark energy** (repulsive vacuum-like pressure accelerating expansion). Completely separate mysteries.',
    frontier: 'The **Hubble tension**—local supernova ladders measuring $H_0 \\approx 73$ vs. early-universe CMB fitting $H_0 \\approx 67$ ($>5\\sigma$ gap)—may signal either subtle hidden systematics or brand-new early-universe physics.'
  }
};
