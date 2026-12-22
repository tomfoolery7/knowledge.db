import { useState } from 'react';
import { MathBlock } from '../../MathText';

export function SupplyDemandModel() {
  const [demandShift, setDemandShift] = useState(0);
  const [tax, setTax] = useState(0);

  // Qd = 100 + shift - P ; Qs = P - tax
  const eqQ = Math.max(0, (100 + demandShift - tax) / 2);
  const buyerP = 100 + demandShift - eqQ;
  const sellerP = buyerP - tax;
  const dwl = 0.5 * tax * ((100 + demandShift) / 2 - eqQ);

  const w = 440; const h = 195; const padL = 42; const padR = 16; const padT = 18; const padB = 30;
  const plotW = w - padL - padR; const plotH = h - padT - padB;
  const toX = (q: number) => padL + (q / 120) * plotW;
  const toY = (p: number) => padT + (1 - p / 120) * plotH;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Price Theory · Ch. 02</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Supply, Demand &amp; Tax Wedge
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Deadweight Loss</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">${dwl.toFixed(0)}</div>
        </div>
      </div>

      <MathBlock tex={`Q^* = ${eqQ.toFixed(1)}, \\quad P_{\\text{buyer}} = ${buyerP.toFixed(1)}, \\quad P_{\\text{seller}} = ${sellerP.toFixed(1)}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Supply and demand curves with optional per-unit tax wedge">
            {[0, 30, 60, 90, 120].map((v) => (
              <g key={v}>
                <line x1={padL} y1={toY(v)} x2={w - padR} y2={toY(v)} stroke="#161616" />
                <text x={padL - 8} y={toY(v) + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{v}</text>
              </g>
            ))}
            {/* Demand */}
            <line x1={toX(0)} y1={toY(100 + demandShift)} x2={toX(100 + demandShift)} y2={toY(0)} stroke="#EFEFEF" strokeWidth="2" />
            {/* Base Supply */}
            <line x1={toX(0)} y1={toY(0)} x2={toX(115)} y2={toY(115)} stroke="#7A7A7A" strokeWidth="1.6" />
            {/* Taxed Supply */}
            {tax > 0 && (
              <>
                <line x1={toX(0)} y1={toY(tax)} x2={toX(115 - tax)} y2={toY(115)} stroke="#EFEFEF" strokeWidth="1.6" strokeDasharray="4 3" />
                <polygon points={`${toX(eqQ)},${toY(buyerP)} ${toX(eqQ)},${toY(sellerP)} ${toX((100 + demandShift) / 2)},${toY((100 + demandShift) / 2)}`} fill="#242424" />
              </>
            )}
            <circle cx={toX(eqQ)} cy={toY(buyerP)} r="4" fill="#EFEFEF" />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Demand Shift</span><span className="text-[#EFEFEF]">{demandShift >= 0 ? '+' : ''}{demandShift}</span></div>
            <input type="range" min={-20} max={20} step={2} value={demandShift} onChange={(e) => setDemandShift(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Excise Tax Wedge</span><span className="text-[#EFEFEF]">${tax} / unit</span></div>
            <input type="range" min={0} max={40} step={2} value={tax} onChange={(e) => setTax(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-xs text-[#9A9A9A] border-t border-[#1A1A1A] pt-3">
            Shaded Harberger triangle grows quadratically with the tax wedge.
          </p>
        </div>
      </div>
    </div>
  );
}
