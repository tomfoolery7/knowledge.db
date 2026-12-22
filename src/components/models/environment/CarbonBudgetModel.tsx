import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

export function CarbonBudgetModel() {
  const [netZeroYear, setNetZeroYear] = useState(2050);
  const currentEmissions = 40; // GtCO2/yr
  const startYear = 2025;
  const endYear = 2080;
  const budget15C = 450; // illustrative GtCO2 remaining for 1.5C
  const budget20C = 1150;

  const span = Math.max(5, netZeroYear - startYear);
  const cumulative = 0.5 * currentEmissions * span;

  const w = 440;
  const h = 195;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const toX = (yr: number) => padL + ((yr - startYear) / (endYear - startYear)) * plotW;
  const toY = (e: number) => padT + (1 - e / 48) * plotH;

  const areaPath = useMemo(() => {
    return `M ${toX(startYear)} ${toY(0)} L ${toX(startYear)} ${toY(currentEmissions)} L ${toX(Math.min(endYear, netZeroYear))} ${toY(0)} Z`;
  }, [netZeroYear]);

  const verdict = cumulative <= budget15C ? 'Within 1.5°C Envelope' : cumulative <= budget20C ? '1.5–2.0°C Corridor' : 'Exceeds 2.0°C Budget';

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Climate Mitigation · Ch. 11</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Cumulative Carbon Budget Pathway
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">{verdict}</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{cumulative.toFixed(0)} GtCO₂</div>
        </div>
      </div>

      <MathBlock tex={`\\sum E_{\\text{CO}_2} \\approx \\frac{1}{2}\\,E_0\\,(Y_{\\text{net-zero}} - Y_0) = ${cumulative.toFixed(0)}\\,\\text{GtCO}_2`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Linear emissions drawdown triangle showing cumulative CO2 emitted">
            {[0, 10, 20, 30, 40].map((v) => (
              <g key={v}>
                <line x1={padL} y1={toY(v)} x2={w - padR} y2={toY(v)} stroke="#161616" />
                <text x={padL - 8} y={toY(v) + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{v}</text>
              </g>
            ))}
            {[2025, 2040, 2055, 2070, 2080].map((yr) => (
              <text key={yr} x={toX(yr)} y={h - padB + 15} textAnchor="middle" fontSize="9" fill="#7A7A7A">{yr}</text>
            ))}
            <path d={areaPath} fill="#1E1E1E" stroke="#EFEFEF" strokeWidth="2" />
            <text x={padL + 6} y={padT + 12} fontSize="8.5" fill="#8A8A8A">Annual GtCO₂/yr (area = cumulative budget)</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Net-Zero Target Year</span><span className="text-[#EFEFEF]">{netZeroYear}</span></div>
            <input type="range" min={2035} max={2080} step={1} value={netZeroYear} onChange={(e) => setNetZeroYear(Number(e.target.value))} className="mono-slider" />
          </label>
          <div className="grid grid-cols-2 gap-3 border-t border-[#1A1A1A] pt-3 text-xs tabular-nums">
            <div><div className="text-[#7A7A7A]">Linear Annual Cut</div><div className="text-[#EFEFEF] font-medium mt-0.5">{(currentEmissions / span).toFixed(2)} Gt/yr</div></div>
            <div><div className="text-[#7A7A7A]">vs. 1.5°C Budget</div><div className="text-[#EFEFEF] font-medium mt-0.5">{cumulative <= budget15C ? 'Pass' : `+${(cumulative - budget15C).toFixed(0)} Gt`}</div></div>
          </div>
        </div>
      </div>
    </div>
  );
}
