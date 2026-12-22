import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

export function BeamBendingModel() {
  const [loadKN, setLoadKN] = useState(40);
  const [posRatio, setPosRatio] = useState(0.5);
  const spanM = 10;
  const a = posRatio * spanM;
  const b = spanM - a;

  const r1 = (loadKN * b) / spanM;
  const r2 = (loadKN * a) / spanM;
  const mMax = (loadKN * a * b) / spanM;

  const w = 440;
  const h = 210;
  const padL = 36;
  const padR = 24;
  const plotW = w - padL - padR;
  const toX = (x: number) => padL + (x / spanM) * plotW;

  const beamY = 48;
  const momBaseY = 148;
  const momScale = 0.42; // px per kN·m (max possible = 10*100/4 = 250)

  const momentPath = useMemo(() => {
    return `M ${toX(0)} ${momBaseY} L ${toX(a)} ${momBaseY + mMax * momScale} L ${toX(spanM)} ${momBaseY} Z`;
  }, [a, mMax]);

  const deflectionPath = useMemo(() => {
    const pts: string[] = [];
    const maxDefPx = Math.min(26, (loadKN / 80) * 26 * (4 * posRatio * (1 - posRatio)));
    for (let i = 0; i <= 60; i++) {
      const u = i / 60;
      const x = u * spanM;
      const shape =
        u <= posRatio
          ? (Math.sin((Math.PI * u) / (2 * Math.max(0.05, posRatio))))
          : Math.sin((Math.PI * (1 - u)) / (2 * Math.max(0.05, 1 - posRatio)));
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${(beamY + shape * maxDefPx).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [loadKN, posRatio]);

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Structural Mechanics · Ch. 09</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Simply Supported Beam Bending
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">Peak Bending Moment</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{mMax.toFixed(1)} kN·m</div>
        </div>
      </div>

      <MathBlock tex={`M_{\\max} = \\frac{P\\,a\\,b}{L} = \\frac{${loadKN} \\times ${a.toFixed(1)} \\times ${b.toFixed(1)}}{${spanM}} = ${mMax.toFixed(1)}\\,\\text{kN}\\!\\cdot\\!\\text{m}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Simply supported beam deflection and bending moment diagram">
            {/* Undeformed beam */}
            <line x1={toX(0)} y1={beamY} x2={toX(spanM)} y2={beamY} stroke="#333333" strokeDasharray="3 3" />
            {/* Deflected curve */}
            <path d={deflectionPath} fill="none" stroke="#EFEFEF" strokeWidth="2.4" />
            {/* Supports */}
            <polygon points={`${toX(0)},${beamY + 2} ${toX(0) - 7},${beamY + 13} ${toX(0) + 7},${beamY + 13}`} fill="#7A7A7A" />
            <polygon points={`${toX(spanM)},${beamY + 2} ${toX(spanM) - 7},${beamY + 13} ${toX(spanM) + 7},${beamY + 13}`} fill="#7A7A7A" />
            {/* Point load arrow */}
            <line x1={toX(a)} y1={14} x2={toX(a)} y2={beamY - 2} stroke="#EFEFEF" strokeWidth="2" />
            <polygon points={`${toX(a)},${beamY - 1} ${toX(a) - 5},${beamY - 9} ${toX(a) + 5},${beamY - 9}`} fill="#EFEFEF" />
            <text x={toX(a)} y={11} textAnchor="middle" fontSize="9.5" fill="#EFEFEF">P = {loadKN} kN</text>
            <text x={toX(0)} y={beamY + 25} textAnchor="middle" fontSize="8.5" fill="#8A8A8A">R1 {r1.toFixed(1)}</text>
            <text x={toX(spanM)} y={beamY + 25} textAnchor="middle" fontSize="8.5" fill="#8A8A8A">R2 {r2.toFixed(1)}</text>

            {/* Moment baseline */}
            <line x1={toX(0)} y1={momBaseY} x2={toX(spanM)} y2={momBaseY} stroke="#444444" />
            <path d={momentPath} fill="#1E1E1E" stroke="#EFEFEF" strokeWidth="1.5" />
            <text x={toX(0)} y={momBaseY - 7} fontSize="9" fill="#858585">Bending Moment Diagram M(x)</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums">
              <span>Point Load (P)</span>
              <span className="text-[#EFEFEF]">{loadKN} kN</span>
            </div>
            <input type="range" min={10} max={80} step={2} value={loadKN} onChange={(e) => setLoadKN(Number(e.target.value))} className="mono-slider" />
          </label>

          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums">
              <span>Load Position (a / L)</span>
              <span className="text-[#EFEFEF]">{a.toFixed(1)} m / {spanM} m</span>
            </div>
            <input type="range" min={0.1} max={0.9} step={0.05} value={posRatio} onChange={(e) => setPosRatio(Number(e.target.value))} className="mono-slider" />
          </label>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#1A1A1A] text-xs tabular-nums">
            <div>
              <div className="text-[#7A7A7A]">Left Reaction R₁</div>
              <div className="text-[#EFEFEF] font-medium mt-0.5">{r1.toFixed(1)} kN</div>
            </div>
            <div>
              <div className="text-[#7A7A7A]">Right Reaction R₂</div>
              <div className="text-[#EFEFEF] font-medium mt-0.5">{r2.toFixed(1)} kN</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
