import type { Chapter } from '../types';

export const ARTS_CHAPTERS_PART_1: Chapter[] = [
  {
    id: 'art-01', number: '01', slug: 'elements-of-form-line-negative-space-composition', part: 'Visual Arts & Music', domain: 'Composition',
    title: 'Elements of Form: Line, Negative Space & Composition',
    subtitle: 'Contour and implied line, figure–ground reversal, negative space (ma), rule of thirds, balance, and visual rhythm.',
    summary: 'How empty margins, directional lines, and asymmetric weight guide the human eye before a single word is read.',
    readTime: '6 min read', relatedModel: 'rule-of-thirds',
    sections: [
      { id: 'line-negative', title: 'Line, Figure–Ground, and Negative Space', paragraphs: [
        'Line acts as visual vector—horizontal calm, vertical dignity, diagonal tension. Equally decisive is *negative space* (Japanese *ma*): breathing emptiness that separates figures, sharpens silhouettes, and governs visual pacing. In strong *figure–ground* balance, positive forms and empty field interlock deliberately rather than crowding margins.'
      ], keyPoints: [
        { term: 'Negative Space', detail: 'Intentional unoccupied area giving foreground forms contrast, clarity, and breathing room.' },
        { term: 'Rule of Thirds', detail: 'Compositional grid placing focal weight along off-center 1/3 intersections for dynamic balance.' },
      ] },
      { id: 'balance-rhythm', title: 'Symmetry, Asymmetry, and Visual Rhythm', paragraphs: [
        '*Symmetrical balance* communicates monumental stability (temples, portraits); *asymmetrical balance* counterweights a bold focal anchor near an edge against wide quiet space across the fulcrum. Repetition with deliberate variation builds visual *rhythm*, turning static frames into temporal eye-journeys.'
      ], keyPoints: [
        { term: 'Asymmetrical Balance', detail: 'Dynamic equilibrium pairing unequal visual weights at varying distances from center.' },
        { term: 'Visual Weight', detail: 'Perceived pull created by size, contrast, density, sharpness, or isolation.' },
      ] },
      { id: 'comp-table', title: 'Compositional Mechanics', paragraphs: [
        'Every visual discipline—painting, photography, slides, and UI—obeys shared eye-scanning forces.'
      ], comparison: { heading: 'Balance Archetypes', columns: ['Mode', 'Emotional Effect', 'Classic Context'], rows: [['Symmetry', 'Formal, sacred, calm', 'Altarpieces, neoclassical facades'], ['Rule of Thirds', 'Dynamic, natural', 'Landscapes, documentary film'], ['Radial', 'Focused inward pull', 'Mandala, rose window, clock']] } },
    ],
    thinkers: [
      { name: 'Rudolf Arnheim', years: '1904–2007', contribution: 'Grounded visual balance, tension, and expression in Gestalt perception.' },
      { name: 'Josef Albers', years: '1888–1976', contribution: 'Distilled form, proportion, and relational interaction through minimalist squares.' },
    ],
    coreTerms: ['Negative Space', 'Rule of Thirds', 'Asymmetrical Balance', 'Visual Weight', 'Figure–Ground', 'Ma'],
    takeaways: ['What you leave empty defines focal hierarchy as powerfully as what you draw.', 'Asymmetric tension feels alive because the viewer’s eye actively balances the frame.', 'Crop boldly—remove competing details until every remaining mark earns its pixel.'],
  },
  {
    id: 'art-02', number: '02', slug: 'color-light-perspective-gestalt-hierarchy', part: 'Visual Arts & Music', domain: 'Perception & Light',
    title: 'Color, Light, Perspective & Gestalt Hierarchy',
    subtitle: 'Hue–value–chroma, simultaneous contrast, chiaroscuro, linear vs. atmospheric perspective, and Gestalt grouping.',
    summary: 'How brains turn flat pigments and pixels into luminous 3D depth, emotional temperature, and structured groups.',
    readTime: '7 min read', relatedModel: 'perspective-vanishing',
    sections: [
      { id: 'value-color', title: 'Value, Chroma, and Chiaroscuro', paragraphs: [
        'Color splits across *hue* (wavelength family), *value* (lightness–darkness), and *chroma* (saturation). *Value does the structural work*: grayscale prints stay legible if contrast holds. *Chiaroscuro* (Caravaggio, Rembrandt) carves sculptural volume out of stark light-to-shadow gradients, while Josef Albers proved identical pigments shift perceived tone against neighboring backgrounds (*simultaneous contrast*).'
      ], keyPoints: [
        { term: 'Value Contrast', detail: 'Lightness difference carrying legibility, edge sharpness, and sculptural form.' },
        { term: 'Chiaroscuro', detail: 'Dramatic modeling of 3D volume using bold interplay of strong light and deep shadow.' },
      ] },
      { id: 'perspective-gestalt', title: 'Perspective Depth and Gestalt Principles', paragraphs: [
        'Filippo Brunelleschi codified *linear perspective*: parallel orthogonals converge onto a *vanishing point* on the eye-level horizon line. *Atmospheric perspective* softens distant ridges into low-contrast hazy light. *Gestalt principles*—proximity, similarity, closure, continuity—explain why viewers read separated shapes instantly as unified objects.'
      ], keyPoints: [
        { term: 'Linear Perspective', detail: 'Geometric system projecting 3D parallel lines toward horizon vanishing points.' },
        { term: 'Gestalt Proximity', detail: 'Perceptual tendency grouping spatially close elements into single conceptual units.' },
      ] },
      { id: 'depth-table', title: 'Core Depth Cues', paragraphs: [
        'Realism combines geometric projection with optical scatter, overlap, and scale rhythm.'
      ], comparison: { heading: 'Depth Techniques', columns: ['Cue', 'Visual Mechanism', 'Era / Master'], rows: [['One-Point Perspective', 'Central horizon convergence', 'Brunelleschi, da Vinci'], ['Chiaroscuro', 'High-contrast modeling', 'Caravaggio, Rembrandt'], ['Atmospheric Haze', 'Reduced distant contrast', 'Chinese ink landscapes']] } },
    ],
    thinkers: [
      { name: 'Filippo Brunelleschi', years: '1377–1446', contribution: 'Demonstrated mathematical one-point linear perspective in Florence.' },
      { name: 'Michelangelo Merisi da Caravaggio', years: '1571–1610', contribution: 'Pioneered theatrical tenebrism and razor-sharp chiaroscuro lighting.' },
    ],
    coreTerms: ['Value Contrast', 'Chiaroscuro', 'Linear Perspective', 'Gestalt Proximity', 'Simultaneous Contrast', 'Atmospheric Perspective'],
    takeaways: ['Fix grayscale value hierarchy first—chroma cannot rescue muddy lightness contrast.', 'A single vanishing point locks horizon height directly to the viewer’s simulated eye level.', 'Proximity and alignment group layouts cleanly without heavy border boxes.'],
  },
  {
    id: 'art-03', number: '03', slug: 'global-art-history-antiquity-renaissance', part: 'Visual Arts & Music', domain: 'Art History',
    title: 'Global Art History: Antiquity to The Renaissance',
    subtitle: 'Paleolithic cave art, Egyptian canons, Classical Greek contrapposto, Song ink scroll, Islamic geometry, and Renaissance humanism.',
    summary: 'How visual makers across continents encoded cosmology, civic ideal, sacred geometry, and natural observation.',
    readTime: '7 min read',
    sections: [
      { id: 'ancient-global', title: 'Canons of Permanence, Motion, and Sacred Order', paragraphs: [
        'From Chauvet cave charcoal to monumental Egyptian tomb painting, early art honored enduring ritual order over fleeting snapshots. Classical Greek sculpture introduced *contrapposto*—weight shifted organically onto one hip. Across Eurasia, *Islamic geometric art* elevated non-figurative tessellation and calligraphy to infinite cosmological symmetry.'
      ], keyPoints: [
        { term: 'Contrapposto', detail: 'Naturalistic standing pose counterbalancing shifted hips against angled shoulders.' },
        { term: 'Tessellation', detail: 'Seamless geometric tiling repeating polygons symmetrically without gaps.' },
      ] },
      { id: 'song-renaissance', title: 'Song Landscape Scrolls and Renaissance Humanism', paragraphs: [
        'Song-dynasty Chinese brush masters (Fan Kuan, Guo Xi) used shifting floating perspectives to draw viewers wandering inside misty mountains. Fifteenth-century Italian *Renaissance* artists fused anatomy, oil glazing, and linear perspective to portray dignified embodied humanity.'
      ], keyPoints: [
        { term: 'Fresco & Oil Glazing', detail: 'Pigment on wet lime plaster versus luminous translucent layered oil films.' },
        { term: 'Iconography', detail: 'Decoding recurring symbolic objects, gestures, and motifs across art history.' },
      ] },
      { id: 'hist-art-table', title: 'Comparative Visual Aims', paragraphs: [
        'Non-Western traditions never “failed” at realism—they pursued distinct spiritual and spatial ideals.'
      ], comparison: { heading: 'Pre-Modern Traditions', columns: ['Tradition', 'Spatial Strategy', 'Primary Purpose'], rows: [['Egyptian Canon', 'Composite profile clarity', 'Eternal afterlife stability'], ['Song Ink Scroll', 'Shifting walking vantage', 'Contemplative unity with nature'], ['Italian Renaissance', 'Fixed optical pyramid', 'Humanist civic inquiry']] } },
    ],
    thinkers: [
      { name: 'Fan Kuan', years: 'c. 960–1030', contribution: 'Painted monumental Song-dynasty ink landscapes evoking cosmic scale.' },
      { name: 'Leonardo da Vinci', years: '1452–1519', contribution: 'Fused sfumato atmosphere, optics, and anatomical dissection in painting.' },
    ],
    coreTerms: ['Contrapposto', 'Tessellation', 'Iconography', 'Sfumato', 'Fresco', 'Chiaroscuro Modeling'],
    takeaways: ['Every artistic canon encodes a worldview of what matters most—eternity, harmony, or optical truth.', 'Islamic tile masters anticipated modern quasi-periodic symmetry centuries before Western math.', 'Renaissance realism blended craft workshop chemistry with new mathematical optics.'],
  },
  {
    id: 'art-04', number: '04', slug: 'modern-contemporary-non-western-visual-arts', part: 'Visual Arts & Music', domain: 'Modern Art',
    title: 'Modern, Contemporary & Non-Western Visual Arts',
    subtitle: 'Impressionism, Cubism, Bauhaus abstraction, Benin bronzes, Japanese woodblock influence, conceptual art, and installation.',
    summary: 'How photography freed painting from literal copying—sparking abstraction, global cross-pollination, and idea-based art.',
    readTime: '6 min read',
    sections: [
      { id: 'modern-rupture', title: 'From Impressionism to Cubist Fracture', paragraphs: [
        'Once photography captured crisp optical likeness instantaneously, visual art reinvented its mission. *Impressionism* chased fleeting outdoor light; *ukiyo-e* Japanese woodblock prints (Hokusai, Hiroshige) flattened perspective and inspired bold European cropping. *Cubism* (Picasso, Braque) painted multiple viewpoints simultaneously onto one canvas plane.'
      ], keyPoints: [
        { term: 'Cubism', detail: 'Modernist style fracturing objects into simultaneous geometric planes and angles.' },
        { term: 'Readymade', detail: 'Duchamp’s ordinary manufactured object reframed as art through selection and context.' },
      ] },
      { id: 'nonwest-contemporary', title: 'Abstraction, Global Modernisms, and Concept', paragraphs: [
        'Abstraction flourished via Kandinsky, Malevich, and Mondrian—yet West African *Benin bronzes*, Indigenous dot/bark traditions, and Mexican muralism powerfully shaped global modern aesthetics. Contemporary practice expands across *conceptual art*, performance, video, and site-specific installation turning viewers into active participants.'
      ], keyPoints: [
        { term: 'Conceptual Art', detail: 'Practice prioritizing governing idea or framing system over traditional handcrafted object.' },
        { term: 'Japonisme', detail: 'Nineteenth-century assimilation of Japanese woodblock framing and flatness into Western art.' },
      ] },
      { id: 'mod-art-table', title: 'Key Ruptures of the Last 150 Years', paragraphs: [
        'Each avant-garde asked a deeper question: from *how to depict*, to *what counts as art*.'
      ], comparison: { heading: 'Modernist Milestones', columns: ['Movement', 'Breakthrough Question', 'Landmark'], rows: [['Impressionism', 'How does live light vibrate?', 'Monet, Morisot'], ['Cubism', 'Can flat space show time?', 'Braque, Picasso'], ['Conceptualism', 'Must art be a physical object?', 'Duchamp, Sol LeWitt']] } },
    ],
    thinkers: [
      { name: 'Katsushika Hokusai', years: '1760–1849', contribution: 'Pioneered bold asymmetric woodblock framing inspiring global modernism.' },
      { name: 'Marcel Duchamp', years: '1887–1968', contribution: 'Redefined art around intellectual framing and institutional context.' },
    ],
    coreTerms: ['Cubism', 'Readymade', 'Conceptual Art', 'Japonisme', 'Abstract Expressionism', 'Site-Specific Art'],
    takeaways: ['Photography liberated painting from documentation into perception, emotion, and concept.', 'Global modern art emerged from mutual cross-cultural exchange, not a single European track.', 'Conceptual art moves meaning from manual brushstroke to context, framing, and viewer thought.'],
  },
  {
    id: 'art-05', number: '06', slug: 'music-theory-pitch-rhythm-harmony-counterpoint', part: 'Visual Arts & Music', domain: 'Music Theory',
    title: 'Music Theory: Pitch, Rhythm, Harmony & Counterpoint',
    subtitle: 'Overtone ratios, twelve-tone equal temperament, scales, circle of fifths, chord tension–resolution, and polyphony.',
    summary: 'The acoustic physics and formal grammar organizing time, pitch gravity, and independent singing voices.',
    readTime: '7 min read', relatedModel: 'circle-fifths',
    sections: [
      { id: 'acoustics-tuning', title: 'Harmonic Ratios and the Circle of Fifths', paragraphs: [
        'Doubling string frequency raises pitch by one octave ($2{:}1$); a $3{:}2$ ratio yields the consonant perfect fifth. Because stacking twelve pure fifths slightly overshoots seven octaves (Pythagorean comma), *equal temperament* divides each octave into twelve equal semitones ($f_n = f_0 \\cdot 2^{n/12}$), enabling seamless modulation across every key around the *circle of fifths*.'
      ], keyPoints: [
        { term: 'Circle of Fifths', detail: 'Cyclic map arranging all twelve keys by perfect-fifth intervals and key signatures.' },
        { term: 'Equal Temperament', detail: 'Tuning system spacing all 12 semitones by identical $2^{1/12}$ frequency ratios.' },
      ] },
      { id: 'harmony-counterpoint', title: 'Harmony, Rhythm, and Counterpoint', paragraphs: [
        'Tonal harmony builds storytelling on tension and release: *tonic* (I, rest) moves through *predominant* (IV) to *dominant* (V, unstable tritone pull) resolving back home to I. Meanwhile *counterpoint* (perfected by J. S. Bach) weaves multiple independent melodic lines simultaneously without awkward parallel fifths or harmonic clutter.'
      ], keyPoints: [
        { term: 'Counterpoint', detail: 'Interweaving two or more melodically independent voices obeying harmonic coherence.' },
        { term: 'Syncopation', detail: 'Rhythmic accent placed intentionally on weak off-beats to generate groove and forward pull.' },
      ] },
      { id: 'music-table', title: 'Harmonic & Global Pitch Frameworks', paragraphs: [
        'Western functional harmony is one powerful system beside Indian *ragas*, Arabic *maqamat*, and Indonesian *gamelan*.'
      ], comparison: { heading: 'Musical Organizing Systems', columns: ['Tradition', 'Primary Axis', 'Core Device'], rows: [['Western Tonal', 'Vertical chord progression', 'V–I cadence & key modulation'], ['Indian Classical', 'Melodic raga & tala cycle', 'Drone tonic & improvisation'], ['Polyphonic Baroque', 'Horizontal voice weaving', 'Fugue & invertible counterpoint']] } },
    ],
    thinkers: [
      { name: 'Johann Sebastian Bach', years: '1685–1750', contribution: 'Perfected tonal counterpoint and keyboard modulation across all 24 keys.' },
      { name: 'Hermann von Helmholtz', years: '1821–1894', contribution: 'Connected acoustic overtones directly to perceived consonance and timbre.' },
    ],
    coreTerms: ['Circle of Fifths', 'Equal Temperament', 'Counterpoint', 'Syncopation', 'Timbre', 'Cadence'],
    takeaways: ['Musical tension arises from delaying expected resolution back toward the tonic center.', 'Equal temperament trades tiny interval impurity for unlimited modulation across all twelve keys.', 'Great counterpoint sounds satisfying both horizontally (melody) and vertically (harmony).'],
  },
  {
    id: 'art-06', number: '07', slug: 'musical-form-orchestration-history-of-listening', part: 'Visual Arts & Music', domain: 'Musical Form',
    title: 'Musical Form, Orchestration & History of Listening',
    subtitle: 'Binary/ternary/sonata form, theme and variation, timbre blending, acoustic halls, recording, and active listening.',
    summary: 'How composers scale brief motifs across whole symphonies—and how recording transformed human listening forever.',
    readTime: '6 min read',
    sections: [
      { id: 'large-forms', title: 'Scaling Motifs into Architectural Form', paragraphs: [
        'Musical memory tracks identity through repetition and contrast. Simple *strophic* songs repeat verses; *ternary (ABA)* departs and returns home. Classical *sonata-allegro form* stages a dramatic argument: *exposition* (two contrasting keys), *development* (fragmented tension), and *recapitulation* (both themes united inside home key).'
      ], keyPoints: [
        { term: 'Sonata Form', detail: 'Three-part classical architecture: exposition, modulatory development, recapitulation.' },
        { term: 'Orchestration', detail: 'Art of assigning voices across instruments to sculpt blend, color, and dynamic balance.' },
      ] },
      { id: 'recording-listening', title: 'Orchestration and Recorded Sound', paragraphs: [
        'Timbre distinguishes a flute from a trumpet playing the identical note via unique overtone envelopes and attack transients. Before 1877 music vanished instantly upon performance; *recording, radio, and streaming* turned live ritual into repeatable portable architecture—reshaping pop, jazz improvisation, and cinematic scoring.'
      ], keyPoints: [
        { term: 'Motif', detail: 'Concise recognizable melodic or rhythmic cell expanded into larger structural arcs.' },
        { term: 'Diegetic vs. Non-Diegetic', detail: 'Sound heard inside the story world versus external emotional underscore.' },
      ] },
      { id: 'form-mus-table', title: 'Classic Architectural Forms', paragraphs: [
        'Recognizable silhouettes help listeners track surprise and payoff across minutes or hours.'
      ], comparison: { heading: 'Musical Forms', columns: ['Form', 'Pattern', 'Dramatic Feel'], rows: [['Ternary', 'A – B – A', 'Contrast followed by calm return'], ['Rondo', 'A – B – A – C – A', 'Playful recurring refrain'], ['Theme & Variations', 'A – A₁ – A₂ – A₃', 'Transformation of one core seed']] } },
    ],
    thinkers: [
      { name: 'Ludwig van Beethoven', years: '1770–1827', contribution: 'Expanded brief rhythmic motifs into monumental symphonic architecture.' },
      { name: 'John Cage', years: '1912–1992', contribution: 'Reframed ambient silence and listener attention as musical substance.' },
    ],
    coreTerms: ['Sonata Form', 'Orchestration', 'Motif', 'Diegetic vs. Non-Diegetic', 'Rondo', 'Polyphony'],
    takeaways: ['Form is memory architecture—repetition sets expectation while contrast earns emotional surprise.', 'Orchestration shapes clarity through frequency-register spacing, not sheer volume.', 'Recording unlocked global cross-pollination across blues, jazz, dub, classical, and electronic sound.'],
  },
];
