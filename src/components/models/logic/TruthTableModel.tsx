import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

interface FormulaSpec {
  id: string;
  label: string;
  tex: string;
  vars: 2 | 3;
  evalFn: (p: boolean, q: boolean, r: boolean) => boolean;
}

const FORMULAS: FormulaSpec[] = [
  {
    id: 'contrapositive',
    label: 'Contraposition',
    tex: '(p \\to q) \\leftrightarrow (\\neg q \\to \\neg p)',
    vars: 2,
    evalFn: (p, q) => (!p || q) === (q || !p),
  },
  {
    id: 'de-morgan',
    label: 'De Morgan Equivalence',
    tex: '\\neg(p \\land q) \\leftrightarrow (\\neg p \\lor \\neg q)',
    vars: 2,
    evalFn: (p, q) => !(p && q) === (!p || !q),
  },
  {
    id: 'peirce',
    label: 'Peirce’s Law',
    tex: '((p \\to q) \\to p) \\to p',
    vars: 2,
    evalFn: (p, q) => !(!(!p || q) || p) || p,
  },
  {
    id: 'affirm-consequent',
    label: 'Affirming Consequent',
    tex: '((p \\to q) \\land q) \\to p',
    vars: 2,
    evalFn: (p, q) => !((!p || q) && q) || p,
  },
  {
    id: 'implication',
    label: 'Material Conditional',
    tex: 'p \\to q',
    vars: 2,
    evalFn: (p, q) => !p || q,
  },
  {
    id: 'contradiction',
    label: 'Contradiction',
    tex: '(p \\land q) \\land \\neg(p \\lor q)',
    vars: 2,
    evalFn: (p, q) => p && q && !(p || q),
  },
  {
    id: 'transitivity',
    label: 'Hypothetical Syllogism',
    tex: '((p \\to q) \\land (q \\to r)) \\to (p \\to r)',
    vars: 3,
    evalFn: (p, q, r) => !((!p || q) && (!q || r)) || !p || r,
  },
];

export function TruthTableModel() {
  const [formulaId, setFormulaId] = useState<string>(FORMULAS[0].id);
  const [selectedRow, setSelectedRow] = useState<number>(0);

  const spec = FORMULAS.find((f) => f.id === formulaId) ?? FORMULAS[0];

  const rows = useMemo(() => {
    const count = spec.vars === 3 ? 8 : 4;
    const result: { p: boolean; q: boolean; r: boolean; out: boolean }[] = [];
    for (let i = 0; i < count; i++) {
      const p = spec.vars === 3 ? Boolean((i >> 2) & 1) : Boolean((i >> 1) & 1);
      const q = spec.vars === 3 ? Boolean((i >> 1) & 1) : Boolean(i & 1);
      const r = spec.vars === 3 ? Boolean(i & 1) : false;
      result.push({ p, q, r, out: spec.evalFn(p, q, r) });
    }
    return result;
  }, [spec]);

  const trueCount = rows.filter((row) => row.out).length;
  const classification =
    trueCount === rows.length
      ? 'Tautology'
      : trueCount === 0
        ? 'Contradiction'
        : 'Contingency';

  const active = rows[Math.min(selectedRow, rows.length - 1)];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Propositional Evaluator · Ch. 02</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            {spec.label}
          </h2>
        </div>
        <div className="text-right">
          <p className="text-[11px] text-[#7A7A7A]">Classification</p>
          <p className="text-sm font-medium text-[#EFEFEF] tabular-nums">
            {classification} ({trueCount}/{rows.length})
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {FORMULAS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => {
              setFormulaId(f.id);
              setSelectedRow(0);
            }}
            className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
              f.id === spec.id
                ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium'
                : 'bg-transparent text-[#9A9A9A] border-[#242424] hover:text-[#EFEFEF] hover:border-[#444444]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <MathBlock tex={spec.tex} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm font-sans tabular-nums">
            <thead>
              <tr className="border-y border-[#2B2B2B] text-xs text-[#858585]">
                <th className="py-2.5 pr-4 font-normal">Row</th>
                <th className="py-2.5 pr-4 font-normal">p</th>
                <th className="py-2.5 pr-4 font-normal">q</th>
                {spec.vars === 3 && <th className="py-2.5 pr-4 font-normal">r</th>}
                <th className="py-2.5 text-right font-normal">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A1A1A]">
              {rows.map((row, idx) => {
                const isSelected = idx === Math.min(selectedRow, rows.length - 1);
                return (
                  <tr
                    key={idx}
                    onClick={() => setSelectedRow(idx)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#161616]' : 'hover:bg-[#101010]'
                    }`}
                  >
                    <td className="py-2.5 pr-4 text-xs text-[#7A7A7A]">{idx + 1}</td>
                    <td className="py-2.5 pr-4 text-[#CFCFCF]">{row.p ? '1' : '0'}</td>
                    <td className="py-2.5 pr-4 text-[#CFCFCF]">{row.q ? '1' : '0'}</td>
                    {spec.vars === 3 && (
                      <td className="py-2.5 pr-4 text-[#CFCFCF]">{row.r ? '1' : '0'}</td>
                    )}
                    <td
                      className={`py-2.5 text-right font-medium ${
                        row.out ? 'text-[#EFEFEF]' : 'text-[#7A7A7A]'
                      }`}
                    >
                      {row.out ? 'T (1)' : 'F (0)'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-5 border border-[#1E1E1E] bg-[#080808] p-4 space-y-4">
          <div className="text-xs text-[#858585]">Valuation Bar Chart</div>
          <svg viewBox="0 0 260 110" className="w-full h-auto" role="img" aria-label="Truth table bar plot">
            <line x1="20" y1="90" x2="245" y2="90" stroke="#2A2A2A" strokeWidth="1" />
            <line x1="20" y1="20" x2="245" y2="20" stroke="#1E1E1E" strokeWidth="1" strokeDasharray="3 3" />
            <text x="14" y="24" textAnchor="end" fontSize="9" fill="#7A7A7A">1</text>
            <text x="14" y="93" textAnchor="end" fontSize="9" fill="#7A7A7A">0</text>
            {rows.map((row, idx) => {
              const step = 220 / rows.length;
              const bw = Math.max(12, step - 8);
              const x = 24 + idx * step + (step - bw) / 2;
              const y = row.out ? 20 : 80;
              const h = row.out ? 70 : 10;
              const isSelected = idx === Math.min(selectedRow, rows.length - 1);
              return (
                <g key={idx} onClick={() => setSelectedRow(idx)} className="cursor-pointer">
                  <rect
                    x={x}
                    y={y}
                    width={bw}
                    height={h}
                    fill={row.out ? (isSelected ? '#EFEFEF' : '#858585') : '#1E1E1E'}
                    stroke={isSelected ? '#EFEFEF' : 'none'}
                    strokeWidth={isSelected ? 1.5 : 0}
                  />
                  <text
                    x={x + bw / 2}
                    y="104"
                    textAnchor="middle"
                    fontSize="9"
                    fill={isSelected ? '#EFEFEF' : '#7A7A7A'}
                  >
                    {idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="text-xs text-[#A8A8A8] leading-relaxed">
            Selected row: <span className="text-[#EFEFEF] tabular-nums">p={active.p ? '1' : '0'}, q={active.q ? '1' : '0'}{spec.vars === 3 ? `, r=${active.r ? '1' : '0'}` : ''}</span> yields{' '}
            <span className="text-[#EFEFEF] font-medium">{active.out ? 'True' : 'False (counterexample)'}</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
