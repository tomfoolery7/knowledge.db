import { useState } from 'react';

type CaseId = 'lucky' | 'gettier' | 'knowledge';

const CASES: Record<CaseId, { label: string; truth: boolean; belief: boolean; justified: boolean; noLuck: boolean; verdict: string }> = {
  lucky: { label: 'Lucky Guess', truth: true, belief: true, justified: false, noLuck: false, verdict: 'Not knowledge: conviction happened to match truth without warrant.' },
  gettier: { label: 'Stopped Clock (Gettier)', truth: true, belief: true, justified: true, noLuck: false, verdict: 'Not knowledge: justified true belief holds purely by accidental coincidence.' },
  knowledge: { label: 'Working Clock (Safe)', truth: true, belief: true, justified: true, noLuck: true, verdict: 'Knowledge: accurate belief safely anchored to a reliable causal source.' },
};

export function JtbGettierModel() {
  const [active, setActive] = useState<CaseId>('gettier');
  const c = CASES[active];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Tripartite Analysis · Ch. 03</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Justified True Belief &amp; Gettier Cases
          </h2>
        </div>
        <div className="flex border border-[#262626] divide-x divide-[#262626] text-xs">
          {(['lucky', 'gettier', 'knowledge'] as CaseId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setActive(id)}
              className={`px-3 py-1.5 cursor-pointer ${
                active === id ? 'bg-[#EFEFEF] text-[#080808]' : 'bg-[#080808] text-[#9A9A9A] hover:text-[#EFEFEF]'
              }`}
            >
              {id === 'lucky' ? 'Guess' : id === 'gettier' ? 'Gettier' : 'Safe'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 320 190" className="w-full h-auto" role="img" aria-label="Venn intersection of belief, truth, justification, and anti-luck condition">
            <circle cx="120" cy="80" r="52" fill={c.belief ? 'rgba(239,239,239,0.08)' : 'none'} stroke={c.belief ? '#EFEFEF' : '#333333'} strokeWidth="1.2" />
            <circle cx="200" cy="80" r="52" fill={c.truth ? 'rgba(239,239,239,0.08)' : 'none'} stroke={c.truth ? '#EFEFEF' : '#333333'} strokeWidth="1.2" />
            <circle cx="160" cy="128" r="52" fill={c.justified ? 'rgba(239,239,239,0.08)' : 'none'} stroke={c.justified ? '#EFEFEF' : '#333333'} strokeWidth="1.2" />
            <text x="88" y="54" fontSize="9.5" fill="#9A9A9A">Belief</text>
            <text x="208" y="54" fontSize="9.5" fill="#9A9A9A">Truth</text>
            <text x="160" y="170" fontSize="9.5" fill="#9A9A9A" textAnchor="middle">Justification</text>
            <circle cx="160" cy="96" r="10" fill={c.noLuck ? '#EFEFEF' : 'none'} stroke="#EFEFEF" strokeDasharray={c.noLuck ? undefined : '2 2'} />
            <text x="160" y="100" textAnchor="middle" fontSize="8" fill={c.noLuck ? '#080808' : '#EFEFEF'}>
              {c.noLuck ? 'K' : '?'}
            </text>
          </svg>
        </div>
        <div className="lg:col-span-6 space-y-3 text-xs">
          <div className="text-base font-medium text-[#EFEFEF]">{c.label}</div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            {[
              ['Believed', c.belief],
              ['True', c.truth],
              ['Justified', c.justified],
              ['No-Luck Safety', c.noLuck],
            ].map(([k, v]) => (
              <div key={k as string} className="border border-[#1E1E1E] bg-[#080808] px-3 py-2 flex justify-between">
                <span className="text-[#8A8A8A]">{k as string}</span>
                <span className={v ? 'text-[#EFEFEF]' : 'text-[#555555]'}>{v ? 'Yes' : 'No'}</span>
              </div>
            ))}
          </div>
          <p className="text-[#A8A8A8] leading-relaxed border-t border-[#1A1A1A] pt-3">{c.verdict}</p>
        </div>
      </div>
    </div>
  );
}
