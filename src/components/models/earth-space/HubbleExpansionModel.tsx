import { useState } from 'react';
import { MathBlock } from '../../MathText';

export function HubbleExpansionModel() {
  const [h0, setH0] = useState(70);
  const [distMpc, setDistMpc] = useState(120);

  const vRec = h0 * distMpc;
  const ageGyr = 977.8 / h0; // 1/H0 in Gyr approx

  const w = 440; const h = 195; const padL = 48; const padR = 16; const padT = 16; const padB = 30;
  const plotW = w - padL - padR; const plotH = h - padT - padB;
  const toX = (d: number) => padL + (d / 300) * plotW;
  const toY = (v: number) => padT + (1 - Math.min(26000, v) / 26000) * plotH;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Cosmic Expansion · Ch. 12</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">Hubble–Lemaître Expansion Law</h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Recession Speed</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{vRec.toLocaleString()} km/s</div>
        </div>
      </div>

      <MathBlock tex={`v = H_0\\,d = (${h0}\\,\\text{km/s/Mpc})(${distMpc}\\,\\text{Mpc}) = ${vRec.toLocaleString()}\\,\\text{km/s}, \\qquad H_0^{-1} \\approx ${ageGyr.toFixed(1)}\\,\\text{Gyr}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Hubble velocity vs distance line">
            {[0, 6500, 13000, 19500, 26000].map((v) => (
              <g key={v}>
                <line x1={padL} y1={toY(v)} x2={w - padR} y2={toY(v)} stroke="#181818" />
                <text x={padL - 8} y={toY(v) + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{(v / 1000).toFixed(0)}k</text>
              </g>
            ))}
            {[0, 100, 200, 300].map((d) => (
              <text key={d} x={toX(d)} y={h - padB + 15} textAnchor="middle" fontSize="9" fill="#7A7A7A">{d} Mpc</text>
            ))}
            <line x1={toX(0)} y1={toY(0)} x2={toX(300)} y2={toY(h0 * 300)} stroke="#EFEFEF" strokeWidth="2" />
            <circle cx={toX(distMpc)} cy={toY(vRec)} r="4.5" fill="#EFEFEF" />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Hubble Constant H₀</span><span className="text-[#EFEFEF]">{h0} km/s/Mpc</span></div>
            <input type="range" min={60} max={80} step={1} value={h0} onChange={(e) => setH0(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Galaxy Distance d</span><span className="text-[#EFEFEF]">{distMpc} Mpc</span></div>
            <input type="range" min={10} max={300} step={5} value={distMpc} onChange={(e) => setDistMpc(Number(e.target.value))} className="mono-slider" />
          </label>
          <div className="flex gap-2">
            <button type="button" onClick={() => setH0(67)} className="px-2.5 py-1 text-[11px] border border-[#242424] text-[#9A9A9A] hover:text-[#EFEFEF] cursor-pointer">CMB (67)</button>
            <button type="button" onClick={() => setH0(73)} className="px-2.5 py-1 text-[11px] border border-[#242424] text-[#9A9A9A] hover:text-[#EFEFEF] cursor-pointer">Supernovae (73)</button>
          </div>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            Toggle between early-universe CMB (67) and local ladder (73) measurements illustrating the active Hubble tension.
          </p>
        </div>
      </div>
    </div>
  );
}
