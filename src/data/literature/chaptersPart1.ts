import type { Chapter } from '../types';

export const LITERATURE_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'lit-01', number: '01', slug: 'phonetics-phonology-sound-systems', part: 'Linguistics, Signs & Meaning', domain: 'Phonology',
    title: 'Phonetics, Phonology & Sound Systems',
    subtitle: 'Articulatory phonetics, IPA vowel quadrilateral, phonemes vs. allophones, minimal pairs, and phonological rules.',
    summary: 'How the human vocal tract sculpts continuous air into the discrete contrasting sound units underlying every spoken language.',
    readTime: '7 min read', relatedModel: 'ipa-vowel-space',
    sections: [
      { id: 'articulatory-ipa', title: 'Articulation and the IPA', paragraphs: [
        '*Phonetics* analyzes physical speech sounds across three dimensions: voicing (vibrating vocal folds), place (lips, alveolar ridge, velum), and manner (stops, fricatives, nasals). The *International Phonetic Alphabet (IPA)* assigns one unambiguous symbol to every human sound, plotting vowels by tongue height (high–low) and frontness (front–back).'
      ], keyPoints: [
        { term: 'Phoneme', detail: 'Smallest sound unit distinguishing word meanings inside a particular language.' },
        { term: 'Allophone', detail: 'Predictable phonetic variant of a phoneme that never changes word meaning.' },
      ] },
      { id: 'minimal-pairs', title: 'Minimal Pairs and Phonological Rules', paragraphs: [
        'Linguists prove two sounds are distinct *phonemes* via *minimal pairs*—two words differing by one sound with distinct meanings (*pat* vs. *bat*). Yet the aspirated $[p^h]$ in *pin* and unaspirated $[p]$ in *spin* are English *allophones* governed automatically by syllable position (*complementary distribution*).'
      ], keyPoints: [
        { term: 'Minimal Pair', detail: 'Two words identical except for one segment whose swap changes meaning.' },
        { term: 'Phonotactics', detail: 'Language-specific constraints dictating permissible consonant and vowel clusters.' },
      ] },
      { id: 'sound-table', title: 'Phonetics vs. Phonology', paragraphs: [
        'Every ear filters continuous acoustic waves through the abstract phoneme inventory learned in childhood.'
      ], comparison: { heading: 'Sound Analysis Layers', columns: ['Level', 'Core Focus', 'Notation'], rows: [['Phonetics', 'Physical sound wave & tongue', 'Square brackets [pʰ]'], ['Phonology', 'Mental contrast system', 'Slashes /p/'], ['Prosody', 'Stress, tone & rhythm', 'Pitch contours & length']] } },
    ],
    thinkers: [
      { name: 'Nikolai Trubetzkoy', years: '1890–1938', contribution: 'Founded Prague School phonology defining distinctive oppositions.' },
      { name: 'Roman Jakobson', years: '1896–1982', contribution: 'Pioneered binary distinctive features linking acoustics to universal sound systems.' },
    ],
    coreTerms: ['Phoneme', 'Allophone', 'Minimal Pair', 'Phonotactics', 'IPA', 'Prosody'],
    takeaways: ['What counts as two separate sounds in one language often merges into one phoneme in another.', 'Vowels live inside a continuous 2D acoustic space shaped by tongue height and backness.', 'Phonotactic rules explain why borrowed foreign words adjust to native syllable patterns.'],
  },
  {
    id: 'lit-02', number: '02', slug: 'morphology-syntax-generative-grammar', part: 'Linguistics, Signs & Meaning', domain: 'Syntax',
    title: 'Morphology, Syntax & Generative Grammar',
    subtitle: 'Morphemes, inflection vs. derivation, constituency trees, recursion, Universal Grammar, and word-order typology.',
    summary: 'How finite vocabularies combine through hierarchical tree structures to generate an infinite range of sentences.',
    readTime: '7 min read',
    sections: [
      { id: 'morphology', title: 'Morphemes and Word Formation', paragraphs: [
        'A *morpheme* is the smallest unit carrying meaning or grammar. *Free morphemes* stand alone (*book*); *bound morphemes* attach as prefixes or suffixes (*un-*, *-s*). *Inflectional* affixes mark tense, number, or case without changing category (*walk* → *walked*), whereas *derivational* affixes forge new dictionary entries (*happy* → *happiness*).'
      ], keyPoints: [
        { term: 'Morpheme', detail: 'Smallest indivisible linguistic building block bearing meaning or grammatical role.' },
        { term: 'Recursion', detail: 'Embedding phrases inside like phrases to produce unbounded sentence depth.' },
      ] },
      { id: 'syntax-trees', title: 'Hierarchical Syntax and Word-Order Typology', paragraphs: [
        'Sentences are nested *constituent trees*, not flat bead strings—explaining structural ambiguity (“I saw the man with binoculars”). Noam Chomsky’s *generative grammar* highlighted *recursion* and deep structural relations. Globally, languages cluster overwhelmingly into SOV (Japanese, Hindi, ~45%) and SVO (English, Mandarin, ~42%) orders.'
      ], keyPoints: [
        { term: 'Constituency', detail: 'Grouping of words behaving as a single movable syntactic unit inside a tree.' },
        { term: 'Universal Grammar', detail: 'Chomskyan hypothesis of shared innate constraints enabling rapid child acquisition.' },
      ] },
      { id: 'morph-table', title: 'Morphological Language Types', paragraphs: [
        'Languages vary sharply in how many morphemes pack inside a single word boundary.'
      ], comparison: { heading: 'Morphological Typology', columns: ['Type', 'Structure', 'Example'], rows: [['Isolating', 'One morpheme per word', 'Mandarin, Vietnamese'], ['Agglutinative', 'Clean stacked affixes', 'Turkish, Finnish'], ['Fusional', 'Blended multi-role affixes', 'Spanish, Russian, Latin']] } },
    ],
    thinkers: [
      { name: 'Noam Chomsky', years: '1928–Present', contribution: 'Revolutionized syntax with generative grammar, phrase trees, and recursion.' },
      { name: 'Joseph Greenberg', years: '1915–2001', contribution: 'Established empirical cross-linguistic word-order universals and typology.' },
    ],
    coreTerms: ['Morpheme', 'Recursion', 'Constituency', 'Universal Grammar', 'Derivational Affix', 'Word-Order Typology'],
    takeaways: ['Syntax operates on invisible nested trees rather than adjacent linear word order.', 'Recursion gives finite human brains expressive capacity over infinitely many novel thoughts.', 'Every human language balances trade-offs between strict word order and rich case endings.'],
  },
  {
    id: 'lit-03', number: '03', slug: 'semantics-pragmatics-meaning-in-context', part: 'Linguistics, Signs & Meaning', domain: 'Semantics',
    title: 'Semantics, Pragmatics & Meaning in Context',
    subtitle: 'Compositionality, truth conditions, lexical relations, deixis, presupposition, and Gricean maxims.',
    summary: 'How literal dictionary meaning combines with speaker intention, shared context, and unspoken inference.',
    readTime: '6 min read',
    sections: [
      { id: 'compositionality', title: 'Compositional Semantics and Lexical Ties', paragraphs: [
        '*Semantics* studies context-independent literal meaning guided by Frege’s *principle of compositionality*: sentence meaning builds systematically from word meanings and syntactic assembly. Lexical ties map synonyms, antonyms, hyponyms (*oak* ⊂ *tree*), and entailment—where truth of one sentence guarantees truth of another.'
      ], keyPoints: [
        { term: 'Compositionality', detail: 'Principle that whole-sentence meaning derives systematically from parts and tree structure.' },
        { term: 'Deixis', detail: 'Expressions (*here, now, you, tomorrow*) anchored directly to speaker context.' },
      ] },
      { id: 'pragmatics-maxims', title: 'Pragmatics and Grice’s Cooperative Principle', paragraphs: [
        '*Pragmatics* explains how speakers convey far more than literal words. Paul Grice proposed four *conversational maxims*: Quantity (say enough, not too much), Quality (be truthful), Relation (be relevant), and Manner (be clear). Intentionally flouting a maxim generates sharp *implicature*, sarcasm, and polite indirectness.'
      ], keyPoints: [
        { term: 'Presupposition', detail: 'Background assumption taken for granted by an utterance even under negation.' },
        { term: 'Gricean Maxims', detail: 'Cooperative norms guiding listeners to infer intended unspoken meanings.' },
      ] },
      { id: 'sem-prag', title: 'Literal vs. Contextual Meaning', paragraphs: [
        '“It’s cold in here” asserts temperature semantically yet requests closing the window pragmatically.'
      ], comparison: { heading: 'Meaning Boundary', columns: ['Field', 'Test Question', 'Example'], rows: [['Semantics', 'Is it literally true?', 'Room temperature is 14 °C'], ['Presupposition', 'What is assumed true?', '“Stop smoking” assumes past habit'], ['Pragmatics', 'What action is meant?', 'Indirectly asking to shut window']] } },
    ],
    thinkers: [
      { name: 'Paul Grice', years: '1913–1988', contribution: 'Defined the cooperative principle and four maxims of conversational implicature.' },
      { name: 'Barbara Partee', years: '1940–Present', contribution: 'Bridged formal model-theoretic semantics with natural-language syntax.' },
    ],
    coreTerms: ['Compositionality', 'Deixis', 'Presupposition', 'Gricean Maxims', 'Entailment', 'Polysemy'],
    takeaways: ['Communication compresses meaning heavily by trusting listeners to fill contextual gaps.', 'Presuppositions survive negation (“She stopped/didn’t stop running” both presuppose running).', 'Ambiguity vanishes once shared world knowledge constrains pragmatic interpretation.'],
  },
  {
    id: 'lit-04', number: '04', slug: 'historical-linguistics-families-change', part: 'Linguistics, Signs & Meaning', domain: 'Historical Linguistics',
    title: 'Historical Linguistics, Language Families & Change',
    subtitle: 'Comparative method, sound shifts (Grimm’s Law), Proto-Indo-European, cognates, grammaticalization, and language death.',
    summary: 'How regular, systematic sound shifts allow linguists to reconstruct vanished ancestral tongues like fossils.',
    readTime: '7 min read',
    sections: [
      { id: 'comparative-method', title: 'Cognates and Regular Sound Shifts', paragraphs: [
        'Sir William Jones noticed Sanskrit, Greek, and Latin shared systematic structure pointing to one vanished parent (*Proto-Indo-European*). Using the *comparative method*, linguists compare *cognates* (*father / Vater / pater*) to uncover regular *sound shifts*—like *Grimm’s Law* turning PIE $*p$ into Germanic $*f$ (*piscis* → *fish*).'
      ], keyPoints: [
        { term: 'Cognate', detail: 'Words in related languages descending from one identical ancestral root.' },
        { term: 'Comparative Method', detail: 'Rigorous reconstruction of ancestral languages via systematic sound correspondences.' },
      ] },
      { id: 'change-endangerment', title: 'Major Families and Language Change', paragraphs: [
        'All living languages evolve constantly across sound, meaning (pejoration, broadening), and grammar (*grammaticalization*: *going to* → *gonna*). World families span Indo-European, Sino-Tibetan, Niger-Congo, Austronesian, and Afroasiatic. Roughly half of Earth’s ~7,000 languages face extinction this century, erasing irreplaceable oral ecology and cognition.'
      ], keyPoints: [
        { term: 'Proto-Language', detail: 'Reconstructed common ancestor unifying a related family of daughter tongues.' },
        { term: 'Grammaticalization', detail: 'Process turning concrete lexical words into abstract tense or auxiliary markers.' },
      ] },
      { id: 'fam-table', title: 'Major Global Language Families', paragraphs: [
        'Geographic spread mirrors deep histories of farming expansion, maritime voyaging, and migration.'
      ], comparison: { heading: 'Selected Families', columns: ['Family', 'Core Regions', 'Representative Tongues'], rows: [['Indo-European', 'Europe, Iran, South Asia', 'Spanish, Hindi, Russian, English'], ['Sino-Tibetan', 'East Asia, Himalayas', 'Mandarin, Cantonese, Burmese'], ['Austronesian', 'Madagascar to Polynesia', 'Indonesian, Tagalog, Māori']] } },
    ],
    thinkers: [
      { name: 'William Jones', years: '1746–1794', contribution: 'Sparked Indo-European philology by connecting Sanskrit, Latin, and Greek.' },
      { name: 'Jacob Grimm', years: '1785–1863', contribution: 'Formulated Grimm’s Law detailing systematic Germanic consonant shifts.' },
    ],
    coreTerms: ['Cognate', 'Comparative Method', 'Proto-Language', 'Grammaticalization', 'Grimm’s Law', 'Semantic Shift'],
    takeaways: ['Sound change operates with remarkable regularity—never random chaotic drift.', 'Shared basic vocabulary (numbers, kin, body parts) proves ancestry more reliably than loanwords.', 'Language extinction deletes unique structural ways humans categorize time, space, and nature.'],
  },
  {
    id: 'lit-05', number: '05', slug: 'sociolinguistics-dialects-contact', part: 'Linguistics, Signs & Meaning', domain: 'Sociolinguistics',
    title: 'Sociolinguistics, Dialects & Language Contact',
    subtitle: 'Dialects vs. languages, prestige norms, code-switching, pidgins and creoles, diglossia, and Sapir–Whorf relativity.',
    summary: 'How class, region, identity, and migration shape living speech communities and erase myths of “broken” dialects.',
    readTime: '6 min read',
    sections: [
      { id: 'dialects-prestige', title: 'Variation, Prestige, and Rule-Governed Dialects', paragraphs: [
        'Linguistically, no dialect is superior or ungrammatical—each obeys consistent internal rules. Max Weinreich quipped that “a language is a dialect with an army and a navy.” William Labov proved New York speech shifts systematically with class and carefulness; speakers routinely practice *code-switching* across social settings and audiences.'
      ], keyPoints: [
        { term: 'Code-Switching', detail: 'Fluid shifting between dialects, registers, or languages within a conversation or setting.' },
        { term: 'Diglossia', detail: 'Stable community split between a formal High variety and everyday Low vernacular.' },
      ] },
      { id: 'contact-creoles', title: 'Pidgins, Creoles, and Linguistic Relativity', paragraphs: [
        'When groups lacking a shared tongue trade or labor together, a simplified *pidgin* emerges. When children acquire it natively, it blooms into a full complex *creole* (Haitian Creole, Tok Pisin). Meanwhile the mild *linguistic relativity* hypothesis asks how grammatical habits subtly bias attention without imprisoning thought.'
      ], keyPoints: [
        { term: 'Pidgin vs. Creole', detail: 'Contact trade code without native speakers versus full nativized community language.' },
        { term: 'Linguistic Relativity', detail: 'Thesis that habitual language categories subtly nudge memory and perceptual framing.' },
      ] },
      { id: 'socio-table', title: 'Dimensions of Social Variation', paragraphs: [
        'Every utterance simultaneously conveys dictionary information and signals social belonging.'
      ], comparison: { heading: 'Speech Variation Axes', columns: ['Axis', 'Typical Shift', 'Social Signal'], rows: [['Register', 'Casual ↔ formal', 'Context, power, intimacy'], ['Dialect', 'Regional grammar & vowels', 'Geography & heritage'], ['Style / Index', 'Micro-pronunciation cues', 'Identity & group stance']] } },
    ],
    thinkers: [
      { name: 'William Labov', years: '1927–2024', contribution: 'Founded quantitative variationist sociolinguistics studying New York and AAVE.' },
      { name: 'Benjamin Lee Whorf', years: '1897–1941', contribution: 'Advanced linguistic relativity comparing Hopi and European temporal framing.' },
    ],
    coreTerms: ['Code-Switching', 'Diglossia', 'Pidgin vs. Creole', 'Linguistic Relativity', 'Prestige Variety', 'Mutual Intelligibility'],
    takeaways: ['Calling a vernacular “incorrect” reflects social prestige judgments—never linguistic defect.', 'Creoles prove human children effortlessly invent full syntactic complexity inside one generation.', 'Every speaker carries multiple registers, shifting vocabulary and phonology intuitively with audience.'],
  },
  {
    id: 'lit-06', number: '06', slug: 'semiotics-rhetoric-signifier-signified', part: 'Linguistics, Signs & Meaning', domain: 'Semiotics & Rhetoric',
    title: 'Semiotics, Signs & Classical Rhetoric',
    subtitle: 'Saussure’s arbitrary sign, Peirce’s icon–index–symbol, Aristotle’s ethos–pathos–logos, and kairos.',
    summary: 'How words, icons, rituals, and persuasive speeches construct meaning, credibility, and emotional conviction.',
    readTime: '7 min read', relatedModel: 'saussure-sign',
    sections: [
      { id: 'saussure-peirce', title: 'Signs: Saussure and Peirce', paragraphs: [
        'Ferdinand de Saussure split the linguistic *sign* into *signifier* (sound or mark) and *signified* (mental concept), emphasizing their bond is *arbitrary*—pure convention rather than physical likeness. Charles Sanders Peirce added a three-way classification: *icon* (resembles: map), *index* (causal trace: smoke → fire), and *symbol* (learned rule: red stop sign).'
      ], keyPoints: [
        { term: 'Signifier & Signified', detail: 'Sensory form of a sign paired with the conceptual meaning it evokes.' },
        { term: 'Icon / Index / Symbol', detail: 'Peirce’s triad linking sign to object by resemblance, causation, or convention.' },
      ] },
      { id: 'rhetoric-triad', title: 'Classical Rhetoric: Ethos, Pathos, Logos', paragraphs: [
        'Aristotle mapped persuasion across three appeals: *ethos* (speaker credibility and character), *pathos* (emotional resonance), and *logos* (logical structure and evidence). Effective orators time arguments to *kairos*—the decisive cultural moment—pairing figures like *anaphora* and *antithesis* with disciplined cadence.'
      ], keyPoints: [
        { term: 'Ethos / Pathos / Logos', detail: 'Aristotle’s persuasive pillars: credibility, emotion, and structured argument.' },
        { term: 'Kairos', detail: 'Opportune moment making an argument uniquely urgent and receptive.' },
      ] },
      { id: 'sign-table', title: 'Peirce’s Three Sign Modes', paragraphs: [
        'Visual culture blends all three mechanisms constantly across signage, cinema, and interfaces.'
      ], comparison: { heading: 'Peircean Sign Triad', columns: ['Mode', 'Relation to Object', 'Everyday Example'], rows: [['Icon', 'Physical resemblance', 'Portrait, magnifying glass icon'], ['Index', 'Causal co-occurrence', 'Footprint, fever, smoke'], ['Symbol', 'Social convention', 'Words, musical notes, flags']] } },
    ],
    thinkers: [
      { name: 'Ferdinand de Saussure', years: '1857–1913', contribution: 'Founded structural linguistics distinguishing langue (system) from parole (speech).' },
      { name: 'Charles Sanders Peirce', years: '1839–1914', contribution: 'Built triadic semiotics categorizing icons, indices, and symbols.' },
    ],
    coreTerms: ['Signifier & Signified', 'Icon / Index / Symbol', 'Ethos / Pathos / Logos', 'Kairos', 'Langue vs. Parole', 'Anaphora'],
    takeaways: ['Meaning arises from difference inside a system of signs—*cat* means what *hat* and *bat* do not.', 'Logos convinces skeptical minds, yet ethos earns permission to listen and pathos moves action.', 'Visual interfaces depend heavily on icons and indices reducing reading friction.'],
  },
];
