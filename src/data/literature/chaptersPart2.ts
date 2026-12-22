import type { Chapter } from '../types';

export const LITERATURE_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'lit-07', number: '07', slug: 'poetics-meter-metaphor-allegory', part: 'Poetics, Narrative & World Literature', domain: 'Poetics',
    title: 'Poetics, Meter, Metaphor & Allegory',
    subtitle: 'Iambic pentameter, scansion, rhyme schemes, sonnet forms, metaphor vs. metonymy, and layered allegory.',
    summary: 'How sound rhythm, line breaks, and compressed figurative leaps turn ordinary speech into enduring verse.',
    readTime: '7 min read', relatedModel: 'meter-scansion',
    sections: [
      { id: 'meter-forms', title: 'Meter, Scansion, and Poetic Form', paragraphs: [
        'Metrical verse organizes stressed (/) and unstressed (×) syllables into repeating *feet*: iamb (× /), trochee (/ ×), anapest (× × /), dactyl (/ × ×). *Iambic pentameter* strings five iambs mimicking natural English speech heartbeat—powering Shakespearean blank verse and sonnets. Modern *free verse* swaps fixed meter for breath cadence, image pacing, and *enjambment*.'
      ], keyPoints: [
        { term: 'Scansion', detail: 'Marking stressed and unstressed syllables to reveal a poem’s metrical pattern.' },
        { term: 'Enjambment', detail: 'Sentence spilling past a poetic line break to heighten tension or surprise.' },
      ] },
      { id: 'figurative-meaning', title: 'Metaphor, Metonymy, and Allegory', paragraphs: [
        '*Metaphor* fuses two distant domains directly (*time is a river*), creating insight beyond simile. *Metonymy* substitutes a contiguous attribute (*the crown* for monarchy). *Allegory* sustains an entire parallel narrative encoding moral, political, or spiritual meaning beneath its literal plot surface.'
      ], keyPoints: [
        { term: 'Metaphor', detail: 'Direct conceptual mapping transferring structure from one domain onto another.' },
        { term: 'Allegory', detail: 'Extended narrative operating coherently on both literal and symbolic levels.' },
      ] },
      { id: 'form-table', title: 'Classic Fixed Verse Forms', paragraphs: [
        'Constraint sharpens compression: squeezing grief or argument inside fourteen lines forces exactness.'
      ], comparison: { heading: 'Poetic Architectures', columns: ['Form', 'Signature Constraint', 'Typical Turn / Effect'], rows: [['Shakespearean Sonnet', '14 lines, iambic pentameter', 'Final rhyming couplet snap'], ['Haiku', '5–7–5 morae / image shift', 'Seasonal sensory juxtaposition'], ['Villanelle', '19 lines, two repeating refrains', 'Obsessive emotional echo']] } },
    ],
    thinkers: [
      { name: 'Matsuo Bashō', years: '1644–1694', contribution: 'Elevated concise haiku capturing fleeting seasonal presence.' },
      { name: 'George Lakoff', years: '1941–Present', contribution: 'Showed conceptual metaphors organize everyday thought beyond poetry alone.' },
    ],
    coreTerms: ['Scansion', 'Enjambment', 'Metaphor', 'Allegory', 'Iambic Pentameter', 'Metonymy'],
    takeaways: ['Form is never decoration—meter and line breaks physically pace breathing and emphasis.', 'Deliberate metrical breaks signal emotional shock precisely because ear expects regularity.', 'Metaphor constructs new mental links rather than merely prettifying literal prose.'],
  },
  {
    id: 'lit-08', number: '08', slug: 'narrative-theory-plot-unreliable-narrator', part: 'Poetics, Narrative & World Literature', domain: 'Narratology',
    title: 'Narrative Theory, Plot & The Unreliable Narrator',
    subtitle: 'Fabula vs. syuzhet, Freytag’s pyramid, focalization, free indirect discourse, and unreliable narration.',
    summary: 'The structural craft governing how stories reorder time, withhold information, and manipulate point of view.',
    readTime: '7 min read', relatedModel: 'narrative-arc',
    sections: [
      { id: 'fabula-syuzhet', title: 'Story vs. Plot and Structural Arcs', paragraphs: [
        'Russian formalists split *fabula* (raw chronological events) from *syuzhet* (artful order revealed to readers—flashbacks, mysteries, withheld twists). Classic *Freytag’s pyramid* moves through exposition, inciting incident, rising action, climax, falling action, and denouement—though modern fiction routinely subverts tidy closure.'
      ], keyPoints: [
        { term: 'Fabula vs. Syuzhet', detail: 'Chronological event sequence versus the curated order presented in the telling.' },
        { term: 'Focalization', detail: 'Whose sensory perception and knowledge limit what the narrative filters.' },
      ] },
      { id: 'pov-unreliable', title: 'Free Indirect Discourse and Unreliability', paragraphs: [
        '*Free indirect discourse* (perfected by Jane Austen and Virginia Woolf) fuses third-person grammar with a character’s inner voice and biases without quotation marks. An *unreliable narrator* diverges visibly from implied reality—forcing readers to decode truth between self-deception, irony, or concealment.'
      ], keyPoints: [
        { term: 'Free Indirect Discourse', detail: 'Third-person narration sliding seamlessly into a character’s diction and bias.' },
        { term: 'Unreliable Narrator', detail: 'Storyteller whose memory, honesty, or judgment readers must actively question.' },
      ] },
      { id: 'narr-table', title: 'Point-of-View Trade-Offs', paragraphs: [
        'Selecting distance controls empathy, suspense, and irony across every scene.'
      ], comparison: { heading: 'Narrative Voices', columns: ['Mode', 'Access & Distance', 'Signature Strength'], rows: [['First-Person', 'Intimate, biased', 'Voice & unreliable tension'], ['Third-Person Limited', 'Anchored to one mind', 'Suspense & empathy'], ['Omniscient', 'Panoramic irony', 'Social scope & time jumps']] } },
    ],
    thinkers: [
      { name: 'Gérard Genette', years: '1930–2018', contribution: 'Formalized focalization, narrative time, and voice across literary narratology.' },
      { name: 'Wayne Booth', years: '1921–2005', contribution: 'Coined “unreliable narrator” and “implied author” in The Rhetoric of Fiction.' },
    ],
    coreTerms: ['Fabula vs. Syuzhet', 'Focalization', 'Free Indirect Discourse', 'Unreliable Narrator', 'In Medias Res', 'Denouement'],
    takeaways: ['Plot is largely the engineering of curiosity—deciding what stays hidden until when.', 'Free indirect discourse achieves intimacy without sacrificing third-person ironic range.', 'Unreliable narration transforms passive readers into active forensic interpreters.'],
  },
  {
    id: 'lit-09', number: '10', slug: 'literary-theory-criticism-hermeneutics', part: 'Poetics, Narrative & World Literature', domain: 'Literary Theory',
    title: 'Literary Theory, Criticism & Hermeneutics',
    subtitle: 'Hermeneutic circle, New Criticism close reading, structuralism, deconstruction, reader-response, and postcolonial lens.',
    summary: 'Competing interpretive frameworks shaping how readers extract meaning from texts, authors, and historical contexts.',
    readTime: '6 min read',
    sections: [
      { id: 'hermeneutics-close', title: 'Hermeneutics and Close Reading', paragraphs: [
        '*Hermeneutics* studies interpretation itself: the *hermeneutic circle* shows we grasp a whole work only via its parts, and parts only via the whole. *New Criticism* championed *close reading* of irony, paradox, and imagery directly on the page—bracketing author biography as the *intentional fallacy*.'
      ], keyPoints: [
        { term: 'Hermeneutic Circle', detail: 'Iterative loop where parts illuminate the whole text and vice versa.' },
        { term: 'Close Reading', detail: 'Line-by-line attention to diction, syntax, rhythm, and internal contradiction.' },
      ] },
      { id: 'poststruct-postcol', title: 'From Structuralism to Postcolonial Critique', paragraphs: [
        'Later twentieth-century theory opened the page outward: *reader-response* located meaning inside active interpretation; *deconstruction* exposed unstable binary oppositions; *postcolonial criticism* (Edward Said’s *Orientalism*) audited how literature constructs imperial authority, voice, and silence.'
      ], keyPoints: [
        { term: 'Death of the Author', detail: 'Barthes’s thesis separating textual meaning from exclusive authorial control.' },
        { term: 'Orientalism', detail: 'Said’s analysis of Western literary tropes representing East as exotic Other.' },
      ] },
      { id: 'crit-table', title: 'Major Critical Lenses', paragraphs: [
        'Each school acts like a different optical filter revealing patterns invisible to another lens.'
      ], comparison: { heading: 'Interpretive Schools', columns: ['School', 'Where Meaning Lives', 'Core Question'], rows: [['New Criticism', 'Textual form alone', 'How do parts build tension?'], ['Historicist / Marxist', 'Material context', 'Whose power shapes the text?'], ['Postcolonial', 'Empire & representation', 'Who speaks and who is silenced?']] } },
    ],
    thinkers: [
      { name: 'Roland Barthes', years: '1915–1980', contribution: 'Shifted focus from authorial genius toward active reader text-weaving.' },
      { name: 'Edward Said', years: '1935–2003', contribution: 'Founded postcolonial literary criticism tracing imperial discourse in Orientalism.' },
    ],
    coreTerms: ['Hermeneutic Circle', 'Close Reading', 'Death of the Author', 'Orientalism', 'Deconstruction', 'Intentional Fallacy'],
    takeaways: ['Close reading builds textual evidence before any grand ideological claim can hold.', 'Texts always outlive their makers’ intentions across shifting historical readerships.', 'Strong criticism compares multiple lenses rather than flattening a masterpiece into one slogan.'],
  },
  {
    id: 'lit-10', number: '11', slug: 'classical-medieval-world-literature', part: 'Poetics, Narrative & World Literature', domain: 'World Classics',
    title: 'Classical & Medieval World Literature',
    subtitle: 'Gilgamesh, Homeric epics, Mahabharata & Ramayana, Greek tragedy, Tang poetry, Tale of Genji, and Dante.',
    summary: 'Enduring foundational epics, dramas, and lyrics forged across Mesopotamia, Greece, India, China, Japan, and Europe.',
    readTime: '7 min read',
    sections: [
      { id: 'ancient-epics', title: 'Oral Epics and Tragic Drama', paragraphs: [
        'Literature began aloud. *The Epic of Gilgamesh* confronts mortality and friendship four millennia ago; Homer’s *Iliad* and *Odyssey* weave wrath and homecoming in rhythmic formulaic memory; India’s *Mahabharata* embeds the *Bhagavad Gita* inside vast dynastic dharma conflict. Classical Athens forged *tragedy* probing fate, hubris, and *catharsis*.'
      ], keyPoints: [
        { term: 'Oral-Formulaic Tradition', detail: 'Stock epithets and meters helping bards compose vast epics live from memory.' },
        { term: 'Catharsis', detail: 'Aristotelian emotional clarification and release provoked by tragic drama.' },
      ] },
      { id: 'medieval-global', title: 'East Asian Lyricism and Medieval Allegory', paragraphs: [
        'Tang-dynasty masters (Li Bai, Du Fu) compressed vast exile and nature into four-line quatrains. Murasaki Shikibu’s *The Tale of Genji* (c. 1010) pioneered psychological prose fiction centuries before Europe. Dante’s *Divine Comedy* fused vernacular Italian, classical reason, and medieval cosmology into triple-rhymed allegory.'
      ], keyPoints: [
        { term: 'Mono no Aware', detail: 'Japanese aesthetic awareness of impermanence and tender fleeting beauty.' },
        { term: 'Vernacular Turn', detail: 'Writing serious literature in lived local tongues rather than elite classical scripts.' },
      ] },
      { id: 'classic-table', title: 'Global Pillars of Early Literature', paragraphs: [
        'Reading globally dispels myths that novels, irony, or introspection began in one continent.'
      ], comparison: { heading: 'Foundational Works', columns: ['Work / Tradition', 'Era & Region', 'Enduring Contribution'], rows: [['Epic of Gilgamesh', 'c. 2100 BCE, Mesopotamia', 'Quest against mortality'], ['Tale of Genji', 'c. 1010 CE, Japan', 'Psychological long-form prose'], ['Divine Comedy', '1320 CE, Italy', 'Vernacular cosmic allegory']] } },
    ],
    thinkers: [
      { name: 'Murasaki Shikibu', years: 'c. 973–1014', contribution: 'Authored The Tale of Genji, landmark psychological novel of world literature.' },
      { name: 'Dante Alighieri', years: '1265–1321', contribution: 'Elevated vernacular Italian into epic philosophical architecture in the Comedy.' },
    ],
    coreTerms: ['Oral-Formulaic Tradition', 'Catharsis', 'Mono no Aware', 'Vernacular Turn', 'Hubris', 'Frame Narrative'],
    takeaways: ['Oral performance techniques shaped epic repetition long before silent printed reading.', 'Early Asian and Middle Eastern frame tales (*1001 Nights*, *Genji*) shaped global fiction.', 'Vernacular shifts democratized literature, turning spoken dialects into high art.'],
  },
  {
    id: 'lit-11', number: '12', slug: 'modern-postcolonial-comparative-literature', part: 'Poetics, Narrative & World Literature', domain: 'Modern Literature',
    title: 'Modern, Postcolonial & Comparative Literature',
    subtitle: 'Realism, modernist stream-of-consciousness, magical realism, postcolonial counter-narratives, and translation.',
    summary: 'How industrial speed, fractured memory, and empire’s unraveling remade global prose across the last two centuries.',
    readTime: '6 min read',
    sections: [
      { id: 'realism-modernism', title: 'From Social Realism to Modernist Fracture', paragraphs: [
        'Nineteenth-century *realism* (Flaubert, Tolstoy, Eliot) rendered class, marriage, and psychology in crisp social panorama. Shattered by industrial speed and world war, *modernism* (Woolf, Joyce, Kafka) abandoned neat linear plots for *stream of consciousness*, interior time, and estranged alienation.'
      ], keyPoints: [
        { term: 'Stream of Consciousness', detail: 'Prose mimicking associative, shifting, unpunctuated flow of lived inner thought.' },
        { term: 'Magical Realism', detail: 'Seamless blending of surreal or mythic events inside deadpan everyday realism.' },
      ] },
      { id: 'postcolonial-translation', title: 'Postcolonial Voices and Translation Ethics', paragraphs: [
        'Authors from Chinua Achebe (*Things Fall Apart*) to Gabriel García Márquez and Toni Morrison wrote back against colonial erasure, restoring layered oral cadence and ancestral history. *Comparative literature* studies how themes mutate across borders—recognizing every translation navigates fidelity versus living rhythm.'
      ], keyPoints: [
        { term: 'Hybridity', detail: 'Creative cultural fusion emerging inside colonial contact and diaspora writing.' },
        { term: 'World Literature', detail: 'Works circulating actively beyond origin languages through translation and readership.' },
      ] },
      { id: 'mod-table', title: 'Modern Global Movements', paragraphs: [
        'Each movement reinvented prose form specifically to match an altered historical consciousness.'
      ], comparison: { heading: 'Literary Movements', columns: ['Movement', 'Formal Signature', 'Exemplar'], rows: [['Realism', 'Social texture & omniscience', 'Tolstoy, George Eliot'], ['Modernism', 'Fragmented subjective time', 'Virginia Woolf, Kafka'], ['Postcolonial / Magical', 'Oral myth & counter-history', 'Achebe, García Márquez']] } },
    ],
    thinkers: [
      { name: 'Virginia Woolf', years: '1882–1941', contribution: 'Perfected rhythmic psychological modernism and fluid subjective duration.' },
      { name: 'Chinua Achebe', years: '1930–2013', contribution: 'Anchored modern African prose in dignity, proverb, and tragic historical realism.' },
    ],
    coreTerms: ['Stream of Consciousness', 'Magical Realism', 'Hybridity', 'World Literature', 'Defamiliarization', 'Intertextuality'],
    takeaways: ['Form reacts to history: fragmented war trauma broke orderly Victorian linearity.', 'Magical realism treats colonial and political extremity as ordinary lived texture.', 'No translation is neutral—every rendering remakes tone, music, and cultural echo.'],
  },
  {
    id: 'lit-12', number: '13', slug: 'journalism-mass-communication-digital-media', part: 'Poetics, Narrative & World Literature', domain: 'Media & Journalism',
    title: 'Mass Communication, Journalism & Digital Media',
    subtitle: 'Inverted pyramid, verification discipline, gatekeeping, agenda-setting, framing, and algorithmic attention loops.',
    summary: 'How newsrooms verify public facts—and how broadcast and social platforms reshape what millions notice and believe.',
    readTime: '7 min read',
    sections: [
      { id: 'verification-pyramid', title: 'Verification and the Inverted Pyramid', paragraphs: [
        'Credible journalism anchors public trust in *verification*—multi-source corroboration, named documents, conflict disclosure, and right of reply. Classic news uses the *inverted pyramid*, putting who–what–when–where–why up top so readers absorb essentials immediately even when stopping after two paragraphs.'
      ], keyPoints: [
        { term: 'Inverted Pyramid', detail: 'News structure prioritizing critical facts first ahead of narrowing background detail.' },
        { term: 'Agenda-Setting', detail: 'Media power influencing *what* topics the public views as urgent priorities.' },
      ] },
      { id: 'framing-algorithms', title: 'Framing and Algorithmic Attention', paragraphs: [
        'As Bernard Cohen summarized, media may not tell people what to think, yet strongly shape *what to think about* (*agenda-setting*) and *which angle dominates* (*framing*). Social feeds replace human editors with engagement-maximizing ranking—amplifying moral outrage, viral speed over correction, and *filter bubbles* that erode shared baseline reality.'
      ], keyPoints: [
        { term: 'Framing', detail: 'Selecting certain facts and metaphors to highlight a specific causal or moral angle.' },
        { term: 'Gatekeeping', detail: 'Editorial or algorithmic filtering determining which stories reach public visibility.' },
      ] },
      { id: 'media-table', title: 'Legacy Broadcast vs. Algorithmic Feeds', paragraphs: [
        'Changing distribution economics transforms incentives around accuracy, nuance, and sensationalism.'
      ], comparison: { heading: 'Information Ecosystems', columns: ['Dimension', 'Editorial Newsroom', 'Engagement Feed'], rows: [['Gatekeeper', 'Trained human editors', 'Watch-time / reaction model'], ['Correction Loop', 'Visible retractions & libel check', 'Slow; original out-shares fix'], ['Dominant Tone', 'Neutral inverted pyramid', 'High-arousal emotional framing']] } },
    ],
    thinkers: [
      { name: 'Walter Lippmann', years: '1889–1974', contribution: 'Analyzed how media craft “pictures in our heads” shaping democratic consent.' },
      { name: 'Maxwell McCombs & Donald Shaw', years: '1938–Present', contribution: 'Empirically verified agenda-setting transfer from news salience to voter priorities.' },
    ],
    coreTerms: ['Inverted Pyramid', 'Agenda-Setting', 'Framing', 'Gatekeeping', 'Two-Step Flow', 'Media Literacy'],
    takeaways: ['A claim going viral travels far faster than its subsequent factual correction.', 'Always inspect headline framing, source incentives, and missing baseline denominators.', 'Healthy democracies depend on independent local reporting verified beyond algorithmic clicks.'],
  },
];
