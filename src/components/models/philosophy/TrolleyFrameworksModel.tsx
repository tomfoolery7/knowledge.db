import { useState } from 'react';

type Scenario = 'switch' | 'bridge';
type Lens = 'util' | 'deon' | 'virtue';

const VERDICTS: Record<Scenario, Record<Lens, { call: string; reason: string }>> = {
  switch: {
    util: { call: 'Pull Switch', reason: 'One loss avoids five losses; net welfare favors diverting the track (+4 lives).' },
    deon: { call: 'Debated / Permissible', reason: 'Under Double Effect, death is a foreseen side effect—not used directly as a means.' },
    virtue: { call: 'Context-Dependent', reason: 'Seeks compassionate courage minimizing catastrophe under tragic constraint.' },
  },
  bridge: {
    util: { call: 'Push Bystander', reason: 'Pure act utilitarianism calculates identical 5 vs. 1 arithmetic.' },
    deon: { call: 'Impermissible', reason: 'Strictly forbids using an innocent person as a physical instrument to save others.' },
    virtue: { call: 'Resist Instrumental Harm', reason: 'Moral character recoils from direct intentional killing even for good ends.' },
  },
};

export function TrolleyFrameworksModel() {
  const [scenario, setScenario] = useState<Scenario>('switch');
  const [lens, setLens] = useState<Lens>('deon');
  const v = VERDICTS[scenario][lens];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Normative Conflict · Ch. 06</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Trolley Dilemma &amp; Three Moral Lenses
          </h2>
        </div>
        <div className="flex border border-[#262626] divide-x divide-[#262626] text-xs">
          {(['switch', 'bridge'] as Scenario[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScenario(s)}
              className={`px-3 py-1.5 cursor-pointer ${scenario === s ? 'bg-[#EFEFEF] text-[#080808]' : 'bg-[#080808] text-[#9A9A9A]'}`}
            >
              {s === 'switch' ? 'Switch' : 'Footbridge'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 340 160" className="w-full h-auto" role="img" aria-label="Track diversion versus direct footbridge trolley diagram">
            <line x1="25" y1="100" x2="315" y2="100" stroke="#EFEFEF" strokeWidth="2" />
            {scenario === 'switch' ? (
              <>
                <path d="M 120 100 Q 170 100 195 52 L 315 52" fill="none" stroke="#858585" strokeWidth="1.8" strokeDasharray="4 3" />
                <circle cx="260" cy="52" r="5" fill="#EFEFEF" />
              </>
            ) : (
              <>
                <line x1="150" y1="36" x2="210" y2="36" stroke="#858585" strokeWidth="3" />
                <circle cx="180" cy="26" r="5" fill="#EFEFEF" />
                <line x1="180" y1="38" x2="180" y2="94" stroke="#666666" strokeDasharray="3 3" />
              </>
            )}
            <rect x="40" y="84" width="38" height="16" fill="#EFEFEF" />
            {[240, 256, 272, 288, 304].map((x) => (
              <circle key={x} cx={x} cy="100" r="4" fill="#A0A0A0" />
            ))}
          </svg>
        </div>
        <div className="lg:col-span-6 space-y-4 text-xs">
          <div className="flex border border-[#262626] divide-x divide-[#262626]">
            {([['util', 'Utilitarian'], ['deon', 'Deontology'], ['virtue', 'Virtue']] as const).map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => setLens(id)}
                className={`flex-1 py-2 cursor-pointer ${lens === id ? 'bg-[#EFEFEF] text-[#080808]' : 'bg-[#080808] text-[#9A9A9A]'}`}
              >
                {lbl}
              </button>
            ))}
          </div>
          <div className="border border-[#1E1E1E] bg-[#080808] p-4 space-y-1.5">
            <div className="text-sm font-medium text-[#EFEFEF]">{v.call}</div>
            <p className="text-[#9A9A9A] leading-relaxed">{v.reason}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
