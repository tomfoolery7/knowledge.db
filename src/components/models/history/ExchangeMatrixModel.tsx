import { useState } from 'react';

type FlowId = 'am-eu' | 'eu-am' | 'af-am';

const FLOWS: Record<FlowId, { label: string; items: string; impact: string }> = {
  'am-eu': { label: 'Americas → Afro-Eurasia', items: 'Potato · Maize · Cassava · Tomato · Cacao · Tobacco', impact: 'Multiplied global caloric yields, triggering sustained European, African, and Chinese population surges.' },
  'eu-am': { label: 'Afro-Eurasia → Americas', items: 'Smallpox · Measles · Wheat · Cattle · Horses · Sugarcane', impact: 'Unfamiliar pathogens caused catastrophic Indigenous collapse; horses reshaped Great Plains mobility.' },
  'af-am': { label: 'Africa → Americas (Forced)', items: '~12.5M enslaved people · Rice cultivation · Music & oral traditions', impact: 'Forced plantation labor built early Atlantic wealth while inflicting devastating demographic loss on West/Central Africa.' },
};

export function ExchangeMatrixModel() {
  const [flow, setFlow] = useState<FlowId>('am-eu');
  const current = FLOWS[flow];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Early Modern World · Ch. 07</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Columbian Exchange &amp; Silver Triangle
          </h2>
        </div>
        <div className="text-xs text-[#8A8A8A]">Post-1492 Ecological Fusion</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 420 180" className="w-full h-auto" role="img" aria-label="Triangular oceanic exchange across Americas, Europe, and Africa">
            <circle cx="85" cy="95" r="32" fill="#141414" stroke="#EFEFEF" strokeWidth="1.5" />
            <text x="85" y="99" textAnchor="middle" fontSize="9.5" fill="#EFEFEF">Americas</text>

            <circle cx="325" cy="48" r="28" fill="#141414" stroke="#EFEFEF" strokeWidth="1.5" />
            <text x="325" y="52" textAnchor="middle" fontSize="9.5" fill="#EFEFEF">Eurasia</text>

            <circle cx="315" cy="138" r="26" fill="#141414" stroke="#EFEFEF" strokeWidth="1.5" />
            <text x="315" y="142" textAnchor="middle" fontSize="9.5" fill="#EFEFEF">Africa</text>

            <line x1="118" y1="86" x2="296" y2="52" stroke={flow === 'am-eu' ? '#EFEFEF' : '#3A3A3A'} strokeWidth={flow === 'am-eu' ? '2.5' : '1.2'} />
            <line x1="298" y1="58" x2="117" y2="96" stroke={flow === 'eu-am' ? '#EFEFEF' : '#3A3A3A'} strokeWidth={flow === 'eu-am' ? '2.5' : '1.2'} strokeDasharray="4 3" />
            <line x1="289" y1="134" x2="116" y2="104" stroke={flow === 'af-am' ? '#EFEFEF' : '#3A3A3A'} strokeWidth={flow === 'af-am' ? '2.5' : '1.2'} />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="flex flex-col gap-2">
            {(Object.keys(FLOWS) as FlowId[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setFlow(k)}
                className={`py-2 px-3 text-left text-xs border cursor-pointer ${flow === k ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium' : 'bg-[#080808] text-[#EFEFEF] border-[#2C2C2C]'}`}
              >
                {FLOWS[k].label}
              </button>
            ))}
          </div>
          <div className="border-t border-[#1A1A1A] pt-3 space-y-1.5 text-xs">
            <div className="text-[#EFEFEF] font-medium">{current.items}</div>
            <p className="text-[#9A9A9A] leading-relaxed">{current.impact}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
