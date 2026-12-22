import type { ReferenceCatalog } from '../types';

export const PHILOSOPHY_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'fallacies',
    label: 'Thought Experiments',
    layout: 'accordion',
    groups: ['Mind & Knowledge', 'Ethics & Metaphysics'],
    entries: [
      { id: 'pt-gettier', name: 'Gettier Clock Case', group: 'Mind & Knowledge', summary: 'Stopped clock read at the right hour defeats classical JTB.', fields: [{ label: 'Lesson', value: 'Exclude epistemic luck.' }], relatedChapter: '04' },
      { id: 'pt-mary', name: 'Mary’s Room', group: 'Mind & Knowledge', summary: 'Monochrome vision expert leaves to see red for the first time.', fields: [{ label: 'Target', value: 'Tests physicalism vs. qualia.' }], relatedChapter: '06' },
      { id: 'pt-theseus', name: 'Ship of Theseus', group: 'Ethics & Metaphysics', summary: 'Every plank replaced gradually—is it still the same ship?', fields: [{ label: 'Target', value: 'Persistence & identity.' }], relatedChapter: '05' },
      { id: 'pt-trolley', name: 'Trolley Problem', group: 'Ethics & Metaphysics', summary: 'Divert switch vs. push bystander to save five lives.', fields: [{ label: 'Target', value: 'Deontology vs. utility.' }], relatedChapter: '07' },
      { id: 'pt-veil', name: 'Veil of Ignorance', group: 'Ethics & Metaphysics', summary: 'Design social rules blind to your future wealth or talent.', fields: [{ label: 'Target', value: 'Impartial distributive justice.' }], relatedChapter: '09' },
    ],
  },
  {
    id: 'branches',
    label: 'Core Traditions',
    layout: 'grid',
    groups: ['Analytic & Western', 'Global'],
    entries: [
      { id: 'pb-virtue', name: 'Virtue Ethics', group: 'Analytic & Western', summary: 'Character habits aiming at flourishing via golden mean.', fields: [{ label: 'Anchor', value: 'Aristotle.' }], relatedChapter: '07' },
      { id: 'pb-deon', name: 'Deontology', group: 'Analytic & Western', summary: 'Universalizable duty honoring persons as ends in themselves.', fields: [{ label: 'Anchor', value: 'Kant.' }], relatedChapter: '07' },
      { id: 'pb-util', name: 'Utilitarianism', group: 'Analytic & Western', summary: 'Maximize impartial aggregate welfare across sentient life.', fields: [{ label: 'Anchor', value: 'Bentham & Mill.' }], relatedChapter: '07' },
      { id: 'pb-conf', name: 'Confucianism', group: 'Global', summary: 'Cultivating relational benevolence (ren) and civic ritual (li).', fields: [{ label: 'Focus', value: 'Social harmony.' }], relatedChapter: '13' },
      { id: 'pb-budd', name: 'Madhyamaka Buddhism', group: 'Global', summary: 'Interdependence and emptiness dissolving rigid self-grasping.', fields: [{ label: 'Anchor', value: 'Nagarjuna.' }], relatedChapter: '13' },
      { id: 'pb-ubuntu', name: 'Ubuntu', group: 'Global', summary: 'Shared humanity grounding moral worth in community.', fields: [{ label: 'Maxim', value: 'I am because we are.' }], relatedChapter: '13' },
    ],
  },
  {
    id: 'epistemic',
    label: 'Scientific Criteria',
    layout: 'grid',
    groups: ['Epistemology', 'Science'],
    entries: [
      { id: 'pe-jtb', name: 'JTB + Safety', group: 'Epistemology', summary: 'Belief could not easily have been false in nearby scenarios.', fields: [{ label: 'Role', value: 'Post-Gettier fix.' }], relatedChapter: '04' },
      { id: 'pe-rel', name: 'Reliabilism', group: 'Epistemology', summary: 'Justification flows from truth-tracking cognitive processes.', fields: [{ label: 'Type', value: 'Externalist.' }], relatedChapter: '04' },
      { id: 'pe-fals', name: 'Falsifiability', group: 'Science', summary: 'Claims must risk clear disconfirmation by observation.', fields: [{ label: 'Thinker', value: 'Karl Popper.' }], relatedChapter: '11' },
      { id: 'pe-para', name: 'Paradigm', group: 'Science', summary: 'Shared scientific exemplars, methods, and normal puzzles.', fields: [{ label: 'Thinker', value: 'Thomas Kuhn.' }], relatedChapter: '11' },
      { id: 'pe-duhem', name: 'Duhem–Quine', group: 'Science', summary: 'Hypotheses face evidence as interconnected bundles.', fields: [{ label: 'Effect', value: 'Underdetermination.' }], relatedChapter: '11' },
      { id: 'pe-is', name: 'Is–Ought Barrier', group: 'Science', summary: 'Facts require value premises to imply moral action.', fields: [{ label: 'Thinker', value: 'David Hume.' }], relatedChapter: '08' },
    ],
  },
];
