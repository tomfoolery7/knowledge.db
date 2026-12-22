import type { ChapterGuideMap } from '../depthHelper';

export const ARTS_GUIDES: ChapterGuideMap = {
  'art-01': {
    fromScratch: [
      'Before a painting depicts a horse or a poster sells a concert, it talks silently through pure *elements of form*: line, shape, value (light vs. dark), texture, and **negative space** (the empty background wrapped around objects). Beginners obsess over filling every inch of paper; masters sculpt the *emptiness* itself—because quiet breathing room is what lets the eye lock onto the subject effortlessly!',
      '*Composition* arranges those elements to steer where a viewer\'s eyes land first, travel next, and rest. Simple classic ratios—like the **Rule of Thirds** (placing focal weight near the four intersecting lines of a $3\\times3$ grid) or balanced *asymmetrical equilibrium* (one small dark stone balancing a wide pale field)—create calm clarity or electric tension.',
    ],
    analogy:
      'Negative space in visual art works identically to **silence** in music: without rests between notes, a melody collapses into an exhausting wall of noise.',
    workedExample: {
      title: 'Fixing a cluttered poster layout with figure–ground and hierarchy',
      setup:
        'A community jazz-night poster uses five loud fonts, fills every corner with clip-art saxophones, and makes the date the same tiny size as the sponsor disclaimer.',
      steps: [
        'Run the *squint test*: blur your eyes—if every shape merges into even gray soup, contrast and hierarchy have failed!',
        'Cut noise ruthlessly: reserve 40–50% calm negative space so the single dominant focal point hits immediately from across the street.',
        'Lock 3 visual tiers: (1) event name/silhouette biggest, (2) date & venue medium, (3) ticket details crisp small.',
        'Check directional leading lines: angle the main graphic subtly inward so the eye sweeps straight into the date instead of drifting off the page corner.',
      ],
      result:
        'Strong composition turns visual chaos into an effortless three-step guided tour executed inside half a second.',
    },
    deepDive: [
      'Rudolf Arnheim\'s *perceptual force* framework treats compositions as dynamic fields of visual weight driven by size, contrast, isolation, warmth, and proximity to edges/center. Classical geometric armatures (*Golden Ratio* $\\phi \\approx 1.618$, *root-2* DIN rectangles, Renaissance triangular pyramids, Japanese *Ma* negative-space aesthetics and *asymmetric wabi-sabi*) offer structured scaffolds—never rigid infallible beauty equations (empirical aesthetics finds wide contextual preference shifts).',
      'Line quality carries expressive physiology: crisp horizontals signal calm horizon gravity; verticals signal soaring stature; diagonals trigger instability and kinetic speed; organic contours evoke touch and growth. Notice *implied line* (a portrait\'s gaze direction) pulls viewer attention even faster than literal drawn arrows.',
    ],
    commonPitfall:
      'Relying on shiny decorative details before locking *values* (light-vs-dark structure)—if a drawing fails as a tiny postage-stamp grayscale thumbnail, spending forty hours polishing eyelashes will never rescue it.',
    frontier:
      'Comparing human gaze-tracking attention maps across generative visual layouts, minimalist interfaces, and cross-cultural reading-direction habits (left-to-right vs. right-to-left).',
  },
  'art-02': {
    fromScratch: [
      'What makes a flat sheet of canvas look convincingly like glowing sunlight hitting a curved apple floating in deep air? Two illusions working together: **value/light** (how bright versus dark a surface faces a light source) and **perspective** (parallel railroad tracks pinching toward a *vanishing point* on the horizon, shrinking distant trees).',
      'Notice the golden rule painters learn early: **value does all the structural heavy lifting; color gets all the credit!** Turn any masterpiece black-and-white and the illusion of depth survives cleanly—because *color* shifts mood, temperature (warm yellows/reds advancing vs. cool blues/violets receding), and *simultaneous contrast* (a medium gray patch looks pale beside pure black and dark beside pure white!).',
    ],
    analogy:
      'Value is the solid stone skeleton sculpting a 3D statue; hue (color name) is simply the colored lantern you shine softly across its finished surface.',
    workedExample: {
      title: 'Why a "white" shirt in deep shadow looks darker than a "dark" jacket in sunlight',
      setup:
        'A painter stands outdoors sketching a friend wearing a crisp white T-shirt under a thick oak shadow beside a black coat catching blazing noon sun.',
      steps: [
        'Break *local-color bias* (the brain shouting "shirts are white, paint it pure white!").',
        'Hold up a neutral value strip or squint: direct-sunlit black fabric reflects surprisingly *brighter* photons than deep-shaded white cotton.',
        'Paint accurate *light-vs-shadow families*: keep ALL lit values grouped cleanly above shaded values with soft bounced ambient fill (*sky light*) coloring shadows slightly cool blue.',
        'Add *atmospheric (aerial) perspective* to distant hills: lower contrast, soften edges, shift gently cooler/hazier.',
      ],
      result:
        'Believable light comes from painting *relationships between brightness levels* rather than naming objects blindly from memory.',
    },
    deepDive: [
      'Color separates along three independent physical/perceptual coordinates: *hue* (dominant wavelength/angle), *value/lightness* (luminance), and *chroma/saturation* (purity vs. grayness). Crucially, *additive* light mixing (RGB screens summing to white) differs fundamentally from *subtractive* pigment mixing (CMY/RYB paints absorbing wavelengths toward dark mud)—explaining why Impressionists placed tiny pure dots side by side (*optical mixing*) instead of dulling pigments on the palette!',
      'Linear perspective (codified by Brunelleschi and Alberti, ~1420) projects 3D rays onto a single fixed viewer plane (*one-, two-, and three-point*), contrasting deliberately with non-Euclidean space across Chinese *scrolling multi-point landscape perspective*, Byzantine *reverse perspective* (opening outward toward the viewer!), and Cubist simultaneous viewpoints.',
    ],
    commonPitfall:
      'Shading bright yellow or red by blindly dumping black paint into it—black kills chroma and turns shadows muddy green-gray; shift shadows *cooler and slightly desaturated* with complementary tones instead.',
    frontier:
      'Physically based rendering (path-tracing subsurface skin scatter, spectral dispersion) alongside perceptual color spaces (OKLCH/CIELAB) improving display fidelity and accessibility.',
  },
  'art-03': {
    fromScratch: [
      'Global art history from prehistoric cave paintings through the Renaissance is **never** a single straight march toward "better realism." Early artists drew *what mattered most* symbolically—making Egyptian pharaohs gigantic beside tiny servants (*hierarchic scale*), flattening medieval icons onto glowing gold leaf to signal timeless sacred eternity, and carving monumental bronze Benin plaques and Olmec stone heads to project ancestral power.',
      'Between roughly 1400 and 1600, Italy\'s *Renaissance* ("rebirth") fused rediscovered classical anatomy and linear perspective with rich oil-glazing innovations brought from Flanders (van Eyck)—turning painting into mathematical windows on three-dimensional human drama (Leonardo, Michelangelo, Raphael), while simultaneous golden ages flourished across Ming China, Timurid/Safavid Persia, Mughal India, and Benin.',
    ],
    analogy:
      'Judging an ancient glowing Byzantine gold mosaic as "bad because it looks flat" makes as little sense as criticizing a London subway map for failing to show tree shadows—it was engineered to map heaven, not photograph a courtyard.',
    workedExample: {
      title: 'Reading a Renaissance vs. Medieval painting side by side in four cues',
      setup:
        'Place a 1280 gold-ground panel beside a 1505 High Renaissance oil painting showing the exact same subject.',
      steps: [
        'Space: flat timeless gold void $\\to$ continuous receding landscape obeying one-point perspective and hazy atmospheric blue.',
        'Light: uniform divine glow casting no shadow $\\to$ single directional light molding rounded *chiaroscuro* volume and grounded cast shadows.',
        'Bodies: symbolic robes hiding anatomy $\\to$ classical *contrapposto* weight shift resting realistically on bone and muscle.',
        'Patron & status: anonymous workshop craftsperson serving church/guild $\\to$ famous signed intellectual genius (*uomo universale*) competing for civic/princely prestige.',
      ],
      result:
        'Style shifts reveal deep changes in worldview, trade pigments (Afghan ultramarine lapis lazuli!), science, and who paid the workshop bills.',
    },
    deepDive: [
      'Global synchronous peaks defy Eurocentric chronology: Han/Tang/Song ink-wash *shan shui* landscapes achieved sublime atmospheric minimalism centuries before Western landscape painting gained independent status; Islamic *aniconic* geometric *girih* tilings discovered quasi-crystalline mathematical symmetries five centuries before Penrose tiles; West African *lost-wax bronze* casting (Ife, Benin) rivaled any European foundry.',
      'Material art history reminds us pigments themselves map world empires—lapis lazuli mined exclusively in Badakhshan (Afghanistan), carmine cochineal insects traded across Aztec/Spanish fleets, and precious silver binding manuscripts across Silk Road monasteries.',
    ],
    commonPitfall:
      'Treating photographic realism as the automatic peak of art history—naturalism was one specific, brief historical choice serving Renaissance optics and patronage, never a universal grading rubric.',
    frontier:
      'Applying multispectral X-ray fluorescence and pigment tomography to uncover painted underdrawings, lost polychromy on classical marbles, and forged provenance chains.',
  },
  'art-04': {
    fromScratch: [
      'Once affordable cameras arrived in the 1830s, painters asked a thrilling question: *"If a lens captures exact likeness in half a second, what is painting still **for**?"* Modern art exploded outward by freeing color, emotion, geometry, and raw concept from strict mirror-copying—from Impressionist light flecks and Van Gogh\'s swirling emotion to Cubism fracturing time and Abstract Expressionism pouring raw physical energy onto canvas.',
      'Then Marcel Duchamp flipped everything upside down in 1917 by signing an ordinary porcelain urinal (*Fountain*) and submitting it to an exhibit—sparking **Contemporary Art**, where *the idea, social context, and question provoked* matter just as much as manual brush skill! Meanwhile, non-Western artists across Japan (*ukiyo-e* woodblock prints!), Africa, India, and Latin America actively inspired—and challenged—Western modernisms.',
    ],
    analogy:
      'Photography did to painting what recording studios did to live concerts: once exact copying became cheap, artists leaped sideways into wild jazz, electronic distortion, and pure abstract rhythm.',
    workedExample: {
      title: 'How to actually look at a confusing abstract or conceptual piece',
      setup:
        'You stand in front of a giant minimalist canvas painted solid blue—or a conceptual pile of wrapped candies—and think *"My kid could do that!"*',
      steps: [
        'Pause instant dismissal and ask *three quiet questions*: (1) What physical sensation hits my eyes/body standing up close? (texture, sheer scale, glowing edge, silence).',
        '(2) What **problem or conversation** in art history was it replying to? (e.g., Mondrian distilling war-torn chaos to pure calm harmony; Felix Gonzalez-Torres\'s diminishing candy pile literally enacting AIDS loss as guests take pieces away!).',
        '(3) What *choices* did the artist reject to land right here?',
        'Notice: you still have zero obligation to *like* every piece—curiosity replaces knee-jerk confusion with honest judgment!',
      ],
      result:
        'Contemporary art rewards trading *"Is this hard to copy?"* for *"What tension, experience, or question does placing this right here wake up?"*',
    },
    deepDive: [
      'Modernism\'s trajectory reflects fierce dialogue with non-Western aesthetics (*Japonisme* inspiring Monet, Degas, Cassatt; African Fang/Dan masks reshaping Picasso and Matisse—complexly entangled with colonial collecting), while postcolonial contemporary artists (El Anatsui\'s gleaming recycled bottle-cap tapestries, Kara Walker\'s silhouettes, Ai Weiwei\'s historical iconoclasm, Yayoi Kusama\'s infinity nets) directly interrogate global markets, memory, and power.',
      'Clement Greenberg championed medium specificity (flat canvas celebrating flatness), shattered swiftly by Pop Art (Warhol, Lichtenstein), Minimalism, Land Art (Smithson\'s *Spiral Jetty*), Feminist Performance (Abramović), and Institutional Critique dismantling neat museum white-cube neutrality.',
    ],
    commonPitfall:
      'Assuming modern abstract masters "couldn\'t draw properly"—virtually all trailblazers (Picasso, Kandinsky, Mondrian, Rothko) mastered rigorous classical anatomy and perspective first before deliberately stripping it back.',
    frontier:
      'Decolonizing museum provenance and restitution debates while integrating site-specific ecological, participatory, and synthetic media practices.',
  },
  'art-13': {
    fromScratch: [
      '*Photography* literally means "drawing with light"—a physical dance between *aperture* (lens opening size controlling background blur / depth of field), *shutter speed* (duration freezing a hummingbird or blurring traffic trails), and *ISO* (sensor sensitivity). *Sculpture* escapes flat rectangle frames entirely into real **3D mass, gravity, shadow, and walk-around time**—forcing you to move your feet to discover the piece!',
      '*Digital and new media art* treats code, live sensors, screens, projection mapping, internet networks, and algorithms directly as artistic paint—making works interactive, infinitely copyable, responsive to viewers, and deeply aware of how software reshapes everyday perception.',
    ],
    analogy:
      'A painter builds a window; a photographer selects an exact slice of time with a blade; a sculptor builds a real physical body sharing gravity inside your room; a new-media artist wires the room itself to react when you breathe.',
    workedExample: {
      title: 'Balancing the Photography Exposure Triangle for two opposite scenes',
      setup:
        'You hold a manual camera shooting (A) a sprinter crossing a sunny finish line vs. (B) a glowing rainy night alley.',
      steps: [
        'Scene A (freeze crisp motion): choose *fast shutter* ($1/2000\\,\\text{s}$), low *ISO 100* (clean grainless file), moderate *aperture* ($f/4$–$f/5.6$ so runner stays razor-sharp).',
        'Scene B (low light, glowing mood): slow *shutter* ($1/30\\,\\text{s}$ handheld or $2\\,\\text{s}$ on tripod turning cars into light ribbons!), wide *aperture* ($f/1.8$ gulping huge light + dreamy soft background bokeh), bump *ISO* cautiously.',
        'Watch the *one tradeoff* per dial: faster shutter = darker; wider aperture = shallower sharp zone; higher ISO = noisier grain.',
        'Notice Roland Barthes\'s *studium* (informative surface) vs. *punctum* (tiny accidental detail inside a photograph that pierces straight to the gut).',
      ],
      result:
        'Technical mastery of aperture, shutter, and ISO disappears smoothly once it serves *emotional timing and decisive framing*.',
    },
    deepDive: [
      'Sculpture separates *additive* modeling/assemblage (clay, bronze casting, welded steel), *subtractive* carving (marble/wood chipping away excess), *kinetic* motion (Calder mobiles), and *installation* transforming entire architectural envelopes (James Turrell sculpting pure perceptual light inside rooms). Rosalind Krauss mapped sculpture\'s *"expanded field"* blurring boundaries between architecture, landscape, and monument.',
      'New media theory confronts Walter Benjamin\'s *"aura"* in the age of mechanical—and now algorithmic—reproducibility: creative coding (Processing, shaders), glitch aesthetics, bio-art, AR/VR spatial storytelling, and AI-assisted co-creation raise urgent questions over authorship, training-data ethics, and archival *bit-rot* (preserving fragile digital artworks whose operating systems die every decade!).',
    ],
    commonPitfall:
      'Confusing expensive camera bodies or software render resolution with artistic vision—a sharp emotional snapshot caught at the exact right fraction of a second outperforms a sterile 100-megapixel postcard every time.',
    frontier:
      'Conserving fragile interactive code-based art across obsolete hardware alongside ethical, transparent creative workflows in generative visual media.',
  },
  'art-05': {
    fromScratch: [
      'Music is organized sound unfolding inside **time**, woven from three core threads: *rhythm* (when sounds hit and rest), *melody* (a horizontal single line of pitches you can hum), and *harmony* (vertical stacked chords giving melodies warm home ground or restless tension).',
      'What makes a pitch sound "cleanly consonant" with another? Pure **simple math ratios**! Double a string\'s vibration speed ($2:1$) and your ear locks onto the **octave** (same note name, higher!). Triple it ($3:2$) and you get the blazing stable **perfect fifth**—anchor of the *Circle of Fifths*, the magical clock-face connecting all twelve major and minor keys smoothly.',
    ],
    analogy:
      'Harmony acts like emotional gravity inside music: a *tonic* chord feels like sitting calmly on your home couch; moving to the *dominant* ($V^7$) feels like leaning out over a cliff—your ear practically begs to drop back **home** (*resolution*!).',
    workedExample: {
      title: 'Building the iconic pop/classical tension-and-release loop (`I–V–vi–IV` or `ii–V–I`)',
      setup:
        'Pick key of **C major** (all white piano keys: C–D–E–F–G–A–B). Build simple three-note triads stacking every other key.',
      steps: [
        '**`I` (C–E–G)**: stable home base (*tonic*)—total rest.',
        '**`IV` (F–A–C)**: gentle lift stepping away from home (*subdominant*).',
        '**`V` (G–B–D)** (or **`V7`**, adding **F**): creates a fierce hidden clash (*tritone* between B and F!). B pulls half a step UP to C; F pulls half a step DOWN to E!',
        '**Resolve back to `I` (C–E–G)**: the tritone snaps effortlessly shut into warmth—your nervous system relaxes instantly (*cadence*).',
      ],
      result:
        'Nearly all gripping music—from Bach fugues to jazz ballads to pop choruses—works by delaying, teasing, or granting that exact magnetic pull from tension back to home.',
    },
    deepDive: [
      'Acoustically, the *harmonic series* ($f, 2f, 3f, 4f\\dots$) explains *timbre* (why a flute and violin playing identical pitch A440 sound unmistakably different—distinct overtone amplitudes!) and the *Pythagorean comma* forcing *12-tone equal temperament* (tuning every semitone ratio to $2^{1/12} \\approx 1.05946$ so instruments modulate cleanly into any key at the cost of microscopically impure fifths and thirds!).',
      'Counterpoint (species rules, Bach\'s fugues) weaves multiple *independent* melodies horizontally without parallel fifths flattening voices, whereas global pitch systems stretch far past Western major/minor: Indian *raga* (microtonal *shruti* ornamentations tied to mood/time inside cyclic *tala* rhythms), Arabic *maqam* (quarter-tones!), Indonesian *gamelan* (*slendro/pelog* shimmering inharmonic bronze), and West African polyrhythm layering `3-against-2` interlocking timelines.',
    ],
    commonPitfall:
      'Thinking music theory is a rigid cage of "illegal chords" forbidding creativity—theory is a **descriptive map** explaining *why* a move sounded surprising, haunting, or triumphant so you can borrow it intentionally.',
    frontier:
      'Psychoacoustic modeling of cross-cultural consonance/groove, microtonal digital controllers, and human–AI interactive musical improvisation.',
  },
  'art-06': {
    fromScratch: [
      'Even without memorizing Italian words, your ears instantly grasp *musical form*—the architectural roadmap telling listeners *"here\'s the memorable idea, here\'s the detour, and oh—here it comes back home transformed!"* Everyday songs use *verse–chorus* form; classical movements use *binary (`A–B`)*, *ternary (`A–B–A`)*, *theme and variations*, and *sonata form* (like a mini-novel: introduce two rival musical themes, let them fight inside a stormy middle *development*, then reconcile them in one shared home key!).',
      '*Orchestration* paints with sound colors—blending airy strings, punchy brass, woody reeds, and crisp percussion so each instrument occupies its own clear frequency lane without muddy pileups.',
    ],
    analogy:
      'Form is the blueprint of a storytelling arc: pure repetition without contrast turns boring like beige wallpaper, while endless brand-new ideas without return feel like wandering lost without a map.',
    workedExample: {
      title: 'Listening actively to a symphony\'s Sonata Form in 3 landmark stops',
      setup:
        'Put on Mozart\'s Symphony No. 40 or Beethoven\'s Fifth (first movement). How do you follow 8 minutes effortlessly without a printed score?',
      steps: [
        '1. *Exposition*: listen for Character A (energetic, punchy, home key) followed by Character B (lyrical, softer, rival key). Often repeated once so your memory locks both themes in!',
        '2. *Development*: watch the floor give way—themes splinter into tiny fragments, leap rapidly across dark minor keys, and build fierce brass tension.',
        '3. *Recapitulation*: huge emotional sigh of relief when Character A crashes back *home*—followed by Character B, now **peacefully anchored in the home key too**!',
        '4. *Coda*: crisp final exclamation sealing the movement.',
      ],
      result:
        'Hearing *memory and contrast* turns intimidating 30-minute works into gripping wordless drama you can surf in real time.',
    },
    deepDive: [
      'Historical listening habits transformed alongside *venues and technology*: medieval chant built around reverberant stone cathedrals (slow open fifths avoiding muddy echo), Baroque courts weaving dense harpsichord polyphony, Classical/Romantic concert halls birthing the massive dynamic range of symphonic orchestras and heroic individualism, 20th-century rupture (Stravinsky\'s asymmetrical rhythms, Schoenberg\'s 12-tone serialism, John Cage\'s *4\'33"* framing ambient room silence as music!), and postwar studio recording (*musique concrète*, multitracking, sampling) turning *the studio itself* into a creative instrument.',
      'Deep listening distinguishes *diegetic* vs. *non-diegetic* musical space, foreground/background *orchestral texture* (monophonic, homophonic, polyphonic, heterophonic), and acoustic psycho-geography across diverse concert, ritual, and headphone ecosystems.',
    ],
    commonPitfall:
      'Assuming "classical music" always meant hushed, stiff silence with polite coughing—18th-century audiences ate, chatted, cheered wild violin solos mid-movement, and demanded instant encores before 19th-century sacralized concert etiquette settled in.',
    frontier:
      'Exploring spatial audio acoustics (Ambisonics/object-based mixing) and understanding how ultra-compressed streaming loudness targets alter dynamic orchestration choices.',
  },
  'art-07': {
    fromScratch: [
      'Architecture is the one art form you cannot politely ignore—you walk inside it, sleep in it, and feel its echo on your skin every hour! Every building balances Vitruvius\'s ancient 2,000-year tripod: **firmness** (won\'t fall down under wind, snow, or earthquakes), **commodity** (actually works comfortably for human life), and **delight** (moves the spirit with light, proportion, and honesty).',
      'Look up and read **gravity** (*tectonic honesty*): thick stone walls sit heavy under *compression* (arches and domes redirecting weight smoothly outward and down), slender steel/cables excel under *tension* (soaring suspension bridges), and reinforced concrete pairs *both*—concrete crushed stone taking compression while buried steel rebar handles tension!',
    ],
    analogy:
      'Standing inside a soaring Gothic cathedral is standing right inside a frozen skeleton pushing thousands of tons of stone roof calmly down skinny ribs and flying buttresses into the ground—just to trade heavy dark walls for blazing colored glass.',
    workedExample: {
      title: 'Tracing how three historical roof systems solved gravity differently',
      setup:
        'You need a wide, open hall with zero cluttering columns blocking the middle of the floor.',
      steps: [
        '1. *Post-and-lintel* (Greek temples, Stonehenge): flat beam across two pillars. Weakness: stone snaps easily under *tension* at mid-span, forcing tight forest of columns!',
        '2. *Arch & Vault / Dome* (Roman Pantheon, Hagia Sophia): curved wedge stones squeeze strictly in *compression*, spanning gigantic open halls with heavy side walls or buttresses catching outward thrust.',
        '3. *Steel Truss & Cantilever* (modern airports, skyscrapers): triangles triangulate forces lightly across colossal spans—freeing glass curtain walls to carry zero roof weight!',
      ],
      result:
        'Every dramatic architectural leap unlocks simply because engineers discovered a cleaner path to guide gravity safely to bedrock.',
    },
    deepDive: [
      'Spatial experience relies on *compression and release* (walking through a low shadowed entry threshold straight into a soaring sunlit atrium—mastered by Frank Lloyd Wright and Baroque churches), *phenomenological materiality* (Peter Zumthor, Tadao Ando—raw board-formed concrete catching glancing afternoon light), and *vernacular climate intelligence* (Iranian *badgir* windcatchers, adobe thermal mass, Japanese seismic-flex timber joinery without nails!).',
      'Modernism\'s *"form follows function"* (Bauhaus, Le Corbusier, Mies van der Rohe) democratized clean daylight and industrial prefabrication—yet spawned sterile concrete oversights critiqued fiercely by Postmodernism (Venturi: *"less is a bore"*) and today\'s urgent *embodied-carbon* reckoning (concrete and steel production supply ~15% of global $\\text{CO}_2$, spurring mass-timber high-rises and adaptive reuse of existing shells!).',
    ],
    commonPitfall:
      'Judging great architecture strictly from glossy drone photographs with zero people in them—buildings only reveal truth at street level in rain, noon glare, winter wind, wheelchair access, and forty years of lived wear.',
    frontier:
      'Designing net-zero passive thermal shells, mass-timber engineered spans, and adaptive-reuse transformations of aging office towers into humane housing.',
  },
  'art-08': {
    fromScratch: [
      'Step outside one single building into the living room shared by everyone: *urban form, interior design, and environmental design*. Even spaces you barely notice—curb heights, hallway widths, warm corner lamps, sightlines into parks, materials under your shoes—silently tell your body whether to hurry nervously past or linger warmly with a stranger!',
      'Great designers balance *wayfinding* (can a sleepy newcomer navigate intuitively without staring at ten warning arrows?), *prospect–refuge* (cozy protected seating looking outward over bright life), and *biophilic warmth* (daylight, plants, timber, natural airflow calming nervous-system vigilance).',
    ],
    analogy:
      'An airport hallway designed poorly feels like a giant vending machine pushing stressed cattle between gates; a great civic square feels like an inviting living room without a roof.',
    workedExample: {
      title: 'Diagnosing why one city plaza thrives while an identical concrete plaza sits dead',
      setup:
        'Two sunny downtown plazas share nearly identical square footage and benches. Plaza A buzzes with readers, kids, and lunchers; Plaza B stays eerily empty.',
      steps: [
        'Check *edge activation* (William H. Whyte): Plaza A is ringed by ground-floor bakeries, open doors, and steps; Plaza B faces blank mirror-glass lobby walls.',
        'Check *seating choice*: Plaza A includes movable chairs (letting people nudge into sun/shade or pairs!) and warm ledge steps; Plaza B bolts stiff single concrete slabs facing wind.',
        'Check *scale & triangulation*: Plaza A centers a gentle fountain/tree canopy giving strangers an easy social anchor.',
        'Check *microclimate*: wind tunnels beside tall flat slabs ruin even lovely benches.',
      ],
      result:
        'Social life blossoms less from flashy sculptural icons than from humble edges, movable seats, human-scaled daylight, and gentle shade.',
    },
    deepDive: [
      'Kevin Lynch\'s cognitive mapping (*Image of the City*) distilled five urban legibility elements: *paths, edges, districts, nodes,* and *landmarks*. Environmental acoustics (reverberation times $RT_{60}$ separating vibrant cafés from painful echoing glass boxes), circadian lighting spectra (color temperature shifting smoothly across work/rest hours), and *universal design* (curb cuts, zero-threshold entries, clear contrast aiding strollers, elderly, blind, and wheelchair users simultaneously!) raise quality for **every** occupant.',
      'Critically, *defensible space* versus *hostile architecture* (spiked benches, harsh spotlights designed to repel unhoused sleepers) highlights the deep ethical stakes buried inside everyday benches and sidewalks.',
    ],
    commonPitfall:
      'Designing flashy interiors solely for Instagram photographs—glossy all-white hard surfaces create deafening acoustic echo, harsh glare, blinding heat gain, and sterile emotional exhaustion during real daily use.',
    frontier:
      'Reclaiming paved parking surfaces for cooling urban forests, acoustic sanctuary pockets, and climate-resilient civic cooling centers.',
  },
  'art-09': {
    fromScratch: [
      'Cinema fuses **every** previous art—photography, architecture, painting, theater, music, and literature—plus one magic superpower unique to film: **montage editing** (gluing two separate shots together inside time!).',
      'Watch the astonishing *Kuleshov Effect* (1920s Soviet film experiment): take one single blank, expressionless close-up of an actor\'s face and cut it next to (1) a steaming bowl of soup, (2) a little girl in a coffin, and (3) a woman lounging. Audiences raved about his "brilliant subtle acting"—hunger! grief! desire!—yet the **actor\'s face never changed a single pixel**! Meaning erupted purely inside the viewer\'s mind across the cut!',
    ],
    analogy:
      'In film, **mise-en-scène** (*everything placed inside the frame*—lighting, set, blocking, costume) paints each word; **cinematography** chooses the lens and heartbeat movement; **editing** acts like grammar weaving words into thrilling emotional syntax.',
    workedExample: {
      title: 'Reading a classic 3-shot visual storytelling sequence without one line of dialogue',
      setup:
        'A director wants audiences to feel quiet dread entering an apartment—no ominous monologue allowed.',
      steps: [
        '1. *Wide establishing shot* (deep focus, cold low-key lighting): doorway tiny inside dark hallway, isolating the character against heavy negative space.',
        '2. *Over-the-shoulder / push-in close-up*: slow dolly forward compressing lens depth, locking us beside their widening pupils.',
        '3. *Cut-away insert shot* (subtle *sound bridge*—faint dripping tap!): half-drunk warm coffee cup sitting on the table when nobody is supposed to be home.',
        'Bonus spatial clarity: obey the *180-degree rule* during conversations so left-and-right screen eye lines stay intuitively anchored.',
      ],
      result:
        '"Show, don\'t tell" works because human brains aggressively build causal suspense whenever visual clues sit half a second ahead of explanation.',
    },
    deepDive: [
      'Film theory divides historically between *realist* theorists (André Bazin: long deep-focus takes honoring continuous ambiguity of real space, e.g., Welles, Renoir, Kiarostami) and *formalist / montage* theorists (Eisenstein: colliding jagged opposing images to spark dialectical ideas straight inside the viewer\'s cortex!). Sound design drives half of perceived image quality—contrasting *diegetic* sound (heard by characters) against *non-diegetic* score, Foley micro-textures, and *L/J-cuts* weaving audio seamlessly across scene boundaries.',
      'Global cinema waves—Italian Neorealism, French *Nouvelle Vague* (jump cuts breaking Hollywood invisibility!), Japanese poetic stillness (Ozu\'s pillow shots, Kurosawa\'s kinetic weather), Iranian meta-realism, Nollywood, and Korean genre-bending masters—continually rewrite the visual grammar of world storytelling.',
    ],
    commonPitfall:
      'Assuming fast frantic cutting equals exciting storytelling—in action choreography, hyper-fast 1-second shaky cuts often *hide* clumsy staging and exhaust viewer orientation, whereas clear wide blocking makes stakes breathtakingly visceral.',
    frontier:
      'Navigating virtual LED production stages, algorithmic pacing optimization, and preserving theatrical communal viewing inside streaming ecosystems.',
  },
  'art-10': {
    fromScratch: [
      'Theater is *ephemeral*: tonight\'s performance vanishes forever the second the house lights rise—tomorrow\'s audience shares a subtly different breath, cough, laugh, and spark of eye contact! That living electricity (*co-presence*) separates live stagecraft permanently from recordings.',
      'Behind the curtain, *dramaturgy* acts like the play\'s structural compass—bridging script history, thematic spine, pacing rhythm, and audience world. Directors, actors, lighting, sound, and costume designers align on one shared playable *spine*: every scene shifts status, stakes, or power between bodies moving across physical space.',
    ],
    analogy:
      'A recorded movie is a flawless postcard mailed to a million mailboxes; live theater is standing beside an unedited campfire where one drifting spark changes the entire room\'s hush together.',
    workedExample: {
      title: 'How lighting temperature and blocking shift power silently onstage',
      setup:
        'A king threatens a humble messenger on a completely bare black stage—zero fancy castle set.',
      steps: [
        'Use *height & depth*: place the messenger standing downstage close under stark overhead white light; keep the ruler shadowed upstage high (*diagonal authority*).',
        'Flip power mid-scene: the messenger slowly steps *past* the ruler toward center, holding eye contact while warm side-light blooms—no throne moved, yet status just inverted!',
        'Use *silence*: hold a crisp 3-second silent beat after the final threat—tension triples without raising voice volume.',
        'Check *acoustic projection*: human breath and vocal resonance anchor room intimacy without hiding behind flat screen amplification.',
      ],
      result:
        'Peter Brook\'s *"Empty Space"* formula holds: one person walks across an empty stage while someone else watches—and theater immediately exists.',
    },
    deepDive: [
      'Acting methodologies diverge across Stanislavski\'s *psychological realism* ("magic if," objective-driven inner truth, evolving into US Method variants), Meisner\'s outward moment-to-moment listening, Jerzy Grotowski\'s stripped *"Poor Theatre,"* and stylized non-Western classical codifications (Beijing Opera, *Kathakali*, *Noh*) passing precise kinetic vocabularies directly across generations.',
      'Spatial configurations profoundly reshape audience psychology: *proscenium* boxes frame illusion safely behind a "fourth wall," *thrust* and *theater-in-the-round* wrap actors inside collective community scrutiny, while *site-specific / immersive* stages collapse spectator passivity entirely (Augusto Boal\'s *Theatre of the Oppressed* turning spectators into *"spect-actors"* rehearsing real civic resistance!).',
    ],
    commonPitfall:
      'Directing actors to "act *angry* or *sad*" (playing raw emotion as a glossy result)—great stagecraft plays concrete *playable verbs* ("corner," "beg," "deflect," "shield") so genuine emotion erupts naturally from obstacle friction.',
    frontier:
      'Blending real-time projection tracking and remote simultaneous staging without surrendering the fragile unscripted vulnerability of live bodies sharing air.',
  },
  'art-11': {
    fromScratch: [
      'Dance turns the **human body itself**—muscle, breath, weight, momentum, sweat, and gravity—into moving sculpture unfolding through space and rhythm. Unlike everyday walking aimed efficiently at reaching a bus stop, choreography crafts *how* energy travels: sharp brittle snaps, melted sustained arcs, hovering suspension right before gravity wins the drop!',
      'Notice how dance communicates directly through *kinesthetic empathy*: watching a dancer leap effortlessly or collapse exhausted quietly lights up subtle motor simulation across your own body—feeling weight and breath without translating a single sentence!',
    ],
    analogy:
      'A dancer treats gravity like a silent lifelong partner: classical ballet hides the struggle trying to float weightlessly above the floor; modern and contemporary dance welcome the floor, rolling right through heavy weight and rebound.',
    workedExample: {
      title: 'Analyzing any movement phrase using Laban\'s Four Effort Qualities',
      setup:
        'A choreographer watches a dancer cross a stage. How do you describe *how* they moved beyond vague words like "pretty"?',
      steps: [
        '1. *Weight* (Strong vs. Light): stomping firmly into the floorboards vs. drifting like dandelion fluff.',
        '2. *Time* (Sudden vs. Sustained): razor-sharp wrist whip vs. slow liquid underwater reach.',
        '3. *Space* (Direct vs. Indirect): laser straight path toward one corner vs. winding curiosity scanning everywhere.',
        '4. *Flow* (Bound vs. Free): taut, poised, instantly stoppable tension vs. wild released momentum.',
      ],
      result:
        'Laban Movement Analysis converts invisible kinetic poetry into sharp communicable craft across ballet, hip-hop, Bharatanatyam, and theater alike.',
    },
    deepDive: [
      'Global embodied traditions encode wildly distinct philosophies of weight, spine, and rhythm: European *ballet* prioritizing vertical turnout and airborne line; West African *polycentric* dance letting hips, chest, ribs, and head converse independently inside grounded flexed knees; South Asian classical forms (*Bharatanatyam, Kathak*) uniting geometric foot-percussion *tala* with codified storytelling *abhinaya*; East Asian *Butoh* rejecting graceful beauty toward slow raw existential metamorphosis; and street/vernacular forms (breaking, popping, house, krumping) evolving directly out of urban community ciphers and musical grooves.',
      'Because live movement leaves zero native permanent marks like marble, *notation* (Labanotation) and archival video grapple constantly with preserving embodied memory across aging lineages (*repertoire* vs. *archive*, Diana Taylor).',
    ],
    commonPitfall:
      'Assuming choreography means "everybody doing identical moves to pop music lyrics"—rich choreography weaves *counterpoint* (silence, stillness, canon ripples, contrasting tension) against music rather than mimicking words literally.',
    frontier:
      'Using motion-capture datasets, algorithmic choreography tools, and wearable bio-sensors while protecting dancers\' physical longevity and ownership of digitized movement.',
  },
  'art-12': {
    fromScratch: [
      'Good design is **invisible**—you only scream at doors when you push one marked *"PULL"* or squint angrily at a cluttered medicine bottle hiding the dosage! *Typography* arranges letterforms so ideas flow straight into the mind effortlessly (balancing readable *serifs / sans-serifs*, generous *line spacing / leading*, crisp contrast, and clean measure of ~55–75 characters per line!).',
      '*Graphic design* unites clear communication with visual hierarchy, while *industrial design* shapes physical everyday objects—chairs, kettles, bike brakes, insulin pens—around human hands, durability, manufacturing cost, and quiet honest delight (*affordances*: a fat cup handle begs to be gripped without writing a sticker labeled "HOLD HERE").',
    ],
    analogy:
      'Bad design yells *"Look how clever my chrome curves are!"* while bruising your knuckles; great design quietly melts into your hand so smoothly you never notice the genius behind the curve.',
    workedExample: {
      title: 'Diagnosing a classic "Norman Door" using industrial-design affordances',
      setup:
        'A sleek glass office door features identical big shiny vertical metal bars on *both* sides—forcing visitors daily to yank a door that only swings outward.',
      steps: [
        'Spot the conflicting *signifier*: a vertical pull bar screams **"PULL ME!"** to every human wrist automatically.',
        'Apply Don Norman\'s rule: *push* side needs a flat metal **plate** (you literally *cannot* pull it!); *pull* side needs a grab **bar**.',
        'Check *conceptual model*: visible hinges or subtle bevels confirm swing direction before hands even touch metal.',
        'Eliminate the band-aid sticker: whenever a product needs a taped paper sign explaining basic use, the physical design itself failed.',
      ],
      result:
        'Honest affordances match physical form directly to human instinct—cutting friction without lecturing users.',
    },
    deepDive: [
      'Swiss International Style (Müller-Brockmann, Vignelli) championed modular mathematical *grids*, stark asymmetric balance, and objective grotesque sans-serifs (Helvetica, Univers, Akzidenz-Grotesk)—influencing modern signage, airline cockpits, and software UI systems alike. Typography craft tracks microscopic optical tweaks invisible until missing: *kerning* (tailoring quirky letter pairs like `AV` or `To`), *x-height* boosting legibility at tiny road-sign/screen sizes, *optical overshoot* (round `O` nudging slightly past flat baselines so it *looks* identical height!).',
      'Industrial design (Dieter Rams\'s *Ten Principles for Good Design*: *"less, but better"*) bridges human ergonomics, repairability (*right to repair* vs. glued planned obsolescence!), and *cradle-to-cradle* material lifecycle sustainability across millions of manufactured units.',
    ],
    commonPitfall:
      'Equating *design* strictly with superficial aesthetic gloss ("make the logo pop / wrap it in sleek plastic")—true design starts upstream solving physical usability, durability, repair, accessibility, and clear meaning.',
    frontier:
      'Designing variable responsive typography, low-energy calm digital interfaces free of manipulative dark patterns, and modular repairable consumer hardware.',
  },
};
