import { useState } from 'react';

const BARS = [
  { id: 'prep', label: 'Preponderance of Evidence', pct: 51, use: 'Ordinary civil lawsuits (torts, contracts).' },
  { id: 'clear', label: 'Clear & Convincing Evidence', pct: 75, use: 'Civil fraud, parental rights, civil commitment.' },
  { id: 'brd', label: 'Beyond a Reasonable Doubt', pct: 95, use: 'Criminal felony convictions risking imprisonment.' },
];

export function BurdenProofModel() {
  const [selected, setSelected] = useState('brd');
  const cur = BARS.find((b) => b.id === selected) ?? BARS[2];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Due Process · Ch. 12</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Standards of Legal Proof
          </h2>
        </div>
        <div className="text-sm font-medium text-[#EFEFEF]">{cur.label}</div>
      </div>

      <div className="space-y-3 border border-[#1A1A1A] bg-[#080808] p-5">
        {BARS.map((b) => (
          <button key={b.id} type="button" onClick={() => setSelected(b.id)} className="w-full text-left space-y-1.5 cursor-pointer">
            <div className="flex justify-between text-xs tabular-nums">
              <span className={selected === b.id ? 'text-[#EFEFEF] font-medium' : 'text-[#9A9A9A]'}>{b.label}</span>
              <span className="text-[#8A8A8A]">~{b.pct}%+ conceptual confidence</span>
            </div>
            <div className="w-full h-3 bg-[#151515]">
              <div className={`h-full ${selected === b.id ? 'bg-[#EFEFEF]' : 'bg-[#3A3A3A]'}`} style={{ width: `${b.pct}%` }} />
            </div>
          </button>
        ))}
        <p className="text-xs text-[#9A9A9A] border-t border-[#161616] pt-3">{cur.use}</p>
      </div>
    </div>
  );
}
