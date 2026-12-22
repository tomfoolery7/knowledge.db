import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

export function ArrheniusKineticsModel() {
  const [ea, setEa] = useState(60);
  const [catalyzed, setCatalyzed] = useState(true);
  const [tempK, setTempK] = useState(300);

  const effEa = catalyzed ? Math.max(15, ea - 20) : ea;
  const R = 8.314e-3;
  const speedup = Math.exp((ea - effEa) / (R * tempK));

  const curve = (barrier: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const u = i / 80;
      const base = 60 - 25 * (1 / (1 + Math.exp(-12 * (u - 0.55))));
      const bump = barrier * Math.exp(-(((u - 0.45) / 0.14) ** 2));
      const yVal = base + bump;
      const x = 32 + u * 384;
      const y = 185 - yVal * 1.15;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const uncatalPath = useMemo(() => curve(ea), [ea]);
  const catPath = useMemo(() => curve(Math.max(15, ea - 20)), [ea]);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Activation Barrier · Ch. 05</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">Arrhenius Reaction Coordinate</h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Relative Rate</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{catalyzed ? `${speedup > 1e4 ? speedup.toExponential(1) : speedup.toFixed(0)}×` : '1×'}</div>
        </div>
      </div>

      <MathBlock tex={`\\frac{k_{\\text{cat}}}{k_0} = \\exp\\!\\left(\\frac{\\Delta E_a}{RT}\\right) = ${catalyzed ? (speedup > 1e4 ? speedup.toExponential(2) : speedup.toFixed(1)) : '1.0'}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox="0 0 440 205" className="w-full h-auto" role="img" aria-label="Reaction coordinate activation energy diagram">
            <line x1="32" y1="185" x2="416" y2="185" stroke="#3A3A3A" />
            <line x1="32" y1="18" x2="32" y2="185" stroke="#3A3A3A" />
            <path d={uncatalPath} fill="none" stroke={catalyzed ? '#5A5A5A' : '#EFEFEF'} strokeDasharray={catalyzed ? '4 3' : undefined} strokeWidth="2" />
            {catalyzed && <path d={catPath} fill="none" stroke="#EFEFEF" strokeWidth="2" />}
            <text x="48" y="132" fontSize="9.5" fill="#9A9A9A">Reactants</text>
            <text x="368" y="160" fontSize="9.5" fill="#9A9A9A">Products</text>
            <text x="224" y="199" textAnchor="middle" fontSize="9.5" fill="#7A7A7A">Reaction Coordinate</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <button
            type="button"
            onClick={() => setCatalyzed((v) => !v)}
            className={`w-full py-2.5 text-xs font-medium border cursor-pointer transition-colors ${catalyzed ? 'bg-[#EFEFEF] text-[#080808] border-[#EFEFEF]' : 'bg-[#080808] text-[#EFEFEF] border-[#333333]'}`}
          >
            Catalyst (−20 kJ/mol barrier): {catalyzed ? 'ON' : 'OFF'}
          </button>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Uncatalyzed Ea</span><span className="text-[#EFEFEF]">{ea} kJ/mol</span></div>
            <input type="range" min={35} max={95} step={5} value={ea} onChange={(e) => setEa(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Temperature T</span><span className="text-[#EFEFEF]">{tempK} K</span></div>
            <input type="range" min={250} max={500} step={10} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Reactant and product energies never move—catalysts leave ΔG and equilibrium intact while slashing transition-state height.
          </p>
        </div>
      </div>
    </div>
  );
}
