import { useState } from 'react';

interface BrainRegion {
  id: string;
  name: string;
  short: string;
  category: 'Cortical' | 'Language Hub' | 'Subcortical';
  role: string;
  transmitters: string;
  lesionSyndrome: string;
  x: number;
  y: number;
  r: number;
}

const REGIONS: BrainRegion[] = [
  {
    id: 'pfc',
    name: 'Prefrontal Cortex',
    short: 'PFC',
    category: 'Cortical',
    role: 'Executive planning, working memory maintenance, goal tracking, inhibitory braking, and abstract reasoning.',
    transmitters: 'Dopamine, Norepinephrine',
    lesionSyndrome: 'Dysexecutive syndrome: impulsivity, impaired future planning, perseveration, flattened judgment.',
    x: 118,
    y: 120,
    r: 22,
  },
  {
    id: 'broca',
    name: 'Broca’s Area (Left IFG)',
    short: 'Broca',
    category: 'Language Hub',
    role: 'Motor articulation of speech, grammatical sequencing, and fluent expressive syntax.',
    transmitters: 'Glutamate, GABA',
    lesionSyndrome: 'Non-fluent aphasia: halting effortful speech with relatively intact language comprehension.',
    x: 162,
    y: 166,
    r: 15,
  },
  {
    id: 'motor',
    name: 'Motor & Somatosensory Strip',
    short: 'M1 / S1',
    category: 'Cortical',
    role: 'Somatotopic voluntary movement commands (precentral) and fine touch/proprioception mapping (postcentral).',
    transmitters: 'Acetylcholine, Glutamate',
    lesionSyndrome: 'Contralateral weakness (hemiparesis) or tactile loss mapped precisely along body regions.',
    x: 222,
    y: 86,
    r: 18,
  },
  {
    id: 'parietal',
    name: 'Parietal Cortex',
    short: 'Parietal',
    category: 'Cortical',
    role: 'Spatial attention allocation, multisensory integration, mental rotation, and numerical estimation.',
    transmitters: 'Norepinephrine, Acetylcholine',
    lesionSyndrome: 'Hemispatial neglect (right-sided stroke): ignoring left visual space despite intact eyes.',
    x: 294,
    y: 96,
    r: 20,
  },
  {
    id: 'occipital',
    name: 'Occipital Cortex (V1–V5)',
    short: 'Visual',
    category: 'Cortical',
    role: 'Hierarchical edge, orientation, motion, luminance, and early color reconstruction.',
    transmitters: 'Glutamate, GABA',
    lesionSyndrome: 'Cortical blindness; occasionally accompanied by residual subcortical blindsight.',
    x: 368,
    y: 148,
    r: 19,
  },
  {
    id: 'wernicke',
    name: 'Wernicke’s Area (Left STG)',
    short: 'Wernicke',
    category: 'Language Hub',
    role: 'Decoding spoken phonological streams into semantic meaning and lexical comprehension.',
    transmitters: 'Glutamate',
    lesionSyndrome: 'Fluent aphasia: smooth rhythmic speech filled with semantic errors and poor comprehension.',
    x: 280,
    y: 166,
    r: 15,
  },
  {
    id: 'hippocampus',
    name: 'Hippocampus (Medial Temporal)',
    short: 'Hipp.',
    category: 'Subcortical',
    role: 'Converting short-term experience into explicit episodic memory and spatial cognitive mapping.',
    transmitters: 'Glutamate (LTP), Acetylcholine',
    lesionSyndrome: 'Anterograde amnesia (e.g., Patient H.M.): inability to form new declarative memories while sparing motor habits.',
    x: 230,
    y: 184,
    r: 13,
  },
  {
    id: 'amygdala',
    name: 'Amygdala',
    short: 'Amyg.',
    category: 'Subcortical',
    role: 'Threat tagging, rapid emotional salience evaluation, and Pavlovian fear/safety association.',
    transmitters: 'Glutamate, GABA, Norepinephrine',
    lesionSyndrome: 'Blunted fear conditioning, impaired recognition of fearful facial expressions, muted threat caution.',
    x: 196,
    y: 198,
    r: 12,
  },
  {
    id: 'cerebellum',
    name: 'Cerebellum',
    short: 'Cereb.',
    category: 'Subcortical',
    role: 'Predictive motor timing, balance calibration, procedural skill automation, and subtle cognitive sequencing.',
    transmitters: 'GABA, Glutamate',
    lesionSyndrome: 'Ataxia: uncoordinated timing, intention tremor, disrupted smooth eye tracking.',
    x: 332,
    y: 230,
    r: 18,
  },
];

export function BrainMapModel() {
  const [selectedId, setSelectedId] = useState<string>('pfc');
  const active = REGIONS.find((r) => r.id === selectedId) ?? REGIONS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-7">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Schematic Cortical &amp; Subcortical Map</h3>
            <span className="text-xs font-sans tabular-nums text-[#858585]">Click any node to inspect</span>
          </div>

          <svg
            viewBox="0 0 460 300"
            className="w-full h-auto mt-6"
            role="img"
            aria-label="Interactive lateral brain schematic highlighting major psychological and neuropsychological regions"
          >
            {/* Outer minimalist lateral brain silhouette */}
            <path
              d="M 88 184 C 72 152, 82 104, 128 74 C 176 44, 260 38, 322 68 C 382 96, 408 142, 392 186 C 378 214, 342 204, 320 202 C 296 202, 268 216, 232 216 C 188 216, 152 222, 124 210 C 102 200, 94 196, 88 184 Z"
              fill="#111111"
              stroke="#333333"
              strokeWidth="1.25"
            />
            {/* Cerebellum silhouette */}
            <path
              d="M 296 206 C 324 200, 368 206, 370 232 C 372 256, 340 264, 310 256 C 288 248, 282 224, 296 206 Z"
              fill="#101010"
              stroke="#2C2C2C"
              strokeWidth="1.25"
            />
            {/* Brainstem stub */}
            <path
              d="M 244 214 L 258 278 L 288 276 L 284 212"
              fill="#0E0E0E"
              stroke="#262626"
              strokeWidth="1.1"
            />

            {/* Hairline functional connections */}
            <line x1="118" y1="120" x2="222" y2="86" stroke="#222222" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="162" y1="166" x2="280" y2="166" stroke="#2A2A2A" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="222" y1="86" x2="294" y2="96" stroke="#222222" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="294" y1="96" x2="368" y2="148" stroke="#222222" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="196" y1="198" x2="230" y2="184" stroke="#2C2C2C" strokeWidth="1" />
            <line x1="118" y1="120" x2="196" y2="198" stroke="#262626" strokeWidth="1" strokeDasharray="2 3" />

            {/* Interactive Nodes */}
            {REGIONS.map((region) => {
              const isActive = region.id === selectedId;
              return (
                <g
                  key={region.id}
                  onClick={() => setSelectedId(region.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(region.id);
                    }
                  }}
                  aria-label={region.name}
                >
                  <circle
                    cx={region.x}
                    cy={region.y}
                    r={region.r}
                    fill={isActive ? '#EFEFEF' : '#181818'}
                    stroke={isActive ? '#FFFFFF' : '#555555'}
                    strokeWidth={isActive ? '1.5' : '1'}
                    className="transition-colors duration-150"
                  />
                  <text
                    x={region.x}
                    y={region.y + 3.5}
                    textAnchor="middle"
                    fill={isActive ? '#080808' : '#CFCFCF'}
                    fontSize="8.5"
                    fontFamily="DM Sans, sans-serif"
                    fontWeight={isActive ? '500' : '400'}
                  >
                    {region.short}
                  </text>
                </g>
              );
            })}

            <text x="86" y="280" fill="#7A7A7A" fontSize="9.5" fontFamily="DM Sans, sans-serif">
              ← Anterior (Front)
            </text>
            <text x="410" y="280" textAnchor="end" fill="#7A7A7A" fontSize="9.5" fontFamily="DM Sans, sans-serif">
              Posterior (Back) →
            </text>
          </svg>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-6">
        <div className="space-y-2 pb-5 border-b border-[#222222]">
          <p className="text-xs font-sans tabular-nums text-[#858585]">{active.category} Network</p>
          <h3 className="font-sans tracking-tight text-3xl text-[#EFEFEF] font-medium">{active.name}</h3>
        </div>

        <dl className="space-y-5 text-sm leading-relaxed">
          <div>
            <dt className="text-xs font-sans tabular-nums text-[#858585] mb-1">Primary Functional Role</dt>
            <dd className="text-[#CFCFCF]">{active.role}</dd>
          </div>
          <div>
            <dt className="text-xs font-sans tabular-nums text-[#858585] mb-1">Dominant Signaling Systems</dt>
            <dd className="text-[#EFEFEF] font-sans tabular-nums text-xs">{active.transmitters}</dd>
          </div>
          <div className="pt-4 border-t border-[#1E1E1E]">
            <dt className="text-xs font-sans tabular-nums text-[#858585] mb-1">Classic Lesion / Clinical Syndrome</dt>
            <dd className="text-[#B5B5B5]">{active.lesionSyndrome}</dd>
          </div>
        </dl>

        <div className="pt-4 border-t border-[#222222]">
          <p className="text-xs text-[#7A7A7A] leading-relaxed">
            Schematic orientation only: complex cognition arises from synchronized distributed networks linking these hubs rather than isolated single-purpose organs.
          </p>
        </div>
      </div>
    </div>
  );
}
