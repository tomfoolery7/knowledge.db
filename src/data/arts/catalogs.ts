import type { ReferenceCatalog } from '../types';

export const ARTS_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'principles',
    label: 'Design Principles',
    layout: 'accordion',
    groups: ['Perception', 'Craft'],
    entries: [
      { id: 'ap-gest', name: 'Gestalt Proximity', group: 'Perception', summary: 'Close items read automatically as unified functional groups.', fields: [{ label: 'Benefit', value: 'Drops excess borders.' }], relatedChapter: '02' },
      { id: 'ap-neg', name: 'Negative Space (Ma)', group: 'Perception', summary: 'Purposeful emptiness framing key silhouettes and focus.', fields: [{ label: 'Role', value: 'Hierarchy & calm.' }], relatedChapter: '01' },
      { id: 'ap-aff', name: 'Affordance & Signifier', group: 'Craft', summary: 'Physical or visual clues making action immediately intuitive.', fields: [{ label: 'Thinker', value: 'Don Norman.' }], relatedChapter: '13' },
      { id: 'ap-grid', name: 'Modular Grid', group: 'Craft', summary: 'Consistent columns, baselines, and gutters harmonizing layout.', fields: [{ label: 'Origin', value: 'Swiss Style.' }], relatedChapter: '13' },
      { id: 'ap-tect', name: 'Tectonic Honesty', group: 'Craft', summary: 'Showing authentic load path and material behavior clearly.', fields: [{ label: 'Domain', value: 'Architecture.' }], relatedChapter: '08' },
    ],
  },
  {
    id: 'movements',
    label: 'Major Movements',
    layout: 'grid',
    groups: ['Pre-1900', 'Modern & Beyond'],
    entries: [
      { id: 'am-ren', name: 'Renaissance', group: 'Pre-1900', summary: 'Linear perspective, anatomy, and luminous oil glazing.', fields: [{ label: 'Hub', value: 'Florence & Venice.' }], relatedChapter: '03' },
      { id: 'am-song', name: 'Song Ink Landscape', group: 'Pre-1900', summary: 'Monumental vertical mountain scrolls inviting slow wandering.', fields: [{ label: 'Focus', value: 'Atmospheric depth.' }], relatedChapter: '03' },
      { id: 'am-imp', name: 'Impressionism', group: 'Pre-1900', summary: 'Broken outdoor color capturing fleeting atmospheric light.', fields: [{ label: 'Spark', value: 'Photography & tubes.' }], relatedChapter: '04' },
      { id: 'am-cub', name: 'Cubism', group: 'Modern & Beyond', summary: 'Simultaneous geometric viewpoints flattened on canvas.', fields: [{ label: 'Pioneers', value: 'Braque & Picasso.' }], relatedChapter: '04' },
      { id: 'am-bau', name: 'Bauhaus / Swiss', group: 'Modern & Beyond', summary: 'Functional geometric form uniting craft, type, and industry.', fields: [{ label: 'Maxim', value: 'Less, but better.' }], relatedChapter: '13' },
      { id: 'am-conc', name: 'Conceptual Art', group: 'Modern & Beyond', summary: 'Elevates governing concept and context above object craft.', fields: [{ label: 'Spark', value: 'Duchamp readymades.' }], relatedChapter: '04' },
    ],
  },
  {
    id: 'music-terms',
    label: 'Music & Stage Systems',
    layout: 'grid',
    groups: ['Music', 'Stage & Film'],
    entries: [
      { id: 'as-cof', name: 'Circle of Fifths', group: 'Music', summary: 'Cyclic key-signature wheel built on 3:2 fifth intervals.', fields: [{ label: 'Use', value: 'Smooth modulation.' }], relatedChapter: '06' },
      { id: 'as-ctp', name: 'Counterpoint', group: 'Music', summary: 'Independent simultaneous melodies locked in harmonic fit.', fields: [{ label: 'Master', value: 'J. S. Bach.' }], relatedChapter: '06' },
      { id: 'as-son', name: 'Sonata Form', group: 'Music', summary: 'Exposition, development tension, and home recapitulation.', fields: [{ label: 'Era', value: 'Classical symphonies.' }], relatedChapter: '07' },
      { id: 'as-kul', name: 'Kuleshov Effect', group: 'Stage & Film', summary: 'Emotion synthesized in the cut between adjacent shots.', fields: [{ label: 'Domain', value: 'Film montage.' }], relatedChapter: '10' },
      { id: 'as-bre', name: 'Epic Theater', group: 'Stage & Film', summary: 'Breaks fourth wall to invite critical civic reflection.', fields: [{ label: 'Pioneer', value: 'Bertolt Brecht.' }], relatedChapter: '11' },
      { id: 'as-lab', name: 'Laban Effort', group: 'Stage & Film', summary: 'Profiles dance qualities across space, weight, time, flow.', fields: [{ label: 'Domain', value: 'Choreography.' }], relatedChapter: '12' },
    ],
  },
];
