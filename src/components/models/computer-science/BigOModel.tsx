import { useMemo, useState } from 'react';

interface Series {
  id: string;
  label: string;
  dash: string;
  width: number;
  stroke: string;
  fn: (n: number) => number;
}

const SERIES: Series[] = [
  { id: 'o1', label: 'O(1)', dash: '2 3', width: 1.1, stroke: '#7A7A7A', fn: () => 1 },
  { id: 'olog', label: 'O(log n)', dash: '4 3', width: 1.25, stroke: '#9A9A9A', fn: (n) => Math.log2(Math.max(2, n)) },
  { id: 'on', label: 'O(n)', dash: 'none', width: 1.4, stroke: '#B5B5B5', fn: (n) => n },
  { id: 'onlog', label: 'O(n log n)', dash: '6 3', width: 1.6, stroke: '#D5D5D5', fn: (n) => n * Math.log2(Math.max(2, n)) },
  { id: 'on2', label: 'O(n²)', dash: 'none', width: 1.85, stroke: '#EFEFEF', fn: (n) => n * n },
  { id: 'o2n', label: 'O(2ⁿ)', dash: '2 2', width: 1.5, stroke: '#EFEFEF', fn: (n) => Math.pow(2, Math.min(30, n)) },
];

function fmtOps(v: number): string {
  if (!Number.isFinite(v)) return '> 10⁹';
  if (v >= 1e9) return `${(v / 1e9).toFixed(1)}B`;
  if (v >= 1e6) return `${(v / 1e6).toFixed(1)}M`;
  if (v >= 1e3) return `${(v / 1e3).toFixed(1)}K`;
  return v < 10 ? v.toFixed(1) : Math.round(v).toString();
}

export function BigOModel() {
  const [maxN, setMaxN] = useState(20);
  const [logScale, setLogScale] = useState(true);
  const [focusId, setFocusId] = useState<string>('on2');

  const chart = useMemo(() => {
    const w = 560;
    const h = 260;
    const padL = 52;
    const padR = 24;
    const padT = 20;
    const padB = 36;
    const cw = w - padL - padR;
    const ch = h - padT - padB;

    const maxY = logScale ? Math.log10(Math.max(100, Math.pow(2, Math.min(30, maxN)))) : maxN * maxN * 1.1;
    const mapX = (n: number) => padL + ((n - 1) / Math.max(1, maxN - 1)) * cw;
    const mapY = (val: number) => {
      const scaled = logScale ? Math.log10(Math.max(1, val)) : Math.min(maxY, val);
      const frac = Math.min(1, scaled / maxY);
      return padT + (1 - frac) * ch;
    };

    const paths = SERIES.map((s) => {
      const pts: string[] = [];
      const steps = 40;
      for (let i = 0; i <= steps; i++) {
        const n = 1 + (i / steps) * (maxN - 1);
        const raw = s.fn(n);
        if (!logScale && raw > maxY * 1.05 && pts.length > 0) {
          pts.push(`${mapX(n).toFixed(1)},${padT.toFixed(1)}`);
          break;
        }
        pts.push(`${mapX(n).toFixed(1)},${mapY(raw).toFixed(1)}`);
      }
      return { ...s, points: pts.join(' '), endVal: s.fn(maxN) };
    });

    const ticks = logScale
      ? (() => {
          const topExp = Math.floor(maxY);
          const step = topExp <= 5 ? 1 : 2;
          const out: { label: string; y: number }[] = [];
          for (let exp = 0; exp <= topExp; exp += step) {
            out.push({ label: `10^${exp}`, y: padT + (1 - exp / maxY) * ch });
          }
          return out;
        })()
      : [0.25, 0.5, 0.75, 1].map((f) => ({
          label: fmtOps(f * maxY),
          y: padT + (1 - f) * ch,
        }));

    return { w, h, padL, padR, padT, padB, cw, ch, paths, ticks };
  }, [maxN, logScale]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-5">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Asymptotic Growth Comparator</h3>
            <span className="font-sans tabular-nums text-xs text-[#9A9A9A]">
              n = {maxN} · {logScale ? 'Log₁₀ Y-axis' : 'Linear Y-axis (capped at n²)'}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${chart.w} ${chart.h}`}
            className="w-full h-auto mt-6"
            role="img"
            aria-label="Asymptotic time complexity growth curves from constant to exponential"
          >
            {chart.ticks.map((t, i) => (
              <g key={i}>
                <line x1={chart.padL} x2={chart.w - chart.padR} y1={t.y} y2={t.y} stroke="#1D1D1D" strokeWidth="1" />
                <text x={chart.padL - 8} y={t.y + 3} textAnchor="end" fill="#858585" fontSize="9.5" fontFamily="DM Sans, sans-serif">
                  {t.label}
                </text>
              </g>
            ))}

            <line x1={chart.padL} x2={chart.padL} y1={chart.padT} y2={chart.h - chart.padB} stroke="#333333" strokeWidth="1" />
            <line x1={chart.padL} x2={chart.w - chart.padR} y1={chart.h - chart.padB} y2={chart.h - chart.padB} stroke="#333333" strokeWidth="1" />

            {chart.paths.map((p) => {
              const isFocus = p.id === focusId;
              return (
                <polyline
                  key={p.id}
                  points={p.points}
                  fill="none"
                  stroke={isFocus ? '#EFEFEF' : p.stroke}
                  strokeWidth={isFocus ? 2.4 : p.width}
                  strokeOpacity={isFocus ? 1 : 0.48}
                  strokeDasharray={p.dash === 'none' ? undefined : p.dash}
                />
              );
            })}

            <text x={chart.padL} y={chart.h - 12} fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              n = 1
            </text>
            <text x={chart.padL + chart.cw / 2} y={chart.h - 12} textAnchor="middle" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              Input Size (n)
            </text>
            <text x={chart.w - chart.padR} y={chart.h - 12} textAnchor="end" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">
              n = {maxN}
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-[#222222] border border-[#222222]">
          {chart.paths.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setFocusId(p.id)}
              className={`text-left p-3 transition-colors cursor-pointer ${
                p.id === focusId ? 'bg-[#191919]' : 'bg-[#0D0D0D] hover:bg-[#121212]'
              }`}
            >
              <div className="text-[11px] text-[#858585]">{p.label}</div>
              <div className="text-sm font-medium text-[#EFEFEF] tabular-nums mt-0.5">{fmtOps(p.endVal)}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div>
          <p className="text-xs text-[#858585] mb-2">Scaling Controls</p>
          <p className="text-sm text-[#B5B5B5] leading-relaxed">
            Constant factors vanish quickly once input size grows. Switch between logarithmic and linear scales to see exponential curves hit physical walls.
          </p>
        </div>

        <div className="space-y-5 pt-5 border-t border-[#222222]">
          <div>
            <div className="flex justify-between text-xs mb-3">
              <label htmlFor="bigo-n" className="text-[#EFEFEF]">Input Size (n)</label>
              <span className="tabular-nums text-[#B5B5B5]">{maxN}</span>
            </div>
            <input
              id="bigo-n"
              type="range"
              min={6}
              max={30}
              value={maxN}
              onChange={(e) => setMaxN(Number(e.target.value))}
              className="mono-slider"
            />
          </div>

          <div>
            <span className="text-xs text-[#EFEFEF] block mb-2.5">Y-Axis Scale</span>
            <div className="grid grid-cols-2 gap-1 bg-[#141414] p-1 border border-[#242424]">
              <button
                type="button"
                onClick={() => setLogScale(true)}
                className={`py-2 text-xs transition-colors cursor-pointer ${
                  logScale ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                Log₁₀
              </button>
              <button
                type="button"
                onClick={() => setLogScale(false)}
                className={`py-2 text-xs transition-colors cursor-pointer ${
                  !logScale ? 'bg-[#EFEFEF] text-[#080808] font-medium' : 'text-[#858585] hover:text-[#EFEFEF]'
                }`}
              >
                Linear
              </button>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-[#222222] text-xs text-[#9A9A9A] leading-relaxed">
          At 1 billion operations/second, <span className="text-[#EFEFEF] tabular-nums">n = 30</span> finishes in nanoseconds under O(n log n), milliseconds under O(n²), and ~1 second under O(2ⁿ). By <span className="text-[#EFEFEF] tabular-nums">n = 60</span>, O(2ⁿ) takes ~36 years.
        </div>
      </div>
    </div>
  );
}
