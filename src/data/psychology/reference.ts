import {
  CLINICAL_CONDITIONS,
  DRUG_CLASSES,
  EXTRA_BIASES,
  EXTRA_GLOSSARY,
  EXTRA_QUIZ,
  EXTRA_SCHOOLS,
  EXTRA_TIMELINE,
} from './expandedReference';
import type { BiasEntry, GlossaryEntry, HistoricalEvent, QuizQuestion, SchoolOfThought } from '../types';

export { CLINICAL_CONDITIONS, DRUG_CLASSES };

export const BIAS_ENTRIES: BiasEntry[] = [
  {
    id: 'confirmation',
    name: 'Confirmation Bias',
    category: 'Judgment',
    summary: 'Favoring information that aligns with pre-existing beliefs while scrutinizing contradictory evidence harshly.',
    mechanism: 'Selective search, biased interpretation of ambiguous clues, and asymmetric memory retrieval protect cognitive fluency and identity.',
    example: 'Reading only commentary that reinforces a political stance while dismissing opposing studies as flawed without reading methods.',
    countermeasure: 'Steel-man the strongest rival explanation and explicitly write down what evidence would force you to update your view.',
    relatedChapter: '07'
  },
  {
    id: 'fundamental-attribution',
    name: 'Fundamental Attribution Error',
    category: 'Social',
    summary: 'Over-attributing other people’s behavior to stable character flaws while overlooking situational constraints.',
    mechanism: 'Observers visually focus on the actor rather than invisible background pressures, causing fast dispositional conclusions.',
    example: 'Assuming a distracted driver is inherently reckless while attributing your own missed turn to heavy traffic and stress.',
    countermeasure: 'Pause to list at least two plausible environmental reasons before assigning a personality label.',
    relatedChapter: '11'
  },
  {
    id: 'availability',
    name: 'Availability Heuristic',
    category: 'Judgment',
    summary: 'Estimating how likely or frequent an event is by how effortlessly vivid examples come to mind.',
    mechanism: 'Emotional salience and recent media coverage inflate mental retrievability far beyond actual statistical base rates.',
    example: 'Fearing commercial air travel far more than daily highway commuting immediately after seeing dramatic news coverage.',
    countermeasure: 'Replace remembered anecdotes with verified base-rate statistics per unit of exposure.',
    relatedChapter: '07'
  },
  {
    id: 'anchoring',
    name: 'Anchoring & Adjustment',
    category: 'Judgment',
    summary: 'Allowing an initial arbitrary number or frame to pull subsequent numerical estimates toward itself.',
    mechanism: 'System 2 begins from the given starting value and typically stops adjusting as soon as it reaches a plausible boundary.',
    example: 'Viewing a discounted item priced at $299 (crossed out from $600) as a bargain regardless of its actual utility.',
    countermeasure: 'Generate an independent estimate before inspecting proposed prices, offers, or baseline targets.',
    relatedChapter: '07'
  },
  {
    id: 'loss-aversion',
    name: 'Loss Aversion',
    category: 'Judgment',
    summary: 'Experiencing the psychological pain of a loss roughly twice as strongly as the pleasure of an equal gain.',
    mechanism: 'Asymmetric valuation curve in prospect theory steepens sharply below the subjective reference point.',
    example: 'Refusing to sell a declining investment simply to avoid making the paper loss "real."',
    countermeasure: 'Reframe choices from a clean slate: if you did not already hold this position, would you enter it today?',
    relatedChapter: '07'
  },
  {
    id: 'sunk-cost',
    name: 'Sunk-Cost Fallacy',
    category: 'Reasoning',
    summary: 'Continuing an unproductive course of action because prior time, money, or effort cannot be recovered.',
    mechanism: 'Loss aversion merges with desires to avoid seeming wasteful or inconsistent to oneself and others.',
    example: 'Finishing a miserable movie or persisting inside a failing project solely because of hours already invested.',
    countermeasure: 'Evaluate exclusively future marginal costs against future expected benefits.',
    relatedChapter: '07'
  },
  {
    id: 'dunning-kruger',
    name: 'Dunning–Kruger Pattern',
    category: 'Judgment',
    summary: 'Overestimating competence on unfamiliar tasks because lacking skill also limits the ability to detect errors.',
    mechanism: 'Metacognitive monitoring depends on the same domain knowledge required to perform the task accurately.',
    example: 'Feeling completely ready to negotiate a complex contract after reading a single summary article.',
    countermeasure: 'Calibrate confidence through objective external testing and structured feedback from domain practitioners.',
    relatedChapter: '07'
  },
  {
    id: 'hindsight',
    name: 'Hindsight Bias',
    category: 'Memory',
    summary: 'Believing after an outcome unfolds that it was obvious and predictable all along.',
    mechanism: 'Knowing the final outcome silently updates reconstructed memory traces of what felt uncertain beforehand.',
    example: 'Declaring a surprise market reversal "inevitable" even though forecasts were split evenly the previous week.',
    countermeasure: 'Keep timestamped prediction logs with explicit probability estimates before outcomes occur.',
    relatedChapter: '06'
  },
  {
    id: 'misinformation',
    name: 'Misinformation Effect',
    category: 'Memory',
    summary: 'Incorporating inaccurate post-event details directly into one’s memory of an earlier experience.',
    mechanism: 'Memory reconsolidation leaves retrieved traces malleable, allowing suggestive wording to overwrite original details.',
    example: 'Remembering broken glass at a minor intersection collision after hearing a question phrased with the word "smashed."',
    countermeasure: 'Record factual details immediately and rely on neutral, open-ended questions when debriefing events.',
    relatedChapter: '06'
  },
  {
    id: 'spotlight',
    name: 'Spotlight Effect',
    category: 'Social',
    summary: 'Overestimating how closely other people notice, scrutinize, and remember our appearance or minor mistakes.',
    mechanism: 'Egocentric anchoring starts from vivid self-awareness and adjusts insufficiently for others’ self-focused attention.',
    example: 'Feeling convinced an entire room noticed a brief stumble or coffee stain that almost nobody registered.',
    countermeasure: 'Recall how little detail you noticed about strangers’ outfits or phrasing during the same day.',
    relatedChapter: '11'
  },
  {
    id: 'projection',
    name: 'Projection',
    category: 'Defense Mechanism',
    summary: 'Attributing one’s own unacceptable impulses, fears, or motives onto another person.',
    mechanism: 'Redirecting threatening self-knowledge outward shields conscious self-image from acute internal conflict.',
    example: 'Accusing a colleague of harboring hostility when you yourself feel quiet resentment toward them.',
    countermeasure: 'When an emotional reaction feels unusually intense toward another’s motive, inspect your own unspoken tension.',
    relatedChapter: '10'
  },
  {
    id: 'rationalization',
    name: 'Rationalization',
    category: 'Defense Mechanism',
    summary: 'Constructing plausible, socially acceptable excuses to justify actions driven by less flattering motives.',
    mechanism: 'Post-hoc narrative generation resolves cognitive dissonance while preserving moral self-regard.',
    example: 'Claiming you avoided a difficult conversation "to protect their feelings" rather than to dodge discomfort.',
    countermeasure: 'Distinguish between the story you would tell an audience and the raw private incentive underneath.',
    relatedChapter: '10'
  },
  {
    id: 'sublimation',
    name: 'Sublimation',
    category: 'Defense Mechanism',
    summary: 'Channeling raw, frustrated, or uncomfortable drives into constructive, creative, or socially valued pursuits.',
    mechanism: 'Mature psychological transformation converts intense emotional energy into focused expression without harm.',
    example: 'Pouring unresolved anger or restlessness into disciplined athletic training, writing, or advocacy.',
    countermeasure: 'Recognized as an adaptive mechanism—notice when energy can be directed intentionally into meaningful craft.',
    relatedChapter: '10'
  },
  {
    id: 'reaction-formation',
    name: 'Reaction Formation',
    category: 'Defense Mechanism',
    summary: 'Masking an anxiety-provoking impulse by expressing its exaggerated opposite in outward behavior.',
    mechanism: 'Overcompensating publicly keeps taboo or vulnerable feelings distant from conscious acknowledgement.',
    example: 'Displaying flamboyant hostility toward an interest or trait that privately triggers personal insecurity.',
    countermeasure: 'Look for rigid, disproportionate emotional certainty as a cue to explore mixed feelings privately.',
    relatedChapter: '10'
  },
  {
    id: 'bystander-apathy',
    name: 'Diffusion of Responsibility',
    category: 'Social',
    summary: 'Decreased individual sense of urgency to act when more observers are present.',
    mechanism: 'Ambiguity and shared accountability let each witness assume someone else is better suited to intervene.',
    example: 'Multiple commuters passing a fallen pedestrian while no single person pauses to check for injury.',
    countermeasure: 'In emergencies, point directly to one specific person and assign one clear action.',
    relatedChapter: '11'
  },
  {
    id: 'halo-effect',
    name: 'Halo Effect',
    category: 'Social',
    summary: 'Allowing a single positive trait—such as polish or articulateness—to inflate ratings across unrelated domains.',
    mechanism: 'Global affective impressions spill across evaluative dimensions to maintain simple coherent judgments.',
    example: 'Assuming a charismatic speaker also possesses deep technical rigor despite limited supporting evidence.',
    countermeasure: 'Score distinct evaluation criteria separately and blindly before forming an overall impression.',
    relatedChapter: '11'
  },
  {
    id: 'survivorship',
    name: 'Survivorship Bias',
    category: 'Reasoning',
    summary: 'Drawing conclusions solely from visible winners while ignoring the silent graveyard of identical failures.',
    mechanism: 'Selection filters eliminate failed cases from observation, exaggerating the reliability of risky strategies.',
    example: 'Copying routines of billionaire founders without studying the thousands who used the same habits and failed.',
    countermeasure: 'Explicitly ask: who attempted this exact strategy and disappeared from view?',
    relatedChapter: '01'
  },
  {
    id: 'base-rate',
    name: 'Base-Rate Neglect',
    category: 'Reasoning',
    summary: 'Ignoring underlying population probabilities in favor of vivid case-specific descriptions.',
    mechanism: 'Representativeness substitutes similarity ("sounds like X") for Bayesian multiplication of prior odds.',
    example: 'Assuming a positive screening result for a rare condition means almost certain illness without calculating false positives.',
    countermeasure: 'Always anchor estimates with natural frequencies (e.g., "out of 1,000 people...").',
    relatedChapter: '07'
  },
  {
    id: 'peak-end',
    name: 'Peak–End Rule',
    category: 'Memory',
    summary: 'Judging the overall quality of an experience primarily by its most intense moment and its final moments.',
    mechanism: 'Memory compresses duration aggressively (duration neglect), retaining representative emotional snapshots.',
    example: 'Remembering a smooth week-long trip negatively because of a chaotic final airport delay.',
    countermeasure: 'Close difficult conversations and demanding experiences cleanly rather than letting them trail off in friction.',
    relatedChapter: '06'
  },
  {
    id: 'outgroup-homogeneity',
    name: 'Out-Group Homogeneity',
    category: 'Social',
    summary: 'Perceiving members of external groups as all alike while viewing one’s own group as richly diverse.',
    mechanism: 'Limited individualized contact causes external categories to default to compressed prototypes.',
    example: 'Characterizing an entire opposing profession or generation with a single caricature.',
    countermeasure: 'Seek direct, sustained one-on-one conversation across group lines to restore individuality.',
    relatedChapter: '11'
  },
  {
    id: 'status-quo',
    name: 'Status Quo Bias',
    category: 'Judgment',
    summary: 'Disproportionately favoring existing defaults and routines even when superior alternatives exist.',
    mechanism: 'Losses from switching loom heavier than equivalent gains, compounded by decision fatigue.',
    example: 'Retaining outdated workflows or subscriptions year after year purely because switching requires friction.',
    countermeasure: 'Periodically run zero-based reviews: if starting today, would we intentionally choose this default?',
    relatedChapter: '07'
  },
  {
    id: 'affective-forecast',
    name: 'Impact Bias',
    category: 'Judgment',
    summary: 'Overestimating how intensely and how long future positive or negative events will affect emotional well-being.',
    mechanism: 'Focalism concentrates attention on the single event while overlooking ordinary background life and adaptation.',
    example: 'Assuming a single rejected application will derail happiness for a year when baseline mood recovers within weeks.',
    countermeasure: 'Remember prior setbacks whose emotional charge faded far faster than anticipated in the moment.',
    relatedChapter: '08'
  },
  {
    id: 'false-consensus',
    name: 'False Consensus Effect',
    category: 'Social',
    summary: 'Overestimating how widely others share our personal beliefs, preferences, and habits.',
    mechanism: 'Social circles echo similar views while internal opinions feel self-evidently reasonable.',
    example: 'Assuming nearly every reasonable colleague agrees with your preferred work style until a survey surprises you.',
    countermeasure: 'Treat personal intuition as a sample size of one and solicit anonymous dissenting data.',
    relatedChapter: '11'
  },
  {
    id: 'straw-man',
    name: 'Straw-Man Distortion',
    category: 'Reasoning',
    summary: 'Replacing an opponent’s nuanced argument with a weakened caricature that is easier to dismiss.',
    mechanism: 'Reduces cognitive effort and secures swift rhetorical victory at the expense of truth-seeking.',
    example: 'Responding to a request for flexible scheduling by claiming someone wants to eliminate deadlines altogether.',
    countermeasure: 'Restate the other person’s position until they explicitly agree your summary is fair before disagreeing.',
    relatedChapter: '07'
  },
  ...EXTRA_BIASES
];

export const SCHOOLS_OF_THOUGHT: SchoolOfThought[] = [
  {
    id: 'structuralism',
    name: 'Structuralism',
    era: '1879–1910s',
    corePremise: 'Break conscious experience into its elementary sensory components—sensations, images, and basic feelings.',
    method: 'Systematic trained introspection under tightly controlled laboratory stimuli.',
    keyFigures: 'Wilhelm Wundt, Edward Titchener',
    legacy: 'Established psychology as an experimental laboratory discipline, though introspection proved unreliable.'
  },
  {
    id: 'functionalism',
    name: 'Functionalism',
    era: '1890–1920s',
    corePremise: 'Study the adaptive purpose of mental processes rather than their static parts.',
    method: 'Diverse observational, comparative, and practical inquiry inspired by evolutionary theory.',
    keyFigures: 'William James, John Dewey',
    legacy: 'Seeded applied, educational, and evolutionary psychology.'
  },
  {
    id: 'psychoanalysis',
    name: 'Psychodynamic',
    era: '1890s–Present',
    corePremise: 'Conscious behavior is shaped by unconscious conflict, early relational templates, and protective defenses.',
    method: 'Case history, free association, relational interpretation, and longitudinal clinical observation.',
    keyFigures: 'Sigmund Freud, Carl Jung, Anna Freud, Melanie Klein',
    legacy: 'Highlighted unconscious influence, developmental roots of distress, and therapeutic alliance.'
  },
  {
    id: 'gestalt',
    name: 'Gestalt Psychology',
    era: '1912–1940s',
    corePremise: 'The organized whole carries properties distinct from the simple sum of isolated parts.',
    method: 'Phenomenological analysis of visual illusion, perceptual grouping, and insight problem-solving.',
    keyFigures: 'Max Wertheimer, Wolfgang Köhler, Kurt Koffka',
    legacy: 'Laid the groundwork for perceptual science, modern interface design, and cognitive insight studies.'
  },
  {
    id: 'behaviorism',
    name: 'Behaviorism',
    era: '1913–1960s',
    corePremise: 'Scientific psychology should focus on observable behavior shaped by environmental contingencies.',
    method: 'Rigorous stimulus–response experimentation and controlled operant schedules.',
    keyFigures: 'John B. Watson, Ivan Pavlov, B.F. Skinner',
    legacy: 'Delivered precise learning laws, exposure therapies, and habit-shaping principles still central today.'
  },
  {
    id: 'humanistic',
    name: 'Humanistic',
    era: '1950s–Present',
    corePremise: 'People possess innate capacity for growth, autonomy, meaning-making, and self-actualization.',
    method: 'Person-centered dialogue emphasizing empathy, lived phenomenology, and agency.',
    keyFigures: 'Carl Rogers, Abraham Maslow, Rollo May',
    legacy: 'Transformed clinical practice toward collaborative alliance and seeded positive psychology.'
  },
  {
    id: 'cognitive',
    name: 'Cognitive Revolution',
    era: '1956–Present',
    corePremise: 'The mind operates as an information-processing system manipulating internal representations.',
    method: 'Reaction-time paradigms, computational modeling, memory experiments, and neuroimaging.',
    keyFigures: 'Ulric Neisser, George Miller, Herbert Simon, Daniel Kahneman',
    legacy: 'Reopened rigorous study of attention, memory, language, reasoning, and decision science.'
  },
  {
    id: 'neuroscience',
    name: 'Cognitive Neuroscience & Open Science',
    era: '1990s–Present',
    corePremise: 'Link mental models directly to multi-scale neural circuits while enforcing transparent replicability.',
    method: 'fMRI, EEG, computational psychiatry, pre-registered multi-lab replication, longitudinal cohorts.',
    keyFigures: 'Lisa Feldman Barrett, Brenda Milner, Brian Nosek',
    legacy: 'Integrates brain, mind, and culture with unprecedented methodological rigor.'
  },
  ...EXTRA_SCHOOLS
];

export const HISTORICAL_TIMELINE: HistoricalEvent[] = [
  {
    year: '1879',
    title: 'First Psychology Laboratory',
    school: 'Structuralism',
    figure: 'Wilhelm Wundt',
    significance: 'Opened an experimental institute at the University of Leipzig measuring reaction time and conscious perception.',
    paradigmShift: 'Moved mind study from speculative philosophy to controlled empirical testing.'
  },
  {
    year: '1885',
    title: 'Quantifying Memory & Forgetting',
    school: 'Experimental Memory',
    figure: 'Hermann Ebbinghaus',
    significance: 'Mapped the exponential forgetting curve and spacing advantage using strict self-experimentation.',
    paradigmShift: 'Demonstrated that higher mental processes like memory could be measured mathematically.'
  },
  {
    year: '1890',
    title: 'The Principles of Psychology',
    school: 'Functionalism',
    figure: 'William James',
    significance: 'Published the landmark synthesis introducing stream of consciousness, habit, and bodily emotion theory.',
    paradigmShift: 'Shifted focus from static elements to adaptive function.'
  },
  {
    year: '1900',
    title: 'Unconscious Dynamics & Interpretation',
    school: 'Psychoanalysis',
    figure: 'Sigmund Freud',
    significance: 'Proposed that dreams, slips, and symptoms reflect active unconscious conflicts and defenses.',
    paradigmShift: 'Expanded psychology to encompass inner motivation beyond conscious awareness.'
  },
  {
    year: '1904',
    title: 'Classical Conditioning Discovery',
    school: 'Associative Learning',
    figure: 'Ivan Pavlov',
    significance: 'Awarded the Nobel Prize in Physiology; documented predictive learning between neutral and biological stimuli.',
    paradigmShift: 'Provided an objective model for how environmental cues trigger acquired responses.'
  },
  {
    year: '1913',
    title: 'The Behaviorist Manifesto',
    school: 'Behaviorism',
    figure: 'John B. Watson',
    significance: 'Argued that psychology should abandon introspection and study observable behavior exclusively.',
    paradigmShift: 'Established half a century of strict stimulus–response experimental rigor.'
  },
  {
    year: '1938',
    title: 'Operant Conditioning Framework',
    school: 'Radical Behaviorism',
    figure: 'B.F. Skinner',
    significance: 'Published The Behavior of Organisms detailing reinforcement, punishment, and schedules.',
    paradigmShift: 'Revealed how consequences dynamically sculpt voluntary behavior.'
  },
  {
    year: '1951',
    title: 'Person-Centered Therapy & Conformity',
    school: 'Humanistic / Social',
    figure: 'Carl Rogers & Solomon Asch',
    significance: 'Rogers outlined client-centered conditions for growth while Asch quantified social conformity pressure.',
    paradigmShift: 'Deepened understanding of both therapeutic warmth and silent group pressure.'
  },
  {
    year: '1956',
    title: 'The Cognitive Revolution',
    school: 'Cognitive Science',
    figure: 'George Miller & Noam Chomsky',
    significance: 'Published limits of short-term capacity (7±2 chunks) and critiques of narrow behaviorist language accounts.',
    paradigmShift: 'Reclaimed memory, grammar, and mental representation as central scientific objects.'
  },
  {
    year: '1957',
    title: 'Patient H.M. & Memory Consolidation',
    school: 'Neuropsychology',
    figure: 'Brenda Milner',
    significance: 'Revealed the hippocampus converts short-term experience into durable explicit long-term memory.',
    paradigmShift: 'Proved memory consists of anatomically distinct, dissociable systems.'
  },
  {
    year: '1961',
    title: 'Social Learning Theory',
    school: 'Social-Cognitive',
    figure: 'Albert Bandura',
    significance: 'Showed children imitate observed adult behavior without direct external reinforcement.',
    paradigmShift: 'Connected cognitive modeling directly to social behavior acquisition.'
  },
  {
    year: '1967',
    title: 'Cognitive Therapy & Information Processing',
    school: 'Clinical / Cognitive',
    figure: 'Aaron Beck & Ulric Neisser',
    significance: 'Beck formalized cognitive restructuring for depression while Neisser coined "Cognitive Psychology."',
    paradigmShift: 'Turned cognitive science into scalable, evidence-based clinical treatment.'
  },
  {
    year: '1974',
    title: 'Heuristics & Biases Under Uncertainty',
    school: 'Behavioral Economics',
    figure: 'Daniel Kahneman & Amos Tversky',
    significance: 'Documented systematic intuitive shortcuts driving predictable departures from rational choice.',
    paradigmShift: 'Reshaped economics, law, medicine, and public policy around human cognitive limits.'
  },
  {
    year: '2015',
    title: 'Open Science & Reproducibility Project',
    school: 'Modern Metascience',
    figure: 'Open Science Collaboration',
    significance: 'Audited 100 published psychology studies, catalyzing pre-registration, open data, and larger multi-lab teams.',
    paradigmShift: 'Pushed psychological science toward durable transparency and stronger evidentiary standards.'
  },
  ...EXTRA_TIMELINE
].sort((a, b) => Number(a.year) - Number(b.year));

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  { term: 'Action Potential', domain: 'Neurobiology', chapterNumber: '02', definition: 'An all-or-none electrical impulse traveling down an axon once membrane depolarization crosses threshold.' },
  { term: 'Affective Forecasting', domain: 'Emotion', chapterNumber: '08', definition: 'Predicting one’s future emotional state in response to anticipated positive or negative events.' },
  { term: 'Amygdala', domain: 'Neurobiology', chapterNumber: '02', definition: 'Subcortical limbic structure central to threat detection, emotional salience, and associative fear learning.' },
  { term: 'Attachment Theory', domain: 'Development', chapterNumber: '09', definition: 'Framework explaining how early caregiver responsiveness shapes lasting internal models of trust and closeness.' },
  { term: 'Attribution Theory', domain: 'Social', chapterNumber: '11', definition: 'Study of how observers infer internal traits versus situational pressures to explain behavior.' },
  { term: 'Availability Heuristic', domain: 'Cognition', chapterNumber: '07', definition: 'Judging likelihood by how easily memorable or vivid instances come to mind.' },
  { term: 'Biopsychosocial Model', domain: 'Clinical', chapterNumber: '12', definition: 'Integrative approach viewing health and disorder as products of interacting biological, psychological, and social forces.' },
  { term: 'Bounded Rationality', domain: 'Cognition', chapterNumber: '07', definition: 'The principle that real decision-makers operate within finite time, information, and computational capacity.' },
  { term: 'Chunking', domain: 'Memory', chapterNumber: '06', definition: 'Grouping discrete bits of information into meaningful higher-order units to expand working-memory capacity.' },
  { term: 'Circadian Rhythm', domain: 'Consciousness', chapterNumber: '04', definition: 'Approximately 24-hour internal biological cycle coordinating alertness, hormone release, and sleep timing.' },
  { term: 'Classical Conditioning', domain: 'Learning', chapterNumber: '05', definition: 'Associative learning where a neutral signal comes to predict a biologically significant stimulus.' },
  { term: 'Cognitive Dissonance', domain: 'Social', chapterNumber: '11', definition: 'Psychological tension produced when beliefs, values, and actions contradict one another.' },
  { term: 'Cognitive Reappraisal', domain: 'Emotion', chapterNumber: '08', definition: 'Emotion-regulation strategy that reinterprets a situation’s meaning to alter its emotional impact.' },
  { term: 'Confirmation Bias', domain: 'Cognition', chapterNumber: '07', definition: 'Tendency to seek, interpret, and recall evidence that confirms existing assumptions.' },
  { term: 'Crystallized Intelligence', domain: 'Cognition', chapterNumber: '07', definition: 'Accumulated verbal comprehension, conceptual schemas, and cultural knowledge developed across life.' },
  { term: 'Default Mode Network', domain: 'Consciousness', chapterNumber: '04', definition: 'Large-scale brain network active during self-referential thought, daydreaming, and autobiographical recall.' },
  { term: 'Diathesis–Stress Model', domain: 'Clinical', chapterNumber: '12', definition: 'Model proposing that psychological disorders emerge when underlying vulnerabilities meet significant stressors.' },
  { term: 'Diffusion of Responsibility', domain: 'Social', chapterNumber: '11', definition: 'Reduced individual impulse to intervene when accountability is distributed among multiple bystanders.' },
  { term: 'Dopamine', domain: 'Neurobiology', chapterNumber: '02', definition: 'Neurotransmitter central to motivational pursuit, reward prediction error, salience, and motor initiation.' },
  { term: 'Effect Size', domain: 'Foundations', chapterNumber: '01', definition: 'Quantitative index describing the magnitude of an observed relationship or difference independent of sample size.' },
  { term: 'Episodic Memory', domain: 'Memory', chapterNumber: '06', definition: 'Explicit long-term memory for personally experienced events anchored in specific time and place.' },
  { term: 'Extinction', domain: 'Learning', chapterNumber: '05', definition: 'Gradual weakening of a conditioned response when the cue repeatedly appears without its expected outcome.' },
  { term: 'Falsifiability', domain: 'Foundations', chapterNumber: '01', definition: 'Criterion stating that a scientific claim must specify observable conditions capable of refuting it.' },
  { term: 'Fluid Intelligence', domain: 'Cognition', chapterNumber: '07', definition: 'Capacity for abstract logical reasoning and novel problem-solving independent of prior scripts.' },
  { term: 'Gestalt Principles', domain: 'Perception', chapterNumber: '03', definition: 'Perceptual rules governing how individual sensory fragments coalesce into structured wholes.' },
  { term: 'Hippocampus', domain: 'Neurobiology', chapterNumber: '02', definition: 'Medial temporal structure crucial for consolidating new declarative memories and spatial navigation.' },
  { term: 'Inattentional Blindness', domain: 'Consciousness', chapterNumber: '04', definition: 'Failure to notice an unexpected stimulus in plain sight when attention is directed elsewhere.' },
  { term: 'Interoception', domain: 'Emotion', chapterNumber: '08', definition: 'The brain’s continuous perception of internal bodily signals such as heart rate, respiration, and tension.' },
  { term: 'Negative Reinforcement', domain: 'Learning', chapterNumber: '05', definition: 'Strengthening a behavior by removing an aversive or uncomfortable condition immediately after it.' },
  { term: 'Neuroplasticity', domain: 'Neurobiology', chapterNumber: '02', definition: 'Lifelong capacity of neural connections to reorganize structurally and functionally with experience.' },
  { term: 'Operational Definition', domain: 'Foundations', chapterNumber: '01', definition: 'Concrete specification detailing exactly how an abstract psychological concept is measured or manipulated.' },
  { term: 'Predictive Processing', domain: 'Perception', chapterNumber: '03', definition: 'Framework modeling the brain as generating top-down hypotheses updated by bottom-up prediction errors.' },
  { term: 'Prefrontal Cortex', domain: 'Neurobiology', chapterNumber: '02', definition: 'Anterior frontal lobe region orchestrating planning, inhibitory control, working memory, and goal tracking.' },
  { term: 'Procedural Memory', domain: 'Memory', chapterNumber: '06', definition: 'Implicit long-term storage for automated motor skills and practiced habits.' },
  { term: 'Reconsolidation', domain: 'Memory', chapterNumber: '06', definition: 'Process whereby a recalled long-term memory becomes temporarily malleable before restabilizing.' },
  { term: 'Self-Determination Theory', domain: 'Emotion', chapterNumber: '08', definition: 'Motivation framework highlighting autonomy, competence, and relatedness as core human needs.' },
  { term: 'Self-Efficacy', domain: 'Personality', chapterNumber: '10', definition: 'Personal belief in one’s capability to execute behaviors needed to reach a defined goal.' },
  { term: 'Signal Detection Theory', domain: 'Perception', chapterNumber: '03', definition: 'Mathematical approach separating genuine sensory sensitivity from personal decision bias.' },
  { term: 'Therapeutic Alliance', domain: 'Clinical', chapterNumber: '12', definition: 'Collaborative trust, emotional safety, and shared goal agreement between clinician and client.' },
  { term: 'Working Memory', domain: 'Memory', chapterNumber: '06', definition: 'Capacity-limited active workspace holding and manipulating information during immediate thought.' },
  ...EXTRA_GLOSSARY
].sort((a, b) => a.term.localeCompare(b.term));

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    chapterNumber: '01',
    domain: 'Foundations',
    prompt: 'A study reports a correlation of r = −0.62 between nightly sleep hours and stress scores (p < 0.001). Which conclusion is strictly justified?',
    options: [
      'Sleeping less directly causes elevated stress.',
      'Higher stress directly causes insomnia.',
      'Sleep duration and stress co-vary inversely, but causation cannot be determined from correlation alone.',
      'The relationship is trivial because the correlation is negative.'
    ],
    correctIndex: 2,
    explanation: 'A negative correlation only indicates an inverse relationship; third variables (e.g., workload) or reverse causation remain possible without random assignment.'
  },
  {
    id: 'q2',
    chapterNumber: '02',
    domain: 'Neurobiology',
    prompt: 'Which role best reflects contemporary understanding of dopamine signaling in the brain?',
    options: [
      'It is the sole molecule responsible for subjective happiness.',
      'It encodes reward prediction error, salience, and motivational pursuit.',
      'It functions strictly as an inhibitory brake during deep sleep.',
      'It transmits sensory photons directly from the retina to the occipital lobe.'
    ],
    correctIndex: 1,
    explanation: 'Dopamine spikes strongly when outcomes surprise expectations and drives pursuit/learning rather than passive pleasure alone.'
  },
  {
    id: 'q3',
    chapterNumber: '03',
    domain: 'Perception',
    prompt: 'In signal detection theory, why might two people with identical hearing report different numbers of faint tones?',
    options: [
      'Their neural transduction speed differs by orders of magnitude.',
      'They hold different decision biases regarding false alarms versus missed signals.',
      'Weber’s law only applies to visual brightness, never sound.',
      'Auditory perception operates exclusively bottom-up without expectations.'
    ],
    correctIndex: 1,
    explanation: 'Signal detection separates raw sensory sensitivity (d′) from response criterion—how willing a person is to risk reporting a false alarm.'
  },
  {
    id: 'q4',
    chapterNumber: '04',
    domain: 'Consciousness',
    prompt: 'Which sleep stage typically expands most during the final hours of an eight-hour night and supports emotional integration?',
    options: [
      'Stage N1 light drift',
      'Stage N2 sleep spindles',
      'Stage N3 slow-wave delta sleep',
      'REM (rapid eye movement) sleep'
    ],
    correctIndex: 3,
    explanation: 'Early cycles favor deep N3 restoration while later morning cycles lengthen REM sleep, linked to vivid dreaming and emotional recalibration.'
  },
  {
    id: 'q5',
    chapterNumber: '05',
    domain: 'Learning',
    prompt: 'A person puts on noise-canceling headphones to silence a loud office, making them much more likely to wear headphones tomorrow. What operant contingency occurred?',
    options: [
      'Positive reinforcement',
      'Negative reinforcement',
      'Positive punishment',
      'Negative punishment'
    ],
    correctIndex: 1,
    explanation: 'Removing an aversive stimulus (loud noise) strengthened the future probability of putting on the headphones—the exact definition of negative reinforcement.'
  },
  {
    id: 'q6',
    chapterNumber: '05',
    domain: 'Learning',
    prompt: 'Which reinforcement schedule produces the highest resistance to extinction once rewards cease?',
    options: [
      'Continuous reinforcement',
      'Fixed-interval reinforcement',
      'Variable-ratio reinforcement',
      'Fixed-ratio reinforcement'
    ],
    correctIndex: 2,
    explanation: 'Because payoffs arrive unpredictably after a varying number of actions, learners persist far longer when payouts pause.'
  },
  {
    id: 'q7',
    chapterNumber: '06',
    domain: 'Memory',
    prompt: 'According to empirical research, which study technique generally produces the most durable long-term recall?',
    options: [
      'Highlighting key sentences and re-reading notes three times in one evening',
      'Spaced active retrieval testing across multiple days',
      'Copying text verbatim without summarizing',
      'Listening to audio recordings passively while multitasking'
    ],
    correctIndex: 1,
    explanation: 'The testing effect and spacing effect force elaborative reconstruction, creating durable retrieval pathways.'
  },
  {
    id: 'q8',
    chapterNumber: '07',
    domain: 'Cognition',
    prompt: 'According to prospect theory, why do people often prefer a guaranteed $400 over a 50% chance at $1,000, yet gamble to avoid a guaranteed $400 loss?',
    options: [
      'Humans calculate expected monetary value perfectly.',
      'Losses carry steeper psychological impact than equal gains relative to a reference point.',
      'Working memory cannot multiply by 0.5.',
      'The availability heuristic favors negative integers.'
    ],
    correctIndex: 1,
    explanation: 'Loss aversion creates risk aversion in the gain domain and risk seeking when trying to escape losses.'
  },
  {
    id: 'q9',
    chapterNumber: '08',
    domain: 'Emotion',
    prompt: 'According to the Yerkes–Dodson law, when performing a complex, unfamiliar analytical task, optimal performance occurs at:',
    options: [
      'Maximum physiological arousal',
      'Zero arousal / near-sleep',
      'Moderate-to-low arousal that sustains calm focus without panic',
      'Identical arousal regardless of task complexity'
    ],
    correctIndex: 2,
    explanation: 'Complex cognitive tasks degrade quickly under high stress/arousal, shifting their inverted-U peak leftward compared with simple tasks.'
  },
  {
    id: 'q10',
    chapterNumber: '09',
    domain: 'Development',
    prompt: 'Vygotsky’s "zone of proximal development" describes:',
    options: [
      'The physical distance between infant and caregiver during play.',
      'The gap between independent competence and what a learner achieves with calibrated support.',
      'The biological window when infant reflexes disappear permanently.',
      'The decline in reaction speed during late adulthood.'
    ],
    correctIndex: 1,
    explanation: 'Effective scaffolding guides learners just beyond their solo edge until the skill internalizes.'
  },
  {
    id: 'q11',
    chapterNumber: '10',
    domain: 'Personality',
    prompt: 'Which statement accurately characterizes the Five-Factor (OCEAN) personality model?',
    options: [
      'People belong strictly to one of five discrete personality types.',
      'Traits are continuous distributions that tend to shift slightly toward greater maturity over adulthood.',
      'Personality traits become permanently frozen at age seven.',
      'Extraversion and Openness represent opposite ends of the same scale.'
    ],
    correctIndex: 1,
    explanation: 'Dimensions are continuous normal spectra; average conscientiousness and agreeableness tend to rise gently with age.'
  },
  {
    id: 'q12',
    chapterNumber: '11',
    domain: 'Social',
    prompt: 'In Solomon Asch’s line-length conformity studies, what single manipulation dramatically reduced participants’ conformity to incorrect group answers?',
    options: [
      'Increasing the group size from five to twelve people',
      'Adding just one lone dissenter who gave a different answer',
      'Shortening the viewing time of the lines',
      'Making the lines closer in length'
    ],
    correctIndex: 1,
    explanation: 'Breaking unanimity with even a single ally shattered normative pressure and caused conformity to plummet.'
  },
  {
    id: 'q13',
    chapterNumber: '12',
    domain: 'Clinical',
    prompt: 'Why does sustained avoidance unintentionally preserve anxiety disorders over time?',
    options: [
      'Avoidance increases immediate dopamine receptor density.',
      'Short-term relief negatively reinforces escape while blocking inhibitory learning that the feared cue is tolerable.',
      'Exposure destroys declarative memories permanently.',
      'Anxiety disorders are unrelated to learning processes.'
    ],
    correctIndex: 1,
    explanation: 'Avoiding feared situations creates instant relief, reinforcing future avoidance and preventing corrective experience.'
  },
  {
    id: 'q14',
    chapterNumber: '12',
    domain: 'Clinical',
    prompt: 'Across different evidence-based psychotherapies, which factor reliably accounts for a major share of therapeutic improvement?',
    options: [
      'Strict adherence to a single historical school regardless of patient needs',
      'The strength of the collaborative therapeutic alliance',
      'Lengthy silence without shared goals',
      'Avoiding homework or behavioral experiments completely'
    ],
    correctIndex: 1,
    explanation: 'Shared agreement on goals, collaborative tasks, and relational safety form the common foundation supporting specific interventions.'
  },
  ...EXTRA_QUIZ
];
