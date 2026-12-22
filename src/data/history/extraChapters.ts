import type { Chapter, GlossaryEntry, QuizQuestion } from '../types';

export const HISTORY_EXTRA_CHAPTERS: Chapter[] = [
  {
    id: 'hist-13',
    number: '07',
    slug: 'sub-saharan-africa-indian-ocean',
    part: 'Foundations & Antiquity',
    domain: 'African History',
    title: 'Sub-Saharan African Kingdoms & Indian Ocean Civilizations',
    subtitle: 'Iron metallurgy, trans-Saharan gold–salt networks, Mali and Songhai, Aksum, Swahili city-states, and Great Zimbabwe.',
    summary: 'How agrarian innovation, literate scholarship, and maritime–caravan commerce built sovereign African states integrated into global trade.',
    readTime: '7 min read',
    sections: [
      {
        id: 'sahelian-empires',
        title: 'Bantu Migrations and the Trans-Saharan Empires',
        paragraphs: [
          'Over three millennia, Bantu-speaking agriculturalists spread iron smelting, root crops, and banana cultivation across Central, Eastern, and Southern Africa—reshaping linguistic geography and demographic density. North of the forest belt, camel caravans turned the Sahara from an ecological barrier into a commercial highway connecting goldfields in the Bambuk and Akan regions with North African salt and Mediterranean bullion.',
          'Controlling those chokepoints enabled successive empires—Wagadu (Ghana), Mali, and Songhai—to tax high-value trade, field cavalry armies, and patronize urban scholarship. Under Mansa Musa (r. 1312–1337), Mali’s wealth briefly disrupted Mediterranean gold prices during his hajj, while Timbuktu’s madrasas and private libraries amassed hundreds of thousands of manuscripts spanning astronomy, law, medicine, and poetry.',
        ],
        keyPoints: [
          { term: 'Silent Barter & Taxation', detail: 'States profited primarily by securing routes and taxing transit rather than directly mining every seam.' },
          { term: 'Timbuktu Scholarship', detail: 'Sankore and companion centers functioned as nodes in an international Islamic intellectual network.' },
          { term: 'Griot Oral Historiography', detail: 'Hereditary historians preserved genealogies, treaties, and epics such as Sunjata with rigorous mnemonic discipline.' },
        ],
      },
      {
        id: 'swahili-and-highlands',
        title: 'Aksum, the Swahili Coast, and Great Zimbabwe',
        paragraphs: [
          'In the Horn of Africa, the Kingdom of Aksum (c. 100–940 CE) linked the Red Sea to Rome and India, minted its own coinage, erected towering granite stelae, and became one of the earliest polities to adopt Christianity officially. Along the East African littoral, monsoon winds drove a cosmopolitan Swahili civilization of independent stone-built port cities—Kilwa, Mombasa, Zanzibar, and Mogadishu—blending Bantu grammar with Arabic, Persian, and Indian commercial culture.',
          'Inland on the southern plateau, Great Zimbabwe (c. 1100–1450 CE) coordinated cattle herding and gold exports toward the coast, erecting mortarless granite enclosures whose engineering signaled durable elite authority long before European arrival.',
        ],
        comparison: {
          heading: 'Three Regional Commercial Engines',
          columns: ['Region', 'Primary Corridor', 'Signature Polities'],
          rows: [
            ['West African Sahel', 'Trans-Saharan camel caravans (gold/salt)', 'Ghana, Mali, Songhai'],
            ['East African Coast', 'Seasonal Indian Ocean monsoon shipping', 'Kilwa, Mombasa, Zanzibar'],
            ['Southern Plateau & Horn', 'Highland gold/cattle & Red Sea trade', 'Great Zimbabwe, Aksum'],
          ],
        },
      },
      {
        id: 'sources-and-historiography',
        title: 'Reading African History Beyond External Bias',
        paragraphs: [
          'Colonial-era historiography falsely dismissed Sub-Saharan Africa as "outside history" by equating civilization exclusively with stone-tablet European archives. Modern historians integrate archaeology, historical linguistics, Arabic travelogues (Ibn Battuta, Al-Bakri), indigenous Ajami scripts, Ethiopian royal chronicles, and cross-checked oral traditions to reconstruct deep institutional continuity.',
        ],
      },
    ],
    thinkers: [
      { name: 'Ibn Battuta', years: '1304–1369', contribution: 'Documented the judicial order, prosperity, and scholarship of Mali and East African Swahili ports firsthand.' },
      { name: 'Cheikh Anta Diop', years: '1923–1986', contribution: 'Pioneered multidisciplinary African-centered historiography using linguistics, archaeology, and radiocarbon analysis.' },
    ],
    coreTerms: ['Bantu Expansion', 'Trans-Saharan Trade', 'Mansa Musa', 'Timbuktu', 'Swahili City-States', 'Aksum', 'Great Zimbabwe', 'Griot'],
    takeaways: [
      'Sub-Saharan kingdoms were active architects of Afro-Eurasian gold, salt, manuscript, and monsoon trade systems.',
      'Combining archaeology, linguistics, Ajami texts, and oral epics refutes myths of an ahistorical continent.',
    ],
  },
  {
    id: 'hist-14',
    number: '08',
    slug: 'pre-columbian-americas',
    part: 'Foundations & Antiquity',
    domain: 'Americas',
    title: 'Pre-Columbian Americas: Mesoamerica & The Andes',
    subtitle: 'Independent domestication, Olmec and Maya calendars, Teotihuacan, Mexica (Aztec) tribute, and Inca vertical ecology.',
    summary: 'How complex urban civilizations developed independently across the Western Hemisphere without Old World draft animals or iron.',
    readTime: '7 min read',
    sections: [
      {
        id: 'independent-foundations',
        title: 'Ecological Ingenuity Without Draft Animals',
        paragraphs: [
          'Separated from Afro-Eurasia after the Bering land bridge submerged, Indigenous Americans independently domesticated maize, beans, squash (the synergistic "Three Sisters" polyculture), potatoes, cassava, tomatoes, and cacao. Lacking horses or oxen for plowing and wheeled transport, hemispheric civilizations solved energy and logistics through intensive wetland farming (*chinampas*), stepped mountain terracing, and human/llama relay networks.',
          'In Mesoamerica, the Olmec established monumental stone sculpture, ritual ballgames, and long-distance jade trade. Classic Maya city-states (c. 250–900 CE) developed the Americas’ only fully phonetic logosyllabic writing system, calculated the Long Count calendar, and independently invented positional zero.',
        ],
        keyPoints: [
          { term: 'Three Sisters Polyculture', detail: 'Maize provides stalks, beans fix nitrogen, and squash shades soil moisture—multiplying caloric yield per hectare.' },
          { term: 'Chinampas', detail: 'Artificial lakebed gardens around Tenochtitlan yielding multiple harvests per year with continuous nutrient replenishment.' },
          { term: 'Positional Zero', detail: 'Classic Maya astronomers independently encoded zero centuries before it entered European arithmetic.' },
        ],
      },
      {
        id: 'aztec-and-inca',
        title: 'Dual Imperial Models: Mexica Tribute vs. Inca Redistribution',
        paragraphs: [
          'By the fifteenth century, two sharply contrasting empires dominated the Americas. The Triple Alliance (Mexica/Aztec), centered on island metropolis Tenochtitlan (~200,000+ residents—larger than most European capitals), operated as a hegemonic tribute empire leaving subordinate city-states locally intact in exchange for cacao, cotton, obsidian, and ritual obligations.',
          'Across the towering Andes, the Inca Empire (*Tawantinsuyu*) built direct centralized control linked by over 30,000 kilometers of stone roads (*Qhapaq Ñan*), suspension bridges, state storehouses (*qullqa*), and *mit’a* labor taxation. Without alphabetic writing, administrators tracked census, tribute, and calendar data through knotted *khipu* cords, coordinating crops across distinct altitude zones ("vertical archipelago").',
        ],
        comparison: {
          heading: 'Two Hemispheric Imperial Architectures',
          columns: ['Dimension', 'Mexica (Aztec) Triple Alliance', 'Inca (Tawantinsuyu)'],
          rows: [
            ['Core Integration', 'Hegemonic tribute & city-state autonomy', 'Direct road network & labor tax (mit’a)'],
            ['Record Keeping', 'Pictographic/logographic codices', 'Knotted string arrays (khipu)'],
            ['Signature Ecology', 'Lakebed chinampas & lowland trade', 'High-altitude terraces & vertical zones'],
          ],
        },
      },
      {
        id: 'north-american-mounds',
        title: 'Beyond Empires: Mississippians and Ancestral Puebloans',
        paragraphs: [
          'Complex pre-Columbian societies extended far beyond central Mexico and Peru. Along the Mississippi floodplain, Cahokia (c. 1050–1350 CE) supported tens of thousands of inhabitants around monumental earthen pyramids and solar observatories, while Ancestral Puebloans engineered multi-story masonry communities and precise irrigation across Chaco Canyon and Mesa Verde. Recognizing these diverse political forms prevents reducing the pre-1492 hemisphere to a prelude to conquest.',
        ],
      },
    ],
    thinkers: [
      { name: 'Yuri Knorozov', years: '1922–1999', contribution: 'Demonstrated that Maya glyphs were logosyllabic, unlocking the decipherment of Classic Maya historical texts.' },
      { name: 'John Murra', years: '1916–2006', contribution: 'Formulated the "vertical archipelago" model explaining Andean state redistribution across mountain microclimates.' },
    ],
    coreTerms: ['Three Sisters', 'Classic Maya', 'Long Count', 'Chinampas', 'Tawantinsuyu', 'Mit’a', 'Khipu', 'Cahokia'],
    takeaways: [
      'Pre-Columbian civilizations achieved urban density, positional zero, and continental logistics without iron or Old World draft animals.',
      'The Western Hemisphere housed dense, politically diverse civilizations millennia before 1492—making the demographic shock of contact unprecedented.',
    ],
  },
];

export const HISTORY_EXTRA_GLOSSARY: GlossaryEntry[] = [
  { term: 'Trans-Saharan Trade', domain: 'African History', chapterNumber: '07', definition: 'Long-distance caravan exchange linking West African goldfields to North African salt and Mediterranean bullion.' },
  { term: 'Swahili City-States', domain: 'African History', chapterNumber: '07', definition: 'Independent East African maritime polities blending Bantu language with Indian Ocean monsoon commerce.' },
  { term: 'Chinampa', domain: 'Americas', chapterNumber: '08', definition: 'Highly productive artificial lakebed garden engineered by Mesoamerican societies around the Basin of Mexico.' },
  { term: 'Khipu', domain: 'Americas', chapterNumber: '08', definition: 'Andean recording device encoding numerical and administrative information through knotted colored cords.' },
];

export const HISTORY_EXTRA_QUIZ: QuizQuestion[] = [
  {
    id: 'hist-q-afr1',
    chapterNumber: '07',
    domain: 'African History',
    prompt: 'What seasonal environmental mechanism directly powered the prosperity of the East African Swahili city-states?',
    options: ['Predictable reversing Indian Ocean monsoon winds', 'Glacial meltwater canals', 'Volcanic obsidian quarries', 'Subarctic fur routes'],
    correctIndex: 0,
    explanation: 'Monsoon winds reversed reliably each year, enabling two-way maritime commerce between East Africa, Arabia, Persia, and India.',
  },
  {
    id: 'hist-q-am1',
    chapterNumber: '08',
    domain: 'Americas',
    prompt: 'How did the Inca Empire administer state taxation and public infrastructure across 30,000+ km of Andean terrain?',
    options: ['Gold coinage and private toll banks', 'Rotating labor taxation (mit’a) tracked via khipu cords', 'Feudal vassal tribute in horses', 'Alphabetic parchment registries'],
    correctIndex: 1,
    explanation: 'The Inca coordinated state storage, roads, and terracing through mandatory rotational labor (mit’a) and knotted khipu accounting.',
  },
];
