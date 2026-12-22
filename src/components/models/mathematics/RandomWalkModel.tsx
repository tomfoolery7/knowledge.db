import { useMemo, useState } from 'react';
import { MathText } from '../../MathText';

function seededNormal(seed: number): () => number {
  let s = seed >>> 0;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  return () => {
    const u1 = Math.max(1e-6, rand());
    const u2 = rand();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };
}

export function RandomWalkModel() {
  const [mu, setMu] = useState(0.0);
  const [sigma, setSigma] = useState(1.0);
  const [seed, setSeed] = useState(42);

  const { paths, quadVar } = useMemo(() => {
    const T = 1.0;
    const steps = 160;
    const dt = T / steps;
    const sqrtDt = Math.sqrt(dt);
    const numPaths = 6;
    const generated: number[][] = [];
    let qv = 0;

    for (let p = 0; p < numPaths; p++) {
      const z = seededNormal(seed * 97 + p * 131 + 17);
      const arr = [0];
      for (let i = 1; i <= steps; i++) {
        const inc = mu * dt + sigma * sqrtDt * z();
        if (p === 0) qv += inc * inc;
        arr.push(arr[i - 1] + inc);
      }
      generated.push(arr);
    }

    return { paths: generated, quadVar: qv };
  }, [mu, sigma, seed]);

  const W = 540;
  const H = 250;
  const pad = 26;
  const yMax = Math.max(2.5, Math.abs(mu) + 2.8 * sigma);
  const sx = (i: number) => pad + (i / 160) * (W - 2 * pad);
  const sy = (v: number) => H / 2 - (v / yMax) * (H / 2 - pad);

  const envUpper = Array.from({ length: 81 }, (_, i) => {
    const t = i / 80;
    const v = mu * t + 2 * sigma * Math.sqrt(t);
    return `${i === 0 ? 'M' : 'L'}${(pad + t * (W - 2 * pad)).toFixed(1)},${sy(v).toFixed(1)}`;
  }).join(' ');
  const envLower = Array.from({ length: 81 }, (_, i) => {
    const t = i / 80;
    const v = mu * t - 2 * sigma * Math.sqrt(t);
    return `${i === 0 ? 'M' : 'L'}${(pad + t * (W - 2 * pad)).toFixed(1)},${sy(v).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Itô Diffusion · Ch. 21</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Brownian Motion & Quadratic Variation
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setSeed((s) => s + 1)}
          className="px-3 py-1.5 text-xs border border-[#333333] text-[#EFEFEF] hover:bg-[#1A1A1A] cursor-pointer"
        >
          Resample Paths
        </button>
      </div>

      <div className="border border-[#1E1E1E] bg-[#080808] p-3">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Brownian motion paths and sqrt(t) envelope">
          <line x1={pad} y1={sy(0)} x2={W - pad} y2={sy(0)} stroke="#242424" strokeWidth="1" />
          <line x1={pad} y1={sy(0)} x2={W - pad} y2={sy(mu)} stroke="#4D4D4D" strokeWidth="1" strokeDasharray="3 3" />
          <path d={envUpper} fill="none" stroke="#666666" strokeWidth="1.2" strokeDasharray="5 3" />
          <path d={envLower} fill="none" stroke="#666666" strokeWidth="1.2" strokeDasharray="5 3" />
          {paths.map((pts, pIdx) => (
            <path
              key={pIdx}
              d={pts.map((v, i) => `${i === 0 ? 'M' : 'L'}${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join(' ')}
              fill="none"
              stroke={pIdx === 0 ? '#EFEFEF' : '#5E5E5E'}
              strokeWidth={pIdx === 0 ? 1.8 : 0.9}
              strokeOpacity={pIdx === 0 ? 1 : 0.65}
            />
          ))}
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
        <div className="space-y-2">
          <div className="flex justify-between tabular-nums text-[#A8A8A8]">
            <span>Drift μ</span><span className="text-[#EFEFEF]">{mu.toFixed(2)}</span>
          </div>
          <input type="range" min="-2" max="2" step="0.1" value={mu} onChange={(e) => setMu(Number(e.target.value))} className="mono-slider" />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between tabular-nums text-[#A8A8A8]">
            <span>Volatility σ</span><span className="text-[#EFEFEF]">{sigma.toFixed(2)}</span>
          </div>
          <input type="range" min="0.2" max="2.2" step="0.1" value={sigma} onChange={(e) => setSigma(Number(e.target.value))} className="mono-slider" />
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-4 border-t border-[#1E1E1E] pt-3 text-xs tabular-nums text-[#9A9A9A]">
        <span><MathText text={`Highlighted path $[X]_1 = \\sum (\\Delta X_i)^2 \\approx ${quadVar.toFixed(2)}$`} /></span>
        <span><MathText text={`Theory $\\sigma^2 T = ${(sigma * sigma).toFixed(2)}$ · Dashed: $\\mu t \\pm 2\\sigma\\sqrt{t}$`} /></span>
      </div>
    </div>
  );
}
