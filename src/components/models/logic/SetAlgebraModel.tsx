import { useState } from 'react';
import { MathBlock } from '../../MathText';

interface SetOpSpec {
  id: string;
  label: string;
  tex: string;
  regions: ('onlyA' | 'both' | 'onlyB' | 'outside')[];
  note: string;
}

const OPS: SetOpSpec[] = [
  {
    id: 'union',
    label: 'Union',
    tex: 'A \\cup B = \\{x : x \\in A \\lor x \\in B\\}',
    regions: ['onlyA', 'both', 'onlyB'],
    note: 'Includes every element belonging to A, B, or both.',
  },
  {
    id: 'intersect',
    label: 'Intersection',
    tex: 'A \\cap B = \\{x : x \\in A \\land x \\in B\\}',
    regions: ['both'],
    note: 'Includes only elements shared simultaneously by both sets.',
  },
  {
    id: 'diff',
    label: 'Difference',
    tex: 'A \\setminus B = \\{x : x \\in A \\land x \\notin B\\}',
    regions: ['onlyA'],
    note: 'Removes all members of B from A (non-commutative).',
  },
  {
    id: 'symdiff',
    label: 'Symmetric Diff',
    tex: 'A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)',
    regions: ['onlyA', 'onlyB'],
    note: 'Boolean analogue of XOR: elements in strictly one set.',
  },
  {
    id: 'demorgan',
    label: 'De Morgan Law',
    tex: '\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}',
    regions: ['outside'],
    note: 'Complement of union equals intersection of complements.',
  },
];

export function SetAlgebraModel() {
  const [opId, setOpId] = useState<string>(OPS[0].id);
  const [sizeA, setSizeA] = useState(12);
  const [sizeB, setSizeB] = useState(10);
  const [sizeAB, setSizeAB] = useState(4);

  const clampedAB = Math.min(sizeAB, sizeA, sizeB);
  const op = OPS.find((o) => o.id === opId) ?? OPS[0];
  const universe = 30;
  const onlyA = sizeA - clampedAB;
  const onlyB = sizeB - clampedAB;
  const outside = Math.max(0, universe - (onlyA + onlyB + clampedAB));

  const has = (r: 'onlyA' | 'both' | 'onlyB' | 'outside') => op.regions.includes(r);
  const card =
    (has('onlyA') ? onlyA : 0) +
    (has('both') ? clampedAB : 0) +
    (has('onlyB') ? onlyB : 0) +
    (has('outside') ? outside : 0);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Set Algebra · Ch. 07</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            {op.label}
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Selected Cardinality (|U| = {universe})</div>
          <div className="text-lg font-medium text-[#EFEFEF]">{card}</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {OPS.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => setOpId(o.id)}
            className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
              o.id === op.id
                ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium'
                : 'bg-transparent text-[#9A9A9A] border-[#242424] hover:text-[#EFEFEF]'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>

      <MathBlock tex={op.tex} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex justify-center">
          <svg viewBox="0 0 360 210" className="w-full max-w-[380px] h-auto" role="img" aria-label={`Set diagram for ${op.label}`}>
            <defs>
              <clipPath id="set-A"><circle cx="145" cy="105" r="68" /></clipPath>
              <clipPath id="set-B"><circle cx="215" cy="105" r="68" /></clipPath>
            </defs>

            {/* Universe */}
            <rect
              x="16"
              y="16"
              width="328"
              height="178"
              fill={has('outside') ? '#262626' : '#080808'}
              stroke="#383838"
              strokeWidth="1"
            />

            {/* Clear interior when outside shaded */}
            {has('outside') && (
              <>
                <circle cx="145" cy="105" r="68" fill="#080808" />
                <circle cx="215" cy="105" r="68" fill="#080808" />
              </>
            )}

            {/* only A */}
            {has('onlyA') && (
              <g clipPath="url(#set-A)">
                <rect x="0" y="0" width="360" height="210" fill="#CFCFCF" />
                <circle cx="215" cy="105" r="68" fill="#080808" />
              </g>
            )}
            {/* only B */}
            {has('onlyB') && (
              <g clipPath="url(#set-B)">
                <rect x="0" y="0" width="360" height="210" fill="#CFCFCF" />
                <circle cx="145" cy="105" r="68" fill="#080808" />
              </g>
            )}
            {/* both */}
            {has('both') && (
              <g clipPath="url(#set-A)">
                <g clipPath="url(#set-B)">
                  <rect x="0" y="0" width="360" height="210" fill="#EFEFEF" />
                </g>
              </g>
            )}

            <circle cx="145" cy="105" r="68" fill="none" stroke="#EFEFEF" strokeWidth="1.2" />
            <circle cx="215" cy="105" r="68" fill="none" stroke="#EFEFEF" strokeWidth="1.2" />

            <text x="108" y="108" textAnchor="middle" fontSize="13" fontWeight="600" fill={has('onlyA') ? '#080808' : '#EFEFEF'}>
              {onlyA}
            </text>
            <text x="180" y="108" textAnchor="middle" fontSize="13" fontWeight="600" fill={has('both') ? '#080808' : '#EFEFEF'}>
              {clampedAB}
            </text>
            <text x="252" y="108" textAnchor="middle" fontSize="13" fontWeight="600" fill={has('onlyB') ? '#080808' : '#EFEFEF'}>
              {onlyB}
            </text>
            <text x="32" y="34" fontSize="11" fill="#858585">U ({outside})</text>
            <text x="112" y="32" fontSize="12" fill="#EFEFEF" fontWeight="500">A</text>
            <text x="242" y="32" fontSize="12" fill="#EFEFEF" fontWeight="500">B</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-4">
            <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
              <div className="flex justify-between tabular-nums"><span>|A|</span><span className="text-[#EFEFEF]">{sizeA}</span></div>
              <input type="range" min={2} max={18} value={sizeA} onChange={(e) => setSizeA(Number(e.target.value))} className="mono-slider" />
            </label>
            <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
              <div className="flex justify-between tabular-nums"><span>|B|</span><span className="text-[#EFEFEF]">{sizeB}</span></div>
              <input type="range" min={2} max={18} value={sizeB} onChange={(e) => setSizeB(Number(e.target.value))} className="mono-slider" />
            </label>
            <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
              <div className="flex justify-between tabular-nums"><span>|A ∩ B|</span><span className="text-[#EFEFEF]">{clampedAB}</span></div>
              <input type="range" min={0} max={Math.min(sizeA, sizeB)} value={clampedAB} onChange={(e) => setSizeAB(Number(e.target.value))} className="mono-slider" />
            </label>
          </div>
          <p className="text-sm text-[#A8A8A8] leading-relaxed">{op.note}</p>
          <p className="text-xs text-[#7A7A7A] tabular-nums">
            Inclusion–Exclusion: |A ∪ B| = {sizeA} + {sizeB} − {clampedAB} = {sizeA + sizeB - clampedAB}
          </p>
        </div>
      </div>
    </div>
  );
}
