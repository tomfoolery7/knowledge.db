import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

const N = 18;

export function PercolationGridModel() {
  const [prob, setProb] = useState(0.59);
  const [seed, setSeed] = useState(1);

  const { grid, spanningSet, spans, openCount } = useMemo(() => {
    const vals: number[] = [];
    for (let i = 0; i < N * N; i++) {
      // Deterministic hash per cell + seed
      const x = Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453;
      vals.push(x - Math.floor(x));
    }
    const open = vals.map((v) => v < prob);
    const openCnt = open.filter(Boolean).length;

    // BFS from top row
    const visited = new Set<number>();
    const queue: number[] = [];
    for (let c = 0; c < N; c++) {
      if (open[c]) {
        visited.add(c);
        queue.push(c);
      }
    }
    let hitBottom = false;
    while (queue.length > 0) {
      const idx = queue.shift()!;
      const r = Math.floor(idx / N);
      const c = idx % N;
      if (r === N - 1) hitBottom = true;
      const neigh = [
        r > 0 ? (r - 1) * N + c : -1,
        r < N - 1 ? (r + 1) * N + c : -1,
        c > 0 ? r * N + (c - 1) : -1,
        c < N - 1 ? r * N + (c + 1) : -1,
      ];
      for (const nIdx of neigh) {
        if (nIdx >= 0 && open[nIdx] && !visited.has(nIdx)) {
          visited.add(nIdx);
          queue.push(nIdx);
        }
      }
    }
    return { grid: open, spanningSet: visited, spans: hitBottom, openCount: openCnt };
  }, [prob, seed]);

  const cell = 11;
  const dim = N * cell;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Phase Transitions · Ch. 18</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            2D Site Percolation
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Top-to-Bottom Path</div>
          <div className={`text-xl font-medium ${spans ? 'text-[#EFEFEF]' : 'text-[#7A7A7A]'}`}>
            {spans ? 'Connected' : 'Blocked'}
          </div>
        </div>
      </div>

      <MathBlock tex={`p = ${prob.toFixed(2)}, \\qquad p_c^{\\text{2D site}} \\approx 0.5927, \\qquad \\text{Open sites} = ${openCount}/${N * N}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 border border-[#1A1A1A] bg-[#080808] p-4 flex justify-center">
          <svg viewBox={`0 0 ${dim} ${dim}`} className="w-full max-w-[230px] h-auto" role="img" aria-label="2D site percolation lattice">
            {grid.map((isOpen, idx) => {
              const r = Math.floor(idx / N);
              const c = idx % N;
              const inCluster = spanningSet.has(idx);
              const fill = !isOpen ? '#121212' : inCluster ? '#EFEFEF' : '#4E4E4E';
              return <rect key={idx} x={c * cell + 0.5} y={r * cell + 0.5} width={cell - 1} height={cell - 1} fill={fill} />;
            })}
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Occupancy Probability p</span><span className="text-[#EFEFEF]">{prob.toFixed(2)}</span></div>
            <input type="range" min={0.2} max={0.85} step={0.01} value={prob} onChange={(e) => setProb(Number(e.target.value))} className="mono-slider" />
          </label>
          <button type="button" onClick={() => setSeed((s) => s + 1)} className="px-3 py-1.5 text-xs border border-[#3A3A3A] text-[#EFEFEF] hover:bg-[#1A1A1A]">
            New Lattice Sample
          </button>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Bright cells mark the cluster reachable from the top edge; mid-gray cells are isolated open pockets. Global connectivity snaps on abruptly near <span className="text-[#B5B5B5]">p ≈ 0.59</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
