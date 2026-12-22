import { useMemo, useState } from 'react';
import { MathText } from '../../MathText';

interface RuleMeta {
  rule: number;
  label: string;
  wolframClass: string;
  summary: string;
}

const RULES: RuleMeta[] = [
  { rule: 30, label: 'Rule 30', wolframClass: 'Class III · Chaotic', summary: 'Aperiodic pseudorandom center column; sensitive to single-bit perturbations.' },
  { rule: 90, label: 'Rule 90', wolframClass: 'Class II · Fractal', summary: 'Pure XOR linearity generating a self-similar Sierpiński triangle.' },
  { rule: 110, label: 'Rule 110', wolframClass: 'Class IV · Complex', summary: 'Localized gliders supporting Turing-complete universal computation.' },
  { rule: 184, label: 'Rule 184', wolframClass: 'Class II · Conserved', summary: 'Conserves particle count; models one-lane traffic jams and ballistic annihilation.' },
];

const COLS = 65;
const ROWS = 34;

function evolve(rule: number, seedMode: 'single' | 'random'): number[][] {
  const grid: number[][] = [];
  const first = new Array<number>(COLS).fill(0);
  if (seedMode === 'single') {
    first[Math.floor(COLS / 2)] = 1;
  } else {
    // Deterministic pseudo-random pattern so switching rules is comparable
    let state = 1337;
    for (let c = 0; c < COLS; c++) {
      state = (state * 1103515245 + 12345) & 0x7fffffff;
      first[c] = (state >> 16) % 2;
    }
  }
  grid.push(first);

  for (let r = 1; r < ROWS; r++) {
    const prev = grid[r - 1];
    const next = new Array<number>(COLS).fill(0);
    for (let c = 0; c < COLS; c++) {
      const left = prev[(c - 1 + COLS) % COLS];
      const center = prev[c];
      const right = prev[(c + 1) % COLS];
      const idx = (left << 2) | (center << 1) | right;
      next[c] = (rule >> idx) & 1;
    }
    grid.push(next);
  }
  return grid;
}

export function CellularAutomatonModel() {
  const [ruleNum, setRuleNum] = useState<number>(110);
  const [seedMode, setSeedMode] = useState<'single' | 'random'>('single');

  const meta = RULES.find((r) => r.rule === ruleNum) ?? RULES[0];
  const grid = useMemo(() => evolve(ruleNum, seedMode), [ruleNum, seedMode]);

  const density = useMemo(() => {
    const total = ROWS * COLS;
    let live = 0;
    for (const row of grid) {
      for (const cell of row) live += cell;
    }
    return live / total;
  }, [grid]);

  const cellSize = 6;
  const svgW = COLS * cellSize;
  const svgH = ROWS * cellSize;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Elementary Cellular Automaton · Ch. 05</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Emergent Spacetime Lattice
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">{meta.wolframClass}</div>
          <div className="text-lg font-medium text-[#EFEFEF]">Density {(density * 100).toFixed(1)}%</div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 bg-[#111111] border border-[#222222] p-1">
          {RULES.map((r) => (
            <button
              key={r.rule}
              type="button"
              onClick={() => setRuleNum(r.rule)}
              className={`px-3 py-1.5 text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                ruleNum === r.rule ? 'bg-[#EFEFEF] text-[#080808]' : 'text-[#858585] hover:text-[#EFEFEF]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-1 bg-[#111111] border border-[#222222] p-1">
          <button
            type="button"
            onClick={() => setSeedMode('single')}
            className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              seedMode === 'single' ? 'bg-[#EFEFEF] text-[#080808]' : 'text-[#858585] hover:text-[#EFEFEF]'
            }`}
          >
            Single Seed
          </button>
          <button
            type="button"
            onClick={() => setSeedMode('random')}
            className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              seedMode === 'random' ? 'bg-[#EFEFEF] text-[#080808]' : 'text-[#858585] hover:text-[#EFEFEF]'
            }`}
          >
            Mixed Seed
          </button>
        </div>
      </div>

      <div className="border border-[#1A1A1A] bg-[#080808] p-4">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto block" role="img" aria-label={`${meta.label} spacetime grid`}>
          <rect x="0" y="0" width={svgW} height={svgH} fill="#080808" />
          {grid.map((row, r) =>
            row.map((cell, c) =>
              cell === 1 ? (
                <rect
                  key={`${r}-${c}`}
                  x={c * cellSize + 0.5}
                  y={r * cellSize + 0.5}
                  width={cellSize - 1}
                  height={cellSize - 1}
                  fill="#EFEFEF"
                />
              ) : null
            )
          )}
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-1">
        <div className="md:col-span-7 space-y-1.5">
          <div className="text-[11px] font-sans tabular-nums text-[#7A7A7A]">
            Neighborhood Lookup Table (binary {ruleNum.toString(2).padStart(8, '0')})
          </div>
          <div className="grid grid-cols-8 gap-1.5">
            {[7, 6, 5, 4, 3, 2, 1, 0].map((idx) => {
              const out = (ruleNum >> idx) & 1;
              const bits = [(idx >> 2) & 1, (idx >> 1) & 1, idx & 1];
              return (
                <div key={idx} className="border border-[#1E1E1E] bg-[#080808] p-1.5 flex flex-col items-center gap-1">
                  <div className="flex gap-0.5">
                    {bits.map((b, i) => (
                      <span
                        key={i}
                        className={`w-2 h-2 border border-[#3A3A3A] ${b ? 'bg-[#EFEFEF]' : 'bg-[#080808]'}`}
                      />
                    ))}
                  </div>
                  <span
                    className={`w-2.5 h-2.5 border border-[#5A5A5A] ${out ? 'bg-[#EFEFEF]' : 'bg-[#080808]'}`}
                  />
                </div>
              );
            })}
          </div>
        </div>
        <p className="md:col-span-5 text-xs text-[#9A9A9A] leading-relaxed">
          {meta.summary} Each row evolves synchronously from the 3-cell neighborhood above with wrap-around boundaries (<MathText text="$2^8 = 256$" /> possible elementary rules).
        </p>
      </div>
    </div>
  );
}
