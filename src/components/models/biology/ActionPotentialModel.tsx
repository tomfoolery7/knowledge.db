import { useState } from 'react';

interface Phase { id: string; label: string; t: number; mv: number; note: string }
const PHASES: Phase[] = [
  { id: 'rest', label: 'Resting', t: 0.4, mv: -70, note: 'Na⁺/K⁺ ATPase pumps and K⁺ leak channels maintain −70 mV polarization.' },
  { id: 'thresh', label: 'Threshold', t: 1.15, mv: -55, note: 'Graded synaptic inputs cross −55 mV, opening voltage-gated Na⁺ channels.' },
  { id: 'peak', label: 'Depolarization Peak', t: 1.65, mv: 35, note: 'Rapid Na⁺ influx drives membrane voltage toward +35 mV before inactivation.' },
  { id: 'repol', label: 'Repolarization', t: 2.35, mv: -45, note: 'Delayed K⁺ channels open wide, carrying positive charge back outward.' },
  { id: 'hyper', label: 'Refractory Undershoot', t: 3.1, mv: -80, note: 'Brief K⁺ overshoot prevents backward spikes and caps peak firing rate.' },
];

export function ActionPotentialModel() {
  const [active, setActive] = useState<Phase>(PHASES[2]);

  const w = 440; const h = 195; const padL = 44; const padR = 16; const padT = 18; const padB = 30;
  const plotW = w - padL - padR; const plotH = h - padT - padB;
  const toX = (t: number) => padL + (t / 4.5) * plotW;
  const toY = (mv: number) => padT + ((50 - mv) / 145) * plotH;

  const trace = 'M ' + [
    [0, -70], [0.7, -70], [1.05, -62], [1.15, -55], [1.35, -10], [1.55, 28],
    [1.65, 35], [1.85, 22], [2.15, -18], [2.35, -45], [2.65, -72], [3.1, -80], [3.65, -74], [4.5, -70],
  ].map(([t, mv]) => `${toX(t).toFixed(1)} ${toY(mv).toFixed(1)}`).join(' L ');

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Excitable Membrane · Ch. 11</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">All-or-None Action Potential</h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">{active.label}</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{active.mv > 0 ? `+${active.mv}` : active.mv} mV</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {PHASES.map((ph) => (
          <button key={ph.id} type="button" onClick={() => setActive(ph)} className={`px-3 py-1.5 text-xs border cursor-pointer transition-colors ${active.id === ph.id ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]' : 'text-[#858585] border-[#242424] hover:text-[#EFEFEF]'}`}>
            {ph.label}
          </button>
        ))}
      </div>

      <div className="border border-[#1A1A1A] bg-[#080808] p-4">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Neuron action potential membrane voltage trace">
          {[-80, -55, 0, 35].map((mv) => (
            <g key={mv}>
              <line x1={padL} y1={toY(mv)} x2={w - padR} y2={toY(mv)} stroke={mv === -55 ? '#555555' : '#181818'} strokeDasharray={mv === -55 ? '3 3' : undefined} />
              <text x={padL - 8} y={toY(mv) + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{mv}mV</text>
            </g>
          ))}
          {[0, 1, 2, 3, 4].map((t) => (
            <text key={t} x={toX(t)} y={h - padB + 15} textAnchor="middle" fontSize="9" fill="#7A7A7A">{t} ms</text>
          ))}
          <path d={trace} fill="none" stroke="#EFEFEF" strokeWidth="2.2" />
          <circle cx={toX(active.t)} cy={toY(active.mv)} r="5" fill="#EFEFEF" />
          <text x={w - padR - 4} y={toY(-55) - 5} textAnchor="end" fontSize="8.5" fill="#858585">Threshold (−55 mV)</text>
        </svg>
      </div>

      <p className="text-sm text-[#A8A8A8] leading-relaxed">{active.note}</p>
    </div>
  );
}
