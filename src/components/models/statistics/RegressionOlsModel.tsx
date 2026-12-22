import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

const BASE_POINTS: [number, number][] = [
  [1, 2.1], [2, 2.9], [3, 3.6], [4, 4.4], [5, 5.1],
  [6, 5.8], [7, 6.7], [8, 7.2], [9, 8.1], [10, 8.8],
];

export function RegressionOlsModel() {
  const [outlierY, setOutlierY] = useState(9.4);
  const [showResiduals, setShowResiduals] = useState(true);
  const [includeOutlier, setIncludeOutlier] = useState(true);

  const points = useMemo<[number, number][]>(
    () => (includeOutlier ? [...BASE_POINTS, [11, outlierY]] : BASE_POINTS),
    [includeOutlier, outlierY]
  );

  const stats = useMemo(() => {
    const n = points.length;
    const meanX = points.reduce((s, p) => s + p[0], 0) / n;
    const meanY = points.reduce((s, p) => s + p[1], 0) / n;
    let num = 0;
    let den = 0;
    for (const [x, y] of points) {
      num += (x - meanX) * (y - meanY);
      den += (x - meanX) ** 2;
    }
    const slope = den > 0 ? num / den : 0;
    const intercept = meanY - slope * meanX;
    let ssRes = 0;
    let ssTot = 0;
    for (const [x, y] of points) {
      ssRes += (y - (intercept + slope * x)) ** 2;
      ssTot += (y - meanY) ** 2;
    }
    const r2 = ssTot > 0 ? 1 - ssRes / ssTot : 1;
    return { slope, intercept, r2 };
  }, [points]);

  const W = 420;
  const H = 220;
  const pad = 28;
  const toX = (x: number) => pad + (x / 12) * (W - 2 * pad);
  const toY = (y: number) => H - pad - (y / 12) * (H - 2 * pad);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">OLS Leverage &amp; Residuals · Ch. 08</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Linear Regression
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIncludeOutlier((v) => !v)}
            className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
              includeOutlier ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium' : 'border-[#242424] text-[#9A9A9A]'
            }`}
          >
            Leverage Point
          </button>
          <button
            type="button"
            onClick={() => setShowResiduals((v) => !v)}
            className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
              showResiduals ? 'bg-[#1A1A1A] text-[#EFEFEF] border-[#555555]' : 'border-[#242424] text-[#9A9A9A]'
            }`}
          >
            Residuals
          </button>
        </div>
      </div>

      <MathBlock tex={`\\hat{y} = ${stats.intercept.toFixed(2)} + ${stats.slope.toFixed(2)}x, \\qquad R^2 = ${stats.r2.toFixed(3)}`} />

      <div className="border border-[#1A1A1A] bg-[#080808] p-3">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="OLS regression scatter plot">
          <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="#2A2A2A" strokeWidth="1" />
          <line x1={pad} y1={pad} x2={pad} y2={H - pad} stroke="#2A2A2A" strokeWidth="1" />

          {/* Fitted line */}
          <line
            x1={toX(0)}
            y1={toY(stats.intercept)}
            x2={toX(12)}
            y2={toY(stats.intercept + stats.slope * 12)}
            stroke="#EFEFEF"
            strokeWidth="1.6"
          />

          {/* Residual bars */}
          {showResiduals &&
            points.map(([x, y], i) => (
              <line
                key={i}
                x1={toX(x)}
                y1={toY(y)}
                x2={toX(x)}
                y2={toY(stats.intercept + stats.slope * x)}
                stroke="#666666"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            ))}

          {/* Points */}
          {points.map(([x, y], i) => {
            const isOutlier = includeOutlier && i === points.length - 1;
            return (
              <circle
                key={i}
                cx={toX(x)}
                cy={toY(y)}
                r={isOutlier ? 5.5 : 3.5}
                fill={isOutlier ? '#080808' : '#EFEFEF'}
                stroke="#EFEFEF"
                strokeWidth={isOutlier ? 2 : 0}
              />
            );
          })}
        </svg>
      </div>

      {includeOutlier && (
        <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
          <div className="flex justify-between tabular-nums">
            <span>Drag high-leverage outlier y at x = 11</span>
            <span className="text-[#EFEFEF]">{outlierY.toFixed(1)}</span>
          </div>
          <input type="range" min={0.5} max={11.5} step={0.2} value={outlierY} onChange={(e) => setOutlierY(Number(e.target.value))} className="mono-slider" />
        </label>
      )}
    </div>
  );
}
