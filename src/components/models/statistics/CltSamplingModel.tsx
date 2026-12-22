import { useMemo, useState } from 'react';
import { MathText } from '../../MathText';

type PopType = 'uniform' | 'skewed' | 'bimodal';

function samplePop(type: PopType, seed: () => number): number {
  const u = seed();
  if (type === 'uniform') return u;
  if (type === 'skewed') return Math.min(1, -Math.log(Math.max(1e-6, 1 - u)) / 4);
  return u < 0.5 ? 0.2 + (seed() - 0.5) * 0.22 : 0.8 + (seed() - 0.5) * 0.22;
}

function makeRng(s: number) {
  let state = s >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

export function CltSamplingModel() {
  const [pop, setPop] = useState<PopType>('skewed');
  const [sampleSize, setSampleSize] = useState(10);
  const [seedTick, setSeedTick] = useState(1);

  const { bins, maxBin, mean, sd } = useMemo(() => {
    const rng = makeRng(4201 + seedTick * 97 + sampleSize * 13);
    const numBins = 24;
    const counts = new Array<number>(numBins).fill(0);
    const trials = 1600;
    const means: number[] = [];
    for (let t = 0; t < trials; t++) {
      let sum = 0;
      for (let k = 0; k < sampleSize; k++) sum += samplePop(pop, rng);
      const m = sum / sampleSize;
      means.push(m);
      const idx = Math.min(numBins - 1, Math.max(0, Math.floor(m * numBins)));
      counts[idx]++;
    }
    const avg = means.reduce((a, b) => a + b, 0) / trials;
    const variance = means.reduce((a, b) => a + (b - avg) * (b - avg), 0) / trials;
    return { bins: counts, maxBin: Math.max(...counts, 1), mean: avg, sd: Math.sqrt(variance) };
  }, [pop, sampleSize, seedTick]);

  const W = 420;
  const H = 190;
  const pad = 26;
  const innerW = W - 2 * pad;
  const innerH = H - 2 * pad;

  const normalPath = useMemo(() => {
    if (sd < 1e-4) return '';
    const peak = 1 / (sd * Math.sqrt(2 * Math.PI));
    const totalArea = 1600 / bins.length;
    const scaleY = (innerH / maxBin) * totalArea;
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const xVal = i / 100;
      const density = (1 / (sd * Math.sqrt(2 * Math.PI))) * Math.exp(-((xVal - mean) ** 2) / (2 * sd * sd));
      const yPx = H - pad - Math.min(innerH, density * scaleY);
      const xPx = pad + xVal * innerW;
      pts.push(`${i === 0 ? 'M' : 'L'} ${xPx.toFixed(1)} ${yPx.toFixed(1)}`);
    }
    void peak;
    return pts.join(' ');
  }, [mean, sd, maxBin, bins.length]);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Sampling Distribution Simulator · Ch. 03</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Central Limit Theorem
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setSeedTick((t) => t + 1)}
          className="px-3 py-1.5 text-xs border border-[#333333] text-[#EFEFEF] hover:bg-[#EFEFEF] hover:text-[#080808] transition-colors cursor-pointer"
        >
          Resample (1,600 means)
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'skewed', label: 'Skewed (Exponential)' },
            { id: 'uniform', label: 'Flat (Uniform)' },
            { id: 'bimodal', label: 'Bimodal' },
          ] as { id: PopType; label: string }[]
        ).map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPop(p.id)}
            className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
              pop === p.id
                ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium'
                : 'bg-transparent text-[#9A9A9A] border-[#242424] hover:text-[#EFEFEF]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="border border-[#1A1A1A] bg-[#080808] p-3">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="CLT histogram and normal overlay">
          <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="#2A2A2A" strokeWidth="1" />
          {bins.map((count, i) => {
            const bw = innerW / bins.length;
            const bh = (count / maxBin) * innerH;
            return (
              <rect
                key={i}
                x={pad + i * bw + 1}
                y={H - pad - bh}
                width={Math.max(1, bw - 2)}
                height={bh}
                fill="#484848"
              />
            );
          })}
          <path d={normalPath} fill="none" stroke="#EFEFEF" strokeWidth="1.6" />
          <text x={pad} y={H - 8} fontSize="9" fill="#7A7A7A">0.0</text>
          <text x={W / 2} y={H - 8} textAnchor="middle" fontSize="9" fill="#7A7A7A">0.5</text>
          <text x={W - pad} y={H - 8} textAnchor="end" fontSize="9" fill="#7A7A7A">1.0</text>
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
          <div className="flex justify-between tabular-nums"><span>Sample size per mean (n)</span><span className="text-[#EFEFEF]">{sampleSize}</span></div>
          <input type="range" min={1} max={30} step={1} value={sampleSize} onChange={(e) => setSampleSize(Number(e.target.value))} className="mono-slider" />
        </label>
        <div className="flex items-center justify-between border-t md:border-t-0 md:border-l border-[#1E1E1E] pt-3 md:pt-0 md:pl-6 text-xs tabular-nums text-[#9A9A9A]">
          <span>Mean: <strong className="text-[#EFEFEF]">{mean.toFixed(3)}</strong></span>
          <span>SE (spread): <strong className="text-[#EFEFEF]">{sd.toFixed(3)}</strong></span>
          <span><MathText text="$\propto 1/\sqrt{n}$" /></span>
        </div>
      </div>
    </div>
  );
}
