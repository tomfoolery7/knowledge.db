import { useState } from 'react';
import { MathText } from '../../MathText';

interface ReductionTrace {
  id: string;
  label: string;
  note: string;
  steps: { term: string; rule: string }[];
}

const TRACES: ReductionTrace[] = [
  {
    id: 'not-true',
    label: 'NOT TRUE',
    note: 'Church booleans select either the first (TRUE = λxy.x) or second (FALSE = λxy.y) argument.',
    steps: [
      { term: '(\\lambda p.\\, p\\; \\mathrm{F}\\; \\mathrm{T})\\; \\mathrm{T}', rule: 'Initial redex' },
      { term: '\\mathrm{T}\\; \\mathrm{F}\\; \\mathrm{T}', rule: 'β: [p := T]' },
      { term: '(\\lambda xy.\\, x)\\; \\mathrm{F}\\; \\mathrm{T}', rule: 'Expand T' },
      { term: '(\\lambda y.\\, \\mathrm{F})\\; \\mathrm{T}', rule: 'β: [x := F]' },
      { term: '\\mathrm{F}', rule: 'β: [y := T] (normal form)' },
    ],
  },
  {
    id: 'skk',
    label: 'S K K x → x',
    note: 'The identity combinator I is redundant—it compiles directly from S = λxyz.xz(yz) and K = λxy.x.',
    steps: [
      { term: 'S\\; K\\; K\\; x', rule: 'Initial application' },
      { term: '(K\\; x)\\; (K\\; x)', rule: 'S rule: xz(yz)' },
      { term: '(\\lambda y.\\, x)\\; (K\\; x)', rule: 'Expand outer K' },
      { term: 'x', rule: 'K discards second arg (normal form)' },
    ],
  },
  {
    id: 'succ-1',
    label: 'SUCC c₁ → c₂',
    note: 'Church numeral n applies f exactly n times; SUCC wraps one extra application of f.',
    steps: [
      { term: '(\\lambda nfx.\\, f(nfx))\\; (\\lambda gx.\\, gx)', rule: 'Initial SUCC c₁' },
      { term: '\\lambda fx.\\, f((\\lambda gx.\\, gx)\\; f\\; x)', rule: 'β: [n := c₁]' },
      { term: '\\lambda fx.\\, f((\\lambda x.\\, fx)\\; x)', rule: 'β: [g := f]' },
      { term: '\\lambda fx.\\, f(fx)', rule: 'β: normal form = c₂' },
    ],
  },
  {
    id: 'omega',
    label: 'Ω (Diverges)',
    note: 'Untyped self-application reproduces itself identically forever—showing why simple types ban x(x).',
    steps: [
      { term: '(\\lambda x.\\, xx)\\; (\\lambda x.\\, xx)', rule: 'Initial term Ω' },
      { term: '(\\lambda x.\\, xx)\\; (\\lambda x.\\, xx)', rule: 'β: [x := λx.xx] → identical!' },
      { term: '(\\lambda x.\\, xx)\\; (\\lambda x.\\, xx)', rule: 'No normal form exists' },
    ],
  },
];

export function LambdaReducerModel() {
  const [traceId, setTraceId] = useState(TRACES[0].id);
  const [stepIdx, setStepIdx] = useState(0);

  const trace = TRACES.find((t) => t.id === traceId) ?? TRACES[0];
  const clamped = Math.min(stepIdx, trace.steps.length - 1);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Untyped Lambda Calculus · Ch. 16</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            β-Reduction Stepper
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TRACES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTraceId(t.id);
                setStepIdx(0);
              }}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                t.id === traceId
                  ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF] font-medium'
                  : 'bg-transparent text-[#9A9A9A] border-[#242424] hover:text-[#EFEFEF]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {trace.steps.map((s, idx) => {
          const active = idx === clamped;
          const visible = idx <= clamped;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`w-full text-left p-4 border flex flex-wrap items-center justify-between gap-3 transition-colors cursor-pointer ${
                active
                  ? 'border-[#EFEFEF] bg-[#141414] text-[#EFEFEF]'
                  : visible
                    ? 'border-[#242424] bg-[#080808] text-[#B5B5B5]'
                    : 'border-[#181818] bg-[#080808] text-[#4D4D4D]'
              }`}
            >
              <span className="text-sm tabular-nums">
                <span className="text-[#7A7A7A] mr-3 text-xs">#{idx}</span>
                {visible ? <MathText text={`$${s.term}$`} /> : '•••'}
              </span>
              <span className="text-xs text-[#858585]">{visible ? s.rule : 'Locked'}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1E1E1E] pt-4 text-xs">
        <p className="text-[#858585] max-w-xl">{trace.note}</p>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={clamped === 0}
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            className="px-3 py-1.5 border border-[#2A2A2A] text-[#EFEFEF] disabled:opacity-35 cursor-pointer"
          >
            Prev
          </button>
          <button
            type="button"
            disabled={clamped >= trace.steps.length - 1}
            onClick={() => setStepIdx((s) => Math.min(trace.steps.length - 1, s + 1))}
            className="px-3 py-1.5 bg-[#EFEFEF] text-[#080808] font-medium disabled:opacity-35 cursor-pointer"
          >
            Next Step
          </button>
        </div>
      </div>
    </div>
  );
}
