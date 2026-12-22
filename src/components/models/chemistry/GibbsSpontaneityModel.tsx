import { useState } from 'react';
import { MathBlock } from '../../MathText';

export function GibbsSpontaneityModel() {
  const [dH, setDH] = useState(-40);
  const [dS, setDS] = useState(-80);
  const [temp, setTemp] = useState(300);

  const dG = dH - temp * (dS / 1000);
  const tCross = dS !== 0 && (dH / (dS / 1000)) > 0 ? dH / (dS / 1000) : null;

  const w = 440; const h = 195; const padL = 44; const padR = 16; const padT = 18; const padB = 30;
  const plotW = w - padL - padR; const plotH = h - padT - padB;
  const toX = (t: number) => padL + (t / 1000) * plotW;
  const toY = (g: number) => padT + ((150 - Math.max(-150, Math.min(150, g))) / 300) * plotH;

  const g0 = dH;
  const g1000 = dH - 1000 * (dS / 1000);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Chemical Spontaneity · Ch. 04</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">Gibbs Free Energy vs. Temperature</h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">{dG < 0 ? 'Spontaneous' : dG === 0 ? 'Equilibrium' : 'Non-spontaneous'}</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{dG.toFixed(1)} kJ/mol</div>
        </div>
      </div>

      <MathBlock tex={`\\Delta G = ${dH} - (${temp})(${(dS / 1000).toFixed(3)}) = ${dG.toFixed(1)}\\,\\text{kJ/mol}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Gibbs free energy line across temperature">
            <rect x={padL} y={toY(0)} width={plotW} height={h - padB - toY(0)} fill="#141414" />
            {[-100, -50, 0, 50, 100].map((v) => (
              <g key={v}>
                <line x1={padL} y1={toY(v)} x2={w - padR} y2={toY(v)} stroke={v === 0 ? '#666666' : '#1E1E1E'} strokeDasharray={v === 0 ? '4 3' : undefined} />
                <text x={padL - 8} y={toY(v) + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{v}</text>
              </g>
            ))}
            {[0, 250, 500, 750, 1000].map((t) => (
              <text key={t} x={toX(t)} y={h - padB + 15} textAnchor="middle" fontSize="9" fill="#7A7A7A">{t}K</text>
            ))}
            <line x1={toX(0)} y1={toY(g0)} x2={toX(1000)} y2={toY(g1000)} stroke="#EFEFEF" strokeWidth="2" />
            <circle cx={toX(temp)} cy={toY(dG)} r="4.5" fill="#EFEFEF" />
            <text x={w - padR - 4} y={h - padB - 6} textAnchor="end" fontSize="9" fill="#7A7A7A">Spontaneous region (ΔG &lt; 0)</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Enthalpy ΔH</span><span className="text-[#EFEFEF]">{dH} kJ/mol</span></div>
            <input type="range" min={-120} max={120} step={5} value={dH} onChange={(e) => setDH(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Entropy ΔS</span><span className="text-[#EFEFEF]">{dS} J/(mol·K)</span></div>
            <input type="range" min={-200} max={200} step={10} value={dS} onChange={(e) => setDS(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Temperature T</span><span className="text-[#EFEFEF]">{temp} K</span></div>
            <input type="range" min={50} max={1000} step={10} value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-[11px] text-[#7A7A7A] tabular-nums">
            {tCross !== null && tCross > 0 && tCross <= 1200 ? `Sign flip crossover at T* = ${tCross.toFixed(0)} K.` : 'No sign crossover inside 0–1200 K.'}
          </p>
        </div>
      </div>
    </div>
  );
}
