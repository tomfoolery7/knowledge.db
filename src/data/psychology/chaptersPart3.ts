import type { Chapter } from '../types';

export const CHAPTERS_PART_3: Chapter[] = [
  {
    id: 'ch-13',
    number: '13',
    slug: 'quantitative-psychometrics',
    part: 'Applied & Specialized',
    domain: 'Psychometrics',
    title: 'Quantitative Methods & Psychometrics',
    subtitle: 'How abstract psychological traits become mathematically reliable, valid, and falsifiable measurements.',
    summary: 'Measurement scales, reliability, construct validity, factor analysis, Item Response Theory, Bayesian vs. frequentist inference, and meta-analysis.',
    readTime: '9 min read',
    relatedModel: 'power',
    sections: [
      {
        id: 'measurement-scales',
        title: 'Scales of Measurement and Latent Constructs',
        paragraphs: [
          'Psychological variables like working memory, neuroticism, or depression cannot be placed on a brass scale. They are latent constructs inferred from observable indicators—test items, reaction times, physiological traces, or behavioral choices. Stanley Smith Stevens classified measurement into four scales (Nominal, Ordinal, Interval, Ratio), each dictating which arithmetic operations are legally meaningful.',
          'Classical Test Theory models any observed score (X) as the sum of an individual’s true score (T) plus measurement error (E). Reducing random error improves precision; reducing systematic error eliminates bias.'
        ],
        comparison: {
          heading: 'Four Levels of Psychological Measurement',
          columns: ['Scale', 'Mathematical Property', 'Psychological Example'],
          rows: [
            ['Nominal', 'Categorical equivalence only (=, ≠)', 'Diagnostic labels, experimental condition group'],
            ['Ordinal', 'Rank order without equal intervals (> , <)', 'Likert agreement ranks, class finishing order'],
            ['Interval', 'Equal distances between adjacent units, arbitrary zero', 'Standardized IQ scores (mean 100, SD 15), Celsius'],
            ['Ratio', 'Equal intervals plus a true meaningful zero', 'Reaction time in milliseconds, count of recalled words'],
          ],
        }
      },
      {
        id: 'reliability-validity',
        title: 'Reliability vs. Validity',
        paragraphs: [
          'Reliability asks whether a measurement yields consistent results; validity asks whether it measures the exact construct it claims to measure. A scale can be flawlessly reliable while completely invalid (a bathroom scale consistently reading 10 pounds heavy). Conversely, an unreliable instrument cannot be valid—random noise caps its maximum correlation with truth.'
        ],
        keyPoints: [
          { term: 'Test–Retest & Internal Consistency', detail: 'Test–retest checks stability over time; Cronbach’s α and McDonald’s ω assess how coherently test items track the same underlying construct.' },
          { term: 'Construct Validity', detail: 'Evaluated through convergent validity (correlating with related measures) and discriminant validity (remaining distinct from unrelated traits).' },
          { term: 'Factor Analysis', detail: 'A multivariate technique discovering how dozens of correlated items collapse into fewer latent dimensions—such as the Big Five.' },
          { term: 'Item Response Theory (IRT)', detail: 'Models the probability of a correct answer as a logistic curve comparing item difficulty against a person’s latent ability level.' },
        ]
      },
      {
        id: 'inference-power',
        title: 'Statistical Power, Regression, and Meta-Analysis',
        paragraphs: [
          'Raw psychological scores gain meaning through distributions: standard deviation measures spread around the mean, skew marks asymmetry, and z-scores/percentiles place individuals against population norms on the normal curve. Hypothesis testing balances two opposing errors—Type I ($\\alpha$, false positive claiming an absent effect) and Type II ($\\beta$, false negative missing a real effect). Statistical power ($1 - \\beta$) determines sensitivity; underpowered studies miss real phenomena and paradoxically exaggerate effect estimates among the few trials that clear $p < 0.05$ (the winner’s curse).',
          'Standard parametric and categorical tests match variable structure: t-tests compare two means, ANOVA compares three or more, and chi-square evaluates categorical frequencies. Causal modeling further distinguishes mediation (the mechanism through which X drives Y) from moderation (a variable changing the strength or direction of the X→Y link). At the top of the evidentiary pyramid, meta-analyses pool independent studies while auditing publication bias via funnel plots and p-curve diagnostics.'
        ],
        principle: {
          label: 'Quantitative Rule',
          statement: 'Running more participants cannot fix a biased measure or confounded design; precision narrows random noise, whereas validity governs truth.',
        }
      }
    ],
    thinkers: [
      { name: 'Charles Spearman', years: '1863–1945', contribution: 'Pioneered factor analysis, rank-order correlation, and reliability attenuation correction.' },
      { name: 'Lee Cronbach & Paul Meehl', years: '1916–2001 / 1920–2003', contribution: 'Formalized construct validity and the nomological network linking theory to measurement.' },
      { name: 'Jacob Cohen', years: '1923–1998', contribution: 'Championed effect sizes and statistical power analysis against blind p-value rituals.' }
    ],
    coreTerms: ['Classical Test Theory', 'Cronbach’s Alpha', 'Construct Validity', 'Factor Analysis', 'Statistical Power', 'Publication Bias'],
    takeaways: [
      'Consistency (reliability) is necessary for accuracy (validity), never sufficient.',
      'Underpowered studies exaggerate winning effect sizes and miss subtle true mechanisms.',
      'Experiment with alpha, sample size, and Cohen’s d inside the interactive Statistical Power Lab.'
    ]
  },
  {
    id: 'ch-14',
    number: '14',
    slug: 'behavioral-genetics-evolution',
    part: 'Foundations & Biology',
    domain: 'Evolution & Genetics',
    title: 'Behavioral Genetics & Evolutionary Psychology',
    subtitle: 'How ancestral selection pressures and polygenic inheritance interact continuously with culture and choice.',
    summary: 'Heritability concepts, twin/adoption designs, polygenic scores, kin selection, reciprocal altruism, and evolutionary mismatch.',
    readTime: '8 min read',
    sections: [
      {
        id: 'heritability',
        title: 'Understanding Heritability Without Fatalism',
        paragraphs: [
          'Behavioral genetics investigates how genetic differences correlate with behavioral differences within a specific population and environment. A trait’s heritability ($h^2$) expresses the proportion of observed variance across people attributable to genetic variation—never the percentage of an individual’s trait "caused by genes."',
          'Virtually every complex psychological trait—from intelligence and temperament to depression vulnerability—is massively polygenic, shaped by thousands of small-effect genetic variants interacting with nutrition, family stability, stress, and education. Twin and adoption designs disentangle three distinct sources of variation: additive genetics, shared environment (same household), and non-shared environment (unique experiences).'
        ],
        keyPoints: [
          { term: 'Gene–Environment Correlation (rGE)', detail: 'Individuals actively seek, select, and evoke environments congruent with their heritable tendencies (e.g., an inquisitive child drawing richer books).' },
          { term: 'Gene–Environment Interaction (G×E)', detail: 'Identical genetic predispositions express differently depending on environmental stress, buffering, or enrichment.' },
          { term: 'Non-Shared Environment', detail: 'In adulthood, identical twins raised apart and together often resemble each other more closely than shared home factors alone predict—highlighting peer and unique life variance.' },
        ]
      },
      {
        id: 'selection-mechanisms',
        title: 'Adaptive Selection and Social Evolution',
        paragraphs: [
          'Evolutionary psychology asks what recurrent ancestral problems shaped human motivational and perceptual architecture. Beyond raw individual survival, selection operates through inclusive fitness (aiding biological relatives who share genetic copies) and reciprocal altruism (repeated cooperative exchange enforced by memory, reputation, and punishment of defectors).',
          'Critically, evolutionary explanations are prone to circular "just-so storytelling" unless anchored by falsifiable cross-cultural predictions, comparative primate evidence, physiological design features, and developmental specificity.'
        ],
        comparison: {
          heading: 'Evolutionary Mismatch in Contemporary Environments',
          columns: ['Adapted System', 'Ancestral Utility', 'Modern Friction'],
          rows: [
            ['Caloric Preference', 'Maximized energy storage during scarcity', 'Hyper-palatable processed foods drive metabolic illness'],
            ['Acute Stress Axis', 'Mobilized sprints away from episodic danger', 'Chronic financial/social stress sustains elevated cortisol'],
            ['Reputation Vigilance', 'Prevented fatal exile from small bands (~150)', 'Global social media multiplies perceived public judgment'],
            ['Coalitional Tribalism', 'Facilitated defense and coordination inside groups', 'Algorithmic polarization escalates out-group hostility'],
          ],
        }
      },
      {
        id: 'tradeoffs',
        title: 'Life History Trade-Offs and Cultural Coevolution',
        paragraphs: [
          'Natural selection rarely maximizes a single ideal trait; it optimizes trade-offs under scarce energy and risk. Higher anxiety raises false-alarm stress yet reduces missed fatal threats (the smoke-detector principle). Humans also uniquely evolved cumulative culture—transmitting language, tools, ethics, and science far faster than genetic mutation alone can adapt.'
        ]
      }
    ],
    thinkers: [
      { name: 'W.D. Hamilton', years: '1936–2000', contribution: 'Formalized kin selection and inclusive fitness explaining biological altruism.' },
      { name: 'Robert Trivers', years: '1943–', contribution: 'Developed reciprocal altruism, parental investment theory, and parent–offspring conflict.' },
      { name: 'Eric Turkheimer', years: '1954–', contribution: 'Articulated the Three Laws of Behavioral Genetics clarifying polygenic complexity.' }
    ],
    coreTerms: ['Heritability', 'Polygenic Score', 'Inclusive Fitness', 'Reciprocal Altruism', 'Evolutionary Mismatch', 'Smoke-Detector Principle'],
    takeaways: [
      'Heritability describes population variance in a given environment, never individual genetic destiny.',
      'High heritability does not mean unchangeable—eyeglasses solve a largely heritable visual trait effortlessly.',
      'Many modern vulnerabilities reflect ancient adaptive mechanisms colliding with novel digital and urban environments.'
    ]
  },
  {
    id: 'ch-15',
    number: '18',
    slug: 'cross-cultural-psychology',
    part: 'Self & Society',
    domain: 'Culture',
    title: 'Cross-Cultural & Indigenous Psychology',
    subtitle: 'Separating genuine human universals from findings anchored in narrow Western research samples.',
    summary: 'WEIRD sampling bias, independent vs. interdependent self-construals, analytic vs. holistic perception, tightness–looseness, and cultural idioms of distress.',
    readTime: '7 min read',
    sections: [
      {
        id: 'weird-bias',
        title: 'The WEIRD Problem in Psychological Science',
        paragraphs: [
          'For over a century, the vast majority of published psychological studies sampled participants from Western, Educated, Industrialized, Rich, and Democratic (WEIRD) societies—often undergraduate students enrolled in introductory courses. Joseph Henrich and colleagues demonstrated that WEIRD populations frequently occupy global statistical outliers across visual perception, fairness norms, analytic reasoning, and moral judgment.',
          'For instance, susceptibility to the classic Müller-Lyer arrow illusion is markedly stronger among people raised in carpentered rectangular architectural environments than in communities living amidst organic curved vistas.'
        ]
      },
      {
        id: 'self-cognition',
        title: 'Self-Construal, Attention, and Social Norms',
        paragraphs: [
          'Cultures shape not merely what people think, but how they construct identity and scan reality. Broadly, independent self-construals emphasize autonomous traits, unique expression, and personal preference, whereas interdependent self-construals define the self structurally through relational obligations, context, and harmony within a network.',
          'Corresponding attentional styles diverge measurably: eye-tracking experiments show analytic observers lock rapidly onto central focal objects, whereas holistic observers distribute gaze across background context and relationships between objects.'
        ],
        comparison: {
          heading: 'Cross-Cultural Variations in Cognitive & Social Style',
          columns: ['Dimension', 'Analytic / Independent Pattern', 'Holistic / Interdependent Pattern'],
          rows: [
            ['Primary Attention', 'Focal object separated from background', 'Relationships linking object and surrounding field'],
            ['Attribution Tendency', 'Strong fundamental attribution error (traits)', 'Greater emphasis on context, roles, and circumstance'],
            ['Cultural Norms', 'Looser tolerance for non-conforming behavior', 'Tighter coordination and clearer social sanctions'],
            ['Reasoning Approach', 'Formal non-contradiction (A or not-A)', 'Dialectical acceptance of change and paradox'],
          ],
        }
      },
      {
        id: 'idioms-distress',
        title: 'Cultural Idioms of Distress and Emic–Etic Research',
        paragraphs: [
          'Psychological suffering is universally real, yet its expression travels through cultural scripts. Some societies articulate depression primarily through existential emptiness and guilt; others express equivalent distress predominantly via somatic pain, fatigue, or disrupted bodily heat and pressure. Global psychology therefore integrates etic approaches (seeking universal underlying mechanisms across groups) with emic approaches (understanding phenomena from inside local language and meaning systems).'
        ]
      }
    ],
    thinkers: [
      { name: 'Hazel Markus & Shinobu Kitayama', years: 'Contemporary', contribution: 'Defined independent and interdependent self-construals reshaping cultural psychology.' },
      { name: 'Richard Nisbett', years: '1941–', contribution: 'Documented analytic versus holistic attentional and reasoning patterns across East and West.' },
      { name: 'Joseph Henrich', years: '1968–', contribution: 'Highlighted WEIRD outlier bias and cumulative cultural-genetic coevolution.' }
    ],
    coreTerms: ['WEIRD Bias', 'Self-Construal', 'Cultural Tightness', 'Holistic Attention', 'Idioms of Distress', 'Emic vs. Etic'],
    takeaways: [
      'A psychological finding cannot be declared universal until tested across diverse cultural and economic ecologies.',
      'Even basic perception, causal attribution, and emotional vocabulary shift systematically with social environment.',
      'Mental health assessment requires distinguishing genuine pathology from culturally normative expression.'
    ]
  },
  {
    id: 'ch-16',
    number: '15',
    slug: 'psychopharmacology-neuropsychology',
    part: 'Foundations & Biology',
    domain: 'Neuropharmacology',
    title: 'Psychopharmacology & Neuropsychology',
    subtitle: 'How psychoactive molecules modulate synaptic signaling and what focal brain lesions reveal about mind.',
    summary: 'Pharmacodynamics, receptor agonism/antagonism, psychiatric medication classes, placebo neurobiology, and classic lesion syndromes.',
    readTime: '9 min read',
    relatedModel: 'brain-map',
    sections: [
      {
        id: 'pharmacodynamics',
        title: 'Pharmacokinetics and Receptor Action',
        paragraphs: [
          'Psychopharmacology distinguishes pharmacokinetics (what the body does to a drug: absorption, blood-brain barrier crossing, metabolism, clearance half-life) from pharmacodynamics (what the drug does to receptors). Drugs rarely create brand-new neural functions; they amplify, dampen, or reshape existing synaptic conversations.',
          'Agonists mimic endogenous transmitters to activate receptors; antagonists bind and block them; partial agonists cap maximum response; and positive allosteric modulators (like benzodiazepines on GABA-A receptors) fine-tune receptor sensitivity only when the natural messenger arrives.'
        ]
      },
      {
        id: 'drug-classes',
        title: 'Major Psychiatric Medication Classes',
        paragraphs: [
          'Clinical symptom improvement frequently lags weeks behind immediate biochemical changes. SSRIs elevate synaptic serotonin within hours, yet measurable mood relief takes 3–6 weeks—pointing to downstream receptor recalibration, BDNF-driven neuroplasticity, and shifted emotional processing biases rather than repairing a naive "chemical deficiency."'
        ],
        comparison: {
          heading: 'Primary Clinical Psychopharmacology Classes',
          columns: ['Class', 'Primary Target Mechanism', 'Typical Clinical Indication'],
          rows: [
            ['SSRIs / SNRIs', 'Block serotonin (and norepinephrine) reuptake transporters', 'Major depression, GAD, panic, OCD, PTSD'],
            ['Antipsychotics (D2)', 'Antagonize dopamine D2 (and 5-HT2A in atypicals)', 'Schizophrenia spectrum, acute mania, bipolar maintenance'],
            ['Mood Stabilizers', 'Modulate ion signaling, second messengers, & glutamate', 'Bipolar I/II prevention (e.g., lithium, lamotrigine)'],
            ['Stimulants', 'Increase synaptic dopamine & norepinephrine availability', 'ADHD executive focus & impulse regulation'],
            ['Anxiolytics (GABA)', 'Positive allosteric modulation at GABA-A receptors', 'Acute panic/seizure rescue (tolerance limits chronic use)'],
          ],
        }
      },
      {
        id: 'lesion-syndromes',
        title: 'Classic Neuropsychological Lesion Syndromes',
        paragraphs: [
          'Before neuroimaging existed, studying focal injuries from stroke, trauma, or surgery taught scientists that consciousness is stitched together from specialized cortical modules operating in seamless illusion.'
        ],
        keyPoints: [
          { term: 'Broca’s vs. Wernicke’s Aphasia', detail: 'Left inferior frontal damage impairs fluent speech production while sparing comprehension; superior temporal damage produces fluent yet semantically vacant speech with poor comprehension.' },
          { term: 'Hemispatial Neglect', detail: 'Often following right parietal stroke, patients lose awareness of the entire left half of perceptual space—eating only half a plate while seeing accurately if guided.' },
          { term: 'Prosopagnosia', detail: 'Fusiform gyrus disruption removes conscious face recognition while preserving voice recognition and even autonomic skin-conductance familiarity.' },
          { term: 'Blindsight', detail: 'Primary visual cortex lesions extinguish conscious sight while preserving residual subcortical motion/orientation tracking better than chance.' },
        ]
      }
    ],
    thinkers: [
      { name: 'Paul Broca & Carl Wernicke', years: '1824–1880 / 1848–1905', contribution: 'Localized dissociable cortical networks for speech articulation and comprehension.' },
      { name: 'Roger Sperry & Michael Gazzaniga', years: '1913–1994 / 1939–', contribution: 'Through split-brain studies, revealed inter-hemispheric coordination and the left-hemisphere "interpreter."' },
      { name: 'Arvid Carlsson', years: '1923–2018', contribution: 'Demonstrated dopamine’s independent neurotransmitter role and developed the first selective serotonin reuptake inhibitor.' }
    ],
    coreTerms: ['Pharmacodynamics', 'Allosteric Modulator', 'SSRI Lag Effect', 'Broca’s Aphasia', 'Hemispatial Neglect', 'Prosopagnosia'],
    takeaways: [
      'Most psychiatric medications modulate receptor gain and plasticity over weeks rather than flipping simple switches.',
      'Placebo effects trigger measurable endogenous opioid and dopamine release—not mere imagination.',
      'Explore interactive cortical hubs and lesion syndromes inside the Brain Networks Lab.'
    ]
  },
  {
    id: 'ch-17',
    number: '16',
    slug: 'psychopathology-taxonomy',
    part: 'Applied & Specialized',
    domain: 'Psychopathology',
    title: 'Psychopathology & Diagnostic Spectra',
    subtitle: 'Dimensional classification across mood, anxiety, trauma, psychosis, neurodevelopment, eating, and personality.',
    summary: 'DSM/ICD vs. HiTOP/RDoC dimensional frameworks, clinical domains, neurocognitive signatures, and transdiagnostic vulnerability factors.',
    readTime: '10 min read',
    relatedModel: 'clinical-spectrum',
    sections: [
      {
        id: 'dimensional-taxonomies',
        title: 'Categorical Labels vs. Dimensional Spectra',
        paragraphs: [
          'Traditional manuals (DSM-5-TR, ICD-11) sort suffering into discrete categories defined by symptom counts and duration thresholds. While indispensable for clinical communication and care access, categorical bins struggle with heavy comorbidity, fuzzy boundary cases, and heterogeneity (two people can share a major depression label with almost zero overlapping symptoms).',
          'Emerging scientific frameworks address this directly. HiTOP (Hierarchical Taxonomy of Psychopathology) organizes continuous symptom spectra—Internalizing, Externalizing, Thought Disorder, Detachment, Somatoform—while NIMH’s RDoC ties dysfunction back to measurable neurobehavioral systems such as threat response, reward valuation, and cognitive control.'
        ]
      },
      {
        id: 'major-domains',
        title: 'Core Domains of Psychological Conditions',
        paragraphs: [
          'Across clinical domains, impairment arises from self-reinforcing loops linking perception, biology, avoidance, and social disruption rather than isolated character defects.'
        ],
        comparison: {
          heading: 'Overview of Major Clinical Spectra',
          columns: ['Domain', 'Representative Conditions', 'Core Maintenance Mechanism'],
          rows: [
            ['Mood & Bipolar', 'Major & persistent depressive disorder, Bipolar I/II, cyclothymia', 'Anhedonia, rumination, sleep/circadian instability, energy withdrawal'],
            ['Anxiety & OCD-Related', 'Specific phobia, agoraphobia, panic, social anxiety, GAD, OCD, BDD, hoarding', 'Catastrophic appraisal + compulsive rituals / avoidance blocking disconfirmation'],
            ['Trauma & Dissociation', 'PTSD, complex PTSD, dissociative identity/depersonalization', 'Hypervigilant threat tagging, memory fragmentation, numbing escape'],
            ['Thought Disorder', 'Schizophrenia spectrum, schizoaffective, delusional disorder', 'Aberrant salience assigning intense personal meaning to noise'],
            ['Neurodevelopmental', 'ADHD, autism spectrum, specific learning & intellectual disabilities', 'Executive regulation / reward delay or sensory-social processing differences'],
            ['Neurocognitive & Somatic', 'Delirium (acute), dementias (chronic), somatic symptom, FND/conversion', 'Neural/vascular degeneration, acute metabolic disruption, predictive interoception'],
            ['Eating & Substance', 'Anorexia, bulimia, binge-eating, alcohol/opioid use disorders', 'Control loops, neuroadaptation, cue-driven craving & relief reinforcement'],
          ],
        }
      },
      {
        id: 'personality-disorders',
        title: 'Personality Disorders and Trait Extremes',
        paragraphs: [
          'Modern psychiatry increasingly models personality disorders not as alien categories, but as rigid, distressing extremes of ordinary personality dimensions—impairing identity coherence and mutual empathy across years. ICD-11 formally retired traditional cluster labels in favor of severity ratings paired with maladaptive trait domains (Negative Affectivity, Detachment, Dissociality, Disinhibition, Anankastia).'
        ]
      }
    ],
    thinkers: [
      { name: 'Emil Kraepelin', years: '1856–1926', contribution: 'Pioneered longitudinal classification separating episodic mood illness from chronic psychotic course.' },
      { name: 'Roman Kotov & Robert Krueger', years: 'Contemporary', contribution: 'Led development of HiTOP, organizing psychopathology empirically into continuous dimensions.' },
      { name: 'Judith Herman', years: '1942–', contribution: 'Defined complex trauma arising from chronic captivity, neglect, or repeated interpersonal harm.' }
    ],
    coreTerms: ['HiTOP', 'RDoC', 'Aberrant Salience', 'Anhedonia', 'Compulsive Ritual', 'Transdiagnostic Factor'],
    takeaways: [
      'Mental illness falls along continuous spectra where rigidity, distress, and functional harm mark the threshold for care.',
      'Explore the interactive HiTOP Dimensional Explorer in Models—or browse every condition profile inside the Index.'
    ]
  },
  {
    id: 'ch-18',
    number: '17',
    slug: 'psycholinguistics-communication',
    part: 'Mind & Cognition',
    domain: 'Language',
    title: 'Psycholinguistics & Communication',
    subtitle: 'How minds decode rapid acoustic streams into meaning, syntax, narrative, and pragmatic intent.',
    summary: 'Phoneme boundaries, grammar acquisition, reading & dyslexia, bilingualism, Gricean pragmatics, and deception-detection myths.',
    readTime: '7 min read',
    sections: [
      {
        id: 'architecture',
        title: 'Levels of Linguistic Processing',
        paragraphs: [
          'Spoken language arrives as a continuous acoustic wave without neat pauses between words. Listeners segment streams effortlessly across five stacked levels: phonology (sound contrasts), morphology (minimal meaning units like "un-" + "break" + "-able"), syntax (hierarchical phrase structure), semantics (literal meaning), and pragmatics (speaker intent inferred from shared context).',
          'Infants begin as universal listeners discriminating phonetic contrasts across all human languages, then undergo perceptual narrowing between 6 and 12 months—pruning unused boundaries to specialize sharply in their native tongue.'
        ]
      },
      {
        id: 'acquisition-reading',
        title: 'Acquisition, Reading, and Bilingualism',
        paragraphs: [
          'Language development follows predictable milestones: cooing and canonical babbling (~6 months), single-word holophrases (~12 months), two-word telegraphic speech (~18–24 months), and grammatical overregularization ("I goed")—proving children extract abstract rules rather than merely copying memorized sentences. Reading, by contrast, is a recent cultural invention lacking a dedicated evolved organ; fluent reading repurposes the ventral visual word-form area to link printed symbols directly onto spoken phonological circuits. Developmental dyslexia stems predominantly from phonological-decoding bottlenecks rather than reversed-letter vision problems.',
          'Early bilingualism introduces minor vocabulary-per-language trade-offs alongside durable metalinguistic flexibility and cognitive reserve during late-life aging.'
        ]
      },
      {
        id: 'pragmatics-deception',
        title: 'Pragmatics and Scientific Truths About Lying',
        paragraphs: [
          'Philosopher H.P. Grice showed that everyday conversation succeeds via the cooperative principle—four expectations (quantity, quality, relation, manner). When a speaker violates a maxim ("That presentation was certainly long"), listeners immediately derive implicature ("It was dull").',
          'Contrary to popular folklore, humans detect deception barely above chance (~54%) when relying on gaze aversion or fidgeting. Meta-analyses show no reliable single "Pinocchio tell." Instead, diagnostic cues stem from cognitive load and verifiable factual detail when interviewers ask open-ended, unanticipated questions.'
        ]
      }
    ],
    thinkers: [
      { name: 'Noam Chomsky', years: '1928–', contribution: 'Revolutionized linguistics by analyzing recursive syntactic hierarchy and generative grammar.' },
      { name: 'H.P. Grice', years: '1913–1988', contribution: 'Formulated conversational maxims explaining how implied meaning travels between minds.' },
      { name: 'Stanislas Dehaene', years: '1965–', contribution: 'Mapped neuronal recycling showing how reading rewires visual and phonological brain circuits.' }
    ],
    coreTerms: ['Perceptual Narrowing', 'Phonological Decoding', 'Gricean Maxims', 'Implicature', 'Neuronal Recycling', 'Cognitive Load Cue'],
    takeaways: [
      'Listening is active top-down segmentation guided by syntax, probability, and social intent.',
      'Dyslexia reflects sound-symbol decoding friction, not visual laziness or low intelligence.',
      'Body-language lie myths consistently fail replication; verifiable detail and cognitive load outperform fidget-reading.'
    ]
  }
];
