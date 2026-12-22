import { useState } from 'react';

export function EfficientFrontierModel() {
  const [corr, setCorr] = useState(0.2); // correlation between asset A and B
  const rA = 5;
  const sA = 6;
  const rB = 11;
  const sB = 18;
  const rf = 2;

  const curvePts: string[] = [];
  let bestSharpe = -1;
  let bestPt = { s: sA, r: rA, w: 1 };

  for (let i = 0; i <= 40; i++) {
    const w = i / 40;
    const rP = w * rA + (1 - w) * rB;
    const varP = w * w * sA * sA + (1 - w) * (1 - w) * sB * sB + 2 * w * (1 - w) * sA * sB * corr;
    const sP = Math.sqrt(Math.max(0.1, varP));
    const sharpe = (rP - rf) / sP;
    if (sharpe > bestSharpe) {
      bestSharpe = sharpe;
      bestPt = { s: sP, r: rP, w };
    }
    const x = 45 + (sP / 20) * 280;
    const y = 160 - (rP / 13) * 130;
    curvePts.push(`${x},${y}`);
  }

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Modern Portfolio Theory · Ch. 06</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Diversification &amp; Efficient Frontier
          </h2>
        </div>
        <label className="text-xs text-[#9A9A9A] flex items-center gap-3 tabular-nums">
          <span>Correlation ρ = {corr.toFixed(1)}</span>
          <input type="range" min="-0.8" max="1" step="0.1" value={corr} onChange={(e) => setCorr(parseFloat(e.target.value))} className="w-28 accent-[#EFEFEF]" />
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 360 185" className="w-full h-auto" role="img" aria-label="Markowitz two-asset efficient frontier curve">
            <line x1="45" y1="160" x2="335" y2="160" stroke="#333333" />
            <line x1="45" y1="25" x2="45" y2="160" stroke="#333333" />
            <polyline fill="none" stroke="#EFEFEF" strokeWidth="2" points={curvePts.join(' ')} />
            <circle cx={45 + (bestPt.s / 20) * 280} cy={160 - (bestPt.r / 13) * 130} r="4.5" fill="#EFEFEF" />
            <text x="190" y="177" textAnchor="middle" fontSize="9" fill="#7A7A7A">Volatility σ (%)</text>
            <text x="15" y="95" fontSize="9" fill="#7A7A7A" transform="rotate(-90 15 95)" textAnchor="middle">Return E[R] %</text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3 text-xs tabular-nums">
          <div className="border border-[#1E1E1E] bg-[#080808] p-3">
            <div className="text-[#7A7A7A]">Max Sharpe Ratio Portfolio</div>
            <div className="text-lg text-[#EFEFEF] mt-0.5">{bestSharpe.toFixed(2)}</div>
            <div className="text-[#9A9A9A] mt-1">
              {Math.round(bestPt.w * 100)}% Bonds / {Math.round((1 - bestPt.w) * 100)}% Equities
            </div>
          </div>
          <p className="text-[#9A9A9A] leading-relaxed">
            Lower correlation ρ bows the frontier leftward—yielding lower volatility without sacrificing expected return.
          </p>
        </div>
      </div>
    </div>
  );
}
