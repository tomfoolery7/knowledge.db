import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

function computePh(volMl: number, pKa: number): number {
  // 50 mL of 0.1 M weak acid titrated with 0.1 M strong base
  if (volMl <= 0.1) return 0.5 * (pKa - Math.log10(0.1));
  if (volMl < 49.5) {
    return pKa + Math.log10(volMl / (50 - volMl));
  }
  if (Math.abs(volMl - 50) <= 0.5) {
    const pKb = 14 - pKa;
    const pOH = 0.5 * (pKb - Math.log10(0.05));
    return 14 - pOH;
  }
  const excessOh = ((volMl - 50) * 0.1) / (50 + volMl);
  return 14 + Math.log10(excessOh);
}

export function TitrationCurveModel() {
  const [pKa, setPKa] = useState(4.76);
  const [vol, setVol] = useState(25);

  const curPh = computePh(vol, pKa);
  const w = 440; const h = 205; const padL = 40; const padR = 16; const padT = 16; const padB = 30;
  const plotW = w - padL - padR; const plotH = h - padT - padB;
  const toX = (v: number) => padL + (v / 80) * plotW;
  const toY = (p: number) => padT + ((14 - p) / 14) * plotH;

  const path = useMemo(() => {
    const pts: string[] = [];
    for (let v = 0; v <= 80; v += 0.5) {
      pts.push(`${v === 0 ? 'M' : 'L'} ${toX(v).toFixed(1)} ${toY(Math.max(0, Math.min(14, computePh(v, pKa)))).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [pKa]);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Weak Acid + Strong Base · Ch. 06</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">Titration &amp; Buffer Region</h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Solution pH</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{curPh.toFixed(2)}</div>
        </div>
      </div>

      <MathBlock tex={`\\text{pH} = \\text{p}K_a + \\log_{10}\\frac{[\\text{A}^-]}{[\\text{HA}]}, \\qquad \\text{half-equiv: } V = 25\\,\\text{mL} \\implies \\text{pH} = ${pKa.toFixed(2)}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Weak acid titration pH curve">
            <rect x={toX(10)} y={padT} width={toX(40) - toX(10)} height={plotH} fill="#141414" />
            {[0, 3.5, 7, 10.5, 14].map((p) => (
              <g key={p}>
                <line x1={padL} y1={toY(p)} x2={w - padR} y2={toY(p)} stroke={p === 7 ? '#3E3E3E' : '#181818'} />
                <text x={padL - 8} y={toY(p) + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{p}</text>
              </g>
            ))}
            {[0, 25, 50, 75].map((v) => (
              <text key={v} x={toX(v)} y={h - padB + 15} textAnchor="middle" fontSize="9" fill="#7A7A7A">{v} mL</text>
            ))}
            <line x1={toX(50)} y1={padT} x2={toX(50)} y2={h - padB} stroke="#555555" strokeDasharray="3 3" />
            <path d={path} fill="none" stroke="#EFEFEF" strokeWidth="2" />
            <circle cx={toX(vol)} cy={toY(curPh)} r="4.5" fill="#EFEFEF" />
            <text x={toX(25)} y={padT + 14} textAnchor="middle" fontSize="9" fill="#7A7A7A">Buffer plateau</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Weak Acid pKa</span><span className="text-[#EFEFEF]">{pKa.toFixed(2)}</span></div>
            <input type="range" min={2.5} max={7.5} step={0.1} value={pKa} onChange={(e) => setPKa(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>NaOH Added (mL)</span><span className="text-[#EFEFEF]">{vol.toFixed(1)} mL</span></div>
            <input type="range" min={0} max={80} step={0.5} value={vol} onChange={(e) => setVol(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Because weak acid conjugate base is mildly basic, the equivalence point at 50 mL lands above neutral pH 7.
          </p>
        </div>
      </div>
    </div>
  );
}
