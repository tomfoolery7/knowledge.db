import type { Chapter } from '../types';

export const LAW_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'law-01', number: '01', slug: 'political-theory-social-contract-legitimacy', part: 'Politics & Global Order', domain: 'Political Theory',
    title: 'Political Theory, The Social Contract & Legitimacy',
    subtitle: 'Hobbes, Locke, Rousseau, Rawls’s veil of ignorance, liberty, justice, and political obligation.',
    summary: 'Why free people agree to be governed—and what makes state coercion morally legitimate.',
    readTime: '6 min read',
    sections: [
      { id: 'social-contract', title: 'Legitimacy and the Social Contract', paragraphs: [
        'Power compels by force; *legitimacy* earns voluntary compliance by right. *Social-contract* theorists imagined rational citizens exiting a “state of nature”: Hobbes traded liberty for security under Leviathan; Locke defended revocable consent protecting life, liberty, and property; Rousseau sought self-rule through the general will.'
      ], keyPoints: [
        { term: 'Social Contract', detail: 'Thought experiment grounding legitimate state authority in the consent of free citizens.' },
        { term: 'Legitimacy', detail: 'Shared belief that political institutions hold the moral and legal right to govern.' },
      ] },
      { id: 'rawls-liberty', title: 'Veil of Ignorance and Two Liberties', paragraphs: [
        'John Rawls asked what fair rules you would pick behind a *veil of ignorance*—not knowing your wealth, talent, or birth. Isaiah Berlin split *negative liberty* (freedom *from* interference) from *positive liberty* (real capacity *to* act).'
      ], keyPoints: [
        { term: 'Veil of Ignorance', detail: 'Fairness device choosing society’s rules blind to one’s own future status or traits.' },
        { term: 'Negative Liberty', detail: 'Protected sphere free from state or third-party coercion.' },
      ] },
      { id: 'contract-grid', title: 'Three Classic Contracts', paragraphs: [
        'Divergent assumptions about human nature led Hobbes, Locke, and Rousseau to sharply different constitutions.'
      ], comparison: { heading: 'Contract Thinkers', columns: ['Thinker', 'Fear in Nature', 'Institutional Remedy'], rows: [['Thomas Hobbes', 'Violent anarchy', 'Strong sovereign order'], ['John Locke', 'Arbitrary ruler', 'Limited consent & rights'], ['John Rawls', 'Unfair birth lottery', 'Equal rights & safety floor']] } },
    ],
    thinkers: [
      { name: 'John Locke', years: '1632–1704', contribution: 'Grounded limited constitutional government in natural rights and consent.' },
      { name: 'John Rawls', years: '1921–2002', contribution: 'Revived justice-as-fairness via the veil of ignorance and difference principle.' },
    ],
    coreTerms: ['Social Contract', 'Legitimacy', 'Veil of Ignorance', 'Negative Liberty', 'Positive Liberty', 'Consent of the Governed'],
    takeaways: ['Force can coerce compliance briefly; legitimacy sustains durable governance.', 'Rawls’s veil turns self-interest straight into impartial constitutional fairness.', 'Negative and positive liberty often pull policies in competing directions.'],
  },
  {
    id: 'law-02', number: '02', slug: 'state-sovereignty-separation-of-powers', part: 'Politics & Global Order', domain: 'The State',
    title: 'The State, Sovereignty & Separation of Powers',
    subtitle: 'Monopoly on legitimate force, Westphalian sovereignty, checks and balances, and federalism.',
    summary: 'How modern states consolidate authority internally while dividing powers to prevent tyranny.',
    readTime: '7 min read', relatedModel: 'separation-checks',
    sections: [
      { id: 'state-sovereignty', title: 'State Capacity and Sovereignty', paragraphs: [
        'Max Weber defined the modern *state* as holding a *monopoly on the legitimate use of force* inside defined borders. *Westphalian sovereignty* recognizes legal non-interference among territorial equals. Yet capacity varies widely—between fragile states unable to deliver courts and strong accountable states.'
      ], keyPoints: [
        { term: 'Sovereignty', detail: 'Supreme internal legal authority and external territorial independence of a state.' },
        { term: 'Separation of Powers', detail: 'Dividing legislative, executive, and judicial authority across independent branches.' },
      ] },
      { id: 'checks-federalism', title: 'Checks, Balances, and Federalism', paragraphs: [
        'Montesquieu warned ambition must check ambition: legislatures write rules, executives enforce them, independent courts adjudicate disputes. *Federalism* adds a vertical divide balancing national coordination against regional autonomy.'
      ], keyPoints: [
        { term: 'Checks & Balances', detail: 'Overlapping vetoes preventing any single branch from seizing unchecked power.' },
        { term: 'Federalism', detail: 'Constitutional power-sharing splitting sovereignty between national and subnational governments.' },
      ] },
      { id: 'exec-models', title: 'Presidential vs. Parliamentary Systems', paragraphs: [
        'Parliamentary cabinets fuse legislature and executive for swift cohesion; presidentialism separates them for fixed-term checks.'
      ], comparison: { heading: 'Executive–Legislative Designs', columns: ['Model', 'Executive Origin', 'Main Trade-Off'], rows: [['Parliamentary', 'Majority coalition', 'Faster action, coalition churn'], ['Presidential', 'Separate election', 'Strong checks, gridlock risk'], ['Federal', 'Shared vertical tiers', 'Local fit vs. uneven rights']] } },
    ],
    thinkers: [
      { name: 'Montesquieu', years: '1689–1755', contribution: 'Articulated the tripartite separation of powers guarding against despotism.' },
      { name: 'James Madison', years: '1751–1836', contribution: 'Designed checks, balances, and extended federal republics in The Federalist.' },
    ],
    coreTerms: ['Sovereignty', 'Separation of Powers', 'Checks & Balances', 'Federalism', 'State Capacity', 'Parliamentary System'],
    takeaways: ['Weak state capacity invites lawlessness; unchecked strong capacity invites tyranny.', 'Horizontal checks and vertical federalism both slow power grabs deliberately.', 'Parliamentary fusion minimizes gridlock; presidential separation maximizes independent veto checks.'],
  },
  {
    id: 'law-03', number: '03', slug: 'comparative-politics-democracies-autocracies', part: 'Politics & Global Order', domain: 'Comparative Politics',
    title: 'Comparative Politics: Democracies, Autocracies & Transitions',
    subtitle: 'Competitive regimes, selectorate theory, backsliding, civil society, and democratization.',
    summary: 'How democratic and authoritarian regimes survive, deliver public goods, or break down.',
    readTime: '6 min read',
    sections: [
      { id: 'regime-spectrum', title: 'Beyond Binary Labels: Hybrid Regimes', paragraphs: [
        'Modern comparative politics spans full democracies, *competitive authoritarian* hybrids (elections exist but tilted media, courts, and rules rig fairness), and closed autocracies. *Selectorate theory* shows leaders needing *large winning coalitions* invest in broad public goods, whereas narrow dictators buy elite loyalty with private rents.'
      ], keyPoints: [
        { term: 'Democratic Backsliding', detail: 'Gradual executive erosion of courts, media, and fair elections from within legal norms.' },
        { term: 'Selectorate Theory', detail: 'Model linking coalition size needed for survival directly to public goods versus corruption.' },
      ] },
      { id: 'transitions', title: 'Transitions and Guardrails', paragraphs: [
        'Rather than sudden coups, contemporary autocratization typically unfolds incrementally through judicial packing, press pressure, and emergency decrees. Independent courts, civil society, and peaceful *concession norms* defend democratic resilience.'
      ], keyPoints: [
        { term: 'Competitive Authoritarianism', detail: 'Regime holding formal elections skewed heavily by incumbent control of media and referees.' },
        { term: 'Civil Society', detail: 'Voluntary associations, unions, faith groups, and press mediating between citizens and state.' },
      ] },
      { id: 'regime-compare', title: 'Public Goods vs. Private Rents', paragraphs: [
        'Accountable turnover gives leaders powerful incentives to prevent famine and maintain infrastructure.'
      ], comparison: { heading: 'Regime Signatures', columns: ['Type', 'Winning Coalition', 'Core Survival Tool'], rows: [['Liberal democracy', 'Broad electorate', 'Public goods & rule of law'], ['Hybrid / competitive auth.', 'Tilted plurality', 'Media/court leverage'], ['Closed autocracy', 'Tiny elite circle', 'Patronage & coercion']] } },
    ],
    thinkers: [
      { name: 'Robert Dahl', years: '1915–2014', contribution: 'Defined “polyarchy” around free contestation and universal inclusive participation.' },
      { name: 'Steven Levitsky & Lucan Way', years: 'b. 1968 / b. 1968', contribution: 'Mapped competitive authoritarianism and gradual democratic backsliding.' },
    ],
    coreTerms: ['Democratic Backsliding', 'Selectorate Theory', 'Competitive Authoritarianism', 'Civil Society', 'Polyarchy', 'Peaceful Transfer of Power'],
    takeaways: ['Most modern autocratization erodes referees legally rather than via sudden tank coups.', 'Coalition size explains why accountable governments supply broader public goods.', 'Elections alone do not make democracy without independent courts and free press.'],
  },
  {
    id: 'law-04', number: '04', slug: 'voting-systems-parties-collective-action', part: 'Politics & Global Order', domain: 'Elections & Choice',
    title: 'Voting Systems, Parties & Collective Action Problems',
    subtitle: 'Duverger’s law, PR vs. FPTP, Arrow’s impossibility, median voter, and Mancur Olson’s logic.',
    summary: 'How electoral math shapes party counts and why concentrated lobbies beat dispersed majorities.',
    readTime: '7 min read', relatedModel: 'voting-systems',
    sections: [
      { id: 'voting-math', title: 'Duverger’s Law and Arrow’s Impossibility', paragraphs: [
        'Single-member *first-past-the-post* (FPTP) districts compress politics toward two broad parties (*Duverger’s law*); *proportional representation* (PR) mirrors multiparty diversity via coalitions. *Arrow’s impossibility theorem* proves no ranked-voting rule simultaneously satisfies every plausible fairness axiom.'
      ], keyPoints: [
        { term: 'Duverger’s Law', detail: 'Empirical rule linking winner-take-all districts to durable two-party systems.' },
        { term: 'Proportional Representation', detail: 'Electoral formula awarding legislative seats in proportion to party vote share.' },
      ] },
      { id: 'collective-action', title: 'Olson’s Logic of Collective Action', paragraphs: [
        'Small, tightly funded interest groups win subsidies over dispersed millions (*concentrated benefits, diffuse costs*): each steel firm lobbies fiercely for a tariff worth millions, while each consumer loses too little per shirt to mobilize.'
      ], keyPoints: [
        { term: 'Collective Action Problem', detail: 'Failure of dispersed groups to organize for shared interests due to free-riding.' },
        { term: 'Arrow’s Impossibility', detail: 'Theorem proving no ranked voting rule meets unrestricted domain, unanimity, IIA, and non-dictatorship.' },
      ] },
      { id: 'electoral-trade', title: 'Accountability vs. Representation', paragraphs: [
        'No electoral design wins every metric—each trades single-party clarity against broad multiparty voice.'
      ], comparison: { heading: 'Voting System Trade-Offs', columns: ['System', 'Party Count', 'Core Trade-Off'], rows: [['First-past-the-post', '~Two parties', 'Local link vs. wasted votes'], ['Proportional (PR)', 'Multiparty coalitions', 'High voice vs. broker deals'], ['Ranked-choice (IRV)', 'Moderating pull', 'Complex counting, spoiler cut']] } },
    ],
    thinkers: [
      { name: 'Maurice Duverger', years: '1917–2014', contribution: 'Connected district ballot rules systematically to two- vs. multiparty politics.' },
      { name: 'Mancur Olson', years: '1932–1998', contribution: 'Explained why tiny intense lobbies out-organize huge dispersed consumer publics.' },
    ],
    coreTerms: ['Duverger’s Law', 'Proportional Representation', 'Collective Action Problem', 'Arrow’s Impossibility', 'Gerrymandering', 'Median Voter'],
    takeaways: ['Electoral rules actively manufacture the number of parties inside a legislature.', 'Small intense lobbies routinely outmaneuver dispersed majorities on narrow bills.', 'Arrow proves voting reform chooses *which* flaw to tolerate, never perfection.'],
  },
  {
    id: 'law-05', number: '05', slug: 'public-policy-bureaucracy-political-economy', part: 'Politics & Global Order', domain: 'Public Policy',
    title: 'Public Policy, Bureaucracy & Political Economy',
    subtitle: 'Policy cycles, agenda setting, cost–benefit analysis, regulatory capture, and implementation.',
    summary: 'How laws survive translation from campaign promises into staffed agencies and measured outcomes.',
    readTime: '6 min read',
    sections: [
      { id: 'policy-cycle', title: 'Bureaucracy, Expertise, and Capture', paragraphs: [
        'Statutes stay vague; career *bureaucracies* convert them into enforceable standards via technical rulemaking. Yet agencies risk *regulatory capture*—drifting toward the very industries they police through lobbying and revolving-door hiring.'
      ], keyPoints: [
        { term: 'Regulatory Capture', detail: 'Agency advancing regulated industry profits ahead of the broader public interest.' },
        { term: 'Cost–Benefit Analysis', detail: 'Structured tally comparing discounted social benefits against direct and compliance costs.' },
      ] },
      { id: 'implementation', title: 'Implementation Gaps and Feedback', paragraphs: [
        'Even well-funded laws stall inside fragmented local execution (“street-level bureaucrats”). Empirical policy evaluation pairs pilot randomization with sunset reviews so ineffective programs actually adapt or expire.'
      ], keyPoints: [
        { term: 'Rent-Seeking', detail: 'Expending resources to capture transfers or licenses rather than creating new wealth.' },
        { term: 'Policy Feedback', detail: 'How enacted programs reshape future voter coalitions making rollback politically tough.' },
      ] },
      { id: 'policy-stages', title: 'From Problem to Audit', paragraphs: [
        'Agenda setting—not just voting—decides which issues ever reach public consideration.'
      ], comparison: { heading: 'Policy Failure Modes', columns: ['Mode', 'Cause', 'Safeguard'], rows: [['Capture', 'Asymmetric lobbying', 'Transparency & cooling-off'], ['Rent-seeking', 'Monopoly licensing', 'Auctions & open entry'], ['Delivery gap', 'Local capacity mismatch', 'Pilots & simple rules']] } },
    ],
    thinkers: [
      { name: 'George Stigler', years: '1911–1991', contribution: 'Analyzed how industries actively seek favorable regulation (“capture theory”).' },
      { name: 'Michael Lipsky', years: 'b. 1940', contribution: 'Showed front-line “street-level bureaucrats” shape real law through discretion.' },
    ],
    coreTerms: ['Regulatory Capture', 'Cost–Benefit Analysis', 'Rent-Seeking', 'Policy Feedback', 'Bureaucracy', 'Agenda Setting'],
    takeaways: ['Passing a statute is halfway; administrative execution defines what citizens actually experience.', 'Opaque complex rules benefit wealthy repeat players via regulatory capture.', 'Programs that build broad middle-class constituencies resist repeal fiercely.'],
  },
  {
    id: 'law-06', number: '06', slug: 'international-relations-realism-balance', part: 'Politics & Global Order', domain: 'International Relations',
    title: 'International Relations: Theories & Balance of Power',
    subtitle: 'Anarchy, security dilemma, realism, liberalism, constructivism, and deterrence.',
    summary: 'How sovereign states navigate war, alliances, trade interdependence, and norms with no world police.',
    readTime: '7 min read', relatedModel: 'ir-theories',
    sections: [
      { id: 'anarchy-dilemma', title: 'Anarchy and the Security Dilemma', paragraphs: [
        'Global politics unfolds under *anarchy*—no supreme global police force guarantees state survival. Under the *security dilemma*, purely defensive arms buildups by one state look threatening to neighbors, triggering matching buildups that leave *both* less secure.'
      ], keyPoints: [
        { term: 'Security Dilemma', detail: 'Defensive measures taken by one state appearing offensive and sparking rival arms races.' },
        { term: 'Balance of Power', detail: 'Alliances and armaments preventing any single hegemon from dominating rivals.' },
      ] },
      { id: 'three-isms', title: 'Realism, Liberalism, and Constructivism', paragraphs: [
        '*Realism* stresses relative power and survival; *liberal institutionalism* emphasizes trade, alliances, and treaty compliance lowering friction; *constructivism* highlights how norms, taboos (nuclear taboo), and identity actively remake national interests.'
      ], keyPoints: [
        { term: 'Realism', detail: 'IR school framing self-interested power balancing under anarchy as primary.' },
        { term: 'Constructivism', detail: 'IR theory arguing shared norms and identity reshape what states view as threats.' },
      ] },
      { id: 'ir-grid', title: 'Three Lenses on One Crisis', paragraphs: [
        'Each school explains a slice—power, institutions, and identity—needed together for realistic diplomacy.'
      ], comparison: { heading: 'Major IR Theories', columns: ['Theory', 'Core Actor', 'Primary Peace Lever'], rows: [['Realism', 'Great powers', 'Deterrence & balance'], ['Liberalism', 'States & institutions', 'Trade, treaties, alliances'], ['Constructivism', 'Norms & identities', 'Shared taboos & diplomacy']] } },
    ],
    thinkers: [
      { name: 'Kenneth Waltz', years: '1924–2013', contribution: 'Founded structural realism linking bipolar/multipolar anarchy to war risk.' },
      { name: 'Robert Keohane', years: 'b. 1941', contribution: 'Demonstrated international institutions foster durable cooperation even without world government.' },
    ],
    coreTerms: ['Security Dilemma', 'Balance of Power', 'Realism', 'Constructivism', 'Anarchy', 'Liberal Institutionalism'],
    takeaways: ['Without a global enforcer, defensive fear easily triggers destructive arms spirals.', 'Institutions lengthen the shadow of the future so states trust credible commitments.', 'Norms explain why some weapons become unthinkable even when militarily tempting.'],
  },
];
