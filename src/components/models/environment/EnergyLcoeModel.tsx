import { useState } from 'react';
import { MathBlock } from '../../MathText';

interface SourceSpec {
  id: string;
  label: string;
  capexPerKW: number;
  opexPerKWYr: number;
  defaultCF: number;
  fuelPerMWh: number;
}

const SOURCES: SourceSpec[] = [
  { id: 'solar', label: 'Utility Solar PV', capexPerKW: 1100, opexPerKWYr: 18, defaultCF: 24, fuelPerMWh: 0 },
  { id: 'wind', label: 'Onshore Wind', capexPerKW: 1500, opexPerKWYr: 32, defaultCF: 38, fuelPerMWh: 0 },
  { id: 'nuclear', label: 'Firm Nuclear', capexPerKW: 6800, opexPerKWYr: 120, defaultCF: 90, fuelPerMWh: 9 },
];

export function EnergyLcoeModel() {
  const [discountPct, setDiscountPct] = useState(6);
  const [lifeYrs, setLifeYrs] = useState(30);
  const [solarCF, setSolarCF] = useState(24);

  const r = discountPct / 100;
  const crf = r === 0 ? 1 / lifeYrs : (r * Math.pow(1 + r, lifeYrs)) / (Math.pow(1 + r, lifeYrs) - 1);

  const compute = (s: SourceSpec) => {
    const cf = s.id === 'solar' ? solarCF : s.defaultCF;
    const mwhYr = 8.76 * (cf / 100);
    const annualized = s.capexPerKW * crf + s.opexPerKWYr;
    return { lcoe: annualized / mwhYr + s.fuelPerMWh, cf };
  };

  const results = SOURCES.map((s) => ({ ...s, ...compute(s) }));
  const maxVal = Math.max(120, ...results.map((x) => x.lcoe));

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Energy Systems · Ch. 12</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Levelized Cost of Energy (LCOE)
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Capital Recovery Factor</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{(crf * 100).toFixed(2)}%</div>
        </div>
      </div>

      <MathBlock tex={`\\text{LCOE} = \\frac{\\text{Capex}\\cdot\\text{CRF}(r,n) + \\text{Opex}}{8.76\\cdot\\text{CF}} + \\text{Fuel}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-5 space-y-4">
          {results.map((row) => (
            <div key={row.id} className="space-y-1.5">
              <div className="flex justify-between text-xs tabular-nums">
                <span className="text-[#C8C8C8]">{row.label} <span className="text-[#7A7A7A]">(CF {row.cf}%)</span></span>
                <span className="text-[#EFEFEF] font-medium">${row.lcoe.toFixed(0)} / MWh</span>
              </div>
              <div className="w-full h-3 bg-[#151515]">
                <div className="h-full bg-[#EFEFEF]" style={{ width: `${Math.min(100, (row.lcoe / maxVal) * 100)}%` }} />
              </div>
            </div>
          ))}
          <p className="text-[11px] text-[#7A7A7A] pt-2 border-t border-[#161616]">
            Illustrative plant-gate estimates exclude grid firming, batteries, and transmission build-out.
          </p>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Discount Rate (r)</span><span className="text-[#EFEFEF]">{discountPct}%</span></div>
            <input type="range" min={2} max={12} step={0.5} value={discountPct} onChange={(e) => setDiscountPct(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Asset Lifetime (n)</span><span className="text-[#EFEFEF]">{lifeYrs} yrs</span></div>
            <input type="range" min={15} max={50} step={5} value={lifeYrs} onChange={(e) => setLifeYrs(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Solar Capacity Factor</span><span className="text-[#EFEFEF]">{solarCF}%</span></div>
            <input type="range" min={12} max={36} step={1} value={solarCF} onChange={(e) => setSolarCF(Number(e.target.value))} className="mono-slider" />
          </label>
        </div>
      </div>
    </div>
  );
}
