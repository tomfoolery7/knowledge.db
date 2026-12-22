import { useMemo, useState } from 'react';

type Lit = { v: string; neg: boolean };
type Val = boolean | null;

const PRESETS = [
  {
    id: 'sat',
    label: 'Satisfiable CNF',
    vars: ['a', 'b', 'c'],
    clauses: [
      [{ v: 'a', neg: false }, { v: 'b', neg: false }],
      [{ v: 'a', neg: true }, { v: 'c', neg: false }],
      [{ v: 'b', neg: true }, { v: 'c', neg: true }],
    ] as Lit[][],
  },
  {
    id: 'unsat-unit',
    label: 'Unit-Prop UNSAT',
    vars: ['a', 'b', 'c'],
    clauses: [
      [{ v: 'a', neg: false }],
      [{ v: 'a', neg: true }, { v: 'b', neg: false }],
      [{ v: 'b', neg: true }, { v: 'c', neg: false }],
      [{ v: 'a', neg: true }, { v: 'c', neg: true }],
    ] as Lit[][],
  },
];

function fmtLit(l: Lit) {
  return l.neg ? `¬${l.v}` : l.v;
}

export function DpllSolverModel() {
  const [presetId, setPresetId] = useState(PRESETS[1].id);
  const [assign, setAssign] = useState<Record<string, Val>>({ a: null, b: null, c: null });

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const evaluated = useMemo(() => {
    return preset.clauses.map((clause) => {
      let satisfied = false;
      const open: Lit[] = [];
      for (const lit of clause) {
        const val = assign[lit.v];
        if (val === null || val === undefined) open.push(lit);
        else if ((lit.neg && !val) || (!lit.neg && val)) satisfied = true;
      }
      const status: 'SAT' | 'CONFLICT' | 'UNIT' | 'OPEN' = satisfied
        ? 'SAT'
        : open.length === 0
          ? 'CONFLICT'
          : open.length === 1
            ? 'UNIT'
            : 'OPEN';
      return { clause, open, status };
    });
  }, [preset, assign]);

  const hasConflict = evaluated.some((c) => c.status === 'CONFLICT');
  const allSat = evaluated.every((c) => c.status === 'SAT');
  const unitLit = evaluated.find((c) => c.status === 'UNIT')?.open[0];

  const cycleVar = (v: string) => {
    setAssign((prev) => ({
      ...prev,
      [v]: prev[v] === null ? true : prev[v] === true ? false : null,
    }));
  };

  const propagateOne = () => {
    if (!unitLit) return;
    setAssign((prev) => ({ ...prev, [unitLit.v]: !unitLit.neg }));
  };

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Automated Deduction · Ch. 17</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            DPLL & Unit Propagation Explorer
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPresetId(p.id);
                setAssign({ a: null, b: null, c: null });
              }}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                p.id === presetId
                  ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium'
                  : 'bg-transparent text-[#9A9A9A] border-[#242424] hover:text-[#EFEFEF]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {preset.vars.map((v) => {
          const val = assign[v];
          return (
            <button
              key={v}
              type="button"
              onClick={() => cycleVar(v)}
              className={`px-4 py-2 text-xs border tabular-nums cursor-pointer transition-colors ${
                val === null
                  ? 'border-[#2B2B2B] bg-[#080808] text-[#9A9A9A]'
                  : val
                    ? 'border-[#EFEFEF] bg-[#EFEFEF] text-[#080808] font-medium'
                    : 'border-[#555555] bg-[#161616] text-[#EFEFEF]'
              }`}
            >
              {v} = {val === null ? '?' : val ? 'T' : 'F'}
            </button>
          );
        })}
        <button
          type="button"
          disabled={!unitLit}
          onClick={propagateOne}
          className="ml-auto px-3 py-2 text-xs border border-[#444444] text-[#EFEFEF] disabled:opacity-30 cursor-pointer hover:bg-[#1A1A1A]"
        >
          {unitLit ? `Propagate Unit (${fmtLit(unitLit)})` : 'No Unit Clause'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {evaluated.map((row, idx) => (
          <div
            key={idx}
            className={`p-4 border flex items-center justify-between text-xs tabular-nums ${
              row.status === 'SAT'
                ? 'border-[#2E2E2E] bg-[#111111] text-[#858585]'
                : row.status === 'CONFLICT'
                  ? 'border-[#EFEFEF] bg-[#1A1A1A] text-[#EFEFEF]'
                  : row.status === 'UNIT'
                    ? 'border-[#666666] bg-[#0E0E0E] text-[#EFEFEF]'
                    : 'border-[#1E1E1E] bg-[#080808] text-[#CFCFCF]'
            }`}
          >
            <span>({row.clause.map(fmtLit).join(' ∨ ')})</span>
            <span className="font-medium">
              {row.status === 'CONFLICT' ? '□ CONFLICT' : row.status === 'UNIT' ? `UNIT: ${fmtLit(row.open[0])}` : row.status}
            </span>
          </div>
        ))}
      </div>

      <p className="text-xs border-t border-[#1E1E1E] pt-3 text-[#A8A8A8]">
        Solver state:{' '}
        <strong className="text-[#EFEFEF]">
          {hasConflict ? 'Conflict (□) — backtrack or UNSAT' : allSat ? 'All clauses satisfied (SAT!)' : 'Undecided — click variables or propagate unit clauses.'}
        </strong>
      </p>
    </div>
  );
}
