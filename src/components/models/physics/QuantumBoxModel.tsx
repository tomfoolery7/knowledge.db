import { useMemo, useState } from 'react';
import { MathBlock, MathText } from '../../MathText';

export function QuantumBoxModel() {
  const [n, setN] = useState(1);

  const w = 440;
  const h = 210;
  const padL = 38;
  const padR = 24;
  const padT = 20;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const midY = padT + plotH * 0.52;

  const psiPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const u = i / 140;
      const val = Math.sin(n * Math.PI * u);
      pts.push(`${i === 0 ? 'M' : 'L'} ${(padL + u * plotW).toFixed(2)} ${(midY - val * (plotH * 0.38)).toFixed(2)}`);
    }
    return pts.join(' ');
  }, [n]);

  const probPath = useMemo(() => {
    const pts: string[] = [`M ${padL} ${h - padB}`];
    for (let i = 0; i <= 140; i++) {
      const u = i / 140;
      const val = Math.sin(n * Math.PI * u) ** 2;
      pts.push(`L ${(padL + u * plotW).toFixed(2)} ${(h - padB - val * (plotH * 0.72)).toFixed(2)}`);
    }
    pts.push(`L ${padL + plotW} ${h - padB} Z`);
    return pts.join(' ');
  }, [n]);

  const nodes = n - 1;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">1D Infinite Square Well · Ch. 10</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Particle-in-a-Box Eigenstates
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Energy Level</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{n * n} E₁</div>
        </div>
      </div>

      <MathBlock tex={`\\psi_${n}(x) = \\sqrt{\\frac{2}{L}}\\sin\\!\\left(\\frac{${n}\\pi x}{L}\\right), \\qquad E_${n} = ${n * n}\\,\\frac{\\pi^2\\hbar^2}{2mL^2}`} />

      <div className="space-y-4">
        <div className="inline-flex items-center gap-1 bg-[#111111] border border-[#222222] p-1">
          {[1, 2, 3, 4, 5].map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setN(level)}
              className={`px-3.5 py-1.5 text-xs font-medium tabular-nums cursor-pointer transition-colors ${
                n === level ? 'bg-[#EFEFEF] text-[#080808]' : 'text-[#858585] hover:text-[#EFEFEF]'
              }`}
            >
              n = {level}
            </button>
          ))}
        </div>

        <div className="border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label={`Quantum particle in a box eigenstate n equals ${n}`}>
            <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#EFEFEF" strokeWidth="2" />
            <line x1={padL + plotW} y1={padT} x2={padL + plotW} y2={h - padB} stroke="#EFEFEF" strokeWidth="2" />
            <line x1={padL} y1={midY} x2={padL + plotW} y2={midY} stroke="#2E2E2E" strokeDasharray="3 3" />
            <path d={probPath} fill="#EFEFEF" fillOpacity="0.14" stroke="#6E6E6E" strokeWidth="1.2" />
            <path d={psiPath} fill="none" stroke="#EFEFEF" strokeWidth="2" />
            <text x={padL} y={h - 10} textAnchor="middle" fontSize="9.5" fill="#7A7A7A">0</text>
            <text x={padL + plotW} y={h - 10} textAnchor="middle" fontSize="9.5" fill="#7A7A7A">L</text>
            <text x={padL + plotW / 2} y={h - 10} textAnchor="middle" fontSize="9.5" fill="#7A7A7A">Box Position x</text>
          </svg>
          <div className="flex flex-wrap justify-between gap-3 pt-2 text-[11px] text-[#858585] tabular-nums">
            <span><MathText text="Solid curve: amplitude $\psi_n(x)$ · Shaded area: probability density $|\psi_n(x)|^2$" /></span>
            <span>Interior nodes: {nodes}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
