import type { ReferenceCatalog } from '../types';

export const SOCIOLOGY_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'frameworks',
    label: 'Core Frameworks',
    layout: 'accordion',
    groups: ['Classic', 'Contemporary'],
    entries: [
      { id: 'sf-func', name: 'Functionalism', group: 'Classic', summary: 'Views institutions as organs sustaining stability and solidarity.', fields: [{ label: 'Key Concept', value: 'Social facts & anomie.' }], relatedChapter: '02' },
      { id: 'sf-conf', name: 'Conflict Theory', group: 'Classic', summary: 'Highlights class, power, and struggle over scarce resources.', fields: [{ label: 'Key Concept', value: 'Inequality & ideology.' }], relatedChapter: '02' },
      { id: 'sf-dram', name: 'Dramaturgy', group: 'Classic', summary: 'Everyday life as staged front- and back-stage performance.', fields: [{ label: 'Author', value: 'Erving Goffman.' }], relatedChapter: '07' },
      { id: 'sf-inter', name: 'Intersectionality', group: 'Contemporary', summary: 'Overlapping class, race, and gender systems interact nonlinearly.', fields: [{ label: 'Author', value: 'Kimberlé Crenshaw.' }], relatedChapter: '02' },
      { id: 'sf-sts', name: 'Actor-Network / STS', group: 'Contemporary', summary: 'Treats tools, algorithms, and humans as co-producing society.', fields: [{ label: 'Focus', value: 'Values inside tech.' }], relatedChapter: '12' },
    ],
  },
  {
    id: 'capitals',
    label: 'Capitals & Ties',
    layout: 'grid',
    groups: ['Capitals', 'Networks'],
    entries: [
      { id: 'sc-econ', name: 'Economic Capital', group: 'Capitals', summary: 'Liquid money, property, and productive assets.', fields: [{ label: 'Role', value: 'Compounds directly.' }], relatedChapter: '08' },
      { id: 'sc-cult', name: 'Cultural Capital', group: 'Capitals', summary: 'Degrees, accent, fluency, and insider tastes.', fields: [{ label: 'Role', value: 'Passes via family.' }], relatedChapter: '08' },
      { id: 'sc-soc', name: 'Social Capital', group: 'Capitals', summary: 'Trusted relationships providing referrals and aid.', fields: [{ label: 'Role', value: 'Unlocks opportunity.' }], relatedChapter: '08' },
      { id: 'sc-weak', name: 'Weak Ties', group: 'Networks', summary: 'Acquaintance bridges delivering fresh external info.', fields: [{ label: 'Author', value: 'Mark Granovetter.' }], relatedChapter: '10' },
      { id: 'sc-hole', name: 'Structural Hole', group: 'Networks', summary: 'Gap between clusters offering brokerage value.', fields: [{ label: 'Author', value: 'Ronald Burt.' }], relatedChapter: '10' },
      { id: 'sc-homo', name: 'Homophily', group: 'Networks', summary: 'Sorting toward similar peers reinforcing silos.', fields: [{ label: 'Risk', value: 'Echo chambers.' }], relatedChapter: '10' },
    ],
  },
  {
    id: 'methods',
    label: 'Field Toolkit',
    layout: 'grid',
    groups: ['Fieldwork', 'Deep Time'],
    entries: [
      { id: 'sm-eth', name: 'Ethnography', group: 'Fieldwork', summary: 'Immersive long-term study inside lived communities.', fields: [{ label: 'Output', value: 'Thick description.' }], relatedChapter: '03' },
      { id: 'sm-cons', name: 'Informed Consent', group: 'Fieldwork', summary: 'Ethical protection ensuring voluntary participation.', fields: [{ label: 'Core', value: 'No coercion.' }], relatedChapter: '03' },
      { id: 'sm-surv', name: 'Probability Survey', group: 'Fieldwork', summary: 'Random sampling quantifying population prevalence.', fields: [{ label: 'Edge', value: 'Broad reach.' }], relatedChapter: '03' },
      { id: 'sm-strat', name: 'Stratigraphy', group: 'Deep Time', summary: 'Excavating undisturbed soil layers sequentially.', fields: [{ label: 'Rule', value: 'In situ context.' }], relatedChapter: '05' },
      { id: 'sm-lidar', name: 'Airborne LiDAR', group: 'Deep Time', summary: 'Laser scanning revealing buried cities under jungle.', fields: [{ label: 'Edge', value: 'Non-invasive.' }], relatedChapter: '05' },
      { id: 'sm-adna', name: 'Paleogenomics', group: 'Deep Time', summary: 'Ancient DNA tracking hominin mixing and migration.', fields: [{ label: 'Edge', value: 'Direct ancestry.' }], relatedChapter: '04' },
    ],
  },
];
