import { useState } from 'react';

export function SocialCapitalModel() {
  const [econ, setEcon] = useState(50);
  const [cult, setCult] = useState(60);
  const [soc, setSoc] = useState(55);
  const composite = econ * 0.4 + cult * 0.35 + soc * 0.25;

  const bars = [
    { label: 'Economic Capital', value: econ },
    { label: 'Cultural Capital', value: cult },
    { label: 'Social Capital', value: soc },
  ];

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Inequality · Ch. 06</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Bourdieu’s Multi-Capital Index
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Composite Leverage</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{composite.toFixed(0)}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-3 border border-[#1A1A1A] bg-[#080808] p-5">
          {bars.map((b) => (
            <div key={b.label} className="space-y-1">
              <div className="flex justify-between text-xs tabular-nums"><span className="text-[#B8B8B8]">{b.label}</span><span className="text-[#EFEFEF]">{b.value}</span></div>
              <div className="w-full h-3 bg-[#151515]"><div className="h-full bg-[#EFEFEF]" style={{ width: `${b.value}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-6 space-y-4">
          <label className="block space-y-1 text-xs text-[#A8A8A8]"><span>Economic (Wealth / Income)</span><input type="range" min={10} max={100} value={econ} onChange={(e) => setEcon(Number(e.target.value))} className="mono-slider" /></label>
          <label className="block space-y-1 text-xs text-[#A8A8A8]"><span>Cultural (Credentials / Fluency)</span><input type="range" min={10} max={100} value={cult} onChange={(e) => setCult(Number(e.target.value))} className="mono-slider" /></label>
          <label className="block space-y-1 text-xs text-[#A8A8A8]"><span>Social (Trusted Networks)</span><input type="range" min={10} max={100} value={soc} onChange={(e) => setSoc(Number(e.target.value))} className="mono-slider" /></label>
        </div>
      </div>
    </div>
  );
}
