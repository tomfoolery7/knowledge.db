import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

type DistId = 'normal' | 'poisson' | 'exp' | 'binomial';

function fact(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

export function DistributionsModel() {
  const [dist, setDist] = useState<DistId>('normal');
  const [paramA, setParamA] = useState(0); // mu / lambda / lambda / p*10
  const [paramB, setParamB] = useState(1); // sigma / unused / unused / n

  const W = 420;
  const H = 190;
  const pad = 28;

  const rendered = useMemo(() => {
    if (dist === 'normal') {
      const mu = paramA;
      const sigma = Math.max(0.4, paramB);
      const pts: string[] = [];
      const xMin = -4;
      const xMax = 4;
      const maxY = 1 / (0.4 * Math.sqrt(2 * Math.PI));
      for (let i = 0; i <= 120; i++) {
        const x = xMin + (i / 120) * (xMax - xMin);
        const y = (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-((x - mu) ** 2) / (2 * sigma * sigma));
        const px = pad + (i / 120) * (W - 2 * pad);
        const py = H - pad - (y / Math.max(maxY * 0.65, y)) * (H - 2 * pad);
        pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
      }
      return {
        kind: 'curve' as const,
        path: pts.join(' '),
        tex: `\\mathcal{N}(\\mu=${mu.toFixed(1)},\\; \\sigma^2=${(sigma * sigma).toFixed(2)})`,
        mean: mu.toFixed(2),
        variance: (sigma * sigma).toFixed(2),
      };
    }

    if (dist === 'exp') {
      const lam = Math.max(0.3, (paramA + 4) * 0.35);
      const pts: string[] = [];
      const xMax = 6;
      const maxY = lam;
      for (let i = 0; i <= 120; i++) {
        const x = (i / 120) * xMax;
        const y = lam * Math.exp(-lam * x);
        const px = pad + (i / 120) * (W - 2 * pad);
        const py = H - pad - (y / Math.max(maxY, 1.5)) * (H - 2 * pad);
        pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
      }
      return {
        kind: 'curve' as const,
        path: pts.join(' '),
        tex: `\\mathrm{Exp}(\\lambda=${lam.toFixed(2)}), \\quad f(x) = \\lambda e^{-\\lambda x}`,
        mean: (1 / lam).toFixed(2),
        variance: (1 / (lam * lam)).toFixed(2),
      };
    }

    if (dist === 'poisson') {
      const lam = Math.max(1, Math.min(12, Math.round((paramA + 4) * 1.4)));
      const bars: number[] = [];
      for (let k = 0; k <= 18; k++) {
        bars.push((Math.pow(lam, k) * Math.exp(-lam)) / fact(k));
      }
      return {
        kind: 'bars' as const,
        bars,
        tex: `\\mathrm{Poisson}(\\lambda=${lam}), \\quad P(X=k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}`,
        mean: lam.toFixed(2),
        variance: lam.toFixed(2),
      };
    }

    const n = 16;
    const p = Math.min(0.95, Math.max(0.05, (paramA + 4) / 8));
    const bars: number[] = [];
    for (let k = 0; k <= n; k++) {
      const comb = fact(n) / (fact(k) * fact(n - k));
      bars.push(comb * Math.pow(p, k) * Math.pow(1 - p, n - k));
    }
    return {
      kind: 'bars' as const,
      bars,
      tex: `\\mathrm{Binomial}(n=${n},\\; p=${p.toFixed(2)})`,
      mean: (n * p).toFixed(2),
      variance: (n * p * (1 - p)).toFixed(2),
    };
  }, [dist, paramA, paramB]);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">PDF / PMF Explorer · Ch. 02</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Probability Distributions
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'normal', label: 'Normal' },
              { id: 'poisson', label: 'Poisson' },
              { id: 'binomial', label: 'Binomial' },
              { id: 'exp', label: 'Exponential' },
            ] as { id: DistId; label: string }[]
          ).map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setDist(d.id)}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                dist === d.id
                  ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium'
                  : 'bg-transparent text-[#9A9A9A] border-[#242424] hover:text-[#EFEFEF]'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <MathBlock tex={rendered.tex} />

      <div className="border border-[#1A1A1A] bg-[#080808] p-3">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={`Distribution chart for ${dist}`}>
          <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="#2A2A2A" strokeWidth="1" />
          {rendered.kind === 'curve' ? (
            <path d={rendered.path} fill="none" stroke="#EFEFEF" strokeWidth="1.8" />
          ) : (
            rendered.bars.map((val, i) => {
              const maxB = Math.max(...rendered.bars, 0.05);
              const bw = (W - 2 * pad) / rendered.bars.length;
              const bh = (val / maxB) * (H - 2 * pad);
              return (
                <rect
                  key={i}
                  x={pad + i * bw + 2}
                  y={H - pad - bh}
                  width={Math.max(2, bw - 4)}
                  height={bh}
                  fill="#EFEFEF"
                />
              );
            })
          )}
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="space-y-4 text-xs text-[#A8A8A8]">
          <label className="block space-y-1.5">
            <div className="flex justify-between tabular-nums">
              <span>{dist === 'normal' ? 'Mean μ' : dist === 'poisson' ? 'Rate λ' : dist === 'binomial' ? 'Probability p' : 'Rate λ'}</span>
            </div>
            <input type="range" min={-2.5} max={2.5} step={0.1} value={paramA} onChange={(e) => setParamA(Number(e.target.value))} className="mono-slider" />
          </label>
          {dist === 'normal' && (
            <label className="block space-y-1.5">
              <div className="flex justify-between tabular-nums"><span>Std Dev σ</span><span className="text-[#EFEFEF]">{paramB.toFixed(2)}</span></div>
              <input type="range" min={0.4} max={2.2} step={0.1} value={paramB} onChange={(e) => setParamB(Number(e.target.value))} className="mono-slider" />
            </label>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4 border-t md:border-t-0 md:border-l border-[#1E1E1E] pt-3 md:pt-0 md:pl-6 text-xs font-sans tabular-nums">
          <div><div className="text-[#7A7A7A]">Mean E[X]</div><div className="text-lg text-[#EFEFEF] font-medium mt-1">{rendered.mean}</div></div>
          <div><div className="text-[#7A7A7A]">Variance Var(X)</div><div className="text-lg text-[#EFEFEF] font-medium mt-1">{rendered.variance}</div></div>
        </div>
      </div>
    </div>
  );
}
