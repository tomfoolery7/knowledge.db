import type { Chapter } from '../types';

export const HISTORY_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'hist-07', number: '09', slug: 'early-modernity-exploration-columbian-exchange', part: 'Modern & Comparative History', domain: 'Early Modern',
    title: 'Early Modernity, Exploration & The Columbian Exchange',
    subtitle: 'Oceanic navigation, Columbian Exchange, silver trade, demographic collapse, and slave trade.',
    summary: 'How transatlantic voyages joined hemispheres permanently through crops, silver, empire, and forced labor.',
    readTime: '6 min read', relatedModel: 'exchange-matrix',
    sections: [
      { id: 'columbian-exchange', title: 'Biological Integration and the Columbian Exchange', paragraphs: [
        'Linking Afro-Eurasia and the Americas after 1492 triggered history’s swiftest ecological transformation—the *Columbian Exchange*. American potatoes, maize, and cassava multiplied Eurasian populations; Old World horses transformed plains societies; while unfamiliar Eurasian *pathogens* devastated Indigenous populations by up to 80–90% in key basins.'
      ], keyPoints: [
        { term: 'Columbian Exchange', detail: 'Massive post-1492 two-way transfer of crops, animals, diseases, and people across hemispheres.' },
        { term: 'Transatlantic Slave Trade', detail: 'Forced oceanic trafficking of ~12.5 million Africans powering American plantation economies.' },
      ] },
      { id: 'global-silver', title: 'Silver Flows, Gunpowder Empires, and Mercantilism', paragraphs: [
        'Andean Potosí silver sailed both eastward to Europe and westward via Manila directly into Ming China, forging the first truly global currency loop. Concurrently, Ottoman, Safavid, and Mughal *gunpowder empires* dominated Eurasia while European maritime states competed under *mercantilism*.'
      ], keyPoints: [
        { term: 'Mercantilism', detail: 'Early modern state doctrine equating power with bullion reserves, tariffs, and colonial monopolies.' },
        { term: 'Gunpowder Empire', detail: 'Early modern empires (Ottoman, Safavid, Mughal) consolidated via artillery and centralized tax.' },
      ] },
      { id: 'exchange-effects', title: 'Asymmetric Transformation', paragraphs: [
        'Potatoes fed Northern Europe while silver inflation and plantation slavery reshaped global labor brutally.'
      ], comparison: { heading: 'Hemispheric Flows', columns: ['Direction', 'Biological Transfer', 'Long-Run Effect'], rows: [['Americas → Eurasia', 'Potato, maize, tomato, cacao', 'Population boom, food security'], ['Eurasia → Americas', 'Smallpox, wheat, horses, cattle', 'Demographic catastrophe, ranching'], ['Africa → Americas', 'Forced labor, rice, music', 'Plantation wealth & diaspora']] } },
    ],
    thinkers: [
      { name: 'Alfred Crosby', years: '1931–2018', contribution: 'Coined the Columbian Exchange, uniting ecological biology with global history.' },
      { name: 'Bartolomé de las Casas', years: '1484–1566', contribution: 'Documented colonial abuses and championed early universal Indigenous human rights.' },
    ],
    coreTerms: ['Columbian Exchange', 'Transatlantic Slave Trade', 'Mercantilism', 'Gunpowder Empire', 'Potosí Silver', 'Demographic Collapse'],
    takeaways: ['1492 stitched Earth’s hemispheres into one permanent ecological and silver-trading economy.', 'Indigenous population collapse stemmed principally from unfamiliar pathogens compounded by conquest.', 'Plantation slavery fueled early Atlantic capitalism and shaped modern global inequality.'],
  },
  {
    id: 'hist-08', number: '10', slug: 'scientific-revolution-enlightenment-revolutions', part: 'Modern & Comparative History', domain: 'Revolutions',
    title: 'The Scientific Revolution, Enlightenment & Atlantic Revolutions',
    subtitle: 'Print culture, empiricism, natural rights, American, French, Haitian, and Latin American revolutions.',
    summary: 'How experimental inquiry and popular sovereignty dismantled divine-right monarchy.',
    readTime: '6 min read',
    sections: [
      { id: 'science-enlightenment', title: 'Print, Empiricism, and Enlightenment Rights', paragraphs: [
        'Printing presses accelerated critique across astronomy, physics, and anatomy, crowning the *Scientific Revolution*. *Enlightenment* writers extended critical reason to politics—challenging hereditary privilege through social-contract theory, religious toleration, and separation of powers.'
      ], keyPoints: [
        { term: 'Scientific Revolution', detail: '16th–17th century shift anchoring natural knowledge in experiment, math, and peer verification.' },
        { term: 'Enlightenment', detail: '18th-century movement promoting reason, universal rights, constitutionalism, and free inquiry.' },
      ] },
      { id: 'atlantic-revolutions', title: 'Age of Atlantic Revolutions', paragraphs: [
        'Debt and tax resistance sparked cascading upheavals: the *American* (1776), *French* (1789), *Haitian* (1791—history’s sole successful slave-led revolution founding a republic), and *Latin American* wars of independence—spreading *popular sovereignty* and nationalist citizenship globally.'
      ], keyPoints: [
        { term: 'Popular Sovereignty', detail: 'Principle that political legitimacy derives from the consent of the governed, not royal birth.' },
        { term: 'Haitian Revolution', detail: 'Anti-colonial rebellion (1791–1804) abolishing slavery and establishing independent Haiti.' },
      ] },
      { id: 'rev-compare', title: 'Revolutionary Contradictions', paragraphs: [
        'Universal declarations coexisted uneasily with slavery, colonial empire, and disenfranchisement—driving two centuries of reform.'
      ], comparison: { heading: 'Atlantic Revolutions', columns: ['Revolution', 'Core Trigger', 'Defining Outcome'], rows: [['American (1776)', 'Taxation & imperial control', 'Federal constitutional republic'], ['French (1789)', 'Fiscal collapse & estate bias', 'End of feudal privilege, rights charter'], ['Haitian (1791)', 'Chattel slavery & liberty rhetoric', 'First Black republic, abolished slavery']] } },
    ],
    thinkers: [
      { name: 'Mary Wollstonecraft', years: '1759–1797', contribution: 'Extended Enlightenment natural rights explicitly to women’s education and citizenship.' },
      { name: 'Toussaint Louverture', years: '1743–1803', contribution: 'Led enslaved Haitians to defeat colonial empires and dismantle plantation slavery.' },
    ],
    coreTerms: ['Scientific Revolution', 'Enlightenment', 'Popular Sovereignty', 'Haitian Revolution', 'Print Culture', 'Nationalism'],
    takeaways: ['Printing turned localized discoveries into cumulative continental intellectual revolutions.', 'Haiti forced the Enlightenment to confront its own glaring contradiction with chattel slavery.', 'Popular sovereignty replaced sacred dynasty with contested national citizenship.'],
  },
  {
    id: 'hist-09', number: '11', slug: 'industrial-revolution-imperialism-global-capitalism', part: 'Modern & Comparative History', domain: 'Industrial Era',
    title: 'The Industrial Revolution, Imperialism & Global Capitalism',
    subtitle: 'Steam, fossil energy, Great Divergence, factory labor, New Imperialism, and reform movements.',
    summary: 'How coal-powered mechanization transformed human productivity, cities, and global power imbalances.',
    readTime: '6 min read', relatedModel: 'malthus-break',
    sections: [
      { id: 'industrial-break', title: 'Fossil Energy and the Great Divergence', paragraphs: [
        'Prior to 1760, every civilization relied on renewable muscle, wind, water, and wood—capping living standards tightly (*Malthusian trap*). Coal-fired steam engines, mechanized textiles, railroads, and steel snapped that ceiling, igniting the *Industrial Revolution* and widening a dramatic *Great Divergence* in wealth and firepower between industrializing and agrarian regions.'
      ], keyPoints: [
        { term: 'Industrial Revolution', detail: 'Shift to fossil-powered factory production multiplying per-capita output and urbanization.' },
        { term: 'Great Divergence', detail: '19th-century gap opening sharply between Western/Japanese industrial incomes and global peers.' },
      ] },
      { id: 'imperialism-labor', title: 'New Imperialism and Organized Reform', paragraphs: [
        'Steamships, quinine, telegraphs, and breech-loading rifles powered late-19th-century *New Imperialism*, carving Africa (Berlin Conference, 1884) and subordinating Asia to raw-material extraction. Inside factory cities, child labor and squalor sparked unions, public sanitation, abolitionism, and *women’s suffrage* movements.'
      ], keyPoints: [
        { term: 'New Imperialism', detail: 'Late-19th-century scramble extending formal European/industrial control across Africa and Asia.' },
        { term: 'Labor Movement', detail: 'Collective worker organization winning safety laws, 8-hour days, and bargaining rights.' },
      ] },
      { id: 'waves-tech', title: 'First vs. Second Industrial Waves', paragraphs: [
        'While steam and textiles opened the first wave, electricity, chemistry, and mass steel powered the second.'
      ], comparison: { heading: 'Industrial Waves', columns: ['Wave', 'Key Energy & Tech', 'Social Shift'], rows: [['First (1760–1840)', 'Coal, steam, cotton looms', 'Urban factory wage labor'], ['Second (1870–1914)', 'Electricity, steel, oil, radio', 'Corporations, mass transit']] } },
    ],
    thinkers: [
      { name: 'James Watt', years: '1736–1819', contribution: 'Perfected the condensing steam engine enabling industrial mines, mills, and railways.' },
      { name: 'Frederick Douglass', years: 'c. 1818–1895', contribution: 'Abolitionist orator exposing the incompatibility of slavery with democratic liberty.' },
    ],
    coreTerms: ['Industrial Revolution', 'Great Divergence', 'New Imperialism', 'Labor Movement', 'Malthusian Trap', 'Suffrage'],
    takeaways: ['Unlocking fossil energy broke humanity out of millennia of near-flat Malthusian living standards.', 'Industrial firepower enabled rapid formal empires across Africa and South/Southeast Asia.', 'Sanitation, unions, and suffrage gradually converted industrial wealth into broad welfare.'],
  },
  {
    id: 'hist-10', number: '12', slug: 'world-wars-ideologies-short-twentieth-century', part: 'Modern & Comparative History', domain: '20th Century',
    title: 'World Wars, Ideologies & The Short Twentieth Century',
    subtitle: 'Total war, interwar crisis, fascism, communism, Holocaust, WWII, UN, and human rights.',
    summary: 'Industrialized total war, radical mass ideologies, genocide, and the postwar international order.',
    readTime: '6 min read',
    sections: [
      { id: 'total-war', title: 'World War I and Interwar Extremism', paragraphs: [
        'Alliance entanglement, industrial artillery, and imperial rivalry turned 1914 into catastrophic *total war*—shattering four empires (German, Austro-Hungarian, Russian, Ottoman). Economic depression and fragile peace fed rival mass ideologies: *fascism* (totalitarian ethno-nationalism) and Soviet *communism*, setting the stage for World War II.'
      ], keyPoints: [
        { term: 'Total War', detail: 'Industrial conflict mobilizing entire civilian economies, propaganda, and societies without front-line limits.' },
        { term: 'Fascism', detail: 'Authoritarian ultranationalist movement glorifying dictatorship, violence, and state unity.' },
      ] },
      { id: 'wwii-holocaust', title: 'World War II, the Holocaust, and Postwar Order', paragraphs: [
        'World War II killed roughly 70–85 million people, culminating in the industrialized *Holocaust*—the systematic genocide of six million Jews and millions of others—and atomic bombings in Japan. Survivors built the *United Nations*, Bretton Woods finance, and the 1948 Universal Declaration of Human Rights to deter repeat catastrophe.'
      ], keyPoints: [
        { term: 'Holocaust', detail: 'State-orchestrated Nazi genocide murdering six million European Jews alongside targeted minorities.' },
        { term: 'Bretton Woods', detail: '1944 postwar financial architecture creating the IMF, World Bank, and dollar stability.' },
      ] },
      { id: 'ideology-grid', title: 'Ideological Collision', paragraphs: [
        'Liberal democracy, fascism, and state communism contested every economic and social model between 1917 and 1945.'
      ], comparison: { heading: 'Interwar Regime Types', columns: ['System', 'Economic Role', 'Political Legitimacy'], rows: [['Liberal democracy', 'Regulated market / welfare', 'Elections & rights charter'], ['Fascist dictatorship', 'State-directed corporatism', 'Nation, leader, conquest'], ['State communism', 'Central command planning', 'Single vanguard party']] } },
    ],
    thinkers: [
      { name: 'Eric Hobsbawm', years: '1917–2012', contribution: 'Framed 1914–1991 as the “Short Twentieth Century” of extremes and transformation.' },
      { name: 'Eleanor Roosevelt', years: '1884–1962', contribution: 'Chaired drafting of the 1948 Universal Declaration of Human Rights.' },
    ],
    coreTerms: ['Total War', 'Fascism', 'Holocaust', 'Bretton Woods', 'Genocide', 'United Nations'],
    takeaways: ['Industrialized total war dissolved the boundary between battlefield and civilian economy.', 'Economic collapse dramatically increases susceptibility to authoritarian demagoguery.', 'Post-1945 institutions explicitly aimed to restrain nationalism through law and interdependence.'],
  },
  {
    id: 'hist-11', number: '13', slug: 'decolonization-cold-war-contemporary', part: 'Modern & Comparative History', domain: 'Contemporary',
    title: 'The Cold War, Decolonization & Contemporary History',
    subtitle: 'Bipolar rivalry, nuclear deterrence, non-alignment, decolonization, globalization, and digital shift.',
    summary: 'How former colonies won sovereignty inside a bipolar nuclear order before post-1991 globalization.',
    readTime: '6 min read', relatedModel: 'decolonization-wave',
    sections: [
      { id: 'cold-war-decol', title: 'Bipolar Deterrence and Decolonization', paragraphs: [
        'From 1947 to 1991, the United States and Soviet Union waged the *Cold War* through proxy conflicts, space races, and nuclear *mutually assured destruction* (MAD). Simultaneously, nationalist movements across Asia, Africa, and the Caribbean dismantled European empires (*decolonization*)—many charting an independent path via the *Non-Aligned Movement* (Bandung, 1955).'
      ], keyPoints: [
        { term: 'Decolonization', detail: 'Post-1945 withdrawal of European imperial rule across Asia, Africa, and the Caribbean.' },
        { term: 'Mutually Assured Destruction', detail: 'Nuclear stalemate where a first strike guarantees catastrophic retaliatory annihilation.' },
      ] },
      { id: 'post-1991', title: 'Post-1991 Globalization and Contemporary Challenges', paragraphs: [
        'The Soviet collapse opened rapid trade *globalization*, container shipping, China’s industrial rise, and digital internet networks—lifting over a billion people out of extreme poverty while straining social cohesion, climate budgets, and geopolitical stability.'
      ], keyPoints: [
        { term: 'Non-Aligned Movement', detail: 'Coalition of newly independent nations refusing formal Cold War superpower bloc alignment.' },
        { term: 'Globalization', detail: 'Accelerating cross-border integration of supply chains, capital, culture, and data networks.' },
      ] },
      { id: 'cold-global', title: 'Two Halves of Recent History', paragraphs: [
        'Bi-polar bloc discipline yielded to a denser multipolar world shaped by supply chains and climate constraints.'
      ], comparison: { heading: 'Post-1945 Phases', columns: ['Era', 'Power Structure', 'Defining Dynamic'], rows: [['1947–1991', 'Bipolar (US–USSR)', 'Decolonization & nuclear proxies'], ['1991–2010s', 'Unipolar / globalized', 'Offshoring, internet, China rise'], ['Contemporary', 'Multipolar', 'Tech rivalry, AI, climate transition']] } },
    ],
    thinkers: [
      { name: 'Jawaharlal Nehru', years: '1889–1964', contribution: 'Co-architect of post-colonial India and the Non-Aligned Movement.' },
      { name: 'Nelson Mandela', years: '1918–2013', contribution: 'Led South Africa’s peaceful transition from apartheid to multiracial democracy.' },
    ],
    coreTerms: ['Decolonization', 'Mutually Assured Destruction', 'Non-Aligned Movement', 'Globalization', 'Proxy War', 'Multipolarity'],
    takeaways: ['Decolonization reshaped world politics more profoundly than the Cold War standoff alone.', 'Nuclear deterrence averted direct superpower war while pushing violence into regional proxies.', 'Globalization drove historic poverty reduction alongside sharp domestic inequality tensions.'],
  },
  {
    id: 'hist-12', number: '14', slug: 'economic-social-intellectual-comparative-history', part: 'Modern & Comparative History', domain: 'Comparative History',
    title: 'Economic, Social, Intellectual & Comparative Area Histories',
    subtitle: 'Cliometrics, microhistory, gender/subaltern studies, history of ideas, and comparative methods.',
    summary: 'Broadening history beyond kings and battles to examine households, markets, ideas, and everyday life.',
    readTime: '6 min read',
    sections: [
      { id: 'beyond-kings', title: 'Social, Economic, and Microhistory', paragraphs: [
        'Modern historiography expands far beyond diplomatic treaties. *Economic history* deploys quantitative ledgers (*cliometrics*) to test living standards and trade; *social history* examines family, labor, and class; *microhistory* zooms into one village or trial to illuminate mentalities across an entire era.'
      ], keyPoints: [
        { term: 'Social History', detail: 'History “from below” reconstructing daily lives of workers, women, peasants, and minorities.' },
        { term: 'Microhistory', detail: 'Close study of a single person, village, or event revealing broad cultural structures.' },
      ] },
      { id: 'ideas-comparative', title: 'Intellectual and Comparative Area Histories', paragraphs: [
        '*Intellectual history* traces how concepts like liberty, race, or nature mutate across contexts. *Comparative history* juxtaposes distinct regions—say, Tokugawa Japan and early modern Europe—to separate universal structural causes from local accident.'
      ], keyPoints: [
        { term: 'Intellectual History', detail: 'Examining ideas inside the social, linguistic, and institutional debates that produced them.' },
        { term: 'Comparative History', detail: 'Testing causal claims by systematically contrasting parallel developments across societies.' },
      ] },
      { id: 'lenses-table', title: 'Synthesizing Multiple Lenses', paragraphs: [
        'Combining economic data, intimate diaries, and regional comparison counters narrow nationalistic myths.'
      ], comparison: { heading: 'Subfields of Historical Inquiry', columns: ['Lens', 'Primary Unit', 'Classic Question'], rows: [['Economic / Cliometrics', 'Wages, prices, GDP', 'When did real wages diverge?'], ['Microhistory', 'One diary / village', 'How did peasants interpret law?'], ['Comparative area', 'Two regions / states', 'Why did one centralize faster?']] } },
    ],
    thinkers: [
      { name: 'E. P. Thompson', years: '1924–1993', contribution: 'Pioneered history from below analyzing agency in working-class formation.' },
      { name: 'Carlo Ginzburg', years: 'b. 1939', contribution: 'Showcased microhistory via a 16th-century miller’s heresy trial (The Cheese and the Worms).' },
    ],
    coreTerms: ['Social History', 'Microhistory', 'Intellectual History', 'Comparative History', 'Cliometrics', 'Subaltern Studies'],
    takeaways: ['Viewing the past solely through rulers misses the social and economic forces driving change.', 'Microhistory turns small archival fragments into vivid windows onto everyday mentalities.', 'Comparative analysis exposes false exceptionalism by testing patterns across civilizations.'],
  },
];
