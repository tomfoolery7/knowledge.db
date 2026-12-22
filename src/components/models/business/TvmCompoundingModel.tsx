import { useState } from 'react';

export function TvmCompoundingModel() {
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(20);
  const r = rate / 100;
  const maxFv = 100 * Math.pow(1.15, 30);

  const compPts = Array.from({ length: years + 1 }, (_, t) => {
    const val = 100 * Math.pow(1 + r, t);
    const x = 40 + (t / 30) * 290;
    const y = 160 - Math.min(130, (val / maxFv) * 130 * 2.2);
    return `${x},${y}`;
  }).join(' ');

  const simplePts = Array.from({ length: years + 1 }, (_, t) => {
    const val = 100 * (1 + r * t);
    const x = 40 + (t / 30) * 290;
    const y = 160 - Math.min(130, (val / maxFv) * 130 * 2.2);
    return `${x},${y}`;
  }).join(' ');

  const fv = 100 * Math.pow(1 + r, years);
  const pvOf100 = 100 / Math.pow(1 + r, years);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Time Value of Money · Ch. 04</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Compounding vs. Discounting
          </h2>
        </div>
        <div className="flex flex-wrap gap-4 text-xs text-[#9A9A9A] tabular-nums">
          <label className="flex items-center gap-2">
            <span>Rate {rate}%</span>
            <input type="range" min="1" max="14" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-20 accent-[#EFEFEF]" />
          </label>
          <label className="flex items-center gap-2">
            <span>{years} yrs</span>
            <input type="range" min="5" max="30" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-20 accent-[#EFEFEF]" />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 360 185" className="w-full h-auto" role="img" aria-label="Compound growth versus simple interest trajectory">
            <line x1="40" y1="160" x2="335" y2="160" stroke="#333333" />
            <line x1="40" y1="25" x2="40" y2="160" stroke="#333333" />
            <polyline fill="none" stroke="#EFEFEF" strokeWidth="2" points={compPts} />
            <polyline fill="none" stroke="#7A7A7A" strokeWidth="1.5" strokeDasharray="4 3" points={simplePts} />
            <text x="48" y="34" fontSize="9" fill="#EFEFEF">— Compound</text>
            <text x="120" y="34" fontSize="9" fill="#858585">-- Simple</text>
            <text x="40" y="175" fontSize="9" fill="#7A7A7A">0y</text>
            <text x="330" y="175" fontSize="9" fill="#7A7A7A" textAnchor="end">30y</text>
          </svg>
        </div>
        <div className="lg:col-span-5 grid grid-cols-1 gap-3 text-xs tabular-nums">
          <div className="border border-[#1E1E1E] bg-[#080808] p-3">
            <div className="text-[#7A7A7A]">Future Value of $100 today</div>
            <div className="text-xl text-[#EFEFEF] mt-0.5">${fv.toFixed(0)}</div>
          </div>
          <div className="border border-[#1E1E1E] bg-[#080808] p-3">
            <div className="text-[#7A7A7A]">Present Value of $100 in {years} yrs</div>
            <div className="text-xl text-[#EFEFEF] mt-0.5">${pvOf100.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
