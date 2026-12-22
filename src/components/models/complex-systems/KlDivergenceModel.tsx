import { useState } from 'react';
import { MathBlock } from '../../MathText';

function klBern(p: number, q: number): number {
  const safe = (v: number) => Math.max(0.001, Math.min(0.999, v));
  const ps = safe(p);
  const qs = safe(q);
  return ps * Math.log2(ps / qs) + (1 - ps) * Math.log2((1 - ps) / (1 - qs));
}

export function KlDivergenceModel() {
  const [p, setP] = useState(0.85);
  const [q, setQ] = useState(0.5);

  const forward = klBern(p, q);
  const reverse = klBern(q, p);
  const m = 0.5 * (p + q);
  const js = 0.5 * klBern(p, m) + 0.5 * klBern(q, m);

  const maxBar = Math.max(1.2, forward, reverse, js) * 1.15;
  const barW = (val: number) => Math.min(280, (val / maxBar) * 280);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Information Geometry · Ch. 13</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            KL Asymmetry &amp; Jensen–Shannon
          </h2>
        </div>
        <div className="flex gap-6 text-right font-sans tabular-nums">
          <div>
            <div className="text-[11px] text-[#7A7A7A]">D(P ‖ Q)</div>
            <div className="text-xl font-medium text-[#EFEFEF]">{forward.toFixed(3)} bit</div>
          </div>
          <div>
            <div className="text-[11px] text-[#7A7A7A]">D(Q ‖ P)</div>
            <div className="text-xl font-medium text-[#B5B5B5]">{reverse.toFixed(3)} bit</div>
          </div>
        </div>
      </div>

      <MathBlock tex={`D_{\\mathrm{KL}}(P\\|Q) = ${forward.toFixed(3)} \\neq ${reverse.toFixed(3)} = D_{\\mathrm{KL}}(Q\\|P), \\qquad D_{\\mathrm{JS}}(P,Q) = ${js.toFixed(3)}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-5 space-y-4">
          <svg viewBox="0 0 340 120" className="w-full h-auto" role="img" aria-label="Bar chart comparing forward KL, reverse KL, and Jensen-Shannon divergence">
            {[
              { label: 'KL(P ‖ Q)', val: forward, fill: '#EFEFEF', y: 18 },
              { label: 'KL(Q ‖ P)', val: reverse, fill: '#9A9A9A', y: 52 },
              { label: 'JS(P, Q)', val: js, fill: '#555555', y: 86 },
            ].map((row) => (
              <g key={row.label}>
                <text x="0" y={row.y + 13} fontSize="10" fill="#B5B5B5">{row.label}</text>
                <rect x="62" y={row.y} width={barW(row.val)} height="18" fill={row.fill} />
                <text x={Math.min(335, 68 + barW(row.val))} y={row.y + 13} fontSize="9.5" fill="#EFEFEF">{row.val.toFixed(3)}</text>
              </g>
            ))}
          </svg>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Swapping <span className="text-[#B5B5B5]">P</span> and <span className="text-[#B5B5B5]">Q</span> alters excess bit cost whenever one coin approaches 0 or 1. Jensen–Shannon (<span className="text-[#B5B5B5]">JS</span>) stays strictly symmetric and bounded inside [0, 1] bit.
          </p>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>True Distribution P(X=1)</span><span className="text-[#EFEFEF]">{p.toFixed(2)}</span></div>
            <input type="range" min={0.02} max={0.98} step={0.02} value={p} onChange={(e) => setP(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Model Distribution Q(X=1)</span><span className="text-[#EFEFEF]">{q.toFixed(2)}</span></div>
            <input type="range" min={0.02} max={0.98} step={0.02} value={q} onChange={(e) => setQ(Number(e.target.value))} className="mono-slider" />
          </label>
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#1E1E1E] text-xs tabular-nums">
            <div><div className="text-[#7A7A7A]">Asymmetry |Δ|</div><div className="text-[#EFEFEF] text-base font-medium">{Math.abs(forward - reverse).toFixed(3)} bit</div></div>
            <div><div className="text-[#7A7A7A]">JS Distance √JS</div><div className="text-[#B5B5B5] text-base font-medium">{Math.sqrt(js).toFixed(3)}</div></div>
          </div>
        </div>
      </div>
    </div>
  );
}
