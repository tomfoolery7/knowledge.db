import { useMemo, useState } from 'react';
import { MathText } from '../../MathText';

export function GradientDescentModel() {
  const [kappa, setKappa] = useState(8);
  const [lr, setLr] = useState(0.18);
  const [beta, setBeta] = useState(0.0);

  const { trajectory, finalLoss, diverged } = useMemo(() => {
    let x = 2.6;
    let y = 1.6;
    let vx = 0;
    let vy = 0;
    const pts: { x: number; y: number }[] = [{ x, y }];
    let blown = false;

    for (let k = 0; k < 28; k++) {
      const gx = x;
      const gy = kappa * y;
      vx = beta * vx - lr * gx;
      vy = beta * vy - lr * gy;
      x += vx;
      y += vy;
      if (!Number.isFinite(x) || !Number.isFinite(y) || Math.hypot(x, y) > 100) {
        blown = true;
        break;
      }
      pts.push({ x, y });
    }
    const loss = 0.5 * (x * x + kappa * y * y);
    return { trajectory: pts, finalLoss: loss, diverged: blown };
  }, [kappa, lr, beta]);

  const W = 540;
  const H = 260;
  const sx = (x: number) => W / 2 + x * 78;
  const sy = (y: number) => H / 2 - y * 56;
  const contourLevels = [0.4, 1.5, 3.5, 7, 13, 22];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">First-Order Optimization · Ch. 23</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Gradient Descent & Conditioning
          </h2>
        </div>
        <div className="text-right text-xs tabular-nums">
          <p className="text-[#7A7A7A]">Stability limit η &lt; 2/κ = {(2 / kappa).toFixed(3)}</p>
          <p className="text-[#EFEFEF] font-medium">
            {diverged ? 'Diverged!' : `f(x₂₈) = ${finalLoss.toExponential(2)}`}
          </p>
        </div>
      </div>

      <div className="border border-[#1E1E1E] bg-[#080808] p-3 overflow-hidden">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Quadratic contour plot and gradient descent path">
          {contourLevels.map((lvl) => {
            const rx = Math.sqrt(2 * lvl) * 78;
            const ry = Math.sqrt((2 * lvl) / kappa) * 56;
            return (
              <ellipse
                key={lvl}
                cx={W / 2}
                cy={H / 2}
                rx={rx}
                ry={ry}
                fill="none"
                stroke="#222222"
                strokeWidth="1"
              />
            );
          })}
          <circle cx={W / 2} cy={H / 2} r="3" fill="#7A7A7A" />
          <path
            d={trajectory
              .map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`)
              .join(' ')}
            fill="none"
            stroke="#EFEFEF"
            strokeWidth="1.6"
          />
          {trajectory.map((p, i) => (
            <circle
              key={i}
              cx={sx(p.x)}
              cy={sy(p.y)}
              r={i === 0 ? 4 : i === trajectory.length - 1 ? 4 : 2}
              fill={i === 0 ? '#9A9A9A' : '#EFEFEF'}
            />
          ))}
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs">
        <div className="space-y-2">
          <div className="flex justify-between tabular-nums text-[#A8A8A8]">
            <span>Condition κ</span><span className="text-[#EFEFEF]">{kappa}</span>
          </div>
          <input type="range" min="1" max="20" step="1" value={kappa} onChange={(e) => setKappa(Number(e.target.value))} className="mono-slider" />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between tabular-nums text-[#A8A8A8]">
            <span>Step size η</span><span className="text-[#EFEFEF]">{lr.toFixed(2)}</span>
          </div>
          <input type="range" min="0.02" max="0.45" step="0.01" value={lr} onChange={(e) => setLr(Number(e.target.value))} className="mono-slider" />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between tabular-nums text-[#A8A8A8]">
            <span>Momentum β</span><span className="text-[#EFEFEF]">{beta.toFixed(2)}</span>
          </div>
          <input type="range" min="0" max="0.9" step="0.05" value={beta} onChange={(e) => setBeta(Number(e.target.value))} className="mono-slider" />
        </div>
      </div>

      <p className="text-xs text-[#858585] border-t border-[#1E1E1E] pt-3">
        <MathText text="Objective $f(x,y) = \\frac{1}{2}(x^2 + \\kappa y^2)$. Raise $\\kappa$ to elongate the valley and watch standard gradient descent zig-zag until momentum $\\beta$ damps vertical oscillations." />
      </p>
    </div>
  );
}
