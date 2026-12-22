import type { Chapter } from '../types';

export const CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'ch-01',
    number: '01',
    slug: 'foundations-methods',
    part: 'Foundations & Biology',
    domain: 'Foundations',
    title: 'Foundations & Scientific Method',
    subtitle: 'How psychology evolved from philosophical inquiry into an empirical science of mind and behavior.',
    summary: 'Empiricism, falsifiability, research designs, statistical inference, ethics, and the modern replication movement.',
    readTime: '7 min read',
    sections: [
      {
        id: 'scope',
        title: 'The Scope of Psychological Inquiry',
        paragraphs: [
          'Psychology is the empirical study of mental processes, subjective experience, and observable behavior. It operates across multiple levels of analysis simultaneously: the biological level examines neurons, hormones, and genetics; the cognitive level investigates internal representations, memory, and reasoning; and the social-cultural level analyzes how groups, norms, and environments shape action.',
          'Rather than choosing a single level as "true," modern psychological science asks which level offers the most explanatory leverage for a given phenomenon. A panic attack, for example, can be described coherently as an amygdala-mediated sympathetic surge, as a catastrophic misinterpretation of bodily sensations, or as a learned response to social context.'
        ],
        principle: {
          label: 'Guiding Premise',
          statement: 'A claim in psychology earns credibility not through plausibility or eloquence, but through operational definitions that allow independent observers to test—and potentially refute—it.',
        }
      },
      {
        id: 'designs',
        title: 'Core Research Designs',
        paragraphs: [
          'Choosing the right research design determines what kinds of conclusions are legally supported by the data. Confusing correlation with causation remains the most common error in popular interpretations of psychological studies.',
          'Three primary families of designs anchor the discipline: descriptive methods establish baselines, correlational methods quantify relationships between naturally occurring variables, and experimental methods manipulate an independent variable while holding confounds constant via random assignment.'
        ],
        comparison: {
          heading: 'Comparison of Primary Research Methods',
          columns: ['Method', 'Core Mechanism', 'Causal Inference'],
          rows: [
            ['Naturalistic Observation', 'Systematic recording in real environments without intervention', 'None — establishes behavior rates'],
            ['Correlational Study', 'Measures statistical association (r from −1.0 to +1.0) between variables', 'None — subject to third-variable and directionality problems'],
            ['Randomized Experiment', 'Manipulates independent variable with random group assignment', 'Strong — isolates cause from confounding variation'],
            ['Longitudinal Cohort', 'Tracks identical participants repeatedly across years or decades', 'Moderate — reveals developmental trajectories over time'],
            ['Quasi-Experimental', 'Compares pre-existing groups without random assignment', 'Low–moderate — controls some confounds via matching or timing'],
            ['Cross-Sectional', 'Compares distinct age or cohort groups at one snapshot', 'None — mixes age effects with generational cohort differences'],
          ],
        }
      },
      {
        id: 'inference-replication',
        title: 'Inference, Effect Size, and Replication',
        paragraphs: [
          'Null-hypothesis significance testing asks how surprising observed data would be if no real effect existed, summarized by a p-value. Because large samples can make trivial differences "statistically significant," contemporary standards emphasize effect sizes (such as Cohen’s d) and confidence intervals that express the magnitude and precision of a finding.',
          'Beginning in the early 2010s, large-scale replication projects revealed that many classic, attention-grabbing findings failed to reproduce reliably. Rather than discrediting psychology, this crisis catalyzed structural reforms: pre-registration of hypotheses before data collection, open sharing of datasets and analysis code, larger sample sizes, and adversarial collaborations between competing theorists.'
        ],
        keyPoints: [
          { term: 'Operational Definition', detail: 'Translating an abstract construct (like "anxiety" or "attention") into an observable, measurable procedure.' },
          { term: 'Falsifiability', detail: 'A theory must specify outcomes that would prove it wrong; unfalsifiable accounts explain everything and therefore predict nothing.' },
          { term: 'Internal vs. External Validity', detail: 'Internal validity measures whether a study proves causation inside its design; external validity assesses whether findings generalize beyond the sample.' },
          { term: 'Bias Controls & Threats', detail: 'Double-blind procedures prevent experimenter expectancy effects and demand characteristics; attrition and selection bias distort samples when dropouts differ systematically from completers.' },
          { term: 'Questionable Research Practices', detail: 'p-hacking (flexible re-analysis until $p < 0.05$), HARKing (presenting post-hoc patterns as prior predictions), and the file-drawer problem (burying null results) inflate false positives.' },
        ]
      },
      {
        id: 'ethics',
        title: 'Research Ethics & Oversight',
        paragraphs: [
          'Modern research ethics crystallized in response to documented abuses—including the U.S. Public Health Service Tuskegee Syphilis Study and intense psychological distress observed in obedience paradigms like Milgram’s. In 1979, the Belmont Report established three foundational pillars enforced today by Institutional Review Boards (IRBs): Respect for Persons (autonomous informed consent and extra protection for vulnerable groups), Beneficence (minimizing harm while maximizing possible benefit), and Justice (distributing research burdens and benefits fairly across populations).',
          'When temporary deception is scientifically unavoidable—because revealing the hypothesis would alter behavior—studies must justify the necessity, keep risk minimal, preserve confidentiality, and conduct thorough post-study debriefing. Non-human animal research operates under the 3Rs standard: Replace with alternatives where possible, Reduce sample sizes through sound design, and Refine procedures to minimize pain and distress.'
        ],
        keyPoints: [
          { term: 'Informed Consent & Debriefing', detail: 'Voluntary participation after clear explanation of procedures and risks, plus honest disclosure once data collection ends whenever deception was used.' },
          { term: 'IRB Review', detail: 'Independent ethics committees audit study protocols before recruitment to balance scientific value against participant welfare.' },
        ]
      }
    ],
    thinkers: [
      { name: 'Wilhelm Wundt', years: '1832–1920', contribution: 'Established the first formal psychology laboratory in Leipzig (1879), separating psychology from philosophy.' },
      { name: 'William James', years: '1842–1910', contribution: 'Authored The Principles of Psychology (1890) and pioneered functionalism—focusing on how mental processes aid adaptation.' },
      { name: 'Karl Popper', years: '1902–1994', contribution: 'Articulated falsifiability as the boundary between empirical science and pseudoscientific storytelling.' }
    ],
    coreTerms: ['Operational Definition', 'Random Assignment', 'Third-Variable Problem', 'Effect Size', 'Pre-registration', 'Placebo Effect'],
    takeaways: [
      'Correlation measures co-variation, never causation by itself.',
      'Statistical significance tells you whether an effect is unlikely due to chance; effect size tells you whether it matters.',
      'Open science reforms—pre-registration and replication—are actively raising the reliability of the field.'
    ]
  },
  {
    id: 'ch-02',
    number: '02',
    slug: 'biological-psychology',
    part: 'Foundations & Biology',
    domain: 'Neurobiology',
    title: 'Biological Psychology & The Brain',
    subtitle: 'How electrical impulses, chemical messengers, and cortical networks construct subjective reality.',
    summary: 'Neurons, action potentials, neurotransmitters, brain systems, hemispheric coordination, and lifelong neuroplasticity.',
    readTime: '9 min read',
    sections: [
      {
        id: 'neurons',
        title: 'Neuronal Architecture and Firing',
        paragraphs: [
          'The human brain contains roughly 86 billion neurons connected by over 100 trillion synapses. Each neuron receives chemical signals through branching dendrites, integrates them in the cell body (soma), and—if the combined depolarization crosses an electrical threshold around −55 mV—fires an all-or-none action potential down its axon.',
          'Speed is governed largely by myelination, a fatty insulating sheath produced by glial cells (oligodendrocytes in the central nervous system, Schwann cells in the peripheral nervous system). Myelin allows electrical impulses to leap between tiny gaps called Nodes of Ranvier, accelerating conduction up to 120 meters per second.'
        ],
        keyPoints: [
          { term: 'Resting Potential', detail: 'Approximately −70 mV inside the neuron relative to outside, maintained actively by sodium-potassium ion pumps.' },
          { term: 'Synaptic Transmission', detail: 'When an impulse reaches axon terminals, vesicles release neurotransmitters across the synaptic cleft to bind postsynaptic receptors.' },
          { term: 'Excitation vs. Inhibition', detail: 'Excitatory inputs nudge the membrane toward threshold; inhibitory inputs push it farther away, creating nuanced computational balance.' },
          { term: 'Reuptake', detail: 'Transporter proteins reclaim unused neurotransmitters from the cleft—the primary mechanism targeted by several classes of psychiatric medication.' },
        ]
      },
      {
        id: 'neurotransmitters',
        title: 'Major Neurotransmitter Systems',
        paragraphs: [
          'Popular culture reduces neurotransmitters to simple mood labels—"dopamine equals pleasure" or "serotonin equals happiness." In reality, each molecule performs diverse roles depending on which neural pathway and receptor subtype it activates.'
        ],
        comparison: {
          heading: 'Primary Neurotransmitters and Core Functional Roles',
          columns: ['Neurotransmitter', 'Primary Pathways & Action', 'Functional Signature'],
          rows: [
            ['Glutamate', 'Brain-wide primary excitatory messenger', 'Learning, synaptic plasticity, and long-term potentiation'],
            ['GABA', 'Brain-wide primary inhibitory messenger', 'Neural braking, sleep regulation, anxiety reduction'],
            ['Dopamine', 'Mesolimbic, mesocortical, and nigrostriatal tracts', 'Reward prediction error, motivation, salience, motor initiation'],
            ['Serotonin', 'Raphe nuclei projecting across cortex and limbic areas', 'Mood stability, impulse regulation, appetite, sleep-wake timing'],
            ['Norepinephrine', 'Locus coeruleus projecting diffusely to cortex', 'Vigilance, arousal, attentional switching, stress mobilization'],
            ['Acetylcholine', 'Basal forebrain and neuromuscular junction', 'Muscle contraction, sustained attention, episodic memory encoding'],
          ],
        }
      },
      {
        id: 'systems-plasticity',
        title: 'Cortical Systems and Neuroplasticity',
        paragraphs: [
          'Brain functions arise from distributed networks rather than isolated "centers." The prefrontal cortex coordinates executive planning and inhibitory control; primary motor and somatosensory cortices map body movement and touch topographically; the temporal lobes integrate language and memory via the hippocampus; the parietal lobes coordinate spatial attention; and the occipital lobes process vision. Beneath the cortex, subcortical hubs anchor vital functions: the thalamus relays sensory input (except olfaction), the hypothalamus regulates homeostasis and hormone release via the pituitary, the basal ganglia refine action selection and habits, the cerebellum calibrates motor timing and procedural learning, and the brainstem (medulla, pons, reticular formation) sustains respiration, heart rate, and waking arousal.',
          'Peripheral coordination runs through the autonomic nervous system—balancing sympathetic ("fight-or-flight") mobilization against parasympathetic ("rest-and-digest") recovery—and the slower endocrine system, delivering blood-borne hormones such as cortisol (stress), melatonin (circadian timing), oxytocin (social bonding/parturition), and thyroid hormones (metabolism). The blood–brain barrier shields neural tissue selectively from circulating toxins.',
          'Crucially, neural wiring stays adaptable across life. Long-term potentiation (LTP) strengthens repeatedly co-active synapses—the cellular backbone of Hebbian learning and neuroplasticity. Researchers inspect these living networks through complementary tools trading time against space: EEG captures millisecond electrical rhythms with coarse localization; fMRI tracks blood-oxygenation shifts (BOLD) with sharp spatial maps but multi-second lag; PET maps metabolic tracers; and TMS transiently stimulates or disrupts targeted cortex to test causal necessity.'
        ],
        principle: {
          label: 'Network Principle',
          statement: 'The left and right hemispheres are not "logical" versus "creative" personalities; they are tightly coupled processors sharing continuous signals via the corpus callosum, contributing complementary styles of integration.',
        }
      }
    ],
    thinkers: [
      { name: 'Santiago Ramón y Cajal', years: '1852–1934', contribution: 'Demonstrated through silver staining that the nervous system is composed of discrete individual cells (the neuron doctrine).' },
      { name: 'Donald Hebb', years: '1904–1985', contribution: 'Formulated associative synaptic plasticity explaining how experience physically reorganizes neural circuits.' },
      { name: 'Brenda Milner', years: '1918–', contribution: 'Through patient H.M., revealed that the hippocampus is essential for forming new declarative memories while sparing motor skill learning.' }
    ],
    coreTerms: ['Action Potential', 'Myelin Sheath', 'Dopamine Prediction Error', 'Amygdala', 'Prefrontal Cortex', 'Neuroplasticity'],
    takeaways: [
      'Mental activity is emergent computation across synchronized neural networks, not single-spot modules.',
      'Dopamine signals unexpected reward and motivational pursuit more than passive enjoyment.',
      'Brain architecture stays adaptable throughout adulthood via experience-dependent plasticity.'
    ]
  },
  {
    id: 'ch-03',
    number: '03',
    slug: 'sensation-perception',
    part: 'Mind & Cognition',
    domain: 'Perception',
    title: 'Sensation & Perception',
    subtitle: 'How raw physical energy becomes structured, meaningful sensory experience.',
    summary: 'Transduction, sensory thresholds, signal detection, bottom-up vs. top-down inference, and Gestalt grouping laws.',
    readTime: '7 min read',
    relatedModel: 'gestalt',
    sections: [
      {
        id: 'transduction',
        title: 'From Physical Energy to Neural Signal',
        paragraphs: [
          'Sensation is the biological detection of physical energy—photons striking retinal rods and cones, pressure waves bending hair cells inside the cochlea, volatile molecules binding olfactory receptors. Transduction converts that energy into action potentials that travel along dedicated sensory nerves to thalamic relays and primary cortical areas.',
          'Because our sensory organs capture only a narrow slice of physics—visible light represents less than one-trillionth of the electromagnetic spectrum—perception is fundamentally selective. Sensory adaptation further filters out constant background stimulation so the nervous system can allocate bandwidth to meaningful change.'
        ],
        keyPoints: [
          { term: 'Absolute Threshold', detail: 'The smallest stimulus intensity detectable 50% of the time under controlled conditions.' },
          { term: 'Weber’s Law & Stevens’ Power Law', detail: 'Weber’s law holds that just-noticeable differences scale as a constant proportion of stimulus intensity ($\\Delta I / I = k$); Stevens’ power law generalizes perceived magnitude across modalities via a power exponent ($\\psi = k I^a$) (e.g., pain accelerates steeply, brightness compresses).' },
          { term: 'Signal Detection Theory', detail: 'Distinguishes sensory sensitivity from decision bias—separating whether you detected a signal from how eager you are to report one.' },
          { term: 'Color Vision: Two Complementary Stages', detail: 'At the retina, Young–Helmholtz trichromatic theory explains color via three cone classes tuned to short, medium, and long wavelengths (concentrated in the high-acuity fovea; the optic nerve exit creates a blind spot). Beyond the retina, Hering’s opponent-process theory explains ganglion/thalamic red–green, blue–yellow, and black–white contrast channels—accounting for complementary negative afterimages.' },
          { term: 'Auditory Pitch Coding', detail: 'Place theory maps high frequencies to the stiff base of the basilar membrane inside the cochlea; frequency and volley theories encode lower pitches via coordinated neural firing rates matched to wave cycles. Damage to cochlear hair cells drives sensorineural hearing loss and often central tinnitus.' },
          { term: 'Depth Perception & Non-Visual Senses', detail: 'Vision extracts 3D depth via binocular cues (retinal disparity) and monocular cues (motion parallax, occlusion, linear perspective). Beyond sight and hearing, olfaction routes directly to olfactory cortex and limbic circuits bypassing the thalamus; gustation tracks five basic tastes; the vestibular inner ear senses balance and acceleration; and proprioception/kinesthesia track limb position. Cross-wiring or cortical remapping also underlies phenomena like synesthesia and phantom limb sensation.' },
        ]
      },
      {
        id: 'predictive-perception',
        title: 'Bottom-Up Data Meets Top-Down Prediction',
        paragraphs: [
          'Perception is not a passive camera recording an objective exterior. It is an active, bidirectional negotiation between bottom-up sensory input and top-down expectations derived from memory, context, and goals. Modern predictive processing frameworks describe the brain as a prediction machine that continuously generates hypotheses about what is out there and updates them only when prediction error arrives.',
          'Perceptual constancies illustrate this stability: a dinner plate viewed from an angle projects an oval onto the retina, yet we perceive it immediately as circular. A white shirt remains "white" in dim dusk light and bright midday sun because the cortex computes relative luminance across the scene rather than absolute photon counts.'
        ]
      },
      {
        id: 'gestalt-laws',
        title: 'Gestalt Organization Principles',
        paragraphs: [
          'Early twentieth-century German psychologists showed that the mind spontaneously organizes fragmentary sensory elements into unified wholes using reliable geometric heuristics. These Gestalt laws explain why a grid of dots immediately reads as rows or columns, and why broken outlines coalesce effortlessly into complete shapes.'
        ],
        comparison: {
          heading: 'Core Gestalt Grouping Principles',
          columns: ['Principle', 'Perceptual Rule', 'Everyday Manifestation'],
          rows: [
            ['Proximity', 'Elements positioned close together are grouped as belonging together', 'Paragraph spacing and clustered interface controls'],
            ['Similarity', 'Items sharing shape, tone, or size read as a unified set', 'Matching icons or typographic styling across headings'],
            ['Closure', 'The brain fills missing gaps to perceive complete familiar forms', 'Reading partially obscured signage or dashed outlines'],
            ['Continuity', 'Lines and paths are followed along their smoothest trajectory', 'Interlocking curves parsed as crossing paths rather than angles'],
            ['Figure–Ground', 'Visual scenes automatically separate focal subject from backdrop', 'Distinguishing crisp dark-mode text from its obsidian canvas'],
          ],
        }
      }
    ],
    thinkers: [
      { name: 'Gustav Fechner', years: '1801–1887', contribution: 'Founded psychophysics, mathematically relating physical stimulus intensity to subjective sensory magnitude.' },
      { name: 'Max Wertheimer', years: '1880–1943', contribution: 'Co-founded Gestalt psychology after analyzing apparent motion (the phi phenomenon).' },
      { name: 'Hermann von Helmholtz', years: '1821–1894', contribution: 'Proposed unconscious inference—the idea that perception constructs the most probable cause of sensory data.' }
    ],
    coreTerms: ['Transduction', 'Weber’s Law', 'Signal Detection', 'Predictive Processing', 'Figure–Ground', 'Perceptual Constancy'],
    takeaways: [
      'Your brain does not mirror the world directly; it constructs the most useful model consistent with sensory evidence.',
      'Context and expectations actively reshape what you see and hear before conscious reflection begins.',
      'Explore the interactive Gestalt Perception Lab in the Models section to test these grouping laws directly.'
    ]
  },
  {
    id: 'ch-04',
    number: '04',
    slug: 'consciousness-sleep',
    part: 'Mind & Cognition',
    domain: 'Consciousness',
    title: 'Consciousness, Attention & Sleep',
    subtitle: 'The architecture of waking awareness, attentional bottlenecks, circadian cycles, and sleeping brain states.',
    summary: 'Selective attention, inattentional blindness, circadian biology, sleep architecture (N1–N3 and REM), and altered states.',
    readTime: '6 min read',
    sections: [
      {
        id: 'attention',
        title: 'Selective Attention and Awareness',
        paragraphs: [
          'Consciousness refers to subjective awareness of both internal states and external surroundings. Because the visual and auditory streams carry far more information than working memory can process simultaneously, attention operates as a dynamic bottleneck—amplifying prioritized signals while suppressing competing noise.',
          'The price of sharp focus is profound blindness to the unattended. Inattentional blindness occurs when unexpected objects pass straight through our visual field unnoticed during demanding tasks; change blindness shows we miss major alterations across brief visual interruptions. Multitasking rarely reflects parallel conscious execution—it is rapid task-switching accompanied by measurable cognitive residue.'
        ]
      },
      {
        id: 'sleep-architecture',
        title: 'Circadian Rhythms and Sleep Architecture',
        paragraphs: [
          'Two interacting forces regulate sleep: Process C (the circadian rhythm governed by the suprachiasmatic nucleus responding to ambient light) and Process S (homeostatic sleep pressure driven by accumulating adenosine during waking hours).',
          'Across an eight-hour night, the brain cycles roughly every 90 minutes through distinct non-REM and REM stages. Early cycles favor deep slow-wave sleep essential for physical repair and declarative memory consolidation; later morning cycles lengthen REM sleep, marked by vivid dreaming, emotional recalibration, and muscular atonia.'
        ],
        comparison: {
          heading: 'Adult Sleep Stages Across a 90-Minute Cycle',
          columns: ['Stage', 'Dominant Wave Signature', 'Primary Biological Function'],
          rows: [
            ['N1 (Light Transition)', 'Theta waves emerging', 'Drift from wakefulness; occasional hypnic jerks'],
            ['N2 (Consolidated Light)', 'Sleep spindles & K-complexes', 'Sensory gating and procedural memory refinement (~50% of night)'],
            ['N3 (Slow-Wave Deep)', 'High-amplitude Delta waves', 'Metabolic clearance, tissue restoration, factual memory stabilization'],
            ['REM (Paradoxical)', 'Fast low-voltage wake-like waves', 'Emotional integration, creative association, vivid narrative dreaming'],
          ],
        }
      },
      {
        id: 'sleep-disorders-dreams',
        title: 'Sleep Disorders and Dream Models',
        paragraphs: [
          'Disrupted sleep architecture impairs attention, memory consolidation, and affective stability through distinct mechanisms. Chronic insomnia involves conditioned hyperarousal and maladaptive bedroom associations—best treated first-line with Cognitive Behavioral Therapy for Insomnia (CBT-I, see Ch. 20). Obstructive sleep apnea repeatedly collapses the upper airway, fragmenting slow-wave and REM sleep with silent hypoxia spikes. Narcolepsy stems from loss of hypothalamic orexin (hypocretin) neurons that normally stabilize sleep–wake boundaries, causing sudden daytime sleep intrusions and sometimes cataplexy. NREM parasomnias (sleepwalking, night terrors) reflect incomplete waking from deep N3 sleep, whereas REM sleep behavior disorder loses normal muscle atonia—causing dream enactment—and sleep paralysis traps waking awareness briefly inside persisting REM atonia.',
          'Why do dreams occur? Hobson and McCarley’s activation–synthesis hypothesis proposes that dreams arise as the cortex attempts to weave coherent narratives out of spontaneous brainstem signals during REM. Complementary cognitive and evolutionary accounts emphasize the continuity hypothesis (dreams replay active daytime concerns and emotional themes) and threat-simulation models proposing rehearsal of salient dangers inside a safe motor-inhibited sandbox.'
        ]
      },
      {
        id: 'psychoactive-drugs',
        title: 'Psychoactive Substances & Tolerance',
        paragraphs: [
          'Psychoactive drugs alter consciousness by modulating neurotransmission, producing neuroadaptation over repeated use: tolerance requires higher doses for equal effect, while abrupt cessation triggers withdrawal opposite to the drug’s acute action.'
        ],
        comparison: {
          heading: 'Major Classes of Psychoactive Substances',
          columns: ['Class', 'Primary Mechanism', 'Core Acute Effects'],
          rows: [
            ['Depressants (Alcohol, Benzodiazepines)', 'Enhance GABA-A inhibition; suppress glutamate', 'Sedation, slowed reaction, disinhibition, lethal withdrawal risk'],
            ['Stimulants (Caffeine, Nicotine, Cocaine, Amphetamines)', 'Block adenosine or boost dopamine/norepinephrine', 'Alertness, sympathetic arousal, crash & dependence liability'],
            ['Opioids (Morphine, Heroin, Fentanyl)', 'Activate mu-opioid receptors suppressing pain/respiration', 'Analgesia, euphoria, severe respiratory depression risk'],
            ['Hallucinogens & Cannabis', '5-HT2A agonism (classic) or CB1 receptor modulation (THC)', 'Altered perception, time distortion, loosened predictive priors'],
          ],
        }
      },
      {
        id: 'altered-states',
        title: 'Altered States of Awareness',
        paragraphs: [
          'Consciousness spans a continuum well beyond ordinary waking focus. Flow emerges when challenge matches skill, quieting self-referential chatter inside the default mode network. Focused-attention and open-monitoring meditation systematically train metacognitive awareness—noticing thoughts as passing events rather than imperatives. Hypnosis induces focused suggestibility explained variously by dissociation models (split executive monitoring) and sociocognitive accounts (expectancy, role enactment, and imaginative absorption), with measurable clinical utility mainly as an adjunct for pain rather than accurate memory recovery. Conversely, dissociation interrupts normal integration of perception, memory, or identity, often as an acute protective response to overwhelming stress.'
        ],
        principle: {
          label: 'Clinical Observation',
          statement: 'Chronic sleep restriction impairs prefrontal executive control and amplifies amygdala reactivity—producing measurable mood volatility even when individuals believe they have "adapted" to short nights.',
        }
      }
    ],
    thinkers: [
      { name: 'Nathaniel Kleitman', years: '1895–1999', contribution: 'Pioneered sleep research and co-discovered REM sleep with Eugene Aserinsky in 1953.' },
      { name: 'Mihaly Csikszentmihalyi', years: '1934–2021', contribution: 'Defined the psychology of optimal experience and the cognitive conditions of flow states.' },
      { name: 'Daniel Simons & Christopher Chabris', years: 'Contemporary', contribution: 'Demonstrated dramatic inattentional blindness in everyday dynamic visual tasks.' }
    ],
    coreTerms: ['Inattentional Blindness', 'Circadian Rhythm', 'Adenosine', 'Sleep Spindles', 'REM Atonia', 'Default Mode Network'],
    takeaways: [
      'Attention selects what enters conscious awareness; what escapes selection is frequently invisible.',
      'Deep sleep and REM play complementary, non-interchangeable roles in learning and emotional health.',
      'Sustained focus creates flow by suppressing unnecessary self-monitoring.'
    ]
  },
  {
    id: 'ch-05',
    number: '05',
    slug: 'learning-conditioning',
    part: 'Mind & Cognition',
    domain: 'Learning',
    title: 'Learning & Conditioning',
    subtitle: 'How organisms acquire lasting behavioral patterns through association, consequence, and observation.',
    summary: 'Classical conditioning, operant reinforcement contingencies, reinforcement schedules, extinction, and social learning.',
    readTime: '8 min read',
    relatedModel: 'conditioning',
    sections: [
      {
        id: 'classical',
        title: 'Classical (Pavlovian) Conditioning',
        paragraphs: [
          'Classical conditioning occurs when a neutral stimulus repeatedly predicts a biologically meaningful stimulus (the unconditioned stimulus). Over trials, the neutral signal becomes a conditioned stimulus capable of eliciting an anticipatory response on its own. Importantly, modern learning theory views this not as blind reflex chaining, but as predictive error-driven updating: learning happens most strongly when an outcome is surprising.',
          'Conditioned responses can weaken through extinction when the predictive cue repeatedly occurs without its outcome. Yet extinction does not erase the original memory trace—it builds a newer inhibitory layer on top. That is why extinguished fears or habits frequently reappear after delays (spontaneous recovery) or shifts in environment (renewal).'
        ],
        keyPoints: [
          { term: 'Generalization', detail: 'Responding similarly to cues that resemble the original conditioned stimulus (e.g., fearing all dogs after one bite—historically illustrated in Watson’s ethically controversial Little Albert study).' },
          { term: 'Discrimination', detail: 'Learning to distinguish the predictive cue from harmless similar stimuli.' },
          { term: 'Blocking & Rescorla–Wagner Model', detail: 'Learning scales with prediction error (surprise): when a cue already reliably predicts an outcome, adding a redundant second cue produces minimal new conditioning.' },
          { term: 'Biological Preparedness & Taste Aversion', detail: 'Evolution biases associative learning—Garcia’s conditioned taste aversion links nausea to novel flavors even after a single trial and multi-hour delay, bypassing simple timing rules.' },
        ]
      },
      {
        id: 'operant',
        title: 'Operant Conditioning and Schedules',
        paragraphs: [
          'While classical conditioning modifies automatic responses to cues, operant conditioning—rooted in Edward Thorndike’s law of effect (behaviors followed by satisfying outcomes strengthen)—shapes voluntary actions through their consequences. "Positive" means adding a stimulus after behavior; "negative" means removing one. "Reinforcement" always increases the future probability of the behavior; "punishment" decreases it.',
          'Beyond single outcomes, partial reinforcement schedules strongly govern persistence (the partial reinforcement extinction effect). Fixed-ratio pays after an exact count of responses (producing brisk bursts with post-reward pauses); variable-ratio pays after an unpredictable count (yielding the highest, steadiest persistence); fixed-interval pays after a set elapsed time (creating scalloped urgency near deadlines); and variable-interval pays at unpredictable times (steady moderate responding). Applied behavior systems such as token economies pair secondary reinforcers systematically with target behaviors.'
        ],
        comparison: {
          heading: 'The Four Operant Contingencies',
          columns: ['Contingency', 'Mechanism', 'Behavioral Effect'],
          rows: [
            ['Positive Reinforcement', 'Adding a desirable outcome after the action', 'Increases future frequency'],
            ['Negative Reinforcement', 'Removing an aversive state after the action', 'Increases future frequency (e.g., relief from anxiety)'],
            ['Positive Punishment', 'Adding an aversive consequence after the action', 'Decreases future frequency'],
            ['Negative Punishment', 'Removing a valued resource or privilege', 'Decreases future frequency'],
          ],
        }
      },
      {
        id: 'observational',
        title: 'Observational, Latent & Helplessness Learning',
        paragraphs: [
          'Humans rarely wait to experience every consequence personally. Through observational learning, we acquire behaviors, emotional attitudes, and expectations simply by watching models—particularly those perceived as competent, similar, or socially rewarded. Similarly, latent learning demonstrates that individuals form internal cognitive maps of environments even without immediate reward, revealing that knowledge only when incentives appear. Conversely, repeated exposure to uncontrollable aversive events can produce learned helplessness—later refined neurobiologically to show that passivity is the default threat response unless prefrontal circuits detect controllable agency.'
        ]
      }
    ],
    thinkers: [
      { name: 'Ivan Pavlov', years: '1849–1936', contribution: 'Systematically mapped associative conditioning, extinction, and spontaneous recovery.' },
      { name: 'B.F. Skinner', years: '1904–1990', contribution: 'Formalized operant conditioning, shaping by successive approximation, and schedules of reinforcement.' },
      { name: 'Albert Bandura', years: '1925–2021', contribution: 'Established social cognitive learning theory, showing how modeling and self-efficacy guide human action.' }
    ],
    coreTerms: ['Extinction', 'Spontaneous Recovery', 'Negative Reinforcement', 'Variable-Ratio Schedule', 'Shaping', 'Cognitive Map'],
    takeaways: [
      'Negative reinforcement is not punishment—it strengthens behavior by removing discomfort.',
      'Unpredictable variable rewards produce remarkably durable habits.',
      'Test all four contingencies and schedule curves inside the interactive Conditioning Lab.'
    ]
  },
  {
    id: 'ch-06',
    number: '06',
    slug: 'memory-attention',
    part: 'Mind & Cognition',
    domain: 'Memory',
    title: 'Memory Systems & Forgetting',
    subtitle: 'How fleeting sensations are encoded, maintained, reconstructed, and reshaped over time.',
    summary: 'Multi-store and working memory models, long-term memory taxonomy, encoding depth, forgetting curves, and reconsolidation.',
    readTime: '8 min read',
    relatedModel: 'memory',
    sections: [
      {
        id: 'multi-store',
        title: 'Sensory, Working, and Long-Term Stores',
        paragraphs: [
          'Human memory is not a single filing cabinet; it is an architecture of specialized systems operating across different timescales. The Atkinson–Shiffrin model distinguishes three core stages: sensory memory (fleeting visual iconic traces lasting fractions of a second and auditory echoic traces lasting a few seconds), short-term / working memory (limited workspace—historically estimated at 7±2 items by George Miller, though modern unchunked estimates like Nelson Cowan’s place active focus closer to ~4 chunks), and long-term memory (vast durable network storing knowledge and skills).',
          'Alan Baddeley expanded short-term storage into an active working memory hub coordinated by a central executive, flanked by the phonological loop (verbal/auditory rehearsal), visuospatial sketchpad (spatial imagery), and episodic buffer integrating multimodal chunks. Beyond past events, prospective memory governs remembering to execute intended future actions (like taking medication after dinner).'
        ],
        comparison: {
          heading: 'Taxonomy of Long-Term Memory',
          columns: ['System', 'Subtypes', 'Awareness Level'],
          rows: [
            ['Declarative (Explicit)', 'Episodic (personal events) & Semantic (facts/concepts)', 'Consciously retrievable and verbalizable'],
            ['Procedural (Implicit)', 'Motor skills, habits, instrument fluency', 'Non-conscious execution through performance'],
            ['Associative (Implicit)', 'Conditioned emotional responses & priming', 'Automatic biasing without deliberate recall'],
          ],
        }
      },
      {
        id: 'encoding-retrieval',
        title: 'Encoding Depth and Desirable Difficulties',
        paragraphs: [
          'Why do hours of passive re-reading produce fragile retention? According to levels-of-processing theory, shallow processing (appearance, sound) yields weak memory traces, whereas elaborative processing—connecting new ideas to existing schemas, explaining mechanisms in your own words, and testing retrieval actively—creates durable multi-path cues.',
          'Distributed practice (spacing sessions across days) reliably outperforms massed cramming. Equally powerful is the testing effect: actively pulling an answer out of memory modifies and strengthens that memory trace far more effectively than re-exposing yourself to the answer. Retrieval also obeys encoding specificity: recall improves when internal mood or external environment matches encoding cues (context- and state-dependent memory).'
        ],
        keyPoints: [
          { term: 'Chunking & Serial Position', detail: 'Chunking compresses isolated items into meaningful higher-order units. In list recall, people remember beginnings (primacy, consolidated to long-term) and endings (recency, still in working memory) best.' },
          { term: 'Forgetting Curve', detail: 'Hermann Ebbinghaus showed memory decays steeply right after learning, then levels off—especially when reinforced at expanding intervals.' },
          { term: 'Proactive & Retroactive Interference', detail: 'Old learning can disrupt new recall (proactive), and new learning can overwrite older access paths (retroactive).' },
          { term: 'Anterograde vs. Retrograde Amnesia', detail: 'Anterograde blocks encoding new explicit memories (as in patient H.M. or thiamine-deficiency Korsakoff’s syndrome, often accompanied by confabulation); retrograde impairs recall of memories formed before injury.' },
        ]
      },
      {
        id: 'reconsolidation',
        title: 'Reconstructive Memory and False Recall',
        paragraphs: [
          'Memory does not replay like video; every recall is an act of reconstruction. We piece together stored fragments with current beliefs, post-event suggestions, and narrative expectations. Whenever a consolidated memory is reactivated, it temporarily enters a labile state before restabilizing—a process called reconsolidation that allows memories to be updated, or subtly distorted by leading questions and misinformation.'
        ],
        principle: {
          label: 'Memory Insight',
          statement: 'Confidence in a memory correlates weakly with its accuracy. Vivid "flashbulb" memories feel photographic because of their emotional charge, yet longitudinal studies reveal they accumulate inaccuracies at rates similar to ordinary memories.',
        }
      }
    ],
    thinkers: [
      { name: 'Hermann Ebbinghaus', years: '1850–1909', contribution: 'First quantified the forgetting curve and spacing effect using controlled nonsense-syllable experiments.' },
      { name: 'Alan Baddeley', years: '1934–', contribution: 'Developed the multicomponent model of working memory explaining active cognitive manipulation.' },
      { name: 'Elizabeth Loftus', years: '1944–', contribution: 'Revealed the misinformation effect and how subtle wording reshapes eyewitness memory reports.' }
    ],
    coreTerms: ['Working Memory', 'Episodic Memory', 'Elaborative Encoding', 'Testing Effect', 'Reconsolidation', 'Misinformation Effect'],
    takeaways: [
      'Retrieving information strengthens it far more than passively reviewing it.',
      'Recalling a memory rebuilds it—blending stored traces with present context and suggestion.',
      'Adjust attention and rehearsal sliders in the interactive Memory Pipeline model.'
    ]
  }
];
