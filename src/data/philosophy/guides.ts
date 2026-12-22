import type { ChapterGuideMap } from '../depthHelper';

export const PHILOSOPHY_GUIDES: ChapterGuideMap = {
  'phil-01': {
    fromScratch: [
      'Ancient Greek philosophy asked two breathtaking questions without modern labs: *What is the universe really made of?* (Presocratics proposing water, atoms, fire, or pure change) and *How should a human being actually live?* Socrates stopped quoting myths and instead questioned every assumption face-to-face (*the Socratic method*), famously claiming wisdom begins by admitting what you do **not** know.',
      'His student Plato argued the messy physical world holds imperfect copies of timeless eternal *Forms* (a perfect Circle, pure Justice). Plato\'s student Aristotle swung back down to Earth—cataloging animals, constitutions, logic, and ethics by observing how real things grow and flourish (*eudaimonia*), treating virtue as a practiced habit sitting right in the balanced middle between extremes.',
    ],
    analogy:
      'Plato looked up at the stars dreaming of the perfect architectural blueprint of a chair; Aristotle walked into the workshop, measured fifty real chairs, and asked what makes a chair actually work brilliantly for human backs.',
    workedExample: {
      title: 'Finding Aristotle\'s Golden Mean for courage',
      setup:
        'A firefighter hears shouts inside a blazing building. How does Aristotle classify three possible reactions?',
      steps: [
        'Deficiency (*cowardice*): freezing or fleeing safely even when a simple rescue is clearly possible.',
        'Excess (*rashness*): charging straight through a collapsing steel beam with zero mask or plan—getting two people killed.',
        'Virtuous mean (*courage*): feeling real fear yet acting steadily with calibrated skill, teamwork, and judgment for a worthwhile end.',
        'Check habit formation: courage is not a random lucky mood—it is carved through repeated practice until calibrated judgment becomes second nature.',
      ],
      result:
        'The Golden Mean is **not** lazy mathematical averaging ("50% brave")—it is the precise *contextual sweet spot* between harmful too-little and reckless too-much.',
    },
    deepDive: [
      'Pre-Socratic metaphysics framed enduring tensions: Parmenides (change is illusion; Being is unified and eternal) versus Heraclitus (everything flows; stability is dynamic tension), resolved ingeniously by Democritus\'s atomism and Aristotle\'s distinction between *potentiality* and *actuality* plus his Four Causes (*material, formal, efficient, final*). In Plato\'s *Republic*, the Allegory of the Cave dramatizes epistemic ascent from shadow opinion (*doxa*) to rational grasp (*episteme*), while the Euthyphro dilemma asks whether goodness is good because gods command it or gods command it because it is good.',
      'Aristotle\'s *Organon* founded formal syllogistic logic, while Hellenistic schools—Stoicism (Zeno, Epictetus, Marcus Aurelius: controlling judgments, not externals), Epicureanism (tranquil *ataraxia* via modest friendship, not reckless luxury!), and Pyrrhonian Skepticism—turned philosophy directly into therapeutic daily practice.',
    ],
    commonPitfall:
      'Misreading *Stoicism* as icy emotional repression or *Epicureanism* as binge-eating champagne—Stoics welcomed deep affection while releasing panic over uncontrollables, and Epicurus recommended bread, cheese, and calm friends over hangovers.',
    frontier:
      'Re-examining ancient Greek ideas alongside simultaneous Axial Age thinkers—Confucius, Laozi, the Buddha, and Upanishadic sages—who wrestled independently with suffering, harmony, and self-governance.',
  },
  'phil-13': {
    fromScratch: [
      'For centuries, textbooks falsely treated the 1,000 years between Rome and Descartes as an empty intellectual pause. In reality, medieval Islamic, Jewish, Christian, and later Renaissance thinkers built massive, rigorous logical bridges between faith and reason—asking whether human logic could prove God\'s existence, reconcile divine knowledge with human free will, and ground universal moral law.',
      'Islamic polymaths like Avicenna (*Ibn Sina*) and Averroës (*Ibn Rushd*) translated, debated, and radically upgraded Aristotle—introducing thought experiments like the "Floating Man" (predating Descartes by 600 years!). Their Latin translations sparked medieval European universities, Thomas Aquinas\'s grand synthesis, and the Renaissance rediscovery of classical art, civic humanism, and empirical curiosity.',
    ],
    analogy:
      'Picture medieval philosophy not as a dark closed vault, but as a bustling relay race across Baghdad, Córdoba, Paris, and Florence where each runner sharpened the exact same logical baton before handing it forward.',
    workedExample: {
      title: 'Tracing Avicenna\'s "Floating Man" thought experiment (c. 1020)',
      setup:
        'Imagine a fully grown adult magically created floating inside empty space, blindfolded, arms spread so limbs never touch, hearing zero sound and feeling zero wind.',
      steps: [
        'Strip away every sensory input: zero sight, touch, smell, sound, or bodily posture feedback.',
        'Ask one question: would this person still know with certainty that *they themselves exist*?',
        'Avicenna answers **yes**: self-awareness persists instantaneously without referencing any organ or sensory memory.',
        'Compare forward 600 years: Descartes famously echoed the exact same core move with *"Cogito, ergo sum"* ("I think, therefore I am").',
      ],
      result:
        'Medieval Islamic philosophy directly pioneered modern philosophy-of-mind arguments about self-consciousness and body–mind distinction.',
    },
    deepDive: [
      'Scholasticism perfected ruthless *disputatio* format—stating the *strongest possible objection* to your own view before defending your thesis (exemplified by Aquinas\'s *Summa Theologiae*, integrating Aristotelian hylomorphism with Christian theology via the *Five Ways*, notably distinguishing *contingency* arguments from Anselm\'s a priori *ontological argument*). Meanwhile, the *Problem of Universals* pitted *realism* ("redness" exists independently) against *nominalism* (William of Ockham: only individual red things exist; "redness" is a convenient mental label—invoking *Ockham\'s razor* against unnecessary entities).',
      'Maimonides (*Guide for the Perplexed*) wrestled with scriptural metaphor versus Aristotelian astronomy, al-Ghazali launched a razor-sharp skeptical attack on necessary causal connection anticipating David Hume (*occasionalism*), and Renaissance humanists (Pico della Mirandola, Montaigne, Machiavelli) pivoted sharply back toward fallible human psychology, history, and realpolitik.',
    ],
    commonPitfall:
      'Mocking medieval thinkers with the caricature "how many angels can dance on the head of a pin?"—medieval scholasticism invented hyper-rigorous modal logic, semantics, early impetus physics, and university peer disputation.',
    frontier:
      'Restoring underrepresented medieval women mystics/philosophers (Hildegard of Bingen, Christine de Pizan) and Byzantine, Ethiopian (Zera Yacob), and Indian Nyāya/Navya-Nyāya formal logic to global philosophical canons.',
  },
  'phil-02': {
    fromScratch: [
      'In the 1600s and 1700s, philosophers split into two famous camps over **where real knowledge comes from**. *Rationalists* (Descartes, Spinoza, Leibniz) trusted pure reason and math—arguing senses fool us (a straight stick looks bent in water), so truth must rest on crystal-clear innate logic. *Empiricists* (Locke, Berkeley, Hume) countered that the newborn mind begins like a blank slate (*tabula rasa*), so every genuine idea enters through *experience and observation*.',
      'Then David Hume dropped a bombshell: even watching the sun rise ten thousand mornings does **not** logically *prove* it must rise tomorrow (*problem of induction*)—because tomorrow cannot be observed today! Immanuel Kant woke from his "dogmatic slumber" to fuse both camps: our senses supply raw data, while our mind supplies built-in organizing lenses (space, time, cause-and-effect) actively structuring every experience.',
    ],
    analogy:
      'Imagine watching the world through built-in colored spectacles you can never remove: empiricists emphasize the incoming light pouring through the glass, rationalists emphasize the geometry of the frame, and Kant proved every picture you ever see mixes *both*.',
    workedExample: {
      title: 'Separating Kant\'s two knowledge axes (analytic/synthetic $\\times$ a priori/a posteriori)',
      setup:
        'Classify four ordinary statements to see how Kant bridged pure logic and raw observation:',
      steps: [
        '"All bachelors are unmarried." $\\to$ *Analytic a priori*: true purely by definition, checkable from an armchair.',
        '"It is raining outside." $\\to$ *Synthetic a posteriori*: adds new world info, requires peeking out the window.',
        '"Every round square is blue." (self-contradictory, ruled out logically).',
        '"$7 + 5 = 12$" (or "Every event has a cause") $\\to$ Kant\'s shocking **Synthetic a priori**: adds substantive structural truth *prior* to counting ten thousand separate apples!',
      ],
      result:
        'Kant rescued science from pure skepticism by showing causation and geometry live inside the mind\'s active structuring software (*phenomena*), while humbling metaphysics from claiming direct access to unfiltered reality (*noumena*).',
    },
    deepDive: [
      'Descartes\'s *methodological doubt* (evil-demon hypothesis) birthed Cartesian dualism (*res cogitans* vs. *res extensa*), immediately creating the brutal interaction problem (flagged sharply by Princess Elisabeth of Bohemia: how can an immaterial soul move physical muscle?). Spinoza solved it via radical *monism* (*Deus sive Natura*—one infinite substance with mental and physical attributes), while Leibniz introduced monads and the *Principle of Sufficient Reason*.',
      'Hume\'s fork (relations of ideas vs. matters of fact) sharpened empiricism into radical skepticism about causation, miracles, and a permanent inner "self" (*bundle theory*: just shifting sensations strung together!). Notice modern philosophy later questioned Kant\'s exact innate Euclidean geometry once Einstein revealed curved spacetime—yet Kant\'s core insight that observation is always *conceptually structured* remains central across cognitive science and epistemology.',
    ],
    commonPitfall:
      'Confusing Descartes\'s *methodological doubt* (temporarily doubting beliefs strictly to test which foundations hold bedrock) with cynical laziness or claiming nothing is real.',
    frontier:
      'Testing how modern predictive-processing neuroscience echoes Kant\'s claim that active brain priors sculpt every conscious perception.',
  },
  'phil-03': {
    fromScratch: [
      '*Epistemology* is the theory of knowledge: what separates **really knowing** something from making a lucky guess? For 2,400 years, the standard recipe was **JTB**: *Justified True Belief*. You believe the clock reads 3:00 (belief), it actually is 3:00 (truth), and you checked the kitchen wall clock (justification).',
      'Then in 1963, Edmund Gettier shattered that tidy formula in just three pages! Suppose that wall clock actually **stopped dead** at 3:00 yesterday—and you happened to glance at it at *literally* 3:00 PM today! You hold a justified, true belief—yet purely by blind **luck**, you do NOT really *know* the time! Epistemology since 1963 wrestles with luck, skepticism, disagreement, and whose voices we unfairly distrust (*epistemic injustice*).',
    ],
    analogy:
      'If someone guesses the winning lottery numbers by misreading a smudged ketchup stain, they had a true belief—not knowledge. Gettier showed even *reasonable* evidence can accidentally stumble onto truth for the wrong hidden reason.',
    workedExample: {
      title: 'Mapping three major responses to the Gettier clock case',
      setup:
        'You glanced at a silently stopped clock right at 3:00 PM and believe "It is 3:00 PM." How do epistemologists fix the definition of *knowledge*?',
      steps: [
        '*No-false-lemmas*: forbid resting a conclusion on a hidden false assumption ("this clock is currently running").',
        '*Reliabilism (externalism)*: require the belief-forming process itself to reliably track truth across normal worlds—glancing at a broken clock fails reliability.',
        '*Safety / Sensitivity*: check nearby possible worlds—if you had looked two minutes later (3:02 PM), the stopped clock still would have lied "3:00 PM," so your belief is *unsafe*.',
        '*Knowledge-First (Williamson)*: flip the project—treat knowledge as an unanalyzable primitive rather than gluing smaller parts together.',
      ],
      result:
        'Real knowledge demands a *non-accidental connection* between why you believe something and why it is actually true.',
    },
    deepDive: [
      'Justification splits fiercely along *Agrippa\'s Trilemma* (every proof either relies on an unjustified brute axiom, loops circularly, or retreats infinitely!). *Foundationalism* grounds beliefs on self-evident basic beliefs; *Coherentism* treats knowledge like Neurath\'s boat—planks mutually reinforcing one another without one rigid floor; *Infinitism* allows unending chains. Meanwhile, *internalism* insists reasons must be accessible inside the believer\'s own mind, while *externalism* allows reliable biological or environmental tracking.',
      'Social epistemology asks real-world questions far beyond lone brains: peer disagreement (when two equally smart experts inspect identical facts and clash, must both split the difference?), testimony, echo chambers vs. epistemic bubbles (Nguyen), and *epistemic injustice* (Miranda Fricker: *testimonial* discounting of marginalized speakers\' credibility vs. *hermeneutical* gaps lacking shared words to name real harms).',
    ],
    commonPitfall:
      'Assuming "skepticism" demands 100% absolute certainty before trusting anything (*fallibilism* holds you can genuinely *know* you have two hands or Earth orbits the Sun while still remaining open to revision if extraordinary evidence appears).',
    frontier:
      'Understanding epistemic trust, deepfakes, and whether black-box machine-learning predictors generate "knowledge" or merely opaque statistical correlations.',
  },
  'phil-04': {
    fromScratch: [
      '*Metaphysics* studies reality\'s deepest structural furniture—what genuinely exists (*ontology*), what makes **you** the exact same person at age 7 and age 70 (*personal identity*), how time flows, and whether *free will* can survive a universe ruled by physical laws.',
      'Consider the *Ship of Theseus*: replace every single rotting wooden plank on an ancient boat one by one until zero original boards remain. Is it still the *same* ship? Now imagine a scavenger quietly collecting all those discarded old planks and rebuilding a second boat next door—which one is the *real* Ship of Theseus? That puzzle hits directly at identity, persistence, and what defines a continuous human self.',
    ],
    analogy:
      'Think of a river you visit ten years apart: not a single literal drop of water from your first visit remains, yet the *pattern and channel* keep naming it the same river.',
    workedExample: {
      title: 'Navigating the three-way debate on Free Will vs. Determinism',
      setup:
        'Suppose physics implies every firing neuron in your brain obeys unbroken causal chains stretching back to the Big Bang (determinism). Do you still hold genuine free will?',
      steps: [
        '*Hard Determinism (incompatibilist)*: No! If prior physical laws + history fix every choice, "could have done otherwise" is illusion—moral praise/blame must shift toward practical rehabilitation and safety.',
        '*Libertarian Free Will (incompatibilist)*: Yes! Humans possess a special uncaused or agent-causal power escaping strict determinism (hard challenge: pure *randomness* from quantum noise isn\'t *control* either!).',
        '*Compatibilism (soft determinism—Hume, Frankfurt, Dennett)*: Yes, re-define freedom practically! Being free means acting from *your own* reasons, values, and desires rather than external coercion or brain tumors—not magically breaking physics!',
      ],
      result:
        'Even most contemporary philosophers split sharply around compatibilism vs. hard incompatibilism, showing "free will" hinges entirely on which exact definition of *freedom* makes responsibility coherent.',
    },
    deepDive: [
      'Ontological puzzles contrast *nominalism* against *realism* about abstract objects (do mathematical numbers exist outside minds?), *presentism* (only "now" exists) against *eternalism / block universe* (past, present, and future sit equally real across 4D spacetime—aligned closely with Einsteinian relativity of simultaneity!), and *endurantism* (objects are wholly present at each instant) against *perdurantism* (objects are 4D "spacetime worms" with temporal slices).',
      'On personal identity, Locke\'s *psychological continuity* (memory links) confronts Parfit\'s *teletransportation paradox* (beaming a perfect digital copy to Mars while destroying the Earth body)—leading Parfit to conclude strict numerical identity matters less than overlapping survival chains (*Relation R*: psychological connectedness and continuity).',
    ],
    commonPitfall:
      'Thinking "quantum randomness rescues free will"—if your choice to lift your left or right arm simply mirrored a random subatomic coin flip, *you* didn\'t freely author the choice; chaos is the opposite of responsible control.',
    frontier:
      'Evaluating whether digital mind uploading, brain-computer interfaces, or distributed biological cognition force legal and ethical redefinitions of personal identity.',
  },
  'phil-05': {
    fromScratch: [
      'Philosophy of mind asks how three pounds of wet, salty meat inside your skull produces *what it feels like* to taste dark chocolate, see blazing crimson, or feel heartbreak (*qualia* / subjective consciousness). David Chalmers famously divided the mystery in two: the **Easy Problems** (explaining *functions* like focusing attention, reporting words, reacting to danger—hard engineering, yet tractable via neuroscience!) and the **Hard Problem**: *Why doesn\'t all that brain wiring simply run in total pitch darkness with zero inner movie feeling anything at all?*',
      'A classic thought experiment nails the gap (*Mary\'s Room*, Frank Jackson): Mary is a brilliant color scientist raised her whole life inside a strictly black-and-white room. She learns **every single physical fact** about light wavelengths, retinal cones, and neural spikes for "red." When she finally steps outside and sees a ripe red tomato—does she learn something *genuinely new*? If yes, physical textbook facts seem to leave *something* out!',
    ],
    analogy:
      'Knowing every single musical frequency equation, piano-string tension, and eardrum vibration chart is radically different from hearing one single minor chord hit your chest in a quiet hall.',
    workedExample: {
      title: 'Comparing four competing theories of how mind relates to body',
      setup:
        'You stub your toe and instantly feel sharp agony. What literally *is* that pain?',
      steps: [
        '*Substance Dualism* (Descartes): pain sits inside a non-physical mental realm interacting mysteriously with the physical body (struggles with physics conservation laws!).',
        '*Type-Identity / Reductive Physicalism*: pain *literally is* C-fiber firing—just like water *is* $\\text{H}_2\\text{O}$ (struggles with *multiple realizability*: could an octopus or silicon AI feel pain with totally different hardware?).',
        '*Functionalism*: pain is the *causal role* (damage signal $\\to$ distress $\\to$ pulling foot back), runnable across brains or chips (struggles with *philosophical zombies*—identical behavior, zero inner feeling?).',
        '*Panpsychism / Illusionism* (two wild outer edges): either primitive subjective flicker permeates fundamental physics (*panpsychism*), or "ineffable qualia" is a persuasive cognitive illusion crafted by introspection (*illusionism*, Dennett).',
      ],
      result:
        'Every major position bites at least one uncomfortable bullet—which is why consciousness remains the sharpest open frontier uniting philosophy and neuroscience.',
    },
    deepDive: [
      'Functionalism underpins computational theories of mind and cognitive science, yet faces Searle\'s *Chinese Room* objection: shuffling formal rule symbols inside a box yields fluent Chinese replies (*syntax*) without genuine grasp of meaning (*semantics*). Externalist responses counter that understanding lives inside the *whole embodied system* interacting causally with real environments rather than the lone rule-book clerk.',
      'Physicalist replies to Mary\'s Room argue she gains *acquaintance/ability* knowledge ("knowing *how*" to recognize/imagine red) or a *new phenomenal concept* referencing the *exact same* physical brain state rather than uncovering spooky non-physical properties (*old fact, new guise*).',
    ],
    commonPitfall:
      'Equating *consciousness* purely with high verbal IQ or chess skill—a newborn baby or dog lacks algebra and essays, yet clearly feels acute pain, warmth, hunger, and fear (*sentience*).',
    frontier:
      'Developing scientifically defensible markers of *moral patienthood* and sentience across cephalopods, insects, cortical organoids, and advanced autonomous AI architectures.',
  },
  'phil-06': {
    fromScratch: [
      'Normative ethics offers three classic compasses for asking **"What makes an action right or wrong?"** *Utilitarianism / Consequentialism* (Bentham, Mill) checks **outcomes**: pick whatever maximizes total well-being and minimizes suffering across everyone affected equally. *Deontology* (Kant) checks **duties and rules**: certain acts (lying, murder, using innocent people merely as disposable tools) are wrong *even if* they bring a bigger payoff.',
      '*Virtue ethics* (Aristotle, Confucius) checks **character**: instead of crunching spreadsheets or hunting rigid exceptions, ask "What would an honest, wise, compassionate, courageous person do here—and what habit does this choice carve into *who I am becoming*?"',
    ],
    analogy:
      'Stand at a fork with a runaway trolley: a utilitarian checks the scoreboard of lives saved; a deontologist asks if physically pushing an innocent bystander crosses a forbidden moral line; a virtue ethicist asks what kind of human being treats neighbors carefully rather than coldly.',
    workedExample: {
      title: 'Why the Trolley Switch vs. Footbridge tests split moral intuitions',
      setup:
        'Case A: Flip a track switch saving 5 workers at the cost of 1 worker on a side track. Case B: Push 1 heavy bystander off a bridge to block the train saving 5. Raw math is identical (5 vs. 1)!',
      steps: [
        'Act Utilitarianism: both cases save net 4 lives $\\implies$ pull the switch *and* push the bystander!',
        'Kantian Deontology: pushing uses an innocent human strictly as a *mere means* (a meat shield) without consent—strictly forbidden. Pulling a switch redirects an existing threat (*Doctrine of Double Effect* treats the 1 death as foreseen side effect, not intended tool).',
        'Moral intuition data: ~85% pull the switch; ~15% push off the bridge—exposing tension between *intended harming* and *overall outcome counting*.',
        'Check real-world stakes: pandemic triage, self-driving car crash software, and innocent-civilian collateral harm during defense all replicate exact trolley geometry.',
      ],
      result:
        'Most real-world ethics weaves all three traditions together—counting outcomes strongly while locking sturdy floor rights against egregious sacrifice.',
    },
    deepDive: [
      'Kant\'s *Categorical Imperative* combines two celebrated tests: the *Universal Law* formula (act only on maxims you could rationally will everyone worldwide follow simultaneously—universal lying destroys trust, making lies impossible!) and the *Humanity Formula* (never treat rational beings *merely* as means, always simultaneously as ends). Utilitarianism bifurcates into *act* (evaluate each choice directly) versus *rule utilitarianism* (follow general rules whose widespread adoption yields the best results, escaping harsh "frame an innocent person to stop a riot" counterexamples!).',
      'Other rich traditions broaden the tripod: *Care ethics* (Gilligan, Noddings: centering concrete vulnerability, interdependence, and relational duties rather than detached courtroom rules) and *Contractualism* (Scanlon: acts are wrong if governed by principles others could *reasonably reject*).',
    ],
    commonPitfall:
      'Reducing utilitarianism to cold selfish greed—classical utilitarianism insists *your* joy counts for **zero more** than a complete stranger\'s suffering ten thousand miles away (radical impartiality!).',
    frontier:
      'Applying population ethics (Parfit\'s *Repugnant Conclusion*, valuing future yet-unborn lives) and non-human welfare weighting inside policy and AI alignment.',
  },
  'phil-07': {
    fromScratch: [
      '*Metaethics* steps one floor *behind* everyday moral arguments to ask: **"When I say \'torture is wrong,\' am I stating an objective fact like \'water boils at 100°C,\' or just shouting \'Boo torture!\'?"** Moral *realists* say moral truths exist independently of popular votes (slavery was wrong even when ancient laws allowed it); *anti-realists* argue morality reflects human emotions, evolutionary instincts, or social contracts.',
      'David Hume spotted a razor-sharp logical barrier called the **Is–Ought Gap**: you cannot jump cleanly from pure *facts* ("evolution favors tribal aggression") straight to a *moral conclusion* ("therefore tribal aggression is good") without sneaking in a hidden value premise first! Applied ethics takes these tools straight into messy real decisions: bioethics, end-of-life care, climate responsibility, and animal rights.',
    ],
    analogy:
      'Science hands you an immaculate road map showing *where* every bridge goes ("is"); ethics decides *which* town you actually ought to drive toward ("ought"). No amount of zooming into the map alone chooses your destination.',
    workedExample: {
      title: 'Catching a hidden naturalistic fallacy in a public debate',
      setup:
        'Someone argues: "Throughout nature, stronger animals dominate weaker ones—therefore, societies *ought* to let the strong exploit the weak."',
      steps: [
        'Premise 1 (*is*): "Nature contains widespread predation and dominance" (empirically true!).',
        'Missing hidden premise (*ought*): "Whatever happens frequently in nature is morally *good* to copy."',
        'Stress-test the hidden premise: parasites, cancer, rabies, and infanticide are 100% "natural"—yet nobody thinks we ought to stop inventing antibiotics!',
        'Separate description from prescription: state biological facts clearly, then defend moral values transparently on their own merits (fairness, harm reduction, dignity).',
      ],
      result:
        'Spotting the *is–ought gap* prevents sloppy science-washing—stopping debaters from disguising value preferences as indisputable "laws of nature."',
    },
    deepDive: [
      'Moore\'s *Open Question Argument* targets crude naturalism (identifying "good" with any single raw property like "pleasure" always leaves an intelligible question: "Sure it\'s pleasurable, *but is it good?*"). Metaethical stances divide between *cognitivism* (moral claims express truth-apt beliefs—subdividing into moral realism, constructivism, and Mackie\'s *Error Theory*, claiming moral statements are truth-apt yet systematically false!) and *non-cognitivism / expressivism* (moral sentences express emotional attitudes or plans rather than facts—navigating the *Frege–Geach embedding problem*).',
      'Evolutionary debunking arguments challenge moral realism by asking whether fitness-tracking moral intuitions track *mind-independent* moral truth at all—realists reply that math and logic evolved partially for survival too yet still latch onto objective truths via reflective reasoning (*reflective equilibrium*).',
    ],
    commonPitfall:
      'Equating *moral disagreement* across cultures with proof that moral truth doesn\'t exist—societies violently disagreed about Earth\'s shape and disease germs for millennia without reality turning into a matter of personal taste.',
    frontier:
      'Building transparent ethical governance for gene editing, autonomous weapons, geoengineering, and digital welfare metrics without erasing pluralism.',
  },
  'phil-08': {
    fromScratch: [
      'Political and social philosophy asks how a *large diverse group* who wildly disagree about religion, taste, and happiness can live together fairly under shared rules. Two titanic values pull constantly against each other: **liberty** (room to run your own life free of interference) and **equality / justice** (ensuring nobody gets crushed by accidents of birth, poverty, or rigging).',
      'Isaiah Berlin split liberty cleanly in two: *negative liberty* ("nobody is locking me in a cage or banning my book"—freedom **from** obstacles) and *positive liberty* ("I actually have food, schooling, and health so my choices are real"—freedom **to** flourish). Nearly every fierce modern political clash boils down to weighing those two freedoms differently.',
    ],
    analogy:
      'Two runners told "No wall stands in front of you—run freely!" enjoy negative liberty; adding shoes, breakfast, and a smooth track for the runner born barefoot tackles positive liberty.',
    workedExample: {
      title: 'Testing John Stuart Mill\'s Harm Principle on personal freedom',
      setup:
        'A majority dislikes how a neighbor paints their house purple, what music they listen to privately, or their risky solo rock-climbing hobby. May the law ban it?',
      steps: [
        'Apply Mill\'s *Harm Principle* (*On Liberty*, 1859): the *only* rightful excuse for society coercing a competent adult against their will is **preventing harm to others**.',
        'Check purple house & private music: causing mild annoyance or offending taste is *not* concrete harm $\\implies$ tolerate peacefully!',
        'Check hard boundary cases: what about drunk driving (clear risk to pedestrians!), seatbelts (shared emergency-room costs!), or secondhand smoke (physical lung harm)?',
        'Notice why debate never dies: nearly everyone endorses the Harm Principle in theory—then battles furiously over *what counts as "harm"*!',
      ],
      result:
        'Mill established the baseline presumption *in favor of liberty*—putting the heavy burden of proof squarely on anyone wishing to reach for state coercion.',
    },
    deepDive: [
      'Modern distributive justice forms a rich triangle: **Rawlsian egalitarian liberalism** (*justice as fairness*—basic liberties + fair equality of opportunity + difference principle), **Nozickian libertarianism** (*entitlement theory*—if acquisition and transfer are just, forced redistribution violates self-ownership; Wilt Chamberlain example), and **Capabilities Approach** (Amartya Sen & Martha Nussbaum—measuring real *substantive freedoms* people can actually enact, like nourishment, mobility, literacy, and dignity, rather than bare cash or raw GDP).',
      'Communitarian critiques (MacIntyre, Taylor, Walzer) argue atomized "unencumbered selves" ignore how shared communities forge identity and obligations; civic republicans (Pettit) reframe liberty as *non-domination*—not merely avoiding current interference, but ensuring *no arbitrary master even holds the unchecked power to interfere* (the gentle master paradox).',
    ],
    commonPitfall:
      'Mistaking *equal moral dignity* ("every human deserves equal respect and voice") for claiming *identical talents, tastes, or outcomes*—every serious political philosopher keeps those sharply separate.',
    frontier:
      'Adapting classical national social-contract theories to global migration, stateless refugees, transnational tech monopolies, and intergenerational climate justice.',
  },
  'phil-09': {
    fromScratch: [
      'Language feels effortless—yet how does a puff of air ("water") or pixels on glass suddenly latch onto wet liquid, fictional wizards, or false statements? *Philosophy of language* explores **meaning, truth, and reference**. Its classic puzzle: **"The Morning Star"** and **"The Evening Star"** both point to the exact same planet (*Venus*). So why does saying "The Morning Star is the Morning Star" feel boring while "The Morning Star is the Evening Star" was an exciting astronomical discovery?',
      'Gottlob Frege cracked it by splitting meaning into **Sense** (*mode of presentation*—the mental lens, "brightest dot at dawn") and **Reference** (the actual physical planet out in space). Same planet, two different lenses!',
    ],
    analogy:
      'Reference is the actual locked house at 42 Oak Street; *Sense* is the directions you use to walk there ("turn left at the bakery" vs. "two blocks behind the park")—different paths pointing to the exact same front door.',
    workedExample: {
      title: 'Catching hidden implied meaning with Grice\'s conversational maxims',
      setup:
        'A professor writes a 1-line job recommendation letter for a philosophy PhD student: *"Mr. Smith has excellent handwriting and is always punctual."*',
      steps: [
        'Check literal semantics: every word is 100% glowing and flattering!',
        'Apply Paul Grice\'s *Cooperative Principle* (*Quantity* maxim: give as much relevant info as needed; *Relevance* maxim).',
        'Spot the glaring violation: why mention *handwriting* for a philosophy job and stay dead silent on research, logic, and teaching?',
        'Infer the *conversational implicature*: "He is terrible at philosophy—do not hire him!"',
      ],
      result:
        'Human communication runs heavily on *pragmatics*—sharing far more meaning by what rules speakers deliberately bend than by literal dictionary definitions alone.',
    },
    deepDive: [
      '20th-century reference theory pitted *descriptivism* (Frege/Russell: a name like "Aristotle" secretly means a cluster of descriptions like "teacher of Alexander") against *causal–historical direct reference* (Kripke\'s *Naming and Necessity*, Putnam\'s *Twin Earth*: names act as *rigid designators* picking out the same entity across all possible worlds via an initial baptismal link—"meanings just ain\'t in the head!").',
      'J. L. Austin\'s *Speech Act Theory* shattered the myth that sentences merely *describe* reality: saying "I do," "I promise," or "Court is adjourned" *performs* institutional acts (*performatives*), analyzed via locutionary (words said), illocutionary (force intended), and perlocutionary (effect triggered). Late Wittgenstein inverted his own early picture theory (*Tractatus*), viewing language as diverse rule-governed *language games* ("meaning is use").',
    ],
    commonPitfall:
      'Assuming a single word carries one eternal, pure "true dictionary essence" frozen forever—meaning continuously shifts with context, speakers\' intentions, and communal practice (*semantic drift*).',
    frontier:
      'Debating whether statistical large language models trained strictly on text form genuinely *referential* meaning without causal physical grounding in the world.',
  },
  'phil-10': {
    fromScratch: [
      'What makes astronomy **science** and astrology **pseudoscience**—even though both talk about stars, charts, and jargon? Karl Popper proposed the classic *demarcation test*: **falsifiability**. A genuine scientific claim sticks its neck out and specifies clear observations that would prove it **wrong** (like Einstein risking General Relativity on a 1919 solar eclipse). If a theory explains away *every* possible outcome ("heads proves me right, tails shows hidden negative energy!"), it isn\'t science—it\'s armor-plated storytelling.',
      'Yet real science is subtler than one lone experiment killing a grand theory. Thomas Kuhn revealed science alternates between calm *normal science* (solving puzzles inside a shared textbook framework or *paradigm*) and dramatic *paradigm shifts* (like moving from Newton to Einstein or continental fixity to plate tectonics) once stubborn unexplained anomalies pile too high to sweep under the rug.',
    ],
    analogy:
      'Science is like checking a wooden deck by jumping hard on suspect boards trying to break them; pseudoscience paints glowing stickers over weak boards and strictly bans jumping.',
    workedExample: {
      title: 'Why one failed observation doesn\'t immediately kill a great theory (Duhem–Quine)',
      setup:
        'In the 1840s, astronomers noticed Uranus\'s orbit failed to match Newton\'s equations perfectly. Did scientists throw Newton in the trash?',
      steps: [
        'Spot the *Duhem–Quine holism problem*: no hypothesis enters a lab naked! Testing Newton quietly bundles *auxiliary assumptions* ("our telescopes work," "no unseen eighth planet exists").',
        'A mismatch only proves *something in the bundle* failed—not strictly the core law!',
        'Astronomers kept Newton and predicted a hidden outer planet tugging on Uranus $\\implies$ pointed telescopes there and discovered **Neptune** (1846)!',
        'Contrast Mercury\'s later tiny wobble: hunting an inner planet "Vulcan" failed completely—forcing Einstein\'s new paradigm (*General Relativity*) in 1915.',
      ],
      result:
        'Mature science uses *progressive* prediction (Imre Lakatos: discovering brand-new things like Neptune!) rather than frantic *ad-hoc* excuses patched afterward.',
    },
    deepDive: [
      'Hume\'s *Problem of Induction* haunts science to this day, alongside Nelson Goodman\'s *Grue Paradox* (showing raw past data fits infinitely many conflicting future projections unless background constraints favor "projectible" predicates). Modern *scientific realism* (pointing to the "no-miracles" argument—GPS relies on relativity to incredible precision!) faces *pessimistic meta-induction* (past successful theories like caloric fluid and luminiferous aether were eventually discarded as literally false—prompting *structural realism*: equations survive even when hidden metaphors flip).',
      'Bayesian philosophy of science formalizes evidential confirmation cleanly via likelihood ratios and prior plausibility, dissolving rigid Popperian binaries while explaining why extraordinary claims demand extraordinary evidence and why *values* inevitably shape risk thresholds (*inductive risk*: deciding how confident to be before approving a vaccine vs. pausing a trial).',
    ],
    commonPitfall:
      'Dismissing a proven theory by chanting "it\'s just a *theory*!"—in science, a **theory** (evolution, gravity, germ theory, plate tectonics) is the *highest* rank of deeply tested, unifying explanatory framework, not a casual wild guess.',
    frontier:
      'Clarifying standards of scientific explanation and reproducibility inside data-intensive fields (genomics, climate ensembles, AI interpretability) where direct closed-form equations give way to huge simulations.',
  },
  'phil-11': {
    fromScratch: [
      'You can hold *two apples*, yet have you ever bumped into the pure number **2** floating in a grocery aisle? Philosophy of mathematics asks what numbers, infinity, and circles actually *are*—and why abstract symbols dreamed up on chalkboards predict planetary orbits and bridge vibrations with eerie perfection (*the unreasonable effectiveness of mathematics*).',
      'Three classic camps duel over math\'s foundation. *Platonists* say mathematical truths sit eternally *out there* waiting to be **discovered**. *Formalists* treat math like an intricate chess game shuffling meaningless symbols under agreed rules (*invented*). *Intuitionists* insist a mathematical object exists only once you explicitly *construct* a step-by-step recipe to build it—rejecting weird proofs by contradiction that never show you the actual item!',
    ],
    analogy:
      'Is $\\pi = 3.14159\\dots$ like an uncharted island explorers sailed up to and mapped (*discovered*), or like the offside rule in soccer agreed around a committee table (*invented*)? Both sides feel strangely half right!',
    workedExample: {
      title: 'How Russell\'s Paradox toppled naive set theory in one sentence',
      setup:
        'Early logicians assumed any clear English rule defines a valid set ("the set of all cats"). Then Bertrand Russell asked about a mischievous set: **$R$ = the set of all sets that do NOT contain themselves.**',
      steps: [
        'Ask: **Is $R$ inside $R$?**',
        'Suppose YES ($R \\in R$): by definition, members of $R$ do *not* contain themselves $\\implies$ contradiction ($R \\notin R$)!',
        'Suppose NO ($R \\notin R$): then $R$ satisfies its own rule ("does not contain itself") $\\implies$ so $R$ *must* be inside $R$ ($R \\in R$)! Contradiction!',
        'Compare the everyday echo (*Barber Paradox*): a village barber shaves everyone who doesn\'t shave themselves—who shaves the barber?',
      ],
      result:
        'One tiny self-reference bomb forced mathematicians to rebuild all of modern foundations cleanly using restricted axioms (*ZFC set theory*), banning reckless unrestricted comprehension.',
    },
    deepDive: [
      'Kurt Gödel\'s *Incompleteness Theorems* (1931) famously torpedoed Hilbert\'s dream of a single complete, self-verifying axiom system for all arithmetic: any sufficiently expressive consistent formal system necessarily contains true arithmetical statements *unprovable inside itself* (First Theorem), and cannot prove its own consistency internally (Second Theorem).',
      'Indispensability arguments (Quine–Putnam) push back against pure fictionalism: because physics cannot even state conservation laws without real numbers and Hilbert spaces, accepting science commits us to *some* mathematical ontology. Structuralism (Benacerraf\'s dilemma: is the number 2 literally $\\{\\emptyset, \\{\\emptyset\\}\\}$ or $\\{\\{\\emptyset\\}\\}$?) shifts focus away from isolated objects onto abstract *relational patterns* invariant across representations.',
    ],
    commonPitfall:
      'Abusing Gödel\'s Incompleteness Theorems to claim "logic is broken," "human minds must be magical quantum souls," or "nothing can be proved"—Gödel\'s theorems apply strictly to specific formal axiomatic systems rich enough for Peano arithmetic, leaving everyday proofs and Euclidean geometry fully complete and decidable.',
    frontier:
      'Assessing how computer-assisted *interactive theorem provers* (Lean, Coq) and AI proof-generators alter what counts as mathematical understanding, certainty, and surveyability.',
  },
  'phil-12': {
    fromScratch: [
      '*Aesthetics* explores art, beauty, taste, and why a mournful song or rusted metal sculpture can move strangers to tears—asking whether aesthetic value lives strictly inside each viewer\'s eye (*pure subjectivity*) or rests on real craft, tension, and shared human perception. *Existentialism* (Kierkegaard, Nietzsche, Sartre, Camus, Beauvoir) confronts life\'s biggest human shock: we wake up inside a universe with **no printed instruction manual** telling us who to be.',
      'Sartre summarized existentialism in one punchy line: *"existence precedes essence."* Unlike a paper-knife designed *before* it is built for a fixed job, you arrive first—and carve your own meaning through real committed choices, owning your freedom rather than hiding behind excuses (*"bad faith"*). Meanwhile, global traditions—Confucian harmony, Daoist effortless flow (*wu wei*), Buddhist non-self (*anatta*) and impermanence, Ubuntu (*"I am because we are"*)—enrich all of philosophy far beyond European salons.',
    ],
    analogy:
      'A coffee mug has its purpose stamped before the clay dries; existentialism says human life arrives like an empty wooden canvas where refusing to paint *is still painting* a choice.',
    workedExample: {
      title: 'Reading Camus\'s Absurd Hero vs. nihilism',
      setup:
        'Humans fiercely crave clear ultimate cosmic meaning—while the vast silent universe offers no neat grand script. Albert Camus calls that collision **the Absurd**.',
      steps: [
        'Spot escape #1 (*physical suicide*): surrendering completely—rejects life instead of answering the tension.',
        'Spot escape #2 (*philosophical leap*): inventing comforting illusions to dodge honest uncertainty.',
        'Camus\'s third path (*revolt, freedom, passion*): stare honestly at the silence **without** despairing, savoring present beauty, friendship, art, and solidarity fiercely anyway.',
        'Image of Sisyphus: forever pushing a boulder uphill only to watch it roll back down—yet refusing to break, imagining him *happy* inside the dignified struggle itself.',
      ],
      result:
        'Existentialism isn\'t gloomy defeatism; stripped of fake cosmic guarantees, *ordinary kindness, love, and creation* shine even more sharply.',
    },
    deepDive: [
      'Aesthetic theory navigates Hume\'s paradox of taste (balancing subjective sentiment against "true judges" trained in delicacy and comparison), Kant\'s *disinterested pleasure* and the *Sublime* (overwhelming scale triggering simultaneous awe and rational elevation), Danto\'s *Institutional Theory* explaining why Andy Warhol\'s *Brillo Box* counts as art while a grocery-warehouse carton does not, and everyday aesthetics.',
      'Phenomenology (Husserl, Heidegger, Merleau-Ponty) anchors existential thought rigorously in lived first-person experience (*being-in-the-world*, embodied perception), while Beauvoir\'s *The Second Sex* ("One is not born, but rather becomes, a woman") fused existential freedom directly with structural social critique—demonstrating how unequal institutions narrow the concrete situations inside which different people exercise agency.',
    ],
    commonPitfall:
      'Confusing *existentialism* with bleak *nihilism* ("nothing matters, give up")—existentialists insist meaning isn\'t *handed down automatically*, which makes our real-world choices and care for others *infinitely* urgent rather than pointless.',
    frontier:
      'Expanding comparative *world philosophy* equitably—putting African *Ubuntu*, Indian *Advaita/Buddhism*, Indigenous relational ontologies, and East Asian traditions directly in dialogue on equal analytical footing.',
  },
};
