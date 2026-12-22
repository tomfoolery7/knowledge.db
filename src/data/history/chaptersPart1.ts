import type { Chapter } from '../types';

export const HISTORY_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'hist-01', number: '01', slug: 'historiography-primary-sources-method', part: 'Foundations & Antiquity', domain: 'Historiography',
    title: 'Historiography, Primary Sources & Historical Method',
    subtitle: 'Source criticism, bias, periodization, causality, longue durée, and archive ethics.',
    summary: 'How historians reconstruct contested pasts from fragmentary records without falling into presentism.',
    readTime: '6 min read', relatedModel: 'braudel-scales',
    sections: [
      { id: 'sources-method', title: 'Primary Sources, Bias, and Source Criticism', paragraphs: [
        'History is not a static list of dates but disciplined inquiry grounded in *primary sources*—letters, decrees, censuses, archaeology, oral traditions—interrogated for authorship, audience, date, and silent omissions. *Secondary sources* synthesize debates across competing interpretations, while *historiography* tracks how historians themselves rewrite the past as new evidence and questions emerge.'
      ], keyPoints: [
        { term: 'Primary Source', detail: 'Firsthand artifact, document, or testimony produced contemporaneously with the period studied.' },
        { term: 'Historiography', detail: 'Study of how historical methods, schools, and interpretations evolve across generations.' },
      ] },
      { id: 'periodization-scales', title: 'Periodization, Presentism, and Time Scales', paragraphs: [
        'The Annales school distinguished fleeting political *events* from slower economic *conjunctures* and geographic *longue durée* structures. Historians guard against *presentism*—judging past actors solely by contemporary assumptions—while recognizing silence in archives often erases non-elite lives.'
      ], keyPoints: [
        { term: 'Longue Durée', detail: 'Multi-century structural history shaped by climate, geography, demography, and institutions.' },
        { term: 'Presentism', detail: 'Anachronistically reading modern concepts or standards directly into earlier historical eras.' },
      ] },
      { id: 'triangulation', title: 'Corroborating Incomplete Records', paragraphs: [
        'Converging independent textual, material, and scientific (radiocarbon, ancient DNA) lines yields durable confidence.'
      ], comparison: { heading: 'Historical Source Types', columns: ['Type', 'Example', 'Key Limit'], rows: [['State archive', 'Tax ledgers, treaties', 'Reflects elite priorities'], ['Material record', 'Pottery, coins, ruins', 'Lacks explicit motives'], ['Oral history', 'Epic, interview', 'Memory drift over time']] } },
    ],
    thinkers: [
      { name: 'Herodotus & Thucydides', years: '5th c. BCE', contribution: 'Pioneered comparative inquiry and critical political causation in historical narrative.' },
      { name: 'Fernand Braudel', years: '1902–1985', contribution: 'Unified geography, demography, and economics under multi-scale longue durée analysis.' },
    ],
    coreTerms: ['Primary Source', 'Historiography', 'Longue Durée', 'Presentism', 'Source Criticism', 'Periodization'],
    takeaways: ['History tests claims against corroborating primary evidence, never pure myth or memory.', 'Every archive records someone’s power—always ask who is missing from the page.', 'Separating events from multi-century structures clarifies deep historical causes.'],
  },
  {
    id: 'hist-02', number: '02', slug: 'prehistory-foraging-agricultural-transition', part: 'Foundations & Antiquity', domain: 'Prehistory',
    title: 'Prehistory, Foraging & The Agricultural Transition',
    subtitle: 'Paleolithic mobility, Neolithic domestication, sedentism, surplus, and early urbanism.',
    summary: 'How small mobile bands transformed into settled farming villages and surplus-bearing towns.',
    readTime: '6 min read',
    sections: [
      { id: 'foraging-world', title: 'Deep Paleolithic Life and Symbolic Culture', paragraphs: [
        'For over 95% of *Homo sapiens* history, human communities lived as mobile *hunter-gatherers*, mastering fire, complex language, composite tools, trade networks, and symbolic art across every habitable continent. Mobility kept possessions light and social hierarchy comparatively flat.'
      ], keyPoints: [
        { term: 'Paleolithic Era', detail: 'Long prehistoric epoch of stone-tool foraging, global dispersal, and symbolic culture.' },
        { term: 'Neolithic Transition', detail: 'Independent global shifts from wild foraging to plant/animal domestication and settled villages.' },
      ] },
      { id: 'agriculture-surplus', title: 'Domestication, Surplus, and Trade-Offs', paragraphs: [
        'Beginning ~12,000 years ago independently across the Fertile Crescent, China, Mesoamerica, the Andes, and New Guinea, *domestication* unlocked storable grain surplus and soaring population density—at the cost of harder labor, narrower diets, epidemic zoonoses, and steeper social stratification.'
      ], keyPoints: [
        { term: 'Agricultural Surplus', detail: 'Food output beyond farmer subsistence enabling artisans, priests, scribes, and states.' },
        { term: 'Sedentism', detail: 'Year-round settlement in permanent structures tied to cultivated fields and granaries.' },
      ] },
      { id: 'domestication-centers', title: 'Independent Origins', paragraphs: [
        'Farming arose independently where wild cereal grasses, legumes, or tubers matched domesticable herd animals.'
      ], comparison: { heading: 'Major Domestication Hubs', columns: ['Region', 'Staple Crops', 'Early Era'], rows: [['Fertile Crescent', 'Wheat, barley, lentils', '~10,000 BCE'], ['China (Yangtze/Yellow)', 'Rice, millet', '~8,000 BCE'], ['Mesoamerica & Andes', 'Maize, beans, potato', '~6,000–3,000 BCE']] } },
    ],
    thinkers: [
      { name: 'V. Gordon Childe', years: '1892–1957', contribution: 'Coined the “Neolithic Revolution” and “Urban Revolution” linking surplus to state formation.' },
      { name: 'Jared Diamond', years: 'b. 1937', contribution: 'Analyzed continental axis and domesticable species shaping divergent agrarian spreads.' },
    ],
    coreTerms: ['Paleolithic Era', 'Neolithic Transition', 'Agricultural Surplus', 'Sedentism', 'Domestication', 'Stratification'],
    takeaways: ['Agriculture raised population capacity while trading foraging leisure for labor and disease risk.', 'Domestication emerged independently across at least half a dozen global centers.', 'Storable surplus made writing, specialized craft, and state taxation possible.'],
  },
  {
    id: 'hist-03', number: '03', slug: 'ancient-mesopotamia-egypt-bronze-age', part: 'Foundations & Antiquity', domain: 'Bronze Age',
    title: 'Ancient Mesopotamia, Egypt & The Bronze Age World',
    subtitle: 'River-valley states, cuneiform, hieroglyphs, law codes, bronze trade, and 1177 BCE collapse.',
    summary: 'How irrigation, writing, metal trade, and diplomacy forged history’s earliest interconnected empires.',
    readTime: '6 min read',
    sections: [
      { id: 'river-states', title: 'Irrigation, Writing, and Codified Law', paragraphs: [
        'Alluvial plains along the Tigris–Euphrates, Nile, Indus, and Yellow rivers anchored dense early *urban civilizations*. Writing—Mesopotamian *cuneiform* and Egyptian *hieroglyphs*—began not as poetry but as grain accounting and royal decrees. Hammurabi’s Code publicly inscribed tiered legal penalties enforcing order across diverse towns.'
      ], keyPoints: [
        { term: 'Cuneiform', detail: 'Wedge-shaped clay writing invented in Sumer for accounting, treaties, and epics.' },
        { term: 'Bronze Age Collapse', detail: 'Systems breakdown around 1200–1150 BCE toppling Hittite, Mycenaean, and Levantine palaces.' },
      ] },
      { id: 'egypt-network', title: 'Old/New Kingdom Egypt and International Trade', paragraphs: [
        'Predictable Nile floods fostered remarkable political longevity under divine kingship and monumental stone administration. Far from isolated, Egypt, Babylon, Assyria, and the Hittites ran a tightly coupled diplomatic club bound by copper–tin *bronze* trade routes—whose cascading disruption around 1177 BCE ushered in the Iron Age.'
      ], keyPoints: [
        { term: 'Urban State', detail: 'Centralized polity wielding taxation, bureaucracy, monumental building, and legal authority.' },
        { term: 'Law Code', detail: 'Written public statute standardizing property, commercial, and criminal penalties.' },
      ] },
      { id: 'valley-compare', title: 'River Valley Signatures', paragraphs: [
        'Environmental predictability shaped political temperament from anxious Mesopotamian city-states to unified dynastic Egypt.'
      ], comparison: { heading: 'Early River Civilizations', columns: ['Region', 'Script', 'Flood Pattern'], rows: [['Mesopotamia', 'Cuneiform (clay)', 'Erratic, violent'], ['Egypt (Nile)', 'Hieroglyphs / papyrus', 'Annual, predictable'], ['Indus Valley', 'Undeciphered seals', 'Seasonal monsoon']] } },
    ],
    thinkers: [
      { name: 'Hammurabi', years: 'c. 1810–1750 BCE', contribution: 'Promulgated one of the earliest comprehensive written legal codes in Babylon.' },
      { name: 'Jean-François Champollion', years: '1790–1832', contribution: 'Deciphered Egyptian hieroglyphs via the trilingual Rosetta Stone.' },
    ],
    coreTerms: ['Cuneiform', 'Bronze Age Collapse', 'Urban State', 'Law Code', 'Hieroglyphs', 'Alluvial Civilization'],
    takeaways: ['Writing evolved primarily to track taxes, debts, rations, and temple grain.', 'Late Bronze Age palaces formed an interdependent trade web vulnerable to cascading shocks.', 'Flood predictability strongly influenced early Mesopotamian and Egyptian governance.'],
  },
  {
    id: 'hist-04', number: '04', slug: 'classical-greece-rome-mediterranean', part: 'Foundations & Antiquity', domain: 'Classical Antiquity',
    title: 'Classical Greece, Rome & The Mediterranean',
    subtitle: 'Polis, Athenian democracy, Hellenism, Roman Republic, law, roads, and imperial transition.',
    summary: 'Civic experiments, philosophical traditions, and legal-engineering empires across the Mediterranean.',
    readTime: '6 min read',
    sections: [
      { id: 'greece-hellenism', title: 'The Greek Polis and Hellenistic Synthesis', paragraphs: [
        'Mountainous Greece fostered fiercely independent city-states (*poleis*), from participatory Athenian *democracy* (restricted to adult male citizens) to militarized Sparta. Alexander’s rapid conquests spread Greek language, geometry, and urban culture across Egypt, Persia, and Bactria (*Hellenism*), cross-pollinating scientific inquiry at Alexandria.'
      ], keyPoints: [
        { term: 'Polis', detail: 'Self-governing Greek city-state uniting urban civic center with surrounding farmland.' },
        { term: 'Hellenism', detail: 'Fusion of Greek, Near Eastern, Egyptian, and Asian cultures after Alexander the Great.' },
      ] },
      { id: 'rome-law', title: 'From Roman Republic to Imperial Pax Romana', paragraphs: [
        'Rome absorbed rival powers by extending calibrated citizenship, concrete engineering, stone roads, and durable civil *law*. Internal inequality and rival generals broke the *Republic* into Augustus’s *Principate*, inaugurating two centuries of Mediterranean integration (*Pax Romana*) before fiscal strain, civil wars, and migration reshaped the West.'
      ], keyPoints: [
        { term: 'Roman Republic', detail: 'Mixed civic constitution balancing consuls, aristocratic Senate, and popular assemblies.' },
        { term: 'Pax Romana', detail: 'Roughly 200-year era of Mediterranean trade, legal uniformity, and relative internal peace.' },
      ] },
      { id: 'civic-models', title: 'Competing Mediterranean Forms', paragraphs: [
        'Roman integration differed sharply from exclusive Greek citizenship, allowing its empire to absorb former enemies.'
      ], comparison: { heading: 'Classical Governance', columns: ['Polity', 'Citizenship', 'Enduring Legacy'], rows: [['Classical Athens', 'Narrow, direct voting', 'Civic rhetoric, drama, philosophy'], ['Roman Republic', 'Expanding, representative', 'Veto, Senate, legal codes'], ['Roman Empire', 'Universal edict (212 CE)', 'Concrete, roads, canon/civil law']] } },
    ],
    thinkers: [
      { name: 'Pericles', years: 'c. 495–429 BCE', contribution: 'Led golden-age Athens during major architectural and democratic expansion.' },
      { name: 'Cicero', years: '106–43 BCE', contribution: 'Articulated republican constitutionalism, natural law, and rhetorical prose.' },
    ],
    coreTerms: ['Polis', 'Hellenism', 'Roman Republic', 'Pax Romana', 'Civic Citizenship', 'Fall of Rome'],
    takeaways: ['Athenian direct democracy and Roman representative checks framed Western civic thought.', 'Rome survived setbacks through inclusive citizenship assimilation and durable engineering.', 'Late Antiquity transformed rather than instantly erased Mediterranean urban and legal culture.'],
  },
  {
    id: 'hist-05', number: '05', slug: 'south-east-asian-empires-indus-china', part: 'Foundations & Antiquity', domain: 'Asian History',
    title: 'South & East Asian Empires (Indus, China & Sinology)',
    subtitle: 'Vedic/Maurya/Gupta India, Mandate of Heaven, Han/Tang/Song China, exams, and printing.',
    summary: 'Continental governance, meritocratic bureaucracies, maritime networks, and enduring cultural spheres.',
    readTime: '6 min read',
    sections: [
      { id: 'south-asia', title: 'From Indus Cities to Maurya and Gupta Synthesis', paragraphs: [
        'Harappan cities pioneered urban drainage grids across the Indus valley. Later Vedic, Buddhist, and Jain movements flourished alongside the continental *Maurya* empire (Ashoka’s rock-inscribed dharma edicts) and the *Gupta* era’s advances in decimal zero, astronomy, Sanskrit drama, and metallurgy.'
      ], keyPoints: [
        { term: 'Maurya Empire', detail: 'First near-subcontinental Indian empire uniting trade and Ashoka’s moral governance edicts.' },
        { term: 'Mandate of Heaven', detail: 'Chinese political doctrine tying imperial legitimacy to just, prosperous, harmonious rule.' },
      ] },
      { id: 'imperial-china', title: 'Dynastic China, Examinations, and Song Innovation', paragraphs: [
        'Qin standardized script, weights, and axles; Han linked Eurasia via the Silk Roads and *Confucian* governance. Later, Tang cosmopolitanism and *Song* economic breakthroughs—movable-type printing, gunpowder, magnetic compass, paper currency, and competitive *imperial examinations*—made East Asia the medieval world’s technological engine.'
      ], keyPoints: [
        { term: 'Imperial Examination', detail: 'Meritocratic civil-service exam selecting scholar-officials via classical mastery.' },
        { term: 'Sinosphere', detail: 'East Asian cultural zone sharing script, Confucian statecraft, and Buddhist networks.' },
      ] },
      { id: 'asian-anchors', title: 'Parallel Innovations', paragraphs: [
        'Decentralized regional courts in India and enduring bureaucratic unity in China followed distinct yet equally sophisticated trajectories.'
      ], comparison: { heading: 'Classical Asian Benchmarks', columns: ['Dynasty / Era', 'Core Achievement', 'Global Impact'], rows: [['Gupta India', 'Place-value zero & trigonometry', 'Modern arithmetic backbone'], ['Han China', 'Paper, Silk Road diplomacy', 'Eurasian exchange'], ['Song China', 'Compass, print, paper money', 'Pre-modern commercial surge']] } },
    ],
    thinkers: [
      { name: 'Ashoka the Great', years: 'c. 304–232 BCE', contribution: 'Renounced conquest after Kalinga, inscribing pluralistic dharma across South Asia.' },
      { name: 'Sima Qian', years: 'c. 145–86 BCE', contribution: 'Authored Records of the Grand Historian, anchoring Chinese historiographical tradition.' },
    ],
    coreTerms: ['Maurya Empire', 'Mandate of Heaven', 'Imperial Examination', 'Sinosphere', 'Silk Roads', 'Gupta Golden Age'],
    takeaways: ['Song China combined paper money, print, compass, and meritocratic exams centuries before Europe.', 'Indian mathematics gifted positional zero and trigonometric ratios worldwide.', 'The Mandate of Heaven provided structured justification for dynastic renewal during crises.'],
  },
  {
    id: 'hist-06', number: '06', slug: 'medieval-worlds-europe-islam-trade', part: 'Foundations & Antiquity', domain: 'Medieval World',
    title: 'Medieval Worlds: Europe, Islam & Afro-Eurasian Trade',
    subtitle: 'Islamic Golden Age, Indian Ocean/Silk/Trans-Saharan trade, feudal Europe, Mongols, and Black Death.',
    summary: 'Interconnected medieval civilizations linked by scholars, monsoon dhows, caravans, and pandemics.',
    readTime: '6 min read',
    sections: [
      { id: 'islamic-trade', title: 'Islamic Golden Age and Indian Ocean Networks', paragraphs: [
        'Abbasid Baghdad’s *House of Wisdom* preserved, critiqued, and vastly expanded Greek, Persian, and Indian optics, algebra, and medicine. Simultaneously, Muslim, Hindu, Chinese, and Swahili merchants knitted a peaceful monsoon-timed *Indian Ocean* world alongside West African *trans-Saharan* gold-and-salt empires (Ghana, Mali, Songhai).'
      ], keyPoints: [
        { term: 'House of Wisdom', detail: 'Abbasid translation and research center advancing algebra, astronomy, optics, and medicine.' },
        { term: 'Indian Ocean Trade', detail: 'Monsoon-powered maritime network linking East Africa, Arabia, India, and Southeast Asia.' },
      ] },
      { id: 'mongols-europe', title: 'Feudal Europe, Pax Mongolica, and the Black Death', paragraphs: [
        'Decentralized *feudal* Europe gradually revived urban guilds, universities, and parliaments after 1000 CE. Across Eurasia, the *Mongol Empire* forged history’s largest contiguous land empire—accelerating silk, gunpowder, and paper transfer while inadvertently spreading the catastrophic *Black Death* (1347–1353), which reshaped wages and ended serfdom in Western Europe.'
      ], keyPoints: [
        { term: 'Feudalism', detail: 'Decentralized medieval hierarchy trading land tenure and protection for military/labor obligation.' },
        { term: 'Pax Mongolica', detail: '13th–14th century Eurasian trade security and postal integration under Mongol rule.' },
      ] },
      { id: 'medieval-shift', title: 'Not a Dark Age', paragraphs: [
        'Global medieval trade peaked across Cairo, Samarkand, Kilwa, Quanzhou, and Venice long before Atlantic voyages.'
      ], comparison: { heading: 'Major Trade Circuits', columns: ['Circuit', 'Core Commodities', 'Key Hubs'], rows: [['Trans-Saharan', 'Gold, salt, manuscripts', 'Timbuktu, Cairo'], ['Indian Ocean', 'Spices, textiles, porcelain', 'Calicut, Kilwa, Malacca'], ['Silk Road', 'Silk, paper, ideas, silver', 'Xi’an, Samarkand, Constantinople']] } },
    ],
    thinkers: [
      { name: 'Ibn Khaldun', years: '1332–1406', contribution: 'Analyzed social cohesion (asabiyyah), economics, and cyclical dynastic history.' },
      { name: 'Mansa Musa', years: 'r. 1312–1337', contribution: 'Ruler of Mali who financed Timbuktu scholarship and anchored trans-Saharan prosperity.' },
    ],
    coreTerms: ['House of Wisdom', 'Indian Ocean Trade', 'Feudalism', 'Pax Mongolica', 'Black Death', 'Trans-Saharan Trade'],
    takeaways: ['The medieval world centered economically on Asia, the Islamic heartland, and East Africa.', 'Mongol integration spread printing and gunpowder while catalyzing the Black Death.', 'Labor scarcity after the Black Death altered European wages and agrarian institutions.'],
  },
];
