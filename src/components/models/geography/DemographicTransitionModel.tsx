import { useState } from 'react';

const STAGES = [
  { stage: 1, title: 'High Stationary', cbr: 40, cdr: 39, note: 'High birth and death rates offset; slow, volatile total population.' },
  { stage: 2, title: 'Early Expanding', cbr: 39, cdr: 18, note: 'Sanitation and medicine cut mortality sharply; birth rates lag, driving rapid growth.' },
  { stage: 3, title: 'Late Expanding', cbr: 24, cdr: 10, note: 'Urbanization and female education pull fertility downward toward replacement.' },
  { stage: 4, title: 'Low Stationary', cbr: 13, cdr: 10, note: 'Low vital rates stabilize total population with balanced middle-aged cohorts.' },
  { stage: 5, title: 'Sub-Replacement', cbr: 9, cdr: 12, note: 'Low fertility falls below mortality; society ages rapidly unless offset by migration.' },
];

export function DemographicTransitionModel() {
  const [selected, setSelected] = useState(2);
  const cur = STAGES[selected - 1];

  const cbrPoints = STAGES.map((s, i) => `${50 + i * 65},${160 - s.cbr * 3}`).join(' ');
  const cdrPoints = STAGES.map((s, i) => `${50 + i * 65},${160 - s.cdr * 3}`).join(' ');

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Vital Rates · Ch. 06</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Demographic Transition Model
          </h2>
        </div>
        <div className="flex border border-[#262626] divide-x divide-[#262626] text-xs">
          {STAGES.map((s) => (
            <button
              key={s.stage}
              type="button"
              onClick={() => setSelected(s.stage)}
              className={`px-3 py-1.5 tabular-nums transition-colors cursor-pointer ${
                selected === s.stage ? 'bg-[#EFEFEF] text-[#080808]' : 'bg-[#080808] text-[#9A9A9A] hover:text-[#EFEFEF]'
              }`}
            >
              S{s.stage}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 360 185" className="w-full h-auto" role="img" aria-label="Birth and death rate curves across five demographic transition stages">
            <rect x={50 + (selected - 1) * 65 - 24} y={20} width={48} height={140} fill="rgba(239,239,239,0.06)" stroke="#333333" strokeDasharray="2 2" />
            <line x1="35" y1="160" x2="340" y2="160" stroke="#333333" />
            <line x1="35" y1="20" x2="35" y2="160" stroke="#333333" />
            <polyline fill="none" stroke="#EFEFEF" strokeWidth="2" points={cbrPoints} />
            <polyline fill="none" stroke="#858585" strokeWidth="2" strokeDasharray="5 3" points={cdrPoints} />
            {STAGES.map((s, i) => (
              <g key={s.stage} onClick={() => setSelected(s.stage)} className="cursor-pointer">
                <circle cx={50 + i * 65} cy={160 - s.cbr * 3} r={selected === s.stage ? 4.5 : 3} fill="#EFEFEF" />
                <circle cx={50 + i * 65} cy={160 - s.cdr * 3} r={selected === s.stage ? 4.5 : 3} fill="#858585" />
                <text x={50 + i * 65} y="176" textAnchor="middle" fontSize="9.5" fill={selected === s.stage ? '#EFEFEF' : '#7A7A7A'}>
                  S{s.stage}
                </text>
              </g>
            ))}
            <text x="275" y="34" fontSize="9" fill="#EFEFEF">— Birth Rate (CBR)</text>
            <text x="275" y="48" fontSize="9" fill="#858585">-- Death Rate (CDR)</text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="text-base font-medium text-[#EFEFEF]">Stage {cur.stage}: {cur.title}</div>
          <div className="grid grid-cols-2 gap-3 pt-1 tabular-nums">
            <div className="border border-[#1E1E1E] bg-[#080808] p-3">
              <div className="text-[#7A7A7A]">CBR / 1,000</div>
              <div className="text-lg text-[#EFEFEF] mt-0.5">{cur.cbr}</div>
            </div>
            <div className="border border-[#1E1E1E] bg-[#080808] p-3">
              <div className="text-[#7A7A7A]">CDR / 1,000</div>
              <div className="text-lg text-[#EFEFEF] mt-0.5">{cur.cdr}</div>
            </div>
          </div>
          <div className="text-[#858585] tabular-nums">
            Natural increase: <span className="text-[#EFEFEF]">{cur.cbr - cur.cdr > 0 ? '+' : ''}{cur.cbr - cur.cdr}</span> per 1,000
          </div>
          <p className="text-[#9A9A9A] leading-relaxed border-t border-[#1A1A1A] pt-3">{cur.note}</p>
        </div>
      </div>
    </div>
  );
}
