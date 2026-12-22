import type { Chapter } from '../types';

export const CHAPTERS_PART_4: Chapter[] = [
  {
    id: 'ch-19',
    number: '19',
    slug: 'industrial-organizational',
    part: 'Applied & Specialized',
    domain: 'Workplace',
    title: 'Industrial–Organizational & Human Factors Psychology',
    subtitle: 'Evidence-based design of hiring, motivation, team safety, leadership, and sustainable work.',
    summary: 'Selection validity, goal-setting theory, Job Characteristics Model, psychological safety, organizational justice, and burnout.',
    readTime: '8 min read',
    sections: [
      {
        id: 'selection',
        title: 'Personnel Selection and Hiring Validity',
        paragraphs: [
          'Unstructured conversational interviews routinely fall prey to halo effects, affinity bias, and overconfidence—predicting actual job performance surprisingly poorly. Meta-analyses spanning decades show that structured behavioral interviews (identical questions scored against anchored rubrics), realistic work samples, and domain-relevant cognitive assessments deliver markedly stronger predictive validity.'
        ],
        comparison: {
          heading: 'Predictive Validity Across Hiring Methods',
          columns: ['Method', 'Predictive Strength', 'Key Limitation'],
          rows: [
            ['Work Sample Tests', 'High', 'Costly to design for novel executive roles'],
            ['Structured Interviews', 'High', 'Requires strict rubric calibration across raters'],
            ['General Cognitive Tests', 'High for complex roles', 'Must pair with fairness auditing and job relevance'],
            ['Unstructured Interviews', 'Low–moderate', 'Vulnerable to charisma, similarity, and first impressions'],
            ['Years of Experience Alone', 'Low', 'Tenure measures duration, not skill acquisition'],
          ],
        }
      },
      {
        id: 'motivation-design',
        title: 'Work Motivation and Job Design',
        paragraphs: [
          'Edwin Locke and Gary Latham’s goal-setting theory demonstrates that specific, challenging goals paired with feedback outperform vague exhortations ("do your best")—provided people retain autonomy and resources. Hackman and Oldham’s Job Characteristics Model identifies five structural drivers of internal engagement: skill variety, task identity, task significance, autonomy, and clear feedback.'
        ]
      },
      {
        id: 'teams-burnout',
        title: 'Psychological Safety, Justice, and Burnout',
        paragraphs: [
          'High-performing teams share psychological safety—the mutual belief that candor, admitting errors, and voicing dissent will not trigger humiliation or retaliation. Equally decisive is organizational justice: procedural fairness (transparent decision processes) predicts commitment even when outcomes disappoint.',
          'Christina Maslach defined occupational burnout not as ordinary tiredness, but as a three-component syndrome driven by chronic structural mismatch (excess workload, low autonomy, unfairness, eroded community): emotional exhaustion, cynicism/depersonalization, and reduced personal efficacy.'
        ]
      },
      {
        id: 'human-factors',
        title: 'Human Factors & Cognitive Ergonomics',
        paragraphs: [
          'Human factors (engineering psychology) designs cockpits, surgical tools, control rooms, and software around finite human perception and attention—reducing error by fixing environments rather than blaming operators. Don Norman distinguished perceived affordances (signals showing how an object can be used) and mental models from slips (unintended execution errors during routine actions, like hitting the wrong adjacent switch) versus mistakes (incorrect intention formed from flawed situational understanding).',
          'At the organizational scale, James Reason’s Swiss-cheese model illustrates how major accidents occur when latent system flaws align simultaneously across multiple imperfect safeguards—making redundant checks, clear feedback, and non-punitive incident reporting vital in aviation, medicine, and energy.'
        ]
      }
    ],
    thinkers: [
      { name: 'Edwin Locke & Gary Latham', years: 'Contemporary', contribution: 'Quantified how goal specificity, challenge, and feedback direct task persistence.' },
      { name: 'Amy Edmondson', years: '1959–', contribution: 'Established team psychological safety as a cornerstone of learning and error reduction.' },
      { name: 'Christina Maslach', years: '1946–', contribution: 'Mapped the three dimensions and systemic workplace predictors of burnout.' }
    ],
    coreTerms: ['Structured Interview', 'Goal-Setting Theory', 'Psychological Safety', 'Procedural Justice', 'Job Characteristics Model', 'Burnout'],
    takeaways: [
      'Unstructured intuition feels reliable while underperforming rubric-based evaluation.',
      'Burnout originates primarily in chronic organizational mismatch rather than individual fragility.',
      'Transparency and safe dissent reliably outperform punitive silence in complex teams.'
    ]
  },
  {
    id: 'ch-20',
    number: '20',
    slug: 'health-pain-medicine',
    part: 'Applied & Specialized',
    domain: 'Health',
    title: 'Health, Behavioral Medicine & Community Psychology',
    subtitle: 'How stress appraisal, immune signaling, pain gating, and habit architecture shape physical longevity.',
    summary: 'HPA axis & psychoneuroimmunology, Lazarus–Folkman stress appraisal, gate-control pain theory, COM-B behavior change, and CBT-I.',
    readTime: '8 min read',
    sections: [
      {
        id: 'pni',
        title: 'Stress Appraisal and Psychoneuroimmunology',
        paragraphs: [
          'Chronic stress does not wear down the body purely because events are intense; it acts through the HPA axis (hypothalamus → pituitary → adrenal cortex releasing cortisol) interacting with inflammatory cytokines. Psychoneuroimmunology documents how sustained social isolation, sleep loss, and unbuffered threat suppress wound healing, heighten systemic inflammation, and blunt vaccine response.',
          'Lazarus and Folkman’s transactional model explains individual divergence: stress escalates when primary appraisal marks an event as threatening while secondary appraisal judges personal coping resources as insufficient.'
        ]
      },
      {
        id: 'pain-placebo',
        title: 'Neurobiology of Pain, Placebo, and Nocebo',
        paragraphs: [
          'Pain is never a raw volume dial streaming linearly from damaged tissue to the brain. Gate-control and predictive pain theories reveal that spinal cord gates and cortical expectations dynamically amplify or dampen nociceptive signals. Fear, catastrophizing, and hyper-vigilance widen the pain gate; reassurance, graded movement, and meaning dampen it.',
          'Correspondingly, placebo analgesia engages endogenous opioid and descending inhibitory pathways measurable via neuroimaging—while nocebo effects amplify real pain when clinicians unintentionally prime threatening expectations.'
        ]
      },
      {
        id: 'behavior-change',
        title: 'Habit Design and Clinical Health Adherence',
        paragraphs: [
          'Information alone rarely changes entrenched health behaviors. Susan Michie’s COM-B framework posits that sustained action requires three converging conditions: Capability (knowledge and skill), Opportunity (physical and social environment removing friction), and Motivation (reflective goals and automatic habit cues). Similarly, Cognitive Behavioral Therapy for Insomnia (CBT-I) outperforms long-term sedatives by resetting sleep efficiency, stimulus association, and conditioned bedroom hyperarousal.'
        ]
      },
      {
        id: 'community-psychology',
        title: 'Community Psychology & Levels of Prevention',
        paragraphs: [
          'While clinical medicine treats distress one individual at a time, community psychology addresses structural social determinants—housing stability, violence exposure, civic trust, and economic precarity—across nested ecological layers (echoing Bronfenbrenner’s microsystem through macrosystem). For stigmatized groups—including sexual and gender minorities—Ilan Meyer’s Minority Stress Model explains how chronic distal stressors (discrimination, structural exclusion) and proximal stressors (vigilance, internalized stigma) elevate HPA-axis load and distress independent of individual biology. Interventions are organized across three tiers: primary prevention lowers incidence before disorder develops (e.g., prenatal support, school social-emotional programs), secondary prevention detects and interrupts emerging risk early, and tertiary prevention mitigates chronic disability and relapse.'
        ]
      }
    ],
    thinkers: [
      { name: 'Hans Selye', years: '1907–1982', contribution: 'Defined physiological stress physiology and the General Adaptation Syndrome.' },
      { name: 'Ronald Melzack & Patrick Wall', years: '1929–2019 / 1925–2001', contribution: 'Proposed Gate-Control Theory demonstrating top-down modulation of pain signals.' },
      { name: 'Richard Lazarus', years: '1922–2002', contribution: 'Integrated cognitive appraisal and coping into modern stress psychology.' }
    ],
    coreTerms: ['HPA Axis', 'Psychoneuroimmunology', 'Gate-Control Theory', 'Nocebo Effect', 'COM-B Model', 'CBT-I'],
    takeaways: [
      'Perception of coping resources alters physiological stress curves as strongly as objective event load.',
      'Pain emerges from cortical threat integration—never solely tissue state.',
      'Changing habits succeeds by altering environmental friction, not relying on raw willpower.'
    ]
  },
  {
    id: 'ch-21',
    number: '21',
    slug: 'forensic-legal-moral',
    part: 'Self & Society',
    domain: 'Forensic & Moral',
    title: 'Forensic, Legal & Moral Psychology',
    subtitle: 'Memory fragility in courtrooms, interrogation dynamics, moral reasoning, and human intuition about justice.',
    summary: 'Eyewitness reform, false confessions, jury story models, moral foundations, dual-process ethics, and psychopathy vs. ASPD.',
    readTime: '8 min read',
    sections: [
      {
        id: 'eyewitness',
        title: 'Eyewitness Memory and Lineup Reform',
        paragraphs: [
          'DNA exonerations revealed that sincere, confident eyewitness misidentification stands behind a large share of wrongful convictions. Stressful events narrow focus onto immediate threats (weapon focus effect), while cross-race identification suffers reduced perceptual calibration without sustained contact. Crucially, double-blind sequential lineups prevent administrators from subtly reinforcing relative comparisons ("pick whoever looks closest").'
        ]
      },
      {
        id: 'interrogation',
        title: 'False Confessions and Interviewing Models',
        paragraphs: [
          'Under high-pressure, accusatory interrogation tactics—prolonged isolation, fabricated evidence claims, and implied leniency—innocent individuals surprisingly often confess falsely to escape acute distress. Science-based jurisdictions increasingly adopt non-coercive investigative interviewing (the PEACE model: Planning, Engage, Account, Closure, Evaluate), prioritizing open narrative discovery over confession extraction.'
        ]
      },
      {
        id: 'moral-psychology',
        title: 'Moral Reasoning and Psychopathy',
        paragraphs: [
          'Moral judgment blends rapid intuitive revulsion with effortful consequential calculation. Joshua Greene’s trolley-dilemma studies show personal physical harm recruits emotionally charged ventromedial networks favoring deontological rules ("never push an innocent person"), while impersonal trade-offs engage dorsolateral control favoring utilitarian sums. Jonathan Haidt’s Moral Foundations Theory maps broader cross-cultural intuitions—care, fairness, loyalty, authority, and sanctity.',
          'Clinically, psychopathy (a personality construct characterized by callous lack of empathy, superficial charm, and low fear reactivity) overlaps only partially with Antisocial Personality Disorder (defined largely by chronic rule-breaking behavior).'
        ]
      }
    ],
    thinkers: [
      { name: 'Gary Wells', years: '1950–', contribution: 'Pioneered estimator vs. system variables distinguishing uncontrollable witness factors from reformable police procedures.' },
      { name: 'Saul Kassin', years: '1953–', contribution: 'Categorized voluntary, compliant, and internalized false confessions under coercive interrogation.' },
      { name: 'Jonathan Haidt', years: '1963–', contribution: 'Developed social intuitionism and Moral Foundations Theory explaining value divergence.' }
    ],
    coreTerms: ['System Variables', 'Weapon Focus', 'PEACE Interviewing', 'Moral Foundations', 'Story Model', 'Callous–Unemotional Traits'],
    takeaways: [
      'Witness confidence is reliable mainly at initial, uncontaminated identification—never months later on the stand.',
      'Open-ended investigative interviewing collects richer factual truth with far fewer false confessions.',
      'Moral disagreements often reflect differing intuitive weightings of fairness, loyalty, and sanctity rather than ignorance.'
    ]
  },
  {
    id: 'ch-22',
    number: '22',
    slug: 'educational-instructional',
    part: 'Applied & Specialized',
    domain: 'Education',
    title: 'Educational & Instructional Psychology',
    subtitle: 'Designing learning environments aligned tightly with working-memory architecture and durable transfer.',
    summary: 'Cognitive load theory, worked-example effect, interleaving, dual coding, metacognitive illusions, and mastery learning.',
    readTime: '7 min read',
    sections: [
      {
        id: 'cognitive-load',
        title: 'Cognitive Load Theory',
        paragraphs: [
          'John Sweller’s Cognitive Load Theory organizes instructional design around working memory’s tight capacity limit. Every learning task imposes three loads: intrinsic load (inherent complexity of the concept), extraneous load (avoidable clutter, poor layout, split attention), and germane load (productive effort building durable long-term schemas).',
          'For novices, worked examples dramatically outperform unguided discovery because seeing solved steps avoids overwhelming working memory; as expertise grows, fading scaffolding transitions learners seamlessly to independent problem solving (the expertise reversal effect).'
        ]
      },
      {
        id: 'evidence-strategies',
        title: 'Evidence-Based Study vs. Popular Myths',
        paragraphs: [
          'Extensive randomized reviews consistently debunk the popular "learning styles meshing hypothesis" (matching visual vs. auditory instruction to self-reported preferences yields negligible measurable gains). Far more impactful strategies harness universal human memory mechanics:'
        ],
        comparison: {
          heading: 'High-Utility Learning Strategies',
          columns: ['Strategy', 'Cognitive Mechanism', 'Why It Feels Harder'],
          rows: [
            ['Retrieval Practice', 'Pulling answers out modifies trace strength', 'Produces temporary friction vs. fluent re-reading'],
            ['Distributed Spacing', 'Partial forgetting triggers deeper reconsolidation', 'Prevents artificial illusion of instant mastery'],
            ['Interleaving', 'Mixing problem types trains cue discrimination', 'Reduces short-term block speed while raising transfer'],
            ['Dual Coding', 'Integrating crisp text with spatial diagrams', 'Requires coordinating two complementary channels'],
          ],
        }
      },
      {
        id: 'metacognition-mindset',
        title: 'Metacognition and Nuanced Mindset Evidence',
        paragraphs: [
          'Fluency illusions trick students into confusing easy recognition during review with robust recall during exams. Calibration—testing oneself prior to reviewing solutions—sharply improves metacognitive accuracy. Meanwhile, large-scale replications of growth mindset interventions show modest average effects strongest among struggling students when coupled with real feedback and structural academic support rather than hollow praise.'
        ]
      }
    ],
    thinkers: [
      { name: 'John Sweller', years: '1946–', contribution: 'Developed Cognitive Load Theory and the worked-example effect.' },
      { name: 'Robert & Elizabeth Bjork', years: 'Contemporary', contribution: 'Articulated desirable difficulties separating fleeting performance from durable learning.' },
      { name: 'Benjamin Bloom', years: '1913–1999', contribution: 'Quantified mastery learning and the power of individualized formative feedback.' }
    ],
    coreTerms: ['Intrinsic Load', 'Expertise Reversal', 'Interleaving', 'Dual Coding', 'Fluency Illusion', 'Desirable Difficulty'],
    takeaways: [
      'Short-term ease during study often misleads learners about long-term retention.',
      'Visual–verbal pairing works for virtually everyone regardless of claimed learning style.',
      'Effective instruction minimizes visual clutter so mental bandwidth stays focused on core schema building.'
    ]
  },
  {
    id: 'ch-23',
    number: '23',
    slug: 'environmental-media',
    part: 'Self & Society',
    domain: 'Environment & Media',
    title: 'Environmental, Spatial & Media Psychology',
    subtitle: 'How physical architecture, restorative nature, and algorithmic interfaces govern attention and emotion.',
    summary: 'Attention Restoration Theory, proxemics, circadian lighting, variable-reward media loops, parasocial bonds, and climate psychology.',
    readTime: '7 min read',
    sections: [
      {
        id: 'attention-restoration',
        title: 'Architecture, Nature, and Restorative Spaces',
        paragraphs: [
          'Directed executive attention fatigues steadily under urban noise, glare, and dense task-switching. Stephen and Rachel Kaplan’s Attention Restoration Theory explains why natural settings replenish mental clarity: gentle fractal patterns—leaves, rippling water, distant clouds—invite effortless "soft fascination," letting prefrontal inhibitory circuits recover.',
          'Indoors, environmental psychology demonstrates measurable behavioral shifts from ceiling height (higher ceilings encourage abstract conceptual thinking), daylight access (anchoring circadian alertness and hospital recovery speed), acoustics (unpredictable speech sharply disrupts reading comprehension), and proxemics (cultural zones of intimate, personal, social, and public distance).'
        ]
      },
      {
        id: 'media-attention',
        title: 'Digital Interfaces, Comparison, and Parasocial Ties',
        paragraphs: [
          'Algorithmic media feeds combine three powerful psychological engines: variable-ratio reward loops (unpredictable likes and novel posts), frictionless bottomless scrolling (removing natural stopping cues), and upward social comparison (comparing unedited private life against curated peak highlights). Effects vary sharply by person and use mode—passive scrolling reliably correlates with lower mood, whereas active reciprocal communication strengthens belonging.',
          'Humans also form parasocial relationships—one-sided emotional bonds with public figures or fictional characters that engage familiar social-empathy circuits without reciprocal obligation.'
        ]
      },
      {
        id: 'climate-nudges',
        title: 'Behavioral Architecture and Environmental Action',
        paragraphs: [
          'Psychological barriers to long-term collective threats—termed temporal discounting and psychological distance—keep abstract future risk muted compared to immediate convenience. Choice architecture (setting sustainable defaults, lowering switching friction, highlighting real descriptive social norms) consistently outperforms guilt-inducing fear appeals.'
        ]
      }
    ],
    thinkers: [
      { name: 'Rachel & Stephen Kaplan', years: 'Contemporary', contribution: 'Created Attention Restoration Theory linking natural environments to cognitive recovery.' },
      { name: 'Edward T. Hall', years: '1914–2009', contribution: 'Pioneered proxemics mapping culturally patterned interpersonal spatial zones.' },
      { name: 'Roger Ulrich', years: '1945–', contribution: 'Documented measurable clinical recovery gains tied to hospital window views of greenery.' }
    ],
    coreTerms: ['Soft Fascination', 'Proxemics', 'Stopping Cues', 'Upward Comparison', 'Parasocial Bond', 'Temporal Discounting'],
    takeaways: [
      'Spaces quietly regulate stress, creativity, and fatigue through light, predictability, acoustics, and fractal complexity.',
      'Passive curated consumption impairs mood far more consistently than direct reciprocal connection.',
      'Reintroducing deliberate friction and stopping cues restores attentional agency inside digital life.'
    ]
  },
  {
    id: 'ch-24',
    number: '24',
    slug: 'positive-existential-sports',
    part: 'Self & Society',
    domain: 'Meaning & Performance',
    title: 'Positive, Existential & Performance Psychology',
    subtitle: 'Flourishing, confronting fundamental limits of existence, and executing reliably under peak pressure.',
    summary: 'Hedonic vs. eudaimonic well-being, PERMA, hedonic adaptation, Yalom’s four existential givens, choking under pressure, and quiet-eye mastery.',
    readTime: '8 min read',
    sections: [
      {
        id: 'well-being',
        title: 'Hedonic vs. Eudaimonic Flourishing',
        paragraphs: [
          'Modern well-being science separates hedonic happiness (momentary pleasure, positive affect, life satisfaction) from eudaimonic flourishing (meaning, virtue, contribution, coherent identity). Martin Seligman’s PERMA model synthesizes five observable pillars: Positive emotion, Engagement (flow), Relationships, Meaning, and Accomplishment.',
          'Hedonic adaptation explains why sudden income boosts or acquisitions yield fleeting happiness spikes before returning toward baseline—whereas autonomous relationships, mastery projects, and prosocial purpose resist adaptation far more durably.'
        ]
      },
      {
        id: 'existential',
        title: 'Existential Psychology and Ultimate Concerns',
        paragraphs: [
          'Irvin Yalom synthesized clinical existential inquiry around four inescapable givens of human consciousness: mortality (awareness of finitude), freedom (responsibility for shaping an unscripted life), existential isolation (the irreducible gap between two separate minds), and meaninglessness (creating purpose inside an indifferent cosmos). Rather than curing these concerns away, existential therapy frames confronting them openly as a catalyst for clarity, authenticity, and deeper connection.'
        ],
        keyPoints: [
          { term: 'Terror Management Theory', detail: 'Subtle reminders of mortality often amplify attachment to cultural worldviews and self-esteem buffers that promise symbolic permanence.' },
          { term: 'Post-Traumatic Growth Nuance', detail: 'Some survivors report deepened values after adversity, yet empirical studies warn against pressuring suffering people to feel grateful for harm.' },
          { term: 'Self-Compassion (Kristin Neff)', detail: 'Balancing self-kindness, common humanity, and mindful awareness reduces shame-driven avoidance more effectively than harsh self-criticism.' },
        ]
      },
      {
        id: 'performance',
        title: 'Peak Performance and Choking Under Pressure',
        paragraphs: [
          'Why do elite athletes and musicians occasionally stumble on routine steps when stakes spike? Explicit monitoring theory explains "choking": anxiety pushes conscious prefrontal attention backward into micromanaging automated procedural motor skills—fracturing smooth timing. Alternatively, distraction theories describe worry hijacking working memory needed for strategic tactical decisions.',
          'Empirical performance training targets both failure modes via quiet-eye gaze stabilization (holding visual fixation steadily on target before execution), structured pre-performance routines, mental imagery rehearsal, and second-person self-talk that distances perspective calmly under stress.'
        ]
      }
    ],
    thinkers: [
      { name: 'Martin Seligman', years: '1942–', contribution: 'Pioneered learned helplessness research and launched modern empirical positive psychology.' },
      { name: 'Irvin Yalom', years: '1931–', contribution: 'Articulated existential psychotherapy centered on mortality, freedom, isolation, and meaning.' },
      { name: 'Sian Beilock', years: '1976–', contribution: 'Decoded the cognitive mechanics behind choking under pressure and attention control.' }
    ],
    coreTerms: ['Eudaimonic Well-Being', 'Hedonic Adaptation', 'Existential Isolation', 'Terror Management', 'Explicit Monitoring', 'Quiet Eye'],
    takeaways: [
      'Sustainable flourishing favors meaning, mastery, and connection over short-lived comfort spikes.',
      'Choking occurs when anxious self-monitoring interrupts automated procedural expertise.',
      'Psychological maturity rests on facing uncertainty and finitude honestly rather than denying them.'
    ]
  }
];
