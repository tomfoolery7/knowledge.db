import { useState } from 'react';

type Foot = 'iamb' | 'trochee' | 'anapest' | 'dactyl';

const FEET: Record<Foot, { label: string; pattern: boolean[]; ex: string; feel: string }> = {
  iamb: { label: 'Iamb (× /)', pattern: [false, true], ex: 'a-WAKE · to-DAY · Shall I com-PARE', feel: 'Natural rising heartbeat of English speech and blank verse.' },
  trochee: { label: 'Trochee (/ ×)', pattern: [true, false], ex: 'TI-ger · NE-ver · DOU-ble DOU-ble', feel: 'Urgent falling cadence suited to chants and spells.' },
  anapest: { label: 'Anapest (× × /)', pattern: [false, false, true], ex: 'un-der-STAND · in the DARK', feel: 'Rolling galloping momentum driving rapid narrative verse.' },
  dactyl: { label: 'Dactyl (/ × ×)', pattern: [true, false, false], ex: 'MER-ri-ly · THIS is the', feel: 'Sweeping heroic pulse of Homeric Greek hexameter.' },
};

export function MeterScansionModel() {
  const [foot, setFoot] = useState<Foot>('iamb');
  const f = FEET[foot];
  const repeated = [...f.pattern, ...f.pattern, ...f.pattern, ...f.pattern];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Prosody &amp; Rhythm · Ch. 07</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Poetic Meter &amp; Scansion
          </h2>
        </div>
        <div className="flex border border-[#262626] divide-x divide-[#262626] text-xs">
          {(['iamb', 'trochee', 'anapest', 'dactyl'] as Foot[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setFoot(id)}
              className={`px-3 py-1.5 capitalize cursor-pointer ${
                foot === id ? 'bg-[#EFEFEF] text-[#080808]' : 'bg-[#080808] text-[#9A9A9A]'
              }`}
            >
              {id}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-end justify-center gap-3 py-6 border border-[#1A1A1A] bg-[#080808]">
        {repeated.map((stressed, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <div
              className={`w-6 transition-all ${stressed ? 'h-14 bg-[#EFEFEF]' : 'h-6 bg-[#3A3A3A]'}`}
            />
            <span className="text-[10px] text-[#7A7A7A]">{stressed ? '/' : '×'}</span>
          </div>
        ))}
      </div>

      <div className="text-xs space-y-1.5">
        <div className="text-base font-medium text-[#EFEFEF]">{f.label}</div>
        <div className="text-[#D4D4D4]">{f.ex}</div>
        <p className="text-[#8A8A8A]">{f.feel}</p>
      </div>
    </div>
  );
}
