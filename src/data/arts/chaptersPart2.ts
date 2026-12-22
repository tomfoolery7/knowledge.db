import type { Chapter } from '../types';

export const ARTS_CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'art-07', number: '08', slug: 'architecture-tectonic-honesty-structure-space', part: 'Architecture, Stage, Screen & Design', domain: 'Architecture',
    title: 'Architecture: Tectonic Honesty, Structure & Space',
    subtitle: 'Vitruvian triad, compression vs. tension spans, arches/vaults/steel frames, tectonic honesty, and spatial sequence.',
    summary: 'How gravity, material craft, daylight, and structural clarity carve habitable civic volume.',
    readTime: '7 min read',
    sections: [
      { id: 'vitruvius-spans', title: 'Firmness, Commodity, Delight, and Spans', paragraphs: [
        'Vitruvius anchored architecture on *firmitas* (structural stability), *utilitas* (human function), and *venustas* (beauty). Stone excels in *compression* (columns, arches, flying buttresses); steel and cables master *tension* (suspension bridges, glass curtain walls), transforming dark massive walls into luminous open floor plates.'
      ], keyPoints: [
        { term: 'Tectonic Honesty', detail: 'Expressing load paths and authentic material behavior cleanly instead of pasting fake facades.' },
        { term: 'Load-Bearing vs. Frame', detail: 'Solid carrying walls contrasted with skeletal steel/concrete columns freeing open interiors.' },
      ] },
      { id: 'space-daylight', title: 'Threshold, Sequence, and Daylight', paragraphs: [
        'Architecture is sculpted *emptiness* experienced by walking through time—compressing low dark entry thresholds before releasing into soaring sunlit halls (Wright, Kahn, Zumthor). *Phenomenological craft* attends to acoustic echo, thermal stone touch, shadow drift, and seasonal daylight angle.'
      ], keyPoints: [
        { term: 'Fenestration', detail: 'Arrangement and proportioning of windows guiding light, airflow, and exterior views.' },
        { term: 'Cantilever', detail: 'Horizontal structural slab or beam anchored solely at one end projecting freely into space.' },
      ] },
      { id: 'arch-table', title: 'Structural Span Systems', paragraphs: [
        'Every architectural breakthrough expanded unobstructed interior span while trimming dead weight.'
      ], comparison: { heading: 'Structural Families', columns: ['System', 'Primary Force', 'Hallmark Era'], rows: [['Post & Lintel', 'Short bending span', 'Greek temple, timber joinery'], ['Arch / Vault / Dome', 'Pure compression thrust', 'Roman Pantheon, Gothic nave'], ['Steel & Concrete Frame', 'Tension + compression', 'Skyscrapers & modern pavilions']] } },
    ],
    thinkers: [
      { name: 'Vitruvius', years: 'c. 80–15 BCE', contribution: 'Defined enduring triad of firmness, utility, and delight in De Architectura.' },
      { name: 'Louis Kahn', years: '1901–1974', contribution: 'Celebrated monumental daylight, brick honesty, and served-vs-servant spaces.' },
    ],
    coreTerms: ['Tectonic Honesty', 'Load-Bearing vs. Frame', 'Fenestration', 'Cantilever', 'Vitruvian Triad', 'Spatial Sequence'],
    takeaways: ['Good buildings let you intuitively read how weight reaches the ground.', 'Sequence—compression then release—makes small volumes feel awe-inspiring.', 'Daylight and acoustics define comfort as powerfully as exterior silhouette.'],
  },
  {
    id: 'art-08', number: '09', slug: 'urban-form-interior-environmental-design', part: 'Architecture, Stage, Screen & Design', domain: 'Environmental Design',
    title: 'Urban Form, Interior & Environmental Design',
    subtitle: 'Human scale, enclosure ratios, biophilic daylight, acoustic zoning, universal accessibility, and wayfinding.',
    summary: 'Designing coherent interiors, rooms, plazas, and civic spaces around body proportion, comfort, and ease.',
    readTime: '6 min read',
    sections: [
      { id: 'human-scale', title: 'Human Scale and Enclosure', paragraphs: [
        'Spaces delight or intimidate based on *scale ratio* relative to the standing body. Streets and plazas feel comfortably “room-like” when building height-to-width sits near $1{:}2$ to $1{:}3$; vast blank setbacks drain civic life. Inside rooms, ceiling drops, rug zones, and warm directed task lighting organize activity naturally without drywall clutter.'
      ], keyPoints: [
        { term: 'Enclosure Ratio', detail: 'Proportion of surrounding vertical wall height to open horizontal plaza width.' },
        { term: 'Wayfinding', detail: 'Spatial cues, sightlines, lighting, and signage guiding intuitive orientation.' },
      ] },
      { id: 'biophilic-universal', title: 'Biophilia, Acoustics, and Universal Design', paragraphs: [
        '*Universal design* crafts step-free thresholds, clear luminance contrast, and lever hardware so every age and ability moves effortlessly—not as bolted-on compliance. *Biophilic design* integrates daylight rhythms, natural grain, cross-ventilation, and planted views reducing physiological stress.'
      ], keyPoints: [
        { term: 'Universal Design', detail: 'Inclusive environment usable seamlessly by the widest spectrum of human abilities.' },
        { term: 'Biophilic Design', detail: 'Embedding daylight, timber, greenery, and seasonal cues supporting well-being.' },
      ] },
      { id: 'env-table', title: 'Interior Experience Factors', paragraphs: [
        'Quiet rooms fail visually if glare blinds; stunning galleries fail if reverberation blurs speech.'
      ], comparison: { heading: 'Sensory Design Matrix', columns: ['Dimension', 'Common Defect', 'Durable Remedy'], rows: [['Lighting', 'Flat glare ceiling grid', 'Layered ambient, task & accent'], ['Acoustics', 'Harsh glass echo', 'Porous timber slats & soft textiles'], ['Wayfinding', 'Confusing sign walls', 'Clear axial sightlines & landmarks']] } },
    ],
    thinkers: [
      { name: 'Kevin Lynch', years: '1918–1984', contribution: 'Mapped urban legibility through paths, edges, districts, nodes, and landmarks.' },
      { name: 'Christopher Alexander', years: '1936–2022', contribution: 'Cataloged enduring human-scale spatial relationships in A Pattern Language.' },
    ],
    coreTerms: ['Enclosure Ratio', 'Wayfinding', 'Universal Design', 'Biophilic Design', 'Ergonomics', 'Sightline'],
    takeaways: ['People gravitate instinctively toward edges overlooking active sunlit space.', 'Clear sightlines outperform dense clusters of directional wall signs.', 'Universal accessibility consistently makes spaces simpler and kinder for everyone.'],
  },
  {
    id: 'art-09', number: '10', slug: 'cinema-mise-en-scene-cinematography-montage', part: 'Architecture, Stage, Screen & Design', domain: 'Cinema',
    title: 'Cinema: Mise-en-Scène, Cinematography & Montage Editing',
    subtitle: 'Blocking and set design, focal length and lighting, continuity editing, 180-degree rule, and Kuleshov montage.',
    summary: 'How framing, lens perspective, camera motion, and juxtaposed cuts invent emotional time out of still frames.',
    readTime: '7 min read',
    sections: [
      { id: 'mise-cinema', title: 'Mise-en-Scène and Cinematography', paragraphs: [
        '*Mise-en-scène* covers everything arranged before the lens—blocking, costume, color palette, set texture, and light. *Cinematography* selects lens focal length (wide lenses stretch depth and speed; telephoto flattens layers), camera angle, and motion (handheld urgency vs. locked contemplation).'
      ], keyPoints: [
        { term: 'Mise-en-Scène', detail: 'Coordinated staging of actors, props, space, and lighting inside the frame.' },
        { term: 'Kuleshov Effect', detail: 'Viewers deriving distinct emotions from an identical neutral face based on adjacent shots.' },
      ] },
      { id: 'editing-montage', title: 'Continuity Editing vs. Soviet Montage', paragraphs: [
        'Invisible Hollywood *continuity editing* hides cuts via match-on-action and the *180-degree rule* preserving screen geography. By contrast, Sergei Eisenstein’s *montage* collides unrelated images intentionally so meaning sparks in the gap between shots ($A + B \\rightarrow C$).'
      ], keyPoints: [
        { term: '180-Degree Rule', detail: 'Axis-of-action discipline keeping left–right character screen positions coherent.' },
        { term: 'Diegetic Sound', detail: 'Audio originating inside the fictional scene contrasted with external score.' },
      ] },
      { id: 'film-table', title: 'Camera Distance & Meaning', paragraphs: [
        'Changing shot scale switches viewer empathy seamlessly between geography and micro-expression.'
      ], comparison: { heading: 'Shot Scale Grammar', columns: ['Shot', 'Visual Information', 'Emotional Effect'], rows: [['Wide / Establishing', 'Full setting & scale', 'Isolation, majesty, context'], ['Medium', 'Body posture & blocking', 'Conversation & gesture'], ['Close-Up', 'Eye micro-shift', 'Intimacy, dread, realization']] } },
    ],
    thinkers: [
      { name: 'Sergei Eisenstein', years: '1898–1948', contribution: 'Pioneered dialectical montage creating conceptual tension across colliding cuts.' },
      { name: 'Agnès Varda', years: '1928–2019', contribution: 'Blended essayistic framing, real places, and poetic documentary editing.' },
    ],
    coreTerms: ['Mise-en-Scène', 'Kuleshov Effect', '180-Degree Rule', 'Diegetic Sound', 'Continuity Editing', 'Montage'],
    takeaways: ['Cinema writes emotion in the invisible cut between two adjacent images.', 'Wide lenses exaggerate movement and space; telephoto lenses compress crowds and anxiety.', 'Sound design carries half the spatial illusion of every moving image.'],
  },
  {
    id: 'art-10', number: '11', slug: 'theater-dramaturgy-live-performance', part: 'Architecture, Stage, Screen & Design', domain: 'Theater',
    title: 'Theater, Dramaturgy & Live Performance',
    subtitle: 'Dramatic action, objective and obstacle, stage geography, Brechtian alienation, and shared live presence.',
    summary: 'The fleeting unrepeatable art uniting script, physical actor, spatial staging, and breathing audience.',
    readTime: '6 min read',
    sections: [
      { id: 'action-dramaturgy', title: 'Action, Objective, and Dramatic Stakes', paragraphs: [
        'Playwriting operates through *playable action*: a character pursues an urgent *objective* against a fierce *obstacle*, turning static talk into conflict. *Dramaturgy* shapes structural arc, historical research, and pacing—knowing what occurs offstage often carries sharper dread than visible spectacle.'
      ], keyPoints: [
        { term: 'Dramaturgy', detail: 'Architectural craft shaping dramatic structure, pacing, research, and thematic unity.' },
        { term: 'Subtext', detail: 'Unspoken underlying desire pulsing beneath a character’s literal spoken lines.' },
      ] },
      { id: 'presence-brecht', title: 'Realism vs. Epic Theater', paragraphs: [
        'Konstantin Stanislavski anchored psychological truthfulness through lived physical objectives; Bertolt Brecht challenged passive illusion with *Verfremdungseffekt* (distancing), breaking the *fourth wall* so audiences critique social structures actively rather than merely weeping in dark seats.'
      ], keyPoints: [
        { term: 'Fourth Wall', detail: 'Imaginary boundary separating staged fictional reality from watching audience.' },
        { term: 'Blocking', detail: 'Deliberate movement and placement of performers shaping focus and power shifts.' },
      ] },
      { id: 'stage-table', title: 'Stage Configuration Effects', paragraphs: [
        'Room geometry reshapes intimacy, sightlines, and democratic feeling before a line is spoken.'
      ], comparison: { heading: 'Stage Geometries', columns: ['Type', 'Audience Layout', 'Signature Dynamic'], rows: [['Proscenium', 'Picture-frame front', 'Scenic illusion & depth'], ['Thrust', 'Three-sided wrap', 'Intimate energy & presence'], ['In-the-Round', 'Full 360° surround', 'Shared collective witness']] } },
    ],
    thinkers: [
      { name: 'Konstantin Stanislavski', years: '1863–1938', contribution: 'Systematized truthful modern acting rooted in playable objectives and memory.' },
      { name: 'Bertolt Brecht', years: '1898–1956', contribution: 'Created epic theater using distanciation to spark critical civic thought.' },
    ],
    coreTerms: ['Dramaturgy', 'Subtext', 'Fourth Wall', 'Blocking', 'Verfremdungseffekt', 'Ensemble'],
    takeaways: ['Theater’s irreplaceable magic is live risk—no two performances ever share identical air.', 'Characters reveal themselves far more truthfully under conflicting wants than monologues.', 'Subtext gives actors freedom to play the opposite of literal spoken words.'],
  },
  {
    id: 'art-11', number: '12', slug: 'dance-choreography-embodied-form', part: 'Architecture, Stage, Screen & Design', domain: 'Dance',
    title: 'Dance, Choreography & Embodied Form',
    subtitle: 'Effort–weight–time–space (Laban), kinetic phrasing, motif variation, ensemble unison, and embodied cognition.',
    summary: 'Composing sculpted motion, gravity, breath, and social sync directly through living human bodies in space.',
    readTime: '6 min read',
    sections: [
      { id: 'laban-elements', title: 'Space, Time, Weight, and Energy', paragraphs: [
        'Choreography organizes four kinetic primitives: *space* (pathways, levels, facing), *time* (tempo, stillness, syncopation), *weight* (yield to gravity vs. soaring suspension), and *flow* (bound precision vs. free momentum). Rudolf Laban mapped these qualities to analyze everything from classical ballet to folk circles and street breaking.'
      ], keyPoints: [
        { term: 'Laban Effort', detail: 'Framework profiling movement qualities across weight, time, space, and flow.' },
        { term: 'Stillness & Suspension', detail: 'Charged pause anchoring momentum so subsequent motion lands with impact.' },
      ] },
      { id: 'ensemble-tradition', title: 'Unison, Counterpoint, and Global Lineages', paragraphs: [
        'Choreographers deploy *unison* for communal force, *canon* (staggered echo) for rippling waves, and *improvisation* for live responsiveness. Traditions span South Asian *Bharatanatyam* rhythmic storytelling, West African polycentric groove, codified ballet geometry, and modern floor-work honoring gravity.'
      ], keyPoints: [
        { term: 'Canon', detail: 'Staggered repetition launching one identical phrase across dancers at offset beats.' },
        { term: 'Kinesthetic Empathy', detail: 'Subtle bodily mirroring letting spectators viscerally feel observed motion.' },
      ] },
      { id: 'dance-table', title: 'Contrasting Kinetic Aesthetics', paragraphs: [
        'How a dance treats gravity reveals its philosophical stance toward human embodiment.'
      ], comparison: { heading: 'Movement Lineages', columns: ['Form', 'Relation to Gravity', 'Core Articulation'], rows: [['Classical Ballet', 'Defies upward lift', 'Turnout, vertical line'], ['Modern / Release', 'Yields into floor & swing', 'Breath & spine spiral'], ['West African / Street', 'Grounded polycentrism', 'Isolated torso & rhythm dialogue']] } },
    ],
    thinkers: [
      { name: 'Rudolf Laban', years: '1879–1958', contribution: 'Created Labanotation and Effort theory systematically documenting human movement.' },
      { name: 'Martha Graham', years: '1894–1991', contribution: 'Rooted modern dance in breath-driven contraction and release.' },
    ],
    coreTerms: ['Laban Effort', 'Canon', 'Kinesthetic Empathy', 'Polycentrism', 'Contraction & Release', 'Choreographic Motif'],
    takeaways: ['Great choreography sculpts momentum and silence—not merely tricky acrobatic tricks.', 'Stillness inside fast motion instantly commands visual focus.', 'Global dance lineages encode rhythm, community memory, and bodily physics together.'],
  },
  {
    id: 'art-12', number: '13', slug: 'typography-graphic-industrial-design', part: 'Architecture, Stage, Screen & Design', domain: 'Design Systems',
    title: 'Typography, Graphic Design & Industrial Design',
    subtitle: 'Modular Swiss grids, typographic hierarchy, kerning/leading/measure, golden ratio, affordances, and Dieter Rams.',
    summary: 'How disciplined letterforms, modular grids, and intuitive physical forms remove friction across daily life.',
    readTime: '7 min read', relatedModel: 'golden-grid',
    sections: [
      { id: 'swiss-typography', title: 'Type Anatomy, Measure, and Swiss Grids', paragraphs: [
        'Typography is visual voice: *tracking* tunes global letter spacing, *kerning* balances individual pairs, and *leading* (line height) prevents eye collisions across lines. Optimal reading measure stays near 50–75 characters. *International Typographic Style* (Josef Müller-Brockmann) unified pages using strict asymmetric *modular grids* and crisp hierarchy.'
      ], keyPoints: [
        { term: 'Modular Grid', detail: 'System of columns, rows, and gutters imposing disciplined spatial alignment.' },
        { term: 'Leading & Measure', detail: 'Line spacing and comfortable line length governing effortless sustained reading.' },
      ] },
      { id: 'industrial-affordance', title: 'Affordances and Honest Industrial Design', paragraphs: [
        'Don Norman framed usability around *affordances* (what physical form suggests you can do) and *signifiers* (clear visual cues like push-plates vs. pull-handles). Dieter Rams condensed industrial excellence into timeless minimalism: good design is innovative, useful, understandable, unobtrusive, honest, and *as little design as possible*.'
      ], keyPoints: [
        { term: 'Affordance', detail: 'Perceived physical property signaling naturally how an object should be operated.' },
        { term: 'Typographic Scale', detail: 'Proportional ratio linking headings, subheads, body, and captions coherently.' },
      ] },
      { id: 'design-table', title: 'Pillars of Enduring Design', paragraphs: [
        'Clarity compounds—removing ornamental clutter amplifies both beauty and functional speed.'
      ], comparison: { heading: 'Design Criteria', columns: ['Discipline', 'Primary Failure', 'Enduring Principle'], rows: [['Typography', 'Walls of dense tight lines', '50–75 ch measure & generous leading'], ['Editorial Grid', 'Arbitrary floating boxes', 'Shared baseline & gutter rhythm'], ['Industrial Form', 'Confusing hidden controls', 'Clear affordances & repairability']] } },
    ],
    thinkers: [
      { name: 'Josef Müller-Brockmann', years: '1914–1996', contribution: 'Codified objective mathematical grid systems in Swiss graphic design.' },
      { name: 'Dieter Rams', years: '1932–Present', contribution: 'Defined ten principles of honest, unobtrusive, lasting industrial design.' },
    ],
    coreTerms: ['Modular Grid', 'Leading & Measure', 'Affordance', 'Typographic Scale', 'Kerning', 'Golden Ratio'],
    takeaways: ['Good hierarchy lets a reader scan a complex page in three seconds without guessing.', 'When an object needs an instruction label just to open, its physical signifiers failed.', 'Restraint is active craft: remove decorative lines until only structure and content remain.'],
  },
];
