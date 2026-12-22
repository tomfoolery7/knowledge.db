import { useMemo, useState } from 'react';

export function CacheHierarchyModel() {
  const [l1Hit, setL1Hit] = useState(92);
  const [dramRate, setDramRate] = useState(90); // % of L1 misses resolved in DRAM vs NVMe
  const [serialPct, setSerialPct] = useState(10);

  const amat = useMemo(() => {
    const h1 = l1Hit / 100;
    const miss1 = 1 - h1;
    const hDram = dramRate / 100;
    // L1 = 1 ns, DRAM = 90 ns, NVMe = 50,000 ns
    const avgNs = h1 * 1 + miss1 * (hDram * 90 + (1 - hDram) * 50000);
    return avgNs;
  }, [l1Hit, dramRate]);

  const chart = useMemo(() => {
    const s = serialPct / 100;
    const w = 560;
    const h = 210;
    const padL = 44;
    const padR = 20;
    const padT = 20;
    const padB = 34;
    const cw = w - padL - padR;
    const ch = h - padT - padB;
    const ceiling = Math.min(100, 1 / Math.max(0.01, s));
    const maxY = Math.max(10, Math.ceil(ceiling / 5) * 5);

    const pts: string[] = [];
    for (let n = 1; n <= 64; n++) {
      const speedup = 1 / (s + (1 - s) / n);
      const x = padL + ((n - 1) / 63) * cw;
      const y = padT + (1 - Math.min(maxY, speedup) / maxY) * ch;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    return { w, h, padL, padR, padT, padB, cw, ch, maxY, ceiling, path: pts.join(' '), ceilY: padT + (1 - ceiling / maxY) * ch };
  }, [serialPct]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-8 space-y-5">
        <div className="border border-[#242424] bg-[#0D0D0D] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#222222]">
            <h3 className="font-sans tracking-tight text-xl text-[#EFEFEF]">Amdahl’s Law Speedup Ceiling</h3>
            <span className="tabular-nums text-xs text-[#9A9A9A]">
              Serial fraction {serialPct}% · Max {(100 / Math.max(1, serialPct)).toFixed(1)}×
            </span>
          </div>

          <svg viewBox={`0 0 ${chart.w} ${chart.h}`} className="w-full h-auto mt-6" role="img" aria-label="Amdahl's law speedup curve vs CPU cores">
            <line x1={chart.padL} x2={chart.padL} y1={chart.padT} y2={chart.h - chart.padB} stroke="#333333" />
            <line x1={chart.padL} x2={chart.w - chart.padR} y1={chart.h - chart.padB} y2={chart.h - chart.padB} stroke="#333333" />
            <line x1={chart.padL} x2={chart.w - chart.padR} y1={chart.ceilY} y2={chart.ceilY} stroke="#666666" strokeDasharray="4 4" />
            <text x={chart.w - chart.padR} y={Math.max(chart.padT + 10, chart.ceilY - 6)} textAnchor="end" fill="#9A9A9A" fontSize="10" fontFamily="DM Sans, sans-serif">
              Limit: {(1 / Math.max(0.01, serialPct / 100)).toFixed(1)}×
            </text>

            <polyline points={chart.path} fill="none" stroke="#EFEFEF" strokeWidth="2" />

            <text x={chart.padL} y={chart.h - 12} fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">1 core</text>
            <text x={chart.padL + chart.cw / 2} y={chart.h - 12} textAnchor="middle" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">Parallel Cores (N)</text>
            <text x={chart.w - chart.padR} y={chart.h - 12} textAnchor="end" fill="#858585" fontSize="10" fontFamily="DM Sans, sans-serif">64 cores</text>
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-px bg-[#222222] border border-[#222222]">
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs text-[#858585]">3-Tier AMAT (L1 · DRAM · SSD)</div>
            <div className="text-2xl text-[#EFEFEF] tabular-nums mt-1">
              {amat >= 1000 ? `${(amat / 1000).toFixed(2)} µs` : `${amat.toFixed(1)} ns`}
            </div>
          </div>
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs text-[#858585]">64-Core Speedup</div>
            <div className="text-2xl text-[#B5B5B5] tabular-nums mt-1">
              {(1 / (serialPct / 100 + (1 - serialPct / 100) / 64)).toFixed(1)}×
            </div>
          </div>
          <div className="bg-[#0D0D0D] p-4">
            <div className="text-xs text-[#858585]">∞-Core Hard Cap</div>
            <div className="text-2xl text-[#EFEFEF] tabular-nums mt-1">
              {(100 / Math.max(1, serialPct)).toFixed(1)}×
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div>
          <div className="flex justify-between text-xs mb-3">
            <label htmlFor="cache-l1" className="text-[#EFEFEF]">L1 Cache Hit Rate</label>
            <span className="tabular-nums text-[#B5B5B5]">{l1Hit}%</span>
          </div>
          <input id="cache-l1" type="range" min={50} max={99} value={l1Hit} onChange={(e) => setL1Hit(Number(e.target.value))} className="mono-slider" />
        </div>

        <div className="pt-5 border-t border-[#222222]">
          <div className="flex justify-between text-xs mb-3">
            <label htmlFor="cache-dram" className="text-[#EFEFEF]">Misses Served by DRAM (vs. SSD)</label>
            <span className="tabular-nums text-[#B5B5B5]">{dramRate}%</span>
          </div>
          <input id="cache-dram" type="range" min={50} max={100} value={dramRate} onChange={(e) => setDramRate(Number(e.target.value))} className="mono-slider" />
        </div>

        <div className="pt-5 border-t border-[#222222]">
          <div className="flex justify-between text-xs mb-3">
            <label htmlFor="amdahl-s" className="text-[#EFEFEF]">Serial Bottleneck (s)</label>
            <span className="tabular-nums text-[#B5B5B5]">{serialPct}%</span>
          </div>
          <input id="amdahl-s" type="range" min={1} max={50} value={serialPct} onChange={(e) => setSerialPct(Number(e.target.value))} className="mono-slider" />
        </div>

        <p className="text-xs text-[#9A9A9A] leading-relaxed pt-4 border-t border-[#222222]">
          Even a 1% page-fault spill onto NVMe (~50 µs) dwarfs L1 cache hits (~1 ns) by 50,000×. Locality governs real hardware throughput far more strongly than nominal core counts.
        </p>
      </div>
    </div>
  );
}
