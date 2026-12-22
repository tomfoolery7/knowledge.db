import type { Chapter } from '../types';

export const PHILOSOPHY_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'phil-01', number: '01', slug: 'ancient-philosophy-presocratics-plato-aristotle', part: 'Foundations, Mind & Knowledge', domain: 'Ancient Philosophy',
    title: 'Ancient Philosophy: Presocratics, Plato & Aristotle',
    subtitle: 'Naturalistic archê, Socratic elenchus, Platonic Forms, Aristotelian hylomorphism, and four causes.',
    summary: 'How Greek thinkers replaced mythic explanation with reasoned inquiry into nature, virtue, and reality.',
    readTime: '7 min read',
    sections: [
      { id: 'presocratics-socrates', title: 'From Mythos to Logos and the Socratic Method', paragraphs: [
        'Presocratic philosophers like Thales, Heraclitus, and Parmenides sought the rational *archê*—underlying principle—behind change and permanence. Socrates pivoted inquiry toward human virtue via *elenchus*: relentless cross-examination exposing hidden contradictions inside confident everyday beliefs.'
      ], keyPoints: [
        { term: 'Socratic Elenchus', detail: 'Dialectic questioning testing definitions until contradictions force clearer thought.' },
        { term: 'Archê', detail: 'Primary substance or rational ordering principle sought by Presocratic thinkers.' },
      ] },
      { id: 'plato-aristotle', title: 'Plato’s Forms vs. Aristotle’s Substances', paragraphs: [
        'Plato separated the changing sensory world from eternal, intelligible *Forms* (Justice, Beauty, Triangle) accessible through reason. His student Aristotle pulled forms down inside concrete things (*hylomorphism*—matter fused with form) and explained every entity via *four causes*: material, formal, efficient, and final (*telos*).'
      ], keyPoints: [
        { term: 'Theory of Forms', detail: 'Platonic claim that abstract timeless universals hold fuller reality than physical copies.' },
        { term: 'Hylomorphism', detail: 'Aristotelian account treating every physical object as a union of matter and form.' },
      ] },
      { id: 'four-causes', title: 'Aristotle’s Four Explanatory Causes', paragraphs: [
        'Explaining why a bronze statue exists differs depending on whether one cites metal, shape, sculptor, or civic purpose.'
      ], comparison: { heading: 'Four Causes Framework', columns: ['Cause', 'Question Asked', 'Bronze Statue Example'], rows: [['Material', 'What is it made of?', 'Bronze alloy'], ['Formal', 'What structure defines it?', 'Athletic silhouette'], ['Efficient', 'What brought it about?', 'Sculptor’s hammer & cast'], ['Final (Telos)', 'What is its purpose?', 'Civic commemoration']] } },
    ],
    thinkers: [
      { name: 'Plato', years: 'c. 427–347 BCE', contribution: 'Founded the Academy and articulated the Theory of Forms and ideal Republic.' },
      { name: 'Aristotle', years: '384–322 BCE', contribution: 'Systematized formal logic, physics, biology, ethics, and hylomorphic metaphysics.' },
    ],
    coreTerms: ['Socratic Elenchus', 'Archê', 'Theory of Forms', 'Hylomorphism', 'Four Causes', 'Telos'],
    takeaways: ['Socrates turned ignorance into an analytical starting point rather than a failure.', 'Plato vs. Aristotle launched philosophy’s enduring tension between ideals and observation.', 'Modern science dropped final causes from physics while keeping material and efficient laws.'],
  },
  {
    id: 'phil-02', number: '03', slug: 'rationalism-empiricism-modern-foundations', part: 'Foundations, Mind & Knowledge', domain: 'Modern Philosophy',
    title: 'Rationalism, Empiricism & Modern Foundations',
    subtitle: 'Cartesian doubt, Spinoza’s monism, Locke’s tabula rasa, Hume’s skepticism, and Kant’s synthetic a priori.',
    summary: 'The seventeenth- and eighteenth-century clash over whether pure reason or sensory experience anchors certainty.',
    readTime: '7 min read',
    sections: [
      { id: 'rationalism-empiricism', title: 'Reason Alone vs. Sensory Experience', paragraphs: [
        'Continental *rationalists* (Descartes, Spinoza, Leibniz) trusted innate ideas and deductive geometry—Descartes’s radical doubt anchored certainty in *cogito, ergo sum*. British *empiricists* (Locke, Berkeley, Hume) countered that the mind opens as a *tabula rasa* (blank slate); all ideas derive ultimately from sensory impressions.'
      ], keyPoints: [
        { term: 'Rationalism', detail: 'View prioritizing pure reason and innate concepts as foundational knowledge sources.' },
        { term: 'Empiricism', detail: 'View deriving all substantive knowledge ultimately from sensory observation.' },
      ] },
      { id: 'kant-synthesis', title: 'Kant’s Copernican Revolution', paragraphs: [
        'Hume awoke Immanuel Kant by showing sense data alone never reveal necessary causation. Kant resolved the impasse via *transcendental idealism*: our minds do not passively photograph reality—they actively structure raw input through innate forms of space, time, and causality, yielding *synthetic a priori* knowledge.'
      ], keyPoints: [
        { term: 'Tabula Rasa', detail: 'Lockean thesis that humans enter life without innate propositional content.' },
        { term: 'Synthetic A Priori', detail: 'Substantive truths knowable prior to specific observation (e.g., Kantian geometry).' },
      ] },
      { id: 'modern-table', title: 'Three Early Modern Bridges', paragraphs: [
        'Each camp answered the reliability of human knowledge from an opposite epistemic foothold.'
      ], comparison: { heading: 'Modern Epistemic Traditions', columns: ['Tradition', 'Primary Source', 'Key Representative'], rows: [['Rationalism', 'Deduction & innate reason', 'Descartes, Spinoza'], ['Empiricism', 'Observation & habit', 'Locke, Hume'], ['Critical Philosophy', 'Mind-structured experience', 'Immanuel Kant']] } },
    ],
    thinkers: [
      { name: 'René Descartes', years: '1596–1650', contribution: 'Pioneered methodological skepticism, dualism, and analytic geometry.' },
      { name: 'Immanuel Kant', years: '1724–1804', contribution: 'Synthesized rationalism and empiricism via mind-active categories of experience.' },
    ],
    coreTerms: ['Rationalism', 'Empiricism', 'Tabula Rasa', 'Synthetic A Priori', 'Cogito', 'Transcendental Idealism'],
    takeaways: ['Descartes sought an indubitable axiom; Hume showed raw senses supply correlation, not necessity.', 'Kant shifted inquiry from matching mind to world toward how mind formats experience.', 'Modern empirical science borrows observation from Hume and mathematical models from Descartes.'],
  },
  {
    id: 'phil-03', number: '04', slug: 'epistemology-knowledge-justification-skepticism', part: 'Foundations, Mind & Knowledge', domain: 'Epistemology',
    title: 'Epistemology: Knowledge, Justification & Skepticism',
    subtitle: 'Justified True Belief (JTB), Gettier counterexamples, foundationalism vs. coherentism, reliabilism, and Bayesianism.',
    summary: 'What separates genuine knowledge from lucky guesses—and how we justify beliefs under radical doubt.',
    readTime: '7 min read', relatedModel: 'jtb-gettier',
    sections: [
      { id: 'jtb-gettier', title: 'Justified True Belief and Gettier Cases', paragraphs: [
        'Since Plato, *knowledge* was modeled as *Justified True Belief (JTB)*: you believe $p$, $p$ is true, and you hold good reason for $p$. In 1963 Edmund Gettier constructed three-line counterexamples where a justified belief accidentally turns out true for the wrong reason—a stopped clock read at the exact matching hour—proving JTB is insufficient.'
      ], keyPoints: [
        { term: 'Justified True Belief', detail: 'Classical tripartite analysis treating knowledge as reasoned, accurate conviction.' },
        { term: 'Gettier Problem', detail: 'Cases showing accidental truth paired with justification still fail as knowledge.' },
      ] },
      { id: 'regress-skepticism', title: 'The Agrippan Trilemma and Structure of Justification', paragraphs: [
        'Every reason demands another reason, forcing the *regress problem*: stop at self-evident axioms (*foundationalism*), loop inside a mutually supporting web (*coherentism*), or accept infinite chains. *Externalists* (reliabilism) replace internal argument with whether belief stems from a reliably truth-tracking process.'
      ], keyPoints: [
        { term: 'Foundationalism', detail: 'Structure anchoring justified beliefs on indubitable or basic non-inferential truths.' },
        { term: 'Coherentism', detail: 'Account justifying beliefs through mutual consistency across an entire belief web.' },
      ] },
      { id: 'epist-table', title: 'Modern Remedies After Gettier', paragraphs: [
        'Contemporary epistemologists add safety, reliability, or credence calibration to replace brittle certainty.'
      ], comparison: { heading: 'Epistemic Frameworks', columns: ['Theory', 'Core Requirement', 'Primary Tension'], rows: [['Foundationalism', 'Basic self-evident tier', 'What makes a belief basic?'], ['Coherentism', 'Web-wide harmony', 'Consistent fiction problem'], ['Reliabilism', 'Truth-tracking faculty', 'Defining exact process scope']] } },
    ],
    thinkers: [
      { name: 'Edmund Gettier', years: '1927–2021', contribution: 'Toppled the 2,400-year JTB definition in a famous three-page paper.' },
      { name: 'Alvin Goldman', years: '1938–2024', contribution: 'Developed process reliabilism grounding justification in causal reliability.' },
    ],
    coreTerms: ['Justified True Belief', 'Gettier Problem', 'Foundationalism', 'Coherentism', 'Reliabilism', 'Fallibilism'],
    takeaways: ['Knowledge excludes epistemic luck—true justified guesses still fall short.', 'Fallibilism allows genuine knowledge even when absolute Cartesian certainty stays unreachable.', 'Bayesian epistemology reframes belief from binary yes/no into calibrated probability credences.'],
  },
  {
    id: 'phil-04', number: '05', slug: 'metaphysics-ontology-identity-free-will', part: 'Foundations, Mind & Knowledge', domain: 'Metaphysics',
    title: 'Metaphysics, Ontology, Identity & Free Will',
    subtitle: 'Universals vs. particulars, Ship of Theseus, personal identity, determinism, libertarianism, and compatibilism.',
    summary: 'Investigating what exists fundamentally, what keeps objects and selves identical over time, and whether choices are free.',
    readTime: '7 min read',
    sections: [
      { id: 'ontology-identity', title: 'Ontology and Persistence Through Time', paragraphs: [
        '*Ontology* catalogs what exists—physical particulars, abstract numbers, or social institutions. The *Ship of Theseus* asks whether replacing every plank preserves identity or spawns a new vessel. For *personal identity*, Locke tied selfhood to psychological memory continuity, whereas bodily theorists track continuous living organism.'
      ], keyPoints: [
        { term: 'Ontology', detail: 'Branch of metaphysics cataloging basic categories and structures of being.' },
        { term: 'Personal Identity', detail: 'Criteria deciding what makes a person today identical to an earlier or future self.' },
      ] },
      { id: 'free-will', title: 'Determinism and the Free-Will Debate', paragraphs: [
        'If prior physical states plus natural laws fix every neuron firing, can you ever do otherwise? *Hard determinists* reject free will; *libertarians* posit non-deterministic agency; *compatibilists* redefine freedom around acting on your own uncoerced reasons and deliberations even inside a lawful causal universe.'
      ], keyPoints: [
        { term: 'Determinism', detail: 'Thesis that complete past states plus laws uniquely fix all future events.' },
        { term: 'Compatibilism', detail: 'Position reconciling moral agency and freedom with deterministic causal laws.' },
      ] },
      { id: 'fw-table', title: 'Three Positions on Free Will', paragraphs: [
        'Each view carries sharp consequences for legal blame, moral desert, and criminal punishment.'
      ], comparison: { heading: 'Free Will Matrix', columns: ['Position', 'Determinism True?', 'Free Will Exists?'], rows: [['Hard Determinism', 'Yes', 'No'], ['Compatibilism', 'Yes (or irrelevant)', 'Yes (reason-responsive)'], ['Libertarianism', 'No (at choice points)', 'Yes (could do otherwise)']] } },
    ],
    thinkers: [
      { name: 'Derek Parfit', years: '1942–2017', contribution: 'Challenged rigid personal identity via fission thought experiments in Reasons and Persons.' },
      { name: 'Daniel Dennett', years: '1942–2024', contribution: 'Defended evolutionary compatibilism built around control and reason-responsiveness.' },
    ],
    coreTerms: ['Ontology', 'Personal Identity', 'Determinism', 'Compatibilism', 'Ship of Theseus', 'Nominalism'],
    takeaways: ['Most professional philosophers favor compatibilism—grounding freedom in uncoerced agency.', 'Psychological continuity explains why memory loss feels deeply tied to identity shifts.', 'Ontology clarifies hidden assumptions whenever scientists debate whether fields or numbers “exist.”'],
  },
  {
    id: 'phil-05', number: '06', slug: 'philosophy-of-mind-hard-problem', part: 'Foundations, Mind & Knowledge', domain: 'Philosophy of Mind',
    title: 'Philosophy of Mind & The Hard Problem of Consciousness',
    subtitle: 'Substance dualism, physicalism, functionalism, qualia, Mary’s Room, philosophical zombies, and panpsychism.',
    summary: 'How subjective first-person experience—feeling redness or pain—fits inside an objective physical universe.',
    readTime: '7 min read',
    sections: [
      { id: 'mind-body', title: 'Dualism, Physicalism, and Functionalism', paragraphs: [
        'Descartes’s *substance dualism* split mind from matter—struggling to explain how an immaterial soul moves physical muscles. *Physicalism* identifies mental states with brain states. *Functionalism* treats mind as substrate-independent causal role (software running on neurons or potentially silicon), opening the door to computational minds.'
      ], keyPoints: [
        { term: 'Functionalism', detail: 'Theory defining mental states by their input–output causal role rather than material.' },
        { term: 'Qualia', detail: 'Intrinsic first-person subjective feels—such as the redness of red or sharpness of pain.' },
      ] },
      { id: 'hard-problem', title: 'The Hard Problem and Thought Experiments', paragraphs: [
        'David Chalmers split *easy problems* (tracking brain circuits for attention or speech) from the *hard problem*: why does physical information processing feel like *anything* from the inside? Frank Jackson’s *Mary’s Room* (a colorblind vision scientist stepping outside to see red) asks whether physical facts exhaust subjective *qualia*.'
      ], keyPoints: [
        { term: 'Hard Problem', detail: 'Explanatory gap asking why neural processing produces conscious felt experience at all.' },
        { term: 'Philosophical Zombie', detail: 'Hypothetical behavioral twin lacking any inner conscious experience.' },
      ] },
      { id: 'mind-table', title: 'Competing Theories of Consciousness', paragraphs: [
        'Every major position bites at least one counterintuitive metaphysical bullet.'
      ], comparison: { heading: 'Mind–Body Positions', columns: ['View', 'Core Claim', 'Key Challenge'], rows: [['Physicalism', 'Mind is brain activity', 'Explaining qualia gap'], ['Dualism', 'Non-physical mental realm', 'Causal interaction problem'], ['Panpsychism', 'Proto-experience ubiquitous', 'Combining micro-minds']] } },
    ],
    thinkers: [
      { name: 'Thomas Nagel', years: '1937–Present', contribution: 'Posed “What Is It Like to Be a Bat?” highlighting irreducible subjective perspective.' },
      { name: 'David Chalmers', years: '1966–Present', contribution: 'Named the hard problem of consciousness and defended property dualism.' },
    ],
    coreTerms: ['Functionalism', 'Qualia', 'Hard Problem', 'Philosophical Zombie', 'Substance Dualism', 'Intentionality'],
    takeaways: ['Correlating brain scans with reports explains behavior faster than explaining inner subjectivity.', 'Functionalism explains why machine minds remain conceptually coherent even across different hardware.', 'Consciousness studies sit at a productive frontier linking neuroscience, philosophy, and computation.'],
  },
  {
    id: 'phil-06', number: '07', slug: 'normative-ethics-virtue-deontology-utilitarianism', part: 'Ethics, Society, Language & Science', domain: 'Normative Ethics',
    title: 'Normative Ethics: Virtue, Deontology & Utilitarianism',
    subtitle: 'Aristotelian eudaimonia, Kant’s Categorical Imperative, Mill’s utility, trolley dilemmas, and moral trade-offs.',
    summary: 'Three grand frameworks deciding what makes an action right: character, duty, or total consequences.',
    readTime: '7 min read', relatedModel: 'trolley-frameworks',
    sections: [
      { id: 'three-ethics', title: 'Character, Duty, and Consequences', paragraphs: [
        '*Virtue ethics* (Aristotle) asks what habits cultivate flourishing character (*eudaimonia*) via the golden mean between extremes. *Deontology* (Kant) enforces universalizable moral duties (*Categorical Imperative*: treat persons never merely as means). *Utilitarianism* (Bentham, Mill) maximizes aggregate well-being across all sentient beings affected.'
      ], keyPoints: [
        { term: 'Categorical Imperative', detail: 'Kantian rule forbidding actions whose principle cannot consistently become universal law.' },
        { term: 'Utilitarianism', detail: 'Consequentialist ethic selecting acts that maximize impartial net well-being.' },
      ] },
      { id: 'trolley-tension', title: 'Dilemmas Exposing Framework Friction', paragraphs: [
        'Philippa Foot’s *trolley problem* isolates where intuition splits: pulling a switch diverts harm onto one to save five (favored by utilitarianism), whereas pushing a bystander uses a person directly as a tool (condemned by Kantian rights). Real medicine, triage, and policy face identical rights-versus-outcomes trade-offs.'
      ], keyPoints: [
        { term: 'Eudaimonia', detail: 'Aristotelian human flourishing realized through practiced excellence and reason.' },
        { term: 'Doctrine of Double Effect', detail: 'Distinction between intending harm as a means versus foreseeing it as a side effect.' },
      ] },
      { id: 'ethics-table', title: 'Comparing the Three Moral Lenses', paragraphs: [
        'Each framework illuminates a crucial moral dimension the other two tend to flatten.'
      ], comparison: { heading: 'Normative Traditions', columns: ['Framework', 'Primary Focus', 'Classic Vulnerability'], rows: [['Virtue Ethics', 'Agent’s character', 'Vague guidance in hard dilemmas'], ['Deontology', 'Intrinsic duty & rights', 'Inflexible under catastrophe'], ['Utilitarianism', 'Impartial outcomes', 'May sacrifice individual rights']] } },
    ],
    thinkers: [
      { name: 'Immanuel Kant', years: '1724–1804', contribution: 'Grounded universal rights and human dignity in autonomous rational duty.' },
      { name: 'John Stuart Mill', years: '1806–1873', contribution: 'Refined utilitarianism with qualitative pleasures and individual liberty.' },
    ],
    coreTerms: ['Categorical Imperative', 'Utilitarianism', 'Eudaimonia', 'Doctrine of Double Effect', 'Virtue Ethics', 'Deontology'],
    takeaways: ['Consequentialism prevents callous rule-worship; deontology guards minorities against utility math.', 'Virtue ethics explains why good judgment matters inside messy unscripted moments.', 'Most real legal and bioethical codes blend rights floors with outcome-maximizing rules.'],
  },
];
