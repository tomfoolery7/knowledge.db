import type { ReferenceCatalog } from '../types';

export const LAW_CATALOGS: ReferenceCatalog[] = [
  {
    id: 'doctrines',
    label: 'Core Doctrines',
    layout: 'accordion',
    groups: ['Constitutional & Public', 'Private & Criminal'],
    entries: [
      { id: 'ld-sep', name: 'Separation of Powers', group: 'Constitutional & Public', summary: 'Horizontal split across lawmaking, enforcement, and adjudication.', fields: [{ label: 'Goal', value: 'Check arbitrary tyranny.' }], relatedChapter: '02' },
      { id: 'ld-stare', name: 'Stare Decisis', group: 'Constitutional & Public', summary: 'Common-law obligation to honor settled appellate precedent.', fields: [{ label: 'Benefit', value: 'Legal predictability.' }], relatedChapter: '08' },
      { id: 'ld-prop', name: 'Proportionality Test', group: 'Constitutional & Public', summary: 'Checks whether rights limits are necessary and least intrusive.', fields: [{ label: 'Use', value: 'Global constitutional courts.' }], relatedChapter: '09' },
      { id: 'ld-neg', name: 'Negligence Elements', group: 'Private & Criminal', summary: 'Duty, breach of reasonable care, causation, and proven injury.', fields: [{ label: 'Standard', value: 'Preponderance (>50%).' }], relatedChapter: '11' },
      { id: 'ld-brd', name: 'Beyond a Reasonable Doubt', group: 'Private & Criminal', summary: 'Criminal conviction bar guarding against wrongful imprisonment.', fields: [{ label: 'Rationale', value: 'Blackstone’s error asymmetry.' }], relatedChapter: '12' },
    ],
  },
  {
    id: 'theories',
    label: 'Political Frameworks',
    layout: 'grid',
    groups: ['Domestic', 'Global'],
    entries: [
      { id: 'lt-contract', name: 'Social Contract', group: 'Domestic', summary: 'Legitimacy rooted in rational citizen consent.', fields: [{ label: 'Key', value: 'Locke & Rawls.' }], relatedChapter: '01' },
      { id: 'lt-duv', name: 'Duverger’s Law', group: 'Domestic', summary: 'Winner-take-all districts breed two-party systems.', fields: [{ label: 'Contrast', value: 'PR fuels coalitions.' }], relatedChapter: '04' },
      { id: 'lt-olson', name: 'Collective Action', group: 'Domestic', summary: 'Small intense lobbies beat dispersed majorities.', fields: [{ label: 'Driver', value: 'Free-riding.' }], relatedChapter: '04' },
      { id: 'lt-real', name: 'Realism', group: 'Global', summary: 'States chase survival and power under anarchy.', fields: [{ label: 'Risk', value: 'Security dilemma.' }], relatedChapter: '06' },
      { id: 'lt-lib', name: 'Liberal Institutionalism', group: 'Global', summary: 'Treaties and trade stabilize mutual compliance.', fields: [{ label: 'Mechanism', value: 'Shadow of future.' }], relatedChapter: '06' },
      { id: 'lt-con', name: 'Constructivism', group: 'Global', summary: 'Shared norms and identities redefine threat.', fields: [{ label: 'Example', value: 'Nuclear taboo.' }], relatedChapter: '06' },
    ],
  },
  {
    id: 'institutions',
    label: 'Legal Institutions',
    layout: 'grid',
    groups: ['Courts', 'Rules'],
    entries: [
      { id: 'li-icj', name: 'ICJ', group: 'Courts', summary: 'UN principal court resolving disputes between states.', fields: [{ label: 'Seat', value: 'The Hague.' }], relatedChapter: '07' },
      { id: 'li-icc', name: 'ICC', group: 'Courts', summary: 'Prosecutes individuals for genocide & war crimes.', fields: [{ label: 'Rule', value: 'Complementarity.' }], relatedChapter: '07' },
      { id: 'li-common', name: 'Common Law', group: 'Rules', summary: 'Precedent-driven judge-refined legal family.', fields: [{ label: 'Style', value: 'Adversarial.' }], relatedChapter: '08' },
      { id: 'li-civil', name: 'Civil Law', group: 'Rules', summary: 'Comprehensive Roman-derived statutory code family.', fields: [{ label: 'Style', value: 'Inquisitorial.' }], relatedChapter: '08' },
      { id: 'li-geneva', name: 'Geneva Conventions', group: 'Rules', summary: 'Core laws protecting civilians and wounded in war.', fields: [{ label: 'Status', value: 'Near-universal.' }], relatedChapter: '07' },
      { id: 'li-admin', name: 'Notice-and-Comment', group: 'Rules', summary: 'Public transparency step inside agency rulemaking.', fields: [{ label: 'Check', value: 'Hard-look review.' }], relatedChapter: '10' },
    ],
  },
];
