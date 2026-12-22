import { useState } from 'react';

export function CollectiveThresholdModel() {
  const [seed, setSeed] = useState(2);
  // 10-person illustrative threshold sequence: [0,1,2,2,3,4,5,6,8,9]
  const thresholds = [0, 1, 2, 2, 3, 4, 5, 6, 8, 9];

  let active = seed;
  for (let round = 0; round < 10; round++) {
    const next = thresholds.filter((t) => t <= active).length;
    if (next === active) break;
    active = next;
  }

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Collective Action · Ch. 11</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Protest Threshold Cascade
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Final Turnout</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{active} / 10</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 grid grid-cols-5 gap-2 border border-[#1A1A1A] bg-[#080808] p-4">
          {thresholds.map((t, i) => {
            const joined = t <= active;
            return (
              <div
                key={i}
                className={`p-3 text-center border text-xs tabular-nums ${joined ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium' : 'bg-[#121212] text-[#7A7A7A] border-[#262626]'}`}
              >
                t={t}
              </div>
            );
          })}
        </div>
        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Initial Visible Seed</span><span className="text-[#EFEFEF]">{seed} people</span></div>
            <input type="range" min={0} max={9} step={1} value={seed} onChange={(e) => setSeed(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-xs text-[#9A9A9A] leading-relaxed">
            Small early nudges can stall—or cross a single threshold link and cascade instantaneously across almost the entire group.
          </p>
        </div>
      </div>
    </div>
  );
}
