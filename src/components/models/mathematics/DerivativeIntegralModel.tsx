import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

interface FuncSpec {
  id: string;
  label: string;
  tex: string;
  f: (x: number) => number;
  df: (x: number) => number;
  F: (x: number) => number;
  yMin: number;
  yMax: number;
}

const FUNCS: FuncSpec[] = [
  {
    id: 'sin',
    label: 'sin(x)',
    tex: 'f(x) = \\sin x, \\quad f\'(x) = \\cos x',
    f: (x) => Math.sin(x),
    df: (x) => Math.cos(x),
    F: (x) => -Math.cos(x),
    yMin: -1.4,
    yMax: 1.4,
  },
  {
    id: 'quad',
    label: 'x² / 3',
    tex: 'f(x) = \\frac{x^2}{3}, \\quad f\'(x) = \\frac{2x}{3}',
    f: (x) => (x * x) / 3,
    df: (x) => (2 * x) / 3,
    F: (x) => (x * x * x) / 9,
    yMin: -0.5,
    yMax: 3.5,
  },
  {
    id: 'cubic',
    label: 'x³/4 − x',
    tex: 'f(x) = \\frac{x^3}{4} - x, \\quad f\'(x) = \\frac{3x^2}{4} - 1',
    f: (x) => (x * x * x) / 4 - x,
    df: (x) => (3 * x * x) / 4 - 1,
    F: (x) => (x * x * x * x) / 16 - (x * x) / 2,
    yMin: -2.2,
    yMax: 2.2,
  },
  {
    id: 'gauss',
    label: 'exp(−x²/2)',
    tex: 'f(x) = e^{-x^2/2}, \\quad f\'(x) = -xe^{-x^2/2}',
    f: (x) => Math.exp(-(x * x) / 2),
    df: (x) => -x * Math.exp(-(x * x) / 2),
    F: () => 0,
    yMin: -0.2,
    yMax: 1.25,
  },
];

export function DerivativeIntegralModel() {
  const [funcId, setFuncId] = useState(FUNCS[0].id);
  const [x0, setX0] = useState(0.7);
  const [nRects, setNRects] = useState(12);

  const spec = FUNCS.find((fn) => fn.id === funcId) ?? FUNCS[0];
  const xMin = -3;
  const xMax = 3;
  const W = 420;
  const H = 220;
  const pad = 28;

  const toX = (x: number) => pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad);
  const toY = (y: number) => H - pad - ((y - spec.yMin) / (spec.yMax - spec.yMin)) * (H - 2 * pad);

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const x = xMin + (i / 140) * (xMax - xMin);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(spec.f(x)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [spec]);

  const rects = useMemo(() => {
    const dx = x0 / nRects;
    const out: { x: number; w: number; h: number; y: number }[] = [];
    if (Math.abs(x0) < 0.02) return out;
    for (let i = 0; i < nRects; i++) {
      const xm = (i + 0.5) * dx;
      const val = spec.f(xm);
      const y0 = toY(0);
      const yv = toY(val);
      const xStart = Math.min(i * dx, (i + 1) * dx);
      out.push({
        x: toX(xStart),
        w: Math.abs(toX(dx) - toX(0)),
        y: Math.min(y0, yv),
        h: Math.abs(y0 - yv),
      });
    }
    return out;
  }, [spec, x0, nRects]);

  const riemann = useMemo(() => {
    const dx = x0 / nRects;
    let sum = 0;
    for (let i = 0; i < nRects; i++) {
      sum += spec.f((i + 0.5) * dx) * dx;
    }
    return sum;
  }, [spec, x0, nRects]);

  const exact = spec.id === 'gauss' ? null : spec.F(x0) - spec.F(0);
  const slope = spec.df(x0);
  const y0 = spec.f(x0);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Tangent & Riemann Sum · Ch. 07</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Derivative &amp; Integral
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FUNCS.map((fn) => (
            <button
              key={fn.id}
              type="button"
              onClick={() => setFuncId(fn.id)}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                fn.id === spec.id
                  ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium'
                  : 'bg-transparent text-[#9A9A9A] border-[#242424] hover:text-[#EFEFEF]'
              }`}
            >
              {fn.label}
            </button>
          ))}
        </div>
      </div>

      <MathBlock tex={spec.tex} />

      <div className="border border-[#1A1A1A] bg-[#080808] p-3">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Derivative tangent and Riemann sum chart">
          {/* Axes */}
          <line x1={pad} y1={toY(0)} x2={W - pad} y2={toY(0)} stroke="#2E2E2E" strokeWidth="1" />
          <line x1={toX(0)} y1={pad} x2={toX(0)} y2={H - pad} stroke="#2E2E2E" strokeWidth="1" />

          {/* Riemann rectangles */}
          {rects.map((r, i) => (
            <rect key={i} x={r.x} y={r.y} width={Math.max(1, r.w - 0.5)} height={r.h} fill="#EFEFEF" fillOpacity="0.12" stroke="#555555" strokeWidth="0.6" />
          ))}

          {/* Curve */}
          <path d={curvePath} fill="none" stroke="#EFEFEF" strokeWidth="1.8" />

          {/* Tangent line */}
          <line
            x1={toX(x0 - 0.9)}
            y1={toY(y0 - 0.9 * slope)}
            x2={toX(x0 + 0.9)}
            y2={toY(y0 + 0.9 * slope)}
            stroke="#B5B5B5"
            strokeWidth="1.3"
            strokeDasharray="4 3"
          />

          {/* Point */}
          <circle cx={toX(x0)} cy={toY(y0)} r="4" fill="#EFEFEF" />
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Point x₀</span><span className="text-[#EFEFEF]">{x0.toFixed(2)}</span></div>
            <input type="range" min={-2.5} max={2.5} step={0.05} value={x0} onChange={(e) => setX0(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Midpoint Rectangles (n)</span><span className="text-[#EFEFEF]">{nRects}</span></div>
            <input type="range" min={2} max={40} step={1} value={nRects} onChange={(e) => setNRects(Number(e.target.value))} className="mono-slider" />
          </label>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t md:border-t-0 md:border-l border-[#1E1E1E] pt-4 md:pt-0 md:pl-6 text-xs font-sans tabular-nums">
          <div>
            <div className="text-[#7A7A7A]">f(x₀)</div>
            <div className="text-lg text-[#EFEFEF] font-medium mt-1">{y0.toFixed(3)}</div>
          </div>
          <div>
            <div className="text-[#7A7A7A]">Slope f′(x₀)</div>
            <div className="text-lg text-[#EFEFEF] font-medium mt-1">{slope.toFixed(3)}</div>
          </div>
          <div>
            <div className="text-[#7A7A7A]">∫₀ˣ⁰ f(t)dt</div>
            <div className="text-lg text-[#EFEFEF] font-medium mt-1">{riemann.toFixed(3)}</div>
            {exact !== null && (
              <div className="text-[11px] text-[#7A7A7A] mt-0.5">Exact {exact.toFixed(3)}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
