import { useState } from 'react';

type Move = 'C' | 'D';

export function NashPrisonerModel() {
  const [p1, setP1] = useState<Move>('D');
  const [p2, setP2] = useState<Move>('D');

  const matrix: Record<string, [number, number, string]> = {
    'C-C': [3, 3, 'Pareto-optimal mutual cooperation—unstable in one-shot play.'],
    'C-D': [0, 5, 'Player A is exploited; switching to Defect strictly pays +1.'],
    'D-C': [5, 0, 'Player B is exploited; switching to Defect strictly pays +1.'],
    'D-D': [1, 1, 'Unique Nash Equilibrium—neither player gains by switching alone.'],
  };
  const [u1, u2, note] = matrix[`${p1}-${p2}`];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Game Theory · Ch. 05</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Prisoner’s Dilemma Payoff Matrix
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Payoff (A, B)</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">({u1}, {u2})</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <div className="grid grid-cols-3 gap-2 text-xs text-center">
            <div />
            <div className="text-[#858585] py-1">B: Cooperate</div>
            <div className="text-[#858585] py-1">B: Defect</div>

            <div className="text-[#858585] flex items-center justify-center">A: Cooperate</div>
            <button type="button" onClick={() => { setP1('C'); setP2('C'); }} className={`p-4 border tabular-nums cursor-pointer ${p1 === 'C' && p2 === 'C' ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]' : 'bg-[#101010] text-[#EFEFEF] border-[#262626]'}`}>(3, 3)</button>
            <button type="button" onClick={() => { setP1('C'); setP2('D'); }} className={`p-4 border tabular-nums cursor-pointer ${p1 === 'C' && p2 === 'D' ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]' : 'bg-[#101010] text-[#EFEFEF] border-[#262626]'}`}>(0, 5)</button>

            <div className="text-[#858585] flex items-center justify-center">A: Defect</div>
            <button type="button" onClick={() => { setP1('D'); setP2('C'); }} className={`p-4 border tabular-nums cursor-pointer ${p1 === 'D' && p2 === 'C' ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]' : 'bg-[#101010] text-[#EFEFEF] border-[#262626]'}`}>(5, 0)</button>
            <button type="button" onClick={() => { setP1('D'); setP2('D'); }} className={`p-4 border tabular-nums cursor-pointer ${p1 === 'D' && p2 === 'D' ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]' : 'bg-[#101010] text-[#EFEFEF] border-[#262626]'}`}>(1, 1) ★</button>
          </div>
        </div>
        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="text-[#EFEFEF] font-medium">Outcome: {p1 === 'C' ? 'Cooperate' : 'Defect'} / {p2 === 'C' ? 'Cooperate' : 'Defect'}</div>
          <p className="text-[#9A9A9A] leading-relaxed">{note}</p>
        </div>
      </div>
    </div>
  );
}
