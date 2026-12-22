import { useState } from 'react';

const VOWELS = [
  { sym: 'i', name: 'Close front unrounded', ex: 'see / beet', x: 75, y: 40, desc: 'Tongue high and forward; low F1, high F2.' },
  { sym: 'u', name: 'Close back rounded', ex: 'boot / food', x: 280, y: 40, desc: 'Tongue high and back with lip rounding; low F1, low F2.' },
  { sym: 'ɛ', name: 'Open-mid front unrounded', ex: 'bed / met', x: 115, y: 105, desc: 'Tongue neutral-mid forward; moderate F1.' },
  { sym: 'ɔ', name: 'Open-mid back rounded', ex: 'thought / saw', x: 280, y: 105, desc: 'Tongue mid-low back with gentle rounding.' },
  { sym: 'a', name: 'Open front unrounded', ex: 'father (front)', x: 155, y: 155, desc: 'Jaw dropped low; high F1 acoustic resonance.' },
  { sym: 'ɑ', name: 'Open back unrounded', ex: 'palm / spa', x: 280, y: 155, desc: 'Tongue low and retracted; maximal F1, low F2.' },
];

export function IpaVowelSpaceModel() {
  const [selected, setSelected] = useState(0);
  const v = VOWELS[selected];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="border-b border-[#1E1E1E] pb-5">
        <p className="text-xs font-sans tabular-nums text-[#858585]">IPA Quadrilateral · Ch. 01</p>
        <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
          Articulatory Vowel Space
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 340 185" className="w-full h-auto" role="img" aria-label="IPA vowel trapezoid plotting tongue height and frontness">
            <polygon points="75,40 280,40 280,155 155,155" fill="none" stroke="#333333" strokeWidth="1.2" />
            <line x1="95" y1="98" x2="280" y2="98" stroke="#222222" strokeDasharray="3 3" />
            <text x="75" y="26" fontSize="9" fill="#7A7A7A">Front</text>
            <text x="280" y="26" fontSize="9" fill="#7A7A7A" textAnchor="end">Back</text>
            <text x="20" y="44" fontSize="9" fill="#7A7A7A">High</text>
            <text x="20" y="158" fontSize="9" fill="#7A7A7A">Low</text>
            {VOWELS.map((item, idx) => (
              <g key={item.sym} onClick={() => setSelected(idx)} className="cursor-pointer">
                <circle
                  cx={item.x}
                  cy={item.y}
                  r={selected === idx ? 15 : 11}
                  fill={selected === idx ? '#EFEFEF' : '#141414'}
                  stroke="#EFEFEF"
                  strokeWidth="1.2"
                />
                <text x={item.x} y={item.y + 4} textAnchor="middle" fontSize="11" fill={selected === idx ? '#080808' : '#EFEFEF'}>
                  {item.sym}
                </text>
              </g>
            ))}
          </svg>
        </div>
        <div className="lg:col-span-6 space-y-3 text-xs">
          <div className="text-xl font-medium text-[#EFEFEF]">/{v.sym}/ — {v.name}</div>
          <div className="text-[#9A9A9A]">Example: <span className="text-[#EFEFEF]">{v.ex}</span></div>
          <p className="text-[#8A8A8A] leading-relaxed border-t border-[#1A1A1A] pt-3">{v.desc}</p>
        </div>
      </div>
    </div>
  );
}
