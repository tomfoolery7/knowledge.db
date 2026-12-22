import type { Chapter, GlossaryEntry, QuizQuestion } from '../types';

export const PHILOSOPHY_EXTRA_CHAPTER: Chapter = {
  id: 'phil-13',
  number: '02',
  slug: 'medieval-islamic-renaissance-philosophy',
  part: 'Foundations, Mind & Knowledge',
  domain: 'Medieval & Renaissance',
  title: 'Medieval, Islamic & Renaissance Philosophy',
  subtitle: 'Scholastic synthesis, falsafa, essence vs. existence, universals, nominalism, and humanist revival.',
  summary: 'How thinkers across Baghdad, Córdoba, Paris, and Florence bridged Greek metaphysics with monotheistic theology and modern science.',
  readTime: '7 min read',
  sections: [
    {
      id: 'falsafa-and-kalam',
      title: 'The Islamic Golden Age: Falsafa and Kalam',
      paragraphs: [
        'When Roman institutions fragmented in Western Europe, Aristotelian and Neoplatonic philosophy flourished inside the Abbasid translation movement in Baghdad and across Al-Andalus. Philosophers (*falsafa*) like Ibn Sina (Avicenna) and Ibn Rushd (Averroes) did not merely preserve Greek texts; they restructured metaphysics by distinguishing *essence* (what a thing is) from *existence* (that it is).',
        'Ibn Sina argued that contingent beings do not contain their own necessity, requiring a single Necessary Existent (*wajib al-wujud*) in whom essence and existence coincide. Al-Ghazali later challenged causal necessity inside *kalam* theology—anticipating Hume by arguing that fire and burning are habitually paired rather than logically entangled—while Ibn Rushd defended Aristotelian causal reasoning as fully compatible with scripture.',
      ],
      keyPoints: [
        { term: 'Essence vs. Existence', detail: 'Distinguishing a thing’s defining concept from the fact of its actual instantiation.' },
        { term: 'Floating Man', detail: 'Ibn Sina’s sensory-deprivation thought experiment asserting direct self-awareness of the soul prior to bodily perception.' },
        { term: 'Occasionalism', detail: 'Al-Ghazali’s view that God directly sustains every causal event rather than creatures possessing independent causal power.' },
      ],
    },
    {
      id: 'scholasticism-and-universals',
      title: 'Scholasticism, Faith, Reason, and the Problem of Universals',
      paragraphs: [
        'Latin Scholasticism fused rediscovered Aristotelian logic (largely transmitted through Arabic and Hebrew translations, alongside Moses Maimonides’ *Guide for the Perplexed*) with Christian theology in emerging medieval universities. Thomas Aquinas synthesized faith and reason through his Five Ways and natural law ethics, maintaining that empirical observation and rational demonstration complement revealed doctrine.',
        'At the center of medieval metaphysics stood the *Problem of Universals*: do shared properties like "redness" or "humanity" exist independently outside minds (realism), solely inside concepts (conceptualism), or merely as linguistic labels attached to similar particulars (nominalism)? William of Ockham’s razor and nominalism pared away unnecessary metaphysical entities, clearing intellectual ground for modern empiricism and experimental science.',
      ],
      comparison: {
        heading: 'Three Positions on Universals',
        columns: ['Position', 'Where Universals Exist', 'Key Proponent'],
        rows: [
          ['Realism', 'Independently in reality or within particulars', 'Plato / Duns Scotus'],
          ['Conceptualism', 'As shared mental abstractions formed from experience', 'Peter Abelard'],
          ['Nominalism', 'Only as general words/names applied to similar individuals', 'William of Ockham'],
        ],
      },
    },
    {
      id: 'renaissance-humanism',
      title: 'Renaissance Humanism and the Turn to Inquiry',
      paragraphs: [
        'From the fourteenth to sixteenth centuries, Renaissance humanism shifted scholarly priority back toward original Greek and Latin manuscripts, philological accuracy, civic virtue, and direct observation of nature. Thinkers like Petrarch, Erasmus, and Michel de Montaigne revived classical skepticism and ethical introspection, while Niccolò Machiavelli separated political analysis from idealized moral theology.',
        'This pivot from deference to inherited commentaries toward critical text verification and empirical curiosity directly prepared the ground for Descartes, Bacon, and the Scientific Revolution.',
      ],
      principle: {
        label: 'Ockham’s Razor',
        statement: 'Entities should not be multiplied beyond necessity: among competing explanations accounting for the same facts, prefer the one requiring fewer unverified posits.',
        attribution: 'William of Ockham (c. 1287–1347)',
      },
    },
  ],
  thinkers: [
    { name: 'Ibn Sina (Avicenna)', years: '980–1037', contribution: 'Distinguished essence from existence; formulated the Necessary Existent and Floating Man thought experiment.' },
    { name: 'Al-Ghazali', years: '1058–1111', contribution: 'Critiqued Aristotelian causal necessity in The Incoherence of the Philosophers.' },
    { name: 'Thomas Aquinas', years: '1225–1274', contribution: 'Harmonized Aristotelian philosophy with Christian theology and systematized natural law ethics.' },
    { name: 'William of Ockham', years: 'c. 1287–1347', contribution: 'Defended nominalism and parsimony in metaphysics, paving the way for early modern empiricism.' },
  ],
  coreTerms: ['Falsafa', 'Necessary Existent', 'Occasionalism', 'Scholasticism', 'Problem of Universals', 'Nominalism', 'Natural Law', 'Ockham’s Razor'],
  takeaways: [
    'Medieval Islamic, Jewish, and Christian thinkers did not merely copy Greece—they transformed metaphysics via essence/existence and modal necessity.',
    'The Problem of Universals shaped modern debates between scientific realism, abstraction, and nominalism.',
    'Nominalism and Renaissance philological humanism eroded deference to authority and primed the Scientific Revolution.',
  ],
};

export const PHILOSOPHY_EXTRA_GLOSSARY: GlossaryEntry[] = [
  { term: 'Falsafa', domain: 'Medieval & Renaissance', chapterNumber: '02', definition: 'Arabic tradition of systematic Greek-inspired philosophy developed by thinkers such as Ibn Sina and Ibn Rushd.' },
  { term: 'Occasionalism', domain: 'Medieval & Renaissance', chapterNumber: '02', definition: 'Doctrine that apparent physical causes are occasions for direct divine action rather than autonomous causal powers.' },
  { term: 'Nominalism', domain: 'Medieval & Renaissance', chapterNumber: '02', definition: 'Metaphysical view holding that only individual particulars exist, while universals are merely shared names or labels.' },
  { term: 'Ockham’s Razor', domain: 'Medieval & Renaissance', chapterNumber: '02', definition: 'Methodological principle favoring simpler explanations that introduce fewer unnecessary entities.' },
];

export const PHILOSOPHY_EXTRA_QUIZ: QuizQuestion[] = [
  {
    id: 'phil-q-med1',
    chapterNumber: '02',
    domain: 'Medieval & Renaissance',
    prompt: 'Which medieval philosophical position claims that universal terms like "justice" or "cat" exist only as names applied to similar particular things?',
    options: ['Platonic realism', 'Nominalism', 'Occasionalism', 'Neoplatonism'],
    correctIndex: 1,
    explanation: 'Nominalism, championed by William of Ockham, denies mind-independent universal entities and treats general terms as linguistic labels.',
  },
];
