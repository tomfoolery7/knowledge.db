import type { Chapter } from '../types';

export const SOCIOLOGY_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'soc-01', number: '01', slug: 'sociological-imagination-structure-agency', part: 'Foundations, Origins & Culture', domain: 'Foundations',
    title: 'Sociological Imagination, Structure & Agency',
    subtitle: 'Personal troubles vs. public issues, social structure, agency, and habitus.',
    summary: 'Connecting individual biography directly to larger historical institutions and invisible norms.',
    readTime: '6 min read', relatedModel: 'structure-agency',
    sections: [
      { id: 'imagination', title: 'Personal Troubles vs. Public Issues', paragraphs: [
        'C. Wright Mills defined the *sociological imagination* as seeing where personal biography meets historical structure: one unemployed worker faces a personal trouble, whereas 15% national unemployment reveals a structural *public issue*. *Structure* constrains options; *agency* captures choices people still make inside and against those bounds.'
      ], keyPoints: [
        { term: 'Sociological Imagination', detail: 'Linking intimate personal experiences systematically to broad institutional and historical forces.' },
        { term: 'Structure & Agency', detail: 'Enduring tension between social constraints shaping paths and active individual capacity to choose.' },
      ] },
      { id: 'social-facts', title: 'Social Facts and Habitus', paragraphs: [
        'Durkheim called norms, laws, and language *social facts*—external rules exercising quiet pressure over individual behavior. Bourdieu’s *habitus* describes how upbringing inscribes class tastes, posture, and intuition deeply inside bodily habit.'
      ], keyPoints: [
        { term: 'Social Fact', detail: 'Shared norm, institution, or expectation existing outside any single mind yet shaping conduct.' },
        { term: 'Habitus', detail: 'Internalized dispositions and tastes acquired through class and upbringing.' },
      ] },
      { id: 'levels', title: 'Micro, Meso, and Macro Lenses', paragraphs: [
        'Sociology shifts deliberately across hallway glances (micro), schools/firms (meso), and states/economies (macro).'
      ], comparison: { heading: 'Analytical Scales', columns: ['Scale', 'Primary Unit', 'Example Question'], rows: [['Micro', 'Dyad / interaction', 'How do greetings signal status?'], ['Meso', 'Organization / neighborhood', 'How do schools reproduce class?'], ['Macro', 'Nation / global system', 'Why do fertility rates fall?']] } },
    ],
    thinkers: [
      { name: 'C. Wright Mills', years: '1916–1962', contribution: 'Coined the sociological imagination uniting biography with structural history.' },
      { name: 'Pierre Bourdieu', years: '1930–2002', contribution: 'Explained cultural capital, social fields, and embodied habitus.' },
    ],
    coreTerms: ['Sociological Imagination', 'Structure & Agency', 'Social Fact', 'Habitus', 'Public Issue', 'Reflexivity'],
    takeaways: ['What feels like private failure often reflects structural patterns affecting millions.', 'Structure shapes opportunity landscapes; agency operates inside and alters those rules.', 'Habitus explains how inequality reproduces silently through taste and comfort.'],
  },
  {
    id: 'soc-02', number: '02', slug: 'social-theory-classic-contemporary', part: 'Foundations, Origins & Culture', domain: 'Social Theory',
    title: 'Social Theory: Classic & Contemporary Frameworks',
    subtitle: 'Functionalism, conflict theory, symbolic interactionism, anomie, rationalization, and intersectionality.',
    summary: 'Three classic lenses—order, power, and meaning—plus contemporary structural critiques.',
    readTime: '6 min read',
    sections: [
      { id: 'classic-three', title: 'Order, Conflict, and Meaning', paragraphs: [
        'Classic sociology builds on three complementary angles: Durkheim’s *functionalism* asks how norms sustain solidarity (warning of *anomie* when ties snap); Marx’s *conflict theory* foregrounds power, class struggle, and resource control; Weber traced bureaucratic *rationalization* (“iron cage”) and cultural ideas; symbolic interactionism tracks shared everyday meaning.'
      ], keyPoints: [
        { term: 'Functionalism', detail: 'Framework analyzing how institutions contribute to social stability and shared cohesion.' },
        { term: 'Conflict Theory', detail: 'Lens highlighting power asymmetries, resource competition, and structural inequality.' },
      ] },
      { id: 'modern-theory', title: 'Anomie, Rationalization, and Intersectionality', paragraphs: [
        'Contemporary frameworks integrate gender, race, and colonial history—*intersectionality* clarifies how overlapping social identities compound advantages or barriers uniquely rather than merely adding separately.'
      ], keyPoints: [
        { term: 'Anomie', detail: 'Normlessness and social disconnection emerging during rapid institutional upheaval.' },
        { term: 'Intersectionality', detail: 'Analytical lens tracking how class, race, gender, and status interlock simultaneously.' },
      ] },
      { id: 'paradigms', title: 'Comparing Core Paradigms', paragraphs: [
        'No single framework explains everything: each illuminates distinct mechanisms inside the same society.'
      ], comparison: { heading: 'Three Classic Traditions', columns: ['Tradition', 'Core Focus', 'Key Figure'], rows: [['Functionalism', 'Solidarity & norms', 'Émile Durkheim'], ['Conflict theory', 'Power & inequality', 'Karl Marx'], ['Interactionism', 'Symbols & meaning', 'G. H. Mead']] } },
    ],
    thinkers: [
      { name: 'Émile Durkheim & Max Weber', years: '1858–1917 / 1864–1920', contribution: 'Defined social facts, anomie, interpretive sociology, and bureaucratic rationalization.' },
      { name: 'Kimberlé Crenshaw', years: 'b. 1959', contribution: 'Coined intersectionality analyzing compounded structural exclusions.' },
    ],
    coreTerms: ['Functionalism', 'Conflict Theory', 'Anomie', 'Intersectionality', 'Rationalization', 'Symbolic Interactionism'],
    takeaways: ['Functionalism reads stability; conflict theory reads power; interactionism reads everyday meaning.', 'Rapid economic disruption strips normative anchors, fueling anomie.', 'Overlapping statuses interact nonlinearly rather than simply stacking.'],
  },
  {
    id: 'soc-03', number: '03', slug: 'research-methods-ethnography-thick-description', part: 'Foundations, Origins & Culture', domain: 'Methods',
    title: 'Research Methods, Ethnography & Thick Description',
    subtitle: 'Participant observation, thick description, surveys, sampling, reflexivity, and field ethics.',
    summary: 'How sociologists and anthropologists capture lived meaning rigorously inside real communities.',
    readTime: '6 min read',
    sections: [
      { id: 'ethnography', title: 'Ethnography and Thick Description', paragraphs: [
        'While surveys measure breadth across thousands, *ethnography* embeds researchers inside communities over months via *participant observation*. Clifford Geertz championed *thick description*—distinguishing an involuntary eye twitch from a playful wink by decoding the exact local web of cultural meaning.'
      ], keyPoints: [
        { term: 'Ethnography', detail: 'Long-term immersive fieldwork documenting community practices, norms, and lived logic.' },
        { term: 'Thick Description', detail: 'Rich contextual interpretation capturing shared meaning rather than bare surface behavior.' },
      ] },
      { id: 'mixed-ethics', title: 'Mixed Methods and Field Ethics', paragraphs: [
        'Pairing representative quantitative sampling with in-depth interviews marries statistical generalizability to human mechanism. Informed consent, anonymity, and *positionality* guard against exploiting studied communities.'
      ], keyPoints: [
        { term: 'Participant Observation', detail: 'Field method balancing active engagement in daily life with systematic fieldnotes.' },
        { term: 'Informed Consent', detail: 'Ethical safeguard ensuring participants understand risks and volunteer freely.' },
      ] },
      { id: 'qual-quant', title: 'Quantitative Breadth vs. Qualitative Depth', paragraphs: [
        'Strong mixed-method designs use surveys to map patterns and ethnography to explain *why* they occur.'
      ], comparison: { heading: 'Method Strengths', columns: ['Method', 'Strength', 'Key Risk'], rows: [['Probability survey', 'Generalizable estimates', 'Shallow / phrasing bias'], ['Ethnography', 'Deep implicit meaning', 'Small sample / observer effect'], ['Content analysis', 'Archival scale', 'Missing offline context']] } },
    ],
    thinkers: [
      { name: 'Bronisław Malinowski', years: '1884–1942', contribution: 'Pioneered sustained participant observation in the Trobriand Islands.' },
      { name: 'Clifford Geertz', years: '1926–2006', contribution: 'Reframed ethnography around interpretive thick description of cultural symbols.' },
    ],
    coreTerms: ['Ethnography', 'Thick Description', 'Participant Observation', 'Informed Consent', 'Positionality', 'Mixed Methods'],
    takeaways: ['Thick description decodes what actions *mean* to insiders, not just what moves physically.', 'Representative surveys deliver breadth; immersion uncovers unspoken social rules.', 'Researcher identity and power actively shape what participants reveal.'],
  },
  {
    id: 'soc-04', number: '06', slug: 'culture-symbols-ritual-indigenous-knowledge', part: 'Foundations, Origins & Culture', domain: 'Culture & Anthro',
    title: 'Culture, Symbols, Ritual & Indigenous Knowledge',
    subtitle: 'Norms, cultural relativism, ritual, gift economies, kinship, and traditional ecological knowledge.',
    summary: 'How shared meanings, reciprocity, and ancestral knowledge organize remarkably diverse human worlds.',
    readTime: '6 min read',
    sections: [
      { id: 'culture-relativism', title: 'Symbols, Norms, and Cultural Relativism', paragraphs: [
        '*Culture* comprises learned symbols, norms, language, tools, and values passed socially rather than genetically. Anthropologists resist *ethnocentrism* by practicing *cultural relativism*—understanding practices inside their own ecological and moral logic before comparing or judging.'
      ], keyPoints: [
        { term: 'Cultural Relativism', detail: 'Analyzing cultural practices within their own context rather than foreign standards.' },
        { term: 'Gift Economy', detail: 'Reciprocal exchange system building durable trust and alliance rather than immediate price clearing.' },
      ] },
      { id: 'ritual-indigenous', title: 'Rituals, Kinship, and Indigenous Knowledge', paragraphs: [
        'Rites of passage (separation, liminality, reincorporation) anchor life transitions across every continent. *Indigenous ecological knowledge* encodes centuries of local fire stewardship, seasonal botany, navigation, and sustainable harvesting.'
      ], keyPoints: [
        { term: 'Ethnocentrism', detail: 'Default habit of evaluating unfamiliar cultures solely by one’s own norms.' },
        { term: 'Liminality', detail: 'Transitional “betwixt-and-between” ritual phase where ordinary status pauses.' },
      ] },
      { id: 'reciprocity', title: 'Forms of Economic Exchange', paragraphs: [
        'Marcel Mauss revealed gift obligations bind communities across generations far beyond sterile market barter.'
      ], comparison: { heading: 'Exchange Systems', columns: ['Mode', 'Timing', 'Social Tie'], rows: [['Generalized reciprocity', 'Open-ended', 'Close family / kin'], ['Balanced gift', 'Matched return', 'Alliances / neighbors'], ['Market exchange', 'Immediate price', 'Anonymous strangers']] } },
    ],
    thinkers: [
      { name: 'Franz Boas', years: '1858–1942', contribution: 'Overturned biological racism via rigorous fieldwork and cultural relativism.' },
      { name: 'Marcel Mauss', years: '1872–1950', contribution: 'Demonstrated reciprocal gift economies weave lasting social solidarity.' },
    ],
    coreTerms: ['Cultural Relativism', 'Gift Economy', 'Ethnocentrism', 'Liminality', 'Indigenous Knowledge', 'Kinship'],
    takeaways: ['Human cultures solve survival and cooperation through remarkably varied institutional logics.', 'Gift exchanges build durable social obligation where cash transactions end cleanly.', 'Indigenous knowledge preserves empirical ecological insights accumulated across centuries.'],
  },
  {
    id: 'soc-05', number: '07', slug: 'socialization-identity-everyday-interaction', part: 'Inequality, Institutions & Change', domain: 'Micro-Sociology',
    title: 'Socialization, Identity & Everyday Interaction',
    subtitle: 'Looking-glass self, dramaturgy, front/back stage, roles, stigma, and impression management.',
    summary: 'How everyday conversation, performance, and mirrors of others actively sculpt human identity.',
    readTime: '6 min read',
    sections: [
      { id: 'self-dramaturgy', title: 'The Looking-Glass Self and Dramaturgy', paragraphs: [
        'We build selfhood by imagining how others read us (*looking-glass self*). Erving Goffman modeled daily life as theater (*dramaturgy*): performing polished roles on the *front stage* (workplace, public street) while recharging and dropping masks on the *back stage* (home).'
      ], keyPoints: [
        { term: 'Dramaturgy', detail: 'Goffman’s analogy treating social interactions as staged impression management.' },
        { term: 'Socialization', detail: 'Lifelong process absorbing language, norms, roles, and emotional rules.' },
      ] },
      { id: 'stigma-roles', title: 'Roles, Role Conflict, and Stigma', paragraphs: [
        'Holding overlapping statuses (parent, manager, student) creates *role conflict*. *Stigma* reduces complex individuals to one discredited mark, restricting belonging and opportunity.'
      ], keyPoints: [
        { term: 'Stigma', detail: 'Devalued social label discrediting identity and blocking full inclusion.' },
        { term: 'Looking-Glass Self', detail: 'Self-concept shaped interactively through perceived evaluations by others.' },
      ] },
      { id: 'stages', title: 'Digital Collapse of Front and Back Stage', paragraphs: [
        'Social media merges once-separate audiences into one permanent recorded stage, intensifying self-presentation strain.'
      ], comparison: { heading: 'Goffman’s Stage Zones', columns: ['Zone', 'Audience', 'Behavior'], rows: [['Front stage', 'Strangers / evaluators', 'Polished role script'], ['Back stage', 'Trusted intimates / self', 'Relaxed mask drop'], ['Digital feed', 'Collapsed mixed publics', 'Curated permanence']] } },
    ],
    thinkers: [
      { name: 'Erving Goffman', years: '1922–1982', contribution: 'Pioneered dramaturgical analysis of stigma, roles, and total institutions.' },
      { name: 'George Herbert Mead', years: '1863–1931', contribution: 'Grounded self-consciousness inside symbolic language and role-taking.' },
    ],
    coreTerms: ['Dramaturgy', 'Socialization', 'Stigma', 'Looking-Glass Self', 'Role Conflict', 'Impression Management'],
    takeaways: ['Identity emerges continuously through interaction rather than growing in isolation.', 'Everyday civility relies on subtle tacit teamwork saving one another’s face.', 'Persistent online records dissolve historic boundaries between back and front stages.'],
  },
  {
    id: 'soc-06', number: '08', slug: 'social-stratification-class-race-gender', part: 'Inequality, Institutions & Change', domain: 'Inequality',
    title: 'Social Stratification, Class, Race & Gender Inequality',
    subtitle: 'Mobility, cultural/social capital, social construction, segregation, and gender norms.',
    summary: 'How societies rank resources, prestige, and power—and how inequality reproduces across generations.',
    readTime: '7 min read', relatedModel: 'social-capital',
    sections: [
      { id: 'capital-mobility', title: 'Multiple Capitals and Social Mobility', paragraphs: [
        'Inequality persists beyond cash wages through *economic capital* (wealth), *cultural capital* (credentials, fluent codes), and *social capital* (warm referrals, elite networks). Intergenerational mobility varies sharply across neighborhoods and schooling systems.'
      ], keyPoints: [
        { term: 'Cultural Capital', detail: 'Non-financial assets—degrees, accent, taste, familiarity—convertible into institutional advantage.' },
        { term: 'Social Mobility', detail: 'Movement of individuals or families upward or downward across socioeconomic strata.' },
      ] },
      { id: 'race-gender', title: 'Social Construction with Real Consequences', paragraphs: [
        'Calling race or gender norms *socially constructed* means categories vary historically—not that their effects are imaginary. As W. I. Thomas warned, situations defined as real become *real in their consequences* across housing, wages, health, and safety.'
      ], keyPoints: [
        { term: 'Social Construction', detail: 'Shared institutional classification given power by convention, law, and history.' },
        { term: 'Social Stratification', detail: 'Structured, durable ranking of groups in wealth, status, and life chances.' },
      ] },
      { id: 'reproduction', title: 'Why Advantage Compounds', paragraphs: [
        'Residential segregation ties public school budgets, air quality, and peer networks directly to parental zip code.'
      ], comparison: { heading: 'Bourdieu’s Capital Forms', columns: ['Form', 'Concrete Asset', 'Conversion Path'], rows: [['Economic', 'Savings, equity, property', 'Buys schooling & housing'], ['Cultural', 'Degrees, elite fluency', 'Unlocks credentials'], ['Social', 'Trusting referrals', 'Surfaces hidden jobs']] } },
    ],
    thinkers: [
      { name: 'W. E. B. Du Bois', years: '1868–1963', contribution: 'Pioneered empirical urban sociology and articulated double consciousness.' },
      { name: 'Simone de Beauvoir', years: '1908–1986', contribution: 'Distinguished biological sex from socially constructed gender expectations.' },
    ],
    coreTerms: ['Cultural Capital', 'Social Mobility', 'Social Construction', 'Social Stratification', 'Double Consciousness', 'Segregation'],
    takeaways: ['Wealth, cultural fluency, and trusted networks reinforce one another across generations.', 'Socially constructed categories carry concrete measurable impacts on health and wealth.', 'Zip-code segregation turns parental income directly into divergent childhood opportunity.'],
  },
];
