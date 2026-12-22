import { useState } from 'react';

const LENSES = [
  { id: 'realism', label: 'Realism', actor: 'Great powers under anarchy', lever: 'Deterrence, alliances & balance of power', blindspot: 'Underestimates trade, norms, and domestic change.' },
  { id: 'liberalism', label: 'Liberal Institutionalism', actor: 'States, courts & trade blocs', lever: 'Treaties, economic interdependence, repeat games', blindspot: 'Can struggle when survival stakes override gains.' },
  { id: 'constructivism', label: 'Constructivism', actor: 'Ideas, identities & norm entrepreneurs', lever: 'Shared taboos, identity shifts, diplomacy', blindspot: 'Slower to predict abrupt material power shocks.' },
];

export function IrTheoriesModel() {
  const [selected, setSelected] = useState('realism');
  const cur = LENSES.find((l) => l.id === selected) ?? LENSES[0];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="border-b border-[#1E1E1E] pb-5">
        <p className="text-xs font-sans tabular-nums text-[#858585]">International Relations · Ch. 06</p>
        <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
          Three IR Lenses Compared
        </h2>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {LENSES.map((l) => (
          <button key={l.id} type="button" onClick={() => setSelected(l.id)} className={`py-2 px-2 text-xs font-medium border cursor-pointer ${selected === l.id ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]' : 'bg-[#080808] text-[#EFEFEF] border-[#2C2C2C]'}`}>
            {l.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border border-[#1A1A1A] bg-[#080808] p-5 text-xs">
        <div><div className="text-[#7A7A7A]">Primary Unit</div><div className="text-[#EFEFEF] mt-1">{cur.actor}</div></div>
        <div><div className="text-[#7A7A7A]">Stability Lever</div><div className="text-[#EFEFEF] mt-1">{cur.lever}</div></div>
        <div><div className="text-[#7A7A7A]">Blindspot</div><div className="text-[#B8B8B8] mt-1">{cur.blindspot}</div></div>
      </div>
    </div>
  );
}
