import type { Chapter, GlossaryEntry, QuizQuestion } from '../types';

export const ARTS_EXTRA_CHAPTER: Chapter = {
  id: 'art-13',
  number: '05',
  slug: 'photography-sculpture-digital-media',
  part: 'Visual Arts & Music',
  domain: 'Photography & New Media',
  title: 'Photography, Sculpture & Digital New Media Art',
  subtitle: 'Mass and void in 3D form, photographic indexicality, exposure, darkroom to pixels, and algorithmic installation.',
  summary: 'How three-dimensional volume, light-sensitive lenses, and programmable systems reshaped what counts as an artwork and how viewers inhabit it.',
  readTime: '7 min read',
  sections: [
    {
      id: 'sculpture-mass-void',
      title: 'Sculpture: Mass, Void, and Material Honesty',
      paragraphs: [
        'Unlike flat painting or screen images, sculpture occupies the viewer’s own physical space, revealing shifting silhouettes as the body walks around it. Classical techniques fall into *subtractive* carving (removing marble or wood), *additive* modeling (building clay or plaster), *casting* (pouring molten bronze into lost-wax molds), and modern *assemblage*—combining industrial or found materials.',
        'Twentieth-century sculptors from Auguste Rodin and Barbara Hepworth to Richard Serra turned *negative space* (void) and gravity itself into active expressive tools, shifting sculpture from commemorative monuments on pedestals to site-specific installations viewers walk inside.',
      ],
      keyPoints: [
        { term: 'Subtractive vs. Additive', detail: 'Carving removes irreversible material from a block; modeling builds form plastically with revisions.' },
        { term: 'Lost-Wax Casting', detail: 'Reproduces complex clay originals into durable hollow metal shells while preserving fine surface texture.' },
        { term: 'Site-Specificity', detail: 'Meaning depends directly on the architectural volume, light, and acoustics where the work is installed.' },
      ],
    },
    {
      id: 'photography-optics',
      title: 'Photography: Light, Time, and the Illusion of Objectivity',
      paragraphs: [
        'By arresting light through a lens onto silver halide or a digital sensor, photography introduced a powerful *indexical* link to the physical world—a trace physically caused by reflected photons. Yet every photograph is actively constructed through framing, focal length, depth of field, shutter speed, and timing (*the decisive moment*).',
        'Walter Benjamin observed that mechanical reproducibility stripped artworks of singular physical "aura," democratizing access while radically transforming journalism, memory, and portraiture. Digital imaging and computational synthesis further severed the guarantee that a convincing image ever corresponded to a camera exposure.',
      ],
      comparison: {
        heading: 'Exposure Triangle Controls',
        columns: ['Control', 'Physical Mechanism', 'Expressive Trade-Off'],
        rows: [
          ['Aperture (f-stop)', 'Lens iris diameter', 'Shallow background blur vs. deep focus'],
          ['Shutter Speed', 'Sensor exposure duration', 'Frozen motion vs. kinetic light blur'],
          ['ISO Sensitivity', 'Signal amplification', 'Low-light reach vs. digital noise/grain'],
        ],
      },
    },
    {
      id: 'digital-new-media',
      title: 'Video, Interactive, and Generative New Media Art',
      paragraphs: [
        'Beginning with 1960s video art (Nam June Paik) and early computer plotting, artists began treating *code, sensors, networks, and real-time feedback* as primary media. In generative and interactive installations, the artist authors a system of rules, constraints, or probabilities rather than a single frozen object—so every audience encounter unfolds differently.',
      ],
    },
  ],
  thinkers: [
    { name: 'Auguste Rodin', years: '1840–1917', contribution: 'Broke academic polish with expressive surfaces, fragmentation, and dynamic anatomical tension.' },
    { name: 'Walter Benjamin', years: '1892–1940', contribution: 'Analyzed how photography and film erode artistic "aura" through mechanical reproduction.' },
    { name: 'Nam June Paik', years: '1932–2006', contribution: 'Pioneered video and electronic media sculpture, reframing broadcast television as malleable art material.' },
  ],
  coreTerms: ['Subtractive Carving', 'Lost-Wax Casting', 'Site-Specificity', 'Indexicality', 'Depth of Field', 'Aura', 'Video Art', 'Generative Art'],
  takeaways: [
    'Sculpture activates physical gravity, void, and viewer movement around—or through—three-dimensional mass.',
    'Photographs carry indexical credibility, yet every lens choice, crop, and shutter setting is an interpretive edit.',
    'Digital and generative art shifts authorship from crafting a fixed artifact to designing rule-governed visual systems.',
  ],
};

export const ARTS_EXTRA_GLOSSARY: GlossaryEntry[] = [
  { term: 'Lost-Wax Casting', domain: 'Photography & New Media', chapterNumber: '05', definition: 'Sculptural process pouring molten metal into a mold formed around a temporary wax model that melts away.' },
  { term: 'Indexicality', domain: 'Photography & New Media', chapterNumber: '05', definition: 'Direct physical-causal link between a photograph and the light reflected from the scene it records.' },
  { term: 'Site-Specificity', domain: 'Photography & New Media', chapterNumber: '05', definition: 'Artistic approach tailoring a sculpture or installation to the exact space, light, and history of its location.' },
  { term: 'Generative Art', domain: 'Photography & New Media', chapterNumber: '05', definition: 'Practice in which the artist designs rules or algorithms that autonomously produce varied visual or sonic outputs.' },
];

export const ARTS_EXTRA_QUIZ: QuizQuestion[] = [
  {
    id: 'art-q-nm1',
    chapterNumber: '05',
    domain: 'Photography & New Media',
    prompt: 'In photography, widening the lens aperture (lowering the f-number) primarily produces which visual effect?',
    options: ['Deeper focus from foreground to horizon', 'Shallower depth of field isolating the subject', 'Longer motion blur streaks', 'Higher digital sensor noise'],
    correctIndex: 1,
    explanation: 'A wider aperture admits more light while narrowing the plane of sharp focus, creating pronounced background blur (shallow depth of field).',
  },
];
