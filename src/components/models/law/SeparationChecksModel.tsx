import { useState } from 'react';

type Branch = 'leg' | 'exec' | 'jud';

const INFO: Record<Branch, { name: string; power: string; checks: string }> = {
  leg: { name: 'Legislature', power: 'Writes statutes, approves budgets, ratifies treaties, holds oversight.', checks: 'Checked by executive veto and judicial constitutional review.' },
  exec: { name: 'Executive', power: 'Enforces statutes, commands defense, conducts diplomacy, appoints agencies.', checks: 'Checked by appropriations, impeachment, and court injunctions.' },
  jud: { name: 'Judiciary', power: 'Adjudicates disputes, interprets law, invalidates unconstitutional acts.', checks: 'Checked by appointment confirmation, jurisdiction statutes, and amendment.' },
};

export function SeparationChecksModel() {
  const [active, setActive] = useState<Branch>('jud');
  const cur = INFO[active];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="border-b border-[#1E1E1E] pb-5">
        <p className="text-xs font-sans tabular-nums text-[#858585]">Constitutional Architecture · Ch. 02</p>
        <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
          Separation of Powers &amp; Mutual Checks
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 360 200" className="w-full h-auto" role="img" aria-label="Triangular checks and balances among legislature, executive, and judiciary">
            <line x1="180" y1="45" x2="75" y2="150" stroke="#444444" strokeWidth="1.5" />
            <line x1="180" y1="45" x2="285" y2="150" stroke="#444444" strokeWidth="1.5" />
            <line x1="75" y1="150" x2="285" y2="150" stroke="#444444" strokeWidth="1.5" />
            {([['leg', 180, 45, 'Legislature'], ['exec', 75, 150, 'Executive'], ['jud', 285, 150, 'Judiciary']] as const).map(([id, x, y, lbl]) => (
              <g key={id} onClick={() => setActive(id)} className="cursor-pointer">
                <circle cx={x} cy={y} r="34" fill={active === id ? '#EFEFEF' : '#121212'} stroke="#EFEFEF" strokeWidth="1.5" />
                <text x={x} y={y + 4} textAnchor="middle" fontSize="9.5" fill={active === id ? '#080808' : '#EFEFEF'}>{lbl}</text>
              </g>
            ))}
          </svg>
        </div>
        <div className="lg:col-span-6 space-y-3 text-xs">
          <div className="text-base font-medium text-[#EFEFEF]">{cur.name}</div>
          <p className="text-[#B8B8B8] leading-relaxed">{cur.power}</p>
          <p className="text-[#8A8A8A] leading-relaxed border-t border-[#1A1A1A] pt-3">{cur.checks}</p>
        </div>
      </div>
    </div>
  );
}
