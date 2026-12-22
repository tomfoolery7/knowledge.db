import type { ReferenceCatalog } from '../types';

export const RELIGION_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'traditions',
    label: 'World Traditions',
    layout: 'accordion',
    groups: ['Dharmic & East Asian', 'Abrahamic & Indigenous'],
    entries: [
      { id: 'rt-hindu', name: 'Hinduism', group: 'Dharmic & East Asian', summary: 'Pluralistic family centered on dharma, karma, moksha, and bhakti.', fields: [{ label: 'Texts', value: 'Vedas, Upanishads, Gita.' }], relatedChapter: '06' },
      { id: 'rt-jain', name: 'Jainism', group: 'Dharmic & East Asian', summary: 'Radical non-violence (ahimsa) and many-sided epistemology.', fields: [{ label: 'Principle', value: 'Anekantavada.' }], relatedChapter: '06' },
      { id: 'rt-budd', name: 'Buddhism', group: 'Dharmic & East Asian', summary: 'Diagnoses craving (tanha) toward awakening and compassion.', fields: [{ label: 'Paths', value: 'Theravada, Mahayana, Zen.' }], relatedChapter: '07' },
      { id: 'rt-jud', name: 'Judaism', group: 'Abrahamic & Indigenous', summary: 'Covenant ethics, Shabbat sacred time, and Talmudic debate.', fields: [{ label: 'Texts', value: 'Tanakh & Talmud.' }], relatedChapter: '08' },
      { id: 'rt-chr', name: 'Christianity', group: 'Abrahamic & Indigenous', summary: 'Trinity, incarnation, sacraments across Orthodox/Catholic/Protestant.', fields: [{ label: 'Texts', value: 'Old & New Testaments.' }], relatedChapter: '09' },
      { id: 'rt-isl', name: 'Islam', group: 'Abrahamic & Indigenous', summary: 'Indivisible tawhid, Five Pillars, fiqh law, and Sufi inward path.', fields: [{ label: 'Texts', value: 'Quran & Hadith.' }], relatedChapter: '10' },
    ],
  },
  {
    id: 'concepts',
    label: 'Comparative Concepts',
    layout: 'grid',
    groups: ['Ritual & Text', 'Ethics & Thought'],
    entries: [
      { id: 'rc-lim', name: 'Liminality', group: 'Ritual & Text', summary: 'Threshold suspension bridging old and new social identities.', fields: [{ label: 'Scholar', value: 'Victor Turner.' }], relatedChapter: '03' },
      { id: 'rc-can', name: 'Canonization', group: 'Ritual & Text', summary: 'Historical selection defining authoritative sacred texts.', fields: [{ label: 'Tool', value: 'Philology & redaction.' }], relatedChapter: '04' },
      { id: 'rc-herm', name: 'Orthodoxy vs. Orthopraxy', group: 'Ritual & Text', summary: 'Right doctrinal belief balanced against right daily practice.', fields: [{ label: 'Lens', value: 'Comparative.' }], relatedChapter: '05' },
      { id: 'rc-theo', name: 'Theodicy', group: 'Ethics & Thought', summary: 'Defenses addressing evil alongside divine goodness and power.', fields: [{ label: 'Example', value: 'Free-will / soul-making.' }], relatedChapter: '13' },
      { id: 'rc-wu', name: 'Wu Wei', group: 'Ethics & Thought', summary: 'Effortless natural alignment without forced friction.', fields: [{ label: 'Origin', value: 'Daoism.' }], relatedChapter: '07' },
      { id: 'rc-syn', name: 'Syncretism', group: 'Ethics & Thought', summary: 'Creative fusion of ancestral and contact-era religious forms.', fields: [{ label: 'Context', value: 'Diaspora & contact.' }], relatedChapter: '11' },
    ],
  },
  {
    id: 'texts',
    label: 'Major Scriptural Corpora',
    layout: 'grid',
    groups: ['Oral-First', 'Commentary'],
    entries: [
      { id: 'rx-vedas', name: 'Vedas & Upanishads', group: 'Oral-First', summary: 'Sanskrit hymns and philosophical inquiry into Atman–Brahman.', fields: [{ label: 'Class', value: 'Shruti (“heard”).' }], relatedChapter: '04' },
      { id: 'rx-qur', name: 'Quran', group: 'Oral-First', summary: 'Recited Arabic revelation emphasizing tawhid, mercy, and justice.', fields: [{ label: 'Mode', value: 'Oral recitation core.' }], relatedChapter: '10' },
      { id: 'rx-sutra', name: 'Tripitaka / Sutras', group: 'Oral-First', summary: 'Early Buddhist sermons, monastic discipline, and analysis.', fields: [{ label: 'Spread', value: 'Pali, Sanskrit, Chinese.' }], relatedChapter: '07' },
      { id: 'rx-tal', name: 'Talmud', group: 'Commentary', summary: 'Multi-generational debate uniting law, ethics, and narrative.', fields: [{ label: 'Structure', value: 'Mishnah + Gemara.' }], relatedChapter: '08' },
      { id: 'rx-taf', name: 'Tafsir & Fiqh', group: 'Commentary', summary: 'Quranic exegesis and flexible legal reasoning schools.', fields: [{ label: 'Method', value: 'Analogy & consensus.' }], relatedChapter: '10' },
      { id: 'rx-bhash', name: 'Vedanta Bhashyas', group: 'Commentary', summary: 'Philosophical commentaries unifying non-dual or devotional schools.', fields: [{ label: 'Thinker', value: 'Adi Shankara.' }], relatedChapter: '06' },
    ],
  },
];
