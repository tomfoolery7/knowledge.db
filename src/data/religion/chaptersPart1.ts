import type { Chapter } from '../types';

export const RELIGION_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'rel-01', number: '01', slug: 'defining-religion-sacred-vs-profane', part: 'Foundations & Comparative Study', domain: 'Theory of Religion',
    title: 'Defining Religion: The Sacred vs. The Profane',
    subtitle: 'Substantive vs. functional definitions, Durkheim’s sacred/profane, Eliade’s hierophany, and methodological neutrality.',
    summary: 'How scholars study religious worlds respectfully without reducing them to dogma or dismissing lived meaning.',
    readTime: '7 min read',
    sections: [
      { id: 'defining-religion', title: 'Why Defining “Religion” Is Hard', paragraphs: [
        'Belief in a supreme creator fits Christianity and Islam awkwardly when applied to nontheistic Theravada Buddhism, Confucian ethics, or ancestral rites. Scholars therefore separate *substantive definitions* (what religion *is*: supernatural reference) from *functional definitions* (what religion *does*: binding meaning, community, and moral order).'
      ], keyPoints: [
        { term: 'Sacred vs. Profane', detail: 'Durkheim’s core boundary separating revered, set-apart symbols from ordinary utility.' },
        { term: 'Methodological Neutrality', detail: 'Academic stance describing religious truth claims fairly without endorsing or debunking them.' },
      ] },
      { id: 'sacred-space', title: 'Hierophany, Time, and Belonging', paragraphs: [
        'Mircea Eliade described *hierophany*—the perceived eruption of the sacred inside ordinary space (shrines, mountains, altars) and cyclical sacred time (festivals, sabbaths). Yet religious studies also tracks *lived religion*: everyday household practices, meals, amulets, and doubt alongside formal theology.'
      ], keyPoints: [
        { term: 'Hierophany', detail: 'Manifestation of sacred significance anchoring particular places, objects, or calendar dates.' },
        { term: 'Lived Religion', detail: 'Everyday embodied religious practice beyond official elite texts and doctrines.' },
      ] },
      { id: 'def-table', title: 'Four Scholarly Lenses on Religion', paragraphs: [
        'Combining definitions avoids flattening diverse global traditions into one Protestant belief template.'
      ], comparison: { heading: 'Analytical Approaches', columns: ['Lens', 'Central Question', 'Key Scholar'], rows: [['Sociological', 'How does it bind communities?', 'Émile Durkheim'], ['Phenomenological', 'How is the sacred experienced?', 'Mircea Eliade'], ['Functional / Psychological', 'How does it orient meaning?', 'William James, Tillich']] } },
    ],
    thinkers: [
      { name: 'Émile Durkheim', years: '1858–1917', contribution: 'Defined religion around collective sacred symbols uniting moral community.' },
      { name: 'Mircea Eliade', years: '1907–1986', contribution: 'Analyzed sacred space, sacred time, and mythic return across cultures.' },
    ],
    coreTerms: ['Sacred vs. Profane', 'Methodological Neutrality', 'Hierophany', 'Lived Religion', 'Substantive Definition', 'Functional Definition'],
    takeaways: ['“Religion” is a comparative scholarly tool—not a single uniform essence across all cultures.', 'Academic study adopts neutrality: honoring insiders’ meanings while tracing historical context.', 'Belonging, behavior, and place matter just as deeply as formal creedal belief.'],
  },
  {
    id: 'rel-02', number: '02', slug: 'comparative-mythology-cosmogony-archetypes', part: 'Foundations & Comparative Study', domain: 'Mythology',
    title: 'Comparative Mythology, Cosmogony & Archetypes',
    subtitle: 'Creation myths (cosmogony), flood motifs, tricksters, axis mundi, hero patterns, and structural myth analysis.',
    summary: 'How sacred narratives encode cosmology, ecological memory, moral limits, and existential origin stories.',
    readTime: '6 min read',
    sections: [
      { id: 'cosmogony-motifs', title: 'Cosmogony and Recurring Global Motifs', paragraphs: [
        'In religious studies, *myth* means authoritative sacred narrative explaining how reality acquired meaning—not “falsehood.” *Cosmogony* accounts range from creation out of nothing (*ex nihilo*), cosmic eggs, sky–earth separation, to chaotic waters calmed into cosmos. Flood tales, world trees (*axis mundi*), and boundary-crossing *tricksters* recur across distant continents.'
      ], keyPoints: [
        { term: 'Cosmogony', detail: 'Sacred origin narrative explaining how ordered cosmos arose from primordial chaos or void.' },
        { term: 'Axis Mundi', detail: 'Symbolic world center (mountain, tree, pillar) linking earth, heavens, and underworld.' },
      ] },
      { id: 'comparative-theory', title: 'Comparing Similarities Without Erasing Difference', paragraphs: [
        'While Joseph Campbell emphasized universal heroic arcs and Claude Lévi-Strauss mapped structural binary oppositions (nature/culture, life/death), careful historians warn against flattening unique local meanings into one identical “monomyth.”'
      ], keyPoints: [
        { term: 'Trickster', detail: 'Ambiguous mythic figure breaking taboos to spark cultural fire, craft, or humility.' },
        { term: 'Etiology', detail: 'Narrative explaining why a landscape feature, ritual, or human limitation exists today.' },
      ] },
      { id: 'myth-table', title: 'Classic Cosmogonic Templates', paragraphs: [
        'How a culture pictures creation shapes whether nature feels fallen, sacred, cyclic, or unfolding.'
      ], comparison: { heading: 'Creation Archetypes', columns: ['Pattern', 'Core Image', 'Cultural Example'], rows: [['Emergence', 'Ascent through subterranean worlds', 'Navajo / Pueblo traditions'], ['Cosmic Egg / Division', 'Chaos splitting into yin/yang', 'Pangu (China), Hiranyagarbha'], ['Word / Ex Nihilo', 'Spoken divine decree', 'Genesis, Quranic tradition']] } },
    ],
    thinkers: [
      { name: 'Claude Lévi-Strauss', years: '1908–2009', contribution: 'Read myths structurally as mediated tensions between binary cultural opposites.' },
      { name: 'Wendy Doniger', years: '1940–Present', contribution: 'Modeled disciplined comparative mythology honoring local divergence.' },
    ],
    coreTerms: ['Cosmogony', 'Axis Mundi', 'Trickster', 'Etiology', 'Mytheme', 'Cyclic vs. Linear Time'],
    takeaways: ['Mythic narratives encode enduring psychological and communal truths beyond literal journalism.', 'Shared flood or sky-pillar motifs reflect human ecology as much as shared historical borrowing.', 'Good comparison notices *both* striking family resemblances *and* sharp local differences.'],
  },
  {
    id: 'rel-03', number: '03', slug: 'ritual-studies-liturgy-rites-of-passage', part: 'Foundations & Comparative Study', domain: 'Ritual Studies',
    title: 'Ritual Studies, Liturgy & Rites of Passage',
    subtitle: 'Van Gennep & Victor Turner, separation–liminality–incorporation, communitas, pilgrimage, and liturgical time.',
    summary: 'How repeated embodied choreography—weddings, mourning, meals, fasting—transforms social status and memory.',
    readTime: '7 min read', relatedModel: 'rite-of-passage',
    sections: [
      { id: 'rites-passage', title: 'Van Gennep’s Three-Phase Passage', paragraphs: [
        'Arnold van Gennep proved life-transition rituals—initiation, marriage, funerals—follow a universal triad: *separation* (detaching from old role), *liminality* (betwixt-and-between threshold state), and *incorporation* (re-entering society transformed). Victor Turner showed liminal pilgrimage dissolves everyday hierarchy into egalitarian *communitas*.'
      ], keyPoints: [
        { term: 'Liminality', detail: 'Ambiguous transitional threshold suspending former status ahead of social rebirth.' },
        { term: 'Communitas', detail: 'Intense egalitarian fellowship emerging among peers inside shared liminal rites.' },
      ] },
      { id: 'liturgy-embodiment', title: 'Liturgy, Repetition, and Embodied Memory', paragraphs: [
        'Liturgical calendars—Ramadan, Easter, Passover, Diwali, Lunar New Year—synchronize bodies through posture, fasting, chant, and fragrance. *Ritual* acts on muscle memory and grief directly where abstract doctrine alone feels thin.'
      ], keyPoints: [
        { term: 'Liturgy', detail: 'Structured prescribed pattern of communal worship, chant, gesture, and sacred timing.' },
        { term: 'Performative Ritual', detail: 'Ceremony that actively effects new social reality (e.g., marriage vows, ordination).' },
      ] },
      { id: 'rit-table', title: 'Three Stages of Transition', paragraphs: [
        'Even secular graduations, boot camps, and retirements retain the ancient three-phase grammar.'
      ], comparison: { heading: 'Rite of Passage Sequence', columns: ['Phase', 'Symbolic Action', 'Social Result'], rows: [['Separation', 'Exit daily clothes/space', 'Old status suspended'], ['Liminality', 'Ordeal, vigil, pilgrimage', 'Transformation & communitas'], ['Incorporation', 'Feast, new name/robe', 'Accepted new civic role']] } },
    ],
    thinkers: [
      { name: 'Arnold van Gennep', years: '1873–1957', contribution: 'Discovered the recurring separation–transition–incorporation rite pattern.' },
      { name: 'Victor Turner', years: '1920–1983', contribution: 'Illuminated liminality and anti-structural *communitas* inside ritual pilgrimage.' },
    ],
    coreTerms: ['Liminality', 'Communitas', 'Liturgy', 'Performative Ritual', 'Pilgrimage', 'Calendrical Rite'],
    takeaways: ['Rituals do social work—helping groups metabolize birth, coming of age, marriage, and death.', 'Liminal thresholds create solidarity by temporarily erasing rank and ordinary routine.', 'Embodied action sustains shared identity across generations far longer than theory alone.'],
  },
  {
    id: 'rel-04', number: '04', slug: 'sacred-texts-canon-formation-philology', part: 'Foundations & Comparative Study', domain: 'Scripture & Philology',
    title: 'Sacred Texts, Canon Formation & Philology',
    subtitle: 'Oral transmission, shruti vs. smriti, canonization councils, redaction, manuscripts, and historical-critical philology.',
    summary: 'How spoken revelations, hymns, and letters matured into fixed authoritative canons over centuries of curation.',
    readTime: '7 min read',
    sections: [
      { id: 'oral-canon', title: 'From Living Oral Tradition to Closed Canon', paragraphs: [
        'Nearly all great scriptures began *orally*: Vedic priests preserved exact Sanskrit accents through mnemonic chant; Quranic recitation (*qira’at*) anchors oral fidelity alongside written codices. *Canon formation* selects which texts carry binding normative authority inside a community—leaving fascinating non-canonical texts illuminating early diversity.'
      ], keyPoints: [
        { term: 'Canon', detail: 'Authoritative closed or semi-closed list of scriptures recognized as normative by a tradition.' },
        { term: 'Oral Transmission', detail: 'Disciplined memorized recitation preserving texts across generations prior to or alongside writing.' },
      ] },
      { id: 'philology-criticism', title: 'Philology and Historical-Critical Methods', paragraphs: [
        '*Philology* traces manuscript variants, loanwords, dating, and *redaction* (how editors wove multiple older sources into unified scrolls). Comparing Dead Sea Scrolls, Nag Hammadi codices, or Dunhuang cave manuscripts reveals how communities copied, harmonized, and translated living texts across empires.'
      ], keyPoints: [
        { term: 'Redaction Criticism', detail: 'Analysis showing how final editors arranged sources to serve theological themes.' },
        { term: 'Shruti vs. Smriti', detail: 'Hindu distinction separating “heard” primary revelation from “remembered” secondary epics.' },
      ] },
      { id: 'text-table', title: 'Comparative Scriptural Families', paragraphs: [
        'Authority sits differently in each tradition—some revere exact untranslatable sound, others living commentary.'
      ], comparison: { heading: 'Scriptural Status', columns: ['Tradition', 'Primary Text', 'Oral / Written Emphasis'], rows: [['Hinduism', 'Vedas (Shruti)', 'Exact Sanskrit acoustic chant'], ['Islam', 'Quran', 'Recited Arabic revelation'], ['Buddhism', 'Tripitaka / Sutras', 'Multilingual canon & translation']] } },
    ],
    thinkers: [
      { name: 'Baruch Spinoza', years: '1632–1677', contribution: 'Pioneered historical-contextual scrutiny reading scripture inside human history.' },
      { name: 'Wilfred Cantwell Smith', years: '1916–2000', contribution: 'Reframed “scripture” as a dynamic relational bond between text and living community.' },
    ],
    coreTerms: ['Canon', 'Oral Transmission', 'Redaction Criticism', 'Shruti vs. Smriti', 'Philology', 'Apocrypha'],
    takeaways: ['A book becomes *scripture* through how a living community reveres and enacts it—not ink alone.', 'Canons reflect deliberate historical discernment preserving some voices while shelving others.', 'Philological variant study illuminates how faithful scribes read and adapted ancient words.'],
  },
  {
    id: 'rel-05', number: '05', slug: 'hermeneutics-commentary-orthodoxy-orthopraxy', part: 'Foundations & Comparative Study', domain: 'Interpretation',
    title: 'Hermeneutics, Commentary & Orthodoxy vs. Orthopraxy',
    subtitle: 'Literal vs. allegorical reading, Midrash, Tafsir, Vedanta bhashyas, orthodoxy (right belief), and orthopraxy (right practice).',
    summary: 'How centuries of commentary let fixed ancient texts speak continuously to changing legal, scientific, and ethical worlds.',
    readTime: '7 min read', relatedModel: 'orthodoxy-orthopraxy',
    sections: [
      { id: 'commentary-trad', title: 'Living Commentary Traditions', paragraphs: [
        'Scriptures never read themselves. Communities build vast *commentary* ecosystems—Jewish *Midrash* and Talmudic debate, Islamic *Tafsir* and jurisprudence, Hindu *bhashyas* on the Upanishads, Christian fourfold allegorical exegesis—bridging timeless text with novel moral and civic dilemmas.'
      ], keyPoints: [
        { term: 'Exegesis vs. Eisegesis', detail: 'Drawing meaning carefully out of a text versus reading personal bias into it.' },
        { term: 'Commentary Tradition', detail: 'Accumulated multi-generational scholarship adapting canonical texts to new contexts.' },
      ] },
      { id: 'ortho-axis', title: 'Orthodoxy vs. Orthopraxy', paragraphs: [
        'Scholarly comparison distinguishes *orthodoxy* (“right belief”—creedal precision emphasized heavily in Christian councils) from *orthopraxy* (“right practice”—diet, law, ritual discipline prioritized across Rabbinic Judaism, Islamic fiqh, Hindu dharma, and Confucian li). Every real tradition blends both axes in unique proportions.'
      ], keyPoints: [
        { term: 'Orthodoxy', detail: 'Emphasis on accurate shared doctrinal creed and correct theological formulation.' },
        { term: 'Orthopraxy', detail: 'Emphasis on faithful ethical conduct, daily ritual, and communal legal practice.' },
      ] },
      { id: 'interp-table', title: 'Fourfold interpretive Layers', paragraphs: [
        'Pre-modern readers across faiths rarely flattened rich texts solely into flat modern literalism.'
      ], comparison: { heading: 'Hermeneutic Layers', columns: ['Tradition', 'Literal Anchor', 'Deeper Layer'], rows: [['Jewish PaRDeS', 'Peshat (plain)', 'Midrash, allegory, mystical Sod'], ['Christian Medieval', 'Historical sense', 'Allegory, moral, anagogical'], ['Islamic Tafsir', 'Zahir (outer text)', 'Batin (inner ethical/mystical)']] } },
    ],
    thinkers: [
      { name: 'Moses Maimonides', years: '1138–1204', contribution: 'Harmonized Aristotelian reason with Jewish legal and allegorical commentary.' },
      { name: 'Al-Ghazali', years: '1058–1111', contribution: 'Reconciled Islamic theology, law, and inward Sufi experiential practice.' },
    ],
    coreTerms: ['Exegesis vs. Eisegesis', 'Commentary Tradition', 'Orthodoxy', 'Orthopraxy', 'Midrash', 'Tafsir'],
    takeaways: ['Strict single-layer literalism is largely a modern innovation across world scriptural history.', 'Asking “what do you *do*?” often reveals more than asking “what creed do you sign?”', 'Commentary keeps traditions alive by sustaining principled internal argument across centuries.'],
  },
  {
    id: 'rel-06', number: '06', slug: 'hinduism-jainism-south-asian-traditions', part: 'Foundations & Comparative Study', domain: 'South Asian Traditions',
    title: 'Hinduism, Jainism & South Asian Traditions',
    subtitle: 'Dharma, karma, samsara, moksha, Upanishadic Brahman–Atman, bhakti, ahimsa, and Jain anekantavada.',
    summary: 'South Asia’s interconnected dharmic cosmos uniting duty, rebirth cycles, liberation, devotional love, and radical non-violence.',
    readTime: '7 min read', relatedModel: 'tradition-matrix',
    sections: [
      { id: 'dharmic-core', title: 'Dharma, Karma, Samsara, and Moksha', paragraphs: [
        'Hindu traditions encompass vast pluralism—monism (*Advaita Vedanta*), loving devotion (*bhakti*), yoga, and householder ritual—linked around *dharma* (cosmic/ethical order), *karma* (moral action–consequence), *samsara* (cycle of rebirth), and *moksha* (liberation). The Upanishads explore ultimate unity between inner self (*Atman*) and cosmic ground (*Brahman*).'
      ], keyPoints: [
        { term: 'Dharma', detail: 'Relational cosmic order, ethical duty, and righteous sustaining conduct.' },
        { term: 'Moksha', detail: 'Ultimate release from ignorance and the recurring cycle of samsaric rebirth.' },
      ] },
      { id: 'jainism-ahimsa', title: 'Jainism, Ahimsa, and Many-Sided Truth', paragraphs: [
        'Shaped by Mahavira and earlier Tirthankaras, *Jainism* radicalizes *ahimsa* (non-violence in thought, word, and diet toward all living beings) and epistemic humility via *anekantavada*—reality has infinitely many facets, so no single viewpoint holds total truth (illustrated by blindfolded observers feeling one elephant).'
      ], keyPoints: [
        { term: 'Ahimsa', detail: 'Ethical discipline abstaining from harm toward any sentient life form.' },
        { term: 'Anekantavada', detail: 'Jain doctrine of many-sidedness counseling intellectual humility across viewpoints.' },
      ] },
      { id: 'sa-table', title: 'Paths Within Hindu & Dharmic Thought', paragraphs: [
        'The *Bhagavad Gita* harmonizes three complementary disciplines suited to distinct temperaments.'
      ], comparison: { heading: 'Three Classic Yogas', columns: ['Path', 'Focus', 'Core Practice'], rows: [['Jnana Yoga', 'Contemplative wisdom', 'Discernment of Atman–Brahman'], ['Karma Yoga', 'Selfless action', 'Duty free of ego attachment'], ['Bhakti Yoga', 'Devotional love', 'Surrender, song, reverence']] } },
    ],
    thinkers: [
      { name: 'Adi Shankara', years: 'c. 788–820 CE', contribution: 'Systematized non-dual Advaita Vedanta interpreting the Upanishads.' },
      { name: 'Mahavira', years: 'c. 599–527 BCE', contribution: 'Revitalized Jain non-violence, ascetic restraint, and many-sided epistemology.' },
    ],
    coreTerms: ['Dharma', 'Moksha', 'Ahimsa', 'Anekantavada', 'Atman & Brahman', 'Bhakti'],
    takeaways: ['Dharmic traditions treat liberation as seeing clearly—not solely subscribing to one narrow creed.', 'Sikhism later emerged in Punjab blending devotion to one creator, equality, and selfless service.', 'Jain *anekantavada* remains one of history’s sharpest antidotes to dogmatic absolutism.'],
  },
];
