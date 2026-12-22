import { useState } from 'react';

type Mode = 'thirds' | 'center' | 'golden';

const MODES: Record<Mode, { label: string; fx: number; fy: number; desc: string }> = {
  thirds: { label: 'Rule of Thirds', fx: 120, fy: 67, desc: 'Off-center 1/3 intersections create active asymmetric visual tension across quiet negative space.' },
  center: { label: 'Centered Symmetry', fx: 180, fy: 100, desc: 'Dead-center anchors convey monumental stillness, calm ritual, and formal authority.' },
  golden: { label: 'Golden Ratio (φ)', fx: 137, fy: 76, desc: 'Subtle 0.382 / 0.618 subdivision shifts focus slightly inward from thirds for organic poise.' },
};

export function RuleOfThirdsModel() {
  const [mode, setMode] = useState<Mode>('thirds');
  const m = MODES[mode];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Spatial Balance · Ch. 01</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Compositional Focal Grid
          </h2>
        </div>
        <div className="flex border border-[#262626] divide-x divide-[#262626] text-xs">
          {(['thirds', 'center', 'golden'] as Mode[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`px-3 py-1.5 cursor-pointer ${
                mode === id ? 'bg-[#EFEFEF] text-[#080808]' : 'bg-[#080808] text-[#9A9A9A]'
              }`}
            >
              {id === 'thirds' ? 'Thirds' : id === 'center' ? 'Center' : 'Golden'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 360 200" className="w-full h-auto" role="img" aria-label="Compositional grid comparing rule of thirds, center, and golden ratio focal anchors">
            <rect x="0" y="0" width="360" height="200" fill="none" stroke="#3A3A3A" strokeWidth="1" />
            {mode === 'thirds' && (
              <>
                <line x1="120" y1="0" x2="120" y2="200" stroke="#333333" strokeDasharray="3 3" />
                <line x1="240" y1="0" x2="240" y2="200" stroke="#333333" strokeDasharray="3 3" />
                <line x1="0" y1="67" x2="360" y2="67" stroke="#333333" strokeDasharray="3 3" />
                <line x1="0" y1="133" x2="360" y2="133" stroke="#333333" strokeDasharray="3 3" />
              </>
            )}
            {mode === 'center' && (
              <>
                <line x1="180" y1="0" x2="180" y2="200" stroke="#333333" strokeDasharray="3 3" />
                <line x1="0" y1="100" x2="360" y2="100" stroke="#333333" strokeDasharray="3 3" />
              </>
            )}
            {mode === 'golden' && (
              <>
                <line x1="137" y1="0" x2="137" y2="200" stroke="#333333" strokeDasharray="3 3" />
                <line x1="223" y1="0" x2="223" y2="200" stroke="#333333" strokeDasharray="3 3" />
                <line x1="0" y1="76" x2="360" y2="76" stroke="#333333" strokeDasharray="3 3" />
                <line x1="0" y1="124" x2="360" y2="124" stroke="#333333" strokeDasharray="3 3" />
              </>
            )}
            <circle cx={m.fx} cy={m.fy} r="14" fill="#EFEFEF" />
            <rect x={mode === 'center' ? 105 : 230} y={136} width="76" height="8" fill="#3A3A3A" />
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-2 text-xs">
          <div className="text-base font-medium text-[#EFEFEF]">{m.label}</div>
          <p className="text-[#9A9A9A] leading-relaxed border-t border-[#1A1A1A] pt-3">{m.desc}</p>
        </div>
      </div>
    </div>
  );
}
