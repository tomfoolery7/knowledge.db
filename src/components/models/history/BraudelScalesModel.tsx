import { useState } from 'react';

const SCALES = [
  { id: 'event', label: 'Events (Days–Years)', span: 'Individual decisions, battles, treaties', examples: '1789 Storming of Bastille · 1914 Sarajevo · 1989 Berlin Wall', driver: 'Contingency & leadership' },
  { id: 'conjuncture', label: 'Conjunctures (Decades)', span: 'Economic cycles, demographic waves, regimes', examples: 'Cold War bipolarity · Postwar boom · Interwar depression', driver: 'Institutions & markets' },
  { id: 'longue', label: 'Longue Durée (Centuries)', span: 'Climate, geography, crops, deep trade routes', examples: 'Monsoon winds · Mediterranean basin · Fossil energy shift', driver: 'Ecology & geology' },
];

export function BraudelScalesModel() {
  const [active, setActive] = useState('longue');
  const current = SCALES.find((s) => s.id === active) ?? SCALES[2];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Historical Method · Ch. 01</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Annales Time-Scale Strata
          </h2>
        </div>
        <div className="text-right text-xs text-[#8A8A8A]">{current.driver}</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="Three nested time scales of history">
            <rect x="20" y="18" width="380" height="36" fill={active === 'event' ? '#EFEFEF' : '#141414'} stroke="#333333" onClick={() => setActive('event')} className="cursor-pointer" />
            <text x="210" y="40" textAnchor="middle" fontSize="10.5" fill={active === 'event' ? '#080808' : '#C8C8C8'} className="pointer-events-none">Events (Surface Ripple — Days to Years)</text>

            <rect x="20" y="66" width="380" height="44" fill={active === 'conjuncture' ? '#EFEFEF' : '#121212'} stroke="#333333" onClick={() => setActive('conjuncture')} className="cursor-pointer" />
            <text x="210" y="92" textAnchor="middle" fontSize="10.5" fill={active === 'conjuncture' ? '#080808' : '#C8C8C8'} className="pointer-events-none">Conjunctures (Cycles — Decades to Generations)</text>

            <rect x="20" y="122" width="380" height="40" fill={active === 'longue' ? '#EFEFEF' : '#101010'} stroke="#333333" onClick={() => setActive('longue')} className="cursor-pointer" />
            <text x="210" y="146" textAnchor="middle" fontSize="10.5" fill={active === 'longue' ? '#080808' : '#C8C8C8'} className="pointer-events-none">Longue Durée (Deep Structure — Centuries to Millennia)</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="flex flex-col gap-2">
            {SCALES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(s.id)}
                className={`py-2 px-3 text-left text-xs border cursor-pointer ${active === s.id ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium' : 'bg-[#080808] text-[#EFEFEF] border-[#2C2C2C]'}`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="border-t border-[#1A1A1A] pt-3 space-y-1.5 text-xs">
            <div className="text-[#EFEFEF]">{current.span}</div>
            <div className="text-[#8A8A8A]">{current.examples}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
