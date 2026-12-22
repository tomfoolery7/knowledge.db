import { useState } from 'react';

const PHASES = [
  { id: 0, title: 'Separation', sub: 'Detaching from prior identity', desc: 'Daily garments, status markers, or geographic home are left behind—marking the end of the previous social chapter.' },
  { id: 1, title: 'Liminality', sub: 'Threshold / anti-structure', desc: 'Participants stand betwixt-and-between ordinary roles; rank dissolves into shared *communitas*, ordeal, vigil, or pilgrimage.' },
  { id: 2, title: 'Incorporation', sub: 'Return with renewed role', desc: 'Re-entry feast, blessing, or new title integrates the transformed person permanently into the wider community.' },
];

export function RiteOfPassageModel() {
  const [phase, setPhase] = useState(1);
  const p = PHASES[phase];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="border-b border-[#1E1E1E] pb-5">
        <p className="text-xs font-sans tabular-nums text-[#858585]">Van Gennep &amp; Turner · Ch. 03</p>
        <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
          Three-Phase Rite of Passage
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {PHASES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setPhase(item.id)}
            className={`text-left border p-4 transition-colors cursor-pointer ${
              phase === item.id ? 'border-[#EFEFEF] bg-[#141414]' : 'border-[#1E1E1E] bg-[#080808] hover:border-[#3A3A3A]'
            }`}
          >
            <div className="text-[11px] tabular-nums text-[#7A7A7A]">Phase 0{item.id + 1}</div>
            <div className="text-base font-medium text-[#EFEFEF] mt-1">{item.title}</div>
            <div className="text-xs text-[#8A8A8A] mt-0.5">{item.sub}</div>
          </button>
        ))}
      </div>

      <p className="text-xs text-[#A8A8A8] leading-relaxed border-t border-[#1A1A1A] pt-4">
        {p.desc}
      </p>
    </div>
  );
}
