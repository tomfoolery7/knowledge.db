import { useState } from 'react';

interface StarSpec { name: string; group: string; temp: number; lum: number; mass: string; note: string }
const STARS: StarSpec[] = [
  { name: 'Spica / O-B Giant', group: 'Main Sequence', temp: 22000, lum: 12000, mass: '11 M☉', note: 'Burns hydrogen rapidly in ~10 Myr; ends in core-collapse supernova.' },
  { name: 'Sirius A', group: 'Main Sequence', temp: 9900, lum: 25, mass: '2.1 M☉', note: 'Bright nearby A-type hydrogen burner with white-dwarf companion.' },
  { name: 'Sun (G2V)', group: 'Main Sequence', temp: 5778, lum: 1, mass: '1.0 M☉', note: 'Midway through its ~10 Gyr main-sequence lifespan.' },
  { name: 'Proxima Centauri', group: 'Main Sequence', temp: 3040, lum: 0.0017, mass: '0.12 M☉', note: 'Fully convective red dwarf burning patiently for trillions of years.' },
  { name: 'Betelgeuse', group: 'Supergiant', temp: 3600, lum: 100000, mass: '16 M☉', note: 'Swollen evolved red supergiant nearing core-collapse supernova.' },
  { name: 'Arcturus', group: 'Red Giant', temp: 4300, lum: 170, mass: '1.1 M☉', note: 'Post-main-sequence giant fusing shell hydrogen and core helium.' },
  { name: 'Sirius B', group: 'White Dwarf', temp: 25200, lum: 0.056, mass: '1.0 M☉', note: 'Earth-sized remnant stabilized by electron degeneracy pressure.' },
];

export function HrDiagramModel() {
  const [sel, setSel] = useState<StarSpec>(STARS[2]);
  const w = 440; const h = 230; const padL = 48; const padR = 18; const padT = 16; const padB = 34;
  const plotW = w - padL - padR; const plotH = h - padT - padB;

  const toX = (t: number) => padL + ((Math.log10(30000) - Math.log10(t)) / (Math.log10(30000) - Math.log10(2500))) * plotW;
  const toY = (l: number) => padT + ((6 - Math.log10(l)) / 9.5) * plotH;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Luminosity vs. Surface Temp · Ch. 11</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">Hertzsprung–Russell Diagram</h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">{sel.group}</div>
          <div className="text-xl font-medium text-[#EFEFEF]">{sel.name}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Hertzsprung-Russell diagram plotting luminosity vs temperature">
            {/* Main sequence guide band */}
            <path d={`M ${toX(26000)} ${toY(30000)} L ${toX(3000)} ${toY(0.0015)}`} stroke="#242424" strokeWidth="26" strokeLinecap="round" />
            {[0.001, 1, 1000, 100000].map((lv) => (
              <g key={lv}>
                <line x1={padL} y1={toY(lv)} x2={w - padR} y2={toY(lv)} stroke="#161616" />
                <text x={padL - 8} y={toY(lv) + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{lv >= 1 ? lv : '10⁻³'}</text>
              </g>
            ))}
            {[25000, 10000, 5800, 3000].map((tv) => (
              <text key={tv} x={toX(tv)} y={h - padB + 15} textAnchor="middle" fontSize="9" fill="#7A7A7A">{tv}K</text>
            ))}
            <text x={padL + plotW / 2} y={h - 4} textAnchor="middle" fontSize="9.5" fill="#7A7A7A">Surface Temperature (hot left → cool right)</text>
            {STARS.map((st) => {
              const active = st.name === sel.name;
              return (
                <g key={st.name} onClick={() => setSel(st)} className="cursor-pointer">
                  <circle cx={toX(st.temp)} cy={toY(st.lum)} r={active ? 7 : 4.5} fill={active ? '#EFEFEF' : '#080808'} stroke="#EFEFEF" strokeWidth="1.5" />
                  <text x={toX(st.temp) + 9} y={toY(st.lum) + 3} fontSize="8.5" fill={active ? '#EFEFEF' : '#858585'}>{st.name.split(' ')[0]}</text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className="divide-y divide-[#1E1E1E] border-y border-[#1E1E1E] text-xs tabular-nums">
            <div className="py-2 flex justify-between"><span className="text-[#7A7A7A]">Temperature</span><span className="text-[#EFEFEF]">{sel.temp.toLocaleString()} K</span></div>
            <div className="py-2 flex justify-between"><span className="text-[#7A7A7A]">Luminosity</span><span className="text-[#EFEFEF]">{sel.lum} L☉</span></div>
            <div className="py-2 flex justify-between"><span className="text-[#7A7A7A]">Mass</span><span className="text-[#EFEFEF]">{sel.mass}</span></div>
          </div>
          <p className="text-xs text-[#A8A8A8] leading-relaxed">{sel.note}</p>
          <p className="text-[11px] text-[#7A7A7A]">Click any plotted star to inspect its mass, luminosity, and evolutionary fate.</p>
        </div>
      </div>
    </div>
  );
}
