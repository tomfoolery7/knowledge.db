import { useMemo, useState } from 'react';
import { MathText } from '../../MathText';

const FUNCS = [
  {
    id: 'sqrt2',
    label: 'x² − 2 (clean quadratic)',
    f: (x: number) => x * x - 2,
    df: (x: number) => 2 * x,
    xMin: -0.5,
    xMax: 3.0,
    yMin: -2.6,
    yMax: 5.5,
    root: Math.SQRT2,
  },
  {
    id: 'cubic-cycle',
    label: 'x³ − 2x + 2 (can cycle!)',
    f: (x: number) => x * x * x - 2 * x + 2,
    df: (x: number) => 3 * x * x - 2,
    xMin: -2.3,
    xMax: 1.8,
    yMin: -3.5,
    yMax: 5.5,
    root: -1.769292,
  },
] as const;

export function NewtonMethodModel() {
  const [funcId, setFuncId] = useState<(typeof FUNCS)[number]['id']>('sqrt2');
  const [x0, setX0] = useState(2.6);
  const [steps, setSteps] = useState(4);

  const spec = FUNCS.find((f) => f.id === funcId) ?? FUNCS[0];

  const iterates = useMemo(() => {
    const out: { x: number; y: number; nextX: number | null }[] = [];
    let x = x0;
    for (let k = 0; k < steps; k++) {
      const y = spec.f(x);
      const dy = spec.df(x);
      const nx = Math.abs(dy) < 1e-6 ? null : x - y / dy;
      out.push({ x, y, nextX: nx });
      if (nx === null || Math.abs(nx) > 50) break;
      x = nx;
    }
    return out;
  }, [spec, x0, steps]);

  const W = 540;
  const H = 250;
  const sx = (x: number) => 28 + ((x - spec.xMin) / (spec.xMax - spec.xMin)) * (W - 56);
  const sy = (y: number) => H - 26 - ((y - spec.yMin) / (spec.yMax - spec.yMin)) * (H - 48);

  const curvePath = Array.from({ length: 180 }, (_, i) => {
    const x = spec.xMin + (i / 179) * (spec.xMax - spec.xMin);
    const y = Math.max(spec.yMin - 2, Math.min(spec.yMax + 2, spec.f(x)));
    return `${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`;
  }).join(' ');

  const last = iterates[iterates.length - 1];
  const est = last?.nextX ?? last?.x ?? x0;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Root-Finding · Ch. 24</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Newton–Raphson Convergence
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FUNCS.map((fn) => (
            <button
              key={fn.id}
              type="button"
              onClick={() => {
                setFuncId(fn.id);
                setX0(fn.id === 'sqrt2' ? 2.6 : 0.05);
              }}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                fn.id === funcId
                  ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium'
                  : 'bg-transparent text-[#9A9A9A] border-[#242424] hover:text-[#EFEFEF]'
              }`}
            >
              {fn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border border-[#1E1E1E] bg-[#080808] p-3 overflow-hidden">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Newton-Raphson tangent iterations">
          <line x1="28" y1={sy(0)} x2={W - 28} y2={sy(0)} stroke="#2B2B2B" strokeWidth="1" />
          <path d={curvePath} fill="none" stroke="#EFEFEF" strokeWidth="1.8" />
          <circle cx={sx(spec.root)} cy={sy(0)} r="3.5" fill="none" stroke="#EFEFEF" strokeWidth="1.5" />
          {iterates.map((it, idx) => (
            <g key={idx}>
              <line
                x1={sx(it.x)}
                y1={sy(0)}
                x2={sx(it.x)}
                y2={sy(it.y)}
                stroke="#4D4D4D"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              {it.nextX !== null && (
                <line
                  x1={sx(it.x)}
                  y1={sy(it.y)}
                  x2={sx(it.nextX)}
                  y2={sy(0)}
                  stroke={idx === iterates.length - 1 ? '#EFEFEF' : '#858585'}
                  strokeWidth={idx === iterates.length - 1 ? 1.5 : 1}
                />
              )}
              <circle cx={sx(it.x)} cy={sy(it.y)} r="2.8" fill="#EFEFEF" />
            </g>
          ))}
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
        <div className="space-y-2">
          <div className="flex justify-between tabular-nums text-[#A8A8A8]">
            <span>Initial guess x₀</span><span className="text-[#EFEFEF]">{x0.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={spec.id === 'sqrt2' ? 0.3 : -2.2}
            max={spec.id === 'sqrt2' ? 2.9 : 1.4}
            step="0.05"
            value={x0}
            onChange={(e) => setX0(Number(e.target.value))}
            className="mono-slider"
          />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between tabular-nums text-[#A8A8A8]">
            <span>Iterations shown</span><span className="text-[#EFEFEF]">{steps}</span>
          </div>
          <input type="range" min="1" max="8" step="1" value={steps} onChange={(e) => setSteps(Number(e.target.value))} className="mono-slider" />
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-4 border-t border-[#1E1E1E] pt-3 text-xs tabular-nums text-[#9A9A9A]">
        <span><MathText text={`Estimate: $x_{${steps}} \\approx ${est.toFixed(6)}$`} /></span>
        <span><MathText text={`Error $|x - r^*| = ${Math.abs(est - spec.root).toExponential(2)}$`} /></span>
      </div>
    </div>
  );
}
