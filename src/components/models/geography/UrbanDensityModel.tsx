import { useState } from 'react';

export function UrbanDensityModel() {
  const [gamma, setGamma] = useState(0.28);
  const d0 = 24; // thousand people per km^2 at core

  const points = Array.from({ length: 21 }, (_, i) => {
    const r = i * 1;
    const d = d0 * Math.exp(-gamma * r);
    const x = 40 + r * 14.5;
    const y = 160 - (d / d0) * 130;
    return `${x},${y}`;
  }).join(' ');

  const d5 = (d0 * Math.exp(-gamma * 5)).toFixed(1);
  const d10 = (d0 * Math.exp(-gamma * 10)).toFixed(1);
  const profile = gamma > 0.35 ? 'Compact Historic Core' : gamma > 0.18 ? 'Polycentric Transit Metro' : 'Low-Density Car Sprawl';

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Clark Gradient · Ch. 10</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Urban Density Decay Curve
          </h2>
        </div>
        <label className="text-xs text-[#9A9A9A] flex items-center gap-3 tabular-nums">
          <span>Decay γ = {gamma.toFixed(2)}</span>
          <input
            type="range"
            min="0.06"
            max="0.50"
            step="0.02"
            value={gamma}
            onChange={(e) => setGamma(parseFloat(e.target.value))}
            className="w-28 accent-[#EFEFEF]"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 360 185" className="w-full h-auto" role="img" aria-label="Exponential urban density gradient from central business district">
            <line x1="40" y1="160" x2="335" y2="160" stroke="#333333" />
            <line x1="40" y1="25" x2="40" y2="160" stroke="#333333" />
            <polyline fill="none" stroke="#EFEFEF" strokeWidth="2" points={points} />
            <text x="40" y="175" fontSize="9" fill="#7A7A7A">0 km</text>
            <text x="180" y="175" fontSize="9" fill="#7A7A7A" textAnchor="middle">10 km</text>
            <text x="330" y="175" fontSize="9" fill="#7A7A7A" textAnchor="end">20 km</text>
            <text x="34" y="34" fontSize="9" fill="#7A7A7A" textAnchor="end">24k</text>
            <text x="34" y="160" fontSize="9" fill="#7A7A7A" textAnchor="end">0</text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="text-base font-medium text-[#EFEFEF]">{profile}</div>
          <div className="grid grid-cols-2 gap-3 tabular-nums">
            <div className="border border-[#1E1E1E] bg-[#080808] p-3">
              <div className="text-[#7A7A7A]">At 5 km</div>
              <div className="text-lg text-[#EFEFEF] mt-0.5">{d5}k / km²</div>
            </div>
            <div className="border border-[#1E1E1E] bg-[#080808] p-3">
              <div className="text-[#7A7A7A]">At 10 km</div>
              <div className="text-lg text-[#EFEFEF] mt-0.5">{d10}k / km²</div>
            </div>
          </div>
          <p className="text-[#9A9A9A] leading-relaxed border-t border-[#1A1A1A] pt-3">
            High transport friction yields steep decay (γ). Cheap highway commuting and strict core height caps flatten the curve outward.
          </p>
        </div>
      </div>
    </div>
  );
}
