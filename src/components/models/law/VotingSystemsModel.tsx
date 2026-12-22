import { useState } from 'react';

const PARTIES = [
  { name: 'Party A', votePct: 42, fptpSeats: 62 },
  { name: 'Party B', votePct: 35, fptpSeats: 34 },
  { name: 'Party C', votePct: 15, fptpSeats: 4 },
  { name: 'Party D', votePct: 8, fptpSeats: 0 },
];

export function VotingSystemsModel() {
  const [mode, setMode] = useState<'pr' | 'fptp'>('fptp');

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Electoral Math · Ch. 04</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            PR vs. Winner-Take-All Seat Bonus
          </h2>
        </div>
        <div className="flex gap-2">
          {(['fptp', 'pr'] as const).map((m) => (
            <button key={m} type="button" onClick={() => setMode(m)} className={`px-3 py-1.5 text-xs font-medium border cursor-pointer ${mode === m ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]' : 'bg-[#080808] text-[#EFEFEF] border-[#333333]'}`}>
              {m === 'fptp' ? 'FPTP Districts' : 'Proportional (PR)'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 border border-[#1A1A1A] bg-[#080808] p-5">
        {PARTIES.map((p) => {
          const seats = mode === 'pr' ? p.votePct : p.fptpSeats;
          return (
            <div key={p.name} className="space-y-1">
              <div className="flex justify-between text-xs tabular-nums">
                <span className="text-[#C8C8C8]">{p.name} <span className="text-[#7A7A7A]">({p.votePct}% votes)</span></span>
                <span className="text-[#EFEFEF] font-medium">{seats}% seats</span>
              </div>
              <div className="w-full h-3 bg-[#151515]"><div className="h-full bg-[#EFEFEF]" style={{ width: `${seats}%` }} /></div>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-[#9A9A9A]">
        Illustrative 100-seat chamber: winner-take-all districts amplify pluralities into single-party majorities while squeezing minor parties (Duverger’s law).
      </p>
    </div>
  );
}
