import { useState } from 'react';
import { MathBlock } from '../../MathText';

export function CardioPressureModel() {
  const [hr, setHr] = useState(72);
  const [sv, setSv] = useState(70);
  const [svr, setSvr] = useState(18); // mmHg·min/L (normal ~16-20)

  const co = (hr * sv) / 1000; // L/min
  const map = co * svr;
  const status = map < 65 ? 'Hypotension / Shock Risk' : map > 110 ? 'Hypertension' : 'Normal Perfusion';

  const barMax = 150;
  const barW = 360;
  const mapX = Math.min(barW, Math.max(0, (map / barMax) * barW));
  const safeL = (65 / barMax) * barW;
  const safeR = (105 / barMax) * barW;

  return (
    <div className="border border-[#1E1E1E] bg-[#0B0B0B] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1E1E] pb-5">
        <div>
          <p className="text-xs font-sans tabular-nums text-[#858585]">Cardiopulmonary Physiology · Ch. 05</p>
          <h2 className="text-xl sm:text-2xl font-medium text-[#EFEFEF] tracking-tight mt-1">
            Hemodynamic Perfusion Model
          </h2>
        </div>
        <div className="text-right font-sans tabular-nums">
          <div className="text-[11px] text-[#7A7A7A]">{status}</div>
          <div className="text-2xl font-medium text-[#EFEFEF]">{map.toFixed(0)} mmHg</div>
        </div>
      </div>

      <MathBlock tex={`\\text{MAP} = (\\text{HR} \\times \\text{SV}) \\times \\text{SVR} = ${co.toFixed(2)}\\,\\text{L/min} \\times ${svr} = ${map.toFixed(0)}\\,\\text{mmHg}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 border border-[#1A1A1A] bg-[#080808] p-5 space-y-5">
          <svg viewBox="0 0 420 110" className="w-full h-auto" role="img" aria-label="Mean arterial pressure gauge relative to target perfusion range">
            <text x="30" y="24" fontSize="9.5" fill="#8A8A8A">Mean Arterial Pressure Scale (0–150 mmHg)</text>
            {/* Track */}
            <rect x="30" y="42" width={barW} height="18" fill="#141414" stroke="#2A2A2A" />
            {/* Normal range highlight */}
            <rect x={30 + safeL} y="42" width={safeR - safeL} height="18" fill="#2A2A2A" />
            {/* Current value fill */}
            <line x1={30 + mapX} y1="34" x2={30 + mapX} y2="68" stroke="#EFEFEF" strokeWidth="2.5" />
            <circle cx={30 + mapX} cy="51" r="4.5" fill="#EFEFEF" />
            {[0, 30, 65, 105, 150].map((v) => {
              const x = 30 + (v / barMax) * barW;
              return (
                <text key={v} x={x} y="82" textAnchor="middle" fontSize="9" fill={v === 65 || v === 105 ? '#B8B8B8' : '#7A7A7A'}>
                  {v}
                </text>
              );
            })}
            <text x={30 + (safeL + safeR) / 2} y="98" textAnchor="middle" fontSize="8.5" fill="#8A8A8A">Target Organ Perfusion Band</text>
          </svg>

          <div className="grid grid-cols-3 gap-3 border-t border-[#1A1A1A] pt-4 text-xs tabular-nums">
            <div><div className="text-[#7A7A7A]">Cardiac Output</div><div className="text-[#EFEFEF] font-medium text-base mt-0.5">{co.toFixed(2)} L/m</div></div>
            <div><div className="text-[#7A7A7A]">Heart Rate</div><div className="text-[#EFEFEF] font-medium text-base mt-0.5">{hr} bpm</div></div>
            <div><div className="text-[#7A7A7A]">Resistance</div><div className="text-[#EFEFEF] font-medium text-base mt-0.5">{svr} units</div></div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Heart Rate (HR)</span><span className="text-[#EFEFEF]">{hr} bpm</span></div>
            <input type="range" min={40} max={140} step={2} value={hr} onChange={(e) => setHr(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Stroke Volume (SV)</span><span className="text-[#EFEFEF]">{sv} mL</span></div>
            <input type="range" min={30} max={110} step={2} value={sv} onChange={(e) => setSv(Number(e.target.value))} className="mono-slider" />
          </label>
          <label className="block space-y-1.5 text-xs text-[#A8A8A8]">
            <div className="flex justify-between tabular-nums"><span>Vascular Resistance (SVR)</span><span className="text-[#EFEFEF]">{svr} mmHg·min/L</span></div>
            <input type="range" min={8} max={32} step={1} value={svr} onChange={(e) => setSvr(Number(e.target.value))} className="mono-slider" />
          </label>
        </div>
      </div>
    </div>
  );
}
