import type { ReferenceCatalog } from '../types';

export const LITERATURE_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'devices',
    label: 'Rhetorical & Poetic Devices',
    layout: 'accordion',
    groups: ['Figurative Meaning', 'Sound & Structure'],
    entries: [
      { id: 'ld-meta', name: 'Metaphor', group: 'Figurative Meaning', summary: 'Direct conceptual mapping transferring traits between domains.', fields: [{ label: 'Example', value: '“All the world’s a stage.”' }], relatedChapter: '07' },
      { id: 'ld-meton', name: 'Metonymy', group: 'Figurative Meaning', summary: 'Refers to an entity via closely associated attribute.', fields: [{ label: 'Example', value: '“The White House issued...”' }], relatedChapter: '07' },
      { id: 'ld-irony', name: 'Dramatic Irony', group: 'Figurative Meaning', summary: 'Audience knows critical truth hidden from characters.', fields: [{ label: 'Effect', value: 'Heightened tragic tension.' }], relatedChapter: '08' },
      { id: 'ld-anaph', name: 'Anaphora', group: 'Sound & Structure', summary: 'Repetition of opening phrase across successive clauses.', fields: [{ label: 'Effect', value: 'Rhythmic persuasive climb.' }], relatedChapter: '06' },
      { id: 'ld-enjamb', name: 'Enjambment', group: 'Sound & Structure', summary: 'Syntax running unbroken past a poetic line ending.', fields: [{ label: 'Effect', value: 'Momentum & double meaning.' }], relatedChapter: '07' },
    ],
  },
  {
    id: 'families',
    label: 'Language Families',
    layout: 'grid',
    groups: ['Eurasia', 'Africa & Pacific'],
    entries: [
      { id: 'lf-ie', name: 'Indo-European', group: 'Eurasia', summary: 'Largest speaker family spanning Europe, Iran, and South Asia.', fields: [{ label: 'Method', value: 'PIE cognate shifts.' }], relatedChapter: '04' },
      { id: 'lf-st', name: 'Sino-Tibetan', group: 'Eurasia', summary: 'Rich tonal and isolating languages across East Asia.', fields: [{ label: 'Examples', value: 'Mandarin, Tibetan.' }], relatedChapter: '04' },
      { id: 'lf-ural', name: 'Uralic', group: 'Eurasia', summary: 'Agglutinative family with vowel harmony.', fields: [{ label: 'Examples', value: 'Finnish, Hungarian.' }], relatedChapter: '02' },
      { id: 'lf-nc', name: 'Niger-Congo', group: 'Africa & Pacific', summary: 'Vast noun-class family including Bantu languages.', fields: [{ label: 'Examples', value: 'Swahili, Yoruba.' }], relatedChapter: '04' },
      { id: 'lf-afro', name: 'Afroasiatic', group: 'Africa & Pacific', summary: 'Triconsonantal root morphology across North Africa & Levant.', fields: [{ label: 'Examples', value: 'Arabic, Hebrew, Somali.' }], relatedChapter: '04' },
      { id: 'lf-aust', name: 'Austronesian', group: 'Africa & Pacific', summary: 'Maritime spread from Taiwan to Madagascar & Easter Island.', fields: [{ label: 'Examples', value: 'Malay, Hawaiian.' }], relatedChapter: '04' },
    ],
  },
  {
    id: 'theories',
    label: 'Critical Lenses',
    layout: 'grid',
    groups: ['Text-Centered', 'Context-Centered'],
    entries: [
      { id: 'lt-new', name: 'New Criticism', group: 'Text-Centered', summary: 'Close reading of internal ambiguity and form.', fields: [{ label: 'Bracket', value: 'Author intent.' }], relatedChapter: '10' },
      { id: 'lt-struct', name: 'Structuralism', group: 'Text-Centered', summary: 'Maps deep binary codes and narrative grammar.', fields: [{ label: 'Origin', value: 'Saussure.' }], relatedChapter: '06' },
      { id: 'lt-decon', name: 'Deconstruction', group: 'Text-Centered', summary: 'Surfaces internal tensions undermining fixed binaries.', fields: [{ label: 'Thinker', value: 'Jacques Derrida.' }], relatedChapter: '10' },
      { id: 'lt-herm', name: 'Hermeneutics', group: 'Context-Centered', summary: 'Part–whole circle uniting text and historical horizon.', fields: [{ label: 'Thinker', value: 'Gadamer.' }], relatedChapter: '10' },
      { id: 'lt-post', name: 'Postcolonialism', group: 'Context-Centered', summary: 'Audits imperial representation, silence, and hybridity.', fields: [{ label: 'Thinker', value: 'Edward Said.' }], relatedChapter: '10' },
      { id: 'lt-med', name: 'Agenda-Setting', group: 'Context-Centered', summary: 'Tracks how news salience steers public priorities.', fields: [{ label: 'Thinkers', value: 'McCombs & Shaw.' }], relatedChapter: '13' },
    ],
  },
];
