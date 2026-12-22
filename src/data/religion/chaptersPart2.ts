import type { Chapter } from '../types';

export const RELIGION_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'rel-07', number: '07', slug: 'buddhism-daoism-east-asian-traditions', part: 'World Traditions & Modernity', domain: 'East Asian Traditions',
    title: 'Buddhism, Daoism & East Asian Traditions',
    subtitle: 'Four Noble Truths, Eightfold Path, Theravada vs. Mahayana, Zen, Daoist wu wei, and Confucian–Shinto synthesis.',
    summary: 'How South and East Asian paths diagnose craving, cultivate harmony with the Way, and harmonize ritual with quiet awareness.',
    readTime: '7 min read',
    sections: [
      { id: 'buddhism-core', title: 'Four Noble Truths and Mahayana Compassion', paragraphs: [
        'Siddhartha Gautama framed existence clinically: life entails unsatisfactoriness (*dukkha*), rooted in clinging (*tanha*); cessation (*nirvana*) is possible via the *Noble Eightfold Path* uniting ethics, meditation, and wisdom. *Theravada* highlights individual awakening; *Mahayana* centers the *bodhisattva* vow aiding all sentient beings alongside *Zen* direct silent presence.'
      ], keyPoints: [
        { term: 'Four Noble Truths', detail: 'Diagnostic arc identifying dukkha, clinging origin, cessation, and Eightfold Path.' },
        { term: 'Bodhisattva', detail: 'Mahayana ideal postponing solitary withdrawal to help liberate all suffering beings.' },
      ] },
      { id: 'daoism-eastasia', title: 'Daoism, Confucianism, and Layered Practice', paragraphs: [
        'In East Asia, traditions operate complementarily rather than mutually exclusively. *Daoism* (*Daodejing*, *Zhuangzi*) aligns with the spontaneous *Dao* via *wu wei* (non-forcing action). *Confucianism* refines social care and ancestral honor. Japanese *Shinto* honors living sacred *kami* inside forests, rivers, and seasonal shrines.'
      ], keyPoints: [
        { term: 'Wu Wei', detail: 'Daoist effortless responsiveness flowing cleanly with nature rather than forcing friction.' },
        { term: 'Kami', detail: 'Shinto sacred spirits or awesome presences dwelling in nature, ancestors, and craft.' },
      ] },
      { id: 'ea-table', title: 'East Asian Complementary Roles', paragraphs: [
        'Historically many households bowed at Shinto shrines for birth, Confucian rites for ethics, and Buddhist temples at death.'
      ], comparison: { heading: 'East Asian Paths', columns: ['Tradition', 'Primary Horizon', 'Signature Ideal'], rows: [['Buddhism', 'Suffering & impermanence', 'Compassion & awakening'], ['Daoism', 'Natural spontaneity', 'Balance & wu wei'], ['Shinto / Confucian', 'Place & civic relation', 'Purity (kami) & harmony (ren)']] } },
    ],
    thinkers: [
      { name: 'Siddhartha Gautama', years: 'c. 5th c. BCE', contribution: 'Articulated the Middle Way, Four Noble Truths, and monastic Sangha.' },
      { name: 'Zhuangzi', years: 'c. 369–286 BCE', contribution: 'Expanded Daoist spontaneity, perspective relativity, and playful freedom.' },
    ],
    coreTerms: ['Four Noble Truths', 'Bodhisattva', 'Wu Wei', 'Kami', 'Dukkha', 'Nirvana'],
    takeaways: ['East Asian religiosity routinely combines multiple traditions harmoniously rather than one exclusive badge.', 'Buddhism diagnoses clinging psychologically without requiring belief in an eternal creator deity.', 'Daoist *wu wei* prizes deft timing and minimal friction over brute forceful control.'],
  },
  {
    id: 'rel-08', number: '08', slug: 'judaism-early-antiquity-covenant-traditions', part: 'World Traditions & Modernity', domain: 'Judaism',
    title: 'Judaism, Early Antiquity & Covenant Traditions',
    subtitle: 'Tanakh, covenant (brit), ethical monotheism, Second Temple destruction, Rabbinic Talmud, Shabbat, and modern streams.',
    summary: 'How covenant ethics, diaspora resilience, sacred time, and relentless legal debate preserved Judaism across millennia.',
    readTime: '7 min read',
    sections: [
      { id: 'covenant-temple', title: 'Covenant and the Shift to Rabbinic Judaism', paragraphs: [
        'Rooted in the *Tanakh* (Torah, Prophets, Writings), Judaism anchors identity in *brit* (mutual covenant), ethical monotheism, and justice for widows, orphans, and strangers. When Rome destroyed the Second Temple in 70 CE, Rabbinic sages transformed sacrifice into portable *prayer, study, charity, and Shabbat*—codified across the sprawling debates of the *Talmud*.'
      ], keyPoints: [
        { term: 'Covenant (Brit)', detail: 'Enduring mutual moral commitment binding God and the Jewish people across history.' },
        { term: 'Talmud', detail: 'Multi-century Rabbinic compendium uniting Mishnah law and lively Gemara argument.' },
      ] },
      { id: 'sacred-time-streams', title: 'Sacred Time and Contemporary Streams', paragraphs: [
        'Abraham Joshua Heschel called Judaism an architecture of *time* rather than stone—sanctifying the seventh-day *Shabbat* palace of rest. Modern streams span Orthodox, Conservative, Reform, and Reconstructionist communities debating how *halakha* (Jewish law) harmonizes with contemporary life.'
      ], keyPoints: [
        { term: 'Halakha', detail: 'Jewish legal tradition translating Torah values into concrete daily practice.' },
        { term: 'Tikkun Olam', detail: 'Ethical charge calling humanity toward repairing a fractured world.' },
      ] },
      { id: 'jud-table', title: 'Transformation After 70 CE', paragraphs: [
        'Reinventing sacred center from a stone temple to a portable book kept community intact through exile.'
      ], comparison: { heading: 'Historic Pivot', columns: ['Dimension', 'Second Temple Era', 'Rabbinic / Diaspora Era'], rows: [['Sacred Center', 'Jerusalem Temple', 'Synagogue & home table'], ['Core Service', 'Priestly sacrifice', 'Study, prayer & Shabbat'], ['Authority', 'Hereditary priests', 'Sages & Talmudic debate']] } },
    ],
    thinkers: [
      { name: 'Hillel the Elder', years: 'c. 110 BCE–10 CE', contribution: 'Distilled Torah ethics as loving care and disciplined scholarly humility.' },
      { name: 'Abraham Joshua Heschel', years: '1907–1972', contribution: 'Framed Shabbat as sacred sanctuary in time and united faith with civil rights.' },
    ],
    coreTerms: ['Covenant (Brit)', 'Talmud', 'Halakha', 'Tikkun Olam', 'Shabbat', 'Tanakh'],
    takeaways: ['The Talmud sanctifies structured disagreement—preserving minority rulings beside majority ones.', 'Transforming ritual from temple space to home table enabled survival across global dispersion.', 'Jewish ethics places concrete repair of daily injustice ahead of abstract speculation.'],
  },
  {
    id: 'rel-09', number: '09', slug: 'christianity-history-theology-denominations', part: 'World Traditions & Modernity', domain: 'Christianity',
    title: 'Christianity: History, Theology & Denominations',
    subtitle: 'Jesus of Nazareth, Paul’s mission, Nicene Creed, East–West Schism, Reformation, global South growth, and sacraments.',
    summary: 'How a first-century Galilean movement grew into global Roman Catholic, Eastern Orthodox, and Protestant families.',
    readTime: '7 min read',
    sections: [
      { id: 'early-councils', title: 'Incarnation, Councils, and Great Schisms', paragraphs: [
        'Centered on the life, crucifixion, and resurrection of Jesus of Nazareth, early Christianity spread rapidly through urban Roman networks via Paul’s epistles. Fourth-century ecumenical councils (Nicaea, Chalcedon) articulated *Trinity* and Christological orthodoxy. In 1054 the *Great Schism* parted *Eastern Orthodoxy* and *Roman Catholicism*; the 1517 *Protestant Reformation* emphasized scripture alone (*sola scriptura*) and grace.'
      ], keyPoints: [
        { term: 'Trinity', detail: 'Classical doctrine affirming one God in three co-equal persons: Father, Son, Spirit.' },
        { term: 'Sacrament', detail: 'Visible ritual rite (baptism, Eucharist) understood as mediating divine grace.' },
      ] },
      { id: 'global-christianity', title: 'Global Shift and Plural Expressions', paragraphs: [
        'While Western Europe secularized sharply, twentieth-century *Pentecostalism* and independent African, Latin American, and Asian churches shifted Christianity’s demographic heart decisively into the Global South—spanning liberation theology, contemplative monasticism, and civic charity.'
      ], keyPoints: [
        { term: 'Sola Scriptura', detail: 'Reformation principle naming Scripture above institutional council as supreme norm.' },
        { term: 'Theosis', detail: 'Eastern Orthodox vision of progressive human transformation into divine likeness.' },
      ] },
      { id: 'chr-table', title: 'Three Major Branches', paragraphs: [
        'Each historic family balances scripture, tradition, liturgy, and authority distinctively.'
      ], comparison: { heading: 'Christian Families', columns: ['Branch', 'Key Authority Structure', 'Liturgical Accent'], rows: [['Eastern Orthodox', 'Synodal patriarchates', 'Mystical icon & theosis'], ['Roman Catholic', 'Papal & magisterial', 'Seven sacraments & global unity'], ['Protestant / Pentecostal', 'Congregational / regional', 'Preached word, hymn & Spirit']] } },
    ],
    thinkers: [
      { name: 'Augustine of Hippo', years: '354–430 CE', contribution: 'Shaped Western theology of grace, memory, time, and the City of God.' },
      { name: 'Thomas Aquinas', years: '1225–1274', contribution: 'Integrated Aristotelian natural reason with Catholic theology in the Summa.' },
    ],
    coreTerms: ['Trinity', 'Sacrament', 'Sola Scriptura', 'Theosis', 'Great Schism', 'Incarnation'],
    takeaways: ['Christian theology forged creeds gradually inside intense multi-continental intellectual debates.', 'The 1054 East–West Schism and 1517 Reformation created three distinct institutional architectures.', 'Today the typical Christian lives in Lagos, São Paulo, or Manila rather than Europe.'],
  },
  {
    id: 'rel-10', number: '10', slug: 'islam-scripture-law-theology-sufism', part: 'World Traditions & Modernity', domain: 'Islam',
    title: 'Islam: Scripture, Law, Theology & Sufism',
    subtitle: 'Tawhid, Quran and Hadith, Five Pillars, Sunni–Shia history, fiqh legal schools, kalam, and Sufi mysticism.',
    summary: 'How radical monotheism, prophetic recitation, jurisprudence, and inward love unite over a quarter of humanity.',
    readTime: '7 min read',
    sections: [
      { id: 'tawhid-pillars', title: 'Tawhid, Quran, and the Five Pillars', paragraphs: [
        'Islam centers on *tawhid*—indivisible oneness of God—revealed via Prophet Muhammad in the recited *Quran*, supplemented by preserved prophetic traditions (*Hadith*). Everyday devotion anchors on the *Five Pillars*: testimony (*shahada*), daily prayer (*salat*), almsgiving (*zakat*), Ramadan fasting (*sawm*), and Mecca pilgrimage (*hajj*).'
      ], keyPoints: [
        { term: 'Tawhid', detail: 'Absolute divine unity rejecting any division, rival, or idolatrous association.' },
        { term: 'Five Pillars', detail: 'Core shared acts of witness, prayer, charity, fasting, and pilgrimage.' },
      ] },
      { id: 'sunni-shia-sufi', title: 'Sunni–Shia, Fiqh, and Sufi Mysticism', paragraphs: [
        'Early succession debates birthed *Sunni* (elected community consensus) and *Shia* (prophetic household lineage) branches. Classical *fiqh* (legal jurisprudence) developed flexible methods (analogy, consensus, public interest) alongside *Sufism*—inward spiritual refinement celebrated in the poetry of Rumi and Ibn Arabi.'
      ], keyPoints: [
        { term: 'Fiqh', detail: 'Human interpretive jurisprudence applying Quran and Hadith to evolving ethics and law.' },
        { term: 'Sufism (Tasawwuf)', detail: 'Mystical Islamic path purifying the heart through remembrance, service, and love.' },
      ] },
      { id: 'isl-table', title: 'Core Dimensions of Islamic Civilization', paragraphs: [
        'Classical Islamic cities fused mosques, law colleges (*madrasas*), hospitals, libraries, and gardens.'
      ], comparison: { heading: 'Complementary Pillars', columns: ['Dimension', 'Primary Focus', 'Classic Vehicle'], rows: [['Scripture & Hadith', 'Revelation & precedent', 'Recitation & chain scrutiny'], ['Fiqh & Sharia', 'Ethical daily pathway', 'Four Sunni & Jafari schools'], ['Sufism', 'Inward presence', 'Dhikr, poetry, brotherhoods']] } },
    ],
    thinkers: [
      { name: 'Ibn Sina (Avicenna)', years: '980–1037', contribution: 'Pioneered metaphysical theology and medical synthesis influencing Eurasia.' },
      { name: 'Jalal al-Din Rumi', years: '1207–1273', contribution: 'Expressed ecstatic Sufi longing for divine unity through Persian verse.' },
    ],
    coreTerms: ['Tawhid', 'Five Pillars', 'Fiqh', 'Sufism (Tasawwuf)', 'Hadith', 'Ummah'],
    takeaways: ['Distinguish *Sharia* (eternal ethical ideal) from *fiqh* (fallible human legal interpretation).', 'Sunni and Shia Muslims share core scripture and pillars while honoring distinct leadership histories.', 'Sufism carried Islam deeply across Anatolia, South Asia, and Africa through poetry and hospitality.'],
  },
  {
    id: 'rel-11', number: '11', slug: 'indigenous-oral-ancestral-traditions', part: 'World Traditions & Modernity', domain: 'Indigenous Traditions',
    title: 'Indigenous, Oral & Ancestral Traditions',
    subtitle: 'Relational ecology, oral transmission, Dreaming, Yoruba/Orisha cosmology, ancestor veneration, and reciprocity.',
    summary: 'Place-rooted knowledge systems treating land, rivers, ancestors, and living kin as active ethical relatives.',
    readTime: '6 min read',
    sections: [
      { id: 'relational-ecology', title: 'Land as Kin and Living Memory', paragraphs: [
        'Indigenous religions are not primitive “precursors” to literate faiths—they are sophisticated place-rooted philosophies honed over millennia. Across Aboriginal Australian *Dreaming*, Lakota *Mitákuye Oyás’iŋ* (“all my relations”), and Andean *Pachamama* ethics, mountains, rivers, and animals are *ethical subjects* calling for reciprocity rather than mere extraction.'
      ], keyPoints: [
        { term: 'Relational Ontology', detail: 'Worldview understanding humans, ecosystems, and ancestors as mutually obligated kin.' },
        { term: 'Syncretism', detail: 'Creative blending of ancestral and introduced sacred practices across historical contact.' },
      ] },
      { id: 'oral-resilience', title: 'Oral Archives, Ancestors, and Diaspora', paragraphs: [
        'Oral songs, weaving, masks, and ceremonial dances transmit astronomy, botanical law, and genealogy reliably without paper. African ancestral systems—such as *Yoruba Orisha* cosmology—survived transatlantic displacement, blossoming creatively into *Vodou*, *Candomblé*, and *Santería* diaspora faiths.'
      ], keyPoints: [
        { term: 'The Dreaming', detail: 'Aboriginal Australian sacred ancestral time continuously inhabiting living landscape.' },
        { term: 'Reciprocity', detail: 'Mutual exchange balancing harvest, gratitude, and habitat stewardship across generations.' },
      ] },
      { id: 'ind-table', title: 'Distinctive Features vs. Universalist Faiths', paragraphs: [
        'Because sacredness binds straight to specific valleys and rivers, these traditions rarely seek global conversion.'
      ], comparison: { heading: 'Comparative Profile', columns: ['Dimension', 'Place-Rooted Indigenous', 'Missionary Universalist'], rows: [['Sacred Geography', 'Local mountains, springs', 'Global portable community'], ['Transmission', 'Oral story, song, land', 'Canonical printed texts'], ['Conversion', 'Rare; kin-linked', 'Active outreach worldwide']] } },
    ],
    thinkers: [
      { name: 'Vine Deloria Jr.', years: '1933–2005', contribution: 'Contrasted spatial Indigenous ethics against linear Western historical theology.' },
      { name: 'Jacob Olupona', years: '1951–Present', contribution: 'Elevated study of African indigenous and Yoruba diaspora religious vitality.' },
    ],
    coreTerms: ['Relational Ontology', 'Syncretism', 'The Dreaming', 'Reciprocity', 'Ancestor Veneration', 'Oral Archive'],
    takeaways: ['Indigenous traditions preserve irreplaceable ecological stewardship beside spiritual depth.', 'Oral performance ties sacred truth directly to seasonal landscape rather than static archives.', 'Syncretic diaspora faiths demonstrate immense cultural resilience under severe oppression.'],
  },
  {
    id: 'rel-12', number: '13', slug: 'theodicy-contemplative-secularism-modern-spirituality', part: 'World Traditions & Modernity', domain: 'Modern & Contemplative',
    title: 'Theodicy, Contemplative Practice, Secularism & Modern Spirituality',
    subtitle: 'Problem of evil, free-will & soul-making defenses, meditation, Charles Taylor’s secular age, and pluralism.',
    summary: 'How ancient contemplation, unanswered suffering, and plural secular democracies reshape belief in the modern world.',
    readTime: '7 min read', relatedModel: 'theodicy-trilemma',
    sections: [
      { id: 'theodicy-evil', title: 'Theodicy and the Problem of Evil', paragraphs: [
        'Epicurus posed the sharpest theological trilemma: if God is all-powerful, all-good, and all-knowing, why does gratuitous suffering exist? Responses (*theodicies*) include *free-will defense* (moral choice requires real risk), *soul-making* (growth needs challenge), and traditions framing suffering through *karma*, mystery, or shared divine solidarity.'
      ], keyPoints: [
        { term: 'Theodicy', detail: 'Attempt to reconcile divine goodness and power with the presence of suffering.' },
        { term: 'Secularization Thesis', detail: 'Debated prediction that modernization uniformly erodes religious vitality.' },
      ] },
      { id: 'secular-pluralism', title: 'The Secular Age and Contemplative Practice', paragraphs: [
        'Charles Taylor noted modern secularity does not eliminate belief—it makes belief *one contested option among many* inside a shared *buffered self* frame. Simultaneously, secular mindfulness, silence, hospice chaplaincy, and interfaith dialogue translate contemplative attention, gratitude, and compassion into plural civic life.'
      ], keyPoints: [
        { term: 'Religious Pluralism', detail: 'Civic and theological ethic recognizing deep integrity across diverse faith and non-faith paths.' },
        { term: 'Contemplative Practice', detail: 'Disciplined awareness methods (breath, chant, silence, service) calming reactivity.' },
      ] },
      { id: 'mod-rel-table', title: 'Three Responses to Diversity', paragraphs: [
        'Modern cities require neighboring believers and non-believers to cooperate gracefully across ultimate questions.'
      ], comparison: { heading: 'Interfaith Stances', columns: ['Stance', 'Claim on Truth', 'Civic Posture'], rows: [['Exclusivism', 'One single true path', 'Evangelism or boundary'], ['Inclusivism', 'Core truth echoed elsewhere', 'Sympathetic dialogue'], ['Pluralism', 'Many authentic paths', 'Mutual humility & learning']] } },
    ],
    thinkers: [
      { name: 'Charles Taylor', years: '1931–Present', contribution: 'Analyzed modern belief as optional pluralism in A Secular Age.' },
      { name: 'Karen Armstrong', years: '1944–Present', contribution: 'Championed comparative compassion across monotheistic and Eastern traditions.' },
    ],
    coreTerms: ['Theodicy', 'Secularization Thesis', 'Religious Pluralism', 'Contemplative Practice', 'Apophatic Theology', 'Nones'],
    takeaways: ['Rising “nones” combine secularism, individual spirituality, and inherited ritual—not pure apathy.', 'No logical theodicy easily silences existential grief; traditions lean on solidarity and practice.', 'Pluralism asks for neither relativism nor uniformity—only fair curiosity and shared civic dignity.'],
  },
];
