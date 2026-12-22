import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

// Deterministic scale-free vs random graph attack robustness curves
export function NetworkRobustnessModel() {
  const [removalPct, setRemovalPct] = useState(15);

  const { randCurve, attackCurve, erCurve } = useMemo(() => {
    const sfRand: number[] = [];
    const sfAtk: number[] = [];
    const er: number[] = [];
    for (let p = 0; p <= 80; p += 2) {
      const f = p / 100;
      // Scale-free survives random faults well, collapses fast under targeted hub removal
      sfRand.push(Math.max(0, 1 - Math.pow(f / 0.92, 1.8)));
      sfAtk.push(Math.max(0, 1 - Math.pow(f / 0.22, 0.85)));
      // Random graph (ER) collapses around moderate threshold ~0.62
      er.push(Math.max(0, 1 - Math.pow(f / 0.65, 1.5)));
    }
    return { randCurve: sfRand, attackCurve: sfAtk, erCurve: er };
  }, []);

  const idx = Math.min(randCurve.length - 1, Math.round(removalPct / 2));
  const w = 440;
  const h = 210;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const toX = (f: number) => padL + (f / 80) * plotW;
  const toY = (s: number) => padT + (1 - s) * plotH;

  const mkPath = (arr: number[]) =>
    arr.map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(i * 2).toFixed(1)} ${toY(v).toFixed(1)}`).join(' ');

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Network Resilience · Ch. 22</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Random Failure vs. Hub Attack
          </h2>
        </div>
        <div className="flex gap-6 text-right font-sans tabular-nums">
          <div>
            <div className="text-[11px] text-[#7A7A7A]">SF Random Giant</div>
            <div className="text-xl font-medium text-[#EFEFEF]">{(randCurve[idx] * 100).toFixed(0)}%</div>
          </div>
          <div>
            <div className="text-[11px] text-[#7A7A7A]">SF Hub Attack</div>
            <div className="text-xl font-medium text-[#858585]">{(attackCurve[idx] * 100).toFixed(0)}%</div>
          </div>
        </div>
      </div>

      <MathBlock tex={`f = ${(removalPct / 100).toFixed(2)}, \\qquad \\text{Molloy–Reed giant component criterion: } \\frac{\\langle k^2 \\rangle}{\\langle k \\rangle} > 2`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Giant component fraction under random failure vs targeted hub attack">
            {[0, 0.25, 0.5, 0.75, 1].map((y) => (
              <g key={y}>
                <line x1={padL} y1={toY(y)} x2={w - padR} y2={toY(y)} stroke="#141414" />
                <text x={padL - 6} y={toY(y) + 3} textAnchor="end" fontSize="9" fill="#7A7A7A">{(y * 100).toFixed(0)}%</text>
              </g>
            ))}
            <line x1={padL} y1={toY(0)} x2={w - padR} y2={toY(0)} stroke="#383838" />
            <line x1={padL} y1={padT} x2={padL} y2={toY(0)} stroke="#383838" />

            <path d={mkPath(randCurve)} fill="none" stroke="#EFEFEF" strokeWidth="2" />
            <path d={mkPath(erCurve)} fill="none" stroke="#858585" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d={mkPath(attackCurve)} fill="none" stroke="#5A5A5A" strokeWidth="2" />

            <line x1={toX(removalPct)} y1={padT} x2={toX(removalPct)} y2={toY(0)} stroke="#666666" strokeDasharray="2 2" />
            <circle cx={toX(removalPct)} cy={toY(randCurve[idx])} r="4" fill="#EFEFEF" />
            <circle cx={toX(removalPct)} cy={toY(attackCurve[idx])} r="4" fill="#080808" stroke="#EFEFEF" strokeWidth="1.5" />

            <text x={padL + plotW / 2} y={h - 2} textAnchor="middle" fontSize="9.5" fill="#858585">Nodes Removed (%)</text>
          </svg>
          <div className="flex flex-wrap gap-4 pt-3 px-1 text-[11px] text-[#858585]">
            <span className="inline-flex items-center gap-1.5"><span className="w-4 h-0.5 bg-[#EFEFEF]" />SF Random Faults</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-4 h-0 border-t border-dashed border-[#858585]" />ER Random Graph</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-4 h-0.5 bg-[#5A5A5A]" />SF Targeted Hubs</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Fraction Removed f</span><span className="text-[#EFEFEF]">{removalPct}%</span></div>
            <input type="range" min={0} max={80} step={2} value={removalPct} onChange={(e) => setRemovalPct(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Scale-free hub topologies shrug off high rates of random node failure yet fragment abruptly when even 10–20% of top-degree hubs are disabled intentionally.
          </p>
        </div>
      </div>
    </div>
  );
}
