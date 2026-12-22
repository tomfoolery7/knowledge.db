import { useState } from 'react';

const POINTS = [
  { yr: 1000, gdp: 450, label: 'Medieval Agrarian' },
  { yr: 1500, gdp: 560, label: 'Early Modern' },
  { yr: 1700, gdp: 615, label: 'Pre-Steam Peak' },
  { yr: 1820, gdp: 720, label: 'First Industrial Wave' },
  { yr: 1900, gdp: 1260, label: 'Second Wave / Rail' },
  { yr: 1950, gdp: 2110, label: 'Postwar Acceleration' },
  { yr: 2000, gdp: 6050, label: 'Global Digital Era' },
];

export function MalthusBreakModel() {
  const [logScale, setLogScale] = useState(false);

  const w = 440; const h = 195; const padL = 48; const padR = 16; const padT = 18; const padB = 30;
  const plotW = w - padL - padR; const plotH = h - padT - padB;
  const toX = (yr: number) => padL + ((yr - 1000) / 1000) * plotW;
  const toY = (g: number) => {
    if (logScale) {
      return padT + (1 - (Math.log10(g) - Math.log10(400)) / (Math.log10(8000) - Math.log10(400))) * plotH;
    }
    return padT + (1 - g / 6800) * plotH;
  };

  const path = POINTS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.yr).toFixed(1)} ${toY(p.gdp).toFixed(1)}`).join(' ');

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Economic History · Ch. 09</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Escaping the Malthusian Trap
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setLogScale((v) => !v)}
          className="px-3 py-1.5 text-xs font-medium border border-[#333333] bg-[#080808] text-[#EFEFEF] cursor-pointer"
        >
          Scale: {logScale ? 'Logarithmic' : 'Linear'}
        </button>
      </div>

      <div className="border border-[#1A1A1A] bg-[#080808] p-4">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Illustrative world GDP per capita hockey-stick curve from 1000 to 2000 CE">
          <line x1={toX(1760)} y1={padT} x2={toX(1760)} y2={h - padB} stroke="#383838" strokeDasharray="3 3" />
          <text x={toX(1760) - 4} y={padT + 10} textAnchor="end" fontSize="8" fill="#8A8A8A">Coal &amp; Steam (1760)</text>
          {[1000, 1250, 1500, 1750, 2000].map((yr) => (
            <text key={yr} x={toX(yr)} y={h - padB + 15} textAnchor="middle" fontSize="9" fill="#7A7A7A">{yr}</text>
          ))}
          <path d={path} fill="none" stroke="#EFEFEF" strokeWidth="2.2" />
          {POINTS.map((p) => (
            <circle key={p.yr} cx={toX(p.yr)} cy={toY(p.gdp)} r="3.2" fill="#EFEFEF" />
          ))}
        </svg>
      </div>
      <p className="text-xs text-[#9A9A9A]">
        Illustrative Maddison-style world per-capita income trajectory showing centuries of flat organic-economy output giving way to fossil-powered compounding growth.
      </p>
    </div>
  );
}
