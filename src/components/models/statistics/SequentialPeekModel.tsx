import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

// Approximate cumulative false-positive rate across K equally spaced looks
// under a naive unadjusted fixed-horizon threshold z_alpha vs O'Brien-Fleming.
function approxPeekAlpha(looks: number): number {
  // Classic Pocock/Armitage empirical curve for alpha=0.05
  const table: Record<number, number> = {
    1: 0.05, 2: 0.083, 3: 0.107, 4: 0.126, 5: 0.142,
    6: 0.155, 8: 0.176, 10: 0.193, 12: 0.207, 15: 0.223,
    20: 0.244, 25: 0.260, 30: 0.273,
  };
  if (table[looks]) return table[looks];
  return Math.min(0.45, 0.05 + 0.065 * Math.log(looks));
}

export function SequentialPeekModel() {
  const [looks, setLooks] = useState(10);

  const naiveAlpha = approxPeekAlpha(looks);
  const w = 440;
  const h = 210;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const toX = (t: number) => padL + t * plotW;
  const toY = (z: number) => padT + ((5 - z) / 5) * plotH;

  const { obfPath, fixedPath, sampleWalk } = useMemo(() => {
    const obf: string[] = [];
    const fix: string[] = [];
    const walk: string[] = [];
    const steps = 30;
    let sum = 0;
    for (let i = 1; i <= steps; i++) {
      const frac = i / steps;
      const zObf = Math.min(4.8, 1.98 / Math.sqrt(frac));
      obf.push(`${i === 1 ? 'M' : 'L'} ${toX(frac).toFixed(2)} ${toY(zObf).toFixed(2)}`);
      fix.push(`${i === 1 ? 'M' : 'L'} ${toX(frac).toFixed(2)} ${toY(1.96).toFixed(2)}`);
      // Deterministic null Brownian bridge crossing 1.96 mid-way
      const inc = Math.sin(i * 1.13) * 0.9 + Math.cos(i * 0.51) * 0.6;
      sum += inc;
      const zWalk = Math.min(4.2, Math.max(0.1, Math.abs(sum / Math.sqrt(i)) * 1.1));
      walk.push(`${i === 1 ? 'M' : 'L'} ${toX(frac).toFixed(2)} ${toY(zWalk).toFixed(2)}`);
    }
    return { obfPath: obf.join(' '), fixedPath: fix.join(' '), sampleWalk: walk.join(' ') };
  }, []);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Sequential Inference · Ch. 21</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Optional Stopping vs. O’Brien–Fleming
          </h2>
        </div>
        <div className="flex gap-6 text-right font-sans tabular-nums">
          <div>
            <div className="text-[11px] text-[#7A7A7A]">Naive Type I Error</div>
            <div className="text-xl font-medium text-[#EFEFEF]">{(naiveAlpha * 100).toFixed(1)}%</div>
          </div>
          <div>
            <div className="text-[11px] text-[#7A7A7A]">OBF Controlled α</div>
            <div className="text-xl font-medium text-[#B5B5B5]">5.0%</div>
          </div>
        </div>
      </div>

      <MathBlock tex={`z_{\\mathrm{OBF}}(t) \\approx \\frac{1.98}{\\sqrt{t}}, \\qquad \\text{Naive } \\alpha_{\\mathrm{eff}}(K=${looks}) \\approx ${(naiveAlpha * 100).toFixed(1)}\\%`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Sequential stopping boundary comparison between naive z=1.96 and O'Brien-Fleming">
            {[0, 1, 2, 3, 4, 5].map((z) => (
              <g key={z}>
                <line x1={padL} y1={toY(z)} x2={w - padR} y2={toY(z)} stroke="#141414" />
                <text x={padL - 8} y={toY(z) + 3} textAnchor="end" fontSize="9" fill="#7A7A7A">{z}</text>
              </g>
            ))}
            <line x1={padL} y1={toY(0)} x2={w - padR} y2={toY(0)} stroke="#383838" />
            <line x1={padL} y1={padT} x2={padL} y2={toY(0)} stroke="#383838" />

            <path d={fixedPath} fill="none" stroke="#6E6E6E" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d={obfPath} fill="none" stroke="#EFEFEF" strokeWidth="2" />
            <path d={sampleWalk} fill="none" stroke="#B5B5B5" strokeWidth="1.3" />

            {Array.from({ length: Math.min(looks, 15) }).map((_, i) => {
              const frac = (i + 1) / Math.min(looks, 15);
              return <line key={i} x1={toX(frac)} y1={toY(0)} x2={toX(frac)} y2={toY(0) - 5} stroke="#7A7A7A" />;
            })}

            <text x={padL + plotW / 2} y={h - 2} textAnchor="middle" fontSize="9.5" fill="#858585">Information Fraction t = n / N</text>
            <text x="12" y={padT + plotH / 2} textAnchor="middle" fontSize="9.5" fill="#858585" transform={`rotate(-90 12 ${padT + plotH / 2})`}>|z-statistic|</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Interim Peeks K</span><span className="text-[#EFEFEF]">{looks}</span></div>
            <input type="range" min={1} max={30} step={1} value={looks} onChange={(e) => setLooks(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Solid line: O’Brien–Fleming stops early only on extreme evidence while preserving nearly full power at <span className="text-[#B5B5B5]">t = 1</span>. Dashed line: naive <span className="text-[#B5B5B5]">|z| = 1.96</span> lets random null fluctuations trigger premature false alarms.
          </p>
        </div>
      </div>
    </div>
  );
}
