import { useState } from 'react';
import { MathBlock } from '../../MathText';

type BifMode = 'fold' | 'pitchfork';

export function BifurcationDiagramModel() {
  const [mode, setMode] = useState<BifMode>('fold');
  const [r, setR] = useState(0.9);

  const w = 440;
  const h = 210;
  const padL = 40;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const toX = (rv: number) => padL + ((rv + 2) / 4) * plotW;
  const toY = (xv: number) => padT + ((2 - xv) / 4) * plotH;

  const branchPos: string[] = [];
  const branchNeg: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const rv = (i / 80) * 2;
    const x = Math.sqrt(rv);
    branchPos.push(`${i === 0 ? 'M' : 'L'} ${toX(rv).toFixed(2)} ${toY(x).toFixed(2)}`);
    branchNeg.push(`${i === 0 ? 'M' : 'L'} ${toX(rv).toFixed(2)} ${toY(-x).toFixed(2)}`);
  }

  const eqCount = r > 0 ? (mode === 'fold' ? 2 : 3) : mode === 'fold' ? 0 : 1;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Tipping Points · Ch. 16</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Bifurcation Normal Forms
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Equilibria at r = {r.toFixed(2)}</div>
          <div className="text-xl font-medium text-[#EFEFEF]">{eqCount}</div>
        </div>
      </div>

      <MathBlock tex={mode === 'fold' ? `\\dot{x} = r - x^2, \\qquad r = ${r.toFixed(2)}` : `\\dot{x} = rx - x^3, \\qquad r = ${r.toFixed(2)}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Bifurcation diagram showing stable and unstable equilibria">
            <line x1={padL} y1={toY(0)} x2={w - padR} y2={toY(0)} stroke="#282828" />
            <line x1={toX(0)} y1={padT} x2={toX(0)} y2={padT + plotH} stroke="#282828" />

            {mode === 'fold' ? (
              <>
                <path d={branchPos.join(' ')} fill="none" stroke="#EFEFEF" strokeWidth="2" />
                <path d={branchNeg.join(' ')} fill="none" stroke="#7A7A7A" strokeWidth="1.5" strokeDasharray="4 3" />
              </>
            ) : (
              <>
                <line x1={toX(-2)} y1={toY(0)} x2={toX(0)} y2={toY(0)} stroke="#EFEFEF" strokeWidth="2" />
                <line x1={toX(0)} y1={toY(0)} x2={toX(2)} y2={toY(0)} stroke="#7A7A7A" strokeWidth="1.5" strokeDasharray="4 3" />
                <path d={branchPos.join(' ')} fill="none" stroke="#EFEFEF" strokeWidth="2" />
                <path d={branchNeg.join(' ')} fill="none" stroke="#EFEFEF" strokeWidth="2" />
              </>
            )}

            <line x1={toX(r)} y1={padT} x2={toX(r)} y2={padT + plotH} stroke="#555555" strokeDasharray="2 3" />
            {mode === 'fold' && r >= 0 && (
              <>
                <circle cx={toX(r)} cy={toY(Math.sqrt(r))} r="4.5" fill="#EFEFEF" />
                <circle cx={toX(r)} cy={toY(-Math.sqrt(r))} r="4.5" fill="#080808" stroke="#EFEFEF" strokeWidth="1.5" />
              </>
            )}
            {mode === 'pitchfork' && r <= 0 && (
              <circle cx={toX(r)} cy={toY(0)} r="4.5" fill="#EFEFEF" />
            )}
            {mode === 'pitchfork' && r > 0 && (
              <>
                <circle cx={toX(r)} cy={toY(Math.sqrt(r))} r="4.5" fill="#EFEFEF" />
                <circle cx={toX(r)} cy={toY(-Math.sqrt(r))} r="4.5" fill="#EFEFEF" />
                <circle cx={toX(r)} cy={toY(0)} r="4.5" fill="#080808" stroke="#EFEFEF" strokeWidth="1.5" />
              </>
            )}

            <text x={padL + plotW / 2} y={h - 4} textAnchor="middle" fontSize="9.5" fill="#858585">Control Parameter r</text>
            <text x="12" y={padT + plotH / 2} textAnchor="middle" fontSize="9.5" fill="#858585" transform={`rotate(-90 12 ${padT + plotH / 2})`}>x*</text>
          </svg>
          <div className="flex gap-4 pt-2 px-1 text-[11px] text-[#858585]">
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#EFEFEF]" />Stable</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full border border-[#EFEFEF]" />Unstable</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="flex gap-2">
            <button type="button" onClick={() => setMode('fold')} className={`px-3 py-1.5 text-xs border ${mode === 'fold' ? 'border-[#EFEFEF] bg-[#EFEFEF] text-[#080808]' : 'border-[#2A2A2A] text-[#A8A8A8]'}`}>Saddle-Node (Fold)</button>
            <button type="button" onClick={() => setMode('pitchfork')} className={`px-3 py-1.5 text-xs border ${mode === 'pitchfork' ? 'border-[#EFEFEF] bg-[#EFEFEF] text-[#080808]' : 'border-[#2A2A2A] text-[#A8A8A8]'}`}>Pitchfork</button>
          </div>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Parameter r</span><span className="text-[#EFEFEF]">{r.toFixed(2)}</span></div>
            <input type="range" min={-1.8} max={1.8} step={0.05} value={r} onChange={(e) => setR(Number(e.target.value))} className="mono-slider" />
          </label>
          <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
            {mode === 'fold'
              ? 'Cross r = 0 downward and both equilibria collide and vanish—forcing sudden irreversible collapse off the upper branch.'
              : 'Cross r = 0 upward and the central state loses stability, splitting symmetrically onto two new coexisting stable branches.'}
          </p>
        </div>
      </div>
    </div>
  );
}
