import { useState } from 'react';
import { MathText } from '../../MathText';

type RegionId = 's' | 'p' | 'm' | 'sp' | 'sm' | 'pm' | 'spm';

interface SyllogismSpec {
  id: string;
  name: string;
  form: string;
  valid: boolean;
  premises: [string, string];
  conclusion: string;
  shaded: RegionId[];
  existential: { x: number; y: number; label: string }[];
  diagnosis: string;
}

// Circle centers: S=(135,145), P=(225,145), M=(180,82), radius=68
const SYLLOGISMS: SyllogismSpec[] = [
  {
    id: 'barbara',
    name: 'Barbara (AAA-1)',
    form: 'Valid',
    valid: true,
    premises: ['All $M$ are $P$', 'All $S$ are $M$'],
    conclusion: 'All $S$ are $P$',
    shaded: ['m', 'sm', 's', 'sp'],
    existential: [],
    diagnosis: 'Shading removes $M \\setminus P$ and $S \\setminus M$, leaving the region $S \\setminus P$ completely empty.',
  },
  {
    id: 'celarent',
    name: 'Celarent (EAE-1)',
    form: 'Valid',
    valid: true,
    premises: ['No $M$ are $P$', 'All $S$ are $M$'],
    conclusion: 'No $S$ are $P$',
    shaded: ['pm', 'spm', 's', 'sp'],
    existential: [],
    diagnosis: 'Shading removes $M \\cap P$ and $S \\setminus M$, forcing $S \\cap P$ completely empty.',
  },
  {
    id: 'darii',
    name: 'Darii (AII-1)',
    form: 'Valid',
    valid: true,
    premises: ['All $M$ are $P$', 'Some $S$ are $M$'],
    conclusion: 'Some $S$ are $P$',
    shaded: ['m', 'sm'],
    existential: [{ x: 180, y: 122, label: '×' }],
    diagnosis: 'Once $M \\setminus P$ is shaded out, the witness $×$ inside $S \\cap M$ is forced into $S \\cap P \\cap M$.',
  },
  {
    id: 'undistributed',
    name: 'Undistributed Middle (AAA-2)',
    form: 'Invalid',
    valid: false,
    premises: ['All $P$ are $M$', 'All $S$ are $M$'],
    conclusion: 'All $S$ are $P$',
    shaded: ['p', 'sp', 's'],
    existential: [],
    diagnosis: 'Countermodel survives: $S \\setminus P$ still contains the unshaded region $S \\cap M \\setminus P$.',
  },
  {
    id: 'existential-fallacy',
    name: 'Darapti (AAI-3, Modern)',
    form: 'Invalid (without $\\exists M$)',
    valid: false,
    premises: ['All $M$ are $P$', 'All $M$ are $S$'],
    conclusion: 'Some $S$ are $P$',
    shaded: ['m', 'sm', 'pm'],
    existential: [],
    diagnosis: 'Under modern FOL without existential import, universal premises add no $×$, so $S \\cap P$ may be empty.',
  },
];

export function SyllogismVennModel() {
  const [selectedId, setSelectedId] = useState<string>(SYLLOGISMS[0].id);
  const spec = SYLLOGISMS.find((s) => s.id === selectedId) ?? SYLLOGISMS[0];

  const isShaded = (id: RegionId) => spec.shaded.includes(id);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Syllogism Venn Check · Ch. 03</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            {spec.name}
          </h2>
        </div>
        <span
          className={`px-3 py-1 text-xs font-medium border ${
            spec.valid
              ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]'
              : 'bg-transparent text-[#B5B5B5] border-[#444444]'
          }`}
        >
          <MathText text={spec.form} />
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {SYLLOGISMS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelectedId(s.id)}
            className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
              s.id === spec.id
                ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium'
                : 'bg-transparent text-[#9A9A9A] border-[#242424] hover:text-[#EFEFEF] hover:border-[#444444]'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex justify-center border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 360 240" className="w-full max-w-[380px] h-auto" role="img" aria-label={`Venn diagram for ${spec.name}`}>
            <defs>
              <clipPath id="clip-S"><circle cx="135" cy="145" r="68" /></clipPath>
              <clipPath id="clip-P"><circle cx="225" cy="145" r="68" /></clipPath>
              <clipPath id="clip-M"><circle cx="180" cy="82" r="68" /></clipPath>
              <pattern id="hatch-logic" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="6" stroke="#7A7A7A" strokeWidth="1.2" />
              </pattern>
            </defs>

            {/* Region masks via composite clips */}
            {isShaded('m') && (
              <g clipPath="url(#clip-M)">
                <rect x="0" y="0" width="360" height="240" fill="url(#hatch-logic)" />
                <circle cx="135" cy="145" r="68" fill="#080808" />
                <circle cx="225" cy="145" r="68" fill="#080808" />
              </g>
            )}
            {isShaded('s') && (
              <g clipPath="url(#clip-S)">
                <rect x="0" y="0" width="360" height="240" fill="url(#hatch-logic)" />
                <circle cx="225" cy="145" r="68" fill="#080808" />
                <circle cx="180" cy="82" r="68" fill="#080808" />
              </g>
            )}
            {isShaded('p') && (
              <g clipPath="url(#clip-P)">
                <rect x="0" y="0" width="360" height="240" fill="url(#hatch-logic)" />
                <circle cx="135" cy="145" r="68" fill="#080808" />
                <circle cx="180" cy="82" r="68" fill="#080808" />
              </g>
            )}
            {isShaded('sm') && (
              <g clipPath="url(#clip-S)">
                <g clipPath="url(#clip-M)">
                  <rect x="0" y="0" width="360" height="240" fill="url(#hatch-logic)" />
                  <circle cx="225" cy="145" r="68" fill="#080808" />
                </g>
              </g>
            )}
            {isShaded('pm') && (
              <g clipPath="url(#clip-P)">
                <g clipPath="url(#clip-M)">
                  <rect x="0" y="0" width="360" height="240" fill="url(#hatch-logic)" />
                  <circle cx="135" cy="145" r="68" fill="#080808" />
                </g>
              </g>
            )}
            {isShaded('sp') && (
              <g clipPath="url(#clip-S)">
                <g clipPath="url(#clip-P)">
                  <rect x="0" y="0" width="360" height="240" fill="url(#hatch-logic)" />
                  <circle cx="180" cy="82" r="68" fill="#080808" />
                </g>
              </g>
            )}
            {isShaded('spm') && (
              <g clipPath="url(#clip-S)">
                <g clipPath="url(#clip-P)">
                  <g clipPath="url(#clip-M)">
                    <rect x="0" y="0" width="360" height="240" fill="url(#hatch-logic)" />
                  </g>
                </g>
              </g>
            )}

            {/* Circle outlines */}
            <circle cx="180" cy="82" r="68" fill="none" stroke="#EFEFEF" strokeWidth="1.2" />
            <circle cx="135" cy="145" r="68" fill="none" stroke="#EFEFEF" strokeWidth="1.2" />
            <circle cx="225" cy="145" r="68" fill="none" stroke="#EFEFEF" strokeWidth="1.2" />

            {/* Labels */}
            <text x="180" y="28" textAnchor="middle" fontSize="13" fill="#EFEFEF" fontWeight="500">M</text>
            <text x="78" y="200" textAnchor="middle" fontSize="13" fill="#EFEFEF" fontWeight="500">S</text>
            <text x="282" y="200" textAnchor="middle" fontSize="13" fill="#EFEFEF" fontWeight="500">P</text>

            {/* Existential X marks */}
            {spec.existential.map((pt, i) => (
              <text key={i} x={pt.x} y={pt.y} textAnchor="middle" dominantBaseline="central" fontSize="20" fill="#EFEFEF" fontWeight="600">
                {pt.label}
              </text>
            ))}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-2 border-b border-[#1E1E1E] pb-4 text-sm text-[#CFCFCF]">
            <p><span className="text-[#7A7A7A] mr-2">1.</span><MathText text={spec.premises[0]} /></p>
            <p><span className="text-[#7A7A7A] mr-2">2.</span><MathText text={spec.premises[1]} /></p>
            <p className="pt-2 border-t border-[#1E1E1E] text-[#EFEFEF] font-medium">
              <span className="text-[#858585] mr-2">∴</span><MathText text={spec.conclusion} />
            </p>
          </div>
          <p className="text-sm text-[#A8A8A8] leading-relaxed">
            <MathText text={spec.diagnosis} />
          </p>
          <p className="text-xs text-[#7A7A7A]">
            Hatched regions denote empty classes; × denotes at least one existing witness.
          </p>
        </div>
      </div>
    </div>
  );
}
