import { useState } from 'react';

type ResponseId = 'freewill' | 'soulmaking' | 'mystery';

const RESPONSES: Record<ResponseId, { title: string; focus: string; desc: string }> = {
  freewill: {
    title: 'Free-Will Defense',
    focus: 'Relaxes direct omnipotent control over choices',
    desc: 'Genuine love and moral responsibility demand real uncoerced freedom—making chosen moral harm possible even inside a good creation.',
  },
  soulmaking: {
    title: 'Soul-Making Theodicy',
    focus: 'Frames suffering as developmental crucible',
    desc: 'Courage, compassion, and resilience emerge only inside real risk and adversity rather than a risk-free padded nursery (Irenaeus, John Hick).',
  },
  mystery: {
    title: 'Solidarity & Mystery',
    focus: 'Limits finite human comprehension',
    desc: 'Rather than solving grief mathematically (Job), traditions stress humble unknowing alongside compassionate presence with sufferers.',
  },
};

export function TheodicyTrilemmaModel() {
  const [res, setRes] = useState<ResponseId>('freewill');
  const r = RESPONSES[res];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Problem of Evil · Ch. 12</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Theodicy Trilemma &amp; Responses
          </h2>
        </div>
        <div className="flex border border-[#262626] divide-x divide-[#262626] text-xs">
          {([['freewill', 'Free Will'], ['soulmaking', 'Soul-Making'], ['mystery', 'Mystery']] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setRes(id)}
              className={`px-3 py-1.5 cursor-pointer ${res === id ? 'bg-[#EFEFEF] text-[#080808]' : 'bg-[#080808] text-[#9A9A9A]'}`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 260 175" className="w-full h-auto" role="img" aria-label="Trilemma triangle linking omnipotence, omnibenevolence, and reality of evil">
            <polygon points="130,28 40,145 220,145" fill="none" stroke="#444444" strokeWidth="1.2" />
            <circle cx="130" cy="28" r="5" fill="#EFEFEF" />
            <circle cx="40" cy="145" r="5" fill="#EFEFEF" />
            <circle cx="220" cy="145" r="5" fill="#EFEFEF" />
            <text x="130" y="16" textAnchor="middle" fontSize="9" fill="#EFEFEF">All-Powerful</text>
            <text x="40" y="164" textAnchor="middle" fontSize="9" fill="#EFEFEF">All-Good</text>
            <text x="220" y="164" textAnchor="middle" fontSize="9" fill="#EFEFEF">Evil Exists</text>
          </svg>
        </div>
        <div className="lg:col-span-7 space-y-2 text-xs">
          <div className="text-base font-medium text-[#EFEFEF]">{r.title}</div>
          <div className="text-[#858585]">{r.focus}</div>
          <p className="text-[#9A9A9A] leading-relaxed border-t border-[#1A1A1A] pt-3">{r.desc}</p>
        </div>
      </div>
    </div>
  );
}
