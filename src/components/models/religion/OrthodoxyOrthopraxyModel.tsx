import { useState } from 'react';

const ITEMS = [
  { name: 'Classical Creeds', x: 75, y: 120, note: 'Strong emphasis on exact creedal wording defining orthodox belief (e.g., Nicene councils).' },
  { name: 'Rabbinic Judaism', x: 255, y: 110, note: 'Strong orthopraxy accent: Shabbat, dietary law, study, and Talmudic debate over daily deeds.' },
  { name: 'Islamic Fiqh', x: 245, y: 75, note: 'Unites foundational creed (tawhid) directly with daily pillars of prayer, fasting, and charity.' },
  { name: 'Zen Buddhism', x: 280, y: 145, note: 'Centers direct seated practice (zazen) and mindful awareness above doctrinal propositions.' },
];

export function OrthodoxyOrthopraxyModel() {
  const [selected, setSelected] = useState(1);
  const cur = ITEMS[selected];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="border-b border-[#1E1E1E] pb-5">
        <p className="text-xs font-sans tabular-nums text-[#858585]">Comparative Axis · Ch. 05</p>
        <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
          Orthodoxy vs. Orthopraxy Spectrum
        </h2>
      </div>

      <div className="border border-[#1A1A1A] bg-[#080808] p-4">
        <svg viewBox="0 0 360 175" className="w-full h-auto" role="img" aria-label="Spectrum contrasting doctrinal orthodoxy and ritual orthopraxy">
          <line x1="35" y1="100" x2="325" y2="100" stroke="#3A3A3A" strokeWidth="1.5" />
          <text x="35" y="165" fontSize="9" fill="#858585">← Orthodoxy (Right Belief)</text>
          <text x="325" y="165" fontSize="9" fill="#858585" textAnchor="end">Orthopraxy (Right Practice) →</text>
          {ITEMS.map((item, idx) => (
            <g key={item.name} onClick={() => setSelected(idx)} className="cursor-pointer">
              <circle cx={item.x} cy={item.y - 20} r={selected === idx ? 10 : 7} fill={selected === idx ? '#EFEFEF' : '#181818'} stroke="#EFEFEF" strokeWidth="1.2" />
              <text x={item.x} y={item.y - 36} textAnchor="middle" fontSize="8.5" fill={selected === idx ? '#EFEFEF' : '#858585'}>
                {item.name}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="text-xs space-y-1">
        <div className="text-sm font-medium text-[#EFEFEF]">{cur.name}</div>
        <p className="text-[#9A9A9A] leading-relaxed">{cur.note}</p>
      </div>
    </div>
  );
}
