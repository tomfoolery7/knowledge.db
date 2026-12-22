import type { Chapter } from '../types';

export const SOCIOLOGY_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'soc-07', number: '09', slug: 'institutions-family-education-religion-work', part: 'Inequality, Institutions & Change', domain: 'Institutions',
    title: 'Institutions: Family, Education, Religion & Work',
    subtitle: 'Kinship diversity, credentialism, hidden curriculum, secularization, and precarious labor.',
    summary: 'How enduring organizational pillars coordinate care, learning, belief, and livelihoods.',
    readTime: '6 min read',
    sections: [
      { id: 'family-edu', title: 'Family Forms and Educational Credentialism', paragraphs: [
        'Family structures mutate rapidly with urbanization, life expectancy, and contraception. Schools educate skills *and* sort talent: the *hidden curriculum* rewards punctuality and compliance, while *credentialism* inflates required degrees faster than actual job complexity.'
      ], keyPoints: [
        { term: 'Credentialism', detail: 'Over-reliance on formal diplomas as screening signals beyond strictly required job skills.' },
        { term: 'Hidden Curriculum', detail: 'Implicit behavioral norms—obedience, competition, punctuality—taught alongside subjects.' },
      ] },
      { id: 'religion-work', title: 'Religion, Solidarity, and Changing Work', paragraphs: [
        'Religious institutions supply ritual community, moral frames, and charitable networks. Modern labor shifts from lifelong industrial pensions toward flexible service and platform *gig work*, transferring income volatility back onto workers.'
      ], keyPoints: [
        { term: 'Secularization', detail: 'Long-term shift reducing religious institutions’ direct authority over public governance.' },
        { term: 'Precarious Work', detail: 'Unstable, contract, or gig employment lacking predictable hours or benefits.' },
      ] },
      { id: 'inst-compare', title: 'Manifest vs. Latent Functions', paragraphs: [
        'Robert Merton separated an institution’s stated purpose (*manifest*) from its unintended social effects (*latent*).'
      ], comparison: { heading: 'Institutional Functions', columns: ['Institution', 'Manifest Role', 'Latent Role'], rows: [['Schools', 'Teach literacy & science', 'Childcare, sorting, networks'], ['Family', 'Raise children & share care', 'Transfers wealth & habitus'], ['Work', 'Produce goods & wages', 'Identity, schedule, civic ties']] } },
    ],
    thinkers: [
      { name: 'Robert K. Merton', years: '1910–2003', contribution: 'Distinguished manifest vs. latent institutional functions and self-fulfilling prophecies.' },
      { name: 'Arlie Hochschild', years: 'b. 1940', contribution: 'Documented emotional labor and the “second shift” of unpaid household care.' },
    ],
    coreTerms: ['Credentialism', 'Hidden Curriculum', 'Secularization', 'Precarious Work', 'Emotional Labor', 'Manifest Function'],
    takeaways: ['Institutions serve hidden latent roles far beyond their official mission statements.', 'Credential inflation raises entry costs without always lifting actual productivity.', 'Unpaid household and emotional labor underpin all visible market output.'],
  },
  {
    id: 'soc-08', number: '10', slug: 'social-networks-weak-ties-collective-behavior', part: 'Inequality, Institutions & Change', domain: 'Networks',
    title: 'Social Networks, Contagion & Social Capital',
    subtitle: 'Strong vs. weak ties, structural holes, homophily, complex contagion, and social capital.',
    summary: 'How graph topology governs job leads, viral behaviors, and polarized echo chambers.',
    readTime: '7 min read', relatedModel: 'weak-ties',
    sections: [
      { id: 'weak-ties', title: 'Strength of Weak Ties and Structural Holes', paragraphs: [
        'Mark Granovetter uncovered a surprise: job leads flow disproportionately from *weak ties* (acquaintances) rather than best friends—because close friends share your same overlapping circle and know nothing new. Brokers spanning *structural holes* between disconnected clusters harvest novel ideas and opportunity.'
      ], keyPoints: [
        { term: 'Weak Ties', detail: 'Casual acquaintance links bridging disconnected social clusters with novel information.' },
        { term: 'Homophily', detail: 'Tendency (“birds of a feather”) for people to connect with similar others, reinforcing silos.' },
      ] },
      { id: 'contagion', title: 'Simple vs. Complex Contagion', paragraphs: [
        'Rumors spread across single links (*simple contagion*), yet costly behaviors—adopting new norms, joining protests—require *multiple reinforcing neighbors* (*complex contagion*).'
      ], keyPoints: [
        { term: 'Structural Hole', detail: 'Absence of direct connection between two dense groups creating bridging leverage.' },
        { term: 'Complex Contagion', detail: 'Adoption requiring social proof from several trusted contacts simultaneously.' },
      ] },
      { id: 'ties-compare', title: 'Bonding vs. Bridging Capital', paragraphs: [
        'Healthy communities blend tight *bonding* support (crisis care) with wide *bridging* reach (mobility).'
      ], comparison: { heading: 'Network Tie Properties', columns: ['Type', 'Best At', 'Weakness'], rows: [['Strong / bonding', 'Emotional support, trust', 'Redundant information'], ['Weak / bridging', 'New jobs, innovation', 'Low crisis commitment']] } },
    ],
    thinkers: [
      { name: 'Mark Granovetter', years: 'b. 1943', contribution: 'Proved weak ties bridge distant clusters to surface novel job opportunities.' },
      { name: 'Ronald Burt', years: 'b. 1949', contribution: 'Quantified creativity and brokerage advantages across structural holes.' },
    ],
    coreTerms: ['Weak Ties', 'Homophily', 'Structural Hole', 'Complex Contagion', 'Bonding Capital', 'Bridging Capital'],
    takeaways: ['Close friends give comfort; casual acquaintances give fresh reach and job leads.', 'Homophily sorts networks organically into reinforcing echo chambers.', 'High-stakes behavior change spreads via multiple trusted neighbors, not viral strangers.'],
  },
  {
    id: 'soc-09', number: '04', slug: 'biological-anthropology-human-evolution', part: 'Foundations, Origins & Culture', domain: 'Bio-Anthropology',
    title: 'Biological Anthropology & Human Evolution',
    subtitle: 'Bipedalism, encephalization, hominins, Out-of-Africa dispersal, Denisovans, and gene–culture coevolution.',
    summary: 'Fossil, primate, and genomic evidence tracing how *Homo sapiens* became a planetary species.',
    readTime: '6 min read',
    sections: [
      { id: 'hominin-arc', title: 'Bipedalism Before Big Brains', paragraphs: [
        'Contrary to old assumptions, *bipedalism* evolved millions of years *before* dramatic brain enlargement—freeing hands for carrying, tools, and cooling on African savannas. Stone toolkits, controlled fire, cooking, and *shared cooperative childcare* fueled costly human encephalization.'
      ], keyPoints: [
        { term: 'Bipedalism', detail: 'Habitual upright two-legged walking preceding major hominin brain expansion.' },
        { term: 'Encephalization', detail: 'Disproportionate expansion of brain mass relative to body size across *Homo* evolution.' },
      ] },
      { id: 'dispersal-admixture', title: 'Out of Africa and Ancient Admixture', paragraphs: [
        'Genomics reveals *Homo sapiens* originated across Africa (~300 ka), dispersed globally, and *interbred* modestly with Neanderthals and Denisovans—leaving subtle legacy genes influencing immunity and high-altitude Tibetan adaptation.'
      ], keyPoints: [
        { term: 'Gene–Culture Coevolution', detail: 'Feedback loop where cultural habits (dairying, cooking) steer genetic selection.' },
        { term: 'Neanderthal Admixture', detail: 'Low-percentage archaic hominin DNA preserved inside modern non-African genomes.' },
      ] },
      { id: 'diversity-fact', title: 'Unity Beneath Surface Variation', paragraphs: [
        'Modern humans share >99.9% genetic identity; most diversity resides *within* local populations rather than between continents.'
      ], comparison: { heading: 'Key Hominin Milestones', columns: ['Milestone', 'Approx. Era', 'Significance'], rows: [['Bipedal *Australopithecus*', '~4–3 Ma', 'Upright savanna locomotion'], ['*Homo erectus* & fire', '~1.9–1 Ma', 'First global hominin dispersal'], ['*Homo sapiens* + language', '~300 ka+', 'Cumulative symbolic culture']] } },
    ],
    thinkers: [
      { name: 'Jane Goodall', years: 'b. 1934', contribution: 'Documented wild chimpanzee toolmaking, emotion, and social politics.' },
      { name: 'Svante Pääbo', years: 'b. 1955', contribution: 'Sequenced Neanderthal and Denisovan genomes launching paleogenomics.' },
    ],
    coreTerms: ['Bipedalism', 'Encephalization', 'Gene–Culture Coevolution', 'Neanderthal Admixture', 'Hominin', 'Cumulative Culture'],
    takeaways: ['Upright walking came millions of years before large human brains evolved.', 'Culture feeds back directly on biology, as lactose tolerance in dairying groups illustrates.', 'Global human genetic diversity is shallow and greatest *within* Africa.'],
  },
  {
    id: 'soc-10', number: '05', slug: 'archaeology-material-culture-early-societies', part: 'Foundations, Origins & Culture', domain: 'Archaeology',
    title: 'Archaeology, Material Culture & Early Societies',
    subtitle: 'Stratigraphy, excavation ethics, artifacts, radiocarbon, LiDAR, and lost-city recovery.',
    summary: 'Reading silent material remnants to reconstruct past technology, diet, trade, and belief.',
    readTime: '6 min read',
    sections: [
      { id: 'context-strat', title: 'Context Is Everything: Stratigraphy', paragraphs: [
        'An artifact stripped from its soil layer loses nearly all scientific value. Archaeology relies on *in situ context* and *stratigraphy* (superposition: deeper undisturbed layers are older), combining pottery seriation, *radiocarbon dating*, pollen cores, and isotope bone chemistry to map past diets and migrations.'
      ], keyPoints: [
        { term: 'Material Culture', detail: 'Physical objects, buildings, tools, and waste reflecting everyday human behavior.' },
        { term: 'In Situ Context', detail: 'Exact 3D soil position and neighboring artifacts essential for scientific dating.' },
      ] },
      { id: 'remote-ethics', title: 'Non-Invasive Survey and Repatriation Ethics', paragraphs: [
        'Airborne *LiDAR* penetrates dense jungle canopies to reveal Maya causeways and Angkor reservoirs without disturbing soil. Modern archaeology emphasizes stewardship and *repatriation* of sacred remains and looted heritage to descendant communities.'
      ], keyPoints: [
        { term: 'LiDAR Survey', detail: 'Laser terrain mapping exposing buried earthworks beneath heavy forest cover.' },
        { term: 'Repatriation', detail: 'Returning displaced ancestral remains and cultural heritage to descendant nations.' },
      ] },
      { id: 'trash-gold', title: 'Ancient Trash Tells Honest Stories', paragraphs: [
        'Royal monuments brag; discarded kitchen middens reveal what ordinary families genuinely ate and traded.'
      ], comparison: { heading: 'Archaeological Evidence', columns: ['Find', 'Reveals', 'Advantage'], rows: [['Midden / seeds', 'Daily diet & crops', 'Unfiltered by propaganda'], ['Obsidian / coins', 'Long-distance trade', 'Traceable quarry source'], ['Isotopes in teeth', 'Childhood migration', 'Direct personal biology']] } },
    ],
    thinkers: [
      { name: 'Flinders Petrie', years: '1853–1942', contribution: 'Introduced rigorous stratigraphic recording and ceramic sequence dating.' },
      { name: 'Kathleen Kenyon', years: '1906–1978', contribution: 'Perfected Wheeler–Kenyon grid excavation preserving crisp vertical context.' },
    ],
    coreTerms: ['Material Culture', 'In Situ Context', 'LiDAR Survey', 'Repatriation', 'Midden', 'Seriation'],
    takeaways: ['Looting destroys scientific history by erasing an artifact’s exact stratigraphic context.', 'Everyday waste pits often tell truer stories than triumphant royal monuments.', 'LiDAR and isotope chemistry reconstruct ancient cities and migrations non-invasively.'],
  },
  {
    id: 'soc-11', number: '11', slug: 'deviance-crime-control-social-movements', part: 'Inequality, Institutions & Change', domain: 'Control & Change',
    title: 'Deviance, Crime, Social Control & Social Movements',
    subtitle: 'Labeling theory, social norms, deterrence, threshold riots, resource mobilization, and framing.',
    summary: 'How societies police rule-breaking—and how coordinated minorities rewrite rules from below.',
    readTime: '7 min read', relatedModel: 'collective-threshold',
    sections: [
      { id: 'deviance-control', title: 'Deviance, Labeling, and Deterrence', paragraphs: [
        '*Deviance* is relative to context and time—not fixed in biology. *Labeling theory* shows stigmatizing labels can entrench repeat offending (*secondary deviance*). In criminology, *certainty* of swift accountability deters crime far more reliably than extreme rare prison sentences.'
      ], keyPoints: [
        { term: 'Labeling Theory', detail: 'View that attaching deviant identities pushes labeled individuals further into outsider roles.' },
        { term: 'Social Control', detail: 'Informal norms (shame, praise) and formal legal sanctions maintaining behavioral order.' },
      ] },
      { id: 'movements', title: 'Collective Action and Threshold Cascades', paragraphs: [
        'Protests surge nonlinearly via *threshold cascades* (Granovetter): once visible turnout crosses cautious bystanders’ personal comfort thresholds, participation snowballs rapidly. Durable *social movements* sustain momentum through *resource mobilization* and resonant moral *framing*.'
      ], keyPoints: [
        { term: 'Social Movement', detail: 'Sustained organized collective effort seeking or resisting institutional and cultural change.' },
        { term: 'Threshold Cascade', detail: 'Nonlinear jump in participation when growing crowd size triggers cautious joiners.' },
      ] },
      { id: 'movement-tools', title: 'Sparks vs. Sustained Organizing', paragraphs: [
        'Viral hashtags spark visibility rapidly; durable policy change demands coalition discipline, leaders, and local hubs.'
      ], comparison: { heading: 'Control Mechanisms', columns: ['Type', 'Enforcer', 'Example'], rows: [['Informal', 'Peers, family, gossip', 'Ostracism, applause'], ['Formal', 'State, courts, police', 'Fines, incarceration'], ['Collective shift', 'Social movements', 'Civil rights, suffrage']] } },
    ],
    thinkers: [
      { name: 'Howard Becker', years: '1928–2023', contribution: 'Pioneered labeling theory explaining how society defines “outsiders.”' },
      { name: 'Charles Tilly', years: '1929–2008', contribution: 'Mapped repertoires of contention and resource mobilization across social movements.' },
    ],
    coreTerms: ['Labeling Theory', 'Social Control', 'Social Movement', 'Threshold Cascade', 'Resource Mobilization', 'Deviance'],
    takeaways: ['Deviance shifts historically—yesterday’s taboo often becomes tomorrow’s right.', 'Consistent, swift certainty outperforms harsh sporadic punishment for deterrence.', 'Social movements cascade swiftly once early risk-takers cross moderate thresholds.'],
  },
  {
    id: 'soc-12', number: '12', slug: 'sociology-of-science-technology-media', part: 'Inequality, Institutions & Change', domain: 'STS & Media',
    title: 'Sociology of Science, Technology & Media',
    subtitle: 'Paradigm shifts, STS, algorithmic curation, attention economy, and public trust.',
    summary: 'How scientific consensus, technological design, and media algorithms shape shared reality.',
    readTime: '6 min read',
    sections: [
      { id: 'sts-science', title: 'Science as Social Institution and Paradigms', paragraphs: [
        'Science gains objectivity not because scientists lack bias, but through *organized skepticism*—peer review, replication, and open critique. Thomas Kuhn traced normal puzzle-solving punctuated by *paradigm shifts* when anomalies overwhelm old assumptions. *STS* (Science & Technology Studies) shows technologies embed designers’ values and politics.'
      ], keyPoints: [
        { term: 'Paradigm Shift', detail: 'Fundamental reorganization of core theories and methods after persistent anomalies.' },
        { term: 'Attention Economy', detail: 'Information-abundant ecosystem where human attention acts as the scarce monetized asset.' },
      ] },
      { id: 'media-trust', title: 'Algorithmic Feeds and Institutional Trust', paragraphs: [
        'Broadcast media once centralized shared facts; engagement-ranked feeds reward high-arousal outrage, fragmenting publics into competing realities. Rebuilding *epistemic trust* demands transparency, local journalism, and resilient platform incentives.'
      ], keyPoints: [
        { term: 'STS', detail: 'Interdisciplinary study of how society, politics, and culture co-shape science and technology.' },
        { term: 'Filter Bubble', detail: 'Algorithmic narrowing isolating users inside confirming views and low cross-exposure.' },
      ] },
      { id: 'media-eras', title: 'From Print to Ranked Feeds', paragraphs: [
        'Every shift in information cost reshapes political trust, scientific literacy, and collective coordination.'
      ], comparison: { heading: 'Media Architectures', columns: ['Era', 'Gatekeeper', 'Core Risk'], rows: [['Print / broadcast', 'Editors & scarcity', 'Narrow elite exclusion'], ['Social / ranked feed', 'Engagement algorithm', 'Outrage & fragmentation']] } },
    ],
    thinkers: [
      { name: 'Thomas Kuhn', years: '1922–1996', contribution: 'Distinguished normal science from revolutionary paradigm shifts.' },
      { name: 'Bruno Latour', years: '1947–2022', contribution: 'Pioneered actor-network analysis in Science & Technology Studies.' },
    ],
    coreTerms: ['Paradigm Shift', 'Attention Economy', 'STS', 'Filter Bubble', 'Organized Skepticism', 'Epistemic Trust'],
    takeaways: ['Scientific reliability rests on adversarial peer critique, not infallible individuals.', 'Technology is never purely neutral—every default nudges power and behavior.', 'Engagement-optimized feeds monetize emotional arousal over quiet accuracy.'],
  },
];
