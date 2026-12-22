import { useState } from 'react';

const WAVES = [
  { decade: '1945', states: 51, note: 'Founding United Nations charter members.' },
  { decade: '1955', states: 76, note: 'South & Southeast Asian independence; Bandung Conference.' },
  { decade: '1965', states: 117, note: 'Rapid African decolonization wave (“Year of Africa” 1960).' },
  { decade: '1975', states: 144, note: 'Caribbean & Lusophone independence completed.' },
  { decade: '1995', states: 185, note: 'Post-Soviet & Yugoslav sovereign states join.' },
  { decade: '2025', states: 193, note: 'Contemporary universal nation-state system.' },
];

export function DecolonizationWaveModel() {
  const [idx, setIdx] = useState(2);
  const current = WAVES[idx];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Contemporary World · Ch. 11</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Decolonization &amp; Sovereign States
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">UN Member States ({current.decade})</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{current.states}</div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-6 gap-2 items-end h-36 border border-[#1A1A1A] bg-[#080808] p-4">
          {WAVES.map((w, i) => (
            <button
              key={w.decade}
              type="button"
              onClick={() => setIdx(i)}
              className="flex flex-col items-center gap-2 h-full justify-end cursor-pointer"
            >
              <div
                className={`w-full transition-colors ${i === idx ? 'bg-[#EFEFEF]' : 'bg-[#2C2C2C]'}`}
                style={{ height: `${(w.states / 200) * 100}%` }}
              />
              <span className="text-[10px] tabular-nums text-[#8A8A8A]">{w.decade}</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-[#A8A8A8]">{current.decade}: {current.note}</p>
      </div>
    </div>
  );
}
