import { useState } from 'react';

export function GoldenGridModel() {
  const [cols, setCols] = useState(12);
  const gutter = 6;
  const totalW = 320;
  const colW = (totalW - gutter * (cols - 1)) / cols;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Swiss Typography · Ch. 12</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Modular Editorial Grid System
          </h2>
        </div>
        <div className="flex border border-[#262626] divide-x divide-[#262626] text-xs tabular-nums">
          {[4, 6, 12].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setCols(n)}
              className={`px-3 py-1.5 cursor-pointer ${
                cols === n ? 'bg-[#EFEFEF] text-[#080808]' : 'bg-[#080808] text-[#9A9A9A]'
              }`}
            >
              {n} Cols
            </button>
          ))}
        </div>
      </div>

      <div className="border border-[#1A1A1A] bg-[#080808] p-4">
        <svg viewBox="0 0 360 150" className="w-full h-auto" role="img" aria-label="Modular Swiss column grid demonstrating aligned blocks">
          {Array.from({ length: cols }, (_, i) => (
            <rect
              key={i}
              x={20 + i * (colW + gutter)}
              y={15}
              width={colW}
              height={120}
              fill="rgba(239,239,239,0.06)"
              stroke="#262626"
              strokeWidth="0.7"
            />
          ))}
          <rect x={20} y={24} width={totalW * 0.65} height={24} fill="#EFEFEF" />
          <rect x={20} y={60} width={totalW * 0.48} height={58} fill="#2A2A2A" stroke="#6A6A6A" />
          <rect x={20 + totalW * 0.52} y={60} width={totalW * 0.48} height={28} fill="#1E1E1E" stroke="#5A5A5A" />
          <rect x={20 + totalW * 0.52} y={96} width={totalW * 0.48} height={22} fill="#1E1E1E" stroke="#5A5A5A" />
        </svg>
      </div>
      <p className="text-xs text-[#8A8A8A]">
        Consistent column divisors and gutter rhythms harmonize asymmetric headlines, prose blocks, and sidebars effortlessly.
      </p>
    </div>
  );
}
