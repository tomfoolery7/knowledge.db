import { useMemo, useState } from 'react';
import { MathBlock, MathText } from '../../MathText';

export function RelativityLorentzModel() {
  const [beta, setBeta] = useState(0.8);
  const gamma = 1 / Math.sqrt(1 - beta * beta);
  const lengthPct = (1 / gamma) * 100;

  const w = 440;
  const h = 210;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const gMax = 8;

  const toX = (b: number) => padL + b * plotW;
  const toY = (g: number) => padT + ((gMax - Math.min(gMax, g)) / (gMax - 1)) * plotH;

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 99; i++) {
      const b = i / 100;
      const g = 1 / Math.sqrt(1 - b * b);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(b).toFixed(2)} ${toY(g).toFixed(2)}`);
    }
    return pts.join(' ');
  }, []);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Special Relativity · Ch. 09</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Lorentz Factor &amp; Dilation
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Lorentz Factor γ</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{gamma.toFixed(3)}</div>
        </div>
      </div>

      <MathBlock tex={`\\gamma = \\frac{1}{\\sqrt{1 - (v/c)^2}} = ${gamma.toFixed(3)}, \\qquad \\Delta t = ${gamma.toFixed(2)}\\,\\Delta\\tau, \\qquad L = ${(1 / gamma).toFixed(2)}\\,L_0`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Lorentz factor gamma versus fraction of light speed">
            {[1, 2, 4, 6, 8].map((gv) => (
              <g key={`y-${gv}`}>
                <line x1={padL} y1={toY(gv)} x2={w - padR} y2={toY(gv)} stroke="#161616" strokeWidth="1" />
                <text x={padL - 8} y={toY(gv) + 3.5} textAnchor="end" fontSize="9.5" fill="#7A7A7A">{gv}</text>
              </g>
            ))}
            {[0, 0.25, 0.5, 0.75, 1.0].map((bv) => (
              <text key={`x-${bv}`} x={toX(bv)} y={h - padB + 15} textAnchor="middle" fontSize="9.5" fill="#7A7A7A">{bv.toFixed(2)}c</text>
            ))}
            <line x1={toX(1)} y1={padT} x2={toX(1)} y2={h - padB} stroke="#4A4A4A" strokeDasharray="3 3" />
            <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#383838" />
            <path d={curvePath} fill="none" stroke="#EFEFEF" strokeWidth="2" />
            <circle cx={toX(beta)} cy={toY(gamma)} r="4.5" fill="#EFEFEF" />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Velocity β = v / c</span><span className="text-[#EFEFEF]">{beta.toFixed(3)} c</span></div>
            <input type="range" min={0} max={0.99} step={0.005} value={beta} onChange={(e) => setBeta(Number(e.target.value))} className="mono-slider" />
          </label>
          <div className="space-y-2 border-t border-[#1E1E1E] pt-4">
            <div className="flex justify-between text-[11px] text-[#858585] tabular-nums">
              <span>Rest Rod Length</span><span>100%</span>
            </div>
            <div className="h-2.5 bg-[#2A2A2A] w-full" />
            <div className="flex justify-between text-[11px] text-[#EFEFEF] tabular-nums pt-1">
              <span>Contracted Length</span><span>{lengthPct.toFixed(1)}%</span>
            </div>
            <div className="h-2.5 bg-[#EFEFEF]" style={{ width: `${lengthPct}%` }} />
          </div>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Below <MathText text="$0.5c$" />, relativistic effects remain modest (<MathText text="$\gamma = 1.15$" />); past <MathText text="$0.9c$" />, energy cost and time dilation diverge sharply toward the causal ceiling <MathText text="$c$" />.
          </p>
        </div>
      </div>
    </div>
  );
}
