import { useMemo, useState } from 'react';
import { MathBlock } from '../../MathText';

export function PkClearanceModel() {
  const [halfLife, setHalfLife] = useState(8);
  const [interval, setInterval] = useState(8);
  const [repeated, setRepeated] = useState(true);

  const k = Math.LN2 / halfLife;
  const maxT = 60;
  const w = 440;
  const h = 195;
  const padL = 42;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const maxC = 140;

  const toX = (t: number) => padL + (t / maxT) * plotW;
  const toY = (c: number) => padT + (1 - Math.min(maxC, c) / maxC) * plotH;

  const dose = 50; // mg/L increment per dose
  const path = useMemo(() => {
    const pts: string[] = [];
    for (let t = 0; t <= maxT; t += 0.5) {
      let c = 0;
      const numDoses = repeated ? Math.floor(t / interval) + 1 : 1;
      for (let d = 0; d < numDoses; d++) {
        c += dose * Math.exp(-k * (t - d * interval));
      }
      pts.push(`${t === 0 ? 'M' : 'L'} ${toX(t).toFixed(1)} ${toY(c).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [k, interval, repeated]);

  const steadyStatePeak = dose / (1 - Math.exp(-k * interval));
  const timeToSS = halfLife * 5;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Pharmacokinetics (ADME) · Ch. 07</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            First-Order Plasma Clearance
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">~Steady State (5× t½)</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{timeToSS} h</div>
        </div>
      </div>

      <MathBlock tex={`C(t) = C_0\\,e^{-kt}, \\qquad t_{1/2} = \\frac{\\ln 2}{k} = ${halfLife}\\,\\text{h}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-4">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Plasma concentration versus time for single or repeated doses">
            {/* Therapeutic window band */}
            <rect x={padL} y={toY(105)} width={plotW} height={toY(55) - toY(105)} fill="#151515" />
            <line x1={padL} y1={toY(105)} x2={w - padR} y2={toY(105)} stroke="#3A3A3A" strokeDasharray="3 3" />
            <line x1={padL} y1={toY(55)} x2={w - padR} y2={toY(55)} stroke="#3A3A3A" strokeDasharray="3 3" />
            {[0, 35, 70, 105, 140].map((v) => (
              <text key={v} x={padL - 8} y={toY(v) + 3.5} textAnchor="end" fontSize="9" fill="#7A7A7A">{v}</text>
            ))}
            {[0, 15, 30, 45, 60].map((t) => (
              <text key={t} x={toX(t)} y={h - padB + 15} textAnchor="middle" fontSize="9" fill="#7A7A7A">{t}h</text>
            ))}
            <path d={path} fill="none" stroke="#EFEFEF" strokeWidth="2" />
            <text x={w - padR - 4} y={toY(105) - 4} textAnchor="end" fontSize="8" fill="#7A7A7A">Toxic Threshold</text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <button
            type="button"
            onClick={() => setRepeated((v) => !v)}
            className="w-full py-2 text-xs font-medium border border-[#333333] bg-[#080808] text-[#EFEFEF] hover:bg-[#141414] cursor-pointer"
          >
            Regimen: {repeated ? 'Repeated Maintenance Dosing' : 'Single Dose Decay'}
          </button>

          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Elimination Half-Life (t½)</span><span className="text-[#EFEFEF]">{halfLife} h</span></div>
            <input type="range" min={3} max={18} step={1} value={halfLife} onChange={(e) => setHalfLife(Number(e.target.value))} className="mono-slider" />
          </label>

          {repeated && (
            <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
              <div className="flex justify-between tabular-nums"><span>Dosing Interval</span><span className="text-[#EFEFEF]">q{interval}h</span></div>
              <input type="range" min={4} max={24} step={2} value={interval} onChange={(e) => setInterval(Number(e.target.value))} className="mono-slider" />
            </label>
          )}

          {repeated && (
            <p className="text-xs text-[#9A9A9A] border-t border-[#1A1A1A] pt-3 tabular-nums">
              Asymptotic steady-state peak: <span className="text-[#EFEFEF] font-medium">{steadyStatePeak.toFixed(0)} mg/L</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
