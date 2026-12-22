import type { ChapterGuideMap } from '../depthHelper';

export const SOCIOLOGY_GUIDES: ChapterGuideMap = {
  'soc-01': {
    fromScratch: [
      'Sociology studies how human lives are shaped by groups, rules, institutions, and invisible social currents. C. Wright Mills named the core habit of mind the *sociological imagination*: seeing the connection between "personal troubles" (feeling anxious because you lost your job) and "public issues" (an entire industry closing factories across five states at once).',
      'Its central tug-of-war is *structure versus agency*. *Structure* is the sturdy maze of laws, class, language, schools, and norms surrounding you from birth. *Agency* is your real capacity to make choices, push back, and rewrite the rules. People are neither helpless puppets of society nor isolated superheroes floating free of history.',
    ],
    analogy:
      'Think of playing chess on a board built before you arrived: the *rules and shape of the board* are social structure; the *creative moves* you choose inside those rules are human agency.',
    workedExample: {
      title: 'Reframing a personal trouble as a public issue',
      setup:
        'A 28-year-old blames herself for failing to buy a starter home despite working full time and skipping vacations.',
      steps: [
        'Personal-trouble lens: inspect individual budgeting, savings discipline, and job choice alone.',
        'Zoom out to public structure: compare median home prices divided by median household income across 1975 vs. today.',
        'Inspect macro forces: restrictive housing zoning laws, construction productivity stagnation, mortgage interest swings, and real wage trends.',
        'Synthesize both levels: personal thrift still improves *her* odds inside the race, while structural scarcity explains why *millions* of disciplined workers simultaneously fall short.',
      ],
      result:
        'The sociological imagination refuses false either-or blame—it clarifies which problems individual grit solves and which require collective rule changes.',
    },
    deepDive: [
      'Anthony Giddens\'s *structuration theory* resolves the rigid binary between micro-agency and macro-structure via the duality of structure: social rules both *constrain* and *enable* action, and exist only as humans repeatedly reproduce or alter them in daily practice. Pierre Bourdieu formalizes this through *habitus* (deeply embodied tastes, postures, and instincts forged by class upbringing), *field* (competitive social arenas like academia or art), and multiple forms of capital (economic, cultural, social, symbolic).',
      'Sociology operates rigorously across three scales: *micro* (face-to-face gestures and meanings), *meso* (organizations, neighborhoods, social networks), and *macro* (states, markets, demographic waves). Crucially, sociologists guard against both *ecological fallacies* (assuming group averages dictate every individual) and *reductionism* (claiming society is just summed individual brains, overlooking emergent properties like language or bank runs).',
    ],
    commonPitfall:
      'Assuming "identifying a structural pattern" excuses personal choices or predicts any specific individual\'s fate—structural odds tilt probabilities across populations without eliminating individual variation.',
    frontier:
      'Reconciling computational social science (tracking billions of online interactions in real time) with qualitative attention to context, silence, and power.',
  },
  'soc-02': {
    fromScratch: [
      'Social theory gives you different pairs of glasses for looking at the exact same society. Three classic traditions anchor the field. *Functionalism* (Émile Durkheim) asks what job an institution performs to keep society running stably—like checking how organs cooperate inside a body. *Conflict theory* (Karl Marx) asks who wins, who loses, and how power, wealth, and ideology keep unequal arrangements intact.',
      '*Symbolic interactionism* (Max Weber, George Herbert Mead) zooms right down to everyday meaning: how gestures, labels, and conversations build shared reality from the ground up. Later critical, feminist, and postcolonial theories broadened all three lenses by asking whose experiences were left out of the original 19th-century European canon.',
    ],
    analogy:
      'Watch a bustling restaurant through three lenses: a functionalist sees a smooth system matching cooks and hungry diners; a conflict theorist notices tip wages, owner profits, and who cleans the grease; an interactionist watches the polite dance of eye contact, menus, and status cues at table four.',
    workedExample: {
      title: 'Analyzing formal schooling through all three classic lenses',
      setup:
        'Why do almost all modern societies mandate 12 years of free public schooling?',
      steps: [
        'Functionalist reading: schools teach shared literacy/numeracy, sort talent into specialized careers, and weave diverse youth into a common civic culture.',
        'Conflict reading: school funding disparities, tracking, and the "hidden curriculum" (punctuality, obedience to bells) disproportionately reproduce existing class advantages.',
        'Symbolic interactionist reading: everyday teacher expectations ("Pygmalion effect"), student labels ("gifted," "troublemaker"), and peer cliques actively shape self-identity.',
        'Combine rather than discard: each tradition isolates a genuinely operating layer of the exact same institution.',
      ],
      result:
        'Strong social analysis resists picking one pet theory—it tests which mechanism dominates under specific historical conditions.',
    },
    deepDive: [
      'Weber countered strict Marxist economic determinism with *verstehen* (interpretive understanding of actors\' subjective meanings), demonstrating how status, party, and rationalization ("the iron cage" of bureaucracy) operate alongside economic class. Durkheim pioneered quantitative macro-sociology in *Suicide* (1897), showing even the most seemingly private despair fluctuates predictably with *integration* (social ties) and *regulation* (moral norms / *anomie*).',
      'Contemporary syntheses include Foucault\'s analysis of *biopower* and disciplinary surveillance (how scientific norms shape self-policing subjects), Habermas\'s distinction between instrumental "system" logic and communicative "lifeworld," and intersectionality (Kimberlé Crenshaw)—demonstrating how overlapping axes (class, gender, race, disability) compound non-additively rather than simply stacking linearly.',
    ],
    commonPitfall:
      'Treating classic founders (Marx, Durkheim, Weber) as infallible prophets or outdated relics—they asked foundational questions during rapid industrialization that modern scholars continually revise, quantify, and stress-test.',
    frontier:
      'Integrating decolonized social theories from the Global South (e.g., Ibn Khaldun\'s *asabiyyah*, Du Bois\'s double consciousness) into mainstream analytical sociology.',
  },
  'soc-03': {
    fromScratch: [
      'How do sociologists collect honest evidence about messy living communities without turning people into lab rats? They combine *quantitative methods* (large surveys, census data, regression models, field experiments tracking broad patterns across thousands of people) with *qualitative methods* (in-depth interviews, archival records, and *ethnography*—spending months or years embedded inside a neighborhood, hospital, or workplace observing everyday life firsthand).',
      'Anthropologist Clifford Geertz coined *thick description* to explain why raw video facts miss meaning: recording two boys rapidly closing one eyelid looks identical on camera, yet one is an involuntary *twitch* and the other is a conspiratorial *wink*—only deep contextual understanding tells them apart.',
    ],
    analogy:
      'A national survey is a satellite photo showing the shape and traffic density of an entire forest; ethnography is walking beneath the canopy with a field notebook to hear how the birds warn each other.',
    workedExample: {
      title: 'Catching social-desirability bias using mixed methods',
      setup:
        'A city survey reports that 92% of residents claim they "recycle rigorously every week," yet waste-plant sorting audits find half of blue bins are contaminated with greasy food wrappers.',
      steps: [
        'Spot survey weakness: respondents want to look virtuous (social-desirability bias) and genuinely misunderstand rules ("wish-cycling").',
        'Deploy behavioral observation: audit actual bin contents anonymously across neighborhoods.',
        'Run short ethnographic interviews right beside residents\' kitchens: discover confusing plastic symbols and missing apartment bin labels drive most errors.',
        'Synthesize: quantitative audits measure *how big* the gap is; qualitative interviews uncover *why* it happens.',
      ],
      result:
        'Combining numbers with grounded observation cures the blind spots of both—avoiding misleading statistics and unrepresentative anecdotes alike.',
    },
    deepDive: [
      'Rigorous ethnography confronts *reflexivity* and *positionality* (how the researcher\'s presence, age, gender, or outsider status alters what participants reveal—the Hawthorne/observer effect) and demands iterative coding, negative-case analysis, and triangulation rather than cherry-picking dramatic quotes. Historically, informed consent and institutional ethics boards evolved directly in response to exploitative studies.',
      'Quantitative sociology battles causal confounding through longitudinal panel surveys (following identical individuals across decades), natural experiments, audit studies (sending matched résumés differing only by one cue to measure real-world discrimination), and careful distinction between *statistical validity* and *construct validity* when turning lived categories (like race, religion, or stress) into survey bins.',
    ],
    commonPitfall:
      'Dismissing qualitative research as "just stories" *or* dismissing quantitative data as "cold numbers"—anecdotes without denominators mislead about frequency, while statistics without ethnography miss mechanisms and meaning.',
    frontier:
      'Ensuring algorithmic text-mining and digital trace scraping uphold consent, privacy, and transparency standards matching traditional field ethics.',
  },
  'soc-09': {
    fromScratch: [
      'Biological (physical) anthropology traces the evolutionary story of humans as primates—how our ancestors split from the chimpanzee/bonobo lineage roughly 6–7 million years ago, stood upright on two legs (*bipedalism*), expanded brains dramatically, shaped tools, mastered fire, and spread out of Africa across every continent on Earth.',
      'One vital discovery overturned 19th-century myths: *modern humans are remarkably genetically uniform*. Any two humans from opposite sides of the planet share roughly 99.9% of their DNA, and far more genetic variation exists *within* continental populations (especially inside Africa, humanity\'s ancestral home) than *between* them. Biological "race" categories do not line up neatly with distinct genetic subspecies.',
    ],
    analogy:
      'Human evolution was never a neat single-file parade from crouched ape to standing person; it looked like a sprawling tangled bush where several cousin species (Neanderthals, Denisovans, *Homo floresiensis*, *Homo sapiens*) overlapped, met, and even interbred.',
    workedExample: {
      title: 'Why lactase persistence evolved independently in separate regions',
      setup:
        'Most mammals stop digesting milk sugar (lactose) after weaning, yet many adults in Northern Europe, East Africa, and the Middle East drink milk comfortably.',
      steps: [
        'Check ancestral state: early humans switched off the lactase enzyme in childhood.',
        'Track cultural shift: societies that domesticated dairy cattle, goats, or camels gained a reliable nutrient- and water-rich food source during droughts.',
        'Identify distinct mutations: DNA sequencing shows European, Kenyan, and Sudanese herders carry *different* genetic switches turning the lactase gene permanently "on."',
        'Recognize convergent gene–culture co-evolution: identical cultural pressure (dairying) independently selected separate DNA tweaks inside just a few thousand years.',
      ],
      result:
        'Human biology and human culture continuously steer each other rather than running on separate tracks.',
    },
    deepDive: [
      'Fossil evidence (*Sahelanthropus*, *Australopithecus afarensis*, *Homo habilis*, *Homo erectus*, *Homo naledi*, Neanderthals, Denisovans) proves *mosaic evolution*: habitual bipedalism evolved millions of years *before* dramatic brain expansion (encephalization). The expensive-tissue and cooking hypotheses (Wrangham) note that cooking softened food and outsourced digestion, unlocking extra calories needed to fuel a metabolically greedy brain (~20% of resting energy).',
      'Clinal analysis (Lewontin, 1972; modern genomics) shows traits like skin pigmentation vary smoothly along continuous geographic gradients (*clines*) driven by ultraviolet radiation balancing folate protection (darker melanin near the equator) against vitamin D synthesis (lighter melanin at high latitudes)—unrelated to intelligence, temperament, or deep ancestry clusters.',
    ],
    commonPitfall:
      'Saying "humans evolved *from* modern chimpanzees"—chimps and humans are evolutionary *cousins* who each evolved for 6–7 million years from a shared extinct ancestor.',
    frontier:
      'Extracting ancient proteins (paleoproteomics) and sedimentary DNA from caves where intact bones vanished, revealing "ghost" hominin lineages.',
  },
  'soc-10': {
    fromScratch: [
      'Archaeology is detective work conducted on physical remains—foundations, broken pots, garbage pits (*middens*), pollen grains, charred seeds, bones, and burial gifts—to reconstruct how past peoples lived, ate, traded, and organized society long before written history or beyond elite palaces.',
      'Its golden rule is *context* (*provenience*): the exact three-dimensional spot and soil layer where an object sits tells far more than the object itself. Because deeper layers are generally older (*stratigraphy*), looting a pot to sell on a shelf destroys the historical evidence forever—like tearing one gorgeous word out of a burned book and discarding the rest of the page.',
    ],
    analogy:
      'A single gold coin sitting in a museum case tells you a king once existed; that same coin found wedged beneath a wooden hearth beside imported fish bones and child toys tells you how ordinary trade reached a frontier cottage.',
    workedExample: {
      title: 'Dating an ancient wooden beam with radiocarbon + tree rings',
      setup:
        'An archaeologist unearths a charred cedar beam inside a burned village house. How old is it?',
      steps: [
        'Use Carbon-14 ($^{14}\\text{C}$, half-life $\\approx 5{,}730$ years): living trees absorb $^{14}\\text{C}$ from air; after death it decays steadily into $^{14}\\text{N}$.',
        'Correct raw radiocarbon age using calibration curves built from *dendrochronology* (overlapping tree-ring width calendars) because atmospheric $^{14}\\text{C}$ fluctuates slightly over centuries.',
        'Account for the "old wood" problem: a cedar beam\'s inner rings may be 200 years older than the day the house was actually built or burned.',
        'Cross-check against *terminus post quem* ("date after which") from pottery styles and volcanic ash layers directly above and below.',
      ],
      result:
        'Reliable dating layers absolute physical clocks ($^{14}\\text{C}$, potassium-argon, optically stimulated luminescence) together with relative stratigraphy.',
    },
    deepDive: [
      'Theoretical archaeology evolved from *culture-history* (cataloging artifact styles as assumed ethnic tribes) through *processual ("New") archaeology* (Binford: hypothesis testing, ecological adaptation, systems analysis) to *post-processual* critiques (Hodder: emphasizing symbolism, ideology, agency, and recognizing material culture actively shapes social identity rather than passively reflecting it).',
      'Preservation bias severely skews the record: stone, fired clay, bone, and metal survive millennia, whereas textiles, wooden tools, baskets, and featherwork vanish outside extraordinary bogs, glaciers, or desert tombs. Modern non-invasive tools—ground-penetrating radar, airborne LiDAR, strontium isotope tooth analysis (tracing childhood migration!), and ancient dental calculus residues—recover intimate everyday biographies without destructive digging.',
    ],
    commonPitfall:
      'Confusing archaeology with paleontology—paleontologists study ancient non-human life and dinosaurs (millions of years ago); archaeologists study *human* material culture and behavior.',
    frontier:
      'Balancing open scientific access with community-led stewardship and repatriation of sacred objects and ancestral remains.',
  },
  'soc-04': {
    fromScratch: [
      'Culture is the shared toolkit of language, values, customs, stories, art, tools, and unspoken expectations passed from one generation to the next—not just opera or museums, but how close you stand in an elevator, what counts as breakfast, and how you greet an elder. Humans feel like fish in water inside their home culture: you barely notice it until you step into another one.',
      'Anthropologists navigate two opposite traps: *ethnocentrism* (judging every other culture\'s customs as weird or inferior by your own yardstick) and extreme uncritical relativism. *Methodological cultural relativism* simply asks you to *understand* a practice inside its own local web of meaning and ecology first—before forming any moral judgment.',
    ],
    analogy:
      'Culture works like an invisible pair of tinted glasses handed to you at birth: it effortlessly colors what feels "natural," "rude," or "common sense"—until traveling or listening deeply reveals other people wear completely different lenses.',
    workedExample: {
      title: 'Decoding the Kula ring gift economy of the Trobriand Islands',
      setup:
        'Islanders paddle dangerous open-ocean canoes across hundreds of miles just to trade shell necklaces (clockwise) for shell armbands (counter-clockwise)—items you can neither eat nor buy groceries with.',
      steps: [
        'Naive market reading: dismisses the voyage as irrational, wasteful hoarding of decorative junk.',
        'Ethnographic context (Malinowski): the voyages carry strict ceremonial prestige, build lifelong binding trust alliances across rival islands, and protect travelers during storms or famines.',
        'Parallel real trade: alongside formal Kula gifts, islanders safely swap practical yams, pots, fish, and canoes (*gimwali*).',
        'Recognize general law (Marcel Mauss, *The Gift*): gifts are never truly "free"—giving creates enduring reciprocal social obligations that knit decentralized communities together.',
      ],
      result:
        'What looks irrational through a narrow cash-only lens reveals sophisticated diplomacy, insurance, and peace-building architecture.',
    },
    deepDive: [
      'Anthropological models separate *emic* perspectives (insider categories and lived explanations) from *etic* perspectives (outsider analytical comparisons). Victor Turner analyzed *rites of passage* through van Gennep\'s three phases—separation, *liminality* ("betwixt and between" everyday status, generating intense egalitarian *communitas*), and reincorporation—found identically across graduations, pilgrimages, and military boot camps.',
      'Indigenous knowledge systems (traditional ecological knowledge, TEK) preserve multi-century empirical observations of fire regimes, plant genetics, seasonal animal migrations, and marine stocks encoded inside oral narrative, songlines, and sacred taboos—increasingly recognized as rigorous place-based science complementary to short-term Western instrumental monitoring.',
    ],
    commonPitfall:
      'Treating culture as a museum piece frozen in amber—every living culture constantly borrows, argues, remixes, and adapts across internal generations and external contact.',
    frontier:
      'Protecting Indigenous data sovereignty and intellectual property while co-producing climate adaptation and biodiversity conservation strategies.',
  },
  'soc-05': {
    fromScratch: [
      'Nobody enters the world knowing how to eat with chopsticks or forks, apologize, queue calmly, or joke professionally. *Socialization* is the lifelong learning process—driven by family, peers, schools, workplaces, and media—that turns helpless infants into functioning members of a social world. Even your inner sense of "who I am" grows partly like a mirror (Cooley\'s *looking-glass self*): imagining how you appear to others, interpreting their reaction, and adjusting accordingly.',
      'Erving Goffman pictured everyday social life as live theater (*dramaturgy*). On the *front stage* (a job interview, a classroom, a public feed), we carefully manage impressions using costumes, scripts, and posture; *back stage* (alone at home or whispering with trusted friends), we drop the mask and rest.',
    ],
    analogy:
      'Everyday conversation resembles an improvised play where nobody handed out printed lines—yet everyone quietly honors unspoken cues so neither actor gets embarrassed or drops character.',
    workedExample: {
      title: 'How Goffman\'s impression management handles a social awkwardness',
      setup:
        'Someone trips loudly across a quiet café floor and immediately mutters "Oops—who put that rug there!" while laughing lightly.',
      steps: [
        'Recognize the threat to *face* (positive social dignity claimed in public).',
        'Observe *face-work* / repair strategy: the playful remark signals to strangers "I am still competent and aware; nothing alarming happened."',
        'Notice bystander cooperation: nearby patrons look down politely or offer a small reassuring smile ("civil inattention") so everyone recovers smoothly.',
        'Contrast stage boundaries: notice how differently the same person reacts if alone in their kitchen (no front-stage audience to protect).',
      ],
      result:
        'Social order rests on thousands of tiny, mutual micro-repairs every hour—a fragile choreography exposed immediately whenever someone deliberately breaks the rules (Garfinkel\'s breaching experiments).',
    },
    deepDive: [
      'Mead divided the social self into the impulsive, creative *"I"* and the internalized societal expectations of the *"me"*, moving developmentally from imitation to *play* (taking one role) to the *game* (internalizing the "generalized other"—everyone\'s interlocking rules at once). Labeling theory extends this to identity drift: *primary deviance* (a minor slip) escalates into *secondary deviance* once authorities publicly stamp a sticky master status ("ex-con," "dropout") that reshapes self-concept and closes legitimate doors.',
      'Digital environments scramble classical dramaturgy via *context collapse* (danah boyd): on a single public platform, parents, bosses, close friends, and strangers simultaneously occupy one collapsed front stage—erasing the clean walls between audiences that physical rooms naturally enforced.',
    ],
    commonPitfall:
      'Assuming "performing a role" in front of others proves you are fake or manipulative—human identity is inherently relational, and adapting tone across a courtroom, a funeral, and a kitchen table is healthy social competence.',
    frontier:
      'Examining how algorithmic identity tags, persistent searchable archives, and synthetic avatars reshape adolescent self-formation and the right to start over.',
  },
  'soc-06': {
    fromScratch: [
      'Every large human society sorts people into unequal layers—*social stratification*—determining who commands wealth, prestige, legal protection, health, and longevity. Sociologists distinguish *closed* systems (like strict hereditary castes, where birth locks your position permanently) from *open* class systems (where movement—*social mobility*—is legally possible, though strongly tilted by starting line).',
      'Crucially, inequality operates along *multiple* intertwined axes: economic class (income and accumulated wealth), race/ethnicity (socially constructed groupings with massive real-world historical and material consequences), and gender (socially learned roles, expectations, and power hierarchies layered onto biological sex differences).',
    ],
    analogy:
      'Picture life not as a flat 100-meter sprint, but as a tiered escalator where some runners begin at the top landing wearing running shoes while others sprint upward on a steeper belt moving slowly backward.',
    workedExample: {
      title: 'Separating income mobility from wealth compounding across generations',
      setup:
        'Two families earn identical \\$70,000 annual salaries today, yet Family A owns a paid-off inherited home while Family B rents and carries student debt.',
      steps: [
        'Compare annual *income* (identical flow): superficial snapshots call both families "equal middle class."',
        'Compare *net wealth* (assets minus debts): Family A holds \\$350,000 equity while Family B holds $-\\$20{,}000$.',
        'Trace shock resilience: when a roof leaks or a layoff hits, Family A borrows cheaply or taps equity; Family B hits high-interest credit or eviction risk.',
        'Trace intergenerational transmission: Family A helps kids graduate debt-free and pay a home down payment, passing advantage silently forward—even without intentional favoritism.',
      ],
      result:
        'Wealth captures *accumulated history* (redlining, inheritance, compounding markets), explaining why closing annual wage gaps alone closes overall inequality far more slowly.',
    },
    deepDive: [
      'Stratification scholarship debates *opportunity hoarding* (Tilly: dominant groups securing durable access to valued resources via licensing, legacy admissions, or exclusionary zoning) and *social reproduction* (Bourdieu: cultural capital—comfort with academic jargon, travel, art norms—silently translating economic privilege into "meritocratic" school rewards). Intergenerational elasticity ($\\beta_{\\text{IGE}}$) quantifies persistence: higher $\\beta$ means parents\' income predicts children\'s income more tightly.',
      'Regarding race, sociology distinguishes individual prejudice (attitudes) from *institutional/structural racism*—rules, lending maps, school funding formulas tied to local property taxes, and sentencing ratios that produce unequal outcomes *even when* no individual clerk harbors personal malice today. Similarly, gender scholarship tracks horizontal segregation (occupations clustered by gender), vertical ceilings, and the "second shift" (unpaid domestic and care labor).',
    ],
    commonPitfall:
      'Confusing "meritocracy exists partially" with "outcomes reflect pure effort"—effort genuinely moves individuals *within* a starting bracket, yet ZIP code, family wealth, and early health dramatically widen or narrow the finish line.',
    frontier:
      'Mapping neighborhood-level upward mobility using massive tax-record cohorts (Chetty et al.) to separate *causal* place effects from family sorting.',
  },
  'soc-07': {
    fromScratch: [
      'Institutions are the sturdy, repeating playbooks societies build to solve recurring human needs: *family* (raising children, pooling care), *education* (transmitting knowledge and credentials), *religion* (shared meaning, ritual, solidarity), and *work/economy* (producing goods and coordinating labor). They outlast every single person passing through them—you leave a university or company, yet the roles, traditions, and diplomas keep operating.',
      'Institutions carry both *manifest functions* (their advertised official mission, like universities teaching chemistry) and *latent functions* (hidden side effects, like universities acting as matchmaking hubs, status filters, or holding tanks delaying entry into the labor market).',
    ],
    analogy:
      'An institution is like a riverbed carved into rock: individual drops of water (people) rush past every second, yet the banks steadily steer where almost everyone flows.',
    workedExample: {
      title: 'Why bureaucracies succeed brilliantly AND frustrate everyone',
      setup:
        'Why do modern hospitals, tax offices, and transit agencies rely on rigid forms, job titles, and written rules instead of friendly personal favors?',
      steps: [
        'List Max Weber\'s bureaucratic pillars: clear division of labor, written rules, merit hiring, impersonal equal treatment, and hierarchy.',
        'Recognize the superpower: impersonality dramatically cuts nepotism, bribery, and arbitrary whims when serving millions of strangers.',
        'Spot the shadow side (*goal displacement*): clerks begin worshipping the checkbox itself instead of the human goal the rule originally protected.',
        'Check modern hybrids: resilient organizations pair clear baseline rules with bounded frontline discretion to handle rare edge cases.',
      ],
      result:
        'Bureaucracy is exasperating up close, yet historically replaced far crueler systems where only family connections or bribes bought basic rights.',
    },
    deepDive: [
      'New Institutionalism highlights *isomorphism* (DiMaggio and Powell): organizations copy identical templates—not always because they maximize efficiency, but due to *coercive* laws, *mimetic* imitation under uncertainty, and *normative* professionalization. Meanwhile, *credentialism* (Collins) describes degree inflation where expanding college access forces employers to demand bachelor\'s degrees even for tasks unchanged in skill—turning education partially into an arms race over relative rank (positional goods).',
      'Family demographics have undergone the "Second Demographic Transition" across industrialized nations: delayed marriage, falling fertility, dual-earner norms, rising single-person households, and diverse chosen/blended families—creating fresh policy tensions around elder care, childcare affordability, and workplace flexibility built around outdated single-breadwinner assumptions.',
    ],
    commonPitfall:
      'Assuming a broken institution exists because stupid or evil people run it—often smart, well-intentioned staff are trapped inside misaligned metrics, short funding horizons, and legacy incentives (*Goodhart\'s Law*: when a measure becomes a target, it ceases to be a good measure).',
    frontier:
      'Designing institutional trust and accountable governance inside decentralized platforms, shrinking civic associations, and aging low-fertility societies.',
  },
  'soc-08': {
    fromScratch: [
      'You are embedded in a vast invisible web of relationships—family, coworkers, classmates, neighbors, online communities. *Social network analysis* maps people as *nodes* and ties as *edges*, uncovering surprising mathematical laws about how jobs, rumors, viruses, and new ideas travel.',
      'Mark Granovetter uncovered one of sociology\'s most famous paradoxes: *the strength of weak ties*. Your closest friends (*strong ties*) share emotional loyalty and support—yet usually know the exact same people and job openings you already know. Friendly acquaintances (*weak ties*) build bridges across completely separate social circles, delivering *novel* information, opportunities, and breakthroughs.',
    ],
    analogy:
      'Strong ties keep your ship tightly moored inside a safe harbor; weak ties throw rope bridges across open water to neighboring islands full of news you would never hear at home.',
    workedExample: {
      title: 'Why behaviors spread differently than simple rumors (complex contagion)',
      setup:
        'Compare how a viral meme spreads versus how a costly new habit (like joining a risky protest or buying solar panels) spreads through a network.',
      steps: [
        'Simple contagion (virus or rumor): *one single exposure* from one weak tie is often enough to infect you—long-range random bridges speed transmission wildly.',
        'Complex contagion (Centola): adopting a costly or controversial behavior demands *social proof* from multiple trusted neighbors at once.',
        'Test network shape: wide clustered neighborhoods with overlapping ties spread complex behaviors *faster and further* than thin scattered weak ties.',
        'Check application: launching a new civic norm works best by saturating one tight community first rather than blasting isolated ads across ten thousand strangers.',
      ],
      result:
        'Information travels fastest through weak *bridges*; trust and costly action travel best through reinforced local *clusters*.',
    },
    deepDive: [
      'Network science quantifies *centrality* (degree, betweenness, eigenvector centrality), *structural holes* (Burt: brokerage power accruing to actors spanning disconnected clusters), *homophily* ("birds of a feather flock together"—driving echo chambers even without malice), and *triadic closure* (if A knows B and B knows C, A and C eventually connect). Social capital splits into *bonding* (cohesive solidarity inside a group), *bridging* (cross-group trust), and *linking* (connections upward to formal institutions).',
      'Small-world networks combine high local clustering with tiny average path lengths (Milgram\'s "six degrees"). Importantly, the *friendship paradox* proves mathematically that on average your friends have **more** friends than you do—a sampling bias that lets public-health officials monitor flu outbreaks earlier by tracking nominated "friends of random people" rather than purely random individuals.',
    ],
    commonPitfall:
      'Confusing correlation inside social networks (homophily—similar people chose each other!) with causal contagion (friends *changed* each other)—separating selection from influence requires longitudinal or randomized designs.',
    frontier:
      'Auditing whether algorithmic recommendation feeds amplify bridging cross-cutting ties or accelerate homophilic fragmentation and polarization.',
  },
  'soc-11': {
    fromScratch: [
      'In sociology, *deviance* does not automatically mean evil or cruel—it means any action, belief, or trait that breaks a group\'s current norms (from jaywalking to wearing pajamas to a wedding to peaceful civil disobedience!). What counts as deviant shifts dramatically across eras and cultures: smoking indoors, left-handedness, and voting rights all flipped sides of the rulebook inside living memory.',
      'Societies maintain order through *social control*—mostly informal (eyebrows, gossip, praise, embarrassment) backed by formal rules (police, courts, prisons). When deep injustice locks unfair rules in place, ordinary citizens organize *social movements*—sustained collective campaigns blending shared grievances, resources, framing, and political openings to rewrite the norms themselves.',
    ],
    analogy:
      'Social norms work like an invisible fence with a chime collar: informal glances nudge 95% of everyday traffic cleanly inside the lines long before a formal judge or fine ever enters the story.',
    workedExample: {
      title: 'Why grievances alone rarely spark a successful social movement',
      setup:
        'Millions of citizens endure unfair working conditions for decades without protesting—then suddenly a coordinated movement erupts and wins lasting reform.',
      steps: [
        'Note constant baseline: anger and hardship exist almost everywhere in history, so grievance alone cannot explain timing.',
        'Check *Resource Mobilization* (McCarthy and Zald): movements need durable infrastructure—churches, unions, meeting halls, legal funds, printers, trusted leaders.',
        'Check *Political Opportunity Structure*: divisions among elites, war pressures, or new media lower the cost of collective action.',
        'Check *Threshold effects & Framing* (Granovetter): turning private pain into a shared injustice frame pushes early movers past fear until mass participation feels safe and inevitable.',
      ],
      result:
        'Successful movements succeed less through sudden spontaneous rage than through patient organizing, strategic framing, and seizing brief political cracks.',
    },
    deepDive: [
      'Criminological theory compares *strain theory* (Merton: disconnect between culturally lauded goals and legitimate means producing innovation, ritualism, retreatism, or rebellion), *social disorganization* (neighborhood cohesion and collective efficacy reducing street crime), *routine activity theory* (motivated offender + suitable target + absent capable guardian), and *labeling / differential association* explanations. Empirical meta-analyses consistently find *certainty and swiftness* of detection deter crime far more reliably than escalating extreme sentence severity.',
      'Social-movement scholarship maps the *repertoire of contention* (Tilly: strikes, boycotts, sit-ins, marches) and tracks lifecycle risks: co-optation, internal schism, repression, and the "iron law of oligarchy" (Michels: democratic grassroots organizations drifting toward entrenched leadership bureaucracies over time).',
    ],
    commonPitfall:
      'Assuming rising crime headlines equal rising actual crime rates—news coverage and social-media clips systematically overrepresent rare violent events even during decades of steady statistical decline.',
    frontier:
      'Comparing durable high-trust offline coalition building against fleeting, fragile "clicktivism" waves mobilized rapidly over social media without lasting leadership structures.',
  },
  'soc-12': {
    fromScratch: [
      'Science and technology are often pictured as pure lone breakthroughs floating cleanly above society. *Science and Technology Studies (STS)* shows they are deeply human endeavors shaped by funding priorities, military contracts, peer-review norms, laboratory rivalries, and cultural assumptions—**without** throwing out objective reality!',
      'At the same time, technologies are never purely neutral tools: the way a bridge, smartphone app, or medical algorithm is designed quietly nudges certain uses while blocking others (*affordances* and "scripts"). Understanding both directions—how society shapes tech AND how tech reshapes society—protects us from blind hype and panicked technophobia alike.',
    ],
    analogy:
      'A highway overpass built too low for city buses quietly acts as urban policy poured into concrete: even without a sign forbidding commuters, the physical design shapes who gets to reach the beach.',
    workedExample: {
      title: 'Why the standard QWERTY keyboard survived far faster rivals',
      setup:
        'Alternative keyboard layouts promised slightly faster typing speeds, yet almost every laptop on Earth still ships with QWERTY.',
      steps: [
        'Trace early origin: QWERTY originated in the 1870s typewriter era to separate commonly paired mechanical hammers so they jammed less often.',
        'Watch *path dependence* lock in: once millions of typists memorized muscle memory and schools taught touch-typing on QWERTY, switching costs exploded.',
        'Notice network externalities: buying a rare layout breaks every shared office computer and borrowed laptop.',
        'Avoid technological determinism: market adoption locks around timing, standards, and habits—not always pure abstract engineering optimality.',
      ],
      result:
        'Social history gets baked permanently inside everyday standards, file formats, and hardware interfaces.',
    },
    deepDive: [
      'Robert K. Merton formulated science\'s classic institutional ethos (*CUDOS*): Communalism, Universalism, Disinterestedness, and Organized Skepticism—norms frequently strained by patent secrecy, hyper-competitive grants, and publication bias. Thomas Kuhn\'s *Structure of Scientific Revolutions* distinguished *normal science* (puzzle solving inside a shared paradigm) from *paradigm shifts* triggered by accumulating anomalies, though sociologists warn against extreme "anything goes" relativism that conflates social negotiation with empirical indifference.',
      'Actor-Network Theory (Latour, Callon) tracks heterogeneous networks pairing humans, microbes, sensors, and documents symmetrically, while contemporary algorithmic-society research exposes *automation bias*, skewed training datasets reflecting historical inequalities, and surveillance capitalism converting human behavioral residue into predictive targeting markets.',
    ],
    commonPitfall:
      'Falling into *technological determinism*—claiming "the printing press caused democracy" or "AI will inevitably cause X" as if machines run on rails with zero human law, labor organizing, or institutional choice steering them.',
    frontier:
      'Building public-interest auditing, scientific reproducibility standards, and democratic governance around rapidly deploying AI and bioengineering systems.',
  },
};
