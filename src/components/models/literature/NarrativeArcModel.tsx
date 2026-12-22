import { useState } from 'react';

const BEATS = [
  { id: 0, x: 40, y: 145, label: 'Exposition', note: 'Baseline world, voice, and central instability introduced.' },
  { id: 1, x: 105, y: 120, label: 'Inciting Incident', note: 'Disturbance forcing the protagonist out of equilibrium.' },
  { id: 2, x: 185, y: 40, label: 'Climax', note: 'Peak irreversible confrontation resolving the core tension.' },
  { id: 3, x: 255, y: 95, label: 'Falling Action', note: 'Aftermath consequences ripple through relationships.' },
  { id: 4, x: 320, y: 135, label: 'Denouement', note: 'New equilibrium—or deliberate ambiguous modern resonance.' },
];

export function NarrativeArcModel() {
  const [beat, setBeat] = useState(2);
  const b = BEATS[beat];
  const pts = BEATS.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="border-b border-[#1E1E1E] pb-5">
        <p className="text-xs font-sans tabular-nums text-[#858585]">Freytag Architecture · Ch. 08</p>
        <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
          Narrative Tension Curve
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 360 175" className="w-full h-auto" role="img" aria-label="Five-stage dramatic narrative tension arc">
            <line x1="25" y1="155" x2="335" y2="155" stroke="#333333" />
            <polyline fill="none" stroke="#EFEFEF" strokeWidth="2" points={pts} />
            {BEATS.map((p) => (
              <g key={p.id} onClick={() => setBeat(p.id)} className="cursor-pointer">
                <circle cx={p.x} cy={p.y} r={beat === p.id ? 7 : 4.5} fill={beat === p.id ? '#EFEFEF' : '#141414'} stroke="#EFEFEF" strokeWidth="1.5" />
                <text x={p.x} y="169" textAnchor="middle" fontSize="8" fill={beat === p.id ? '#EFEFEF' : '#7A7A7A'}>
                  {p.id + 1}
                </text>
              </g>
            ))}
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="text-base font-medium text-[#EFEFEF]">{b.id + 1}. {b.label}</div>
          <p className="text-[#9A9A9A] leading-relaxed border-t border-[#1A1A1A] pt-3">{b.note}</p>
        </div>
      </div>
    </div>
  );
}
