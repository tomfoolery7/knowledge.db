import { useMemo, useState } from 'react';

export function HashCollisionModel() {
  const [loadFactorPct, setLoadFactorPct] = useState(65);
  const [strategy, setStrategy] = useState<'linear' | 'chaining'>('linear');

  const stats = useMemo(() => {
    const a = loadFactorPct / 100;
    // Knuth theoretical average probes for unsuccessful & successful lookups
    const linearHit = 0.5 * (1 + 1 / Math.max(0.02, 1 - a));
    const linearMiss = 0.5 * (1 + 1 / Math.pow(Math.max(0.02, 1 - a), 2));
    const chainHit = 1 + a / 2;
    const chainMiss = 1 + a;
    return {
      a,
      hit: strategy === 'linear' ? linearHit : chainHit,
      miss: strategy === 'linear' ? linearMiss : chainMiss,
    };
  }, [loadFactorPct, strategy]);

  const chart = useMemo(() => {
    const w = 560;
    const h = 230;
    const padL = 44;
    const padR = 20;
    const padT = 20;
    const padB = 34;
    const cw = w - padL - padR;
    const ch = h - padT - padB;
    const maxY = 14;

    const toX = (alpha: number) => padL + (alpha / 0.95) * cw;
    const toY = (val: number) => padT + (1 - Math.min(maxY, val) / maxY) * ch;

    const linPts: string[] = [];
    const chPts: string[] = [];
    for (let i = 5; i <= 95; i += 2) {
      const a = i / 100;
      const lp = 0.5 * (1 + 1 / Math.pow(1 - a, 2));
      const cp = 1 + a;
      linPts.push(`${toX(a).toFixed(1)},${toY(lp).toFixed(1)}`);
      chPts.push(`${toX(a).toFixed(1)},${toY(cp).toFixed(1)}`);
    }

    const markerY = strategy === 'linear'
      ? Math.min(maxY, 0.5 * (1 + 1 / Math.pow(Math.max(0.02, 1 - stats.a), 2)))
      : 1 + stats.a;

    return {
      w, h, padL, padR, padT, padB, cw, ch,
      linPath: linPts.join(' '),
      chPath: chPts.join(' '),
      mx: toX(stats.a),
      my: toY(markerY),
    };
  }, [stats.a, strategy]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-5">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Expected Probes vs. Load Factor (α)</h3>
            <span className="tabular-nums text-xs text-[#9A9A9A]">α = {stats.a.toFixed(2)}</span>
          </div>

          <svg viewBox={`0 0 ${chart.w} ${chart.h}`} className="w-full h-auto mt-6" role="img" aria-label="Expected probe count as hash table load factor approaches 1">
            {[2, 6, 10, 14].map((v) => {
              const y = chart.padT + (1 - v / 14) * chart.ch;
              return (
                <g key={v}>
                  <line x1={chart.padL} x2={chart.w - chart.padR} y1={y} y2={y} stroke="#1D1D1D" />
                  <text x={chart.padL - 8} y={y + 3} textAnchor="end" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
                    {v}
                  </text>
                </g>
              );
            })}
            <line x1={chart.padL} x2={chart.padL} y1={chart.padT} y2={chart.h - chart.padB} stroke="#333333" />
            <line x1={chart.padL} x2={chart.w - chart.padR} y1={chart.h - chart.padB} y2={chart.h - chart.padB} stroke="#333333" />

            <polyline points={chart.linPath} fill="none" stroke={strategy === 'linear' ? '#EFEFEF' : '#555555'} strokeWidth={strategy === 'linear' ? 2 : 1.2} />
            <polyline points={chart.chPath} fill="none" stroke={strategy === 'chaining' ? '#EFEFEF' : '#666666'} strokeWidth={strategy === 'chaining' ? 2 : 1.2} strokeDasharray="4 3" />

            <line x1={chart.mx} x2={chart.mx} y1={chart.my} y2={chart.h - chart.padB} stroke="#858585" strokeDasharray="2 3" />
            <circle cx={chart.mx} cy={chart.my} r="5" fill="#EFEFEF" stroke="#080808" strokeWidth="2" />

            <text x={chart.padL} y={chart.h - 12} fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">α = 0.05</text>
            <text x={chart.padL + chart.cw / 2} y={chart.h - 12} textAnchor="middle" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">Load Factor (n / capacity)</text>
            <text x={chart.w - chart.padR} y={chart.h - 12} textAnchor="end" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">α = 0.95</text>
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-px bg-[#222222] border border-[#222222]">
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs text-[#858585]">Successful Lookup</div>
            <div className="text-2xl text-[#EFEFEF] tabular-nums mt-1">{stats.hit.toFixed(1)} probes</div>
          </div>
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs text-[#858585]">Unsuccessful Lookup</div>
            <div className="text-2xl text-[#B5B5B5] tabular-nums mt-1">{stats.miss > 99 ? '>99' : stats.miss.toFixed(1)} probes</div>
          </div>
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs text-[#858585]">Status</div>
            <div className="text-xl text-[#EFEFEF] mt-1">{strategy === 'linear' && stats.a >= 0.75 ? 'Resize Now' : 'Healthy'}</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div className="space-y-4">
          <span className="text-xs text-[#EFEFEF] block">Collision Strategy</span>
          <div className="grid grid-cols-2 gap-1 bg-[#141414] p-1 border border-[#242424]">
            <button
              type="button"
              onClick={() => setStrategy('linear')}
              className={`py-2 text-xs cursor-pointer transition-colors ${
                strategy === 'linear' ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
              }`}
            >
              Linear Probing
            </button>
            <button
              type="button"
              onClick={() => setStrategy('chaining')}
              className={`py-2 text-xs cursor-pointer transition-colors ${
                strategy === 'chaining' ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
              }`}
            >
              Chaining
            </button>
          </div>
        </div>

        <div className="pt-5 border-t border-[#222222]">
          <div className="flex justify-between text-xs mb-3">
            <label htmlFor="hash-alpha" className="text-[#EFEFEF]">Load Factor (α)</label>
            <span className="tabular-nums text-[#B5B5B5]">{stats.a.toFixed(2)}</span>
          </div>
          <input
            id="hash-alpha"
            type="range"
            min={10}
            max={92}
            value={loadFactorPct}
            onChange={(e) => setLoadFactorPct(Number(e.target.value))}
            className="mono-slider"
          />
        </div>

        <p className="text-xs text-[#9A9A9A] leading-relaxed pt-4 border-t border-[#222222]">
          Linear probing stays ultra-fast inside CPU cache lines at low α, but primary clustering causes probe counts to explode past <span className="text-[#EFEFEF] tabular-nums">α ≈ 0.70–0.75</span>—explaining why standard maps double capacity before reaching full occupancy. Separate chaining counts the initial bucket probe (<span className="text-[#EFEFEF] tabular-nums">1 + α</span> on miss).
        </p>
      </div>
    </div>
  );
}
