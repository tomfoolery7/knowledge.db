import { useState } from 'react';

const KEYS = ['C', 'G', 'D', 'A', 'E', 'B', 'F♯/G♭', 'D♭', 'A♭', 'E♭', 'B♭', 'F'];
const SIGS = ['0', '1♯', '2♯', '3♯', '4♯', '5♯', '6♯/♭', '5♭', '4♭', '3♭', '2♭', '1♭'];

export function CircleFifthsModel() {
  const [idx, setIdx] = useState(0);
  const sub = (idx + 11) % 12;
  const dom = (idx + 1) % 12;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="border-b border-[#1E1E1E] pb-5">
        <p className="text-xs font-sans tabular-nums text-[#858585]">Tonal Gravity · Ch. 05</p>
        <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
          Circle of Fifths
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 260 240" className="w-full max-w-[260px] mx-auto h-auto" role="img" aria-label="Interactive circle of fifths showing tonic, subdominant, and dominant neighbors">
            <circle cx="130" cy="120" r="88" fill="none" stroke="#2A2A2A" strokeWidth="1" />
            {KEYS.map((k, i) => {
              const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
              const x = 130 + 88 * Math.cos(a);
              const y = 120 + 88 * Math.sin(a);
              const active = i === idx;
              const neighbor = i === sub || i === dom;
              return (
                <g key={k} onClick={() => setIdx(i)} className="cursor-pointer">
                  <circle
                    cx={x}
                    cy={y}
                    r={active ? 19 : 16}
                    fill={active ? '#EFEFEF' : neighbor ? '#242424' : '#0E0E0E'}
                    stroke={active || neighbor ? '#EFEFEF' : '#3A3A3A'}
                    strokeWidth={active ? 1.5 : 1}
                  />
                  <text x={x} y={y + 3.5} textAnchor="middle" fontSize={k.length > 2 ? 7 : 9} fill={active ? '#080808' : '#EFEFEF'}>
                    {k}
                  </text>
                </g>
              );
            })}
            <text x="130" y="118" textAnchor="middle" fontSize="14" fill="#EFEFEF">{KEYS[idx]}</text>
            <text x="130" y="134" textAnchor="middle" fontSize="9" fill="#858585">{SIGS[idx]}</text>
          </svg>
        </div>
        <div className="lg:col-span-6 space-y-3 text-xs">
          <div className="grid grid-cols-3 gap-2">
            <div className="border border-[#1E1E1E] bg-[#080808] p-3">
              <div className="text-[#7A7A7A]">IV (Subdom.)</div>
              <div className="text-base text-[#EFEFEF] mt-0.5">{KEYS[sub]}</div>
            </div>
            <div className="border border-[#EFEFEF] bg-[#141414] p-3">
              <div className="text-[#9A9A9A]">I (Tonic)</div>
              <div className="text-base text-[#EFEFEF] mt-0.5">{KEYS[idx]}</div>
            </div>
            <div className="border border-[#1E1E1E] bg-[#080808] p-3">
              <div className="text-[#7A7A7A]">V (Dominant)</div>
              <div className="text-base text-[#EFEFEF] mt-0.5">{KEYS[dom]}</div>
            </div>
          </div>
          <p className="text-[#9A9A9A] leading-relaxed">
            Adjacent keys share six of seven pitches, turning IV–V–I harmonic motion and smooth modulations into natural acoustic gravity.
          </p>
        </div>
      </div>
    </div>
  );
}
