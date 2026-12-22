import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

export function LogisticGrowthModel() {
  const [r, setR] = useState(0.6);
  const [k, setK] = useState(800);
  const n0 = 40;

  const w = 440; const h = 195; const padL = 44; const padR = 16; const padT = 18; const padB = 30;
  const plotW = w - padL - padR; const plotH = h - padT - padB;
  const tMax = 16;
  const toX = (t: number) => padL + (t / tMax) * plotW;
  const toY = (n: number) => padT + (1 - n / 1100) * plotH;

  const path = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const t = (i / 80) * tMax;
      const n = k / (1 + ((k - n0) / n0) * Math.exp(-r * t));
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(t).toFixed(1)} ${toY(n).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [r, k]);

  const tHalf = Math.log((k - n0) / n0) / r;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Population Ecology · Ch. 12</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">Logistic Carrying Capacity</h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Peak Growth at K/2</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">t ≈ {Math.max(0, tHalf).toFixed(1)}</div>
        </div>
      </div>

      <MathBlock tex={`\\frac{dN}{dt} = ${r.toFixed(2)}\\,N\\!\\left(1 - \\frac{N}{${k}}\\right), \\qquad \\max\\!\\left(\\frac{dN}{dt}\\right) = ${((r * k) / 4).toFixed(0)}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Logistic population growth S-curve">
            <line x1={padL} y1={toY(k)} x2={w - padR} y2={toY(k)} stroke="#5A5A5A" strokeDasharray="4 3" />
            {[0, 250, 500, 750, 1000].map((v) => (
              <g key={v}>
                <line x1={padL} y1={toY(v)} x2={w - padR} y2={toY(v)} stroke="#161616" />
                <text x={padL - 8} y={toY(v) + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{v}</text>
              </g>
            ))}
            {[0, 4, 8, 12, 16].map((t) => (
              <text key={t} x={toX(t)} y={h - padB + 15} textAnchor="middle" fontSize="9" fill="#7A7A7A">{t}</text>
            ))}
            <path d={path} fill="none" stroke="#EFEFEF" strokeWidth="2" />
            {tHalf > 0 && tHalf < tMax && <circle cx={toX(tHalf)} cy={toY(k / 2)} r="4" fill="#EFEFEF" />}
            <text x={w - padR - 4} y={toY(k) - 5} textAnchor="end" fontSize="9" fill="#8A8A8A">K = {k}</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Intrinsic Growth Rate r</span><span className="text-[#EFEFEF]">{r.toFixed(2)}</span></div>
            <input type="range" min={0.2} max={1.4} step={0.05} value={r} onChange={(e) => setR(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Carrying Capacity K</span><span className="text-[#EFEFEF]">{k}</span></div>
            <input type="range" min={300} max={1000} step={25} value={k} onChange={(e) => setK(Number(e.target.value))} className="mono-slider" />
          </label>
        </div>
      </div>
    </div>
  );
}
