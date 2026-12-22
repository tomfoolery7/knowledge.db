import type { Chapter, GlossaryEntry, QuizQuestion } from '../types';

export const LITERATURE_EXTRA_CHAPTER: Chapter = {
  id: 'lit-13',
  number: '09',
  slug: 'drama-tragedy-comedy-stagecraft',
  part: 'Poetics, Narrative & World Literature',
  domain: 'Drama',
  title: 'Drama, Tragedy, Comedy & Stagecraft',
  subtitle: 'Dramatic action, Aristotle’s Poetics, hamartia, catharsis, dramatic irony, comic structure, and modern theater.',
  summary: 'How plays differ structurally from prose fiction—building meaning through live spoken conflict, withheld information, and enacted reversal.',
  readTime: '7 min read',
  sections: [
    {
      id: 'aristotle-and-tragedy',
      title: 'Action Over Summary: Aristotle’s Poetics and Tragedy',
      paragraphs: [
        'Unlike narrative fiction—which mediates events through a teller’s voice—drama eliminates the narrator and forces meaning into visible action, dialogue, silence, and physical space. In the *Poetics*, Aristotle ranked *plot* (*mythos*) as the soul of tragedy, arguing that reversal (*peripeteia*) and recognition (*anagnorisis*) hit hardest when they follow logically from character decisions rather than random coincidence.',
        'Rather than portraying flawless heroes struck down arbitrarily, classical tragedy often hinges on *hamartia* (a misstep, blind spot, or structural error in judgment) culminating in *catharsis*—the emotional clarification experienced when pity and fear converge on stage.',
      ],
      keyPoints: [
        { term: 'Peripeteia & Anagnorisis', detail: 'Sudden reversal of fortune paired with the protagonist’s decisive realization of hidden truth.' },
        { term: 'Hamartia', detail: 'Often mistranslated purely as "tragic flaw"; in Greek it fundamentally denotes missing the mark or fatal error in judgment.' },
        { term: 'Dramatic Irony', detail: 'Audience knows crucial facts concealed from characters, turning ordinary dialogue into taut foreboding.' },
      ],
    },
    {
      id: 'comedy-and-conventions',
      title: 'Comedy, Chorus, and Global Dramatic Traditions',
      paragraphs: [
        'Where tragedy confronts irreversible consequence and mortality, comedy systematically deflates rigid authority, social pretension, and misunderstanding—typically moving from blocked desire through mistaken identity or festival inversion toward renewed communal order. Both Greek Old Comedy and Shakespearean romantic comedy rely on comic timing, escalation, and double plots that mirror serious stakes.',
        'Beyond Western realism and the neoclassical "three unities," global traditions built wildly different dramatic grammars: Japanese *Noh* prioritizes slow spiritual distillation and masks; Sanskrit *Natyashastra* organizes performance around codified *rasas* (emotional essences); and Brecht’s epic theater interrupts emotional absorption so spectators remain analytically awake.',
      ],
      comparison: {
        heading: 'Three Dramatic Architectures',
        columns: ['Mode', 'Core Engine', 'Signature Resolution'],
        rows: [
          ['Classical Tragedy', 'Irreversible error & recognition', 'Loss, insight, and catharsis'],
          ['Romantic / Social Comedy', 'Rigid norms vs. playful subversion', 'Reconciliation & renewed community'],
          ['Theater of the Absurd', 'Breakdown of logic & habitual language', 'Unresolved existential tension'],
        ],
      },
    },
    {
      id: 'modern-subversion',
      title: 'Naturalism, Subtext, and the Theater of the Absurd',
      paragraphs: [
        'Modern drama from Ibsen and Chekhov inward shifted emphasis from grand aristocratic catastrophe to domestic *subtext*—characters talking about weather or estate sales while unspoken grief drives the scene. Later, Beckett and Ionesco stripped away linear plot entirely in the Theater of the Absurd, using circular waiting and fractured speech to stage the search for meaning inside an indifferent world.',
      ],
    },
  ],
  thinkers: [
    { name: 'Aristotle', years: '384–322 BCE', contribution: 'Analyzed tragedy, plot structure, reversal, recognition, and catharsis in the Poetics.' },
    { name: 'Bharata Muni', years: 'c. 200 BCE–200 CE', contribution: 'Systematized dramatic movement, music, and rasa aesthetics in the Sanskrit Natyashastra.' },
    { name: 'Henrik Ibsen', years: '1828–1906', contribution: 'Pioneered modern realist drama examining bourgeois hypocrisy, autonomy, and social consequence.' },
  ],
  coreTerms: ['Peripeteia', 'Anagnorisis', 'Hamartia', 'Catharsis', 'Dramatic Irony', 'Subtext', 'Rasa', 'Theater of the Absurd'],
  takeaways: [
    'Drama eliminates the mediator: meaning emerges solely from enacted stakes, dialogue, timing, and audience asymmetry.',
    'Tragedy and comedy mirror each other—one intensifies irreversible error, the other releases rigid social order through inversion.',
  ],
};

export const LITERATURE_EXTRA_GLOSSARY: GlossaryEntry[] = [
  { term: 'Peripeteia', domain: 'Drama', chapterNumber: '09', definition: 'Sharp reversal of fortune arising causally from a character’s own action within a dramatic plot.' },
  { term: 'Hamartia', domain: 'Drama', chapterNumber: '09', definition: 'Critical misjudgment or error in tragic drama that precipitates irreversible downfall.' },
  { term: 'Dramatic Irony', domain: 'Drama', chapterNumber: '09', definition: 'Information asymmetry in which the audience perceives a truth unknown to characters onstage.' },
  { term: 'Rasa', domain: 'Drama', chapterNumber: '09', definition: 'In classical Sanskrit aesthetics, the distilled emotional flavor evoked in spectators through codified performance.' },
];

export const LITERATURE_EXTRA_QUIZ: QuizQuestion[] = [
  {
    id: 'lit-q-dr1',
    chapterNumber: '09',
    domain: 'Drama',
    prompt: 'In Aristotle’s Poetics, which term names the dramatic reversal in which a character’s action produces the opposite of its intended outcome?',
    options: ['Catharsis', 'Peripeteia', 'Anaphora', 'Soliloquy'],
    correctIndex: 1,
    explanation: 'Peripeteia is the decisive reversal of fortune; anagnorisis is the accompanying moment of recognition, and catharsis is the audience’s emotional release.',
  },
];
