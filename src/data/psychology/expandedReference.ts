import type {
  BiasEntry,
  ClinicalCondition,
  DrugClassEntry,
  GlossaryEntry,
  HistoricalEvent,
  QuizQuestion,
  SchoolOfThought,
} from '../types';

export const EXTRA_BIASES: BiasEntry[] = [
  {
    id: 'actor-observer',
    name: 'Actor–Observer Asymmetry',
    category: 'Social',
    summary: 'Explaining our own errors via situational context while attributing others’ identical errors to character.',
    mechanism: 'Actors know their private pressures and intentions intimately; observers see only outward behavior.',
    example: 'Viewing your late arrival as traffic chaos while labeling a coworker’s tardiness as chronic disorganization.',
    countermeasure: 'Reverse the camera: imagine the exact private bottlenecks the other person could be carrying.',
    relatedChapter: '11'
  },
  {
    id: 'blind-spot',
    name: 'Bias Blind Spot',
    category: 'Judgment',
    summary: 'Recognizing cognitive distortions vividly in everyone else while believing oneself mostly immune.',
    mechanism: 'Introspection checks for conscious malice—finding none—and falsely concludes judgment stayed objective.',
    example: 'Assuming peers vote from tribal bias while your own identical stance rests purely on evidence.',
    countermeasure: 'Replace inward self-checks with external structured review and blind scoring.',
    relatedChapter: '07'
  },
  {
    id: 'curse-of-knowledge',
    name: 'Curse of Knowledge',
    category: 'Reasoning',
    summary: 'Difficulty recalling what it felt like not to understand a concept once mastery is acquired.',
    mechanism: 'Fluent internal schemas compress intermediate steps, making expert explanations accidentally opaque to novices.',
    example: 'An engineer skipping foundational terminology when onboarding a newcomer and wondering why confusion persists.',
    countermeasure: 'Test explanations with genuine novices and rebuild each link from worked concrete examples.',
    relatedChapter: '22'
  },
  {
    id: 'just-world',
    name: 'Just-World Hypothesis',
    category: 'Social',
    summary: 'Believing the universe fundamentally rewards virtue and punishes fault so everyone gets what they deserve.',
    mechanism: 'Preserves an comforting illusion of control against random misfortune, yet fuels victim-blaming.',
    example: 'Searching automatically for what a robbery or illness victim "should have done differently."',
    countermeasure: 'Acknowledge statistical randomness alongside personal agency without forcing moral symmetry.',
    relatedChapter: '11'
  },
  {
    id: 'illusory-correlation',
    name: 'Illusory Correlation',
    category: 'Reasoning',
    summary: 'Perceiving a causal link between two unrelated events simply because rare occurrences stand out together.',
    mechanism: 'Shared distinctiveness leaves vivid memory pairs while non-matching background days fade unnoticed.',
    example: 'Believing emergency visits spike during full moons despite hospital admission records showing zero link.',
    countermeasure: 'Populate all four cells of the 2×2 contingency table, including quiet days with neither event.',
    relatedChapter: '01'
  },
  {
    id: 'regression-mean',
    name: 'Regression to the Mean',
    category: 'Reasoning',
    summary: 'Extreme random outcomes naturally drift closer to average on the next trial—often misread as punishment or cure.',
    mechanism: 'Peak outliers combine real skill with extreme luck; luck rarely repeats identically twice in a row.',
    example: 'Scolding a student after their worst quiz ever, then crediting the scolding when their next score rebounds.',
    countermeasure: 'Track multi-trial baselines before crediting any intervention following an extreme outlier.',
    relatedChapter: '13'
  },
  {
    id: 'denial',
    name: 'Denial',
    category: 'Defense Mechanism',
    summary: 'Refusing to accept painful factual reality even when clear external evidence sits in plain view.',
    mechanism: 'Halts acute emotional overwhelm temporarily by blocking conscious integration of threatening truth.',
    example: 'Dismissing persistent medical symptoms or severe financial losses as minor temporary glitches.',
    countermeasure: 'Build toleration for uncomfortable facts incrementally alongside trusted external reality checks.',
    relatedChapter: '10'
  },
  {
    id: 'intellectualization',
    name: 'Intellectualization',
    category: 'Defense Mechanism',
    summary: 'Treating an emotionally devastating situation purely as an abstract technical puzzle to mute feeling.',
    mechanism: 'Shifts cortical focus into detached analytic language, buffering acute grief or vulnerability.',
    example: 'Obsessing exclusively over mortality spreadsheets immediately after receiving a frightening family diagnosis.',
    countermeasure: 'Honor analytic clarity while deliberately creating space to notice somatic grief and sadness.',
    relatedChapter: '10'
  },
  {
    id: 'displacement',
    name: 'Displacement',
    category: 'Defense Mechanism',
    summary: 'Redirecting frustration from an intimidating source toward a safer, lower-power target.',
    mechanism: 'Releases pent-up tension without risking retaliation from the original authority or threat.',
    example: 'Snapping harshly at a partner at home after absorbing unfair criticism at work all afternoon.',
    countermeasure: 'Trace sharp mood outbursts backward to their original unresolved trigger before acting.',
    relatedChapter: '10'
  },
  {
    id: 'splitting',
    name: 'Splitting (Black-and-White)',
    category: 'Defense Mechanism',
    summary: 'Sorting people or situations exclusively into idealized perfection or total villainy.',
    mechanism: 'Avoids the cognitive ambiguity of holding simultaneous good and flawed qualities in a single person.',
    example: 'Viewing a trusted mentor instantly as utterly corrupt after a single disappointing disagreement.',
    countermeasure: 'Practice integrative phrasing: "They failed me on this point, and they remain nuanced overall."',
    relatedChapter: '16'
  },
  {
    id: 'source-monitoring',
    name: 'Cryptomnesia & Source Error',
    category: 'Memory',
    summary: 'Recalling information accurately while misattributing where, when, or from whom it came.',
    mechanism: 'Content and source metadata are stored loosely; familiar echoes can feel like original insights.',
    example: 'Accidentally repeating a friend’s clever metaphor weeks later believing you invented it yourself.',
    countermeasure: 'Record citation sources immediately upon capturing notes rather than reconstructing origins later.',
    relatedChapter: '06'
  },
  {
    id: 'weapon-focus',
    name: 'Weapon Focus Effect',
    category: 'Perceptual',
    summary: 'Intense attentional capture by a threatening object depleting accurate encoding of surrounding faces.',
    mechanism: 'Sympathetic arousal narrows perceptual spotlight tightly onto survival-relevant danger.',
    example: 'Recalling a knife’s exact handle texture while failing to identify the holder’s face accurately.',
    countermeasure: 'Weight physical-object descriptions carefully without assuming equal precision for facial identity.',
    relatedChapter: '21'
  },
  {
    id: 'muller-lyer',
    name: 'Müller-Lyer Illusion',
    category: 'Perceptual',
    summary: 'Two identical line segments appear unequal depending on whether terminal fins point inward or outward.',
    mechanism: 'Depth heuristics learned inside carpentered rectangular architecture misinterpret corners as near/far.',
    example: 'Perceiving an interior corner line as farther and therefore longer—an effect far weaker in non-urban cultures.',
    countermeasure: 'Verify geometric lengths physically rather than relying on uncalibrated perspective cues.',
    relatedChapter: '18'
  },
  {
    id: 'change-blindness',
    name: 'Change Blindness',
    category: 'Perceptual',
    summary: 'Missing striking alterations to a scene whenever they occur across a blink, cut, or brief interruption.',
    mechanism: 'The brain retains sparse gist representations rather than pixel-complete internal snapshots.',
    example: 'Failing to notice a conversation partner swap behind a carried door during classic field experiments.',
    countermeasure: 'Use systematic side-by-side comparison checklists during visual inspection and editing.',
    relatedChapter: '04'
  },
  {
    id: 'planning-fallacy',
    name: 'Planning Fallacy',
    category: 'Judgment',
    summary: 'Consistently underestimating task duration, costs, and friction despite personal history of delays.',
    mechanism: 'Inside view simulates an ideal obstacle-free sequence while ignoring historical base rates.',
    example: 'Scheduling a multi-month renovation assuming zero backorders, permits, or rework.',
    countermeasure: 'Use reference-class forecasting grounded in median durations of similar completed projects.',
    relatedChapter: '07'
  },
  {
    id: 'gamblers-fallacy',
    name: 'Gambler’s Fallacy',
    category: 'Reasoning',
    summary: 'Expecting independent random outcomes to "balance out" immediately after a streak.',
    mechanism: 'Representativeness projects small-sample fairness onto memoryless independent processes.',
    example: 'Betting heavily on tails after five consecutive heads even though odds remain 50/50.',
    countermeasure: 'Verify whether events are physically independent before assuming mean-reversion pressure.',
    relatedChapter: '13'
  },
  {
    id: 'self-serving-bias',
    name: 'Self-Serving Bias',
    category: 'Social',
    summary: 'Crediting personal successes to internal talent and effort while blaming failures on luck or external obstacles.',
    mechanism: 'Motivational protection of self-esteem combines with asymmetric attention to personal effort during wins.',
    example: 'Viewing a high exam score as mastery while blaming a low score entirely on unfair test questions.',
    countermeasure: 'Audit wins for hidden tailwinds and failures for controllable preparation gaps.',
    relatedChapter: '11'
  },
  {
    id: 'mere-exposure',
    name: 'Mere Exposure Effect',
    category: 'Judgment',
    summary: 'Developing a subtle preference for stimuli simply because they have become familiar through repeated exposure.',
    mechanism: 'Perceptual processing fluency increases with repetition and is misread loosely as safety or quality.',
    example: 'Preferring an average melody or interface layout over a stronger novel option after seeing it repeatedly.',
    countermeasure: 'Compare alternatives blindly after giving new candidates equivalent exposure time.',
    relatedChapter: '11'
  },
  {
    id: 'self-fulfilling-prophecy',
    name: 'Self-Fulfilling Prophecy',
    category: 'Social',
    summary: 'A false expectation subtly changing how someone treats others until the expectation becomes genuinely true.',
    mechanism: 'Expectations steer warmth, feedback, and opportunity—evoking matching reciprocal behavior.',
    example: 'Treating a teammate as unreliable by withholding context, triggering mistakes that "confirm" the label.',
    countermeasure: 'Audit whether low expectations are withholding support rather than objectively measuring potential.',
    relatedChapter: '11'
  }
];

export const CLINICAL_CONDITIONS: ClinicalCondition[] = [
  {
    id: 'mdd',
    name: 'Major Depressive Disorder',
    spectrum: 'Internalizing',
    coreFeatures: 'Persistent low mood or anhedonia (loss of interest/pleasure) lasting ≥2 weeks with sleep, appetite, fatigue, concentration, guilt, or suicidal symptoms.',
    neurobiology: 'Altered corticolimbic connectivity (subgenual ACC, prefrontal hypoactivity), HPA-axis cortisol dysregulation, and disrupted reward sensitivity.',
    maintenanceLoop: 'Exhaustion drives behavioral withdrawal → reduced rewarding contact deepens hopelessness and rumination → withdrawal escalates.',
    treatments: 'Behavioral Activation, CBT, IPT, psychodynamic therapy, SSRIs/SNRIs, and combined care for severe or recurrent episodes.',
    relatedChapter: '16'
  },
  {
    id: 'bipolar',
    name: 'Bipolar I & II Disorders',
    spectrum: 'Internalizing',
    coreFeatures: 'Recurrent shifts between depressive episodes and manic (Bipolar I: elevated/irritable mood, drastically reduced sleep need, racing ideation) or hypomanic (Bipolar II) highs.',
    neurobiology: 'Strongly heritable circadian clock gene sensitivity, dopaminergic reward instability, and sleep–wake threshold vulnerability.',
    maintenanceLoop: 'Sleep loss triggers manic escalation → reckless decisions yield fallout → crash plunges into deep depression.',
    treatments: 'Mood stabilizers (lithium, lamotrigine, valproate), Interpersonal & Social Rhythm Therapy (IPSRT), strict circadian protection.',
    relatedChapter: '15'
  },
  {
    id: 'gad',
    name: 'Generalized Anxiety Disorder',
    spectrum: 'Internalizing',
    coreFeatures: 'Excessive, hard-to-control worry across diverse everyday domains for ≥6 months with restlessness, muscle tension, fatigue, and sleep disruption.',
    neurobiology: 'Heightened amygdala–prefrontal threat anticipation paired with intolerance of uncertainty.',
    maintenanceLoop: 'Worry creates an illusion of preparedness and briefly dampens visceral emotion → reinforces chronic repetitive threat simulation.',
    treatments: 'CBT targeting intolerance of uncertainty, ACT, applied relaxation, mindfulness, SSRIs/SNRIs.',
    relatedChapter: '12'
  },
  {
    id: 'panic',
    name: 'Panic Disorder',
    spectrum: 'Internalizing',
    coreFeatures: 'Recurrent unexpected surges of intense fear (palpitations, air hunger, dizziness) paired with persistent worry about future attacks or avoidance.',
    neurobiology: 'Hyper-sensitive interoceptive alarm (insula, locus coeruleus, amygdala) misreading benign autonomic spikes as imminent catastrophe.',
    maintenanceLoop: 'Normal heartbeat skip → catastrophic thought ("heart attack") → adrenaline surge intensifies sensation → avoidance blocks disconfirmation.',
    treatments: 'Interoceptive exposure (deliberately provoking safe bodily cues), CBT, SSRIs.',
    relatedChapter: '12'
  },
  {
    id: 'ocd',
    name: 'Obsessive–Compulsive Disorder',
    spectrum: 'Internalizing',
    coreFeatures: 'Intrusive, unwanted obsessions (contamination, harm, doubt, symmetry) driving repetitive compulsions or mental rituals aimed at neutralizing dread.',
    neurobiology: 'Hyperactive cortico-striato-thalamo-cortical (CSTC) error-monitoring loop creating stubborn feelings of "something is wrong."',
    maintenanceLoop: 'Intrusive doubt → compulsion yields fleeting relief → teaches the brain the threat was real and requires repetition.',
    treatments: 'Exposure & Response Prevention (ERP) as gold-standard behavioral intervention, high-dose SSRIs.',
    relatedChapter: '12'
  },
  {
    id: 'ptsd',
    name: 'PTSD & Complex PTSD',
    spectrum: 'Trauma & Dissociation',
    coreFeatures: 'Intrusive flashbacks/nightmares, avoidance of reminders, negative belief shifts, and hyperarousal following severe threat; C-PTSD adds emotional dysregulation and shattered trust.',
    neurobiology: 'Heightened amygdala threat tagging, impaired hippocampal contextual dating ("past vs. now"), reduced medial prefrontal extinction signaling.',
    maintenanceLoop: 'Avoidance preserves trauma memories as raw timeless sensory alarms rather than integrated autobiographical history.',
    treatments: 'Prolonged Exposure (PE), Cognitive Processing Therapy (CPT), EMDR, phase-based stabilization for complex trauma.',
    relatedChapter: '16'
  },
  {
    id: 'schizophrenia',
    name: 'Schizophrenia Spectrum',
    spectrum: 'Thought Disorder',
    coreFeatures: 'Positive symptoms (hallucinations, delusions, disorganized speech), negative symptoms (blunted affect, avolition, social withdrawal), and cognitive deficits (working memory, speed).',
    neurobiology: 'Elevated striatal dopamine synthesis fueling aberrant salience, cortical glutamate/NMDA imbalance, and neurodevelopmental synaptic pruning shifts.',
    maintenanceLoop: 'Sensory noise feels profoundly meaningful → explanatory delusion organizes uncertainty → isolation reduces reality-testing feedback.',
    treatments: 'Antipsychotic medication (D2 modulation), CBT for psychosis, family psychoeducation, supported employment and sleep care.',
    relatedChapter: '15'
  },
  {
    id: 'adhd',
    name: 'ADHD',
    spectrum: 'Neurodevelopmental',
    coreFeatures: 'Persistent patterns of inattention, executive-function friction (planning, initiation, working memory), and/or hyperactivity–impulsivity emerging before age 12.',
    neurobiology: 'Delayed cortical maturation in fronto-striatal networks, altered dopaminergic/noradrenergic signal-to-noise ratio, and steeper delay discounting.',
    maintenanceLoop: 'Low-salience tasks fail to trigger initiation → mounting urgency causes avoidance/shame → crisis sprint reinforces last-minute dependence.',
    treatments: 'Externalized environmental scaffolding, CBT for adult executive skills, stimulants (methylphenidate, amphetamines) or atomoxetine.',
    relatedChapter: '15'
  },
  {
    id: 'autism',
    name: 'Autism Spectrum Condition',
    spectrum: 'Neurodevelopmental',
    coreFeatures: 'Differences in social-communication reciprocity paired with focused deep interests, preference for predictability, and sensory hypo-/hyper-sensitivity.',
    neurobiology: 'Distinct predictive coding precision weighting (heightened fidelity to raw sensory detail), altered local-vs-long-range connectivity, high polygenic heritability.',
    maintenanceLoop: 'Unaccommodated sensory overload and continuous social camouflaging accumulate severe exhaustion and autistic burnout.',
    treatments: 'Neurodiversity-affirming sensory accommodations, predictable communication, executive coaching, treating co-occurring anxiety.',
    relatedChapter: '16'
  },
  {
    id: 'sud',
    name: 'Substance Use Disorders',
    spectrum: 'Externalizing',
    coreFeatures: 'Compulsive escalating use despite physical, relational, or occupational harm—involving tolerance, withdrawal, craving, and narrowed reward horizon.',
    neurobiology: 'Mesolimbic cue-sensitization shifts control from goal-directed prefrontal pursuit to habitual dorsal-striatal compulsion and negative-reinforcement relief.',
    maintenanceLoop: 'Abstinence triggers dysphoria and sensitized cue cravings → reuse delivers rapid relief → deepens baseline tolerance and withdrawal.',
    treatments: 'Motivational Interviewing, Contingency Management, CBT relapse prevention, medications for opioid/alcohol use (buprenorphine, naltrexone).',
    relatedChapter: '05'
  },
  {
    id: 'bpd',
    name: 'Borderline Personality Pattern',
    spectrum: 'Externalizing',
    coreFeatures: 'Pervasive instability in emotion regulation, self-image, and intense close relationships—paired with acute fear of abandonment and impulsive coping.',
    neurobiology: 'Biosocial interplay: heightened biological emotional reactivity and slow return to baseline meeting chronically invalidating environments.',
    maintenanceLoop: 'Abandonment cue triggers extreme panic → urgent protest pushes others away → confirms worst abandonment fear.',
    treatments: 'Dialectical Behavior Therapy (DBT), Mentalization-Based Therapy (MBT), Schema Therapy.',
    relatedChapter: '12'
  },
  {
    id: 'eating',
    name: 'Anorexia & Bulimia Spectrum',
    spectrum: 'Somatic & Eating',
    coreFeatures: 'Severe restriction driven by distorted body appraisal (anorexia) or binge–purge compensation cycles (bulimia) tightly entwined with rigid self-worth metrics.',
    neurobiology: 'Starvation itself alters neurochemistry, cognitive rigidity, obsession with food cues, and interoceptive satiety perception.',
    maintenanceLoop: 'Overvaluation of control → rigid restriction → biological deprivation drives binge rebound or euphoric starvation trap.',
    treatments: 'Enhanced CBT (CBT-E), Family-Based Treatment (FBT) for adolescents, medical nutritional rehabilitation.',
    relatedChapter: '16'
  },
  {
    id: 'social-anxiety',
    name: 'Social Anxiety Disorder',
    spectrum: 'Internalizing',
    coreFeatures: 'Marked, persistent fear of social scrutiny or negative evaluation lasting ≥6 months, driving avoidance or intense endurance with safety behaviors.',
    neurobiology: 'Heightened amygdala and insula reactivity to evaluative social cues paired with self-focused attentional monitoring.',
    maintenanceLoop: 'Anticipatory fear of humiliation → self-monitoring and subtle safety behaviors (rehearsing, avoiding eye contact) → reinforces perceived social threat.',
    treatments: 'Cognitive Therapy (Clark & Wells model), graded social exposure without safety behaviors, SSRIs/SNRIs.',
    relatedChapter: '12'
  },
  {
    id: 'dissociative',
    name: 'Dissociative Disorders (DID & Depersonalization)',
    spectrum: 'Trauma & Dissociation',
    coreFeatures: 'Disruption in normal integration of consciousness, memory, identity, or bodily perception—including persistent detachment from self (depersonalization) or reality (derealization).',
    neurobiology: 'Over-modulation model: heightened prefrontal inhibition dampens limbic emotional response and bodily interoception during overwhelming threat.',
    maintenanceLoop: 'Acute overwhelm triggers numbing detachment → relief reinforces automatic dissociation under stress → fractures autobiographical continuity.',
    treatments: 'Phase-based trauma-informed stabilization, grounding and interoceptive skills, CBT/ACT for depersonalization, treating co-occurring PTSD.',
    relatedChapter: '04'
  },
  {
    id: 'somatic-symptom',
    name: 'Somatic Symptom Disorder',
    spectrum: 'Somatic & Eating',
    coreFeatures: 'One or more distressing physical symptoms paired with disproportionate, persistent thoughts, anxiety, or time devoted to health concerns.',
    neurobiology: 'Amplified predictive interoceptive precision weights ordinary bodily fluctuations as signals of severe pathology.',
    maintenanceLoop: 'Bodily sensation → hypervigilant scanning & reassurance-seeking → heightened autonomic arousal amplifies sensation further.',
    treatments: 'Biopsychosocial primary-care collaboration, CBT for health anxiety, graded physical activity, pain-reprocessing strategies.',
    relatedChapter: '20'
  },
  {
    id: 'neurocognitive',
    name: 'Major Neurocognitive Disorder (Dementias)',
    spectrum: 'Neurocognitive',
    coreFeatures: 'Progressive decline from prior baseline across memory, executive control, language, or visuospatial skill impairing independent daily functioning (e.g., Alzheimer’s, vascular, Lewy body).',
    neurobiology: 'Distinct proteinopathies and vascular injuries (e.g., amyloid-beta plaques, tau tangles, cholinergic basal-forebrain degeneration in Alzheimer’s).',
    maintenanceLoop: 'Cognitive loss erodes routine orientation → isolation and reduced sensory stimulation accelerate disengagement and caregiver strain.',
    treatments: 'Vascular risk reduction, cognitive stimulation & environmental cueing, cholinesterase inhibitors / NMDA modulators where indicated, structured caregiver support.',
    relatedChapter: '09'
  },
  {
    id: 'specific-phobia',
    name: 'Specific Phobia & Agoraphobia',
    spectrum: 'Internalizing',
    coreFeatures: 'Intense, disproportionate fear cued by a specific object/situation (heights, needles, flying) or open/inescapable places (agoraphobia), provoking active avoidance.',
    neurobiology: 'Rapid conditioned amygdala fear learning paired with failure of prefrontal extinction when safety behaviors interrupt exposure.',
    maintenanceLoop: 'Immediate escape drops panic abruptly → negatively reinforces avoidance → prevents learning that feared cues are safe.',
    treatments: 'Graded in-vivo or virtual-reality exposure therapy, systematic desensitization, applied tension for blood-injection-injury fainting.',
    relatedChapter: '12'
  },
  {
    id: 'ocd-related',
    name: 'Body Dysmorphic & Hoarding Disorders',
    spectrum: 'Internalizing',
    coreFeatures: 'Obsessive–compulsive spectrum conditions involving distress over perceived appearance flaws (BDD) or severe persistent difficulty discarding possessions (hoarding).',
    neurobiology: 'Altered visual detail-processing bias (BDD) and heightened emotional attachment / executive categorization deficits (hoarding) inside fronto-striatal loops.',
    maintenanceLoop: 'Checking mirrors or retaining clutter temporarily dampens dread → entrenches distorted appraisal and impairment.',
    treatments: 'Specialized CBT with exposure and response prevention, attentional retraining, SSRIs; collaborative decluttering rather than forced cleanouts.',
    relatedChapter: '16'
  },
  {
    id: 'fnd',
    name: 'Functional Neurological (Conversion) Disorder',
    spectrum: 'Somatic & Eating',
    coreFeatures: 'Genuine neurological symptoms (weakness, non-epileptic seizures, tremor, sensory loss) incompatible with structural lesion patterns on clinical exam.',
    neurobiology: 'Disrupted predictive motor/sensory agency and abnormal attention allocation across supplementary motor and temporoparietal networks.',
    maintenanceLoop: 'Hyper-focused symptom monitoring overrides automatic movement execution → fear confirms perceived structural injury.',
    treatments: 'Clear validating diagnosis, specialized physiotherapy retraining automatic movement, CBT addressing threat appraisal and stressors.',
    relatedChapter: '15'
  },
  {
    id: 'delirium',
    name: 'Delirium (Acute Confusional State)',
    spectrum: 'Neurocognitive',
    coreFeatures: 'Rapidly developing (hours to days), fluctuating disturbance in attention, orientation, and awareness—distinct from chronic progressive dementia.',
    neurobiology: 'Acute diffuse neurochemical imbalance (low acetylcholine, high dopamine, neuroinflammation) triggered by infection, hypoxia, toxins, or medication.',
    maintenanceLoop: 'Sleep–wake disruption, immobility, and sensory confusion prolong agitation and recovery delay.',
    treatments: 'Urgent medical identification/reversal of underlying cause, circadian lighting, early mobility, minimizing deliriogenic drugs.',
    relatedChapter: '15'
  },
  {
    id: 'aspd',
    name: 'Antisocial Personality Disorder',
    spectrum: 'Externalizing',
    coreFeatures: 'Pervasive adult pattern (preceded by childhood conduct issues) of violating others’ rights, deceit, impulsivity, irritability, and minimal remorse.',
    neurobiology: 'Blunted autonomic threat reactivity and amygdala response to distress cues paired with reduced fronto-striatal impulse braking.',
    maintenanceLoop: 'Callous rule-breaking yields short-term gains while eroding trust and escalating legal/social consequences.',
    treatments: 'Structured risk-focused behavioral intervention, contingency management, treating co-occurring substance-use disorders.',
    relatedChapter: '21'
  }
];

export const DRUG_CLASSES: DrugClassEntry[] = [
  {
    id: 'ssri',
    name: 'SSRIs & SNRIs',
    category: 'Antidepressants',
    mechanism: 'Selectively inhibit serotonin (SERT) and/or norepinephrine (NET) reuptake transporters, triggering gradual receptor adaptation and neuroplasticity.',
    primaryUses: 'Major depression, generalized anxiety, panic disorder, OCD, PTSD, social anxiety.',
    tradeoffs: 'Delayed onset (3–6 weeks), emotional blunting or sexual side effects in a subset, discontinuation symptoms if halted abruptly.',
    relatedChapter: '15'
  },
  {
    id: 'typical-ap',
    name: 'First-Generation Antipsychotics',
    category: 'Antipsychotics',
    mechanism: 'Potent dopamine D2 receptor antagonism reducing hyperactive mesolimbic salience signaling.',
    primaryUses: 'Acute psychosis, severe mania, refractory agitation.',
    tradeoffs: 'Motor side effects (extrapyramidal symptoms, tardive dyskinesia risk) from nigrostriatal D2 blockade.',
    relatedChapter: '15'
  },
  {
    id: 'atypical-ap',
    name: 'Second-Generation Antipsychotics',
    category: 'Antipsychotics',
    mechanism: 'Balanced D2 antagonism paired with 5-HT2A serotonin blockade (some act as D2 partial agonists).',
    primaryUses: 'Schizophrenia spectrum, bipolar maintenance, adjunct for severe treatment-resistant depression.',
    tradeoffs: 'Lower movement-disorder risk than first-generation, yet higher metabolic weight and lipid side-effect monitoring needs.',
    relatedChapter: '15'
  },
  {
    id: 'lithium',
    name: 'Lithium',
    category: 'Mood Stabilizer',
    mechanism: 'Modulates intracellular second-messenger cascades (inositol, GSK-3β), circadian timing, and neuroprotective BDNF signaling.',
    primaryUses: 'Gold-standard prevention of Bipolar I mania, depression, and suicide risk.',
    tradeoffs: 'Narrow therapeutic index requiring periodic blood-level, kidney, and thyroid monitoring.',
    relatedChapter: '15'
  },
  {
    id: 'stimulants',
    name: 'Stimulants (Methylphenidate / Amphetamine)',
    category: 'ADHD Agents',
    mechanism: 'Block reuptake (and amphetamines promote release) of dopamine and norepinephrine in prefrontal executive circuits.',
    primaryUses: 'Attention-deficit/hyperactivity disorder, narcolepsy.',
    tradeoffs: 'Appetite suppression, late-day insomnia, modest cardiovascular monitoring, rebound irritability as dose wears off.',
    relatedChapter: '15'
  },
  {
    id: 'benzo',
    name: 'Benzodiazepines',
    category: 'Anxiolytics / Sedatives',
    mechanism: 'Positive allosteric modulators binding GABA-A receptors to boost inhibitory chloride-channel frequency.',
    primaryUses: 'Short-term acute panic rescue, alcohol withdrawal management, seizure control, procedural anxiety.',
    tradeoffs: 'Rapid physiological tolerance, dependence risk, sedation, memory consolidation impairment, and withdrawal dangers.',
    relatedChapter: '15'
  },
  {
    id: 'ketamine',
    name: 'NMDA Antagonists (Ketamine / Esketamine)',
    category: 'Rapid-Acting Agents',
    mechanism: 'Block NMDA glutamate receptors on inhibitory interneurons, sparking a surge of AMPA signaling and rapid synaptic growth.',
    primaryUses: 'Supervised clinical care for severe treatment-resistant depression and acute suicidal ideation.',
    tradeoffs: 'Transient dissociation during dosing, blood-pressure spikes, durability requires ongoing structured care.',
    relatedChapter: '15'
  },
  {
    id: 'psychedelics-trial',
    name: 'Classic Serotonergic Psychedelics (Clinical Research)',
    category: 'Investigational',
    mechanism: 'Agonism at cortical 5-HT2A receptors relaxing rigid high-level predictive priors and temporarily opening plasticity windows.',
    primaryUses: 'Ongoing clinical trials for depression, end-of-life distress, and substance-use disorders alongside psychotherapy.',
    tradeoffs: 'Functional unblinding complicates trial interpretation; psychological vulnerability requires rigorous screening and support.',
    relatedChapter: '15'
  },
  {
    id: 'anticonvulsant-ms',
    name: 'Anticonvulsant Mood Stabilizers (Lamotrigine, Valproate)',
    category: 'Mood Stabilizer',
    mechanism: 'Modulate voltage-gated sodium/calcium channels and enhance GABAergic braking while dampening excessive glutamate release.',
    primaryUses: 'Bipolar depression prevention (lamotrigine), acute mania and mixed episodes (valproate, carbamazepine), seizure control.',
    tradeoffs: 'Lamotrigine requires slow titration due to rare severe rash risk; valproate carries metabolic, hepatic, and teratogenic risks.',
    relatedChapter: '15'
  },
  {
    id: 'non-benzo-anx',
    name: 'Non-Benzodiazepine Anxiolytics (Buspirone, Propranolol)',
    category: 'Anxiolytics / Sedatives',
    mechanism: 'Diverse non-GABA-A targets: 5-HT1A partial agonism (buspirone), peripheral beta-adrenergic blockade (propranolol), or H1 antagonism (hydroxyzine).',
    primaryUses: 'Generalized anxiety (buspirone), performance anxiety physical tremor/heart rate (propranolol), short-term acute distress (hydroxyzine).',
    tradeoffs: 'Avoid benzodiazepine tolerance and withdrawal risks; buspirone has delayed onset (2–4 weeks), propranolol lowers blood pressure/heart rate.',
    relatedChapter: '15'
  },
  {
    id: 'sud-meds',
    name: 'Substance Use Medications (Buprenorphine, Naltrexone)',
    category: 'Addiction Pharmacotherapy',
    mechanism: 'Mu-opioid partial agonism (buprenorphine), full agonism (methadone), or antagonism (naltrexone), plus glutamate/GABA balancing (acamprosate) to blunt craving and withdrawal.',
    primaryUses: 'Opioid use disorder maintenance (buprenorphine, methadone) and alcohol or opioid relapse prevention (naltrexone, acamprosate).',
    tradeoffs: 'Substantially lower overdose mortality; naltrexone requires full opioid abstinence beforehand to avoid precipitated withdrawal.',
    relatedChapter: '15'
  },
  {
    id: 'tca-maoi',
    name: 'Older Antidepressants (TCAs & MAOIs)',
    category: 'Antidepressants',
    mechanism: 'TCAs block serotonin/norepinephrine reuptake alongside muscarinic/H1 receptors; MAOIs inhibit monoamine oxidase breakdown across serotonin, norepinephrine, and dopamine.',
    primaryUses: 'Refractory major depression, atypical depression (MAOIs), neuropathic pain and migraine prophylaxis (low-dose TCAs).',
    tradeoffs: 'Effective yet higher side-effect burden: TCA overdose cardiotoxicity/anticholinergic effects; MAOI dietary tyramine hypertensive risk and drug interactions.',
    relatedChapter: '15'
  },
  {
    id: 'sleep-agents',
    name: 'Hypnotics & Sleep–Wake Agents (Z-drugs, DORAs)',
    category: 'Sleep Pharmacotherapy',
    mechanism: 'Z-drugs selectively modulate GABA-A α1 subunits; dual orexin receptor antagonists (DORAs) dampen wake-promoting orexin signaling; melatonin anchors circadian timing.',
    primaryUses: 'Short-term acute insomnia rescue (Z-drugs), chronic insomnia adjuncts (DORAs), circadian phase shifting (low-dose melatonin).',
    tradeoffs: 'Second-line behind CBT-I; Z-drugs carry rebound insomnia, dependence, and complex sleep-behavior risks.',
    relatedChapter: '04'
  }
];

export const EXTRA_SCHOOLS: SchoolOfThought[] = [
  {
    id: 'evolutionary',
    name: 'Evolutionary Psychology',
    era: '1980s–Present',
    corePremise: 'Human cognitive and emotional architecture reflects adaptive trade-offs sculpted across ancestral environments.',
    method: 'Cross-cultural surveys, comparative ethology, game theory, and life-history modeling.',
    keyFigures: 'Leda Cosmides, John Tooby, Robert Trivers',
    legacy: 'Explains mismatch friction, kin altruism, and adaptive origins of threat monitoring.'
  },
  {
    id: 'cultural',
    name: 'Cultural & Sociocultural',
    era: '1930s–Present',
    corePremise: 'Mind develops inextricably through language, norms, tools, and relational scripts embedded in culture.',
    method: 'Ethnography, cross-cultural experiments, longitudinal scaffolding analysis.',
    keyFigures: 'Lev Vygotsky, Hazel Markus, Shinobu Kitayama, Joseph Henrich',
    legacy: 'Challenged WEIRD universality claims and widened psychological science globally.'
  },
  {
    id: 'positive',
    name: 'Positive Psychology',
    era: '1998–Present',
    corePremise: 'Psychological science should investigate flourishing, meaning, strength, and resilience—not only deficit and illness.',
    method: 'Longitudinal well-being cohorts, randomized gratitude/values trials, flow sampling.',
    keyFigures: 'Martin Seligman, Mihaly Csikszentmihalyi, Barbara Fredrickson',
    legacy: 'Formalized hedonic vs. eudaimonic well-being and broadened preventative care.'
  },
  {
    id: 'predictive-processing',
    name: 'Predictive Processing & Computational',
    era: '2000s–Present',
    corePremise: 'The brain is a hierarchical Bayesian prediction engine minimizing surprise across perception, action, and emotion.',
    method: 'Computational psychiatry, Bayesian modeling, EEG/fMRI prediction-error paradigms.',
    keyFigures: 'Karl Friston, Andy Clark, Lisa Feldman Barrett',
    legacy: 'Offers a unifying mathematical language bridging perception, pain, psychosis, and emotion.'
  }
];

export const EXTRA_TIMELINE: HistoricalEvent[] = [
  {
    year: '1905',
    title: 'Binet–Simon Intelligence Scale',
    school: 'Psychometrics',
    figure: 'Alfred Binet & Théodore Simon',
    significance: 'Created the first practical age-normed cognitive battery to identify students needing extra educational support.',
    paradigmShift: 'Launched standardized psychological testing—later repurposed and debated globally.'
  },
  {
    year: '1927',
    title: 'Factor Analysis & General Intelligence',
    school: 'Psychometrics',
    figure: 'Charles Spearman',
    significance: 'Introduced formal statistical modeling of latent abilities (g) and measurement reliability.',
    paradigmShift: 'Launched quantitative psychological measurement.'
  },
  {
    year: '1934',
    title: 'Sociocultural Scaffolding Theory',
    school: 'Cultural / Developmental',
    figure: 'Lev Vygotsky',
    significance: 'Articulated the zone of proximal development and how shared speech internalizes as thought.',
    paradigmShift: 'Placed culture and interaction inside cognitive development.'
  },
  {
    year: '1952',
    title: 'Chlorpromazine & Modern Psychopharmacology',
    school: 'Biological Psychiatry',
    figure: 'Jean Delay & Pierre Deniker',
    significance: 'First antipsychotic medication transformed acute psychiatric hospitalization worldwide.',
    paradigmShift: 'Demonstrated synaptic chemistry directly modulates psychotic symptoms.'
  },
  {
    year: '1953',
    title: 'Discovery of REM Sleep',
    school: 'Sleep Neuroscience',
    figure: 'Eugene Aserinsky & Nathaniel Kleitman',
    significance: 'Identified cyclical rapid-eye-movement phases linked tightly to vivid dreaming and wake-like EEG patterns.',
    paradigmShift: 'Reframed sleep as an active, structured neurobiological cycle.'
  },
  {
    year: '1958',
    title: 'Harlow’s Contact Comfort Study',
    school: 'Developmental Science',
    figure: 'Harry Harlow',
    significance: 'Showed infant primates clung to soft terrycloth surrogates over wire feeders providing milk alone.',
    paradigmShift: 'Overturned food-only attachment theories and highlighted emotional safety.'
  },
  {
    year: '1965',
    title: 'Gate-Control Theory of Pain',
    school: 'Health Psychology',
    figure: 'Ronald Melzack & Patrick Wall',
    significance: 'Showed spinal gating and cortical expectations dynamically regulate physical pain signals.',
    paradigmShift: 'Replaced simple linear tissue-damage models of pain.'
  },
  {
    year: '1970',
    title: 'The Strange Situation Paradigm',
    school: 'Attachment Theory',
    figure: 'Mary Ainsworth & Silvia Bell',
    significance: 'Standardized laboratory observation classifying infant attachment security from reunion behavior.',
    paradigmShift: 'Turned attachment theory into measurable longitudinal science.'
  },
  {
    year: '1977',
    title: 'The Biopsychosocial Model',
    school: 'Clinical Medicine',
    figure: 'George Engel',
    significance: 'Challenged narrow biomedical reductionism by uniting biology, mind, and social ecology.',
    paradigmShift: 'Became the guiding framework of modern behavioral medicine.'
  },
  {
    year: '1979',
    title: 'The Belmont Report',
    school: 'Research Ethics',
    figure: 'National Commission for Protection of Human Subjects',
    significance: 'Codified Respect for Persons, Beneficence, and Justice as core ethical standards for human-subjects research.',
    paradigmShift: 'Anchored modern IRB oversight, informed consent, and risk–benefit review.'
  },
  {
    year: '1984',
    title: 'The Flynn Effect',
    school: 'Psychometrics',
    figure: 'James R. Flynn',
    significance: 'Documented substantial secular rises in standardized IQ test scores across 20th-century cohorts.',
    paradigmShift: 'Proved even high-heritability cognitive scores respond sharply to population environment shifts.'
  },
  {
    year: '1988',
    title: 'Cognitive Load Theory',
    school: 'Educational Psychology',
    figure: 'John Sweller',
    significance: 'Anchored instructional design directly inside finite working-memory capacity.',
    paradigmShift: 'Replaced intuition-led teaching advice with cognitive engineering.'
  },
  {
    year: '1991',
    title: 'Dialectical Behavior Therapy Manual',
    school: 'Clinical Psychology',
    figure: 'Marsha Linehan',
    significance: 'Paired radical acceptance with distress-tolerance and emotion-regulation skills.',
    paradigmShift: 'Transformed outcomes for severe emotional dysregulation.'
  },
  {
    year: '2010',
    title: 'The WEIRD Critique',
    school: 'Cross-Cultural Science',
    figure: 'Joseph Henrich, Steven Heine & Ara Norenzayan',
    significance: 'Demonstrated Western student samples often represent global psychological outliers.',
    paradigmShift: 'Pushed psychology toward global sampling humility.'
  },
  {
    year: '2017',
    title: 'HiTOP Dimensional Classification',
    school: 'Quantitative Clinical',
    figure: 'Roman Kotov, Robert Krueger & Consortium',
    significance: 'Organized psychopathology empirically into continuous hierarchical spectra.',
    paradigmShift: 'Moved clinical science beyond brittle categorical checklists.'
  }
];

export const EXTRA_GLOSSARY: GlossaryEntry[] = [
  { term: 'Aberrant Salience', domain: 'Psychopathology', chapterNumber: '16', definition: 'Excessive motivational or personal significance assigned to neutral or random background stimuli.' },
  { term: 'Allosteric Modulator', domain: 'Neuropharmacology', chapterNumber: '15', definition: 'Compound binding a secondary receptor site to adjust how strongly the natural neurotransmitter acts.' },
  { term: 'Anhedonia', domain: 'Psychopathology', chapterNumber: '16', definition: 'Diminished capacity to anticipate, pursue, or experience pleasure from previously rewarding activities.' },
  { term: 'Attention Restoration Theory', domain: 'Environment', chapterNumber: '23', definition: 'Model showing gentle natural patterns replenish depleted executive attention via soft fascination.' },
  { term: 'Bayesian Inference', domain: 'Psychometrics', chapterNumber: '13', definition: 'Statistical framework updating prior probability beliefs logically as new empirical evidence arrives.' },
  { term: 'Blindsight', domain: 'Neuropsychology', chapterNumber: '15', definition: 'Subcortical tracking of visual motion or location despite conscious blindness from cortical lesion.' },
  { term: 'Broca’s Aphasia', domain: 'Neuropsychology', chapterNumber: '15', definition: 'Non-fluent, effortful speech production with relatively spared comprehension following left frontal damage.' },
  { term: 'Burnout', domain: 'Workplace', chapterNumber: '19', definition: 'Occupational syndrome of exhaustion, cynicism, and reduced efficacy driven by chronic workplace mismatch.' },
  { term: 'CBT-I', domain: 'Health', chapterNumber: '20', definition: 'First-line behavioral treatment for chronic insomnia targeting sleep efficiency and bedroom conditioning.' },
  { term: 'Cognitive Load Theory', domain: 'Education', chapterNumber: '22', definition: 'Instructional framework optimizing learning around working memory’s tight capacity constraints.' },
  { term: 'COM-B Model', domain: 'Health', chapterNumber: '20', definition: 'Behavior-change model linking Capability, Opportunity, and Motivation as necessary drivers of action.' },
  { term: 'Construct Validity', domain: 'Psychometrics', chapterNumber: '13', definition: 'Extent to which a psychological instrument genuinely measures its intended abstract construct.' },
  { term: 'Cronbach’s Alpha', domain: 'Psychometrics', chapterNumber: '13', definition: 'Classic index measuring internal consistency across items intended to tap one latent factor.' },
  { term: 'Cultural Tightness', domain: 'Culture', chapterNumber: '18', definition: 'Strength of social norms and intolerance of deviance within a society or organization.' },
  { term: 'Desirable Difficulty', domain: 'Education', chapterNumber: '22', definition: 'Productive learning friction—like spacing or self-testing—that slows practice while deepening durability.' },
  { term: 'Dual Coding', domain: 'Education', chapterNumber: '22', definition: 'Combining concise verbal explanations with structured spatial diagrams to reinforce encoding.' },
  { term: 'Emic vs. Etic', domain: 'Culture', chapterNumber: '18', definition: 'Distinction between insider culturally specific understanding (emic) and cross-cultural universal models (etic).' },
  { term: 'Eudaimonic Well-Being', domain: 'Meaning', chapterNumber: '24', definition: 'Flourishing grounded in purpose, virtue, authentic growth, and contribution rather than mere pleasure.' },
  { term: 'Evolutionary Mismatch', domain: 'Evolution', chapterNumber: '14', definition: 'Friction arising when ancient adapted mechanisms operate inside radically altered modern environments.' },
  { term: 'Explicit Monitoring', domain: 'Performance', chapterNumber: '24', definition: 'Conscious anxiety-driven micromanagement of automated motor skills causing choking under pressure.' },
  { term: 'Factor Analysis', domain: 'Psychometrics', chapterNumber: '13', definition: 'Statistical technique reducing large clusters of correlated variables into fewer latent dimensions.' },
  { term: 'Gate-Control Theory', domain: 'Health', chapterNumber: '20', definition: 'Model showing spinal and cortical mechanisms amplify or dampen incoming pain signals.' },
  { term: 'Goal-Setting Theory', domain: 'Workplace', chapterNumber: '19', definition: 'Finding that specific, challenging goals paired with feedback raise persistence over vague targets.' },
  { term: 'Gricean Maxims', domain: 'Language', chapterNumber: '17', definition: 'Conversational norms (quantity, quality, relation, manner) enabling listeners to infer implied intent.' },
  { term: 'Hedonic Adaptation', domain: 'Meaning', chapterNumber: '24', definition: 'Tendency for emotional reactions to new highs or lows to drift gradually back toward baseline.' },
  { term: 'Hemispatial Neglect', domain: 'Neuropsychology', chapterNumber: '15', definition: 'Loss of conscious awareness for one half of space, typically following right parietal stroke.' },
  { term: 'Heritability (h²)', domain: 'Genetics', chapterNumber: '14', definition: 'Proportion of observed population variance in a trait statistically attributable to genetic differences.' },
  { term: 'HiTOP', domain: 'Psychopathology', chapterNumber: '16', definition: 'Empirical hierarchical taxonomy organizing mental health into continuous dimensional spectra.' },
  { term: 'HPA Axis', domain: 'Health', chapterNumber: '20', definition: 'Hypothalamic–pituitary–adrenal neuroendocrine cascade coordinating cortisol release under stress.' },
  { term: 'Idioms of Distress', domain: 'Culture', chapterNumber: '18', definition: 'Culturally patterned ways people communicate, embody, and interpret psychological suffering.' },
  { term: 'Inclusive Fitness', domain: 'Evolution', chapterNumber: '14', definition: 'Sum of an organism’s direct reproductive success plus effects on genetically related kin.' },
  { term: 'Interleaving', domain: 'Education', chapterNumber: '22', definition: 'Alternating distinct problem categories during practice to sharpen contextual discrimination.' },
  { term: 'Item Response Theory', domain: 'Psychometrics', chapterNumber: '13', definition: 'Modern psychometric modeling tying item difficulty and discrimination directly to latent ability.' },
  { term: 'Moral Foundations', domain: 'Moral', chapterNumber: '21', definition: 'Pluralistic intuitive moral domains including care, fairness, loyalty, authority, and sanctity.' },
  { term: 'Nocebo Effect', domain: 'Health', chapterNumber: '20', definition: 'Measurable worsening of physical symptoms triggered by negative expectations.' },
  { term: 'Parasocial Relationship', domain: 'Media', chapterNumber: '23', definition: 'One-sided emotional attachment directed toward public figures, creators, or fictional characters.' },
  { term: 'PEACE Model', domain: 'Forensic', chapterNumber: '21', definition: 'Non-coercive investigative interviewing standard designed to elicit accurate accounts without false confessions.' },
  { term: 'Perceptual Narrowing', domain: 'Language', chapterNumber: '17', definition: 'Developmental tuning between 6 and 12 months that sharpens native sound contrasts while pruning unused ones.' },
  { term: 'Pharmacodynamics', domain: 'Neuropharmacology', chapterNumber: '15', definition: 'Study of the biochemical and physiological mechanisms by which a drug acts on target receptors.' },
  { term: 'Polygenic Score', domain: 'Genetics', chapterNumber: '14', definition: 'Aggregated probabilistic index summing small effects across thousands of genetic variants.' },
  { term: 'Prosopagnosia', domain: 'Neuropsychology', chapterNumber: '15', definition: 'Selective impairment in consciously recognizing familiar faces despite intact visual acuity.' },
  { term: 'Proxemics', domain: 'Environment', chapterNumber: '23', definition: 'Study of culturally patterned interpersonal distance zones regulating comfort and threat.' },
  { term: 'Psychological Safety', domain: 'Workplace', chapterNumber: '19', definition: 'Shared team confidence that candor, questions, and admitted mistakes will not trigger retaliation.' },
  { term: 'Quiet Eye', domain: 'Performance', chapterNumber: '24', definition: 'Steady final visual fixation held on a target before executing a precision motor action under pressure.' },
  { term: 'Reciprocal Altruism', domain: 'Evolution', chapterNumber: '14', definition: 'Mutual cooperation sustained across repeated encounters through reputation and deferred payback.' },
  { term: 'Statistical Power', domain: 'Psychometrics', chapterNumber: '13', definition: 'Probability ($1 - \\beta$) that a study detects a genuine effect of a specified size when it exists.' },
  { term: 'Terror Management', domain: 'Meaning', chapterNumber: '24', definition: 'Theory proposing mortality reminders fortify attachment to cultural worldviews and symbolic meaning.' },
  { term: 'WEIRD Bias', domain: 'Culture', chapterNumber: '18', definition: 'Over-reliance on Western, Educated, Industrialized, Rich, and Democratic samples treated as human defaults.' },
  { term: 'Wernicke’s Aphasia', domain: 'Neuropsychology', chapterNumber: '15', definition: 'Fluent yet semantically impaired speech paired with poor comprehension after left temporal injury.' },
  { term: 'Belmont Report', domain: 'Foundations', chapterNumber: '01', definition: '1979 ethical framework establishing Respect for Persons, Beneficence, and Justice in human-subjects research.' },
  { term: 'Community Psychology', domain: 'Health', chapterNumber: '20', definition: 'Branch targeting structural social determinants and primary, secondary, and tertiary prevention across communities.' },
  { term: 'Dual Process Model of Bereavement', domain: 'Development', chapterNumber: '09', definition: 'Grief framework describing healthy oscillation between loss-oriented feeling and restoration-oriented adaptation.' },
  { term: 'Flynn Effect', domain: 'Cognition', chapterNumber: '07', definition: 'Sustained 20th-century rise in average standardized IQ scores attributed to education, nutrition, and cognitive complexity.' },
  { term: 'Human Factors', domain: 'Workplace', chapterNumber: '19', definition: 'Applied discipline designing tools, interfaces, and workflows around human perceptual and attentional limits.' },
  { term: 'Narcolepsy', domain: 'Consciousness', chapterNumber: '04', definition: 'Sleep–wake disorder linked to hypothalamic orexin loss, causing sudden daytime sleep intrusions and sometimes cataplexy.' },
  { term: 'Opponent-Process Theory', domain: 'Perception', chapterNumber: '03', definition: 'Visual model explaining color processing through antagonistic red–green, blue–yellow, and black–white neural channels.' },
  { term: 'Prolonged Grief Disorder', domain: 'Development', chapterNumber: '09', definition: 'Persistent, functionally impairing grief marked by intense yearning long after bereavement beyond cultural norms.' },
  { term: 'Sleep Apnea', domain: 'Consciousness', chapterNumber: '04', definition: 'Disorder involving repeated nocturnal airway collapse that fragments restorative sleep and lowers blood oxygen.' },
  { term: 'Somatic Symptom Disorder', domain: 'Health', chapterNumber: '20', definition: 'Condition where distressing physical symptoms pair with disproportionate, persistent health-related worry and scanning.' },
  { term: 'Teratogen', domain: 'Development', chapterNumber: '09', definition: 'Environmental agent—such as alcohol, infection, or toxicant—capable of disrupting prenatal development during sensitive periods.' },
  { term: 'Theory of Mind', domain: 'Development', chapterNumber: '09', definition: 'Cognitive capacity to attribute independent beliefs, desires, and false assumptions to other minds.' },
  { term: 'Trichromatic Theory', domain: 'Perception', chapterNumber: '03', definition: 'Retinal color-vision model based on three cone receptor types tuned to short, medium, and long wavelengths.' },
  { term: 'WAIS', domain: 'Cognition', chapterNumber: '07', definition: 'Wechsler Adult Intelligence Scale—widely used standardized battery measuring verbal, visuospatial, reasoning, memory, and speed indices.' },
  { term: 'Delirium', domain: 'Psychopathology', chapterNumber: '15', definition: 'Acute, fluctuating confusional state with impaired attention driven by reversible medical or neurochemical triggers.' },
  { term: 'ECT', domain: 'Clinical', chapterNumber: '12', definition: 'Electroconvulsive therapy—high-efficacy acute neuromodulation for severe, catatonic, or refractory depression.' },
  { term: 'Encoding Specificity', domain: 'Memory', chapterNumber: '06', definition: 'Principle that memory retrieval peaks when present context or internal state mirrors original encoding cues.' },
  { term: 'Functional Fixedness', domain: 'Cognition', chapterNumber: '07', definition: 'Cognitive block preventing someone from seeing a familiar object used outside its habitual purpose.' },
  { term: 'HEXACO Model', domain: 'Personality', chapterNumber: '10', definition: 'Six-dimension personality taxonomy extending the Big Five with Honesty–Humility.' },
  { term: 'Long-Term Potentiation (LTP)', domain: 'Neurobiology', chapterNumber: '02', definition: 'Persistent strengthening of synaptic transmission following repeated co-activation—cellular basis of learning.' },
  { term: 'Mediation vs. Moderation', domain: 'Psychometrics', chapterNumber: '13', definition: 'A mediator explains how X produces Y; a moderator alters the strength or direction of X’s effect on Y.' },
  { term: 'Minority Stress Model', domain: 'Health', chapterNumber: '20', definition: 'Framework linking chronic distal discrimination and proximal vigilance to elevated physiological and mental health load.' },
  { term: 'p-hacking', domain: 'Foundations', chapterNumber: '01', definition: 'Flexible data-analysis choices pursued until results cross $p < 0.05$, inflating false-positive discoveries.' },
  { term: 'Parasympathetic Nervous System', domain: 'Neurobiology', chapterNumber: '02', definition: 'Autonomic branch restoring calm homeostasis—slowing heart rate and aiding digestion after acute threat.' },
  { term: 'Partial Reinforcement Effect', domain: 'Learning', chapterNumber: '05', definition: 'Phenomenon where intermittently rewarded behaviors resist extinction far longer than continuously rewarded ones.' },
  { term: 'Serial Position Effect', domain: 'Memory', chapterNumber: '06', definition: 'Tendency to recall the start (primacy) and end (recency) of a list better than middle items.' },
  { term: 'Socioemotional Selectivity', domain: 'Development', chapterNumber: '09', definition: 'Lifespan shift where narrowing time horizons lead older adults to prioritize emotionally meaningful relationships.' },
  { term: 'Tarasoff Duty', domain: 'Clinical', chapterNumber: '12', definition: 'Legal exception requiring clinicians to breach confidentiality to warn or protect against imminent serious harm.' }
];

export const EXTRA_QUIZ: QuizQuestion[] = [
  {
    id: 'q15',
    chapterNumber: '13',
    domain: 'Psychometrics',
    prompt: 'A personality questionnaire produces virtually identical scores when retaken monthly, yet fails to predict any real-world behavior it claims to measure. It is:',
    options: [
      'Valid but unreliable',
      'Reliable but invalid',
      'Both valid and statistically powerful',
      'Neither reliable nor ordinal'
    ],
    correctIndex: 1,
    explanation: 'Consistency over time establishes reliability, yet without measuring the true target construct, validity remains absent.'
  },
  {
    id: 'q16',
    chapterNumber: '13',
    domain: 'Psychometrics',
    prompt: 'What happens when a research field relies heavily on small, underpowered studies while publishing mostly $p < 0.05$ results?',
    options: [
      'Published effect sizes systematically shrink toward zero.',
      'True subtle effects are routinely missed and published "wins" exaggerate effect size.',
      'Reliability automatically reaches 1.0.',
      'Type I errors disappear.'
    ],
    correctIndex: 1,
    explanation: 'Low statistical power creates the winner’s curse—only unusually lucky inflated fluctuations clear the significance threshold.'
  },
  {
    id: 'q17',
    chapterNumber: '14',
    domain: 'Genetics',
    prompt: 'If adult height has a heritability of roughly 80% in a given population, what does that figure mean?',
    options: [
      '80% of your individual centimeters come strictly from DNA and 20% from diet.',
      '80% of observed variance between people in that population relates statistically to genetic differences.',
      'Environmental nutrition changes can never shift average population height.',
      'A single gene controls four-fifths of human stature.'
    ],
    correctIndex: 1,
    explanation: 'Heritability quantifies population-level variance inside a specific environment, never fixed individual percentages.'
  },
  {
    id: 'q18',
    chapterNumber: '18',
    domain: 'Culture',
    prompt: 'Why is the Müller-Lyer arrow illusion far weaker in several non-industrialized communities than in urban Western samples?',
    options: [
      'Non-industrialized groups lack retinal rods.',
      'Carpentered rectangular architecture trains urban depth cues that misinterpret arrow fins.',
      'Urban lighting alters basic optic nerve speed.',
      'Visual perception is purely linguistic.'
    ],
    correctIndex: 1,
    explanation: 'Regular exposure to sharp indoor corners conditions depth heuristics that subtly distort perceived line length.'
  },
  {
    id: 'q19',
    chapterNumber: '15',
    domain: 'Neuropharmacology',
    prompt: 'Why do SSRIs elevate synaptic serotonin within hours yet typically take 3–6 weeks to produce noticeable clinical mood relief?',
    options: [
      'The molecules require a month to cross the skull.',
      'Therapeutic benefit tracks downstream receptor recalibration, neuroplasticity, and shifted emotional processing.',
      'Liver enzymes neutralize all initial doses completely.',
      'Placebo effects prevent early onset.'
    ],
    correctIndex: 1,
    explanation: 'Long-term adaptation of neural circuits and affective bias—not instant neurotransmitter flooding—drives recovery.'
  },
  {
    id: 'q20',
    chapterNumber: '15',
    domain: 'Neuropsychology',
    prompt: 'A stroke survivor produces smooth, grammatically rhythmic sentences packed with invented words while struggling sharply to understand simple questions. Which syndrome fits best?',
    options: [
      'Broca’s aphasia',
      'Wernicke’s aphasia',
      'Prosopagnosia',
      'Blindsight'
    ],
    correctIndex: 1,
    explanation: 'Superior left temporal injury (Wernicke’s area) disrupts semantic comprehension while sparing motor fluency.'
  },
  {
    id: 'q21',
    chapterNumber: '16',
    domain: 'Psychopathology',
    prompt: 'What key limitation of categorical diagnostic manuals (DSM/ICD) motivated the HiTOP dimensional taxonomy?',
    options: [
      'Categorical labels ignore biology entirely.',
      'Heavy comorbidity, arbitrary symptom thresholds, and vast heterogeneity within identical labels.',
      'Dimensional spectra prohibit psychological therapy.',
      'Symptoms never vary in severity.'
    ],
    correctIndex: 1,
    explanation: 'Continuous empirical spectra reflect how overlapping human distress clusters in nature far more faithfully than binary cutoffs.'
  },
  {
    id: 'q22',
    chapterNumber: '17',
    domain: 'Language',
    prompt: 'Decades of experimental deception research show which cue performs best for detecting lying?',
    options: [
      'Looking up and to the left while speaking',
      'Increased hand fidgeting',
      'Checking verifiable details and cognitive load under open unanticipated questions',
      'Prolonged direct eye contact'
    ],
    correctIndex: 2,
    explanation: 'Body-language folklore consistently fails validation; structured interviewing reveals gaps in fabricated narratives.'
  },
  {
    id: 'q23',
    chapterNumber: '19',
    domain: 'Workplace',
    prompt: 'Which hiring tool consistently achieves higher predictive validity for actual job performance?',
    options: [
      'Unstructured informal rapport chats',
      'Structured behavioral interviews scored against anchored rubrics plus realistic work samples',
      'Years of prior title tenure alone',
      'Graphology (handwriting style)'
    ],
    correctIndex: 1,
    explanation: 'Standardized rubric scoring suppresses halo effects and affinity bias while testing relevant behavior directly.'
  },
  {
    id: 'q24',
    chapterNumber: '20',
    domain: 'Health',
    prompt: 'According to Gate-Control and predictive pain models, why does catastrophizing fear intensify chronic pain?',
    options: [
      'Worry permanently fractures spinal vertebrae.',
      'Top-down cortical threat anticipation widens neural pain gating and amplifies nociceptive signals.',
      'Pain operates purely below the neck.',
      'Placebo mechanisms only work on fractures.'
    ],
    correctIndex: 1,
    explanation: 'Descending brain pathways actively modulate spinal transmission—meaning expectation alters genuine physiological pain.'
  },
  {
    id: 'q25',
    chapterNumber: '21',
    domain: 'Forensic',
    prompt: 'Which procedural reform reduces false eyewitness identifications without lowering correct hits as sharply as simultaneous lineups?',
    options: [
      'Encouraging witnesses to pick whichever face looks closest',
      'Double-blind sequential lineups with neutral pre-lineup instructions',
      'Waiting six months before showing photos',
      'Having the lead detective nod slightly when uncertain'
    ],
    correctIndex: 1,
    explanation: 'Blinding administrators removes subtle reinforcement cues while warning the culprit may be absent curbs relative guessing.'
  },
  {
    id: 'q26',
    chapterNumber: '22',
    domain: 'Education',
    prompt: 'According to Cognitive Load Theory, why do worked examples outperform open-ended discovery for absolute novices?',
    options: [
      'Novices lack long-term schemas, so unguided search floods working memory with extraneous load.',
      'Discovery prevents brain plasticity entirely.',
      'Memorizing fixed answers guarantees transfer across domains.',
      'Visual learning styles prohibit exploration.'
    ],
    correctIndex: 0,
    explanation: 'Seeing solved steps builds foundational schema cleanly before gradually fading scaffolding as expertise matures.'
  },
  {
    id: 'q27',
    chapterNumber: '23',
    domain: 'Media',
    prompt: 'Which pattern of social media use correlates most consistently with lower mood across longitudinal studies?',
    options: [
      'Active reciprocal messaging with close friends',
      'Passive endless scrolling inviting upward social comparison',
      'Coordinating real-world hobby gatherings',
      'Setting scheduled stopping cues'
    ],
    correctIndex: 1,
    explanation: 'Passive exposure to curated highlights lacks relational payoff while driving frictionless social comparison.'
  },
  {
    id: 'q28',
    chapterNumber: '24',
    domain: 'Performance',
    prompt: 'According to explicit monitoring theory, why do skilled performers occasionally choke on simple routines under high stakes?',
    options: [
      'Muscle strength drops instantly by half.',
      'Anxiety redirects conscious prefrontal control into micromanaging automated procedural movements.',
      'Procedural memory erases during competition.',
      'Quiet eye fixation disrupts timing.'
    ],
    correctIndex: 1,
    explanation: 'Interrupting fluent unconscious motor timing with step-by-step conscious scrutiny fractures execution.'
  },
  {
    id: 'q29',
    chapterNumber: '01',
    domain: 'Foundations',
    prompt: 'Which three core ethical principles were established by the 1979 Belmont Report to guide research with human participants?',
    options: [
      'Reliability, Validity, and Statistical Power',
      'Respect for Persons, Beneficence, and Justice',
      'Falsifiability, Replication, and Pre-registration',
      'Autonomy, Competence, and Relatedness'
    ],
    correctIndex: 1,
    explanation: 'The Belmont Report anchors IRB oversight around informed consent (Respect for Persons), risk–benefit minimization (Beneficence), and fair selection (Justice).'
  },
  {
    id: 'q30',
    chapterNumber: '03',
    domain: 'Perception',
    prompt: 'After staring at a bright green square for 30 seconds and glancing at a blank white wall, you see a faint red square. Which theory explains this negative afterimage?',
    options: [
      'Place theory of pitch perception',
      'Opponent-process theory of color vision',
      'Signal detection criterion shift',
      'Weber’s law of proportionality'
    ],
    correctIndex: 1,
    explanation: 'Post-retinal opponent channels (red–green, blue–yellow) rebound in the complementary direction after prolonged fatigue of one pole.'
  },
  {
    id: 'q31',
    chapterNumber: '09',
    domain: 'Development',
    prompt: 'In the classic Sally–Anne false-belief task, a child who correctly predicts Sally will look in the basket where she originally placed her marble is demonstrating:',
    options: [
      'Inattentional blindness',
      'Theory of Mind',
      'Semantic priming',
      'Sensorimotor egocentrism'
    ],
    correctIndex: 1,
    explanation: 'Recognizing that another person holds a belief different from objective reality—and from one’s own knowledge—marks Theory of Mind.'
  },
  {
    id: 'q32',
    chapterNumber: '19',
    domain: 'Workplace',
    prompt: 'In human factors error taxonomy, accidentally clicking "Delete" instead of the adjacent "Archive" button during a routine workflow is classified as a:',
    options: [
      'Mistake (flawed mental model)',
      'Slip (execution error on a correct intention)',
      'Confirmation bias',
      'Fundamental attribution error'
    ],
    correctIndex: 1,
    explanation: 'Slips occur when the intended plan is right but execution misfires—often solved through spacing, confirmation cues, and undo safeguards.'
  },
  {
    id: 'q33',
    chapterNumber: '02',
    domain: 'Neurobiology',
    prompt: 'Which brain imaging or stimulation method provides millisecond temporal precision for tracking rapid electrical rhythms yet relatively coarse spatial localization?',
    options: [
      'fMRI',
      'EEG',
      'PET',
      'Structural MRI'
    ],
    correctIndex: 1,
    explanation: 'Electroencephalography (EEG) records postsynaptic scalp potentials in milliseconds, whereas fMRI tracks slower blood-oxygenation shifts with sharp spatial detail.'
  },
  {
    id: 'q34',
    chapterNumber: '06',
    domain: 'Memory',
    prompt: 'A patient who suffers bilateral medial temporal injury can still recall childhood memories cleanly and learn new mirror-tracing skills, yet cannot form any new declarative memories of yesterday’s events. This pattern indicates:',
    options: [
      'Pure retrograde amnesia',
      'Anterograde amnesia sparing procedural memory',
      'Delirium from transient hypoxia',
      'Encoding specificity failure'
    ],
    correctIndex: 1,
    explanation: 'As famously shown in patient H.M., hippocampal injury blocks consolidation of new explicit memories while leaving implicit motor skill learning intact.'
  },
  {
    id: 'q35',
    chapterNumber: '13',
    domain: 'Psychometrics',
    prompt: 'A study reports that sleep duration lowers stress specifically by reducing next-day amygdala reactivity. In causal modeling, amygdala reactivity is acting as a:',
    options: [
      'Moderator',
      'Mediator',
      'Confounding variable',
      'Type I error'
    ],
    correctIndex: 1,
    explanation: 'A mediator sits on the causal pathway (X → M → Y) explaining how an effect occurs; a moderator changes the strength or direction of the relationship.'
  },
  {
    id: 'q36',
    chapterNumber: '15',
    domain: 'Psychopathology',
    prompt: 'Which clinical feature most sharply distinguishes delirium from major neurocognitive disorder (such as Alzheimer’s dementia)?',
    options: [
      'Delirium unfolds rapidly over hours to days with fluctuating attention and is often reversible.',
      'Delirium progresses slowly across years without affecting attention.',
      'Dementia exclusively affects adults under age 30.',
      'Delirium never involves underlying medical or medication triggers.'
    ],
    correctIndex: 0,
    explanation: 'Acute onset, fluctuating alertness/attention, and reversible physiological triggers define delirium, contrasting with dementia’s gradual progressive course.'
  }
];
