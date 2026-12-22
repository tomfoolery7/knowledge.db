import { useState } from 'react';

type Mode = 'icon' | 'index' | 'symbol';

const MODES: Record<Mode, { title: string; relation: string; signifier: string; signified: string; note: string }> = {
  icon: {
    title: 'Icon (Resemblance)',
    relation: 'Shares visible likeness with object',
    signifier: 'Outline of magnifying glass',
    signified: 'Search / inspect action',
    note: 'Icons speed recognition across language barriers because form mirrors referent.',
  },
  index: {
    title: 'Index (Causal Trace)',
    relation: 'Co-occurs physically with referent',
    signifier: 'Rising column of dark smoke',
    signified: 'Active hidden fire nearby',
    note: 'Indices act as evidence grounded in real physical or temporal contact.',
  },
  symbol: {
    title: 'Symbol (Arbitrary Rule)',
    relation: 'Linked solely by learned social code',
    signifier: 'Spoken / printed word “tree”',
    signified: 'Woody perennial plant concept',
    note: 'Saussure highlighted arbitrariness: English “tree,” French “arbre,” and Japanese “ki” carry identical concepts.',
  },
};

export function SaussureSignModel() {
  const [mode, setMode] = useState<Mode>('symbol');
  const m = MODES[mode];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Saussure &amp; Peirce · Ch. 06</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Signifier, Signified &amp; Sign Modes
          </h2>
        </div>
        <div className="flex border border-[#262626] divide-x divide-[#262626] text-xs">
          {(['icon', 'index', 'symbol'] as Mode[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`px-3 py-1.5 capitalize cursor-pointer ${
                mode === id ? 'bg-[#EFEFEF] text-[#080808]' : 'bg-[#080808] text-[#9A9A9A]'
              }`}
            >
              {id}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="border border-[#1E1E1E] bg-[#080808] p-4 space-y-2">
          <div className="text-[#7A7A7A]">Signifier (Material Form)</div>
          <div className="text-base text-[#EFEFEF]">{m.signifier}</div>
        </div>
        <div className="border border-[#1E1E1E] bg-[#080808] p-4 space-y-2">
          <div className="text-[#7A7A7A]">Signified (Mental Concept)</div>
          <div className="text-base text-[#EFEFEF]">{m.signified}</div>
        </div>
      </div>
      <div className="text-xs space-y-1 border-t border-[#1A1A1A] pt-4">
        <div className="font-medium text-[#EFEFEF]">{m.title} — <span className="text-[#8A8A8A] font-normal">{m.relation}</span></div>
        <p className="text-[#9A9A9A] leading-relaxed">{m.note}</p>
      </div>
    </div>
  );
}
