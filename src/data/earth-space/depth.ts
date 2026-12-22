import type { ChapterDepthMap } from '../depthHelper';

export const EARTH_SPACE_DEPTH: ChapterDepthMap = {
  'es-01': {
    0: [
      'Direct drilling penetrates only ~12 km of Earth’s 6,371 km radius, so deep structure comes from seismic tomography: primary compressional waves (P-waves) traverse both solids and liquids, while secondary shear waves (S-waves) halt abruptly at the liquid iron–nickel outer core, producing crisp shadow zones that map layer thickness, temperature, and density.',
    ],
    1: [
      'Earth’s crust consists overwhelmingly of silicate minerals built from $\\text{SiO}_4^{4-}$ tetrahedra linking into isolated islands, chains, sheets, and 3D frameworks. Increasing silica polymerization raises magma viscosity and traps dissolved gases, directly controlling whether volcanic eruptions flow calmly or explode catastrophically.',
    ],
  },
  'es-02': {
    0: [
      'Plate motion is driven chiefly by slab pull—dense, cooled oceanic lithosphere sinking into the mantle at subduction zones—aided by ridge push off elevated mid-ocean ridges. Continental crust, thicker and richer in buoyant silica, resists subduction and accumulates across billions of years like permanent rafts.',
    ],
    1: [
      'Because seismic magnitude scales logarithmically, each single unit step reflects ~10× greater wave amplitude and ~31.6× more released elastic energy. Consequently, rare megathrust earthquakes at locked subduction zones dominate global seismic energy release far beyond thousands of small tremors.',
    ],
  },
  'es-03': {
    0: [
      'Steno’s relative rules (superposition, original horizontality, cross-cutting relationships) establish which rock units or faults came first without specifying years. Unconformities—buried erosional gaps—warn geologists that sedimentary records preserve discontinuous snapshots rather than unbroken tapes of time.',
    ],
    1: [
      'Absolute clocks exploit invariant radioactive decay ($N(t) = N_0 e^{-\\lambda t}$) inside sealed mineral crystals such as zircon, which incorporates uranium while rejecting initial lead during crystallization. Concordant agreement across independent U–Pb, K–Ar, and Rb–Sr decay systems locks down Earth’s age at $4.54\\,\\text{Ga}$ with sub-percent uncertainty.',
    ],
  },
  'es-04': {
    0: [
      'Early life radically re-engineered the planet’s atmosphere: cyanobacterial oxygenic photosynthesis precipitated massive banded iron formations before driving the Great Oxidation Event (~2.4 Ga), removing atmospheric methane, triggering Snowball Earth glaciations, and eventually enabling high-energy aerobic multicellularity.',
    ],
    1: [
      'All five major Phanerozoic mass extinctions correlate with rapid environmental perturbations—massive flood-basalt volcanism, runaway ocean acidification/anoxia, or the Chicxulub asteroid impact—that pushed ecosystems past recovery thresholds faster than adaptation could respond, repeatedly resetting dominant clades.',
    ],
  },
  'es-05': {
    0: [
      'Over 99% of atmospheric mass sits below 50 km, yet vertical thermal inversions separate dynamic weather inside the troposphere from the stable, ozone-heated stratosphere. Solar heating concentrates near the equator, driving rising air, latent heat release, and global overturning cells linking tropical rain belts to subtropical deserts.',
    ],
    1: [
      'Because Earth rotates beneath moving air masses, the Coriolis deflection steers winds right in the Northern Hemisphere and left in the Southern Hemisphere—turning pressure-gradient inflow into spinning cyclones and jet streams while splitting single pole-to-equator circulation into three distinct Hadley, Ferrel, and polar cells.',
    ],
  },
  'es-06': {
    0: [
      'Earth intercepts shortwave solar radiation and re-emits longwave infrared heat; absent greenhouse gases, planetary blackbody equilibrium would freeze oceans at roughly $-18\\,^\\circ\\text{C}$. Trace gases ($\\text{H}_2\\text{O}, \\text{CO}_2, \\text{CH}_4$) absorb specific infrared vibrational bands and radiate half back downward, raising effective emitting altitude and warming the surface to $\\sim 15\\,^\\circ\\text{C}$.',
    ],
    1: [
      'Amplifying feedbacks double or triple direct radiative forcing: warming melts bright ice (lowering albedo) and boosts atmospheric water vapor via the Clausius–Clapeyron relation (~7% per $^\\circ\\text{C}$). Over millions of years, the slow silicate-weathering thermostat buffers planetary climate, whereas rapid fossil combustion acts far faster than geological drawdown.',
    ],
  },
  'es-07': {
    0: [
      'Surface ocean gyres mirror wind belts twisted by Ekman transport (net water drift $90^\\circ$ from wind stress), driving nutrient-rich coastal upwelling that anchors global fisheries. Deeper down, dense salty water sinking in the North Atlantic and Southern Ocean powers global thermohaline circulation redistributing heat over roughly millennial timescales.',
    ],
    1: [
      'Gravitational gradients from the Moon and Sun stretch oceans into twin tidal bulges modulated by basin geometry and continental shelves. Meanwhile, ocean uptake of anthropogenic $\\text{CO}_2$ forms carbonic acid, lowering carbonate-ion availability required by corals, pteropods, and calcifying plankton.',
    ],
  },
  'es-08': {
    0: [
      'Groundwater flows slowly through porous rock and sediment according to Darcy’s law ($Q = -K A \\frac{\\Delta h}{\\Delta L}$), where hydraulic conductivity varies across ten orders of magnitude between fractured gravel and impermeable clay. Pumping fossil aquifers faster than recharge compacts pore spaces permanently, causing irreversible land subsidence.',
    ],
    1: [
      'Landscapes balance tectonic uplift against erosive rivers and glaciers wearing down relief over geologic time. River meanders migrate via helical secondary currents that erode outer cut banks and deposit inner point bars, continuously reshaping fertile floodplains.',
    ],
  },
  'es-09': {
    0: [
      'Measuring cosmic distances relies on a calibrated ladder: geometric trigonometric parallax anchors nearby stars, period–luminosity relations in Cepheid variables extend across nearby galaxies, and standardized Type Ia supernovae probe billions of light-years—meaning errors in the lowest rung propagate outward through every higher step.',
    ],
    1: [
      'Almost everything known about stars arrives encoded in light. Wien’s law maps blackbody peak wavelength to surface temperature, spectral absorption lines fingerprint chemical composition and radial velocity via Doppler shifts, and telescope angular resolution obeys $\\theta \\approx 1.22 \\lambda / D$—driving giant apertures and multi-dish interferometry.',
    ],
  },
  'es-10': {
    0: [
      'Beyond the protoplanetary frost line, water, ammonia, and methane condensed into solid ices—multiplying available core mass so giant planets accreted massive hydrogen–helium envelopes rapidly before solar winds cleared the disk. Closer in, only refractory metals and silicates survived, yielding smaller rocky terrestrial worlds.',
    ],
    1: [
      'Comparative planetology reveals how identical solar inputs produce radically different climates: runaway greenhouse trapping baked Venus past $460\\,^\\circ\\text{C}$, lost magnetic shielding and weak gravity stripped Mars’s early atmosphere, while tidal flexing heats subsurface liquid oceans beneath icy crusts on Europa and Enceladus.',
    ],
  },
  'es-11': {
    0: [
      'Main-sequence stars self-regulate via hydrostatic equilibrium: core fusion pressure balances inward gravity, and higher-mass stars burn exponentially faster ($L \\propto M^{3.5}$), living millions rather than trillions of years. Plotting luminosity against surface temperature (the H–R diagram) reveals clean evolutionary tracks from main sequence to giants and remnants.',
    ],
    1: [
      'Stellar nucleosynthesis forges elements up to iron through successive fusion shells; because fusing iron absorbs rather than releases energy, massive cores collapse violently into neutron stars or black holes, dispersing heavy elements created via rapid neutron capture ($r$-process) in supernovae and neutron-star mergers.',
    ],
  },
  'es-12': {
    0: [
      'Hubble–Lemaître expansion ($v = H_0 d$) reflects the stretching of spacetime itself rather than galaxies flying through fixed void from a central explosion. Redshifted 2.7 K cosmic microwave background radiation captures the exact opaque-to-transparent recombination epoch ~380,000 years post-Big Bang, with tiny $10^{-5}$ ripples seeding all later galaxies.',
    ],
    1: [
      'Galaxy rotation curves, gravitational lensing, and CMB acoustic peaks independently converge on $\\Lambda$CDM: roughly 5% ordinary baryonic matter, 27% non-baryonic cold dark matter, and 68% dark energy accelerating cosmic expansion. Resolving the persistent discrepancy between local and early-universe $H_0$ estimates remains a leading frontier.',
    ],
  },
};
