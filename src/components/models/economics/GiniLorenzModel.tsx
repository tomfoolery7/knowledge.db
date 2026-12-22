import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

export function GiniLorenzModel() {
  const [exp, setExp] = useState(2.2); // L(x) = x^exp -> Gini = (exp - 1)/(exp + 1)
  const gini = (exp - 1) / (exp + 1);

  const size = 200;
  const pad = 26;
  const plot = size - pad * 2;
  const toX = (u: number) => pad + u * plot;
  const toY = (v: number) => pad + (1 - v) * plot;

  const lorenzPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(u).toFixed(1)} ${toY(Math.pow(u, exp)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [exp]);

  const fillPath = `${lorenzPath} L ${toX(1)} ${toY(1)} Z`;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Inequality · Ch. 12</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Lorenz Curve &amp; Gini Coefficient
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Gini Index</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{gini.toFixed(2)}</div>
        </div>
      </div>

      <MathBlock tex={`G = \\frac{\\alpha - 1}{\\alpha + 1} = ${gini.toFixed(2)} \\qquad L(x) = x^{${exp.toFixed(1)}}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 border border-[#1A1A1A] bg-[#080808] p-4 flex justify-center">
          <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[230px] h-auto" role="img" aria-label="Lorenz curve and equality diagonal">
            <rect x={pad} y={pad} width={plot} height={plot} fill="none" stroke="#222222" />
            <path d={fillPath} fill="#1E1E1E" />
            <line x1={toX(0)} y1={toY(0)} x2={toX(1)} y2={toY(1)} stroke="#7A7A7A" strokeDasharray="3 3" />
            <path d={lorenzPath} fill="none" stroke="#EFEFEF" strokeWidth="2.2" />
          </svg>
        </div>
        <div className="lg:col-span-6 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Concentration Skew</span><span className="text-[#EFEFEF]">α = {exp.toFixed(1)}</span></div>
            <input type="range" min={1.0} max={5.0} step={0.1} value={exp} onChange={(e) => setExp(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-xs text-[#9A9A9A] leading-relaxed">
            Shaded lens between the 45° equality line and the Lorenz curve equals half the Gini coefficient.
          </p>
        </div>
      </div>
    </div>
  );
}
