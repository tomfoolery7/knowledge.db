import type { Chapter } from '../types';

export const LAW_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'law-07', number: '07', slug: 'international-law-treaties-global-institutions', part: 'Law & Legal Systems', domain: 'International Law',
    title: 'International Law, Treaties & Global Institutions',
    subtitle: 'Treaties, customary law, UN Charter, ICJ, ICC, humanitarian law, and WTO.',
    summary: 'How binding cross-border norms operate despite sovereign states remaining both makers and subjects.',
    readTime: '6 min read',
    sections: [
      { id: 'sources-il', title: 'Treaties, Custom, and Compliance Without Police', paragraphs: [
        'International law rests on *treaties* (explicit written consent) and *customary international law* (consistent state practice accepted as binding). Most nations obey most treaties most of the time because reputation, trade reciprocity, and predictable shipping lanes serve long-term national interest.'
      ], keyPoints: [
        { term: 'Treaty', detail: 'Formal binding written agreement negotiated and ratified between sovereign states.' },
        { term: 'Customary International Law', detail: 'Unwritten norms binding states through widespread consistent practice and legal belief.' },
      ] },
      { id: 'courts-ihl', title: 'Humanitarian Law and Global Courts', paragraphs: [
        'The *Geneva Conventions* govern armed conflict—shielding civilians, medics, and prisoners. The *ICJ* adjudicates state disputes while the *ICC* prosecutes individual war crimes, genocide, and crimes against humanity under complementarity.'
      ], keyPoints: [
        { term: 'Geneva Conventions', detail: 'Core treaties codifying humanitarian protection for civilians and wounded in war.' },
        { term: 'Jus Cogens', detail: 'Peremptory global norms (no genocide, torture, slavery) allowing zero treaty opt-out.' },
      ] },
      { id: 'courts-diff', title: 'Global Courts Compared', paragraphs: [
        'Jurisdiction remains uneven where major powers withhold consent—exposing structural enforcement limits.'
      ], comparison: { heading: 'Key International Courts', columns: ['Court', 'Who Appears?', 'Core Mandate'], rows: [['ICJ (The Hague)', 'Sovereign states', 'Borders, treaties, maritime law'], ['ICC (The Hague)', 'Individuals', 'Genocide, war crimes'], ['WTO Panels', 'Trading members', 'Tariff & trade disputes']] } },
    ],
    thinkers: [
      { name: 'Hugo Grotius', years: '1583–1645', contribution: 'Laid foundations for international maritime law and just-war restraint.' },
      { name: 'Raphael Lemkin', years: '1900–1959', contribution: 'Coined “genocide” and spearheaded the 1948 UN Genocide Convention.' },
    ],
    coreTerms: ['Treaty', 'Customary International Law', 'Geneva Conventions', 'Jus Cogens', 'International Criminal Court', 'Jurisdiction'],
    takeaways: ['International law binds through reciprocity and reputation rather than global sheriffs.', 'Jus cogens rules prohibit genocide, torture, and slavery unconditionally.', 'ICJ judges states; ICC prosecutes accountable individual leaders.'],
  },
  {
    id: 'law-08', number: '08', slug: 'rule-of-law-legal-systems-stare-decisis', part: 'Law & Legal Systems', domain: 'Legal Systems',
    title: 'Rule of Law, Legal Systems & Stare Decisis',
    subtitle: 'Common law vs. civil law, precedent, statutory interpretation, and judicial independence.',
    summary: 'How predictable impartial courts restrain rulers and enable strangers to trust contracts.',
    readTime: '6 min read',
    sections: [
      { id: 'rule-of-law', title: 'Rule of Law vs. Rule by Law', paragraphs: [
        'Under the *rule of law*, even the highest official answers equally to public, prospective, impartial statutes (*not* secret arbitrary decrees). *Common law* evolves via binding judge-made precedent (*stare decisis*), while *civil law* relies primarily on comprehensive codified statutes applied by investigative judges.'
      ], keyPoints: [
        { term: 'Rule of Law', detail: 'Supremacy of public, predictable, equal law binding rulers and citizens alike.' },
        { term: 'Stare Decisis', detail: 'Common-law doctrine requiring courts to follow prior binding precedent on similar facts.' },
      ] },
      { id: 'interpretation', title: 'Interpreting Ambiguous Text', paragraphs: [
        'Judges navigate vague clauses through *textualism* (plain statutory meaning), *originalism*, or *purposive* interpretation aligned with constitutional principles.'
      ], keyPoints: [
        { term: 'Common Law', detail: 'Legal tradition growing incrementally from binding appellate judicial precedents.' },
        { term: 'Civil Law', detail: 'Codified legal tradition rooted in Roman statutes prioritizing comprehensive written codes.' },
      ] },
      { id: 'traditions', title: 'Two Great Legal Families', paragraphs: [
        'Modern commercial jurisdictions increasingly blend statutory codes with reliable published judicial reasoning.'
      ], comparison: { heading: 'Common vs. Civil Law', columns: ['Trait', 'Common Law', 'Civil Law'], rows: [['Primary source', 'Appellate precedent', 'Written statutory code'], ['Trial style', 'Adversarial lawyers', 'Inquisitorial judge'], ['Examples', 'UK, US, India, Canada', 'France, Germany, Japan']] } },
    ],
    thinkers: [
      { name: 'William Blackstone', years: '1723–1780', contribution: 'Systematized English common law shaping constitutional and private doctrine.' },
      { name: 'H. L. A. Hart', years: '1907–1992', contribution: 'Refined legal positivism distinguishing primary conduct rules from secondary authority rules.' },
    ],
    coreTerms: ['Rule of Law', 'Stare Decisis', 'Common Law', 'Civil Law', 'Judicial Independence', 'Textualism'],
    takeaways: ['Rule by law weaponizes statutes for rulers; rule of law binds rulers underneath law.', 'Precedent delivers predictability so citizens and businesses can plan decades ahead.', 'Judicial independence protects minorities when temporary majorities overreach.'],
  },
  {
    id: 'law-09', number: '09', slug: 'constitutional-law-judicial-review-rights', part: 'Law & Legal Systems', domain: 'Constitutional Law',
    title: 'Constitutional Law, Judicial Review & Rights',
    subtitle: 'Entrenched charters, judicial review, proportionality, free speech, and equal protection.',
    summary: 'Higher law shielding fundamental rights and institutional guardrails from passing legislative moods.',
    readTime: '6 min read',
    sections: [
      { id: 'higher-law', title: 'Constitutions and Judicial Review', paragraphs: [
        'A *constitution* sits above ordinary statutes, requiring supermajorities to amend so rights cannot be wiped away by simple majorities. *Judicial review* empowers courts to strike down unconstitutional statutes—balancing democratic elections against entrenched minority protections.'
      ], keyPoints: [
        { term: 'Judicial Review', detail: 'Court authority to invalidate statutes or executive acts violating higher constitutional law.' },
        { term: 'Proportionality', detail: 'Global rights test asking whether a limit pursues a legitimate aim by least-intrusive means.' },
      ] },
      { id: 'rights-conflicts', title: 'Competing Fundamental Rights', paragraphs: [
        'Absolute rights collide routinely (free speech vs. reputation, religious exemption vs. equal protection). Courts deploy tiered *scrutiny* or structured *proportionality* balancing to protect core dignity while accommodating genuine public needs.'
      ], keyPoints: [
        { term: 'Equal Protection', detail: 'Constitutional mandate forbidding arbitrary unequal legal treatment of citizens.' },
        { term: 'Strict Scrutiny', detail: 'Demanding judicial test requiring compelling interest and narrow tailoring on core rights.' },
      ] },
      { id: 'review-types', title: 'Counter-Majoritarian Tension', paragraphs: [
        'Judicial independence guards rights effectively only when courts maintain broad public legitimacy and restraint.'
      ], comparison: { heading: 'Rights Frameworks', columns: ['Test', 'Region', 'Core Question'], rows: [['Tiered scrutiny', 'United States', 'Compelling aim + narrow fit?'], ['Proportionality', 'EU / Canada / SA', 'Balanced least-intrusive restriction?']] } },
    ],
    thinkers: [
      { name: 'Hans Kelsen', years: '1881–1973', contribution: 'Pioneered dedicated constitutional courts anchoring European judicial review.' },
      { name: 'Aharon Barak', years: 'b. 1936', contribution: 'Codified structured proportionality balancing across comparative constitutionalism.' },
    ],
    coreTerms: ['Judicial Review', 'Proportionality', 'Equal Protection', 'Strict Scrutiny', 'Constitution', 'Fundamental Rights'],
    takeaways: ['Constitutions pre-commit democracies against sudden panic-driven rights erosion.', 'Proportionality and tiered scrutiny force governments to justify every rights restriction.', 'Courts depend ultimately on civic respect for losing rulings to enforce decrees.'],
  },
  {
    id: 'law-10', number: '10', slug: 'administrative-regulatory-law', part: 'Law & Legal Systems', domain: 'Administrative Law',
    title: 'Administrative & Regulatory Law',
    subtitle: 'Delegation, notice-and-comment rulemaking, due process, judicial deference, and transparency.',
    summary: 'Legal guardrails keeping unelected technical agencies accountable, transparent, and fair.',
    readTime: '6 min read',
    sections: [
      { id: 'notice-comment', title: 'Rulemaking, Delegation, and Accountability', paragraphs: [
        'Modern parliaments cannot micromanage aircraft safety or clean-water chemistry. They *delegate* bounded authority to expert agencies governed by *administrative law*: agencies must publish drafts, invite *notice-and-comment* public input, explain scientific reasoning, and avoid *arbitrary and capricious* decisions.'
      ], keyPoints: [
        { term: 'Notice-and-Comment', detail: 'Transparent rulemaking step inviting public evidence and critiques before final rules take force.' },
        { term: 'Administrative Law', detail: 'Legal rules governing procedure, fairness, and judicial review of executive agencies.' },
      ] },
      { id: 'deference-review', title: 'Judicial Deference and Standing', paragraphs: [
        'Courts constantly calibrate how far to defer to agency technical expertise versus policing statutory limits strictly, keeping the administrative state tethered directly to elected legislation.'
      ], keyPoints: [
        { term: 'Arbitrary & Capricious', detail: 'Review standard overturning agency rules lacking rational evidence or explanation.' },
        { term: 'Standing', detail: 'Requirement that a plaintiff show concrete personal injury before suing in court.' },
      ] },
      { id: 'admin-checks', title: 'Balancing Speed and Fairness', paragraphs: [
        'Too little procedure invites abuse; endless veto points stall vital housing, energy, and transit infrastructure.'
      ], comparison: { heading: 'Agency Accountability Tools', columns: ['Tool', 'Controller', 'Effect'], rows: [['Notice-and-comment', 'Public / experts', 'Surfaces flaws before enactment'], ['Hard-look review', 'Courts', 'Blocks unsupported decrees'], ['FOIA / open records', 'Press & citizens', 'Deters hidden favors']] } },
    ],
    thinkers: [
      { name: 'A. V. Dicey', years: '1835–1922', contribution: 'Debated how administrative discretion squares cleanly with ordinary rule of law.' },
      { name: 'Cass Sunstein', years: 'b. 1954', contribution: 'Integrated behavioral insights and cost–benefit oversight into modern regulatory review.' },
    ],
    coreTerms: ['Notice-and-Comment', 'Administrative Law', 'Arbitrary & Capricious', 'Standing', 'Delegation Doctrine', 'Judicial Deference'],
    takeaways: ['Administrative procedure forces expert agencies to show their math publicly.', 'Excessive procedural litigation can accidentally paralyze public-interest building.', 'Standing limits ensure courts resolve real disputes rather than abstract political quarrels.'],
  },
  {
    id: 'law-11', number: '11', slug: 'private-law-contracts-torts-property', part: 'Law & Legal Systems', domain: 'Private Law',
    title: 'Private Law: Contracts, Torts & Property',
    subtitle: 'Offer/acceptance/consideration, breach remedies, negligence, strict liability, and property rights.',
    summary: 'Everyday civil rules enabling strangers to trade, invest, compensate accidents, and protect ownership.',
    readTime: '6 min read',
    sections: [
      { id: 'contracts-property', title: 'Contracts and Property Architecture', paragraphs: [
        'Private law orchestrates voluntary cooperation. A binding *contract* requires offer, acceptance, mutual intent, and bargained *consideration*—enforced via *expectation damages* compensating promised value. Clear *property rights* reduce conflict and unlock collateralized investment.'
      ], keyPoints: [
        { term: 'Consideration', detail: 'Mutual bargained-for exchange distinguishing enforceable contracts from naked gifts.' },
        { term: 'Expectation Damages', detail: 'Standard contract remedy placing injured parties where full performance would have.' },
      ] },
      { id: 'torts', title: 'Torts: Negligence and Strict Liability', paragraphs: [
        '*Tort law* remedies non-contractual civil wrongs. *Negligence* demands four elements: duty, breach of reasonable care, causation, and actual harm. Ultra-hazardous activities and defective products trigger *strict liability* regardless of careful intent.'
      ], keyPoints: [
        { term: 'Negligence', detail: 'Civil tort liability for failing to exercise reasonable care, foreseeably causing harm.' },
        { term: 'Strict Liability', detail: 'Automatic responsibility for injuries from dangerous activities or defective goods without fault.' },
      ] },
      { id: 'private-grid', title: 'Three Pillars of Private Law', paragraphs: [
        'Contracts enable future promises; torts price carelessness; property marks boundaries of control.'
      ], comparison: { heading: 'Private Law Pillars', columns: ['Field', 'Core Question', 'Typical Remedy'], rows: [['Contract', 'Was a promise broken?', 'Expectation damages'], ['Tort', 'Was a stranger injured?', 'Compensatory payout'], ['Property', 'Who holds exclusive use?', 'Injunction / title']] } },
    ],
    thinkers: [
      { name: 'Oliver Wendell Holmes Jr.', years: '1841–1935', contribution: 'Reframed contract and tort law around objective standards and social experience.' },
      { name: 'Guido Calabresi', years: 'b. 1932', contribution: 'Showed tort rules allocate accident risk to the “cheapest cost avoider.”' },
    ],
    coreTerms: ['Consideration', 'Expectation Damages', 'Negligence', 'Strict Liability', 'Property Rights', 'Tort'],
    takeaways: ['Enforceable contracts let strangers trust multi-year commitments safely.', 'Negligence requires duty, breach, causation, and proven injury—never outrage alone.', 'Clear property registries underpin mortgages, small businesses, and long-horizon care.'],
  },
  {
    id: 'law-12', number: '12', slug: 'criminal-law-evidence-due-process', part: 'Law & Legal Systems', domain: 'Criminal Law',
    title: 'Criminal Law, Evidence & Due Process',
    subtitle: 'Actus reus, mens rea, burdens of proof, presumption of innocence, exclusion, and sentencing.',
    summary: 'Strict constitutional shields limiting state punishment to proven culpable acts.',
    readTime: '7 min read', relatedModel: 'burden-proof',
    sections: [
      { id: 'elements-mens', title: 'Actus Reus and Mens Rea', paragraphs: [
        'Serious criminal liability requires both a prohibited physical act (*actus reus*) and a culpable mental state (*mens rea*—purpose, knowledge, recklessness, or negligence). Punishing involuntary thoughts or pure accidents violates foundational fairness.'
      ], keyPoints: [
        { term: 'Mens Rea', detail: 'Guilty state of mind required alongside a wrongful act for most criminal offenses.' },
        { term: 'Actus Reus', detail: 'Voluntary prohibited physical conduct or legal omission forming crime’s action element.' },
      ] },
      { id: 'burdens-due-process', title: 'Due Process and Burdens of Proof', paragraphs: [
        'Because state prison strips liberty permanently, criminal prosecution faces the highest evidentiary bar: *beyond a reasonable doubt*—far above civil *preponderance of the evidence* (>50%). *Due process* guarantees counsel, impartial trials, and confrontation of witnesses.'
      ], keyPoints: [
        { term: 'Beyond a Reasonable Doubt', detail: 'Highest legal proof standard protecting innocent defendants from wrongful conviction.' },
        { term: 'Due Process', detail: 'Fair procedural safeguards required before the state may strip life, liberty, or property.' },
      ] },
      { id: 'proof-ladder', title: 'Asymmetric Error Values', paragraphs: [
        'Criminal trials intentionally err toward acquitting the guilty over imprisoning the innocent (Blackstone’s ratio).'
      ], comparison: { heading: 'Legal Proof Standards', columns: ['Standard', 'Context', 'Approximate Bar'], rows: [['Preponderance', 'Civil torts / contracts', '>50% more likely than not'], ['Clear & convincing', 'Fraud / civil liberty', 'High firm belief (~75%)'], ['Beyond reasonable doubt', 'Criminal conviction', 'No reasonable alternative']] } },
    ],
    thinkers: [
      { name: 'Cesare Beccaria', years: '1738–1794', contribution: 'Condemned torture and argued proportionate, certain punishment deters fairly.' },
      { name: 'William Blackstone', years: '1723–1780', contribution: 'Formulated the presumption favoring acquittal over wrongful conviction.' },
    ],
    coreTerms: ['Mens Rea', 'Actus Reus', 'Beyond a Reasonable Doubt', 'Due Process', 'Exclusionary Rule', 'Presumption of Innocence'],
    takeaways: ['Most crimes demand both a voluntary wrongful act *and* a culpable mental state.', 'Proof standards rise sharply with the severity of liberty or reputation at stake.', 'Procedural fairness restrains state error even when accusations feel obvious.'],
  },
];
