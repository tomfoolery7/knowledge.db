import type { Chapter, GlossaryEntry, QuizQuestion } from '../types';

export const RELIGION_EXTRA_CHAPTER: Chapter = {
  id: 'rel-13',
  number: '12',
  slug: 'zoroastrianism-sikhism-bahai',
  part: 'World Traditions & Modernity',
  domain: 'Comparative Traditions',
  title: 'Zoroastrianism, Sikhism, Baháʼí & Pluralist Traditions',
  subtitle: 'Cosmic ethical dualism, Guru Granth Sahib and seva, progressive revelation, and cross-tradition synthesis.',
  summary: 'Distinctive historical faiths—often overlooked in East/West surveys—that shaped monotheism, egalitarian service, and global religious pluralism.',
  readTime: '6 min read',
  sections: [
    {
      id: 'zoroastrianism',
      title: 'Zoroastrianism: Cosmic Order, Choice, and Early Eschatology',
      paragraphs: [
        'Emerging in ancient Iran from the hymns (*Gathas*) attributed to Zarathustra, Zoroastrianism centers on Ahura Mazda (Wise Lord) and the moral choice facing every person between *asha* (truth, cosmic order) and *druj* (falsehood, chaos). Fire serves not as an idol but as a visible symbol of purity and divine light.',
        'Though its modern population is small (including Parsi communities in India), Zoroastrian concepts—a final moral reckoning, cosmic struggle between good and evil, resurrection, and linear history—profoundly influenced Second Temple Judaism, early Christianity, and Islam.',
      ],
      keyPoints: [
        { term: 'Asha vs. Druj', detail: 'Active ethical commitment to truth, good thoughts, good words, and good deeds sustains cosmic order.' },
        { term: 'Linear Eschatology', detail: 'History moves purposefully toward final renewal (*frashokereti*) rather than repeating endlessly.' },
      ],
    },
    {
      id: 'sikhism',
      title: 'Sikhism: Sovereign Unity, Service, and the Living Guru',
      paragraphs: [
        'Founded by Guru Nanak (1469–1539) in the Punjab—at the cultural crossroads of Hindu and Islamic traditions—Sikhism proclaims one formless, transcendent creator (*Ik Onkar*) while rejecting caste hierarchy, ritual exclusivity, and ascetic withdrawal from society. Spiritual liberation grows through honest labor (*kirat karo*), remembrance of the divine name (*naam japo*), and selfless sharing (*wand chhako*).',
        'Following ten historical Gurus, Guru Gobind Singh institutionalized the egalitarian *Khalsa* community in 1699 and vested eternal spiritual authority in the scripture itself, the *Guru Granth Sahib*. Communal kitchens (*langar*) enact social equality daily by serving free vegetarian meals to all visitors seated side by side.',
      ],
      comparison: {
        heading: 'Three Distinct Frameworks Compared',
        columns: ['Tradition', 'Core Principle', 'Signature Institution / Text'],
        rows: [
          ['Zoroastrianism', 'Active choice for asha (truth) vs. druj', 'Gathas, sacred fire temples'],
          ['Sikhism', 'Ik Onkar, egalitarian service & devotion', 'Guru Granth Sahib, Khalsa, langar'],
          ['Baháʼí Faith', 'Progressive revelation & unity of humanity', 'Kitáb-i-Aqdas, elected councils'],
        ],
      },
    },
    {
      id: 'bahai-and-pluralism',
      title: 'The Baháʼí Faith and Progressive Revelation',
      paragraphs: [
        'Originating in nineteenth-century Persia through the teachings of Baháʼu’lláh, the Baháʼí Faith advances *progressive revelation*: the claim that major historical religions—including Abraham, Moses, Krishna, Buddha, Zoroaster, Jesus, and Muhammad—are sequential chapters of one unfolding divine education tailored to humanity’s maturity. It combines global unity and gender equality with governance through elected local, national, and international councils rather than professional clergy.',
      ],
    },
  ],
  thinkers: [
    { name: 'Zarathustra (Zoroaster)', years: 'c. 1500–1000 BCE (debated)', contribution: 'Composed the Gathas framing human agency around truth (asha), falsehood (druj), and moral accountability.' },
    { name: 'Guru Nanak', years: '1469–1539', contribution: 'Founded Sikhism, teaching Ik Onkar, gender and caste equality, and devotion integrated with daily labor.' },
    { name: 'Baháʼu’lláh', years: '1817–1892', contribution: 'Articulated progressive revelation, universal peace, and the unity of religion and science.' },
  ],
  coreTerms: ['Asha', 'Ahura Mazda', 'Ik Onkar', 'Guru Granth Sahib', 'Khalsa', 'Langar', 'Progressive Revelation', 'Seva'],
  takeaways: [
    'Zoroastrian ethical dualism and linear eschatology left deep structural echoes across later Abrahamic traditions.',
    'Sikhism fuses monotheistic devotion with radical social egalitarianism enacted through langar and selfless seva.',
    'The Baháʼí concept of progressive revelation models one structured theological response to global religious diversity.',
  ],
};

export const RELIGION_EXTRA_GLOSSARY: GlossaryEntry[] = [
  { term: 'Asha', domain: 'Comparative Traditions', chapterNumber: '12', definition: 'Zoroastrian principle of truth, cosmic order, and righteousness aligned with Ahura Mazda.' },
  { term: 'Langar', domain: 'Comparative Traditions', chapterNumber: '12', definition: 'Sikh communal kitchen serving free meals to all people seated equally, challenging caste and status divides.' },
  { term: 'Ik Onkar', domain: 'Comparative Traditions', chapterNumber: '12', definition: 'Opening Sikh formula affirming one indivisible, formless divine reality.' },
  { term: 'Progressive Revelation', domain: 'Comparative Traditions', chapterNumber: '12', definition: 'Baháʼí doctrine viewing major world religions as successive, historically adapted stages of one continuous revelation.' },
];

export const RELIGION_EXTRA_QUIZ: QuizQuestion[] = [
  {
    id: 'rel-q-cmp1',
    chapterNumber: '12',
    domain: 'Comparative Traditions',
    prompt: 'Which Sikh practice directly enacts equality by providing free communal meals to everyone regardless of background or status?',
    options: ['Seva meditation only', 'Langar', 'Frashokereti', 'Monastic renunciation'],
    correctIndex: 1,
    explanation: 'Langar—the Sikh community kitchen where everyone sits and eats together—was instituted to dissolve caste, wealth, and status barriers.',
  },
];
