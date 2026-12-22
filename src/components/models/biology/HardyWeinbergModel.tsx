import { useState } from 'react';
import { MathBlock } from '../../MathText';

export function HardyWeinbergModel() {
  const [p, setP] = useState(0.5);
  const q = 1 - p;
  const p2 = p * p;
  const pq2 = 2 * p * q;
  const q2 = q * q;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Population Genetics · Ch. 06</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">Hardy–Weinberg Equilibrium</h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Heterozygotes (2pq)</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{(pq2 * 100).toFixed(1)}%</div>
        </div>
      </div>

      <MathBlock tex={`p^2 + 2pq + q^2 = ${p2.toFixed(3)} + ${pq2.toFixed(3)} + ${q2.toFixed(3)} = 1.000`} />

      <div className="space-y-5">
        <div className="flex h-10 w-full border border-[#242424] overflow-hidden">
          <div style={{ width: `${p2 * 100}%` }} className="bg-[#EFEFEF] text-[#080808] flex items-center justify-center text-[11px] font-semibold tabular-nums">
            {p2 > 0.12 ? `AA ${(p2 * 100).toFixed(0)}%` : ''}
          </div>
          <div style={{ width: `${pq2 * 100}%` }} className="bg-[#6A6A6A] text-[#080808] flex items-center justify-center text-[11px] font-semibold tabular-nums">
            {pq2 > 0.12 ? `Aa ${(pq2 * 100).toFixed(0)}%` : ''}
          </div>
          <div style={{ width: `${q2 * 100}%` }} className="bg-[#1C1C1C] text-[#EFEFEF] flex items-center justify-center text-[11px] font-semibold tabular-nums">
            {q2 > 0.12 ? `aa ${(q2 * 100).toFixed(0)}%` : ''}
          </div>
        </div>

        <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
          <div className="flex justify-between tabular-nums"><span>Dominant Allele Frequency p (q = {q.toFixed(2)})</span><span className="text-[#EFEFEF]">{p.toFixed(2)}</span></div>
          <input type="range" min={0} max={1} step={0.01} value={p} onChange={(e) => setP(Number(e.target.value))} className="mono-slider" />
        </label>

        <div className="grid grid-cols-3 gap-4 border-t border-[#1E1E1E] pt-4 text-xs tabular-nums">
          <div><div className="text-[#7A7A7A]">AA (p²)</div><div className="text-lg text-[#EFEFEF] font-medium">{(p2 * 100).toFixed(1)}%</div></div>
          <div><div className="text-[#7A7A7A]">Aa (2pq)</div><div className="text-lg text-[#B5B5B5] font-medium">{(pq2 * 100).toFixed(1)}%</div></div>
          <div><div className="text-[#7A7A7A]">aa (q²)</div><div className="text-lg text-[#858585] font-medium">{(q2 * 100).toFixed(1)}%</div></div>
        </div>
        <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
          Even when recessive allele q drops to 0.10, heterozygote carriers (2pq = 18%) vastly outnumber homozygous recessives (q² = 1%).
        </p>
      </div>
    </div>
  );
}
