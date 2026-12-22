import { useState } from 'react';
import { MathBlock } from '../../MathText';

const SIGMA = 5.670374419e-8;
const S0 = 1361;

export function GreenhouseBalanceModel() {
  const [albedo, setAlbedo] = useState(0.30);
  const [emissivity, setEmissivity] = useState(0.61); // 1.0 = bare rock; ~0.61 matches Earth +15 °C

  const tBare = Math.pow(((1 - albedo) * S0) / (4 * SIGMA), 0.25);
  const tSurf = Math.pow(((1 - albedo) * S0) / (4 * SIGMA * emissivity), 0.25);
  const cBare = tBare - 273.15;
  const cSurf = tSurf - 273.15;
  const boost = cSurf - cBare;

  const pct = (c: number) => Math.max(0, Math.min(100, ((c + 50) / 110) * 100));

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Planetary Radiation Budget · Ch. 06</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">Greenhouse Energy Balance</h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Surface Temp</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{cSurf >= 0 ? '+' : ''}{cSurf.toFixed(1)} °C</div>
        </div>
      </div>

      <MathBlock tex={`T_s = \\left(\\frac{(1 - \\alpha)\\,S_0}{4\\varepsilon\\sigma}\\right)^{1/4} = ${tSurf.toFixed(1)}\\,\\text{K} \\quad (\\Delta T_{\\text{GH}} = +${boost.toFixed(1)}\\,^\\circ\\text{C})`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5 border border-[#1A1A1A] bg-[#080808] p-5">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs tabular-nums text-[#858585]">
              <span>Bare-Rock Equilibrium (ε = 1)</span><span>{cBare.toFixed(1)} °C</span>
            </div>
            <div className="h-3 bg-[#171717] w-full relative">
              <div className="h-full bg-[#5A5A5A]" style={{ width: `${pct(cBare)}%` }} />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs tabular-nums text-[#EFEFEF]">
              <span>With Greenhouse Layer</span><span>{cSurf >= 0 ? '+' : ''}{cSurf.toFixed(1)} °C</span>
            </div>
            <div className="h-3 bg-[#171717] w-full relative">
              <div className="h-full bg-[#EFEFEF]" style={{ width: `${pct(cSurf)}%` }} />
            </div>
          </div>
          <div className="flex justify-between text-[10px] text-[#7A7A7A] tabular-nums pt-1">
            <span>−50 °C</span><span>0 °C</span><span>+30 °C</span><span>+60 °C</span>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Planetary Albedo α</span><span className="text-[#EFEFEF]">{albedo.toFixed(2)}</span></div>
            <input type="range" min={0.05} max={0.65} step={0.01} value={albedo} onChange={(e) => setAlbedo(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Effective IR Window ε (lower = thicker GH)</span><span className="text-[#EFEFEF]">{emissivity.toFixed(2)}</span></div>
            <input type="range" min={0.35} max={1.0} step={0.01} value={emissivity} onChange={(e) => setEmissivity(Number(e.target.value))} className="mono-slider" />
          </label>
          <div className="flex gap-2">
            <button type="button" onClick={() => { setAlbedo(0.30); setEmissivity(0.61); }} className="px-2.5 py-1 text-[11px] border border-[#242424] text-[#9A9A9A] hover:text-[#EFEFEF] cursor-pointer">Earth (+15 °C)</button>
            <button type="button" onClick={() => { setAlbedo(0.30); setEmissivity(1.0); }} className="px-2.5 py-1 text-[11px] border border-[#242424] text-[#9A9A9A] hover:text-[#EFEFEF] cursor-pointer">No Air (−18 °C)</button>
            <button type="button" onClick={() => { setAlbedo(0.55); setEmissivity(0.61); }} className="px-2.5 py-1 text-[11px] border border-[#242424] text-[#9A9A9A] hover:text-[#EFEFEF] cursor-pointer">Snowball</button>
          </div>
        </div>
      </div>
    </div>
  );
}
