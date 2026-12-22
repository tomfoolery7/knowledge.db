import { useState } from 'react';
import { MathText } from '../../MathText';

export function FuzzyMembershipModel() {
  const [a, setA] = useState(0.7);
  const [b, setB] = useState(0.6);

  const godelAnd = Math.min(a, b);
  const prodAnd = a * b;
  const lukAnd = Math.max(0, a + b - 1);

  const godelOr = Math.max(a, b);
  const prodOr = a + b - a * b;
  const lukOr = Math.min(1, a + b);

  const rows = [
    { name: 'Gödel', and: godelAnd, or: godelOr, formula: '\\min(a,b)' },
    { name: 'Product', and: prodAnd, or: prodOr, formula: 'a \\cdot b' },
    { name: 'Łukasiewicz', and: lukAnd, or: lukOr, formula: '\\max(0, a+b-1)' },
  ];

  // Visual membership curve across x in [0, 1]
  const W = 520;
  const H = 140;
  const curve = (fn: (x: number) => number) =>
    Array.from({ length: 100 }, (_, i) => {
      const x = i / 99;
      const sx = 24 + x * (W - 48);
      const sy = H - 20 - fn(x) * (H - 36);
      return `${i === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`;
    }).join(' ');

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Continuous T-Norms · Ch. 23</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Fuzzy Logic Operators (BL-Algebras)
          </h2>
        </div>
        <div className="text-xs tabular-nums text-[#A8A8A8]">
          Inputs: <strong className="text-[#EFEFEF]">a = {a.toFixed(2)}, b = {b.toFixed(2)}</strong>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
        <div className="space-y-2">
          <div className="flex justify-between tabular-nums text-[#A8A8A8]">
            <span>Truth degree a</span><span className="text-[#EFEFEF]">{a.toFixed(2)}</span>
          </div>
          <input type="range" min="0" max="1" step="0.01" value={a} onChange={(e) => setA(Number(e.target.value))} className="mono-slider" />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between tabular-nums text-[#A8A8A8]">
            <span>Truth degree b</span><span className="text-[#EFEFEF]">{b.toFixed(2)}</span>
          </div>
          <input type="range" min="0" max="1" step="0.01" value={b} onChange={(e) => setB(Number(e.target.value))} className="mono-slider" />
        </div>
      </div>

      <div className="border border-[#1E1E1E] bg-[#080808] p-3">
        <p className="text-[11px] text-[#7A7A7A] mb-1">Slice of Conjunction T(a, x) as x varies 0 → 1</p>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Fuzzy t-norm conjunction curves">
          <line x1="24" y1={H - 20} x2={W - 24} y2={H - 20} stroke="#242424" strokeWidth="1" />
          <path d={curve((x) => Math.min(a, x))} fill="none" stroke="#EFEFEF" strokeWidth="1.9" />
          <path d={curve((x) => a * x)} fill="none" stroke="#9A9A9A" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d={curve((x) => Math.max(0, a + x - 1))} fill="none" stroke="#666666" strokeWidth="1.4" />
          <line x1={24 + b * (W - 48)} y1="16" x2={24 + b * (W - 48)} y2={H - 20} stroke="#333333" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx={24 + b * (W - 48)} cy={H - 20 - godelAnd * (H - 36)} r="3.5" fill="#EFEFEF" />
          <circle cx={24 + b * (W - 48)} cy={H - 20 - prodAnd * (H - 36)} r="3.5" fill="#9A9A9A" />
          <circle cx={24 + b * (W - 48)} cy={H - 20 - lukAnd * (H - 36)} r="3.5" fill="#666666" />
        </svg>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs tabular-nums">
          <thead>
            <tr className="border-y border-[#242424] text-[#858585]">
              <th className="py-2 font-normal">T-Norm Family</th>
              <th className="py-2 font-normal">Formula</th>
              <th className="py-2 font-normal text-right">a ∧ b (T-Norm)</th>
              <th className="py-2 font-normal text-right">a ∨ b (T-Conorm)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1A1A1A]">
            {rows.map((r) => (
              <tr key={r.name}>
                <td className="py-2.5 text-[#EFEFEF] font-medium">{r.name}</td>
                <td className="py-2.5 text-[#9A9A9A]"><MathText text={`$${r.formula}$`} /></td>
                <td className="py-2.5 text-right text-[#EFEFEF]">{r.and.toFixed(3)}</td>
                <td className="py-2.5 text-right text-[#B5B5B5]">{r.or.toFixed(3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
