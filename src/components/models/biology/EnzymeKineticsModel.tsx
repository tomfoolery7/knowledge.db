import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

export function EnzymeKineticsModel() {
  const [vmax, setVmax] = useState(100);
  const [km, setKm] = useState(20);
  const [competitive, setCompetitive] = useState(true);

  const effKm = competitive ? km * 2.5 : km;
  const w = 440; const h = 195; const padL = 42; const padR = 16; const padT = 18; const padB = 30;
  const plotW = w - padL - padR; const plotH = h - padT - padB;
  const toX = (s: number) => padL + (s / 120) * plotW;
  const toY = (v: number) => padT + (1 - v / 120) * plotH;

  const basePath = useMemo(() => {
    const pts: string[] = [];
    for (let s = 0; s <= 120; s += 2) {
      pts.push(`${s === 0 ? 'M' : 'L'} ${toX(s).toFixed(1)} ${toY((vmax * s) / (km + s)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [vmax, km]);

  const inhPath = useMemo(() => {
    const pts: string[] = [];
    for (let s = 0; s <= 120; s += 2) {
      pts.push(`${s === 0 ? 'M' : 'L'} ${toX(s).toFixed(1)} ${toY((vmax * s) / (effKm + s)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [vmax, effKm]);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Enzyme Saturation · Ch. 02</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">Michaelis–Menten Kinetics</h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Apparent Km</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{effKm.toFixed(0)} μM</div>
        </div>
      </div>

      <MathBlock tex={`v([S]) = \\frac{${vmax}\\,[S]}{${effKm.toFixed(0)} + [S]}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Michaelis-Menten saturation curve">
            <line x1={padL} y1={toY(vmax)} x2={w - padR} y2={toY(vmax)} stroke="#444444" strokeDasharray="3 3" />
            {[0, 30, 60, 90, 120].map((v) => (
              <g key={v}>
                <line x1={padL} y1={toY(v)} x2={w - padR} y2={toY(v)} stroke="#161616" />
                <text x={padL - 8} y={toY(v) + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{v}</text>
              </g>
            ))}
            {[0, 30, 60, 90, 120].map((s) => (
              <text key={s} x={toX(s)} y={h - padB + 15} textAnchor="middle" fontSize="9" fill="#7A7A7A">{s}</text>
            ))}
            <path d={basePath} fill="none" stroke="#EFEFEF" strokeWidth="2" />
            {competitive && <path d={inhPath} fill="none" stroke="#7A7A7A" strokeWidth="1.8" strokeDasharray="4 3" />}
            <circle cx={toX(km)} cy={toY(vmax / 2)} r="3.5" fill="#EFEFEF" />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <button type="button" onClick={() => setCompetitive((v) => !v)} className={`w-full py-2 text-xs font-medium border cursor-pointer ${competitive ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]' : 'bg-[#080808] text-[#EFEFEF] border-[#333333]'}`}>
            Competitive Inhibitor (2.5× Km): {competitive ? 'ON' : 'OFF'}
          </button>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Vmax</span><span className="text-[#EFEFEF]">{vmax}</span></div>
            <input type="range" min={50} max={110} step={5} value={vmax} onChange={(e) => setVmax(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Km (half-max [S])</span><span className="text-[#EFEFEF]">{km} μM</span></div>
            <input type="range" min={5} max={45} step={1} value={km} onChange={(e) => setKm(Number(e.target.value))} className="mono-slider" />
          </label>
        </div>
      </div>
    </div>
  );
}
