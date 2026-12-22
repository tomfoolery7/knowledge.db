import type { ReferenceCatalog } from '../types';

export const EARTH_SPACE_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'eras',
    label: 'Geologic Eons & Eras',
    layout: 'accordion',
    groups: ['Precambrian', 'Phanerozoic'],
    entries: [
      { id: 'eg-hadean', name: 'Hadean Eon', group: 'Precambrian', summary: 'Magma ocean, Moon-forming giant impact, early crust and zircon crystals.', fields: [{ label: 'Span', value: '4.54 – 4.0 Ga' }, { label: 'Highlight', value: 'Oldest terrestrial minerals (~4.4 Ga).' }, { label: 'Driver', value: 'Heavy bombardment & intense internal heat.' }], relatedChapter: '03' },
      { id: 'eg-archean', name: 'Archean Eon', group: 'Precambrian', summary: 'First cratons, oceans, anoxic atmosphere, and earliest microbial life.', fields: [{ label: 'Span', value: '4.0 – 2.5 Ga' }, { label: 'Highlight', value: 'Stromatolites & early photosynthesis.' }, { label: 'Atmosphere', value: 'Essentially oxygen-free.' }], relatedChapter: '04' },
      { id: 'eg-protero', name: 'Proterozoic Eon', group: 'Precambrian', summary: 'Great Oxidation Event, eukaryotic cells, and Snowball Earth glaciations.', fields: [{ label: 'Span', value: '2.5 Ga – 539 Ma' }, { label: 'Highlight', value: 'Banded iron formations & Ediacaran biota.' }, { label: 'Milestone', value: 'Free oxygen reshapes ocean chemistry.' }], relatedChapter: '04' },
      { id: 'eg-paleo', name: 'Paleozoic Era', group: 'Phanerozoic', summary: 'Cambrian explosion through fish, land plants, coal swamps, and Pangaea.', fields: [{ label: 'Span', value: '539 – 252 Ma' }, { label: 'End Boundary', value: 'End-Permian Great Dying (>80% marine loss).' }, { label: 'Life', value: 'Vertebrates & forests colonize land.' }], relatedChapter: '04' },
      { id: 'eg-meso', name: 'Mesozoic Era', group: 'Phanerozoic', summary: 'Breakup of Pangaea, warm greenhouse climate, dinosaurs, and flowering plants.', fields: [{ label: 'Span', value: '252 – 66 Ma' }, { label: 'End Boundary', value: 'Chicxulub asteroid impact (K–Pg).' }, { label: 'Tectonics', value: 'Atlantic Ocean opens.' }], relatedChapter: '02' },
      { id: 'eg-ceno', name: 'Cenozoic Era', group: 'Phanerozoic', summary: 'Radiation of mammals, Himalayan uplift, Pleistocene ice ages, and humans.', fields: [{ label: 'Span', value: '66 Ma – Present' }, { label: 'Climate', value: 'Gradual cooling into glacial cycles.' }, { label: 'Highlight', value: 'Modern ecosystems & Homo sapiens.' }], relatedChapter: '06' },
    ],
  },
  {
    id: 'solar',
    label: 'Solar System Worlds',
    layout: 'grid',
    groups: ['Inner Rocky', 'Outer Giants'],
    entries: [
      { id: 'es-mercury', name: 'Mercury', group: 'Inner Rocky', summary: 'Cratered airless innermost world with oversized iron core.', fields: [{ label: 'Orbit', value: '$0.39\\,\\text{AU}$' }, { label: 'Hallmark', value: 'Extreme day–night swing (~600 K).' }], relatedChapter: '10' },
      { id: 'es-venus', name: 'Venus', group: 'Inner Rocky', summary: 'Earth-sized rocky planet locked in runaway $\\text{CO}_2$ greenhouse.', fields: [{ label: 'Orbit', value: '$0.72\\,\\text{AU}$' }, { label: 'Surface', value: '$\\sim 465^\\circ\\text{C}$, 92 bar pressure.' }], relatedChapter: '10' },
      { id: 'es-earth', name: 'Earth', group: 'Inner Rocky', summary: 'Active plate tectonics, global dynamo, liquid oceans, and biosphere.', fields: [{ label: 'Orbit', value: '$1.00\\,\\text{AU}$' }, { label: 'Hallmark', value: 'Only confirmed life-bearing world.' }], relatedChapter: '01' },
      { id: 'es-mars', name: 'Mars', group: 'Inner Rocky', summary: 'Cold desert world preserving ancient river valleys and giant shield volcanoes.', fields: [{ label: 'Orbit', value: '$1.52\\,\\text{AU}$' }, { label: 'Hallmark', value: 'Thin $\\text{CO}_2$ air (~6 mbar).' }], relatedChapter: '10' },
      { id: 'es-jupiter', name: 'Jupiter', group: 'Outer Giants', summary: 'Largest planet; hydrogen–helium giant shielding inner worlds dynamically.', fields: [{ label: 'Orbit', value: '$5.20\\,\\text{AU}$' }, { label: 'Moons', value: 'Galilean worlds including ocean moon Europa.' }], relatedChapter: '10' },
      { id: 'es-saturn', name: 'Saturn', group: 'Outer Giants', summary: 'Low-density gas giant ringed by bright water-ice particles.', fields: [{ label: 'Orbit', value: '$9.58\\,\\text{AU}$' }, { label: 'Moons', value: 'Titan (methane lakes) & Enceladus (plumes).' }], relatedChapter: '10' },
    ],
  },
  {
    id: 'cycles',
    label: 'Laws & Scales',
    layout: 'grid',
    groups: ['Earth', 'Cosmos'],
    entries: [
      { id: 'ec-darcy', name: 'Darcy’s Law', group: 'Earth', summary: 'Proportionality governing groundwater flow through porous rock.', fields: [{ label: 'Formula', value: '$Q = -KA\\,dh/dl$' }, { label: 'Domain', value: 'Aquifers & reservoir engineering.' }], relatedChapter: '08' },
      { id: 'ec-stefan', name: 'Stefan–Boltzmann Law', group: 'Earth', summary: 'Thermal emission flux grows as fourth power of temperature.', fields: [{ label: 'Formula', value: '$F = \\sigma T^4$' }, { label: 'Role', value: 'Stabilizes planetary radiation budget.' }], relatedChapter: '06' },
      { id: 'ec-decay', name: 'Radioactive Half-Life', group: 'Earth', summary: 'Exponential parent-to-daughter clock pinning deep-time strata.', fields: [{ label: 'Formula', value: '$N(t) = N_0 (1/2)^{t/t_{1/2}}$' }, { label: 'Use', value: 'Absolute rock & fossil dating.' }], relatedChapter: '03' },
      { id: 'ec-wien', name: 'Wien’s Displacement Law', group: 'Cosmos', summary: 'Hotter blackbodies peak at proportionally shorter wavelengths.', fields: [{ label: 'Formula', value: '$\\lambda_{\\max} T = 2.898\\times 10^{-3}\\,\\text{m}\\cdot\\text{K}$' }, { label: 'Use', value: 'Stellar surface temperature from color.' }], relatedChapter: '09' },
      { id: 'ec-chandra', name: 'Chandrasekhar Limit', group: 'Cosmos', summary: 'Upper mass threshold separating white dwarfs from collapsing cores.', fields: [{ label: 'Value', value: '$\\approx 1.4\\,M_\\odot$' }, { label: 'Impact', value: 'Sets Type Ia supernova standard candle.' }], relatedChapter: '11' },
      { id: 'ec-hubble', name: 'Hubble–Lemaître Law', group: 'Cosmos', summary: 'Linear scaling of galaxy recession speed with proper distance.', fields: [{ label: 'Formula', value: '$v = H_0 d$' }, { label: 'Value', value: '$H_0 \\approx 67\\text{–}73\\,\\text{km/s/Mpc}$' }], relatedChapter: '12' },
    ],
  },
];
