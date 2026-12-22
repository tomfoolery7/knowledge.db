import type { ChapterGuideMap } from '../depthHelper';

export const LITERATURE_GUIDES: ChapterGuideMap = {
  'lit-01': {
    fromScratch: [
      '*Phonetics* studies the actual physical sounds humans push out of lungs, vocal cords, tongue, and lips—measured like tiny acoustic waves. *Phonology* studies how a **specific language** mentally sorts those messy sounds into meaningful building blocks (*phonemes*). Switching `/p/` and `/b/` swaps *"pat"* into *"bat"* in English—so they are separate phonemes.',
      'Notice the mind-bending twist: two physically different sounds can belong to the **exact same** phoneme (*allophones*)! Hold a scrap of paper in front of your mouth and say *"pin"* versus *"spin"*: *"pin"* shoots out a big puff of air (`[pʰ]`), *"spin"* shoots zero puff (`[p]`). English ears treat both as one single `/p/`, while Hindi or Thai treat aspirated vs. unaspirated stops as totally different letters!',
    ],
    analogy:
      'Phonetics measures the exact paint wavelengths splashing onto a wall; phonology is the mental box of crayons your native language uses to group slightly different shades into "red" versus "orange."',
    workedExample: {
      title: 'Finding minimal pairs to prove two sounds are distinct phonemes',
      setup:
        'English spelling wildly lies ("though," "tough," "through," "thought"!), so linguists use the **International Phonetic Alphabet (IPA)** and *minimal pairs*—two words identical *except* for one single sound slot.',
      steps: [
        'Test `[l]` vs. `[r]` in English: *"light"* vs. *"right"* change dictionary meaning $\\implies$ separate phonemes `/l/` and `/r/`.',
        'Check Japanese: `[l]` and `[r]` never swap word meanings—they belong to one single liquid category, making hearing *"light/right"* genuinely hard for adult learners.',
        'Test `[pʰ]` vs. `[p]` in English: try saying *"spin"* with a huge puff of air—it just sounds slightly weird, *never* a different word $\\implies$ allophones of `/p/`.',
        'Check vowel space: plot tongue height (high/low) and backness (front/back) to map every vowel smoothly inside a physical mouth trapezoid.',
      ],
      result:
        'Every spoken language filters continuous acoustic reality through its own compact sound grid—explaining accents cleanly as *rule transfer*, never clumsiness.',
    },
    deepDive: [
      'Phonological rules operate over *natural classes* sharing distinctive features (`[+voice]`, `[+nasal]`, `[+continuant]`), e.g., English regular plural `-s` systematically alternates across three predictable allomorphs: `[s]` after voiceless (*cats*), `[z]` after voiced (*dogs*), and `[əz]` after sibilants (*buses*)—an effortless unconscious rule mastered by four-year-olds!',
      'Suprasegmental phonology governs *syllable structure* (onset + rhyme[nucleus + coda]), lexical *stress*, *intonation*, and *lexical tone* (Mandarin, Yoruba, Vietnamese, where pitch contour literally separates *"mother"* from *"horse"*). Optimality Theory (Prince and Smolensky) models pronunciation as ranked violable constraints trading articulatory ease (*markedness*) against keeping contrasts recognizable (*faithfulness*).',
    ],
    commonPitfall:
      'Confusing **letters** (arbitrary spelling marks) with **sounds** (phonemes)—English uses just 26 alphabet letters to juggle roughly 40–44 distinct spoken phonemes, causing chaos like `g-h` sounding like `/f/` in *laugh* and silent in *night*.',
    frontier:
      'Acoustic-to-articulatory modeling and documenting endangered tonal and click-consonant languages before fluent native elders pass away.',
  },
  'lit-02': {
    fromScratch: [
      '*Morphology* studies how languages glue tiny meaning Lego bricks (*morphemes*) together inside words: *"un-break-able"* carries three bricks (*not* + *break* + *can be*). *Syntax* studies the blueprint stacking words into hierarchical **sentences**—not merely flat beads on a string, but invisible nested branches (*phrases*)!',
      'Watch this instant proof of nested trees: *"I saw the man with the telescope."* Identical word order, **two completely different meanings** depending on whether *"with the telescope"* snaps onto the *verb* (*saw*, meaning I held it) or onto the *noun* (*man*, meaning he held it!).',
    ],
    analogy:
      'Words are beads, but syntax is a mobile sculpture hanging from invisible wires: bump one hidden bracket higher up the tree and the whole meaning swings cleanly sideways.',
    workedExample: {
      title: 'Testing invisible syntactic constituents using two quick probes',
      setup:
        'Check whether *"the rusty old bike"* behaves as one unified chunk inside *"Maya fixed [the rusty old bike] yesterday."*',
      steps: [
        '1. *Pronoun substitution test*: swap the chunk with *"it"* $\\to$ *"Maya fixed **it** yesterday."* Grammatical! (Trying *"Maya fixed **it** bike"* crashes.)',
        '2. *Movement (cleft) test*: slide it to the front $\\to$ *"It was **[the rusty old bike]** that Maya fixed yesterday."* Smooth!',
        '3. Compare *"fixed the rusty"* alone: fails both substitution and movement—not a phrase.',
        'Conclusion: syntax groups nouns, adjectives, and determiners tightly into one movable **NP/DP constituent** before plugging it into the sentence tree.',
      ],
      result:
        'Speakers judge unfamiliar gibberish (*"Colorless green ideas sleep furiously"*) as grammatically tidy yet meaningless—proving grammar runs on independent structural rules!',
    },
    deepDive: [
      'Morphological typology arrays world languages along a sliding spectrum: *isolating / analytic* (Mandarin, Vietnamese—nearly one morpheme per word), *fusional* (Spanish, Russian—single endings pack tense + number + gender), *agglutinative* (Turkish, Japanese, Swahili—neat detachable suffix beads), and *polysynthetic* (Inuktitut, Mohawk—whole sentences forged inside one massive word!).',
      'Syntactic theory debates Chomsky\'s *Minimalist Program / Generative Grammar* (innate hierarchical Merge recursion, headedness parameters explaining English SVO vs. Japanese SOV, displacement traces) against *Usage-Based / Construction Grammar* (Goldberg, Tomasello—learned networks pairing form directly with meaning without rigid autonomous innate modules).',
    ],
    commonPitfall:
      'Equating *syntax* with picky schoolhouse etiquette ("don\'t end a sentence with a preposition")—descriptive linguistics studies the *actual unconscious rules* every fluent speaker shares, while etiquette rules (*prescriptivism*) are arbitrary social fashion.',
    frontier:
      'Mapping why structurally deep center-embedded sentences overload human working memory while artificial transformers handle bizarre long-range dependencies differently.',
  },
  'lit-03': {
    fromScratch: [
      '*Semantics* maps the literal dictionary and logical meaning baked inside words and sentence structures (*"The door is open"* describes physical geometry). *Pragmatics* zooms out to the **real human context**—tone, shared history, politeness, sarcasm—explaining why saying *"My hands are totally full of groceries and the door is shut"* actually means *"Please open it!"*',
      'Notice how fragile purely literal meaning is: *deixis* words like *"I," "here," "tomorrow,"* and *"that"* float totally empty until anchored to **who** is speaking, **where**, and **when**—like finding a soggy bottle note reading *"Meet me here tomorrow!"* with zero date!',
    ],
    analogy:
      'Semantics hands you the printed recipe card; pragmatics is the friend shouting across a noisy kitchen *"Careful, that pan\'s hot!"* knowing you don\'t need an atomic thermometer readout to drop your hand.',
    workedExample: {
      title: 'Separating entailment from cancelable implicature',
      setup:
        'A roommate asks *"Did you eat the cookies?"* You reply: *"I ate **some** of them."*',
      steps: [
        'Test *semantic entailment*: "I ate all of them" **strictly entails** "I ate at least some of them" (if all are gone, it cannot be false that some were eaten!).',
        'Test *scalar implicature*: because you picked weak *"some"* instead of stronger *"all,"* the roommate pragmatically infers *"not all."*',
        'Apply the *cancellation test*: add *"...in fact, I ate every single one!"* Awkward socially, yet **logically non-contradictory**—proving *"not all"* was an *implicature*, NOT baked into the dictionary meaning of *"some."*',
      ],
      result:
        'The cancellation test slices cleanly between ironclad literal *truth conditions* and flexible social *implications*.',
    },
    deepDive: [
      'Formal semantics builds compositional truth-conditional meaning via Frege\'s principle (whole-sentence meaning derives systematically from parts + syntax tree), lambda calculus, quantifiers, and *possible-worlds* semantics for modals (*must, might*). Lexical semantics separates *homonymy* (bank of river vs. money bank) from *polysemy* (related radiating senses), *synonymy*, *hyponymy* (dog $\\subset$ animal), and *presupposition* ("Have you stopped skipping class?" smuggles the prior assumption even inside negation!).',
      'Pragmatics expands Grice\'s maxims via *Relevance Theory* (Sperber and Wilson: maximizing cognitive payoff per processing effort), *Politeness Theory* (Brown and Levinson: protecting positive and negative *face* across cultures), and Austin/Searle speech-act conditions explaining why "You\'re under arrest" only works when uttered by someone wearing legal authority.',
    ],
    commonPitfall:
      'Treating word meaning as a static fixed container rather than a shifting *prototype* (Rosch: a robin feels "more birdy" than a penguin even though both satisfy biological definitions equally!).',
    frontier:
      'Uniting classic compositional truth-conditional semantics with distributed vector-space word embeddings capturing graded real-world nuances.',
  },
  'lit-04': {
    fromScratch: [
      'Every living language mutates silently every single generation—just like biological species evolving away from shared ancestors. *Historical linguistics* acts like evolutionary biology for words: comparing *"mother"* (English), *"Mutter"* (German), *"mater"* (Latin), *"mētēr"* (Greek), and *"mātṛ"* (Sanskrit) reveals one giant ancient family (**Indo-European**) spoken roughly 6,000 years ago!',
      'Crucially, sound change is **astonishingly regular**, NOT messy random typos. *Grimm\'s Law* caught that wherever Latin/Greek kept a `/p/` sound (*pater, piscis, ped-*), Germanic shifted **every** matching word cleanly into `/f/` (*father, fish, foot*)—allowing linguists to reconstruct *unwritten* prehistoric vocabularies and trace ancient human migrations!',
    ],
    analogy:
      'Languages diverge across mountain valleys exactly like isolated bird populations on islands: tiny harmless drifts in slang and vowel pronunciation stack up over a thousand years until cousins can no longer understand each other.',
    workedExample: {
      title: 'Separating genuine cognates from borrowed loanwords or false luck',
      setup:
        'English *"beef"* and French *"boeuf"* look similar; English *"day"* and Spanish *"día"* look almost identical! Which pairs prove shared ancestry?',
      steps: [
        'Test *"beef" / "boeuf"*: Norman French conquerors ruled England after 1066—nobles ate French *"boeuf/pork/mutton"* at the table while Anglo-Saxon farmers raised Germanic *"cow/pig/sheep"* in the mud. Result: *loanword*, not native cognate!',
        'Test *"day" / "día"*: check **regular sound correspondences**! Latin `d` stays `d` in Spanish (*día* < *dies*), whereas Proto-Indo-European `dh` became English `d` (*day*) and Latin `f` (unrelated root!). Result: **coincidental look-alike!**',
        'Verify genuine cognates via systematic shifts across dozens of core words (*body parts, numbers 1–10, kin terms*) least likely to be borrowed.',
      ],
      result:
        'Historical reconstruction trusts **systematic sound laws across basic vocabulary**—never single spooky spelling coincidences!',
    },
    deepDive: [
      'Major language-change engines include *systematic sound change* (lenition, assimilation, Great Vowel Shift distorting English spelling permanently around 1400–1700!), *analogy* (smoothing irregular verbs: *"helped"* replacing old *"holp"*), *grammaticalization* (content words eroding into grammar tools: *"going to [walk]"* $\\to$ *"gonna"*!), and *borrowing/substrate influence*. Notice *language change is NOT decay*: Old English lost intricate noun cases and evolved rigid word order—trading one complexity cleanly for another.',
      'The *Comparative Method* reconstructs proto-languages (marked `*`, e.g., `*pətēr`), while debates probe deep-time limits (~8,000–10,000 years before random drift obliterates statistical signal) and compare clean *tree models* (cladistics) against overlapping *wave models* (dialect continua spreading innovations across borders).',
    ],
    commonPitfall:
      'Complaining that teenage slang or evolving grammar "ruins" a pure golden-age language—today\'s beloved "correct" standard English, French, or Hindi began as yesterday\'s "sloppy" street slang diverging from Old English, Vulgar Latin, or Prakrit!',
    frontier:
      'Combining Bayesian phylogenetic trees of core vocabularies with ancient DNA migrations to pinpoint exact homelands of Indo-European, Sino-Tibetan, Austronesian, and Niger-Congo families.',
  },
  'lit-05': {
    fromScratch: [
      'Nobody speaks a pure robotic textbook accent—you shift vocabulary, rhythm, and formality effortlessly between texting your best friend, answering a job interview, and speaking to a grandparent (*style-shifting* / *register*). *Sociolinguistics* reveals those subtle shifts carry rich social signals of belonging, region, class, age, and warmth.',
      'One towering principle anchors the entire field: **a dialect is NOT a broken version of a "real" language**! Max Weinreich famously quipped: *"A language is a dialect with an army and a navy."* Every non-standard dialect (African American Vernacular English, Scots, Cockney, regional Arabic/Chinese varieties) obeys intricate, consistent grammatical rules just as rigorous as prestige textbook norms.',
    ],
    analogy:
      'Standard English is a crisp business suit tailored for news anchors; regional and community dialects are equally well-stitched denim jackets, saris, or athletic gear—different *codes* carrying deep cultural precision, never ragged mistakes.',
    workedExample: {
      title: 'Uncovering hidden grammatical rigor in "habitual be"',
      setup:
        'Uninformed listeners dismiss *"He be working late"* in African American English (AAE) as sloppy grammar mixing up *"He is working late."*',
      steps: [
        'Compare meaning side by side: *"He working late"* = he is at the office **right now** (temporary snapshot).',
        '*"He be working late"* = he **habitually** works late most evenings (*invariant habitual aspect*—a precision tense distinction *Standard English literally cannot express in one word!*).',
        'Check speaker judgment: saying *"He be sick right now"* sounds flatly **ungrammatical** to fluent AAE speakers.',
        'Recognize *code-switching*: fluent multilingual/bidialectal speakers jump cleanly between grammar systems mid-sentence at grammatically valid pivot points—a sign of high linguistic control, never confusion!',
      ],
      result:
        'What prejudice mislabels as "bad grammar" turns out to be rule-governed expressive richness unrecognized by single-standard bias.',
    },
    deepDive: [
      'William Labov\'s landmark Martha\'s Vineyard and New York department-store studies pioneered *variationist sociolinguistics*, quantifying how subtle variables (post-vocalic `/r/` presence) track both socioeconomic stratification and *covert prestige* (pride in local solidarity opposing elite norms). Across language-contact zones, *pidgins* (simplified makeshift trade codes with zero native speakers) can stabilize within a single generation of children into full, grammatically rich **creoles** (e.g., Haitian Kreyòl, Tok Pisin), while *diglossia* assigns "High" prestige varieties to law/literature and "Low" varieties to everyday intimacy.',
      'Linguistic landscapes, *linguistic profiling* (housing/hiring discrimination triggered by just *"hello"* on a phone call), and heritage-language revitalization show speech directly mediates access to justice, schooling, and dignity.',
    ],
    commonPitfall:
      'Mistaking *mutual intelligibility* for the official boundary between "two languages" vs. "two dialects"—Swedish, Norwegian, and Danish are mostly mutually understandable yet called separate languages, while Mandarin and Cantonese are far less mutually intelligible yet routinely labeled "Chinese dialects" for political unity.',
    frontier:
      'Tracking how ultra-fast global social media platforms spread slang across continents while testing whether AI speech-recognition bias systematically underperforms on non-standard dialects and accented speech.',
  },
  'lit-06': {
    fromScratch: [
      '*Semiotics* is the study of **signs**—anything that stands for something else (words, red octagonal stop signs, sirens, dark clouds, wedding rings). Ferdinand de Saussure split a sign into two glued sides of a coin: the **signifier** (the physical sound or letters `T-R-E-E`) and the **signified** (the mental concept of a leafy wooden plant). Crucially, that pairing is *arbitrary*—English says *"tree,"* French *"arbre,"* Japanese *"ki,"* purely by shared social habit!',
      'Classical *rhetoric* (Aristotle) maps the three timeless levers of persuasive communication: **ethos** (trustworthy character and credibility), **pathos** (emotional resonance making stakes feel vivid and real), and **logos** (coherent reasoning and evidence)—paired cleanly with understanding your exact audience (*kairos*: right moment and tone).',
    ],
    analogy:
      'A stop sign isn\'t persuasive because red metal screams biologically; it works because a whole community agrees red octagon $=$ *brake*, turning a stamped plate into instant shared meaning.',
    workedExample: {
      title: 'Sorting Peirce\'s three sign types in a single city walk',
      setup:
        'You walk past (1) black smoke curling over a roofline, (2) a crisp painted silhouette of a bicycle on a lane, and (3) the printed word *"EXIT."*',
      steps: [
        '1. *Smoke* $\\to$ **Index**: physically or causally linked to fire (like footprints proving someone walked past, or fever signaling infection).',
        '2. *Bike silhouette* $\\to$ **Icon**: physically *resembles* what it represents (like a portrait or subway map).',
        '3. *Word "EXIT"* $\\to$ **Symbol**: purely arbitrary cultural convention—if nobody taught you English letters, it reveals nothing!',
        'Spot hybrid layering: a portrait photo is iconic (resemblance), indexical (light rays actually bounced off the face!), AND often symbolically captioned.',
      ],
      result:
        'Peirce\'s triad (*icon, index, symbol*) dissects ads, interfaces, photography, and political rituals effortlessly.',
    },
    deepDive: [
      'Roland Barthes expanded Saussure by uncovering *second-order signification (myth)*: a magazine photo literally denotes a soldier saluting (*denotation*), while culturally smuggling naturalized ideologies of empire and duty (*connotation*). Meanwhile, post-structuralists (Derrida\'s *différance*) argued signifiers never lock cleanly onto a single timeless anchor—meaning ripples endlessly through contrast and absence (*"cat"* means *not "bat," not "mat," not "dog"*).',
      'Classical rhetoric codified five canons (*inventio, dispositio, elocutio, memoria, actio*) and figures of thought/speech (anaphora, chiasmus, litotes, enthymeme—persuasive syllogisms leaving one shared premise politely unspoken for the audience to supply themselves!).',
    ],
    commonPitfall:
      'Dismissing "rhetoric" purely as cheap deceptive spin—neutral facts alone rarely change hearts or save lives during crises; ethical rhetoric makes true, nuanced evidence *clear, memorable, and actionable*.',
    frontier:
      'Analyzing how meme templates, short-form remix culture, and synthetic photorealistic media destabilize traditional *indexical* trust ("a photo proves it happened!").',
  },
  'lit-07': {
    fromScratch: [
      'Why does poetry compress more punch into fourteen lines than a 50-page memo? Because poetry treats **sound, rhythm, silence, and surprise comparisons** as active carriers of meaning alongside plain dictionary definitions. Notice *meter* is simply the heartbeat pattern of stressed and unstressed syllables—*"Shall **I** com-**PARE** thee **TO** a **SUM**-mer\'s **DAY**?"* (*iambic pentameter*: five calm da-**DUM** heartbeats per line!).',
      '*Metaphor* isn\'t just pretty wallpaper glued onto prose; George Lakoff showed metaphors secretly **steer how we think**! Framing an argument as *"WAR"* (*"attack his premise, demolish objections"*) nudges combat; framing it as *"DANCE"* or *"CONSTRUCTION"* completely changes how you listen and build.',
    ],
    analogy:
      'If ordinary prose walks steadily straight down a sidewalk to deliver a box, poetry dances across the beat, hops between images, and makes the *way* the line turns part of what the box holds.',
    workedExample: {
      title: 'Scanning meter and spotting meaningful tension in a poetic line',
      setup:
        'Check Shakespeare\'s iconic line: *"To BE, or NOT to BE, that IS the QUES-tion."*',
      steps: [
        'Mark natural spoken stress: `da-DUM | da-DUM | da-DUM | da-DUM | da-DUM | da`.',
        'Count feet: five iambic beats (`pentameter`)—PLUS **one dangling extra unstressed syllable** (*-tion*, called a feminine ending!).',
        'Notice the dramatic payoff: regular meter sounds smooth and resolved; that trailing eleven-syllable wobble literally *performs* Hamlet\'s uneasy, unfinished hesitation!',
        'Spot *enjambment* (sentences spilling mid-thought past line breaks) and *caesura* (dramatic mid-line pause) doing identical emotional work.',
      ],
      result:
        'Great poets build a steady rhythmic expectation primarily so the *tiny place they break the pattern* hits like a sudden heartbeat skip.',
    },
    deepDive: [
      'Comparative poetics ranges far beyond European sonnet/rhyme norms: Hebrew Biblical *parallelism* (semantic rhyming of ideas rather than end-sounds!), classical Sanskrit *rasa* aesthetic theory and quantitative syllable-weight meters, Japanese *haiku* (*kigo* seasonal anchors + *kireji* cutting juxtaposition), and Arabic *qaṣīda* / Persian *ghazal* mono-rhyme refrains. Notice *allegory* operates as an extended structural double-meaning narrative (Bunyan, Orwell, Dante) whereas *symbol* radiates richer, open-ended ambiguity.',
      'Cognitive poetics analyzes *conceptual blending* (fusing source + target domains into emergent structure), *defamiliarization* (Viktor Shklovsky: art slows automatic habit down so you truly *feel* a stone as stony again), and acoustic *phonaesthesia* / sound symbolism (*bouba/kiki* cross-cultural matching of soft rounds vs. sharp jagged edges).',
    ],
    commonPitfall:
      'Reducing poetry analysis to a hunting checklist ("find 1 simile, 1 alliteration, done!")—naming a device tells zero insight unless you explain **what emotional, conceptual, or rhythmic work it actually performs inside the poem**.',
    frontier:
      'Studying spoken-word performance poetry, hypertext/generative digital verse, and how oral-tradition memory rhythms preserved multi-thousand-line epics without paper.',
  },
  'lit-08': {
    fromScratch: [
      '*Narratology* splits every story cleanly in two: the **fabula / story** (raw chronological events in real time: *A happens, then B, then C*) and the **syuzhet / plot** (the clever order and lens the storyteller serves them in—starting right inside a blazing chase, flashing back ten years, withholding the secret until page 300!).',
      'Watch closely **who is speaking**: an *unreliable narrator* (a jealous rival, a naive child, a self-deceiving criminal) lies, misses obvious clues, or twists facts—forcing *you*, the reader, to read *between* their smooth words like a detective spotting cracks inside an alibi!',
    ],
    analogy:
      'The *story* is the pile of raw dated security-camera clips; the *plot* is the movie editor\'s razor-sharp cut choosing which clip opens the film, which angle hides the murderer\'s glove, and whose whispered voice narrates over the music.',
    workedExample: {
      title: 'Separating "who speaks" from "who sees" (focalization)',
      setup:
        'A novel uses third-person pronouns (*"he walked down the alley"*), yet knows **only** one nervous boy\'s sights, smells, and frantic guesses—never revealing what waits behind the closed door.',
      steps: [
        'Identify *Voice* (who narrates grammatically): third-person extradiegetic narrator (*"he"*), NOT *"I."*',
        'Identify *Focalization* (Gérard Genette—whose sensory window filters the room?): tight **internal focalization** anchored inside the boy\'s skull (*limited third-person*).',
        'Contrast *zero focalization* (omniscient god\'s-eye view leaping between minds) vs. *external focalization* (pure cold camera recording actions without anyone\'s thoughts).',
        'Notice the dramatic suspense payoff: strict focalization locks readers inside uncertainty right alongside the character.',
      ],
      result:
        'Never confuse pronouns (*"I"* vs. *"he"*) with access to truth—third-person *free indirect discourse* can slip slyly into a character\'s biased delusions with zero quotation marks!',
    },
    deepDive: [
      'Narratologists chart tension shapes across Aristotle\'s causal plot unity (*hamartia*, *peripeteia*, *anagnorisis*), Freytag\'s five-act arc, *in medias res* openings, and non-Western *kishōtenketsu* (four-part East Asian structure rotating around a surprising **twist** rather than mandatory heroic combat conflict!). Time manipulation splits across *order* (analepsis/flashback, prolepsis/flash-forward), *duration* (scene vs. summary vs. ellipsis vs. stretch), and *frequency* (telling once vs. repeating iteratively).',
      'Booth\'s taxonomy distinguishes unreliable reporting of *facts*, *judgments*, and *moral evaluations*—demonstrating why literary irony thrives inside the gap between a narrator\'s confident voice and the *implied author\'s* silently placed clues.',
    ],
    commonPitfall:
      'Confusing the **author** personally with a **fictional narrator**—assuming a novelist personally endorses every twisted opinion uttered by a deeply flawed first-person protagonist destroys irony and nuance.',
    frontier:
      'Mapping branching interactive fiction, environmental video-game storytelling, and non-linear serialized media where audiences co-assemble plots across platforms.',
  },
  'lit-13': {
    fromScratch: [
      'Unlike a novel built purely to be read alone on a couch, a *play* is a **live blueprint built for bodies breathing inside one shared room**. Playwrights communicate through *action, silence, props, and spoken subtext*—what characters fiercely **want** (*objectives*) versus what stops them (*obstacles*), never just speeches explaining feelings flatly.',
      'Classical *tragedy* confronts irreversible ruin born from moral collision, fatal blind spots, or implacable fate—evoking empathy and awe (*catharsis*). *Comedy* isn\'t just silly jokes; it punctures rigid pride, exposes hypocrisy, and usually restores fractured communities (often ending in feasts, weddings, or humble reconciliation).',
    ],
    analogy:
      'Reading a play script silently on paper is like reading a piano score without hitting a single key: half its truth lives inside timing, slamming doors, awkward eye contact, and the temperature of the audience leaning forward.',
    workedExample: {
      title: 'Separating dialogue from dramatic subtext in a 2-line kitchen scene',
      setup:
        'A spouse sets down two coffee mugs and quietly says: *"You left the garage light on again."* Partner answers: *"And you never returned my brother\'s call."*',
      steps: [
        'Surface text: electricity waste and a missed phone call.',
        'Playable *subtext* (what each wants beneath the words): "I feel alone carrying invisible chores" vs. "I feel neglected by you prioritizing others."',
        'Stagecraft amplification: lighting, spatial distance across the table, pacing pause before picking up the mug turn trivial words electric.',
        'Dramatic irony layer: if the audience already knows the spouse stayed up packing a divorce bag, every mundane prop turns heartbreaking.',
      ],
      result:
        'Great drama hides volcanic human stakes right underneath ordinary everyday language—letting actors *play the action*, not declare the theme.',
    },
    deepDive: [
      'Dramaturgy spans radically distinct global stage traditions: ancient Greek amphitheaters pairing masked heroes with civic *Chorus* judgment; Shakespearean thrust stages bridging direct soliloquies straight into lit groundlings; Japanese *Noh* (meditative masked ritual beauty, *yūgen*) and *Kabuki*; Indian *Nāṭyaśāstra* coding stylized gesture (*mudrā*) and emotional savoring (*rasa*); and Bertolt Brecht\'s *epic theater* deploying *Verfremdungseffekt* (deliberately breaking illusion so audiences think critically about unjust social systems rather than weeping passively!).',
      'Modern realism (Ibsen, Chekhov) shifted tragedy straight from noble kings into cramped middle-class parlors where unwritten social conventions suffocate quietly, while Theater of the Absurd (Beckett\'s *Waiting for Godot*) stripped away comforting plot resolutions to dramatize stubborn endurance.',
    ],
    commonPitfall:
      'Misreading Aristotle\'s *hamartia* as merely a cartoonish "character flaw" (like "greedy")—in Greek drama it literally means *missing the mark / catastrophic error in judgment* committed often by genuinely noble figures caught between clashing duties.',
    frontier:
      'Hybridizing live site-specific immersive theater and real-time motion/projection stagecraft while protecting the irreplaceable shared risk of live human performance.',
  },
  'lit-09': {
    fromScratch: [
      'Why do ten thoughtful readers finish the same great novel and uncover wildly different layers? *Literary theory* gives you structured interpretive lenses—just like putting on different scientific filters over a telescope. *Formalism / New Criticism* zooms straight inside the words alone (imagery, irony, paradox, tension), ignoring the author\'s biography.',
      'Other lenses zoom *out*: *Historicist & Marxist* critics ask how class, empire, and printing markets shaped the book; *Feminist & Queer* critics expose gender norms and silenced voices; *Reader-Response* tracks how **your own expectations** complete the text; and *Hermeneutics* asks the fundamental art of interpretation itself (*the hermeneutic circle*: you understand a single puzzling line only through the whole book—and the whole book only through its lines!).',
    ],
    analogy:
      'Think of a great classic book like a cut diamond spinning on a table: turning it toward formalism, history, psychology, or postcolonial critique each flashes a real facet already carved inside the stone—no single angle captures all of it.',
    workedExample: {
      title: 'Reading Mary Shelley\'s *Frankenstein* across four interpretive lenses',
      setup:
        'A brilliant young scientist builds a sentient Creature from corpses, recoils in horror, abandons him, and triggers mutual tragedy.',
      steps: [
        'Formalist lens: mirror-frame structure (Walton $\\to$ Frankenstein $\\to$ Creature) forces readers to judge identical ambition and isolation across nested voices.',
        'Feminist lens: explores male usurpation of birth/creation alongside passive domestic women silenced or sacrificed by unchecked ego.',
        'Historicist / Science lens: reflects early-1800s electricity/galvanism shocks, Industrial-Revolution fears, and Romantic sublime nature.',
        'Postcolonial / Ethics lens: focuses on the articulate, literate Creature systematically dehumanized solely by appearance—asking who the *real* monster is.',
      ],
      result:
        'Strong criticism never forces random fan-fiction onto a text: every lens must stay **tethered to verifiable textual evidence**—quotations, structure, and gaps.',
    },
    deepDive: [
      'Wimsatt and Beardsley\'s *Intentional Fallacy* warned against reducing a poem strictly to "what the author claimed in an interview," while *Affective Fallacy* cautioned against confusing quality with raw tear-jerking pulse. Post-structuralism (*deconstruction*, Derrida) hunted internal *aporias*—moments where a text quietly undermines its own declared hierarchy—while *Postcolonial theory* (Said\'s *Orientalism*, Spivak\'s *"Can the Subaltern Speak?"*, Bhabha\'s *hybridity*) exposed how colonial canons invented exotic "Others" to justify rule.',
      'Recent debates contrast *suspicious / symptomatic reading* (excavating hidden ideologies repressed beneath the surface—Ricoeur\'s *hermeneutics of suspicion*) against *surface / reparative reading* (Sedgwick, Best & Marcus—attending generously to craft, pleasure, and visible structures right in front of us).',
    ],
    commonPitfall:
      'Claiming "every interpretation is equally valid!"—wildly wrong interpretations *contradict actual lines on the page*; plural interpretations thrive inside *genuine ambiguity*, never lazy misreading.',
    frontier:
      'Integrating *distant reading* (computational corpus analysis scanning 50,000 novels for plot and lexical shifts) alongside slow, attentive close reading.',
  },
  'lit-10': {
    fromScratch: [
      'World literature did **not** start in Europe with Shakespeare or Homer alone. Humanity\'s oldest surviving epic—*Gilgamesh* (Mesopotamia, ~2100 BCE)—already wrestled with friendship, grief, flood myths, and mortal limits centuries before Greece had an alphabet. Alongside it stand South Asia\'s towering *Mahābhārata* and *Rāmāyaṇa*, China\'s lyrical *Book of Songs* (*Shijing*) and Tang poetry (Li Bai, Du Fu), Japan\'s *Tale of Genji* (often hailed as the world\'s first great psychological novel, authored by Murasaki Shikibu around 1010 CE!), and West Africa\'s oral epic *Sundiata*.',
      'What binds classical and medieval masterpieces across continents is *oral-to-written transition* and shared human obsessions: exile, honor, duty versus heart, cosmic justice, love tested by time, and how tiny mortal lives leave songs that outlive stone empires.',
    ],
    analogy:
      'Reading only one continent\'s ancient books is like visiting one single room inside the world\'s oldest library and convincing yourself the other ninety-nine wings are empty.',
    workedExample: {
      title: 'Tracing a shared structural theme across two distant medieval epics',
      setup:
        'Compare Dante\'s *Divine Comedy* (Italy, ~1320) alongside Attar\'s *Conference of the Birds* (Persia, 1177) or Ibn al-Ma\'arri\'s *Epistle of Forgiveness*.',
      steps: [
        'Spot the shared *journey/quest frame*: travelers cross structured cosmic stages representing moral states, blind attachments, and awakening.',
        'Note local cosmology & language: Dante fuses Christian theology with Virgil and sharp Tuscan street politics; Attar builds Sufi allegory where thirty weary birds discover **they themselves** (*si murgh* = "thirty birds") *are* the mythic Simorgh they sought!',
        'Compare audience & circulation: manuscript networks carried stories along Silk Road caravans and Mediterranean courts—cross-fertilizing frames like *Panchatantra* $\\to$ *Kalila wa Dimna* $\\to$ Aesop/European fables!',
      ],
      result:
        'Global literature reveals deep shared human architecture *plus* irreplaceable local textures shaped by language, religion, and empire.',
    },
    deepDive: [
      'Parry–Lord *oral-formulaic theory* cracked how bards recited 15,000-line epics (*Iliad, Odyssey*, South Slavic songs, *Manas*, *Sundiata*) without writing: they didn\'t memorize verbatim scripts, they **improvised fluidly inside meter** using modular stock epithets (*"rosy-fingered dawn"*) and repeatable scene blueprints. Translation studies cautions that every classic crossing languages loses sonic rhythm, punning, and cultural resonance—making comparing multiple translations vital rather than mistaking one smooth English prose rendering for the original music.',
      'Canonical formation itself is historical: what survived on shelves reflects climate (dry Egyptian sands vs. humid rainforests), library fires, royal patronage, and who was permitted literacy—explaining why women poets like Sappho, Enheduanna (earliest named author in history!), Li Qingzhao, and Mirabai shine brilliantly against huge archival odds.',
    ],
    commonPitfall:
      'Expecting ancient epics to obey snappy modern movie pacing or neatly "likable" protagonists—honoring older works means stepping temporarily inside different concepts of fate, hospitality, honor, and repetition.',
    frontier:
      'Translating and restoring under-studied pre-modern Ethiopian, Tibetan, Swahili, Tamil, and Indigenous Mesoamerican literary corpora into widely accessible dual-language editions.',
  },
  'lit-11': {
    fromScratch: [
      'As printing presses, railways, empires, and anti-colonial awakenings collided over the last two centuries, fiction exploded globally. *Realism* painted honest portraits of ordinary shops, marriages, and money troubles (Tolstoy, Flaubert, Balzac, George Eliot). *Modernism* (Woolf, Joyce, Kafka, Lu Xun, Borges) shattered neat linear clocks to capture fragmented, anxious urban minds via *stream of consciousness* and sharp irony.',
      'After World War II, *Postcolonial and World Literature* writers across Africa, Asia, the Caribbean, and Latin America (Achebe, Ngũgĩ, García Márquez, Morrison, Rushdie, Pamuk) reclaimed the pen from colonial narrators—"writing back" to examine shattered languages, exile, memory, and **magical realism** (treating wondrous impossible events casually right beside brutal everyday politics).',
    ],
    analogy:
      'If a classic realist novel looks like a sharp windowpane showing a street clearly, a modernist novel shatters that window slightly so you notice the glass itself reflecting *who* is squinting through it.',
    workedExample: {
      title: 'Why Achebe\'s *Things Fall Apart* replies directly to colonial fiction',
      setup:
        'Earlier European novels (like Conrad\'s *Heart of Darkness*) depicted Africa largely as a silent, nameless backdrop for European anxiety.',
      steps: [
        'Flip the center of gravity: open directly inside a nuanced, self-governing Igbo village filled with proverbs, courts, farming cycles, family pride, and flaws.',
        'Refuse saintly caricature: protagonist Okonkwo is genuinely tragic—strong, wounded, stubborn, and doomed by both rigid pride *and* violent imperial disruption.',
        'Bending the colonizer\'s tongue: Achebe weaves Igbo proverbs, rhythms, and untranslated textures inside English—making English carry African cosmology.',
        'Compare the *ironic ending*: after centuries of rich life, the British District Commissioner reduces Okonkwo\'s entire tragedy to one dismissive paragraph inside a future book!',
      ],
      result:
        'Comparative postcolonial literature exposes **who owns the framing lens**—turning silent subjects into complex tragic agents.',
    },
    deepDive: [
      'Postmodernism (Pynchon, Calvino, Borges, Cortázar) amplifies *metafiction*, irony, unreliable archives, and playful boundary-breaking between "high art" and pulp genres. Comparative world-literature theory debates Pascale Casanova\'s unequal *World Republic of Letters* and David Damrosch\'s circulation definition ("literature that gains in translation") against sharp warnings (Apter, Mufti) against flattening stubborn untranslatable local nuance into bland global "airport English."',
      'Key formal shifts mirror historical rupture: *stream of consciousness* tracks pre-verbal sensory drift (inspired by Bergson\'s subjective *durée* and William James); *Afrofuturism, Indigenous futurisms, and speculative fiction* re-imagine technological futures beyond narrow Western assumptions.',
    ],
    commonPitfall:
      'Flattening rich *magical realism* (García Márquez, Rushdie) into generic escapist fantasy—its impossible wonders sit intentionally wired to concrete historical massacres, dictatorships, and collective memory.',
    frontier:
      'Reading climate fiction (*cli-fi*), multilingual diaspora novels, and cross-border web serialization reshaped by algorithmic distribution.',
  },
  'lit-12': {
    fromScratch: [
      'Mass communication studies how a single message reaches millions at once—from movable-type pamphlets and newspapers to radio, television, and algorithmic smartphone feeds. Marshall McLuhan captured the hidden shift in five unforgettable words: **"the medium is the message."** Television didn\'t just broadcast old radio speeches with pictures; it *rewired* politics toward close-up emotion, appearance, and 15-second soundbites!',
      'Serious *journalism* earns public trust not by claiming reporters are robots with zero personal views, but through a disciplined **method of verification**: multiple independent sources, primary documents, right-of-reply fairness, clear separation between *news reporting* and *opinion*, and loud, honest corrections whenever an error slips through.',
    ],
    analogy:
      'An algorithmic social feed is **not** a neutral town-square bulletin board—it is a breathless newspaper editor optimizing second-by-second **outrage and watch time** instead of calm accuracy.',
    workedExample: {
      title: 'Running lateral reading (fact-checking) on an alarming viral claim in 60 seconds',
      setup:
        'A sleek, polished website called "GlobalHealthReview.org" posts a dramatic chart claiming a common vaccine ingredient doubled heart disease.',
      steps: [
        'Skip *vertical reading* (judging trustworthiness purely by shiny fonts, ".org" suffix, or long footnotes *inside* that single tab!).',
        'Open **three new tabs immediately (*lateral reading*)**: search the site name, its author, and its funding board outside its own walls.',
        'Trace the source *upstream*: click straight to the cited study—did the authors actually show causation, or did the blog flip relative risk/correlation?',
        'Check independent consensus: cross-verify across reputable wire services, public-health agencies, and domain scientists.',
      ],
      result:
        'Stanford studies show professional fact-checkers *leave* an unfamiliar site within 10 seconds to read what the wider world says *about* it—beating even PhD professors who stayed trapped inside the shiny design!',
    },
    deepDive: [
      'Communication theory outgrew the naive "hypodermic needle" model (audiences blindly absorbing propaganda identically) toward *two-step flow* (opinion leaders filtering media locally), *agenda-setting* (media excels not at telling people *what* to think, yet powerfully shapes *what issues people think about*), *framing* (highlighting selected aspects to suggest causes/remedies), and *uses-and-gratifications* (active audiences picking media for identity, mood, and belonging).',
      'Economically, collapsing local newspaper ad revenue (migrated to digital ad duopolies) created *news deserts* directly correlated in empirical studies with lower local voter turnout and higher municipal borrowing costs—while *engagement-ranked algorithms* reward high-arousal moral outrage (Brady et al.) and blur boundaries between verified reporting, sponsored content, and synthetic disinformation.',
    ],
    commonPitfall:
      'Falling into *both-sides false balance*—giving equal dramatic airtime to overwhelming scientific consensus and a tiny fringe lobby makes viewers falsely think the facts are a 50–50 toss-up.',
    frontier:
      'Rebuilding cryptographically verifiable media provenance (watermarking/signing authentic capture), sustainable local investigative funding, and digital media literacy at scale.',
  },
};
