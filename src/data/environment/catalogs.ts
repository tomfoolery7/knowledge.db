import type { ReferenceCatalog } from '../types';

export const ENVIRONMENT_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'equations',
    label: 'Core Equations',
    layout: 'accordion',
    groups: ['Ecology & Soil', 'Climate & Energy'],
    entries: [
      { id: 'eve-paw', name: 'Plant-Available Water', group: 'Ecology & Soil', summary: 'Usable soil moisture held between drainage and root wilting.', fields: [{ label: 'Formula', value: '$\\text{PAW} = \\theta_{\\text{FC}} - \\theta_{\\text{PWP}}$' }, { label: 'Peak', value: 'Silt loam maximizes available storage.' }], relatedChapter: '02' },
      { id: 'eve-msy', name: 'Maximum Sustainable Yield', group: 'Ecology & Soil', summary: 'Peak theoretical harvest under logistic stock regrowth.', fields: [{ label: 'Formula', value: '$\\text{MSY} = rK / 4$' }, { label: 'Stock Level', value: 'Occurs at $N = K/2$.' }], relatedChapter: '08' },
      { id: 'eve-sar', name: 'Species–Area Law', group: 'Ecology & Soil', summary: 'Power-law decline in native biodiversity as habitat shrinks.', fields: [{ label: 'Formula', value: '$S = cA^z \\; (z \\approx 0.25)$' }, { label: 'Rule of thumb', value: '90% habitat loss $\\to$ ~50% species lost.' }], relatedChapter: '09' },
      { id: 'eve-tcre', name: 'Cumulative Warming (TCRE)', group: 'Climate & Energy', summary: 'Near-linear warming response to total cumulative CO2 emitted.', fields: [{ label: 'Relation', value: '$\\Delta T \\propto \\sum E_{\\text{CO}_2}$' }, { label: 'Policy Link', value: 'Defines remaining carbon budget.' }], relatedChapter: '11' },
      { id: 'eve-lcoe', name: 'Levelized Cost of Energy', group: 'Climate & Energy', summary: 'Discounted lifecycle cost per MWh of electricity generated.', fields: [{ label: 'Formula', value: '$\\text{PV(Costs)} / \\text{PV(MWh)}$' }, { label: 'Caveat', value: 'Ignores grid firming & transmission.' }], relatedChapter: '12' },
    ],
  },
  {
    id: 'cycles',
    label: 'Biogeochemical Cycles',
    layout: 'grid',
    groups: ['Global Cycles', 'Pollutants'],
    entries: [
      { id: 'evc-c', name: 'Carbon Cycle', group: 'Global Cycles', summary: 'Air–ocean–biosphere–rock carbon exchanges driving climate.', fields: [{ label: 'Disturbance', value: 'Fossil CO2 & land use.' }, { label: 'Timescale', value: 'Centuries to millennia.' }], relatedChapter: '01' },
      { id: 'evc-n', name: 'Nitrogen Cycle', group: 'Global Cycles', summary: 'Fixation, nitrification, and denitrification governing fertility.', fields: [{ label: 'Driver', value: 'Haber–Bosch fertilizer.' }, { label: 'Risk', value: 'Hypoxia & N2O.' }], relatedChapter: '01' },
      { id: 'evc-p', name: 'Phosphorus Cycle', group: 'Global Cycles', summary: 'Slow rock-weathering nutrient with no gas phase.', fields: [{ label: 'Risk', value: 'Freshwater algal blooms.' }, { label: 'Supply', value: 'Finite mined rock.' }], relatedChapter: '01' },
      { id: 'evc-pm', name: 'PM2.5 Particulates', group: 'Pollutants', summary: 'Respirable soot/aerosols harming lungs and heart.', fields: [{ label: 'Source', value: 'Combustion, wildfires.' }, { label: 'Control', value: 'Clean air filters, EVs.' }], relatedChapter: '10' },
      { id: 'evc-hg', name: 'Methylmercury', group: 'Pollutants', summary: 'Neurotoxic metal biomagnifying up aquatic food chains.', fields: [{ label: 'Peak', value: 'Large apex fish.' }, { label: 'Action', value: 'Coal scrubbers, treaty.' }], relatedChapter: '10' },
      { id: 'evc-pfas', name: 'PFAS Compounds', group: 'Pollutants', summary: 'Ultra-persistent fluorinated chemicals resisting decay.', fields: [{ label: 'Risk', value: 'Bioaccumulation.' }, { label: 'Fix', value: 'Upstream substitution.' }], relatedChapter: '10' },
    ],
  },
  {
    id: 'energy',
    label: 'Energy & Agro Tools',
    layout: 'grid',
    groups: ['Clean Power', 'Sustainable Farms'],
    entries: [
      { id: 'evg-pv', name: 'Utility Solar PV', group: 'Clean Power', summary: 'Silicon panels turning sunlight directly into cheap DC electricity.', fields: [{ label: 'CF', value: '18–28%.' }, { label: 'Strength', value: 'Fastest modular scale.' }], relatedChapter: '12' },
      { id: 'evg-wind', name: 'Onshore/Offshore Wind', group: 'Clean Power', summary: 'High-altitude turbines harvesting kinetic airflow.', fields: [{ label: 'CF', value: '30–50%.' }, { label: 'Strength', value: 'Low lifecycle CO2.' }], relatedChapter: '12' },
      { id: 'evg-nuc', name: 'Fission / Geothermal', group: 'Clean Power', summary: 'Weather-independent zero-carbon baseload heat and power.', fields: [{ label: 'CF', value: '80–92%.' }, { label: 'Role', value: 'Firm grid anchor.' }], relatedChapter: '12' },
      { id: 'evg-drip', name: 'Subsurface Drip', group: 'Sustainable Farms', summary: 'Targeted root-zone watering cutting evaporation losses.', fields: [{ label: 'Efficiency', value: '90–95%.' }, { label: 'Fit', value: 'Arid orchards & rows.' }], relatedChapter: '03' },
      { id: 'evg-ipm', name: 'IPM Thresholds', group: 'Sustainable Farms', summary: 'Biological & ecological pest suppression before spraying.', fields: [{ label: 'Goal', value: 'Protect predators.' }, { label: 'Metric', value: 'Economic injury level.' }], relatedChapter: '05' },
      { id: 'evg-burn', name: 'Prescribed Fire', group: 'Sustainable Farms', summary: 'Low-intensity controlled clearing of ladder fuel.', fields: [{ label: 'Timing', value: 'Cool humid windows.' }, { label: 'Payoff', value: 'Prevents crown fires.' }], relatedChapter: '07' },
    ],
  },
];
