import type { ChapterGuideMap } from '../depthHelper';

export const LAW_GUIDES: ChapterGuideMap = {
  'law-01': {
    fromScratch: [
      'Political theory asks the deepest question in public life: *Why should anyone obey a government at all?* Rather than accepting brute force ("might makes right"), *social contract* thinkers imagined free people agreeing to pool authority under shared laws to escape constant insecurity and protect basic rights—trading a slice of wild solo freedom for safety, fairness, and cooperation.',
      'A crucial distinction separates *power* (forcing compliance with guns or threats) from *legitimacy* (citizens genuinely believing the rulers hold a moral and lawful right to govern). Regimes resting solely on raw coercion are brittle and expensive; legitimate governments inspire voluntary taxpaying, jury service, and peaceful acceptance of election losses.',
    ],
    analogy:
      'Think of a city traffic light: nobody actually likes waiting at a red light at midnight, yet almost everyone stops anyway because the shared rule prevents lethal chaos at noon—and gains legitimacy when the exact same rule applies to police cars, mayors, and couriers alike.',
    workedExample: {
      title: 'Applying Rawls\'s "Veil of Ignorance" to design a fair society',
      setup:
        'A committee must write tax, healthcare, and education laws—with one twist: nobody knows whether they will wake up rich or poor, healthy or disabled, minority or majority, brilliant or average.',
      steps: [
        'Remove self-serving bias: under the *veil of ignorance*, rigging rules exclusively for billionaires or landlords becomes an insane gamble.',
        'Derive basic liberties first: everyone insists on equal freedom of speech, conscience, vote, and fair trial (Rawls\'s *Liberty Principle*).',
        'Test inequality (*Difference Principle*): unequal rewards (like paying surgeons more than clerks) are justified *only* if they improve life for the least-advantaged position too.',
        'Contrast with utilitarianism: utilitarianism might accept crushing a tiny minority to raise average happiness; Rawls protects the floor first.',
      ],
      result:
        'Impartiality becomes concrete by asking a simple test: "Would I endorse this exact rule if my worst rival got to assign which chair I sit in?"',
    },
    deepDive: [
      'Classic social-contract models diverge sharply over human nature and limits on authority: Hobbes (*Leviathan*, 1651) feared anarchy ("solitary, poor, nasty, brutish, and short") enough to favor near-absolute sovereignty guaranteeing peace; Locke insisted citizens retain pre-political natural rights (life, liberty, property) justifying revolution against tyrannical breach; Rousseau relocated legitimacy inside the *general will* rather than bare aggregation of private wills (*will of all*).',
      'Max Weber categorized three ideal types of legitimate domination: *traditional* (inherited custom), *charismatic* (extraordinary personal devotion), and *rational–legal* (impersonal enacted rules—the backbone of modern constitutional states). Contemporary critics (Pateman\'s *Sexual Contract*, Mills\'s *Racial Contract*, Nozick\'s libertarian entitlement theory, communitarians like Sandel) expose hidden exclusions inside historical contract myths and debate positive liberty ("freedom *to*") versus negative liberty ("freedom *from*," Isaiah Berlin).',
    ],
    commonPitfall:
      'Confusing *legal validity* ("a legislature properly voted this statute in") with *moral legitimacy* ("the law deserves obedience")—history\'s darkest regimes routinely passed horrific edicts using spotless administrative paperwork.',
    frontier:
      'Extending theories of justice and representation across national borders, future unborn generations (climate debt), and non-human ecosystems.',
  },
  'law-02': {
    fromScratch: [
      'Max Weber famously defined a modern *state* as the organization that holds a successful monopoly on the *legitimate use of physical force* inside a defined territory. *Sovereignty* means no higher boss automatically commands it—internally (supreme law within its borders) and externally (formal equal standing with other nations).',
      'Because absolute concentrated power reliably invites abuse, constitutional democracies slice authority two ways: *horizontal separation of powers* (legislature writes laws, executive enforces them, independent courts interpret them—with mutual *checks and balances*) and *vertical division* (*federalism* splitting duties between national and regional governments vs. *unitary* states centralizing ultimate authority).',
    ],
    analogy:
      'Separation of powers works like dividing a birthday cake between two rivals with one simple rule: "You cut the slices, and your sibling picks first." Neither side needs to be an angel for the cut to turn out fair.',
    workedExample: {
      title: 'Tracing a constitutional check against executive overreach',
      setup:
        'A president declares an emergency and orders police to detain critics indefinitely without trial, citing national security.',
      steps: [
        'Legislative check: parliament can refuse emergency funding, pass overriding statutes, launch subpoenaed oversight hearings, or vote impeachment/no-confidence.',
        'Judicial check: independent courts review habeas corpus petitions, strike down decrees violating constitutional text, and order detainees released.',
        'Structural defense: courts only succeed *if* judges hold secure tenure, protected salaries, and the civic norm that executives actually obey adverse rulings.',
        'Federal/civic backstop: subnational governors, free press, and civil society raise the political cost of ignoring court orders.',
      ],
      result:
        'Written "parchment barriers" only restrain ambition when matched by competing institutions holding real independent leverage and shared norms of forbearance.',
    },
    deepDive: [
      'Comparative institutional design contrasts *presidential* systems (fixed separate mandates for legislature and executive, clear separation yet high risk of gridlock and competing legitimacy claims—Linz\'s "perils of presidentialism") with *parliamentary* systems (fused executive accountable to legislative confidence votes, rapid policy decisiveness yet lower veto checks against strong majorities) and *semi-presidential* hybrids.',
      'George Tsebelis\'s *veto players theory* unifies these labels: policy stability climbs with the number, ideological distance, and internal cohesion of actors whose agreement is required to change the status quo. Note also Tilly\'s bellicist state-formation thesis ("war made the state, and the state made war") alongside modern *state capacity* metrics—distinguishing despotic power (coercing capriciously) from infrastructural power (actually collecting taxes, running clean grids, and enforcing contracts).',
    ],
    commonPitfall:
      'Equating a *strong state* solely with harsh authoritarian police—failed states often carry brutal militaries yet zero infrastructural capacity, while effective democracies combine strict limits on coercion with very high administrative competence.',
    frontier:
      'Analyzing how supranational courts, global capital mobility, and transnational tech platforms erode classical Westphalian territorial sovereignty.',
  },
  'law-03': {
    fromScratch: [
      'Comparative politics classifies how real governments actually operate beneath their official labels—a country calling itself a "Democratic Republic" on its flag may run brutal one-party elections. At the core sits a continuum from *consolidated liberal democracies* (free competitive elections, peaceful power transfers, independent courts, free press) through *hybrid / competitive authoritarian* regimes (ballots exist, yet tilted heavily by biased media, jailed rivals, and slanted courts) to *closed autocracies* (monarchies, military juntas, single-party dictatorships).',
      'Modern democracies rarely die overnight from dramatic tank coups anymore. More often, they erode slowly through *democratic backsliding*—elected leaders incrementally bending election referees, neutralizing judges, starving independent media of advertising, and rewriting rules strictly within thin legal veneers.',
    ],
    analogy:
      'Modern competitive authoritarianism is like a soccer match where both teams legally show up in jerseys—except the home team owns the stadium, hired the referee, tilted the pitch uphill, and moves the goalposts during halftime.',
    workedExample: {
      title: 'Applying Przeworski\'s minimalist test vs. substantive democracy',
      setup:
        'Country X holds orderly elections every four years with 82% turnout, yet the ruling party has won 100% of national races for 25 years, controls 90% of TV stations, and disqualifies top challengers.',
      steps: [
        'Check *electoral minimalism*: ballots alone do NOT prove democracy—incumbents must genuinely *lose* sometimes and leave peacefully (uncertainty of outcomes).',
        'Check *horizontal accountability*: can courts, auditors, or prosecutors investigate sitting ministers without getting fired?',
        'Check *civic freedoms*: can opposition groups organize rallies, raise funds, and reach voters freely?',
        'Classify honestly: Country X fits *electoral/competitive autocracy*, not consolidated democracy.',
      ],
      result:
        'Measuring democracy requires tracking *alternation in power, referee independence, and equal campaign playing fields*—not just counting ballot boxes.',
    },
    deepDive: [
      'Scholars explain democratization and breakdown through competing structural models: *modernization theory* (Lipset: rising wealth/education supports democracy, refined by Przeworski et al. showing wealth helps democracies *survive* rather than reliably birth them), *distributive conflict* (Boix; Acemoglu–Robinson: inequality and mobile capital tilt elite incentives toward concession vs. repression), and *selectorate theory* (Bueno de Mesquita: regimes with tiny winning coalitions survive by distributing private rents, whereas large-coalition democracies must deliver broad public goods).',
      'Keystones of democratic survival identified by Levitsky and Ziblatt include two unwritten norms: *mutual toleration* (viewing rivals as legitimate opponents, not existential traitors) and *institutional forbearance* (exercising restraint even when deploying the full letter of a legal power is technically permitted).',
    ],
    commonPitfall:
      'Assuming dictatorships govern effortlessly alone—every autocrat survives by balancing an inner circle of generals, oligarchs, and bureaucrats against the constant twin threats of elite coup and mass street revolt.',
    frontier:
      'Tracking whether cross-border digital disinformation, partisan gerrymandering, and affective polarization push long-established democracies past tipping points into permanent dysfunction.',
  },
  'law-04': {
    fromScratch: [
      'How you count votes dramatically changes *who wins*—even when every single voter holds identical opinions! Under *plurality ("first-past-the-post")* winner-take-all districts, winning 35% beats 33% and 32%, strongly nudging politics toward **two big parties** (*Duverger\'s Law*) because smaller parties "waste" votes. Under *proportional representation (PR)*, winning 15% of votes earns roughly 15% of seats, fostering **multi-party coalitions**.',
      'Voting also runs straight into *collective action problems* (Mancur Olson). Why do tiny passionate lobbies often beat millions of ordinary taxpayers? Because benefits are **concentrated** (a subsidy worth \\$50 million to ten firms pays them to hire lobbyists) while costs are **diffuse** (\\$1 extra per citizen barely registers enough to protest).',
    ],
    analogy:
      'Under winner-take-all rules, voting for a long-shot third favorite feels like cheering for a band inside a battle-of-the-bands where only one stage stays open; under proportional rules, every neighborhood gets a proportional slice of seats around the negotiating table.',
    workedExample: {
      title: 'Demonstrating the Condorcet voting paradox with three completely rational voters',
      setup:
        'Three roommates vote on dinner—Pizza (P), Tacos (T), Sushi (S). Rankings: Alice prefers P > T > S; Bob prefers T > S > P; Cara prefers S > P > T.',
      steps: [
        'Pit Pizza vs. Tacos: Alice & Cara pick P (2–1) $\\implies$ Pizza beats Tacos!',
        'Pit Tacos vs. Sushi: Alice & Bob pick T (2–1) $\\implies$ Tacos beat Sushi!',
        'Pit Sushi vs. Pizza: Bob & Cara pick S (2–1) $\\implies$ Sushi beats Pizza!',
        'Stare at the loop: P > T > S > P—group preference cycles endlessly even though *every single roommate* is 100% consistent!',
      ],
      result:
        'Whoever controls the *agenda* (which matchup gets voted on first) can steer the exact same group to pick *any* dinner they want—revealing why committee rules matter as much as ballots.',
    },
    deepDive: [
      'Kenneth Arrow\'s *Impossibility Theorem* (1951) proved mathematically that NO ranked-choice voting rule converting individual rankings into a societal ranking across 3+ options can simultaneously satisfy five mild fairness axioms: unrestricted domain, Pareto efficiency, independence of irrelevant alternatives (IIA), non-dictatorship, and transitivity. Gibbard–Satterthwaite extends this: every non-dictatorial voting rule creates occasional incentives for tactical (insincere) voting.',
      'Downs\'s *Median Voter Theorem* predicts two-party convergence toward the center along a single ideological dimension under sincere voting—violated sharply by primary-election extremism, multi-dimensional identity sorting, and abstention. In collective action, Elinor Ostrom demonstrated communities can overcome "tragedy of the commons" free-riding without privatization or distant central police via eight local design principles (clear boundaries, participatory rules, graduated sanctions, local monitoring).',
    ],
    commonPitfall:
      'Claiming a single voting system is "mathematically perfect" or uniquely captures "the pure will of the people"—every electoral rule trades off representation accuracy, governing stability, local accountability, and strategic manipulation differently.',
    frontier:
      'Evaluating ranked-choice (instant-runoff), approval voting, quadratic voting, and citizens\' assemblies (sortition) inside high-polarization democracies.',
  },
  'law-05': {
    fromScratch: [
      'Public policy turns broad political promises into real buses, clean tap water, school lunches, and vaccine clinics. A policy rarely travels smoothly from law text to street reality: it passes through *agenda setting* (getting noticed), *formulation*, *adoption*, *implementation* (street-level bureaucrats like teachers, nurses, and inspectors making thousands of daily calls), and *evaluation* (auditing whether it worked or backfired!).',
      '*Political economy* reminds us to trace incentives inside government just like inside business: politicians optimize re-election inside short 2–4 year cycles, making visible ribbons today far more tempting than invisible pipe maintenance that prevents a flood in 2045.',
    ],
    analogy:
      'Passing a grand bill in the capital without funding trained inspectors is like drawing a gorgeous blueprint for a hospital and leaving the drywall, wiring, and plumbing to sort themselves out.',
    workedExample: {
      title: 'Why a clean incentive design backfires (cobra effect / Goodhart\'s Law)',
      setup:
        'A city wants shorter hospital ER wait times, so it rewards hospitals whose average patient sees *any* staff member within 15 minutes.',
      steps: [
        'Official target metric drops dramatically on quarterly dashboards—ministers celebrate.',
        'Inspect street-level implementation: hospitals hire a quick-triage "greeter nurse" to clock patients in at minute 14, then park them in a hallway for 4 hours.',
        'Alternately, ambulances wait circled outside in the parking lot so the hospital clock doesn\'t start ticking yet.',
        'Fix the evaluation: pair rapid timing with clinical *outcomes* (mortality, unplanned 30-day readmissions, patient safety) and unannounced audits.',
      ],
      result:
        'When a single simplistic metric carries high stakes, organizations rationally game the number rather than improving real citizen welfare.',
    },
    deepDive: [
      'Bureaucratic principal–agent theory explores *information asymmetry* between elected legislators (principals) and specialized civil-service agencies (agents), managed through "police patrols" (active audits) vs. "fire alarms" (letting citizens and NGOs trigger oversight when harmed, McCubbins and Schwartz). Meanwhile, *regulatory capture* occurs when regulated industries dominate agencies via campaign leverage, technical expertise asymmetry, and "revolving-door" careers.',
      'Benefit–cost analysis (BCA) monetizes policy tradeoffs—including *discount rates* weighing today\'s costs against future lives saved, and *value of a statistical life* (VSL, measuring willingness to pay for tiny risk reductions rather than pricing any named human). Critiques highlight equity blind spots: maximizing raw net dollars favors projects helping wealthy neighborhoods over vulnerable communities unless distributional weights are explicitly included.',
    ],
    commonPitfall:
      'Judging a law solely by its warm, noble title or intentions instead of measuring its actual downstream *incidence* and second-order behavioral responses (who truly pays, who adapts, and who quietly gets excluded).',
    frontier:
      'Rebuilding permitting, procurement, and digital service-delivery capacity ("state capacity") so green energy, transit, and housing projects deliver on schedule and budget.',
  },
  'law-06': {
    fromScratch: [
      'International relations (IR) studies how nearly 200 sovereign countries cooperate, trade, deter, and clash when there is **no world police force** to call if a rival breaks a promise (*anarchy*—meaning absence of higher authority, not nonstop chaos).',
      'Three major schools explain global politics differently. *Realism* warns that because no savior exists, states prioritize survival, military balance, and self-help—leading to the *security dilemma* (building defensive walls makes neighbors nervous, prompting them to arm too). *Liberalism* counters that trade interdependence, democracies, and shared institutions raise the cost of war and build lasting peace. *Constructivism* adds that identities, taboos, and shared beliefs ("anarchy is what states make of it") dictate whether Britain and France fear each other\'s nuclear arsenals far less than a rival\'s.',
    ],
    analogy:
      'Two hikers meeting in an unpoliced desert canyon face the security dilemma: each only wants to reach home safely, yet each wonders whether the heavy object in the other\'s backpack is a water bottle or a weapon.',
    workedExample: {
      title: 'Why rivals often fight wars even though both sides prefer peace on paper',
      setup:
        'War destroys billions of dollars and thousands of lives. Why don\'t two rational leaders simply split the disputed province peacefully right beforehand?',
      steps: [
        'James Fearon\'s *rationalist explanations for war* identify three core breakdowns blocking peaceful bargains:',
        '1. *Private information + incentives to bluff*: each side hides true military strength or willingness to bleed—neither trusts the other\'s claims.',
        '2. *Commitment problems*: even if a rising rival sincerely promises peace today, nothing stops it from demanding *more* once it grows twice as strong tomorrow (preventive war temptation).',
        '3. *Issue indivisibility*: sacred cities, symbolic borders, or regime survival feel impossible to slice cleanly in half.',
      ],
      result:
        'Wars rarely happen simply because leaders are "crazy"—they erupt when uncertainty, distrust of future promises, and indivisible stakes block a verifiable compromise.',
    },
    deepDive: [
      'Structural realism splits into *defensive realism* (Waltz: states seek adequate security; excessive expansion triggers balancing coalitions) and *offensive realism* (Mearsheimer: uncertainty forces great powers to seek regional hegemony). Balance-of-power models debate stability across *bipolarity*, *multipolarity*, and *unipolarity*, alongside *Power Transition Theory* ("Thucydides Trap" risks when a rising challenger nears parity with an incumbent).',
      'Liberal scholarship tracks *democratic peace theory* (strong empirical pattern that established democracies rarely wage full-scale war against *each other*, though debates rage over whether norms, transparent domestic audience costs, or shared wealth/Cold War alliances drive the correlation). Constructivism highlights norm cascades—how nuclear taboos, anti-landmine treaties, and abolition of formal colonialism altered what powerful states consider acceptable.',
    ],
    commonPitfall:
      'Assuming a country\'s foreign policy mirrors a single cohesive chessboard player—domestic factions, military budgets, nationalist media, and bureaucratic turf battles regularly hijack grand strategy.',
    frontier:
      'Navigating gray-zone hybrid competition (cyber operations, weaponized interdependence in semiconductor/energy chokepoints, space debris) beneath the threshold of open kinetic war.',
  },
  'law-07': {
    fromScratch: [
      'Critics often smirk that "international law isn\'t real law because nobody arrests a superpower." In reality, international law governs 99% of calm daily global life invisibly: flights crossing borders safely, mail arriving across oceans, shipping lanes, patents, diplomatic immunity, undersea cables, and maritime fishing zones.',
      'Its sources come primarily from *treaties* (explicit written contracts voluntarily signed between states), *customary international law* (widespread practices states obey out of a sense of legal obligation, *opinio juris*), and *general principles of law*. It relies on reciprocity, reputation, economic sanctions, domestic court incorporation, and targeted international tribunals rather than a global sheriff.',
    ],
    analogy:
      'International law functions less like a highway trooper pulling over speeders and more like the shared rules of an airport runway: airlines voluntarily obey almost every rule because breaking them shuts *their own* planes out of every foreign terminal.',
    workedExample: {
      title: 'How treaty ratification separates signatures from binding obligations',
      setup:
        'A nation\'s foreign minister dramatically signs a new global climate or human-rights treaty at a televised summit.',
      steps: [
        'Signature alone rarely binds the country fully—it mainly signals good-faith intent not to actively defeat the treaty\'s core object and purpose.',
        'Domestic ratification: the legislature/parliament (or required constitutional body) must approve the treaty, and in *dualist* countries pass matching domestic statutes.',
        'Reservations & enforcement: states sometimes file exceptions narrowing specific clauses, and monitor compliance through reporting bodies, peer review, or trade-linked penalties.',
        'Distinguish *jus cogens* (peremptory norms like bans on genocide, slavery, and torture) which bind *every* nation unconditionally, treaty or no treaty.',
      ],
      result:
        'Reading global headlines critically requires checking whether a state merely *signed*, formally *ratified*, or actually *incorporated and enforced* a treaty inside domestic courts.',
    },
    deepDive: [
      'International law divides *jus ad bellum* (UN Charter Article 2(4) ban on aggressive force, carving out narrow self-defense and UN Security Council authorization) from *jus in bello* / International Humanitarian Law (Geneva Conventions governing distinction between combatants/civilians, proportionality, and humane treatment of prisoners). Notice that legality of entering a war never excuses war crimes committed during it.',
      'Compliance scholarship (Chayes\'s managerial model vs. Downs\'s enforcement model) distinguishes *shallow* agreements (easily obeyed because they mirror what states already wanted to do) from *deep* cooperative treaties demanding costly domestic shifts—where credible monitoring, dispute panels (like WTO Appellate Body or ICJ), and reciprocal retaliation determine whether cooperation endures.',
    ],
    commonPitfall:
      'Confusing the *International Court of Justice (ICJ)* (resolves disputes *between states*—consent-based) with the *International Criminal Court (ICC)* (prosecutes *individual leaders* for genocide, crimes against humanity, and war crimes when domestic courts cannot or will not).',
    frontier:
      'Regulating emerging global commons—deep-sea mineral mining, orbital mega-constellations, autonomous lethal weapons, and solar geoengineering—where treaty law lags decades behind technical capability.',
  },
  'law-08': {
    fromScratch: [
      'The *rule of law* means nobody—not a billionaire, general, or president—stands above transparent, publicly known rules applied evenly by independent judges. Notice the sharp opposite: *rule by law*, where rulers cheerfully wield statutes as sharp sticks to crush rivals while exempting themselves.',
      'Across modern nations, two giant legal families dominate. *Common law* (born in England; used in the UK, US, India, Canada, Australia) builds law step by step through published court rulings, anchored by *stare decisis* ("stand by things decided"—binding precedent keeps similar cases yielding similar outcomes). *Civil law* (rooted in Roman law and Napoleon\'s codes; used across continental Europe, Latin America, Japan) centers on comprehensive written statutory codes where judges apply the code rather than creating binding precedent.',
    ],
    analogy:
      'Civil law hands judges a giant architectural blueprint (the comprehensive code) and tells them to build faithfully from it; common law builds a living city block by block, where every previous house sets the roofline for the next one.',
    workedExample: {
      title: 'Distinguishing binding precedent from persuasive reasoning',
      setup:
        'A trial judge hears a novel drone-trespass lawsuit. She reads two earlier decisions: one from the Supreme Court directly above her state, and one from a respected court in another country.',
      steps: [
        'Extract the *holding* (*ratio decidendi*)—the essential legal rule strictly necessary to decide the earlier case\'s facts.',
        'Separate *dicta* (*obiter dicta*)—side remarks or hypothetical musings by the earlier judge (helpful to read, NOT binding).',
        'Check court hierarchy: the Supreme Court\'s holding on identical facts is **binding**—she must follow it even if she disagrees.',
        'Treat the foreign court\'s opinion as **persuasive**—useful logic to borrow, zero compulsion.',
      ],
      result:
        'Common-law lawyers spend half their craft *distinguishing* cases—showing tiny factual differences justify stepping around an uncomfortable precedent.',
    },
    deepDive: [
      'Modern legal families increasingly *converge*: common-law countries rely heavily on sprawling legislative statutes and administrative codes, while civil-law constitutional courts publish influential jurisprudence constants. Jurisprudentially, *legal positivism* (Hart: law is identified by social rules of recognition, separate from morality) clashes with *natural law* (Fuller/Finnis: extreme injustice breaks legality\'s inner morality) and *legal realism / critical legal studies* (judges\' real-world policy priors and social context shape hard ambiguous cases).',
      'Procedural architectures split between *adversarial* systems (party lawyers drive evidence gathering and cross-examination before a passive referee judge/jury) and *inquisitorial* systems (judicial magistrates actively investigate the dossier seeking truth)—each trading zealot advocacy bias against state-investigator tunnel vision.',
    ],
    commonPitfall:
      'Assuming "precedent" means old court rulings can never change—supreme courts periodically overrule deeply flawed precedents (*stare decisis* is a strong presumption for predictability, not a suicide pact locking past errors forever).',
    frontier:
      'Auditing whether legal-AI retrieval and predictive sentencing tools quietly harden historical biases inside published case law while obscuring human judicial accountability.',
  },
  'law-09': {
    fromScratch: [
      'A *constitution* is a nation\'s supreme higher law—harder to amend than ordinary statutes—establishing the ground rules of government AND fencing off core individual rights (free expression, religious conscience, equal protection, fair trial) from fleeting legislative majorities.',
      '*Judicial review* is the astonishing power of courts to strike down a law passed by an elected parliament when it violates the constitution. That immediately sparks the famous *counter-majoritarian difficulty*: why should unelected judges wearing robes overrule millions of voters? Defenders reply that without an independent umpire, a temporary 51% majority could simply abolish free speech, jail critics, or cancel the next election.',
    ],
    analogy:
      'A constitution acts like Ulysses tying himself tightly to the ship\'s mast before sailing past the Sirens: a sober nation binds its own future hands against panic, anger, and short-term temptation.',
    workedExample: {
      title: 'Running a proportionality test on a public-speech restriction',
      setup:
        'A city bans all street demonstrations within 500 meters of government buildings, citing noise and traffic safety.',
      steps: [
        'Check protected right: peaceful assembly and political expression are clearly burdened.',
        'Legitimate aim: smooth emergency traffic and noise control *are* valid public goals.',
        'Necessity / least-restrictive means: could the city keep emergency lanes open and limit megaphones at night *without* banning daytime protests across half a mile?',
        'Proportionality *stricto sensu*: balance the modest traffic gain against extinguishing core democratic dissent outside city hall.',
      ],
      result:
        'Global constitutional courts (Canada, Germany, South Africa, EU) use structured proportionality to separate reasonable time–place–manner regulation from disguised censorship.',
    },
    deepDive: [
      'Interpretive methodologies debate *originalism / textualism* (anchoring meaning to public understanding at enactment to curb judicial freelancing) against *living constitutionalism / purposivism* (adapting enduring broad principles like "equal protection" or "cruel punishment" to unforeseen realities like smartphones or GPS surveillance)—note that judges across camps frequently borrow tools from both.',
      'Comparative constitutionalism distinguishes *negative rights* (classic shields telling government "hands off," e.g., speech) from *positive socioeconomic rights* (housing, healthcare, education embedded in post-1990 constitutions like South Africa\'s, creating judicial enforcement challenges around finite budgets). Weak-form review (e.g., Canada\'s Notwithstanding Clause, UK declarations of incompatibility) softens the counter-majoritarian clash by returning final dialogue to elected legislatures.',
    ],
    commonPitfall:
      'Claiming rights like "free speech" are absolute—every constitutional democracy draws narrow lines around fraud, direct incitement to imminent violence, perjury, defamation, and credible death threats; real debates center on *where* to draw the line.',
    frontier:
      'Adapting constitutional privacy, speech, and due-process doctrines to algorithmic moderation, mass biometric surveillance, and neurotechnology.',
  },
  'law-10': {
    fromScratch: [
      'Parliaments pass maybe a few hundred laws a year, yet modern economies need thousands of hyper-technical safety rules—how much arsenic is safe in tap water, what battery fire test protects airplanes, which pesticide labels warn farmworkers. Legislators simply lack the lab scientists and time to write every decimal point, so they *delegate* rulemaking to specialized executive *administrative agencies*.',
      '*Administrative law* is "law governing the rulemakers." It ensures unelected specialists stay inside the lane Congress or Parliament gave them, invite public comment before finalizing major rules, explain their scientific reasoning transparently, and face judicial review whenever they act "arbitrary and capricious."',
    ],
    analogy:
      'If the legislature is a restaurant owner declaring "Serve clean, delicious food safely," the health agency writes the exact refrigerator-temperature handbook—and administrative law prevents the inspector from inventing secret rules on a whim.',
    workedExample: {
      title: 'Tracing notice-and-comment rulemaking in action',
      setup:
        'An environmental agency proposes slashing permissible lead levels in drinking water pipes over ten years.',
      steps: [
        'Statutory authority check: confirm the underlying clean-water statute actually authorizes setting stricter lead ceilings.',
        'Draft notice: publish the proposed rule, technical cost-benefit studies, and open a public docket inviting comments from cities, doctors, utilities, and parents.',
        'Reasoned response: agency staff *must* read and substantively address major public objections—silence or hand-waving gets the rule struck down in court.',
        'Judicial review: courts check procedural fairness, statutory text bounds, and factual grounding without substituting their own personal politics.',
      ],
      result:
        'Transparency and public-docket scrutiny allow technical expertise to function quickly without degenerating into secret arbitrary decrees.',
    },
    deepDive: [
      'Administrative law perpetually balances the *democratic deficit* (non-elected bureaucrats exercising law-like power) against *expert effectiveness* (avoiding legislative paralysis). Comparative doctrine watches how sharply courts defer to agency interpretations of ambiguous statutes—for example, the US Supreme Court\'s 2024 overturning of *Chevron* deference (*Loper Bright*) and the "major questions doctrine," shifting greater interpretive weight back to courts and legislatures.',
      'Crucially, agencies mix three quasi-branch functions: rulemaking (legislative), enforcement (executive), and administrative adjudication (judicial—handling millions of benefit or permit disputes faster than generalist courts), requiring strict internal firewalls (like independent administrative law judges) and freedom-of-information laws to curb capture.',
    ],
    commonPitfall:
      'Treating regulation purely as "red tape blocking growth" *or* assuming every agency rule helps consumers automatically—well-designed rules prevent fraud and externalized harm; bloated, captured rules lock out tiny startups to protect big incumbents.',
    frontier:
      'Governing fast-moving frontier AI, synthetic biology, and automated federal benefit adjudications where traditional multi-year notice-and-comment cycles move slower than deployment.',
  },
  'law-11': {
    fromScratch: [
      'While criminal law pits *the state* against an offender, *private law* governs horizontal disputes between ordinary citizens and businesses—keeping promises (*contracts*), fixing accidental injuries (*torts*), and defining who owns what (*property*). Together, these three pillars let strangers trade, build, lend, and live side by side without personal violence.',
      'Each pillar uses a simple intuitive logic: **Contract law** asks whether both sides voluntarily struck an enforceable deal (offer, acceptance, *consideration*—something of value exchanged). **Tort law** shifts accident losses onto the careless party who breached a reasonable duty of care (*negligence*) and caused harm. **Property law** acts like a "bundle of sticks"—rights to use, exclude, rent, or sell tangible land and intangible creations (copyrights, patents).',
    ],
    analogy:
      'Think of private law as the invisible shock absorber of everyday life: contracts let you trust a contractor you just met; torts keep drivers glancing at crosswalks; property stops neighbors from harvesting the orchard you spent ten years growing.',
    workedExample: {
      title: 'Analyzing a classic negligence tort across its four required elements',
      setup:
        'A grocery store ignores a spilled jar of olive oil in Aisle 4 for two hours; a shopper slips, breaks a wrist, and misses three weeks of work.',
      steps: [
        '1. *Duty*: stores owe invited customers a duty of reasonable care to maintain safe aisles.',
        '2. *Breach*: ignoring a known hazard for two hours fails what a reasonable store would do (compare Hand formula intuition: precaution cost $B$ vs. probability $P \\times$ injury loss $L$).',
        '3. *Causation*: both *actual cause* ("but for" the oil, no slip) and *proximate cause* (slipping on oil is a completely foreseeable harm).',
        '4. *Damages*: proven medical bills, lost wages, and pain—aimed at making the injured shopper *whole* (compensatory), not handing out windfall lotteries.',
      ],
      result:
        'Missing *even one* of the four elements defeats a negligence claim—keeping tort liability tied to real preventable harm rather than punishing pure bad luck.',
    },
    deepDive: [
      'Law-and-economics scholars view contract default rules as gap-fillers mimicking what rational parties would have bargained for cheaply (avoiding transaction costs), while *efficient breach* theory notes expectation damages compensate the innocent side so resources move to higher-value uses. Notice *strict liability* overrides fault entirely for ultra-hazardous activities (blasting dynamite) and defective mass-produced products—incentivizing manufacturers who hold superior testing information.',
      'Intellectual property creates a deliberate statutory *monopoly tradeoff*: granting temporary exclusive rights rewards costly invention (drugs, books, code) at the social cost of higher short-term prices—requiring time limits, fair use, and novelty bars so cumulative innovation does not choke inside patent thickets.',
    ],
    commonPitfall:
      'Assuming clicking "I Agree" lets any fine-print clause rewrite fundamental law unconditionally—courts routinely strike down *unconscionable* terms, fraud, duress, or contracts violating public policy (such as hiring someone to break the law).',
    frontier:
      'Resolving liability when autonomous machines or generative systems cause tortious injury, copyright disputes over model training data, and digital ownership rights over licensed software you "bought."',
  },
  'law-12': {
    fromScratch: [
      'Criminal law holds the state\'s heaviest weapon—taking away a person\'s liberty or life—so modern legal systems attach extraordinarily strict safeguards (*due process*). Prosecutors must prove **every single element** of the crime *beyond a reasonable doubt* (dramatically higher than civil lawsuits\' "more likely than not" 51% bar), reflecting Blackstone\'s classic principle that convicting an innocent citizen is far worse than letting a guilty one walk free.',
      'Nearly all serious crimes require two halves paired together: *actus reus* (the forbidden guilty **act**) AND *mens rea* (the guilty **mind**—intent, knowledge, recklessness, or gross negligence). Accidentally grabbing someone else\'s identical black umbrella leaving a café is *not* theft because guilty intent is absent!',
    ],
    analogy:
      'Think of criminal procedure\'s high barrier like a smoke-alarm standard running in reverse: civil court splits money cautiously using a 51% balance scale; criminal court only locks a human cage when proof overwhelms almost every reasonable doubt.',
    workedExample: {
      title: 'Separating four levels of criminal mental state (*mens rea*)',
      setup:
        'A driver kills a pedestrian in a crosswalk. Notice how the *exact same outcome* maps onto completely different crimes depending on state of mind:',
      steps: [
        '*Purposefully* (intent): aims straight at the victim intending death $\\implies$ first-degree / intentional murder.',
        '*Knowingly*: speeds straight through a packed protest knowing hitting someone is practically certain $\\implies$ second-degree / depraved-heart murder.',
        '*Recklessly*: races drunk at 90 mph ignoring an obvious known lethal risk $\\implies$ reckless manslaughter.',
        '*Negligently*: glances briefly down at a dropped coffee cup and fails to spot a pedestrian $\\implies$ negligent homicide or purely civil tort.',
      ],
      result:
        'Law calibrates moral blameworthiness and prison years heavily on *culpable awareness and choice*, not blind tragic outcome alone.',
    },
    deepDive: [
      'Core procedural shields include the presumption of innocence, privilege against compelled self-incrimination, protection against unreasonable searches (*exclusionary rule* deterring unlawful police shortcuts), right to counsel, cross-examination, double-jeopardy bans, and the *principle of legality* (*nulla poena sine lege*—no retroactive criminalization of past acts). Notice *plea bargaining* dominates modern caseloads (resolving >90% of US felonies), introducing severe trial-penalty coercion where innocent defendants risk facing crushing sentences if they insist on a jury trial.',
      'Four classic punishment rationales compete uneasily inside sentencing policy: *retribution* (just deserts proportional to culpability), *deterrence* (empirical studies confirm swift, certain detection deters vastly better than harsh maximum terms), *incapacitation* (protecting public safety during peak offending years), and *rehabilitation / restorative justice* (repairing victim harm and tackling addiction, education, and reentry barriers).',
    ],
    commonPitfall:
      'Assuming a "Not Guilty" verdict legally declares "Proven 100% Innocent"—it strictly means prosecutors *failed to satisfy* the exceptionally high beyond-a-reasonable-doubt threshold using lawfully admissible evidence.',
    frontier:
      'Addressing wrongful convictions exposed by DNA review, bail-reform tradeoffs around pretrial detention, and algorithmic recidivism-scoring transparency.',
  },
};
