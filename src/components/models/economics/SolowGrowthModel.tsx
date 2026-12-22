import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

export function SolowGrowthModel() {
  const [savings, setSavings] = useState(0.28);
  const [delta, setDelta] = useState(0.08);
  const alpha = 0.35;

  const kStar = Math.pow(savings / delta, 1 / (1 - alpha));
  const yStar = Math.pow(kStar, alpha);

  const w = 440; const h = 195; const padL = 42; const padR = 16; const padT = 18; const padB = 30;
  const plotW = w - padL - padR; const plotH = h - padT - padB;
  const maxK = 14; const maxY = 1.4;
  const toX = (k: number) => padL + (k / maxK) * plotW;
  const toY = (v: number) => padT + (1 - Math.min(maxY, v) / maxY) * plotH;

  const invPath = useMemo(() => {
    const pts: string[] = [];
    for (let k = 0; k <= maxK; k += 0.25) {
      pts.push(`${k === 0 ? 'M' : 'L'} ${toX(k).toFixed(1)} ${toY(savings * Math.pow(k, alpha)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [savings]);

  const depPath = `M ${toX(0)} ${toY(0)} L ${toX(maxK)} ${toY(delta * maxK)}`;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Macroeconomic Growth · Ch. 07</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Solow Steady-State Capital
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Steady-State Output y*</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{yStar.toFixed(2)}</div>
        </div>
      </div>

      <MathBlock tex={`s\\,k^{\\alpha} = \\delta\\,k \\implies k^* = (s/\\delta)^{1/(1-\\alpha)} = ${kStar.toFixed(2)}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Solow growth investment and depreciation curves">
            <path d={invPath} fill="none" stroke="#EFEFEF" strokeWidth="2.2" />
            <path d={depPath} fill="none" stroke="#7A7A7A" strokeWidth="1.6" strokeDasharray="4 3" />
            {kStar <= maxK && (
              <circle cx={toX(kStar)} cy={toY(delta * kStar)} r="4.5" fill="#EFEFEF" />
            )}
            <text x={w - padR - 4} y={padT + 14} textAnchor="end" fontSize="8.5" fill="#8A8A8A">Solid: s·f(k) · Dashed: δ·k</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Savings Rate (s)</span><span className="text-[#EFEFEF]">{(savings * 100).toFixed(0)}%</span></div>
            <input type="range" min={0.1} max={0.45} step={0.01} value={savings} onChange={(e) => setSavings(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Depreciation (δ)</span><span className="text-[#EFEFEF]">{(delta * 100).toFixed(0)}%</span></div>
            <input type="range" min={0.04} max={0.16} step={0.01} value={delta} onChange={(e) => setDelta(Number(e.target.value))} className="mono-slider" />
          </label>
        </div>
      </div>
    </div>
  );
}
