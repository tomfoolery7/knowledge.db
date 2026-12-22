import { useState } from 'react';

type Claim = 'swans' | 'astrology' | 'relativity';

const CLAIMS: Record<Claim, { title: string; prediction: string; refuter: string; falsifiable: boolean }> = {
  swans: {
    title: '“All swans are white.”',
    prediction: 'Every observed swan plumage across all continents is white.',
    refuter: 'Observing a single black swan in Australia refutes the universal claim.',
    falsifiable: true,
  },
  astrology: {
    title: '“You will face a pivotal change soon.”',
    prediction: 'Elastic phrasing fits virtually any ordinary week or event.',
    refuter: 'No clear outcome counts as a decisive miss.',
    falsifiable: false,
  },
  relativity: {
    title: '“Light bends 1.75″ grazing the Sun.”',
    prediction: 'Exact quantitative deflection measured during a total solar eclipse.',
    refuter: 'Zero or Newtonian-only bending (0.87″) refutes General Relativity.',
    falsifiable: true,
  },
};

export function PopperFalsificationModel() {
  const [active, setActive] = useState<Claim>('relativity');
  const c = CLAIMS[active];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Demarcation · Ch. 10</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Popper’s Falsifiability Filter
          </h2>
        </div>
        <div className="flex border border-[#262626] divide-x divide-[#262626] text-xs">
          {(['swans', 'astrology', 'relativity'] as Claim[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setActive(id)}
              className={`px-3 py-1.5 cursor-pointer capitalize ${
                active === id ? 'bg-[#EFEFEF] text-[#080808]' : 'bg-[#080808] text-[#9A9A9A]'
              }`}
            >
              {id}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start text-xs">
        <div className="md:col-span-8 space-y-3">
          <div className="text-base font-medium text-[#EFEFEF]">{c.title}</div>
          <div className="border-t border-[#1A1A1A] pt-3">
            <span className="text-[#7A7A7A]">Risky Prediction: </span>
            <span className="text-[#D4D4D4]">{c.prediction}</span>
          </div>
          <div>
            <span className="text-[#7A7A7A]">Potential Refuter: </span>
            <span className="text-[#9A9A9A]">{c.refuter}</span>
          </div>
        </div>
        <div className={`md:col-span-4 border p-4 ${c.falsifiable ? 'border-[#EFEFEF] bg-[#141414]' : 'border-[#333333] bg-[#080808]'}`}>
          <div className="text-[#7A7A7A]">Status</div>
          <div className="text-lg font-medium text-[#EFEFEF] mt-1">
            {c.falsifiable ? 'Falsifiable' : 'Unfalsifiable'}
          </div>
        </div>
      </div>
    </div>
  );
}
