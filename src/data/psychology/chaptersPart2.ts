import type { Chapter } from '../types';

export const CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'ch-07',
    number: '07',
    slug: 'cognition-decision',
    part: 'Mind & Cognition',
    domain: 'Cognition',
    title: 'Cognition, Language & Decision-Making',
    subtitle: 'How humans reason under uncertainty, deploy fast heuristics, structure language, and solve novel problems.',
    summary: 'Dual-process thinking, bounded rationality, prospect theory, heuristics, language comprehension, and intelligence models.',
    readTime: '8 min read',
    relatedModel: 'dual-process',
    sections: [
      {
        id: 'dual-process',
        title: 'Dual-Process Thinking and Bounded Rationality',
        paragraphs: [
          'Human reasoning rarely matches ideal textbook logic because attention and time are scarce. Dual-process theories organize cognition into two functional modes: System 1 operates rapidly, associatively, and effortlessly—producing immediate intuitions, pattern recognition, and emotional impressions. System 2 engages slowly, deliberately, and effortfully—executing rule-based checks, arithmetic, and counterfactual simulation.',
          'Crucially, System 1 is not inherently flawed; expert chess players, physicians, and musicians rely on finely trained intuitive pattern recognition. Systematic errors occur primarily when System 1 answers an unfamiliar or statistically subtle question with a quick proxy, and System 2 accepts that intuition without auditing it.'
        ]
      },
      {
        id: 'heuristics-prospect',
        title: 'Heuristics and Prospect Theory',
        paragraphs: [
          'Herbert Simon introduced bounded rationality to emphasize that real minds "satisfice"—searching for solutions that are good enough rather than mathematically optimal. To navigate uncertainty, we lean on fast heuristics such as availability (judging likelihood by how easily examples come to mind), representativeness (judging likelihood by similarity to a prototype while neglecting base rates), and anchoring (drifting numerically toward an initial reference value).',
          'Under risk, Daniel Kahneman and Amos Tversky’s prospect theory demonstrated that people evaluate outcomes relative to a subjective reference point rather than total wealth. Losses loom roughly twice as large psychologically as equivalent gains—explaining why identical facts phrased as "90% survival" versus "10% mortality" produce sharply different choices.'
        ],
        comparison: {
          heading: 'Key Judgment Tendencies Under Uncertainty',
          columns: ['Mechanism', 'Cognitive Shortcut', 'Predictable Distortion'],
          rows: [
            ['Availability Heuristic', 'Frequency estimated via ease of mental recall', 'Vivid rare events feel more common than mundane frequent risks'],
            ['Base-Rate Neglect', 'Similarity to a stereotype overrides prior probability', 'Specific narratives outrank statistical frequencies'],
            ['Loss Aversion', 'Losses carry steeper psychological impact than equal gains', 'Sunk-cost persistence and excessive risk aversion on gains'],
            ['Framing Effect', 'Choices shift based on wording of the reference point', 'Identical probabilities trigger opposite decisions'],
          ],
        }
      },
      {
        id: 'language-intelligence',
        title: 'Language Structure and Intelligence',
        paragraphs: [
          'Language links hierarchical syntax (combining finite rules to generate infinite novel meanings) with semantics and pragmatic social intent. Under the Sapir–Whorf hypothesis, strong linguistic determinism ("language completely restricts what can be thought") lacks empirical support, whereas weaker linguistic relativity shows labels modestly nudge perception and memory. Concept formation similarly blends prototypes (averaged ideals) with exemplars (remembered real instances).',
          'In psychometrics, intelligence describes general cognitive ability to reason, learn, and adapt across novel problems. Factor analysis consistently reveals a broad positive correlation across cognitive tests (Spearman’s g), commonly differentiated into fluid and crystallized intelligence. Alternative frameworks widen scope with mixed evidentiary support: Sternberg’s triarchic model separates analytic, creative, and practical skills; emotional intelligence predicts modest social outcomes beyond personality/g; whereas Gardner’s proposed "multiple intelligences" lack strong psychometric independence.'
        ],
        keyPoints: [
          { term: 'Confirmation Bias & Problem Barriers', detail: 'Mental set (reusing stale solution paths) and functional fixedness (seeing objects solely in their default role) stall insight, while divergent thinking widens candidate ideas before convergent selection narrows them.' },
          { term: 'Fluid vs. Crystallized & CHC Model', detail: 'The Cattell–Horn–Carroll (CHC) model nests Spearman’s g above broad abilities including fluid reasoning (which peaks in early adulthood), crystallized knowledge (which expands across mid- and late life), working memory, and processing speed—operationalized clinically in instruments like the Wechsler Adult Intelligence Scale (WAIS).' },
          { term: 'The Flynn Effect & Stereotype Threat', detail: 'James Flynn (1984) documented secular 20th-century IQ gains tied to schooling and nutrition before recent high-income plateaus. Stereotype threat describes situational underperformance when negative group labels loom salient, though meta-analyses find smaller, less uniform effects than early demonstrations.' },
        ]
      }
    ],
    thinkers: [
      { name: 'Herbert Simon', years: '1916–2001', contribution: 'Coined bounded rationality and satisficing, bridging cognitive psychology and economics.' },
      { name: 'Daniel Kahneman & Amos Tversky', years: '1934–2024 / 1937–1996', contribution: 'Mapped judgment heuristics, cognitive biases, and prospect theory under uncertainty.' },
      { name: 'Raymond Cattell', years: '1905–1998', contribution: 'Distinguished fluid intelligence from crystallized knowledge across the adult lifespan.' }
    ],
    coreTerms: ['System 1 / System 2', 'Bounded Rationality', 'Loss Aversion', 'Base-Rate Neglect', 'Fluid Intelligence', 'Confirmation Bias'],
    takeaways: [
      'Most cognitive biases are side effects of fast, efficient heuristics applied outside their ideal environment.',
      'Reference points drive human valuation more strongly than absolute totals.',
      'Step through classic reasoning scenarios in the interactive Dual-Process Explorer.'
    ]
  },
  {
    id: 'ch-08',
    number: '08',
    slug: 'emotion-motivation',
    part: 'Self & Society',
    domain: 'Emotion',
    title: 'Emotion & Motivation',
    subtitle: 'Why feelings arise, how physiological arousal interacts with performance, and what sustains human drive.',
    summary: 'Classical and constructed theories of emotion, Yerkes–Dodson arousal law, Self-Determination Theory, and affective forecasting.',
    readTime: '7 min read',
    relatedModel: 'arousal',
    sections: [
      {
        id: 'emotion-theories',
        title: 'Competing Theories of Emotion',
        paragraphs: [
          'What turns a pounding heart and racing thoughts into fear rather than excitement? Across a century of inquiry, psychologists proposed progressively richer explanations linking bodily arousal, cognitive appraisal, and cultural language.'
        ],
        comparison: {
          heading: 'Major Frameworks Explaining Emotional Experience',
          columns: ['Theory', 'Sequence of Events', 'Core Insight'],
          rows: [
            ['James–Lange', 'Stimulus → Bodily Response → Emotion', 'Feeling is the brain’s perception of peripheral physiological changes'],
            ['Cannon–Bard', 'Stimulus → Arousal & Emotion simultaneously', 'Subcortical relays fire emotional experience and bodily readiness in parallel'],
            ['Schachter–Singer (Two-Factor)', 'Stimulus → Arousal + Cognitive Label → Emotion', 'Ambiguous arousal acquires specific flavor from contextual interpretation'],
            ['Constructed Emotion (Barrett)', 'Interoception + Concept Knowledge + Context', 'Emotions are predictive brain categories, not fixed universal fingerprints'],
          ],
        }
      },
      {
        id: 'motivation',
        title: 'Motivation, Drives, and Self-Determination',
        paragraphs: [
          'Motivation encompasses the forces that initiate, direct, and sustain goal-directed behavior. Biological drives maintain homeostasis via feedback loops—for instance, ghrelin signals hunger while leptin signals satiety—while Abraham Maslow’s well-known hierarchy organized needs from survival to self-actualization (modern evidence shows human motives overlap dynamically rather than climbing a rigid ladder).',
          'Self-Determination Theory (SDT) identifies three basic psychological needs that cultivate durable intrinsic motivation: autonomy (feeling volitional rather than controlled), competence (experiencing effective mastery), and relatedness (feeling meaningfully connected to others). Environments that undermine autonomy with rigid external surveillance often trigger the overjustification effect—dampening intrinsic interest once external rewards vanish.'
        ],
        keyPoints: [
          { term: 'Universal Expressions vs. Context', detail: 'Paul Ekman documented cross-cultural recognition of core facial configurations, though modern research shows context and culture strongly shape expression and interpretation; facial-feedback effects prove small and pose-dependent in multi-lab replications.' },
          { term: 'Yerkes–Dodson Law', detail: 'Performance follows an inverted-U curve relative to arousal; complex analytical tasks peak at lower arousal than simple physical execution.' },
          { term: 'Approach vs. Avoidance Goals', detail: 'Goals framed around attaining positive states generally sustain better persistence and well-being than chronic threat avoidance.' },
        ]
      },
      {
        id: 'regulation',
        title: 'Emotion Regulation and Affective Forecasting',
        paragraphs: [
          'Emotions provide rapid value information, yet rigid avoidance or chronic suppression carries physiological and cognitive costs. Adaptive regulation strategies intervene early: cognitive reappraisal reframes a stressor’s meaning before distress escalates, while expressive suppression merely masks outward cues while elevating internal sympathetic strain.',
          'We also consistently misjudge how future events will make us feel—a phenomenon termed affective forecasting error. Through impact bias, people overestimate both the intensity and duration of future highs and lows, forgetting the quiet power of their psychological immune system to rationalize, adapt, and normalize change.'
        ]
      }
    ],
    thinkers: [
      { name: 'William James', years: '1842–1910', contribution: 'Linked bodily interoception directly to the subjective quality of emotion.' },
      { name: 'Edward Deci & Richard Ryan', years: 'Contemporary', contribution: 'Formulated Self-Determination Theory detailing autonomy, competence, and relatedness.' },
      { name: 'Lisa Feldman Barrett', years: '1963–', contribution: 'Developed the theory of constructed emotion grounded in predictive interoception.' }
    ],
    coreTerms: ['Cognitive Appraisal', 'Interoception', 'Autonomy', 'Overjustification Effect', 'Cognitive Reappraisal', 'Impact Bias'],
    takeaways: [
      'Emotions emerge from an interplay of bodily sensation, context, and learned conceptual framing.',
      'Optimal performance depends on calibrating arousal to task complexity—explore this in the Yerkes–Dodson model.',
      'Lasting intrinsic motivation rests on autonomy, competence, and relatedness.'
    ]
  },
  {
    id: 'ch-09',
    number: '09',
    slug: 'developmental-psychology',
    part: 'Self & Society',
    domain: 'Development',
    title: 'Developmental Psychology',
    subtitle: 'How cognitive capacity, attachment security, moral reasoning, and identity unfold across the entire lifespan.',
    summary: 'Gene–environment interplay, Piaget vs. Vygotsky, attachment patterns, Erikson’s psychosocial stages, and adult aging.',
    readTime: '8 min read',
    sections: [
      {
        id: 'nature-nurture',
        title: 'Nature, Nurture, and Epigenetics',
        paragraphs: [
          'Development is no longer framed as genes versus environment; it is continuous gene-by-environment interaction. Heritable traits influence which experiences an individual seeks and evokes, while stress, nutrition, care, and learning regulate gene expression epigenetically across critical and sensitive periods.',
          'Prenatally, development progresses through germinal (weeks 0–2), embryonic (weeks 3–8, peak structural vulnerability), and fetal (weeks 9–birth) stages. During these sensitive windows, teratogens—such as alcohol, certain infections, heavy metals, or specific medications—can cause disproportionate neurodevelopmental disruption depending on exposure timing and dose. Newborns enter equipped with survival reflexes (rooting, Moro startle) and rapidly track novelty through habituation.'
        ]
      },
      {
        id: 'cognitive-dev',
        title: 'Cognitive, Moral, and Social Development',
        paragraphs: [
          'Jean Piaget mapped how children actively construct mental schemas through assimilation (interpreting novelty using existing structures) and accommodation (modifying structures when novelty resists). While modern studies show infants grasp object permanence and physical causality earlier than Piaget thought, his progression from concrete sensory thought to abstract hypothetical reasoning remains foundational. A pivotal milestone around ages four to five is Theory of Mind—recognizing via false-belief tasks (such as Sally–Anne) that others hold beliefs distinct from one’s own.',
          'Lev Vygotsky emphasized that cognitive growth is fundamentally social. His zone of proximal development marks the space between what a learner can do alone and what they accomplish with calibrated scaffolding from a more capable partner—eventually internalizing shared dialogue as private inner speech. In moral development, Lawrence Kohlberg traced progression from preconventional (punishment/reward), to conventional (norms/law), to postconventional (abstract justice principles)—critiqued by Carol Gilligan for under-weighting relational care ethics alongside abstract rules.',
          'Harry Harlow’s contact-comfort experiments overturned purely food-driven attachment theories, showing infant primates clung to soft comfort over wire feeders. Across childhood, Diana Baumrind’s parenting typology highlights how authoritative parenting (high warmth paired with firm, reasoned boundaries) consistently outperforms authoritarian rigidity, permissive leniency, and uninvolved neglect in self-regulation and academic outcomes.'
        ],
        comparison: {
          heading: 'Attachment Patterns (Bowlby & Ainsworth)',
          columns: ['Pattern', 'Caregiver Context', 'Internal Working Model'],
          rows: [
            ['Secure', 'Consistent, attuned, responsive care', 'Others are generally reliable; distress can be co-regulated'],
            ['Anxious–Ambivalent', 'Inconsistent or unpredictable responsiveness', 'Heightened vigilance for abandonment; amplified protest'],
            ['Dismissing–Avoidant', 'Emotional dismissal or premature push toward autonomy', 'Deactivates bids for support; favors strict self-reliance'],
            ['Disorganized', 'Frightening or chronically conflicted caregiving', 'Collapse of coherent strategy; simultaneous approach and fear'],
          ],
        }
      },
      {
        id: 'lifespan',
        title: 'Identity, Aging, and Bereavement Across Adulthood',
        paragraphs: [
          'Erik Erikson framed development as a sequence of lifelong psychosocial tensions—from early trust and autonomy, through adolescent identity exploration, to adult intimacy, generativity (investing in subsequent generations), and late-life integrity. James Marcia operationalized adolescent identity along two axes (exploration and commitment) into four statuses: diffusion, foreclosure, moratorium, and achievement.',
          'Adolescent neurobiology features an intentional developmental offset: reward-sensitive limbic circuits mature rapidly during puberty while prefrontal executive control finishes myelinating into the mid-twenties. In later adulthood, Laura Carstensen’s socioemotional selectivity theory explains the positivity effect: as perceived time horizons narrow, adults deliberately prioritize emotionally meaningful ties over broad novelty. Normal cognitive aging remains distinct from major neurocognitive disorders (such as Alzheimer’s disease), which involve progressive functional impairment across memory, language, or executive domains.',
          'Across major losses, contemporary grief science replaces rigid five-stage checklists with Margaret Stroebe and Henk Schut’s Dual Process Model of Coping with Bereavement: healthy adaptation oscillates naturally between loss-oriented processing (feeling grief, remembering) and restoration-oriented tasks (rebuilding routines, roles, and identity). Only when acute yearning and functional paralysis persist rigidly well beyond normative cultural timelines—commonly ≥12 months in adults—is Prolonged Grief Disorder considered.'
        ]
      }
    ],
    thinkers: [
      { name: 'Jean Piaget', years: '1896–1980', contribution: 'Pioneered genetic epistemology—how children construct increasingly abstract mental models.' },
      { name: 'Lev Vygotsky', years: '1896–1934', contribution: 'Introduced scaffolding, private speech, and the zone of proximal development.' },
      { name: 'Mary Ainsworth', years: '1913–1999', contribution: 'Created the Strange Situation procedure to empirically classify infant attachment styles.' }
    ],
    coreTerms: ['Schema Accommodation', 'Zone of Proximal Development', 'Secure Attachment', 'Internal Working Model', 'Generativity', 'Positivity Effect'],
    takeaways: [
      'Early attachment templates guide expectations about trust and closeness, yet remain revisable through secure adult experiences.',
      'Learning accelerates inside the zone of proximal development when support fades gracefully as competence grows.',
      'Development continues actively from infancy through old age, with distinct strengths emerging at every phase.'
    ]
  },
  {
    id: 'ch-10',
    number: '10',
    slug: 'personality-individuality',
    part: 'Self & Society',
    domain: 'Personality',
    title: 'Personality & Individual Differences',
    subtitle: 'Stable patterns of thought, emotion, and behavior—and the frameworks built to measure them.',
    summary: 'Big Five trait model (OCEAN), psychodynamic defense mechanisms, humanistic self-concept, and person–situation debate.',
    readTime: '7 min read',
    relatedModel: 'big-five',
    sections: [
      {
        id: 'big-five',
        title: 'The Five-Factor (OCEAN) Architecture',
        paragraphs: [
          'Decades of cross-cultural lexical and factor-analytic research converged on five broad, relatively orthogonal dimensions capturing much of human personality variation. Rather than rigid "types" that sort people into boxes, traits represent continuous normal distributions—most individuals cluster near the middle rather than at extremes.'
        ],
        comparison: {
          heading: 'The Five-Factor Model of Personality',
          columns: ['Dimension', 'High-End Tendencies', 'Low-End Tendencies'],
          rows: [
            ['Openness', 'Abstract curiosity, aesthetic sensitivity, intellectual exploration', 'Concrete pragmatism, preference for familiarity and tradition'],
            ['Conscientiousness', 'Organization, impulse delay, diligence, goal follow-through', 'Spontaneity, flexibility, lower adherence to strict schedules'],
            ['Extraversion', 'Social energy, assertiveness, positive-emotion reactivity', 'Solitude recharge, quiet reflection, measured social pace'],
            ['Agreeableness', 'Cooperative empathy, modesty, trust, conflict avoidance', 'Direct skepticism, competitive candor, sharp boundary setting'],
            ['Neuroticism', 'Heightened sensitivity to threat, volatility, self-criticism', 'Emotional evenness, composure under acute pressure'],
          ],
        }
      },
      {
        id: 'perspectives',
        title: 'Psychodynamic, Humanistic, and Social-Cognitive Lenses',
        paragraphs: [
          'Trait models describe what people are like on average—extended by the HEXACO model, which adds a sixth Honesty–Humility axis, and studied in antagonistic extremes via the overlapping Dark Triad (narcissism, Machiavellianism, psychopathy). Other traditions explore internal dynamics: psychodynamic frameworks emphasize unconscious conflict and ego defenses (historically broadened by Jung’s archetypes and Adler’s inferiority compensation, though these lack strong experimental testing).',
          'Humanistic thinkers like Carl Rogers focused on congruence between the real and ideal self through unconditional positive regard. Social-cognitive researchers—including Albert Bandura (reciprocal determinism) and Walter Mischel (if–then behavioral signatures)—resolved the person–situation debate: single moments reflect context, while long-run aggregates stay stable. In assessment, empirically keyed inventories (MMPI, NEO-PI) achieve far higher reliability and validity than classic projective tests like the Rorschach inkblots or TAT.'
        ],
        principle: {
          label: 'Trait Stability',
          statement: 'Personality exhibits both continuity and maturity: across adulthood, average levels of Conscientiousness and Agreeableness rise while Neuroticism gradually declines—a pattern researchers call the maturity principle.',
        }
      }
    ],
    thinkers: [
      { name: 'Sigmund Freud', years: '1856–1939', contribution: 'Introduced unconscious dynamics, internal conflict, and ego defense mechanisms—many still studied empirically today.' },
      { name: 'Carl Rogers', years: '1902–1987', contribution: 'Centered psychological health on congruence, empathy, and unconditional positive regard.' },
      { name: 'Paul Costa & Robert McCrae', years: 'Contemporary', contribution: 'Systematized the empirical measurement and longitudinal stability of the Five-Factor Model.' }
    ],
    coreTerms: ['Five-Factor Model', 'Defense Mechanism', 'Self-Efficacy', 'Locus of Control', 'Congruence', 'Maturity Principle'],
    takeaways: [
      'Personality consists of continuous tendencies, not fixed binary personality types.',
      'Context dictates moment-to-moment behavior; traits predict long-run statistical averages.',
      'Experiment with factor combinations in the interactive Big Five Trait Profile model.'
    ]
  },
  {
    id: 'ch-11',
    number: '11',
    slug: 'social-psychology',
    part: 'Self & Society',
    domain: 'Social',
    title: 'Social Psychology & Influence',
    subtitle: 'How real, imagined, or implied presence of other people reshapes thought, judgment, and moral action.',
    summary: 'Attribution biases, cognitive dissonance, conformity, obedience, persuasion routes, group dynamics, and intergroup bias.',
    readTime: '8 min read',
    sections: [
      {
        id: 'attribution',
        title: 'Attribution and Cognitive Dissonance',
        paragraphs: [
          'Humans are intuitive scientists constantly inferring why others act the way they do. The fundamental attribution error leads observers to over-credit internal personality traits for others’ missteps while excusing their own mistakes through situational pressure (the actor–observer asymmetry).',
          'Internally, when two beliefs or a belief and an action clash sharply, we experience cognitive dissonance—an aversive tension that motivates swift resolution. Rather than always revising behavior, minds frequently rewrite attitudes, minimize harm, or invent justifications to protect a coherent self-image.'
        ]
      },
      {
        id: 'influence-obedience',
        title: 'Conformity, Obedience, and Group Dynamics',
        paragraphs: [
          'Solomon Asch demonstrated that roughly three-quarters of participants conformed at least once to a group’s visibly incorrect judgment—driven either by normative pressure (fear of rejection) or informational influence (treating the group as evidence when uncertain). Stanley Milgram’s obedience paradigm went further, revealing how incremental escalation, perceived authority legitimacy, and diffusion of responsibility can override individual moral hesitation. By contrast, archival audits of Philip Zimbardo’s 1971 Stanford Prison Experiment revealed heavy experimenter coaching and demand characteristics—illustrating why classic dramatic demonstrations require critical scrutiny.',
          'In everyday persuasion, compliance relies on sequential tactics: foot-in-the-door (small request before large), door-in-the-face (large request before smaller compromise), and low-balling (changing terms after commitment). Across group performance, social facilitation sharpens simple practiced tasks under observation while social loafing shrinks effort on anonymous collective tasks; deindividuation weakens personal accountability inside crowds; and groupthink narrows consensus prematurely when cohesion suppresses dissent.'
        ],
        comparison: {
          heading: 'Core Forces of Social Influence',
          columns: ['Phenomenon', 'Driving Mechanism', 'Protective Countermeasure'],
          rows: [
            ['Conformity (Asch)', 'Social approval & ambiguity resolution', 'A single dissenting ally sharply drops compliance'],
            ['Bystander Effect', 'Diffusion of responsibility & pluralistic ignorance', 'Assign responsibility directly to one specific individual'],
            ['Groupthink', 'Excessive cohesion suppressing critical scrutiny', 'Structured devil’s advocacy and anonymous initial voting'],
            ['Fundamental Attribution Error', 'Over-weighting character over hidden constraints', 'Actively generate three situational explanations first'],
          ],
        }
      },
      {
        id: 'persuasion-intergroup',
        title: 'Persuasion and Intergroup Bias',
        paragraphs: [
          'The Elaboration Likelihood Model maps two routes to attitude change: the central route evaluates substantive argument quality (producing durable persuasion when audiences are motivated and attentive), while the peripheral route leans on surface cues like attractiveness, authority aesthetics, mere exposure (familiarity boosting liking), or repetition. Expectations can also generate self-fulfilling prophecies when beliefs subtly reshape another person’s behavior.',
          'Even arbitrary group boundaries rapidly trigger in-group favoritism—our tendency to perceive out-group members as homogenous while appreciating nuance within our own circle. Implicit measures such as the Implicit Association Test (IAT) capture aggregate group-level associations yet show low individual test–retest reliability and modest behavioral prediction. Sustained contact reduces prejudice most reliably when groups meet under equal status, pursue shared cooperative goals (as in Sherif’s Robbers Cave and Aronson’s jigsaw classroom), and enjoy institutional support.'
        ]
      },
      {
        id: 'close-relationships',
        title: 'Close Relationships and Interpersonal Dynamics',
        paragraphs: [
          'Social psychology extends beyond strangers into enduring intimacy and partnership. Robert Sternberg’s triangular theory characterizes love as varying combinations of intimacy (emotional closeness), passion (motivational arousal), and commitment (decision to maintain the bond). Adult attachment frameworks likewise translate early caregiving expectations into two continuous axes: attachment anxiety (fear of abandonment) and attachment avoidance (discomfort with dependence).',
          'Longitudinal relationship observation—notably by John Gottman and colleagues—identifies recurring conflict sequences tied to distress: demand–withdraw cycles, and four corrosive communication habits (criticism of character rather than behavior, contempt, defensiveness, and stonewalling). While popular claims of exact single-number divorce prediction rates face methodological debate, responsiveness to bids for connection and repair after rupture remain consistent correlates of relational stability.'
        ]
      }
    ],
    thinkers: [
      { name: 'Leon Festinger', years: '1919–1989', contribution: 'Developed cognitive dissonance theory explaining how inconsistency reshapes belief.' },
      { name: 'Solomon Asch', years: '1907–1996', contribution: 'Quantified social conformity under unambiguous visual perception tasks.' },
      { name: 'Muzafer Sherif', years: '1906–1988', contribution: 'Demonstrated through Robbers Cave how superordinate cooperative goals dissolve intergroup hostility.' }
    ],
    coreTerms: ['Fundamental Attribution Error', 'Cognitive Dissonance', 'Diffusion of Responsibility', 'Group Polarization', 'Elaboration Likelihood', 'In-Group Bias'],
    takeaways: [
      'Situational architecture routinely overrides private values more powerfully than observers expect.',
      'Attitudes often follow behavior backward as a way to resolve uncomfortable dissonance.',
      'Equal-status cooperation toward shared goals remains the most reliable antidote to intergroup division.'
    ]
  },
  {
    id: 'ch-12',
    number: '12',
    slug: 'clinical-applied',
    part: 'Applied & Specialized',
    domain: 'Clinical',
    title: 'Clinical Psychology & Evidence-Based Care',
    subtitle: 'Understanding psychopathology dimensionally and the mechanisms behind empirically supported psychotherapy.',
    summary: 'Biopsychosocial model, diagnostic criteria vs. continua, major disorder domains, CBT/ACT/DBT/psychodynamic care, and therapeutic alliance.',
    readTime: '9 min read',
    sections: [
      {
        id: 'biopsychosocial',
        title: 'The Biopsychosocial Model and Classification',
        paragraphs: [
          'Psychological distress rarely reduces to a single broken chemical or single childhood event. The biopsychosocial model integrates biological vulnerability (genetics, sleep, neurochemistry), psychological maintenance loops (avoidance, rumination, core beliefs), and social environment (trauma, isolation, economic stability).',
          'Standardized manuals like the DSM-5-TR and ICD-11 provide shared clinical language, yet contemporary research increasingly views mental health dimensionally rather than strictly categorically. Traits like anxiety, mood lability, and compulsive certainty span smooth spectra where disorder is defined by meaningful distress, rigidity, or functional impairment rather than mere eccentricity.'
        ],
        keyPoints: [
          { term: 'Diathesis–Stress Model', detail: 'Latent vulnerabilities interact with cumulative environmental stressors to determine whether symptoms emerge.' },
          { term: 'Maintenance Loops', detail: 'Short-term coping behaviors—like avoiding feared places—bring immediate relief while inadvertently preserving the long-term disorder.' },
          { term: 'Comorbidity', detail: 'Co-occurrence of distinct diagnostic labels often reflects shared underlying transdiagnostic factors like repetitive negative thinking.' },
        ]
      },
      {
        id: 'therapies',
        title: 'Major Evidence-Based Psychotherapies',
        paragraphs: [
          'Randomized clinical trials show that structured psychotherapies achieve durable outcomes across mood, anxiety, trauma, and interpersonal difficulties—often comparable to medication for mild-to-moderate presentations, and strongest in combination for severe or recurrent illness.'
        ],
        comparison: {
          heading: 'Core Empirically Supported Therapeutic Modalities',
          columns: ['Modality', 'Primary Mechanism of Change', 'Representative Focus'],
          rows: [
            ['Cognitive Behavioral (CBT)', 'Testing distorted appraisals and modifying avoidance behaviors', 'Depression, panic, generalized anxiety, insomnia'],
            ['Exposure & ERP', 'Inhibitory learning through sustained contact without safety rituals', 'Phobias (e.g., Wolpe’s systematic desensitization), PTSD, OCD'],
            ['Acceptance & Commitment (ACT)', 'Psychological flexibility, defusion from thoughts, value-guided action', 'Chronic stress, persistent pain, experiential avoidance'],
            ['Dialectical Behavior (DBT)', 'Distress tolerance, emotion regulation, mindfulness, interpersonal skills', 'Severe emotional dysregulation, self-harm risk'],
            ['Psychodynamic / Relational', 'Insight into recurring unconscious relational patterns and defense habits', 'Chronic interpersonal conflict, identity, grief'],
            ['Group, Family & MI Formats', 'Peer universality, circular family dynamics, collaborative ambivalence resolution', 'Substance use (Motivational Interviewing), couples, systems'],
          ],
        }
      },
      {
        id: 'common-factors',
        title: 'Alliance, Neuromodulation & Legal Ethics',
        paragraphs: [
          'Across modalities, one predictor repeatedly accounts for a substantial share of clinical improvement: the therapeutic alliance—shared agreement on goals, collaboration on tasks, and genuine relational safety. For severe, catatonic, or treatment-resistant depression unresponsive to psychotherapy and medication, neuromodulation offers vital options: electroconvulsive therapy (ECT) achieves high remission rates (traded against transient memory loss), while repetitive transcranial magnetic stimulation (rTMS) stimulates prefrontal cortex non-invasively without anesthesia.',
          'Clinicians also operate under clear legal and ethical duties shaped in part by mid-20th-century deinstitutionalization. Confidentiality protects client disclosures except under narrowly defined thresholds: imminent risk of self-harm, suspected abuse of vulnerable individuals, or imminent threat to an identifiable third party (the Tarasoff duty to warn/protect). Involuntary commitment is restricted strictly to acute danger or grave inability to care for basic safety.'
        ],
        principle: {
          label: 'Clinical Perspective',
          statement: 'Mental health is not the total absence of painful thoughts or sadness; it is the flexible capacity to experience inner discomfort while remaining connected to reality, relationships, and purposeful action.',
        }
      }
    ],
    thinkers: [
      { name: 'Aaron Beck', years: '1921–2021', contribution: 'Founded cognitive therapy by identifying automatic negative thoughts and underlying core schemas.' },
      { name: 'Marsha Linehan', years: '1943–', contribution: 'Created Dialectical Behavior Therapy balancing radical acceptance with targeted behavioral change.' },
      { name: 'George Engel', years: '1913–1999', contribution: 'Articulated the biopsychosocial framework replacing narrow biomedical reductionism.' }
    ],
    coreTerms: ['Biopsychosocial Model', 'Diathesis–Stress', 'Exposure Therapy', 'Psychological Flexibility', 'Cognitive Defusion', 'Therapeutic Alliance'],
    takeaways: [
      'Avoidance relieves distress immediately while quietly strengthening long-term fear.',
      'Dimensional models capture human distress more faithfully than rigid binary labels.',
      'Technique and relational alliance work together to drive lasting psychological recovery.'
    ]
  }
];
