import type { Chapter } from '../types';

export const PHILOSOPHY_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'phil-07', number: '08', slug: 'metaethics-is-ought-gap-applied-ethics', part: 'Ethics, Society, Language & Science', domain: 'Metaethics',
    title: 'Metaethics, The Is–Ought Gap & Applied Ethics',
    subtitle: 'Moral realism vs. anti-realism, Hume’s guillotine, naturalistic fallacy, bioethics, AI alignment, and animal ethics.',
    summary: 'Whether moral claims state objective truths—and why pure empirical facts alone never dictate value choices.',
    readTime: '7 min read', relatedModel: 'is-ought-gap',
    sections: [
      { id: 'is-ought', title: 'Hume’s Guillotine and Moral Realism', paragraphs: [
        'David Hume noticed writers routinely leap from descriptive statements (*is*) to prescriptive commands (*ought*) without bridging value premises. Crossing the *is–ought gap* invalidly yields the *naturalistic fallacy* (equating “natural” or “evolved” with “good”). *Metaethics* asks whether morality rests on objective stance-independent facts (*moral realism*) or human attitudes and social conventions (*anti-realism*).'
      ], keyPoints: [
        { term: 'Is–Ought Gap', detail: 'Logical divide barring purely descriptive facts from implying moral prescriptions alone.' },
        { term: 'Moral Realism', detail: 'Metaethical thesis that moral truths hold objectively independent of opinion.' },
      ] },
      { id: 'applied-ethics', title: 'Applied Ethics in Practice', paragraphs: [
        'Applied ethics tests theories inside concrete stakes: *bioethics* balances autonomy, beneficence, non-maleficence, and justice; *animal ethics* (Peter Singer) extends moral concern to all sentient capacity for suffering; *technology ethics* tackles algorithmic fairness, privacy, and long-horizon risk.'
      ], keyPoints: [
        { term: 'Moral Circle', detail: 'Expanding boundary defining which beings warrant direct ethical consideration.' },
        { term: 'Naturalistic Fallacy', detail: 'Error of inferring moral goodness straight from biological or natural prevalence.' },
      ] },
      { id: 'meta-table', title: 'Key Metaethical Camps', paragraphs: [
        'Disagreements about what moral words *do* shape how boldly societies assert universal human rights.'
      ], comparison: { heading: 'Metaethical Spectrum', columns: ['View', 'Moral Truths Objective?', 'Status of Claims'], rows: [['Moral Realism', 'Yes', 'Discoverable truths'], ['Constructivism', 'Reason-grounded', 'Agreed under fair deliberation'], ['Expressivism', 'No', 'Attitudes & endorsements']] } },
    ],
    thinkers: [
      { name: 'David Hume', years: '1711–1776', contribution: 'Diagnosed the logical chasm separating descriptive facts from normative values.' },
      { name: 'Peter Singer', years: '1946–Present', contribution: 'Extended utilitarian impartiality to global poverty and sentient animals.' },
    ],
    coreTerms: ['Is–Ought Gap', 'Moral Realism', 'Moral Circle', 'Naturalistic Fallacy', 'Expressivism', 'Bioethics'],
    takeaways: ['Science supplies causal facts; ethics supplies the value premises picking what to pursue.', 'Evolution explains why impulses arose—not whether society ought to endorse them.', 'Moral progress frequently takes the form of widening the circle of sentient concern.'],
  },
  {
    id: 'phil-08', number: '09', slug: 'political-social-philosophy-justice-liberty', part: 'Ethics, Society, Language & Science', domain: 'Social Philosophy',
    title: 'Political & Social Philosophy: Justice & Liberty',
    subtitle: 'Distributive justice, Rawls vs. Nozick, capabilities approach, harm principle, tolerance paradox, and republican freedom.',
    summary: 'How free equals justify property, liberty limits, fair opportunity, and shared democratic norms.',
    readTime: '6 min read',
    sections: [
      { id: 'justice-debates', title: 'Distributive Justice: Rawls, Nozick, and Sen', paragraphs: [
        'John Rawls argued inequalities are just only if tied to open opportunity and benefiting the least advantaged (*difference principle*). Robert Nozick countered with historical *entitlement theory*, treating taxation beyond minimal defense as coercive. Amartya Sen and Martha Nussbaum centered *capabilities*—real freedoms to live healthy, educated, dignified lives.'
      ], keyPoints: [
        { term: 'Difference Principle', detail: 'Rawlsian rule allowing unequal wealth only when improving prospects of the worst-off.' },
        { term: 'Capabilities Approach', detail: 'Justice metric evaluating actual substantive freedoms people can exercise.' },
      ] },
      { id: 'liberty-limits', title: 'The Harm Principle and Paradox of Tolerance', paragraphs: [
        'Mill’s *harm principle* restricts state coercion strictly to preventing tangible harm to others—shielding speech, conscience, and lifestyle choices. Yet Karl Popper warned unlimited tolerance of actively intolerant factions risks destroying open democratic institutions themselves.'
      ], keyPoints: [
        { term: 'Harm Principle', detail: 'Liberal boundary permitting freedom until actions inflict concrete harm upon others.' },
        { term: 'Paradox of Tolerance', detail: 'Warning that open societies must defend norms against groups bent on ending liberty.' },
      ] },
      { id: 'just-table', title: 'Competing Theories of Fair Distribution', paragraphs: [
        'Every tax code, health system, and patent regime reflects a philosophical choice among these criteria.'
      ], comparison: { heading: 'Justice Frameworks', columns: ['Thinker', 'Core Benchmark', 'Policy Implication'], rows: [['John Rawls', 'Fairness behind veil', 'Strong social safety floor'], ['Robert Nozick', 'Voluntary acquisition', 'Minimal night-watchman state'], ['Amartya Sen', 'Substantive capabilities', 'Education, health & agency']] } },
    ],
    thinkers: [
      { name: 'John Rawls', years: '1921–2002', contribution: 'Redefined liberal egalitarianism through justice as fairness.' },
      { name: 'Amartya Sen', years: '1933–Present', contribution: 'Shifted justice assessment from raw income toward lived human capabilities.' },
    ],
    coreTerms: ['Difference Principle', 'Capabilities Approach', 'Harm Principle', 'Paradox of Tolerance', 'Distributive Justice', 'Entitlement Theory'],
    takeaways: ['Liberty disputes hinge on whether freedom means non-interference or real effective choice.', 'Procedural fairness (how rules form) and outcome fairness (who thrives) pull in constant tension.', 'Healthy pluralism depends on pairing broad speech tolerance with firm civic guardrails.'],
  },
  {
    id: 'phil-09', number: '10', slug: 'philosophy-of-language-meaning-reference', part: 'Ethics, Society, Language & Science', domain: 'Philosophy of Language',
    title: 'Philosophy of Language, Meaning & Reference',
    subtitle: 'Sense vs. reference (Frege), ordinary-language games (Wittgenstein), speech acts, Kripke’s rigid designators, and Grice.',
    summary: 'How marks and sounds hook onto external reality, perform social actions, and mean more than literal words.',
    readTime: '6 min read',
    sections: [
      { id: 'sense-reference', title: 'Sense, Reference, and Language Games', paragraphs: [
        'Gottlob Frege resolved why “Morning Star = Evening Star” teaches news: both share one *reference* (Venus) yet differ in *sense* (mode of presentation). Later Wittgenstein abandoned rigid picture-theory meaning, urging philosophers to inspect use inside lived *language games*—greeting, promising, joking, calculating.'
      ], keyPoints: [
        { term: 'Sense vs. Reference', detail: 'Conceptual route identifying an object versus the actual external object named.' },
        { term: 'Language Game', detail: 'Contextual social practice determining how expressions acquire working meaning.' },
      ] },
      { id: 'speech-acts-grice', title: 'Speech Acts and Implicature', paragraphs: [
        'J. L. Austin revealed words do not only describe—*performative speech acts* change reality (“I pronounce you married,” “I apologize”). Paul Grice showed listeners decode unspoken *conversational implicature* via shared cooperation: replying “He has nice handwriting” to a job reference communicates crisp faint praise without stating failure aloud.'
      ], keyPoints: [
        { term: 'Speech Act', detail: 'Utterance executing an action such as promising, warning, ordering, or marrying.' },
        { term: 'Conversational Implicature', detail: 'Intended meaning conveyed indirectly beyond the literal semantic sentence.' },
      ] },
      { id: 'lang-table', title: 'Layers of Linguistic Meaning', paragraphs: [
        'Confusing literal syntax with pragmatic context underlies endless philosophical pseudoproblems.'
      ], comparison: { heading: 'Meaning Dimensions', columns: ['Layer', 'Core Unit', 'Guiding Theorist'], rows: [['Sense & Reference', 'Names & concepts', 'Gottlob Frege'], ['Use in Context', 'Social practices', 'Ludwig Wittgenstein'], ['Pragmatic Intent', 'Speech acts & cues', 'Austin & Grice']] } },
    ],
    thinkers: [
      { name: 'Gottlob Frege', years: '1848–1925', contribution: 'Founded analytic philosophy of language and modern predicate logic.' },
      { name: 'Ludwig Wittgenstein', years: '1889–1951', contribution: 'Moved from logical atomism to ordinary-language use and rule-following.' },
    ],
    coreTerms: ['Sense vs. Reference', 'Language Game', 'Speech Act', 'Conversational Implicature', 'Rigid Designator', 'Private Language Argument'],
    takeaways: ['Two expressions can point to the identical object while conveying entirely different cognitive meanings.', 'Words do not carry fixed meaning inside isolated dictionaries—they work inside social practices.', 'Most legal and diplomatic friction turns on pragmatic implicature as much as literal text.'],
  },
  {
    id: 'phil-10', number: '11', slug: 'philosophy-of-science-induction-falsifiability', part: 'Ethics, Society, Language & Science', domain: 'Philosophy of Science',
    title: 'Philosophy of Science, Induction & Falsifiability',
    subtitle: 'Hume’s problem of induction, Popper’s demarcation, Kuhn’s paradigm shifts, Duhem–Quine underdetermination, and realism.',
    summary: 'What distinguishes science from pseudoscience—and why scientific theories remain powerful yet perpetually revisable.',
    readTime: '7 min read', relatedModel: 'popper-falsification',
    sections: [
      { id: 'induction-popper', title: 'Induction and Popperian Falsifiability', paragraphs: [
        'Hume’s *problem of induction* noted seeing a thousand white swans cannot deductively prove the next swan is white. Karl Popper bypassed verification altogether: a theory is scientific only if *falsifiable*—risking bold predictions a single contrary observation could refute. Untestable theories that explain away every outcome lack empirical bite.'
      ], keyPoints: [
        { term: 'Problem of Induction', detail: 'Logical gap blocking past finite observations from guaranteeing universal future laws.' },
        { term: 'Falsifiability', detail: 'Popperian demarcation requiring testable claims exposed to potential empirical refutation.' },
      ] },
      { id: 'kuhn-duhem', title: 'Paradigm Shifts and Underdetermination', paragraphs: [
        'Thomas Kuhn added history: scientists normally solve puzzles inside a shared *paradigm*, ignoring minor anomalies until crises trigger a discontinuous *paradigm shift* (Newton to Einstein). Meanwhile *Duhem–Quine* notes tests always evaluate a bundle of hypotheses plus instruments—so failed predictions rarely target one isolated sentence automatically.'
      ], keyPoints: [
        { term: 'Paradigm Shift', detail: 'Revolutionary overhaul replacing a discipline’s core concepts, methods, and exemplars.' },
        { term: 'Underdetermination', detail: 'Fact that finite empirical evidence always admits multiple competing theoretical accounts.' },
      ] },
      { id: 'sci-table', title: 'Evolving Models of Scientific Progress', paragraphs: [
        'Modern epistemology blends Popper’s skepticism, Kuhn’s sociology, and Bayesian evidence updating.'
      ], comparison: { heading: 'Views of Science', columns: ['Thinker', 'Core Engine', 'Key Warning'], rows: [['Karl Popper', 'Bold conjecture & refutation', 'Ignore ad-hoc excuses'], ['Thomas Kuhn', 'Normal puzzle → crisis shift', 'Paradigms aren’t purely linear'], ['Bayesian Science', 'Posterior probability update', 'Prior assumptions matter']] } },
    ],
    thinkers: [
      { name: 'Karl Popper', years: '1902–1994', contribution: 'Defined falsifiability as the demarcation criterion separating science from dogma.' },
      { name: 'Thomas Kuhn', years: '1922–1996', contribution: 'Framed scientific history around normal science, anomalies, and paradigm revolutions.' },
    ],
    coreTerms: ['Problem of Induction', 'Falsifiability', 'Paradigm Shift', 'Underdetermination', 'Demarcation Problem', 'Scientific Realism'],
    takeaways: ['A theory that accommodates every conceivable result actually predicts nothing at all.', 'Science advances through communities checking each other’s assumptions, instruments, and anomalies.', 'Scientific knowledge is provisionally true—reliable precisely because it stays open to correction.'],
  },
  {
    id: 'phil-11', number: '12', slug: 'philosophy-of-mathematics-foundations', part: 'Ethics, Society, Language & Science', domain: 'Philosophy of Math',
    title: 'Philosophy of Mathematics & Foundations',
    subtitle: 'Platonism, formalism, intuitionism, logicism, Gödel’s incompleteness impact, and the unreasonable effectiveness.',
    summary: 'Are numbers discovered eternal entities, useful human conventions, or mental constructions—and why do they fit physics?',
    readTime: '6 min read',
    sections: [
      { id: 'math-schools', title: 'Discovered Reality vs. Invented Rules', paragraphs: [
        '*Mathematical Platonism* holds primes and $\\pi$ exist abstractly outside space-time, discovered like continents. *Formalism* (Hilbert) views math as rule-governed symbol manipulation on paper. *Intuitionism* (Brouwer) demands constructive proof before claiming an object exists, rejecting law-of-excluded-middle existence proofs.'
      ], keyPoints: [
        { term: 'Mathematical Platonism', detail: 'Realist stance claiming mathematical objects exist independently of human minds.' },
        { term: 'Formalism', detail: 'Program analyzing mathematics purely as consistent manipulation of formal symbols.' },
      ] },
      { id: 'godel-wigner', title: 'Incompleteness and Unreasonable Effectiveness', paragraphs: [
        'Kurt Gödel’s *incompleteness theorems* overturned Hilbert’s hope for one complete, self-certifying foundation of arithmetic: any sufficiently strong consistent axiom system contains true statements unprovable inside it. Yet Eugene Wigner marveled at mathematics’ “unreasonable effectiveness” predicting unseen physics like antimatter and radio waves.'
      ], keyPoints: [
        { term: 'Logicism', detail: 'Project (Frege, Russell) attempting to reduce all mathematics to pure symbolic logic.' },
        { term: 'Nominalism (Math)', detail: 'Skeptical position treating numbers as useful fictional labels without abstract existence.' },
      ] },
      { id: 'math-table', title: 'Four Foundations Compared', paragraphs: [
        'Each school trades metaphysical economy against ease of explaining scientific applicability.'
      ], comparison: { heading: 'Foundational Positions', columns: ['School', 'Status of Numbers', 'Core Obstacle'], rows: [['Platonism', 'Abstract real entities', 'How do brains access them?'], ['Formalism', 'Symbols & rule games', 'Why do they fit physics?'], ['Intuitionism', 'Mental constructions', 'Sacrifices classical theorems']] } },
    ],
    thinkers: [
      { name: 'Kurt Gödel', years: '1906–1978', contribution: 'Proved fundamental limits of formal axiomatic completeness and self-consistency.' },
      { name: 'David Hilbert', years: '1862–1943', contribution: 'Championed rigorous axiomatization and the formalist consistency program.' },
    ],
    coreTerms: ['Mathematical Platonism', 'Formalism', 'Logicism', 'Intuitionism', 'Unreasonable Effectiveness', 'Indispensability Argument'],
    takeaways: ['No single finite axiom set captures every arithmetic truth cleanly.', 'Platonism matches mathematicians’ lived sense of discovery; nominalism simplifies ontology.', 'The indispensability argument treats math as real because physics cannot state laws without it.'],
  },
  {
    id: 'phil-12', number: '13', slug: 'aesthetics-existentialism-global-traditions', part: 'Ethics, Society, Language & Science', domain: 'Global & Existential',
    title: 'Aesthetics, Existentialism & Global Traditions',
    subtitle: 'Beauty and the sublime, Kierkegaard–Sartre–Camus, Confucian virtue, Daoist harmony, Advaita, Buddhist no-self, and Ubuntu.',
    summary: 'How thinkers worldwide confront beauty, freedom, meaning, mortality, and interconnected human community.',
    readTime: '7 min read',
    sections: [
      { id: 'aesthetics-exist', title: 'Aesthetics and Existential Freedom', paragraphs: [
        'Kant distinguished calm *beauty* from awe-inducing *sublimity* overwhelming our senses. *Existentialism* (Kierkegaard, Nietzsche, Sartre, Beauvoir, Camus) reversed classical essence: *existence precedes essence*—we carry no pre-written blueprint and forge meaning freely through choices under finitude and absurdity.'
      ], keyPoints: [
        { term: 'Sublime', detail: 'Aesthetic awe provoked by vastness or force surpassing ordinary imaginative grasp.' },
        { term: 'Existence Precedes Essence', detail: 'Sartrean claim that human beings define their own nature through lived choices.' },
      ] },
      { id: 'global-wisdom', title: 'Asian and African Philosophical Traditions', paragraphs: [
        'Global philosophy spans rich non-Western systems: *Confucianism* anchors ethics in relational roles (*ren*, *li*); *Daoism* prizes effortless alignment (*wu wei*); Buddhist *anatta* dissolves fixed enduring ego to ease suffering; African *Ubuntu* articulates relational personhood: “I am because we are.”'
      ], keyPoints: [
        { term: 'Anatta (No-Self)', detail: 'Buddhist analysis seeing personhood as dynamic changing processes rather than fixed soul.' },
        { term: 'Ubuntu', detail: 'Southern African ethical vision rooting dignity and identity inside reciprocal community.' },
      ] },
      { id: 'global-table', title: 'Cross-Cultural Visions of Flourishing', paragraphs: [
        'Comparing global traditions widens philosophy well beyond solitary European rationalism.'
      ], comparison: { heading: 'Global Traditions', columns: ['Tradition', 'Core Principle', 'Guiding Practice'], rows: [['Existentialism', 'Radical self-creation', 'Authentic responsibility'], ['Confucianism', 'Relational harmony (ren)', 'Self-cultivation & ritual'], ['Ubuntu', 'Interconnected personhood', 'Mutual dignity & reciprocity']] } },
    ],
    thinkers: [
      { name: 'Simone de Beauvoir', years: '1908–1986', contribution: 'United existential freedom with social analysis of gender and situated ethics.' },
      { name: 'Nagarjuna', years: 'c. 150–250 CE', contribution: 'Systematized Buddhist emptiness (sunyata) and dependent origination.' },
    ],
    coreTerms: ['Sublime', 'Existence Precedes Essence', 'Anatta (No-Self)', 'Ubuntu', 'Wu Wei', 'Absurdism'],
    takeaways: ['Existential freedom brings responsibility—blaming nature or fate is Sartre’s “bad faith.”', 'Western individualism and African/East Asian relational ethics offer complementary lenses.', 'Philosophy’s deepest questions—self, justice, beauty, mortality—belong to every civilization.'],
  },
];
