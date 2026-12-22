import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

const G = 12;

function runSchelling(threshold: number, steps: number): { grid: number[]; seg: number } {
  const n = G * G;
  // 0 = empty, 1 = light, 2 = dark
  const grid: number[] = [];
  for (let i = 0; i < n; i++) {
    const h = Math.sin((i + 1) * 91.7) * 43758.5453;
    const u = h - Math.floor(h);
    if (u < 0.14) grid.push(0);
    else if (u < 0.57) grid.push(1);
    else grid.push(2);
  }

  const sameFrac = (idx: number): number => {
    const t = grid[idx];
    const r = Math.floor(idx / G);
    const c = idx % G;
    let same = 0;
    let total = 0;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < G && nc >= 0 && nc < G) {
          const nt = grid[nr * G + nc];
          if (nt !== 0) {
            total++;
            if (nt === t) same++;
          }
        }
      }
    }
    return total === 0 ? 1 : same / total;
  };

  for (let s = 0; s < steps; s++) {
    const unhappy: number[] = [];
    const empties: number[] = [];
    for (let i = 0; i < n; i++) {
      if (grid[i] === 0) empties.push(i);
      else if (sameFrac(i) < threshold) unhappy.push(i);
    }
    if (unhappy.length === 0 || empties.length === 0) break;
    const moves = Math.min(unhappy.length, empties.length);
    for (let m = 0; m < moves; m++) {
      const from = unhappy[m];
      const to = empties[(m * 3 + s) % empties.length];
      if (grid[to] === 0) {
        grid[to] = grid[from];
        grid[from] = 0;
      }
    }
  }

  let sum = 0;
  let count = 0;
  for (let i = 0; i < n; i++) {
    if (grid[i] !== 0) {
      sum += sameFrac(i);
      count++;
    }
  }
  return { grid, seg: count > 0 ? sum / count : 0 };
}

export function SchellingModel() {
  const [threshold, setThreshold] = useState(0.35);
  const [steps, setSteps] = useState(12);

  const { grid, seg } = useMemo(() => runSchelling(threshold, steps), [threshold, steps]);
  const cell = 16;
  const dim = G * cell;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Emergent Sorting · Ch. 19</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Schelling Segregation Lattice
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Mean Like-Neighbors</div>
          <div className="text-xl font-medium text-[#EFEFEF]">{(seg * 100).toFixed(1)}%</div>
        </div>
      </div>

      <MathBlock tex={`\\text{Local tolerance } \\ge ${(threshold * 100).toFixed(0)}\\% \\;\\Longrightarrow\\; \\text{Global similarity } ${(seg * 100).toFixed(1)}\\%`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 border border-[#1A1A1A] bg-[#080808] p-4 flex justify-center">
          <svg viewBox={`0 0 ${dim} ${dim}`} className="w-full max-w-[230px] h-auto" role="img" aria-label="Schelling segregation agent lattice">
            {grid.map((v, i) => {
              const r = Math.floor(i / G);
              const c = i % G;
              const fill = v === 0 ? '#0B0B0B' : v === 1 ? '#EFEFEF' : '#555555';
              return <rect key={i} x={c * cell + 1} y={r * cell + 1} width={cell - 2} height={cell - 2} fill={fill} stroke="#181818" strokeWidth="0.5" />;
            })}
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Desired Similar Neighbors</span><span className="text-[#EFEFEF]">{(threshold * 100).toFixed(0)}%</span></div>
            <input type="range" min={0.15} max={0.75} step={0.05} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Relocation Rounds</span><span className="text-[#EFEFEF]">{steps}</span></div>
            <input type="range" min={0} max={25} step={1} value={steps} onChange={(e) => setSteps(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Even mild personal preferences (~35% similar neighbors) drive cascading moves that lock the final lattice into stark macro-level segregation above 70–85%.
          </p>
        </div>
      </div>
    </div>
  );
}
