import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

export function MsyFisheryModel() {
  const [harvestRate, setHarvestRate] = useState(25);
  const k = 100;
  const r = 1.0;
  const msy = (r * k) / 4; // 25

  const w = 440;
  const h = 195;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const toX = (n: number) => padL + (n / k) * plotW;
  const toY = (g: number) => padT + (1 - g / 32) * plotH;

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let n = 0; n <= k; n += 2) {
      const g = r * n * (1 - n / k);
      pts.push(`${n === 0 ? 'M' : 'L'} ${toX(n).toFixed(1)} ${toY(g).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const overfished = harvestRate > msy;
  const disc = Math.max(0, 1 - (4 * harvestRate) / (r * k));
  const eqHigh = (k / 2) * (1 + Math.sqrt(disc));
  const eqLow = (k / 2) * (1 - Math.sqrt(disc));

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Fisheries Ecology · Ch. 08</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Maximum Sustainable Yield (MSY)
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">{overfished ? 'Stock Collapse!' : 'Stable Equilibrium'}</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{overfished ? '0%' : `${eqHigh.toFixed(0)}% K`}</div>
        </div>
      </div>

      <MathBlock tex={`\\text{MSY} = \\frac{rK}{4} = ${msy.toFixed(0)}\\,\\text{kt/yr} \\quad \\text{at } N = K/2 = 50\\%`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Logistic surplus growth curve and harvest rate">
            {[0, 10, 20, 30].map((v) => (
              <g key={v}>
                <line x1={padL} y1={toY(v)} x2={w - padR} y2={toY(v)} stroke="#161616" />
                <text x={padL - 8} y={toY(v) + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{v}</text>
              </g>
            ))}
            {[0, 25, 50, 75, 100].map((n) => (
              <text key={n} x={toX(n)} y={h - padB + 15} textAnchor="middle" fontSize="9" fill="#7A7A7A">{n}%</text>
            ))}
            <path d={curvePath} fill="none" stroke="#EFEFEF" strokeWidth="2.2" />
            <line x1={padL} y1={toY(harvestRate)} x2={w - padR} y2={toY(harvestRate)} stroke="#8A8A8A" strokeWidth="1.6" strokeDasharray="4 3" />
            {!overfished && (
              <>
                <circle cx={toX(eqHigh)} cy={toY(harvestRate)} r="4.5" fill="#EFEFEF" />
                <circle cx={toX(eqLow)} cy={toY(harvestRate)} r="4" fill="#080808" stroke="#EFEFEF" strokeWidth="1.6" />
              </>
            )}
            <text x={toX(50)} y={toY(msy) - 8} textAnchor="middle" fontSize="8.5" fill="#B8B8B8">MSY (K/2)</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Annual Harvest Quota</span><span className="text-[#EFEFEF]">{harvestRate} kt/yr</span></div>
            <input type="range" min={5} max={31} step={1} value={harvestRate} onChange={(e) => setHarvestRate(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-xs text-[#9A9A9A] leading-relaxed border-t border-[#1A1A1A] pt-3">
            Solid dot: stable stock equilibrium. Hollow dot: unstable tipping point—dropping below it collapses the fishery even under constant quota.
          </p>
        </div>
      </div>
    </div>
  );
}
